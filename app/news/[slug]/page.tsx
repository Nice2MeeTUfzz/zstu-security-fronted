import Link from "next/link";
import { notFound } from "next/navigation";
import { getLatestNews, latestNews } from "../../latest-news";

type NewsDetailPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return latestNews.map(({ slug }) => ({ slug }));
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const item = getLatestNews(slug);
  if (!item) notFound();

  return <main className="news-page"><section className="news-page-content news-detail-content">
    <Link className="detail-back" href="/news">← 返回最新资讯</Link>
    <p className="news-page-label">{item.category}</p><h1>{item.title}</h1><div className="detail-meta"><time>发布日期：{item.date}</time></div>
    <h2>内容待补充</h2><p>这里将用于展示“{item.title}”的完整资讯内容与相关附件。</p>
  </section></main>;
}
