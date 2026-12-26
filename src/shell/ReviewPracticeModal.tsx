import React, { useEffect, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import {
  AudioController,
  GRADE_META,
  isVehicleGrade,
  MistakeRecord,
  QuestionCore,
  QuestionOption,
  SUBJECT_META,
} from '../types';

interface ReviewPracticeModalProps {
  record: MistakeRecord | null;
  audio: AudioController;
  onClose: () => void;
  onCompleteReview: (result: {
    question: QuestionCore;
    isFirstTryCorrect: boolean;
    isReviewVariant: true;
    originalQuestionId: string;
  }) => void;
}

function getNumericOptionValue(opt: QuestionOption): number {
  if (typeof opt.value === 'number') return opt.value;
  const match = opt.label.match(/-?\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

export const ReviewPracticeModal: React.FC<ReviewPracticeModalProps> = ({
  record,
  audio,
  onClose,
  onCompleteReview,
}) => {
  const question = record?.variantQuestion ?? null;
  const [lockedOptionIds, setLockedOptionIds] = useState<string[]>([]);
  const [selectedBalanceIds, setSelectedBalanceIds] = useState<string[]>([]);
  const [assembledIds, setAssembledIds] = useState<string[]>([]);
  const [hadMistake, setHadMistake] = useState(false);
  const [showScaffold, setShowScaffold] = useState(false);
  const [thinkingCooldown, setThinkingCooldown] = useState(false);
  const [solved, setSolved] = useState(false);

  useEffect(() => {
    if (!question) return;
    setLockedOptionIds([]);
    setSelectedBalanceIds([]);
    setAssembledIds([]);
    setHadMistake(false);
    setShowScaffold(false);
    setThinkingCooldown(false);
    setSolved(false);

    audio.speak(question.voiceText || question.prompt, question.voiceLang ?? 'zh-CN');
  }, [question?.id]);

  if (!record || !question) return null;

  const vehicleTheme = isVehicleGrade(question.grade);
  const subjectInfo = SUBJECT_META[question.subject];

  const triggerScaffoldFeedback = () => {
    setHadMistake(true);
    setShowScaffold(true);
    setThinkingCooldown(true);
    audio.playSfx('hint');
    audio.speak(question.scaffold.voicePrompt, 'zh-CN', true);
    window.setTimeout(() => {
      setThinkingCooldown(false);
    }, 1200);
  };

  const triggerVictory = () => {
    const firstTry = !hadMistake;
    setSolved(true);
    audio.playSfx(firstTry ? 'fanfare' : 'success');
    audio.speak(
      firstTry
        ? `太棒啦！变式题一次答对，掌握该知识点，奖励双倍星星六颗！${question.explanation}`
        : `想通啦！成功解开变式题！${question.explanation}`,
      'zh-CN'
    );
    onCompleteReview({
      question,
      isFirstTryCorrect: firstTry,
      isReviewVariant: true,
      originalQuestionId: record.originalQuestionId,
    });
  };

  const handleChoicePick = (opt: QuestionOption) => {
    if (solved || thinkingCooldown || lockedOptionIds.includes(opt.id)) return;
    if (opt.id === question.correctAnswer) {
      triggerVictory();
    } else {
      setLockedOptionIds((prev) => [...prev, opt.id]);
      triggerScaffoldFeedback();
    }
  };

  const handleToggleBalanceWeight = (optId: string) => {
    if (solved || thinkingCooldown) return;
    audio.playSfx('tap');
    setSelectedBalanceIds((prev) =>
      prev.includes(optId) ? prev.filter((id) => id !== optId) : [...prev, optId]
    );
  };

  const initialVal = question.initialValue ?? 0;
  const targetVal = question.targetValue ?? 0;
  const currentBalanceSum =
    initialVal +
    selectedBalanceIds.reduce((acc, id) => {
      const opt = question.options.find((o) => o.id === id);
      return acc + (opt ? getNumericOptionValue(opt) : 0);
    }, 0);

  const handleVerifyBalance = () => {
    if (solved || thinkingCooldown || selectedBalanceIds.length === 0) return;
    const singleMatch =
      question.correctAnswer &&
      selectedBalanceIds.length === 1 &&
      selectedBalanceIds[0] === question.correctAnswer;
    if (currentBalanceSum === targetVal || singleMatch) {
      triggerVictory();
    } else {
      triggerScaffoldFeedback();
    }
  };

  const expectedSlots =
    question.correctOrder && question.correctOrder.length > 0
      ? question.correctOrder.length
      : question.options.length;

  const handleAddAssembleToken = (optId: string) => {
    if (solved || thinkingCooldown) return;
    if (assembledIds.includes(optId) || assembledIds.length >= expectedSlots) return;
    audio.playSfx('tap');
    setAssembledIds((prev) => [...prev, optId]);
  };

  const handleRemoveAssembleToken = (optId: string) => {
    if (solved || thinkingCooldown) return;
    audio.playSfx('tap');
    setAssembledIds((prev) => prev.filter((id) => id !== optId));
  };

  const handleVerifyAssemble = () => {
    if (solved || thinkingCooldown || assembledIds.length === 0) return;
    const targetOrder = question.correctOrder ?? [];
    const isExactMatch =
      targetOrder.length > 0 &&
      assembledIds.length === targetOrder.length &&
      assembledIds.every((id, idx) => id === targetOrder[idx]);
    if (isExactMatch) {
      triggerVictory();
    } else {
      triggerScaffoldFeedback();
    }
  };

  return (
    <div
      id="review-practice-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-modal-title"
      className="shell-overlay"
    >
      <div className="shell-sheet review-stage-sheet">
        <div className="sheet-header">
          <div>
            <div className="review-header-badges">
              <span
                className="subject-pill"
                style={{ backgroundColor: `${subjectInfo.color}18`, color: subjectInfo.color }}
              >
                {subjectInfo.icon} {subjectInfo.label}
              </span>
              <span className="review-variant-tag">
                {vehicleTheme ? '🚜 检修特训变式题' : '⚔️ 破阵重练变式题'} ·{' '}
                {GRADE_META[question.grade].shortLabel}
              </span>
            </div>
            <h2 id="review-modal-title" className="sheet-title">
              {question.sceneTitle}
            </h2>
          </div>
          <button
            type="button"
            id="btn-close-review-modal"
            className="sheet-close-btn"
            onClick={() => {
              audio.playSfx('tap');
              onClose();
            }}
            aria-label="关闭变式重练"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sheet-body">
          <div className="review-prompt-box">
            <p className="review-prompt-text">{question.prompt}</p>
            <button
              type="button"
              id="btn-review-read-prompt"
              className="shell-btn shell-btn-secondary review-read-btn"
              onClick={() =>
                audio.speak(
                  question.voiceText || question.prompt,
                  question.voiceLang ?? 'zh-CN'
                )
              }
            >
              <Volume2 size={18} />
              <span>大喇叭读题</span>
            </button>
          </div>

          {/* Strategy diagram for g3-g6 SJ math strategy problems */}
          {question.strategyDiagram && (
            <div className="review-strategy-panel">
              <div className="strategy-panel-title">
                📊 苏教版策略拆解图示（
                {question.strategyDiagram.kind === 'segment'
                  ? '线段图'
                  : question.strategyDiagram.kind === 'table'
                  ? '条件整理表'
                  : '倒推流程图'}
                ）
              </div>
              <div className="strategy-lines">
                {question.strategyDiagram.lines.map((line, i) => (
                  <div key={i} className="strategy-line-row">
                    <div className="strategy-line-head">
                      <span>{line.label}</span>
                      <strong>{line.valueText}</strong>
                    </div>
                    <div className="strategy-bar-track">
                      <div
                        className="strategy-bar-fill"
                        style={{
                          width: `${Math.min(100, Math.max(12, Math.round(line.ratio * 100)))}%`,
                          backgroundColor: line.color || '#3B82F6',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interaction: balance */}
          {question.interaction === 'balance' && (
            <div className="review-interaction-block">
              <div className="balance-meter-card">
                <div>
                  <span className="meter-label">已有数量</span>
                  <strong>{initialVal}</strong>
                </div>
                <div className="meter-current">
                  <span className="meter-label">当前数量</span>
                  <strong
                    className={
                      currentBalanceSum === targetVal ? 'is-target-hit' : ''
                    }
                  >
                    {currentBalanceSum}
                  </strong>
                </div>
                <div>
                  <span className="meter-label">目标数量</span>
                  <strong>{targetVal}</strong>
                </div>
              </div>

              <div className="review-options-grid">
                {question.options.map((opt) => {
                  const active = selectedBalanceIds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={solved || thinkingCooldown}
                      className={`review-opt-card ${active ? 'is-selected' : ''}`}
                      onClick={() => handleToggleBalanceWeight(opt.id)}
                    >
                      {opt.emoji && <span className="opt-emoji">{opt.emoji}</span>}
                      <span className="opt-label">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {!solved && (
                <button
                  type="button"
                  id="btn-review-verify-balance"
                  disabled={thinkingCooldown || selectedBalanceIds.length === 0}
                  className="shell-btn shell-btn-primary full-width-btn"
                  onClick={handleVerifyBalance}
                >
                  {vehicleTheme ? '🏗️ 起吊验证配重 👆' : '⚖️ 确认配重方案'}
                </button>
              )}
            </div>
          )}

          {/* Interaction: assemble */}
          {question.interaction === 'assemble' && (
            <div className="review-interaction-block">
              <div className="assemble-slots-box">
                {Array.from({ length: expectedSlots }).map((_, idx) => {
                  const tokenId = assembledIds[idx];
                  const tokenOpt = question.options.find((o) => o.id === tokenId);
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={!tokenOpt || solved || thinkingCooldown}
                      className={`assemble-slot-btn ${tokenOpt ? 'is-filled' : ''}`}
                      onClick={() => tokenOpt && handleRemoveAssembleToken(tokenOpt.id)}
                    >
                      {tokenOpt
                        ? `${tokenOpt.emoji ? tokenOpt.emoji + ' ' : ''}${tokenOpt.label}`
                        : `槽位 ${idx + 1}`}
                    </button>
                  );
                })}
              </div>

              <div className="review-options-grid">
                {question.options.map((opt) => {
                  const used = assembledIds.includes(opt.id);
                  return (
                    <div key={opt.id} className="review-opt-with-audio">
                      <button
                        type="button"
                        disabled={used || solved || thinkingCooldown}
                        className={`review-opt-card ${used ? 'is-locked' : ''}`}
                        onClick={() => handleAddAssembleToken(opt.id)}
                      >
                        {opt.emoji && <span className="opt-emoji">{opt.emoji}</span>}
                        <span className="opt-label">{opt.label}</span>
                      </button>
                      <button
                        type="button"
                        className="opt-mini-audio-btn"
                        aria-label={`朗读选项 ${opt.label}`}
                        onClick={() =>
                          audio.speak(
                            opt.audioText || opt.label,
                            question.voiceLang ?? 'zh-CN'
                          )
                        }
                      >
                        🔊
                      </button>
                    </div>
                  );
                })}
              </div>

              {!solved && (
                <button
                  type="button"
                  id="btn-review-verify-assemble"
                  disabled={thinkingCooldown || assembledIds.length === 0}
                  className="shell-btn shell-btn-primary full-width-btn"
                  onClick={handleVerifyAssemble}
                >
                  {vehicleTheme ? '🚛 装车完成，发车验证！' : '✨ 确认拼装顺序'}
                </button>
              )}
            </div>
          )}

          {/* Interaction: choice or strategy */}
          {(question.interaction === 'choice' ||
            question.interaction === 'strategy') && (
            <div className="review-options-list">
              {question.options.map((opt) => {
                const locked = lockedOptionIds.includes(opt.id);
                const isWinner = solved && opt.id === question.correctAnswer;
                return (
                  <div key={opt.id} className="review-opt-with-audio">
                    <button
                      type="button"
                      disabled={locked || solved || thinkingCooldown}
                      className={`review-choice-btn ${locked ? 'is-locked' : ''} ${
                        isWinner ? 'is-correct' : ''
                      }`}
                      onClick={() => handleChoicePick(opt)}
                    >
                      {opt.emoji && <span className="opt-emoji">{opt.emoji}</span>}
                      <span className="opt-label">{opt.label}</span>
                      {locked && <span className="locked-tag">已排除</span>}
                    </button>
                    <button
                      type="button"
                      className="opt-mini-audio-btn"
                      aria-label={`朗读选项 ${opt.label}`}
                      onClick={() =>
                        audio.speak(
                          opt.audioText || opt.label,
                          question.voiceLang ?? 'zh-CN'
                        )
                      }
                    >
                      🔊
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Anti-blind-guess step-by-step scaffold hint */}
          {showScaffold && !solved && (
            <div className="review-scaffold-card" role="region" aria-label="分步脚手架提示">
              <div className="scaffold-head">
                <strong>
                  {vehicleTheme ? '🚜 工程车长臂小帮手：' : '🧭 少年团战术锦囊：'}
                  {question.scaffold.title}
                </strong>
                <button
                  type="button"
                  className="scaffold-audio-btn"
                  onClick={() =>
                    audio.speak(question.scaffold.voicePrompt, 'zh-CN', true)
                  }
                >
                  🔊 慢速听讲解
                </button>
              </div>
              {question.scaffold.visualData && (
                <div className="scaffold-visual-box">
                  {question.scaffold.visualData}
                </div>
              )}
              <ol className="scaffold-steps-list">
                {question.scaffold.steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
              {thinkingCooldown && (
                <p className="scaffold-cooldown-tip">
                  💡 先跟着小帮手想一想（1.2秒后再试哦）～
                </p>
              )}
            </div>
          )}

          {/* Victory banner */}
          {solved && (
            <div className="review-victory-card" role="status">
              <div className="victory-headline">
                {!hadMistake
                  ? '🌟 变式一次通关！双倍星星 +6 ⭐（已标记掌握）'
                  : '🎉 成功解开变式题！奖励 +1 ⭐'}
              </div>
              <p className="victory-explanation">{question.explanation}</p>
              <button
                type="button"
                id="btn-finish-review-modal"
                className="shell-btn shell-btn-primary full-width-btn"
                onClick={() => {
                  audio.playSfx('tap');
                  onClose();
                }}
              >
                棒极了！返回继续奇遇
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
