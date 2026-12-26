import type { JiangsuCityMeta, QuestionItem } from '../../types';
import { JIANGSU_CITIES as CITIES_DATA } from './cities';
import { G3_QUESTIONS } from './g3';
import { G4_QUESTIONS } from './g4';
import { G5_QUESTIONS } from './g5';
import { G6_QUESTIONS } from './g6';
import { generateG36ExpandedQuestions } from './generator';
import {
  G36_QUESTION_TYPES,
  generateG36Questions,
  type G36QuestionTypeMeta,
} from './dynamic';

export const JIANGSU_CITIES: JiangsuCityMeta[] = CITIES_DATA;

export const G36_QUESTIONS: QuestionItem[] = [
  ...G3_QUESTIONS,
  ...G4_QUESTIONS,
  ...G5_QUESTIONS,
  ...G6_QUESTIONS,
  ...generateG36ExpandedQuestions(),
];

export { G36_QUESTION_TYPES, generateG36Questions };
export type { G36QuestionTypeMeta };
