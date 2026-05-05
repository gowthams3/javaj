import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "#050505", borderTop: "1px solid rgba(255,255,255,.07)" }}>
      <style>{`
        @keyframes footerShimmer { 0%{transform:translateX(-130%) skewX(-12deg)} 100%{transform:translateX(230%) skewX(-12deg)} }
        .ft-link {
          font-size:.875rem; color:rgba(255,255,255,.42);
          text-decoration:none; transition:color .22s;
          display:inline-flex; align-items:center; gap:5px;
        }
        .ft-link:hover { color:rgba(255,255,255,.85); }
        .ft-brand-link { text-decoration:none; transition:color .22s; font-size:.875rem; }

        .ft-cta-btn {
          position:relative; overflow:hidden; display:inline-flex;
          align-items:center; gap:8px;
          padding:.8rem 1.8rem; border-radius:999px;
          background:linear-gradient(135deg,#E63946 0%,#FF6B35 100%);
          color:#fff; font-weight:700; font-size:.85rem;
          letter-spacing:.03em; border:none; cursor:pointer;
          box-shadow:0 0 0 1px rgba(230,57,70,.35),0 6px 24px rgba(230,57,70,.3);
          transition:box-shadow .25s,transform .2s;
          text-decoration:none;
        }
        .ft-cta-btn:hover {
          box-shadow:0 0 0 1px rgba(230,57,70,.55),0 8px 32px rgba(230,57,70,.45);
          transform:scale(1.03);
        }
        .ft-cta-btn .sh {
          position:absolute;inset:0;overflow:hidden;pointer-events:none;
        }
        .ft-cta-btn .sh::after {
          content:'';position:absolute;top:0;left:0;width:50px;height:100%;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent);
          animation:footerShimmer 3s ease-in-out infinite;
        }

        .ft-social-btn {
          width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;
          background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);
          color:rgba(255,255,255,.4);transition:all .22s;cursor:pointer;text-decoration:none;
        }
        .ft-social-btn:hover {
          background:rgba(230,57,70,.12);border-color:rgba(230,57,70,.28);color:#E63946;
          transform:translateY(-2px);
        }
      `}</style>

      {/* ── Top CTA bar ─────────────────────────────────────── */}
      <div style={{ borderBottom:"1px solid rgba(255,255,255,.07)" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"2.5rem 1.5rem", display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:"1.5rem" }}>
          <div>
            <p style={{ fontSize:".75rem", textTransform:"uppercase", letterSpacing:".22em", color:"rgba(230,57,70,.8)", marginBottom:".4rem" }}>
              Partnership
            </p>
            <h3 style={{ fontSize:"clamp(20px,2.8vw,30px)", fontWeight:700, color:"#fff", lineHeight:1.1 }}>
              Bring Javaj to{" "}
              <span style={{ background:"linear-gradient(115deg,#E63946,#FF6B35)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                your region
              </span>
            </h3>
          </div>
          <Link to="/distributor" className="ft-cta-btn">
            <span style={{ position:"relative", zIndex:1, display:"flex", alignItems:"center", gap:8 }}>
              Become a Distributor <ArrowRight size={15}/>
            </span>
            <span className="sh"/>
          </Link>
        </div>
      </div>

      {/* ── Main grid ───────────────────────────────────────── */}
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"4rem 1.5rem 3rem" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"3rem 2.5rem" }}>

          {/* Brand col */}
          <div style={{ gridColumn:"span 1" }}>
            <Link to="/" style={{ display:"inline-block", marginBottom:"1.25rem" }}>
              <img
                src="/logo.png"
                alt="Javaj"
                style={{ height:60, width:"auto", objectFit:"contain", filter:"drop-shadow(0 0 10px rgba(230,57,70,.2))" }}
              />
            </Link>
            <p style={{ fontSize:".875rem", lineHeight:1.7, color:"rgba(255,255,255,.38)", maxWidth:240 }}>
              Premium beverages crafted for those who demand the extraordinary. Energy, refreshment, and hydration — redefined.
            </p>
            {/* Social icons */}
            <div style={{ display:"flex", gap:".6rem", marginTop:"1.5rem" }}>
              <a href="#" aria-label="Instagram" className="ft-social-btn"><Instagram size={15}/></a>
              <a href="#" aria-label="Twitter"   className="ft-social-btn"><Twitter   size={15}/></a>
              <a href="#" aria-label="YouTube"   className="ft-social-btn"><Youtube   size={15}/></a>
            </div>
          </div>

          {/* Our Brands */}
          <div>
            <p style={{ fontSize:".7rem", textTransform:"uppercase", letterSpacing:".22em", color:"rgba(255,255,255,.3)", marginBottom:"1.25rem" }}>
              Our Brands
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:".75rem" }}>
              {[
                { to:"/maxvolt",  label:"Maxvolt",  accent:"#C7F000" },
                { to:"/toopulp",  label:"Too Pulp", accent:"#FF6B35" },
                { to:"/js",       label:"JS",        accent:"#06B6D4" },
              ].map(b => (
                <Link
                  key={b.to}
                  to={b.to}
                  className="ft-brand-link"
                  style={{ color:"rgba(255,255,255,.42)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = b.accent; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,.42)"; }}
                >
                  <span style={{ display:"inline-flex", alignItems:"center", gap:8 }}>
                    <span style={{ width:6, height:6, borderRadius:"50%", background:b.accent, flexShrink:0, opacity:.7 }}/>
                    {b.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <p style={{ fontSize:".7rem", textTransform:"uppercase", letterSpacing:".22em", color:"rgba(255,255,255,.3)", marginBottom:"1.25rem" }}>
              Company
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:".75rem" }}>
              {[
                { to:"/about",       label:"About Us"             },
                { to:"/products",    label:"Products"             },
                { to:"/distributor", label:"Become a Distributor" },
              ].map(l => (
                <Link key={l.to} to={l.to} className="ft-link">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p style={{ fontSize:".7rem", textTransform:"uppercase", letterSpacing:".22em", color:"rgba(255,255,255,.3)", marginBottom:"1.25rem" }}>
              Contact
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:".75rem" }}>
              <a href="mailto:info@javaj.com" className="ft-link">
                <Mail size={13} style={{ color:"#E63946", flexShrink:0 }}/>
                info@javaj.com
              </a>
              <a href="tel:+919959843433" className="ft-link">
                <Phone size={13} style={{ color:"#E63946", flexShrink:0 }}/>
                +91 9959843433
              </a>
            </div>

            {/* Decorative tag */}
            <div style={{
              marginTop:"2rem", display:"inline-flex", alignItems:"center", gap:6,
              padding:".4rem .9rem", borderRadius:999,
              background:"rgba(230,57,70,.08)", border:"1px solid rgba(230,57,70,.18)",
            }}>
              <span style={{ width:5, height:5, borderRadius:"50%", background:"#E63946", animation:"subtlePulse 2s ease-in-out infinite" }}/>
              <span style={{ fontSize:".7rem", textTransform:"uppercase", letterSpacing:".2em", color:"rgba(230,57,70,.75)" }}>Premium Brand</span>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ──────────────────────────────────────── */}
      <div style={{ borderTop:"1px solid rgba(255,255,255,.07)" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", padding:"1.25rem 1.5rem", display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:"1rem" }}>
          <p style={{ fontSize:".8rem", color:"rgba(255,255,255,.22)" }}>
            © {year}{" "}
            <Link to="/" style={{ color:"rgba(255,255,255,.38)", textDecoration:"none", transition:"color .2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color="#E63946"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color="rgba(255,255,255,.38)"; }}>
              Javaj
            </Link>
            . All rights reserved.
          </p>
          <div style={{ display:"flex", gap:"1.5rem" }}>
            {["Privacy Policy", "Terms of Use"].map(t => (
              <Link key={t} to="/privacy-policy" style={{ fontSize:".78rem", color:"rgba(255,255,255,.22)", textDecoration:"none", transition:"color .2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color="rgba(255,255,255,.55)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color="rgba(255,255,255,.22)"; }}>
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
