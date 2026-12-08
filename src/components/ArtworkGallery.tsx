"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { layoutFor, type Artwork } from "@/data/artworks";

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
        // 뷰어 안에서만 초점이 돌도록 한다.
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

  // 뷰어를 열면 나머지 작품을 미리 받아 두어 넘길 때 비지 않게 한다.
  useEffect(() => {
    if (index === null) return;
    works.forEach((work) => {
      const image = new window.Image();
      image.src = work.image.src;
    });
  }, [index, works]);

  const current = index === null ? null : works[index];

  return (
    <>
      {/* ── 전시실 — 한 점씩 마주 보는 에디토리얼 배치 ─────────── */}
      <div className="space-y-24 lg:space-y-32">
        {works.map((work, i) => (
          <figure key={work.slug} className="grid grid-cols-12">
            <div className={`col-span-12 ${layoutFor(i)}`}>
              <button
                type="button"
                onClick={(event) => open(i, event.currentTarget)}
                aria-label={
                  work.note.length > 0
                    ? `${work.title} — 작가의 글과 함께 크게 감상하기`
                    : `${work.title} — 원화 크게 감상하기`
                }
                className="group block w-full cursor-zoom-in"
              >
                <img
                  src={work.image.src}
                  alt={work.image.alt}
                  width={work.image.width}
                  height={work.image.height}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className="hang block h-auto w-full transition-opacity duration-500 group-hover:opacity-95"
                />
              </button>

              <figcaption className="mt-6 lg:mt-7">
                <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
                  <span className="text-[9px] tracking-[0.26em] text-ink-mute tabular-nums">
                    {String(i + 1).padStart(2, "0")} / {String(works.length).padStart(2, "0")}
                  </span>
                  <span className="text-[8.5px] tracking-[0.24em] text-ink-mute uppercase">
                    {work.medium}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-[clamp(1.65rem,2.4vw,2.15rem)] leading-[1.25] tracking-[-0.025em] text-ink">
                  {work.title}
                </h3>

                {work.excerpt && (
                  <p className="mt-4 max-w-[34ch] font-serif text-[14px] leading-[1.95] text-ink-soft lg:text-[14.5px]">
                    {work.excerpt}
                  </p>
                )}

                <button
                  type="button"
                  onClick={(event) => open(i, event.currentTarget)}
                  className="group mt-6 inline-flex items-center gap-3 border-b border-line-strong pb-1.5 text-[9px] tracking-[0.24em] text-ink uppercase transition-colors hover:border-ink"
                >
                  <span>{work.note.length > 0 ? "작가의 글 읽기" : "크게 감상하기"}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </figcaption>
            </div>
          </figure>
        ))}
      </div>

      {/* ── 뷰어 — 순백 화면 + 작가의 글 ───────────────────── */}
      {current && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="viewer-title"
          className="viewer fixed inset-0 z-[60] flex flex-col bg-paper text-ink"
        >
          <div className="relative flex h-14 shrink-0 items-center justify-between border-b border-line px-5 sm:h-16 lg:px-10">
            <span className="text-[9px] tracking-[0.3em] text-ink-mute uppercase sm:text-[9.5px]">
              Jeong Eun Seon
            </span>

            <div className="flex items-center gap-6 sm:gap-8">
              <span className="text-[10px] tracking-[0.22em] text-ink-soft tabular-nums">
                {String(index! + 1).padStart(2, "0")}
                <span className="mx-1.5 text-ink-mute">/</span>
                {String(works.length).padStart(2, "0")}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="감상 화면 닫기"
                className="group flex h-9 w-9 items-center justify-center text-ink-soft transition-colors hover:text-ink"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 flex-col lg:flex-row">
            <div
              className="relative h-[52svh] min-h-[260px] shrink-0 lg:h-auto lg:min-h-0 lg:flex-1"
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
              <div className="absolute inset-0 flex items-center justify-center px-9 py-4 sm:px-20 lg:px-16 lg:py-12">
                <img
                  key={current.slug}
                  src={current.image.src}
                  alt={current.image.alt}
                  width={current.image.width}
                  height={current.image.height}
                  className="plate hang max-h-full max-w-full object-contain select-none"
                />
              </div>

              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="이전 작품"
                className="absolute top-1/2 left-1 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-ink-mute transition-colors hover:text-ink sm:left-3"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M12.5 3.5L6 10L12.5 16.5" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="다음 작품"
                className="absolute top-1/2 right-1 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-ink-mute transition-colors hover:text-ink sm:right-3"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M7.5 3.5L14 10L7.5 16.5" stroke="currentColor" strokeWidth="1" />
                </svg>
              </button>
            </div>

            {/* 작가의 글 */}
            <aside className="min-h-0 flex-1 overflow-y-auto border-t border-line lg:w-[408px] lg:flex-none lg:border-t-0 lg:border-l">
              <div className="px-6 py-8 sm:px-10 lg:px-10 lg:py-12">
                <p className="text-[9px] tracking-[0.26em] text-ink-mute tabular-nums uppercase">
                  {String(index! + 1).padStart(2, "0")} — Work
                </p>

                <h2
                  id="viewer-title"
                  aria-live="polite"
                  className="mt-3 font-serif text-[22px] leading-snug tracking-[-0.025em] text-ink lg:text-[25px]"
                >
                  {current.title}
                </h2>
                <p className="mt-2 text-[9px] tracking-[0.24em] text-ink-mute uppercase">
                  {current.medium}
                </p>

                {(current.year || current.dimensions) && (
                  <dl className="mt-6 border-t border-line text-[11px]">
                    {current.year && (
                      <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
                        <dt className="text-[9.5px] tracking-[0.1em] text-ink-mute">제작연도</dt>
                        <dd className="text-ink-soft tabular-nums">{current.year}</dd>
                      </div>
                    )}
                    {current.dimensions && (
                      <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
                        <dt className="text-[9.5px] tracking-[0.1em] text-ink-mute">크기</dt>
                        <dd className="text-ink-soft tabular-nums">{current.dimensions}</dd>
                      </div>
                    )}
                  </dl>
                )}

                {current.note.length > 0 && (
                  <div className="mt-7 border-t border-ink pt-5">
                    <p className="text-[9px] tracking-[0.26em] text-ink-mute uppercase">
                      작가의 글
                    </p>
                    <div className="mt-4 space-y-4 text-[13px] leading-[2.05] text-ink-soft lg:text-[12.5px]">
                      {current.note.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <p className="hidden px-10 pb-8 text-[9px] tracking-[0.24em] text-ink-mute uppercase lg:block">
                ← → · Esc
              </p>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
