"use client";

import { useEffect, useRef, useState } from "react";
import ArtworkGallery from "@/components/ArtworkGallery";
import PaperGallery from "@/components/PaperGallery";
import { artworks } from "@/data/artworks";
import { acrylics } from "@/data/acrylics";
import { journal, sketchbook } from "@/data/paperworks";

type CategoryId = "acrylic" | "sketchbook" | "journal";
type FilterId = "all" | CategoryId;

const pad = (n: number) => String(n).padStart(2, "0");

const categories: {
  id: CategoryId;
  order: string;
  labelKo: string;
  labelEn: string;
  count: number;
  lead: string;
}[] = [
  {
    id: "acrylic",
    order: "01",
    labelKo: "아크릴 원화",
    labelEn: "Acrylic Works",
    count: artworks.length + acrylics.length,
    lead: "대표작 네 점과 함께 그려 온 아크릴화 스물한 점입니다. 작품을 누르면 원화를 크게 보실 수 있습니다.",
  },
  {
    id: "sketchbook",
    order: "02",
    labelKo: "어반 스케치 · 수채",
    labelEn: "Sketchbook & Watercolor",
    count: sketchbook.length,
    lead: "연필과 펜, 수채로 남긴 스물다섯 장입니다. 카드를 누르면 손글씨 메모까지 크게 보실 수 있습니다.",
  },
  {
    id: "journal",
    order: "03",
    labelKo: "여행기 · 일기",
    labelEn: "Travel & Daily Journal",
    count: journal.length,
    lead: "여행지와 일상에서 붙이고 그린 다섯 권의 기록입니다. 펼침면을 누르면 크게 보실 수 있습니다.",
  },
];

const totalCount = categories.reduce((sum, category) => sum + category.count, 0);

const filters: { id: FilterId; order: string; labelKo: string; labelEn: string; count: number }[] = [
  { id: "all", order: "전체", labelKo: "전체 작품", labelEn: "All Works", count: totalCount },
  ...categories.map((category) => ({
    id: category.id as FilterId,
    order: category.order,
    labelKo: category.labelKo,
    labelEn: category.labelEn,
    count: category.count,
  })),
];

const isCategory = (value: string): value is CategoryId =>
  value === "acrylic" || value === "sketchbook" || value === "journal";

export default function WorksTabs() {
  const [active, setActive] = useState<FilterId>("all");
  // 버튼을 눌렀을 때만 해당 섹션으로 이동한다(첫 진입·해시 진입 포함).
  const pendingScroll = useRef<FilterId | null>(null);

  useEffect(() => {
    if (pendingScroll.current === null) return;
    const target = pendingScroll.current;
    pendingScroll.current = null;
    const element = document.getElementById(target === "all" ? "works-list" : target);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [active]);

  // 주소의 #acrylic · #sketchbook · #journal · #works 로 바로 열 수 있게
  useEffect(() => {
    const readHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (isCategory(hash)) {
        pendingScroll.current = hash;
        setActive(hash);
      } else if (hash === "works") {
        pendingScroll.current = "all";
        setActive("all");
      }
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const scrollTo = (id: FilterId) => {
    const element = document.getElementById(id === "all" ? "works-list" : id);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const select = (id: FilterId) => {
    // 이미 고른 분류를 다시 누르면 그 섹션 처음으로 돌아간다.
    if (id === active) {
      scrollTo(id);
      return;
    }
    pendingScroll.current = id;
    setActive(id);
    window.history.replaceState(null, "", id === "all" ? "#works" : `#${id}`);
  };

  const visible = categories.filter((category) => active === "all" || category.id === active);

  return (
    <div>
      {/* ── 큰 한글 버튼 — 분류를 고르거나, 그냥 내려도 전부 보입니다 ── */}
      <div className="sticky top-16 z-30 -mx-6 border-y border-line bg-paper/95 px-6 py-3 backdrop-blur-md sm:-mx-8 sm:px-8 lg:top-[76px] lg:-mx-12 lg:px-12 lg:py-4">
        <nav
          aria-label="작품 분류"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-2.5"
        >
          {filters.map((filter) => {
            const selected = filter.id === active;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={selected}
                onClick={() => select(filter.id)}
                className={`group flex min-h-[58px] flex-col justify-center gap-1 border px-3.5 py-2.5 text-left transition-colors sm:min-h-[72px] sm:px-4 sm:py-3 ${
                  selected
                    ? "border-ink bg-ink text-paper"
                    : "border-line-strong bg-paper text-ink hover:border-ink hover:bg-bone"
                }`}
              >
                <span className="flex items-baseline justify-between gap-2">
                  <span
                    className={`text-[10px] tracking-[0.18em] tabular-nums ${
                      selected ? "text-paper/65" : "text-ink-mute"
                    }`}
                  >
                    {filter.order}
                  </span>
                  <span
                    className={`text-[10.5px] tabular-nums ${
                      selected ? "text-paper/65" : "text-ink-mute"
                    }`}
                  >
                    {filter.count}점
                  </span>
                </span>

                <span className="text-[14px] leading-[1.32] font-medium tracking-[-0.01em] break-keep sm:text-[15.5px]">
                  {filter.labelKo}
                </span>

                <span
                  className={`hidden text-[9px] tracking-[0.16em] uppercase sm:block ${
                    selected ? "text-paper/45" : "text-ink-mute/80"
                  }`}
                >
                  {filter.labelEn}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <p className="mt-7 text-[13px] leading-[2] text-ink-soft sm:text-[13.5px]">
        {active === "all" ? (
          <>
            지금은 <strong className="font-medium text-ink">전체 작품 {totalCount}점</strong>이 순서대로 모두
            보입니다. 그냥 아래로 내려 감상하시고, 보고 싶은 분류가 있으면 위의 버튼을 눌러 주세요.
          </>
        ) : (
          <>
            <strong className="font-medium text-ink">
              {categories.find((category) => category.id === active)?.labelKo}{" "}
              {categories.find((category) => category.id === active)?.count}점
            </strong>
            만 보고 있습니다. 전체 작품을 보시려면 위의 <strong className="font-medium text-ink">전체 작품</strong>{" "}
            버튼을 눌러 주세요.
          </>
        )}
      </p>

      {/* ── 섹션 — 고른 분류만, '전체'면 01 → 02 → 03 순서로 ────── */}
      <div id="works-list" className="scroll-mt-[13.5rem] lg:scroll-mt-[11.5rem]">
        <div className="mt-10 space-y-24 sm:mt-12 lg:mt-16 lg:space-y-36">
          {visible.map((category) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-title`}
              className="scroll-mt-[13.5rem] lg:scroll-mt-[11.5rem]"
            >
              <header className="border-t border-ink pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
                  <p className="eyebrow">{category.labelEn}</p>
                  <p className="text-[12px] tracking-[0.1em] text-ink-mute tabular-nums">
                    {category.count}점
                  </p>
                </div>

                <h3
                  id={`${category.id}-title`}
                  className="mt-3 flex items-baseline gap-3 font-serif text-[clamp(1.75rem,4.4vw,2.6rem)] leading-[1.18] tracking-[-0.03em] text-ink"
                >
                  <span className="display text-[clamp(0.95rem,1.6vw,1.25rem)] tracking-[0.14em] text-ink-mute tabular-nums">
                    {category.order}
                  </span>
                  {category.labelKo}
                </h3>

                <p className="mt-4 max-w-[52ch] text-[13px] leading-[2] text-ink-soft">
                  {category.lead}
                </p>
              </header>

              <div className="mt-10 lg:mt-14">
                {category.id === "acrylic" && (
                  <div>
                    <ArtworkGallery works={artworks} />

                    {/* ── 추가 아크릴화 — 미술관 그리드 ───────────────── */}
                    <div className="mt-20 lg:mt-28">
                      <div className="flex items-baseline justify-between gap-6 border-t border-line pt-4">
                        <p className="eyebrow">More Acrylic Works</p>
                        <p className="eyebrow tabular-nums">
                          {pad(acrylics.length)} Paintings
                        </p>
                      </div>

                      <p className="mt-5 max-w-[52ch] text-[12.5px] leading-[2] text-ink-soft">
                        파도와 숲, 밤하늘과 아이들 — 대표작 너머에 쌓여 온 아크릴화 스물한 점입니다.
                        카드를 누르면 손끝의 붓질까지 크게 감상하실 수 있습니다.
                      </p>

                      <div className="mt-10 lg:mt-14">
                        <PaperGallery
                          works={acrylics}
                          variant="grid"
                          startAt={artworks.length + 1}
                          collectionLabel="Acrylic Works"
                          fit="contain"
                          aspectClass="aspect-square"
                        />
                      </div>
                    </div>
                  </div>
                )}
                {category.id === "sketchbook" && (
                  <PaperGallery works={sketchbook} variant="grid" />
                )}
                {category.id === "journal" && <PaperGallery works={journal} variant="journal" />}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
