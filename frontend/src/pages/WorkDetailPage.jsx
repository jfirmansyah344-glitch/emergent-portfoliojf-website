import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CASE_STUDIES, SITE } from "@/lib/site";

export default function WorkDetailPage() {
  const { id } = useParams();
  const cs = CASE_STUDIES.find((c) => c.id === id);
  if (!cs) return <Navigate to="/work" replace />;

  const idx = CASE_STUDIES.findIndex((c) => c.id === id);
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <article data-testid={`case-study-${cs.id}`} className="container-x section-y">
      <Link to="/work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground" data-testid="case-back-link">
        <ArrowLeft className="h-4 w-4" /> All case studies
      </Link>

      {/* TITLE */}
      <header className="mt-10 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-9">
          <div className="eyebrow">{cs.industry} · {cs.year}</div>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl tracking-tighter leading-[1] font-medium text-balance">
            {cs.title}
          </h1>
        </div>
      </header>

      {/* COVER */}
      <div className="mt-12 aspect-[16/8] overflow-hidden rounded-lg border border-border bg-muted">
        <img src={cs.cover} alt={cs.title} className="h-full w-full object-cover" data-testid="case-cover-image" />
      </div>

      {/* 1. EXECUTIVE SNAPSHOT */}
      <section className="mt-16 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3">
          <div className="eyebrow">01 — Executive snapshot</div>
        </div>
        <div className="lg:col-span-9 grid sm:grid-cols-3 gap-8 border-t border-border pt-8">
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Role</div>
            <div className="mt-2 font-medium">{cs.snapshot.role}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Scope</div>
            <div className="mt-2 font-medium">{cs.snapshot.scope}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">KPIs owned</div>
            <ul className="mt-2 grid gap-1">
              {cs.snapshot.kpis.map((k) => (
                <li key={k} className="font-medium">{k}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. PROBLEM */}
      <section className="mt-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3"><div className="eyebrow">02 — The headache</div></div>
        <div className="lg:col-span-9 border-t border-border pt-8">
          <p className="font-display text-2xl sm:text-3xl tracking-tight font-medium text-balance leading-snug">
            {cs.problem}
          </p>
        </div>
      </section>

      {/* 3. STRATEGIC APPROACH */}
      <section className="mt-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3"><div className="eyebrow">03 — The plan</div></div>
        <div className="lg:col-span-9 border-t border-border pt-8">
          <p className="text-lg leading-relaxed">{cs.approach}</p>
        </div>
      </section>

      {/* 4. EXECUTION */}
      <section className="mt-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3"><div className="eyebrow">04 — Execution</div></div>
        <div className="lg:col-span-9 border-t border-border pt-8 grid gap-4">
          {cs.execution.map((line, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="mt-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full border border-foreground/40">
                <Check className="h-3 w-3" />
              </div>
              <p className="text-base lg:text-lg leading-relaxed">{line}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. IMPACT */}
      <section className="mt-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3">
          <div className="eyebrow">05 — Impact & results</div>
          <p className="mt-3 text-sm text-muted-foreground inline-flex items-center gap-2">
            <BarChart3 className="h-4 w-4" /> Validated against agreed KPIs.
          </p>
        </div>
        <div className="lg:col-span-9 border-t border-border pt-8 grid sm:grid-cols-3 gap-6" data-testid="case-results">
          {cs.results.map((r) => (
            <div key={r.label} className="border border-border rounded-lg p-6">
              <div className="font-display text-4xl lg:text-5xl tracking-tight font-medium">{r.metric}</div>
              <div className="mt-3 text-sm text-muted-foreground">{r.label}</div>
            </div>
          ))}
        </div>

        {/* Evidence: actual screenshots/charts when provided, otherwise illustrative chart */}
        <div className="lg:col-span-12 mt-6">
          {cs.evidence && cs.evidence.length > 0 ? (
            <div className="grid gap-6">
              <div className="eyebrow">Evidence · proof from the work</div>
              <div className={cs.evidence.length === 1
                ? "grid grid-cols-1 gap-6"
                : cs.evidence.length === 2
                ? "grid md:grid-cols-2 gap-6"
                : "grid md:grid-cols-2 lg:grid-cols-3 gap-6"}>
                {cs.evidence.map((ev, i) => (
                  <figure key={i} className="border border-border rounded-lg overflow-hidden bg-card" data-testid={`case-evidence-${i}`}>
                    <div className="aspect-[4/3] overflow-hidden bg-muted">
                      <img src={ev.src} alt={ev.caption || `Evidence ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
                    </div>
                    {ev.caption && (
                      <figcaption className="p-4 text-sm text-muted-foreground border-t border-border">
                        {ev.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-border p-6 bg-muted/40">
              <div className="eyebrow mb-4">Evidence · indexed growth (illustrative)</div>
              <div className="h-40 flex items-end gap-3" aria-label="Growth chart placeholder">
                {[42, 55, 60, 72, 85, 96, 112, 130, 148].map((v, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-foreground/80 dark:bg-foreground rounded-t"
                    style={{ height: `${v}%` }}
                  />
                ))}
              </div>
              <div className="mt-3 text-xs text-muted-foreground">
                Quarterly index (Q1 baseline = 100). Replace with actual evidence chart or anonymised screenshot.
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. KEY TAKEAWAY */}
      <section className="mt-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3"><div className="eyebrow">06 — Key takeaway</div></div>
        <div className="lg:col-span-9 border-t border-border pt-8">
          <blockquote className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight font-medium text-balance">
            "{cs.takeaway}"
          </blockquote>
          <p className="mt-4 text-sm uppercase tracking-[0.18em] text-muted-foreground">— {SITE.name}</p>
        </div>
      </section>

      {/* NEXT */}
      <div className="mt-24 border-t border-border pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <Button asChild variant="outline" className="rounded-full" data-testid="case-cta-contact">
          <Link to="/contact">Apply this thinking to my business <ArrowUpRight className="h-4 w-4" /></Link>
        </Button>
        <Link to={`/work/${next.id}`} className="group inline-flex items-center gap-3" data-testid="case-next-link">
          <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Next case</span>
          <span className="font-display text-xl tracking-tight font-medium link-underline">{next.title}</span>
          <ArrowUpRight className="h-5 w-5 group-hover:rotate-[12deg] transition-transform" />
        </Link>
      </div>
    </article>
  );
}
