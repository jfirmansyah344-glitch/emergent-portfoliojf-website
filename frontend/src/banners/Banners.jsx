import React from "react";
import { PORTRAITS, COPY } from "./data";

/*
  All banners render at EXACTLY 1584 x 396 px (LinkedIn 4:1).
  Each accepts { portrait } prop (one of "black"|"navy"|"blue"|"white").
  Safe zone: keep critical content within the central + right two-thirds
  (LinkedIn profile picture overlaps the bottom-left ~280px area).
*/

const Frame = React.forwardRef(({ children, style }, ref) => (
  <div
    ref={ref}
    style={{
      width: 1584,
      height: 396,
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Inter', system-ui, sans-serif",
      ...style,
    }}
  >
    {children}
  </div>
));

const Portrait = ({ src, style }) => (
  <img
    src={src}
    alt="portrait"
    crossOrigin="anonymous"
    style={{
      position: "absolute",
      objectFit: "cover",
      ...style,
    }}
  />
);

const CurvedArrow = ({ color = "#fff", style }) => (
  <svg
    viewBox="0 0 120 80"
    style={{ position: "absolute", ...style }}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 10 C 40 10, 90 25, 100 65"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M92 56 L100 68 L110 60"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

/* ================================================================== */
/* 1. DEEP BLUE · CLASSIC MINIMALIST                                   */
/* ================================================================== */
export const Banner1 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "linear-gradient(120deg,#0A1F44 0%,#0D2E66 55%,#143A82 100%)" }}>
    {/* Subtle radial glow */}
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse at 75% 50%, rgba(96,165,250,0.18), transparent 55%)",
    }} />
    {/* Hook */}
    <div style={{ position: "absolute", left: 320, top: 70, maxWidth: 760 }}>
      <div style={{ fontSize: 44, fontWeight: 800, color: "#fff", lineHeight: 1.12, letterSpacing: -0.5, fontFamily: "'Manrope', 'Inter', sans-serif" }}>
        {COPY.hook}
      </div>
      <div style={{ fontSize: 30, fontWeight: 600, color: "#7FB3FF", marginTop: 14, letterSpacing: -0.3 }}>
        {COPY.hookAccent}
      </div>
    </div>
    {/* Services callout box */}
    <div style={{
      position: "absolute", left: 320, top: 245,
      padding: "14px 24px", border: "1.5px solid rgba(255,255,255,0.25)",
      background: "rgba(255,255,255,0.06)", borderRadius: 12, backdropFilter: "blur(10px)",
      fontSize: 16, color: "#E6EEFB", letterSpacing: 1.2, fontWeight: 600,
    }}>
      {COPY.services}
    </div>
    <CurvedArrow color="#7FB3FF" style={{ left: 250, top: 240, width: 70, height: 50, transform: "rotate(15deg)" }} />
    {/* CTA */}
    <div style={{
      position: "absolute", right: 380, bottom: 30,
      padding: "14px 28px", borderRadius: 999,
      background: "#fff", color: "#0A1F44", fontWeight: 700, fontSize: 16, letterSpacing: 0.2,
      boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
    }}>
      {COPY.cta} →
    </div>
    {/* Portrait */}
    <Portrait src={PORTRAITS[portrait]} style={{ right: 40, bottom: 0, width: 320, height: 396, objectPosition: "top" }} />
  </Frame>
));

/* ================================================================== */
/* 2. MIDNIGHT BLUE · GRID                                             */
/* ================================================================== */
export const Banner2 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "#0B1A38" }}>
    {/* Grid lines */}
    <svg width="1584" height="396" style={{ position: "absolute", inset: 0, opacity: 0.18 }}>
      <defs>
        <pattern id="g2" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0 L0 0 0 48" fill="none" stroke="#3B82F6" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1584" height="396" fill="url(#g2)" />
    </svg>
    <div style={{ position: "absolute", left: 320, top: 60, maxWidth: 740 }}>
      <div style={{ fontSize: 13, color: "#60A5FA", letterSpacing: 4, fontWeight: 700, marginBottom: 16 }}>
        COMMERCIAL · GROWTH · OPERATIONS
      </div>
      <div style={{ fontSize: 46, fontWeight: 800, color: "#fff", lineHeight: 1.08, fontFamily: "'Manrope', sans-serif" }}>
        I build commercial engines<br/>that <span style={{ color: "#60A5FA" }}>actually work.</span>
      </div>
      <div style={{ fontSize: 20, color: "#94B8E6", marginTop: 10, fontWeight: 500 }}>
        No fluff. Just numbers.
      </div>
    </div>
    <div style={{
      position: "absolute", left: 320, bottom: 70,
      display: "flex", gap: 10, fontSize: 14, color: "#CBD5E1", fontWeight: 600,
    }}>
      {["Consultation", "Coaching", "SOPs & Templates", "Team Hiring"].map(s => (
        <span key={s} style={{ padding: "8px 14px", border: "1px solid rgba(96,165,250,0.4)", borderRadius: 6, background: "rgba(96,165,250,0.06)" }}>{s}</span>
      ))}
    </div>
    <CurvedArrow color="#60A5FA" style={{ left: 250, bottom: 60, width: 70, height: 55, transform: "rotate(110deg)" }} />
    <div style={{
      position: "absolute", right: 380, bottom: 30,
      padding: "12px 22px", borderRadius: 6,
      background: "#60A5FA", color: "#0B1A38", fontWeight: 800, fontSize: 15, letterSpacing: 0.3,
    }}>
      HIRE ME FOR YOUR TEAM / GROWTH PROJECTS →
    </div>
    <Portrait src={PORTRAITS[portrait]} style={{ right: 30, bottom: 0, width: 340, height: 396, objectPosition: "top" }} />
  </Frame>
));

/* ================================================================== */
/* 3. ROYAL BLUE · SPOTLIGHT                                           */
/* ================================================================== */
export const Banner3 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "linear-gradient(90deg,#1E40AF 0%,#2563EB 60%,#3B82F6 100%)" }}>
    {/* Spotlight */}
    <div style={{
      position: "absolute", right: -100, top: -100, width: 700, height: 700,
      background: "radial-gradient(circle, rgba(255,255,255,0.25), transparent 60%)",
    }} />
    <div style={{ position: "absolute", left: 320, top: 75, maxWidth: 760 }}>
      <div style={{ fontSize: 42, fontWeight: 800, color: "#fff", lineHeight: 1.12, fontFamily: "'Manrope', sans-serif" }}>
        I build commercial engines<br/>that actually work.
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, color: "#FFFFFF", marginTop: 8, opacity: 0.85, fontStyle: "italic" }}>
        No fluff. Just numbers.
      </div>
    </div>
    <div style={{
      position: "absolute", left: 320, top: 250,
      padding: "12px 22px", borderRadius: 10, background: "rgba(255,255,255,0.95)",
      color: "#1E40AF", fontWeight: 700, fontSize: 14, letterSpacing: 1.2,
    }}>
      CONSULTATION · COACHING · SOPs & TEMPLATES · TEAM HIRING
    </div>
    <CurvedArrow color="#fff" style={{ left: 260, top: 245, width: 60, height: 45, transform: "rotate(8deg)" }} />
    <div style={{
      position: "absolute", right: 400, bottom: 30,
      padding: "13px 26px", borderRadius: 999,
      background: "#0A1F44", color: "#fff", fontWeight: 700, fontSize: 15,
      border: "2px solid #fff",
    }}>
      Hire me for your team / Growth projects →
    </div>
    <Portrait src={PORTRAITS[portrait]} style={{ right: 50, bottom: 0, width: 340, height: 396, objectPosition: "top" }} />
  </Frame>
));

/* ================================================================== */
/* 4. NAVY + GOLD · PREMIUM                                            */
/* ================================================================== */
export const Banner4 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "#0A1428" }}>
    {/* Gold diagonal lines */}
    <svg width="1584" height="396" style={{ position: "absolute", inset: 0 }}>
      <line x1="1100" y1="0" x2="900" y2="396" stroke="#C9A96E" strokeWidth="1.5" opacity="0.4"/>
      <line x1="1150" y1="0" x2="950" y2="396" stroke="#C9A96E" strokeWidth="1.5" opacity="0.3"/>
      <line x1="1200" y1="0" x2="1000" y2="396" stroke="#C9A96E" strokeWidth="1.5" opacity="0.2"/>
    </svg>
    <div style={{ position: "absolute", left: 320, top: 60 }}>
      <div style={{ fontSize: 11, color: "#C9A96E", letterSpacing: 6, fontWeight: 700, marginBottom: 18 }}>
        ━━  COMMERCIAL OPERATOR
      </div>
      <div style={{ fontSize: 44, fontWeight: 700, color: "#fff", lineHeight: 1.12, fontFamily: "'Cormorant Garamond', 'Playfair Display', serif", maxWidth: 760 }}>
        I build commercial engines<br/>that <em style={{ color: "#C9A96E" }}>actually</em> work.
      </div>
      <div style={{ fontSize: 18, color: "#9CA3AF", marginTop: 12, letterSpacing: 3, fontWeight: 500 }}>
        NO FLUFF · JUST NUMBERS
      </div>
    </div>
    <div style={{
      position: "absolute", left: 320, bottom: 60,
      padding: "10px 20px", border: "1px solid #C9A96E", color: "#C9A96E",
      fontSize: 13, letterSpacing: 2.5, fontWeight: 600,
    }}>
      CONSULTATION · COACHING · SOPs & TEMPLATES · TEAM HIRING
    </div>
    <CurvedArrow color="#C9A96E" style={{ left: 245, bottom: 55, width: 75, height: 50, transform: "rotate(115deg)" }} />
    <div style={{
      position: "absolute", right: 380, bottom: 28,
      padding: "13px 26px",
      background: "#C9A96E", color: "#0A1428", fontWeight: 800, fontSize: 14, letterSpacing: 1.5,
    }}>
      HIRE ME →
    </div>
    <Portrait src={PORTRAITS[portrait]} style={{ right: 40, bottom: 0, width: 330, height: 396, objectPosition: "top", filter: "grayscale(20%)" }} />
  </Frame>
));

/* ================================================================== */
/* 5. BLUEPRINT · TECHNICAL                                            */
/* ================================================================== */
export const Banner5 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "#0F2A52" }}>
    <svg width="1584" height="396" style={{ position: "absolute", inset: 0, opacity: 0.5 }}>
      <defs>
        <pattern id="g5" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0 L0 0 0 32" fill="none" stroke="#5B8DEF" strokeWidth="0.5" />
        </pattern>
        <pattern id="g5big" width="160" height="160" patternUnits="userSpaceOnUse">
          <path d="M160 0 L0 0 0 160" fill="none" stroke="#5B8DEF" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1584" height="396" fill="url(#g5)" />
      <rect width="1584" height="396" fill="url(#g5big)" />
      {/* corner brackets */}
      <path d="M310 50 L310 30 L340 30" stroke="#9CC1F7" strokeWidth="1.5" fill="none"/>
      <path d="M1090 30 L1120 30 L1120 50" stroke="#9CC1F7" strokeWidth="1.5" fill="none"/>
      <path d="M310 250 L310 270 L340 270" stroke="#9CC1F7" strokeWidth="1.5" fill="none"/>
      <path d="M1090 270 L1120 270 L1120 250" stroke="#9CC1F7" strokeWidth="1.5" fill="none"/>
    </svg>
    <div style={{ position: "absolute", left: 350, top: 65, maxWidth: 740 }}>
      <div style={{ fontSize: 10, color: "#9CC1F7", letterSpacing: 4, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", marginBottom: 12 }}>
        // SYSTEM.BUILD( commercial_engine )
      </div>
      <div style={{ fontSize: 44, fontWeight: 800, color: "#fff", lineHeight: 1.1, fontFamily: "'Space Grotesk', sans-serif" }}>
        I build commercial engines<br/>that actually work.
      </div>
      <div style={{ fontSize: 18, color: "#9CC1F7", marginTop: 10, fontFamily: "'JetBrains Mono', monospace" }}>
        $ no_fluff --just-numbers
      </div>
    </div>
    <div style={{
      position: "absolute", left: 350, top: 285,
      padding: "10px 18px", border: "1px dashed #9CC1F7", color: "#E6EEFB",
      fontSize: 13, letterSpacing: 1, fontFamily: "'JetBrains Mono', monospace",
    }}>
      [ CONSULTATION ] [ COACHING ] [ SOPs ] [ TEAM HIRING ]
    </div>
    <CurvedArrow color="#9CC1F7" style={{ left: 270, top: 275, width: 80, height: 60, transform: "rotate(20deg)" }} />
    <div style={{
      position: "absolute", right: 390, bottom: 28,
      padding: "12px 22px", background: "#9CC1F7", color: "#0F2A52",
      fontWeight: 800, fontSize: 14, letterSpacing: 1.2, fontFamily: "'JetBrains Mono', monospace",
    }}>
      &gt; HIRE_ME.exe
    </div>
    <Portrait src={PORTRAITS[portrait]} style={{ right: 50, bottom: 0, width: 330, height: 396, objectPosition: "top" }} />
  </Frame>
));

/* ================================================================== */
/* 6. DARK TEAL · NEON CYAN                                            */
/* ================================================================== */
export const Banner6 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "linear-gradient(135deg,#021B22 0%,#053A47 55%,#0A6072 100%)" }}>
    <div style={{
      position: "absolute", inset: 0,
      background: "radial-gradient(ellipse at 85% 60%, rgba(34,211,238,0.30), transparent 55%)",
    }} />
    <div style={{ position: "absolute", left: 320, top: 75, maxWidth: 760 }}>
      <div style={{ fontSize: 46, fontWeight: 900, color: "#fff", lineHeight: 1.08, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: -0.8 }}>
        I build commercial engines<br/>
        <span style={{
          background: "linear-gradient(90deg,#22D3EE,#67E8F9)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>that actually work.</span>
      </div>
      <div style={{ fontSize: 22, color: "#A5F3FC", marginTop: 12, fontWeight: 500 }}>
        No fluff. Just numbers.
      </div>
    </div>
    <div style={{
      position: "absolute", left: 320, top: 270,
      padding: "12px 22px", borderRadius: 999,
      background: "rgba(34,211,238,0.12)", border: "1px solid rgba(34,211,238,0.4)",
      color: "#A5F3FC", fontWeight: 600, fontSize: 14, letterSpacing: 1.5,
    }}>
      CONSULTATION ⋅ COACHING ⋅ SOPs & TEMPLATES ⋅ TEAM HIRING
    </div>
    <CurvedArrow color="#22D3EE" style={{ left: 250, top: 265, width: 70, height: 50, transform: "rotate(12deg)" }} />
    <div style={{
      position: "absolute", right: 390, bottom: 30,
      padding: "13px 26px", borderRadius: 8,
      background: "#22D3EE", color: "#021B22", fontWeight: 800, fontSize: 15,
      boxShadow: "0 0 30px rgba(34,211,238,0.5)",
    }}>
      Hire me for your team / Growth projects →
    </div>
    <Portrait src={PORTRAITS[portrait]} style={{ right: 50, bottom: 0, width: 330, height: 396, objectPosition: "top" }} />
  </Frame>
));

/* ================================================================== */
/* 7. MONOCHROME · LIME POP (Rob Hoffman reference vibe)               */
/* ================================================================== */
export const Banner7 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "#0A0A0A" }}>
    {/* Lime gradient glow on right */}
    <div style={{
      position: "absolute", right: 0, top: 0, width: 700, height: 396,
      background: "radial-gradient(ellipse at right, rgba(190,242,100,0.40), transparent 65%)",
    }} />
    <div style={{ position: "absolute", left: 320, top: 70, maxWidth: 760 }}>
      <div style={{ fontSize: 50, fontWeight: 900, color: "#fff", lineHeight: 1.05, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: -1.5 }}>
        I build commercial engines<br/>
        that <span style={{ color: "#BEF264" }}>actually work.</span>
      </div>
      <div style={{ fontSize: 22, color: "#9CA3AF", marginTop: 14, fontWeight: 500 }}>
        No fluff. <span style={{ color: "#BEF264" }}>Just numbers.</span>
      </div>
    </div>
    <div style={{
      position: "absolute", left: 320, bottom: 60,
      display: "flex", gap: 8, fontSize: 13, fontWeight: 700, letterSpacing: 1,
    }}>
      {["CONSULTATION", "COACHING", "SOPs", "TEAM HIRING"].map(s => (
        <span key={s} style={{ padding: "7px 13px", background: "rgba(255,255,255,0.08)", color: "#fff", borderRadius: 4 }}>{s}</span>
      ))}
    </div>
    <CurvedArrow color="#BEF264" style={{ left: 245, bottom: 55, width: 75, height: 55, transform: "rotate(115deg)" }} />
    <div style={{
      position: "absolute", right: 380, bottom: 28,
      padding: "13px 24px", background: "#BEF264", color: "#0A0A0A",
      fontWeight: 800, fontSize: 14, letterSpacing: 0.8,
    }}>
      HIRE ME FOR YOUR TEAM / GROWTH PROJECTS →
    </div>
    <Portrait src={PORTRAITS[portrait]} style={{ right: 40, bottom: 0, width: 340, height: 396, objectPosition: "top", filter: "grayscale(100%) contrast(1.1)" }} />
  </Frame>
));

/* ================================================================== */
/* 8. EDITORIAL · SERIF MAGAZINE                                       */
/* ================================================================== */
export const Banner8 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "#F5F1E8" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 8, height: 396, background: "#0A1F44" }}/>
    <div style={{ position: "absolute", left: 320, top: 50 }}>
      <div style={{ fontSize: 11, color: "#0A1F44", letterSpacing: 6, fontWeight: 700, marginBottom: 14 }}>
        ISSUE Nº 01  ·  GROWTH OPERATOR
      </div>
      <div style={{ fontSize: 50, fontWeight: 700, color: "#0A1F44", lineHeight: 1.05, fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif", maxWidth: 770 }}>
        I build commercial engines<br/>
        that <em style={{ fontStyle: "italic", color: "#C2410C" }}>actually</em> work.
      </div>
      <div style={{ fontSize: 18, color: "#475569", marginTop: 12, fontFamily: "Georgia, serif", fontStyle: "italic" }}>
        — No fluff. Just numbers.
      </div>
    </div>
    <div style={{
      position: "absolute", left: 320, bottom: 60, display: "flex", alignItems: "center", gap: 14,
    }}>
      <div style={{
        padding: "10px 18px", background: "#0A1F44", color: "#F5F1E8",
        fontSize: 13, letterSpacing: 2, fontWeight: 600,
      }}>
        CONSULTATION · COACHING · SOPs & TEMPLATES · TEAM HIRING
      </div>
    </div>
    <CurvedArrow color="#0A1F44" style={{ left: 245, bottom: 50, width: 75, height: 60, transform: "rotate(115deg)" }} />
    <div style={{
      position: "absolute", right: 380, bottom: 28,
      padding: "13px 24px", borderRadius: 999,
      background: "#C2410C", color: "#fff", fontWeight: 700, fontSize: 14, letterSpacing: 0.8,
    }}>
      Hire me for your team / Growth projects →
    </div>
    <Portrait src={PORTRAITS[portrait]} style={{ right: 40, bottom: 0, width: 330, height: 396, objectPosition: "top" }} />
  </Frame>
));

/* ================================================================== */
/* 9. DARK ARC · AMBER GLOW (Benjamin Sicard reference vibe)           */
/* ================================================================== */
export const Banner9 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "#0B0908" }}>
    {/* amber arc glow */}
    <div style={{
      position: "absolute", left: -200, top: -100, width: 900, height: 600,
      background: "radial-gradient(circle at center, rgba(251,146,60,0.55), rgba(251,146,60,0.08) 35%, transparent 60%)",
    }} />
    <svg width="1584" height="396" style={{ position: "absolute", inset: 0 }}>
      <ellipse cx="100" cy="200" rx="500" ry="380" fill="none" stroke="rgba(251,146,60,0.35)" strokeWidth="1.5"/>
      <ellipse cx="100" cy="200" rx="420" ry="320" fill="none" stroke="rgba(251,146,60,0.20)" strokeWidth="1"/>
    </svg>
    <div style={{ position: "absolute", left: 340, top: 55 }}>
      <div style={{
        display: "inline-block", padding: "6px 14px",
        background: "linear-gradient(90deg,#F97316,#FB923C)",
        color: "#0B0908", fontSize: 12, letterSpacing: 2, fontWeight: 800, borderRadius: 4, marginBottom: 16,
      }}>
        COMMERCIAL · GROWTH · OPERATIONS
      </div>
      <div style={{ fontSize: 44, fontWeight: 800, color: "#fff", lineHeight: 1.1, fontFamily: "'Space Grotesk', sans-serif", maxWidth: 750 }}>
        I build commercial engines<br/>
        with <em style={{ color: "#FB923C", fontStyle: "italic" }}>numbers that work.</em>
      </div>
      <div style={{ fontSize: 18, color: "#FDBA74", marginTop: 10, fontWeight: 500, letterSpacing: 0.5 }}>
        No fluff. Just numbers.
      </div>
    </div>
    <div style={{
      position: "absolute", left: 340, bottom: 50,
      display: "flex", gap: 20, alignItems: "center",
    }}>
      <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#FDBA74", fontSize: 13, fontWeight: 600 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: "#F97316" }}/>Consultation
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#FDBA74", fontSize: 13, fontWeight: 600 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: "#F97316" }}/>Coaching
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#FDBA74", fontSize: 13, fontWeight: 600 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: "#F97316" }}/>SOPs & Templates
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: 6, color: "#FDBA74", fontSize: 13, fontWeight: 600 }}>
        <span style={{ width: 8, height: 8, borderRadius: 999, background: "#F97316" }}/>Team Hiring
      </span>
    </div>
    <CurvedArrow color="#FB923C" style={{ left: 260, bottom: 45, width: 80, height: 55, transform: "rotate(115deg)" }} />
    <div style={{
      position: "absolute", right: 380, bottom: 28,
      padding: "13px 26px", borderRadius: 999,
      background: "linear-gradient(90deg,#F97316,#FB923C)", color: "#0B0908", fontWeight: 800, fontSize: 15,
    }}>
      Hire me for your team / Growth projects →
    </div>
    <Portrait src={PORTRAITS[portrait]} style={{ right: 50, bottom: 0, width: 330, height: 396, objectPosition: "top" }} />
  </Frame>
));

/* ================================================================== */
/* 10. GEOMETRIC · BOLD TYPE                                           */
/* ================================================================== */
export const Banner10 = React.forwardRef(({ portrait }, ref) => (
  <Frame ref={ref} style={{ background: "#1E1B4B" }}>
    {/* geometric shapes */}
    <svg width="1584" height="396" style={{ position: "absolute", inset: 0 }}>
      <circle cx="1080" cy="80" r="180" fill="#7C3AED" opacity="0.35"/>
      <circle cx="1280" cy="320" r="120" fill="#F472B6" opacity="0.30"/>
      <rect x="200" y="-50" width="160" height="160" fill="#A78BFA" opacity="0.20" transform="rotate(25 280 30)"/>
    </svg>
    <div style={{ position: "absolute", left: 320, top: 65, maxWidth: 760 }}>
      <div style={{ fontSize: 50, fontWeight: 900, color: "#fff", lineHeight: 1.05, fontFamily: "'Space Grotesk', sans-serif", letterSpacing: -1.5 }}>
        I build commercial engines<br/>
        that <span style={{
          background: "linear-gradient(90deg,#F472B6,#A78BFA)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>actually work.</span>
      </div>
      <div style={{ fontSize: 22, color: "#C4B5FD", marginTop: 12, fontWeight: 600, letterSpacing: 0.5 }}>
        No fluff. Just numbers.
      </div>
    </div>
    <div style={{
      position: "absolute", left: 320, bottom: 60,
      padding: "11px 22px", borderRadius: 8,
      background: "rgba(255,255,255,0.08)", border: "1px solid rgba(167,139,250,0.4)",
      backdropFilter: "blur(10px)",
      color: "#E9D5FF", fontSize: 14, letterSpacing: 1.2, fontWeight: 600,
    }}>
      Consultation · Coaching · SOPs & Templates · Team Hiring
    </div>
    <CurvedArrow color="#F472B6" style={{ left: 250, bottom: 55, width: 75, height: 55, transform: "rotate(115deg)" }} />
    <div style={{
      position: "absolute", right: 390, bottom: 28,
      padding: "13px 26px", borderRadius: 999,
      background: "linear-gradient(90deg,#F472B6,#A78BFA)",
      color: "#1E1B4B", fontWeight: 800, fontSize: 15,
      boxShadow: "0 8px 24px rgba(167,139,250,0.4)",
    }}>
      Hire me for your team / Growth projects →
    </div>
    <Portrait src={PORTRAITS[portrait]} style={{ right: 50, bottom: 0, width: 330, height: 396, objectPosition: "top" }} />
  </Frame>
));

export const BANNER_COMPONENTS = {
  1: Banner1, 2: Banner2, 3: Banner3, 4: Banner4, 5: Banner5,
  6: Banner6, 7: Banner7, 8: Banner8, 9: Banner9, 10: Banner10,
};
