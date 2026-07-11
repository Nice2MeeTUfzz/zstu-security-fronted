import type { Metadata } from "next";
import "./globals.css";
import "./hero-adjustments.css";

export const metadata: Metadata = {
  title: "智算与可信系统实验室 | ICSS Lab",
  description: "智算与可信系统实验室官方网站",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
