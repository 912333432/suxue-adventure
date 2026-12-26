import React, { useMemo } from 'react';
import { GradeId, QuestionCore } from '../../types';

export interface LocalVisualSceneHint {
  kind:
    | 'equation-blocks'
    | 'counting-items'
    | 'pinyin-tone'
    | 'char-picture'
    | 'phonics-card'
    | 'story-stage';
  equation?: string;
  leftCount?: number;
  leftEmoji?: string;
  rightCount?: number;
  rightEmoji?: string;
  targetCount?: number;
  highlightSymbol?: string;
  caption?: string;
}

export interface AnimatedPromptStageProps {
  question: QuestionCore;
  grade: GradeId;
  isReadingPrompt: boolean;
  onReplay: () => void;
}

function getVisualScene(question: QuestionCore): LocalVisualSceneHint {
  const qWithScene = question as QuestionCore & {
    visualScene?: LocalVisualSceneHint;
  };
  if (qWithScene.visualScene && qWithScene.visualScene.kind) {
    return qWithScene.visualScene;
  }

  // Fallback parser for equations like "3 + ? = 6" or "10 - ? = 4"
  const eqMatch = question.prompt.match(
    /(\d+)\s*([+\-×÷])\s*(\?|\？|\d+)\s*=\s*(\d+|\?|\？)/
  );
  if (eqMatch) {
    const left = Number(eqMatch[1]);
    const op = eqMatch[2];
    const rightRaw = eqMatch[3];
    const totalRaw = eqMatch[4];
    const target = totalRaw === '?' || totalRaw === '？' ? undefined : Number(totalRaw);
    const rightCount =
      rightRaw === '?' || rightRaw === '？' ? undefined : Number(rightRaw);

    return {
      kind: 'equation-blocks',
      equation: `${eqMatch[1]} ${op} ${rightRaw === '？' ? '?' : rightRaw} = ${
        totalRaw === '？' ? '?' : totalRaw
      }`,
      leftCount: Number.isFinite(left) ? Math.min(left, 12) : undefined,
      leftEmoji: question.options[0]?.emoji?.slice(0, 2) || '🧱',
      rightCount:
        rightCount !== undefined && Number.isFinite(rightCount)
          ? Math.min(rightCount, 12)
          : undefined,
      targetCount:
        target !== undefined && Number.isFinite(target)
          ? Math.min(target, 16)
          : undefined,
      caption: question.prompt.length <= 12 ? question.prompt : '想一想问号是几？',
    };
  }

  if (question.subject === 'english') {
    const wordMatch = question.prompt.match(/[A-Za-z][A-Za-z\s'-]{0,16}/);
    return {
      kind: 'phonics-card',
      highlightSymbol: wordMatch ? wordMatch[0].trim() : 'ABC',
      leftEmoji: question.options.find((o) => o.emoji)?.emoji || '🚢',
      caption:
        question.prompt.length <= 14 ? question.prompt : '听一听，选一选',
    };
  }

  if (question.subject === 'chinese') {
    const pinyinMatch = question.prompt.match(/[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜbpmfdtnlgkhjqxrzcsyw]{1,6}/);
    if (pinyinMatch && /[āáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/.test(pinyinMatch[0])) {
      return {
        kind: 'pinyin-tone',
        highlightSymbol: pinyinMatch[0],
        caption: '看声调小滑梯',
      };
    }
    return {
      kind: 'char-picture',
      highlightSymbol: question.options.find((o) => o.emoji)?.emoji || '📜',
      caption:
        question.prompt.length <= 14
          ? question.prompt
          : question.prompt.slice(0, 12) + '…',
    };
  }

  return {
    kind: 'story-stage',
    leftEmoji: question.options.find((o) => o.emoji)?.emoji || '🏗️',
    caption:
      question.prompt.length <= 14
        ? question.prompt
        : question.prompt.slice(0, 14) + '…',
  };
}

function getToneContour(symbol?: string): {
  label: string;
  path: string;
  dotX: number;
  dotY: number;
} {
  if (!symbol) {
    return { label: '四声小滑梯', path: 'M12 22 L88 22', dotX: 50, dotY: 22 };
  }
  if (/[āōēīūǖ]/.test(symbol)) {
    return { label: '一声 · 平平走', path: 'M12 18 L88 18', dotX: 50, dotY: 18 };
  }
  if (/[áóéíúǘ]/.test(symbol)) {
    return { label: '二声 · 往上爬', path: 'M14 40 L86 14', dotX: 66, dotY: 21 };
  }
  if (/[ǎǒěǐǔǚ]/.test(symbol)) {
    return {
      label: '三声 · 拐个弯',
      path: 'M14 22 Q48 48 86 18',
      dotX: 48,
      dotY: 36,
    };
  }
  if (/[àòèìùǜ]/.test(symbol)) {
    return { label: '四声 · 往下滑', path: 'M14 14 L86 42', dotX: 62, dotY: 32 };
  }
  return { label: '拼读声调舞台', path: 'M12 26 Q50 12 88 26', dotX: 50, dotY: 19 };
}

function extractColorTokens(prompt: string): string {
  const short = prompt.trim();
  if (short.length <= 12) return short;
  const eq = short.match(/(\d+\s*[+\-×÷]\s*[\?？\d]+\s*=\s*[\?？\d]+)/);
  if (eq) return eq[1];
  return short.slice(0, 12) + '…';
}

export const AnimatedPromptStage: React.FC<AnimatedPromptStageProps> = ({
  question,
  grade,
  isReadingPrompt,
  onReplay,
}) => {
  const isEarlyKid = grade === 'k1' || grade === 'k3';
  const scene = useMemo(() => getVisualScene(question), [question]);

  const leftCount = Math.min(Math.max(0, scene.leftCount ?? 0), 12);
  const rightCount = Math.min(Math.max(0, scene.rightCount ?? 0), 10);
  const targetCount = Math.min(Math.max(0, scene.targetCount ?? 0), 14);
  const missingCount =
    targetCount > leftCount && !scene.rightCount
      ? Math.min(targetCount - leftCount, 8)
      : 0;

  const isSubtraction = scene.equation?.includes('-') ?? false;
  const toneInfo = getToneContour(scene.highlightSymbol);
  const shortTitle =
    scene.caption ||
    (isEarlyKid ? extractColorTokens(question.prompt) : question.prompt);
  const typeTag = question.typeTag;
  const comboTags = question.comboTags;

  return (
    <section
      className={`vw-anim-stage ${
        isEarlyKid ? 'vw-anim-stage--k' : 'vw-anim-stage--g12'
      } ${isReadingPrompt ? 'vw-anim-stage--reading' : ''}`}
      data-testid="animated-prompt-stage"
    >
      {/* Question Template Type / Combo Tag Badge (#38) */}
      {(typeTag || (comboTags && comboTags.length > 0)) && (
        <div className="vw-type-badge-row" data-testid="question-type-badge">
          {typeTag && (
            <span className="vw-type-badge">
              {comboTags && comboTags.length > 1 ? '🔗 ' : '🏷️ '}
              {typeTag}
            </span>
          )}
          <span className="vw-type-random-pill">🎲 随机出题</span>
        </div>
      )}

      {/* Left: Big Friendly Voice Replay Button */}
      <div className="vw-anim-stage__top">
        <button
          type="button"
          className={`vw-big-speaker ${
            isReadingPrompt ? 'vw-big-speaker--active' : ''
          }`}
          onClick={onReplay}
          aria-label="听题与选项依次朗读"
          data-testid="btn-replay-question-and-options"
        >
          <span className="vw-big-speaker__icon">🔊</span>
          <span className="vw-big-speaker__label">
            {isReadingPrompt ? '朗读中' : '听题'}
          </span>
        </button>

        <div className="vw-anim-stage__headline">
          {isEarlyKid ? (
            <p className="vw-anim-stage__short-title">{shortTitle}</p>
          ) : (
            <p className="vw-anim-stage__g12-prompt">{question.prompt}</p>
          )}
          <span className="vw-anim-stage__sound-badge">
            {isReadingPrompt
              ? '🎵 正在伴读题干与选项…'
              : '👆 点喇叭可重听题目和 A/B/C/D'}
          </span>
        </div>
      </div>

      {/* Animated Visual Scene Canvas (No boring wall-of-text!) */}
      <div className={`vw-scene-canvas vw-scene-canvas--${scene.kind}`}>
        {scene.kind === 'equation-blocks' && (
          <div className="vw-eq-theater">
            {scene.equation && (
              <div className="vw-eq-banner" data-testid="visual-equation-text">
                {scene.equation.split(/\s+/).map((tok, idx) => (
                  <span
                    key={`${tok}-${idx}`}
                    className={`vw-eq-token ${
                      tok === '?' || tok === '？'
                        ? 'vw-eq-token--magic'
                        : /[+\-×÷=]/.test(tok)
                          ? 'vw-eq-token--op'
                          : 'vw-eq-token--num'
                    }`}
                  >
                    {tok}
                  </span>
                ))}
              </div>
            )}

            {/* Animated physical blocks + magic question box + energy bar */}
            <div className="vw-eq-blocks-row">
              {leftCount > 0 && (
                <div className="vw-block-group" aria-label={`左边 ${leftCount} 个`}>
                  {Array.from({ length: leftCount }).map((_, idx) => (
                    <span
                      key={`l-${idx}`}
                      className="vw-bounce-block"
                      style={{ animationDelay: `${idx * 0.12}s` }}
                    >
                      {scene.leftEmoji || '🍎'}
                    </span>
                  ))}
                </div>
              )}

              <span className="vw-eq-op-circle">
                {isSubtraction ? '−' : scene.equation?.includes('×') ? '×' : scene.equation?.includes('÷') ? '÷' : '+'}
              </span>

              {rightCount > 0 ? (
                <div className="vw-block-group" aria-label={`右边 ${rightCount} 个`}>
                  {Array.from({ length: rightCount }).map((_, idx) => (
                    <span
                      key={`r-${idx}`}
                      className="vw-bounce-block vw-bounce-block--alt"
                      style={{ animationDelay: `${idx * 0.12 + 0.2}s` }}
                    >
                      {scene.rightEmoji || scene.leftEmoji || '🧱'}
                    </span>
                  ))}
                </div>
              ) : (
                <div className="vw-magic-box" aria-label="问号魔法盒">
                  <span className="vw-magic-box__q">?</span>
                  <span className="vw-magic-box__sub">
                    {missingCount > 0 ? `还差几` : '算一算'}
                  </span>
                </div>
              )}
            </div>

            {targetCount > 0 && targetCount <= 12 && (
              <div className="vw-energy-track" aria-label={`目标 ${targetCount} 格`}>
                <span className="vw-energy-track__lbl">目标 {targetCount}</span>
                <div className="vw-energy-track__cells">
                  {Array.from({ length: targetCount }).map((_, idx) => {
                    const filled = idx < leftCount && !isSubtraction;
                    return (
                      <span
                        key={`c-${idx}`}
                        className={`vw-energy-cell ${
                          filled ? 'vw-energy-cell--filled' : 'vw-energy-cell--empty'
                        }`}
                        style={{ animationDelay: `${idx * 0.08}s` }}
                      >
                        {filled ? scene.leftEmoji || '●' : '?'}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {scene.kind === 'counting-items' && (
          <div className="vw-count-theater">
            <div className="vw-count-grid">
              {Array.from({
                length: Math.max(1, leftCount || targetCount || 3),
              }).map((_, idx) => (
                <span
                  key={`cnt-${idx}`}
                  className="vw-count-item"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  {scene.leftEmoji || '🍎'}
                </span>
              ))}
            </div>
            {scene.caption && (
              <div className="vw-scene-pill">{scene.caption}</div>
            )}
          </div>
        )}

        {scene.kind === 'pinyin-tone' && (
          <div className="vw-pinyin-theater">
            <div className="vw-pinyin-big">{scene.highlightSymbol || 'ā'}</div>
            <svg viewBox="0 0 100 50" className="vw-tone-svg" aria-hidden="true">
              <path
                d={toneInfo.path}
                fill="none"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
                className="vw-tone-path"
              />
              <circle
                cx={toneInfo.dotX}
                cy={toneInfo.dotY}
                r="6"
                fill="#EF4444"
                className="vw-tone-dot"
              />
            </svg>
            <div className="vw-scene-pill">{toneInfo.label}</div>
          </div>
        )}

        {scene.kind === 'char-picture' && (
          <div className="vw-char-theater">
            <div className="vw-char-frame">
              <span className="vw-char-symbol">
                {scene.highlightSymbol || scene.leftEmoji || '字'}
              </span>
            </div>
            {scene.caption && (
              <div className="vw-scene-pill">{scene.caption}</div>
            )}
          </div>
        )}

        {scene.kind === 'phonics-card' && (
          <div className="vw-phonics-theater">
            <span className="vw-phonics-emoji">
              {scene.leftEmoji || '🚢'}
            </span>
            <div className="vw-phonics-word-card">
              <span className="vw-phonics-word">
                {scene.highlightSymbol || 'ABC'}
              </span>
              {scene.caption && (
                <span className="vw-phonics-sub">{scene.caption}</span>
              )}
            </div>
          </div>
        )}

        {scene.kind === 'story-stage' && (
          <div className="vw-story-theater">
            <span className="vw-story-hero-emoji">
              {scene.leftEmoji || '🏗️'}
            </span>
            <div className="vw-story-caption">
              {scene.caption || shortTitle}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
