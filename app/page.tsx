import { ChatAssistant } from "./components/chat-assistant";
import { HeroCarousel } from "./components/hero-carousel";

const research = [
  ["01", "可信人工智能", "TRUSTWORTHY AI", "✦"],
  ["02", "网络与数据安全", "CYBER & DATA SECURITY", "◌"],
  ["03", "智能系统与边缘计算", "INTELLIGENT SYSTEMS", "⌁"],
];
const news = [
  ["2025.01.18", "实验室三项成果入选国际顶级会议 AAAI 2025", "学术成果"],
  ["2024.12.06", "与杭州数智科技集团签署产学研合作协议", "合作交流"],
  ["2024.10.25", "2025 年春季招收博士、硕士研究生", "招生信息"],
];

function Brand() {
  return <a className="brand" href="#top" aria-label="返回首页"><span className="brand-mark"><img src="/images/zstulogo.jpg" alt="浙江理工大学校徽" /></span><span><strong>浙江理工大学网络空间安全实验室</strong><small>Zhejiang Sci-Tech University Cyberspace Security Laboratory</small></span></a>;
}

export default function Home() {
  return <>
    <header className="site-header"><Brand /><nav aria-label="主导航"><a href="#about">实验室简介</a><a href="#people">成员</a><a href="#research">研究方向</a><a href="#news">动态</a></nav><a className="nav-contact" href="mailto:icss@example.edu">联系实验室 <span>↗</span></a></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><p className="eyebrow"><span /> EST. 2018 · HANGZHOU, CHINA</p><h1>让智能更可靠，<br /><em>让技术更有人文温度。</em></h1><p className="hero-text">我们探索人工智能、网络空间安全与可信计算的交叉前沿，致力于构建安全、可解释、服务社会的智能系统。</p><div className="hero-actions"><a className="button" href="#about">走进实验室 <span>↓</span></a><a className="text-button" href="#lab-ai">向实验室 AI 提问 <span>→</span></a></div></div><HeroCarousel /></section>
      <section className="intro section" id="about"><p className="section-label">01 / ABOUT US</p><div className="intro-main"><h2>面向真实世界的<br />智能安全研究。</h2><div><p>智算与可信系统实验室隶属于浙江科技大学计算机科学与技术学院。我们以开放、求真、协作为信念，聚焦智能时代的关键技术问题。</p><a className="arrow-link" href="#research">了解我们的研究 <span>→</span></a></div></div><div className="metrics">{[["6+", "核心研究方向"], ["42", "在读博硕士生"], ["30+", "合作机构与企业"], ["¥12M", "近三年科研经费"]].map(([value, label]) => <div key={label}><b>{value}</b><span>{label}</span></div>)}</div></section>
      <section className="research section" id="research"><div className="section-heading"><div><p className="section-label">02 / RESEARCH</p><h2>研究方向</h2></div><p>以基础研究为根基，以关键场景为牵引。<br />在不确定中寻找可信的答案。</p></div><div className="research-grid">{research.map(([number, title, english, icon], index) => <article className={`research-card ${index === 0 ? "featured" : ""}`} key={number}><p>{number}</p><h3>{title}</h3><span>{english}</span><div className="card-icon">{icon}</div></article>)}</div></section>
      <section className="people section" id="people"><div className="section-heading"><div><p className="section-label">03 / PEOPLE</p><h2>与好奇的人同行</h2></div><a className="arrow-link" href="mailto:icss@example.edu">加入我们 <span>↗</span></a></div><div className="person-feature"><div className="portrait"><span>WL</span></div><div className="person-info"><p className="section-label">LAB DIRECTOR</p><h3>王立新 <small>教授 / 博士生导师</small></h3><p>长期从事人工智能安全、隐私计算与分布式系统研究。主持国家自然科学基金等项目 10 余项，在国内外重要期刊与会议发表论文 100 余篇。</p><div className="tags"><span>人工智能安全</span><span>隐私计算</span><span>可信软件</span></div></div><a className="round-link" href="mailto:wang@example.edu" aria-label="联系王教授">↗</a></div><div className="student-row"><div><p className="section-label">STUDENTS</p><h3>学生团队</h3></div><p>来自计算机、软件工程、数学等不同学科背景的年轻研究者，在这里将想法变成真实的影响力。</p><div className="student-avatars">{["陈", "林", "周", "徐", "+38"].map((name) => <span key={name}>{name}</span>)}</div></div></section>
      <section className="news section" id="news"><div className="section-heading"><div><p className="section-label">04 / NEWS</p><h2>最新动态</h2></div><a className="arrow-link" href="#top">查看全部 <span>→</span></a></div><div className="news-list">{news.map(([date, title, category]) => <article key={date}><time>{date}</time><h3>{title}</h3><span>{category}</span></article>)}</div></section>
    </main>
    <footer><Brand /><p>© 2025 ICSS Lab · Zhejiang University of Science and Technology</p><a href="#top">BACK TO TOP ↑</a></footer>
    <ChatAssistant />
  </>;
}
