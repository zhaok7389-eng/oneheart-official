import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "OneHeart - 跨境电商智能决策服务商",
  description: "用心出海，智见全球。为出海企业提供智能决策支持，让全球化增长更确定。",
  keywords: "跨境电商,出海,智能决策,TikTok Shop,全球化",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
