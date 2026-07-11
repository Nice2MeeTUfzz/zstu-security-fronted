"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/hero-computing-lab.png", alt: "智能计算实验环境中的研究人员", label: "01", title: "智能计算" },
  { src: "/images/hero-research-team.png", alt: "研究团队围绕智能系统展开讨论", label: "02", title: "协作探索" },
  { src: "/images/hero-secure-systems.png", alt: "网络安全与高性能计算研究环境", label: "03", title: "可信系统" },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const goTo = (index: number) => setActive((index + slides.length) % slides.length);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => goTo(active + 1), 5000);
    return () => window.clearInterval(timer);
  }, [active, paused]);

  function onKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft") { event.preventDefault(); goTo(active - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); goTo(active + 1); }
  }

  return <section className="hero-carousel" aria-label="实验室科研场景轮播" tabIndex={0} onKeyDown={onKeyDown} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
    <div className="carousel-slides">{slides.map((slide, index) => <div className={`carousel-slide ${active === index ? "active" : ""}`} key={slide.src} aria-hidden={active !== index}><Image src={slide.src} alt={slide.alt} fill priority={index === 0} sizes="(max-width: 760px) 100vw, 44vw" /></div>)}</div>
    <div className="carousel-overlay" />
    <p className="carousel-label">ICSS / {slides[active].title.toUpperCase()}<br />{slides[active].label} — 03</p>
    <div className="carousel-controls"><button onClick={() => goTo(active - 1)} aria-label="上一张图片">←</button><div className="carousel-dots" role="tablist" aria-label="选择轮播图片">{slides.map((slide, index) => <button key={slide.label} onClick={() => goTo(index)} className={active === index ? "active" : ""} aria-label={`显示第 ${index + 1} 张：${slide.title}`} aria-selected={active === index} role="tab" />)}</div><button onClick={() => goTo(active + 1)} aria-label="下一张图片">→</button></div>
  </section>;
}
