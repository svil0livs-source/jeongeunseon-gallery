/**
 * 스케치북 · 여행 일기 데이터
 *
 *  · title    : 노트에 적힌 상호·장소 이름
 *  · subtitle : 매체 한 줄 (예: "Pen & Colored Pencil on Grid Paper")
 *  · note     : 여행기·일기 카드에 붙는 짧은 소개 (스케치북은 비워 둠)
 *  · image.src   : 라이트박스용 원본 화질 (public/artworks/{folder}/)
 *  · image.thumb : 그리드용 경량본
 *
 * 이미지는 원본(attachments/2026-12-08)에서
 *  · 회전이 누운 페이지는 세우고
 *  · 하단의 'AI로 생성한 콘텐츠' 워터마크는 최소 크롭으로 제거
 *  · 명함의 개인 휴대폰·이메일·인스타그램은 가림 처리
 * 한 뒤 WebP로 변환해 두었습니다. (tmp/preprocess.py)
 */

export type PaperWork = {
  slug: string;
  title: string;
  subtitle: string;
  /** 제작연도 — 화면에 적혀 있는 경우만 넣습니다 */
  year?: string;
  note?: string;
  image: {
    src: string;
    thumb: string;
    width: number;
    height: number;
    alt: string;
  };
};

export const sketchbook: PaperWork[] = [  {
    slug: "otto-gimbap",
    title: "오토 김밥",
    subtitle: "Marker & Colored Pencil on Grid Paper",
    image: {
      src: "/artworks/sketchbook/otto-gimbap.webp",
      thumb: "/artworks/sketchbook/otto-gimbap-thumb.webp",
      width: 1522,
      height: 1800,
      alt: "정은선, 《오토 김밥》 — OTTO 간판 아래 김밥과 불고기 두 접시를 그린 스케치",
    },
  },
  {
    slug: "mamari-dining",
    title: "마마리 다이닝",
    subtitle: "Pencil on Paper",
    image: {
      src: "/artworks/sketchbook/mamari-dining.webp",
      thumb: "/artworks/sketchbook/mamari-dining-thumb.webp",
      width: 1530,
      height: 1800,
      alt: "정은선, 《마마리 다이닝》 — 모자를 쓴 두 사람의 얼굴을 연필로 그린 인물 스케치",
    },
  },
  {
    slug: "halo-howdy",
    title: "할로 하우디",
    subtitle: "Pen on Grid Paper",
    image: {
      src: "/artworks/sketchbook/halo-howdy.webp",
      thumb: "/artworks/sketchbook/halo-howdy-thumb.webp",
      width: 1470,
      height: 1800,
      alt: "정은선, 《할로 하우디》 — 골목 가게의 간판과 처마를 펜으로 그린 어반 스케치",
    },
  },
  {
    slug: "main-street",
    title: "MAIN STREET",
    subtitle: "Pen on Grid Paper",
    image: {
      src: "/artworks/sketchbook/main-street.webp",
      thumb: "/artworks/sketchbook/main-street-thumb.webp",
      width: 1525,
      height: 1800,
      alt: "정은선, 《MAIN STREET》 — 도심 큰길을 걷는 사람들을 펜으로 그린 스케치",
    },
  },
  {
    slug: "gobong-samgyetang",
    title: "고봉 삼계탕",
    subtitle: "Pen & Watercolor on Grid Paper",
    image: {
      src: "/artworks/sketchbook/gobong-samgyetang.webp",
      thumb: "/artworks/sketchbook/gobong-samgyetang-thumb.webp",
      width: 1350,
      height: 1800,
      alt: "정은선, 《고봉 삼계탕》 — 닭장과 닭들을 수채로 담은 스케치",
    },
  },
  {
    slug: "cafe-table",
    title: "카페 테이블",
    subtitle: "Colored Pencil on Paper",
    image: {
      src: "/artworks/sketchbook/cafe-table.webp",
      thumb: "/artworks/sketchbook/cafe-table-thumb.webp",
      width: 1404,
      height: 1800,
      alt: "정은선, 《카페 테이블》 — 얼음 음료 두 잔과 디저트를 올린 카페 테이블",
    },
  },
  {
    slug: "jukbaek-myeonok",
    title: "안성 죽백 면옥",
    subtitle: "Pen & Watercolor on Grid Paper",
    image: {
      src: "/artworks/sketchbook/jukbaek-myeonok.webp",
      thumb: "/artworks/sketchbook/jukbaek-myeonok-thumb.webp",
      width: 1400,
      height: 1800,
      alt: "정은선, 《안성 죽백 면옥》 — 옛 국숫집의 맷돌과 솥, 간판을 그린 스케치",
    },
  },
  {
    slug: "hoseong-crab",
    title: "호성 꽃게 전문점",
    subtitle: "Pen & Colored Pencil on Grid Paper",
    image: {
      src: "/artworks/sketchbook/hoseong-crab.webp",
      thumb: "/artworks/sketchbook/hoseong-crab-thumb.webp",
      width: 1530,
      height: 1800,
      alt: "정은선, 《호성 꽃게 전문점》 — 꽃게 전문점 입구와 간판을 그린 스케치",
    },
  },
  {
    slug: "gacheon-2488",
    title: "가천 2488",
    subtitle: "Colored Pencil on Grid Paper",
    image: {
      src: "/artworks/sketchbook/gacheon-2488.webp",
      thumb: "/artworks/sketchbook/gacheon-2488-thumb.webp",
      width: 1414,
      height: 1800,
      alt: "정은선, 《가천 2488》 — 1974 COFFEE & BREAD 간판과 나무 문을 그린 스케치",
    },
  },
  {
    slug: "starbucks-eunseong",
    title: "스타벅스 · 은성회관",
    subtitle: "Colored Pencil on Grid Paper",
    image: {
      src: "/artworks/sketchbook/starbucks-eunseong.webp",
      thumb: "/artworks/sketchbook/starbucks-eunseong-thumb.webp",
      width: 1350,
      height: 1800,
      alt: "정은선, 《스타벅스 · 은성회관》 — 숯불 위 고기와 곁들임을 그린 스케치",
    },
  },
  {
    slug: "seoul-building-203",
    title: "서울상가 2층 203호",
    subtitle: "Watercolor & Pen on Grid Paper",
    image: {
      src: "/artworks/sketchbook/seoul-building-203.webp",
      thumb: "/artworks/sketchbook/seoul-building-203-thumb.webp",
      width: 1406,
      height: 1800,
      alt: "정은선, 《서울상가 2층 203호》 — 붉은 동백꽃과 오래된 상가의 창을 그린 스케치",
    },
  },
  {
    slug: "minso-hanwoo",
    title: "민소한우 노총점",
    subtitle: "Pen & Watercolor on Grid Paper",
    image: {
      src: "/artworks/sketchbook/minso-hanwoo.webp",
      thumb: "/artworks/sketchbook/minso-hanwoo-thumb.webp",
      width: 1480,
      height: 1800,
      alt: "정은선, 《민소한우 노총점》 — 기와지붕 한우 식당의 입구를 그린 스케치",
    },
  },
  {
    slug: "dongbaek-katsu",
    title: "동백카츠 여의도",
    subtitle: "Watercolor & Pen on Paper",
    image: {
      src: "/artworks/sketchbook/dongbaek-katsu.webp",
      thumb: "/artworks/sketchbook/dongbaek-katsu-thumb.webp",
      width: 1486,
      height: 1800,
      alt: "정은선, 《동백카츠 여의도》 — 접시에 담긴 돈카츠를 수채로 담은 그림",
    },
  },
  {
    slug: "bukchon-hanok",
    title: "북촌 한옥마을",
    subtitle: "Pen & Watercolor on Grid Paper",
    image: {
      src: "/artworks/sketchbook/bukchon-hanok.webp",
      thumb: "/artworks/sketchbook/bukchon-hanok-thumb.webp",
      width: 1440,
      height: 1800,
      alt: "정은선, 《북촌 한옥마을》 — 기와지붕이 이어진 한옥 골목을 그린 스케치",
    },
  },
  {
    slug: "galata-tower",
    title: "이스탄불 갈라타 타워",
    subtitle: "Pen & Watercolor on Grid Paper",
    image: {
      src: "/artworks/sketchbook/galata-tower.webp",
      thumb: "/artworks/sketchbook/galata-tower-thumb.webp",
      width: 1367,
      height: 1800,
      alt: "정은선, 《이스탄불 갈라타 타워》 — 갈라타 탑과 그 아래 정원을 그린 스케치",
    },
  },
  {
    slug: "hanwoo-omakase",
    title: "한우 오마카세",
    subtitle: "Pen & Watercolor on Grid Paper",
    image: {
      src: "/artworks/sketchbook/hanwoo-omakase.webp",
      thumb: "/artworks/sketchbook/hanwoo-omakase-thumb.webp",
      width: 1461,
      height: 1800,
      alt: "정은선, 《한우 오마카세》 — 불판 위 한우와 곁들임, 손글씨 메모가 함께한 스케치",
    },
  },
  {
    slug: "insa-shabu",
    title: "인사샤브정",
    subtitle: "Colored Pencil on Grid Paper",
    image: {
      src: "/artworks/sketchbook/insa-shabu.webp",
      thumb: "/artworks/sketchbook/insa-shabu-thumb.webp",
      width: 1467,
      height: 1800,
      alt: "정은선, 《인사샤브정》 — 한옥 담장과 샤브 요리집 앞을 그린 스케치",
    },
  },
  {
    slug: "outdoor-sketch-meet",
    title: "야외 스케치 모임",
    subtitle: "Pencil on Paper",
    image: {
      src: "/artworks/sketchbook/outdoor-sketch-meet.webp",
      thumb: "/artworks/sketchbook/outdoor-sketch-meet-thumb.webp",
      width: 1350,
      height: 1800,
      alt: "정은선, 《야외 스케치 모임》 — 우산 아래 모여 앉은 사람들을 연필로 그린 스케치",
    },
  },
  {
    slug: "yeouido-sodosusa",
    title: "여의도 소도수사",
    subtitle: "Colored Pencil on Paper",
    image: {
      src: "/artworks/sketchbook/yeouido-sodosusa.webp",
      thumb: "/artworks/sketchbook/yeouido-sodosusa-thumb.webp",
      width: 1492,
      height: 1800,
      alt: "정은선, 《여의도 소도수사》 — 나무 창과 테이블, 의자가 놓인 실내를 그린 스케치",
    },
  },
  {
    slug: "queens-garden",
    title: "퀸즈가든",
    subtitle: "Watercolor & Pen on Paper",
    image: {
      src: "/artworks/sketchbook/queens-garden.webp",
      thumb: "/artworks/sketchbook/queens-garden-thumb.webp",
      width: 1350,
      height: 1800,
      alt: "정은선, 《퀸즈가든》 — 월남쌈과 사브 상차림을 그린 수채 스케치",
    },
  },
  {
    slug: "chodongjip-tomntoms",
    title: "초동집 · 탐앤탐스",
    subtitle: "Watercolor & Pen on Paper",
    image: {
      src: "/artworks/sketchbook/chodongjip-tomntoms.webp",
      thumb: "/artworks/sketchbook/chodongjip-tomntoms-thumb.webp",
      width: 1398,
      height: 1800,
      alt: "정은선, 《초동집 · 탐앤탐스》 — 디저트와 커피 잔을 늘어놓은 수채 스케치",
    },
  },
  {
    slug: "gyukatsu-jeong",
    title: "용리단길 규카츠정",
    subtitle: "Pen & Marker on Paper",
    image: {
      src: "/artworks/sketchbook/gyukatsu-jeong.webp",
      thumb: "/artworks/sketchbook/gyukatsu-jeong-thumb.webp",
      width: 1433,
      height: 1800,
      alt: "정은선, 《용리단길 규카츠정》 — 식사 장면을 네 칸으로 나누어 그린 흑백 스케치",
    },
  },
  {
    slug: "yeouidogam",
    title: "여의도감",
    subtitle: "Watercolor & Pen on Grid Paper",
    image: {
      src: "/artworks/sketchbook/yeouidogam.webp",
      thumb: "/artworks/sketchbook/yeouidogam-thumb.webp",
      width: 1350,
      height: 1800,
      alt: "정은선, 《여의도감》 — 김밥과 사시미 상차림, 감(마름) 열매를 그린 스케치",
    },
  },
  {
    slug: "neoseom-kalguksu",
    title: "너섬 칼국수 · 바다드림",
    subtitle: "Watercolor on Grid Paper",
    image: {
      src: "/artworks/sketchbook/neoseom-kalguksu.webp",
      thumb: "/artworks/sketchbook/neoseom-kalguksu-thumb.webp",
      width: 1350,
      height: 1800,
      alt: "정은선, 《너섬 칼국수 · 바다드림》 — 강과 다리, 들판이 이어진 풍경을 그린 수채화",
    },
  },
  {
    slug: "bakseonyeong-gimbap",
    title: "박선영 김밥 · ALL ROUND",
    subtitle: "Colored Pencil on Grid Paper",
    image: {
      src: "/artworks/sketchbook/bakseonyeong-gimbap.webp",
      thumb: "/artworks/sketchbook/bakseonyeong-gimbap-thumb.webp",
      width: 1385,
      height: 1800,
      alt: "정은선, 《박선영 김밥 · ALL ROUND》 — 김밥과 ALL ROUND 간판, 계단을 그린 스케치",
    },
  },
];

export const journal: PaperWork[] = [
  {
    slug: "france-chenonceau-carcassonne",
    title: "프랑스 남부 여행기",
    subtitle: "쉬농소성 · 카르카손",
    note: "루아르의 쉬농소성과 카르카손 성곽을 따라 걸으며 붙인 사진과 지도, 그리고 그날의 기록.",
    image: {
      src: "/artworks/journal/france-chenonceau-carcassonne.webp",
      thumb: "/artworks/journal/france-chenonceau-carcassonne-thumb.webp",
      width: 1800,
      height: 1144,
      alt: "정은선, 프랑스 남부 여행기 — 쉬농소성과 카르카손을 다녀온 펼침면 일기, 사진과 손글씨",
    },
  },
  {
    slug: "paris-walking-map",
    title: "파리 시내 산책 지도",
    subtitle: "파리 · 손그림 지도와 일기",
    note: "에펠탑에서 뤽상부르까지, 걸어서 지나온 파리의 거리를 직접 그린 지도와 그날의 메모.",
    image: {
      src: "/artworks/journal/paris-walking-map.webp",
      thumb: "/artworks/journal/paris-walking-map-thumb.webp",
      width: 1800,
      height: 1200,
      alt: "정은선, 파리 시내 산책 지도 — 에펠탑·루브르·오르세를 잇는 손그림 지도와 여행 메모",
    },
  },
  {
    slug: "normandy-etretat-mont-saint-michel",
    title: "노르망디 여행기",
    subtitle: "에트르타 · 몽생미셸",
    note: "에트르타 해안과 몽생미셸. 노르망디의 해안선을 따라 남긴 그림과 글.",
    image: {
      src: "/artworks/journal/normandy-etretat-mont-saint-michel.webp",
      thumb: "/artworks/journal/normandy-etretat-mont-saint-michel-thumb.webp",
      width: 1800,
      height: 1258,
      alt: "정은선, 노르망디 여행기 — 에트르타와 몽생미셸로 이어지는 해안선 지도와 펼침면 일기",
    },
  },
  {
    slug: "provence-italy-verdon-nice-bologna",
    title: "프로방스 · 이탈리아 여행기",
    subtitle: "베르동 · 니스 · 볼로냐",
    note: "베르동 협곡과 니스의 바다, 볼로냐의 골목까지 이어진 여행 일기.",
    image: {
      src: "/artworks/journal/provence-italy-verdon-nice-bologna.webp",
      thumb: "/artworks/journal/provence-italy-verdon-nice-bologna-thumb.webp",
      width: 1800,
      height: 1061,
      alt: "정은선, 프로방스·이탈리아 여행기 — 베르동 협곡과 니스, 볼로냐를 지나온 펼침면 일기",
    },
  },
  {
    slug: "family-dinner-youni",
    title: "연이와 우리가족 외식",
    subtitle: "가족 외식 일기",
    note: "연이와 함께한 외식 자리. 고기와 냉면, 그리고 그날의 짧은 메모.",
    image: {
      src: "/artworks/journal/family-dinner-youni.webp",
      thumb: "/artworks/journal/family-dinner-youni-thumb.webp",
      width: 1345,
      height: 1800,
      alt: "정은선, 연이와 우리가족 외식 — 외식 자리의 사진과 손글씨 메모로 채운 일기장 한 장",
    },
  },
];

export const paperCounts = {
  acrylic: 0, // page.tsx에서 artworks.length로 채웁니다.
  sketchbook: sketchbook.length,
  journal: journal.length,
};
