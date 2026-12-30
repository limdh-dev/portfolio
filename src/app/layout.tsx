import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { join } from "node:path";
import { versionOf } from "../../scripts/asset-version.mjs";
import "./globals.css";

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
});

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const publicDir = join(process.cwd(), "public");
// public/ 파일 주소에 `?v=<내용 해시>`를 붙입니다. 빌드 후에 HTML만 고치면 hydration이 어긋나므로 렌더할 때 붙입니다.
const asset = (path: string) => `${base}${path}?v=${versionOf(join(publicDir, path), publicDir)}`;

export const metadata: Metadata = {
  title: "임도현 | Java / Spring 백엔드 개발자",
  description: "보험, 커머스, 공공 도메인의 웹과 앱 서비스를 개발하고 운영해 온 백엔드 개발자 임도현의 포트폴리오",
};

// 저장된 테마를 첫 렌더 전에 적용해 깜빡임을 막습니다.
const themeInit = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${mono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href={asset("/shared/pretendard.css")} />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Script
          data-goatcounter="https://limdohyun.goatcounter.com/count"
          src="https://gc.zgo.at/count.js"
          strategy="afterInteractive"
        />
        <Script src={asset("/shared/analytics.js")} strategy="afterInteractive" />
      </body>
    </html>
  );
}
