"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PaperWork } from "@/data/paperworks";

type Props = {
  works: PaperWork[];
  /** grid = 미술관 도록형 다중 열 · journal = 펼침면이 살아나는 1~2열 */
  variant: "grid" | "journal";
  /** 그리드 번호를 이어서 매길 때의 시작 번호 (기본 1) */
  startAt?: number;
  /** 라이트박스 상단에 보이는 소장 이름 */
  collectionLabel?: string;
  /** 카드 안에서 그림을 채울지(cover) 온전히 담을지(contain) */
  fit?: "cover" | "contain";
  /** 카드의 세로 비율 클래스 */
  aspectClass?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function PaperGallery({
  works,
  variant,
  startAt = 1,
  collectionLabel = "Sketchbook & Journal",
  fit = "cover",
  aspectClass = "aspect-[4/5]",
}: Props) {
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
      setIndex((current) =>
        current === null ? current : (current + direction + works.length) % works.length,
      );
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

  // 넘길 다음/이전 장을 미리 받아 둔다.
  useEffect(() => {
    if (index === null) return;
    [index + 1, index - 1].forEach((i) => {
      const work = works[(i + works.length) % works.length];
      const image = new window.Image();
      image.src = work.image.src;
    });
  }, [index, works]);

  const current = index === null ? null : works[index];

  return (
    <>
      {variant === "grid" ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {works.map((work, i) => (
            <figure key={work.slug} className="group">
              <button
                type="button"
                onClick={(event) => open(i, event.currentTarget)}
                aria-label={`${work.title} — 크게 감상하기`}
                className="block w-full cursor-zoom-in text-left"
              >
                <div className="relative overflow-hidden bg-bone">
                  <img
                    src={work.image.thumb}
                    alt={work.image.alt}
                    width={work.image.width}
                    height={work.image.height}
                    loading={i < 6 ? "eager" : "lazy"}
                    decoding="async"
                    className={`block w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.02] ${aspectClass} ${
                      fit === "contain" ? "object-contain" : "object-cover"
                    }`}
                  />
                  <span className="pointer-events-none absolute inset-0 bg-onyx/0 transition-colors duration-500 group-hover:bg-onyx/[0.04]" />
                </div>

                <figcaption className="mt-4 lg:mt-5">
                  <div className="flex items-baseline justify-between gap-3 border-t border-line pt-3">
                    <span className="text-[9px] tracking-[0.26em] text-ink-mute tabular-nums">
                      {pad(startAt + i)}
                    </span>
                    <span className="text-[8.5px] text-ink-mute opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      View
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-[14px] leading-snug tracking-[-0.02em] text-ink sm:mt-3 sm:text-[16.5px] lg:text-[18px]">
                    {work.title}
                  </h3>
                  <p className="mt-1 text-[8.5px] leading-relaxed tracking-[0.04em] text-ink-mute sm:mt-1.5 sm:text-[9.5px]">
                    {work.subtitle}
                  </p>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {works.map((work, i) => (
            <figure key={work.slug} className="group">
              <button
                type="button"
                onClick={(event) => open(i, event.currentTarget)}
                aria-label={`${work.title} — 크게 감상하기`}
                className="block w-full cursor-zoom-in text-left"
              >
                <div className="relative overflow-hidden bg-bone">
                  <img
                    src={work.image.thumb}
                    alt={work.image.alt}
                    width={work.image.width}
                    height={work.image.height}
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className="block h-auto w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.015]"
                  />
                </div>

                <figcaption className="mt-5 lg:mt-6">
                  <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
                    <span className="text-[9px] tracking-[0.26em] text-ink-mute tabular-nums">
                      {pad(i + 1)} / {pad(works.length)}
                    </span>
                    <span className="text-[8.5px] tracking-[0.22em] text-ink-mute uppercase">
                      Spread
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-[clamp(1.3rem,2vw,1.6rem)] leading-snug tracking-[-0.025em] text-ink">
                    {work.title}
                  </h3>
                  <p className="mt-1.5 text-[10px] tracking-[0.18em] text-ink-mute uppercase">
                    {work.subtitle}
                  </p>
                  {work.note && (
                    <p className="mt-4 max-w-[46ch] font-serif text-[13px] leading-[1.95] text-ink-soft">
                      {work.note}
                    </p>
                  )}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      )}

      {/* ── 라이트박스 ─────────────────────────────────────── */}
      {current && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="paper-viewer-title"
          className="viewer fixed inset-0 z-[60] flex flex-col bg-paper text-ink"
        >
          <div className="relative flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line px-5 sm:h-16 lg:px-10">
            <span className="truncate text-[9px] tracking-[0.3em] text-ink-mute uppercase sm:text-[9.5px]">
              {collectionLabel}
            </span>

            <div className="flex shrink-0 items-center gap-6 sm:gap-8">
              <span className="text-[10px] tracking-[0.22em] text-ink-soft tabular-nums">
                {pad(startAt + index!)}
                <span className="mx-1.5 text-ink-mute">/</span>
                {pad(startAt + works.length - 1)}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="감상 화면 닫기"
                className="flex h-9 w-9 items-center justify-center text-ink-soft transition-colors hover:text-ink"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 flex-col">
            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-16 sm:py-8 lg:px-20"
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
              <img
                key={current.slug}
                src={current.image.src}
                alt={current.image.alt}
                width={current.image.width}
                height={current.image.height}
                className="plate max-h-full max-w-full object-contain select-none"
              />

              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="이전 작품"
                className="absolute top-1/2 left-0 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-ink-mute transition-colors hover:text-ink sm:left-2"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M12.5 3.5L6 10L12.5 16.5" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="다음 작품"
                className="absolute top-1/2 right-0 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-ink-mute transition-colors hover:text-ink sm:right-2"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M7.5 3.5L14 10L7.5 16.5" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
            </div>

            <div className="shrink-0 border-t border-line px-6 py-5 sm:px-10 lg:px-16">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <div className="min-w-0">
                  <h2
                    id="paper-viewer-title"
                    aria-live="polite"
                    className="font-serif text-[18px] leading-snug tracking-[-0.02em] text-ink sm:text-[21px]"
                  >
                    {current.title}
                  </h2>
                  <p className="mt-1 text-[9.5px] tracking-[0.2em] text-ink-mute uppercase">
                    {current.year ? `${current.year} · ${current.subtitle}` : current.subtitle}
                  </p>
                </div>
                <p className="hidden shrink-0 text-[9px] tracking-[0.24em] text-ink-mute uppercase sm:block">
                  ← → · Esc
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
