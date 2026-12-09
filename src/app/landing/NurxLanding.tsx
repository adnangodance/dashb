import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Check, ClipboardList, CreditCard, FileCheck2, FolderLock, KeyRound, MapPin, Menu, Minus, Package, PenLine, Pill, Plus, RefreshCw, ShieldCheck, Stethoscope, Tag, Truck, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/geist-mono";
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
import "./LandingNurx.css";

// Laid out after nurx.com as read on 8 December 2026: white page, pure black ink, warm peach panels
// (#FBE3C0, #FDECD3, cream #FEF7EC), an amber accent (#FFAD1E), semibold grotesk headlines, bold
// uppercase mono eyebrows over a black hairline, 20px card radius, black 8px buttons that invert on
// hover, a lined-paper texture, a three-step "how it works", a tabbed specialty module with a progress
// fill, a team block, a checklist panel and a black-ringed FAQ. Here the audience is the practice, the
// three steps are drawn as small scenes, and the team block becomes the roles on every order (drawn,
// not photographed, and unnamed). Copy and figures follow the other versions. Patients and orders in
// the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";
const LOGO = landingAsset("new_logo.svg");

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Specialties", href: "#specialties" },
  { label: "Who’s involved", href: "#people" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts: { icon: LucideIcon; value: string; label: string }[] = [
  { icon: Building2, value: "17", label: "partner pharmacies" },
  { icon: Pill, value: "5,000+", label: "product SKUs" },
  { icon: Stethoscope, value: "1,250+", label: "clinics" },
  { icon: MapPin, value: "50", label: "states and DC" },
];

const specialties = [
  { eyebrow: "Hormone therapy", title: "Order hormone therapy", text: "Injectable, topical and oral preparations ordered by hormone therapy practices.", image: "hormone_therapy.png", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { eyebrow: "Weight management", title: "Run supervised weight programs", text: "Patient-specific prescriptions for medically supervised programs.", image: "weight_management.png", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { eyebrow: "Sexual health", title: "Support sexual health", text: "Patient-specific preparations ordered by sexual health practices.", image: "sexual_health.png", href: `${SITE}/blog#sexual-wellness` },
  { eyebrow: "Hair & skin", title: "Care for hair and skin", text: "Topical and oral formulations ordered by dermatology and aesthetic practices.", image: "hair_skin.png", href: `${SITE}/blog#skin-aesthetics` },
  { eyebrow: "General health & wellness", title: "Build wellness protocols", text: "Topical, oral and injectable preparations ordered by wellness practices.", image: "general_health.png", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

const solutions = [
  { label: "Med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
  { label: "Telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  { label: "503A ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
  { label: "503B office use", href: `${SITE}/solutions/503b-office-use-ordering` },
];

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ClipboardList, title: "Choose the patient and product", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to their state, with each pharmacy’s price in view." },
  { icon: PenLine, title: "Sign and send", text: "Prescriber, patient, product. Build the order in the portal and send it in under a minute. No paperwork, no faxes." },
  { icon: Truck, title: "Get it delivered", text: "A partner pharmacy licensed in the patient’s state reviews, compounds and ships it to your clinic or the patient, with live tracking on your dashboard." },
];
const STEP_MS = 5200;

const heroStages = [
  { label: "Catalog filtered", note: "Pharmacies licensed in Texas" },
  { label: "Signed and sent", note: "Under a minute, no fax" },
  { label: "Pharmacy review", note: "By the licensed pharmacy" },
  { label: "Shipped", note: "Live tracking on your dashboard" },
  { label: "Delivered", note: "Refill reminder scheduled" },
];
const HERO_MS = [2200, 2200, 2400, 2600, 3800];
const LAST = heroStages.length - 1;

type RowState = "on" | "off" | "pick" | "todo";
const features: { tab: string; icon: LucideIcon; title: string; text: string; link: { label: string; href: string }; head: string; rows: [string, string, RowState][] }[] = [
  { tab: "State licensure", icon: MapPin, title: "A catalog that already knows the state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state.", link: { label: "See coverage", href: "#coverage" }, head: "Patient ships to Texas", rows: [["Pharmacy A", "Licensed in Texas", "on"], ["Pharmacy B", "Licensed in Texas", "on"], ["Pharmacy C", "Not licensed in Texas", "off"]] },
  { tab: "Pricing", icon: Tag, title: "Prices before you order", text: "Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view.", link: { label: "View the catalog", href: "?view=sales-catalog" }, head: "Same product · three pharmacies", rows: [["Pharmacy A", "Price shown before you order", "todo"], ["Pharmacy B", "Price shown before you order", "pick"], ["Pharmacy C", "Price shown before you order", "todo"]] },
  { tab: "Payments", icon: CreditCard, title: "Clinic-pay or a secure patient link", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link. Receipts stay with the order.", link: { label: "Book a demo", href: "?view=request-demo" }, head: "Checkout", rows: [["Clinic pays", "You bill the patient", "pick"], ["Patient pays", "Secure payment link", "todo"]] },
  { tab: "Tracking & refills", icon: Truck, title: "One list from review to delivery", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard. Refills are managed from the same patient record.", link: { label: "How it works", href: "#how-it-works" }, head: "Order · Example Patient", rows: [["Pharmacy review", "Reviewed by the pharmacy", "on"], ["Compounding", "Prepared to the prescription", "on"], ["Shipped", "Live tracking on your dashboard", "pick"], ["Delivered", "Confirmation sent automatically", "todo"]] },
  { tab: "Records", icon: FolderLock, title: "Records kept per patient and per business", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained for audit and board inquiries.", link: { label: "Read the FAQ", href: "#faq" }, head: "Order record · Example Patient", rows: [["Directions", "", "on"], ["Reason to compound", "", "on"], ["Clinical notes", "", "on"], ["Prescription records", "", "on"], ["Receipts and order history", "", "on"]] },
  { tab: "Controlled substances", icon: ShieldCheck, title: "For prescribers with a DEA registration", text: "The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software. The order page names the pharmacy to send it to.", link: { label: "Read the FAQ", href: "#faq" }, head: "Controlled-substance order", rows: [["Order placed in the catalog", "By the clinic", "on"], ["Pharmacy named on the order page", "Where to send the prescription", "on"], ["Prescription sent by the prescriber", "From their own e-prescribing software", "pick"]] },
];
const FEATURE_MS = 6500;

const people = [
  { where: "At your practice", title: "The prescriber", text: "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.", duties: ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"] },
  { where: "In between", title: "ScriptLinkRx", text: "Connects the two: one catalog, one order workflow and one place to track, pay and keep records. Not a pharmacy, and not a prescriber.", duties: ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"] },
  { where: "At the partner pharmacy", title: "The licensed pharmacist", text: "Works at an independently licensed 503A pharmacy or FDA-registered 503B facility, each responsible for its own compliance.", duties: ["Reviews every prescription", "Compounds and dispenses", "Ships to the clinic or the patient"] },
];

const trustPoints = [
  "Every prescription is signed by a licensed prescriber for an identified patient",
  "Every order is filled by an independently licensed pharmacy or outsourcing facility",
  "The catalog only shows pharmacies licensed to ship to the patient’s state",
  "503A and 503B orders are kept in separate carts and records",
];

const start = [
  { title: "Book a demo", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", link: { label: "Book a demo", href: "?view=request-demo" } },
  { title: "Register your practice", text: "Register online and complete onboarding with your business and prescriber details.", link: { label: "Get started", href: "?view=register" } },
  { title: "Start ordering", text: "Ordering opens once the account is activated: patient prescriptions and office-use orders from the same login.", link: { label: "View the catalog", href: "?view=sales-catalog" } },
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
  { label: "Platform", links: [{ label: "How it works", href: "#how-it-works" }, { label: "Features", href: "#platform" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who’s involved", href: "#people" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

/* ---------- Hooks ---------- */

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
function useOnScreen<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [threshold]);
  return [ref, active] as const;
}

const delay = (value: string) => ({ "--d": value }) as CSSProperties;

/* ---------- Small parts ---------- */

function Brand({ light = false }: { light?: boolean }) {
  return <a className="nrx-brand" data-light={light || undefined} href="#hero" aria-label="ScriptLinkRx home"><img src={LOGO} width="28" height="22" alt="" /><span>ScriptLinkRx</span></a>;
}

function SectionHead({ id, eyebrow, title, text, children }: { id: string; eyebrow: string; title: ReactNode; text?: ReactNode; children?: ReactNode }) {
  return <div className="nrx-head">
    <div><p className="nrx-eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2></div>
    {(text || children) && <div className="nrx-head-side">{text && <p>{text}</p>}{children}</div>}
  </div>;
}

/* ---------- Hero scene: one order from the practice to the pharmacy and back to the door ---------- */

function ClinicArt() {
  return <svg viewBox="0 0 240 200" aria-hidden="true">
    <path d="M36 200V80h168v120" fill="#fff" stroke="#000" strokeWidth="2" />
    <circle cx="120" cy="32" r="22" fill="#fff" stroke="#000" strokeWidth="2" />
    <path d="M120 21v22M109 32h22" stroke="#f0861a" strokeWidth="6" strokeLinecap="round" />
    <path d="M120 54v10" stroke="#000" strokeWidth="2" />
    <path d="M26 64h188v18H26z" fill="#ffad1e" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
    <path d="M26 82q11.75 14 23.5 0t23.5 0t23.5 0t23.5 0t23.5 0t23.5 0t23.5 0t23.5 0" fill="#ffad1e" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
    <rect className="nrx-window" x="52" y="114" width="42" height="38" rx="4" stroke="#000" strokeWidth="2" />
    <rect className="nrx-window" x="146" y="114" width="42" height="38" rx="4" stroke="#000" strokeWidth="2" />
    <path d="M73 114v38M52 133h42M167 114v38M146 133h42" stroke="#000" strokeWidth="1.4" />
    <rect x="104" y="128" width="32" height="72" rx="3" fill="#fbe3c0" stroke="#000" strokeWidth="2" />
    <circle cx="129" cy="166" r="2.2" fill="#000" />
    <path d="M206 200v-14h22v14" fill="#f0861a" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
    <path d="M217 186c-2-12 4-22 14-24M217 186c0-10-8-18-18-18" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
  </svg>;
}

function PharmacyArt() {
  return <svg viewBox="0 0 240 200" aria-hidden="true">
    <path d="M30 200V70h180v130" fill="#fff" stroke="#000" strokeWidth="2" />
    <rect x="22" y="56" width="196" height="16" rx="3" fill="#000" />
    <rect x="70" y="14" width="100" height="36" rx="18" fill="#fbe3c0" stroke="#000" strokeWidth="2" />
    <path d="M102 28h36c0 10-8 15-18 15s-18-5-18-15z" fill="#ffad1e" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
    <path d="M126 28l12-10" stroke="#000" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M120 50v6" stroke="#000" strokeWidth="2" />
    <rect className="nrx-window" x="46" y="92" width="98" height="66" rx="4" stroke="#000" strokeWidth="2" />
    <path d="M46 125h98" stroke="#000" strokeWidth="2" />
    {[56, 74, 92, 110, 126].map(x => <g key={x}><rect x={x} y="106" width="10" height="17" rx="2" fill="#fff" stroke="#000" strokeWidth="1.5" /><rect x={x} y="102" width="10" height="5" rx="1.5" fill="#f0861a" /><rect x={x} y="139" width="10" height="17" rx="2" fill="#fff" stroke="#000" strokeWidth="1.5" /><rect x={x} y="135" width="10" height="5" rx="1.5" fill="#000" /></g>)}
    <rect x="160" y="120" width="36" height="80" rx="3" fill="#fbe3c0" stroke="#000" strokeWidth="2" />
    <circle cx="188" cy="162" r="2.2" fill="#000" />
  </svg>;
}

function HeroScene({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>(0.2);
  const [stage, setStage] = useState(reduced ? LAST : 0);
  useEffect(() => {
    if (reduced) { setStage(LAST); return; }
    if (!active) return;
    const timer = window.setTimeout(() => setStage(current => (current + 1) % heroStages.length), HERO_MS[stage]);
    return () => window.clearTimeout(timer);
  }, [active, reduced, stage]);
  return <figure ref={ref} className="nrx-scene" data-stage={stage} data-live={active} aria-label="Illustrative preview: one order moves from your practice, through ScriptLinkRx, to a licensed partner pharmacy, then back to the door">
    <div className="nrx-scene-stage" aria-hidden="true">
      <span className="nrx-sun" />
      {["a", "b"].map(id => <svg key={id} className={`nrx-cloud nrx-cloud-${id}`} viewBox="0 -8 122 58"><path d="M18 46H102A16 16 0 0 0 102 14A24 24 0 0 0 58 10A18 18 0 0 0 26 22A12 12 0 0 0 18 46Z" fill="#fff" stroke="#000" strokeWidth="2" strokeLinejoin="round" /></svg>)}
      <span className="nrx-ground" />
      <div className="nrx-place" data-on={stage <= 1 || stage === LAST}><ClinicArt /><span>Your practice</span></div>
      <span className="nrx-wire" data-on={stage <= 1} />
      <div className="nrx-order">
        <p className="nrx-order-top"><img src={LOGO} width="20" height="16" alt="" /><strong>New order</strong><span>503A · patient-specific</span></p>
        <div className="nrx-order-who"><span>EP</span><p><strong>Example Patient</strong><small>Ships to Austin, Texas</small></p></div>
        <ol className="nrx-order-steps">
          {heroStages.map((item, index) => {
            const state = index < stage || stage === LAST ? "done" : index === stage ? "now" : "todo";
            return <li key={item.label} data-state={state}><i>{state === "done" && <Check size={13} strokeWidth={3} />}</i><strong>{item.label}</strong><small>{item.note}</small></li>;
          })}
        </ol>
      </div>
      <span className="nrx-wire" data-on={stage === 2} />
      <div className="nrx-place" data-on={stage === 2 || stage === 3}><PharmacyArt /><span>Partner pharmacy</span></div>
      <span className="nrx-parcel"><svg viewBox="0 0 44 38"><rect x="2" y="8" width="40" height="28" rx="4" fill="#ffad1e" stroke="#000" strokeWidth="2" /><path d="M2 17h40M22 8v9" stroke="#000" strokeWidth="2" /></svg></span>
      <p className="nrx-chip nrx-chip-a"><KeyRound size={15} />1 login · 17 partner pharmacies</p>
      <p className="nrx-chip nrx-chip-b"><MapPin size={15} />Licensed across all 50 states and DC</p>
    </div>
    <figcaption>Illustrative preview. Patient and order details are fictional.</figcaption>
  </figure>;
}

/* ---------- Specialty cards ---------- */

function Specialties({ reduced }: { reduced: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const measure = () => {
    const element = track.current;
    if (!element) return;
    setAtStart(element.scrollLeft < 8);
    setAtEnd(element.scrollLeft + element.clientWidth >= element.scrollWidth - 8);
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const move = (direction: number) => {
    const element = track.current;
    if (!element) return;
    const card = element.querySelector<HTMLElement>("li");
    element.scrollBy({ left: direction * (card ? card.offsetWidth + 20 : element.clientWidth * 0.8), behavior: reduced ? "auto" : "smooth" });
  };
  return <>
    <ul ref={track} className="nrx-cards" onScroll={measure} aria-label="Specialties">
      {specialties.map(item => <li key={item.title}><a className="nrx-card" href={item.href}>
        <span className="nrx-card-img"><img src={landingAsset(item.image)} alt="" loading="lazy" /></span>
        <span className="nrx-card-body">
          <span className="nrx-card-eyebrow">{item.eyebrow}</span>
          <h3>{item.title}</h3>
          <span className="nrx-card-text">{item.text}</span>
          <span className="nrx-card-more">Learn more<ArrowRight size={15} aria-hidden="true" /></span>
        </span>
      </a></li>)}
    </ul>
    <div className="nrx-carousel-foot">
      <div className="nrx-solutions"><p id="nrx-solutions-label">Solutions for</p><ul aria-labelledby="nrx-solutions-label">{solutions.map(item => <li key={item.label}><a href={item.href}>{item.label}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul></div>
      <div className="nrx-carousel-nav">
        <button type="button" aria-label="Previous specialties" disabled={atStart} onClick={() => move(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
        <button type="button" aria-label="Next specialties" disabled={atEnd} onClick={() => move(1)}><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
    </div>
  </>;
}

/* ---------- How it works: three illustrated steps that act themselves out ---------- */

function CatalogRow({ y, className, mark, dashed = false, d }: { y: number; className: string; mark: ReactNode; dashed?: boolean; d: string }) {
  return <g className={className} style={delay(d)}>
    <rect x="100" y={y} width="204" height="48" rx="12" fill="#fff" stroke="#000" strokeWidth="2" strokeDasharray={dashed ? "6 6" : undefined} />
    <rect x="114" y={y + 15} width="14" height="22" rx="3" fill="#fbe3c0" stroke="#000" strokeWidth="1.6" />
    <rect x="112" y={y + 10} width="18" height="7" rx="2" fill="#000" />
    <rect x="142" y={y + 14} width="88" height="7" rx="3.5" fill="#000" />
    <rect x="142" y={y + 28} width="56" height="6" rx="3" fill="#c9b79c" />
    {mark}
  </g>;
}

function StepArt({ kind }: { kind: number }) {
  if (kind === 0) return <svg className="nrx-vig" viewBox="0 0 320 210" aria-hidden="true">
    <ellipse cx="52" cy="98" rx="15" ry="4" fill="#000" opacity=".14" />
    <g className="nrx-v1-pin"><path d="M52 30c-15 0-26 11-26 25 0 18 26 40 26 40s26-22 26-40c0-14-11-25-26-25z" fill="#ffad1e" stroke="#000" strokeWidth="2" strokeLinejoin="round" /><circle cx="52" cy="55" r="9" fill="#fff" stroke="#000" strokeWidth="2" /></g>
    <rect x="30" y="110" width="44" height="24" rx="12" fill="#000" />
    <text x="52" y="126.5" textAnchor="middle" className="nrx-vig-pill">TX</text>
    <CatalogRow y={22} className="nrx-v1-row" d=".25s" mark={<g className="nrx-v1-check"><circle cx="282" cy="46" r="12" fill="#ffad1e" stroke="#000" strokeWidth="2" /><path d="M276 46l4.5 4.5 7.5-8.5" fill="none" stroke="#000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></g>} />
    <CatalogRow y={82} className="nrx-v1-row" d=".4s" mark={<circle cx="282" cy="106" r="12" fill="#fff" stroke="#000" strokeWidth="2" />} />
    <CatalogRow y={142} className="nrx-v1-off" d=".55s" dashed mark={<g><circle cx="282" cy="166" r="12" fill="#fff" stroke="#000" strokeWidth="2" /><path d="M276 166h12" stroke="#000" strokeWidth="2.4" strokeLinecap="round" /></g>} />
  </svg>;
  if (kind === 1) return <svg className="nrx-vig" viewBox="0 0 320 210" aria-hidden="true">
    <g transform="rotate(-4 128 110)">
      <rect x="44" y="24" width="168" height="170" rx="14" fill="#fff" stroke="#000" strokeWidth="2" />
      <path d="M44 58V38a14 14 0 0 1 14-14h140a14 14 0 0 1 14 14v20z" fill="#fbe3c0" stroke="#000" strokeWidth="2" />
      <text x="60" y="49" className="nrx-vig-rx">Rx</text>
      {[[74, 86], [94, 70], [114, 94]].map(([y, width]) => <g key={y}><rect x="60" y={y} width="34" height="7" rx="3.5" fill="#c9b79c" /><rect x="102" y={y} width={width} height="7" rx="3.5" fill="#000" /></g>)}
      <path d="M60 172h136" stroke="#c9b79c" strokeWidth="1.6" />
      <path className="nrx-v2-sig" transform="translate(58 136)" pathLength={1} d="M6 32c10-18 18-24 22-20s-8 22-2 22 14-22 20-20-4 18 2 18 10-12 16-12 2 10 8 10 12-8 20-8 10 6 18 6 16-4 26-6" fill="none" stroke="#000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <path className="nrx-v2-trail" d="M224 124c14-22 22-44 34-64" fill="none" stroke="#000" strokeWidth="1.6" strokeDasharray="4 6" strokeLinecap="round" />
    <g className="nrx-v2-plane"><path d="M248 52l58-24-20 60-14-22z" fill="#fff" stroke="#000" strokeWidth="2" strokeLinejoin="round" /><path d="M272 66l34-38" stroke="#000" strokeWidth="2" /></g>
    <g className="nrx-v2-stamp"><rect x="200" y="142" width="100" height="38" rx="19" fill="#ffad1e" stroke="#000" strokeWidth="2" /><text x="250" y="166" textAnchor="middle" className="nrx-vig-tag">SENT</text></g>
  </svg>;
  return <svg className="nrx-vig" viewBox="0 0 320 210" aria-hidden="true">
    <path d="M12 150h296" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    <path d="M216 150V98l44-34 44 34v52" fill="#fbe3c0" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
    <path d="M206 104l54-44 54 44" fill="none" stroke="#000" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="246" y="112" width="28" height="38" rx="3" fill="#ffad1e" stroke="#000" strokeWidth="2" />
    <circle cx="268" cy="132" r="2" fill="#000" />
    <circle cx="260" cy="90" r="8" fill="#fff" stroke="#000" strokeWidth="2" />
    <path className="nrx-v3-lines" d="M156 128h-26M150 139h-36M152 118h-16" stroke="#000" strokeWidth="2" strokeLinecap="round" />
    <g className="nrx-v3-parcel"><rect x="166" y="116" width="38" height="34" rx="4" fill="#ffad1e" stroke="#000" strokeWidth="2" /><path d="M166 127h38M185 116v11" stroke="#000" strokeWidth="2" /></g>
    <g className="nrx-v3-badge"><circle cx="185" cy="88" r="14" fill="#fff" stroke="#000" strokeWidth="2" /><path d="M178 88l5 5 9-10" fill="none" stroke="#000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></g>
    <path d="M40 178h240" stroke="#c9b79c" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
    {["Review", "Compounding", "Shipped", "Delivered"].map((label, index) => <g key={label}>
      <circle className="nrx-v3-dot" style={delay(`${0.3 + index * 0.45}s`)} cx={40 + index * 80} cy="178" r="7" fill="#ffad1e" stroke="#000" strokeWidth="2" />
      <text x={40 + index * 80} y="204" textAnchor="middle" className="nrx-vig-small">{label}</text>
    </g>)}
  </svg>;
}

function Journey({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  const [step, setStep] = useState(0);
  const [hold, setHold] = useState(false);
  const [touched, setTouched] = useState(false);
  const running = onScreen && !reduced && !hold && !touched;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, step]);
  return <div ref={ref} className="nrx-journey" style={{ "--nrx-i": step } as CSSProperties} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
    <div className="nrx-track" aria-hidden="true">
      <i className="nrx-track-line" />
      {steps.map((item, index) => <span key={item.title} className="nrx-track-stop" data-on={index <= step} style={{ "--nrx-n": index } as CSSProperties}><item.icon size={17} /></span>)}
      <span className="nrx-track-parcel"><Package size={15} /></span>
    </div>
    <ol className="nrx-steps">
      {steps.map((item, index) => <li key={item.title} className="nrx-step" data-active={index === step} data-run={index === step && onScreen && !reduced}>
        <div className="nrx-step-art"><StepArt kind={index} /></div>
        <h3><button type="button" aria-current={index === step ? "step" : undefined} onClick={() => { setStep(index); setTouched(true); }}><span className="nrx-step-num">{index + 1}</span><span>{item.title}</span></button></h3>
        <p>{item.text}</p>
        {index === step && running && <i className="nrx-step-timer" style={{ animationDuration: `${STEP_MS}ms` }} aria-hidden="true" />}
      </li>)}
    </ol>
  </div>;
}

/* ---------- Features: tabs with a progress fill ---------- */

function FeatureArt({ feature }: { feature: (typeof features)[number] }) {
  const marks: Record<RowState, ReactNode> = { on: <Check size={14} strokeWidth={3} />, pick: <Check size={14} strokeWidth={3} />, off: <Minus size={14} strokeWidth={3} />, todo: null };
  return <div className="nrx-fa">
    <p className="nrx-fa-head"><feature.icon size={16} />{feature.head}</p>
    <ul>{feature.rows.map(([title, note, state], index) => <li key={title} data-state={state} style={{ "--nrx-n": index } as CSSProperties}><i>{marks[state]}</i><strong>{title}</strong>{note && <small>{note}</small>}</li>)}</ul>
  </div>;
}

function Features({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.35);
  const [index, setIndex] = useState(0);
  const [hold, setHold] = useState(false);
  const [touched, setTouched] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const running = onScreen && !reduced && !hold && !touched;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % features.length), FEATURE_MS);
    return () => window.clearTimeout(timer);
  }, [running, index]);
  const choose = (next: number, focus = false) => { setIndex(next); setTouched(true); if (focus) tabs.current[next]?.focus(); };
  const onKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    if (event.key in moves) { event.preventDefault(); choose((index + moves[event.key] + features.length) % features.length, true); }
    else if (event.key === "Home") { event.preventDefault(); choose(0, true); }
    else if (event.key === "End") { event.preventDefault(); choose(features.length - 1, true); }
  };
  const item = features[index];
  return <div ref={ref} className="nrx-features" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
    <div className="nrx-tabs" role="tablist" aria-label="Platform features" onKeyDown={onKey}>
      {features.map((feature, i) => <button key={feature.tab} ref={element => { tabs.current[i] = element; }} id={`nrx-tab-${i}`} type="button" role="tab" aria-selected={i === index} aria-controls="nrx-feature-panel" tabIndex={i === index ? 0 : -1} onClick={() => choose(i)}>
        {i === index && running && <i className="nrx-tab-fill" style={{ animationDuration: `${FEATURE_MS}ms` }} aria-hidden="true" />}
        <feature.icon size={18} aria-hidden="true" /><span>{feature.tab}</span>
      </button>)}
    </div>
    <div id="nrx-feature-panel" className="nrx-panel" role="tabpanel" aria-labelledby={`nrx-tab-${index}`} tabIndex={0}>
      <div className="nrx-panel-art" key={index} role="img" aria-label={`Illustration: ${item.head.toLowerCase()}`}><FeatureArt feature={item} /></div>
      <div className="nrx-panel-copy">
        <p className="nrx-eyebrow">{item.tab}</p>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        <a className="nrx-link" href={item.link.href}>{item.link.label}<ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </div>
  </div>;
}

/* ---------- The people on every order (drawn roles, no names) ---------- */

function Portrait({ kind }: { kind: number }) {
  if (kind === 1) return <svg viewBox="0 0 240 200" aria-hidden="true">
    <circle cx="120" cy="112" r="84" fill="#fff" opacity=".35" />
    <path d="M46 128H194" stroke="#000" strokeWidth="2" strokeDasharray="5 7" />
    <circle className="nrx-p-dot" cx="46" cy="128" r="6" fill="#000" />
    <circle cx="46" cy="128" r="24" fill="#fff" stroke="#000" strokeWidth="2" />
    <path d="M46 118v20M36 128h20" stroke="#f0861a" strokeWidth="5" strokeLinecap="round" />
    <circle cx="194" cy="128" r="24" fill="#fff" stroke="#000" strokeWidth="2" />
    <path d="M182 124h24c0 8-5 12-12 12s-12-4-12-12z" fill="#ffad1e" stroke="#000" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M198 124l8-10" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
    <rect x="76" y="84" width="88" height="88" rx="26" fill="#fff" stroke="#000" strokeWidth="2" />
    <image href={LOGO} x="98" y="110" width="44" height="35" />
  </svg>;
  return <svg viewBox="0 0 240 200" aria-hidden="true">
    <circle cx="120" cy="112" r="84" fill="#fff" opacity=".5" />
    <path d="M108 110h24v28h-24z" fill="#f0861a" stroke="#000" strokeWidth="2" />
    <path d="M48 200c2-46 30-70 72-70s70 24 72 70z" fill="#fff" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
    {kind === 0 ? <>
      <path d="M104 132l16 28 16-28" fill="#fdecd3" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
      <path d="M120 160v40" stroke="#000" strokeWidth="2" />
      <path d="M98 136c-10 26-2 48 18 50M142 136c8 18 8 30 2 40" fill="none" stroke="#000" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="143" cy="182" r="8" fill="#ffad1e" stroke="#000" strokeWidth="2" />
    </> : <>
      <path d="M104 132l16 24 16-24" fill="#ffad1e" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
      <path d="M104 132l-10 44 26-20M136 132l10 44-26-20" fill="none" stroke="#000" strokeWidth="2" strokeLinejoin="round" />
      <path d="M120 156v44" stroke="#000" strokeWidth="2" />
      <rect x="142" y="158" width="9" height="20" rx="2" fill="#ffad1e" stroke="#000" strokeWidth="1.8" />
      <rect x="153" y="163" width="9" height="15" rx="2" fill="#fff" stroke="#000" strokeWidth="1.8" />
      <rect x="138" y="172" width="28" height="22" rx="3" fill="#fdecd3" stroke="#000" strokeWidth="2" />
      <circle cx="127" cy="174" r="2.4" fill="#000" /><circle cx="127" cy="188" r="2.4" fill="#000" />
    </>}
    <circle cx="120" cy="84" r="32" fill="#f0861a" stroke="#000" strokeWidth="2" />
  </svg>;
}

/* ---------- 503A / 503B art ---------- */

function SourceArt({ kind }: { kind: "a" | "b" }) {
  if (kind === "a") return <svg viewBox="0 0 300 180" aria-hidden="true">
    <ellipse cx="150" cy="166" rx="72" ry="8" fill="#000" opacity=".12" />
    <rect x="112" y="22" width="76" height="26" rx="6" fill="#000" />
    <rect x="104" y="44" width="92" height="120" rx="16" fill="#ffad1e" stroke="#000" strokeWidth="2" />
    <rect x="118" y="74" width="64" height="62" rx="6" fill="#fff" stroke="#000" strokeWidth="1.8" />
    <circle cx="150" cy="96" r="8" fill="#f0861a" stroke="#000" strokeWidth="1.8" />
    <path d="M136 124c0-9 6-14 14-14s14 5 14 14" fill="none" stroke="#000" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M196 70c20 4 30 14 34 28" fill="none" stroke="#000" strokeWidth="1.6" strokeDasharray="3 4" />
    <g transform="rotate(12 238 112)"><rect x="214" y="96" width="50" height="32" rx="6" fill="#fff" stroke="#000" strokeWidth="1.8" /><rect x="222" y="106" width="30" height="5" rx="2.5" fill="#000" /><rect x="222" y="115" width="20" height="5" rx="2.5" fill="#c9b79c" /></g>
  </svg>;
  return <svg viewBox="0 0 300 180" aria-hidden="true">
    <ellipse cx="150" cy="166" rx="112" ry="8" fill="#000" opacity=".12" />
    {[66, 96, 126, 156, 186, 216].map(x => <g key={x}><rect x={x} y="52" width="20" height="64" rx="5" fill="#fff" stroke="#000" strokeWidth="1.8" /><rect x={x - 2} y="42" width="24" height="12" rx="3" fill="#f0861a" stroke="#000" strokeWidth="1.8" /></g>)}
    <rect x="52" y="96" width="196" height="66" rx="8" fill="#f8c77f" stroke="#000" strokeWidth="2" />
    <path d="M52 118h196M52 140h196" stroke="#000" strokeWidth="1.4" opacity=".45" />
    <rect x="120" y="112" width="60" height="30" rx="4" fill="#fff" stroke="#000" strokeWidth="1.6" />
    <rect x="130" y="121" width="40" height="5" rx="2.5" fill="#000" /><rect x="130" y="130" width="26" height="5" rx="2.5" fill="#c9b79c" />
  </svg>;
}

function Network() {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.1);
  return <div ref={ref} className="nrx-network" data-live={onScreen}>
    <p className="nrx-network-count"><strong>17</strong>partner pharmacies, licensed across all 50 states and DC</p>
    <ul aria-label="Selected partner pharmacies">{logos.map((item, index) => <li key={item.name} style={{ "--nrx-n": index } as CSSProperties}><img src={item.image} alt={item.name} loading="lazy" /></li>)}</ul>
    <p className="nrx-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
  </div>;
}

function Updates() {
  const items: [LucideIcon, string, string][] = [[Check, "Order delivered", "Example Patient · confirmation sent"], [Truck, "Shipped", "Live tracking on your dashboard"], [RefreshCw, "Refill reminder scheduled", "Same patient record"], [FileCheck2, "Receipt saved", "Kept with the order"]];
  return <figure className="nrx-updates" aria-label="Illustrative preview of order updates in ScriptLinkRx">
    <figcaption>Illustrative preview. Patient details are fictional.</figcaption>
    <div className="nrx-updates-win" aria-hidden="true">
      <p><img src={LOGO} width="20" height="16" alt="" />Order updates<span>Live</span></p>
      <ul>{items.map(([Icon, title, note]) => <li key={title}><i><Icon size={16} strokeWidth={2.2} /></i><strong>{title}</strong><small>{note}</small></li>)}</ul>
    </div>
  </figure>;
}

/* ---------- Page ---------- */

export function NurxLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1101px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <p className="nrx-promo"><a href="#coverage"><span>17 partner pharmacies, licensed across all 50 states and DC</span><ArrowRight size={15} aria-hidden="true" /></a></p>

    <header className="nrx-header" data-solid={solid || menuOpen}>
      <div className="nrx-container nrx-header-row">
        <Brand />
        <nav className="nrx-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="nrx-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="nrx-login" href="?view=login">Log in</a>
          <a className="nrx-btn nrx-btn-small nrx-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="nrx-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="nrx-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button>
        </div>
      </div>
      {menuOpen && <nav id="nrx-mobile-nav" className="nrx-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="nrx-btn" href="?view=request-demo">Book a demo</a>
        <a className="nrx-btn nrx-btn-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="nrx-hero" aria-labelledby="nrx-hero-title">
      <div className="nrx-container">
        <div className="nrx-hero-stage">
          <div className="nrx-hero-copy">
            <p className="nrx-pill"><span>For practices</span>Clinics, med spas and telehealth</p>
            <h1 id="nrx-hero-title">Here for every prescription you write</h1>
            <p className="nrx-lede">One login for 17 partner compounding pharmacies. Order patient-specific and office-use medications, choose who pays, and track every order to the door.</p>
            <div className="nrx-actions"><a className="nrx-btn" href="?view=register">Get started<ArrowRight size={17} aria-hidden="true" /></a><a className="nrx-btn nrx-btn-line" href="?view=request-demo">Book a demo</a></div>
          </div>
          <HeroScene reduced={reduced} />
        </div>
      </div>
    </section>

    <section className="nrx-stats" aria-label="The network today">
      <div className="nrx-container"><ul>{facts.map(item => <li key={item.label}><item.icon size={28} strokeWidth={1.8} aria-hidden="true" /><p><strong>{item.value}</strong><span>{item.label}</span></p></li>)}</ul></div>
    </section>

    <section id="specialties" className="nrx-section" aria-labelledby="nrx-spec-title">
      <div className="nrx-container">
        <SectionHead id="nrx-spec-title" eyebrow="Specialties" title="What does your practice order?" text="Compounded medication ordering for a wide range of specialties, from one catalog of 5,000+ products." />
        <Specialties reduced={reduced} />
        <p className="nrx-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="how-it-works" className="nrx-band" aria-labelledby="nrx-how-title">
      <div className="nrx-container">
        <SectionHead id="nrx-how-title" eyebrow="How it works" title="How ScriptLinkRx works" text="Three steps from your practice to your patient’s door. Nothing leaves the platform between the prescription and the delivery." />
        <Journey reduced={reduced} />
      </div>
    </section>

    <section id="platform" className="nrx-section" aria-labelledby="nrx-platform-title">
      <div className="nrx-container">
        <SectionHead id="nrx-platform-title" eyebrow="The platform" title="Everything an order needs, in one place" text="One catalog, one order workflow and one place to track, pay and keep records." />
        <Features reduced={reduced} />
        <p className="nrx-fine">Illustrations are simplified. Pharmacy names in them are placeholders, and patients are fictional.</p>
      </div>
    </section>

    <section id="people" className="nrx-section" aria-labelledby="nrx-people-title">
      <div className="nrx-container">
        <SectionHead id="nrx-people-title" eyebrow="Who does what" title="The people on every order" text="ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility." />
        <ul className="nrx-people">
          {people.map((person, index) => <li key={person.title} className="nrx-person">
            <div className="nrx-portrait"><Portrait kind={index} /></div>
            <p className="nrx-person-where">{person.where}</p>
            <h3>{person.title}</h3>
            <p>{person.text}</p>
            <ul>{person.duties.map(duty => <li key={duty}><Check size={14} strokeWidth={3} aria-hidden="true" />{duty}</li>)}</ul>
          </li>)}
        </ul>
        <p className="nrx-fine">Illustrated roles, not real people.</p>
      </div>
    </section>

    <section id="sourcing" className="nrx-band" aria-labelledby="nrx-sourcing-title">
      <div className="nrx-container">
        <SectionHead id="nrx-sourcing-title" eyebrow="503A & 503B" title="503A for your patients. 503B for your practice." text="Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records." />
        <div className="nrx-sourcing">
          <article className="nrx-source" aria-labelledby="nrx-503a-title">
            <div className="nrx-source-art"><SourceArt kind="a" /></div>
            <p className="nrx-source-tag">503A · Patient cart</p>
            <h3 id="nrx-503a-title">Personalized prescriptions for individual patients</h3>
            <dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div></dl>
            <a className="nrx-link" href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide<ArrowUpRight size={16} aria-hidden="true" /></a>
          </article>
          <article className="nrx-source" aria-labelledby="nrx-503b-title">
            <div className="nrx-source-art"><SourceArt kind="b" /></div>
            <p className="nrx-source-tag">503B · Office cart</p>
            <h3 id="nrx-503b-title">Office-use products for your practice</h3>
            <dl><div><dt>For</dt><dd>In-office care</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice, after you enroll</dd></div></dl>
            <a className="nrx-link" href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide<ArrowUpRight size={16} aria-hidden="true" /></a>
          </article>
        </div>
        <p className="nrx-dea"><ShieldCheck size={18} aria-hidden="true" />Controlled substances are available to prescribers with a DEA registration.</p>
      </div>
    </section>

    <section id="trust" className="nrx-section" aria-labelledby="nrx-trust-title">
      <div className="nrx-container">
        <div className="nrx-trust">
          <div className="nrx-trust-box">
            <p className="nrx-eyebrow">Licensed by design</p>
            <h2 id="nrx-trust-title">Licensed hands at every step</h2>
            <ul className="nrx-checks">{trustPoints.map(point => <li key={point}><span><Check size={15} strokeWidth={2.6} aria-hidden="true" /></span>{point}</li>)}</ul>
            <div className="nrx-trust-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p>ScriptLinkRx is LegitScript certified.</p></div>
          </div>
          <Network />
        </div>
      </div>
    </section>

    <section id="coverage" className="nrx-section" aria-labelledby="nrx-coverage-title">
      <div className="nrx-container">
        <SectionHead id="nrx-coverage-title" eyebrow="Coverage" title="Your patient’s state decides what you see" text="Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there." />
        <div className="nrx-coverage"><LandingCoverage /></div>
        <p className="nrx-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="start" className="nrx-section" aria-labelledby="nrx-start-title">
      <div className="nrx-container">
        <SectionHead id="nrx-start-title" eyebrow="Getting started" title="Set up once. Order from then on." text="Request a demo for a walkthrough, or register online. Ordering opens once your account is activated." />
        <ol className="nrx-start">{start.map((item, index) => <li key={item.title}>
          <span className="nrx-start-num">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a className={`nrx-btn nrx-btn-small${index ? " nrx-btn-line" : ""}`} href={item.link.href}>{item.link.label}</a>
        </li>)}</ol>
      </div>
    </section>

    <section id="faq" className="nrx-band" aria-labelledby="nrx-faq-title">
      <div className="nrx-container nrx-faq-grid">
        <div className="nrx-faq-intro">
          <p className="nrx-eyebrow">FAQ</p>
          <h2 id="nrx-faq-title">Common questions</h2>
          <p>Straight answers on ordering, licensing and who does what. More in the <a href={`${SITE}/blog`}>guides for clinics</a>.</p>
          <a className="nrx-btn nrx-btn-line nrx-btn-small" href="mailto:hello@scriptlinkrx.com">Ask us a question</a>
        </div>
        <div className="nrx-faq-list">
          {faqs.map((item, index) => <div key={item.q} className="nrx-faq-item" data-open={open === index}>
            <h3><button type="button" id={`nrx-q-${index}`} aria-expanded={open === index} aria-controls={`nrx-a-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{item.q}</span><i aria-hidden="true"><Plus size={18} strokeWidth={2.4} /></i></button></h3>
            <div id={`nrx-a-${index}`} role="region" aria-labelledby={`nrx-q-${index}`} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="nrx-section" aria-labelledby="nrx-closing-title">
      <div className="nrx-container">
        <div className="nrx-closing">
          <div className="nrx-closing-copy">
            <p className="nrx-eyebrow">For clinics, med spas and telehealth practices</p>
            <h2 id="nrx-closing-title">Ready when your next prescription is</h2>
            <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
            <div className="nrx-actions"><a className="nrx-btn" href="?view=request-demo">Book a demo</a><a className="nrx-btn nrx-btn-line" href="?view=register">Get started</a></div>
          </div>
          <Updates />
        </div>
      </div>
    </section>

    <footer className="nrx-footer">
      <div className="nrx-container">
        <div className="nrx-footer-top">
          <div className="nrx-footer-brand"><Brand light /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="nrx-footer-col"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="nrx-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Product availability varies by pharmacy, state and prescribing requirements. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="nrx-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
