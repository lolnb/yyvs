import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://yyvs.com"),
  title: "数字化需求探索",
  description: "积极沟通 一起实现。我会帮你评估项目复杂程度、工作量与排期计划。",
  applicationName: "数字化需求探索",
  openGraph: {
    title: "数字化需求探索",
    description: "积极沟通 一起实现。我会帮你评估项目复杂程度、工作量与排期计划。",
    url: "https://yyvs.com",
    siteName: "数字化需求助手",
    type: "website",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-black font-sans text-white">
        {children}
      </body>
    </html>
  )
}
