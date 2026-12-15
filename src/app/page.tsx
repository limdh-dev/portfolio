import { careers, education, profile, projects, skills } from "@/data/projects";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
        <nav className="mx-auto flex max-w-3xl gap-6 px-6 py-3 text-sm">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#career">Career</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-20 px-6 py-16">
        <section id="about" className="scroll-mt-20">
          <p className="text-sm text-zinc-500">{profile.role}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight">{profile.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{profile.intro}</p>
          <ul className="mt-6 space-y-1 text-sm text-zinc-500">
            {education.map((e) => (
              <li key={e.school}>
                {e.school} · {e.status} · {e.date}
              </li>
            ))}
          </ul>
        </section>

        <Section id="skills" title="Skills">
          <dl className="grid gap-4 sm:grid-cols-2">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <dt className="text-sm font-medium">{group}</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span key={s} className="rounded-full border border-zinc-300 px-3 py-1 text-xs dark:border-zinc-700">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="projects" title="Projects">
          <div className="flex flex-col gap-4">
            {projects.map((p) => (
              <article key={p.title} className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">{p.title}</h3>
                  <span className="text-xs text-zinc-500">{p.period}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  {p.client} · {p.company} · {p.type} · {p.role}
                </p>
                <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">{p.summary}</p>
                {p.highlights.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-zinc-600 dark:text-zinc-400">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                <p className="mt-3 text-xs text-zinc-500">{p.stack.join(" · ")}</p>
                {(p.github || p.demo) && (
                  <div className="mt-3 flex gap-4 text-sm">
                    {p.github && <a className="underline" href={p.github}>GitHub</a>}
                    {p.demo && <a className="underline" href={p.demo}>상세 보기</a>}
                  </div>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="career" title="Career">
          <ol className="flex flex-col gap-3">
            {careers.map((c) => (
              <li key={c.company + c.period} className="grid gap-1 text-sm sm:grid-cols-[10rem_1fr]">
                <span className="text-zinc-500">{c.period}</span>
                <span>
                  <strong className="font-medium">{c.company}</strong> · {c.role}
                  <span className="block text-zinc-600 dark:text-zinc-400">{c.work}</span>
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title="Contact">
          <p className="flex gap-6 text-sm">
            <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="underline" href={profile.github}>GitHub</a>
          </p>
        </Section>
      </main>
    </>
  );
}
