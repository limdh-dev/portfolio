// 메인 페이지 대표 프로젝트용 '쇼케이스' 합성 이미지 생성기 (브랜드 색 배경 + 기울어진 iPhone Pro Max 프레임).
// 사용: node scripts/make-showcase.mjs   (playwright 필요: 전역 설치본 사용, sharp는 프로젝트 의존성)
// 결과: public/<프로젝트>/showcase/01~04.webp (1600x1000)
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { tmpdir } from "node:os";
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require(join(process.env.PLAYWRIGHT_PATH ?? "", "playwright"))); }
const sharp = require("sharp");

const ROOT = resolve("public");
// 폰 프레임은 상세 페이지와 같은 공용 프레임(public/shared/device.css, iPhone Pro Max 비율)을 그대로 씁니다.
const DEVICE_CSS = readFileSync(join(ROOT, "shared", "device.css"), "utf8");
// 상태바가 없는 캡처(랜딩·NH농협손해보험)는 상세 페이지처럼 아일랜드 자리에 화면 상단색 상태바를 깝니다.
const STATUSBAR = new Set(["landing", "nhfire"]);
// 가로폭 대비 세로가 짧은 웹뷰 캡처(B-Lifecare)는 폰 비율(약 0.46)로 맞추고, 화면 폭에 맞춰 위에 붙인 뒤 아래는 앱 배경색(어두운 회색)으로 채웁니다.
const PHONE_FIT = new Set();
// 폰 프레임 없이 화면 캡처만 둥근 카드로 보여 주는 프로젝트(B-Lifecare: 웹뷰 캡처라 폰 비율이 맞지 않음)
const CARDS = new Set(["blifecare"]);

// 같은 역할(기능)의 화면끼리 한 장에 묶습니다. [라벨, 화면 목록, 배치]
const projects = {
  kvillage: { ext: "jpg",
    bgs: ["linear-gradient(135deg,#FF8A3D,#E8500A)", "linear-gradient(135deg,#F6F1EA,#E9DCCB)", "linear-gradient(135deg,#FF7A26,#C23F05)", "linear-gradient(135deg,#1B1511,#3A2415)"],
    groups: [["앱 인트로 · 메인 홈", ["07", "01"], "pair"], ["온보딩", ["02", "03", "04"], "fan"], ["설정 · PUSH 알림", ["08", "09", "10"], "trio"], ["생체인증 · 권한 요청", ["11", "12", "14"], "fan"]] },
  gongyoung: { ext: "jpg",
    bgs: ["linear-gradient(135deg,#F0404B,#B71C28)", "linear-gradient(135deg,#FAF7F3,#F0E2D4)", "linear-gradient(135deg,#E5303C,#9E1420)", "linear-gradient(135deg,#2A1B15,#4A2A20)"],
    groups: [["메인 · BEST · 기획전", ["01", "02", "03"], "fan"], ["로그인 · 소셜 로그인", ["04", "05", "06"], "trio"], ["회원가입 · 계정 설정", ["07", "08", "09"], "fan"], ["본인인증", ["10", "11", "12"], "trio"]] },
  starbucks: { ext: "jpg",
    bgs: ["linear-gradient(135deg,#0A8B5F,#0B4D38)", "linear-gradient(135deg,#F3F1EC,#E2DDD0)", "linear-gradient(135deg,#00704A,#06382A)", "linear-gradient(135deg,#17251F,#24443A)"],
    groups: [["메인 · 상품 탐색", ["01", "02", "03"], "fan"], ["결제 · 주문", ["04", "05", "06"], "trio"], ["주문 취소", ["07", "08", "09"], "fan"], ["취소 완료 · 주문 내역", ["11", "12", "13"], "trio"]] },
  blifecare: { ext: "webp",
    bgs: ["linear-gradient(135deg,#17A5BB,#0A5F6E)", "linear-gradient(135deg,#EEF5F6,#D5E2E6)", "linear-gradient(135deg,#0A8FA3,#064652)", "linear-gradient(135deg,#12262D,#1F4450)"],
    groups: [["주행정보", ["drive", "drive-range"], "pair"], ["배터리 수명점수", ["score", "score-popup"], "pair2"], ["배터리 미래가치", ["future-97", "future-94"], "stagger"], ["고객지원 · 공지 · FAQ · 1:1문의", ["faq-list", "inquiry-form", "notice"], "fan"]] },
  landing: { ext: "webp",
    bgs: ["linear-gradient(135deg,#3B7BF6,#1D4ED8)", "linear-gradient(135deg,#F3F6FB,#DCE3EE)", "linear-gradient(135deg,#1F6B45,#0F3D27)", "linear-gradient(135deg,#0F1F3D,#2453B8)"],
    groups: [["보장분석 랜딩 · 본인인증", ["mg-main", "mg-apply", "mg-verify"], "fan"], ["보장분석 결과 · 상세", ["mg-result", "mg-analysis", "mg-contract"], "trio"], ["법률비용보험 상담 랜딩", ["mp-gate", "mp-filled", "mp-main"], "fan"], ["지역 무료보험 · 상담 신청", ["ap-region", "ap-result", "ap-form"], "trio"]] },
  nhfire: { ext: "webp",
    bgs: ["linear-gradient(135deg,#1F64E0,#0A3E9E)", "linear-gradient(135deg,#F2F6FD,#DAE4F5)", "linear-gradient(135deg,#0B4FC4,#072C70)", "linear-gradient(135deg,#071431,#0B3E9E)"],
    groups: [["상세동의 · 기본정보 입력", ["consent", "info-drive", "info"], "fan"], ["보장진단 · 부족 보장 3순위", ["diag", "diag-rank"], "pair"], ["질병별 보장상세", ["detail-death", "detail-death-cards", "detail-disability"], "fan"], ["가입현황 · 가입 상세", ["status", "status-more", "status-detail"], "trio"]] },
};
// 배치: [순번, 중심 x, 중심 y, 회전°, 높이]
const layouts = {
  pair: [[0, 625, 500, -8, 800], [1, 985, 560, 7, 800]],
  pair2: [[0, 640, 560, 6, 800], [1, 990, 480, -8, 800]],
  stagger: [[0, 640, 440, 0, 780], [1, 980, 580, 0, 780]],
  fan: [[0, 500, 540, -10, 690], [1, 1100, 540, 10, 690], [2, 800, 490, 0, 780]],
  trio: [[0, 520, 560, -5, 740], [1, 800, 470, 0, 740], [2, 1080, 560, 5, 740]],
};

// 폰 프레임 없이 같은 높이의 화면 카드를 겹치지 않게 가운데 한 줄로 둡니다.
const cardRow = (pj, ext, names, sizes) => {
  const ars = sizes.map((v) => Math.min(1.1, Math.max(0.5, v)));
  const H = names.length > 2 ? 720 : 780, gap = 48;
  const ws = ars.map((a) => Math.round(H * a));
  let x = Math.round((1600 - ws.reduce((t, v) => t + v, 0) - gap * (names.length - 1)) / 2);
  return names.map((n, i) => {
    const el = `<div class="card" style="left:${x}px;top:${Math.round((1000 - H) / 2 + 20)}px;width:${ws[i]}px;height:${H}px"><img src="file://${ROOT}/${pj}/images/${n}.${ext}"></div>`;
    x += ws[i] + gap;
    return el;
  }).join("");
};

const html = (pj, gi, sizes, tops) => {
  const { ext, bgs, groups } = projects[pj];
  const [label, names, layout] = groups[gi];
  const sb = STATUSBAR.has(pj);
  const extra = sb ? 0.1415 : 0; // 상태바 영역(폭 대비)
  const phones = layouts[layout].map(([ii, x, y, r, h0], z) => {
    if (CARDS.has(pj)) return ""; // 카드는 아래 cardRow()에서 한 줄로 배치
    const fit = PHONE_FIT.has(pj);
    const ar = fit ? 0.462 : Math.min(1.1, Math.max(0.44, sizes[ii])); // 가로로 넓은 화면(웹뷰)은 비율을 제한
    const k = 0.958 / ar + 0.042 + extra; // 프레임 전체 높이 / 폭
    const w = Math.min(Math.round(h0 / k), 480);
    const h = Math.round(w * k);
    const src = `file://${ROOT}/${pj}/images/${names[ii]}.${ext}`;
    const zi = layout === "fan" && ii === 2 ? 5 : z;
    const bar = sb ? `<i class="statusbar" style="background:${tops[ii]}"></i>` : "";
    return `<div class="device" style="--w:${w}px;left:${x - w / 2}px;top:${y - h / 2}px;transform:rotate(${r}deg);z-index:${zi}"><div class="bezel${sb ? " sb" : ""}">${bar}<img src="${src}" style="aspect-ratio:${ar};object-fit:${fit ? "contain" : "cover"};object-position:top;background:${fit ? "#202020" : "#fff"}"><i class="island"></i></div></div>`;
  }).join("");
  const row = CARDS.has(pj) ? cardRow(pj, ext, names, sizes) : "";
  const light = [1].includes(gi) || (pj === "blifecare" && gi === 1);
  return `<!doctype html><meta charset="utf-8"><style>${DEVICE_CSS}
*{margin:0;box-sizing:border-box}body{width:1600px;height:1000px;overflow:hidden;position:relative;background:${bgs[gi]};font-family:"Pretendard","Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif}
body::before{content:"";position:absolute;width:900px;height:900px;border-radius:50%;left:-250px;top:-300px;background:rgba(255,255,255,.10)}
body::after{content:"";position:absolute;width:700px;height:700px;border-radius:50%;right:-200px;bottom:-320px;background:rgba(255,255,255,.08)}
.device{position:absolute}
.card{position:absolute;border-radius:30px;overflow:hidden;background:#202020;box-shadow:0 40px 80px rgba(0,0,0,.36),0 0 0 1px rgba(255,255,255,.12)}
.card img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.device img{height:auto}
.bezel.sb{padding-top:calc(var(--w) * .158)}
.bezel.sb img{border-radius:0 0 calc(var(--w) * .134) calc(var(--w) * .134)}
.statusbar{position:absolute;left:calc(var(--w) * .0165);right:calc(var(--w) * .0165);top:calc(var(--w) * .0165);height:calc(var(--w) * .1425);border-radius:calc(var(--w) * .134) calc(var(--w) * .134) 0 0}
.tag{position:absolute;left:56px;top:52px;z-index:9;padding:12px 26px;border-radius:999px;font-size:30px;font-weight:700;letter-spacing:-.01em;background:${light ? "rgba(0,0,0,.78)" : "rgba(255,255,255,.92)"};color:${light ? "#fff" : "#111"};box-shadow:0 6px 18px rgba(0,0,0,.18)}
</style><div class="tag">${label}</div>${phones}${row}`;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
// ONLY=landing 처럼 지정하면 해당 프로젝트만 다시 만듭니다.
const only = process.env.ONLY?.split(",");
for (const pj of Object.keys(projects).filter((k) => !only || only.includes(k))) {
  const { ext, groups } = projects[pj];
  const out = join(ROOT, pj, "showcase");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (let gi = 0; gi < groups.length; gi++) {
    const sizes = [], tops = [];
    for (const n of groups[gi][1]) {
      const img = sharp(join(ROOT, pj, "images", `${n}.${ext}`));
      const m = await img.metadata();
      sizes.push(m.width / m.height);
      // 화면 맨 윗줄의 평균색 = 상태바 색
      const { data } = await img.clone().extract({ left: 0, top: 0, width: m.width, height: 2 }).resize(1, 1).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      tops.push(`rgb(${data[0]},${data[1]},${data[2]})`);
    }
    const f = join(tmpdir(), `sc-${pj}-${gi}.html`);
    writeFileSync(f, html(pj, gi, sizes, tops));
    await page.goto("file://" + f);
    await page.waitForLoadState("load");
    await page.waitForTimeout(250);
    const png = await page.screenshot();
    await sharp(png).webp({ quality: 84 }).toFile(join(out, `0${gi + 1}.webp`));
  }
  console.log(pj, "ok");
}
await browser.close();
