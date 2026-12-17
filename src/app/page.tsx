import ProjectCarousel from "@/components/ProjectCarousel";
import SkillChip from "@/components/SkillChip";
import ThemeToggle from "@/components/ThemeToggle";
import { careers, education, profile, projects, skills } from "@/data/projects";

// 대표 프로젝트 노출 순서 (상세 페이지 폴더명 기준)
const featuredOrder = ["starbucks", "gongyoung", "kvillage", "blifecare"];
const rank = (p: { demo?: string }) => {
  const i = featuredOrder.findIndex((k) => p.demo?.includes(`/${k}/`));
  return i === -1 ? featuredOrder.length : i;
};
const featured = projects.filter((p) => p.preview && p.demo).sort((a, b) => rank(a) - rank(b));
const others = projects.filter((p) => !(p.preview && p.demo));
const current = careers[0];
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const mainStack = ["Java", "Spring Boot", "React.js", "Vue.js", "Oracle", "AWS", "Docker"];

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function Head({ no, label, title, desc }: { no: string; label: string; title: string; desc?: string }) {
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow">{no} · {label}</div>
        <h2>{title}</h2>
      </div>
      {desc && <p>{desc}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a href="#top" className="logo">
            <i aria-hidden><b /><b /><b /><b /></i>
            limdh.dev
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            <a href="#projects">대표 프로젝트</a>
            <a href="#all">전체 프로젝트</a>
            <a href="#skills">기술</a>
            <a href="#career">경력</a>
          </nav>
          <div className="nav-right">
            <ThemeToggle />
            <a className="btn primary sm" href="#contact">연락하기</a>
          </div>
        </div>
      </header>

      <main id="top">
        <div className="wrap">
          {/* 상단: 간략 정보 */}
          <section className="hero">
            <figure className="hero-art">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/profile/hero.webp`} alt="노트북 앞에서 아이디어를 떠올리는 개발자 일러스트" width={1536} height={1024} />
            </figure>
            <div className="hero-text">
              <span className="badge">{current.period.replace(" ~ 진행중", "")} ~ · {current.company} 재직 중</span>
              <ul className="strengths">
                {profile.strengths.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="actions">
                <a className="btn primary" href="#projects">대표 프로젝트 보기 →</a>
              </div>
            </div>

          </section>

            <aside className="profile-card band" aria-label="프로필 요약">
              <div className="profile-head">
                <div className="avatar" aria-hidden>임</div>
                <div>
                  <b>{profile.name}</b>
                  <span>{profile.role}</span>
                </div>
              </div>
              <dl className="profile-rows">
                <div><dt>현재 소속</dt><dd>{current.company}</dd></div>
                <div><dt>주요 도메인</dt><dd>보험 · 커머스 · 기업 업무 시스템</dd></div>
                <div><dt>주력 스택</dt><dd>{mainStack.join(" · ")}</dd></div>
                <div><dt>학력</dt><dd>{education[0].school} {education[0].status}</dd></div>
              </dl>
              <div className="stats">
                <div><b>{projects.length}</b><span>프로젝트</span></div>
                <div><b>{careers.length}</b><span>경력 회사</span></div>
                <div><b className="g">{featured.length}</b><span>상세 사례</span></div>
              </div>
            </aside>

        </div>

        {/* 대표 프로젝트 */}
        <section id="projects" className="section">
          <div className="wrap">
            <Head
              no="01"
              label="Selected highlights"
              title="대표 프로젝트"
              desc="화면 미리보기는 자동으로 넘어가며, 이미지를 누르면 크게 볼 수 있습니다. 상세 보기에서 담당 업무와 해결한 문제를 확인하세요."
            />
            <div className="features">
              {featured.map((p) => (
                <article key={p.title} className="feature">
                  <ProjectCarousel images={p.preview!} label={p.title} />
                  <div>
                    <div className="feature-top">
                      <span className="tag">{p.company}</span>
                      <span>{p.period}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p className="meta">{p.role}</p>
                    <p className="summary">{p.summary}</p>
                    <ul>
                      {p.highlights.slice(0, 3).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <div className="chips">
                      {p.stack.map((s) => (
                        <SkillChip key={s} name={s} />
                      ))}
                    </div>
                    <div className="foot">
                      <a className="btn sm" href={p.demo}>
                        상세 보기 <Arrow />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 전체 프로젝트 */}
        <section id="all" className="section">
          <div className="wrap">
            <Head no="02" label="Project index" title={`그 밖의 프로젝트 (${others.length})`} desc="보험·공공·커머스 도메인에서 수행한 프로젝트 목록입니다." />
            <div className="repo-grid">
              {others.map((p) => (
                <article key={p.title} className="repo">
                  <div className="repo-top">
                    <span className="tag">{p.company}</span>
                    <span>{p.period}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <div className="chips">
                    {p.stack.slice(0, 6).map((s) => (
                      <SkillChip key={s} name={s} />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="wrap">
            <Head no="03" label="Tech stack" title="사용 기술" />
            <div className="skill-grid">
              {Object.entries(skills).map(([group, items]) => (
                <div key={group} className="skill">
                  <h3>{group}</h3>
                  <div className="chips">
                    {items.map((s) => (
                      <SkillChip key={s} name={s} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="career" className="section">
          <div className="wrap">
            <Head no="04" label="Experience" title="경력" />
            <ol className="timeline">
              {careers.map((c, i) => (
                <li key={c.company + c.period} className={`tl-item${i === 0 ? " now" : ""}`}>
                  <time>{c.period}</time>
                  <div>
                    <b>{c.company}</b> <span>· {c.role}</span>
                    <p>{c.work}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap">
            <div className="contact-box">
              <div>
                <div className="eyebrow">05 · Contact</div>
                <dl className="contact-list">
                  <div><dt>E-mail</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
                  <div><dt>Phone</dt><dd><a href={`tel:${profile.phone.replace(/-/g, "")}`}>{profile.phone}</a></dd></div>
                </dl>
              </div>
              <a className="btn primary" href={`mailto:${profile.email}`}>메일 보내기</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap">© {profile.name} · Portfolio</div>
      </footer>
    </>
  );
}
