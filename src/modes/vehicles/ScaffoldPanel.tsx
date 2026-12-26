import React from 'react';
import { AudioController, QuestionCore } from '../../types';
import { getBalanceDisplayMeta } from './catalog';

export interface ScaffoldPanelProps {
  question: QuestionCore;
  audio: AudioController;
  isCoolingDown: boolean;
  onUserInteract?: () => void;
}

export const ScaffoldPanel: React.FC<ScaffoldPanelProps> = ({
  question,
  audio,
  isCoolingDown,
  onUserInteract,
}) => {
  const { scaffold } = question;
  const balanceMeta = getBalanceDisplayMeta(question);

  const showBalanceDots =
    question.interaction === 'balance' &&
    !balanceMeta.hideTargetBeforeSolve &&
    typeof question.targetValue === 'number' &&
    question.targetValue > 0 &&
    question.targetValue <= 20 &&
    (question.initialValue ?? 0) >= 0 &&
    (question.initialValue ?? 0) < question.targetValue;

  const initialCount = question.initialValue ?? 0;
  const neededCount = showBalanceDots
    ? Math.max(0, (question.targetValue ?? 0) - initialCount)
    : 0;

  const visualBadgeLabel: Record<string, string> = {
    'number-bond': '🔢 凑十/分合图示',
    'line-diagram': '📏 数量对比图',
    phonics: '🔤 自然拼读拆解',
    'poem-scene': '🎨 古诗画面想象',
    'reverse-flow': '🔄 倒推小火车',
  };

  const handleReplayPrompt = () => {
    onUserInteract?.();
    audio.playSfx('tap');
    audio.speak(scaffold.voicePrompt, 'zh-CN', true);
  };

  const handleSpeakStep = (stepText: string) => {
    onUserInteract?.();
    audio.playSfx('tap');
    audio.speak(stepText, 'zh-CN', true);
  };

  return (
    <section
      className="vw-scaffold"
      data-testid="vehicle-scaffold-panel"
      aria-live="polite"
    >
      <div className="vw-scaffold__header">
        <div className="vw-scaffold__mascot" aria-hidden="true">
          <svg viewBox="0 0 56 56" width="46" height="46">
            <circle cx="28" cy="28" r="26" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
            {/* Cute crane arm + hard hat */}
            <path d="M12 42 L26 18 L32 22 L19 44 Z" fill="#F97316" />
            <circle cx="32" cy="30" r="12" fill="#FBBF24" />
            <path d="M19 26 Q32 13 45 26 Z" fill="#F59E0B" />
            <rect x="17" y="25" width="30" height="3.5" rx="1.7" fill="#D97706" />
            <circle cx="28" cy="31" r="2.2" fill="#0F172A" />
            <circle cx="36" cy="31" r="2.2" fill="#0F172A" />
            <path
              d="M28 36 Q32 40 36 36"
              fill="none"
              stroke="#0F172A"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="vw-scaffold__title-wrap">
          <span className="vw-scaffold__tag">🏗️ 工程车长臂小帮手 · 温柔提示</span>
          <h4 className="vw-scaffold__title">{scaffold.title}</h4>
        </div>

        <button
          type="button"
          className="vw-scaffold__replay-btn"
          onClick={handleReplayPrompt}
          aria-label="慢速再听一遍提示"
        >
          <span className="vw-scaffold__replay-icon">🔊</span>
          <span>慢速听</span>
        </button>
      </div>

      {/* Automatic finger-countable visual slots for balance questions <= 20 */}
      {showBalanceDots && (
        <div className="vw-scaffold__dots-box">
          <div className="vw-scaffold__dots-caption">
            <span>👆 用小手指点着虚线空位一起数一数：</span>
          </div>
          <div className="vw-scaffold__dots-grid">
            {Array.from({ length: initialCount }).map((_, idx) => (
              <span
                key={`init-${idx}`}
                className="vw-scaffold__dot vw-scaffold__dot--filled"
                title="已有货物"
              >
                📦
              </span>
            ))}
            {Array.from({ length: neededCount }).map((_, idx) => (
              <span
                key={`need-${idx}`}
                className="vw-scaffold__dot vw-scaffold__dot--needed"
                title="还差货物"
              >
                +{idx + 1}
              </span>
            ))}
          </div>
          <div className="vw-scaffold__dots-legend">
            <span>
              📦 车上已有 {initialCount}
              {balanceMeta.unit}
            </span>
            <span>
              🎯 目标一共 {question.targetValue}
              {balanceMeta.unit}
            </span>
          </div>
        </div>
      )}

      {/* Visual Data Diagram Card */}
      {scaffold.visualData && (
        <div
          className={`vw-scaffold__visual vw-scaffold__visual--${
            scaffold.visualType ?? 'default'
          }`}
        >
          <div className="vw-scaffold__visual-badge">
            {visualBadgeLabel[scaffold.visualType ?? ''] ?? '💡 图形小黑板'}
          </div>
          <div className="vw-scaffold__visual-content">{scaffold.visualData}</div>
        </div>
      )}

      {/* Step-by-step clickable voice cards */}
      <div className="vw-scaffold__steps">
        {scaffold.steps.map((step, index) => (
          <button
            key={index}
            type="button"
            className="vw-scaffold__step-card"
            onClick={() => handleSpeakStep(step)}
          >
            <span className="vw-scaffold__step-num">{index + 1}</span>
            <span className="vw-scaffold__step-text">{step}</span>
            <span className="vw-scaffold__step-audio" aria-hidden="true">
              🔊
            </span>
          </button>
        ))}
      </div>

      {/* 1.2s gentle buffer status pill */}
      <div
        className={`vw-scaffold__status ${
          isCoolingDown
            ? 'vw-scaffold__status--waiting'
            : 'vw-scaffold__status--ready'
        }`}
      >
        {isCoolingDown ? (
          <>
            <span>⏳</span>
            <span>先听小帮手讲一讲，想明白再试哦...</span>
          </>
        ) : (
          <>
            <span>✨</span>
            <span>想明白啦！点上面还亮着的选项再试一次吧！</span>
          </>
        )}
      </div>
    </section>
  );
};
