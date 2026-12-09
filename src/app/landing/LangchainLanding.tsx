import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Building2, Check, ChevronDown, ChevronLeft, ChevronRight, CreditCard, FileText, FlaskConical, FolderLock, House, MapPin, Menu, Minus, Pause, PenLine, Play, RefreshCw, Search, Send, ShieldCheck, Stethoscope, Tag, Truck, UserRound, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/inter";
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
import "./LandingLangchain.css";

// Laid out after langchain.com as read on 8 December 2026: a deep navy page (#030710) with pale-blue
// text, light grotesk headlines at weight 300, cyan (#7fc8ff) accents and glowing gradient borders,
// pale #f2faff sections with soft violet panels, and a pinned "lifecycle" section where stages ride
// a rotating wheel while a panel and a product shot change beside it. Here the lifecycle is one
// compounding order: Send, Match, Compound, Deliver. Copy and figures follow the live
// scriptlinkrx.com as used by the other versions. Patients and orders in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Who does what", href: "#roles" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "Partner pharmacies" },
  { value: "5,000+", label: "Product SKUs" },
  { value: "1,250+", label: "Clinics" },
  { value: "50", label: "States and DC" },
];

type Actor = "practice" | "platform" | "pharmacy";
type Stage = { id: string; name: string; icon: LucideIcon; actors: Actor[]; role: string; lead: string; feats: [string, string][]; sees: string; note?: string };

const stages: Stage[] = [
  { id: "send", name: "Send", icon: Send, actors: ["practice"], role: "Your practice", lead: "Your practice builds the order and sends it in under a minute.", feats: [["Pick", "the patient and the product from one catalog"], ["Sign", "as a licensed prescriber, for an identified patient"], ["Send", "from the portal. No paperwork, no faxes."]], sees: "One order form: prescriber, patient, product, and the pharmacy’s price before you order." },
  { id: "match", name: "Match", icon: MapPin, actors: ["platform"], role: "ScriptLinkRx", lead: "Only pharmacies licensed to ship to the patient’s state are in the catalog.", feats: [["Take", "the state from the patient’s address"], ["Check", "it against the states each pharmacy records its licenses in"], ["Hide", "products from any pharmacy that can’t lawfully ship there"]], sees: "A catalog of only what can ship to this patient, each product with its pharmacy and price.", note: "A filter on licensure records, not a ranking. You still choose the product and the pharmacy." },
  { id: "compound", name: "Compound", icon: FlaskConical, actors: ["pharmacy"], role: "Partner pharmacy", lead: "An independently licensed pharmacy reviews the prescription, then compounds and dispenses it.", feats: [["Review", "every prescription before anything is compounded"], ["Compound", "for one named patient (503A) or as office-use stock (503B)"], ["Answer", "for its own compliance as a licensed pharmacy or facility"]], sees: "The order moving from pharmacy review to compounding, in the same orders list." },
  { id: "deliver", name: "Deliver", icon: Truck, actors: ["pharmacy", "platform"], role: "Pharmacy, then tracking", lead: "Shipped to the clinic or straight to the patient, and tracked to the door.", feats: [["Ship", "to your practice or to the patient’s address"], ["Track", "every shipment live from your dashboard"], ["Refill", "from the same patient record, with reminders sent automatically"]], sees: "Live tracking, a delivery confirmation and the next refill, all on the patient’s record." },
];
const actorOrder: { key: Actor; label: string; name: string }[] = [
  { key: "practice", label: "Practice", name: "your practice" },
  { key: "platform", label: "ScriptLinkRx", name: "ScriptLinkRx" },
  { key: "pharmacy", label: "Pharmacy", name: "the partner pharmacy" },
];

const heroLines = ["sent in under a minute.", "matched to the patient’s state.", "compounded by licensed pharmacies.", "tracked to the patient’s door."];
const heroStatus = ["Prescriber signed · sending the order", "Showing only pharmacies licensed in Texas", "Pharmacy review done · compounding", "Shipped to the patient · tracking live"];

type GraphNode = [number, number, string, boolean?];
const roles: { icon: LucideIcon | null; name: string; title: string; text: string; duties: string[]; tone: string; link: { label: string; href: string }; nodes: GraphNode[]; edges: [number, number][] }[] = [
  { icon: Stethoscope, name: "Your practice", title: "Makes the clinical decision", text: "A licensed prescriber signs every prescription for an identified patient.", duties: ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"], tone: "sky", link: { label: "Open an account", href: "?view=register" }, nodes: [[72, 70, "Prescriber"], [72, 182, "Patient"], [205, 126, "Order", true], [328, 70, "Clinic pays"], [328, 182, "Patient link"]], edges: [[0, 2], [1, 2], [2, 3], [2, 4]] },
  { icon: null, name: "ScriptLinkRx", title: "Connects the two", text: "One catalog, one order workflow and one place to track, pay and keep records.", duties: ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"], tone: "violet", link: { label: "See the four stages", href: "#how-it-works" }, nodes: [[200, 126, "ScriptLinkRx", true], [76, 56, "Catalog"], [324, 56, "State filter"], [76, 196, "Tracking"], [324, 196, "Records"]], edges: [[0, 1], [0, 2], [0, 3], [0, 4]] },
  { icon: ShieldCheck, name: "Partner pharmacies", title: "Review, compound and ship", text: "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.", duties: ["Review every prescription", "Compound and dispense", "Ship to the clinic or the patient"], tone: "mint", link: { label: "See partner pharmacies", href: `${SITE}/pharmacies` }, nodes: [[78, 62, "Review"], [205, 126, "Compound", true], [326, 62, "Dispense"], [92, 192, "To clinic"], [316, 192, "To patient"]], edges: [[0, 1], [1, 2], [1, 3], [1, 4]] },
];

const features: { icon: LucideIcon; label: string; title: string; href: string; link: string }[] = [
  { icon: Tag, label: "Pricing", title: "Each pharmacy’s price is on the product before the order is placed.", href: "?view=sales-catalog", link: "View the catalog" },
  { icon: CreditCard, label: "Checkout", title: "Pay as the clinic and bill the patient, or send a secure payment link.", href: "?view=request-demo", link: "See checkout in a demo" },
  { icon: PenLine, label: "E-prescribing", title: "Prescriber, patient, product. Signed and sent in under a minute, with no faxes.", href: "#how-it-works", link: "Follow an order" },
  { icon: FolderLock, label: "Records", title: "Directions, reason to compound, clinical notes and receipts, kept per patient and per business.", href: "#faq", link: "Read the FAQ" },
  { icon: RefreshCw, label: "Refills", title: "Refills run from the same patient record, with reminders sent automatically.", href: "#how-it-works", link: "See the Deliver stage" },
  { icon: ShieldCheck, label: "Controlled substances", title: "For prescribers with a DEA registration, the order page names the pharmacy to send the prescription to.", href: "#faq", link: "Read the answer" },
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
  { label: "Platform", links: [{ label: "How it works", href: "#how-it-works" }, { label: "Features", href: "#features" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Getting started", href: "#start" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

const pad = (value: number) => String(value).padStart(2, "0");

/* ---------- Hooks ---------- */

function useMedia(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

// True while the element is on screen and the tab is visible; timers and loops wait for it.
function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return [ref, active] as const;
}

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="lgc-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Btn({ href, tone = "pale", small = false, children }: { href: string; tone?: "pale" | "line" | "ink" | "inkline"; small?: boolean; children: ReactNode }) {
  return <a className={`lgc-btn lgc-btn-${tone}${small ? " lgc-btn-small" : ""}`} href={href}><span>{children}</span><ArrowUpRight size={16} aria-hidden="true" /></a>;
}

function Heading({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return <div className="lgc-heading">
    <div><p className="lgc-eyebrow">{eyebrow}</p><h2 id={id}>{title}</h2></div>
    {children && <div className="lgc-heading-side">{children}</div>}
  </div>;
}

function WinBar({ title, meta }: { title: string; meta: string }) {
  return <p className="lgc-win-bar"><img src={landingAsset("new_logo.svg")} width="14" height="11" alt="" /><b>{title}</b><span>{meta}</span></p>;
}

function Graph({ nodes, edges }: { nodes: GraphNode[]; edges: [number, number][] }) {
  return <svg className="lgc-graph" viewBox="0 0 400 252" aria-hidden="true">
    {edges.map(([a, b]) => {
      const [x1, y1] = nodes[a];
      const [x2, y2] = nodes[b];
      const mx = (x1 + x2) / 2;
      return <path key={`${a}-${b}`} d={`M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`} />;
    })}
    {nodes.map(([x, y, label, hub]) => {
      const width = label.length * 7.2 + 30;
      return <g key={label} data-hub={hub ? "true" : undefined}><rect x={x - width / 2} y={y - 16} width={width} height="32" rx="16" /><text x={x} y={y + 4.5} textAnchor="middle">{label}</text></g>;
    })}
  </svg>;
}

/* ---------- Hero: one order inside a ring of partner pharmacies ---------- */

function HeroFigure({ step, running, reduced, paused, onToggle }: { step: number; running: boolean; reduced: boolean; paused: boolean; onToggle: () => void }) {
  return <figure className="lgc-orbit" data-run={running} aria-label="Illustrative preview: one order moving through Send, Match, Compound and Deliver, inside a ring of partner pharmacy logos">
    <div className="lgc-orbit-ring" aria-hidden="true">
      {logos.map((item, index) => <span key={item.name} className="lgc-orbit-slot" style={{ "--a": `${index * 30}deg` } as CSSProperties}><span className="lgc-orbit-logo"><img src={item.image} alt="" loading="lazy" /></span></span>)}
    </div>
    <div className="lgc-orbit-inner" aria-hidden="true" />
    <div className="lgc-console lgc-glow">
      <p className="lgc-console-bar"><span className="lgc-console-dots" aria-hidden="true"><i /><i /><i /></span><b>New order · SL-2041</b><span>503A · patient-specific</span></p>
      <ol className="lgc-console-steps">
        {stages.map((item, index) => <li key={item.id} data-state={index < step ? "done" : index === step ? "now" : "next"}><i aria-hidden="true">{index < step ? <Check size={11} strokeWidth={2.6} /> : <item.icon size={11} strokeWidth={2.2} />}</i>{item.name}</li>)}
      </ol>
      <div className="lgc-console-body">
        <p className="lgc-console-patient"><span aria-hidden="true">EP</span><strong>Example Patient<small>Austin, Texas · address validated</small></strong></p>
        <dl className="lgc-console-lines">
          <div><dt>Product</dt><dd>Testosterone Cypionate</dd></div>
          <div><dt>Pharmacy</dt><dd><img src={rush} alt="" />Rush Pharmacy</dd></div>
          <div><dt>Price</dt><dd>Shown before you order</dd></div>
          <div><dt>Payment</dt><dd>Clinic pays</dd></div>
        </dl>
        <p className="lgc-console-status" key={step}><i aria-hidden="true" />{heroStatus[step]}</p>
      </div>
    </div>
    {!reduced && <button type="button" className="lgc-orbit-toggle" onClick={onToggle} aria-label={paused ? "Play hero animation" : "Pause hero animation"}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>}
    <figcaption>Illustrative preview. Patient and order are fictional. Selected partner pharmacy logos; trademarks belong to their owners.</figcaption>
  </figure>;
}

/* ---------- Stage mock-ups (all illustrative) ---------- */

function ShotSend() {
  const rows: [string, ReactNode, string][] = [
    ["Prescriber", <><Stethoscope size={13} />Example Prescriber</>, "Signs before sending"],
    ["Patient", <><UserRound size={13} />Example Patient · TX</>, "Address validated"],
    ["Product", "Testosterone Cypionate", "503A"],
    ["Pharmacy", <><img src={rush} alt="" />Rush Pharmacy</>, "Licensed in TX"],
    ["Price", "Shown before you order", ""],
  ];
  return <>
    <WinBar title="New order" meta="Patient · Product · Sign · Send" />
    <dl className="lgc-form">{rows.map(([term, value, chip], index) => <div key={term} style={{ "--d": index } as CSSProperties}><dt>{term}</dt><dd><span>{value}</span>{chip && <em>{chip}</em>}</dd></div>)}</dl>
    <div className="lgc-win-foot" style={{ "--d": 5 } as CSSProperties}><span className="lgc-seg"><b>Clinic pays</b><span>Patient link</span></span><span className="lgc-mini-cta"><PenLine size={14} />Sign and send</span></div>
  </>;
}

function ShotMatch() {
  return <>
    <WinBar title="Catalog" meta="Example Patient · Texas" />
    <div className="lgc-win-pad">
      <p className="lgc-search" style={{ "--d": 0 } as CSSProperties}><Search size={14} />Search 5,000+ products</p>
      <p className="lgc-chips" style={{ "--d": 1 } as CSSProperties}><span data-on="true"><MapPin size={12} />Ships to Texas</span><span>503A</span><span>Injectable</span></p>
      <ul className="lgc-rows">
        <li style={{ "--d": 2 } as CSSProperties}><img src={rush} alt="" /><div><strong>Testosterone Cypionate</strong><small>Rush Pharmacy · licensed in TX</small></div><em><Check size={12} />Shown</em></li>
        <li style={{ "--d": 3 } as CSSProperties}><img src={pharmko} alt="" /><div><strong>NAD+ Injection</strong><small>Pharmko · licensed in TX</small></div><em><Check size={12} />Shown</em></li>
        <li data-off="true" style={{ "--d": 4 } as CSSProperties}><i /><div><strong>Sermorelin</strong><small>Pharmacy C · not licensed in TX</small></div><em><Minus size={12} />Hidden</em></li>
      </ul>
      <p className="lgc-win-note" style={{ "--d": 5 } as CSSProperties}><MapPin size={13} />Filtered on each pharmacy’s recorded state licenses.</p>
    </div>
  </>;
}

function Timeline({ rows, now, start = 0 }: { rows: [string, string][]; now: number; start?: number }) {
  return <ol className="lgc-timeline">{rows.map(([title, text], index) => <li key={title} data-s={index < now ? "done" : index === now ? "now" : "next"} style={{ "--d": index + start } as CSSProperties}><i>{index < now && <Check size={11} strokeWidth={2.6} />}</i><strong>{title}</strong><small>{text}</small></li>)}</ol>;
}

function ShotCompound() {
  return <>
    <WinBar title="Order SL-2041" meta="503A · patient-specific" />
    <div className="lgc-win-pad">
      <p className="lgc-pharm" style={{ "--d": 0 } as CSSProperties}><img src={rush} alt="" /><span><strong>Rush Pharmacy</strong><small>Independently licensed · reviews every prescription</small></span></p>
      <Timeline now={2} start={1} rows={[["Submitted", "Prescriber signed"], ["Pharmacy review", "Prescription reviewed"], ["Compounding", "Prepared to the prescription"], ["Shipped", "Tracking appears here"], ["Delivered", "Confirmation sent"]]} />
    </div>
  </>;
}

function ShotDeliver() {
  return <>
    <WinBar title="Tracking · SL-2041" meta="Ships to the patient" />
    <div className="lgc-win-pad">
      <div className="lgc-route" style={{ "--d": 0 } as CSSProperties}>
        <span className="lgc-route-end"><FlaskConical size={14} /></span>
        <span className="lgc-route-line"><span className="lgc-route-truck"><Truck size={14} /></span></span>
        <span className="lgc-route-end"><House size={14} /></span>
      </div>
      <p className="lgc-route-labels" style={{ "--d": 0 } as CSSProperties}><span>Pharmacy</span><span>Patient · Austin, TX</span></p>
      <Timeline now={1} start={1} rows={[["Shipped", "Label created by the pharmacy"], ["In transit", "Live tracking on your dashboard"], ["Delivered", "Confirmation sent automatically"]]} />
      <p className="lgc-toast" style={{ "--d": 4 } as CSSProperties}><RefreshCw size={14} />Refill reminder scheduled <span>same patient record</span></p>
    </div>
  </>;
}

const shots = [ShotSend, ShotMatch, ShotCompound, ShotDeliver];

/* ---------- The centrepiece: four stages on a wheel ---------- */

function StagePanel({ item, index, pos }: { item: Stage; index: number; pos: string }) {
  const acting = actorOrder.filter(actor => item.actors.includes(actor.key)).map(actor => actor.name).join(" and ");
  return <article id={`lgc-stage-${item.id}`} className="lgc-panel" data-pos={pos} aria-labelledby={`lgc-stage-${item.id}-title`}>
    <p className="lgc-panel-count">Stage {pad(index + 1)} <span>/ 04</span></p>
    <h3 id={`lgc-stage-${item.id}-title`}>{item.name}</h3>
    <p className="lgc-panel-lead">{item.lead}</p>
    <div className="lgc-actors">
      <span>Who acts</span>
      <ul aria-hidden="true">{actorOrder.map(actor => <li key={actor.key} data-on={item.actors.includes(actor.key)}>{actor.key === "platform" ? <img src={landingAsset("new_logo.svg")} width="13" height="10" alt="" /> : actor.key === "practice" ? <Stethoscope size={13} /> : <ShieldCheck size={13} />}{actor.label}</li>)}</ul>
      <span className="lgc-sr">{acting.charAt(0).toUpperCase() + acting.slice(1)}.</span>
    </div>
    <ul className="lgc-feats">{item.feats.map(([verb, rest]) => <li key={verb}><b>{verb}</b> {rest}</li>)}</ul>
    {item.note && <p className="lgc-panel-note">{item.note}</p>}
  </article>;
}

function Lifecycle({ reduced }: { reduced: boolean }) {
  const roomy = useMedia("(min-width: 1180px) and (min-height: 720px)");
  const pinned = roomy && !reduced;
  const [stage, setStage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [pinRef, live] = useOnScreen<HTMLDivElement>();

  // Pinned: the section is tall and the stage follows scroll progress, written to --lgc-p for the strip.
  useEffect(() => {
    const element = sectionRef.current;
    if (element && !pinned) element.style.setProperty("--lgc-p", String((stage + 1) / stages.length));
  }, [pinned, stage]);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || !pinned) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      element.style.setProperty("--lgc-p", progress.toFixed(4));
      setStage(Math.min(stages.length - 1, Math.floor(progress * stages.length)));
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); if (frame) window.cancelAnimationFrame(frame); };
  }, [pinned]);

  const go = (index: number) => {
    const element = sectionRef.current;
    if (!pinned || !element) { setStage(index); return; }
    const travel = element.offsetHeight - window.innerHeight;
    const top = window.scrollY + element.getBoundingClientRect().top + travel * ((index + 0.5) / stages.length);
    window.scrollTo({ top, behavior: "smooth" });
  };
  const position = (index: number) => index < stage ? "above" : index === stage ? "active" : "below";

  return <section id="how-it-works" ref={sectionRef} className="lgc-life" data-mode={pinned ? "pinned" : "tabs"} data-live={live} aria-labelledby="lgc-life-title">
    <div ref={pinRef} className="lgc-life-pin">
      <header className="lgc-container lgc-life-head">
        <p className="lgc-eyebrow">How an order moves</p>
        <h2 id="lgc-life-title">Four stages to the patient’s door</h2>
        <p className="lgc-life-sub">{pinned ? "Scroll, or pick a stage, to follow one order." : "Pick a stage to follow one order."} Each stage shows who acts and what your practice sees.</p>
      </header>
      <ol className="lgc-container lgc-strip" aria-label="The four stages of an order">
        {stages.map((item, index) => <li key={item.id} style={{ "--i": index } as CSSProperties} data-state={index < stage ? "done" : index === stage ? "now" : "next"}>
          <button type="button" aria-current={index === stage ? "step" : undefined} aria-controls={`lgc-stage-${item.id}`} onClick={() => go(index)}>
            <i className="lgc-strip-track" aria-hidden="true"><i /></i>
            <span className="lgc-strip-num">{pad(index + 1)}</span>
            <strong>{item.name}</strong>
            <small>{item.role}</small>
          </button>
        </li>)}
      </ol>
      <div className="lgc-container lgc-life-body">
        <div className="lgc-wheel-wrap" aria-hidden="true">
          <div className="lgc-wheel" style={{ "--rot": `${stage * -44}deg` } as CSSProperties}>
            {stages.map((item, index) => <button key={item.id} type="button" tabIndex={-1} className="lgc-node" data-on={index === stage} style={{ "--a": `${index * 44}deg` } as CSSProperties} onClick={() => go(index)}>
              <span className="lgc-pill"><item.icon size={19} strokeWidth={1.6} /><span>{pad(index + 1)} {item.name}</span></span>
            </button>)}
          </div>
          <i className="lgc-connector" key={stage} />
        </div>
        <div className="lgc-panels">{stages.map((item, index) => <StagePanel key={item.id} item={item} index={index} pos={position(index)} />)}</div>
        <div className="lgc-shots">
          {stages.map((item, index) => {
            const Shot = shots[index];
            return <figure key={item.id} className="lgc-shot" data-pos={position(index)} aria-label={`Illustrative preview of the ${item.name} stage`}>
              <figcaption><span>What the practice sees</span>{item.sees}</figcaption>
              <div className="lgc-shot-frame lgc-glow"><div className="lgc-win"><Shot /></div></div>
              <p className="lgc-shot-note">Illustrative preview. Patients and orders are fictional.</p>
            </figure>;
          })}
        </div>
      </div>
    </div>
  </section>;
}

/* ---------- Page ---------- */

export function LangchainLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [heroRef, heroOn] = useOnScreen<HTMLElement>();
  const [paused, setPaused] = useState(false);
  const [heroStep, setHeroStep] = useState(0);
  const heroRun = heroOn && !paused && !reduced;
  const rowRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1101px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close);
    wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  useEffect(() => {
    if (!heroRun) return;
    const timer = window.setInterval(() => setHeroStep(current => (current + 1) % stages.length), 2800);
    return () => window.clearInterval(timer);
  }, [heroRun]);

  const readRow = () => {
    const row = rowRef.current;
    if (!row) return;
    setEdges({ start: row.scrollLeft < 8, end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 8 });
  };
  useEffect(() => {
    readRow();
    window.addEventListener("resize", readRow);
    return () => window.removeEventListener("resize", readRow);
  }, []);
  const nudge = (direction: number) => {
    const row = rowRef.current;
    if (!row) return;
    const card = row.querySelector("li");
    row.scrollBy({ left: direction * ((card?.getBoundingClientRect().width ?? row.clientWidth * 0.8) + 16), behavior: reduced ? "auto" : "smooth" });
  };

  return <>
    <a className="lgc-announce" href="#coverage"><span>Network</span>17 partner pharmacies licensed across all 50 states and DC<b>See coverage <ArrowUpRight size={14} aria-hidden="true" /></b></a>

    <header className="lgc-header" data-solid={solid || menuOpen}>
      <div className="lgc-container lgc-header-row">
        <Brand />
        <nav className="lgc-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="lgc-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="lgc-login" href="?view=login">Log in</a>
          <Btn href="?view=request-demo" small>Book a demo</Btn>
          <button ref={menuButton} className="lgc-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="lgc-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="lgc-mobile-nav" className="lgc-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <div><Btn href="?view=request-demo">Book a demo</Btn><Btn href="?view=register" tone="line">Get started</Btn></div>
      </nav>}
    </header>

    <section id="hero" ref={heroRef} className="lgc-hero" aria-labelledby="lgc-hero-title">
      <div className="lgc-hero-glow" aria-hidden="true" />
      <div className="lgc-container lgc-hero-copy">
        <p className="lgc-eyebrow">For clinics, med spas and telehealth practices</p>
        <h1 id="lgc-hero-title">
          <span>Every compounding order,</span>
          <span className="lgc-roll" aria-hidden="true">{heroLines.map((line, index) => <span key={line} data-on={index === heroStep}>{line}</span>)}</span>
          <span className="lgc-sr"> sent in under a minute, matched to the patient’s state, compounded by licensed pharmacies and tracked to the patient’s door.</span>
        </h1>
        <p className="lgc-lede">One account for licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities. Patient-specific and office-use ordering, with live tracking.</p>
        <div className="lgc-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="line">Book a demo</Btn></div>
      </div>
      <HeroFigure step={heroStep} running={heroRun} reduced={reduced} paused={paused} onToggle={() => setPaused(value => !value)} />
    </section>

    <Lifecycle reduced={reduced} />

    <div className="lgc-light">
      <section id="roles" className="lgc-section" aria-labelledby="lgc-roles-title">
        <div className="lgc-container">
          <Heading id="lgc-roles-title" eyebrow="Who does what" title={<>Not a pharmacy. Not a prescriber. The platform between them.</>}><p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p></Heading>
          <div className="lgc-roles">
            {roles.map(role => <article key={role.name}>
              <div className="lgc-role-art" data-tone={role.tone}><Graph nodes={role.nodes} edges={role.edges} /></div>
              <p className="lgc-role-name"><span aria-hidden="true">{role.icon ? <role.icon size={17} /> : <img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" />}</span>{role.name}</p>
              <h3>{role.title}</h3>
              <p>{role.text}</p>
              <ul>{role.duties.map(duty => <li key={duty}><Check size={15} aria-hidden="true" />{duty}</li>)}</ul>
              <a className="lgc-arrow-link" href={role.link.href}>{role.link.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
            </article>)}
          </div>
        </div>
      </section>

      <section id="features" className="lgc-section" aria-labelledby="lgc-features-title">
        <div className="lgc-container">
          <div className="lgc-features-head">
            <div><p className="lgc-eyebrow">Built in</p><h2 id="lgc-features-title">Everything around the order, in the same account</h2></div>
            <Btn href="?view=sales-catalog" tone="ink">View the catalog</Btn>
          </div>
          <ul ref={rowRef} className="lgc-cards" onScroll={readRow} tabIndex={0} aria-label="Features, scroll sideways for more">
            {features.map(item => <li key={item.label}>
              <p className="lgc-card-label"><span aria-hidden="true"><item.icon size={16} /></span>{item.label}</p>
              <h3>{item.title}</h3>
              <a className="lgc-arrow-link" href={item.href}>{item.link}<ArrowUpRight size={15} aria-hidden="true" /></a>
            </li>)}
          </ul>
          <div className="lgc-cards-nav">
            <button type="button" onClick={() => nudge(-1)} disabled={edges.start} aria-label="Previous features"><ChevronLeft size={18} aria-hidden="true" /></button>
            <button type="button" onClick={() => nudge(1)} disabled={edges.end} aria-label="Next features"><ChevronRight size={18} aria-hidden="true" /></button>
          </div>
        </div>
      </section>
    </div>

    <section id="sourcing" className="lgc-section lgc-dark" aria-labelledby="lgc-sourcing-title">
      <div className="lgc-container">
        <Heading id="lgc-sourcing-title" eyebrow="503A & 503B" title={<>503A for your patients. <span>503B for your practice.</span></>}><p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</p></Heading>
        <div className="lgc-carts">
          {[
            { icon: UserRound, tag: "503A · Patient cart", title: "Personalized prescriptions for one named patient", rows: [["For", "One named patient"], ["Filled by", "State-licensed pharmacy"], ["Ships to", "Clinic or patient"]], href: `${SITE}/solutions/503a-compounding-pharmacy-ordering`, link: "503A ordering guide" },
            { icon: Building2, tag: "503B · Office cart", title: "Office-use products for in-office care", rows: [["For", "In-office administration"], ["Filled by", "FDA-registered facility"], ["Ships to", "Your practice, after you enroll"]], href: `${SITE}/solutions/503b-office-use-ordering`, link: "503B ordering guide" },
          ].map(cart => <article key={cart.tag} className="lgc-cart lgc-glow">
            <p className="lgc-cart-tag"><cart.icon size={15} aria-hidden="true" />{cart.tag}</p>
            <h3>{cart.title}</h3>
            <dl>{cart.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
            <a className="lgc-arrow-link" href={cart.href}>{cart.link}<ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>)}
        </div>
        <p className="lgc-note">Controlled substances can be ordered by prescribers with a DEA registration; the prescriber sends that prescription from their own e-prescribing software.</p>
      </div>
    </section>

    <div className="lgc-light">
      <section id="coverage" className="lgc-section" aria-labelledby="lgc-coverage-title">
        <div className="lgc-container">
          <Heading id="lgc-coverage-title" eyebrow="Coverage" title={<>Your patient’s state decides what you see</>}><p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there. This is the same record the Match stage filters on.</p></Heading>
          <div className="lgc-coverage"><LandingCoverage /></div>
          <p className="lgc-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
        </div>
      </section>
    </div>

    <section id="trust" className="lgc-section lgc-dark" aria-labelledby="lgc-trust-title">
      <div className="lgc-container">
        <p className="lgc-eyebrow">Trust and compliance</p>
        <h2 id="lgc-trust-title" className="lgc-trust-title">A licensed network behind one login</h2>
        <dl className="lgc-stats">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
        <div className="lgc-proof">
          <article className="lgc-proof-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p><strong>LegitScript certified</strong>ScriptLinkRx is LegitScript certified.</p></article>
          <article><ShieldCheck size={20} aria-hidden="true" /><p><strong>Not a pharmacy. Not a prescriber.</strong>Orders are filled by independently licensed pharmacies and outsourcing facilities, each responsible for its own compliance.</p></article>
          <article><FileText size={20} aria-hidden="true" /><p><strong>Compounded medications are not FDA-approved.</strong>The FDA does not review them for safety, effectiveness or quality before they are dispensed.</p></article>
        </div>
      </div>
    </section>

    <div className="lgc-light">
      <section id="start" className="lgc-section" aria-labelledby="lgc-start-title">
        <div className="lgc-container lgc-start">
          <div className="lgc-start-copy">
            <p className="lgc-eyebrow">Getting started</p>
            <h2 id="lgc-start-title">Open an account. Then send the first order.</h2>
            <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
            <div className="lgc-actions"><Btn href="?view=request-demo" tone="ink">Book a demo</Btn><Btn href="?view=register" tone="inkline">Get started</Btn></div>
          </div>
          <ol className="lgc-steps">
            <li><span>01</span><h3>See it with your own workflow</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p></li>
            <li><span>02</span><h3>Add your business and prescriber details</h3><p>Register online and complete onboarding. Nothing to install.</p></li>
            <li><span>03</span><h3>Order once your account is activated</h3><p>Patient prescriptions and office-use orders, from the same login.</p></li>
          </ol>
        </div>
      </section>

      <section id="faq" className="lgc-section lgc-faq" aria-labelledby="lgc-faq-title">
        <div className="lgc-container lgc-faq-grid">
          <div>
            <p className="lgc-eyebrow">FAQ</p>
            <h2 id="lgc-faq-title">Fair questions, straight answers</h2>
            <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
          </div>
          <div className="lgc-faq-list">
            {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
              <h3><button type="button" aria-expanded={open === index} aria-controls={`lgc-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
              <div id={`lgc-faq-${index}`} role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
            </div>)}
          </div>
        </div>
      </section>
    </div>

    <section id="cta" className="lgc-closing" aria-labelledby="lgc-closing-title">
      <div className="lgc-container lgc-closing-grid">
        <div className="lgc-closing-art" aria-hidden="true">
          <i className="lgc-closing-ring" /><i className="lgc-closing-ring lgc-closing-ring-b" />
          <span className="lgc-closing-hub"><img src={landingAsset("new_logo.svg")} width="34" height="27" alt="" /></span>
          {stages.map((item, index) => <span key={item.id} className="lgc-closing-pill" style={{ "--a": `${index * 90 - 90}deg` } as CSSProperties}><item.icon size={14} />{item.name}</span>)}
        </div>
        <div className="lgc-closing-copy">
          <h2 id="lgc-closing-title">Send, match, compound, deliver. From one login.</h2>
          <p>ScriptLinkRx filters the catalog to the patient’s state, sends the order to a licensed pharmacy and tracks it to the door.</p>
          <div className="lgc-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="line">Book a demo</Btn></div>
        </div>
      </div>
    </section>

    <footer className="lgc-footer">
      <div className="lgc-container">
        <div className="lgc-footer-grid">
          <div className="lgc-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="lgc-footer-col"><h2>{group.label}</h2>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="lgc-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="lgc-footer-bottom">
          <p><i aria-hidden="true" />LegitScript certified</p>
          <div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></div>
          <small>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</small>
        </div>
      </div>
      <p className="lgc-wordmark" aria-hidden="true">ScriptLinkRx</p>
    </footer>
  </>;
}
