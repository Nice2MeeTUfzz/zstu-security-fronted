import Link from "next/link";
import { notFound } from "next/navigation";
import { carouselSlides, getCarouselSlide } from "../../carousel-slides";
import { latestNews } from "../../latest-news";

type ResearchDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return carouselSlides.map(({ slug }) => ({ slug }));
}

export default async function ResearchDetailPage({ params }: ResearchDetailPageProps) {
  const { slug } = await params;
  const slide = getCarouselSlide(slug);

  if (!slide) notFound();

  return <main className="detail-page"><div className="detail-layout">
    <section className="detail-content">
      <Link className="detail-back" href="/#top">← 返回首页</Link>
      <h1>{slide.title.replace(/\r?\n/g, "")}</h1>
      <div className="detail-meta"><time>发布日期：{slide.publishedAt ?? "待补充"}</time></div>
      <h2>内容待补充</h2>
      <p>这里将用于展示“{slide.title}”相关的研究背景、项目成果、团队动态与延伸阅读内容。</p>
    </section>
    <aside className="detail-latest" aria-label="最新资讯"><Link className="detail-latest-heading" href="/news">最新资讯 <span>→</span></Link><div className="detail-latest-list">{latestNews.slice(0, 3).map((item) => <article key={item.slug}><time>{item.date}</time><Link href={`/news/${item.slug}`}>{item.title}</Link></article>)}</div></aside>
  </div>
  </main>;
}
