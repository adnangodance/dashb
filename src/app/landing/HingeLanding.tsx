import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Building2, Check, ChevronDown, CreditCard, FlaskConical, FolderLock, HelpCircle, Home, Link2, ListChecks, MapPin, Menu, Minus, PenLine, Rocket, Send, ShieldCheck, Stethoscope, Sun, Sunrise, Sunset, Tag, Truck, UserRound, Users, X, type LucideIcon } from "lucide-react";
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
import "./LandingHinge.css";

// A friendly consumer-health layout: warm white page, plum ink, a vivid purple action colour, a
// coral thread, pill buttons and big rounded panels. The page's own idea is the thread: one line is
// measured from the round "beads" at the top of every section and drawn down the whole page as the
// visitor scrolls, joining practice, platform, pharmacy and patient. The proof block states only
// facts the other versions already use; the three "day with" cards are illustrative, not stories.
// Names, patients and orders in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "How it connects", href: "#practice" },
  { label: "503A & 503B", href: "#pharmacy" },
  { label: "Coverage", href: "#coverage" },
  { label: "The facts", href: "#proof" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "50", label: "states and DC" },
  { value: "1,250+", label: "clinics" },
  { value: "5,000+", label: "product SKUs" },
];

const stations: { name: string; does: string; status: string; icon?: LucideIcon; x: number; y: number }[] = [
  { name: "Your practice", does: "Prescribes and signs", status: "Prescription signed", icon: Stethoscope, x: 30, y: 13 },
  { name: "ScriptLinkRx", does: "Routes the order", status: "Order routed", x: 70, y: 37 },
  { name: "Partner pharmacy", does: "Reviews and compounds", status: "Compounded", icon: FlaskConical, x: 30, y: 62 },
  { name: "Your patient", does: "Receives the delivery", status: "Delivered", icon: Home, x: 70, y: 87 },
];
// Drawn in a 100 x 120 box (the stage keeps that ratio), through the four station centres.
const STATION_PATH = "M30 15.6 C30 31 70 29 70 44.4 C70 60 30 59 30 74.4 C30 90 70 89 70 104.4";

const features: { icon: LucideIcon; title: string; text: string; tone: string }[] = [
  { icon: Tag, title: "Prices before you order", text: "Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view.", tone: "sun" },
  { icon: Send, title: "Sent in under a minute", text: "Build the order with prescriber, patient and product, then send it. No paperwork, no faxes.", tone: "coral" },
  { icon: CreditCard, title: "Clinic-pay or patient-pay", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", tone: "mint" },
  { icon: Truck, title: "One list, review to delivery", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking on your dashboard.", tone: "lilac" },
  { icon: FolderLock, title: "Records kept with the order", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained for audits.", tone: "sun" },
];

const days: { icon: LucideIcon; when: string; who: string; tag: string; lines: string[] }[] = [
  { icon: Sunrise, when: "Morning", who: "At a hormone therapy clinic", tag: "503A · patient-specific", lines: ["A patient needs a custom formula, strength or delivery method the clinic can’t stock.", "The team picks the patient, and the catalog shows only products from pharmacies licensed to ship to that patient’s state.", "The prescriber signs and the order is sent from the portal. No paperwork, no faxes.", "A partner pharmacy reviews, compounds and dispenses it."] },
  { icon: Sun, when: "Midday", who: "At a med spa", tag: "503B · office use", lines: ["The practice needs office-use stock for in-office administration.", "It orders from an FDA-registered 503B outsourcing facility it has enrolled with.", "The office cart and its records stay separate from patient prescriptions.", "The order ships to the practice."] },
  { icon: Sunset, when: "Afternoon", who: "At a telehealth practice", tag: "Patient-pay · ships to the patient", lines: ["The prescriber signs a patient-specific prescription.", "The patient receives a secure payment link and pays directly.", "The pharmacy ships straight to the patient, with live tracking on the practice’s dashboard.", "Delivery confirmation and refill reminders go out automatically."] },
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
  { label: "On this page", links: [{ label: "How it connects", href: "#practice" }, { label: "Who does what", href: "#roles" }, { label: "Coverage by state", href: "#coverage" }, { label: "The facts", href: "#proof" }, { label: "FAQ", href: "#faq" }] },
  { label: "ScriptLinkRx", links: [{ label: "View catalog", href: "?view=sales-catalog" }, { label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "About", href: `${SITE}/about` }, { label: "Request a demo", href: "?view=request-demo" }, { label: "Log in", href: "?view=login" }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "Guides for clinics", href: `${SITE}/blog` }] },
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

// `active` while the element is on screen and the tab is visible; `seen` latches the first time.
function useOnScreen<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => { setActive(visible && !document.hidden); if (visible) setSeen(true); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [threshold]);
  return [ref, active, seen] as const;
}

// The thread. Every `.hng-bead` on the page is a waypoint; the path runs through each bead, swings
// out to the page gutter (right, then left, then right…) and comes back in at the next one. The
// drawn length follows the scroll position, and each bead lights when the line reaches it.
function useThread(reduced: boolean) {
  const page = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const track = useRef<SVGPathElement>(null);
  const line = useRef<SVGPathElement>(null);
  const head = useRef<SVGCircleElement>(null);
  const fade = useRef<SVGLinearGradientElement>(null);

  useEffect(() => {
    const root = page.current, canvas = svg.current, base = track.current, drawn = line.current, dot = head.current, gradient = fade.current;
    if (!root || !canvas || !base || !drawn || !dot || !gradient) return;
    let beads: HTMLElement[] = [], marks: number[] = [];
    let total = 0, height = 0, current = 0, target = 0, frame = 0, lastWidth = -1, lastHeight = -1;

    const paint = () => {
      drawn.style.strokeDashoffset = String(Math.max(0, total - current));
      if (total > 0) {
        const point = base.getPointAtLength(current);
        dot.setAttribute("cx", point.x.toFixed(1));
        dot.setAttribute("cy", point.y.toFixed(1));
      }
      dot.style.opacity = !reduced && current > 4 && current < total - 4 ? "1" : "0";
      beads.forEach((bead, index) => { bead.dataset.on = String(current >= marks[index] - 3); });
    };
    const tick = () => {
      frame = 0;
      const gap = target - current;
      current = reduced || Math.abs(gap) < 1.5 ? target : current + gap * 0.16;
      paint();
      if (current !== target) frame = window.requestAnimationFrame(tick);
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(tick); };
    const aim = () => {
      if (reduced) { target = total; queue(); return; }
      const y = Math.min(height, window.innerHeight * 0.62 - root.getBoundingClientRect().top);
      let low = 0, high = total;
      if (total > 0 && base.getPointAtLength(total).y <= y + 0.5) low = total;
      else for (let step = 0; step < 15; step++) { const middle = (low + high) / 2; if (base.getPointAtLength(middle).y <= y + 0.5) low = middle; else high = middle; }
      target = y <= 0 ? 0 : low;
      queue();
    };
    const build = () => {
      const box = root.getBoundingClientRect();
      if (Math.abs(box.width - lastWidth) < 0.5 && Math.abs(box.height - lastHeight) < 0.5 && total > 0) return;
      lastWidth = box.width; lastHeight = box.height; height = box.height;
      beads = Array.from(root.querySelectorAll<HTMLElement>(".hng-bead")).filter(bead => bead.offsetWidth > 0);
      const points = beads.map(bead => { const rect = bead.getBoundingClientRect(); return { x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2 }; });
      const sample = root.querySelector<HTMLElement>("section .hng-container");
      const margin = sample ? sample.getBoundingClientRect().left - box.left : 20;
      const gutter = Math.max(margin * 0.42, margin - 48);
      const wide = margin > 90;
      const reach = wide ? 170 : Math.max(20, margin + 6), drop = wide ? 120 : reach, k = 1 - 0.5523;
      const n = (value: number) => value.toFixed(1);
      canvas.setAttribute("viewBox", `0 0 ${n(box.width)} ${n(box.height)}`);
      gradient.setAttribute("y2", n(box.height));
      marks = [];
      let d = "";
      points.forEach((point, index) => {
        if (index === 0) { d = `M${n(point.x)} ${n(point.y)}`; marks.push(0); return; }
        const from = points[index - 1];
        const side = index % 2 === 1 ? 1 : -1;
        const edge = side > 0 ? box.width - gutter : gutter;
        const fall = point.y - from.y;
        if (fall < 24) d += ` L${n(point.x)} ${n(point.y)}`;
        else {
          const ry = Math.min(drop, fall / 2), outX = Math.min(reach, Math.abs(edge - from.x)), inX = Math.min(reach, Math.abs(edge - point.x));
          d += ` L${n(edge - side * outX)} ${n(from.y)} C${n(edge - side * outX * k)} ${n(from.y)} ${n(edge)} ${n(from.y + ry * k)} ${n(edge)} ${n(from.y + ry)}`
            + ` L${n(edge)} ${n(point.y - ry)} C${n(edge)} ${n(point.y - ry * k)} ${n(edge - side * inX * k)} ${n(point.y)} ${n(edge - side * inX)} ${n(point.y)} L${n(point.x)} ${n(point.y)}`;
        }
        base.setAttribute("d", d);
        marks.push(base.getTotalLength());
      });
      base.setAttribute("d", d);
      drawn.setAttribute("d", d);
      total = points.length > 1 ? base.getTotalLength() : 0;
      drawn.style.strokeDasharray = `${total} ${total}`;
      current = Math.min(current, total);
      aim();
    };

    build();
    let alive = true;
    // Web fonts can move the beads without changing the page height, so measure again once they load.
    void document.fonts.ready.then(() => { if (alive) { lastWidth = -1; build(); } });
    const observer = new ResizeObserver(build);
    observer.observe(root);
    window.addEventListener("scroll", aim, { passive: true });
    window.addEventListener("resize", aim);
    return () => { alive = false; observer.disconnect(); window.removeEventListener("scroll", aim); window.removeEventListener("resize", aim); if (frame) window.cancelAnimationFrame(frame); };
  }, [reduced]);

  return { page, svg, track, line, head, fade };
}

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="hng-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Actions({ light = false }: { light?: boolean }) {
  return <div className="hng-actions">
    <a className={`hng-button ${light ? "hng-button-white" : "hng-button-solid"}`} href="?view=request-demo">Book a demo <ArrowRight size={17} aria-hidden="true" /></a>
    <a className={`hng-button ${light ? "hng-button-ghost" : "hng-button-line"}`} href="?view=register">Get started</a>
  </div>;
}

// Section heading. The bead at the top is a waypoint of the thread.
function Head({ id, icon, stop, eyebrow, title, children }: { id: string; icon: ReactNode; stop?: number; eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return <div className="hng-head">
    <div className="hng-knot" aria-hidden="true"><span className="hng-bead" data-stop={stop ? "true" : undefined}>{icon}</span></div>
    <p className="hng-eyebrow">{stop && <b>Stop {stop} of 4</b>}{eyebrow}</p>
    <h2 id={id}>{title}</h2>
    {children && <p className="hng-sub">{children}</p>}
  </div>;
}

function Ticks({ items }: { items: string[] }) {
  return <ul className="hng-ticks">{items.map(item => <li key={item}><Check size={15} strokeWidth={2.6} aria-hidden="true" />{item}</li>)}</ul>;
}

/* ---------- Hero: the four parties on one line (illustrative) ---------- */

function Connected({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>();
  const [stage, setStage] = useState(reduced ? 4 : 0);
  useEffect(() => {
    if (reduced) { setStage(4); return; }
    if (!active) return;
    const timer = window.setInterval(() => setStage(current => (current + 1) % 6), 1700);
    return () => window.clearInterval(timer);
  }, [active, reduced]);
  return <figure ref={ref} className="hng-connected" data-run={active && !reduced} aria-label="Illustration: one order travels along one line from the practice, through ScriptLinkRx, to a partner pharmacy and on to the patient">
    <div className="hng-connected-stage" aria-hidden="true">
      <i className="hng-blob hng-blob-a" /><i className="hng-blob hng-blob-b" /><i className="hng-blob hng-blob-c" />
      <svg viewBox="0 0 100 120">
        <path className="hng-connected-track" d={STATION_PATH} />
        <path className="hng-connected-fill" d={STATION_PATH} pathLength={100} style={{ strokeDashoffset: 100 - Math.min(stage, 3) * 33.34 }} />
        <path className="hng-connected-pulse" d={STATION_PATH} pathLength={100} />
      </svg>
      {stations.map((item, index) => {
        const state = index < stage ? "done" : index === stage ? "now" : "next";
        return <div key={item.name} className="hng-station" data-state={state} style={{ left: `${item.x}%`, top: `${item.y}%` }}>
          <span className="hng-station-icon">{item.icon ? <item.icon size={18} /> : <img src={landingAsset("new_logo.svg")} width="18" height="15" alt="" />}</span>
          <strong>{item.name}</strong>
          <small>{item.does}</small>
          <em>{state === "done" ? <><Check size={11} strokeWidth={3} />{item.status}</> : state === "now" ? "In progress" : "Up next"}</em>
        </div>;
      })}
      <p className="hng-connected-chip hng-connected-chip-a"><MapPin size={13} />Catalog filtered to the patient’s state</p>
      <p className="hng-connected-chip hng-connected-chip-b"><Truck size={13} />Live tracking on your dashboard</p>
    </div>
    <figcaption>Illustrative diagram. No real practice, patient or order is shown.</figcaption>
  </figure>;
}

/* ---------- Mock-ups (all illustrative) ---------- */

function OrderMock() {
  return <figure className="hng-mock" aria-label="Illustrative preview of a new order in ScriptLinkRx">
    <div className="hng-card" aria-hidden="true">
      <p className="hng-card-head"><PenLine size={15} />New order<span>503A · patient-specific</span></p>
      <dl className="hng-form">
        <div><dt>Patient</dt><dd><UserRound size={14} />Example Patient · Austin, Texas</dd></div>
        <div><dt>Product</dt><dd>Testosterone Cypionate · Injectable</dd></div>
        <div><dt>Pharmacy</dt><dd><img src={rush} alt="" />Rush Pharmacy · licensed in TX</dd></div>
        <div><dt>Prescriber</dt><dd><Stethoscope size={14} />Signs before sending</dd></div>
      </dl>
      <div className="hng-seg"><span data-on="true"><Building2 size={14} />Clinic pays</span><span><Link2 size={14} />Patient link</span></div>
      <span className="hng-mock-send">Sign and send <ArrowRight size={15} /></span>
    </div>
    <figcaption>Illustrative preview. Patient and order details are fictional.</figcaption>
  </figure>;
}

function TrackMock() {
  const [ref, , seen] = useOnScreen<HTMLElement>(0.4);
  const rows = [["Submitted", "Sent from the portal"], ["Pharmacy review", "Prescription reviewed by the pharmacy"], ["Compounding", "Prepared to the prescription"], ["Shipped", "Live tracking on your dashboard"], ["Delivered", "Confirmation sent automatically"]];
  return <figure ref={ref} className="hng-mock" data-seen={seen} aria-label="Illustrative preview of one order moving from submission to delivery">
    <div className="hng-card" aria-hidden="true">
      <p className="hng-card-head"><Truck size={15} />Order · Example Patient<span>Ships to the patient</span></p>
      <ol className="hng-track">{rows.map(([title, text], index) => <li key={title} style={{ "--hng-n": index } as CSSProperties}><i><Check size={12} strokeWidth={3} /></i><strong>{title}</strong><small>{text}</small></li>)}</ol>
      <p className="hng-track-note" style={{ "--hng-n": 5 } as CSSProperties}><ListChecks size={15} />Refill reminder scheduled on the same patient record</p>
    </div>
    <figcaption>Illustrative preview. Patient and order details are fictional.</figcaption>
  </figure>;
}

/* ---------- Page ---------- */

export function HingeLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const thread = useThread(reduced);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [raised, setRaised] = useState(false);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const update = () => setRaised(window.scrollY > 12);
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

  return <div ref={thread.page} className="hng-page">
    <header className="hng-header" data-raised={raised || menuOpen}>
      <div className="hng-container hng-header-row">
        <Brand />
        <nav className="hng-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="hng-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="hng-header-login" href="?view=login">Log in</a>
          <a className="hng-button hng-button-solid hng-button-small hng-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="hng-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="hng-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="hng-mobile-nav" className="hng-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="hng-button hng-button-solid" href="?view=request-demo">Book a demo</a>
        <a className="hng-button hng-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="hng-hero" aria-labelledby="hng-hero-title">
      <div className="hng-container hng-hero-grid">
        <div className="hng-hero-copy">
          <a className="hng-pill" href="#proof"><ShieldCheck size={15} aria-hidden="true" />LegitScript certified<span>See the facts <ArrowRight size={13} aria-hidden="true" /></span></a>
          <h1 id="hng-hero-title">Every compounding order, <span>connected.</span></h1>
          <p className="hng-lede">One account joins your practice, 17 partner pharmacies and your patient’s door. Order from 503A and 503B compounding pharmacies licensed in all 50 states, with live tracking.</p>
          <Actions />
          <ul className="hng-hero-facts" aria-label="The network today">{facts.map(item => <li key={item.label}><strong>{item.value}</strong>{item.label}</li>)}</ul>
        </div>
        <Connected reduced={reduced} />
      </div>
      <div className="hng-container hng-hero-knot">
        <div className="hng-knot" aria-hidden="true"><span className="hng-bead"><ArrowDown size={20} /></span></div>
        <p>Follow the line. It joins every part of an order, in the order it happens.</p>
      </div>
    </section>

    <section className="hng-logos" aria-label="Partner pharmacies">
      <div className="hng-container">
        <p>Every order is filled by an independently licensed pharmacy or outsourcing facility.</p>
        <div className="hng-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
          <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        </div>
        <small>Selected network partners. Logos and trademarks belong to their respective owners.</small>
      </div>
    </section>

    <section id="practice" className="hng-section" aria-labelledby="hng-practice-title">
      <div className="hng-container">
        <Head id="hng-practice-title" stop={1} icon={<Stethoscope size={22} />} eyebrow="Your practice" title="It starts with your prescriber.">Your practice makes the clinical decision. A licensed prescriber signs every prescription for an identified patient, and the order is on its way.</Head>
        <div className="hng-split hng-panel hng-panel-lilac">
          <div className="hng-split-copy">
            <h3>Pick the patient, choose the product, sign and send.</h3>
            <p>Build the order in the portal with prescriber, patient and product, and send it in under a minute. No paperwork, no faxes.</p>
            <Ticks items={["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"]} />
            <a className="hng-link" href="?view=sales-catalog">View the catalog <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <OrderMock />
        </div>
      </div>
    </section>

    <section id="platform" className="hng-section" aria-labelledby="hng-platform-title">
      <div className="hng-container">
        <Head id="hng-platform-title" stop={2} icon={<img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" />} eyebrow="ScriptLinkRx" title="One platform carries it across.">One catalog, one order workflow and one place to track, pay and keep records. 17 pharmacies, 1 login.</Head>
        <div className="hng-features">
          <article className="hng-feature hng-feature-wide">
            <div>
              <span className="hng-feature-icon" data-tone="lilac"><MapPin size={20} aria-hidden="true" /></span>
              <h3>A catalog that already knows the state</h3>
              <p>Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state.</p>
            </div>
            <div className="hng-filter" role="img" aria-label="Illustration: pharmacies licensed in the patient’s state are shown, others are hidden">
              <p aria-hidden="true"><MapPin size={13} />Patient state · TX</p>
              <ul aria-hidden="true">
                <li><b>A</b><span>Pharmacy A<small>Licensed in Texas</small></span><em><Check size={12} strokeWidth={3} />Shown</em></li>
                <li><b>B</b><span>Pharmacy B<small>Licensed in Texas</small></span><em><Check size={12} strokeWidth={3} />Shown</em></li>
                <li data-off="true"><b>C</b><span>Pharmacy C<small>Not licensed in Texas</small></span><em><Minus size={12} strokeWidth={3} />Hidden</em></li>
              </ul>
            </div>
          </article>
          {features.map(item => <article key={item.title} className="hng-feature">
            <span className="hng-feature-icon" data-tone={item.tone}><item.icon size={20} aria-hidden="true" /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section id="pharmacy" className="hng-section" aria-labelledby="hng-pharmacy-title">
      <div className="hng-container">
        <Head id="hng-pharmacy-title" stop={3} icon={<FlaskConical size={22} />} eyebrow="Partner pharmacies" title="A licensed pharmacy fills it.">Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</Head>
        <div className="hng-ab">
          <article className="hng-ab-card">
            <p className="hng-ab-tag"><UserRound size={15} aria-hidden="true" />503A · Patient cart</p>
            <h3>Personalized prescriptions for individual patients</h3>
            <dl><div><dt>For</dt><dd>One named patient</dd></div><div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div><div><dt>Ships to</dt><dd>Clinic or patient</dd></div></dl>
            <a className="hng-link" href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowRight size={16} aria-hidden="true" /></a>
          </article>
          <span className="hng-ab-join" aria-hidden="true">Kept separate</span>
          <article className="hng-ab-card hng-ab-card-b">
            <p className="hng-ab-tag"><Building2 size={15} aria-hidden="true" />503B · Office cart</p>
            <h3>Office-use products for your practice</h3>
            <dl><div><dt>For</dt><dd>In-office care</dd></div><div><dt>Filled by</dt><dd>FDA-registered facility</dd></div><div><dt>Ships to</dt><dd>Your practice</dd></div></dl>
            <a className="hng-link" href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowRight size={16} aria-hidden="true" /></a>
          </article>
        </div>
        <p className="hng-note">503B ordering opens after the clinic enrolls with that facility. Controlled substances are available to prescribers with a DEA registration.</p>

        <div id="coverage" className="hng-panel hng-panel-oat hng-coverage">
          <div className="hng-coverage-head">
            <h3>Your patient’s state decides what you see.</h3>
            <p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p>
          </div>
          <LandingCoverage />
          <p className="hng-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
        </div>
      </div>
    </section>

    <section id="patient" className="hng-section" aria-labelledby="hng-patient-title">
      <div className="hng-container">
        <Head id="hng-patient-title" stop={4} icon={<Home size={22} />} eyebrow="Your patient" title="And it arrives at the door.">Shipped to the clinic or straight to the patient, with live tracking pushed to your dashboard.</Head>
        <div className="hng-split hng-split-flip hng-panel hng-panel-mint">
          <TrackMock />
          <div className="hng-split-copy">
            <h3>You can see where every order is, without a phone call.</h3>
            <p>Orders move through pharmacy review, compounding and shipment in one list. Delivery confirmations and refill reminders go out automatically.</p>
            <Ticks items={["Ships to the clinic or the patient", "Live tracking on your dashboard", "Refills from the same patient record"]} />
            <a className="hng-link" href="?view=request-demo">See it in a demo <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>

    <section id="roles" className="hng-section" aria-labelledby="hng-roles-title">
      <div className="hng-container">
        <Head id="hng-roles-title" icon={<Users size={20} />} eyebrow="Who does what" title={<>Connected, <br />not blended.</>}>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Head>
        <div className="hng-roles">
          <svg className="hng-roles-wave" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 C120 -10 220 70 340 30 S560 -10 680 30 S900 70 1000 30" /></svg>
          <article><span className="hng-role-icon"><Stethoscope size={22} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="hng-role-us"><span className="hng-role-icon"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
          <article><span className="hng-role-icon"><ShieldCheck size={22} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="proof" className="hng-section" aria-labelledby="hng-proof-title">
      <div className="hng-container">
        <Head id="hng-proof-title" icon={<ShieldCheck size={20} />} eyebrow="The facts" title="Plain facts you can check.">No outcome claims and no borrowed praise. This is what is true of ScriptLinkRx and its network today.</Head>
        <div className="hng-proof">
          <div className="hng-proof-tile hng-proof-badge">
            <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified seal" loading="lazy" />
            <div><h3>LegitScript certified</h3><p>ScriptLinkRx is LegitScript certified.</p></div>
          </div>
          <div className="hng-proof-tile hng-proof-filled">
            <FlaskConical size={22} aria-hidden="true" />
            <h3>Filled by licensed pharmacies, not by us</h3>
            <p>Orders are filled by state-licensed 503A pharmacies and FDA-registered 503B outsourcing facilities. Each is independently licensed, reviews every prescription and is responsible for its own compliance.</p>
          </div>
          <dl className="hng-proof-stats">
            <div data-tone="lilac"><dd>17</dd><dt>partner pharmacies behind one login</dt></div>
            <div data-tone="sun"><dd>50<small>+ DC</small></dd><dt>states where partner pharmacies hold licenses</dt></div>
            <div data-tone="mint"><dd>1,250+</dd><dt>clinics</dt></div>
            <div data-tone="coral"><dd>5,000+</dd><dt>product SKUs in one catalog</dt></div>
          </dl>
        </div>
        <p className="hng-note hng-note-center">ScriptLinkRx is not a pharmacy and does not prescribe. Compounded medications are not FDA-approved; prescribing decisions rest with the treating provider.</p>
      </div>
    </section>

    <section id="days" className="hng-section" aria-labelledby="hng-days-title">
      <div className="hng-container">
        <Head id="hng-days-title" icon={<Sun size={20} />} eyebrow="Illustrative examples" title="A day with ScriptLinkRx.">Three ways an order can run. These are illustrative examples built from how the platform works, not customer stories. The practices, patients and orders are fictional.</Head>
        <div className="hng-days">
          {days.map(item => <article key={item.when} className="hng-day">
            <p className="hng-day-flag">Illustrative example</p>
            <span className="hng-day-icon"><item.icon size={24} aria-hidden="true" /></span>
            <h3><span>{item.when}</span>{item.who}</h3>
            <p className="hng-day-tag">{item.tag}</p>
            <ol>{item.lines.map(line => <li key={line}>{line}</li>)}</ol>
          </article>)}
        </div>
      </div>
    </section>

    <section id="start" className="hng-section" aria-labelledby="hng-start-title">
      <div className="hng-container">
        <Head id="hng-start-title" icon={<Rocket size={20} />} eyebrow="Getting started" title="Three steps to your first order.">Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Head>
        <ol className="hng-steps">
          <li><span>1</span><h3>See it with your own workflow</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a className="hng-link" href="?view=request-demo">Book a demo <ArrowRight size={16} aria-hidden="true" /></a></li>
          <li><span>2</span><h3>Add your business and prescriber details</h3><p>Register online and complete onboarding with your business and prescriber details.</p><a className="hng-link" href="?view=register">Get started <ArrowRight size={16} aria-hidden="true" /></a></li>
          <li><span>3</span><h3>Order once your account is activated</h3><p>Patient prescriptions and office-use orders, from the same login.</p><a className="hng-link" href="?view=sales-catalog">View the catalog <ArrowRight size={16} aria-hidden="true" /></a></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="hng-section" aria-labelledby="hng-faq-title">
      <div className="hng-container">
        <Head id="hng-faq-title" icon={<HelpCircle size={20} />} eyebrow="FAQ" title="Good questions, straight answers.">More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</Head>
        <div className="hng-faq">
          {faqs.map((item, index) => <div key={item.q} className="hng-faq-item" data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`hng-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<span aria-hidden="true"><ChevronDown size={18} /></span></button></h3>
            <div id={`hng-faq-${index}`} role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="hng-section hng-closing" aria-labelledby="hng-closing-title">
      <div className="hng-container">
        <div className="hng-knot hng-knot-end" aria-hidden="true"><span className="hng-bead" data-stop="true"><Check size={22} strokeWidth={2.6} /></span></div>
        <div className="hng-closing-panel">
          <svg className="hng-closing-lines" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-20 330 C180 180 320 420 540 300 S900 120 1220 250" />
            <path d="M-20 380 C220 250 380 460 600 350 S940 190 1220 310" />
            <path d="M-20 90 C160 -20 360 170 560 80 S960 -40 1220 70" />
          </svg>
          <h2 id="hng-closing-title">One line, from your practice to your patient.</h2>
          <p>Practice, platform, pharmacy and patient, joined in one account. Request a demo for a walkthrough, or register online.</p>
          <Actions light />
        </div>
      </div>
    </section>

    <footer className="hng-footer">
      <div className="hng-container">
        <div className="hng-footer-top">
          <div className="hng-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
          {footerGroups.map(group => <div key={group.label} className="hng-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="hng-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners. Diagrams, previews and “a day with” examples on this page are illustrative.</p>
        <div className="hng-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>

    <svg ref={thread.svg} className="hng-thread" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient ref={thread.fade} id="hng-thread-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
          <stop offset="0" stopColor="#ff6b4a" /><stop offset=".3" stopColor="#7a3cf0" /><stop offset=".6" stopColor="#ff6b4a" /><stop offset="1" stopColor="#7a3cf0" />
        </linearGradient>
      </defs>
      <path ref={thread.track} className="hng-thread-track" />
      <path ref={thread.line} className="hng-thread-line" stroke="url(#hng-thread-fade)" />
      <circle ref={thread.head} className="hng-thread-head" r="7" />
    </svg>
  </div>;
}
