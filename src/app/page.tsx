import BackToTop from "@/components/BackToTop";
import CopyButton from "@/components/CopyButton";
import NavAutoHide from "@/components/NavAutoHide";
import NavLinks from "@/components/NavLinks";
import ProjectCarousel from "@/components/ProjectCarousel";
import SkillChip from "@/components/SkillChip";
import ThemeToggle from "@/components/ThemeToggle";
import { careers, education, profile, projects, skills } from "@/data/projects";

// 대표 프로젝트 노출 순서 (상세 페이지 폴더명 기준)
const featuredOrder = ["starbucks", "gongyoung", "kvillage", "blifecare", "landing", "nhfire"];
const rank = (p: { demo?: string }) => {
  const i = featuredOrder.findIndex((k) => p.demo?.includes(`/${k}/`));
  return i === -1 ? featuredOrder.length : i;
};
const featured = projects.filter((p) => p.preview && p.demo).sort((a, b) => rank(a) - rank(b));
const others = projects.filter((p) => !(p.preview && p.demo));
const current = careers[0];
// 가장 오래된 경력의 시작 연월부터 빌드 시점까지의 햇수 (내림)
const careerYears = (() => {
  const [y, m] = careers[careers.length - 1].period.split(" ~ ")[0].split(".").map(Number);
  const now = new Date();
  return Math.floor((now.getFullYear() * 12 + now.getMonth() + 1 - (y * 12 + m)) / 12);
})();
const PREVIEW_COUNT = 4;
// 기술 카드: 앞뒤 절반씩 두 열로 쌓아, 옆 카드 높이에 맞춰 늘어나며 아래가 비는 일이 없게 함 (모바일에서는 원래 순서대로 한 열)
const skillGroups = Object.keys(skills);
const half = Math.ceil(skillGroups.length / 2);
const skillColumns = [skillGroups.slice(0, half), skillGroups.slice(half)];
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// 주력 기술(기술 섹션에서 강조)
const coreSkills = new Set([
  "Java", "Spring Boot", "React.js", "Vue.js", "Oracle", "AWS", "Docker",
  "MyBatis", "Thymeleaf", "JavaScript", "jQuery", "JSP", "Git", "SVN", "IntelliJ", "Claude Code",
]);
// 진행 중인 기간은 "현재"로 통일해 표기
const fmtPeriod = (s: string) => s.replace("진행중", "현재");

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

function RepoCard({ p }: { p: (typeof projects)[number] }) {
  return (
    <article className="repo">
      <div className="repo-top">
        <span className="tag">{p.company}</span>
        <span>{fmtPeriod(p.period)}</span>
      </div>
      <h3>{p.title}</h3>
      <div className="client">고객사 · {p.client}</div>
      <p>{p.summary}</p>
      <div className="chips">
        {p.stack.slice(0, 6).map((s) => (
          <SkillChip key={s} name={s} />
        ))}
      </div>
    </article>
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
          <NavLinks />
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
              <div className="hero-id"><h1>{profile.name}</h1><span>{profile.role}</span></div>
              <span className="badge">{current.period.replace(" ~ 진행중", "")} ~ 현재 · {current.company} 재직 중</span>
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
              <dl className="profile-rows">
                <div><dt>주요 도메인</dt><dd>보험 · 커머스 · 기업 업무 시스템</dd></div>
                <div><dt>학력</dt><dd>{education[0].school} {education[0].status}</dd></div>
              </dl>
              <div className="stats">
                <div><b>{projects.length}</b><span>프로젝트</span></div>
                <div><b>{careerYears}년+</b><span>총 경력</span></div>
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
            />
            <div className="features">
              {featured.map((p, fi) => (
                <article key={p.title} className="feature">
                  <ProjectCarousel images={p.preview!} label={p.title} priority={fi === 0} />
                  <div className="feature-body">
                    <div className="feature-top">
                      <span className="tag">{p.company}</span>
                      <span>{fmtPeriod(p.period)}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <div className="client">고객사 · {p.client}</div>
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
            <Head no="02" label="Project index" title={`그 밖의 프로젝트 (${others.length})`} />
            <div className="repo-grid">
              {others.slice(0, PREVIEW_COUNT).map((p) => (
                <RepoCard key={p.title} p={p} />
              ))}
            </div>
            {others.length > PREVIEW_COUNT && (
              <details className="more">
                <summary className="btn">
                  <span className="when-closed">나머지 {others.length - PREVIEW_COUNT}개 프로젝트 전체 보기 ↓</span>
                  <span className="when-open">접기 ↑</span>
                </summary>
                <div className="repo-grid">
                  {others.slice(PREVIEW_COUNT).map((p) => (
                    <RepoCard key={p.title} p={p} />
                  ))}
                </div>
              </details>
            )}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="wrap">
            <Head no="03" label="Tech stack" title="사용 기술" />
            <div className="skill-grid">
              {skillColumns.map((col, i) => (
                <div key={i} className="skill-col">
                  {col.map((group) => (
                    <div key={group} className="skill">
                      <h3>{group}</h3>
                      <div className="chips">
                        {skills[group].map((s) => (
                          <SkillChip key={s} name={s} core={coreSkills.has(s)} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="wrap">
            <Head no="04" label="Contact" title="연락처" />
            <div className="contact-box">
              <div>
                <dl className="contact-list">
                  <div><dt>E-mail</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
                  <div><dt>Phone</dt><dd><a href={`tel:${profile.phone.replace(/-/g, "")}`}>{profile.phone}</a></dd></div>
                </dl>
              </div>
              <div className="contact-actions">
                <CopyButton text={profile.email} label="주소 복사" />
                <a className="btn primary" href={`mailto:${profile.email}`}>메일 보내기</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap footer-row">
          <span>© {profile.name} · Portfolio</span>
          <nav className="footer-links" aria-label="바로가기">
            <a href="#projects">대표 프로젝트</a>
            <a href="#all">그 밖의 프로젝트</a>
            <a href="#skills">기술</a>
            <a href="#contact">연락처</a>
          </nav>
        </div>
      </footer>
      <BackToTop />
      <NavAutoHide />
    </>
  );
}
