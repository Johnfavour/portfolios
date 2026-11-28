"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const attr = root.getAttribute("data-theme");
    const dark = attr === "dark" || (!attr && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const next = dark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button onClick={toggle} aria-label="Toggle light and dark theme"
      className="size-[38px] cursor-pointer rounded-full border border-line bg-surface text-base text-ink hover:border-accent">
      ◐
    </button>
  );
}
