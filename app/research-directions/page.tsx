import Link from "next/link";
import { researchDirections } from "../research-directions";

export default function ResearchDirectionsPage() {
  return <main className="subpage"><section className="subpage-content">
    <Link className="detail-back" href="/#top">← 返回首页</Link>
    <p className="subpage-label">RESEARCH</p><h1>研究方向</h1><div className="subpage-divider" />
    <div className="direction-list">{researchDirections.map((direction) => <Link href={`/research-directions/${direction.slug}`} key={direction.slug}><span>{direction.english}</span><b>{direction.title}</b><i>→</i></Link>)}</div>
  </section></main>;
}
