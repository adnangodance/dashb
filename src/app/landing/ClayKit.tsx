import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, Building2, FolderLock, MapPin, Menu, ShieldCheck, Stethoscope, UserRound, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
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

// Shared parts of the Clay-style design (version 40 and its 40.1-40.10 variants): the copy and
// facts, the clay shapes, the hills, the section heading, and the shell (banner, header, footer).
export const SITE = "https://scriptlinkrx.com";

export type Tone = "matcha" | "ube" | "lemon" | "slushie" | "dragonfruit" | "tangerine" | "blueberry";
export type Kind = "ball" | "capsule" | "ring" | "cube" | "blob";

export const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

export const navigation = [
  { label: "Product", href: "#product" },
  { label: "Specialties", href: "#specialties" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

export const facts: { value: string; label: string; tone: Tone; kind: Kind }[] = [
  { value: "17", label: "partner pharmacies behind one login", tone: "matcha", kind: "capsule" },
  { value: "5,000+", label: "product SKUs in one catalog", tone: "ube", kind: "ball" },
  { value: "1,250+", label: "clinics", tone: "lemon", kind: "cube" },
  { value: "50", label: "states and DC covered", tone: "slushie", kind: "ring" },
];

export const specialties: { title: string; text: string; image: string; href: string; tone: Tone }[] = [
  { title: "Hormone Therapy", text: "Injectable, topical and oral preparations ordered by hormone therapy practices.", image: "hormone_therapy.png", href: `${SITE}/solutions/trt-compounding-pharmacy`, tone: "ube" },
  { title: "Weight Management", text: "Patient-specific prescriptions for medically supervised programs.", image: "weight_management.png", href: `${SITE}/solutions/glp-1-compounding-pharmacy`, tone: "matcha" },
  { title: "Sexual Health", text: "Patient-specific preparations ordered by sexual health practices.", image: "sexual_health.png", href: `${SITE}/blog#sexual-wellness`, tone: "dragonfruit" },
  { title: "Hair & Skin", text: "Topical and oral formulations ordered by dermatology and aesthetic practices.", image: "hair_skin.png", href: `${SITE}/blog#skin-aesthetics`, tone: "tangerine" },
  { title: "General Health & Wellness", text: "Topical, oral and injectable preparations ordered by wellness practices.", image: "general_health.png", href: `${SITE}/solutions/peptide-compounding-pharmacy`, tone: "slushie" },
];

export const features: { pill: string; tone: Tone; title: string; span: string; text: string; link: { label: string; href: string } }[] = [
  { pill: "Catalog", tone: "matcha", title: "Search one catalog", span: "filtered to your patient’s state.", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that state. 5,000+ SKUs across 17 partner pharmacies, with each price in view before you order.", link: { label: "View the catalog", href: "?view=sales-catalog" } },
  { pill: "Prescribe", tone: "ube", title: "Send the order", span: "in under a minute, without a fax.", text: "Build the order with prescriber, patient and product, then send it. E-prescribing is built in, and controlled substances work for prescribers with a DEA registration.", link: { label: "Who does what", href: "#roles" } },
  { pill: "Pay", tone: "lemon", title: "Choose who pays,", span: "the clinic or the patient.", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link. Receipts are kept with the order.", link: { label: "Read the FAQ", href: "#faq" } },
  { pill: "Track", tone: "slushie", title: "Track every order", span: "from review to the door.", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking on your dashboard. Refills and records stay on the same patient record.", link: { label: "See coverage", href: "#coverage" } },
];

export const roles: { title: string; text: string; points: string[]; tone: Tone; icon?: LucideIcon }[] = [
  { title: "Your practice", text: "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.", points: ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"], tone: "tangerine", icon: Stethoscope },
  { title: "ScriptLinkRx", text: "Connects the two. One catalog, one order workflow and one place to track, pay and keep records.", points: ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"], tone: "ube" },
  { title: "Partner pharmacies", text: "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.", points: ["Review every prescription", "Compound and dispense", "Ship to the clinic or the patient"], tone: "matcha", icon: ShieldCheck },
];

export const carts = [
  { code: "503A", tone: "dragonfruit" as Tone, icon: UserRound, tag: "Patient cart", title: "Personalized prescriptions for individual patients", rows: [["For", "One named patient"], ["Filled by", "State-licensed pharmacy"], ["Ships to", "Clinic or patient"]], link: "503A ordering guide", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
  { code: "503B", tone: "slushie" as Tone, icon: Building2, tag: "Office cart", title: "Office-use products for your practice", rows: [["For", "In-office care"], ["Filled by", "FDA-registered facility"], ["Ships to", "Your practice"]], link: "503B ordering guide", href: `${SITE}/solutions/503b-office-use-ordering` },
];

export const trust: { icon: LucideIcon; tone: Tone; title: string; text: string }[] = [
  { icon: ShieldCheck, tone: "matcha", title: "Independently licensed", text: "Each partner reviews every prescription and is responsible for its own compliance." },
  { icon: MapPin, tone: "slushie", title: "Filtered by state", text: "The catalog only shows products from pharmacies licensed to ship to the patient’s state." },
  { icon: Stethoscope, tone: "tangerine", title: "Prescriber-signed", text: "A licensed prescriber signs every prescription for an identified patient." },
  { icon: FolderLock, tone: "ube", title: "Records kept", text: "Directions, reason to compound, clinical notes, receipts and order history, per patient and per business." },
];

export const startSteps: { tag: string; title: string; text: string; cta: string; href: string; tone: Tone; kind: Kind }[] = [
  { tag: "Demo", title: "See it with your own workflow", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", cta: "Book a demo", href: "?view=request-demo", tone: "lemon", kind: "ball" },
  { tag: "Register", title: "Add your business and prescriber details", text: "Register online and complete onboarding. Nothing to install.", cta: "Get started", href: "?view=register", tone: "ube", kind: "capsule" },
  { tag: "Order", title: "Order once your account is activated", text: "Patient prescriptions and office-use orders, from the same login.", cta: "View the catalog", href: "?view=sales-catalog", tone: "matcha", kind: "cube" },
];

export const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
  { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
];

export const footerGroups = [
  { label: "Platform", links: [{ label: "Product", href: "#product" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Who does what", href: "#roles" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "About", href: `${SITE}/about` }, { label: "Request a demo", href: "?view=request-demo" }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

/* ---------- Hooks ---------- */

export function useReducedMotion() {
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
export function useOnScreen<T extends Element>(threshold = 0.2) {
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

export function Brand() {
  return <a className="cla-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

// A soft clay shape. Decoration only.
export function Clay({ kind, tone, size, at, r = 0, bob = false }: { kind: Kind; tone: Tone; size: number; at: CSSProperties; r?: number; bob?: boolean }) {
  return <i className={`cla-clay cla-clay-${kind}`} data-tone={tone} data-bob={bob || undefined} style={{ ...at, "--s": `${size}px`, "--r": `${r}deg` } as CSSProperties} aria-hidden="true" />;
}

export function Hills({ className }: { className: string }) {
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

export function Head({ id, eyebrow, title, span, children, center = false }: { id: string; eyebrow: string; title: string; span: string; children?: ReactNode; center?: boolean }) {
  return <div className={`cla-head${center ? " cla-head-center" : ""}`}>
    <p className="cla-eyebrow">{eyebrow}</p>
    <h2 id={id}>{title} <span>{span}</span></h2>
    {children && <p className="cla-head-text">{children}</p>}
  </div>;
}

/* ---------- Shell: banner, header and footer around a variant's sections ---------- */

export type ClayNavItem = { label: string; href: string };

export function ClayShell({ version, onVersionChange, nav = navigation, footer = footerGroups, children }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void; nav?: ClayNavItem[]; footer?: { label: string; links: ClayNavItem[] }[]; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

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
        <nav className="cla-nav" aria-label="Main navigation">{nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="cla-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="cla-login" href="?view=login">Log in</a>
          <a className="cla-btn cla-btn-ink cla-btn-sm cla-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="cla-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="cla-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}</button>
        </div>
      </div>
      {menuOpen && <nav id="cla-mobile-nav" className="cla-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="cla-btn cla-btn-ink" href="?view=request-demo">Book a demo</a>
        <a className="cla-btn cla-btn-light" href="?view=register">Get started</a>
      </nav>}
    </header>

    {children}

    <footer className="cla-footer">
      <div className="cla-container">
        <div className="cla-footer-top">
          <div className="cla-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footer.map(group => <div key={group.label} className="cla-footer-group"><h3>{group.label}</h3>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="cla-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="cla-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </div>;
}
