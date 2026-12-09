import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { ArrowRight, BadgeCheck, Building2, Check, ChevronDown, ClipboardList, CreditCard, FileText, FolderLock, History, Link2, MapPin, Menu, PenLine, RefreshCw, Search, ShieldCheck, Stethoscope, Tag, Truck, UserRound, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/inter";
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
import "./LandingTurso.css";

// Laid out after turso.tech: a dark page framed by hairline columns, a mint accent, a two-part headline
// ("many things, one idea"), code-editor windows with mono tabs, and five numbered properties of the
// architecture. Here the idea is one order flow across the pharmacy network, and each property gets its
// own blueprint figure. Copy and figures follow the live scriptlinkrx.com as used by the other versions.
// Patients, orders and the pharmacies A–F in the figures are fictional and labelled as such.
const SITE = "https://scriptlinkrx.com";
const pad = (n: number) => String(n).padStart(2, "0");

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

// The 17 partner pharmacies listed on scriptlinkrx.com/pharmacies.
const network = ["1st Choice Compounding", "Carie Boyd", "DCA Pharmacy", "Emerald Pharmacy", "Galleria Medical", "National Health RX", "Optimal Balance", "Pharmko", "Precision Compounding", "Precision Fulfillment", "Rush Pharmacy FL", "Rush Pharmacy TX", "Spring Creek", "Striker Pharmacy", "Thesis Pharmacy", "VIOS Pharmacy", "Wells Pharmacy"];

const navigation = [
  { label: "Architecture", href: "#architecture" },
  { label: "503A & 503B", href: "#sourcing" },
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

const statuses = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];

type Property = { id: string; title: string; short: string; text: string; points: string[]; link: { label: string; href: string }; fig: string; tag: string; label: string; note?: string };
const properties: Property[] = [
  { id: "prop-1", title: "One catalog, every partner", short: "17 pharmacies and 5,000+ SKUs behind one search.", text: "Products from all 17 partner pharmacies sit in one searchable catalog. Each pharmacy’s price is on the product before the order is placed, so the choice is made with the number in view.", points: ["17 partner pharmacies", "5,000+ product SKUs", "Prices shown before checkout"], link: { label: "View the catalog", href: "?view=sales-catalog" }, fig: "Catalog", tag: "17 sources · 1 index", label: "Diagram: partner pharmacies feeding one catalog" },
  { id: "prop-2", title: "State licensure is a filter", short: "The patient’s state decides what is shown.", text: "Each pharmacy records the states it is licensed in. Select the patient, and the catalog only shows products from pharmacies that can lawfully ship to that patient’s state.", points: ["Partners licensed across all 50 states and DC", "Set from the selected patient", "Applied before the order, not after"], link: { label: "See coverage by state", href: "#coverage" }, fig: "Licensure filter", tag: "state = filter", label: "Diagram: a patient’s state filtering which pharmacies appear in the catalog", note: "Illustrative. Pharmacies A–F and their licences are examples." },
  { id: "prop-3", title: "Two order paths, kept apart", short: "503A and 503B in separate carts and records.", text: "Patient-specific 503A prescriptions and 503B office-use orders run from one account, with separate carts, checkouts and records. 503B ordering opens after the clinic enrolls with that facility.", points: ["503A: compounded for one named patient", "503B: office-use stock for in-office care", "Separate carts, checkouts and records"], link: { label: "Compare 503A and 503B", href: "#sourcing" }, fig: "Order paths", tag: "1 account · 2 paths", label: "Diagram: one account splitting into a 503A patient path and a 503B office path" },
  { id: "prop-4", title: "One status timeline", short: "Review to delivery, in one list.", text: "Every order moves through the same list: pharmacy review, compounding, shipment and delivery. Live tracking is pushed to your dashboard, and delivery confirmations and refill reminders go out automatically.", points: ["Shipped to the clinic or straight to the patient", "Delivery confirmations sent automatically", "Refills from the same patient record"], link: { label: "See it in a demo", href: "?view=request-demo" }, fig: "Status timeline", tag: "5 states · 1 list", label: "Diagram: an order moving from submitted to delivered on one timeline", note: "Illustrative. Example Patient is fictional." },
  { id: "prop-5", title: "Records travel with the order", short: "Kept per patient and per business.", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained per patient and per business, next to the order they belong to, for audit and board inquiries.", points: ["Retained for audit and board inquiries", "503A and 503B records kept apart", "Receipts kept with the order"], link: { label: "Read the FAQ", href: "#faq" }, fig: "Order record", tag: "6 records · 1 order", label: "Diagram: six kinds of record attached to one order", note: "Illustrative. Example Patient is fictional." },
];

const onboarding = [
  { id: "demo", file: "01-demo", comment: "// a walkthrough of your own workflow", rows: [["catalog", "walkthrough"], ["order form", "walkthrough"], ["tracking", "walkthrough"], ["questions", "answered"]], next: "next → register online" },
  { id: "register", file: "02-register", comment: "// online, nothing to install", rows: [["business", "details added"], ["prescriber", "details added"], ["onboarding", "complete"], ["account", "awaiting activation"]], next: "next → ordering opens once activated" },
  { id: "order", file: "03-order", comment: "// one login, both order types", rows: [["503A", "patient cart"], ["503B", "office cart, after enrolling with a facility"], ["pharmacies", "17 partners"], ["payment", "clinic pays | patient link"]], next: "then → tracked to the door" },
];

const sourcing = [
  ["For", "One named patient", "In-office care"],
  ["Filled by", "State-licensed 503A pharmacy", "FDA-registered 503B outsourcing facility"],
  ["Ships to", "Clinic or patient", "Your practice"],
  ["Cart", "Patient cart", "Office cart"],
  ["Requires", "A prescription for an identified patient", "Enrollment with that facility"],
];

const roles = [
  { tag: "role.prescribe", title: "Your practice", icon: Stethoscope as LucideIcon | null, text: "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.", items: ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"] },
  { tag: "role.connect", title: "ScriptLinkRx", icon: null, text: "Connects the two. One catalog, one order workflow and one place to track, pay and keep records.", items: ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"] },
  { tag: "role.dispense", title: "Partner pharmacies", icon: ShieldCheck, text: "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.", items: ["Review every prescription", "Compound and dispense", "Ship to the clinic or the patient"] },
];

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: PenLine, title: "E-prescribing", text: "Prescriber, patient and product on one order form. A licensed prescriber signs before it is sent. No paperwork, no faxes." },
  { icon: Tag, title: "Prices before you order", text: "Each pharmacy’s price is on the product before checkout, so the choice is made with the number in view." },
  { icon: Link2, title: "Clinic-pay or patient link", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link." },
  { icon: Truck, title: "Live tracking", text: "Shipped to the clinic or straight to the patient, with tracking pushed to your dashboard." },
  { icon: RefreshCw, title: "Refills on the same record", text: "Refills are managed from the patient record, and refill reminders go out automatically." },
  { icon: ShieldCheck, title: "Controlled substances", text: "For prescribers with a DEA registration. The order page names the pharmacy the prescriber sends the prescription to." },
];

const trust: { icon: LucideIcon; title: string; text: string; badge?: boolean }[] = [
  { icon: BadgeCheck, title: "LegitScript certified", text: "ScriptLinkRx is LegitScript certified.", badge: true },
  { icon: ShieldCheck, title: "Independently licensed partners", text: "Each pharmacy and outsourcing facility reviews every prescription and is responsible for its own compliance." },
  { icon: MapPin, title: "State licensure on every order", text: "The catalog only shows products from pharmacies licensed to ship to the patient’s state." },
  { icon: FolderLock, title: "503A and 503B kept apart", text: "Separate carts, checkouts and records for patient prescriptions and office-use orders." },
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
  { label: "Platform", links: [{ label: "Architecture", href: "#architecture" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Features", href: "#features" }, { label: "Getting started", href: "#start" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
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

// `live` is true while the element is on screen and the tab is visible; `seen` latches the first time.
// Figures carry data-live so their CSS loops pause offscreen, and timers only run while live.
function useLive<T extends Element>() {
  const ref = useRef<T>(null);
  const [live, setLive] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => { const on = visible && !document.hidden; setLive(on); if (on) setSeen(true); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0.2 });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return [ref, live, seen] as const;
}

function useTicker(count: number, ms: number, run: boolean) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!run) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % count), ms);
    return () => window.clearInterval(timer);
  }, [count, ms, run]);
  return index;
}

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="tso-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Arrow({ href, children }: { href: string; children: ReactNode }) {
  return <a className="tso-link" href={href}>{children}<span aria-hidden="true">→</span></a>;
}

// Hero: one order written out as a record. Bracketed numbers link to the property each line relies on.
function OrderRecord({ reduced }: { reduced: boolean }) {
  const [ref, live] = useLive<HTMLElement>();
  const tick = useTicker(statuses.length, 1900, live && !reduced);
  const lines: { key: string; value: ReactNode; ref?: number }[] = [
    { key: "type", value: <><span className="tso-s">"503A"</span> <span className="tso-c">{"// patient-specific"}</span></>, ref: 3 },
    { key: "patient", value: <><span className="tso-s">"Example Patient"</span> <span className="tso-c">{"// ships to TX"}</span></>, ref: 2 },
    { key: "catalog", value: <><span className="tso-s">"5,000+ SKUs"</span> <span className="tso-o">from</span> 17 partners</>, ref: 1 },
    { key: "pharmacy", value: <><span className="tso-f">licensedIn</span>(<span className="tso-s">"TX"</span>) <span className="tso-c">{"// price shown first"}</span></>, ref: 2 },
    { key: "prescriber", value: <span className="tso-s">"signs before sending"</span> },
    { key: "payment", value: <><span className="tso-s">"clinic"</span> <span className="tso-o">|</span> <span className="tso-s">"patient link"</span></> },
    { key: "status", value: <ol className="tso-status">{statuses.map((status, index) => <li key={status} data-now={!reduced && index === tick}><span>{status.toLowerCase()}</span></li>)}</ol>, ref: 4 },
    { key: "records", value: <span className="tso-s">"attached to this order"</span>, ref: 5 },
  ];
  return <figure ref={ref} className="tso-record" data-live={live} aria-label="Illustrative order record: one order and the network properties it relies on">
    <div className="tso-window">
      <div className="tso-window-bar"><span className="tso-tab tso-tab-on">order.record</span><span className="tso-window-label">Illustrative</span></div>
      <div className="tso-code">
        <p className="tso-c" style={{ "--i": 0 } as CSSProperties}>{"// one order, as the network routes it"}</p>
        <dl>{lines.map((line, index) => <div key={line.key} style={{ "--i": index + 1 } as CSSProperties}>
          <dt>{line.key}</dt>
          <dd><div>{line.value}</div>{line.ref ? <a className="tso-ref" href={`#prop-${line.ref}`} aria-label={`Property ${pad(line.ref)}: ${properties[line.ref - 1].title}`}>{pad(line.ref)}</a> : null}</dd>
        </div>)}</dl>
        <p className="tso-c" style={{ "--i": lines.length + 1 } as CSSProperties}>{"// sent from one account. no fax."}<span className="tso-caret" aria-hidden="true" /></p>
      </div>
    </div>
    <figcaption>Illustrative. Patient and order are fictional. Bracketed numbers link to the five properties below.</figcaption>
  </figure>;
}

/* ---------- Property figures (blueprints) ---------- */

const sources = ["Rush Pharmacy FL", "Pharmko", "Striker Pharmacy", "Precision Compounding", "Thesis Pharmacy", "Wells Pharmacy"];

function FigCatalog() {
  return <div className="tso-cat">
    <ul className="tso-cat-src">
      {sources.map((name, index) => <li key={name} style={{ "--i": index } as CSSProperties}><span>src.{pad(index + 1)}</span>{name}<i /></li>)}
      <li className="tso-cat-more" style={{ "--i": sources.length } as CSSProperties}><span>+11</span>more partners<i /></li>
    </ul>
    <div className="tso-cat-box">
      <p className="tso-cat-title"><Search size={13} />one catalog</p>
      <p className="tso-cat-search">Search 5,000+ products<i /></p>
      <dl>
        <div><dt>sources</dt><dd>17 pharmacies</dd></div>
        <div><dt>skus</dt><dd>5,000+</dd></div>
        <div><dt>price</dt><dd>on the product</dd></div>
        <div><dt>login</dt><dd>1</dd></div>
      </dl>
    </div>
  </div>;
}

const licences = [
  { name: "Pharmacy A", states: ["TX", "FL", "AZ"] }, { name: "Pharmacy B", states: ["TX", "NY"] }, { name: "Pharmacy C", states: ["FL", "NY", "AZ"] },
  { name: "Pharmacy D", states: ["TX", "FL", "NY", "AZ"] }, { name: "Pharmacy E", states: ["AZ"] }, { name: "Pharmacy F", states: ["FL", "TX"] },
];
const filterStates = ["TX", "FL", "NY", "AZ"];

function FigFilter({ state }: { state: string }) {
  const shown = licences.filter(item => item.states.includes(state)).length;
  return <div className="tso-filter">
    <p className="tso-query"><span className="tso-k">patient.state</span><span className="tso-o">=</span><b key={state}>{state}</b></p>
    <p className="tso-gate"><span>licensure filter</span></p>
    <ul>{licences.map(item => { const on = item.states.includes(state); return <li key={item.name} data-on={on}><strong>{item.name}</strong><span>{item.states.join(" · ")}</span><em>{on ? "shown" : "hidden"}</em></li>; })}</ul>
    <p className="tso-out">catalog <span className="tso-o">→</span> <b>{shown} of {licences.length}</b> pharmacies shown for {state}</p>
  </div>;
}

const lanes = [
  { tag: "503A", label: "patient-specific", icon: UserRound, stops: ["Patient cart", "State-licensed pharmacy", "Clinic or patient"] },
  { tag: "503B", label: "office-use", icon: Building2, stops: ["Office cart", "FDA-registered facility", "Your practice"] },
];

function Lane({ lane }: { lane: typeof lanes[number] }) {
  return <div className="tso-lane">
    <p className="tso-lane-tag"><lane.icon size={13} /><strong>{lane.tag}</strong>{lane.label}</p>
    <div className="tso-lane-track"><ol>{lane.stops.map(stop => <li key={stop}>{stop}</li>)}</ol><i /></div>
  </div>;
}

function FigPaths() {
  return <div className="tso-paths">
    <p className="tso-paths-root"><img src={landingAsset("new_logo.svg")} width="15" height="12" alt="" />one account</p>
    <Lane lane={lanes[0]} />
    <p className="tso-paths-rule">kept separate · carts · checkouts · records</p>
    <Lane lane={lanes[1]} />
  </div>;
}

function FigTimeline({ step }: { step: number }) {
  return <div className="tso-time" data-end={step === statuses.length - 1} style={{ "--p": step / (statuses.length - 1) } as CSSProperties}>
    <p className="tso-time-head"><span className="tso-k">order</span>Example Patient · 503A<em>live</em></p>
    <ol>{statuses.map((status, index) => <li key={status} data-state={index < step ? "done" : index === step ? "now" : "next"}>
      <i>{index < step ? <Check size={12} strokeWidth={3} /> : null}</i><span>{pad(index)}</span><strong>{status}</strong>
    </li>)}</ol>
    <dl className="tso-time-meta"><div><dt>ships to</dt><dd>clinic | patient</dd></div><div><dt>tracking</dt><dd>your dashboard</dd></div></dl>
    <p className="tso-loop"><RefreshCw size={13} />refill reminder <span className="tso-o">→</span> same patient record</p>
  </div>;
}

const records: [string, LucideIcon][] = [["Directions", FileText], ["Reason to compound", PenLine], ["Clinical notes", Stethoscope], ["Prescription records", ClipboardList], ["Receipts", CreditCard], ["Order history", History]];

function FigRecords() {
  return <div className="tso-rec">
    <div className="tso-rec-order"><p>order · 503A</p><strong>Example Patient</strong><span>per patient</span><span>per business</span></div>
    {records.map(([label, Icon], index) => <p key={label} className="tso-rec-file" style={{ "--i": index } as CSSProperties}><Icon size={14} />{label}<Check size={13} /></p>)}
  </div>;
}

function PropertyBlock({ item, index, reduced }: { item: Property; index: number; reduced: boolean }) {
  const [ref, live, seen] = useLive<HTMLElement>();
  const run = live && !reduced;
  const stateTick = useTicker(filterStates.length, 2600, run && index === 1);
  const stepTick = useTicker(statuses.length, 1500, run && index === 3);
  const n = pad(index + 1);
  const figure = index === 0 ? <FigCatalog /> : index === 1 ? <FigFilter state={filterStates[stateTick]} /> : index === 2 ? <FigPaths /> : index === 3 ? <FigTimeline step={reduced ? statuses.length - 1 : stepTick} /> : <FigRecords />;
  return <article id={item.id} className="tso-prop" data-flip={index % 2 === 1} aria-labelledby={`${item.id}-title`}>
    <div className="tso-prop-copy">
      <p className="tso-prop-num" aria-hidden="true">{n}</p>
      <p className="tso-label">Property {n} / 05</p>
      <h3 id={`${item.id}-title`}>{item.title}</h3>
      <p className="tso-prop-text">{item.text}</p>
      <ul className="tso-points">{item.points.map(point => <li key={point}>{point}</li>)}</ul>
      <Arrow href={item.link.href}>{item.link.label}</Arrow>
    </div>
    <div className="tso-prop-stage">
      <figure ref={ref} className="tso-fig" data-live={run} data-seen={seen || reduced} aria-label={item.label}>
        <figcaption className="tso-fig-bar"><span>Fig. {n}</span><span>{item.fig}</span><span>{item.tag}</span></figcaption>
        <div className="tso-fig-body" aria-hidden="true">{figure}</div>
        {item.note && <p className="tso-fig-note">{item.note}</p>}
        <span className="tso-ticks" aria-hidden="true"><i /><i /><i /><i /></span>
      </figure>
    </div>
  </article>;
}

function StartTabs() {
  const [tab, setTab] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = { ArrowRight: tab + 1, ArrowLeft: tab - 1, Home: 0, End: onboarding.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + onboarding.length) % onboarding.length;
    setTab(next);
    tabs.current[next]?.focus();
  };
  const current = onboarding[tab];
  return <div className="tso-window tso-start-window">
    <div className="tso-window-bar">
      <div className="tso-tabs" role="tablist" aria-label="Getting started, step by step" onKeyDown={onKey}>
        {onboarding.map((item, index) => <button key={item.id} ref={element => { tabs.current[index] = element; }} type="button" role="tab" id={`tso-tab-${item.id}`} className="tso-tab" aria-selected={tab === index} aria-controls="tso-start-panel" tabIndex={tab === index ? 0 : -1} onClick={() => setTab(index)}>{item.file}</button>)}
      </div>
      <span className="tso-window-label">Onboarding</span>
    </div>
    <div id="tso-start-panel" key={current.id} className="tso-code tso-tabpanel" role="tabpanel" aria-labelledby={`tso-tab-${current.id}`}>
      <p className="tso-c">{current.comment}</p>
      <dl>{current.rows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd><span className="tso-s">"{value}"</span></dd></div>)}</dl>
      <p className="tso-next">{current.next}</p>
    </div>
  </div>;
}

/* ---------- Page ---------- */

export function TursoLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const [compareRef, compareLive] = useLive<HTMLDivElement>();

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1101px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <a className="tso-bar" href="#coverage">17 partner pharmacies, licensed across all 50 states and DC. <strong>See coverage →</strong></a>

    <header className="tso-header">
      <div className="tso-frame tso-header-row">
        <Brand />
        <nav className="tso-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="tso-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="tso-login" href="?view=login">Log in</a>
          <a className="tso-btn tso-btn-mint tso-btn-sm tso-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="tso-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="tso-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="tso-mobile-nav" className="tso-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="tso-btn tso-btn-mint" href="?view=request-demo">Book a demo</a>
        <a className="tso-btn tso-btn-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="tso-section" aria-labelledby="tso-hero-title">
      <div className="tso-frame">
        <div className="tso-hero-grid">
          <div className="tso-hero-copy">
            <p className="tso-label tso-kicker"><i aria-hidden="true" />Compounding, ordered as one network</p>
            <h1 id="tso-hero-title">Seventeen pharmacies.<br /><span>One way to order.</span></h1>
            <p className="tso-lede">Licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities, behind one catalog and one account. Patient-specific and office-use ordering for clinics, med spas and telehealth practices.</p>
            <div className="tso-actions"><a className="tso-btn tso-btn-mint" href="?view=request-demo">Book a demo</a><a className="tso-btn tso-btn-line" href="?view=register">Get started</a></div>
            <ul className="tso-hero-facts" aria-label="The network today">{facts.map(item => <li key={item.label}><strong>{item.value}</strong> {item.label}</li>)}</ul>
          </div>
          <OrderRecord reduced={reduced} />
        </div>
        <div className="tso-logos">
          <p>Filled by independently licensed pharmacies</p>
          <ul aria-label="Selected partner pharmacies">{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        </div>
        <p className="tso-fine tso-logos-note">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section id="network" className="tso-section" aria-labelledby="tso-problem-title">
      <div className="tso-frame tso-pad">
        <div className="tso-card">
          <div className="tso-problem-head">
            <p className="tso-label">{"// the old way"}</p>
            <h2 id="tso-problem-title">Ordering was never designed for a practice with patients in many states.</h2>
            <p>Each pharmacy has its own portal, its own login and its own way to check an order. Ordering from 17 pharmacies that way means 17 logins and 17 workflows, and a licensure check for every patient’s state.</p>
            <p><span className="tso-mint">ScriptLinkRx puts the network behind one account,</span> with one catalog and one order flow.</p>
          </div>
          <div ref={compareRef} className="tso-compare" data-live={compareLive && !reduced}>
            <div className="tso-compare-side">
              <h3>Portal by portal</h3>
              <p>A login per pharmacy</p>
              <ul className="tso-portals" aria-label="Nine of 17 separate pharmacy portals">{Array.from({ length: 9 }, (_, index) => <li key={index} style={{ "--r": `${((index * 7) % 5) - 2}deg` } as CSSProperties}><strong>P{index + 1}</strong><span>own login</span></li>)}</ul>
              <p className="tso-compare-foot">17 logins · 17 workflows</p>
            </div>
            <div className="tso-compare-side">
              <h3><img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" />ScriptLinkRx</h3>
              <p>One account for the network</p>
              <p className="tso-plane">One catalog · one order flow</p>
              <div className="tso-fleet">
                <p>Partner pharmacies</p>
                <ul>{network.slice(0, 9).map((name, index) => <li key={name} style={{ "--i": index } as CSSProperties}><strong>{name}</strong><span>licensed partner</span></li>)}</ul>
              </div>
              <p className="tso-compare-foot tso-mint">1 login · 1 workflow · 17 partners</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="architecture" className="tso-section" aria-labelledby="tso-arch-title">
      <div className="tso-frame tso-pad">
        <div className="tso-arch-head">
          <p className="tso-label">{"// architecture"}</p>
          <h2 id="tso-arch-title">Five properties of the network, true of every order you place.</h2>
          <p>Not settings to switch on later. This is how ScriptLinkRx is put together, from the catalog to the record.</p>
        </div>
        <ol className="tso-index">{properties.map((item, index) => <li key={item.id}><a href={`#${item.id}`}>
          <span className="tso-num">{pad(index + 1)}</span><strong>{item.title}</strong><span>{item.short}</span><em>Fig. {pad(index + 1)} <ArrowRight size={14} aria-hidden="true" /></em>
        </a></li>)}</ol>
      </div>
      <div className="tso-frame tso-props">{properties.map((item, index) => <PropertyBlock key={item.id} item={item} index={index} reduced={reduced} />)}</div>
    </section>

    <section id="start" className="tso-section" aria-labelledby="tso-start-title">
      <div className="tso-frame tso-pad tso-start">
        <div className="tso-start-copy">
          <p className="tso-label">{"// getting started"}</p>
          <h2 id="tso-start-title">From demo to first order. Nothing to install.</h2>
          <p>Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated.</p>
          <div className="tso-actions"><a className="tso-btn tso-btn-mint" href="?view=request-demo">Book a demo</a><Arrow href="?view=register">Get started</Arrow></div>
        </div>
        <StartTabs />
      </div>
    </section>

    <section id="sourcing" className="tso-section" aria-labelledby="tso-source-title">
      <div className="tso-frame tso-pad">
        <div className="tso-card tso-source">
          <div className="tso-source-copy">
            <p className="tso-label">{"// 503A & 503B"}</p>
            <h2 id="tso-source-title">503A for one named patient. 503B for the practice.</h2>
            <p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</p>
            <div className="tso-source-links"><Arrow href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide</Arrow><Arrow href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide</Arrow></div>
            <p className="tso-dea"><ShieldCheck size={16} aria-hidden="true" /><span>Controlled substances are available to prescribers with a DEA registration. The prescriber sends the prescription from their own e-prescribing software to the pharmacy named on the order page.</span></p>
          </div>
          <table className="tso-spec">
            <caption className="tso-sr">503A and 503B ordering compared</caption>
            <thead><tr><td /><th scope="col"><span>503A</span>Patient-specific</th><th scope="col"><span>503B</span>Office-use</th></tr></thead>
            <tbody>{sourcing.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="roles" className="tso-section" aria-labelledby="tso-roles-title">
      <div className="tso-frame tso-pad">
        <div className="tso-center">
          <p className="tso-label">{"// who does what"}</p>
          <h2 id="tso-roles-title">Not a pharmacy. Not a prescriber. The platform between them.</h2>
          <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
        </div>
        <div className="tso-roles">{roles.map(role => <article key={role.title} className={role.icon ? undefined : "tso-role-us"}>
          <p className="tso-role-tag">{role.tag}</p>
          <h3>{role.icon ? <role.icon size={18} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" />}{role.title}</h3>
          <p>{role.text}</p>
          <ul>{role.items.map(entry => <li key={entry}>{entry}</li>)}</ul>
        </article>)}</div>
      </div>
    </section>

    <section id="features" className="tso-section" aria-labelledby="tso-features-title">
      <div className="tso-frame tso-pad">
        <div className="tso-head-row">
          <div><p className="tso-label">{"// features"}</p><h2 id="tso-features-title">Everything else an order needs, in the same account.</h2></div>
          <p>For patient prescriptions and office-use orders alike, from the order form to the refill.</p>
        </div>
        <div className="tso-features"><ul>{features.map((item, index) => <li key={item.title}>
          <p className="tso-feature-top"><item.icon size={20} aria-hidden="true" /><span>F/{pad(index + 1)}</span></p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </li>)}</ul></div>
      </div>
    </section>

    <section id="coverage" className="tso-section" aria-labelledby="tso-coverage-title">
      <div className="tso-frame tso-pad">
        <div className="tso-head-row">
          <div><p className="tso-label">{"// coverage"}</p><h2 id="tso-coverage-title">Your patient’s state decides what you see.</h2></div>
          <p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p>
        </div>
        <div className="tso-map"><LandingCoverage /></div>
        <p className="tso-fine tso-map-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="tso-section" aria-labelledby="tso-trust-title">
      <div className="tso-frame tso-pad">
        <div className="tso-trust">
          <div className="tso-trust-copy">
            <p className="tso-label">{"// compliance"}</p>
            <h2 id="tso-trust-title">Licensed at every step. Certified as a platform.</h2>
            <p>ScriptLinkRx is not a pharmacy and does not prescribe. Every order is filled by an independently licensed pharmacy or outsourcing facility, and compounded medications are not FDA-approved.</p>
            <a className="tso-btn tso-btn-line" href="?view=request-demo">Talk to the team</a>
          </div>
          <ul className="tso-trust-list">{trust.map(item => <li key={item.title}>
            <span className="tso-trust-icon"><item.icon size={18} aria-hidden="true" /></span>
            <div><strong>{item.title}</strong><p>{item.text}</p></div>
            {item.badge && <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />}
          </li>)}</ul>
        </div>
        <dl className="tso-facts">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </div>
    </section>

    <section id="faq" className="tso-section" aria-labelledby="tso-faq-title">
      <div className="tso-frame tso-pad tso-faq">
        <div className="tso-faq-side">
          <p className="tso-label">{"// faq"}</p>
          <h2 id="tso-faq-title">Questions, answered plainly.</h2>
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="tso-faq-list">{faqs.map((item, index) => <div key={item.q} data-open={open === index}>
          <h3><button type="button" aria-expanded={open === index} aria-controls={`tso-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>Q.{pad(index + 1)}</span><span>{item.q}</span><ChevronDown size={18} aria-hidden="true" /></button></h3>
          <div id={`tso-faq-${index}`} className="tso-faq-answer" role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
        </div>)}</div>
      </div>
    </section>

    <section id="cta" className="tso-section" aria-labelledby="tso-closing-title">
      <div className="tso-frame tso-closing">
        <p className="tso-label">{"// for clinics, med spas and telehealth practices"}</p>
        <h2 id="tso-closing-title">Seventeen pharmacies.<br /><span>One way to order.</span></h2>
        <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        <div className="tso-actions"><a className="tso-btn tso-btn-mint" href="?view=request-demo">Book a demo</a><a className="tso-btn tso-btn-line" href="?view=register">Get started</a></div>
        <p className="tso-fine">ScriptLinkRx is not a pharmacy and does not prescribe.</p>
      </div>
    </section>

    <footer className="tso-footer">
      <div className="tso-frame">
        <div className="tso-footer-top">
          <div className="tso-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="tso-footer-col"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="tso-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="tso-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
