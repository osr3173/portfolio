import React, { useEffect, useState } from "react";
import Figure from "./Figures";
import {
  Experience,
  experiences,
  pastProjects,
  profile,
  profileGroups,
  strengths,
  timeline,
} from "../data/content";

const nav = [
  { id: "experience", label: "경험" },
  { id: "projects", label: "이전 프로젝트" },
  { id: "history", label: "이력" },
  { id: "profile", label: "프로필" },
];

const SectionHead: React.FC<{ label: string; title: string }> = ({ label, title }) => (
  <div className="mb-10">
    <p className="text-sm font-semibold tracking-wide text-[#1E40AF] mb-2">{label}</p>
    <h2 className="text-2xl md:text-3xl font-bold text-slate-900">{title}</h2>
  </div>
);

const Header: React.FC = () => (
  <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
    <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
      <a href="#top" className="font-bold text-slate-900">
        {profile.name}
      </a>
      <nav className="hidden sm:flex gap-6 text-sm text-slate-600">
        {nav.map((n) => (
          <a key={n.id} href={`#${n.id}`} className="hover:text-[#1E40AF]">
            {n.label}
          </a>
        ))}
      </nav>
      <div className="flex gap-4 text-sm">
        <a href={`mailto:${profile.email}`} className="text-slate-600 hover:text-[#1E40AF]">
          Email
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-slate-600 hover:text-[#1E40AF]">
          GitHub
        </a>
      </div>
    </div>
  </header>
);

const Hero: React.FC = () => (
  <section id="top" className="bg-[#E6F0FA]">
    <div className="max-w-5xl mx-auto px-5 py-20 md:py-28">
      <p className="text-sm font-semibold text-[#1E40AF] mb-4">{profile.label}</p>
      <h1 className="text-3xl md:text-5xl font-bold leading-tight text-slate-900 whitespace-pre-line mb-10">
        {profile.headline}
      </h1>
      <dl className="space-y-2 mb-10">
        {profile.facts.map((f) => (
          <div key={f.k} className="flex gap-4 text-slate-700">
            <dt className="w-12 shrink-0 text-slate-500">{f.k}</dt>
            <dd>{f.v}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap gap-3">
        <a href="#experience" className="px-5 py-2.5 rounded-full bg-[#1E40AF] text-white text-sm font-semibold hover:bg-[#1E3A8A]">
          경험 보기
        </a>
        <a href="#history" className="px-5 py-2.5 rounded-full border border-[#1E40AF] text-[#1E40AF] text-sm font-semibold hover:bg-white">
          이력 보기
        </a>
      </div>
    </div>
  </section>
);

const Strengths: React.FC = () => (
  <section className="max-w-5xl mx-auto px-5 py-20">
    <SectionHead label="WHAT I DID" title="이런 일을 해 왔습니다" />
    <div className="grid md:grid-cols-3 gap-5">
      {strengths.map((s, i) => (
        <div key={s.title} className="rounded-xl border border-slate-200 p-6">
          <p className="text-[#1E40AF] font-bold mb-3">{i + 1}</p>
          <h3 className="font-semibold text-slate-900 mb-2">{s.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
        </div>
      ))}
    </div>
  </section>
);

const ExperienceCard: React.FC<{ e: Experience; onOpen: () => void }> = ({ e, onOpen }) => (
  <button
    onClick={onOpen}
    className="text-left rounded-xl border border-slate-200 bg-white p-6 hover:border-[#1E40AF] hover:shadow-md transition flex flex-col"
  >
    <p className="text-xs font-semibold text-[#1E40AF] mb-3">EXPERIENCE {e.no}</p>
    <p className="text-xs text-slate-500 mb-1">
      {e.org} · {e.period}
    </p>
    <h3 className="text-lg font-bold text-slate-900 mb-3">{e.title}</h3>
    <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-grow">{e.summary}</p>
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-2xl font-bold text-slate-900">{e.metric.value}</p>
        <p className="text-xs text-slate-500">{e.metric.label}</p>
      </div>
      <span className="text-sm text-[#1E40AF] font-semibold shrink-0">자세히 보기 →</span>
    </div>
    <div className="flex flex-wrap gap-1.5 mt-5">
      {e.tags.map((t) => (
        <span key={t} className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-600">
          {t}
        </span>
      ))}
    </div>
  </button>
);

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="py-5 border-t border-slate-200 grid md:grid-cols-[140px_1fr] gap-2 md:gap-6">
    <h4 className="text-sm font-semibold text-[#1E40AF]">{title}</h4>
    <div className="text-sm text-slate-700 leading-relaxed">{children}</div>
  </div>
);

const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="list-disc ml-4 space-y-1">
    {items.map((it) => (
      <li key={it}>{it}</li>
    ))}
  </ul>
);

const ExperienceModal: React.FC<{ e: Experience; onClose: () => void }> = ({ e, onClose }) => {
  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => ev.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex justify-center items-start overflow-y-auto p-4 md:p-10" onClick={onClose}>
      <div className="bg-white rounded-xl w-full max-w-3xl p-6 md:p-10 relative" onClick={(ev) => ev.stopPropagation()}>
        <button onClick={onClose} aria-label="닫기" className="absolute top-4 right-5 text-3xl text-slate-400 hover:text-slate-800">
          &times;
        </button>
        <p className="text-xs font-semibold text-[#1E40AF] mb-2">EXPERIENCE {e.no}</p>
        <p className="text-sm text-slate-500 mb-1">
          {e.org} · {e.program} · {e.period}
        </p>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">{e.title}</h3>
        <p className="text-slate-600 mb-6">{e.summary}</p>

        <figure className="rounded-lg bg-slate-50 p-4 mb-2">
          <Figure kind={e.figure} />
          <figcaption className="text-xs text-slate-500 mt-2">{e.figureCaption}</figcaption>
        </figure>

        <Block title="문제">
          {e.problem.map((p) => (
            <p key={p} className="mb-1">
              {p}
            </p>
          ))}
        </Block>
        <Block title="내 범위">
          <List items={e.scope.did} />
          <p className="text-slate-500 mt-3 mb-1">내 범위가 아닌 것</p>
          <List items={e.scope.notMine} />
        </Block>
        <Block title="방법">
          <ol className="list-decimal ml-4 space-y-1.5">
            {e.method.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
        </Block>
        <Block title="숫자">
          <List items={e.numbers} />
        </Block>
        {e.aiAndMe && (
          <Block title="AI와 나의 역할">
            <p className="text-slate-500 mb-1">AI</p>
            <List items={e.aiAndMe.ai} />
            <p className="text-slate-500 mt-3 mb-1">나</p>
            <List items={e.aiAndMe.me} />
          </Block>
        )}
        <Block title="공개 범위">{e.disclosure}</Block>
        <Block title="사용 기술">{e.stack.join(" · ")}</Block>
      </div>
    </div>
  );
};

const ExperienceSection: React.FC = () => {
  const [open, setOpen] = useState<Experience | null>(null);
  return (
    <section id="experience" className="bg-slate-50 scroll-mt-14">
      <div className="max-w-5xl mx-auto px-5 py-20">
        <SectionHead label="EXPERIENCE" title="인턴 경험" />
        <p className="text-sm text-slate-500 -mt-6 mb-8">
          경험마다 문제, 내 범위, 방법, 숫자, AI와 나의 역할, 공개 범위를 같은 순서로 정리했습니다.
        </p>
        <div className="grid md:grid-cols-2 gap-5">
          {experiences.map((e) => (
            <ExperienceCard key={e.id} e={e} onOpen={() => setOpen(e)} />
          ))}
        </div>
      </div>
      {open && <ExperienceModal e={open} onClose={() => setOpen(null)} />}
    </section>
  );
};

const PastProjects: React.FC = () => (
  <section id="projects" className="max-w-5xl mx-auto px-5 py-20 scroll-mt-14">
    <SectionHead label="PROJECTS" title="이전 프로젝트" />
    <div className="space-y-4">
      {pastProjects.map((p) => (
        <div key={p.title} className="rounded-xl border border-slate-200 p-6 md:flex md:gap-8">
          <div className="md:w-48 shrink-0 text-xs text-slate-500 mb-2 md:mb-0">
            {p.period && <p>{p.period}</p>}
            {p.where && <p>{p.where}</p>}
          </div>
          <div className="flex-grow">
            <h3 className="font-semibold text-slate-900 mb-1">{p.title}</h3>
            <p className="text-sm text-slate-600 mb-2">{p.body}</p>
            <p className="text-xs text-slate-500 mb-3">{p.stack}</p>
            <div className="flex gap-3">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-[#1E40AF] font-semibold hover:underline">
                  {l.label} →
                </a>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const History: React.FC = () => (
  <section id="history" className="bg-slate-50 scroll-mt-14">
    <div className="max-w-5xl mx-auto px-5 py-20">
      <SectionHead label="HISTORY" title="그동안 해 온 일" />
      <ol className="border-l-2 border-slate-200 ml-2">
        {timeline.map((t) => (
          <li key={t.period + t.title} className="relative pl-6 pb-8 last:pb-0">
            <span
              className={`absolute -left-[7px] top-1.5 w-3 h-3 rounded-full ${
                t.role.startsWith("인턴") ? "bg-[#1E40AF]" : "bg-slate-300"
              }`}
            />
            <p className="text-xs text-slate-500 mb-1">
              {t.period} · {t.org} · {t.role}
            </p>
            <h3 className="font-semibold text-slate-900">{t.title}</h3>
            <p className="text-sm text-slate-600">{t.line}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const ProfileSection: React.FC = () => (
  <section id="profile" className="max-w-5xl mx-auto px-5 py-20 scroll-mt-14">
    <SectionHead label="PROFILE" title="프로필" />
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {profileGroups.map((g) => (
        <div key={g.label} className="py-5 grid md:grid-cols-[200px_1fr] gap-2">
          <h3 className="text-sm font-semibold text-[#1E40AF]">{g.label}</h3>
          <div className="flex flex-wrap gap-2">
            {g.items.map((it) =>
              g.label === "써 본 도구" || g.label.startsWith("사용 환경") ? (
                <span key={it} className="text-sm px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                  {it}
                </span>
              ) : (
                <p key={it} className="text-sm text-slate-700 w-full">
                  {it}
                </p>
              )
            )}
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="border-t border-slate-200">
    <div className="max-w-5xl mx-auto px-5 py-10 text-sm text-slate-500 flex flex-wrap gap-x-6 gap-y-2">
      <span className="text-slate-900 font-semibold">{profile.name}</span>
      <a href={`mailto:${profile.email}`} className="hover:text-[#1E40AF]">
        {profile.email}
      </a>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#1E40AF]">
        github.com/osr3173
      </a>
    </div>
  </footer>
);

const App: React.FC = () => (
  <div className="text-slate-800 bg-white">
    <Header />
    <main>
      <Hero />
      <Strengths />
      <ExperienceSection />
      <PastProjects />
      <History />
      <ProfileSection />
    </main>
    <Footer />
  </div>
);

export default App;
