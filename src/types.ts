/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type StepPhase = 'START' | 'COMPARE' | 'SWAP' | 'CHECK_SWAP' | 'ADVANCE' | 'DONE';

export interface AlgorithmState {
  array: number[];
  i: number; // pointer for outside limit boundary
  j: number; // pointer for inside iteration cursor
  stepPhase: StepPhase;
  comparing: number[]; // currently focused indices
  swapping: number[];  // actively swapping indices
  sortedIndices: number[]; // fully settled indices (rightmost side)
  explanation: string; // real-time localized narrative
  activeLine: number | null; // index of highlighted code line
  swapCount: number;
  comparisonCount: number;
  isSorted: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSlide {
  id: number;
  title: string;
  subtitle: string;
  contentMarkdown: string;
  badge: string;
}
