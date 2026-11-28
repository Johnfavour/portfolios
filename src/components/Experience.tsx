import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <h2 className="h2">Where I’ve worked</h2>
        <p className="sub">Production experience, described by what I owned.</p>
        <ol className="m-0 list-none border-l-2 border-line p-0 pl-6">
          {experience.map((e, i) => (
            <li key={i} className="relative pb-10 before:absolute before:-left-[33px] before:top-2.5 before:size-3 before:rounded-full before:bg-accent before:shadow-[0_0_0_5px_var(--bg)] before:content-['']">
              <h3 className="font-display text-[22px] font-bold">{e.role}, {e.company}</h3>
              <div className="mb-2 mt-0.5 text-[15px] text-muted">{e.period}</div>
              <p className="max-w-[62ch]">{e.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
