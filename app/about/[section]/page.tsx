import Link from "next/link";
import { notFound } from "next/navigation";

const sections = {
  overview: { title: "实验室概括", label: "ABOUT THE LAB" },
  people: { title: "实验室人员", label: "PEOPLE" },
  facilities: { title: "实验室配置", label: "FACILITIES" },
} as const;

type AboutPageProps = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { section } = await params;
  const content = sections[section as keyof typeof sections];
  if (!content) notFound();

  return <main className="subpage"><section className="subpage-content">
    <Link className="detail-back" href="/#top">← 返回首页</Link>
    <p className="subpage-label">{content.label}</p><h1>{content.title}</h1>
    {section === "overview" && <><div className="subpage-divider" /><p className="subpage-lead">网络空间安全实验室隶属于浙江理工大学信息科学与工程学院（网络空间安全学院）。我们以开放、求真、协作为信念，聚焦智能时代的关键技术问题。</p><div className="about-metrics">{[["6+", "核心研究方向"], ["42", "在读博硕士生"], ["30+", "合作机构与企业"], ["¥12M", "近三年科研经费"]].map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}</div></>}
    {section === "people" && <><div className="subpage-divider" /><article className="about-person"><p className="subpage-label">LAB DIRECTOR</p><h2>王立新 <small>教授 / 博士生导师</small></h2><p>长期从事人工智能安全、隐私计算与分布式系统研究。主持国家自然科学基金等项目 10 余项，在国内外重要期刊与会议发表论文 100 余篇。</p><div className="tags"><span>人工智能安全</span><span>隐私计算</span><span>可信软件</span></div></article><article className="about-students"><p className="subpage-label">STUDENTS</p><h2>学生团队</h2><p>来自计算机、软件工程、数学等不同学科背景的年轻研究者，在这里将想法变成真实的影响力。</p></article></>}
    {section === "facilities" && <><div className="subpage-divider" /><h2>内容待补充</h2><p className="subpage-lead">这里将用于展示实验室的场地、设备、计算资源与科研服务配置。</p></>}
  </section></main>;
}
