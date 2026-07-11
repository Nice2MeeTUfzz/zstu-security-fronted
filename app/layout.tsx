import type { Metadata } from "next";
import "./globals.css";
import "./hero-adjustments.css";

export const metadata: Metadata = {
  title: "浙江理工大学网络空间安全实验室 | Cyberspace Security Laboratory",
  description: "网络空间安全实验室官方网站",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
