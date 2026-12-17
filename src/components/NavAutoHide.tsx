"use client";

import { useEffect } from "react";

/** 모바일에서 아래로 스크롤하면 고정 헤더를 숨기고, 위로 스크롤하면 다시 보여 줍니다. (html[data-nav-hidden]) */
export default function NavAutoHide() {
  useEffect(() => {
    const root = document.documentElement;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - last;
      if (Math.abs(dy) < 8) return;
      root.dataset.navHidden = dy > 0 && y > 160 ? "true" : "false";
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      delete root.dataset.navHidden;
    };
  }, []);
  return null;
}
