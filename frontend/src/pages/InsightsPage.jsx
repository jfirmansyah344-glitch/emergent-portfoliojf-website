import { Link } from "react-router-dom";
import { ArrowUpRight, Play } from "lucide-react";
import { INSIGHTS } from "@/lib/site";

export default function InsightsPage() {
  const [featured, ...rest] = INSIGHTS;
  return (
    <div data-testid="insights-page" className="container-x section-y">
      <header className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <div className="eyebrow">Blog & video library</div>
          <h1 className="mt-6 font-display text-5xl sm:text-6xl tracking-tighter leading-[0.95] font-medium text-balance">
            Field notes from the inside of commercial work.
          </h1>
          <p className="mt-8 text-lg text-muted-foreground max-w-2xl">
            Long-form essays on GTM, revenue, leadership, and the operating discipline behind
            them. Plus recorded talks and coaching sessions for those who learn by watching.
          </p>
        </div>
      </header>

      {/* FEATURED */}
      <section className="mt-16">
        <Link to={`/insights/${featured.id}`} className="group grid lg:grid-cols-12 gap-8 items-center border border-border rounded-lg p-6 lg:p-10 hover:-translate-y-1 hover:shadow-md transition-all" data-testid={`insight-featured-${featured.id}`}>
          <div className="lg:col-span-6 aspect-[16/10] overflow-hidden rounded-md bg-muted relative">
            <img src={featured.cover} alt={featured.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
            {featured.youtubeId && (
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-background/90 backdrop-blur px-3 py-1.5 rounded-full text-xs font-medium">
                <Play className="h-3 w-3 fill-current" /> Video included
              </div>
            )}
          </div>
          <div className="lg:col-span-6">
            <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {featured.category} · {featured.date} · {featured.readTime}
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl tracking-tight font-medium text-balance">{featured.title}</h2>
            <p className="mt-4 text-muted-foreground">{featured.excerpt}</p>
            <div className="mt-6 inline-flex items-center gap-2 font-medium">Read the essay <ArrowUpRight className="h-4 w-4" /></div>
          </div>
        </Link>
      </section>

      {/* LIST */}
      <section className="mt-16">
        <ul className="grid gap-2">
          {rest.map((p) => (
            <li key={p.id}>
              <Link to={`/insights/${p.id}`} className="group grid md:grid-cols-12 gap-6 py-7 border-t border-border hover:bg-muted/40 rounded-md px-2 transition-colors" data-testid={`insight-card-${p.id}`}>
                <div className="md:col-span-2 text-xs uppercase tracking-[0.18em] text-muted-foreground self-center">{p.date}</div>
                <div className="md:col-span-8">
                  <h3 className="font-display text-xl sm:text-2xl tracking-tight font-medium">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.category} · {p.readTime}</p>
                </div>
                <div className="md:col-span-2 text-right self-center">
                  <ArrowUpRight className="ml-auto h-5 w-5 group-hover:rotate-[12deg] transition-transform" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
