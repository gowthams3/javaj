import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { to: "/",            label: "Home"        },
  { to: "/about",       label: "About"       },
  { to: "/products",    label: "Products"    },
  { to: "/distributor", label: "Distributor" },
];

const Navbar = () => {
  const [isOpen,   setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const location = useLocation();

  /* Scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Responsive detection — replaces hidden/lg:flex */
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  return (
    <>
      <style>{`
        @keyframes slideDown { from{opacity:0;transform:translateY(-10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes mobileIn  { from{opacity:0;transform:translateY(-5px)}  to{opacity:1;transform:translateY(0)} }
        @keyframes navShimmer{ 0%{transform:translateX(-140%)} 100%{transform:translateX(300%)} }

        .nll::after{
          content:'';position:absolute;left:0;bottom:-2px;
          height:1.5px;width:0;border-radius:99px;
          background:linear-gradient(90deg,#E63946,#FF6B35);
          transition:width .3s cubic-bezier(.16,1,.3,1);
        }
        .nll:hover::after,.nll.act::after{ width:100%; }

        .nav-sh{position:absolute;inset:0;overflow:hidden;pointer-events:none;}
        .nav-sh::after{
          content:'';position:absolute;top:0;left:0;width:44px;height:100%;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent);
          animation:navShimmer 3.2s ease-in-out infinite;
        }
      `}</style>

      <nav style={{
        position:"fixed",top:0,left:0,right:0,zIndex:9999,
        background: scrolled ? "rgba(5,5,5,.9)" : "rgba(5,5,5,.6)",
        backdropFilter:"blur(22px)",
        borderBottom:`1px solid ${scrolled?"rgba(255,255,255,.09)":"rgba(255,255,255,.05)"}`,
        boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,.6)" : "none",
        transition:"background .35s,border-color .35s,box-shadow .35s",
        animation:"slideDown .6s cubic-bezier(.16,1,.3,1) both",
      }}>

        <div style={{ maxWidth:1280, margin:"0 auto", padding:"0 1.5rem" }}>
          <div style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            height: scrolled ? 64 : 76,
            transition:"height .35s ease",
          }}>

            {/* Logo */}
            <Link to="/" style={{ display:"flex", alignItems:"center", textDecoration:"none" }}>
              <img
                src="/logo.png"
                alt="Javaj"
                style={{
                  height: scrolled ? 52 : 64,
                  width:"auto", objectFit:"contain",
                  transition:"height .35s",
                  filter:"drop-shadow(0 0 10px rgba(230,57,70,.2))",
                }}
              />
            </Link>

            {/* ── DESKTOP nav (JS-gated) ── */}
            {!isMobile && (
              <div style={{ display:"flex", alignItems:"center", gap:"2rem" }}>
                {navLinks.map(link => {
                  const active = location.pathname === link.to;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`nll${active?" act":""}`}
                      style={{
                        position:"relative",
                        fontSize:".88rem", fontWeight:500, letterSpacing:".02em",
                        color: active ? "#E63946" : "rgba(255,255,255,.58)",
                        textDecoration:"none",
                        transition:"color .25s",
                        paddingBottom:2,
                      }}
                      onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,.9)"; }}
                      onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,.58)"; }}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                {/* CTA */}
                <Link to="/distributor" style={{ textDecoration:"none" }}>
                  <button
                    style={{
                      position:"relative", overflow:"hidden",
                      display:"flex", alignItems:"center", gap:6,
                      padding:".55rem 1.35rem",
                      background:"linear-gradient(135deg,#E63946 0%,#FF6B35 100%)",
                      border:"none", borderRadius:999,
                      color:"#fff", fontSize:".82rem", fontWeight:700,
                      letterSpacing:".03em", cursor:"pointer",
                      boxShadow:"0 0 0 1px rgba(230,57,70,.35),0 4px 18px rgba(230,57,70,.3)",
                      transition:"box-shadow .25s,transform .2s",
                    }}
                    onMouseEnter={e => { const el=e.currentTarget; el.style.boxShadow="0 0 0 1px rgba(230,57,70,.55),0 6px 28px rgba(230,57,70,.45)"; el.style.transform="scale(1.03)"; }}
                    onMouseLeave={e => { const el=e.currentTarget; el.style.boxShadow="0 0 0 1px rgba(230,57,70,.35),0 4px 18px rgba(230,57,70,.3)"; el.style.transform="scale(1)"; }}
                  >
                    <span style={{ position:"relative", zIndex:1, display:"flex", alignItems:"center", gap:6 }}>
                      Partner Now <ArrowRight size={13}/>
                    </span>
                    <span className="nav-sh" style={{ borderRadius:999 }}/>
                  </button>
                </Link>
              </div>
            )}

            {/* ── MOBILE hamburger (JS-gated) ── */}
            {isMobile && (
              <button
                onClick={() => setIsOpen(o => !o)}
                style={{
                  display:"flex", alignItems:"center", justifyContent:"center",
                  width:40, height:40, borderRadius:10,
                  background:"rgba(255,255,255,.06)",
                  border:"1px solid rgba(255,255,255,.1)",
                  color:"rgba(255,255,255,.75)",
                  cursor:"pointer",
                  transition:"background .2s,border-color .2s",
                }}
                onMouseEnter={e => { const el=e.currentTarget; el.style.background="rgba(230,57,70,.12)"; el.style.borderColor="rgba(230,57,70,.3)"; }}
                onMouseLeave={e => { const el=e.currentTarget; el.style.background="rgba(255,255,255,.06)"; el.style.borderColor="rgba(255,255,255,.1)"; }}
              >
                {isOpen ? <X size={20}/> : <Menu size={20}/>}
              </button>
            )}
          </div>
        </div>

        {/* ── Mobile menu ── */}
        <div style={{
          overflow:"hidden",
          maxHeight: (isMobile && isOpen) ? 560 : 0,
          opacity:   (isMobile && isOpen) ? 1   : 0,
          transition:"max-height .38s cubic-bezier(.16,1,.3,1),opacity .28s ease",
          pointerEvents: (isMobile && isOpen) ? "auto" : "none",
        }}>
          <div style={{
            background:"rgba(7,7,7,.97)",
            backdropFilter:"blur(24px)",
            borderTop:"1px solid rgba(255,255,255,.07)",
            padding:"1.25rem 1.5rem 1.75rem",
          }}>

            {/* Links */}
            <div style={{ display:"flex", flexDirection:"column", gap:".25rem", marginBottom:"1.25rem" }}>
              {navLinks.map((link, i) => {
                const active = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    style={{
                      display:"flex", alignItems:"center", justifyContent:"space-between",
                      padding:".85rem 1rem", borderRadius:12,
                      background: active ? "rgba(230,57,70,.1)" : "transparent",
                      border:`1px solid ${active ? "rgba(230,57,70,.25)" : "transparent"}`,
                      color: active ? "#E63946" : "rgba(255,255,255,.6)",
                      fontSize:".95rem", fontWeight:500,
                      textDecoration:"none",
                      transition:"background .2s,color .2s",
                      animation:`mobileIn .35s cubic-bezier(.16,1,.3,1) ${i * .07}s both`,
                    }}
                    onMouseEnter={e => { if (!active) { const el=e.currentTarget as HTMLElement; el.style.background="rgba(255,255,255,.05)"; el.style.color="rgba(255,255,255,.9)"; }}}
                    onMouseLeave={e => { if (!active) { const el=e.currentTarget as HTMLElement; el.style.background="transparent"; el.style.color="rgba(255,255,255,.6)"; }}}
                  >
                    <span>{link.label}</span>
                    {active && <span style={{ width:6, height:6, borderRadius:"50%", background:"#E63946", flexShrink:0 }}/>}
                  </Link>
                );
              })}
            </div>

            {/* Mobile CTA */}
            <Link to="/distributor" onClick={() => setIsOpen(false)} style={{ textDecoration:"none", display:"block" }}>
              <button style={{
                position:"relative", overflow:"hidden",
                width:"100%", display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                padding:".9rem 1.5rem",
                background:"linear-gradient(135deg,#E63946 0%,#FF6B35 100%)",
                border:"none", borderRadius:12,
                color:"#fff", fontSize:".95rem", fontWeight:700,
                cursor:"pointer",
                boxShadow:"0 6px 24px rgba(230,57,70,.4)",
              }}>
                <span style={{ position:"relative", zIndex:1, display:"flex", alignItems:"center", gap:8 }}>
                  Become a Distributor <ArrowRight size={15}/>
                </span>
                <span className="nav-sh" style={{ borderRadius:12 }}/>
              </button>
            </Link>

            <p style={{
              marginTop:"1.25rem", textAlign:"center",
              fontSize:".7rem", letterSpacing:".18em", textTransform:"uppercase",
              color:"rgba(255,255,255,.18)",
            }}>
              Javaj · Premium Beverages
            </p>
          </div>
        </div>

      </nav>
    </>
  );
};

export default Navbar;
