# 정은선 개인전 — 아크릴화 온라인 갤러리

정은선 작가님의 아크릴화 세 점을 위한 온라인 개인전 페이지입니다.
Next.js(App Router) + TypeScript + Tailwind CSS v4로 만들었고, 정적 데이터만으로 동작합니다.

디자인은 **화이트 큐브** — 순백 벽면(`#FFFFFF`), 깊은 먹색 타이포(`#111111`), 1px 헤어라인(`#E5E5E5`).
액자·그라데이션·그림자 같은 장식은 걷어 내고 여백과 활자 크기만으로 갤러리를 만듭니다.

## 지금 걸린 작품

| 순서 | 제목 | 파일 |
| --- | --- | --- |
| 01 | 《사과》 | `public/artworks/apples.jpg` |
| 02 | 《딸, 엄마》 | `public/artworks/mother-and-daughter.jpg` |
| 03 | 《어느새 여기까지》 | `public/artworks/lakeside-autumn.jpg` |

이미지는 재압축하지 않고 원본 JPEG 그대로 게재합니다(붓터치·질감 보존).

## 고칠 곳

- **작품·해설·연도·크기** — `src/data/artworks.ts` 한 파일만 수정하면 전시실 배치, 라이트박스, SEO가 함께 바뀝니다.
  `year`·`dimensions`가 `null`이면 화면에서 그 줄이 **조용히 생략**됩니다(`Acrylic on Canvas`만 남습니다).
  새 작품은 배열에 객체를 하나 더 넣고 이미지를 `public/artworks/`에 추가하면 됩니다.
  전시실 배치는 같은 파일의 `workLayout`(1~3번)이 정하고, 4번째부터는 자동 리듬을 따릅니다.
- **전시명·작가 소개·전시 안내** — `src/data/exhibition.ts`.
- **수상 이력** — `src/data/exhibition.ts`의 `awards` 배열에 `{ year, title, detail }`을 넣으면
  작가 섹션에 인덱스 표로 나타납니다. **비어 있으면 아무 것도 그리지 않으므로** 미완성 표시가 화면에 남지 않습니다.
- **배포 도메인** — `src/data/exhibition.ts`의 `SITE_URL`(현재 `https://jeongeunseon-gallery.vercel.app` 가정).

## 스크립트

```bash
npm install
npm run dev      # 개발 서버
npm run lint
npx tsc --noEmit
npm run build && npm start
```

## 구성

- `src/app/page.tsx` — 헤더(좌 `JEONG EUN SEON`, 우 `전시·작품·작가`), 히어로(전시 구분·대표작·벽 라벨), 전시실, 작가·전시 안내, 푸터
- `src/components/ArtworkGallery.tsx` — 비대칭 에디토리얼 그리드 + 순백 라이트박스(키보드 ←/→/Esc, 스와이프, 포커스 트랩)
- `src/app/layout.tsx` — 메타데이터·OG 태그, Noto Serif KR / Noto Sans KR 웹폰트
- 색: 벽면 `#FFFFFF` / 보조 면 `#F9F9F8` / 먹색 `#111111` / 보조 `#666666` / 헤어라인 `#E5E5E5`
