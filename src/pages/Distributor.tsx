import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  MessageCircle, Mail, Phone, MapPin, Send,
  ArrowRight, ChevronRight, Globe, TrendingUp, Shield, Users,
} from "lucide-react";
import Layout from "@/components/Layout";
import ScrollAnimator from "@/components/ScrollAnimator";
import { useToast } from "@/hooks/use-toast";

/* ─── palette ───────────────────────────────────────────────── */
const A  = "#E63946";
const AG = "linear-gradient(135deg,#E63946 0%,#FF6B35 100%)";

/* ─── Tilt Card ─────────────────────────────────────────────── */
const TiltCard = ({ children, className = "", style = {} }: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover:none)").matches) return;
    const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top  - r.height/2) / r.height) * -8;
    const ry = ((e.clientX - r.left - r.width /2) / r.width ) *  8;
    el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.015,1.015,1.015)`;
    el.style.transition = "transform .07s linear";
    const g = el.querySelector<HTMLElement>(".tc-g");
    if (g) { g.style.opacity="1"; g.style.left=`${e.clientX-r.left}px`; g.style.top=`${e.clientY-r.top}px`; }
  }, []);
  const onLeave = useCallback(() => {
    const el = ref.current; if (!el) return;
    el.style.transform = "perspective(1100px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    el.style.transition = "transform .55s cubic-bezier(.23,1,.32,1)";
    const g = el.querySelector<HTMLElement>(".tc-g"); if (g) g.style.opacity="0";
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      className={className} style={{ transformStyle:"preserve-3d", willChange:"transform", ...style }}>
      {children}
    </div>
  );
};

/* ─── WHY PARTNER data ──────────────────────────────────────── */
const WHY = [
  { icon:<TrendingUp size={18}/>, title:"Strong Margins",      desc:"Competitive margin structure with performance bonuses for top distributors." },
  { icon:<Shield     size={18}/>, title:"Brand Support",        desc:"Full marketing assets, POS materials, and a dedicated partner success team." },
  { icon:<Globe      size={18}/>, title:"Global Demand",        desc:"Javaj products are in demand across 50+ countries — ride the wave with us." },
  { icon:<Users      size={18}/>, title:"Partner Network",      desc:"Join a curated distributor network and benefit from shared market intelligence." },
];

const BENEFITS = [
  "Premium product portfolio with strong brand recognition",
  "Competitive margins and flexible commercial terms",
  "Full marketing support and co-branded materials",
  "Dedicated partner management team",
  "Growing global demand and proven market opportunity",
  "Regular product launches to keep your catalogue fresh",
];

/* ─── Page ──────────────────────────────────────────────────── */
const Distributor = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name:"", phone:"", location:"", message:"" });
  const [focused, setFocused] = useState<string | null>(null);
  const [mouse, setMouse] = useState({ x:.5, y:.5 });

  useEffect(() => {
    const fn = (e: MouseEvent) => setMouse({ x:e.clientX/window.innerWidth, y:e.clientY/window.innerHeight });
    window.addEventListener("mousemove", fn, { passive:true });
    return () => window.removeEventListener("mousemove", fn);
  }, []);
  const orb = (fx:number, fy:number) => ({
    transform:`translate(${(mouse.x-.5)*fx}px,${(mouse.y-.5)*fy}px)`,
    transition:"transform .15s ease-out",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title:"Inquiry Sent!", description:"Thank you! We'll reach out within 24 hours." });
    setForm({ name:"", phone:"", location:"", message:"" });
  };

  const whatsappLink = `https://wa.me/15550000000?text=${encodeURIComponent("Hi, I'm interested in becoming a Javaj distributor.")}`;
  const emailLink    = `mailto:distributors@javaj.com?subject=${encodeURIComponent("Distributor Inquiry")}&body=${encodeURIComponent("Hi, I would like to learn more about becoming a Javaj distributor.")}`;

  /* shared input style */
  const inputBase: React.CSSProperties = {
    width:"100%",
    background:"rgba(255,255,255,.04)",
    border:"1px solid rgba(255,255,255,.1)",
    borderRadius:14,
    padding:".85rem 1.1rem",
    color:"#fff",
    fontFamily:"inherit",
    fontSize:"0.95rem",
    outline:"none",
    transition:"border-color .25s,box-shadow .25s",
  };
  const inputFocused: React.CSSProperties = {
    borderColor:`${A}55`,
    boxShadow:`0 0 0 3px rgba(230,57,70,.1)`,
  };

  return (
    <Layout>
      <style>{`
        @keyframes heroReveal { from{opacity:0;transform:translateY(50px) skewY(3deg)} to{opacity:1;transform:translateY(0) skewY(0)} }
        @keyframes fadeLeft   { from{opacity:0;transform:translateX(-50px)} to{opacity:1;transform:translateX(0)} }
        @keyframes fadeRight  { from{opacity:0;transform:translateX(50px)}  to{opacity:1;transform:translateX(0)} }
        @keyframes subtlePulse{ 0%,100%{opacity:.38} 50%{opacity:.72} }
        @keyframes shimmerSweep{0%{transform:translateX(-130%) skewX(-12deg)}100%{transform:translateX(230%) skewX(-12deg)}}
        @keyframes lineExpand { from{transform:scaleX(0);transform-origin:left} to{transform:scaleX(1)} }

        .hr1{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .05s both}
        .hr2{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .2s  both}
        .hr3{animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .35s both}
        .hr4{animation:fadeLeft   .9s cubic-bezier(.16,1,.3,1) .48s both}

        .tc-g{position:absolute;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.1) 0%,transparent 70%);transform:translate(-50%,-50%);pointer-events:none;opacity:0;transition:opacity .3s;z-index:30}
        .shimmer{position:absolute;inset:0;overflow:hidden;pointer-events:none}
        .shimmer::after{content:'';position:absolute;top:0;left:0;width:55px;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.16),transparent);animation:shimmerSweep 3s ease-in-out infinite}
        .grid-dots{background-image:radial-gradient(circle,rgba(255,255,255,.055) 1px,transparent 1px);background-size:30px 30px}
        .diag{clip-path:polygon(0 0,100% 0,100% 92%,0 100%)}

        /* Custom placeholder */
        .dist-input::placeholder{color:rgba(255,255,255,.25)}
        .dist-input::-webkit-input-placeholder{color:rgba(255,255,255,.25)}
      `}</style>

      {/* ══ HERO ════════════════════════════════════════════════ */}
      <section className="diag relative overflow-hidden" style={{ background:"#050505", paddingTop:"9rem", paddingBottom:"7rem" }}>

        {/* Grain + dots */}
        <div className="pointer-events-none absolute inset-0 opacity-[.045]"
          style={{ backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)'/%3E%3C/svg%3E")` }}/>
        <div className="grid-dots pointer-events-none absolute inset-0"/>

        {/* Orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute rounded-full" style={{ width:900,height:900,top:"-30%",left:"-20%",background:"radial-gradient(circle,rgba(230,57,70,.1) 0%,transparent 68%)",...orb(20,13) }}/>
          <div className="absolute rounded-full" style={{ width:650,height:650,bottom:"-25%",right:"-15%",background:"radial-gradient(circle,rgba(255,107,53,.08) 0%,transparent 68%)",...orb(-14,-9) }}/>
        </div>

        <div className="relative z-10 container mx-auto px-6 lg:px-14 text-center">
          <div className="hr1 mb-8 inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 font-body text-xs uppercase tracking-[.22em]"
            style={{ borderColor:"rgba(230,57,70,.3)",background:"rgba(230,57,70,.07)",color:A }}>
            <span className="h-2 w-2 rounded-full flex-shrink-0" style={{ background:A,animation:"subtlePulse 2s ease-in-out infinite" }}/>
            Partnership Programme
          </div>

          <div className="overflow-hidden mb-2">
            <h1 className="hr2 font-heading font-bold tracking-tight text-white" style={{ fontSize:"clamp(50px,8vw,108px)",lineHeight:.92 }}>
              Become a
            </h1>
          </div>
          <div className="overflow-hidden mb-10">
            <h1 className="hr3 font-heading font-bold tracking-tight" style={{ fontSize:"clamp(50px,8vw,108px)",lineHeight:.92,background:AG,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
              Distributor
            </h1>
          </div>

          <p className="hr4 font-body text-lg leading-relaxed max-w-2xl mx-auto mb-6" style={{ color:"rgba(255,255,255,.44)" }}>
            Partner with Javaj and bring premium beverages to your market. Join our growing global network of trusted distributors.
          </p>

          <div className="hr4 h-px w-20 mx-auto" style={{ background:"linear-gradient(90deg,transparent,rgba(230,57,70,.6),transparent)",animation:"lineExpand .9s cubic-bezier(.16,1,.3,1) .5s both" }}/>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
          style={{ background:"linear-gradient(to bottom,transparent,#050505)" }}/>
      </section>

      {/* ══ WHY PARTNER CARDS ═══════════════════════════════════ */}
      <section className="relative py-20 overflow-hidden" style={{ background:"#050505" }}>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background:"linear-gradient(90deg,transparent,rgba(230,57,70,.28),transparent)" }}/>
        <div className="container mx-auto px-6 lg:px-14">
          <ScrollAnimator>
            <p className="font-body text-xs uppercase tracking-[.28em] text-center mb-12" style={{ color:A }}>Why Partner With Us</p>
          </ScrollAnimator>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY.map((w,i) => (
              <ScrollAnimator key={i} delay={i*.09}>
                <TiltCard>
                  <div className="group relative rounded-2xl p-7 h-full overflow-hidden cursor-default"
                    style={{ background:"rgba(255,255,255,.025)",border:"1px solid rgba(255,255,255,.06)",transition:"all .3s ease" }}
                    onMouseEnter={e=>{const el=e.currentTarget as HTMLElement;el.style.background="rgba(230,57,70,.07)";el.style.borderColor="rgba(230,57,70,.22)";el.style.transform="translateY(-5px)";el.style.boxShadow="0 16px 40px rgba(0,0,0,.5)";}}
                    onMouseLeave={e=>{const el=e.currentTarget as HTMLElement;el.style.background="rgba(255,255,255,.025)";el.style.borderColor="rgba(255,255,255,.06)";el.style.transform="translateY(0)";el.style.boxShadow="none";}}>
                    <div className="tc-g"/>
                    <div className="absolute top-4 right-5 font-heading font-bold select-none" style={{ fontSize:42,color:"rgba(255,255,255,.04)",lineHeight:1 }}>
                      {String(i+1).padStart(2,"0")}
                    </div>
                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{ background:"rgba(230,57,70,.12)",border:"1px solid rgba(230,57,70,.22)",color:A }}>
                      {w.icon}
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white mb-2">{w.title}</h3>
                    <p className="font-body text-sm leading-relaxed" style={{ color:"rgba(255,255,255,.4)" }}>{w.desc}</p>
                    <div className="mt-5 h-[1px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background:`linear-gradient(90deg,${A},transparent)` }}/>
                  </div>
                </TiltCard>
              </ScrollAnimator>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACT + FORM ══════════════════════════════════════ */}
      <section className="relative py-24 overflow-hidden" style={{ background:"#111111" }}>
        <div className="pointer-events-none absolute inset-0 opacity-[.03]"
          style={{ backgroundImage:"linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px)", backgroundSize:"56px 56px" }}/>
        <div className="pointer-events-none absolute inset-0"
          style={{ background:"radial-gradient(ellipse 65% 55% at 50% 50%,rgba(230,57,70,.07) 0%,transparent 70%)" }}/>

        <div className="relative z-10 container mx-auto px-6 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* ── LEFT: Get in Touch ── */}
            <ScrollAnimator animation="fadeLeft">
              <div>
                <p className="font-body text-xs uppercase tracking-[.28em] mb-5" style={{ color:A }}>Quick Contact</p>
                <h2 className="font-heading font-bold leading-tight mb-4" style={{ fontSize:"clamp(30px,4vw,52px)" }}>
                  <span className="text-white">Get in </span>
                  <span style={{ background:AG,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>Touch</span>
                </h2>
                <p className="font-body text-base leading-relaxed mb-10" style={{ color:"rgba(255,255,255,.42)" }}>
                  Reach out directly via WhatsApp or email for the fastest response from our team.
                </p>

                {/* Contact CTA tiles */}
                <div className="space-y-4 mb-10">
                  {/* WhatsApp */}
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <TiltCard>
                      <div className="group relative flex items-center gap-5 rounded-2xl p-5 overflow-hidden transition-all duration-300"
                        style={{ background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)" }}
                        onMouseEnter={e=>{const el=e.currentTarget;el.style.borderColor="rgba(34,197,94,.3)";el.style.background="rgba(34,197,94,.06)";el.style.boxShadow="0 12px 32px rgba(0,0,0,.4)";}}
                        onMouseLeave={e=>{const el=e.currentTarget;el.style.borderColor="rgba(255,255,255,.07)";el.style.background="rgba(255,255,255,.03)";el.style.boxShadow="none";}}>
                        <div className="tc-g"/>
                        {/* WA green icon */}
                        <div className="flex-shrink-0 flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-300"
                          style={{ background:"rgba(34,197,94,.14)",border:"1px solid rgba(34,197,94,.25)" }}>
                          <MessageCircle size={22} style={{ color:"#22C55E" }}/>
                        </div>
                        <div className="flex-1">
                          <p className="font-heading font-bold text-white mb-0.5">WhatsApp</p>
                          <p className="font-body text-sm" style={{ color:"rgba(255,255,255,.4)" }}>Chat with us instantly — fastest response</p>
                        </div>
                        <ArrowRight size={16} className="flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" style={{ color:"rgba(255,255,255,.3)" }}/>
                        {/* Top accent */}
                        <div className="absolute inset-x-0 top-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ background:"linear-gradient(90deg,transparent,rgba(34,197,94,.5),transparent)" }}/>
                      </div>
                    </TiltCard>
                  </a>

                  {/* Email */}
                  <a href={emailLink}>
                    <TiltCard>
                      <div className="group relative flex items-center gap-5 rounded-2xl p-5 overflow-hidden transition-all duration-300"
                        style={{ background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)" }}
                        onMouseEnter={e=>{const el=e.currentTarget;el.style.borderColor="rgba(230,57,70,.3)";el.style.background="rgba(230,57,70,.06)";el.style.boxShadow="0 12px 32px rgba(0,0,0,.4)";}}
                        onMouseLeave={e=>{const el=e.currentTarget;el.style.borderColor="rgba(255,255,255,.07)";el.style.background="rgba(255,255,255,.03)";el.style.boxShadow="none";}}>
                        <div className="tc-g"/>
                        <div className="flex-shrink-0 flex h-14 w-14 items-center justify-center rounded-2xl"
                          style={{ background:"rgba(230,57,70,.12)",border:"1px solid rgba(230,57,70,.22)" }}>
                          <Mail size={22} style={{ color:A }}/>
                        </div>
                        <div className="flex-1">
                          <p className="font-heading font-bold text-white mb-0.5">Email</p>
                          <p className="font-body text-sm" style={{ color:"rgba(255,255,255,.4)" }}>distributors@javaj.com</p>
                        </div>
                        <ArrowRight size={16} className="flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" style={{ color:"rgba(255,255,255,.3)" }}/>
                        <div className="absolute inset-x-0 top-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity" style={{ background:`linear-gradient(90deg,transparent,rgba(230,57,70,.5),transparent)` }}/>
                      </div>
                    </TiltCard>
                  </a>
                </div>

                {/* Benefits list */}
                <div className="relative rounded-2xl p-7 overflow-hidden"
                  style={{ background:"rgba(255,255,255,.025)",border:"1px solid rgba(255,255,255,.07)" }}>
                  <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background:AG }}/>
                  <p className="font-heading font-bold text-white mb-6">Why Partner with Javaj?</p>
                  <ul className="space-y-4">
                    {BENEFITS.map((item,i) => (
                      <li key={i} className="flex items-start gap-3 font-body text-sm" style={{ color:"rgba(255,255,255,.52)" }}>
                        <ChevronRight size={14} className="flex-shrink-0 mt-0.5" style={{ color:A }}/>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollAnimator>

            {/* ── RIGHT: Form ── */}
            <ScrollAnimator animation="fadeRight">
              <div className="relative rounded-3xl overflow-hidden"
                style={{ background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.08)",boxShadow:"0 40px 80px rgba(0,0,0,.5)" }}>
                {/* Top accent */}
                <div className="absolute inset-x-0 top-0 h-[2px]" style={{ background:AG }}/>

                <div className="p-8 lg:p-10">
                  <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{ color:A }}>Enquiry Form</p>
                  <h2 className="font-heading font-bold text-white mb-2" style={{ fontSize:"clamp(24px,3vw,38px)" }}>
                    Send us a Message
                  </h2>
                  <p className="font-body text-sm mb-8" style={{ color:"rgba(255,255,255,.38)" }}>
                    Fill in your details and we'll get back to you within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Name */}
                    <div>
                      <label className="flex items-center gap-2 font-body text-xs uppercase tracking-wider mb-2" style={{ color:"rgba(255,255,255,.45)" }}>
                        <Phone size={12} style={{ color:A }}/> Full Name
                      </label>
                      <input
                        className="dist-input"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={e=>setForm({...form,name:e.target.value})}
                        onFocus={()=>setFocused("name")}
                        onBlur={()=>setFocused(null)}
                        required maxLength={100}
                        style={{ ...inputBase, ...(focused==="name"?inputFocused:{}) }}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="flex items-center gap-2 font-body text-xs uppercase tracking-wider mb-2" style={{ color:"rgba(255,255,255,.45)" }}>
                        <Phone size={12} style={{ color:A }}/> Phone Number
                      </label>
                      <input
                        className="dist-input"
                        placeholder="Your phone number"
                        value={form.phone}
                        onChange={e=>setForm({...form,phone:e.target.value})}
                        onFocus={()=>setFocused("phone")}
                        onBlur={()=>setFocused(null)}
                        required maxLength={20}
                        style={{ ...inputBase, ...(focused==="phone"?inputFocused:{}) }}
                      />
                    </div>

                    {/* Location */}
                    <div>
                      <label className="flex items-center gap-2 font-body text-xs uppercase tracking-wider mb-2" style={{ color:"rgba(255,255,255,.45)" }}>
                        <MapPin size={12} style={{ color:A }}/> Location
                      </label>
                      <input
                        className="dist-input"
                        placeholder="City, Country"
                        value={form.location}
                        onChange={e=>setForm({...form,location:e.target.value})}
                        onFocus={()=>setFocused("location")}
                        onBlur={()=>setFocused(null)}
                        required maxLength={100}
                        style={{ ...inputBase, ...(focused==="location"?inputFocused:{}) }}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="flex items-center gap-2 font-body text-xs uppercase tracking-wider mb-2" style={{ color:"rgba(255,255,255,.45)" }}>
                        <Send size={12} style={{ color:A }}/> Message
                      </label>
                      <textarea
                        className="dist-input"
                        placeholder="Tell us about your business and distribution plans..."
                        value={form.message}
                        onChange={e=>setForm({...form,message:e.target.value})}
                        onFocus={()=>setFocused("message")}
                        onBlur={()=>setFocused(null)}
                        required maxLength={1000} rows={4}
                        style={{ ...inputBase, resize:"none", ...(focused==="message"?inputFocused:{}) }}
                      />
                    </div>

                    {/* Submit */}
                    <button type="submit"
                      className="group relative w-full overflow-hidden rounded-full font-body font-bold flex items-center justify-center gap-2"
                      style={{ padding:"1rem 2rem",background:AG,color:"#fff",fontSize:"1rem",boxShadow:`0 0 0 1px rgba(230,57,70,.3),0 8px 32px rgba(230,57,70,.4)`,marginTop:"0.5rem" }}>
                      <span className="relative z-10 flex items-center gap-2">
                        Submit Inquiry <Send size={16} className="transition-transform group-hover:translate-x-1"/>
                      </span>
                      <span className="shimmer"/>
                    </button>

                    <p className="font-body text-xs text-center" style={{ color:"rgba(255,255,255,.2)" }}>
                      We respond within 24 hours · No spam, ever.
                    </p>
                  </form>
                </div>
              </div>
            </ScrollAnimator>

          </div>
        </div>
      </section>

      {/* ══ FINAL CTA ════════════════════════════════════════════ */}
      <ScrollAnimator animation="fadeUp">
        <section className="relative py-32 text-center overflow-hidden" style={{ background:"#050505" }}>
          <div className="pointer-events-none absolute inset-0" style={{ background:"radial-gradient(ellipse 60% 55% at 50% 50%,rgba(230,57,70,.1) 0%,transparent 70%)" }}/>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background:"linear-gradient(90deg,transparent,rgba(230,57,70,.28),transparent)" }}/>
          {[20,40,60,80].map(p=>(<div key={p} className="pointer-events-none absolute inset-x-0 h-px" style={{ top:`${p}%`,background:"linear-gradient(90deg,transparent,rgba(255,255,255,.04),transparent)" }}/>))}

          <div className="relative z-10 container mx-auto px-6">
            <p className="font-body text-xs uppercase tracking-[.28em] mb-6" style={{ color:A }}>Ready to Start?</p>
            <h2 className="font-heading font-bold leading-tight mb-6 text-white" style={{ fontSize:"clamp(38px,6vw,80px)" }}>
              Join the{" "}
              <span style={{ background:AG,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>Javaj</span>
              {" "}network
            </h2>
            <p className="font-body text-lg max-w-lg mx-auto mb-12" style={{ color:"rgba(255,255,255,.38)" }}>
              Hundreds of distributors already trust Javaj. Your region is waiting.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <button className="group relative overflow-hidden rounded-full font-body font-bold flex items-center gap-2"
                  style={{ padding:"1.1rem 2.6rem",background:AG,color:"#fff",fontSize:"1rem",boxShadow:"0 8px 32px rgba(230,57,70,.4)" }}>
                  <MessageCircle size={18}/>
                  <span className="relative z-10">Chat on WhatsApp</span>
                  <span className="shimmer"/>
                </button>
              </a>
              <Link to="/products">
                <button className="font-body font-semibold rounded-full flex items-center gap-2 transition-all"
                  style={{ padding:"1.1rem 2.2rem",border:"1px solid rgba(255,255,255,.12)",color:"rgba(255,255,255,.62)",background:"transparent" }}
                  onMouseEnter={e=>{const el=e.currentTarget;el.style.borderColor="rgba(230,57,70,.35)";el.style.color=A;}}
                  onMouseLeave={e=>{const el=e.currentTarget;el.style.borderColor="rgba(255,255,255,.12)";el.style.color="rgba(255,255,255,.62)";}}>
                  View Products <ArrowRight size={15}/>
                </button>
              </Link>
            </div>
          </div>
        </section>
      </ScrollAnimator>

    </Layout>
  );
};

export default Distributor;
