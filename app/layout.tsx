import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { Footer, Header } from "./components";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aiautolab.net"),
  title: {
    default: "AIAutoLab | 学ぶも、眺めるも、飛ぶも。",
    template: "%s | AIAutoLab",
  },
  description:
    "AIAutoLabは、ITパスポート・情報セキュリティマネジメント・基本情報技術者・FP1〜3級の過去問題集アプリ（全問解説つき）や生成AIパスポートの問題集アプリなど、シンプルで使いやすいモバイルアプリを企画・開発・運営しています。",
  icons: {
    icon: "/assets/images/logo.svg",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "AIAutoLab",
    title: "AIAutoLab | 学ぶも、眺めるも、飛ぶも。",
    description: "学習アプリから実用ツールまで、シンプルで使いやすいモバイルプロダクトを。",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "学ぶも、眺めるも、飛ぶも。AIAutoLab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AIAutoLab | 学ぶも、眺めるも、飛ぶも。",
    description: "学習アプリから実用ツールまで、シンプルで使いやすいモバイルプロダクトを。",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // 法務ページは描画前に lang などを書き換えるので、差の警告を止める（legal-language.tsx）
    <html lang="ja" suppressHydrationWarning>
      <body className={notoSansJp.variable}>
        <a className="skip-link" href="#main-content">
          本文へ移動
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
