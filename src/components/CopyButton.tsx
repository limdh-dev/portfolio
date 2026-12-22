"use client";

import { useEffect, useRef, useState } from "react";

/** 클립보드 API를 쓸 수 없는 환경(권한 거부 등)에서 쓰는 예비 복사 방법 */
function fallbackCopy(text: string): boolean {
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.cssText = "position:fixed;opacity:0";
  document.body.appendChild(el);
  el.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {}
  el.remove();
  return ok;
}

/** 누르면 값을 클립보드에 복사하고 잠깐 결과를 보여 줍니다. 메일 앱이 없는 PC에서 "메일 보내기" 대신 쓸 수 있습니다. */
export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");
  const btnRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = fallbackCopy(text);
      btnRef.current?.focus({ preventScroll: true });
    }
    setState(ok ? "done" : "fail");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2000);
  };

  return (
    <>
      <button ref={btnRef} type="button" className="btn" onClick={copy}>
        {state === "done" ? "복사됨 ✓" : state === "fail" ? "복사 실패" : label}
      </button>
      <span className="sr-only" aria-live="polite">
        {state === "done" ? "이메일 주소를 복사했습니다" : state === "fail" ? "복사하지 못했습니다. 주소를 직접 선택해 복사해 주세요" : ""}
      </span>
    </>
  );
}
