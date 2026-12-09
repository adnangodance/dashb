import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronDown, ChevronRight, ClipboardList, CreditCard, FileText, Files, FolderClosed, FolderLock, FolderOpen, GitBranch, KeyRound, Link2, LockKeyhole, MapPin, Menu, Minus, Package, PenLine, Pill, Plus, RefreshCw, Search, Settings, ShieldCheck, Stethoscope, Truck, UserRound, Users, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/geist";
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
import "./LandingZed.css";

// Laid out after zed.dev: an off-white paper page held between two thin rails (dashed in places),
// diamond nodes where rails meet the section rules, hatched "slash" dividers, an italic serif
// headline over one very detailed desktop-app window, a vertical list of verb-led capability blocks
// beside a blueprint stage, a bordered feature grid and quiet mono labels. The page's own idea is
// ownership: every line of an order has exactly one owner (practice, ScriptLinkRx or pharmacy), shown
// as a gutter colour in the hero window and as an interactive "who owns this line" view at the end.
// Copy and figures follow the other versions. Patients, prescribers and orders are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#product" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "Who does what", href: "#roles" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

type Owner = "practice" | "platform" | "pharmacy";
const ownerName: Record<Owner, string> = { practice: "Your practice", platform: "ScriptLinkRx", pharmacy: "Partner pharmacy" };

const steps: { label: string; owner: Owner; note: string; blame: string }[] = [
  { label: "Submitted", owner: "practice", note: "Sent from the portal, no fax", blame: "sent" },
  { label: "Pharmacy review", owner: "pharmacy", note: "Prescription reviewed by the pharmacy", blame: "reviewing" },
  { label: "Compounding", owner: "pharmacy", note: "Prepared to the prescription", blame: "compounding" },
  { label: "Shipped", owner: "pharmacy", note: "Live tracking on your dashboard", blame: "shipped" },
  { label: "Delivered", owner: "platform", note: "Confirmation sent automatically", blame: "confirmation sent" },
];

const orderFields: { key: string; value: string; owner: Owner }[] = [
  { key: "patient", value: "Example Patient · Austin, TX", owner: "practice" },
  { key: "prescriber", value: "Dr. Example · signs first", owner: "practice" },
  { key: "product", value: "Testosterone Cypionate", owner: "practice" },
  { key: "type", value: "503A · patient-specific", owner: "practice" },
  { key: "catalog", value: "Licensed in TX only", owner: "platform" },
  { key: "routed to", value: "Rush Pharmacy", owner: "platform" },
  { key: "price", value: "Shown before checkout", owner: "platform" },
  { key: "payment", value: "Clinic pays", owner: "practice" },
];

const capabilities = [
  { title: "Filter the catalog by patient state", line: "Only products from pharmacies licensed to ship to that patient’s state appear in the catalog.", link: "See coverage by state", href: "#coverage", figure: "Illustration: a catalog filtered to pharmacies licensed in Texas, with an unlicensed pharmacy hidden" },
  { title: "Compare pharmacy prices before you order", line: "Each pharmacy’s price is on the product before the order is placed.", link: "View the catalog", href: "?view=sales-catalog", figure: "Illustration: one product from three pharmacies with prices in view and one selected" },
  { title: "Send the order without a fax", line: "Prescriber, patient and product go to the pharmacy in under a minute.", link: "See it in a demo", href: "?view=request-demo", figure: "Illustration: an order form signed by the prescriber and sent to the pharmacy" },
  { title: "Choose who pays at checkout", line: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", link: "Get started", href: "?view=register", figure: "Illustration: a checkout with clinic-pay and patient-pay options" },
  { title: "Track every order to the door", line: "Pharmacy review, compounding and shipment sit in one list, with live tracking on your dashboard.", link: "See it in a demo", href: "?view=request-demo", figure: "Illustration: one order moving from submitted to delivered" },
  { title: "Keep records with the patient", line: "Directions, reason to compound, clinical notes and receipts are retained per patient and per business.", link: "Read the FAQ", href: "#faq", figure: "Illustration: a patient record folder holding the documents kept with each order" },
];

const features: [LucideIcon, string, string][] = [
  [KeyRound, "One login", "17 partner pharmacies behind one account, one catalog and one workflow."],
  [PenLine, "E-prescribing", "Build the order with prescriber, patient and product, then send it. No paperwork, no faxes."],
  [MapPin, "State-licensure filtering", "The catalog only shows pharmacies licensed to ship to the patient’s state."],
  [Search, "5,000+ products", "One catalog of product SKUs across the partner network."],
  [CreditCard, "Clinic-pay or patient-pay", "Pay as the clinic and bill the patient, or send a secure payment link."],
  [Truck, "Order tracking", "Pharmacy review, compounding and shipment in one list, with live tracking."],
  [RefreshCw, "Refills and reminders", "Refills from the same patient record. Delivery confirmations and refill reminders go out automatically."],
  [ShieldCheck, "Controlled substances", "For prescribers with a DEA registration; the order page names the pharmacy to send the prescription to."],
];

const sourcing = [
  ["For", "One named patient", "In-office care at your practice"],
  ["Filled by", "A state-licensed 503A compounding pharmacy", "An FDA-registered 503B outsourcing facility"],
  ["Compounded", "To one patient’s prescription", "In batches, for office use"],
  ["Requires", "A prescription signed by a licensed prescriber", "Clinic enrollment with that facility"],
  ["Ships to", "The clinic or the patient", "Your practice"],
  ["In ScriptLinkRx", "Patient cart and checkout", "Office cart and checkout"],
];

const trust = [
  ["Licensure", "Every order is filled by an independently licensed 503A pharmacy or FDA-registered 503B outsourcing facility, which is responsible for its own compliance."],
  ["Review", "Each partner pharmacy reviews every prescription before dispensing."],
  ["State", "The catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state."],
  ["Approval", "Compounded medications are not FDA-approved. The FDA does not review them for safety, effectiveness or quality before they are dispensed."],
];

const parties: { id: Owner; name: string; text: string }[] = [
  { id: "practice", name: "Your practice", text: "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient." },
  { id: "platform", name: "ScriptLinkRx", text: "Connects the two. One catalog, one order workflow and one place to track, pay and keep records." },
  { id: "pharmacy", name: "Partner pharmacies", text: "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance." },
];

const duties: { key: string; text: string; owner: Owner }[] = [
  { key: "decision", text: "Decides what the patient needs", owner: "practice" },
  { key: "prescription", text: "Signed by a licensed prescriber for an identified patient", owner: "practice" },
  { key: "order", text: "Selects the patient and the product", owner: "practice" },
  { key: "payment", text: "Chooses clinic-pay or patient-pay", owner: "practice" },
  { key: "catalog", text: "Filters the catalog by the patient’s state", owner: "platform" },
  { key: "routing", text: "Routes the order to the pharmacy", owner: "platform" },
  { key: "status", text: "Shows status, tracking and refills", owner: "platform" },
  { key: "records", text: "Keeps records per patient and per business", owner: "platform" },
  { key: "review", text: "Reviews every prescription", owner: "pharmacy" },
  { key: "compounding", text: "Compounds and dispenses", owner: "pharmacy" },
  { key: "shipping", text: "Ships to the clinic or the patient", owner: "pharmacy" },
  { key: "compliance", text: "Answers for its own compliance", owner: "pharmacy" },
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
  { label: "Platform", links: [{ label: "Product", href: "#product" }, { label: "Features", href: "#features" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Getting started", href: "#start" }, { label: "View catalog", href: "?view=sales-catalog" }] },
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

// True while the element is on screen and the tab is visible; the hero timer waits for it.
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
  return <a className="zd-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /><span>ScriptLinkRx</span></a>;
}

function Button({ href, tone = "ghost", children }: { href: string; tone?: "primary" | "ghost"; children: ReactNode }) {
  return <a className={`zd-btn zd-btn-${tone}`} href={href}>{children}<span className="zd-key" aria-hidden="true"><ArrowRight size={12} strokeWidth={2.2} /></span></a>;
}

// A full-width band: a hairline on top, the page rails on both sides and a diamond where they meet.
function Band({ id, labelledBy, className = "", dashed = false, children }: { id?: string; labelledBy: string; className?: string; dashed?: boolean; children: ReactNode }) {
  return <section id={id} className={`zd-band ${className}`.trim()} aria-labelledby={labelledBy}>
    <div className="zd-frame" data-rail={dashed ? "dashed" : "solid"}>
      <i className="zd-node zd-node-l" aria-hidden="true" /><i className="zd-node zd-node-r" aria-hidden="true" />
      {children}
    </div>
  </section>;
}

function Slash() {
  return <div className="zd-slash" aria-hidden="true"><div className="zd-frame" /></div>;
}

function Heading({ id, n, label, title, children, center = false }: { id: string; n: string; label: string; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return <div className={`zd-heading${center ? " zd-heading-center" : ""}`}>
    <p className="zd-label"><span>{n}</span>{label}</p>
    <h2 id={id}>{title}</h2>
    {children && <p className="zd-heading-text">{children}</p>}
  </div>;
}

function Crops() {
  return <><span className="zd-crop zd-crop-tl" aria-hidden="true" /><span className="zd-crop zd-crop-tr" aria-hidden="true" /><span className="zd-crop zd-crop-bl" aria-hidden="true" /><span className="zd-crop zd-crop-br" aria-hidden="true" /></>;
}

function Lights() {
  return <span className="zd-lights" aria-hidden="true"><i /><i /><i /></span>;
}

/* ---------- Hero window (illustrative) ---------- */

function Line({ n, owner, state, active, children, note }: { n: number; owner?: Owner; state?: string; active?: boolean; children?: ReactNode; note?: string }) {
  return <li data-owner={owner} data-state={state} data-active={active || undefined}>
    <span className="zd-ln">{n}</span>
    <span className="zd-gut" />
    <span className="zd-code">{children}{active && <i className="zd-caret" />}{note && <em className="zd-blame">{note}</em>}</span>
  </li>;
}

function Workspace({ stage }: { stage: number }) {
  const rail: [LucideIcon, boolean][] = [[Files, true], [Search, false], [Pill, false], [Users, false], [FolderLock, false]];
  const status = (index: number) => index < stage ? "done" : index === stage ? "now" : "next";
  return <div className="zd-win" aria-hidden="true">
    <div className="zd-win-title">
      <Lights />
      <span className="zd-win-project"><img src={landingAsset("new_logo.svg")} width="13" height="10" alt="" />Example Clinic<ChevronDown size={12} /></span>
      <span className="zd-win-branch"><GitBranch size={12} />503A · patient orders</span>
      <span className="zd-win-search"><Search size={12} />Search 5,000+ products<kbd>⌘K</kbd></span>
      <span className="zd-win-avatar">EC</span>
    </div>
    <div className="zd-win-body">
      <div className="zd-win-rail">
        {rail.map(([Icon, on], index) => <span key={index} data-on={on || undefined}><Icon size={15} strokeWidth={1.6} /></span>)}
        <span className="zd-win-rail-end"><Settings size={15} strokeWidth={1.6} /></span>
      </div>
      <div className="zd-win-tree">
        <p className="zd-pane-head">Orders<span>Example Clinic</span></p>
        <ul className="zd-tree">
          <li data-depth="0"><ChevronDown size={12} /><FolderOpen size={13} />Open</li>
          <li data-depth="1"><ChevronDown size={12} /><FolderOpen size={13} />Pharmacy review</li>
          <li data-depth="2" data-on="true"><FileText size={13} />SL-1048<em>TX</em></li>
          <li data-depth="2"><FileText size={13} />SL-1043<em>pay link</em></li>
          <li data-depth="1"><ChevronRight size={12} /><FolderClosed size={13} />Compounding</li>
          <li data-depth="1"><ChevronRight size={12} /><FolderClosed size={13} />Shipped</li>
          <li data-depth="0"><ChevronRight size={12} /><FolderClosed size={13} />Delivered</li>
          <li data-depth="0"><ChevronDown size={12} /><FolderOpen size={13} />503B · Office</li>
          <li data-depth="1"><FileText size={13} />SL-1045<em>office</em></li>
        </ul>
        <p className="zd-pane-head">Pharmacies<span>17</span></p>
        <ul className="zd-tree zd-tree-pharm">{logos.slice(0, 4).map(item => <li key={item.name} data-depth="0"><img src={item.image} alt="" />{item.name}<em>TX</em></li>)}</ul>
      </div>
      <div className="zd-win-editor">
        <div className="zd-tabs">
          <span data-on="true"><FileText size={12} />SL-1048<i /></span>
          <span><ClipboardList size={12} />Catalog · TX</span>
          <span><Package size={12} />Office cart</span>
        </div>
        <p className="zd-crumbs">orders<ChevronRight size={11} />pharmacy-review<ChevronRight size={11} /><b>SL-1048</b></p>
        <ol className="zd-doc">
          <Line n={1}><b className="zd-doc-h">Order SL-1048</b><span className="zd-pill">503A</span></Line>
          <Line n={2} />
          {orderFields.map((field, index) => <Line key={field.key} n={index + 3} owner={field.owner}><code>{field.key}</code><span>{field.value}</span></Line>)}
          <Line n={11} />
          <Line n={12}><b className="zd-doc-h">Status</b></Line>
          {steps.map((step, index) => <Line key={step.label} n={index + 13} owner={step.owner} state={status(index)} active={index === stage} note={index === stage ? `${ownerName[step.owner]} · ${step.blame}` : undefined}>
            <span className="zd-tick">{index < stage ? <Check size={11} strokeWidth={2.4} /> : null}</span><span>{step.label}</span>
          </Line>)}
          <Line n={18} />
        </ol>
      </div>
      <div className="zd-win-inspect">
        <p className="zd-pane-head">Status<span>SL-1048</span></p>
        <ol className="zd-timeline">{steps.map((step, index) => <li key={step.label} data-state={status(index)}><i />{step.label}</li>)}</ol>
        <p className="zd-pane-head">Pharmacy</p>
        <div className="zd-pharm"><img src={rush} alt="" /><span><strong>Rush Pharmacy</strong><small>Licensed in TX · 503A</small></span></div>
        <p className="zd-pane-head">Owners</p>
        <ul className="zd-owners">{parties.map(party => <li key={party.id} data-owner={party.id}><i />{party.name}</li>)}</ul>
      </div>
    </div>
    <div className="zd-win-status">
      <span><GitBranch size={11} />503A</span>
      <span className="zd-status-net"><i className="zd-live" />17 partner pharmacies</span>
      <span className="zd-status-hide"><MapPin size={11} />Ships to Texas</span>
      <span className="zd-status-right">SL-1048 · {steps[stage].label}</span>
      <span className="zd-status-hide">Ln {13 + stage}, Col 1</span>
    </div>
  </div>;
}

function HeroShot({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>();
  const [stage, setStage] = useState(2);
  useEffect(() => {
    if (reduced || !active) return;
    const timer = window.setInterval(() => setStage(current => (current + 1) % steps.length), 2800);
    return () => window.clearInterval(timer);
  }, [reduced, active]);
  return <figure ref={ref} className="zd-shot" data-active={active} aria-labelledby="zd-shot-caption">
    <div className="zd-shot-frame">
      <Crops />
      <p className="zd-shot-tag zd-shot-tag-l" aria-hidden="true">Fig. 1 · Orders workspace</p>
      <p className="zd-shot-tag zd-shot-tag-r" aria-hidden="true">1 login · 17 pharmacies</p>
      <Workspace stage={reduced ? 2 : stage} />
    </div>
    <figcaption id="zd-shot-caption">Illustrative preview of the orders workspace: one order moving from submitted to delivered, each line marked with the party that owns it. Patients, prescribers and orders are fictional.</figcaption>
  </figure>;
}

/* ---------- Capability art (illustrative) ---------- */

function Mini({ title, meta, children }: { title: string; meta: string; children: ReactNode }) {
  return <div className="zd-mini">
    <p className="zd-mini-bar"><Lights /><strong>{title}</strong><em>{meta}</em></p>
    <div className="zd-mini-body">{children}</div>
  </div>;
}

function CapabilityArt({ index }: { index: number }) {
  if (index === 0) return <Mini title="Catalog" meta="Ships to Texas">
    <p className="zd-chips"><span data-on="true"><MapPin size={12} />Texas</span><span>Injectable</span><span>Topical</span></p>
    <ul className="zd-rows">
      {[{ logo: rush, product: "Testosterone Cypionate", pharmacy: "Rush Pharmacy" }, { logo: pharmko, product: "NAD+ Injection", pharmacy: "Pharmko" }, { logo: striker, product: "Sermorelin", pharmacy: "Striker Pharmacy" }].map(row => <li key={row.product}>
        <img src={row.logo} alt="" /><span><strong>{row.product}</strong><small>{row.pharmacy}</small></span><em><Check size={12} />Licensed in TX</em>
      </li>)}
      <li data-off="true"><i /><span><strong>Not licensed in Texas</strong><small>Hidden for this patient</small></span><em><Minus size={12} />Hidden</em></li>
    </ul>
  </Mini>;
  if (index === 1) return <Mini title="Testosterone Cypionate" meta="3 pharmacies">
    <p className="zd-mini-note">Same product · price shown before you order</p>
    <ul className="zd-price">
      {["A", "B", "C"].map((name, row) => <li key={name} data-on={row === 1} style={{ "--zd-w": ["78%", "54%", "66%"][row] } as CSSProperties}>
        <b>{name}</b><span>Pharmacy {name}<small>Licensed in TX</small></span><i /><em>{row === 1 ? <><Check size={12} />Selected</> : "Select"}</em>
      </li>)}
    </ul>
    <p className="zd-mini-foot">Bars stand in for prices. Illustrative only.</p>
  </Mini>;
  if (index === 2) return <Mini title="New order · SL-1048" meta="503A">
    <dl className="zd-form">
      <div><dt>Prescriber</dt><dd><Stethoscope size={13} />Dr. Example</dd></div>
      <div><dt>Patient</dt><dd><UserRound size={13} />Example Patient · TX</dd></div>
      <div><dt>Product</dt><dd><Pill size={13} />Testosterone Cypionate</dd></div>
    </dl>
    <svg className="zd-sign" viewBox="0 0 220 40" fill="none"><path d="M6 28c10-16 18-22 22-18s-8 20-2 20 14-20 20-18-4 16 2 16 10-11 16-11 2 9 8 9 12-7 20-7 10 5 18 5 16-3 26-5 20-2 30-4 24 0 34-1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <p className="zd-send"><span><PenLine size={13} />Signed by the prescriber</span><b>Send<ArrowRight size={13} /></b></p>
    <p className="zd-toast"><Check size={13} />Sent to Rush Pharmacy · no fax</p>
  </Mini>;
  if (index === 3) return <Mini title="Checkout" meta="SL-1048">
    <div className="zd-pay">
      <span><Building2 size={15} /><strong>Clinic pays</strong><small>You bill the patient</small></span>
      <span data-on="true"><Link2 size={15} /><strong>Patient pays</strong><small>Secure payment link</small><Check size={13} /></span>
    </div>
    <div className="zd-paylink"><LockKeyhole size={15} /><span><strong>Secure payment link</strong><small>Ready to send to Example Patient</small></span><em>Send</em></div>
    <p className="zd-mini-foot">Receipts are kept with the order.</p>
  </Mini>;
  if (index === 4) return <Mini title="SL-1048 · Example Patient" meta="Live tracking">
    <ol className="zd-track">{steps.map((step, row) => <li key={step.label} data-state={row < 3 ? "done" : row === 3 ? "now" : "next"}>
      <i>{row < 3 && <Check size={10} strokeWidth={2.6} />}</i><strong>{step.label}</strong><small>{step.note}</small>
    </li>)}</ol>
  </Mini>;
  return <Mini title="Records" meta="Example Patient">
    <ul className="zd-tree zd-files">
      <li data-depth="0"><ChevronDown size={12} /><FolderOpen size={13} />Example Patient</li>
      <li data-depth="1"><ChevronDown size={12} /><FolderOpen size={13} />SL-1048 · Testosterone</li>
      {["Directions", "Reason to compound", "Clinical notes", "Prescription record", "Receipt", "Order history"].map(file => <li key={file} data-depth="2"><FileText size={13} />{file}<Check size={12} /></li>)}
      <li data-depth="0"><ChevronRight size={12} /><FolderLock size={13} />503B · Office records<em>kept apart</em></li>
    </ul>
  </Mini>;
}

function Capabilities() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = capabilities.length - 1;
    const next = event.key === "ArrowDown" ? (index === last ? 0 : index + 1) : event.key === "ArrowUp" ? (index === 0 ? last : index - 1) : event.key === "Home" ? 0 : event.key === "End" ? last : -1;
    if (next < 0) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  };
  return <div className="zd-caps">
    <ol className="zd-cap-list" aria-label="What you can do">
      {capabilities.map((item, index) => <li key={item.title} className="zd-cap" data-on={index === active}>
        <h3><button ref={element => { buttons.current[index] = element; }} type="button" aria-pressed={index === active} aria-controls="zd-stage" onClick={() => setActive(index)} onKeyDown={event => move(event, index)}>
          <span className="zd-cap-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="zd-cap-title">{item.title}</span>
          <Plus size={14} aria-hidden="true" />
        </button></h3>
        <p>{item.line}</p>
        {index === active && <a className="zd-link" href={item.href}>{item.link}<ChevronRight size={14} aria-hidden="true" /></a>}
      </li>)}
    </ol>
    <div id="zd-stage" className="zd-stage">
      <p className="zd-stage-label"><span>Fig. 2.{active + 1}</span><b>{capabilities[active].title}</b><em>Illustrative</em></p>
      <div className="zd-stage-art" role="img" aria-label={capabilities[active].figure}>
        <Crops />
        <div className="zd-stage-swap" key={active} aria-hidden="true"><CapabilityArt index={active} /></div>
      </div>
    </div>
  </div>;
}

/* ---------- Built with care: who owns each line ---------- */

function Ownership() {
  const [focus, setFocus] = useState<Owner | "all">("all");
  return <div className="zd-own" data-focus={focus}>
    <div className="zd-own-main">
      <div className="zd-own-filter" role="group" aria-label="Highlight the lines one party owns">
        <button type="button" aria-pressed={focus === "all"} onClick={() => setFocus("all")}>All owners</button>
        {parties.map(party => <button key={party.id} type="button" data-owner={party.id} aria-pressed={focus === party.id} onClick={() => setFocus(party.id)}><i aria-hidden="true" />{party.name}</button>)}
      </div>
      <div className="zd-own-win">
        <p className="zd-own-bar"><Lights /><strong>SL-1048 · who owns each line</strong><em>Illustrative order</em></p>
        <ol className="zd-own-lines">
          {duties.map((duty, index) => <li key={duty.key} data-owner={duty.owner} data-dim={focus !== "all" && focus !== duty.owner}>
            <span className="zd-ln" aria-hidden="true">{index + 1}</span>
            <span className="zd-gut" aria-hidden="true" />
            <code>{duty.key}</code>
            <span className="zd-own-text">{duty.text}</span>
            <em><span className="zd-sr">Owner: </span>{ownerName[duty.owner]}</em>
          </li>)}
        </ol>
        <p className="zd-own-status"><span>12 lines</span><span>3 owners</span><span>1 owner per line</span></p>
      </div>
    </div>
    <ul className="zd-parties">
      {parties.map(party => <li key={party.id} data-owner={party.id} data-dim={focus !== "all" && focus !== party.id}>
        <span className="zd-party-icon">{party.id === "practice" ? <Stethoscope size={17} aria-hidden="true" /> : party.id === "pharmacy" ? <ShieldCheck size={17} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" />}</span>
        <h3>{party.name}</h3>
        <p>{party.text}</p>
        <small>{duties.filter(duty => duty.owner === party.id).length} lines owned</small>
      </li>)}
    </ul>
  </div>;
}

/* ---------- Page ---------- */

export function ZedLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <header className="zd-header">
      <div className="zd-frame zd-header-row">
        <Brand />
        <nav className="zd-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="zd-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="zd-btn zd-btn-ghost zd-header-login" href="?view=login">Log in</a>
          <a className="zd-btn zd-btn-primary zd-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="zd-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="zd-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="zd-mobile-nav" className="zd-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        <div className="zd-frame">
          {navigation.map(item => <a key={item.href} href={item.href}>{item.label}<ChevronRight size={15} aria-hidden="true" /></a>)}
          <a href="?view=login">Log in<ChevronRight size={15} aria-hidden="true" /></a>
          <div className="zd-mobile-actions"><Button href="?view=request-demo" tone="primary">Book a demo</Button><Button href="?view=register">Get started</Button></div>
        </div>
      </nav>}
    </header>

    <section id="hero" className="zd-band zd-hero" aria-labelledby="zd-hero-title">
      <div className="zd-frame" data-rail="dashed">
        <div className="zd-hero-copy">
          <p className="zd-label"><span>01</span>For clinics, med spas and telehealth practices</p>
          <h1 id="zd-hero-title">One workspace for every compounding order</h1>
          <p className="zd-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering, with e-prescribing and live tracking, from one login.</p>
          <div className="zd-actions"><Button href="?view=request-demo" tone="primary">Book a demo</Button><Button href="?view=register">Get started</Button></div>
        </div>
        <HeroShot reduced={reduced} />
        <div className="zd-products">
          <article>
            <span className="zd-product-tile"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /></span>
            <div><p className="zd-product-name"><strong>ScriptLinkRx</strong><i aria-hidden="true" /><em>for practices</em></p><p>The ordering workspace for clinics, med spas and telehealth practices.</p></div>
            <Button href="?view=register">Get started</Button>
          </article>
          <article>
            <span className="zd-product-tile zd-product-tile-blue"><Pill size={19} aria-hidden="true" /></span>
            <div><p className="zd-product-name"><strong>Catalog</strong><i aria-hidden="true" /><em>5,000+ SKUs</em></p><p>Products from 17 partner pharmacies, filtered to your patient’s state.</p></div>
            <Button href="?view=sales-catalog">View catalog</Button>
          </article>
        </div>
      </div>
    </section>

    <Band labelledBy="zd-network-title" className="zd-network">
      <h2 id="zd-network-title" className="zd-network-title">Every order is filled by an independently licensed pharmacy</h2>
      <ul className="zd-logos">{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
      <p className="zd-fine">Selected partners from a network of 17. Logos and trademarks belong to their respective owners.</p>
    </Band>

    <Slash />

    <Band id="product" labelledBy="zd-product-title" className="zd-product">
      <div className="zd-split-head">
        <Heading id="zd-product-title" n="02" label="Product" title="An ordering desk built around your patient">Six things you do in ScriptLinkRx, each with one result you can check. Pick one to see it.</Heading>
        <div className="zd-actions"><Button href="?view=request-demo" tone="primary">Book a demo</Button><Button href="?view=sales-catalog">View catalog</Button></div>
      </div>
      <Capabilities />
    </Band>

    <Band id="features" labelledBy="zd-features-title" dashed>
      <Heading id="zd-features-title" n="03" label="Features" title="Everything an order needs, in one account">Patient prescriptions and office-use stock, from the first search to the patient’s door.</Heading>
      <ul className="zd-grid">{features.map(([Icon, title, text]) => <li key={title}><span className="zd-grid-icon"><Icon size={16} strokeWidth={1.7} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>)}</ul>
    </Band>

    <Slash />

    <Band id="sourcing" labelledBy="zd-sourcing-title">
      <div className="zd-sourcing">
        <div>
          <Heading id="zd-sourcing-title" n="04" label="503A & 503B" title={<>503A for your patients. <em>503B for your practice.</em></>}>One account runs both, in separate carts, checkouts and records.</Heading>
          <p className="zd-sourcing-note"><ShieldCheck size={15} aria-hidden="true" />Controlled substances are available to prescribers with a DEA registration.</p>
          <div className="zd-links">
            <a className="zd-link" href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide<ArrowUpRight size={14} aria-hidden="true" /></a>
            <a className="zd-link" href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide<ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <table className="zd-spec">
          <caption className="zd-sr">503A and 503B ordering compared</caption>
          <thead><tr><td /><th scope="col"><span>503A</span><small>Patient-specific</small></th><th scope="col"><span>503B</span><small>Office-use</small></th></tr></thead>
          <tbody>{sourcing.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table>
      </div>
    </Band>

    <Band id="coverage" labelledBy="zd-coverage-title" dashed>
      <Heading id="zd-coverage-title" n="05" label="Coverage" title="Your patient’s state decides what you see">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Heading>
      <div className="zd-coverage"><Crops /><LandingCoverage /></div>
      <p className="zd-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      <dl className="zd-facts">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
    </Band>

    <Band id="trust" labelledBy="zd-trust-title">
      <div className="zd-trust">
        <div>
          <Heading id="zd-trust-title" n="06" label="Compliance" title="Licensed pharmacies, built in">ScriptLinkRx is not a pharmacy and does not prescribe. The checks that matter sit with the parties licensed to make them.</Heading>
          <figure className="zd-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><figcaption>ScriptLinkRx is LegitScript certified.</figcaption></figure>
        </div>
        <dl className="zd-ledger">{trust.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
      </div>
    </Band>

    <Slash />

    <Band id="start" labelledBy="zd-start-title" dashed>
      <Heading id="zd-start-title" n="07" label="Getting started" title="Three steps to your first order" center>Nothing to install. Ordering opens once your account is activated.</Heading>
      <ol className="zd-steps">
        <li><p className="zd-step-tag">Step 01</p><h3>Book a walkthrough</h3><p>See the catalog, the order form and tracking with your own questions answered.</p><Button href="?view=request-demo" tone="primary">Book a demo</Button></li>
        <li><p className="zd-step-tag">Step 02</p><h3>Register your practice</h3><p>Register online and complete onboarding with your business and prescriber details.</p><Button href="?view=register">Get started</Button></li>
        <li><p className="zd-step-tag">Step 03</p><h3>Place your first order</h3><p>Patient prescriptions and office-use orders, from the same login, once the account is active.</p><Button href="?view=sales-catalog">View catalog</Button></li>
      </ol>
    </Band>

    <Band id="faq" labelledBy="zd-faq-title">
      <div className="zd-faq">
        <div>
          <Heading id="zd-faq-title" n="08" label="FAQ" title="Fair questions, plainly answered">More in the <a className="zd-link" href={`${SITE}/blog`}>guides for clinics</a>, or write to <a className="zd-link" href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</Heading>
        </div>
        <div className="zd-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button id={`zd-faq-q-${index}`} type="button" aria-expanded={open === index} aria-controls={`zd-faq-a-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{item.q}</span><Plus size={16} aria-hidden="true" /></button></h3>
            <div id={`zd-faq-a-${index}`} role="region" aria-labelledby={`zd-faq-q-${index}`} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </Band>

    <Slash />

    <Band id="roles" labelledBy="zd-roles-title" className="zd-roles">
      <Heading id="zd-roles-title" n="09" label="Who does what" title={<>Built with care, <em>one owner per line</em></>}>ScriptLinkRx is not a pharmacy and not a prescriber. Your practice makes the clinical decision, the pharmacy compounds and dispenses, and ScriptLinkRx keeps the order moving between you. Each party keeps its own job and its own responsibility.</Heading>
      <Ownership />
    </Band>

    <section id="cta" className="zd-band zd-closing" aria-labelledby="zd-closing-title">
      <div className="zd-frame" data-rail="dashed">
        <i className="zd-node zd-node-l" aria-hidden="true" /><i className="zd-node zd-node-r" aria-hidden="true" />
        <div className="zd-closing-card">
          <Crops />
          <span className="zd-product-tile"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /></span>
          <h2 id="zd-closing-title">Start with one account</h2>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
          <div className="zd-actions"><Button href="?view=request-demo" tone="primary">Book a demo</Button><Button href="?view=register">Get started</Button></div>
          <p className="zd-fine">Partner pharmacies in all 50 states and DC · LegitScript certified</p>
        </div>
      </div>
    </section>

    <footer className="zd-footer">
      <div className="zd-frame">
        <div className="zd-footer-top">
          <div className="zd-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a className="zd-link" href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="zd-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="zd-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <p className="zd-footer-mark" aria-hidden="true">ScriptLinkRx</p>
        <div className="zd-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
