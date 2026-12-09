import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Bell, Building2, Check, ChevronDown, ClipboardList, Copy, CreditCard, Equal, FileText, FlaskConical, FolderLock, GitBranch, Link2, Mail, MapPin, Menu, PackageCheck, Pause, Play, Plus, Repeat, RotateCcw, Send, ShieldCheck, Stethoscope, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingLoops.css";

// Laid out after loops.so: a warm off-white page, near-black ink, one orange accent, pill buttons,
// soft-shadowed white cards, centred headings and a "Learn" link row under each section. The
// reference's workflow canvas becomes one order's lifecycle (status updates and refill reminders),
// and its "easy yes from engineering" block is aimed at the three people in a practice who approve
// a change: the prescriber, the practice manager and the front desk, with a note to forward.
// Copy and figures follow the other versions. Names and orders in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Lifecycle", href: "#lifecycle" },
  { label: "Easy yes", href: "#easy-yes" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies", text: "Behind one login and one workflow." },
  { value: "5,000+", label: "product SKUs", text: "In one catalog, filtered by the patient’s state." },
  { value: "1,250+", label: "clinics", text: "Clinics, med spas and telehealth practices." },
  { value: "50", label: "states and DC", text: "Where partner pharmacies hold licenses." },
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
  { label: "Platform", links: [{ label: "Order lifecycle", href: "#lifecycle" }, { label: "One catalog", href: "#platform" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Practice", links: [{ label: "An easy yes", href: "#easy-yes" }, { label: "Who does what", href: "#roles" }, { label: "Getting started", href: "#start" }, { label: "Request a demo", href: "?view=request-demo" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Built-in checks", href: "#checks" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Guides", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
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

// True while the element is on screen and the tab is visible; the canvas timer waits for it.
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

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="lps-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Actions() {
  return <div className="lps-actions">
    <a className="lps-button lps-button-orange" href="?view=register">Get started <ArrowRight size={16} aria-hidden="true" /></a>
    <a className="lps-button lps-button-white" href="?view=request-demo">Book a demo</a>
  </div>;
}

function Heading({ id, tag, title, children }: { id: string; tag: string; title: ReactNode; children?: ReactNode }) {
  return <div className="lps-heading">
    <p className="lps-tag"><i aria-hidden="true" />{tag}</p>
    <h2 id={id}>{title}</h2>
    {children && <p>{children}</p>}
  </div>;
}

// The reference closes each section with a row of "Learn" links; these go to real guides and sections.
function Learn({ links }: { links: { label: string; href: string }[] }) {
  return <p className="lps-learn"><span>Learn</span>{links.map(link => <a key={link.label} href={link.href}>{link.label}<ArrowUpRight size={13} aria-hidden="true" /></a>)}</p>;
}

/* ---------- Workflow canvas: one order's lifecycle (illustrative) ---------- */

type Actor = "practice" | "pharmacy" | "auto";
const actorLabel: Record<Actor, string> = { practice: "Your practice", pharmacy: "Pharmacy", auto: "Automatic" };
type FlowNode = { title: string; text: string; actor: Actor; icon: LucideIcon; log: string; branch?: boolean };
const flow: FlowNode[] = [
  { title: "Order sent", text: "Prescriber, patient and product. No fax.", actor: "practice", icon: Send, log: "Order sent to the pharmacy" },
  { title: "Pharmacy review", text: "A pharmacy licensed in the patient’s state", actor: "pharmacy", icon: ShieldCheck, log: "Status: pharmacy review" },
  { title: "Compounding", text: "Compounded and dispensed by the pharmacy", actor: "pharmacy", icon: FlaskConical, log: "Status: compounding" },
  { title: "Ships to", text: "", actor: "practice", icon: GitBranch, log: "Shipping to the patient’s address", branch: true },
  { title: "Shipped", text: "Live tracking pushed to your dashboard", actor: "auto", icon: Truck, log: "Status: shipped, tracking is live" },
  { title: "Delivered", text: "Delivery confirmation goes out", actor: "auto", icon: PackageCheck, log: "Delivery confirmation sent" },
  { title: "Refill reminder", text: "Goes out without anyone chasing it", actor: "auto", icon: Bell, log: "Refill reminder sent" },
];
const DONE = flow.length;

function Canvas({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>();
  const [step, setStep] = useState(reduced ? DONE : 0);
  const [paused, setPaused] = useState(false);

  useEffect(() => { if (reduced) setStep(DONE); }, [reduced]);
  useEffect(() => {
    if (reduced || paused || !active) return;
    const timer = window.setTimeout(() => setStep(current => current >= DONE ? 0 : current + 1), step >= DONE ? 3800 : 1700);
    return () => window.clearTimeout(timer);
  }, [step, reduced, paused, active]);

  const stateOf = (index: number) => index < step ? "done" : index === step ? "current" : "todo";
  const status = step >= DONE ? "Refill reminder sent" : flow[step].title;

  return <figure ref={ref} className="lps-canvas" aria-label="Illustrative workflow: the lifecycle of one order after it is sent">
    <div className="lps-canvas-bar">
      <p><span className="lps-canvas-dot" aria-hidden="true" />Order lifecycle<em>starts when you send an order</em></p>
      <ul className="lps-legend" aria-label="Who does each step">{(Object.keys(actorLabel) as Actor[]).map(actor => <li key={actor} data-actor={actor}><i aria-hidden="true" />{actorLabel[actor]}</li>)}</ul>
      {!reduced && <div className="lps-canvas-controls">
        <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}{paused ? "Play" : "Pause"}</button>
        <button type="button" onClick={() => { setStep(0); setPaused(false); }} aria-label="Replay the workflow from the start"><RotateCcw size={14} aria-hidden="true" /></button>
      </div>}
    </div>
    <div className="lps-canvas-body">
      <ol className="lps-flow">
        {flow.map((node, index) => node.branch ? <li key={node.title} className="lps-branch" data-state={stateOf(index)}>
          <p className="lps-branch-head"><node.icon size={14} aria-hidden="true" />{node.title}</p>
          <i className="lps-fork" aria-hidden="true" />
          <div className="lps-branch-options"><span>The clinic</span><span data-picked="true">The patient<Check size={13} aria-hidden="true" /></span></div>
          <i className="lps-fork lps-fork-join" aria-hidden="true" />
        </li> : <li key={node.title} className="lps-node" data-state={stateOf(index)} data-actor={node.actor}>
          <span className="lps-node-icon" aria-hidden="true">{index < step ? <Check size={16} /> : <node.icon size={16} />}</span>
          <div><strong>{node.title}</strong><small>{node.text}</small></div>
          <em>{actorLabel[node.actor]}</em>
        </li>)}
        <li className="lps-exit" data-state={step >= DONE ? "done" : "todo"}><Repeat size={14} aria-hidden="true" />Refills start from the same patient record</li>
      </ol>
      <div className="lps-log" aria-hidden="true">
        <p className="lps-log-head"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />Orders<span>Example Clinic</span></p>
        <div className="lps-log-order">
          <span className="lps-log-avatar">EP</span>
          <div><strong>Example Patient</strong><small>Testosterone Cypionate · 503A</small></div>
          <b key={status}>{status}</b>
        </div>
        <ul>{flow.map((node, index) => <li key={node.title} data-state={stateOf(index)}><i />{node.log}<em>{actorLabel[node.actor]}</em></li>)}</ul>
        <p className="lps-log-foot"><Bell size={13} />Nobody at the clinic called, faxed or refreshed a portal.</p>
      </div>
    </div>
    <figcaption>Illustrative preview. The patient and order are fictional. The pharmacy reviews, compounds and ships; ScriptLinkRx shows each status and sends the follow-ups.</figcaption>
  </figure>;
}

/* ---------- The easy yes: three people, what changes and what stays ---------- */

const roles = [
  {
    id: "prescriber", name: "The prescriber", short: "Prescriber", icon: Stethoscope, ask: "Does this change how I prescribe?",
    changes: ["You sign in the portal, with prescriber, patient and product on one order.", "The catalog only shows products from pharmacies licensed to ship to the patient’s state.", "Each pharmacy’s price is in view before the order is placed."],
    same: ["The clinical decision is yours. ScriptLinkRx does not prescribe.", "An independently licensed pharmacy reviews and dispenses every prescription.", "Controlled substances still go from your own e-prescribing software, with a DEA registration."],
  },
  {
    id: "manager", name: "The practice manager", short: "Practice manager", icon: Building2, ask: "What do we set up, and what do we keep?",
    changes: ["17 partner pharmacies sit behind one login and one workflow.", "Pay as the clinic, or send the patient a secure payment link.", "Records are retained per patient and per business for audits and board inquiries."],
    same: ["Nothing to install. Registration is online, with business and prescriber details.", "Orders are still filled by licensed pharmacies responsible for their own compliance.", "503B office-use orders still need enrollment with that facility, in their own cart."],
  },
  {
    id: "frontdesk", name: "The front desk", short: "Front desk", icon: ClipboardList, ask: "Is this more work, or less?",
    changes: ["Orders are built in the portal and sent in under a minute. No paperwork, no faxes.", "Review, compounding and shipment sit in one list, with live tracking.", "Delivery confirmations and refill reminders go out automatically."],
    same: ["Orders still ship to the clinic or straight to the patient.", "Refills are still handled patient by patient, from the same patient record.", "The clinic can still bill the patient itself."],
  },
];

function noteFor(role: typeof roles[number]) {
  return [
    "We’re looking at ScriptLinkRx for our compounding orders. It is an ordering platform, not a pharmacy: one account to order from 17 partner pharmacies licensed across all 50 states and DC.",
    "",
    "What changes for you:",
    ...role.changes.map(line => `- ${line}`),
    "",
    "What stays the same:",
    ...role.same.map(line => `- ${line}`),
    "",
    "There is nothing to install. We can request a demo for a walkthrough or register online:",
    SITE,
  ].join("\n");
}

function EasyYes() {
  const [picked, setPicked] = useState(0);
  const [copied, setCopied] = useState(false);
  const role = roles[picked];
  const subject = `ScriptLinkRx: what changes for ${role.name.toLowerCase()}`;
  const note = noteFor(role);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(`${subject}\n\n${note}`); setCopied(true); } catch { setCopied(false); }
  };

  return <section id="easy-yes" className="lps-section lps-yes" aria-labelledby="lps-yes-title">
    <div className="lps-container">
      <Heading id="lps-yes-title" tag="For the people who approve it" title={<>An easy yes from the whole practice.</>}>A new way to order has to get past three people. Here is what changes for each of them, and what does not.</Heading>
      <div className="lps-yes-grid">
        {roles.map((item, index) => <article key={item.id} className="lps-yes-card" data-picked={index === picked}>
          <header><span className="lps-yes-icon"><item.icon size={18} aria-hidden="true" /></span><div><h3>{item.name}</h3><p>Asks: “{item.ask}”</p></div></header>
          <h4><Plus size={13} aria-hidden="true" />What changes</h4>
          <ul className="lps-yes-changes">{item.changes.map(line => <li key={line}>{line}</li>)}</ul>
          <h4><Equal size={13} aria-hidden="true" />What stays the same</h4>
          <ul className="lps-yes-same">{item.same.map(line => <li key={line}>{line}</li>)}</ul>
          <button type="button" className="lps-yes-pick" aria-pressed={index === picked} onClick={() => setPicked(index)}>{index === picked ? <><Check size={14} aria-hidden="true" />Note written below</> : <>Write a note for {item.short.toLowerCase()}</>}</button>
        </article>)}
      </div>

      <div className="lps-share">
        <div className="lps-share-copy">
          <h3>Share it with your team.</h3>
          <p>Pick who it is for and forward the note. It says only what this page says, so nobody has to take a sales call to get the facts.</p>
          <div className="lps-share-tabs" role="group" aria-label="Who is the note for">
            {roles.map((item, index) => <button key={item.id} type="button" aria-pressed={index === picked} onClick={() => setPicked(index)}>{item.short}</button>)}
          </div>
        </div>
        <div className="lps-note">
          <p className="lps-note-line"><span>To</span>{role.name}</p>
          <p className="lps-note-line"><span>Subject</span><strong>{subject}</strong></p>
          <div className="lps-note-body" tabIndex={0} role="group" aria-label={`Note for ${role.name.toLowerCase()}`}>{note}</div>
          <div className="lps-note-actions">
            <button type="button" className="lps-button lps-button-ink lps-button-small" onClick={copy}>{copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}{copied ? "Copied" : "Copy"}</button>
            <a className="lps-button lps-button-white lps-button-small" href={`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(note)}`}><Mail size={15} aria-hidden="true" />Email</a>
            <span className="lps-note-status" role="status">{copied ? "Note copied to the clipboard." : ""}</span>
          </div>
        </div>
      </div>
      <Learn links={[{ label: "Who does what", href: "#roles" }, { label: "Getting started", href: "#start" }, { label: "Controlled substances", href: "#faq" }, { label: "Book a demo", href: "?view=request-demo" }]} />
    </div>
  </section>;
}

/* ---------- Page ---------- */

const checkRows = [
  { who: "Example Patient A", what: "Testosterone Cypionate", status: "Pharmacy review", tone: "wait", logo: rush },
  { who: "Example Patient B", what: "NAD+ Injection", status: "Compounding", tone: "work", logo: pharmko },
  { who: "Example Patient C", what: "Sermorelin", status: "Shipped", tone: "ship", logo: striker },
  { who: "Practice stock", what: "Office-use order · 503B", status: "Delivered", tone: "done", logo: precision },
  { who: "Example Patient D", what: "Pharmacy not licensed in TX", status: "Hidden", tone: "off", logo: null },
];
const safeguards = [
  { title: "State-licensure filter", text: "The catalog only shows products from pharmacies that can lawfully ship to the patient’s state.", tag: "Built in" },
  { title: "Prescriber signature", text: "Every prescription is signed by a licensed prescriber for an identified patient.", tag: "Required" },
  { title: "Pharmacy review", text: "Each independently licensed pharmacy reviews every prescription before dispensing.", tag: "By the pharmacy" },
  { title: "Separate carts", text: "503A patient orders and 503B office-use orders run in separate carts and checkouts.", tag: "Built in" },
  { title: "Records", text: "Directions, reason to compound, clinical notes, receipts and order history are retained.", tag: "Automatic" },
];

export function LoopsLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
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
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <header className="lps-header" data-solid={solid || menuOpen}>
      <div className="lps-container lps-header-row">
        <Brand />
        <nav className="lps-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="lps-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="lps-header-login" href="?view=login">Log in</a>
          <a className="lps-button lps-button-orange lps-button-small lps-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="lps-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="lps-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="lps-mobile-nav" className="lps-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="lps-button lps-button-orange" href="?view=request-demo">Book a demo</a>
        <a className="lps-button lps-button-white" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="lps-hero" aria-labelledby="lps-hero-title">
      <div className="lps-hero-glow" aria-hidden="true" />
      <div className="lps-container">
        <a className="lps-pill" href="#coverage"><span>Network</span>17 partner pharmacies, licensed in all 50 states and DC<ArrowRight size={13} aria-hidden="true" /></a>
        <h1 id="lps-hero-title">One account for every compounding order.</h1>
        <p className="lps-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering, with status updates and refill reminders that run themselves.</p>
        <Actions />
        <p className="lps-hero-roles"><span>An easy yes from</span>{roles.map(item => <a key={item.id} href="#easy-yes"><item.icon size={14} aria-hidden="true" />{item.short}</a>)}</p>
        <div id="lifecycle" className="lps-hero-canvas"><Canvas reduced={reduced} /></div>
      </div>
    </section>

    <section className="lps-logos" aria-labelledby="lps-logos-title">
      <div className="lps-container">
        <p id="lps-logos-title">Every order is filled by an independently licensed pharmacy or outsourcing facility</p>
        <ul>{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        <p className="lps-fine">Selected network partners. Logos and trademarks belong to their respective owners. <a href={`${SITE}/pharmacies`}>All 17 partner pharmacies</a></p>
      </div>
    </section>

    <section id="platform" className="lps-section" aria-labelledby="lps-platform-title">
      <div className="lps-container">
        <Heading id="lps-platform-title" tag="One catalog" title={<>Order every prescription from one place.</>}>Pick the patient and the catalog does the checking: who is licensed to ship there, what each pharmacy charges, and who pays.</Heading>
        <div className="lps-bento">
          <article className="lps-card lps-card-wide">
            <div className="lps-art" aria-hidden="true">
              <div className="lps-mock">
                <p className="lps-mock-head"><MapPin size={14} />Patient state<span>Texas</span></p>
                <ul className="lps-mock-rows">
                  <li><img src={rush} alt="" loading="lazy" /><div><strong>Pharmacy A</strong><small>Licensed in Texas</small></div><em><Check size={12} />Shown</em></li>
                  <li><img src={pharmko} alt="" loading="lazy" /><div><strong>Pharmacy B</strong><small>Licensed in Texas</small></div><em><Check size={12} />Shown</em></li>
                  <li data-off="true"><i /><div><strong>Pharmacy C</strong><small>Not licensed in Texas</small></div><em>Hidden</em></li>
                </ul>
              </div>
            </div>
            <h3>A catalog that knows the patient’s state</h3>
            <p>Select the patient and see only what can lawfully ship to them, across every partner pharmacy.</p>
          </article>
          <article className="lps-card">
            <div className="lps-art" aria-hidden="true">
              <div className="lps-mock lps-mock-price">
                <p className="lps-mock-head">Same product, by pharmacy</p>
                <span><b>A</b><i style={{ width: "62%" }} /></span>
                <span data-on="true"><b>B</b><i style={{ width: "44%" }} /><Check size={13} /></span>
                <span><b>C</b><i style={{ width: "54%" }} /></span>
                <small>Price shown before checkout</small>
              </div>
            </div>
            <h3>Prices before you order</h3>
            <p>Each pharmacy’s price is on the product before the order is placed.</p>
          </article>
          <article className="lps-card">
            <div className="lps-art" aria-hidden="true">
              <div className="lps-mock lps-mock-pay">
                <p className="lps-mock-head"><CreditCard size={14} />Checkout</p>
                <span data-on="true"><Building2 size={15} /><b>Clinic pays</b><small>You bill the patient</small><Check size={13} /></span>
                <span><Link2 size={15} /><b>Patient pays</b><small>Secure payment link</small></span>
              </div>
            </div>
            <h3>Clinic-pay or a patient link</h3>
            <p>Pay as the clinic and bill the patient yourself, or send a secure payment link.</p>
          </article>
          <article className="lps-card lps-card-wide">
            <div className="lps-art" aria-hidden="true">
              <div className="lps-mock lps-mock-records">
                <p className="lps-mock-head"><FolderLock size={14} />Order record<span>Example Patient</span></p>
                <ul>{["Directions", "Reason to compound", "Clinical notes", "Prescription records", "Receipts", "Order history"].map(item => <li key={item}><FileText size={13} />{item}<Check size={13} /></li>)}</ul>
              </div>
            </div>
            <h3>Records that keep themselves</h3>
            <p>Retained per patient and per business for audit and board inquiries, next to the order they belong to.</p>
          </article>
        </div>
        <Learn links={[{ label: "View the catalog", href: "?view=sales-catalog" }, { label: "Coverage by state", href: "#coverage" }, { label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }]} />
      </div>
    </section>

    <EasyYes />

    <section id="roles" className="lps-section" aria-labelledby="lps-roles-title">
      <div className="lps-container">
        <Heading id="lps-roles-title" tag="Who does what" title={<>Not a pharmacy. Not a prescriber. The platform between them.</>}>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Heading>
        <div className="lps-roles">
          <article><span className="lps-role-icon"><Stethoscope size={18} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="lps-role-us"><span className="lps-role-icon"><img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
          <article><span className="lps-role-icon"><ShieldCheck size={18} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="sourcing" className="lps-section" aria-labelledby="lps-sourcing-title">
      <div className="lps-container">
        <Heading id="lps-sourcing-title" tag="503A & 503B" title={<>503A for your patients. 503B for your practice.</>}>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both.</Heading>
        <div className="lps-carts">
          <article>
            <p className="lps-cart-tag"><UserRound size={14} aria-hidden="true" />503A · Patient cart</p>
            <h3>Personalized prescriptions for individual patients</h3>
            <dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div><div><dt>Needs</dt><dd>A signed prescription</dd></div></dl>
          </article>
          <span className="lps-carts-rule" aria-hidden="true">Kept separate</span>
          <article>
            <p className="lps-cart-tag"><Building2 size={14} aria-hidden="true" />503B · Office cart</p>
            <h3>Office-use products for your practice</h3>
            <dl><div><dt>For</dt><dd>In-office administration</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice</dd></div><div><dt>Needs</dt><dd>Enrollment with that facility</dd></div></dl>
          </article>
        </div>
        <Learn links={[{ label: "503A ordering guide", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B ordering guide", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }]} />
      </div>
    </section>

    <section id="checks" className="lps-section" aria-labelledby="lps-checks-title">
      <div className="lps-container">
        <Heading id="lps-checks-title" tag="Trust and compliance" title={<>Built-in checks before anything ships.</>}>The checks that used to live in someone’s head are part of the order. The licensed pharmacy still has the last word on every prescription.</Heading>
        <div className="lps-checks">
          <figure className="lps-checks-list" aria-label="Illustrative list of orders and their statuses">
            <p className="lps-mock-head"><ClipboardList size={14} aria-hidden="true" />Orders<span>Patient state · TX</span></p>
            <ul aria-hidden="true">{checkRows.map(row => <li key={row.who} data-tone={row.tone}>{row.logo ? <img src={row.logo} alt="" loading="lazy" /> : <i />}<div><strong>{row.what}</strong><small>{row.who}</small></div><em>{row.status}</em></li>)}</ul>
            <figcaption>Illustrative preview. Patients and orders are fictional.</figcaption>
          </figure>
          <div className="lps-safeguards">
            <p className="lps-safeguards-title">Safeguards</p>
            <ul>{safeguards.map(item => <li key={item.title}><Check size={15} aria-hidden="true" /><div><strong>{item.title}</strong><p>{item.text}</p></div><em>{item.tag}</em></li>)}</ul>
            <div className="lps-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p>ScriptLinkRx is LegitScript certified. It is not a pharmacy and does not prescribe.</p></div>
          </div>
        </div>
      </div>
    </section>

    <section id="coverage" className="lps-section" aria-labelledby="lps-coverage-title">
      <div className="lps-container">
        <Heading id="lps-coverage-title" tag="Coverage" title={<>Your patient’s state decides what you see.</>}>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Heading>
        <div className="lps-coverage"><LandingCoverage /></div>
        <p className="lps-fine lps-fine-center">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
        <dl className="lps-stats">{facts.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}</dt><dd className="lps-stat-text">{item.text}</dd></div>)}</dl>
      </div>
    </section>

    <section id="start" className="lps-section" aria-labelledby="lps-start-title">
      <div className="lps-container">
        <Heading id="lps-start-title" tag="Getting started" title={<>Nothing to install. Three steps to the first order.</>}>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Heading>
        <ol className="lps-steps">
          <li><span className="lps-step-node">1</span><h3>See it with your own workflow</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a href="?view=request-demo">Book a demo <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><span className="lps-step-node">2</span><h3>Add business and prescriber details</h3><p>Register online and complete onboarding with your business and prescriber details.</p><a href="?view=register">Get started <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><span className="lps-step-node">3</span><h3>Order once the account is activated</h3><p>Patient prescriptions and office-use orders, from the same login.</p><a href="?view=sales-catalog">View the catalog <ArrowRight size={14} aria-hidden="true" /></a></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="lps-section" aria-labelledby="lps-faq-title">
      <div className="lps-container lps-faq">
        <Heading id="lps-faq-title" tag="FAQ" title={<>Fair questions. Straight answers.</>}>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</Heading>
        <div className="lps-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`lps-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`lps-faq-${index}`} className="lps-faq-answer" role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="lps-closing" aria-labelledby="lps-closing-title">
      <div className="lps-container">
        <div className="lps-closing-card">
          <div className="lps-closing-nodes" aria-hidden="true"><span><Send size={15} /></span><i /><span><ShieldCheck size={15} /></span><i /><span><Truck size={15} /></span><i /><span><Bell size={15} /></span></div>
          <h2 id="lps-closing-title">Send the next order from one account.</h2>
          <p>ScriptLinkRx filters the catalog to the patient’s state, sends the order to a licensed pharmacy and tracks it to the door.</p>
          <Actions />
        </div>
      </div>
    </section>

    <footer className="lps-footer">
      <div className="lps-container">
        <div className="lps-footer-top">
          <div className="lps-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="lps-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="lps-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
