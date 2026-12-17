"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "projects", label: "대표 프로젝트" },
  { id: "all", label: "그 밖의 프로젝트" },
  { id: "skills", label: "기술" },
];

/** 상단 메뉴: 화면에 보이는 섹션을 aria-current로 표시합니다. */
export default function NavLinks() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = [...links, { id: "contact", label: "" }]
      .map((l) => document.getElementById(l.id))
      .filter((e): e is HTMLElement => !!e);
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        // 화면 위쪽에 있는 섹션부터 우선
        const first = els.find((el) => visible.has(el.id));
        setActive(first ? first.id : null);
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="nav-links" aria-label="주요 메뉴">
      {links.map((l) => (
        <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
