import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, Globe, Leaf, Shield, Zap, Heart,
  TrendingUp, Users, Award, MapPin,
} from "lucide-react";
import Layout from "@/components/Layout";
import ScrollAnimator from "@/components/ScrollAnimator";

/* ─── palette ─── */
const A = "#E63946";
const AG = "linear-gradient(135deg,#E63946 0%,#FF6B35 100%)";

/* ══════════════════════════════════════════════════════
   3-D TILT CARD
══════════════════════════════════════════════════════ */
const TiltCard = ({ children, className = "", style = {} }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover:none)").matches) return;
    const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top - r.height / 2) / r.height) * -8;
    const ry = ((e.clientX - r.left - r.width / 2) / r.width) * 8;
    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
    el.style.transition = "transform .07s linear";
    const g = el.querySelector<HTMLElement>(".tc-g");
    if (g) { g.style.opacity = "1"; g.style.left = `${e.clientX - r.left}px`; g.style.top = `${e.clientY - r.top}px`; }
  }, []);
  const onLeave = useCallback(() => {
    const el = ref.current; if (!el) return;
    el.style.transform = "perspective(1100px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    el.style.transition = "transform .55s cubic-bezier(.23,1,.32,1)";
    const g = el.querySelector<HTMLElement>(".tc-g"); if (g) g.style.opacity = "0";
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      className={className} style={{ transformStyle: "preserve-3d", willChange: "transform", ...style }}>
      {children}
    </div>
  );
};

/* ══════════════════════════════════════════════════════
   ANIMATED COUNTER
══════════════════════════════════════════════════════ */
const Counter = ({ end, suffix = "" }: { end: number; suffix?: string }) => {
  const [v, setV] = useState(0); const [go, setGo] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting && !go) setGo(true); }, { threshold: .5 });
    if (ref.current) ob.observe(ref.current); return () => ob.disconnect();
  }, [go]);
  useEffect(() => {
    if (!go) return; let t0: number; const D = 2000;
    const tick = (now: number) => {
      if (!t0) t0 = now;
      const p = Math.min((now - t0) / D, 1); const ease = 1 - Math.pow(1 - p, 4);
      setV(Math.round(ease * end)); if (p < 1) requestAnimationFrame(tick);
    }; requestAnimationFrame(tick);
  }, [go, end]);
  return <span ref={ref}>{v}{suffix}</span>;
};

/* ══════════════════════════════════════════════════════
   MARQUEE
══════════════════════════════════════════════════════ */
const Marquee = () => {
  const items = ["Premium Quality", "Customer First", "Sustainability", "Innovation", "Reliability", "Transparency", "Availability", "Excellence"];
  const rep = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden select-none" style={{ background: "rgba(255,255,255,.025)", borderTop: "1px solid rgba(255,255,255,.06)", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
      <div style={{ display: "flex", animation: "mqScroll 28s linear infinite", width: "max-content" }}>
        {rep.map((t, i) => (
          <span key={i} className="flex items-center gap-4 px-8 py-4 font-body text-sm font-semibold uppercase tracking-[.18em] whitespace-nowrap"
            style={{ color: i % 2 === 0 ? "rgba(255,255,255,.38)" : A }}>
            {t}
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: A, opacity: .5, flexShrink: 0 }} />
          </span>
        ))}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════
   DATA
══════════════════════════════════════════════════════ */
const VALUES = [
  { icon: <Award size={20} />, title: "Quality", desc: "Delivering excellence in every product we create — no shortcuts, ever." },
  { icon: <Heart size={20} />, title: "Customer Centricity", desc: "Putting customers at the heart of every decision we make." },
  { icon: <Leaf size={20} />, title: "Sustainability", desc: "Building responsibly for a better, greener future." },
  { icon: <Shield size={20} />, title: "Reliability", desc: "Consistency you can trust every single time." },
  { icon: <Globe size={20} />, title: "Transparency", desc: "Honest practices and open communication at every level." },
  { icon: <MapPin size={20} />, title: "Availability", desc: "Ensuring our products are always within reach — everywhere." },
];

const OVERVIEW = [
  { val: 3, sfx: "+", label: "Premium Brands", icon: <Zap size={18} /> },
  { val: 50, sfx: "+", label: "Countries Reached", icon: <Globe size={18} /> },
  { val: 10, sfx: "M+", label: "Happy Customers", icon: <Users size={18} /> },
  { val: 8, sfx: "+", label: "Years of Trust", icon: <TrendingUp size={18} /> },
];

/* ══════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════ */
const About = () => {
  const [mouse, setMouse] = useState({ x: .5, y: .5 });
  useEffect(() => {
    const fn = (e: MouseEvent) => setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, []);
  const orb = (fx: number, fy: number) => ({
    transform: `translate(${(mouse.x - .5) * fx}px,${(mouse.y - .5) * fy}px)`,
    transition: "transform .15s ease-out",
  });

  return (
    <Layout>

      <style>{`
        @keyframes mqScroll      { 0%{transform:translateX(0)} 100%{transform:translateX(-33.333%)} }
        @keyframes heroReveal    { from{opacity:0;transform:translateY(52px) skewY(3deg)} to{opacity:1;transform:translateY(0) skewY(0)} }
        @keyframes fadeLeft      { from{opacity:0;transform:translateX(-55px)} to{opacity:1;transform:translateX(0)} }
        @keyframes fadeRight     { from{opacity:0;transform:translateX(55px)} to{opacity:1;transform:translateX(0)} }
        @keyframes fadeUp        { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulseRed      { 0%,100%{opacity:.4} 50%{opacity:.8} }
        @keyframes lineExpand    { from{transform:scaleX(0);transform-origin:left} to{transform:scaleX(1)} }
        @keyframes shimmerSweep  { 0%{transform:translateX(-130%) skewX(-12deg)} 100%{transform:translateX(230%) skewX(-12deg)} }
        @keyframes floatSlow     { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes spinSlow      { to{transform:rotate(360deg)} }
        @keyframes subtlePulse   { 0%,100%{opacity:.3} 50%{opacity:.6} }

        .hr1{animation:heroReveal .95s cubic-bezier(.16,1,.3,1) .05s both}
        .hr2{animation:heroReveal .95s cubic-bezier(.16,1,.3,1) .2s  both}
        .hr3{animation:heroReveal .95s cubic-bezier(.16,1,.3,1) .35s both}
        .hr4{animation:fadeLeft   .9s  cubic-bezier(.16,1,.3,1) .48s both}
        .hr5{animation:fadeLeft   .9s  cubic-bezier(.16,1,.3,1) .6s  both}

        .tc-g{position:absolute;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.1) 0%,transparent 70%);transform:translate(-50%,-50%);pointer-events:none;opacity:0;transition:opacity .3s;z-index:30}
        .shimmer-btn{position:absolute;inset:0;overflow:hidden;pointer-events:none}
        .shimmer-btn::after{content:'';position:absolute;top:0;left:0;width:55px;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent);animation:shimmerSweep 3s ease-in-out infinite}
        .grid-dots{background-image:radial-gradient(circle,rgba(255,255,255,.055) 1px,transparent 1px);background-size:30px 30px}
        .diag-hero{clip-path:polygon(0 0,100% 0,100% 90%,0 100%)}
        .diag-inv{clip-path:polygon(0 3%,100% 0,100% 100%,0 100%)}
        .float-card{animation:floatSlow 6s ease-in-out infinite}
        .spin-ring{animation:spinSlow 30s linear infinite}
      `}</style>

      {/* ════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════ */}
      <section className="diag-hero relative overflow-hidden pb-36" style={{ background: "#0A0A0A", minHeight: "100vh" }}>

        {/* Grain */}
        <div className="pointer-events-none absolute inset-0 opacity-[.045]"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
        <div className="grid-dots pointer-events-none absolute inset-0" />

        {/* Parallax orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute rounded-full" style={{ width: 900, height: 900, top: "-30%", left: "-20%", background: "radial-gradient(circle,rgba(230,57,70,.1) 0%,transparent 68%)", ...orb(20, 13) }} />
          <div className="absolute rounded-full" style={{ width: 700, height: 700, bottom: "-25%", right: "-15%", background: "radial-gradient(circle,rgba(255,107,53,.08) 0%,transparent 68%)", ...orb(-16, -10) }} />
        </div>

        {/* Decorative ring */}
        <div className="spin-ring pointer-events-none absolute rounded-full" style={{ width: 600, height: 600, top: "50%", left: "60%", transform: "translate(-50%,-50%)", border: "1px dashed rgba(230,57,70,.1)" }} />

        {/* Hero body */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center"
          style={{ minHeight: "100vh", padding: "8rem 1.5rem 4rem" }}>

          {/* Pill badge */}
          <div className="hr1 mb-8 inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 border font-body text-xs uppercase tracking-[.22em]"
            style={{ borderColor: "rgba(230,57,70,.3)", background: "rgba(230,57,70,.07)", color: A }}>
            <span className="h-2 w-2 rounded-full flex-shrink-0" style={{ background: A, animation: "pulseRed 2s ease-in-out infinite" }} />
            Premium Beverage Brand
          </div>

          {/* Heading lines — massive editorial */}
          <div className="overflow-hidden mb-10">
            <h1
              className="font-heading font-bold tracking-tight text-white"
              style={{ fontSize: "clamp(52px,9vw,120px)", lineHeight: 0.92 }}
            >
              Quality you{" "}
              <span
                style={{
                  background: AG,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                trust
              </span>
            </h1>
          </div>

          {/* Sub-label */}
          <p className="hr4 font-body text-lg lg:text-xl leading-relaxed max-w-2xl mb-4"
            style={{ color: "rgba(255,255,255,.45)" }}>
            A brand redefining beverages through innovation, precision, and premium quality —
            delivering experiences that energize, refresh, and elevate everyday living.
          </p>

          {/* About Javaj sub-line */}
          <p className="hr5 font-body text-sm uppercase tracking-[.22em] mb-12" style={{ color: "rgba(255,255,255,.22)" }}>
            About Javaj
          </p>

          {/* CTAs */}
          <div className="hr5 flex flex-col sm:flex-row items-center gap-4">
            <Link to="/products">
              <button className="group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2"
                style={{ padding: ".95rem 2.2rem", background: AG, color: "#fff", boxShadow: `0 0 0 1px rgba(230,57,70,.4),0 8px 32px rgba(230,57,70,.35)` }}>
                <span className="relative z-10 flex items-center gap-2">
                  Explore Products <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
                <span className="shimmer-btn" />
              </button>
            </Link>
            <button className="font-body font-semibold rounded-full flex items-center gap-2 transition-all"
              style={{ padding: ".95rem 2.2rem", border: "1px solid rgba(255,255,255,.12)", color: "rgba(255,255,255,.65)", background: "rgba(255,255,255,.03)" }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = `rgba(230,57,70,.35)`; el.style.color = A; }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,.12)"; el.style.color = "rgba(255,255,255,.65)"; }}>
              Learn More
            </button>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="font-body text-[10px] uppercase tracking-[.25em]" style={{ color: "rgba(255,255,255,.2)" }}>Scroll</span>
            <div className="h-12 w-px" style={{ background: "linear-gradient(to bottom,rgba(255,255,255,.25),transparent)", animation: "subtlePulse 2s ease-in-out infinite" }} />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ background: "#0A0A0A" }}><Marquee /></div>

      {/* ════════════════════════════════════════════════
          OVERVIEW — NEW SECTION
      ════════════════════════════════════════════════ */}
      <section className="relative py-28 overflow-hidden" style={{ background: "#0A0A0A" }}>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(230,57,70,.35),transparent)" }} />

        <div className="relative z-10 container mx-auto px-6 lg:px-14">

          {/* Header */}
          <ScrollAnimator>
            <div className="mb-20 lg:flex lg:items-end lg:justify-between gap-12">
              <div>
                <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{ color: A }}>At a Glance</p>
                <h2 className="font-heading font-bold leading-[1.0]" style={{ fontSize: "clamp(38px,5.5vw,72px)" }}>
                  <span className="text-white">Javaj, </span>
                  <span style={{ background: AG, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>by the numbers.</span>
                </h2>
              </div>
              <div className="mt-6 lg:mt-0 flex-shrink-0">
                <p className="font-body text-base leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,.38)" }}>
                  Eight years of building trust, one sip at a time.
                </p>
              </div>
            </div>
          </ScrollAnimator>

          {/* Stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-24">
            {OVERVIEW.map((s, i) => (
              <ScrollAnimator key={i} delay={i * .1}>
                <TiltCard>
                  <div className="group relative rounded-2xl p-7 overflow-hidden cursor-default"
                    style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.06)", transition: "all .3s ease" }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(230,57,70,.08)"; el.style.borderColor = "rgba(230,57,70,.25)"; el.style.transform = "translateY(-6px)"; el.style.boxShadow = "0 20px 48px rgba(0,0,0,.5)"; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,.025)"; el.style.borderColor = "rgba(255,255,255,.06)"; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}>
                    <div className="tc-g" />
                    <div className="mb-4" style={{ color: "rgba(230,57,70,.7)" }}>{s.icon}</div>
                    <div className="font-heading font-bold mb-1" style={{ fontSize: "clamp(32px,4vw,52px)", background: AG, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                      <Counter end={s.val} suffix={s.sfx} />
                    </div>
                    <p className="font-body text-sm" style={{ color: "rgba(255,255,255,.38)" }}>{s.label}</p>
                    <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-20 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: "radial-gradient(circle at 100% 100%,rgba(230,57,70,.25),transparent 70%)" }} />
                  </div>
                </TiltCard>
              </ScrollAnimator>
            ))}
          </div>

          {/* Overview prose — two columns editorial */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            <ScrollAnimator animation="fadeLeft">
              <div>
                <p className="font-body text-xs uppercase tracking-[.25em] mb-6" style={{ color: A }}>Who We Are</p>
                <p className="font-body text-base leading-relaxed text-justify" style={{ color: "rgba(255,255,255,.4)" }}>
                  Javaj is a bold and evolving FMCG brand rooted
                  in quality, trust, and everyday convenience. Our
                  mission is to enrich lives through a diverse
                  portfolio of food, home care, and personal care
                  products that cater to modern lifestyles. We blend
                  tradition with innovation, crafting products that
                  are both familiar and forward-thinking. Every
                  Javaj product is made with a commitment to
                  purity, safety, and satisfaction. From nourishing
                  the body to supporting wellness and hygiene,
                  Javaj is a trusted companion in every home. Our
                  solutions are thoughtfully designed to add ease,
                  flavor, and care to daily routines. With a focus on
                  consistency, quality control, and sustainable
                  practices, we aim to build lasting customer
                  loyalty. We believe in raising everyday standards
                  while staying rooted in authenticity. At Javaj,
                  we’re not just a brand - we’re a lifestyle built on
                  reliability, relevance, and responsibility.
                </p>
              </div>
            </ScrollAnimator>
            <ScrollAnimator animation="fadeRight">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Founded", value: "2016" },
                  { label: "HQ", value: "India" },
                  { label: "Active Brands", value: "3" },
                  { label: "SKUs", value: "24+" },
                ].map((item, i) => (
                  <div key={i} className="rounded-2xl p-6"
                    style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.06)" }}>
                    <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,.3)" }}>{item.label}</p>
                    <p className="font-heading font-bold text-2xl text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </ScrollAnimator>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          MISSION & VISION
      ════════════════════════════════════════════════ */}
      <section className="diag-inv relative overflow-hidden py-36" style={{ background: "#111111" }}>
        <div className="pointer-events-none absolute inset-0 opacity-[.03]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)", backgroundSize: "56px 56px" }} />

        {/* Big watermark */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none opacity-[.025]">
          <span className="font-heading font-bold text-white leading-none whitespace-nowrap" style={{ fontSize: "18vw" }}>PURPOSE</span>
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-14 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">

          {/* MISSION */}
          <ScrollAnimator animation="fadeLeft">
            <TiltCard style={{ height: "100%" }}>
              <div className="relative h-full rounded-3xl overflow-hidden flex flex-col p-10 lg:p-12"
                style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", boxShadow: "0 40px 80px rgba(0,0,0,.5)" }}>
                <div className="tc-g" />

                {/* Top accent */}
                <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: AG }} />

                {/* Ghost text */}
                <span className="absolute -top-4 right-6 font-heading font-bold select-none opacity-[.06] text-white"
                  style={{ fontSize: "clamp(70px,10vw,130px)", lineHeight: 1 }}>M</span>

                <p className="font-body text-xs uppercase tracking-[.28em] mb-5" style={{ color: A }}>Our Purpose</p>

                <h2 className="font-heading font-bold leading-tight mb-6 text-white"
                  style={{ fontSize: "clamp(28px,4vw,48px)" }}>
                  Driving Innovation<br />in Every Sip
                </h2>

                {/* Gradient rule */}
                <div className="mb-8 h-[2px] w-16 rounded-full" style={{ background: AG, animation: "lineExpand .8s ease both" }} />

                <p className="font-body text-base leading-relaxed flex-1" style={{ color: "rgba(255,255,255,.45)" }}>
                  Our mission is to bring consistency, care, and creativity to daily essentials.
                  We strive to deliver a diverse range of products that meet the evolving needs of modern families,
                  blending traditional values with forward-thinking solutions.
                  Through excellence in quality, sustainable practices, and a customer-first approach,
                  we aim to make every Javaj product a symbol of trust and value in households.
                </p>

                {/* Bottom tag row */}
                <div className="mt-8 flex flex-wrap gap-2">
                  {["Innovation", "Quality", "Care"].map(t => (
                    <span key={t} className="font-body text-xs font-semibold uppercase tracking-wider rounded-full px-3 py-1.5"
                      style={{ background: "rgba(230,57,70,.12)", border: "1px solid rgba(230,57,70,.22)", color: A }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </ScrollAnimator>

          {/* VISION */}
          <ScrollAnimator animation="fadeRight">
            <div className="flex flex-col gap-6 h-full">

              {/* Vision card — glass with gradient bg */}
              <TiltCard style={{ flex: 1 }}>
                <div className="relative h-full rounded-3xl overflow-hidden flex flex-col p-10 lg:p-12"
                  style={{ background: "linear-gradient(135deg,rgba(230,57,70,.1) 0%,rgba(255,107,53,.06) 60%,transparent 100%)", border: "1px solid rgba(230,57,70,.2)", boxShadow: "0 40px 80px rgba(0,0,0,.5)" }}>
                  <div className="tc-g" />
                  <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: AG }} />
                  <span className="absolute -top-4 right-6 font-heading font-bold select-none opacity-[.08] text-white"
                    style={{ fontSize: "clamp(70px,10vw,130px)", lineHeight: 1 }}>V</span>

                  <p className="font-body text-xs uppercase tracking-[.28em] mb-5" style={{ color: A }}>Our Vision</p>
                  <h2 className="font-heading font-bold leading-tight mb-6 text-white"
                    style={{ fontSize: "clamp(26px,3.5vw,44px)" }}>
                    Shaping the Future<br />of Beverages
                  </h2>
                  <p className="font-body text-base leading-relaxed flex-1" style={{ color: "rgba(255,255,255,.45)" }}>
                    To be a trusted household name that enhances everyday living through high-quality,
                    accessible, and innovative products that nourish, care, and inspire.
                  </p>
                  <div className="mt-8 inline-flex items-center gap-2 rounded-full px-4 py-2.5 w-fit"
                    style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.1)" }}>
                    <span className="font-body text-xs font-semibold tracking-wider text-white">Global · Premium · Sustainable</span>
                  </div>
                </div>
              </TiltCard>

              {/* Quote strip */}
              <div className="rounded-2xl px-8 py-6 flex items-center gap-4"
                style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.07)" }}>
                <div className="flex-shrink-0 text-3xl font-heading font-bold" style={{ color: A, lineHeight: 1 }}>"</div>
                <p className="font-body text-sm leading-relaxed italic" style={{ color: "rgba(255,255,255,.45)" }}>
                  Every great sip starts with an uncompromising standard.
                </p>
              </div>
            </div>
          </ScrollAnimator>

        </div>
      </section>

      {/* ════════════════════════════════════════════════
          VALUES — BENTO GRID
      ════════════════════════════════════════════════ */}
      <section className="relative py-32 overflow-hidden" style={{ background: "#0A0A0A" }}>
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 55% at 50% 50%,rgba(230,57,70,.07) 0%,transparent 70%)" }} />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg,transparent,rgba(230,57,70,.3),transparent)" }} />

        <div className="relative z-10 container mx-auto px-6 lg:px-14">

          <ScrollAnimator>
            <div className="text-center mb-20">
              <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{ color: A }}>What We Stand For</p>
              <h2 className="font-heading font-bold leading-tight" style={{ fontSize: "clamp(38px,5.5vw,72px)" }}>
                <span className="text-white">Our </span>
                <span style={{ background: AG, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Values</span>
              </h2>
            </div>
          </ScrollAnimator>

          {/* 3-col bento */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {VALUES.map((v, i) => (
              <ScrollAnimator key={i} delay={i * .1}>
                <TiltCard style={{ height: "100%" }}>
                  <div className="group relative h-full rounded-2xl p-8 overflow-hidden flex flex-col"
                    style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.06)", transition: "border-color .35s,box-shadow .35s" }}
                    onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = "rgba(230,57,70,.3)"; el.style.boxShadow = "0 20px 50px rgba(0,0,0,.5)"; }}
                    onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,.06)"; el.style.boxShadow = "none"; }}>
                    <div className="tc-g" />

                    {/* Ghost number */}
                    <span className="absolute top-4 right-6 font-heading font-bold select-none"
                      style={{ fontSize: 56, color: "rgba(255,255,255,.04)", lineHeight: 1 }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Hover glow */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: "linear-gradient(135deg,rgba(230,57,70,.07) 0%,transparent 70%)" }} />

                    {/* Icon */}
                    <div className="relative z-10 mb-6 flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{ background: "rgba(230,57,70,.12)", border: "1px solid rgba(230,57,70,.22)", color: A }}>
                      {v.icon}
                    </div>

                    {/* Title */}
                    <h3 className="relative z-10 font-heading font-bold text-xl text-white mb-3">{v.title}</h3>

                    {/* Accent line */}
                    <div className="relative z-10 mb-4 h-[2px] w-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                      style={{ background: AG }} />

                    {/* Desc */}
                    <p className="relative z-10 font-body text-sm leading-relaxed flex-1" style={{ color: "rgba(255,255,255,.42)" }}>
                      {v.desc}
                    </p>

                    {/* Bottom hover border line */}
                    <div className="mt-6 h-[1px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: "linear-gradient(90deg,rgba(230,57,70,.6),transparent)" }} />
                  </div>
                </TiltCard>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FINAL CTA STRIP
      ════════════════════════════════════════════════ */}
      <ScrollAnimator animation="fadeUp">
        <section className="relative py-36 overflow-hidden text-center" style={{ background: "#111111" }}>
          <div className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse 65% 60% at 50% 50%,rgba(230,57,70,.1) 0%,transparent 70%)" }} />

          {/* Horizontal scan lines */}
          {[20, 40, 60, 80].map(p => (
            <div key={p} className="pointer-events-none absolute inset-x-0 h-px"
              style={{ top: `${p}%`, background: "linear-gradient(90deg,transparent,rgba(255,255,255,.04),transparent)" }} />
          ))}

          <div className="relative z-10 container mx-auto px-6">
            <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{ color: A }}>Join Our Story</p>
            <h2 className="font-heading font-bold leading-tight mb-6 text-white"
              style={{ fontSize: "clamp(40px,6.5vw,84px)" }}>
              Experience the{" "}
              <span style={{ background: AG, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Javaj
              </span>
              {" "}difference
            </h2>
            <p className="font-body text-lg leading-relaxed max-w-xl mx-auto mb-12" style={{ color: "rgba(255,255,255,.38)" }}>
              Taste the craftsmanship. Discover the brands. Become part of a movement
              that refuses to settle for ordinary.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/products">
                <button className="group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2"
                  style={{ padding: "1.1rem 2.8rem", background: AG, color: "#fff", fontSize: "1.05rem", boxShadow: "0 8px 32px rgba(230,57,70,.4)" }}>
                  <span className="relative z-10 flex items-center gap-2">
                    Explore Our Products <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="shimmer-btn" />
                </button>
              </Link>
              <Link to="/distributor">
                <button className="font-body font-semibold rounded-full transition-all"
                  style={{ padding: "1.1rem 2.2rem", border: "1px solid rgba(255,255,255,.12)", color: "rgba(255,255,255,.6)", background: "transparent" }}
                  onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = "rgba(230,57,70,.35)"; el.style.color = A; }}
                  onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,.12)"; el.style.color = "rgba(255,255,255,.6)"; }}>
                  Partner With Us
                </button>
              </Link>
            </div>
          </div>
        </section>
      </ScrollAnimator>

    </Layout>
  );
};

export default About;