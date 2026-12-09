import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/noto-serif-kr/300.css";
import "@fontsource/noto-serif-kr/400.css";
import "@fontsource/noto-serif-kr/500.css";
import "@fontsource/noto-serif-kr/600.css";
import "@fontsource/noto-sans-kr/300.css";
import "@fontsource/noto-sans-kr/400.css";
import "@fontsource/noto-sans-kr/500.css";
import "@fontsource/noto-sans-kr/600.css";
import "./globals.css";
import { artist, SITE_URL } from "@/data/exhibition";

const siteTitle = "정은선 작가 온라인 갤러리 · 개인전 《오래 바라본 것들》";
const description =
  "정은선 작가의 온라인 개인전 《오래 바라본 것들》. 아크릴 원화 스물다섯 점과 어반 스케치·수채 스케치북 스물다섯 장, 여행·일상 일기 다섯 권을 원본 화질로 감상하는 온라인 갤러리입니다.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: "%s · 정은선",
  },
  description,
  keywords: [
    "정은선",
    "정은선 작가",
    "정은선 개인전",
    "아크릴화",
    "아크릴화 온라인 갤러리",
    "온라인 개인전",
    "정물화",
    "풍경화",
    "사과",
    "딸 엄마",
    "어느새 여기까지",
    "도약",
    "어반 스케치",
    "수채화",
    "스케치북",
    "여행 일기",
    "Acrylic on Canvas",
  ],
  authors: [{ name: artist.nameKo }],
  creator: artist.nameKo,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    siteName: `${artist.nameKo} 온라인 갤러리`,
    title: siteTitle,
    description,
    images: [
      {
        url: "/artworks/apples.jpg",
        width: 1341,
        height: 2048,
        alt: `${artist.nameKo}, 《사과》 — Acrylic on Canvas`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description,
    images: ["/artworks/apples.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0b",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
