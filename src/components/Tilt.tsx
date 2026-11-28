"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Fx = { rx: (v: number) => void; ry: (v: number) => void };

export default function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const el = useRef<HTMLDivElement>(null);
  const fx = useRef<Fx | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !el.current) return;
    const node = el.current;
    gsap.set(node, { transformPerspective: 800 });
    fx.current = {
      rx: gsap.quickTo(node, "rotationX", { duration: 0.4, ease: "power2.out" }),
      ry: gsap.quickTo(node, "rotationY", { duration: 0.4, ease: "power2.out" }),
    };
    return () => { gsap.killTweensOf(node); fx.current = null; };
  }, []);

  return (
    <div
      ref={el}
      className={className}
      onPointerMove={(e) => {
        if (!fx.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        fx.current.ry(((e.clientX - r.left) / r.width - 0.5) * 8);
        fx.current.rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
      }}
      onPointerLeave={() => { fx.current?.rx(0); fx.current?.ry(0); }}
    >
      {children}
    </div>
  );
}
