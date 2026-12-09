import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Bell, Building2, Check, ChevronDown, CreditCard, FileCheck2, FileText, FolderLock, Link2, MapPin, Menu, PackageCheck, Pause, PenLine, Play, Receipt, RefreshCw, Search, Send, ShieldCheck, Stethoscope, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/newsreader/opsz.css";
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
import "./LandingSuno.css";

// Laid out after suno.com as read on 8 December 2026: a near-black page (#101012) under a warm aura
// of orange, magenta and violet that fades to black, a large medium-weight sans headline with a
// typing caret over a rounded glass prompt box, a grayscale logo cloud, light serif section
// headings, big rounded media tiles, pill buttons and a two-column FAQ. Its feature tiles are paired
// with short clips; here every feature is a looping product "clip" drawn in HTML and SVG, with a
// play/pause control, a chapter scrubber and burned-in captions. Copy and figures follow the live
// scriptlinkrx.com as used by the other versions. Patients, prescribers and orders are fictional.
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
  { label: "Platform", links: [{ label: "Catalog by state", href: "#clip-catalog" }, { label: "Payments", href: "#clip-pay" }, { label: "Tracking", href: "#clip-track" }, { label: "Records", href: "#clip-records" }, { label: "View catalog", href: "?view=sales-catalog" }] },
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

// True while the element is on screen and the tab is visible; clips and the hero only run then.
function useOnScreen<T extends Element>(threshold = 0.35) {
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

/* ---------- Small parts ---------- */

function Logo({ size = 26 }: { size?: number }) {
  return <svg className="sno-logo" width={size} height={size * 0.8} viewBox="0 0 30 24" aria-hidden="true"><path d="M8.152 24V19.416L25.267 12.708V10.618L7.612 17.596L0.169 18.202V7.584L5.483 7.281L22.528 0V4.854L4.873 11.528V13.348L24.657 6.371H29.831V16.989H25.57L8.152 24Z" fill="currentColor" /></svg>;
}

function Brand() {
  return <a className="sno-brand" href="#hero" aria-label="ScriptLinkRx home"><Logo /><span>ScriptLinkRx</span></a>;
}

function Head({ id, title, children }: { id: string; title: ReactNode; children?: ReactNode }) {
  return <div className="sno-head"><h2 id={id}>{title}</h2>{children}</div>;
}

/* ---------- Hero: a catalog search that types itself (illustrative) ---------- */

const searches = [
  { query: "Testosterone Cypionate", state: "TX", pick: 0 },
  { query: "NAD+ Injection", state: "FL", pick: 1 },
  { query: "Sermorelin", state: "AZ", pick: 2 },
  { query: "Testosterone Cream", state: "NY", pick: 3 },
];
const results = [
  { name: "Testosterone Cypionate", form: "Injectable", tone: "ember", jar: false },
  { name: "NAD+ Injection", form: "Injectable", tone: "rose", jar: false },
  { name: "Sermorelin", form: "Injectable", tone: "violet", jar: false },
  { name: "Testosterone Cream", form: "Topical", tone: "amber", jar: true },
];

function CoverArt({ jar }: { jar: boolean }) {
  return <svg viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="62" r="46" className="sno-art-halo" />
    {jar ? <>
      <rect x="28" y="36" width="64" height="16" rx="6" className="sno-art-cap" />
      <rect x="24" y="50" width="72" height="48" rx="16" className="sno-art-glass" />
      <rect x="34" y="64" width="52" height="16" rx="5" className="sno-art-label" />
      <rect x="30" y="56" width="5" height="34" rx="2.5" className="sno-art-shine" />
    </> : <>
      <rect x="45" y="16" width="30" height="14" rx="4" className="sno-art-cap" />
      <rect x="49" y="29" width="22" height="9" className="sno-art-neck" />
      <rect x="40" y="36" width="40" height="68" rx="11" className="sno-art-glass" />
      <rect x="44" y="66" width="32" height="34" rx="8" className="sno-art-fill" />
      <rect x="44" y="46" width="32" height="12" rx="3" className="sno-art-label" />
      <rect x="46" y="62" width="5" height="34" rx="2.5" className="sno-art-shine" />
    </>}
  </svg>;
}

function HeroSearch({ still }: { still: boolean }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(still ? searches[0].query.length : 0);
  const [deleting, setDeleting] = useState(false);
  const current = searches[index];

  useEffect(() => {
    const length = current.query.length;
    if (still) { setCount(length); setDeleting(false); return; }
    let delay = count === 0 ? 380 : 70;
    let step = () => setCount(value => value + 1);
    if (!deleting && count >= length) { delay = 2600; step = () => setDeleting(true); }
    else if (deleting && count > 0) { delay = 26; step = () => setCount(value => value - 1); }
    else if (deleting) { delay = 260; step = () => { setDeleting(false); setIndex(value => (value + 1) % searches.length); }; }
    const timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [count, deleting, current, still]);

  const ready = !deleting && count >= current.query.length;
  return <div className="sno-search">
    <a className="sno-search-box" href="?view=sales-catalog" aria-label="Browse the catalog of 5,000+ products">
      <span className="sno-search-query" aria-hidden="true">
        <Search size={20} />
        <span className="sno-search-text">{count ? current.query.slice(0, count) : <em>Search 5,000+ products</em>}</span>
        <i className="sno-caret sno-caret-small" />
      </span>
      <span className="sno-search-row" aria-hidden="true">
        <span className="sno-chip"><UserRound size={14} />503A · patient</span>
        <span className="sno-chip sno-chip-hot"><MapPin size={14} />Ships to {current.state}</span>
        <span className="sno-search-go">Browse catalog<ArrowRight size={16} /></span>
      </span>
    </a>
    <ul className="sno-results" data-ready={ready} aria-hidden="true">
      {results.map((item, i) => <li key={item.name} data-match={ready && i === current.pick}>
        <span className="sno-cover" data-tone={item.tone}><CoverArt jar={item.jar} />{ready && i === current.pick && <em><Check size={12} />Ships to {current.state}</em>}</span>
        <strong>{item.name}</strong>
        <small><MapPin size={12} />{item.form} · pharmacy licensed in {current.state}</small>
      </li>)}
    </ul>
  </div>;
}

/* ---------- Clip scenes (all illustrative) ---------- */

const catalogRows = [
  { letter: "A", product: "Testosterone Cypionate", ok: true },
  { letter: "B", product: "NAD+ Injection", ok: true },
  { letter: "C", product: "Sermorelin", ok: false },
  { letter: "D", product: "Glutathione", ok: true },
];

function SceneCatalog({ beat }: { beat: number }) {
  return <div className="sno-ui">
    <p className="sno-ui-search"><Search size={14} />Search 5,000+ products</p>
    <p className="sno-ui-chips">
      <span data-on="true" data-now={beat === 0}><UserRound size={13} />Example Patient</span>
      <span data-on={beat >= 1} className="sno-ui-hot"><MapPin size={13} />Ships to TX</span>
    </p>
    <ul className="sno-ui-rows">
      {catalogRows.map(row => <li key={row.letter} data-off={beat >= 2 && !row.ok} data-ok={beat >= 3 && row.ok}>
        <b>{row.letter}</b>
        <span><strong>{row.product}</strong><small>Pharmacy {row.letter}{beat >= 2 ? (row.ok ? " · licensed in TX" : " · not licensed in TX") : ""}</small></span>
        <em>{beat >= 3 && row.ok ? <><Check size={11} />Can ship</> : beat >= 2 && !row.ok ? "Hidden" : "Injectable"}</em>
      </li>)}
    </ul>
  </div>;
}

function SceneSend({ beat }: { beat: number }) {
  const fields = [["Prescriber", "Example Prescriber"], ["Patient", "Example Patient · TX"], ["Product", "Testosterone Cypionate"]];
  return <>
    <div className="sno-ui sno-send" data-sent={beat >= 3}>
      <p className="sno-ui-head"><FileText size={14} />New order<span>503A · patient-specific</span></p>
      <dl className="sno-ui-form">{fields.map(([term, value], index) => <div key={term} style={{ "--sno-i": index } as CSSProperties}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
      <div className="sno-sign" data-on={beat >= 1}>
        <svg viewBox="0 0 200 40" fill="none"><path pathLength={1} d="M6 28c10-16 18-22 22-18s-8 20-2 20 14-20 20-18-4 16 2 16 10-11 16-11 2 9 8 9 12-7 20-7 10 5 18 5 16-4 26-6 20-2 30-4" /></svg>
        <small><PenLine size={12} />Prescriber signature</small>
      </div>
      <span className="sno-ui-button" data-on={beat >= 2}><Send size={13} />Send order</span>
    </div>
    <p className="sno-toast" data-on={beat >= 3}><Check size={15} /><span><strong>Sent to Pharmacy B</strong><small>No paperwork, no fax</small></span></p>
  </>;
}

function ScenePay({ beat }: { beat: number }) {
  const patient = beat >= 2;
  return <>
    <div className="sno-ui">
      <p className="sno-ui-head"><CreditCard size={14} />Checkout<span>Example Patient</span></p>
      <p className="sno-pay-price"><span>Pharmacy price</span><b>Shown before you order</b></p>
      <p className="sno-seg" data-pick={patient ? "patient" : beat >= 1 ? "clinic" : "none"}>
        <i />
        <span data-on={beat === 1}><Building2 size={13} />Clinic pays</span>
        <span data-on={patient}><Link2 size={13} />Patient link</span>
      </p>
      <p className="sno-pay-note">{patient ? "A secure payment link goes to the patient." : beat >= 1 ? "The clinic pays, then bills the patient itself." : "Choose who pays at checkout."}</p>
      <p className="sno-pay-receipt" data-on={beat >= 3}><Receipt size={13} />Receipt kept with the order</p>
    </div>
    <div className="sno-phone" data-on={patient}>
      <p><Link2 size={12} />Secure payment link</p>
      <i /><i /><i />
      <b>{beat >= 3 ? <><Check size={12} />Paid</> : "Pay"}</b>
    </div>
  </>;
}

const trackSteps = [["Submitted", "From the portal"], ["Pharmacy review", "Prescription reviewed"], ["Compounding", "Made to the prescription"], ["Shipped", "Live tracking"], ["Delivered", "Confirmation sent"]];

function SceneTrack({ beat }: { beat: number }) {
  return <div className="sno-ui">
    <p className="sno-ui-head"><Truck size={14} />Order · Example Patient<span className="sno-live">Live</span></p>
    <div className="sno-route" style={{ "--sno-p": beat / (trackSteps.length - 1) } as CSSProperties}><i /><i /><span><Truck size={13} /></span></div>
    <ol className="sno-ui-steps">
      {trackSteps.map(([title, text], index) => <li key={title} data-state={index < beat ? "done" : index === beat ? "now" : "next"}><i>{index < beat && <Check size={10} strokeWidth={3} />}</i><strong>{title}</strong><small>{text}</small></li>)}
    </ol>
  </div>;
}

function SceneRefill({ beat }: { beat: number }) {
  return <>
    <div className="sno-ui">
      <p className="sno-ui-head"><UserRound size={14} />Example Patient<span>Patient record</span></p>
      <p className="sno-order"><b>A</b><span><strong>Testosterone Cypionate</strong><small>Pharmacy A · first order</small></span><em data-tone="done">Delivered</em></p>
      <span className="sno-ui-button" data-on={beat >= 2}><RefreshCw size={13} />Refill from this record</span>
      <p className="sno-order sno-order-new" data-on={beat >= 2}><b>A</b><span><strong>Refill · Testosterone Cypionate</strong><small>Same record, new order</small></span><em data-tone={beat >= 3 ? "done" : "wait"}>{beat >= 3 ? "Delivered" : "In review"}</em></p>
    </div>
    <div className="sno-bubbles">
      <p data-on={beat >= 1}><Bell size={13} /><span>Refill reminder sent<small>Automatically</small></span></p>
      <p data-on={beat >= 3}><PackageCheck size={13} /><span>Delivery confirmed<small>Automatically</small></span></p>
    </div>
  </>;
}

const recordDocs = ["Directions", "Reason to compound", "Clinical notes", "Prescription records", "Receipts", "Order history"];

function SceneRecords({ beat }: { beat: number }) {
  return <div className="sno-ui">
    <p className="sno-ui-head"><FolderLock size={14} />Records · Example Patient<span>{beat >= 2 ? "Per patient and business" : "Per patient"}</span></p>
    <ul className="sno-docs">{recordDocs.map((doc, index) => <li key={doc} data-on={beat >= 1} style={{ "--sno-i": index } as CSSProperties}><FileCheck2 size={13} /><span>{doc}</span><Check size={12} /></li>)}</ul>
    <p className="sno-split" data-on={beat >= 2}><span><UserRound size={12} />503A records</span><em>kept apart</em><span><Building2 size={12} />503B records</span></p>
    <p className="sno-stamp" data-on={beat >= 3}><ShieldCheck size={14} />Retained for audits</p>
  </div>;
}

/* ---------- Clip player ---------- */

type ClipDef = { id: string; tone: string; title: string; text: string; steps: string[]; Scene: (props: { beat: number }) => ReactNode; wide?: boolean; flip?: boolean; points?: string[]; link?: { label: string; href: string } };
type Command = { paused: boolean; n: number };

const STEP_MS = 2800;
const clock = (ms: number) => `0:${String(Math.round(ms / 1000)).padStart(2, "0")}`;

const clips: ClipDef[] = [
  { id: "clip-catalog", tone: "ember", wide: true, Scene: SceneCatalog, title: "A catalog that already knows the state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state. One search, every partner pharmacy.", points: ["5,000+ products in one catalog", "17 partner pharmacies behind one login", "Filtered by the states each pharmacy is licensed in"], link: { label: "View the catalog", href: "?view=sales-catalog" }, steps: ["Pick the patient.", "The catalog reads their state: Texas.", "Pharmacies not licensed in Texas drop out.", "What’s left can ship to this patient."] },
  { id: "clip-send", tone: "rose", Scene: SceneSend, title: "Sign and send in under a minute", text: "Build the order in the portal with prescriber, patient and product, then send it to the pharmacy. No paperwork, no faxes.", steps: ["Prescriber, patient, product.", "The prescriber signs.", "Send the order.", "Sent in under a minute. No fax."] },
  { id: "clip-pay", tone: "amber", Scene: ScenePay, title: "Clinic pays, or the patient does", text: "Each pharmacy’s price is on the product before you order. Pay as the clinic and bill the patient yourself, or send a secure payment link.", steps: ["The price is in view before checkout.", "Clinic pays, then bills the patient.", "Or the patient pays through a secure link.", "The receipt stays with the order."] },
  { id: "clip-track", tone: "violet", Scene: SceneTrack, title: "Every status in one list", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard.", steps: ["Submitted from the portal.", "The pharmacy reviews the prescription.", "Compounded to the prescription.", "Shipped, with live tracking.", "Delivered. Confirmation goes out automatically."] },
  { id: "clip-refill", tone: "sunset", Scene: SceneRefill, title: "Refills from the same record", text: "Refills are managed from the patient’s record, and refill reminders and delivery confirmations go out automatically.", steps: ["The first order lives on the patient’s record.", "A refill reminder goes out automatically.", "Start the refill from the same record.", "Delivered, and confirmed automatically."] },
  { id: "clip-records", tone: "magenta", wide: true, flip: true, Scene: SceneRecords, title: "The paper trail keeps itself", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained per patient and per business, for audits and board inquiries.", points: ["503A and 503B records kept apart", "Kept next to the order they belong to", "Refills start from the same record"], steps: ["Each order opens its own record.", "Directions, notes, prescriptions and receipts are filed.", "Kept per patient and per business, 503A and 503B apart.", "Retained for audits and board inquiries."] },
];

function ClipPlayer({ clip, index, command, reduced }: { clip: ClipDef; index: number; command: Command; reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLElement>(0.35);
  const last = clip.steps.length - 1;
  const [beat, setBeat] = useState(reduced ? last : 0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (command.n) setPaused(command.paused); }, [command]);
  useEffect(() => { if (reduced) setBeat(last); }, [reduced, last]);
  const playing = onScreen && !paused && !reduced;
  const total = clip.steps.length * STEP_MS;
  const Scene = clip.Scene;
  return <figure ref={ref} className="sno-clip" data-tone={clip.tone} data-playing={playing} aria-label={`Illustrative clip: ${clip.title}`}>
    <div className="sno-clip-top" aria-hidden="true"><span>Clip {String(index + 1).padStart(2, "0")}</span><span>{clock(total)}</span></div>
    <div className="sno-clip-scene" data-beat={beat} aria-hidden="true"><Scene beat={beat} /></div>
    <p className="sno-clip-caption"><span key={beat}>{clip.steps[beat]}</span></p>
    <div className="sno-clip-bar">
      {!reduced && <button type="button" className="sno-clip-toggle" aria-label={`${paused ? "Play" : "Pause"} clip: ${clip.title}`} onClick={() => setPaused(value => !value)}>{paused ? <Play size={14} fill="currentColor" aria-hidden="true" /> : <Pause size={14} fill="currentColor" aria-hidden="true" />}</button>}
      <ol className="sno-clip-steps" aria-label="Steps in this clip">
        {clip.steps.map((step, i) => <li key={step}>
          <button type="button" aria-label={`Step ${i + 1} of ${clip.steps.length}: ${step}`} aria-current={i === beat ? "step" : undefined} data-state={i < beat ? "done" : i === beat ? "now" : "next"} onClick={() => setBeat(i)}>
            <span>{i === beat ? <i key={beat} style={{ animationDuration: `${STEP_MS}ms` }} onAnimationEnd={() => setBeat(value => value >= last ? 0 : value + 1)} /> : <i />}</span>
          </button>
        </li>)}
      </ol>
      <span className="sno-clip-time" aria-hidden="true">{clock(beat * STEP_MS)} / {clock(total)}</span>
    </div>
  </figure>;
}

/* ---------- Page ---------- */

export function SunoLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroRef, heroOnScreen] = useOnScreen<HTMLElement>(0.1);
  const [command, setCommand] = useState<Command>({ paused: false, n: 0 });
  const [open, setOpen] = useState<number | null>(0);
  const heroStill = reduced || heroPaused || !heroOnScreen;

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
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
    <header className="sno-header" data-solid={solid || menuOpen}>
      <div className="sno-container sno-header-row">
        <Brand />
        <nav className="sno-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="sno-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="sno-header-login" href="?view=login">Log in</a>
          <a className="sno-pill sno-pill-light sno-pill-small sno-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="sno-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="sno-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="sno-mobile-nav" className="sno-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <div><a className="sno-pill sno-pill-light" href="?view=request-demo">Book a demo</a><a className="sno-pill sno-pill-glass" href="?view=register">Get started</a></div>
      </nav>}
    </header>

    <section id="hero" ref={heroRef} className="sno-hero" data-still={heroStill} aria-labelledby="sno-hero-title">
      <div className="sno-aura" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="sno-container sno-hero-inner">
        <a className="sno-flag" href="#coverage"><span>Network</span>17 partner pharmacies in all 50 states and DC<ArrowRight size={14} aria-hidden="true" /></a>
        <h1 id="sno-hero-title">Every compounding order, from one login<i className="sno-caret" aria-hidden="true" /></h1>
        <p className="sno-lede">Start with the patient and their state, or go straight to the catalog. Orders go out in under a minute, with no fax.</p>
        <div className="sno-actions">
          <a className="sno-pill sno-pill-light" href="?view=request-demo">Book a demo</a>
          <a className="sno-pill sno-pill-glass" href="?view=register">Get started<ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <HeroSearch still={heroStill} />
        <div className="sno-hero-foot">
          <p>Illustrative preview. Products are examples; availability varies by pharmacy, state and prescribing requirements.</p>
          {!reduced && <button type="button" className="sno-round" aria-label={heroPaused ? "Play animations" : "Pause animations"} onClick={() => setHeroPaused(value => !value)}>{heroPaused ? <Play size={14} fill="currentColor" aria-hidden="true" /> : <Pause size={14} fill="currentColor" aria-hidden="true" />}</button>}
        </div>
      </div>
    </section>

    <section className="sno-network" aria-label="Partner pharmacies">
      <p className="sno-container">Every order is filled by an independently licensed pharmacy or outsourcing facility</p>
      <div className="sno-marquee" data-still={reduced || heroPaused} tabIndex={0} role="group" aria-label="Partner pharmacy logos">
        <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length || undefined}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
      </div>
    </section>

    <section id="product" className="sno-section" aria-labelledby="sno-clips-title">
      <div className="sno-container">
        <Head id="sno-clips-title" title="Watch an order come together">
          <p>Six short clips, from the first search to the paper trail. Each one plays while it’s on screen. Pause any of them, or jump straight to a step.</p>
          {!reduced && <button type="button" className="sno-pill sno-pill-glass sno-pill-small" onClick={() => setCommand(current => ({ paused: !current.paused, n: current.n + 1 }))}>{command.paused ? <Play size={14} fill="currentColor" aria-hidden="true" /> : <Pause size={14} fill="currentColor" aria-hidden="true" />}{command.paused ? "Play all clips" : "Pause all clips"}</button>}
        </Head>
        <div className="sno-clips">
          {clips.map((clip, index) => <article key={clip.id} id={clip.id} className={`sno-feature${clip.wide ? " sno-feature-wide" : ""}${clip.flip ? " sno-feature-flip" : ""}`} aria-labelledby={`${clip.id}-title`}>
            <ClipPlayer clip={clip} index={index} command={command} reduced={reduced} />
            <div className="sno-feature-copy">
              <p className="sno-feature-num">{String(index + 1).padStart(2, "0")}</p>
              <h3 id={`${clip.id}-title`}>{clip.title}</h3>
              <p>{clip.text}</p>
              {clip.points && <ul>{clip.points.map(point => <li key={point}><Check size={16} aria-hidden="true" />{point}</li>)}</ul>}
              {clip.link && <a className="sno-pill sno-pill-glass sno-pill-small" href={clip.link.href}>{clip.link.label}<ArrowRight size={15} aria-hidden="true" /></a>}
            </div>
          </article>)}
        </div>
        <p className="sno-note sno-center">Illustrative clips. Patients, prescribers, pharmacies and orders shown are fictional.</p>
      </div>
    </section>

    <section id="roles" className="sno-section" aria-labelledby="sno-roles-title">
      <div className="sno-container">
        <Head id="sno-roles-title" title={<>Not a pharmacy. Not a prescriber. The platform between them.</>}><p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p></Head>
        <div className="sno-roles">
          <article><span className="sno-role-icon"><Stethoscope size={20} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="sno-role-us"><span className="sno-role-icon"><Logo size={22} /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
          <article><span className="sno-role-icon"><ShieldCheck size={20} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="sourcing" className="sno-section" aria-labelledby="sno-sourcing-title">
      <div className="sno-container">
        <Head id="sno-sourcing-title" title="503A for your patients. 503B for your practice."><p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities.</p></Head>
        <p className="sno-plans-switch"><span><UserRound size={14} aria-hidden="true" />503A</span><b>One account · separate carts and checkouts</b><span><Building2 size={14} aria-hidden="true" />503B</span></p>
        <div className="sno-plans">
          {[
            { tag: "503A · Patient-specific", title: "Personalized prescriptions for individual patients", rows: [["For", "One named patient"], ["Filled by", "State-licensed pharmacy"], ["Ships to", "Clinic or patient"]], ticks: ["Compounded to one named patient’s prescription", "Shipped to the clinic or straight to the patient", "Catalog filtered to the patient’s state"], link: { label: "503A ordering guide", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` } },
            { tag: "503B · Office use", title: "Office-use products for your practice", rows: [["For", "In-office care"], ["Filled by", "FDA-registered facility"], ["Ships to", "Your practice"]], ticks: ["Compounded in batches for in-office administration", "Available after you enroll with that facility", "Kept in its own cart and its own records"], link: { label: "503B ordering guide", href: `${SITE}/solutions/503b-office-use-ordering` } },
          ].map(plan => <article key={plan.tag} className="sno-plan">
            <p className="sno-plan-tag">{plan.tag}</p>
            <h3>{plan.title}</h3>
            <dl>{plan.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
            <ul>{plan.ticks.map(tick => <li key={tick}><Check size={16} aria-hidden="true" />{tick}</li>)}</ul>
            <a className="sno-textlink" href={plan.link.href}>{plan.link.label}<ArrowUpRight size={16} aria-hidden="true" /></a>
          </article>)}
        </div>
        <p className="sno-note sno-center">Controlled substances are available to prescribers with a DEA registration. The prescriber sends that prescription from their own e-prescribing software.</p>
      </div>
    </section>

    <section id="coverage" className="sno-section" aria-labelledby="sno-coverage-title">
      <div className="sno-container">
        <Head id="sno-coverage-title" title="Your patient’s state decides what you see"><p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p></Head>
        <div className="sno-map"><LandingCoverage /></div>
        <p className="sno-note sno-center">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="sno-section" aria-labelledby="sno-trust-title">
      <div className="sno-container">
        <Head id="sno-trust-title" title="Licensed pharmacies, built in"><p>Every order is filled by an independently licensed pharmacy or outsourcing facility, with partners licensed across all 50 states and DC.</p></Head>
        <dl className="sno-stats">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
        <div className="sno-trust-row">
          <div className="sno-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p><strong>LegitScript certified</strong>ScriptLinkRx is LegitScript certified. Each partner pharmacy holds its own licenses and is responsible for its own compliance.</p></div>
          <ul className="sno-trust-list">
            <li><ShieldCheck size={18} aria-hidden="true" /><span><strong>Independently licensed</strong>Each partner is responsible for its own compliance and reviews every prescription.</span></li>
            <li><MapPin size={18} aria-hidden="true" /><span><strong>Filtered by state</strong>The catalog only shows products from pharmacies licensed to ship to the patient’s state.</span></li>
            <li><FolderLock size={18} aria-hidden="true" /><span><strong>Separate by design</strong>Patient prescriptions and office-use orders are kept in separate carts and records.</span></li>
          </ul>
        </div>
      </div>
    </section>

    <section id="start" className="sno-section" aria-labelledby="sno-start-title">
      <div className="sno-container">
        <Head id="sno-start-title" title="Three steps to your first order"><p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p></Head>
        <ol className="sno-steps">
          {[
            { tone: "ember", tag: "Demo", title: "See it with your own workflow", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", link: { label: "Book a demo", href: "?view=request-demo" } },
            { tone: "magenta", tag: "Register", title: "Add your business and prescriber details", text: "Register online and complete onboarding. Nothing to install.", link: { label: "Get started", href: "?view=register" } },
            { tone: "amber", tag: "Order", title: "Order once your account is activated", text: "Patient prescriptions and office-use orders, from the same login.", link: { label: "View the catalog", href: "?view=sales-catalog" } },
          ].map((step, index) => <li key={step.tag} data-tone={step.tone}>
            <span className="sno-step-num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <p className="sno-step-tag">Step {index + 1} · {step.tag}</p>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <a className="sno-pill sno-pill-light sno-pill-small" href={step.link.href}>{step.link.label}<ArrowRight size={15} aria-hidden="true" /></a>
          </li>)}
        </ol>
      </div>
    </section>

    <section id="faq" className="sno-section" aria-labelledby="sno-faq-title">
      <div className="sno-container sno-faq">
        <div className="sno-faq-side">
          <h2 id="sno-faq-title">Questions, answered</h2>
          <p>More in the guides for clinics, or ask us directly.</p>
          <div className="sno-actions sno-actions-left"><a className="sno-pill sno-pill-glass sno-pill-small" href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><a className="sno-textlink" href={`${SITE}/blog`}>Guides for clinics<ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </div>
        <div className="sno-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`sno-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={20} aria-hidden="true" /></button></h3>
            <div id={`sno-faq-${index}`} role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="sno-closing" data-still={reduced} aria-labelledby="sno-closing-title">
      <div className="sno-aura sno-aura-low" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="sno-container">
        <h2 id="sno-closing-title">Start ordering from one login</h2>
        <p>17 partner pharmacies, 5,000+ products and every state in one account. Request a demo, or register online and order once your account is activated.</p>
        <div className="sno-actions"><a className="sno-pill sno-pill-light" href="?view=request-demo">Book a demo</a><a className="sno-pill sno-pill-glass" href="?view=register">Get started<ArrowRight size={16} aria-hidden="true" /></a></div>
      </div>
    </section>

    <footer className="sno-footer">
      <div className="sno-container">
        <div className="sno-footer-top">
          <div className="sno-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="sno-footer-links"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="sno-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="sno-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><p><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></p></div>
        <p className="sno-wordmark" aria-hidden="true">ScriptLinkRx</p>
      </div>
    </footer>
  </>;
}
