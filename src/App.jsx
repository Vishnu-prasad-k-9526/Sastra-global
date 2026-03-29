import { useEffect, useRef, useState } from "react";
import {
  Code2, Users, Globe, Zap, Shield, BarChart3,
  ChevronRight, ArrowUpRight, Menu, X,
  GraduationCap, Cpu, Network, CheckCircle2, Star,
} from "lucide-react";
 
// ─── CSS keyframe animations injected once into <head> ────────────────────
// We do this instead of Framer Motion — zero extra dependencies.
 
const GLOBAL_STYLES = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes pulse-dot {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.3; }
  }
  @keyframes scrollBob {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(6px); }
  }
  @keyframes barGrow {
    from { height: 0%; }
    to   { height: var(--bar-h); }
  }
 
  .anim-fadeUp  { animation: fadeUp  0.6s cubic-bezier(0.22,1,0.36,1) both; }
  .anim-fadeIn  { animation: fadeIn  0.5s ease both; }
  .anim-d1      { animation-delay: 0.1s; }
  .anim-d2      { animation-delay: 0.2s; }
  .anim-d3      { animation-delay: 0.3s; }
  .anim-d4      { animation-delay: 0.4s; }
  .anim-d5      { animation-delay: 0.55s; }
  .anim-d6      { animation-delay: 0.7s; }
 
  .pulse-dot    { animation: pulse-dot 2s ease-in-out infinite; }
  .scroll-bob   { animation: scrollBob 1.5s ease-in-out infinite; }
 
  /* Trigger on .in-view — added by IntersectionObserver */
  .reveal       { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.22,1,0.36,1); }
  .reveal.in-view { opacity: 1; transform: translateY(0); }
  .reveal-d1    { transition-delay: 0.1s; }
  .reveal-d2    { transition-delay: 0.2s; }
  .reveal-d3    { transition-delay: 0.3s; }
  .reveal-d4    { transition-delay: 0.4s; }
 
  .bar-anim {
    height: 0%;
    transition: height 0.65s cubic-bezier(0.22,1,0.36,1);
  }
  .bar-anim.in-view { height: var(--bar-h); }
`;
 
function GlobalStyles() {
  useEffect(() => {
    const tag = document.createElement("style");
    tag.textContent = GLOBAL_STYLES;
    document.head.appendChild(tag);
    return () => document.head.removeChild(tag);
  }, []);
  return null;
}
 
// ─── IntersectionObserver hook — replaces Framer Motion's useInView ────────
 
function useReveal(options = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("in-view"); observer.disconnect(); } },
      { threshold: 0.12, rootMargin: "-60px", ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}
 
// ─── Logo ──────────────────────────────────────────────────────────────────
 
function ShastraLogo({ small = false }) {
  const [err, setErr] = useState(false);
 
  if (err) {
    return (
      <div className="flex items-center gap-2">
        <div
          className="flex items-center justify-center rounded-xl text-white font-black"
          style={{ width: small ? 30 : 36, height: small ? 30 : 36, fontSize: small ? 16 : 20, background: "linear-gradient(135deg,#1B3A6B,#2d5096)" }}
        >S</div>
        <div className="leading-none">
          <div className="text-white font-bold" style={{ fontSize: small ? 11 : 13, letterSpacing: "0.05em" }}>SHASTRA GLOBAL</div>
          <div style={{ color: "#6b9fd4", fontSize: 8, letterSpacing: "0.18em" }}>SERVICES</div>
        </div>
      </div>
    );
  }
 
  return (
    <div className="bg-white flex items-center justify-center" style={{ borderRadius: 10, padding: small ? "4px 10px" : "6px 14px" }}>
      <img
        src="/logo.png"
        alt="Shastra Global Services"
        style={{ height: small ? 28 : 36, maxWidth: small ? 120 : 160, objectFit: "contain" }}
        onError={() => setErr(true)}
      />
    </div>
  );
}
 
// ─── Navbar ────────────────────────────────────────────────────────────────
 
function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
 
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
 
  const links = ["Services", "About", "Talent", "Contact"];
 
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={
        scrolled
          ? { background: "rgba(2,6,23,0.88)", backdropFilter: "blur(20px)", boxShadow: "0 1px 0 rgba(27,58,107,0.3),0 4px 32px rgba(0,0,0,0.5)" }
          : { background: "transparent" }
      }
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <ShastraLogo small />
 
        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 list-none m-0 p-0">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="text-slate-400 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 no-underline">
                {l}
              </a>
            </li>
          ))}
        </ul>
 
        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" className="text-sm text-slate-300 hover:text-white transition-colors px-4 py-2 no-underline">Sign In</a>
          <a
            href="#contact"
            className="text-sm text-white font-semibold px-4 py-2 rounded-lg no-underline transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#1B3A6B,#2d5096)" }}
          >Get Started</a>
        </div>
 
        {/* Mobile toggle */}
        <button className="md:hidden text-slate-300 hover:text-white transition-colors bg-transparent border-0 cursor-pointer p-1" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
 
      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden" style={{ background: "rgba(2,6,23,0.98)", backdropFilter: "blur(20px)", boxShadow: "0 1px 0 rgba(27,58,107,0.3)" }}>
          <ul className="px-6 py-5 flex flex-col gap-4 list-none m-0 p-6">
            {links.map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="text-slate-300 hover:text-white text-base font-medium transition-colors block py-1 no-underline">
                  {l}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="block text-center text-white font-medium px-4 py-2.5 rounded-lg no-underline transition-opacity hover:opacity-90"
                style={{ background: "linear-gradient(135deg,#1B3A6B,#2d5096)" }}>
                Get Started
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
 
// ─── Hero ──────────────────────────────────────────────────────────────────
 
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Dot grid */}
      <div className="absolute inset-0" style={{ opacity: 0.03, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
 
      {/* Glow orbs — pure CSS, no Framer */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute rounded-full" style={{ top: "15%", left: "50%", transform: "translateX(-50%)", width: 600, height: 600, background: "rgba(27,58,107,0.22)", filter: "blur(130px)" }} />
        <div className="absolute rounded-full" style={{ top: "30%", left: "20%", width: 380, height: 380, background: "rgba(45,80,150,0.12)", filter: "blur(100px)" }} />
      </div>
 
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
 
        {/* Badge */}
        <div className="anim-fadeIn anim-d1 inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8"
          style={{ background: "rgba(27,58,107,0.25)", border: "1px solid rgba(45,80,150,0.45)" }}>
          <span className="pulse-dot w-1.5 h-1.5 rounded-full" style={{ background: "#6b9fd4" }} />
          <span className="text-xs font-medium tracking-wider uppercase" style={{ color: "#6b9fd4" }}>IT Services &amp; Talent Development</span>
        </div>
 
        {/* Logo card */}
        <div className="anim-fadeUp anim-d2 flex justify-center mb-10">
          <div className="bg-white rounded-2xl px-10 py-5 inline-flex items-center"
            style={{ boxShadow: "0 0 60px rgba(27,58,107,0.45),0 8px 32px rgba(0,0,0,0.4)" }}>
            <img
              src="/logo.png"
              alt="Shastra Global Services"
              style={{ height: 88, width: "auto", objectFit: "contain" }}
              onError={(e) => {
                e.target.parentElement.innerHTML = `
                  <div style="display:flex;align-items:center;gap:14px">
                    <div style="width:60px;height:60px;background:linear-gradient(135deg,#1B3A6B,#2d5096);border-radius:14px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:28px;font-weight:900;font-family:system-ui">S</div>
                    <div style="text-align:left">
                      <div style="color:#1B3A6B;font-size:18px;font-weight:800;letter-spacing:-0.02em;font-family:system-ui;line-height:1.1">SHASTRA GLOBAL</div>
                      <div style="color:#2d5096;font-size:10px;letter-spacing:0.2em;font-family:system-ui;margin-top:3px">SERVICES</div>
                      <div style="color:#888;font-size:9px;letter-spacing:0.1em;font-family:system-ui;margin-top:3px">nurturing talents with quality</div>
                    </div>
                  </div>`;
              }}
            />
          </div>
        </div>
 
        {/* Headline */}
        <h1 className="anim-fadeUp anim-d3 text-5xl sm:text-6xl lg:text-[72px] font-bold text-white leading-tight tracking-tight mb-5">
          Powering Growth Through{" "}
          <span style={{ background: "linear-gradient(135deg,#93b8e0 0%,#2d5096 55%,#1B3A6B 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            People &amp; Technology
          </span>
        </h1>
 
        {/* Tagline */}
        <p className="anim-fadeUp anim-d4 text-xl sm:text-2xl text-slate-400 font-light italic mb-4 tracking-wide">
          "Nurturing Talents with Quality"
        </p>
 
        {/* Mission — shortened */}
        <p className="anim-fadeUp anim-d5 max-w-xl mx-auto text-slate-400 text-base leading-relaxed mb-10">
          Bridging world-class IT solutions with the human capital that powers them — excellence through technology and talent.
        </p>
 
        {/* CTA buttons */}
        <div className="anim-fadeUp anim-d6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#services"
            className="flex items-center gap-2 text-white font-semibold px-7 py-3.5 rounded-xl no-underline transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#1B3A6B,#2d5096)", boxShadow: "0 0 28px rgba(27,58,107,0.5)" }}>
            Explore Services <ChevronRight size={16} />
          </a>
          <a href="#talent"
            className="flex items-center gap-2 text-slate-200 hover:text-white font-medium px-7 py-3.5 rounded-xl no-underline transition-colors"
            style={{ border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.03)" }}>
            Talent Programs <ArrowUpRight size={15} />
          </a>
        </div>
 
        {/* Trust bar */}
        <div className="anim-fadeIn anim-d6 mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {["500+ Placements", "98% Client Retention", "15+ Countries", "10 Yrs Excellence"].map((s, i) => (
            <div key={i} className="flex items-center gap-2 text-slate-500 text-sm">
              <CheckCircle2 size={13} style={{ color: "#6b9fd4" }} />
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>
 
      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <span className="text-slate-600 text-xs tracking-widest uppercase">Scroll</span>
        <div className="scroll-bob w-px h-8 bg-gradient-to-b from-slate-600 to-transparent" />
      </div>
    </section>
  );
}
 
// ─── Stats ─────────────────────────────────────────────────────────────────
 
function Stats() {
  const ref = useReveal();
  const items = [
    { val: "500+", lbl: "Professionals Placed" },
    { val: "98%",  lbl: "Client Retention" },
    { val: "15+",  lbl: "Global Markets" },
    { val: "10yr", lbl: "Excellence" },
  ];
  return (
    <section className="bg-slate-950 py-14 px-6" style={{ borderTop: "1px solid rgba(27,58,107,0.3)", borderBottom: "1px solid rgba(27,58,107,0.3)" }}>
      <div ref={ref} className="reveal max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {items.map(({ val, lbl }) => (
          <div key={lbl}>
            <div className="text-4xl sm:text-5xl font-bold text-white mb-1 tracking-tight">{val}</div>
            <div className="text-slate-500 text-sm">{lbl}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
 
// ─── Services ──────────────────────────────────────────────────────────────
 
const SERVICES = [
  { icon: Code2,         title: "Software Development",   desc: "End-to-end engineering from architecture to deployment, built to scale.", wide: true },
  { icon: GraduationCap, title: "Talent Development",     desc: "Upskilling programs, mentorship, and certification tracks for IT roles." },
  { icon: Network,       title: "IT Infrastructure",      desc: "Cloud migration, DevOps automation, and enterprise network architecture." },
  { icon: Users,         title: "IT Staffing",            desc: "Vetted tech professionals — contract, permanent, and executive search." },
  { icon: Shield,        title: "Cybersecurity",          desc: "Threat intelligence, compliance advisory, and security architecture." },
  { icon: BarChart3,     title: "Digital Transformation", desc: "Strategy consulting to modernize workflows and digital products.", wide: true },
];
 
function ServiceCard({ icon: Icon, title, desc, wide, delay }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${delay} group rounded-2xl p-6 cursor-default transition-all duration-300${wide ? " md:col-span-2" : ""}`}
      style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(27,58,107,0.28)" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(45,80,150,0.55)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(27,58,107,0.28)"; }}
    >
      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(27,58,107,0.18)" }}>
        <Icon size={18} style={{ color: "#6b9fd4" }} />
      </div>
      <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
      <div className="mt-4 flex items-center gap-1 text-sm font-medium" style={{ color: "#475569" }}>
        Learn more <ArrowUpRight size={13} />
      </div>
    </div>
  );
}
 
function Services() {
  const hRef = useReveal();
  const delays = ["reveal-d1", "reveal-d2", "reveal-d3", "reveal-d4", "reveal-d1", "reveal-d2"];
  return (
    <section id="services" className="bg-slate-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div ref={hRef} className="reveal text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase mb-3 block" style={{ color: "#6b9fd4" }}>What We Do</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">Full-Spectrum IT Excellence</h2>
          <p className="max-w-lg mx-auto text-slate-400 text-sm leading-relaxed">
            From infrastructure to talent pipelines — quality at every layer.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((s, i) => <ServiceCard key={s.title} {...s} delay={delays[i]} />)}
        </div>
      </div>
    </section>
  );
}
 
// ─── Talent Section ────────────────────────────────────────────────────────
 
const PILLARS = [
  { icon: Cpu,  label: "Technical Mastery", text: "Hands-on labs, real projects, industry tooling" },
  { icon: Star, label: "Mentorship First",  text: "1:1 coaching from senior engineers" },
  { icon: Globe,label: "Global Placement",  text: "Opportunities in 15+ countries" },
  { icon: Zap,  label: "Rapid Upskilling",  text: "Intensive cohorts for fast progression" },
];
 
const BAR_HEIGHTS = [80, 65, 90, 75, 95, 70, 88];
const BAR_DAYS    = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
 
function TalentSection() {
  const textRef  = useReveal();
  const imageRef = useReveal();
  const barsRef  = useRef(null);
  const [barsVisible, setBarsVisible] = useState(false);
 
  useEffect(() => {
    const el = barsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setBarsVisible(true); obs.disconnect(); } }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
 
  return (
    <section id="talent" className="bg-[#060a0f] py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
 
        {/* Left */}
        <div ref={textRef} className="reveal">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase mb-3 block" style={{ color: "#6b9fd4" }}>Talent Development</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-5 leading-tight">
            We Don't Just Place Talent.{" "}
            <span style={{ color: "#6b9fd4" }}>We Build It.</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Rigorous training combined with strategic career development — shaping professionals who define roles, not just fill them.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {PILLARS.map(({ icon: Icon, label, text }, i) => (
              <div key={label} className="flex gap-3 p-4 rounded-xl" style={{ border: "1px solid rgba(27,58,107,0.3)", background: "rgba(27,58,107,0.06)" }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(27,58,107,0.22)" }}>
                  <Icon size={14} style={{ color: "#6b9fd4" }} />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold mb-0.5">{label}</p>
                  <p className="text-slate-500 text-xs leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
 
        {/* Right: image + analytics widget */}
        <div ref={imageRef} className="reveal reveal-d2 relative">
          <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: "4/5" }}>
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80&auto=format&fit=crop"
              alt="Team collaboration"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(2,6,23,0.85) 0%, transparent 60%)" }} />
 
            {/* Analytics card */}
            <div ref={barsRef} className="absolute bottom-5 left-5 right-5 rounded-xl p-4"
              style={{ background: "rgba(2,6,23,0.88)", border: "1px solid rgba(27,58,107,0.42)", backdropFilter: "blur(12px)" }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-white text-sm font-semibold">Active Learners</span>
                <span className="text-xs font-medium" style={{ color: "#6b9fd4" }}>▲ 32% YoY</span>
              </div>
              <div className="flex gap-1 items-end" style={{ height: 40 }}>
                {BAR_HEIGHTS.map((h, i) => (
                  <div key={i} className="flex-1 flex items-end rounded-sm overflow-hidden" style={{ background: "#1e293b", height: "100%" }}>
                    <div
                      className="w-full rounded-sm"
                      style={{
                        "--bar-h": `${h}%`,
                        height: barsVisible ? `${h}%` : "0%",
                        background: "linear-gradient(to top, #1B3A6B, #6b9fd4)",
                        transition: `height 0.65s cubic-bezier(0.22,1,0.36,1) ${i * 0.08}s`,
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between">
                {BAR_DAYS.map(d => <span key={d} className="text-slate-500" style={{ fontSize: 9 }}>{d}</span>)}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 rounded-full pointer-events-none" style={{ width: 220, height: 220, background: "rgba(27,58,107,0.14)", filter: "blur(70px)" }} />
        </div>
      </div>
    </section>
  );
}
 
// ─── About ─────────────────────────────────────────────────────────────────
 
function About() {
  const textRef  = useReveal();
  const imgRef   = useReveal();
 
  return (
    <section id="about" className="bg-[#060a0f] py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
 
        {/* Image collage */}
        <div ref={imgRef} className="reveal grid grid-cols-2 gap-3 relative">
          <div className="rounded-2xl overflow-hidden" style={{ aspectRatio: "1" }}>
            <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&q=80&auto=format&fit=crop" alt="Tech team" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden mt-8" style={{ aspectRatio: "1" }}>
            <img src="https://images.unsplash.com/photo-1573497491765-dccce02b29df?w=500&q=80&auto=format&fit=crop" alt="Professional" className="w-full h-full object-cover" />
          </div>
          <div className="rounded-2xl overflow-hidden col-span-2" style={{ aspectRatio: "2/1" }}>
            <img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80&auto=format&fit=crop" alt="Office" className="w-full h-full object-cover" />
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-full pointer-events-none" style={{ width: 180, height: 180, background: "rgba(27,58,107,0.14)", filter: "blur(60px)" }} />
        </div>
 
        {/* Text */}
        <div ref={textRef} className="reveal reveal-d2">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase mb-3 block" style={{ color: "#6b9fd4" }}>Our Philosophy</span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-5 leading-tight">
            Where Technology Meets Human Potential
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Shastra Global was founded on a conviction: the best technology outcomes are inseparable from the quality of people behind them. We deliver world-class IT solutions while building the talent ecosystems that sustain them — precision, patience, and an unrelenting commitment to quality.
          </p>
          <a href="#contact"
            className="inline-flex items-center gap-2 text-white font-semibold pb-0.5 no-underline transition-colors"
            style={{ borderBottom: "1px solid #2d5096" }}
            onMouseEnter={e => e.currentTarget.style.borderBottomColor="#6b9fd4"}
            onMouseLeave={e => e.currentTarget.style.borderBottomColor="#2d5096"}>
            Start a conversation <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
 
// ─── Contact ───────────────────────────────────────────────────────────────
 
function Contact() {
  const ref = useReveal();
  return (
    <section id="contact" className="bg-slate-950 py-24 px-6">
      <div ref={ref} className="reveal max-w-2xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-8"
          style={{ background: "rgba(27,58,107,0.22)", border: "1px solid rgba(27,58,107,0.5)" }}>
          <Zap size={22} style={{ color: "#6b9fd4" }} />
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4 leading-tight">
          Ready to Transform Your{" "}
          <span style={{ background: "linear-gradient(135deg,#93b8e0,#2d5096)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Digital Future?
          </span>
        </h2>
        <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-md mx-auto">
          Let's talk about accelerating your business or career. Our team responds within 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="mailto:hello@shastraglobal.com"
            className="flex items-center justify-center gap-2 w-full sm:w-auto text-white font-semibold px-8 py-3.5 rounded-xl no-underline transition-opacity hover:opacity-90"
            style={{ background: "linear-gradient(135deg,#1B3A6B,#2d5096)", boxShadow: "0 0 28px rgba(27,58,107,0.4)" }}>
            Get in Touch <ChevronRight size={15} />
          </a>
          <a href="#services"
            className="flex items-center justify-center w-full sm:w-auto text-slate-300 hover:text-white font-medium px-8 py-3.5 rounded-xl no-underline transition-colors"
            style={{ border: "1px solid rgba(27,58,107,0.4)", background: "rgba(27,58,107,0.05)" }}>
            View Services
          </a>
        </div>
      </div>
    </section>
  );
}
 
// ─── Footer ────────────────────────────────────────────────────────────────
 
const FOOTER_LINKS = {
  Company:   ["About", "Careers", "Blog", "Press"],
  Services:  ["IT Solutions", "Talent Programs", "Staffing", "Consulting"],
  Resources: ["Case Studies", "Documentation", "Support", "Legal"],
};
 
function Footer() {
  return (
    <footer className="bg-[#060a0f] pt-14 pb-8 px-6" style={{ borderTop: "1px solid rgba(27,58,107,0.25)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4"><ShastraLogo small /></div>
            <p className="text-slate-500 text-sm leading-relaxed" style={{ maxWidth: 180 }}>Nurturing Talents with Quality — globally.</p>
          </div>
          {Object.entries(FOOTER_LINKS).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white text-xs font-semibold tracking-wider uppercase mb-4">{group}</h4>
              <ul className="space-y-2.5 list-none m-0 p-0">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-slate-500 text-sm no-underline transition-colors hover:text-slate-300"
                      onMouseEnter={e => e.currentTarget.style.color="#6b9fd4"}
                      onMouseLeave={e => e.currentTarget.style.color="#64748b"}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p className="text-slate-600 text-sm">© 2025 Shastra Global Services. All rights reserved.</p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms", "Cookies"].map(item => (
              <a key={item} href="#" className="text-slate-600 hover:text-slate-400 text-xs no-underline transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
 
// ─── App Root ──────────────────────────────────────────────────────────────
 
export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 antialiased">
      <GlobalStyles />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <TalentSection />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
 