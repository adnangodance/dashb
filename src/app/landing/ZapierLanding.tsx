import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, CheckCheck, ChevronDown, CircleCheck, CreditCard, FileSignature, FlaskConical, Layers2, MapPin, Menu, Package, Play, RotateCcw, Search, ShieldCheck, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/archivo";
import "@fontsource-variable/geist";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };
type Pathway = "patient" | "office";
const SITE = "https://scriptlinkrx.com";
const nav = [{ label: "The platform", href: "#platform" }, { label: "How it works", href: "#how-it-works" }, { label: "Pharmacy network", href: "#network" }, { label: "Questions?", href: "#faq" }];
const partners = [
  { name: "Rush Pharmacy", asset: "partner-1.png" },
  { name: "Pharmko", asset: "partner-2.svg" },
  { name: "Striker Pharmacy", asset: "partner-3.svg" },
  { name: "Optimal Balance", asset: "partner-6.png" },
  { name: "Wells Pharmacy", asset: "partner-11.png" },
];
const tools = [
  { icon: Search, label: "Find", title: "The right options. Already connected.", body: "Browse preparations from multiple pharmacy partners in one catalog. Your patient’s state determines which licensed options you see." },
  { icon: FileSignature, label: "Prescribe", title: "Less back-and-forth. More continuity.", body: "Bring the patient, preparation, and licensed prescriber into one ordering workflow. Your prescriber reviews and signs the prescription." },
  { icon: CreditCard, label: "Pay", title: "Your practice. Your payment flow.", body: "See the pharmacy’s price before placing an order. Choose clinic-pay or patient-pay checkout to fit the way your practice works." },
  { icon: Truck, label: "Track", title: "Every order has a clear next step.", body: "Follow pharmacy fulfillment and shipping from the same workspace. Delivery confirmations and refill reminders keep the next step in view." },
];
const sampleItems = ["NAD+ Injection", "Sermorelin", "Glutathione", "Testosterone Cypionate"];
const stats = [{ value: "17", label: "partner pharmacies" }, { value: "5,000+", label: "product SKUs" }, { value: "1,250+", label: "clinics" }, { value: "50", unit: "+ DC", label: "states the network is licensed in" }];
const specialties = ["Hormone Therapy", "Weight Management", "Sexual Health", "Hair & Skin", "General Health & Wellness"];
const workflowSteps = ["Order submitted", "Prescription signed", "Pharmacy review", "In transit", "Delivered"];
const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounded medication ordering platform for clinics, med spas, and telehealth practices. It brings pharmacy discovery, prescribing, checkout, and order tracking into one workspace." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "ScriptLinkRx does not compound or dispense medication. Independently licensed partner pharmacies and outsourcing facilities review and fulfill orders and are responsible for their own compliance. Treatment decisions remain with the licensed prescriber." },
  { q: "What’s the difference between 503A and 503B?", a: "503A ordering is for a named patient with a prescription signed by a licensed prescriber. 503B ordering is for office-use supply from an FDA-registered outsourcing facility, after enrollment with that facility. Both are available in one account, with separate carts and checkout." },
  { q: "Can I find pharmacies for my patient’s state?", a: "Yes. The catalog displays preparations from partner pharmacies licensed to ship to the selected patient’s state. The network serves all 50 states and DC. Individual pharmacy coverage and preparation availability vary." },
  { q: "Can my patient pay directly?", a: "Yes. The platform supports clinic-pay and patient-pay checkout, with the selected pharmacy’s price shown before the order is placed." },
  { q: "Are compounded medications FDA-approved?", a: "No. Compounded medications are not FDA-approved. A licensed provider determines whether a compounded preparation is appropriate, and applicable prescribing and compounding requirements still apply." },
  { q: "How do I get started?", a: "Create an account and complete onboarding with your practice and prescriber details. You can start ordering once your account is activated. Request a demo if you’d like a guided walkthrough first." },
];

function LinkMark({ className = "" }: { className?: string }) {
  return <span className={`zp-mark ${className}`} aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M6 11h12a6 6 0 0 1 0 12h-4M26 21H14a6 6 0 0 1 0-12h4" stroke="currentColor" strokeWidth="4" strokeLinecap="square" /></svg></span>;
}
function Brand() { return <><LinkMark /><span>ScriptLink<span className="zp-brand-rx">Rx</span></span></>; }
function Eyebrow({ children }: { children: ReactNode }) { return <p className="zp-eyebrow"><span aria-hidden="true">✳</span>{children}</p>; }
function Action({ children, href = "?view=register", secondary = false }: { children: ReactNode; href?: string; secondary?: boolean }) {
  return <a href={href} className={`zp-button${secondary ? " zp-button-secondary" : ""}`}>{children}<ArrowRight size={18} aria-hidden="true" /></a>;
}

function Workflow({ pathway, setPathway }: { pathway: Pathway; setPathway: (value: Pathway) => void }) {
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const office = pathway === "office";
  const labels = office ? ["Office order submitted", "Facility enrollment", "Facility review", "In transit", "Delivered to clinic"] : workflowSteps;
  useEffect(() => {
    if (!running) return;
    if (step >= 4) { setRunning(false); setAnnouncement("Illustrative workflow complete. Order delivered."); return; }
    timer.current = setTimeout(() => setStep(value => value + 1), 950);
    return () => clearTimeout(timer.current);
  }, [running, step]);
  function changePath(value: Pathway) { setRunning(false); setStep(-1); setAnnouncement(""); setPathway(value); }
  function run() {
    if (running) { setRunning(false); setAnnouncement("Preview paused."); return; }
    if (step === 4) setStep(-1);
    setRunning(true); setAnnouncement("Running an illustrative order workflow.");
  }
  return <div className="zp-workflow">
    <div className="zp-workflow-toolbar">
      <div className="zp-pathways" role="group" aria-label="Preview an ordering pathway">
        <button type="button" aria-pressed={!office} onClick={() => changePath("patient")}><UserRound size={14} />Patient prescriptions<span>503A</span></button>
        <button type="button" aria-pressed={office} onClick={() => changePath("office")}><Building2 size={14} />Office-use supply<span>503B</span></button>
      </div>
      <span className="zp-preview-label"><i />Interactive preview</span>
    </div>
    <div className="zp-workflow-canvas" data-running={running}>
      <div className="zp-route-label zp-route-label-start">YOUR PRACTICE</div><div className="zp-route-label zp-route-label-end">YOUR PHARMACY NETWORK</div>
      <svg className="zp-connectors" viewBox="0 0 1120 340" preserveAspectRatio="none" aria-hidden="true"><path d="M255 170H388V135H472M648 135H741V100H828M648 135H707V252H828" /><path className="zp-route-trace" d="M255 170H388V135H472M648 135H741V100H828M648 135H707V252H828" /><circle cx="388" cy="170" r="4" /><circle cx="707" cy="135" r="4" /></svg>
      <div className="zp-trigger zp-node" data-complete={step >= 0}>
        <div className="zp-node-top"><span className="zp-icon zp-icon-lilac">{office ? <Building2 size={21} /> : <UserRound size={21} />}</span><span className="zp-node-number">01 / START HERE</span></div>
        <h3>{office ? "Your practice needs stock" : "Your patient needs care"}</h3>
        <p>{office ? "Office-use medications for in-clinic care." : "A personalized preparation. A clear path forward."}</p>
        <div className="zp-mini-field"><span>{office ? "Order type" : "Patient state"}</span><strong>{office ? "503B · Office use" : "Texas"}<ChevronDown size={13} /></strong></div>
        <span className="zp-node-foot"><span className="zp-small-dot" />{step >= 0 ? "Order submitted" : "Ready when you are"}</span>
      </div>
      <div className="zp-hub-wrap"><div className="zp-hub"><LinkMark /><strong>One platform.<br />Every connection.</strong><span>ScriptLinkRx</span></div><div className="zp-hub-note"><ShieldCheck size={13} />{office ? "Separate office-use workflow" : "State-based pharmacy options"}</div></div>
      <div className="zp-pharmacy zp-node" data-complete={step >= 2}>
        <span className="zp-icon zp-icon-peach"><FlaskConical size={20} /></span><div><span className="zp-tiny">{office ? "503B OUTSOURCING FACILITY" : "503A PHARMACY PARTNER"}</span><h3>{office ? "Prepared for your practice" : "Prepared for your patient"}</h3><span className="zp-status"><CircleCheck size={13} />{step >= 2 ? "Review complete" : "Reviewed by the pharmacy"}</span></div>
      </div>
      <div className="zp-delivery zp-node" data-complete={step >= 4}>
        <span className="zp-icon zp-icon-green">{step >= 4 ? <CheckCheck size={20} /> : <Truck size={20} />}</span><div><span className="zp-tiny">FULFILLMENT & FOLLOW-UP</span><h3>{step >= 4 ? "Delivered. All connected." : "Keep care moving"}</h3><span className="zp-status">{step >= 4 ? <Check size={13} /> : <span className="zp-small-dot" />}{step >= 3 ? labels[step] : "Track delivery. Stay ahead of refills."}</span></div>
      </div>
      
    </div>
    <div className="zp-workflow-bottom"><div className="zp-run-progress" aria-label="Workflow progress">{labels.map((label, i) => <span key={label} data-active={step >= i}><i>{step >= i ? <Check size={10} /> : i + 1}</i><span>{label}</span>{i < 4 && <ArrowRight size={11} />}</span>)}</div><button className="zp-run" type="button" onClick={run}>{step === 4 ? <RotateCcw size={13} /> : <Play size={12} fill="currentColor" />}{running ? "Pause preview" : step === 4 ? "Run again" : step >= 0 ? "Resume preview" : "Run the workflow"}</button></div>
    <p className="zp-sr-only" role="status">{announcement}</p>
    <span className="zp-illustration-note">Illustrative workflow. No real orders or patient data.</span>
  </div>;
}

function ProductWorkbench() {
  const [active, setActive] = useState(0);
  const [state, setState] = useState("TX");
  const [payer, setPayer] = useState("clinic");
  const states = coverage.states.filter(item => item.id).slice().sort((a, b) => a.name.localeCompare(b.name));
  const selected = states.find(item => item.id === state)!;
  function tabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % tools.length;
    else if (event.key === "ArrowLeft") next = (index + tools.length - 1) % tools.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tools.length - 1;
    else return;
    event.preventDefault(); setActive(next); document.getElementById(`zp-tool-${next}`)?.focus();
  }
  return <div className="zp-product">
    <div className="zp-product-tabs" role="tablist" aria-label="Explore the platform">{tools.map((tool, i) => <button key={tool.label} id={`zp-tool-${i}`} role="tab" type="button" aria-selected={active === i} aria-controls="zp-tool-panel" tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={e => tabKey(e, i)}><tool.icon size={18} /><span>{tool.label}</span><span className="zp-tab-number">0{i + 1}</span></button>)}</div>
    <div id="zp-tool-panel" className="zp-product-panel" role="tabpanel" aria-labelledby={`zp-tool-${active}`} tabIndex={0}>
      <div className="zp-product-copy"><span className="zp-tiny">ONE WORKSPACE. THE WHOLE WORKFLOW.</span><h3>{tools[active].title}</h3><p>{tools[active].body}</p><a className="zp-text-link" href="?view=sales-catalog">Explore the platform<ArrowUpRight size={17} /></a><div className="zp-product-proof"><ShieldCheck size={16} /><span>Your prescriber directs care.<br />Your pharmacy fulfills the order.</span></div></div>
      <div className="zp-screen-wrap"><div className="zp-screen"><div className="zp-screen-header"><LinkMark /><strong>Practice workspace</strong><span>DEMO</span></div>
        {active === 0 && <div className="zp-screen-body"><div className="zp-screen-title"><h4>Catalog by patient state</h4><Search size={17} /></div><label className="zp-state-field">Patient state<select value={state} onChange={event => setState(event.target.value)}>{states.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><div className="zp-result-heading"><span>Partner pharmacies licensed in {selected.name}</span><strong>{selected.partners.length}</strong></div><div className="zp-result-list">{selected.partners.length ? sampleItems.map(name => <div className="zp-result" key={name}><span className="zp-result-avatar"><FlaskConical size={18} /></span><div><strong>{name}</strong><small>Sample catalog item</small></div><span className="zp-state-badge">{state}<Check size={13} /></span></div>) : <p>Ask our team about current coverage in this state.</p>}</div><p className="zp-screen-note">Illustrative catalog rows. Partner count from the coverage directory snapshot; verify availability in the catalog.</p></div>}
        {active === 1 && <div className="zp-screen-body"><div className="zp-screen-title"><h4>Ready for prescriber review</h4><FileSignature size={18} /></div><div className="zp-record"><span className="zp-record-icon"><UserRound size={23} /></span><div><strong>Sample patient</strong><small>Patient-specific prescription · 503A</small></div></div>{[["Patient details", "Added"], ["Preparation", "Sermorelin"], ["Pharmacy partner", "Selected"]].map(([label, value]) => <p className="zp-check-row" key={label}><CircleCheck size={18} /><span>{label}</span><strong>{value}</strong></p>)}<div className="zp-review-box"><FileSignature size={24} /><div><strong>Prescriber signature required</strong><p>Clinical review stays with your licensed prescriber.</p></div></div><p className="zp-screen-note">Illustrative record · No prescription is created or sent.</p></div>}
        {active === 2 && <div className="zp-screen-body"><div className="zp-screen-title"><h4>Choose who pays</h4><CreditCard size={18} /></div><p className="zp-payment-intro">One order. Two ways to handle checkout.</p><div className="zp-payer-choices" role="group" aria-label="Preview payment options">{["clinic", "patient"].map(value => <button type="button" key={value} aria-pressed={payer === value} onClick={() => setPayer(value)}>{value === "clinic" ? <Building2 size={22} /> : <UserRound size={22} />}<strong>{value === "clinic" ? "Clinic pays" : "Patient pays"}</strong><span className="zp-radio">{payer === value && <i />}</span></button>)}</div><div className="zp-review-box"><ShieldCheck size={23} /><div><strong>{payer === "clinic" ? "Manage payment through your practice" : "Let your patient handle payment"}</strong><p>{payer === "clinic" ? "Keep checkout within your clinic’s workflow." : "Use patient-pay checkout for this order."}</p></div></div><p className="zp-screen-note">The pharmacy’s price is shown before you place an order.</p></div>}
        {active === 3 && <div className="zp-screen-body"><div className="zp-screen-title"><h4>Your order, in view</h4><span className="zp-shipping">In transit</span></div><div className="zp-tracking-number"><Package size={24} /><div><strong>Order #10428</strong><small>Sample order · NAD+ Injection · Patient delivery</small></div></div><div className="zp-tracking-timeline">{["Order received", "Pharmacy preparation", "Shipped to patient", "Delivery confirmation"].map((label, i) => <div key={label} data-complete={i < 3}><span>{i < 3 ? <Check size={12} /> : <Package size={12} />}</span><p><strong>{label}</strong><small>{["Sent to the selected pharmacy", "Prepared by the pharmacy partner", "Shipment updates in your workspace", "Followed by refill reminders"][i]}</small></p></div>)}</div><p className="zp-screen-note">Illustrative tracking · Shipment status is sample data.</p></div>}
      </div></div>
    </div>
  </div>;
}

export function ZapierLanding({ version, onVersionChange }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pathway, setPathway] = useState<Pathway>("patient");
  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!mobileOpen) return;
    const close = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") { setMobileOpen(false); menuRef.current?.focus(); } };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [mobileOpen]);
  return <div className="zp-page">
    <a className="zp-skip" href="#hero">Skip to content</a>
    <header className="zp-header"><div className="zp-nav-wrap"><a className="zp-brand" href="#hero" aria-label="ScriptLinkRx home"><Brand /></a><nav className="zp-nav" aria-label="Main navigation">{nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav><div className="zp-account"><VersionMenu value={version} onChange={onVersionChange} /><a href="?view=login" className="zp-login">Log in</a><a className="zp-nav-cta" href="?view=register">Get started<ArrowUpRight size={14} /></a><button ref={menuRef} className="zp-menu-toggle" type="button" onClick={() => setMobileOpen(value => !value)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="zp-mobile-nav">{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button></div></div>{mobileOpen && <nav id="zp-mobile-nav" className="zp-mobile-nav" aria-label="Mobile navigation" onClick={() => setMobileOpen(false)}>{nav.map(item => <a key={item.href} href={item.href}>{item.label}<ArrowUpRight size={17} /></a>)}<a href="?view=login">Log in<ArrowUpRight size={17} /></a><a href="?view=register">Get started<ArrowRight size={17} /></a></nav>}</header>
    <section className="zp-hero zp-container" id="hero"><Eyebrow>THE CONNECTED COMPOUNDING PLATFORM</Eyebrow><h1>More patient care.<br />Less pharmacy <span className="zp-headline-last">busywork.<svg viewBox="0 0 390 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 13Q150 0 385 8M28 18Q190 7 352 12" /></svg></span></h1><div className="zp-hero-sub"><div className="zp-hero-lede"><p className="zp-hero-lead">Your pharmacy network. Your entire ordering workflow. <strong>Finally, in one place.</strong></p><p className="zp-hero-description">Find compounded medications, send prescriptions, and follow every order to delivery. Built for clinics, med spas, and telehealth practices.</p></div><div className="zp-hero-cta"><div className="zp-actions"><Action>Get started</Action><Action href="?view=request-demo" secondary>Book a demo</Action></div><p className="zp-hero-fine"><span><Check size={15} />503A patient prescriptions</span><span><Check size={15} />503B office use</span></p></div></div><Workflow pathway={pathway} setPathway={setPathway} /></section>
    <section className="zp-partners zp-container" aria-label="Our pharmacy partners"><p>A connected network.<br /><strong>Independent pharmacy expertise.</strong></p><div className="zp-logo-row">{partners.map(partner => <img key={partner.name} src={landingAsset(partner.asset)} alt={partner.name} loading="lazy" />)}</div></section>
    <section className="zp-intro zp-container" id="platform"><div className="zp-section-heading"><Eyebrow>LESS FRICTION. MORE FORWARD.</Eyebrow><div className="zp-heading-row"><h2>Care is personal.<br />Your workflow should<br /><span>just work.</span></h2><p>Different pharmacies shouldn’t mean different processes. Give your team one place to find options, place orders, and keep the whole journey moving.</p></div></div><ProductWorkbench /></section>
    <section className="zp-path-section zp-container" id="solutions"><div className="zp-section-heading"><Eyebrow>TWO PATHWAYS. ONE PLATFORM.</Eyebrow><div className="zp-heading-row"><h2>For your patients.<br />For your practice.</h2><p>Patient-specific prescriptions and office-use supply have different requirements. Manage both from the same account, with separate carts and checkout.</p></div></div><div className="zp-path-grid"><article className="zp-path-card" data-path="patient"><div className="zp-path-card-top"><span className="zp-path-label"><UserRound size={15} />PATIENT PRESCRIPTIONS</span><span>01</span></div><div className="zp-path-figure"><span>503A</span><div className="zp-paper"><span className="zp-tiny">PATIENT-SPECIFIC Rx</span><FileSignature size={29} /><i /><i /><span><ShieldCheck size={12} />Signed by your prescriber</span></div></div><h3>Made for one.<br />Connected to many.</h3><p>Personalized preparations for a named patient, filled by a pharmacy licensed in their state.</p><ul><li><Check size={14} />A prescription for an individual patient</li><li><Check size={14} />Delivery to your clinic or patient</li></ul><a className="zp-text-link" href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>Explore patient ordering<ArrowUpRight size={18} /></a></article><article className="zp-path-card" data-path="office"><div className="zp-path-card-top"><span className="zp-path-label"><Building2 size={15} />OFFICE-USE SUPPLY</span><span>02</span></div><div className="zp-path-figure"><span>503B</span><div className="zp-stock"><Package size={48} strokeWidth={1.2} /><div><span className="zp-tiny">PRACTICE SUPPLY</span><strong>Ready for in-office care</strong><small>Separate cart. Same workspace.</small></div></div></div><h3>Stock your practice.<br />Keep care close.</h3><p>Source office-use medications from FDA-registered 503B outsourcing facilities for in-clinic care.</p><ul><li><Check size={14} />Enroll with the selected facility</li><li><Check size={14} />Orders ship directly to your practice</li></ul><a className="zp-text-link" href={`${SITE}/solutions/503b-office-use-ordering`}>Explore office-use ordering<ArrowUpRight size={18} /></a></article></div></section>
    <section className="zp-journey" id="how-it-works"><div className="zp-container"><Eyebrow>FROM FIRST CLICK TO FINAL MILE</Eyebrow><div className="zp-heading-row"><h2>Less chasing.<br />More moving.</h2><p>Know what happens next.<br />And who takes it from here.</p></div><div className="zp-journey-steps">{[{ icon: Search, owner: "YOUR PRACTICE", title: "Find your fit", text: "Select your patient to see preparations from pharmacies licensed in their state." }, { icon: FileSignature, owner: "YOUR PRESCRIBER", title: "Make it personal", text: "Your licensed prescriber reviews and signs. Choose clinic-pay or patient-pay checkout." }, { icon: FlaskConical, owner: "YOUR PHARMACY", title: "Leave it to the experts", text: "The independent pharmacy reviews, prepares, and dispenses the medication." }, { icon: Truck, owner: "YOUR WORKSPACE", title: "Follow it through", text: "Track shipping to clinic or patient, with delivery confirmations and refill reminders." }].map((item, i) => <article key={item.title}><div className="zp-journey-step-top"><span>0{i + 1}</span><item.icon size={26} strokeWidth={1.5} /><ArrowRight size={19} /></div><span className="zp-tiny">{item.owner}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><div className="zp-journey-bottom"><p><Layers2 size={19} />One account. A connected journey.</p><a href="?view=request-demo">See it with our team<ArrowUpRight size={18} /></a></div></div></section>
    <section className="zp-network zp-container" id="network"><div className="zp-network-copy"><Eyebrow>LOCAL EXPERTISE. NATIONAL REACH.</Eyebrow><h2>Your next<br />pharmacy partner<br />is already here.</h2><p>Connect with independent compounding pharmacies through one workspace. Find options for the states you serve and the care you provide.</p><a className="zp-text-link" href={`${SITE}/pharmacies`}>Meet the pharmacy network<ArrowUpRight size={18} /></a></div><div className="zp-network-art"><div className="zp-network-grid"><div className="zp-network-cell"><MapPin size={22} /><span>BUILT AROUND<br />YOUR PATIENT’S STATE</span></div>{partners.slice(0, 2).map(p => <div className="zp-network-cell" key={p.name}><img src={landingAsset(p.asset)} alt={p.name} loading="lazy" /></div>)}<div className="zp-network-cell"><img src={landingAsset("partner-8.png")} alt="Thesis Pharmacy" loading="lazy" /></div><div className="zp-network-cell zp-network-center"><LinkMark /><span>One connection.<br />More possibilities.</span></div><div className="zp-network-cell"><img src={landingAsset("partner-10.webp")} alt="VIOS Pharmacy" loading="lazy" /></div>{partners.slice(2).map(p => <div className="zp-network-cell" key={p.name}><img src={landingAsset(p.asset)} alt={p.name} loading="lazy" /></div>)}</div><p>Partner coverage and preparation availability vary by state.</p></div><div className="zp-stats">{stats.map(item => <div key={item.label}><strong>{item.value}{item.unit && <span>{item.unit}</span>}</strong><p>{item.label}</p></div>)}</div></section>
    <section className="zp-for-practices"><div className="zp-container"><Eyebrow>BUILT FOR THE WAY YOU CARE</Eyebrow><div className="zp-heading-row"><h2>Different practices.<br />A shared need for simpler.</h2><a className="zp-text-link" href="?view=sales-catalog">Explore the catalog<ArrowUpRight size={18} /></a></div><div className="zp-practices-grid">{[{ icon: Building2, title: "Clinics", text: "Keep personalized prescriptions and office-use orders organized as your practice grows.", href: "?view=request-demo" }, { icon: FlaskConical, title: "Med spas", text: "Connect your team with pharmacy partners for aesthetic and wellness care.", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { icon: Layers2, title: "Telehealth", text: "Find state-based pharmacy options and keep patient delivery in view.", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }].map(item => <a className="zp-practice" key={item.title} href={item.href}><item.icon size={28} strokeWidth={1.4} /><h3>{item.title}</h3><p>{item.text}</p><ArrowUpRight size={22} /></a>)}</div><div className="zp-specialties"><span className="zp-tiny">SPECIALTIES IN THE CATALOG</span><ul>{specialties.map(item => <li key={item}>{item}</li>)}</ul></div></div></section>
    <section className="zp-faq zp-container" id="faq"><div><Eyebrow>A LITTLE CLARITY GOES A LONG WAY</Eyebrow><h2>Good questions.<br />Straight answers.</h2><p>Need to talk through your workflow?</p><a className="zp-text-link" href="?view=request-demo">Let’s walk through it<ArrowUpRight size={18} /></a></div><div className="zp-faq-list">{faqs.map((faq, i) => <details key={faq.q}><summary><span className="zp-faq-number">0{i + 1}</span>{faq.q}<span className="zp-faq-plus" aria-hidden="true">+</span></summary><p>{faq.a}</p></details>)}</div></section>
    <section className="zp-cta" id="cta"><div className="zp-container"><div><Eyebrow>MAKE ROOM FOR WHAT MATTERS</Eyebrow><h2>Connect the workflow.<br /><span>Get back to care.</span></h2><p>A simpler way to work with your compounding pharmacy network.</p><div className="zp-actions"><Action>Get started</Action><Action href="?view=request-demo" secondary>Book a demo</Action></div></div><div className="zp-cta-art" aria-hidden="true"><div><UserRound size={28} /></div><span /><div><LinkMark /></div><span /><div><FlaskConical size={28} /></div></div></div></section>
    <footer className="zp-footer zp-container"><div className="zp-footer-top"><div><a className="zp-brand" href="#hero" aria-label="ScriptLinkRx home"><Brand /></a><p>Connected pharmacies.<br />Simpler workflows. More care.</p><a className="zp-footer-mail" href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div><div><span className="zp-tiny">PLATFORM</span><a href="#platform">The platform</a><a href="#how-it-works">How it works</a><a href="#solutions">503A & 503B</a><a href="?view=sales-catalog">Explore the catalog</a></div><div><span className="zp-tiny">CONNECT</span><a href="#network">Pharmacy network</a><a href="?view=request-demo">Book a demo</a><a href="?view=register">Get started</a><a href="?view=login">Log in</a></div><div><span className="zp-tiny">LEARN</span><a href={`${SITE}/blog`}>Resources & guides</a><a href="#faq">Frequently asked questions</a><a href={`${SITE}/about`}>About ScriptLinkRx</a></div></div><div className="zp-footer-disclaimer"><ShieldCheck size={19} /><p>ScriptLinkRx is a technology platform, not a pharmacy. Medications are compounded and dispensed by independent pharmacy partners. Compounded medications are not FDA-approved. For licensed healthcare professionals. ScriptLinkRx is LegitScript certified.</p></div><div className="zp-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy</a><a href={`${SITE}/terms-and-services`}>Terms</a><a href="#hero">Back to top ↑</a></div></div></footer>
  </div>;
}
