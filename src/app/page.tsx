import GuestbookSection from "@/components/GuestbookSection";
import SiteHeader from "@/components/SiteHeader";
import WorksTabs from "@/components/WorksTabs";
import { artworks } from "@/data/artworks";
import { acrylics } from "@/data/acrylics";
import { details } from "@/data/details";
import { journal, sketchbook } from "@/data/paperworks";
import {
  artist,
  artistNote,
  career,
  contact,
  exhibition,
  hero,
  quote,
  SITE_URL,
  statement,
} from "@/data/exhibition";

const heroWork = artworks.find((work) => work.slug === hero.slug) ?? artworks[0];

const totalWorks = artworks.length + acrylics.length + sketchbook.length + journal.length;
const acrylicTotal = artworks.length + acrylics.length;
const workLine = `아크릴 ${acrylicTotal} · 스케치북 ${sketchbook.length} · 여행일기 ${journal.length}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `정은선 개인전 《${exhibition.title}》`,
  description:
    "정은선 작가의 온라인 개인전 《오래 바라본 것들》. 아크릴 원화 스물다섯 점과 어반 스케치·수채 스케치북 스물다섯 장, 여행·일상 일기 다섯 권을 원본 화질로 감상하는 온라인 갤러리.",
  url: SITE_URL,
  about: {
    "@type": "Person",
    name: artist.nameKo,
    jobTitle: "미술가",
    description: "아크릴화를 중심으로 정물과 풍경을 그리는 작가",
  },
  hasPart: [
    ...artworks.map((work) => ({
      "@type": "VisualArtwork",
      name: work.title,
      artMedium: "아크릴",
      artform: "회화",
      image: `${SITE_URL}${work.image.src}`,
      // 작가의 글이 아직 없는 작품은 빈 설명을 넣지 않습니다.
      ...(work.note.length > 0 ? { description: work.note.join(" ") } : {}),
    })),
    ...acrylics.map((work) => ({
      "@type": "VisualArtwork",
      name: work.title,
      artMedium: "아크릴",
      artform: "회화",
      image: `${SITE_URL}${work.image.src}`,
      ...(work.year ? { dateCreated: work.year } : {}),
    })),
    ...sketchbook.map((work) => ({      "@type": "VisualArtwork",
      name: work.title,
      artMedium: work.subtitle,
      artform: "드로잉",
      image: `${SITE_URL}${work.image.src}`,
    })),
    ...journal.map((work) => ({
      "@type": "VisualArtwork",
      name: work.title,
      artMedium: work.subtitle,
      artform: "여행 일기",
      image: `${SITE_URL}${work.image.src}`,
      ...(work.note ? { description: work.note } : {}),
    })),
  ],
};

/** 섹션 머리에 쓰는 작은 영문 라벨 줄 */
function SectionRule({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-ink pt-4">
      <p className="eyebrow">{label}</p>
      {value && <p className="eyebrow tabular-nums">{value}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div id="top" className="bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader />

      <main>
        {/* ── 히어로 — 대표작이 화면을 가득 채운다 ─────────────── */}
        <section className="relative h-[100svh] min-h-[540px] w-full overflow-hidden bg-onyx">
          <img
            src={heroWork.image.src}
            alt=""
            aria-hidden="true"
            width={heroWork.image.width}
            height={heroWork.image.height}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[58%_50%] md:object-[52%_50%] lg:object-[50%_58%]"
          />
          {/* 어두운 비네팅 — 배경은 살리고 글자는 읽히게 */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-onyx/70 via-onyx/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/25 to-onyx/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-onyx/80 via-onyx/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0">
            <div className="mx-auto flex max-w-[1680px] flex-col gap-9 px-6 pb-11 sm:px-8 md:flex-row md:items-end md:justify-between md:gap-12 lg:px-12 lg:pb-16">
              <div className="hero-copy">
                <p className="text-[8.5px] tracking-[0.34em] text-white/60 uppercase sm:text-[9px]">
                  {hero.eyebrow}
                </p>
                <h1 className="display mt-4 text-[clamp(3.2rem,9vw,8.4rem)] text-white sm:mt-5">
                  {hero.line1}
                  <br />
                  <em className="italic">{hero.line2}</em>
                </h1>
                <p className="mt-6 font-serif text-[15px] tracking-[0.02em] text-white/85 sm:text-[16.5px] lg:mt-7">
                  {hero.subtitle}
                </p>
                <p className="mt-3 text-[8.5px] tracking-[0.26em] text-white/50 uppercase">
                  Cover — 《{heroWork.title}》 {heroWork.medium}
                </p>
                <p className="mt-2 text-[8.5px] tracking-[0.2em] text-white/45">
                  {workLine} — {totalWorks} Works
                </p>
              </div>

              <a
                href="#works"
                className="group inline-flex shrink-0 items-center gap-4 pb-1 text-white/75 transition-colors hover:text-white"
              >
                <span className="text-[9px] tracking-[0.3em] uppercase sm:text-[9.5px]">
                  View Works
                </span>
                <span
                  aria-hidden="true"
                  className="block h-px w-14 bg-white/35 transition-all duration-500 group-hover:w-24 group-hover:bg-white sm:w-20"
                />
              </a>
            </div>
          </div>
        </section>

        {/* ── 01 · 작가 한 줄 스테이트먼트 ────────────────────── */}
        <section id="statement" className="bg-bone">
          <div className="mx-auto max-w-[1680px] px-6 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="grid grid-cols-12 gap-y-10 lg:gap-x-8">
              <div className="col-span-12 lg:col-span-8">
                <div className="flex items-baseline gap-4">
                  <span className="display text-[12px] tracking-[0.2em] text-ink-soft tabular-nums">
                    {statement.index}
                  </span>
                  <span className="eyebrow">{statement.label}</span>
                </div>
                <p className="mt-6 max-w-[26ch] font-serif text-[clamp(1.35rem,2.7vw,2.15rem)] leading-[1.55] tracking-[-0.025em] text-ink lg:mt-7 lg:max-w-[30ch]">
                  {statement.text}
                </p>
              </div>

              <div className="col-span-12 flex flex-col gap-1.5 self-end lg:col-span-3 lg:col-start-10 lg:items-end">
                <p className="text-[9px] tracking-[0.28em] text-ink-mute uppercase">
                  {statement.place}
                </p>
                <p className="text-[9px] tracking-[0.28em] text-ink-mute uppercase">
                  {statement.mediumLine}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── SELECTED WORKS ──────────────────────────────────── */}
        <section id="works" className="bg-paper">
          <div className="mx-auto max-w-[1680px] px-6 pt-20 pb-24 sm:px-8 lg:px-12 lg:pt-28 lg:pb-32">
            <SectionRule
              label="Selected Works"
              value={`${String(totalWorks).padStart(2, "0")} Works`}
            />

            <div className="mt-10 grid grid-cols-12 gap-y-8 lg:mt-14 lg:gap-x-8">
              <h2 className="col-span-12 font-serif text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.08] tracking-[-0.03em] text-ink lg:col-span-7">
                {exhibition.title}
              </h2>

              <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:justify-self-end">
                <p className="display text-[clamp(1.25rem,1.9vw,1.6rem)] text-ink-mute italic">
                  {exhibition.titleEn}
                </p>
                <p className="mt-4 max-w-[34ch] text-[12px] leading-[2] text-ink-soft">
                  아크릴 원화 스물다섯 점, 스케치북 스물다섯 장, 여행 일기 다섯 권. 그냥 아래로 내리면
                  세 분류가 차례로 모두 보이고, 위의 큰 버튼으로 보고 싶은 분류만 골라 보실 수도
                  있습니다.
                </p>
              </div>
            </div>

            <div className="mt-14 lg:mt-20">
              <WorksTabs />
            </div>
          </div>
        </section>

        {/* ── SURFACE & DETAIL ────────────────────────────────── */}
        <section id="detail" className="overflow-hidden bg-bone">
          <div className="mx-auto max-w-[1680px] px-6 pt-20 pb-12 sm:px-8 lg:px-12 lg:pt-28 lg:pb-16">
            <SectionRule label={"Surface & Detail"} value={`${String(details.length).padStart(2, "0")} Cuts`} />

            <div className="mt-10 grid grid-cols-12 gap-y-8 lg:mt-14 lg:gap-x-8">
              <h2 className="col-span-12 font-serif text-[clamp(1.95rem,3.6vw,2.9rem)] leading-[1.15] tracking-[-0.03em] text-ink lg:col-span-6">
                붓끝에 남은 시간
              </h2>
              <p className="col-span-12 max-w-[46ch] text-[12px] leading-[2] text-ink-soft lg:col-span-5 lg:col-start-8 lg:justify-self-end">
                네 점의 원화에서 여덟 곳을 골라, 안료가 쌓인 표면과 색의 가장자리를 가까이
                담았습니다. 《사과》, 《딸, 엄마》, 《어느새 여기까지》, 《도약》의 원본에서 그대로 잘라 낸
                화면입니다.
              </p>
            </div>
          </div>

          {/* 여덟 컷 — 여백 없이 이어 붙인 디테일 그리드 */}
          <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-3">
            {details.map((detail) => (
              <figure key={detail.src} className="group relative aspect-[3/2] overflow-hidden bg-bone">
                <img
                  src={detail.src}
                  alt={detail.alt}
                  width={detail.width}
                  height={detail.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-full w-full object-cover"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/55 via-black/15 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:p-5">
                  <span className="text-[9px] tracking-[0.16em] text-white uppercase">
                    《{detail.work}》
                  </span>
                  <span className="hidden text-[10px] text-white/75 sm:block">{detail.motif}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mx-auto max-w-[1680px] px-6 py-8 sm:px-8 lg:px-12 lg:py-9">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="text-[9px] tracking-[0.24em] text-ink-mute uppercase">
                Detail crops — original files, no retouching
              </p>
              <p className="text-[10px] text-ink-mute">
                {artworks.map((work) => `《${work.title}》`).join(" · ")}
              </p>
            </div>
          </div>
        </section>

        {/* ── ABOUT THE ARTIST ───────────────────────────────── */}
        <section id="about" className="bg-paper">
          <div className="mx-auto max-w-[1680px] px-6 py-20 sm:px-8 lg:px-12 lg:py-32">
            <SectionRule label="About the Artist" value={artist.discipline} />

            <div className="mt-10 grid grid-cols-12 gap-y-12 lg:mt-14 lg:gap-x-8">
              <div className="col-span-12 lg:col-span-5">
                <h2 className="font-serif text-[clamp(2.2rem,4vw,3.2rem)] leading-[1.12] tracking-[-0.03em] text-ink">
                  {artist.nameKo}
                </h2>
                <p className="display mt-2 text-[clamp(1.7rem,2.6vw,2.3rem)] text-ink-mute italic">
                  {artist.nameEn}
                </p>
                <p className="mt-6 text-[9px] tracking-[0.28em] text-ink-mute uppercase">
                  {statement.place}
                </p>
              </div>

              <div className="col-span-12 lg:col-span-6 lg:col-start-7">
                <div className="space-y-6 font-serif text-[14.5px] leading-[2.05] text-ink-soft lg:text-[15.5px]">
                  {artistNote.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── SELECTED CAREER ────────────────────────────────── */}
        <section id="exhibitions" className="bg-paper">
          <div className="mx-auto max-w-[1680px] px-6 pb-20 sm:px-8 lg:px-12 lg:pb-32">
            <SectionRule
              label="Selected Career"
              value={`${String(career.length).padStart(2, "0")} ${career.length === 1 ? "Entry" : "Entries"}`}
            />

            <div className="mt-10 grid grid-cols-12 gap-y-10 lg:mt-14 lg:gap-x-8">
              <div className="col-span-12 lg:col-span-4">
                <h2 className="font-serif text-[clamp(1.95rem,3.2vw,2.6rem)] leading-[1.2] tracking-[-0.03em] text-ink">
                  전시
                  <br />
                  그리고 수상
                </h2>
                <p className="mt-5 max-w-[30ch] text-[11.5px] leading-[2] text-ink-soft">
                  지금 열려 있는 전시부터 지난 전시와 확정된 수상 이력까지 한자리에 모았습니다.
                </p>
              </div>

              <ul className="col-span-12 lg:col-span-7 lg:col-start-6">
                {career.map((row) => (
                  <li
                    key={`${row.year}-${row.title}`}
                    className="grid grid-cols-[3.5rem_1fr] items-baseline gap-4 border-b border-line py-5 sm:grid-cols-[5.5rem_1fr_auto] sm:gap-6 lg:py-6"
                  >
                    <span className="display text-[15px] text-ink italic tabular-nums sm:text-[17px]">
                      {row.year}
                    </span>
                    <span className="font-serif text-[14.5px] leading-snug tracking-[-0.01em] text-ink sm:text-[15.5px]">
                      {row.title}
                    </span>
                    <span className="col-start-2 text-[10.5px] leading-relaxed text-ink-mute sm:col-start-3 sm:max-w-[26ch] sm:text-right">
                      {row.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── 큰따옴표 배너 ───────────────────────────────────── */}
        <section className="bg-onyx">
          <div className="mx-auto max-w-[1120px] px-6 py-24 sm:px-8 lg:px-12 lg:py-36">
            <figure className="text-center">
              <span aria-hidden="true" className="display block text-[3rem] leading-[0.6] text-white/20">
                &ldquo;
              </span>
              <blockquote className="mt-6 font-serif text-[clamp(1.3rem,2.7vw,2.15rem)] leading-[1.72] tracking-[-0.02em] text-white/95">
                {quote.text}
              </blockquote>
              <figcaption className="mt-9 text-[9px] tracking-[0.3em] text-white/45 uppercase">
                — {quote.source}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── GUESTBOOK ─────────────────────────────────────── */}
        <GuestbookSection />

        {/* ── CONTACT ───────────────────────────────────────── */}
        <section id="contact" className="border-t border-white/10 bg-onyx">
          <div className="mx-auto max-w-[1680px] px-6 py-20 sm:px-8 lg:px-12 lg:py-32">
            <div className="grid grid-cols-12 gap-y-12 lg:gap-x-8">
              <div className="col-span-12 lg:col-span-6">
                <p className="text-[9px] tracking-[0.3em] text-white/40 uppercase">Contact</p>
                <h2 className="mt-5 font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.22] tracking-[-0.03em] text-white">
                  {contact.title}
                </h2>
                <p className="mt-6 max-w-[40ch] text-[12.5px] leading-[2.05] text-white/55">
                  {contact.body}
                </p>

                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="group mt-9 inline-flex items-center gap-3 border-b border-white/30 pb-1.5 text-[10px] tracking-[0.24em] text-white uppercase transition-colors hover:border-white"
                  >
                    <span>{contact.email}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                )}
              </div>

              <div className="col-span-12 lg:col-span-5 lg:col-start-8">
                <dl className="border-t border-white/15 text-[12px]">
                  {[
                    ["전시", `개인전 《${exhibition.title}》`],
                    ["형태", exhibition.form],
                    ["매체", artist.medium],
                    ["출품", exhibition.works],
                    ["기간", exhibition.period],
                    ["장소", exhibition.venue],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="flex items-baseline gap-6 border-b border-white/15 py-3.5"
                    >
                      <dt className="w-[3rem] shrink-0 text-[9.5px] tracking-[0.14em] text-white/40 uppercase">
                        {label}
                      </dt>
                      <dd className="text-white/70">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── 푸터 ───────────────────────────────────────────── */}
      <footer className="border-t border-white/10 bg-[#070706]">
        <div className="mx-auto flex max-w-[1680px] flex-col gap-5 px-6 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <a href="#top" className="flex items-baseline gap-2.5 text-white">
            <span className="text-[10px] tracking-[0.3em]">JEONG EUN SEON</span>
            <span className="text-[8.5px] tracking-[0.3em] text-white/35">ARTIST</span>
          </a>
          <p className="text-[8.5px] tracking-[0.22em] text-white/35 uppercase">
            © {exhibition.year} Jeong Eun Seon. All rights reserved.
          </p>
          <p className="text-[8.5px] tracking-[0.22em] text-white/25 uppercase">
            Artwork images may not be reproduced
          </p>
          <a
            href="#top"
            className="text-[8.5px] tracking-[0.24em] text-white/60 uppercase transition-colors hover:text-white"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
