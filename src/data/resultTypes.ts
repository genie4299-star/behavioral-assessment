export type ResultType = '추진형' | '분석형' | '배려형' | '표현형';

export interface CommTip {
  title: string;
  desc: string;
}

export interface ResultTypeData {
  type: ResultType;
  icon: string;
  mascot: string;
  subtitle: string;
  quote: string;
  keywords: string[];
  summary: string;
  // gradient
  gradientFrom: string;
  gradientTo: string;
  color: string;
  bgColor: string;
  borderColor: string;
  accentColor: string;
  // main content
  essence: string;
  shadow: string;
  leaderStyle: string;
  comms: CommTip[];
  // quick badges
  strengths: string[];
  weaknesses: string[];
}

export const resultTypes: Record<ResultType, ResultTypeData> = {
  분석형: {
    type: '분석형',
    icon: '🔍',
    mascot: '🦉',
    subtitle: '사려 깊고, 논리적인 유형',
    quote: '"모든 결과에는 명확한 원인과 과정이 필요합니다."',
    keywords: ['#신중/치밀', '#체계화', '#문제해결'],
    summary:
      '사실과 데이터에 근거해 신중하게 판단한다. 다른 사람이 놓치는 리스크와 허점을 발견하는 능력이 탁월하다.',
    gradientFrom: 'from-blue-500',
    gradientTo: 'to-indigo-700',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    accentColor: 'bg-blue-500',
    essence:
      '당신은 사려 깊고 논리적인 성향을 지녔습니다. 업무를 진행할 때 정확성과 체계성을 가장 중요하게 생각하며, 감정에 흔들리지 않고 데이터를 기반으로 논리적인 해결책을 찾아내는 문제해결 능력이 뛰어납니다.',
    shadow:
      '높은 기준과 완벽을 추구하다 보니 때로는 완벽주의의 함정에 빠질 수 있습니다. 일에 몰두하거나 확신이 서지 않을 때 타인에게 다소 비판적이거나 무반응인 태도로 비칠 우려가 있습니다.',
    leaderStyle:
      '명확한 기준과 데이터로 조직을 이끄는 <strong>원칙주의자형 리더</strong>입니다. 업무 체계를 신중하게 구조화하여 리스크를 방지하지만, 완벽한 결론이 날 때까지 의사결정을 미루어 속도가 지연되거나, 팀원들에게 피드백이 적은 차가운 리더로 느껴질 수 있습니다.',
    comms: [
      {
        title: '목적과 의제 공유',
        desc: "업무를 지시할 때는 이 일을 '왜' 하는지 명확한 목적을 설명하고, 미팅 전 미리 의제를 알려주어 스스로 생각할 시간을 주어야 합니다.",
      },
      {
        title: '객관적 소통',
        desc: '감정적인 접근보다는 업무 중심적 접근을 선호하며, 객관적인 사실(Fact)을 기반으로 논의할 때 가장 원활하게 소통할 수 있습니다.',
      },
    ],
    strengths: ['신중/치밀', '체계화', '문제해결'],
    weaknesses: ['완벽주의', '비판적인', '무반응'],
  },

  추진형: {
    type: '추진형',
    icon: '🚀',
    mascot: '🦁',
    subtitle: '주도적이고, 진취적인 유형',
    quote: '"목표가 정해졌다면 망설일 필요 없습니다. 일단 실행합시다!"',
    keywords: ['#과업중심', '#속도중시', '#목표지향'],
    summary:
      '목표를 향해 빠르게 행동하며 결단력이 강하다. 복잡한 상황에서도 핵심을 파악하고 즉각 실행으로 옮기는 능력이 탁월하다.',
    gradientFrom: 'from-red-500',
    gradientTo: 'to-rose-700',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    accentColor: 'bg-red-500',
    essence:
      '당신은 눈앞의 목표를 향해 거침없이 나아가는 주도적이고 진취적인 사람입니다. 고민하기보다는 과업과 목표 달성에 집중하며, 빠른 실행 속도를 중시하는 탁월한 추진력을 갖추고 있습니다.',
    shadow:
      '목표 달성에 지나치게 집중하다 보면 마음이 급해져 조급함이 겉으로 드러날 수 있습니다. 또한 일의 효율을 중시하여 직설적으로 말하는 과정에서, 본의 아니게 타인의 감정이나 상황에 무감각해질 수 있습니다.',
    leaderStyle:
      '강력한 실행력으로 성과를 창출하는 <strong>불도저형 리더</strong>입니다. 정체된 프로젝트에 드라이브를 거는 데 능숙하지만, 속도를 너무 강조한 나머지 팀원들을 압박하거나 세심한 감정 관리를 놓칠 위험이 있습니다.',
    comms: [
      {
        title: '핵심 위주의 소통',
        desc: '단도직입적인 접근이 필요하며, 구구절절한 배경 설명보다는 결론부터 말하고 간결하게 업무를 지시해야 동기부여가 됩니다.',
      },
      {
        title: '자율성 보장',
        desc: '일일이 간섭하는 마이크로매니징 대신, 명확한 목표를 설정한 후 과감하게 권한을 부여하여 스스로 지휘하게 하는 것이 효과적입니다.',
      },
    ],
    strengths: ['과업중심', '속도중시', '목표지향'],
    weaknesses: ['조급함', '직설적', '타인에게 무감각'],
  },

  배려형: {
    type: '배려형',
    icon: '🤝',
    mascot: '🐨',
    subtitle: '온화하고, 지원적인 유형',
    quote: '"우리가 함께라면 어떤 일도 따뜻하고 조화롭게 해낼 수 있어요."',
    keywords: ['#협조적/친절', '#포용력/꾸준함', '#선하고 착한 이미지'],
    summary:
      '관계와 조화를 소중히 여기며 타인을 배려한다. 팀의 심리적 안전감을 만들어내는 데 핵심적인 역할을 한다.',
    gradientFrom: 'from-emerald-500',
    gradientTo: 'to-teal-700',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    accentColor: 'bg-emerald-500',
    essence:
      '당신은 타인을 돕고 배려하는 온화하고 지원적인 성향의 소유자입니다. 언제나 친절하고 협조적이며 넓은 포용력과 꾸준함을 지니고 있어, 조직 내에서 선하고 착한 사람으로 깊은 신뢰를 받습니다.',
    shadow:
      '조직의 평화와 조화를 너무 중시한 나머지, 갈등을 회피하려 하고 자기주장을 강하게 내세우지 못하는 경향이 있습니다. 또한, 예측할 수 없는 불확실한 상황을 맞닥뜨리는 것을 기피합니다.',
    leaderStyle:
      '팀원들을 존중하고 성장시키는 <strong>서번트 리더</strong>입니다. 따뜻한 분위기를 만들지만, 필요한 순간에 단호하게 쓴소리를 하거나 타 부서와의 갈등 상황에서 강하게 팀의 입장을 대변하는 데 어려움을 겪을 수 있습니다.',
    comms: [
      {
        title: '안정감 부여',
        desc: '불확실성을 덜어주기 위해 자세한 업무 프로세스를 제시해 주어야 하며, 일방적인 지시보다는 질문을 통해 묻고 참여시키며 선택의 폭을 제공하는 것이 좋습니다.',
      },
      {
        title: '인정과 지지',
        desc: '주변 상황을 많이 의식하는 편이므로, 튀지 않게 묵묵히 해낸 이들의 기여도를 명확히 인정하고 진심 어린 지지를 보내주어야 합니다.',
      },
    ],
    strengths: ['협조적/친절', '포용력/꾸준함', '선하고 착한 이미지'],
    weaknesses: ['갈등 회피', '자기주장 약함', '불확실한 상황 기피'],
  },

  표현형: {
    type: '표현형',
    icon: '💡',
    mascot: '🦊',
    subtitle: '붙임성이 좋고, 낙관적인 유형',
    quote: '"새롭고 재미있는 아이디어가 넘쳐요! 일단 다 같이 해볼까요?"',
    keywords: ['#긍정에너지', '#설득력/아이디어', '#변화추구'],
    summary:
      '긍정적인 에너지와 뛰어난 설득력으로 주변 사람들과 잘 어울린다. 비전을 제시하고 사람들을 동참시키는 데 타고난 능력이 있다.',
    gradientFrom: 'from-amber-400',
    gradientTo: 'to-orange-600',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    accentColor: 'bg-amber-500',
    essence:
      '당신은 어디서나 분위기를 밝게 만드는 붙임성이 좋고 낙관적인 사람입니다. 특유의 긍정 에너지로 주변에 활력을 주며, 뛰어난 설득력과 창의적인 아이디어로 늘 새로운 변화를 추구합니다.',
    shadow:
      '자유로운 영혼인 당신은 때때로 충동적인 결정을 내리거나, 일을 시작한 후 쉽게 싫증을 내기도 합니다. 또한 기분에 따른 감정 기복이 존재하여 일의 일관성을 유지하는 데 어려움을 겪을 수 있습니다.',
    leaderStyle:
      '팀의 비전을 제시하고 열정을 이끌어내는 <strong>비전 제시형 리더</strong>입니다. 아이디어가 넘치고 유연한 조직 문화를 만들지만, 꼼꼼한 실행 계획이나 마무리가 부족하여 팀원들에게 실무적인 혼란을 줄 수 있습니다.',
    comms: [
      {
        title: '존중과 자극',
        desc: '이들이 지닌 특유의 긍정적인 영향력(Effect)을 아낌없이 인정해 주고, 틈틈이 새로운 아이디어를 물어보며 흥미를 자극해야 합니다.',
      },
      {
        title: '실행 서포트',
        desc: '아이디어가 흐지부지되지 않도록 구체적인 실행 계획을 세우는 것을 도와주고, 명확한 마감일과 세부 과정을 정기적으로 체크해 주어야 합니다.',
      },
    ],
    strengths: ['긍정에너지', '설득력/아이디어', '변화추구'],
    weaknesses: ['충동적', '쉽게 싫증', '감정기복'],
  },
};
