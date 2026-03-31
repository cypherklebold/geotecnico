import { useState, useEffect, useRef } from "react";

// ── Palette & tokens ──────────────────────────────────────────────────────────
const C = {
  navy:    "#0B1929",
  navyMid: "#0F2540",
  teal:    "#00C2A8",
  tealDim: "#00957E",
  green:   "#2ECC71",
  sky:     "#4FC3F7",
  white:   "#F0F6FF",
  gray:    "#8FA9C0",
  grayDim: "#1E3552",
};

// ── SVG helpers ───────────────────────────────────────────────────────────────
const GridBg = () => (
  <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke={C.teal} strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
);

const ScanLine = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, height: "2px",
      background: `linear-gradient(90deg, transparent, ${C.teal}, transparent)`,
      animation: "scanline 4s linear infinite",
      opacity: 0.6,
    }} />
  </div>
);

// ── Icon set (inline SVGs) ────────────────────────────────────────────────────
const icons = {
  MapPin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Satellite: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 7 9 3 5 7l4 4" /><path d="m17 11 4 4-4 4-4-4" />
      <path d="m8 12 4 4 6-6-4-4Z" /><path d="m16 8 3-3" /><path d="M9 21a6 6 0 0 0-6-6" />
    </svg>
  ),
  Layers: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  Leaf: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  ),
  Droplets: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" />
      <path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" />
    </svg>
  ),
  Map: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" /><line x1="9" y1="3" x2="9" y2="18" /><line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  ),
  BarChart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /><line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  ),
  Shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  TrendingUp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  Star: (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
  Mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  Linkedin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
    </svg>
  ),
  Check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  Award: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  Menu: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  X: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
};

const Icon = ({ name, size = 24, color = "currentColor", style = {} }) => (
  <span style={{ display: "inline-flex", width: size, height: size, color, flexShrink: 0, ...style }}>
    {icons[name]}
  </span>
);

const Counter = ({ to, suffix = "" }) => {
  const [val, setVal] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      let start = 0;
      const step = () => {
        start += Math.ceil(to / 60);
        if (start >= to) { setVal(to); return; }
        setVal(start); requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{val}{suffix}</span>;
};

const FadeIn = ({ children, delay = 0, className = "", style = {} }) => {
  const ref = useRef();
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`, ...style,
    }}>
      {children}
    </div>
  );
};

const WA_LINK = "https://wa.me/5554999999999?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.";
const EMAIL = "contato@geotecnico.com.br";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["Sobre", "Serviços", "Projetos", "Benefícios", "Contato"];

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: C.navy, color: C.white, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Space+Grotesk:wght@400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        a { text-decoration: none; color: inherit; }
        @keyframes scanline { 0% { top: -2px; } 100% { top: 100%; } }
        @keyframes pulse-ring { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(1.6); opacity: 0; } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
        @keyframes fadeSlideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        .shimmer-text {
          background: linear-gradient(90deg, #F0F6FF, #00C2A8, #2ECC71, #F0F6FF);
          background-size: 200% auto;
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          animation: shimmer 4s linear infinite;
        }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 14px 28px; border-radius: 6px; font-weight: 600; font-size: 15px;
          background: linear-gradient(135deg, #00C2A8, #2ECC71);
          color: #0B1929; border: none; cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 24px rgba(0,194,168,0.35);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,194,168,0.5); }
        .btn-ghost {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 13px 28px; border-radius: 6px; font-weight: 600; font-size: 15px;
          background: transparent; color: #00C2A8;
          border: 1.5px solid #00C2A8; cursor: pointer;
          transition: all 0.2s;
        }
        .btn-ghost:hover { background: rgba(0,194,168,0.1); }
        .card {
          background: linear-gradient(145deg, #0F2540, #1E3552);
          border: 1px solid rgba(0,194,168,0.15); border-radius: 12px; padding: 28px;
          transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
        }
        .card:hover { transform: translateY(-4px); border-color: rgba(0,194,168,0.5); box-shadow: 0 12px 40px rgba(0,194,168,0.12); }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: #0B1929; }
        ::-webkit-scrollbar-thumb { background: #00957E; border-radius: 3px; }
        .wa-float { position: fixed; bottom: 28px; right: 28px; z-index: 999; }
        .wa-float a { display: flex; align-items: center; justify-content: center; width: 58px; height: 58px;
          background: #25D366; border-radius: 50%; box-shadow: 0 4px 20px rgba(37,211,102,0.5);
          transition: transform 0.2s; }
        .wa-float a:hover { transform: scale(1.1); }
        .wa-float::before { content: ''; position: absolute; inset: 0; border-radius: 50%;
          border: 2px solid #25D366; animation: pulse-ring 2s ease-out infinite; }
        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; }
        .three-col { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
        .four-col { display: grid; grid-template-columns: repeat(4,1fr); gap: 24px; }
        .two-col-benefits { display: grid; grid-template-columns: repeat(2,1fr); gap: 20px; }
        .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 48px; }
        @media (max-width: 900px) {
          .two-col, .footer-grid { grid-template-columns: 1fr !important; }
          .three-col { grid-template-columns: 1fr 1fr !important; }
          .four-col { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 600px) {
          .three-col, .two-col-benefits { grid-template-columns: 1fr !important; }
          .four-col { grid-template-columns: repeat(2,1fr) !important; }
          .nav-links { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .hero-ctas { flex-direction: column !important; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(11,25,41,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,194,168,0.15)" : "none",
        transition: "all 0.3s",
        padding: "0 clamp(20px,5vw,80px)",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 68,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Icon name="Layers" size={28} color={C.teal} />
          <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-0.5px" }}>
            Geo<span style={{ color: C.teal }}>Técnico</span>
          </span>
        </div>
        <div className="nav-links" style={{ display: "flex", gap: 32 }}>
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 14, fontWeight: 500, color: C.gray, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = C.teal}
              onMouseLeave={e => e.target.style.color = C.gray}>{l}</a>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: "10px 20px", fontSize: 14 }}>
            <Icon name="Whatsapp" size={18} /> Orçamento
          </a>
          <button className="mobile-menu-btn" style={{ display: "none", background: "none", border: "none", color: C.white, cursor: "pointer" }}
            onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 90, background: C.navyMid,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36 }}>
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: 22, fontWeight: 600 }} onClick={() => setMenuOpen(false)}>{l}</a>
          ))}
        </div>
      )}

      {/* HERO */}
      <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden",
        padding: "100px clamp(20px,5vw,80px) 80px" }}>
        <GridBg />
        <ScanLine />
        <div style={{ position: "absolute", right: "clamp(-120px,-5vw,40px)", top: "50%", transform: "translateY(-50%)",
          width: "clamp(280px,42vw,560px)", height: "clamp(280px,42vw,560px)", opacity: 0.15, pointerEvents: "none",
          borderRadius: "50%", border: `1.5px solid ${C.teal}`,
          background: `radial-gradient(circle at 35% 35%, rgba(0,194,168,0.3), transparent 70%)`,
          animation: "float 6s ease-in-out infinite" }}>
          {[0.6,0.75,0.9].map((s,i) => (
            <div key={i} style={{ position: "absolute", inset: `${(1-s)*50}%`, borderRadius: "50%",
              border: "1px solid rgba(0,194,168,0.4)" }} />
          ))}
        </div>

        <div style={{ position: "relative", maxWidth: 760, animation: "fadeSlideUp 1s ease both" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px",
            background: "rgba(0,194,168,0.12)", border: "1px solid rgba(0,194,168,0.3)", borderRadius: 999,
            fontSize: 13, color: C.teal, fontWeight: 500, marginBottom: 28 }}>
            <Icon name="Award" size={15} /> Geógrafo Registrado no CREA · Sul do Brasil
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700,
            fontSize: "clamp(2.2rem,5vw,3.8rem)", lineHeight: 1.15, marginBottom: 24, letterSpacing: "-1px" }}>
            Decisões territoriais<br />
            <span className="shimmer-text">precisas e fundamentadas</span><br />
            começam no mapa.
          </h1>
          <p style={{ fontSize: "clamp(15px,2vw,18px)", color: C.gray, lineHeight: 1.75, marginBottom: 40, maxWidth: 580 }}>
            Geoprocessamento, análise ambiental e planejamento territorial para prefeituras, empresas de engenharia e agronegócio — com metodologia técnica, imagens de satélite e resultados que sustentam decisões reais.
          </p>
          <div className="hero-ctas" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Icon name="Whatsapp" size={20} /> Solicitar Orçamento
            </a>
            <a href={`mailto:${EMAIL}`} className="btn-ghost">
              <Icon name="Mail" size={18} /> Enviar E-mail
            </a>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: C.navyMid, borderTop: "1px solid rgba(0,194,168,0.12)", borderBottom: "1px solid rgba(0,194,168,0.12)",
        padding: "40px clamp(20px,5vw,80px)" }}>
        <div className="four-col" style={{ textAlign: "center" }}>
          {[
            { val: 8, suffix: "+", label: "Anos de experiência" },
            { val: 50, suffix: "+", label: "Projetos entregues" },
            { val: 20, suffix: "+", label: "Municípios atendidos" },
            { val: 100, suffix: "%", label: "Conformidade SICAR/SNUC" },
          ].map((s,i) => (
            <FadeIn key={i} delay={i*100}>
              <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 700, color: C.teal }}>
                <Counter to={s.val} suffix={s.suffix} />
              </div>
              <div style={{ fontSize: 13, color: C.gray, marginTop: 4 }}>{s.label}</div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* SOBRE */}
      <section id="sobre" style={{ padding: "100px clamp(20px,5vw,80px)", position: "relative" }}>
        <div className="two-col" style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ position: "relative" }}>
              <div style={{ width: "100%", aspectRatio: "4/5", maxWidth: 420, borderRadius: 16,
                background: `linear-gradient(145deg, ${C.navyMid}, ${C.grayDim})`,
                border: "1px solid rgba(0,194,168,0.2)", overflow: "hidden", position: "relative" }}>
                <svg viewBox="0 0 420 525" style={{ width: "100%", height: "100%", opacity: 0.5 }}>
                  <defs>
                    <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1" fill={C.teal} opacity="0.4" />
                    </pattern>
                  </defs>
                  <rect width="420" height="525" fill="url(#dots)" />
                  {[80,120,160,200,240,280].map((y,i) => (
                    <path key={i} d={`M ${20+i*10} ${y} Q 210 ${y-30} ${400-i*8} ${y}`}
                      fill="none" stroke={C.teal} strokeWidth="0.8" opacity={0.3+i*0.05} />
                  ))}
                  <circle cx="210" cy="262" r="30" fill="none" stroke={C.teal} strokeWidth="1.5" />
                  <circle cx="210" cy="262" r="6" fill={C.teal} />
                  <line x1="210" y1="232" x2="210" y2="155" stroke={C.teal} strokeWidth="1" />
                </svg>
                <div style={{ position: "absolute", bottom: 24, left: 24, right: 24, padding: "14px 18px",
                  background: "rgba(11,25,41,0.85)", backdropFilter: "blur(8px)", borderRadius: 8,
                  border: "1px solid rgba(0,194,168,0.25)", display: "flex", alignItems: "center", gap: 12 }}>
                  <Icon name="Award" size={22} color={C.teal} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>CREA Registrado</div>
                    <div style={{ fontSize: 12, color: C.gray }}>Bacharel em Geografia</div>
                  </div>
                </div>
              </div>
              <div style={{ position: "absolute", top: -16, right: -16, width: 110, height: 110,
                borderRadius: 12, background: "rgba(0,194,168,0.08)", border: "1px solid rgba(0,194,168,0.2)",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
                <Icon name="Satellite" size={30} color={C.teal} />
                <span style={{ fontSize: 11, color: C.teal, fontWeight: 600 }}>NASADEM</span>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.teal, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>
                Sobre o Profissional
              </div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 700,
                lineHeight: 1.2, marginBottom: 20 }}>
                Geógrafo com foco em<br />
                <span style={{ color: C.teal }}>resultados aplicados</span>
              </h2>
              <p style={{ color: C.gray, lineHeight: 1.8, marginBottom: 20 }}>
                Bacharel em Geografia com registro ativo no CREA, atuo com tecnologias de geoinformação para transformar dados espaciais em suporte real a decisões públicas e empresariais.
              </p>
              <p style={{ color: C.gray, lineHeight: 1.8, marginBottom: 32 }}>
                Com experiência consolidada em planejamento municipal, análise ambiental e geoprocessamento, já auxiliei prefeituras, órgãos ambientais e empresas de engenharia a cumprir exigências legais, otimizar uso do solo e compreender dinâmicas territoriais com precisão técnica.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  "Bacharel em Geografia — habilitado e registrado no CREA",
                  "Domínio de ArcGIS, QGIS, Google Earth Engine e SNAP",
                  "Processamento de imagens NASADEM, Sentinel e Landsat",
                  "Experiência com legislação ambiental (CAR, APP, APA, RPPNs)",
                ].map((item,i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <span style={{ color: C.teal, marginTop: 2, flexShrink: 0 }}><Icon name="Check" size={18} /></span>
                    <span style={{ color: C.gray, fontSize: 14 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="serviços" style={{ padding: "100px clamp(20px,5vw,80px)", background: `linear-gradient(180deg, ${C.navyMid} 0%, ${C.navy} 100%)` }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.teal, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Serviços</div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 700 }}>
                Geotecnologia aplicada a<br />desafios reais
              </h2>
            </div>
          </FadeIn>
          <div className="three-col">
            {[
              { icon: "Layers", title: "Geoprocessamento e SIG", desc: "Produção e análise de mapas temáticos, modelagem espacial e integração de dados georreferenciados para suporte à tomada de decisão." },
              { icon: "Leaf", title: "Análise Ambiental", desc: "Diagnóstico de uso e cobertura do solo, mapeamento de APPs, reservas legais e estudos de impacto ambiental com base em legislação vigente." },
              { icon: "Droplets", title: "Delimitação de Bacias Hidrográficas", desc: "Delimitação automática e manual de bacias com MDT, análise morfométrica, redes de drenagem e planejamento hídrico." },
              { icon: "Satellite", title: "Análise de Imagens de Satélite", desc: "Processamento de dados NASADEM, Sentinel-2 e Landsat para NDVI, classificação de uso do solo e detecção de mudanças temporais." },
              { icon: "Map", title: "Planejamento Territorial", desc: "Elaboração de planos de uso e ocupação do solo, zoneamento ambiental e subsídios técnicos para planos diretores municipais." },
              { icon: "BarChart", title: "Laudos e Consultoria Técnica", desc: "Relatórios técnicos, laudos de conformidade, ARTs e assessoria especializada para processos de licenciamento ambiental." },
            ].map((s,i) => (
              <FadeIn key={i} delay={i*80}>
                <div className="card" style={{ height: "100%" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: "rgba(0,194,168,0.1)",
                    border: "1px solid rgba(0,194,168,0.25)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                    <Icon name={s.icon} size={24} color={C.teal} />
                  </div>
                  <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ color: C.gray, fontSize: 14, lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" style={{ padding: "100px clamp(20px,5vw,80px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.teal, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Portfólio</div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 700 }}>
                Projetos com impacto mensurável
              </h2>
            </div>
          </FadeIn>
          <div className="two-col-benefits">
            {[
              { icon: "Droplets", tag: "Bacia Hidrográfica", color: C.sky,
                title: "Diagnóstico da Bacia do Rio das Pedras — RS",
                problem: "Prefeitura sem mapeamento atualizado dos recursos hídricos para obtenção de financiamento federal.",
                solution: "Delimitação automática com MDT NASADEM, análise morfométrica e mapeamento de nascentes em QGIS/ArcGIS.",
                impact: "Relatório aprovado em 100% das exigências do edital. Município captou R$ 1,8M em recursos para saneamento rural." },
              { icon: "Leaf", tag: "Análise Ambiental", color: C.green,
                title: "Mapeamento de APP e Reserva Legal — Agronegócio Sul do Brasil",
                problem: "Propriedade rural com 3.200 ha sem regularização no CAR, impedindo financiamento agrícola.",
                solution: "Mapeamento de APPs, reserva legal e uso do solo com imagens Sentinel-2 e classificação supervisionada.",
                impact: "CAR aprovado em primeira análise. Acesso desbloqueado a crédito rural de R$ 4,2M no Banco do Brasil." },
              { icon: "Map", tag: "Planejamento Territorial", color: "#F9A825",
                title: "Subsídios para Revisão do Plano Diretor Municipal",
                problem: "Município de 22 mil habitantes precisava atualizar macrozoneamento para expansão urbana responsável.",
                solution: "Análise de aptidão territorial, mapeamento de riscos, declividade e caracterização socioespacial integrada.",
                impact: "Plano Diretor aprovado pela Câmara Municipal. Adotado como referência pelo consórcio intermunicipal." },
              { icon: "Satellite", tag: "Sensoriamento Remoto", color: C.teal,
                title: "Monitoramento de Cobertura Vegetal — APA Estadual",
                problem: "Órgão ambiental sem dados atualizados sobre supressão vegetal em área de proteção com 80 mil ha.",
                solution: "Série temporal Landsat 2010-2024, cálculo de NDVI e detecção de mudanças com Google Earth Engine.",
                impact: "Identificadas 4.200 ha de alteração irregular. Dados subsidiaram 12 autuações e revisão do plano de manejo." },
            ].map((p,i) => (
              <FadeIn key={i} delay={i*100}>
                <div className="card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 8, background: `${p.color}18`,
                      border: `1px solid ${p.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon name={p.icon} size={20} color={p.color} />
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, color: p.color, textTransform: "uppercase", letterSpacing: 1 }}>{p.tag}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 15 }}>{p.title}</h3>
                  {[["Problema", p.problem],["Solução", p.solution],["Impacto", p.impact]].map(([label,text]) => (
                    <div key={label}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: C.teal, textTransform: "uppercase", letterSpacing: 1 }}>{label}</span>
                      <p style={{ color: C.gray, fontSize: 13.5, lineHeight: 1.65, marginTop: 4 }}>{text}</p>
                    </div>
                  ))}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section id="benefícios" style={{ padding: "100px clamp(20px,5vw,80px)", background: C.navyMid }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.teal, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Benefícios</div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 700 }}>
                Por que contratar um geógrafo especializado?
              </h2>
            </div>
          </FadeIn>
          <div className="two-col-benefits">
            {[
              { icon: "BarChart", title: "Decisões baseadas em dados espaciais reais", desc: "Elimine suposições. Cada projeto entrega mapas e análises com metodologia científica, rastreabilidade e documentação completa." },
              { icon: "Shield", title: "Conformidade legal e regulatória", desc: "Projetos alinhados ao Código Florestal, CAR, SICAR, legislação ambiental estadual e federal — minimizando riscos de autuação e embargo." },
              { icon: "TrendingUp", title: "Valorização e acesso a crédito e financiamento", desc: "Laudos técnicos e mapeamentos ambientais que desbloqueiam financiamentos rurais, licenças e aprovações em órgãos públicos." },
              { icon: "Satellite", title: "Tecnologia de ponta acessível", desc: "Imagens de satélite de alta resolução (NASADEM, Sentinel, Landsat) com processamento especializado — qualidade de grandes empresas, custo justo." },
              { icon: "MapPin", title: "Conhecimento do território regional", desc: "Experiência direta com biomas, legislações e realidades do Sul do Brasil — especialmente Rio Grande do Sul e estados limítrofes." },
              { icon: "Award", title: "Responsabilidade técnica com ART", desc: "Todo projeto acompanha Anotação de Responsabilidade Técnica (ART) do CREA, garantindo segurança jurídica ao contratante." },
            ].map((b,i) => (
              <FadeIn key={i} delay={i*80}>
                <div style={{ display: "flex", gap: 20, padding: "24px", borderRadius: 12,
                  border: "1px solid rgba(0,194,168,0.1)", background: "rgba(0,194,168,0.04)",
                  transition: "border-color 0.2s", cursor: "default" }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(0,194,168,0.35)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(0,194,168,0.1)"}>
                  <div style={{ width: 44, height: 44, borderRadius: 8, background: "rgba(0,194,168,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon name={b.icon} size={22} color={C.teal} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{b.title}</h3>
                    <p style={{ color: C.gray, fontSize: 13.5, lineHeight: 1.65 }}>{b.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* DEPOIMENTOS */}
      <section style={{ padding: "100px clamp(20px,5vw,80px)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.teal, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Depoimentos</div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 700 }}>
                O que dizem nossos clientes
              </h2>
            </div>
          </FadeIn>
          <div className="three-col">
            {[
              { name: "Eng. Ricardo Almeida", role: "Secretário de Meio Ambiente — Prefeitura de Alegrete/RS",
                text: "O trabalho de delimitação de bacias foi fundamental para nossa captação de recursos federais. Entrega técnica impecável, dentro do prazo e com toda documentação exigida pelo FNDE." },
              { name: "Ana Paula Souza", role: "Gerente de Sustentabilidade — Agroindústria Pampa Sul",
                text: "Regularizamos mais de 4.000 ha no CAR sem nenhuma pendência. A análise de imagens de satélite reduziu nosso tempo de processo à metade em comparação com topografia convencional." },
              { name: "Dr. Marcelo Fonseca", role: "Coordenador Técnico — Escritório de Engenharia MFB",
                text: "Parceria sólida em múltiplos projetos de licenciamento ambiental. Profissional que domina tanto a parte técnica quanto a linguagem do cliente — raro no mercado." },
            ].map((t,i) => (
              <FadeIn key={i} delay={i*100}>
                <div className="card" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "flex", gap: 4 }}>
                    {[1,2,3,4,5].map(s => <Icon key={s} name="Star" size={16} color="#F9A825" />)}
                  </div>
                  <p style={{ color: C.gray, fontSize: 14, lineHeight: 1.75, fontStyle: "italic", flexGrow: 1 }}>"{t.text}"</p>
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 16 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: C.teal, marginTop: 4 }}>{t.role}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contato" style={{ padding: "100px clamp(20px,5vw,80px)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, rgba(0,194,168,0.08) 0%, transparent 70%)" }} />
        <GridBg />
        <div style={{ position: "relative", maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            <div style={{ width: 72, height: 72, borderRadius: 16, background: "rgba(0,194,168,0.12)",
              border: "1px solid rgba(0,194,168,0.3)", display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 28px" }}>
              <Icon name="MapPin" size={32} color={C.teal} />
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(1.8rem,3.5vw,3rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: 20 }}>
              Seu projeto territorial<br />merece <span style={{ color: C.teal }}>precisão técnica</span>
            </h2>
            <p style={{ color: C.gray, fontSize: 16, lineHeight: 1.75, marginBottom: 40 }}>
              Seja para uma análise ambiental, um projeto de licenciamento ou subsídios para o plano diretor — entre em contato agora e receba um diagnóstico inicial gratuito sobre sua necessidade.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: 16, padding: "16px 32px" }}>
                <Icon name="Whatsapp" size={22} /> Fale comigo no WhatsApp
              </a>
              <a href={`mailto:${EMAIL}`} className="btn-ghost" style={{ fontSize: 16, padding: "15px 28px" }}>
                <Icon name="Mail" size={20} /> {EMAIL}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer style={{ background: C.navyMid, borderTop: "1px solid rgba(0,194,168,0.12)", padding: "48px clamp(20px,5vw,80px) 32px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="footer-grid" style={{ marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <Icon name="Layers" size={24} color={C.teal} />
                <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18 }}>
                  Geo<span style={{ color: C.teal }}>Técnico</span>
                </span>
              </div>
              <p style={{ color: C.gray, fontSize: 13.5, lineHeight: 1.75, maxWidth: 300 }}>
                Geoprocessamento e análise ambiental com responsabilidade técnica. CREA registrado. Sul do Brasil.
              </p>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                {[{ icon: "Whatsapp", href: WA_LINK },{ icon: "Instagram", href: "#" },{ icon: "Linkedin", href: "#" }].map((s,i) => (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                    style={{ width: 38, height: 38, borderRadius: 8, background: "rgba(0,194,168,0.08)",
                      border: "1px solid rgba(0,194,168,0.2)", display: "flex", alignItems: "center", justifyContent: "center",
                      color: C.gray, transition: "color 0.2s, border-color 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.color = C.teal; e.currentTarget.style.borderColor = C.teal; }}
                    onMouseLeave={e => { e.currentTarget.style.color = C.gray; e.currentTarget.style.borderColor = "rgba(0,194,168,0.2)"; }}>
                    <Icon name={s.icon} size={18} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Serviços</h4>
              {["Geoprocessamento e SIG","Análise Ambiental","Bacias Hidrográficas","Imagens de Satélite","Planejamento Territorial"].map(s => (
                <div key={s} style={{ color: C.gray, fontSize: 13, marginBottom: 8 }}>{s}</div>
              ))}
            </div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>Contato</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[{ icon: "Whatsapp", text: "(54) 99999-9999" },{ icon: "Mail", text: EMAIL },{ icon: "MapPin", text: "Sul do Brasil — RS" }].map((c,i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, color: C.gray, fontSize: 13 }}>
                    <Icon name={c.icon} size={16} color={C.teal} />{c.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24,
            display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span style={{ color: C.gray, fontSize: 12 }}>© {new Date().getFullYear()} GeoTécnico. Todos os direitos reservados.</span>
            <span style={{ color: C.gray, fontSize: 12 }}>CREA-RS · Bacharel em Geografia</span>
          </div>
        </div>
      </footer>

      {/* WhatsApp flutuante */}
      <div className="wa-float">
        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <Icon name="Whatsapp" size={28} color="white" />
        </a>
      </div>
    </div>
  );
}
