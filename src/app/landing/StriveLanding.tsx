import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Building2, Check, CornerDownRight, CreditCard, FolderLock, LogIn, Mail, MapPin, PenLine, RefreshCw, Search, ShieldCheck, Stethoscope, Tag, Truck, UserRound, type LucideIcon } from "lucide-react";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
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
import "./LandingStrive.css";

// A warm, modern-apothecary layout after a compounding-pharmacy home page: warm white paper, plum ink,
// one clay accent, a light serif display face with italic emphasis, large rounded panels, uppercase
// labels and buttons whose text rolls on hover, and abstract arches and drawn vessels in place of
// photos. The page is organised around three entry points right under the hero, and every action on
// the page says what happens after the click. Copy and figures follow the live scriptlinkrx.com as used
// by the other versions. ScriptLinkRx is not a pharmacy: there is no shop, and catalog items appear
// only as labelled examples. Names, patients and orders inside the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Start here", href: "#start" },
  { label: "How it works", href: "#how-it-works" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "Guides", href: "#resources" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

const ribbon = ["State-licensure filtering", "E-prescribing", "503A patient-specific ordering", "503B office-use ordering", "Clinic-pay or patient-pay", "Order tracking", "Refills on the patient record", "LegitScript certified"];

type VesselKind = "vial" | "jar" | "dropper" | "tube" | "bottle";

const specialties: { title: string; text: string; vessel: VesselKind; href: string }[] = [
  { title: "Hormone Therapy", text: "Injectable, topical and oral preparations ordered by hormone therapy practices.", vessel: "vial", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { title: "Weight Management", text: "Patient-specific prescriptions for medically supervised programs.", vessel: "bottle", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { title: "Sexual Health", text: "Patient-specific preparations ordered by sexual health practices.", vessel: "dropper", href: `${SITE}/blog#sexual-wellness` },
  { title: "Hair & Skin", text: "Topical and oral formulations ordered by dermatology and aesthetic practices.", vessel: "tube", href: `${SITE}/blog#skin-aesthetics` },
  { title: "General Health & Wellness", text: "Topical, oral and injectable preparations ordered by wellness practices.", vessel: "jar", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

// Product names the other versions' mock-ups already use. Shown as examples only: no prices, no claims.
const examples: { name: string; form: string; area: string; vessel: VesselKind }[] = [
  { name: "Testosterone Cypionate", form: "Injectable", area: "Hormone Therapy", vessel: "vial" },
  { name: "NAD+ Injection", form: "Injectable", area: "General Health & Wellness", vessel: "bottle" },
  { name: "Testosterone Cream", form: "Topical", area: "Hormone Therapy", vessel: "jar" },
  { name: "Sermorelin", form: "Injectable", area: "General Health & Wellness", vessel: "vial" },
  { name: "Minoxidil / Finasteride Solution", form: "Topical", area: "Hair & Skin", vessel: "dropper" },
  { name: "Glutathione", form: "Injectable", area: "General Health & Wellness", vessel: "bottle" },
];

type Door = { n: string; kicker: string; title: [string, string]; text: string; next: string; art: "arch" | "loop" | "shelf"; actions: { label: string; href: string; icon?: LucideIcon }[] };
const doors: Door[] = [
  { n: "01", kicker: "New to ScriptLinkRx", title: ["Open an account", "or book a demo"], text: "Register your practice online, or ask for a walkthrough of the catalog, the order form and tracking first.", next: "Registration asks for your business and prescriber details. Ordering opens once the account is activated.", art: "arch", actions: [{ label: "Open an account", href: "?view=register" }, { label: "Book a demo", href: "?view=request-demo" }] },
  { n: "02", kicker: "Already ordering", title: ["Log in to order", "or refill"], text: "Place a patient-specific or office-use order, follow one that is on its way, or refill from the patient record.", next: "You land in your practice’s account. Refills are managed from the same patient record.", art: "loop", actions: [{ label: "Log in", href: "?view=login", icon: LogIn }] },
  { n: "03", kicker: "Invited to look", title: ["Browse the", "catalog"], text: "See what the partner pharmacies carry, across 5,000+ product SKUs, ahead of your first order.", next: "Enter the 6-digit access code from your invitation and the catalog opens. Ordering needs an activated account.", art: "shelf", actions: [{ label: "Browse the catalog", href: "?view=sales-catalog", icon: Search }] },
];

const steps = [
  { title: "Spot the need", text: "A patient needs a custom formula, strength or delivery method you can’t stock." },
  { title: "Submit in clicks", text: "Build the order in the portal with prescriber, patient and product, and send it in under a minute. No paperwork, no faxes." },
  { title: "The pharmacy compounds it", text: "The order routes to a partner pharmacy licensed in the patient’s state, which reviews, compounds and dispenses it." },
  { title: "Track every mile", text: "Shipped to the clinic or straight to the patient, with live tracking pushed to your dashboard." },
  { title: "Follow-up handled", text: "Delivery confirmations and refill reminders go out automatically." },
];

const features: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MapPin, title: "A catalog that already knows the state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state." },
  { icon: Tag, title: "Prices before you order", text: "Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view." },
  { icon: PenLine, title: "Orders sent in under a minute", text: "Build the order in the portal with prescriber, patient and product, then send it. No paperwork, no faxes." },
  { icon: CreditCard, title: "Clinic-pay or a secure patient link", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link." },
  { icon: Truck, title: "One list from review to delivery", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard." },
  { icon: RefreshCw, title: "Refills on the same record", text: "Refills are managed from the same patient record, and delivery confirmations and refill reminders go out automatically." },
  { icon: FolderLock, title: "Records kept per patient and per business", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained for audit and board inquiries." },
  { icon: ShieldCheck, title: "Controlled substances", text: "For prescribers with a DEA registration. The order page names the pharmacy to send the prescription to." },
];

const guides = [
  { tag: "Basics", title: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications`, art: "arch" },
  { tag: "Sourcing", title: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies`, art: "halves" },
  { tag: "Explainer", title: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1`, art: "rings" },
  { tag: "Explainer", title: "What are peptides?", href: `${SITE}/blog/what-are-peptides`, art: "beads" },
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
  { label: "Start here", links: [{ label: "Open an account", href: "?view=register" }, { label: "Book a demo", href: "?view=request-demo" }, { label: "Log in", href: "?view=login" }, { label: "Browse the catalog", href: "?view=sales-catalog" }] },
  { label: "Platform", links: [{ label: "How it works", href: "#how-it-works" }, { label: "What the account does", href: "#features" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Who does what", href: "#roles" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "About", href: `${SITE}/about` }] },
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

// True while the element is on screen and the tab is visible; timers and loops wait for it.
function useOnScreen<T extends Element>(threshold = 0.25) {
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
  return <a className="stv-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Label({ children }: { children: ReactNode }) {
  return <p className="stv-label"><i aria-hidden="true" />{children}</p>;
}

// Uppercase label button; the fill eases in on hover and the text rolls to a copy of itself.
function Button({ href, tone, small = false, icon: Icon, trailing = false, className = "", children }: { href: string; tone: "clay" | "ink" | "cream" | "line" | "ghost"; small?: boolean; icon?: LucideIcon; trailing?: boolean; className?: string; children: ReactNode }) {
  return <a className={`stv-button stv-button-${tone}${small ? " stv-button-small" : ""}${className ? ` ${className}` : ""}`} href={href}>
    {Icon && <Icon size={16} aria-hidden="true" />}
    <span className="stv-roll"><span>{children}</span></span>
    {trailing && <ArrowRight size={16} aria-hidden="true" />}
  </a>;
}

// The page's habit: every action says what happens after the click.
function Next({ children }: { children: ReactNode }) {
  return <p className="stv-next"><CornerDownRight size={15} aria-hidden="true" /><span><strong>What happens next</strong>{children}</span></p>;
}

// Drawn vessels stand in for product photography.
function Vessel({ kind, className = "" }: { kind: VesselKind; className?: string }) {
  return <svg className={`stv-vessel ${className}`} viewBox="0 0 64 96" aria-hidden="true">
    {kind === "vial" && <><rect className="stv-v-cap" x="21" y="6" width="22" height="11" rx="3" /><rect className="stv-v-neck" x="26" y="17" width="12" height="8" /><rect className="stv-v-body" x="15" y="25" width="34" height="63" rx="8" /><rect className="stv-v-label" x="15" y="45" width="34" height="24" /></>}
    {kind === "jar" && <><rect className="stv-v-cap" x="10" y="26" width="44" height="13" rx="4" /><rect className="stv-v-body" x="7" y="39" width="50" height="49" rx="12" /><rect className="stv-v-label" x="7" y="53" width="50" height="20" /></>}
    {kind === "dropper" && <><ellipse className="stv-v-cap" cx="32" cy="11" rx="7" ry="9" /><rect className="stv-v-neck" x="24" y="19" width="16" height="9" rx="2" /><rect className="stv-v-body" x="14" y="28" width="36" height="60" rx="11" /><rect className="stv-v-label" x="14" y="48" width="36" height="22" /></>}
    {kind === "tube" && <><path className="stv-v-body" d="M13 10a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4l-6 64H19z" /><path className="stv-v-label" d="M14.9 30h34.2l-2.4 26H17.3z" /><rect className="stv-v-neck" x="25" y="74" width="14" height="5" /><rect className="stv-v-cap" x="22" y="79" width="20" height="10" rx="3" /></>}
    {kind === "bottle" && <><rect className="stv-v-cap" x="22" y="4" width="20" height="12" rx="3" /><path className="stv-v-body" d="M24 16h16v6c0 7 10 8 10 19v39a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8V41c0-11 10-12 10-19z" /><rect className="stv-v-label" x="14" y="50" width="36" height="22" /></>}
  </svg>;
}

/* ---------- Hero: one order on the counter (illustrative) ---------- */

const stages = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];
const stageNotes = ["Sent from the portal. No fax.", "The pharmacy reviews the prescription.", "Prepared to the prescription.", "Live tracking on your dashboard.", "Confirmation sent automatically."];

function Counter({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>(0.3);
  const [stage, setStage] = useState(reduced ? stages.length - 1 : 0);
  useEffect(() => { if (reduced) setStage(stages.length - 1); }, [reduced]);
  useEffect(() => {
    if (reduced || !active) return;
    const timer = window.setTimeout(() => setStage(current => (current + 1) % stages.length), stage === stages.length - 1 ? 3600 : 2200);
    return () => window.clearTimeout(timer);
  }, [stage, reduced, active]);

  return <figure ref={ref} className="stv-counter" data-run={active && !reduced} aria-label="Illustrative preview: one order moving from the practice to a partner pharmacy and on to delivery">
    <div className="stv-counter-stage">
      <div className="stv-counter-scene" aria-hidden="true">
        <span className="stv-sun" />
        <span className="stv-arch stv-arch-a" />
        <span className="stv-arch stv-arch-b" />
        <div className="stv-shelf">
          <Vessel kind="jar" /><Vessel kind="vial" className="stv-vessel-clay" /><Vessel kind="bottle" /><Vessel kind="dropper" className="stv-vessel-dark" /><Vessel kind="tube" />
        </div>
        <span className="stv-shelf-line" />
      </div>
      <div className="stv-slip" aria-hidden="true">
        <p className="stv-slip-top"><span>Order slip</span><em>503A · Patient-specific</em></p>
        <p className="stv-slip-name">Testosterone Cypionate<small>Injectable · for Example Patient, Austin, Texas</small></p>
        <p className="stv-slip-pharmacy"><img src={rush} alt="" /><span>Filled by <strong>Rush Pharmacy</strong><small>Licensed in Texas</small></span></p>
        <ol className="stv-slip-track">
          {stages.map((label, index) => <li key={label} data-done={index < stage} data-current={index === stage}><i>{index < stage && <Check size={10} strokeWidth={3} />}</i><span>{label}</span></li>)}
        </ol>
        <p className="stv-slip-note" key={stage}>{stageNotes[stage]}</p>
      </div>
      <p className="stv-badge stv-badge-a" aria-hidden="true"><MapPin size={14} />Catalog filtered to Texas</p>
      <p className="stv-badge stv-badge-b" aria-hidden="true"><strong>1 login</strong>17 partner pharmacies</p>
    </div>
    <figcaption>Illustrative preview. Patient and order details are fictional.</figcaption>
  </figure>;
}

/* ---------- Entry points ---------- */

function DoorArt({ kind }: { kind: Door["art"] }) {
  if (kind === "shelf") return <span className="stv-door-art" data-art="shelf" aria-hidden="true">
    <span className="stv-door-disc" />
    <span className="stv-door-shelf"><Vessel kind="bottle" /><Vessel kind="vial" className="stv-vessel-clay" /><Vessel kind="jar" className="stv-vessel-dark" /></span>
  </span>;
  return <svg className="stv-door-art" data-art={kind} viewBox="0 0 320 220" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    {kind === "arch" ? <>
      <path className="stv-a-frame" d="M74 220V140a86 86 0 0 1 172 0v80" />
      <path className="stv-a-door" d="M100 220V142a60 60 0 0 1 120 0v78z" />
      <circle className="stv-a-sun" cx="160" cy="184" r="34" />
      <rect className="stv-a-step" x="52" y="206" width="216" height="14" rx="7" />
    </> : <>
      <circle className="stv-a-ring" cx="160" cy="124" r="80" />
      <circle className="stv-a-ring stv-a-ring-in" cx="160" cy="124" r="52" />
      <g className="stv-a-orbit"><circle className="stv-a-dot" cx="160" cy="44" r="11" /></g>
      <rect className="stv-a-capsule" x="142" y="92" width="36" height="64" rx="18" transform="rotate(35 160 124)" />
    </>}
  </svg>;
}

/* ---------- Catalog examples (carousel) ---------- */

function Examples({ reduced }: { reduced: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const measure = () => {
    const element = track.current;
    if (!element) return;
    const start = element.scrollLeft < 8, end = element.scrollLeft + element.clientWidth > element.scrollWidth - 8;
    setEdge(current => current.start === start && current.end === end ? current : { start, end });
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const move = (direction: number) => {
    const element = track.current;
    const card = element?.querySelector("li");
    if (!element || !card) return;
    element.scrollBy({ left: direction * (card.getBoundingClientRect().width + 20), behavior: reduced ? "auto" : "smooth" });
  };

  return <div className="stv-carousel">
    <div className="stv-carousel-controls">
      <button type="button" aria-label="Previous examples" aria-controls="stv-examples" disabled={edge.start} onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
      <button type="button" aria-label="Next examples" aria-controls="stv-examples" disabled={edge.end} onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
    <ul ref={track} id="stv-examples" className="stv-examples" tabIndex={0} aria-label="Examples from the catalog" onScroll={measure}>
      {examples.map((item, index) => <li key={item.name}>
        <span className="stv-example-art" data-tone={index % 3} aria-hidden="true"><i /><Vessel kind={item.vessel} className={index % 3 === 1 ? "stv-vessel-clay" : index % 3 === 2 ? "stv-vessel-dark" : ""} /></span>
        <span className="stv-example-chip">Example</span>
        <strong>{item.name}</strong>
        <span className="stv-example-meta"><span>{item.form}</span><i aria-hidden="true" /><span>{item.area}</span></span>
      </li>)}
    </ul>
  </div>;
}

function GuideArt({ kind }: { kind: string }) {
  return <span className="stv-guide-art" data-art={kind} aria-hidden="true"><i /><i /><i /></span>;
}

/* ---------- Page ---------- */

export function StriveLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState<number | null>(1);
  const [doorsRef, doorsActive] = useOnScreen<HTMLUListElement>(0.15);
  const [ribbonRef, ribbonActive] = useOnScreen<HTMLDivElement>(0);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1181px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <p className="stv-notice"><ShieldCheck size={14} aria-hidden="true" /><span><strong>ScriptLinkRx is not a pharmacy.</strong> It is the ordering platform practices use to reach licensed ones.</span><a href="#roles">Who does what</a></p>

    <header className="stv-header">
      <div className="stv-container stv-header-row">
        <Brand />
        <nav className="stv-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="stv-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="stv-header-login" href="?view=login">Log in</a>
          <Button href="?view=request-demo" tone="clay" small className="stv-header-demo">Book a demo</Button>
          <button ref={menuButton} className="stv-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="stv-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><span aria-hidden="true"><i /><i /></span></button>
        </div>
      </div>
      {menuOpen && <nav id="stv-mobile-nav" className="stv-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <div className="stv-mobile-actions">
          <Button href="?view=request-demo" tone="clay">Book a demo</Button>
          <Button href="?view=register" tone="line">Open an account</Button>
        </div>
      </nav>}
    </header>

    <section id="hero" className="stv-hero" aria-labelledby="stv-hero-title">
      <div className="stv-container">
        <div className="stv-hero-panel">
          <span className="stv-hero-shape" aria-hidden="true" />
          <div className="stv-hero-copy">
            <Label>For clinics, med spas and telehealth practices</Label>
            <h1 id="stv-hero-title">One front door to <em>seventeen</em> compounding pharmacies.</h1>
            <p className="stv-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering, with live tracking, from one account.</p>
            <div className="stv-actions">
              <Button href="?view=request-demo" tone="clay" trailing>Book a demo</Button>
              <Button href="#start" tone="line">Find your way in</Button>
            </div>
            <ul className="stv-tags" aria-label="Specialties in the catalog">{specialties.map(item => <li key={item.title}><a href="#specialties">{item.title}</a></li>)}</ul>
          </div>
          <Counter reduced={reduced} />
        </div>
      </div>
    </section>

    <section id="start" className="stv-start" aria-labelledby="stv-start-title">
      <div className="stv-container">
        <div className="stv-start-head">
          <Label>Start here</Label>
          <h2 id="stv-start-title">Three ways in. <em>Pick yours.</em></h2>
          <p>Each door says what happens after you click, so nobody signs up for something they didn’t expect.</p>
        </div>
        <ul ref={doorsRef} className="stv-doors" data-run={doorsActive && !reduced}>
          {doors.map((door, index) => <li key={door.n} className="stv-door" data-tone={index === 0 ? "clay" : index === 1 ? "sand" : "blush"}>
            <DoorArt kind={door.art} />
            <div className="stv-door-body">
              <p className="stv-door-kicker"><span>{door.n}</span>{door.kicker}</p>
              <h3>{door.title[0]}<br />{door.title[1]}</h3>
              <p className="stv-door-text">{door.text}</p>
              <Next>{door.next}</Next>
              <div className="stv-door-actions">{door.actions.map((action, actionIndex) => <Button key={action.href} href={action.href} icon={action.icon} trailing={!action.icon && actionIndex === 0} tone={index === 0 ? (actionIndex === 0 ? "cream" : "ghost") : "ink"}>{action.label}</Button>)}</div>
            </div>
          </li>)}
        </ul>
        <ul className="stv-sidedoors" aria-label="Other places to start">
          <li><a href="#coverage"><MapPin size={18} aria-hidden="true" /><span><strong>Check coverage in a state</strong>Next: pick a state and see how many partners are licensed there.</span><ArrowRight size={16} aria-hidden="true" /></a></li>
          <li><a href="#resources"><BookOpen size={18} aria-hidden="true" /><span><strong>Read the guides for clinics</strong>Next: plain explainers on compounding, 503A and 503B.</span><ArrowRight size={16} aria-hidden="true" /></a></li>
          <li><a href="mailto:hello@scriptlinkrx.com"><Mail size={18} aria-hidden="true" /><span><strong>Ask us a question</strong>Next: your mail app opens a note to hello@scriptlinkrx.com.</span><ArrowRight size={16} aria-hidden="true" /></a></li>
        </ul>
        <p className="stv-fineprint">Built for licensed practices and their staff.</p>
      </div>
    </section>

    <div ref={ribbonRef} className="stv-ribbon" data-run={ribbonActive && !reduced}>
      <div className="stv-ribbon-track">
        <ul aria-label="What one account covers">{ribbon.map(item => <li key={item}><i aria-hidden="true" />{item}</li>)}</ul>
        <ul aria-hidden="true">{ribbon.map(item => <li key={item}><i />{item}</li>)}</ul>
      </div>
    </div>

    <section id="about" className="stv-section stv-intro" aria-labelledby="stv-intro-title">
      <div className="stv-container stv-intro-inner">
        <Label>An ordering platform, not a pharmacy</Label>
        <h2 id="stv-intro-title">Ordering is our job. <em>Compounding</em> stays with the pharmacy.</h2>
        <p>ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in.</p>
        <Button href="#roles" tone="ink">Who does what</Button>
        <dl className="stv-facts">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </div>
    </section>

    <section id="examples" className="stv-section" aria-labelledby="stv-examples-title">
      <div className="stv-container">
        <div className="stv-heading">
          <div><Label>Examples from the catalog</Label><h2 id="stv-examples-title">A few of the things practices order.</h2></div>
          <div><p>Examples, not a shop. Items are ordered by practices through their account and dispensed by a partner pharmacy. No prices are shown here.</p></div>
        </div>
        <Examples reduced={reduced} />
        <p className="stv-fineprint">Examples only. Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="roles" className="stv-band-wrap" aria-labelledby="stv-roles-title">
      <div className="stv-container">
        <div className="stv-band">
          <span className="stv-band-shape stv-band-shape-a" aria-hidden="true" /><span className="stv-band-shape stv-band-shape-b" aria-hidden="true" />
          <p className="stv-chip">Who does what</p>
          <div className="stv-band-head">
            <h2 id="stv-roles-title">Not a pharmacy. Not a prescriber. <em>The platform between them.</em></h2>
            <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
          </div>
          <div className="stv-roles">
            <article><span className="stv-role-icon"><Stethoscope size={20} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
            <article className="stv-role-us"><span className="stv-role-icon"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
            <article><span className="stv-role-icon"><ShieldCheck size={20} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
          </div>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="stv-section" aria-labelledby="stv-how-title">
      <div className="stv-container">
        <div className="stv-heading">
          <div><Label>How it works</Label><h2 id="stv-how-title">From your practice to your patient’s door.</h2></div>
          <div><p>Five steps, one list. Nothing leaves the platform between the prescription and the delivery.</p></div>
        </div>
        <ol className="stv-steps">
          {steps.map((item, index) => <li key={item.title}><span className="stv-step-number" aria-hidden="true">{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}
        </ol>
      </div>
    </section>

    <section id="features" className="stv-section" aria-labelledby="stv-features-title">
      <div className="stv-container">
        <div className="stv-heading">
          <div><Label>What the account does</Label><h2 id="stv-features-title">The small jobs, taken off the front desk.</h2></div>
          <div><p>Patient prescriptions and office-use stock, from the first search to the patient’s door, in one account.</p></div>
        </div>
        <ul className="stv-features">
          {features.map(item => <li key={item.title}><span className="stv-feature-icon"><item.icon size={19} strokeWidth={1.7} aria-hidden="true" /></span><h3>{item.title}</h3><p>{item.text}</p></li>)}
        </ul>
      </div>
    </section>

    <section id="sourcing" className="stv-section" aria-labelledby="stv-sourcing-title">
      <div className="stv-container">
        <div className="stv-heading">
          <div><Label>503A &amp; 503B</Label><h2 id="stv-sourcing-title">503A for your patients. <em>503B for your practice.</em></h2></div>
          <div><p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</p></div>
        </div>
        <div className="stv-carts">
          <article className="stv-cart">
            <span className="stv-cart-art" aria-hidden="true"><i /><Vessel kind="vial" className="stv-vessel-clay" /></span>
            <p className="stv-cart-tag"><UserRound size={14} aria-hidden="true" />503A · Patient cart</p>
            <h3>Personalized prescriptions for individual patients</h3>
            <dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div></dl>
            <a className="stv-textlink" href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>
          <span className="stv-cart-rule" aria-hidden="true"><span>Kept separate</span></span>
          <article className="stv-cart stv-cart-b">
            <span className="stv-cart-art" aria-hidden="true"><i /><Vessel kind="jar" /><Vessel kind="jar" className="stv-vessel-dark" /><Vessel kind="jar" /></span>
            <p className="stv-cart-tag"><Building2 size={14} aria-hidden="true" />503B · Office cart</p>
            <h3>Office-use products for your practice</h3>
            <dl><div><dt>For</dt><dd>In-office care</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice</dd></div></dl>
            <a className="stv-textlink" href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>
        </div>
        <p className="stv-fineprint">503B office-use ordering opens after the clinic enrolls with that facility. Controlled substances are available to prescribers with a DEA registration.</p>
      </div>
    </section>

    <section id="specialties" className="stv-section" aria-labelledby="stv-specialty-title">
      <div className="stv-container">
        <div className="stv-heading">
          <div><Label>Specialties</Label><h2 id="stv-specialty-title">Five specialties. One catalog.</h2></div>
          <div><p>Compounded medication ordering for a wide range of specialties.</p><a className="stv-textlink" href="?view=sales-catalog">Browse the catalog <ArrowRight size={15} aria-hidden="true" /></a></div>
        </div>
        <ul className="stv-specialties">
          {specialties.map(item => <li key={item.title}><a href={item.href}>
            <span className="stv-specialty-art" aria-hidden="true"><Vessel kind={item.vessel} /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <span className="stv-specialty-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
          </a></li>)}
        </ul>
        <p className="stv-fineprint">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="coverage" className="stv-section" aria-labelledby="stv-coverage-title">
      <div className="stv-container">
        <div className="stv-heading">
          <div><Label>Coverage</Label><h2 id="stv-coverage-title">Your patient’s state decides what you see.</h2></div>
          <div><p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p></div>
        </div>
        <div className="stv-coverage"><LandingCoverage /></div>
        <p className="stv-fineprint">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="stv-section" aria-labelledby="stv-trust-title">
      <div className="stv-container stv-trust">
        <div className="stv-trust-copy">
          <Label>The network</Label>
          <h2 id="stv-trust-title">Every order is filled by an independently licensed pharmacy.</h2>
          <ul className="stv-ticks">
            <li><Check size={16} aria-hidden="true" />Each partner reviews every prescription and is responsible for its own compliance</li>
            <li><Check size={16} aria-hidden="true" />The catalog only shows pharmacies licensed to ship to the patient’s state</li>
            <li><Check size={16} aria-hidden="true" />503A and 503B orders kept in separate carts and records</li>
          </ul>
          <div className="stv-legit"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p>ScriptLinkRx is LegitScript certified.</p></div>
        </div>
        <div className="stv-trust-logos">
          <ul aria-label="Selected partner pharmacies">{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
          <p className="stv-fineprint">Selected network partners. Logos and trademarks belong to their respective owners.</p>
        </div>
      </div>
    </section>

    <section id="resources" className="stv-section" aria-labelledby="stv-resources-title">
      <div className="stv-container">
        <div className="stv-library">
          <div className="stv-library-head">
            <p className="stv-chip">Resources &amp; guides</p>
            <h2 id="stv-resources-title">Read up before <em>the first order.</em></h2>
            <p>Written for licensed healthcare providers. Educational, not medical advice.</p>
          </div>
          <ul className="stv-guides">
            {guides.map(item => <li key={item.title}><a href={item.href}>
              <GuideArt kind={item.art} />
              <span className="stv-guide-tag">Guide · {item.tag}</span>
              <h3>{item.title}</h3>
              <span className="stv-guide-more">Read the guide <ArrowUpRight size={15} aria-hidden="true" /></span>
            </a></li>)}
          </ul>
          <Button href={`${SITE}/blog`} tone="cream">All guides for clinics</Button>
        </div>
      </div>
    </section>

    <section id="faq" className="stv-section stv-faq" aria-labelledby="stv-faq-title">
      <div className="stv-container stv-faq-inner">
        <Label>FAQ</Label>
        <h2 id="stv-faq-title">Fair questions,<br /><em>straight answers.</em></h2>
        <div className="stv-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`stv-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{item.q}</span><i aria-hidden="true" /></button></h3>
            <div id={`stv-faq-${index}`} className="stv-faq-answer" role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
        <div className="stv-contact">
          <p><strong>Still not sure which door is yours?</strong>Ask us at hello@scriptlinkrx.com, or book a demo and bring your questions.</p>
          <div>
            <Button href="mailto:hello@scriptlinkrx.com" tone="ink" small icon={Mail}>Email us</Button>
            <Button href="?view=request-demo" tone="line" small>Book a demo</Button>
          </div>
        </div>
      </div>
    </section>

    <section id="cta" className="stv-closing" aria-labelledby="stv-closing-title">
      <div className="stv-container">
        <div className="stv-closing-card">
          <span className="stv-closing-shape stv-closing-shape-a" aria-hidden="true" /><span className="stv-closing-shape stv-closing-shape-b" aria-hidden="true" />
          <p className="stv-chip">Ready when you are</p>
          <h2 id="stv-closing-title">Seventeen pharmacies. <em>One front door.</em></h2>
          <div className="stv-actions">
            <Button href="?view=request-demo" tone="cream" trailing>Book a demo</Button>
            <Button href="?view=register" tone="ghost">Open an account</Button>
            <Button href="?view=login" tone="ghost">Log in</Button>
          </div>
          <Next>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Next>
        </div>
      </div>
    </section>

    <footer className="stv-footer">
      <div className="stv-container">
        <p className="stv-footer-legal"><ShieldCheck size={18} aria-hidden="true" /><span><strong>ScriptLinkRx is not a pharmacy and not a prescriber.</strong> It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</span></p>
        <div className="stv-footer-top">
          <div className="stv-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
          {footerGroups.map(group => <div key={group.label} className="stv-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="stv-footer-line" aria-hidden="true">One front door, <em>seventeen pharmacies.</em></p>
        <div className="stv-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
