"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "@/data/portfolio";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".word", { y: "0.5em", opacity: 0, duration: 0.7, stagger: 0.07, ease: "power3.out" });
      gsap.from(".hero-fade", { y: 16, opacity: 0, duration: 0.7, stagger: 0.1, delay: 0.5, ease: "power3.out" });
    }, root);
    return () => ctx.revert();
  }, []);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div ref={root} onPointerMove={onMove} className="hero-glow relative overflow-hidden pb-[clamp(56px,9vw,100px)] pt-[clamp(64px,12vw,140px)]">
      <div className="wrap">
        <span className="hero-fade inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[15px] text-muted">
          <span className="pulse-dot size-2 rounded-full bg-[#1FAE6B]" />
          {profile.availability}
        </span>
        <h1 className="my-7 max-w-[15ch] font-display text-[clamp(42px,8.4vw,92px)] font-extrabold leading-none tracking-[-0.035em]">
          {profile.statement.split(" ").map((w, i) => (
            <span key={i} className="word inline-block">{w}&nbsp;</span>
          ))}
        </h1>
        <p className="hero-fade mb-8 max-w-[56ch] text-[19px] text-muted">{profile.intro}</p>
        <div className="hero-fade flex flex-wrap gap-3">
          <a className="btn btn-primary" href="#work">See my work</a>
          <a className="btn" href={profile.cv} download>Download CV</a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </div>
  );
}
