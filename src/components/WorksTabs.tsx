"use client";

import { useEffect, useState } from "react";
import ArtworkGallery from "@/components/ArtworkGallery";
import PaperGallery from "@/components/PaperGallery";
import { artworks } from "@/data/artworks";
import { acrylics } from "@/data/acrylics";
import { journal, sketchbook } from "@/data/paperworks";

type TabId = "acrylic" | "sketchbook" | "journal";

const pad = (n: number) => String(n).padStart(2, "0");

const tabs: {
  id: TabId;
  label: string;
  labelKo: string;
  count: number;
}[] = [
  { id: "acrylic", label: "Acrylic Works", labelKo: "아크릴 원화", count: artworks.length + acrylics.length },
  {
    id: "sketchbook",
    label: "Sketchbook & Watercolor",
    labelKo: "어반 스케치 · 수채",
    count: sketchbook.length,
  },
  {
    id: "journal",
    label: "Travel & Daily Journal",
    labelKo: "여행기 · 일기",
    count: journal.length,
  },
];

const leads: Record<TabId, string> = {
  acrylic:
    "대표작 네 점과 그동안 그려 온 아크릴화 스물한 점. 작품을 누르면 원화를 크게 감상하실 수 있습니다.",
  sketchbook:
    "그날 앉았던 자리에서 그린 것들. 연필과 펜, 수채로 남긴 스물다섯 장의 어반 스케치 — 카드를 누르면 손글씨 메모까지 확대해 보실 수 있습니다.",
  journal:
    "여행지와 일상에서 붙이고 그린 다섯 권의 페이지. 펼침면을 눌러 지도와 사진, 손글씨를 크게 감상하실 수 있습니다.",
};

const isTabId = (value: string): value is TabId =>
  value === "acrylic" || value === "sketchbook" || value === "journal";

export default function WorksTabs() {
  const [active, setActive] = useState<TabId>("acrylic");

  // 주소의 #sketchbook / #journal 로 바로 열 수 있게 (탭을 눌러도 주소에 남습니다)
  useEffect(() => {
    const readHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!isTabId(hash)) return;
      setActive(hash);
      document.getElementById("works")?.scrollIntoView();
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const select = (id: TabId) => {
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  const move = (direction: 1 | -1) => {
    const current = tabs.findIndex((tab) => tab.id === active);
    const next = tabs[(current + direction + tabs.length) % tabs.length];
    select(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <div>
      {/* ── 미니멀 헤어라인 탭 (모바일은 세 줄, 데스크톱은 한 줄) ── */}
      <div className="border-y border-line">
        <div
          role="tablist"
          aria-label="작품 분류"
          className="flex flex-col divide-y divide-line sm:flex-row sm:divide-y-0"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              move(1);
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(-1);
            }
          }}
        >
          {tabs.map((tab) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(tab.id)}
                className={`group relative flex shrink-0 items-baseline gap-3 border-l-2 py-4 pr-2 pl-3 text-left transition-colors sm:border-l-0 sm:px-7 sm:py-6 sm:pr-7 sm:pl-3 sm:first:pl-0 lg:px-9 ${
                  selected
                    ? "border-l-ink text-ink"
                    : "border-l-transparent text-ink-mute hover:text-ink-soft"
                }`}
              >
                <span className="text-[9px] tracking-[0.24em] tabular-nums">
                  {pad(tab.count)}
                </span>

                {/* 모바일 — 한 줄로 */}
                <span className="whitespace-nowrap text-[10px] tracking-[0.2em] uppercase sm:hidden">
                  {tab.label}
                </span>
                <span className="ml-auto whitespace-nowrap text-[9.5px] tracking-[0.06em] text-ink-mute sm:hidden">
                  {tab.labelKo}
                </span>

                {/* 데스크톱 — 영문 + 한글 두 줄 */}
                <span className="hidden flex-col sm:flex">
                  <span className="whitespace-nowrap text-[10.5px] tracking-[0.2em] uppercase">
                    {tab.label}
                  </span>
                  <span
                    className={`mt-1 whitespace-nowrap text-[9.5px] tracking-[0.06em] ${
                      selected ? "text-ink-mute" : "text-ink-mute/70"
                    }`}
                  >
                    {tab.labelKo}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 hidden h-px origin-left bg-ink transition-transform duration-500 sm:block ${
                    selected ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 max-w-[58ch] text-[11.5px] leading-[2] text-ink-soft sm:mt-7">
        {leads[active]}
      </p>

      {/* ── 패널 ─────────────────────────────────────────── */}
      <div className="mt-10 sm:mt-12 lg:mt-16">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            hidden={tab.id !== active}
          >
            {tab.id === "acrylic" && (
              <div>
                <ArtworkGallery works={artworks} />

                {/* ── 추가 아크릴화 — 미술관 그리드 ───────────────── */}
                <div className="mt-24 lg:mt-32">
                  <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-4">
                    <p className="eyebrow">More Acrylic Works</p>
                    <p className="eyebrow tabular-nums">
                      {String(acrylics.length).padStart(2, "0")} Paintings
                    </p>
                  </div>

                  <p className="mt-6 max-w-[52ch] text-[11.5px] leading-[2] text-ink-soft">
                    파도와 숲, 밤하늘과 아이들 — 대표작 너머에 쌓여 온 아크릴화 스물한 점입니다.
                    카드를 누르면 손끝의 붓질까지 확대해 감상하실 수 있습니다.
                  </p>

                  <div className="mt-12 lg:mt-16">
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
            {tab.id === "sketchbook" && <PaperGallery works={sketchbook} variant="grid" />}
            {tab.id === "journal" && <PaperGallery works={journal} variant="journal" />}
          </div>
        ))}
      </div>
    </div>
  );
}
