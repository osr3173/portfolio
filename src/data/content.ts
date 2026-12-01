// [AI초안 2026-12-01] 근거: 포트폴리오_경험정리_2026-11-18, 경험근거_결측처리_2026-11-23,
// 경험근거_ESG보고서시스템_2026-11-11, 이력서_최종본_2026-11-23, 이력서자소서_2026-09.
// 사이트에 올리기 전에 본인이 한 장씩 읽고 본인 말로 고친다.
// 숫자는 근거 문서에서 확인된 것만 쓴다. 2026-11-23에 Claude가 다시 계산한 숫자는 넣지 않는다.

export type FigureKind = "gapFill" | "apiFlow" | "aiFlow" | "dashWire";

export interface Experience {
  id: string;
  no: string;
  org: string;
  program: string;
  period: string;
  title: string;
  summary: string;
  tags: string[];
  metric: { value: string; label: string };
  problem: string[];
  scope: { did: string[]; notMine: string[] };
  method: string[];
  numbers: string[];
  aiAndMe?: { ai: string[]; me: string[] };
  disclosure: string;
  figure: FigureKind;
  figureCaption: string;
  stack: string[];
}

export const profile = {
  name: "오승록",
  label: "데이터 운영 · 품질",
  // 본인이 다시 쓸 문장
  headline: "데이터를 정리하는 기준을 세우고,\n결과가 맞는지 직접 확인해 온 신입입니다.",
  facts: [
    { k: "인턴", v: "코데이터솔루션 R&C팀 (2025), 하나금융TI Open플랫폼셀 (2024)" },
    { k: "전공", v: "청주대학교 데이터사이언스학과" },
    { k: "자격", v: "SQLD (2026.03), ADsP (2023.11)" },
  ],
  email: "osr3173@gmail.com",
  github: "https://github.com/osr3173",
};

export const strengths = [
  {
    title: "데이터를 정리하는 기준 세우기",
    body: "빈칸을 어떻게 채우느냐에 따라 결과가 달라지는 것을 보고, 빈칸 위치별로 처리 기준을 나눠 적용했습니다.",
  },
  {
    title: "집계 쿼리와 화면 값 대조",
    body: "계열사별 API 호출 건수를 집계하는 SQL을 쓰고, DB에서 직접 실행한 결과와 화면 값을 맞춰 봤습니다.",
  },
  {
    title: "AI가 만든 결과물 검증",
    body: "AI 코딩 도구가 짠 보고서 생성 서비스를 페이지별로 실행해 보고, 표가 비어 나오는 문제를 찾아 수정을 요청했습니다.",
  },
];

export const experiences: Experience[] = [
  {
    id: "gap",
    no: "01",
    org: "코데이터솔루션 R&C팀",
    program: "미래내일 일경험 인턴",
    period: "2025.06",
    title: "창업지원 참여 기업 고용 시계열 결측 처리",
    summary:
      "빈칸을 모두 0으로 채우던 처리를 빈칸 위치별 기준으로 바꿔, 군집분석에 넣을 기업별 고용 데이터를 준비했습니다.",
    tags: ["데이터 정리", "결측 처리", "Python · pandas"],
    metric: { value: "27,181개", label: "군집분석 입력으로 정리한 기업" },
    problem: [
      "창업지원 참여 기업의 창업 후 1~7년차 고용 기록에는 빈칸이 많았습니다.",
      "처음에는 남은 빈칸을 모두 0으로 채웠습니다. 그러자 기록이 끝난 기업은 고용이 0이 되어 폐업한 것처럼 보였고, 중간에 빈칸이 있는 기업은 급락했다가 다시 오르는 모양이 됐습니다.",
      "그 결과 전년 대비 증감률과 군집 결과가 틀어지는 것을 확인했습니다.",
    ],
    scope: {
      did: [
        "참여 기록 중복 제거",
        "빈칸 처리 기준을 정해 적용하고 0 채움과 비교",
        "군집분석에 넣을 입력 데이터 준비",
      ],
      notMine: ["군집 모델 설계와 결과 해석", "원본 데이터 수집"],
    },
    method: [
      "사업자번호마다 처음 참여한 기록만 남겨 중복을 없앴습니다.",
      "1차: 남은 빈칸을 모두 0으로 채웠습니다.",
      "2차: 빈칸 위치에 따라 기준을 나눴습니다. 첫 기록 이전은 0, 중간 빈칸은 앞뒤 값을 잇는 선형보간, 마지막 기록 이후는 비워 뒀습니다.",
      "처리 후 1~7년차 값이 2개 이상인 기업만 군집분석 입력으로 남겼습니다.",
    ],
    numbers: [
      "참여 기록 78,329행 → 사업자번호 기준 49,815개 기업",
      "군집분석 입력 27,181개 기업 (창업 후 1~7년차 고용)",
    ],
    aiAndMe: {
      ai: ["결측 처리 방법을 찾을 때 참고 자료와 함께 생성형 AI를 참고"],
      me: ["처리 기준 결정", "노트북에서 직접 적용하고 0 채움 결과와 비교"],
    },
    disclosure:
      "회사 데이터라 원본과 코드는 공개하지 않습니다. 아래 그림은 처리 규칙을 설명하려고 가짜 값으로 다시 그린 것입니다.",
    figure: "gapFill",
    figureCaption: "한 기업의 고용 기록 예시 (가짜 값). 같은 빈칸이라도 0으로 채우면 폐업이나 급락처럼 보입니다.",
    stack: ["Python", "pandas", "Jupyter"],
  },
  {
    id: "api",
    no: "02",
    org: "하나금융TI Open플랫폼셀",
    program: "미래내일 일경험 인턴",
    period: "2024.11 ~ 2024.12",
    title: "금융 오픈 API 플랫폼 계열사별 호출 모니터링",
    summary:
      "API 호출 로그를 계열사별로 집계하는 SQL과 조회 화면을 만들고, DB에서 직접 낸 결과와 화면 값을 맞춰 봤습니다.",
    tags: ["SQL 집계", "값 대조", "MySQL"],
    metric: { value: "IN / OUT", label: "상태값으로 나눠 계열사별 집계" },
    problem: [
      "트래픽을 관리하려면 계열사별 API 호출 현황을 한 화면에서 볼 수 있어야 했습니다.",
      "회사 내부에 기능 정의서와 요구사항이 있었고, 그에 맞춰 조회 기능을 만들었습니다.",
    ],
    scope: {
      did: ["집계 SQL 작성", "관리 화면 조회 기능", "DB 결과와 화면 값 대조"],
      notMine: ["로그인·권한 기능 (기존 코드를 가져와 연결만 함)"],
    },
    method: [
      "호출 로그의 상태값으로 IN과 OUT을 나누고, 계열사별 건수를 세는 SQL을 썼습니다. 쿼리는 기존 코드 방식대로 MyBatis XML에 작성했습니다.",
      "관리 화면은 기본으로 당일을 보여 주고, 달력으로 최근 7일 중 하루를 고를 수 있게 했습니다. 건수를 누르면 해당 API 목록이 뜨고, 다시 누르면 상세가 보입니다.",
      "권한 확인을 잠시 끄고 조회 기능부터 만든 뒤, 기존 권한 코드를 연결했습니다.",
      "같은 쿼리를 DB에서 직접 실행한 결과와 화면에 나온 값을 비교해 확인했습니다.",
    ],
    numbers: ["회사망 안에서 한 작업이라 남아 있는 수치 기록은 없습니다."],
    aiAndMe: {
      ai: ["회사망이라 AI 도구를 쓰기 어려웠습니다."],
      me: ["책과 검색으로 요청이 화면에서 DB까지 가는 흐름을 익히고 직접 작성"],
    },
    disclosure: "회사망에서 작업해 원본 코드와 화면은 없습니다. 흐름만 다시 그렸습니다.",
    figure: "apiFlow",
    figureCaption: "조회 흐름과 값을 대조한 지점 (다시 그린 그림)",
    stack: ["MySQL", "MyBatis XML", "Vue.js"],
  },
  {
    id: "esg",
    no: "03",
    org: "코데이터솔루션 R&C팀",
    program: "미래내일 일경험 인턴",
    period: "2025.07 ~ 2025.08",
    title: "ESG 진단 보고서 자동 생성 서비스 검증",
    summary:
      "AI 코딩 도구로 만든 보고서 생성 서비스를 페이지별로 실행해 입력과 결과를 대조하고, 표가 비어 나오는 문제를 찾아 수정을 요청했습니다.",
    tags: ["AI 결과물 검증", "업무 자동화", "Cursor"],
    metric: { value: "10~20분", label: "설문 입력 후 보고서 생성 (분량에 따라)" },
    problem: [
      "기업별 ESG 진단 보고서는 300~400쪽 분량이고, 컨설턴트가 직접 작성했습니다.",
      "기존에는 설문 응답만 볼 수 있고 고칠 수 없는 페이지만 있었습니다.",
    ],
    scope: {
      did: [
        "화면 흐름과 필요한 기능 정리",
        "페이지별 실행과 입력·출력 대조",
        "문제 발견과 수정 요청",
        "설문 입력 규칙 구성",
      ],
      notMine: ["ESG 점수 산정 로직", "서버 구조 설계"],
    },
    method: [
      "AI로 만든 초안 화면을 캡처해 Figma에서 메인 → 설문 / 관리자 흐름과 필요한 기능을 정리했습니다.",
      "Cursor가 작성한 코드를 페이지별로 실행해, 넣은 값이 결과에 제대로 나오는지 확인하고 수정을 요청하는 과정을 반복했습니다.",
      "보고서의 기업정보·담당자 표 일부 칸이 비거나 자리표시 글자가 그대로 남는 문제를 찾았습니다. 기업정보 파일 값이 있으면 그대로 두고, 빈 칸만 설문에 입력된 기업 정보로 채우도록 수정을 요청했습니다.",
      "설문 화면: 필수 항목을 안 채우면 다음으로 못 가게 하고, 사업자등록번호에 하이픈이 자동으로 들어가게 하고, 답하지 않은 문항을 모달로 알려 주고 그 문항으로 이동하게 했습니다.",
    ],
    numbers: [
      "보고서 분량 300~400쪽",
      "설문 입력 후 분량에 따라 10~20분 안팎으로 보고서 생성",
      "이전 수작업에 걸린 시간은 확인하지 못해 비교하지 않았습니다.",
    ],
    aiAndMe: {
      ai: ["코드 대부분 작성 (화면, 서버 API, 보고서 생성 작업, DB 연동)", "기획 단계의 초안 화면"],
      me: ["화면 흐름 정의", "페이지별 실행과 대조", "문제 발견과 수정 요청", "수정 후 다시 확인"],
    },
    disclosure:
      "저장소는 고객 정보가 있어 비공개입니다. 실제 화면과 보고서 대신 작업 흐름만 다시 그렸습니다.",
    figure: "aiFlow",
    figureCaption: "AI가 맡은 단계와 내가 맡은 단계 (다시 그린 그림)",
    stack: ["Cursor", "GPT", "Figma", "사용 환경: React · Flask · Celery · Redis · MySQL"],
  },
  {
    id: "dash",
    no: "04",
    org: "코데이터솔루션 R&C팀",
    program: "미래내일 일경험 인턴",
    period: "2025.04 ~ 2025.06",
    title: "월별 창업 통계 브리핑 대시보드",
    summary:
      "구성안을 여러 개 만들어 비교한 뒤 화면 구조를 정하고, 연도별·월별 브리핑 화면을 Tableau로 직접 만들었습니다.",
    tags: ["지표 정의", "Tableau", "Figma"],
    metric: { value: "6개", label: "브리핑 화면 KPI" },
    problem: [
      "월별 창업 통계를 엑셀로 확인하고 있었는데, 사용법을 아는 사람이 적고 한눈에 보기 어려웠습니다.",
      "그래서 대시보드로 볼 수 있게 해 달라는 요청이 있었습니다.",
    ],
    scope: {
      did: ["구성안 작성과 비교", "브리핑 대시보드 연도별·월별 화면 제작", "KPI 선정"],
      notMine: [
        "성별·연령·지역 대시보드 제작 (레이아웃과 KPI 기획만 참여)",
        "엑셀을 대시보드용 데이터로 바꾸는 변환 프로그램",
      ],
    },
    method: [
      "Figma로 구성안을 여러 개 만들어 팀원과 비교했고, 브리핑·성별·연령·지역 4개 화면으로 구조를 정했습니다.",
      "브리핑 화면의 KPI로 창업 기업 수, 전년·전월 대비 증감률, 최대 업종, 수도권 비율, 청년 기업 수, 여성 기업 수를 골랐습니다.",
      "연도별 화면과 월별 화면을 Tableau로 직접 만들었습니다.",
    ],
    numbers: ["화면 구조 4개", "브리핑 KPI 6개"],
    disclosure: "실제 수치와 화면은 공개하지 않습니다. 아래는 가짜 값으로 다시 그린 화면 구조입니다.",
    figure: "dashWire",
    figureCaption: "브리핑 화면 구조 (가짜 값)",
    stack: ["Tableau", "Figma"],
  },
];

export const pastProjects = [
  {
    period: "2024.04 ~ 2024.08",
    where: "코리아IT아카데미 교육 과정",
    title: "밀키트 판매 매장 검색 사이트",
    body: "매장 검색, 위치와 재고 확인, 리뷰 작성, 관리자 매장 관리 기능이 있는 웹사이트",
    stack: "React · Spring Boot · MySQL · Azure",
    links: [{ label: "코드", href: "https://github.com/osr3173/Bechef_Front" }],
  },
  {
    period: "",
    where: "Kaggle",
    title: "대출 승인 예측",
    body: "소득, 근속 연수, 주택 소유 여부 등으로 대출 승인 여부를 분류. 불균형 데이터에 SMOTE를 쓰고 여러 모델을 비교해 XGBoost 사용, 점수 0.85611",
    stack: "Python · scikit-learn · XGBoost",
    links: [
      {
        label: "노트북",
        href: "https://www.kaggle.com/code/osr3173/loan-approval-prediction/notebook",
      },
    ],
  },
  {
    period: "",
    where: "",
    title: "외국인 여행 트렌드 분석",
    body: "외국인의 국내 여행·관광 데이터를 분석하고 가설을 세워 검증",
    stack: "Python · pandas · Seaborn · Canva",
    links: [
      {
        label: "발표 자료",
        href: "https://www.canva.com/design/DAGKEdtsnhw/oF3LO9t5pOpl4IGfJ7Uu1A/view",
      },
    ],
  },
];

export const timeline = [
  {
    period: "2026.06 ~ 2026.08",
    org: "미래기술학교",
    role: "교육",
    title: "제조업 특화 AI 전문가 양성과정",
    line: "Python·pandas로 제조 데이터 전처리와 분석, 머신러닝 모델 평가",
  },
  {
    period: "2026.04 ~ 2026.05",
    org: "Salesforce",
    role: "교육",
    title: "Tableau Bootcamp 입문편 31기",
    line: "계산식, 매개변수, 테이블 계산식, LOD를 쓰는 대시보드 제작",
  },
  {
    period: "2025.04 ~ 2025.08",
    org: "코데이터솔루션 R&C팀",
    role: "인턴 (미래내일 일경험)",
    title: "창업지원 데이터 정리, 대시보드 제작, ESG 보고서 서비스 검증",
    line: "경험 01, 03, 04",
  },
  {
    period: "2024.11 ~ 2024.12",
    org: "하나금융TI Open플랫폼셀",
    role: "인턴 (미래내일 일경험)",
    title: "API 호출 집계 SQL과 모니터링 화면",
    line: "경험 02",
  },
  {
    period: "2024.07 ~ 2024.08",
    org: "부스트코스",
    role: "교육",
    title: "코칭스터디 Data Science 2024",
    line: "Python 데이터 분석 학습과 프로젝트",
  },
  {
    period: "2024.04 ~ 2024.08",
    org: "코리아IT아카데미 인천점",
    role: "교육",
    title: "React · Spring 웹 개발 과정",
    line: "웹 개발 팀 프로젝트",
  },
  {
    period: "2024.01 ~ 2024.02",
    org: "부스트코스",
    role: "교육",
    title: "Data Science Project 2024",
    line: "Python 데이터 분석 프로젝트",
  },
  {
    period: "2023.04 ~ 2023.05",
    org: "지식재산교육&상용화센터",
    role: "교육",
    title: "2023 상반기 CIPC 특허 빅데이터 교육",
    line: "특허 검색식 작성과 특허 데이터 분석·시각화",
  },
  {
    period: "2022.03 ~ 2022.06",
    org: "지식재산교육&상용화센터",
    role: "교육",
    title: "2022 상반기 CIPC 특허 빅데이터 교육",
    line: "특허 검색식 작성과 특허 데이터 분석·시각화",
  },
];

export const profileGroups = [
  {
    label: "학력",
    items: ["청주대학교 데이터사이언스학과 (2018.03 ~ 2024.08 졸업)"],
  },
  {
    label: "자격",
    items: ["SQLD (2026.03)", "ADsP (2023.11)"],
  },
  {
    label: "수상",
    items: [
      "2023 특허 빅데이터 캡스톤 디자인 경진대회 장려상 (2023.06)",
      "2022 중부권 특허 빅데이터 경진대회 장려상 (2022.06)",
    ],
  },
  {
    label: "써 본 도구",
    items: ["Python", "pandas", "SQL · MySQL", "scikit-learn", "Matplotlib", "Tableau", "Figma", "GitHub", "React"],
  },
  {
    label: "사용 환경 (함께 일한 환경)",
    items: ["Vue.js", "MyBatis", "Flask", "Celery · Redis", "Cursor"],
  },
];
