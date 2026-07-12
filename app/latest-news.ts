export type LatestNewsItem = {
  category: string;
  date: string;
  slug: string;
  title: string;
};

export const latestNews: LatestNewsItem[] = [
  { date: "2025.01.18", title: "实验室三项成果入选国际顶级会议 AAAI 2025", category: "学术成果", slug: "aaai-2025-achievements" },
  { date: "2024.12.06", title: "与杭州数智科技集团签署产学研合作协议", category: "合作交流", slug: "industry-academia-collaboration" },
  { date: "2024.10.25", title: "2025 年春季招收博士、硕士研究生", category: "招生信息", slug: "2025-spring-admissions" },
  { date: "2024.09.18", title: "网络安全学术交流资讯（内容待补充）", category: "研究交流", slug: "cybersecurity-academic-exchange" },
  { date: "2024.07.05", title: "网络空间安全专题活动资讯（内容待补充）", category: "学术活动", slug: "cybersecurity-special-event" },
  { date: "2024.04.22", title: "实验室科研进展资讯（内容待补充）", category: "科研动态", slug: "research-progress-update" },
];

export function getLatestNews(slug: string) {
  return latestNews.find((item) => item.slug === slug);
}
