import {
  ChildProfile,
  GradeId,
  isVehicleGrade,
  JiangsuCityId,
  MistakeRecord,
  QuestionCore,
  QuestionItem,
  SubjectId,
} from '../types';

export const PROFILE_STORAGE_PREFIX = 'suxue_child_profile_';
export const PROFILE_INDEX_KEY = 'suxue_profile_index_v1';

export const BASE_FIRST_TRY_STARS = 3;
export const SCAFFOLD_ASSISTED_STARS = 1;
export const REVIEW_MASTERED_DOUBLE_STARS = BASE_FIRST_TRY_STARS * 2; // 6 stars (double reward)

export interface ProfileIndexData {
  activeProfileId: string;
  profileIds: string[];
}

export function getTodayDateKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptySubjectStats(): Record<
  SubjectId,
  { total: number; firstTryCorrect: number }
> {
  return {
    math: { total: 0, firstTryCorrect: 0 },
    chinese: { total: 0, firstTryCorrect: 0 },
    english: { total: 0, firstTryCorrect: 0 },
    jiangsu: { total: 0, firstTryCorrect: 0 },
  };
}

export function createDefaultProfiles(todayKey = getTodayDateKey()): ChildProfile[] {
  const xiaobao: ChildProfile = {
    id: 'xiaobao',
    nickname: '小宝',
    avatar: '🚜',
    homeGrade: 'k3',
    activeGrade: 'k3',
    stars: 6,
    streak: 0,
    unlockedVehicles: ['excavator', 'firetruck'],
    selectedVehicle: 'excavator',
    unlockedHeroes: ['jinling-mecha'],
    selectedHero: 'jinling-mecha',
    unlockedCities: ['nanjing'],
    completedQuestionIds: [],
    reviewQueue: [],
    dailyMinutes: { [todayKey]: 6 },
    subjectStats: createEmptySubjectStats(),
  };

  const guoguo: ChildProfile = {
    id: 'guoguo',
    nickname: '果果',
    avatar: '⚔️',
    homeGrade: 'g4',
    activeGrade: 'g4',
    stars: 18,
    streak: 0,
    unlockedVehicles: ['excavator'],
    selectedVehicle: 'excavator',
    unlockedHeroes: ['jinling-mecha', 'gusu-poet'],
    selectedHero: 'jinling-mecha',
    unlockedCities: ['nanjing', 'suzhou'],
    completedQuestionIds: [],
    reviewQueue: [],
    dailyMinutes: { [todayKey]: 10 },
    subjectStats: createEmptySubjectStats(),
  };

  return [xiaobao, guoguo];
}

export function buildNewChildProfile(params: {
  id?: string;
  nickname: string;
  avatar: string;
  homeGrade: GradeId;
}): ChildProfile {
  const id =
    params.id ??
    `child_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const vehicleMode = isVehicleGrade(params.homeGrade);
  const todayKey = getTodayDateKey();

  return {
    id,
    nickname: params.nickname.trim() || '新宝贝',
    avatar: params.avatar || (vehicleMode ? '🚜' : '🦸'),
    homeGrade: params.homeGrade,
    activeGrade: params.homeGrade,
    stars: 0,
    streak: 0,
    unlockedVehicles: ['excavator'],
    selectedVehicle: 'excavator',
    unlockedHeroes: ['jinling-mecha'],
    selectedHero: 'jinling-mecha',
    unlockedCities: ['nanjing'],
    completedQuestionIds: [],
    reviewQueue: [],
    dailyMinutes: { [todayKey]: 0 },
    subjectStats: createEmptySubjectStats(),
  };
}

export function getProfileStorageKey(profileId: string): string {
  return `${PROFILE_STORAGE_PREFIX}${profileId}`;
}

export function saveSingleProfileToStorage(profile: ChildProfile): void {
  try {
    localStorage.setItem(getProfileStorageKey(profile.id), JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export function removeSingleProfileFromStorage(profileId: string): void {
  try {
    localStorage.removeItem(getProfileStorageKey(profileId));
  } catch {
    // Ignore
  }
}

export function saveProfileIndexToStorage(index: ProfileIndexData): void {
  try {
    localStorage.setItem(PROFILE_INDEX_KEY, JSON.stringify(index));
  } catch {
    // Ignore
  }
}

function normalizeLoadedProfile(raw: Partial<ChildProfile>, fallbackId: string): ChildProfile {
  const grade: GradeId = raw.homeGrade ?? 'k3';
  return {
    id: raw.id || fallbackId,
    nickname: raw.nickname || '小探险家',
    avatar: raw.avatar || (isVehicleGrade(grade) ? '🚜' : '⚔️'),
    homeGrade: grade,
    activeGrade: raw.activeGrade ?? grade,
    stars: typeof raw.stars === 'number' ? raw.stars : 0,
    streak: typeof raw.streak === 'number' ? raw.streak : 0,
    unlockedVehicles:
      Array.isArray(raw.unlockedVehicles) && raw.unlockedVehicles.length > 0
        ? raw.unlockedVehicles
        : ['excavator'],
    selectedVehicle: raw.selectedVehicle || 'excavator',
    unlockedHeroes:
      Array.isArray(raw.unlockedHeroes) && raw.unlockedHeroes.length > 0
        ? raw.unlockedHeroes
        : ['jinling-mecha'],
    selectedHero: raw.selectedHero || 'jinling-mecha',
    unlockedCities:
      Array.isArray(raw.unlockedCities) && raw.unlockedCities.length > 0
        ? (raw.unlockedCities as JiangsuCityId[])
        : ['nanjing'],
    completedQuestionIds: Array.isArray(raw.completedQuestionIds)
      ? raw.completedQuestionIds
      : [],
    reviewQueue: Array.isArray(raw.reviewQueue) ? raw.reviewQueue : [],
    dailyMinutes:
      raw.dailyMinutes && typeof raw.dailyMinutes === 'object' ? raw.dailyMinutes : {},
    subjectStats: {
      ...createEmptySubjectStats(),
      ...(raw.subjectStats ?? {}),
    },
  };
}

export function loadAllProfilesFromStorage(): {
  profiles: ChildProfile[];
  activeProfileId: string;
} {
  try {
    const rawIndex = localStorage.getItem(PROFILE_INDEX_KEY);
    if (rawIndex) {
      const parsedIndex = JSON.parse(rawIndex) as Partial<ProfileIndexData>;
      if (Array.isArray(parsedIndex.profileIds) && parsedIndex.profileIds.length > 0) {
        const loaded: ChildProfile[] = [];
        for (const pid of parsedIndex.profileIds) {
          const itemRaw = localStorage.getItem(getProfileStorageKey(pid));
          if (itemRaw) {
            const parsedProfile = JSON.parse(itemRaw) as Partial<ChildProfile>;
            loaded.push(normalizeLoadedProfile(parsedProfile, pid));
          }
        }
        if (loaded.length > 0) {
          const activeId = loaded.some((p) => p.id === parsedIndex.activeProfileId)
            ? (parsedIndex.activeProfileId as string)
            : loaded[0].id;
          return { profiles: loaded, activeProfileId: activeId };
        }
      }
    }
  } catch {
    // Fallback to defaults if storage corrupted
  }

  const defaults = createDefaultProfiles();
  for (const p of defaults) {
    saveSingleProfileToStorage(p);
  }
  const indexData: ProfileIndexData = {
    activeProfileId: defaults[0].id,
    profileIds: defaults.map((p) => p.id),
  };
  saveProfileIndexToStorage(indexData);
  return { profiles: defaults, activeProfileId: defaults[0].id };
}

export interface CompleteQuestionPayload {
  question: QuestionItem | QuestionCore;
  isFirstTryCorrect: boolean;
  isReviewVariant?: boolean;
  originalQuestionId?: string;
}

export interface CompleteQuestionOutcome {
  updatedProfile: ChildProfile;
  earnedStars: number;
  masteredReview: boolean;
  queuedVariant: boolean;
}

function resolveSourceAndVariant(
  question: QuestionItem | QuestionCore,
  originalQuestionId: string | undefined,
  allQuestions: QuestionItem[]
): { origId: string; variant: QuestionCore; alreadyReviewVariantMatch?: boolean } {
  if ('variant' in question && question.variant) {
    return {
      origId: originalQuestionId ?? question.id,
      variant: question.variant,
    };
  }

  if (originalQuestionId) {
    const parent = allQuestions.find((q) => q.id === originalQuestionId);
    if (parent) {
      return { origId: parent.id, variant: parent.variant };
    }
  }

  const byMainId = allQuestions.find((q) => q.id === question.id);
  if (byMainId) {
    return { origId: byMainId.id, variant: byMainId.variant };
  }

  const byVariantId = allQuestions.find((q) => q.variant.id === question.id);
  if (byVariantId) {
    return {
      origId: byVariantId.id,
      variant: byVariantId.variant,
      alreadyReviewVariantMatch: true,
    };
  }

  return {
    origId: originalQuestionId ?? question.id,
    variant: question,
  };
}

export function applyCompleteQuestion(
  profile: ChildProfile,
  result: CompleteQuestionPayload,
  allQuestions: QuestionItem[]
): CompleteQuestionOutcome {
  const { question, isFirstTryCorrect } = result;
  const resolved = resolveSourceAndVariant(
    question,
    result.originalQuestionId,
    allQuestions
  );
  const isReview = Boolean(result.isReviewVariant || resolved.alreadyReviewVariantMatch);

  let earnedStars = 0;
  let masteredReview = false;
  let queuedVariant = false;

  let nextReviewQueue: MistakeRecord[] = profile.reviewQueue.map((r) => ({ ...r }));
  let nextCompleted = [...profile.completedQuestionIds];
  const nextSubjectStats = {
    ...profile.subjectStats,
    [question.subject]: { ...profile.subjectStats[question.subject] },
  };

  if (isReview) {
    const targetIdx = nextReviewQueue.findIndex(
      (r) =>
        r.originalQuestionId === resolved.origId ||
        r.variantQuestion.id === question.id
    );

    if (isFirstTryCorrect) {
      earnedStars = REVIEW_MASTERED_DOUBLE_STARS;
      if (targetIdx >= 0) {
        nextReviewQueue[targetIdx] = {
          ...nextReviewQueue[targetIdx],
          mastered: true,
        };
        masteredReview = true;
      } else {
        masteredReview = true;
      }
    } else {
      earnedStars = SCAFFOLD_ASSISTED_STARS;
      if (targetIdx >= 0 && !nextReviewQueue[targetIdx].mastered) {
        nextReviewQueue[targetIdx] = {
          ...nextReviewQueue[targetIdx],
          wrongCount: nextReviewQueue[targetIdx].wrongCount + 1,
          addedAt: Date.now(),
        };
      }
    }
  } else {
    // Standard main question completion
    if (!nextCompleted.includes(question.id)) {
      nextCompleted.push(question.id);
    }

    nextSubjectStats[question.subject] = {
      total: nextSubjectStats[question.subject].total + 1,
      firstTryCorrect:
        nextSubjectStats[question.subject].firstTryCorrect +
        (isFirstTryCorrect ? 1 : 0),
    };

    if (isFirstTryCorrect) {
      earnedStars = BASE_FIRST_TRY_STARS;
    } else {
      earnedStars = SCAFFOLD_ASSISTED_STARS;
      const existingIdx = nextReviewQueue.findIndex(
        (r) => r.originalQuestionId === resolved.origId
      );
      if (existingIdx < 0) {
        nextReviewQueue.push({
          originalQuestionId: resolved.origId,
          variantQuestion: resolved.variant,
          subject: question.subject,
          grade: question.grade,
          addedAt: Date.now(),
          wrongCount: 1,
          mastered: false,
        });
        queuedVariant = true;
      } else if (!nextReviewQueue[existingIdx].mastered) {
        nextReviewQueue[existingIdx] = {
          ...nextReviewQueue[existingIdx],
          variantQuestion: resolved.variant,
          wrongCount: nextReviewQueue[existingIdx].wrongCount + 1,
          addedAt: Date.now(),
        };
        queuedVariant = true;
      }
    }
  }

  const nextStreak = isFirstTryCorrect ? profile.streak + 1 : 0;

  const updatedProfile: ChildProfile = {
    ...profile,
    stars: profile.stars + earnedStars,
    streak: nextStreak,
    completedQuestionIds: nextCompleted,
    reviewQueue: nextReviewQueue,
    subjectStats: nextSubjectStats,
  };

  return {
    updatedProfile,
    earnedStars,
    masteredReview,
    queuedVariant,
  };
}
