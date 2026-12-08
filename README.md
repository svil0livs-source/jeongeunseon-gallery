# 정은선 — 작가 공식 홈페이지 (모노그래프)

정은선 작가님의 아크릴화 네 점을 위한 온라인 개인전 《오래 바라본 것들》.
Next.js(App Router) + TypeScript + Tailwind CSS v4로 만들었고, 정적 데이터만으로 동작합니다.
디자인은 `artista.kr` 같은 **작가 공식 홈페이지(모노그래프)** 형식입니다.

## 화면 구성

| 순서 | 섹션 | 내용 |
| --- | --- | --- |
| — | 히어로 | 대표작 《딸, 엄마》 풀스크린(100svh) + `Memories in` *`Acrylic`* + "세월을 건너, 오래 바라본 것들" + `VIEW WORKS ───` |
| 01 | 스테이트먼트 밴드 | 작가 한 줄 스테이트먼트 · REPUBLIC OF KOREA |
| 02 | SELECTED WORKS `#works` | 네 점의 원화. 작품 아래에 작품 설명 첫 문장 발췌, 클릭하면 순백 라이트박스에서 설명 전문 |
| 03 | SURFACE & DETAIL `#detail` | 원본에서 골라 낸 여덟 컷 클로즈업 |
| 04 | ABOUT THE ARTIST `#about` | 작가 노트 |
| 05 | SELECTED CAREER `#exhibitions` | 전시·수상 목록 |
| — | 큰따옴표 배너 | 《딸, 엄마》 작품 노트에서 인용 |
| 06 | GUESTBOOK `#guestbook` | 방명록 — 이름·한마디·인상 깊었던 작품, 관리자 삭제 |
| 07 | CONTACT `#contact` | 문의 안내 + 전시 정보 |
| — | 푸터 | `BACK TO TOP ↑` |

색: 딥 다크 `#111111`/`#0C0C0B` · 본 화이트 `#FFFFFF` · 오프화이트 `#F4F2EC` · 헤어라인 `#E4E0D7`.
활자: 영문 디스플레이 **Cormorant Garamond**(이탤릭 포함), 한글 **Noto Serif KR / Noto Sans KR**.

## 작품과 이미지

| 순서 | 제목 | 파일 |
| --- | --- | --- |
| 01 | 《사과》 | `public/artworks/apples.jpg` |
| 02 | 《딸, 엄마》 | `public/artworks/mother-and-daughter.jpg` |
| 03 | 《어느새 여기까지》 | `public/artworks/lakeside-autumn.jpg` |
| 04 | 《도약》 | `public/artworks/leap.jpg` |

원화는 재압축하지 않고 원본 JPEG 그대로 게재합니다(붓터치·질감 보존).

**SURFACE & DETAIL 여덟 컷**은 위 원본에서 실제로 잘라 낸 파일입니다 — `public/artworks/details/`
(`apples-highlight`, `daughter-hat`, `lantern-leaves`, `apples-green`, `canal-water`, `lantern-water`,
`leap-spray`, `leap-dolphin`).
모두 3:2 비율이고, 크롭 좌표는 `src/data/details.ts`와 `scripts/make-details.py`에 함께 적어 두었습니다
(`python3 scripts/make-details.py`로 언제든 다시 만들 수 있습니다 — PIL 필요).

## 방명록 (GUESTBOOK)

관람객이 로그인 없이 이름과 한마디를 남기는 섹션입니다. 저장은 서버리스 Redis(Upstash REST)를
의존성 없이 `fetch`로 호출합니다.

| 파일 | 역할 |
| --- | --- |
| `src/components/GuestbookSection.tsx` | `#guestbook` 섹션 — 작성 폼·목록·관리자 삭제 모드 |
| `src/app/api/guestbook/route.ts` | `GET` 목록(최대 100) · `POST` 작성(검증·honeypot) · `DELETE` 관리자 삭제 |
| `src/lib/guestbook.ts` | Upstash REST 저장소 연동·입력 정리 |

### 환경변수 (Vercel)

- **저장소** — `KV_REST_API_URL`+`KV_REST_API_TOKEN` 또는 `UPSTASH_REDIS_REST_URL`+`UPSTASH_REDIS_REST_TOKEN`
  중 **한 쌍**만 있으면 됩니다. Vercel Dashboard → **Storage** → Upstash Redis를 만들고 프로젝트에
  **Connect** 하면 자동으로 들어옵니다.
- **관리자 삭제** — `GUESTBOOK_ADMIN_KEY` 에 원하는 비밀번호를 넣으면 방명록 하단 `관리` 버튼으로
  글별 **삭제**가 나타납니다. 비워 두면 삭제만 꺼지고 작성·조회는 그대로 동작합니다.

저장소가 아직 연결되지 않으면 API는 `configured: false` 로 응답하고 화면은 안내 문구만 보여 줍니다
(500 오류 없음). 연결 후에는 재배포하면 바로 글을 남길 수 있습니다.

## 고칠 곳

- **작품·작가 글·발췌** — `src/data/artworks.ts`
  - `note`는 **문단 배열**입니다. 작가님이 쓴 글을 문단 단위로 넣으면 라이트박스에 문단 구분 그대로 표시됩니다.
  - `excerpt`는 전시실 카드에 보이는 첫 문장입니다. `note`가 빈 배열이면 카드·라이트박스에서 글 자리가 통째로 생략됩니다.
  - `year`·`dimensions`가 `null`이면 화면에서 그 줄이 조용히 생략됩니다(`Acrylic on Canvas`만 남습니다).
  - 새 작품은 배열에 객체를 하나 더 넣고 이미지를 `public/artworks/`에 추가하면 됩니다.
  - 배치는 같은 파일의 `workLayout`(1~3번, 왼쪽/오른쪽 교대)이 정하고, 4번째부터는 기본 리듬을 따릅니다.
- **디테일 크롭** — `src/data/details.ts` (파일 경로·원본 픽셀 크기·작품명·한 줄 설명)
- **전시명·히어로 카피·스테이트먼트·인용문·문의** — `src/data/exhibition.ts`
  - `contact.email`에 주소를 넣으면 CONTACT 섹션에 mailto 링크가 나타납니다. 비어 있으면 안내 문구만 남습니다.
  - `awards` 배열에 `{ year, title, detail }`을 넣으면 SELECTED CAREER 표에 이어지고, 지난 전시는 `pastExhibitions`에 넣습니다.
    표는 연도 내림차순으로 정렬되며, 같은 연도 안에서는 적은 순서를 그대로 둡니다.
- **배포 도메인** — `src/data/exhibition.ts`의 `SITE_URL`.

## 스크립트

```bash
npm install
npm run dev      # 개발 서버
npm run lint
npx tsc --noEmit
npm run build && npm start
```

## 구성

- `src/app/page.tsx` — 히어로·스테이트먼트·전시실·디테일·작가·전시/수상·인용 배너·방명록·문의·푸터
- `src/components/SiteHeader.tsx` — 다크 고정 헤더(스크롤 시 반투명 → 솔리드), 모바일 전체화면 메뉴
- `src/components/ArtworkGallery.tsx` — 작품 카드 + 순백 라이트박스(작가의 글 전문, 키보드 ←/→/Esc, 스와이프, 포커스 트랩)
- `src/components/GuestbookSection.tsx` — 방명록 폼·목록·관리자 삭제 모드
- `src/app/api/guestbook/route.ts` — 방명록 GET/POST/DELETE API
- `src/lib/guestbook.ts` — Upstash Redis REST 연동
- `src/app/layout.tsx` — 메타데이터·OG 태그, 폰트
