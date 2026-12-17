// 기술 아이콘 데이터 생성기: simple-icons(CC0)에서 필요한 아이콘만 뽑아 src/data/skill-icons.json 으로 저장합니다.
// 사용: (임시 폴더에서) npm i simple-icons --no-save 후  node scripts/make-skill-icons.mjs
// 공식 로고가 simple-icons에서 빠진 기술(Oracle, AWS, Azure, MSSQL, DB2 등)은 페이지에서 글자 배지로 표시합니다.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire(process.env.SI_FROM ?? import.meta.url);
const si = require("simple-icons");

// 정규화된 기술명 → simple-icons slug
const map = {
  java: "openjdk", springboot: "springboot", spring: "spring", redis: "redis", thymeleaf: "thymeleaf",
  javascript: "javascript", jquery: "jquery", postgresql: "postgresql", mariadb: "mariadb", git: "git",
  svn: "subversion", jira: "jira", githubactions: "githubactions", docker: "docker", intellij: "intellijidea",
  eclipse: "eclipseide", claudecode: "claude", html: "html5", freemarker: "apachefreemarker",
  polymer: "polymer", flyway: "flyway",
};
const out = {};
const missing = [];
for (const [key, slug] of Object.entries(map)) {
  const icon = si["si" + slug[0].toUpperCase() + slug.slice(1)];
  if (!icon) { missing.push(key); continue; }
  out[key] = { path: icon.path, hex: icon.hex };
}
writeFileSync("src/data/skill-icons.json", JSON.stringify(out));
console.log("saved", Object.keys(out).length, "missing:", missing.join(",") || "-");
