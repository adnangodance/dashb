import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Building2, Check, ChevronDown, CircleCheck, ClipboardCheck, CreditCard, FileCheck2, FlaskConical, Heart, LayoutGrid, MapPin, Menu, Package, Search, ShieldCheck, SlidersHorizontal, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import nadVial from "../../assets/landing-nad-injection.png";
import glutathioneVial from "../../assets/landing-glutathione.png";
import officeVial from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import pharmacistPhoto from "../../assets/landing-editorial/pharmacist-quality-hero.png";
import rushLogo from "../../assets/pharmacies/rush.png";
import pharmkoLogo from "../../assets/pharmacies/pharmko.png";
import precisionLogo from "../../assets/pharmacies/precision.png";
import viosLogo from "../../assets/pharmacies/vios.png";
import wellsLogo from "../../assets/pharmacies/wells.png";
import strikerLogo from "../../assets/pharmacies/striker.png";
import "./LandingMercury.css";

// Mercury-inspired editorial typography and restrained product storytelling.
// Claims follow scriptlinkrx.com, reviewed December 7, 2026. The narrative also draws
// on Bask's compounding overview and Beluga's explicit division of responsibilities.
// Example orders are fictional; the coverage explorer reads the bundled directory snapshot.
const SITE = "https://scriptlinkrx.com";
const navigation = [
  { label: "The platform", href: "#platform" }, { label: "How it works", href: "#how-it-works" },
  { label: "Our network", href: "#network" }, { label: "For your practice", href: "#solutions" },
];
const partners = [
  { name: "Rush Pharmacy", image: rushLogo }, { name: "Pharmko", image: pharmkoLogo },
  { name: "Precision Compounding", image: precisionLogo }, { name: "VIOS", image: viosLogo },
  { name: "Wells Pharmacy Network", image: wellsLogo }, { name: "Striker Pharmacy", image: strikerLogo },
];
const stats = [
  { value: "17", label: "partner pharmacies, one login" },
  { value: "5,000+", label: "product SKUs in one catalog" },
  { value: "1,250+", label: "clinics ordering today" },
  { value: "50 + DC", label: "states with licensed partners" },
];
const heroNav = [{ icon: LayoutGrid, label: "Catalog" }, { icon: Package, label: "Orders" }, { icon: UserRound, label: "Patients" }, { icon: FlaskConical, label: "Pharmacies" }, { icon: FileCheck2, label: "Records" }];
// Fictional example orders for the hero illustration. No prices are shown.
const heroOrders = [
  { id: "RX-2048", who: "Alex Morgan", initials: "AM", prep: "NAD+ Injection", type: "503A", state: "TX", status: "Shipped", tone: "blue" },
  { id: "RX-2047", who: "Jordan Lee", initials: "JL", prep: "Glutathione", type: "503A", state: "FL", status: "Compounding", tone: "amber" },
  { id: "OU-0312", who: "Clinic stock", initials: "CS", prep: "Testosterone Cypionate", type: "503B", state: "TX", status: "Pharmacy review", tone: "violet" },
  { id: "RX-2045", who: "Sam Rivera", initials: "SR", prep: "Topical preparation", type: "503A", state: "AZ", status: "Delivered", tone: "green" },
  { id: "RX-2044", who: "Casey Kim", initials: "CK", prep: "Oral capsules", type: "503A", state: "CO", status: "Delivered", tone: "green" },
  { id: "RX-2043", who: "Riley Chen", initials: "RC", prep: "Injectable preparation", type: "503A", state: "NY", status: "Delivered", tone: "green" },
];
const features = [
  { icon: Search, label: "One connected catalog", title: "Find your options.\nKeep your focus.", text: "Explore preparations from multiple pharmacy partners in one catalog. Select your patient to see products from pharmacies licensed in their state.", items: ["State-filtered pharmacy availability", "Pharmacy and price shown before checkout", "A range of strengths and dosage forms"] },
  { icon: FileCheck2, label: "A simpler way to order", title: "The right details.\nThe right destination.", text: "Bring your patient, prescriber, and preparation together in one workflow. Keep patient prescriptions and office-use supply in separate carts and checkouts.", items: ["Patient and prescriber details together", "Separate 503A and 503B ordering", "Clinic-pay or patient-pay checkout"] },
  { icon: Truck, label: "Visibility to the doorstep", title: "Every handoff.\nStill in view.", text: "Your pharmacy partner handles preparation and dispensing. Your team follows fulfillment and shipping in one dashboard, with delivery updates and refill reminders.", items: ["Pharmacy fulfillment status", "Shipping and delivery tracking", "Follow-up and refill reminders"] },
];
const steps = [
  { icon: UserRound, owner: "Your practice", title: "Choose the patient", text: "Select a patient for a personalized prescription, or start an office-use order for your clinic." },
  { icon: ClipboardCheck, owner: "Your prescriber", title: "Review and submit", text: "Choose a preparation, review the pharmacy and price, and complete the appropriate prescription or enrollment steps." },
  { icon: FlaskConical, owner: "Partner pharmacy", title: "Prepared by the pharmacy", text: "The independently licensed pharmacy reviews the order, prepares the medication, and handles dispensing." },
  { icon: Package, owner: "Your workspace", title: "Follow it through", text: "Track the shipment to your practice or patient and keep delivery updates and refill reminders in view." },
];
const practiceTypes = [
  { label: "Clinics & med spas", title: "Your patients. Your practice.\nYour way of working.", text: "Bring personalized prescriptions and eligible office-use supply into one workspace, so your team can spend less time coordinating pharmacies.", points: ["Patient-specific and office-use ordering", "Clinic-pay or patient-pay options", "Delivery to your clinic or patient"], image: "general_health.png", alt: "Healthcare professional consulting with a patient" },
  { label: "Telehealth", title: "Care reaches further.\nYour network should, too.", text: "Work with pharmacy partners licensed in your patients’ states. Keep orders and delivery updates together as you care for people in more places.", points: ["Catalog filtered by the patient’s state", "Direct-to-patient shipping", "Centralized fulfillment tracking"], image: "weight_management.png", alt: "Patient-focused health and wellness consultation" },
  { label: "Hormone & wellness", title: "More options for\nindividualized care.", text: "Explore preparations across hormone therapy, sexual health, hair and skin, and general wellness. Your prescriber determines each patient’s clinical needs.", points: ["Injectable, topical, and oral forms", "Preparation details before ordering", "Refill reminders in your workflow"], image: "hormone_therapy.png", alt: "Practitioner supporting individualized hormone and wellness care" },
];
const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is an ordering platform for healthcare practices. It connects clinics, med spas, and telehealth practices with independent 503A compounding pharmacies and 503B outsourcing facilities through a shared catalog, ordering workflow, checkout, and tracking." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx connects your practice with pharmacy partners. Licensed prescribers make prescribing decisions; independent pharmacies and outsourcing facilities review, prepare, and dispense medications and are responsible for their own compliance." },
  { q: "What is the difference between 503A and 503B?", a: "503A ordering is for a named patient’s prescription, filled by a state-licensed compounding pharmacy. 503B ordering is for eligible office-use supply from an FDA-registered outsourcing facility, after your clinic enrolls with that facility. The platform keeps these carts and checkouts separate." },
  { q: "Can the clinic pay, or can the patient pay?", a: "Patient-specific ordering supports clinic-pay and patient-pay checkout. You can review the dispensing pharmacy and its price before placing an order." },
  { q: "Does every pharmacy ship to every state?", a: "No. Coverage varies by pharmacy. The network spans all 50 states and DC, and the catalog uses the selected patient’s state to show products from pharmacies licensed to ship there. The explorer on this page is a directory snapshot; confirm current availability in the platform." },
  { q: "Are compounded medications FDA-approved?", a: "No. Compounded medications are not FDA-approved. The FDA does not review them for safety, effectiveness, or quality before dispensing. The treating provider determines clinical need, and the pharmacy reviews prescriptions before fulfillment." },
  { q: "How does our practice get started?", a: "Book a demo for a walkthrough, or create an account and complete onboarding with your business and prescriber details. Ordering opens after the account is activated. Office-use ordering also requires enrollment with the relevant outsourcing facility." },
];

function Brand() {
  return <a className="mc-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="31" height="31" alt="" /><span>ScriptLink<span>Rx</span></span></a>;
}
function Actions() {
  return <div className="mc-actions"><a className="mc-button" href="?view=request-demo">Book a demo</a><a className="mc-button mc-button-secondary" href="?view=register">Get started</a></div>;
}
function HeroProduct() {
  return <figure className="mc-hero-figure"><div className="mc-hero-stage"><div className="mc-app" aria-hidden="true">
    <div className="mc-app-bar"><span className="mc-app-dots"><i /><i /><i /></span><span className="mc-brand"><img src={landingAsset("new_logo.svg")} width="18" height="18" alt="" /><span>ScriptLink<span>Rx</span></span></span><span className="mc-app-tag">Example workspace</span></div>
    <div className="mc-app-body">
      <div className="mc-app-nav">{heroNav.map(item => <span key={item.label} data-on={item.label === "Orders" || undefined}><item.icon size={16} />{item.label}</span>)}</div>
      <div className="mc-app-main">
        <div className="mc-app-head"><strong>Orders</strong><div className="mc-app-seg"><span data-on="true">All</span><span>Patient Rx · 503A</span><span>Office use · 503B</span></div><span className="mc-app-search"><Search size={14} />Search orders</span></div>
        <div className="mc-app-table">
          <div className="mc-app-row mc-app-row-head"><span>Order</span><span>Patient</span><span>Preparation</span><span>Ship to</span><span>Status</span></div>
          {heroOrders.map((order, index) => <div className="mc-app-row" key={order.id} data-active={index === 0 || undefined}><span className="mc-app-id">{order.id}</span><span className="mc-app-who"><i>{order.initials}</i>{order.who}</span><span className="mc-app-prep">{order.prep}<em>{order.type}</em></span><span className="mc-app-state">{order.state}</span><span className="mc-status" data-tone={order.tone}>{order.status}</span></div>)}
        </div>
      </div>
      <div className="mc-app-detail">
        <div className="mc-app-detail-top"><span>RX-2048</span><span className="mc-status" data-tone="blue">Shipped</span></div>
        <div className="mc-app-vial"><img src={nadVial} width="92" height="140" alt="" decoding="async" /></div>
        <strong>NAD+ Injection</strong><small>Alex Morgan · Example patient · TX</small>
        <ol className="mc-track-list">{["Prescriber signed", "Pharmacy review", "Compounded", "Shipped", "Delivered"].map((label, i) => <li key={label} data-complete={i < 4}><span>{i < 4 ? <Check size={11} /> : <Package size={11} />}</span><div><strong>{label}</strong></div></li>)}</ol>
      </div>
    </div>
  </div></div><figcaption>Illustrative interface. Patients, orders and product imagery are fictional examples.</figcaption></figure>;
}

function CatalogPreview() {
  return <div className="mc-catalog-preview">
    <div className="mc-preview-title"><h4>Find a preparation</h4><span className="mc-chip">503A catalog</span></div>
    <div className="mc-demo-search"><Search size={17} /><span>Search medications, strengths, forms</span><SlidersHorizontal size={16} /></div>
    <div className="mc-preview-filter"><MapPin size={15} /><span>Patient state</span><b>Texas</b><ChevronDown size={14} /></div>
    {[{ name: "NAD+ Injection", image: nadVial, note: "Injectable preparation" }, { name: "Glutathione", image: glutathioneVial, note: "Patient-specific preparation" }].map(product => <div className="mc-product-row" key={product.name}><div className="mc-product-thumb"><img src={product.image} width="38" height="55" alt="" /></div><div><strong>{product.name}</strong><span>{product.note}</span></div><span className="mc-product-label">View options</span></div>)}
    <div className="mc-preview-foot"><ShieldCheck size={15} />Pharmacies filtered by the patient’s state</div>
  </div>;
}
function OrderPreview() {
  return <div className="mc-order-preview"><div className="mc-preview-title"><h4>Review your order</h4><span className="mc-chip">Patient Rx</span></div>
    <div className="mc-demo-patient"><span className="mc-avatar">AM</span><div><strong>Alex Morgan</strong><span>Example patient · Texas</span></div><CircleCheck size={19} /></div>
    <dl className="mc-order-details"><div><dt>Prescriber</dt><dd>Dr. Taylor · Example</dd></div><div><dt>Preparation</dt><dd>Patient-specific Rx</dd></div><div><dt>Pharmacy</dt><dd>Licensed in Texas</dd></div><div><dt>Deliver to</dt><dd>Patient’s address</dd></div></dl>
    <div className="mc-demo-payment"><CreditCard size={18} /><div><strong>Payment, your way</strong><span>Clinic-pay or patient-pay checkout</span></div></div>
    <div className="mc-preview-foot"><FileCheck2 size={15} />Prescriber review before pharmacy fulfillment</div>
  </div>;
}
function TrackingPreview() {
  return <div className="mc-tracking-preview"><div className="mc-preview-title"><h4>Order RX–2048</h4><span className="mc-chip mc-chip-green">In transit</span></div>
    <div className="mc-shipment"><span><Truck size={28} /></span><h4>On the way to your patient.</h4><p>Shipping updates, right in your workspace.</p></div>
    <ol className="mc-track-list">{[{ label: "Order submitted", note: "Patient and prescriber details received" }, { label: "Prepared by the pharmacy", note: "Reviewed, compounded, and dispensed" }, { label: "Shipped", note: "Tracking available in your dashboard" }, { label: "Delivered", note: "Confirmation follows delivery" }].map((step, i) => <li key={step.label} data-complete={i < 3}><span>{i < 3 ? <Check size={12} /> : <Package size={12} />}</span><div><strong>{step.label}</strong><small>{step.note}</small></div></li>)}</ol>
  </div>;
}
function PlatformTour() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const feature = features[active];
  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % features.length;
    else if (event.key === "ArrowLeft") next = (index + features.length - 1) % features.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = features.length - 1;
    else return;
    event.preventDefault(); setActive(next);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }
  return <section id="platform" className="mc-section mc-platform" aria-labelledby="mc-platform-title"><div className="mc-section-heading"><p className="mc-eyebrow">One platform. A better everyday.</p><h2 id="mc-platform-title">All the moving parts.<br /><em>Finally, moving together.</em></h2><p>From finding a preparation to following a delivery,<br className="mc-desktop-break" /> give your team one place to get it done.</p></div>
    <div ref={tabsRef} className="mc-feature-tabs" role="tablist" aria-label="Explore the platform">{features.map((item, index) => <button key={item.label} id={`mc-tab-${index}`} type="button" role="tab" aria-selected={active === index} aria-controls="mc-platform-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => moveTab(event, index)}><item.icon size={18} />{item.label}</button>)}</div>
    <div className="mc-feature-panel" id="mc-platform-panel" role="tabpanel" aria-labelledby={`mc-tab-${active}`} tabIndex={0}>
      <div className="mc-feature-copy"><h3>{feature.title}</h3><p>{feature.text}</p><ul>{feature.items.map(item => <li key={item}><Check size={16} />{item}</li>)}</ul><a className="mc-text-link" href="?view=sales-catalog">Explore the platform</a></div>
      <div className={`mc-workspace-stage mc-workspace-stage-${active}`}><div className="mc-workspace"><div className="mc-window-bar"><Brand /><span>Workspace preview</span></div><div className="mc-workspace-body"><aside aria-hidden="true"><LayoutGrid size={17} /><Search size={17} /><FileCheck2 size={17} /><Package size={17} /><div /><UserRound size={17} /></aside><div className="mc-workspace-content" key={active}>{active === 0 ? <CatalogPreview /> : active === 1 ? <OrderPreview /> : <TrackingPreview />}</div></div></div><p className="mc-figure-note">Illustrative interface. Patient and order details are fictional.</p></div>
    </div>
  </section>;
}

function CoverageExplorer() {
  const [selectedId, setSelectedId] = useState("TX");
  const states = coverage.states.filter(state => state.id).slice().sort((a, b) => a.name.localeCompare(b.name));
  const selected = states.find(state => state.id === selectedId)!;
  return <section id="network" className="mc-section mc-network" aria-labelledby="mc-network-title"><div className="mc-network-heading"><p className="mc-eyebrow">Independent pharmacies. Shared possibilities.</p><h2 id="mc-network-title">A wider network.<br /><em>A closer connection.</em></h2><p>Our pharmacy network spans all 50 states and DC. Find partners in your state, with one account to bring your ordering together.</p><a className="mc-text-link" href={`${SITE}/pharmacies`}>Meet our pharmacy partners</a></div>
    <div className="mc-coverage"><div className="mc-coverage-map"><svg viewBox="-30 55 820 510" width="100%" role="group" aria-label="Explore pharmacy coverage by state">{coverage.states.map(state => <path key={state.name} d={state.path} className="mc-state" data-selected={selectedId === state.id} data-available={state.partners.length > 0} role={state.id ? "button" : undefined} tabIndex={state.id ? 0 : undefined} aria-label={state.id ? `${state.name}, ${state.partners.length} pharmacy partners in snapshot` : undefined} aria-pressed={state.id ? selectedId === state.id : undefined} onClick={() => { if (state.id) setSelectedId(state.id); }} onKeyDown={event => { if (state.id && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); setSelectedId(state.id); } }} />)}{coverage.markers.map(marker => <text key={marker.id} transform={marker.transform} textAnchor="middle" className="mc-map-label" data-selected={selectedId === marker.id} aria-hidden="true">{marker.id}</text>)}</svg><span className="mc-map-caption"><span />Pharmacy network coverage</span></div>
      <div className="mc-coverage-detail"><label htmlFor="mc-state-select">Find your state</label><div className="mc-select-wrap"><MapPin size={17} /><select id="mc-state-select" value={selectedId} aria-controls="mc-state-result" onChange={event => setSelectedId(event.target.value)}>{states.map(state => <option key={state.id} value={state.id}>{state.name}</option>)}</select><ChevronDown size={16} /></div>
        <div id="mc-state-result" aria-live="polite"><h3>{selected.name}</h3><p><strong>{selected.partners.length}</strong> pharmacy {selected.partners.length === 1 ? "partner" : "partners"} in the directory snapshot</p><ul>{selected.partners.map(name => <li key={name}><span><FlaskConical size={15} /></span>{name}<Check size={14} /></li>)}</ul>{selected.partners.length === 0 && <p>Check the current directory for availability.</p>}</div>
        <p className="mc-snapshot-note">Directory preview from saved licensing data. Individual pharmacy coverage and product availability can change.</p><a href={`${SITE}/pharmacies`} className="mc-text-link">Check current availability</a>
      </div>
    </div>
  </section>;
}

export function MercuryLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [practiceIndex, setPracticeIndex] = useState(0);
  const menuRef = useRef<HTMLButtonElement>(null);
  const practice = practiceTypes[practiceIndex];
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuRef.current?.focus(); } };
    const media = window.matchMedia("(min-width: 1101px)");
    const resize = () => { if (media.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); media.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); media.removeEventListener("change", resize); };
  }, [menuOpen]);
  return <>
    <a className="mc-skip" href="#platform">Skip to content</a>
    <header className="mc-header"><div className="mc-header-inner"><Brand /><nav className="mc-nav" aria-label="Main navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav><div className="mc-header-actions"><VersionMenu value={version} onChange={onVersionChange} /><a className="mc-login" href="?view=login">Log in</a><a className="mc-button mc-header-cta" href="?view=register">Get started</a><button ref={menuRef} className="mc-menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mc-mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button></div></div>{menuOpen && <nav id="mc-mobile-nav" className="mc-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}<a href="#faq">Questions & answers</a><a href="?view=login">Log in</a><Actions /></nav>}</header>

    <section id="hero" className="mc-hero" aria-labelledby="mc-hero-title"><div className="mc-hero-copy"><p className="mc-eyebrow">Your compounding pharmacy network</p><h1 id="mc-hero-title">Great care.<br /><em>Better connected.</em></h1><p className="mc-hero-lede">One account for patient prescriptions, office-use supply, and the independent pharmacies that prepare them.</p><Actions /><div className="mc-hero-trust"><ShieldCheck size={16} /><span>503A & 503B <i /> All 50 states and DC <i /> LegitScript certified</span></div></div><HeroProduct /></section>

    <section className="mc-proof" aria-label="The ScriptLinkRx network at a glance"><dl className="mc-stats">{stats.map(stat => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}</dl><div className="mc-partners"><p>Independent partner pharmacies include</p><ul className="mc-partner-logos">{partners.map(partner => <li key={partner.name}><img src={partner.image} alt="" width="34" height="34" loading="lazy" decoding="async" /><span>{partner.name}</span></li>)}</ul></div></section>

    <PlatformTour />

    <section id="ordering-options" className="mc-section mc-ordering" aria-labelledby="mc-ordering-title"><div className="mc-split-heading"><div><p className="mc-eyebrow">Two ways to order. One place to do it.</p><h2 id="mc-ordering-title">For your patients.<br /><em>And your practice.</em></h2></div><p>Different needs deserve the right workflow. Patient prescriptions and office-use orders stay distinct, within one connected account.</p></div><div className="mc-ordering-grid">
      <article className="mc-path mc-path-patient"><div className="mc-path-top"><span className="mc-path-label">503A</span><UserRound size={24} /></div><div className="mc-path-body"><div><p className="mc-small-label">Patient-specific prescriptions</p><h3>Personal to<br />every patient.</h3><p>Custom preparations for one named patient, filled by a licensed compounding pharmacy.</p></div><img src={glutathioneVial} width="160" height="260" alt="Illustrative glutathione preparation" loading="lazy" /></div><dl><div><dt>Made for</dt><dd>Individual patients</dd></div><div><dt>Requires</dt><dd>A prescriber’s prescription</dd></div><div><dt>Delivery</dt><dd>Your patient or your clinic</dd></div></dl><a className="mc-text-link" href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>Explore patient-specific ordering</a></article>
      <article className="mc-path mc-path-office"><div className="mc-path-top"><span className="mc-path-label">503B</span><Building2 size={24} /></div><div className="mc-path-body"><div><p className="mc-small-label">Office-use supply</p><h3>Ready for<br />your practice.</h3><p>Eligible office-use medications from FDA-registered outsourcing facilities.</p></div><img src={officeVial} width="160" height="260" alt="Illustrative office-use preparation" loading="lazy" /></div><dl><div><dt>Made for</dt><dd>In-office administration</dd></div><div><dt>Requires</dt><dd>Enrollment with the facility</dd></div><div><dt>Delivery</dt><dd>Your practice</dd></div></dl><a className="mc-text-link" href={`${SITE}/solutions/503b-office-use-ordering`}>Explore office-use ordering</a></article>
    </div><p className="mc-ordering-note">Separate carts. Separate checkouts. One account. Product availability depends on pharmacy, state, and prescribing requirements. Compounded medications are not FDA-approved.</p></section>

    <section id="how-it-works" className="mc-section mc-journey" aria-labelledby="mc-journey-title"><div className="mc-section-heading"><p className="mc-eyebrow">A clear path from order to delivery</p><h2 id="mc-journey-title">Less back and forth.<br /><em>More moving forward.</em></h2></div><div className="mc-journey-grid">{steps.map((step, index) => <article key={step.title}><span className="mc-step-num" aria-hidden="true">0{index + 1}</span><span className="mc-step-owner"><step.icon size={15} strokeWidth={1.6} />{step.owner}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div><a className="mc-button mc-button-secondary" href="?view=request-demo">See the whole workflow</a></section>

    <CoverageExplorer />

    <section id="solutions" className="mc-section mc-practices" aria-labelledby="mc-practices-title"><div className="mc-section-heading"><p className="mc-eyebrow">Built around the way you care</p><h2 id="mc-practices-title">A place in your practice.<br /><em>Room for what’s next.</em></h2></div><div className="mc-practice-switch" role="group" aria-label="Choose your practice type">{practiceTypes.map((item, index) => <button key={item.label} type="button" aria-pressed={practiceIndex === index} aria-controls="mc-practice-content" onClick={() => setPracticeIndex(index)}>{item.label}</button>)}</div><div id="mc-practice-content" className="mc-practice-content" aria-live="polite"><div className="mc-practice-image"><img key={practice.image} src={landingAsset(practice.image)} alt={practice.alt} width="620" height="510" loading="lazy" /><span><Heart size={16} />More room for the human side of care.</span></div><div className="mc-practice-copy"><p className="mc-small-label">{practice.label}</p><h3>{practice.title}</h3><p>{practice.text}</p><ul>{practice.points.map(point => <li key={point}><Check size={16} />{point}</li>)}</ul><a href="?view=request-demo" className="mc-text-link">Let’s talk about your practice</a></div></div></section>

    <section id="quality" className="mc-responsibility" aria-labelledby="mc-quality-title"><div className="mc-quality-image"><img src={pharmacistPhoto} width="768" height="512" loading="lazy" alt="Illustration of a pharmacy professional inspecting a preparation" /><span>Independent expertise. Connected through ScriptLinkRx.</span></div><div className="mc-quality-copy"><p className="mc-eyebrow">Know who’s behind your order</p><h2 id="mc-quality-title">Connected by technology.<br /><em>Grounded in expertise.</em></h2><p>We bring the workflow together. Your provider and pharmacy bring the clinical expertise.</p><div className="mc-role"><UserRound size={21} /><div><h3>Your prescriber decides.</h3><p>Clinical needs, treatment decisions, and prescriptions stay with the licensed provider.</p></div></div><div className="mc-role"><FlaskConical size={21} /><div><h3>Your pharmacy prepares.</h3><p>Independent licensed partners review, compound, and dispense medications.</p></div></div><div className="mc-role"><LayoutGrid size={21} /><div><h3>ScriptLinkRx connects.</h3><p>One workspace for the catalog, ordering, checkout, and fulfillment tracking.</p></div></div><a className="mc-text-link" href={`${SITE}/#quality`}>Learn about our pharmacy network</a></div></section>

    <section id="faq" className="mc-section mc-faq" aria-labelledby="mc-faq-title"><div><p className="mc-eyebrow">A little more clarity</p><h2 id="mc-faq-title">Good questions.<br /><em>Clear answers.</em></h2><p>New to the network?<br />We’ll walk you through it.</p><a className="mc-text-link" href="?view=request-demo">Talk with our team</a></div><div className="mc-faq-list">{faqs.map(faq => <details key={faq.q}><summary>{faq.q}<span><ChevronDown size={18} /></span></summary><p>{faq.a}</p></details>)}</div></section>

    <section id="cta" className="mc-cta" aria-labelledby="mc-cta-title"><div className="mc-cta-symbol" aria-hidden="true"><img src={landingAsset("new_logo.svg")} width="42" height="42" alt="" /></div><p className="mc-eyebrow">Your next chapter in connected care</p><h2 id="mc-cta-title">A little less admin.<br /><em>A lot more care.</em></h2><p>See what one connected pharmacy workspace<br className="mc-desktop-break" /> could mean for your practice.</p><Actions /><span>For licensed healthcare practices. Built around your workflow.</span></section>

    <footer className="mc-footer"><div className="mc-footer-main"><div className="mc-footer-intro"><Brand /><p>Your compounding pharmacy network.<br />One platform. More possibilities.</p></div>{[
      { title: "Platform", links: [{ label: "The platform", href: "#platform" }, { label: "How it works", href: "#how-it-works" }, { label: "Pharmacy network", href: "#network" }, { label: "View catalog", href: "?view=sales-catalog" }] },
      { title: "For your practice", links: [{ label: "Patient prescriptions", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "Office-use supply", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "Clinics & med spas", href: "#solutions" }, { label: "Telehealth practices", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
      { title: "Let’s connect", links: [{ label: "Book a demo", href: "?view=request-demo" }, { label: "Get started", href: "?view=register" }, { label: "Log in", href: "?view=login" }, { label: "Questions & answers", href: "#faq" }] },
    ].map(group => <div className="mc-footer-group" key={group.title}><h3>{group.title}</h3><ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul></div>)}</div><div className="mc-footer-disclaimer"><p>ScriptLinkRx is a technology platform, not a pharmacy or healthcare provider. Independent licensed pharmacies and outsourcing facilities prepare and dispense medications. Compounded medications are not FDA-approved. Product availability varies by state, pharmacy, and prescribing requirements.</p></div><div className="mc-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy policy</a><a href={`${SITE}/terms-and-services`}>Terms of service</a><a href="#hero">Back to top</a></div></div></footer>
  </>;
}
