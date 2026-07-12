import Link from "next/link";
import { notFound } from "next/navigation";
import { getResearchDirection, researchDirections } from "../../research-directions";

type ResearchDirectionPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return researchDirections.map(({ slug }) => ({ slug }));
}

export default async function ResearchDirectionPage({ params }: ResearchDirectionPageProps) {
  const { slug } = await params;
  const direction = getResearchDirection(slug);
  if (!direction) notFound();

  return <main className="subpage"><section className="subpage-content">
    <Link className="detail-back" href="/research-directions">← 返回研究方向</Link>
    <p className="subpage-label">{direction.english}</p><h1>{direction.title}</h1><div className="subpage-divider" />
    <h2>内容待补充</h2><p className="subpage-lead">这里将用于展示“{direction.title}”的研究背景、团队成果与相关项目介绍。</p>
  </section></main>;
}
