import ProjectCarousel from "@/components/ProjectCarousel";
import { careers, education, profile, projects, skills } from "@/data/projects";

const featured = projects.filter((p) => p.preview && p.demo);
const others = projects.filter((p) => !(p.preview && p.demo));

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mono text-2xl font-bold sm:text-3xl">
      <span className="text-[var(--accent)]">~/</span> {children}
    </h2>
  );
}

function StackLine({ items }: { items: string[] }) {
  return (
    <p className="stack-line mono flex flex-wrap text-[13px] leading-7">
      {items.map((s) => (
        <span className="tag" key={s}>
          {s}
        </span>
      ))}
    </p>
  );
}

export default function Home() {
  const mainSkills = Object.values(skills).flat().slice(0, 4);

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg)]/85 backdrop-blur">
        <nav className="mono mx-auto flex max-w-5xl items-center gap-6 px-6 py-3 text-sm">
          <a href="#top" className="whitespace-nowrap font-bold text-[var(--accent)]">
            ~/limdh-dev
          </a>
          <span className="ml-auto flex gap-3 text-[var(--muted)] sm:gap-5">
            <a href="#projects" className="hover:text-[var(--accent)]">projects</a>
            <a href="#skills" className="hidden hover:text-[var(--accent)] sm:inline">skills</a>
            <a href="#career" className="hover:text-[var(--accent)]">career</a>
            <a href="#contact" className="hover:text-[var(--accent)]">contact</a>
          </span>
        </nav>
      </header>

      <main id="top" className="mx-auto flex w-full max-w-5xl flex-col gap-28 px-6 pb-24 pt-16">
        {/* 상단: 간략 정보 */}
        <section className="grid items-center gap-10 md:grid-cols-[1fr_1.1fr]">
          <div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>
            <p className="mono mt-3 text-lg text-[var(--accent)]">{profile.role}</p>
            <p className="mt-6 leading-8 text-[var(--muted)]">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn primary" href="#projects">프로젝트 보기</a>
              <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="btn" href="#contact">Contact</a>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--panel)] shadow-2xl shadow-black/30">
            <div className="flex items-center gap-2 border-b border-[var(--line)] px-4 py-3">
              <i className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <i className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <i className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="mono ml-3 text-xs text-[var(--muted)]">profile.json</span>
            </div>
            <pre className="mono whitespace-pre-wrap break-words p-5 text-[13px] leading-7">
              <span className="text-[var(--muted)]">$ cat profile.json</span>
              {"\n{\n"}
              {"  "}<span className="text-[#9cdcfe]">&quot;name&quot;</span>: <span className="text-[#ce9178]">&quot;{profile.name}&quot;</span>,{"\n"}
              {"  "}<span className="text-[#9cdcfe]">&quot;role&quot;</span>: <span className="text-[#ce9178]">&quot;{profile.role}&quot;</span>,{"\n"}
              {"  "}<span className="text-[#9cdcfe]">&quot;domains&quot;</span>: [<span className="text-[#ce9178]">&quot;보험&quot;</span>, <span className="text-[#ce9178]">&quot;커머스&quot;</span>, <span className="text-[#ce9178]">&quot;공공&quot;</span>],{"\n"}
              {"  "}<span className="text-[#9cdcfe]">&quot;stack&quot;</span>: [{mainSkills.map((s, i) => (
                <span key={s}>
                  {i > 0 && ", "}
                  <span className="text-[#ce9178]">&quot;{s}&quot;</span>
                </span>
              ))}],{"\n"}
              {"  "}<span className="text-[#9cdcfe]">&quot;education&quot;</span>: <span className="text-[#ce9178]">&quot;{education[0].school}&quot;</span>,{"\n"}
              {"  "}<span className="text-[#9cdcfe]">&quot;projects&quot;</span>: <span className="text-[#b5cea8]">{projects.length}</span>
              {"\n}"}
            </pre>
          </div>
        </section>

        {/* 대표 프로젝트 */}
        <section id="projects" className="scroll-mt-20">
          <SectionTitle>Projects.md</SectionTitle>
          <div className="mt-12 flex flex-col gap-20">
            {featured.map((p) => (
              <article key={p.title} className="project-row">
                <div className="carousel-wrap">
                  <ProjectCarousel images={p.preview!} label={p.title} />
                </div>
                <div className="project-body">
                  <h3 className="text-2xl font-bold leading-snug sm:text-[1.7rem]">{p.title}</h3>
                  <p className="mono mt-2 text-xs text-[var(--muted)]">
                    {p.period} · {p.company} · {p.role}
                  </p>
                  <div className="mt-4">
                    <StackLine items={p.stack} />
                  </div>
                  <p className="mt-4 leading-7 text-[var(--muted)]">{p.summary}</p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-6 text-[var(--muted)]">
                    {p.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mono text-[var(--accent)]">›</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <a className="btn" href={p.demo}>상세 보기 →</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 그 외 프로젝트 */}
        <section id="more" className="scroll-mt-20">
          <SectionTitle>More projects</SectionTitle>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {others.map((p) => (
              <article key={p.title} className="rounded-lg border border-[var(--line)] bg-[var(--panel)] p-5">
                <h3 className="font-semibold leading-snug">{p.title}</h3>
                <p className="mono mt-1 text-xs text-[var(--muted)]">
                  {p.period} · {p.company}
                </p>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{p.summary}</p>
                <div className="mt-3">
                  <StackLine items={p.stack.slice(0, 6)} />
                </div>
                {p.github && (
                  <a className="mt-3 inline-block text-sm text-[var(--accent)] underline" href={p.github}>
                    GitHub
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-20">
          <SectionTitle>Skills</SectionTitle>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <dt className="mono text-sm text-[var(--accent)]">{group}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span key={s} className="mono rounded border border-[var(--line)] bg-[var(--panel)] px-2.5 py-1 text-xs">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="career" className="scroll-mt-20">
          <SectionTitle>Career</SectionTitle>
          <ol className="mt-8 flex flex-col border-l border-[var(--line)]">
            {careers.map((c) => (
              <li key={c.company + c.period} className="relative grid gap-1 pb-5 pl-6 text-sm sm:grid-cols-[11rem_1fr]">
                <i className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                <span className="mono text-xs leading-6 text-[var(--muted)]">{c.period}</span>
                <span>
                  <strong className="font-semibold">{c.company}</strong>
                  <span className="text-[var(--muted)]"> · {c.role}</span>
                  <span className="block text-[var(--muted)]">{c.work}</span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="scroll-mt-20">
          <SectionTitle>Contact</SectionTitle>
          <p className="mt-8 flex flex-wrap gap-3">
            <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </p>
        </section>
      </main>
    </>
  );
}
