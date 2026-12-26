import { beforeEach, describe, expect, it } from 'vitest';
import {
  applyCompleteQuestion,
  BASE_FIRST_TRY_STARS,
  buildNewChildProfile,
  createInitialEyeCareState,
  DEFAULT_EYECARE_SECONDS,
  dismissEyeCareOverlay,
  getProfileStorageKey,
  loadAllProfilesFromStorage,
  openEyeCarePreview,
   resolveEyeCareThresholdSeconds,
  REVIEW_MASTERED_DOUBLE_STARS,
  saveSingleProfileToStorage,
  SCAFFOLD_ASSISTED_STARS,
  tickEyeCareTimer,
} from './index';
import { QuestionItem } from '../types';

const SAMPLE_QUESTION: QuestionItem = {
  id: 'test-q1',
  grade: 'k3',
  subject: 'math',
  cityId: 'nanjing',
  interaction: 'choice',
  sceneTitle: '南京大桥凑十工地',
  vehicleId: 'crane',
  prompt: '6 吨货物再加几吨凑成 10 吨？',
  voiceText: '六吨货物再加几吨凑成十吨呢？',
  options: [
    { id: 'a', label: '3吨', emoji: '🧱', value: 3 },
    { id: 'b', label: '4吨', emoji: '🧱', value: 4 },
    { id: 'c', label: '5吨', emoji: '🧱', value: 5 },
  ],
  correctAnswer: 'b',
  scaffold: {
    title: '凑十法小帮手',
    steps: ['先看已经有 6 吨', '从 6 往后数到 10 需要 4'],
    visualType: 'number-bond',
    visualData: '6 + [ ? ] = 10',
    voicePrompt: '六和几凑成十呢？数一数手指吧！',
  },
  explanation: '6 + 4 = 10，四六凑成十！',
  variant: {
    id: 'test-q1-var',
    grade: 'k3',
    subject: 'math',
    cityId: 'nanjing',
    interaction: 'choice',
    sceneTitle: '南京大桥凑十变式',
    vehicleId: 'crane',
    prompt: '7 吨货物再加几吨凑成 10 吨？',
    voiceText: '七吨货物再加几吨凑成十吨呢？',
    options: [
      { id: 'a', label: '2吨', emoji: '🧱', value: 2 },
      { id: 'b', label: '3吨', emoji: '🧱', value: 3 },
      { id: 'c', label: '4吨', emoji: '🧱', value: 4 },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '凑十法变式提示',
      steps: ['已经有 7 吨', '7 再添 3 就是 10'],
      visualType: 'number-bond',
      visualData: '7 + [ ? ] = 10',
      voicePrompt: '七和几凑成十呢？想一想三七凑成十！',
    },
    explanation: '7 + 3 = 10，三七凑成十！',
  },
};

describe('Multi-Child Profile Store & LocalStorage Isolation', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('initializes xiaobao and guoguo in strictly isolated LocalStorage keys', () => {
    const { profiles, activeProfileId } = loadAllProfilesFromStorage();
    expect(profiles).toHaveLength(2);
    expect(activeProfileId).toBe('xiaobao');

    const xiaobao = profiles.find((p) => p.id === 'xiaobao')!;
    const guoguo = profiles.find((p) => p.id === 'guoguo')!;

    expect(xiaobao.unlockedVehicles).toEqual(['excavator', 'firetruck']);
    expect(guoguo.unlockedHeroes).toEqual(['jinling-mecha', 'gusu-poet']);
    expect(guoguo.unlockedCities).toEqual(['nanjing', 'suzhou']);

    // Verify per-profile isolated LocalStorage keys
    const rawXiaobao = localStorage.getItem(getProfileStorageKey('xiaobao'));
    const rawGuoguo = localStorage.getItem(getProfileStorageKey('guoguo'));
    expect(rawXiaobao).toBeTruthy();
    expect(rawGuoguo).toBeTruthy();

    // Updating a custom third child does not mutate xiaobao or guoguo
    const hanghang = buildNewChildProfile({
      id: 'hanghang',
      nickname: '航航',
      avatar: '🚒',
      homeGrade: 'g2',
    });
    saveSingleProfileToStorage(hanghang);

    expect(JSON.parse(localStorage.getItem(getProfileStorageKey('hanghang'))!).nickname).toBe(
      '航航'
    );
    expect(JSON.parse(localStorage.getItem(getProfileStorageKey('guoguo'))!).stars).toBe(
      guoguo.stars
    );
  });

  it('pushes variant on mistake, deduplicates wrongCount, and awards double stars on mastery', () => {
    const child = buildNewChildProfile({
      id: 'kid1',
      nickname: '测试娃',
      avatar: '🚜',
      homeGrade: 'k3',
    });

    // 1. First-try mistake -> queues variant with wrongCount = 1
    const step1 = applyCompleteQuestion(
      child,
      { question: SAMPLE_QUESTION, isFirstTryCorrect: false },
      [SAMPLE_QUESTION]
    );
    expect(step1.queuedVariant).toBe(true);
    expect(step1.earnedStars).toBe(SCAFFOLD_ASSISTED_STARS);
    expect(step1.updatedProfile.reviewQueue).toHaveLength(1);
    expect(step1.updatedProfile.reviewQueue[0].variantQuestion.id).toBe('test-q1-var');
    expect(step1.updatedProfile.reviewQueue[0].wrongCount).toBe(1);
    expect(step1.updatedProfile.reviewQueue[0].mastered).toBe(false);

    // 2. Second mistake on same question -> deduplicates and increments wrongCount to 2
    const step2 = applyCompleteQuestion(
      step1.updatedProfile,
      { question: SAMPLE_QUESTION, isFirstTryCorrect: false },
      [SAMPLE_QUESTION]
    );
    expect(step2.updatedProfile.reviewQueue).toHaveLength(1);
    expect(step2.updatedProfile.reviewQueue[0].wrongCount).toBe(2);

    // 3. Review variant solved on first try -> marks mastered: true & double stars!
    const starsBeforeMastery = step2.updatedProfile.stars;
    const step3 = applyCompleteQuestion(
      step2.updatedProfile,
      {
        question: SAMPLE_QUESTION.variant,
        isFirstTryCorrect: true,
        isReviewVariant: true,
        originalQuestionId: SAMPLE_QUESTION.id,
      },
      [SAMPLE_QUESTION]
    );
    expect(step3.masteredReview).toBe(true);
    expect(step3.earnedStars).toBe(REVIEW_MASTERED_DOUBLE_STARS);
    expect(step3.earnedStars).toBe(BASE_FIRST_TRY_STARS * 2);
    expect(step3.updatedProfile.stars).toBe(
      starsBeforeMastery + REVIEW_MASTERED_DOUBLE_STARS
    );
    expect(step3.updatedProfile.reviewQueue[0].mastered).toBe(true);
  });
});

import {
  sanitizeSpeechText,
  selectBestVoice,
  VoiceCandidate,
} from '../shell/useAudioController';

describe('15-Minute Non-Locking Eye-Care Timer Logic', () => {
  it('parses ?eyecareSeconds query param and defaults to 900s', () => {
    expect(resolveEyeCareThresholdSeconds('')).toBe(DEFAULT_EYECARE_SECONDS);
    expect(resolveEyeCareThresholdSeconds('?eyecareSeconds=5')).toBe(5);
    expect(resolveEyeCareThresholdSeconds('?eyecareSeconds=-3')).toBe(
      DEFAULT_EYECARE_SECONDS
    );
  });

  it('triggers overlay at threshold and immediately unlocks on dismiss without screen lock', () => {
    let state = createInitialEyeCareState(5);
    state = tickEyeCareTimer(state, 3);
    expect(state.overlayVisible).toBe(false);
    expect(state.elapsedSeconds).toBe(3);

    state = tickEyeCareTimer(state, 2);
    expect(state.overlayVisible).toBe(true);
    expect(state.triggerCount).toBe(1);

    // Dismissing immediately closes overlay and resets timer
    state = dismissEyeCareOverlay(state);
    expect(state.overlayVisible).toBe(false);
    expect(state.elapsedSeconds).toBe(0);

    // Parent preview opens immediately
    state = openEyeCarePreview(state);
    expect(state.overlayVisible).toBe(true);
  });
});

describe('Natural Neural Voice Selection & Speech Text Sanitization', () => {
  it('selects Microsoft Xiaoxiao Natural over legacy Windows SAPI5 Huihui/Kangkang/Yaoyao', () => {
    const windowsEdgeVoices: VoiceCandidate[] = [
      {
        name: 'Microsoft Huihui - Chinese (Simplified, PRC)',
        lang: 'zh-CN',
        localService: true,
      },
      {
        name: 'Microsoft Kangkang - Chinese (Simplified, PRC)',
        lang: 'zh-CN',
        localService: true,
      },
      {
        name: 'Microsoft Yaoyao - Chinese (Simplified, PRC)',
        lang: 'zh-CN',
        localService: true,
      },
      {
        name: 'Microsoft Yunxi Online (Natural) - Chinese (Mainland)',
        lang: 'zh-CN',
        localService: false,
      },
      {
        name: 'Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)',
        lang: 'zh-CN',
        localService: false,
      },
    ];

    const picked = selectBestVoice(windowsEdgeVoices, 'zh-CN');
    expect(picked?.name).toBe(
      'Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)'
    );
  });

  it('selects Google 普通话 over Microsoft Huihui Desktop on Windows Chrome and Jenny Natural for English', () => {
    const windowsChromeVoices: VoiceCandidate[] = [
      {
        name: 'Microsoft Huihui Desktop - Chinese (Simplified)',
        lang: 'zh-CN',
        localService: true,
      },
      {
        name: 'Microsoft Zira Desktop - English (United States)',
        lang: 'en-US',
        localService: true,
      },
      {
        name: 'Google 普通话（中国大陆）',
        lang: 'zh-CN',
        localService: false,
      },
      {
        name: 'Microsoft Jenny Online (Natural) - English (United States)',
        lang: 'en-US',
        localService: false,
      },
    ];

    expect(selectBestVoice(windowsChromeVoices, 'zh-CN')?.name).toBe(
      'Google 普通话（中国大陆）'
    );
    expect(selectBestVoice(windowsChromeVoices, 'en-US')?.name).toBe(
      'Microsoft Jenny Online (Natural) - English (United States)'
    );
  });

  it('falls back gracefully to offline SAPI5 voice when completely offline with no cloud voices', () => {
    const offlineOnly: VoiceCandidate[] = [
      {
        name: 'Microsoft Huihui Desktop - Chinese (Simplified)',
        lang: 'zh-CN',
        localService: true,
      },
    ];
    expect(selectBestVoice(offlineOnly, 'zh-CN')?.name).toBe(
      'Microsoft Huihui Desktop - Chinese (Simplified)'
    );
  });

  it('strips all Emojis and decorative symbols while keeping math operators and punctuation pauses', () => {
    const raw =
      '🚜 小宝你好！📦 点大喇叭 🔊 听题，跟着 👆 小手算出 4 × 6 = 24，从 1 → 凑满 3 顶安全帽吧 ⭐！';
    const cleaned = sanitizeSpeechText(raw);
    expect(cleaned).not.toMatch(/[🚜📦🔊👆⭐→]/u);
    expect(cleaned).toContain('小宝你好！');
    expect(cleaned).toContain('4 乘 6 等于 24');
    expect(cleaned).toContain('凑满 3 顶安全帽吧');
  });
});

