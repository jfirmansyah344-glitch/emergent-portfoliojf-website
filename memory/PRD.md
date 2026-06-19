# LinkedIn Banner Studio — 10 Concepts

## Original Problem Statement
Create a professional LinkedIn banner (1584×396, deep professional blue theme) with:
- Hook (left): "I build commercial engines that actually work. No fluff. Just numbers."
- Services callout w/ curved arrow: "Consultation | Coaching | SOPs & Templates | Team Hiring"
- Bottom-right CTA button: "Hire me for your team / Growth projects"
- Right side: open space for portrait photo
- Safe zones for LinkedIn profile-picture overlay
- Deliver 10 alternatives

## User Choices Captured
- Delivery: Gallery + downloads (PNG)
- Portrait: agent decides best fit per design (with manual override switcher)
- Name/title: omitted per user
- Tone mix: 3 strict deep-blue minimalist, 7 creative variants
- Reference: 4 LinkedIn banner references provided (Rob Hoffman lime, Connor Gillivan blue, Benjamin Sicard amber, Stijn Verhagen indigo)

## Architecture
- Frontend-only React app at /app/frontend
- Banners rendered as DOM at exact 1584×396 px, scaled in preview via CSS transform
- Export via html-to-image (toPng) at pixelRatio=1 → exact 1584×396 PNG

## 10 Banner Concepts Delivered
1. Deep Blue · Classic Minimalist (navy gradient + radial glow)  — blue
2. Midnight Blue · Grid (grid pattern + chip services)            — blue
3. Royal Blue · Spotlight (radial spotlight + white pill chip)    — blue
4. Navy + Gold · Premium (serif headline, gold accents)
5. Blueprint · Technical (grid + monospace + corner brackets)
6. Dark Teal · Neon Cyan (cyan gradient text + glow CTA)
7. Monochrome · Lime Pop (Rob Hoffman vibe, grayscale portrait)
8. Editorial · Serif Magazine (cream + navy + serif headline)
9. Dark Arc · Amber Glow (Benjamin Sicard vibe, amber arcs)
10. Geometric · Bold Type (purple/pink gradient, geometric shapes)

## Features Implemented
- Live preview gallery at "/" route
- Portrait switcher (Best fit per design + 4 manual options) with avatar chips
- One-click PNG export per banner @ 1584×396
- Header status chip + delivery footer
- All interactive elements have data-testid

## What Works (verified via screenshot + playwright download)
- All 10 banners render with correct copy, layout, arrow, callout, CTA
- Download produces real 1584×396 PNG file
- Portrait switching works
- Safe zone: hook & services positioned left ≥ 320px (clear of LinkedIn pfp overlay)

## Next Action Items
- Optional: add zoom-to-actual-size modal
- Optional: backend persistence if user wants to save chosen variants
- Optional: variable text editor so user can tweak hook copy on the fly

## Status
MVP COMPLETE — Date: 2026-01-19
