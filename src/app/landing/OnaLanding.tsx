import { useEffect, useRef, useState } from "react";
import { Activity, ArrowLeft, ArrowRight, Bell, Building2, Check, ClipboardCheck, FlaskConical, HeartPulse, Menu, Scale, Sparkles, Truck, UserRound, Heart, X } from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource-variable/newsreader/opsz.css";
import { landingAsset } from "./assets";
import { JourneyScenes } from "./JourneyScenes";
import { LandingCoverage, LandingPartners, partnerCount } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import journey from "./journey.json";
import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import nadInjectionVial from "../../assets/landing-reference/nad-injection-vial-v2.png";
import "./LandingOna.css";

// Version 2, laid out after ona.com: a quiet off-white page, a serif headline, white cards with
// hairline borders and dot-matrix figures. All copy and data come from the other versions.

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Our pharmacies", href: "#our-partners" },
  { label: "Quality", href: "#quality" },
  { label: "Sales", href: "?view=sales" },
];

const formulations = [
  { name: "NAD+", image: "Product-image-1.png" },
  { name: "Tri-Mix", image: "Product-image-2.png" },
  { name: "Nandrolone Decanoate", image: "Product-image-3.png" },
  { name: "Testosterone Cypionate", image: "Product-image-4.png" },
  { name: "Sermorelin", image: "Product-image-5.png" },
  { name: "Glutathione", image: "Product-image-6.png" },
];

type DotPattern = "catalog" | "checkout" | "dashboard" | "coverage";
const platform: { title: string; body: string; link: string; href: string; pattern: DotPattern }[] = [
  { title: "One catalog", body: "Every compounding pharmacy has its own portal and pricing sheet. ScriptLinkRx puts them in one catalog.", link: "Explore the catalog", href: "?view=sales-catalog", pattern: "catalog" },
  { title: "One checkout", body: "One login and one checkout, instead of a portal, fax line or phone call for each pharmacy.", link: "See how ordering works", href: "#how-it-works", pattern: "checkout" },
  { title: "One dashboard", body: "Every partner pharmacy in one dashboard. Add partners without adding work.", link: "Meet our pharmacies", href: "#our-partners", pattern: "dashboard" },
  { title: "Nationwide access", body: "Deliver compliant compounding services across the country—wherever your patients are.", link: "See pharmacy coverage", href: "#coverage-map", pattern: "coverage" },
];

const journeyIcons = [UserRound, ClipboardCheck, FlaskConical, Truck, Bell];

const sourcing = [
  { tag: "503A", title: "Personalized prescriptions for individual patients", body: "Compounded medications tailored to each patient’s prescription." },
  { tag: "503B", title: "Office-use products for your practice", body: "Source medications for in-office care through our pharmacy network." },
];

const checks = [
  { title: "Sterility", detail: "Batch checked for purity and contaminants" },
  { title: "Sourcing", detail: "FDA-registered, GMP-certified ingredients" },
  { title: "USP <797> / <800>", detail: "Aligned with compounding safety standards" },
  { title: "Third-party testing", detail: "Independently verified before release" },
  { title: "Dosage form", detail: "Tailored to the patient’s treatment plan" },
];

const specialties = [
  { icon: Activity, title: "Hormone Therapy", body: "Injectable, topical, and oral HRT and TRT solutions for men and women." },
  { icon: Scale, title: "Weight Management", body: "Injectable and oral solutions for medically supervised weight management." },
  { icon: Heart, title: "Sexual Health", body: "Personalized treatments that help men and women restore confidence and intimacy." },
  { icon: Sparkles, title: "Hair & Skin", body: "Topical and oral formulations for hair restoration and healthier skin." },
  { icon: HeartPulse, title: "General Health & Wellness", body: "Topical, oral, and injectable solutions for everyday wellness needs." },
];

const testimonials = [
  { quote: "I can now offer precise dermatology prescriptions without sourcing headaches. My patients get exactly what they need, when they need it.", name: "Dr. Michael Chen", role: "Dermatologist, Advanced Skin Care" },
  { quote: "ScriptlinkRx cut our turnaround time by 50% and boosted client satisfaction with custom anti-aging formulas. Our clients love the results!", name: "Sarah Johnson", role: "Med Spa Owner, Rejuvenate" },
  { quote: "Since partnering with ScriptlinkRx, our weight loss clinic has expanded offerings by 30%. The custom metabolic compounds have been a game-changer for our patients.", name: "Dr. Lisa Rodriguez", role: "Director, New Life Weight Management" },
];

const stats = [
  { value: `${partnerCount}+`, label: "Pharmacies", body: "Empower your pharmacy to grow and serve more patients with our all-in-one compounding platform." },
  { value: "5,000+", label: "Product SKUs", body: "Access thousands of compounding formulas and customizable options to meet diverse patient needs." },
  { value: "1250+", label: "Clinics", body: "Partner with clinics nationwide and expand access to personalized compounding care." },
  { value: "50+", label: "Nationwide access", body: "Deliver compliant compounding services across the country—wherever your patients are." },
];

const certifications = [
  { name: "LegitScript", image: "legitscript-logo.svg", width: 162, height: 62 },
  { name: "PCAB", image: "cert-pcab.png", width: 142, height: 83 },
  { name: "NABP", image: "cert-nabp.png", width: 195, height: 62 },
];

const footerGroups = [
  { label: "Categories", links: specialties.map(specialty => ({ label: specialty.title, href: "#specialty-services" })) },
  { label: "Platform", links: [{ label: "How it works", href: "#how-it-works" }, { label: "Our pharmacies", href: "#our-partners" }, { label: "Quality", href: "#quality" }, { label: "Coverage", href: "#coverage-map" }] },
  { label: "Main", links: [{ label: "Homepage", href: "#hero" }, { label: "Request a demo", href: "?view=request-demo" }, { label: "View Catalog", href: "?view=sales-catalog" }, { label: "Sales", href: "?view=sales" }] },
  { label: "Legal", links: [{ label: "Privacy Policy", href: "https://scriptlinkrx.com/privacy-policy" }, { label: "Terms and Services", href: "https://scriptlinkrx.com/terms-and-services" }] },
];

// Dot-matrix figures: 10 x 9 dots, each 0 (faint), 1 (mid) or 2 (ink).
const COLS = 10;
const ROWS = 9;
const patterns: Record<DotPattern, (c: number, r: number) => number> = {
  // Rows of a list, each a different length.
  catalog: (c, r) => r % 2 === 0 ? 0 : c === 0 ? 2 : c <= [8, 5, 7, 4][(r - 1) / 2] + 1 ? (c === 1 ? 0 : 2) : 0,
  // Many lines narrowing to one.
  checkout: (c, r) => { const half = (ROWS - 1 - r) * .56 + .5; const d = Math.abs(c - 4.5); return d <= half ? 2 : d <= half + 1 ? 1 : 0; },
  // Bars of a chart.
  dashboard: (c, r) => { const height = [3, 5, 4, 6, 5, 7, 6, 8, 7, 9][c]; return r >= ROWS - height ? (r === ROWS - height ? 1 : 2) : 0; },
  // A filled disc with a lighter rim.
  coverage: (c, r) => { const d = Math.hypot(c - 4.5, (r - 4) * 1.1); return d <= 3.2 ? 2 : d <= 4.4 ? 1 : 0; },
};

function DotMatrix({ pattern }: { pattern: DotPattern }) {
  return <svg className="on-dots" viewBox={`0 0 ${COLS * 11} ${ROWS * 11}`} aria-hidden="true" focusable="false">
    {Array.from({ length: COLS * ROWS }, (_, i) => {
      const c = i % COLS;
      const r = Math.floor(i / COLS);
      const level = patterns[pattern](c, r);
      return <circle key={i} cx={c * 11 + 5.5} cy={r * 11 + 5.5} r="2.6" data-level={level} style={level === 2 ? { animationDelay: `${(c + r) * -180}ms` } : undefined} />;
    })}
  </svg>;
}

function Arrow() {
  return <ArrowRight className="on-arrow" size={15} strokeWidth={1.6} aria-hidden="true" />;
}

const STEP_MS = 5200;

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function OnaLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [step, setStep] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [quote, setQuote] = useState(0);
  const journeyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const wide = window.matchMedia("(min-width: 960px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", close);
    wide.addEventListener("change", closeWide);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", closeWide); };
  }, [menuOpen]);

  // The journey card advances on its own while it is on screen and nobody is pointing at it.
  useEffect(() => {
    const element = journeyRef.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: .3 });
    observer.observe(element);
    let waited = 0;
    const timer = window.setInterval(() => {
      if (!visible || motion.matches || document.hidden || element.matches(":hover, :focus-within")) return;
      waited += 400;
      if (waited >= STEP_MS) { waited = 0; setStep(value => (value + 1) % journey.length); }
    }, 400);
    const reset = () => { waited = 0; };
    element.addEventListener("on:reset", reset);
    return () => { clearInterval(timer); observer.disconnect(); motion.removeEventListener("change", syncMotion); element.removeEventListener("on:reset", reset); };
  }, []);

  const selectStep = (index: number) => { setStep(index); journeyRef.current?.dispatchEvent(new Event("on:reset")); };
  const moveQuote = (by: number) => setQuote(value => (value + by + testimonials.length) % testimonials.length);

  return <>
    <header className="on-header" data-scrolled={scrolled}>
      <div className="on-header-row">
        <a className="on-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home">
          <img alt="" width="27" height="22" src={landingAsset("new_logo.svg")} />
          <span>Scriptlinkrx</span>
        </a>
        <nav className="on-nav" aria-label="Main navigation">
          {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="on-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="on-chip on-login" href="?view=login">Log in</a>
          <a className="on-chip on-chip-strong" href="?view=register">Get started</a>
          <button type="button" className="on-chip on-menu-toggle" aria-expanded={menuOpen} aria-controls="on-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="on-mobile-navigation" className="on-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}<Arrow /></a>)}
        <a href="?view=login">Log in<Arrow /></a>
        <a href="?view=request-demo">Request a demo<Arrow /></a>
      </nav>}
    </header>

    <section id="hero" className="on-hero" aria-labelledby="on-hero-title">
      <h1 id="on-hero-title">Your compounding network. <span>All in one platform.</span></h1>
      <p className="on-hero-lede">Simplify compounding, boost your offerings, and elevate patient care—no matter your specialty.</p>
      <div className="on-actions">
        <a className="on-button" href="?view=register">Get started</a>
        <a className="on-button on-button-quiet" href="?view=sales-catalog">Explore the catalog</a>
      </div>
      <div className="on-card on-shelf">
        <p className="on-shelf-note"><span>5,000+ formulations</span> from {partnerCount} licensed partner pharmacies</p>
        <ul>
          {formulations.map(item => <li key={item.name}>
            <img src={landingAsset(item.image)} alt={`${item.name} vial`} width="960" height="1280" decoding="async" />
            <span>{item.name}</span>
          </li>)}
        </ul>
      </div>
    </section>

    <LandingPartners />

    <section id="platform" className="on-section" aria-labelledby="on-platform-title">
      <div className="on-card on-platform">
        <h2 id="on-platform-title" className="on-heading">Your compounding network, connected. <span>One catalog, one checkout and one dashboard across {partnerCount} licensed pharmacies.</span></h2>
        <div className="on-platform-grid">
          {platform.map(item => <article key={item.title}>
            <div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <a className="on-link" href={item.href}>{item.link}<Arrow /></a>
            </div>
            <DotMatrix pattern={item.pattern} />
          </article>)}
        </div>
      </div>
    </section>

    <section className="on-section" aria-labelledby="on-work-title">
      <h2 id="on-work-title" className="on-heading on-heading-open">From your practice to your patient’s door. <span>One connected journey. Every step in view.</span></h2>

      <article id="how-it-works" className="on-card on-feature" ref={journeyRef}>
        <div className="on-feature-media on-scene"><JourneyScenes index={step} reduced={reduced} /></div>
        <div className="on-feature-copy">
          <h3>Your order journey</h3>
          <p>{journey[step].description}</p>
          <ol className="on-rows">
            {journey.map((item, index) => {
              const Icon = journeyIcons[index];
              return <li key={item.title}>
                <button type="button" className="on-row" aria-pressed={index === step} onClick={() => selectStep(index)}>
                  <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                  <span>{item.title}</span>
                  <small aria-hidden="true">{String(index + 1).padStart(2, "0")}</small>
                </button>
              </li>;
            })}
          </ol>
          <a className="on-link" href="?view=request-demo">See it in action<Arrow /></a>
        </div>
      </article>

      <article className="on-card on-feature on-feature-flip">
        <div className="on-feature-media on-vials" aria-hidden="true">
          <img src={landingAsset("Product-image-2.png")} alt="" width="960" height="1280" loading="lazy" decoding="async" />
          <img src={testosteroneCypionate} alt="" width="1084" height="1429" loading="lazy" decoding="async" />
          <img src={landingAsset("Product-image-6.png")} alt="" width="480" height="640" loading="lazy" decoding="async" />
        </div>
        <div className="on-feature-copy">
          <h3>Two ways to source</h3>
          <p>Patient-specific prescriptions and office-use stock, from the same pharmacy network.</p>
          <ul className="on-rows">
            {sourcing.map(item => <li key={item.tag}>
              <a className="on-row on-row-tall" href="?view=sales-catalog">
                <b>{item.tag}</b>
                <span>{item.title}<em>{item.body}</em></span>
                <Arrow />
              </a>
            </li>)}
          </ul>
        </div>
      </article>

      <article id="quality" className="on-card on-feature">
        <div className="on-feature-media on-lab" aria-hidden="true">
          <img src={nadInjectionVial} alt="" width="916" height="1142" loading="lazy" decoding="async" />
          <div className="on-lab-report">
            <p>Inspection report <span><Check size={12} strokeWidth={2.4} />Passed</span></p>
            {checks.map(check => <div key={check.title}><Check size={13} strokeWidth={2.2} /><span>{check.title}</span></div>)}
          </div>
        </div>
        <div className="on-feature-copy">
          <h3>Pharmacy-grade quality, in every formulation</h3>
          <ul className="on-rows">
            {checks.map(check => <li key={check.title}>
              <div className="on-row on-row-tall on-row-static">
                <Check size={17} strokeWidth={1.6} aria-hidden="true" />
                <span>{check.title}<em>{check.detail}</em></span>
              </div>
            </li>)}
          </ul>
        </div>
      </article>
    </section>

    <section id="specialty-services" className="on-section" aria-labelledby="on-specialty-title">
      <div className="on-photo">
        <img src={landingAsset("cta-banner.png")} alt="" loading="lazy" decoding="async" />
        <h2 id="on-specialty-title">Custom compounding solutions for a wide range of specialties.</h2>
        <div className="on-photo-list">
          <ul className="on-rows">
            {specialties.map(item => {
              const Icon = item.icon;
              return <li key={item.title}>
                <a className="on-row on-row-tall" href="?view=sales-catalog">
                  <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                  <span>{item.title}<em>{item.body}</em></span>
                  <Arrow />
                </a>
              </li>;
            })}
          </ul>
          <a className="on-link" href="?view=sales-catalog">Explore the catalog<Arrow /></a>
        </div>
      </div>
    </section>

    <section id="feedback" className="on-section on-proof" aria-labelledby="on-proof-title">
      <h2 id="on-proof-title" className="on-visually-hidden">What our customers say</h2>
      <figure className="on-quote">
        {/* Every quote sits in the same grid cell, so the panel keeps the height of the longest one. */}
        <div className="on-quote-stack">
          {testimonials.map((item, index) => <div key={item.name} data-active={index === quote} aria-hidden={index !== quote}>
            <p>{item.name} · {item.role}</p>
            <blockquote>“{item.quote}”</blockquote>
          </div>)}
        </div>
        <div className="on-quote-controls">
          <button type="button" aria-label="Previous testimonial" onClick={() => moveQuote(-1)}><ArrowLeft size={16} strokeWidth={1.6} /></button>
          <span aria-hidden="true">{quote + 1} / {testimonials.length}</span>
          <button type="button" aria-label="Next testimonial" onClick={() => moveQuote(1)}><ArrowRight size={16} strokeWidth={1.6} /></button>
        </div>
      </figure>
      <ul className="on-stats">
        {stats.map(stat => <li key={stat.label} className="on-card">
          <strong>{stat.value}</strong>
          <h3>{stat.label}</h3>
          <p>{stat.body}</p>
        </li>)}
      </ul>
    </section>

    <div className="on-coverage"><LandingCoverage /></div>

    <section id="certifications" className="on-section" aria-labelledby="on-cert-title">
      <h2 id="on-cert-title" className="on-heading on-heading-open">Certifications behind every partnership. <span>LegitScript, PCAB and NABP.</span></h2>
      <ul className="on-certs">
        {certifications.map(item => <li key={item.name} className="on-card">
          <img src={landingAsset(item.image)} alt={`${item.name} Certification`} width={item.width} height={item.height} loading="lazy" decoding="async" />
        </li>)}
      </ul>
    </section>

    <section id="cta" className="on-cta" aria-labelledby="on-cta-title">
      <h2 id="on-cta-title">Ready to simplify pharmacy fulfillment?</h2>
      <p>Discover how ScriptLink can help your clinic streamline operations and expand treatment offerings.</p>
      <div className="on-actions">
        <a className="on-button" href="?view=request-demo">Request Demo</a>
        <a className="on-button on-button-quiet" href="?view=register">Get started</a>
      </div>
    </section>

    <footer id="footer" className="on-footer">
      <div className="on-card">
        <div className="on-footer-top">
          <div className="on-footer-brand">
            <a className="on-brand" href="#hero" aria-label="Back to top">
              <img alt="" width="27" height="22" src={landingAsset("new_logo.svg")} />
              <span>Scriptlinkrx</span>
            </a>
            <p>Simplify compounding, boost your offerings, and elevate patient care—no matter your specialty.</p>
          </div>
          {footerGroups.map(group => <div key={group.label} className="on-footer-group">
            <p>{group.label}</p>
            <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>)}
        </div>
        <div className="on-footer-bottom">
          <p>© 2026 <a href="https://scriptlinkrx.com">ScriptLinkRx</a>. All rights reserved.</p>
          <a href="https://www.linkedin.com/company/scriptlinkrx" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://www.instagram.com/scriptlinkrx" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a className="on-footer-badge" href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer"><Building2 size={14} strokeWidth={1.6} aria-hidden="true" />LegitScript certified</a>
        </div>
      </div>
    </footer>
  </>;
}
