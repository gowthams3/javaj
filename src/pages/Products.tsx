import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Droplets, Sparkles } from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import ScrollAnimator from "@/components/ScrollAnimator";
import { products, type Brand } from "@/data/products";

/* ─── Brand config ─────────────────────────────────────────── */
const BRANDS = [
  {
    id:       "all" as const,
    label:    "All",
    sub:      "Every drop we make",
    icon:     <Sparkles size={18} />,
    accent:   "#E63946",
    accentDim:"rgba(230,57,70,.14)",
    accentGlow:"rgba(230,57,70,.28)",
    gradient: "linear-gradient(135deg,#E63946 0%,#FF6B35 100%)",
    bg:       "#0A0A0A",
    count:    () => products.length,
  },
  {
    id:       "maxvolt" as Brand,
    label:    "Maxvolt",
    sub:      "Unleash Your Energy",
    icon:     <Zap size={18} />,
    accent:   "#C7F000",
    accentDim:"rgba(199,240,0,.12)",
    accentGlow:"rgba(199,240,0,.28)",
    gradient: "linear-gradient(135deg,#C7F000 0%,#8DB800 100%)",
    bg:       "#0D0F0A",
    count:    () => products.filter(p=>p.brand==="maxvolt").length,
  },
  {
    id:       "toopulp" as Brand,
    label:    "Too Pulp",
    sub:      "Taste the Freshness",
    icon:     <Droplets size={18} />,
    accent:   "#FF6B35",
    accentDim:"rgba(255,107,53,.12)",
    accentGlow:"rgba(255,107,53,.28)",
    gradient: "linear-gradient(135deg,#FF6B35 0%,#E63946 100%)",
    bg:       "#0F0B09",
    count:    () => products.filter(p=>p.brand==="toopulp").length,
  },
  {
    id:       "js" as Brand,
    label:    "JS",
    sub:      "Pure Hydration",
    icon:     <Droplets size={18} />,
    accent:   "#06B6D4",
    accentDim:"rgba(6,182,212,.12)",
    accentGlow:"rgba(6,182,212,.28)",
    gradient: "linear-gradient(135deg,#06B6D4 0%,#3B82F6 100%)",
    bg:       "#090B0F",
    count:    () => products.filter(p=>p.brand==="js").length,
  },
];

type BrandKey = "all" | Brand;

/* ─── Tilt Card ────────────────────────────────────────────── */
const TiltCard = ({ children, className="", style={} }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover:none)").matches) return;
    const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top  - r.height/2) / r.height) * -9;
    const ry = ((e.clientX - r.left - r.width /2) / r.width ) *  9;
    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
    el.style.transition = "transform .07s linear";
    const g = el.querySelector<HTMLElement>(".tcg");
    if (g) { g.style.opacity="1"; g.style.left=`${e.clientX-r.left}px`; g.style.top=`${e.clientY-r.top}px`; }
  }, []);
  const onLeave = useCallback(() => {
    const el = ref.current; if (!el) return;
    el.style.transform = "perspective(1100px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    el.style.transition = "transform .55s cubic-bezier(.23,1,.32,1)";
    const g = el.querySelector<HTMLElement>(".tcg"); if (g) g.style.opacity="0";
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      className={className} style={{ transformStyle:"preserve-3d", willChange:"transform", ...style }}>
      {children}
    </div>
  );
};

/* ─── Page ─────────────────────────────────────────────────── */
const Products = () => {
  const [active, setActive] = useState<BrandKey>("all");
  const [visible, setVisible] = useState(true);
  const [mouse, setMouse] = useState({ x:.5, y:.5 });

  const brand    = BRANDS.find(b => b.id === active)!;
  const filtered = active === "all" ? products : products.filter(p => p.brand === active);

  /* Mouse parallax */
  useEffect(() => {
    const fn = (e: MouseEvent) => setMouse({ x: e.clientX/window.innerWidth, y: e.clientY/window.innerHeight });
    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  const orb = (fx: number, fy: number) => ({
    transform: `translate(${(mouse.x-.5)*fx}px,${(mouse.y-.5)*fy}px)`,
    transition: "transform .15s ease-out",
  });

  /* Crossfade on brand switch */
  const switchBrand = (id: BrandKey) => {
    if (id === active) return;
    setVisible(false);
    setTimeout(() => { setActive(id); setVisible(true); }, 300);
  };

  return (
    <Layout>
      <style>{`
        @keyframes heroReveal { from{opacity:0;transform:translateY(48px) skewY(3deg)} to{opacity:1;transform:translateY(0) skewY(0)} }
        @keyframes fadeUp     { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmerSweep { 0%{transform:translateX(-130%) skewX(-12deg)} 100%{transform:translateX(230%) skewX(-12deg)} }
        @keyframes pulseA     { 0%,100%{opacity:.4} 50%{opacity:.85} }
        @keyframes spinRing   { to{transform:rotate(360deg)} }
        @keyframes blobDrift  {
          0%,100%{border-radius:60% 40% 55% 45%/50% 60% 40% 50%}
          50%{border-radius:45% 55% 40% 60%/60% 45% 55% 40%}
        }
        @keyframes gridFade   { from{opacity:0} to{opacity:1} }

        .hr1{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .05s both}
        .hr2{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .2s  both}
        .hr3{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .35s both}
        .hr4{animation:fadeUp    .9s cubic-bezier(.16,1,.3,1) .48s both}

        .tcg{position:absolute;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.1) 0%,transparent 70%);transform:translate(-50%,-50%);pointer-events:none;opacity:0;transition:opacity .3s;z-index:30}
        .shimmer{position:absolute;inset:0;overflow:hidden;pointer-events:none}
        .shimmer::after{content:'';position:absolute;top:0;left:0;width:55px;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent);animation:shimmerSweep 3s ease-in-out infinite}
        .grid-dots{background-image:radial-gradient(circle,rgba(255,255,255,.055) 1px,transparent 1px);background-size:30px 30px}
        .ring-spin{animation:spinRing 28s linear infinite}
        .ring-spin2{animation:spinRing 20s linear infinite reverse}
        .blob{animation:blobDrift 10s ease-in-out infinite}
        .grid-fade{animation:gridFade .35s ease both}
        .color-tx{transition:background .5s ease,border-color .5s ease,box-shadow .5s ease,color .4s ease}
      `}</style>

      {/* ══ HERO ══════════════════════════════════════════════ */}
      <section className="relative overflow-hidden" style={{ background: brand.bg, minHeight: "72vh", transition: "background .6s ease" }}>

        {/* Grain */}
        <div className="pointer-events-none absolute inset-0 opacity-[.04]"
          style={{ backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)'/%3E%3C/svg%3E")` }}/>
        <div className="grid-dots pointer-events-none absolute inset-0"/>

        {/* Reactive orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute rounded-full color-tx" style={{ width:700,height:700,top:"-25%",left:"-15%", background:`radial-gradient(circle,${brand.accentDim} 0%,transparent 68%)`, ...orb(18,12) }}/>
          <div className="absolute rounded-full color-tx" style={{ width:550,height:550,bottom:"-20%",right:"-12%", background:`radial-gradient(circle,${brand.accentDim} 0%,transparent 68%)`, ...orb(-14,-9) }}/>
        </div>

        {/* Blob accent */}
        <div className="blob pointer-events-none absolute opacity-[.06] color-tx"
          style={{ width:420,height:420,top:"15%",right:"-5%", background:`radial-gradient(circle,${brand.accent} 0%,transparent 70%)`, filter:"blur(55px)" }}/>

        {/* Spinning rings */}
        <div className="ring-spin pointer-events-none absolute rounded-full color-tx"
          style={{ width:500,height:500,top:"50%",left:"55%",transform:"translate(-50%,-50%)", border:`1px dashed ${brand.accent}20` }}/>
        <div className="ring-spin2 pointer-events-none absolute rounded-full color-tx"
          style={{ width:380,height:380,top:"50%",left:"55%",transform:"translate(-50%,-50%)", border:`1px dashed ${brand.accent}12` }}/>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-14 flex flex-col items-center text-center"
          style={{ paddingTop:"9rem", paddingBottom:"5rem" }}>

          {/* Pill */}
          <div className="hr1 mb-8 inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 border font-body text-xs uppercase tracking-[.22em] color-tx"
            style={{ borderColor:`${brand.accent}33`, background:`${brand.accent}0D`, color:brand.accent }}>
            <span className="h-2 w-2 rounded-full flex-shrink-0" style={{ background:brand.accent, animation:"pulseA 2s ease-in-out infinite" }}/>
            Our Complete Range
          </div>

          <div className="overflow-hidden mb-2">
            <h1 className="hr2 font-heading font-bold tracking-tight text-white" style={{ fontSize:"clamp(52px,8.5vw,110px)",lineHeight:.92 }}>
              Premium
            </h1>
          </div>
          <div className="overflow-hidden mb-10">
            <h1 className="hr3 font-heading font-bold tracking-tight color-tx"
              style={{ fontSize:"clamp(52px,8.5vw,110px)", lineHeight:.92, WebkitBackgroundClip:"text", backgroundClip:"text", color: brand.accent }}>
              Beverages
            </h1>
          </div>

          <p className="hr4 font-body text-lg max-w-xl mb-6" style={{ color:"rgba(255,255,255,.42)" }}>
            Discover our complete range — from electric energy to real fruit and pure hydration. Every sip, extraordinary.
          </p>

          {/* Product count badge */}
          <div className="hr4 inline-flex items-center gap-2 rounded-full px-4 py-2 font-body text-sm"
            style={{ background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.1)", color:"rgba(255,255,255,.5)" }}>
            <span style={{ color:brand.accent, fontWeight:700 }}>{filtered.length}</span>
            &nbsp;products available
          </div>
        </div>

        {/* Bottom fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 color-tx"
          style={{ background:`linear-gradient(to bottom,transparent,${brand.bg})` }}/>
      </section>

      {/* ══ BRAND SELECTOR ════════════════════════════════════ */}
      <section className="relative py-0 color-tx" style={{ background:brand.bg, transition:"background .6s ease" }}>
        <div className="container mx-auto px-6 lg:px-14">

          {/* Brand tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5 pb-16">
            {BRANDS.map((b, i) => {
              const isActive = active === b.id;
              return (
                <TiltCard key={b.id}>
                  <button
                    onClick={() => switchBrand(b.id)}
                    className="w-full text-left relative rounded-2xl overflow-hidden group"
                    style={{
                      background: isActive ? b.accentDim : "rgba(255,255,255,.03)",
                      border: `1px solid ${isActive ? b.accent+"44" : "rgba(255,255,255,.07)"}`,
                      boxShadow: isActive ? `0 16px 48px rgba(0,0,0,.5),0 0 0 1px ${b.accent}22` : "none",
                      transform: isActive ? "scale(1.03)" : "scale(1)",
                      transition: "all .4s cubic-bezier(.16,1,.3,1)",
                      padding: "1.5rem",
                    }}>
                    <div className="tcg"/>

                    {/* Active top bar */}
                    <div className="absolute inset-x-0 top-0 h-[2px] transition-all duration-500"
                      style={{ background: isActive ? b.gradient : "transparent" }}/>

                    {/* Shimmer on active */}
                    {isActive && <span className="shimmer"/>}

                    {/* Icon */}
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-400"
                      style={{
                        background: isActive ? `${b.accent}22` : "rgba(255,255,255,.06)",
                        border: `1px solid ${isActive ? b.accent+"33" : "rgba(255,255,255,.08)"}`,
                        color: isActive ? b.accent : "rgba(255,255,255,.4)",
                      }}>
                      {b.icon}
                    </div>

                    {/* Label */}
                    <h3 className="font-heading font-bold text-lg mb-1 transition-colors duration-300"
                      style={{ color: isActive ? b.accent : "rgba(255,255,255,.7)" }}>
                      {b.label}
                    </h3>
                    <p className="font-body text-xs mb-4 transition-colors duration-300"
                      style={{ color: "rgba(255,255,255,.35)" }}>
                      {b.sub}
                    </p>

                    {/* Count pill */}
                    <div className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-body text-[11px] font-semibold transition-all duration-400"
                      style={{
                        background: isActive ? `${b.accent}22` : "rgba(255,255,255,.05)",
                        color: isActive ? b.accent : "rgba(255,255,255,.35)",
                        border: `1px solid ${isActive ? b.accent+"33" : "rgba(255,255,255,.07)"}`,
                      }}>
                      {b.count()} products
                    </div>

                    {/* Bottom hover gradient */}
                    <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-20 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: `radial-gradient(circle at 100% 100%,${b.accentDim},transparent 70%)` }}/>
                  </button>
                </TiltCard>
              );
            })}
          </div>

          {/* Active brand headline */}
          {active !== "all" && (
            <div className="flex items-center justify-between mb-12 pb-8"
              style={{ borderBottom:"1px solid rgba(255,255,255,.07)" }}>
              <div>
                <p className="font-body text-xs uppercase tracking-[.25em] mb-2" style={{ color:brand.accent }}>
                  Viewing Brand
                </p>
                <h2 className="font-heading font-bold text-dark" style={{ fontSize:"clamp(28px,4vw,52px)" }}>
                  {brand.label} —{" "}
                  <span style={{ WebkitBackgroundClip:"text", backgroundClip:"text", color:brand.accent }}>
                    {brand.sub}
                  </span>
                </h2>
              </div>
              <Link to={`/${active}`}>
                <button className="hidden md:flex items-center gap-2 rounded-full font-body font-semibold text-sm px-5 py-2.5 transition-all"
                  style={{ border:`1px solid ${brand.accent}33`, color:brand.accent, background:`${brand.accent}0D` }}
                  onMouseEnter={e=>{const el=e.currentTarget;el.style.background=`${brand.accent}1A`;el.style.borderColor=`${brand.accent}55`;}}
                  onMouseLeave={e=>{const el=e.currentTarget;el.style.background=`${brand.accent}0D`;el.style.borderColor=`${brand.accent}33`;}}>
                  Brand Page <ArrowRight size={14}/>
                </button>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* ══ PRODUCT GRID ══════════════════════════════════════ */}
      <section className="relative pb-32 overflow-hidden color-tx" style={{ background:brand.bg, transition:"background .6s ease" }}>

        {/* Ambient glow behind grid */}
        <div className="pointer-events-none absolute inset-0 color-tx"
          style={{ background:`radial-gradient(ellipse 65% 45% at 50% 30%,${brand.accentDim} 0%,transparent 70%)` }}/>

        <div className="relative z-10 container mx-auto px-6 lg:px-14">

          {/* Product count row */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 rounded-full" style={{ background:brand.gradient }}/>
              <span className="font-body text-sm" style={{ color:"rgba(255,255,255,.4)" }}>
                Showing <span style={{ color:"#fff",fontWeight:600 }}>{filtered.length}</span> products
              </span>
            </div>
            {active !== "all" && (
              <Link to={`/${active}`} className="md:hidden">
                <button className="flex items-center gap-2 rounded-full font-body font-semibold text-xs px-4 py-2"
                  style={{ border:`1px solid ${brand.accent}33`, color:brand.accent, background:`${brand.accent}0D` }}>
                  Brand Page <ArrowRight size={12}/>
                </button>
              </Link>
            )}
          </div>

          {/* Grid with crossfade */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 grid-fade"
            key={active}
            style={{ opacity:visible?1:0, transform:visible?"translateY(0)":"translateY(16px)", transition:"opacity .3s ease,transform .3s ease" }}>
            {filtered.map((product, i) => (
              <ScrollAnimator key={product.id} delay={i * .08}>
                <ProductCard product={product}/>
              </ScrollAnimator>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="text-5xl mb-6">🥤</div>
              <p className="font-heading font-bold text-2xl text-white mb-3">Nothing here yet</p>
              <p className="font-body text-sm" style={{ color:"rgba(255,255,255,.38)" }}>Products for this brand are coming soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* ══ BOTTOM CTA ════════════════════════════════════════ */}
      <ScrollAnimator animation="fadeUp">
        <section className="relative py-32 text-center overflow-hidden color-tx" style={{ background:"#0A0A0A" }}>
          <div className="pointer-events-none absolute inset-0" style={{ background:"radial-gradient(ellipse 60% 55% at 50% 50%,rgba(230,57,70,.09) 0%,transparent 70%)" }}/>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background:"linear-gradient(90deg,transparent,rgba(230,57,70,.3),transparent)" }}/>

          <div className="relative z-10 container mx-auto px-6">
            <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{ color:"#E63946" }}>Partner With Us</p>
            <h2 className="font-heading font-bold leading-tight mb-6 text-white" style={{ fontSize:"clamp(38px,6vw,80px)" }}>
              Bring our brands{" "}
              <span style={{ background:"linear-gradient(135deg,#E63946 0%,#FF6B35 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                to your region
              </span>
            </h2>
            <p className="font-body text-lg max-w-lg mx-auto mb-12" style={{ color:"rgba(255,255,255,.38)" }}>
              Join the Javaj distributor network and be the first to deliver premium beverages in your market.
            </p>
            <Link to="/distributor">
              <button className="group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2 mx-auto"
                style={{ padding:"1.1rem 2.8rem", background:"linear-gradient(135deg,#E63946 0%,#FF6B35 100%)", color:"#fff", fontSize:"1.05rem", boxShadow:"0 8px 32px rgba(230,57,70,.4)" }}>
                <ArrowRight size={18}/>
                <span className="relative z-10">Become a Distributor</span>
                <span className="shimmer"/>
              </button>
            </Link>
          </div>
        </section>
      </ScrollAnimator>

    </Layout>
  );
};

export default Products;
