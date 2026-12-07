/**
 * 작품 데이터 — 이 파일 하나만 고치면 전시실 그리드·라이트박스·SEO가 함께 바뀝니다.
 *
 * 새 작품을 추가하려면 아래 항목을 복사해 객체 하나를 더 넣으면 됩니다.
 *  · title       : 작품 제목
 *  · year        : 제작연도. 확정 전에는 null → 화면에서 그 줄이 조용히 생략됨
 *  · dimensions  : 크기(예: "72.7 × 50.0 cm"). 확정 전에는 null
 *  · note        : 작품 해설. 작가님 확정 해설이 오면 이 문장만 교체
 *  · image.src   : public/artworks/ 안의 파일 경로 (원본 화질 그대로 사용)
 */

export type Artwork = {
  slug: string;
  title: string;
  year: string | null;
  dimensions: string | null;
  medium: string;
  note: string;
  image: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
};

export const artworks: Artwork[] = [
  {
    slug: "apples",
    title: "사과",
    year: null,
    dimensions: null,
    medium: "Acrylic on Canvas",
    note:
      "어두운 나무판을 배경으로 양동이를 가득 채운 사과가 흘러넘친다. 붉게 익은 사과와 아직 푸른 사과가 한데 섞여 무게를 만들고, 잎과 마른 줄기가 놓인 바닥의 나뭇결까지 화면 안에 머문다. 익은 계절의 온도가 손 닿을 거리에 있다.",
    image: {
      src: "/artworks/apples.jpg",
      width: 1341,
      height: 2048,
      alt: "정은선, 《사과》 — 양동이에 가득 담긴 붉은 사과와 푸른 사과, 나뭇잎이 놓인 정물 아크릴화",
    },
  },
  {
    slug: "mother-and-daughter",
    title: "딸, 엄마",
    year: null,
    dimensions: null,
    medium: "Acrylic on Canvas",
    note:
      "도개교가 열린 운하 앞, 밀짚모자를 눌러쓴 여인이 물빛을 바라본다. 짙은 나무 바닥과 쇠사슬 난간, 하늘의 흰 구름이 여인의 등 뒤로 길게 이어진다. 화면에 서 있는 사람은 한 명이지만, 제목은 두 사람의 이름을 부른다.",
    image: {
      src: "/artworks/mother-and-daughter.jpg",
      width: 1363,
      height: 2048,
      alt: "정은선, 《딸, 엄마》 — 도개교 앞에서 강물을 바라보는 밀짚모자 여인 풍경 아크릴화",
    },
  },
  {
    slug: "lakeside-autumn",
    title: "어느새 여기까지",
    year: null,
    dimensions: null,
    medium: "Acrylic on Canvas",
    note:
      "나무 울타리 기둥에 주황빛 꽈리가 대롱대롱 매달려 있다. 잎마다 남은 서리 같은 흰 가장자리와 잔잔한 호수, 물에 비친 가을 숲이 겹겹이 놓인다. 여름이 지나 어느새 여기까지 온 계절의 끝을 조용히 붙들고 있다.",
    image: {
      src: "/artworks/lakeside-autumn.jpg",
      width: 1341,
      height: 2048,
      alt: "정은선, 《어느새 여기까지》 — 호숫가 나무 울타리에 매달린 주황빛 꽈리와 가을 풍경 아크릴화",
    },
  },
];

/** 전시실 배치 — 순서대로 큰 작품, 여백 있는 작품, 중앙에 놓인 작품. 4점째부터는 기본 리듬을 따릅니다. */
export const workLayout = [
  "lg:col-span-6",
  "lg:col-span-4 lg:col-start-9 lg:mt-40",
  "lg:col-span-6 lg:col-start-4",
];

export const layoutFor = (index: number) =>
  workLayout[index] ?? (index % 2 === 0 ? "lg:col-span-5 lg:col-start-2" : "lg:col-span-5 lg:col-start-7");
