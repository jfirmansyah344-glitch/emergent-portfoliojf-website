import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { SITE, INDUSTRIES, TIMELINE } from "@/lib/site";

export default function AboutPage() {
  return (
    <div data-testid="about-page" className="container-x section-y">
      <header className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-7">
          <div className="eyebrow">About</div>
          <h1 className="mt-6 font-display text-5xl sm:text-6xl tracking-tighter leading-[0.95] font-medium text-balance">
            10+ years of solving growth puzzles. Five industries. One way of working.
          </h1>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-foreground/90 max-w-2xl">
            <p>
              I'm Juan Firmansyah. For the last ten years, I've shown up to commercial
              problems the same way: get into the trenches, listen hard, then build the
              system that actually moves the number. Not a deck. Not a framework on a slide.
              A working engine — pipeline, motion, rituals, the whole thing.
            </p>
            <p>
              I've worked across five industries on purpose — FMCG taught me distribution
              and volume (PT Kapal Api). Social enterprise taught me how to grow a mission
              without losing it (Du Anyam, Krealogi). Employee wellness taught me long
              cycles and trust (Naluri). HRTech taught me speed, scale and operations
              (SEEK · Jobstreet · GorryWell). Different industries, same puzzle: how do
              you turn ambition into recurring, predictable revenue?
            </p>
            <p>
              The thread across all of it is the same: I'm sharp on the outcomes,
              human on the way there. Less rigid corporate playbook. More real moves
              that ship. If that's the kind of partner you're looking for, we'll probably
              get along.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2" data-testid="about-industries">
            {INDUSTRIES.map((i) => (
              <span key={i} className="text-xs px-3 py-1.5 rounded-full border border-border">
                {i}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Button asChild className="rounded-full px-6" data-testid="about-cta-hire">
              <Link to="/contact">Hire for executive role <ArrowUpRight className="h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-6" data-testid="about-cta-work">
              <Link to="/work">See the case studies</Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/5] overflow-hidden rounded-lg border border-border bg-muted">
            <img src={SITE.portrait} alt={`Portrait of ${SITE.name}`} className="h-full w-full object-cover" data-testid="about-portrait" />
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="border-t border-border pt-3">
              <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Based in</div>
              <div className="mt-1 font-medium">{SITE.location}</div>
            </div>
            <div className="border-t border-border pt-3">
              <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Open to</div>
              <div className="mt-1 flex items-center gap-2" data-testid="about-availability">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-medium text-sm">Exec roles · remote, hybrid, FT/PT</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* OPERATING PRINCIPLES */}
      <section className="mt-24 border-t border-border pt-16">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="eyebrow">How I work</div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl tracking-tight font-medium">
              Four things I won't compromise on.
            </h2>
          </div>
          <ol className="lg:col-span-8 grid gap-2">
            {[
              ["01", "Narrow the ICP before widening the funnel.", "Most 'funnel problems' are actually targeting problems wearing a costume."],
              ["02", "Price for the value you create, not the cost you incurred.", "Cost-plus protects margin. Value-led builds category leaders."],
              ["03", "Build the operating rhythm before building the team.", "Without weekly rituals, more sellers just means more chaos."],
              ["04", "Lead the humans, not the dashboard.", "Numbers are a by-product of clarity, trust, and standards — not the other way around."],
            ].map(([n, h, b]) => (
              <li key={n} className="grid md:grid-cols-12 gap-6 py-7 border-t border-border">
                <div className="md:col-span-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">{n}</div>
                <div className="md:col-span-11">
                  <div className="font-display text-xl sm:text-2xl tracking-tight font-medium">{h}</div>
                  <p className="mt-2 text-muted-foreground">{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="mt-24 border-t border-border pt-16">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="eyebrow">Trajectory</div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl tracking-tight font-medium">
              Where I've operated.
            </h2>
          </div>
          <ol className="lg:col-span-8 grid gap-2">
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
