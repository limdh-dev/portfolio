import { profile, projects } from "@/data/projects";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-20 flex flex-col gap-20">
      <section>
        <p className="text-sm text-zinc-500">{profile.role}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">{profile.name}</h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{profile.intro}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {profile.skills.map((s) => (
            <li key={s} className="rounded-full border border-zinc-300 px-3 py-1 text-sm dark:border-zinc-700">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section id="projects">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <article key={p.title} className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{p.description}</p>
              <p className="mt-3 text-xs text-zinc-500">{p.stack.join(" · ")}</p>
              <div className="mt-4 flex gap-4 text-sm">
                {p.github && <a className="underline" href={p.github}>GitHub</a>}
                {p.demo && <a className="underline" href={p.demo}>Demo</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2 className="text-2xl font-semibold">Contact</h2>
        <p className="mt-4 flex gap-6 text-sm">
          <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="underline" href={profile.github}>GitHub</a>
        </p>
      </section>
    </main>
  );
}
