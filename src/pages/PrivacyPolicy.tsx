import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Shield, Eye, Cookie, Lock, Share2, ExternalLink,
  UserCheck, RefreshCw, Mail, Phone, Globe, ChevronRight,
} from "lucide-react";
import Layout from "@/components/Layout";

/* ─── Section data ──────────────────────────────────────────── */
const SECTIONS = [
  {
    id: "information-we-collect",
    num: "01",
    icon: <Eye size={20} />,
    title: "Information We Collect",
    content: (
      <>
        <p style={{ color: "rgba(255,255,255,.48)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
          We may collect the following types of information:
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "1rem" }}>
          {[
            {
              label: "Personal Information",
              items: ["Name", "Email Address", "Phone Number", "Address (if provided)"],
            },
            {
              label: "Non-Personal Information",
              items: ["Browser type", "Device information", "IP address", "Pages visited and time spent"],
            },
          ].map((group) => (
            <div key={group.label} style={{
              padding: "1.25rem",
              borderRadius: 14,
              background: "rgba(255,255,255,.03)",
              border: "1px solid rgba(255,255,255,.07)",
            }}>
              <p style={{ fontSize: ".72rem", textTransform: "uppercase", letterSpacing: ".18em", color: "#E63946", marginBottom: ".85rem", fontWeight: 700 }}>
                {group.label}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: ".5rem" }}>
                {group.items.map(item => (
                  <li key={item} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: ".875rem", color: "rgba(255,255,255,.55)" }}>
                    <ChevronRight size={13} style={{ color: "#E63946", flexShrink: 0 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "how-we-use",
    num: "02",
    icon: <RefreshCw size={20} />,
    title: "How We Use Your Information",
    content: (
      <>
        <p style={{ color: "rgba(255,255,255,.48)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
          We use your information to:
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: ".65rem" }}>
          {[
            "Provide and improve our products and services",
            "Respond to inquiries and customer support requests",
            "Send updates, offers, and promotional content",
            "Process orders and transactions",
            "Enhance user experience on our website",
          ].map(item => (
            <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: ".875rem", color: "rgba(255,255,255,.55)", lineHeight: 1.6 }}>
              <ChevronRight size={14} style={{ color: "#E63946", flexShrink: 0, marginTop: 2 }} />
              {item}
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    num: "03",
    icon: <Cookie size={20} />,
    title: "Cookies & Tracking Technologies",
    content: (
      <>
        <p style={{ color: "rgba(255,255,255,.48)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
          Our website may use cookies to:
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: ".65rem", marginBottom: "1.25rem" }}>
          {[
            "Improve website functionality",
            "Analyze website traffic",
            "Personalize user experience",
          ].map(item => (
            <li key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".875rem", color: "rgba(255,255,255,.55)" }}>
              <ChevronRight size={14} style={{ color: "#E63946", flexShrink: 0 }} />
              {item}
            </li>
          ))}
        </ul>
        <p style={{ fontSize: ".875rem", color: "rgba(255,255,255,.38)", lineHeight: 1.7 }}>
          You can disable cookies in your browser settings if you prefer.
        </p>
      </>
    ),
  },
  {
    id: "data-protection",
    num: "04",
    icon: <Lock size={20} />,
    title: "Data Protection & Security",
    content: (
      <>
        <p style={{ color: "rgba(255,255,255,.48)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
          We implement appropriate security measures to protect your personal data from:
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: ".65rem", marginBottom: "1.25rem" }}>
          {["Unauthorized access", "Misuse", "Loss or disclosure"].map(item => (
            <li key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".875rem", color: "rgba(255,255,255,.55)" }}>
              <ChevronRight size={14} style={{ color: "#E63946", flexShrink: 0 }} />
              {item}
            </li>
          ))}
        </ul>
        <div style={{
          padding: "1rem 1.25rem",
          borderRadius: 12,
          background: "rgba(230,57,70,.07)",
          border: "1px solid rgba(230,57,70,.2)",
          fontSize: ".82rem",
          color: "rgba(255,255,255,.42)",
          lineHeight: 1.7,
        }}>
          ⚠️ However, no online system is 100% secure, and we cannot guarantee absolute security.
        </div>
      </>
    ),
  },
  {
    id: "sharing",
    num: "05",
    icon: <Share2 size={20} />,
    title: "Sharing of Information",
    content: (
      <>
        <p style={{ fontSize: ".875rem", color: "rgba(255,255,255,.55)", lineHeight: 1.7, marginBottom: "1rem" }}>
          We do not sell, trade, or rent your personal information to others.
        </p>
        <p style={{ fontSize: ".875rem", color: "rgba(255,255,255,.48)", marginBottom: ".75rem" }}>
          We may share your information only:
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: ".65rem" }}>
          {[
            "With trusted service providers (for website operations)",
            "When required by law",
          ].map(item => (
            <li key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".875rem", color: "rgba(255,255,255,.55)" }}>
              <ChevronRight size={14} style={{ color: "#E63946", flexShrink: 0 }} />
              {item}
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "third-party",
    num: "06",
    icon: <ExternalLink size={20} />,
    title: "Third-Party Links",
    content: (
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: ".65rem" }}>
        {[
          "Our website may contain links to third-party websites.",
          "We are not responsible for the privacy practices of those websites.",
        ].map(item => (
          <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: ".875rem", color: "rgba(255,255,255,.55)", lineHeight: 1.7 }}>
            <ChevronRight size={14} style={{ color: "#E63946", flexShrink: 0, marginTop: 2 }} />
            {item}
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "your-rights",
    num: "07",
    icon: <UserCheck size={20} />,
    title: "Your Rights",
    content: (
      <>
        <p style={{ color: "rgba(255,255,255,.48)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
          You have the right to:
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: ".65rem", marginBottom: "1.25rem" }}>
          {[
            "Access your personal data",
            "Request correction or deletion",
            "Opt-out of marketing communications",
          ].map(item => (
            <li key={item} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: ".875rem", color: "rgba(255,255,255,.55)" }}>
              <ChevronRight size={14} style={{ color: "#E63946", flexShrink: 0 }} />
              {item}
            </li>
          ))}
        </ul>
        <p style={{ fontSize: ".875rem", color: "rgba(255,255,255,.38)", lineHeight: 1.7 }}>
          To exercise these rights, contact us at the details below.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    num: "08",
    icon: <RefreshCw size={20} />,
    title: "Changes to This Policy",
    content: (
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: ".65rem" }}>
        {[
          "We may update this Privacy Policy from time to time.",
          "Changes will be posted on this page with an updated effective date.",
        ].map(item => (
          <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: ".875rem", color: "rgba(255,255,255,.55)", lineHeight: 1.7 }}>
            <ChevronRight size={14} style={{ color: "#E63946", flexShrink: 0, marginTop: 2 }} />
            {item}
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "contact",
    num: "09",
    icon: <Mail size={20} />,
    title: "Contact Us",
    content: (
      <>
        <p style={{ fontSize: ".875rem", color: "rgba(255,255,255,.48)", lineHeight: 1.8, marginBottom: "1.25rem" }}>
          If you have any questions regarding this Privacy Policy, you can contact us:
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: ".85rem" }}>
          {[
            { icon: <Mail size={15} />,  label: "Email",   value: "info@javajinfo.in",  href: "mailto:info@javajinfo.in" },
            { icon: <Phone size={15} />, label: "Phone",   value: "+91-8790843433",      href: "tel:+918790843433" },
            { icon: <Globe size={15} />, label: "Website", value: "www.javajinfo.in",   href: "https://www.javajinfo.in" },
          ].map(c => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: 14, padding: "1rem 1.25rem", borderRadius: 14, background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", textDecoration: "none", transition: "border-color .25s,background .25s" }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = "rgba(230,57,70,.3)"; el.style.background = "rgba(230,57,70,.06)"; }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = "rgba(255,255,255,.07)"; el.style.background = "rgba(255,255,255,.03)"; }}>
              <div style={{ flexShrink: 0, width: 38, height: 38, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(230,57,70,.12)", border: "1px solid rgba(230,57,70,.22)", color: "#E63946" }}>
                {c.icon}
              </div>
              <div>
                <p style={{ fontSize: ".68rem", textTransform: "uppercase", letterSpacing: ".16em", color: "rgba(255,255,255,.3)", marginBottom: ".15rem" }}>{c.label}</p>
                <p style={{ fontSize: ".88rem", color: "rgba(255,255,255,.7)", fontWeight: 500 }}>{c.value}</p>
              </div>
            </a>
          ))}
        </div>
      </>
    ),
  },
] as const;

/* ─── Page ───────────────────────────────────────────────────── */
const PrivacyPolicy = () => {
  const [mouse, setMouse] = useState({ x: .5, y: .5 });
  const [activeId, setActiveId] = useState<string>("information-we-collect");

  useEffect(() => {
    const fn = (e: MouseEvent) => setMouse({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    window.addEventListener("mousemove", fn, { passive: true });
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  /* Scroll-spy */
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveId(entry.target.id);
      });
    }, { rootMargin: "-30% 0px -60% 0px" });

    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const orb = (fx: number, fy: number) => ({
    transform: `translate(${(mouse.x - .5) * fx}px,${(mouse.y - .5) * fy}px)`,
    transition: "transform .15s ease-out",
  });

  return (
    <Layout>
      <style>{`
        @keyframes heroReveal { from{opacity:0;transform:translateY(48px) skewY(3deg)} to{opacity:1;transform:translateY(0) skewY(0)} }
        @keyframes fadeLeft   { from{opacity:0;transform:translateX(-40px)} to{opacity:1;transform:translateX(0)} }
        @keyframes fadeRight  { from{opacity:0;transform:translateX(40px)}  to{opacity:1;transform:translateX(0)} }
        @keyframes subtlePulse{ 0%,100%{opacity:.4} 50%{opacity:.8} }
        @keyframes lineExpand { from{transform:scaleX(0);transform-origin:left} to{transform:scaleX(1)} }

        .pp-h1 { animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .05s both }
        .pp-h2 { animation:heroReveal .9s cubic-bezier(.16,1,.3,1) .2s  both }
        .pp-sub{ animation:fadeLeft   .9s cubic-bezier(.16,1,.3,1) .35s both }
        .pp-nav{ animation:fadeLeft   .9s cubic-bezier(.16,1,.3,1) .2s  both }
        .pp-body{ animation:fadeRight  .9s cubic-bezier(.16,1,.3,1) .25s both }

        .grid-dots{background-image:radial-gradient(circle,rgba(255,255,255,.05) 1px,transparent 1px);background-size:30px 30px}

        .pp-nav-link {
          display:flex;align-items:center;gap:8px;
          padding:.55rem .85rem;border-radius:10px;
          font-size:.78rem;font-weight:500;letter-spacing:.02em;
          text-decoration:none;
          color:rgba(255,255,255,.38);
          transition:background .2s,color .2s,border-color .2s;
          border:1px solid transparent;
          white-space:nowrap;
        }
        .pp-nav-link:hover { color:rgba(255,255,255,.75); background:rgba(255,255,255,.05); }
        .pp-nav-link.active {
          color:#E63946;
          background:rgba(230,57,70,.1);
          border-color:rgba(230,57,70,.25);
        }

        .pp-section-card {
          position:relative;border-radius:20px;overflow:hidden;
          background:rgba(255,255,255,.025);
          border:1px solid rgba(255,255,255,.07);
          padding:2rem;
          transition:border-color .35s;
        }
        .pp-section-card:hover { border-color:rgba(230,57,70,.2); }
      `}</style>

      {/* ══ HERO ════════════════════════════════════════════════ */}
      <section style={{ position: "relative", background: "#050505", overflow: "hidden", paddingTop: "9rem", paddingBottom: "6rem" }}>

        {/* Grain + dots */}
        <div className="pointer-events-none" style={{ position: "absolute", inset: 0, opacity: .045,
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='280' height='280'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='280' height='280' filter='url(%23n)'/%3E%3C/svg%3E")` }}/>
        <div className="grid-dots pointer-events-none" style={{ position: "absolute", inset: 0 }}/>

        {/* Parallax orbs */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position:"absolute", borderRadius:"50%", width:800, height:800, top:"-30%", left:"-20%", background:"radial-gradient(circle,rgba(230,57,70,.1) 0%,transparent 68%)", ...orb(18,12) }}/>
          <div style={{ position:"absolute", borderRadius:"50%", width:600, height:600, bottom:"-25%", right:"-15%", background:"radial-gradient(circle,rgba(255,107,53,.08) 0%,transparent 68%)", ...orb(-14,-9) }}/>
        </div>

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 1.5rem", textAlign: "center", position: "relative", zIndex: 1 }}>

          {/* Pill */}
          <div className="pp-sub" style={{ display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 999, padding: ".5rem 1.1rem", marginBottom: "2rem", border: "1px solid rgba(230,57,70,.28)", background: "rgba(230,57,70,.07)" }}>
            <Shield size={13} style={{ color: "#E63946" }}/>
            <span style={{ fontSize: ".72rem", textTransform: "uppercase", letterSpacing: ".22em", color: "#E63946", fontWeight: 600 }}>Privacy Policy</span>
          </div>

          <div style={{ overflow: "hidden", marginBottom: 4 }}>
            <h1 className="pp-h1" style={{ fontSize: "clamp(48px,7.5vw,100px)", fontWeight: 800, lineHeight: .92, color: "#fff", letterSpacing: "-.02em" }}>
              Your Privacy
            </h1>
          </div>
          <div style={{ overflow: "hidden", marginBottom: "1.75rem" }}>
            <h1 className="pp-h2" style={{ fontSize: "clamp(48px,7.5vw,100px)", fontWeight: 800, lineHeight: .92, letterSpacing: "-.02em", background: "linear-gradient(115deg,#E63946 0%,#FF6B35 55%,#FFD166 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Matters to Us
            </h1>
          </div>

          <p className="pp-sub" style={{ fontSize: "1.05rem", color: "rgba(255,255,255,.44)", maxWidth: 560, margin: "0 auto 1.5rem", lineHeight: 1.7 }}>
            At Javaj Info, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website{" "}
            <a href="https://www.javvajinfo.in" target="_blank" rel="noopener noreferrer"
              style={{ color: "#E63946", textDecoration: "none" }}>www.javvajinfo.in</a>
          </p>

          {/* Effective date badge */}
          <div className="pp-sub" style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 999, padding: ".4rem 1rem", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)" }}>
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#E63946", animation: "subtlePulse 2s ease-in-out infinite" }}/>
            <span style={{ fontSize: ".72rem", textTransform: "uppercase", letterSpacing: ".2em", color: "rgba(255,255,255,.35)" }}>
              Effective Date: 01-05-2026
            </span>
          </div>
        </div>

        <div style={{ position: "absolute", inset: "auto 0 0 0", height: 80, background: "linear-gradient(to bottom,transparent,#050505)", pointerEvents: "none" }}/>
      </section>

      {/* ══ MAIN CONTENT ════════════════════════════════════════ */}
      <section style={{ background: "#050505", position: "relative", paddingBottom: "6rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "4rem 1.5rem 0", display: "grid", gridTemplateColumns: "240px 1fr", gap: "3rem", alignItems: "start" }}>

          {/* ── Sticky sidebar nav ── */}
          <aside className="pp-nav" style={{ position: "sticky", top: 100 }}>
            <p style={{ fontSize: ".65rem", textTransform: "uppercase", letterSpacing: ".22em", color: "rgba(255,255,255,.22)", marginBottom: "1rem", paddingLeft: ".85rem" }}>
              Contents
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: ".2rem" }}>
              {SECTIONS.map(s => (
                <a key={s.id} href={`#${s.id}`} className={`pp-nav-link${activeId === s.id ? " active" : ""}`}>
                  <span style={{ fontSize: ".65rem", fontWeight: 700, opacity: .5, fontVariantNumeric: "tabular-nums" }}>{s.num}</span>
                  {s.title}
                </a>
              ))}
            </div>

            {/* Divider */}
            <div style={{ margin: "1.5rem .85rem 1.25rem", height: 1, background: "rgba(255,255,255,.07)" }}/>

            {/* Back home */}
            <Link to="/" style={{ display: "flex", alignItems: "center", gap: 6, padding: ".5rem .85rem", fontSize: ".78rem", color: "rgba(255,255,255,.3)", textDecoration: "none", transition: "color .2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#E63946"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,.3)"; }}>
              ← Back to Home
            </Link>
          </aside>

          {/* ── Sections ── */}
          <div className="pp-body" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {SECTIONS.map((s, i) => (
              <div key={s.id} id={s.id} className="pp-section-card">

                {/* Top accent bar */}
                <div style={{ position: "absolute", inset: "0 auto auto 0", right: 0, height: 2, background: "linear-gradient(90deg,#E63946,#FF6B35,transparent)", opacity: .5 }}/>

                {/* Ghost number */}
                <span style={{ position: "absolute", top: 12, right: 20, fontSize: 52, fontWeight: 800, color: "rgba(255,255,255,.04)", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>
                  {s.num}
                </span>

                {/* Header */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "1.5rem" }}>
                  <div style={{ flexShrink: 0, width: 44, height: 44, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(230,57,70,.12)", border: "1px solid rgba(230,57,70,.22)", color: "#E63946" }}>
                    {s.icon}
                  </div>
                  <div>
                    <p style={{ fontSize: ".65rem", textTransform: "uppercase", letterSpacing: ".2em", color: "rgba(230,57,70,.7)", marginBottom: ".15rem" }}>
                      Section {s.num}
                    </p>
                    <h2 style={{ fontSize: "clamp(1.05rem,2vw,1.3rem)", fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>
                      {s.title}
                    </h2>
                  </div>
                </div>

                {/* Body */}
                <div>{s.content}</div>

                {/* Bottom gradient rule */}
                <div style={{ marginTop: "1.5rem", height: 1, background: "linear-gradient(90deg,rgba(230,57,70,.3),rgba(255,107,53,.15),transparent)", opacity: .6 }}/>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile: stack sidebar below on small screens via @media */}
        <style>{`
          @media(max-width:768px){
            .pp-layout-grid{ grid-template-columns:1fr !important; }
            .pp-sidebar{ position:static !important; }
          }
        `}</style>
      </section>

      {/* ══ BOTTOM CTA ═════════════════════════════════════════ */}
      <section style={{ position: "relative", background: "#050505", paddingBottom: "5rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 55% at 50% 50%,rgba(230,57,70,.09) 0%,transparent 70%)", pointerEvents: "none" }}/>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(230,57,70,.28),transparent)" }}/>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "4rem 1.5rem 0", textAlign: "center", position: "relative", zIndex: 1 }}>
          <p style={{ fontSize: ".72rem", textTransform: "uppercase", letterSpacing: ".28em", color: "rgba(230,57,70,.8)", marginBottom: "1rem" }}>Questions?</p>
          <h2 style={{ fontSize: "clamp(28px,4.5vw,56px)", fontWeight: 800, color: "#fff", marginBottom: "1rem", lineHeight: 1.1 }}>
            We're here to{" "}
            <span style={{ background: "linear-gradient(115deg,#E63946,#FF6B35)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>help</span>
          </h2>
          <p style={{ fontSize: ".95rem", color: "rgba(255,255,255,.38)", maxWidth: 420, margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
            If you have any questions about our privacy practices, reach out directly.
          </p>
          <a href="mailto:info@javajinfo.in"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "1rem 2.4rem", borderRadius: 999, background: "linear-gradient(135deg,#E63946 0%,#FF6B35 100%)", color: "#fff", fontWeight: 700, fontSize: ".92rem", textDecoration: "none", boxShadow: "0 8px 28px rgba(230,57,70,.38)", transition: "transform .2s,box-shadow .2s" }}
            onMouseEnter={e => { const el = e.currentTarget; el.style.transform = "scale(1.03)"; el.style.boxShadow = "0 12px 36px rgba(230,57,70,.5)"; }}
            onMouseLeave={e => { const el = e.currentTarget; el.style.transform = "scale(1)"; el.style.boxShadow = "0 8px 28px rgba(230,57,70,.38)"; }}>
            <Mail size={17}/> info@javajinfo.in
          </a>
        </div>
      </section>

    </Layout>
  );
};

export default PrivacyPolicy;
