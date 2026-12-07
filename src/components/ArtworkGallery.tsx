"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Artwork } from "@/data/artworks";

type Props = {
  works: Artwork[];
};

export default function ArtworkGallery({ works }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const open = (i: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setIndex(i);
  };

  const close = useCallback(() => {
    setIndex(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      setIndex((current) => {
        if (current === null) return current;
        return (current + direction + works.length) % works.length;
      });
    },
    [works.length],
  );

  useEffect(() => {
    if (index === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowRight") {
        step(1);
      } else if (event.key === "ArrowLeft") {
        step(-1);
      } else if (event.key === "Tab") {
        // 라이트박스 안에서만 초점이 돌도록 한다.
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>("button, [href], [tabindex]:not([tabindex='-1'])"),
        ).filter((el) => !el.hasAttribute("disabled"));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("no-scroll");
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("no-scroll");
    };
  }, [index, close, step]);

  const current = index === null ? null : works[index];

  // 라이트박스를 열면 나머지 작품을 미리 받아 두어 넘길 때 비지 않게 한다.
  useEffect(() => {
    if (index === null) return;
    works.forEach((work) => {
      const image = new window.Image();
      image.src = work.image.src;
    });
  }, [index, works]);

  return (
    <>
      {/* ── 전시실 그리드 ─────────────────────────────────── */}
      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
        {works.map((work, i) => (
          <figure key={work.slug}>
            <button
              type="button"
              onClick={(event) => open(i, event.currentTarget)}
              aria-label={`${work.title} 크게 감상하기`}
              className="group block w-full cursor-zoom-in text-left"
            >
              <div className="art-frame transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
                <div className="relative overflow-hidden bg-wall-deep">
                  <img
                    src={work.image.src}
                    alt={work.image.alt}
                    width={work.image.width}
                    height={work.image.height}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-auto w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/[0.04]" />
                  <span className="pointer-events-none absolute right-3 bottom-3 flex translate-y-1 items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1.5 text-[10px] tracking-[0.16em] text-wall opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    확대 감상
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                      <path d="M3 9L9 3M9 3H4.5M9 3V7.5" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </span>
                </div>
              </div>
            </button>

            <figcaption className="mt-5 flex items-baseline gap-3.5 px-0.5">
              <span className="font-serif text-[11px] tracking-[0.1em] text-ink-faint tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="truncate font-serif text-[17px] leading-snug text-ink">{work.title}</h3>
                <p className="mt-1 text-[10px] tracking-[0.2em] text-ink-faint uppercase">{work.medium}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* ── 라이트박스 ───────────────────────────────────── */}
      {current && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title} 확대 감상`}
          className="fixed inset-0 z-50 flex flex-col bg-[#141210] text-[#f4efe6]"
        >
          {/* 작품 색조가 은은하게 번지는 벽 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(115% 80% at 50% 30%, ${current.tone}7a 0%, transparent 62%)`,
            }}
          />

          {/* 상단 바 */}
          <div className="relative flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-4 sm:h-16 sm:px-6 lg:px-8">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-[15px] tracking-[0.02em] text-[#f4efe6]">정은선</span>
              <span className="text-[10px] tracking-[0.28em] text-[#f4efe6]/45 uppercase">전시실</span>
            </div>

            <div className="flex items-center gap-5 sm:gap-7">
              <span className="font-serif text-[11px] tracking-[0.22em] text-[#f4efe6]/70 tabular-nums">
                {String(index! + 1).padStart(2, "0")} <span className="text-[#f4efe6]/30">/</span>{" "}
                {String(works.length).padStart(2, "0")}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="감상 화면 닫기"
                className="group flex items-center gap-2 text-[#f4efe6]/80 transition-colors hover:text-[#f4efe6]"
              >
                <span className="hidden text-[10px] tracking-[0.22em] uppercase sm:inline">Close</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-colors group-hover:border-white/50">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <path d="M1 1L11 11M11 1L1 11" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          {/* 작품 + 정보 */}
          <div className="relative flex min-h-0 flex-1 flex-col lg:flex-row">
            <div
              className="relative min-h-0 flex-1"
              onTouchStart={(event) => {
                touchStartX.current = event.changedTouches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                const start = touchStartX.current;
                const end = event.changedTouches[0]?.clientX ?? null;
                touchStartX.current = null;
                if (start === null || end === null) return;
                const delta = end - start;
                if (Math.abs(delta) > 48) step(delta < 0 ? 1 : -1);
              }}
            >
              <div className="absolute inset-0 px-3 py-4 sm:px-10 sm:py-8 lg:px-16">
                <img
                  key={current.slug}
                  src={current.image.src}
                  alt={current.image.alt}
                  width={current.image.width}
                  height={current.image.height}
                  className="h-full w-full object-contain select-none"
                />
              </div>

              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="이전 작품"
                className="absolute top-1/2 left-1 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-[#f4efe6]/85 backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/50 hover:text-white sm:left-3 sm:h-11 sm:w-11"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="다음 작품"
                className="absolute top-1/2 right-1 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/35 text-[#f4efe6]/85 backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/50 hover:text-white sm:right-3 sm:h-11 sm:w-11"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </button>
            </div>

            {/* 작품 정보란 */}
            <aside className="max-h-[42vh] shrink-0 overflow-y-auto overscroll-contain border-t border-white/10 bg-black/30 px-5 py-6 sm:px-7 lg:max-h-none lg:w-[340px] lg:border-t-0 lg:border-l lg:px-8 lg:py-10">
              <p className="text-[10px] tracking-[0.3em] text-[#f4efe6]/45 uppercase">
                작품 {String(index! + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 font-serif text-[26px] leading-tight text-[#f8f4ec] sm:text-[30px]">
                {current.title}
              </h2>
              <p className="mt-2 text-[10.5px] tracking-[0.2em] text-[#f4efe6]/55 uppercase">{current.medium}</p>

              <dl className="mt-7 space-y-3 border-t border-white/10 pt-6 text-[12px]">
                <div className="flex justify-between gap-4">
                  <dt className="tracking-[0.14em] text-[#f4efe6]/45">제작연도</dt>
                  <dd className={current.year ? "text-[#f4efe6]/85" : "text-[#f4efe6]/40"}>
                    {current.year ?? "업데이트 예정"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="tracking-[0.14em] text-[#f4efe6]/45">크기</dt>
                  <dd className={current.dimensions ? "text-[#f4efe6]/85" : "text-[#f4efe6]/40"}>
                    {current.dimensions ?? "업데이트 예정"}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 border-t border-white/10 pt-6">
                <p className="text-[10px] tracking-[0.28em] text-[#f4efe6]/45 uppercase">Curator’s Note</p>
                <p className="mt-3 text-[13px] leading-[1.9] text-[#f4efe6]/75">{current.note}</p>
              </div>

              <p className="mt-6 text-[10.5px] leading-relaxed text-[#f4efe6]/35">
                제작연도·크기·해설은 작가님 확인 후 업데이트됩니다.
              </p>

              <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="text-[10.5px] tracking-[0.18em] text-[#f4efe6]/60 uppercase transition-colors hover:text-[#f4efe6]"
                >
                  ← 이전
                </button>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {works.map((work, i) => (
                    <span
                      key={work.slug}
                      className={`h-px transition-all duration-300 ${
                        i === index ? "w-5 bg-[#f4efe6]/80" : "w-2.5 bg-[#f4efe6]/25"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="text-[10.5px] tracking-[0.18em] text-[#f4efe6]/60 uppercase transition-colors hover:text-[#f4efe6]"
                >
                  다음 →
                </button>
              </div>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
