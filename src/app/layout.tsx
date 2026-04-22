import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "ProgrammingLearner | 基礎から学ぶプログラミング",
  description: "プログラミング言語を基礎からしっかり学べるプラットフォーム。Googleアカウントで進捗を自動保存。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.variable} ${outfit.variable} antialiased`}>
        <div className="gradient-bg" />
        <main className="relative min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
