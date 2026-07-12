import {HeroCarousel} from "./components/hero-carousel";
import Link from "next/link";
import {latestNews} from "./latest-news";

function Brand() {
    return <a className="brand" href="#top" aria-label="返回首页"><span className="brand-mark"><img
        src="/images/zstulogo.jpg"
        alt="浙江理工大学校徽"/></span><span><strong>浙江理工大学网络空间安全实验室</strong><small>Zhejiang Sci-Tech University Cyberspace Security Laboratory</small></span></a>;
}

export default function Home() {
    return <>
        <header className="site-header"><Brand/>
            <nav className="site-nav" aria-label="主导航">
                <div className="nav-menu"><Link href="/about/overview">关于我们</Link>
                    <div className="nav-dropdown"><Link href="/about/overview">实验室概括</Link><Link
                        href="/about/people">实验室人员</Link><Link href="/about/facilities">实验室配置</Link></div>
                </div>
                <div className="nav-menu"><Link href="/research-directions">研究方向</Link>
                    <div className="nav-dropdown"><Link
                        href="/research-directions/trustworthy-ai">可信人工智能</Link><Link
                        href="/research-directions/cyber-data-security">网络与数据安全</Link><Link
                        href="/research-directions/intelligent-systems">智能系统与边缘计算</Link></div>
                </div>
                <Link href="/news">最新资讯</Link></nav>
            <a className="nav-contact" href="mailto:icss@example.edu">联系实验室 <span>↗</span></a></header>
        <main id="top">
            <HeroCarousel/>
            <section className="news section" id="news">
                <div className="section-heading">
                    <div><h2>最新动态</h2></div>
                    <Link className="arrow-link" href="/news">查看全部 <span>→</span></Link></div>
                <div className="news-list">{latestNews.slice(0, 3).map(({date, title, category, slug}) => <article
                    key={slug}>
                    <time className="home-news-date">{date.slice(0, 7)}</time>
                    <h3><Link href={`/news/${slug}`}>{title}</Link></h3><span>{category}</span></article>)}</div>
            </section>
        </main>
        <footer className="site-footer">
            <a className="footer-logo" href="#top" aria-label="返回首页"><img src="/images/zstuLOGO.png" alt="浙江理工大学校徽"/></a>
            <address className="footer-address">
                <strong>联系我们</strong><span>地址：浙江省杭州市钱塘区下沙高教园区2号大街928号</span>
                <span>邮编：310018</span>
                <span>邮箱：xxxxxx@zstu.com</span>
            </address>
        </footer>
    </>;
}
