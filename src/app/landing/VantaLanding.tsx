import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, BadgeCheck, Building2, Check, ChevronDown, ClipboardList, CreditCard, Factory, FlaskConical, FolderLock, Link2, MapPin, Menu, Minus, PenLine, RefreshCw, ShieldCheck, Stethoscope, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingVanta.css";

// Laid out after a compliance-automation home page: white page, aubergine ink, one violet action
// colour, pill buttons, soft lavender cards and small checklists that tick themselves. The
// centrepiece is a plain grid that names every standard or status the ScriptLinkRx copy supports,
// and says who holds each one. Copy and figures follow the other versions (see RampLanding.tsx).
// Names, patients, orders and the lettered pharmacies inside the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Standards", href: "#standards" },
  { label: "Who does what", href: "#roles" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

/* ---------- The standards grid: only what the copy supports, and who holds it ---------- */

type Holder = "platform" | "pharmacy" | "prescriber";
const holders: Record<Holder, { label: string; filter: string; icon: LucideIcon }> = {
  platform: { label: "ScriptLinkRx", filter: "ScriptLinkRx", icon: BadgeCheck },
  pharmacy: { label: "The partner pharmacy", filter: "Partner pharmacies", icon: FlaskConical },
  prescriber: { label: "The prescriber", filter: "Prescribers", icon: Stethoscope },
};

const standards: { id: string; holder: Holder; icon: LucideIcon; name: string; kind: string; text: string; checks: string[] }[] = [
  { id: "legitscript", holder: "platform", icon: BadgeCheck, name: "LegitScript certification", kind: "Certification", text: "ScriptLinkRx, the ordering platform, is LegitScript certified.", checks: ["Held by ScriptLinkRx itself", "Badge shown in this page’s footer"] },
  { id: "503a", holder: "pharmacy", icon: FlaskConical, name: "503A state-licensed pharmacy", kind: "State licence", text: "Patient-specific prescriptions are compounded by a state-licensed 503A pharmacy.", checks: ["Licensed by its state", "Compounds for one named patient", "Reviews every prescription"] },
  { id: "503b", holder: "pharmacy", icon: Factory, name: "FDA-registered 503B facility", kind: "FDA registration", text: "Office-use medications come from an FDA-registered 503B outsourcing facility.", checks: ["Registered with the FDA", "Compounds office-use stock in batches", "Clinic enrolls with the facility first"] },
  { id: "states", holder: "pharmacy", icon: MapPin, name: "Licensure in all 50 states and DC", kind: "State licences", text: "Partner pharmacies hold the licences. ScriptLinkRx filters the catalog by them.", checks: ["Each pharmacy records its licensed states", "Catalog filtered to the patient’s state", "50 states and DC across the network"] },
  { id: "prescriber", holder: "prescriber", icon: PenLine, name: "Licensed prescriber signature", kind: "Professional licence", text: "Every prescription is signed by a licensed prescriber for an identified patient.", checks: ["Prescriber is licensed", "Patient is identified", "Signed before the order is sent"] },
  { id: "dea", holder: "prescriber", icon: ShieldCheck, name: "DEA registration", kind: "Controlled substances", text: "Controlled substances can be ordered for prescribers with a DEA registration.", checks: ["Prescriber holds the DEA registration", "Clinic places the order in the catalog", "Prescription sent from the prescriber’s own e-prescribing software"] },
];

/* ---------- Platform cards ---------- */

const platform: { icon: LucideIcon; bubble: string; title: string; text: string; href: string; rows: [string, string][] }[] = [
  { icon: ClipboardList, bubble: "Ships to Texas", title: "Catalog", text: "One catalog across every partner pharmacy, filtered to what can ship to the patient’s state.", href: "?view=sales-catalog", rows: [["Search 5,000+ products", "One catalog"], ["Pharmacy A", "Licensed in TX"], ["Pharmacy B", "Licensed in TX"]] },
  { icon: PenLine, bubble: "No faxes", title: "E-prescribing", text: "Prescriber, patient and product on one order, sent in under a minute. No paperwork.", href: "#start", rows: [["Prescriber", "Signed"], ["Patient", "Example Patient"], ["Product", "Selected"]] },
  { icon: CreditCard, bubble: "Price in view", title: "Pricing & payment", text: "Each pharmacy’s price is shown before the order is placed. Pay as the clinic or send a secure patient link.", href: "#faq", rows: [["Pharmacy price", "Shown first"], ["Clinic pays", "Selected"], ["Patient link", "Available"]] },
  { icon: Truck, bubble: "Live tracking", title: "Order tracking", text: "Pharmacy review, compounding and shipment in one list, with tracking pushed to your dashboard.", href: "#start", rows: [["Pharmacy review", "Done"], ["Compounding", "Done"], ["Shipped", "On its way"]] },
  { icon: FolderLock, bubble: "Audit-ready", title: "Records", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history, kept per patient and per business.", href: "#faq", rows: [["Reason to compound", "Kept"], ["Clinical notes", "Kept"], ["Receipts", "Kept"]] },
  { icon: RefreshCw, bubble: "Same record", title: "Refills", text: "Refills run from the same patient record. Delivery confirmations and refill reminders go out automatically.", href: "#start", rows: [["Delivery confirmation", "Sent"], ["Refill reminder", "Scheduled"], ["Patient record", "Same one"]] },
];

/* ---------- Licence filter (illustrative) ---------- */

const demoStates = [{ code: "TX", name: "Texas" }, { code: "FL", name: "Florida" }, { code: "NY", name: "New York" }];
const demoPharmacies = [
  { name: "Pharmacy A", kind: "503A", states: ["TX", "FL", "NY"] },
  { name: "Pharmacy B", kind: "503A", states: ["TX", "FL"] },
  { name: "Pharmacy C", kind: "503A", states: ["NY"] },
  { name: "Facility D", kind: "503B", states: ["TX", "NY"] },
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
  { label: "Platform", links: [{ label: "What’s in the account", href: "#platform" }, { label: "Standards grid", href: "#standards" }, { label: "Who does what", href: "#roles" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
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

// `active` is true while the element is on screen and the tab is visible; `seen` latches the first time.
function useOnScreen<T extends Element>(threshold = 0.25) {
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

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="vnt-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Tick() {
  return <span className="vnt-tick" aria-hidden="true"><Check size={11} strokeWidth={3} /></span>;
}

function HolderChip({ holder }: { holder: Holder }) {
  const Icon = holders[holder].icon;
  return <span className="vnt-holder" data-holder={holder}><Icon size={12} aria-hidden="true" />{holders[holder].label}</span>;
}

function Heading({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return <div className="vnt-heading"><p className="vnt-eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2>{children && <p>{children}</p>}</div>;
}

/* ---------- Hero: one order's checklist, ticking itself (illustrative) ---------- */

const readiness: { label: string; note: string; holder: Holder }[] = [
  { label: "Patient address validated", note: "Austin, Texas", holder: "platform" },
  { label: "Catalog filtered to Texas", note: "Only what can ship there", holder: "platform" },
  { label: "Pharmacy licensed in Texas", note: "503A, state-licensed", holder: "pharmacy" },
  { label: "Prescription signed", note: "For one identified patient", holder: "prescriber" },
  { label: "Order routed to the pharmacy", note: "No paperwork, no faxes", holder: "platform" },
];

function HeroChecklist({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>(0.3);
  const [done, setDone] = useState(0);
  const total = readiness.length;
  const count = reduced ? total : done;

  useEffect(() => {
    if (reduced || !active) return;
    const timer = window.setTimeout(() => setDone(current => current >= total ? 0 : current + 1), done >= total ? 3600 : done === 0 ? 900 : 1050);
    return () => window.clearTimeout(timer);
  }, [done, reduced, active, total]);

  const complete = count >= total;
  const circumference = 2 * Math.PI * 34;
  return <figure ref={ref} className="vnt-hero-figure" aria-label="Illustrative preview: the checks on one order, and who is responsible for each">
    <div className="vnt-window" aria-hidden="true">
      <div className="vnt-window-bar">
        <span className="vnt-window-title"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />New order · Example Patient</span>
        <span className="vnt-pill">503A · Patient-specific</span>
      </div>
      <div className="vnt-window-body">
        <ol className="vnt-ready">
          {readiness.map((item, index) => <li key={item.label} data-state={index < count ? "done" : index === count ? "now" : "wait"}>
            <span className="vnt-ready-box"><Check size={13} strokeWidth={3} /></span>
            <div><strong>{item.label}</strong><small>{item.note}</small></div>
            <HolderChip holder={item.holder} />
          </li>)}
        </ol>
        <div className="vnt-score">
          <div className="vnt-ring">
            <svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" /><circle cx="40" cy="40" r="34" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - count / total)} /></svg>
            <p><strong>{count}</strong><span>of {total}</span></p>
          </div>
          <p className="vnt-score-label">{complete ? "Sent to the pharmacy" : "Checks on this order"}</p>
          <dl>
            <div><dt>Product</dt><dd>Testosterone Cypionate</dd></div>
            <div><dt>Pharmacy</dt><dd><img src={rush} alt="" />Rush Pharmacy</dd></div>
            <div><dt>Payment</dt><dd>Clinic pays</dd></div>
          </dl>
          <span className="vnt-score-send" data-on={complete}>{complete ? <><Check size={14} />Order sent</> : <><PenLine size={14} />Sign and send</>}</span>
        </div>
      </div>
    </div>
    <p className="vnt-float vnt-float-a" aria-hidden="true"><BadgeCheck size={16} /><span><strong>LegitScript certified</strong>Held by ScriptLinkRx</span></p>
    <p className="vnt-float vnt-float-b" aria-hidden="true"><MapPin size={16} /><span><strong>50 states and DC</strong>Held by partner pharmacies</span></p>
    <figcaption>Illustrative preview. Patient and order details are fictional.</figcaption>
  </figure>;
}

/* ---------- Standards grid ---------- */

function Standards() {
  const [ref, , seen] = useOnScreen<HTMLDivElement>(0.12);
  const [filter, setFilter] = useState<Holder | "all">("all");
  const counts = (holder: Holder) => standards.filter(item => item.holder === holder).length;
  const shown = filter === "all" ? standards.length : counts(filter);
  return <section id="standards" className="vnt-section vnt-standards" aria-labelledby="vnt-standards-title">
    <div className="vnt-container">
      <Heading id="vnt-standards-title" eyebrow="Standards, named" title={<>Every standard behind an order. <span>And who holds it.</span></>}>Six statuses stand behind an order placed through ScriptLinkRx. One is ours. The rest belong to the pharmacy that fills it and the prescriber who signs it, so the grid says so.</Heading>
      <div className="vnt-filter" role="group" aria-label="Show standards by who holds them">
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All<em>{standards.length}</em></button>
        {(Object.keys(holders) as Holder[]).map(holder => <button key={holder} type="button" data-holder={holder} aria-pressed={filter === holder} onClick={() => setFilter(holder)}><i aria-hidden="true" />{holders[holder].filter}<em>{counts(holder)}</em></button>)}
      </div>
      <p className="vnt-sr" aria-live="polite">{filter === "all" ? `Showing all ${shown} standards.` : `${shown} of ${standards.length} held by ${holders[filter].filter}.`}</p>
      <div ref={ref} className="vnt-grid" data-seen={seen}>
        {standards.map((item, index) => <article key={item.id} className="vnt-tile" data-holder={item.holder} data-dim={filter !== "all" && filter !== item.holder} style={{ "--vnt-i": index } as CSSProperties}>
          <header>
            <span className="vnt-tile-icon"><item.icon size={20} aria-hidden="true" /></span>
            <span className="vnt-tile-kind">{item.kind}</span>
          </header>
          <h3>{item.name}</h3>
          <p>{item.text}</p>
          <ul className="vnt-checks">{item.checks.map((check, n) => <li key={check} style={{ "--vnt-n": n } as CSSProperties}><Tick />{check}</li>)}</ul>
          <footer><span>Held by</span><HolderChip holder={item.holder} /></footer>
        </article>)}
      </div>
      <div className="vnt-plain">
        <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />
        <div>
          <strong>Not on the grid means not claimed.</strong>
          <p>ScriptLinkRx is not a pharmacy and not a prescriber. Each partner pharmacy and outsourcing facility is independently licensed and responsible for its own compliance. Compounded medications are not FDA-approved: the FDA does not review them for safety, effectiveness or quality before they are dispensed.</p>
        </div>
      </div>
    </div>
  </section>;
}

/* ---------- Licence filter demo ---------- */

function LicenceFilter() {
  const [state, setState] = useState("TX");
  const current = demoStates.find(item => item.code === state) ?? demoStates[0];
  const visible = demoPharmacies.filter(item => item.states.includes(state)).length;
  return <section className="vnt-agent" aria-labelledby="vnt-agent-title">
    <div className="vnt-container vnt-agent-grid">
      <div className="vnt-agent-copy">
        <p className="vnt-eyebrow">State licensure</p>
        <h2 id="vnt-agent-title">The catalog checks the licence before you can order.</h2>
        <p>Each partner pharmacy records the states it is licensed in. Pick the patient, and the catalog only shows products from pharmacies that can lawfully ship to that patient’s state.</p>
        <ul className="vnt-agent-list">
          <li><Tick />Licences held by the pharmacies, recorded per state</li>
          <li><Tick />Filtering applied by ScriptLinkRx on every order</li>
          <li><Tick />Partner coverage across all 50 states and DC</li>
        </ul>
        <a className="vnt-button vnt-button-white" href="#coverage">See coverage by state <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
      <div className="vnt-agent-demo">
        <p id="vnt-demo-label" className="vnt-demo-label">Patient’s state</p>
        <div className="vnt-demo-states" role="group" aria-labelledby="vnt-demo-label">
          {demoStates.map(item => <button key={item.code} type="button" aria-pressed={state === item.code} onClick={() => setState(item.code)}>{item.name}</button>)}
        </div>
        <ul className="vnt-demo-rows" aria-live="polite" aria-label={`Catalog for a patient in ${current.name}: ${visible} of ${demoPharmacies.length} example pharmacies shown`}>
          {demoPharmacies.map(item => {
            const on = item.states.includes(state);
            return <li key={item.name} data-on={on}>
              <b aria-hidden="true">{item.name.slice(-1)}</b>
              <div><strong>{item.name}</strong><small>{item.kind} · {on ? `Licensed in ${current.name}` : `Not licensed in ${current.name}`}</small></div>
              <em>{on ? <><Check size={12} aria-hidden="true" />Shown</> : <><Minus size={12} aria-hidden="true" />Hidden</>}</em>
            </li>;
          })}
        </ul>
        <p className="vnt-demo-note">Illustrative example. The lettered pharmacies and their licence sets are fictional.</p>
      </div>
    </div>
  </section>;
}

/* ---------- Page ---------- */

export function VantaLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 12);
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
    <p className="vnt-announce"><span>Network</span>17 partner pharmacies licensed across all 50 states and DC.<a href="#coverage">See coverage <ArrowRight size={13} aria-hidden="true" /></a></p>

    <header className="vnt-header" data-solid={solid || menuOpen}>
      <div className="vnt-container vnt-header-row">
        <Brand />
        <nav className="vnt-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="vnt-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="vnt-login" href="?view=login">Log in</a>
          <a className="vnt-button vnt-button-violet vnt-button-small vnt-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="vnt-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="vnt-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="vnt-mobile-nav" className="vnt-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="vnt-button vnt-button-violet" href="?view=request-demo">Book a demo</a>
        <a className="vnt-button vnt-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="vnt-hero" aria-labelledby="vnt-hero-title">
      <div className="vnt-hero-glow" aria-hidden="true" />
      <div className="vnt-container">
        <h1 id="vnt-hero-title">Compounding orders, <span>all in order.</span></h1>
        <p className="vnt-lede">503A and 503B ordering from 17 partner pharmacies licensed across all 50 states and DC. One account for the catalog, the prescription, the payment and the tracking.</p>
        <div className="vnt-actions">
          <a className="vnt-button vnt-button-violet" href="?view=request-demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></a>
          <a className="vnt-button vnt-button-line" href="?view=register">Get started</a>
        </div>
        <HeroChecklist reduced={reduced} />
      </div>
      <div className="vnt-container vnt-trust">
        <p>Every order is filled by an independently licensed pharmacy or outsourcing facility</p>
        <div className="vnt-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
          <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        </div>
        <p className="vnt-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section className="vnt-facts" aria-label="The network in numbers">
      <dl className="vnt-container">{facts.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}</dt></div>)}</dl>
    </section>

    <section id="platform" className="vnt-section" aria-labelledby="vnt-platform-title">
      <div className="vnt-container">
        <Heading id="vnt-platform-title" eyebrow="The platform" title={<>The whole order. <span>One account.</span></>}>Patient prescriptions and office-use stock, from the first search to the patient’s door.</Heading>
        <div className="vnt-cards">
          {platform.map(card => <a key={card.title} className="vnt-card" href={card.href}>
            <div className="vnt-card-art" aria-hidden="true">
              <span className="vnt-bubble">{card.bubble}</span>
              <div className="vnt-mini">
                <p><card.icon size={14} />{card.title}</p>
                <ul>{card.rows.map(([label, tag], index) => <li key={label} data-last={index === card.rows.length - 1}><Tick /><span>{label}</span><em>{tag}</em></li>)}</ul>
              </div>
            </div>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
            <span className="vnt-card-link">See how <ArrowRight size={14} aria-hidden="true" /></span>
          </a>)}
        </div>
        <p className="vnt-fine vnt-center">Illustrative previews. Patients, orders and lettered pharmacies are fictional.</p>
      </div>
    </section>

    <LicenceFilter />

    <Standards />

    <section id="roles" className="vnt-section vnt-tint" aria-labelledby="vnt-roles-title">
      <div className="vnt-container">
        <Heading id="vnt-roles-title" eyebrow="Who does what" title={<>Not a pharmacy. Not a prescriber. <span>The platform between them.</span></>}>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Heading>
        <div className="vnt-roles">
          <article data-holder="prescriber"><span className="vnt-role-icon"><Stethoscope size={22} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li><Tick />Selects patient and product</li><li><Tick />Prescribes and signs</li><li><Tick />Chooses clinic-pay or patient-pay</li></ul></article>
          <article data-holder="platform"><span className="vnt-role-icon"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li><Tick />Filters the catalog by patient state</li><li><Tick />Routes the order to the pharmacy</li><li><Tick />Shows status, tracking and refills</li></ul></article>
          <article data-holder="pharmacy"><span className="vnt-role-icon"><FlaskConical size={22} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li><Tick />Review every prescription</li><li><Tick />Compound and dispense</li><li><Tick />Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="sourcing" className="vnt-section" aria-labelledby="vnt-sourcing-title">
      <div className="vnt-container">
        <Heading id="vnt-sourcing-title" eyebrow="503A & 503B" title={<>503A for your patients. <span>503B for your practice.</span></>}>One account runs both, in separate carts, checkouts and records.</Heading>
        <div className="vnt-carts">
          <article>
            <p className="vnt-cart-tag"><UserRound size={14} aria-hidden="true" />503A · Patient cart</p>
            <h3>Personalized prescriptions for individual patients</h3>
            <p>Compounded by a state-licensed pharmacy to one named patient’s prescription.</p>
            <dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div></dl>
            <a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowRight size={14} aria-hidden="true" /></a>
          </article>
          <span className="vnt-carts-rule" aria-hidden="true">Kept separate</span>
          <article data-b="true">
            <p className="vnt-cart-tag"><Building2 size={14} aria-hidden="true" />503B · Office cart</p>
            <h3>Office-use products for your practice</h3>
            <p>Compounded in batches by an FDA-registered outsourcing facility, after you enroll with that facility.</p>
            <dl><div><dt>For</dt><dd>In-office care</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice</dd></div></dl>
            <a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowRight size={14} aria-hidden="true" /></a>
          </article>
        </div>
      </div>
    </section>

    <section id="coverage" className="vnt-section vnt-tint" aria-labelledby="vnt-coverage-title">
      <div className="vnt-container">
        <Heading id="vnt-coverage-title" eyebrow="Coverage" title={<>Your patient’s state <span>decides what you see.</span></>}>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Heading>
        <div className="vnt-coverage"><LandingCoverage /></div>
        <p className="vnt-fine vnt-center">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="start" className="vnt-section" aria-labelledby="vnt-start-title">
      <div className="vnt-container">
        <Heading id="vnt-start-title" eyebrow="Getting started" title={<>Three steps <span>to your first order.</span></>}>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Heading>
        <ol className="vnt-steps">
          <li><span className="vnt-step-n">1</span><h3>See it with your own workflow</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a href="?view=request-demo">Book a demo <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><span className="vnt-step-n">2</span><h3>Add your business and prescriber details</h3><p>Register online and complete onboarding. Nothing to install.</p><a href="?view=register">Get started <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><span className="vnt-step-n">3</span><h3>Order once your account is activated</h3><p>Patient prescriptions and office-use orders, from the same login, with a choice of clinic-pay or a secure patient link.</p><a href="?view=sales-catalog">View the catalog <Link2 size={14} aria-hidden="true" /></a></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="vnt-section vnt-tint" aria-labelledby="vnt-faq-title">
      <div className="vnt-container vnt-faq">
        <div className="vnt-faq-side">
          <p className="vnt-eyebrow">FAQ</p>
          <h2 id="vnt-faq-title">Fair questions. <span>Straight answers.</span></h2>
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="vnt-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`vnt-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`vnt-faq-${index}`} className="vnt-faq-answer" role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="vnt-closing" aria-labelledby="vnt-closing-title">
      <div className="vnt-container">
        <div className="vnt-closing-card">
          <ul className="vnt-closing-ticks" aria-hidden="true"><li><Tick />One login</li><li><Tick />17 partner pharmacies</li><li><Tick />50 states and DC</li></ul>
          <h2 id="vnt-closing-title">Put every compounding order in one place.</h2>
          <p>For clinics, med spas and telehealth practices. Request a demo for a walkthrough, or register online.</p>
          <div className="vnt-actions"><a className="vnt-button vnt-button-white" href="?view=request-demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></a><a className="vnt-button vnt-button-ghost" href="?view=register">Get started</a></div>
        </div>
      </div>
    </section>

    <footer className="vnt-footer">
      <div className="vnt-container">
        <div className="vnt-footer-top">
          <div className="vnt-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
          {footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="vnt-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="vnt-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
