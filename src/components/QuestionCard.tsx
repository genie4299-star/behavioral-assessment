'use client';

import type { Answer } from '@/lib/scoring';

interface QuestionCardProps {
  questionNumber: number;
  textA: string;
  textB: string;
  selected: Answer | undefined;
  onSelect: (answer: Answer) => void;
}

export default function QuestionCard({
  questionNumber,
  textA,
  textB,
  selected,
  onSelect,
}: QuestionCardProps) {
  const baseBtn =
    'w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-150 text-sm leading-relaxed cursor-pointer';
  const unselected = 'border-gray-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 text-gray-700';
  const selectedStyle = 'border-indigo-500 bg-indigo-50 text-indigo-800 font-medium';

  return (
    <div className="w-full">
      <p className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">
        Q. {questionNumber}
      </p>
      <div className="space-y-3">
        <button
          className={`${baseBtn} ${selected === 'A' ? selectedStyle : unselected}`}
          onClick={() => onSelect('A')}
        >
          <span className="inline-block w-6 h-6 rounded-full border-2 border-current text-center leading-5 text-xs mr-3 shrink-0 align-middle">
            ⓐ
          </span>
          {textA}
        </button>
        <button
          className={`${baseBtn} ${selected === 'B' ? selectedStyle : unselected}`}
          onClick={() => onSelect('B')}
        >
          <span className="inline-block w-6 h-6 rounded-full border-2 border-current text-center leading-5 text-xs mr-3 shrink-0 align-middle">
            ⓑ
          </span>
          {textB}
        </button>
      </div>
    </div>
  );
}
