// Site-wide content & data for Juan Firmansyah portfolio

export const SITE = {
  name: "Juan Firmansyah",
  title: "Commercial Growth & Business Development Leader",
  shortTitle: "Revenue Leader · GTM Architect",
  location: "Jakarta, Indonesia · Available Remote",
  email: "jfirmansyah344@gmail.com",
  initials: "JF",
  description:
    "Executive leader with 10+ years architecting commercial growth, GTM strategy, and revenue systems across FMCG, Healthcare, HRTech, Social Enterprise, and Professional Services.",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/juanfirmansyah1/", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/kepikiran.pas.malam/", icon: "instagram" },
    { label: "YouTube", href: "https://www.youtube.com/watch?v=qdYYtJZh1-w", icon: "youtube" },
    { label: "Email", href: "mailto:jfirmansyah344@gmail.com", icon: "mail" },
  ],
  portrait:
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHwxfHxleGVjdXRpdmUlMjBwb3J0cmFpdCUyMG1hbiUyMHN1aXR8ZW58MHx8fHwxNzgxODA5NjQ4fDA&ixlib=rb-4.1.0&q=85",
  meeting:
    "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMG1lZXRpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MHx8fHwxNzgxODA5NjYzfDA&ixlib=rb-4.1.0&q=85",
  abstract1:
    "https://images.unsplash.com/photo-1483366774565-c783b9f70e2c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwYXJjaGl0ZWN0dXJlJTIwbGluZXN8ZW58MHx8fHwxNzgxODA5NjU0fDA&ixlib=rb-4.1.0&q=85",
  abstract2:
    "https://images.unsplash.com/photo-1614595737476-42487331b8a1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwYXJjaGl0ZWN0dXJlJTIwbGluZXN8ZW58MHx8fHwxNzgxODA5NjU0fDA&ixlib=rb-4.1.0&q=85",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "Expertise", to: "/expertise" },
  { label: "Insights", to: "/insights" },
  { label: "Recommendations", to: "/recommendations" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const HERO_HEADLINES = [
  "Revenue is the outcome.",
  "Strategy is the engine.",
  "People build both.",
];

export const HOME_METRICS = [
  { value: "+70%", label: "Revenue growth led" },
  { value: "+30%", label: "Sales lift, FMCG portfolio" },
  { value: "50k+", label: "Units sold, new SKU launch" },
  { value: "10+ yrs", label: "Cross-industry leadership" },
];

export const INDUSTRIES = [
  "FMCG",
  "Healthcare",
  "HRTech",
  "Social Enterprise",
  "Professional Services",
];

export const CASE_STUDIES = [
  {
    id: "fmcg-portfolio-relaunch",
    title: "Relaunching a stagnating FMCG portfolio",
    industry: "FMCG · Consumer Goods",
    year: "2023",
    cover:
      "https://images.unsplash.com/photo-1483366774565-c783b9f70e2c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwYXJjaGl0ZWN0dXJlJTIwbGluZXN8ZW58MHx8fHwxNzgxODA5NjU0fDA&ixlib=rb-4.1.0&q=85",
    snapshot: {
      role: "Head of Commercial Growth",
      scope: "8-person commercial team · 6 distributor regions · 3 SKUs",
      kpis: ["Sales volume", "Net revenue", "Channel coverage"],
    },
    problem:
      "A heritage FMCG brand was losing 12% volume YoY against agile DTC challengers. Distribution had plateaued, pricing was inconsistent across regions, and retail execution scored below category benchmark.",
    approach:
      "Built a three-horizon plan: (1) reset commercial fundamentals — pricing architecture, trade terms, KPI scorecards; (2) re-segment the route-to-market by outlet potential rather than legacy geography; (3) launch a hero SKU to anchor brand perception and pull volume across the line.",
    execution: [
      "Rewrote channel playbook with tiered service models and conditional rebates",
      "Deployed a weekly sell-out dashboard across 6 regions to replace lagging sell-in reports",
      "Co-designed the new SKU with R&D, packaging and trade marketing in 14-week sprints",
      "Trained 40+ distributor reps with a new pitch and category-growth narrative",
    ],
    results: [
      { metric: "+30%", label: "Sales volume (year-on-year)" },
      { metric: "+18 pts", label: "Numeric distribution in modern trade" },
      { metric: "50k+", label: "Units sold of the new SKU in 90 days" },
    ],
    takeaway:
      "Growth doesn't come from a single hero SKU — it comes from a commercial system that turns one win into compounding wins.",
  },
  {
    id: "healthcare-gtm-launch",
    title: "GTM launch for a healthcare platform",
    industry: "Healthcare · B2B SaaS",
    year: "2022",
    cover:
      "https://images.unsplash.com/photo-1614595737476-42487331b8a1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwYXJjaGl0ZWN0dXJlJTIwbGluZXN8ZW58MHx8fHwxNzgxODA5NjU0fDA&ixlib=rb-4.1.0&q=85",
    snapshot: {
      role: "Commercial Director (interim)",
      scope: "Pre-revenue platform · 4 founding sellers · 3 clinical segments",
      kpis: ["ARR", "Pipeline coverage", "Sales cycle"],
    },
    problem:
      "A clinical software platform had product-market signal but no commercial discipline: undefined ICP, demo-led selling, no pricing model, and a 9-month average sales cycle that founders couldn't predict.",
    approach:
      "Anchored on a tight ICP (mid-size private hospitals, 80–250 beds), built a value-led pricing model with a per-bed anchor, and re-engineered the sales motion from demo-first to diagnostic-first with clinical champions.",
    execution: [
      "Defined ICP, buying committee map, and 3 reference accounts for proof",
      "Built outbound + clinical-events playbook with measurable stage gates",
      "Hired and onboarded 4 enterprise AEs with a 30-60-90 ramp scorecard",
      "Stood up RevOps: HubSpot, forecast cadence, weekly pipeline reviews",
    ],
    results: [
      { metric: "+70%", label: "ARR growth in first 12 months" },
      { metric: "−45%", label: "Average sales cycle (from 9 to ~5 months)" },
      { metric: "3.4x", label: "Pipeline coverage by Q4" },
    ],
    takeaway:
      "In healthcare B2B, the fastest path to revenue is narrower targeting — not more demos.",
  },
  {
    id: "hrtech-channel-build",
    title: "Building a partner channel for an HRTech scale-up",
    industry: "HRTech · SaaS",
    year: "2021",
    cover:
      "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMG1lZXRpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MHx8fHwxNzgxODA5NjYzfDA&ixlib=rb-4.1.0&q=85",
    snapshot: {
      role: "Head of Partnerships",
      scope: "0 → 1 channel program · APAC region",
      kpis: ["Partner-sourced ARR", "Active partners", "Win rate via partner"],
    },
    problem:
      "Direct sales had hit a ceiling in mid-market. The company needed leverage without burning runway on more reps. Past partner attempts had failed because tiers, margins, and enablement were never formalised.",
    approach:
      "Designed a three-tier partner program (Referral, Reseller, Strategic) with predictable economics, a 6-week certification path, and a co-sell motion with named AEs on each side.",
    execution: [
      "Built partner agreement, margin grid, and conflict-resolution policy",
      "Recruited 24 partners across 5 markets in the first two quarters",
      "Launched a partner portal with deal registration and battle cards",
      "Ran monthly QBRs with the top 8 partners on a shared pipeline",
    ],
    results: [
      { metric: "32%", label: "Of new ARR sourced via partners within 9 months" },
      { metric: "24", label: "Active certified partners across APAC" },
      { metric: "+22%", label: "Win rate on partner-co-sold deals vs. direct" },
    ],
    takeaway:
      "A channel only scales when the economics are predictable for the partner before they are predictable for you.",
  },
];

export const SERVICES = [
  {
    id: "fractional-cgo",
    name: "Fractional Commercial Leadership",
    summary:
      "Step in as your Head of Commercial / CGO on a fractional basis to architect GTM, hire the team, and de-risk your next growth stage.",
    deliverables: [
      "GTM diagnostic & 100-day plan",
      "Hiring scorecards & onboarding",
      "Weekly operating cadence with the founder",
    ],
    engagement: "3–6 month engagement · retainer",
  },
  {
    id: "gtm-sprint",
    name: "GTM Strategy Sprint",
    summary:
      "Six weeks to define your ICP, message, pricing, and sales motion — with a board-ready execution plan and a working dashboard.",
    deliverables: [
      "ICP & buying committee map",
      "Pricing & packaging model",
      "Pipeline math & target-setting",
    ],
    engagement: "6-week fixed-scope sprint",
  },
  {
    id: "exec-coaching",
    name: "Executive Coaching",
    summary:
      "1:1 coaching for founders and commercial leaders navigating the leap from operator to executive.",
    deliverables: [
      "Bi-weekly 60-min sessions",
      "Decision frameworks & async support",
      "Stakeholder & board-prep work",
    ],
    engagement: "Quarterly · 6-session minimum",
  },
];

export const PRODUCTS = [
  {
    id: "gtm-playbook",
    name: "The Executive GTM Playbook",
    type: "E-Book · PDF",
    price: "$79",
    summary:
      "A 120-page operating manual covering ICP, pricing, sales motion, RevOps cadence and board reporting — every framework I use with my own clients.",
    cta: "Buy the playbook",
  },
  {
    id: "kpi-templates",
    name: "Commercial KPI Template Kit",
    type: "Notion + Sheets templates",
    price: "$49",
    summary:
      "Pipeline math, forecast model, hiring scorecards, weekly operating review and QBR templates — fully editable.",
    cta: "Get the kit",
  },
  {
    id: "revenue-masterclass",
    name: "Revenue Leadership Masterclass",
    type: "Seminar Recording · 4hr",
    price: "$199",
    summary:
      "Recorded executive seminar on building a predictable revenue engine in early-stage and scale-up environments. Includes Q&A.",
    cta: "Enroll & watch",
  },
  {
    id: "founder-coaching-guide",
    name: "Founder-to-Executive Field Guide",
    type: "E-Book + Worksheets",
    price: "$39",
    summary:
      "The mindset, rituals, and decision frameworks that separate founders who stay operators from those who become real executives.",
    cta: "Buy the guide",
  },
];

export const INSIGHTS = [
  {
    id: "icp-is-everything",
    title: "Your ICP is the single most important asset in your company",
    excerpt:
      "Most early-stage commercial problems aren't about messaging, pricing, or sellers — they're about a soft ICP. Here's how to sharpen yours in a week.",
    date: "Nov 2025",
    readTime: "7 min read",
    category: "GTM Strategy",
    cover:
      "https://images.unsplash.com/photo-1483366774565-c783b9f70e2c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwYXJjaGl0ZWN0dXJlJTIwbGluZXN8ZW58MHx8fHwxNzgxODA5NjU0fDA&ixlib=rb-4.1.0&q=85",
    youtubeId: "qdYYtJZh1-w",
    body: [
      "When sellers miss quota, founders usually look at the rep. The truer answer is almost always upstream: the Ideal Customer Profile is too broad, too aspirational, or too implicit.",
      "A sharp ICP gives you compounding leverage. It dictates your message, your channels, your pricing anchor, your hiring profile, and your forecast math. Get it right and almost every downstream system becomes simpler.",
      "Here's a one-week exercise I run with every client: list your last 20 closed-won deals, score each one on three axes (fit, speed, expansion), and look at the top quartile. That's not your aspiration — that's your real ICP.",
    ],
  },
  {
    id: "pricing-is-strategy",
    title: "Pricing is not a number — it is a strategy",
    excerpt:
      "The biggest unlock in most commercial orgs isn't more pipeline. It's a pricing model that aligns to value, not to cost-plus.",
    date: "Oct 2025",
    readTime: "9 min read",
    category: "Revenue Leadership",
    cover:
      "https://images.unsplash.com/photo-1614595737476-42487331b8a1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzN8MHwxfHNlYXJjaHwyfHxtaW5pbWFsaXN0JTIwbW9kZXJuJTIwYXJjaGl0ZWN0dXJlJTIwbGluZXN8ZW58MHx8fHwxNzgxODA5NjU0fDA&ixlib=rb-4.1.0&q=85",
    youtubeId: "qdYYtJZh1-w",
    body: [
      "Cost-plus pricing protects margin. Value-led pricing creates compounding willingness to pay. The first feels safe. The second is how category leaders are built.",
      "Three questions to pressure-test your model: (1) What does the buyer save or earn when our product works? (2) Is our price a small fraction of that outcome? (3) Can we explain it in one sentence to a CFO?",
    ],
  },
  {
    id: "first-90-days",
    title: "The first 90 days of a commercial leader",
    excerpt:
      "A pragmatic operating plan for any new VP/CRO/CGO joining a scale-up. What to listen for, what to change, and what to leave alone.",
    date: "Sep 2025",
    readTime: "11 min read",
    category: "Leadership",
    cover:
      "https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMG1lZXRpbmclMjBtb2Rlcm4lMjBvZmZpY2V8ZW58MHx8fHwxNzgxODA5NjYzfDA&ixlib=rb-4.1.0&q=85",
    youtubeId: "qdYYtJZh1-w",
    body: [
      "Days 1–30: only listen. Take every customer call you can, every deal review, every QBR. Resist the urge to ship a new playbook before you've earned a perspective.",
      "Days 31–60: write the diagnostic. One page. What's working, what's broken, what's the bet for the next four quarters. Walk it through the founder and the board before you act on it.",
      "Days 61–90: ship one visible system change and one visible people change. The team is watching to see if you are an operator or just a strategist.",
    ],
  },
];

export const RECOMMENDATIONS = {
  "Strategic Visionary": [
    {
      name: "Anika Sharma",
      role: "CEO, Northwind HealthTech",
      quote:
        "Juan walked into a noisy commercial org and within a quarter had us pointed at one ICP, one motion, and one number. The clarity itself was worth the engagement.",
    },
    {
      name: "Marcus Tan",
      role: "Founder, Lumen FMCG",
      quote:
        "He sees three moves ahead. We rebuilt the entire commercial system on his diagnostic and grew 70% the year after.",
    },
  ],
  "Growth Architect": [
    {
      name: "Priya Nair",
      role: "GM, APAC, Helix HRTech",
      quote:
        "Juan designed a partner channel from scratch that now contributes a third of our new ARR. The economics he set still hold three years later.",
    },
    {
      name: "Daniel Reyes",
      role: "VP Sales, Cortex Clinical",
      quote:
        "Our pipeline coverage went from 1.2x to 3.4x under his operating cadence. He turns vague ambition into measurable systems.",
    },
  ],
  "Operational Master": [
    {
      name: "Sofia Lim",
      role: "COO, Vantage Professional Services",
      quote:
        "Juan is the rare exec who can sit in the boardroom in the morning and rewrite a sales process with the team in the afternoon. He executes.",
    },
    {
      name: "Rahul Mehta",
      role: "Founder, Brightline Social Enterprise",
      quote:
        "He built our operating rhythm — weekly forecast, monthly QBR, quarterly board pack. We finally know our business in real time.",
    },
  ],
};

export const TIMELINE = [
  { year: "2022 — Now", role: "Independent Commercial Advisor & Fractional CGO", org: "Multiple scale-ups, APAC + EMEA" },
  { year: "2019 — 2022", role: "Commercial Director", org: "Cortex Clinical (Healthcare B2B SaaS)" },
  { year: "2016 — 2019", role: "Head of Channel Partnerships", org: "Helix HRTech" },
  { year: "2013 — 2016", role: "Senior Commercial Manager", org: "Lumen FMCG · Consumer Goods" },
];
