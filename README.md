# 정은선 개인전 — 아크릴화 온라인 갤러리

정은선 작가님의 아크릴화 세 점을 위한 온라인 개인전 페이지입니다.
Next.js(App Router) + TypeScript + Tailwind CSS v4로 만들었고, 정적 데이터만으로 동작합니다.

## 지금 걸린 작품

| 순서 | 제목 | 파일 |
| --- | --- | --- |
| 01 | 《사과》 | `public/artworks/apples.jpg` |
| 02 | 《딸, 엄마》 | `public/artworks/mother-and-daughter.jpg` |
| 03 | 《어느새 여기까지》 | `public/artworks/lakeside-autumn.jpg` |

이미지는 재압축하지 않고 원본 JPEG 그대로 게재합니다(붓터치·질감 보존).

## 고칠 곳

- **작품·해설·연도·크기** — `src/data/artworks.ts` 한 파일만 수정하면 전시실 그리드, 라이트박스, SEO가 함께 바뀝니다.
  새 작품은 배열에 객체를 하나 더 넣고 이미지를 `public/artworks/`에 추가하면 됩니다.
- **전시명·작가 소개·수상 이력·전시 안내** — `src/data/exhibition.ts`.
  수상 이력은 `awards`의 `pending: false`로 바꾸고 `year`·`title`·`detail`을 채우면 확정 표기로 전환됩니다.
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

- `src/app/page.tsx` — 히어로(전시 소개·수상 이력), 전시실, 작가 노트·전시 안내
- `src/components/ArtworkGallery.tsx` — 작품 그리드 + 전체 화면 라이트박스(키보드 ←/→/Esc, 스와이프)
- `src/app/layout.tsx` — 메타데이터·OG 태그, Noto Serif KR / Noto Sans KR 웹폰트
- 색: 미술관 벽면 미색 `#FAF8F4`, 먹색 `#1C1A17`, 시에나 포인트 `#A35A34`
