import { useEffect, useId, useRef, useState } from "react";
import { Bell, Building2, Check, ChevronDown, CreditCard, FileCheck2, FlaskConical, HeartPulse, LockKeyhole, MapPin, Menu, Package, Pill, Search, ShieldCheck, Signal, Sparkles, Truck, UserRound, UsersRound, Wifi, X } from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import directory from "./raycast-network.json";
import nadVial from "../../assets/landing-reference/Product-image-1.png";
import glutathioneVial from "../../assets/landing-reference/Product-image-6.png";
import officeVial from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import rushLogo from "../../assets/pharmacies/rush.png";
import pharmkoLogo from "../../assets/pharmacies/pharmko.png";
import strikerLogo from "../../assets/pharmacies/striker.png";
import viosLogo from "../../assets/pharmacies/vios.png";
import wellsLogo from "../../assets/pharmacies/wells.png";
import precisionLogo from "../../assets/pharmacies/precision.png";
import "./LandingAccessGrid.css";

// Version 4 is a close compositional adaptation of AccessGrid, using ScriptLinkRx's own
// content and artwork. Records and product scenes are illustrative; no orders are submitted.
type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };
const SITE = "https://scriptlinkrx.com";
const logos = [
  { name: "Rush Pharmacy", src: rushLogo }, { name: "Pharmko Pharmacy", src: pharmkoLogo },
  { name: "Striker Pharmacy", src: strikerLogo }, { name: "VIOS Pharmacy", src: viosLogo },
  { name: "Wells Pharmacy", src: wellsLogo }, { name: "Precision Compounding Pharmacy", src: precisionLogo },
];
const pharmacyNames = [...new Set(Object.values(directory.states).flat())].sort();
const stateNames = { FL: "Florida", TX: "Texas", CA: "California", NY: "New York" };
type ExampleState = keyof typeof stateNames;
const nav = [{ label: "Platform", href: "#platform" }, { label: "Pharmacies", href: "#pharmacies" }];
const exampleProducts = [
  { name: "NAD+", form: "Patient-specific injection", image: nadVial },
  { name: "Glutathione", form: "Patient-specific injection", image: glutathioneVial },
];
const practiceModes = [
  { name: "Clinics", icon: Building2, label: "Patient prescriptions", patient: "Jordan Lee", description: "A patient-specific prescription, from your practice to the pharmacy.", features: [
    { title: "A catalog for your patient.", body: "Select a patient to see options from pharmacies licensed to ship to their state." },
    { title: "Pricing in plain sight.", body: "Review the selected pharmacy’s price before you place an order." },
    { title: "A clear prescribing step.", body: "A licensed prescriber reviews and signs the prescription before pharmacy fulfillment." },
    { title: "Follow every order.", body: "Keep pharmacy preparation, shipment, and delivery updates in the same workspace." },
  ] },
  { name: "Med spas", icon: Sparkles, label: "Patient care & office use", patient: "Example practice", description: "Patient prescriptions and office supply, with separate workflows.", features: [
    { title: "Two paths. One account.", body: "Access 503A patient prescriptions and 503B office-use ordering in the same account." },
    { title: "Keep the records clear.", body: "Separate carts, checkouts, and records distinguish patient orders from office-use supply." },
    { title: "Your practice, prepared.", body: "Enroll with a 503B facility before ordering eligible supply for in-office administration." },
    { title: "Payment that fits.", body: "Patient prescriptions support clinic-pay or patient-pay checkout." },
  ] },
  { name: "Telehealth", icon: UsersRound, label: "Care across state lines", patient: "Alex Morgan", description: "A connected pharmacy network, wherever your patients call home.", features: [
    { title: "Start with the state.", body: "The patient’s destination determines the pharmacy options shown in the catalog." },
    { title: "A wider network.", body: "Partner pharmacy licenses collectively cover all 50 states and Washington, DC." },
    { title: "One place to follow it.", body: "Follow pharmacy preparation and shipping without switching between partner portals." },
    { title: "From delivery to follow-up.", body: "Delivery confirmations and refill reminders help keep the next step in view." },
  ] },
] as const;
const steps = [
  { title: "Set up your practice", body: "Create an account and add your practice and prescriber details. Ordering opens after account activation." },
  { title: "Start with your patient", body: "Select the patient and their state. The catalog shows options from eligible pharmacy partners." },
  { title: "Choose a formulation", body: "Find the preparation and pharmacy option that fit the prescription. Review the pharmacy’s price before ordering." },
  { title: "Review and send the order", body: "Confirm the details, complete payment, and have the licensed prescriber sign. Your pharmacy partner reviews the prescription." },
  { title: "Track it to the front door", body: "Follow pharmacy preparation, shipping, delivery confirmations, and refill reminders in your workspace." },
];
const faqs = [
  { tag: "Platform", question: "What is ScriptLinkRx?", answer: "It’s the workspace that connects your practice to independent compounding pharmacy partners. Source formulations, build orders, manage prescribing and payment, and follow fulfillment from one account." },
  { tag: "Ordering", question: "What’s the difference between 503A and 503B?", answer: "503A is for an identified patient’s prescription, prepared by a licensed compounding pharmacy. 503B is for office-use medications from an FDA-registered outsourcing facility, following facility enrollment. The two paths have separate carts and checkout." },
  { tag: "Coverage", question: "Can pharmacies ship to my patient’s state?", answer: "The network’s pharmacy licenses collectively cover all 50 states and DC. Available pharmacy and product options depend on the patient’s destination; the catalog filters by that state." },
  { tag: "Responsibilities", question: "Who prepares and dispenses the medication?", answer: "Independent pharmacy partners prepare and dispense medications, and each is responsible for its own compliance. ScriptLinkRx provides the ordering platform. Prescribing decisions rest with the treating provider. Compounded medications are not FDA-approved." },
  { tag: "Getting started", question: "How do I see the platform?", answer: "Request a demo for a walkthrough, or create an account and complete your practice and prescriber information. Ordering opens after your account is activated." },
];

function Brand({ light = false }: { light?: boolean }) {
  return <span className={`ax-brand${light ? " ax-brand-light" : ""}`}><img src={landingAsset("new_logo.svg")} width="25" height="21" alt="" /><span>ScriptLinkRx</span></span>;
}

function StateSelect({ value, onChange, label }: { value: ExampleState; onChange: (value: ExampleState) => void; label: string }) {
  return <label className="ax-native-select"><MapPin size={15} aria-hidden="true" /><select aria-label={label} value={value} onChange={event => onChange(event.target.value as ExampleState)}>{Object.entries(stateNames).map(([id, name]) => <option value={id} key={id}>{name}</option>)}</select><ChevronDown size={14} aria-hidden="true" /></label>;
}

function PrescriptionPass({ office = false, dark = false, name = "Jordan Lee" }: { office?: boolean; dark?: boolean; name?: string }) {
  return <div className={`ax-pass${office ? " ax-pass-office" : ""}${dark ? " ax-pass-dark" : ""}`}>
    <div className="ax-pass-top"><Brand light /><span>{office ? "503B" : "503A"}</span></div>
    <div className="ax-pass-title"><small>{office ? "OFFICE-USE ORDER" : "PATIENT PRESCRIPTION"}</small><strong>{office ? "Ready for your\nnext patient." : "Care, made\npersonal."}</strong></div>
    <div className="ax-pass-bottom"><span><small>{office ? "PRACTICE" : "PATIENT"}</small>{name}</span><span><small>DESTINATION</small>{office ? "Your practice" : "Florida"}</span></div>
    <div className="ax-pass-art" aria-hidden="true"><i /><i /><i /></div>
  </div>;
}

function HeroIllustration() {
  return <div className="ax-hero-art" role="img" aria-label="Illustration of a patient order and pharmacy delivery on a phone">
    <div className="ax-hero-art-grid" aria-hidden="true" />
    <svg className="ax-hand" viewBox="0 0 620 620" fill="none" aria-hidden="true">
      <path d="M344 618c-8-57-11-91 9-132 17-34 27-65 25-97l-9-149c-1-17 7-27 19-27s22 9 24 25l10 86 8-133c1-17 9-25 21-24 13 1 19 10 18 29l-5 123 17-91c3-16 11-23 22-21 12 2 18 12 15 29l-20 110 24-63c6-15 15-19 24-15 10 5 13 15 8 29l-26 80c-9 34-5 64-19 92l-39 75-8 74" fill="#fafafb" />
      <path d="M344 618c-8-57-11-91 9-132 17-34 27-65 25-97l-9-149c-1-17 7-27 19-27s22 9 24 25l10 86 8-133c1-17 9-25 21-24 13 1 19 10 18 29l-5 123 17-91c3-16 11-23 22-21 12 2 18 12 15 29l-20 110 24-63c6-15 15-19 24-15 10 5 13 15 8 29l-26 80c-9 34-5 64-19 92l-39 75-8 74M420 325l-5 56m49-62-8 69m40-43-15 47" />
    </svg>
    <div className="ax-hero-phone" aria-hidden="true">
      <div className="ax-phone-camera" /><div className="ax-phone-status"><strong>9:41</strong><span><Signal size={12} /><Wifi size={12} /><i /></span></div>
      <div className="ax-phone-wallet-heading"><span>Your orders</span><span>+</span></div>
      <div className="ax-phone-wallet-under"><span>Office-use supply</span><Building2 size={18} /></div>
      <PrescriptionPass />
      <div className="ax-phone-order-status"><span><Truck size={18} /></span><div><strong>Your order is on its way</strong><small>Follow delivery in your workspace</small></div></div>
      <span className="ax-phone-home" />
    </div>
    <div className="ax-hero-floating-card" aria-hidden="true"><span className="ax-float-package"><Package size={24} strokeWidth={1.5} /></span><div><small>ONE CONNECTED JOURNEY</small><strong>From pharmacy to front door.</strong><span>Order · Prepare · Deliver</span></div><span className="ax-float-check"><Check size={16} /></span></div>
    <span className="ax-hero-caption">Illustrative order preview</span>
  </div>;
}

function PharmacyList() {
  const [search, setSearch] = useState("");
  const matches = pharmacyNames.filter(name => name.toLowerCase().includes(search.trim().toLowerCase()));
  return <div className="ax-pharmacy-list"><label className="ax-search"><Search size={15} aria-hidden="true" /><input type="search" placeholder="Search pharmacies…" aria-label="Search partner pharmacies" value={search} onChange={event => setSearch(event.target.value)} /></label><ul aria-label="Partner pharmacy directory">{matches.map(name => <li key={name}><span>{name}</span><span className="ax-directory-mark"><Check size={12} aria-hidden="true" /></span></li>)}{!matches.length && <li className="ax-search-empty">No matching pharmacies. Try another name.</li>}</ul><small aria-live="polite">{matches.length} partners · directory dated Dec 2, 2026</small></div>;
}

function Showcase() {
  const [mode, setMode] = useState(0);
  const [feature, setFeature] = useState(0);
  const id = useId();
  const current = practiceModes[mode];
  return <section id="solutions" className="ax-showcase" aria-labelledby="ax-solutions-title">
    <div className="ax-showcase-head"><h2 id="ax-solutions-title">Your pharmacy network.<br />Wherever care happens.</h2><div className="ax-showcase-tabs" role="group" aria-label="Explore your practice type">{practiceModes.map((item, index) => <button type="button" key={item.name} aria-pressed={index === mode} aria-controls={`${id}-scene`} onClick={() => { setMode(index); setFeature(0); }}>{item.name}</button>)}</div></div>
    <div className="ax-showcase-scene" id={`${id}-scene`} data-mode={mode}>
      <div className="ax-showcase-grid" aria-hidden="true" />
      <div className="ax-orbit-card ax-orbit-patient"><div className="ax-orbit-card-header"><UserRound size={15} aria-hidden="true" /><span>{mode === 1 ? "Your practice" : "Patient details"}</span><Check size={13} aria-hidden="true" /></div><div className="ax-orbit-patient-name"><span>{mode === 1 ? <Building2 size={19} /> : current.patient.split(" ").map(word => word[0]).join("")}</span><div><strong>{current.patient}</strong><small>{mode === 2 ? "New York · example patient" : "Florida · illustrative details"}</small></div></div><div className="ax-orbit-field"><span>{mode === 1 ? "ORDER TYPE" : "ORDER STATUS"}</span><strong>{mode === 1 ? "503A + 503B" : "Ready for pharmacy review"}</strong></div></div>
      <div className="ax-dark-phone" aria-hidden="true"><div className="ax-dark-phone-status"><span>9:41</span><span><Signal size={12} /><Wifi size={12} /></span></div><div className="ax-dark-phone-title">{current.label}<span>•••</span></div><PrescriptionPass office={mode === 1} dark name={current.patient} /><div className="ax-dark-phone-barcode"><i /><small>ILLUSTRATIVE ORDER</small></div><div className="ax-dark-phone-bottom"><LockKeyhole size={13} /><span>One account. Every update.</span></div><div className="ax-phone-home" /></div>
      <div className="ax-orbit-card ax-orbit-delivery"><div className="ax-orbit-card-header"><Truck size={16} aria-hidden="true" /><span>Order journey</span><span className="ax-order-id">#SL-1048</span></div><div className="ax-orbit-timeline">{["Order submitted", "Pharmacy preparation", "Shipped to destination"].map((title, index) => <div key={title} className={feature >= index ? "is-complete" : ""}><span>{feature >= index ? <Check size={12} /> : <i />}</span><strong>{title}</strong></div>)}</div><div className="ax-orbit-delivery-caption">{current.description}</div></div>
      <div className="ax-orbit-small ax-orbit-notification" aria-hidden="true"><Bell size={20} /><div><strong>{["Your options, in one place", "Details ready for review", "Pharmacy update received", "Delivery confirmed"][feature]}</strong><small>{mode === 1 ? "Patient and office-use records stay separate" : "Keep the next step in view"}</small></div></div>
      <div className="ax-showcase-vial" aria-hidden="true"><img src={mode === 1 ? officeVial : mode === 2 ? glutathioneVial : nadVial} alt="" loading="lazy" decoding="async" /></div>
      <span className="ax-showcase-example">Illustrative records. Preview only.</span>
    </div>
    <div className="ax-showcase-features" aria-live="polite">{current.features.map((item, index) => <button key={item.title} type="button" className={index === feature ? "is-active" : ""} aria-pressed={index === feature} onClick={() => setFeature(index)}><span><strong>{item.title}</strong><i aria-hidden="true">{index === feature ? <Check size={11} /> : null}</i></span><p>{item.body}</p></button>)}</div>
  </section>;
}

function WorkflowDemo({ step, onNext }: { step: number; onNext: () => void }) {
  const [state, setState] = useState<ExampleState>("FL");
  const [product, setProduct] = useState(0);
  const pharmacies = directory.states[state];
  const selectedProduct = exampleProducts[product];
  return <div className="ax-workflow-demo"><div className="ax-demo-browser"><span><i /><i /><i /></span><Brand /><span>Order preview</span></div><div className="ax-demo-content" key={step}>
    {step === 0 ? <div className="ax-setup-demo"><span className="ax-demo-hero-icon"><Building2 size={27} strokeWidth={1.4} /></span><h3>A connected practice starts here.</h3><p>Your workspace brings your team,<br />prescribers, and pharmacy orders together.</p><div className="ax-demo-form"><div><span>Practice</span><strong>Example Wellness Clinic</strong><Check size={14} /></div><div><span>Prescriber</span><strong>Provider details added</strong><Check size={14} /></div><div><span>Account</span><strong>Activation review</strong><ShieldCheck size={14} /></div></div><button className="ax-button" type="button" onClick={onNext}>Explore patient selection</button></div> : step === 1 ? <div className="ax-patient-demo"><div className="ax-demo-title"><h3>Start with their state.</h3><p>Explore the pharmacy directory for your destination.</p></div><div className="ax-example-patient"><span>JL</span><div><strong>Jordan Lee</strong><small>Illustrative patient</small></div><UserRound size={19} /></div><StateSelect value={state} onChange={setState} label="Choose an example patient state" /><div className="ax-state-matches" aria-live="polite"><span>{pharmacies.length} partners listed for {stateNames[state]}</span>{pharmacies.slice(0, 3).map(name => <div key={name}><Pill size={14} /><span>{name}</span><Check size={14} /></div>)}</div><small className="ax-demo-disclosure">Directory dated December 2, 2026. Confirm current availability in your account.</small></div> : step === 2 ? <div className="ax-formulation-demo"><div className="ax-demo-title"><h3>Find the right preparation.</h3><p>Patient-specific formulations. Pharmacy options in one catalog.</p></div><div className="ax-example-product-grid">{exampleProducts.map((item, index) => <button key={item.name} type="button" aria-pressed={product === index} onClick={() => setProduct(index)}><img src={item.image} alt={`${item.name} illustrative vial`} loading="lazy" decoding="async" /><strong>{item.name}</strong><span>{item.form}</span><i aria-hidden="true">{product === index && <Check size={12} />}</i></button>)}</div><div className="ax-demo-product-caption"><span>{selectedProduct.name} selected</span><button type="button" onClick={onNext}>Preview review</button></div><small className="ax-demo-disclosure">Illustrative formulations; pharmacy pricing is shown in your account.</small></div> : step === 3 ? <div className="ax-review-demo"><div className="ax-demo-title"><h3>Every detail. One review.</h3><p>The licensed prescriber signs; the pharmacy reviews and prepares.</p></div><div className="ax-review-lines">{[{ icon: UserRound, title: "Patient", value: `Jordan Lee · ${stateNames[state]}` }, { icon: Pill, title: "Formulation", value: selectedProduct.name }, { icon: FileCheck2, title: "Prescription", value: "Licensed prescriber sign-off" }, { icon: CreditCard, title: "Payment", value: "Clinic-pay or patient-pay" }].map(item => <div key={item.title}><item.icon size={17} /><span>{item.title}<strong>{item.value}</strong></span><Check size={14} /></div>)}</div><button className="ax-button" type="button" onClick={onNext}>Preview order tracking</button><small className="ax-demo-disclosure">This preview does not submit a prescription or payment.</small></div> : <div className="ax-tracking-demo"><div className="ax-demo-title"><span className="ax-demo-delivered"><Check size={12} />Example delivery</span><h3>From pharmacy to front door.</h3><p>Preparation, shipping, and follow-up in the same place.</p></div><div className="ax-route-illustration" aria-hidden="true"><span><FlaskConical size={26} /><small>Pharmacy</small></span><svg viewBox="0 0 200 60"><path d="M0 30H200" strokeDasharray="3 5" /><circle cx="100" cy="30" r="18" /><path d="m92 30 5 5 11-11" /></svg><span><Building2 size={26} /><small>Destination</small></span></div><div className="ax-delivery-notice"><Bell size={20} /><div><strong>Delivered. And followed up.</strong><span>Delivery confirmations and refill reminders.</span></div><Check size={15} /></div></div>}
  </div><div className="ax-demo-foot"><LockKeyhole size={11} /><span>Interactive illustration · no orders are submitted</span></div></div>;
}

function GettingStarted() {
  const [step, setStep] = useState(0);
  const id = useId();
  return <section className="ax-section ax-start" id="how-it-works" aria-labelledby="ax-start-title"><div className="ax-section-top"><h2 id="ax-start-title">A few simple steps<br />to get started.</h2><a className="ax-button ax-button-light" href="?view=request-demo">See the full workflow</a></div><div className="ax-start-layout"><ol className="ax-step-list">{steps.map((item, index) => <li key={item.title} className={step === index ? "is-open" : ""}><button type="button" aria-expanded={step === index} aria-controls={`${id}-step-${index}`} onClick={() => setStep(index)}><span>{index + 1}. {item.title}</span><i aria-hidden="true">{step === index ? "−" : "+"}</i></button><div id={`${id}-step-${index}`} hidden={step !== index}><p>{item.body}</p></div></li>)}</ol><WorkflowDemo step={step} onNext={() => setStep(value => Math.min(value + 1, 4))} /></div><div className="ax-protocols"><p>Built around the way your practice orders.</p><div>{[{ icon: FileCheck2, label: "503A prescriptions" }, { icon: Building2, label: "503B office use" }, { icon: CreditCard, label: "Clinic-pay" }, { icon: UserRound, label: "Patient-pay" }, { icon: Truck, label: "Order tracking" }].map(item => <span key={item.label}><item.icon size={20} strokeWidth={1.5} aria-hidden="true" />{item.label}</span>)}</div></div></section>;
}

function ConnectedNetwork() {
  const [path, setPath] = useState<"patient" | "office">("patient");
  return <section className="ax-section ax-connect" aria-labelledby="ax-connect-title"><div className="ax-section-top"><div><h2 id="ax-connect-title">Different pharmacies.<br />Everything connected.</h2><p>Give your team a single place for pharmacy ordering,<br className="ax-wide-break" /> while keeping patient care and office supply distinct.</p></div><div className="ax-segmented" role="group" aria-label="Explore ordering connections"><button type="button" aria-pressed={path === "patient"} onClick={() => setPath("patient")}>Patient prescriptions</button><button type="button" aria-pressed={path === "office"} onClick={() => setPath("office")}>Office use</button></div></div><div className="ax-connect-art" data-path={path}><div className="ax-connect-inputs"><div><span><UserRound size={21} /></span><strong>{path === "patient" ? "Your patient" : "Your practice"}</strong><small>{path === "patient" ? "Patient-specific prescription" : "In-office supply"}</small></div><div><span><FileCheck2 size={21} /></span><strong>{path === "patient" ? "Your prescriber" : "Facility enrollment"}</strong><small>{path === "patient" ? "Review and sign" : "Enroll before office-use ordering"}</small></div></div><div className="ax-connect-wires" aria-hidden="true"><svg viewBox="0 0 400 250" preserveAspectRatio="none"><path d="M0 70C75 70 100 125 150 125H250C300 125 325 40 400 40M0 180C75 180 100 125 150 125H250C300 125 325 125 400 125M250 125C300 125 325 210 400 210" /></svg><span><Brand /><small>One account. One workflow.</small></span></div><div className="ax-connect-partners">{path === "patient" ? <><span><img src={rushLogo} alt="Rush Pharmacy" /></span><span><img src={viosLogo} alt="VIOS Pharmacy" /></span><span><img src={wellsLogo} alt="Wells Pharmacy" /></span></> : <><span className="ax-office-node"><ShieldCheck size={17} /><strong>503B facility</strong></span><span className="ax-office-node"><Package size={17} /><strong>Office-use cart</strong></span><span className="ax-office-node"><Building2 size={17} /><strong>Clinic delivery</strong></span></>}</div></div><div className="ax-connect-note" aria-live="polite"><span><ShieldCheck size={18} aria-hidden="true" /></span><p>{path === "patient" ? "503A: a prescription for one identified patient, reviewed and dispensed by a licensed compounding pharmacy." : "503B: office-use medication from an FDA-registered outsourcing facility, following facility enrollment."}</p></div></section>;
}

export function AccessGridLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const resourceButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (resourcesOpen) { setResourcesOpen(false); resourceButton.current?.focus(); }
      else if (menuOpen) { setMenuOpen(false); menuRef.current?.focus(); }
    };
    const outside = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) { setMenuOpen(false); setResourcesOpen(false); } };
    const resize = () => { if (window.innerWidth > 900) setMenuOpen(false); else setResourcesOpen(false); };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", resize);
    return () => { document.removeEventListener("keydown", escape); document.removeEventListener("pointerdown", outside); window.removeEventListener("resize", resize); };
  }, [menuOpen, resourcesOpen]);
  const closeNavigation = () => { setMenuOpen(false); setResourcesOpen(false); };
  return <div className="ax-page">
    <a className="ax-skip" href="#ax-content" onClick={event => { event.preventDefault(); document.getElementById("ax-content")?.focus(); }}>Skip to content</a>
    <div className="ax-rails" aria-hidden="true" />
    <header className="ax-header" ref={headerRef}><div className="ax-header-inner"><a href="#hero" aria-label="ScriptLinkRx home" onClick={closeNavigation}><Brand /></a><nav className="ax-nav" aria-label="Main navigation">{nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}<button ref={resourceButton} type="button" aria-expanded={resourcesOpen} aria-controls="ax-resources-menu" onClick={() => setResourcesOpen(open => !open)}>Resources<ChevronDown size={13} aria-hidden="true" /></button></nav><div className="ax-account"><VersionMenu value={version} onChange={onVersionChange} /><a className="ax-signin" href="?view=login">Log in</a><a className="ax-button ax-header-cta" href="?view=register">Get started</a><button ref={menuRef} className="ax-menu-button" type="button" aria-expanded={menuOpen} aria-controls="ax-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button></div></div>{resourcesOpen && <nav id="ax-resources-menu" className="ax-resource-menu" aria-label="Resources" onClick={closeNavigation}><a href="#how-it-works"><FileCheck2 size={21} /><span><strong>How ordering works</strong><small>Follow an order from practice to patient.</small></span></a><a href="#questions"><UsersRound size={21} /><span><strong>Questions from clinics</strong><small>Patient prescriptions, office use, and coverage.</small></span></a><a href={`${SITE}/blog`}><Pill size={21} /><span><strong>Guides for your practice</strong><small>Learn about pharmacy sourcing and ordering.</small></span></a></nav>}{menuOpen && <nav id="ax-mobile-navigation" className="ax-mobile-navigation" aria-label="Mobile navigation" onClick={closeNavigation}>{[...nav, { label: "How it works", href: "#how-it-works" }, { label: "Questions", href: "#questions" }, { label: "Request a demo", href: "?view=request-demo" }, { label: "Log in", href: "?view=login" }].map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>}</header>
    <div id="ax-content" tabIndex={-1}>
      <section className="ax-hero" id="hero" aria-labelledby="ax-hero-title"><div className="ax-wrap ax-hero-layout"><div className="ax-hero-copy"><h1 id="ax-hero-title">Compounding<br />pharmacy orders<br />made easy.</h1><p>Order patient prescriptions and office-use supply from a connected pharmacy network. One account. A clearer way to care.</p><p className="ax-hero-audience">For clinics, med spas, and telehealth practices.</p><div className="ax-actions"><a className="ax-button" href="?view=register">Get started</a><a className="ax-button ax-button-light" href="#how-it-works">See how it works</a></div></div><HeroIllustration /></div></section>
      <section id="pharmacies" className="ax-partners" aria-label="Pharmacy network"><div className="ax-wrap ax-partner-layout"><div><p>A nationwide pharmacy<br />network. One connection.</p><a className="ax-text-link" href={`${SITE}/pharmacies`}>Explore our pharmacies</a></div><div className="ax-partner-logos">{logos.map(logo => <img key={logo.name} src={logo.src} alt={logo.name} loading="lazy" decoding="async" />)}</div></div></section>
      <section className="ax-section ax-platform" id="platform" aria-labelledby="ax-platform-title"><h2 id="ax-platform-title" className="ax-statement">We bring pharmacy options, prescribing, and order updates into one place. So your team can spend less time connecting the dots, and more time caring for patients.</h2><div className="ax-feature-columns"><article><div className="ax-feature-copy"><h3>A network, ready to explore.</h3><p>Find independent pharmacy partners, with a catalog that considers your patient’s state.</p><a className="ax-text-link" href={`${SITE}/pharmacies`}>Meet the network</a></div><PharmacyList /></article><article><div className="ax-feature-copy"><h3>Both sides of your practice.</h3><p>Patient prescriptions and office-use supply, each with its own ordering path.</p><a className="ax-text-link" href="#solutions">Explore the workflows</a></div><div className="ax-two-paths" aria-hidden="true"><div><UserRound size={21} /><strong>For your patients</strong><span>503A · Patient-specific</span><i><Pill size={31} strokeWidth={1.3} /></i></div><div><Building2 size={21} /><strong>For your practice</strong><span>503B · Office use</span><i><Package size={31} strokeWidth={1.3} /></i></div></div></article><article><div className="ax-feature-copy"><h3>A clear start, together.</h3><p>See how the platform fits your practice before your first order.</p><a className="ax-text-link" href="?view=request-demo">Book a walkthrough</a></div><div className="ax-support-thread" aria-label="Illustrative product walkthrough conversation"><div className="ax-chat-question">Can we order for patients and our office from one account?</div><div className="ax-chat-response"><span>SL</span><p>Yes. 503A prescriptions and 503B office-use supply have separate carts and records, in the same workspace.</p></div><div className="ax-chat-question ax-chat-short">That’s exactly what we need.</div><small>Illustrative conversation</small></div></article></div></section>
      <Showcase />
      <section className="ax-section ax-practice-stories" aria-labelledby="ax-practice-title"><div className="ax-section-top"><h2 id="ax-practice-title">Built around your patients.<br />And the way you practice.</h2><a className="ax-text-link" href="?view=request-demo">Find your workflow</a></div><div className="ax-practice-cards">{[{ icon: HeartPulse, label: "Clinical practices", title: "Personalized prescriptions, without the portal shuffle.", color: "blue", detail: "503A · Patient-specific", art: "prescription" }, { icon: Sparkles, label: "Med spas", title: "Patient care and office supply. Two paths, one home.", color: "orange", detail: "503A + 503B", art: "practice" }, { icon: UsersRound, label: "Telehealth", title: "A wider pharmacy network for a connected practice.", color: "green", detail: "State-aware pharmacy options", art: "network" }].map(item => <article key={item.label}><div className={`ax-story-art ax-story-${item.color}`} aria-hidden="true">{item.art === "prescription" ? <div className="ax-story-rx"><FileCheck2 size={25} /><span>Patient prescription</span><strong>Prepared for care.</strong><div><i /><i /><i /></div><span><Check size={12} />One connected workflow</span></div> : item.art === "practice" ? <div className="ax-story-boxes"><span><UserRound size={22} /><strong>Patient Rx</strong><small>503A</small></span><span><Building2 size={22} /><strong>Office use</strong><small>503B</small></span></div> : <div className="ax-story-network"><span>CA</span><span>NY</span><span>TX</span><span>FL</span><i><Brand /></i></div>}</div><div className="ax-story-copy"><span><item.icon size={14} />{item.label}</span><h3>{item.title}</h3><a className="ax-text-link" href="?view=request-demo">Explore this workflow</a></div></article>)}</div></section>
      <GettingStarted />
      <ConnectedNetwork />
      <section className="ax-section ax-scale" id="network" aria-labelledby="ax-scale-title"><div className="ax-section-top"><div><h2 id="ax-scale-title">More pharmacy options.<br />Less to keep track of.</h2><p>An independent pharmacy network behind one connected platform.<br className="ax-wide-break" /> Built to bring clarity to everyday ordering.</p></div><a className="ax-text-link" href={`${SITE}/pharmacies`}>View pharmacy coverage</a></div><dl className="ax-metrics">{[{ value: "17", label: "Pharmacy partners" }, { value: "50", extra: "+ DC", label: "States across the network" }, { value: "2", label: "Ordering pathways" }, { value: "1", label: "Connected account" }].map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}{item.extra && <span>{item.extra}</span>}</dd></div>)}</dl><p className="ax-network-disclosure">Network directory dated December 2, 2026. Availability depends on pharmacy licensing and the destination.</p></section>
      <section className="ax-section ax-questions" id="questions" aria-labelledby="ax-questions-title"><div className="ax-questions-intro"><h2 id="ax-questions-title">A little more clarity.</h2><p>Start with the answers that matter to your practice.</p><a className="ax-text-link" href="?view=request-demo">Talk with our team</a></div><div className="ax-question-timeline">{faqs.map((item, index) => <details key={item.question} open={index === 0}><summary><span className="ax-timeline-dot" aria-hidden="true" /><span><small>{item.tag}</small><strong>{item.question}</strong></span><i aria-hidden="true">+</i></summary><p>{item.answer}</p></details>)}</div></section>
      <section className="ax-cta" id="cta" aria-labelledby="ax-cta-title"><div className="ax-wrap"><h2 id="ax-cta-title">Compounding orders.<br />A simpler way forward.</h2><div className="ax-actions"><a className="ax-button" href="?view=register">Get started</a><a className="ax-button ax-button-light" href="?view=request-demo">Request a demo</a></div></div></section>
    </div>
    <footer className="ax-footer"><div className="ax-wrap"><div className="ax-footer-top"><div className="ax-footer-brand"><a href="#hero" aria-label="ScriptLinkRx home"><Brand /></a><p>Your compounding pharmacy network.<br />Patient prescriptions and office use, connected.</p></div><div className="ax-footer-groups"><div><h2>Platform</h2><a href="#platform">Overview</a><a href="#solutions">Practice workflows</a><a href="#how-it-works">How it works</a><a href="?view=sales-catalog">Product catalog</a></div><div><h2>Resources</h2><a href={`${SITE}/pharmacies`}>Pharmacy directory</a><a href={`${SITE}/blog`}>Guides for clinics</a><a href="#questions">Common questions</a><a href="?view=request-demo">Request a demo</a></div><div><h2>Get connected</h2><a href="?view=register">Create an account</a><a href="?view=login">Log in</a><a href="?view=sales">Partner with us</a><a href={`${SITE}/about`}>About ScriptLinkRx</a></div></div></div><div className="ax-footer-bottom"><span>© ScriptLinkRx {new Date().getFullYear()}</span><div><a href={`${SITE}/privacy-policy`}>Privacy policy</a><a href={`${SITE}/terms-and-services`}>Terms and services</a></div></div><p className="ax-footer-disclaimer">ScriptLinkRx is a technology platform and does not compound or dispense medications. Independent pharmacy partners are responsible for preparation, dispensing, and their own compliance. Compounded medications are not FDA-approved.</p></div></footer>
  </div>;
}
