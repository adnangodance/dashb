import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as KeyEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronDown, ClipboardList, CreditCard, FileText, FolderLock, Hash, Link2, MapPin, Menu, Package, PenLine, Pill, Printer, RefreshCw, Search, Send, ShieldCheck, Sparkles, Stethoscope, Truck, UserRound, Users, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource-variable/newsreader/wght-italic.css";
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
import "./LandingSuperhuman.css";

// Laid out after superhuman.com as read on 8 December 2026: warm paper neutrals (#fcfaf7, #f2f0eb), near-black
// ink, light variable-weight headlines whose second clause fades to 60%, a deep indigo (#1b1938) action button
// with a swirling aurora chip, glass cards over a dark tonal stage, drifting "fireflies" and bento tiles.
// The bento is this page's centrepiece: ten tiles, each one true number with an illustration that draws
// exactly that many things. Copy and figures follow the other versions. Names and orders in mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const navigation = [
  { label: "Platform", href: "#numbers" },
  { label: "Features", href: "#features" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

// The 17 partner pharmacies listed on scriptlinkrx.com/pharmacies, placed on a ring around one login.
const network: { name: string; logo?: string; initials?: string }[] = [
  { name: "1st Choice Compounding", logo: firstChoice }, { name: "Carie Boyd", initials: "CB" }, { name: "DCA Pharmacy", logo: dca },
  { name: "Emerald Pharmacy", initials: "EM" }, { name: "Galleria Medical", initials: "GM" }, { name: "National Health RX", logo: national },
  { name: "Optimal Balance", logo: optimal }, { name: "Pharmko", logo: pharmko }, { name: "Precision Compounding", logo: precision },
  { name: "Precision Fulfillment", initials: "PF" }, { name: "Rush Pharmacy FL", logo: rush }, { name: "Rush Pharmacy TX", logo: rush },
  { name: "Spring Creek", logo: springCreek }, { name: "Striker Pharmacy", logo: striker }, { name: "Thesis Pharmacy", logo: thesis },
  { name: "VIOS Pharmacy", logo: vios }, { name: "Wells Pharmacy", logo: wells },
];
const ring = network.map((item, index) => {
  const angle = ((-90 + index * (360 / network.length)) * Math.PI) / 180;
  return { ...item, x: Number((50 + 42 * Math.cos(angle)).toFixed(2)), y: Number((50 + 38 * Math.sin(angle)).toFixed(2)) };
});

// A tile-grid map: 50 states and DC, one square each (column, row on a 12 by 8 grid).
const usTiles = "AK 0 0,ME 11 0,WI 6 1,VT 10 1,NH 11 1,WA 1 2,ID 2 2,MT 3 2,ND 4 2,MN 5 2,IL 6 2,MI 7 2,NY 9 2,MA 10 2,OR 1 3,NV 2 3,WY 3 3,SD 4 3,IA 5 3,IN 6 3,OH 7 3,PA 8 3,NJ 9 3,CT 10 3,RI 11 3,CA 1 4,UT 2 4,CO 3 4,NE 4 4,MO 5 4,KY 6 4,WV 7 4,VA 8 4,MD 9 4,DE 10 4,AZ 2 5,NM 3 5,KS 4 5,AR 5 5,TN 6 5,NC 7 5,SC 8 5,DC 9 5,OK 4 6,LA 5 6,MS 6 6,AL 7 6,GA 8 6,HI 0 7,TX 4 7,FL 9 7"
  .split(",").map(entry => { const [id, col, row] = entry.split(" "); return { id, col: Number(col), row: Number(row) }; });

const specialties = ["Hormone therapy", "Weight management", "Sexual health", "Hair & skin", "General health & wellness"];

type Tile = { id: string; value: string; unit: string; title: string; text: string; drawn: string; span: number; href: string; link: string };
const tiles: Tile[] = [
  { id: "network", value: "17", unit: "partner pharmacies", title: "Every partner pharmacy behind one account", text: "Licensed 503A pharmacies and FDA-registered 503B outsourcing facilities, ordered from the same login and the same catalog.", drawn: "17 pharmacy nodes", span: 7, href: "#partners", link: "Meet the network" },
  { id: "states", value: "50", unit: "states and DC", title: "Shown only where it can lawfully ship", text: "Partners hold licenses in all 50 states and DC. Pick the patient and the catalog filters to their state.", drawn: "51 tiles, one per state and DC", span: 5, href: "#coverage", link: "See coverage" },
  { id: "catalog", value: "5,000+", unit: "product SKUs", title: "Search one catalog, not seventeen portals", text: "Products from every partner pharmacy in one searchable catalog, each with its price shown before you order.", drawn: "5,000 dots, one per SKU", span: 4, href: "?view=sales-catalog", link: "View the catalog" },
  { id: "login", value: "1", unit: "login", title: "Sign in once for the whole network", text: "17 pharmacies, 1 login, 1 workflow. No password spreadsheet, no portal per pharmacy.", drawn: "1 sign-in form", span: 4, href: "?view=register", link: "Get started" },
  { id: "fax", value: "0", unit: "faxes", title: "Send the order without paperwork", text: "Build the order with prescriber, patient and product in the portal, then send it. No paperwork, no faxes.", drawn: "0 pages in the fax tray", span: 4, href: "#features", link: "How ordering works" },
  { id: "paths", value: "2", unit: "ordering paths", title: "Patient prescriptions and office stock, side by side", text: "503A for one named patient. 503B office-use stock after you enroll with the facility. Separate carts, one account.", drawn: "2 lanes, 503A and 503B", span: 7, href: "#sourcing", link: "Compare 503A and 503B" },
  { id: "parties", value: "3", unit: "parties, three jobs", title: "Everyone keeps their own responsibility", text: "Your practice prescribes. ScriptLinkRx connects. A licensed pharmacy reviews, compounds and dispenses.", drawn: "3 nodes", span: 5, href: "#roles", link: "Who does what" },
  { id: "clinics", value: "1,250+", unit: "clinics", title: "Built for the practices already ordering", text: "Clinics, med spas, men’s health practices and telehealth companies use one account for compounding orders.", drawn: "1,250 dots, one per clinic", span: 5, href: "?view=request-demo", link: "Book a demo" },
  { id: "pay", value: "2", unit: "ways to pay", title: "Choose who pays at checkout", text: "Pay as the clinic and bill the patient yourself, or send a secure payment link.", drawn: "2 options", span: 3, href: "#features", link: "Payments" },
  { id: "specialties", value: "5", unit: "specialties", title: "One catalog across your specialties", text: "Compounded medication ordering for hormone, weight, sexual health, hair and skin, and wellness practices.", drawn: "5 chips", span: 4, href: "?view=sales-catalog", link: "Browse by specialty" },
];

type Feature = { icon: LucideIcon; tone: string; title: string; text: string };
const featureTabs: { label: string; items: Feature[] }[] = [
  { label: "Featured", items: [
    { icon: Users, tone: "purple", title: "Order from 17 pharmacies with one login", text: "Every partner sits behind the same account, catalog and order workflow." },
    { icon: MapPin, tone: "green", title: "See only what can ship with state filtering", text: "Pick the patient and the catalog only shows pharmacies licensed for their state." },
    { icon: Search, tone: "blue", title: "Know the price first with pharmacy pricing", text: "Each pharmacy’s price is on the product before the order is placed." },
    { icon: CreditCard, tone: "orange", title: "Choose who pays at checkout", text: "Clinic-pay and bill the patient yourself, or send a secure patient link." },
    { icon: Truck, tone: "multi", title: "Follow every order with live tracking", text: "Review, compounding and shipment in one list, pushed to your dashboard." },
    { icon: FolderLock, tone: "purple", title: "Keep the paper trail with order records", text: "Records retained per patient and per business for audits and board inquiries." },
  ] },
  { label: "Prescribe", items: [
    { icon: PenLine, tone: "purple", title: "Prescribe in the portal with e-prescribing", text: "Prescriber, patient and product on one order, signed by a licensed prescriber." },
    { icon: ShieldCheck, tone: "green", title: "Order controlled substances the right way", text: "For prescribers with a DEA registration; the order page names the pharmacy to send the prescription to." },
    { icon: Package, tone: "orange", title: "Stock the office with 503B ordering", text: "Office-use products from FDA-registered outsourcing facilities, after you enroll with that facility." },
  ] },
  { label: "Pay", items: [
    { icon: Building2, tone: "purple", title: "Pay as the clinic", text: "Pay for the order as the clinic and bill the patient yourself." },
    { icon: Link2, tone: "blue", title: "Send a secure payment link", text: "Let the patient pay directly through a secure link." },
    { icon: FileText, tone: "green", title: "Keep receipts with the order", text: "Every receipt sits next to the order it belongs to." },
  ] },
  { label: "Track", items: [
    { icon: ClipboardList, tone: "purple", title: "One list from review to delivery", text: "Pharmacy review, compounding and shipment, in one list." },
    { icon: Truck, tone: "orange", title: "Ship to the clinic or the patient", text: "Delivered to your practice or straight to the patient’s door." },
    { icon: RefreshCw, tone: "green", title: "Follow-up that sends itself", text: "Delivery confirmations and refill reminders go out automatically." },
  ] },
  { label: "Records", items: [
    { icon: FolderLock, tone: "purple", title: "Directions, notes and the reason to compound", text: "Clinical notes, prescription records, receipts and order history in one place." },
    { icon: Pill, tone: "blue", title: "503A and 503B kept apart", text: "Patient prescriptions and office-use orders keep separate carts and records." },
    { icon: RefreshCw, tone: "multi", title: "Refills from the same record", text: "Refills are managed from the same patient record." },
  ] },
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
  { label: "Platform", links: [{ label: "The numbers", href: "#numbers" }, { label: "Features", href: "#features" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

const fireflies = [[8, 22, 0, 1], [16, 70, 1.4, .7], [24, 38, 2.6, 1.2], [33, 84, .8, .8], [41, 14, 3.2, 1], [52, 62, 1.9, .6], [60, 30, .4, 1.3], [67, 78, 2.9, .9], [74, 18, 1.1, .7], [82, 54, 3.6, 1.1], [90, 34, .2, .8], [95, 74, 2.2, 1], [12, 48, 3.9, .6], [46, 44, 4.4, .9], [86, 88, 1.6, .7], [28, 10, 4.8, .8]];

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

// True while the element is on screen and the tab is visible; loops and timers wait for it.
function useLive<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setLive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [threshold]);
  return [ref, live] as const;
}

/* ---------- Small parts ---------- */

function Brand({ invert = false }: { invert?: boolean }) {
  return <a className="shm-brand" data-invert={invert || undefined} href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /><span>ScriptLinkRx</span></a>;
}

// The indigo action with a swirling aurora chip, after the reference's primary button.
function HeroButton({ href, children }: { href: string; children: ReactNode }) {
  return <a className="shm-hero-button" href={href}><span>{children}</span><span className="shm-aurora" aria-hidden="true"><ArrowRight size={17} /></span></a>;
}

function Kicker({ icon: Icon, tone = "multi", children }: { icon: LucideIcon; tone?: string; children: ReactNode }) {
  return <p className="shm-kicker"><span className="shm-glyph" data-tone={tone}><Icon size={13} strokeWidth={2.2} aria-hidden="true" /></span>{children}</p>;
}

// Two-tone headline: the benefit in full ink, the rest faded.
function Title({ id, lead, faded, level = 2 }: { id: string; lead: ReactNode; faded: ReactNode; level?: 1 | 2 }) {
  const content = <><span>{lead}</span> <span className="shm-faded">{faded}</span></>;
  return level === 1 ? <h1 id={id} className="shm-title shm-title-hero">{content}</h1> : <h2 id={id} className="shm-title">{content}</h2>;
}

/* ---------- Hero stage (illustrative) ---------- */

const statuses = ["Pharmacy review", "Compounding", "Shipped", "Delivered"];
const tones = ["wait", "work", "ship", "done"];

function HeroStage({ step }: { step: number }) {
  const rows = [
    { who: "Example Patient A", what: "Testosterone Cypionate", logo: rush, status: statuses[step], tone: tones[step], current: true },
    { who: "Example Patient B", what: "NAD+ Injection", logo: pharmko, status: "Compounding", tone: "work" },
    { who: "Practice stock", what: "Office-use order · 503B", status: "Delivered", tone: "done" },
    { who: "Example Patient C", what: "Sermorelin", logo: striker, status: "Shipped", tone: "ship" },
    { who: "Example Patient D", what: "Glutathione", logo: wells, status: "Payment link sent", tone: "wait" },
    { who: "Example Patient E", what: "Refill · NAD+ Injection", logo: pharmko, status: "Refill reminder sent", tone: "done" },
  ];
  const side: [LucideIcon, string][] = [[ClipboardList, "Orders"], [Pill, "Catalog"], [Users, "Patients"], [Building2, "Pharmacies"], [FolderLock, "Records"]];
  return <div className="shm-stage-inner" aria-hidden="true">
    <div className="shm-fireflies">{fireflies.map(([x, y, delay, size], index) => <i key={index} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-delay}s`, "--s": size } as CSSProperties} />)}</div>
    <div className="shm-win shm-pop" style={{ "--n": 0 } as CSSProperties}>
      <p className="shm-win-bar"><i /><i /><i /><span>Orders</span></p>
      <div className="shm-win-body">
        <ul className="shm-win-side">{side.map(([Icon, label]) => <li key={label} data-on={label === "Orders" || undefined}><Icon size={14} strokeWidth={1.8} />{label}</li>)}</ul>
        <div className="shm-win-main">
          <p className="shm-win-tabs"><span data-on="true">Open</span><span>Shipped</span><span>Delivered</span><span>503B</span></p>
          <ul className="shm-rows">{rows.map(row => <li key={row.who} data-current={row.current || undefined}>
            <span className="shm-avatar">{row.logo ? <img src={row.logo} alt="" /> : <Building2 size={13} />}</span>
            <span className="shm-row-text"><b>{row.who}</b><small>{row.what}</small></span>
            <em data-tone={row.tone} key={row.status}>{row.status}</em>
          </li>)}</ul>
        </div>
      </div>
    </div>
    <div className="shm-glass shm-track shm-pop" style={{ "--n": 2 } as CSSProperties}>
      <p className="shm-glass-head"><Truck size={14} />Example Patient A<span>Live</span></p>
      <ol>{statuses.map((label, index) => <li key={label} data-done={index < step || undefined} data-now={index === step || undefined}><i>{index < step ? <Check size={10} strokeWidth={3} /> : null}</i>{label}</li>)}</ol>
      <p className="shm-glass-foot"><MapPin size={13} />Ships to Austin, TX</p>
    </div>
    <p className="shm-chip shm-chip-a shm-pop" style={{ "--n": 3 } as CSSProperties}><MapPin size={14} />Catalog filtered to Texas</p>
    <p className="shm-chip shm-chip-b shm-pop" style={{ "--n": 4 } as CSSProperties}><PenLine size={14} />Prescriber signed and sent</p>
    <p className="shm-chip shm-chip-c shm-pop" style={{ "--n": 5 } as CSSProperties}><CreditCard size={14} />Clinic pays · receipt kept</p>
  </div>;
}

/* ---------- Bento illustrations: each draws exactly its number ---------- */

function TileArt({ id }: { id: string }) {
  const logo = <img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" />;
  if (id === "network") return <div className="shm-art shm-art-network">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none">{ring.map(node => <line key={node.name} x1="50" y1="50" x2={node.x} y2={node.y} />)}</svg>
    {ring.map((node, index) => <span key={`p-${node.name}`} className="shm-packet" style={{ "--x": `${node.x}%`, "--y": `${node.y}%`, animationDelay: `${(index * -4.2) / ring.length}s` } as CSSProperties} />)}
    {ring.map((node, index) => <span key={node.name} className="shm-node" title={node.name} style={{ left: `${node.x}%`, top: `${node.y}%`, "--i": index } as CSSProperties}>{node.logo ? <img src={node.logo} alt="" /> : <em>{node.initials}</em>}</span>)}
    <span className="shm-hub">{logo}ScriptLinkRx</span>
  </div>;
  if (id === "states") return <div className="shm-art shm-art-states">
    <div className="shm-us">{usTiles.map(tile => <i key={tile.id} data-id={tile.id} style={{ gridColumn: tile.col + 1, gridRow: tile.row + 1, "--d": tile.col + tile.row } as CSSProperties}>{tile.id}</i>)}</div>
    <p className="shm-us-pick"><MapPin size={13} />Patient in TX · licensed partners shown</p>
  </div>;
  if (id === "catalog") return <div className="shm-art shm-art-catalog">
    <p className="shm-search"><Search size={14} /><span className="shm-type">Testosterone Cyp</span><i className="shm-caret" /></p>
    <div className="shm-dots shm-dots-5000"><span className="shm-lens" /></div>
  </div>;
  if (id === "login") return <div className="shm-art shm-art-login">
    <div className="shm-login">
      <p className="shm-login-brand">{logo}Log in to ScriptLinkRx</p>
      <span className="shm-field"><small>Email</small>frontdesk@example.clinic</span>
      <span className="shm-field"><small>Password</small><b className="shm-pw">••••••••••</b></span>
      <span className="shm-login-button">Log in</span>
    </div>
    <p className="shm-login-ok"><Check size={13} strokeWidth={2.6} />17 pharmacies, 1 catalog</p>
  </div>;
  if (id === "fax") return <div className="shm-art shm-art-fax">
    <div className="shm-fax"><Printer size={22} strokeWidth={1.5} /><span>Fax tray</span><b>0 pages</b></div>
    <div className="shm-sent"><Send size={14} /><span>Order sent in the portal</span><Check size={14} strokeWidth={2.6} /></div>
  </div>;
  if (id === "paths") return <div className="shm-art shm-art-paths">
    <span className="shm-paths-hub">{logo}One account</span>
    <div className="shm-lanes">
      <div className="shm-lane"><b>503A</b><span className="shm-rail"><i /></span><span className="shm-lane-end"><UserRound size={14} />One named patient</span></div>
      <div className="shm-lane" data-lane="b"><b>503B</b><span className="shm-rail"><i /></span><span className="shm-lane-end"><Building2 size={14} />Office-use stock</span></div>
    </div>
  </div>;
  if (id === "parties") return <div className="shm-art shm-art-parties">
    <ol>
      <li><span><Stethoscope size={18} /></span><b>Your practice</b><small>Prescribes</small></li>
      <li data-us="true"><span>{logo}</span><b>ScriptLinkRx</b><small>Connects</small></li>
      <li><span><ShieldCheck size={18} /></span><b>Pharmacy</b><small>Compounds</small></li>
    </ol>
  </div>;
  if (id === "clinics") return <div className="shm-art shm-art-clinics">
    <div className="shm-dots shm-dots-1250"><span className="shm-dots-glow" /></div>
    <ul className="shm-kinds">{["Clinics", "Med spas", "Men’s health", "Telehealth"].map((kind, index) => <li key={kind} style={{ "--i": index } as CSSProperties}>{kind}</li>)}</ul>
  </div>;
  if (id === "pay") return <div className="shm-art shm-art-pay">
    <span className="shm-switch"><i /><b>Clinic pays</b><b>Patient link</b></span>
    <span className="shm-pay-card"><span><Building2 size={15} />You bill the patient</span><span><Link2 size={15} />Patient pays by link</span></span>
  </div>;
  return <ul className="shm-art shm-art-spec">{specialties.map((item, index) => <li key={item} style={{ "--i": index } as CSSProperties}><i />{item}</li>)}</ul>;
}

function BentoTile({ tile }: { tile: Tile }) {
  const [ref, live] = useLive<HTMLElement>(0.2);
  return <article ref={ref} className={`shm-tile shm-tile-${tile.id}`} data-span={tile.span} data-live={live} aria-labelledby={`shm-tile-${tile.id}`}>
    <div className="shm-tile-art" aria-hidden="true"><TileArt id={tile.id} /></div>
    <div className="shm-tile-copy">
      <p className="shm-number"><strong>{tile.value}</strong><span>{tile.unit}</span></p>
      <h3 id={`shm-tile-${tile.id}`}>{tile.title}</h3>
      <p>{tile.text}</p>
      <div className="shm-tile-foot">
        <span className="shm-drawn"><Hash size={12} aria-hidden="true" />Drawn: {tile.drawn}</span>
        <a href={tile.href}>{tile.link}<ArrowRight size={14} aria-hidden="true" /></a>
      </div>
    </div>
  </article>;
}

/* ---------- Page ---------- */

export function SuperhumanLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [heroRef, heroLive] = useLive<HTMLElement>(0.1);
  const [step, setStep] = useState(1);
  const [tab, setTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [open, setOpen] = useState<number | null>(0);
  const [closingRef, closingLive] = useLive<HTMLElement>(0.1);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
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

  // The first order in the hero walks through its statuses while the hero is on screen.
  useEffect(() => {
    if (reduced || !heroLive) return;
    const timer = window.setInterval(() => setStep(current => (current + 1) % statuses.length), 2600);
    return () => window.clearInterval(timer);
  }, [reduced, heroLive]);

  const onTabKey = (event: KeyEvent<HTMLDivElement>) => {
    const last = featureTabs.length - 1;
    const next = event.key === "ArrowRight" ? (tab === last ? 0 : tab + 1) : event.key === "ArrowLeft" ? (tab === 0 ? last : tab - 1) : event.key === "Home" ? 0 : event.key === "End" ? last : null;
    if (next === null) return;
    event.preventDefault();
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return <>
    <header className="shm-header" data-scrolled={scrolled || menuOpen}>
      <div className="shm-container shm-header-row">
        <Brand />
        <nav className="shm-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="shm-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="shm-link-button shm-header-login" href="?view=login">Log in</a>
          <a className="shm-button shm-button-indigo shm-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="shm-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="shm-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="shm-mobile-nav" className="shm-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="shm-button shm-button-indigo" href="?view=request-demo">Book a demo</a>
        <a className="shm-button shm-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section ref={heroRef} id="hero" className="shm-hero" data-live={heroLive} aria-labelledby="shm-hero-title">
      <div className="shm-container shm-hero-copy">
        <a className="shm-announce" href="#coverage"><span className="shm-announce-dot" aria-hidden="true" />17 partner pharmacies · all 50 states and DC<ArrowRight size={14} aria-hidden="true" /></a>
        <Title id="shm-hero-title" level={1} lead="Every partner pharmacy," faded="one login away" />
        <p className="shm-lede">Order 503A patient prescriptions and 503B office-use stock from 17 licensed pharmacies, in one catalog that already knows your patient’s state.</p>
        <div className="shm-actions">
          <HeroButton href="?view=request-demo">Book a demo</HeroButton>
          <a className="shm-button shm-button-line shm-button-tall" href="?view=register">Get started</a>
        </div>
        <p className="shm-for">For clinics, med spas, men’s health and telehealth practices</p>
      </div>
      <div className="shm-container">
        <figure className="shm-stage" aria-label="Illustrative preview: an order moving from pharmacy review to delivery in the ScriptLinkRx orders list">
          <HeroStage step={reduced ? 1 : step} />
        </figure>
        <p className="shm-note shm-note-center">Illustrative preview. Patients and orders are fictional.</p>
      </div>
    </section>

    <section id="partners" className="shm-logos" aria-labelledby="shm-logos-title">
      <div className="shm-container">
        <p id="shm-logos-title">Every order is filled by an independently licensed partner pharmacy</p>
        <ul>{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        <p className="shm-note">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section id="numbers" className="shm-section" aria-labelledby="shm-numbers-title">
      <div className="shm-container">
        <div className="shm-head">
          <div>
            <Kicker icon={Sparkles}>The platform in numbers</Kicker>
            <Title id="shm-numbers-title" lead="Order from 17 pharmacies" faded="with one login and one catalog" />
          </div>
          <div className="shm-head-side">
            <p>Ten facts about how ScriptLinkRx works, each with its number. Every illustration draws exactly what it counts: 17 nodes, 51 map tiles, 5,000 dots.</p>
            <div className="shm-actions shm-actions-left"><HeroButton href="?view=request-demo">Book a demo</HeroButton></div>
          </div>
        </div>
        <div className="shm-bento">{tiles.map(tile => <BentoTile key={tile.id} tile={tile} />)}</div>
        <p className="shm-note">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved. The sign-in, order and search details drawn in the tiles are illustrative.</p>
      </div>
    </section>

    <section id="features" className="shm-section shm-features" aria-labelledby="shm-features-title">
      <div className="shm-container">
        <div className="shm-head shm-head-center">
          <Kicker icon={ClipboardList} tone="purple">Ordering</Kicker>
          <Title id="shm-features-title" lead="Get the order right" faded="from the first search to the door" />
          <p>Prescribe, pay and follow up from the same account, whichever pharmacy fills the order.</p>
        </div>
        <div className="shm-tabs" role="tablist" aria-label="Feature groups" onKeyDown={onTabKey}>
          {featureTabs.map((item, index) => <button key={item.label} ref={element => { tabRefs.current[index] = element; }} id={`shm-tab-${index}`} type="button" role="tab" aria-selected={tab === index} aria-controls="shm-tab-panel" tabIndex={tab === index ? 0 : -1} onClick={() => setTab(index)}>{item.label}</button>)}
        </div>
        <div id="shm-tab-panel" className="shm-feature-grid" role="tabpanel" aria-labelledby={`shm-tab-${tab}`} key={tab}>
          {featureTabs[tab].items.map((item, index) => <article key={item.title} style={{ "--i": index } as CSSProperties}>
            <span className="shm-glyph shm-glyph-lg" data-tone={item.tone}><item.icon size={18} strokeWidth={2} aria-hidden="true" /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section id="roles" className="shm-section shm-roles" aria-labelledby="shm-roles-title">
      <div className="shm-container">
        <h2 id="shm-roles-title" className="shm-statement">Not a pharmacy. Not a prescriber. <em>The platform between them.</em></h2>
        <p className="shm-statement-sub">ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
        <div className="shm-role-grid">
          <article><span className="shm-glyph shm-glyph-lg" data-tone="green"><Stethoscope size={18} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li><Check size={14} aria-hidden="true" />Selects patient and product</li><li><Check size={14} aria-hidden="true" />Prescribes and signs</li><li><Check size={14} aria-hidden="true" />Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="shm-role-us"><span className="shm-glyph shm-glyph-lg" data-tone="multi"><img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li><Check size={14} aria-hidden="true" />Filters the catalog by patient state</li><li><Check size={14} aria-hidden="true" />Routes the order to the pharmacy</li><li><Check size={14} aria-hidden="true" />Shows status, tracking and refills</li></ul></article>
          <article><span className="shm-glyph shm-glyph-lg" data-tone="orange"><ShieldCheck size={18} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li><Check size={14} aria-hidden="true" />Review every prescription</li><li><Check size={14} aria-hidden="true" />Compound and dispense</li><li><Check size={14} aria-hidden="true" />Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="sourcing" className="shm-section" aria-labelledby="shm-sourcing-title">
      <div className="shm-container">
        <div className="shm-head">
          <div><Kicker icon={Package} tone="orange">503A & 503B</Kicker><Title id="shm-sourcing-title" lead="Two ordering paths" faded="from one account" /></div>
          <div className="shm-head-side"><p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities.</p><p className="shm-guide-links"><a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowUpRight size={14} aria-hidden="true" /></a><a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowUpRight size={14} aria-hidden="true" /></a></p></div>
        </div>
        <div className="shm-paths">
          <article>
            <div className="shm-cart" aria-hidden="true"><p><UserRound size={14} />503A · Patient cart</p><dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div></dl></div>
            <h3>Personalized prescriptions for individual patients</h3><p>Compounded to one named patient’s prescription by a pharmacy licensed in their state.</p>
          </article>
          <article>
            <div className="shm-cart" data-tone="b" aria-hidden="true"><p><Building2 size={14} />503B · Office cart</p><dl><div><dt>For</dt><dd>In-office care</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice</dd></div></dl></div>
            <h3>Office-use products for your practice</h3><p>Compounded in batches and shipped to the practice, after the clinic enrolls with that facility.</p>
          </article>
          <article className="shm-paths-apart">
            <div className="shm-apart" aria-hidden="true">{["Separate carts", "Separate checkouts", "Separate records"].map(item => <span key={item}><Check size={14} strokeWidth={2.6} />{item}</span>)}</div>
            <h3>Kept apart by design</h3><p>Both paths run from one login, and neither mixes with the other. Controlled substances are available to prescribers with a DEA registration.</p>
          </article>
        </div>
      </div>
    </section>

    <section id="coverage" className="shm-section" aria-labelledby="shm-coverage-title">
      <div className="shm-container">
        <div className="shm-head">
          <div><Kicker icon={MapPin} tone="green">Coverage</Kicker><Title id="shm-coverage-title" lead="Licensed in all 50 states" faded="and DC" /></div>
          <div className="shm-head-side"><p>Your patient’s state decides what you see. Select a state to see how many partner pharmacies are licensed there.</p></div>
        </div>
        <div className="shm-coverage"><LandingCoverage /></div>
        <p className="shm-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="shm-trust" aria-labelledby="shm-trust-title">
      <div className="shm-container shm-trust-grid">
        <div className="shm-trust-copy">
          <Kicker icon={ShieldCheck} tone="green">Compliance</Kicker>
          <Title id="shm-trust-title" lead="Designed for practices," faded="built for compliance" />
          <p>Every order is filled by an independently licensed pharmacy or outsourcing facility. ScriptLinkRx is LegitScript certified.</p>
          <div className="shm-actions shm-actions-left"><a className="shm-button shm-button-white" href="?view=request-demo">Book a demo</a><a className="shm-link-button shm-link-light" href="#faq">Read the FAQ <ArrowRight size={14} aria-hidden="true" /></a></div>
        </div>
        <ul className="shm-trust-list">
          <li className="shm-trust-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><div><strong>LegitScript certified</strong><p>ScriptLinkRx holds LegitScript certification.</p></div></li>
          <li><ShieldCheck size={18} aria-hidden="true" /><div><strong>Independently licensed</strong><p>Each partner is responsible for its own compliance and reviews every prescription.</p></div></li>
          <li><MapPin size={18} aria-hidden="true" /><div><strong>Filtered by state</strong><p>The catalog only shows products from pharmacies licensed to ship to the patient’s state.</p></div></li>
          <li><FolderLock size={18} aria-hidden="true" /><div><strong>Kept for audits</strong><p>Directions, clinical notes, prescription records, receipts and order history, per patient and per business.</p></div></li>
        </ul>
        <p className="shm-trust-legal">Compounded medications are not FDA-approved. The FDA does not review them for safety, effectiveness or quality before they are dispensed.</p>
      </div>
    </section>

    <section id="start" className="shm-section" aria-labelledby="shm-start-title">
      <div className="shm-container">
        <div className="shm-head shm-head-center">
          <Kicker icon={ArrowRight} tone="blue">Getting started</Kicker>
          <Title id="shm-start-title" lead="Start ordering" faded="in three steps" />
        </div>
        <ol className="shm-steps">
          <li><span className="shm-step-number">01</span><h3>See it with your own workflow</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a href="?view=request-demo">Book a demo <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><span className="shm-step-number">02</span><h3>Add your business and prescriber details</h3><p>Register online and complete onboarding. Nothing to install.</p><a href="?view=register">Get started <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><span className="shm-step-number">03</span><h3>Order once your account is activated</h3><p>Patient prescriptions and office-use orders, from the same login.</p><a href="?view=sales-catalog">View the catalog <ArrowRight size={14} aria-hidden="true" /></a></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="shm-section" aria-labelledby="shm-faq-title">
      <div className="shm-container shm-faq">
        <div className="shm-faq-intro">
          <Kicker icon={FileText} tone="purple">FAQ</Kicker>
          <Title id="shm-faq-title" lead="Fair questions," faded="straight answers" />
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="shm-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" id={`shm-faq-q-${index}`} aria-expanded={open === index} aria-controls={`shm-faq-a-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`shm-faq-a-${index}`} role="region" aria-labelledby={`shm-faq-q-${index}`} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section ref={closingRef} id="cta" className="shm-closing" data-live={closingLive} aria-labelledby="shm-closing-title">
      <div className="shm-container">
        <div className="shm-closing-panel">
          <div className="shm-fireflies" aria-hidden="true">{fireflies.slice(0, 10).map(([x, y, delay, size], index) => <i key={index} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-delay}s`, "--s": size } as CSSProperties} />)}</div>
          <Title id="shm-closing-title" lead="Make compounding orders" faded="the simple part of your day" />
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
          <div className="shm-actions"><HeroButton href="?view=request-demo">Book a demo</HeroButton><a className="shm-button shm-button-glass shm-button-tall" href="?view=register">Get started</a></div>
        </div>
      </div>
    </section>

    <footer className="shm-footer">
      <div className="shm-container">
        <div className="shm-footer-top">
          <div className="shm-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><a href="?view=login">Log in</a></div>
          {footerGroups.map(group => <div key={group.label} className="shm-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="shm-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="shm-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
