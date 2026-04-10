import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { FloatingChat } from "@/components/FloatingChat";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Feynman Learning Hub",
  description: "费曼学习法 · 知识库 · 模拟面试",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        {children}
        <FloatingChat />
      </body>
    </html>
  );
}
