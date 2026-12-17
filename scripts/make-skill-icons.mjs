// 기술 아이콘 생성기 → public/skills/<기술>.svg|png + 목록 src/data/skill-icons.json
// 원본:
//  - simple-icons (CC0)            : 단색 로고
//  - @iconify-json/logos, devicon, vscode-icons (MIT/CC0 계열) : 다색 로고
//  - scripts/skill-logos/*         : 공식 사이트에서 받은 로고(정사각형으로 잘라 둔 것)
//      mybatis.png: mybatis.github.io 로고의 새 심볼 / egovframework.png: 표준프레임워크 포털 아이콘
//      websquare.svg: 제조사 인스웨이브 공식 로고의 W 심볼 / nexacro.png: 투비소프트 공식 사이트 / ncloud.png: 네이버클라우드 공식 사이트 파비콘 / intellij.png: 새 IntelliJ IDEA 아이콘 / polymer.png: Polymer 공식 로고 / emro.png: 엠로 공식 워드마크의 e를 보라색 둥근 사각 아이콘으로 재구성
// 사용 (임시 폴더에서 패키지 준비 후):
//   SI_FROM=<simple-icons가 설치된 폴더>/package.json ICONIFY_DIR=<@iconify-json 패키지를 푼 폴더> node scripts/make-skill-icons.mjs
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, copyFileSync } from "node:fs";
import { join } from "node:path";
const require = createRequire(process.env.SI_FROM ?? import.meta.url);
const si = require("simple-icons");
const ICONIFY = process.env.ICONIFY_DIR;
const iconSet = (name) => JSON.parse(readFileSync(join(ICONIFY, name, "package", "icons.json"), "utf8"));
const sets = { logos: iconSet("logos"), devicon: iconSet("devicon"), vscode: iconSet("vscode-icons") };

// 정규화된 기술명 → 원본
const map = {
  java: ["devicon", "java", { boost: true }],
  springboot: ["si", "springboot"], spring: ["si", "spring"], redis: ["si", "redis"], thymeleaf: ["si", "thymeleaf"],
  javascript: ["si", "javascript"], jquery: ["si", "jquery", { boost: true }], postgresql: ["si", "postgresql", { boost: true }], mariadb: ["si", "mariadb"], mysql: ["logos", "mysql-icon", { bg: true }],
  git: ["si", "git"], svn: ["si", "subversion", { fill: "3F6EA6" }], jira: ["si", "jira"], githubactions: ["si", "githubactions", { boost: true }],
  docker: ["si", "docker"], intellij: ["file", "intellij.png"], emroframework: ["file", "emro.png"], eclipse: ["si", "eclipseide"], claudecode: ["si", "claude"],
  react: ["si", "react"], vue: ["si", "vuedotjs"], polymer: ["file", "polymer.png"],
  html: ["si", "html5"], freemarker: ["si", "apachefreemarker"], flyway: ["si", "flyway"],
  oracle: ["devicon", "oracle"], aws: ["logos", "aws", { bg: true }], azure: ["logos", "microsoft-azure"],
  mssql: ["devicon", "microsoftsqlserver", { boost: true }], db2: ["logos", "ibm", { wide: true, fill: "0F62FE" }], jsp: ["vscode", "file-type-jsp"],
  mybatis: ["file", "mybatis.png", { bg: true }], egovframework: ["file", "egovframework.png"], nexacro: ["file", "nexacro.png", { bg: true }], websquare: ["file", "websquare.svg", { bg: true }], ncloud: ["file", "ncloud.png"],
};

const OUT = join("public", "skills");
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const lum = (hex) => { const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const svg = (vb, body, fill) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${fill ? ` fill="#${fill}"` : ""}>${body}</svg>`;

const out = {};
const missing = [];
for (const [key, [src, id, opt = {}]] of Object.entries(map)) {
  if (src === "si") {
    const icon = si["si" + id[0].toUpperCase() + id.slice(1)];
    if (!icon) { missing.push(key); continue; }
    const { fill: siFill, ...siRest } = opt;
    const hex = siFill ?? icon.hex;
    writeFileSync(join(OUT, `${key}.svg`), svg("0 0 24 24", `<path d="${icon.path}"/>`, hex));
    // 어두운 단색 로고는 다크 모드에서 밝게 바꿔 보여 줌
    out[key] = { file: `${key}.svg`, ...(lum(hex) < 0.3 ? { dk: true } : {}), ...siRest };
  } else if (src === "file") {
    const f = join("scripts", "skill-logos", id);
    if (!existsSync(f)) { missing.push(key); continue; }
    const file = key + id.slice(id.lastIndexOf("."));
    copyFileSync(f, join(OUT, file));
    out[key] = { file, ...opt };
  } else {
    const set = sets[src];
    const icon = set.icons[id];
    if (!icon) { missing.push(key); continue; }
    const w = icon.width ?? set.width ?? 16, h = icon.height ?? set.height ?? 16;
    const { fill, ...rest } = opt;
    writeFileSync(join(OUT, `${key}.svg`), svg(`0 0 ${w} ${h}`, icon.body, fill));
    out[key] = { file: `${key}.svg`, ...rest };
  }
}
writeFileSync("src/data/skill-icons.json", JSON.stringify(out, null, 1) + "\n");
console.log("saved", Object.keys(out).length, "missing:", missing.join(",") || "-");
