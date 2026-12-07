import type { Artwork } from "./artworks";

/**
 * 전시 기본 정보 — 작가명·전시명·소개 문구·전시 안내를 한 곳에서 고칩니다.
 * 수상 이력은 확정되는 대로 award 값만 채우면 페이지 타임라인에 그대로 반영됩니다.
 */

export const SITE_URL = "https://jeongeunseon-gallery.vercel.app"; // 배포 도메인이 정해지면 이 값만 바꿔 주세요.

export const artist = {
  nameKo: "정은선",
  nameEn: "JEONG EUN SEON",
  discipline: "ACRYLIC ON CANVAS",
  medium: "Acrylic on Canvas",
  /** 히어로 소개 문구 (임시 큐레이터 소개 — 작가님 확정 원고로 교체 가능) */
  intro:
    "사과 한 알의 무게, 강을 건너는 오후의 바람, 호숫가에 매달린 가을빛. 정은선 작가는 아크릴 물감의 두터운 안료와 겹겹의 붓질로 오래 바라본 장면들을 캔버스 위에 천천히 쌓아 올립니다. 이 전시실은 그렇게 완성된 세 점의 아크릴화를 위한 작은 온라인 갤러리입니다.",
} as const;

export const exhibition = {
  title: "오래 바라본 것들",
  titleEn: "THINGS LOOKED UPON FOR LONG",
  form: "온라인 개인전",
  venue: "JEONG EUN SEON — ONLINE GALLERY",
  period: "상설 (온라인)",
  works: "아크릴화 3점 · 추가 예정",
  contact: "추후 안내",
} as const;

export type Award = {
  /** 수상 연도. 확정 전에는 빈 문자열 */
  year: string;
  /** 공모전·전시명 */
  title: string;
  /** 수상 내역 · 작품명 */
  detail: string;
  /** 확정 전 자리 표시 여부 — true면 점선 프레임과 '예정' 배지로 보입니다. */
  pending: boolean;
};

/**
 * 수상 이력 2건 — 지금은 자리 표시입니다.
 * 예) { year: "2024", title: "대한민국 미술대전", detail: "입선 · 《사과》", pending: false }
 * 처럼 값을 채우면 이력이 바로 확정 표기로 바뀝니다.
 */
export const awards: Award[] = [
  {
    year: "",
    title: "수상 이력 업데이트 예정",
    detail: "연도 · 공모전명 · 수상 내역이 이 자리에 들어갑니다.",
    pending: true,
  },
  {
    year: "",
    title: "수상 이력 업데이트 예정",
    detail: "두 번째 수상 이력 역시 확정되는 대로 반영됩니다.",
    pending: true,
  },
];

/** 작가 노트 — 작가님 원고가 오기 전까지의 큐레이터 소개 (임시) */
export const artistNote = {
  paragraphs: [
    "정은선의 화면에는 늘 오래 곁에 두고 싶은 장면이 있다. 아침에 쏟아 놓은 사과, 물빛이 바뀌는 강가, 겨울이 오기 전 마지막으로 매달린 꽈리. 서두르지 않고 같은 자리를 여러 번 오가며 바라본 것들이 캔버스에 남는다.",
    "아크릴은 물처럼 빠르게 마르고, 그만큼 붓질 하나하나가 표면에 그대로 쌓인다. 얇게 겹친 색이 깊어지고 두껍게 올린 안료가 빛을 잡을 때까지, 작가는 한 폭을 오래 붙들고 앉아 있다. 화면 가까이 다가가면 그 시간이 질감으로 보인다.",
  ],
  pendingNote:
    "작가님의 노트가 도착하면 이 자리에 그대로 게재됩니다. 작품 해설·제작연도·크기와 함께 순차 업데이트됩니다.",
} as const;

export const artworkCount = (works: Artwork[]) => works.length;
