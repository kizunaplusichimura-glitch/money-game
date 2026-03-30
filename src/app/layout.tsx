import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "おかいものゲーム - おかねをまなぼう！",
  description: "未就学児向けのお金の使い方学習ゲーム",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
