import { useEffect, useMemo, useRef, useState } from "react";
import { Activity, ArrowRight, Bell, BookOpen, Check, ChevronDown, ChevronRight, ClipboardCheck, EyeOff, FlaskConical, Heart, HeartPulse, ListFilter, Menu, Package, Pause, Play, Scale, ShieldCheck, Sparkles, Table2, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/archivo";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { LandingCoverage, LandingPartners } from "./LandingInteractions";

// Headline figure from the live site; the shared directory snapshot still lists 16.
const partnerCount = 17;
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import "./LandingAirsheet.css";

// "Airtable sheet" (id airsheet), laid out after airtable.com (December 2026): a white page in
// Archivo, ink 12px buttons, a pale announcement bar, and a centred hero over a pastel stage. The
// idea of this version is that every part of the product is shown as a spreadsheet view: a grid
// window with tabs in the hero, a comparison sheet with one selected column, an expanded record,
// a two-row sheet for the 503A / 503B paths, a board for the order journey and record cards for
// the specialties. A second session built its own Airtable version in AirtableLanding.tsx; this
// one keeps separate files and classes (at-).
// Copy follows the live scriptlinkrx.com. Pharmacy lists and counts are computed from the bundled
// licensing snapshot; the orders in the figures are fictional samples.

const SITE = "https://scriptlinkrx.com";

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Specialties", href: "#specialty-services" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
];

const licensedStates = coverage.states.filter(state => state.id);
// How many states each partner pharmacy is licensed in, from the snapshot.
const statesPerPharmacy = licensedStates.reduce<Record<string, number>>((count, state) => {
  state.partners.forEach(name => { count[name] = (count[name] ?? 0) + 1; });
  return count;
}, {});
const everyPharmacy = Object.keys(statesPerPharmacy).sort((a, b) => a.localeCompare(b));
const widestCoverage = Math.max(...Object.values(statesPerPharmacy));
const pickerStates = ["TX", "CA", "FL", "NY", "IL"];
const GRID_ROWS = 8;
// The expanded record in the platform tour uses Texas as its sample patient state.
const sampleState = licensedStates.find(state => state.id === "TX") ?? licensedStates[0];

const scenes = [
  { id: "catalog", label: "Catalog", tone: "sky" },
  { id: "orders", label: "Orders", tone: "lavender" },
  { id: "office", label: "Office use", tone: "mint" },
] as const;

// Fictional orders for the hero's Orders and Office use views.
const orderRows = [
  { id: 4826, product: "Sermorelin", type: "503A", pharmacy: "Pharmacy B", status: "Draft", tone: "grey" },
  { id: 4825, product: "Tri-Mix", type: "503A", pharmacy: "Pharmacy A", status: "Submitted", tone: "blue" },
  { id: 4823, product: "Testosterone Cypionate", type: "503A", pharmacy: "Pharmacy R", status: "Compounding", tone: "amber" },
  { id: 4821, product: "NAD+ Injection", type: "503A", pharmacy: "Pharmacy R", status: "In transit", tone: "violet" },
  { id: 4819, product: "NAD+ Injection", type: "503A", pharmacy: "Pharmacy S", status: "Delivered", tone: "green" },
  { id: 4818, product: "Tri-Mix", type: "503A", pharmacy: "Pharmacy A", status: "Delivered", tone: "green" },
];
const officeRows = [
  { id: 4824, product: "Glutathione", facility: "Pharmacy S", enrolled: "Enrolled", status: "Submitted", tone: "blue" },
  { id: 4820, product: "Testosterone Cypionate", facility: "Pharmacy R", enrolled: "Enrolled", status: "In transit", tone: "violet" },
  { id: 4816, product: "Glutathione", facility: "Pharmacy S", enrolled: "Enrolled", status: "Delivered", tone: "green" },
  { id: 4811, product: "NAD+ Injection", facility: "Pharmacy P", enrolled: "Enrollment needed", status: "Draft", tone: "grey" },
];

const comparison = [
  { label: "Pharmacies", old: `${partnerCount} pharmacies`, now: `${partnerCount} pharmacies` },
  { label: "Logins", old: `${partnerCount} logins`, now: "1 login" },
  { label: "Workflows", old: `${partnerCount} workflows`, now: "1 workflow" },
  { label: "Platforms", old: "Multiple vendors", now: "1 platform" },
  { label: "Overhead", old: "High overhead", now: "Lower overhead" },
];

const panels = [
  { id: "catalog", label: "One catalog" },
  { id: "lanes", label: "503A & 503B" },
  { id: "tracking", label: "Order tracking" },
  { id: "roles", label: "Licensed pharmacies" },
];

const lanes = [
  { tag: "503A", name: "Patient prescriptions", madeFor: "One named patient", requires: "A prescription signed by a licensed prescriber", filledBy: "A state-licensed 503A pharmacy", shipsTo: "Your clinic or the patient" },
  { tag: "503B", name: "Office-use supply", madeFor: "In-office administration", requires: "Enrollment with the facility", filledBy: "An FDA-registered 503B facility", shipsTo: "Your practice" },
];

const trackSteps = ["Submitted", "Compounding", "In transit", "Delivered"];

const roles = [
  { title: "Your prescriber", items: ["Decides the treatment for each patient", "Signs every prescription for an identified patient", "Sends controlled-substance prescriptions from their own e-prescribing software"] },
  { title: "ScriptLinkRx", items: ["Shows only products from pharmacies licensed in the patient’s state", "Shows each pharmacy’s price before you place the order", "Keeps patient prescriptions and office-use orders in separate carts and records", "Tracks every order to delivery"] },
  { title: "The partner pharmacy", items: ["Independently licensed pharmacy or FDA-registered outsourcing facility", "Reviews every prescription before dispensing", "Compounds and dispenses the medication", "Responsible for its own compliance"] },
];

// The live site's five-step order journey, each step tagged with who acts.
const journey = [
  { icon: UserRound, owner: "Your clinic", tone: "blue", title: "Spot the need", body: "A patient needs a custom formula, strength, or delivery method you can’t stock. With ScriptLinkRx, you say yes anyway.", card: "Custom strength requested" },
  { icon: ClipboardCheck, owner: "Your clinic", tone: "blue", title: "Submit in clicks", body: "Build the order in the portal — prescriber, patient, product — and send it in under a minute. No paperwork, no faxes.", card: "Order #4821 sent" },
  { icon: FlaskConical, owner: "Partner pharmacy", tone: "amber", title: "The pharmacy compounds it", body: "Your order routes to a partner pharmacy licensed in the patient’s state, which compounds and dispenses it.", card: "Compounding · Pharmacy R" },
  { icon: Truck, owner: "ScriptLinkRx", tone: "violet", title: "Track every mile", body: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically.", card: "In transit · tracking live" },
  { icon: Bell, owner: "ScriptLinkRx", tone: "green", title: "Follow-up handled", body: "Delivery confirmations and refill reminders go out on their own.", card: "Refill reminder scheduled" },
];

const specialties = [
  { icon: Activity, tone: "peach", title: "Hormone Therapy", body: "Injectable, topical and oral preparations ordered by hormone therapy practices.", href: `${SITE}/solutions/trt-compounding-pharmacy`, products: ["Testosterone Cypionate", "Nandrolone Decanoate"], forms: ["Injectable", "Topical", "Oral"] },
  { icon: HeartPulse, tone: "lavender", title: "General Health & Wellness", body: "Topical, oral and injectable preparations ordered by wellness practices.", href: `${SITE}/solutions/peptide-compounding-pharmacy`, products: ["NAD+ Injection", "Glutathione", "Sermorelin"], forms: ["Injectable", "Topical", "Oral"] },
  { icon: Scale, tone: "sky", title: "Weight Management", body: "Patient-specific prescriptions for medically supervised programs.", href: `${SITE}/solutions/glp-1-compounding-pharmacy`, products: [], forms: ["503A only"] },
  { icon: Heart, tone: "pink", title: "Sexual Health", body: "Patient-specific preparations ordered by sexual health practices.", href: `${SITE}/blog#sexual-wellness`, products: ["Tri-Mix"], forms: ["Injectable"] },
  { icon: Sparkles, tone: "yellow", title: "Hair & Skin", body: "Topical and oral formulations ordered by dermatology and aesthetic practices.", href: `${SITE}/blog#skin-aesthetics`, products: [], forms: ["Topical", "Oral"] },
];

const stats = [
  { value: `${partnerCount}`, label: "Partner pharmacies" },
  { value: "5,000+", label: "Product SKUs" },
  { value: "1,250+", label: "Clinics" },
  { value: "50", label: "States and DC" },
];

const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "How does a compounding medications ordering platform work for clinics?", a: "A compounding medications ordering platform brings multiple partner 503A compounding pharmacies and 503B outsourcing facilities into one catalog for a practice. On ScriptLinkRx, the clinic selects the patient to view preparations offered by pharmacies licensed in that patient’s state, a licensed prescriber signs the prescription, payment is handled by clinic-pay or patient-pay checkout, and the clinic tracks fulfillment and refills in one place." },
  { q: "What are compounded medications?", a: "Compounded medications are custom preparations made by a state-licensed 503A compounding pharmacy for an identified patient’s prescription, or in batches by an FDA-registered 503B outsourcing facility for clinic office use. Clinics prescribe compounded medications such as glutathione, peptides, hormone preparations and other formulations when an approved drug does not meet a specific patient’s documented clinical need. Compounded medications are not FDA-approved." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
];

const footerGroups = [
  { label: "Platform", links: [{ label: "One catalog", href: "#platform" }, { label: "How it works", href: "#how-it-works" }, { label: "Partner pharmacies", href: "#our-partners" }, { label: "Coverage by state", href: "#coverage-map" }, { label: "View Catalog", href: "?view=sales-catalog" }] },
  { label: "Solutions", links: [
    { label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
    { label: "TRT sourcing", href: `${SITE}/solutions/trt-compounding-pharmacy` }, { label: "Peptide sourcing", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
    { label: "GLP-1 ordering", href: `${SITE}/solutions/glp-1-compounding-pharmacy` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
    { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  ] },
  { label: "Categories", links: specialties.map(item => ({ label: item.title, href: item.href })) },
  { label: "Learn", links: [
    { label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` },
    { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }, { label: "Blog", href: `${SITE}/blog` },
  ] },
  { label: "Company", links: [{ label: "Get started", href: "?view=register" }, { label: "Request a demo", href: "?view=request-demo" }, { label: "Log in", href: "?view=login" }, { label: "About", href: `${SITE}/about` }, { label: "Privacy Policy", href: `${SITE}/privacy-policy` }, { label: "Terms and Services", href: `${SITE}/terms-and-services` }] },
];

function Brand() {
  return <><img alt="" width="27" height="22" src={landingAsset("new_logo.svg")} /><span>Scriptlinkrx</span></>;
}

function Pill({ tone, children }: { tone: string; children: string }) {
  return <span className="at-pill" data-tone={tone}>{children}</span>;
}

const SCENE_MS = 6500;

// Blank rows that fill a short sheet to the same height as a full one, as a spreadsheet does.
function EmptyRows({ from }: { from: number }) {
  return <>{Array.from({ length: Math.max(0, GRID_ROWS - from) }, (_, index) => <div key={index} className="at-grid-row at-grid-empty" aria-hidden="true"><span /><span /><span /><span /><span /></div>)}</>;
}

// The hero's product window: a spreadsheet-style view with three tabs. The catalog tab sorts the
// partner pharmacies by whether they are licensed in the patient's state, from the licensing snapshot.
function Workspace({ scene, onScene }: { scene: number; onScene: (index: number) => void }) {
  const [stateId, setStateId] = useState("TX");
  const state = useMemo(() => licensedStates.find(item => item.id === stateId) ?? licensedStates[0], [stateId]);
  const catalogRows = useMemo(() => {
    const hidden = everyPharmacy.filter(name => !state.partners.includes(name)).slice(0, 3);
    const shown = state.partners.slice(0, GRID_ROWS - hidden.length);
    return [...shown.map(name => ({ name, licensed: true })), ...hidden.map(name => ({ name, licensed: false }))];
  }, [state]);
  const view = scenes[scene].id;
  return <div className="at-app">
    <div className="at-app-bar">
      <p><img alt="" src={landingAsset("new_logo.svg")} /><span>ScriptLinkRx</span></p>
      <div role="tablist" aria-label="Product views">
        {scenes.map((item, index) => <button key={item.id} type="button" role="tab" aria-selected={index === scene} onClick={() => onScene(index)}>
          {index === 0 ? <BookOpen size={14} strokeWidth={1.8} aria-hidden="true" /> : index === 1 ? <Truck size={14} strokeWidth={1.8} aria-hidden="true" /> : <Package size={14} strokeWidth={1.8} aria-hidden="true" />}{item.label}
        </button>)}
      </div>
    </div>
    <div className="at-app-tools">
      <span className="at-app-view"><Table2 size={15} strokeWidth={1.8} aria-hidden="true" />Grid view</span>
      {view === "catalog" && <div className="at-app-filter" role="group" aria-label="Patient state">
        <span><ListFilter size={14} strokeWidth={1.8} aria-hidden="true" />Patient state</span>
        {pickerStates.map(id => <button key={id} type="button" aria-pressed={id === stateId} onClick={() => setStateId(id)}>{id}</button>)}
      </div>}
      {view === "orders" && <div className="at-app-filter"><span><ListFilter size={14} strokeWidth={1.8} aria-hidden="true" />Type</span><b>503A · patient-specific</b><span>Pay</span><b>Clinic-pay</b></div>}
      {view === "office" && <div className="at-app-filter"><span><ListFilter size={14} strokeWidth={1.8} aria-hidden="true" />Type</span><b>503B · office use</b><span>Ships to</span><b>Your practice</b></div>}
    </div>
    <div className="at-app-main" key={view} role="tabpanel">
      {view === "catalog" && <div className="at-grid" data-cols="catalog">
        <div className="at-grid-head"><span /><span>Pharmacy</span><span>License</span><span>States licensed in</span><span>This patient’s catalog</span></div>
        {catalogRows.map((row, index) => <div key={row.name} className="at-grid-row" data-off={!row.licensed} style={{ animationDelay: `${index * 40}ms` }}>
          <span>{index + 1}</span><strong>{row.name}</strong>
          <span><Pill tone={row.licensed ? "green" : "grey"}>{row.licensed ? `Licensed in ${state.id}` : `Not licensed in ${state.id}`}</Pill></span>
          <span className="at-meter"><i style={{ width: `calc((100% - 38px) * ${(statesPerPharmacy[row.name] / widestCoverage).toFixed(3)})` }} /><b>{statesPerPharmacy[row.name]}</b></span>
          <span className="at-shown">{row.licensed ? <><Check size={14} strokeWidth={2.2} aria-hidden="true" />Shown</> : <><EyeOff size={14} strokeWidth={1.8} aria-hidden="true" />Hidden</>}</span>
        </div>)}
        <EmptyRows from={catalogRows.length} />
      </div>}
      {view === "orders" && <div className="at-grid" data-cols="orders">
        <div className="at-grid-head"><span /><span>Product</span><span>Type</span><span>Pharmacy</span><span>Status</span></div>
        {orderRows.map((row, index) => <div key={row.id} className="at-grid-row" style={{ animationDelay: `${index * 40}ms` }}>
          <span>{row.id}</span><strong>{row.product}</strong><span><Pill tone="ink">{row.type}</Pill></span><span>{row.pharmacy}</span><span><Pill tone={row.tone}>{row.status}</Pill></span>
        </div>)}
        <EmptyRows from={orderRows.length} />
      </div>}
      {view === "office" && <div className="at-grid" data-cols="orders">
        <div className="at-grid-head"><span /><span>Product</span><span>Facility</span><span>Enrollment</span><span>Status</span></div>
        {officeRows.map((row, index) => <div key={row.id} className="at-grid-row" style={{ animationDelay: `${index * 40}ms` }}>
          <span>{row.id}</span><strong>{row.product}</strong><span>{row.facility}</span><span><Pill tone={row.enrolled === "Enrolled" ? "green" : "amber"}>{row.enrolled}</Pill></span><span><Pill tone={row.tone}>{row.status}</Pill></span>
        </div>)}
        <EmptyRows from={officeRows.length} />
      </div>}
    </div>
    <p className="at-app-foot">
      {view === "catalog" ? <><b>{state.partners.length} of {everyPharmacy.length}</b> pharmacies licensed in {state.name}. Each pharmacy’s price is shown before you order.</>
        : view === "orders" ? <><b>{orderRows.length} sample orders</b> in one list, from draft to delivered.</>
        : <><b>{officeRows.length} sample orders</b> in a separate office-use cart.</>}
    </p>
  </div>;
}

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function AirsheetLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [panel, setPanel] = useState(0);
  const [bar, setBar] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const wide = window.matchMedia("(min-width: 1000px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", close);
    wide.addEventListener("change", closeWide);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", closeWide); };
  }, [menuOpen]);

  // The hero cycles through its three views while it is on screen and nobody is using it.
  useEffect(() => {
    const element = stageRef.current;
    if (!element || !playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: .4 });
    observer.observe(element);
    const timer = window.setInterval(() => {
      if (visible && !document.hidden && !element.matches(":hover, :focus-within")) setScene(value => (value + 1) % scenes.length);
    }, SCENE_MS);
    return () => { clearInterval(timer); observer.disconnect(); };
  }, [playing]);

  // The side list follows whichever panel is nearest the middle of the screen.
  useEffect(() => {
    const element = panelsRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setPanel(Number((entry.target as HTMLElement).dataset.index)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    element.querySelectorAll("[data-index]").forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <>
    {bar && <div className="at-bar">
      <p>503A and 503B ordering from one account. <a href="#platform">See how<ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" /></a></p>
      <button type="button" aria-label="Dismiss announcement" onClick={() => setBar(false)}><X size={14} strokeWidth={1.8} /></button>
    </div>}
    <header className="at-header" data-open={menuOpen}>
      <div className="at-header-row">
        <a className="at-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home"><Brand /></a>
        <nav className="at-nav" aria-label="Main navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <div className="at-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="at-button at-button-line at-wide" href="?view=request-demo">Request a demo</a>
          <a className="at-button at-register" href="?view=register">Get started</a>
          <a className="at-login at-wide" href="?view=login">Log in</a>
          <button type="button" className="at-burger" aria-expanded={menuOpen} aria-controls="at-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="at-mobile-navigation" className="at-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}<ChevronRight size={16} strokeWidth={1.6} aria-hidden="true" /></a>)}
        <div><a className="at-button at-button-line" href="?view=login">Log in</a><a className="at-button at-button-line" href="?view=request-demo">Request a demo</a><a className="at-button" href="?view=register">Get started</a></div>
      </nav>}
    </header>

    <section id="hero" className="at-hero" aria-labelledby="at-hero-title">
      <h1 id="at-hero-title">All your compounding pharmacies, all your orders{"\u2060"}—connected in one platform</h1>
      <p>Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering and live tracking for clinics, med spas and telehealth practices.</p>
      <div className="at-actions">
        <a className="at-button at-button-big" href="?view=register">Get started</a>
        <a className="at-button at-button-big at-button-line" href="?view=request-demo">Request a demo</a>
      </div>
      <div ref={stageRef} className="at-stage" data-tone={scenes[scene].tone}>
        <Workspace scene={scene} onScene={index => { setScene(index); setPlaying(false); }} />
        <button type="button" className="at-stage-toggle" aria-label={playing ? "Pause the product tour" : "Play the product tour"} onClick={() => setPlaying(value => !value)}>
          {playing ? <Pause size={14} strokeWidth={2} /> : <Play size={14} strokeWidth={2} />}
        </button>
      </div>
      <p className="at-stage-note">Illustrative view. Pharmacy licensing comes from the directory snapshot; the orders are samples.</p>
    </section>

    <div className="at-trust"><LandingPartners /></div>

    <section className="at-section" aria-labelledby="at-versus-title">
      <div className="at-head at-head-centre">
        <div><h2 id="at-versus-title">One login instead of {partnerCount}</h2><p>The same {partnerCount} pharmacies, without {partnerCount} portals, order forms and tracking emails.</p></div>
      </div>
      <div className="at-sheet" role="table" aria-label="The old way compared with the ScriptLinkRx way">
        <div className="at-sheet-tabs" aria-hidden="true"><span data-on="true"><Table2 size={14} strokeWidth={1.8} />Comparison</span><span>{partnerCount} pharmacies</span><span>1 platform</span></div>
        <div className="at-sheet-row at-sheet-head" role="row">
          <span role="columnheader" /><span role="columnheader">What you manage</span>
          <span role="columnheader">The old way<small>Complex. Costly. Hard to scale.</small></span>
          <span role="columnheader" className="at-pick">The ScriptLinkRx way<small>Simple. Unified. Built for growth.</small></span>
        </div>
        {comparison.map((row, index) => <div key={row.label} className="at-sheet-row" role="row">
          <span role="cell" aria-hidden="true">{index + 1}</span><strong role="cell">{row.label}</strong>
          <span role="cell" className="at-old">{index > 0 ? <X size={15} strokeWidth={2} aria-hidden="true" /> : <i aria-hidden="true" />}{row.old}</span>
          <span role="cell" className="at-pick">{index > 0 ? <Check size={15} strokeWidth={2.4} aria-hidden="true" /> : <i aria-hidden="true" />}{row.now}</span>
        </div>)}
      </div>
      <p className="at-sheet-after"><a className="at-button" href="?view=request-demo">See it in a demo</a></p>
    </section>

    <section id="platform" className="at-section" aria-labelledby="at-platform-title">
      <h2 id="at-platform-title">Compounded medication ordering in minutes, not faxes</h2>
      <div className="at-tour">
        <ol className="at-tour-nav" aria-label="Platform sections">
          {panels.map((item, index) => <li key={item.id}><a href={`#at-panel-${item.id}`} aria-current={index === panel ? "true" : undefined} data-tone={item.id}><i aria-hidden="true" />{String(index + 1).padStart(2, "0")} {item.label}</a></li>)}
        </ol>
        <div className="at-panels" ref={panelsRef}>
          <article id="at-panel-catalog" className="at-panel" data-tone="catalog" data-index="0">
            <div className="at-panel-copy">
              <div><h3>One catalog, filtered by your patient’s state</h3><p>Select the patient and the catalog shows only products from pharmacies licensed to ship to their state, with each pharmacy’s price shown before you place the order.</p></div>
              <a className="at-button at-button-white" href="?view=sales-catalog">View Catalog</a>
            </div>
            <div className="at-record" aria-hidden="true">
              <p className="at-record-top"><span><UserRound size={15} strokeWidth={1.8} /></span><b>Sample patient</b><small>Catalog filter</small></p>
              <dl>
                <div><dt>Patient state</dt><dd><Pill tone="blue">{sampleState.name}</Pill></dd></div>
                <div><dt>Catalog shows</dt><dd><b>{sampleState.partners.length} of {everyPharmacy.length} pharmacies</b><span className="at-record-chips">{sampleState.partners.slice(0, 4).map(name => <Pill key={name} tone="green">{name}</Pill>)}{sampleState.partners.length > 4 && <Pill tone="grey">{`+${sampleState.partners.length - 4} more`}</Pill>}</span></dd></div>
                <div><dt>Hidden</dt><dd>{everyPharmacy.length - sampleState.partners.length} not licensed in {sampleState.name}</dd></div>
                <div><dt>Price</dt><dd>Shown per pharmacy, before you order</dd></div>
              </dl>
            </div>
          </article>

          <article id="at-panel-lanes" className="at-panel" data-tone="lanes" data-index="1">
            <div className="at-lanes" role="table" aria-label="503A and 503B ordering compared">
              <div className="at-sheet-tabs" aria-hidden="true"><span data-on="true">Ordering paths</span><span>503A cart</span><span>503B cart</span></div>
              <div className="at-lanes-row at-lanes-head" role="row"><span role="columnheader">Path</span><span role="columnheader">Made for</span><span role="columnheader">Requires</span><span role="columnheader">Filled by</span><span role="columnheader">Ships to</span></div>
              {lanes.map(lane => <div key={lane.tag} className="at-lanes-row" role="row">
                <span role="cell"><Pill tone={lane.tag === "503A" ? "blue" : "violet"}>{lane.tag}</Pill><strong>{lane.name}</strong></span>
                <span role="cell" data-label="Made for">{lane.madeFor}</span><span role="cell" data-label="Requires">{lane.requires}</span><span role="cell" data-label="Filled by">{lane.filledBy}</span><span role="cell" data-label="Ships to">{lane.shipsTo}</span>
              </div>)}
            </div>
            <div className="at-panel-copy">
              <div><h3>Patient prescriptions and office-use supply. Separate carts, one account.</h3><p>Personalized prescriptions for individual patients, and office-use products for your practice, are kept in separate carts and records.</p></div>
              <a className="at-button" href={`${SITE}/blog/503a-vs-503b-compounding-pharmacies`}>503A vs 503B</a>
            </div>
          </article>

          <article id="at-panel-tracking" className="at-panel" data-tone="tracking" data-index="2">
            <div className="at-panel-copy">
              <div><h3>Every order in view, from first click to refill</h3><p>Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically. Delivery confirmations and refill reminders go out on their own.</p><a className="at-button" href="#how-it-works">See the order journey</a></div>
            </div>
            <div className="at-track" aria-hidden="true">
              <p><b>Order #4821</b>NAD+ Injection · patient-specific<Pill tone="violet">In transit</Pill></p>
              <ol>{trackSteps.map((step, index) => <li key={step} data-on={index < 3} data-now={index === 2}><i />{step}</li>)}</ol>
              <p className="at-track-note"><Bell size={14} strokeWidth={1.8} />Refill reminder scheduled</p>
            </div>
          </article>

          <article id="at-panel-roles" className="at-panel" data-tone="roles" data-index="3">
            <div className="at-roles-copy">
              <div>
                <h3>A platform, not a pharmacy. Every order is filled by a licensed one.</h3>
                <p>ScriptLinkRx does not compound or dispense medications.</p>
              </div>
              <a className="at-legit" href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer"><ShieldCheck size={15} strokeWidth={1.7} aria-hidden="true" />LegitScript certified</a>
            </div>
            <div className="at-roles">
              {roles.map((role, index) => <div key={role.title}><h4><i data-n={index} aria-hidden="true" />{role.title}</h4><ul>{role.items.map(item => <li key={item}><Check size={15} strokeWidth={2} aria-hidden="true" />{item}</li>)}</ul></div>)}
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="at-section at-band" aria-labelledby="at-journey-title">
      <div className="at-head">
        <div><h2 id="at-journey-title">From your practice to your patient’s door</h2><p>One connected journey. Every step in view, and you always know who is acting.</p></div>
        <a className="at-button" href="?view=request-demo">See it in action</a>
      </div>
      <div className="at-board">
        <div className="at-sheet-tabs" aria-hidden="true"><span data-on="true">Order journey</span><span>By owner</span></div>
        <ol>
          {journey.map((step, index) => <li key={step.title}>
            <p className="at-board-col" data-tone={step.tone}><b>{String(index + 1).padStart(2, "0")}</b><span>{step.owner}</span></p>
            <div className="at-board-card" data-tone={step.tone}>
              <span className="at-board-icon"><step.icon size={18} strokeWidth={1.7} aria-hidden="true" /></span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <Pill tone={step.tone}>{step.card}</Pill>
            </div>
          </li>)}
        </ol>
      </div>
    </section>

    <section id="specialty-services" className="at-section" aria-labelledby="at-specialty-title">
      <div className="at-head">
        <div><h2 id="at-specialty-title">Compounded medication ordering for a wide range of specialties</h2><p>One account for clinics, med spas, men’s health practices and telehealth companies.</p></div>
        <a className="at-button" href="?view=sales-catalog">View Catalog</a>
      </div>
      <ul className="at-cards">
        {specialties.map(item => <li key={item.title} data-tone={item.tone}>
          <a href={item.href}>
            <span className="at-card-icon"><item.icon size={20} strokeWidth={1.7} aria-hidden="true" /></span>
            <h3>{item.title}<ArrowRight size={18} strokeWidth={1.7} aria-hidden="true" /></h3>
            <p>{item.body}</p>
            <dl className="at-fields">
              <div><dt>{item.forms[0] === "503A only" ? "Path" : "Forms"}</dt><dd>{item.forms.map(form => <span key={form}>{form}</span>)}</dd></div>
              {item.products.length > 0 && <div><dt>Examples</dt><dd>{item.products.map(name => <span key={name}>{name}</span>)}</dd></div>}
            </dl>
          </a>
        </li>)}
      </ul>
    </section>

    <div className="at-coverage"><LandingCoverage /></div>

    <section className="at-section" aria-labelledby="at-stats-title">
      <div className="at-figures">
        <div className="at-figures-top">
          <h2 id="at-stats-title">One platform for the whole compounding pharmacy network.</h2>
          <a className="at-button at-button-white" href="#coverage-map">See coverage by state</a>
        </div>
        <dl>{stats.map(stat => <div key={stat.label}><dd>{stat.value}</dd><dt>{stat.label}</dt></div>)}</dl>
      </div>
    </section>

    <section id="faq" className="at-section at-faq" aria-labelledby="at-faq-title">
      <div className="at-faq-head"><h2 id="at-faq-title">Questions clinics ask</h2><p>Frequently asked questions about ScriptLinkRx.</p><a className="at-button at-button-line" href="?view=request-demo">Ask us in a demo</a></div>
      <div className="at-faq-list">
        {faqs.map(item => <details key={item.q} name="at-faq">
          <summary>{item.q}<ChevronDown size={18} strokeWidth={1.7} aria-hidden="true" /></summary>
          <p>{item.a}</p>
        </details>)}
      </div>
    </section>

    <section id="cta" className="at-section" aria-labelledby="at-cta-title">
      <div className="at-closing">
        <h2 id="at-cta-title">Start ordering with ScriptLinkRx</h2>
        <p>Discover how ScriptLinkRx can help your clinic streamline operations and expand treatment offerings.</p>
        <div className="at-actions"><a className="at-button at-button-big" href="?view=register">Get started</a><a className="at-button at-button-big at-button-line" href="?view=request-demo">Request a demo</a></div>
        <p className="at-closing-mail">Or write to <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></p>
      </div>
    </section>

    <footer id="footer" className="at-footer">
      <div className="at-footer-row">
        <a className="at-brand" href="#hero" aria-label="ScriptLinkRx home"><Brand /></a>
        <nav aria-label="Footer navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}<a href="?view=request-demo">Request a demo</a></nav>
        <a className="at-legit" href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer"><ShieldCheck size={15} strokeWidth={1.7} aria-hidden="true" />LegitScript certified</a>
      </div>
      <div className="at-footer-top">
        {footerGroups.map(group => <div key={group.label}>
          <h2>{group.label}</h2>
          <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
        </div>)}
      </div>
      <div className="at-footer-bottom">
        <p>ScriptLinkRx does not compound or dispense medications. Compounded medications are not FDA-approved.</p>
        <p>© 2026 <a href={SITE}>ScriptLinkRx</a>. All rights reserved.</p>
      </div>
    </footer>
  </>;
}
