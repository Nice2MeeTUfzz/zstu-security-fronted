export type ResearchDirection = {
  english: string;
  slug: string;
  title: string;
};

export const researchDirections: ResearchDirection[] = [
  { title: "可信人工智能", english: "TRUSTWORTHY AI", slug: "trustworthy-ai" },
  { title: "网络与数据安全", english: "CYBER & DATA SECURITY", slug: "cyber-data-security" },
  { title: "智能系统与边缘计算", english: "INTELLIGENT SYSTEMS", slug: "intelligent-systems" },
];

export function getResearchDirection(slug: string) {
  return researchDirections.find((direction) => direction.slug === slug);
}
