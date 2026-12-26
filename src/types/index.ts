export type GradeId = 'k1' | 'k3' | 'g1' | 'g2' | 'g3' | 'g4' | 'g5' | 'g6';
export type SubjectId = 'math' | 'chinese' | 'english' | 'jiangsu';
export type InteractionType = 'choice' | 'balance' | 'assemble' | 'strategy';
export type JiangsuCityId =
  | 'nanjing' | 'wuxi' | 'xuzhou' | 'changzhou' | 'suzhou'
  | 'nantong' | 'lianyungang' | 'huaian' | 'yancheng' | 'yangzhou'
  | 'zhenjiang' | 'taizhou' | 'suqian';

export const GRADE_META: Record<GradeId, { label: string; shortLabel: string; ageLabel: string; mode: 'vehicles' | 'heroes' }> = {
  k1: { label: '幼儿园小中班', shortLabel: '小中班', ageLabel: '3-5岁', mode: 'vehicles' },
  k3: { label: '幼儿园大班', shortLabel: '大班', ageLabel: '5-6岁', mode: 'vehicles' },
  g1: { label: '小学一年级', shortLabel: '一年级', ageLabel: '6-7岁', mode: 'vehicles' },
  g2: { label: '小学二年级', shortLabel: '二年级', ageLabel: '7-8岁', mode: 'vehicles' },
  g3: { label: '小学三年级', shortLabel: '三年级', ageLabel: '8-9岁', mode: 'heroes' },
  g4: { label: '小学四年级', shortLabel: '四年级', ageLabel: '9-10岁', mode: 'heroes' },
  g5: { label: '小学五年级', shortLabel: '五年级', ageLabel: '10-11岁', mode: 'heroes' },
  g6: { label: '小学六年级', shortLabel: '六年级', ageLabel: '11-12岁', mode: 'heroes' },
};

export const SUBJECT_META: Record<SubjectId, { label: string; textbook: string; icon: string; color: string }> = {
  math: { label: '数学思维', textbook: '苏教版', icon: '📐', color: '#3B82F6' },
  chinese: { label: '大语文', textbook: '部编版', icon: '📜', color: '#EF4444' },
  english: { label: '英语听说', textbook: '译林版衔接', icon: '🔤', color: '#8B5CF6' },
  jiangsu: { label: '江苏奇遇', textbook: '十三城与苏教科学', icon: '🏮', color: '#10B981' },
};

export function isVehicleGrade(grade: GradeId): boolean {
  return grade === 'k1' || grade === 'k3' || grade === 'g1' || grade === 'g2';
}

export interface SpeechStep {
  text: string;
  lang?: 'zh-CN' | 'en-US';
  slow?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
}

export interface VisualSceneHint {
  kind: 'equation-blocks' | 'counting-items' | 'pinyin-tone' | 'char-picture' | 'phonics-card' | 'story-stage';
  equation?: string;        // 如 "3 + ? = 6"
  leftCount?: number;       // 如 3
  leftEmoji?: string;       // 如 "🍎"
  rightCount?: number;
  rightEmoji?: string;
  targetCount?: number;     // 如 6
  highlightSymbol?: string; // 如 "ā" / "山" / "Apple"
  caption?: string;         // 3~8字极简大字短句，如 "还差几个？"
}

export interface QuestionOption {
  id: string;
  label: string;
  emoji?: string;
  audioText?: string;
  value?: number;
}

export interface ScaffoldHint {
  title: string;
  steps: string[];
  visualType?: 'number-bond' | 'line-diagram' | 'phonics' | 'poem-scene' | 'reverse-flow';
  visualData?: string;
  voicePrompt: string;
}

export interface StrategyDiagram {
  kind: 'segment' | 'table' | 'reverse';
  lines: { label: string; valueText: string; ratio: number; color?: string }[];
}

export interface QuestionCore {
  id: string;
  grade: GradeId;
  subject: SubjectId;
  cityId: JiangsuCityId;
  interaction: InteractionType;
  sceneTitle: string;
  vehicleId?: string;
  heroId?: string;
  prompt: string;
  voiceText: string;
  voiceLang?: 'zh-CN' | 'en-US';
  visualScene?: VisualSceneHint;
  typeTag?: string;
  comboTags?: string[];
  options: QuestionOption[];
  correctAnswer?: string;
  correctOrder?: string[];
  targetValue?: number;
  initialValue?: number;
  strategyDiagram?: StrategyDiagram;
  scaffold: ScaffoldHint;
  explanation: string;
}

export interface QuestionItem extends QuestionCore {
  variant: QuestionCore;
}

export interface MistakeRecord {
  originalQuestionId: string;
  variantQuestion: QuestionCore;
  subject: SubjectId;
  grade: GradeId;
  addedAt: number;
  wrongCount: number;
  mastered: boolean;
}

export interface ChildProfile {
  id: string;
  nickname: string;
  avatar: string;
  homeGrade: GradeId;
  activeGrade: GradeId;
  stars: number;
  streak: number;
  unlockedVehicles: string[];
  selectedVehicle: string;
  unlockedHeroes: string[];
  selectedHero: string;
  unlockedCities: JiangsuCityId[];
  completedQuestionIds: string[];
  reviewQueue: MistakeRecord[];
  dailyMinutes: Record<string, number>;
  subjectStats: Record<SubjectId, { total: number; firstTryCorrect: number }>;
}

export interface JiangsuCityMeta {
  id: JiangsuCityId;
  name: string;
  nickname: string;
  landmark: string;
  vehicleSite: string;
  cultureFact: string;
  emoji: string;
  mapPos: { x: number; y: number };
}

export interface AudioController {
  muted: boolean;
  toggleMute: () => void;
  speak: (text: string, lang?: 'zh-CN' | 'en-US', slow?: boolean) => void;
  speakSequence?: (steps: SpeechStep[]) => void;
  cancelSpeech?: () => void;
  playSfx: (kind: 'tap' | 'success' | 'hint' | 'unlock' | 'fanfare') => void;
}

export interface WorldProps {
  profile: ChildProfile;
  grade: GradeId;
  questions: QuestionItem[];
  cities: JiangsuCityMeta[];
  audio: AudioController;
  onGradeChange: (grade: GradeId) => void;
  onGenerateQuestions?: (
    grade: GradeId,
    subject: SubjectId,
    count: number,
    cityId?: JiangsuCityId
  ) => QuestionItem[];
  onCompleteQuestion: (result: {
    question: QuestionItem | QuestionCore;
    isFirstTryCorrect: boolean;
    isReviewVariant?: boolean;
    originalQuestionId?: string;
  }) => void;
  onUnlockVehicle: (vehicleId: string) => void;
  onSelectVehicle: (vehicleId: string) => void;
  onUnlockHero: (heroId: string) => void;
  onSelectHero: (heroId: string) => void;
  onUnlockCity: (cityId: JiangsuCityId) => void;
  onOpenParentDashboard: () => void;
  onOpenProfileSwitcher: () => void;
}
