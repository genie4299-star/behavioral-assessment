import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-lg text-center">
        <div className="mb-6 flex justify-center gap-3">
          {['추진형', '분석형', '배려형', '표현형'].map((type, i) => {
            const colors = ['bg-red-100 text-red-600', 'bg-blue-100 text-blue-600', 'bg-green-100 text-green-600', 'bg-amber-100 text-amber-600'];
            return (
              <span key={type} className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colors[i]}`}>
                {type}
              </span>
            );
          })}
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">
          행동유형 진단
        </h1>
        <p className="text-gray-500 text-lg mb-2">
          나는 어떤 방식으로 생각하고 행동하는가?
        </p>
        <p className="text-gray-400 text-sm mb-10">
          18개 문항 · 약 5분 소요
        </p>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8 text-left space-y-3">
          {[
            '각 문항을 읽고 나에게 더 가까운 쪽을 선택하세요.',
            '정답은 없습니다. 솔직하게 답할수록 정확한 결과가 나옵니다.',
            '직장이나 일상 전반에서의 평소 모습을 기준으로 선택하세요.',
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <p className="text-sm text-gray-600">{tip}</p>
            </div>
          ))}
        </div>

        <Link
          href="/quiz"
          className="inline-block w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold text-base py-4 rounded-xl transition-colors"
        >
          진단 시작하기
        </Link>
      </div>
    </main>
  );
}
