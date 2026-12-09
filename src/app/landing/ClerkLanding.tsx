import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Activity, BellRing, Box, Building2, Check, ChevronDown, ClipboardList, CreditCard, FileSignature, FlaskConical, FolderLock, HeartPulse, History, KeyRound, Leaf, Link2, Loader, Lock, MapPin, Menu, MousePointerClick, NotebookPen, Package, Receipt, Scale, Search, ShieldCheck, Sparkles, Stethoscope, Truck, UserRound, X } from "lucide-react";
import { landingAsset } from "./assets";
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
import "./LandingClerk.css";

// Laid out after clerk.com as read on 8 December 2026: a dark announcement strip, a floating pill
// header, a left-set 56px headline over a tabbed canvas of product cards that pans to the chosen
// card, a row of cycling logos, dark and light sections joined by notched edges, bento cards whose
// drawings light up under the pointer, rows of drifting command pills, hairline icon grids, a
// two-column FAQ, a scrolling wall of cards and a five-column footer.
// Copy and figures follow the live scriptlinkrx.com. Patients, prescribers, order numbers and times
// inside the mock-ups are fictional; no prices are shown.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#product" },
  { label: "Who does what", href: "#roles" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Coverage", href: "#network" },
  { label: "FAQ", href: "#faq" },
];

// Licensed-partner counts come from the bundled directory snapshot.
type MapState = (typeof coverage.states)[number];
const stateById = new Map(coverage.states.filter(state => state.id).map(state => [state.id, state]));
const pick = (id: string) => stateById.get(id) as MapState;
const maxPartners = Math.max(...coverage.states.map(state => state.partners.length), 1);
const countLabel = (state: MapState) => `${state.partners.length} partner ${state.partners.length === 1 ? "pharmacy" : "pharmacies"} licensed`;

// Tile map: one square per state, [column, row] on an 11 by 8 grid.
const tiles: [string, number, number][] = [
  ["AK", 0, 0], ["ME", 10, 0], ["VT", 9, 1], ["NH", 10, 1],
  ["WA", 0, 2], ["ID", 1, 2], ["MT", 2, 2], ["ND", 3, 2], ["MN", 4, 2], ["IL", 5, 2], ["WI", 6, 2], ["MI", 7, 2], ["NY", 8, 2], ["RI", 9, 2], ["MA", 10, 2],
  ["OR", 0, 3], ["NV", 1, 3], ["WY", 2, 3], ["SD", 3, 3], ["IA", 4, 3], ["IN", 5, 3], ["OH", 6, 3], ["PA", 7, 3], ["NJ", 8, 3], ["CT", 9, 3],
  ["CA", 0, 4], ["UT", 1, 4], ["CO", 2, 4], ["NE", 3, 4], ["MO", 4, 4], ["KY", 5, 4], ["WV", 6, 4], ["VA", 7, 4], ["MD", 8, 4], ["DE", 9, 4],
  ["AZ", 1, 5], ["NM", 2, 5], ["KS", 3, 5], ["AR", 4, 5], ["TN", 5, 5], ["NC", 6, 5], ["SC", 7, 5], ["DC", 8, 5],
  ["OK", 3, 6], ["LA", 4, 6], ["MS", 5, 6], ["AL", 6, 6], ["GA", 7, 6],
  ["HI", 0, 7], ["TX", 3, 7], ["FL", 8, 7],
];
const mapTiles = tiles.filter(([id]) => stateById.has(id));

const stages = ["Pharmacy review", "Compounding", "Shipped", "Delivered"];
const timeline = [
  { text: "Signed and sent to the pharmacy", time: "Mon 9:03", at: 0 },
  { text: "Review passed, compounding started", time: "Mon 14:20", at: 1 },
  { text: "Shipped, tracking on your dashboard", time: "Tue 16:45", at: 2 },
  { text: "Delivered, refill reminder set", time: "Thu 11:10", at: 3 },
];
const products = [
  { name: "Testosterone Cypionate", path: "503A" }, { name: "NAD+ Injection", path: "503A" },
  { name: "Sermorelin", path: "503A" }, { name: "Glutathione", path: "503B" },
];
const records = [
  { icon: NotebookPen, title: "Directions" }, { icon: FlaskConical, title: "Reason to compound" }, { icon: ClipboardList, title: "Clinical notes" },
  { icon: FileSignature, title: "Prescription records" }, { icon: Receipt, title: "Receipts" }, { icon: History, title: "Order history" },
];

// Hero canvas: four product cards and a few neighbours on one plane; the chosen tab's card is
// brought to the centre. x / y are the card's centre on the plane, in px.
const showcase = [
  { id: "catalog", label: "Catalog", subs: ["Texas", "Florida", "New York"], x: 0, y: 0 },
  { id: "order", label: "Prescribe & pay", subs: ["Clinic pays", "Patient link", "Signed"], x: 440, y: 300 },
  { id: "tracking", label: "Tracking", subs: ["Review", "Compounding", "Shipped", "Delivered"], x: -440, y: 270 },
  { id: "records", label: "Records", subs: ["Per patient", "Per business"], x: 440, y: -330 },
] as const;
const catalogStates = ["TX", "FL", "NY"].map(pick);
// Where the pretend pointer rests for each tab and sub-view, relative to the canvas centre.
const pointer: Record<string, [number, number][]> = {
  catalog: [[-96, -92], [6, -92], [104, -92]],
  order: [[-70, 72], [78, 72], [40, 142]],
  tracking: [[-118, -38], [-40, -38], [40, -38], [118, -38]],
  records: [[-70, -112], [80, -112]],
};

const steps = [
  { icon: Stethoscope, title: "Spot the need", text: "A patient needs a custom formula, strength or delivery method you can’t stock." },
  { icon: MousePointerClick, title: "Submit in clicks", text: "Prescriber, patient and product, sent in under a minute. No paperwork, no faxes." },
  { icon: FlaskConical, title: "The pharmacy compounds it", text: "The order routes to a partner pharmacy licensed in the patient’s state." },
  { icon: Truck, title: "Track every mile", text: "Shipped to the clinic or the patient, with live tracking on your dashboard." },
  { icon: BellRing, title: "Follow-up handled", text: "Delivery confirmations and refill reminders go out automatically." },
];

const pillRows = [
  ["Rx Testosterone Cypionate", "› Patient in Texas", "Rx Sermorelin", "› 503A · patient-specific", "Rx NAD+ Injection", "› Signed by the prescriber"],
  ["› Clinic pays", "Rx Glutathione", "› 503B · office use", "› Pharmacy review", "Rx Tri-Mix", "› Secure patient payment link", "› One login"],
  ["› Compounding", "Rx Nandrolone Decanoate", "› Shipped", "› Tracking live", "› Delivered", "› Refill reminder set", "› Records retained"],
];

const compare = [["Pharmacies", "17", "17"], ["Logins", "17", "1"], ["Workflows", "17", "1"], ["Platforms", "Multiple", "1"], ["Overhead", "High", "Lower"]];

const specialties = [
  { icon: Activity, title: "Hormone Therapy", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { icon: Scale, title: "Weight Management", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { icon: HeartPulse, title: "Sexual Health", href: `${SITE}/blog#sexual-wellness` },
  { icon: Sparkles, title: "Hair & Skin", href: `${SITE}/blog#skin-aesthetics` },
  { icon: Leaf, title: "General Health & Wellness", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
  { icon: Search, title: "5,000+ product SKUs", href: "?view=sales-catalog" },
];

const wall = [
  { icon: MapPin, title: "Catalog", sub: "Filtered by patient state", text: "Start from the patient. The catalog narrows to products from pharmacies licensed to ship to that patient’s state." },
  { icon: MousePointerClick, title: "Ordering", sub: "Submit in clicks", text: "Prescriber, patient and product, sent in under a minute. No paperwork, no faxes." },
  { icon: Truck, title: "Tracking", sub: "One order list", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking." },
  { icon: FolderLock, title: "Records", sub: "For audit and board inquiries", text: "Directions, reason to compound, clinical notes, Rx records, receipts and order history are retained per patient and per business." },
  { icon: KeyRound, title: "One login", sub: "17 partner pharmacies", text: "17 pharmacies used to mean 17 logins and 17 workflows. Now it is one login and one workflow." },
  { icon: Receipt, title: "Pricing", sub: "Shown up front", text: "Each pharmacy’s price is shown before the order is placed." },
  { icon: Link2, title: "Payment", sub: "Clinic-pay or patient-pay", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link." },
  { icon: BellRing, title: "Follow-up", sub: "Handled for you", text: "Delivery confirmations and refill reminders go out automatically." },
  { icon: Building2, title: "503A and 503B", sub: "One account", text: "503A orders are patient-specific. 503B orders are office-use, after your clinic enrolls with that facility. Separate carts and records." },
  { icon: ShieldCheck, title: "Clear roles", sub: "Who does what", text: "ScriptLinkRx is not a pharmacy and not a prescriber. A licensed prescriber signs; an independently licensed pharmacy dispenses." },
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
  { label: "Product", links: [{ label: "Ordering platform", href: "#product" }, { label: "Who does what", href: "#roles" }, { label: "How it works", href: "#how-it-works" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#network" }, { label: "Specialties", href: "#specialties" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Connect", links: [{ label: "Request a demo", href: "?view=request-demo" }, { label: "Get started", href: "?view=register" }, { label: "Log in", href: "?view=login" }, { label: "hello@scriptlinkrx.com", href: "mailto:hello@scriptlinkrx.com" }] },
  { label: "Legal", links: [{ label: "Privacy Policy", href: `${SITE}/privacy-policy` }, { label: "Terms and Services", href: `${SITE}/terms-and-services` }, { label: "FAQ", href: "#faq" }] },
];

function Mark({ size = 16 }: { size?: number }) {
  return <img src={landingAsset("new_logo.svg")} width={size} height={Math.round(size * .82)} alt="" />;
}

function Brand() {
  return <a className="ck-brand" href="#hero" aria-label="ScriptLinkRx home"><span><Mark size={15} /></span>ScriptLinkRx</a>;
}

// Text link with the small triangle that slides on hover.
function Go({ href, children }: { href: string; children: ReactNode }) {
  return <a className="ck-go" href={href}>{children}<svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M3 2.2v5.6L7.6 5z" fill="currentColor" /></svg></a>;
}

// The "glass" call-to-action bar: a stack of partner bubbles, a line of text and a dark button.
function ActionBar({ text }: { text: string }) {
  return <div className="ck-bar">
    <span className="ck-bar-stack" aria-hidden="true">{[rush, pharmko, striker, thesis].map(image => <i key={image}><img src={image} alt="" /></i>)}</span>
    <span className="ck-bar-text">{text}</span>
    <a className="ck-bar-button" href="?view=register">Get started</a>
  </div>;
}

function Head({ id, tone, label, title, center, children }: { id: string; tone?: string; label?: string; title: ReactNode; center?: boolean; children?: ReactNode }) {
  return <div className="ck-head" data-center={center || undefined} data-reveal="">
    {label && <p className="ck-eyebrow" data-tone={tone}>{label}</p>}
    <h2 id={`${id}-title`}>{title}</h2>
    {children}
  </div>;
}

function Card({ className = "", title, children, art, top }: { className?: string; title: string; children: ReactNode; art: ReactNode; top?: boolean }) {
  const copy = <div className="ck-card-copy"><h3>{title}</h3><p>{children}</p></div>;
  return <article className={`ck-card ${className}`} data-spot="" data-reveal="">
    {top && copy}
    <div className="ck-art" aria-hidden="true">{art}</div>
    {!top && copy}
  </article>;
}

/* ---------- Hero canvas ---------- */

function CatalogCard({ sub }: { sub: number }) {
  const state = catalogStates[sub] ?? catalogStates[0];
  return <>
    <div className="ck-ui-head"><strong>Catalog</strong><span>Patient’s state</span></div>
    <div className="ck-seg">{catalogStates.map((item, index) => <span key={item.id} data-on={index === sub}>{item.name}</span>)}</div>
    <div className="ck-field"><Search size={14} />Search 5,000+ products</div>
    <ul className="ck-rows">{products.map(item => <li key={item.name}><b />{item.name}<em data-path={item.path}>{item.path}</em></li>)}</ul>
    <p className="ck-ui-foot" key={state.id}><MapPin size={14} /><span><strong>{state.partners.length}</strong> partner pharmacies licensed in {state.name}</span></p>
  </>;
}

function OrderCard({ sub }: { sub: number }) {
  const signed = sub === 2;
  const patientPays = sub === 1;
  return <>
    <div className="ck-ui-head"><strong>New order</strong><span>503A · Patient-specific</span></div>
    <dl className="ck-dl">
      <div><dt>Patient</dt><dd>Example Patient · TX</dd></div>
      <div><dt>Product</dt><dd>Testosterone Cypionate</dd></div>
      <div><dt>Pharmacy</dt><dd><img src={rush} alt="" />Rush Pharmacy</dd></div>
      <div><dt>Prescriber</dt><dd data-ok={signed}>{signed ? <><Check size={14} />Signed</> : "Signature needed"}</dd></div>
    </dl>
    <div className="ck-seg"><span data-on={!patientPays}>Clinic pays</span><span data-on={patientPays}>Patient link</span></div>
    <span className="ck-ui-button" data-done={signed}>{signed ? <><Check size={14} />Sent to the pharmacy</> : <>Sign and send<svg viewBox="0 0 10 10" width="9" height="9"><path d="M3 2.2v5.6L7.6 5z" fill="currentColor" /></svg></>}</span>
    <p className="ck-ui-foot" key={sub}>{patientPays ? <><Link2 size={14} /><span>The patient gets a secure payment link</span></> : <><Building2 size={14} /><span>The clinic pays and bills the patient</span></>}</p>
  </>;
}

function TrackingCard({ sub }: { sub: number }) {
  return <>
    <div className="ck-ui-head"><strong>ORD-4212</strong><span>Testosterone Cypionate</span></div>
    <ol className="ck-stepper">{stages.map((label, index) => <li key={label} data-done={index <= sub} data-now={index === sub}><i>{index < sub ? <Check size={12} /> : null}</i></li>)}</ol>
    <p className="ck-stage" key={sub}>{stages[sub]}</p>
    <ol className="ck-timeline">
      {timeline.map(item => <li key={item.text} data-on={item.at <= sub}><i /><span>{item.text}</span><time>{item.time}</time></li>)}
    </ol>
    <p className="ck-ui-foot"><Truck size={14} /><span>Rush Pharmacy · ships to the patient</span></p>
  </>;
}

function RecordsCard({ sub }: { sub: number }) {
  return <>
    <div className="ck-ui-head"><strong>Records</strong><span>Retained for audit</span></div>
    <div className="ck-seg"><span data-on={sub === 0}>Per patient</span><span data-on={sub === 1}>Per business</span></div>
    <ul className="ck-rows ck-rows-records" key={sub}>{records.map((item, index) => <li key={item.title} style={{ animationDelay: `${index * 50}ms` }}><item.icon size={14} />{item.title}<em><Check size={12} />Retained</em></li>)}</ul>
    <p className="ck-ui-foot">{sub === 0 ? <><UserRound size={14} /><span>Example Patient · illustrative</span></> : <><Building2 size={14} /><span>Example Clinic · illustrative</span></>}</p>
  </>;
}

const ghosts: { x: number; y: number; body: ReactNode }[] = [
  { x: -440, y: -300, body: <><div className="ck-ui-head"><strong>One login</strong><span>17 partner pharmacies</span></div><ul className="ck-rows">{logos.slice(0, 4).map(item => <li key={item.name}><img src={item.image} alt="" />{item.name}</li>)}</ul></> },
  { x: 0, y: -520, body: <><div className="ck-ui-head"><strong>503B cart</strong><span>Office use</span></div><ul className="ck-rows"><li><b />Glutathione<em data-path="503B">503B</em></li></ul><span className="ck-ui-button">Review cart</span></> },
  { x: 0, y: 540, body: <><div className="ck-ui-head"><strong>Refill reminder</strong><span>Sent automatically</span></div><ul className="ck-rows"><li><BellRing size={14} />Sermorelin<em>Due soon</em></li><li><BellRing size={14} />NAD+ Injection<em>Scheduled</em></li></ul></> },
  { x: 880, y: -20, body: <><div className="ck-ui-head"><strong>Coverage</strong><span>All 50 states and DC</span></div><div className="ck-seg"><span data-on="true">Texas</span><span>Colorado</span><span>Washington</span></div><div className="ck-field"><MapPin size={14} />Choose a state</div></> },
  { x: -880, y: -20, body: <><div className="ck-ui-head"><strong>Delivered</strong><span>Confirmation sent</span></div><ul className="ck-rows"><li><Check size={14} />Tri-Mix<em>CO</em></li><li><Check size={14} />Nandrolone Decanoate<em>NY</em></li><li><Check size={14} />NAD+ Injection<em>WA</em></li></ul></> },
  { x: -880, y: 500, body: <><div className="ck-ui-head"><strong>Controlled substances</strong><span>DEA-registered prescribers</span></div><div className="ck-field"><KeyRound size={14} />Sent from your own e-Rx software</div></> },
  { x: 880, y: 560, body: <><div className="ck-ui-head"><strong>Patient pays</strong><span>Secure link</span></div><div className="ck-field"><Link2 size={14} />Payment link sent</div><span className="ck-ui-button">Resend link</span></> },
];

function Showcase() {
  const [tab, setTab] = useState(0);
  const [sub, setSub] = useState(0);
  const [held, setHeld] = useState(false);
  const active = showcase[tab];

  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => { if (!document.hidden) setSub(value => (value + 1) % active.subs.length); }, 3200);
    return () => window.clearInterval(timer);
  }, [held, active]);

  const [px, py] = pointer[active.id][sub] ?? [0, 0];
  const bodies = [<CatalogCard sub={tab === 0 ? sub : 0} />, <OrderCard sub={tab === 1 ? sub : 0} />, <TrackingCard sub={tab === 2 ? sub : 1} />, <RecordsCard sub={tab === 3 ? sub : 0} />];

  return <figure className="ck-show" data-loop="" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
    <div className="ck-tabs" role="group" aria-label="Product areas">
      {showcase.map((item, index) => <button key={item.id} type="button" aria-pressed={index === tab} onClick={() => { setTab(index); setSub(0); }}><i aria-hidden="true" />{item.label}</button>)}
    </div>
    <div className="ck-canvas" aria-hidden="true">
      <div className="ck-plane" style={{ transform: `translate3d(${-active.x}px, ${-active.y}px, 0)` }}>
        {showcase.map((item, index) => <div key={item.id} className="ck-ui" data-on={index === tab} style={{ left: item.x, top: item.y }}>{bodies[index]}</div>)}
        {ghosts.map((item, index) => <div key={index} className="ck-ui" data-on="false" style={{ left: item.x, top: item.y }}>{item.body}</div>)}
      </div>
      <svg className="ck-pointer" style={{ transform: `translate3d(${px}px, ${py}px, 0)` }} viewBox="0 0 16 20" width="16" height="20"><path d="M1.5 1.5v14.2l3.9-3.5 2.5 5.6 2.3-1-2.5-5.5h5.2z" fill="#131316" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" /></svg>
    </div>
    <div className="ck-subtabs" role="group" aria-label={`${active.label} views`}>
      {active.subs.map((label, index) => <button key={label} type="button" aria-pressed={index === sub} onClick={() => { setSub(index); setHeld(true); }}><i aria-hidden="true" />{label}</button>)}
    </div>
    <figcaption>Illustrative preview of the catalog, a new order, order tracking and records. Patients, order numbers and times are fictional.</figcaption>
  </figure>;
}

/* ---------- Coverage tile map ---------- */

function TileMap() {
  const [selected, setSelected] = useState("TX");
  const state = pick(selected) ?? pick(mapTiles[0][0]);
  return <div className="ck-map" data-reveal="">
    <div className="ck-map-grid" role="group" aria-label="Partner pharmacy coverage by state">
      {mapTiles.map(([id, column, row]) => {
        const item = pick(id);
        return <button key={id} type="button" aria-pressed={id === selected} aria-label={`${item.name}: ${countLabel(item)}`}
          style={{ gridColumn: column + 1, gridRow: row + 1, "--ck-heat": (item.partners.length / maxPartners).toFixed(2) } as CSSProperties}
          onClick={() => setSelected(id)} onMouseEnter={() => setSelected(id)}>{id}</button>;
      })}
    </div>
    <p className="ck-map-read" aria-live="polite"><MapPin size={15} aria-hidden="true" /><strong>{state.name}</strong><span key={state.id}>{countLabel(state)}</span></p>
  </div>;
}

export function ClerkLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faq, setFaq] = useState(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 961px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  // Header turns dark while it floats over a dark section; section openers and cards fade up once;
  // looping animations only run while their block is on screen.
  useEffect(() => {
    const root = page.current;
    if (!root) return;
    const dark = [...root.querySelectorAll<HTMLElement>("[data-ck-dark]")];
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = (header.current?.getBoundingClientRect().top ?? 8) + 21;
      const over = dark.some(section => { const rect = section.getBoundingClientRect(); return rect.top <= line && rect.bottom >= line; });
      header.current?.setAttribute("data-theme", over ? "dark" : "light");
      header.current?.toggleAttribute("data-stuck", window.scrollY > 24);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const observers: IntersectionObserver[] = [];
    if ("IntersectionObserver" in window) {
      const loops = new IntersectionObserver(entries => entries.forEach(entry => entry.target.setAttribute("data-loop", entry.isIntersecting ? "on" : "off")), { rootMargin: "80px 0px" });
      root.querySelectorAll("[data-loop]").forEach(item => loops.observe(item));
      observers.push(loops);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.setAttribute("data-reveal", "in"); reveal.unobserve(entry.target); }
        }), { rootMargin: "0px 0px -6% 0px" });
        root.querySelectorAll<HTMLElement>("[data-reveal]").forEach(item => { if (item.getBoundingClientRect().top > window.innerHeight) { item.setAttribute("data-reveal", "wait"); reveal.observe(item); } });
        observers.push(reveal);
      }
    }
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.cancelAnimationFrame(frame); observers.forEach(observer => observer.disconnect()); };
  }, []);

  // Spotlight that follows the pointer across a card (mouse and pen only).
  const spot = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const card = (event.target as HTMLElement).closest<HTMLElement>("[data-spot]");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--ck-mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--ck-my", `${event.clientY - rect.top}px`);
  };

  return <div ref={page} className="ck-page" onPointerMove={spot}>
    <a className="ck-strip" href="?view=request-demo"><span>17 partner pharmacies, one login</span><i aria-hidden="true" /><span className="ck-go">Request a demo<svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="M3 2.2v5.6L7.6 5z" fill="currentColor" /></svg></span></a>

    <header ref={header} className="ck-header" data-theme="light">
      <div className="ck-header-row">
        <Brand />
        <nav className="ck-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="ck-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="ck-header-link ck-header-login" href="?view=login">Log in</a>
          <i aria-hidden="true" />
          <a className="ck-header-link" href="?view=register">Get started</a>
          <button ref={menuButton} className="ck-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="ck-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="ck-mobile-nav" className="ck-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="ck-button" href="?view=register">Get started</a>
        <a className="ck-button ck-button-light" href="?view=request-demo">Request a demo</a>
      </nav>}
    </header>

    <section id="hero" className="ck-hero" aria-labelledby="ck-hero-title">
      <div className="ck-wrap">
        <div className="ck-hero-top">
          <div>
            <h1 id="ck-hero-title">One login for every <br />compounding pharmacy</h1>
            <p className="ck-lede">More than a catalog. Prescribing, payment and tracking for clinics, in one place.</p>
          </div>
          <div className="ck-hero-actions">
            <ActionBar text="17 partner pharmacies" />
            <Go href="?view=request-demo">Request a demo</Go>
          </div>
        </div>
        <Showcase />
      </div>
      <div className="ck-logos ck-wrap" data-loop="" aria-label="Partner pharmacies">
        <ul>{Array.from({ length: 6 }, (_, slot) => <li key={slot} style={{ "--ck-slot": slot } as CSSProperties}>
          <img src={logos[slot].image} alt={logos[slot].name} loading="lazy" /><img src={logos[slot + 6].image} alt={logos[slot + 6].name} loading="lazy" />
        </li>)}</ul>
        <p>Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section id="product" className="ck-dark" data-ck-dark="" aria-labelledby="product-title">
      <svg className="ck-circuit" data-loop="" viewBox="0 0 560 420" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M40 0v70l40 40h120l30 30v90M200 110V40h90l30-30M230 240h110l40-40V90l30-30h150M120 110v120l-40 40v150M340 240v80l40 40h180M0 200h80M420 0v60M300 420v-60l-30-30H160" />
          <path className="ck-circuit-pulse" pathLength="100" d="M40 0v70l40 40h120l30 30v90h110l40-40V90l30-30h150" />
          <path className="ck-circuit-pulse" pathLength="100" style={{ animationDelay: "2.4s" }} d="M120 110v120l-40 40v150" />
        </g>
        <g fill="currentColor"><rect x="188" y="28" width="24" height="24" rx="4" /><rect x="68" y="98" width="24" height="24" rx="4" opacity=".7" /><rect x="368" y="78" width="24" height="24" rx="4" opacity=".7" /><rect x="218" y="228" width="24" height="24" rx="4" /><circle cx="340" cy="240" r="4" /><circle cx="120" cy="230" r="4" /><circle cx="80" cy="200" r="4" /><circle cx="420" cy="60" r="4" /></g>
      </svg>
      <div className="ck-wrap">
        <Head id="product" tone="purple" label="Ordering platform" title="Everything between the prescription and the pharmacy" center>
          <p>ScriptLinkRx is a compounding medications ordering platform. One account covers the catalog, prescribing, payment, tracking and records.</p>
          <Go href="?view=sales-catalog">View the catalog</Go>
        </Head>
        <div className="ck-bento">
          <div className="ck-bento-col">
            <Card className="ck-card-short" title="Filtered by patient state" art={<div className="ck-a-codes">{["TX", "FL", "NY", "CA", "CO", "WA"].map((code, index) => <span key={code} style={{ "--ck-i": index } as CSSProperties}>{code}</span>)}</div>}>The catalog only shows products from pharmacies licensed to ship to your patient’s state.</Card>
            <Card className="ck-card-tall" top title="Price shown before you order" art={<div className="ck-a-feed">
              <p><Loader size={14} /><span>Comparing pharmacies</span><time>9:02</time></p>
              <ul>{[{ logo: rush, name: "Rush Pharmacy" }, { logo: pharmko, name: "Pharmko" }, { logo: striker, name: "Striker Pharmacy" }].map((item, index) => <li key={item.name} style={{ "--ck-i": index } as CSSProperties}><i><Check size={12} /></i><span>{item.name}<small>Price visible before ordering</small></span></li>)}</ul>
            </div>}>Each pharmacy’s price is shown before the order is placed, so you choose with the numbers in front of you.</Card>
            <Card className="ck-card-short" title="LegitScript certified" art={<div className="ck-a-seal"><i><ShieldCheck size={26} /></i></div>}>ScriptLinkRx is LegitScript certified. Partner pharmacies are independently licensed and responsible for their own compliance.</Card>
          </div>
          <div className="ck-bento-col">
            <Card className="ck-card-tall" top title="Live order tracking" art={<div className="ck-a-device">
              <i><Package size={22} /></i>
              <dl><div><dt>Pharmacy</dt><dd>Rush Pharmacy</dd></div><div><dt>Status</dt><dd>Shipped</dd></div><div><dt>Tracking</dt><dd>Live</dd></div></dl>
              <span>View order</span>
            </div>}>Orders move through pharmacy review, compounding and shipment in one list, with live tracking on your dashboard.</Card>
            <Card className="ck-card-mid" title="17 partner pharmacies" art={<div className="ck-a-hub">
              <svg viewBox="0 0 320 130" preserveAspectRatio="none"><path d="M0 40h44l40 40M320 40h-44l-40 40M84 80h56M236 80h-56M130 0v30l20 20M190 0v30l-20 20M100 130v-30M220 130v-30M160 130v-24" /></svg>
              <b style={{ left: "10%", top: "31%" }}><img src={rush} alt="" /></b><b style={{ left: "26%", top: "62%" }}><img src={pharmko} alt="" /></b>
              <strong><Mark size={26} /></strong>
              <b style={{ left: "74%", top: "62%" }}><img src={striker} alt="" /></b><b style={{ left: "90%", top: "31%" }}><img src={thesis} alt="" /></b>
            </div>}>Independently licensed 503A pharmacies and FDA-registered 503B outsourcing facilities, behind one account.</Card>
            <Card className="ck-card-short" title="Follow-up handled" art={<div className="ck-a-beam"><i><BellRing size={16} /></i>{[0, 1, 2, 3, 4, 5].map(dot => <b key={dot} />)}</div>}>Delivery confirmations and refill reminders go out automatically.</Card>
          </div>
          <div className="ck-bento-col">
            <Card className="ck-card-short" title="Clinic-pay or a patient link" art={<div className="ck-a-phone"><i><Lock size={11} /></i><p><Link2 size={14} /><span>Secure payment link</span></p><div><span /><span /><span /><span /></div></div>}>Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.</Card>
            <Card className="ck-card-tall" top title="Signed by a licensed prescriber" art={<div className="ck-a-sign">
              <pre>{"Rx 503A patient-specific order\nTestosterone Cypionate injectable\npatient: Example Patient, Texas\npharmacy: licensed in patient state\nprescriber: signature required\nrouting: partner pharmacy review\nrecords: retained per patient"}</pre>
              <mark>Rx signed</mark>
              <i><UserRound size={34} strokeWidth={1.2} /></i>
              <strong>Example Prescriber</strong><small>illustrative</small>
            </div>}>Every prescription is signed by a licensed prescriber for an identified patient, then sent to the dispensing pharmacy.</Card>
            <Card className="ck-card-short" title="Records retained" art={<div className="ck-a-slab"><i><FolderLock size={22} /></i><span /></div>}>Directions, clinical notes, Rx records and receipts, kept per patient and per business for audit and board inquiries.</Card>
          </div>
          <Card className="ck-card-wide" top title="503A and 503B from one account" art={<div className="ck-a-route">
            <i><Stethoscope size={22} /></i>
            <svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 30h100" /></svg>
            <p><Loader size={14} /><span>Routing the order…</span></p>
            <svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 30h30L60 9h40M0 30h100M0 30h30l30 21h40" /></svg>
            <ul><li><b />503A pharmacy<em>Named patient</em></li><li><b />503B facility<em>Office use</em></li><li><b />Separate carts<em>and records</em></li></ul>
          </div>}>Patient-specific prescriptions for one named patient, and office-use products for the practice after enrolling with that facility.</Card>
          <Card className="ck-card-side" top title="Controlled substances" art={<div className="ck-a-nodes">
            <svg viewBox="0 0 320 120" preserveAspectRatio="none"><path d="M0 60h210l40-36h70M210 60l40 36h70" /></svg>
            <strong><KeyRound size={22} /></strong><b style={{ left: "66%", top: "50%" }}><FileSignature size={15} /></b><b style={{ left: "88%", top: "20%" }}><FlaskConical size={15} /></b><b style={{ left: "88%", top: "80%" }}><Truck size={15} /></b>
          </div>}>For prescribers with a DEA registration, sent from the prescriber’s own e-prescribing software.</Card>
        </div>
        <p className="ck-fine">Illustrative drawings. Pharmacy names are selected network partners; patients and prescribers are fictional.</p>
      </div>
    </section>

    <section id="roles" className="ck-light" aria-labelledby="roles-title">
      <div className="ck-wrap">
        <Head id="roles" tone="violet" label="Who does what" title="Not a pharmacy. Not a prescriber.">
          <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. It is the platform between your practice and the pharmacy.</p>
          <Go href="#faq">Read the FAQ</Go>
        </Head>
        <div className="ck-trio">
          <Card className="ck-card-roles" top title="Your practice" art={<div className="ck-a-tiles">
            <div>{[null, UserRound, null, Box, null, FileSignature, null, CreditCard, null].map((Icon, index) => <span key={index} data-on={Boolean(Icon)} style={{ "--ck-i": index } as CSSProperties}>{Icon && <Icon size={26} strokeWidth={1.4} />}</span>)}</div>
            <p><span>Patient</span><span>Product</span><span data-on="true">Signature</span><span>Payment</span></p>
          </div>}>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</Card>
          <div className="ck-trio-mid">
            <Card title="ScriptLinkRx" art={<div className="ck-a-rings">
              <b><Stethoscope size={16} /></b><b><UserRound size={16} /></b><b><Box size={16} /></b>
              <svg viewBox="0 0 120 60"><path d="M14 0v16q0 12 12 12h68q12 0 12-12V0M60 0v44" /></svg>
              <span><Mark size={13} />Routes the order</span>
            </div>}>One catalog, one order workflow and one place to track, pay and keep records.</Card>
            <Card title="Partner pharmacies" art={<div className="ck-a-invite">
              <svg viewBox="0 0 320 120" preserveAspectRatio="none"><path d="M40 0v44q0 16 16 16h208q16 0 16 16v44" /></svg>
              <span><FlaskConical size={14} />Reviews, compounds and ships</span>
            </div>}>Independently licensed, each responsible for its own compliance.</Card>
          </div>
          <Card className="ck-card-compare" top title="17 pharmacies, one login" art={<div className="ck-a-compare">
            <span><Mark size={13} />ScriptLinkRx<ChevronDown size={13} /></span>
            <table>
              <thead><tr><th>&nbsp;</th><th>Old way</th><th>One login</th></tr></thead>
              <tbody>{compare.map(([label, before, after]) => <tr key={label}><th>{label}</th><td>{before}</td><td>{after}</td></tr>)}</tbody>
            </table>
          </div>}>Every pharmacy used to mean its own portal, forms and workflow. Now the whole network sits behind one account.</Card>
        </div>
        <table className="ck-sr"><caption>The old way compared with ScriptLinkRx</caption><thead><tr><th>Measure</th><th>The old way</th><th>The ScriptLinkRx way</th></tr></thead><tbody>{compare.map(([label, before, after]) => <tr key={label}><th>{label}</th><td>{before}</td><td>{after}</td></tr>)}</tbody></table>
      </div>

      <div id="how-it-works" className="ck-flow ck-wrap" role="region" aria-labelledby="how-it-works-title">
        <Head id="how-it-works" title="From your practice to your patient’s door in five steps" center>
          <p>Prescriber, patient and product, sent in under a minute. No paperwork, no faxes, and one workflow for every pharmacy on the network.</p>
        </Head>
        <div className="ck-pills" data-loop="" aria-hidden="true">
          {pillRows.map((row, index) => <div key={index} style={{ "--ck-speed": `${46 + index * 9}s` } as CSSProperties} data-reverse={index === 1 || undefined}>
            {[0, 1].map(copy => <ul key={copy}>{row.map(item => <li key={item}><b>{item.slice(0, 2).trim()}</b>{item.slice(2)}</li>)}</ul>)}
          </div>)}
        </div>
        <ol className="ck-steps">{steps.map((item, index) => <li key={item.title} data-reveal="" style={{ transitionDelay: `${index * 60}ms` }}>
          <h3><item.icon size={16} aria-hidden="true" /><span>{index + 1}.</span>{item.title}</h3>
          <p>{item.text}</p>
        </li>)}</ol>
      </div>
    </section>

    <section id="network" className="ck-dark ck-duo" data-ck-dark="" aria-label="Specialties and coverage">
      <div className="ck-wrap">
        <div id="specialties" className="ck-duo-head" style={{ gridArea: "ha" }}>
          <Head id="specialties" tone="sky" label="Specialties" title="Ordering for a wide range of specialties" center>
            <p>Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
            <Go href="?view=sales-catalog">View the catalog</Go>
          </Head>
        </div>
        <ul className="ck-cells" style={{ gridArea: "ga" }} data-reveal="">{specialties.map(item => <li key={item.title}><a href={item.href} data-spot=""><item.icon size={30} strokeWidth={1} aria-hidden="true" /><span>{item.title}</span></a></li>)}</ul>
        <div className="ck-duo-head" style={{ gridArea: "hb" }}>
          <Head id="coverage" tone="purple" label="Coverage" title="Proudly serving nationwide" center>
            <p>Partner pharmacies are licensed across all 50 states and DC. Pick a state to see how many are licensed there.</p>
            <Go href={`${SITE}/pharmacies`}>Partner pharmacies</Go>
          </Head>
        </div>
        <div style={{ gridArea: "gb" }}><TileMap /></div>
        <p className="ck-fine" style={{ gridArea: "fn" }}>Counts read a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="faq" className="ck-faq ck-wrap" aria-labelledby="faq-title">
      <h2 id="faq-title" data-reveal="">Frequently <br />asked questions</h2>
      <div className="ck-faq-list">
        {faqs.map((item, index) => <div key={item.q} className="ck-faq-item" data-open={faq === index}>
          <h3><button type="button" aria-expanded={faq === index} aria-controls={`ck-faq-${index}`} onClick={() => setFaq(faq === index ? -1 : index)}>{item.q}<ChevronDown size={16} aria-hidden="true" /></button></h3>
          <div id={`ck-faq-${index}`} role="region" aria-label={item.q} hidden={faq !== index}><p>{item.a}</p></div>
        </div>)}
      </div>
    </section>

    <section id="cta" className="ck-closing ck-wrap" aria-labelledby="ck-closing-title">
      <div className="ck-closing-copy">
        <h2 id="ck-closing-title">One login for the whole network</h2>
        <p>Join the 1,250+ clinics ordering from 17 partner pharmacies. Request a demo for a walkthrough, or register online and complete onboarding.</p>
        <div className="ck-closing-actions"><ActionBar text="Open your account" /><Go href="?view=request-demo">Request a demo</Go></div>
        <div className="ck-closing-seal">
          <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />
          <p>Built for clinics, med spas, men’s health practices and telehealth companies. Questions? <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></p>
        </div>
      </div>
      <div className="ck-wall" data-loop="">
        {[wall.slice(0, 5), wall.slice(5)].map((column, index) => <div key={index} className="ck-wall-col" data-reverse={index === 1 || undefined}>
          {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1 || undefined}>{column.map(item => <li key={item.title}>
            <p>{item.text}</p>
            <div><i aria-hidden="true"><item.icon size={16} /></i><span><strong>{item.title}</strong><small>{item.sub}</small></span></div>
          </li>)}</ul>)}
        </div>)}
      </div>
    </section>

    <footer className="ck-footer">
      <div className="ck-wrap">
        <div className="ck-footer-top">
          <div className="ck-footer-brand"><Brand /></div>
          {footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <div className="ck-footer-bottom">
          <span>© {new Date().getFullYear()} ScriptLinkRx</span>
          <p>ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
          <a href="#hero">Back to top</a>
        </div>
      </div>
    </footer>
  </div>;
}
