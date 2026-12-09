import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronDown, CreditCard, FileCheck2, FolderLock, Link2, MapPin, Menu, Minus, PenLine, Search, ShieldCheck, Stethoscope, Truck, UserRound, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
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
import "./LandingPaddle.css";

// Laid out after a payments-platform home page: near-black panels with rounded corners on a cream
// page, one loud yellow, pill buttons, and a stack of product-module sections, each in its own
// colour with its own product mock. That site's customer-story headlines each carry one number;
// here there are no customer outcomes to cite, so every numbered headline carries one true fact
// about the network instead (17, 5,000+, 1,250+, 50 states and DC, 1 login, 2 ordering paths).
// Copy and figures follow the other versions. Names, patients and orders in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";
const STEP_MS = 3000;

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Our model", href: "#model" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

type ModuleId = "catalog" | "prescribe" | "pay" | "track" | "records";
type Module = { id: ModuleId; name: string; icon: LucideIcon; title: ReactNode; text: string; points: string[]; link: { label: string; href: string }; label: string; stage: { title: string; done: string; lines: [string, string][] } };

function N({ children }: { children: ReactNode }) {
  return <span className="pdl-n">{children}</span>;
}

// The five modules. Every title carries exactly one number, and every number is a fact about the network.
const modules: Module[] = [
  {
    id: "catalog", name: "Catalog", icon: Search,
    title: <><N>5,000+</N> products in a catalog that knows your patient’s state.</>,
    text: "Select the patient and see only what can lawfully ship to them, across every partner pharmacy.",
    points: ["State-licensure filtering on every search", "Each pharmacy’s price shown before you order", "Topical, oral and injectable preparations"],
    link: { label: "View the catalog", href: "?view=sales-catalog" },
    label: "Illustrative preview: a catalog filtered to pharmacies licensed in Texas",
    stage: { title: "Testosterone Cypionate", done: "Product selected", lines: [["Ships to", "Texas"], ["Pharmacy", "Rush Pharmacy, licensed in TX"], ["Price", "Shown before you order"]] },
  },
  {
    id: "prescribe", name: "Prescribing", icon: PenLine,
    title: <><N>1</N> login between the prescriber’s signature and the pharmacy.</>,
    text: "Build the order in the portal with prescriber, patient and product, and send it in under a minute. No paperwork, no faxes.",
    points: ["A licensed prescriber signs every prescription", "Routed to a pharmacy licensed in the patient’s state", "Controlled substances for prescribers with a DEA registration"],
    link: { label: "See who does what", href: "#model" },
    label: "Illustrative preview: an order form signed by the prescriber and sent to the pharmacy",
    stage: { title: "Signed and sent", done: "Prescription signed", lines: [["Prescriber", "Signed"], ["Patient", "Example Patient"], ["Sent", "No paperwork, no faxes"]] },
  },
  {
    id: "pay", name: "Payment", icon: CreditCard,
    title: <>Prices from <N>17</N> pharmacies, in view before you pay.</>,
    text: "Each pharmacy’s price is on the product before the order is placed. Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.",
    points: ["Clinic-pay or patient-pay on every order", "A secure payment link for the patient", "Receipts kept with the order"],
    link: { label: "Book a demo", href: "?view=request-demo" },
    label: "Illustrative preview: a checkout with clinic-pay and patient-pay",
    stage: { title: "Clinic pays", done: "Payment chosen", lines: [["Option", "Clinic-pay"], ["Or", "Secure patient payment link"], ["Receipt", "Kept with the order"]] },
  },
  {
    id: "track", name: "Tracking", icon: Truck,
    title: <>Orders to all <N>50</N> states and DC, tracked on a single list.</>,
    text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard.",
    points: ["Shipped to the clinic or straight to the patient", "Delivery confirmations and refill reminders go out automatically", "Refills managed from the same patient record"],
    link: { label: "See coverage by state", href: "#coverage" },
    label: "Illustrative preview: an orders list with one order moving from review to delivery",
    stage: { title: "Compounding", done: "Tracking live", lines: [["Pharmacy review", "Done"], ["Compounding", "In progress"], ["Shipment", "Live tracking on your dashboard"]] },
  },
  {
    id: "records", name: "Records", icon: FolderLock,
    title: <><N>2</N> ordering paths. Records kept apart for each.</>,
    text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained per patient and per business for audit and board inquiries.",
    points: ["503A and 503B records kept apart", "Kept next to the order they belong to", "Retained for audit and board inquiries"],
    link: { label: "Compare 503A and 503B", href: "#sourcing" },
    label: "Illustrative preview: the records kept with an order",
    stage: { title: "Filed with the order", done: "Records filed", lines: [["Directions", "Kept"], ["Reason to compound", "Kept"], ["Receipts", "Kept"]] },
  },
];

const factCards = [
  { value: "17", label: "partner pharmacies", text: "Every partner pharmacy sits behind the same account and the same catalog.", link: "Who does what", href: "#model" },
  { value: "5,000+", label: "product SKUs", text: "Topical, oral and injectable preparations, with each pharmacy’s price shown before you order.", link: "View the catalog", href: "?view=sales-catalog" },
  { value: "1,250+", label: "clinics", text: "Clinics, med spas, men’s health practices and telehealth companies.", link: "Book a demo", href: "?view=request-demo" },
  { value: "50", label: "states and DC", text: "Partner pharmacies hold licenses across all 50 states.", link: "See coverage", href: "#coverage" },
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
  { label: "Platform", links: [{ label: "Catalog", href: "#module-catalog" }, { label: "Prescribing", href: "#module-prescribe" }, { label: "Payment", href: "#module-pay" }, { label: "Tracking", href: "#module-track" }, { label: "Records", href: "#module-records" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#model" }, { label: "About", href: `${SITE}/about` }] },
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

// True while the element is on screen and the tab is visible; the hero timer waits for it.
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

function Brand() {
  return <a className="pdl-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="pdl-eyebrow"><i aria-hidden="true" />{children}</p>;
}

/* ---------- Hero: one order passing through the five modules (illustrative) ---------- */

function HeroConsole({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>();
  const [step, setStep] = useState(reduced ? modules.length - 1 : 0);
  const [hold, setHold] = useState(false);

  useEffect(() => { if (reduced) setStep(modules.length - 1); }, [reduced]);
  useEffect(() => {
    if (reduced || hold || !active) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % modules.length), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [step, reduced, hold, active]);

  const current = modules[step];
  return <figure ref={ref} className="pdl-console" aria-label="Illustrative preview: one order passing through the five modules of the platform" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
    <div className="pdl-console-bar">
      <span><img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" />Order for Example Patient</span>
      <em>503A · Patient-specific</em>
    </div>
    <div className="pdl-console-body">
      <ol className="pdl-console-steps">
        {modules.map((item, index) => <li key={item.id} data-module={item.id}>
          <button type="button" aria-pressed={index === step} data-state={index < step ? "done" : index === step ? "current" : "todo"} onClick={() => setStep(index)}>
            <span className="pdl-console-icon">{index < step ? <Check size={16} aria-hidden="true" /> : <item.icon size={16} aria-hidden="true" />}</span>
            <span className="pdl-console-name"><strong>{item.name}</strong><small>{index < step ? item.stage.done : index === step ? "In view now" : "Next"}</small></span>
            {index === step && !reduced && <i key={`${step}-${hold}-${active}`} data-run={!hold && active} style={{ animationDuration: `${STEP_MS}ms` }} aria-hidden="true" />}
          </button>
        </li>)}
      </ol>
      <div className="pdl-stage" data-module={current.id} aria-live="off">
        <p className="pdl-stage-kicker"><current.icon size={15} aria-hidden="true" />{current.name}</p>
        <p className="pdl-stage-title" key={current.id}>{current.stage.title}</p>
        <dl key={`${current.id}-lines`}>{current.stage.lines.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
        <p className="pdl-stage-foot"><span>1 login</span><span>17 partner pharmacies</span></p>
      </div>
    </div>
    <figcaption>Illustrative preview. Patients and orders are fictional.</figcaption>
  </figure>;
}

/* ---------- Module mock-ups (all illustrative) ---------- */

function Win({ title, tag, children }: { title: string; tag: string; children: ReactNode }) {
  return <div className="pdl-win" aria-hidden="true">
    <p className="pdl-win-bar"><i /><i /><i /><strong>{title}</strong><em>{tag}</em></p>
    <div className="pdl-win-body">{children}</div>
  </div>;
}

function ModuleMock({ id }: { id: ModuleId }) {
  if (id === "catalog") {
    const rows = [{ name: "Testosterone Cypionate", logo: rush, pharmacy: "Rush Pharmacy" }, { name: "NAD+ Injection", logo: pharmko, pharmacy: "Pharmko" }, { name: "Sermorelin", logo: striker, pharmacy: "Striker Pharmacy" }];
    return <Win title="Catalog" tag="Filtered to Texas">
      <p className="pdl-search"><Search size={15} />Search 5,000+ products</p>
      <p className="pdl-chips"><span data-on="true"><MapPin size={12} />Ships to Texas</span><span>Injectable</span><span>Topical</span><span>Oral</span></p>
      <ul className="pdl-rows">
        {rows.map((row, index) => <li key={row.name} data-on={index === 0}><img src={row.logo} alt="" loading="lazy" /><div><strong>{row.name}</strong><small>{row.pharmacy} · licensed in TX</small></div><em>{index === 0 ? <><Check size={12} />Selected</> : "Select"}</em></li>)}
        <li data-off="true"><b><Minus size={13} /></b><div><strong>Not licensed in Texas</strong><small>Hidden from this patient’s catalog</small></div></li>
      </ul>
      <p className="pdl-foot"><Check size={13} />Each pharmacy’s price is shown before checkout</p>
    </Win>;
  }
  if (id === "prescribe") return <Win title="New order" tag="503A · Patient-specific">
    <dl className="pdl-form">
      <div><dt>Prescriber</dt><dd><Stethoscope size={13} />Example Prescriber</dd></div>
      <div><dt>Patient</dt><dd><UserRound size={13} />Example Patient · Austin, Texas</dd></div>
      <div><dt>Product</dt><dd>Testosterone Cypionate</dd></div>
      <div><dt>Pharmacy</dt><dd>Rush Pharmacy · licensed in TX</dd></div>
    </dl>
    <div className="pdl-sign">
      <svg viewBox="0 0 200 44" fill="none"><path d="M6 32c10-18 18-24 22-20s-8 22-2 22 14-22 20-20-4 18 2 18 10-12 16-12 2 10 8 10 12-8 20-8 10 6 18 6 16-4 26-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <small>Prescriber signature</small>
    </div>
    <p className="pdl-send"><span>No paperwork, no faxes</span><b><PenLine size={14} />Sign and send</b></p>
  </Win>;
  if (id === "pay") return <Win title="Checkout" tag="Price before you order">
    <p className="pdl-label">Same product · three pharmacies</p>
    <ul className="pdl-rows">
      {["A", "B", "C"].map(letter => <li key={letter} data-on={letter === "B"}><b>{letter}</b><div><strong>Pharmacy {letter}</strong><small>Price shown here</small></div><em>{letter === "B" ? <><Check size={12} />Selected</> : "Select"}</em></li>)}
    </ul>
    <div className="pdl-seg">
      <span data-on="true"><Building2 size={16} /><strong>Clinic pays</strong><small>You bill the patient</small></span>
      <span><Link2 size={16} /><strong>Patient pays</strong><small>Secure payment link</small></span>
    </div>
    <p className="pdl-send"><span>Receipt kept with the order</span><b>Submit order<ArrowRight size={14} /></b></p>
  </Win>;
  if (id === "track") {
    const orders = [["Testosterone Cypionate", "Example Patient A", "Compounding"], ["NAD+ Injection", "Example Patient B", "Shipped"], ["Office-use order", "Practice stock", "Delivered"]];
    const stages = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];
    return <Win title="Orders" tag="Live tracking">
      <ul className="pdl-rows pdl-orders">
        {orders.map(([title, who, status], index) => <li key={title} data-on={index === 0}><b><Truck size={13} /></b><div><strong>{title}</strong><small>{who}</small></div><em>{status}</em></li>)}
      </ul>
      <p className="pdl-label">Example Patient A · order status</p>
      <ol className="pdl-track">{stages.map((stage, index) => <li key={stage} data-state={index < 2 ? "done" : index === 2 ? "current" : "todo"}><i>{index < 2 && <Check size={10} />}</i>{stage}</li>)}</ol>
      <p className="pdl-foot"><Check size={13} />Refill reminder goes out automatically</p>
    </Win>;
  }
  return <Win title="Order record" tag="Example Patient">
    <p className="pdl-chips pdl-folders"><span data-on="true"><UserRound size={12} />Patient-specific records</span><span><Building2 size={12} />Office-use records</span></p>
    <ul className="pdl-files">{["Directions", "Reason to compound", "Clinical notes", "Prescription records", "Receipts", "Order history"].map(item => <li key={item}><FileCheck2 size={14} />{item}<Check size={13} /></li>)}</ul>
    <p className="pdl-foot"><FolderLock size={13} />Retained per patient and per business</p>
  </Win>;
}

/* ---------- Page ---------- */

export function PaddleLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState<ModuleId>("catalog");
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  // The module dock follows the page: whichever module crosses the middle of the screen lights up.
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id.replace("module-", "") as ModuleId);
    }, { rootMargin: "-45% 0px -50% 0px" });
    for (const item of modules) { const element = document.getElementById(`module-${item.id}`); if (element) observer.observe(element); }
    return () => observer.disconnect();
  }, []);

  return <>
    <header className="pdl-header">
      <p className="pdl-topbar"><span><ShieldCheck size={14} aria-hidden="true" />LegitScript certified. Not a pharmacy and not a prescriber.</span><span><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><a href="?view=sales-catalog">View catalog</a></span></p>
      <div className="pdl-container pdl-header-row">
        <Brand />
        <nav className="pdl-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="pdl-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="pdl-button pdl-button-small pdl-button-ghost pdl-header-login" href="?view=login">Log in</a>
          <a className="pdl-button pdl-button-small pdl-button-yellow pdl-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="pdl-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="pdl-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="pdl-mobile-nav" className="pdl-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="pdl-button pdl-button-yellow" href="?view=request-demo">Book a demo</a>
        <a className="pdl-button pdl-button-ghost" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="pdl-hero" aria-labelledby="pdl-hero-title">
      <div className="pdl-hero-glow" aria-hidden="true" />
      <div className="pdl-container">
        <Eyebrow>The ordering platform for compounded medications</Eyebrow>
        <h1 id="pdl-hero-title"><N>17</N> pharmacies. <br />A single login.</h1>
        <p className="pdl-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering, with e-prescribing, clinic-pay or patient-pay checkout and live tracking.</p>
        <div className="pdl-actions">
          <a className="pdl-button pdl-button-yellow" href="?view=request-demo">Book a demo <ArrowRight size={17} aria-hidden="true" /></a>
          <a className="pdl-button pdl-button-ghost" href="?view=register">Get started</a>
        </div>
        <HeroConsole reduced={reduced} />
      </div>
      <div className="pdl-logos">
        <p className="pdl-container">Every order is filled by an independently licensed pharmacy or outsourcing facility.</p>
        <div className="pdl-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
          <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        </div>
        <p className="pdl-container pdl-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section id="platform" className="pdl-section" aria-labelledby="pdl-platform-title">
      <div className="pdl-container">
        <div className="pdl-heading">
          <div><Eyebrow>The platform</Eyebrow><h2 id="pdl-platform-title">Every part of the order, behind <N>1</N> login.</h2></div>
          <p>Catalog, prescribing, payment, tracking and records are separate modules that share the same patient, the same order and the same account.</p>
        </div>
        <nav className="pdl-dock" aria-label="Platform modules">
          {modules.map(item => <a key={item.id} href={`#module-${item.id}`} data-module={item.id} aria-current={current === item.id ? "true" : undefined}><item.icon size={15} aria-hidden="true" />{item.name}</a>)}
        </nav>
        <div className="pdl-modules">
          {modules.map(item => <article key={item.id} id={`module-${item.id}`} className="pdl-module" data-module={item.id} aria-labelledby={`pdl-module-${item.id}`}>
            <div className="pdl-module-copy">
              <p className="pdl-module-tag"><item.icon size={15} aria-hidden="true" />{item.name}</p>
              <h3 id={`pdl-module-${item.id}`}>{item.title}</h3>
              <p>{item.text}</p>
              <ul>{item.points.map(point => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
              <a className="pdl-button pdl-button-dark" href={item.link.href}>{item.link.label} <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
            <figure className="pdl-mock" aria-label={item.label}>
              <ModuleMock id={item.id} />
              <figcaption>Illustrative preview. Patients and orders are fictional.</figcaption>
            </figure>
          </article>)}
        </div>
      </div>
    </section>

    <section id="facts" className="pdl-dark" aria-labelledby="pdl-facts-title">
      <div className="pdl-container">
        <div className="pdl-heading">
          <div><Eyebrow>The network in numbers</Eyebrow><h2 id="pdl-facts-title">No projections. No averages. Four facts.</h2></div>
          <p>Where other pages put growth figures, this one puts what is true about the network today.</p>
        </div>
        <ul className="pdl-facts">
          {factCards.map(item => <li key={item.label}><a href={item.href}>
            <span className="pdl-fact-label">{item.label}</span>
            <strong>{item.value}</strong>
            <p>{item.text}</p>
            <span className="pdl-fact-link">{item.link}<ArrowUpRight size={16} aria-hidden="true" /></span>
          </a></li>)}
        </ul>
      </div>
    </section>

    <section id="model" className="pdl-section" aria-labelledby="pdl-model-title">
      <div className="pdl-container">
        <div className="pdl-heading">
          <div><Eyebrow>Our model</Eyebrow><h2 id="pdl-model-title">Not a pharmacy. Not a prescriber. The platform between them.</h2></div>
          <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
        </div>
        <div className="pdl-roles">
          <article><span><Stethoscope size={20} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li><Check size={15} aria-hidden="true" />Selects patient and product</li><li><Check size={15} aria-hidden="true" />Prescribes and signs</li><li><Check size={15} aria-hidden="true" />Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="pdl-role-us"><span><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li><Check size={15} aria-hidden="true" />Filters the catalog by patient state</li><li><Check size={15} aria-hidden="true" />Routes the order to the pharmacy</li><li><Check size={15} aria-hidden="true" />Shows status, tracking and refills</li></ul></article>
          <article><span><ShieldCheck size={20} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li><Check size={15} aria-hidden="true" />Review every prescription</li><li><Check size={15} aria-hidden="true" />Compound and dispense</li><li><Check size={15} aria-hidden="true" />Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="sourcing" className="pdl-section" aria-labelledby="pdl-sourcing-title">
      <div className="pdl-container">
        <div className="pdl-heading">
          <div><Eyebrow>503A &amp; 503B</Eyebrow><h2 id="pdl-sourcing-title"><N>2</N> ordering paths from the same account.</h2></div>
          <p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. Separate carts, separate checkouts, separate records.</p>
        </div>
        <div className="pdl-paths">
          <article data-module="prescribe">
            <p className="pdl-module-tag"><UserRound size={15} aria-hidden="true" />503A · Patient cart</p>
            <h3>Personalized prescriptions for individual patients</h3>
            <dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div></dl>
            <a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>
          <span className="pdl-paths-rule" aria-hidden="true">Kept separate</span>
          <article data-module="track">
            <p className="pdl-module-tag"><Building2 size={15} aria-hidden="true" />503B · Office cart</p>
            <h3>Office-use products for your practice</h3>
            <dl><div><dt>For</dt><dd>In-office care</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice</dd></div></dl>
            <a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>
        </div>
        <p className="pdl-fine">503B ordering opens after the clinic enrolls with that facility. Controlled substances are available to prescribers with a DEA registration.</p>
      </div>
    </section>

    <section id="coverage" className="pdl-section" aria-labelledby="pdl-coverage-title">
      <div className="pdl-container">
        <div className="pdl-heading">
          <div><Eyebrow>Coverage</Eyebrow><h2 id="pdl-coverage-title">Licensed in all <N>50</N> states and DC.</h2></div>
          <p>Your patient’s state decides what you see. Select a state to see how many partners are licensed there.</p>
        </div>
        <div className="pdl-coverage"><LandingCoverage /></div>
        <p className="pdl-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="pdl-dark" aria-labelledby="pdl-trust-title">
      <div className="pdl-container pdl-trust">
        <div>
          <Eyebrow>Trust and compliance</Eyebrow>
          <h2 id="pdl-trust-title">Licensed pharmacies, built in.</h2>
          <p>Every order is filled by an independently licensed pharmacy or outsourcing facility. ScriptLinkRx is LegitScript certified.</p>
          <div className="pdl-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><span>LegitScript certified</span></div>
        </div>
        <ul>
          <li><ShieldCheck size={20} aria-hidden="true" /><strong>Independently licensed</strong><p>Each partner is responsible for its own compliance and reviews every prescription before dispensing.</p></li>
          <li><MapPin size={20} aria-hidden="true" /><strong>Filtered by state</strong><p>The catalog only shows products from pharmacies licensed to ship to the patient’s state.</p></li>
          <li><FolderLock size={20} aria-hidden="true" /><strong>Separate by design</strong><p>Patient prescriptions and office-use orders are kept in separate carts and records.</p></li>
          <li><FileCheck2 size={20} aria-hidden="true" /><strong>Not FDA-approved</strong><p>The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed.</p></li>
        </ul>
      </div>
    </section>

    <section id="start" className="pdl-section" aria-labelledby="pdl-start-title">
      <div className="pdl-container">
        <div className="pdl-heading">
          <div><Eyebrow>Getting started</Eyebrow><h2 id="pdl-start-title">Start with the practice you already run.</h2></div>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        </div>
        <ol className="pdl-start">
          <li><p className="pdl-start-tag">Demo</p><h3>See it with your own workflow</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a className="pdl-button pdl-button-dark" href="?view=request-demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></a></li>
          <li><p className="pdl-start-tag">Register</p><h3>Add your business and prescriber details</h3><p>Register online and complete onboarding. Nothing to install.</p><a className="pdl-button pdl-button-line" href="?view=register">Get started <ArrowRight size={16} aria-hidden="true" /></a></li>
          <li><p className="pdl-start-tag">Order</p><h3>Order once your account is activated</h3><p>Patient prescriptions and office-use orders, from the same login.</p><a className="pdl-button pdl-button-line" href="?view=sales-catalog">View the catalog <ArrowRight size={16} aria-hidden="true" /></a></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="pdl-section" aria-labelledby="pdl-faq-title">
      <div className="pdl-container pdl-faq">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="pdl-faq-title">Fair questions. Straight answers.</h2>
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="pdl-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`pdl-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<span aria-hidden="true"><ChevronDown size={18} /></span></button></h3>
            <div id={`pdl-faq-${index}`} role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="pdl-closing" aria-labelledby="pdl-closing-title">
      <div className="pdl-container">
        <div className="pdl-closing-card">
          <div className="pdl-closing-rings" aria-hidden="true" />
          <h2 id="pdl-closing-title">Put <N>17</N> pharmacies behind your next order.</h2>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
          <div className="pdl-actions"><a className="pdl-button pdl-button-dark" href="?view=request-demo">Book a demo <ArrowRight size={17} aria-hidden="true" /></a><a className="pdl-button pdl-button-line" href="?view=register">Get started</a></div>
          <ul className="pdl-closing-links">
            <li><a href="#platform"><strong>Explore the platform</strong><span>Catalog, prescribing, payment, tracking and records.</span><ArrowUpRight size={18} aria-hidden="true" /></a></li>
            <li><a href="?view=sales-catalog"><strong>View the catalog</strong><span>See what partner pharmacies offer before you register.</span><ArrowUpRight size={18} aria-hidden="true" /></a></li>
            <li><a href="?view=login"><strong>Log in</strong><span>Already activated? Go straight to your orders.</span><ArrowUpRight size={18} aria-hidden="true" /></a></li>
          </ul>
        </div>
      </div>
    </section>

    <footer className="pdl-footer">
      <div className="pdl-container">
        <div className="pdl-footer-top">
          <div className="pdl-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="pdl-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="pdl-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
