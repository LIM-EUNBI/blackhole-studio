import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { absoluteUrl, withBasePath, siteUrl } from "@/lib/deployment";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "BLACKHOLE STUDIO — 일상 속, 새로운 재미.", template: "%s — BLACKHOLE STUDIO" },
  description: "새로운 시선과 자유로운 상상력으로 일상 속 게임 경험을 만드는 독립 게임 스튜디오.",
  openGraph: { title: "BLACKHOLE STUDIO", description: "NEW WAYS TO PLAY.", type: "website", locale: "ko_KR", url: siteUrl, images: [absoluteUrl("/assets/blackhole-logo.png")] },
  icons: { icon: withBasePath("/assets/blackhole-logo.png"), apple: withBasePath("/assets/blackhole-logo.png") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body><a className="skip-link" href="#content">본문 바로가기</a><Header />{children}<Footer /></body></html>;
}
