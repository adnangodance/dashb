import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUp, Building2, Check, ChevronDown, ClipboardList, CreditCard, FileText, FolderLock, Home, KeyRound, Link2, MapPin, Menu, Package, Phone, Pill, Plus, Printer, RefreshCw, ShieldCheck, Stethoscope, Tag, Truck, UserRound, Users, X, type LucideIcon } from "lucide-react";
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
import "./LandingPageloop.css";

// Laid out after pageloop.ai: a royal-blue hero that fades to white, light-weight headlines, an
// isometric cube of blocks with one yellow piece that drops into the gap, a sticky scroll story
// (the problem, then "Introducing"), and a three-column walkthrough with a sticky mock-up in the
// middle. Here the cube is one order and the yellow piece is the pharmacy licensed in the patient's
// state. Copy and figures follow the live scriptlinkrx.com as used by the other versions.
// Names, orders and the "what you've tried" cards in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#product" },
  { label: "Who does what", href: "#roles" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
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
  { label: "ScriptLinkRx", links: [{ label: "Product", href: "#product" }, { label: "View catalog", href: "?view=sales-catalog" }, { label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "About", href: `${SITE}/about` }, { label: "Request a demo", href: "?view=request-demo" }] },
  { label: "On this page", links: [{ label: "Who does what", href: "#roles" }, { label: "Getting started", href: "#start" }, { label: "Coverage", href: "#coverage" }, { label: "FAQs", href: "#faq" }] },
  { label: "Guides", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
];

/* ---------- Isometric blocks ---------- */

const COS = Math.cos(Math.PI / 6);
type Box = { x: number; y: number; z: number; w: number; d: number; h: number };
type Tone = "blue" | "sky" | "yellow" | "glass";
const tones: Record<Tone, { top: string; left: string; right: string; ink: string; edge: string }> = {
  blue: { top: "#8dbdf6", left: "#3f80e8", right: "#2562d2", ink: "#fff", edge: "#ffffff66" },
  sky: { top: "#b3d5fb", left: "#5b96ee", right: "#3a76de", ink: "#fff", edge: "#ffffff66" },
  yellow: { top: "#fceb93", left: "#f5d555", right: "#e4bd3e", ink: "#4a3a05", edge: "#ffffff80" },
  glass: { top: "#ffffff73", left: "#ffffff40", right: "#ffffff26", ink: "#fff", edge: "#ffffffb3" },
};

function iso(unit: number, x: number, y: number, z: number): [number, number] {
  return [(x - y) * COS * unit, (x + y) * 0.5 * unit - z * unit];
}

// One cuboid drawn as its three visible faces. x runs down-right, y down-left, z up.
function IsoBlock({ box, tone, unit, left, right }: { box: Box; tone: Tone; unit: number; left?: string; right?: string }) {
  const { x, y, z, w, d, h } = box;
  const p = (a: number, b: number, c: number) => iso(unit, a, b, c).map(n => n.toFixed(1)).join(",");
  const color = tones[tone];
  const [lx, ly] = iso(unit, x, y + d, z + h);
  const [rx, ry] = iso(unit, x + w, y + d, z + h);
  const middle = (h * unit) / 2 + 4.5;
  return <g stroke={color.edge} strokeWidth="0.8" strokeLinejoin="round">
    <polygon points={[p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)].join(" ")} fill={color.top} />
    <polygon points={[p(x, y + d, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x, y + d, z)].join(" ")} fill={color.left} />
    <polygon points={[p(x + w, y, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x + w, y, z)].join(" ")} fill={color.right} />
    {left && <text transform={`matrix(${COS.toFixed(3)},0.5,0,1,${lx.toFixed(1)},${ly.toFixed(1)})`} x="11" y={middle} fill={color.ink} stroke="none" className="pl-iso-label">{left}</text>}
    {right && <text transform={`matrix(${COS.toFixed(3)},-0.5,0,1,${rx.toFixed(1)},${ry.toFixed(1)})`} x="11" y={middle} fill={color.ink} stroke="none" className="pl-iso-label">{right}</text>}
  </g>;
}

// Small yellow pieces used as chapter marks and decoration.
const shapes: Record<"bar" | "ell" | "plus" | "pair" | "step", Box[]> = {
  bar: [{ x: 0, y: 0, z: 0, w: 1, d: 2.4, h: 0.7 }],
  ell: [{ x: 0, y: 0, z: 0, w: 1, d: 2, h: 0.7 }, { x: 1, y: 1, z: 0, w: 1, d: 1, h: 0.7 }],
  plus: [{ x: 1, y: 0, z: 0, w: 1, d: 1, h: 0.7 }, { x: 0, y: 1, z: 0, w: 3, d: 1, h: 0.7 }, { x: 1, y: 2, z: 0, w: 1, d: 1, h: 0.7 }],
  pair: [{ x: 0, y: 0, z: 0, w: 1.1, d: 2, h: 0.6 }, { x: 1.5, y: 0.7, z: 0, w: 1.1, d: 2, h: 0.6 }],
  step: [{ x: 0, y: 0, z: 0, w: 2, d: 1, h: 0.7 }, { x: 1, y: 1, z: 0, w: 2, d: 1, h: 0.7 }],
};

function Piece({ shape, size = 64, tone = "yellow", className = "", style }: { shape: keyof typeof shapes; size?: number; tone?: Tone; className?: string; style?: CSSProperties }) {
  const unit = 20;
  const boxes = shapes[shape];
  const corners = boxes.flatMap(b => [iso(unit, b.x, b.y, b.z + b.h), iso(unit, b.x + b.w, b.y, b.z + b.h), iso(unit, b.x, b.y + b.d, b.z + b.h), iso(unit, b.x + b.w, b.y + b.d, b.z), iso(unit, b.x + b.w, b.y, b.z), iso(unit, b.x, b.y + b.d, b.z)]);
  const xs = corners.map(c => c[0]), ys = corners.map(c => c[1]);
  const minX = Math.min(...xs) - 2, minY = Math.min(...ys) - 2, width = Math.max(...xs) - minX + 2, height = Math.max(...ys) - minY + 2;
  return <svg className={`pl-piece ${className}`} style={style} width={size} height={size * height / width} viewBox={`${minX} ${minY} ${width} ${height}`} aria-hidden="true">
    {boxes.map((box, index) => <IsoBlock key={index} box={box} tone={tone} unit={unit} />)}
  </svg>;
}

// Hero: one order as a cube of its parts. The yellow piece is the pharmacy licensed in the patient's state.
function OrderCube() {
  const unit = 50, h = 0.8;
  const base: { box: Box; tone: Tone; left?: string; right?: string }[] = [
    { box: { x: 0, y: 0, z: 0, w: 3, d: 1.5, h }, tone: "blue" },
    { box: { x: 0, y: 1.5, z: 0, w: 1.6, d: 1.5, h }, tone: "blue", left: "Refills" },
    { box: { x: 1.6, y: 1.5, z: 0, w: 1.4, d: 1.5, h }, tone: "blue", left: "Records" },
  ];
  const middle: typeof base = [
    { box: { x: 0, y: 0, z: h, w: 1.5, d: 3, h }, tone: "blue", left: "Tracking" },
    { box: { x: 1.5, y: 0, z: h, w: 1.5, d: 3, h }, tone: "sky", left: "Payment", right: "Prescription" },
  ];
  const top: typeof base = [
    { box: { x: 0, y: 0, z: h * 2, w: 1.5, d: 1.5, h }, tone: "sky" },
    { box: { x: 0, y: 1.5, z: h * 2, w: 1.5, d: 1.5, h }, tone: "blue", left: "Patient" },
  ];
  return <figure className="pl-cube" aria-label="Illustration: an order is built from its parts, and the pharmacy licensed in the patient’s state is the piece that completes it">
    <svg viewBox="-170 -250 340 420" role="presentation">
      <ellipse cx="0" cy="142" rx="150" ry="26" className="pl-cube-shadow" />
      <g className="pl-cube-base">{base.map((item, index) => <IsoBlock key={index} unit={unit} {...item} />)}</g>
      {middle.map((item, index) => <IsoBlock key={index} unit={unit} {...item} />)}
      {top.map((item, index) => <IsoBlock key={index} unit={unit} {...item} />)}
      <IsoBlock unit={unit} box={{ x: 1.5, y: 0, z: h * 2, w: 1.5, d: 1.5, h }} tone="glass" />
      <g className="pl-cube-key"><IsoBlock unit={unit} box={{ x: 1.5, y: 0, z: h * 2, w: 1.5, d: 1.5, h }} tone="yellow" right="Pharmacy" /></g>
      <IsoBlock unit={unit} box={{ x: 1.5, y: 1.5, z: h * 2, w: 1.5, d: 1.5, h }} tone="blue" left="Catalog" right="Price" />
    </svg>
    <p className="pl-tag pl-tag-a"><UserRound size={13} aria-hidden="true" /><span>New order</span>Patient ships to Texas</p>
    <p className="pl-tag pl-tag-b"><MapPin size={13} aria-hidden="true" /><span>Missing piece</span>A pharmacy licensed in TX</p>
    <p className="pl-tag pl-tag-c"><Check size={13} aria-hidden="true" /><span>Matched</span>Order sent, no fax</p>
  </figure>;
}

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

// Scroll progress (0 to 1) through a tall section with a sticky stage; written to --pl-p, and
// returned as a phase index so React only re-renders when the phase changes.
function useStory<T extends HTMLElement>(cuts: number[]) {
  const ref = useRef<T>(null);
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      element.style.setProperty("--pl-p", progress.toFixed(4));
      setPhase(cuts.filter(cut => progress >= cut).length);
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); if (frame) window.cancelAnimationFrame(frame); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [ref, phase] as const;
}

// `active` is true while the element is near the middle of the screen; `seen` latches the first time.
function useActive<T extends Element>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { setActive(entry.isIntersecting); if (entry.isIntersecting) setSeen(true); }, { rootMargin: "-30% 0px -30% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, active, seen] as const;
}

/* ---------- Small parts ---------- */

function Brand({ tone = "ink" }: { tone?: "ink" | "white" | "blue" }) {
  return <a className="pl-brand" data-tone={tone} href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /><span>ScriptLinkRx</span></a>;
}

function Chip({ children }: { children: ReactNode }) {
  return <p className="pl-chip"><Plus size={12} strokeWidth={2.4} aria-hidden="true" />{children}</p>;
}

function Arrowed({ href, children, tone = "white" }: { href: string; children: ReactNode; tone?: "white" | "blue" | "line" }) {
  return <a className={`pl-button pl-button-${tone}`} href={href}>{children}<span className="pl-button-arrow" aria-hidden="true"><ArrowRight size={15} /></span></a>;
}

// Dashed frame with four blue corner dots, as around Pageloop's mock-ups.
function Frame({ children, label }: { children: ReactNode; label: string }) {
  return <div className="pl-frame" role="img" aria-label={label}><i /><i /><i /><i /><div aria-hidden="true">{children}</div></div>;
}

/* ---------- Story: the problem, then the introduction ---------- */

const portals = [
  { ...logos[0], left: 27, top: 14, speed: 1.0 }, { ...logos[1], left: 71, top: 20, speed: 0.6 },
  { ...logos[2], left: 12, top: 29, speed: 0.5 }, { ...logos[3], left: 87, top: 33, speed: 0.9 },
  { ...logos[6], left: 17, top: 67, speed: 0.8 }, { ...logos[7], left: 81, top: 72, speed: 0.5 },
  { ...logos[9], left: 33, top: 81, speed: 1.1 }, { ...logos[8], left: 66, top: 87, speed: 0.7 },
];

const attempts: { icon: LucideIcon; title: string; tag: string; text: string; left: number; top: number }[] = [
  { icon: KeyRound, title: "pharmacy-logins.xlsx", tag: "17 rows", text: "One password for every portal", left: 50, top: 17 },
  { icon: Printer, title: "Fax the prescription", tag: "Manual", text: "Sent. Did it arrive?", left: 13, top: 31 },
  { icon: Phone, title: "Where is the order?", tag: "On hold", text: "Calling the pharmacy again", left: 87, top: 34 },
  { icon: MapPin, title: "Licensed in Texas?", tag: "By hand", text: "Licensure checked per order", left: 22, top: 68 },
  { icon: Tag, title: "Three tabs open", tag: "Comparing", text: "Same product, three portals, three prices", left: 79, top: 70 },
];

function Story() {
  const [ref, phase] = useStory<HTMLElement>([0.38, 0.8]);
  return <section ref={ref} className="pl-story" data-phase={phase} aria-labelledby="pl-story-title">
    <div className="pl-story-stage">
      <div className="pl-story-rails" aria-hidden="true">{portals.map(item => <i key={item.name} style={{ left: `${item.left}%` }} />)}</div>
      <ul className="pl-portals" aria-hidden={phase !== 0}>
        {portals.map(item => <li key={item.name} style={{ left: `${item.left}%`, top: `${item.top}%`, "--pl-speed": item.speed } as CSSProperties}>
          <img src={item.image} alt="" loading="lazy" /><strong>{item.name}</strong><span>Own login</span>
        </li>)}
      </ul>
      <svg className="pl-story-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {attempts.map(item => <path key={item.title} d={`M ${item.left} ${item.top + 4} C ${item.left} 84, 50 74, 50 100`} />)}
      </svg>
      <ul className="pl-attempts" aria-hidden={phase !== 1}>
        {attempts.map((item, index) => <li key={item.title} style={{ left: `${item.left}%`, top: `${item.top}%`, "--pl-n": index } as CSSProperties}>
          <item.icon size={16} strokeWidth={1.7} aria-hidden="true" />
          <strong>{item.title}</strong><span>{item.tag}</span>
          <p>{item.text}</p>
        </li>)}
      </ul>
      <h2 id="pl-story-title" className="pl-story-line" data-on={phase === 0}><span>Your practice orders from</span> 17 pharmacies</h2>
      <p className="pl-story-line" data-on={phase === 1}><span>But every one has its own portal</span><br /><span>&amp;</span> you’ve tried everything</p>
      <p className="pl-story-line pl-story-intro" data-on={phase === 2}>
        <svg width="34" height="96" viewBox="0 0 34 96" aria-hidden="true"><path d="M2 2C6 26 17 30 17 56M32 2C28 26 17 30 17 56M17 2V88" /><circle cx="17" cy="91" r="4" /></svg>
        Introducing <img src={landingAsset("new_logo.svg")} width="42" height="34" alt="" /> ScriptLinkRx
      </p>
    </div>
  </section>;
}

/* ---------- Walkthrough mock-ups (all illustrative) ---------- */

function MockFilter() {
  return <>
    <p className="pl-m-status" style={{ "--pl-d": 0 } as CSSProperties}><MapPin size={14} />Reading patient address <em>Austin, TX…</em></p>
    <div className="pl-m-card" style={{ "--pl-d": 1 } as CSSProperties}>
      <p className="pl-m-head"><ClipboardList size={14} />Catalog<span>Filtered to Texas</span></p>
      <ul className="pl-m-rows">
        <li style={{ "--pl-d": 2 } as CSSProperties}><img src={rush} alt="" /><div><strong>Testosterone Cypionate</strong><small>Rush Pharmacy · licensed in TX</small></div><Check size={14} /></li>
        <li style={{ "--pl-d": 3 } as CSSProperties}><img src={pharmko} alt="" /><div><strong>NAD+ Injection</strong><small>Pharmko · licensed in TX</small></div><Check size={14} /></li>
        <li data-off="true" style={{ "--pl-d": 4 } as CSSProperties}><i /><div><strong>Not licensed in Texas</strong><small>Hidden from this patient’s catalog</small></div></li>
      </ul>
    </div>
  </>;
}

function MockSend() {
  return <>
    <div className="pl-m-card" style={{ "--pl-d": 0 } as CSSProperties}>
      <p className="pl-m-head"><FileText size={14} />New order<span>503A · patient-specific</span></p>
      <dl className="pl-m-form">
        <div style={{ "--pl-d": 1 } as CSSProperties}><dt>Prescriber</dt><dd><Stethoscope size={13} />Signed</dd></div>
        <div style={{ "--pl-d": 2 } as CSSProperties}><dt>Patient</dt><dd>Example Patient · TX</dd></div>
        <div style={{ "--pl-d": 3 } as CSSProperties}><dt>Product</dt><dd>Testosterone Cypionate</dd></div>
        <div style={{ "--pl-d": 4 } as CSSProperties}><dt>Price</dt><dd>Shown before you order</dd></div>
      </dl>
    </div>
    <p className="pl-m-compose" style={{ "--pl-d": 5 } as CSSProperties}><span><b>Send order</b> to the pharmacy</span><i><ArrowUp size={14} /></i></p>
    <p className="pl-m-status pl-m-status-ok" style={{ "--pl-d": 7 } as CSSProperties}><Check size={14} />Sent in under a minute <em>no paperwork, no faxes</em></p>
  </>;
}

function MockCarts({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [tab, setTab] = useState(0);
  useEffect(() => {
    if (!active || reduced) return;
    const timer = window.setInterval(() => setTab(current => 1 - current), 2800);
    return () => window.clearInterval(timer);
  }, [active, reduced]);
  const carts = [
    { tag: "503A", title: "Patient cart", rows: [["For", "One named patient"], ["Filled by", "State-licensed pharmacy"], ["Ships to", "Clinic or patient"]] },
    { tag: "503B", title: "Office cart", rows: [["For", "In-office care"], ["Filled by", "FDA-registered facility"], ["Ships to", "Your practice"]] },
  ];
  return <>
    <p className="pl-m-tabs" style={{ "--pl-d": 0 } as CSSProperties}><span data-on={tab === 0}><UserRound size={13} />Patient · 503A</span><span data-on={tab === 1}><Building2 size={13} />Office · 503B</span></p>
    <div className="pl-m-card" style={{ "--pl-d": 1 } as CSSProperties}>
      <p className="pl-m-head"><Package size={14} />{carts[tab].title}<span>{carts[tab].tag} · kept separate</span></p>
      <dl className="pl-m-form pl-m-form-swap" key={tab}>{carts[tab].rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </>;
}

function MockTrack() {
  const rows = [["Pharmacy review", "Prescription reviewed by the pharmacy"], ["Compounding", "Prepared to the prescription"], ["Shipped", "Live tracking on your dashboard"], ["Delivered", "Confirmation sent automatically"]];
  return <>
    <div className="pl-m-card" style={{ "--pl-d": 0 } as CSSProperties}>
      <p className="pl-m-head"><Truck size={14} />Order · Example Patient<span>Live</span></p>
      <ol className="pl-m-track">{rows.map(([title, text], index) => <li key={title} style={{ "--pl-d": index + 1 } as CSSProperties}><i><Check size={11} /></i><strong>{title}</strong><small>{text}</small></li>)}</ol>
    </div>
    <p className="pl-m-status pl-m-status-ok" style={{ "--pl-d": 6 } as CSSProperties}><RefreshCw size={14} />Refill reminder scheduled <em>same patient record</em></p>
  </>;
}

function Chapter({ shape, title, statement, label, extra, children }: { shape: keyof typeof shapes; title: string; statement: string; label: string; extra: ReactNode; children: (active: boolean) => ReactNode }) {
  const [ref, active, seen] = useActive<HTMLElement>();
  return <article ref={ref} className="pl-chapter" data-seen={seen}>
    <div className="pl-chapter-title"><div><Piece shape={shape} size={58} /><h3>{title}</h3></div></div>
    <div className="pl-chapter-mock"><Frame label={label}>{children(active)}</Frame></div>
    <div className="pl-chapter-copy"><div><p className="pl-statement"><ArrowRight size={18} aria-hidden="true" />{statement}</p><div className="pl-chapter-extra">{extra}</div></div></div>
  </article>;
}

/* ---------- Orders inbox (illustrative) ---------- */

const inbox = [
  { id: "SL-1048", title: "Testosterone Cypionate", who: "Example Patient A", status: "Pharmacy review", tone: "wait", logo: rush },
  { id: "SL-1047", title: "NAD+ Injection", who: "Example Patient B", status: "Compounding", tone: "work", logo: pharmko },
  { id: "SL-1046", title: "Sermorelin", who: "Example Patient C", status: "Shipped", tone: "ship", logo: striker },
  { id: "SL-1045", title: "Office-use order · 503B", who: "Practice stock", status: "Delivered", tone: "done", logo: precision },
  { id: "SL-1044", title: "Refill · Testosterone Cypionate", who: "Example Patient A", status: "Refill reminder sent", tone: "done", logo: rush },
  { id: "SL-1043", title: "Patient payment link", who: "Example Patient D", status: "Awaiting payment", tone: "wait", logo: thesis },
  { id: "SL-1042", title: "NAD+ Injection", who: "Example Patient E", status: "Delivered", tone: "done", logo: pharmko },
];
const sidebar: [LucideIcon, string, string?][] = [[Home, "Home"], [ClipboardList, "Catalog"], [Package, "Orders", "23"], [Users, "Patients"], [Pill, "Pharmacies", "17"], [FolderLock, "Records"]];

function Inbox() {
  return <figure className="pl-inbox" aria-label="Illustrative preview of the orders list in ScriptLinkRx">
    <div className="pl-inbox-side" aria-hidden="true">
      <p><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />ScriptLinkRx</p>
      <span className="pl-inbox-new"><Plus size={13} />New order</span>
      <ul>{sidebar.map(([Icon, label, count]) => <li key={label} data-on={label === "Orders"}><Icon size={14} strokeWidth={1.7} />{label}{count && <em>{count}</em>}</li>)}</ul>
    </div>
    <div className="pl-inbox-main" aria-hidden="true">
      <p className="pl-inbox-title">Orders</p>
      <p className="pl-inbox-tabs"><span data-on="true">Open <em>12</em></span><span>Shipped <em>6</em></span><span>Delivered <em>5</em></span><span>503B</span></p>
      <table>
        <thead><tr><th>ID</th><th>Order</th><th>For</th><th>Status</th><th>Pharmacy</th></tr></thead>
        <tbody>{inbox.map(row => <tr key={row.id}><td>{row.id}</td><td>{row.title}</td><td>{row.who}</td><td><span data-tone={row.tone}>{row.status}</span></td><td><img src={row.logo} alt="" loading="lazy" /></td></tr>)}</tbody>
      </table>
    </div>
  </figure>;
}

/* ---------- Page ---------- */

export function PageloopLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 921px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <header className="pl-header" data-solid={solid || menuOpen}>
      <div className="pl-container pl-header-row">
        <Brand tone={solid || menuOpen ? "ink" : "white"} />
        <nav className="pl-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="pl-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="pl-button pl-button-small pl-button-line pl-header-login" href="?view=login">Log in</a>
          <a className="pl-button pl-button-small pl-button-flip pl-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="pl-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="pl-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="pl-mobile-nav" className="pl-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="pl-button pl-button-blue" href="?view=request-demo">Book a demo</a>
        <a className="pl-button pl-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="pl-hero" aria-labelledby="pl-hero-title">
      <div className="pl-hero-guides" aria-hidden="true" />
      <div className="pl-container">
        <a className="pl-new" href="#coverage"><span>Network</span>17 partner pharmacies in all 50 states. <u>See coverage</u></a>
        <h1 id="pl-hero-title">Finally, one login for every compounding order.</h1>
        <p className="pl-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering, with live tracking.</p>
        <div className="pl-actions">
          <Arrowed href="?view=request-demo">Book a demo</Arrowed>
          <a className="pl-button pl-button-blue" href="?view=register">Get started</a>
        </div>
        <OrderCube />
      </div>
      <div className="pl-container pl-trust">
        <p>Filled by independently licensed pharmacies</p>
        <div className="pl-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
          <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        </div>
      </div>
    </section>

    <Story />

    <section id="product" className="pl-walk" aria-label="What ScriptLinkRx does">
      <div className="pl-container pl-walk-grid">
        <Chapter shape="bar" title="Filters the catalog to your patient’s state" label="Illustration: the catalog filtered to pharmacies licensed in Texas" statement="Pick the patient. See only what can lawfully ship to them, from every partner pharmacy." extra={<dl className="pl-figures"><div><dd>50</dd><dt>states and DC</dt></div><div><dd>17</dd><dt>partner pharmacies</dt></div></dl>}>{() => <MockFilter />}</Chapter>
        <Chapter shape="ell" title="Sends the order in under a minute" label="Illustration: an order form that fills in and is sent to the pharmacy" statement="Prescriber, patient, product, payment. No paperwork and no faxes." extra={<ul className="pl-options"><li><CreditCard size={15} aria-hidden="true" /><strong>Clinic pays</strong>and bills the patient itself</li><li><Link2 size={15} aria-hidden="true" /><strong>Patient pays</strong>through a secure payment link</li></ul>}>{() => <MockSend />}</Chapter>
        <Chapter shape="plus" title="Runs 503A and 503B from one account" label="Illustration: a patient cart and an office cart kept separate" statement="Patient prescriptions and office-use stock, in separate carts and separate records." extra={<p className="pl-links">Read the guides<a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A pharmacy ordering</a><a href={`${SITE}/solutions/503b-office-use-ordering`}>503B office-use ordering</a></p>}>{active => <MockCarts active={active} reduced={reduced} />}</Chapter>
        <Chapter shape="pair" title="Tracks every order to the patient’s door" label="Illustration: one order moving from pharmacy review to delivery" statement="Review, compounding and shipment in one list. Refills live on the same record." extra={<div className="pl-filled"><p>Filled by partners such as</p><ul>{logos.slice(0, 7).map(item => <li key={item.name}><img src={item.image} alt={item.name} loading="lazy" /></li>)}<li aria-hidden="true"><Plus size={14} /></li></ul></div>}>{() => <MockTrack />}</Chapter>
      </div>
    </section>

    <section id="roles" className="pl-section" aria-labelledby="pl-roles-title">
      <div className="pl-container">
        <Chip>Who does what</Chip>
        <div className="pl-heading"><h2 id="pl-roles-title">Not a pharmacy. <br />Not a prescriber. <br />The platform between them.</h2><p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p></div>
        <div className="pl-roles">
          <article><span><Stethoscope size={18} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="pl-role-us"><Piece shape="step" size={74} className="pl-role-piece" /><span><img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
          <article><span><ShieldCheck size={18} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="features" className="pl-section" aria-labelledby="pl-features-title">
      <div className="pl-container">
        <div className="pl-features-top">
          <div><Chip>All features</Chip><h2 id="pl-features-title">Built around how your practice works</h2><p className="pl-note">Illustrative preview. Patients and orders are fictional.</p></div>
          <Inbox />
        </div>
        <div className="pl-cards">
          <article>
            <div className="pl-card-art" aria-hidden="true"><div className="pl-art-price"><p>Same product, by pharmacy</p><span><i style={{ width: "76%" }} /></span><span data-on="true"><i style={{ width: "52%" }} /><Check size={13} /></span><span><i style={{ width: "64%" }} /></span></div></div>
            <h3>Prices before you order</h3><p>Each pharmacy’s price is on the product before checkout.</p>
            <Arrowed href="?view=sales-catalog" tone="line">View the catalog</Arrowed>
          </article>
          <article>
            <div className="pl-card-art" aria-hidden="true"><div className="pl-art-records"><p><FolderLock size={14} />Order record</p>{["Directions", "Reason to compound", "Clinical notes", "Receipts"].map(item => <span key={item}><FileText size={13} />{item}<Check size={13} /></span>)}</div></div>
            <h3>Records that keep themselves</h3><p>Retained per patient and per business for audits and board inquiries.</p>
            <Arrowed href="#faq" tone="line">How records work</Arrowed>
          </article>
          <article>
            <div className="pl-card-art" aria-hidden="true"><div className="pl-art-dea"><p><ShieldCheck size={14} />Controlled substance</p><span>Order placed in the catalog</span><b /><span>Prescriber sends the prescription from their own e-prescribing software</span></div></div>
            <h3>Controlled substances</h3><p>For prescribers with a DEA registration; the order page names the pharmacy.</p>
            <Arrowed href="#faq" tone="line">Read the answer</Arrowed>
          </article>
        </div>
      </div>
    </section>

    <section id="start" className="pl-section" aria-labelledby="pl-start-title">
      <div className="pl-container">
        <Chip>Getting started</Chip>
        <div className="pl-heading"><h2 id="pl-start-title">Start with the practice you already run</h2><p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p></div>
        <div className="pl-start">
          <div className="pl-start-art" aria-hidden="true">
            <ul>{logos.slice(0, 5).map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /></li>)}</ul>
            <svg viewBox="0 0 400 70" preserveAspectRatio="none"><path d="M40 0C40 44 200 30 200 70M120 0C120 40 200 34 200 70M200 0V70M280 0C280 40 200 34 200 70M360 0C360 44 200 30 200 70" /></svg>
            <p className="pl-start-bar"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />One login</p>
            <div className="pl-start-card"><p><strong>Account activated</strong><span>Ordering is open</span></p><ul><li><Check size={13} />Business details</li><li><Check size={13} />Prescriber details</li><li><Check size={13} />17 partner pharmacies behind one account</li></ul></div>
          </div>
          <ol className="pl-start-steps">
            <li><p className="pl-step-tag">Step 01 · Demo</p><h3>See it with your own workflow</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><Arrowed href="?view=request-demo" tone="line">Book a demo</Arrowed></li>
            <li><p className="pl-step-tag">Step 02 · Register</p><h3>Add your business and prescriber details</h3><p>Register online and complete onboarding. Nothing to install.</p><Arrowed href="?view=register" tone="line">Get started</Arrowed></li>
            <li><p className="pl-step-tag">Step 03 · Order</p><h3>Order once your account is activated</h3><p>Patient prescriptions and office-use orders, from the same login.</p><Arrowed href="?view=sales-catalog" tone="line">View the catalog</Arrowed></li>
          </ol>
        </div>
      </div>
    </section>

    <section id="coverage" className="pl-section" aria-labelledby="pl-coverage-title">
      <div className="pl-container">
        <Chip>Coverage</Chip>
        <div className="pl-heading"><h2 id="pl-coverage-title">Your patient’s state decides what you see</h2><p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p></div>
        <div className="pl-coverage"><LandingCoverage /></div>
        <p className="pl-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
        <dl className="pl-stats">{facts.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}</dt></div>)}</dl>
      </div>
    </section>

    <section id="trust" className="pl-section" aria-labelledby="pl-trust-title">
      <div className="pl-container pl-trustgrid">
        <div>
          <Chip>Licensed by design</Chip>
          <h2 id="pl-trust-title">Licensed pharmacies, built in</h2>
          <p className="pl-trust-lede">Every order is filled by an independently licensed pharmacy or outsourcing facility. ScriptLinkRx is LegitScript certified.</p>
          <ul className="pl-trust-list">
            <li><ShieldCheck size={16} aria-hidden="true" /><strong>Independently licensed</strong><p>Each partner is responsible for its own compliance and reviews every prescription.</p></li>
            <li><MapPin size={16} aria-hidden="true" /><strong>Filtered by state</strong><p>The catalog only shows products from pharmacies licensed to ship to the patient’s state.</p></li>
            <li><FolderLock size={16} aria-hidden="true" /><strong>Separate by design</strong><p>Patient prescriptions and office-use orders are kept in separate carts and records.</p></li>
          </ul>
        </div>
        <div className="pl-tile">
          <Piece shape="bar" size={54} tone="blue" className="pl-tile-piece" />
          <svg viewBox="0 0 240 190" aria-label="503A: patient-specific prescriptions" role="img"><ellipse cx="120" cy="118" rx="92" ry="53" className="pl-coin-side" /><rect x="28" y="100" width="184" height="18" className="pl-coin-side" /><ellipse cx="120" cy="100" rx="92" ry="53" className="pl-coin-top" /><ellipse cx="120" cy="100" rx="76" ry="43" className="pl-coin-ring" /><text transform="matrix(0.866,-0.5,0.866,0.5,120,100)" textAnchor="middle" y="9" className="pl-coin-text">503A</text></svg>
          <p>Patient-specific prescriptions</p>
        </div>
        <div className="pl-tile">
          <Piece shape="ell" size={58} tone="blue" className="pl-tile-piece pl-tile-piece-b" />
          <svg viewBox="0 0 240 190" aria-label="503B: office-use medications" role="img"><ellipse cx="120" cy="118" rx="92" ry="53" className="pl-coin-side" /><rect x="28" y="100" width="184" height="18" className="pl-coin-side" /><ellipse cx="120" cy="100" rx="92" ry="53" className="pl-coin-top" /><ellipse cx="120" cy="100" rx="76" ry="43" className="pl-coin-ring" /><text transform="matrix(0.866,-0.5,0.866,0.5,120,100)" textAnchor="middle" y="9" className="pl-coin-text">503B</text></svg>
          <p>Office-use medications</p>
        </div>
      </div>
    </section>

    <section id="faq" className="pl-faq" aria-labelledby="pl-faq-title">
      <div className="pl-container pl-faq-grid">
        <div>
          <Chip>FAQs</Chip>
          <h2 id="pl-faq-title">Good questions. Clear answers.</h2>
          <p>Understand how ScriptLinkRx fits your practice before your first order goes out.</p>
          <div className="pl-contact"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /><p>Want to learn more?<br />Ask us at hello@scriptlinkrx.com, or read the guides for clinics.</p><a className="pl-button pl-button-white pl-button-small" href="mailto:hello@scriptlinkrx.com">Contact us</a><a className="pl-contact-link" href={`${SITE}/blog`}>Guides for clinics <ArrowRight size={13} aria-hidden="true" /></a></div>
        </div>
        <div className="pl-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`pl-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`pl-faq-${index}`} className="pl-faq-answer" role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="pl-closing" aria-labelledby="pl-closing-title">
      <Piece shape="step" size={150} className="pl-float" style={{ left: "9%", top: "4%", "--pl-r": "-8deg" } as CSSProperties} />
      <Piece shape="ell" size={118} className="pl-float" style={{ right: "12%", top: "2%", "--pl-r": "14deg" } as CSSProperties} />
      <Piece shape="plus" size={132} className="pl-float" style={{ left: "2%", bottom: "6%", "--pl-r": "6deg" } as CSSProperties} />
      <Piece shape="bar" size={76} className="pl-float" style={{ right: "4%", bottom: "12%", "--pl-r": "-18deg" } as CSSProperties} />
      <div className="pl-container">
        <Chip>For clinics, med spas and telehealth practices</Chip>
        <h2 id="pl-closing-title">Make compounding orders something your whole team can place</h2>
        <p>ScriptLinkRx filters the catalog to the patient’s state, sends the order to a licensed pharmacy and tracks it to the door.</p>
        <div className="pl-actions"><a className="pl-button pl-button-blue" href="?view=request-demo">Book a demo</a><a className="pl-button pl-button-line" href="?view=register">Get started</a></div>
      </div>
    </section>

    <footer className="pl-footer">
      <div className="pl-container">
        <div className="pl-footer-top">
          <div><Brand /><p className="pl-footer-line"><span>Every pharmacy has its own portal.</span> ScriptLinkRx puts them behind one.</p></div>
          <div className="pl-footer-badge"><p>Built for practices that can’t take risks</p><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
        </div>
        <div className="pl-footer-links">{footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}<div><strong>Contact</strong><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><a href="?view=login">Log in</a></div></div>
        <p className="pl-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
      </div>
      <div className="pl-footer-grid">
        <Piece shape="ell" size={70} className="pl-float" style={{ left: "16%", top: "24%", "--pl-r": "20deg" } as CSSProperties} />
        <Piece shape="step" size={66} className="pl-float" style={{ right: "34%", bottom: "2%", "--pl-r": "-10deg" } as CSSProperties} />
        <Piece shape="bar" size={52} className="pl-float" style={{ right: "6%", bottom: "10%", "--pl-r": "30deg" } as CSSProperties} />
        <div className="pl-wordmark"><span><img src={landingAsset("new_logo.svg")} width="60" height="48" alt="" /></span><strong>ScriptLinkRx</strong></div>
        <p><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href="#hero">Back to top</a></p>
        <small>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</small>
      </div>
    </footer>
  </>;
}
