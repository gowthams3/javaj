import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useCallback, useRef } from "react";
import type { Product } from "@/data/products";

/* ─── Per-brand tokens ───────────────────────────────────────── */
const BRAND = {
  maxvolt: {
    accent:      "#C7F000",
    accentDim:   "rgba(199,240,0,.13)",
    accentGlow:  "rgba(199,240,0,.28)",
    gradient:    "linear-gradient(135deg,#C7F000 0%,#8DB800 100%)",
    barGrad:     "linear-gradient(90deg,#C7F000,#8DB800,transparent)",
    label:       "Maxvolt",
  },
  toopulp: {
    accent:      "#FF6B35",
    accentDim:   "rgba(255,107,53,.13)",
    accentGlow:  "rgba(255,107,53,.28)",
    gradient:    "linear-gradient(135deg,#FF6B35 0%,#E63946 100%)",
    barGrad:     "linear-gradient(90deg,#FF6B35,#E63946,transparent)",
    label:       "Too Pulp",
  },
  js: {
    accent:      "#06B6D4",
    accentDim:   "rgba(6,182,212,.13)",
    accentGlow:  "rgba(6,182,212,.28)",
    gradient:    "linear-gradient(135deg,#06B6D4 0%,#3B82F6 100%)",
    barGrad:     "linear-gradient(90deg,#06B6D4,#3B82F6,transparent)",
    label:       "JS",
  },
} as const;

/* ─── Tilt Card ──────────────────────────────────────────────── */
const TiltCard = ({ children, style = {}, className = "" }: {
  children: React.ReactNode; style?: React.CSSProperties; className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover:none)").matches) return;
    const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top  - r.height / 2) / r.height) * -9;
    const ry = ((e.clientX - r.left - r.width  / 2) / r.width ) *  9;
    el.style.transform  = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
    el.style.transition = "transform .07s linear";
    const g = el.querySelector<HTMLElement>(".pc-glare");
    if (g) { g.style.opacity="1"; g.style.left=`${e.clientX-r.left}px`; g.style.top=`${e.clientY-r.top}px`; }
  }, []);
  const onLeave = useCallback(() => {
    const el = ref.current; if (!el) return;
    el.style.transform  = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    el.style.transition = "transform .5s cubic-bezier(.23,1,.32,1)";
    const g = el.querySelector<HTMLElement>(".pc-glare"); if (g) g.style.opacity="0";
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      className={className}
      style={{ transformStyle:"preserve-3d", willChange:"transform", ...style }}>
      {children}
    </div>
  );
};

/* ─── ProductCard ────────────────────────────────────────────── */
const ProductCard = ({ product }: { product: Product }) => {
  const b = BRAND[product.brand];

  return (
    <TiltCard>
      <Link
        to={`/${product.brand}`}
        style={{ display:"block", textDecoration:"none", height:"100%" }}>

        <style>{`
          @keyframes pcShimmer { 0%{transform:translateX(-130%) skewX(-12deg)} 100%{transform:translateX(230%) skewX(-12deg)} }
          .pc-glare {
            position:absolute; width:200px; height:200px; border-radius:50%;
            background:radial-gradient(circle,rgba(255,255,255,.1) 0%,transparent 70%);
            transform:translate(-50%,-50%); pointer-events:none;
            opacity:0; transition:opacity .3s; z-index:20;
          }
          .pc-card { transition:border-color .35s,box-shadow .35s; }
          .pc-card:hover .pc-img { transform:scale(1.08) rotate(2deg); }
          .pc-card:hover .pc-bar { opacity:1; }
          .pc-card:hover .pc-tint { opacity:1; }
          .pc-card:hover .pc-arrow { transform:translateX(3px); }
          .pc-card:hover .pc-corner { opacity:1; }
          .pc-img  { transition:transform .5s cubic-bezier(.16,1,.3,1); }
          .pc-bar  { transition:opacity .4s; }
          .pc-tint { transition:opacity .4s; }
          .pc-arrow{ transition:transform .3s cubic-bezier(.16,1,.3,1); }
          .pc-corner{ transition:opacity .4s; }
          .pc-shimmer{
            position:absolute;top:0;left:0;width:50px;height:100%;
            background:linear-gradient(90deg,transparent,rgba(255,255,255,.09),transparent);
            animation:pcShimmer 3.5s ease-in-out infinite;
            pointer-events:none;
          }
        `}</style>

        <div
          className="pc-card"
          style={{
            position:"relative",
            height:"100%",
            borderRadius:20,
            overflow:"hidden",
            background:"rgba(255,255,255,.025)",
            border:"1px solid rgba(255,255,255,.07)",
            boxShadow:"0 8px 32px rgba(0,0,0,.4)",
            display:"flex",
            flexDirection:"column",
          }}
          /* Hover border + glow via JS (no Tailwind needed) */
          onMouseEnter={e => {
            const el = e.currentTarget;
            el.style.borderColor = `${b.accent}44`;
            el.style.boxShadow   = `0 16px 48px rgba(0,0,0,.55), 0 0 0 1px ${b.accent}22`;
          }}
          onMouseLeave={e => {
            const el = e.currentTarget;
            el.style.borderColor = "rgba(255,255,255,.07)";
            el.style.boxShadow   = "0 8px 32px rgba(0,0,0,.4)";
          }}
        >
          {/* Glare dot */}
          <div className="pc-glare"/>

          {/* Shimmer sweep */}
          <div className="pc-shimmer"/>

          {/* Top accent bar */}
          <div className="pc-bar"
            style={{ position:"absolute", insetInline:0, top:0, height:2, opacity:.45, background:b.barGrad, zIndex:10 }}/>

          {/* Hover card tint */}
          <div className="pc-tint"
            style={{ position:"absolute", inset:0, opacity:0, pointerEvents:"none", zIndex:0,
              background:`linear-gradient(145deg,${b.accentDim} 0%,transparent 70%)` }}/>

          {/* ── IMAGE AREA ── */}
          <div style={{
            position:"relative", zIndex:1,
            background:"rgba(255,255,255,.02)",
            borderBottom:"1px solid rgba(255,255,255,.06)",
            padding:"2rem 1.5rem",
            display:"flex", alignItems:"center", justifyContent:"center",
            height:220, overflow:"hidden",
            flexShrink:0,
          }}>

            {/* Soft glow behind image */}
            <div style={{
              position:"absolute", width:180, height:180, borderRadius:"50%",
              background:`radial-gradient(circle,${b.accentGlow} 0%,transparent 68%)`,
              filter:"blur(2px)", pointerEvents:"none",
            }}/>

            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="pc-img"
              style={{
                height:160, width:"auto", objectFit:"contain", position:"relative", zIndex:1,
                filter:`drop-shadow(0 8px 24px ${b.accentGlow}) drop-shadow(0 2px 6px rgba(0,0,0,.7))`,
              }}
            />

            {/* Brand badge — top-right */}
            <div style={{
              position:"absolute", top:12, right:12,
              padding:".28rem .7rem", borderRadius:999,
              background:`${b.accent}1A`, border:`1px solid ${b.accent}30`,
              fontSize:".65rem", fontWeight:700, letterSpacing:".14em",
              textTransform:"uppercase", color:b.accent,
              fontFamily:"inherit",
            }}>
              {b.label}
            </div>
          </div>

          {/* ── INFO AREA ── */}
          <div style={{
            position:"relative", zIndex:1,
            padding:"1.25rem 1.25rem 1.35rem",
            display:"flex", flexDirection:"column", flex:1,
          }}>

            {/* Divider rule */}
            <div style={{ height:1, marginBottom:"1rem", opacity:.35,
              background:`linear-gradient(90deg,${b.accent},transparent)` }}/>

            {/* Flavour tag */}
            {product.flavor && (
              <span style={{ fontSize:".7rem", textTransform:"uppercase", letterSpacing:".16em",
                color:b.accent, marginBottom:".35rem", fontWeight:600, fontFamily:"inherit" }}>
                {product.flavor}
              </span>
            )}

            {/* Name */}
            <h3 style={{ fontSize:"1.05rem", fontWeight:700, color:"#fff",
              lineHeight:1.25, marginBottom:".4rem", fontFamily:"inherit" }}>
              {product.name}
            </h3>

            {/* Description */}
            <p style={{ fontSize:".82rem", lineHeight:1.6, color:"rgba(255,255,255,.42)",
              display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical",
              overflow:"hidden", flex:1, fontFamily:"inherit" }}>
              {product.description}
            </p>

            {/* CTA row */}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:"1.1rem" }}>
              <span style={{ fontSize:".78rem", fontWeight:600, color:"rgba(255,255,255,.35)",
                letterSpacing:".04em", fontFamily:"inherit" }}>
                Explore brand
              </span>
              <div style={{
                display:"flex", alignItems:"center", justifyContent:"center",
                width:32, height:32, borderRadius:"50%",
                background:`${b.accent}18`, border:`1px solid ${b.accent}30`,
              }}>
                <ArrowRight size={14} className="pc-arrow" style={{ color:b.accent }}/>
              </div>
            </div>

            {/* Corner glow */}
            <div className="pc-corner"
              style={{ position:"absolute", bottom:0, right:0, width:80, height:80, opacity:0, pointerEvents:"none",
                background:`radial-gradient(circle at 100% 100%,${b.accentGlow},transparent 70%)` }}/>
          </div>

        </div>
      </Link>
    </TiltCard>
  );
};

export default ProductCard;
