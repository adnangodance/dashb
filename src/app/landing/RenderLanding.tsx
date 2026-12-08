import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, BadgeCheck, Building2, Check, ChevronRight, ClipboardList, CreditCard, FileCheck2, FileText, FolderLock, Link2, MapPin, Menu, Minus, Package, Pause, Pill, Play, Plus, Receipt, RefreshCw, ShieldCheck, Stethoscope, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingRender.css";

// Laid out after render.com: near-black page, white type, violet grain panels, 2px corners, hairline
// grids and monospace "deploy logs". The idea carried over is that an order is shown the way Render
// shows a deploy: a map of the pieces and a log that plays line by line. Copy and figures follow the
// live scriptlinkrx.com as used by the other versions. Names and orders in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

// The 17 partner pharmacies listed on scriptlinkrx.com/pharmacies.
const network = ["1st Choice Compounding", "Carie Boyd", "DCA Pharmacy", "Emerald Pharmacy", "Galleria Medical", "National Health RX", "Optimal Balance", "Pharmko", "Precision Compounding", "Precision Fulfillment", "Rush Pharmacy FL", "Rush Pharmacy TX", "Spring Creek", "Striker Pharmacy", "Thesis Pharmacy", "VIOS Pharmacy", "Wells Pharmacy"];

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Platform", href: "#platform" },
  { label: "Who does what", href: "#roles" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const audiences = ["clinics", "med spas", "men’s health practices", "telehealth companies"];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

// Hero board: the pieces of one order. `facility` stays idle because this order is patient-specific.
const nodes: { id: string; title: string; sub: string; icon: LucideIcon }[] = [
  { id: "patient", title: "Patient", sub: "Example Patient · TX", icon: UserRound },
  { id: "catalog", title: "Catalog", sub: "Filtered by state", icon: ClipboardList },
  { id: "prescription", title: "Prescription", sub: "Signed by prescriber", icon: Stethoscope },
  { id: "payment", title: "Payment", sub: "Clinic or patient link", icon: CreditCard },
  { id: "pharmacy", title: "503A pharmacy", sub: "Licensed in TX", icon: Pill },
  { id: "facility", title: "503B facility", sub: "Office-use cart", icon: Building2 },
  { id: "tracking", title: "Tracking", sub: "Live in dashboard", icon: Truck },
  { id: "refills", title: "Refills", sub: "Same patient record", icon: RefreshCw },
  { id: "records", title: "Records", sub: "Kept per patient", icon: FolderLock },
];

const log: { node: string; text: string }[] = [
  { node: "patient", text: "Patient selected · ships to Texas" },
  { node: "catalog", text: "Catalog filtered to pharmacies licensed in TX" },
  { node: "catalog", text: "Product added · pharmacy price shown" },
  { node: "prescription", text: "Prescription signed by the prescriber" },
  { node: "payment", text: "Checkout · clinic pays" },
  { node: "pharmacy", text: "Order sent to the pharmacy · no fax" },
  { node: "pharmacy", text: "Pharmacy review passed · compounding" },
  { node: "tracking", text: "Shipped · tracking pushed to dashboard" },
  { node: "refills", text: "Delivered · refill reminder scheduled" },
  { node: "records", text: "Order is complete · records retained" },
];
const LINE_MS = 1500;

const specialties = [
  { title: "Hormone Therapy", image: "hormone_therapy.png", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { title: "Weight Management", image: "weight_management.png", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { title: "Sexual Health", image: "sexual_health.png", href: `${SITE}/blog#sexual-wellness` },
  { title: "Hair & Skin", image: "hair_skin.png", href: `${SITE}/blog#skin-aesthetics` },
  { title: "General Health & Wellness", image: "general_health.png", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

const records: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: FolderLock, title: "Per patient and per business", text: "Records are retained for audit and board inquiries, next to the order they belong to." },
  { icon: FileText, title: "Directions and reason to compound", text: "Captured with the prescription, not in a separate file." },
  { icon: Stethoscope, title: "Clinical notes", text: "Kept on the patient record alongside the prescription records." },
  { icon: Receipt, title: "Receipts and order history", text: "Every order and payment stays with the patient it was for." },
  { icon: FileCheck2, title: "503A and 503B kept apart", text: "Patient-specific and office-use records are separate by design." },
  { icon: BadgeCheck, title: "Independently licensed fills", text: "Every order is filled by an independently licensed pharmacy or outsourcing facility." },
];

// Who does what. p = your practice, s = ScriptLinkRx, r = partner pharmacy.
const duties: { task: string; owner: "p" | "s" | "r" }[] = [
  { task: "Selects the patient and the product", owner: "p" },
  { task: "Prescribes and signs", owner: "p" },
  { task: "Chooses clinic-pay or patient-pay", owner: "p" },
  { task: "Filters the catalog by patient state", owner: "s" },
  { task: "Routes the order to the pharmacy", owner: "s" },
  { task: "Shows status, tracking and refills", owner: "s" },
  { task: "Reviews every prescription", owner: "r" },
  { task: "Compounds and dispenses", owner: "r" },
  { task: "Ships to the clinic or the patient", owner: "r" },
];

const diff: { sign: " " | "-" | "+"; text: string }[] = [
  { sign: " ", text: "pharmacies: 17" },
  { sign: "-", text: "logins: 17" },
  { sign: "+", text: "logins: 1" },
  { sign: "-", text: "workflows: 17" },
  { sign: "+", text: "workflows: 1" },
  { sign: "-", text: "platforms: multiple vendors" },
  { sign: "+", text: "platforms: 1" },
  { sign: "-", text: "overhead: high" },
  { sign: "+", text: "overhead: lower" },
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
  { label: "Platform", links: [{ label: "How it works", href: "#how-it-works" }, { label: "Features", href: "#platform" }, { label: "Records", href: "#records" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
  { label: "Legal", links: [{ label: "Privacy Policy", href: `${SITE}/privacy-policy` }, { label: "Terms and Services", href: `${SITE}/terms-and-services` }, { label: "Contact", href: "mailto:hello@scriptlinkrx.com" }] },
];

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

// True while the element is on screen and the tab is visible; timers wait for it.
function useOnScreen<T extends Element>(threshold = 0.3) {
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

function Brand() {
  return <a className="rn-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

// Section title that arrives word by word, tinted on the way in, the way Render's headings do.
function Title({ id, children, as: Tag = "h2" }: { id: string; children: string; as?: "h2" | "h3" }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setSeen(true); observer.disconnect(); } }, { threshold: 0.4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const words = children.split(" ");
  return <Tag ref={ref} id={id} className="rn-title" data-seen={seen}>
    {words.map((word, index) => <span key={index} style={{ "--rn-i": index } as CSSProperties}>{word}{index < words.length - 1 ? " " : ""}</span>)}
  </Tag>;
}

function Section({ id, labelledBy, className = "", children }: { id: string; labelledBy: string; className?: string; children: ReactNode }) {
  return <section id={id} className={`rn-section ${className}`} aria-labelledby={labelledBy}><div className="rn-container">{children}</div></section>;
}

// Hero: one order shown as a map of its pieces and a log that plays line by line. Illustrative only.
function OrderBoard({ reduced }: { reduced: boolean }) {
  const [line, setLine] = useState(reduced ? log.length - 1 : 0);
  const [paused, setPaused] = useState(false);
  const [ref, active] = useOnScreen<HTMLElement>(0.25);
  const last = log.length - 1;

  useEffect(() => {
    if (reduced || paused || !active) return;
    const timer = window.setTimeout(() => setLine(current => current === last ? 0 : current + 1), line === last ? 3600 : LINE_MS);
    return () => window.clearTimeout(timer);
  }, [line, reduced, paused, active, last]);

  const currentNode = log[line].node;
  const doneNodes = new Set(log.slice(0, line + 1).map(item => item.node));
  const state = (id: string) => id === "facility" ? "idle" : line === last ? "done" : id === currentNode ? "current" : doneNodes.has(id) ? "done" : "pending";

  return <figure ref={ref} className="rn-board" aria-label="Illustrative preview: one order moving through ScriptLinkRx">
    <p className="rn-crumb"><Building2 size={14} aria-hidden="true" />Example Clinic<ChevronRight size={13} aria-hidden="true" /><Package size={14} aria-hidden="true" />Order · 503A patient-specific<span>Illustrative</span></p>
    <div className="rn-board-inner">
      <div className="rn-board-map">
        <ul className="rn-nodes">
          {nodes.map(node => {
            const status = state(node.id);
            return <li key={node.id} data-state={status}>
              <node.icon size={17} strokeWidth={1.6} aria-hidden="true" />
              <div><strong>{node.title}</strong><small>{node.sub}</small></div>
              {status === "done" && <span className="rn-live"><Check size={12} aria-hidden="true" />Done</span>}
              {status === "current" && <span className="rn-live rn-live-now"><i aria-hidden="true" />Now</span>}
              {status === "idle" && <span className="rn-live rn-live-idle">Not in this order</span>}
            </li>;
          })}
        </ul>
      </div>
      <div className="rn-terminal">
        <div className="rn-terminal-bar"><span>Order · Example Patient</span><span className="rn-ok" data-on={line === last}><Check size={12} aria-hidden="true" />{line === last ? "Delivered" : "In progress"}</span></div>
        <ol className="rn-log" aria-label="Order log">
          {log.map((item, index) => <li key={item.text} data-shown={index <= line} data-last={index === last}><span aria-hidden="true">==&gt;</span> {item.text}</li>)}
        </ol>
        <div className="rn-terminal-foot">
          <button type="button" aria-label={paused ? "Play the order log" : "Pause the order log"} onClick={() => setPaused(value => !value)} disabled={reduced}>{paused || reduced ? <Play size={12} /> : <Pause size={12} />}</button>
          <div className="rn-segments" role="group" aria-label="Order log steps">
            {log.map((item, index) => <button key={item.text} type="button" aria-label={`Step ${index + 1}: ${item.text}`} aria-pressed={index === line} data-done={index <= line} onClick={() => { setPaused(true); setLine(index); }} />)}
          </div>
        </div>
      </div>
    </div>
    <figcaption>Illustrative preview. Clinic, patient and order details are fictional.</figcaption>
  </figure>;
}

function FeatureArt({ kind }: { kind: "state" | "price" | "carts" | "pay" | "track" }) {
  if (kind === "state") return <div className="rn-art rn-art-state" aria-hidden="true">
    <p><MapPin size={13} />patient_state: TX</p>
    <ul><li><Check size={13} />Pharmacy A<span>Licensed in TX</span></li><li><Check size={13} />Pharmacy B<span>Licensed in TX</span></li><li data-off="true"><Minus size={13} />Pharmacy C<span>Hidden · not licensed in TX</span></li></ul>
  </div>;
  if (kind === "price") return <div className="rn-art rn-art-price" aria-hidden="true">
    <p>Same product · price by pharmacy</p>
    <div><span>Pharmacy A</span><b style={{ width: "78%" }} /></div><div data-pick="true"><span>Pharmacy B</span><b style={{ width: "52%" }} /><Check size={13} /></div><div><span>Pharmacy C</span><b style={{ width: "66%" }} /></div>
  </div>;
  if (kind === "carts") return <div className="rn-art rn-art-carts" aria-hidden="true">
    <div><p><UserRound size={13} />503A · patient cart</p><span>One named patient</span><span>State-licensed pharmacy</span></div>
    <i>kept separate</i>
    <div><p><Building2 size={13} />503B · office cart</p><span>In-office care</span><span>FDA-registered facility</span></div>
  </div>;
  if (kind === "pay") return <div className="rn-art rn-art-pay" aria-hidden="true">
    <span data-on="true"><Building2 size={15} />Clinic pays<small>You bill the patient</small><Check size={13} /></span>
    <span><Link2 size={15} />Patient pays<small>Secure payment link</small></span>
  </div>;
  return <div className="rn-art rn-art-track" aria-hidden="true">
    <ol><li data-done="true">Submitted</li><li data-done="true">Pharmacy review</li><li data-now="true">Compounding</li><li>Shipped</li><li>Delivered</li></ol>
  </div>;
}

const features: { title: string; text: string; link: string; href: string; kind: "state" | "price" | "carts" | "pay" | "track" }[] = [
  { title: "A catalog that already knows the patient’s state", text: "Pick the patient and see only what can lawfully ship to them, across every partner pharmacy.", link: "See coverage", href: "#coverage", kind: "state" },
  { title: "Prices in view before you order", text: "Each pharmacy’s price is on the product before the order is placed, so the choice is made with the number in view.", link: "View catalog", href: "?view=sales-catalog", kind: "price" },
  { title: "503A for your patients, 503B for your practice", text: "Patient-specific prescriptions and office-use stock run from one account, in separate carts and records.", link: "503A vs 503B", href: "#faq", kind: "carts" },
  { title: "Clinic-pay, or a secure patient link", text: "Pay as the clinic and bill the patient yourself, or let the patient pay directly.", link: "How checkout works", href: "#how-it-works", kind: "pay" },
  { title: "One list from pharmacy review to the door", text: "Orders move through review, compounding and shipment with live tracking pushed to your dashboard.", link: "See the order log", href: "#hero", kind: "track" },
];

export function RenderLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [audience, setAudience] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => { if (!document.hidden) setAudience(current => (current + 1) % audiences.length); }, 2600);
    return () => window.clearInterval(timer);
  }, [reduced]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1001px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <p className="rn-announce">17 partner pharmacies, licensed across all 50 states and DC.<a href="#coverage">See coverage</a></p>

    <header className="rn-header">
      <div className="rn-container rn-header-row">
        <Brand />
        <nav className="rn-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="rn-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="rn-button rn-button-line rn-button-small rn-header-signin" href="?view=login">Sign in</a>
          <a className="rn-button rn-button-white rn-button-small rn-header-start" href="?view=register">Get started</a>
          <button ref={menuButton} className="rn-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="rn-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="rn-mobile-nav" className="rn-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Sign in</a>
        <a className="rn-button rn-button-white" href="?view=register">Get started</a>
        <a className="rn-button rn-button-line" href="?view=request-demo">Request a demo</a>
      </nav>}
    </header>

    <section id="hero" className="rn-hero" aria-labelledby="rn-hero-title">
      <div className="rn-container">
        <div className="rn-hero-top">
          <div>
        <h1 id="rn-hero-title">One login to 17 compounding pharmacies <span className="rn-rotate">for <span className="rn-rotate-word" key={audience} aria-hidden="true">{audiences[audience]}</span><span className="rn-sr">clinics, med spas, men’s health practices and telehealth companies</span></span></h1>
        <p className="rn-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering, with live tracking, from one account.</p>
        <div className="rn-actions">
          <a className="rn-button rn-button-white" href="?view=register">Get started <ChevronRight size={16} aria-hidden="true" /></a>
          <a className="rn-button rn-button-line" href="?view=request-demo">Request a demo</a>
          <a className="rn-textlink" href="?view=sales-catalog"><ClipboardList size={15} aria-hidden="true" />Browse the catalog</a>
        </div>
          </div>
          <dl className="rn-hero-facts">{facts.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}</dt></div>)}</dl>
        </div>
        <OrderBoard reduced={reduced} />
      </div>
    </section>

    <section className="rn-logos" aria-label="Partner pharmacies">
      <div className="rn-container">
        <div className="rn-logos-head"><p>Filled by independently licensed pharmacies</p><a href={`${SITE}/pharmacies`}>See all 17 partners <ArrowRight size={13} aria-hidden="true" /></a></div>
        <div className="rn-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
          <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        </div>
        <p className="rn-fineprint">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <Section id="how-it-works" labelledBy="rn-steps-title">
      <Title id="rn-steps-title">Pick, sign, done.</Title>
      <ol className="rn-steps">
        <li>
          <span className="rn-step-number">1</span>
          <h3>Start an order</h3>
          <p>Choose the patient and the product. The catalog shows only what can ship to that patient’s state.</p>
          <div className="rn-mock rn-mock-menu" aria-hidden="true">
            <p><Plus size={14} />New order</p>
            <ul>
              <li data-on="true"><UserRound size={15} />Patient prescription · 503A<Check size={14} /></li>
              <li><Building2 size={15} />Office-use order · 503B<Check size={14} /></li>
              <li><RefreshCw size={15} />Refill from a patient record<Check size={14} /></li>
              <li data-dim="true"><ShieldCheck size={15} />Controlled substance · DEA prescriber</li>
            </ul>
          </div>
        </li>
        <li>
          <span className="rn-step-number">2</span>
          <h3>Sign and send</h3>
          <p>Prescriber, patient, product, payment. The order goes out in under a minute, with no paperwork and no faxes.</p>
          <div className="rn-mock rn-mock-form" aria-hidden="true">
            <dl>
              <div><dt>Prescriber</dt><dd><Stethoscope size={13} />Signed</dd></div>
              <div><dt>Patient</dt><dd>Example Patient · TX</dd></div>
              <div><dt>Product</dt><dd>Testosterone Cypionate</dd></div>
              <div data-dim="true"><dt>Payment</dt><dd>Clinic pays</dd></div>
            </dl>
            <ul className="rn-mini-log"><li data-dim="true">==&gt; Sending order to the pharmacy...</li><li>✓ Sent · no fax</li><li><b>==&gt;</b> Pharmacy review started</li></ul>
          </div>
        </li>
        <li>
          <span className="rn-step-number">3</span>
          <h3>The pharmacy does the rest</h3>
          <p>A licensed partner pharmacy reviews, compounds and ships. Tracking and refill reminders follow automatically.</p>
          <div className="rn-mock rn-mock-events" aria-hidden="true">
            <p className="rn-mock-code"><span>order status</span><b>→ your dashboard</b></p>
            <ul>
              <li><Check size={12} /><div><strong>Delivered · refill reminder sent</strong><small>Shipped to the patient</small></div></li>
              <li><Check size={12} /><div><strong>Shipped · live tracking</strong><small>Clinic or patient address</small></div></li>
              <li><Check size={12} /><div><strong>Reviewed and compounded</strong><small>Pharmacy licensed in TX</small></div></li>
            </ul>
          </div>
        </li>
      </ol>
      <p className="rn-fineprint">Illustrative screens. Patient and order details are fictional.</p>
    </Section>

    <section className="rn-stack" aria-labelledby="rn-stack-title">
      <div className="rn-container">
        <div className="rn-stack-head"><h2 id="rn-stack-title">Whatever your specialty, it runs on one catalog</h2><a className="rn-button rn-button-white rn-button-small" href="?view=sales-catalog">View catalog <ChevronRight size={15} aria-hidden="true" /></a></div>
        <ul className="rn-stack-cards">{specialties.map(item => <li key={item.title}><a href={item.href}><img src={landingAsset(item.image)} alt="" loading="lazy" /><span>{item.title}<ArrowRight size={15} aria-hidden="true" /></span></a></li>)}</ul>
        <p className="rn-fineprint">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <Section id="platform" labelledBy="rn-platform-title">
      <Title id="rn-platform-title">Order compounded medications with zero portals to juggle.</Title>
      <div className="rn-grid">
        <div className="rn-cell rn-cell-intro"><p>One account for patient prescriptions, office-use stock, state-filtered catalogs, up-front prices, clinic-pay, patient payment links, live tracking, refills <span>and the records behind every order.</span></p></div>
        {features.map(item => <article key={item.title} className="rn-cell">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a className="rn-doclink" href={item.href}>{item.link} <ArrowRight size={14} aria-hidden="true" /></a>
          <FeatureArt kind={item.kind} />
        </article>)}
      </div>
      <p className="rn-fineprint">Illustrative screens. Pharmacy names are placeholders and no prices are shown.</p>
    </Section>

    <Section id="merge" labelledBy="rn-merge-title" className="rn-merge">
      <div className="rn-merge-copy">
        <Title id="rn-merge-title">Seventeen portals, merged into one.</Title>
        <p>Ordering from 17 pharmacies used to mean a login and a workflow for each. Here is the change, written the way an engineer would review it.</p>
        <p className="rn-verdict"><span>Before</span>Complex. Costly. Hard to scale.</p>
        <p className="rn-verdict rn-verdict-after"><span>After</span>Simple. Unified. Built for growth.</p>
      </div>
      <div className="rn-diff">
        <div className="rn-terminal-bar"><span>ordering.yaml</span><span className="rn-diff-count"><b>+4</b> <i>−4</i></span></div>
        <ol aria-label="What changes when ordering moves to ScriptLinkRx">
          {diff.map((row, index) => <li key={index} data-sign={row.sign}><span aria-hidden="true">{row.sign === "-" ? "−" : row.sign}</span><span className="rn-sr">{row.sign === "-" ? "Before: " : row.sign === "+" ? "After: " : "Unchanged: "}</span>{row.text}</li>)}
        </ol>
        <ul className="rn-connected" aria-label="The 17 partner pharmacies behind one login">{network.map(name => <li key={name}><i aria-hidden="true" />{name}</li>)}</ul>
      </div>
    </Section>

    <Section id="roles" labelledBy="rn-roles-title" className="rn-roles">
      <div className="rn-roles-copy">
        <h2 id="rn-roles-title">Not a pharmacy. Not a prescriber. The platform between them.</h2>
        <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
        <div className="rn-legit"><img src={landingAsset("legit_script_certified.png")} alt="" loading="lazy" /><p><strong>LegitScript certified</strong>Partner pharmacies are independently licensed and responsible for their own compliance.</p></div>
      </div>
      <div className="rn-matrix-wrap">
        <table className="rn-matrix">
          <thead><tr><th scope="col">Responsibility</th><th scope="col">Your practice</th><th scope="col">ScriptLinkRx</th><th scope="col">Pharmacy</th></tr></thead>
          <tbody>{duties.map(row => <tr key={row.task}>
            <th scope="row">{row.task}</th>
            {(["p", "s", "r"] as const).map(owner => <td key={owner} data-on={row.owner === owner}>{row.owner === owner ? <><Check size={14} aria-hidden="true" /><span className="rn-sr">Yes</span></> : <span className="rn-sr">No</span>}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </Section>

    <Section id="records" labelledBy="rn-records-title" className="rn-records">
      <div className="rn-records-head">
        <div><Title id="rn-records-title">Audit-ready by default.</Title><p className="rn-sub">Run a practice, not a filing cabinet. Every record sits next to the order it belongs to.</p></div>
        <div className="rn-actions"><a className="rn-button rn-button-white rn-button-small" href="?view=request-demo">Request a demo <ChevronRight size={15} aria-hidden="true" /></a><a className="rn-button rn-button-line rn-button-small" href={`${SITE}/pharmacies`}>Partner pharmacies</a></div>
      </div>
      <ul className="rn-cells">{records.map(item => <li key={item.title}><span><item.icon size={18} strokeWidth={1.6} aria-hidden="true" /></span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
    </Section>

    <Section id="coverage" labelledBy="rn-coverage-title" className="rn-list-ruled">
      <Title id="rn-coverage-title">Your patient’s state decides what you see.</Title>
      <p className="rn-sub">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p>
      <div className="rn-coverage"><LandingCoverage /></div>
      <p className="rn-fineprint">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
    </Section>

    <Section id="faq" labelledBy="rn-faq-title" className="rn-faq">
      <div><h2 id="rn-faq-title">Fair questions, straight answers.</h2><p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p></div>
      <div className="rn-faq-list">{faqs.map(item => <details key={item.q}><summary>{item.q}<Plus size={18} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div>
    </Section>

    <section id="cta" className="rn-closing rn-aurora" aria-labelledby="rn-closing-title">
      <ul className="rn-tiles" aria-hidden="true">{logos.map((item, index) => <li key={item.name} style={{ "--rn-n": index } as CSSProperties}><img src={item.image} alt="" loading="lazy" /></li>)}</ul>
      <div className="rn-container">
        <Title id="rn-closing-title">Start ordering with ScriptLinkRx.</Title>
        <p>One login. No faxes.</p>
        <div className="rn-actions"><a className="rn-button rn-button-white" href="?view=register">Get started <ChevronRight size={16} aria-hidden="true" /></a><a className="rn-button rn-button-line" href="?view=request-demo">Request a demo</a></div>
        <p className="rn-closing-note">Ordering opens once your account is activated.</p>
      </div>
    </section>

    <footer className="rn-footer">
      <div className="rn-container">
        <div className="rn-footer-top">{footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}</div>
        <p className="rn-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="rn-footer-bottom"><Brand /><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><a href="#hero">Back to top</a></div>
      </div>
    </footer>
  </>;
}
