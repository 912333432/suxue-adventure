import React, { useEffect, useState } from 'react';
import { Eye, Play, Users, Volume2, X } from 'lucide-react';
import { getTodayDateKey } from '../store';
import {
  AudioController,
  ChildProfile,
  GRADE_META,
  MistakeRecord,
  SUBJECT_META,
  SubjectId,
} from '../types';
import {
  classifyVoiceQuality,
  ShellAudioController,
} from './useAudioController';

interface ParentDashboardModalProps {
  open: boolean;
  profiles: ChildProfile[];
  activeProfileId: string;
  totalVehiclesCount: number;
  totalCitiesCount: number;
  totalHeroesCount: number;
  audio: AudioController | ShellAudioController;
  onClose: () => void;
  onSwitchProfile: (profileId: string) => void;
  onStartReviewRecord: (profileId: string, record: MistakeRecord) => void;
  onPreviewEyeCare: () => void;
  onOpenProfileManager: () => void;
}

const SUBJECT_KEYS: SubjectId[] = ['math', 'chinese', 'english', 'jiangsu'];

function isShellAudio(
  audio: AudioController | ShellAudioController
): audio is ShellAudioController {
  return 'availableZhVoices' in audio && 'setPreferredZhVoiceURI' in audio;
}

export const ParentDashboardModal: React.FC<ParentDashboardModalProps> = ({
  open,
  profiles,
  activeProfileId,
  totalVehiclesCount,
  totalCitiesCount,
  totalHeroesCount,
  audio,
  onClose,
  onSwitchProfile,
  onStartReviewRecord,
  onPreviewEyeCare,
  onOpenProfileManager,
}) => {
  const [selectedTabId, setSelectedTabId] = useState<string>(activeProfileId);

  useEffect(() => {
    if (open) {
      setSelectedTabId(activeProfileId);
    }
  }, [open, activeProfileId]);

  if (!open) return null;

  const todayKey = getTodayDateKey();
  const inspectedProfile =
    profiles.find((p) => p.id === selectedTabId) ?? profiles[0];

  const todayMinutes = inspectedProfile.dailyMinutes[todayKey] ?? 0;
  const pendingMistakes = inspectedProfile.reviewQueue.filter((r) => !r.mastered);
  const masteredMistakes = inspectedProfile.reviewQueue.filter((r) => r.mastered);

  const totalAnswered = SUBJECT_KEYS.reduce(
    (sum, k) => sum + (inspectedProfile.subjectStats[k]?.total ?? 0),
    0
  );
  const totalFirstCorrect = SUBJECT_KEYS.reduce(
    (sum, k) => sum + (inspectedProfile.subjectStats[k]?.firstTryCorrect ?? 0),
    0
  );
  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalFirstCorrect / totalAnswered) * 100) : null;

  const shellAudio = isShellAudio(audio) ? audio : null;

  return (
    <div
      id="parent-dashboard-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="parent-dashboard-title"
      className="shell-overlay"
    >
      <div className="shell-sheet parent-dashboard-sheet">
        <div className="sheet-header">
          <div>
            <h2 id="parent-dashboard-title" className="sheet-title">
              📊 家长学情与护眼看板
            </h2>
            <p className="sheet-subtitle">
              多娃独立学情追踪 · 苏教/部编/译林四科诊断 · 变式错题闭环
            </p>
          </div>
          <button
            type="button"
            id="btn-close-parent-dashboard"
            className="sheet-close-btn"
            onClick={() => {
              audio.playSfx('tap');
              onClose();
            }}
            aria-label="关闭家长学情看板"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sheet-body">
          {/* Multi-child tabs showing each child's today duration */}
          <div className="parent-children-tabs" role="tablist" aria-label="各孩子今日学情切换">
            {profiles.map((p) => {
              const mins = p.dailyMinutes[todayKey] ?? 0;
              const isSelected = p.id === inspectedProfile.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  id={`btn-parent-tab-${p.id}`}
                  aria-selected={isSelected}
                  className={`parent-child-tab ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => {
                    audio.playSfx('tap');
                    setSelectedTabId(p.id);
                    if (p.id !== activeProfileId) {
                      onSwitchProfile(p.id);
                    }
                  }}
                >
                  <span className="tab-avatar">{p.avatar}</span>
                  <span className="tab-meta">
                    <strong>
                      {p.nickname} · {GRADE_META[p.activeGrade].shortLabel}
                    </strong>
                    <small>今日 {mins} 分钟 · ⭐{p.stars}</small>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Key metrics summary */}
          <div className="parent-kpi-grid">
            <div className="parent-kpi-card">
              <span className="kpi-label">⏱️ 今日学习时长</span>
              <strong className="kpi-value">{todayMinutes} 分钟</strong>
              <span className="kpi-sub">满15分钟温柔提醒不锁屏</span>
            </div>
            <div className="parent-kpi-card">
              <span className="kpi-label">🎯 综合一次正确率</span>
              <strong className="kpi-value">
                {overallAccuracy !== null ? `${overallAccuracy}%` : '待闯关'}
              </strong>
              <span className="kpi-sub">
                已完成 {totalAnswered} 题 · 连胜 🔥{inspectedProfile.streak}
              </span>
            </div>
            <div className="parent-kpi-card">
              <span className="kpi-label">🚜 已解锁工程车</span>
              <strong className="kpi-value">
                {inspectedProfile.unlockedVehicles.length} / {totalVehiclesCount} 辆
              </strong>
              <span className="kpi-sub">幼小～二年级工程车库</span>
            </div>
            <div className="parent-kpi-card">
              <span className="kpi-label">🏮 已点亮江苏十三城</span>
              <strong className="kpi-value">
                {inspectedProfile.unlockedCities.length} / {totalCitiesCount} 城
              </strong>
              <span className="kpi-sub">
                少年英雄 {inspectedProfile.unlockedHeroes.length}/{totalHeroesCount} 位
              </span>
            </div>
          </div>

          {/* Four-subject first-try accuracy */}
          <section className="parent-section" aria-label="四科一次正确率">
            <h3 className="parent-section-title">📚 四科一次正确率（防盲猜真实掌握度）</h3>
            <div className="subject-stats-list">
              {SUBJECT_KEYS.map((subj) => {
                const meta = SUBJECT_META[subj];
                const stat = inspectedProfile.subjectStats[subj] ?? {
                  total: 0,
                  firstTryCorrect: 0,
                };
                const pct =
                  stat.total > 0
                    ? Math.round((stat.firstTryCorrect / stat.total) * 100)
                    : 0;
                return (
                  <div key={subj} className="subject-stat-row">
                    <div className="subject-stat-header">
                      <span>
                        {meta.icon} <strong>{meta.label}</strong>{' '}
                        <small className="textbook-tag">({meta.textbook})</small>
                      </span>
                      <span className="subject-stat-score">
                        {stat.total > 0
                          ? `${pct}%（${stat.firstTryCorrect}/${stat.total}题一次对）`
                          : '尚未答题'}
                      </span>
                    </div>
                    <div className="subject-progress-track">
                      <div
                        className="subject-progress-fill"
                        style={{
                          width: `${stat.total > 0 ? Math.max(6, pct) : 0}%`,
                          backgroundColor: meta.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Pending variant mistake review queue */}
          <section className="parent-section" aria-label="待重练变式错题清单">
            <div className="parent-section-head-row">
              <h3 className="parent-section-title">
                🔄 待重练变式错题清单（{pendingMistakes.length} 题待攻克）
              </h3>
              {masteredMistakes.length > 0 && (
                <span className="mastered-count-pill">
                  已掌握消队 {masteredMistakes.length} 题 🌟
                </span>
              )}
            </div>

            {pendingMistakes.length === 0 ? (
              <div className="empty-mistakes-card">
                🎉 当前没有待重练变式错题！孩子首次答错题目后，系统会自动抽取同知识点变式题加入此清单，一次重练答对可获双倍星星并标记掌握。
              </div>
            ) : (
              <div className="mistake-records-list">
                {pendingMistakes.map((rec) => {
                  const subj = SUBJECT_META[rec.subject];
                  return (
                    <div key={rec.originalQuestionId} className="mistake-record-card">
                      <div className="mistake-record-meta">
                        <span
                          className="subject-pill"
                          style={{
                            backgroundColor: `${subj.color}18`,
                            color: subj.color,
                          }}
                        >
                          {subj.icon} {subj.label}
                        </span>
                        <span className="mistake-grade-pill">
                          {GRADE_META[rec.grade].shortLabel}
                        </span>
                        <span className="mistake-wrong-pill">
                          曾卡壳 {rec.wrongCount} 次
                        </span>
                      </div>
                      <p className="mistake-prompt-preview">
                        <strong>【变式题】{rec.variantQuestion.sceneTitle}：</strong>
                        {rec.variantQuestion.prompt}
                      </p>
                      <button
                        type="button"
                        id={`btn-parent-review-${rec.originalQuestionId}`}
                        className="shell-btn shell-btn-primary full-width-btn"
                        onClick={() => {
                          audio.playSfx('tap');
                          onStartReviewRecord(inspectedProfile.id, rec);
                        }}
                      >
                        <Play size={16} />
                        <span>点击直接进入错题变式重练（一次对奖双倍⭐）</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Voice Companion Natural Voice Selector & Preview Card */}
          <section className="parent-section parent-voice-card" aria-label="语音伴读音色选择">
            <div className="parent-section-head-row">
              <h3 className="parent-section-title">🎙️ 语音伴读音色选择 + 试听</h3>
              {shellAudio && (
                <span className="voice-active-chip" title={shellAudio.activeZhVoiceName}>
                  当前：{shellAudio.activeZhVoiceName}
                </span>
              )}
            </div>

            {shellAudio && (
              <div className="parent-voice-controls">
                <label htmlFor="select-parent-zh-voice" className="voice-select-label">
                  切换中文伴读音色（已自动优先真人自然语音，排后传统离线机械音）：
                </label>
                <select
                  id="select-parent-zh-voice"
                  className="parent-voice-select"
                  value={shellAudio.preferredZhVoiceURI}
                  onChange={(e) => {
                    const nextUri = e.target.value;
                    shellAudio.setPreferredZhVoiceURI(nextUri);
                    shellAudio.previewZhVoice(nextUri);
                  }}
                >
                  <option value="">
                    ✨ 智能优选最佳真人音色（推荐）
                  </option>
                  {shellAudio.availableZhVoices.map((v) => {
                    const uri = v.voiceURI || v.name;
                    const tier = classifyVoiceQuality(v);
                    const prefix =
                      tier === 'neural'
                        ? '🌟 [自然真人] '
                        : tier === 'enhanced'
                        ? '☁️ [清晰语音] '
                        : '⚙️ [传统离线] ';
                    return (
                      <option key={uri} value={uri}>
                        {prefix}
                        {v.name}
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  id="btn-parent-preview-voice"
                  className="shell-btn shell-btn-secondary full-width-btn"
                  onClick={() => {
                    audio.playSfx('tap');
                    shellAudio.previewZhVoice();
                  }}
                >
                  <Volume2 size={18} />
                  <span>试听当前伴读音色</span>
                </button>
              </div>
            )}

            <p className="parent-voice-edge-tip">
              💡 <strong>Windows 自然真人音色小贴士：</strong>在 Windows 电脑上使用{' '}
              <strong>Microsoft Edge 浏览器</strong>打开（右键单文件网页 → 打开方式 →
              Microsoft Edge），可自动启用微软<strong>「晓晓 / 晓双童声」</strong>
              神经网络真人级自然语音，彻底告别传统机械电子音！
            </p>
          </section>

          {/* Eye-care preview & profile manager shortcuts */}
          <div className="parent-tools-stack">
            <button
              type="button"
              id="btn-preview-eyecare"
              className="shell-btn shell-btn-eyecare full-width-btn"
              onClick={() => {
                audio.playSfx('tap');
                onPreviewEyeCare();
              }}
            >
              <Eye size={18} />
              <span>立即预览15分钟护眼提醒（不锁屏温柔提示）</span>
            </button>

            <button
              type="button"
              id="btn-parent-open-profiles"
              className="shell-btn shell-btn-secondary full-width-btn"
              onClick={() => {
                audio.playSfx('tap');
                onClose();
                onOpenProfileManager();
              }}
            >
              <Users size={18} />
              <span>多娃档案管理 / 新建二胎独立档案</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
