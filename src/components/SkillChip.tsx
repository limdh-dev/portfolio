import icons from "@/data/skill-icons.json";

type Icon = { file: string; dk?: boolean; bg?: boolean; wide?: boolean; boost?: boolean };
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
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
const alias: Record<string, string> = { awsec2: "aws", reactjs: "react", vuejs: "vue", polymerjs: "polymer" };

/** "Spring Boot 2.5" → "springboot", "AWS EC2" → "aws" */
function normalize(name: string): string {
  const n = name.replace(/\s+v?\d[\d.x]*$/i, "").toLowerCase().replace(/[\s._-]+/g, "");
  return alias[n] ?? n;
}

export function SkillIcon({ name }: { name: string }) {
  const key = normalize(name);
  const icon = iconMap[key];
  if (icon) {
    const cls = `skill-ic${icon.dk ? " dk" : ""}${icon.bg ? " bg" : ""}${icon.wide ? " wide" : ""}${icon.boost ? " boost" : ""}`;
    // eslint-disable-next-line @next/next/no-img-element
    return <img className={cls} src={`${base}/skills/${icon.file}`} alt="" aria-hidden="true" width={icon.wide ? 34 : 16} height={16} decoding="async" />;
  }
  const [label, color] = badges[key] ?? [name.replace(/[^A-Za-z0-9가-힣]/g, "").slice(0, 2), "#6B7280"];
  return (
    <span className="skill-badge" aria-hidden="true" style={{ ["--c" as string]: color }}>
      {label}
    </span>
  );
}

/** 아이콘 + 기술명 칩 */
export default function SkillChip({ name, core }: { name: string; core?: boolean }) {
  return (
    <span className={`chip skill${core ? " core" : ""}`}>
      <SkillIcon name={name} />
      {name}
    </span>
  );
}
