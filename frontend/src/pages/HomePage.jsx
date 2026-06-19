import { Link } from "react-router-dom";
import { useRef } from "react";
import Marquee from "react-fast-marquee";
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE, HERO_HEADLINES, HOME_METRICS, INDUSTRIES, CASE_STUDIES, INSIGHTS } from "@/lib/site";

export default function HomePage() {
  const scrollRef = useRef(null);
  const scrollBy = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const step = card ? card.offsetWidth + 32 : 400;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section className="container-x pt-12 lg:pt-20 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
          <div className="lg:col-span-7">
            <div className="eyebrow" data-testid="hero-eyebrow">
              Commercial Growth · GTM Strategy · Revenue Leadership
            </div>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl tracking-tighter leading-[0.95] font-medium text-balance">
              {HERO_HEADLINES.map((line, i) => (
                <span key={i} className="block">
                  {i === 1 ? <span className="text-muted-foreground">{line}</span> : line}
                </span>
              ))}
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed">
              I'm Juan — a Business Development guy who's spent 10+ years solving
              growth puzzles across FMCG, social enterprise, employee wellness, and
              HRTech. I get into the trenches, build the system, and walk out with
              the numbers. Less corporate playbook. More real moves that ship.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="rounded-full px-7" data-testid="hero-hire-cta">
                <Link to="/contact">Hire for Executive Role <ArrowUpRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-7" data-testid="hero-store-cta">
                <Link to="/expertise">Explore Digital Assets <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-lg border border-border bg-muted">
                <img
                  src={SITE.portrait}
                  alt={`Portrait of ${SITE.name}`}
                  loading="eager"
                  className="h-full w-full object-cover"
                  data-testid="hero-portrait"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden md:flex bg-background border border-border rounded-md px-4 py-3 shadow-sm items-center gap-3" data-testid="hero-availability">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Now</div>
                  <div className="text-sm font-medium">Open to executive roles · remote, hybrid, FT or PT</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-border bg-background py-5">
        <Marquee speed={40} gradient={false} pauseOnHover>
          {[...INDUSTRIES, ...INDUSTRIES].map((i, idx) => (
            <span key={idx} className="mx-10 font-display text-2xl sm:text-3xl tracking-tight text-muted-foreground">
              {i} <span className="text-foreground/30 mx-6">•</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* METRICS */}
      <section className="container-x section-y">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="eyebrow">Operating record</div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight font-medium text-balance">
              Results that compound, not headlines that fade.
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8" data-testid="home-metrics">
            {HOME_METRICS.map((m) => (
              <div key={m.label} className="border-t border-foreground/80 pt-5">
                <div className="font-display text-4xl lg:text-5xl tracking-tight font-medium">{m.value}</div>
                <div className="mt-2 text-sm text-muted-foreground">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDIES — Horizontal scroll */}
      <section className="section-y border-t border-border">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="eyebrow">Selected work</div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight font-medium">
                Growth puzzles. Real outcomes.
              </h2>
            </div>
            <Link to="/work" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium link-underline" data-testid="home-all-work-link">
              All case studies <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold tracking-wider" data-testid="work-count">
                0{CASE_STUDIES.length} CASE STUDIES
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground hidden sm:inline">
                Scroll horizontally — or use the arrows →
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Previous case"
                data-testid="work-scroll-prev"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-foreground hover:text-background transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Next case"
                data-testid="work-scroll-next"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border hover:bg-foreground hover:text-background transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={scrollRef}
          data-testid="home-cases-scroller"
          className="mt-8 flex gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 pl-6 lg:pl-12 pr-6 lg:pr-12 no-scrollbar"
          style={{ scrollPaddingLeft: "1.5rem" }}
        >
          {CASE_STUDIES.map((cs, idx) => (
            <Link
              key={cs.id}
              to={`/work/${cs.id}`}
              data-card
              data-testid={`home-case-${cs.id}`}
              className="group snap-start shrink-0 w-[85%] sm:w-[55%] md:w-[40%] lg:w-[28%] border border-border rounded-lg overflow-hidden bg-card hover:-translate-y-1 hover:shadow-md transition-all"
            >
              <div className="aspect-[4/5] overflow-hidden bg-muted relative">
                <img src={cs.cover} alt={cs.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 inline-flex items-center bg-background/90 backdrop-blur px-2.5 py-1 rounded-full text-[11px] font-mono tracking-wider">
                  CASE {String(idx + 1).padStart(2, "0")}
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{cs.industry}</div>
                <h3 className="mt-3 font-display text-xl tracking-tight font-medium leading-snug">{cs.title}</h3>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium">
                  Read the case <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* INSIGHTS PREVIEW */}
      <section className="container-x section-y border-t border-border">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="eyebrow">Latest lessons</div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight font-medium text-balance">
              Field notes from the trenches.
            </h2>
            <Button asChild variant="outline" className="mt-6 rounded-full" data-testid="home-insights-cta">
              <Link to="/insights">Read the library</Link>
            </Button>
          </div>
          <ul className="lg:col-span-8 grid gap-2">
            {INSIGHTS.map((p) => (
              <li key={p.id}>
                <Link to={`/insights/${p.id}`} data-testid={`home-insight-${p.id}`} className="group grid md:grid-cols-12 gap-6 py-6 border-t border-border hover:bg-muted/50 transition-colors rounded-md px-2">
                  <div className="md:col-span-2 text-xs uppercase tracking-[0.18em] text-muted-foreground self-center">{p.date}</div>
                  <div className="md:col-span-8">
                    <h3 className="font-display text-xl lg:text-2xl tracking-tight font-medium">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.category} · {p.readTime}</p>
                  </div>
                  <div className="md:col-span-2 self-center text-right">
                    <ArrowUpRight className="ml-auto h-5 w-5 group-hover:rotate-[12deg] transition-transform" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="container-x pb-20 lg:pb-32">
        <div className="border border-border rounded-2xl p-10 lg:p-16 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight font-medium text-balance">
              Got a growth puzzle? Let's solve it.
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              I take a small number of advisory and executive engagements each year.
              First conversation is always free, always no-bullshit.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <Button asChild size="lg" className="rounded-full" data-testid="cta-band-hire">
              <Link to="/contact">Start the conversation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full" data-testid="cta-band-store">
              <Link to="/expertise">Browse the store</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
