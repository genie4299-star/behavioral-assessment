'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { loadAnswers, calcScores, clearAnswers, determineType } from '@/lib/scoring';
import type { Scores } from '@/lib/scoring';
import { resultTypes } from '@/data/resultTypes';
import type { ResultType } from '@/data/resultTypes';
import ResultChart from '@/components/ResultChart';
import CharacterIllustration from '@/components/CharacterIllustration';

export default function ResultPage() {
  const router = useRouter();
  const [data, setData] = useState<{ type: ResultType; scores: Scores } | null>(null);

  useEffect(() => {
    const answers = loadAnswers();
    if (!answers || Object.keys(answers).length < 18) {
      router.replace('/');
      return;
    }
    const scores = calcScores(answers);
    const type = determineType(scores);
    setData({ type, scores });
  }, [router]);

  function handleRetry() {
    clearAnswers();
    router.push('/');
  }

  if (!data) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </main>
    );
  }

  const t = resultTypes[data.type];

  return (
    <main className="min-h-screen bg-gray-50">

      {/* ── Hero ── */}
      <div className={`bg-gradient-to-br ${t.gradientFrom} ${t.gradientTo} px-4 pt-12 pb-16 text-white text-center relative overflow-hidden`}>
        {/* 배경 장식 원 */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/10 translate-y-1/3 -translate-x-1/3" />

        <p className="text-white/70 text-xs font-semibold uppercase tracking-widest mb-4 relative">
          나의 행동유형 진단 결과
        </p>

        {/* 캐릭터 */}
        <div className="relative mx-auto mb-4 mascot-bounce">
          <div className="w-36 h-44 mx-auto drop-shadow-xl">
            <CharacterIllustration type={data.type} className="w-full h-full" />
          </div>
        </div>

        {/* 유형명 */}
        <div className="relative flex items-center justify-center gap-2 mb-1">
          <span className="text-2xl">{t.icon}</span>
          <h1 className="text-4xl font-black tracking-tight">{t.type}</h1>
        </div>
        <p className="text-white/80 font-medium text-base mb-5">{t.subtitle}</p>

        {/* 명언 */}
        <blockquote className="relative mx-auto max-w-sm text-sm text-white/90 italic leading-relaxed bg-white/15 rounded-2xl px-5 py-3 mb-5">
          {t.quote}
        </blockquote>

        {/* 키워드 뱃지 */}
        <div className="relative flex flex-wrap justify-center gap-2">
          {t.keywords.map((kw) => (
            <span key={kw} className="bg-white/20 border border-white/30 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
              {kw}
            </span>
          ))}
        </div>
      </div>

      {/* ── 컨텐츠 ── */}
      <div className="max-w-lg mx-auto px-4 -mt-5 space-y-4 pb-10">

        {/* 점수 차트 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-bold text-gray-700 mb-4">📊 점수 분포</h2>
          <ResultChart scores={data.scores} />
        </div>

        {/* 본성 및 강점 */}
        <SectionCard
          emoji="✨"
          title="나의 본성 및 강점"
          accent={t.accentColor}
          text={t.essence}
        />

        {/* 주의해야 할 그늘 */}
        <SectionCard
          emoji="🌑"
          title="주의해야 할 그늘"
          accent="bg-gray-500"
          text={t.shadow}
        />

        {/* 강점 / 그늘 뱃지 */}
        <div className="grid grid-cols-2 gap-3">
          <div className={`${t.bgColor} border ${t.borderColor} rounded-2xl p-4`}>
            <p className="text-xs font-bold text-emerald-600 mb-2">💪 강점</p>
            <ul className="space-y-1">
              {t.strengths.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />{s}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4">
            <p className="text-xs font-bold text-rose-500 mb-2">⚠️ 그늘</p>
            <ul className="space-y-1">
              {t.weaknesses.map((w) => (
                <li key={w} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-300 shrink-0" />{w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 리더십 스타일 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">👑</span>
            <h2 className="text-sm font-bold text-gray-700">내가 조직장(리더)일 때</h2>
          </div>
          <p
            className="text-sm text-gray-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: t.leaderStyle }}
          />
        </div>

        {/* 소통 팁 */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">💡</span>
            <h2 className="text-sm font-bold text-gray-700">
              이러한 유형의 조직원과 소통할 때는?
            </h2>
          </div>
          <p className="text-xs text-gray-400 mb-4">
            이 유형의 역량을 120% 이끌어내기 위해서는 다음과 같은 접근이 필요합니다.
          </p>
          <div className="space-y-3">
            {t.comms.map((c, i) => (
              <div key={i} className={`${t.bgColor} border ${t.borderColor} rounded-xl p-4`}>
                <div className="flex items-start gap-2">
                  <span className={`w-5 h-5 rounded-full ${t.accentColor} text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5`}>
                    {i + 1}
                  </span>
                  <div>
                    <p className={`text-sm font-semibold ${t.color} mb-1`}>{c.title}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{c.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 다시 하기 */}
        <button
          onClick={handleRetry}
          className="w-full bg-gray-900 hover:bg-gray-700 active:bg-gray-800 text-white font-semibold py-4 rounded-xl transition-colors text-sm"
        >
          🔄 다시 진단하기
        </button>
      </div>
    </main>
  );
}

function SectionCard({
  emoji,
  title,
  accent,
  text,
}: {
  emoji: string;
  title: string;
  accent: string;
  text: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{emoji}</span>
        <h2 className="text-sm font-bold text-gray-700">{title}</h2>
      </div>
      <div className={`w-8 h-1 ${accent} rounded-full mb-3`} />
      <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
    </div>
  );
}
