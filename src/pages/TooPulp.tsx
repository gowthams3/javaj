import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
    Download, Zap, Shield, Leaf, ArrowRight,
    ChevronRight, FileText, Package, Star, Droplets,
} from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import ScrollAnimator from "@/components/ScrollAnimator";
import { products, brandInfo } from "@/data/products";

/* ══════════════════════════════════════════════════════
   TOO PULP — FLAVOR DATA
   Replace `image` with your actual imported can images.
   e.g. import appleSnapImg from "@/assets/toopulp-apple-snap.png"
        then set image: appleSnapImg
══════════════════════════════════════════════════════ */
const FLAVORS = [
    {
        id: "apple-snap",
        name: "Apple Snap",
        tagline: "Crisp. Clean. Classic.",
        description: "Sun-kissed apple pulp with a sharp, snappy finish. The one that refreshes in a single sip — no sugar rush, no regrets.",
        color: "#76C442",
        colorDim: "rgba(118,196,66,.14)",
        colorGlow: "rgba(118,196,66,.30)",
        gradient: "linear-gradient(135deg,#76C442 0%,#4A8C1C 100%)",
        bgTint: "rgba(118,196,66,.05)",
        intensity: 78,
        tags: ["Apple", "Crisp", "Light"],
        mood: "CHILL",
        image: "/images/toopulp-apple-snap.png",
    },
    {
        id: "guava-crush",
        name: "Guava Crush",
        tagline: "Tropical. Bold. Unstoppable.",
        description: "Real guava pulp, full-body tropical sweetness with a tangy punch that keeps you coming back for more.",
        color: "#FF6B8A",
        colorDim: "rgba(255,107,138,.14)",
        colorGlow: "rgba(255,107,138,.30)",
        gradient: "linear-gradient(135deg,#FF6B8A 0%,#C42B55 100%)",
        bgTint: "rgba(255,107,138,.05)",
        intensity: 88,
        tags: ["Guava", "Tropical", "Bold"],
        mood: "VIBE",
        image: "/images/toopulp-guava-crush.png",
    },
    {
        id: "mango-lush",
        name: "Mango Lush",
        tagline: "Ripe. Rich. Relentless.",
        description: "Alphonso mango at its peak — thick, golden pulp blended with a hint of spice that makes every sip feel indulgent.",
        color: "#FFB800",
        colorDim: "rgba(255,184,0,.14)",
        colorGlow: "rgba(255,184,0,.30)",
        gradient: "linear-gradient(135deg,#FFB800 0%,#E06B00 100%)",
        bgTint: "rgba(255,184,0,.05)",
        intensity: 95,
        tags: ["Mango", "Alphonso", "Rich"],
        mood: "PEAK",
        image: "/images/toopulp-mango-lush.png",
    },
] as const;

type FlavorIndex = 0 | 1 | 2;

/* ── Brand theme (TooPulp) ── */
const T = {
    accent: "#FF6B35",
    accentDim: "rgba(255,107,53,.14)",
    accentGlow: "rgba(255,107,53,.28)",
    bg: "#0F0F0F",
    surface: "#171717",
    gradient: "linear-gradient(135deg,#FF6B35 0%,#E63946 100%)",
};

/* ══════════════════════════════════════════════════════
   SHARED MICRO-COMPONENTS
══════════════════════════════════════════════════════ */
const TiltCard = ({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => {
    const ref = useRef<HTMLDivElement>(null);
    const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const el = ref.current; if (!el || window.matchMedia("(hover:none)").matches) return;
        const r = el.getBoundingClientRect();
        const rx = ((e.clientY - r.top - r.height / 2) / r.height) * -10;
        const ry = ((e.clientX - r.left - r.width / 2) / r.width) * 10;
        el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.025,1.025,1.025)`;
        el.style.transition = "transform .07s linear";
        const g = el.querySelector<HTMLElement>(".tc-glare");
        if (g) { g.style.opacity = "1"; g.style.left = `${e.clientX - r.left}px`; g.style.top = `${e.clientY - r.top}px`; }
    }, []);
    const onLeave = useCallback(() => {
        const el = ref.current; if (!el) return;
        el.style.transform = "perspective(1100px) rotateX(0) rotateY(0) scale3d(1,1,1)";
        el.style.transition = "transform .55s cubic-bezier(.23,1,.32,1)";
        const g = el.querySelector<HTMLElement>(".tc-glare"); if (g) g.style.opacity = "0";
    }, []);
    return (
        <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
            className={className} style={{ transformStyle: "preserve-3d", willChange: "transform", ...style }}>
            {children}
        </div>
    );
};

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
            if (!t0) t0 = now; const p = Math.min((now - t0) / D, 1); const ease = 1 - Math.pow(1 - p, 4);
            setV(Math.round(ease * end)); if (p < 1) requestAnimationFrame(tick);
        }; requestAnimationFrame(tick);
    }, [go, end]);
    return <span ref={ref}>{v}{suffix}</span>;
};

const Marquee = ({ items, accent }: { items: string[]; accent: string }) => {
    const rep = [...items, ...items, ...items];
    return (
        <div className="overflow-hidden select-none" style={{ background: "rgba(255,255,255,.025)", borderTop: "1px solid rgba(255,255,255,.06)", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
            <div style={{ display: "flex", animation: "marqueeScroll 22s linear infinite", width: "max-content" }}>
                {rep.map((item, i) => (
                    <span key={i} className="flex items-center gap-4 px-8 py-4 font-body text-sm font-semibold uppercase tracking-[.18em] whitespace-nowrap"
                        style={{ color: i % 2 === 0 ? "rgba(255,255,255,.4)" : accent }}>
                        {item}
                        <span style={{ width: 4, height: 4, borderRadius: "50%", background: accent, opacity: .55, flexShrink: 0 }} />
                    </span>
                ))}
            </div>
        </div>
    );
};

/* ══════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════ */
const TooPulpPage = () => {
    const info = brandInfo["toopulp"];
    const brandPs = products.filter(p => p.brand === "toopulp");

    const [fi, setFi] = useState<FlavorIndex>(0);
    const [imgVisible, setImgV] = useState(true);
    const flavor = FLAVORS[fi];
    const heroImg = flavor.image || brandPs[fi % brandPs.length]?.image || brandPs[0]?.image;

    const pickFlavor = (i: FlavorIndex) => {
        if (i === fi) return;
        setImgV(false);
        setTimeout(() => { setFi(i); setImgV(true); }, 320);
    };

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

    const MARQUEE = ["Too Pulp", "Real Fruit", "No Compromise", "Pure Freshness", "100% Natural", "Juiced Right", "Tropical Vibes", "Pulp & Soul"];
    const FEATURES = [
        { icon: <Droplets size={22} />, title: "Real Fruit Pulp", desc: "Every can is loaded with genuine fruit pulp — not concentrate, not flavouring. The real thing." },
        { icon: <Shield size={22} />, title: "Zero Artificial Colours", desc: "What you see in the colour is the fruit speaking — naturally vibrant, never chemically enhanced." },
        { icon: <Leaf size={22} />, title: "Cold-Pressed Process", desc: "Pulp extracted at low temperature to lock in vitamins, enzymes, and taste before anything else." },
        { icon: <Star size={22} />, title: "Batch Certified", desc: "Every production batch is lab-tested and certified before leaving our facility." },
    ];

    return (
        <Layout>

            <style>{`
        @keyframes marqueeScroll{0%{transform:translateX(0)}100%{transform:translateX(-33.333%)}}
        @keyframes heroReveal{from{opacity:0;transform:translateY(50px) skewY(3deg)}to{opacity:1;transform:translateY(0) skewY(0)}}
        @keyframes fadeLeft{from{opacity:0;transform:translateX(-50px)}to{opacity:1;transform:translateX(0)}}
        @keyframes fadeRight{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:translateX(0)}}
        @keyframes floatCan{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-18px) rotate(1.5deg)}}
        @keyframes spinRing{to{transform:rotate(360deg)}}
        @keyframes pulseAccent{0%,100%{opacity:.4}50%{opacity:.8}}
        @keyframes glowPulseTP{
          0%,100%{box-shadow:0 0 28px ${flavor.colorGlow},0 0 80px ${flavor.colorDim}}
          50%{box-shadow:0 0 54px ${flavor.colorGlow},0 0 150px ${flavor.colorDim}}
        }
        @keyframes shimmerSweep{0%{transform:translateX(-130%) skewX(-12deg)}100%{transform:translateX(230%) skewX(-12deg)}}
        @keyframes lineExpand{from{transform:scaleX(0);transform-origin:left}to{transform:scaleX(1)}}
        @keyframes blobDrift{0%,100%{border-radius:60% 40% 55% 45%/50% 60% 40% 50%;transform:rotate(0deg) scale(1)}
          33%{border-radius:45% 55% 40% 60%/60% 45% 55% 40%;transform:rotate(120deg) scale(1.04)}
          66%{border-radius:55% 45% 60% 40%/40% 55% 45% 60%;transform:rotate(240deg) scale(.97)}}

        .hr1{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .05s both}
        .hr2{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .2s  both}
        .hr3{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .35s both}
        .hr4{animation:fadeLeft   .9s cubic-bezier(.16,1,.3,1) .48s both}
        .hr5{animation:fadeLeft   .9s cubic-bezier(.16,1,.3,1) .6s  both}
        .hv {animation:fadeRight  1s  cubic-bezier(.16,1,.3,1) .3s  both}

        .can-float{animation:floatCan 4.5s ease-in-out infinite}
        .ring-spin {animation:spinRing 28s linear infinite}
        .ring-spin2{animation:spinRing 20s linear infinite reverse}
        .glow-btn  {animation:glowPulseTP 3s ease-in-out infinite}
        .blob-anim {animation:blobDrift 12s ease-in-out infinite}

        .tc-glare{position:absolute;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.11) 0%,transparent 70%);transform:translate(-50%,-50%);pointer-events:none;opacity:0;transition:opacity .3s;z-index:30}
        .shimmer-sweep{position:absolute;inset:0;overflow:hidden;pointer-events:none}
        .shimmer-sweep::after{content:'';position:absolute;top:0;left:0;width:60px;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.15),transparent);animation:shimmerSweep 3s ease-in-out infinite}
        .grid-hex{background-image:radial-gradient(circle,rgba(255,255,255,.05) 1px,transparent 1px);background-size:32px 32px}
        .diag-clip{clip-path:polygon(0 0,100% 0,100% 88%,0 100%)}
        .diag-clip-inv{clip-path:polygon(0 4%,100% 0,100% 100%,0 100%)}
        .flavor-fade{transition:opacity .32s ease,transform .32s cubic-bezier(.16,1,.3,1)}
        .color-fade{transition:background .6s ease,border-color .6s ease,box-shadow .6s ease}
      `}</style>

            {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
            <section className="diag-clip relative overflow-hidden pb-40" style={{ background: T.bg, minHeight: "100vh" }}>

                {/* Grain */}
                <div className="pointer-events-none absolute inset-0 opacity-[.04]"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)'/%3E%3C/svg%3E")` }} />
                <div className="grid-hex pointer-events-none absolute inset-0" />

                {/* Morphing blob background — unique to TooPulp */}
                <div className="pointer-events-none absolute" style={{
                    width: 700, height: 700, top: "-15%", left: "-10%",
                    background: `radial-gradient(circle,${flavor.colorDim} 0%,transparent 70%)`,
                    transition: "background .6s ease",
                }} />

                {/* Parallax orbs */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute rounded-full color-fade" style={{ width: 800, height: 800, top: "-25%", left: "-15%", background: `radial-gradient(circle,${flavor.colorDim} 0%,transparent 68%)`, ...orb(18, 12) }} />
                    <div className="absolute rounded-full color-fade" style={{ width: 600, height: 600, bottom: "-22%", right: "-12%", background: `radial-gradient(circle,${T.accentDim} 0%,transparent 68%)`, ...orb(-14, -9) }} />
                </div>

                {/* Organic blob accent — TooPulp signature */}
                <div className="blob-anim pointer-events-none absolute opacity-[.07]"
                    style={{ width: 500, height: 500, top: "10%", right: "-8%", background: `radial-gradient(circle,${flavor.color} 0%,transparent 70%)`, filter: "blur(60px)" }} />

                <div className="relative z-10 container mx-auto px-6 lg:px-14 grid lg:grid-cols-2 gap-16 items-center"
                    style={{ minHeight: "100vh", paddingTop: "7rem", paddingBottom: "5rem" }}>

                    {/* LEFT */}
                    <div>
                        <div className="hr1 mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 border font-body text-xs uppercase tracking-[.22em]"
                            style={{ borderColor: `${T.accent}33`, background: `${T.accent}0D`, color: T.accent }}>
                            <span className="h-2 w-2 rounded-full flex-shrink-0" style={{ background: T.accent, animation: "pulseAccent 2s ease-in-out infinite" }} />
                            Too Pulp · Real Fruit Juice
                        </div>

                        <div className="overflow-hidden mb-1">
                            <h1 className="hr2 font-heading font-bold leading-[.92] tracking-tight text-white"
                                style={{ fontSize: "clamp(58px,9.5vw,118px)" }}>
                                Too Pulp
                            </h1>
                        </div>
                        <div className="overflow-hidden mb-8">
                            <h2 className="hr3 font-heading font-bold leading-[.96] tracking-tight"
                                style={{ fontSize: "clamp(22px,3.5vw,42px)", background: T.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                                {info.tagline}
                            </h2>
                        </div>

                        <p className="hr4 font-body text-lg leading-relaxed max-w-md mb-10"
                            style={{ color: "rgba(255,255,255,.48)" }}>
                            {info.description}
                        </p>

                        <div className="hr4 mb-10 h-[2px] w-20 rounded-full" style={{ background: T.gradient }} />

                        <div className="hr5 flex flex-wrap gap-4">
                            <a href="#flavours">
                                <button className="glow-btn group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2"
                                    style={{ padding: ".9rem 2rem", background: T.gradient, color: "#fff", boxShadow: `0 0 0 1px ${T.accent}55` }}>
                                    <span className="relative z-10 flex items-center gap-2">
                                        Pick Your Flavour <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                                    </span>
                                    <span className="shimmer-sweep" />
                                </button>
                            </a>
                            <a href="#catalog">
                                <button className="group flex items-center gap-2 rounded-full font-body font-semibold transition-all"
                                    style={{ padding: ".9rem 2rem", border: "1px solid rgba(255,255,255,.12)", color: "rgba(255,255,255,.7)", background: "rgba(255,255,255,.04)" }}
                                    onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = `${T.accent}44`; el.style.color = T.accent; el.style.background = `${T.accent}0D`; }}
                                    onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,.12)"; el.style.color = "rgba(255,255,255,.7)"; el.style.background = "rgba(255,255,255,.04)"; }}>
                                    <Download size={15} />Download Catalog
                                </button>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT: Floating can */}
                    <div className="hv relative flex items-center justify-center" style={{ minHeight: 520 }}>
                        <div className="ring-spin pointer-events-none absolute rounded-full color-fade"
                            style={{ width: 480, height: 480, border: `1px dashed ${flavor.color}25` }} />
                        <div className="ring-spin2 pointer-events-none absolute rounded-full color-fade"
                            style={{ width: 400, height: 400, border: `1px dashed ${flavor.color}15` }} />
                        <div className="pointer-events-none absolute rounded-full color-fade"
                            style={{ width: 420, height: 420, background: `radial-gradient(circle,${flavor.colorGlow} 0%,transparent 68%)` }} />

                        <div className="can-float relative z-10">
                            <img src={heroImg} alt={`Too Pulp ${flavor.name}`}
                                className="object-contain flavor-fade"
                                style={{
                                    height: "clamp(300px,45vw,520px)", width: "auto",
                                    filter: `drop-shadow(0 20px 60px ${flavor.colorGlow}) drop-shadow(0 4px 20px rgba(0,0,0,.8))`,
                                    opacity: imgVisible ? 1 : 0,
                                    transform: imgVisible ? "scale(1) rotate(-1.5deg)" : "scale(.93) rotate(-1.5deg)",
                                }} />
                        </div>

                        {/* Chips */}
                        <div className="absolute top-10 right-0 rounded-2xl px-4 py-3 font-body color-fade"
                            style={{ background: "rgba(255,255,255,.05)", backdropFilter: "blur(16px)", border: `1px solid ${flavor.color}33` }}>
                            <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color: "rgba(255,255,255,.4)" }}>Selected</p>
                            <p className="font-heading font-bold text-base color-fade" style={{ color: flavor.color }}>{flavor.name}</p>
                        </div>
                        <div className="absolute bottom-16 left-0 lg:-left-2 rounded-2xl px-4 py-3 font-body"
                            style={{ background: "rgba(255,255,255,.05)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,.1)" }}>
                            <p className="text-xs uppercase tracking-wider mb-0.5" style={{ color: "rgba(255,255,255,.4)" }}>Content</p>
                            <p className="font-body font-semibold text-sm text-white">Real Pulp · No Preservatives</p>
                        </div>
                    </div>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                    style={{ background: `linear-gradient(to bottom,transparent,${T.bg})` }} />
            </section>

            {/* MARQUEE */}
            <div style={{ background: T.bg }}>
                <Marquee items={MARQUEE} accent={T.accent} />
            </div>

            {/* ══════════════════════════════════════════════════════
          FLAVOURS SECTION
      ══════════════════════════════════════════════════════ */}
            <section id="flavours" className="relative py-28 overflow-hidden" style={{ background: T.bg }}>

                {/* Reactive ambient glow */}
                <div className="pointer-events-none absolute inset-0 color-fade"
                    style={{ background: `radial-gradient(ellipse 65% 55% at 50% 50%,${flavor.colorDim} 0%,transparent 70%)` }} />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px color-fade"
                    style={{ background: `linear-gradient(90deg,transparent,${flavor.color}44,transparent)` }} />

                <div className="relative z-10 container mx-auto px-6 lg:px-14">

                    {/* Header */}
                    <ScrollAnimator>
                        <div className="text-center mb-20">
                            <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{ color: T.accent }}>Fresh From The Source</p>
                            <h2 className="font-heading font-bold leading-tight" style={{ fontSize: "clamp(38px,5.5vw,72px)" }}>
                                <span style={{ background: T.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                                    Three Fruits.
                                </span>{" "}
                                <span className="text-white">One Promise.</span>
                            </h2>
                            <p className="font-body text-lg mt-4 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,.38)" }}>
                                Tap a flavour — watch the page come alive with it.
                            </p>
                        </div>
                    </ScrollAnimator>

                    {/* ── Main two-col layout ── */}
                    <div className="grid lg:grid-cols-[1fr_400px] gap-8 lg:gap-14 items-center">

                        {/* LEFT: Large can showcase card */}
                        <ScrollAnimator animation="fadeLeft">
                            <TiltCard>
                                <div className="relative rounded-3xl overflow-hidden flex flex-col items-center justify-center color-fade"
                                    style={{
                                        height: "clamp(420px,58vw,620px)",
                                        background: `linear-gradient(150deg,${flavor.bgTint} 0%,rgba(255,255,255,.02) 55%,transparent 100%)`,
                                        border: `1px solid ${flavor.color}22`,
                                        boxShadow: `0 0 0 1px rgba(255,255,255,.04),0 40px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.06)`,
                                    }}>
                                    <div className="tc-glare" />

                                    {/* Top shimmer line */}
                                    <div className="absolute inset-x-0 top-0 h-[2px] color-fade"
                                        style={{ background: `linear-gradient(90deg,transparent,${flavor.color},transparent)` }} />

                                    {/* Corner glows */}
                                    <div className="pointer-events-none absolute top-0 right-0 h-56 w-56 color-fade"
                                        style={{ background: `radial-gradient(circle at 100% 0%,${flavor.colorDim},transparent 68%)` }} />
                                    <div className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 color-fade"
                                        style={{ background: `radial-gradient(circle at 0% 100%,${flavor.colorDim},transparent 68%)` }} />

                                    {/* Fruit emoji floating decoration */}
                                    <div className="absolute top-6 left-6 text-4xl select-none opacity-40"
                                        style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,.5))" }}>
                                        {fi === 0 ? "🍎" : fi === 1 ? "🍈" : "🥭"}
                                    </div>

                                    {/* Can */}
                                    <div className="can-float relative z-10 py-8">
                                        <img src={heroImg} alt={`Too Pulp ${flavor.name}`}
                                            className="object-contain"
                                            style={{
                                                height: "clamp(260px,38vw,440px)", width: "auto",
                                                filter: `drop-shadow(0 24px 60px ${flavor.colorGlow}) drop-shadow(0 6px 20px rgba(0,0,0,.75))`,
                                                opacity: imgVisible ? 1 : 0,
                                                transform: imgVisible ? "scale(1) translateY(0)" : "scale(.9) translateY(20px)",
                                                transition: "opacity .35s ease,transform .35s cubic-bezier(.16,1,.3,1)",
                                            }} />
                                    </div>

                                    {/* Bottom info overlay */}
                                    <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between"
                                        style={{ opacity: imgVisible ? 1 : 0, transform: imgVisible ? "translateY(0)" : "translateY(10px)", transition: "all .35s ease" }}>
                                        <div>
                                            <p className="font-body text-xs uppercase tracking-[.2em] mb-1" style={{ color: "rgba(255,255,255,.3)" }}>Too Pulp</p>
                                            <p className="font-heading font-bold text-2xl text-white">{flavor.name}</p>
                                            <p className="font-body text-sm mt-1 color-fade" style={{ color: flavor.color }}>{flavor.tagline}</p>
                                        </div>
                                        <div className="rounded-full px-3 py-1.5 font-body text-xs font-bold tracking-widest color-fade"
                                            style={{ background: flavor.color, color: "#fff" }}>
                                            {flavor.mood}
                                        </div>
                                    </div>
                                </div>
                            </TiltCard>
                        </ScrollAnimator>

                        {/* RIGHT: Flavor selector stack */}
                        <ScrollAnimator animation="fadeRight">
                            <div className="flex flex-col gap-4">
                                {FLAVORS.map((f, i) => {
                                    const active = i === fi;
                                    return (
                                        <button
                                            key={f.id}
                                            onClick={() => pickFlavor(i as FlavorIndex)}
                                            className="group text-left w-full rounded-2xl overflow-hidden"
                                            style={{
                                                background: active ? f.bgTint : "rgba(255,255,255,.025)",
                                                border: `1px solid ${active ? f.color + "55" : "rgba(255,255,255,.07)"}`,
                                                boxShadow: active ? `0 12px 40px rgba(0,0,0,.5),0 0 0 1px ${f.color}22` : "none",
                                                transform: active ? "scale(1.025)" : "scale(1)",
                                                transition: "all .4s cubic-bezier(.16,1,.3,1)",
                                            }}>

                                            {/* Top bar */}
                                            <div className="h-[2px] w-full" style={{ background: active ? f.gradient : "transparent", transition: "background .4s" }} />

                                            <div className="p-5 flex items-start gap-4">

                                                {/* Fruit color circle */}
                                                <div className="flex-shrink-0 mt-1 rounded-full"
                                                    style={{
                                                        width: 14, height: 14,
                                                        background: `radial-gradient(circle at 35% 35%,${f.color},${f.gradient.split(",")[1]?.split(")")[0] || f.color})`,
                                                        boxShadow: active ? `0 0 14px ${f.colorGlow},0 0 28px ${f.colorDim}` : "none",
                                                        transform: active ? "scale(1.35)" : "scale(1)",
                                                        transition: "all .4s",
                                                    }} />

                                                <div className="flex-1 min-w-0">
                                                    {/* Row 1: name + intensity */}
                                                    <div className="flex items-center justify-between gap-2 mb-1">
                                                        <h3 className="font-heading font-bold text-lg transition-colors duration-300"
                                                            style={{ color: active ? f.color : "rgba(255,255,255,.75)" }}>
                                                            {f.name}
                                                        </h3>
                                                        <span className="font-body text-xs font-semibold rounded-full px-2 py-0.5 flex-shrink-0 transition-all"
                                                            style={{ background: active ? `${f.color}22` : "rgba(255,255,255,.05)", color: active ? f.color : "rgba(255,255,255,.3)", border: `1px solid ${active ? f.color + "33" : "rgba(255,255,255,.06)"}` }}>
                                                            {f.intensity}% pulp
                                                        </span>
                                                    </div>

                                                    <p className="font-body text-xs mb-3" style={{ color: "rgba(255,255,255,.38)" }}>
                                                        {f.tagline}
                                                    </p>

                                                    {/* Intensity bar */}
                                                    <div className="h-1 rounded-full mb-3 overflow-hidden" style={{ background: "rgba(255,255,255,.08)" }}>
                                                        <div className="h-full rounded-full transition-all duration-700"
                                                            style={{ width: active ? `${f.intensity}%` : "0%", background: f.gradient }} />
                                                    </div>

                                                    {/* Expandable content */}
                                                    <div className="overflow-hidden transition-all duration-500"
                                                        style={{ maxHeight: active ? 140 : 0, opacity: active ? 1 : 0 }}>
                                                        <p className="font-body text-xs leading-relaxed mb-3" style={{ color: "rgba(255,255,255,.45)" }}>
                                                            {f.description}
                                                        </p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {f.tags.map(t => (
                                                                <span key={t} className="font-body text-[10px] font-semibold uppercase tracking-wider rounded-full px-2.5 py-1"
                                                                    style={{ background: `${f.color}18`, color: f.color, border: `1px solid ${f.color}2E` }}>
                                                                    {t}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                <ChevronRight size={16} className="flex-shrink-0 mt-1 transition-all duration-300"
                                                    style={{ color: active ? f.color : "rgba(255,255,255,.2)", transform: active ? "rotate(90deg)" : "rotate(0deg)" }} />
                                            </div>
                                        </button>
                                    );
                                })}

                                {/* Hint */}
                                <p className="font-body text-xs text-center pt-1" style={{ color: "rgba(255,255,255,.18)" }}>
                                    ↑ Tap any flavour to explore
                                </p>
                            </div>
                        </ScrollAnimator>
                    </div>

                    {/* Mobile bottom row — compact flavor picker */}
                    <div className="mt-14 grid grid-cols-3 gap-3 lg:hidden">
                        {FLAVORS.map((f, i) => (
                            <button key={f.id} onClick={() => pickFlavor(i as FlavorIndex)}
                                className="rounded-2xl p-4 text-center transition-all duration-300"
                                style={{ background: i === fi ? f.bgTint : "rgba(255,255,255,.03)", border: `1px solid ${i === fi ? f.color + "44" : "rgba(255,255,255,.07)"}` }}>
                                <div className="text-2xl mb-2 select-none">{i === 0 ? "🍎" : i === 1 ? "🍈" : "🥭"}</div>
                                <p className="font-heading font-bold text-xs leading-tight" style={{ color: i === fi ? f.color : "rgba(255,255,255,.5)" }}>{f.name}</p>
                            </button>
                        ))}
                    </div>

                </div>
            </section>

            {/* ══════════════════════════════════════════════════════
          STATS
      ══════════════════════════════════════════════════════ */}
            <section style={{ background: T.bg }} className="py-24 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px"
                    style={{ background: `linear-gradient(90deg,transparent,${T.accent}33,transparent)` }} />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none opacity-[.022]">
                    <span className="font-heading font-bold text-white leading-none" style={{ fontSize: "28vw" }}>T</span>
                </div>
                <div className="relative z-10 container mx-auto px-6 lg:px-14">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        {[
                            { val: 250, sfx: "ml", label: "Real Fruit Per Can" },
                            { val: 0, sfx: "g", label: "Added Sugars" },
                            { val: 3, sfx: "x", label: "More Pulp Than Others" },
                            { val: 100, sfx: "%", label: "Natural Colours" },
                        ].map((s, i) => (
                            <div key={i} className="group relative rounded-2xl p-7 overflow-hidden cursor-default"
                                style={{ background: "rgba(255,255,255,.025)", border: "1px solid rgba(255,255,255,.06)", transition: "all .3s ease" }}
                                onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.background = `${T.accent}10`; el.style.borderColor = `${T.accent}33`; el.style.transform = "translateY(-5px)"; el.style.boxShadow = "0 16px 40px rgba(0,0,0,.5)"; }}
                                onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.background = "rgba(255,255,255,.025)"; el.style.borderColor = "rgba(255,255,255,.06)"; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}>
                                <div className="font-heading font-bold mb-1" style={{ fontSize: "clamp(34px,4vw,52px)", color: T.accent }}>
                                    <Counter end={s.val} suffix={s.sfx} />
                                </div>
                                <p className="font-body text-sm" style={{ color: "rgba(255,255,255,.38)" }}>{s.label}</p>
                                <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-20 opacity-0 group-hover:opacity-100 transition-opacity"
                                    style={{ background: `radial-gradient(circle at 100% 100%,${T.accentGlow},transparent 70%)` }} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════
          FEATURES
      ══════════════════════════════════════════════════════ */}
            <section className="diag-clip-inv relative overflow-hidden py-32" style={{ background: T.surface }}>
                <div className="pointer-events-none absolute inset-0 opacity-[.03]"
                    style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)", backgroundSize: "56px 56px" }} />
                <div className="relative z-10 container mx-auto px-6 lg:px-14">
                    <ScrollAnimator>
                        <div className="mb-20 lg:flex lg:items-end lg:justify-between gap-12">
                            <div>
                                <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{ color: T.accent }}>Why Too Pulp</p>
                                <h2 className="font-heading font-bold leading-[1.02]" style={{ fontSize: "clamp(36px,5vw,64px)" }}>
                                    <span className="text-white">Real fruit. </span>
                                    <span style={{ background: T.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Real difference.</span>
                                </h2>
                            </div>
                            <div className="mt-6 lg:mt-0 flex-shrink-0">
                                <div className="h-[2px] w-24 lg:w-44 rounded-full" style={{ background: T.gradient }} />
                            </div>
                        </div>
                    </ScrollAnimator>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-7">
                        {FEATURES.map((f, i) => (
                            <ScrollAnimator key={i} delay={i * .12}>
                                <TiltCard>
                                    <div className="group relative rounded-2xl p-8 overflow-hidden h-full"
                                        style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", transition: "border-color .35s,box-shadow .35s" }}
                                        onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = `${T.accent}33`; el.style.boxShadow = "0 24px 56px rgba(0,0,0,.45)"; }}
                                        onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,.07)"; el.style.boxShadow = "none"; }}>
                                        <div className="tc-glare" />
                                        <div className="absolute top-5 right-6 font-heading font-bold text-5xl select-none" style={{ color: "rgba(255,255,255,.04)" }}>{String(i + 1).padStart(2, "0")}</div>
                                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                                            style={{ background: `${T.accent}16`, border: `1px solid ${T.accent}2E`, color: T.accent }}>
                                            {f.icon}
                                        </div>
                                        <h3 className="font-heading font-bold text-xl text-white mb-3">{f.title}</h3>
                                        <p className="font-body text-sm leading-relaxed" style={{ color: "rgba(255,255,255,.42)" }}>{f.desc}</p>
                                        <div className="mt-6 h-[1px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                            style={{ background: `linear-gradient(90deg,${T.accent},transparent)` }} />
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
            <section id="products" className="relative py-32 overflow-hidden" style={{ background: T.bg }}>
                <div className="pointer-events-none absolute inset-0"
                    style={{ background: `radial-gradient(ellipse 70% 50% at 50% 50%,${T.accentDim} 0%,transparent 70%)` }} />
                <div className="relative z-10 container mx-auto px-6 lg:px-14">
                    <ScrollAnimator>
                        <div className="text-center mb-20">
                            <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{ color: T.accent }}>The Lineup</p>
                            <h2 className="font-heading font-bold leading-tight mb-4" style={{ fontSize: "clamp(36px,5.5vw,68px)" }}>
                                <span style={{ background: T.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Too Pulp</span>{" "}
                                <span className="text-white">Products</span>
                            </h2>
                            <p className="font-body text-lg max-w-xl mx-auto" style={{ color: "rgba(255,255,255,.38)" }}>
                                Every flavour crafted for a specific moment of refreshment. Find yours.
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
            <section id="catalog" className="relative overflow-hidden" style={{ background: T.surface }}>
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px"
                    style={{ background: `linear-gradient(90deg,transparent,${T.accent}44,transparent)` }} />
                <div className="relative z-10 container mx-auto px-6 lg:px-14">
                    <div className="grid lg:grid-cols-2 gap-0 items-stretch">

                        <ScrollAnimator animation="fadeLeft">
                            <div className="py-24 lg:py-32 lg:pr-16 flex flex-col justify-center">
                                <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 w-fit font-body text-xs uppercase tracking-[.2em]"
                                    style={{ background: `${T.accent}14`, border: `1px solid ${T.accent}2E`, color: T.accent }}>
                                    <FileText size={13} />Product Catalog
                                </div>
                                <h2 className="font-heading font-bold leading-[1.02] mb-6" style={{ fontSize: "clamp(34px,5vw,60px)" }}>
                                    <span className="text-white">Everything </span>
                                    <span style={{ background: T.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Too Pulp</span>
                                    <span className="text-white">, one document.</span>
                                </h2>
                                <p className="font-body text-lg leading-relaxed mb-8" style={{ color: "rgba(255,255,255,.42)" }}>
                                    Full product specs, nutritional tables, SKU lists, and distributor pricing —
                                    packaged in a single polished PDF ready to share.
                                </p>
                                <ul className="mb-10 space-y-3">
                                    {["Complete SKU reference & barcodes", "Nutritional facts per variant", "Distributor & retail pricing tiers", "Brand guidelines & usage notes"].map(item => (
                                        <li key={item} className="flex items-center gap-3 font-body text-sm" style={{ color: "rgba(255,255,255,.55)" }}>
                                            <ChevronRight size={14} style={{ color: T.accent, flexShrink: 0 }} />{item}
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex flex-wrap gap-4">
                                    <a href="/catalogs/toopulp-catalog.pdf" download target="_blank" rel="noreferrer">
                                        <button className="glow-btn group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-3"
                                            style={{ padding: "1rem 2.2rem", background: T.gradient, color: "#fff", fontSize: "1rem" }}>
                                            <Download size={18} />
                                            <span className="relative z-10">Download Free PDF</span>
                                            <span className="shimmer-sweep" />
                                        </button>
                                    </a>
                                    <Link to="/distributor">
                                        <button className="group flex items-center gap-2 rounded-full font-body font-semibold transition-all"
                                            style={{ padding: "1rem 2rem", border: "1px solid rgba(255,255,255,.12)", color: "rgba(255,255,255,.6)", background: "transparent" }}
                                            onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = `${T.accent}44`; el.style.color = T.accent; }}
                                            onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,.12)"; el.style.color = "rgba(255,255,255,.6)"; }}>
                                            Become Distributor <ArrowRight size={14} />
                                        </button>
                                    </Link>
                                </div>
                                <p className="mt-6 font-body text-xs" style={{ color: "rgba(255,255,255,.22)" }}>
                                    PDF · ~4 MB · Updated {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
                                </p>
                            </div>
                        </ScrollAnimator>

                        <ScrollAnimator animation="fadeRight">
                            <div className="flex items-center justify-center py-24 lg:py-32 lg:pl-12 lg:border-l" style={{ borderColor: "rgba(255,255,255,.07)" }}>
                                <TiltCard>
                                    <div className="relative rounded-3xl overflow-hidden"
                                        style={{ width: "min(340px,90vw)", aspectRatio: "3/4", background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)", boxShadow: "0 40px 80px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.07)", transform: "rotate(-3deg)" }}>
                                        <div className="tc-glare" />
                                        <div className="absolute inset-0" style={{ background: `linear-gradient(135deg,${T.accent}18 0%,transparent 60%)` }} />
                                        <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background: T.gradient }} />
                                        <div className="absolute inset-0 flex flex-col p-8">
                                            <div className="flex items-center gap-2 mb-auto">
                                                <Package size={14} style={{ color: T.accent }} />
                                                <span className="font-body text-xs uppercase tracking-[.2em]" style={{ color: T.accent }}>Product Catalog</span>
                                            </div>
                                            <div className="mt-auto">
                                                <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: "rgba(255,255,255,.3)" }}>JAVAJ Group</p>
                                                <h3 className="font-heading font-bold text-white mb-1" style={{ fontSize: "clamp(26px,5vw,40px)" }}>Too Pulp</h3>
                                                <p className="font-body text-sm" style={{ color: "rgba(255,255,255,.4)" }}>{info.tagline}</p>
                                                <div className="mt-8 space-y-2">
                                                    {[80, 60, 75, 45].map((w, i) => (
                                                        <div key={i} className="h-1.5 rounded-full" style={{ width: `${w}%`, background: `${T.accent}${i === 0 ? "99" : "33"}` }} />
                                                    ))}
                                                </div>
                                                <div className="mt-8 inline-flex items-center gap-2 rounded-full px-3 py-1.5"
                                                    style={{ background: `${T.accent}16`, border: `1px solid ${T.accent}2E` }}>
                                                    <span className="font-body text-xs font-semibold" style={{ color: T.accent }}>{new Date().getFullYear()} Edition</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pointer-events-none absolute -bottom-4 -right-4 font-heading font-bold opacity-[.07] select-none"
                                            style={{ fontSize: 100, color: T.accent, lineHeight: 1 }}>T</div>
                                    </div>
                                </TiltCard>
                            </div>
                        </ScrollAnimator>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════
          FINAL CTA
      ══════════════════════════════════════════════════════ */}
            <ScrollAnimator animation="fadeUp">
                <section className="relative py-36 overflow-hidden text-center" style={{ background: T.bg }}>
                    <div className="pointer-events-none absolute inset-0"
                        style={{ background: `radial-gradient(ellipse 60% 55% at 50% 50%,${T.accentDim} 0%,transparent 70%)` }} />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px"
                        style={{ background: `linear-gradient(90deg,transparent,${T.accent}33,transparent)` }} />
                    <div className="relative z-10 container mx-auto px-6">
                        <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{ color: T.accent }}>Partner With Us</p>
                        <h2 className="font-heading font-bold leading-tight mb-6 text-white" style={{ fontSize: "clamp(38px,6vw,80px)" }}>
                            Bring{" "}
                            <span style={{ background: T.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Too Pulp</span>
                            {" "}to<br />your market
                        </h2>
                        <p className="font-body text-lg max-w-lg mx-auto mb-12" style={{ color: "rgba(255,255,255,.4)" }}>
                            Join the Javaj distributor network and bring real fruit refreshment to your region.
                        </p>
                        <Link to="/distributor">
                            <button className="glow-btn group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2 mx-auto"
                                style={{ padding: "1.1rem 2.8rem", background: T.gradient, color: "#fff", fontSize: "1.05rem" }}>
                                <Zap size={18} />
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

export default TooPulpPage;