import Link from "next/link";
import { latestNews } from "../latest-news";

export default function NewsPage() {
  return <main className="news-page"><div className="news-page-layout"><section className="news-page-content">
    <Link className="detail-back" href="/#top">← 返回首页</Link>
    <p className="news-page-label">NEWS</p><h1>最新资讯</h1>
    <div className="news-archive">{latestNews.map((item) => <article id={`news-${item.slug}`} key={item.slug}><time>{item.date}</time><div><p>{item.category}</p><h2><Link href={`/news/${item.slug}`}>{item.title}</Link></h2></div></article>)}</div>
  </section><aside className="news-timeline" aria-label="资讯时间轴"><p>时间轴</p><nav>{latestNews.map((item) => <a href={`#news-${item.slug}`} key={item.slug}><time>{item.date.slice(0, 7)}</time></a>)}</nav></aside></div></main>;
}
