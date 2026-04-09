import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Download, Zap, Shield, Leaf, ArrowRight,
  ChevronRight, FileText, Package, Star, Flame,
} from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import ScrollAnimator from "@/components/ScrollAnimator";
import { products, brandInfo } from "@/data/products";

/* ══════════════════════════════════════════════════════
   MAXVOLT FLAVOR DATA
   Replace `image` paths with your actual flavor can images.
   Falls back to brandPs[index] product images if not set.
══════════════════════════════════════════════════════ */
const FLAVORS = [
  {
    id:          "spark-lime",
    name:        "Spark Lime",
    tagline:     "The Original Charge",
    description: "Crisp citrus cut with our signature electric lime — the one that started it all. Pure voltage in every sip.",
    color:       "#C7F000",
    colorDim:    "rgba(199,240,0,.14)",
    colorGlow:   "rgba(199,240,0,.32)",
    gradient:    "linear-gradient(135deg,#C7F000 0%,#7FA800 100%)",
    bgTint:      "rgba(199,240,0,.05)",
    intensity:   82,
    tags:        ["Citrus","Electric","Crisp"],
    mood:        "FOCUS",
    /* Replace with: import sparkLimeImg from "@/assets/maxvolt-spark-lime.png" */
    image:       "/images/maxvolt-spark-lime.png",
  },
  {
    id:          "jira-cola",
    name:        "Jira Cola",
    tagline:     "Dark Energy. Deeper Hit.",
    description: "Earthy cumin depth meets bold cola fizz — an unexpectedly powerful fusion that wakes up every sense.",
    color:       "#E8833A",
    colorDim:    "rgba(232,131,58,.14)",
    colorGlow:   "rgba(232,131,58,.32)",
    gradient:    "linear-gradient(135deg,#E8833A 0%,#7A2800 100%)",
    bgTint:      "rgba(232,131,58,.05)",
    intensity:   95,
    tags:        ["Cola","Earthy","Bold"],
    mood:        "POWER",
    image:       "/images/maxvolt-jira-cola.png",
  },
  {
    id:          "jaljeera-lemonade",
    name:        "Jaljeera Lemonade",
    tagline:     "Tangy. Spiced. Alive.",
    description: "A riot of jaljeera spice sliced through with bright lemonade — where ancient refreshment meets modern energy.",
    color:       "#F0D000",
    colorDim:    "rgba(240,208,0,.14)",
    colorGlow:   "rgba(240,208,0,.32)",
    gradient:    "linear-gradient(135deg,#F0D000 0%,#9A7A00 100%)",
    bgTint:      "rgba(240,208,0,.05)",
    intensity:   74,
    tags:        ["Tangy","Spiced","Zesty"],
    mood:        "REFRESH",
    image:       "/images/maxvolt-jaljeera-lemonade.png",
  },
] as const;

type FlavorIndex = 0 | 1 | 2;

/* ── Theme (Maxvolt hardcoded) ── */
const T = {
  accent:    "#C7F000",
  accentDim: "rgba(199,240,0,.14)",
  accentGlow:"rgba(199,240,0,.28)",
  bg:        "#111111",
  surface:   "#181818",
  gradient:  "linear-gradient(135deg,#C7F000 0%,#8DB800 100%)",
};

/* ══════════════════════════════════════════════════════
   SHARED COMPONENTS
══════════════════════════════════════════════════════ */

/* 3-D Tilt Card */
const TiltCard = ({ children, className="", style={} }: { children:React.ReactNode; className?:string; style?:React.CSSProperties }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e:React.MouseEvent<HTMLDivElement>) => {
    const el=ref.current; if(!el||window.matchMedia("(hover:none)").matches) return;
    const r=el.getBoundingClientRect();
    const rx=((e.clientY-r.top-r.height/2)/r.height)*-10;
    const ry=((e.clientX-r.left-r.width/2)/r.width)*10;
    el.style.transform=`perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.025,1.025,1.025)`;
    el.style.transition="transform .07s linear";
    const g=el.querySelector<HTMLElement>(".tc-glare");
    if(g){g.style.opacity="1";g.style.left=`${e.clientX-r.left}px`;g.style.top=`${e.clientY-r.top}px`;}
  },[]);
  const onLeave = useCallback(()=>{
    const el=ref.current; if(!el) return;
    el.style.transform="perspective(1100px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    el.style.transition="transform .55s cubic-bezier(.23,1,.32,1)";
    const g=el.querySelector<HTMLElement>(".tc-glare"); if(g) g.style.opacity="0";
  },[]);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      className={className} style={{transformStyle:"preserve-3d",willChange:"transform",...style}}>
      {children}
    </div>
  );
};

/* Animated counter */
const Counter = ({end,suffix=""}:{end:number;suffix?:string}) => {
  const [v,setV]=useState(0); const [go,setGo]=useState(false);
  const ref=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const ob=new IntersectionObserver(([e])=>{if(e.isIntersecting&&!go)setGo(true);},{threshold:.5});
    if(ref.current)ob.observe(ref.current); return()=>ob.disconnect();
  },[go]);
  useEffect(()=>{
    if(!go)return; let t0:number; const D=2000;
    const tick=(now:number)=>{
      if(!t0)t0=now; const p=Math.min((now-t0)/D,1); const ease=1-Math.pow(1-p,4);
      setV(Math.round(ease*end)); if(p<1)requestAnimationFrame(tick);
    }; requestAnimationFrame(tick);
  },[go,end]);
  return <span ref={ref}>{v}{suffix}</span>;
};

/* Marquee */
const Marquee = ({items,accent}:{items:string[];accent:string}) => {
  const rep=[...items,...items,...items];
  return (
    <div className="overflow-hidden select-none" style={{background:"rgba(255,255,255,.025)",borderTop:"1px solid rgba(255,255,255,.06)",borderBottom:"1px solid rgba(255,255,255,.06)"}}>
      <div style={{display:"flex",animation:"marqueeScroll 22s linear infinite",width:"max-content"}}>
        {rep.map((item,i)=>(
          <span key={i} className="flex items-center gap-4 px-8 py-4 font-body text-sm font-semibold uppercase tracking-[.18em] whitespace-nowrap"
            style={{color:i%2===0?"rgba(255,255,255,.4)":accent}}>
            {item}
            <span style={{width:4,height:4,borderRadius:"50%",background:accent,opacity:.55,flexShrink:0}}/>
          </span>
        ))}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════
   PAGE
══════════════════════════════════════════════════════ */
const MaxvoltPage = () => {
  const info    = brandInfo["maxvolt"];
  const brandPs = products.filter(p=>p.brand==="maxvolt");

  /* Flavor state */
  const [fi,setFi]           = useState<FlavorIndex>(0);
  const [imgVisible,setImgV] = useState(true);
  const [bgVisible,setBgV]   = useState(true);
  const flavor               = FLAVORS[fi];

  /* Hero can image — use flavor image, fall back to product image */
  const heroImg = flavor.image || brandPs[fi % brandPs.length]?.image || brandPs[0]?.image;

  /* Switch flavor with crossfade */
  const pickFlavor = (i:FlavorIndex) => {
    if(i===fi) return;
    setImgV(false); setBgV(false);
    setTimeout(()=>{ setFi(i); setImgV(true); setBgV(true); }, 320);
  };

  /* Mouse parallax */
  const [mouse,setMouse]=useState({x:.5,y:.5});
  useEffect(()=>{
    const fn=(e:MouseEvent)=>setMouse({x:e.clientX/window.innerWidth,y:e.clientY/window.innerHeight});
    window.addEventListener("mousemove",fn,{passive:true});
    return()=>window.removeEventListener("mousemove",fn);
  },[]);
  const orb=(fx:number,fy:number)=>({transform:`translate(${(mouse.x-.5)*fx}px,${(mouse.y-.5)*fy}px)`,transition:"transform .15s ease-out"});

  const MARQUEE = ["Maxvolt","Premium Quality","Energy Redefined","Zero Compromise","Max Performance","100% Natural","Crafted to Last","Feel the Charge"];
  const FEATURES = [
    {icon:<Zap size={22}/>,   title:"Instant Energy Boost",  desc:"Engineered formulation that kicks in within minutes and sustains for hours without the crash."},
    {icon:<Shield size={22}/>,title:"Zero Crash Formula",     desc:"No sugar spikes. Clean energy that fades gently so you stay in full control."},
    {icon:<Leaf size={22}/>,  title:"Natural Ingredients",    desc:"Every ingredient sourced responsibly — no artificial colours, no compromises whatsoever."},
    {icon:<Star size={22}/>,  title:"Precision Crafted",      desc:"Each batch undergoes rigorous quality testing before it reaches your hands."},
  ];

  return (
    <Layout>

      {/* ── Global styles ── */}
      <style>{`
        @keyframes marqueeScroll{0%{transform:translateX(0)}100%{transform:translateX(-33.333%)}}
        @keyframes heroReveal{from{opacity:0;transform:translateY(50px) skewY(3deg)}to{opacity:1;transform:translateY(0) skewY(0)}}
        @keyframes fadeLeft{from{opacity:0;transform:translateX(-50px)}to{opacity:1;transform:translateX(0)}}
        @keyframes fadeRight{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:translateX(0)}}
        @keyframes floatCan{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-20px) rotate(2deg)}}
        @keyframes spinRing{to{transform:rotate(360deg)}}
        @keyframes pulseAccent{0%,100%{opacity:.4}50%{opacity:.8}}
        @keyframes glowPulse{
          0%,100%{box-shadow:0 0 28px ${flavor.colorGlow},0 0 80px ${flavor.colorDim}}
          50%{box-shadow:0 0 54px ${flavor.colorGlow},0 0 150px ${flavor.colorDim}}
        }
        @keyframes shimmerSweep{0%{transform:translateX(-130%) skewX(-12deg)}100%{transform:translateX(230%) skewX(-12deg)}}
        @keyframes lineExpand{from{transform:scaleX(0);transform-origin:left}to{transform:scaleX(1)}}
        @keyframes barFill{from{width:0}to{width:var(--bar-w)}}
        @keyframes fadeScaleIn{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:scale(1)}}

        .hr1{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .05s both}
        .hr2{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .2s  both}
        .hr3{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .35s both}
        .hr4{animation:fadeLeft   .9s cubic-bezier(.16,1,.3,1) .48s both}
        .hr5{animation:fadeLeft   .9s cubic-bezier(.16,1,.3,1) .6s  both}
        .hv {animation:fadeRight  1s  cubic-bezier(.16,1,.3,1) .3s  both}

        .can-float{animation:floatCan 4.5s ease-in-out infinite}
        .ring-spin {animation:spinRing 26s linear infinite}
        .ring-spin2{animation:spinRing 18s linear infinite reverse}
        .glow-btn  {animation:glowPulse 3s ease-in-out infinite}

        .tc-glare{position:absolute;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.11) 0%,transparent 70%);transform:translate(-50%,-50%);pointer-events:none;opacity:0;transition:opacity .3s;z-index:30}
        .shimmer-sweep{position:absolute;inset:0;overflow:hidden;pointer-events:none}
        .shimmer-sweep::after{content:'';position:absolute;top:0;left:0;width:60px;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.14),transparent);animation:shimmerSweep 3s ease-in-out infinite}
        .grid-dots{background-image:radial-gradient(circle,rgba(255,255,255,.055) 1px,transparent 1px);background-size:28px 28px}
        .diag-clip{clip-path:polygon(0 0,100% 0,100% 88%,0 100%)}
        .diag-clip-inv{clip-path:polygon(0 4%,100% 0,100% 100%,0 100%)}
        .flavor-img-wrap{transition:opacity .32s ease,transform .32s cubic-bezier(.16,1,.3,1)}
        .flavor-bg-fade{transition:background .55s ease,box-shadow .55s ease}
      `}</style>

      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <section className="diag-clip relative overflow-hidden pb-40" style={{background:"#111111",minHeight:"100vh"}}>

        {/* Grain */}
        <div className="pointer-events-none absolute inset-0 opacity-[.04]"
          style={{backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)'/%3E%3C/svg%3E")`}}/>
        <div className="grid-dots pointer-events-none absolute inset-0"/>

        {/* Parallax orbs — color follows selected flavor */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute rounded-full flavor-bg-fade" style={{width:850,height:850,top:"-25%",left:"-15%",background:`radial-gradient(circle,${flavor.colorDim} 0%,transparent 68%)`,...orb(18,12)}}/>
          <div className="absolute rounded-full flavor-bg-fade" style={{width:650,height:650,bottom:"-22%",right:"-12%",background:`radial-gradient(circle,${flavor.colorDim} 0%,transparent 68%)`,...orb(-14,-9)}}/>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 lg:px-14 grid lg:grid-cols-2 gap-16 items-center"
          style={{minHeight:"100vh",paddingTop:"7rem",paddingBottom:"5rem"}}>

          {/* LEFT */}
          <div>
            <div className="hr1 mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 border font-body text-xs uppercase tracking-[.22em]"
              style={{borderColor:`${T.accent}33`,background:`${T.accent}0D`,color:T.accent}}>
              <span className="h-2 w-2 rounded-full flex-shrink-0" style={{background:T.accent,animation:"pulseAccent 2s ease-in-out infinite"}}/>
              Maxvolt · Premium Energy
            </div>

            <div className="overflow-hidden mb-1">
              <h1 className="hr2 font-heading font-bold leading-[.92] tracking-tight text-white"
                style={{fontSize:"clamp(62px,9.5vw,118px)"}}>
                Maxvolt
              </h1>
            </div>
            <div className="overflow-hidden mb-8">
              <h2 className="hr3 font-heading font-bold leading-[.96] tracking-tight"
                style={{fontSize:"clamp(22px,3.5vw,42px)",background:T.gradient,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>
                {info.tagline}
              </h2>
            </div>

            <p className="hr4 font-body text-lg leading-relaxed max-w-md mb-10"
              style={{color:"rgba(255,255,255,.48)"}}>
              {info.description}
            </p>

            <div className="hr4 mb-10 h-[2px] w-20 rounded-full" style={{background:T.gradient}}/>

            <div className="hr5 flex flex-wrap gap-4">
              <a href="#flavours">
                <button className="glow-btn group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2"
                  style={{padding:".9rem 2rem",background:T.gradient,color:"#111",boxShadow:`0 0 0 1px ${T.accent}55`}}>
                  <span className="relative z-10 flex items-center gap-2">Pick Your Flavour <ArrowRight size={16} className="transition-transform group-hover:translate-x-1"/></span>
                  <span className="shimmer-sweep"/>
                </button>
              </a>
              <a href="#catalog">
                <button className="group flex items-center gap-2 rounded-full font-body font-semibold transition-all"
                  style={{padding:".9rem 2rem",border:"1px solid rgba(255,255,255,.12)",color:"rgba(255,255,255,.7)",background:"rgba(255,255,255,.04)"}}
                  onMouseEnter={e=>{const el=e.currentTarget;el.style.borderColor=`${T.accent}44`;el.style.color=T.accent;el.style.background=`${T.accent}0D`;}}
                  onMouseLeave={e=>{const el=e.currentTarget;el.style.borderColor="rgba(255,255,255,.12)";el.style.color="rgba(255,255,255,.7)";el.style.background="rgba(255,255,255,.04)";}}>
                  <Download size={15}/>Download Catalog
                </button>
              </a>
            </div>
          </div>

          {/* RIGHT — hero can, driven by selected flavor */}
          <div className="hv relative flex items-center justify-center" style={{minHeight:520}}>
            <div className="ring-spin pointer-events-none absolute rounded-full flavor-bg-fade"
              style={{width:480,height:480,border:`1px dashed ${flavor.color}25`}}/>
            <div className="ring-spin2 pointer-events-none absolute rounded-full flavor-bg-fade"
              style={{width:400,height:400,border:`1px dashed ${flavor.color}15`}}/>
            <div className="pointer-events-none absolute rounded-full flavor-bg-fade"
              style={{width:420,height:420,background:`radial-gradient(circle,${flavor.colorGlow} 0%,transparent 68%)`}}/>

            {/* Can image with crossfade */}
            <div className="can-float relative z-10">
              <img src={heroImg} alt={`Maxvolt ${flavor.name}`}
                className="object-contain flavor-img-wrap"
                style={{
                  height:"clamp(300px,45vw,520px)",width:"auto",
                  filter:`drop-shadow(0 20px 60px ${flavor.colorGlow}) drop-shadow(0 4px 20px rgba(0,0,0,.8))`,
                  opacity:imgVisible?1:0,
                  transform:imgVisible?"scale(1)":"scale(.93)",
                }}/>
            </div>

            {/* Flavor name badge — updates with selection */}
            <div className="absolute top-10 right-0 rounded-2xl px-4 py-3 font-body flavor-bg-fade"
              style={{background:"rgba(255,255,255,.05)",backdropFilter:"blur(16px)",border:`1px solid ${flavor.color}33`}}>
              <p className="text-xs uppercase tracking-wider mb-0.5" style={{color:"rgba(255,255,255,.4)"}}>Selected</p>
              <p className="font-heading font-bold text-base" style={{color:flavor.color}}>{flavor.name}</p>
            </div>
            <div className="absolute bottom-16 left-0 lg:-left-2 rounded-2xl px-4 py-3 font-body"
              style={{background:"rgba(255,255,255,.05)",backdropFilter:"blur(16px)",border:"1px solid rgba(255,255,255,.1)"}}>
              <p className="text-xs uppercase tracking-wider mb-0.5" style={{color:"rgba(255,255,255,.4)"}}>Formula</p>
              <p className="font-body font-semibold text-sm text-white">Zero Sugar · Natural</p>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
          style={{background:"linear-gradient(to bottom,transparent,#111111)"}}/>
      </section>

      {/* ══════════════════════════════════════════════════════
          MARQUEE
      ══════════════════════════════════════════════════════ */}
      <div style={{background:"#111111"}}>
        <Marquee items={MARQUEE} accent={T.accent}/>
      </div>

      {/* ══════════════════════════════════════════════════════
          FLAVOURS  ← NEW SECTION
      ══════════════════════════════════════════════════════ */}
      <section id="flavours" className="relative py-28 overflow-hidden" style={{background:"#111111"}}>

        {/* Ambient glow follows selected flavor */}
        <div className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{background:`radial-gradient(ellipse 65% 55% at 50% 50%,${flavor.colorDim} 0%,transparent 70%)`}}/>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{background:`linear-gradient(90deg,transparent,${flavor.color}44,transparent)`}}/>

        <div className="relative z-10 container mx-auto px-6 lg:px-14">

          {/* Section header */}
          <ScrollAnimator>
            <div className="text-center mb-20">
              <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{color:T.accent}}>Choose Your Edge</p>
              <h2 className="font-heading font-bold leading-tight" style={{fontSize:"clamp(38px,5.5vw,72px)"}}>
                <span style={{background:T.gradient,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Three Flavours.</span>
                {" "}<span className="text-white">One Standard.</span>
              </h2>
              <p className="font-body text-lg mt-4 max-w-lg mx-auto" style={{color:"rgba(255,255,255,.38)"}}>
                Click a flavour to preview it — and watch the whole page come alive.
              </p>
            </div>
          </ScrollAnimator>

          {/* ── Interactive layout: left = big can showcase, right = flavor cards ── */}
          <div className="grid lg:grid-cols-[1fr_420px] gap-8 lg:gap-12 items-center">

            {/* LEFT: Large can showcase */}
            <ScrollAnimator animation="fadeLeft">
              <TiltCard>
                <div className="relative rounded-3xl overflow-hidden flex items-center justify-center flavor-bg-fade"
                  style={{
                    height:"clamp(400px,55vw,600px)",
                    background:`linear-gradient(145deg,${flavor.bgTint} 0%,rgba(255,255,255,.02) 60%,transparent 100%)`,
                    border:`1px solid ${flavor.color}22`,
                    boxShadow:`0 0 0 1px rgba(255,255,255,.04),0 40px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.06)`,
                    transition:"border-color .5s,box-shadow .5s",
                  }}>
                  <div className="tc-glare"/>

                  {/* Top accent */}
                  <div className="absolute inset-x-0 top-0 h-[2px] flavor-bg-fade"
                    style={{background:`linear-gradient(90deg,transparent,${flavor.color},transparent)`}}/>

                  {/* Corner glows */}
                  <div className="pointer-events-none absolute top-0 right-0 h-48 w-48 flavor-bg-fade"
                    style={{background:`radial-gradient(circle at 100% 0%,${flavor.colorDim},transparent 70%)`}}/>
                  <div className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 flavor-bg-fade"
                    style={{background:`radial-gradient(circle at 0% 100%,${flavor.colorDim},transparent 70%)`}}/>

                  {/* Can */}
                  <div className="can-float relative z-10">
                    <img src={heroImg} alt={`Maxvolt ${flavor.name}`}
                      className="object-contain"
                      style={{
                        height:"clamp(260px,38vw,440px)",width:"auto",
                        filter:`drop-shadow(0 24px 60px ${flavor.colorGlow}) drop-shadow(0 6px 20px rgba(0,0,0,.75))`,
                        opacity:imgVisible?1:0,
                        transform:imgVisible?"scale(1) translateY(0)":"scale(.9) translateY(20px)",
                        transition:"opacity .35s ease,transform .35s cubic-bezier(.16,1,.3,1)",
                      }}/>
                  </div>

                  {/* Flavour label overlay */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                    <div style={{opacity:imgVisible?1:0,transform:imgVisible?"translateY(0)":"translateY(10px)",transition:"all .35s ease"}}>
                      <p className="font-body text-xs uppercase tracking-[.2em] mb-1" style={{color:"rgba(255,255,255,.35)"}}>
                        Maxvolt
                      </p>
                      <p className="font-heading font-bold text-2xl text-white">{flavor.name}</p>
                      <p className="font-body text-sm mt-1" style={{color:flavor.color}}>{flavor.tagline}</p>
                    </div>
                    {/* Mood badge */}
                    <div className="rounded-full px-3 py-1.5 font-body text-xs font-bold tracking-widest"
                      style={{background:flavor.color,color:"#111"}}>
                      {flavor.mood}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </ScrollAnimator>

            {/* RIGHT: Flavor selector cards (vertical stack) */}
            <ScrollAnimator animation="fadeRight">
              <div className="flex flex-col gap-4">
                {FLAVORS.map((f,i) => {
                  const isActive = i===fi;
                  return (
                    <button
                      key={f.id}
                      onClick={()=>pickFlavor(i as FlavorIndex)}
                      className="group text-left w-full rounded-2xl overflow-hidden transition-all duration-400"
                      style={{
                        background:isActive?`${f.bgTint}`:"rgba(255,255,255,.025)",
                        border:`1px solid ${isActive?f.color+"55":"rgba(255,255,255,.07)"}`,
                        boxShadow:isActive?`0 12px 40px rgba(0,0,0,.5),0 0 0 1px ${f.color}22`:"none",
                        transform:isActive?"scale(1.02)":"scale(1)",
                        transition:"all .4s cubic-bezier(.16,1,.3,1)",
                      }}>

                      {/* Top bar */}
                      <div className="h-[2px] w-full transition-all duration-500"
                        style={{background:isActive?`linear-gradient(90deg,${f.color},transparent)`:"transparent"}}/>

                      <div className="p-5 flex items-start gap-4">

                        {/* Color dot */}
                        <div className="flex-shrink-0 mt-1 rounded-full transition-all duration-400"
                          style={{
                            width:12, height:12,
                            background:f.color,
                            boxShadow:isActive?`0 0 12px ${f.colorGlow},0 0 24px ${f.colorDim}`:"none",
                            transform:isActive?"scale(1.3)":"scale(1)",
                          }}/>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h3 className="font-heading font-bold text-lg transition-colors duration-300"
                              style={{color:isActive?f.color:"rgba(255,255,255,.75)"}}>
                              {f.name}
                            </h3>
                            {/* Intensity badge */}
                            <span className="font-body text-xs font-semibold rounded-full px-2 py-0.5 flex-shrink-0 transition-all duration-300"
                              style={{background:isActive?`${f.color}22`:"rgba(255,255,255,.05)",color:isActive?f.color:"rgba(255,255,255,.35)",border:`1px solid ${isActive?f.color+"33":"rgba(255,255,255,.06)"}`}}>
                              {f.intensity}% charge
                            </span>
                          </div>
                          <p className="font-body text-xs mb-3" style={{color:"rgba(255,255,255,.38)"}}>
                            {f.tagline}
                          </p>

                          {/* Intensity bar */}
                          <div className="h-1 rounded-full mb-3 overflow-hidden" style={{background:"rgba(255,255,255,.08)"}}>
                            <div className="h-full rounded-full transition-all duration-700"
                              style={{width:isActive?`${f.intensity}%`:"0%",background:f.gradient}}/>
                          </div>

                          {/* Expanded description + tags — only when active */}
                          <div className="overflow-hidden transition-all duration-500"
                            style={{maxHeight:isActive?120:0,opacity:isActive?1:0}}>
                            <p className="font-body text-xs leading-relaxed mb-3" style={{color:"rgba(255,255,255,.45)"}}>
                              {f.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {f.tags.map(t=>(
                                <span key={t} className="font-body text-[10px] font-semibold uppercase tracking-wider rounded-full px-2.5 py-1"
                                  style={{background:`${f.color}18`,color:f.color,border:`1px solid ${f.color}2E`}}>
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Arrow */}
                        <ChevronRight size={16} className="flex-shrink-0 mt-1 transition-all duration-300"
                          style={{color:isActive?f.color:"rgba(255,255,255,.2)",transform:isActive?"rotate(90deg)":"rotate(0deg)"}}/>
                      </div>
                    </button>
                  );
                })}

                {/* Hint text */}
                <p className="font-body text-xs text-center pt-2" style={{color:"rgba(255,255,255,.2)"}}>
                  ↑ Click any flavour to preview
                </p>
              </div>
            </ScrollAnimator>

          </div>

          {/* ── Bottom: 3 flavor mini-cards (mobile alt view) ── */}
          <div className="mt-16 grid grid-cols-3 gap-4 lg:hidden">
            {FLAVORS.map((f,i)=>(
              <button key={f.id} onClick={()=>pickFlavor(i as FlavorIndex)}
                className="rounded-2xl p-4 text-center transition-all duration-300"
                style={{background:i===fi?`${f.bgTint}`:"rgba(255,255,255,.03)",border:`1px solid ${i===fi?f.color+"44":"rgba(255,255,255,.07)"}`}}>
                <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{background:f.color,boxShadow:i===fi?`0 0 10px ${f.colorGlow}`:"none"}}/>
                <p className="font-heading font-bold text-xs" style={{color:i===fi?f.color:"rgba(255,255,255,.55)"}}>{f.name}</p>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATS
      ══════════════════════════════════════════════════════ */}
      <section style={{background:"#111111"}} className="py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{background:`linear-gradient(90deg,transparent,${T.accent}33,transparent)`}}/>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none opacity-[.022]">
          <span className="font-heading font-bold text-white leading-none" style={{fontSize:"28vw"}}>M</span>
        </div>
        <div className="relative z-10 container mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              {val:500,sfx:"ml",  label:"Per Serving"},
              {val:200,sfx:"mg",  label:"Natural Caffeine"},
              {val:0,  sfx:"g",   label:"Added Sugar"},
              {val:12, sfx:"+",   label:"Active Nutrients"},
            ].map((s,i)=>(
              <div key={i} className="group relative rounded-2xl p-7 overflow-hidden cursor-default"
                style={{background:"rgba(255,255,255,.025)",border:"1px solid rgba(255,255,255,.06)",transition:"all .3s ease"}}
                onMouseEnter={e=>{const el=e.currentTarget as HTMLElement;el.style.background=`${T.accent}10`;el.style.borderColor=`${T.accent}33`;el.style.transform="translateY(-5px)";el.style.boxShadow="0 16px 40px rgba(0,0,0,.5)";}}
                onMouseLeave={e=>{const el=e.currentTarget as HTMLElement;el.style.background="rgba(255,255,255,.025)";el.style.borderColor="rgba(255,255,255,.06)";el.style.transform="translateY(0)";el.style.boxShadow="none";}}>
                <div className="font-heading font-bold mb-1" style={{fontSize:"clamp(34px,4vw,52px)",color:T.accent}}>
                  <Counter end={s.val} suffix={s.sfx}/>
                </div>
                <p className="font-body text-sm" style={{color:"rgba(255,255,255,.38)"}}>{s.label}</p>
                <div className="pointer-events-none absolute bottom-0 right-0 h-20 w-20 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{background:`radial-gradient(circle at 100% 100%,${T.accentGlow},transparent 70%)`}}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          FEATURES
      ══════════════════════════════════════════════════════ */}
      <section className="diag-clip-inv relative overflow-hidden py-32" style={{background:"#181818"}}>
        <div className="pointer-events-none absolute inset-0 opacity-[.03]"
          style={{backgroundImage:"linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)",backgroundSize:"56px 56px"}}/>
        <div className="relative z-10 container mx-auto px-6 lg:px-14">
          <ScrollAnimator>
            <div className="mb-20 lg:flex lg:items-end lg:justify-between gap-12">
              <div>
                <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{color:T.accent}}>Why Maxvolt</p>
                <h2 className="font-heading font-bold leading-[1.02]" style={{fontSize:"clamp(36px,5vw,64px)"}}>
                  <span className="text-white">Built different. </span>
                  <span style={{background:T.gradient,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Performs different.</span>
                </h2>
              </div>
              <div className="mt-6 lg:mt-0 flex-shrink-0">
                <div className="h-[2px] w-24 lg:w-44 rounded-full" style={{background:T.gradient}}/>
              </div>
            </div>
          </ScrollAnimator>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-7">
            {FEATURES.map((f,i)=>(
              <ScrollAnimator key={i} delay={i*.12}>
                <TiltCard>
                  <div className="group relative rounded-2xl p-8 overflow-hidden h-full"
                    style={{background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",transition:"border-color .35s,box-shadow .35s"}}
                    onMouseEnter={e=>{const el=e.currentTarget;el.style.borderColor=`${T.accent}33`;el.style.boxShadow="0 24px 56px rgba(0,0,0,.45)";}}
                    onMouseLeave={e=>{const el=e.currentTarget;el.style.borderColor="rgba(255,255,255,.07)";el.style.boxShadow="none";}}>
                    <div className="tc-glare"/>
                    <div className="absolute top-5 right-6 font-heading font-bold text-5xl select-none" style={{color:"rgba(255,255,255,.04)"}}>{String(i+1).padStart(2,"0")}</div>
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{background:`${T.accent}16`,border:`1px solid ${T.accent}2E`,color:T.accent}}>
                      {f.icon}
                    </div>
                    <h3 className="font-heading font-bold text-xl text-white mb-3">{f.title}</h3>
                    <p className="font-body text-sm leading-relaxed" style={{color:"rgba(255,255,255,.42)"}}>{f.desc}</p>
                    <div className="mt-6 h-[1px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{background:`linear-gradient(90deg,${T.accent},transparent)`}}/>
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
      <section id="products" className="relative py-32 overflow-hidden" style={{background:"#111111"}}>
        <div className="pointer-events-none absolute inset-0" style={{background:`radial-gradient(ellipse 70% 50% at 50% 50%,${T.accentDim} 0%,transparent 70%)`}}/>
        <div className="relative z-10 container mx-auto px-6 lg:px-14">
          <ScrollAnimator>
            <div className="text-center mb-20">
              <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{color:T.accent}}>The Lineup</p>
              <h2 className="font-heading font-bold leading-tight mb-4" style={{fontSize:"clamp(36px,5.5vw,68px)"}}>
                <span style={{background:T.gradient,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Maxvolt</span>{" "}
                <span className="text-white">Products</span>
              </h2>
              <p className="font-body text-lg max-w-xl mx-auto" style={{color:"rgba(255,255,255,.38)"}}>
                Every variant crafted for a specific performance moment. Find your formula.
              </p>
            </div>
          </ScrollAnimator>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {brandPs.map((product,i)=>(
              <ScrollAnimator key={product.id} delay={i*.13}>
                <ProductCard product={product}/>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CATALOG DOWNLOAD
      ══════════════════════════════════════════════════════ */}
      <section id="catalog" className="relative overflow-hidden" style={{background:"#181818"}}>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{background:`linear-gradient(90deg,transparent,${T.accent}44,transparent)`}}/>
        <div className="relative z-10 container mx-auto px-6 lg:px-14">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch">

            <ScrollAnimator animation="fadeLeft">
              <div className="py-24 lg:py-32 lg:pr-16 flex flex-col justify-center">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 w-fit font-body text-xs uppercase tracking-[.2em]"
                  style={{background:`${T.accent}14`,border:`1px solid ${T.accent}2E`,color:T.accent}}>
                  <FileText size={13}/>Product Catalog
                </div>
                <h2 className="font-heading font-bold leading-[1.02] mb-6" style={{fontSize:"clamp(34px,5vw,60px)"}}>
                  <span className="text-white">Everything </span>
                  <span style={{background:T.gradient,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Maxvolt</span>
                  <span className="text-white">, one document.</span>
                </h2>
                <p className="font-body text-lg leading-relaxed mb-8" style={{color:"rgba(255,255,255,.42)"}}>
                  Full product specs, ingredient breakdowns, nutritional tables, SKU lists,
                  and distributor pricing — packaged in a single polished PDF.
                </p>
                <ul className="mb-10 space-y-3">
                  {["Complete SKU reference & barcodes","Nutritional facts per variant","Distributor & retail pricing tiers","Brand guidelines & usage notes"].map(item=>(
                    <li key={item} className="flex items-center gap-3 font-body text-sm" style={{color:"rgba(255,255,255,.55)"}}>
                      <ChevronRight size={14} style={{color:T.accent,flexShrink:0}}/>{item}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-4">
                  <a href="/catalogs/maxvolt-catalog.pdf" download target="_blank" rel="noreferrer">
                    <button className="glow-btn group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-3"
                      style={{padding:"1rem 2.2rem",background:T.gradient,color:"#111111",fontSize:"1rem"}}>
                      <Download size={18}/>
                      <span className="relative z-10">Download Free PDF</span>
                      <span className="shimmer-sweep"/>
                    </button>
                  </a>
                  <Link to="/distributor">
                    <button className="group flex items-center gap-2 rounded-full font-body font-semibold transition-all"
                      style={{padding:"1rem 2rem",border:"1px solid rgba(255,255,255,.12)",color:"rgba(255,255,255,.6)",background:"transparent"}}
                      onMouseEnter={e=>{const el=e.currentTarget;el.style.borderColor=`${T.accent}44`;el.style.color=T.accent;}}
                      onMouseLeave={e=>{const el=e.currentTarget;el.style.borderColor="rgba(255,255,255,.12)";el.style.color="rgba(255,255,255,.6)";}}>
                      Become Distributor <ArrowRight size={14}/>
                    </button>
                  </Link>
                </div>
                <p className="mt-6 font-body text-xs" style={{color:"rgba(255,255,255,.22)"}}>
                  PDF · ~4 MB · Updated {new Date().toLocaleDateString("en-IN",{month:"long",year:"numeric"})}
                </p>
              </div>
            </ScrollAnimator>

            <ScrollAnimator animation="fadeRight">
              <div className="flex items-center justify-center py-24 lg:py-32 lg:pl-12 lg:border-l" style={{borderColor:"rgba(255,255,255,.07)"}}>
                <TiltCard>
                  <div className="relative rounded-3xl overflow-hidden"
                    style={{width:"min(340px,90vw)",aspectRatio:"3/4",background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.08)",boxShadow:"0 40px 80px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.07)",transform:"rotate(-3deg)"}}>
                    <div className="tc-glare"/>
                    <div className="absolute inset-0" style={{background:`linear-gradient(135deg,${T.accent}18 0%,transparent 60%)`}}/>
                    <div className="absolute inset-x-0 top-0 h-[2px]" style={{background:T.gradient}}/>
                    <div className="absolute inset-0 flex flex-col p-8">
                      <div className="flex items-center gap-2 mb-auto">
                        <Package size={14} style={{color:T.accent}}/>
                        <span className="font-body text-xs uppercase tracking-[.2em]" style={{color:T.accent}}>Product Catalog</span>
                      </div>
                      <div className="mt-auto">
                        <p className="font-body text-xs uppercase tracking-widest mb-2" style={{color:"rgba(255,255,255,.3)"}}>JAVAJ Group</p>
                        <h3 className="font-heading font-bold text-white mb-1" style={{fontSize:"clamp(28px,5vw,42px)"}}>Maxvolt</h3>
                        <p className="font-body text-sm" style={{color:"rgba(255,255,255,.4)"}}>{info.tagline}</p>
                        <div className="mt-8 space-y-2">
                          {[80,60,75,45].map((w,i)=>(
                            <div key={i} className="h-1.5 rounded-full" style={{width:`${w}%`,background:`${T.accent}${i===0?"99":"33"}`}}/>
                          ))}
                        </div>
                        <div className="mt-8 inline-flex items-center gap-2 rounded-full px-3 py-1.5"
                          style={{background:`${T.accent}16`,border:`1px solid ${T.accent}2E`}}>
                          <span className="font-body text-xs font-semibold" style={{color:T.accent}}>{new Date().getFullYear()} Edition</span>
                        </div>
                      </div>
                    </div>
                    <div className="pointer-events-none absolute -bottom-4 -right-4 font-heading font-bold opacity-[.07] select-none"
                      style={{fontSize:100,color:T.accent,lineHeight:1}}>M</div>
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
        <section className="relative py-36 overflow-hidden text-center" style={{background:"#111111"}}>
          <div className="pointer-events-none absolute inset-0" style={{background:`radial-gradient(ellipse 60% 55% at 50% 50%,${T.accentDim} 0%,transparent 70%)`}}/>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{background:`linear-gradient(90deg,transparent,${T.accent}33,transparent)`}}/>
          <div className="relative z-10 container mx-auto px-6">
            <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{color:T.accent}}>Partner With Us</p>
            <h2 className="font-heading font-bold leading-tight mb-6 text-white" style={{fontSize:"clamp(38px,6vw,80px)"}}>
              Bring{" "}
              <span style={{background:T.gradient,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"}}>Maxvolt</span>
              {" "}to<br/>your market
            </h2>
            <p className="font-body text-lg max-w-lg mx-auto mb-12" style={{color:"rgba(255,255,255,.4)"}}>
              Join the Javaj distributor network and be the first to deliver Maxvolt in your region.
            </p>
            <Link to="/distributor">
              <button className="glow-btn group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2 mx-auto"
                style={{padding:"1.1rem 2.8rem",background:T.gradient,color:"#111111",fontSize:"1.05rem"}}>
                <Flame size={18}/>
                <span className="relative z-10">Become a Distributor</span>
                <span className="shimmer-sweep"/>
              </button>
            </Link>
          </div>
        </section>
      </ScrollAnimator>

    </Layout>
  );
};

export default MaxvoltPage;
