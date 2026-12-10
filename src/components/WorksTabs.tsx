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
      {/* ── 분류 탭 — 얇은 헤어라인 위에 놓인 텍스트. 그냥 내려도 전부 보입니다 ── */}
      <div className="z-30 -mx-6 border-y border-line bg-paper/95 px-6 backdrop-blur-md sm:sticky sm:top-16 sm:-mx-8 sm:px-8 lg:top-[76px] lg:-mx-12 lg:px-12">
        <nav
          aria-label="작품 분류"
          className="flex flex-wrap items-baseline gap-x-7 gap-y-0.5 py-1 sm:gap-x-11 lg:gap-x-14"
        >
          {filters.map((filter) => {
            const selected = filter.id === active;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={selected}
                onClick={() => select(filter.id)}
                className={`group flex shrink-0 items-baseline gap-2 py-3 text-left transition-colors ${
                  selected ? "text-ink" : "text-ink-mute hover:text-ink-soft"
                }`}
              >
                <span
                  className={`text-[9px] tracking-[0.2em] tabular-nums transition-opacity ${
                    selected ? "opacity-70" : "opacity-45"
                  } ${filter.id === "all" ? "hidden sm:inline" : ""}`}
                >
                  {filter.order}
                </span>

                <span className="flex items-baseline gap-1.5 pb-[3px]">
                  <span
                    className={`border-b font-serif text-[14.5px] leading-[1.25] tracking-[-0.01em] break-keep transition-colors sm:text-[16px] lg:text-[17px] ${
                      selected ? "border-ink" : "border-transparent group-hover:border-line-strong"
                    }`}
                  >
                    {filter.labelKo}
                  </span>

                  <span
                    className={`text-[9.5px] tabular-nums transition-opacity ${
                      selected ? "opacity-55" : "opacity-70"
                    }`}
                  >
                    {filter.count}
                  </span>
                </span>

                <span className="sr-only">점</span>
              </button>
            );
          })}
        </nav>
      </div>

      {active !== "all" && (
        <p className="mt-6 flex flex-wrap items-baseline gap-x-2 text-[11.5px] leading-[1.9] tracking-[0.01em] text-ink-mute">
          <span>
            {categories.find((category) => category.id === active)?.labelKo}{" "}
            {categories.find((category) => category.id === active)?.count}점만 보는 중입니다.
          </span>
          <button
            type="button"
            onClick={() => select("all")}
            className="underline decoration-line-strong underline-offset-[5px] transition-colors hover:text-ink"
          >
            전체 {totalCount}점 모두 보기
          </button>
        </p>
      )}

      {/* ── 섹션 — 고른 분류만, '전체'면 01 → 02 → 03 순서로 ────── */}
      <div id="works-list" className="scroll-mt-24 sm:scroll-mt-[7.5rem] lg:scroll-mt-[8.5rem]">
        <div className="mt-10 space-y-24 sm:mt-12 lg:mt-16 lg:space-y-36">
          {visible.map((category) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-title`}
              className="scroll-mt-24 sm:scroll-mt-[7.5rem] lg:scroll-mt-[8.5rem]"
            >
              <header className="border-t border-ink pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
                  <p className="eyebrow">
                    <span className="tabular-nums">{category.order}</span>
                    <span className="mx-2 opacity-40">·</span>
                    {category.labelEn}
                  </p>
                  <p className="text-[12px] tracking-[0.1em] text-ink-mute tabular-nums">
                    {category.count}점
                  </p>
                </div>

                <h3
                  id={`${category.id}-title`}
                  className="mt-3 font-serif text-[clamp(1.75rem,4.4vw,2.6rem)] leading-[1.18] tracking-[-0.03em] text-ink"
                >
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
