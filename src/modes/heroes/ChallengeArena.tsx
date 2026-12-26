import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AudioController,
  ChildProfile,
  GRADE_META,
  JiangsuCityId,
  JiangsuCityMeta,
  QuestionCore,
  QuestionItem,
  QuestionOption,
  SpeechStep,
  SUBJECT_META,
} from '../../types';
import { FALLBACK_JIANGSU_CITIES, HEROES_CATALOG } from './catalog';
import { HeroAvatar } from './HeroAvatar';
import { StrategyPanel } from './StrategyPanel';

export type HeroBand = 'jiangnan' | 'mecha';

export interface ArenaTask {
  question: QuestionItem | QuestionCore;
  isReviewVariant?: boolean;
  originalQuestionId?: string;
}

export interface ChallengeArenaProps {
  heroBand: HeroBand;
  modeTitle: string;
  modeKind: 'city' | 'subject' | 'review';
  targetCityId?: JiangsuCityId;
  tasks: ArenaTask[];
  cities: JiangsuCityMeta[];
  profile: ChildProfile;
  audio: AudioController;
  sessionCombo: number;
  onUpdateCombo: (nextCombo: number) => void;
  onCompleteQuestion: (result: {
    question: QuestionItem | QuestionCore;
    isFirstTryCorrect: boolean;
    isReviewVariant?: boolean;
    originalQuestionId?: string;
  }) => void;
  onUnlockCity: (cityId: JiangsuCityId) => void;
  onUnlockHero: (heroId: string) => void;
  onNextBatch?: () => void;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

const VISUAL_TYPE_LABELS: Record<string, string> = {
  'line-diagram': '📐 线段倍比图示',
  'reverse-flow': '🔄 逆向倒推链条',
  'poem-scene': '🎋 古诗意境画面',
  phonics: '🔤 英语结构拆解',
  'number-bond': '🧩 数量关系分解',
};

export const ChallengeArena: React.FC<ChallengeArenaProps> = ({
  heroBand,
  modeTitle,
  modeKind,
  targetCityId,
  tasks,
  cities,
  profile,
  audio,
  sessionCombo,
  onUpdateCombo,
  onCompleteQuestion,
  onUnlockCity,
  onUnlockHero,
  onNextBatch,
  onExit,
}) => {
  const [taskIndex, setTaskIndex] = useState(0);
  const [stageSummaryOpen, setStageSummaryOpen] = useState(false);

  // Per-question interaction state
  const [lockedOptionIds, setLockedOptionIds] = useState<string[]>([]);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [assembledIds, setAssembledIds] = useState<string[]>([]);
  const [lockedAssembleKeys, setLockedAssembleKeys] = useState<string[]>([]);
  const [assembleSlotFeedback, setAssembleSlotFeedback] = useState<Record<number, 'ok' | 'fix'>>({});
  const [balancePickedIds, setBalancePickedIds] = useState<string[]>([]);
  const [lockedBalanceKeys, setLockedBalanceKeys] = useState<string[]>([]);

  // Sequential A/B/C/D read-aloud spotlight state
  const [spotlightOptionId, setSpotlightOptionId] = useState<string | null>(null);
  const [isReadingSequence, setIsReadingSequence] = useState(false);

  // Anti-guessing scaffold & 1.2s buffer state
  const [hadMistake, setHadMistake] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [showScaffoldModal, setShowScaffoldModal] = useState(false);
  const [hasSeenScaffold, setHasSeenScaffold] = useState(false);
  const [bufferMs, setBufferMs] = useState(0);

  // Unlock & reward feedback banners for current question
  const [earnedStarsBanner, setEarnedStarsBanner] = useState<number>(0);
  const [unlockedCityBanner, setUnlockedCityBanner] = useState<JiangsuCityMeta | null>(null);
  const [unlockedHeroBanner, setUnlockedHeroBanner] = useState<string | null>(null);
  const [stageFirstTryCount, setStageFirstTryCount] = useState(0);

  // Synchronous refs to block sub-millisecond rapid blind-click bursts
  const lockedOptionsRef = useRef<Set<string>>(new Set());
  const bufferLockRef = useRef<boolean>(false);
  const solvedRef = useRef<boolean>(false);
  const timerRef = useRef<number | null>(null);
  const readActiveRef = useRef<boolean>(true);

  const activeCities = cities.length > 0 ? cities : FALLBACK_JIANGSU_CITIES;
  const currentTask: ArenaTask | undefined = tasks[taskIndex];
  const currentQuestion = currentTask?.question;

  const currentCity = useMemo(() => {
    if (!currentQuestion) return activeCities[0];
    return (
      activeCities.find((c) => c.id === currentQuestion.cityId) ??
      activeCities.find((c) => c.id === targetCityId) ??
      activeCities[0]
    );
  }, [activeCities, currentQuestion, targetCityId]);

  const companionHero = useMemo(() => {
    const preferredId = currentQuestion?.heroId || profile.selectedHero || 'jinling-mecha';
    return (
      HEROES_CATALOG.find((h) => h.id === preferredId) ??
      HEROES_CATALOG.find((h) => h.id === profile.selectedHero) ??
      HEROES_CATALOG[0]
    );
  }, [currentQuestion?.heroId, profile.selectedHero]);

  const stopReadSequence = useCallback(() => {
    setSpotlightOptionId(null);
    setIsReadingSequence(false);
    audio.cancelSpeech?.();
  }, [audio]);

  const startGuidedReadAloud = useCallback(
    (q: QuestionItem | QuestionCore) => {
      const qIsEnglish = q.subject === 'english' || q.voiceLang === 'en-US';
      const qLang: 'zh-CN' | 'en-US' = q.voiceLang ?? (qIsEnglish ? 'en-US' : 'zh-CN');

      // Only run A/B/C/D spotlight sequence for choice / strategy questions
      const hasLetteredOptions = q.interaction === 'choice' || q.interaction === 'strategy';
      if (!audio.speakSequence) {
        audio.speak(q.voiceText, qLang);
        return;
      }

      setSpotlightOptionId(null);
      setIsReadingSequence(true);

      const steps: SpeechStep[] = [
        {
          text: q.voiceText,
          lang: qLang,
          onStart: () => {
            if (readActiveRef.current) setSpotlightOptionId(null);
          },
        },
      ];

      if (hasLetteredOptions && q.options.length > 0) {
        q.options.forEach((opt, idx) => {
          const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
          const optText = (opt.audioText || opt.label).trim();
          const optLang: 'zh-CN' | 'en-US' =
            qIsEnglish && /^[A-Za-z0-9\s.,!?'":;-]+$/.test(optText) ? 'en-US' : 'zh-CN';
          steps.push({
            text: `${letter}，${optText}`,
            lang: optLang,
            onStart: () => {
              if (readActiveRef.current) setSpotlightOptionId(opt.id);
            },
            onEnd: () => {
              if (readActiveRef.current && idx === q.options.length - 1) {
                setSpotlightOptionId(null);
                setIsReadingSequence(false);
              }
            },
          });
        });
      } else {
        steps[0].onEnd = () => {
          if (readActiveRef.current) {
            setSpotlightOptionId(null);
            setIsReadingSequence(false);
          }
        };
      }

      audio.speakSequence(steps);
    },
    [audio]
  );

  // Reset per-question states whenever taskIndex or question changes
  useEffect(() => {
    readActiveRef.current = true;
    lockedOptionsRef.current = new Set();
    bufferLockRef.current = false;
    solvedRef.current = false;
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setLockedOptionIds([]);
    setSelectedRightId(null);
    setAssembledIds([]);
    setLockedAssembleKeys([]);
    setAssembleSlotFeedback({});
    setBalancePickedIds([]);
    setLockedBalanceKeys([]);
    setSpotlightOptionId(null);
    setIsReadingSequence(false);
    setHadMistake(false);
    setIsSolved(false);
    setShowScaffoldModal(false);
    setHasSeenScaffold(false);
    setBufferMs(0);
    setEarnedStarsBanner(0);
    setUnlockedCityBanner(null);
    setUnlockedHeroBanner(null);

    return () => {
      readActiveRef.current = false;
    };
  }, [taskIndex, currentQuestion?.id]);

  // Reset batch progress when tasks array changes (e.g., "换一组新题")
  useEffect(() => {
    setTaskIndex(0);
    setStageSummaryOpen(false);
    setStageFirstTryCount(0);
  }, [tasks]);

  // Keep top navigation bar visible at scrollTop = 0 when entering or advancing stages
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const scroller = document.getElementById('world-scroll-container');
      if (scroller) {
        scroller.scrollTop = 0;
      }
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [taskIndex, currentQuestion?.id, stageSummaryOpen]);

  // Cleanup timer & speech sequence on unmount
  useEffect(() => {
    return () => {
      readActiveRef.current = false;
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
      audio.cancelSpeech?.();
    };
  }, [audio]);

  const triggerScaffoldWithBuffer = (echoText?: string) => {
    if (!currentQuestion) return;
    bufferLockRef.current = true;
    setSpotlightOptionId(null);
    setIsReadingSequence(false);
    setHadMistake(true);
    setHasSeenScaffold(true);
    setShowScaffoldModal(true);
    setBufferMs(1200);
    onUpdateCombo(0);

    audio.playSfx('hint');
    if (echoText && audio.speakSequence) {
      audio.speakSequence([
        { text: echoText, lang: 'zh-CN' },
        { text: currentQuestion.scaffold.voicePrompt, lang: 'zh-CN', slow: true },
      ]);
    } else if (echoText) {
      audio.speak(`${echoText} ${currentQuestion.scaffold.voicePrompt}`, 'zh-CN', true);
    } else {
      audio.speak(currentQuestion.scaffold.voicePrompt, 'zh-CN', true);
    }

    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    const startedAt = Date.now();
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const remain = Math.max(0, 1200 - elapsed);
      setBufferMs(remain);
      if (remain <= 0) {
        bufferLockRef.current = false;
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      }
    }, 100);
  };

  const handleSolveSuccess = (rightOptionId?: string, echoText?: string) => {
    if (!currentQuestion || solvedRef.current) return;
    solvedRef.current = true;
    setSpotlightOptionId(null);
    setIsReadingSequence(false);
    setIsSolved(true);
    if (rightOptionId) {
      setSelectedRightId(rightOptionId);
    }

    const firstTry = !hadMistake;
    const isRev = Boolean(currentTask?.isReviewVariant);
    const starsAdded = isRev ? (firstTry ? 6 : 1) : firstTry ? 3 : 1;
    setEarnedStarsBanner(starsAdded);
    if (firstTry) {
      setStageFirstTryCount((c) => c + 1);
    }

    const nextCombo = firstTry ? sessionCombo + 1 : 0;
    onUpdateCombo(nextCombo);

    onCompleteQuestion({
      question: currentQuestion,
      isFirstTryCorrect: firstTry,
      isReviewVariant: currentTask?.isReviewVariant,
      originalQuestionId: currentTask?.originalQuestionId,
    });

    const isFinalTask = taskIndex >= tasks.length - 1;
    const candidateCityId: JiangsuCityId =
      modeKind === 'city' && targetCityId ? targetCityId : currentQuestion.cityId;

    const shouldUnlockCity =
      (modeKind === 'city' && (isFinalTask || tasks.length === 1)) ||
      nextCombo >= 2;

    if (shouldUnlockCity && !profile.unlockedCities.includes(candidateCityId)) {
      onUnlockCity(candidateCityId);
      const cityMeta = activeCities.find((c) => c.id === candidateCityId) ?? null;
      setUnlockedCityBanner(cityMeta);
      audio.playSfx('fanfare');
    } else {
      audio.playSfx('success');
    }

    // Echo user selection followed by celebratory confirmation
    const praiseText = firstTry
      ? isRev
        ? '太棒了，变式题一次破阵，获得双倍星星！'
        : '回答正确，破阵成功！'
      : '想通啦，闯关成功！';
    if (echoText && audio.speakSequence) {
      audio.speakSequence([
        { text: echoText, lang: 'zh-CN' },
        { text: praiseText, lang: 'zh-CN' },
      ]);
    } else if (echoText) {
      audio.speak(`${echoText} ${praiseText}`, 'zh-CN');
    } else {
      audio.speak(praiseText, 'zh-CN');
    }

    // Check Hero Unlock based on projected stars
    const projectedStars = profile.stars + starsAdded;
    for (const hero of HEROES_CATALOG) {
      if (
        hero.unlockStars > 0 &&
        projectedStars >= hero.unlockStars &&
        !profile.unlockedHeroes.includes(hero.id)
      ) {
        onUnlockHero(hero.id);
        setUnlockedHeroBanner(`${hero.title} · ${hero.name}`);
        audio.playSfx('unlock');
        break;
      }
    }
  };

  if (!currentQuestion) {
    return (
      <div className="hw-empty-card">
        <p>当前关卡队列已全部完成！</p>
        <button type="button" onClick={onExit} className="hw-primary-btn">
          返回少年团大本营
        </button>
      </div>
    );
  }

  // Stage Grand Summary Screen after finishing all tasks in the queue
  if (stageSummaryOpen) {
    const cityUnlockedNow =
      targetCityId &&
      (profile.unlockedCities.includes(targetCityId) || unlockedCityBanner?.id === targetCityId);
    const targetCityMeta =
      activeCities.find((c) => c.id === (targetCityId ?? currentCity.id)) ?? currentCity;

    return (
      <div className="hw-stage-summary">
        <HeroAvatar heroId={companionHero.id} size="lg" active />
        <span className="hw-summary-kicker">
          {heroBand === 'jiangnan' ? '青绿江南绘卷 · 破阵战报' : '星际金陵终端 · 破阵战报'}
        </span>
        <h2 className="hw-summary-title">{modeTitle} · 圆满凯旋！</h2>
        <p className="hw-summary-sub">
          本组破阵 <strong>{tasks.length}</strong> 关 · 一次破阵 <strong>{stageFirstTryCount}</strong> 关
        </p>

        {modeKind === 'city' && (
          <div className="hw-summary-city-card">
            <div className="hw-summary-city-badge">
              <span>{targetCityMeta.emoji}</span>
              <div>
                <strong>
                  {targetCityMeta.name} · {targetCityMeta.nickname}
                </strong>
                <small>
                  地标勋章：{targetCityMeta.landmark} {cityUnlockedNow ? '（已点亮 ★）' : ''}
                </small>
              </div>
            </div>
            <p className="hw-summary-culture">{targetCityMeta.cultureFact}</p>
          </div>
        )}

        <div className="hw-summary-actions">
          {onNextBatch && modeKind !== 'review' && (
            <button
              type="button"
              onClick={() => {
                audio.playSfx('tap');
                onNextBatch();
              }}
              className="hw-primary-btn"
            >
              🔄 换一组新题继续破阵
            </button>
          )}
          <button
            type="button"
            onClick={onExit}
            className={onNextBatch && modeKind !== 'review' ? 'hw-secondary-btn hw-full-btn' : 'hw-primary-btn'}
          >
            🗺️ 返回大本营继续探索
          </button>
        </div>
      </div>
    );
  }

  const isEnglish =
    currentQuestion.subject === 'english' || currentQuestion.voiceLang === 'en-US';
  const isGuofengCard =
    heroBand === 'jiangnan' ||
    currentQuestion.subject === 'chinese' ||
    currentQuestion.subject === 'jiangsu';
  const subjectInfo = SUBJECT_META[currentQuestion.subject];

  // --- Handlers for 'choice' & 'strategy' ---
  const handleSelectOption = (opt: QuestionOption, idx: number) => {
    if (solvedRef.current || bufferLockRef.current) return;
    if (lockedOptionsRef.current.has(opt.id)) return;

    stopReadSequence();
    const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
    const echoLabel = opt.audioText || opt.label;
    const echoText = `你选了 ${letter}，${echoLabel}！`;

    if (opt.id === currentQuestion.correctAnswer) {
      handleSolveSuccess(opt.id, echoText);
    } else {
      lockedOptionsRef.current.add(opt.id);
      setLockedOptionIds((prev) => (prev.includes(opt.id) ? prev : [...prev, opt.id]));
      triggerScaffoldWithBuffer(echoText);
    }
  };

  // --- Handlers for 'assemble' ---
  const targetSlotCount =
    currentQuestion.correctOrder && currentQuestion.correctOrder.length > 0
      ? currentQuestion.correctOrder.length
      : currentQuestion.options.length;

  const handlePickAssembleChip = (opt: QuestionOption) => {
    if (solvedRef.current || bufferLockRef.current) return;
    if (assembledIds.includes(opt.id) || assembledIds.length >= targetSlotCount) return;

    stopReadSequence();
    audio.playSfx('tap');
    if (isEnglish && (opt.audioText || opt.label)) {
      audio.speak(opt.audioText || opt.label, 'en-US');
    }
    setAssembleSlotFeedback({});
    setAssembledIds((prev) => [...prev, opt.id]);
  };

  const handleRemoveAssembleSlot = (slotIdx: number) => {
    if (solvedRef.current || bufferLockRef.current) return;
    audio.playSfx('tap');
    setAssembleSlotFeedback({});
    setAssembledIds((prev) => prev.filter((_, i) => i !== slotIdx));
  };

  const handleClearAssemble = () => {
    if (solvedRef.current || bufferLockRef.current) return;
    audio.playSfx('tap');
    setAssembleSlotFeedback({});
    setAssembledIds([]);
  };

  const assembledSentenceText = useMemo(() => {
    const tokens = assembledIds
      .map((id) => currentQuestion.options.find((o) => o.id === id)?.label ?? '')
      .filter(Boolean);
    return isEnglish ? tokens.join(' ') : tokens.join('');
  }, [assembledIds, currentQuestion.options, isEnglish]);

  const currentAssembleKey = assembledIds.join('|');
  const isCurrentAssembleLocked =
    assembledIds.length === targetSlotCount && lockedAssembleKeys.includes(currentAssembleKey);

  const handleVerifyAssemble = () => {
    if (solvedRef.current || bufferLockRef.current) return;
    if (assembledIds.length < targetSlotCount || isCurrentAssembleLocked) return;

    stopReadSequence();
    const expected = currentQuestion.correctOrder ?? [];
    const exactIdMatch =
      expected.length === assembledIds.length &&
      expected.every((id, i) => id === assembledIds[i]);

    const expectedLabels = expected.map(
      (id) => currentQuestion.options.find((o) => o.id === id)?.label?.trim() ?? id
    );
    const actualLabels = assembledIds.map(
      (id) => currentQuestion.options.find((o) => o.id === id)?.label?.trim() ?? id
    );
    const labelMatch =
      expectedLabels.length === actualLabels.length &&
      expectedLabels.every((lbl, i) => lbl === actualLabels[i]);

    const echoText = `你拼了：${assembledSentenceText}`;
    if (exactIdMatch || labelMatch) {
      handleSolveSuccess(undefined, echoText);
    } else {
      setLockedAssembleKeys((prev) =>
        prev.includes(currentAssembleKey) ? prev : [...prev, currentAssembleKey]
      );
      const fb: Record<number, 'ok' | 'fix'> = {};
      assembledIds.forEach((id, idx) => {
        fb[idx] = expected[idx] === id ? 'ok' : 'fix';
      });
      setAssembleSlotFeedback(fb);
      triggerScaffoldWithBuffer(echoText);
    }
  };

  // --- Handlers for 'balance' (Defensive fallback) ---
  const initialVal = currentQuestion.initialValue ?? 0;
  const targetVal = currentQuestion.targetValue ?? 0;
  const currentBalanceSum =
    initialVal +
    balancePickedIds.reduce((acc, id) => {
      const opt = currentQuestion.options.find((o) => o.id === id);
      return acc + (opt?.value ?? 0);
    }, 0);
  const currentBalanceKey = [...balancePickedIds].sort().join('|');
  const isCurrentBalanceLocked =
    balancePickedIds.length > 0 && lockedBalanceKeys.includes(currentBalanceKey);

  const handleToggleBalanceChip = (optId: string) => {
    if (solvedRef.current || bufferLockRef.current) return;
    audio.playSfx('tap');
    setBalancePickedIds((prev) =>
      prev.includes(optId) ? prev.filter((x) => x !== optId) : [...prev, optId]
    );
  };

  const handleVerifyBalance = () => {
    if (solvedRef.current || bufferLockRef.current || isCurrentBalanceLocked) return;
    stopReadSequence();
    const echoText = `你配了 ${currentBalanceSum}！`;
    if (currentBalanceSum === targetVal) {
      handleSolveSuccess(undefined, echoText);
    } else {
      setLockedBalanceKeys((prev) =>
        prev.includes(currentBalanceKey) ? prev : [...prev, currentBalanceKey]
      );
      triggerScaffoldWithBuffer(echoText);
    }
  };

  const handleNextStep = () => {
    stopReadSequence();
    audio.playSfx('tap');
    if (taskIndex + 1 < tasks.length) {
      setTaskIndex((i) => i + 1);
    } else {
      if (modeKind === 'city' && targetCityId && !profile.unlockedCities.includes(targetCityId)) {
        onUnlockCity(targetCityId);
      }
      setStageSummaryOpen(true);
    }
  };

  const renderVisualSceneBanner = () => {
    const isPoem = currentQuestion.subject === 'chinese';
    if (heroBand === 'jiangnan') {
      return (
        <div className={`hw-scene-banner is-jiangnan ${isPoem ? 'is-poem' : ''}`}>
          <span className="hw-scene-icon" aria-hidden="true">
            {isPoem ? '🎋' : isEnglish ? '💬' : currentQuestion.subject === 'math' ? '📐' : currentCity.emoji}
          </span>
          <span className="hw-scene-caption">
            {currentQuestion.visualScene?.caption ||
              (isPoem
                ? '青绿水墨 · 诗意解谜卷轴'
                : isEnglish
                  ? '双语对话 · 江南情境演练'
                  : currentQuestion.subject === 'math'
                    ? '数形结合 · 动态策略画卷'
                    : `${currentCity.name} · 人文科学探索`)}
          </span>
        </div>
      );
    }
    return (
      <div className="hw-scene-banner is-mecha">
        <span className="hw-radar-sweep" aria-hidden="true" />
        <span className="hw-scene-icon" aria-hidden="true">
          {currentQuestion.subject === 'math' ? '⚡' : isEnglish ? '🌐' : isPoem ? '📜' : '🛰️'}
        </span>
        <span className="hw-scene-caption">
          {currentQuestion.visualScene?.caption ||
            `金陵机甲战术终端 · ${currentCity.name}扇区`}
        </span>
      </div>
    );
  };

  const isSpotlighting = spotlightOptionId !== null;

  return (
    <div className="hw-arena">
      {/* Arena Top Navigation & Combo Strip */}
      <div className="hw-arena-topbar">
        <button
          type="button"
          onClick={() => {
            stopReadSequence();
            onExit();
          }}
          className="hw-back-btn"
        >
          ← 返回
        </button>

        <div className="hw-arena-progress">
          <span className="hw-arena-mode-pill">
            {currentCity.emoji} {currentCity.name} · {subjectInfo.label}
          </span>
          <span className="hw-arena-step-text">
            {taskIndex + 1} / {tasks.length}
          </span>
        </div>

        {sessionCombo >= 2 ? (
          <div className="hw-combo-flame" aria-label={`当前连击 ${sessionCombo}`}>
            🔥 {sessionCombo}连击
          </div>
        ) : (
          <div className="hw-grade-badge">{GRADE_META[currentQuestion.grade].shortLabel}</div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="hw-progress-track" aria-hidden="true">
        <div
          className="hw-progress-fill"
          style={{ width: `${((taskIndex + (isSolved ? 1 : 0.35)) / tasks.length) * 100}%` }}
        />
      </div>

      {/* Prompt Card with Age-Band Visual Animation & Guided Read-Aloud */}
      <div className={`hw-prompt-card is-band-${heroBand}`}>
        {renderVisualSceneBanner()}
        <div className="hw-prompt-header">
          <HeroAvatar
            heroId={companionHero.id}
            size="sm"
            active={isSolved || isReadingSequence}
            onClick={() => {
              audio.playSfx('tap');
              audio.speak(companionHero.motto, 'zh-CN');
            }}
          />
          <div className="hw-prompt-meta">
            <div className="hw-prompt-tags">
              <span className="hw-scene-tag">{currentQuestion.sceneTitle}</span>
              {(currentQuestion.typeTag || (currentQuestion.comboTags && currentQuestion.comboTags.length > 0)) && (
                <span className="hw-combo-tag">
                  🔗 {currentQuestion.typeTag || currentQuestion.comboTags!.join(' × ')}
                </span>
              )}
              {currentTask.isReviewVariant && (
                <span className="hw-variant-tag">⚡ 同考点变式重练</span>
              )}
            </div>
            <span className="hw-hero-assist-line">
              {companionHero.title}·{companionHero.name} 协同破阵
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (isReadingSequence) {
                stopReadSequence();
              } else {
                startGuidedReadAloud(currentQuestion);
              }
            }}
            className={`hw-speak-btn ${isReadingSequence ? 'is-playing' : ''}`}
            aria-label={isReadingSequence ? '停止朗读导览' : '听题与选项依次朗读'}
          >
            {isReadingSequence ? '⏹ 读题中' : '🔊 听题+选项'}
          </button>
        </div>

        <p className="hw-prompt-text">{currentQuestion.prompt}</p>
      </div>

      {/* Pinned Inline Tactical Scaffold Reference (visible after child reads the modal so steps stay handy!) */}
      {hasSeenScaffold && !isSolved && (
        <div className="hw-inline-scaffold">
          <div className="hw-inline-scaffold-head">
            <span>💡 少年团战术锦囊 · {currentQuestion.scaffold.title}</span>
            <button
              type="button"
              onClick={() => {
                setShowScaffoldModal(true);
                audio.speak(currentQuestion.scaffold.voicePrompt, 'zh-CN', true);
              }}
              className="hw-inline-scaffold-btn"
            >
              🔊 展开重听
            </button>
          </div>
          <ol className="hw-inline-scaffold-steps">
            {currentQuestion.scaffold.steps.map((step, sIdx) => (
              <li key={sIdx}>{step}</li>
            ))}
          </ol>
          {currentQuestion.scaffold.visualData && (
            <div className="hw-inline-visual">{currentQuestion.scaffold.visualData}</div>
          )}
        </div>
      )}

      {/* INTERACTION 1: Sujiao Math 'strategy' Visualization + Tactical Options */}
      {currentQuestion.interaction === 'strategy' && (
        <>
          <StrategyPanel
            diagram={currentQuestion.strategyDiagram}
            onPlayTap={() => audio.playSfx('tap')}
          />
          <div
            className={`hw-options-list ${isSpotlighting ? 'is-spotlighting' : ''}`}
            role="group"
            aria-label="选择破阵方案"
          >
            {currentQuestion.options.map((opt, idx) => {
              const isLocked = lockedOptionIds.includes(opt.id);
              const isRightSelected = isSolved && opt.id === currentQuestion.correctAnswer;
              const isSpotlight = spotlightOptionId === opt.id;
              const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isLocked || isSolved || bufferMs > 0}
                  onClick={() => handleSelectOption(opt, idx)}
                  className={`hw-option-card is-tactical ${isLocked ? 'is-locked' : ''} ${
                    isRightSelected ? 'is-correct' : ''
                  } ${isSpotlight ? 'is-spotlight' : ''}`}
                >
                  <span className="hw-option-index">{letter}</span>
                  <span className="hw-option-body">
                    {opt.emoji && <span className="hw-option-emoji">{opt.emoji}</span>}
                    <span className="hw-option-label">{opt.label}</span>
                  </span>
                  {isLocked && <span className="hw-option-status">🔒 已排除</span>}
                  {isRightSelected && <span className="hw-option-status is-win">✨ 破阵</span>}
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* INTERACTION 2: 'choice' (Guofeng Scroll or Sci-Fi Tactical Cards with A/B/C/D Spotlight) */}
      {currentQuestion.interaction === 'choice' && (
        <div
          className={`hw-options-list ${isSpotlighting ? 'is-spotlighting' : ''}`}
          role="group"
          aria-label="闯关选项"
        >
          {currentQuestion.options.map((opt, idx) => {
            const isLocked = lockedOptionIds.includes(opt.id);
            const isRightSelected =
              isSolved && (opt.id === selectedRightId || opt.id === currentQuestion.correctAnswer);
            const isSpotlight = spotlightOptionId === opt.id;
            const letter = OPTION_LETTERS[idx] ?? String(idx + 1);

            return (
              <div key={opt.id} className="hw-option-row-wrap">
                <button
                  type="button"
                  disabled={isLocked || isSolved || bufferMs > 0}
                  onClick={() => handleSelectOption(opt, idx)}
                  className={`hw-option-card ${isGuofengCard ? 'is-scroll' : 'is-tactical'} ${
                    isLocked ? 'is-locked' : ''
                  } ${isRightSelected ? 'is-correct' : ''} ${isSpotlight ? 'is-spotlight' : ''}`}
                >
                  <span className="hw-option-index">{letter}</span>
                  <span className="hw-option-body">
                    {opt.emoji && <span className="hw-option-emoji">{opt.emoji}</span>}
                    <span className="hw-option-label">{opt.label}</span>
                  </span>
                  {isLocked && <span className="hw-option-status">🔒 已排除</span>}
                  {isRightSelected && <span className="hw-option-status is-win">✨ 正解</span>}
                </button>

                {(opt.audioText || isEnglish) && (
                  <button
                    type="button"
                    onClick={() => {
                      stopReadSequence();
                      audio.speak(
                        opt.audioText || opt.label,
                        isEnglish ? 'en-US' : 'zh-CN'
                      );
                    }}
                    className="hw-option-audio-btn"
                    aria-label={`试听选项 ${letter} ${opt.label}`}
                  >
                    🔊
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* INTERACTION 3: 'assemble' (Classical Poetry Feihualing / Yilin English Dialogue Bubble) */}
      {currentQuestion.interaction === 'assemble' && (
        <div className={`hw-assemble-box ${isEnglish ? 'is-english' : 'is-poetry'}`}>
          <div className="hw-assemble-head">
            <span className="hw-assemble-badge">
              {isEnglish
                ? '💬 译林英语对话拼装（点选词块入槽，点槽位可退回）'
                : '🎋 古诗词飞花拼句（点选诗句碎片入槽，点槽位可退回）'}
            </span>
            <div className="hw-assemble-tools">
              {isEnglish && assembledIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => audio.speak(assembledSentenceText, 'en-US')}
                  className="hw-mini-tool-btn"
                >
                  🔊 试听整句
                </button>
              )}
              {!isSolved && assembledIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAssemble}
                  className="hw-mini-tool-btn"
                >
                  ↺ 清空重排
                </button>
              )}
            </div>
          </div>

          <div className="hw-assemble-slots" aria-label="已拼装词句槽位">
            {Array.from({ length: targetSlotCount }).map((_, sIdx) => {
              const chipId = assembledIds[sIdx];
              const chip = currentQuestion.options.find((o) => o.id === chipId);
              const fb = assembleSlotFeedback[sIdx];
              return (
                <button
                  key={`slot-${sIdx}`}
                  type="button"
                  disabled={!chip || isSolved || bufferMs > 0}
                  onClick={() => chip && handleRemoveAssembleSlot(sIdx)}
                  className={`hw-slot-item ${chip ? 'is-filled' : 'is-empty'} ${
                    fb === 'ok' ? 'is-slot-ok' : fb === 'fix' ? 'is-slot-fix' : ''
                  } ${isSolved ? 'is-slot-win' : ''}`}
                >
                  {chip ? (
                    <>
                      {chip.emoji && <span>{chip.emoji}</span>}
                      <span>{chip.label}</span>
                    </>
                  ) : (
                    <span className="hw-slot-placeholder">{sIdx + 1}</span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="hw-assemble-pool" role="group" aria-label="候选词块碎片">
            {currentQuestion.options.map((opt) => {
              const used = assembledIds.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={used || isSolved || bufferMs > 0 || assembledIds.length >= targetSlotCount}
                  onClick={() => handlePickAssembleChip(opt)}
                  className={`hw-chip-btn ${used ? 'is-used' : ''}`}
                >
                  {opt.emoji && <span>{opt.emoji}</span>}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {!isSolved && (
            <button
              type="button"
              disabled={
                assembledIds.length < targetSlotCount ||
                isCurrentAssembleLocked ||
                bufferMs > 0
              }
              onClick={handleVerifyAssemble}
              className="hw-verify-btn"
            >
              {isCurrentAssembleLocked
                ? '🔒 该组合已排除 · 请点击上方词块调整顺序'
                : assembledIds.length < targetSlotCount
                  ? `还需选入 ${targetSlotCount - assembledIds.length} 个词块`
                  : '⚡ 确认拼句破阵'}
            </button>
          )}
        </div>
      )}

      {/* INTERACTION 4 (Defensive): 'balance' Energy Cabin */}
      {currentQuestion.interaction === 'balance' && (
        <div className="hw-balance-box">
          <div className="hw-balance-meters">
            <div>
              <small>初始数量</small>
              <strong>{initialVal}</strong>
            </div>
            <div>
              <small>当前数量</small>
              <strong className={currentBalanceSum === targetVal ? 'is-hit' : ''}>
                {currentBalanceSum}
              </strong>
            </div>
            <div>
              <small>目标数量</small>
              <strong>{targetVal}</strong>
            </div>
          </div>
          <div className="hw-assemble-pool">
            {currentQuestion.options.map((opt) => {
              const picked = balancePickedIds.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isSolved || bufferMs > 0}
                  onClick={() => handleToggleBalanceChip(opt.id)}
                  className={`hw-chip-btn ${picked ? 'is-picked' : ''}`}
                >
                  {opt.emoji && <span>{opt.emoji}</span>}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
          {!isSolved && (
            <button
              type="button"
              disabled={balancePickedIds.length === 0 || isCurrentBalanceLocked || bufferMs > 0}
              onClick={handleVerifyBalance}
              className="hw-verify-btn"
            >
              {isCurrentBalanceLocked ? '🔒 该配比已排除 · 请调整模块' : '⚡ 启动能量校准'}
            </button>
          )}
        </div>
      )}

      {/* Victory Explanation & Cultural Heritage Card */}
      {isSolved && (
        <div className="hw-victory-card" role="status">
          <div className="hw-victory-head">
            <span className="hw-victory-badge">
              {!hadMistake
                ? currentTask.isReviewVariant
                  ? `🌟 变式掌握双倍星 +${earnedStarsBanner} ⭐`
                  : `⚡ 一次破阵通关 +${earnedStarsBanner} ⭐`
                : `💡 锦囊悟道通关 +${earnedStarsBanner} ⭐`}
            </span>
            <button
              type="button"
              onClick={() => audio.speak(currentQuestion.explanation, 'zh-CN')}
              className="hw-mini-tool-btn"
            >
              🔊 听解析
            </button>
          </div>

          {hadMistake && !currentTask.isReviewVariant && (
            <div className="hw-variant-queued-tip">
              📌 同考点变式题已自动加入【破阵重练营】，稍后一次通关可赢双倍星星！
            </div>
          )}

          {unlockedCityBanner && (
            <div className="hw-unlock-toast is-city">
              🏮 成功点亮【{unlockedCityBanner.name} · {unlockedCityBanner.landmark}】城市勋章！
            </div>
          )}

          {unlockedHeroBanner && (
            <div className="hw-unlock-toast is-hero">
              ⚔️ 新英雄响应集结：【{unlockedHeroBanner}】正式加入江海少年团！
            </div>
          )}

          <p className="hw-explanation-text">{currentQuestion.explanation}</p>

          <button type="button" onClick={handleNextStep} className="hw-primary-btn">
            {taskIndex + 1 < tasks.length ? '继续破阵下一关 →' : '🏆 查看破阵战报与勋章'}
          </button>
        </div>
      )}

      {/* "少年团战术锦囊" Step-by-Step Scaffold Modal (with 1.2s Calm Thinking Buffer) */}
      {showScaffoldModal &&
        typeof document !== 'undefined' &&
        (() => {
          const phoneEl = document.getElementById('phone-viewport');
          const modalNode = (
            <div
              className={`hw-scaffold-backdrop is-band-${heroBand} ${phoneEl ? 'is-in-phone' : ''}`}
              data-hero-band={heroBand}
              role="dialog"
              aria-modal="true"
              aria-label="少年团战术锦囊分步拆解"
            >
              <div className="hw-scaffold-modal">
                <div className="hw-scaffold-top">
                  <HeroAvatar heroId={companionHero.id} size="sm" active />
                  <div className="hw-scaffold-heading">
                    <span className="hw-scaffold-kicker">
                      🛡️ 少年团战术锦囊 · 已锁定排除刚才的尝试
                    </span>
                    <h3 className="hw-scaffold-title">{currentQuestion.scaffold.title}</h3>
                  </div>
                </div>

                <p className="hw-scaffold-encourage">
                  别急着盲猜！刚才的误区已帮你排除锁定，跟着 {companionHero.name} 分步拆解线索：
                </p>

                <div className="hw-scaffold-steps">
                  {currentQuestion.scaffold.steps.map((step, idx) => (
                    <div key={idx} className="hw-scaffold-step-card">
                      <span className="hw-step-num">0{idx + 1}</span>
                      <p className="hw-step-body">{step}</p>
                    </div>
                  ))}
                </div>

                {currentQuestion.scaffold.visualData && (
                  <div className="hw-scaffold-visual-box">
                    <span className="hw-scaffold-visual-tag">
                      {VISUAL_TYPE_LABELS[currentQuestion.scaffold.visualType ?? ''] ??
                        '🔍 关键关系图解'}
                    </span>
                    <div className="hw-scaffold-visual-content">
                      {currentQuestion.scaffold.visualData}
                    </div>
                  </div>
                )}

                <div className="hw-scaffold-footer">
                  <button
                    type="button"
                    onClick={() =>
                      audio.speak(currentQuestion.scaffold.voicePrompt, 'zh-CN', true)
                    }
                    className="hw-scaffold-voice-btn"
                  >
                    🔊 慢速语音讲解
                  </button>

                  <button
                    type="button"
                    disabled={bufferMs > 0}
                    onClick={() => {
                      audio.playSfx('tap');
                      setShowScaffoldModal(false);
                    }}
                    className={`hw-scaffold-confirm-btn ${bufferMs > 0 ? 'is-buffering' : ''}`}
                  >
                    {bufferMs > 0
                      ? `🧠 思考缓冲 ${(bufferMs / 1000).toFixed(1)}s...`
                      : '💡 我想通了，继续破阵！'}
                  </button>
                </div>
              </div>
            </div>
          );
          return createPortal(modalNode, phoneEl ?? document.body);
        })()}
    </div>
  );
};
