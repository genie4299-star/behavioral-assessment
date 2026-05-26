import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "행동유형 진단",
  description: "18개 문항으로 알아보는 나의 행동 유형 — 추진형 · 분석형 · 배려형 · 표현형",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-gray-50 antialiased">{children}</body>
    </html>
  );
}
