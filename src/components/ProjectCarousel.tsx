"use client";

import { useCallback, useEffect, useState } from "react";

const PER_SLIDE = 3;
const INTERVAL = 4000;

/** 미리보기 이미지를 3장씩 묶어 자동으로 넘기는 캐러셀. 마우스를 올리거나 포커스하면 멈추고, 모션 줄이기 설정이면 자동 전환하지 않습니다. */
export default function ProjectCarousel({ images, label }: { images: string[]; label: string }) {
  const slides: string[][] = [];
  for (let i = 0; i < images.length; i += PER_SLIDE) slides.push(images.slice(i, i + PER_SLIDE));

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const count = slides.length;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduceMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || count < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => clearInterval(t);
  }, [paused, reduceMotion, count]);

  return (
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
            {group.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" loading="lazy" decoding="async" />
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
          </div>
        </>
      )}
    </div>
  );
}
