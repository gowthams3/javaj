import { Link } from "react-router-dom";
import { ArrowRight, Zap, Globe, Users, Leaf } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import Layout from "@/components/Layout";
import BeverageScene from "@/components/BeverageScene";
import SubBrandCard from "@/components/SubBrandCard";
import ScrollAnimator from "@/components/ScrollAnimator";

/* ─────────────────────────────────────────
   Shared: 3-D Tilt Card
───────────────────────────────────────── */
export const TiltCard = ({
  children,
  className = "",
  style = {},
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const rx = ((y - r.height / 2) / r.height) * -12;
    const ry = ((x - r.width / 2) / r.width) * 12;
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
    el.style.transition = "transform 0.08s linear";
    const glare = el.querySelector<HTMLElement>(".tilt-glare");
    if (glare) {
      glare.style.opacity = "1";
      glare.style.left = `${x}px`;
      glare.style.top = `${y}px`;
    }
  }, []);

  const onLeave = useCallback(() => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(1200px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    el.style.transition = "transform 0.55s cubic-bezier(0.23,1,0.32,1)";
    const glare = el.querySelector<HTMLElement>(".tilt-glare");
    if (glare) glare.style.opacity = "0";
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{ transformStyle: "preserve-3d", willChange: "transform", ...style }}
    >
      {children}
    </div>
  );
};

/* ─────────────────────────────────────────
   Shared: Animated Counter
───────────────────────────────────────── */
const AnimatedCounter = ({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let t0: number;
    const D = 2200;
    const tick = (now: number) => {
      if (!t0) t0 = now;
      const p = Math.min((now - t0) / D, 1);
      const ease = 1 - Math.pow(1 - p, 4);
      setCount(Math.round(ease * value));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ─────────────────────────────────────────
   Shared: Shimmer Button
───────────────────────────────────────── */
const ShimmerBtn = ({
  to,
  children,
  large = false,
}: {
  to: string;
  children: React.ReactNode;
  large?: boolean;
}) => (
  <Link to={to}>
    <button
      className="group relative overflow-hidden rounded-full font-semibold text-white flex items-center gap-2"
      style={{
        padding: large ? "1.1rem 2.5rem" : "0.875rem 2rem",
        fontSize: large ? "1.1rem" : "1rem",
        background: "linear-gradient(135deg,#E63946 0%,#FF6B35 100%)",
        boxShadow: "0 0 0 1px rgba(230,57,70,0.3),0 8px 32px rgba(230,57,70,0.35)",
      }}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {/* shimmer sweep */}
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.22) 50%,transparent 60%)",
          animation: "shimmerSweep 2.8s ease-in-out infinite",
        }}
      />
    </button>
  </Link>
);

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
const Index = () => {
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const fn = (e: MouseEvent) => {
      setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  const orb = (fx: number, fy: number) => ({
    transform: `translate(${(mouse.x - 0.5) * fx}px,${(mouse.y - 0.5) * fy}px)`,
  });

  return (
    <Layout>
      {/* ── Global animation keyframes ── */}
      <style>{`
        @keyframes shimmerSweep{0%{transform:translateX(-120%) skewX(-15deg)}100%{transform:translateX(220%) skewX(-15deg)}}
        @keyframes floatUp{0%,100%{transform:translateY(0) rotate(0deg);opacity:.5}50%{transform:translateY(-18px) rotate(180deg);opacity:.9}}
        @keyframes spinSlow{to{transform:rotate(360deg)}}
        @keyframes pulseGlow{0%,100%{box-shadow:0 0 24px rgba(230,57,70,.45),0 0 64px rgba(230,57,70,.18)}50%{box-shadow:0 0 48px rgba(230,57,70,.8),0 0 120px rgba(230,57,70,.38)}}
        @keyframes lineIn{from{transform:scaleX(0);opacity:0}to{transform:scaleX(1);opacity:1}}
        @keyframes wordReveal{from{opacity:0;transform:translateY(54px) skewY(4deg)}to{opacity:1;transform:translateY(0) skewY(0)}}
        @keyframes fadeSlideRight{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:translateX(0)}}
        @keyframes fadeSlideLeft{from{opacity:0;transform:translateX(-60px)}to{opacity:1;transform:translateX(0)}}
        @keyframes subtlePulse{0%,100%{opacity:.35}50%{opacity:.6}}
        .w1{animation:wordReveal .85s cubic-bezier(.16,1,.3,1) .05s both}
        .w2{animation:wordReveal .85s cubic-bezier(.16,1,.3,1) .2s both}
        .w3{animation:wordReveal .85s cubic-bezier(.16,1,.3,1) .35s both}
        .sub{animation:fadeSlideLeft .9s cubic-bezier(.16,1,.3,1) .48s both}
        .cta{animation:fadeSlideLeft .9s cubic-bezier(.16,1,.3,1) .6s both}
        .vis{animation:fadeSlideRight 1s cubic-bezier(.16,1,.3,1) .25s both}
        .tilt-glare{position:absolute;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.13) 0%,transparent 70%);transform:translate(-50%,-50%);pointer-events:none;opacity:0;transition:opacity .3s;z-index:30}
        .grid-bg{background-image:linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);background-size:56px 56px}
      `}</style>

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: "#050505" }}>

        {/* Noise-grain layer */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[.055]"
          style={{
            backgroundImage:
              `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Grid */}
        <div className="grid-bg pointer-events-none absolute inset-0 z-0" />

        {/* Parallax orbs */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute rounded-full" style={{ width: 900, height: 900, top: "-25%", left: "-18%", background: "radial-gradient(circle,rgba(230,57,70,.13) 0%,transparent 70%)", transition: "transform .12s ease-out", ...orb(22, 14) }} />
          <div className="absolute rounded-full" style={{ width: 700, height: 700, bottom: "-20%", right: "-12%", background: "radial-gradient(circle,rgba(255,107,53,.1) 0%,transparent 70%)", transition: "transform .12s ease-out", ...orb(-18, -11) }} />
          <div className="absolute rounded-full" style={{ width: 400, height: 400, top: "35%", left: "42%", background: "radial-gradient(circle,rgba(230,57,70,.07) 0%,transparent 70%)", transition: "transform .12s ease-out", ...orb(30, 20) }} />
        </div>

        {/* Floating orbs */}
        {[
          { x: "12%", y: "18%", s: 6, d: 0 },
          { x: "22%", y: "60%", s: 4, d: 0.8 },
          { x: "78%", y: "20%", s: 5, d: 1.4 },
          { x: "88%", y: "70%", s: 7, d: 0.4 },
          { x: "50%", y: "85%", s: 4, d: 2 },
          { x: "6%", y: "45%", s: 5, d: 1.1 },
        ].map((p, i) => (
          <div
            key={i}
            className="pointer-events-none absolute rounded-full"
            style={{
              left: p.x, top: p.y,
              width: p.s, height: p.s,
              background: `radial-gradient(circle, rgba(230,57,70,.7), transparent)`,
              animation: `floatUp ${3.5 + i * .5}s ease-in-out infinite`,
              animationDelay: `${p.d}s`,
            }}
          />
        ))}

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-14 grid lg:grid-cols-2 gap-16 items-center min-h-screen py-32">

          {/* ── LEFT: Text ── */}
          <div>
            {/* Pill label */}
            <div className="w1 mb-7 inline-flex items-center gap-2.5 rounded-full border px-4 py-2"
              style={{ borderColor: "rgba(255,255,255,.1)", background: "rgba(255,255,255,.04)", backdropFilter: "blur(12px)" }}>
              <span className="h-2 w-2 rounded-full bg-red-500" style={{ animation: "subtlePulse 2s ease-in-out infinite" }} />
              <span className="font-body text-xs uppercase tracking-[.22em]" style={{ color: "rgba(255,255,255,.55)" }}>
                Premium Beverage Brand
              </span>
            </div>

            {/* Heading */}
            <div className="overflow-hidden mb-1">
              <h1 className="w1 font-heading font-bold leading-[.96] tracking-tight" style={{ fontSize: "clamp(52px,8.5vw,104px)" }}>
                <span style={{ color: "#fff", display: "block" }}>Experience</span>
              </h1>
            </div>
            <div className="overflow-hidden mb-1">
              <h1 className="w2 font-heading font-bold leading-[.96] tracking-tight" style={{ fontSize: "clamp(52px,8.5vw,104px)", background: "linear-gradient(115deg,#E63946 0%,#FF6B35 55%,#FFD166 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", display: "block" }}>
                Next Level
              </h1>
            </div>
            <div className="overflow-hidden mb-8">
              <h1 className="w3 font-heading font-bold leading-[.96] tracking-tight" style={{ fontSize: "clamp(52px,8.5vw,104px)", color: "#fff", display: "block" }}>
                Refreshment
              </h1>
            </div>

            {/* Sub */}
            <p className="sub font-body text-lg leading-relaxed max-w-md mb-10"
              style={{ color: "rgba(255,255,255,.48)" }}>
              Javaj delivers energy, taste, and innovation in every sip — crafted
              for those who demand more from their beverages.
            </p>

            {/* CTAs */}
            <div className="cta flex flex-wrap gap-4">
              <ShimmerBtn to="/products">
                Explore Products <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </ShimmerBtn>
              <Link to="/about">
                <button
                  className="font-semibold rounded-full px-8 py-3.5 flex items-center gap-2 transition-all"
                  style={{
                    border: "1px solid rgba(255,255,255,.13)",
                    color: "rgba(255,255,255,.75)",
                    background: "rgba(255,255,255,.03)",
                    backdropFilter: "blur(10px)",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,.07)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,.22)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,.03)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,.13)"; }}
                >
                  Learn More <ArrowRight size={15} style={{ opacity: .5 }} />
                </button>
              </Link>
            </div>
          </div>

          {/* ── RIGHT: Visual ── */}
          <div className="vis relative flex items-center justify-center">

            {/* Spinning rings */}
            <div className="pointer-events-none absolute rounded-full" style={{ width: 440, height: 440, border: "1px dashed rgba(230,57,70,.18)", animation: "spinSlow 24s linear infinite" }} />
            <div className="pointer-events-none absolute rounded-full" style={{ width: 370, height: 370, border: "1px dashed rgba(255,107,53,.12)", animation: "spinSlow 18s linear infinite reverse" }} />

            {/* Radial glow */}
            <div className="pointer-events-none absolute rounded-full" style={{ width: 380, height: 380, background: "radial-gradient(circle,rgba(230,57,70,.22) 0%,transparent 70%)" }} />

            {/* 3D Glass Card */}
            <TiltCard>
              <div
                className="relative rounded-3xl p-8 overflow-hidden"
                style={{
                  background: "rgba(255,255,255,.04)",
                  backdropFilter: "blur(24px)",
                  border: "1px solid rgba(255,255,255,.1)",
                  boxShadow: "0 0 0 1px rgba(255,255,255,.05),0 40px 80px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.09)",
                  animation: "pulseGlow 3.5s ease-in-out infinite",
                }}
              >
                <div className="tilt-glare" />

                {/* Top gradient accent */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
                  style={{ background: "linear-gradient(90deg,transparent,rgba(230,57,70,.6),rgba(255,107,53,.5),transparent)" }} />

                <BeverageScene />

                {/* Floating chips */}
                <div
                  className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold font-body text-white"
                  style={{ background: "rgba(230,57,70,.28)", backdropFilter: "blur(12px)", border: "1px solid rgba(230,57,70,.35)", transform: "translateZ(30px)" }}
                >
                  🔥 Premium
                </div>
                <div
                  className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium font-body text-white"
                  style={{ background: "rgba(255,255,255,.07)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,.12)", transform: "translateZ(30px)" }}
                >
                  ✨ 100% Natural
                </div>
              </div>
            </TiltCard>

          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <span className="font-body text-[10px] uppercase tracking-[.25em]" style={{ color: "rgba(255,255,255,.25)" }}>Scroll</span>
          <div className="h-12 w-px" style={{ background: "linear-gradient(to bottom,rgba(255,255,255,.3),transparent)", animation: "subtlePulse 2s ease-in-out infinite" }} />
        </div>

      </section>

      {/* ══════════════════════════════════════
          BRANDS — SubBrandCard handles its own layout
      ══════════════════════════════════════ */}
      <ScrollAnimator>
        <SubBrandCard />
      </ScrollAnimator>

      {/* ══════════════════════════════════════
          STATS
      ══════════════════════════════════════ */}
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
                <div
                  key={i}
                  className="group relative rounded-2xl p-7 overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,.025)",
                    border: "1px solid rgba(255,255,255,.06)",
                    transition: "transform .3s ease,background .3s,border-color .3s,box-shadow .3s",
                    cursor: "default",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.transform = "translateY(-6px)";
                    el.style.background = "rgba(230,57,70,.07)";
                    el.style.borderColor = "rgba(230,57,70,.22)";
                    el.style.boxShadow = "0 20px 40px rgba(0,0,0,.4)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.transform = "translateY(0)";
                    el.style.background = "rgba(255,255,255,.025)";
                    el.style.borderColor = "rgba(255,255,255,.06)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <div className="mb-4" style={{ color: "rgba(230,57,70,.7)" }}>{s.icon}</div>
                  <div
                    className="font-heading font-bold mb-1"
                    style={{
                      fontSize: "clamp(36px,4vw,52px)",
                      background: "linear-gradient(135deg,#fff 30%,rgba(255,255,255,.45))",
                      WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                    }}
                  >
                    <AnimatedCounter value={s.val} suffix={s.sfx} />
                  </div>
                  <p className="font-body text-sm" style={{ color: "rgba(255,255,255,.38)" }}>{s.label}</p>
                  <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-20 opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: "radial-gradient(circle at 100% 100%,rgba(230,57,70,.28),transparent 70%)" }} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollAnimator>

      {/* ══════════════════════════════════════
          FEATURE / FUTURE OF BEVERAGES
      ══════════════════════════════════════ */}
      <section className="relative py-32 overflow-hidden" style={{ background: "#050505" }}>

        {/* Giant watermark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none" style={{ opacity: .025 }}>
          <span className="font-heading font-bold leading-none" style={{ fontSize: "28vw", color: "#fff" }}>JW</span>
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-14 grid lg:grid-cols-2 gap-20 items-center">

          {/* Text */}
          <div>
            <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{ color: "rgba(230,57,70,.8)" }}>Innovation First</p>
            <h2
              className="font-heading font-bold leading-[1.02] mb-8"
              style={{ fontSize: "clamp(38px,5.5vw,68px)" }}
            >
              Experience the{" "}
              <span style={{ background: "linear-gradient(115deg,#E63946 0%,#FF6B35 55%,#FFD166 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Future
              </span>{" "}
              of Beverages
            </h2>
            <p className="font-body text-lg leading-relaxed mb-10 max-w-lg" style={{ color: "rgba(255,255,255,.4)" }}>
              From energy drinks to refreshing juices, Javaj delivers unmatched quality,
              taste, and innovation in every bottle.
            </p>
            {/* Divider accent */}
            <div className="mb-10 h-px w-24" style={{ background: "linear-gradient(90deg,rgba(230,57,70,.7),transparent)", animation: "lineIn .8s ease both" }} />
            <ShimmerBtn to="/products">
              Discover More <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </ShimmerBtn>
          </div>

          {/* 3D Visual card */}
          <TiltCard>
            <div
              className="relative h-[460px] rounded-3xl overflow-hidden flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg,rgba(230,57,70,.09) 0%,rgba(255,107,53,.05) 50%,rgba(0,0,0,0) 100%)",
                border: "1px solid rgba(255,255,255,.07)",
                boxShadow: "0 40px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.05)",
              }}
            >
              <div className="tilt-glare" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(230,57,70,.5),transparent)" }} />

              {/* Corner glows */}
              <div className="pointer-events-none absolute top-0 right-0 h-48 w-48" style={{ background: "radial-gradient(circle at 100% 0%,rgba(230,57,70,.18),transparent 70%)" }} />
              <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48" style={{ background: "radial-gradient(circle at 0% 100%,rgba(255,107,53,.13),transparent 70%)" }} />

              <div className="relative z-10 text-center p-8">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full text-4xl"
                  style={{ background: "rgba(230,57,70,.14)", border: "1px solid rgba(230,57,70,.28)" }}>
                  🥤
                </div>
                <p className="font-body text-sm uppercase tracking-widest" style={{ color: "rgba(255,255,255,.18)" }}>3D Product Showcase</p>
              </div>
            </div>
          </TiltCard>

        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA — BECOME A DISTRIBUTOR
      ══════════════════════════════════════ */}
      <ScrollAnimator animation="fadeUp">
        <section className="relative py-36 overflow-hidden" style={{ background: "#050505" }}>

          {/* Radial red center glow */}
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%,rgba(230,57,70,.12) 0%,transparent 70%)" }} />

          {/* Horizontal scan lines */}
          {[15, 30, 50, 70, 85].map((pct) => (
            <div key={pct} className="pointer-events-none absolute inset-x-0 h-px" style={{ top: `${pct}%`, background: "linear-gradient(90deg,transparent,rgba(255,255,255,.04),transparent)" }} />
          ))}

          <div className="relative z-10 container mx-auto px-6 text-center">
            <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{ color: "rgba(230,57,70,.8)" }}>Partnership</p>

            <h2
              className="font-heading font-bold leading-tight mb-6"
              style={{ fontSize: "clamp(40px,6.5vw,84px)" }}
            >
              Become a{" "}
              <span style={{ background: "linear-gradient(115deg,#E63946 0%,#FF6B35 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Distributor
              </span>
            </h2>

            <p className="font-body text-lg leading-relaxed max-w-xl mx-auto mb-12" style={{ color: "rgba(255,255,255,.4)" }}>
              Join our growing network and bring premium beverages to your region.
            </p>

            <div className="text-center">
              <ShimmerBtn to="/distributor" large>
                Get Started <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </ShimmerBtn>
            </div>

            {/* Trust badges */}
            <div className="mt-16 flex flex-wrap justify-center gap-3">
              {["Premium Quality", "Global Reach", "Innovation First", "100% Natural"].map((b) => (
                <span
                  key={b}
                  className="font-body rounded-full px-4 py-2 text-xs tracking-wider"
                  style={{ border: "1px solid rgba(255,255,255,.07)", background: "rgba(255,255,255,.025)", color: "rgba(255,255,255,.3)" }}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

        </section>
      </ScrollAnimator>

    </Layout>
  );
};

export default Index;
