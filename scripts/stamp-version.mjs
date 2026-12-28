// 빌드 후 out/ 안의 HTML이 부르는 CSS·JS(및 CSS 안의 글꼴)에 `?v=<내용 해시>`를 붙입니다.
// 파일 내용이 바뀌면 주소가 바뀌어 강력 새로고침 없이 새 파일을 받고, 안 바뀌면 캐시를 그대로 씁니다.
// (_next/static 아래 파일은 이미 해시 이름이라 건너뜁니다.)
// Next가 렌더한 HTML은 고치지 않습니다. 같은 주소가 RSC 데이터에도 들어 있어, HTML만 바꾸면
// hydration이 어긋납니다(React #418). 그 주소는 src/app/layout.tsx에서 `?v=`를 붙여 렌더합니다.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { stamp, stampFonts } from "./asset-version.mjs";

const OUT = resolve("out");

function walk(dir, ext, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, ext, acc);
    else if (name.endsWith(ext)) acc.push(p);
  }
  return acc;
}

let count = 0;
// 1) CSS 안의 글꼴
for (const css of walk(OUT, ".css")) {
  if (css.includes("_next")) continue;
  const src = readFileSync(css, "utf8");
  const next = stampFonts(src, dirname(css), OUT);
  if (next !== src) { writeFileSync(css, next); count++; }
}
// 2) HTML이 부르는 CSS·JS
for (const html of walk(OUT, ".html")) {
  const src = readFileSync(html, "utf8");
  const next = stamp(src, /((?:href|src)=")([^"#?]+\.(?:css|js))(")/g, dirname(html), OUT);
  if (next === src) continue;
  if (src.includes("self.__next_f")) {
    throw new Error(
      `[stamp-version] ${relative(OUT, html)}에 버전 없는 CSS·JS 주소가 있습니다. ` +
        "React 코드에서 scripts/asset-version.mjs의 versionOf로 `?v=`를 붙여 주세요.",
    );
  }
  writeFileSync(html, next);
  count++;
}
console.log(`[stamp-version] ${count}개 파일에 버전 쿼리를 붙였습니다.`);
