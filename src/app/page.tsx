import ProjectCarousel from "@/components/ProjectCarousel";
import ThemeToggle from "@/components/ThemeToggle";
import { careers, education, profile, projects, skills } from "@/data/projects";

const featured = projects.filter((p) => p.preview && p.demo);
const others = projects.filter((p) => !(p.preview && p.demo));
const current = careers[0];
const mainStack = ["Java", "Spring Boot", "eGovFramework", "MyBatis"];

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
            <div>
              <span className="badge">{current.period.replace(" ~ 진행중", "")} ~ · {current.company} 재직 중</span>
              <h1>
                결제·인증·보장분석 같은
                <br />
                핵심 로직을 설계하고
                <br />
                고도화합니다.
              </h1>
              <p className="lead">{profile.intro.split(". ")[0]}.</p>
              <div className="actions">
                <a className="btn primary" href="#projects">대표 프로젝트 보기 →</a>
                <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub <Arrow />
                </a>
              </div>
            </div>

            <aside className="profile-card" aria-label="프로필 요약">
              <div className="profile-head">
                <div className="avatar" aria-hidden>임</div>
                <div>
                  <b>{profile.name}</b>
                  <span>{profile.role}</span>
                </div>
              </div>
              <dl className="profile-rows">
                <div><dt>현재 소속</dt><dd>{current.company}</dd></div>
                <div><dt>주요 도메인</dt><dd>보험 · 커머스 · 공공</dd></div>
                <div><dt>주력 스택</dt><dd>{mainStack.join(" · ")}</dd></div>
                <div><dt>학력</dt><dd>{education[0].school} {education[0].status}</dd></div>
              </dl>
              <div className="stats">
                <div><b>{projects.length}</b><span>프로젝트</span></div>
                <div><b>{careers.length}</b><span>경력 회사</span></div>
                <div><b className="g">{featured.length}</b><span>상세 사례</span></div>
              </div>
            </aside>
          </section>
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
                      <span className="tag">{p.company.toUpperCase()}</span>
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
                        <span className="chip" key={s}>{s}</span>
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
                    <span className="tag">{p.company.toUpperCase()}</span>
                    <span>{p.period}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <div className="chips">
                    {p.stack.slice(0, 6).map((s) => (
                      <span className="chip" key={s}>{s}</span>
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
                      <span className="chip" key={s}>{s}</span>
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
                <h2>함께 일할 기회를 기다립니다</h2>
                <p>{profile.email}</p>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a className="btn primary" href={`mailto:${profile.email}`}>메일 보내기</a>
                <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub <Arrow />
                </a>
              </div>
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
