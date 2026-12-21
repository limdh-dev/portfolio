"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PER_SLIDE = 1;
const INTERVAL = 4000;

/** 미리보기 이미지를 한 장씩 자동으로 넘기는 캐러셀. 마우스를 올리거나 포커스하면 멈추고, 모션 줄이기 설정이면 자동 전환하지 않습니다. */
export default function ProjectCarousel({ images, label, priority = false }: { images: string[]; label: string; priority?: boolean }) {
  const slides: string[][] = [];
  for (let i = 0; i < images.length; i += PER_SLIDE) slides.push(images.slice(i, i + PER_SLIDE));

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false); // 사용자가 일시정지 버튼으로 멈춘 상태
  const [reduceMotion, setReduceMotion] = useState(false);
  const [zoom, setZoom] = useState<number | null>(null);
  const count = slides.length;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const isOpen = zoom !== null;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || stopped || zoom !== null || reduceMotion || count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearInterval(t);
  }, [paused, stopped, zoom, reduceMotion, count]);

  const total = images.length;
  // 확대 보기를 열면 포커스를 창 안(닫기 버튼)으로 옮기고, 닫으면 연 버튼으로 돌려 줍니다.
  useEffect(() => {
    if (!isOpen) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen]);
  useEffect(() => {
    if (zoom === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        // Tab 키가 창 밖(뒤쪽 페이지)으로 나가지 않도록 창 안의 버튼끼리만 돌게 합니다.
        const btns = [...(dialogRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
        if (!btns.length) return;
        const i = btns.indexOf(document.activeElement as HTMLButtonElement);
        e.preventDefault();
        btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
      } else if (e.key === "Escape") setZoom(null);
      else if (e.key === "ArrowRight") setZoom((z) => (z === null ? z : (z + 1) % total));
      else if (e.key === "ArrowLeft") setZoom((z) => (z === null ? z : (z - 1 + total) % total));
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [zoom, total]);

  return (
    <>
    <div
      className="carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${label} 미리보기`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((group, si) => (
          <div className="carousel-slide" key={si} aria-hidden={si !== index}>
            {group.map((src, gi) => (
              <button
                type="button"
                key={src}
                className="shot"
                tabIndex={si === index ? 0 : -1}
                aria-label="크게 보기"
                onClick={() => setZoom(si * PER_SLIDE + gi)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading={priority && si === 0 ? "eager" : "lazy"} decoding="async" />
              </button>
            ))}
          </div>
        ))}
      </div>
      {count > 1 && (
        <>
          <button type="button" className="carousel-btn prev" aria-label="이전 화면" onClick={() => go(index - 1)}>
            ‹
          </button>
          <button type="button" className="carousel-btn next" aria-label="다음 화면" onClick={() => go(index + 1)}>
            ›
          </button>
          <div className="carousel-dots">
            {slides.map((_, i) => (
              <button
                type="button"
                key={i}
                className={i === index ? "on" : ""}
                aria-label={`${i + 1}번째 화면`}
                aria-current={i === index}
                onClick={() => go(i)}
              />
            ))}
            {!reduceMotion && (
              <button
                type="button"
                className="pause"
                aria-label={stopped ? "자동 넘김 재생" : "자동 넘김 일시정지"}
                aria-pressed={stopped}
                onClick={() => setStopped((v) => !v)}
              >
                {stopped ? "▶" : "❚❚"}
              </button>
            )}
          </div>
        </>
      )}
    </div>
    {zoom !== null && (
      <div ref={dialogRef} className="lightbox" role="dialog" aria-modal="true" aria-label={`${label} 크게 보기`} onClick={() => setZoom(null)}>
        <button ref={closeRef} type="button" className="lb-close" aria-label="닫기" onClick={() => setZoom(null)}>
          ×
        </button>
        {total > 1 && (
          <button
            type="button"
            className="lb-nav prev"
            aria-label="이전 이미지"
            onClick={(e) => {
              e.stopPropagation();
              setZoom((zoom - 1 + total) % total);
            }}
          >
            ‹
          </button>
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={images[zoom]} alt="" onClick={(e) => e.stopPropagation()} />
        {total > 1 && (
          <button
            type="button"
            className="lb-nav next"
            aria-label="다음 이미지"
            onClick={(e) => {
              e.stopPropagation();
              setZoom((zoom + 1) % total);
            }}
          >
            ›
          </button>
        )}
        <span className="lb-count mono">
          {zoom + 1} / {total}
        </span>
      </div>
    )}
    </>
  );
}
