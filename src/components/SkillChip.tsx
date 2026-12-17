import icons from "@/data/skill-icons.json";

type Icon = { path: string; hex: string };
const iconMap = icons as Record<string, Icon>;

// 공식 로고를 쓸 수 없는 기술은 글자 배지로 표시: 정규화된 이름 → [표시 글자, 색]
const badges: Record<string, [string, string]> = {
  oracle: ["Or", "#C74634"],
  aws: ["AWS", "#E68A00"],
  azure: ["Az", "#0078D4"],
  mssql: ["SQL", "#CC2927"],
  db2: ["DB2", "#0F62FE"],
  mybatis: ["MB", "#C0392B"],
  jsp: ["JSP", "#5C6BC0"],
  egovframework: ["eG", "#2E7D32"],
  nexacro: ["NX", "#0B5FA5"],
  websquare: ["WS", "#00897B"],
};
const alias: Record<string, string> = { awsec2: "aws", polymer: "polymer" };

/** "Spring Boot 2.5" → "springboot", "AWS EC2" → "aws" */
function normalize(name: string): string {
  const n = name.replace(/\s+v?\d[\d.x]*$/i, "").toLowerCase().replace(/[\s._-]+/g, "");
  return alias[n] ?? n;
}

function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function SkillIcon({ name }: { name: string }) {
  const key = normalize(name);
  const icon = iconMap[key];
  if (icon) {
    const dark = luminance(icon.hex) < 0.3; // 너무 어두운 로고는 다크 모드에서 안 보이므로 글자색을 따라가게 함
    return (
      <svg className={`skill-ic${dark ? " dk" : ""}`} viewBox="0 0 24 24" aria-hidden="true" style={dark ? undefined : { fill: `#${icon.hex}` }}>
        <path d={icon.path} />
      </svg>
    );
  }
  const [label, color] = badges[key] ?? [name.replace(/[^A-Za-z0-9가-힣]/g, "").slice(0, 2), "#6B7280"];
  return (
    <span className="skill-badge" aria-hidden="true" style={{ ["--c" as string]: color }}>
      {label}
    </span>
  );
}

/** 아이콘 + 기술명 칩 */
export default function SkillChip({ name }: { name: string }) {
  return (
    <span className="chip skill">
      <SkillIcon name={name} />
      {name}
    </span>
  );
}
