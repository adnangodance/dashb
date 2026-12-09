import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, ChevronDown, ClipboardList, Clock, CreditCard, FileText, FlaskConical, FolderLock, HeartPulse, Layers, Link2, MapPin, Menu, Network, Package, PackageCheck, Pause, PenLine, Pill, Play, RefreshCw, Rocket, Search, Send, ShieldCheck, Sparkles, Stethoscope, Truck, UserRound, Users, Video, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/archivo/wdth.css";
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
import "./LandingGithub.css";

// Laid out after github.com/home (read 8 December 2026): a dark slate page (theme colour #1e2327),
// a hero whose product walkthrough plays in chapters with pagination and a play/pause control, a
// canvas pixel grid that lights cells in green, light blue, purple and pink, two-tone headlines and
// a glowing line down the page that ties the sections together. Archivo at a wide stretch stands in
// for Mona Sans. Copy and figures follow the live scriptlinkrx.com as the other versions use them.
// Names, patients, orders and the "day of orders" scenarios are fictional and labelled as such.
const SITE = "https://scriptlinkrx.com";
const C = { green: "#23ea57", blue: "#8dd6ff", purple: "#c898fd", pink: "#fd9fe2", warm: "#ffd27a" };

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#walkthrough" },
  { label: "Network", href: "#network" },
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
  { label: "Platform", links: [{ label: "Product walkthrough", href: "#walkthrough" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Who does what", href: "#roles" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Compliance", href: "#trust" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

const d = (n: number) => ({ "--d": n }) as CSSProperties;
const tone = (name: string, value: string) => ({ [name]: value }) as CSSProperties;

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

// True while the element is on screen and the tab is visible; timers wait for it.
function useOnScreen<T extends Element>(threshold: number) {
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

// Latches the first time a chapter reaches the upper two thirds of the screen: its line lights up.
function useLit<T extends Element>() {
  const ref = useRef<T>(null);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setLit(true); observer.disconnect(); } }, { rootMargin: "0px 0px -30% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, lit] as const;
}

/* ---------- Pixel field: the reference's grid of cells that light up in the brand colours ---------- */

function PixelField({ className, reduced, cell = 12 }: { className: string; reduced: boolean; cell?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const palette = [C.green, C.blue, C.purple, C.pink, "#0fbf3e"];
    let cells: { x: number; y: number; color: string; phase: number; speed: number; base: number }[] = [];
    let width = 0, height = 0, frame = 0, last = 0, visible = false, seed = 7;
    const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      for (const item of cells) {
        const glow = Math.max(0, Math.sin(time * item.speed + item.phase)) ** 8;
        context.globalAlpha = item.base + glow * 0.72;
        context.fillStyle = glow > 0.04 ? item.color : "#a7bbad";
        context.fillRect(item.x, item.y, cell, cell);
      }
      context.globalAlpha = 1;
    };
    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = rect.width; height = rect.height;
      canvas.width = Math.max(1, Math.round(width * ratio)); canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      seed = 7; cells = [];
      for (let y = 0; y < height; y += cell + 4) for (let x = 0; x < width; x += cell + 4) {
        if (random() > 0.6) continue;
        cells.push({ x, y, color: palette[Math.floor(random() * palette.length)], phase: random() * Math.PI * 2, speed: 0.0004 + random() * 0.0009, base: 0.03 + random() * 0.06 });
      }
      draw(reduced ? 2600 : performance.now());
    };
    const loop = (time: number) => {
      frame = window.requestAnimationFrame(loop);
      if (time - last < 70) return;
      last = time; draw(time);
    };
    const sync = () => {
      const run = visible && !document.hidden && !reduced;
      if (run && !frame) frame = window.requestAnimationFrame(loop);
      if (!run && frame) { window.cancelAnimationFrame(frame); frame = 0; }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    const resizer = new ResizeObserver(build);
    observer.observe(canvas); resizer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    build();
    return () => { observer.disconnect(); resizer.disconnect(); document.removeEventListener("visibilitychange", sync); if (frame) window.cancelAnimationFrame(frame); };
  }, [reduced, cell]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="ghb-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

function Chapter({ id, accent, icon: Icon, label, title, bare = false, children }: { id: string; accent: string; icon: LucideIcon; label: string; title?: ReactNode; bare?: boolean; children: ReactNode }) {
  const [ref, lit] = useLit<HTMLElement>();
  return <section ref={ref} id={id} className={`ghb-chapter${bare ? " ghb-chapter-bare" : ""}`} data-lit={lit} style={tone("--ghb-accent", accent)} aria-labelledby={`ghb-${id}-title`}>
    <div className="ghb-rail" aria-hidden="true"><i className="ghb-rail-fill" /><span className="ghb-node"><Icon size={18} strokeWidth={1.8} /></span></div>
    <div className="ghb-chapter-body">
      <p className="ghb-label">{label}</p>
      {title && <h2 id={`ghb-${id}-title`} className="ghb-title">{title}</h2>}
      {children}
    </div>
  </section>;
}

function Head({ icon: Icon, title, chip }: { icon: LucideIcon; title: string; chip: string }) {
  return <div className="ghb-screen-head"><Icon size={15} /><strong>{title}</strong><span className="ghb-chip">{chip}</span></div>;
}

/* ---------- Product walkthrough: five order stages in one app window (illustrative) ---------- */

function ScreenFind() {
  const rows = [
    { name: "Testosterone Cypionate", form: "Injectable", logo: rush, pharmacy: "Rush Pharmacy" },
    { name: "NAD+ Injection", form: "Injectable", logo: pharmko, pharmacy: "Pharmko" },
    { name: "Sermorelin", form: "Injectable", logo: striker, pharmacy: "Striker Pharmacy" },
  ];
  return <div className="ghb-screen">
    <Head icon={ClipboardList} title="Catalog" chip="Ships to Texas" />
    <div className="ghb-screen-grid">
      <div className="ghb-pane">
        <p className="ghb-search"><Search size={14} /><span className="ghb-type">Injectable</span><kbd>/</kbd></p>
        <p className="ghb-filters"><span data-on="true"><MapPin size={12} />TX</span><span data-on="true">Injectable</span><span>Topical</span><span>Oral</span><span>503A</span></p>
        <ul className="ghb-rows">
          {rows.map((row, index) => <li key={row.name} className="ghb-in" style={d(index + 2)}><img src={row.logo} alt="" /><span><strong>{row.name}</strong><small>{row.form} · {row.pharmacy}</small></span><em><Check size={12} />Licensed in TX</em></li>)}
          <li className="ghb-in ghb-row-off" style={d(5)}><i /><span><strong>Pharmacy not licensed in TX</strong><small>Hidden from this patient’s catalog</small></span><em>Hidden</em></li>
        </ul>
      </div>
      <div className="ghb-pane ghb-pane-side">
        <p className="ghb-pane-label">Patient</p>
        <div className="ghb-person"><span>EP</span><p><strong>Example Patient</strong><small>Austin, Texas</small></p></div>
        <p className="ghb-check ghb-in" style={d(1)}><Check size={13} />Address validated</p>
        <p className="ghb-check ghb-in" style={d(2)}><MapPin size={13} />Catalog filtered to Texas</p>
        <p className="ghb-check ghb-in" style={d(3)}><Layers size={13} />One search across the network</p>
      </div>
    </div>
  </div>;
}

function ScreenPrescribe() {
  const fields = [["Prescriber", "Example Prescriber"], ["Patient", "Example Patient · TX"], ["Product", "Testosterone Cypionate"], ["Directions", "As written by the prescriber"]];
  return <div className="ghb-screen">
    <Head icon={FileText} title="New order" chip="503A · patient-specific" />
    <div className="ghb-screen-grid">
      <div className="ghb-pane">
        <dl className="ghb-form">{fields.map(([term, value], index) => <div key={term} className="ghb-in" style={d(index + 1)}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
        <div className="ghb-sign ghb-in" style={d(5)}>
          <svg viewBox="0 0 220 44" fill="none"><path d="M6 30c10-18 18-24 22-20s-8 22-2 22 14-22 20-20-4 18 2 18 10-12 16-12 2 10 8 10 12-8 20-8 10 6 18 6 16-4 26-6 20-2 30-6" /></svg>
          <small>Prescriber signature</small>
        </div>
        <p className="ghb-send ghb-in" style={d(8)}><PenLine size={14} />Sign and send<ArrowRight size={14} /></p>
      </div>
      <div className="ghb-pane ghb-pane-side">
        <p className="ghb-pane-label">After you send</p>
        <p className="ghb-toast ghb-in" style={d(9)}><Send size={14} /><span><strong>Sent to the pharmacy</strong><small>In under a minute</small></span></p>
        <p className="ghb-check ghb-in" style={d(10)}><Check size={13} />No paperwork, no faxes</p>
        <p className="ghb-check ghb-in" style={d(11)}><Check size={13} />Routed to a pharmacy licensed in TX</p>
      </div>
    </div>
  </div>;
}

function ScreenPay() {
  const options = [{ key: "A", width: 74 }, { key: "B", width: 52, pick: true }, { key: "C", width: 63 }];
  return <div className="ghb-screen">
    <Head icon={CreditCard} title="Checkout" chip="Price shown before you order" />
    <div className="ghb-screen-grid">
      <div className="ghb-pane">
        <p className="ghb-pane-label">Same product · three pharmacies</p>
        <ul className="ghb-compare">{options.map((item, index) => <li key={item.key} className="ghb-in" data-pick={item.pick || undefined} style={d(index + 1)}><b>{item.key}</b><span>Pharmacy {item.key}</span><i style={{ width: `${item.width}%` }} /><em>{item.pick ? <><Check size={12} />Selected</> : "Select"}</em></li>)}</ul>
        <p className="ghb-pane-label">Who pays</p>
        <div className="ghb-seg ghb-in" style={d(4)}><span><Building2 size={13} />Clinic pays</span><span><Link2 size={13} />Patient link</span><i /></div>
      </div>
      <div className="ghb-pane ghb-pane-side">
        <p className="ghb-pane-label">Sent to the patient</p>
        <div className="ghb-message ghb-in" style={d(7)}><strong>Secure payment link</strong><p>Example Patient, your order is ready for payment.</p><span>Pay securely</span></div>
        <p className="ghb-check ghb-in" style={d(9)}><Check size={13} />Receipt kept with the order</p>
      </div>
    </div>
  </div>;
}

function ScreenTrack() {
  const stages = [["Submitted", "Sent from the portal"], ["Pharmacy review", "Reviewed by the pharmacy"], ["Compounding", "Prepared to the prescription"], ["Shipped", "Live tracking on your dashboard"], ["Delivered", "Confirmation sent automatically"]];
  return <div className="ghb-screen">
    <Head icon={Truck} title="Order · Example Patient" chip="Live tracking" />
    <div className="ghb-screen-grid">
      <div className="ghb-pane">
        <ol className="ghb-stages">{stages.map(([title, text], index) => <li key={title} style={d(index * 2 + 1)}><i><Check size={11} /></i><strong>{title}</strong><small>{text}</small></li>)}</ol>
      </div>
      <div className="ghb-pane ghb-pane-side">
        <p className="ghb-pane-label">Shipment</p>
        <div className="ghb-route"><span><FlaskConical size={14} />Pharmacy</span><i><b><Truck size={13} /></b></i><span><MapPin size={14} />Patient</span></div>
        <p className="ghb-check ghb-in" style={d(8)}><Check size={13} />Shipped to the patient’s address</p>
        <p className="ghb-check ghb-in" style={d(9)}><Check size={13} />Tracking pushed to your dashboard</p>
      </div>
    </div>
  </div>;
}

function ScreenRefill() {
  const records = ["Directions", "Reason to compound", "Clinical notes", "Prescription records", "Receipts", "Order history"];
  return <div className="ghb-screen">
    <Head icon={FolderLock} title="Patient record · Example Patient" chip="503A records" />
    <div className="ghb-screen-grid">
      <div className="ghb-pane">
        <ul className="ghb-records">{records.map((item, index) => <li key={item} className="ghb-in" style={d(index + 1)}><FileText size={14} />{item}<Check size={13} /></li>)}</ul>
      </div>
      <div className="ghb-pane ghb-pane-side">
        <p className="ghb-pane-label">Follow-up</p>
        <p className="ghb-toast ghb-in" style={d(6)}><PackageCheck size={14} /><span><strong>Delivery confirmed</strong><small>Sent automatically</small></span></p>
        <p className="ghb-toast ghb-in" style={d(8)}><RefreshCw size={14} /><span><strong>Refill reminder sent</strong><small>From the same record</small></span></p>
        <p className="ghb-send ghb-in" style={d(10)}><RefreshCw size={14} />Reorder from this record</p>
      </div>
    </div>
  </div>;
}

const chapters: { id: string; label: string; tone: string; icon: LucideIcon; nav: string; title: string; text: string; screen: () => ReactNode }[] = [
  { id: "find", label: "Find", tone: C.blue, icon: Search, nav: "Catalog", title: "The catalog already knows the patient’s state.", text: "Pick the patient and only products from pharmacies licensed to ship there are shown, across 5,000+ SKUs.", screen: ScreenFind },
  { id: "prescribe", label: "Prescribe", tone: C.purple, icon: PenLine, nav: "Orders", title: "Prescriber, patient, product. Signed and sent.", text: "Build the order in the portal and send it in under a minute. No paperwork, no faxes.", screen: ScreenPrescribe },
  { id: "pay", label: "Pay", tone: C.pink, icon: CreditCard, nav: "Orders", title: "The price first, then who pays.", text: "Each pharmacy’s price is shown before the order is placed. Pay as the clinic, or send the patient a secure link.", screen: ScreenPay },
  { id: "track", label: "Track", tone: C.green, icon: Truck, nav: "Orders", title: "One list from review to the door.", text: "Pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard.", screen: ScreenTrack },
  { id: "refill", label: "Refill", tone: C.warm, icon: RefreshCw, nav: "Patients", title: "Refills from the same patient record.", text: "Delivery confirmations and refill reminders go out automatically, and the record keeps itself.", screen: ScreenRefill },
];
const sideNav: [LucideIcon, string][] = [[ClipboardList, "Catalog"], [Package, "Orders"], [Users, "Patients"], [Pill, "Pharmacies"], [FolderLock, "Records"]];
const CHAPTER_MS = 6500;

function Walkthrough() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hover, setHover] = useState(false);
  const [focusIn, setFocusIn] = useState(false);
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const running = playing && !hover && !focusIn && onScreen;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % chapters.length), CHAPTER_MS);
    return () => window.clearTimeout(timer);
  }, [running, index]);

  // Choosing a chapter by hand stops the autoplay; the play button starts it again.
  const choose = (next: number, focus = false) => { setIndex(next); setPlaying(false); if (focus) tabs.current[next]?.focus(); };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = chapters.length - 1;
    const moves: Record<string, number> = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last };
    if (!(event.key in moves)) return;
    event.preventDefault();
    choose(moves[event.key], true);
  };
  const chapter = chapters[index];
  const Screen = chapter.screen;

  return <div ref={ref} id="walkthrough" className="ghb-walk" style={tone("--ghb-tone", chapter.tone)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
    <div className="ghb-walk-glow" aria-hidden="true" />
    <div className="ghb-walk-panel" role="tabpanel" id="ghb-walk-panel" aria-labelledby={`ghb-tab-${chapter.id}`}>
      <div className="ghb-window">
        <div className="ghb-window-bar" aria-hidden="true">
          <span className="ghb-dots"><i /><i /><i /></span>
          <span className="ghb-window-title"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />Example Clinic<em>/ {chapter.nav}</em></span>
          <span className="ghb-window-tag"><chapter.icon size={12} />{String(index + 1).padStart(2, "0")} · {chapter.label}</span>
        </div>
        <div className="ghb-app" aria-hidden="true">
          <ul className="ghb-app-side">
            <li className="ghb-app-new"><PenLine size={14} />New order</li>
            {sideNav.map(([Icon, label]) => <li key={label} data-on={label === chapter.nav}><Icon size={15} strokeWidth={1.8} />{label}</li>)}
          </ul>
          <div className="ghb-app-main" key={chapter.id}><Screen /></div>
        </div>
      </div>
      <div className="ghb-walk-caption">
        <p><strong>{chapter.title}</strong> {chapter.text}</p>
        <p className="ghb-note">Illustrative preview. Patients and orders are fictional.</p>
      </div>
    </div>
    <div className="ghb-walk-controls">
      <div className="ghb-tabs" role="tablist" aria-label="Product walkthrough chapters" onKeyDown={onKey} onFocus={() => setFocusIn(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusIn(false); }}>
        {chapters.map((item, position) => <button key={item.id} ref={element => { tabs.current[position] = element; }} id={`ghb-tab-${item.id}`} type="button" role="tab" aria-selected={position === index} aria-controls="ghb-walk-panel" tabIndex={position === index ? 0 : -1} onClick={() => choose(position)} style={tone("--ghb-tab", item.tone)}>
          <span className="ghb-tab-num" aria-hidden="true">{String(position + 1).padStart(2, "0")}</span>
          <item.icon size={16} aria-hidden="true" />
          <span className="ghb-tab-label">{item.label}</span>
          {position === index && <i className="ghb-tab-bar" key={`${index}-${running}`} data-run={running} style={{ animationDuration: `${CHAPTER_MS}ms` }} aria-hidden="true" />}
        </button>)}
      </div>
      <button type="button" className="ghb-play" aria-label={playing ? "Pause walkthrough" : "Play walkthrough"} onClick={() => setPlaying(value => !value)}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
    </div>
  </div>;
}

/* ---------- Order activity (illustrative feed beside the network facts) ---------- */

const feed: { icon: LucideIcon; tone: string; title: string; text: string }[] = [
  { icon: Send, tone: C.purple, title: "Order sent", text: "Testosterone Cypionate · to a pharmacy licensed in TX" },
  { icon: ShieldCheck, tone: C.blue, title: "Pharmacy review", text: "Prescription reviewed by the pharmacy" },
  { icon: FlaskConical, tone: C.green, title: "Compounding", text: "NAD+ Injection · prepared to the prescription" },
  { icon: Link2, tone: C.pink, title: "Payment link sent", text: "Example Patient B · patient-pay" },
  { icon: Truck, tone: C.green, title: "Shipped", text: "Tracking pushed to the dashboard" },
  { icon: Building2, tone: C.blue, title: "503B office-use order", text: "Delivered to the practice" },
  { icon: RefreshCw, tone: C.warm, title: "Refill reminder", text: "Sent from the patient record" },
  { icon: PackageCheck, tone: C.green, title: "Delivered", text: "Confirmation sent automatically" },
];

function Feed({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (reduced || !onScreen) return;
    const timer = window.setInterval(() => setTick(value => value + 1), 2800);
    return () => window.clearInterval(timer);
  }, [reduced, onScreen]);
  // Newest on top; the order number counts up so each arrival reads as a new event.
  const shown = Array.from({ length: 5 }, (_, offset) => ({ ...feed[(tick - offset + feed.length * 1000) % feed.length], id: `SL-${2041 + tick - offset}` }));
  return <div ref={ref} className="ghb-feed">
    <p className="ghb-feed-head"><Package size={15} aria-hidden="true" />Order activity<em>Illustrative</em></p>
    <ol className="ghb-feed-list" aria-hidden="true">{shown.map(item => <li key={item.id} style={tone("--ghb-c", item.tone)}>
      <span className="ghb-feed-icon"><item.icon size={15} /></span><p><strong>{item.title}</strong><span>{item.text}</span></p><code>{item.id}</code>
    </li>)}</ol>
    <p className="ghb-note">Illustrative feed, not live activity. Orders and patients are fictional.</p>
  </div>;
}

/* ---------- Content ---------- */

const roles = [
  { icon: <Stethoscope size={20} />, title: "Your practice", text: "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.", items: ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"] },
  { icon: <img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" />, title: "ScriptLinkRx", text: "Connects the two. One catalog, one order workflow and one place to track, pay and keep records.", items: ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"], us: true },
  { icon: <ShieldCheck size={20} />, title: "Partner pharmacies", text: "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.", items: ["Review every prescription", "Compound and dispense", "Ship to the clinic or the patient"] },
];

const features: { icon: LucideIcon; tone: string; title: string; text: string; art: string[]; href: string; link: string }[] = [
  { icon: Pill, tone: C.blue, title: "One catalog, 5,000+ SKUs", text: "Hormone therapy, weight management, sexual health, hair and skin, and general wellness, searched from one place.", art: ["Injectable", "Topical", "Oral"], href: "?view=sales-catalog", link: "View the catalog" },
  { icon: MapPin, tone: C.green, title: "State-licensure filtering", text: "Select the patient and the catalog only shows pharmacies licensed to ship to that state.", art: ["TX · shown", "FL · shown", "Not licensed · hidden"], href: "#coverage", link: "See coverage" },
  { icon: CreditCard, tone: C.pink, title: "Clinic-pay or patient-pay", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", art: ["Clinic pays", "Patient link"], href: "#walkthrough", link: "See checkout" },
  { icon: ShieldCheck, tone: C.purple, title: "Controlled substances", text: "For prescribers with a DEA registration. The order page names the pharmacy to send the prescription to.", art: ["DEA registration", "Your e-prescribing software"], href: "#faq", link: "Read the answer" },
  { icon: FolderLock, tone: C.warm, title: "Records for audits", text: "Directions, reason to compound, clinical notes, receipts and order history, kept per patient and per business.", art: ["Reason to compound", "Clinical notes", "Receipts"], href: "#trust", link: "How records work" },
  { icon: RefreshCw, tone: C.blue, title: "Follow-up handled", text: "Delivery confirmations and refill reminders go out automatically from the same patient record.", art: ["Delivered · confirmed", "Refill reminder sent"], href: "#walkthrough", link: "See tracking" },
];

const carts = [
  { tag: "503A", icon: UserRound, tone: C.blue, title: "Patient-specific prescriptions", text: "Compounded by a state-licensed pharmacy for one named patient.", rows: [["For", "One named patient"], ["Filled by", "State-licensed 503A pharmacy"], ["Ships to", "Clinic or patient"], ["Checkout", "Patient cart"]], href: `${SITE}/solutions/503a-compounding-pharmacy-ordering`, link: "503A ordering guide" },
  { tag: "503B", icon: Building2, tone: C.purple, title: "Office-use medications", text: "Compounded in batches by an FDA-registered outsourcing facility, after your clinic enrolls with that facility.", rows: [["For", "In-office administration"], ["Filled by", "FDA-registered 503B facility"], ["Ships to", "Your practice"], ["Checkout", "Office cart"]], href: `${SITE}/solutions/503b-office-use-ordering`, link: "503B ordering guide" },
];

const days: { icon: LucideIcon; tone: string; type: string; uses: string; steps: [string, string][] }[] = [
  { icon: Sparkles, tone: C.pink, type: "Med spa", uses: "503B office cart · patient link", steps: [["8:30 am", "Restocks office-use products in the 503B cart, from a facility the clinic is enrolled with."], ["11:00 am", "Orders a patient-specific topical for a patient in Florida. Only pharmacies licensed in Florida appear."], ["2:15 pm", "Sends that patient a secure payment link."], ["4:45 pm", "Sees the office-use order marked as shipped to the practice."]] },
  { icon: Stethoscope, tone: C.blue, type: "Hormone therapy practice", uses: "503A · clinic-pay · refills", steps: [["9:00 am", "A prescriber signs an injectable prescription and the order goes out in under a minute."], ["12:30 pm", "Pharmacy review and compounding show in the same order list."], ["3:00 pm", "The clinic pays at checkout and bills the patient itself."], ["5:10 pm", "A refill reminder goes out from the same patient record."]] },
  { icon: Video, tone: C.green, type: "Telehealth company", uses: "State filtering · ship to patient", steps: [["7:45 am", "Patients in Texas, Ohio and Arizona: each catalog is filtered to pharmacies licensed in that patient’s state."], ["10:20 am", "Orders ship straight to each patient’s address."], ["1:30 pm", "Live tracking is pushed to the dashboard."], ["6:00 pm", "Delivery confirmations go out automatically."]] },
  { icon: HeartPulse, tone: C.warm, type: "Wellness clinic", uses: "Price view · records", steps: [["8:50 am", "Compares each pharmacy’s price on a product before ordering."], ["11:40 am", "Keeps directions, the reason to compound and clinical notes with the order."], ["2:00 pm", "A DEA-registered prescriber sends a controlled-substance prescription to the pharmacy the order page names."], ["4:30 pm", "Pulls receipts and order history for a board inquiry."]] },
];

const trust: [LucideIcon, string, string][] = [
  [ShieldCheck, "Independently licensed", "Each partner pharmacy is responsible for its own compliance and reviews every prescription."],
  [MapPin, "Filtered by state", "The catalog only shows products from pharmacies licensed to ship to the patient’s state."],
  [FolderLock, "Separate by design", "Patient prescriptions and office-use orders are kept in separate carts and records."],
  [Stethoscope, "Prescribed by your clinicians", "Every prescription is signed by a licensed prescriber for an identified patient. ScriptLinkRx does not prescribe."],
];

const steps = [
  { tag: "Demo", title: "See it with your own workflow", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", href: "?view=request-demo", link: "Book a demo" },
  { tag: "Register", title: "Add your business and prescriber details", text: "Register online and complete onboarding with your business and prescriber details.", href: "?view=register", link: "Get started" },
  { tag: "Order", title: "Order once your account is activated", text: "Patient prescriptions and office-use orders, from the same login.", href: "?view=sales-catalog", link: "View the catalog" },
];

/* ---------- Page ---------- */

export function GithubLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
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
    <header className="ghb-header">
      <div className="ghb-wrap ghb-header-row">
        <Brand />
        <nav className="ghb-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="ghb-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="ghb-login" href="?view=login">Log in</a>
          <a className="ghb-button ghb-button-line ghb-button-small ghb-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="ghb-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="ghb-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="ghb-mobile-nav" className="ghb-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="ghb-button ghb-button-solid" href="?view=request-demo">Book a demo</a>
        <a className="ghb-button ghb-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="ghb-hero" aria-labelledby="ghb-hero-title">
      <div className="ghb-hero-bg" aria-hidden="true"><PixelField className="ghb-pixels" reduced={reduced} /></div>
      <div className="ghb-wrap ghb-row" data-lit="true" style={tone("--ghb-accent", C.green)}>
        <div className="ghb-rail ghb-rail-hero" aria-hidden="true"><i className="ghb-rail-fill" /><span className="ghb-node ghb-node-brand"><img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" /></span></div>
        <div className="ghb-hero-body">
          <a className="ghb-pill" href="#coverage"><span>Network</span>17 partner pharmacies, licensed across all 50 states and DC<ArrowRight size={14} aria-hidden="true" /></a>
          <h1 id="ghb-hero-title"><span>Prescribe it. Order it.</span> <span className="ghb-glow-text">Track it to the door.</span></h1>
          <p className="ghb-hero-lede">ScriptLinkRx is the compounding medications ordering platform for clinics, med spas and telehealth practices: one login to 17 partner pharmacies, from licensed 503A compounding pharmacies to FDA-registered 503B outsourcing facilities.</p>
          <div className="ghb-actions">
            <a className="ghb-button ghb-button-solid" href="?view=request-demo">Book a demo</a>
            <a className="ghb-button ghb-button-line" href="?view=register">Get started</a>
            <a className="ghb-textlink" href="?view=sales-catalog">View the catalog <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <Walkthrough />
        </div>
      </div>
    </section>

    <section className="ghb-logos" aria-label="Partner pharmacies">
      <div className="ghb-wrap ghb-row">
        <div className="ghb-rail" aria-hidden="true" />
        <div className="ghb-logos-body">
          <p>Every order is filled by an independently licensed pharmacy or outsourcing facility.</p>
          <div className="ghb-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
            <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
          </div>
          <p className="ghb-note">Selected network partners. Logos and trademarks belong to their respective owners.</p>
        </div>
      </div>
    </section>

    <div className="ghb-river">
      <Chapter id="network" accent={C.green} icon={Network} label="Network" title={<><span>17 partner pharmacies behind one account.</span> Licensed 503A pharmacies and FDA-registered 503B facilities, with licenses across all 50 states and DC.</>}>
        <div className="ghb-split">
          <div>
            <dl className="ghb-stats">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
            <p className="ghb-body">Every order goes to an independently licensed pharmacy or outsourcing facility. ScriptLinkRx routes it there and shows you where it is, in one list.</p>
            <a className="ghb-textlink" href="#coverage">See coverage by state <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <Feed reduced={reduced} />
        </div>
      </Chapter>

      <Chapter id="roles" accent={C.blue} icon={Users} label="Who does what" title={<><span>Not a pharmacy. Not a prescriber.</span> The platform between your practice and the pharmacies that fill your orders.</>}>
        <ol className="ghb-flow" aria-hidden="true"><li>Practice</li><li>ScriptLinkRx</li><li>Pharmacy</li></ol>
        <div className="ghb-roles">{roles.map(role => <article key={role.title} className={role.us ? "ghb-role-us" : undefined}>
          <span className="ghb-role-icon" aria-hidden="true">{role.icon}</span><h3>{role.title}</h3><p>{role.text}</p>
          <ul>{role.items.map(item => <li key={item}><Check size={14} aria-hidden="true" />{item}</li>)}</ul>
        </article>)}</div>
      </Chapter>

      <Chapter id="features" accent={C.purple} icon={Layers} label="Platform" title={<><span>Everything an order needs, in one account.</span> From a 5,000+ SKU catalog to the records an audit asks for.</>}>
        <div className="ghb-cards">{features.map(item => <article key={item.title} className="ghb-card" style={tone("--ghb-c", item.tone)}>
          <div className="ghb-card-art" aria-hidden="true"><span className="ghb-card-icon"><item.icon size={22} strokeWidth={1.7} /></span><ul>{item.art.map(line => <li key={line}>{line}</li>)}</ul></div>
          <div className="ghb-card-body"><h3>{item.title}</h3><p>{item.text}</p><a className="ghb-textlink" href={item.href}>{item.link} <ArrowRight size={15} aria-hidden="true" /></a></div>
        </article>)}</div>
      </Chapter>

      <Chapter id="sourcing" accent={C.pink} icon={Package} label="503A & 503B" title={<><span>503A for your patients. 503B for your practice.</span> One account runs both, in separate carts, checkouts and records.</>}>
        <div className="ghb-pair">{carts.map(cart => <article key={cart.tag} className="ghb-cart" style={tone("--ghb-c", cart.tone)}>
          <p className="ghb-cart-tag"><cart.icon size={16} aria-hidden="true" />{cart.tag}</p>
          <h3>{cart.title}</h3><p>{cart.text}</p>
          <dl>{cart.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
          <a className="ghb-textlink" href={cart.href}>{cart.link} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </article>)}</div>
        <p className="ghb-note">Controlled substances are available to prescribers with a DEA registration.</p>
      </Chapter>

      <Chapter id="coverage" accent={C.blue} icon={MapPin} label="Coverage" title={<><span>Your patient’s state decides what you see.</span> Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</>}>
        <div className="ghb-coverage"><LandingCoverage /></div>
        <p className="ghb-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </Chapter>

      <Chapter id="days" accent={C.warm} icon={Clock} label="A day of orders" title={<><span>What a day of orders can look like.</span> One scenario for each kind of practice that orders through ScriptLinkRx.</>}>
        <p className="ghb-disclaimer">Illustrative scenarios, not customer stories. Practice types are examples; times, patients and orders are fictional.</p>
        <div className="ghb-days">{days.map(day => <article key={day.type} className="ghb-day" style={tone("--ghb-c", day.tone)}>
          <div className="ghb-day-head"><span aria-hidden="true"><day.icon size={18} /></span><h3>{day.type}</h3><em>Illustrative scenario</em></div>
          <ol>{day.steps.map(([time, text]) => <li key={time}><time>{time}</time><p>{text}</p></li>)}</ol>
          <p className="ghb-day-uses">{day.uses}</p>
        </article>)}</div>
      </Chapter>

      <Chapter id="trust" accent={C.green} icon={ShieldCheck} label="Compliance" title={<><span>Licensed pharmacies, built in.</span> Every order is filled by an independently licensed pharmacy or outsourcing facility that reviews the prescription.</>}>
        <div className="ghb-trust">
          <ul className="ghb-trust-list">{trust.map(([Icon, title, text]) => <li key={title}><Icon size={18} aria-hidden="true" /><div><strong>{title}</strong><p>{text}</p></div></li>)}</ul>
          <div className="ghb-badge">
            <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />
            <p><strong>ScriptLinkRx is LegitScript certified.</strong> It is not a pharmacy and not a prescriber, and it does not compound, dispense or ship medications.</p>
            <p className="ghb-note">Compounded medications are not FDA-approved. The FDA does not review them for safety, effectiveness or quality before they are dispensed.</p>
          </div>
        </div>
      </Chapter>

      <Chapter id="start" accent={C.purple} icon={Rocket} label="Getting started" title={<><span>Start with the practice you already run.</span> Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</>}>
        <ol className="ghb-steps">{steps.map((step, index) => <li key={step.tag}>
          <span className="ghb-step-num" aria-hidden="true">{index + 1}</span>
          <p className="ghb-step-tag">Step {index + 1} · {step.tag}</p><h3>{step.title}</h3><p>{step.text}</p>
          <a className="ghb-textlink" href={step.href}>{step.link} <ArrowRight size={15} aria-hidden="true" /></a>
        </li>)}</ol>
      </Chapter>

      <Chapter id="faq" accent={C.blue} icon={FileText} label="FAQ" title={<><span>Fair questions.</span> Straight answers.</>}>
        <div className="ghb-faq">
          <p className="ghb-body">More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
          <div className="ghb-faq-list">{faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`ghb-faq-${index}`} id={`ghb-faq-q-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`ghb-faq-${index}`} role="region" aria-labelledby={`ghb-faq-q-${index}`} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}</div>
        </div>
      </Chapter>

      <Chapter id="cta" accent={C.green} icon={Send} label="Next step" bare>
        <div className="ghb-closing">
          <PixelField className="ghb-closing-pixels" reduced={reduced} cell={10} />
          <h2 id="ghb-cta-title">Bring every compounding order into one place.</h2>
          <p>ScriptLinkRx filters the catalog to the patient’s state, sends the order to a licensed pharmacy and tracks it to the door.</p>
          <div className="ghb-actions"><a className="ghb-button ghb-button-solid" href="?view=request-demo">Book a demo</a><a className="ghb-button ghb-button-line" href="?view=register">Get started</a></div>
        </div>
      </Chapter>
    </div>

    <footer className="ghb-footer">
      <div className="ghb-wrap">
        <div className="ghb-footer-top">
          <div className="ghb-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="ghb-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="ghb-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="ghb-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
