export type CarouselSlide = {
  alt: string;
  label: string;
  publishedAt?: string;
  slug: string;
  src: string;
  title: string;
};

export const carouselSlides: CarouselSlide[] = [
  {
    label: "01",
    slug: "cybersecurity-undergraduate-program",
    title: "喜报：新增网络空间安全本科专业",
    src: "/images/researchers.png",
    alt: "网络空间安全专业研究人员",
  },
  {
    label: "02",
    slug: "intelligent-computing",
    title: "信息科学与工程学院（网络空间安全学院）网络与信息安全科研团队党支部与信息技术中心党支部党建联建正式签约",
    src: "/images/dangjianqianyue.jpg",
    alt: "党建签约",
  },
  {
    label: "03",
    slug: "collaborative-exploration",
    title: "协作探索",
    src: "/images/hero-research-team.png",
    alt: "研究团队围绕智能系统展开讨论",
  },
  {
    label: "04",
    slug: "trusted-systems",
    title: "可信系统",
    src: "/images/hero-secure-systems.png",
    alt: "网络安全与高性能计算研究环境",
  },
];

export function getCarouselSlide(slug: string) {
  return carouselSlides.find((slide) => slide.slug === slug);
}
