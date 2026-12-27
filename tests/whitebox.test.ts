import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { K2_QUESTIONS, K2_QUESTION_TYPES, generateK2Questions } from '../src/data/k2';
import {
  G36_QUESTIONS,
  G36_QUESTION_TYPES,
  JIANGSU_CITIES,
  generateG36Questions,
} from '../src/data/g36';
import { VEHICLES_CATALOG } from '../src/modes/vehicles';
import { HEROES_CATALOG } from '../src/modes/heroes';
import {
  sanitizeSpeechText,
  scoreVoice,
  selectBestVoice,
  VoiceCandidate,
} from '../src/shell/useAudioController';
import {
  applyCompleteQuestion,
  BASE_FIRST_TRY_STARS,
  buildNewChildProfile,
  createDefaultProfiles,
  createInitialEyeCareState,
  DEFAULT_EYECARE_SECONDS,
  dismissEyeCareOverlay,
  getProfileStorageKey,
  loadAllProfilesFromStorage,
  openEyeCarePreview,
  removeSingleProfileFromStorage,
  resolveEyeCareThresholdSeconds,
  REVIEW_MASTERED_DOUBLE_STARS,
  saveProfileIndexToStorage,
  saveSingleProfileToStorage,
  SCAFFOLD_ASSISTED_STARS,
  tickEyeCareTimer,
} from '../src/store';
import {
  GradeId,
  isVehicleGrade,
  JiangsuCityId,
  QuestionCore,
  QuestionItem,
  SubjectId,
} from '../src/types';

const ALL_GRADES: GradeId[] = ['k1', 'k3', 'g1', 'g2', 'g3', 'g4', 'g5', 'g6'];
const ALL_SUBJECTS: SubjectId[] = ['math', 'chinese', 'english', 'jiangsu'];
const ALL_CITY_IDS: JiangsuCityId[] = [
  'nanjing',
  'wuxi',
  'xuzhou',
  'changzhou',
  'suzhou',
  'nantong',
  'lianyungang',
  'huaian',
  'yancheng',
  'yangzhou',
  'zhenjiang',
  'taizhou',
  'suqian',
];

function hasExactSubsetSum(values: number[], target: number): boolean {
  const n = values.length;
  function dfs(idx: number, currentSum: number, pickedCount: number): boolean {
    if (pickedCount > 0 && Math.abs(currentSum - target) < 1e-9) {
      return true;
    }
    if (idx >= n) return false;
    return (
      dfs(idx + 1, currentSum + values[idx], pickedCount + 1) ||
      dfs(idx + 1, currentSum, pickedCount)
    );
  }
  return dfs(0, 0, 0);
}

describe('White-box QA Verification Suite — 苏学奇遇记', () => {
  const allMainQuestions: QuestionItem[] = [...K2_QUESTIONS, ...G36_QUESTIONS];

  describe('1. 8 Grades × 4 Subjects (32-Grid) Full Curriculum Coverage', () => {
    it('covers all 32 (grade × subject) cells with at least 3 main questions each and zero empty cells', () => {
      expect(K2_QUESTIONS.length).toBeGreaterThanOrEqual(48);
      expect(G36_QUESTIONS.length).toBeGreaterThanOrEqual(48);

      for (const grade of ALL_GRADES) {
        const gradeItems = allMainQuestions.filter((q) => q.grade === grade);
        expect(
          gradeItems.length,
          `Grade ${grade} should have at least 12 main questions`
        ).toBeGreaterThanOrEqual(12);

        for (const subject of ALL_SUBJECTS) {
          const cellItems = gradeItems.filter((q) => q.subject === subject);
          expect(
            cellItems.length,
            `Cell [${grade} × ${subject}] must have >= 3 main questions, got ${cellItems.length}`
          ).toBeGreaterThanOrEqual(3);
        }
      }
    });

    it('keeps K2_QUESTIONS strictly in k1..g2 and G36_QUESTIONS strictly in g3..g6, with matching variant grade/subject', () => {
      for (const q of K2_QUESTIONS) {
        expect(['k1', 'k3', 'g1', 'g2']).toContain(q.grade);
        expect(q.variant).toBeDefined();
        expect(q.variant.grade).toBe(q.grade);
        expect(q.variant.subject).toBe(q.subject);
      }
      for (const q of G36_QUESTIONS) {
        expect(['g3', 'g4', 'g5', 'g6']).toContain(q.grade);
        expect(q.variant).toBeDefined();
        expect(q.variant.grade).toBe(q.grade);
        expect(q.variant.subject).toBe(q.subject);
      }
    });
  });

  describe('2. Question & Variant Structural Integrity, Solvability & Anti-Spoiler Scaffolds', () => {
    const allCores: { core: QuestionCore; role: 'main' | 'variant'; parentId: string }[] = [];
    for (const item of allMainQuestions) {
      allCores.push({ core: item, role: 'main', parentId: item.id });
      allCores.push({ core: item.variant, role: 'variant', parentId: item.id });
    }

    it('enforces globally unique IDs across every main question and every variant question', () => {
      const seenIds = new Set<string>();
      for (const { core, role, parentId } of allCores) {
        expect(core.id.trim().length, `Empty ID on ${role} of ${parentId}`).toBeGreaterThan(0);
        expect(
          seenIds.has(core.id),
          `Duplicate question ID detected: "${core.id}" (${role} of ${parentId})`
        ).toBe(false);
        seenIds.add(core.id);
      }
      expect(seenIds.size).toBe(allMainQuestions.length * 2);
    });

    it('ensures every variant differs in prompt or answer from its parent main question (not a verbatim copy)', () => {
      for (const item of allMainQuestions) {
        const samePrompt = item.prompt.trim() === item.variant.prompt.trim();
        expect(
          samePrompt,
          `Variant "${item.variant.id}" has identical prompt to main "${item.id}"`
        ).toBe(false);
      }
    });

    it('validates scaffold steps >= 2 and zero direct A/B/C/D answer leaks on every main & variant question', () => {
      const leakRegex =
        /(?:选|答案是|答案为|正确答案是|直接选|应该选)\s*[ABCDabcd](?![a-zA-Z])/;

      for (const { core, role } of allCores) {
        expect(
          core.scaffold,
          `Missing scaffold on ${core.id} (${role})`
        ).toBeDefined();
        expect(
          core.scaffold.title.trim().length,
          `Empty scaffold.title on ${core.id}`
        ).toBeGreaterThan(0);
        expect(
          core.scaffold.steps.length,
          `scaffold.steps.length must be >= 2 on ${core.id}, got ${core.scaffold.steps.length}`
        ).toBeGreaterThanOrEqual(2);
        expect(
          core.scaffold.voicePrompt.trim().length,
          `Empty scaffold.voicePrompt on ${core.id}`
        ).toBeGreaterThan(0);

        const combinedScaffoldText = [
          core.scaffold.title,
          ...core.scaffold.steps,
          core.scaffold.voicePrompt,
          core.scaffold.visualData ?? '',
        ].join(' ');

        expect(
          leakRegex.test(combinedScaffoldText),
          `Scaffold leaks direct A/B/C/D answer on ${core.id}: "${combinedScaffoldText}"`
        ).toBe(false);
      }
    });

    it('validates interaction solvability for choice, strategy, assemble, and balance questions', () => {
      const validVehicleIds = new Set(VEHICLES_CATALOG.map((v) => v.id));
      const validHeroIds = new Set(HEROES_CATALOG.map((h) => h.id));
      const validCityIds = new Set<string>(ALL_CITY_IDS);

      expect(validVehicleIds.size).toBe(7);
      expect(validHeroIds.size).toBe(3);

      for (const { core } of allCores) {
        expect(
          validCityIds.has(core.cityId),
          `Invalid cityId "${core.cityId}" on ${core.id}`
        ).toBe(true);
        expect(core.prompt.trim().length, `Empty prompt on ${core.id}`).toBeGreaterThan(0);
        expect(core.voiceText.trim().length, `Empty voiceText on ${core.id}`).toBeGreaterThan(0);
        expect(core.explanation.trim().length, `Empty explanation on ${core.id}`).toBeGreaterThan(0);
        expect(core.options.length, `Too few options on ${core.id}`).toBeGreaterThanOrEqual(2);

        // Unique option IDs within question
        const optIds = core.options.map((o) => o.id);
        expect(
          new Set(optIds).size,
          `Duplicate option IDs in ${core.id}: ${optIds.join(',')}`
        ).toBe(optIds.length);

        if (isVehicleGrade(core.grade)) {
          expect(
            core.vehicleId && validVehicleIds.has(core.vehicleId),
            `Invalid or missing vehicleId "${core.vehicleId}" on K2 question ${core.id}`
          ).toBe(true);
          // Pre-reader voice & visual cues check (#9)
          for (const opt of core.options) {
            expect(
              Boolean(opt.audioText && opt.audioText.trim().length > 0),
              `K2 option "${opt.id}" in ${core.id} should provide audioText for pre-readers`
            ).toBe(true);
            if (core.grade === 'k1' && core.subject !== 'english') {
              expect(
                Boolean(opt.emoji && opt.emoji.trim().length > 0),
                `k1 pre-reader option "${opt.id}" in ${core.id} must have big emoji`
              ).toBe(true);
            }
          }
        } else {
          expect(
            core.heroId && validHeroIds.has(core.heroId),
            `Invalid or missing heroId "${core.heroId}" on G36 question ${core.id}`
          ).toBe(true);
        }

        if (core.interaction === 'choice' || core.interaction === 'strategy') {
          expect(
            typeof core.correctAnswer === 'string' && core.correctAnswer.length > 0,
            `Missing correctAnswer on ${core.interaction} question ${core.id}`
          ).toBe(true);
          expect(
            optIds.includes(core.correctAnswer!),
            `correctAnswer "${core.correctAnswer}" not found in options [${optIds.join(',')}] on ${core.id}`
          ).toBe(true);

          if (core.interaction === 'strategy') {
            expect(
              core.strategyDiagram,
              `strategy question ${core.id} should include strategyDiagram`
            ).toBeDefined();
            expect(['segment', 'table', 'reverse']).toContain(core.strategyDiagram!.kind);
            expect(core.strategyDiagram!.lines.length).toBeGreaterThanOrEqual(2);
          }
        } else if (core.interaction === 'assemble') {
          expect(
            Array.isArray(core.correctOrder) && core.correctOrder.length >= 2,
            `assemble question ${core.id} must have correctOrder with >= 2 items`
          ).toBe(true);
          for (const requiredId of core.correctOrder!) {
            expect(
              optIds.includes(requiredId),
              `correctOrder item "${requiredId}" missing from options [${optIds.join(',')}] on ${core.id}`
            ).toBe(true);
          }
          // Ensure assemble does not require picking the same single option tile twice
          expect(
            new Set(core.correctOrder!).size,
            `correctOrder on ${core.id} repeats the same option ID multiple times`
          ).toBe(core.correctOrder!.length);
        } else if (core.interaction === 'balance') {
          expect(
            typeof core.targetValue === 'number' && Number.isFinite(core.targetValue),
            `balance question ${core.id} missing valid targetValue`
          ).toBe(true);
          const initVal = core.initialValue ?? 0;
          expect(
            initVal,
            `balance question ${core.id} must have initialValue > 0 so targetValue does not directly leak the unknown answer`
          ).toBeGreaterThan(0);
          expect(
            /一共需要多少|一共多少/.test(core.prompt),
            `balance question ${core.id} prompt asks for unknown total ("${core.prompt}") which targetValue=${core.targetValue} would spoil`
          ).toBe(false);
          const needed = core.targetValue! - initVal;
          expect(
            needed,
            `balance question ${core.id} targetValue - initialValue must be > 0`
          ).toBeGreaterThan(0);

          const optionValues = core.options.map((o) => {
            expect(
              typeof o.value === 'number' && Number.isFinite(o.value) && o.value > 0,
              `balance option "${o.id}" on ${core.id} must have positive numeric value`
            ).toBe(true);
            return o.value!;
          });

          expect(
            hasExactSubsetSum(optionValues, needed),
            `balance question ${core.id} has NO subset of [${optionValues.join(',')}] summing to ${needed} (target=${core.targetValue}, initial=${initVal})`
          ).toBe(true);
        } else {
          throw new Error(`Unknown interaction type "${core.interaction}" on ${core.id}`);
        }
      }
    });
  });

  describe('3. JIANGSU_CITIES 13-City Metadata & Non-Overlapping Coordinates', () => {
    it('covers all 13 Jiangsu cities with mapPos in [5, 95] and zero coordinate collisions', () => {
      expect(JIANGSU_CITIES).toHaveLength(13);
      const presentIds = JIANGSU_CITIES.map((c) => c.id);
      expect(new Set(presentIds).size).toBe(13);
      for (const expectedId of ALL_CITY_IDS) {
        expect(presentIds).toContain(expectedId);
      }

      for (const city of JIANGSU_CITIES) {
        expect(city.name.trim().length).toBeGreaterThan(0);
        expect(city.nickname.trim().length).toBeGreaterThan(0);
        expect(city.landmark.trim().length).toBeGreaterThan(0);
        expect(city.vehicleSite.trim().length).toBeGreaterThan(0);
        expect(city.cultureFact.trim().length).toBeGreaterThan(0);
        expect(city.emoji.trim().length).toBeGreaterThan(0);

        expect(
          city.mapPos.x,
          `City ${city.id} mapPos.x=${city.mapPos.x} out of [5, 95]`
        ).toBeGreaterThanOrEqual(5);
        expect(
          city.mapPos.x,
          `City ${city.id} mapPos.x=${city.mapPos.x} out of [5, 95]`
        ).toBeLessThanOrEqual(95);
        expect(
          city.mapPos.y,
          `City ${city.id} mapPos.y=${city.mapPos.y} out of [5, 95]`
        ).toBeGreaterThanOrEqual(5);
        expect(
          city.mapPos.y,
          `City ${city.id} mapPos.y=${city.mapPos.y} out of [5, 95]`
        ).toBeLessThanOrEqual(95);
      }

      // Pairwise distance check to guarantee no exact or near overlap
      for (let i = 0; i < JIANGSU_CITIES.length; i++) {
        for (let j = i + 1; j < JIANGSU_CITIES.length; j++) {
          const a = JIANGSU_CITIES[i];
          const b = JIANGSU_CITIES[j];
          const dist = Math.hypot(a.mapPos.x - b.mapPos.x, a.mapPos.y - b.mapPos.y);
          expect(
            dist,
            `Cities ${a.id} (${a.mapPos.x},${a.mapPos.y}) and ${b.id} (${b.mapPos.x},${b.mapPos.y}) overlap (dist=${dist})`
          ).toBeGreaterThan(5);
        }
      }
    });
  });

  describe('4. Store: Multi-Child Profile Isolation, Mistake Variant State Machine & 15-Min Eye-Care Timer', () => {
    beforeEach(() => {
      localStorage.clear();
    });

    it('isolates multiple child profiles strictly by profile.id in localStorage without cross-contamination', () => {
      const initial = loadAllProfilesFromStorage();
      expect(initial.profiles).toHaveLength(2);

      const xiaobao = initial.profiles.find((p) => p.id === 'xiaobao')!;
      const guoguo = initial.profiles.find((p) => p.id === 'guoguo')!;
      expect(xiaobao.homeGrade).toBe('k3');
      expect(xiaobao.unlockedVehicles).toEqual(expect.arrayContaining(['excavator', 'firetruck']));
      expect(guoguo.homeGrade).toBe('g4');
      expect(guoguo.unlockedHeroes).toEqual(expect.arrayContaining(['jinling-mecha', 'gusu-poet']));
      expect(guoguo.unlockedCities).toEqual(expect.arrayContaining(['nanjing', 'suzhou']));

      // Create a 3rd custom profile and mutate only the 3rd profile
      const hanghang = buildNewChildProfile({
        id: 'hanghang',
        nickname: '航航',
        avatar: '🚀',
        homeGrade: 'g2',
      });
      const sampleK2Q = K2_QUESTIONS.find((q) => q.grade === 'g2')!;
      const afterWrong = applyCompleteQuestion(
        hanghang,
        { question: sampleK2Q, isFirstTryCorrect: false },
        allMainQuestions
      ).updatedProfile;

      saveSingleProfileToStorage(afterWrong);
      saveProfileIndexToStorage({
        activeProfileId: 'hanghang',
        profileIds: ['xiaobao', 'guoguo', 'hanghang'],
      });

      // Verify separate localStorage keys and zero cross-profile leakage
      const reloaded = loadAllProfilesFromStorage();
      expect(reloaded.activeProfileId).toBe('hanghang');
      const rXiaobao = reloaded.profiles.find((p) => p.id === 'xiaobao')!;
      const rGuoguo = reloaded.profiles.find((p) => p.id === 'guoguo')!;
      const rHanghang = reloaded.profiles.find((p) => p.id === 'hanghang')!;

      expect(rHanghang.stars).toBe(SCAFFOLD_ASSISTED_STARS);
      expect(rHanghang.reviewQueue).toHaveLength(1);
      expect(rHanghang.completedQuestionIds).toEqual([sampleK2Q.id]);

      expect(rXiaobao.stars).toBe(xiaobao.stars);
      expect(rXiaobao.reviewQueue).toHaveLength(0);
      expect(rXiaobao.completedQuestionIds).toHaveLength(0);

      expect(rGuoguo.stars).toBe(guoguo.stars);
      expect(rGuoguo.reviewQueue).toHaveLength(0);
      expect(rGuoguo.completedQuestionIds).toHaveLength(0);

      // Removing hanghang leaves xiaobao and guoguo intact
      removeSingleProfileFromStorage('hanghang');
      expect(localStorage.getItem(getProfileStorageKey('hanghang'))).toBeNull();
      expect(localStorage.getItem(getProfileStorageKey('xiaobao'))).not.toBeNull();
    });

    it('transitions mistake variant queue accurately: enqueue on mistake -> dedup & wrongCount++ -> master on first-try review with double stars', () => {
      const [xiaobao] = createDefaultProfiles('2026-12-26');
      const startStars = xiaobao.stars;
      const targetQ = K2_QUESTIONS[0];

      // 1) First-try correct on another question should NOT enqueue a mistake
      const qClean = K2_QUESTIONS[1];
      const cleanRes = applyCompleteQuestion(
        xiaobao,
        { question: qClean, isFirstTryCorrect: true },
        allMainQuestions
      );
      expect(cleanRes.queuedVariant).toBe(false);
      expect(cleanRes.earnedStars).toBe(BASE_FIRST_TRY_STARS);
      expect(cleanRes.updatedProfile.reviewQueue).toHaveLength(0);

      // 2) Mistake on targetQ -> enqueues targetQ.variant
      const err1 = applyCompleteQuestion(
        cleanRes.updatedProfile,
        { question: targetQ, isFirstTryCorrect: false },
        allMainQuestions
      );
      expect(err1.queuedVariant).toBe(true);
      expect(err1.earnedStars).toBe(SCAFFOLD_ASSISTED_STARS);
      expect(err1.updatedProfile.reviewQueue).toHaveLength(1);
      expect(err1.updatedProfile.reviewQueue[0].originalQuestionId).toBe(targetQ.id);
      expect(err1.updatedProfile.reviewQueue[0].variantQuestion.id).toBe(targetQ.variant.id);
      expect(err1.updatedProfile.reviewQueue[0].wrongCount).toBe(1);
      expect(err1.updatedProfile.reviewQueue[0].mastered).toBe(false);

      // 3) Second mistake on the same main question -> deduplicates and increments wrongCount to 2
      const err2 = applyCompleteQuestion(
        err1.updatedProfile,
        { question: targetQ, isFirstTryCorrect: false },
        allMainQuestions
      );
      expect(err2.updatedProfile.reviewQueue).toHaveLength(1);
      expect(err2.updatedProfile.reviewQueue[0].wrongCount).toBe(2);
      expect(err2.updatedProfile.reviewQueue[0].mastered).toBe(false);

      // 4) Attempting review variant with a mistake -> still unmastered, wrongCount becomes 3
      const revFail = applyCompleteQuestion(
        err2.updatedProfile,
        {
          question: targetQ.variant,
          isFirstTryCorrect: false,
          isReviewVariant: true,
          originalQuestionId: targetQ.id,
        },
        allMainQuestions
      );
      expect(revFail.masteredReview).toBe(false);
      expect(revFail.updatedProfile.reviewQueue[0].mastered).toBe(false);
      expect(revFail.updatedProfile.reviewQueue[0].wrongCount).toBe(3);

      // 5) Reviewing variant with first-try correct -> marks mastered: true and awards double stars (6)
      const starsBeforeMaster = revFail.updatedProfile.stars;
      const revMaster = applyCompleteQuestion(
        revFail.updatedProfile,
        {
          question: targetQ.variant,
          isFirstTryCorrect: true,
          isReviewVariant: true,
          originalQuestionId: targetQ.id,
        },
        allMainQuestions
      );
      expect(revMaster.masteredReview).toBe(true);
      expect(revMaster.earnedStars).toBe(REVIEW_MASTERED_DOUBLE_STARS);
      expect(REVIEW_MASTERED_DOUBLE_STARS).toBe(BASE_FIRST_TRY_STARS * 2);
      expect(revMaster.updatedProfile.stars).toBe(starsBeforeMaster + BASE_FIRST_TRY_STARS * 2);
      expect(revMaster.updatedProfile.reviewQueue[0].mastered).toBe(true);
      expect(
        revMaster.updatedProfile.reviewQueue.filter((r) => !r.mastered)
      ).toHaveLength(0);
      expect(revMaster.updatedProfile.stars).toBeGreaterThan(startStars);
    });

    it('manages 15-minute (900s) and URL-overridden non-locking eye-care timer cycles accurately', () => {
      expect(DEFAULT_EYECARE_SECONDS).toBe(900);
      expect(resolveEyeCareThresholdSeconds('')).toBe(900);
      expect(resolveEyeCareThresholdSeconds('?eyecareSeconds=2')).toBe(2);
      expect(resolveEyeCareThresholdSeconds('?eyecareSeconds=-5')).toBe(900);
      expect(resolveEyeCareThresholdSeconds('?eyecareSeconds=abc')).toBe(900);

      let state = createInitialEyeCareState(900);
      expect(state.overlayVisible).toBe(false);
      expect(state.triggerCount).toBe(0);

      state = tickEyeCareTimer(state, 899);
      expect(state.overlayVisible).toBe(false);
      expect(state.elapsedSeconds).toBe(899);

      // Hits 900s -> overlay pops up
      state = tickEyeCareTimer(state, 1);
      expect(state.overlayVisible).toBe(true);
      expect(state.triggerCount).toBe(1);
      expect(state.elapsedSeconds).toBe(0);

      // Ticking while visible does not increment or stack triggers
      const paused = tickEyeCareTimer(state, 30);
      expect(paused.overlayVisible).toBe(true);
      expect(paused.triggerCount).toBe(1);

      // Dismissing unlocks immediately (non-locking) and starts fresh cycle
      state = dismissEyeCareOverlay(paused);
      expect(state.overlayVisible).toBe(false);
      expect(state.elapsedSeconds).toBe(0);

      // Manual parent preview works anytime
      const previewed = openEyeCarePreview(state);
      expect(previewed.overlayVisible).toBe(true);
      expect(dismissEyeCareOverlay(previewed).overlayVisible).toBe(false);
    });
  });

  describe('5. Natural Neural Voice Selection, Emoji Stripping & 6s Idle Removal (#30)', () => {
    it('selectBestVoice prioritizes Neural/Natural voices (Xiaoxiao/Xiaoshuang/Jenny) and penalizes Windows SAPI5 Desktop robotic voices', () => {
      const windowsVoices: VoiceCandidate[] = [
        { name: 'Microsoft Huihui Desktop - Chinese (Simplified)', lang: 'zh-CN', localService: true },
        { name: 'Microsoft Kangkang Desktop - Chinese (Simplified)', lang: 'zh-CN', localService: true },
        { name: 'Microsoft Yaoyao - Chinese (Simplified, PRC)', lang: 'zh-CN', localService: true },
        { name: 'Google 普通话（中国大陆）', lang: 'zh-CN', localService: false },
        { name: 'Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)', lang: 'zh-CN', localService: false },
        { name: 'Microsoft Zira Desktop - English (United States)', lang: 'en-US', localService: true },
        { name: 'Microsoft Jenny Online (Natural) - English (United States)', lang: 'en-US', localService: false },
      ];

      const bestZh = selectBestVoice(windowsVoices, 'zh-CN');
      expect(bestZh?.name).toContain('Xiaoxiao');
      expect(scoreVoice(windowsVoices[4], 'zh-CN')).toBeGreaterThan(200);
      expect(scoreVoice(windowsVoices[0], 'zh-CN')).toBeLessThan(0);

      // Without Neural, Google/Apple enhanced beats SAPI5 Desktop
      const chromeOnlyVoices = windowsVoices.filter((v) => !v.name.includes('Natural'));
      expect(selectBestVoice(chromeOnlyVoices, 'zh-CN')?.name).toContain('Google 普通话');

      // Offline fallback still returns legacy voice when nothing else is installed
      const offlineOnly = [windowsVoices[0]];
      expect(selectBestVoice(offlineOnly, 'zh-CN')?.name).toContain('Huihui');

      // English Neural Jenny beats Zira Desktop
      const bestEn = selectBestVoice(windowsVoices, 'en-US');
      expect(bestEn?.name).toContain('Jenny');
    });

    it('sanitizeSpeechText strips all Emojis & decorative symbols while keeping math operators and punctuation', () => {
      const raw = '🔊 巨无霸卡车🚚要送 3 顶⛑️安全帽 → 算一算 15 - 8 = 7，真棒🎉⭐👆！';
      const cleaned = sanitizeSpeechText(raw);
      expect(cleaned).not.toMatch(/[\u{1F300}-\u{1FAFF}]/u);
      expect(cleaned).not.toContain('🔊');
      expect(cleaned).not.toContain('⛑');
      expect(cleaned).not.toContain('👆');
      expect(cleaned).toContain('15 减 8 等于 7');
      expect(cleaned).toContain('巨无霸卡车要送 3 顶安全帽');
    });

    it('guarantees 6-second idle interruption timer is 100% deleted from vehicles mode and audio uses natural pitch=1.0 & sine SFX', () => {
      const vehiclesDir = path.resolve(__dirname, '../src/modes/vehicles');
      for (const file of fs.readdirSync(vehiclesDir)) {
        if (!file.endsWith('.ts') && !file.endsWith('.tsx') && !file.endsWith('.css')) continue;
        const content = fs.readFileSync(path.join(vehiclesDir, file), 'utf8');
        expect(content, `${file} must not retain idleHintActive`).not.toContain('idleHintActive');
        expect(content, `${file} must not retain vw-stage__idle-bubble`).not.toContain('vw-stage__idle-bubble');
        expect(content, `${file} must not retain 6000ms idle interruption`).not.toContain('}, 6000)');
      }

      const audioSrc = fs.readFileSync(
        path.resolve(__dirname, '../src/shell/useAudioController.ts'),
        'utf8'
      );
      expect(audioSrc).not.toContain('1.05');
      expect(audioSrc).not.toContain("'triangle'");
    });
  });

  describe('6. 1,000+ Scale Curriculum & Runtime Random Question Generator (#35 & #38)', () => {
    it('expands total static pool to 1,000+ questions (each of 32 grade×subject cells has >= 16 main questions)', () => {
      const totalAll = (K2_QUESTIONS.length + G36_QUESTIONS.length) * 2;
      expect(totalAll).toBeGreaterThanOrEqual(1000);
      expect(K2_QUESTION_TYPES.length).toBeGreaterThanOrEqual(12);
      expect(G36_QUESTION_TYPES.length).toBeGreaterThanOrEqual(12);

      for (const grade of ALL_GRADES) {
        for (const subject of ALL_SUBJECTS) {
          const count = allMainQuestions.filter(
            (q) => q.grade === grade && q.subject === subject
          ).length;
          expect(
            count,
            `Cell [${grade} × ${subject}] must have >= 16 main questions, got ${count}`
          ).toBeGreaterThanOrEqual(16);
        }
      }
    });

    it('generateK2Questions produces genuinely different random prompts/numbers on consecutive calls', () => {
      const run1 = generateK2Questions('k3', 'math', 6, 101);
      const run2 = generateK2Questions('k3', 'math', 6, 202);
      expect(run1).toHaveLength(6);
      expect(run2).toHaveLength(6);

      const prompts1 = run1.map((q) => q.prompt);
      const prompts2 = run2.map((q) => q.prompt);
      expect(prompts1).not.toEqual(prompts2);

      for (const q of [...run1, ...run2]) {
        expect(q.id.length).toBeGreaterThan(0);
        expect(q.variant.id).not.toBe(q.id);
        expect(q.scaffold.steps.length).toBeGreaterThanOrEqual(2);
        if (q.interaction === 'choice') {
          expect(q.options.some((o) => o.id === q.correctAnswer)).toBe(true);
        }
      }
    });

    it('generateK2Questions k3 chinese strictly tests Pinyin learning and Pinyin-to-Hanzi with zero answer leaks', () => {
      const run = generateK2Questions('k3', 'chinese', 8, 303);
      expect(run).toHaveLength(8);
      const tags = new Set(run.map((q) => q.typeTag));
      expect(tags.has('声韵母四声调')).toBe(true);
      expect(tags.has('两拼音节拼读')).toBe(true);
      expect(tags.has('看拼音认汉字')).toBe(true);
      expect(tags.has('看汉字选拼音')).toBe(true);
      for (const q of run) {
        const correctOpt = q.options.find((o) => o.id === q.correctAnswer);
        expect(correctOpt).toBeTruthy();
        expect(q.visualScene?.highlightSymbol).not.toBe(correctOpt?.label);
      }
      expect(sanitizeSpeechText('? + 3 = 6')).toBe('几 加 3 等于 6');
      expect(sanitizeSpeechText('3 + ? = 6')).toBe('3 加 几 等于 6');
    });

    it('generateK2Questions k1/k3 english asks in Chinese with strictly English-only options (no bilingual answer leaks)', () => {
      for (const grade of ['k1', 'k3'] as const) {
        const run = generateK2Questions(grade, 'english', 6, grade === 'k1' ? 401 : 402);
        expect(run).toHaveLength(6);
        for (const q of run) {
          expect(q.voiceLang).toBe('zh-CN');
          expect(q.prompt).toContain('的英语怎么说');
          expect(q.options.some((o) => o.id === q.correctAnswer)).toBe(true);
          for (const opt of q.options) {
            expect(/^[A-Za-z][A-Za-z\s'-]*$/.test(opt.label)).toBe(true);
            expect(opt.emoji).toBeUndefined();
          }
        }
      }
    });

    it('generateG36Questions produces fresh random G4-G6 questions including composite combo types (e.g. 一元一次方程 × 分数)', () => {
      const g5Run1 = generateG36Questions('g5', 'math', 6, undefined, 1001);
      const g5Run2 = generateG36Questions('g5', 'math', 6, undefined, 2002);
      expect(g5Run1).toHaveLength(6);
      expect(g5Run2).toHaveLength(6);
      expect(g5Run1.map((q) => q.prompt)).not.toEqual(g5Run2.map((q) => q.prompt));

      const g6Run1 = generateG36Questions('g6', 'math', 6, undefined, 3003);
      const g6Run2 = generateG36Questions('g6', 'math', 6, undefined, 4004);
      expect(g6Run1.map((q) => q.prompt)).not.toEqual(g6Run2.map((q) => q.prompt));

      const allComposite = [...g5Run1, ...g6Run1];
      const hasComboTag = allComposite.some(
        (q) =>
          (q.comboTags && q.comboTags.length >= 2) ||
          (q.typeTag && q.typeTag.includes('×'))
      );
      expect(hasComboTag).toBe(true);

      for (const q of [...g5Run1, ...g6Run1]) {
        expect(q.variant.id).not.toBe(q.id);
        expect(q.scaffold.steps.length).toBeGreaterThanOrEqual(2);
        if (q.interaction === 'choice' || q.interaction === 'strategy') {
          expect(q.options.some((o) => o.id === q.correctAnswer)).toBe(true);
        }
      }
    });
  });
});
