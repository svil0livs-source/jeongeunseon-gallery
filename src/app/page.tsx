import ArtworkGallery from "@/components/ArtworkGallery";
import { artworks } from "@/data/artworks";
import { artist, artistNote, awards, exhibition, SITE_URL } from "@/data/exhibition";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `정은선 개인전 《${exhibition.title}》`,
  description:
    "정은선 작가의 아크릴화 온라인 개인전. 사과, 딸 엄마, 어느새 여기까지 — 세 점의 아크릴 원화를 원본 화질로 감상하는 온라인 갤러리.",
  url: SITE_URL,
  about: {
    "@type": "Person",
    name: artist.nameKo,
    jobTitle: "미술가",
    description: "아크릴화를 중심으로 정물과 풍경을 그리는 작가",
  },
  hasPart: artworks.map((work) => ({
    "@type": "VisualArtwork",
    name: work.title,
    artMedium: "아크릴",
    artform: "회화",
    image: `${SITE_URL}${work.image.src}`,
  })),
};

export default function Home() {
  return (
    <div id="top" className="relative min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── 헤더 ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-line/80 bg-wall/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-5 lg:h-20 lg:px-8">
          <a href="#top" className="flex items-baseline gap-2.5">
            <span className="font-serif text-[17px] tracking-[0.02em] text-ink">{artist.nameKo}</span>
            <span className="hidden text-[9px] tracking-[0.26em] text-ink-faint uppercase sm:inline">
              {artist.nameEn}
            </span>
          </a>

          <nav
            aria-label="전시 메뉴"
            className="flex items-center gap-5 text-[12px] tracking-[0.06em] text-ink-soft sm:gap-9"
          >
            <a href="#about" className="transition-colors hover:text-ink">
              전시 소개
            </a>
            <a href="#gallery" className="transition-colors hover:text-ink">
              작품
            </a>
            <a href="#notes" className="transition-colors hover:text-ink">
              작가 노트
            </a>
          </nav>

          <span className="hidden text-[9px] tracking-[0.26em] text-ink-faint uppercase md:inline">
            Online Exhibition
          </span>
        </div>
      </header>

      <main>
        {/* ── 히어로 · 전시 소개 ─────────────────────────── */}
        <section id="about" className="relative">
          <div className="mx-auto max-w-[1180px] px-5 pt-14 pb-16 lg:px-8 lg:pt-24 lg:pb-24">
            <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:grid-rows-[auto_auto] lg:items-start lg:gap-x-16 lg:gap-y-0">
              <div className="lg:col-start-1 lg:row-start-1">
                <p className="eyebrow">온라인 개인전 · 2026</p>

                <h1 className="mt-7">
                  <span className="block font-serif text-[clamp(3.1rem,7.4vw,4.9rem)] leading-[0.98] font-normal tracking-[-0.02em] text-ink">
                    {artist.nameKo}
                  </span>
                  <span className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="font-serif text-[clamp(1.15rem,2.2vw,1.55rem)] tracking-[0.22em] text-ink-soft">
                      개인전
                    </span>
                    <span className="h-px w-12 bg-line-strong" aria-hidden="true" />
                    <span className="font-serif text-[clamp(0.95rem,1.5vw,1.05rem)] tracking-[0.04em] text-ink-faint">
                      《{exhibition.title}》
                    </span>
                  </span>
                </h1>

                <p className="mt-6 text-[10.5px] tracking-[0.34em] text-ink-faint uppercase">
                  {artist.nameEn} · ACRYLIC ON CANVAS
                </p>

                <p className="mt-7 max-w-[47ch] text-[14px] leading-[1.95] text-ink-soft sm:text-[14.5px]">
                  {artist.intro}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a
                    href="#gallery"
                    className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 text-[11.5px] tracking-[0.18em] text-wall transition-colors hover:bg-sienna"
                  >
                    작품 감상하기
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </a>
                  <a
                    href="#notes"
                    className="inline-flex items-center gap-2.5 border border-line-strong px-6 py-3.5 text-[11.5px] tracking-[0.18em] text-ink-soft transition-colors hover:border-ink hover:text-ink"
                  >
                    작가 노트
                  </a>
                </div>
              </div>

              {/* 대표작 — 《딸, 엄마》 */}
              <figure className="relative mx-auto w-full max-w-[440px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[440px] lg:self-center">
                <div className="absolute -inset-x-5 -top-7 bottom-14 -z-10 bg-wall-deep/80" aria-hidden="true" />
                <div className="art-frame">
                  <img
                    src={artworks[1].image.src}
                    alt={artworks[1].image.alt}
                    width={artworks[1].image.width}
                    height={artworks[1].image.height}
                    fetchPriority="high"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="mt-5 flex items-baseline justify-between gap-4 px-0.5">
                  <span className="font-serif text-[13px] text-ink">《{artworks[1].title}》</span>
                  <span className="text-[9.5px] tracking-[0.2em] text-ink-faint uppercase">{artist.medium}</span>
                </figcaption>
              </figure>

              {/* 수상 이력 — 확정 이력으로 바로 교체할 수 있는 두 자리 */}
              <div className="lg:col-start-1 lg:row-start-2 lg:mt-12 lg:max-w-[520px]">
                <div className="border-t border-line pt-7">
                  <div className="flex items-baseline justify-between">
                    <p className="eyebrow">수상 이력 · Awards</p>
                    <span className="text-[10px] tracking-[0.2em] text-ink-faint tabular-nums">
                      {String(awards.length).padStart(2, "0")}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-4">
                    {awards.map((award, i) => (
                      <li key={i} className="grid grid-cols-[2.4rem_1fr] items-baseline gap-3">
                        <span className="font-serif text-[12px] tracking-[0.06em] text-ink-faint tabular-nums">
                          {award.pending ? String(i + 1).padStart(2, "0") : award.year}
                        </span>
                        <div className="border-b border-dashed border-line pb-3.5 last:border-b-0 last:pb-0">
                          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-snug text-ink">
                            <span className={award.pending ? "text-ink-soft" : undefined}>{award.title}</span>
                            {award.pending && (
                              <span className="rounded-full border border-line-strong px-2 py-0.5 text-[9px] tracking-[0.16em] text-ink-faint">
                                예정
                              </span>
                            )}
                          </p>
                          <p className="mt-1.5 text-[11px] leading-relaxed text-ink-faint">{award.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 출품작 한 줄 */}
            <div className="mt-16 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-line pt-6 lg:mt-24">
              <span className="eyebrow">출품작 · {String(artworks.length).padStart(2, "0")} Works</span>
              <p className="text-[12.5px] tracking-[0.02em] text-ink-soft">
                {artworks.map((work) => `《${work.title}》`).join("  ·  ")}
              </p>
            </div>
          </div>
        </section>

        {/* ── 전시실 ─────────────────────────────────────── */}
        <section id="gallery" className="border-t border-line bg-wall-deep/60">
          <div className="mx-auto max-w-[1180px] px-5 py-16 lg:px-8 lg:py-24">
            <div className="flex flex-col gap-6 border-b border-line-strong/60 pb-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow">전시실 · The Gallery</p>
                <h2 className="mt-4 font-serif text-[clamp(1.85rem,3.4vw,2.55rem)] leading-[1.25] text-ink">
                  세 점의 아크릴화
                </h2>
              </div>
              <p className="max-w-[400px] text-[12px] leading-[1.95] text-ink-soft">
                작품을 누르면 원본 화질로 크게 감상할 수 있습니다. 좌우 화살표나 스와이프로 다음 작품으로 넘어가고,
                <span className="whitespace-nowrap"> Esc</span> 키로 닫습니다.
              </p>
            </div>

            <div className="mt-12 lg:mt-16">
              <ArtworkGallery works={artworks} />
            </div>

            <p className="mt-14 text-center text-[10.5px] tracking-[0.16em] text-ink-faint">
              작품 이미지는 원본 화질로 게재되었습니다 · 무단 복제 및 배포를 금합니다
            </p>
          </div>
        </section>

        {/* ── 작가 노트 & 전시 안내 ───────────────────────── */}
        <section id="notes" className="border-t border-line">
          <div className="mx-auto grid max-w-[1180px] gap-14 px-5 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24 lg:px-8 lg:py-24">
            <div>
              <p className="eyebrow">작가 노트 · Artist’s Note</p>
              <h2 className="mt-4 font-serif text-[clamp(1.85rem,3.2vw,2.35rem)] leading-[1.35] text-ink">
                그림 앞에 오래
                <br className="sm:hidden" /> 서 있는 일
              </h2>

              <div className="mt-8 space-y-5 text-[13.5px] leading-[2] text-ink-soft">
                {artistNote.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-9 max-w-[520px] border border-dashed border-line-strong bg-wall-card/70 px-5 py-4">
                <p className="text-[10px] tracking-[0.24em] text-ink-faint uppercase">작가 노트 · Update Soon</p>
                <p className="mt-2 text-[11.5px] leading-relaxed text-ink-soft">{artistNote.pendingNote}</p>
              </div>

              <div className="mt-11 flex items-end justify-between gap-6 border-t border-line pt-7">
                <div>
                  <p className="font-serif text-[24px] leading-none text-ink">{artist.nameKo}</p>
                  <p className="mt-2.5 text-[9.5px] tracking-[0.28em] text-ink-faint uppercase">
                    {artist.nameEn} · {artist.discipline}
                  </p>
                </div>
                <span className="hidden text-[10px] tracking-[0.18em] text-ink-faint tabular-nums sm:block">2026</span>
              </div>
            </div>

            <div className="lg:pt-2">
              <div className="border border-line bg-wall-card p-7 shadow-[0_30px_60px_-50px_rgba(28,26,23,0.5)] sm:p-9">
                <p className="eyebrow">전시 안내 · Exhibition</p>
                <h3 className="mt-4 font-serif text-[19px] leading-snug text-ink">《{exhibition.title}》</h3>
                <p className="mt-1.5 text-[9.5px] tracking-[0.24em] text-ink-faint uppercase">{exhibition.titleEn}</p>

                <dl className="mt-8 divide-y divide-line border-t border-line text-[12px]">
                  {[
                    ["전시명", `정은선 개인전 《${exhibition.title}》`],
                    ["형태", exhibition.form],
                    ["매체", artist.medium],
                    ["출품", exhibition.works],
                    ["기간", exhibition.period],
                    ["문의", exhibition.contact],
                  ].map(([label, value]) => (
                    <div key={label} className="flex gap-5 py-3.5">
                      <dt className="w-[52px] shrink-0 tracking-[0.14em] text-ink-faint">{label}</dt>
                      <dd className="text-ink-soft">{value}</dd>
                    </div>
                  ))}
                </dl>

                <a
                  href="#gallery"
                  className="group mt-8 flex items-center justify-between border-t border-line pt-6 text-[11.5px] tracking-[0.16em] text-ink transition-colors hover:text-sienna"
                >
                  전시실 다시 보기
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>

              <p className="mt-5 px-1 text-[11px] leading-relaxed text-ink-faint">
                연도·크기·작품 해설과 수상 이력은 작가님 확인에 따라 순차 업데이트됩니다.
                <br className="hidden sm:block" /> 작품 추가 시 같은 전시실에 이어서 걸립니다.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ── 푸터 ─────────────────────────────────────────── */}
      <footer className="border-t border-line bg-wall">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-9 text-[10px] tracking-[0.16em] text-ink-faint uppercase lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 {artist.nameEn}. All rights reserved.</p>
          <p className="tracking-[0.08em] normal-case">정은선 · 아크릴화 온라인 개인전《{exhibition.title}》</p>
          <p>Artwork images may not be reproduced.</p>
        </div>
      </footer>
    </div>
  );
}
