"use client";

import Image from "next/image";
import Link from "next/link";
import {useEffect, useState} from "react";
import {carouselSlides} from "../carousel-slides";

export function HeroCarousel() {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const activeSlide = carouselSlides[active];
    const goTo = (index: number) => setActive((index + carouselSlides.length) % carouselSlides.length);

    useEffect(() => {
        if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = window.setInterval(() => goTo(active + 1), 5000);
        return () => window.clearInterval(timer);
    }, [active, paused]);

    function onKeyDown(event: React.KeyboardEvent<HTMLElement>) {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(active - 1);
        }
        if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(active + 1);
        }
    }

    return <section className="hero-carousel" aria-label="实验室科研场景轮播" tabIndex={0} onKeyDown={onKeyDown}
                    onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
                    onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
        <div className="carousel-slides">{carouselSlides.map((slide, index) => <div
            className={`carousel-slide ${active === index ? "active" : ""}`} key={slide.src}
            aria-hidden={active !== index}><Image src={slide.src} alt={slide.alt} fill priority={index === 0}
                                                  sizes="100vw"/></div>)}</div>
        <div className="carousel-overlay"/>
        <div className="carousel-copy">
            <Link className="carousel-title" href={`/research/${activeSlide.slug}`}>
                <span className="carousel-title-text">{activeSlide.title}</span><span className="carousel-title-action">探索详情 →</span>
            </Link>
        </div>
        <div className="carousel-navigation">
            <div className="carousel-progress" aria-label="轮播进度">{carouselSlides.map((slide, index) => <button
                key={slide.label} onClick={() => goTo(index)} className={active === index ? "active" : ""}
                aria-label={`显示第 ${index + 1} 张：${slide.title}`}
                aria-current={active === index ? "true" : undefined}/>)}</div>
            <p className="carousel-index"
               aria-live="polite">{activeSlide.label}<span> / {String(carouselSlides.length).padStart(2, "0")}</span>
            </p>
        </div>
    </section>;
}
