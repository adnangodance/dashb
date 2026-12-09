import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronsLeftRight, Copy, CreditCard, FolderLock, KeyRound, MapPin, Menu, Minus, PenLine, Phone, Plus, Printer, ShieldCheck, Stethoscope, Tag, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingDeno.css";

// Laid out after deno.com as read on 8 December 2026: Inter at bold weight with tight tracking,
// near-black ink (#121417), a mint "runtime" green (#70ffaf) for badges and numbered dots, gray-900
// command bars with a green prompt, white cards with gray-100 hairlines, pill buttons, a rolling
// list of built-in tools, a peeking mascot and a lo-fi closing scene. Here the one-line install
// becomes the first step of onboarding, "without the problems" becomes a before/after slider, and
// the three layers of defense are the three real safeguards on an order. The mascot (a mortar and
// pestle) is drawn for this page. Copy and figures follow the other versions; anything with a
// patient or an order in it is illustrative and labelled so.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Before & after", href: "#before-after" },
  { label: "Product", href: "#product" },
  { label: "Safeguards", href: "#safeguards" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies", note: "503A and 503B" },
  { value: "5,000+", label: "product SKUs", note: "in one catalog" },
  { value: "1,250+", label: "clinics", note: "ordering on ScriptLinkRx" },
  { value: "50", label: "states and DC", note: "covered by partner licenses" },
];

const wheel = ["state-licensure filter", "e-prescribing", "503A patient cart", "503B office cart", "prices before you order", "clinic-pay checkout", "patient payment link", "order tracking", "refill reminders", "records for audits"];

const firstSteps = [
  { id: "demo", tab: "Book a demo", line: "book a demo", note: "a walkthrough of the catalog, the order form and tracking", href: "?view=request-demo", cta: "Book" },
  { id: "register", tab: "Register", line: "register your practice", note: "business and prescriber details, nothing to install", href: "?view=register", cta: "Register" },
  { id: "catalog", tab: "Browse the catalog", line: "view the catalog", note: "5,000+ products from 17 partner pharmacies", href: "?view=sales-catalog", cta: "Browse" },
];

const changes = [
  ["A separate login for every pharmacy", "1 login for 17 partner pharmacies"],
  ["Prescriptions sent by fax", "E-prescribing inside the order"],
  ["State licensure checked by hand", "A catalog filtered to the patient’s state"],
  ["Prices compared across open tabs", "Each pharmacy’s price before you order"],
  ["Phone calls to chase order status", "Live tracking on your dashboard"],
  ["Payments collected on the side", "Clinic-pay or a secure patient link"],
];

type Line = { k: "cmd" | "ok" | "off" | "now" | "todo" | "note"; text: string; aside?: string };
const demos: { id: string; label: string; title: string; lines: Line[] }[] = [
  { id: "catalog", label: "catalog", title: "Catalog · filtered by state", lines: [
    { k: "cmd", text: "New order for Example Patient", aside: "ships to Texas" },
    { k: "note", text: "Searching 5,000+ products across 17 partner pharmacies" },
    { k: "ok", text: "Pharmacy A", aside: "licensed in TX · shown" },
    { k: "ok", text: "Pharmacy B", aside: "licensed in TX · shown" },
    { k: "off", text: "Pharmacy C", aside: "not licensed in TX · hidden" },
    { k: "note", text: "Each pharmacy’s price is on the product before you order" },
  ] },
  { id: "prescribe", label: "prescribe", title: "New order · 503A patient-specific", lines: [
    { k: "cmd", text: "Build the order", aside: "prescriber, patient, product" },
    { k: "ok", text: "Prescriber", aside: "signed" },
    { k: "ok", text: "Patient", aside: "Example Patient" },
    { k: "ok", text: "Product", aside: "Testosterone Cypionate" },
    { k: "ok", text: "Sent to Pharmacy A", aside: "in under a minute, no faxes" },
  ] },
  { id: "checkout", label: "checkout", title: "Checkout · who pays", lines: [
    { k: "cmd", text: "Choose who pays" },
    { k: "now", text: "Clinic pays", aside: "you bill the patient yourself" },
    { k: "todo", text: "Patient pays", aside: "through a secure payment link" },
    { k: "ok", text: "Receipt", aside: "kept with the order" },
  ] },
  { id: "track", label: "track", title: "Order status · live", lines: [
    { k: "cmd", text: "Order for Example Patient" },
    { k: "ok", text: "Submitted" },
    { k: "ok", text: "Pharmacy review", aside: "the pharmacy reviews the prescription" },
    { k: "now", text: "Compounding" },
    { k: "todo", text: "Shipped", aside: "live tracking on your dashboard" },
    { k: "todo", text: "Delivered", aside: "confirmation sent automatically" },
  ] },
  { id: "refills", label: "refills", title: "Patient record · refills", lines: [
    { k: "cmd", text: "Open Example Patient’s record" },
    { k: "ok", text: "Delivery confirmation", aside: "sent automatically" },
    { k: "ok", text: "Refill reminder", aside: "sent automatically" },
    { k: "now", text: "Refill", aside: "ordered from the same record" },
  ] },
  { id: "records", label: "records", title: "Order record · kept for you", lines: [
    { k: "cmd", text: "Order record for Example Patient" },
    { k: "ok", text: "Directions" }, { k: "ok", text: "Reason to compound" }, { k: "ok", text: "Clinical notes" },
    { k: "ok", text: "Prescription records" }, { k: "ok", text: "Receipts and order history" },
    { k: "note", text: "Retained per patient and per business for audit and board inquiries" },
  ] },
];
const DEMO_MS = 6000;

const features: { icon: LucideIcon; title: string; text: string; tag: string }[] = [
  { icon: MapPin, title: "State-licensure filter", text: "The catalog only shows products from pharmacies licensed to ship to the patient’s state.", tag: "by patient state" },
  { icon: PenLine, title: "E-prescribing", text: "Prescriber, patient and product in one order. No paperwork, no faxes.", tag: "no fax" },
  { icon: UserRound, title: "503A patient orders", text: "Patient-specific prescriptions compounded by a state-licensed pharmacy.", tag: "503A" },
  { icon: Building2, title: "503B office-use orders", text: "Office-use stock from FDA-registered outsourcing facilities, after you enroll with the facility.", tag: "503B" },
  { icon: Tag, title: "Prices before you order", text: "Each pharmacy’s price is on the product before checkout.", tag: "price in view" },
  { icon: CreditCard, title: "Clinic-pay or patient-pay", text: "Pay as the clinic and bill the patient yourself, or send a secure payment link.", tag: "two ways to pay" },
  { icon: Truck, title: "Order tracking", text: "Pharmacy review, compounding and shipment in one list, with live tracking.", tag: "live status" },
  { icon: FolderLock, title: "Records and refills", text: "Records kept per patient and per business. Refills from the same record.", tag: "per patient" },
];

const safeguards = [
  { kicker: "Prescriber", title: "A licensed prescriber signs", text: "Every prescription is signed by a licensed prescriber for an identified patient. The clinical decision stays with your practice.",
    rows: [["Patient", "identified", "code"], ["Prescription", "signed", "code"], ["Controlled substances", "DEA registration", "mute"], ["Clinical decision", "Your practice", ""]] },
  { kicker: "Catalog", title: "The catalog filters by state licensure", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state.",
    rows: [["Licensed for the state", "shown", "code"], ["Not licensed for the state", "hidden", "mute"], ["Based on", "Each pharmacy’s recorded licenses", ""], ["Partner coverage", "50 states and DC", ""]] },
  { kicker: "Pharmacy", title: "The pharmacy reviews every prescription", text: "An independently licensed pharmacy or outsourcing facility reviews each prescription before it compounds and dispenses.",
    rows: [["503A", "state-licensed pharmacy", "code"], ["503B", "FDA-registered facility", "code"], ["Review", "Every prescription", ""], ["Compliance", "Its own responsibility", ""]] },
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
  { label: "Product", links: [{ label: "Before & after", href: "#before-after" }, { label: "What’s included", href: "#product" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Guides", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "Guides for clinics", href: `${SITE}/blog` }] },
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

/* ---------- Mascot: a mortar with its pestle, drawn for this page ---------- */

type MascotProps = { mood?: "happy" | "worried"; wave?: boolean; className?: string; x?: number; y?: number; width?: number; height?: number };
function Mascot({ mood = "happy", wave = false, className = "", ...box }: MascotProps) {
  return <svg className={`dno-mascot ${className}`} viewBox="0 0 120 132" aria-hidden="true" focusable="false" data-mood={mood} {...box}>
    <ellipse className="dno-m-shadow" cx="60" cy="125" rx="32" ry="4" />
    <path className="dno-m-arm" d="M20 78c-9 0-14 6-13 14" />
    <circle className="dno-m-hand" cx="7" cy="94" r="4.5" />
    <g className={wave ? "dno-m-wave" : undefined}>
      <path className="dno-m-arm" d={wave ? "M100 77c10-3 15-12 14-23" : "M100 78c9 0 14 6 13 14"} />
      <circle className="dno-m-hand" cx={wave ? 114 : 113} cy={wave ? 52 : 94} r="4.5" />
    </g>
    <ellipse className="dno-m-foot" cx="45" cy="117" rx="9" ry="5" />
    <ellipse className="dno-m-foot" cx="75" cy="117" rx="9" ry="5" />
    <ellipse className="dno-m-rim" cx="60" cy="50" rx="44" ry="11" />
    <ellipse className="dno-m-hole" cx="60" cy="50" rx="36" ry="6.5" />
    <rect className="dno-m-pestle" x="66" y="4" width="13" height="50" rx="6.5" transform="rotate(22 72 50)" />
    <path className="dno-m-body" d="M16 50c0 40 18 62 44 62s44-22 44-62a44 11 0 0 1-88 0z" />
    <g className="dno-m-eyes">
      <ellipse cx="46" cy="76" rx="4.4" ry="5.6" /><ellipse cx="74" cy="76" rx="4.4" ry="5.6" />
      <circle className="dno-m-glint" cx="47.6" cy="73.8" r="1.5" /><circle className="dno-m-glint" cx="75.6" cy="73.8" r="1.5" />
    </g>
    <ellipse className="dno-m-cheek" cx="35" cy="86" rx="6" ry="3.4" /><ellipse className="dno-m-cheek" cx="85" cy="86" rx="6" ry="3.4" />
    {mood === "worried" ? <>
      <path className="dno-m-line" d="M39 67l11-4M81 67l-11-4M53 93c4-4 10-4 14 0" />
      <path className="dno-m-drop" d="M100 57c3 5 4 8 1 10s-6-1-4-4z" />
    </> : <path className="dno-m-line" d="M52 87c4 5 12 5 16 0" />}
    <text className="dno-m-rx" x="60" y="105" textAnchor="middle">Rx</text>
  </svg>;
}

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="dno-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Cta({ href, tone = "dark", arrow = true, children }: { href: string; tone?: "dark" | "light" | "green"; arrow?: boolean; children: ReactNode }) {
  return <a className={`dno-btn dno-btn-${tone}`} href={href}>{children}{arrow && <ArrowRight size={17} aria-hidden="true" />}</a>;
}

function Heading({ id, kicker, title, children, center = false }: { id: string; kicker?: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return <div className={`dno-head${center ? " dno-head-center" : ""}`}>
    {kicker && <p className="dno-kicker">{kicker}</p>}
    <h2 id={id}>{title}</h2>
    {children && <div className="dno-sub">{children}</div>}
  </div>;
}

/* ---------- Hero: soft moving stripes on the one canvas ---------- */

function HeroCanvas({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const colors = ["#d6ffe9", "#e0f0ff", "#b0ffd4", "#f0f7ff", "#c8f7dd", "#d9e8ff"];
    let width = 0, height = 0, frame = 0, visible = true;
    const start = performance.now();
    const draw = (now: number) => {
      const t = reduced ? 0 : (now - start) / 1000;
      context.clearRect(0, 0, width, height);
      const band = Math.max(64, width / 10), skew = height * 0.6;
      const count = Math.ceil((width + skew) / band) + 2;
      for (let i = 0; i < count; i++) {
        const x = ((i * band + t * 16) % (count * band)) - band;
        context.globalAlpha = 0.7 + 0.3 * Math.sin(t * 0.5 + i * 1.3);
        context.fillStyle = colors[i % colors.length];
        context.beginPath();
        context.moveTo(x, 0); context.lineTo(x + band, 0); context.lineTo(x + band - skew, height); context.lineTo(x - skew, height);
        context.closePath(); context.fill();
      }
    };
    const loop = (now: number) => { draw(now); frame = visible && !document.hidden && !reduced ? window.requestAnimationFrame(loop) : 0; };
    const resume = () => { if (!frame && visible && !document.hidden && !reduced) frame = window.requestAnimationFrame(loop); };
    const resize = () => {
      // Drawn at half resolution: the canvas is blurred anyway, and this keeps each frame cheap.
      const rect = canvas.getBoundingClientRect(), ratio = 0.5;
      width = rect.width; height = rect.height;
      canvas.width = Math.max(1, Math.round(width * ratio)); canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now());
    };
    const sizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); });
    sizeObserver.observe(canvas); viewObserver.observe(canvas);
    document.addEventListener("visibilitychange", resume);
    resize(); resume();
    return () => { sizeObserver.disconnect(); viewObserver.disconnect(); document.removeEventListener("visibilitychange", resume); if (frame) window.cancelAnimationFrame(frame); };
  }, [reduced]);
  return <div className="dno-hero-bg" aria-hidden="true"><canvas ref={ref} /></div>;
}

// Rolling list of what comes built in. Rows keep their key while they move, so each one slides.
function ToolWheel({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLDivElement>();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (reduced || !active) return;
    const timer = window.setInterval(() => setCount(value => value + 1), 1900);
    return () => window.clearInterval(timer);
  }, [reduced, active]);
  const rows = reduced ? wheel.map((_, index) => index) : Array.from({ length: 9 }, (_, index) => count - 4 + index);
  return <div ref={ref} className="dno-wheel" data-static={reduced}>
    <p className="dno-sr">Built into every account: {wheel.join(", ")}.</p>
    <ul aria-hidden="true">
      {rows.map(key => {
        const item = wheel[((key % wheel.length) + wheel.length) % wheel.length];
        const on = reduced || key === count;
        return <li key={key} data-on={on} style={{ "--dno-row": reduced ? 0 : key - count } as CSSProperties}>
          <span className="dno-wheel-tick"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg></span>{item}
        </li>;
      })}
    </ul>
  </div>;
}

// The one-line "install": the first step of onboarding, with a link that can be copied.
function FirstStep() {
  const [tab, setTab] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = firstSteps[tab];
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(new URL(step.href, window.location.href).toString()); setCopied(step.id); }
    catch { setCopied("fail"); }
  };
  const move = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + firstSteps.length) % firstSteps.length;
    setTab(next); tabs.current[next]?.focus();
  };
  return <div className="dno-step">
    <div className="dno-step-head">
      <h2 id="dno-step-title">Start in one step <span>Step 1</span></h2>
      <a href="#start">How onboarding works</a>
    </div>
    <div className="dno-step-wrap">
      <Mascot className="dno-step-peek" />
      <div className="dno-term">
        <div className="dno-term-tabs" role="tablist" aria-labelledby="dno-step-title">
          {firstSteps.map((item, index) => <button key={item.id} ref={element => { tabs.current[index] = element; }} id={`dno-term-tab-${item.id}`} type="button" role="tab" aria-selected={index === tab} aria-controls="dno-term-panel" tabIndex={index === tab ? 0 : -1} onClick={() => setTab(index)} onKeyDown={event => move(event, index)}>{item.tab}</button>)}
        </div>
        <div id="dno-term-panel" className="dno-term-line" role="tabpanel" aria-labelledby={`dno-term-tab-${step.id}`}>
          <p><span className="dno-prompt" aria-hidden="true">›</span><code>{step.line}</code><em>{step.note}</em></p>
          <button type="button" className="dno-copy" onClick={copy} aria-label={`Copy the link to ${step.tab.toLowerCase()}`}>{copied === step.id ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}</button>
          <a className="dno-go" href={step.href}>{step.cta}<ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
    <p className="dno-step-foot">Ordering opens once your account is activated.</p>
    <p className="dno-sr" aria-live="polite">{copied === "fail" ? "Copying is not available here. Use the link next to the copy button." : copied ? "Link copied." : ""}</p>
  </div>;
}

/* ---------- Before / after ---------- */

function BeforeScene() {
  return <div className="dno-scene dno-scene-before" aria-hidden="true">
    <div className="dno-b dno-b-portal">
      <p className="dno-b-head"><KeyRound size={13} />Pharmacy A portal<em>Login 1 of 17</em></p>
      <span className="dno-b-field">Username</span>
      <span className="dno-b-field">Password <b>••••••</b></span>
      <span className="dno-b-btn">Log in</span>
    </div>
    <div className="dno-b dno-b-fax">
      <p className="dno-b-head"><Printer size={13} />Fax · prescription<em>p. 1 of 2</em></p>
      <i /><i /><i /><i />
      <span className="dno-b-stamp">Sent. Did it arrive?</span>
    </div>
    <div className="dno-b dno-b-note"><strong>Licensed in Texas?</strong>Check Pharmacy C by hand before ordering</div>
    <div className="dno-b dno-b-call"><Phone size={16} /><div><strong>Calling Pharmacy B</strong><span>Where is the order?</span></div><em>On hold</em></div>
    <div className="dno-b dno-b-tabs">
      <p><span><i>Portal </i>A</span><span><i>Portal </i>B</span><span data-on="true"><i>Portal </i>C</span></p>
      <strong>Same product, three prices</strong><span>Compared by switching tabs</span>
    </div>
    <div className="dno-b dno-b-buddy"><Mascot mood="worried" /><p>Which portal was this order in?</p></div>
  </div>;
}

function AfterScene() {
  return <div className="dno-scene dno-scene-after" aria-hidden="true">
    <div className="dno-a-window">
      <p className="dno-a-bar"><i /><i /><i /><span><img src={landingAsset("new_logo.svg")} width="14" height="11" alt="" />New order</span><em>503A · patient-specific</em></p>
      <div className="dno-a-body">
        <div>
          <p className="dno-a-label">Patient</p>
          <p className="dno-a-patient"><b>EP</b><span><strong>Example Patient</strong><small>Ships to Texas</small></span></p>
          <p className="dno-a-label"><MapPin size={12} />Catalog · licensed in TX</p>
          <ul className="dno-a-rows">
            <li><b>A</b>Pharmacy A<em><Check size={12} />Shown</em></li>
            <li><b>B</b>Pharmacy B<em><Check size={12} />Shown</em></li>
            <li data-off="true"><b>C</b>Pharmacy C<em><Minus size={12} />Hidden</em></li>
          </ul>
          <p className="dno-a-chip"><Tag size={13} />Price shown before you order</p>
        </div>
        <div>
          <p className="dno-a-label">Prescriber</p>
          <svg className="dno-a-sign" viewBox="0 0 200 40"><path d="M6 30c10-16 18-22 22-18s-8 20-2 20 14-20 20-18-4 16 2 16 10-11 16-11 2 9 8 9 12-7 20-7 10 5 18 5 16-4 26-6" /></svg>
          <p className="dno-a-chip dno-a-ok"><Check size={13} />Signed and sent, no fax</p>
          <p className="dno-a-label">Tracking</p>
          <ol className="dno-a-track"><li data-state="done">Review</li><li data-state="now">Compounding</li><li>Shipped</li><li>Delivered</li></ol>
          <p className="dno-a-pay"><span data-on="true">Clinic pays</span><span>Patient link</span></p>
        </div>
      </div>
    </div>
    <div className="dno-a-buddy"><Mascot wave /><p>One login. 17 pharmacies.</p></div>
  </div>;
}

function Compare({ reduced }: { reduced: boolean }) {
  const [split, setSplit] = useState(50);
  const [glide, setGlide] = useState(false);
  const [ref, active] = useOnScreen<HTMLDivElement>(0.5);
  const stage = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const played = useRef(false);
  const drag = useRef<{ id: number; mouse: boolean } | null>(null);

  // A one-time nudge shows the handle moves, unless the visitor got there first.
  useEffect(() => {
    if (reduced || !active || touched.current || played.current) return;
    setGlide(true);
    const timers = ([[400, 76], [1500, 24], [2600, 50]] as const).map(([delay, value]) => window.setTimeout(() => { if (!touched.current) setSplit(value); }, delay));
    const end = window.setTimeout(() => { played.current = true; setGlide(false); }, 3500);
    return () => { timers.forEach(timer => window.clearTimeout(timer)); window.clearTimeout(end); };
  }, [active, reduced]);

  const set = (value: number) => setSplit(Math.round(Math.max(0, Math.min(100, value))));
  const takeOver = () => { touched.current = true; setGlide(false); };
  const fromPointer = (x: number) => { const rect = stage.current?.getBoundingClientRect(); if (rect?.width) set(((x - rect.left) / rect.width) * 100); };
  const down = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    takeOver();
    drag.current = { id: event.pointerId, mouse: event.pointerType === "mouse" };
    event.currentTarget.setPointerCapture(event.pointerId);
    if (drag.current.mouse) fromPointer(event.clientX);
  };
  const moveTo = (event: ReactPointerEvent<HTMLDivElement>) => { if (drag.current?.id === event.pointerId) fromPointer(event.clientX); };
  const up = () => { drag.current = null; };
  const key = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, number> = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5, PageDown: -20, PageUp: 20 };
    const next = event.key === "Home" ? 0 : event.key === "End" ? 100 : event.key in steps ? split + steps[event.key] : null;
    if (next === null) return;
    event.preventDefault(); takeOver(); set(next);
  };
  const jump = (value: number) => { takeOver(); set(value); };
  const edge = split <= 12 ? "after" : split >= 88 ? "before" : "middle";

  return <div ref={ref} className="dno-compare" data-glide={glide} data-edge={edge} style={{ "--dno-split": split } as CSSProperties}>
    <div ref={stage} className="dno-compare-stage" onPointerDown={down} onPointerMove={moveTo} onPointerUp={up} onPointerCancel={up}>
      <BeforeScene />
      <AfterScene />
      <span className="dno-compare-tag dno-compare-tag-before" aria-hidden="true">Today</span>
      <span className="dno-compare-tag dno-compare-tag-after" aria-hidden="true">With ScriptLinkRx</span>
      <div className="dno-handle" role="slider" tabIndex={0} aria-label="Compare ordering today with ordering in ScriptLinkRx" aria-valuemin={0} aria-valuemax={100} aria-valuenow={split} aria-valuetext={`${split}% today, ${100 - split}% with ScriptLinkRx`} onKeyDown={key}>
        <span><ChevronsLeftRight size={18} aria-hidden="true" /></span>
      </div>
    </div>
    <div className="dno-compare-bar">
      <div role="group" aria-label="Show">
        <button type="button" aria-pressed={split === 100} onClick={() => jump(100)}>Today</button>
        <button type="button" aria-pressed={split === 50} onClick={() => jump(50)}>Side by side</button>
        <button type="button" aria-pressed={split === 0} onClick={() => jump(0)}>With ScriptLinkRx</button>
      </div>
      <p>Drag the handle or use the arrow keys. Illustrative: pharmacies, patients and orders are fictional.</p>
    </div>
  </div>;
}

/* ---------- Product: a tabbed walk through one order ---------- */

function Demo({ reduced }: { reduced: boolean }) {
  const [tab, setTab] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, active] = useOnScreen<HTMLDivElement>(0.4);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    if (reduced || !auto || !active) return;
    const timer = window.setTimeout(() => setTab(current => (current + 1) % demos.length), DEMO_MS);
    return () => window.clearTimeout(timer);
  }, [tab, auto, active, reduced]);
  const choose = (index: number, focus = false) => { setAuto(false); setTab(index); if (focus) tabs.current[index]?.focus(); };
  const move = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = ["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : ["ArrowUp", "ArrowLeft"].includes(event.key) ? -1 : 0;
    if (event.key === "Home" || event.key === "End") { event.preventDefault(); choose(event.key === "Home" ? 0 : demos.length - 1, true); }
    else if (delta) { event.preventDefault(); choose((index + delta + demos.length) % demos.length, true); }
  };
  const demo = demos[tab];
  const glyph = (kind: Line["k"]) => kind === "cmd" ? "›" : kind === "ok" ? <Check size={14} /> : kind === "off" ? <Minus size={14} /> : kind === "now" ? "●" : kind === "todo" ? "○" : "//";
  return <div ref={ref} className="dno-demo" onPointerDown={() => setAuto(false)}>
    <div className="dno-demo-tabs" role="tablist" aria-label="Steps in one order">
      {demos.map((item, index) => <button key={item.id} ref={element => { tabs.current[index] = element; }} id={`dno-demo-tab-${item.id}`} type="button" role="tab" aria-selected={index === tab} aria-controls="dno-demo-panel" tabIndex={index === tab ? 0 : -1} onClick={() => choose(index)} onKeyDown={event => move(event, index)}>
        {item.label}{index === tab && auto && active && !reduced && <i className="dno-demo-progress" key={tab} style={{ animationDuration: `${DEMO_MS}ms` }} aria-hidden="true" />}
      </button>)}
    </div>
    <div id="dno-demo-panel" className="dno-demo-panel" role="tabpanel" aria-labelledby={`dno-demo-tab-${demo.id}`} tabIndex={0}>
      <p className="dno-demo-bar"><i /><i /><i /><span>{demo.title}</span></p>
      <ol key={demo.id} className="dno-demo-lines">
        {demo.lines.map((line, index) => <li key={index} data-k={line.k} style={{ "--dno-n": index } as CSSProperties}><span aria-hidden="true">{glyph(line.k)}</span><strong>{line.text}</strong>{line.aside && <em>{line.aside}</em>}</li>)}
      </ol>
      <p className="dno-demo-foot">Illustrative preview. Patients, pharmacies and orders are fictional.</p>
    </div>
  </div>;
}

/* ---------- Closing scene ---------- */

function DeskScene() {
  return <svg className="dno-desk" viewBox="0 0 480 340" aria-hidden="true">
    <defs><clipPath id="dno-desk-window"><rect x="36" y="22" width="190" height="138" rx="8" /></clipPath></defs>
    <rect className="dno-d-wall" x="0" y="0" width="480" height="340" />
    <g clipPath="url(#dno-desk-window)">
      <rect className="dno-d-sky" x="36" y="22" width="190" height="138" />
      <circle className="dno-d-sun" cx="184" cy="62" r="17" />
      <g className="dno-d-clouds">
        <path d="M48 96a14 14 0 0 1 26-6 11 11 0 0 1 18 10H48z" /><path d="M120 128a12 12 0 0 1 22-5 9 9 0 0 1 15 8h-37z" />
        <path d="M238 96a14 14 0 0 1 26-6 11 11 0 0 1 18 10h-44z" /><path d="M310 128a12 12 0 0 1 22-5 9 9 0 0 1 15 8h-37z" />
      </g>
    </g>
    <rect className="dno-d-frame" x="36" y="22" width="190" height="138" rx="8" />
    <path className="dno-d-frame" d="M131 22v138M36 91h190" />
    <path className="dno-d-shelf" d="M300 104h140" />
    <path className="dno-d-leaf" d="M352 88c-14-10-16-30-6-40 6 12 8 26 6 40zm6 0c4-16 16-26 30-26-4 14-16 24-30 26zm-5 1c-10-6-26-6-34 2 10 6 24 6 34-2z" />
    <rect className="dno-d-pot" x="340" y="86" width="28" height="18" rx="3" />
    <rect className="dno-d-desk" x="10" y="262" width="460" height="12" rx="4" />
    <path className="dno-d-leg" d="M40 274v66M440 274v66" />
    <rect className="dno-d-box" x="28" y="202" width="86" height="60" rx="4" />
    <path className="dno-d-tape" d="M28 220h86M71 202v18" />
    <rect className="dno-d-label" x="42" y="232" width="40" height="18" rx="2" />
    <text className="dno-d-rx" x="62" y="245" textAnchor="middle">Rx</text>
    <path className="dno-d-mug" d="M122 236h22v22a4 4 0 0 1-4 4h-14a4 4 0 0 1-4-4z" />
    <path className="dno-d-handle" d="M144 242h4a5 5 0 0 1 0 10h-4" />
    <path className="dno-d-steam" d="M128 228c-4-6 4-8 0-14M138 228c-4-6 4-8 0-14" />
    <rect className="dno-d-screen" x="172" y="170" width="132" height="88" rx="6" />
    <path className="dno-d-base" d="M160 262h156l-8-5H168z" />
    <circle className="dno-d-ok" cx="238" cy="203" r="16" />
    <path className="dno-d-tick" d="M230 203l6 6 11-12" />
    <path className="dno-d-lines" d="M206 232h64M216 243h44" />
    <Mascot x={326} y={148} width={112} height={123} wave />
  </svg>;
}

/* ---------- Page ---------- */

export function DenoLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1101px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <header className="dno-header">
      <div className="dno-container dno-header-row">
        <Brand />
        <nav className="dno-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="dno-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="dno-login" href="?view=login">Log in</a>
          <a className="dno-btn dno-btn-dark dno-btn-small dno-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="dno-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="dno-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}</button>
        </div>
      </div>
      {menuOpen && <nav id="dno-mobile-nav" className="dno-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="dno-btn dno-btn-dark" href="?view=request-demo">Book a demo</a>
        <a className="dno-btn dno-btn-light" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="dno-hero" aria-labelledby="dno-hero-title">
      <HeroCanvas reduced={reduced} />
      <div className="dno-container dno-hero-grid">
        <div className="dno-hero-copy">
          <a className="dno-badge" href="#sourcing"><span>503A + 503B</span><b>Patient and office-use orders, one account</b><i aria-hidden="true">→</i></a>
          <h1 id="dno-hero-title">Your compounding orders, minus the portals</h1>
          <div className="dno-sub">
            <p>ScriptLinkRx is one account for ordering from licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities, with e-prescribing, payments and tracking built right in.</p>
            <p><strong>One login for 17 partner pharmacies. No faxes, no licensure lookups by hand.</strong></p>
          </div>
          <div className="dno-actions"><Cta href="?view=request-demo">Book a demo</Cta><Cta href="?view=sales-catalog" tone="light" arrow={false}>View the catalog</Cta></div>
        </div>
        <div className="dno-hero-art">
          <ToolWheel reduced={reduced} />
          <div className="dno-hero-buddy"><p>All built in</p><Mascot wave /></div>
        </div>
      </div>
      <div className="dno-container"><FirstStep /></div>
    </section>

    <section id="before-after" className="dno-section dno-section-paper" aria-labelledby="dno-compare-title">
      <div className="dno-container">
        <Heading id="dno-compare-title" kicker="before / after" title="Keep your practice. Lose the portal problems." center>
          <p>Drag the handle across one order. On the left, ordering when every pharmacy has its own portal, fax line and phone queue. On the right, the same order from one ScriptLinkRx account.</p>
        </Heading>
        <Compare reduced={reduced} />
        <div className="dno-swap">
          <div className="dno-swap-copy">
            <h3>Your prescribers still prescribe. Licensed pharmacies still compound.</h3>
            <p>What changes is everything in between. Register online with your business and prescriber details; there is nothing to install.</p>
            <Cta href="?view=request-demo" tone="green">See it in a demo</Cta>
          </div>
          <div className="dno-card dno-diff">
            <p className="dno-tag">What changes</p>
            <ul>{changes.map(([before, after]) => <li key={before}><del><span className="dno-sr">Before: </span>{before}</del><ins><span className="dno-sr">After: </span>{after}</ins></li>)}</ul>
          </div>
        </div>
      </div>
    </section>

    <section id="product" className="dno-section dno-section-sky" aria-labelledby="dno-product-title">
      <div className="dno-container">
        <Heading id="dno-product-title" title="Everything included, nothing to stitch together" center>
          <p>Catalog, e-prescribing, checkout, tracking and records come with every account, for patient prescriptions and office-use stock alike. <strong>Stop switching portals; start ordering.</strong></p>
        </Heading>
        <ul className="dno-pills" aria-label="Included in every account">{wheel.map(item => <li key={item}>{item}</li>)}</ul>
        <Demo reduced={reduced} />
        <div className="dno-features">
          {features.map(item => <article key={item.title} className="dno-card dno-feature">
            <span className="dno-feature-icon"><item.icon size={18} aria-hidden="true" /></span>
            <h3>{item.title}</h3><p>{item.text}</p><code>{item.tag}</code>
          </article>)}
        </div>
      </div>
    </section>

    <section id="roles" className="dno-section" aria-labelledby="dno-roles-title">
      <div className="dno-container">
        <Heading id="dno-roles-title" kicker="who does what" title={<>Not a pharmacy. Not a prescriber. The platform in between.</>}>
          <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
        </Heading>
        <div className="dno-roles">
          <article className="dno-card"><span className="dno-role-icon"><Stethoscope size={19} aria-hidden="true" /></span><p className="dno-mono-kicker">You</p><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="dno-card dno-role-us"><span className="dno-role-icon"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /></span><p className="dno-mono-kicker">Us</p><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul><Mascot className="dno-role-mascot" /></article>
          <article className="dno-card"><span className="dno-role-icon"><ShieldCheck size={19} aria-hidden="true" /></span><p className="dno-mono-kicker">Them</p><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="safeguards" className="dno-section dno-section-paper" aria-labelledby="dno-safe-title">
      <div className="dno-container">
        <Heading id="dno-safe-title" kicker="safeguards" title="Three safeguards behind every prescription" center>
          <p>Each check belongs to a different party: the prescriber, the catalog and the pharmacy.</p>
        </Heading>
        <ol className="dno-safe">
          {safeguards.map((item, index) => <li key={item.title} className="dno-card">
            <div className="dno-safe-top">
              <p><span className="dno-num">{index + 1}</span><span className="dno-mono-kicker">{item.kicker}</span></p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
            <dl>{item.rows.map(([term, value, style]) => <div key={term}><dt>{term}</dt><dd>{style ? <code data-tone={style}>{value}</code> : value}</dd></div>)}</dl>
          </li>)}
        </ol>
        <div className="dno-legit"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p><strong>ScriptLinkRx is LegitScript certified.</strong> Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance.</p></div>
      </div>
    </section>

    <section id="sourcing" className="dno-section" aria-labelledby="dno-sourcing-title">
      <div className="dno-container dno-sourcing">
        <Heading id="dno-sourcing-title" kicker="503A & 503B" title="503A for your patients. 503B for your practice.">
          <p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</p>
        </Heading>
        <div className="dno-table-wrap">
          <table className="dno-table">
            <caption className="dno-sr">503A and 503B ordering compared</caption>
            <thead><tr><th scope="col"><span className="dno-sr">Detail</span></th><th scope="col"><UserRound size={15} aria-hidden="true" />503A · patient</th><th scope="col"><Building2 size={15} aria-hidden="true" />503B · office</th></tr></thead>
            <tbody>
              <tr><th scope="row">For</th><td>One named patient</td><td>In-office care</td></tr>
              <tr><th scope="row">Filled by</th><td>State-licensed pharmacy</td><td>FDA-registered outsourcing facility</td></tr>
              <tr><th scope="row">Ships to</th><td>Clinic or patient</td><td>Your practice</td></tr>
              <tr><th scope="row">Cart</th><td><code>patient cart</code></td><td><code>office cart</code></td></tr>
              <tr><th scope="row">First</th><td>A prescriber signs for an identified patient</td><td>Enroll with that facility</td></tr>
              <tr><th scope="row">Guide</th><td><a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering <ArrowUpRight size={14} aria-hidden="true" /></a></td><td><a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering <ArrowUpRight size={14} aria-hidden="true" /></a></td></tr>
            </tbody>
          </table>
          <aside className="dno-callout"><p><strong>Note</strong>Controlled substances can be ordered by prescribers with a DEA registration. The prescriber sends that prescription from their own e-prescribing software; the order page names the pharmacy to send it to.</p></aside>
        </div>
      </div>
    </section>

    <section id="coverage" className="dno-section dno-section-paper" aria-labelledby="dno-coverage-title">
      <div className="dno-container">
        <Heading id="dno-coverage-title" kicker="coverage" title="Your patient’s state decides what you see" center>
          <p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p>
        </Heading>
        <div className="dno-card dno-coverage"><LandingCoverage /></div>
        <p className="dno-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
        <dl className="dno-stats">{facts.map(item => <div key={item.label} className="dno-card"><dt>{item.label}</dt><dd className="dno-stat-value">{item.value}</dd><dd className="dno-stat-note">{item.note}</dd></div>)}</dl>
        <h3 className="dno-logos-title">Filled by partners such as</h3>
        <ul className="dno-logos">{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        <p className="dno-note dno-note-center">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section id="start" className="dno-section" aria-labelledby="dno-start-title">
      <div className="dno-container dno-start">
        <Heading id="dno-start-title" kicker="getting started" title="Up and ordering in three steps">
          <p>Nothing to install. Request a demo for a walkthrough, or register online and complete onboarding.</p>
        </Heading>
        <ol className="dno-steps">
          <li><span className="dno-num">1</span><div><h3>Book a demo</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a href="?view=request-demo">Book a demo <ArrowRight size={15} aria-hidden="true" /></a></div></li>
          <li><span className="dno-num">2</span><div><h3>Register and onboard</h3><p>Register online and complete onboarding with your business and prescriber details.</p><a href="?view=register">Register <ArrowRight size={15} aria-hidden="true" /></a></div></li>
          <li><span className="dno-num">3</span><div><h3>Order once you’re activated</h3><p>Ordering opens once the account is activated. Patient prescriptions and office-use orders, from the same login.</p><a href="?view=sales-catalog">View the catalog <ArrowRight size={15} aria-hidden="true" /></a></div></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="dno-section dno-section-paper" aria-labelledby="dno-faq-title">
      <div className="dno-container dno-faq">
        <div>
          <Heading id="dno-faq-title" kicker="faq" title="Fair questions, straight answers">
            <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
          </Heading>
        </div>
        <div className="dno-card dno-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`dno-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<Plus size={18} aria-hidden="true" /></button></h3>
            <div id={`dno-faq-${index}`} role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="dno-section dno-closing" aria-labelledby="dno-closing-title">
      <div className="dno-container dno-closing-grid">
        <div>
          <h2 id="dno-closing-title">Your next order, minus the portals</h2>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
          <div className="dno-actions"><Cta href="?view=request-demo" tone="green">Book a demo</Cta><Cta href="?view=register" tone="light">Get started</Cta></div>
        </div>
        <div className="dno-closing-art"><DeskScene /></div>
      </div>
    </section>

    <footer className="dno-footer">
      <div className="dno-container">
        <div className="dno-footer-top">
          <div className="dno-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
          {footerGroups.map(group => <div key={group.label}><h2>{group.label}</h2>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="dno-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="dno-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
