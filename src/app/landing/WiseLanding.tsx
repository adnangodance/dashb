import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Bell, Building2, Check, ChevronDown, Equal, FileCheck2, FolderLock, Link2, MapPin, Menu, Minus, PenLine, Pill, Plus, RefreshCw, ShieldCheck, Stethoscope, Truck, UserRound, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/archivo/wdth.css";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import coverage from "./coverage-map.json";
import rush from "../../assets/pharmacies/rush.png";
import pharmko from "../../assets/pharmacies/pharmko.png";
import striker from "../../assets/pharmacies/striker.png";
import precision from "../../assets/pharmacies/precision.png";
import optimal from "../../assets/pharmacies/optimal-balance.png";
import firstChoice from "../../assets/pharmacies/first-choice.png";
import thesis from "../../assets/pharmacies/thesis.png";
import vios from "../../assets/pharmacies/vios.png";
import dca from "../../assets/pharmacies/dca.png";
import wells from "../../assets/pharmacies/wells.png";
import springCreek from "../../assets/pharmacies/spring-creek.png";
import national from "../../assets/pharmacies/national-health-rx.png";
import "./LandingWise.css";

// Laid out after a money-transfer home page: bright green on forest green, very heavy condensed
// uppercase headlines, pill buttons, big rounded panels, and a hero "calculator" card. Here the
// calculator is a state checker: pick the patient's state and a product type and see how many
// partner pharmacies are licensed there. The counts come from coverage-map.json, the same saved
// snapshot the coverage map reads. The product type only changes the wording; there is no
// per-category data, so no per-category counts are shown. Copy and facts follow the other versions.
// Names, patients and orders inside the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Safe at every step", href: "#safe" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const states = coverage.states.filter(state => state.id).map(state => ({ id: state.id, name: state.name, count: state.partners.length })).sort((a, b) => a.name.localeCompare(b.name));
const DEMO_STATES = ["TX", "FL", "NY", "PA", "CO", "WA"];
const DEMO_MS = 3400;
const productTypes = [
  { id: "injectable", label: "Injectable", noun: "Injectable preparations" },
  { id: "topical", label: "Topical", noun: "Topical preparations" },
  { id: "oral", label: "Oral", noun: "Oral preparations" },
];

const benefits = [
  { figure: "50", unit: "states + DC", line: "Order for patients in all 50 states and DC", text: "Partner pharmacies hold licenses across all 50 states. The catalog filters itself to the state your patient lives in.", href: "#coverage", cta: "See coverage" },
  { figure: "17", unit: "pharmacies", line: "Reach 17 partner pharmacies with one login", text: "17 pharmacies, 1 login, 1 workflow. Every partner pharmacy sits behind the same account and the same catalog.", href: `${SITE}/pharmacies`, cta: "Meet the network" },
  { figure: "5,000+", unit: "SKUs", line: "Search 5,000+ products in one catalog", text: "Injectable, topical and oral preparations across hormone therapy, weight management, sexual health, hair and skin, and wellness.", href: "?view=sales-catalog", cta: "View catalog" },
  { figure: "1,250+", unit: "clinics", line: "Order alongside 1,250+ clinics", text: "Clinics, med spas, men’s health practices and telehealth companies run patient and office-use orders from one account.", href: "?view=register", cta: "Get started" },
];

const features: { tone: string; icon: LucideIcon; title: string; text: string; chips: string[] }[] = [
  { tone: "green", icon: PenLine, title: "E-prescribe and send", text: "Build the order in the portal with prescriber, patient and product, then send it. No paperwork, no faxes.", chips: ["Prescriber", "Patient", "Product"] },
  { tone: "forest", icon: Link2, title: "Clinic-pay or patient-pay", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", chips: ["Clinic pays", "Patient link"] },
  { tone: "orange", icon: Truck, title: "Tracking to the door", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard.", chips: ["Review", "Compounding", "Shipped", "Delivered"] },
  { tone: "blue", icon: FolderLock, title: "Records that keep themselves", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained for audit and board inquiries.", chips: ["Per patient", "Per business"] },
  { tone: "yellow", icon: RefreshCw, title: "Refills on the same record", text: "Refills are managed from the same patient record, and delivery confirmations and refill reminders go out automatically.", chips: ["Refill", "Reminder"] },
  { tone: "pink", icon: Pill, title: "Controlled substances", text: "For prescribers with a DEA registration. The order page names the pharmacy to send the prescription to from your own e-prescribing software.", chips: ["DEA registration"] },
];

const checkpoints: { icon: LucideIcon; title: string; holder: string; text: string }[] = [
  { icon: Stethoscope, title: "Licensed prescriber", holder: "Your practice", text: "A licensed prescriber signs every prescription for an identified patient. ScriptLinkRx does not prescribe, and the clinical decision never leaves your practice." },
  { icon: MapPin, title: "State licensure filter", holder: "ScriptLinkRx", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state. Each pharmacy records the states it is licensed in." },
  { icon: ShieldCheck, title: "Pharmacist review", holder: "Partner pharmacy", text: "Each independently licensed pharmacy reviews every prescription before dispensing, and is responsible for its own compliance." },
  { icon: Truck, title: "Tracking", holder: "Your dashboard", text: "The order moves through pharmacy review, compounding and shipment in one list, shipped to the clinic or straight to the patient with live tracking." },
];
const CHECK_MS = 5200;

const startSteps = [
  { title: "Book a demo or register", text: "Request a demo for a walkthrough of the platform, or register online.", href: "?view=request-demo", cta: "Book a demo" },
  { title: "Complete onboarding", text: "Add your business and prescriber details so orders carry the right practice and the right signature.", href: "?view=register", cta: "Register online" },
  { title: "Start ordering", text: "Ordering opens once the account is activated: 503A patient orders and, after you enroll with a facility, 503B office-use orders.", href: "?view=sales-catalog", cta: "View catalog" },
];

const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
  { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
];

const footerGroups = [
  { label: "Platform", links: [{ label: "What one account does", href: "#platform" }, { label: "Safe at every step", href: "#safe" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Getting started", href: "#start" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

// True while the element is on screen and the tab is visible; timers wait for it.
function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0.3 });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return [ref, active] as const;
}

// Counts from the last shown value to the new one.
function useTween(target: number, reduced: boolean) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    if (reduced) { from.current = target; setShown(target); return; }
    const start = from.current, began = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - began) / 520), value = Math.round(start + (target - start) * (1 - (1 - t) ** 3));
      from.current = value; setShown(value);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, reduced]);
  return shown;
}

function Brand({ light = false }: { light?: boolean }) {
  return <a className="wse-brand" data-light={light || undefined} href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="28" height="22" alt="" /><span>ScriptLinkRx</span></a>;
}

function Heading({ id, kicker, title, children }: { id: string; kicker?: string; title: ReactNode; children?: ReactNode }) {
  return <div className="wse-heading">
    {kicker && <p className="wse-kicker">{kicker}</p>}
    <h2 id={id}>{title}</h2>
    {children && <p className="wse-heading-text">{children}</p>}
  </div>;
}

// Hero centrepiece: the "calculator" card, re-cast as a state checker.
function StateChecker({ reduced }: { reduced: boolean }) {
  const [stateId, setStateId] = useState("TX");
  const [type, setType] = useState(productTypes[0].id);
  const [touched, setTouched] = useState(false);
  const [ref, active] = useOnScreen<HTMLDivElement>();
  const state = states.find(item => item.id === stateId) ?? states[0];
  const product = productTypes.find(item => item.id === type) ?? productTypes[0];
  const shown = useTween(state.count, reduced);

  // Until the visitor picks something, the card walks through a few states.
  useEffect(() => {
    if (touched || reduced || !active) return;
    const timer = window.setTimeout(() => setStateId(current => DEMO_STATES[(DEMO_STATES.indexOf(current) + 1) % DEMO_STATES.length]), DEMO_MS);
    return () => window.clearTimeout(timer);
  }, [stateId, touched, reduced, active]);

  return <div ref={ref} className="wse-checker" onPointerDown={() => setTouched(true)} onFocus={() => setTouched(true)}>
    <p className="wse-checker-top"><span><i aria-hidden="true" />State check</span>503A · patient-specific order</p>

    <div className="wse-field">
      <label htmlFor="wse-state">Patient ships to</label>
      <div className="wse-field-row">
        <span className="wse-roundel" aria-hidden="true">{state.id}</span>
        <select id="wse-state" value={state.id} onChange={event => { setTouched(true); setStateId(event.target.value); }}>
          {states.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <ChevronDown size={20} aria-hidden="true" />
      </div>
    </div>

    <div className="wse-field">
      <span id="wse-type-label" className="wse-field-label">Product type</span>
      <div className="wse-types" role="group" aria-labelledby="wse-type-label">
        {productTypes.map(item => <button key={item.id} type="button" aria-pressed={item.id === type} onClick={() => { setTouched(true); setType(item.id); }}>{item.label}</button>)}
      </div>
    </div>

    <ol className="wse-sum" aria-label="How the catalog is filtered">
      <li><i aria-hidden="true"><Plus size={12} /></i><span>Partner pharmacies on the network</span><b>All</b></li>
      <li><i aria-hidden="true"><Minus size={12} /></i><span>Not licensed in {state.name}</span><b>Hidden</b></li>
      <li data-total="true"><i aria-hidden="true"><Equal size={12} /></i><span>Licensed to ship to {state.name}</span><b>{state.count}</b></li>
    </ol>

    <div className="wse-result" aria-live={touched ? "polite" : "off"}>
      <p className="wse-result-label">Your catalog shows</p>
      <p className="wse-result-figure"><strong aria-hidden="true">{shown}</strong><span><span className="wse-sr">{state.count} </span>partner {state.count === 1 ? "pharmacy" : "pharmacies"} licensed in {state.name}</span></p>
      <ul className="wse-tokens" key={state.id} aria-hidden="true">{Array.from({ length: state.count }, (_, index) => <li key={index} style={{ "--wse-n": index } as CSSProperties} />)}</ul>
      <p className="wse-result-line"><Check size={15} aria-hidden="true" />{product.noun} from those pharmacies only</p>
    </div>

    <a className="wse-button wse-button-green wse-button-block" href="?view=sales-catalog">See the catalog <ArrowRight size={18} aria-hidden="true" /></a>
    <p className="wse-checker-note">Counts read a saved snapshot of the pharmacy directory. Product type is shown to illustrate the filter; availability varies by pharmacy and state. Confirm both in your account.</p>
  </div>;
}

function CheckpointArt({ index }: { index: number }) {
  if (index === 0) return <div className="wse-pass-art wse-art-sign">
    <dl><div><dt>Prescriber</dt><dd>Example Prescriber</dd></div><div><dt>Patient</dt><dd>Example Patient · TX</dd></div></dl>
    <svg viewBox="0 0 200 44" fill="none" aria-hidden="true"><path d="M6 32c10-18 18-24 22-20s-8 22-2 22 14-22 20-20-4 18 2 18 10-12 16-12 2 10 8 10 12-8 20-8 10 6 18 6 16-4 26-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <p><Check size={14} aria-hidden="true" />Signed by the prescriber</p>
  </div>;
  if (index === 1) return <ul className="wse-pass-art wse-art-rows">
    <li><b>A</b><span>Pharmacy A<small>Licensed in Texas</small></span><em><Check size={13} aria-hidden="true" />Shown</em></li>
    <li><b>B</b><span>Pharmacy B<small>Licensed in Texas</small></span><em><Check size={13} aria-hidden="true" />Shown</em></li>
    <li data-off="true"><b>C</b><span>Pharmacy C<small>Not licensed in Texas</small></span><em><Minus size={13} aria-hidden="true" />Hidden</em></li>
  </ul>;
  if (index === 2) return <ul className="wse-pass-art wse-art-review">
    {["Prescription received", "Reviewed by the pharmacy", "Released to compounding"].map(item => <li key={item}><FileCheck2 size={16} aria-hidden="true" />{item}<Check size={15} aria-hidden="true" /></li>)}
  </ul>;
  return <ol className="wse-pass-art wse-art-track">
    {["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"].map((item, step) => <li key={item} data-done={step < 3 || undefined} data-now={step === 3 || undefined}><i aria-hidden="true" />{item}</li>)}
  </ol>;
}

export function WiseLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [check, setCheck] = useState(0);
  const [checkHold, setCheckHold] = useState(false);
  const [safeRef, safeActive] = useOnScreen<HTMLDivElement>();
  const [marqueeRef, marqueeActive] = useOnScreen<HTMLDivElement>();
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  const running = !reduced && !checkHold && safeActive;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setCheck(current => (current + 1) % checkpoints.length), CHECK_MS);
    return () => window.clearTimeout(timer);
  }, [check, running]);

  const current = checkpoints[check];

  return <>
    <header className="wse-header">
      <div className="wse-container wse-header-row">
        <Brand />
        <nav className="wse-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="wse-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="wse-login" href="?view=login">Log in</a>
          <a className="wse-button wse-button-green wse-button-small wse-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="wse-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="wse-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>
        </div>
      </div>
      {menuOpen && <nav id="wse-mobile-nav" className="wse-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="wse-button wse-button-green" href="?view=request-demo">Book a demo</a>
        <a className="wse-button wse-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="wse-hero" aria-labelledby="wse-hero-title">
      <svg className="wse-hero-rings" viewBox="0 0 600 600" fill="none" aria-hidden="true">{[120, 210, 300, 390, 480].map(r => <circle key={r} cx="0" cy="600" r={r} />)}</svg>
      <div className="wse-container wse-hero-grid">
        <div className="wse-hero-copy">
          <p className="wse-kicker">Compounding medications ordering platform</p>
          <h1 id="wse-hero-title">The straight way to order compounded medication</h1>
          <p className="wse-lede">One account for licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities. Pick the patient’s state and the catalog shows only what can lawfully ship there.</p>
          <div className="wse-actions">
            <a className="wse-button wse-button-green" href="?view=request-demo">Book a demo</a>
            <a className="wse-button wse-button-ghost" href="?view=register">Get started</a>
          </div>
          <ul className="wse-hero-ticks">
            <li><Check size={16} aria-hidden="true" />17 partner pharmacies, one login</li>
            <li><Check size={16} aria-hidden="true" />All 50 states and DC</li>
            <li><Check size={16} aria-hidden="true" />LegitScript certified</li>
          </ul>
        </div>
        <StateChecker reduced={reduced} />
      </div>
    </section>

    <section className="wse-section wse-container" aria-labelledby="wse-benefits-title">
      <Heading id="wse-benefits-title" title="One account. The whole network.">Plain numbers about the network that sits behind one ScriptLinkRx account.</Heading>
      <ul className="wse-lines">
        {benefits.map(item => <li key={item.line}><a href={item.href}>
          <span className="wse-line-figure"><strong>{item.figure}</strong><small>{item.unit}</small></span>
          <span className="wse-line-copy"><strong>{item.line}</strong><span>{item.text}</span></span>
          <span className="wse-line-go">{item.cta}<i aria-hidden="true"><ArrowRight size={18} /></i></span>
        </a></li>)}
      </ul>
      <div ref={marqueeRef} className="wse-network">
        <p>Every order is filled by an independently licensed pharmacy or outsourcing facility.</p>
        <div className="wse-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
          <ul style={{ animationPlayState: marqueeActive ? undefined : "paused" }}>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        </div>
        <p className="wse-fineprint">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section id="platform" className="wse-section wse-container" aria-labelledby="wse-platform-title">
      <Heading id="wse-platform-title" kicker="The platform" title="Order it. Pay for it. Track it.">Patient prescriptions and office-use stock, from the first search to the patient’s door, in one account.</Heading>
      <div className="wse-tiles">
        {features.map(item => <article key={item.title} className="wse-tile" data-tone={item.tone}>
          <span className="wse-tile-icon"><item.icon size={22} aria-hidden="true" /></span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul aria-hidden="true">{item.chips.map(chip => <li key={chip}>{chip}</li>)}</ul>
        </article>)}
      </div>
    </section>

    <section id="safe" className="wse-safe" aria-labelledby="wse-safe-title">
      <div className="wse-container">
        <Heading id="wse-safe-title" kicker="Four checkpoints" title="Safe at every step">Every order passes the same four checkpoints, each held by the party responsible for it. Follow one from the prescription to the door.</Heading>
        <div ref={safeRef} className="wse-safe-grid" onMouseEnter={() => setCheckHold(true)} onMouseLeave={() => setCheckHold(false)} onFocus={() => setCheckHold(true)} onBlur={() => setCheckHold(false)}>
          <ol className="wse-stops" style={{ "--wse-progress": check / (checkpoints.length - 1) } as CSSProperties}>
            {checkpoints.map((item, index) => <li key={item.title} data-current={index === check || undefined} data-done={index < check || undefined}>
              <button type="button" aria-current={index === check ? "step" : undefined} onClick={() => setCheck(index)}>
                <span className="wse-stop-mark">{index < check ? <Check size={18} aria-hidden="true" /> : index + 1}</span>
                <span className="wse-stop-copy"><strong>{item.title}</strong><small>{item.holder}</small></span>
              </button>
            </li>)}
          </ol>
          <div className="wse-pass" aria-live={checkHold ? "polite" : "off"}>
            <div className="wse-pass-head">
              <span className="wse-pass-icon"><current.icon size={26} aria-hidden="true" /></span>
              <p>Checkpoint {check + 1} of {checkpoints.length}<strong>Held by {current.holder}</strong></p>
              {!reduced && <i className="wse-pass-timer" key={`${check}-${running}`} data-run={running} style={{ animationDuration: `${CHECK_MS}ms` }} aria-hidden="true" />}
            </div>
            <h3>{current.title}</h3>
            <p className="wse-pass-text">{current.text}</p>
            <div key={check} className="wse-pass-stage"><CheckpointArt index={check} /></div>
            <p className="wse-pass-note">Illustrative preview. Patients and orders are fictional.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="roles" className="wse-section wse-container" aria-labelledby="wse-roles-title">
      <Heading id="wse-roles-title" kicker="Who does what" title="Not a pharmacy. Not a prescriber.">ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Heading>
      <div className="wse-roles">
        <article><span className="wse-role-icon"><Stethoscope size={22} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
        <article className="wse-role-us"><span className="wse-role-icon"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
        <article><span className="wse-role-icon"><ShieldCheck size={22} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
      </div>
    </section>

    <section id="sourcing" className="wse-section wse-container" aria-labelledby="wse-sourcing-title">
      <Heading id="wse-sourcing-title" kicker="503A & 503B" title="One for your patients. One for your practice.">One account runs both, in separate carts and records.</Heading>
      <div className="wse-carts">
        <article className="wse-cart" data-tone="green">
          <p className="wse-cart-tag"><UserRound size={15} aria-hidden="true" />Patient cart</p>
          <h3><span>503A</span>Patient-specific</h3>
          <p>Personalized prescriptions compounded by a state-licensed pharmacy for one named patient.</p>
          <dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div></dl>
          <a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowUpRight size={16} aria-hidden="true" /></a>
        </article>
        <article className="wse-cart" data-tone="forest">
          <p className="wse-cart-tag"><Building2 size={15} aria-hidden="true" />Office cart</p>
          <h3><span>503B</span>Office-use</h3>
          <p>Office-use products compounded in batches by an FDA-registered outsourcing facility, after you enroll with that facility.</p>
          <dl><div><dt>For</dt><dd>In-office care</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice</dd></div></dl>
          <a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowUpRight size={16} aria-hidden="true" /></a>
        </article>
      </div>
    </section>

    <section id="coverage" className="wse-section wse-container" aria-labelledby="wse-coverage-title">
      <Heading id="wse-coverage-title" kicker="Coverage" title="Works in all 50 states and DC">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Heading>
      <div className="wse-coverage"><LandingCoverage /></div>
      <p className="wse-fineprint">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
    </section>

    <section id="trust" className="wse-section wse-container" aria-labelledby="wse-trust-title">
      <div className="wse-trust">
        <div className="wse-trust-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p>ScriptLinkRx is LegitScript certified.</p></div>
        <div className="wse-trust-copy">
          <h2 id="wse-trust-title">Straight answers on compliance</h2>
          <ul>
            <li><Check size={18} aria-hidden="true" /><span><strong>Not a pharmacy.</strong> ScriptLinkRx does not compound, dispense or ship medications.</span></li>
            <li><Check size={18} aria-hidden="true" /><span><strong>Not a prescriber.</strong> Prescribing decisions rest with the treating provider under federal and state law.</span></li>
            <li><Check size={18} aria-hidden="true" /><span><strong>Independent pharmacies.</strong> Orders are filled by independently licensed pharmacies and outsourcing facilities, responsible for their own compliance.</span></li>
            <li><Bell size={18} aria-hidden="true" /><span><strong>Worth knowing.</strong> Compounded medications are not FDA-approved.</span></li>
          </ul>
        </div>
      </div>
    </section>

    <section id="start" className="wse-section wse-container" aria-labelledby="wse-start-title">
      <Heading id="wse-start-title" kicker="Getting started" title="Three steps to your first order" />
      <ol className="wse-start">
        {startSteps.map((item, index) => <li key={item.title}>
          <span className="wse-start-number" aria-hidden="true">{index + 1}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a href={item.href}>{item.cta} <ArrowRight size={16} aria-hidden="true" /></a>
        </li>)}
      </ol>
    </section>

    <section id="faq" className="wse-section wse-container wse-faq" aria-labelledby="wse-faq-title">
      <div className="wse-faq-intro">
        <h2 id="wse-faq-title">Fair questions</h2>
        <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
      </div>
      <div className="wse-faq-list">
        {faqs.map((item, index) => {
          const open = openFaq === index;
          return <div key={item.q} data-open={open}>
            <h3><button type="button" id={`wse-faq-q-${index}`} aria-expanded={open} aria-controls={`wse-faq-a-${index}`} onClick={() => setOpenFaq(open ? -1 : index)}><span>{item.q}</span><i aria-hidden="true"><ChevronDown size={20} /></i></button></h3>
            <div id={`wse-faq-a-${index}`} role="region" aria-labelledby={`wse-faq-q-${index}`} hidden={!open}><p>{item.a}</p></div>
          </div>;
        })}
      </div>
    </section>

    <section id="cta" className="wse-container wse-closing-wrap" aria-labelledby="wse-closing-title">
      <div className="wse-closing">
        <svg className="wse-closing-rings" viewBox="0 0 600 600" fill="none" aria-hidden="true">{[120, 210, 300, 390, 480].map(r => <circle key={r} cx="600" cy="0" r={r} />)}</svg>
        <h2 id="wse-closing-title">17 pharmacies. One login. Every state.</h2>
        <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        <div className="wse-actions">
          <a className="wse-button wse-button-forest" href="?view=request-demo">Book a demo</a>
          <a className="wse-button wse-button-line" href="?view=register">Get started</a>
        </div>
      </div>
    </section>

    <footer className="wse-footer">
      <div className="wse-container">
        <div className="wse-footer-top">
          <div className="wse-footer-brand"><Brand light /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="wse-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="wse-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
