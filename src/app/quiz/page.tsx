'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { questions } from '@/data/questions';
import ProgressBar from '@/components/ProgressBar';
import QuestionCard from '@/components/QuestionCard';
import type { Answer } from '@/lib/scoring';
import { saveAnswers } from '@/lib/scoring';

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const [animating, setAnimating] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  function handleSelect(answer: Answer) {
    if (animating) return;

    const newAnswers = { ...answers, [currentQuestion.id]: answer };
    setAnswers(newAnswers);

    if (isLast) {
      saveAnswers(newAnswers);
      router.push('/result');
      return;
    }

    setAnimating(true);
    setTimeout(() => {
      setCurrentIndex((i) => i + 1);
      setAnimating(false);
    }, 180);
  }

  function handleBack() {
    if (currentIndex === 0) {
      router.push('/');
      return;
    }
    setCurrentIndex((i) => i - 1);
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className={`w-full max-w-lg transition-opacity duration-150 ${animating ? 'opacity-0' : 'opacity-100'}`}>
        <div className="mb-6">
          <ProgressBar current={currentIndex + 1} total={questions.length} />
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6 min-h-[200px] flex flex-col justify-center">
          <QuestionCard
            questionNumber={currentQuestion.id}
            textA={currentQuestion.a}
            textB={currentQuestion.b}
            selected={answers[currentQuestion.id]}
            onSelect={handleSelect}
          />
        </div>

        <button
          onClick={handleBack}
          className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {currentIndex === 0 ? '처음으로' : '이전 문항'}
        </button>
      </div>
    </main>
  );
}
