// [AI초안 2026-12-01] 근거: 포트폴리오_경험정리_2026-11-18, 경험근거_결측처리_2026-11-23,
// 경험근거_ESG보고서시스템_2026-11-11, 이력서_최종본_2026-11-23, 이력서자소서_2026-09.
// 사이트에 올리기 전에 본인이 한 장씩 읽고 본인 말로 고친다.
// 숫자는 근거 문서에서 확인된 것만 쓴다. 2026-11-23에 Claude가 다시 계산한 숫자는 넣지 않는다.

export type FigureKind = "gapFill" | "apiFlow" | "dashWire";
export type Owner = "me" | "team" | "ai" | "given";

export interface Experience {
  id: string;
  no: string;
  period: string;
  org: string;
  role: string; // 카드 윗줄의 내 역할 (짧은 명사형)
  title: string;
  summary: string; // 카드에 보이는 한두 문장
  tags: string[];
  field: string; // 업무 성격 (카드 윗줄)
  keywords: { k: string; v: string }[]; // 업무 성격에 맞춘 키워드 3개
  overview: string[]; // 상세 맨 위 2문장
  flow: { label: string; sub?: string; owner: Owner }[]; // 단계별 담당
  tasks: { title: string; body: string }[];
  notMine: string[];
  figure?: { kind: FigureKind; caption: string };
  results: { value: string; label: string }[];
  reflection: string[]; // [AI초안] 본인 말로 다시 쓸 것
  aiAndMe?: { ai: string; me: string };
  disclosure: string;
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
    body: "중간 공백을 0으로 채우면 고용이 급락한 것처럼 보이는 문제를 보고, 결측 위치별로 처리 기준을 나눠 적용했습니다.",
  },
  {
    title: "집계 쿼리와 화면 값 대조",
    body: "계열사별 API 호출 건수를 집계하는 SQL을 쓰고, DB 실행 결과, 서버 로그, 화면 값 세 곳을 맞춰 봤습니다.",
  },
  {
    title: "AI가 만든 결과물 검증",
    body: "AI 코딩 도구로 만든 보고서 생성 서비스에 테스트 설문 약 20건을 넣어 기업명과 점수가 맞게 나오는지 확인하고, 이전 입력이 남는 문제와 Word 서류 생성 실패를 찾아 AI 코딩 도구에 수정을 요청하고 다시 실행해 확인했습니다.",
  },
];

export const experiences: Experience[] = [
  {
    id: "gap",
    no: "01",
    period: "2025.06",
    org: "코데이터솔루션 R&C팀",
    role: "인턴 · 입력 데이터 준비",
    title: "창업기업 고용 성장 유형 분석",
    summary:
      "창업 후 고용 흐름을 유형별로 나누는 분석에서, 분석 대상 기업을 고르고 결측 처리 기준을 바꿔 군집분석에 넣을 데이터를 준비했습니다.",
    tags: ["데이터 정리", "결측 처리", "Python · pandas"],
    field: "데이터 분석",
    keywords: [
      { k: "데이터", v: "지원 기록 78,329행 → 49,815개 기업" },
      { k: "처리 기준", v: "결측 위치별 0 · 선형보간 · 공란" },
      { k: "산출물", v: "군집분석 입력 27,181개 기업" },
    ],
    overview: [
      "창업지원에 참여한 기업의 창업 후 1~7년 고용 흐름을 유형별로 나누고, 유형에 맞는 지원 방향을 제안하기 위한 분석입니다.",
      "저는 2009~2023년 지원 기록을 확인해 분석 대상을 고르고, 결측 처리 기준을 정해 군집분석 입력 데이터를 준비했습니다.",
    ],
    flow: [
      { label: "지원 기록", sub: "약 7.8만 건", owner: "given" },
      { label: "대상 선정", sub: "중복 제거 · 2007년 이후", owner: "me" },
      { label: "결측 처리", sub: "위치별 기준", owner: "me" },
      { label: "군집분석", sub: "동기 인턴 · AI 활용", owner: "team" },
      { label: "결과 해석", sub: "유형별 특성", owner: "team" },
    ],
    tasks: [
      {
        title: "기업 단위 정리",
        body: "여러 번 참여한 기업은 사업자번호별 가장 이른 기록만 남겨 78,329행을 49,815개 기업으로 정리했습니다.",
      },
      {
        title: "분석 대상 선정",
        body: "49,815개 기업 중 2007년 이후 창업한 48,933개를 대상으로 잡고, 창업 다음 해부터 7년치 고용 값을 1~7년차 연차 7칸으로 변환했습니다.",
      },
      {
        title: "0으로 채운 결과의 문제 확인",
        body: "남은 결측을 모두 0으로 채우자, 중간에 공백이 있는 기업은 고용이 급락했다가 다시 오르는 모양이 되어 전년 대비 증감률과 군집 결과가 틀어졌습니다.",
      },
      {
        title: "결측 위치별 처리 기준",
        body: "첫 기록 이전은 아직 기록이 없는 구간이라고 가정하고 0으로 두었습니다. 다만 기록만 빠진 기업은 고용이 0에서 생긴 것처럼 보일 수 있다는 한계가 있습니다. 중간 공백은 앞뒤에 값이 있는데 가운데만 0이면 부자연스러워 기록 누락으로 보고 선형보간으로 앞뒤 값을 이었습니다. 마지막 기록 이후는 아직 값이 들어오지 않은 구간이라 비워 두었습니다. 처리 후 값이 2개 이상인 27,181개 기업을 군집분석 입력으로 정리했습니다. 0으로 채운 값도 포함해 센 기준이고, 값이 하나면 흐름을 볼 수 없어 2개 이상으로 잡았습니다.",
      },
    ],
    notMine: ["원본 데이터 수집", "군집 결과 해석 (이 카드에서는 다루지 않음)"],
    figure: {
      kind: "gapFill",
      caption: "한 기업의 고용 기록 예시 (가짜 값). 같은 결측이라도 어떻게 채우느냐에 따라 추세가 달라집니다.",
    },
    results: [
      { value: "49,815개", label: "참여 기록 78,329행을 기업 단위로 정리" },
      { value: "48,933개", label: "2007년 이후 창업 기업" },
      { value: "이전 · 중간 · 이후", label: "결측 위치별로 나눈 처리 기준" },
      { value: "27,181개", label: "군집분석 입력 기업" },
    ],
    reflection: [
      "결측을 어떻게 채우느냐는 작은 선택이 분석 결과를 바꿀 수 있다는 것을 배웠습니다.",
      "지금이라면 처리 기준과 바꾼 이유를 처음부터 문서로 남기고, 처리 전후 결과를 숫자로 비교해 두겠습니다.",
    ],
    aiAndMe: {
      ai: "제가 정한 결측 처리 기준을 코드로 작성, 군집분석(DTW)은 동기 인턴들과 함께 생성형 AI를 활용해 진행",
      me: "분석 대상 선정, 결측 위치별 처리 기준 정하기, 0으로 채운 결과와 비교",
    },
    disclosure: "회사 데이터라 원본과 코드는 공개하지 않습니다. 그림은 처리 규칙을 설명하려고 가짜 값으로 다시 그린 것입니다.",
    stack: ["Python", "pandas", "Jupyter"],
  },
  {
    id: "api",
    no: "02",
    period: "2024.11 ~ 2024.12",
    org: "하나금융TI Open플랫폼셀",
    role: "인턴 · 조회 기능 개발",
    title: "금융 오픈 API 트래픽 모니터링",
    summary:
      "그룹 계열사와 고객사·협력사 사이의 API 호출을 IN·OUT으로 집계하는 조회 표를 만들고, DB·서버 로그·화면 세 지점에서 값을 대조했습니다.",
    tags: ["SQL 집계", "조회 화면", "정합성 검증"],
    field: "개발",
    keywords: [
      { k: "구현 범위", v: "집계 SQL → 조회 표 → 상세 모달" },
      { k: "기능", v: "계열사별 IN · OUT 건수, 최근 7일 날짜 조회" },
      { k: "검증", v: "DB · 서버 로그 · 화면 정합성 확인" },
    ],
    overview: [
      "계열사와 고객사·협력사 간 API 트래픽을 한 화면에서 확인하기 위한 관리자 조회 기능입니다.",
      "내부 정의서를 기준으로 집계 쿼리와 조회 표를 만들고, 화면에 나온 숫자가 실제 로그와 같은지 검증했습니다.",
    ],
    flow: [
      { label: "정의서 · 요구사항", sub: "회사 내부", owner: "given" },
      { label: "집계 SQL", sub: "날짜 · JOIN · GROUP BY", owner: "me" },
      { label: "조회 표 · 모달", sub: "날짜 · IN/OUT 필터", owner: "me" },
      { label: "값 대조", sub: "DB · 로그 · 화면", owner: "me" },
    ],
    tasks: [
      {
        title: "날짜 조건 집계 쿼리",
        body: "선택한 날짜로 호출 로그를 거르고, 회사 정의 테이블과 회사 코드로 JOIN한 뒤 계열사별 IN·OUT 건수를 GROUP BY로 집계했습니다. 로그의 type 컬럼 값이 in과 out이고, 각각 들어온 요청과 나간 응답을 뜻합니다.",
      },
      {
        title: "계열사 × 고객사·협력사 조회 표",
        body: "두 축이 만나는 칸에 IN·OUT 건수를 표시하고, 0건인 칸은 '-'로 처리했습니다. 달력은 정의서 요구사항에 따라 오늘을 기본으로 7일 전까지만 고를 수 있게 제한했습니다.",
      },
      {
        title: "방향별 API 상세 모달",
        body: "숫자를 누르면 상세 창이 뜨고, 창 상단의 전체 · in · out 탭으로 목록을 나눠 볼 수 있게 했습니다. 목록 항목은 관계사명, 시간, 고유코드입니다.",
      },
      {
        title: "데이터 정합성 검증",
        body: "DBeaver에서 MySQL에 직접 실행한 결과, Spring Boot 터미널 로그, Vue 로그 세 곳의 값이 같은지 확인했습니다.",
      },
    ],
    notMine: ["로그인 · 권한 (기존 구조를 그대로 사용)"],
    figure: { kind: "apiFlow", caption: "조회 흐름과 값을 대조한 세 지점 (다시 그린 그림)" },
    results: [
      { value: "IN · OUT 집계", label: "계열사 × 고객사·협력사 호출 건수 조회 표" },
      { value: "날짜별 조회 · 상세", label: "최근 7일 선택, 방향별 API 상세 모달" },
      { value: "정합성 검증", label: "DB · 서버 로그 · 화면 값 대조" },
    ],
    reflection: [
      "DB에서 서버까지는 의도대로 집계됐지만, 그 값을 화면 표로 옮기는 구간이 백엔드 경험이 없던 저에게 가장 어려웠습니다.",
      "책과 검색, 코드 질문용 GPT로 화면에서 DB까지의 요청 흐름을 익히며 기능을 완성했습니다.",
    ],
    aiAndMe: {
      ai: "보안 문제로 사용 범위를 제한해, 코드 작성 중 막힌 문제를 물어보는 용도로만 GPT를 사용",
      me: "집계 SQL과 화면 코드를 직접 작성하고 값 대조",
    },
    disclosure: "회사망에서 작업해 원본 코드와 화면은 없습니다. 흐름만 다시 그렸습니다.",
    stack: ["SQL (MySQL)", "Vue.js", "사용 환경: Java · Spring Boot · MyBatis"],
  },
  {
    id: "esg",
    no: "03",
    period: "2025.07 ~ 2025.09",
    org: "코데이터솔루션 R&C팀",
    role: "인턴(7~8월) · 프리랜서(9월) · 흐름 정의 · 단계별 검증",
    title: "ESG 진단 보고서 자동화",
    summary:
      "AI 코딩 도구로 만든 ESG 보고서 자동 생성 서비스를 단계별로 실행하고, 테스트 설문 약 20건으로 입력값과 점수가 보고서에 맞게 나오는지 검증했습니다.",
    tags: ["AI 결과물 검증", "업무 자동화", "Cursor"],
    field: "개발 · AI 코딩 도구 활용",
    keywords: [
      { k: "구현 범위", v: "설문 → 관리자 → 보고서 생성 흐름" },
      { k: "기능", v: "300~400쪽 진단 보고서 자동 생성 (10~20분)" },
      { k: "검증", v: "테스트 설문 약 20건으로 단계별 대조" },
    ],
    overview: [
      "컨설턴트가 설문 결과를 보고 직접 쓰던 300~400쪽 ESG 진단 보고서를 자동으로 생성하는 서비스입니다.",
      "동기 인턴들과 함께 만들었고, 저는 화면 흐름을 정리하고 단계마다 결과가 맞는지 검증하는 역할을 맡았습니다.",
    ],
    flow: [
      { label: "흐름 · 기능 정리", sub: "Figma", owner: "me" },
      { label: "점수 계산 로직", sub: "ESG 진단", owner: "team" },
      { label: "코드 작성", sub: "Cursor", owner: "ai" },
      { label: "단계별 검증", sub: "약 20건 입력 · 대조", owner: "me" },
      { label: "AI에 수정 요청", sub: "다시 실행해 확인", owner: "me" },
    ],
    tasks: [
      {
        title: "업무 흐름 정리",
        body: "설문 확인부터 보고서 작성까지의 수작업을 설문 → 관리자 → 보고서 생성 흐름으로 바꾸고, Figma로 화면별 기능을 정리했습니다.",
      },
      {
        title: "입력 데이터 규칙",
        body: "필수 항목과 사업자등록번호 형식을 정하고, 미응답 문항이 있으면 다음 섹션으로 넘어가지 못하게 했습니다. 설문, 기업정보 파일, 로고가 모두 있어야 보고서를 생성할 수 있습니다.",
      },
      {
        title: "테스트 설문 검증",
        body: "테스트 설문 약 20건을 넣어 기업명과 설문 기반 점수가 보고서에 그대로 나오는지 단계마다 확인했습니다.",
      },
      {
        title: "문제 발견과 AI 수정 요청",
        body: "다시 들어가면 이전 입력이 남는 문제와, Word 서류 70개 생성이 중간에 실패하는 문제를 찾아 AI 코딩 도구(Cursor)에 수정을 요청했습니다. 실패한 문서를 알 수 있게 하고 대체 처리 방식을 추가한 뒤 다시 실행해 확인했고, 결과는 본부장님과 멘토님께 시연했습니다.",
      },
    ],
    notMine: ["ESG 점수 계산 로직", "서버 구조 설계"],
    results: [
      { value: "약 20건", label: "검증에 쓴 테스트 설문" },
      { value: "10~20분", label: "설문 입력 후 보고서 생성 (분량에 따라)" },
      { value: "300~400쪽 · 70개", label: "보고서 분량과 함께 생성되는 Word 서류" },
    ],
    reflection: [
      "서류 생성이 Windows의 Word 프로그램에 의존해 리눅스 배포에서 막혔고, 인턴 기간에는 외부에 서비스하는 단계까지 가지 못했습니다.",
      "이후 개인 작업(2026.10)에서 AI 코딩 도구로 Word 실행을 없앴습니다.",
    ],
    aiAndMe: {
      ai: "코드 대부분 작성 (화면, 서버 API, 보고서 생성 작업, DB 연동), 기획 단계의 초안 화면",
      me: "화면 흐름 정의, 입력 규칙 정리, 테스트 설문으로 단계별 대조, AI 코딩 도구에 수정 요청 후 다시 실행해 확인",
    },
    disclosure: "저장소는 고객 정보가 있어 비공개입니다. 실제 화면과 보고서 대신 작업 흐름만 다시 그렸습니다.",
    stack: ["Cursor", "GPT", "Figma", "Claude Code (2026.10 개인 작업)", "사용 환경: React · Flask · Celery · Redis · MySQL · python-pptx · Docker"],
  },
  {
    id: "dash",
    no: "04",
    period: "2025.04 ~ 2025.06",
    org: "코데이터솔루션 R&C팀",
    role: "인턴 · 화면 구성 · 브리핑 대시보드 제작",
    title: "창업기업동향 브리핑 대시보드",
    summary:
      "엑셀로 보던 월별 창업 통계를 대시보드로 옮기며, 브리핑 대시보드를 직접 만들고 합계가 중복으로 부풀지 않도록 집계 기준을 적용했습니다.",
    tags: ["집계 기준", "지표 선정", "Tableau · Figma"],
    field: "BI · 대시보드",
    keywords: [
      { k: "데이터", v: "월별 창업 통계 (2016.01 ~ 2025.01)" },
      { k: "지표", v: "기업 수, 전년 · 전월 대비 증감률, 최대 업종" },
      { k: "산출물", v: "연도별 · 월별 브리핑 대시보드" },
    ],
    overview: [
      "2016년부터 월별로 쌓인 창업 통계를 엑셀 대신 한눈에 볼 수 있게 해 달라는 요청으로 만든 대시보드입니다.",
      "동기 인턴들과 구성안을 비교해 화면 구조를 정했고, 저는 브리핑 대시보드를 직접 만들었습니다. 나머지 화면은 Figma로 구성과 KPI를 기획했습니다.",
    ],
    flow: [
      { label: "엑셀 통계", sub: "기존 방식", owner: "given" },
      { label: "데이터 변환", sub: "변환 프로그램", owner: "team" },
      { label: "구성안 비교", sub: "Figma · 동기와 함께", owner: "me" },
      { label: "브리핑 화면", sub: "연도별 · 월별", owner: "me" },
      { label: "성별·연령·지역", sub: "기획만 참여", owner: "team" },
    ],
    tasks: [
      {
        title: "구성안 비교로 구조 정하기",
        body: "동기 인턴들과 Figma를 공유하며 구성안을 여러 개 만들어 비교하고, 브리핑·성별·연령·지역 4종 구조와 화면 레이아웃을 함께 정했습니다.",
      },
      {
        title: "브리핑 KPI 선정",
        body: "창업 기업 수, 청년·여성·수도권 기업 수, 최대 업종을 상단 카드로 두고, 전년·전월 대비 증감률은 연도·월 전환 버튼과 함께 옆에 배치했습니다.",
      },
      {
        title: "브리핑 대시보드 제작",
        body: "연도별·월별 브리핑 화면을 Tableau로 만들었습니다. 연도, 업종 대분류·중분류 필터와 지역·업종·기업형태·성별·연령 차트를 한 화면에 구성하고, 증감률은 직전 값과 비교하는 테이블 계산으로 넣었습니다.",
      },
      {
        title: "중복 집계 방지",
        body: "여러 업종을 다시 묶은 분류를 그대로 더하면 기업 수가 두 번 세어져, 포함·제외를 버튼으로 고르게 하고 제외 화면에서는 이 분류를 빼고 집계했습니다.",
      },
    ],
    notMine: ["성별·연령·지역 대시보드 제작 (Figma 구성과 KPI 기획만 참여)", "엑셀을 대시보드용 데이터로 바꾸는 변환 프로그램"],
    figure: { kind: "dashWire", caption: "브리핑 대시보드 화면 구성. 실제 배치를 가짜 값으로 다시 그렸습니다." },
    results: [
      { value: "4개 화면", label: "브리핑 · 성별 · 연령 · 지역 구조" },
      { value: "연도별 · 월별", label: "직접 만든 브리핑 화면" },
      { value: "16개", label: "최종 대시보드 수 (팀 전체)" },
    ],
    reflection: [
      "많은 결과를 한 화면에 보여 주는 것보다, 보는 사람이 무엇을 먼저 확인하고 어떻게 비교할지 정하는 게 더 중요하다는 것을 배웠습니다.",
      "지금이라면 지표마다 기준을 화면에 적고, 원본과 대조하는 확인 목록을 먼저 만들겠습니다.",
    ],
    // aiAndMe: AI 사용 여부 [미확인] → 본인 확인 후 채움
    disclosure: "실제 수치와 화면은 공개하지 않습니다. 그림은 가짜 값으로 다시 그린 화면 구조입니다.",
    stack: ["Tableau", "Figma"],
  },
];

export const pastProjects = [
  {
    period: "",
    where: "Kaggle",
    title: "대출 승인 예측",
    body: "소득, 근속 연수, 주택 소유 여부 등으로 대출 상태(loan_status)를 분류. 기한 내 최고 점수(AUC) 0.85958. 이후 내부 검증(0.945)과 점수 차이를 추적해 학습·평가·제출 데이터의 전처리 불일치와 확률 대신 0/1을 제출한 문제를 찾아 고쳤고, 기한 뒤 제출로 0.948 확인",
    stack: "Python · scikit-learn · XGBoost",
    links: [
      {
        label: "노트북",
        href: "https://www.kaggle.com/code/osr3173/loan-approval-prediction/notebook",
      },
    ],
  },
];

export const timeline = [
  {
    period: "2025.09",
    org: "코데이터솔루션",
    role: "프리랜서",
    title: "ESG 진단 보고서 자동화 마무리",
    line: "인턴 때 맡은 ESG 보고서 자동 생성 서비스의 마무리 작업",
  },
  {
    period: "2025.04 – 08",
    org: "코데이터솔루션 R&C팀",
    role: "인턴 (미래내일 일경험)",
    title: "창업지원 데이터 분석과 ESG 보고서 자동화",
    line: "고용 시계열 결측 처리 기준 설정, 창업기업동향 브리핑 대시보드 제작, ESG 보고서 서비스 테스트 설문 약 20건 검증",
  },
  {
    period: "2024.11 – 12",
    org: "하나금융TI Open플랫폼셀",
    role: "인턴 (미래내일 일경험)",
    title: "금융 오픈 API 트래픽 모니터링",
    line: "계열사별 IN·OUT 호출 건수 집계 SQL, 날짜 조회 표와 API 상세 모달, DB·서버 로그·화면 값 대조",
  },
  {
    period: "2023.06",
    org: "(주)SYP",
    role: "경진대회",
    title: "2023 특허 빅데이터 캡스톤 디자인 경진대회",
    line: "장려상",
  },
  {
    period: "2022.06",
    org: "한국특허전략개발원",
    role: "경진대회",
    title: "2022 중부권 특허 빅데이터 경진대회",
    line: "장려상",
  },
];

export type ProfileEntry = { period: string; name: string; role?: string; line?: string };

export const profileGroups: (
  | { label: string; kind: "entries"; items: ProfileEntry[] }
  | { label: string; kind: "chips"; items: string[] }
)[] = [
  {
    label: "학력",
    kind: "entries",
    items: [
      { period: "2018.03 – 2024.08", name: "청주대학교 데이터사이언스학과 졸업" },
    ],
  },
  {
    label: "교육",
    kind: "entries",
    items: [
      { period: "2026.06 – 08", name: "미래기술학교 제조업 특화 AI 전문가 양성과정" },
      { period: "2026.04 – 05", name: "Salesforce Tableau Bootcamp 입문편 31기" },
      { period: "2024.07 – 08", name: "부스트코스 코칭스터디 Data Science 2024" },
      { period: "2024.04 – 08", name: "코리아IT아카데미 인천점 React · Spring 웹 개발 과정" },
      { period: "2024.01 – 02", name: "부스트코스 Data Science Projects 2024" },
      { period: "2023.04 – 05", name: "CIPC 특허 빅데이터 교육 (2023 상반기)" },
      { period: "2022.03 – 06", name: "CIPC 특허 빅데이터 교육 (2022 상반기)" },
    ],
  },
  {
    label: "경력",
    kind: "entries",
    items: [
      {
        period: "2025.04 – 09",
        name: "코데이터솔루션",
        role: "R&C팀 인턴 (2025.04 – 08), 프리랜서 (2025.09)",
        line: "창업지원 데이터 분석, 대시보드 제작, ESG 보고서 자동화",
      },
      {
        period: "2024.11 – 12",
        name: "하나금융TI",
        role: "Open플랫폼셀 인턴",
        line: "API 호출 집계 SQL과 모니터링 화면",
      },
    ],
  },
  {
    label: "자격",
    kind: "chips",
    items: ["SQLD (2026.03)", "ADsP (2023.11)"],
  },
  {
    label: "기획 · 협업",
    kind: "chips",
    items: ["Figma", "GitHub"],
  },
  {
    label: "개발 · 데이터",
    kind: "chips",
    items: ["Python", "pandas", "SQL · MySQL", "scikit-learn", "Matplotlib", "Tableau", "Vue.js", "Cursor"],
  },
  {
    label: "사용 환경 (함께 일한 환경)",
    kind: "chips",
    items: ["Java · Spring Boot", "MyBatis", "Flask", "Celery · Redis"],
  },
];
