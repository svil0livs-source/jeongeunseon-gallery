/**
 * 작품 데이터 — 이 파일 하나만 고치면 전시실 그리드·라이트박스·SEO가 함께 바뀝니다.
 *
 *  · title       : 작품 제목
 *  · year        : 제작연도. 확정 전에는 null → 화면에서 그 줄이 조용히 생략됨
 *  · dimensions  : 크기(예: "72.7 × 50.0 cm"). 확정 전에는 null
 *  · note        : 작가님이 직접 쓴 작품 설명. 문단 단위 배열 — 문단 구분이 화면에 그대로 살아납니다.
 *                  원고가 아직 없으면 빈 배열 — 전시실 카드·감상 화면에서 글 자리가 통째로 생략됩니다.
 *  · excerpt     : 전시실에서 작품 옆에 보이는 첫 문장 (note 첫 문단의 첫 문장). 없으면 빈 문자열
 *  · image.src   : public/artworks/ 안의 파일 경로 (원본 화질 그대로 사용)
 */

export type Artwork = {
  slug: string;
  title: string;
  year: string | null;
  dimensions: string | null;
  medium: string;
  /** 작가님 원고 — 문단 배열. 원문을 고치지 않고 그대로 싣습니다. */
  note: string[];
  /** 전시실 카드에 보이는 첫 문장 */
  excerpt: string;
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
    note: [
      "붉고 탐스럽게 익은 사과들을 오래된 양동이에 가득 담았습니다. 사과마다 조금씩 다른 붉은색과 노란색, 초록색의 미묘한 색감 변화를 표현하고자 하였습니다. 빛에 따라 달라지는 사과의 둥근 형태와 표면의 질감을 살려 풍성하고 탐스러운 모습을 나타내고 싶었습니다. 소박한 정물 속에서 사과가 지닌 풍성한 색감과 생생함을 담아낸 작품입니다.",
    ],
    excerpt: "붉고 탐스럽게 익은 사과들을 오래된 양동이에 가득 담았습니다.",
    image: {
      src: "/artworks/apples.jpg",
      width: 1341,
      height: 2048,
      alt: "정은선, 《사과》 — 오래된 양동이에 가득 담긴 붉고 노란 사과들, 바닥에 놓인 푸른 사과와 마른 잎, 아크릴화",
    },
  },
  {
    slug: "mother-and-daughter",
    title: "딸, 엄마",
    year: null,
    dimensions: null,
    medium: "Acrylic on Canvas",
    note: [
      "딸과 단둘이 떠난 여행길에서 문득 딸의 뒷모습을 바라봅니다. 어느덧 훌쩍 커버린 딸의 모습에서 나의 모습을 발견합니다.",
      "딸은 나를 닮았고, 나는 엄마를 닮았습니다. 그래서인지 딸의 뒷모습을 바라보고 있으면 오래전 엄마의 뒷모습을 바라보고 있는 듯한 느낌이 듭니다.",
      "흘러가는 물처럼 세월은 멈추지 않고, 엄마와 나, 그리고 딸은 서로를 닮은 모습으로 그 시간 속을 이어갑니다. 잘 자라준 딸을 바라보는 대견함과 그리움으로 남은 엄마를 향한 마음이 한순간 겹쳐집니다.",
    ],
    excerpt: "딸과 단둘이 떠난 여행길에서 문득 딸의 뒷모습을 바라봅니다.",
    image: {
      src: "/artworks/mother-and-daughter.jpg",
      width: 1363,
      height: 2048,
      alt: "정은선, 《딸, 엄마》 — 열린 도개교 아래로 이어지는 운하, 밀짚모자를 눌러쓴 채 강물을 바라보는 뒷모습, 아크릴화",
    },
  },
  {
    slug: "lakeside-autumn",
    title: "어느새 여기까지",
    year: null,
    dimensions: null,
    medium: "Acrylic on Canvas",
    note: [
      "탐스럽게 영근 꽈리를 바라보면 문득 어릴 적 기억이 떠오릅니다. 문방구에서 사온 꽈리 속을 조심스레 바늘로 빼내고 입술 사이에 지그시 물어 \"뽀드득\" 소리를 내며 놀던 기억이 납니다. 입술 사이에 닿던 꽈리의 감촉이 아직도 생생한데, 어느새 머리가 희끗희끗해진 나이가 되었습니다.",
      "고즈넉한 강변에서 묵묵히 자리를 지키고 있는 꽈리를 바라봅니다. 선명한 주홍빛 꽈리 속에는 어린 날의 기억이 여전히 그대로 남아 있는 듯합니다. 잔잔히 흐르는 물결처럼 지나온 세월이 마음속을 스쳐가고, 그 시절에 대한 아련함과 그리움이 조용히 밀려옵니다.",
    ],
    excerpt: "탐스럽게 영근 꽈리를 바라보면 문득 어릴 적 기억이 떠오릅니다.",
    image: {
      src: "/artworks/lakeside-autumn.jpg",
      width: 1341,
      height: 2048,
      alt: "정은선, 《어느새 여기까지》 — 강변 나무 기둥에 매달린 주홍빛 꽈리와 서리 같은 잎 가장자리, 잔잔한 물빛, 아크릴화",
    },
  },
  {
    slug: "leap",
    title: "도약",
    year: "2025",
    dimensions: null,
    medium: "Acrylic on Canvas",
    // 작가님 원고가 오면 note·excerpt를 채웁니다. 비어 있는 동안 화면에서는 그 자리가 통째로 빠집니다.
    note: [],
    excerpt: "",
    image: {
      src: "/artworks/leap.jpg",
      width: 1650,
      height: 1982,
      alt: "정은선, 《도약》 — 부서지는 파도 위로 세 마리 돌고래가 나란히 뛰어오르는 순간, 흩날리는 물보라와 구름, 아크릴화",
    },
  },
];

/** 전시실 카드 배치 — 왼쪽/오른쪽을 번갈아 놓아 작품들이 한 리듬으로 읽히게 합니다. */
export const workLayout = [
  "lg:col-span-6",
  "lg:col-span-6 lg:col-start-7",
  "lg:col-span-6 lg:col-start-2",
];

export const layoutFor = (index: number) =>
  workLayout[index] ?? (index % 2 === 0 ? "lg:col-span-6 lg:col-start-2" : "lg:col-span-6 lg:col-start-7");
