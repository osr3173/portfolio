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
      <GapPanel title="1차: 빈칸을 모두 0으로" values={zeroFill} filled={zeroFlags} x0={0} />
      <GapPanel title="2차: 빈칸 위치별 기준" values={ruleFill} filled={ruleFlags} x0={290} />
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
  <svg viewBox="0 0 560 210" className="w-full h-auto" role="img" aria-label="조회 흐름과 3지점 대조">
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

const DashWire: React.FC = () => {
  const kpis = ["창업 기업 수", "전년·전월 대비", "최대 업종", "수도권 비율", "청년 기업 수", "여성 기업 수"];
  return (
    <svg viewBox="0 0 560 230" className="w-full h-auto" role="img" aria-label="브리핑 화면 구조 예시">
      <rect x={0} y={0} width={560} height={230} rx={10} fill="#F8FAFC" stroke="#E2E8F0" />
      <text x={16} y={26} fontSize="13" fill={INK} fontWeight={600}>창업기업동향 브리핑</text>
      <rect x={400} y={10} width={70} height={24} rx={12} fill={BLUE} />
      <text x={435} y={26} fontSize="11" fill="#fff" textAnchor="middle">연도별</text>
      <rect x={476} y={10} width={70} height={24} rx={12} fill="#fff" stroke={BLUE} />
      <text x={511} y={26} fontSize="11" fill={BLUE} textAnchor="middle">월별</text>
      {kpis.map((k, i) => {
        const x = 16 + (i % 3) * 178;
        const y = 46 + Math.floor(i / 3) * 56;
        return (
          <g key={k}>
            <rect x={x} y={y} width={166} height={46} rx={6} fill="#fff" stroke="#E2E8F0" />
            <text x={x + 10} y={y + 18} fontSize="10.5" fill="#64748B">{k}</text>
            <text x={x + 10} y={y + 36} fontSize="14" fill={INK} fontWeight={600}>0,000</text>
          </g>
        );
      })}
      {[38, 52, 30, 61, 45, 70, 56, 64, 48, 74, 66, 80].map((v, i) => (
        <rect key={i} x={24 + i * 44} y={214 - v * 0.7} width={26} height={v * 0.7} rx={3} fill={i === 11 ? BLUE : "#BFDBFE"} />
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
