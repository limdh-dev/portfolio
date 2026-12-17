// 빌드 후 out/ 안의 HTML이 부르는 CSS·JS(및 CSS 안의 글꼴)에 `?v=<내용 해시>`를 붙입니다.
// 파일 내용이 바뀌면 주소가 바뀌어 강력 새로고침 없이 새 파일을 받고, 안 바뀌면 캐시를 그대로 씁니다.
// (_next/static 아래 파일은 이미 해시 이름이라 건너뜁니다.)
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const OUT = resolve("out");
const BASE = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const hashOf = (file) => createHash("md5").update(readFileSync(file)).digest("hex").slice(0, 8);

function walk(dir, ext, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, ext, acc);
    else if (name.endsWith(ext)) acc.push(p);
  }
  return acc;
}

/** url(HTML/CSS 안의 주소)을 out/ 안의 실제 파일로 해석. 외부 주소·해시 파일은 null */
function locate(url, fromDir) {
  if (/^([a-z]+:)?\/\//i.test(url) || url.startsWith("data:")) return null;
  if (url.includes("_next/static")) return null;
  let path;
  if (url.startsWith("/")) {
    if (BASE && !url.startsWith(BASE + "/")) return null;
    path = join(OUT, url.slice(BASE.length));
  } else {
    path = resolve(fromDir, url);
  }
  return existsSync(path) && statSync(path).isFile() ? path : null;
}

function stamp(text, re, fromDir) {
  return text.replace(re, (m, pre, url, post) => {
    const file = locate(url, fromDir);
    return file ? `${pre}${url}?v=${hashOf(file)}${post}` : m;
  });
}

let count = 0;
// 1) CSS 안의 글꼴 먼저 (CSS 내용이 바뀌면 CSS 해시도 바뀌도록 CSS를 먼저 처리)
for (const css of walk(OUT, ".css")) {
  if (css.includes("_next")) continue;
  const src = readFileSync(css, "utf8");
  const next = stamp(src, /(url\(["']?)([^"')?]+\.(?:woff2?|ttf))(["']?\))/g, dirname(css));
  if (next !== src) { writeFileSync(css, next); count++; }
}
// 2) HTML이 부르는 CSS·JS
for (const html of walk(OUT, ".html")) {
  const src = readFileSync(html, "utf8");
  const next = stamp(src, /((?:href|src)=")([^"#?]+\.(?:css|js))(")/g, dirname(html));
  if (next !== src) { writeFileSync(html, next); count++; }
}
console.log(`[stamp-version] ${count}개 파일에 버전 쿼리를 붙였습니다.`);
