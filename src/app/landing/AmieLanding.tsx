import { useEffect, useRef, useState, type ReactNode } from "react";
import { Activity, ArrowRight, ArrowUpRight, BellRing, Box, Building2, Check, ChevronDown, ChevronRight, ClipboardList, CreditCard, FileSignature, FlaskConical, FolderLock, HeartPulse, History, Inbox, KeyRound, Leaf, Link2, MapPin, Menu, MousePointerClick, NotebookPen, Plus, Receipt, Scale, Search, ShieldCheck, Sparkles, Stethoscope, Truck, UserRound, Users, X } from "lucide-react";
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
import "./LandingAmie.css";

// Laid out after amie.so as read on 7 December 2026: a #fafafa page, black Inter 700 headlines set
// left in a 1024px column, a sky-blue call to action, coloured section labels with a "Replaces:"
// line, marker-highlighted phrases, and large white product windows with a hairline shadow.
// Copy and figures follow the live scriptlinkrx.com. Patients, order numbers and times inside the
// mock-ups are fictional; no prices are shown.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#catalog" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Coverage", href: "#network" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

// Licensed-partner counts come from the bundled directory snapshot, the same data as the map.
const stateIds = ["TX", "FL", "NY", "CA", "CO", "WA"];
const snapshotStates = stateIds.map(id => coverage.states.find(state => state.id === id)).filter((state): state is (typeof coverage.states)[number] => Boolean(state));

const stages = [
  { label: "Pharmacy review", tone: "gray" },
  { label: "Compounding", tone: "orange" },
  { label: "Shipped", tone: "blue" },
  { label: "Delivered", tone: "green" },
];

const orders = [
  { id: "ORD-4212", name: "Testosterone Cypionate", path: "503A", state: "TX", pharmacy: "Rush Pharmacy", logo: rush, stage: 1, tone: "orange" },
  { id: "ORD-4218", name: "Sermorelin", path: "503A", state: "FL", pharmacy: "Pharmko", logo: pharmko, stage: 0, tone: "purple" },
  { id: "ORD-4206", name: "Glutathione", path: "503B", state: "Office use", pharmacy: "Precision Compounding", logo: precision, stage: 1, tone: "green" },
  { id: "ORD-4198", name: "Nandrolone Decanoate", path: "503A", state: "NY", pharmacy: "Striker Pharmacy", logo: striker, stage: 2, tone: "blue" },
  { id: "ORD-4195", name: "Tri-Mix", path: "503A", state: "CO", pharmacy: "Thesis Pharmacy", logo: thesis, stage: 2, tone: "pink" },
  { id: "ORD-4181", name: "NAD+ Injection", path: "503A", state: "WA", pharmacy: "Rush Pharmacy", logo: rush, stage: 3, tone: "yellow" },
];

const timeline = [
  { text: "Order built from the catalog", time: "Mon 9:02", at: 0 },
  { text: "Prescription signed by the prescriber", time: "Mon 9:03", at: 0 },
  { text: "Paid by the clinic and sent to the pharmacy", time: "Mon 9:03", at: 0 },
  { text: "Pharmacy review passed, compounding started", time: "Mon 14:20", at: 1 },
  { text: "Shipped, tracking pushed to your dashboard", time: "Tue 16:45", at: 2 },
  { text: "Delivered. Confirmation sent, refill reminder set", time: "Thu 11:10", at: 3 },
];
const upcoming = ["Waiting on pharmacy review", "Tracking appears here when it ships", "Delivery confirmation goes out automatically"];

const preparations = [
  { name: "Testosterone Cypionate", form: "Injectable", path: "503A", logo: rush, pharmacy: "Rush Pharmacy" },
  { name: "NAD+ Injection", form: "Injectable", path: "503A", logo: pharmko, pharmacy: "Pharmko" },
  { name: "Sermorelin", form: "Injectable", path: "503A", logo: striker, pharmacy: "Striker Pharmacy" },
  { name: "Glutathione", form: "Injectable", path: "503B", logo: precision, pharmacy: "Precision Compounding" },
  { name: "Tri-Mix", form: "Injectable", path: "503A", logo: thesis, pharmacy: "Thesis Pharmacy" },
];

const steps = [
  { icon: Stethoscope, title: "Spot the need", text: "A patient needs a custom formula, strength or delivery method you can’t stock." },
  { icon: MousePointerClick, title: "Submit in clicks", text: "Prescriber, patient and product, sent in under a minute. No paperwork, no faxes." },
  { icon: FlaskConical, title: "The pharmacy compounds it", text: "The order routes to a partner pharmacy licensed in the patient’s state." },
  { icon: Truck, title: "Track every mile", text: "Shipped to the clinic or the patient, with live tracking on your dashboard." },
  { icon: BellRing, title: "Follow-up handled", text: "Delivery confirmations and refill reminders go out automatically." },
];

const compare = [
  ["Pharmacies", "17", "17"], ["Logins", "17", "1"], ["Workflows", "17", "1"], ["Platforms", "Multiple vendors", "1"], ["Overhead", "High", "Lower"],
];

const specialties = [
  { icon: Activity, tone: "blue", title: "Hormone Therapy", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { icon: Scale, tone: "green", title: "Weight Management", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { icon: HeartPulse, tone: "pink", title: "Sexual Health", href: `${SITE}/blog#sexual-wellness` },
  { icon: Sparkles, tone: "purple", title: "Hair & Skin", href: `${SITE}/blog#skin-aesthetics` },
  { icon: Leaf, tone: "orange", title: "General Health & Wellness", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

const records = [
  { icon: NotebookPen, title: "Directions" }, { icon: FlaskConical, title: "Reason to compound" }, { icon: ClipboardList, title: "Clinical notes" },
  { icon: FileSignature, title: "Prescription records" }, { icon: Receipt, title: "Receipts" }, { icon: History, title: "Order history" },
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
  { label: "Product", links: [{ label: "Catalog", href: "#catalog" }, { label: "Prescribe & pay", href: "#checkout" }, { label: "Tracking & records", href: "#tracking" }, { label: "How it works", href: "#how-it-works" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#network" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Connect", links: [{ label: "Request a demo", href: "?view=request-demo" }, { label: "Get started", href: "?view=register" }, { label: "Log in", href: "?view=login" }, { label: "hello@scriptlinkrx.com", href: "mailto:hello@scriptlinkrx.com" }] },
];

function Brand() {
  return <a className="am-brand" href="#hero" aria-label="ScriptLinkRx home"><span><img src={landingAsset("new_logo.svg")} width="18" height="15" alt="" /></span>ScriptLinkRx</a>;
}

// Section opener, as on amie.so: a coloured label, a bold heading and a "Replaces:" line.
function Head({ id, tone, label, title, replaces, children }: { id: string; tone: string; label: string; title: ReactNode; replaces?: string[]; children?: ReactNode }) {
  return <div className="am-head" data-reveal="">
    <p className="am-eyebrow" data-tone={tone}>{label}</p>
    <h2 id={`${id}-title`}>{title}</h2>
    {replaces && <p className="am-replaces"><strong>Replaces:</strong>{replaces.map(item => <span key={item}>{item}</span>)}</p>}
    {children && <div className="am-prose">{children}</div>}
  </div>;
}

function StatusPill({ stage }: { stage: number }) {
  const item = stages[stage];
  return <span className="am-status" data-tone={item.tone}><i />{item.label}</span>;
}

// Hero figure: the ordering workspace with one order open, moving through its four stages.
// Illustrative; hidden from assistive tech and described by its caption. Under reduced motion it
// holds still on "Compounding".
function HeroShot() {
  const [stage, setStage] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setStage(value => (value + 1) % stages.length), 3400);
    return () => window.clearInterval(timer);
  }, []);
  return <figure className="am-shot">
    <div className="am-window" aria-hidden="true">
      <aside className="am-rail">
        <span className="am-rail-logo"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" /></span>
        <i><Inbox size={17} /></i><i data-on="true"><Box size={17} /></i><i><Users size={17} /></i><i><FolderLock size={17} /></i>
        <i className="am-rail-gap"><Search size={17} /></i><i><Plus size={17} /></i>
      </aside>
      <div className="am-list">
        <p>Open orders</p>
        <ul>{orders.slice(0, 5).map(order => <li key={order.id} data-on={order.id === "ORD-4212"}><b data-tone={order.tone} /><span>{order.name}</span><em>{order.state === "Office use" ? "503B" : order.state}</em></li>)}</ul>
        <p>Delivered</p>
        <ul>{orders.slice(5).map(order => <li key={order.id}><b data-tone={order.tone} /><span>{order.name}</span><em>{order.state}</em></li>)}<li><b data-tone="blue" /><span>Sermorelin</span><em>TX</em></li></ul>
        <p>Carts</p>
        <ul><li><UserRound size={14} /><span>503A · Patient</span><em>2</em></li><li><Building2 size={14} /><span>503B · Office use</span><em>1</em></li></ul>
      </div>
      <div className="am-doc">
        <div className="am-doc-bar">
          <span className="am-doc-crumb"><b data-tone="orange" />ORD-4212<ChevronDown size={13} /></span>
          <span className="am-doc-meta">Updated just now</span>
          <span className="am-doc-avatars"><i>EC</i><i data-tone="purple">RX</i></span>
          <span className="am-doc-button">Reorder</span>
        </div>
        <div className="am-doc-body">
          <h3>Testosterone Cypionate</h3>
          <dl>
            <div><dt>Status</dt><dd><StatusPill stage={stage} /></dd></div>
            <div><dt>Patient</dt><dd><span className="am-doc-mark" />Example Patient<small>Austin, Texas</small></dd></div>
            <div><dt>Pharmacy</dt><dd><img src={rush} alt="" />Rush Pharmacy<span className="am-callout">Licensed in the patient’s state</span></dd></div>
            <div><dt>Order</dt><dd>503A · Patient-specific<small>Clinic pays</small></dd></div>
          </dl>
          <div className="am-tabs"><span data-on="true">Timeline</span><span>Prescription</span><span>Records</span></div>
          <ol className="am-track">{stages.map((item, index) => <li key={item.label} data-done={index <= stage} data-now={index === stage}><i />{item.label}</li>)}</ol>
          <ol className="am-timeline">
            {timeline.filter(item => item.at <= stage).map(item => <li key={item.text}><i /><span>{item.text}</span><time>{item.time}</time></li>)}
            {stage < upcoming.length && <li key={`next-${stage}`} data-next="true"><i /><span>{upcoming[stage]}</span></li>}
          </ol>
        </div>
      </div>
    </div>
    <figcaption>Illustrative preview of one order moving from pharmacy review to delivery. Patient, order numbers and times are fictional.</figcaption>
  </figure>;
}

// "17 pharmacies, 1 login": three things the practice brings, one account, the pharmacy network.
const flowLeft = [{ icon: Stethoscope, label: "Prescriber" }, { icon: UserRound, label: "Patient" }, { icon: Box, label: "Product" }];
const flowRight = logos.slice(0, 5);
const curve = (index: number, count: number, flip = false) => {
  const y = ((index + .5) / count) * 100;
  return flip ? `M0 50C55 50 45 ${y} 100 ${y}` : `M0 ${y}C55 ${y} 45 50 100 50`;
};

function Flow() {
  return <div className="am-flow" role="img" aria-label="A prescriber, a patient and a product go through one ScriptLinkRx login to 17 partner pharmacies.">
    <span className="am-flow-side">Your practice</span>
    <ul className="am-flow-nodes">{flowLeft.map(item => <li key={item.label}><i><item.icon size={20} /></i><span>{item.label}</span></li>)}</ul>
    <svg className="am-flow-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {flowLeft.map((item, index) => <g key={item.label}><path d={curve(index, flowLeft.length)} /><path className="am-flow-pulse" style={{ animationDelay: `${index * .5}s` }} d={curve(index, flowLeft.length)} /></g>)}
    </svg>
    <div className="am-flow-core"><span><img src={landingAsset("new_logo.svg")} width="34" height="28" alt="" /></span><strong>1 login</strong></div>
    <svg className="am-flow-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {[...flowRight, null].map((item, index) => <g key={index}><path d={curve(index, flowRight.length + 1, true)} /><path className="am-flow-pulse" style={{ animationDelay: `${.9 + index * .3}s` }} d={curve(index, flowRight.length + 1, true)} /></g>)}
    </svg>
    <ul className="am-flow-nodes am-flow-nodes-right">
      {flowRight.map(item => <li key={item.name}><i><img src={item.image} alt="" loading="lazy" /></i><span>{item.name}</span></li>)}
      <li><i className="am-flow-more">+12</i><span>more partners</span></li>
    </ul>
    <span className="am-flow-side">17 pharmacies</span>
  </div>;
}

export function AmieLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const [stateId, setStateId] = useState(snapshotStates[0]?.id ?? "");
  const [payer, setPayer] = useState<"clinic" | "patient">("clinic");
  const [signed, setSigned] = useState(false);
  const [orderId, setOrderId] = useState(orders[0].id);
  const [tab, setTab] = useState<"tracking" | "records">("tracking");
  const [step, setStep] = useState(0);
  const [stepHeld, setStepHeld] = useState(false);
  const selectedState = snapshotStates.find(state => state.id === stateId) ?? snapshotStates[0];
  const order = orders.find(item => item.id === orderId) ?? orders[0];

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 901px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  // Header hairline once the page has scrolled, and a one-time fade-up for section openers.
  useEffect(() => {
    const root = header.current?.parentElement;
    if (!root) return;
    const onScroll = () => header.current?.toggleAttribute("data-stuck", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const items = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.setAttribute("data-reveal", "in"); observer?.unobserve(entry.target); }
      }), { rootMargin: "0px 0px -8% 0px" });
      items.forEach(item => { if (item.getBoundingClientRect().top > window.innerHeight) { item.setAttribute("data-reveal", "wait"); observer?.observe(item); } });
    }
    return () => { window.removeEventListener("scroll", onScroll); observer?.disconnect(); };
  }, []);

  useEffect(() => {
    if (stepHeld || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setStep(value => (value + 1) % steps.length), 2600);
    return () => window.clearInterval(timer);
  }, [stepHeld]);

  return <>
    <header ref={header} className="am-header">
      <div className="am-header-row">
        <Brand />
        <nav className="am-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="am-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="am-login" href="?view=login">Log in</a>
          <a className="am-button am-button-small am-header-start" href="?view=register">Get started</a>
          <button ref={menuButton} className="am-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="am-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="am-mobile-nav" className="am-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="am-button" href="?view=register">Get started</a>
        <a className="am-button am-button-white" href="?view=request-demo">Request a demo</a>
      </nav>}
    </header>

    <section id="hero" className="am-hero" aria-labelledby="am-hero-title">
      <div className="am-container">
        <p className="am-badges"><span className="am-badge"><ShieldCheck size={15} aria-hidden="true" />LegitScript certified</span><span className="am-badge am-badge-plain"><MapPin size={15} aria-hidden="true" />Licensed in all 50 states and DC</span></p>
        <h1 id="am-hero-title">Order compounded medications from 17 pharmacies, with one login</h1>
        <p className="am-lede">One catalog for licensed 503A and 503B pharmacies, built for clinics, med spas and telehealth practices. Prescribing, payment and live tracking are in the same place.</p>
        <div className="am-actions"><a className="am-button" href="?view=register">Get started</a><a className="am-button am-button-white" href="?view=request-demo">Request a demo</a></div>
        <p className="am-note"><Sparkles size={14} aria-hidden="true" />The catalog only shows what can ship to your patient’s state.</p>
        <HeroShot />
      </div>
    </section>

    <section className="am-logos am-container" aria-label="Partner pharmacies">
      <p>Filled by independently licensed pharmacies and outsourcing facilities</p>
      <ul>{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" />{item.name}</li>)}</ul>
      <small>Selected network partners. Logos and trademarks belong to their respective owners.</small>
    </section>

    <section className="am-statement am-container" aria-labelledby="am-statement-title">
      <h2 id="am-statement-title" data-reveal=""><mark>In under a minute:</mark><br />Pick the patient. Choose the product. Sign. Send.</h2>
      <p>No paperwork, no faxes, and one workflow for every pharmacy on the network.</p>
      <a className="am-button" href="?view=register">Get started</a>
    </section>

    <section id="catalog" className="am-section am-container" aria-labelledby="catalog-title">
      <Head id="catalog" tone="green" label="Catalog" title="See only what can ship to your patient" replaces={["17 logins", "17 workflows", "Multiple vendors"]}>
        <p>Start from the patient. The catalog narrows to products from pharmacies licensed in that patient’s state, and each pharmacy’s price is shown before the order is placed.</p>
      </Head>
      <div className="am-card am-catalog" data-reveal="">
        <div className="am-card-bar">
          <span className="am-search"><Search size={15} aria-hidden="true" />Search 5,000+ products</span>
          <div className="am-seg" role="group" aria-label="Patient state">{snapshotStates.map(state => <button key={state.id} type="button" aria-pressed={state.id === selectedState?.id} onClick={() => setStateId(state.id)}>{state.id}</button>)}</div>
        </div>
        {selectedState && <p className="am-catalog-count" aria-live="polite"><MapPin size={15} aria-hidden="true" /><span>Patient in <strong>{selectedState.name}</strong></span><span key={selectedState.id} className="am-count"><strong>{selectedState.partners.length}</strong> partner pharmacies licensed there</span></p>}
        <ul className="am-rows" key={selectedState?.id}>
          {preparations.map((item, index) => <li key={item.name} style={{ animationDelay: `${index * 45}ms` }}>
            <strong>{item.name}</strong>
            <span className="am-chip">{item.form}</span>
            <span className="am-chip" data-path={item.path}>{item.path}</span>
            <span className="am-row-pharmacy"><img src={item.logo} alt="" loading="lazy" />{item.pharmacy}</span>
            <span className="am-row-price">Price shown before you order</span>
          </li>)}
        </ul>
        <p className="am-card-note">Illustrative catalog rows; counts come from a saved directory snapshot. Confirm current availability in your account. <a href="?view=sales-catalog">View catalog<ArrowRight size={13} aria-hidden="true" /></a></p>
      </div>
    </section>

    <section id="one-login" className="am-section am-container" aria-labelledby="one-login-title">
      <Head id="one-login" tone="blue" label="One account" title="17 pharmacies used to mean 17 logins">
        <p>Every pharmacy had its own portal, its own forms and its own way of telling you where an order was. ScriptLinkRx puts the whole network behind one account and one workflow.</p>
      </Head>
      <div className="am-card am-flow-card" data-reveal=""><Flow /></div>
      <div className="am-compare" role="table" aria-label="The old way compared with ScriptLinkRx">
        <div role="row" className="am-compare-head"><span role="columnheader"><span className="am-sr">Measure</span></span><span role="columnheader">The old way</span><span role="columnheader"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />The ScriptLinkRx way</span></div>
        {compare.map(([label, before, after]) => <div role="row" key={label}><span role="rowheader">{label}</span><span role="cell">{before}</span><span role="cell">{after}</span></div>)}
        <div role="row" className="am-compare-foot"><span role="rowheader"><span className="am-sr">Summary</span></span><span role="cell">Complex. Costly. Hard to scale.</span><span role="cell">Simple. Unified. Built for growth.</span></div>
      </div>
    </section>

    <section id="checkout" className="am-section am-container" aria-labelledby="checkout-title">
      <Head id="checkout" tone="purple" label="Prescribe & pay" title="Signed, paid and sent from one screen" replaces={["Paperwork", "Faxes"]}>
        <p>Build the order with prescriber, patient and product. A licensed prescriber signs, you choose who pays, and the order goes to the dispensing pharmacy.</p>
      </Head>
      <div className="am-checkout" data-reveal="">
        <div className="am-card am-order">
          <div className="am-card-bar"><span className="am-card-title"><FileSignature size={15} aria-hidden="true" />New order</span><span className="am-chip" data-path="503A">503A · Patient-specific</span></div>
          <dl>
            <div><dt>Patient</dt><dd><UserRound size={15} aria-hidden="true" />Example Patient · Texas</dd></div>
            <div><dt>Product</dt><dd><Box size={15} aria-hidden="true" />Testosterone Cypionate</dd></div>
            <div><dt>Pharmacy</dt><dd><img src={rush} alt="" loading="lazy" />Rush Pharmacy</dd></div>
            <div data-ok={signed}><dt>Prescriber</dt><dd>{signed ? <Check size={15} aria-hidden="true" /> : <Stethoscope size={15} aria-hidden="true" />}{signed ? "Signed" : "Signature needed"}</dd></div>
            <div><dt>Payment</dt><dd>{payer === "clinic" ? <><Building2 size={15} aria-hidden="true" />Clinic pays, bills the patient</> : <><Link2 size={15} aria-hidden="true" />Secure link sent to the patient</>}</dd></div>
          </dl>
          <div className="am-order-actions">
            <div className="am-seg" role="group" aria-label="Who pays">
              <button type="button" aria-pressed={payer === "clinic"} onClick={() => setPayer("clinic")}>Clinic pays</button>
              <button type="button" aria-pressed={payer === "patient"} onClick={() => setPayer("patient")}>Patient pays</button>
            </div>
            <button type="button" className="am-sign" aria-pressed={signed} onClick={() => setSigned(value => !value)}>{signed ? <><Check size={15} aria-hidden="true" />Signed, ready to send</> : <><KeyRound size={15} aria-hidden="true" />Sign as prescriber</>}</button>
          </div>
          <p className="am-card-note">Try it: this is a demonstration, nothing is sent.</p>
        </div>
        <div className="am-pay" aria-live="polite">
          <div className="am-bubble" key={payer} data-tone={payer === "clinic" ? "blue" : "green"}>
            {payer === "clinic" ? <CreditCard size={18} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}
            <p><strong>{payer === "clinic" ? "Clinic-pay" : "Patient-pay"}</strong>{payer === "clinic" ? "Pay as the clinic and bill the patient yourself." : "The patient gets a secure payment link instead."}</p>
          </div>
          <div className="am-bubble" data-tone={signed ? "green" : "gray"}>
            {signed ? <Check size={18} aria-hidden="true" /> : <KeyRound size={18} aria-hidden="true" />}
            <p><strong>{signed ? "Prescription signed" : "Waiting for a signature"}</strong>Every prescription is signed by a licensed prescriber for an identified patient.</p>
          </div>
          <div className="am-bubble" data-tone="orange">
            <Truck size={18} aria-hidden="true" />
            <p><strong>Then it’s the pharmacy’s turn</strong>Rush Pharmacy reviews, compounds and ships. You watch it in the order list.</p>
          </div>
        </div>
      </div>
      <ul className="am-paths" data-reveal="">
        <li>
          <h3>503A, for your patients</h3>
          <p>Patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient.</p>
          <div className="am-mini" aria-hidden="true"><span>Named patient</span><ChevronRight size={14} /><span data-path="503A">503A pharmacy</span><ChevronRight size={14} /><span>Shipped</span></div>
        </li>
        <li>
          <h3>503B, for your practice</h3>
          <p>Office-use products from an FDA-registered outsourcing facility, after your clinic enrolls with it.</p>
          <div className="am-mini" aria-hidden="true"><span>Enrolled clinic</span><ChevronRight size={14} /><span data-path="503B">503B facility</span><ChevronRight size={14} /><span>Your office</span></div>
        </li>
        <li>
          <h3>Controlled substances</h3>
          <p>For prescribers with a DEA registration, sent from the prescriber’s own e-prescribing software.</p>
          <div className="am-mini" aria-hidden="true"><span>Catalog order</span><ChevronRight size={14} /><span data-path="DEA">Prescriber’s e-Rx</span><ChevronRight size={14} /><span>Pharmacy</span></div>
        </li>
      </ul>
      <p className="am-fine">503A and 503B orders are kept in separate carts and records.</p>
    </section>

    <section id="tracking" className="am-section am-container" aria-labelledby="tracking-title">
      <Head id="tracking" tone="orange" label="Tracking & records" title="Every order, from pharmacy review to the door">
        <p>Orders move through pharmacy review, compounding and shipment in one list, with live tracking. Directions, clinical notes, Rx records and receipts are retained per patient and per business for audit and board inquiries.</p>
      </Head>
      <div className="am-card am-orders" data-reveal="">
        <ul className="am-orders-list" aria-label="Illustrative orders">
          {orders.map(item => <li key={item.id}><button type="button" aria-pressed={item.id === order.id} onClick={() => setOrderId(item.id)}>
            <b data-tone={item.tone} aria-hidden="true" />
            <span><strong>{item.name}</strong><small>{item.id} · {item.path} · {item.state}</small></span>
            <StatusPill stage={item.stage} />
          </button></li>)}
        </ul>
        <div className="am-orders-detail" aria-live="polite">
          <p className="am-orders-id"><b data-tone={order.tone} aria-hidden="true" />{order.id}</p>
          <h3>{order.name}</h3>
          <p className="am-orders-pharmacy"><img src={order.logo} alt="" loading="lazy" />{order.pharmacy}<span>{order.path === "503B" ? "Ships to your practice" : `Patient in ${order.state}`}</span></p>
          <div className="am-tabs" role="group" aria-label="Order detail">
            <button type="button" aria-pressed={tab === "tracking"} onClick={() => setTab("tracking")}>Tracking</button>
            <button type="button" aria-pressed={tab === "records"} onClick={() => setTab("records")}>Records</button>
          </div>
          {tab === "tracking" ? <div key={`${order.id}-t`} className="am-orders-pane">
            <ol className="am-track">{stages.map((item, index) => <li key={item.label} data-done={index <= order.stage} data-now={index === order.stage}><i />{item.label}</li>)}</ol>
            <ol className="am-timeline">
              {timeline.filter(item => item.at <= order.stage).map(item => <li key={item.text}><i /><span>{item.text}</span><time>{item.time}</time></li>)}
              {order.stage < upcoming.length && <li data-next="true"><i /><span>{upcoming[order.stage]}</span></li>}
            </ol>
          </div> : <ul key={`${order.id}-r`} className="am-orders-pane am-records">
            {records.map(item => <li key={item.title}><item.icon size={16} aria-hidden="true" /><span>{item.title}</span><em><Check size={13} aria-hidden="true" />Retained</em></li>)}
          </ul>}
          <p className="am-card-note">Illustrative orders. Patients, order numbers and times are fictional.</p>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="am-section am-container am-center" aria-labelledby="am-steps-title">
      <h2 id="am-steps-title" data-reveal="">From your practice to your patient’s door <mark data-tone="blue">in five steps</mark></h2>
      <div className="am-steps" onMouseEnter={() => setStepHeld(true)} onMouseLeave={() => setStepHeld(false)} onFocus={() => setStepHeld(true)} onBlur={() => setStepHeld(false)}>
        <div className="am-steps-pills" role="group" aria-label="Steps">{steps.map((item, index) => <button key={item.title} type="button" aria-pressed={index === step} data-done={index < step} onClick={() => { setStep(index); setStepHeld(true); }}>Step {index + 1}</button>)}</div>
        <ol className="am-card am-steps-card">{steps.map((item, index) => <li key={item.title} data-on={index === step}><i aria-hidden="true"><item.icon size={20} /></i><h3><span className="am-step-number">Step {index + 1}</span>{item.title}</h3><p>{item.text}</p></li>)}</ol>
      </div>
    </section>

    <section id="roles" className="am-section am-container" aria-labelledby="roles-title">
      <Head id="roles" tone="pink" label="Who does what" title="Not a pharmacy. Not a prescriber.">
        <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. It is the platform between your practice and the pharmacy.</p>
      </Head>
      <div className="am-card am-roles" data-reveal="">
        <article><i aria-hidden="true" data-tone="green"><Stethoscope size={20} /></i><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription.</p><ul><li><Check size={15} aria-hidden="true" />Selects patient and product</li><li><Check size={15} aria-hidden="true" />Prescribes and signs</li><li><Check size={15} aria-hidden="true" />Chooses clinic-pay or patient-pay</li></ul></article>
        <article><i aria-hidden="true" data-tone="blue"><img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" /></i><h3>ScriptLinkRx</h3><p>One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li><Check size={15} aria-hidden="true" />Filters the catalog by patient state</li><li><Check size={15} aria-hidden="true" />Routes the order to the pharmacy</li><li><Check size={15} aria-hidden="true" />Shows status, tracking and refills</li></ul></article>
        <article><i aria-hidden="true" data-tone="orange"><FlaskConical size={20} /></i><h3>Partner pharmacies</h3><p>Independently licensed, each responsible for its own compliance.</p><ul><li><Check size={15} aria-hidden="true" />Review every prescription</li><li><Check size={15} aria-hidden="true" />Compound and dispense</li><li><Check size={15} aria-hidden="true" />Ship to the clinic or the patient</li></ul></article>
      </div>
    </section>

    <section id="network" className="am-section am-container" aria-labelledby="network-title">
      <Head id="network" tone="blue" label="Coverage" title="Proudly serving nationwide">
        <p>Select a state to see the partner pharmacies licensed there.</p>
      </Head>
      <dl className="am-stats" data-reveal="">{facts.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}</dt></div>)}</dl>
      <div className="am-card am-coverage"><LandingCoverage /></div>
      <p className="am-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account. <a href={`${SITE}/pharmacies`}>Partner pharmacies<ArrowUpRight size={13} aria-hidden="true" /></a></p>
      <div id="specialties" className="am-specialties" role="group" aria-labelledby="am-specialty-title">
        <h3 id="am-specialty-title">Ordering for a wide range of specialties</h3>
        <ul>{specialties.map(item => <li key={item.title}><a href={item.href}><i data-tone={item.tone} aria-hidden="true"><item.icon size={16} /></i>{item.title}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul>
        <p className="am-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="faq" className="am-section am-container" aria-labelledby="faq-title">
      <div className="am-head"><h2 id="faq-title">FAQs</h2></div>
      <div className="am-card am-faq">{faqs.map((item, index) => <details key={item.q} open={index === 0 ? true : undefined}><summary>{item.q}<ChevronDown size={18} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div>
      <p className="am-fine">More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or write to <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
    </section>

    <section id="cta" className="am-closing am-container" aria-labelledby="am-closing-title">
      <div className="am-closing-card">
        <h2 id="am-closing-title">Ready to get started? <span>One login for the whole network.</span></h2>
        <div className="am-actions"><a className="am-button" href="?view=register">Get started</a><a className="am-button am-button-white" href="?view=request-demo">Request a demo</a></div>
        <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />
      </div>
    </section>

    <footer className="am-footer">
      <div className="am-container">
        <div className="am-footer-top">
          {footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="am-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="am-footer-bottom"><Brand /><span>© {new Date().getFullYear()} ScriptLinkRx</span><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div>
      </div>
    </footer>
  </>;
}
