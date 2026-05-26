'use client';

import type { Scores } from '@/lib/scoring';

interface ResultChartProps {
  scores: Scores;
}

const SIZE = 280;
const CENTER = SIZE / 2;
const MAX_SCORE = 9;
const SCALE = (CENTER - 30) / MAX_SCORE;

export default function ResultChart({ scores }: ResultChartProps) {
  const cx = CENTER + (scores.행동지향 - scores.사고지향) * SCALE;
  const cy = CENTER - (scores.목표중심 - scores.관계중심) * SCALE;

  const axisLen = CENTER - 20;

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="overflow-visible">
        {/* 사분면 배경 */}
        {/* 추진형: 우상단 (목표중심+행동지향) */}
        <rect x={CENTER} y={20} width={axisLen} height={axisLen} rx={4} fill="#fee2e2" opacity="0.6" />
        {/* 분석형: 좌상단 (목표중심+사고지향) */}
        <rect x={20} y={20} width={axisLen} height={axisLen} rx={4} fill="#dbeafe" opacity="0.6" />
        {/* 배려형: 좌하단 (관계중심+사고지향) */}
        <rect x={20} y={CENTER} width={axisLen} height={axisLen} rx={4} fill="#d1fae5" opacity="0.6" />
        {/* 표현형: 우하단 (관계중심+행동지향) */}
        <rect x={CENTER} y={CENTER} width={axisLen} height={axisLen} rx={4} fill="#fef3c7" opacity="0.6" />

        {/* 축 */}
        <line x1={20} y1={CENTER} x2={SIZE - 20} y2={CENTER} stroke="#9ca3af" strokeWidth={1.5} />
        <line x1={CENTER} y1={20} x2={CENTER} y2={SIZE - 20} stroke="#9ca3af" strokeWidth={1.5} />

        {/* 유형명 레이블 */}
        <text x={SIZE - 22} y={38} textAnchor="end" fontSize={11} fill="#dc2626" fontWeight="600">추진형</text>
        <text x={22} y={38} textAnchor="start" fontSize={11} fill="#2563eb" fontWeight="600">분석형</text>
        <text x={22} y={SIZE - 22} textAnchor="start" fontSize={11} fill="#16a34a" fontWeight="600">배려형</text>
        <text x={SIZE - 22} y={SIZE - 22} textAnchor="end" fontSize={11} fill="#d97706" fontWeight="600">표현형</text>

        {/* 축 레이블 */}
        <text x={CENTER} y={14} textAnchor="middle" fontSize={10} fill="#6b7280">목표중심</text>
        <text x={CENTER} y={SIZE - 6} textAnchor="middle" fontSize={10} fill="#6b7280">관계중심</text>
        <text x={SIZE - 4} y={CENTER + 4} textAnchor="end" fontSize={10} fill="#6b7280">행동↑</text>
        <text x={4} y={CENTER + 4} textAnchor="start" fontSize={10} fill="#6b7280">↑사고</text>

        {/* 사용자 점수 위치 */}
        <circle cx={cx} cy={cy} r={10} fill="#6366f1" opacity="0.25" />
        <circle cx={cx} cy={cy} r={6} fill="#6366f1" />
        <circle cx={cx} cy={cy} r={3} fill="white" />
      </svg>

      {/* 점수 바 */}
      <div className="w-full max-w-xs space-y-2 mt-1">
        {[
          { label: '관계중심', score: scores.관계중심, color: 'bg-green-400' },
          { label: '목표중심', score: scores.목표중심, color: 'bg-red-400' },
          { label: '행동지향', score: scores.행동지향, color: 'bg-amber-400' },
          { label: '사고지향', score: scores.사고지향, color: 'bg-blue-400' },
        ].map(({ label, score, color }) => (
          <div key={label} className="flex items-center gap-2 text-sm">
            <span className="w-16 text-gray-600 shrink-0 text-right">{label}</span>
            <div className="flex-1 bg-gray-100 rounded-full h-2">
              <div
                className={`${color} h-2 rounded-full transition-all duration-500`}
                style={{ width: `${(score / MAX_SCORE) * 100}%` }}
              />
            </div>
            <span className="w-4 text-gray-700 font-medium">{score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
