import { useEffect, useRef, useState } from "react";
import { Activity, ArrowRight, ArrowUp, Bell, BookOpen, Check, ChevronDown, CircleDashed, ClipboardCheck, FlaskConical, Heart, HeartPulse, Inbox, LoaderCircle, MapPin, Menu, Microscope, PackageCheck, Paperclip, Pill, Plus, Scale, ShieldCheck, Sparkles, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import { JourneyScenes } from "./JourneyScenes";
import { LandingCoverage, LandingPartners, partnerCount } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import journey from "./journey.json";
import partners from "./partners.json";
import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import "./LandingHoplite.css";

// Version 3, laid out after hoplite.sh: a warm grey page in near-black ink, plain-weight system
// headlines, mono uppercase labels, soft "key" buttons, a product window sitting on a sunset glow
// and a flow diagram of what goes in and what comes out. Copy and figures come from the other
// versions; names and order numbers inside the product mock-ups are fictional.

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Our pharmacies", href: "#our-partners" },
  { label: "Quality", href: "#quality" },
  { label: "Sales", href: "?view=sales" },
];

const specialties = [
  { icon: Activity, title: "Hormone Therapy", short: "Hormone", body: "Injectable, topical, and oral HRT and TRT solutions for men and women." },
  { icon: Scale, title: "Weight Management", short: "Weight", body: "Injectable and oral solutions for medically supervised weight management." },
  { icon: Heart, title: "Sexual Health", short: "Sexual health", body: "Personalized treatments that help men and women restore confidence and intimacy." },
  { icon: Sparkles, title: "Hair & Skin", short: "Hair & skin", body: "Topical and oral formulations for hair restoration and healthier skin." },
  { icon: HeartPulse, title: "General Health & Wellness", short: "Wellness", body: "Topical, oral, and injectable solutions for everyday wellness needs." },
];

const checks = [
  { icon: ShieldCheck, title: "Sterility", detail: "Batch checked for purity and contaminants." },
  { icon: FlaskConical, title: "Sourcing", detail: "FDA-registered, GMP-certified ingredients." },
  { icon: ClipboardCheck, title: "USP <797> / <800>", detail: "Aligned with compounding safety standards." },
  { icon: Microscope, title: "Third-party testing", detail: "Independently verified before release." },
  { icon: Pill, title: "Dosage form", detail: "Tailored to the patient’s treatment plan." },
];

const journeyIcons = [UserRound, ClipboardCheck, FlaskConical, Truck, Bell];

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
  { label: "Platform", links: [{ label: "One catalog", href: "#platform" }, { label: "How it works", href: "#how-it-works" }, { label: "503A and 503B", href: "#sourcing" }, { label: "Quality", href: "#quality" }] },
  { label: "Categories", links: specialties.map(item => ({ label: item.title, href: "#sourcing" })) },
  { label: "Network", links: [{ label: "Our pharmacies", href: "#our-partners" }, { label: "Coverage", href: "#coverage-map" }, { label: "Certifications", href: "#quality" }, { label: "Feedback", href: "#feedback" }] },
  { label: "Main", links: [{ label: "Homepage", href: "#hero" }, { label: "Request a demo", href: "?view=request-demo" }, { label: "View Catalog", href: "?view=sales-catalog" }, { label: "Sales", href: "?view=sales" }] },
  { label: "Legal", links: [{ label: "Privacy Policy", href: "https://scriptlinkrx.com/privacy-policy" }, { label: "Terms and Services", href: "https://scriptlinkrx.com/terms-and-services" }] },
];

// Fictional orders shown in the product mock-ups.
const sidebarOrders = [
  { title: "NAD+ · patient-specific", tag: "503A", age: "4m", state: "review" },
  { title: "Tri-Mix · patient-specific", tag: "503A", age: "3h", state: "review" },
  { title: "Sermorelin · patient-specific", tag: "503A", age: "6h", state: "review" },
];
const sidebarRunning = [
  { title: "Testosterone Cypionate · office use", tag: "503B", age: "12m" },
  { title: "Glutathione · office use", tag: "503B", age: "18m" },
];
const hubOrders = [
  { name: "NAD+", state: "done" }, { name: "Tri-Mix", state: "done" }, { name: "Nandrolone Decanoate", state: "done" },
  { name: "Testosterone Cypionate", state: "done" }, { name: "Sermorelin", state: "run" }, { name: "Glutathione", state: "run" },
  { name: "Refill · NAD+", state: "queued" },
];
const hubLogos = partners.filter(partner => partner.image).slice(0, 6);

function Arrow() {
  return <ArrowRight className="hl-arrow" size={14} strokeWidth={1.8} aria-hidden="true" />;
}

function StateIcon({ state }: { state: string }) {
  if (state === "done") return <Check className="hl-state hl-state-done" size={13} strokeWidth={2.4} />;
  if (state === "run") return <LoaderCircle className="hl-state hl-state-run" size={13} strokeWidth={2.2} />;
  return <CircleDashed className="hl-state" size={13} strokeWidth={2} />;
}

// The hero's product window: order list, one order's activity, and its summary. Decorative.
function AppWindow() {
  return <div className="hl-app" aria-hidden="true">
    <aside className="hl-app-side">
      <div className="hl-app-lights"><i /><i /><i /></div>
      <ul className="hl-app-nav">
        <li><Plus size={14} strokeWidth={1.8} />New order</li>
        <li data-on="true"><Inbox size={14} strokeWidth={1.8} />Orders</li>
        <li><BookOpen size={14} strokeWidth={1.8} />Catalog</li>
      </ul>
      <p className="hl-app-label">Delivered</p>
      <ul className="hl-app-orders">
        {sidebarOrders.map((order, index) => <li key={order.title} data-on={index === 0}>
          <Check className="hl-state hl-state-done" size={13} strokeWidth={2.4} />
          <span>{order.title}<small><b>{order.tag}</b>{order.age}</small></span>
        </li>)}
      </ul>
      <p className="hl-app-label">In progress <em>2</em></p>
      <ul className="hl-app-orders">
        {sidebarRunning.map(order => <li key={order.title}>
          <LoaderCircle className="hl-state hl-state-run" size={13} strokeWidth={2.2} />
          <span>{order.title}<small><b>{order.tag}</b>{order.age}</small></span>
        </li>)}
      </ul>
      <div className="hl-app-account"><i>LW</i><span>Lakeside Wellness<small>Clinic account</small></span><ChevronDown size={13} strokeWidth={1.8} /></div>
    </aside>
    <div className="hl-app-main">
      <div className="hl-app-bar"><span>Orders</span><span>/</span><Check className="hl-state hl-state-done" size={13} strokeWidth={2.4} /><b>NAD+ · patient-specific</b><em>Order</em><em data-on="true">#4821</em></div>
      <div className="hl-app-thread">
        <p className="hl-app-ask">This patient needs a custom strength we can’t stock. Route it to a licensed partner.</p>
        <p className="hl-app-worked">Routed in 42s<ChevronDown size={12} strokeWidth={1.8} /></p>
        <ul className="hl-app-feed">
          <li><MapPin size={13} strokeWidth={1.8} />Check licensed states <code>patient state</code></li>
          <li><FlaskConical size={13} strokeWidth={1.8} />Match a partner pharmacy <code>503A</code></li>
          <li><ClipboardCheck size={13} strokeWidth={1.8} />Send the prescription</li>
        </ul>
        <p>Matched a licensed, USP-compliant partner pharmacy in the patient’s state. Compounding has started.</p>
        <ul className="hl-app-feed">
          <li><Microscope size={13} strokeWidth={1.8} />Batch QA <span className="hl-app-chip">Sterility<b>✓</b></span><span className="hl-app-chip">Third-party<b>✓</b></span></li>
          <li><Truck size={13} strokeWidth={1.8} />Ship to patient <code>live tracking</code></li>
        </ul>
        <p>Compounded, tested and QA-verified: all 5 checks passed. Shipped straight to the patient, with tracking on your dashboard.</p>
      </div>
      <div className="hl-app-composer"><span>Add a note to this order…</span><div><Paperclip size={13} strokeWidth={1.8} /><em>503A · Patient-specific</em><i><ArrowUp size={13} strokeWidth={2.2} /></i></div></div>
    </div>
    <div className="hl-app-rail">
      <div className="hl-app-bar"><em data-on="true">#4821</em></div>
      <div className="hl-app-summary">
        <p className="hl-app-title">NAD+ · patient-specific</p>
        <p className="hl-app-meta"><i>LW</i>Lakeside Wellness · opened 4m ago</p>
        <div className="hl-app-segments"><span data-on="true">Summary</span><span>Tracking</span></div>
        <dl>
          <div><dt>Checks</dt><dd><Check className="hl-state hl-state-done" size={13} strokeWidth={2.4} />5/5</dd></div>
          <div><dt>Status</dt><dd>In transit</dd></div>
          <div><dt>Refills</dt><dd>Reminder set</dd></div>
        </dl>
        <p className="hl-app-heading">Verification</p>
        <ul className="hl-app-checks">{checks.map(check => <li key={check.title}><Check size={12} strokeWidth={2.4} />{check.title}</li>)}</ul>
        <div className="hl-app-toggles"><span><i data-on="true" />Refill reminders</span><span><i data-on="true" />Delivery updates</span></div>
        <div className="hl-app-merge"><PackageCheck size={14} strokeWidth={1.8} />Reorder</div>
      </div>
    </div>
  </div>;
}

const STEP_MS = 5200;
const heroTitle = "Your compounding network, all in one platform.".split(" ");

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function HopliteLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [step, setStep] = useState(0);
  const [reduced, setReduced] = useState(false);
  const journeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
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

  // The journey advances on its own while it is on screen and nobody is pointing at it.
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
    element.addEventListener("hl:reset", reset);
    return () => { clearInterval(timer); observer.disconnect(); motion.removeEventListener("change", syncMotion); element.removeEventListener("hl:reset", reset); };
  }, []);

  const selectStep = (index: number) => { setStep(index); journeyRef.current?.dispatchEvent(new Event("hl:reset")); };

  return <>
    <header className="hl-header" data-scrolled={scrolled} data-open={menuOpen}>
      <div className="hl-header-row">
        <a className="hl-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home">
          <img alt="" width="27" height="22" src={landingAsset("new_logo.svg")} />
          <span>Scriptlinkrx</span>
        </a>
        <nav className="hl-nav" aria-label="Main navigation">
          {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="hl-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="hl-signin" href="?view=login">Log in</a>
          <a className="hl-button hl-button-s hl-register" href="?view=register">Get started</a>
          <button type="button" className="hl-burger" aria-expanded={menuOpen} aria-controls="hl-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="hl-mobile-navigation" className="hl-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <div>
          <a className="hl-button hl-button-line" href="?view=login">Log in</a>
          <a className="hl-button" href="?view=register">Get started</a>
        </div>
      </nav>}
    </header>

    <section id="hero" className="hl-hero" aria-labelledby="hl-hero-title">
      <div className="hl-glow" aria-hidden="true"><i /><i /><i /></div>
      <div className="hl-hero-copy">
        <a className="hl-badge" href="#quality"><ShieldCheck size={14} strokeWidth={1.8} aria-hidden="true" />LegitScript certified<span>·</span>{partnerCount} licensed pharmacies</a>
        <h1 id="hl-hero-title" aria-label={heroTitle.join(" ")}>
          {heroTitle.map((word, index) => <span key={index} aria-hidden="true" style={{ animationDelay: `${index * 60}ms` }}>{word} </span>)}
        </h1>
        <p className="hl-lead">Order 503A and 503B medications from licensed pharmacies with one catalog, one checkout and one dashboard.</p>
        <div className="hl-actions">
          <a className="hl-button" href="?view=register">Get started</a>
          <a className="hl-button hl-button-line" href="?view=request-demo">Request a demo</a>
        </div>
      </div>
      <AppWindow />
    </section>

    <LandingPartners />

    <section id="platform" className="hl-section" aria-labelledby="hl-platform-title">
      <header className="hl-head">
        <h2 id="hl-platform-title">One catalog, one checkout, one dashboard.</h2>
        <p className="hl-lead">Every compounding pharmacy has its own portal and pricing sheet. ScriptLinkRx replaces a portal, fax line or phone call for each one with a single login.</p>
        <a className="hl-link" href="?view=sales-catalog">Explore the catalog<Arrow /></a>
      </header>
      <div className="hl-flow">
        <div className="hl-flow-col">
          <div className="hl-flow-card" data-tab="Catalog">
            <p><strong>5,000+</strong> formulations</p>
            <div className="hl-chips">{specialties.map(item => <span key={item.title}><item.icon size={12} strokeWidth={1.8} aria-hidden="true" />{item.short}</span>)}</div>
          </div>
          <div className="hl-flow-card" data-tab="Network">
            <p><strong>{partnerCount}</strong> licensed partner pharmacies</p>
            <div className="hl-logos">{hubLogos.map(partner => <span key={partner.image}><img src={landingAsset(partner.image)} alt="" loading="lazy" decoding="async" /></span>)}<em>+{partnerCount - hubLogos.length}</em></div>
          </div>
          <div className="hl-flow-card" data-tab="Order">
            <p>Prescriber, patient, product</p>
            <div className="hl-field"><span>Sent in under a minute. No paperwork, no faxes.</span><i><ArrowUp size={13} strokeWidth={2.2} aria-hidden="true" /></i></div>
          </div>
        </div>
        <div className="hl-flow-hub">
          <div className="hl-hub-head">
            <img alt="" width="27" height="22" src={landingAsset("new_logo.svg")} />
            <span>ScriptLinkRx<small>One checkout · routing to licensed partners</small></span>
          </div>
          <ul aria-label="Example orders">
            {hubOrders.map((order, index) => <li key={order.name} data-state={order.state}>
              <StateIcon state={order.state} />
              <span>{order.name}</span>
              <small>{String(index + 1).padStart(2, "0")}</small>
            </li>)}
          </ul>
          <p className="hl-hub-foot"><b>4</b> of 7 orders delivered</p>
        </div>
        <div className="hl-flow-col">
          <div className="hl-flow-card" data-tab="Quality">
            <p>A QA-verified batch <strong className="hl-ok">5/5</strong></p>
            <div className="hl-chips hl-chips-ok">{checks.slice(0, 4).map(check => <span key={check.title}><Check size={12} strokeWidth={2.4} aria-hidden="true" />{check.title}</span>)}</div>
          </div>
          <div className="hl-flow-card" data-tab="Delivery">
            <p>Tracked to your clinic or your patient</p>
            <div className="hl-track"><i /><span>Compounded</span><span>Shipped</span><span>Delivered</span></div>
            <p className="hl-track-note"><Bell size={12} strokeWidth={1.8} aria-hidden="true" />Refill reminders go out on their own</p>
          </div>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="hl-section" aria-labelledby="hl-journey-title">
      <header className="hl-head">
        <h2 id="hl-journey-title">From your practice to your patient’s door.</h2>
        <p className="hl-lead">One connected journey. Every step in view.</p>
      </header>
      <div className="hl-tabs" ref={journeyRef}>
        <ol>
          {journey.map((item, index) => {
            const Icon = journeyIcons[index];
            return <li key={item.title}>
              <button type="button" aria-pressed={index === step} onClick={() => selectStep(index)}>
                <span><Icon size={16} strokeWidth={1.6} aria-hidden="true" />{item.title}<small aria-hidden="true">{String(index + 1).padStart(2, "0")}</small></span>
                <em>{item.description}</em>
              </button>
            </li>;
          })}
        </ol>
        <div className="hl-scene"><JourneyScenes index={step} reduced={reduced} /></div>
      </div>
    </section>

    <section id="sourcing" className="hl-section" aria-labelledby="hl-sourcing-title">
      <header className="hl-head">
        <h2 id="hl-sourcing-title">Two ways to source, from one pharmacy network.</h2>
        <p className="hl-lead">Patient-specific prescriptions and office-use stock, with custom compounding solutions for a wide range of specialties.</p>
      </header>
      <div className="hl-tiles" id="specialty-services">
        <article>
          <div className="hl-panel hl-panel-vial"><span className="hl-tag">503A</span><img src={landingAsset("Product-image-2.png")} alt="" width="960" height="1280" loading="lazy" decoding="async" /></div>
          <h3>Personalized prescriptions for individual patients</h3>
          <p>Compounded medications tailored to each patient’s prescription.</p>
        </article>
        <article>
          <div className="hl-panel hl-panel-vial"><span className="hl-tag">503B</span><img src={testosteroneCypionate} alt="" width="1084" height="1429" loading="lazy" decoding="async" /></div>
          <h3>Office-use products for your practice</h3>
          <p>Source medications for in-office care through our pharmacy network.</p>
        </article>
        <article>
          <div className="hl-panel hl-panel-list">
            <p>Specialties</p>
            <ul>{specialties.map(item => <li key={item.title}><item.icon size={15} strokeWidth={1.6} aria-hidden="true" /><span>{item.title}<small>{item.body}</small></span></li>)}</ul>
          </div>
          <h3>Every specialty in one catalog</h3>
          <p>Simplify compounding, boost your offerings, and elevate patient care—no matter your specialty.</p>
        </article>
      </div>
    </section>

    <section id="quality" className="hl-section" aria-labelledby="hl-quality-title">
      <header className="hl-head">
        <h2 id="hl-quality-title">Pharmacy-grade quality by default.</h2>
        <p className="hl-lead">Every order routes to a licensed, USP-compliant partner pharmacy, where it’s compounded, tested, and QA-verified.</p>
      </header>
      <ul className="hl-secure">
        {checks.map(check => <li key={check.title}>
          <check.icon size={22} strokeWidth={1.4} aria-hidden="true" />
          <h3>{check.title}</h3>
          <p>{check.detail}</p>
        </li>)}
      </ul>
      <div id="certifications" className="hl-certs">
        <p className="hl-label">Certifications behind every partnership</p>
        <ul>{certifications.map(item => <li key={item.name}><img src={landingAsset(item.image)} alt={`${item.name} Certification`} width={item.width} height={item.height} loading="lazy" decoding="async" /></li>)}</ul>
      </div>
    </section>

    <section id="feedback" className="hl-section" aria-labelledby="hl-proof-title">
      <header className="hl-head">
        <h2 id="hl-proof-title">Here’s what our great customers say.</h2>
      </header>
      <ul className="hl-quotes">
        {testimonials.map(item => <li key={item.name}>
          <figure>
            <blockquote>“{item.quote}”</blockquote>
            <figcaption><b>{item.name}</b>{item.role}</figcaption>
          </figure>
        </li>)}
      </ul>
      <dl className="hl-stats">
        {stats.map(stat => <div key={stat.label}>
          <dt className="hl-label">{stat.label}</dt>
          <dd><strong>{stat.value}</strong>{stat.body}</dd>
        </div>)}
      </dl>
    </section>

    <div className="hl-coverage"><LandingCoverage /></div>

    <section id="cta" className="hl-closing" aria-labelledby="hl-cta-title">
      <div className="hl-glow hl-glow-low" aria-hidden="true"><i /><i /><i /></div>
      <h2 id="hl-cta-title">Ready to simplify pharmacy fulfillment?</h2>
      <p className="hl-lead">Discover how ScriptLink can help your clinic streamline operations and expand treatment offerings.</p>
      <div className="hl-actions">
        <a className="hl-button" href="?view=request-demo">Request Demo</a>
        <a className="hl-button hl-button-line" href="?view=register">Get started</a>
      </div>
    </section>

    <footer id="footer" className="hl-footer">
      <div className="hl-footer-top">
        <div className="hl-footer-brand">
          <a className="hl-brand" href="#hero" aria-label="Back to top">
            <img alt="" width="27" height="22" src={landingAsset("new_logo.svg")} />
            <span>Scriptlinkrx</span>
          </a>
          <p>Simplify compounding, boost your offerings, and elevate patient care—no matter your specialty.</p>
        </div>
        {footerGroups.map(group => <div key={group.label} className="hl-footer-group">
          <h2>{group.label}</h2>
          <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
        </div>)}
      </div>
      <div className="hl-footer-bottom">
        <p>© 2026 <a href="https://scriptlinkrx.com">ScriptLinkRx</a>. All rights reserved.</p>
        <a href="https://www.linkedin.com/company/scriptlinkrx" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://www.instagram.com/scriptlinkrx" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a className="hl-footer-badge" href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer"><ShieldCheck size={14} strokeWidth={1.6} aria-hidden="true" />LegitScript certified</a>
      </div>
    </footer>
  </>;
}
