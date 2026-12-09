import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, CreditCard, FileText, FolderLock, Info, Link2, MapPin, Menu, Pause, PenLine, Pill, Play, Plus, RefreshCw, RotateCcw, Search, ShieldCheck, Stethoscope, Tag, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingClay.css";

// Laid out after clay.com as read on 8 December 2026: an oat-white page with hairline frame rules,
// fruit-named colour families (matcha, ube, lemon, slushie, dragonfruit, tangerine), soft clay-like
// 3D shapes on green hills under a blue sky, a prompt box with preset chips ("What do you want to
// build?"), feature rows tagged with coloured pills and table-like product UI. Here the prompt box
// asks what the practice needs compounded and plays a pre-made, self-running clip of that order
// moving through the catalog. It is a demo: it does not search or read the request. Copy and facts
// follow RampLanding.tsx. Patients, orders and "Pharmacy A-E" in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";
const LETTERS = "ABCDE";

type Tone = "matcha" | "ube" | "lemon" | "slushie" | "dragonfruit" | "tangerine" | "blueberry";
type Kind = "ball" | "capsule" | "ring" | "cube" | "blob";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#product" },
  { label: "Specialties", href: "#specialties" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts: { value: string; label: string; tone: Tone; kind: Kind }[] = [
  { value: "17", label: "partner pharmacies behind one login", tone: "matcha", kind: "capsule" },
  { value: "5,000+", label: "product SKUs in one catalog", tone: "ube", kind: "ball" },
  { value: "1,250+", label: "clinics", tone: "lemon", kind: "cube" },
  { value: "50", label: "states and DC covered", tone: "slushie", kind: "ring" },
];

/* ---------- The prompt clips (pre-made, illustrative) ---------- */

type Clip = {
  id: string; chip: string; prompt: string; tone: Tone; cart: string; who: string; filter: string;
  fitLabel: string; okLabel: string; noLabel: string; rowNoun: string; product: string;
  ok: boolean[]; pick: number; pay: 0 | 1; shipTo: string; send: string; first: string; check: string; track: string[];
};

const track = (review: string) => ["Submitted", review, "Compounding", "Shipped", "Delivered"];

const clips: Clip[] = [
  { id: "rx", chip: "Patient prescription", prompt: "Testosterone Cypionate for a patient in Austin, Texas, shipped to their home", tone: "ube", cart: "503A · Patient cart", who: "Example Patient · Austin, TX", filter: "Ships to TX", fitLabel: "Licensed in TX", okLabel: "Licensed", noLabel: "Not in TX", rowNoun: "Pharmacy", product: "Testosterone Cypionate", ok: [true, true, false, true, false], pick: 1, pay: 0, shipTo: "Patient’s home", send: "Sign and send", first: "Patient picked · catalog set to Texas", check: "Checking which pharmacies are licensed in Texas", track: track("Pharmacy review") },
  { id: "office", chip: "Office-use stock", prompt: "NAD+ Injection for in-office use at our practice", tone: "slushie", cart: "503B · Office cart", who: "Example Clinic · office use", filter: "503B facilities", fitLabel: "Enrolled", okLabel: "Enrolled", noLabel: "Enroll first", rowNoun: "Facility", product: "NAD+ Injection", ok: [true, false, true, false, false], pick: 0, pay: 0, shipTo: "Your practice", send: "Place order", first: "Office cart opened · 503B facilities only", check: "Checking which facilities you’re enrolled with", track: track("Facility review") },
  { id: "refill", chip: "Refill, patient pays", prompt: "A Sermorelin refill for a patient in Florida, paid through a secure patient link", tone: "dragonfruit", cart: "503A · Refill", who: "Example Patient · refill", filter: "Ships to FL", fitLabel: "Licensed in FL", okLabel: "Licensed", noLabel: "Not in FL", rowNoun: "Pharmacy", product: "Sermorelin", ok: [false, true, true, false, true], pick: 2, pay: 1, shipTo: "Patient’s home", send: "Sign and send", first: "Refill opened from the same patient record", check: "Checking which pharmacies are licensed in Florida", track: track("Pharmacy review") },
  { id: "clinic", chip: "Ship to the clinic", prompt: "Glutathione for a patient in Arizona, shipped to our clinic", tone: "tangerine", cart: "503A · Patient cart", who: "Example Patient · Phoenix, AZ", filter: "Ships to AZ", fitLabel: "Licensed in AZ", okLabel: "Licensed", noLabel: "Not in AZ", rowNoun: "Pharmacy", product: "Glutathione", ok: [true, false, true, true, false], pick: 3, pay: 0, shipTo: "Your clinic", send: "Sign and send", first: "Patient picked · catalog set to Arizona", check: "Checking which pharmacies are licensed in Arizona", track: track("Pharmacy review") },
];
const avatarTones: Tone[] = ["matcha", "ube", "lemon", "slushie", "dragonfruit"];

type Phase = "typing" | "waiting" | "playing" | "done";
const LAST = 9, STEP_MS = 950, TYPE_MS = 24, HOLD_MS = 4200;

function caption(clip: Clip, step: number) {
  const plural = clip.rowNoun === "Facility" ? "facilities" : "pharmacies";
  return [`New order · ${clip.cart}`, clip.first, clip.check, `${clip.product} from matched ${plural} only`, "Each price in view before you order", `${clip.rowNoun} ${LETTERS[clip.pick]} picked · ${clip.id === "office" ? "office cart ready" : "prescriber signs"}`, clip.pay ? "Sent · secure payment link to the patient" : "Sent in under a minute · no fax", clip.track[1], "Compounding", "Shipped · live tracking on your dashboard"][step];
}

// Keyword match only: the box picks the closest of four pre-made clips. Nothing is searched or read.
function matchClip(value: string) {
  const text = value.toLowerCase();
  if (/503b|office|stock|nad/.test(text)) return 1;
  if (/refill|link|patient pay|sermorelin|florida/.test(text)) return 2;
  if (/clinic|glutathione|arizona/.test(text)) return 3;
  return 0;
}

/* ---------- Content ---------- */

const specialties: { title: string; text: string; image: string; href: string; tone: Tone }[] = [
  { title: "Hormone Therapy", text: "Injectable, topical and oral preparations ordered by hormone therapy practices.", image: "hormone_therapy.png", href: `${SITE}/solutions/trt-compounding-pharmacy`, tone: "ube" },
  { title: "Weight Management", text: "Patient-specific prescriptions for medically supervised programs.", image: "weight_management.png", href: `${SITE}/solutions/glp-1-compounding-pharmacy`, tone: "matcha" },
  { title: "Sexual Health", text: "Patient-specific preparations ordered by sexual health practices.", image: "sexual_health.png", href: `${SITE}/blog#sexual-wellness`, tone: "dragonfruit" },
  { title: "Hair & Skin", text: "Topical and oral formulations ordered by dermatology and aesthetic practices.", image: "hair_skin.png", href: `${SITE}/blog#skin-aesthetics`, tone: "tangerine" },
  { title: "General Health & Wellness", text: "Topical, oral and injectable preparations ordered by wellness practices.", image: "general_health.png", href: `${SITE}/solutions/peptide-compounding-pharmacy`, tone: "slushie" },
];

const features: { pill: string; tone: Tone; title: string; span: string; text: string; link: { label: string; href: string } }[] = [
  { pill: "Catalog", tone: "matcha", title: "Search one catalog", span: "filtered to your patient’s state.", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that state. 5,000+ SKUs across 17 partner pharmacies, with each price in view before you order.", link: { label: "View the catalog", href: "?view=sales-catalog" } },
  { pill: "Prescribe", tone: "ube", title: "Send the order", span: "in under a minute, without a fax.", text: "Build the order with prescriber, patient and product, then send it. E-prescribing is built in, and controlled substances work for prescribers with a DEA registration.", link: { label: "Who does what", href: "#roles" } },
  { pill: "Pay", tone: "lemon", title: "Choose who pays,", span: "the clinic or the patient.", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link. Receipts are kept with the order.", link: { label: "Read the FAQ", href: "#faq" } },
  { pill: "Track", tone: "slushie", title: "Track every order", span: "from review to the door.", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking on your dashboard. Refills and records stay on the same patient record.", link: { label: "See coverage", href: "#coverage" } },
];

const roles: { title: string; text: string; points: string[]; tone: Tone; icon?: LucideIcon }[] = [
  { title: "Your practice", text: "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.", points: ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"], tone: "tangerine", icon: Stethoscope },
  { title: "ScriptLinkRx", text: "Connects the two. One catalog, one order workflow and one place to track, pay and keep records.", points: ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"], tone: "ube" },
  { title: "Partner pharmacies", text: "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.", points: ["Review every prescription", "Compound and dispense", "Ship to the clinic or the patient"], tone: "matcha", icon: ShieldCheck },
];

const carts = [
  { code: "503A", tone: "dragonfruit" as Tone, icon: UserRound, tag: "Patient cart", title: "Personalized prescriptions for individual patients", rows: [["For", "One named patient"], ["Filled by", "State-licensed pharmacy"], ["Ships to", "Clinic or patient"]], link: "503A ordering guide", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
  { code: "503B", tone: "slushie" as Tone, icon: Building2, tag: "Office cart", title: "Office-use products for your practice", rows: [["For", "In-office care"], ["Filled by", "FDA-registered facility"], ["Ships to", "Your practice"]], link: "503B ordering guide", href: `${SITE}/solutions/503b-office-use-ordering` },
];

const trust: { icon: LucideIcon; tone: Tone; title: string; text: string }[] = [
  { icon: ShieldCheck, tone: "matcha", title: "Independently licensed", text: "Each partner reviews every prescription and is responsible for its own compliance." },
  { icon: MapPin, tone: "slushie", title: "Filtered by state", text: "The catalog only shows products from pharmacies licensed to ship to the patient’s state." },
  { icon: Stethoscope, tone: "tangerine", title: "Prescriber-signed", text: "A licensed prescriber signs every prescription for an identified patient." },
  { icon: FolderLock, tone: "ube", title: "Records kept", text: "Directions, reason to compound, clinical notes, receipts and order history, per patient and per business." },
];

const startSteps: { tag: string; title: string; text: string; cta: string; href: string; tone: Tone; kind: Kind }[] = [
  { tag: "Demo", title: "See it with your own workflow", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", cta: "Book a demo", href: "?view=request-demo", tone: "lemon", kind: "ball" },
  { tag: "Register", title: "Add your business and prescriber details", text: "Register online and complete onboarding. Nothing to install.", cta: "Get started", href: "?view=register", tone: "ube", kind: "capsule" },
  { tag: "Order", title: "Order once your account is activated", text: "Patient prescriptions and office-use orders, from the same login.", cta: "View the catalog", href: "?view=sales-catalog", tone: "matcha", kind: "cube" },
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
  { label: "Platform", links: [{ label: "Product", href: "#product" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Who does what", href: "#roles" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "About", href: `${SITE}/about` }, { label: "Request a demo", href: "?view=request-demo" }] },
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

// True while the element is on screen and the tab is visible; the clip's timers wait for it.
function useOnScreen<T extends Element>(threshold = 0.2) {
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

function Brand() {
  return <a className="cla-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

// A soft clay shape. Decoration only.
function Clay({ kind, tone, size, at, r = 0, bob = false }: { kind: Kind; tone: Tone; size: number; at: CSSProperties; r?: number; bob?: boolean }) {
  return <i className={`cla-clay cla-clay-${kind}`} data-tone={tone} data-bob={bob || undefined} style={{ ...at, "--s": `${size}px`, "--r": `${r}deg` } as CSSProperties} aria-hidden="true" />;
}

function Hills({ className }: { className: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return <svg className={className} viewBox="0 0 1200 240" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcf4ca" /><stop offset="1" stopColor="#84e7a5" /></linearGradient>
      <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#84e7a5" /><stop offset="1" stopColor="#3ece82" /></linearGradient>
      <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3ece82" /><stop offset="1" stopColor="#0dac65" /></linearGradient>
    </defs>
    <path d="M0 118C150 44 310 52 460 104S760 58 905 88 1120 46 1200 74V240H0Z" fill={`url(#${id}a)`} />
    <path d="M0 168C140 112 300 118 425 156S705 116 865 146 1100 116 1200 136V240H0Z" fill={`url(#${id}b)`} />
    <path d="M0 214C205 170 385 178 560 204S905 172 1200 198V240H0Z" fill={`url(#${id}c)`} />
  </svg>;
}

function Head({ id, eyebrow, title, span, children, center = false }: { id: string; eyebrow: string; title: string; span: string; children?: ReactNode; center?: boolean }) {
  return <div className={`cla-head${center ? " cla-head-center" : ""}`}>
    <p className="cla-eyebrow">{eyebrow}</p>
    <h2 id={id}>{title} <span>{span}</span></h2>
    {children && <p className="cla-head-text">{children}</p>}
  </div>;
}

function Cell({ state, className = "", children }: { state: "idle" | "run" | "done"; className?: string; children: ReactNode }) {
  return <span className={`cla-cell ${className}`} data-state={state}>{state === "done" ? <span className="cla-val">{children}</span> : <i className="cla-skel" />}</span>;
}

/* ---------- Hero centrepiece: prompt box + self-running clip ---------- */

function ClipWindow({ clip, step, phase, status, controls }: { clip: Clip; step: number; phase: Phase; status: string; controls: ReactNode }) {
  const state = (start: number): "idle" | "run" | "done" => step > start ? "done" : step === start && phase === "playing" ? "run" : "idle";
  const reached = step >= 6 ? step - 5 : 0;
  const ready = step >= 5;
  return <figure className="cla-clip" data-tone={clip.tone} aria-label={`Illustrative preview: the “${clip.chip}” example order moving through the ScriptLinkRx catalog`}>
    <div className="cla-clip-screen" aria-hidden="true">
      <div className="cla-clip-bar"><span className="cla-clip-dots"><i /><i /><i /></span><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" /><strong>New order</strong><span>Example Clinic</span><em>{clip.cart}</em></div>
      <div className="cla-clip-tools">
        <span className="cla-clip-search"><Search size={13} />Search 5,000+ products</span>
        <span data-on={step >= 1}><UserRound size={13} />{step >= 1 ? clip.who : "Choose a patient"}</span>
        <span data-on={step >= 1}><MapPin size={13} />{clip.filter}</span>
      </div>
      <div className="cla-table">
        <div className="cla-tr cla-th"><span className="cla-num">#</span><span><i data-tone="blueberry"><Building2 size={11} /></i>{clip.rowNoun}</span><span><i data-tone="matcha"><MapPin size={11} /></i>{clip.fitLabel}</span><span><i data-tone="ube"><Pill size={11} /></i>Product</span><span className="cla-col-price"><i data-tone="lemon"><Tag size={11} /></i>Price</span><span className="cla-col-status"><i data-tone="slushie"><Truck size={11} /></i>Status</span></div>
        {clip.ok.map((ok, index) => <div key={`${clip.id}-${index}`} className="cla-tr" data-off={!ok && step >= 3} data-pick={index === clip.pick && ready} style={{ "--i": index } as CSSProperties}>
          <span className="cla-num">{index + 1}</span>
          <span className="cla-name"><b data-tone={avatarTones[index]}>{LETTERS[index]}</b>{clip.rowNoun} {LETTERS[index]}</span>
          <Cell state={state(2)}>{ok ? <em className="cla-pill-ok"><Check size={11} />{clip.okLabel}</em> : <em className="cla-pill-no">{clip.noLabel}</em>}</Cell>
          <Cell state={state(3)}>{ok ? clip.product : <small>Hidden</small>}</Cell>
          <Cell state={state(4)} className="cla-col-price">{ok ? <em className="cla-pill-price">In view</em> : <small>—</small>}</Cell>
          <Cell state={step >= 6 ? "done" : "idle"} className="cla-col-status">{index === clip.pick ? <em className="cla-pill-status" data-stage={reached}>{clip.track[reached - 1]}</em> : <small>—</small>}</Cell>
        </div>)}
      </div>
      <div className="cla-drawer" data-on={ready}>
        <dl>
          <div><dt>Product</dt><dd>{ready ? clip.product : "—"}</dd></div>
          <div><dt>From</dt><dd>{ready ? `${clip.rowNoun} ${LETTERS[clip.pick]}` : "—"}</dd></div>
          <div><dt>Ships to</dt><dd>{ready ? clip.shipTo : "—"}</dd></div>
        </dl>
        <span className="cla-seg"><b data-on={ready && clip.pay === 0}>Clinic pays</b><b data-on={ready && clip.pay === 1}>Patient link</b></span>
        <span className="cla-send" data-sent={step >= 6}>{step >= 6 ? <><Check size={14} />Sent</> : <><PenLine size={14} />{clip.send}</>}</span>
      </div>
      <ol className="cla-track">{clip.track.map((label, index) => <li key={label} data-on={index < reached}><i />{label}</li>)}</ol>
    </div>
    <div className="cla-clip-foot"><p aria-hidden="true"><span data-live={phase === "playing" || phase === "typing"} />{status}</p>{controls}</div>
    <figcaption>Illustrative preview. Patients, orders and Pharmacies A–E are fictional.</figcaption>
  </figure>;
}

function PromptStage({ reduced }: { reduced: boolean }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(reduced ? clips[0].prompt : "");
  const [phase, setPhase] = useState<Phase>(reduced ? "done" : "typing");
  const [step, setStep] = useState(reduced ? LAST : 0);
  const [auto, setAuto] = useState(!reduced);
  const [paused, setPaused] = useState(false);
  const [note, setNote] = useState("");
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.2);
  const go = useRef<HTMLAnchorElement>(null);
  const clip = clips[index];
  const running = onScreen && !paused && !reduced;

  // Reduced motion switched on mid-clip: show the finished frame and stop cycling.
  useEffect(() => {
    if (!reduced) return;
    setAuto(false); setStep(LAST); setPhase("done");
    setText(current => current || clips[0].prompt);
  }, [reduced]);

  // One timer drives the whole clip: type the example, step through the order, hold, then the next example.
  useEffect(() => {
    let timer = 0;
    const later = (ms: number, run: () => void) => { timer = window.setTimeout(run, ms); };
    if (phase === "waiting") {
      if (text.trim()) later(650, () => {
        const next = matchClip(text);
        setIndex(next); setNote(`Playing the closest example clip: ${clips[next].chip}.`);
        if (reduced) { setStep(LAST); setPhase("done"); } else { setStep(0); setPaused(false); setPhase("playing"); }
      });
    } else if (running) {
      if (phase === "typing") later(text.length < clip.prompt.length ? TYPE_MS : 320, () => {
        if (text.length < clip.prompt.length) setText(clip.prompt.slice(0, text.length + 1)); else { setStep(0); setPhase("playing"); }
      });
      else if (phase === "playing") later(STEP_MS, () => { if (step >= LAST) setPhase("done"); else setStep(step + 1); });
      else if (auto) later(HOLD_MS, () => { setIndex((index + 1) % clips.length); setText(""); setStep(0); setPhase("typing"); });
    }
    return () => window.clearTimeout(timer);
  }, [phase, text, step, auto, running, reduced, index, clip.prompt]);

  const choose = (next: number) => {
    setAuto(false); setIndex(next); setPaused(false);
    setNote(`Playing the ${clips[next].chip} example clip.`);
    if (reduced) { setText(clips[next].prompt); setStep(LAST); setPhase("done"); }
    else { setText(""); setStep(0); setPhase("typing"); }
  };
  const focus = () => {
    setAuto(false);
    if (phase === "typing") { setText(clip.prompt); setStep(0); setPhase("playing"); }
  };
  const keyDown = (event: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); go.current?.click(); }
  };
  const replay = () => { setPaused(false); setStep(0); setPhase("playing"); };

  const status = paused ? "Paused" : phase === "typing" ? "Typing an example request…" : phase === "waiting" ? (text.trim() ? "Finding the closest example clip…" : "Type a request, or pick an example") : caption(clip, step);
  const controls = reduced ? null : <div className="cla-clip-controls">
    <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play the clip" : "Pause the clip"}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>
    <button type="button" onClick={replay} aria-label="Replay the clip"><RotateCcw size={14} aria-hidden="true" /></button>
  </div>;

  return <div ref={ref} className="cla-stage" data-tone={clip.tone}>
    <Hills className="cla-hills" />
    <span className="cla-cloud" style={{ left: "5%", top: "7%" }} aria-hidden="true" />
    <span className="cla-cloud cla-cloud-b" style={{ right: "18%", top: "3%" }} aria-hidden="true" />
    <Clay kind="ball" tone="lemon" size={84} at={{ right: "1.5%", top: "9%" }} bob />
    <Clay kind="ring" tone="ube" size={78} at={{ right: "4%", bottom: "3%" }} r={-10} bob />
    <Clay kind="capsule" tone="dragonfruit" size={34} at={{ left: "3%", bottom: "6%" }} r={-14} />
    <Clay kind="ball" tone="tangerine" size={28} at={{ left: "25%", bottom: "5%" }} />
    <Clay kind="cube" tone="matcha" size={42} at={{ left: "31%", bottom: "8%" }} r={16} />
    <Clay kind="blob" tone="slushie" size={46} at={{ left: "1.5%", top: "44%" }} bob />

    <div className="cla-prompt">
      <label className="cla-prompt-title" htmlFor="cla-prompt-input">What do you need compounded?</label>
      <div className="cla-prompt-box">
        <textarea id="cla-prompt-input" rows={3} value={text} placeholder="Describe an order, or pick an example below" aria-describedby="cla-prompt-note" onChange={event => { setAuto(false); setText(event.target.value); setPhase("waiting"); }} onFocus={focus} onKeyDown={keyDown} />
        <div className="cla-prompt-row">
          <span className="cla-prompt-match"><i data-tone={clip.tone} />Example: {clip.chip}</span>
          <a ref={go} className="cla-prompt-go" href="?view=sales-catalog">Open catalog<ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="cla-chips" role="group" aria-label="Example orders">
        {clips.map((item, position) => <button key={item.id} type="button" data-tone={item.tone} aria-pressed={position === index} onClick={() => choose(position)}><i aria-hidden="true" />{item.chip}</button>)}
      </div>
      <p id="cla-prompt-note" className="cla-prompt-note"><Info size={14} aria-hidden="true" /><span>Illustrative preview. The box plays one of four pre-made clips; it doesn’t search or read what you type. Enter opens the real catalog.</span></p>
    </div>

    <div className="cla-tube" data-flow={phase === "playing" && !paused} aria-hidden="true"><i /><i /><i /></div>
    <ClipWindow clip={clip} step={step} phase={phase} status={status} controls={controls} />
    <p className="cla-sr" aria-live="polite">{note}</p>
  </div>;
}

/* ---------- Feature art (illustrative) ---------- */

function FeatureArt({ index }: { index: number }) {
  if (index === 0) return <>
    <span className="cla-lens" aria-hidden="true" />
    <Clay kind="ball" tone="lemon" size={30} at={{ right: "12%", top: "14%" }} bob />
    <div className="cla-ui" aria-hidden="true">
      <p className="cla-ui-head"><MapPin size={14} />Patient ships to Texas<em>Filtered</em></p>
      <ul className="cla-ui-rows">{[{ name: "Pharmacy A", ok: true }, { name: "Pharmacy B", ok: true }, { name: "Pharmacy C", ok: false }].map(row => <li key={row.name} data-off={!row.ok}><b>{row.name.slice(-1)}</b>{row.name}<em>{row.ok ? <><Check size={12} />Shown</> : "Hidden"}</em></li>)}</ul>
      <p className="cla-ui-foot"><Search size={13} />5,000+ SKUs, filtered by licensure</p>
    </div>
  </>;
  if (index === 1) return <>
    <Clay kind="capsule" tone="ube" size={40} at={{ left: "7%", top: "12%" }} r={-32} bob />
    <Clay kind="ball" tone="dragonfruit" size={26} at={{ right: "9%", bottom: "16%" }} />
    <div className="cla-ui" aria-hidden="true">
      <p className="cla-ui-head"><FileText size={14} />New order<em>503A</em></p>
      <dl className="cla-ui-form"><div><dt>Prescriber</dt><dd><Stethoscope size={13} />Signs before sending</dd></div><div><dt>Patient</dt><dd>Example Patient · TX</dd></div><div><dt>Product</dt><dd>Testosterone Cypionate</dd></div></dl>
      <svg className="cla-ui-sign" viewBox="0 0 200 44" fill="none"><path d="M6 32c10-18 18-24 22-20s-8 22-2 22 14-22 20-20-4 18 2 18 10-12 16-12 2 10 8 10 12-8 20-8 10 6 18 6 16-4 26-6" /></svg>
      <span className="cla-ui-button"><PenLine size={14} />Sign and send</span>
    </div>
  </>;
  if (index === 2) return <>
    <span className="cla-coins" aria-hidden="true"><i /><i /><i /></span>
    <Clay kind="ring" tone="tangerine" size={44} at={{ right: "9%", top: "12%" }} bob />
    <div className="cla-ui" aria-hidden="true">
      <p className="cla-ui-head"><CreditCard size={14} />Checkout</p>
      <p className="cla-ui-line"><span>Pharmacy price</span><b>Shown before you order</b></p>
      <div className="cla-ui-options"><span data-on="true"><Building2 size={16} /><b>Clinic pays</b><small>You bill the patient</small><Check size={14} /></span><span><Link2 size={16} /><b>Patient pays</b><small>Secure payment link</small></span></div>
    </div>
  </>;
  return <>
    <span className="cla-parcel" aria-hidden="true" />
    <Clay kind="ball" tone="matcha" size={28} at={{ right: "10%", top: "16%" }} bob />
    <div className="cla-ui" aria-hidden="true">
      <p className="cla-ui-head"><Truck size={14} />Order · Example Patient<em>Live</em></p>
      <ol className="cla-ui-track">{[{ label: "Pharmacy review", on: "done" }, { label: "Compounding", on: "done" }, { label: "Shipped", on: "now" }, { label: "Delivered", on: "next" }].map(row => <li key={row.label} data-on={row.on}><i>{row.on === "done" && <Check size={10} />}</i>{row.label}</li>)}</ol>
      <p className="cla-ui-foot"><RefreshCw size={13} />Refill reminder on the same record</p>
    </div>
  </>;
}

/* ---------- Specialty tabs ---------- */

function Specialties() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = specialties[active];
  const onKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: specialties.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + specialties.length) % specialties.length;
    setActive(next); tabs.current[next]?.focus();
  };
  return <section id="specialties" className="cla-section" aria-labelledby="cla-spec-title">
    <div className="cla-container">
      <Head id="cla-spec-title" eyebrow="Specialties" title="Practices build" span="on ScriptLinkRx." center>Compounded medication ordering for a wide range of specialties, from one catalog.</Head>
      <div className="cla-tabs" role="tablist" aria-label="Specialties" onKeyDown={onKey}>
        {specialties.map((tab, position) => <button key={tab.title} ref={element => { tabs.current[position] = element; }} id={`cla-tab-${position}`} type="button" role="tab" aria-selected={position === active} aria-controls="cla-tab-panel" tabIndex={position === active ? 0 : -1} data-tone={tab.tone} onClick={() => setActive(position)}><i aria-hidden="true" />{tab.title}</button>)}
      </div>
      <div id="cla-tab-panel" className="cla-tab-panel" role="tabpanel" aria-labelledby={`cla-tab-${active}`} tabIndex={0} data-tone={item.tone}>
        <div className="cla-tab-copy">
          <p className="cla-eyebrow">{`0${active + 1} / 0${specialties.length}`}</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul className="cla-ticks">{["Catalog filtered to the patient’s state", "Prices shown before you order", "Clinic-pay or patient-pay checkout"].map(point => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
          <a className="cla-link" href={item.href}>Read the {item.title.toLowerCase()} guide <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="cla-tab-art">
          <Clay kind="ball" tone={item.tone} size={64} at={{ left: "6%", top: "10%" }} bob />
          <Clay kind="capsule" tone="lemon" size={26} at={{ right: "8%", bottom: "12%" }} r={24} />
          <img key={item.image} src={landingAsset(item.image)} alt="" loading="lazy" />
          <p className="cla-tab-chip" aria-hidden="true"><Pill size={14} />One catalog · {item.title}</p>
        </div>
      </div>
      <p className="cla-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
    </div>
  </section>;
}

/* ---------- Page ---------- */

export function ClayLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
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

  return <div className="cla-page">
    <a className="cla-banner" href="#coverage"><span className="cla-banner-tag">Network</span><span>17 partner pharmacies licensed across all 50 states and DC.</span><u>See coverage</u><ArrowRight size={14} aria-hidden="true" /></a>

    <header className="cla-header">
      <div className="cla-container cla-header-row">
        <Brand />
        <nav className="cla-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="cla-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="cla-login" href="?view=login">Log in</a>
          <a className="cla-btn cla-btn-ink cla-btn-sm cla-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="cla-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="cla-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}</button>
        </div>
      </div>
      {menuOpen && <nav id="cla-mobile-nav" className="cla-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="cla-btn cla-btn-ink" href="?view=request-demo">Book a demo</a>
        <a className="cla-btn cla-btn-light" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="cla-hero" aria-labelledby="cla-hero-title">
      <div className="cla-container">
        <div className="cla-hero-copy">
          <h1 id="cla-hero-title">Build every compounding order in one place</h1>
          <p className="cla-lede">One catalog across licensed 503A pharmacies and FDA-registered 503B outsourcing facilities, filtered to your patient’s state, with e-prescribing, payment and tracking built in.</p>
          <div className="cla-actions">
            <a className="cla-btn cla-btn-ink" href="?view=register">Get started</a>
            <a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a>
          </div>
          <p className="cla-hero-alt">or look around first, <a href="?view=sales-catalog">browse the catalog <ArrowRight size={14} aria-hidden="true" /></a></p>
        </div>
        <PromptStage reduced={reduced} />
      </div>
    </section>

    <section className="cla-logos" aria-label="Partner pharmacies">
      <p className="cla-container">Filled by independently licensed partner pharmacies. Ordered by <strong>1,250+ clinics</strong>.</p>
      <div className="cla-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
        <ul>{[...logos, ...logos].map((item, position) => <li key={position} aria-hidden={position >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
      </div>
      <p className="cla-container cla-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
    </section>

    <section className="cla-facts-band" aria-label="The network in numbers">
      <ul className="cla-container cla-facts">{facts.map(item => <li key={item.label} data-tone={item.tone}>
        <Clay kind={item.kind} tone={item.tone} size={item.kind === "capsule" ? 30 : 58} at={{ right: "8%", top: "12%" }} r={item.kind === "capsule" ? -24 : 10} />
        <strong>{item.value}</strong><span>{item.label}</span>
      </li>)}</ul>
    </section>

    <section id="product" className="cla-section" aria-labelledby="cla-product-title">
      <div className="cla-container">
        <Head id="cla-product-title" eyebrow="The platform" title="Search, send, pay and track" span="any compounding order." center>One workflow from the first search to the patient’s door, for clinics, med spas and telehealth practices.</Head>
        <div className="cla-features">
          {features.map((feature, position) => <article key={feature.pill} className="cla-feature" data-tone={feature.tone} aria-labelledby={`cla-feature-${position}`}>
            <div className="cla-feature-copy">
              <div className="cla-pills">{features.map((pill, other) => other === position ? <span key={pill.pill} data-tone={pill.tone} data-on="true">{pill.pill}</span> : <span key={pill.pill} data-tone={pill.tone} aria-hidden="true" />)}</div>
              <h3 id={`cla-feature-${position}`}>{feature.title} <span>{feature.span}</span></h3>
              <p>{feature.text}</p>
              <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=register">Get started</a><a className="cla-btn cla-btn-light" href={feature.link.href}>{feature.link.label}</a></div>
            </div>
            <div className="cla-feature-art" role="img" aria-label={`Illustration: ${feature.pill.toLowerCase()} step in ScriptLinkRx, with fictional details`}><FeatureArt index={position} /></div>
          </article>)}
        </div>
      </div>
    </section>

    <section id="roles" className="cla-section" aria-labelledby="cla-roles-title">
      <div className="cla-container">
        <Head id="cla-roles-title" eyebrow="Who does what" title="Not a pharmacy. Not a prescriber." span="The platform between them.">ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Head>
        <div className="cla-roles">{roles.map((role, position) => <article key={role.title} data-tone={role.tone} data-us={!role.icon || undefined}>
          <span className="cla-role-icon">{role.icon ? <role.icon size={22} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" />}</span>
          <p className="cla-role-step">{`0${position + 1}`}</p>
          <h3>{role.title}</h3>
          <p>{role.text}</p>
          <ul>{role.points.map(point => <li key={point}><Check size={14} aria-hidden="true" />{point}</li>)}</ul>
        </article>)}</div>
      </div>
    </section>

    <Specialties />

    <section id="sourcing" className="cla-section" aria-labelledby="cla-sourcing-title">
      <div className="cla-container">
        <Head id="cla-sourcing-title" eyebrow="503A & 503B" title="503A for your patients." span="503B for your practice." center>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</Head>
        <div className="cla-carts">
          {carts.map(cart => <article key={cart.code} data-tone={cart.tone}>
            <p className="cla-cart-code" aria-hidden="true">{cart.code}</p>
            <p className="cla-cart-tag"><cart.icon size={14} aria-hidden="true" />{cart.code} · {cart.tag}</p>
            <h3>{cart.title}</h3>
            <dl>{cart.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
            <a className="cla-link" href={cart.href}>{cart.link} <ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>)}
          <span className="cla-carts-join" aria-hidden="true">Kept separate · one account</span>
        </div>
        <ul className="cla-notes">
          <li><Check size={15} aria-hidden="true" />503B office-use products, after you enroll with that facility</li>
          <li><Check size={15} aria-hidden="true" />Controlled substances for prescribers with a DEA registration</li>
          <li><Check size={15} aria-hidden="true" />Separate carts, checkouts and records</li>
        </ul>
      </div>
    </section>

    <section id="coverage" className="cla-section" aria-labelledby="cla-coverage-title">
      <div className="cla-container">
        <Head id="cla-coverage-title" eyebrow="Coverage" title="Your patient’s state decides" span="what you see.">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Head>
        <div className="cla-coverage"><LandingCoverage /></div>
        <p className="cla-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="cla-section" aria-labelledby="cla-trust-title">
      <div className="cla-container cla-trust">
        <div className="cla-trust-badge" data-tone="matcha">
          <Clay kind="ball" tone="lemon" size={54} at={{ left: "8%", top: "9%" }} bob />
          <Clay kind="ring" tone="ube" size={60} at={{ right: "7%", bottom: "8%" }} r={20} />
          <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />
          <p>ScriptLinkRx is LegitScript certified.</p>
        </div>
        <div>
          <Head id="cla-trust-title" eyebrow="Trust & compliance" title="Licensed pharmacies," span="built in.">Every order is filled by an independently licensed pharmacy or outsourcing facility, which is responsible for its own compliance.</Head>
          <ul className="cla-trust-list">{trust.map(item => <li key={item.title}><span data-tone={item.tone}><item.icon size={18} aria-hidden="true" /></span><div><strong>{item.title}</strong><p>{item.text}</p></div></li>)}</ul>
        </div>
      </div>
    </section>

    <section id="start" className="cla-section" aria-labelledby="cla-start-title">
      <div className="cla-container">
        <Head id="cla-start-title" eyebrow="Getting started" title="Start with the practice" span="you already run.">Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Head>
        <ol className="cla-start">{startSteps.map((item, position) => <li key={item.tag} data-tone={item.tone}>
          <div className="cla-start-art" aria-hidden="true"><span className="cla-start-num">{`0${position + 1}`}</span><Clay kind={item.kind} tone={item.tone} size={item.kind === "capsule" ? 30 : 52} at={{ right: "12%", top: "16%" }} r={item.kind === "capsule" ? -28 : 12} bob /></div>
          <p className="cla-eyebrow">Step {position + 1} · {item.tag}</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a className="cla-link" href={item.href}>{item.cta} <ArrowRight size={15} aria-hidden="true" /></a>
        </li>)}</ol>
      </div>
    </section>

    <section id="faq" className="cla-section" aria-labelledby="cla-faq-title">
      <div className="cla-container cla-faq">
        <div className="cla-faq-intro">
          <Head id="cla-faq-title" eyebrow="FAQ" title="Fair questions." span="Straight answers." />
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="cla-faq-list">{faqs.map((item, position) => <div key={item.q} data-open={open === position}>
          <h3><button type="button" id={`cla-faq-q-${position}`} aria-expanded={open === position} aria-controls={`cla-faq-${position}`} onClick={() => setOpen(open === position ? null : position)}>{item.q}<span className="cla-faq-icon" aria-hidden="true"><Plus size={16} /></span></button></h3>
          <div id={`cla-faq-${position}`} role="region" aria-labelledby={`cla-faq-q-${position}`} hidden={open !== position}><p>{item.a}</p></div>
        </div>)}</div>
      </div>
    </section>

    <section id="cta" className="cla-closing-band" aria-labelledby="cla-closing-title">
      <div className="cla-container">
        <div className="cla-closing">
          <Hills className="cla-hills" />
          <span className="cla-cloud" style={{ left: "8%", top: "12%" }} aria-hidden="true" />
          <span className="cla-cloud cla-cloud-b" style={{ right: "12%", top: "20%" }} aria-hidden="true" />
          <Clay kind="ball" tone="dragonfruit" size={70} at={{ left: "7%", bottom: "16%" }} bob />
          <Clay kind="capsule" tone="ube" size={36} at={{ right: "8%", bottom: "20%" }} r={-18} bob />
          <Clay kind="cube" tone="lemon" size={44} at={{ left: "20%", bottom: "8%" }} r={18} />
          <Clay kind="ring" tone="slushie" size={58} at={{ right: "22%", bottom: "6%" }} />
          <h2 id="cla-closing-title">Turn your next prescription into a tracked order today</h2>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
          <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=register">Get started</a><a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a></div>
        </div>
      </div>
    </section>

    <footer className="cla-footer">
      <div className="cla-container">
        <div className="cla-footer-top">
          <div className="cla-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="cla-footer-group"><h3>{group.label}</h3>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="cla-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="cla-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </div>;
}
