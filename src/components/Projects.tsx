"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/portfolio";
import ProjectShot from "./ProjectShot";
import Tilt from "./Tilt";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Projects() {
  const [tech, setTech] = useState<string | null>(null);
  const [current, setCurrent] = useState(0);
  const rows = useRef<(HTMLElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const techs = useMemo(() => Array.from(new Set(projects.flatMap((p) => p.stack))), []);

  // GSAP + ScrollTrigger: each row draws its rule, then its content rises in
  useEffect(() => {
    if (reduced()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      rows.current.forEach((row) => {
        if (!row) return;
        const rule = row.querySelector(".rule");
        const parts = row.querySelectorAll(".part");
        gsap.set(rule, { scaleX: 0 });
        gsap.set(parts, { opacity: 0, y: 36 });
        gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", once: true } })
          .to(rule, { scaleX: 1, duration: 0.8, ease: "power3.out" })
          .to(parts, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out", clearProps: "opacity,transform" }, "<0.1");
      });
    });
    return () => ctx.revert();
  }, []);

  // Large screens: highlight the project in the middle of the viewport
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setCurrent(rows.current.indexOf(e.target as HTMLElement));
      }),
      { rootMargin: "-40% 0px -40% 0px" },
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  // Crossfade the pinned screenshot
  useEffect(() => {
    stage.current?.querySelectorAll<HTMLElement>(".stage-shot").forEach((el, i) => {
      const on = i === current;
      gsap.to(el, { opacity: on ? 1 : 0, scale: on ? 1 : 0.96, duration: reduced() ? 0 : 0.45, ease: "power2.out", overwrite: true });
    });
  }, [current]);

  // Technology filter
  useEffect(() => {
    rows.current.forEach((row, i) => {
      if (!row) return;
      const on = !tech || projects[i].stack.includes(tech);
      gsap.to(row, { opacity: on ? 1 : 0.25, duration: reduced() ? 0 : 0.3, overwrite: "auto" });
    });
  }, [tech]);

  const pick = (t: string) => {
    const next = tech === t ? null : t;
    setTech(next);
    if (next) {
      const first = projects.findIndex((p) => p.stack.includes(next));
      if (first > -1) setCurrent(first);
    }
  };

  return (
    <div>
      <div role="group" aria-label="Filter projects by technology" className="mb-5 flex flex-wrap gap-2">
        {techs.map((t) => (
          <button key={t} type="button" aria-pressed={tech === t} onClick={() => pick(t)}
            className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-medium transition-transform active:scale-90 aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-accent-ink">
            {t}
          </button>
        ))}
      </div>

      {/* small: stacked | medium: two columns, alternating | large: text left, pinned screenshot right */}
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
        <div>
          {projects.map((p, i) => (
            <article key={p.name} ref={(el) => { rows.current[i] = el; }}
              className="relative py-10 last:border-b last:border-line md:grid md:grid-cols-2 md:items-center md:gap-10 md:even:[&>.shotwrap]:order-2 lg:flex lg:min-h-[64vh]">
              <div className="rule absolute inset-x-0 top-0 h-px origin-left bg-line" />
              <div className="part shotwrap mb-5 md:mb-0 lg:hidden">
                <Tilt><ProjectShot project={p} className="aspect-[16/10]" /></Tilt>
              </div>
              <div data-active={i === current} className="part lg:transition-opacity lg:duration-300 lg:data-[active=false]:opacity-30">
                <h3 className="font-display text-[clamp(28px,4.2vw,44px)] font-bold leading-[1.1] tracking-tight">{p.name}</h3>
                <p className="mb-5 mt-1.5 text-muted">{p.tagline}</p>
                <dl className="space-y-3.5">
                  {([["The problem", p.problem], ["What I built", p.built], ["Engineering note", p.note]] as const).map(([k, v]) => (
                    <div key={k}><dt className="font-semibold">{k}</dt><dd className="mt-0.5 text-muted">{v}</dd></div>
                  ))}
                </dl>
                <p className="mt-4 text-sm text-muted">{p.stack.join(", ")}</p>
                {(p.live || p.repo) && (
                  <div className="mt-4 flex gap-4 font-semibold text-accent">
                    {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live demo</a>}
                    {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">Source code</a>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <Tilt className="sticky top-[calc(96px+env(safe-area-inset-top,0px))] mt-10 hidden h-[min(68vh,540px)] lg:block">
          <div ref={stage} aria-hidden="true" className="relative h-full">
            {projects.map((p) => (
              <div key={p.name} className="stage-shot absolute inset-0 opacity-0">
                <ProjectShot project={p} className="h-full" />
              </div>
            ))}
          </div>
        </Tilt>
      </div>
    </div>
  );
}
