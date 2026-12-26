import React, { useState } from 'react';
import { BarChart3, ChevronDown, Volume2, VolumeX } from 'lucide-react';
import {
  AudioController,
  ChildProfile,
  GradeId,
  GRADE_META,
  isVehicleGrade,
} from '../types';

interface TopNavBarProps {
  profile: ChildProfile;
  grade: GradeId;
  audio: AudioController;
  onGradeChange: (grade: GradeId) => void;
  onOpenProfileSwitcher: () => void;
  onOpenParentDashboard: () => void;
}

const VEHICLE_GRADES: GradeId[] = ['k1', 'k3', 'g1', 'g2'];
const HERO_GRADES: GradeId[] = ['g3', 'g4', 'g5', 'g6'];

export const TopNavBar: React.FC<TopNavBarProps> = ({
  profile,
  grade,
  audio,
  onGradeChange,
  onOpenProfileSwitcher,
  onOpenParentDashboard,
}) => {
  const [gradeMenuOpen, setGradeMenuOpen] = useState(false);
  const vehicleTheme = isVehicleGrade(grade);
  const pendingMistakes = profile.reviewQueue.filter((r) => !r.mastered).length;

  const handleSelectGrade = (nextGrade: GradeId) => {
    audio.playSfx('tap');
    setGradeMenuOpen(false);
    if (nextGrade !== grade) {
      onGradeChange(nextGrade);
      const nextMeta = GRADE_META[nextGrade];
      if (isVehicleGrade(nextGrade)) {
        audio.speak(`已切换到${nextMeta.label}，超级工程车准备出发！`, 'zh-CN');
      } else {
        audio.speak(`已切换到${nextMeta.label}，江海少年团开启十三城探索！`, 'zh-CN');
      }
    }
  };

  const ageBand =
    grade === 'k1' || grade === 'k3'
      ? 'k1-k3'
      : grade === 'g1' || grade === 'g2'
      ? 'g1-g2'
      : grade === 'g3' || grade === 'g4'
      ? 'g3-g4'
      : 'g5-g6';

  const bandIcon =
    ageBand === 'k1-k3'
      ? '🧸'
      : ageBand === 'g1-g2'
      ? '🚜'
      : ageBand === 'g3-g4'
      ? '📜'
      : '🚀';

  return (
    <header
      data-age-band={ageBand}
      className={`shell-topbar topbar-band-${ageBand} ${
        vehicleTheme ? 'topbar-vehicle' : 'topbar-hero'
      }`}
    >
      <div className="topbar-row">
        <button
          type="button"
          id="btn-profile-switcher"
          className="topbar-btn topbar-profile-btn"
          onClick={() => {
            audio.playSfx('tap');
            setGradeMenuOpen(false);
            onOpenProfileSwitcher();
          }}
          aria-label={`切换孩子档案，当前为${profile.nickname}，${profile.stars}颗星`}
        >
          <span className="profile-avatar-chip" aria-hidden="true">
            {profile.avatar}
          </span>
          <span className="profile-meta-stack">
            <span className="profile-name-text">{profile.nickname}</span>
            <span className="profile-stars-text">⭐ {profile.stars}</span>
          </span>
          <ChevronDown size={14} className="topbar-chevron" aria-hidden="true" />
        </button>

        <button
          type="button"
          id="btn-grade-switcher"
          className="topbar-btn topbar-grade-btn"
          aria-expanded={gradeMenuOpen}
          aria-haspopup="dialog"
          onClick={() => {
            audio.playSfx('tap');
            setGradeMenuOpen((v) => !v);
          }}
        >
          <span aria-hidden="true">{bandIcon}</span>
          <span className="grade-short-text">{GRADE_META[grade].shortLabel}</span>
          <ChevronDown size={14} className="topbar-chevron" aria-hidden="true" />
        </button>

        <button
          type="button"
          id="btn-audio-mute"
          className="topbar-btn topbar-icon-btn"
          onClick={audio.toggleMute}
          aria-label={audio.muted ? '开启语音和音效' : '关闭语音和音效'}
          title={audio.muted ? '开启声音' : '静音'}
        >
          {audio.muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>

        <button
          type="button"
          id="btn-parent-dashboard"
          className="topbar-btn topbar-parent-btn"
          onClick={() => {
            audio.playSfx('tap');
            setGradeMenuOpen(false);
            onOpenParentDashboard();
          }}
          aria-label="打开家长学情看板"
        >
          <BarChart3 size={17} aria-hidden="true" />
          <span>家长</span>
          {pendingMistakes > 0 && (
            <span
              className="topbar-badge-dot"
              title={`${pendingMistakes}道待重练变式题`}
            >
              {pendingMistakes}
            </span>
          )}
        </button>
      </div>

      {gradeMenuOpen && (
        <div
          id="grade-switcher-panel"
          role="dialog"
          aria-label="跨年级模式切换器"
          className="grade-dropdown-sheet"
        >
          <div className="grade-group-block">
            <div className="grade-group-label">
              🚜 幼小～二年级 · 江苏超级工程车战队
            </div>
            <div className="grade-chip-grid">
              {VEHICLE_GRADES.map((gId) => {
                const active = gId === grade;
                return (
                  <button
                    key={gId}
                    type="button"
                    id={`btn-select-grade-${gId}`}
                    className={`grade-option-btn ${active ? 'is-active-vehicle' : ''}`}
                    onClick={() => handleSelectGrade(gId)}
                  >
                    <span className="grade-opt-title">{GRADE_META[gId].shortLabel}</span>
                    <span className="grade-opt-age">{GRADE_META[gId].ageLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grade-group-block">
            <div className="grade-group-label">
              ⚔️ 三～六年级 · 江海少年团十三城奇遇
            </div>
            <div className="grade-chip-grid">
              {HERO_GRADES.map((gId) => {
                const active = gId === grade;
                return (
                  <button
                    key={gId}
                    type="button"
                    id={`btn-select-grade-${gId}`}
                    className={`grade-option-btn ${active ? 'is-active-hero' : ''}`}
                    onClick={() => handleSelectGrade(gId)}
                  >
                    <span className="grade-opt-title">{GRADE_META[gId].shortLabel}</span>
                    <span className="grade-opt-age">{GRADE_META[gId].ageLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
