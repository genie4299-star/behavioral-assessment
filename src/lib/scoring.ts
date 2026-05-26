import type { ResultType } from '@/data/resultTypes';

export type Answer = 'A' | 'B';

export interface Scores {
  관계중심: number;
  목표중심: number;
  행동지향: number;
  사고지향: number;
}

// 홀수 문항: A→관계중심, B→목표중심
const RELATION_QUESTIONS = [1, 3, 5, 7, 9, 11, 13, 15, 17];
// 짝수 문항: A→행동지향, B→사고지향
const ACTION_QUESTIONS = [2, 4, 6, 8, 10, 12, 14, 16, 18];

export function calcScores(answers: Record<number, Answer>): Scores {
  let 관계중심 = 0, 목표중심 = 0, 행동지향 = 0, 사고지향 = 0;

  RELATION_QUESTIONS.forEach((q) => {
    if (answers[q] === 'A') 관계중심++; else 목표중심++;
  });

  ACTION_QUESTIONS.forEach((q) => {
    if (answers[q] === 'A') 행동지향++; else 사고지향++;
  });

  return { 관계중심, 목표중심, 행동지향, 사고지향 };
}

export function determineType(scores: Scores): ResultType {
  const yAxis = scores.목표중심 > scores.관계중심 ? '목표중심' : '관계중심';
  const xAxis = scores.행동지향 > scores.사고지향 ? '행동지향' : '사고지향';

  if (yAxis === '목표중심' && xAxis === '행동지향') return '추진형';
  if (yAxis === '목표중심' && xAxis === '사고지향') return '분석형';
  if (yAxis === '관계중심' && xAxis === '사고지향') return '배려형';
  return '표현형';
}

export function saveAnswers(answers: Record<number, Answer>): void {
  sessionStorage.setItem('ba_answers', JSON.stringify(answers));
}

export function loadAnswers(): Record<number, Answer> | null {
  const raw = sessionStorage.getItem('ba_answers');
  if (!raw) return null;
  return JSON.parse(raw) as Record<number, Answer>;
}

export function clearAnswers(): void {
  sessionStorage.removeItem('ba_answers');
}
