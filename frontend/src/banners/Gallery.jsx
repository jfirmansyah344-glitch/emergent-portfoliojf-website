import React, { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, Sparkles, Image as ImageIcon } from "lucide-react";
import { DESIGNS, PORTRAITS } from "./data";
import { BANNER_COMPONENTS } from "./Banners";

const PORTRAIT_OPTIONS = [
  { key: "auto",  label: "Best fit (per design)" },
  { key: "black", label: "Black tee" },
  { key: "white", label: "White tee" },
  { key: "blue",  label: "Light blue shirt" },
  { key: "navy",  label: "Navy shirt" },
];

const BannerCard = ({ design, portraitOverride }) => {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const Component = BANNER_COMPONENTS[design.id];
  const portrait = portraitOverride === "auto" ? design.portrait : portraitOverride;

  const download = async () => {
    if (!ref.current) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ref.current, {
        width: 1584,
        height: 396,
        pixelRatio: 1,
        cacheBust: true,
        skipFonts: false,
      });
      const a = document.createElement("a");
      a.download = `linkedin-banner-${design.id}-${design.slug}-1584x396.png`;
      a.href = dataUrl;
      a.click();
    } catch (e) {
      console.error(e);
      alert("Export failed: " + e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      data-testid={`banner-card-${design.id}`}
      className="group rounded-2xl border border-white/10 bg-[#0B1226] overflow-hidden hover:border-white/25 transition-all"
    >
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-mono tracking-[0.2em] text-blue-300/70">
            {String(design.id).padStart(2, "0")}
          </span>
          <h3 className="text-white text-[15px] font-semibold tracking-tight">
            {design.name}
          </h3>
          {design.category === "blue" && (
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-300 border border-blue-400/20">
              Deep blue
            </span>
          )}
        </div>
        <button
          data-testid={`download-btn-${design.id}`}
          onClick={download}
          disabled={busy}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white text-[#0B1226] text-[13px] font-semibold hover:bg-blue-50 transition disabled:opacity-50"
        >
          <Download size={14} />
          {busy ? "Exporting…" : "PNG · 1584×396"}
        </button>
      </div>

      {/* Preview: scaled down, banner inside is real 1584x396 */}
      <div className="bg-[#070B1A] p-5">
        <div
          className="mx-auto"
          style={{
            width: "100%",
            aspectRatio: "1584 / 396",
            position: "relative",
            overflow: "hidden",
            borderRadius: 8,
          }}
        >
          <div
            style={{
              width: 1584,
              height: 396,
              transformOrigin: "top left",
              position: "absolute",
              top: 0,
              left: 0,
            }}
            className="banner-scale"
          >
            <Component ref={ref} portrait={portrait} />
          </div>
        </div>
      </div>

      {/* LinkedIn preview hint */}
      <div className="px-5 pb-4 -mt-1 flex items-center gap-2 text-[11px] text-white/40">
        <ImageIcon size={12} />
        4:1 ratio · safe-zone tested · profile photo overlap accounted for
      </div>
    </div>
  );
};

export default function Gallery() {
  const [portraitOverride, setPortraitOverride] = useState("auto");

  // Set scale on resize so 1584px banner fits container width
  React.useEffect(() => {
    const apply = () => {
      document.querySelectorAll(".banner-scale").forEach((el) => {
        const container = el.parentElement;
        const scale = container.clientWidth / 1584;
        el.style.transform = `scale(${scale})`;
      });
    };
    apply();
    window.addEventListener("resize", apply);
    const id = setInterval(apply, 500); // catch image loads / font loads
    return () => { window.removeEventListener("resize", apply); clearInterval(id); };
  }, []);

  return (
    <div className="min-h-screen bg-[#050814] text-white">
      {/* ambient bg */}
      <div className="pointer-events-none fixed inset-0 opacity-50"
           style={{ background:"radial-gradient(ellipse at 20% 0%, rgba(59,130,246,0.18), transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(124,58,237,0.15), transparent 50%)" }}/>

      <div className="relative max-w-[1400px] mx-auto px-6 pt-16 pb-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] tracking-[0.25em] uppercase text-blue-300 mb-5">
              <Sparkles size={12} /> 10 banner concepts · 1584 × 396
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-[1.02]"
                style={{ fontFamily:"'Space Grotesk', system-ui, sans-serif" }}>
              Your LinkedIn banner,
              <br/>
              <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
                ten ways.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-white/60 text-[15px] leading-relaxed">
              3 strictly deep-blue minimalist designs + 7 creative directions.
              All built to LinkedIn&apos;s exact 4:1 ratio with safe zones for the profile-picture overlap.
              Pick a portrait, preview, and download the PNG.
            </p>
          </div>

          {/* Portrait switcher */}
          <div className="md:min-w-[280px]">
            <label className="block text-[11px] uppercase tracking-[0.2em] text-white/50 mb-2">Portrait</label>
            <div className="flex flex-wrap gap-2" data-testid="portrait-switcher">
              {PORTRAIT_OPTIONS.map(p => (
                <button
                  key={p.key}
                  data-testid={`portrait-opt-${p.key}`}
                  onClick={() => setPortraitOverride(p.key)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition ${
                    portraitOverride === p.key
                      ? "bg-white text-[#050814] border-white"
                      : "bg-white/5 text-white/70 border-white/10 hover:border-white/30"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              {Object.entries(PORTRAITS).map(([k, src]) => (
                <img key={k} src={src} alt={k}
                     className={`w-10 h-10 rounded-full object-cover border-2 ${
                       portraitOverride === k ? "border-blue-400" : "border-white/10"
                     }`}/>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-7">
          {DESIGNS.map(d => (
            <BannerCard key={d.id} design={d} portraitOverride={portraitOverride} />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-white/40 text-[12px]">
          Each banner exports at exact <span className="text-white/70">1584 × 396 px</span> · PNG · ready for LinkedIn upload.
        </div>
      </div>
    </div>
  );
}
