import { Link } from "react-router-dom";
import { ArrowRight, Zap, Globe, Users, Leaf } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import Layout from "@/components/Layout";
import SubBrandCard from "@/components/SubBrandCard";
import ScrollAnimator from "@/components/ScrollAnimator";

/* ── Import your brand ambassador image ──────────────────────
   Copy your BMP/PNG/JPG into src/assets/ and update the path:
   e.g.  import ambassadorImg from "@/assets/ambassador.png";   */
import ambassadorImg from "@/assets/ambassador.png"; // ← update to your file

/* ─── Tilt Card ─────────────────────────────────────────────── */
export const TiltCard = ({
  children, className = "", style = {},
}: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top - r.height / 2) / r.height) * -11;
    const ry = ((e.clientX - r.left - r.width / 2) / r.width) * 11;
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
    el.style.transition = "transform 0.08s linear";
    const g = el.querySelector<HTMLElement>(".tilt-glare");
    if (g) { g.style.opacity = "1"; g.style.left = `${e.clientX - r.left}px`; g.style.top = `${e.clientY - r.top}px`; }
  }, []);
  const onLeave = useCallback(() => {
    const el = ref.current; if (!el) return;
    el.style.transform = "perspective(1200px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    el.style.transition = "transform 0.55s cubic-bezier(0.23,1,0.32,1)";
    const g = el.querySelector<HTMLElement>(".tilt-glare"); if (g) g.style.opacity = "0";
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={className}
      style={{ transformStyle: "preserve-3d", willChange: "transform", ...style }}>
      {children}
    </div>
  );
};

/* ─── Animated Counter ──────────────────────────────────────── */
const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0); const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started) setStarted(true); }, { threshold: .5 });
    if (ref.current) ob.observe(ref.current); return () => ob.disconnect();
  }, [started]);
  useEffect(() => {
    if (!started) return; let t0: number; const D = 2200;
    const tick = (now: number) => {
      if (!t0) t0 = now; const p = Math.min((now - t0) / D, 1); const ease = 1 - Math.pow(1 - p, 4);
      setCount(Math.round(ease * value)); if (p < 1) requestAnimationFrame(tick);
    }; requestAnimationFrame(tick);
  }, [started, value]);
  return <span ref={ref}>{count}{suffix}</span>;
};

/* ─── Shimmer Button ────────────────────────────────────────── */
const ShimmerBtn = ({ to, children, large = false }: { to: string; children: React.ReactNode; large?: boolean }) => (
  <Link to={to}>
    <button className="group relative overflow-hidden rounded-full font-body font-semibold text-white flex items-center gap-2"
      style={{ padding: large ? "1.1rem 2.5rem" : "0.9rem 2rem", fontSize: large ? "1.1rem" : "1rem", background: "linear-gradient(135deg,#E63946 0%,#FF6B35 100%)", boxShadow: "0 0 0 1px rgba(230,57,70,.3),0 8px 32px rgba(230,57,70,.35)" }}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span className="pointer-events-none absolute inset-0"
        style={{ background: "linear-gradient(105deg,transparent 40%,rgba(255,255,255,.22) 50%,transparent 60%)", animation: "shimmerSweep 2.8s ease-in-out infinite" }} />
    </button>
  </Link>
);

/* ─── Page ──────────────────────────────────────────────────── */
const Index = () => {
  const [mouse, setMouse] = useState({ x: .5, y: .5 });
  useEffect(() => {
    const fn = (e: MouseEvent) => setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, []);
  const orb = (fx: number, fy: number) => ({
    transform: `translate(${(mouse.x - .5) * fx}px,${(mouse.y - .5) * fy}px)`,
    transition: "transform .12s ease-out",
  });

  return (
    <Layout>
      <style>{`
        @keyframes shimmerSweep{0%{transform:translateX(-120%) skewX(-15deg)}100%{transform:translateX(220%) skewX(-15deg)}}
        @keyframes floatUp{0%,100%{transform:translateY(0) rotate(0deg);opacity:.5}50%{transform:translateY(-18px) rotate(180deg);opacity:.9}}
        @keyframes spinSlow{to{transform:rotate(360deg)}}
        @keyframes wordReveal{from{opacity:0;transform:translateY(54px) skewY(4deg)}to{opacity:1;transform:translateY(0) skewY(0)}}
        @keyframes fadeSlideLeft{from{opacity:0;transform:translateX(-50px)}to{opacity:1;transform:translateX(0)}}
        @keyframes fadeSlideRight{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:translateX(0)}}
        @keyframes subtlePulse{0%,100%{opacity:.35}50%{opacity:.65}}
        @keyframes ambFloat{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-14px) scale(1.007)}}
        @keyframes glowBreath{0%,100%{opacity:.35}50%{opacity:.75}}
        @keyframes badgePop{from{opacity:0;transform:translateY(10px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes lineIn{from{transform:scaleX(0);transform-origin:left}to{transform:scaleX(1)}}

        .w1{animation:wordReveal .88s cubic-bezier(.16,1,.3,1) .05s both}
        .w2{animation:wordReveal .88s cubic-bezier(.16,1,.3,1) .2s  both}
        .w3{animation:wordReveal .88s cubic-bezier(.16,1,.3,1) .35s both}
        .sub{animation:fadeSlideLeft .9s cubic-bezier(.16,1,.3,1) .48s both}
        .cta{animation:fadeSlideLeft .9s cubic-bezier(.16,1,.3,1) .62s both}
        .amb{animation:fadeSlideRight 1.05s cubic-bezier(.16,1,.3,1) .15s both}
        .b1{animation:badgePop .7s cubic-bezier(.16,1,.3,1) .95s  both}
        .b2{animation:badgePop .7s cubic-bezier(.16,1,.3,1) 1.15s both}
        .b3{animation:badgePop .7s cubic-bezier(.16,1,.3,1) 1.35s both}

        .amb-float{animation:ambFloat 5.5s ease-in-out infinite}
        .spin1{animation:spinSlow 28s linear infinite}
        .spin2{animation:spinSlow 20s linear infinite reverse}
        .glow-breath{animation:glowBreath 3s ease-in-out infinite}
        .tilt-glare{position:absolute;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.13) 0%,transparent 70%);transform:translate(-50%,-50%);pointer-events:none;opacity:0;transition:opacity .3s;z-index:30}
        .grid-bg{background-image:linear-gradient(rgba(255,255,255,.038) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.038) 1px,transparent 1px);background-size:56px 56px}
        .noise-bg{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")}
        .diag{clip-path:polygon(0 0,100% 0,100% 94%,0 100%)}
      `}</style>

      {/* ══════════════════════════════════════════════════════
          HERO — Brand Ambassador Edition
      ══════════════════════════════════════════════════════ */}
      <section className="diag relative min-h-screen overflow-hidden" style={{ background: "#050505" }}>

        {/* Grain + grid */}
        <div className="noise-bg pointer-events-none absolute inset-0 opacity-[.05]" />
        <div className="grid-bg  pointer-events-none absolute inset-0" />

        {/* Parallax orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute rounded-full" style={{ width: 1000, height: 1000, top: "-30%", left: "-22%", background: "radial-gradient(circle,rgba(230,57,70,.11) 0%,transparent 68%)", ...orb(22, 14) }} />
          <div className="absolute rounded-full" style={{ width: 600, height: 600, bottom: "-22%", right: "-10%", background: "radial-gradient(circle,rgba(255,107,53,.09) 0%,transparent 68%)", ...orb(-15, -9) }} />
          {/* Center-right halo behind ambassador */}
          <div className="absolute rounded-full" style={{ width: 700, height: 900, top: "0%", right: "5%", background: "radial-gradient(ellipse,rgba(230,57,70,.13) 0%,transparent 65%)", ...orb(10, 6) }} />
        </div>

        {/* Micro floating dots */}
        {[{ x: "8%", y: "22%", s: 5, d: 0 }, { x: "18%", y: "68%", s: 4, d: .9 }, { x: "88%", y: "18%", s: 6, d: 1.5 }, { x: "92%", y: "72%", s: 4, d: .3 }, { x: "46%", y: "88%", s: 5, d: 2.1 }, { x: "4%", y: "48%", s: 4, d: 1.2 }].map((p, i) => (
          <div key={i} className="pointer-events-none absolute rounded-full"
            style={{ left: p.x, top: p.y, width: p.s, height: p.s, background: "radial-gradient(circle,rgba(230,57,70,.7),transparent)", animation: `floatUp ${3.5 + i * .5}s ease-in-out infinite`, animationDelay: `${p.d}s` }} />
        ))}

        {/* Two-column grid — left text, right ambassador */}
        <div className="relative z-10 container mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-2 items-end min-h-screen">

          {/* ── LEFT: Copy ── */}
          <div className="flex flex-col justify-center py-36 lg:py-0 lg:h-screen">

            {/* Pill badge */}
            <div className="w1 mb-8 inline-flex items-center gap-2.5 rounded-full border px-4 py-2 w-fit"
              style={{ borderColor: "rgba(255,255,255,.1)", background: "rgba(255,255,255,.04)", backdropFilter: "blur(12px)" }}>
              <span className="h-2 w-2 rounded-full bg-red-500 flex-shrink-0" style={{ animation: "subtlePulse 2s ease-in-out infinite" }} />
              <span className="font-body text-xs uppercase tracking-[.22em]" style={{ color: "rgba(255,255,255,.55)" }}>Premium Beverage Brand</span>
            </div>

            {/* Heading — three staggered lines */}
            <div className="overflow-hidden"><h1 className="w1 font-heading font-bold tracking-tight text-white" style={{ fontSize: "clamp(50px,7.8vw,106px)", lineHeight: .92 }}>Experience</h1></div>
            <div className="overflow-hidden"><h1 className="w2 font-heading font-bold tracking-tight" style={{ fontSize: "clamp(50px,7.8vw,106px)", lineHeight: .92, background: "linear-gradient(115deg,#E63946 0%,#FF6B35 55%,#FFD166 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Next Level</h1></div>
            <div className="overflow-hidden mb-8"><h1 className="w3 font-heading font-bold tracking-tight text-white" style={{ fontSize: "clamp(50px,7.8vw,106px)", lineHeight: .92 }}>Refreshment</h1></div>

            {/* Gradient rule */}
            <div className="sub mb-7 h-[2px] w-20 rounded-full" style={{ background: "linear-gradient(90deg,#E63946,#FF6B35,transparent)", animation: "lineIn .9s cubic-bezier(.16,1,.3,1) .5s both" }} />

            {/* Description */}
            <p className="sub font-body text-lg leading-relaxed max-w-md mb-10" style={{ color: "rgba(255,255,255,.46)" }}>
              Javaj delivers energy, taste, and innovation in every sip — crafted for those who demand more from their beverages.
            </p>

            {/* CTA buttons */}
            <div className="cta flex flex-wrap gap-4">
              <ShimmerBtn to="/products">
                Explore Products <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </ShimmerBtn>
              <Link to="/about">
                <button className="font-body font-semibold rounded-full px-7 py-3.5 flex items-center gap-2 transition-all"
                  style={{ border: "1px solid rgba(255,255,255,.13)", color: "rgba(255,255,255,.72)", background: "rgba(255,255,255,.03)", backdropFilter: "blur(10px)" }}
                  onMouseEnter={e => { const el = e.currentTarget; el.style.background = "rgba(255,255,255,.07)"; el.style.borderColor = "rgba(255,255,255,.22)"; }}
                  onMouseLeave={e => { const el = e.currentTarget; el.style.background = "rgba(255,255,255,.03)"; el.style.borderColor = "rgba(255,255,255,.13)"; }}>
                  Learn More <ArrowRight size={15} style={{ opacity: .5 }} />
                </button>
              </Link>
            </div>

            {/* Ambassador credit */}
            <div className="cta mt-14 hidden lg:flex items-center gap-3">
              <div className="h-px w-8" style={{ background: "rgba(255,255,255,.18)" }} />
              <span className="font-body text-[10px] uppercase tracking-[.24em]" style={{ color: "rgba(255,255,255,.2)" }}>Javaj Brand Ambassador</span>
            </div>
          </div>

          {/* ── RIGHT: Ambassador image ── */}
          <div className="amb hidden lg:flex relative self-end items-end justify-center" style={{ height: "100vh" }}>

            {/* Glow rings behind figure */}
            <div className="spin1 glow-breath pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
              style={{ width: 500, height: 500, border: "1px dashed rgba(230,57,70,.16)" }} />
            <div className="spin2 glow-breath pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
              style={{ width: 390, height: 390, border: "1px dashed rgba(255,107,53,.1)" }} />

            {/* Floor glow ellipse */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2"
              style={{ width: 500, height: 260, background: "radial-gradient(ellipse at bottom,rgba(230,57,70,.3) 0%,transparent 70%)", filter: "blur(24px)" }} />

            {/* Left-edge fade — blends ambassador into text column */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-32"
              style={{ background: "linear-gradient(to right,#050505 0%,transparent 100%)" }} />

            {/* Ambassador image — bottom-anchored, full height */}
            <div className="amb-float relative z-10 w-full h-full flex items-end justify-center">
              <img
                src={ambassadorImg}
                alt="Javaj Brand Ambassador"
                className="object-contain object-bottom select-none"
                style={{
                  height: "94%",
                  width: "auto",
                  maxWidth: "100%",
                  filter: "drop-shadow(0 0 70px rgba(230,57,70,.32)) drop-shadow(0 24px 80px rgba(0,0,0,.95))",
                }}
                draggable={false}
              />
            </div>

            {/* Floating info badges */}
            <div className="b1 absolute top-[26%] left-6 rounded-2xl px-4 py-3 z-20"
              style={{ background: "rgba(10,10,10,.7)", backdropFilter: "blur(18px)", border: "1px solid rgba(230,57,70,.3)" }}>
              <p className="font-body text-[10px] uppercase tracking-wider mb-1" style={{ color: "rgba(255,255,255,.38)" }}>Energy Level</p>
              <p className="font-heading font-bold text-xl" style={{ color: "#E63946" }}>MAXIMUM</p>
            </div>

            <div className="b2 absolute top-[44%] right-6 rounded-2xl px-4 py-3 z-20"
              style={{ background: "rgba(10,10,10,.7)", backdropFilter: "blur(18px)", border: "1px solid rgba(255,255,255,.12)" }}>
              <p className="font-body text-[10px] uppercase tracking-wider mb-1" style={{ color: "rgba(255,255,255,.38)" }}>Formula</p>
              <p className="font-body font-semibold text-sm text-white">Zero Sugar · Natural</p>
            </div>

            <div className="b3 absolute bottom-[20%] right-8 rounded-full px-4 py-2 z-20 font-body text-xs font-bold text-white"
              style={{ background: "rgba(230,57,70,.3)", backdropFilter: "blur(12px)", border: "1px solid rgba(230,57,70,.45)", animation: "subtlePulse 3s ease-in-out infinite" }}>
              🔥 Premium
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
          <span className="font-body text-[10px] uppercase tracking-[.25em]" style={{ color: "rgba(255,255,255,.22)" }}>Scroll</span>
          <div className="h-12 w-px" style={{ background: "linear-gradient(to bottom,rgba(255,255,255,.28),transparent)", animation: "subtlePulse 2s ease-in-out infinite" }} />
        </div>

        {/* Bottom gradient bleed into next section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 z-10"
          style={{ background: "linear-gradient(to bottom,transparent,#050505)" }} />
      </section>

      {/* ══════════════════════════════════════════════════════
          BRANDS
      ══════════════════════════════════════════════════════ */}
      <ScrollAnimator>
        <SubBrandCard />
      </ScrollAnimator>

      {/* ══════════════════════════════════════════════════════
          STATS
      ══════════════════════════════════════════════════════ */}
      <ScrollAnimator animation="scaleIn">
        <section className="relative py-24 overflow-hidden" style={{ background: "#050505" }}>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent)" }} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent)" }} />
          <div className="container mx-auto px-6 lg:px-14">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              {[
                { val: 3, sfx: "+", label: "Premium Brands", icon: <Zap size={18} /> },
                { val: 50, sfx: "+", label: "Countries", icon: <Globe size={18} /> },
                { val: 10, sfx: "M+", label: "Customers", icon: <Users size={18} /> },
                { val: 100, sfx: "%", label: "Natural", icon: <Leaf size={18} /> },
              ].map((s, i) => (
                <div key={i} className="group relative rounded-2xl p-7 overflow-hidden cursor-default"
                  style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.06)", transition: "all .3s ease" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(-6px)"; el.style.background = "rgba(230,57,70,.07)"; el.style.borderColor = "rgba(230,57,70,.22)"; el.style.boxShadow = "0 20px 40px rgba(0,0,0,.4)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform = "translateY(0)"; el.style.background = "rgba(255,255,255,.025)"; el.style.borderColor = "rgba(255,255,255,.06)"; el.style.boxShadow = "none"; }}>
                  <div className="mb-4" style={{ color: "rgba(230,57,70,.7)" }}>{s.icon}</div>
                  <div className="font-heading font-bold mb-1" style={{ fontSize: "clamp(36px,4vw,52px)", background: "linear-gradient(135deg,#fff 30%,rgba(255,255,255,.45))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                    <AnimatedCounter value={s.val} suffix={s.sfx} />
                  </div>
                  <p className="font-body text-sm" style={{ color: "rgba(255,255,255,.38)" }}>{s.label}</p>
                  <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-20 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: "radial-gradient(circle at 100% 100%,rgba(230,57,70,.28),transparent 70%)" }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* ══════════════════════════════════════════════════════
          FUTURE OF BEVERAGES
      ══════════════════════════════════════════════════════ */}
      <section className="relative py-32 overflow-hidden" style={{ background: "#050505" }}>
        <div className="relative z-10 container mx-auto px-6 lg:px-14 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{ color: "rgba(230,57,70,.8)" }}>Innovation First</p>
            <h2 className="font-heading font-bold leading-[1.02] mb-8" style={{ fontSize: "clamp(38px,5.5vw,68px)" }}>
              Experience the{" "}
              <span style={{ background: "linear-gradient(115deg,#E63946 0%,#FF6B35 55%,#FFD166 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Future</span>
              {" "}of Beverages
            </h2>
            <p className="font-body text-lg leading-relaxed mb-10 max-w-lg" style={{ color: "rgba(255,255,255,.4)" }}>
              From energy drinks to refreshing juices, Javaj delivers unmatched quality, taste, and innovation in every bottle.
            </p>
            <div className="mb-10 h-px w-24" style={{ background: "linear-gradient(90deg,rgba(230,57,70,.7),transparent)" }} />
            <ShimmerBtn to="/products">
              Discover More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </ShimmerBtn>
          </div>
          <TiltCard>
            <div className="relative h-[460px] rounded-3xl overflow-hidden flex items-center justify-center"
              style={{ background: "linear-gradient(135deg,rgba(230,57,70,.09) 0%,rgba(255,107,53,.05) 50%,transparent 100%)", border: "1px solid rgba(255,255,255,.07)", boxShadow: "0 40px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.05)" }}>
              <div className="tilt-glare" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(230,57,70,.5),transparent)" }} />
              <div className="pointer-events-none absolute top-0 right-0 h-48 w-48" style={{ background: "radial-gradient(circle at 100% 0%,rgba(230,57,70,.18),transparent 70%)" }} />
              <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48" style={{ background: "radial-gradient(circle at 0% 100%,rgba(255,107,53,.13),transparent 70%)" }} />
              <div className="relative z-10 text-center p-8">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full text-4xl"
                  style={{ background: "rgba(230,57,70,.14)", border: "1px solid rgba(230,57,70,.28)" }}>🥤</div>
                <p className="font-body text-sm uppercase tracking-widest" style={{ color: "rgba(255,255,255,.18)" }}>3D Product Showcase</p>
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          DISTRIBUTOR CTA
      ══════════════════════════════════════════════════════ */}
      <ScrollAnimator animation="fadeUp">
        <section className="relative py-36 overflow-hidden" style={{ background: "#050505" }}>
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%,rgba(230,57,70,.12) 0%,transparent 70%)" }} />
          {[15, 30, 50, 70, 85].map(p => (
            <div key={p} className="pointer-events-none absolute inset-x-0 h-px"
              style={{ top: `${p}%`, background: "linear-gradient(90deg,transparent,rgba(255,255,255,.04),transparent)" }} />
          ))}
          <div className="relative z-10 container mx-auto px-6 text-center">
            <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{ color: "rgba(230,57,70,.8)" }}>Partnership</p>
            <h2 className="font-heading font-bold leading-tight mb-6" style={{ fontSize: "clamp(40px,6.5vw,84px)" }}>
              Become a{" "}
              <span style={{ background: "linear-gradient(115deg,#E63946 0%,#FF6B35 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Distributor</span>
            </h2>
            <p className="font-body text-lg leading-relaxed max-w-xl mx-auto mb-12" style={{ color: "rgba(255,255,255,.4)" }}>
              Join our growing network and bring premium beverages to your region.
            </p>
            <div className="flex justify-center">
              <ShimmerBtn to="/distributor" large>
                Get Started{" "}
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </ShimmerBtn>
            </div>
            <div className="mt-16 flex flex-wrap justify-center gap-3">
              {["Premium Quality", "Global Reach", "Innovation First", "100% Natural"].map(b => (
                <span key={b} className="font-body rounded-full px-4 py-2 text-xs tracking-wider"
                  style={{ border: "1px solid rgba(255,255,255,.07)", background: "rgba(255,255,255,.025)", color: "rgba(255,255,255,.3)" }}>{b}</span>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

    </Layout>
  );
};

export default Index;
