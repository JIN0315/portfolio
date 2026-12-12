import type { Metadata } from "next";
import { Noto_Sans_JP, M_PLUS_Rounded_1c, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

const mPlusRounded1c = M_PLUS_Rounded_1c({
  variable: "--font-m-plus-rounded-1c",
  weight: ["800", "900"],
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jin Maekawa Portfolio",
  description: "前川仁のポートフォリオサイトです。大学祭を支える開発チームでWebサービスを作っている学生です。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${mPlusRounded1c.variable} ${jetBrainsMono.variable} h-full`}
    >
      <body className="bg-nb-bg text-nb-ink antialiased [word-break:auto-phrase] text-pretty">{children}</body>
    </html>
  );
}
