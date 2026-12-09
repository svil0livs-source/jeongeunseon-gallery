/**
 * 전시 기본 정보 — 작가명·전시명·소개 문구·전시 안내를 한 곳에서 고칩니다.
 * 수상 이력은 `awards` 배열에 값이 들어 있는 만큼만 화면에 표시됩니다.
 */

export const SITE_URL = "https://jeongeunseon-gallery.vercel.app"; // 배포 도메인이 정해지면 이 값만 바꿔 주세요.

export const artist = {
  nameKo: "정은선",
  nameEn: "JEONG EUN SEON",
  discipline: "ACRYLIC ON CANVAS",
  medium: "Acrylic on Canvas",
  /** 히어로 소개 문구 — 실제 원고가 오면 이 문장만 교체하면 됩니다. */
  intro:
    "사과 한 알의 무게, 강을 건너는 오후의 바람, 강변에 매달린 가을빛, 파도를 가르는 돌고래의 도약. 정은선 작가는 아크릴 물감의 두터운 안료와 겹겹의 붓질로 오래 바라본 장면들을 캔버스 위에 천천히 쌓아 올립니다.",
} as const;

export const exhibition = {
  title: "오래 바라본 것들",
  titleEn: "THINGS LOOKED UPON FOR LONG",
  form: "온라인 개인전",
  venue: "JEONG EUN SEON — ONLINE GALLERY",
  period: "상설 (온라인)",
  year: "2026",
  works: "아크릴화 25점 · 스케치북 25점 · 여행 일기 5점",
} as const;

/** 히어로 — 작가 공식 홈페이지의 첫 화면 */
export const hero = {
  /** 대표작. 화면을 가득 채우는 배경이 됩니다. */
  slug: "mother-and-daughter",
  line1: "Memories in",
  line2: "Acrylic",
  subtitle: "세월을 건너, 오래 바라본 것들",
  eyebrow: "Solo Exhibition · 2026",
} as const;

/** 01 — 작가 한 줄 스테이트먼트 */
export const statement = {
  index: "01",
  label: "Artist Statement",
  text: "엄마와 나, 딸로 이어지는 세월과 어린 날의 기억을 아크릴의 깊은 색감으로 기록합니다.",
  place: "Republic of Korea",
  mediumLine: "Acrylic on Canvas",
} as const;

/** 큰따옴표 배너 — 작가님이 《딸, 엄마》에 남긴 글에서 */
export const quote = {
  text: "흘러가는 물처럼 세월은 멈추지 않고, 엄마와 나, 그리고 딸은 서로를 닮은 모습으로 그 시간 속을 이어갑니다.",
  source: "《딸, 엄마》 작품 노트 중에서",
} as const;

/** 전시·작품 문의 */
export const contact = {
  title: "전시와 작품에 관한 문의",
  body: "갤러리·미술관·컬렉터의 작품 문의와 전시 협업 제안을 환영합니다. 원화 감상은 예약을 통해 안내드립니다.",
  /** 문의 메일 주소 */
  email: "ohozon@naver.com" as string | null,
} as const;

export type Award = {
  /** 수상 연도 (예: "2024") */
  year: string;
  /** 공모전·전시명 (예: "대한민국 미술대전") */
  title: string;
  /** 수상 내역 · 작품명 (예: "입선 · 《사과》"). 없으면 빈 문자열 */
  detail: string;
};

/**
 * 수상 이력 — 확정된 값만 넣습니다.
 * 비어 있으면 표에는 현재 전시 한 줄만 남고, 이후 값이 들어오면 같은 표에 이어집니다.
 *
 * 예)
 * { year: "2024", title: "대한민국 미술대전", detail: "입선 · 《사과》" },
 */
export const awards: Award[] = [
  { year: "2026", title: "제15회 대한민국 실버미술대전", detail: "특선" },
  {
    year: "2026",
    title: "제38회 하남이성산성미술대전",
    detail: "입선 · 《어느새 여기까지》",
  },
];

export type CareerRow = {
  year: string;
  title: string;
  detail: string;
};

/**
 * 지난 전시 이력 — 확정된 값만 넣습니다.
 * 표에는 지금 열려 있는 전시·수상 이력과 함께 연도 내림차순으로 놓입니다.
 *
 * 예)
 * { year: "2024", title: "'○○' 동아리 전시 《△△》", detail: "2024.05.01 – 05.15 · ○○문화회관 (그룹전)" },
 */
export const pastExhibitions: CareerRow[] = [
  {
    year: "2025",
    title: "'너섬 아크릴화' 동아리 전시 《아크릴화의 교향곡》",
    detail: "2025.05.08 – 05.22 · 여의도복지관 2층 로비 (그룹전)",
  },
];

/** 전시·수상 목록 — 지금 열려 있는 전시 + 등록된 수상 이력 + 지난 전시 이력 (연도 내림차순) */
export const career: CareerRow[] = [
  {
    year: exhibition.year,
    title: `개인전 《${exhibition.title}》`,
    detail: `${exhibition.form} · ${exhibition.works}`,
  },
  ...awards.map((award) => ({
    year: award.year,
    title: award.title,
    detail: award.detail,
  })),
  ...pastExhibitions,
]
  // 연도 내림차순. 같은 연도 안에서는 위에 적은 순서를 그대로 둡니다(안정 정렬).
  .sort((a, b) => (Number.parseInt(b.year, 10) || 0) - (Number.parseInt(a.year, 10) || 0));

/** 작가 노트 — 작가님 원고가 오면 그대로 교체 */
export const artistNote = {
  paragraphs: [
    "정은선의 화면에는 늘 오래 곁에 두고 싶은 장면이 있다. 아침에 쏟아 놓은 사과, 물빛이 바뀌는 강가, 겨울이 오기 전 마지막으로 매달린 꽈리. 서두르지 않고 같은 자리를 여러 번 오가며 바라본 것들이 캔버스에 남는다.",
    "아크릴은 물처럼 빠르게 마르고, 그만큼 붓질 하나하나가 표면에 그대로 쌓인다. 얇게 겹친 색이 깊어지고 두껍게 올린 안료가 빛을 잡을 때까지, 작가는 한 폭을 오래 붙들고 앉아 있다. 화면 가까이 다가가면 그 시간이 질감으로 보인다.",
  ],
} as const;
