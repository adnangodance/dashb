import { useEffect, useRef, useState, type ReactNode } from "react";
import { Activity, ArrowRight, ArrowUpRight, BellRing, Box, Building2, Check, ChevronRight, CircleDashed, CircleDot, ClipboardList, CreditCard, FileSignature, FileText, FlaskConical, FolderLock, HeartPulse, History, Inbox, KeyRound, Leaf, Link2, MapPin, Menu, MousePointerClick, NotebookPen, Plus, Receipt, RefreshCw, Scale, Search, ShieldCheck, Sparkles, Stethoscope, Truck, UserRound, Users, X } from "lucide-react";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import coverage from "./coverage-map.json";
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
import "./LandingLinear.css";

// Laid out after linear.app: a near-black page (#08090a), Inter at weights 510 / 590, hairline
// borders, numbered feature sections ("1.0 Catalog") and app-style mock-ups in place of pictures.
// Copy and figures follow the live scriptlinkrx.com as read on 7 December 2026. Patients, order
// numbers and activity inside the mock-ups are fictional; no prices are shown.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#catalog" },
  { label: "How it works", href: "#how-it-works" },
  { label: "503A & 503B", href: "#figures" },
  { label: "Network", href: "#network" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "Partner pharmacies" },
  { value: "5,000+", label: "Product SKUs" },
  { value: "1,250+", label: "Clinics" },
  { value: "50", label: "States and DC" },
];

// Licensed-partner counts come from the bundled directory snapshot, the same data as the map.
const stateIds = ["TX", "FL", "NY", "CA", "CO", "WA"];
const snapshotStates = stateIds.map(id => coverage.states.find(state => state.id === id)).filter((state): state is (typeof coverage.states)[number] => Boolean(state));
const snapshotTotal = Math.max(...coverage.states.map(state => state.partners.length));

const preparations = [
  { name: "Testosterone Cypionate", form: "Injectable", path: "503A", logo: rush, pharmacy: "Rush Pharmacy" },
  { name: "NAD+ Injection", form: "Injectable", path: "503A", logo: pharmko, pharmacy: "Pharmko" },
  { name: "Sermorelin", form: "Injectable", path: "503A", logo: striker, pharmacy: "Striker Pharmacy" },
  { name: "Glutathione", form: "Injectable", path: "503B", logo: precision, pharmacy: "Precision Compounding" },
  { name: "Tri-Mix", form: "Injectable", path: "503A", logo: thesis, pharmacy: "Thesis Pharmacy" },
];

const board = [
  { title: "Pharmacy review", icon: CircleDashed, tone: "muted", orders: [{ id: "ORD-4218", name: "Sermorelin", meta: "503A · TX" }, { id: "ORD-4217", name: "NAD+ Injection", meta: "503A · FL" }] },
  { title: "Compounding", icon: CircleDot, tone: "yellow", orders: [{ id: "ORD-4212", name: "Testosterone Cypionate", meta: "503A · TX" }, { id: "ORD-4209", name: "Tri-Mix", meta: "503A · CO" }, { id: "ORD-4206", name: "Glutathione", meta: "503B · Office use" }] },
  { title: "Shipped", icon: Truck, tone: "accent", orders: [{ id: "ORD-4198", name: "Nandrolone Decanoate", meta: "503A · NY" }, { id: "ORD-4195", name: "Sermorelin", meta: "503A · WA" }] },
  { title: "Delivered", icon: Check, tone: "green", orders: [{ id: "ORD-4181", name: "Testosterone Cypionate", meta: "503A · TX" }, { id: "ORD-4176", name: "NAD+ Injection", meta: "503A · FL" }] },
];

const steps = [
  { icon: Stethoscope, title: "Spot the need", text: "A patient needs a custom formula, strength or delivery method you can’t stock." },
  { icon: MousePointerClick, title: "Submit in clicks", text: "Build the order in the portal with prescriber, patient and product, and send it in under a minute. No paperwork, no faxes." },
  { icon: FlaskConical, title: "The pharmacy compounds it", text: "The order routes to a partner pharmacy licensed in the patient’s state." },
  { icon: Truck, title: "Track every mile", text: "Shipped to the clinic or straight to the patient, with live tracking pushed to your dashboard." },
  { icon: BellRing, title: "Follow-up handled", text: "Delivery confirmations and refill reminders go out automatically." },
];

const compare = [
  ["Pharmacies", "17", "17"], ["Logins", "17", "1"], ["Workflows", "17", "1"], ["Platforms", "Multiple vendors", "1"], ["Overhead", "High", "Lower"],
];

const reasons = [
  "Every order is filled by an independently licensed pharmacy or outsourcing facility.",
  "The catalog only shows products from pharmacies licensed to ship to the patient’s state.",
  "Each pharmacy’s price is shown before the order is placed.",
  "Patient prescriptions and office-use orders are kept in separate carts and records.",
  "A wide range of dosage forms, prepared to each patient’s prescription.",
];

const specialties = [
  { icon: Activity, title: "Hormone Therapy", text: "Injectable, topical and oral preparations.", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { icon: Scale, title: "Weight Management", text: "Patient-specific prescriptions for medically supervised programs.", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { icon: HeartPulse, title: "Sexual Health", text: "Patient-specific preparations.", href: `${SITE}/blog#sexual-wellness` },
  { icon: Sparkles, title: "Hair & Skin", text: "Topical and oral formulations for dermatology and aesthetic practices.", href: `${SITE}/blog#skin-aesthetics` },
  { icon: Leaf, title: "General Health & Wellness", text: "Topical, oral and injectable preparations.", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

const records = [
  { icon: NotebookPen, title: "Directions" }, { icon: FlaskConical, title: "Reason to compound" }, { icon: ClipboardList, title: "Clinical notes" },
  { icon: FileSignature, title: "Prescription records" }, { icon: Receipt, title: "Receipts" }, { icon: History, title: "Order history" },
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
  { label: "Product", links: [{ label: "Catalog", href: "#catalog" }, { label: "Prescribe & pay", href: "#checkout" }, { label: "Tracking", href: "#tracking" }, { label: "Records", href: "#records" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#network" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
  { label: "Connect", links: [{ label: "Request a demo", href: "?view=request-demo" }, { label: "Get started", href: "?view=register" }, { label: "Log in", href: "?view=login" }, { label: "hello@scriptlinkrx.com", href: "mailto:hello@scriptlinkrx.com" }] },
];

function Brand() {
  return <a className="ln-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /><span>ScriptLinkRx</span></a>;
}

// Numbered section opener, as on linear.app: "1.0 Catalog →", a large heading and one paragraph.
function Feature({ id, number, label, title, children, link }: { id: string; number: string; label: string; title: ReactNode; children: ReactNode; link?: { label: string; href: string } }) {
  return <div className="ln-feature-head">
    <p className="ln-number"><span>{number}</span>{label}<ChevronRight size={13} aria-hidden="true" /></p>
    <h2 id={`${id}-title`}>{title}</h2>
    <div><p>{children}</p>{link && <a className="ln-more" href={link.href}>{link.label}<ArrowRight size={14} aria-hidden="true" /></a>}</div>
  </div>;
}

function Points({ number, items }: { number: number; items: { title: string; text: string }[] }) {
  return <ul className="ln-points">{items.map((item, index) => <li key={item.title}><span>{number}.{index + 1}</span><strong>{item.title}</strong><p>{item.text}</p></li>)}</ul>;
}

// Hero figure: one order, shown the way the product would show it, moving through its four
// stages. Illustrative only; the whole window is hidden from assistive tech and described by
// its caption. Under reduced motion it holds still on "Compounding".
const stages = [
  { label: "Pharmacy review", tone: "muted", icon: CircleDashed, note: "Rush Pharmacy is reviewing the prescription." },
  { label: "Compounding", tone: "yellow", icon: CircleDot, note: "Compounding at Rush Pharmacy, licensed in TX." },
  { label: "Shipped", tone: "accent", icon: Truck, note: "Shipped to the patient. Tracking is live." },
  { label: "Delivered", tone: "green", icon: Check, note: "Delivered. Refill reminder scheduled." },
];
const activity = [
  { text: "Order built from the catalog", note: "prescriber, patient, product", tone: "muted", at: 0 },
  { text: "Prescription signed by the prescriber", tone: "accent", at: 0 },
  { text: "Paid by the clinic", tone: "green", at: 0 },
  { text: "Sent to Rush Pharmacy", note: "licensed in TX", tone: "muted", at: 0 },
  { text: "Pharmacy review passed, compounding started", tone: "yellow", at: 1 },
  { text: "Shipped to the patient, tracking pushed to the dashboard", tone: "accent", at: 2 },
  { text: "Delivered. Confirmation sent, refill reminder set", tone: "green", at: 3 },
];
const upcoming = ["Waiting on pharmacy review", "Tracking appears here when it ships", "Delivery confirmation goes out automatically"];
const heroOrders = board.flatMap((column, stage) => column.orders.map(order => ({ ...order, stage })));

function HeroApp() {
  const [stage, setStage] = useState(1);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setStage(value => (value + 1) % stages.length), 3200);
    return () => window.clearInterval(timer);
  }, []);
  const current = stages[stage];
  return <figure className="ln-app">
    <div className="ln-app-stage" aria-hidden="true">
      <div className="ln-app-frame">
        <aside className="ln-app-side">
          <p className="ln-app-team"><span><img src={landingAsset("new_logo.svg")} width="14" height="11" alt="" /></span>Example Clinic</p>
          <ul>
            <li><Inbox size={14} />Inbox<em>3</em></li>
            <li data-on="true"><Box size={14} />Orders</li>
            <li><Users size={14} />Patients</li>
            <li><Search size={14} />Catalog</li>
          </ul>
          <p className="ln-app-group">Carts</p>
          <ul><li><UserRound size={14} />503A · Patient</li><li><Building2 size={14} />503B · Office use</li></ul>
          <p className="ln-app-group">Records</p>
          <ul><li><RefreshCw size={14} />Refills</li><li><FolderLock size={14} />Order history</li></ul>
        </aside>
        <div className="ln-app-list">
          <p className="ln-app-bar">Orders<span>{heroOrders.length}</span></p>
          <ul>{heroOrders.map(order => {
            const live = order.id === "ORD-4212";
            const state = stages[live ? stage : order.stage];
            return <li key={order.id} data-on={live}>
              <state.icon size={14} data-tone={state.tone} />
              <div><strong>{order.name}</strong><small>{order.id} · {order.meta}</small></div>
            </li>;
          })}</ul>
        </div>
        <div className="ln-app-main">
          <p className="ln-app-bar"><span>Orders</span><ChevronRight size={12} /><b>ORD-4212</b><i className="ln-app-status" data-tone={current.tone}><current.icon size={12} />{current.label}</i></p>
          <div className="ln-app-doc">
            <h3>Testosterone Cypionate</h3>
            <p className="ln-app-desc">Patient-specific prescription for Example Patient, Austin, Texas. Routed to a partner pharmacy licensed in the patient’s state.</p>
            <ol className="ln-app-track">{stages.map((item, index) => <li key={item.label} data-done={index <= stage} data-now={index === stage}><i />{item.label}</li>)}</ol>
            <p className="ln-app-label">Activity</p>
            <ol className="ln-activity">
              {activity.filter(item => item.at <= stage).map(item => <li key={item.text}><i data-tone={item.tone} />{item.text}{item.note && <small>{item.note}</small>}</li>)}
              {stage < upcoming.length && <li key={`next-${stage}`} data-next="true"><i />{upcoming[stage]}</li>}
            </ol>
          </div>
        </div>
        <aside className="ln-app-props">
          <p className="ln-app-label">Properties</p>
          <dl>
            <div><dt>Status</dt><dd><current.icon size={13} data-tone={current.tone} />{current.label}</dd></div>
            <div><dt>Pathway</dt><dd><UserRound size={13} />503A · Patient-specific</dd></div>
            <div><dt>Pharmacy</dt><dd><img src={rush} alt="" />Rush Pharmacy</dd></div>
            <div><dt>Patient state</dt><dd><MapPin size={13} />Texas</dd></div>
            <div><dt>Payment</dt><dd><CreditCard size={13} />Clinic pays</dd></div>
            <div><dt>Ships to</dt><dd><Truck size={13} />Patient</dd></div>
            <div><dt>Refills</dt><dd><RefreshCw size={13} />On this record</dd></div>
          </dl>
        </aside>
      </div>
      <div className="ln-app-float">
        <p><current.icon size={14} data-tone={current.tone} /><strong>ORD-4212</strong><span>{current.label}</span></p>
        <div>{stages.map((item, index) => <i key={item.label} data-done={index <= stage} />)}</div>
        <small key={stage}>{current.note}</small>
      </div>
    </div>
    <figcaption>Illustrative preview of one order moving from pharmacy review to delivery. Patient, order numbers and activity are fictional.</figcaption>
  </figure>;
}

// Isometric plate for FIG 0.3: a rhombus centred on (cx, cy).
const plate = (cx: number, cy: number, w = 60, h = 32) => `M${cx} ${cy - h}L${cx + w} ${cy}L${cx} ${cy + h}L${cx - w} ${cy}Z`;
const plateLine = (cx: number, cy: number, v: number, from: number, to: number, w = 60, h = 32) => `M${cx + (from + v) * w / 2} ${cy + (from - v) * h / 2}L${cx + (to + v) * w / 2} ${cy + (to - v) * h / 2}`;

function FigureArt({ kind }: { kind: number }) {
  if (kind === 0) return <svg className="ln-fig-art" viewBox="4 10 312 176" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="ln-fan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d0d6e0" stopOpacity=".28" /><stop offset="1" stopColor="#7170ff" /></linearGradient>
      <radialGradient id="ln-fan-glow"><stop offset="0" stopColor="#7170ff" stopOpacity=".5" /><stop offset="1" stopColor="#7170ff" stopOpacity="0" /></radialGradient>
    </defs>
    <ellipse cx="160" cy="150" rx="120" ry="52" fill="url(#ln-fan-glow)" />
    {Array.from({ length: 17 }, (_, index) => {
      const x = 16 + index * 18;
      const y = 26 + Math.abs(index - 8) * 1.6;
      return <g key={index}>
        <path d={`M${x} ${y}C${x} ${y + 74} 160 ${82 - Math.abs(index - 8) * 2} 160 140`} stroke="url(#ln-fan)" strokeWidth="1" />
        <circle cx={x} cy={y} r="5.5" fill="#191a1b" stroke="#ffffff38" />
        <circle cx={x} cy={y} r="1.6" fill="#d0d6e0" />
      </g>;
    })}
    <rect x="103" y="140" width="114" height="34" rx="9" fill="#141516" stroke="#7170ff" />
    <circle cx="121" cy="157" r="6" fill="#7170ff" fillOpacity=".25" stroke="#a9a8ff" />
    <text x="135" y="161" fill="#f7f8f8" fontSize="11.5" fontWeight="510">1 login</text>
    <path d="M196 153l4 4-4 4" stroke="#a9a8ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
  if (kind === 1) return <svg className="ln-fig-art" viewBox="22 36 276 158" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="ln-plate-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7170ff" stopOpacity=".55" /><stop offset="1" stopColor="#7170ff" stopOpacity=".12" /></linearGradient>
      <linearGradient id="ln-plate-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0bf00" stopOpacity=".42" /><stop offset="1" stopColor="#f0bf00" stopOpacity=".08" /></linearGradient>
    </defs>
    {[{ cx: 90, color: "#a9a8ff", fill: "url(#ln-plate-a)", label: "503A · Patient" }, { cx: 230, color: "#f0cf55", fill: "url(#ln-plate-b)", label: "503B · Office use" }].map(stack => <g key={stack.cx}>
      {[-60, 60, 0].map(dx => <path key={dx} d={`M${stack.cx + dx} ${dx ? 76 : 108}v48`} stroke={stack.color} strokeOpacity=".28" strokeDasharray="2 3" />)}
      <path d={plate(stack.cx, 124)} fill="#0f1011" stroke={stack.color} strokeOpacity=".3" />
      <path d={plate(stack.cx, 100)} fill="#141516" stroke={stack.color} strokeOpacity=".5" />
      <path d={plate(stack.cx, 76)} fill="#191a1b" />
      <path d={plate(stack.cx, 76)} fill={stack.fill} stroke={stack.color} />
      {[.45, 0, -.45].map((v, index) => <path key={v} d={plateLine(stack.cx, 76, v, -.55, index === 0 ? .5 : index === 1 ? .2 : -.05)} stroke="#f7f8f8" strokeOpacity={index === 0 ? .9 : .5} strokeWidth="2" strokeLinecap="round" />)}
      <text x={stack.cx} y="184" fill={stack.color} fontSize="10.5" textAnchor="middle" className="ln-fig-mono">{stack.label}</text>
    </g>)}
  </svg>;
  return <div className="ln-fig-art ln-fig-prices" aria-hidden="true">
    {[{ name: "Rush Pharmacy", image: rush }, { name: "Pharmko", image: pharmko }, { name: "Striker Pharmacy", image: striker }].map((item, index) => <p key={item.name} data-on={index === 1}>
      <img src={item.image} alt="" loading="lazy" />{item.name}<span>$<i /><i /><i /></span>
    </p>)}
  </div>;
}

const figures = [
  { fig: "FIG 0.2", title: "One login", text: "17 pharmacies, 1 login, 1 workflow. The whole network sits behind one account and one catalog." },
  { fig: "FIG 0.3", title: "Two carts", text: "503A for your patients, 503B for your practice. Patient prescriptions and office-use orders stay in separate carts and records." },
  { fig: "FIG 0.4", title: "Priced up front", text: "Each pharmacy’s price is shown before the order is placed, next to the pharmacy that will fill it." },
];

export function LinearLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [stateId, setStateId] = useState(snapshotStates[0]?.id ?? "");
  const [payer, setPayer] = useState<"clinic" | "patient">("clinic");
  const [signed, setSigned] = useState(false);
  const selectedState = snapshotStates.find(state => state.id === stateId) ?? snapshotStates[0];

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 961px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <header className="ln-header">
      <div className="ln-header-row">
        <Brand />
        <nav className="ln-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="ln-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="ln-login" href="?view=login">Log in</a>
          <a className="ln-button ln-button-small ln-header-start" href="?view=register">Get started</a>
          <button ref={menuButton} className="ln-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="ln-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="ln-mobile-nav" className="ln-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="ln-button" href="?view=register">Get started</a>
        <a className="ln-button ln-button-ghost" href="?view=request-demo">Request a demo</a>
      </nav>}
    </header>

    <section id="hero" className="ln-hero" aria-labelledby="ln-hero-title">
      <div className="ln-container">
        <a className="ln-pill" href="#network"><span>Network</span>17 partner pharmacies, licensed in all 50 states<ArrowRight size={13} aria-hidden="true" /></a>
        <h1 id="ln-hero-title">The ordering system for compounded medications.</h1>
        <div className="ln-hero-row">
          <p>Purpose-built for clinics, med spas and telehealth practices. Order from licensed 503A and 503B pharmacies through one catalog, with prescribing, payment and live tracking in one place.</p>
          <div className="ln-actions"><a className="ln-button" href="?view=register">Get started</a><a className="ln-button ln-button-ghost" href="?view=request-demo">Request a demo<ArrowRight size={15} aria-hidden="true" /></a></div>
        </div>
      </div>
      <div className="ln-container ln-container-wide"><HeroApp /></div>
    </section>

    <section className="ln-logos ln-container" aria-label="Partner pharmacies">
      <p>Filled by independently licensed pharmacies and outsourcing facilities.</p>
      <ul>{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" />{item.name}</li>)}</ul>
      <small>Selected network partners. Logos and trademarks belong to their respective owners.</small>
    </section>

    <section id="figures" className="ln-section ln-container" aria-labelledby="ln-intro-title">
      <p className="ln-fig-label">FIG 0.1</p>
      <h2 id="ln-intro-title" className="ln-statement">One account for the whole network. <span>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B facilities. You order both from the same place.</span></h2>
      <div className="ln-figs">
        {figures.map((item, index) => <article key={item.fig}>
          <div className="ln-fig-stage"><FigureArt kind={index} /></div>
          <p className="ln-fig-label">{item.fig}</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>)}
      </div>
      <div className="ln-compare" role="table" aria-label="The old way compared with ScriptLinkRx">
        <div role="row" className="ln-compare-head"><span role="columnheader" /><span role="columnheader">The old way</span><span role="columnheader"><img src={landingAsset("new_logo.svg")} width="15" height="12" alt="" />The ScriptLinkRx way</span></div>
        {compare.map(([label, before, after]) => <div role="row" key={label}><span role="rowheader">{label}</span><span role="cell">{before}</span><span role="cell">{after}</span></div>)}
        <div role="row" className="ln-compare-foot"><span role="rowheader" /><span role="cell">Complex. Costly. Hard to scale.</span><span role="cell">Simple. Unified. Built for growth.</span></div>
      </div>
    </section>

    <section id="catalog" className="ln-section ln-container" aria-labelledby="catalog-title">
      <Feature id="catalog" number="1.0" label="Catalog" title={<>Start from the patient. See only what can ship to them.</>} link={{ label: "View catalog", href: "?view=sales-catalog" }}>Select the patient and the catalog narrows to products from pharmacies licensed in that patient’s state, with each pharmacy’s price shown before the order is placed.</Feature>
      <div className="ln-glow"><div className="ln-panel ln-catalog">
        <div className="ln-catalog-filter">
          <p className="ln-app-label">Patient state</p>
          <div className="ln-state-tabs" role="group" aria-label="Patient state">{snapshotStates.map(state => <button key={state.id} type="button" aria-pressed={state.id === selectedState?.id} onClick={() => setStateId(state.id)}>{state.id}</button>)}</div>
          {selectedState && <div className="ln-catalog-count" aria-live="polite">
            <p><strong>{selectedState.partners.length}</strong><span>partner pharmacies licensed in {selectedState.name}</span></p>
            <div className="ln-pips" aria-hidden="true">{Array.from({ length: snapshotTotal }, (_, index) => <i key={index} data-on={index < selectedState.partners.length} />)}</div>
            <small>From the saved directory snapshot</small>
          </div>}
        </div>
        <div className="ln-catalog-list">
          <div className="ln-panel-bar"><span className="ln-panel-title"><Search size={14} aria-hidden="true" />Catalog</span>{selectedState && <span className="ln-chip"><MapPin size={12} aria-hidden="true" />Ships to {selectedState.id}</span>}</div>
          <ul className="ln-rows">
            {preparations.map(item => <li key={item.name}>
              <CircleDot size={14} aria-hidden="true" />
              <strong>{item.name}</strong>
              <span className="ln-chip">{item.form}</span>
              <span className="ln-chip" data-path={item.path}>{item.path}</span>
              <span className="ln-row-pharmacy"><img src={item.logo} alt="" loading="lazy" />{item.pharmacy}</span>
              <span className="ln-row-price">Price shown before checkout</span>
            </li>)}
          </ul>
          <p className="ln-panel-note">Illustrative catalog rows. Confirm current availability in your account.</p>
        </div>
      </div></div>
      <Points number={1} items={[
        { title: "Filtered by state", text: "Only products from pharmacies licensed to ship to the patient’s state." },
        { title: "Priced up front", text: "Each pharmacy’s price before the order is placed." },
        { title: "Address validation", text: "Patient records live in the platform, with address validation." },
        { title: "Dosage forms", text: "A wide range, prepared to each patient’s prescription." },
      ]} />
    </section>

    <section id="checkout" className="ln-section ln-container" aria-labelledby="checkout-title">
      <Feature id="checkout" number="2.0" label="Prescribe & pay" title={<>Signed, paid and sent in under a minute.</>}>Build the order with prescriber, patient and product. The prescriber signs, you choose who pays, and the order goes to the dispensing pharmacy. No paperwork, no faxes.</Feature>
      <div className="ln-duo">
        <div className="ln-glow"><div className="ln-panel ln-compose">
          <div className="ln-panel-bar"><span className="ln-panel-title"><FileText size={14} aria-hidden="true" />New order</span><span className="ln-chip" data-path="503A">503A · Patient-specific</span></div>
          <dl>
            <div><dt>Patient</dt><dd><UserRound size={14} aria-hidden="true" />Example Patient · Texas</dd></div>
            <div><dt>Product</dt><dd><Box size={14} aria-hidden="true" />Testosterone Cypionate</dd></div>
            <div><dt>Pharmacy</dt><dd><img src={rush} alt="" loading="lazy" />Rush Pharmacy</dd></div>
            <div data-ok={signed}><dt>Prescriber</dt><dd>{signed ? <Check size={14} aria-hidden="true" /> : <Stethoscope size={14} aria-hidden="true" />}{signed ? "Signed" : "Signature needed"}</dd></div>
            <div><dt>Payment</dt><dd>{payer === "clinic" ? <><Building2 size={14} aria-hidden="true" />Clinic pays, bills the patient</> : <><Link2 size={14} aria-hidden="true" />Secure link sent to the patient</>}</dd></div>
          </dl>
          <div className="ln-compose-actions">
            <div className="ln-toggle" role="group" aria-label="Who pays">
              <button type="button" aria-pressed={payer === "clinic"} onClick={() => setPayer("clinic")}>Clinic pays</button>
              <button type="button" aria-pressed={payer === "patient"} onClick={() => setPayer("patient")}>Patient pays</button>
            </div>
            <button type="button" className="ln-sign" aria-pressed={signed} onClick={() => setSigned(value => !value)}>{signed ? <><Check size={14} aria-hidden="true" />Signed, ready to send</> : <><KeyRound size={14} aria-hidden="true" />Sign as prescriber</>}</button>
          </div>
          <p className="ln-panel-note">Try it: this is a demonstration, nothing is sent.</p>
        </div></div>
        <ul className="ln-paths">
          <li data-path="503A"><span className="ln-chip" data-path="503A">503A</span><strong>Patient-specific prescriptions</strong><p>Compounded by a state-licensed pharmacy for one named patient. Ships to the clinic or the patient.</p></li>
          <li data-path="503B"><span className="ln-chip" data-path="503B">503B</span><strong>Office-use products</strong><p>From an FDA-registered outsourcing facility, after your clinic enrolls with that facility. Ships to your practice.</p></li>
          <li><span className="ln-chip">DEA</span><strong>Controlled substances</strong><p>For prescribers with a DEA registration. Sent from the prescriber’s own e-prescribing software to the pharmacy named on the order page.</p></li>
        </ul>
      </div>
      <Points number={2} items={[
        { title: "Prescriber sign-off", text: "Every prescription is signed by a licensed prescriber." },
        { title: "Clinic-pay", text: "Pay as the clinic and bill the patient yourself." },
        { title: "Patient-pay", text: "Send a secure payment link instead." },
        { title: "Separate carts", text: "503A and 503B never share a cart or a checkout." },
      ]} />
    </section>

    <section id="tracking" className="ln-section ln-container" aria-labelledby="tracking-title">
      <Feature id="tracking" number="3.0" label="Tracking" title={<>Every order, from pharmacy review to the door.</>}>Orders move through pharmacy review, compounding and shipment in one list. Tracking is pushed to your dashboard, and delivery confirmations and refill reminders go out automatically.</Feature>
      <div className="ln-glow ln-bleed"><div className="ln-panel ln-board" aria-label="Illustrative order board">
        {board.map((column, stage) => <div key={column.title} className="ln-board-column">
          <p><column.icon size={14} data-tone={column.tone} aria-hidden="true" />{column.title}<span>{column.orders.length}</span></p>
          <ul>{column.orders.map(order => <li key={order.id}>
            <small>{order.id}</small><strong>{order.name}</strong>
            <span className="ln-chip">{order.meta}</span>
            <span className="ln-board-track" aria-hidden="true">{board.map((item, index) => <i key={item.title} data-on={index <= stage} />)}</span>
          </li>)}</ul>
        </div>)}
      </div></div>
      <p className="ln-panel-note ln-panel-note-out">Illustrative board. Order numbers are fictional.</p>
      <Points number={3} items={[
        { title: "One list", text: "Review, compounding and shipment in the same view." },
        { title: "Live tracking", text: "Pushed to your dashboard, to the clinic or the patient’s door." },
        { title: "Confirmations", text: "Delivery confirmations go out automatically." },
        { title: "Refills", text: "Managed from the same patient record, with reminders." },
      ]} />
    </section>

    <section id="records" className="ln-section ln-container ln-split" aria-labelledby="records-title">
      <Feature id="records" number="4.0" label="Records" title={<>Ready when a board or an auditor asks.</>}>Records are retained per patient and per business for audit and board inquiries, next to the order they belong to.</Feature>
      <div className="ln-stack"><div className="ln-panel ln-records">
        <div className="ln-panel-bar"><span className="ln-panel-title"><FolderLock size={14} aria-hidden="true" />ORD-4212 · Records</span><span className="ln-chip">Per patient · per business</span></div>
        <ul>{records.map(item => <li key={item.title}><item.icon size={16} aria-hidden="true" /><strong>{item.title}</strong><span><Check size={12} aria-hidden="true" />Retained</span></li>)}</ul>
        <p className="ln-panel-note">Illustrative record. The order number is fictional.</p>
      </div></div>
    </section>

    <section id="how-it-works" className="ln-section ln-container" aria-labelledby="ln-steps-title">
      <div className="ln-feature-head">
        <p className="ln-number"><span>5.0</span>How it works<ChevronRight size={13} aria-hidden="true" /></p>
        <h2 id="ln-steps-title">From your practice to your patient’s door.</h2>
        <div><p>Five steps, and none of them is a fax.</p><a className="ln-more" href="?view=request-demo">See it in a demo<ArrowRight size={14} aria-hidden="true" /></a></div>
      </div>
      <ol className="ln-steps">{steps.map((item, index) => <li key={item.title}><i aria-hidden="true"><item.icon size={18} /></i><span>Step {index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
    </section>

    <section id="roles" className="ln-section ln-container" aria-labelledby="ln-roles-title">
      <div className="ln-feature-head">
        <p className="ln-number"><span>6.0</span>Who does what<ChevronRight size={13} aria-hidden="true" /></p>
        <h2 id="ln-roles-title">Not a pharmacy. Not a prescriber.</h2>
        <div><p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. It is the platform between the two.</p></div>
      </div>
      <div className="ln-roles">
        <article><i aria-hidden="true"><Stethoscope size={18} /></i><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
        <article data-us="true"><i aria-hidden="true"><img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" /></i><h3>ScriptLinkRx</h3><p>One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
        <article><i aria-hidden="true"><ShieldCheck size={18} /></i><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
      </div>
    </section>

    <section id="network" className="ln-section ln-container" aria-labelledby="ln-network-title">
      <div className="ln-feature-head">
        <p className="ln-number"><span>7.0</span>Network<ChevronRight size={13} aria-hidden="true" /></p>
        <h2 id="ln-network-title">Proudly serving nationwide.</h2>
        <div><p>ScriptLinkRx connects 1,250+ clinics with 17 partner pharmacies, licensed in all 50 states and DC. Select a state to see the partners licensed there.</p><a className="ln-more" href={`${SITE}/pharmacies`}>Partner pharmacies<ArrowUpRight size={14} aria-hidden="true" /></a></div>
      </div>
      <div className="ln-coverage">
        <dl className="ln-stats">{facts.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}</dt></div>)}</dl>
        <LandingCoverage />
      </div>
      <p className="ln-panel-note ln-panel-note-out">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
    </section>

    <section id="why" className="ln-section ln-container" aria-labelledby="ln-why-title">
      <div className="ln-why">
        <div>
          <h2 id="ln-why-title">Why clinics choose us.</h2>
          <p>Clinics, med spas, men’s health practices and telehealth companies order through one account.</p>
          <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />
        </div>
        <ol>{reasons.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol>
      </div>
      <div id="specialties" className="ln-specialties" role="group" aria-labelledby="ln-specialty-title">
        <h3 id="ln-specialty-title">Ordering for a wide range of specialties</h3>
        <ul>{specialties.map(item => <li key={item.title}><a href={item.href}><item.icon size={18} aria-hidden="true" /><strong>{item.title}</strong><span>{item.text}</span><ArrowUpRight size={15} aria-hidden="true" /></a></li>)}</ul>
        <p className="ln-panel-note ln-panel-note-out">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="faq" className="ln-section ln-container ln-faq" aria-labelledby="ln-faq-title">
      <div><h2 id="ln-faq-title">Questions, answered plainly.</h2><p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>.</p></div>
      <div>{faqs.map((item, index) => <details key={item.q} open={index === 0 ? true : undefined}><summary>{item.q}<Plus size={16} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div>
    </section>

    <section id="cta" className="ln-closing" aria-labelledby="ln-closing-title">
      <div className="ln-container">
        <h2 id="ln-closing-title">One login for the network. <span>Available today.</span></h2>
        <div className="ln-actions"><a className="ln-button" href="?view=register">Get started</a><a className="ln-button ln-button-ghost" href="?view=request-demo">Request a demo</a></div>
      </div>
    </section>

    <footer className="ln-footer">
      <div className="ln-container">
        <div className="ln-footer-top">
          <Brand />
          {footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="ln-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="ln-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div>
      </div>
    </footer>
  </>;
}
