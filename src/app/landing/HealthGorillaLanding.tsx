import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, BadgeCheck, Building2, Check, ChevronDown, ChevronRight, ClipboardList, CreditCard, FileText, FlaskConical, FolderLock, MapPin, Menu, Minus, Pause, PenLine, Play, RefreshCw, Search, ShieldCheck, Stethoscope, Tag, Truck, UserRound, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/archivo";
import "@fontsource-variable/geist-mono";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import rush from "../../assets/pharmacies/rush.png";
import pharmko from "../../assets/pharmacies/pharmko.png";
import striker from "../../assets/pharmacies/striker.png";
import precision from "../../assets/pharmacies/precision.png";
import vios from "../../assets/pharmacies/vios.png";
import wells from "../../assets/pharmacies/wells.png";
import "./LandingHealthGorilla.css";

// Laid out after healthgorilla.com as read on 8 December 2026: a deep basin-navy hero with outlined
// dashboard panels and dotted connectors, a white trust card that overlaps the hero, a numbered
// seven-step pipeline on a dotted timeline, navy callouts with an amber edge, white cards with a navy
// top rule, three navy "compliant" cards and a calculator built from visible arithmetic. Here the
// seven steps follow one order through the network, and the calculator only multiplies the visitor's
// own numbers. Copy and figures follow the live scriptlinkrx.com as used by the other versions.
// The order, patient and prescriber in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "VIOS Pharmacy", image: vios }, { name: "Wells Pharmacy", image: wells },
];

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Who it’s for", href: "#who" },
  { label: "Calculator", href: "#calculator" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50 + DC", label: "states covered" },
];

type Party = "practice" | "platform" | "pharmacy";
const parties: Record<Party, string> = { practice: "Your practice", platform: "ScriptLinkRx", pharmacy: "Partner pharmacy" };

// One order, seven steps. `row` is what the step adds to the (fictional) order record.
const pipeline: { verb: string; short: string; text: string; who: Party[]; instead: string; icon: LucideIcon; row: [string, string]; status: string }[] = [
  { verb: "Find", short: "Search one catalog across every partner pharmacy.", text: "Search 5,000+ products from 17 partner pharmacies in one catalog, instead of one catalog per pharmacy.", who: ["practice", "platform"], instead: "A separate login and catalog for each pharmacy", icon: Search, row: ["Product", "Testosterone Cypionate · injectable"], status: "Product selected" },
  { verb: "Check the state", short: "Only pharmacies licensed for the patient’s state stay.", text: "Pick the patient. The catalog only shows products from pharmacies licensed to ship to that patient’s state.", who: ["platform"], instead: "Checking each pharmacy’s state licensure by hand", icon: MapPin, row: ["Ships to", "Austin, TX · licensed pharmacies only"], status: "Catalog filtered to Texas" },
  { verb: "Compare", short: "Each pharmacy’s price is shown before you order.", text: "Each pharmacy’s price is on the product before the order is placed, so the choice is made with the number in view.", who: ["practice", "platform"], instead: "Three portals open to compare one price", icon: Tag, row: ["Pharmacy", "Rush Pharmacy · price shown first"], status: "Pharmacy chosen" },
  { verb: "Prescribe", short: "Prescriber, patient, product. Signed and sent.", text: "Build the order with prescriber, patient and product, and send it in under a minute. No paperwork, no faxes.", who: ["practice", "platform"], instead: "Faxing the prescription, then calling to confirm", icon: PenLine, row: ["Prescription", "Signed by the prescriber · sent"], status: "Sent to the pharmacy" },
  { verb: "Pay", short: "Clinic-pay, or a secure link for the patient.", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", who: ["practice", "platform"], instead: "Collecting patient payments somewhere else", icon: CreditCard, row: ["Payment", "Clinic pays · bills the patient"], status: "Paid" },
  { verb: "Compound", short: "The licensed pharmacy reviews, compounds and dispenses.", text: "The partner pharmacy reviews the prescription, then compounds and dispenses it. ScriptLinkRx never compounds or dispenses.", who: ["pharmacy"], instead: "Calling to ask whether the order was received", icon: FlaskConical, row: ["Pharmacy review", "Reviewed · compounding"], status: "Compounding at the pharmacy" },
  { verb: "Deliver and track", short: "Shipped to clinic or patient, tracked on your dashboard.", text: "Shipped to the clinic or straight to the patient, with live tracking pushed to your dashboard.", who: ["pharmacy", "platform"], instead: "Chasing status across several portals", icon: Truck, row: ["Delivery", "Shipped · live tracking"], status: "Shipped · tracking live" },
];
const STEP_MS = 3800;

const audiences = [
  { title: "Clinics", text: "Patient prescriptions and office-use stock from the same account, in separate carts.", start: "503A and 503B ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
  { title: "Med spas", text: "Office-use products for in-office care, ordered after enrolling with a 503B facility.", start: "503B office-use ordering", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
  { title: "Telehealth companies", text: "Shipped straight to the patient, who can pay through a secure link.", start: "Patient-pay links and tracking", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  { title: "Men’s health practices", text: "Injectable, topical and oral preparations, with refills on the same patient record.", start: "503A ordering and refills", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { title: "Wellness, hair and skin", text: "Topical, oral and injectable preparations from one catalog of 5,000+ products.", start: "State-filtered catalog", href: "?view=sales-catalog" },
];

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MapPin, title: "State-licensure filtering", text: "The patient’s state decides which pharmacies appear." },
  { icon: Tag, title: "Prices before you order", text: "Each pharmacy’s price is on the product before checkout." },
  { icon: PenLine, title: "E-prescribing", text: "Prescriber, patient, product. No paperwork, no faxes." },
  { icon: CreditCard, title: "Clinic-pay or patient-pay", text: "Bill the patient yourself, or send a secure payment link." },
  { icon: Truck, title: "Order tracking", text: "Review, compounding and shipment in one list." },
  { icon: RefreshCw, title: "Refills", text: "Refills and reminders run from the same patient record." },
  { icon: FolderLock, title: "Records for audits", text: "Directions, reason to compound, notes and receipts, kept per patient." },
  { icon: ShieldCheck, title: "Controlled substances", text: "For DEA-registered prescribers; the order page names the pharmacy." },
];

const guides = [
  { title: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` },
  { title: "503A vs 503B compounding pharmacies", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` },
  { title: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` },
  { title: "What are peptides?", href: `${SITE}/blog/what-are-peptides` },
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
  { label: "Platform", links: [{ label: "How it works", href: "#how-it-works" }, { label: "Calculator", href: "#calculator" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: guides.map(item => ({ label: item.title, href: item.href })) },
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

// True while the element is on screen and the tab is visible; loops and timers wait for it.
function useOnScreen<T extends Element>(threshold = 0.25) {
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

const pad = (n: number) => String(n).padStart(2, "0");
const fmt = (n: number) => n.toLocaleString("en-US");

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="hgo-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Head({ id, eyebrow, title, children, center = false }: { id: string; eyebrow?: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return <div className={`hgo-head${center ? " hgo-head-center" : ""}`}>
    {eyebrow && <p className="hgo-eyebrow">{eyebrow}</p>}
    <h2 id={id}>{title}</h2>
    {children && <p className="hgo-head-text">{children}</p>}
  </div>;
}

function PartyChip({ party }: { party: Party }) {
  return <span className="hgo-party" data-party={party}>{parties[party]}</span>;
}

/* ---------- Hero art: outlined panels and dotted connectors (all illustrative) ---------- */

function Avatar({ x, y, tone }: { x: number; y: number; tone: "mint" | "coral" }) {
  return <g transform={`translate(${x} ${y})`}>
    <circle r="30" className="hgo-a-halo" />
    <path d="M-20 24c2-12 10-18 20-18s18 6 20 18" className={tone === "mint" ? "hgo-a-fill-mint" : "hgo-a-fill-coral"} />
    <circle cy="-6" r="11" className="hgo-a-skin" />
    <path d="M-12-8c0-9 5-14 12-14s12 5 12 14c-4-5-9-6-12-6s-8 1-12 6z" className={tone === "mint" ? "hgo-a-fill-mint" : "hgo-a-fill-coral"} />
  </g>;
}

function OrderPanel() {
  return <g>
    <rect width="400" height="232" rx="14" className="hgo-a-panel" />
    <text x="70" y="38" className="hgo-a-title">New order</text>
    <rect x="260" y="20" width="118" height="26" rx="13" className="hgo-a-chip" /><text x="319" y="38" textAnchor="middle" className="hgo-a-chip-text">503A · patient</text>
    {[["Patient", 150], ["Product", 196], ["Prescriber", 0]].map(([label, width], index) => <g key={label} transform={`translate(70 ${76 + index * 48})`}>
      <text y="14" className="hgo-a-label">{label}</text>
      {width ? <rect x="92" y="2" width={width} height="16" rx="8" className="hgo-a-bar" /> : <path d="M94 16c10-14 16-18 19-14s-6 16-1 16 12-16 17-14-3 13 2 13 8-8 13-8 2 7 7 7 10-6 17-6 9 4 16 4" className="hgo-a-sign" />}
      <circle cx="306" cy="10" r="9" className="hgo-a-ok" /><path d="M302 10l3 3 5-6" className="hgo-a-tick" />
    </g>)}
  </g>;
}

function PatientCard() {
  return <g>
    <rect width="240" height="196" rx="12" className="hgo-a-card" />
    <Avatar x={54} y={60} tone="mint" />
    <text x="98" y="54" className="hgo-a-title">Example Patient</text>
    <text x="98" y="74" className="hgo-a-sub">Austin, TX</text>
    <path d="M24 116h120M24 134h84" className="hgo-a-line" />
    <rect x="24" y="154" width="104" height="24" rx="12" className="hgo-a-chip" /><text x="76" y="170" textAnchor="middle" className="hgo-a-chip-text">Ships to TX</text>
    <rect x="144" y="161" width="72" height="10" rx="5" className="hgo-a-fill-coral" />
  </g>;
}

function RingsPanel() {
  const rings = [{ label: "Review", tone: "mint", value: 100 }, { label: "Compound", tone: "coral", value: 72 }, { label: "Ship", tone: "coral", value: 30 }];
  return <g>
    <rect width="400" height="232" rx="14" className="hgo-a-panel" />
    <text x="24" y="38" className="hgo-a-title">At the pharmacy</text>
    <text x="24" y="58" className="hgo-a-sub">Order SL-1048</text>
    {rings.map((ring, index) => <g key={ring.label} transform={`translate(${80 + index * 120} 128)`}>
      <circle r="36" className="hgo-a-track" />
      <circle r="36" pathLength="100" className={`hgo-a-ring hgo-a-ring-${ring.tone} hgo-a-ring-${index}`} style={{ "--hgo-ring": ring.value } as CSSProperties} transform="rotate(-90)" />
      <text y="70" textAnchor="middle" className="hgo-a-label">{ring.label}</text>
    </g>)}
  </g>;
}

function TrackPanel() {
  return <g>
    <rect width="240" height="196" rx="12" className="hgo-a-card" />
    <g transform="translate(40 44) rotate(-35)"><rect x="-22" y="-10" width="44" height="20" rx="10" className="hgo-a-fill-white" /><path d="M0-10h12a10 10 0 0 1 0 20H0z" className="hgo-a-fill-coral" /></g>
    <text x="78" y="42" className="hgo-a-title">Shipped</text>
    <text x="78" y="62" className="hgo-a-sub">Live tracking</text>
    <polyline points="22,168 52,160 78,172 104,128 126,150 150,92 176,140 198,118 218,124" className="hgo-a-pulse" pathLength="100" />
    <circle cx="218" cy="124" r="6" className="hgo-a-fill-coral" />
  </g>;
}

function BarsPanel() {
  return <g>
    <rect width="340" height="200" rx="12" className="hgo-a-panel" />
    <rect x="24" y="30" width="120" height="16" rx="8" className="hgo-a-bar" /><rect x="156" y="30" width="80" height="16" rx="8" className="hgo-a-bar" />
    <rect x="24" y="62" width="40" height="16" rx="8" className="hgo-a-fill-coral" /><rect x="76" y="62" width="150" height="16" rx="8" className="hgo-a-bar" />
  </g>;
}

function HeroArt() {
  return <div className="hgo-hero-art" aria-hidden="true">
    <svg className="hgo-art-wide" width="1440" height="700" viewBox="0 0 1440 700">
      <g className="hgo-a-dots">
        <path d="M40 0v78M380 112h96a16 16 0 0 0 16-16V0M226 440h70a16 16 0 0 1 16 16v92" />
        <path d="M1400 0v96M1080 124H982a16 16 0 0 1-16-16V0M1238 404h-46a16 16 0 0 0-16 16v120" />
        <path d="M380 290h74a16 16 0 0 1 16 16v94a16 16 0 0 0 16 16h468a16 16 0 0 0 16-16v-94a16 16 0 0 1 16-16h94" />
      </g>
      <path className="hgo-a-flow" pathLength="100" d="M380 290h74a16 16 0 0 1 16 16v94a16 16 0 0 0 16 16h468a16 16 0 0 0 16-16v-94a16 16 0 0 1 16-16h94" />
      <g transform="translate(-20 78)"><OrderPanel /></g>
      <g transform="translate(-14 300)"><PatientCard /></g>
      <g transform="translate(40 548)"><BarsPanel /></g>
      <g transform="translate(1080 96)"><RingsPanel /></g>
      <g transform="translate(1238 278)"><TrackPanel /></g>
      <g transform="translate(1110 540)"><BarsPanel /></g>
    </svg>
    <svg className="hgo-art-compact" viewBox="0 0 420 300">
      <path className="hgo-a-dots" d="M200 0v20M0 150h20" />
      <g transform="translate(10 20)"><RingsPanel /></g>
      <g transform="translate(170 96)"><TrackPanel /></g>
    </svg>
  </div>;
}

/* ---------- Seven-step pipeline ---------- */

function Pipeline({ reduced }: { reduced: boolean }) {
  const [step, setStep] = useState(() => (reduced ? pipeline.length - 1 : 0));
  const [playing, setPlaying] = useState(!reduced);
  const [hold, setHold] = useState(false);
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  const running = playing && !hold && onScreen && !reduced;

  useEffect(() => { if (reduced) { setPlaying(false); setStep(pipeline.length - 1); } }, [reduced]);
  useEffect(() => {
    if (!running) return;
    const last = step === pipeline.length - 1;
    const timer = window.setTimeout(() => setStep(last ? 0 : step + 1), last ? STEP_MS * 1.6 : STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  const choose = (index: number) => { setStep(index); setPlaying(false); };
  const current = pipeline[step];
  return <div ref={ref} className="hgo-pipe" data-run={running} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
    <div className="hgo-pipe-bar">
      <p><span className="hgo-live" aria-hidden="true" />Following one illustrative order through the network</p>
      {!reduced && <button type="button" className="hgo-pipe-toggle" onClick={() => setPlaying(value => !value)} aria-label={playing ? "Pause the walkthrough" : "Play the walkthrough"}>{playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}{playing ? "Pause" : "Play"}</button>}
    </div>
    <ol className="hgo-steps">
      {pipeline.map((item, index) => <li key={item.verb} data-state={index < step ? "done" : index === step ? "current" : "next"} data-last={index === pipeline.length - 1}>
        <button type="button" aria-current={index === step ? "step" : undefined} onClick={() => choose(index)}>
          <span className="hgo-dot" aria-hidden="true" />
          <span className="hgo-step-num">{pad(index + 1)}</span>
          <strong>{item.verb}</strong>
          <span className="hgo-step-short">{item.short}</span>
        </button>
      </li>)}
    </ol>
    <div className="hgo-stage">
      <figure className="hgo-record" aria-label="Illustrative order record that fills in as the steps run">
        <div className="hgo-record-head">
          <span className="hgo-record-icon" aria-hidden="true"><ClipboardList size={16} /></span>
          <p><strong>Order SL-1048</strong><small>Example Patient · Austin, TX</small></p>
          <span className="hgo-record-tag">Illustrative</span>
        </div>
        <ul>{pipeline.map((item, index) => <li key={item.verb} data-state={index < step ? "done" : index === step ? "current" : "next"}>
          <item.icon size={15} aria-hidden="true" />
          <span>{item.row[0]}</span>
          {index <= step ? <b>{item.row[1]}</b> : <><i aria-hidden="true" /><em className="hgo-sr">Not yet</em></>}
          {index <= step ? <Check size={14} className="hgo-record-ok" aria-hidden="true" /> : <Minus size={14} className="hgo-record-wait" aria-hidden="true" />}
        </li>)}</ul>
        <figcaption><span>Status</span><b key={step}>{current.status}</b></figcaption>
      </figure>
      <div className="hgo-stage-copy" aria-live={running ? "off" : "polite"}>
        <p className="hgo-stage-count">Step {pad(step + 1)} <span>/ {pad(pipeline.length)}</span></p>
        <h3 key={step}>{current.verb}</h3>
        <p className="hgo-stage-text">{current.text}</p>
        <div className="hgo-stage-who"><span>Done by</span>{current.who.map(party => <PartyChip key={party} party={party} />)}</div>
        <p className="hgo-stage-instead"><span>Instead of</span>{current.instead}</p>
        <div className="hgo-stage-nav">
          <button type="button" onClick={() => choose(Math.max(0, step - 1))} disabled={step === 0}>Previous step</button>
          <button type="button" onClick={() => choose(Math.min(pipeline.length - 1, step + 1))} disabled={step === pipeline.length - 1}>Next step <ArrowRight size={14} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  </div>;
}

/* ---------- Calculator: plain arithmetic on the visitor's own numbers ---------- */

function Slider({ id, label, hint, value, min, max, step, suffix = "", onChange }: { id: string; label: string; hint: string; value: number; min: number; max: number; step: number; suffix?: string; onChange: (value: number) => void }) {
  return <div className="hgo-field">
    <label htmlFor={id}>{label}<output htmlFor={id}>{fmt(value)}{suffix}</output></label>
    <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={event => onChange(Number(event.target.value))} style={{ "--hgo-fill": `${((value - min) / (max - min)) * 100}%` } as CSSProperties} aria-describedby={`${id}-hint`} />
    <small id={`${id}-hint`}>{hint}</small>
  </div>;
}

function Calculator() {
  const [pharmacies, setPharmacies] = useState(5);
  const [orders, setOrders] = useState(40);
  const [faxShare, setFaxShare] = useState(50);
  const yearly = orders * 52;
  const faxes = Math.round((yearly * faxShare) / 100);
  const rows: { label: string; math: ReactNode; today: [number, string]; with: string }[] = [
    { label: "Pharmacy logins to keep", math: <><b>{pharmacies}</b> {pharmacies === 1 ? "pharmacy" : "pharmacies"} × <b>1</b> login</>, today: [pharmacies, pharmacies === 1 ? "login" : "logins"], with: "1 login" },
    { label: "Order forms to learn", math: <><b>{pharmacies}</b> {pharmacies === 1 ? "pharmacy" : "pharmacies"} × <b>1</b> form</>, today: [pharmacies, pharmacies === 1 ? "form" : "forms"], with: "1 order workflow" },
    { label: "Places to check order status", math: <><b>{pharmacies}</b> {pharmacies === 1 ? "portal" : "portals"}, checked separately</>, today: [pharmacies, pharmacies === 1 ? "place" : "places"], with: "1 order list" },
    { label: "Licensure look-ups by hand, a year", math: <><b>{orders}</b> orders × <b>52</b> weeks</>, today: [yearly, "look-ups"], with: "Catalog filters by state" },
    { label: "Prescriptions faxed or phoned, a year", math: <><b>{fmt(yearly)}</b> orders × <b>{faxShare}%</b></>, today: [faxes, faxes === 1 ? "fax or call" : "faxes or calls"], with: "Sent from the portal" },
  ];
  return <div className="hgo-calc">
    <form className="hgo-calc-inputs" onSubmit={event => event.preventDefault()} aria-label="Your ordering today">
      <Slider id="hgo-pharmacies" label="Pharmacies you order from" hint="ScriptLinkRx has 17 partner pharmacies. One outside the network stays its own login." value={pharmacies} min={1} max={17} step={1} onChange={setPharmacies} />
      <Slider id="hgo-orders" label="Compounding orders a week" hint="Patient-specific and office-use orders together." value={orders} min={5} max={300} step={5} onChange={setOrders} />
      <Slider id="hgo-fax" label="Sent by fax or phone today" hint="The share of those orders that leave your practice on paper or by phone." value={faxShare} min={0} max={100} step={10} suffix="%" onChange={setFaxShare} />
    </form>
    <div className="hgo-calc-out">
      <div className="hgo-calc-big" aria-live="polite">
        <p><strong>{pharmacies}</strong><span>{pharmacies === 1 ? "pharmacy portal" : "pharmacy portals"} today</span></p>
        <ArrowRight size={26} aria-hidden="true" />
        <p><strong>1</strong><span>ScriptLinkRx login</span></p>
      </div>
      <table>
        <caption className="hgo-sr">Your numbers today, next to the same work in ScriptLinkRx</caption>
        <thead><tr><th scope="col">What you keep track of</th><th scope="col">Your arithmetic</th><th scope="col">Today</th><th scope="col">With ScriptLinkRx</th></tr></thead>
        <tbody>{rows.map(row => <tr key={row.label}><th scope="row">{row.label}</th><td className="hgo-calc-math">{row.math}</td><td className="hgo-calc-today"><strong>{fmt(row.today[0])}</strong> <small>{row.today[1]}</small></td><td className="hgo-calc-with"><Check size={14} aria-hidden="true" />{row.with}</td></tr>)}</tbody>
      </table>
      <p className="hgo-calc-note">Arithmetic on the numbers you entered, not an estimate of time or money saved. It assumes every pharmacy you use is a ScriptLinkRx partner and that each order is checked once for state licensure. Controlled-substance prescriptions are sent from the prescriber’s own e-prescribing software.</p>
    </div>
  </div>;
}

/* ---------- Page ---------- */

export function HealthGorillaLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  const [heroRef, heroActive] = useOnScreen<HTMLElement>(0.05);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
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

  const stepsFor = (party: Party) => pipeline.map((item, index) => item.who.includes(party) ? pad(index + 1) : null).filter(Boolean).join(" · ");

  return <>
    <header className="hgo-header" data-scrolled={scrolled || menuOpen}>
      <div className="hgo-container hgo-header-row">
        <Brand />
        <nav className="hgo-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="hgo-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="hgo-login" href="?view=login">Log in</a>
          <a className="hgo-button hgo-button-mint hgo-button-small hgo-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="hgo-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="hgo-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="hgo-mobile-nav" className="hgo-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="hgo-button hgo-button-mint" href="?view=request-demo">Book a demo</a>
        <a className="hgo-button hgo-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" ref={heroRef} className="hgo-hero" data-run={heroActive && !reduced} aria-labelledby="hgo-hero-title">
      <HeroArt />
      <div className="hgo-container hgo-hero-copy">
        <h1 id="hgo-hero-title">Your patient’s prescription, <span>from search to doorstep</span></h1>
        <p>One account to order from 17 partner pharmacies: licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities, in all 50 states and DC.</p>
        <div className="hgo-hero-actions">
          <a className="hgo-button hgo-button-mint hgo-button-large" href="?view=request-demo">Book a demo</a>
          <a className="hgo-text-link hgo-text-link-light" href="?view=register">Get started <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <p className="hgo-hero-note">Illustration. Patient, prescriber and order are fictional.</p>
    </section>

    <section className="hgo-container hgo-trust" aria-labelledby="hgo-trust-title">
      <span className="hgo-trust-seal" aria-hidden="true"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /></span>
      <h2 id="hgo-trust-title">Filled by independently licensed partner pharmacies</h2>
      <ul>{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" />{item.name}</li>)}<li><a href={`${SITE}/pharmacies`}>+ 11 more <ChevronRight size={14} aria-hidden="true" /></a></li></ul>
      <p>Selected network partners. Logos and trademarks belong to their respective owners.</p>
    </section>

    <section id="how-it-works" className="hgo-section hgo-grey" aria-labelledby="hgo-steps-title">
      <div className="hgo-container">
        <Head id="hgo-steps-title" eyebrow="How an order moves" title={<>One order, <em>in seven steps</em></>}>ScriptLinkRx isn’t the pharmacy and doesn’t prescribe. It’s the <strong>connected workflow</strong> that carries one order from the catalog to the patient’s door.</Head>
        <Pipeline reduced={reduced} />
        <aside className="hgo-callout" aria-label="After delivery">
          <div><p className="hgo-callout-kicker">And once it arrives</p><p><strong>Refills and records.</strong> Delivery confirmations and refill reminders go out automatically, and the order’s records stay with the patient.</p></div>
          <a href="#features">See what’s built in <ArrowRight size={15} aria-hidden="true" /></a>
        </aside>
      </div>
    </section>

    <section id="who" className="hgo-section hgo-grey hgo-tight" aria-labelledby="hgo-who-title">
      <div className="hgo-container">
        <Head id="hgo-who-title" title="Who it’s for">One account for practices that prescribe compounded medications. <strong>Nothing to install.</strong></Head>
        <ul className="hgo-audiences">{audiences.map(item => <li key={item.title}><a href={item.href}><h3>{item.title}</h3><p>{item.text}</p><p className="hgo-start-with"><strong>Start with</strong> {item.start}</p></a></li>)}</ul>
        <div className="hgo-band">
          <div><h3>Every order ends at a patient</h3><p>Behind each prescription is someone waiting for it. That’s who the workflow is built around.</p></div>
          <ul><li>A prescriber who signs and sends</li><li>A team with one login</li><li>A delivery confirmed, a refill remembered</li></ul>
        </div>
      </div>
    </section>

    <section id="roles" className="hgo-section" aria-labelledby="hgo-roles-title">
      <div className="hgo-container">
        <Head id="hgo-roles-title" eyebrow="Who does what" title={<>Not a pharmacy. Not a prescriber. <em>The connection between them.</em></>}>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Head>
        <div className="hgo-roles">
          {([
            ["practice", Stethoscope, "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.", ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"]],
            ["platform", null, "Connects the two. One catalog, one order workflow and one place to track, pay and keep records.", ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"]],
            ["pharmacy", ShieldCheck, "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.", ["Reviews every prescription", "Compounds and dispenses", "Ships to the clinic or the patient"]],
          ] as [Party, LucideIcon | null, string, string[]][]).map(([party, Icon, text, list]) => <article key={party} data-party={party}>
            <span className="hgo-role-icon">{Icon ? <Icon size={20} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" />}</span>
            <h3>{parties[party]}</h3>
            <p>{text}</p>
            <ul>{list.map(line => <li key={line}><Check size={15} aria-hidden="true" />{line}</li>)}</ul>
            <p className="hgo-role-steps"><span>In the seven steps</span>{stepsFor(party)}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section id="calculator" className="hgo-section hgo-sky" aria-labelledby="hgo-calc-title">
      <div className="hgo-container hgo-calc-wrap">
        <div className="hgo-calc-intro">
          <Head id="hgo-calc-title" eyebrow="Calculator" title={<>Count what one login <em>replaces</em></>}>Enter how your practice orders today. Everything on the right is plain arithmetic on your own numbers, set next to how the same work runs in one account.</Head>
          <a className="hgo-button hgo-button-navy" href="?view=request-demo">Walk through it in a demo</a>
        </div>
        <Calculator />
      </div>
    </section>

    <section id="sourcing" className="hgo-section" aria-labelledby="hgo-sourcing-title">
      <div className="hgo-container">
        <Head id="hgo-sourcing-title" eyebrow="503A & 503B" title={<>503A for your patients. <em>503B for your practice.</em></>}>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</Head>
        <div className="hgo-carts">
          {[
            { tag: "503A", icon: UserRound, title: "Patient cart", text: "Personalized prescriptions for individual patients.", rows: [["For", "One named patient"], ["Filled by", "State-licensed pharmacy"], ["Ships to", "Clinic or patient"], ["Payment", "Clinic-pay or patient link"]], href: `${SITE}/solutions/503a-compounding-pharmacy-ordering`, link: "503A ordering guide" },
            { tag: "503B", icon: Building2, title: "Office cart", text: "Office-use products for in-office care at your practice.", rows: [["For", "In-office care"], ["Filled by", "FDA-registered facility"], ["Ships to", "Your practice"], ["Before ordering", "Enroll with the facility"]], href: `${SITE}/solutions/503b-office-use-ordering`, link: "503B ordering guide" },
          ].map(cart => <article key={cart.tag} className="hgo-cart">
            <p className="hgo-cart-tag"><cart.icon size={15} aria-hidden="true" />{cart.tag}</p>
            <h3>{cart.title}</h3>
            <p>{cart.text}</p>
            <dl>{cart.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
            <a className="hgo-text-link" href={cart.href}>{cart.link} <ChevronRight size={15} aria-hidden="true" /></a>
          </article>)}
          <p className="hgo-carts-join"><span>One account</span>Kept separate</p>
        </div>
      </div>
    </section>

    <section id="features" className="hgo-section hgo-grey" aria-labelledby="hgo-features-title">
      <div className="hgo-container">
        <Head id="hgo-features-title" title={<>Built into <em>every order</em></>}>The parts of compounding that usually live in faxes, spreadsheets and phone calls, kept with the order they belong to.</Head>
        <ul className="hgo-features">{features.map(item => <li key={item.title}><span aria-hidden="true"><item.icon size={18} /></span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
      </div>
    </section>

    <section id="coverage" className="hgo-section" aria-labelledby="hgo-coverage-title">
      <div className="hgo-container">
        <Head id="hgo-coverage-title" eyebrow="Coverage" title={<>Licensed where <em>your patient lives</em></>}>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Head>
        <div className="hgo-coverage"><LandingCoverage /></div>
        <p className="hgo-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
        <dl className="hgo-facts">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </div>
    </section>

    <section id="trust" className="hgo-section hgo-white" aria-labelledby="hgo-trust-cards-title">
      <div className="hgo-container">
        <Head id="hgo-trust-cards-title" center title={<>Licensed partners. <span className="hgo-gradient">Careful</span> at every step.</>} />
        <div className="hgo-trustcards">
          <article>
            <h3>LegitScript certified</h3>
            <p>ScriptLinkRx is LegitScript certified, and every order is filled by an independently licensed pharmacy or outsourcing facility.</p>
            <div className="hgo-trust-art hgo-art-seal" aria-hidden="true"><i /><i /><i /><span><img src={landingAsset("legit_script_certified.png")} alt="" loading="lazy" /></span><b>17 partners</b></div>
          </article>
          <article>
            <h3>Filtered by state</h3>
            <p>Each pharmacy records the states it is licensed in. The catalog only shows pharmacies that can lawfully ship to the patient’s state.</p>
            <div className="hgo-trust-art hgo-art-tiles" aria-hidden="true">{Array.from({ length: 28 }, (_, index) => <i key={index} data-on={[2, 5, 9, 10, 13, 16, 18, 21, 24].includes(index) || undefined} data-pick={index === 17 || undefined} />)}<span><MapPin size={18} /></span></div>
          </article>
          <article>
            <h3>Separate by design</h3>
            <p>A licensed prescriber signs each prescription and the pharmacy reviews it. 503A and 503B orders keep separate carts and records.</p>
            <div className="hgo-trust-art hgo-art-doc" aria-hidden="true"><div><p><FileText size={14} />Prescription</p><i /><i /><svg viewBox="0 0 120 28"><path d="M4 20c8-12 14-16 17-12s-6 14-1 14 11-14 16-12-3 12 2 12 8-7 13-7 2 6 7 6 10-5 17-5 9 4 16 4 12-3 20-5" /></svg></div><span><ShieldCheck size={26} /></span></div>
          </article>
        </div>
      </div>
    </section>

    <section id="start" className="hgo-section hgo-grey" aria-labelledby="hgo-start-title">
      <div className="hgo-container">
        <Head id="hgo-start-title" eyebrow="Getting started" title={<>From first call <em>to first order</em></>}>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Head>
        <ol className="hgo-start">
          <li><span className="hgo-step-num">01</span><h3>See it with your own workflow</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a className="hgo-text-link" href="?view=request-demo">Book a demo <ChevronRight size={15} aria-hidden="true" /></a></li>
          <li><span className="hgo-step-num">02</span><h3>Add your business and prescriber details</h3><p>Register online and complete onboarding. Nothing to install.</p><a className="hgo-text-link" href="?view=register">Get started <ChevronRight size={15} aria-hidden="true" /></a></li>
          <li><span className="hgo-step-num">03</span><h3>Order once you’re activated</h3><p>Patient prescriptions and office-use orders, from the same login.</p><a className="hgo-text-link" href="?view=sales-catalog">View the catalog <ChevronRight size={15} aria-hidden="true" /></a></li>
        </ol>
      </div>
    </section>

    <section id="guides" className="hgo-section hgo-sky" aria-labelledby="hgo-guides-title">
      <div className="hgo-container">
        <Head id="hgo-guides-title" title={<>Guides for <em>licensed providers</em></>}>Plain-language reading on compounding, written for clinics. Educational, not medical advice.</Head>
        <ul className="hgo-guides">{guides.map((item, index) => <li key={item.title}><a href={item.href}>
          <span className="hgo-guide-cover" data-n={index % 4} aria-hidden="true"><span className="hgo-guide-book"><span><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />Guide</span><b>{item.title}</b></span></span>
          <h3>{item.title}</h3>
          <span className="hgo-text-link">Read the guide <ChevronRight size={15} aria-hidden="true" /></span>
        </a></li>)}</ul>
      </div>
    </section>

    <section id="faq" className="hgo-section hgo-grey" aria-labelledby="hgo-faq-title">
      <div className="hgo-container hgo-faq">
        <div className="hgo-faq-side">
          <Head id="hgo-faq-title" eyebrow="FAQ" title={<>Fair questions, <em>straight answers</em></>}>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</Head>
          <div className="hgo-faq-card"><p><strong>Still deciding?</strong> A walkthrough answers the rest, using your own workflow.</p><a className="hgo-button hgo-button-mint" href="?view=request-demo">Book a demo</a></div>
        </div>
        <div className="hgo-faq-list">{faqs.map((item, index) => <div key={item.q} data-open={open === index}>
          <h3><button type="button" aria-expanded={open === index} aria-controls={`hgo-faq-${index}`} id={`hgo-faq-q-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
          <div id={`hgo-faq-${index}`} role="region" aria-labelledby={`hgo-faq-q-${index}`} hidden={open !== index}><p>{item.a}</p></div>
        </div>)}</div>
      </div>
    </section>

    <section id="cta" className="hgo-closing" aria-labelledby="hgo-closing-title">
      <div className="hgo-container">
        <h2 id="hgo-closing-title">Start with <em>one login</em></h2>
        <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        <div className="hgo-closing-actions"><a className="hgo-button hgo-button-navy hgo-button-large" href="?view=request-demo">Book a demo</a><a className="hgo-button hgo-button-line-dark hgo-button-large" href="?view=register">Get started</a></div>
      </div>
    </section>

    <footer className="hgo-footer">
      <div className="hgo-container">
        <div className="hgo-footer-top">
          <div className="hgo-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><div className="hgo-footer-badges"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><span><BadgeCheck size={15} aria-hidden="true" />LegitScript certified</span></div></div>
          {footerGroups.map(group => <div key={group.label} className="hgo-footer-col"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="hgo-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="hgo-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
