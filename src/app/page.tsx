import ArtworkGallery from "@/components/ArtworkGallery";
import { artworks } from "@/data/artworks";
import { artist, artistNote, awards, exhibition, SITE_URL } from "@/data/exhibition";

const heroWork = artworks[1] ?? artworks[0];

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
    <div id="top" className="min-h-screen bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── 헤더 ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur-[3px]">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-6 px-6 lg:h-[72px] lg:px-12">
          <a
            href="#top"
            className="text-[10px] tracking-[0.3em] text-ink uppercase sm:text-[11px] sm:tracking-[0.34em]"
          >
            Jeong Eun Seon
          </a>

          <nav
            aria-label="전시 메뉴"
            className="flex items-center gap-6 text-[11.5px] tracking-[0.12em] text-ink-soft sm:gap-9"
          >
            <a href="#exhibition" className="transition-colors hover:text-ink">
              전시
            </a>
            <a href="#works" className="transition-colors hover:text-ink">
              작품
            </a>
            <a href="#artist" className="transition-colors hover:text-ink">
              작가
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* ── 전시 · 히어로 ───────────────────────────────── */}
        <section id="exhibition">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
            <div className="flex items-baseline justify-between gap-6 border-b border-line pt-6 pb-4">
              <p className="eyebrow">
                <span className="sm:hidden">Solo Exhibition</span>
                <span className="hidden sm:inline">Solo Exhibition · Acrylic on Canvas</span>
              </p>
              <p className="eyebrow tabular-nums">2026</p>
            </div>

            <div className="grid grid-cols-12 gap-y-12 pt-8 pb-16 lg:gap-x-8 lg:pt-8 lg:pb-20">
              <div className="col-span-12 flex flex-col lg:col-span-6">
                <h1 className="font-serif text-[clamp(3.4rem,8.4vw,6.6rem)] leading-[0.94] tracking-[-0.03em] text-ink">
                  {artist.nameKo}
                </h1>

                <p className="mt-6 font-serif text-[clamp(1.45rem,2.9vw,2.3rem)] leading-[1.2] tracking-[-0.03em] text-ink">
                  {exhibition.title}
                </p>
                <p className="mt-3 text-[9.5px] tracking-[0.3em] text-ink-mute uppercase">
                  {exhibition.titleEn}
                </p>

                <p className="mt-9 max-w-[44ch] text-[13px] leading-[2.05] text-ink-soft lg:mt-12 lg:text-[13.5px]">
                  {artist.intro}
                </p>

                <div className="mt-12 lg:mt-auto lg:pt-14">
                  <dl className="max-w-[440px] border-t border-line text-[11.5px]">
                    {[
                      ["출품", exhibition.works],
                      ["매체", artist.medium],
                      ["전시", `${exhibition.form} · ${exhibition.period}`],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="flex items-baseline gap-6 border-b border-line py-2.5"
                      >
                        <dt className="w-[3rem] shrink-0 text-[10px] tracking-[0.1em] text-ink-mute">
                          {label}
                        </dt>
                        <dd className="text-ink-soft">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <a
                    href="#works"
                    className="group mt-6 inline-flex items-baseline gap-3 text-[10px] tracking-[0.22em] text-ink uppercase"
                  >
                    <span className="border-b border-line-strong pb-1 transition-colors group-hover:border-ink">
                      작품 감상하기
                    </span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-y-0.5"
                    >
                      ↓
                    </span>
                  </a>
                </div>
              </div>

              {/* 대표작 《딸, 엄마》 — 벽에 그대로 걸린 듯 */}
              <figure className="col-span-12 lg:col-span-5 lg:col-start-8 lg:max-w-[400px] lg:justify-self-end">
                <a
                  href="#works"
                  aria-label={`${heroWork.title} — 전시실에서 보기`}
                  className="block"
                >
                  <img
                    src={heroWork.image.src}
                    alt={heroWork.image.alt}
                    width={heroWork.image.width}
                    height={heroWork.image.height}
                    fetchPriority="high"
                    className="hang block h-auto w-full"
                  />
                </a>

                <figcaption className="mt-5 grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 border-t border-line pt-4">
                  <span className="text-[10px] tracking-[0.2em] text-ink-mute tabular-nums">02</span>
                  <span className="font-serif text-[15px] tracking-[-0.01em] text-ink">
                    {heroWork.title}
                  </span>
                  <span className="text-[9px] tracking-[0.22em] text-ink-mute uppercase">
                    {heroWork.medium}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ── 작품 ─────────────────────────────────────────── */}
        <section id="works" className="mx-auto max-w-[1440px] px-6 pt-20 pb-24 lg:px-12 lg:pt-28 lg:pb-32">
          <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-4">
            <p className="eyebrow">02 — Works</p>
            <p className="eyebrow tabular-nums">03 Pieces</p>
          </div>

          <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-7 lg:mt-16">
            <h2 className="col-span-12 font-serif text-[clamp(2.1rem,4.2vw,3.35rem)] leading-[1.12] text-ink lg:col-span-7">
              세 점의 아크릴화
            </h2>
            <p className="col-span-12 max-w-[40ch] text-[11.5px] leading-[2] text-ink-soft lg:col-span-4 lg:col-start-9 lg:justify-self-end">
              작품을 누르면 원본 화질로 크게 감상할 수 있습니다. 좌우 방향키와 스와이프로 넘기고 ESC 키로
              닫습니다.
            </p>
          </div>

          <div className="mt-16 lg:mt-24">
            <ArtworkGallery works={artworks} />
          </div>
        </section>

        {/* ── 작가 ─────────────────────────────────────────── */}
        <section id="artist" className="bg-paper-soft">
          <div className="mx-auto max-w-[1440px] px-6 py-20 lg:px-12 lg:py-28">
            <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-4">
              <p className="eyebrow">03 — Artist</p>
              <p className="eyebrow">{artist.nameEn}</p>
            </div>

            <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-14 lg:mt-16">
              <div className="col-span-12 lg:col-span-6">
                <h2 className="font-serif text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.15] text-ink">
                  {artist.nameKo}
                </h2>
                <p className="mt-3 text-[9px] tracking-[0.3em] text-ink-mute uppercase">
                  {artist.discipline}
                </p>

                <div className="mt-10 max-w-[54ch] space-y-6 text-[13px] leading-[2.05] text-ink-soft lg:text-[13.5px]">
                  {artistNote.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                {awards.length > 0 && (
                  <div className="mt-14 max-w-[54ch]">
                    <div className="flex items-baseline justify-between">
                      <p className="eyebrow">Awards</p>
                      <span className="text-[10px] tracking-[0.2em] text-ink-mute tabular-nums">
                        {String(awards.length).padStart(2, "0")}
                      </span>
                    </div>
                    <ul className="mt-5 border-t border-line-strong">
                      {awards.map((award, i) => (
                        <li
                          key={`${award.year}-${award.title}`}
                          className="grid grid-cols-[2.25rem_4rem_1fr] items-baseline gap-4 border-b border-line py-4"
                        >
                          <span className="text-[10px] text-ink-mute tabular-nums">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[11.5px] text-ink-soft tabular-nums">
                            {award.year}
                          </span>
                          <div>
                            <p className="text-[12.5px] leading-snug text-ink">{award.title}</p>
                            {award.detail && (
                              <p className="mt-1 text-[11px] leading-relaxed text-ink-mute">
                                {award.detail}
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="col-span-12 lg:col-span-5 lg:col-start-8">
                <p className="eyebrow">Exhibition</p>
                <h3 className="mt-4 font-serif text-[20px] leading-snug text-ink">
                  《{exhibition.title}》
                </h3>
                <p className="mt-1.5 text-[9px] tracking-[0.26em] text-ink-mute uppercase">
                  {exhibition.titleEn}
                </p>

                <dl className="mt-8 border-t border-line-strong text-[12px]">
                  {[
                    ["전시명", `정은선 개인전 《${exhibition.title}》`],
                    ["형태", exhibition.form],
                    ["매체", artist.medium],
                    ["출품", exhibition.works],
                    ["기간", exhibition.period],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-baseline gap-6 border-b border-line py-3.5"
                    >
                      <dt className="w-[3.25rem] shrink-0 text-[10px] tracking-[0.1em] text-ink-mute">
                        {label}
                      </dt>
                      <dd className="text-ink-soft">{value}</dd>
                    </div>
                  ))}
                </dl>

                <a
                  href="#works"
                  className="group mt-8 inline-flex items-baseline gap-3 text-[10.5px] tracking-[0.2em] text-ink uppercase"
                >
                  <span className="border-b border-line-strong pb-1 transition-colors group-hover:border-ink">
                    전시실 다시 보기
                  </span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── 푸터 ─────────────────────────────────────────── */}
      <footer className="border-t border-line bg-paper">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2.5 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <p className="eyebrow">© 2026 {artist.nameEn}</p>
          <p className="eyebrow">《{exhibition.title}》</p>
          <p className="eyebrow">Artwork images may not be reproduced</p>
        </div>
      </footer>
    </div>
  );
}
