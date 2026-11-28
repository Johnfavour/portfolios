import { stack } from "@/data/portfolio";

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="wrap">
        <h2 className="h2">What I work with</h2>
        <p className="sub">Tools I’m comfortable discussing in depth.</p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          {stack.map((s) => (
            <div key={s.group} className="rounded-2xl border border-line bg-surface p-[22px]">
              <h3 className="mb-2.5 font-display text-lg font-bold">{s.group}</h3>
              <p className="text-muted">{s.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
