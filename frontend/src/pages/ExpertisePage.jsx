import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SERVICES, PRODUCTS } from "@/lib/site";

export default function ExpertisePage() {
  return (
    <div data-testid="expertise-page" className="container-x section-y">
      <header className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <div className="eyebrow">Services & digital store</div>
          <h1 className="mt-6 font-display text-5xl sm:text-6xl tracking-tighter leading-[0.95] font-medium text-balance">
            Two ways to work with me. Both grounded, both useful.
          </h1>
          <p className="mt-8 text-lg text-muted-foreground max-w-2xl">
            Hire me directly for an audit, coaching, a workshop, or a stage — or grab the same
            playbooks, templates and decks I actually use in the field from the digital store.
          </p>
        </div>
      </header>

      {/* SERVICES */}
      <section className="mt-20 grid gap-6" data-testid="services-grid">
        <div className="eyebrow">Strategic services — The menu</div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((s) => (
            <div key={s.id} id={s.id} className="border border-border rounded-lg p-7 bg-card hover:-translate-y-1 hover:shadow-md transition-all" data-testid={`service-card-${s.id}`}>
              <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{s.engagement}</div>
              <h2 className="mt-3 font-display text-2xl tracking-tight font-medium">{s.name}</h2>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">{s.summary}</p>
              <ul className="mt-5 grid gap-2">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" /> {d}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-6 rounded-full" data-testid={`service-cta-${s.id}`}>
                <Link to="/contact">Enquire <ArrowUpRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mt-24 border-t border-border pt-16" data-testid="products-section">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="eyebrow">Digital assets — Plug & play</div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl tracking-tight font-medium text-balance">
              The playbooks, templates and decks I actually use in the field.
            </h2>
          </div>
          <p className="lg:col-span-4 text-muted-foreground text-sm">
            Instant download. One-time payment. Built for operators who'd rather ship than wait.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((p) => (
            <div key={p.id} id={p.id} className="border border-border rounded-lg p-7 bg-card hover:-translate-y-1 hover:shadow-md transition-all" data-testid={`product-card-${p.id}`}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{p.type}</div>
                  <h3 className="mt-3 font-display text-2xl tracking-tight font-medium">{p.name}</h3>
                </div>
                <div className="font-display text-2xl tracking-tight font-medium">{p.price}</div>
              </div>
              <p className="mt-4 text-base text-muted-foreground leading-relaxed">{p.summary}</p>
              <div className="mt-6 flex items-center gap-3">
                <Button asChild className="rounded-full px-6" data-testid={`product-buy-${p.id}`}>
                  <Link to="/contact">{p.cta} <ArrowUpRight className="h-4 w-4" /></Link>
                </Button>
                <Button asChild variant="ghost" className="rounded-full" data-testid={`product-details-${p.id}`}>
                  <Link to="/contact">Details</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
