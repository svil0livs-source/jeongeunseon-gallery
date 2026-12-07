import type { Metadata, Viewport } from "next";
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
  "정은선 작가의 아크릴화 온라인 개인전 《오래 바라본 것들》. 사과, 딸 엄마, 어느새 여기까지 — 세 점의 아크릴 원화를 원본 화질로 감상하는 온라인 갤러리입니다.";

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
  themeColor: "#faf8f4",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="grain bg-wall text-ink antialiased">{children}</body>
    </html>
  );
}
