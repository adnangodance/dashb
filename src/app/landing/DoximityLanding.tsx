import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Building2, Check, ChevronDown, CreditCard, FolderLock, Link2, MapPin, Menu, Minus, Package, Pause, PenLine, Play, RefreshCw, RotateCcw, ShieldCheck, Stethoscope, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingDoximity.css";

// Laid out after doximity.com: a white, deep-blue clinical page whose hero is a row of capability
// tabs over example-task cards written for clinicians, followed by a count line, a promo card,
// icon-led "who is in charge" rows, stat blocks and platform cards. Here the example cards are
// things a prescriber does in the portal, and choosing one plays a short walkthrough of that task.
// Copy and figures follow the other versions (see RampLanding.tsx). Every patient, pharmacy letter
// and order inside the walkthrough is fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Tasks", href: "#tasks" },
  { label: "Who does what", href: "#roles" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "1,250+", label: "clinics" },
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "50", label: "states and DC" },
];

/* ---------- Example tasks and their walkthroughs (all illustrative) ---------- */

type Row = { mark: string; name: string; sub: string; badge: string; tone: "ok" | "off" | "pick" | "plain" };
type ScreenData =
  | { kind: "list"; title: string; tag: string; rows: Row[] }
  | { kind: "fields"; title: string; tag: string; fields: [string, string, boolean?][]; action?: string }
  | { kind: "track"; title: string; tag: string; at: number; note: string }
  | { kind: "done"; title: string; tag: string; headline: string; text: string };
type Step = { label: string; note: string; screen: ScreenData };
type Group = "patient" | "office" | "after";
type Task = { id: string; group: Group; icon: LucideIcon; title: string; steps: Step[] };

const groups: { id: Group | "all"; label: string }[] = [
  { id: "all", label: "All tasks" },
  { id: "patient", label: "For a patient" },
  { id: "office", label: "For the office" },
  { id: "after", label: "After you send" },
];

const stages = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];
const STEP_MS = 3400;

const tasks: Task[] = [
  { id: "find", group: "patient", icon: MapPin, title: "Find a pharmacy licensed in my patient’s state", steps: [
    { label: "Choose the patient", note: "The patient’s shipping address sets the state.", screen: { kind: "fields", title: "New order", tag: "503A · patient-specific", fields: [["Patient", "Example Patient"], ["Ships to", "Austin, Texas"], ["Address", "Validated", true]] } },
    { label: "The catalog filters itself", note: "Only pharmacies licensed to ship to that state are shown.", screen: { kind: "list", title: "Catalog", tag: "Filtered to Texas", rows: [
      { mark: "A", name: "Pharmacy A", sub: "Licensed in Texas", badge: "Shown", tone: "ok" },
      { mark: "B", name: "Pharmacy B", sub: "Licensed in Texas", badge: "Shown", tone: "ok" },
      { mark: "C", name: "Pharmacy C", sub: "Not licensed in Texas", badge: "Hidden", tone: "off" },
    ] } },
    { label: "Pick with the price in view", note: "Each pharmacy’s price is on the product before you order.", screen: { kind: "list", title: "Same product, two pharmacies", tag: "Texas", rows: [
      { mark: "A", name: "Pharmacy A", sub: "Price shown before checkout", badge: "Select", tone: "plain" },
      { mark: "B", name: "Pharmacy B", sub: "Price shown before checkout", badge: "Selected", tone: "pick" },
    ] } },
  ] },
  { id: "rx", group: "patient", icon: PenLine, title: "Send a patient-specific prescription", steps: [
    { label: "Build the order", note: "Prescriber, patient and product, in one form.", screen: { kind: "fields", title: "New order", tag: "503A · patient-specific", fields: [["Prescriber", "Example Prescriber"], ["Patient", "Example Patient · TX"], ["Product", "Example compounded product"], ["Pharmacy", "Pharmacy B · licensed in TX"]] } },
    { label: "Choose who pays", note: "Pay as the clinic, or send the patient a secure link.", screen: { kind: "list", title: "Checkout", tag: "Price shown first", rows: [
      { mark: "1", name: "Clinic pays", sub: "You bill the patient yourself", badge: "Selected", tone: "pick" },
      { mark: "2", name: "Patient pays", sub: "Secure payment link", badge: "Select", tone: "plain" },
    ] } },
    { label: "Sign and send", note: "The prescriber signs. No paperwork, no faxes.", screen: { kind: "fields", title: "Prescription", tag: "Ready to send", fields: [["Signature", "Signed by the prescriber", true], ["Sent to", "Pharmacy B"], ["Ships to", "Patient’s address"]], action: "Sign and send" } },
    { label: "The pharmacy takes it from here", note: "An independently licensed pharmacy reviews, compounds and dispenses.", screen: { kind: "track", title: "Order SL-1048 · Example Patient", tag: "Sent", at: 1, note: "The pharmacy reviews every prescription before dispensing." } },
  ] },
  { id: "pay", group: "patient", icon: Link2, title: "Send my patient a payment link", steps: [
    { label: "Choose patient-pay at checkout", note: "The pharmacy’s price is in view before you decide.", screen: { kind: "list", title: "Checkout", tag: "Price shown first", rows: [
      { mark: "1", name: "Clinic pays", sub: "You bill the patient yourself", badge: "Select", tone: "plain" },
      { mark: "2", name: "Patient pays", sub: "Secure payment link", badge: "Selected", tone: "pick" },
    ] } },
    { label: "The link goes to the patient", note: "The order waits in your list while the patient pays.", screen: { kind: "fields", title: "Payment link", tag: "Sent", fields: [["Sent to", "Example Patient"], ["Order", "SL-1043"], ["Status", "Awaiting payment"]] } },
    { label: "The receipt stays with the order", note: "Nothing to file by hand.", screen: { kind: "done", title: "Order SL-1043", tag: "Paid", headline: "Payment received", text: "The receipt is kept with the order record." } },
  ] },
  { id: "office", group: "office", icon: Building2, title: "Order office-use stock", steps: [
    { label: "Switch to the office cart", note: "503B orders live in their own cart and records.", screen: { kind: "list", title: "Carts", tag: "Kept separate", rows: [
      { mark: "A", name: "Patient cart · 503A", sub: "For one named patient", badge: "Open", tone: "plain" },
      { mark: "B", name: "Office cart · 503B", sub: "For in-office care", badge: "Selected", tone: "pick" },
    ] } },
    { label: "Enroll with the facility", note: "A one-time step with each 503B outsourcing facility.", screen: { kind: "fields", title: "Facility enrollment", tag: "503B", fields: [["Facility", "FDA-registered outsourcing facility"], ["Practice", "Example Clinic"], ["Enrollment", "Complete", true]] } },
    { label: "Add office-use products", note: "Compounded in batches and shipped to the practice.", screen: { kind: "list", title: "Office cart", tag: "503B · office use", rows: [
      { mark: "1", name: "Example office-use product", sub: "Ships to your practice", badge: "Added", tone: "ok" },
      { mark: "2", name: "Example office-use product", sub: "Ships to your practice", badge: "Added", tone: "ok" },
    ] } },
    { label: "Submit the order", note: "Tracked in the same list as your patient orders.", screen: { kind: "done", title: "Office order SL-1045", tag: "Submitted", headline: "Office-use order submitted", text: "Ships to your practice for in-office administration." } },
  ] },
  { id: "track", group: "after", icon: Truck, title: "Check where an order is", steps: [
    { label: "Open the orders list", note: "Every order from every pharmacy, in one list.", screen: { kind: "list", title: "Orders", tag: "Open", rows: [
      { mark: "A", name: "SL-1048 · Example Patient A", sub: "Pharmacy B", badge: "Pharmacy review", tone: "plain" },
      { mark: "B", name: "SL-1047 · Example Patient B", sub: "Pharmacy A", badge: "Compounding", tone: "pick" },
      { mark: "C", name: "SL-1046 · Example Patient C", sub: "Pharmacy A", badge: "Shipped", tone: "ok" },
    ] } },
    { label: "Open the order", note: "Review, compounding and shipment on one timeline.", screen: { kind: "track", title: "Order SL-1047 · Example Patient B", tag: "Live", at: 3, note: "Live tracking is pushed to your dashboard." } },
    { label: "See it delivered", note: "No calls to the pharmacy to ask.", screen: { kind: "track", title: "Order SL-1047 · Example Patient B", tag: "Delivered", at: 5, note: "Delivery confirmation sent automatically." } },
  ] },
  { id: "refill", group: "after", icon: RefreshCw, title: "Set up a refill", steps: [
    { label: "Open the patient record", note: "Past orders and records sit on the same record.", screen: { kind: "fields", title: "Example Patient", tag: "Patient record", fields: [["Last order", "SL-1042 · Delivered", true], ["Pharmacy", "Pharmacy A"], ["Records", "Kept with the order"]] } },
    { label: "Start the refill from it", note: "The prescriber signs each prescription before it is sent.", screen: { kind: "fields", title: "Refill", tag: "503A · patient-specific", fields: [["Product", "Same as the last order"], ["Pharmacy", "Pharmacy A · licensed in TX"], ["Prescriber", "Signs before sending"]], action: "Review and sign" } },
    { label: "Reminders go out on their own", note: "Refill reminders and delivery confirmations are automatic.", screen: { kind: "done", title: "Example Patient", tag: "Refill", headline: "Refill sent to the pharmacy", text: "Refill reminders go out automatically." } },
  ] },
];

const features: { icon: LucideIcon; title: string; text: string; task: string; cue: string }[] = [
  { icon: MapPin, title: "State-licensure filtering", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state.", task: "find", cue: "See the catalog filter" },
  { icon: PenLine, title: "E-prescribing, built in", text: "Build the order with prescriber, patient and product, then sign and send it. No paperwork, no faxes.", task: "rx", cue: "See an order sent" },
  { icon: CreditCard, title: "Clinic-pay or patient-pay", text: "Each pharmacy’s price is shown before the order is placed. Pay as the clinic, or send a secure payment link.", task: "pay", cue: "See a payment link" },
  { icon: Package, title: "Office-use ordering", text: "Order 503B office-use stock from FDA-registered outsourcing facilities, in a cart kept apart from patient orders.", task: "office", cue: "See an office order" },
  { icon: Truck, title: "Order tracking", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking on your dashboard.", task: "track", cue: "See an order tracked" },
  { icon: FolderLock, title: "Refills and records", text: "Refills start from the patient record. Prescription records, receipts and order history are retained for audits.", task: "refill", cue: "See a refill" },
];

const sourcing: [string, string, string][] = [
  ["What it is", "A patient-specific prescription", "Office-use medication"],
  ["Made for", "One named patient", "In-office administration"],
  ["Filled by", "A state-licensed 503A compounding pharmacy", "An FDA-registered 503B outsourcing facility"],
  ["Before you order", "A licensed prescriber signs the prescription", "The clinic enrolls with that facility"],
  ["Ships to", "The clinic or the patient", "Your practice"],
  ["In your account", "Patient cart and records", "Office cart and records, kept separate"],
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
  { label: "Platform", links: [{ label: "Example tasks", href: "#tasks" }, { label: "Features", href: "#features" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }, { label: "Request a demo", href: "?view=request-demo" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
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

// True while the element is on screen and the tab is visible; the walkthrough timer waits for it.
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

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="dxm-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

const delay = (n: number) => ({ "--dxm-d": n } as CSSProperties);

// One screen of the walkthrough panel. Rows fade in one after another; nothing here is live data.
function Screen({ screen }: { screen: ScreenData }) {
  return <div className="dxm-screen">
    <p className="dxm-screen-head" style={delay(0)}><strong>{screen.title}</strong><span>{screen.tag}</span></p>
    {screen.kind === "list" && <ul className="dxm-rows">
      {screen.rows.map((row, index) => <li key={index} data-tone={row.tone} style={delay(index + 1)}>
        <i aria-hidden="true">{row.mark}</i>
        <div><strong>{row.name}</strong><small>{row.sub}</small></div>
        <em>{row.tone === "off" ? <Minus size={12} aria-hidden="true" /> : (row.tone === "ok" || row.tone === "pick") && <Check size={12} aria-hidden="true" />}{row.badge}</em>
      </li>)}
    </ul>}
    {screen.kind === "fields" && <>
      <dl className="dxm-fields">
        {screen.fields.map(([term, value, ok], index) => <div key={term} style={delay(index + 1)}><dt>{term}</dt><dd data-ok={ok || undefined}>{ok && <Check size={13} aria-hidden="true" />}{value}</dd></div>)}
      </dl>
      {screen.action && <p className="dxm-screen-action" style={delay(screen.fields.length + 1)}><PenLine size={14} aria-hidden="true" />{screen.action}</p>}
    </>}
    {screen.kind === "track" && <>
      <ol className="dxm-track">
        {stages.map((stage, index) => <li key={stage} data-state={index < screen.at ? "done" : index === screen.at ? "now" : "next"} style={delay(index + 1)}><i aria-hidden="true">{index < screen.at && <Check size={11} />}</i>{stage}</li>)}
      </ol>
      <p className="dxm-screen-note" style={delay(stages.length + 1)}><Truck size={14} aria-hidden="true" />{screen.note}</p>
    </>}
    {screen.kind === "done" && <div className="dxm-done" style={delay(1)}>
      <span aria-hidden="true"><Check size={22} /></span>
      <strong>{screen.headline}</strong>
      <p>{screen.text}</p>
    </div>}
  </div>;
}

/* ---------- Page ---------- */

export function DoximityLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [group, setGroup] = useState<Group | "all">("all");
  const [taskId, setTaskId] = useState(tasks[0].id);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const touched = useRef(false);
  const [panelRef, panelActive] = useOnScreen<HTMLDivElement>();
  const [open, setOpen] = useState<number | null>(0);

  const task = tasks.find(item => item.id === taskId) ?? tasks[0];
  const shown = group === "all" ? tasks : tasks.filter(item => item.group === group);
  const last = task.steps.length - 1;
  const running = playing && !reduced && panelActive;

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  // Plays the chosen task once. Until the visitor chooses, it moves on to the next example task.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (step < last) setStep(step + 1);
      else if (!touched.current) { setTaskId(tasks[(tasks.findIndex(item => item.id === taskId) + 1) % tasks.length].id); setStep(0); }
      else setPlaying(false);
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [running, step, last, taskId]);

  const choose = (id: string, reveal = false) => {
    touched.current = true;
    setTaskId(id); setStep(0); setPlaying(true);
    const panel = panelRef.current;
    if (panel && (reveal || window.matchMedia("(max-width: 1040px)").matches)) panel.scrollIntoView({ block: reveal ? "center" : "nearest", behavior: reduced ? "auto" : "smooth" });
  };
  const filter = (id: Group | "all") => {
    setGroup(id);
    const list = id === "all" ? tasks : tasks.filter(item => item.group === id);
    if (!list.some(item => item.id === taskId)) { touched.current = true; setTaskId(list[0].id); setStep(0); setPlaying(true); }
  };
  const goTo = (index: number) => { touched.current = true; setStep(index); setPlaying(false); };
  const toggle = () => {
    touched.current = true;
    if (!playing && step === last) setStep(0);
    setPlaying(value => !value);
  };

  return <>
    <header className="dxm-header">
      <div className="dxm-container dxm-header-row">
        <Brand />
        <nav className="dxm-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="dxm-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="dxm-header-login" href="?view=login">Log in</a>
          <a className="dxm-button dxm-button-small dxm-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="dxm-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="dxm-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="dxm-mobile-nav" className="dxm-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="dxm-button" href="?view=request-demo">Book a demo</a>
        <a className="dxm-button dxm-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="dxm-hero" aria-labelledby="dxm-hero-title">
      <div className="dxm-container">
        <p className="dxm-eyebrow">For clinics, med spas and telehealth practices</p>
        <h1 id="dxm-hero-title">Compounded medication ordering, in one place</h1>
        <p className="dxm-lede">One account for licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities. Pick something you do every week and see how it goes in the portal.</p>

        <div id="tasks" className="dxm-desk">
          <div className="dxm-desk-pick">
            <div className="dxm-tabs" role="group" aria-label="Filter example tasks">
              {groups.map(item => <button key={item.id} type="button" aria-pressed={group === item.id} onClick={() => filter(item.id)}>{item.label}</button>)}
            </div>
            <p id="dxm-tasks-label" className="dxm-desk-label">Example tasks</p>
            <ul className="dxm-cards" aria-labelledby="dxm-tasks-label">
              {shown.map(item => <li key={item.id}>
                <button type="button" aria-pressed={item.id === taskId} onClick={() => choose(item.id)}>
                  <span className="dxm-card-icon" aria-hidden="true"><item.icon size={17} strokeWidth={1.8} /></span>
                  <span className="dxm-card-title">{item.title}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </li>)}
            </ul>
          </div>

          <div ref={panelRef} className="dxm-panel">
            <div className="dxm-panel-bar">
              <span className="dxm-panel-brand"><img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" />Portal</span>
              <strong>{task.title}</strong>
              {!reduced && <button type="button" className="dxm-panel-control" onClick={toggle} aria-label={playing ? "Pause the walkthrough" : step === last ? "Replay the walkthrough" : "Play the walkthrough"}>
                {playing ? <Pause size={15} aria-hidden="true" /> : step === last ? <RotateCcw size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
              </button>}
            </div>
            <div className="dxm-panel-body">
              <ol className="dxm-steps" aria-label={`Steps: ${task.title}`}>
                {task.steps.map((item, index) => <li key={item.label} data-state={index < step ? "done" : index === step ? "now" : "next"}>
                  <button type="button" aria-current={index === step ? "step" : undefined} onClick={() => goTo(index)}>
                    <i aria-hidden="true">{index < step ? <Check size={12} /> : index + 1}</i>
                    <span><strong>{item.label}</strong>{(index === step || reduced) && <small>{item.note}</small>}</span>
                  </button>
                </li>)}
              </ol>
              <div className="dxm-stage" key={`${task.id}-${step}`} aria-live={playing && !reduced ? "off" : "polite"}>
                <Screen screen={task.steps[step].screen} />
              </div>
            </div>
            <div className="dxm-panel-foot">
              <div className="dxm-progress" aria-hidden="true">
                {task.steps.map((item, index) => <span key={item.label} data-state={index < step ? "done" : index === step ? "now" : "next"}>
                  {index === step && <i key={`${task.id}-${step}-${running}`} data-run={running} style={{ animationDuration: `${STEP_MS}ms` }} />}
                </span>)}
              </div>
              <p>Illustrative walkthrough. Patients, pharmacies and orders are fictional.</p>
            </div>
          </div>
        </div>

        <ul className="dxm-count" aria-label="The network today">
          <li><strong>1,250+</strong> clinics</li>
          <li><strong>17</strong> partner pharmacies</li>
          <li><strong>5,000+</strong> product SKUs</li>
          <li>All <strong>50</strong> states and DC</li>
        </ul>
      </div>
    </section>

    <section id="network" className="dxm-section" aria-labelledby="dxm-network-title">
      <div className="dxm-container">
        <div className="dxm-promo">
          <div className="dxm-promo-copy">
            <p className="dxm-badge">Network<span>17</span></p>
            <h2 id="dxm-network-title">ScriptLinkRx, with 17 partner pharmacies behind one login.</h2>
            <p>Every order is filled by an independently licensed pharmacy or outsourcing facility. You sign in once, search one catalog and follow one list of orders.</p>
            <a className="dxm-link" href={`${SITE}/pharmacies`}>See the partner pharmacies <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="dxm-promo-art">
            <ul>{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
            <p>Selected network partners. Logos and trademarks belong to their respective owners.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="roles" className="dxm-section" aria-labelledby="dxm-roles-title">
      <div className="dxm-container dxm-split">
        <div className="dxm-split-copy">
          <p className="dxm-eyebrow">Who does what</p>
          <h2 id="dxm-roles-title">A platform that keeps the prescriber in charge</h2>
          <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
          <a className="dxm-link" href="#faq">Read the straight answers <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
        <ol className="dxm-roles">
          <li>
            <span className="dxm-role-icon"><Stethoscope size={20} aria-hidden="true" /></span>
            <div><h3>Your practice decides</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p>
              <ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></div>
          </li>
          <li data-us="true">
            <span className="dxm-role-icon"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /></span>
            <div><h3>ScriptLinkRx connects</h3><p>One catalog, one order workflow and one place to track, pay and keep records.</p>
              <ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></div>
          </li>
          <li>
            <span className="dxm-role-icon"><ShieldCheck size={20} aria-hidden="true" /></span>
            <div><h3>Partner pharmacies dispense</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p>
              <ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></div>
          </li>
        </ol>
      </div>
    </section>

    <section id="features" className="dxm-section dxm-tint" aria-labelledby="dxm-features-title">
      <div className="dxm-container">
        <div className="dxm-heading">
          <p className="dxm-eyebrow">What’s in the portal</p>
          <h2 id="dxm-features-title">Everything between the prescription and the patient’s door</h2>
          <p>Six parts of the same account. Each one opens the matching walkthrough above.</p>
        </div>
        <ul className="dxm-features">
          {features.map(item => <li key={item.title}>
            <span className="dxm-feature-icon" aria-hidden="true"><item.icon size={20} strokeWidth={1.7} /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <button type="button" className="dxm-link" onClick={() => choose(item.task, true)}>{item.cue} <ArrowRight size={15} aria-hidden="true" /></button>
          </li>)}
        </ul>
      </div>
    </section>

    <section id="sourcing" className="dxm-section" aria-labelledby="dxm-sourcing-title">
      <div className="dxm-container">
        <div className="dxm-heading">
          <p className="dxm-eyebrow">503A &amp; 503B</p>
          <h2 id="dxm-sourcing-title">503A for your patients. 503B for your practice.</h2>
          <p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both.</p>
        </div>
        <div className="dxm-compare">
          <table>
            <thead><tr>
              <td />
              <th scope="col"><span><UserRound size={16} aria-hidden="true" />503A</span>Patient-specific ordering</th>
              <th scope="col"><span><Building2 size={16} aria-hidden="true" />503B</span>Office-use ordering</th>
            </tr></thead>
            <tbody>{sourcing.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td data-label="503A">{a}</td><td data-label="503B">{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="dxm-compare-links">
          <a className="dxm-link" href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowRight size={15} aria-hidden="true" /></a>
          <a className="dxm-link" href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowRight size={15} aria-hidden="true" /></a>
          <span>Controlled substances can be ordered by prescribers with a DEA registration.</span>
        </p>
      </div>
    </section>

    <section id="coverage" className="dxm-section" aria-labelledby="dxm-coverage-title">
      <div className="dxm-container">
        <div className="dxm-heading">
          <p className="dxm-eyebrow">Coverage</p>
          <h2 id="dxm-coverage-title">Built on a network licensed in every state</h2>
          <p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p>
        </div>
        <dl className="dxm-stats">{facts.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}</dt></div>)}</dl>
        <div className="dxm-coverage"><LandingCoverage /></div>
        <p className="dxm-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="dxm-section dxm-tint" aria-labelledby="dxm-trust-title">
      <div className="dxm-container dxm-trust">
        <div className="dxm-trust-badge">
          <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />
          <p>ScriptLinkRx is LegitScript certified.</p>
        </div>
        <div>
          <p className="dxm-eyebrow">Compliance</p>
          <h2 id="dxm-trust-title">Licensed pharmacies, built into every order</h2>
          <ul className="dxm-trust-list">
            <li><ShieldCheck size={18} aria-hidden="true" /><div><strong>Independently licensed</strong><p>Each partner pharmacy or outsourcing facility is responsible for its own compliance and reviews every prescription.</p></div></li>
            <li><MapPin size={18} aria-hidden="true" /><div><strong>Filtered by state</strong><p>The catalog only shows products from pharmacies licensed to ship to the patient’s state.</p></div></li>
            <li><FolderLock size={18} aria-hidden="true" /><div><strong>Records you can pull</strong><p>Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained for audit and board inquiries.</p></div></li>
          </ul>
          <p className="dxm-note">Compounded medications are not FDA-approved. Product availability varies by pharmacy, state and prescribing requirements.</p>
        </div>
      </div>
    </section>

    <section id="start" className="dxm-section" aria-labelledby="dxm-start-title">
      <div className="dxm-container">
        <div className="dxm-heading dxm-heading-center">
          <h2 id="dxm-start-title">Three steps to your first order</h2>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        </div>
        <ol className="dxm-start">
          <li><span className="dxm-start-step">Step 1</span><h3>See a demo</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a className="dxm-button" href="?view=request-demo">Book a demo</a></li>
          <li><span className="dxm-start-step">Step 2</span><h3>Register your practice</h3><p>Register online and complete onboarding with your business and prescriber details.</p><a className="dxm-button dxm-button-line" href="?view=register">Get started</a></li>
          <li><span className="dxm-start-step">Step 3</span><h3>Place your first order</h3><p>Once the account is activated, patient prescriptions and office-use orders run from the same login.</p><a className="dxm-button dxm-button-line" href="?view=sales-catalog">View the catalog</a></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="dxm-section" aria-labelledby="dxm-faq-title">
      <div className="dxm-container dxm-faq">
        <div>
          <p className="dxm-eyebrow">FAQ</p>
          <h2 id="dxm-faq-title">Fair questions, straight answers</h2>
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="dxm-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`dxm-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`dxm-faq-${index}`} role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="dxm-closing" aria-labelledby="dxm-closing-title">
      <div className="dxm-container">
        <h2 id="dxm-closing-title">One login for every compounding order.</h2>
        <p>Order from 503A and 503B compounding pharmacies licensed in all 50 states, with patient-specific and office-use ordering and live tracking.</p>
        <div className="dxm-actions"><a className="dxm-button dxm-button-white" href="?view=request-demo">Book a demo</a><a className="dxm-button dxm-button-ghost" href="?view=register">Get started</a></div>
        <ul className="dxm-count dxm-count-dark" aria-label="The network today"><li><strong>1,250+</strong> clinics</li><li><strong>17</strong> partner pharmacies</li></ul>
      </div>
    </section>

    <footer className="dxm-footer">
      <div className="dxm-container">
        <div className="dxm-footer-top">
          <div className="dxm-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(item => <div key={item.label}><strong>{item.label}</strong>{item.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="dxm-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="dxm-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
