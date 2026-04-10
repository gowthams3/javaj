import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useCallback, useRef } from "react";

import maxvoltLogo from "@/assets/maxvolt-logo.png";
import toopulpLogo from "@/assets/toopulp-logo.png";
import jsLogo from "@/assets/js-logo.png";

const TiltCard = ({
  children, className = "", style = {},
}: {
  children: React.ReactNode; className?: string; style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(hover: none)").matches) return;
    const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top  - r.height / 2) / r.height) * -11;
    const ry = ((e.clientX - r.left - r.width  / 2) / r.width ) *  11;
    el.style.transform  = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.025,1.025,1.025)`;
    el.style.transition = "transform .07s linear";
    const g = el.querySelector<HTMLElement>(".sb-glare");
    if (g) { g.style.opacity="1"; g.style.left=`${e.clientX-r.left}px`; g.style.top=`${e.clientY-r.top}px`; }
  }, []);
  const onLeave = useCallback(() => {
    const el = ref.current; if (!el) return;
    el.style.transform  = "perspective(1100px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    el.style.transition = "transform .55s cubic-bezier(.23,1,.32,1)";
    const g = el.querySelector<HTMLElement>(".sb-glare"); if (g) g.style.opacity="0";
  }, []);
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={className}
      style={{ transformStyle:"preserve-3d", willChange:"transform", ...style }}>
      {children}
    </div>
  );
};

const brands = [
  {
    id:             "maxvolt",
    name:           "Maxvolt",
    tagline:        "Unleash Your Energy",
    logo:           maxvoltLogo,
    accent:         "#C7F000",
    accentDim:      "rgba(199,240,0,.15)",
    glow:           "rgba(199,240,0,.25)",
    barGrad:        "linear-gradient(90deg,#C7F000,#8DB800,transparent)",
    cardGrad:       "linear-gradient(145deg,rgba(199,240,0,.06) 0%,transparent 70%)",
    platformBg:     "radial-gradient(ellipse at 50% 30%,rgba(199,240,0,.22) 0%,rgba(199,240,0,.07) 50%,transparent 72%)",
    platformBorder: "rgba(199,240,0,.22)",
    ringColor:      "rgba(199,240,0,.14)",
    floorColor:     "rgba(199,240,0,.18)",
  },
  {
    id:             "toopulp",
    name:           "Too Pulp",
    tagline:        "Taste the Freshness",
    logo:           toopulpLogo,
    accent:         "#FF6B35",
    accentDim:      "rgba(255,107,53,.15)",
    glow:           "rgba(255,107,53,.25)",
    barGrad:        "linear-gradient(90deg,#FF6B35,#EC4899,transparent)",
    cardGrad:       "linear-gradient(145deg,rgba(255,107,53,.06) 0%,transparent 70%)",
    platformBg:     "radial-gradient(ellipse at 50% 30%,rgba(255,107,53,.22) 0%,rgba(255,107,53,.07) 50%,transparent 72%)",
    platformBorder: "rgba(255,107,53,.22)",
    ringColor:      "rgba(255,107,53,.14)",
    floorColor:     "rgba(255,107,53,.18)",
  },
  {
    id:             "js",
    name:           "JS",
    tagline:        "Pure Hydration",
    logo:           jsLogo,
    accent:         "#06B6D4",
    accentDim:      "rgba(6,182,212,.15)",
    glow:           "rgba(6,182,212,.25)",
    barGrad:        "linear-gradient(90deg,#06B6D4,#3B82F6,transparent)",
    cardGrad:       "linear-gradient(145deg,rgba(6,182,212,.06) 0%,transparent 70%)",
    platformBg:     "radial-gradient(ellipse at 50% 30%,rgba(6,182,212,.22) 0%,rgba(6,182,212,.07) 50%,transparent 72%)",
    platformBorder: "rgba(6,182,212,.22)",
    ringColor:      "rgba(6,182,212,.14)",
    floorColor:     "rgba(6,182,212,.18)",
  },
];

const SubBrandCard = () => {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" style={{ background:"#050505" }}>

      <style>{`
        @keyframes sbShimmer  { 0%{transform:translateX(-120%) skewX(-15deg)} 100%{transform:translateX(220%) skewX(-15deg)} }
        @keyframes sbRingPulse{ 0%,100%{transform:scale(1);opacity:.55} 50%{transform:scale(1.07);opacity:1} }
        @keyframes sbFloat    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }

        .sb-glare{
          position:absolute;width:240px;height:240px;border-radius:50%;
          background:radial-gradient(circle,rgba(255,255,255,.11) 0%,transparent 70%);
          transform:translate(-50%,-50%);pointer-events:none;
          opacity:0;transition:opacity .3s;z-index:30;
        }
        .sb-shimmer{
          position:absolute;top:0;left:0;width:55px;height:100%;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent);
          animation:sbShimmer 3.6s ease-in-out infinite;
        }
        .sb-float{ animation:sbFloat 4s ease-in-out infinite; }
      `}</style>

      {/* Ambient bg */}
      <div className="pointer-events-none absolute inset-0"
        style={{ background:"radial-gradient(ellipse 80% 60% at 50% 50%,rgba(230,57,70,.05) 0%,transparent 70%)" }}/>
      <div className="pointer-events-none absolute inset-0 opacity-[.028]"
        style={{ backgroundImage:"linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)", backgroundSize:"56px 56px" }}/>

      <div className="relative z-10 container mx-auto px-6 lg:px-14">

        {/* Header */}
        <div className="text-center mb-24">
          <p className="font-body text-xs uppercase tracking-[.28em] mb-4" style={{ color:"rgba(230,57,70,.8)" }}>Our Portfolio</p>
          <h2 className="font-heading font-bold leading-tight" style={{ fontSize:"clamp(40px,6vw,72px)" }}>
            Explore Our{" "}
            <span style={{ background:"linear-gradient(115deg,#E63946 0%,#FF6B35 60%,#FFD166 100%)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
              Brands
            </span>
          </h2>
          <p className="font-body text-lg mt-4 max-w-xl mx-auto" style={{ color:"rgba(255,255,255,.38)" }}>
            Distinct identities. One premium experience.
          </p>
          <div className="mx-auto mt-8 h-px w-20"
            style={{ background:"linear-gradient(90deg,transparent,rgba(230,57,70,.5),transparent)" }}/>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {brands.map((brand, i) => (
            <Link key={brand.id} to={`/${brand.id}`} className="block focus:outline-none">
              <TiltCard>
                <div
                  className="group relative h-[440px] lg:h-[480px] rounded-3xl overflow-hidden flex flex-col"
                  style={{
                    background:"rgba(255,255,255,.03)",
                    border:"1px solid rgba(255,255,255,.07)",
                    boxShadow:"0 20px 60px rgba(0,0,0,.45)",
                    transition:"border-color .4s,box-shadow .4s",
                  }}
                  onMouseEnter={e => { const el=e.currentTarget; el.style.borderColor=`${brand.accent}44`; el.style.boxShadow=`0 30px 80px rgba(0,0,0,.55),0 0 0 1px ${brand.accent}22`; }}
                  onMouseLeave={e => { const el=e.currentTarget; el.style.borderColor="rgba(255,255,255,.07)"; el.style.boxShadow="0 20px 60px rgba(0,0,0,.45)"; }}>

                  <div className="sb-glare"/>
                  <div className="sb-shimmer" style={{ animationDelay:`${i*1.2}s` }}/>

                  {/* Top accent bar */}
                  <div className="absolute inset-x-0 top-0 h-[2px] opacity-50 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background:brand.barGrad }}/>

                  {/* Hover card tint */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background:brand.cardGrad }}/>

                  {/* Corner glow */}
                  <div className="pointer-events-none absolute bottom-0 right-0 h-52 w-52 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background:`radial-gradient(circle at 100% 100%,${brand.glow},transparent 70%)` }}/>

                  {/* Number badge */}
                  <div className="absolute top-5 left-5 flex h-7 w-7 items-center justify-center rounded-full font-body text-[10px] font-semibold"
                    style={{ background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.1)", color:"rgba(255,255,255,.3)" }}>
                    {String(i+1).padStart(2,"0")}
                  </div>

                  {/* ── LOGO SHOWCASE AREA ── */}
                  <div className="relative z-10 flex flex-1 items-center justify-center">

                    {/* Outer diffuse halo */}
                    <div className="absolute rounded-full pointer-events-none"
                      style={{
                        width:210, height:210,
                        background: brand.platformBg,
                        filter:"blur(4px)",
                        animation:`sbRingPulse 4s ease-in-out infinite`,
                        animationDelay:`${i*0.8}s`,
                      }}/>

                    {/* Frosted glass disc — the "stage" */}
                    <div className="absolute rounded-full pointer-events-none"
                      style={{
                        width:168, height:168,
                        background:`radial-gradient(circle at 50% 30%,rgba(255,255,255,.07) 0%,rgba(255,255,255,.02) 60%,transparent 100%)`,
                        border:`1px solid ${brand.platformBorder}`,
                        backdropFilter:"blur(12px)",
                        boxShadow:`0 0 40px ${brand.glow}, inset 0 1px 0 rgba(255,255,255,.12), inset 0 -1px 0 ${brand.platformBorder}`,
                      }}/>

                    {/* Inner dashed ring */}
                    <div className="absolute rounded-full pointer-events-none"
                      style={{
                        width:132, height:132,
                        border:`1px dashed ${brand.ringColor}`,
                        animation:`sbRingPulse 6s ease-in-out infinite reverse`,
                        animationDelay:`${i*0.5}s`,
                      }}/>

                    {/* Logo — floats above the disc */}
                    <div className="sb-float relative" style={{ animationDelay:`${i*0.6}s` }}>
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="relative h-24 lg:h-28 w-auto object-contain transition-all duration-500 group-hover:scale-112 group-hover:-translate-y-2"
                        style={{
                          filter:`drop-shadow(0 6px 20px ${brand.glow}) drop-shadow(0 2px 6px rgba(0,0,0,.75))`,
                          transform:"translateZ(50px)",
                        }}
                      />
                    </div>

                    {/* Floor shadow ellipse beneath logo */}
                    <div className="absolute pointer-events-none"
                      style={{
                        bottom:20, width:90, height:14,
                        background:`radial-gradient(ellipse,${brand.floorColor} 0%,transparent 70%)`,
                        filter:"blur(5px)",
                      }}/>
                  </div>

                  {/* Bottom info */}
                  <div className="relative z-10 p-7 pt-0" style={{ transform:"translateZ(20px)" }}>
                    <div className="mb-5 h-px w-full opacity-20 group-hover:opacity-50 transition-opacity"
                      style={{ background:`linear-gradient(90deg,${brand.accent},transparent)` }}/>
                    <div className="flex items-end justify-between">
                      <div>
                        <h3 className="font-heading font-bold text-2xl lg:text-[1.65rem] text-white leading-tight">{brand.name}</h3>
                        <p className="font-body text-sm mt-1" style={{ color:"rgba(255,255,255,.38)" }}>{brand.tagline}</p>
                      </div>
                      <div className="ml-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110"
                        style={{ background:`${brand.accent}18`, border:`1px solid ${brand.accent}33` }}
                        onMouseEnter={e=>{ (e.currentTarget as HTMLElement).style.background=`${brand.accent}30`; }}
                        onMouseLeave={e=>{ (e.currentTarget as HTMLElement).style.background=`${brand.accent}18`; }}>
                        <ArrowRight size={15} className="transition-all duration-300 group-hover:translate-x-0.5" style={{ color:brand.accent }}/>
                      </div>
                    </div>
                  </div>

                </div>
              </TiltCard>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link to="/brands" className="inline-flex items-center gap-2 font-body text-sm font-medium transition-all"
            style={{ color:"rgba(255,255,255,.35)" }}
            onMouseEnter={e=>{ (e.currentTarget as HTMLAnchorElement).style.color="rgba(255,255,255,.7)"; }}
            onMouseLeave={e=>{ (e.currentTarget as HTMLAnchorElement).style.color="rgba(255,255,255,.35)"; }}>
            View all brands <ArrowRight size={14}/>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default SubBrandCard;
