import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Building2, Check, CreditCard, FileText, FolderLock, KeyRound, Layers, MapPin, Menu, PenLine, Plus, Scale, ShieldCheck, Stethoscope, Tag, Truck, UserRound, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/archivo/wdth.css";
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
import "./LandingEmpower.css";

// Clinical-commercial layout: navy bands, a royal-blue action colour, a coral accent, bold condensed
// capitals and rounded, structured cards. The centrepiece is a "find your starting point" picker; the
// choice made there is carried down the page (hero diagram, 503A/503B table, provider resources and
// the closing call to action follow it). ScriptLinkRx is not a pharmacy, and the page says so in the
// notice bar, the hero, the roles section and the footer. Copy and figures follow RampLanding.tsx.
// Nothing in the diagrams is a real order.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding Pharmacy", image: precision }, { name: "Optimal Balance Pharmacy", image: optimal }, { name: "1st Choice Compounding Pharmacy", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Start here", href: "#start" },
  { label: "Why us", href: "#why" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "Resources", href: "#resources" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

type StartId = "a" | "b" | "both" | "compare";
type Resource = { id: string; kind: string; title: string; text: string; href: string; for: StartId[] };

// Provider guides that the other versions already link to. "for" marks the starting points a guide is suggested for.
const resources: Resource[] = [
  { id: "guide-a", kind: "Ordering guide", title: "503A pharmacy ordering", text: "Patient-specific prescriptions through licensed 503A pharmacies.", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering`, for: ["a", "both"] },
  { id: "guide-b", kind: "Ordering guide", title: "503B office-use ordering", text: "Office-use stock from FDA-registered 503B outsourcing facilities.", href: `${SITE}/solutions/503b-office-use-ordering`, for: ["b", "both"] },
  { id: "compounded", kind: "Explainer", title: "What are compounded medications?", text: "The basics, written for licensed healthcare providers.", href: `${SITE}/blog/what-are-compounded-medications`, for: ["a", "compare"] },
  { id: "a-vs-b", kind: "Explainer", title: "503A vs 503B compounding", text: "How the two kinds of compounder differ.", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies`, for: ["b", "both", "compare"] },
  { id: "med-spa", kind: "By practice", title: "For med spas", text: "Compounded medication ordering for med spas.", href: `${SITE}/solutions/med-spa-compounding-pharmacy`, for: ["compare"] },
  { id: "telehealth", kind: "By practice", title: "For telehealth companies", text: "Compounded medication ordering for telehealth.", href: `${SITE}/solutions/telehealth-compounding-pharmacy`, for: ["compare"] },
  { id: "glp1", kind: "Explainer", title: "What is GLP-1?", text: "A provider-facing explainer from the guides for clinics.", href: `${SITE}/blog/what-is-glp-1`, for: [] },
  { id: "peptides", kind: "Explainer", title: "What are peptides?", text: "A provider-facing explainer from the guides for clinics.", href: `${SITE}/blog/what-are-peptides`, for: [] },
];

type Start = {
  id: StartId; code: string; label: string; blurb: string; icon: LucideIcon; title: string; summary: string;
  steps: { title: string; text: string; href?: string; link?: string }[];
  facts: [string, string][];
  next: string;
  cta: { label: string; href: string };
  alt: { label: string; href: string };
};

const starts: Start[] = [
  {
    id: "a", code: "503A", label: "I order for individual patients", blurb: "Prescriptions for one named patient.", icon: UserRound,
    title: "Patient-specific ordering",
    summary: "Prescriptions compounded by a state-licensed 503A pharmacy for one named patient.",
    steps: [
      { title: "Select the patient", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state." },
      { title: "Build the order", text: "Prescriber, patient and product, in the portal. Each pharmacy’s price is shown before the order is placed." },
      { title: "Sign and send", text: "A licensed prescriber signs the prescription and the order is sent in under a minute. No paperwork, no faxes." },
      { title: "The pharmacy takes it from there", text: "The partner pharmacy reviews, compounds and dispenses it, and ships to the clinic or straight to the patient, with live tracking on your dashboard." },
    ],
    facts: [["For", "One named patient"], ["Filled by", "State-licensed pharmacy"], ["Ships to", "Clinic or patient"]],
    next: "Register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated.",
    cta: { label: "Get started", href: "?view=register" }, alt: { label: "Book a demo", href: "?view=request-demo" },
  },
  {
    id: "b", code: "503B", label: "I stock my practice", blurb: "Office-use stock for in-office care.", icon: Building2,
    title: "Office-use ordering",
    summary: "Office-use medications compounded in batches by an FDA-registered 503B outsourcing facility and shipped to your practice.",
    steps: [
      { title: "Enroll with the facility", text: "503B ordering opens after your clinic enrolls with that outsourcing facility." },
      { title: "Fill the office cart", text: "Office-use products sit in their own cart and checkout, apart from patient prescriptions." },
      { title: "The facility compounds and ships", text: "The outsourcing facility compounds in batches and ships to the practice for in-office administration." },
      { title: "Records stay apart", text: "503A and 503B records are kept apart, and receipts are kept with the order." },
    ],
    facts: [["For", "In-office care"], ["Filled by", "FDA-registered facility"], ["Ships to", "Your practice"]],
    next: "Open an account, then enroll with the outsourcing facility you want to order from. 503B ordering opens after that enrollment.",
    cta: { label: "Get started", href: "?view=register" }, alt: { label: "Book a demo", href: "?view=request-demo" },
  },
  {
    id: "both", code: "503A + 503B", label: "I do both", blurb: "Patient prescriptions and office stock.", icon: Layers,
    title: "Both, from one account",
    summary: "Patient prescriptions and office-use stock in one account, with separate carts, checkouts and records.",
    steps: [
      { title: "Open one account", text: "Register online or request a demo, then complete onboarding with your business and prescriber details." },
      { title: "Use two carts", text: "Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities, after you enroll with that facility." },
      { title: "Track it all in one list", text: "Orders move through pharmacy review, compounding and shipment in one list." },
      { title: "Keep the records straight", text: "Records are retained per patient and per business for audit and board inquiries, next to the order they belong to." },
    ],
    facts: [["Account", "One"], ["Carts", "Separate 503A and 503B"], ["Records", "Kept apart"]],
    next: "One account runs both, in separate carts and records. Register online, or request a demo for a walkthrough of the ordering workflow.",
    cta: { label: "Get started", href: "?view=register" }, alt: { label: "Book a demo", href: "?view=request-demo" },
  },
  {
    id: "compare", code: "Evaluating", label: "I’m comparing options", blurb: "Catalog, coverage and roles first.", icon: Scale,
    title: "Look before you commit",
    summary: "See the catalog, the coverage and the difference between 503A and 503B before you open an account.",
    steps: [
      { title: "Browse the catalog", text: "5,000+ product SKUs from 17 partner pharmacies, in one catalog.", href: "?view=sales-catalog", link: "View catalog" },
      { title: "Check your states", text: "Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.", href: "#coverage", link: "Open the map" },
      { title: "Read who does what", text: "ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job.", href: "#roles", link: "See the roles" },
      { title: "Book a walkthrough", text: "Request a demo and see the ordering workflow for your practice.", href: "?view=request-demo", link: "Request a demo" },
    ],
    facts: [["Pharmacies", "17 partners"], ["Catalog", "5,000+ SKUs"], ["Coverage", "50 states and DC"]],
    next: "Browse the catalog, check your states on the map, then request a demo when you are ready for a walkthrough.",
    cta: { label: "Request a demo", href: "?view=request-demo" }, alt: { label: "View catalog", href: "?view=sales-catalog" },
  },
];

const pillars: { label: string; lead: string; items: { icon: LucideIcon; title: string; text: string }[] }[] = [
  { label: "Access", lead: "The whole network behind one account.", items: [
    { icon: KeyRound, title: "One login for the whole network", text: "17 pharmacies, 1 login, 1 workflow. Every partner pharmacy sits behind the same account and the same catalog." },
    { icon: MapPin, title: "A catalog that knows the state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state." },
  ] },
  { label: "Workflow", lead: "From the first search to the patient’s door.", items: [
    { icon: PenLine, title: "E-prescribing, no faxes", text: "Build the order with prescriber, patient and product, then send it in under a minute. No paperwork." },
    { icon: CreditCard, title: "Clinic-pay or patient-pay", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link." },
    { icon: Truck, title: "Tracking from review to delivery", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking on your dashboard." },
  ] },
  { label: "Clarity", lead: "The price and the paper trail, in view.", items: [
    { icon: Tag, title: "Prices before you order", text: "Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view." },
    { icon: FolderLock, title: "Records that keep themselves", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained for audit and board inquiries." },
  ] },
];

const compareRows: [string, string, string][] = [
  ["Order type", "Patient-specific prescriptions", "Office-use medications"],
  ["Compounded", "For one named patient", "In batches, for in-office administration"],
  ["Filled by", "State-licensed 503A pharmacy", "FDA-registered 503B outsourcing facility"],
  ["Ships to", "The clinic or the patient", "Your practice"],
  ["Before you order", "A licensed prescriber signs for an identified patient", "Your clinic enrolls with that facility"],
  ["In your account", "Patient cart and checkout", "Office cart and checkout"],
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
  { label: "Platform", links: [{ label: "Find your starting point", href: "#start" }, { label: "Why ScriptLinkRx", href: "#why" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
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

function Brand({ light = false }: { light?: boolean }) {
  return <a className="emp-brand" data-light={light} href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="28" height="22" alt="" /><span>ScriptLinkRx</span></a>;
}

function Kicker({ children }: { children: string }) {
  return <p className="emp-kicker"><i aria-hidden="true" />{children}</p>;
}

// Hero diagram: one account, two lanes. Until a starting point is picked the lit lane alternates; after
// that it follows the pick. With reduced motion nothing moves and both lanes stay lit.
function RouteBoard({ reduced, follow }: { reduced: boolean; follow: StartId | null }) {
  const [ref, active] = useOnScreen<HTMLElement>();
  const [lane, setLane] = useState(0);
  const mode = follow === "a" || follow === "b" || follow === "both" ? follow : "auto";
  useEffect(() => {
    if (reduced || !active || mode !== "auto") return;
    const timer = window.setInterval(() => setLane(current => 1 - current), 3800);
    return () => window.clearInterval(timer);
  }, [reduced, active, mode]);
  const lanes = [
    { code: "503A", cart: "Patient cart", icon: UserRound, by: "State-licensed 503A pharmacy", does: "Reviews, compounds, dispenses", to: "Clinic or patient" },
    { code: "503B", cart: "Office cart", icon: Building2, by: "FDA-registered 503B facility", does: "Compounds in batches", to: "Your practice" },
  ];
  const lit = (index: number) => mode === "auto" ? reduced || lane === index : mode === "both" || mode === (index === 0 ? "a" : "b");
  return <figure ref={ref} className="emp-board" data-run={!reduced && active} aria-label="Diagram: your practice orders through one ScriptLinkRx account; patient-specific orders go to a state-licensed 503A pharmacy and office-use orders go to an FDA-registered 503B facility">
    <div className="emp-board-head"><span>Order routing</span><span>{mode === "auto" ? "Diagram, not a live order" : "Following your starting point"}</span></div>
    <div className="emp-node"><Stethoscope size={18} aria-hidden="true" /><div><strong>Your practice</strong><small>A licensed prescriber signs every prescription</small></div></div>
    <i className="emp-wire" aria-hidden="true" />
    <div className="emp-node emp-node-hub">
      <img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" />
      <div><strong>ScriptLinkRx</strong><small>One account · one catalog · one order list</small></div>
      <em>Not a pharmacy</em>
    </div>
    <div className="emp-fork" aria-hidden="true"><i /><i /></div>
    <div className="emp-lanes">
      {lanes.map((item, index) => <div key={item.code} className="emp-lane" data-on={lit(index)}>
        <p className="emp-lane-code"><item.icon size={15} aria-hidden="true" />{item.code}<span>{item.cart}</span></p>
        <i className="emp-wire" aria-hidden="true" />
        <div className="emp-lane-box"><small>Filled by</small><strong>{item.by}</strong><span>{item.does}</span></div>
        <i className="emp-wire" aria-hidden="true" />
        <p className="emp-lane-end"><Truck size={15} aria-hidden="true" /><span><small>Ships to</small>{item.to}</span></p>
      </div>)}
    </div>
  </figure>;
}

export function EmpowerLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [startId, setStartId] = useState<StartId>("a");
  const [picked, setPicked] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const start = starts.find(item => item.id === startId) ?? starts[0];
  const suggested = resources.filter(item => item.for.includes(startId));

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1201px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  const choose = (id: StartId) => { setStartId(id); setPicked(true); };

  const onTabKey = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = starts.length - 1;
    let next = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next < 0) return;
    event.preventDefault();
    choose(starts[next].id);
    tabs.current[next]?.focus();
  };

  return <>
    <p className="emp-notice"><ShieldCheck size={15} aria-hidden="true" /><span><strong>ScriptLinkRx is not a pharmacy.</strong> Orders are filled by independently licensed pharmacies and outsourcing facilities.</span><a href="#roles">Who does what</a></p>

    <header className="emp-header">
      <div className="emp-container emp-header-row">
        <Brand />
        <nav className="emp-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="emp-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="emp-login" href="?view=login">Log in</a>
          <a className="emp-button emp-button-blue emp-button-small emp-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="emp-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="emp-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>
        </div>
      </div>
      {menuOpen && <nav id="emp-mobile-nav" className="emp-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="emp-button emp-button-blue" href="?view=request-demo">Book a demo</a>
        <a className="emp-button emp-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="emp-hero" aria-labelledby="emp-hero-title">
      <div className="emp-grid-bg" aria-hidden="true" />
      <div className="emp-container emp-hero-row">
        <div className="emp-hero-copy">
          <p className="emp-hero-eyebrow">503A pharmacy ordering <i aria-hidden="true" /> 503B office-use ordering</p>
          <h1 id="emp-hero-title">503A for your patients. 503B for your practice. <span>One account.</span></h1>
          <p className="emp-lede">Order from licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities in all 50 states. Built for clinics, med spas and telehealth practices.</p>
          <div className="emp-actions">
            <a className="emp-button emp-button-coral" href="#start">Find your starting point <ArrowRight size={17} aria-hidden="true" /></a>
            <a className="emp-button emp-button-ghost" href="?view=request-demo">Book a demo</a>
          </div>
          <div className="emp-hero-proof">
            <p className="emp-hero-badge"><img src={landingAsset("legit_script_certified.png")} width="46" height="50" alt="" /><span>LegitScript<br />certified</span></p>
            <p className="emp-hero-not"><ShieldCheck size={18} aria-hidden="true" /><span><strong>Not a pharmacy.</strong> ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. It is the ordering platform between your practice and the pharmacy.</span></p>
          </div>
        </div>
        <RouteBoard reduced={reduced} follow={picked ? startId : null} />
      </div>
      <div className="emp-container"><p className="emp-triad"><span>Patient-specific.</span> <span>Office-use.</span> <span>One account.</span></p></div>
    </section>

    <section className="emp-facts" aria-label="The network today">
      <dl className="emp-container">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
    </section>

    <section id="start" className="emp-section emp-start" aria-labelledby="emp-start-title">
      <div className="emp-container">
        <div className="emp-heading">
          <div><Kicker>Start here</Kicker><h2 id="emp-start-title">Find your starting point</h2></div>
          <p>Tell us how your practice orders. The next steps change to match, and the rest of the page follows your choice.</p>
        </div>
        <div className="emp-start-cards" role="tablist" aria-label="How does your practice order?">
          {starts.map((item, index) => <button key={item.id} ref={element => { tabs.current[index] = element; }} type="button" role="tab" id={`emp-tab-${item.id}`} aria-selected={item.id === startId} aria-controls="emp-start-panel" tabIndex={item.id === startId ? 0 : -1} onClick={() => choose(item.id)} onKeyDown={event => onTabKey(event, index)}>
            <span className="emp-start-icon" aria-hidden="true"><item.icon size={22} /></span>
            <span className="emp-start-code">{item.code}</span>
            <strong>{item.label}</strong>
            <span className="emp-start-blurb">{item.blurb}</span>
            <span className="emp-start-go" aria-hidden="true">{item.id === startId ? <><span>Your next steps</span><Check size={15} /></> : <><span>See next steps</span><ArrowRight size={15} /></>}</span>
          </button>)}
        </div>
        <div id="emp-start-panel" className="emp-panel" role="tabpanel" aria-labelledby={`emp-tab-${start.id}`} tabIndex={0}>
          <div className="emp-panel-main" key={start.id}>
            <p className="emp-panel-code">{start.code} · Your next steps</p>
            <h3>{start.title}</h3>
            <p className="emp-panel-summary">{start.summary}</p>
            <ol className="emp-steps">
              {start.steps.map((item, index) => <li key={item.title}>
                <span className="emp-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div><strong>{item.title}</strong><p>{item.text}</p>{item.href && <a href={item.href}>{item.link} <ArrowRight size={14} aria-hidden="true" /></a>}</div>
              </li>)}
            </ol>
          </div>
          <aside className="emp-panel-side" aria-label={`${start.title}: at a glance`}>
            <p className="emp-panel-code">At a glance</p>
            <dl>{start.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <p className="emp-panel-code">Read first</p>
            <ul>{suggested.slice(0, 2).map(link => <li key={link.id}><a href={link.href}><FileText size={16} aria-hidden="true" /><span>{link.title}</span><ArrowUpRight size={15} aria-hidden="true" /></a></li>)}</ul>
            <a className="emp-button emp-button-coral" href={start.cta.href}>{start.cta.label} <ArrowRight size={17} aria-hidden="true" /></a>
            <p className="emp-panel-fine">Ordering opens once your account is activated. Prescribing decisions rest with the treating provider.</p>
          </aside>
        </div>
      </div>
    </section>

    <section id="why" className="emp-section" aria-labelledby="emp-why-title">
      <div className="emp-container">
        <div className="emp-heading">
          <div><Kicker>Why ScriptLinkRx?</Kicker><h2 id="emp-why-title">One platform between your practice and the pharmacy</h2></div>
          <p>Patient prescriptions and office-use stock, from the first search to the patient’s door, in one account.</p>
        </div>
        <div className="emp-pillars">
          {pillars.map((pillar, index) => <article key={pillar.label} aria-labelledby={`emp-pillar-${index}`}>
            <p className="emp-pillar-top"><b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b><span>{pillar.lead}</span></p>
            <h3 id={`emp-pillar-${index}`}>{pillar.label}</h3>
            <ul>{pillar.items.map(item => <li key={item.title}><span className="emp-pillar-icon" aria-hidden="true"><item.icon size={19} /></span><div><strong>{item.title}</strong><p>{item.text}</p></div></li>)}</ul>
          </article>)}
        </div>
        <div className="emp-why-cta"><p><strong>See it for your practice.</strong> A walkthrough of the ordering workflow, start to finish.</p><a className="emp-button emp-button-blue" href="?view=request-demo">Book a demo <ArrowRight size={17} aria-hidden="true" /></a></div>
      </div>
    </section>

    <section id="roles" className="emp-section emp-roles" aria-labelledby="emp-roles-title">
      <div className="emp-grid-bg" aria-hidden="true" />
      <div className="emp-container">
        <div className="emp-heading emp-heading-light">
          <div><Kicker>Who does what</Kicker><h2 id="emp-roles-title">Not a pharmacy. Not a prescriber. The platform between them.</h2></div>
          <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
        </div>
        <div className="emp-role-grid">
          <article><span className="emp-role-icon"><Stethoscope size={20} aria-hidden="true" /></span><p className="emp-role-tag">Decides and prescribes</p><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li><Check size={15} aria-hidden="true" />Selects patient and product</li><li><Check size={15} aria-hidden="true" />Prescribes and signs</li><li><Check size={15} aria-hidden="true" />Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="emp-role-us"><span className="emp-role-icon"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /></span><p className="emp-role-tag">Connects and tracks</p><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li><Check size={15} aria-hidden="true" />Filters the catalog by patient state</li><li><Check size={15} aria-hidden="true" />Routes the order to the pharmacy</li><li><Check size={15} aria-hidden="true" />Shows status, tracking and refills</li></ul></article>
          <article><span className="emp-role-icon"><ShieldCheck size={20} aria-hidden="true" /></span><p className="emp-role-tag">Compounds and dispenses</p><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li><Check size={15} aria-hidden="true" />Review every prescription</li><li><Check size={15} aria-hidden="true" />Compound and dispense</li><li><Check size={15} aria-hidden="true" />Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="sourcing" className="emp-section" aria-labelledby="emp-sourcing-title">
      <div className="emp-container">
        <div className="emp-heading">
          <div><Kicker>503A & 503B</Kicker><h2 id="emp-sourcing-title">Two kinds of order. Kept separate.</h2></div>
          <p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</p>
        </div>
        <p className="emp-follow"><span>Your starting point</span>{start.label} <a href="#start">Change</a></p>
        <div className="emp-table-wrap">
          <table className="emp-table" data-focus={startId}>
            <caption className="emp-sr">503A and 503B ordering compared</caption>
            <thead><tr><th scope="col"><span className="emp-sr">Attribute</span></th><th scope="col" data-col="a"><UserRound size={18} aria-hidden="true" />503A<small>Patient-specific</small></th><th scope="col" data-col="b"><Building2 size={18} aria-hidden="true" />503B<small>Office-use</small></th></tr></thead>
            <tbody>{compareRows.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td data-col="a">{a}</td><td data-col="b">{b}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="emp-table-foot">
          <p>Controlled substances can be ordered for prescribers with a DEA registration. Each independently licensed pharmacy reviews every prescription before dispensing.</p>
          <div><a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a><a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </div>
      </div>
    </section>

    <section id="specialties" className="emp-section emp-tint" aria-labelledby="emp-specialty-title">
      <div className="emp-container">
        <div className="emp-heading">
          <div><Kicker>Browse the catalog</Kicker><h2 id="emp-specialty-title">Five specialties. One catalog.</h2></div>
          <p>Compounded medication ordering for a wide range of specialties. <a href="?view=sales-catalog">View the catalog</a></p>
        </div>
        <ul className="emp-specialties">
          {specialties.map(item => <li key={item.title}><a href={item.href}>
            <span className="emp-specialty-image"><img src={landingAsset(item.image)} alt="" loading="lazy" /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span className="emp-specialty-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
          </a></li>)}
        </ul>
        <p className="emp-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="coverage" className="emp-section" aria-labelledby="emp-coverage-title">
      <div className="emp-container">
        <div className="emp-heading">
          <div><Kicker>Coverage</Kicker><h2 id="emp-coverage-title">Your patient’s state decides what you see</h2></div>
          <p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p>
        </div>
        <div className="emp-coverage"><LandingCoverage /></div>
        <p className="emp-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
        <div className="emp-network">
          <p>Every order is filled by an independently licensed pharmacy or outsourcing facility.</p>
          <ul aria-label="Selected partner pharmacies">{logos.map(item => <li key={item.name}><img src={item.image} alt={item.name} loading="lazy" /></li>)}</ul>
          <p className="emp-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
        </div>
      </div>
    </section>

    <section id="resources" className="emp-section emp-resources" aria-labelledby="emp-resources-title">
      <div className="emp-container emp-resources-row">
        <div className="emp-resources-intro">
          <Kicker>For providers</Kicker>
          <h2 id="emp-resources-title">Ordering resources for providers</h2>
          <p>Guides written for licensed healthcare providers. They are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law.</p>
          <p className="emp-res-for"><span>Suggested for</span><strong>{start.label}</strong><a href="#start">Change</a></p>
          <a className="emp-button emp-button-ghost" href={`${SITE}/blog`}>All guides for clinics <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <ul className="emp-resource-list">
          {resources.map(item => {
            const pick = item.for.includes(startId);
            return <li key={item.id} data-pick={pick}><a href={item.href}>
              <span className="emp-resource-kind"><BookOpen size={14} aria-hidden="true" />{item.kind}</span>
              <span className="emp-resource-body"><strong>{item.title}</strong><span>{item.text}</span></span>
              {pick && <span className="emp-resource-pick"><Check size={13} aria-hidden="true" />Suggested</span>}
              <span className="emp-resource-go" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </a></li>;
          })}
        </ul>
      </div>
    </section>

    <section id="trust" className="emp-section" aria-labelledby="emp-trust-title">
      <div className="emp-container emp-trust">
        <div className="emp-trust-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p>ScriptLinkRx is LegitScript certified.</p></div>
        <div className="emp-trust-copy">
          <Kicker>Trust and compliance</Kicker>
          <h2 id="emp-trust-title">Clear lines of responsibility</h2>
          <ul>
            <li><Check size={17} aria-hidden="true" /><span>Every prescription is signed by a licensed prescriber for an identified patient.</span></li>
            <li><Check size={17} aria-hidden="true" /><span>Orders are dispensed by independently licensed pharmacies and outsourcing facilities, each responsible for its own compliance.</span></li>
            <li><Check size={17} aria-hidden="true" /><span>The catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state.</span></li>
            <li><Check size={17} aria-hidden="true" /><span>Records are retained per patient and per business for audit and board inquiries.</span></li>
          </ul>
        </div>
      </div>
    </section>

    <section id="get-started" className="emp-section emp-tint" aria-labelledby="emp-begin-title">
      <div className="emp-container">
        <div className="emp-heading">
          <div><Kicker>Getting started</Kicker><h2 id="emp-begin-title">Three steps to your first order</h2></div>
          <p>Request a demo for a walkthrough, or register online.</p>
        </div>
        <ol className="emp-begin">
          <li><b aria-hidden="true">01</b><h3>Request a demo or register</h3><p>Book a walkthrough, or register online in your own time.</p><a href="?view=request-demo">Request a demo <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><b aria-hidden="true">02</b><h3>Complete onboarding</h3><p>Add your business and prescriber details.</p><a href="?view=register">Register <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><b aria-hidden="true">03</b><h3>Start ordering</h3><p>Ordering opens once the account is activated.</p><a href="?view=sales-catalog">View catalog <ArrowRight size={14} aria-hidden="true" /></a></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="emp-section" aria-labelledby="emp-faq-title">
      <div className="emp-container emp-faq">
        <div className="emp-faq-intro"><Kicker>FAQ</Kicker><h2 id="emp-faq-title">Fair questions. Straight answers.</h2><p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p></div>
        <div className="emp-faq-list">{faqs.map(item => <details key={item.q}><summary>{item.q}<Plus size={18} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div>
      </div>
    </section>

    <section id="cta" className="emp-closing" aria-labelledby="emp-closing-title">
      <div className="emp-grid-bg" aria-hidden="true" />
      <div className="emp-container">
        <p className="emp-closing-start"><start.icon size={16} aria-hidden="true" /><span>Your starting point: <strong>{start.label}</strong></span><a href="#start">Change</a></p>
        <h2 id="emp-closing-title">17 pharmacies. <span>One login.</span></h2>
        <p className="emp-closing-next">{start.next}</p>
        <div className="emp-actions">
          <a className="emp-button emp-button-coral" href={start.cta.href}>{start.cta.label} <ArrowRight size={17} aria-hidden="true" /></a>
          <a className="emp-button emp-button-ghost" href={start.alt.href}>{start.alt.label}</a>
        </div>
      </div>
    </section>

    <footer className="emp-footer">
      <div className="emp-container">
        <div className="emp-footer-top">
          <div className="emp-footer-brand"><Brand light /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="emp-footer-legal"><strong>ScriptLinkRx is not a pharmacy and not a prescriber.</strong> It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="emp-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
