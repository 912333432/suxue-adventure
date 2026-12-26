import type { QuestionItem } from '../../types';
import { K1_QUESTIONS } from './k1';
import { K3_QUESTIONS } from './k3';
import { G1_QUESTIONS } from './g1';
import { G2_QUESTIONS } from './g2';

export { K1_QUESTIONS, K3_QUESTIONS, G1_QUESTIONS, G2_QUESTIONS };

export const K2_QUESTIONS: QuestionItem[] = [
  ...K1_QUESTIONS,
  ...K3_QUESTIONS,
  ...G1_QUESTIONS,
  ...G2_QUESTIONS,
];
