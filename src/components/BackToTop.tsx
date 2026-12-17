"use client";

import { useEffect, useState } from "react";

/** 스크롤을 내리면 나타나는 맨 위로 가기 버튼 */
export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <a className={`to-top${show ? " show" : ""}`} href="#top" aria-label="맨 위로" tabIndex={show ? 0 : -1}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="m6 14 6-6 6 6" />
      </svg>
    </a>
  );
}
