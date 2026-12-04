import React from "react";
import { FigureKind, Owner } from "../data/content";

// 모든 값은 설명용 가짜 값이다. 회사 데이터가 아니다.

const BLUE = "#1E40AF";
const AMBER = "#D97706";
const GRAY = "#94A3B8";
const INK = "#334155";

const years = [1, 2, 3, 4, 5, 6, 7];

const GapPanel: React.FC<{
  title: string;
  values: (number | null)[];
  filled: boolean[];
  x0: number;
}> = ({ title, values, filled, x0 }) => {
  const w = 260;
  const h = 150;
  const px = (i: number) => x0 + 30 + (i * (w - 50)) / 6;
  const py = (v: number) => 40 + h - 20 - (v / 7) * (h - 40);
  const pts = values
    .map((v, i) => (v === null ? null : `${px(i)},${py(v)}`))
    .filter(Boolean) as string[];
  return (
    <g>
      <text x={x0 + 10} y={22} fontSize="13" fill={INK} fontWeight={600}>
        {title}
      </text>
      <line x1={x0 + 20} y1={py(0)} x2={x0 + w} y2={py(0)} stroke={GRAY} />
      {years.map((y, i) => (
        <text key={y} x={px(i)} y={py(0) + 16} fontSize="10" fill={GRAY} textAnchor="middle">
          {y}년차
        </text>
      ))}
      <polyline points={pts.join(" ")} fill="none" stroke={BLUE} strokeWidth={2} />
      {values.map((v, i) =>
        v === null ? (
          <text key={i} x={px(i)} y={py(0) - 6} fontSize="10" fill={GRAY} textAnchor="middle">
            공란
          </text>
        ) : (
          <circle
            key={i}
            cx={px(i)}
            cy={py(v)}
            r={4.5}
            fill={filled[i] ? "#fff" : BLUE}
            stroke={filled[i] ? AMBER : BLUE}
            strokeWidth={2}
          />
        )
      )}
    </g>
  );
};

const GapFill: React.FC = () => {
  // 실제 기록: 2, 3, 5년차만 있음 (가짜 값)
  const zeroFill = [0, 3, 4, 0, 6, 0, 0];
  const zeroFlags = [true, false, false, true, false, true, true];
  const ruleFill = [0, 3, 4, 5, 6, null, null];
  const ruleFlags = [true, false, false, true, false, false, false];
  return (
    <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="0 채움과 위치별 기준 비교 예시">
      <GapPanel title="1차: 결측을 모두 0으로" values={zeroFill} filled={zeroFlags} x0={0} />
      <GapPanel title="2차: 결측 위치별 기준" values={ruleFill} filled={ruleFlags} x0={290} />
      <circle cx={20} cy={205} r={4.5} fill={BLUE} />
      <text x={30} y={209} fontSize="11" fill={INK}>실제 기록</text>
      <circle cx={100} cy={205} r={4.5} fill="#fff" stroke={AMBER} strokeWidth={2} />
      <text x={110} y={209} fontSize="11" fill={INK}>채운 값</text>
      <text x={180} y={209} fontSize="11" fill={GRAY}>
        첫 기록 이전 0 · 중간 선형보간 · 마지막 기록 이후 공란
      </text>
    </svg>
  );
};

const Box: React.FC<{ x: number; y: number; w: number; label: string; sub?: string; tone?: "me" | "ai" | "plain" }> = ({
  x,
  y,
  w,
  label,
  sub,
  tone = "plain",
}) => {
  const stroke = tone === "ai" ? AMBER : BLUE;
  const fill = tone === "ai" ? "#FFFBEB" : tone === "me" ? "#EFF6FF" : "#F8FAFC";
  return (
    <g>
      <rect x={x} y={y} width={w} height={54} rx={8} fill={fill} stroke={stroke} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + (sub ? 23 : 32)} fontSize="13" fill={INK} textAnchor="middle" fontWeight={600}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + 41} fontSize="10.5" fill="#64748B" textAnchor="middle">
          {sub}
        </text>
      )}
    </g>
  );
};

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; dashed?: boolean }> = ({
  x1,
  y1,
  x2,
  y2,
  dashed,
}) => (
  <line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke={GRAY}
    strokeWidth={1.5}
    strokeDasharray={dashed ? "4 4" : undefined}
    markerEnd="url(#arrow)"
  />
);

const Defs = () => (
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill={GRAY} />
    </marker>
  </defs>
);

const ApiFlow: React.FC = () => (
  <svg viewBox="0 0 560 210" className="w-full h-auto" role="img" aria-label="조회 흐름과 세 지점 대조">
    <Defs />
    <Box x={0} y={20} w={120} label="관리 화면" sub="날짜 선택 · 표" tone="me" />
    <Box x={145} y={20} w={120} label="조회 API" sub="Spring Boot" />
    <Box x={290} y={20} w={120} label="집계 SQL" sub="JOIN · GROUP BY" tone="me" />
    <Box x={435} y={20} w={120} label="호출 로그 DB" />
    <Arrow x1={120} y1={47} x2={143} y2={47} />
    <Arrow x1={265} y1={47} x2={288} y2={47} />
    <Arrow x1={410} y1={47} x2={433} y2={47} />
    <line x1={60} y1={76} x2={60} y2={140} stroke={GRAY} strokeWidth={1.5} strokeDasharray="4 4" />
    <line x1={205} y1={76} x2={205} y2={140} stroke={GRAY} strokeWidth={1.5} strokeDasharray="4 4" />
    <line x1={495} y1={76} x2={495} y2={140} stroke={GRAY} strokeWidth={1.5} strokeDasharray="4 4" />
    <text x={60} y={156} fontSize="11" fill={INK} textAnchor="middle">③ 화면 값</text>
    <text x={205} y={156} fontSize="11" fill={INK} textAnchor="middle">② 서버 로그</text>
    <text x={495} y={156} fontSize="11" fill={INK} textAnchor="middle">① DB 직접 실행</text>
    <line x1={20} y1={172} x2={540} y2={172} stroke={BLUE} strokeWidth={1.5} />
    <rect x={190} y={160} width={180} height={26} rx={13} fill="#fff" stroke={BLUE} />
    <text x={280} y={177} fontSize="12" fill={BLUE} textAnchor="middle" fontWeight={600}>
      세 지점 값 일치 확인
    </text>
  </svg>
);

const Donut: React.FC<{ cx: number; cy: number; part: number }> = ({ cx, cy, part }) => {
  const r = 17;
  const c = 2 * Math.PI * r;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#BFDBFE" strokeWidth={8} />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={BLUE}
        strokeWidth={8}
        strokeDasharray={`${c * part} ${c}`}
        transform={`rotate(-90 ${cx} ${cy})`}
      />
    </g>
  );
};

const Panel: React.FC<{ x: number; y: number; w: number; h: number; title?: string }> = ({ x, y, w, h, title }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={5} fill="#fff" stroke="#E2E8F0" />
    {title && (
      <text x={x + 6} y={y + 12} fontSize="7.5" fill="#64748B">
        {title}
      </text>
    )}
  </g>
);

// 실제 화면 배치를 가짜 값으로 다시 그린 그림. 수치·로고는 넣지 않는다.
const DashWire: React.FC = () => {
  const kpis = ["창업 기업 수", "청년 기업 수", "여성 기업 수", "수도권 기업 수"];
  const menu = ["브리핑", "성별", "연령", "지역"];
  const years = [44, 50, 56, 52, 64, 58, 54, 50, 47];
  const donuts = ["기업형태 비율", "대표자 성별", "대표자 연령", "수도권 비율"];
  return (
    <svg viewBox="0 0 560 340" className="w-full h-auto" role="img" aria-label="브리핑 대시보드 화면 구성 (가짜 값)">
      <rect x={0} y={0} width={560} height={340} rx={8} fill="#F8FAFC" stroke="#E2E8F0" />
      {/* 왼쪽 메뉴 */}
      <rect x={0} y={0} width={78} height={340} rx={8} fill="#1E293B" />
      <rect x={10} y={12} width={30} height={12} rx={3} fill="#475569" />
      {menu.map((m, i) => (
        <g key={m}>
          {i === 0 && <rect x={6} y={50} width={66} height={18} rx={4} fill={BLUE} />}
          <text x={22} y={63 + i * 24} fontSize="9" fill="#fff">
            {m}
          </text>
        </g>
      ))}
      <rect x={8} y={272} width={62} height={16} rx={4} fill="none" stroke="#64748B" />
      <text x={39} y={283} fontSize="7" fill="#CBD5E1" textAnchor="middle">묶음 업종 포함</text>
      <rect x={8} y={292} width={62} height={16} rx={4} fill={BLUE} />
      <text x={39} y={303} fontSize="7" fill="#fff" textAnchor="middle">묶음 업종 제외</text>
      <text x={39} y={326} fontSize="7" fill="#94A3B8" textAnchor="middle">ⓘ 도움말</text>

      {/* 머리말과 필터 */}
      <text x={90} y={24} fontSize="12" fill={INK} fontWeight={700}>창업기업동향</text>
      {["연도", "업종 대분류", "업종 중분류"].map((f, i) => (
        <g key={f}>
          <text x={300 + i * 78} y={11} fontSize="6.5" fill="#64748B">{f}</text>
          <rect x={300 + i * 78} y={14} width={70} height={13} rx={2} fill="#fff" stroke="#CBD5E1" />
          <text x={304 + i * 78} y={24} fontSize="7" fill="#94A3B8">(전체) ▾</text>
        </g>
      ))}
      <circle cx={542} cy={20} r={6} fill="none" stroke="#64748B" strokeWidth={1.5} />

      {/* KPI 카드 */}
      {kpis.map((k, i) => (
        <g key={k}>
          <rect x={88 + i * 90} y={36} width={84} height={38} rx={5} fill={BLUE} />
          <text x={94 + i * 90} y={49} fontSize="7.5" fill="#DBEAFE">{k}</text>
          <text x={130 + i * 90} y={66} fontSize="12" fill="#fff" fontWeight={700} textAnchor="middle">0,000</text>
        </g>
      ))}
      <rect x={448} y={36} width={104} height={38} rx={5} fill={BLUE} />
      <text x={454} y={49} fontSize="7.5" fill="#DBEAFE">업종 Top</text>
      <text x={500} y={66} fontSize="11" fill="#fff" fontWeight={700} textAnchor="middle">○○업</text>

      {/* 가운데 줄 */}
      <Panel x={88} y={82} w={130} h={118} title="지역별 창업 기업 수" />
      {[46, 34, 16, 14, 13, 11, 10].map((v, i) => (
        <g key={i}>
          <text x={94} y={109 + i * 12} fontSize="6.5" fill="#64748B">지역{i + 1}</text>
          <rect x={114} y={103 + i * 12} width={v * 0.7} height={7} fill={i < 2 ? BLUE : "#BFDBFE"} />
        </g>
      ))}
      <path d="M176 104 q18 -8 24 8 q10 14 4 34 q-4 22 -20 30 q-14 4 -14 -14 q-6 -18 0 -34 q-2 -16 6 -24 z" fill="#BFDBFE" />
      <circle cx={182} cy={122} r={9} fill={BLUE} />

      <Panel x={224} y={82} w={232} h={118} title="연도별 기업 수" />
      {years.map((v, i) => (
        <rect key={i} x={236 + i * 24} y={190 - v} width={16} height={v} fill={BLUE} opacity={i % 3 === 0 ? 0.7 : 1} />
      ))}
      <polyline
        points={years.map((v, i) => `${244 + i * 24},${178 - v * 0.9 + (i % 2) * 6}`).join(" ")}
        fill="none"
        stroke="#0F172A"
        strokeWidth={1.2}
      />

      <Panel x={462} y={82} w={90} h={118} />
      <rect x={468} y={88} width={36} height={13} rx={6.5} fill={BLUE} />
      <text x={486} y={97.5} fontSize="7.5" fill="#fff" textAnchor="middle">연도</text>
      <rect x={510} y={88} width={36} height={13} rx={6.5} fill="#fff" stroke={BLUE} />
      <text x={528} y={97.5} fontSize="7.5" fill={BLUE} textAnchor="middle">월</text>
      {[1, 1, 0, 1, 0, 0, 0].map((up, i) => (
        <g key={i}>
          <text x={470} y={116 + i * 12} fontSize="7" fill="#64748B">20XX</text>
          <text x={544} y={116 + i * 12} fontSize="7" fill={up ? BLUE : "#DC2626"} textAnchor="end">
            {up ? "▲" : "▼"} 0.0%
          </text>
        </g>
      ))}

      {/* 아래 줄 */}
      <Panel x={88} y={208} w={150} h={124} title="업종별 기업 수" />
      {[100, 96, 92, 84, 82, 80, 78, 74, 70, 66, 60].map((v, i) => (
        <rect key={i} x={128} y={226 + i * 9} width={v} height={6} fill={i < 2 ? BLUE : "#BFDBFE"} />
      ))}
      {donuts.map((d, i) => (
        <g key={d}>
          <Panel x={244 + i * 78} y={208} w={73} h={124} title={d} />
          <Donut cx={280 + i * 78} cy={282} part={[0.9, 0.54, 0.28, 0.55][i]} />
        </g>
      ))}
    </svg>
  );
};

const Figure: React.FC<{ kind: FigureKind }> = ({ kind }) => {
  switch (kind) {
    case "gapFill":
      return <GapFill />;
    case "apiFlow":
      return <ApiFlow />;
    case "dashWire":
      return <DashWire />;
  }
};

export default Figure;

const ownerStyle: Record<Owner, { fill: string; stroke: string; tag: string; tagColor: string }> = {
  me: { fill: "#EFF6FF", stroke: BLUE, tag: "나", tagColor: BLUE },
  team: { fill: "#F1F5F9", stroke: GRAY, tag: "팀", tagColor: "#64748B" },
  ai: { fill: "#FFFBEB", stroke: AMBER, tag: "AI", tagColor: AMBER },
  given: { fill: "#FFFFFF", stroke: "#CBD5E1", tag: "기존", tagColor: "#94A3B8" },
};

export const OwnerFlow: React.FC<{ steps: { label: string; sub?: string; owner: Owner }[] }> = ({ steps }) => {
  const n = steps.length;
  const gap = 14;
  const w = (560 - gap * (n - 1)) / n;
  const used = Array.from(new Set(steps.map((s) => s.owner)));
  return (
    <svg viewBox="0 0 560 120" className="w-full h-auto" role="img" aria-label="단계별 담당">
      <Defs />
      {steps.map((s, i) => {
        const x = i * (w + gap);
        const st = ownerStyle[s.owner];
        return (
          <g key={s.label}>
            <rect x={x} y={12} width={w} height={64} rx={8} fill={st.fill} stroke={st.stroke} strokeWidth={1.5} />
            <text x={x + 8} y={28} fontSize="10" fill={st.tagColor} fontWeight={700}>
              {st.tag}
            </text>
            <text x={x + w / 2} y={48} fontSize="12" fill={INK} textAnchor="middle" fontWeight={600}>
              {s.label}
            </text>
            {s.sub && (
              <text x={x + w / 2} y={65} fontSize="10" fill="#64748B" textAnchor="middle">
                {s.sub}
              </text>
            )}
            {i < n - 1 && <Arrow x1={x + w + 1} y1={44} x2={x + w + gap - 1} y2={44} />}
          </g>
        );
      })}
      {used.map((o, i) => {
        const st = ownerStyle[o];
        return (
          <g key={o}>
            <rect x={i * 100} y={96} width={14} height={14} rx={3} fill={st.fill} stroke={st.stroke} />
            <text x={i * 100 + 20} y={108} fontSize="11" fill={INK}>
              {o === "me" ? "내가 한 단계" : o === "team" ? "팀" : o === "ai" ? "AI" : "기존"}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
