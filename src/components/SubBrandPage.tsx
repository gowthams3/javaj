import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Download, Zap, Shield, Leaf, ArrowRight,
  Star, ChevronRight, FileText, Package,
} from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import ScrollAnimator from "@/components/ScrollAnimator";
import { products, brandInfo, type Brand } from "@/data/products";

/* ─── Brand theme tokens ──────────────────────────────────────── */
const THEMES: Record<Brand, {
  accent: string; accentDim: string; accentGlow: string;
  bg: string; surface: string; tag: string;
  gradient: string; barGrad: string;
}> = {
  maxvolt: {
    accent:    "#C7F000",
    accentDim: "rgba(199,240,0,.18)",
    accentGlow:"rgba(199,240,0,.28)",
    bg:        "#111111",
    surface:   "#181818",
    tag:       "#C7F000",
    gradient:  "linear-gradient(135deg,#C7F000 0%,#8DB800 100%)",
    barGrad:   "linear-gradient(90deg,#C7F000,transparent)",
  },
  toopulp: {
    accent:    "#FF6B35",
    accentDim: "rgba(255,107,53,.18)",
    accentGlow:"rgba(255,107,53,.28)",
    bg:        "#111111",
    surface:   "#181818",
    tag:       "#FF6B35",
    gradient:  "linear-gradient(135deg,#FF6B35 0%,#E63946 100%)",
    barGrad:   "linear-gradient(90deg,#FF6B35,transparent)",
  },
  js: {
    accent:    "#06B6D4",
    accentDim: "rgba(6,182,212,.18)",
    accentGlow:"rgba(6,182,212,.28)",
    bg:        "#111111",
    surface:   "#181818",
    tag:       "#06B6D4",
    gradient:  "linear-gradient(135deg,#06B6D4 0%,#3B82F6 100%)",
    barGrad:   "linear-gradient(90deg,#06B6D4,transparent)",
  },
};

/* ─── 3-D Tilt Card ───────────────────────────────────────────── */
const TiltCard = ({
  children, className = "", style = {},
}: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover:none)").matches) return;
    const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top - r.height / 2) / r.height) * -10;
    const ry = ((e.clientX - r.left - r.width  / 2) / r.width ) *  10;
    el.style.transform  = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
    el.style.transition = "transform .07s linear";
    const g = el.querySelector<HTMLElement>(".tc-glare");
    if (g) { g.style.opacity="1"; g.style.left=`${e.clientX-r.left}px`; g.style.top=`${e.clientY-r.top}px`; }
  }, []);
  const onLeave = useCallback(() => {
    const el = ref.current; if (!el) return;
    el.style.transform  = "perspective(1100px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    el.style.transition = "transform .55s cubic-bezier(.23,1,.32,1)";
    const g = el.querySelector<HTMLElement>(".tc-glare"); if (g) g.style.opacity = "0";
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      className={className}
      style={{ transformStyle:"preserve-3d", willChange:"transform", ...style }}>
      {children}
    </div>
  );
};

/* ─── Animated Counter ───────────────────────────────────────── */
const Counter = ({ end, suffix=""}: {end:number;suffix?:string}) => {
  const [v,setV] = useState(0); const [go,setGo] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const ob = new IntersectionObserver(([e])=>{ if(e.isIntersecting&&!go) setGo(true); },{threshold:.5});
    if(ref.current) ob.observe(ref.current); return ()=>ob.disconnect();
  },[go]);
  useEffect(()=>{
    if(!go) return; let t0:number; const D=2000;
    const tick=(now:number)=>{
      if(!t0) t0=now;
      const p=Math.min((now-t0)/D,1); const e=1-Math.pow(1-p,4);
      setV(Math.round(e*end)); if(p<1) requestAnimationFrame(tick);
    }; requestAnimationFrame(tick);
  },[go,end]);
  return <span ref={ref}>{v}{suffix}</span>;
};

/* ─── Marquee strip ──────────────────────────────────────────── */
const Marquee = ({ items, accent }: { items: string[]; accent: string }) => {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden select-none" style={{ background:"rgba(255,255,255,.03)", borderTop:"1px solid rgba(255,255,255,.06)", borderBottom:"1px solid rgba(255,255,255,.06)" }}>
      <div style={{ display:"flex", animation:"marqueeScroll 22s linear infinite", width:"max-content" }}>
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-4 px-8 py-4 font-body text-sm font-semibold uppercase tracking-[.18em] whitespace-nowrap"
            style={{ color: i % 2 === 0 ? "rgba(255,255,255,.45)" : accent }}>
            {item}
            <span style={{ width:4, height:4, borderRadius:"50%", background: accent, opacity:.6, flexShrink:0 }} />
          </span>
        ))}
      </div>
    </div>
  );
};

/* ─── Page ───────────────────────────────────────────────────── */
interface SubBrandPageProps { brand: Brand; }

const SubBrandPage = ({ brand }: SubBrandPageProps) => {
  const info    = brandInfo[brand];
  const theme   = THEMES[brand];
  const brandPs = products.filter(p => p.brand === brand);
  const hero    = brandPs[0];
  const [mouse, setMouse] = useState({ x:.5, y:.5 });

  useEffect(()=>{
    const fn = (e:MouseEvent) => setMouse({ x: e.clientX/window.innerWidth, y: e.clientY/window.innerHeight });
    window.addEventListener("mousemove", fn, { passive:true });
    return ()=>window.removeEventListener("mousemove", fn);
  },[]);

  const orb = (fx:number,fy:number) => ({
    transform:`translate(${(mouse.x-.5)*fx}px,${(mouse.y-.5)*fy}px)`,
    transition:"transform .15s ease-out",
  });

  const MARQUEE_ITEMS = [
    `${info.name}`, "Premium Quality", "Energy Redefined",
    "Zero Compromise", "Max Performance", "100% Natural",
    "Crafted to Last", "Feel the Charge",
  ];

  const FEATURES = [
    { icon:<Zap size={22}/>,    title:"Instant Energy Boost",    desc:"Engineered formulation that kicks in within minutes and sustains for hours." },
    { icon:<Shield size={22}/>, title:"Zero Crash Formula",       desc:"No sugar spikes. Clean energy that fades gently so you stay in control." },
    { icon:<Leaf size={22}/>,   title:"Natural Ingredients",      desc:"Every ingredient sourced responsibly — no artificial colours, no compromises." },
    { icon:<Star size={22}/>,   title:"Precision Crafted",        desc:"Each batch undergoes rigorous quality testing before it reaches your hands." },
  ];

  return (
    <Layout>

      {/* ── Global Keyframes ─────────────────────────────────── */}
      <style>{`
        :root { --accent: ${theme.accent}; }

        @keyframes marqueeScroll { 0%{transform:translateX(0)} 100%{transform:translateX(-33.333%)} }
        @keyframes heroReveal    { from{opacity:0;transform:translateY(50px) skewY(3deg)} to{opacity:1;transform:translateY(0) skewY(0)} }
        @keyframes fadeRight     { from{opacity:0;transform:translateX(70px)} to{opacity:1;transform:translateX(0)} }
        @keyframes fadeLeft      { from{opacity:0;transform:translateX(-50px)} to{opacity:1;transform:translateX(0)} }
        @keyframes floatCan      { 0%,100%{transform:translateY(0) rotate(-2deg)} 50%{transform:translateY(-18px) rotate(2deg)} }
        @keyframes spinRing      { to{transform:rotate(360deg)} }
        @keyframes pulseAccent   { 0%,100%{opacity:.4} 50%{opacity:.75} }
        @keyframes glowPulse     { 0%,100%{box-shadow:0 0 28px ${theme.accentGlow},0 0 80px ${theme.accentDim}} 50%{box-shadow:0 0 52px ${theme.accentGlow},0 0 140px ${theme.accentDim}} }
        @keyframes shimmerSweep  { 0%{transform:translateX(-120%) skewX(-12deg)} 100%{transform:translateX(220%) skewX(-12deg)} }
        @keyframes lineExpand    { from{transform:scaleX(0)} to{transform:scaleX(1)} }
        @keyframes countUp       { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }

        .hr1 { animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .05s both }
        .hr2 { animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .2s  both }
        .hr3 { animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .35s both }
        .hr4 { animation:fadeLeft   .9s cubic-bezier(.16,1,.3,1) .48s both }
        .hr5 { animation:fadeLeft   .9s cubic-bezier(.16,1,.3,1) .6s  both }
        .hv  { animation:fadeRight 1s  cubic-bezier(.16,1,.3,1) .3s  both }

        .can-float  { animation:floatCan 4.5s ease-in-out infinite }
        .ring-spin  { animation:spinRing 26s linear infinite }
        .ring-spin2 { animation:spinRing 18s linear infinite reverse }
        .glow-btn   { animation:glowPulse 3s ease-in-out infinite }

        .tc-glare {
          position:absolute; width:220px; height:220px; border-radius:50%;
          background:radial-gradient(circle,rgba(255,255,255,.12) 0%,transparent 70%);
          transform:translate(-50%,-50%); pointer-events:none;
          opacity:0; transition:opacity .3s; z-index:30;
        }
        .shimmer-sweep {
          position:absolute; inset:0; overflow:hidden; pointer-events:none;
        }
        .shimmer-sweep::after {
          content:''; position:absolute; top:0; left:0;
          width:60px; height:100%;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,.13),transparent);
          animation:shimmerSweep 3s ease-in-out infinite;
        }
        .grid-dots {
          background-image:radial-gradient(circle,rgba(255,255,255,.06) 1px,transparent 1px);
          background-size:28px 28px;
        }
        .diag-clip { clip-path:polygon(0 0,100% 0,100% 88%,0 100%) }
        .diag-clip-inv { clip-path:polygon(0 5%,100% 0,100% 100%,0 100%) }
      `}</style>

      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <section className="diag-clip relative overflow-hidden pb-40" style={{ background: theme.bg, minHeight:"100vh" }}>

        {/* Noise grain */}
        <div className="pointer-events-none absolute inset-0 opacity-[.04]"
          style={{ backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)'/%3E%3C/svg%3E")` }} />

        {/* Grid dots */}
        <div className="grid-dots pointer-events-none absolute inset-0 opacity-100" />

        {/* Parallax orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute rounded-full" style={{ width:800, height:800, top:"-25%", left:"-15%", background:`radial-gradient(circle,${theme.accentDim} 0%,transparent 68%)`, ...orb(18,12) }} />
          <div className="absolute rounded-full" style={{ width:600, height:600, bottom:"-20%", right:"-10%", background:`radial-gradient(circle,${theme.accentDim} 0%,transparent 68%)`, ...orb(-14,-9) }} />
        </div>

        {/* Hero content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-14 grid lg:grid-cols-2 gap-16 items-center" style={{ minHeight:"100vh", paddingTop:"7rem", paddingBottom:"5rem" }}>

          {/* LEFT: Copy */}
          <div>
            {/* Eye-brow */}
            <div className="hr1 mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 border font-body text-xs uppercase tracking-[.22em]"
              style={{ borderColor:`${theme.accent}33`, background:`${theme.accent}0D`, color: theme.accent }}>
              <span className="h-2 w-2 rounded-full flex-shrink-0" style={{ background: theme.accent, animation:"pulseAccent 2s ease-in-out infinite" }} />
              {brand} · Premium Energy
            </div>

            {/* Main heading — split lines for drama */}
            <div className="overflow-hidden mb-1">
              <h1 className="hr2 font-heading font-bold leading-[.92] tracking-tight text-white"
                style={{ fontSize:"clamp(58px,9.5vw,118px)" }}>
                {info.name}
              </h1>
            </div>
            <div className="overflow-hidden mb-8">
              <h2 className="hr3 font-heading font-bold leading-[.96] tracking-tight"
                style={{ fontSize:"clamp(22px,3.5vw,42px)", background: theme.gradient, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                {info.tagline}
              </h2>
            </div>

            {/* Description */}
            <p className="hr4 font-body text-lg leading-relaxed max-w-md mb-10"
              style={{ color:"rgba(255,255,255,.48)" }}>
              {info.description}
            </p>

            {/* Accent divider */}
            <div className="hr4 mb-10 h-[2px] w-20 rounded-full" style={{ background: theme.gradient, animation:"lineExpand .8s cubic-bezier(.16,1,.3,1) .5s both" }} />

            {/* CTAs */}
            <div className="hr5 flex flex-wrap gap-4">
              {/* Primary */}
              <a href="#products">
                <button className="glow-btn group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2"
                  style={{ padding:".9rem 2rem", background: theme.gradient, color:"#111", boxShadow:`0 0 0 1px ${theme.accent}55` }}>
                  <span className="relative z-10 flex items-center gap-2">
                    Shop Now <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="shimmer-sweep" />
                </button>
              </a>
              {/* Secondary */}
              <a href="#catalog">
                <button className="group flex items-center gap-2 rounded-full font-body font-semibold transition-all"
                  style={{ padding:".9rem 2rem", border:`1px solid rgba(255,255,255,.12)`, color:"rgba(255,255,255,.7)", background:"rgba(255,255,255,.04)" }}
                  onMouseEnter={e=>{ const el=e.currentTarget; el.style.borderColor=`${theme.accent}44`; el.style.color=theme.accent; el.style.background=`${theme.accent}0D`; }}
                  onMouseLeave={e=>{ const el=e.currentTarget; el.style.borderColor="rgba(255,255,255,.12)"; el.style.color="rgba(255,255,255,.7)"; el.style.background="rgba(255,255,255,.04)"; }}>
                  <Download size={15} />
                  Download Catalog
                </button>
              </a>
            </div>
          </div>

          {/* RIGHT: Product visual */}
          <div className="hv relative flex items-center justify-center" style={{ minHeight:520 }}>

            {/* Rings */}
            <div className="ring-spin pointer-events-none absolute rounded-full"
              style={{ width:460, height:460, border:`1px dashed ${theme.accent}22` }} />
            <div className="ring-spin2 pointer-events-none absolute rounded-full"
              style={{ width:380, height:380, border:`1px dashed ${theme.accent}14` }} />
            <div className="pointer-events-none absolute rounded-full"
              style={{ width:420, height:420, background:`radial-gradient(circle,${theme.accentGlow} 0%,transparent 68%)` }} />

            {/* Can floating */}
            {hero && (
              <div className="can-float relative z-10">
                <img src={hero.image} alt={hero.name}
                  className="object-contain"
                  style={{ height:"clamp(300px,45vw,520px)", width:"auto", filter:`drop-shadow(0 20px 60px ${theme.accentGlow}) drop-shadow(0 4px 20px rgba(0,0,0,.8))` }} />
              </div>
            )}

            {/* Floating stat chips */}
            <div className="absolute top-12 right-4 lg:right-0 rounded-2xl px-4 py-3 font-body"
              style={{ background:"rgba(255,255,255,.05)", backdropFilter:"blur(16px)", border:`1px solid ${theme.accent}33`, transform:"translateZ(30px)" }}>
              <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color:"rgba(255,255,255,.4)" }}>Energy Level</p>
              <p className="font-heading font-bold text-xl" style={{ color: theme.accent }}>MAX</p>
            </div>
            <div className="absolute bottom-20 left-0 lg:-left-4 rounded-2xl px-4 py-3 font-body"
              style={{ background:"rgba(255,255,255,.05)", backdropFilter:"blur(16px)", border:"1px solid rgba(255,255,255,.1)", transform:"translateZ(30px)" }}>
              <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color:"rgba(255,255,255,.4)" }}>Formula</p>
              <p className="font-body font-semibold text-sm text-white">Zero Sugar · Natural</p>
            </div>

          </div>
        </div>

        {/* Bottom gradient fade into marquee */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{ background:`linear-gradient(to bottom,transparent,${theme.bg})` }} />
      </section>

      {/* ══════════════════════════════════════════════════════
          MARQUEE STRIP
      ══════════════════════════════════════════════════════ */}
      <div style={{ background: theme.bg }}>
        <Marquee items={MARQUEE_ITEMS} accent={theme.accent} />
      </div>

      {/* ══════════════════════════════════════════════════════
          STATS / NUMBERS
      ══════════════════════════════════════════════════════ */}
      <section style={{ background: theme.bg }} className="py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${theme.accent}33,transparent)` }} />

        {/* Big watermark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none opacity-[.025]">
          <span className="font-heading font-bold text-white leading-none" style={{ fontSize:"30vw" }}>
            {info.name[0]}
          </span>
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { val:500, sfx:"ml",   label:"Per Serving"       },
              { val:200, sfx:"mg",   label:"Caffeine Free Kick" },
              { val:0,   sfx:"g",    label:"Added Sugar"        },
              { val:12,  sfx:"+",    label:"Active Nutrients"   },
            ].map((s,i) => (
              <div key={i} className="group relative rounded-2xl p-7 overflow-hidden"
                style={{ background:"rgba(255,255,255,.025)", border:"1px solid rgba(255,255,255,.06)", transition:"all .3s ease", cursor:"default" }}
                onMouseEnter={e=>{ const el=e.currentTarget as HTMLElement; el.style.background=`${theme.accent}10`; el.style.borderColor=`${theme.accent}33`; el.style.transform="translateY(-5px)"; el.style.boxShadow=`0 16px 40px rgba(0,0,0,.5)`; }}
                onMouseLeave={e=>{ const el=e.currentTarget as HTMLElement; el.style.background="rgba(255,255,255,.025)"; el.style.borderColor="rgba(255,255,255,.06)"; el.style.transform="translateY(0)"; el.style.boxShadow="none"; }}>
                <div className="font-heading font-bold mb-1" style={{ fontSize:"clamp(34px,4vw,52px)", color: theme.accent }}>
                  <Counter end={s.val} suffix={s.sfx} />
                </div>
                <p className="font-body text-sm" style={{ color:"rgba(255,255,255,.38)" }}>{s.label}</p>
                <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-20 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background:`radial-gradient(circle at 100% 100%,${theme.accentGlow},transparent 70%)` }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FEATURES — WHY THIS BRAND
      ══════════════════════════════════════════════════════ */}
      <section className="diag-clip-inv relative overflow-hidden py-32" style={{ background: theme.surface }}>
        <div className="pointer-events-none absolute inset-0 opacity-[.035]"
          style={{ backgroundImage:"linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)", backgroundSize:"56px 56px" }} />

        <div className="relative z-10 container mx-auto px-6 lg:px-14">
          <ScrollAnimator>
            <div className="mb-20 text-center lg:text-left lg:flex lg:items-end lg:justify-between gap-12">
              <div>
                <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{ color: theme.accent }}>Why {info.name}</p>
                <h2 className="font-heading font-bold leading-[1.02]" style={{ fontSize:"clamp(36px,5vw,64px)" }}>
                  <span className="text-white">Built different. </span>
                  <span style={{ background: theme.gradient, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                    Performs different.
                  </span>
                </h2>
              </div>
              <div className="mt-6 lg:mt-0 flex-shrink-0">
                <div className="h-[2px] w-20 lg:w-40 rounded-full" style={{ background: theme.gradient }} />
              </div>
            </div>
          </ScrollAnimator>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-7">
            {FEATURES.map((f,i) => (
              <ScrollAnimator key={i} delay={i * .12}>
                <TiltCard>
                  <div className="group relative rounded-2xl p-8 overflow-hidden h-full"
                    style={{ background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.07)", transition:"border-color .35s,box-shadow .35s" }}
                    onMouseEnter={e=>{ const el=e.currentTarget; el.style.borderColor=`${theme.accent}33`; el.style.boxShadow=`0 24px 56px rgba(0,0,0,.45)`; }}
                    onMouseLeave={e=>{ const el=e.currentTarget; el.style.borderColor="rgba(255,255,255,.07)"; el.style.boxShadow="none"; }}>
                    <div className="tc-glare" />

                    {/* Number */}
                    <div className="absolute top-5 right-6 font-heading font-bold text-5xl select-none" style={{ color:"rgba(255,255,255,.04)" }}>
                      {String(i+1).padStart(2,"0")}
                    </div>

                    {/* Icon */}
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{ background:`${theme.accent}16`, border:`1px solid ${theme.accent}2E`, color: theme.accent }}>
                      {f.icon}
                    </div>

                    <h3 className="font-heading font-bold text-xl text-white mb-3">{f.title}</h3>
                    <p className="font-body text-sm leading-relaxed" style={{ color:"rgba(255,255,255,.42)" }}>{f.desc}</p>

                    {/* Bottom accent bar */}
                    <div className="mt-6 h-[1px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background:`linear-gradient(90deg,${theme.accent},transparent)` }} />
                  </div>
                </TiltCard>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PRODUCTS
      ══════════════════════════════════════════════════════ */}
      <section id="products" className="relative py-32 overflow-hidden" style={{ background: theme.bg }}>
        <div className="pointer-events-none absolute inset-0" style={{ background:`radial-gradient(ellipse 70% 50% at 50% 50%,${theme.accentDim} 0%,transparent 70%)` }} />

        <div className="relative z-10 container mx-auto px-6 lg:px-14">
          <ScrollAnimator>
            <div className="text-center mb-20">
              <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{ color: theme.accent }}>The Lineup</p>
              <h2 className="font-heading font-bold leading-tight mb-4" style={{ fontSize:"clamp(36px,5.5vw,68px)" }}>
                <span style={{ background: theme.gradient, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                  {info.name}
                </span>{" "}
                <span className="text-white">Products</span>
              </h2>
              <p className="font-body text-lg max-w-xl mx-auto" style={{ color:"rgba(255,255,255,.38)" }}>
                Every variant crafted for a specific performance moment. Find your formula.
              </p>
            </div>
          </ScrollAnimator>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {brandPs.map((product, i) => (
              <ScrollAnimator key={product.id} delay={i * .13}>
                <ProductCard product={product} />
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CATALOG DOWNLOAD
      ══════════════════════════════════════════════════════ */}
      <section id="catalog" className="relative py-0 overflow-hidden" style={{ background: theme.surface }}>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${theme.accent}44,transparent)` }} />

        <div className="relative z-10 container mx-auto px-6 lg:px-14">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch">

            {/* LEFT — Text */}
            <ScrollAnimator animation="fadeLeft">
              <div className="py-24 lg:py-32 lg:pr-16 flex flex-col justify-center">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 w-fit font-body text-xs uppercase tracking-[.2em]"
                  style={{ background:`${theme.accent}14`, border:`1px solid ${theme.accent}2E`, color: theme.accent }}>
                  <FileText size={13} />
                  Product Catalog
                </div>

                <h2 className="font-heading font-bold leading-[1.02] mb-6" style={{ fontSize:"clamp(34px,5vw,60px)" }}>
                  <span className="text-white">Everything </span>
                  <span style={{ background: theme.gradient, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                    {info.name}
                  </span>
                  <span className="text-white">, one document.</span>
                </h2>

                <p className="font-body text-lg leading-relaxed mb-8" style={{ color:"rgba(255,255,255,.42)" }}>
                  Full product specs, ingredient breakdowns, nutritional tables,
                  SKU lists, and distributor pricing — packaged in a single
                  polished PDF ready to share with your team or clients.
                </p>

                {/* Checklist */}
                <ul className="mb-10 space-y-3">
                  {[
                    "Complete SKU reference & barcodes",
                    "Nutritional facts per variant",
                    "Distributor & retail pricing tiers",
                    "Brand guidelines & usage notes",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 font-body text-sm" style={{ color:"rgba(255,255,255,.55)" }}>
                      <ChevronRight size={14} style={{ color: theme.accent, flexShrink:0 }} />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Download CTA */}
                <div className="flex flex-wrap gap-4">
                  <a href="/catalogs/maxvolt-catalog.pdf" download target="_blank" rel="noreferrer">
                    <button className="glow-btn group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-3"
                      style={{ padding:"1rem 2.2rem", background: theme.gradient, color:"#111111", fontSize:"1rem" }}>
                      <Download size={18} />
                      <span className="relative z-10">Download Free PDF</span>
                      <span className="shimmer-sweep" />
                    </button>
                  </a>
                  <Link to="/distributor">
                    <button className="group flex items-center gap-2 rounded-full font-body font-semibold transition-all"
                      style={{ padding:"1rem 2rem", border:"1px solid rgba(255,255,255,.12)", color:"rgba(255,255,255,.6)", background:"transparent" }}
                      onMouseEnter={e=>{ const el=e.currentTarget; el.style.borderColor=`${theme.accent}44`; el.style.color=theme.accent; }}
                      onMouseLeave={e=>{ const el=e.currentTarget; el.style.borderColor="rgba(255,255,255,.12)"; el.style.color="rgba(255,255,255,.6)"; }}>
                      Become Distributor <ArrowRight size={14} />
                    </button>
                  </Link>
                </div>

                {/* File meta */}
                <p className="mt-6 font-body text-xs" style={{ color:"rgba(255,255,255,.22)" }}>
                  PDF · ~4 MB · Updated {new Date().toLocaleDateString("en-IN",{ month:"long", year:"numeric" })}
                </p>
              </div>
            </ScrollAnimator>

            {/* RIGHT — Catalog preview card */}
            <ScrollAnimator animation="fadeRight">
              <div className="flex items-center justify-center py-24 lg:py-32 lg:pl-12 lg:border-l" style={{ borderColor:"rgba(255,255,255,.07)" }}>
                <TiltCard>
                  <div className="relative rounded-3xl overflow-hidden"
                    style={{ width:"min(340px,90vw)", aspectRatio:"3/4", background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.08)", boxShadow:"0 40px 80px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.07)", transform:"rotate(-3deg)" }}>
                    <div className="tc-glare" />

                    {/* Inner gradient */}
                    <div className="absolute inset-0" style={{ background:`linear-gradient(135deg,${theme.accent}18 0%,transparent 60%)` }} />

                    {/* Top accent */}
                    <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: theme.gradient }} />

                    {/* Catalog cover content */}
                    <div className="absolute inset-0 flex flex-col p-8">
                      <div className="flex items-center gap-2 mb-auto">
                        <Package size={14} style={{ color: theme.accent }} />
                        <span className="font-body text-xs uppercase tracking-[.2em]" style={{ color: theme.accent }}>Product Catalog</span>
                      </div>

                      <div className="mt-auto">
                        <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color:"rgba(255,255,255,.3)" }}>JAvAJ Group</p>
                        <h3 className="font-heading font-bold text-white mb-1" style={{ fontSize:"clamp(28px,5vw,42px)" }}>{info.name}</h3>
                        <p className="font-body text-sm" style={{ color:"rgba(255,255,255,.4)" }}>{info.tagline}</p>

                        {/* Preview stripes */}
                        <div className="mt-8 space-y-2">
                          {[80,60,75,45].map((w,i)=>(
                            <div key={i} className="h-1.5 rounded-full" style={{ width:`${w}%`, background:`${theme.accent}${i===0?"99":"33"}` }} />
                          ))}
                        </div>

                        {/* Year badge */}
                        <div className="mt-8 inline-flex items-center gap-2 rounded-full px-3 py-1.5"
                          style={{ background:`${theme.accent}16`, border:`1px solid ${theme.accent}2E` }}>
                          <span className="font-body text-xs font-semibold" style={{ color: theme.accent }}>
                            {new Date().getFullYear()} Edition
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Corner watermark */}
                    <div className="pointer-events-none absolute -bottom-4 -right-4 font-heading font-bold opacity-[.07] select-none"
                      style={{ fontSize:100, color: theme.accent, lineHeight:1 }}>
                      {info.name[0]}
                    </div>
                  </div>
                </TiltCard>
              </div>
            </ScrollAnimator>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FINAL CTA STRIP
      ══════════════════════════════════════════════════════ */}
      <ScrollAnimator animation="fadeUp">
        <section className="relative py-32 overflow-hidden text-center" style={{ background: theme.bg }}>
          <div className="pointer-events-none absolute inset-0" style={{ background:`radial-gradient(ellipse 60% 55% at 50% 50%,${theme.accentDim} 0%,transparent 70%)` }} />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background:`linear-gradient(90deg,transparent,${theme.accent}33,transparent)` }} />

          <div className="relative z-10 container mx-auto px-6">
            <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{ color: theme.accent }}>Partner With Us</p>
            <h2 className="font-heading font-bold leading-tight mb-6 text-white" style={{ fontSize:"clamp(38px,6vw,80px)" }}>
              Bring{" "}
              <span style={{ background: theme.gradient, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                {info.name}
              </span>
              {" "}to<br />your market
            </h2>
            <p className="font-body text-lg max-w-lg mx-auto mb-12" style={{ color:"rgba(255,255,255,.4)" }}>
              Join the Javaj distributor network and be the first to deliver
              {" "}{info.name} in your region.
            </p>
            <Link to="/distributor">
              <button className="glow-btn group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2 mx-auto"
                style={{ padding:"1.1rem 2.8rem", background: theme.gradient, color:"#111111", fontSize:"1.05rem" }}>
                <ArrowRight size={18} />
                <span className="relative z-10">Become a Distributor</span>
                <span className="shimmer-sweep" />
              </button>
            </Link>
          </div>
        </section>
      </ScrollAnimator>

    </Layout>
  );
};

export default SubBrandPage;
