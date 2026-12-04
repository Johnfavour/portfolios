import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";
import { profile } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <section id="work" className="section">
          <div className="wrap">
            <h2 className="h2">Selected work</h2>
            <p className="sub">Products I built. 
              {/* Filter by technology to focus on the projects that use it. */}
              </p>
            <Projects />
          </div>
        </section>
        <Experience />
        <Stack />
        <Contact />
      </main>
      <footer className="border-t border-line py-7 pb-10 text-sm text-muted">
        <div className="wrap">© {new Date().getFullYear()} {profile.name}. Built with care.</div>
      </footer>
    </>
  );
}
