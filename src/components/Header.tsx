import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/portfolio";

export default function Header() {
  const link = "text-[15px] text-muted no-underline hover:text-ink";
  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-[9] border-b border-line bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-[22px] font-extrabold tracking-tight no-underline">{profile.name}.</a>
        <nav aria-label="Primary" className="flex items-center gap-[22px]">
          <a className={link} href="#work">Work</a>
          <a className={`${link} hidden sm:inline`} href="#experience">Experience</a>
          <a className={`${link} hidden sm:inline`} href="#stack">Stack</a>
          <a className={link} href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
