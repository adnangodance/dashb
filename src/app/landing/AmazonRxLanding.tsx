import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Building2, Check, ChevronDown, ClipboardList, CreditCard, EyeOff, FolderLock, Link2, MapPin, Menu, Minus, PenLine, Pill, RefreshCw, Search, ShieldCheck, Stethoscope, Tag, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingAmazonRx.css";

// A consumer-pharmacy layout: white page, deep-green ink and one teal accent, a search-first hero,
// a plain side-by-side table, simple rounded cards, a "you may be wondering" question list and a
// plain block about who handles what. The hero search runs over a small illustrative list: the
// products, Pharmacy A/B/C and their licensure there are examples, not catalog data. Copy and
// figures follow the other versions (RampLanding is the source).
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding Pharmacy", image: precision }, { name: "Optimal Balance Pharmacy", image: optimal }, { name: "1st Choice Compounding Pharmacy", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Who handles what", href: "#roles" },
  { label: "Coverage", href: "#coverage" },
  { label: "Questions", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

const states = ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"];

// Illustrative list for the hero search. Every product name here already appears in other versions' mock-ups.
const preview = [
  { name: "Testosterone Cypionate", form: "Injectable", area: "Hormone Therapy" },
  { name: "Testosterone Cream", form: "Topical", area: "Hormone Therapy" },
  { name: "NAD+ Injection", form: "Injectable", area: "General Health & Wellness" },
  { name: "Sermorelin", form: "Injectable", area: "General Health & Wellness" },
  { name: "Glutathione", form: "Injectable", area: "General Health & Wellness" },
  { name: "Minoxidil / Finasteride Solution", form: "Topical", area: "Hair & Skin" },
  { name: "Tretinoin Facial Cream", form: "Topical", area: "Hair & Skin" },
];
const examples = ["Testosterone Cypionate", "NAD+ Injection", "Sermorelin", "Glutathione"];
const pharmacies = ["A", "B", "C"];
// Made-up licensure for the preview: for any state and product, two or three example pharmacies are shown.
const shownInPreview = (state: number, product: number, pharmacy: number) => (state * 7 + product + pharmacy * 3) % 4 !== 0;

// The "before" column only names jobs the other versions already list as pains.
const compareRows = [
  { task: "Logins", before: "A separate login for each pharmacy", after: "1 login for all 17 partner pharmacies" },
  { task: "State licensure", before: "Checked by hand, order by order", after: "The catalog only shows what can ship to the patient’s state" },
  { task: "Sending the order", before: "Paperwork and faxes", after: "Built in the portal and sent in under a minute" },
  { task: "Prices", before: "Compared portal by portal", after: "Each pharmacy’s price shown before you order" },
  { task: "Order status", before: "Chased pharmacy by pharmacy", after: "Review, compounding and shipment in one list, with live tracking" },
  { task: "Records", before: "Pulled together for each audit", after: "Kept per patient and per business, retained for audits" },
];

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Stethoscope, title: "Spot the need", text: "A patient needs a custom formula, strength or delivery method you can’t stock." },
  { icon: PenLine, title: "Submit in clicks", text: "Build the order in the portal with prescriber, patient and product, and send it in under a minute. No paperwork, no faxes." },
  { icon: Pill, title: "The pharmacy compounds it", text: "The order routes to a partner pharmacy licensed in the patient’s state, which reviews, compounds and dispenses it." },
  { icon: Truck, title: "Track every mile", text: "Shipped to the clinic or straight to the patient, with live tracking pushed to your dashboard." },
  { icon: RefreshCw, title: "Follow-up handled", text: "Delivery confirmations and refill reminders go out automatically." },
];

const features: { icon: LucideIcon; title: string; text: string; href: string; link: string }[] = [
  { icon: MapPin, title: "A catalog that knows the state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state.", href: "#coverage", link: "See coverage" },
  { icon: Tag, title: "Prices before you order", text: "Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view.", href: "?view=sales-catalog", link: "View the catalog" },
  { icon: CreditCard, title: "Clinic-pay or patient-pay", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", href: "#faq", link: "Read the questions" },
  { icon: Truck, title: "One list from review to delivery", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard.", href: "#how-it-works", link: "How an order moves" },
  { icon: RefreshCw, title: "Refills on the same record", text: "Refills are managed from the same patient record, and delivery confirmations and refill reminders go out automatically.", href: "#how-it-works", link: "How an order moves" },
  { icon: FolderLock, title: "Records kept per patient", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained for audit and board inquiries.", href: "#roles", link: "Who handles what" },
];

const roles: { icon: LucideIcon | null; tag: string; who: string; line: string; jobs: string[] }[] = [
  { icon: Stethoscope, tag: "Decides and prescribes", who: "Your practice", line: "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.", jobs: ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"] },
  { icon: null, tag: "Connects and tracks", who: "ScriptLinkRx", line: "Connects the two. One catalog, one order workflow and one place to track, pay and keep records.", jobs: ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"] },
  { icon: ShieldCheck, tag: "Reviews, compounds and ships", who: "Partner pharmacies", line: "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.", jobs: ["Review every prescription", "Compound and dispense", "Ship to the clinic or the patient"] },
];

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
  { label: "Platform", links: [{ label: "How it works", href: "#how-it-works" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }, { label: "Log in", href: "?view=login" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who handles what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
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

// True while the element is on screen and the tab is visible; the placeholder timer waits for it.
function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0.2 });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return [ref, active] as const;
}

function Brand() {
  return <a className="azr-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function More({ href, children, label }: { href: string; children: ReactNode; label?: string }) {
  return <a className="azr-more" href={href} aria-label={label}>{children}<ArrowRight size={15} aria-hidden="true" /></a>;
}

function Heading({ id, title, children }: { id: string; title: ReactNode; children?: ReactNode }) {
  return <div className="azr-heading"><h2 id={id}>{title}</h2>{children && <p>{children}</p>}</div>;
}

// Line drawings either side of the hero: a capsule and tablets on the left, a labelled bottle on the right.
function HeroArt() {
  return <>
    <svg className="azr-hero-art azr-hero-art-left" viewBox="0 0 180 320" aria-hidden="true" focusable="false">
      <g transform="rotate(-28 90 84)">
        <path className="azr-art-tint" d="M90 60H54a24 24 0 0 0 0 48h36z" />
        <path className="azr-art-white" d="M90 60h36a24 24 0 0 1 0 48H90z" />
      </g>
      <circle className="azr-art-white" cx="60" cy="204" r="26" /><path d="M42 204h36" />
      <circle className="azr-art-tint" cx="134" cy="262" r="15" />
      <path className="azr-art-mark" d="M140 150v18M131 159h18M28 300v12M22 306h12" />
    </svg>
    <svg className="azr-hero-art azr-hero-art-right" viewBox="0 0 180 320" aria-hidden="true" focusable="false">
      <rect className="azr-art-tint" x="52" y="34" width="76" height="26" rx="7" />
      <rect className="azr-art-white" x="44" y="60" width="92" height="138" rx="16" />
      <rect className="azr-art-soft" x="56" y="94" width="68" height="66" rx="8" />
      <path d="M68 112h44M68 126h30M68 140h38" />
      <g transform="rotate(24 116 262)">
        <path className="azr-art-white" d="M116 247H95a15 15 0 0 0 0 30h21z" />
        <path className="azr-art-tint" d="M116 247h21a15 15 0 0 1 0 30h-21z" />
      </g>
      <path className="azr-art-mark" d="M30 236v16M22 244h16M156 20v12M150 26h12" />
    </svg>
  </>;
}

/* ---------- Hero search (illustrative) ---------- */

function NetworkSearch({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>();
  const [query, setQuery] = useState("");
  const [state, setState] = useState(states.indexOf("Texas"));
  const [focused, setFocused] = useState(false);
  const [picked, setPicked] = useState(preview[0].name);
  const [ghost, setGhost] = useState({ word: 0, length: examples[0].length, typing: false });
  const input = useRef<HTMLInputElement>(null);
  const detail = useRef<HTMLDivElement>(null);

  const term = query.trim().toLowerCase();
  const results = useMemo(() => preview.filter(item => !term || `${item.name} ${item.form} ${item.area}`.toLowerCase().includes(term)), [term]);
  const current = results.find(item => item.name === picked) ?? results[0];
  const productIndex = current ? preview.indexOf(current) : 0;
  const shown = pharmacies.filter((_, index) => shownInPreview(state, productIndex, index)).length;
  const stateName = states[state];

  // While the field is empty, unfocused and on screen, it types example names into itself.
  const ghosting = !query && !focused && !reduced;
  useEffect(() => {
    if (!ghosting || !onScreen) return;
    const full = examples[ghost.word].length;
    const delay = ghost.typing ? 70 : ghost.length === full ? 1700 : ghost.length === 0 ? 320 : 32;
    const timer = window.setTimeout(() => setGhost(now => {
      if (now.typing) return now.length < examples[now.word].length ? { ...now, length: now.length + 1 } : { ...now, typing: false };
      return now.length > 0 ? { ...now, length: now.length - 1 } : { word: (now.word + 1) % examples.length, length: 0, typing: true };
    }), delay);
    return () => window.clearTimeout(timer);
  }, [ghost, ghosting, onScreen]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!results.length) return;
    setPicked(current?.name ?? results[0].name);
    detail.current?.focus();
  };
  const choose = (name: string) => { setQuery(name); setPicked(name); };
  const clear = () => { setQuery(""); input.current?.focus(); };
  const summary = !results.length ? `No example product matches “${query.trim()}”` : term ? `${results.length} of ${preview.length} example products match “${query.trim()}”` : `${preview.length} example products`;

  return <div ref={ref} className="azr-finder">
    <form className="azr-search" role="search" aria-label="Search the illustrative catalog preview" onSubmit={submit}>
      <label className="azr-search-state">
        <MapPin size={18} aria-hidden="true" />
        <span><small>Patient’s state</small>
          <select value={state} onChange={event => setState(Number(event.target.value))}>{states.map((name, index) => <option key={name} value={index}>{name}</option>)}</select>
        </span>
      </label>
      <div className="azr-search-field">
        <Search size={20} aria-hidden="true" />
        <input ref={input} type="text" inputMode="search" autoComplete="off" spellCheck={false} value={query} aria-label="Medication name" aria-controls="azr-results" placeholder={ghosting ? "" : "Type a medication name"} onChange={event => setQuery(event.target.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
        {ghosting && <span className="azr-ghost" aria-hidden="true">{examples[ghost.word].slice(0, ghost.length)}<i /></span>}
        {query && <button type="button" className="azr-clear" aria-label="Clear search" onClick={clear}><X size={16} aria-hidden="true" /></button>}
      </div>
      <button type="submit" className="azr-button azr-button-solid azr-search-go"><Search size={18} aria-hidden="true" />Search</button>
    </form>

    <div className="azr-tries" role="group" aria-label="Example searches">
      <span>Try</span>
      {examples.map(name => <button key={name} type="button" aria-pressed={query === name} onClick={() => choose(name)}>{name}</button>)}
    </div>

    <div id="azr-results" className="azr-results">
      <div className="azr-results-bar">
        <span className="azr-flag">Illustrative preview</span>
        <span className="azr-results-count" aria-live="polite">{summary}</span>
        <a href="?view=sales-catalog">Open the real catalog <ArrowRight size={14} aria-hidden="true" /></a>
      </div>
      {current ? <div className="azr-results-grid">
        <ul key={term} className="azr-list" aria-label="Example products">
          {results.map((item, index) => <li key={item.name} style={{ "--azr-i": index } as CSSProperties}>
            <button type="button" aria-pressed={item === current} onClick={() => setPicked(item.name)}>
              <span className="azr-vial" data-form={item.form} aria-hidden="true"><i /></span>
              <span className="azr-list-text"><strong>{item.name}</strong><small>{item.form} · {item.area}</small></span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </li>)}
        </ul>
        <div ref={detail} className="azr-detail" tabIndex={-1} role="region" aria-label={`${current.name} for a patient in ${stateName}`}>
          <p className="azr-detail-kicker"><MapPin size={14} aria-hidden="true" />For a patient in {stateName}</p>
          <p className="azr-detail-title">{current.name}</p>
          <p className="azr-detail-tags"><span>{current.form}</span><span>{current.area}</span><span>503A · patient-specific</span></p>
          <ul key={`${state}-${productIndex}`} className="azr-offers" aria-label="Example pharmacies">
            {pharmacies.map((letter, index) => shownInPreview(state, productIndex, index)
              ? <li key={letter} style={{ "--azr-i": index } as CSSProperties}><b aria-hidden="true">{letter}</b><span><strong>Pharmacy {letter}</strong><small>Licensed in {stateName}</small></span><em><Tag size={13} aria-hidden="true" />Price shown before you order</em></li>
              : <li key={letter} data-off="true" style={{ "--azr-i": index } as CSSProperties}><b aria-hidden="true">{letter}</b><span><strong>Pharmacy {letter}</strong><small>Not licensed in {stateName}</small></span><em><EyeOff size={13} aria-hidden="true" />Hidden from this patient’s catalog</em></li>)}
          </ul>
          <p className="azr-detail-sum"><Check size={15} aria-hidden="true" /><span>{shown} of {pharmacies.length} example pharmacies can ship this to {stateName}. Change the state to see the list change.</span></p>
        </div>
      </div> : <div className="azr-empty">
        <p><strong>This preview only holds {preview.length} example products.</strong> The catalog itself lists 5,000+ SKUs from 17 partner pharmacies.</p>
        <div><a className="azr-button azr-button-solid" href="?view=sales-catalog">Open the real catalog</a><button type="button" className="azr-button azr-button-line" onClick={clear}>Clear the search</button></div>
      </div>}
      <p className="azr-results-note">Illustrative preview. The products, Pharmacy A, B and C and their licensure are examples, not live catalog data. Product availability varies by pharmacy, state and prescribing requirements.</p>
    </div>
  </div>;
}

/* ---------- Page ---------- */

export function AmazonRxLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1121px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <p className="azr-strip"><span>For clinics, med spas and telehealth practices.</span> ScriptLinkRx is an ordering platform, not a pharmacy. <a href="#roles">Who handles what</a></p>

    <header className="azr-header">
      <div className="azr-container azr-header-row">
        <Brand />
        <nav className="azr-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="azr-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="azr-header-login" href="?view=login">Log in</a>
          <a className="azr-button azr-button-solid azr-button-small azr-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="azr-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="azr-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>
        </div>
      </div>
      {menuOpen && <nav id="azr-mobile-nav" className="azr-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="azr-button azr-button-solid" href="?view=request-demo">Book a demo</a>
        <a className="azr-button azr-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="azr-hero" aria-labelledby="azr-hero-title">
      <HeroArt />
      <div className="azr-container">
        <p className="azr-hero-kicker">One login · 17 partner pharmacies · all 50 states and DC</p>
        <h1 id="azr-hero-title">See what the network carries.</h1>
        <p className="azr-lede">Pick your patient’s state and type a medication. ScriptLinkRx puts 503A and 503B compounding pharmacies behind one catalog, so your practice orders from one place.</p>
        <NetworkSearch reduced={reduced} />
        <ul className="azr-hero-points">
          <li><Check size={18} aria-hidden="true" />One catalog across 17 partner pharmacies</li>
          <li><Check size={18} aria-hidden="true" />Filtered to pharmacies licensed in the patient’s state</li>
          <li><Check size={18} aria-hidden="true" />Each pharmacy’s price shown before you order</li>
        </ul>
        <div className="azr-hero-actions"><a className="azr-button azr-button-solid" href="?view=request-demo">Book a demo</a><a className="azr-button azr-button-line" href="?view=register">Get started</a></div>
      </div>
    </section>

    <section className="azr-logos" aria-labelledby="azr-logos-title">
      <div className="azr-container">
        <h2 id="azr-logos-title">Every order is filled by an independently licensed pharmacy or outsourcing facility.</h2>
        <ul aria-label="Selected partner pharmacies">{logos.map(item => <li key={item.name}><img src={item.image} alt={item.name} loading="lazy" /></li>)}</ul>
        <p className="azr-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section id="platform" className="azr-section" aria-labelledby="azr-compare-title">
      <div className="azr-container">
        <Heading id="azr-compare-title" title="How one account makes ordering simpler">The same partner pharmacies, ordered two ways: portal by portal, or from one ScriptLinkRx login.</Heading>
        <div className="azr-table-wrap">
          <table className="azr-table">
            <thead><tr><th scope="col">The job</th><th scope="col">Pharmacy by pharmacy</th><th scope="col"><img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" />With ScriptLinkRx</th></tr></thead>
            <tbody>{compareRows.map(row => <tr key={row.task}>
              <th scope="row">{row.task}</th>
              <td data-label="Pharmacy by pharmacy"><span className="azr-mark"><Minus size={16} aria-hidden="true" /><span>{row.before}</span></span></td>
              <td data-label="With ScriptLinkRx"><span className="azr-mark azr-mark-yes"><Check size={16} aria-hidden="true" /><span>{row.after}</span></span></td>
            </tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="sourcing" className="azr-section azr-tint" aria-labelledby="azr-sourcing-title">
      <div className="azr-container">
        <Heading id="azr-sourcing-title" title="Two kinds of order, one account">Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</Heading>
        <div className="azr-ways">
          <article>
            <span className="azr-round-icon"><UserRound size={22} aria-hidden="true" /></span>
            <p className="azr-way-tag">503A · Patient cart</p>
            <h3>Personalized prescriptions for individual patients</h3>
            <dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div></dl>
            <More href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide</More>
          </article>
          <article>
            <span className="azr-round-icon"><Building2 size={22} aria-hidden="true" /></span>
            <p className="azr-way-tag">503B · Office cart</p>
            <h3>Office-use products for your practice</h3>
            <dl><div><dt>For</dt><dd>In-office care</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice</dd></div></dl>
            <More href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide</More>
          </article>
          <article className="azr-way-note">
            <span className="azr-round-icon"><ClipboardList size={22} aria-hidden="true" /></span>
            <p className="azr-way-tag">Good to know</p>
            <h3>Kept separate, on purpose</h3>
            <ul>
              <li><Check size={16} aria-hidden="true" />503A and 503B run in separate carts and checkouts</li>
              <li><Check size={16} aria-hidden="true" />503B ordering opens after you enroll with that facility</li>
              <li><Check size={16} aria-hidden="true" />Controlled substances for prescribers with a DEA registration</li>
            </ul>
            <More href="#faq">Read the questions</More>
          </article>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="azr-section" aria-labelledby="azr-steps-title">
      <div className="azr-container">
        <Heading id="azr-steps-title" title="How it works">From your practice to your patient’s door, in five steps and one list.</Heading>
        <ol className="azr-steps">
          {steps.map((item, index) => <li key={item.title}>
            <span className="azr-step-mark"><b aria-hidden="true">{index + 1}</b><item.icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>
            <h3><span className="azr-visually-hidden">Step {index + 1}: </span>{item.title}</h3>
            <p>{item.text}</p>
          </li>)}
        </ol>
      </div>
    </section>

    <section id="features" className="azr-section azr-tint" aria-labelledby="azr-features-title">
      <div className="azr-container">
        <Heading id="azr-features-title" title="More ways to skip the paperwork">What sits behind the search once your account is open. No paperwork, no faxes.</Heading>
        <ul className="azr-cards">
          {features.map(item => <li key={item.title}>
            <span className="azr-round-icon azr-round-icon-small"><item.icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <More href={item.href}>{item.link}</More>
          </li>)}
        </ul>
      </div>
    </section>

    <section id="roles" className="azr-section" aria-labelledby="azr-roles-title">
      <div className="azr-container">
        <Heading id="azr-roles-title" title="Who handles what">ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Heading>
        <ol className="azr-roles">
          {roles.map((role, index) => <li key={role.who} data-us={role.icon ? undefined : "true"}>
            <div className="azr-role-head">
              <span className="azr-round-icon">{role.icon ? <role.icon size={20} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" />}</span>
              <div><p>{role.tag}</p><h3>{role.who}</h3></div>
            </div>
            <p className="azr-role-line">{role.line}</p>
            <ul>{role.jobs.map(job => <li key={job}><Check size={16} aria-hidden="true" />{job}</li>)}</ul>
            {index < roles.length - 1 && <span className="azr-role-next" aria-hidden="true"><ArrowRight size={16} /></span>}
          </li>)}
        </ol>
        <p className="azr-roles-plain"><strong>In plain words:</strong> ScriptLinkRx is not a pharmacy and not a prescriber. It is the platform between them.</p>
      </div>
    </section>

    <section id="coverage" className="azr-section azr-tint" aria-labelledby="azr-coverage-title">
      <div className="azr-container">
        <Heading id="azr-coverage-title" title="Your patient’s state decides what you see">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Heading>
        <div className="azr-coverage"><LandingCoverage /></div>
        <p className="azr-fine azr-center">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="azr-section" aria-labelledby="azr-trust-title">
      <div className="azr-container azr-trust">
        <div className="azr-trust-copy">
          <h2 id="azr-trust-title">Licensed pharmacies on every order</h2>
          <p>Every order is filled by an independently licensed pharmacy or outsourcing facility. ScriptLinkRx is LegitScript certified.</p>
          <ul>
            <li><ShieldCheck size={20} aria-hidden="true" /><div><strong>Independently licensed</strong><p>Each partner is responsible for its own compliance and reviews every prescription.</p></div></li>
            <li><MapPin size={20} aria-hidden="true" /><div><strong>Filtered by state</strong><p>The catalog only shows products from pharmacies licensed to ship to the patient’s state.</p></div></li>
            <li><FolderLock size={20} aria-hidden="true" /><div><strong>Separate by design</strong><p>Patient prescriptions and office-use orders are kept in separate carts and records.</p></div></li>
          </ul>
        </div>
        <div className="azr-trust-side">
          <div className="azr-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p>ScriptLinkRx is LegitScript certified.</p></div>
          <dl className="azr-stats">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
        </div>
      </div>
    </section>

    <section id="specialties" className="azr-section azr-tint" aria-labelledby="azr-specialty-title">
      <div className="azr-container">
        <Heading id="azr-specialty-title" title="More to explore">Compounded medication ordering for a wide range of specialties, from one catalog.</Heading>
        <ul className="azr-specialties">
          {specialties.map(item => <li key={item.title}>
            <span className="azr-specialty-image"><img src={landingAsset(item.image)} alt="" loading="lazy" /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <More href={item.href} label={`Learn more about ${item.title}`}>Learn more</More>
          </li>)}
        </ul>
        <p className="azr-fine azr-center">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="start" className="azr-section" aria-labelledby="azr-start-title">
      <div className="azr-container">
        <Heading id="azr-start-title" title="Getting started">Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Heading>
        <ol className="azr-start">
          <li><b aria-hidden="true">1</b><h3>See it with your own workflow</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><More href="?view=request-demo">Book a demo</More></li>
          <li><b aria-hidden="true">2</b><h3>Add your business and prescriber details</h3><p>Register online and complete onboarding with your business and prescriber details.</p><More href="?view=register">Get started</More></li>
          <li><b aria-hidden="true">3</b><h3>Order once your account is activated</h3><p>Patient prescriptions and office-use orders, from the same login.</p><More href="?view=sales-catalog">View the catalog</More></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="azr-section azr-tint" aria-labelledby="azr-faq-title">
      <div className="azr-container">
        <Heading id="azr-faq-title" title="You may be wondering">More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</Heading>
        <div className="azr-faq-list">
          {faqs.map((item, index) => <div key={item.q} className="azr-faq-item" data-open={open === index}>
            <h3><button type="button" id={`azr-faq-q-${index}`} aria-expanded={open === index} aria-controls={`azr-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{item.q}</span><ChevronDown size={20} aria-hidden="true" /></button></h3>
            <div id={`azr-faq-${index}`} className="azr-faq-answer" role="region" aria-labelledby={`azr-faq-q-${index}`} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="azr-closing" aria-labelledby="azr-closing-title">
      <div className="azr-container">
        <h2 id="azr-closing-title">Your next compounding order, from one login.</h2>
        <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        <div className="azr-closing-actions">
          <a className="azr-button azr-button-white" href="?view=request-demo">Book a demo</a>
          <a className="azr-button azr-button-ghost" href="?view=register">Get started</a>
        </div>
        <div className="azr-closing-links">
          <a href="#hero"><Search size={16} aria-hidden="true" />Back to the search</a>
          <a href="?view=sales-catalog"><Link2 size={16} aria-hidden="true" />View the catalog</a>
        </div>
      </div>
    </section>

    <footer className="azr-footer">
      <div className="azr-container">
        <div className="azr-footer-top">
          <div className="azr-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
          {footerGroups.map(group => <div key={group.label} className="azr-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="azr-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="azr-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
