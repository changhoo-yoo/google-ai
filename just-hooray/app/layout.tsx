import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "just hooray | 밝고 친근한 실내 목공",
  description:
    "3D 렌더링 설계부터 단계별 시공 실사진 공유, 완성 시공 사례까지 투명하게 기록하는 실내 목공 브랜드 just hooray입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#F7F4EF] text-[#2C221E]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
