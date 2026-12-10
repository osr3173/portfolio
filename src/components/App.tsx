import React, { useEffect, useState } from "react";
import Figure, { OwnerFlow } from "./Figures";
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
    <p className="text-xs font-semibold text-[#1E40AF] mb-3">
      EXPERIENCE {e.no} · {e.field}
    </p>
    <p className="text-xs text-slate-500 mb-1">
      {e.period} · {e.org} · {e.role}
    </p>
    <h3 className="text-lg font-bold text-slate-900 mb-3">{e.title}</h3>
    <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-grow">{e.summary}</p>
    <dl className="border-t border-slate-100 pt-4 space-y-2">
      {e.keywords.map((kw) => (
        <div key={kw.k} className="grid grid-cols-[76px_1fr] gap-2 text-sm">
          <dt className="text-xs text-slate-500 pt-0.5">{kw.k}</dt>
          <dd className="font-semibold text-slate-900">{kw.v}</dd>
        </div>
      ))}
    </dl>
    <p className="text-sm text-[#1E40AF] font-semibold mt-4">자세히 보기 →</p>
    <div className="flex flex-wrap gap-1.5 mt-4">
      {e.tags.map((t) => (
        <span key={t} className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-600">
          {t}
        </span>
      ))}
    </div>
  </button>
);

const DetailSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="pt-8 mt-8 border-t border-slate-200">
    <h4 className="text-base font-bold text-slate-900 mb-4">{title}</h4>
    {children}
  </section>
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

        {/* 머리말 */}
        <p className="text-xs font-semibold text-[#1E40AF] mb-2">EXPERIENCE {e.no}</p>
        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-5">{e.title}</h3>
        <dl className="grid grid-cols-[56px_1fr] gap-y-1 text-sm mb-2">
          <dt className="text-slate-500">기간</dt>
          <dd className="text-slate-800">{e.period}</dd>
          <dt className="text-slate-500">소속</dt>
          <dd className="text-slate-800">{e.org} · 미래내일 일경험 인턴</dd>
          <dt className="text-slate-500">역할</dt>
          <dd className="text-slate-800">{e.role.replace(/^인턴 · /, "")}</dd>
        </dl>

        {/* 개요 */}
        <DetailSection title="개요">
          <div className="text-slate-700 leading-relaxed space-y-1 mb-5">
            {e.overview.map((o) => (
              <p key={o}>{o}</p>
            ))}
          </div>
          <div className="rounded-lg bg-slate-50 p-4">
            <OwnerFlow steps={e.flow} />
          </div>
        </DetailSection>

        {/* 담당 업무 */}
        <DetailSection title="담당 업무">
          <ol className="space-y-4">
            {e.tasks.map((t, i) => (
              <li key={t.title} className="flex gap-4">
                <span className="text-[#1E40AF] font-bold w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-semibold text-slate-900 mb-1">{t.title}</p>
                  <p className="text-sm text-slate-700 leading-relaxed">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="text-sm text-slate-500 mt-5">하지 않은 것: {e.notMine.join(" / ")}</p>
          {e.figure && (
            <figure className="rounded-lg bg-slate-50 p-4 mt-5">
              <Figure kind={e.figure.kind} />
              <figcaption className="text-xs text-slate-500 mt-2">{e.figure.caption}</figcaption>
            </figure>
          )}
        </DetailSection>

        {/* 업무 결과 */}
        <DetailSection title="업무 결과">
          <div className={`grid gap-3 ${e.results.length === 4 ? "grid-cols-2 lg:grid-cols-4" : e.results.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
            {e.results.map((r) => (
              <div key={r.label} className="rounded-lg border border-slate-200 p-4">
                <p className="text-xl font-bold text-slate-900">{r.value}</p>
                <p className="text-xs text-slate-500 mt-1">{r.label}</p>
              </div>
            ))}
          </div>
        </DetailSection>

        {/* 돌아보며 */}
        <DetailSection title="돌아보며">
          <div className="text-slate-700 leading-relaxed space-y-1">
            {e.reflection.map((r) => (
              <p key={r}>{r}</p>
            ))}
          </div>
          {e.aiAndMe && (
            <div className="grid md:grid-cols-2 gap-3 mt-5 text-sm">
              <div className="rounded-lg bg-amber-50 p-4">
                <p className="text-xs font-semibold text-amber-700 mb-1">AI가 한 일</p>
                <p className="text-slate-700">{e.aiAndMe.ai}</p>
              </div>
              <div className="rounded-lg bg-blue-50 p-4">
                <p className="text-xs font-semibold text-[#1E40AF] mb-1">내가 한 일</p>
                <p className="text-slate-700">{e.aiAndMe.me}</p>
              </div>
            </div>
          )}
          <p className="text-xs text-slate-500 mt-5">{e.disclosure}</p>
          <div className="flex flex-wrap gap-1.5 mt-4">
            {e.stack.map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-600">
                {t}
              </span>
            ))}
          </div>
        </DetailSection>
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
          경험마다 개요, 담당 업무, 업무 결과, 돌아보며 순서로 정리했습니다. 단계별로 제가 한 부분과 팀·AI가 한 부분을 나눠 표시했습니다.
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
          {g.kind === "chips" ? (
            <div className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span key={it} className="text-sm px-2.5 py-1 rounded bg-slate-100 text-slate-700">
                  {it}
                </span>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {g.items.map((e) => (
                <div key={e.period + e.name} className="grid grid-cols-[140px_1fr] gap-3 text-sm">
                  <span className="text-slate-500">{e.period}</span>
                  <div>
                    <p className={e.role ? "font-semibold text-slate-900" : "text-slate-700"}>{e.name}</p>
                    {e.role && <p className="text-slate-700">{e.role}</p>}
                    {e.line && <p className="text-slate-500">{e.line}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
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
