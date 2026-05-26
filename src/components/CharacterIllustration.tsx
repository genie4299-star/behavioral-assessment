'use client';

import type { ResultType } from '@/data/resultTypes';

const SKIN = '#FFCBA4';
const SKIN_D = '#E8A882';

interface Props {
  type: ResultType;
  className?: string;
}

export default function CharacterIllustration({ type, className = '' }: Props) {
  return (
    <svg
      viewBox="0 0 160 210"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ overflow: 'visible' }}
    >
      {type === '분석형' && <AnalyticsChar />}
      {type === '추진형' && <DriverChar />}
      {type === '배려형' && <CaringChar />}
      {type === '표현형' && <ExpressiveChar />}
    </svg>
  );
}

/* ────────────────────────────────────────────
   분석형 — 안경, 정돈된 헤어, 파란 블레이저, 클립보드
   ──────────────────────────────────────────── */
function AnalyticsChar() {
  const HAIR = '#1a1a2e';
  const CLOTH = '#2563eb';
  const CLOTH_D = '#1d4ed8';

  return (
    <g>
      {/* 발 그림자 */}
      <ellipse cx="80" cy="206" rx="38" ry="5" fill="rgba(0,0,0,0.1)" />

      {/* 다리 */}
      <rect x="53" y="165" width="21" height="32" rx="9" fill={CLOTH_D} />
      <rect x="86" y="165" width="21" height="32" rx="9" fill={CLOTH_D} />

      {/* 신발 */}
      <ellipse cx="63" cy="197" rx="15" ry="7" fill="#111827" />
      <ellipse cx="97" cy="197" rx="15" ry="7" fill="#111827" />

      {/* 몸통 */}
      <rect x="33" y="103" width="94" height="66" rx="20" fill={CLOTH} />

      {/* 셔츠 칼라 */}
      <path d="M65 103 L80 120 L95 103 L88 103 L80 115 L72 103Z" fill="white" opacity="0.9" />

      {/* 왼팔 */}
      <path d="M33 118 Q10 132 15 162" stroke={CLOTH} strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="15" cy="164" r="11" fill={SKIN} />

      {/* 오른팔 + 클립보드 */}
      <path d="M127 118 Q148 132 143 160" stroke={CLOTH} strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="142" cy="162" r="11" fill={SKIN} />
      <rect x="133" y="138" width="30" height="38" rx="4" fill="#d1d5db" />
      <rect x="136" y="141" width="24" height="32" rx="2" fill="white" />
      <rect x="143" y="135" width="10" height="8" rx="3" fill="#6b7280" />
      <line x1="140" y1="148" x2="156" y2="148" stroke="#9ca3af" strokeWidth="1.5" />
      <line x1="140" y1="154" x2="156" y2="154" stroke="#9ca3af" strokeWidth="1.5" />
      <line x1="140" y1="160" x2="152" y2="160" stroke="#9ca3af" strokeWidth="1.5" />
      <line x1="140" y1="165" x2="150" y2="165" stroke="#9ca3af" strokeWidth="1.5" />

      {/* 목 */}
      <rect x="67" y="89" width="26" height="18" rx="5" fill={SKIN} />

      {/* 귀 */}
      <ellipse cx="46" cy="63" rx="7" ry="9" fill={SKIN} />
      <ellipse cx="114" cy="63" rx="7" ry="9" fill={SKIN} />
      <ellipse cx="46" cy="63" rx="4" ry="6" fill={SKIN_D} opacity="0.4" />
      <ellipse cx="114" cy="63" rx="4" ry="6" fill={SKIN_D} opacity="0.4" />

      {/* 머리 */}
      <ellipse cx="80" cy="63" rx="34" ry="36" fill={SKIN} />

      {/* 머리카락 */}
      <path d="M46 56 Q48 25 80 23 Q112 25 114 56 Q108 33 80 31 Q52 33 46 56Z" fill={HAIR} />

      {/* 안경 */}
      <circle cx="67" cy="64" r="11" fill="rgba(219,234,254,0.25)" stroke="#374151" strokeWidth="2.5" />
      <circle cx="93" cy="64" r="11" fill="rgba(219,234,254,0.25)" stroke="#374151" strokeWidth="2.5" />
      <line x1="78" y1="64" x2="82" y2="64" stroke="#374151" strokeWidth="2.5" />
      <line x1="56" y1="61" x2="50" y2="58" stroke="#374151" strokeWidth="2.5" />
      <line x1="104" y1="61" x2="110" y2="58" stroke="#374151" strokeWidth="2.5" />

      {/* 눈 */}
      <circle cx="67" cy="65" r="4" fill={HAIR} />
      <circle cx="93" cy="65" r="4" fill={HAIR} />
      <circle cx="68.5" cy="63.5" r="1.5" fill="white" />
      <circle cx="94.5" cy="63.5" r="1.5" fill="white" />

      {/* 눈썹 */}
      <path d="M58 53 Q67 50 76 53" stroke={HAIR} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M84 53 Q93 50 102 53" stroke={HAIR} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* 코 */}
      <path d="M77 73 Q80 77 83 73" stroke={SKIN_D} strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* 입 — 차분한 미소 */}
      <path d="M71 83 Q80 89 89 83" stroke="#c07a56" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

/* ────────────────────────────────────────────
   추진형 — 짧은 머리, 빨간 수트, 자신감 있는 포즈, 검지 손가락
   ──────────────────────────────────────────── */
function DriverChar() {
  const HAIR = '#1a1a2e';
  const CLOTH = '#dc2626';
  const CLOTH_D = '#991b1b';

  return (
    <g>
      <ellipse cx="80" cy="206" rx="38" ry="5" fill="rgba(0,0,0,0.1)" />

      {/* 다리 */}
      <rect x="53" y="165" width="21" height="32" rx="9" fill={CLOTH_D} />
      <rect x="86" y="165" width="21" height="32" rx="9" fill={CLOTH_D} />

      {/* 신발 */}
      <ellipse cx="63" cy="197" rx="15" ry="7" fill="#111827" />
      <ellipse cx="97" cy="197" rx="15" ry="7" fill="#111827" />

      {/* 몸통 */}
      <rect x="33" y="103" width="94" height="66" rx="20" fill={CLOTH} />

      {/* 넥타이 */}
      <path d="M72 103 L80 117 L88 103 L84 103 L80 111 L76 103Z" fill="white" opacity="0.9" />
      <path d="M79 111 L76 130 L80 136 L84 130 L81 111Z" fill="#b91c1c" />

      {/* 왼팔 — 아래로 */}
      <path d="M33 118 Q10 132 14 160" stroke={CLOTH} strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="14" cy="162" r="11" fill={SKIN} />

      {/* 오른팔 — 앞으로 뻗음 */}
      <path d="M127 112 Q152 105 158 80" stroke={CLOTH} strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="157" cy="78" r="11" fill={SKIN} />
      {/* 검지손가락 */}
      <rect x="153" y="62" width="8" height="18" rx="4" fill={SKIN} />
      <ellipse cx="157" cy="62" rx="4" ry="4" fill={SKIN} />

      {/* 목 */}
      <rect x="67" y="89" width="26" height="18" rx="5" fill={SKIN} />

      {/* 귀 */}
      <ellipse cx="46" cy="63" rx="7" ry="9" fill={SKIN} />
      <ellipse cx="114" cy="63" rx="7" ry="9" fill={SKIN} />
      <ellipse cx="46" cy="63" rx="4" ry="6" fill={SKIN_D} opacity="0.4" />
      <ellipse cx="114" cy="63" rx="4" ry="6" fill={SKIN_D} opacity="0.4" />

      {/* 머리 */}
      <ellipse cx="80" cy="63" rx="34" ry="36" fill={SKIN} />

      {/* 머리카락 — 짧고 단정 */}
      <path d="M46 52 Q50 22 80 20 Q110 22 114 52 Q108 30 80 28 Q52 30 46 52Z" fill={HAIR} />
      <path d="M46 52 Q44 44 48 34 Q55 23 66 21" stroke={HAIR} strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* 눈 — 자신감 넘치는 */}
      <circle cx="67" cy="63" r="5.5" fill={HAIR} />
      <circle cx="93" cy="63" r="5.5" fill={HAIR} />
      <circle cx="68.5" cy="61.5" r="2" fill="white" />
      <circle cx="94.5" cy="61.5" r="2" fill="white" />

      {/* 눈썹 — 강하게 올라감 */}
      <path d="M57 50 Q67 45 77 50" stroke={HAIR} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M83 50 Q93 45 103 50" stroke={HAIR} strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* 코 */}
      <path d="M77 72 Q80 76 83 72" stroke={SKIN_D} strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* 입 — 당찬 미소 */}
      <path d="M67 82 Q80 94 93 82" stroke="#c07a56" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M70 84 Q80 93 90 84 Q80 91 70 84Z" fill="white" opacity="0.55" />
    </g>
  );
}

/* ────────────────────────────────────────────
   배려형 — 웨이브 머리, 초록 스웨터, 양팔 벌림, 따뜻한 미소
   ──────────────────────────────────────────── */
function CaringChar() {
  const HAIR = '#8B4513';
  const CLOTH = '#059669';
  const CLOTH_D = '#065f46';

  return (
    <g>
      <ellipse cx="80" cy="206" rx="38" ry="5" fill="rgba(0,0,0,0.1)" />

      {/* 다리 */}
      <rect x="53" y="165" width="21" height="32" rx="9" fill={CLOTH_D} />
      <rect x="86" y="165" width="21" height="32" rx="9" fill={CLOTH_D} />

      {/* 신발 */}
      <ellipse cx="63" cy="197" rx="15" ry="7" fill="#1f2937" />
      <ellipse cx="97" cy="197" rx="15" ry="7" fill="#1f2937" />

      {/* 몸통 */}
      <rect x="33" y="103" width="94" height="66" rx="20" fill={CLOTH} />
      {/* 스웨터 리브 */}
      <rect x="33" y="158" width="94" height="11" rx="0" fill={CLOTH_D} />
      <rect x="33" y="163" width="94" height="6" rx="8" fill={CLOTH_D} />

      {/* 왼팔 — 양쪽으로 벌림 */}
      <path d="M33 118 Q6 102 8 72" stroke={CLOTH} strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="8" cy="70" r="12" fill={SKIN} />

      {/* 오른팔 */}
      <path d="M127 118 Q154 102 152 72" stroke={CLOTH} strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="152" cy="70" r="12" fill={SKIN} />

      {/* 하트 장식 */}
      <text x="154" y="58" fontSize="15" textAnchor="middle">❤️</text>
      <text x="6"   y="58" fontSize="12" textAnchor="middle">💚</text>

      {/* 목 */}
      <rect x="67" y="89" width="26" height="18" rx="5" fill={SKIN} />

      {/* 귀 */}
      <ellipse cx="46" cy="63" rx="7" ry="9" fill={SKIN} />
      <ellipse cx="114" cy="63" rx="7" ry="9" fill={SKIN} />
      <ellipse cx="46" cy="63" rx="4" ry="6" fill={SKIN_D} opacity="0.4" />
      <ellipse cx="114" cy="63" rx="4" ry="6" fill={SKIN_D} opacity="0.4" />

      {/* 머리 */}
      <ellipse cx="80" cy="63" rx="34" ry="36" fill={SKIN} />

      {/* 머리카락 — 웨이브 */}
      <path d="M46 56 Q48 25 80 23 Q112 25 114 56 Q108 33 80 31 Q52 33 46 56Z" fill={HAIR} />
      <path d="M46 56 Q42 66 44 80" stroke={HAIR} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M114 56 Q118 66 116 80" stroke={HAIR} strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M44 62 Q36 72 38 84" stroke="#7a3b10" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M116 62 Q124 72 122 84" stroke="#7a3b10" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* 눈 — 초승달 (웃는 눈) */}
      <path d="M58 64 Q67 58 76 64" stroke="#1a1a2e" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M84 64 Q93 58 102 64" stroke="#1a1a2e" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* 눈썹 */}
      <path d="M59 54 Q67 51 76 54" stroke={HAIR} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M84 54 Q93 51 101 54" stroke={HAIR} strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* 코 */}
      <path d="M77 73 Q80 77 83 73" stroke={SKIN_D} strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* 입 — 따뜻한 활짝 웃음 */}
      <path d="M66 83 Q80 96 94 83" stroke="#c07a56" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* 볼터치 */}
      <ellipse cx="54" cy="77" rx="8" ry="5" fill="#ffb3c6" opacity="0.55" />
      <ellipse cx="106" cy="77" rx="8" ry="5" fill="#ffb3c6" opacity="0.55" />
    </g>
  );
}

/* ────────────────────────────────────────────
   표현형 — 역동적 헤어, 주황 아웃핏, 한손 들고 빅스마일
   ──────────────────────────────────────────── */
function ExpressiveChar() {
  const HAIR = '#92400e';
  const CLOTH = '#f59e0b';
  const CLOTH_D = '#b45309';

  return (
    <g>
      <ellipse cx="80" cy="206" rx="38" ry="5" fill="rgba(0,0,0,0.1)" />

      {/* 다리 */}
      <rect x="53" y="165" width="21" height="32" rx="9" fill={CLOTH_D} />
      <rect x="86" y="165" width="21" height="32" rx="9" fill={CLOTH_D} />

      {/* 신발 */}
      <ellipse cx="63" cy="197" rx="15" ry="7" fill="#1f2937" />
      <ellipse cx="97" cy="197" rx="15" ry="7" fill="#1f2937" />

      {/* 몸통 */}
      <rect x="33" y="103" width="94" height="66" rx="20" fill={CLOTH} />
      {/* 옷 포인트 */}
      <circle cx="80" cy="136" r="7" fill="#fbbf24" opacity="0.8" />
      <circle cx="80" cy="136" r="3" fill={CLOTH} />

      {/* 왼팔 — 편안하게 내림 */}
      <path d="M33 118 Q12 134 16 162" stroke={CLOTH} strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="16" cy="164" r="11" fill={SKIN} />

      {/* 오른팔 — 위로 번쩍 */}
      <path d="M127 112 Q150 88 142 58" stroke={CLOTH} strokeWidth="20" strokeLinecap="round" fill="none" />
      <circle cx="141" cy="56" r="12" fill={SKIN} />

      {/* 반짝이 */}
      <text x="154" y="46" fontSize="16" textAnchor="middle">✨</text>
      <text x="140" y="28" fontSize="12" textAnchor="middle">⭐</text>
      <text x="164" y="70" fontSize="12" textAnchor="middle">💫</text>

      {/* 목 */}
      <rect x="67" y="89" width="26" height="18" rx="5" fill={SKIN} />

      {/* 귀 */}
      <ellipse cx="46" cy="63" rx="7" ry="9" fill={SKIN} />
      <ellipse cx="114" cy="63" rx="7" ry="9" fill={SKIN} />
      <ellipse cx="46" cy="63" rx="4" ry="6" fill={SKIN_D} opacity="0.4" />
      <ellipse cx="114" cy="63" rx="4" ry="6" fill={SKIN_D} opacity="0.4" />

      {/* 머리 */}
      <ellipse cx="80" cy="63" rx="34" ry="36" fill={SKIN} />

      {/* 머리카락 — 역동적, 흩날리는 */}
      <path d="M46 56 Q48 25 80 23 Q112 25 114 56 Q108 33 80 31 Q52 33 46 56Z" fill={HAIR} />
      <path d="M47 42 Q40 28 44 16" stroke={HAIR} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M63 27 Q60 14 66 8"  stroke={HAIR} strokeWidth="9"  strokeLinecap="round" fill="none" />
      <path d="M80 24 Q82 12 88 8"  stroke={HAIR} strokeWidth="8"  strokeLinecap="round" fill="none" />
      <path d="M96 28 Q104 16 108 13" stroke={HAIR} strokeWidth="7" strokeLinecap="round" fill="none" />

      {/* 눈 — 크고 표현력 있는 */}
      <circle cx="67" cy="63" r="6" fill="#1a1a2e" />
      <circle cx="93" cy="63" r="6" fill="#1a1a2e" />
      <circle cx="69" cy="61" r="2.5" fill="white" />
      <circle cx="95" cy="61" r="2.5" fill="white" />
      <path d="M61 58 Q67 54 73 58" stroke="#1a1a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M87 58 Q93 54 99 58" stroke="#1a1a2e" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* 눈썹 — 올라가 있음 */}
      <path d="M57 50 Q67 44 77 50" stroke={HAIR} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M83 50 Q93 44 103 50" stroke={HAIR} strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* 코 */}
      <path d="M77 72 Q80 76 83 72" stroke={SKIN_D} strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* 입 — 활짝 웃음 */}
      <path d="M62 82 Q80 98 98 82" stroke="#c07a56" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M65 85 Q80 97 95 85 Q80 95 65 85Z" fill="white" opacity="0.65" />

      {/* 볼터치 */}
      <ellipse cx="52" cy="75" rx="9" ry="5.5" fill="#ffb3c6" opacity="0.6" />
      <ellipse cx="108" cy="75" rx="9" ry="5.5" fill="#ffb3c6" opacity="0.6" />
    </g>
  );
}
