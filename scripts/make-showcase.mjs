// 메인 페이지 대표 프로젝트용 '쇼케이스' 합성 이미지 생성기 (브랜드 색 배경 + 기울어진 폰 프레임).
// 사용: node scripts/make-showcase.mjs   (playwright 필요: 전역 설치본 사용, sharp는 프로젝트 의존성)
// 결과: public/<프로젝트>/showcase/01~04.webp (1600x1000)
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { resolve, join } from "node:path";
import { tmpdir } from "node:os";
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = require(join(process.env.PLAYWRIGHT_PATH ?? "", "playwright"))); }
const sharp = require("sharp");

const ROOT = resolve("public");
// 원본 화면 이미지 크기 → 프레임 비율에 사용
const projects = {
  kvillage: { ext: "jpg", imgs: ["01", "02", "03", "05", "06", "07", "09", "10"],
    bgs: ["linear-gradient(135deg,#FF8A3D,#E8500A)", "linear-gradient(135deg,#F6F1EA,#E9DCCB)", "linear-gradient(135deg,#FF7A26,#C23F05)", "linear-gradient(135deg,#1B1511,#3A2415)"] },
  gongyoung: { ext: "jpg", imgs: ["01", "02", "03", "04", "05", "06", "07", "08"],
    bgs: ["linear-gradient(135deg,#F0404B,#B71C28)", "linear-gradient(135deg,#FAF7F3,#F0E2D4)", "linear-gradient(135deg,#E5303C,#9E1420)", "linear-gradient(135deg,#2A1B15,#4A2A20)"] },
  starbucks: { ext: "jpg", imgs: ["01", "02", "03", "04", "05", "06", "07", "08"],
    bgs: ["linear-gradient(135deg,#0A8B5F,#0B4D38)", "linear-gradient(135deg,#F3F1EC,#E2DDD0)", "linear-gradient(135deg,#00704A,#06382A)", "linear-gradient(135deg,#17251F,#24443A)"] },
  blifecare: { ext: "webp", imgs: ["drive", "score", "future-97", "faq-list", "faq-open", "notice", "score-popup", "future-94"],
    bgs: ["linear-gradient(135deg,#17A5BB,#0A5F6E)", "linear-gradient(135deg,#EEF5F6,#D5E2E6)", "linear-gradient(135deg,#0A8FA3,#064652)", "linear-gradient(135deg,#12262D,#1F4450)"] },
};
// [이미지 인덱스, 중심 x, 중심 y, 회전°, 높이]
const layouts = [
  [[0, 625, 480, -8, 800], [1, 985, 540, 7, 800]],
  [[2, 500, 530, -10, 690], [4, 1100, 530, 10, 690], [3, 800, 470, 0, 780]],
  [[5, 640, 430, 0, 780], [6, 980, 570, 0, 780]],
  [[7, 640, 560, 6, 800], [3, 990, 470, -8, 800]],
];

const html = (pj, li, sizes) => {
  const { ext, imgs, bgs } = projects[pj];
  const dark = li === 3 || (pj !== "kvillage" && false);
  const phones = layouts[li].map(([ii, x, y, r, h], z) => {
    const ar = Math.min(0.76, Math.max(0.44, sizes[ii]));
    const w = Math.round(h * ar);
    const src = `file://${ROOT}/${pj}/images/${imgs[ii]}.${ext}`;
    return `<div class="phone" style="left:${x - w / 2 - 10}px;top:${y - h / 2 - 10}px;width:${w + 20}px;height:${h + 20}px;transform:rotate(${r}deg);z-index:${z + (li === 1 && z === 2 ? 5 : 0)}"><img src="${src}"></div>`;
  }).join("");
  return `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}body{width:1600px;height:1000px;overflow:hidden;position:relative;background:${bgs[li]}}
body::before{content:"";position:absolute;width:900px;height:900px;border-radius:50%;left:-250px;top:-300px;background:rgba(255,255,255,.10)}
body::after{content:"";position:absolute;width:700px;height:700px;border-radius:50%;right:-200px;bottom:-320px;background:rgba(255,255,255,.08)}
.phone{position:absolute;border-radius:54px;background:#101114;padding:10px;box-shadow:0 50px 90px rgba(0,0,0,.38),0 0 0 2px #2a2c31 inset,0 0 0 1px rgba(255,255,255,.08)}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:44px;display:block;background:#fff}
</style>${phones}`;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
for (const pj of Object.keys(projects)) {
  const { ext, imgs } = projects[pj];
  const sizes = [];
  for (const n of imgs) {
    const m = await sharp(join(ROOT, pj, "images", `${n}.${ext}`)).metadata();
    sizes.push(m.width / m.height);
  }
  const out = join(ROOT, pj, "showcase");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  for (let li = 0; li < layouts.length; li++) {
    const f = join(tmpdir(), `sc-${pj}-${li}.html`);
    writeFileSync(f, html(pj, li, sizes));
    await page.goto("file://" + f);
    await page.waitForLoadState("load");
    await page.waitForTimeout(200);
    const png = await page.screenshot();
    await sharp(png).webp({ quality: 84 }).toFile(join(out, `0${li + 1}.webp`));
  }
  console.log(pj, "ok");
}
await browser.close();
