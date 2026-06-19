import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, TIMELINE } from "@/lib/site";

export default function WorkPage() {
  return (
    <div data-testid="work-page" className="container-x section-y">
      <header className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <div className="eyebrow">Selected work</div>
          <h1 className="mt-6 font-display text-5xl sm:text-6xl tracking-tighter leading-[0.95] font-medium text-balance">
            Growth puzzles I've spent a decade solving — and the systems behind every win.
          </h1>
          <p className="mt-8 text-lg text-muted-foreground max-w-2xl">
            Each case study follows the same structure: the snapshot, the headache, the plan,
            the execution, the numbers, and the lesson I'm taking forward. Real work, real outcomes.
          </p>
        </div>
      </header>

      {/* CASE STUDY LIST */}
      <section className="mt-16 grid gap-6">
        {CASE_STUDIES.map((cs, idx) => (
          <Link
            key={cs.id}
            to={`/work/${cs.id}`}
            data-testid={`work-card-${cs.id}`}
            className="group grid lg:grid-cols-12 gap-8 items-center border border-border rounded-lg p-6 lg:p-8 hover:-translate-y-1 hover:shadow-md transition-all bg-card"
          >
            <div className="lg:col-span-4 aspect-[5/4] overflow-hidden rounded-md bg-muted">
              <img src={cs.cover} alt={cs.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="lg:col-span-7">
              <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {String(idx + 1).padStart(2, "0")} · {cs.industry} · {cs.year}
              </div>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl tracking-tight font-medium">{cs.title}</h2>
              <p className="mt-3 text-muted-foreground max-w-2xl">{cs.problem.slice(0, 140)}…</p>
              <div className="mt-5 flex flex-wrap gap-3">
                {cs.results.slice(0, 3).map((r) => (
                  <span key={r.label} className="text-xs px-3 py-1.5 rounded-full border border-border bg-background">
                    <span className="font-medium">{r.metric}</span> <span className="text-muted-foreground">{r.label}</span>
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-1 flex justify-end">
              <ArrowUpRight className="h-7 w-7 group-hover:rotate-[12deg] transition-transform" />
            </div>
          </Link>
        ))}
      </section>

      {/* TRAJECTORY */}
      <section className="mt-24 border-t border-border pt-16">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="eyebrow">Professional trajectory</div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl tracking-tight font-medium">
              Where I've operated.
            </h2>
          </div>
          <ol className="lg:col-span-8 grid gap-2" data-testid="work-timeline">
            {TIMELINE.map((t) => (
              <li key={t.year + t.org} className="grid md:grid-cols-12 gap-6 py-7 border-t border-border">
                <div className="md:col-span-3">
                  <div className="text-sm uppercase tracking-[0.18em] text-muted-foreground">{t.year}</div>
                  {t.type && (
                    <div className="mt-2 inline-flex items-center text-[11px] font-mono uppercase tracking-wider px-2 py-1 rounded-full border border-border text-muted-foreground">
                      {t.type}
                    </div>
                  )}
                </div>
                <div className="md:col-span-9">
                  <div className="font-display text-xl tracking-tight font-medium leading-snug">{t.role}</div>
                  <div className="text-sm text-muted-foreground mt-1">{t.org}</div>
                  {t.star && t.star.length > 0 && (
                    <ul className="mt-4 grid gap-2">
                      {t.star.map((line, i) => (
                        <li key={i} className="text-sm text-foreground/80 leading-relaxed flex gap-3">
                          <span className="text-muted-foreground select-none mt-1">·</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
