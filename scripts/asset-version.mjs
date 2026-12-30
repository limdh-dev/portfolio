// CSS·JS·글꼴 주소에 붙이는 `?v=<내용 해시>` 계산.
// 빌드 후 처리(stamp-version.mjs)와 Next 레이아웃(src/app/layout.tsx)이 같은 값을 내도록 함께 씁니다.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const BASE = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

/** url(HTML/CSS 안의 주소)을 root 안의 실제 파일로 해석. 외부 주소·해시 파일은 null */
function locate(url, fromDir, root) {
  if (/^([a-z]+:)?\/\//i.test(url) || url.startsWith("data:")) return null;
  if (url.includes("_next/static")) return null;
  let path;
  if (url.startsWith("/")) {
    if (BASE && !url.startsWith(BASE + "/")) return null;
    path = join(root, url.slice(BASE.length));
  } else {
    path = resolve(fromDir, url);
  }
  return existsSync(path) && statSync(path).isFile() ? path : null;
}

/** re가 잡은 주소 중 root 안에 실제 파일이 있는 것에 `?v=`를 붙임 (이미 쿼리가 있으면 re에서 제외) */
export function stamp(text, re, fromDir, root) {
  return text.replace(re, (m, pre, url, post) => {
    const file = locate(url, fromDir, root);
    return file ? `${pre}${url}?v=${versionOf(file, root)}${post}` : m;
  });
}

/** CSS 안의 글꼴 주소에 `?v=`를 붙임 */
export function stampFonts(css, cssDir, root) {
  return stamp(css, /(url\(["']?)([^"')?]+\.(?:woff2?|ttf))(["']?\))/g, cssDir, root);
}

/** 파일의 버전 값. CSS는 글꼴 주소를 붙인 뒤의 내용으로 계산해, 글꼴만 바뀌어도 CSS 주소가 바뀝니다. */
export function versionOf(file, root) {
  const data = file.endsWith(".css")
    ? stampFonts(readFileSync(file, "utf8"), dirname(file), root)
    : readFileSync(file);
  return createHash("md5").update(data).digest("hex").slice(0, 8);
}
