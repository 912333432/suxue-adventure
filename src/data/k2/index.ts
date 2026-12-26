import type { QuestionItem } from '../../types';
import { K1_QUESTIONS } from './k1';
import { K3_QUESTIONS } from './k3';
import { G1_QUESTIONS } from './g1';
import { G2_QUESTIONS } from './g2';
import {
  K2_QUESTION_TYPES,
  generateK2Questions,
  STATIC_K2_POOL,
  type K2QuestionTypeMeta,
} from './randomEngine';

export {
  K1_QUESTIONS,
  K3_QUESTIONS,
  G1_QUESTIONS,
  G2_QUESTIONS,
  K2_QUESTION_TYPES,
  generateK2Questions,
  type K2QuestionTypeMeta,
};

export const K2_QUESTIONS: QuestionItem[] = STATIC_K2_POOL;
