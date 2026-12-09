import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronDown, ClipboardList, CreditCard, EyeOff, FileCheck2, FolderLock, MapPin, Menu, Pause, Play, RefreshCw, Search, ShieldCheck, Stethoscope, Tag, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingGlean.css";

// Laid out after glean.com: a bright white page with soft blue and violet glows, a centred hero over a
// large product panel, a logo wall, numbered platform rows with looping product panels where the
// reference plays videos, a row of large stat tiles, industry-style tabs and a "built for enterprise"
// badge row. Here the product panel is a catalog search that filters results by the patient's state.
// Figures are the four the other versions use. Patients, pharmacies A to E and their licences in the
// mock-ups are fictional and labelled as illustrative.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#product" },
  { label: "Network", href: "#network" },
  { label: "503A & 503B", href: "#pathways" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

/* ---------- Illustrative catalog for the hero search (fictional pharmacies and licences) ---------- */

const demoStates = [
  { code: "TX", name: "Texas", city: "Austin" }, { code: "FL", name: "Florida", city: "Tampa" }, { code: "CA", name: "California", city: "San Diego" },
  { code: "NY", name: "New York", city: "Albany" }, { code: "AZ", name: "Arizona", city: "Phoenix" },
];
const demoLicences: Record<string, string[]> = { A: ["TX", "FL", "AZ"], B: ["TX", "CA", "NY"], C: ["FL", "CA", "NY", "AZ"], D: ["TX", "FL", "CA"], E: ["NY", "AZ", "CA"] };
const demoCatalog = [
  { product: "Testosterone Cypionate", form: "Injectable", pharmacies: ["A", "B", "D", "E"] },
  { product: "Sermorelin", form: "Injectable", pharmacies: ["A", "B", "C", "D"] },
  { product: "Glutathione", form: "Injectable", pharmacies: ["A", "C", "D", "E"] },
  { product: "NAD+ Injection", form: "Injectable", pharmacies: ["A", "C", "E"] },
  { product: "Minoxidil / Finasteride Solution", form: "Topical", pharmacies: ["B", "C", "E"] },
  { product: "Oxytocin Sublingual Troche", form: "Troche", pharmacies: ["A", "D"] },
];
const script = [
  { query: "Testosterone Cypionate", state: "TX" }, { query: "Sermorelin", state: "CA" }, { query: "Glutathione", state: "FL" },
  { query: "NAD+ Injection", state: "NY" }, { query: "Minoxidil / Finasteride", state: "AZ" },
];
const suggestions = ["Testosterone", "Sermorelin", "Glutathione", "NAD+", "Minoxidil"];

const stats = [
  { value: 17, suffix: "", label: "Partner pharmacies", text: "Every partner pharmacy sits behind one login and one catalog.", art: "network" },
  { value: 5000, suffix: "+", label: "Product SKUs", text: "Injectable, topical and oral preparations in one searchable catalog.", art: "catalog" },
  { value: 1250, suffix: "+", label: "Clinics", text: "Clinics that order compounded medications through ScriptLinkRx.", art: "clinics" },
  { value: 50, suffix: "", label: "States and DC", text: "Partner pharmacies hold licenses across all 50 states and DC.", art: "states" },
] as const;

const platform = [
  { n: "01", kicker: "Search", title: "One search across the whole network", text: "Every partner pharmacy’s products sit in one catalog of 5,000+ SKUs. The search starts in one place instead of seventeen portals.", points: ["17 partner pharmacies, 1 login", "503A and 503B ordering in one account"], art: "search", label: "Illustration: five pharmacies feeding one catalog search" },
  { n: "02", kicker: "Filter", title: "The patient’s state is part of the search", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state.", points: ["Licensure checked before you choose", "Each pharmacy’s price shown before you order"], art: "filter", label: "Illustration: a pharmacy not licensed in the patient’s state is hidden" },
  { n: "03", kicker: "Send", title: "Prescribe and send in under a minute", text: "Build the order in the portal with prescriber, patient and product, then send it. No paperwork, no faxes.", points: ["E-prescribing built in", "Clinic-pay or a secure patient payment link"], art: "send", label: "Illustration: an order form filled in, signed and sent" },
  { n: "04", kicker: "Track", title: "Follow every order to the door", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard.", points: ["Delivery confirmations sent automatically", "Refills from the same patient record"], art: "track", label: "Illustration: an order moving from pharmacy review to delivery" },
] as const;

const pathways = [
  { id: "503a", code: "503A", tab: "Patient-specific", title: "Compounded for one named patient", text: "Patient-specific prescriptions go to state-licensed 503A pharmacies, and the catalog is filtered to the patient’s state.", rows: [[UserRound, "For", "One named patient, prescribed and signed by a licensed prescriber"], [MapPin, "Filled by", "A pharmacy licensed in the patient’s state"], [Truck, "Ships to", "The clinic, or straight to the patient"]] as [LucideIcon, string, string][], query: "Sermorelin", scope: "Example Patient · ships to CA", result: "Sermorelin · Injectable", lines: ["Only pharmacies licensed in California", "Price shown before checkout", "Prescriber signs before sending"], link: { label: "503A ordering guide", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` } },
  { id: "503b", code: "503B", tab: "Office use", title: "Office-use stock for your practice", text: "Office-use medications are compounded in batches by FDA-registered outsourcing facilities and shipped to the practice, after the clinic enrolls with that facility.", rows: [[Building2, "For", "In-office administration at your practice"], [ShieldCheck, "Filled by", "An FDA-registered 503B outsourcing facility"], [Truck, "Ships to", "Your practice"]] as [LucideIcon, string, string][], query: "Glutathione", scope: "Office cart · your practice", result: "Glutathione · Office use", lines: ["Available after enrollment with the facility", "Separate cart and checkout", "Kept apart from patient records"], link: { label: "503B ordering guide", href: `${SITE}/solutions/503b-office-use-ordering` } },
];

const features: [LucideIcon, string, string][] = [
  [Tag, "Prices before you order", "Each pharmacy’s price is on the product before the order is placed."],
  [CreditCard, "Clinic-pay or patient-pay", "Pay as the clinic and bill the patient yourself, or send a secure payment link."],
  [RefreshCw, "Refills on the same record", "Refills run from the same patient record, with reminders sent automatically."],
  [FolderLock, "Records for audits", "Directions, reason to compound, clinical notes, prescriptions, receipts and order history, per patient and per business."],
  [ShieldCheck, "Controlled substances", "For prescribers with a DEA registration. The order page names the pharmacy to send the prescription to."],
  [Building2, "Office-use stock", "Order 503B products for in-office care once you have enrolled with the facility."],
];

const trust = [
  { tag: "503A", title: "State-licensed pharmacies", text: "Patient-specific prescriptions, compounded for one named patient." },
  { tag: "503B", title: "FDA-registered facilities", text: "Office-use medications, after the clinic enrolls." },
  { tag: "Rx", title: "Licensed prescribers sign", text: "Every prescription is for an identified patient." },
  { tag: "State", title: "Licensure filtering", text: "Only pharmacies licensed for the patient’s state are shown." },
  { tag: "Audit", title: "Records kept", text: "Per patient and per business, for audit and board inquiries." },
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
  { label: "Platform", links: [{ label: "Product", href: "#product" }, { label: "503A & 503B", href: "#pathways" }, { label: "Features", href: "#features" }, { label: "View catalog", href: "?view=sales-catalog" }] },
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

// `active`: on screen and the tab is visible (timers and loops wait for it). `seen` latches the first time.
function useOnScreen<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => { setActive(visible && !document.hidden); if (visible) setSeen(true); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [threshold]);
  return [ref, active, seen] as const;
}

// Counts up once to the true figure; with reduced motion it starts there.
function useCountUp(target: number, run: boolean, reduced: boolean) {
  const [value, setValue] = useState(reduced ? target : 0);
  useEffect(() => {
    if (reduced) { setValue(target); return; }
    if (!run) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1500);
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [run, reduced, target]);
  return value;
}

/* ---------- Small parts ---------- */

const v = (n: number) => ({ "--gln-i": n }) as CSSProperties;

function Brand() {
  return <a className="gln-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="gln-eyebrow"><i aria-hidden="true" />{children}</p>;
}

function Heading({ id, eyebrow, title, children, center = false }: { id: string; eyebrow: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return <div className="gln-heading" data-center={center}>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 id={id}>{title}</h2>
    {children && <p>{children}</p>}
  </div>;
}

function Mark({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return <>{text.slice(0, at)}<mark>{text.slice(at, at + query.length)}</mark>{text.slice(at + query.length)}</>;
}

const names = (ids: string[]) => ids.length === 1 ? `Pharmacy ${ids[0]} is` : `Pharmacies ${ids.slice(0, -1).join(", ")} and ${ids[ids.length - 1]} are`;

/* ---------- Hero: the catalog search (illustrative) ---------- */

function SearchPanel({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>(0.25);
  const [auto, setAuto] = useState(true);
  const [demo, setDemo] = useState({ index: 0, chars: 0, erase: false });
  const [userQuery, setUserQuery] = useState("");
  const [userState, setUserState] = useState("TX");
  const [focused, setFocused] = useState(false);
  const step = script[demo.index];
  const query = auto ? (reduced ? step.query : step.query.slice(0, demo.chars)) : userQuery;
  const code = auto ? step.state : userState;
  const place = demoStates.find(item => item.code === code) ?? demoStates[0];

  // Types a query, holds the results, erases it, then moves to the next patient's state.
  useEffect(() => {
    if (!auto || reduced || !active) return;
    let delay: number, next: typeof demo;
    if (!demo.erase) {
      if (demo.chars < step.query.length) { delay = demo.chars === 0 ? 650 : 46 + ((demo.chars * 37) % 44); next = { ...demo, chars: demo.chars + 1 }; }
      else { delay = 3600; next = { ...demo, erase: true }; }
    } else if (demo.chars > 0) { delay = 20; next = { ...demo, chars: demo.chars - 1 }; }
    else { delay = 420; next = { index: (demo.index + 1) % script.length, chars: 0, erase: false }; }
    const timer = window.setTimeout(() => setDemo(next), delay);
    return () => window.clearTimeout(timer);
  }, [auto, reduced, active, demo, step]);

  const take = (next: { query?: string; state?: string }) => { setAuto(false); setUserQuery(next.query ?? query); setUserState(next.state ?? code); };
  const toggle = () => { if (auto) take({}); else { setDemo({ index: 0, chars: 0, erase: false }); setAuto(true); } };

  const q = query.trim().toLowerCase();
  const matches = demoCatalog.filter(item => item.product.toLowerCase().includes(q)).flatMap(item => item.pharmacies.map(id => ({ ...item, id, licensed: demoLicences[id].includes(code) })));
  const shown = matches.filter(item => item.licensed);
  const hidden = matches.filter(item => !item.licensed);
  const hiddenIds = [...new Set(hidden.map(item => item.id))].sort();

  return <figure ref={ref} className="gln-panel" aria-labelledby="gln-panel-caption">
    <div className="gln-panel-bar" aria-hidden="true">
      <span className="gln-panel-dots"><i /><i /><i /></span>
      <span className="gln-panel-title"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />Catalog</span>
      <span className="gln-panel-tabs"><b data-on="true">Patient · 503A</b><b>Office use · 503B</b></span>
    </div>
    <div className="gln-panel-body">
      <div className="gln-rail">
        <p className="gln-rail-label">Patient</p>
        <div className="gln-patient"><span aria-hidden="true">EP</span><p><strong>Example Patient</strong><small key={code}>{place.city}, {place.code}</small></p></div>
        <p className="gln-rail-label" id="gln-state-label">Ships to</p>
        <div className="gln-states" role="group" aria-labelledby="gln-state-label">
          {demoStates.map(item => <button key={item.code} type="button" aria-pressed={item.code === code} aria-label={`${item.code}, ${item.name}`} onClick={() => take({ state: item.code })}>{item.code}</button>)}
        </div>
        <p className="gln-rail-note"><ShieldCheck size={14} aria-hidden="true" />Licensure filter on</p>
      </div>
      <div className="gln-main">
        <div className="gln-field" role="search">
          <Search size={20} aria-hidden="true" />
          <span className="gln-input">
            <input type="search" value={query} placeholder="Search 5,000+ products" aria-label="Search the illustrative catalog" aria-controls="gln-results" autoComplete="off" spellCheck={false}
              onFocus={() => { setFocused(true); if (auto) take({}); }} onBlur={() => setFocused(false)} onChange={event => take({ query: event.target.value })} />
            {auto && !reduced && !focused && <span className="gln-ghost" aria-hidden="true">{query}</span>}
          </span>
          <span className="gln-scope"><MapPin size={13} aria-hidden="true" />{code}</span>
        </div>
        <div className="gln-try"><span>Try</span>{suggestions.map(item => <button key={item} type="button" onClick={() => take({ query: item })}>{item}</button>)}</div>
        <div className="gln-results-head">
          <p aria-live={auto ? "off" : "polite"}><strong>{shown.length} {shown.length === 1 ? "result" : "results"}</strong> from pharmacies licensed in {place.name}</p>
          <span>Prices shown before checkout</span>
        </div>
        <ul id="gln-results" className="gln-results">
          {shown.slice(0, 4).map(item => <li key={`${item.product}-${item.id}`}>
            <b className="gln-mono" data-id={item.id} aria-hidden="true">{item.id}</b>
            <p><strong><Mark text={item.product} query={q} /></strong><small>{item.form} · Pharmacy {item.id}</small></p>
            <span className="gln-licensed"><Check size={13} aria-hidden="true" />Licensed in {code}</span>
            <span className="gln-select" aria-hidden="true">Select</span>
          </li>)}
          {shown.length > 4 && <li className="gln-more">+{shown.length - 4} more in {place.name}</li>}
          {!matches.length && <li className="gln-empty">Nothing in this preview matches “{query.trim()}”. The real catalog has 5,000+ products.</li>}
          {hidden.length > 0 && <li className="gln-hidden" key={`hidden-${code}`}><EyeOff size={14} aria-hidden="true" /><span><strong>{hidden.length} {hidden.length === 1 ? "match" : "matches"} hidden.</strong> {names(hiddenIds)} not licensed in {place.name}.</span></li>}
        </ul>
      </div>
    </div>
    <figcaption id="gln-panel-caption">
      <span>Illustrative preview. The patient, Pharmacies A to E and their licences are fictional.</span>
      {!reduced && <button type="button" onClick={toggle}>{auto ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}{auto ? "Pause demo" : "Replay demo"}</button>}
    </figcaption>
  </figure>;
}

/* ---------- Stat tiles with their own illustrations ---------- */

const tileMap = "AK0,0 ME11,0 WI6,1 VT10,1 NH11,1 WA1,2 ID2,2 MT3,2 ND4,2 MN5,2 IL6,2 MI7,2 NY9,2 MA10,2 OR1,3 NV2,3 WY3,3 SD4,3 IA5,3 IN6,3 OH7,3 PA8,3 NJ9,3 CT10,3 RI11,3 CA1,4 UT2,4 CO3,4 NE4,4 MO5,4 KY6,4 WV7,4 VA8,4 MD9,4 DE10,4 AZ2,5 NM3,5 KS4,5 AR5,5 TN6,5 NC7,5 SC8,5 DC9,5 OK4,6 LA5,6 MS6,6 AL7,6 GA8,6 HI0,7 TX4,7 FL9,7"
  .split(" ").map(cell => { const [, id, x, y] = cell.match(/^([A-Z]+)(\d+),(\d+)$/)!; return { id, x: Number(x), y: Number(y) }; });
const hash = (n: number) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };

function StatArt({ kind }: { kind: (typeof stats)[number]["art"] }) {
  if (kind === "network") {
    const nodes = Array.from({ length: 17 }, (_, i) => { const a = (i / 17) * Math.PI * 2 - Math.PI / 2; return [120 + Math.cos(a) * 100, 76 + Math.sin(a) * 58]; });
    return <svg viewBox="0 0 240 152" className="gln-art-network">
      {nodes.map(([x, y], i) => <path key={i} d={`M${x.toFixed(1)} ${y.toFixed(1)}L120 76`} pathLength={1} style={v(i)} />)}
      <circle cx="120" cy="76" r="22" className="gln-hub" />
      <image href={landingAsset("new_logo.svg")} x="108" y="66" width="24" height="20" />
      {nodes.map(([x, y], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="5.5" className="gln-node" style={v(i)} />)}
    </svg>;
  }
  if (kind === "catalog") return <svg viewBox="0 0 240 152" className="gln-art-catalog">
    {Array.from({ length: 96 }, (_, i) => { const x = (i % 16) * 15 + 4, y = Math.floor(i / 16) * 25 + 3; return <g key={i} style={v((i % 16) + Math.floor(i / 16))} data-tone={[17, 38, 61, 76, 90].includes(i) ? "on" : undefined}><rect x={x} y={y} width="8" height="4" rx="1.2" className="gln-cap" /><rect x={x - 1} y={y + 5} width="10" height="14" rx="2.5" /></g>; })}
  </svg>;
  if (kind === "clinics") return <svg viewBox="0 0 240 152" className="gln-art-clinics">
    {Array.from({ length: 40 }, (_, i) => { const x = (i % 10) * 23 + 16 + (hash(i) - .5) * 9, y = Math.floor(i / 10) * 34 + 22 + (hash(i + 40) - .5) * 10; return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} style={v(Math.floor(hash(i + 80) * 40))}><circle r="13" className="gln-ping" /><rect x="-8" y="-8" width="16" height="16" rx="4.5" /><path d="M-3.5 0h7M0-3.5v7" /></g>; })}
  </svg>;
  return <svg viewBox="0 0 228 152" className="gln-art-states">
    {tileMap.map(cell => <g key={cell.id} style={v(cell.x + cell.y * 0.35)} data-dc={cell.id === "DC" || undefined}><rect x={cell.x * 19} y={cell.y * 19} width="16" height="16" rx="3.5" /><text x={cell.x * 19 + 8} y={cell.y * 19 + 10.5}>{cell.id}</text></g>)}
  </svg>;
}

function StatTile({ stat, run, reduced }: { stat: (typeof stats)[number]; run: boolean; reduced: boolean }) {
  const value = useCountUp(stat.value, run, reduced);
  const final = `${stat.value.toLocaleString("en-US")}${stat.suffix}`;
  return <li className="gln-stat" data-art={stat.art}>
    <div className="gln-stat-art" aria-hidden="true"><StatArt kind={stat.art} /></div>
    <p className="gln-stat-num"><span aria-hidden="true">{value.toLocaleString("en-US")}{stat.suffix}</span><span className="gln-sr">{final}</span></p>
    <h3>{stat.label}</h3>
    <p>{stat.text}</p>
  </li>;
}

function Stats({ reduced }: { reduced: boolean }) {
  const [ref, active, seen] = useOnScreen<HTMLUListElement>(0.3);
  return <ul ref={ref} className="gln-stats" data-seen={seen || reduced} data-active={active}>
    {stats.map(stat => <StatTile key={stat.label} stat={stat} run={seen} reduced={reduced} />)}
  </ul>;
}

/* ---------- Platform rows: looping product panels where the reference plays videos ---------- */

function RowArt({ kind }: { kind: (typeof platform)[number]["art"] }) {
  if (kind === "search") return <div className="gln-a gln-a-search">
    <ul className="gln-a-sources">{["A", "B", "C", "D", "E"].map((id, i) => <li key={id} style={v(i)}><b className="gln-mono" data-id={id}>{id}</b>Pharmacy {id}</li>)}</ul>
    <svg className="gln-a-wires" viewBox="0 0 300 56" preserveAspectRatio="none">{[30, 90, 150, 210, 270].map((x, i) => <path key={x} d={`M${x} 0C${x} 32 150 24 150 56`} style={v(i)} />)}</svg>
    <p className="gln-a-bar"><Search size={15} />Search 5,000+ products<span>1 catalog</span></p>
    <ul className="gln-a-list">{[["Testosterone Cypionate", "A"], ["NAD+ Injection", "C"], ["Glutathione", "D"]].map(([product, id], i) => <li key={product} style={v(i)}><b className="gln-mono" data-id={id}>{id}</b><span><strong>{product}</strong><small>Injectable · Pharmacy {id}</small></span><Check size={14} /></li>)}</ul>
  </div>;
  if (kind === "filter") return <div className="gln-a gln-a-filter">
    <p className="gln-a-patient"><span>EP</span><b>Example Patient<small>Austin, Texas</small></b><em><MapPin size={12} />TX</em></p>
    <ul className="gln-a-rows">
      {["A", "B", "C"].map(id => <li key={id} data-off={id === "C" || undefined}><b className="gln-mono" data-id={id}>{id}</b><span>Pharmacy {id}<small>{id === "C" ? "Not licensed in Texas" : "Licensed in Texas"}</small></span><em>{id === "C" ? <><EyeOff size={12} />Hidden</> : <><Check size={12} />Shown</>}</em></li>)}
    </ul>
    <p className="gln-a-note"><ShieldCheck size={14} />2 of 3 pharmacies can ship to this patient</p>
  </div>;
  if (kind === "send") return <div className="gln-a gln-a-send">
    <p className="gln-a-head"><ClipboardList size={14} />New order<span>503A · patient-specific</span></p>
    <dl>{[["Prescriber", "Example Prescriber"], ["Patient", "Example Patient · TX"], ["Product", "Sermorelin"], ["Payment", "Clinic pays"]].map(([term, value], i) => <div key={term} style={v(i)}><dt>{term}</dt><dd><span>{value}</span></dd></div>)}</dl>
    <svg className="gln-a-sign" viewBox="0 0 200 40" fill="none"><path pathLength={1} d="M6 28c10-16 18-22 22-18s-8 20-2 20 14-20 20-18-4 16 2 16 10-10 16-10 2 9 8 9 12-7 20-7 10 5 18 5 16-3 26-5" /></svg>
    <p className="gln-a-toast"><Check size={14} />Sent to Pharmacy A · no fax</p>
  </div>;
  return <div className="gln-a gln-a-track">
    <p className="gln-a-head"><Truck size={14} />Order · Example Patient<span>Live</span></p>
    <div className="gln-a-progress"><i /></div>
    <ol>{["Pharmacy review", "Compounding", "Shipped", "Delivered"].map((label, i) => <li key={label} style={v(i)}><b><Check size={10} /></b>{label}</li>)}</ol>
    <p className="gln-a-toast"><RefreshCw size={14} />Refill reminder scheduled · same record</p>
  </div>;
}

function PlatformRow({ item, flip }: { item: (typeof platform)[number]; flip: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>(0.25);
  return <article ref={ref} className="gln-row" data-active={active} data-flip={flip}>
    <div className="gln-row-copy">
      <p className="gln-row-n"><span>{item.n}</span>{item.kicker}</p>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <ul>{item.points.map(point => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
    </div>
    <div className="gln-row-art" role="img" aria-label={item.label}><div aria-hidden="true"><RowArt kind={item.art} /></div></div>
  </article>;
}

/* ---------- 503A / 503B tabs ---------- */

function Pathways() {
  const [tab, setTab] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = { ArrowRight: tab + 1, ArrowLeft: tab - 1, Home: 0, End: pathways.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + pathways.length) % pathways.length;
    setTab(next);
    tabs.current[next]?.focus();
  };
  return <div className="gln-pathways">
    <div className="gln-tabs" role="tablist" aria-label="Ordering pathways">
      {pathways.map((item, i) => <button key={item.id} ref={element => { tabs.current[i] = element; }} type="button" role="tab" id={`gln-tab-${item.id}`} aria-selected={i === tab} aria-controls={`gln-tabpanel-${item.id}`} tabIndex={i === tab ? 0 : -1} onClick={() => setTab(i)} onKeyDown={onKey}><b>{item.code}</b>{item.tab}</button>)}
    </div>
    {pathways.map((item, i) => <div key={item.id} className="gln-tabpanel" role="tabpanel" id={`gln-tabpanel-${item.id}`} aria-labelledby={`gln-tab-${item.id}`} hidden={i !== tab}>
      <div className="gln-tab-copy">
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        <ul>{item.rows.map(([Icon, term, text]) => <li key={term}><span><Icon size={17} aria-hidden="true" /></span><p><strong>{term}</strong>{text}</p></li>)}</ul>
        <a className="gln-link" href={item.link.href}>{item.link.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
      <div className="gln-tab-art" role="img" aria-label={`Illustrative search for ${item.query} in the ${item.code} catalog`}>
        <div aria-hidden="true">
          <p className="gln-q"><Search size={16} />{item.query}<span>{item.scope}</span></p>
          <div className="gln-answer">
            <p className="gln-answer-head"><b>{item.code}</b>{item.result}</p>
            <ul>{item.lines.map(line => <li key={line}><Check size={14} />{line}</li>)}</ul>
            <span className="gln-answer-cta">Add to {item.code === "503A" ? "patient" : "office"} cart</span>
          </div>
          <small>Illustrative</small>
        </div>
      </div>
    </div>)}
  </div>;
}

/* ---------- Page ---------- */

export function GleanLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <header className="gln-header">
      <div className="gln-container gln-header-row">
        <Brand />
        <nav className="gln-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="gln-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="gln-login" href="?view=login">Log in</a>
          <a className="gln-button gln-button-primary gln-button-small gln-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="gln-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="gln-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="gln-mobile-nav" className="gln-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="gln-button gln-button-primary" href="?view=request-demo">Book a demo</a>
        <a className="gln-button gln-button-ghost" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="gln-hero" aria-labelledby="gln-hero-title">
      <div className="gln-glow gln-glow-a" aria-hidden="true" /><div className="gln-glow gln-glow-b" aria-hidden="true" /><div className="gln-glow gln-glow-c" aria-hidden="true" />
      <div className="gln-container gln-hero-copy">
        <a className="gln-pill" href="#coverage"><span>Network</span>17 partner pharmacies across all 50 states and DC<ArrowRight size={14} aria-hidden="true" /></a>
        <p className="gln-kicker">Compounding medication ordering for clinics, med spas and telehealth</p>
        <h1 id="gln-hero-title">One search across 17 pharmacies, <em>filtered to your patient’s state.</em></h1>
        <p className="gln-lede">ScriptLinkRx puts 503A compounding pharmacies and 503B outsourcing facilities behind one login. Find the product, see only what can ship to the patient, and send the order with e-prescribing built in.</p>
        <div className="gln-actions">
          <a className="gln-button gln-button-primary" href="?view=request-demo">Book a demo<ArrowRight size={16} aria-hidden="true" /></a>
          <a className="gln-button gln-button-ghost" href="#product">See how it works</a>
        </div>
        <ul className="gln-badges" aria-label="At a glance">
          <li><img src={landingAsset("legit_script_certified.png")} alt="" width="22" height="22" />LegitScript certified</li>
          <li><FileCheck2 size={15} aria-hidden="true" />503A and 503B ordering</li>
          <li><MapPin size={15} aria-hidden="true" />State-licensure filtering</li>
        </ul>
      </div>
      <div className="gln-container gln-hero-stage"><SearchPanel reduced={reduced} /></div>
    </section>

    <section className="gln-logos" aria-label="Partner pharmacies">
      <p className="gln-container">Every order is filled by an independently licensed pharmacy or outsourcing facility on the network</p>
      <div className="gln-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
        <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
      </div>
      <p className="gln-container gln-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
    </section>

    <section className="gln-statement" aria-labelledby="gln-statement-title">
      <div className="gln-container">
        <h2 id="gln-statement-title">Seventeen pharmacies used to mean seventeen portals. <span>Your patient still has one address.</span></h2>
        <ul className="gln-pillars">
          <li><strong>Catalog.</strong> 5,000+ SKUs from the whole network, in one search.</li>
          <li><strong>Licensure.</strong> Only pharmacies licensed for the patient’s state appear.</li>
          <li><strong>Ordering.</strong> Prescriber, patient, product. No paperwork, no faxes.</li>
          <li><strong>Tracking.</strong> Review, compounding and shipment in one list.</li>
        </ul>
      </div>
    </section>

    <section id="product" className="gln-section" aria-labelledby="gln-product-title">
      <div className="gln-container">
        <Heading id="gln-product-title" eyebrow="The platform" title={<>From search to the patient’s door. <span className="gln-grad">One platform for compounding orders.</span></>} center>Four steps, one account. Nothing leaves the platform between the search and the delivery.</Heading>
        <div className="gln-rows">{platform.map((item, index) => <PlatformRow key={item.n} item={item} flip={index % 2 === 1} />)}</div>
        <p className="gln-fine gln-center">Panels are illustrative. Patients, prescribers and pharmacies shown are fictional.</p>
      </div>
    </section>

    <section id="network" className="gln-section gln-stats-section" aria-labelledby="gln-stats-title">
      <div className="gln-glow gln-glow-d" aria-hidden="true" />
      <div className="gln-container">
        <Heading id="gln-stats-title" eyebrow="The network in numbers" title={<>A pharmacy network clinics <span className="gln-grad">actually order from.</span></>} center>The size of the network behind one ScriptLinkRx login.</Heading>
        <Stats reduced={reduced} />
      </div>
    </section>

    <section id="roles" className="gln-section" aria-labelledby="gln-roles-title">
      <div className="gln-container">
        <Heading id="gln-roles-title" eyebrow="Who does what" title={<>Not a pharmacy. Not a prescriber. <span className="gln-grad">The platform between them.</span></>}>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Heading>
        <div className="gln-roles">
          <article><span className="gln-icon"><Stethoscope size={20} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="gln-role-us"><span className="gln-icon"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
          <article><span className="gln-icon"><ShieldCheck size={20} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="pathways" className="gln-section" aria-labelledby="gln-pathways-title">
      <div className="gln-container">
        <Heading id="gln-pathways-title" eyebrow="503A & 503B" title={<>Ordering that speaks <span className="gln-grad">both pathways.</span></>}>Patient prescriptions and office-use stock run from one account, in separate carts, checkouts and records.</Heading>
        <Pathways />
      </div>
    </section>

    <section id="features" className="gln-section" aria-labelledby="gln-features-title">
      <div className="gln-container">
        <Heading id="gln-features-title" eyebrow="Around every order" title={<>Everything the order needs, <span className="gln-grad">in the same place.</span></>} />
        <ul className="gln-features">{features.map(([Icon, title, text]) => <li key={title}><span className="gln-icon"><Icon size={19} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>)}</ul>
        <div className="gln-center"><a className="gln-button gln-button-ghost" href="?view=sales-catalog">View the catalog<ArrowRight size={16} aria-hidden="true" /></a></div>
      </div>
    </section>

    <section id="coverage" className="gln-section" aria-labelledby="gln-coverage-title">
      <div className="gln-container">
        <Heading id="gln-coverage-title" eyebrow="Coverage" title={<>Your patient’s state decides <span className="gln-grad">what you see.</span></>}>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Heading>
        <div className="gln-coverage"><LandingCoverage /></div>
        <p className="gln-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="gln-section" aria-labelledby="gln-trust-title">
      <div className="gln-container">
        <Heading id="gln-trust-title" eyebrow="Compliance" title={<>Built for regulated work <span className="gln-grad">from day one.</span></>}>Every order is filled by an independently licensed pharmacy or outsourcing facility, which is responsible for its own compliance.</Heading>
        <ul className="gln-trust">
          <li className="gln-trust-legit"><img src={landingAsset("legit_script_certified.png")} alt="" width="56" height="56" loading="lazy" /><strong>LegitScript certified</strong><p>ScriptLinkRx is LegitScript certified.</p></li>
          {trust.map(item => <li key={item.tag}><b>{item.tag}</b><strong>{item.title}</strong><p>{item.text}</p></li>)}
        </ul>
      </div>
    </section>

    <section id="start" className="gln-section" aria-labelledby="gln-start-title">
      <div className="gln-container">
        <Heading id="gln-start-title" eyebrow="Getting started" title={<>Three steps to <span className="gln-grad">your first order.</span></>} center />
        <ol className="gln-start">
          <li><span>1</span><h3>Book a demo</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a className="gln-link" href="?view=request-demo">Book a demo<ArrowRight size={15} aria-hidden="true" /></a></li>
          <li><span>2</span><h3>Register your practice</h3><p>Register online and complete onboarding with your business and prescriber details.</p><a className="gln-link" href="?view=register">Get started<ArrowRight size={15} aria-hidden="true" /></a></li>
          <li><span>3</span><h3>Order once activated</h3><p>Ordering opens once the account is activated: patient prescriptions and office-use orders, from the same login.</p><a className="gln-link" href="?view=sales-catalog">View the catalog<ArrowRight size={15} aria-hidden="true" /></a></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="gln-section" aria-labelledby="gln-faq-title">
      <div className="gln-container gln-faq">
        <div className="gln-faq-intro">
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="gln-faq-title">Questions clinics ask first.</h2>
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or write to <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="gln-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`gln-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`gln-faq-${index}`} className="gln-faq-answer" role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="gln-closing" aria-labelledby="gln-closing-title">
      <div className="gln-container">
        <div className="gln-closing-card">
          <div className="gln-glow gln-glow-e" aria-hidden="true" />
          <h2 id="gln-closing-title">See compounding ordering in action.</h2>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
          <div className="gln-actions"><a className="gln-button gln-button-white" href="?view=request-demo">Book a demo<ArrowRight size={16} aria-hidden="true" /></a><a className="gln-button gln-button-glass" href="?view=register">Get started</a></div>
        </div>
      </div>
    </section>

    <footer className="gln-footer">
      <div className="gln-container">
        <div className="gln-footer-top">
          <div className="gln-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" width="64" height="64" loading="lazy" /></div>
          {footerGroups.map(group => <div key={group.label} className="gln-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="gln-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="gln-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
