// Shared content + asset URLs for all banners
// Backgrounds removed for portraits → served as transparent PNGs from /portraits

export const PORTRAITS = {
  black: "/portraits/black.png",
  navy:  "/portraits/navy.png",
  blue:  "/portraits/blue.png",
  white: "/portraits/white.png",
};

/*
  10 UNIQUE COPY VARIATIONS — same meaning, different angle.
  Every variant communicates:
    "I build commercial systems that produce real, measurable revenue."
    Services: Consultation · Coaching · SOPs & Templates · Team Hiring
    CTA: Hire me for team / growth projects.
*/
export const VARIANTS = {
  1: {
    hook: "I build commercial engines",
    hookAccent: "that actually work.",
    sub: "No fluff. Just numbers.",
    services: "Consultation  |  Coaching  |  SOPs & Templates  |  Team Hiring",
    cta: "Hire me for your team / Growth projects",
  },
  2: {
    hook: "I turn messy growth",
    hookAccent: "into predictable revenue.",
    sub: "Less noise. More numbers.",
    services: "Strategy  |  Coaching  |  Playbooks  |  Hiring",
    cta: "Bring me into your growth team",
  },
  3: {
    hook: "Commercial systems",
    hookAccent: "that actually convert.",
    sub: "No theory. Just throughput.",
    services: "Consult  ·  Coach  ·  SOPs  ·  Hire",
    cta: "Hire me — growth & team projects",
  },
  4: {
    hook: "I architect revenue machines",
    hookAccent: "that ship on day one.",
    sub: "No vanity metrics. Just P&L.",
    services: "Advisory · Coaching · SOPs & Templates · Team Hiring",
    cta: "Available for growth projects",
  },
  5: {
    hook: "I install commercial",
    hookAccent: "operating systems.",
    sub: "$ no_fluff --just-numbers",
    services: "[ Consult ] [ Coach ] [ SOPs ] [ Hire ]",
    cta: "Plug me into your team",
  },
  6: {
    hook: "I engineer growth pipelines",
    hookAccent: "that compound.",
    sub: "No fluff. Just data.",
    services: "Consultation · Coaching · SOPs & Templates · Team Hiring",
    cta: "Let's build your growth engine",
  },
  7: {
    hook: "I build sales systems",
    hookAccent: "that print revenue.",
    sub: "No buzzwords. Just numbers.",
    services: "CONSULTATION · COACHING · SOPs · HIRING",
    cta: "Hire me for growth projects",
  },
  8: {
    hook: "I build the commercial muscle",
    hookAccent: "behind real growth.",
    sub: "— No spin. Just metrics.",
    services: "Consultation · Coaching · SOPs & Templates · Team Hiring",
    cta: "Open for team & growth projects",
  },
  9: {
    hook: "I run growth",
    hookAccent: "like an engine.",
    sub: "No vibes. Just numbers.",
    services: "Consultation · Coaching · SOPs · Team Hiring",
    cta: "Need a growth hire? Let's talk",
  },
  10:{
    hook: "I build commercial systems",
    hookAccent: "that scale from day one.",
    sub: "No fluff. Just outputs.",
    services: "Consultation · Coaching · SOPs & Templates · Team Hiring",
    cta: "Hire me for team / growth work",
  },
};

// 10 design concepts: 3 strictly deep blue minimalist + 7 creative variants
export const DESIGNS = [
  { id: 1, slug: "deep-blue-classic",  name: "Deep Blue · Classic Minimalist", portrait: "navy",  category: "blue" },
  { id: 2, slug: "midnight-grid",      name: "Midnight Blue · Grid",            portrait: "blue",  category: "blue" },
  { id: 3, slug: "royal-spotlight",    name: "Royal Blue · Spotlight",          portrait: "white", category: "blue" },
  { id: 4, slug: "navy-gold",          name: "Navy + Gold · Premium",           portrait: "navy",  category: "creative" },
  { id: 5, slug: "blueprint",          name: "Blueprint · Technical",           portrait: "blue",  category: "creative" },
  { id: 6, slug: "dark-neon",          name: "Dark Teal · Neon Cyan",           portrait: "black", category: "creative" },
  { id: 7, slug: "mono-lime",          name: "Monochrome · Lime Pop",           portrait: "black", category: "creative" },
  { id: 8, slug: "editorial",          name: "Editorial · Serif Magazine",      portrait: "white", category: "creative" },
  { id: 9, slug: "dark-arc",           name: "Dark Arc · Amber Glow",           portrait: "black", category: "creative" },
  { id:10, slug: "geometric-bold",     name: "Geometric · Bold Type",           portrait: "navy",  category: "creative" },
];
