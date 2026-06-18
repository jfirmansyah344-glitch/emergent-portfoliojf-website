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
            A decade of building commercial engines — and the people who run them.
          </h1>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-foreground/90 max-w-2xl">
            <p>
              I'm Juan Firmansyah. For the last ten years, I've operated at the intersection
              of commercial strategy and execution — building the GTM systems, sales teams,
              and operating cadences that turn ambition into recurring, predictable revenue.
            </p>
            <p>
              My work spans five industries on purpose: FMCG taught me distribution and
              volume; Healthcare taught me long cycles and trust; HRTech taught me product-led
              motion and partnerships; Social Enterprise taught me mission-aligned commercial
              models; and Professional Services taught me how to package expertise itself
              into a sellable, scalable offer.
            </p>
            <p>
              The thread across all of them is the same: clarity of strategy, discipline of
              execution, and a genuine belief that revenue is what happens when teams are
              led well. I'm executive on outcomes — and unapologetically human on the path
              there.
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
              <div className="mt-1 font-medium">Executive roles · Advisory</div>
            </div>
          </div>
        </div>
      </header>

      {/* OPERATING PRINCIPLES */}
      <section className="mt-24 border-t border-border pt-16">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="eyebrow">Operating principles</div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl tracking-tight font-medium">
              The four things I refuse to compromise on.
            </h2>
          </div>
          <ol className="lg:col-span-8 grid gap-2">
            {[
              ["01", "Narrow the ICP before you widen the funnel.", "Most commercial problems are diagnosed as funnel problems and solved as targeting problems."],
              ["02", "Price for the value created, not the cost incurred.", "Cost-plus pricing protects margin; value-led pricing creates category leaders."],
              ["03", "Build the operating cadence before you build the team.", "Predictable rituals are what turn a group of sellers into a real commercial organisation."],
              ["04", "Lead the humans, not the dashboard.", "Numbers are the by-product of clarity, trust and standards — not the other way around."],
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
              <li key={t.year} className="grid md:grid-cols-12 gap-4 py-5 border-t border-border">
                <div className="md:col-span-3 text-sm uppercase tracking-[0.18em] text-muted-foreground">{t.year}</div>
                <div className="md:col-span-9">
                  <div className="font-display text-xl tracking-tight font-medium">{t.role}</div>
                  <div className="text-sm text-muted-foreground mt-1">{t.org}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
