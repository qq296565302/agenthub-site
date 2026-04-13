import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgentHub — 智能服务器监控与多智能体协作平台",
  description:
    "基于 Rust 构建的智能服务器监控平台，集成实时资源监控、飞书告警推送与多智能体协作（MAC），让运维从被动响应走向主动智能。",
  keywords: [
    "AgentHub",
    "服务器监控",
    "Rust",
    "飞书",
    "多智能体协作",
    "MAC",
    "运维",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased bg-cloud-gray text-near-black">{children}</body>
    </html>
  );
}
