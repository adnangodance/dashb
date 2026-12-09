import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronDown, CreditCard, FileText, FolderLock, FolderOpen, KeyRound, Link2, MapPin, Menu, Phone, Printer, RefreshCw, Search, ShieldCheck, Stethoscope, Tag, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingPrisma.css";

// Laid out after prisma.io (read 8 December 2026): a hero with a console mock, a two-column "two
// vendors or one command" comparison with a spectrum bar over the winning column, three numbered steps
// with isometric node sketches, a product-stack bento, pricing, FAQ and a closing call to action.
// Terminal text in Geist Mono, pill buttons with a spectrum border on hover. This take is dark
// teal/indigo and treats a compounding order as a data model: schema cards and relation lines run
// through the page. There is no published pricing, so that slot lists what comes with an account.
// Copy and figures follow RampLanding.tsx. Patients, prescribers and orders in mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca }, { name: "Wells Pharmacy", image: wells },
];

const navigation = [
  { label: "Compare", href: "#compare" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Platform", href: "#platform" },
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
  { label: "Platform", links: [{ label: "Compare", href: "#compare" }, { label: "How it works", href: "#how-it-works" }, { label: "503A & 503B", href: "#sourcing" }, { label: "What you get", href: "#account" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }, { label: "Guides for clinics", href: `${SITE}/blog` }] },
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

// `seen` latches the first time the element scrolls in; `active` is true while it is on screen and the tab is visible.
function useInView<T extends Element>(margin = "0px 0px -12% 0px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) setSeen(true); update(); }, { rootMargin: margin });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [margin]);
  return [ref, seen, active] as const;
}

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="prs-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return <div ref={ref} className={`prs-reveal ${className}`} data-in={seen} style={{ "--prs-delay": `${delay}ms` } as CSSProperties}>{children}</div>;
}

function Heading({ id, eyebrow, title, children, action }: { id: string; eyebrow: string; title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return <Reveal className={`prs-heading${action ? " prs-heading-split" : ""}`}>
    <div><p className="prs-eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2>{children && <p className="prs-heading-lede">{children}</p>}</div>
    {action}
  </Reveal>;
}

function Pill({ href, children, tone = "solid" }: { href: string; children: ReactNode; tone?: "solid" | "line" }) {
  return <a className={`prs-pill prs-pill-${tone}`} href={href}><span>{children}</span></a>;
}

type Field = { name: string; value: ReactNode; tone?: "teal" | "indigo" | "amber" | "mute" | "off"; port?: "left" | "right" };

// A schema card: one model, its fields, and the ports where relation lines attach.
function Model({ name, tag, fields, className = "", port, accent }: { name: string; tag?: string; fields: Field[]; className?: string; port?: "left" | "right"; accent?: boolean }) {
  return <div className={`prs-model ${className}`} data-accent={accent || undefined}>
    <p className="prs-model-head" data-port={port}><span>model</span><b>{name}</b>{tag && <em>{tag}</em>}</p>
    <ul>{fields.map(field => <li key={field.name} data-tone={field.tone} data-port={field.port}><span>{field.name}</span><span>{field.value}</span></li>)}</ul>
  </div>;
}

/* ---------- Hero: one order as a data model (illustrative) ---------- */

const statuses = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];
// Relation lines in a 1000 x 470 box (x in tenths of a percent, y in pixels); the card positions and
// row heights in LandingPrisma.css are matched to these ports.
const wires = ["M260 45C310 45 310 134 360 134", "M260 283C310 283 310 164 360 164", "M640 224C690 224 690 31 740 31", "M640 284C690 284 690 271 740 271", "M500 306L500 330"];

function HeroSchema({ reduced }: { reduced: boolean }) {
  const [ref, , active] = useInView<HTMLElement>("0px");
  const [status, setStatus] = useState(2);
  useEffect(() => {
    if (reduced || !active) return;
    const timer = window.setTimeout(() => setStatus(current => (current + 1) % statuses.length), status === statuses.length - 1 ? 3400 : 1900);
    return () => window.clearTimeout(timer);
  }, [status, reduced, active]);
  const shown = reduced ? 2 : status;
  const glyph = (index: number) => index < shown ? <Check size={12} /> : index === shown ? <i className="prs-pulse" /> : <i className="prs-ring" />;
  return <figure ref={ref} className="prs-console" data-run={active && !reduced} aria-label="Illustrative preview: one compounding order drawn as a data model, linking patient, prescriber, pharmacy and tracking">
    <div className="prs-console-bar" aria-hidden="true">
      <span className="prs-dots"><i /><i /><i /></span>
      <span className="prs-console-tabs"><b><FileText size={13} />order.schema</b><span>catalog</span><span>tracking</span></span>
      <span className="prs-console-meta">Example Clinic</span>
    </div>
    <div className="prs-erd" aria-hidden="true">
      <svg className="prs-erd-wires" viewBox="0 0 1000 470" preserveAspectRatio="none">
        {wires.map(d => <g key={d}><path d={d} className="prs-wire" /><path d={d} className="prs-wire-flow" pathLength={1} /></g>)}
      </svg>
      <Model className="prs-m-patient" name="Patient" port="right" fields={[{ name: "name", value: "Example Patient" }, { name: "shipsTo", value: "TX", tone: "teal" }, { name: "address", value: <><Check size={12} />validated</>, tone: "teal" }]} />
      <Model className="prs-m-prescriber" name="Prescriber" port="right" fields={[{ name: "role", value: "licensed" }, { name: "signature", value: <><Check size={12} />signed</>, tone: "teal" }, { name: "patient", value: "identified" }]} />
      <Model className="prs-m-order" name="Order" tag="503A" accent fields={[
        { name: "patient", value: "→ Patient", tone: "indigo", port: "left" },
        { name: "prescriber", value: "→ Prescriber", tone: "indigo", port: "left" },
        { name: "product", value: "Sermorelin" },
        { name: "pharmacy", value: "licensedIn(TX)", tone: "teal", port: "right" },
        { name: "payment", value: "clinicPay" },
        { name: "status", value: <span className="prs-status" key={shown}>{statuses[shown]}</span>, tone: "amber", port: "right" },
      ]} />
      <Model className="prs-m-pharmacy" name="Pharmacy" tag="where TX" port="left" fields={[{ name: "Pharmacy A", value: <><Check size={12} />shown</>, tone: "teal" }, { name: "Pharmacy B", value: <><Check size={12} />shown</>, tone: "teal" }, { name: "Pharmacy C", value: "hidden", tone: "off" }]} />
      <Model className="prs-m-tracking" name="Tracking" port="left" fields={statuses.map((label, index) => ({ name: label, value: glyph(index), tone: index < shown ? "teal" : index === shown ? "amber" : "mute" }))} />
      <div className="prs-erd-query"><p><span>filter</span> pharmacy.licensedIn <b>has</b> patient.shipsTo</p><p><span>→</span> 2 pharmacies shown, 1 hidden for Texas</p></div>
    </div>
    <figcaption>Illustrative preview. Patient, prescriber and order are fictional.</figcaption>
  </figure>;
}

/* ---------- Comparison: today vs with ScriptLinkRx ---------- */

const rows: { label: string; icon: LucideIcon; today: string; todayTag: string; now: string; nowTag: string }[] = [
  { label: "Sign in", icon: KeyRound, today: "Find this pharmacy’s portal, then find its password.", todayTag: "login 7 of 17", now: "Sign in once. All 17 partner pharmacies sit behind the same account.", nowTag: "1 login" },
  { label: "Find", icon: Search, today: "Search each pharmacy’s catalog on its own for the same product.", todayTag: "17 catalogs", now: "Search one catalog of 5,000+ products across the network.", nowTag: "1 catalog" },
  { label: "Licensure", icon: MapPin, today: "Check by hand that the pharmacy can ship to the patient’s state.", todayTag: "look-up per order", now: "Pick the patient. Only pharmacies licensed in their state are shown.", nowTag: "filtered to TX" },
  { label: "Price", icon: Tag, today: "Open three portals in three tabs to compare one product.", todayTag: "3 tabs open", now: "Each pharmacy’s price is on the product before you order.", nowTag: "price in view" },
  { label: "Send", icon: Printer, today: "Print the prescription, sign it, fax it, and wait to hear back.", todayTag: "fax · unconfirmed", now: "The prescriber signs in the order and it goes out in under a minute. No faxes.", nowTag: "e-prescribed" },
  { label: "Pay", icon: CreditCard, today: "Sort out payment outside the order, one pharmacy at a time.", todayTag: "by hand", now: "Pay as the clinic, or send the patient a secure payment link.", nowTag: "clinic | patient" },
  { label: "Track", icon: Phone, today: "Call the pharmacy to ask where the order is.", todayTag: "on hold", now: "Review, compounding and shipment in one order list, with tracking.", nowTag: "live status" },
  { label: "Records", icon: FolderOpen, today: "Keep prescriptions, receipts and notes across portals and inboxes.", todayTag: "scattered", now: "Records kept per patient and per business, ready for audits.", nowTag: "1 record" },
];
const tilts = [-0.7, 0.5, -0.4, 0.8, -0.6, 0.4, -0.8, 0.6];

// Seventeen wires, one per pharmacy portal, wandering down behind the left column.
const tangle = Array.from({ length: 17 }, (_, wire) => {
  const x = (step: number) => 6 + ((Math.sin(wire * 12.9898 + step * 78.233) * 43758.5453) % 1 + 1) % 1 * 88;
  let d = `M${x(0).toFixed(1)} 0`;
  for (let step = 1; step <= 8; step++) d += `C${x(step - 1).toFixed(1)} ${(step * 12.5 - 7).toFixed(1)} ${x(step).toFixed(1)} ${(step * 12.5 - 5.5).toFixed(1)} ${x(step).toFixed(1)} ${step * 12.5}`;
  return d;
});

function CompareRow({ row, index }: { row: (typeof rows)[number]; index: number }) {
  const [ref, seen] = useInView<HTMLLIElement>("0px 0px -16% 0px");
  return <li ref={ref} className="prs-vs-row" data-in={seen} style={{ "--prs-tilt": `${tilts[index]}deg` } as CSSProperties}>
    <p className="prs-vs-step"><span>{String(index + 1).padStart(2, "0")}</span>{row.label}</p>
    <div className="prs-vs-today">
      <span className="prs-vs-tag">Today</span>
      <row.icon size={16} aria-hidden="true" />
      <p>{row.today}</p>
      <code>{row.todayTag}</code>
    </div>
    <div className="prs-vs-now">
      <span className="prs-vs-tag">With ScriptLinkRx</span>
      <i className="prs-vs-node" aria-hidden="true"><Check size={12} strokeWidth={2.6} /></i>
      <p>{row.now}</p>
      <code>{row.nowTag}</code>
    </div>
  </li>;
}

function Compare() {
  const [ref, seen] = useInView<HTMLDivElement>("0px 0px -10% 0px");
  return <div ref={ref} className="prs-vs" data-in={seen}>
    <div className="prs-vs-bg prs-vs-bg-today" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">{tangle.map((d, index) => <path key={index} d={d} pathLength={1} style={{ "--prs-n": index } as CSSProperties} />)}</svg>
    </div>
    <div className="prs-vs-bg prs-vs-bg-now" aria-hidden="true"><i /></div>
    <div className="prs-vs-head">
      <div><h3>Today</h3><code>17 portals · faxes · look-ups</code></div>
      <div><h3>With ScriptLinkRx</h3><code>1 account</code></div>
    </div>
    <ol className="prs-vs-rows" aria-label="The same order, step by step, today and with ScriptLinkRx">{rows.map((row, index) => <CompareRow key={row.label} row={row} index={index} />)}</ol>
    <div className="prs-vs-foot">
      <p><b>17</b> logins <b>17</b> workflows <span>and a fax machine</span></p>
      <p><b>1</b> login <b>1</b> workflow <span>no paperwork, no faxes</span></p>
    </div>
  </div>;
}

/* ---------- Three steps, each with an editor panel (illustrative) ---------- */

type Tone = "k" | "f" | "s" | "c" | "t" | "a" | "o" | "m";
type Line = [string, Tone?][];
const flow: { title: string; text: string; file: string; nodes: string[]; lines: Line[] }[] = [
  {
    title: "Select", file: "catalog.query", nodes: ["patient", "state", "catalog"],
    text: "Pick the patient. The catalog narrows to pharmacies licensed in their state, with each pharmacy’s price on the product.",
    lines: [[["// the patient decides the catalog", "c"]], [["patient  ", "f"], ["Example Patient", "s"]], [["shipsTo  ", "f"], ["TX", "t"]], [["where    ", "k"], ["licensedIn ", "f"], ["has ", "k"], ["TX", "t"]], [["├─ ", "m"], ["Pharmacy A   ", "f"], ["✓ shown", "o"]], [["├─ ", "m"], ["Pharmacy B   ", "f"], ["✓ shown", "o"]], [["└─ ", "m"], ["Pharmacy C   ", "m"], ["hidden", "a"]]],
  },
  {
    title: "Sign and send", file: "order.rx", nodes: ["prescriber", "payment", "pharmacy"],
    text: "Your prescriber signs, you choose clinic-pay or a patient payment link, and the order goes to the pharmacy. No paperwork, no faxes.",
    lines: [[["model ", "k"], ["Order", "t"], [" {", "m"]], [["  type     ", "f"], ["503A", "s"]], [["  signed   ", "f"], ["✓ prescriber", "o"]], [["  product  ", "f"], ["Sermorelin", "s"]], [["  price    ", "f"], ["in view", "s"]], [["  pay      ", "f"], ["clinic | patient link", "t"]], [["}", "m"]], [["→ ", "t"], ["sent", "o"], [" · no fax", "c"]]],
  },
  {
    title: "Track", file: "order.log", nodes: ["review", "shipping", "refills"],
    text: "Pharmacy review, compounding and shipment show up in one order list. Refills come from the same patient record.",
    lines: [[["✓ ", "o"], ["submitted", "f"]], [["✓ ", "o"], ["pharmacy review", "f"]], [["● ", "a"], ["compounding", "f"]], [["○ ", "m"], ["shipped     ", "f"], ["tracking on", "c"]], [["○ ", "m"], ["delivered   ", "f"], ["confirmation", "c"]], [["↻ ", "t"], ["refill      ", "f"], ["same record", "c"]]],
  },
];

// Three nodes on an isometric floor, after the step sketches on the reference site.
function IsoNodes({ labels }: { labels: string[] }) {
  const points = [[108, 61], [160, 91], [212, 121]];
  return <svg className="prs-iso" viewBox="0 0 320 150" aria-hidden="true">
    <path className="prs-iso-floor" d="M160 4L310 91 160 178 10 91Z" />
    <path className="prs-iso-grid" d="M85 47.5L235 134.5M235 47.5L85 134.5M122.5 25.8L272.5 112.8M197.5 25.8L47.5 112.8" />
    <path className="prs-iso-link" d={`M${points[0].join(" ")}L${points[1].join(" ")}L${points[2].join(" ")}`} />
    {points.map(([x, y], index) => <g key={labels[index]} style={{ "--prs-n": index } as CSSProperties}>
      <ellipse cx={x} cy={y} rx="9" ry="5.2" className="prs-iso-node" />
      <ellipse cx={x} cy={y} rx="2.4" ry="1.4" className="prs-iso-dot" />
      <text transform={`matrix(0.866 -0.5 0.866 0.5 ${x + 13} ${y - 3})`} className="prs-iso-label">{labels[index]}</text>
    </g>)}
  </svg>;
}

function Step({ item, index }: { item: (typeof flow)[number]; index: number }) {
  const [ref, seen] = useInView<HTMLLIElement>("0px 0px -14% 0px");
  return <li ref={ref} className="prs-step" data-in={seen}>
    <div className="prs-step-copy">
      <IsoNodes labels={item.nodes} />
      <div className="prs-step-title"><span>{index + 1}</span><h3>{item.title}</h3></div>
      <p>{item.text}</p>
    </div>
    <div className="prs-editor" role="img" aria-label={`Illustration: step ${index + 1} of an order shown as an editor file`}>
      <p className="prs-editor-bar" aria-hidden="true"><span className="prs-dots"><i /><i /><i /></span><b>{item.file}</b></p>
      <ol aria-hidden="true">{item.lines.map((line, number) => <li key={number} style={{ "--prs-n": number } as CSSProperties}>{line.map(([text, tone], part) => <span key={part} data-t={tone}>{text}</span>)}</li>)}</ol>
    </div>
  </li>;
}

/* ---------- Page ---------- */

export function PrismaLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  const [closingRef, closingSeen] = useInView<HTMLDivElement>("0px");

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <header className="prs-header" data-solid={solid || menuOpen}>
      <div className="prs-container prs-header-row">
        <Brand />
        <nav className="prs-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="prs-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="prs-login" href="?view=login">Log in</a>
          <a className="prs-pill prs-pill-solid prs-pill-small prs-header-demo" href="?view=request-demo"><span>Book a demo</span></a>
          <button ref={menuButton} className="prs-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="prs-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="prs-mobile-nav" className="prs-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="prs-pill prs-pill-solid" href="?view=request-demo"><span>Book a demo</span></a>
        <a className="prs-pill prs-pill-line" href="?view=register"><span>Get started</span></a>
      </nav>}
    </header>

    <section id="hero" className="prs-hero" aria-labelledby="prs-hero-title">
      <div className="prs-hero-sky" aria-hidden="true" />
      <div className="prs-container prs-hero-copy">
        <a className="prs-announce" href="#coverage"><span>Network</span>17 partner pharmacies, licensed across all 50 states and DC<ArrowRight size={14} aria-hidden="true" /></a>
        <h1 id="prs-hero-title">Your compounding orders, from <span className="prs-glide"><span>one login</span><i aria-hidden="true" /></span> to the patient’s door.</h1>
        <p className="prs-lede">One account to order from licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in.</p>
        <ul className="prs-hero-points">
          <li><Check size={15} aria-hidden="true" />One login for 17 partner pharmacies</li>
          <li><Check size={15} aria-hidden="true" />A catalog filtered to the patient’s state</li>
          <li><Check size={15} aria-hidden="true" />503A patient-specific and 503B office-use</li>
        </ul>
        <div className="prs-actions"><Pill href="?view=request-demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></Pill><Pill href="?view=sales-catalog" tone="line">View the catalog</Pill></div>
        <p className="prs-proof"><b>1,250+</b> clinics<i /> <b>5,000+</b> SKUs<i /> LegitScript certified</p>
      </div>
      <div className="prs-container prs-hero-stage"><HeroSchema reduced={reduced} /></div>
      <div className="prs-container prs-logos">
        <p>Orders are filled by independently licensed partner pharmacies, including</p>
        <ul>{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        <small>Selected network partners. Logos and trademarks belong to their respective owners.</small>
      </div>
    </section>

    <section id="compare" className="prs-section" aria-labelledby="prs-compare-title">
      <div className="prs-container">
        <Heading id="prs-compare-title" eyebrow="The same order, twice" title="Seventeen portals to log into, or one account to open">The prescription reaches the patient either way. Only one of them has your staff carrying it between pharmacy logins, a fax machine and a state licensure look-up.</Heading>
        <Compare />
        <Reveal className="prs-vs-notes">
          <p><strong>One login, one catalog.</strong> All 17 partner pharmacies behind the same account and the same order form.</p>
          <p><strong>The patient’s state does the look-up.</strong> The catalog only shows pharmacies licensed to ship there.</p>
          <p><strong>One list from review to the door,</strong> with refills on the same patient record.</p>
        </Reveal>
      </div>
    </section>

    <section id="how-it-works" className="prs-section" aria-labelledby="prs-steps-title">
      <div className="prs-container">
        <Heading id="prs-steps-title" eyebrow="How it works" title="Place a compounding order in three steps" action={<Pill href="?view=request-demo" tone="line">See it in a demo <ArrowRight size={16} aria-hidden="true" /></Pill>} />
        <ol className="prs-steps">{flow.map((item, index) => <Step key={item.title} item={item} index={index} />)}</ol>
        <p className="prs-note">Panels show an order as data, for illustration. ScriptLinkRx runs in the browser with nothing to install; patients and orders are fictional.</p>
      </div>
    </section>

    <section id="platform" className="prs-section prs-band" aria-labelledby="prs-platform-title">
      <div className="prs-container">
        <Heading id="prs-platform-title" eyebrow="The platform" title="Catalog, prescribing and tracking, built to work together">One catalog, one order form and one order list, so nobody on your team carries an order from one system to the next.</Heading>
        <div className="prs-bento">
          <Reveal className="prs-card prs-card-wide">
            <div className="prs-card-copy"><MapPin size={18} aria-hidden="true" /><h3>One catalog that knows the patient’s state</h3><p>Choose the patient and see only what can ship to them, across every partner pharmacy.</p></div>
            <div className="prs-panel" aria-hidden="true">
              <p className="prs-panel-head"><span>catalog</span><em>ships to TX</em></p>
              <table><thead><tr><th>Product</th><th>Form</th><th>Pharmacy</th><th>State</th></tr></thead>
                <tbody><tr><td>Sermorelin</td><td>Injectable</td><td>Pharmacy A</td><td data-ok="true">licensed</td></tr><tr><td>NAD+ Injection</td><td>Injectable</td><td>Pharmacy B</td><td data-ok="true">licensed</td></tr><tr data-off="true"><td>Glutathione</td><td>Injectable</td><td>Pharmacy C</td><td>hidden</td></tr></tbody></table>
            </div>
          </Reveal>
          <Reveal className="prs-card" delay={80}>
            <div className="prs-card-copy"><Stethoscope size={18} aria-hidden="true" /><h3>E-prescribing, signed by your prescriber</h3><p>Prescriber, patient, product. Signed and sent from the order.</p></div>
            <div className="prs-panel prs-sign" aria-hidden="true">
              <p><span>Prescriber</span><span>Patient</span><span>Product</span></p>
              <svg viewBox="0 0 200 44" fill="none"><path d="M6 32c10-18 18-24 22-20s-8 22-2 22 14-22 20-20-4 18 2 18 10-12 16-12 2 10 8 10 12-8 20-8 10 6 18 6 16-4 26-6" /></svg>
              <p className="prs-sign-foot"><small>Signature</small><b>Send <ArrowRight size={12} /></b></p>
            </div>
          </Reveal>
          <Reveal className="prs-card">
            <div className="prs-card-copy"><CreditCard size={18} aria-hidden="true" /><h3>Clinic-pay or patient-pay</h3><p>Pay as the clinic and bill the patient yourself, or send a secure payment link.</p></div>
            <div className="prs-panel prs-pay" aria-hidden="true">
              <span data-on="true"><Building2 size={15} /><b>Clinic pays</b><small>You bill the patient</small><Check size={14} /></span>
              <span><Link2 size={15} /><b>Patient link</b><small>Patient pays directly</small></span>
            </div>
          </Reveal>
          <Reveal className="prs-card prs-card-wide" delay={80}>
            <div className="prs-card-copy"><Truck size={18} aria-hidden="true" /><h3>One order list, from review to the door</h3><p>Pharmacy review, compounding and shipment in one place, with live tracking.</p></div>
            <div className="prs-panel" aria-hidden="true">
              <p className="prs-panel-head"><span>orders</span><em>Example Clinic</em></p>
              <ul className="prs-orders">
                {[["SL-1048", "Sermorelin", "Pharmacy review", "wait"], ["SL-1047", "NAD+ Injection", "Compounding", "work"], ["SL-1046", "Office-use · 503B", "Shipped", "ship"], ["SL-1045", "Refill · Sermorelin", "Delivered", "done"]].map(([id, title, state, tone]) => <li key={id}><code>{id}</code><span>{title}</span><em data-tone={tone}>{state}</em></li>)}
              </ul>
            </div>
          </Reveal>
        </div>
        <div className="prs-minis">
          {[{ icon: FolderLock, title: "Records kept for audits", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history, per patient and per business." },
            { icon: ShieldCheck, title: "Controlled substances", text: "For prescribers with a DEA registration. The order page names the pharmacy to send the prescription to." },
            { icon: RefreshCw, title: "Refills and reminders", text: "Refills from the same patient record. Delivery confirmations and refill reminders go out automatically." }].map((item, index) => <Reveal key={item.title} className="prs-mini" delay={index * 70}><item.icon size={18} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></Reveal>)}
        </div>
        <p className="prs-note">Illustrative previews. Patients, orders and pharmacy names in the panels are fictional.</p>
      </div>
    </section>

    <section id="sourcing" className="prs-section" aria-labelledby="prs-sourcing-title">
      <div className="prs-container prs-sourcing">
        <Reveal className="prs-sourcing-copy">
          <p className="prs-eyebrow">503A & 503B</p>
          <h2 id="prs-sourcing-title">Two kinds of order, kept apart in one account</h2>
          <p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</p>
          <ul className="prs-ticks"><li><Check size={15} aria-hidden="true" />503B ordering opens after you enroll with that facility</li><li><Check size={15} aria-hidden="true" />Controlled substances for prescribers with a DEA registration</li></ul>
          <p className="prs-links"><a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowUpRight size={14} aria-hidden="true" /></a><a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowUpRight size={14} aria-hidden="true" /></a></p>
        </Reveal>
        <Reveal className="prs-sourcing-art" delay={100}>
          <div role="img" aria-label="Diagram: one account linked to a 503A patient order and a separate 503B office order">
            <div aria-hidden="true" className="prs-split">
              <Model className="prs-m-account" name="Account" accent fields={[{ name: "login", value: "1", tone: "teal" }, { name: "pharmacies", value: "17 partners" }, { name: "carts", value: "kept separate", tone: "indigo" }]} />
              <svg className="prs-split-wires" viewBox="0 0 60 100" preserveAspectRatio="none"><path d="M0 50C30 50 30 25 60 25" className="prs-wire" /><path d="M0 50C30 50 30 75 60 75" className="prs-wire" /></svg>
              <div className="prs-split-models">
                <Model name="PatientOrder" tag="@503A" fields={[{ name: "for", value: "one named patient" }, { name: "filledBy", value: "state-licensed pharmacy" }, { name: "shipsTo", value: "clinic or patient", tone: "teal" }]} />
                <Model name="OfficeOrder" tag="@503B" fields={[{ name: "for", value: "in-office care" }, { name: "filledBy", value: "FDA-registered facility" }, { name: "shipsTo", value: "your practice", tone: "teal" }]} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    <section id="roles" className="prs-section" aria-labelledby="prs-roles-title">
      <div className="prs-container">
        <Heading id="prs-roles-title" eyebrow="Who does what" title={<>Not a pharmacy. Not a prescriber. <span>The connection between them.</span></>}>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Heading>
        <div className="prs-roles">
          {[{ icon: Stethoscope, name: "Your practice", text: "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.", items: ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"], link: "prescribes" },
            { icon: UserRound, name: "ScriptLinkRx", text: "Connects the two. One catalog, one order workflow and one place to track, pay and keep records.", items: ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"], link: "routes", us: true },
            { icon: ShieldCheck, name: "Partner pharmacies", text: "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.", items: ["Review every prescription", "Compound and dispense", "Ship to the clinic or the patient"] }].map((role, index) => <Reveal key={role.name} className="prs-role" delay={index * 90}>
            <article data-us={role.us || undefined}>
              <p className="prs-role-head">{role.us ? <img src={landingAsset("new_logo.svg")} width="18" height="15" alt="" /> : <role.icon size={17} aria-hidden="true" />}<code>{role.us ? "platform" : index === 0 ? "prescriber" : "dispenser"}</code></p>
              <h3>{role.name}</h3>
              <p>{role.text}</p>
              <ul>{role.items.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
            {role.link && <span className="prs-role-link" aria-hidden="true"><i />{role.link}<i /></span>}
          </Reveal>)}
        </div>
      </div>
    </section>

    <section id="coverage" className="prs-section" aria-labelledby="prs-coverage-title">
      <div className="prs-container">
        <Heading id="prs-coverage-title" eyebrow="Coverage" title="Your patient’s state decides what you see">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Heading>
        <Reveal className="prs-coverage"><LandingCoverage /></Reveal>
        <p className="prs-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="prs-section" aria-labelledby="prs-trust-title">
      <div className="prs-container prs-trust">
        <Reveal className="prs-trust-copy">
          <p className="prs-eyebrow">Trust & compliance</p>
          <h2 id="prs-trust-title">A licensed party at every step of the order</h2>
          <ul>
            <li><ShieldCheck size={17} aria-hidden="true" /><div><strong>Independently licensed pharmacies</strong><p>Each partner is responsible for its own compliance and reviews every prescription before dispensing.</p></div></li>
            <li><MapPin size={17} aria-hidden="true" /><div><strong>State licensure, filtered for you</strong><p>The catalog only shows products from pharmacies licensed to ship to the patient’s state.</p></div></li>
            <li><FolderLock size={17} aria-hidden="true" /><div><strong>Separate by design</strong><p>503A prescriptions and 503B office-use orders sit in separate carts and records.</p></div></li>
          </ul>
        </Reveal>
        <Reveal className="prs-trust-side" delay={100}>
          <dl className="prs-stats">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
          <div className="prs-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p><strong>LegitScript certified</strong>Compounded medications are not FDA-approved; each pharmacy reviews every prescription.</p></div>
        </Reveal>
      </div>
    </section>

    <section id="account" className="prs-section prs-band" aria-labelledby="prs-account-title">
      <div className="prs-container">
        <Heading id="prs-account-title" eyebrow="Your account" title="What you get with a ScriptLinkRx account">Everything below comes with one clinic account. Each pharmacy’s price is shown on the product before you order; a demo walks through the rest.</Heading>
        <div className="prs-account">
          <Reveal className="prs-account-card">
            <i className="prs-spectrum" aria-hidden="true" />
            <div className="prs-account-top"><div><h3>Clinic account</h3><p>For clinics, med spas and telehealth practices</p></div><code>17 pharmacies · 1 login</code></div>
            <ul>{["One login for 17 partner pharmacies", "One catalog of 5,000+ SKUs, filtered by patient state", "503A patient-specific ordering, and 503B office-use ordering once enrolled with the facility", "E-prescribing, signed by your prescriber", "Clinic-pay or a secure patient payment link", "Order tracking, delivery confirmations and refill reminders", "Records per patient and per business", "Controlled substances for DEA-registered prescribers"].map(item => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
            <div className="prs-actions"><Pill href="?view=request-demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></Pill><Pill href="?view=register" tone="line">Get started</Pill></div>
          </Reveal>
          <Reveal className="prs-start" delay={100}>
            <h3>Getting started</h3>
            <ol>
              <li><span>1</span><div><strong>Book a demo</strong><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p></div></li>
              <li><span>2</span><div><strong>Register online</strong><p>Complete onboarding with your business and prescriber details.</p></div></li>
              <li><span>3</span><div><strong>Start ordering</strong><p>Ordering opens once your account is activated.</p></div></li>
            </ol>
            <a className="prs-textlink" href="?view=sales-catalog">Browse the catalog first <ArrowRight size={14} aria-hidden="true" /></a>
          </Reveal>
        </div>
      </div>
    </section>

    <section id="faq" className="prs-section" aria-labelledby="prs-faq-title">
      <div className="prs-container prs-faq">
        <Reveal>
          <p className="prs-eyebrow">FAQ</p>
          <h2 id="prs-faq-title">Questions clinics ask first</h2>
          <p className="prs-heading-lede">More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or write to <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </Reveal>
        <div className="prs-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" id={`prs-faq-q-${index}`} aria-expanded={open === index} aria-controls={`prs-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`prs-faq-${index}`} className="prs-faq-answer" role="region" aria-labelledby={`prs-faq-q-${index}`} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="prs-closing" aria-labelledby="prs-closing-title">
      <div ref={closingRef} className="prs-converge" data-in={closingSeen} aria-hidden="true">
        <svg viewBox="0 0 1200 160" preserveAspectRatio="none">
          {Array.from({ length: 17 }, (_, index) => <path key={index} d={`M0 ${(8 + index * 9).toFixed(0)}C300 ${(8 + index * 9).toFixed(0)} 420 80 600 80`} pathLength={1} style={{ "--prs-n": index } as CSSProperties} />)}
          <path className="prs-converge-out" d="M600 80L1200 80" pathLength={1} />
          <path className="prs-wire-flow" d="M600 80L1200 80" pathLength={1} />
        </svg>
        <span><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /></span>
      </div>
      <div className="prs-container">
        <h2 id="prs-closing-title">Ready to put every compounding order in one account?</h2>
        <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        <div className="prs-actions"><Pill href="?view=request-demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></Pill><Pill href="?view=register" tone="line">Get started</Pill></div>
      </div>
    </section>

    <footer className="prs-footer">
      <div className="prs-container">
        <div className="prs-footer-top">
          <div className="prs-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
          {footerGroups.map(group => <div key={group.label} className="prs-footer-col"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="prs-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="prs-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><p><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></p></div>
      </div>
    </footer>
  </>;
}
