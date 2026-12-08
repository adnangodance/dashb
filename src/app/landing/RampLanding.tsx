import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, ClipboardList, CreditCard, FileCheck2, FolderLock, Link2, MapPin, Menu, Minus, PenLine, Pill, Plus, Search, ShieldCheck, Stethoscope, Truck, UserRound, Users, X } from "lucide-react";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { JourneyScenes } from "./JourneyScenes";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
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
import "./LandingRamp.css";

// Laid out after ramp.com: warm grey page, near-black ink, one acid-yellow action colour, plain-weight
// two-sentence headlines and a sky gradient behind the hero. Copy and figures follow the live
// scriptlinkrx.com as read on 7 December 2026. Names and orders inside the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding Pharmacy", image: precision }, { name: "Optimal Balance Pharmacy", image: optimal }, { name: "1st Choice Compounding Pharmacy", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

// The 17 partner pharmacies listed on scriptlinkrx.com/pharmacies.
const network = ["1st Choice Compounding", "Carie Boyd", "DCA Pharmacy", "Emerald Pharmacy", "Galleria Medical", "National Health RX", "Optimal Balance", "Pharmko", "Precision Compounding", "Precision Fulfillment", "Rush Pharmacy FL", "Rush Pharmacy TX", "Spring Creek", "Striker Pharmacy", "Thesis Pharmacy", "VIOS Pharmacy", "Wells Pharmacy"];

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Pharmacies", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

const pains = [
  { id: "logins", chip: "Juggling pharmacy logins", title: "One login for the whole network", text: "17 pharmacies, 1 login, 1 workflow. Every partner pharmacy sits behind the same account and the same catalog.", href: "#old-way" },
  { id: "fax", chip: "Faxing prescriptions", title: "Orders sent in under a minute", text: "Build the order in the portal with prescriber, patient and product, then send it. No paperwork, no faxes.", href: "#how-it-works" },
  { id: "license", chip: "Checking state licensure", title: "A catalog that already knows the state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state.", href: "#coverage" },
  { id: "price", chip: "Comparing pharmacy prices", title: "Prices before you order", text: "Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view.", href: "#payments" },
  { id: "status", chip: "Chasing order status", title: "One list from review to delivery", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard.", href: "#how-it-works" },
  { id: "pay", chip: "Collecting patient payments", title: "Clinic-pay or a secure patient link", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", href: "#payments" },
  { id: "refill", chip: "Managing refills", title: "Refills on the same record", text: "Refills are managed from the same patient record, and delivery confirmations and refill reminders go out automatically.", href: "#how-it-works" },
  { id: "audit", chip: "Pulling records for audits", title: "Records kept per patient and per business", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained for audit and board inquiries.", href: "#records" },
];

const steps = [
  { title: "Spot the need", text: "A patient needs a custom formula, strength or delivery method you can’t stock." },
  { title: "Submit in clicks", text: "Build the order in the portal with prescriber, patient and product, and send it in under a minute. No paperwork, no faxes." },
  { title: "The pharmacy compounds it", text: "The order routes to a partner pharmacy licensed in the patient’s state, which reviews, compounds and dispenses it." },
  { title: "Track every mile", text: "Shipped to the clinic or straight to the patient, with live tracking pushed to your dashboard." },
  { title: "Follow-up handled", text: "Delivery confirmations and refill reminders go out automatically." },
];
const STEP_MS = 5200;

const specialties = [
  { title: "Hormone Therapy", text: "Injectable, topical and oral preparations ordered by hormone therapy practices.", image: "hormone_therapy.png", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { title: "Weight Management", text: "Patient-specific prescriptions for medically supervised programs.", image: "weight_management.png", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { title: "Sexual Health", text: "Patient-specific preparations ordered by sexual health practices.", image: "sexual_health.png", href: `${SITE}/blog#sexual-wellness` },
  { title: "Hair & Skin", text: "Topical and oral formulations ordered by dermatology and aesthetic practices.", image: "hair_skin.png", href: `${SITE}/blog#skin-aesthetics` },
  { title: "General Health & Wellness", text: "Topical, oral and injectable preparations ordered by wellness practices.", image: "general_health.png", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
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
  { label: "Platform", links: [{ label: "How it works", href: "#how-it-works" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Payments", href: "#payments" }, { label: "Records", href: "#records" }, { label: "View catalog", href: "?view=sales-catalog" }] },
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

// True while the element is on screen and the tab is visible; timers and loops wait for it.
function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0.35 });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return [ref, active] as const;
}

function Brand() {
  return <a className="rp-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="28" height="22" alt="" /><span>ScriptLinkRx</span></a>;
}

function Actions({ dark = false }: { dark?: boolean }) {
  return <div className="rp-actions">
    <a className="rp-button rp-button-solar" href="?view=register">Get started <ArrowRight size={16} aria-hidden="true" /></a>
    <a className={`rp-button ${dark ? "rp-button-ghost-dark" : "rp-button-ghost"}`} href="?view=request-demo">Request a demo</a>
  </div>;
}

function Heading({ id, eyebrow, title, children, action }: { id: string; eyebrow?: string; title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return <div className="rp-heading">
    <div>
      {eyebrow && <p className="rp-eyebrow">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
    </div>
    {(children || action) && <div className="rp-heading-side">{children && <p>{children}</p>}{action}</div>}
  </div>;
}

// Hero figure: one order from catalog to tracking. Illustrative only.
function HeroFigure() {
  const rows = [
    { name: "Testosterone Cypionate", form: "Injectable", logo: rush, pharmacy: "Rush Pharmacy" },
    { name: "NAD+ Injection", form: "Injectable", logo: pharmko, pharmacy: "Pharmko" },
    { name: "Sermorelin", form: "Injectable", logo: striker, pharmacy: "Striker Pharmacy" },
    { name: "Glutathione", form: "Injectable", logo: precision, pharmacy: "Precision Compounding" },
  ];
  const side = [
    { label: "Orders", icon: <ClipboardList size={15} aria-hidden="true" /> },
    { label: "Catalog", icon: <Pill size={15} aria-hidden="true" />, current: true },
    { label: "Patients", icon: <Users size={15} aria-hidden="true" /> },
    { label: "Pharmacies", icon: <Building2 size={15} aria-hidden="true" /> },
    { label: "Records", icon: <FolderLock size={15} aria-hidden="true" /> },
  ];
  return <figure className="rp-figure" aria-label="Illustrative preview of an order in ScriptLinkRx">
    <div className="rp-window">
      <div className="rp-window-bar">
        <span className="rp-window-title"><img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" />New order</span>
        <ol className="rp-crumbs"><li data-done="true">Patient</li><li data-current="true">Catalog</li><li>Prescribe</li><li>Pay</li><li>Track</li></ol>
        <span className="rp-tag">503A · Patient-specific</span>
      </div>
      <div className="rp-app">
        <div className="rp-side">
          <ul>{side.map(item => <li key={item.label} data-current={item.current || undefined}>{item.icon}{item.label}</li>)}</ul>
          <p className="rp-side-foot"><span aria-hidden="true">EC</span><strong>Example Clinic</strong><small>503A and 503B carts</small></p>
        </div>
        <div className="rp-main">
          <div className="rp-toolbar">
            <span className="rp-search"><Search size={15} aria-hidden="true" />Search 5,000+ products</span>
            <span className="rp-filter" data-on="true"><MapPin size={13} aria-hidden="true" />Ships to Texas</span>
            <span className="rp-filter">Injectable</span>
            <span className="rp-filter">Topical</span>
          </div>
          <p className="rp-pane-label">One catalog · pharmacies licensed in TX</p>
          <ul className="rp-catalog">
            {rows.map((row, index) => <li key={row.name} data-selected={index === 0}>
              <span className="rp-vial" aria-hidden="true"><i /></span>
              <div><strong>{row.name}</strong><small>{row.form}</small></div>
              <span className="rp-row-pharmacy"><img src={row.logo} alt="" loading="lazy" />{row.pharmacy}</span>
              <span className="rp-price">Price shown before checkout</span>
              <span className="rp-row-pick">{index === 0 ? <><Check size={13} aria-hidden="true" />Selected</> : "Select"}</span>
            </li>)}
          </ul>
          <div className="rp-status">
            <p className="rp-pane-label">Order status · after you send</p>
            <ol className="rp-track">
              <li data-done="true"><i />Submitted</li>
              <li data-done="true"><i />Pharmacy review</li>
              <li data-current="true"><i />Compounding</li>
              <li><i />Shipped</li>
              <li><i />Delivered</li>
            </ol>
          </div>
        </div>
        <div className="rp-summary">
          <p className="rp-pane-label">Order summary</p>
          <div className="rp-patient"><span aria-hidden="true">EP</span><div><strong>Example Patient</strong><small>Austin, Texas</small></div></div>
          <p className="rp-check"><Check size={14} aria-hidden="true" />Address validated</p>
          <p className="rp-check"><MapPin size={14} aria-hidden="true" />Catalog filtered to Texas</p>
          <dl className="rp-summary-lines">
            <div><dt>Product</dt><dd>Testosterone Cypionate</dd></div>
            <div><dt>Pharmacy</dt><dd>Rush Pharmacy</dd></div>
            <div><dt>Prescriber</dt><dd>Signs before sending</dd></div>
            <div><dt>Ships to</dt><dd>Patient’s address</dd></div>
          </dl>
          <div className="rp-seg"><span data-on="true">Clinic pays</span><span>Patient link</span></div>
          <span className="rp-summary-send"><PenLine size={15} aria-hidden="true" />Sign and send</span>
        </div>
      </div>
    </div>
    <div className="rp-float rp-float-login"><strong>1 login</strong><span>17 partner pharmacies</span></div>
    <figcaption>Illustrative preview. Patient and order details are fictional.</figcaption>
  </figure>;
}

function PlatformArt({ kind }: { kind: number }) {
  if (kind === 0) return <div className="rp-art rp-art-state" aria-hidden="true">
    <span className="rp-art-pill"><MapPin size={13} />Patient state · TX</span>
    <ul>
      <li><b>A</b><span>Pharmacy A<small>Licensed in Texas</small></span><em><Check size={12} />Shown</em></li>
      <li><b>B</b><span>Pharmacy B<small>Licensed in Texas</small></span><em><Check size={12} />Shown</em></li>
      <li data-off="true"><b>C</b><span>Pharmacy C<small>Not licensed in Texas</small></span><em><Minus size={12} />Hidden</em></li>
    </ul>
  </div>;
  if (kind === 1) return <div className="rp-art rp-art-price" aria-hidden="true">
    <p>Same product · three pharmacies</p>
    <div><b>A</b><span>Pharmacy A</span><i /><em>Select</em></div>
    <div data-pick="true"><b>B</b><span>Pharmacy B</span><i /><em><Check size={12} />Selected</em></div>
    <div><b>C</b><span>Pharmacy C</span><i /><em>Select</em></div>
  </div>;
  if (kind === 2) return <div className="rp-art rp-art-sign" aria-hidden="true">
    <div><span>Prescriber</span><span>Patient</span><span>Product</span></div>
    <svg viewBox="0 0 200 44" fill="none"><path d="M6 32c10-18 18-24 22-20s-8 22-2 22 14-22 20-20-4 18 2 18 10-12 16-12 2 10 8 10 12-8 20-8 10 6 18 6 16-4 26-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <p><small>Prescriber signature</small><em>Send<ArrowRight size={13} /></em></p>
  </div>;
  if (kind === 3) return <div className="rp-art rp-art-pay" aria-hidden="true">
    <span data-on="true"><Building2 size={16} /><b>Clinic pays</b><small>You bill the patient</small><Check size={13} /></span>
    <span><Link2 size={16} /><b>Patient link</b><small>Patient pays directly</small></span>
  </div>;
  return <div className="rp-art rp-art-track" aria-hidden="true">
    <ol><li data-on="true">Review</li><li data-on="true">Compounding</li><li data-now="true">Shipped</li><li>Delivered</li></ol>
    <p><Truck size={15} />Live tracking on your dashboard</p>
  </div>;
}

const platformCards = [
  { title: "One catalog that knows your patient’s state", text: "Select the patient and see only what can ship to them, across every partner pharmacy.", href: "#coverage", wide: true },
  { title: "Prices in view before you order", text: "Each pharmacy’s price is shown before the order is placed.", href: "#payments", wide: true },
  { title: "Prescribe and submit in under a minute", text: "Prescriber, patient, product. No paperwork, no faxes.", href: "#how-it-works" },
  { title: "Clinic-pay or a secure patient link", text: "Bill the patient yourself, or let them pay directly.", href: "#payments" },
  { title: "Tracking from review to the door", text: "Pharmacy review, compounding and shipment in one list.", href: "#how-it-works" },
];

export function RampLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [picked, setPicked] = useState<string[]>(["logins", "license", "status"]);
  const [unified, setUnified] = useState(reduced);
  const touchedCompare = useRef(false);
  const [compareRef, compareActive] = useOnScreen<HTMLDivElement>();
  const [step, setStep] = useState(0);
  const [stepHold, setStepHold] = useState(false);
  const [journeyRef, journeyActive] = useOnScreen<HTMLDivElement>();

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1021px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  // The comparison opens on the old way, then resolves once, unless the visitor has used the toggle.
  useEffect(() => {
    if (!compareActive || unified || touchedCompare.current) return;
    const timer = window.setTimeout(() => { if (!touchedCompare.current) setUnified(true); }, 2200);
    return () => window.clearTimeout(timer);
  }, [compareActive, unified]);

  useEffect(() => {
    if (reduced || stepHold || !journeyActive) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [step, reduced, stepHold, journeyActive]);

  const chosen = pains.filter(item => picked.includes(item.id));
  const togglePain = (id: string) => setPicked(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const compare = (next: boolean) => { touchedCompare.current = true; setUnified(next); };

  return <>
    <p className="rp-ticker"><span><i aria-hidden="true" />Network today</span>17 partner pharmacies licensed across all 50 states and DC<a href="#coverage">See coverage <ArrowRight size={13} aria-hidden="true" /></a></p>

    <header className="rp-header">
      <div className="rp-header-row">
        <Brand />
        <nav className="rp-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="rp-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="rp-signin" href="?view=login">Sign in</a>
          <a className="rp-button rp-button-ghost rp-button-small rp-header-demo" href="?view=request-demo">See a demo</a>
          <a className="rp-button rp-button-solar rp-button-small rp-header-start" href="?view=register">Get started</a>
          <button ref={menuButton} className="rp-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="rp-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="rp-mobile-nav" className="rp-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Sign in</a>
        <a className="rp-button rp-button-solar" href="?view=register">Get started</a>
        <a className="rp-button rp-button-ghost" href="?view=request-demo">Request a demo</a>
      </nav>}
    </header>

    <section id="hero" className="rp-hero" aria-labelledby="rp-hero-title">
      <div className="rp-container rp-hero-copy">
        <h1 id="rp-hero-title">17 pharmacies. <span>One login.</span></h1>
        <p className="rp-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering, with live tracking, for clinics, med spas and telehealth practices.</p>
        <Actions />
        <ul className="rp-hero-facts" aria-label="The network today">{facts.map(item => <li key={item.label}><strong>{item.value}</strong> {item.label}</li>)}</ul>
      </div>
      <div className="rp-container"><HeroFigure /></div>
    </section>

    <section className="rp-logos" aria-label="Partner pharmacies">
      <p className="rp-container">Every order is filled by an independently licensed pharmacy or outsourcing facility.</p>
      <div className="rp-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
        <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
      </div>
      <p className="rp-container rp-fineprint">Selected network partners. Logos and trademarks belong to their respective owners.</p>
    </section>

    <section id="platform" className="rp-section rp-container" aria-labelledby="rp-platform-title">
      <Heading id="rp-platform-title" title={<>One platform for all of compounding.</>} action={<Actions />}>Patient prescriptions and office-use stock, from the first search to the patient’s door, in one account.</Heading>
      <div className="rp-bento">
        {platformCards.map((card, index) => <a key={card.title} className={`rp-card${card.wide ? " rp-card-wide" : ""}`} href={card.href}>
          <PlatformArt kind={index} />
          <h3>{card.title}</h3>
          <p>{card.text}</p>
          <span className="rp-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </a>)}
      </div>
    </section>

    <section id="fit" className="rp-section rp-container" aria-labelledby="rp-fit-title">
      <div className="rp-fit">
        <div className="rp-fit-ask">
          <h2 id="rp-fit-title">See what changes for your practice.</h2>
          <p id="rp-fit-question">What would you like to spend less time on?</p>
          <div className="rp-chips" role="group" aria-labelledby="rp-fit-question">
            {pains.map(item => <button key={item.id} type="button" aria-pressed={picked.includes(item.id)} onClick={() => togglePain(item.id)}>{picked.includes(item.id) ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}{item.chip}</button>)}
          </div>
        </div>
        <div className="rp-fit-answer" aria-live="polite">
          <p className="rp-eyebrow">{chosen.length ? `With ScriptLinkRx · ${chosen.length} of ${pains.length}` : "With ScriptLinkRx"}</p>
          {chosen.length ? <ul>{chosen.map(item => <li key={item.id}><Check size={16} aria-hidden="true" /><div><strong>{item.title}</strong><p>{item.text}</p></div><a href={item.href} aria-label={`${item.title}: see the section`}><ArrowRight size={16} aria-hidden="true" /></a></li>)}</ul> : <p className="rp-fit-empty">Pick anything on the left and see how the platform handles it.</p>}
          <a className="rp-button rp-button-solar" href="?view=request-demo">See it for your practice <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>

    <section id="old-way" className="rp-dark" aria-labelledby="rp-compare-title">
      <div className="rp-container">
        <Heading id="rp-compare-title" title={<>Portals that never spoke.</>}>This is what ordering from 17 pharmacies looks like when each one has its own login and its own workflow.</Heading>
        <div ref={compareRef} className="rp-compare" data-unified={unified}>
          <div className="rp-compare-switch" role="group" aria-label="Compare ordering workflows">
            <button type="button" aria-pressed={!unified} onClick={() => compare(false)}>The old way</button>
            <button type="button" aria-pressed={unified} onClick={() => compare(true)}>The ScriptLinkRx way</button>
          </div>
          <div className="rp-compare-stage">
            <div className="rp-compare-hub" aria-hidden={!unified}><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /><strong>ScriptLinkRx</strong><span>1 login · 1 catalog · 1 workflow</span></div>
            <ul className="rp-portals" aria-label={unified ? "17 partner pharmacies behind one login" : "17 pharmacies, each with its own ordering channel"}>
              {network.map((name, index) => <li key={name} style={{ "--rp-tilt": `${((index * 7) % 5) - 2}deg`, "--rp-delay": `${index * 22}ms` } as CSSProperties}>
                <strong>{name}</strong>
                <span>{unified ? "Connected" : `Login ${index + 1} of ${network.length}`}</span>
              </li>)}
            </ul>
          </div>
          <dl className="rp-compare-metrics">
            {[["Pharmacies", "17", "17"], ["Logins", "17", "1"], ["Workflows", "17", "1"], ["Platforms", "Multiple vendors", "1"], ["Overhead", "High", "Lower"]].map(([label, before, after]) => <div key={label}><dt>{label}</dt><dd>{unified ? after : before}</dd></div>)}
          </dl>
          <p className="rp-compare-verdict">{unified ? "Simple. Unified. Built for growth." : "Complex. Costly. Hard to scale."}</p>
        </div>
      </div>
    </section>

    <section id="sourcing" className="rp-section rp-container rp-split" aria-labelledby="rp-sourcing-title">
      <div className="rp-split-copy">
        <p className="rp-eyebrow">503A & 503B</p>
        <h2 id="rp-sourcing-title">503A for your patients. 503B for your practice.</h2>
        <p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</p>
        <ul className="rp-ticks">
          <li><Check size={16} aria-hidden="true" />503A: compounded to one named patient’s prescription</li>
          <li><Check size={16} aria-hidden="true" />503B: office-use products, after you enroll with that facility</li>
          <li><Check size={16} aria-hidden="true" />Controlled substances for prescribers with a DEA registration</li>
        </ul>
        <div className="rp-links"><a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a><a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a></div>
      </div>
      <div className="rp-split-art rp-sky" aria-label="Illustration: two separate carts in one account">
        <div className="rp-cart">
          <p className="rp-cart-tag"><UserRound size={14} aria-hidden="true" />503A · Patient cart</p>
          <strong>Personalized prescriptions for individual patients</strong>
          <dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div></dl>
        </div>
        <div className="rp-cart rp-cart-b">
          <p className="rp-cart-tag"><Building2 size={14} aria-hidden="true" />503B · Office cart</p>
          <strong>Office-use products for your practice</strong>
          <dl><div><dt>For</dt><dd>In-office care</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice</dd></div></dl>
        </div>
        <span className="rp-cart-rule" aria-hidden="true">Kept separate</span>
      </div>
    </section>

    <section id="payments" className="rp-section rp-container" aria-label="Payment and records">
      <div className="rp-duo">
        <article className="rp-duo-card" aria-labelledby="rp-pay-title">
          <div className="rp-duo-art rp-solar-art" role="img" aria-label="Illustration: checkout with two ways to pay">
            <div className="rp-checkout" aria-hidden="true">
              <p className="rp-pane-label"><CreditCard size={14} />Checkout</p>
              <div className="rp-checkout-line"><span>Pharmacy price</span><b>Shown before you order</b></div>
              <div className="rp-checkout-options">
                <div data-on="true"><Building2 size={18} /><strong>Clinic pays</strong><small>You bill the patient</small><Check size={15} /></div>
                <div><Link2 size={18} /><strong>Patient pays</strong><small>Secure payment link</small></div>
              </div>
              <span className="rp-checkout-button">Submit order</span>
            </div>
          </div>
          <div className="rp-duo-copy">
            <p className="rp-eyebrow">Pricing & payment</p>
            <h2 id="rp-pay-title">Know the price first. Then choose who pays.</h2>
            <p>Each pharmacy’s price is on the product before the order is placed. Pay as the clinic and bill the patient yourself, or send a secure payment link.</p>
            <ul className="rp-ticks">
              <li><Check size={16} aria-hidden="true" />Pharmacy pricing visible before checkout</li>
              <li><Check size={16} aria-hidden="true" />Receipts kept with the order</li>
            </ul>
          </div>
        </article>
        <article id="records" className="rp-duo-card" aria-labelledby="rp-records-title">
          <div className="rp-duo-art rp-forest" role="img" aria-label="Illustration: the records kept with each order">
            <div className="rp-record" aria-hidden="true">
              <p className="rp-pane-label"><FolderLock size={14} />Order record · Example Patient</p>
              <ul>{["Directions", "Reason to compound", "Clinical notes", "Prescription records", "Receipts", "Order history"].map(item => <li key={item}><FileCheck2 size={15} />{item}<Check size={14} /></li>)}</ul>
            </div>
          </div>
          <div className="rp-duo-copy">
            <p className="rp-eyebrow">Records</p>
            <h2 id="rp-records-title">The paper trail keeps itself.</h2>
            <p>Records are retained per patient and per business for audit and board inquiries, next to the order they belong to.</p>
            <ul className="rp-ticks">
              <li><Check size={16} aria-hidden="true" />503A and 503B records kept apart</li>
              <li><Check size={16} aria-hidden="true" />Refills from the same patient record</li>
            </ul>
          </div>
        </article>
      </div>
    </section>

    <section id="how-it-works" className="rp-section rp-container" aria-labelledby="rp-journey-title">
      <Heading id="rp-journey-title" eyebrow="How it works" title={<>From your practice to your patient’s door.</>} action={<a className="rp-button rp-button-ghost" href="?view=request-demo">See it in action</a>}>Five steps, one list. Nothing leaves the platform between the prescription and the delivery.</Heading>
      <div ref={journeyRef} className="rp-journey" onMouseEnter={() => setStepHold(true)} onMouseLeave={() => setStepHold(false)} onFocus={() => setStepHold(true)} onBlur={() => setStepHold(false)}>
        <ol className="rp-steps">
          {steps.map((item, index) => <li key={item.title} data-current={index === step} data-done={index < step}>
            <button type="button" aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)}>
              <span className="rp-step-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="rp-step-body"><strong>{item.title}</strong>{index === step && <span>{item.text}</span>}</span>
            </button>
            {index === step && <i className="rp-step-progress" key={`${step}-${stepHold}`} data-run={!reduced && !stepHold && journeyActive} style={{ animationDuration: `${STEP_MS}ms` }} aria-hidden="true" />}
          </li>)}
        </ol>
        <div className="rp-journey-scene"><JourneyScenes index={step} reduced={reduced} /></div>
      </div>
    </section>

    <section id="roles" className="rp-section rp-container" aria-labelledby="rp-roles-title">
      <Heading id="rp-roles-title" eyebrow="Who does what" title={<>Not a pharmacy. <br />Not a prescriber. <br />The platform between them.</>}>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Heading>
      <div className="rp-roles">
        <article><span className="rp-role-icon"><Stethoscope size={20} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
        <article className="rp-role-us"><span className="rp-role-icon"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
        <article><span className="rp-role-icon"><ShieldCheck size={20} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
      </div>
    </section>

    <section id="specialties" className="rp-section rp-container" aria-labelledby="rp-specialty-title">
      <Heading id="rp-specialty-title" title={<>Five specialties. One catalog.</>} action={<a className="rp-button rp-button-ghost" href="?view=sales-catalog">View catalog</a>}>Compounded medication ordering for a wide range of specialties.</Heading>
      <ul className="rp-specialties">
        {specialties.map(item => <li key={item.title}><a href={item.href}>
          <span className="rp-specialty-image"><img src={landingAsset(item.image)} alt="" loading="lazy" /></span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <span className="rp-card-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
        </a></li>)}
      </ul>
      <p className="rp-fineprint">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
    </section>

    <section id="coverage" className="rp-section rp-container" aria-labelledby="rp-coverage-title">
      <Heading id="rp-coverage-title" eyebrow="Coverage" title={<>Your patient’s state decides what you see.</>}>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Heading>
      <div className="rp-coverage"><LandingCoverage /></div>
      <p className="rp-fineprint">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
    </section>

    <section id="why" className="rp-section rp-container" aria-label="The network in numbers">
      <div className="rp-proof">
        <dl className="rp-stats">{facts.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}</dt></div>)}</dl>
        <div className="rp-proof-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p>ScriptLinkRx is LegitScript certified.</p></div>
      </div>
    </section>

    <section id="faq" className="rp-section rp-container rp-faq" aria-labelledby="rp-faq-title">
      <div><p className="rp-eyebrow">FAQ</p><h2 id="rp-faq-title">Fair questions. Straight answers.</h2><p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p></div>
      <div className="rp-faq-list">{faqs.map(item => <details key={item.q}><summary>{item.q}<Plus size={18} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div>
    </section>

    <section id="cta" className="rp-closing" aria-labelledby="rp-closing-title">
      <div className="rp-container">
        <h2 id="rp-closing-title">17 pharmacies. One login.</h2>
        <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        <Actions dark />
      </div>
    </section>

    <footer className="rp-footer">
      <div className="rp-container">
        <div className="rp-footer-top">
          <div className="rp-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="rp-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="rp-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
