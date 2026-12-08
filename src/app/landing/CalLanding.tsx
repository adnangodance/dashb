import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Activity, ArrowRight, ArrowUpRight, Bell, BookOpen, Check, ChevronDown, ChevronRight, ClipboardCheck, CreditCard, FileSignature, FlaskConical, Heart, HeartPulse, KeyRound, MapPin, Menu, Package, Printer, Receipt, RefreshCw, Scale, Search, ShieldCheck, Sparkles, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource/cal-sans/400.css";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { LandingCoverage, LandingPartners } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import nadVial from "../../assets/landing-reference/nad-injection-vial-v2.png";

// Version 11, laid out after cal.com (December 2026): a near-black page, Cal Sans headlines with
// inline chips, a floating header, grey cards with an inset figure panel, small white and grey
// buttons, a hub diagram and a wordmark footer. Copy follows the live scriptlinkrx.com; the
// section choices also borrow patterns from competitor pages (a "no more" before-state, two-lane
// 503A / 503B cards, steps tagged with who acts, an explicit "not a pharmacy" block). The hero
// picker reads the bundled licensing snapshot; products, orders and names in figures are fictional.

const SITE = "https://scriptlinkrx.com";
// Published network count; the interactive coverage tools use the older bundled directory.
const partnerCount = 17;

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "503A & 503B", href: "#solutions" },
  { label: "Pharmacies", href: "#network" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
];

const licensedStates = coverage.states.filter(state => state.id).slice().sort((a, b) => a.id.localeCompare(b.id));

const problems = [
  { title: "Stop juggling pharmacy portals", body: "Separate logins. Different order forms. Another call to find out where a shipment is." },
  { title: "Search one catalog by patient state", body: "Pick the patient and see only products from pharmacies licensed to ship to their state, each with its price." },
  { title: "One place to follow every order", body: "Choose clinic-pay or patient-pay. Keep pharmacy updates, shipments and refill reminders together." },
];

const portalRows = [
  { icon: KeyRound, who: "Pharmacy A portal", what: "Password expired. Reset link sent to the front desk.", when: "08:31" },
  { icon: Printer, who: "Fax to Pharmacy R", what: "Order form, page 2 of 4. Sending again…", when: "09:05" },
  { icon: Receipt, who: "Pharmacy S", what: "Separate invoice for last week’s office-use order.", when: "11:22" },
  { icon: Truck, who: "Pharmacy P", what: "Tracking number sent by email, not in any system.", when: "13:40" },
  { icon: MapPin, who: "Pharmacy T", what: "Not licensed in the patient’s state. Start over.", when: "15:03" },
];

const catalogRows = [
  { product: "NAD+ Injection", pharmacy: "Pharmacy R", form: "Injectable" },
  { product: "NAD+ Injection", pharmacy: "Pharmacy A", form: "Injectable" },
  { product: "Glutathione", pharmacy: "Pharmacy S", form: "Injectable" },
  { product: "Sermorelin", pharmacy: "Pharmacy B", form: "Injectable" },
];

const trackRows = [
  { label: "Order submitted", note: "Prescriber, patient and product sent from the portal", done: true },
  { label: "Routed to a licensed pharmacy", note: "Pharmacy R · licensed in TX", done: true },
  { label: "Compounded and dispensed", note: "By the partner pharmacy", done: true },
  { label: "In transit", note: "Live tracking pushed to your dashboard", done: false },
  { label: "Refill reminder", note: "Scheduled automatically", done: false },
];

const lanes = [
  {
    tag: "503A", cart: "Patient cart", title: "Personalized prescriptions for individual patients",
    body: "Compounded medications tailored to each patient’s prescription, made by a state-licensed compounding pharmacy.",
    rows: [["Made for", "One named patient"], ["Requires", "A prescription signed by a licensed prescriber"], ["Filled by", "A 503A pharmacy licensed in the patient’s state"], ["Ships to", "Your clinic or straight to the patient"]],
    link: "Explore 503A ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering`,
  },
  {
    tag: "503B", cart: "Office-use cart", title: "Office-use products for your practice",
    body: "Medications for in-office care, compounded in batches by an FDA-registered outsourcing facility.",
    rows: [["Made for", "In-office administration"], ["Requires", "Enrollment with the outsourcing facility"], ["Filled by", "An FDA-registered 503B facility"], ["Ships to", "Your practice"]],
    link: "Explore 503B office use", href: `${SITE}/solutions/503b-office-use-ordering`,
  },
];

// The five steps of the live site's order journey, each tagged with who acts, plus checkout.
const journey = [
  { owner: "Your clinic", title: "Find the right preparation", body: "Explore formulations for the strength and dosage form your patient needs.", figure: "need", wide: true },
  { owner: "Your clinic", title: "Send the prescription", body: "Bring patient, prescriber and product together in one ordering workflow.", figure: "submit" },
  { owner: "Clinic or patient", title: "Pay your way", body: "Clinic-pay or patient-pay checkout, with each pharmacy’s price shown first.", figure: "pay" },
  { owner: "Partner pharmacy", title: "Your pharmacy takes it from here", body: "The independently licensed partner reviews the prescription, then compounds and dispenses the medication.", figure: "compound", wide: true },
  { owner: "ScriptLinkRx", title: "Track every mile", body: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard.", figure: "track", wide: true },
  { owner: "ScriptLinkRx", title: "Stay a step ahead", body: "Delivery confirmations and refill reminders go out on their own.", figure: "follow" },
] as const;

const hubInputs = [
  { icon: Search, label: "Catalog" },
  { icon: FileSignature, label: "e-Prescribing" },
  { icon: CreditCard, label: "Checkout" },
  { icon: Truck, label: "Tracking" },
  { icon: RefreshCw, label: "Refills" },
];
const hubLogos = ["partner-1.png", "partner-11.png", "partner-6.png", "partner-7.png", "partner-8.png", "partner-9.webp"];
// Node rows of the hub diagram, in a 1000 × 420 drawing.
const hubY = (index: number, count: number) => 50 + (index * 320) / (count - 1);

const specialties = [
  { icon: Activity, title: "Hormone Therapy", body: "Injectable, topical and oral preparations ordered by hormone therapy practices.", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { icon: Scale, title: "Weight Management", body: "Patient-specific prescriptions for medically supervised programs.", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { icon: Heart, title: "Sexual Health", body: "Patient-specific preparations ordered by sexual health practices.", href: `${SITE}/blog#sexual-wellness` },
  { icon: Sparkles, title: "Hair & Skin", body: "Topical and oral formulations ordered by dermatology and aesthetic practices.", href: `${SITE}/blog#skin-aesthetics` },
  { icon: HeartPulse, title: "General Health & Wellness", body: "Topical, oral and injectable preparations ordered by wellness practices.", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

const reasons = [
  "Know which pharmacy is filling each order",
  "See options based on the patient’s state",
  "See the pharmacy’s price before checkout",
  "Keep patient and office-use records separate",
];

const roles = [
  { icon: UserRound, who: "Your prescriber", does: "Decides the treatment and signs every prescription for an identified patient." },
  { icon: BookOpen, who: "ScriptLinkRx", does: "Shows the licensed options, routes the order, and tracks it to delivery." },
  { icon: FlaskConical, who: "The partner pharmacy", does: "Reviews, compounds and dispenses, and is responsible for its own compliance." },
];

const stats = [
  { value: `${partnerCount}+`, label: "Pharmacies" },
  { value: "5,000+", label: "Product SKUs" },
  { value: "1,250+", label: "Clinics" },
  { value: "50", label: "States covered" },
];

const faqs = [
  { q: "What does ScriptLinkRx do?", a: "It gives healthcare practices one place to find pharmacy options, order compounded medications, manage checkout and track fulfillment. Your prescriber directs care; the partner pharmacy reviews and fills each prescription." },
  { q: "How are 503A and 503B orders different?", a: "503A ordering is for an identified patient with a prescription. 503B ordering supplies medications for office use from an FDA-registered outsourcing facility. You can manage both in one account, with separate carts, checkout and records." },
  { q: "Can I find pharmacies for my patient’s state?", a: "Yes. The catalog uses the patient’s state to show options from appropriately licensed partner pharmacies. The network spans all 50 states and DC; individual pharmacies and product availability vary." },
  { q: "Can my patient pay directly?", a: "ScriptLinkRx supports both clinic-pay and patient-pay checkout. You can see the selected pharmacy’s price before placing the order." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "ScriptLinkRx provides the ordering platform. It does not compound or dispense medication. Those services, prescription review and pharmacy compliance remain with the independent dispensing partner." },
  { q: "Are compounded medications FDA-approved?", a: "No. Compounded medications are not FDA-approved. A licensed provider determines whether a compounded preparation is appropriate for an individual patient, and applicable prescribing and compounding requirements still apply." },
  { q: "How do I get started?", a: "Create an account and provide your practice and prescriber information during onboarding. Once your account is activated, you can begin ordering. You can also request a demo to walk through the platform with our team." },
];

const footerGroups = [
  { label: "Solutions", links: [
    { label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
    { label: "TRT sourcing", href: `${SITE}/solutions/trt-compounding-pharmacy` }, { label: "Peptide sourcing", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
    { label: "GLP-1 ordering", href: `${SITE}/solutions/glp-1-compounding-pharmacy` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
    { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  ] },
  { label: "Categories", links: specialties.map(item => ({ label: item.title, href: item.href })) },
  { label: "Platform", links: [
    { label: "How it works", href: "#how-it-works" }, { label: "Partner pharmacies", href: "#network" }, { label: "Coverage by state", href: "#coverage-map" },
    { label: "View Catalog", href: "?view=sales-catalog" }, { label: "Request a demo", href: "?view=request-demo" }, { label: "Log in", href: "?view=login" },
  ] },
  { label: "Learn", links: [
    { label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` },
    { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }, { label: "Blog", href: `${SITE}/blog` },
  ] },
  { label: "Company", links: [{ label: "About", href: `${SITE}/about` }, { label: "Privacy Policy", href: `${SITE}/privacy-policy` }, { label: "Terms and Services", href: `${SITE}/terms-and-services` }] },
];

function Brand() {
  return <><img alt="" width="25" height="20" src={landingAsset("new_logo.svg")} /><span>Scriptlinkrx</span></>;
}

function Eyebrow({ children }: { children: string }) {
  return <p className="cl-eyebrow">{children}</p>;
}

// The hero's picker, shaped like a booking widget: the order on the left, the patient's state in
// the middle, and the partner pharmacies licensed there on the right (from the licensing snapshot).
function OrderPicker() {
  const [stateId, setStateId] = useState("TX");
  const [pharmacy, setPharmacy] = useState(0);
  const state = useMemo(() => licensedStates.find(item => item.id === stateId) ?? licensedStates[0], [stateId]);
  function selectState(id: string) { setStateId(id); setPharmacy(0); }
  return <div className="cl-picker">
    <div className="cl-picker-bar"><span className="cl-window-dots" aria-hidden="true"><i /><i /><i /></span><span><ShieldCheck size={12} aria-hidden="true" />Your connected pharmacy workspace</span><b>Interactive preview</b></div>
    <div className="cl-picker-body">
      <div className="cl-picker-order">
        <div className="cl-picker-product"><img src={nadVial} alt="Illustrative NAD+ injection vial" /><span className="cl-product-tag">Patient-specific · 503A</span></div>
        <small>Explore the catalog</small>
        <p className="cl-picker-title">A better way to find<br />your pharmacy.</p>
        <p className="cl-picker-text">Start with your patient’s state. Find the partners licensed to serve them.</p>
        <ul><li><ShieldCheck size={15} aria-hidden="true" />State-based pharmacy options</li><li><Truck size={15} aria-hidden="true" />Delivery to clinic or patient</li></ul>
      </div>
      <div className="cl-picker-states">
        <p className="cl-picker-head"><strong>Where is your patient?</strong><MapPin size={15} aria-hidden="true" /></p>
        <label className="cl-state-select"><span className="cl-sr-only">Patient state</span><select value={stateId} onChange={event => selectState(event.target.value)}>{licensedStates.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</select><ChevronDown size={15} aria-hidden="true" /></label>
        <div className="cl-state-grid" role="group" aria-label="Choose the patient’s state">
          {licensedStates.map(item => <button key={item.id} type="button" aria-pressed={item.id === stateId} aria-label={`${item.name}: ${item.partners.length} pharmacies licensed`} onClick={() => selectState(item.id)}>{item.id}</button>)}
        </div>
        <p className="cl-picker-hint"><ShieldCheck size={13} aria-hidden="true" />Only partners licensed in the selected state</p>
      </div>
      <div className="cl-picker-slots">
        <p className="cl-picker-head"><strong>Meet your network</strong><span className="cl-count">{state.partners.length}</span></p>
        <p className="cl-picker-location" aria-live="polite">Pharmacies licensed in {state.name}</p>
        <ul aria-label={`Partner pharmacies in ${state.name}`}>
          {state.partners.map((name, index) => <li key={name}><button type="button" aria-pressed={index === pharmacy} onClick={() => setPharmacy(index)}><span>{name}</span>{index === pharmacy ? <Check size={15} aria-hidden="true" /> : <span className="cl-radio" aria-hidden="true" />}</button></li>)}
          {!state.partners.length && <li className="cl-empty">No partners in this directory snapshot. Ask our team about current coverage.</li>}
        </ul>
        {state.partners.length > 0 && <div className="cl-picker-selection" aria-live="polite"><ShieldCheck size={15} aria-hidden="true" /><span><b>{state.partners[pharmacy]}</b><small>Selected partner · {state.id}</small></span></div>}
        <a className="cl-picker-cta" href="?view=sales-catalog">Explore the full catalog</a>
      </div>
    </div>
  </div>;
}

function ProblemFigure({ index }: { index: number }) {
  if (index === 0) return <div className="cl-list">
    <p className="cl-list-head">Before<span>{partnerCount} pharmacies · {partnerCount} logins</span></p>
    {portalRows.map(row => <div key={row.who} className="cl-list-row"><span><row.icon size={14} strokeWidth={1.7} /></span><p><strong>{row.who}</strong><em>{row.what}</em></p><time>{row.when}</time></div>)}
  </div>;
  if (index === 1) return <div className="cl-list">
    <p className="cl-list-head">Catalog<span><MapPin size={12} strokeWidth={1.8} />Patient state: TX</span></p>
    {catalogRows.map((row, rowIndex) => <div key={rowIndex} className="cl-list-row"><span><FlaskConical size={14} strokeWidth={1.7} /></span><p><strong>{row.product}</strong><em>{row.pharmacy} · {row.form}</em></p><b className="cl-ok"><ShieldCheck size={12} strokeWidth={1.8} />Licensed in TX</b></div>)}
    <p className="cl-list-foot">Products from pharmacies not licensed in TX are hidden</p>
  </div>;
  return <div className="cl-list">
    <p className="cl-list-head">Order #4821<span>NAD+ Injection · clinic-pay</span></p>
    {trackRows.map(row => <div key={row.label} className="cl-list-row" data-done={row.done}><span>{row.done ? <Check size={14} strokeWidth={2.2} /> : <i />}</span><p><strong>{row.label}</strong><em>{row.note}</em></p></div>)}
  </div>;
}

function JourneyFigure({ name }: { name: typeof journey[number]["figure"] }) {
  switch (name) {
    case "need": return <div className="cl-fig-row">
      <div className="cl-fig-card"><p><strong>Custom strength</strong><em>Not stocked locally</em></p><span className="cl-pill" data-tone="warn">Unavailable</span></div>
      <ChevronRight size={16} strokeWidth={1.6} />
      <div className="cl-fig-card"><p><strong>In the network</strong><em>{partnerCount} partner pharmacies</em></p><span className="cl-pill" data-tone="ok">Explore options</span></div>
    </div>;
    case "submit": return <div className="cl-fig-form">{["Prescriber", "Patient", "Product"].map(field => <p key={field}><span>{field}</span><Check size={13} strokeWidth={2.2} /></p>)}<b>Send order</b></div>;
    case "pay": return <div className="cl-fig-toggle"><span data-on="true">Clinic-pay</span><span>Patient-pay</span><p><Receipt size={13} strokeWidth={1.7} />Price shown before you order</p></div>;
    case "compound": return <div className="cl-fig-flow">
      <p><ClipboardCheck size={14} strokeWidth={1.7} />Prescription received</p><i />
      <p><MapPin size={14} strokeWidth={1.7} />Licensed in patient’s state<span className="cl-pill" data-tone="ok">Checked</span></p><i />
      <p><FlaskConical size={14} strokeWidth={1.7} />Compounded and dispensed</p>
    </div>;
    case "track": return <div className="cl-fig-track">{["Submitted", "Compounding", "In transit", "Delivered"].map((label, index) => <p key={label} data-on={index < 3} data-now={index === 2}><i />{label}</p>)}</div>;
    default: return <div className="cl-fig-notes"><p><Bell size={13} strokeWidth={1.7} /><span><strong>Delivered</strong><em>Confirmation sent</em></span></p><p><RefreshCw size={13} strokeWidth={1.7} /><span><strong>Refill reminder</strong><em>Scheduled</em></span></p></div>;
  }
}

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function CalLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [problem, setProblem] = useState(1);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const wide = window.matchMedia("(min-width: 960px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", close);
    wide.addEventListener("change", closeWide);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", closeWide); };
  }, [menuOpen]);

  return <>
    <header className="cl-header" data-open={menuOpen}>
      <div className="cl-header-row">
        <a className="cl-skip" href="#cl-hero-title" onClick={event => event.stopPropagation()}>Skip to content</a>
        <a className="cl-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home"><Brand /></a>
        <nav className="cl-nav" aria-label="Main navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <div className="cl-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="cl-nav-link cl-wide" href="?view=request-demo">Request a demo</a>
          <a className="cl-nav-link cl-wide" href="?view=login">Log in</a>
          <a className="cl-button cl-register" href="?view=register">Get started</a>
          <button type="button" className="cl-burger" aria-expanded={menuOpen} aria-controls="cl-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="cl-mobile-navigation" className="cl-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}<ChevronRight size={15} strokeWidth={1.6} aria-hidden="true" /></a>)}
        <div><a className="cl-button cl-button-dark" href="?view=login">Log in</a><a className="cl-button" href="?view=register">Get started</a></div>
      </nav>}
    </header>

    <section id="hero" className="cl-hero" aria-labelledby="cl-hero-title">
      <a className="cl-badge" href="#solutions"><b>503A + 503B</b>Your pharmacy network, connected<ChevronRight size={14} aria-hidden="true" /></a>
      <h1 id="cl-hero-title" tabIndex={-1}>Your pharmacies.<br />One <span className="cl-h-chip cl-h-logos" aria-hidden="true">{hubLogos.slice(0, 3).map(logo => <i key={logo}><img alt="" src={landingAsset(logo)} /></i>)}</span> simple workflow.</h1>
      <p className="cl-hero-lede">Less time managing pharmacies. More time caring for patients.<br className="cl-desktop-break" /> Bring prescribing, ordering and tracking together in one place.</p>
      <div className="cl-hero-actions">
        <a className="cl-cta" href="?view=register">Get started</a>
        <a className="cl-cta cl-cta-dark" href="?view=request-demo"><span className="cl-play" aria-hidden="true">▷</span>Request a demo</a>
      </div>
      <p className="cl-hero-note">Built for clinics, med spas and telehealth practices.</p>
      <div className="cl-stage">
        <OrderPicker />
        <p className="cl-stage-note">Explore your state’s pharmacy network. Directory snapshot shown; product availability varies.</p>
      </div>
    </section>

    <div className="cl-trust"><LandingPartners /></div>

    <section className="cl-section cl-split" aria-labelledby="cl-problem-title">
      <div>
        <h2 id="cl-problem-title">Your day is for patients.<br /><span>Not pharmacy admin.</span></h2>
        <ol className="cl-tabs">
          {problems.map((item, index) => <li key={item.title}>
            <button type="button" aria-pressed={index === problem} onClick={() => setProblem(index)}>
              <strong>{item.title}</strong>
              <em>{item.body}</em>
            </button>
          </li>)}
        </ol>
      </div>
      <div className="cl-split-figure" data-step={problem}><span className="cl-figure-label">Illustrative workspace</span><div key={problem} className="cl-figure-content"><ProblemFigure index={problem} /></div></div>
      <dl className="cl-versus">
        <div><dt>The old way</dt><dd><span><b>{partnerCount}</b>pharmacies</span><span><b>{partnerCount}</b>logins</span><span><b>{partnerCount}</b>workflows</span></dd></div>
        <ArrowRight className="cl-versus-arrow" size={18} strokeWidth={1.6} aria-hidden="true" />
        <div><dt>The ScriptLinkRx way</dt><dd><span><b>{partnerCount}</b>pharmacies</span><span><b>1</b>login</span><span><b>1</b>workflow</span></dd></div>
      </dl>
    </section>

    <section id="solutions" className="cl-section" aria-labelledby="cl-lanes-title">
      <div className="cl-head">
        <div><Eyebrow>503A &amp; 503B</Eyebrow><h2 id="cl-lanes-title">Two ways to order, <br />one account.</h2></div>
        <div>
          <p>Patient prescriptions and office-use supply run from the same ScriptLinkRx account, in separate carts and records.</p>
          <div className="cl-actions"><a className="cl-button" href="?view=register">Get started</a><a className="cl-button cl-button-dark" href="?view=sales-catalog">View Catalog</a></div>
        </div>
      </div>
      <div className="cl-lanes">
        {lanes.map(lane => <article key={lane.tag} className="cl-card">
          <div className="cl-card-figure cl-lane-figure">
            <p className="cl-lane-head"><span className="cl-lane-tag">{lane.tag}</span><span className="cl-lane-cart">{lane.cart}</span></p>
            <dl>{lane.rows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
          </div>
          <h3>{lane.title}</h3>
          <p>{lane.body}</p>
          <a className="cl-link" href={lane.href}>{lane.link}</a>
        </article>)}
      </div>
    </section>

    <section id="how-it-works" className="cl-section" aria-labelledby="cl-journey-title">
      <Eyebrow>How it works</Eyebrow>
      <h2 id="cl-journey-title">From your practice <br />to your patient’s door.</h2>
      <ol className="cl-bento">
        {journey.map((item, index) => <li key={item.title} className="cl-card" data-wide={"wide" in item || undefined}>
          <div className="cl-card-figure" data-figure={item.figure} aria-hidden="true"><JourneyFigure name={item.figure} /></div>
          <p className="cl-owner"><b>{String(index + 1).padStart(2, "0")}</b>{item.owner}</p>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>)}
      </ol>
      <p className="cl-workflow-note">Illustrative workflow. Your prescriber directs care; your pharmacy reviews and fills each prescription.</p>
    </section>

    <section id="network" className="cl-section" aria-labelledby="cl-hub-title">
      <div className="cl-head">
        <div><Eyebrow>Pharmacy network</Eyebrow><h2 id="cl-hub-title">Every partner pharmacy <br />in sync with your clinic.</h2></div>
        <div>
          <p>One account connects your catalog, prescriptions, checkout and tracking to {partnerCount} partner pharmacies and outsourcing facilities.</p>
          <div className="cl-actions"><a className="cl-button" href="?view=request-demo">Request a demo</a><a className="cl-button cl-button-dark" href="#coverage-map">See coverage</a></div>
        </div>
      </div>
      <div className="cl-hub" aria-hidden="true">
        <svg viewBox="0 0 1000 420" preserveAspectRatio="none">
          {hubInputs.map((_, index) => <path key={`in-${index}`} d={`M150 ${hubY(index, hubInputs.length)} C 330 ${hubY(index, hubInputs.length)}, 330 210, 455 210`} />)}
          {hubLogos.map((_, index) => <path key={`out-${index}`} d={`M545 210 C 670 210, 670 ${hubY(index, hubLogos.length)}, 850 ${hubY(index, hubLogos.length)}`} />)}
          {hubInputs.map((_, index) => <path key={`pulse-${index}`} className="cl-hub-pulse" style={{ animationDelay: `${index * .7}s` }} d={`M150 ${hubY(index, hubInputs.length)} C 330 ${hubY(index, hubInputs.length)}, 330 210, 455 210`} pathLength={100} />)}
          {hubLogos.map((_, index) => <path key={`pulse-out-${index}`} className="cl-hub-pulse" style={{ animationDelay: `${1.6 + index * .6}s` }} d={`M545 210 C 670 210, 670 ${hubY(index, hubLogos.length)}, 850 ${hubY(index, hubLogos.length)}`} pathLength={100} />)}
        </svg>
        {hubInputs.map((item, index) => <span key={item.label} className="cl-hub-node cl-hub-in" style={{ "--cl-y": hubY(index, hubInputs.length) / 420 } as CSSProperties}><item.icon size={15} strokeWidth={1.7} /><b>{item.label}</b></span>)}
        <span className="cl-hub-caption cl-hub-caption-in">Your workflow</span>
        <span className="cl-hub-caption cl-hub-caption-out">Partner pharmacies</span>
        <span className="cl-hub-core"><img alt="" src={landingAsset("new_logo.svg")} /></span>
        {hubLogos.map((logo, index) => <span key={logo} className="cl-hub-node cl-hub-out" style={{ "--cl-y": hubY(index, hubLogos.length) / 420 } as CSSProperties}><img alt="" src={landingAsset(logo)} /></span>)}
      </div>
      <dl className="cl-stats">{stats.map(stat => <div key={stat.label}><dd>{stat.value}</dd><dt>{stat.label}</dt></div>)}</dl>
    </section>

    <div className="cl-coverage"><LandingCoverage /><p className="cl-coverage-note">Explore our pharmacy directory snapshot. Confirm current product and state availability in the catalog.</p></div>

    <section id="specialty-services" className="cl-section" aria-labelledby="cl-specialty-title">
      <Eyebrow>Who it’s for</Eyebrow>
      <h2 id="cl-specialty-title">A simpler workflow.<br />For the care you deliver.</h2>
      <ul className="cl-specialties">
        {specialties.map(item => <li key={item.title}><a className="cl-card" href={item.href}>
          <span><item.icon size={17} strokeWidth={1.6} aria-hidden="true" /></span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          <span className="cl-specialty-link">Explore<ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" /></span>
        </a></li>)}
      </ul>
    </section>

    <section id="quality" className="cl-section cl-split" aria-labelledby="cl-quality-title">
      <div>
        <Eyebrow>Why clinics choose us</Eyebrow>
        <h2 id="cl-quality-title">A clear role.<br />At every step.</h2>
        <p className="cl-lede">ScriptLinkRx does not compound or dispense medications. Every prescription is dispensed by an independently licensed pharmacy or outsourcing facility on the network.</p>
        <div className="cl-actions"><a className="cl-button" href="?view=request-demo">Request a demo</a><a className="cl-button cl-button-dark" href="#network">Explore our pharmacies</a></div>
        <ul className="cl-checks">{reasons.map(reason => <li key={reason}><Check size={12} strokeWidth={2.4} aria-hidden="true" />{reason}</li>)}</ul>

      </div>
      <div className="cl-split-figure cl-roles">
        <p className="cl-list-head">Who does what<span>on every order</span></p>
        {roles.map(role => <div key={role.who} className="cl-role"><span><role.icon size={16} strokeWidth={1.7} aria-hidden="true" /></span><p><strong>{role.who}</strong><em>{role.does}</em></p></div>)}
      </div>
    </section>

    <section id="faq" className="cl-section cl-faq" aria-labelledby="cl-faq-title">
      <div>
        <h2 id="cl-faq-title">Frequently asked questions.</h2>
        <p className="cl-lede">A little clarity before you get started. Our team is here for the rest.</p>
        <div className="cl-actions"><a className="cl-button" href="?view=request-demo">Request a demo</a><a className="cl-button cl-button-dark" href="?view=register">Get started</a></div>
      </div>
      <div className="cl-faq-list">
        {faqs.map((item, index) => <details key={item.q} name="cl-faq" open={index === 0 || undefined}>
          <summary>{item.q}<ChevronDown size={15} strokeWidth={1.8} aria-hidden="true" /></summary>
          <p>{item.a}</p>
        </details>)}
      </div>
    </section>

    <section id="cta" className="cl-closing" aria-labelledby="cl-cta-title">
      <h2 id="cl-cta-title">Your next chapter.<br />One simpler workflow.</h2>
      <p>Connect your practice to a nationwide pharmacy network. Give your team more room to care.</p>
      <div className="cl-hero-actions">
        <a className="cl-cta cl-cta-big" href="?view=register">Get started</a>
        <a className="cl-cta cl-cta-dark" href="?view=request-demo">Request a demo</a>
      </div>
      <p className="cl-closing-trust"><span><ShieldCheck size={14} aria-hidden="true" />503A &amp; 503B ordering</span><span><Package size={14} aria-hidden="true" />One connected platform</span><span><MapPin size={14} aria-hidden="true" />All 50 states and DC</span></p>
    </section>

    <footer id="footer" className="cl-footer">
      <div className="cl-footer-top">
        <div className="cl-footer-brand">
          <a className="cl-brand" href="#hero" aria-label="ScriptLinkRx home"><Brand /></a>
          <p>A 503A and 503B compounding pharmacy network for clinics, med spas and telehealth practices. One platform for ordering, e-prescribing and tracking.</p>
  
        </div>
        {footerGroups.map(group => <div key={group.label}>
          <h2>{group.label}</h2>
          <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
        </div>)}
      </div>
      <div className="cl-footer-bottom">
        <p>ScriptLinkRx does not compound or dispense medications. Compounded medications are not FDA-approved.</p>
        <p>© 2026 <a href={SITE}>ScriptLinkRx</a>. All rights reserved.</p>
      </div>
      <div className="cl-footer-wordmark"><div className="cl-wordmark" aria-hidden="true">Scriptlinkrx</div></div>
    </footer>
  </>;
}
