/**
 * SURFACE & DETAIL — 원화 원본에서 골라 낸 여덟 컷.
 *
 * 각 컷은 public/artworks/details/ 아래에 원본 화질 그대로 잘라 저장했습니다.
 * (원본 JPEG의 붓질·색감이 살아 있도록 재압축은 최소화)
 * 좌표를 바꾸려면 scripts/make-details.py의 CROPS를 고쳐 다시 실행하면 됩니다.
 *
 *  · work  : 어느 작품에서 잘라 냈는지 (작품 제목)
 *  · crop  : 원본 좌표 x, y, 너비, 높이 (모두 3:2)
 *  · motif : 무엇을 담았는지 한 마디
 *  · width / height : 실제 파일 픽셀 크기 (비율 유지용)
 */

export type Detail = {
  src: string;
  width: number;
  height: number;
  work: string;
  motif: string;
  alt: string;
  crop: { x: number; y: number; w: number; h: number };
};

export const details: Detail[] = [
  {
    src: "/artworks/details/apples-highlight.jpg",
    width: 900,
    height: 600,
    work: "사과",
    motif: "붉게 익은 사과와 빛을 머금은 껍질",
    alt: "《사과》 부분 — 붉고 노란 사과 여러 알의 표면과 빛, 캔버스의 붓결",
    crop: { x: 441, y: 314, w: 900, h: 600 },
  },
  {
    src: "/artworks/details/daughter-hat.jpg",
    width: 900,
    height: 600,
    work: "딸, 엄마",
    motif: "밀짚모자와 물빛이 비친 소매",
    alt: "《딸, 엄마》 부분 — 밀짚모자와 파란 꽃무늬 소매, 그 너머의 물빛",
    crop: { x: 409, y: 663, w: 900, h: 600 },
  },
  {
    src: "/artworks/details/lantern-leaves.jpg",
    width: 900,
    height: 600,
    work: "어느새 여기까지",
    motif: "주홍빛 꽈리와 서리 같은 잎 가장자리",
    alt: "《어느새 여기까지》 부분 — 주홍빛 꽈리와 흰 테가 남은 잎, 나무 기둥의 결",
    crop: { x: 0, y: 519, w: 900, h: 600 },
  },
  {
    src: "/artworks/details/apples-green.jpg",
    width: 780,
    height: 520,
    work: "사과",
    motif: "청사과와 마른 잎, 나뭇결",
    alt: "《사과》 부분 — 푸른 사과와 마른 잎, 양동이 아랫부분과 나뭇결",
    crop: { x: 120, y: 1400, w: 780, h: 520 },
  },
  {
    src: "/artworks/details/canal-water.jpg",
    width: 690,
    height: 460,
    work: "딸, 엄마",
    motif: "도개교 그늘 아래 잔잔한 물빛",
    alt: "《딸, 엄마》 부분 — 도개교 구조물과 돌벽, 그 아래로 이어지는 물빛",
    crop: { x: 0, y: 760, w: 690, h: 460 },
  },
  {
    src: "/artworks/details/lantern-water.jpg",
    width: 900,
    height: 600,
    work: "어느새 여기까지",
    motif: "물에 비친 가을 숲과 꽈리",
    alt: "《어느새 여기까지》 부분 — 물에 비친 가을 숲과 주홍빛 꽈리, 수면의 붓질",
    crop: { x: 441, y: 826, w: 900, h: 600 },
  },
  {
    src: "/artworks/details/leap-spray.jpg",
    width: 900,
    height: 600,
    work: "도약",
    motif: "부서지는 파도와 흐트러지는 물보라",
    alt: "《도약》 부분 — 부서지는 파도가 하얀 물보라로 터지는 순간과 청록빛 물결의 붓질",
    crop: { x: 380, y: 1020, w: 900, h: 600 },
  },
  {
    src: "/artworks/details/leap-dolphin.jpg",
    width: 900,
    height: 600,
    work: "도약",
    motif: "뛰어오르는 돌고래의 이마와 등",
    alt: "《도약》 부분 — 뛰어오르는 돌고래의 이마와 눈, 등에 남은 마른 붓질과 구름",
    crop: { x: 600, y: 430, w: 900, h: 600 },
  },
];
