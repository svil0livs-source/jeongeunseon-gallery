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
      {/* ── 전시실 — 비대칭 에디토리얼 배치 ───────────────── */}
      <div className="grid grid-cols-12 gap-x-8 gap-y-20 lg:gap-y-32">
        {works.map((work, i) => (
          <figure key={work.slug} className={`col-span-12 ${layoutFor(i)}`}>
            <button
              type="button"
              onClick={(event) => open(i, event.currentTarget)}
              aria-label={`${work.title} 크게 감상하기`}
              className="group block w-full cursor-zoom-in text-left"
            >
              <img
                src={work.image.src}
                alt={work.image.alt}
                width={work.image.width}
                height={work.image.height}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                className="hang block h-auto w-full"
              />
            </button>

            <figcaption className="mt-5 grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-t border-line pt-4">
              <span className="text-[10px] tracking-[0.2em] text-ink-mute tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-[15px] leading-snug tracking-[-0.01em] text-ink">
                {work.title}
              </h3>
              <span className="text-[9px] tracking-[0.22em] text-ink-mute uppercase">
                {work.medium}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* ── 라이트박스 — 순백 벽의 뷰어 ──────────────────── */}
      {current && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="viewer-title"
          className="viewer fixed inset-0 z-50 flex flex-col bg-paper text-ink"
        >
          {/* 상단 바 */}
          <div className="relative flex h-14 shrink-0 items-center justify-between border-b border-line px-5 sm:h-16 lg:px-10">
            <span className="text-[9.5px] tracking-[0.3em] text-ink-mute uppercase">Jeong Eun Seon</span>

            <div className="flex items-center gap-6 sm:gap-8">
              <span className="text-[10.5px] tracking-[0.22em] text-ink-soft tabular-nums">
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

          {/* 작품 + 벽 라벨 */}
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
              <div className="absolute inset-0 flex items-center justify-center px-12 py-6 sm:px-20 lg:px-14 lg:py-10">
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

            {/* 벽 라벨 */}
            <aside className="shrink-0 border-t border-line lg:flex lg:w-[336px] lg:flex-col lg:border-t-0 lg:border-l lg:px-9 lg:py-12">
              <div className="max-h-[32vh] overflow-y-auto px-5 py-5 sm:px-8 lg:max-h-none lg:overflow-visible lg:p-0">
                <h2
                  id="viewer-title"
                  aria-live="polite"
                  className="font-serif text-[17px] leading-snug tracking-[-0.01em] text-ink lg:text-[23px] lg:leading-[1.3]"
                >
                  {current.title}
                </h2>
                <p className="mt-2 text-[9px] tracking-[0.24em] text-ink-mute uppercase">
                  {current.medium}
                </p>

                {(current.year || current.dimensions) && (
                  <dl className="mt-6 border-t border-line text-[11px] lg:mt-7">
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

                <p className="mt-5 max-w-[48ch] text-[11.5px] leading-[1.95] text-ink-soft lg:mt-8 lg:text-[12px] lg:leading-[2.05]">
                  {current.note}
                </p>
              </div>

              <p className="mt-auto hidden pt-10 text-[9px] tracking-[0.24em] text-ink-mute uppercase lg:block">
                ← → · Esc
              </p>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
