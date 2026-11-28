import CopyEmail from "./CopyEmail";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <h2 className="h2 max-w-[14ch] !text-[clamp(34px,6.2vw,72px)]">Have a product to build? Let’s talk.</h2>
        <p className="sub">I’m available for remote roles and select projects.</p>
        <div className="flex flex-wrap gap-3">
          <CopyEmail email={profile.email} />
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
