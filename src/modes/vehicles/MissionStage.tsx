import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AudioController,
  ChildProfile,
  JiangsuCityId,
  JiangsuCityMeta,
  QuestionCore,
  QuestionItem,
  QuestionOption,
  SUBJECT_META,
} from '../../types';
import {
  FALLBACK_JIANGSU_SITES,
  getBalanceDisplayMeta,
  getVehicleById,
  VEHICLES_CATALOG,
} from './catalog';
import { ScaffoldPanel } from './ScaffoldPanel';
import { VehicleAnimState, VehicleSvg } from './VehicleSvg';

export interface MissionQueueEntry {
  question: QuestionItem | QuestionCore;
  isReviewVariant: boolean;
  originalQuestionId?: string;
}

export interface MissionStageProps {
  entries: MissionQueueEntry[];
  title: string;
  profile: ChildProfile;
  cities: JiangsuCityMeta[];
  audio: AudioController;
  paintMap: Record<string, number>;
  onCompleteQuestion: (result: {
    question: QuestionItem | QuestionCore;
    isFirstTryCorrect: boolean;
    isReviewVariant?: boolean;
    originalQuestionId?: string;
  }) => void;
  onUnlockVehicle: (vehicleId: string) => void;
  onSelectVehicle: (vehicleId: string) => void;
  onUnlockCity: (cityId: JiangsuCityId) => void;
  onOpenGarage: () => void;
  onExit: () => void;
}

function getOptionNumericValue(opt: QuestionOption): number {
  if (typeof opt.value === 'number' && !Number.isNaN(opt.value)) {
    return opt.value;
  }
  const match = opt.label.match(/-?\d+(\.\d+)?/);
  return match ? Number(match[0]) : 0;
}

function computeValidBalanceIds(
  options: QuestionOption[],
  needed: number
): Set<string> {
  const valid = new Set<string>();
  const n = Math.min(options.length, 14);
  const vals = options.slice(0, n).map(getOptionNumericValue);
  const totalMasks = 1 << n;
  for (let mask = 1; mask < totalMasks; mask++) {
    let sum = 0;
    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) !== 0) {
        sum += vals[i];
      }
    }
    if (Math.abs(sum - needed) < 1e-6) {
      for (let i = 0; i < n; i++) {
        if ((mask & (1 << i)) !== 0) {
          valid.add(options[i].id);
        }
      }
    }
  }
  return valid;
}

function shuffleAssembleOptions(
  options: QuestionOption[],
  correctOrder: string[],
  seedKey: string
): QuestionOption[] {
  if (options.length <= 1) return options;
  const arr = [...options];
  let hash = 2166136261;
  for (let i = 0; i < seedKey.length; i++) {
    hash ^= seedKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i--) {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    const j = Math.abs(hash) % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  const matchesExact =
    correctOrder.length >= 2 &&
    correctOrder.every((id, idx) => arr[idx]?.id === id);
  if (matchesExact) {
    const tmp = arr[0];
    arr[0] = arr[1];
    arr[1] = tmp;
  }
  return arr;
}

export const MissionStage: React.FC<MissionStageProps> = ({
  entries,
  title,
  profile,
  cities,
  audio,
  paintMap,
  onCompleteQuestion,
  onUnlockVehicle,
  onSelectVehicle,
  onUnlockCity,
  onOpenGarage,
  onExit,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [useMyGarageVehicle, setUseMyGarageVehicle] = useState(false);

  // Per-question interactive state
  const [disabledOptionIds, setDisabledOptionIds] = useState<string[]>([]);
  const [lockedCombos, setLockedCombos] = useState<string[]>([]);
  const [hadMistake, setHadMistake] = useState(false);
  const [showScaffold, setShowScaffold] = useState(false);
  const [isCoolingDown, setIsCoolingDown] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [newlyUnlockedVehicleId, setNewlyUnlockedVehicleId] = useState<
    string | null
  >(null);
  const [sessionFinished, setSessionFinished] = useState(false);

  // Balance interaction state
  const [selectedBalanceIds, setSelectedBalanceIds] = useState<string[]>([]);

  // Assemble interaction state
  const [assembleSlots, setAssembleSlots] = useState<(string | null)[]>([]);
  const [verifiedSlotIndices, setVerifiedSlotIndices] = useState<number[]>([]);

  // Vehicle & idle hint animation states
  const [vehicleAnim, setVehicleAnim] = useState<VehicleAnimState>('idle');
  const [idleHintActive, setIdleHintActive] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);

  const audioRef = useRef(audio);
  audioRef.current = audio;

  const cooldownTimerRef = useRef<number | null>(null);
  const animTimerRef = useRef<number | null>(null);
  const feedbackPanelRef = useRef<HTMLDivElement | null>(null);
  const stageRootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if ((showScaffold || isSolved) && feedbackPanelRef.current) {
      const el = feedbackPanelRef.current;
      if (typeof el.getBoundingClientRect === 'function') {
        const rect = el.getBoundingClientRect();
        if (
          (rect.top < 50 || rect.bottom > window.innerHeight) &&
          typeof el.scrollIntoView === 'function'
        ) {
          el.scrollIntoView({ block: 'center' });
        }
      }
    }
  }, [showScaffold, isSolved]);

  const currentEntry: MissionQueueEntry | undefined = entries[currentIndex];
  const currentQ = currentEntry?.question;

  const activeQuestionKey = currentQ
    ? `${currentIndex}_${currentQ.id}_${currentEntry.isReviewVariant ? 'rev' : 'main'}`
    : 'none';

  // Reset per-question state, reset scroll position to top, and auto-read prompt
  useEffect(() => {
    if (!currentQ) return;

    // Reset parent scroll container (.phone-world-scroll) so topbar is never clipped
    let parentEl: HTMLElement | null = stageRootRef.current?.parentElement ?? null;
    while (parentEl) {
      if (parentEl.scrollTop > 0) {
        parentEl.scrollTop = 0;
      }
      parentEl = parentEl.parentElement;
    }
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
    }

    if (cooldownTimerRef.current) {
      window.clearTimeout(cooldownTimerRef.current);
      cooldownTimerRef.current = null;
    }
    if (animTimerRef.current) {
      window.clearTimeout(animTimerRef.current);
      animTimerRef.current = null;
    }

    setDisabledOptionIds([]);
    setLockedCombos([]);
    setHadMistake(false);
    setShowScaffold(false);
    setIsCoolingDown(false);
    setIsSolved(false);
    setNewlyUnlockedVehicleId(null);
    setSelectedBalanceIds([]);
    setVerifiedSlotIndices([]);
    setIdleHintActive(false);
    setVehicleAnim('idle');

    const slotLen =
      currentQ.interaction === 'assemble'
        ? (currentQ.correctOrder ?? []).length
        : 0;
    setAssembleSlots(Array.from({ length: slotLen }, () => null));

    // Speak prompt + friendly non-reader operation guide
    const lang = currentQ.voiceLang ?? 'zh-CN';
    const baseVoice = currentQ.voiceText || currentQ.prompt;
    let spokenText = baseVoice;

    if (lang === 'zh-CN' && !/[点选装拼拖]/.test(baseVoice)) {
      if (currentQ.interaction === 'balance') {
        spokenText = `${baseVoice}。点下面的货物块装上车，再点绿色大勾发车哦！`;
      } else if (currentQ.interaction === 'assemble') {
        spokenText = `${baseVoice}。点下面的货箱装进上面闪光的空格，再点绿色大勾发车哦！`;
      } else {
        spokenText = `${baseVoice}。点小喇叭可以听声音，点大卡片选出答案哦！`;
      }
    }

    audioRef.current.speak(spokenText, lang);
  }, [activeQuestionKey]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current) window.clearTimeout(cooldownTimerRef.current);
      if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    };
  }, []);

  const registerUserTouch = () => {
    setIdleHintActive(false);
    setInteractionTick((t) => t + 1);
  };

  // 6-Second Idle Friendly Guidance (Red-line requirement #9)
  useEffect(() => {
    if (!currentQ || isSolved || isCoolingDown || sessionFinished) return;

    const timer = window.setTimeout(() => {
      setIdleHintActive(true);
      setVehicleAnim('hint');

      let reminder =
        '宝贝别急，点黄色大喇叭可以再听一遍题目，点卡片上的小喇叭听一听吧！';
      if (currentQ.interaction === 'balance') {
        reminder =
          selectedBalanceIds.length === 0
            ? '宝贝看下面跳动的小手，点一点货物块帮工程车装货吧！'
            : '货物装上车啦！点下面闪光的绿色大勾按钮发车检验吧！';
      } else if (currentQ.interaction === 'assemble') {
        const allFilled =
          assembleSlots.length > 0 && assembleSlots.every((s) => s !== null);
        reminder = allFilled
          ? '车厢装满啦！快点下面闪光的绿色大勾发车吧！'
          : '点货箱上的小喇叭可以听读音，点货箱就能装进上面闪光的空车厢哦！';
      }
      audioRef.current.speak(reminder, 'zh-CN');
    }, 6000);

    return () => window.clearTimeout(timer);
  }, [
    activeQuestionKey,
    interactionTick,
    isSolved,
    isCoolingDown,
    sessionFinished,
    selectedBalanceIds.length,
    assembleSlots,
    currentQ,
  ]);

  const shuffledAssembleOptions = useMemo(() => {
    if (!currentQ || currentQ.interaction !== 'assemble') return [];
    return shuffleAssembleOptions(
      currentQ.options,
      currentQ.correctOrder ?? [],
      activeQuestionKey
    );
  }, [currentQ, activeQuestionKey]);

  if (!currentQ || sessionFinished) {
    return (
      <div className="vw-mission-done" data-testid="vehicle-session-complete">
        <div className="vw-mission-done__card">
          <div className="vw-mission-done__confetti" aria-hidden="true">
            🎉 ⭐ 🏗️ 🎊 🌟
          </div>
          <h2 className="vw-mission-done__title">施工大捷！任务圆满完成！</h2>
          <div className="vw-mission-done__svg">
            <VehicleSvg
              vehicleId={profile.selectedVehicle || 'excavator'}
              primaryColor={
                getVehicleById(profile.selectedVehicle).colors[
                  (paintMap[profile.selectedVehicle] ?? 0) %
                    getVehicleById(profile.selectedVehicle).colors.length
                ]
              }
              animState="celebrate"
            />
          </div>
          <p className="vw-mission-done__desc">
            你和工程车战队一起完成了 <strong>{entries.length}</strong> 道施工挑战，目前拥有{' '}
            <strong>⭐ {profile.stars}</strong> 颗闪亮星星！
          </p>
          <div className="vw-mission-done__actions">
            <button
              type="button"
              className="vw-big-green-btn vw-glow-green"
              onClick={() => {
                audio.playSfx('tap');
                onExit();
              }}
            >
              <span>🏡 返回工地大本营</span>
              <span className="vw-hand-inline">👆</span>
            </button>
            <button
              type="button"
              className="vw-secondary-garage-btn"
              onClick={() => {
                audio.playSfx('tap');
                onOpenGarage();
              }}
            >
              <span>🏠 去我的工程车库提新车/换涂装</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Active vehicle & custom paint color
  const stageVehicleId = useMyGarageVehicle
    ? profile.selectedVehicle || 'excavator'
    : currentQ.vehicleId || profile.selectedVehicle || 'excavator';
  const stageVehicle = getVehicleById(stageVehicleId);
  const stagePaintIdx =
    (paintMap[stageVehicle.id] ?? 0) % stageVehicle.colors.length;
  const stageColor = stageVehicle.colors[stagePaintIdx];

  // Active Jiangsu city info
  const cityFromProp = cities.find((c) => c.id === currentQ.cityId);
  const fallbackSite =
    FALLBACK_JIANGSU_SITES[currentQ.cityId] ?? FALLBACK_JIANGSU_SITES.nanjing;
  const siteEmoji = cityFromProp?.emoji || fallbackSite.emoji;
  const siteCityName = cityFromProp?.name || fallbackSite.name;
  const siteTitle =
    currentQ.sceneTitle ||
    cityFromProp?.vehicleSite ||
    fallbackSite.vehicleSite;

  const subjectMeta = SUBJECT_META[currentQ.subject];

  const triggerShortVehicleAction = () => {
    setVehicleAnim('action');
    if (animTimerRef.current) window.clearTimeout(animTimerRef.current);
    animTimerRef.current = window.setTimeout(() => {
      setVehicleAnim((prev) => (prev === 'celebrate' ? 'celebrate' : 'idle'));
    }, 1500);
  };

  const triggerMistakeAndScaffold = () => {
    setHadMistake(true);
    setShowScaffold(true);
    setIsCoolingDown(true);
    setVehicleAnim('hint');

    audio.playSfx('hint');
    audio.speak(currentQ.scaffold.voicePrompt, 'zh-CN', true);

    if (cooldownTimerRef.current) window.clearTimeout(cooldownTimerRef.current);
    cooldownTimerRef.current = window.setTimeout(() => {
      setIsCoolingDown(false);
    }, 1200);
  };

  const handleSolveSuccess = () => {
    if (isSolved) return;
    const firstTry = !hadMistake;
    setIsSolved(true);
    setIdleHintActive(false);
    setVehicleAnim('celebrate');

    const expectedEarnedStars = currentEntry.isReviewVariant
      ? firstTry
        ? 6
        : 1
      : firstTry
        ? 3
        : 1;
    const projectedStars = profile.stars + expectedEarnedStars;

    // Complete question callback
    onCompleteQuestion({
      question: currentQ,
      isFirstTryCorrect: firstTry,
      isReviewVariant: currentEntry.isReviewVariant,
      originalQuestionId: currentEntry.originalQuestionId,
    });

    // Light up current Jiangsu city badge if not unlocked yet
    if (!profile.unlockedCities.includes(currentQ.cityId)) {
      onUnlockCity(currentQ.cityId);
    }

    // Auto-unlock vehicle when newly crossing its star milestone!
    const newlyReached = VEHICLES_CATALOG.find(
      (v) =>
        !profile.unlockedVehicles.includes(v.id) &&
        profile.stars < v.unlockStars &&
        projectedStars >= v.unlockStars
    );
    if (newlyReached) {
      onUnlockVehicle(newlyReached.id);
      setNewlyUnlockedVehicleId(newlyReached.id);
    }

    audio.playSfx('success');
    const praise = currentEntry.isReviewVariant
      ? firstTry
        ? '太厉害啦！变式检修一次过关，奖励双倍星星！'
        : '检修成功！你已经学会这个方法啦！'
      : firstTry
        ? '太棒啦！一次施工成功！'
        : '真棒！听完小帮手提示自己想明白啦！';
    audio.speak(`${praise}${currentQ.explanation}`, 'zh-CN');
  };

  // Speak question prompt manually
  const handleSpeakQuestion = () => {
    registerUserTouch();
    audio.playSfx('tap');
    audio.speak(
      currentQ.voiceText || currentQ.prompt,
      currentQ.voiceLang ?? 'zh-CN'
    );
  };

  // Speak pure operation guide in Chinese
  const handleSpeakHowToPlay = () => {
    registerUserTouch();
    audio.playSfx('tap');
    if (currentQ.interaction === 'balance') {
      audio.speak(
        '点下面的货物块装上工程车，再点下面的绿色大勾按钮发车！如果装多了，再点一下货物就能卸下来哦！',
        'zh-CN'
      );
    } else if (currentQ.interaction === 'assemble') {
      audio.speak(
        '点货箱上的小喇叭可以听声音，按顺序点货箱装进上面闪光的车厢格子里，装满后点绿色大勾发车！',
        'zh-CN'
      );
    } else {
      audio.speak(
        '点卡片角上的小喇叭可以听读音，点大卡片就能选出你的答案啦！',
        'zh-CN'
      );
    }
  };

  //Speak individual option audio without submitting
  const handleSpeakOption = (
    e: React.MouseEvent,
    opt: QuestionOption
  ) => {
    e.stopPropagation();
    registerUserTouch();
    audio.playSfx('tap');
    const text = opt.audioText || opt.label;
    audio.speak(text, currentQ.voiceLang ?? 'zh-CN');
  };

  // 1. CHOICE / STRATEGY HANDLER
  const handlePickChoice = (opt: QuestionOption) => {
    registerUserTouch();
    if (
      isSolved ||
      isCoolingDown ||
      disabledOptionIds.includes(opt.id)
    ) {
      return;
    }

    triggerShortVehicleAction();

    if (opt.id === currentQ.correctAnswer) {
      handleSolveSuccess();
    } else {
      setDisabledOptionIds((prev) =>
        prev.includes(opt.id) ? prev : [...prev, opt.id]
      );
      triggerMistakeAndScaffold();
    }
  };

  // 2. BALANCE HANDLERS
  const balanceMeta = getBalanceDisplayMeta(currentQ);
  const shouldMaskBalanceTarget =
    balanceMeta.hideTargetBeforeSolve && !isSolved;
  const initialVal = currentQ.initialValue ?? 0;
  const targetVal = currentQ.targetValue ?? 0;
  const addedBalanceSum = selectedBalanceIds.reduce((sum, id) => {
    const found = currentQ.options.find((o) => o.id === id);
    return sum + (found ? getOptionNumericValue(found) : 0);
  }, 0);
  const currentTotalWeight = initialVal + addedBalanceSum;
  const weightDiff = currentTotalWeight - targetVal;
  const beamTiltDeg = shouldMaskBalanceTarget
    ? selectedBalanceIds.length === 0
      ? -7
      : -3.5
    : Math.max(-15, Math.min(15, weightDiff * 3.2));
  const currentBalanceSignature = selectedBalanceIds.slice().sort().join(',');
  const isCurrentBalanceComboLocked =
    selectedBalanceIds.length > 0 &&
    lockedCombos.includes(currentBalanceSignature);

  const handleToggleBalanceBlock = (opt: QuestionOption) => {
    registerUserTouch();
    if (isSolved || isCoolingDown || disabledOptionIds.includes(opt.id)) {
      return;
    }
    audio.playSfx('tap');
    triggerShortVehicleAction();

    const val = getOptionNumericValue(opt);
    if (selectedBalanceIds.includes(opt.id)) {
      const next = selectedBalanceIds.filter((id) => id !== opt.id);
      setSelectedBalanceIds(next);
      audio.speak(`卸下 ${opt.audioText || `${val}${balanceMeta.unit}`}`, 'zh-CN');
    } else {
      const next = [...selectedBalanceIds, opt.id];
      const nextSum = initialVal + addedBalanceSum + val;
      setSelectedBalanceIds(next);
      audio.speak(
        `装上 ${opt.audioText || `${val}${balanceMeta.unit}`}，现在一共 ${nextSum}${balanceMeta.unit}`,
        'zh-CN'
      );
    }
  };

  const handleVerifyBalance = () => {
    registerUserTouch();
    if (isSolved || isCoolingDown) return;

    if (selectedBalanceIds.length === 0) {
      audio.playSfx('hint');
      audio.speak('还没装货物呢！先点下面的货物块装上车吧！', 'zh-CN');
      return;
    }

    if (isCurrentBalanceComboLocked) {
      audio.playSfx('hint');
      audio.speak('这组配重刚才试过啦，看看小帮手提示换一块试试吧！', 'zh-CN');
      return;
    }

    const allZeroValues = currentQ.options.every(
      (o) => getOptionNumericValue(o) === 0
    );
    const isBalanceCorrect = allZeroValues && currentQ.correctAnswer
      ? selectedBalanceIds.length === 1 &&
        selectedBalanceIds[0] === currentQ.correctAnswer
      : Math.abs(currentTotalWeight - targetVal) < 1e-6;

    if (isBalanceCorrect) {
      handleSolveSuccess();
    } else {
      // Lock this exact wrong combination
      setLockedCombos((prev) =>
        prev.includes(currentBalanceSignature)
          ? prev
          : [...prev, currentBalanceSignature]
      );

      // Identify provably wrong blocks (those not belonging to ANY valid subset)
      const needed = targetVal - initialVal;
      const validIds = computeValidBalanceIds(currentQ.options, needed);
      if (validIds.size > 0) {
        const invalidPicked = selectedBalanceIds.filter(
          (id) => !validIds.has(id)
        );
        if (invalidPicked.length > 0) {
          setDisabledOptionIds((prev) =>
            Array.from(new Set([...prev, ...invalidPicked]))
          );
          setSelectedBalanceIds((prev) =>
            prev.filter((id) => !invalidPicked.includes(id))
          );
        }
      }

      triggerMistakeAndScaffold();
    }
  };

  // 3. ASSEMBLE HANDLERS
  const correctOrder = currentQ.correctOrder ?? [];
  const firstEmptySlotIdx = assembleSlots.findIndex((s) => s === null);
  const allSlotsFilled =
    assembleSlots.length > 0 && assembleSlots.every((s) => s !== null);
  const currentAssembleSignature = assembleSlots.map((s) => s ?? '_').join('|');
  const isCurrentAssembleComboLocked =
    allSlotsFilled && lockedCombos.includes(currentAssembleSignature);

  const handlePlaceAssembleOption = (opt: QuestionOption) => {
    registerUserTouch();
    if (
      isSolved ||
      isCoolingDown ||
      disabledOptionIds.includes(opt.id) ||
      assembleSlots.includes(opt.id)
    ) {
      return;
    }
    const emptyIdx = assembleSlots.findIndex((s) => s === null);
    if (emptyIdx < 0) {
      audio.playSfx('hint');
      audio.speak('上面车厢已经装满啦，点绿色大勾发车，或者点车厢退回重排哦！', 'zh-CN');
      return;
    }

    audio.playSfx('tap');
    triggerShortVehicleAction();
    audio.speak(
      opt.audioText || opt.label,
      currentQ.voiceLang ?? 'zh-CN'
    );

    setAssembleSlots((prev) => {
      const next = [...prev];
      next[emptyIdx] = opt.id;
      return next;
    });
  };

  const handleRemoveFromSlot = (slotIdx: number) => {
    registerUserTouch();
    if (
      isSolved ||
      isCoolingDown ||
      verifiedSlotIndices.includes(slotIdx) ||
      assembleSlots[slotIdx] === null
    ) {
      return;
    }
    audio.playSfx('tap');
    setAssembleSlots((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
  };

  const handleVerifyAssemble = () => {
    registerUserTouch();
    if (isSolved || isCoolingDown) return;

    if (!allSlotsFilled) {
      audio.playSfx('hint');
      audio.speak('还有闪光的空车厢没装满哦，先把上面装满再发车吧！', 'zh-CN');
      return;
    }

    if (isCurrentAssembleComboLocked) {
      audio.playSfx('hint');
      audio.speak('这个顺序刚才试过啦，按小帮手提示换个顺序吧！', 'zh-CN');
      return;
    }

    const isOrderExact =
      correctOrder.length === assembleSlots.length &&
      correctOrder.every((expectedId, idx) => assembleSlots[idx] === expectedId);

    if (isOrderExact) {
      handleSolveSuccess();
    } else {
      setLockedCombos((prev) =>
        prev.includes(currentAssembleSignature)
          ? prev
          : [...prev, currentAssembleSignature]
      );

      // Lock distractor blocks that don't belong in correctOrder at all
      const validSet = new Set(correctOrder);
      const distractorsUsed = assembleSlots.filter(
        (id): id is string => id !== null && !validSet.has(id)
      );
      if (distractorsUsed.length > 0) {
        setDisabledOptionIds((prev) =>
          Array.from(new Set([...prev, ...distractorsUsed]))
        );
      }

      // Keep correctly positioned slots anchored and bounce misplaced ones back
      const newlyVerified: number[] = [];
      const nextSlots = assembleSlots.map((placedId, idx) => {
        if (placedId !== null && placedId === correctOrder[idx]) {
          newlyVerified.push(idx);
          return placedId;
        }
        return null;
      });
      setVerifiedSlotIndices(newlyVerified);
      setAssembleSlots(nextSlots);

      triggerMistakeAndScaffold();
    }
  };

  const handleNextQuestion = () => {
    audio.playSfx('tap');
    if (currentIndex + 1 < entries.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      audio.playSfx('fanfare');
      audio.speak('太棒啦！本轮工地施工任务全部圆满完成！', 'zh-CN');
      setSessionFinished(true);
    }
  };

  // Determine 2x2 vs 1-col layout for choice options so text never overflows 390px
  const useTwoColChoice =
    currentQ.options.length >= 2 &&
    currentQ.options.every((o) => o.label.length <= 7);

  // Determine first unlocked candidate for bouncing hand guide
  const firstAvailableChoiceId = currentQ.options.find(
    (o) => !disabledOptionIds.includes(o.id)
  )?.id;
  const firstAvailableBalanceId = currentQ.options.find(
    (o) =>
      !disabledOptionIds.includes(o.id) &&
      !selectedBalanceIds.includes(o.id)
  )?.id;
  const firstAvailableAssembleId = shuffledAssembleOptions.find(
    (o) =>
      !disabledOptionIds.includes(o.id) &&
      !assembleSlots.includes(o.id)
  )?.id;

  // Check if any locked vehicle in garage is currently affordable with current stars
  const affordableLockedVehicle = VEHICLES_CATALOG.find(
    (v) =>
      !profile.unlockedVehicles.includes(v.id) &&
      profile.stars >= v.unlockStars
  );

  return (
    <div
      ref={stageRootRef}
      className="vw-stage"
      data-testid="vehicle-mission-stage"
      onClick={() => {
        if (idleHintActive) setIdleHintActive(false);
      }}
    >
      {/* Top Mission Navigation Bar */}
      <header className="vw-stage__topbar">
        <button
          type="button"
          className="vw-btn-back"
          onClick={() => {
            audio.playSfx('tap');
            onExit();
          }}
        >
          <span>⬅️</span>
          <span>工地</span>
        </button>

        <div className="vw-stage__progress-wrap">
          <div className="vw-stage__title-row">
            {currentEntry.isReviewVariant ? (
              <span className="vw-badge-review">🛠️ 检修变式挑战 · 双倍⭐</span>
            ) : (
              <span className="vw-badge-subject">
                {subjectMeta.icon} {title}
              </span>
            )}
          </div>
          <div className="vw-stage__dots">
            {entries.map((entry, idx) => (
              <span
                key={`${entry.question.id}-${idx}`}
                className={`vw-stage__dot ${
                  idx < currentIndex
                    ? 'vw-stage__dot--done'
                    : idx === currentIndex
                      ? 'vw-stage__dot--active'
                      : ''
                }`}
              />
            ))}
            <span className="vw-stage__count">
              {currentIndex + 1}/{entries.length}
            </span>
          </div>
        </div>

        <div className="vw-star-pill">
          <span>⭐</span>
          <span>{profile.stars}</span>
        </div>
      </header>

      {/* Compact Animated SVG Vehicle & Jiangsu Site Stage */}
      <section
        className={`vw-stage__hero ${
          showScaffold || isSolved ? 'vw-stage__hero--compact' : ''
        }`}
      >
        <div className="vw-stage__site-bar">
          <span className="vw-stage__site-chip">
            {siteEmoji} {siteCityName} · {siteTitle}
          </span>
          {currentQ.vehicleId &&
            profile.selectedVehicle &&
            currentQ.vehicleId !== profile.selectedVehicle && (
              <button
                type="button"
                className="vw-stage__swap-veh"
                onClick={() => {
                  registerUserTouch();
                  setUseMyGarageVehicle((v) => !v);
                  audio.playSfx('tap');
                }}
              >
                🔄 {useMyGarageVehicle ? '切回本关工程车' : '换我的主力车'}
              </button>
            )}
        </div>

        <div
          className={`vw-stage__veh-canvas ${
            idleHintActive ? 'vw-idle-wiggle' : ''
          }`}
          role="button"
          tabIndex={0}
          onClick={() => {
            registerUserTouch();
            triggerShortVehicleAction();
            audio.playSfx('tap');
            audio.speak(stageVehicle.slogan, 'zh-CN');
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              registerUserTouch();
              triggerShortVehicleAction();
            }
          }}
          aria-label={`点击${stageVehicle.name}互动`}
        >
          <VehicleSvg
            vehicleId={stageVehicle.id}
            primaryColor={stageColor}
            animState={vehicleAnim}
          />

          {idleHintActive && !isSolved && (
            <div className="vw-stage__idle-bubble">
              👀 点大喇叭🔊听题，跟着小手👆点一点吧！
            </div>
          )}
        </div>
      </section>

      {/* Voice-First Question Prompt Card */}
      <section className="vw-prompt-card">
        <div className="vw-prompt-card__main">
          <button
            type="button"
            className={`vw-big-speaker ${
              idleHintActive ? 'vw-big-speaker--pulse' : ''
            }`}
            onClick={handleSpeakQuestion}
            aria-label="朗读题目语音"
          >
            <span className="vw-big-speaker__icon">🔊</span>
            <span className="vw-big-speaker__label">听题</span>
          </button>

          <div className="vw-prompt-card__text-box">
            <p className="vw-prompt-card__prompt">{currentQ.prompt}</p>
          </div>
        </div>

        {/* Non-reader Graphical Operation Guide Strip */}
        {!showScaffold && !isSolved && (
          <button
            type="button"
            className="vw-howto-strip"
            onClick={handleSpeakHowToPlay}
          >
            {currentQ.interaction === 'balance' && (
              <>
                <span>👆 玩法：点下面📦装货</span>
                <span>➔</span>
                <span>点绿色 ✅ 发车</span>
                <span className="vw-howto-strip__audio">🔊</span>
              </>
            )}
            {currentQ.interaction === 'assemble' && (
              <>
                <span>👆 玩法：点货箱装入空车厢</span>
                <span>➔</span>
                <span>点绿色 ✅ 发车</span>
                <span className="vw-howto-strip__audio">🔊</span>
              </>
            )}
            {(currentQ.interaction === 'choice' ||
              currentQ.interaction === 'strategy') && (
              <>
                <span>👆 玩法：点🔊听选项</span>
                <span>·</span>
                <span>点大卡片选答案</span>
                <span className="vw-howto-strip__audio">🔊</span>
              </>
            )}
          </button>
        )}

        {/* Optional strategy diagram fallback if ever provided */}
        {currentQ.strategyDiagram && (
          <div className="vw-strategy-fallback">
            {currentQ.strategyDiagram.lines.map((line, idx) => (
              <div key={idx} className="vw-strategy-fallback__row">
                <span className="vw-strategy-fallback__lbl">{line.label}</span>
                <div className="vw-strategy-fallback__track">
                  <div
                    className="vw-strategy-fallback__bar"
                    style={{
                      width: `${Math.max(15, Math.min(100, line.ratio * 100))}%`,
                      backgroundColor: line.color || '#3B82F6',
                    }}
                  />
                </div>
                <span className="vw-strategy-fallback__val">{line.valueText}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CRANE-ARM LITTLE HELPER STEP-BY-STEP VISUAL SCAFFOLD PANEL (Above options for 390x844 immediate visibility!) */}
      {showScaffold && !isSolved && (
        <div ref={feedbackPanelRef}>
          <ScaffoldPanel
            question={currentQ}
            audio={audio}
            isCoolingDown={isCoolingDown}
            onUserInteract={registerUserTouch}
          />
        </div>
      )}

      {/* VICTORY CELEBRATION & EXPLANATION PANEL (Above options for immediate thumb reach!) */}
      {isSolved && (
        <div ref={feedbackPanelRef}>
          <section
            className="vw-victory"
            data-testid="vehicle-victory-panel"
            aria-live="polite"
          >
            <div className="vw-victory__confetti" aria-hidden="true">
              <span>🎉</span>
              <span>⭐</span>
              <span>🎊</span>
              <span>🌟</span>
              <span>🚜</span>
            </div>

            <div className="vw-victory__top">
              <div className="vw-victory__badge">
                {currentEntry.isReviewVariant
                  ? !hadMistake
                    ? '🏆 变式检修一次通关！+6 ⭐ 双倍奖励'
                    : '🛠️ 检修过关！+1 ⭐'
                  : !hadMistake
                    ? '🌟 一次施工成功！+3 ⭐'
                    : '💡 动脑筋想明白啦！+1 ⭐'}
              </div>
              <button
                type="button"
                className="vw-mini-speaker"
                onClick={() => {
                  audio.playSfx('tap');
                  audio.speak(currentQ.explanation, 'zh-CN');
                }}
                aria-label="听知识小结"
              >
                🔊
              </button>
            </div>

            <p className="vw-victory__explanation">{currentQ.explanation}</p>

            {hadMistake && !currentEntry.isReviewVariant && (
              <div className="vw-victory__review-note">
                🛠️ 已为你生成一道同知识点的<strong>变式新挑战</strong>放进【检修特训营】，随时去巩固拿双倍星星哦！
              </div>
            )}

            {newlyUnlockedVehicleId && (
              <div className="vw-victory__unlock-banner">
                <span>
                  🎁 星星突破里程碑！已自动解锁新车【
                  {getVehicleById(newlyUnlockedVehicleId).name}】！
                </span>
                <button
                  type="button"
                  className="vw-victory__unlock-btn"
                  onClick={() => {
                    onSelectVehicle(newlyUnlockedVehicleId);
                    audio.playSfx('unlock');
                    onOpenGarage();
                  }}
                >
                  去车库看看 ➔
                </button>
              </div>
            )}

            {!newlyUnlockedVehicleId && affordableLockedVehicle && (
              <div className="vw-victory__unlock-banner">
                <span>
                  ✨ 你的星星可以去车库提新车【{affordableLockedVehicle.name}】啦！
                </span>
                <button
                  type="button"
                  className="vw-victory__unlock-btn"
                  onClick={() => {
                    audio.playSfx('tap');
                    onOpenGarage();
                  }}
                >
                  🏠 去车库提车
                </button>
              </div>
            )}

            <button
              type="button"
              className="vw-big-green-btn vw-glow-green"
              onClick={handleNextQuestion}
            >
              <span>
                {currentIndex + 1 < entries.length
                  ? '➡️ 开往下一关！'
                  : '🏁 领取施工勋章！'}
              </span>
              <span className="vw-hand-inline">👆</span>
            </button>
          </section>
        </div>
      )}

      {/* INTERACTION 1: BALANCE (吊车配重 / 卡车装货凑数) */}
      {currentQ.interaction === 'balance' && (
        <section className="vw-balance" data-testid="interaction-balance">
          {/* Animated Physical Balance Scale & Cargo Bed */}
          <div className="vw-balance__scale-card">
            <div className="vw-balance__meters">
              <div className="vw-balance__meter vw-balance__meter--current">
                <span className="vw-balance__meter-lbl">
                  {balanceMeta.currentTitle}
                </span>
                <strong className="vw-balance__meter-num">
                  {currentTotalWeight}
                  {balanceMeta.unit ? ` ${balanceMeta.unit}` : ''}
                </strong>
                <span className="vw-balance__meter-sub">
                  (已有 {initialVal}
                  {balanceMeta.unit} + 新装 {addedBalanceSum}
                  {balanceMeta.unit})
                </span>
              </div>

              <div className="vw-balance__vs">⚖️</div>

              <div className="vw-balance__meter vw-balance__meter--target">
                <span className="vw-balance__meter-lbl">
                  {balanceMeta.targetTitle}
                </span>
                <strong className="vw-balance__meter-num">
                  {shouldMaskBalanceTarget
                    ? `？${balanceMeta.unit}`
                    : `${targetVal}${balanceMeta.unit ? ` ${balanceMeta.unit}` : ''}`}
                </strong>
                <span className="vw-balance__meter-sub">
                  {shouldMaskBalanceTarget
                    ? '先算一算再装车检验'
                    : '凑齐目标即过关'}
                </span>
              </div>
            </div>

            {/* Tilting Balance Beam Visualization */}
            <div className="vw-balance__beam-stage">
              <div
                className="vw-balance__beam"
                style={{ transform: `rotate(${-beamTiltDeg}deg)` }}
              >
                <div className="vw-balance__pan vw-balance__pan--left">
                  <span className="vw-balance__pan-chip">
                    📦 {initialVal}
                    {balanceMeta.unit}
                  </span>
                  {selectedBalanceIds.map((id) => {
                    const opt = currentQ.options.find((o) => o.id === id);
                    if (!opt) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        className="vw-balance__loaded-chip"
                        onClick={() => handleToggleBalanceBlock(opt)}
                        disabled={isSolved || isCoolingDown}
                        title="点击卸下该配重块"
                      >
                        {opt.emoji || '🧱'}+{getOptionNumericValue(opt)}
                        {balanceMeta.unit} ✖
                      </button>
                    );
                  })}
                </div>

                <div className="vw-balance__pan vw-balance__pan--right">
                  <span className="vw-balance__target-stone">
                    🎯{' '}
                    {shouldMaskBalanceTarget
                      ? `？${balanceMeta.unit}`
                      : `${targetVal}${balanceMeta.unit}`}
                  </span>
                </div>
              </div>
              <div className="vw-balance__fulcrum" />
            </div>

            {/* Animated Dashed Trajectory Arrow when no block loaded yet */}
            {selectedBalanceIds.length === 0 && !isSolved && (
              <div className="vw-trajectory-guide" aria-hidden="true">
                <svg viewBox="0 0 28 24" className="vw-trajectory-svg">
                  <path
                    d="M14 23 L14 6"
                    fill="none"
                    stroke="#F59E0B"
                    strokeWidth="3.2"
                    strokeDasharray="4 3"
                    className="vw-dash-flow-line"
                  />
                  <polygon points="14,1 8,9 20,9" fill="#F59E0B" />
                </svg>
                <span className="vw-trajectory-text">
                  👆 点下面配重块装上车斗/吊钩！
                </span>
              </div>
            )}
          </div>

          {/* Cargo Weight Options Dock */}
          <div className="vw-balance__dock">
            {currentQ.options.map((opt) => {
              const isSelected = selectedBalanceIds.includes(opt.id);
              const isLocked = disabledOptionIds.includes(opt.id);
              const val = getOptionNumericValue(opt);
              const showGuideHand =
                !isSolved &&
                !isCoolingDown &&
                selectedBalanceIds.length === 0 &&
                opt.id === firstAvailableBalanceId;

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isLocked || isCoolingDown || isSolved}
                  data-locked={isLocked ? 'true' : 'false'}
                  className={`vw-cargo-block ${
                    isSelected ? 'vw-cargo-block--selected' : ''
                  } ${isLocked ? 'vw-cargo-block--locked' : ''} ${
                    showGuideHand ? 'vw-glow-gold' : ''
                  }`}
                  onClick={() => handleToggleBalanceBlock(opt)}
                >
                  <span className="vw-cargo-block__emoji">
                    {opt.emoji || '📦'}
                  </span>
                  <span className="vw-cargo-block__label">{opt.label}</span>
                  {!opt.label.includes(String(val)) && val > 0 && (
                    <span className="vw-cargo-block__val">+{val}</span>
                  )}
                  <span className="vw-cargo-block__state">
                    {isLocked
                      ? '🚧 已排查'
                      : isSelected
                        ? '⬆️ 已装车(再点卸下)'
                        : '➕ 点我装车'}
                  </span>
                  {showGuideHand && (
                    <span className="vw-floating-hand" aria-hidden="true">
                      👆
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Big Green Graphical Submit Button */}
          {!isSolved && (
            <button
              type="button"
              disabled={
                isCoolingDown ||
                isCurrentBalanceComboLocked
              }
              className={`vw-big-green-btn ${
                selectedBalanceIds.length > 0 && !isCurrentBalanceComboLocked
                  ? 'vw-glow-green'
                  : 'vw-big-green-btn--muted'
              }`}
              onClick={handleVerifyBalance}
            >
              <span className="vw-big-green-btn__icon">✅ 🏗️</span>
              <span>
                {isCurrentBalanceComboLocked
                  ? '🚧 这组配重试过啦，调整一下吧'
                  : '装好啦！起吊发车！'}
              </span>
              {selectedBalanceIds.length > 0 &&
                !isCurrentBalanceComboLocked &&
                !isCoolingDown && (
                  <span className="vw-hand-inline" aria-hidden="true">
                    👆
                  </span>
                )}
            </button>
          )}
        </section>
      )}

      {/* INTERACTION 2: ASSEMBLE (港口集装箱吊装拼词 / 高铁车厢连句) */}
      {currentQ.interaction === 'assemble' && (
        <section className="vw-assemble" data-testid="interaction-assemble">
          {/* Top Train Carriages / Container Slots */}
          <div className="vw-assemble__slots-card">
            <div className="vw-assemble__slots-header">
              <span>🚆 待装货车厢槽位（点已装车厢可退回重排）：</span>
              {assembleSlots.some(
                (s, idx) => s !== null && !verifiedSlotIndices.includes(idx)
              ) &&
                !isSolved && (
                  <button
                    type="button"
                    className="vw-assemble__clear-btn"
                    disabled={isCoolingDown}
                    onClick={() => {
                      registerUserTouch();
                      audio.playSfx('tap');
                      setAssembleSlots((prev) =>
                        prev.map((id, idx) =>
                          verifiedSlotIndices.includes(idx) ? id : null
                        )
                      );
                    }}
                  >
                    🔄 清空重排
                  </button>
                )}
            </div>

            <div className="vw-assemble__slots-row">
              {assembleSlots.map((placedId, idx) => {
                const opt = placedId
                  ? currentQ.options.find((o) => o.id === placedId)
                  : undefined;
                const isNextEmpty = idx === firstEmptySlotIdx && !isSolved;
                const isVerified = verifiedSlotIndices.includes(idx);

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={
                      isSolved ||
                      isCoolingDown ||
                      placedId === null ||
                      isVerified
                    }
                    className={`vw-slot ${
                      opt ? 'vw-slot--filled' : 'vw-slot--empty'
                    } ${isNextEmpty ? 'vw-slot--highlight' : ''} ${
                      isVerified ? 'vw-slot--verified' : ''
                    }`}
                    onClick={() => handleRemoveFromSlot(idx)}
                  >
                    <span className="vw-slot__num">{idx + 1}号厢</span>
                    {opt ? (
                      <span className="vw-slot__content">
                        {opt.emoji ? `${opt.emoji} ` : ''}
                        {opt.label}
                        {isVerified && ' ✅'}
                      </span>
                    ) : (
                      <span className="vw-slot__placeholder">
                        {isNextEmpty ? '⬇️ 装这里' : '空槽位'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Cargo Containers Dock */}
          <div className="vw-assemble__dock">
            {shuffledAssembleOptions.map((opt) => {
              const isPlaced = assembleSlots.includes(opt.id);
              const isLocked = disabledOptionIds.includes(opt.id);
              const showGuideHand =
                !isSolved &&
                !isCoolingDown &&
                !allSlotsFilled &&
                opt.id === firstAvailableAssembleId;

              return (
                <div
                  key={opt.id}
                  className={`vw-container-item ${
                    isPlaced ? 'vw-container-item--placed' : ''
                  } ${isLocked ? 'vw-container-item--locked' : ''} ${
                    showGuideHand ? 'vw-glow-gold' : ''
                  }`}
                >
                  <button
                    type="button"
                    disabled={isPlaced || isLocked || isCoolingDown || isSolved}
                    data-locked={isLocked ? 'true' : 'false'}
                    className="vw-container-item__main"
                    onClick={() => handlePlaceAssembleOption(opt)}
                  >
                    {opt.emoji && (
                      <span className="vw-container-item__emoji">
                        {opt.emoji}
                      </span>
                    )}
                    <span className="vw-container-item__label">{opt.label}</span>
                    {isLocked && (
                      <span className="vw-container-item__tag">🚧 已排查</span>
                    )}
                    {showGuideHand && (
                      <span className="vw-floating-hand" aria-hidden="true">
                        👆
                      </span>
                    )}
                  </button>

                  {/* Independent mini-speaker button for non-readers */}
                  <button
                    type="button"
                    className="vw-mini-speaker"
                    onClick={(e) => handleSpeakOption(e, opt)}
                    aria-label={`听选项 ${opt.label} 读音`}
                  >
                    🔊
                  </button>
                </div>
              );
            })}
          </div>

          {/* Big Green Graphical Submit Button */}
          {!isSolved && (
            <button
              type="button"
              disabled={isCoolingDown || isCurrentAssembleComboLocked}
              className={`vw-big-green-btn ${
                allSlotsFilled && !isCurrentAssembleComboLocked
                  ? 'vw-glow-green'
                  : 'vw-big-green-btn--muted'
              }`}
              onClick={handleVerifyAssemble}
            >
              <span className="vw-big-green-btn__icon">✅ 🚆</span>
              <span>
                {isCurrentAssembleComboLocked
                  ? '🚧 这组顺序试过啦，换个顺序吧'
                  : '拼装完毕！挂钩发车！'}
              </span>
              {allSlotsFilled &&
                !isCurrentAssembleComboLocked &&
                !isCoolingDown && (
                  <span className="vw-hand-inline" aria-hidden="true">
                    👆
                  </span>
                )}
            </button>
          )}
        </section>
      )}

      {/* INTERACTION 3: CHOICE (消防车水枪瞄准 / 挖掘机挖宝点选) */}
      {(currentQ.interaction === 'choice' ||
        currentQ.interaction === 'strategy') && (
        <section
          className={`vw-choice ${
            useTwoColChoice ? 'vw-choice--grid' : 'vw-choice--stack'
          }`}
          data-testid="interaction-choice"
        >
          {currentQ.options.map((opt) => {
            const isLocked = disabledOptionIds.includes(opt.id);
            const isCorrectWinner =
              isSolved && opt.id === currentQ.correctAnswer;
            const showIdleHand =
              idleHintActive &&
              !isSolved &&
              !isCoolingDown &&
              opt.id === firstAvailableChoiceId;

            return (
              <div
                key={opt.id}
                className={`vw-choice-card ${
                  isLocked ? 'vw-choice-card--locked' : ''
                } ${isCorrectWinner ? 'vw-choice-card--correct' : ''} ${
                  showIdleHand ? 'vw-glow-gold' : ''
                }`}
              >
                <button
                  type="button"
                  disabled={isLocked || isCoolingDown || isSolved}
                  data-locked={isLocked ? 'true' : 'false'}
                  className="vw-choice-card__hit"
                  onClick={() => handlePickChoice(opt)}
                >
                  <span className="vw-choice-card__emoji">
                    {opt.emoji || '🎯'}
                  </span>
                  <span className="vw-choice-card__label">{opt.label}</span>
                  {isLocked && (
                    <span className="vw-choice-card__status">🚧 已排查</span>
                  )}
                  {isCorrectWinner && (
                    <span className="vw-choice-card__status vw-choice-card__status--win">
                      🌟 答对啦！
                    </span>
                  )}
                  {showIdleHand && (
                    <span className="vw-floating-hand" aria-hidden="true">
                      👆
                    </span>
                  )}
                </button>

                {/* Independent speaker button: reads option ONLY, never submits answer! */}
                <button
                  type="button"
                  className="vw-mini-speaker vw-choice-card__speaker"
                  onClick={(e) => handleSpeakOption(e, opt)}
                  aria-label={`听选项 ${opt.label} 的声音`}
                >
                  🔊
                </button>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
};
