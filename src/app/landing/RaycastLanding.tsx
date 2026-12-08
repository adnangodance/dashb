import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Bell, Building2, Check, CheckCheck, ChevronDown, ChevronRight, CircleHelp, ClipboardCheck, Command, CreditCard, FileCheck2, FlaskConical, LayoutGrid, LockKeyhole, MapPin, Menu, Package, Pill, Search, ShieldCheck, SlidersHorizontal, Sparkles, Truck, UserRound, UsersRound, X } from "lucide-react";
import { landingAsset } from "./assets";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import geometry from "./coverage-map.json";
import directory from "./raycast-network.json";
import officeVial from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import rushLogo from "../../assets/pharmacies/rush.png";
import pharmkoLogo from "../../assets/pharmacies/pharmko.png";
import strikerLogo from "../../assets/pharmacies/striker.png";
import viosLogo from "../../assets/pharmacies/vios.png";
import wellsLogo from "../../assets/pharmacies/wells.png";
import precisionLogo from "../../assets/pharmacies/precision.png";
import { demoProducts, filterDemoProducts, type DemoMode, type DemoPathway, type DemoProduct } from "./raycast-demo";
import "./LandingRaycast.css";

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };
const SITE = "https://scriptlinkrx.com";
const partnerLogos = [{ src: rushLogo, name: "Rush Pharmacy" }, { src: pharmkoLogo, name: "Pharmko Pharmacy" }, { src: strikerLogo, name: "Striker Pharmacy" }, { src: viosLogo, name: "VIOS Pharmacy" }, { src: wellsLogo, name: "Wells Pharmacy" }, { src: precisionLogo, name: "Precision Compounding Pharmacy" }];
// Use the existing geometry, with this version's verified public directory snapshot.
const coverage = {
  ...geometry,
  states: geometry.states.map(state => {
    const id = state.name === "District of Columbia" ? "DC" : state.id;
    return { ...state, id, partners: (directory.states as Record<string, string[]>)[id] ?? [] };
  }),
};
const navLinks = [{ label: "Platform", href: "#platform" }, { label: "How it works", href: "#how-it-works" }, { label: "Pharmacy network", href: "#network" }, { label: "FAQ", href: "#faq" }];
const stats = [{ value: "17", label: "partner pharmacies" }, { value: "5,000+", label: "product SKUs" }, { value: "1,250+", label: "clinics on the platform" }, { value: "50", suffix: " + DC", label: "states with licensed partners" }];
const modes = [{ id: "catalog", label: "Find a formulation", icon: Search }, { id: "prescribe", label: "Build an order", icon: FileCheck2 }, { id: "tracking", label: "Track delivery", icon: Truck }] as const;

function Brand({ compact = false }: { compact?: boolean }) {
  return <span className="rc-brand"><img src={landingAsset("new_logo.svg")} width="28" height="24" alt="" />{!compact && <span>ScriptLink<span>Rx</span></span>}</span>;
}

function ProductImage({ product, className = "" }: { product: DemoProduct; className?: string }) {
  return <img className={className} src={product.image === "testosterone" ? officeVial : landingAsset(product.image)} alt={`${product.name} illustrative vial`} decoding="async" />;
}

function ProductWorkspace() {
  const [mode, setMode] = useState<DemoMode>("catalog");
  const [pathway, setPathway] = useState<DemoPathway>("503A");
  const [query, setQuery] = useState("");
  const [state, setState] = useState("FL");
  const [selectedId, setSelectedId] = useState("nad");
  const searchRef = useRef<HTMLInputElement>(null);
  const id = useId();
  const results = filterDemoProducts(query, pathway, state);
  const product = results.find(item => item.id === selectedId) ?? results[0];

  useEffect(() => {
    let frame = 0;
    const shortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMode("catalog");
        frame = requestAnimationFrame(() => {
          searchRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
          searchRef.current?.focus({ preventScroll: true });
        });
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => { window.removeEventListener("keydown", shortcut); cancelAnimationFrame(frame); };
  }, []);

  function choosePathway(next: DemoPathway) { setPathway(next); setQuery(""); setSelectedId(next === "503A" ? "nad" : "testosterone"); }

  return <div className="rc-demo-wrap" id="platform">
    <div className="rc-demo-tabs" role="group" aria-label="Explore the product preview">
      {modes.map(item => <button key={item.id} type="button" aria-pressed={mode === item.id} aria-controls={`${id}-panel`} onClick={() => setMode(item.id)}><item.icon size={16} aria-hidden="true" /><span>{item.label}</span></button>)}
    </div>
    <div className="rc-workspace-shell">
      <div className="rc-workspace" id={`${id}-panel`}>
        <div className="rc-window-bar"><div className="rc-window-dots" aria-hidden="true"><i /><i /><i /></div><span><LockKeyhole size={11} aria-hidden="true" /> Your ScriptLinkRx workspace</span><span className="rc-window-badge">Interactive preview</span></div>
        <div className="rc-app-body">
          <aside className="rc-app-sidebar" aria-label="Preview navigation">
            <div className="rc-app-brand"><Brand compact /><span>My practice<small>Clinic workspace</small></span></div>
            <span className="rc-sidebar-label">WORKSPACE</span>
            {modes.map(item => <button key={item.id} type="button" aria-pressed={mode === item.id} onClick={() => setMode(item.id)}><item.icon size={16} aria-hidden="true" />{item.id === "catalog" ? "Catalog" : item.id === "prescribe" ? "New order" : "Orders & tracking"}{item.id === mode && <span className="rc-nav-indicator" />}</button>)}
            <div className="rc-sidebar-note"><ShieldCheck size={18} aria-hidden="true" /><span>Your network.<br />One connection.</span></div>
            <div className="rc-sidebar-profile"><span>AP</span><div>Alex Parker<small>Example practice</small></div></div>
          </aside>
          <div className="rc-app-content">
            <header className="rc-app-heading"><div><span>Workspace <ChevronRight size={12} aria-hidden="true" /></span><strong>{mode === "catalog" ? "Product catalog" : mode === "prescribe" ? "Create an order" : "Order details"}</strong></div><Bell size={16} aria-hidden="true" /></header>
            {mode === "catalog" ? <>
              <div className="rc-catalog-toolbar"><div className="rc-path-switch" role="group" aria-label="Ordering pathway">{(["503A", "503B"] as const).map(path => <button type="button" key={path} aria-pressed={pathway === path} onClick={() => choosePathway(path)}>{path}<span>{path === "503A" ? "Patient Rx" : "Office use"}</span></button>)}</div><label className="rc-state-select"><MapPin size={13} aria-hidden="true" /><select value={state} onChange={event => setState(event.target.value)} aria-label="Example patient state"><option value="FL">Florida</option><option value="TX">Texas</option><option value="CA">California</option><option value="NY">New York</option></select><ChevronDown size={12} aria-hidden="true" /></label></div>
              <label className="rc-search"><Search size={17} aria-hidden="true" /><input ref={searchRef} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search your next formulation…" aria-label="Search example formulations" /><kbd aria-hidden="true"><Command size={11} /> K</kbd></label>
              <div className="rc-catalog-layout">
                <div className="rc-catalog-results"><div className="rc-results-label"><span>FORMULATIONS</span><span aria-live="polite">{results.length} {results.length === 1 ? "result" : "results"}</span></div>{results.map(item => <button type="button" key={item.id} className="rc-product-result" aria-pressed={product?.id === item.id} onClick={() => setSelectedId(item.id)}><span className="rc-mini-vial"><ProductImage product={item} /></span><span><strong>{item.name}</strong><small>{item.detail}</small></span><ChevronRight size={14} aria-hidden="true" /></button>)}{!results.length && <div className="rc-no-results"><Search size={24} aria-hidden="true" /><strong>No example matches</strong><p>Try NAD+, glutathione, or switch ordering pathways.</p><button type="button" onClick={() => { setQuery(""); setState("FL"); }}>Reset filters</button></div>}<div className="rc-catalog-bottom"><SlidersHorizontal size={13} aria-hidden="true" />Results respond to the state and pathway above.</div></div>
                {product && <div className="rc-product-detail"><div className="rc-vial-stage"><span className="rc-product-type">{pathway} · {product.category}</span><div className="rc-vial-halo" /><ProductImage product={product} /></div><div className="rc-detail-caption"><div><strong>{product.name}</strong><span>Explore pharmacy options in your account</span></div><button type="button" onClick={() => setMode("prescribe")}>Preview order</button></div></div>}
              </div>
            </> : mode === "prescribe" ? <div className="rc-order-preview"><div className="rc-order-intro"><span className="rc-tinted-icon"><FileCheck2 size={22} aria-hidden="true" /></span><div><h3>{pathway === "503A" ? "A prescription, with every detail." : "Office supply, in its own workflow."}</h3><p>{pathway === "503A" ? "Patient, prescriber, pharmacy. Together." : "Your practice, facility enrollment, and office-use cart."}</p></div></div><div className="rc-order-fields">{(pathway === "503A" ? [{ icon: UserRound, label: "Patient", value: "Jordan Lee · example patient" }, { icon: ShieldCheck, label: "Prescriber", value: "Licensed provider review" }, { icon: Pill, label: "Formulation", value: product?.name ?? (pathway === "503A" ? "NAD+" : "Testosterone Cypionate") }, { icon: CreditCard, label: "Payment", value: "Clinic-pay or patient-pay" }] : [{ icon: Building2, label: "Ship to", value: "Example clinic · Florida" }, { icon: ClipboardCheck, label: "Facility account", value: "Enrollment required before ordering" }, { icon: Package, label: "Office-use item", value: "Testosterone Cypionate" }, { icon: CreditCard, label: "Payment", value: "Separate office-use checkout" }]).map(item => <div key={item.label}><item.icon size={17} aria-hidden="true" /><span>{item.label}<strong>{item.value}</strong></span><Check size={15} aria-hidden="true" /></div>)}</div><div className="rc-order-footer"><span><LockKeyhole size={13} aria-hidden="true" />Preview only. No order is submitted.</span><button type="button" onClick={() => setMode("tracking")}>Preview tracking</button></div></div> : <div className="rc-tracking-preview"><div className="rc-shipment-heading"><span className="rc-tinted-icon"><Package size={23} aria-hidden="true" /></span><div><small>EXAMPLE ORDER · #SL-1048</small><h3>Every step. In sight.</h3></div><span className="rc-status">In transit</span></div><div className="rc-tracking-body"><div className="rc-tracking-list">{[{ icon: Check, title: "Order submitted", detail: "Sent to your pharmacy partner", done: true }, { icon: FlaskConical, title: "Pharmacy preparation", detail: "Reviewed and prepared by the pharmacy", done: true }, { icon: Truck, title: "On the way", detail: "Shipment updates in your workspace", done: true }, { icon: MapPin, title: "Delivery", detail: "Confirmation and follow-up", done: false }].map((item, i) => <div className={i === 2 ? "is-active" : ""} key={item.title} data-complete={item.done}><span><item.icon size={16} aria-hidden="true" /></span><div><strong>{item.title}</strong><small>{item.detail}</small></div>{i < 2 && <Check size={13} aria-hidden="true" />}</div>)}</div><div className="rc-delivery-tile"><Truck size={45} strokeWidth={1} aria-hidden="true" /><strong>{pathway === "503A" ? "Practice to patient." : "Pharmacy to practice."}</strong><p>One connected journey.</p><span><MapPin size={12} aria-hidden="true" />{pathway === "503A" ? "Patient delivery" : "Clinic delivery"}</span></div></div></div>}
          </div>
        </div>
        <div className="rc-app-status"><span><span className="rc-green-dot" />{mode === "catalog" ? "State-aware catalog" : mode === "prescribe" ? "Separate 503A & 503B workflows" : "Pharmacy and shipment updates"}</span><span>Illustrative data · not live availability</span></div>
      </div>
    </div>
    <p className="rc-demo-hint"><span>Try it out</span> Search a formulation, change the state, or follow an order.</p>
  </div>;
}

function NetworkComparison() {
  const [connected, setConnected] = useState(true);
  const logos = [partnerLogos[0], partnerLogos[1], partnerLogos[2], partnerLogos[4]];
  return <div className="rc-comparison" data-connected={connected}>
    <div className="rc-comparison-switch" role="group" aria-label="Compare pharmacy workflows"><button type="button" aria-pressed={!connected} onClick={() => setConnected(false)}>Separate portals</button><button type="button" aria-pressed={connected} onClick={() => setConnected(true)}>With ScriptLinkRx</button></div>
    <div className="rc-network-diagram" aria-hidden="true"><div className="rc-clinic-node"><Building2 size={22} /><span>Your practice</span></div><div className="rc-network-lines"><svg viewBox="0 0 600 210" preserveAspectRatio="none"><path d="M300 0V65M75 150V110Q75 90 95 90H505Q525 90 525 110V150M225 150V90M375 150V90M300 65V90" /></svg>{connected && <div className="rc-network-hub"><Brand compact /></div>}</div><div className="rc-pharmacy-nodes">{logos.map(logo => <div key={logo.name}><span><img src={logo.src} alt="" /></span><small>{connected ? "Connected" : "Separate login"}</small></div>)}</div></div>
    <div className="rc-comparison-outcome" aria-live="polite"><strong>{connected ? "One login. One workflow. More options." : "A new pharmacy. Another portal to manage."}</strong><p>{connected ? "Search, order, and follow pharmacy updates from the same workspace." : "Separate catalogs, account details, and order histories across your pharmacy partners."}</p></div>
  </div>;
}

function CoverageExplorer() {
  const [stateId, setStateId] = useState("FL");
  const state = coverage.states.find(item => item.id === stateId)!;
  const states = coverage.states.filter(item => item.id).slice().sort((a, b) => a.name.localeCompare(b.name));
  return <div className="rc-coverage-explorer"><div className="rc-map"><svg viewBox="-30 55 820 510" role="img" aria-label={`US pharmacy network. ${state.name} selected. Use the state selector to explore coverage.`}>{coverage.states.map(item => <path key={item.name} d={item.path} className={item.id === stateId ? "is-selected" : ""} onClick={() => { if (item.id) setStateId(item.id); }} />)}{coverage.markers.filter(item => ["CA", "TX", "FL", "NY", "IL", "WA"].includes(item.id)).map(item => <g key={item.id} transform={item.transform} aria-hidden="true"><circle r="3" /><text textAnchor="middle" dy="-10">{item.id}</text></g>)}</svg><span className="rc-map-note"><span />Explore the network by state</span></div><div className="rc-state-panel"><label htmlFor="rc-coverage-state">Where do your patients live?</label><div className="rc-coverage-select"><MapPin size={17} aria-hidden="true" /><select id="rc-coverage-state" value={stateId} onChange={event => setStateId(event.target.value)}>{states.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div><div className="rc-state-partners" aria-live="polite"><strong>{state.name}</strong><span>{state.partners.length} licensed pharmacy partners</span><ul>{state.partners.map(name => <li key={name}><span><Pill size={14} aria-hidden="true" /></span>{name}<Check size={14} aria-hidden="true" /></li>)}</ul></div><a href={`${SITE}/pharmacies`}>Check current pharmacy coverage</a><small>Directory updated December 2, 2026. Confirm current licensing and availability in your account.</small></div></div>;
}

const faq = [
  { question: "What does ScriptLinkRx do?", answer: "ScriptLinkRx brings compounding pharmacy sourcing, ordering, e-prescribing, payments, and tracking into one workspace for clinics, med spas, and telehealth practices. You choose from pharmacy partners that serve your patient’s state." },
  { question: "Is ScriptLinkRx a pharmacy?", answer: "ScriptLinkRx provides the ordering platform. Independent pharmacy partners review, prepare, and dispense medications. The treating provider makes prescribing decisions, and each pharmacy is responsible for its own compliance." },
  { question: "What’s the difference between 503A and 503B?", answer: "503A is for an individual patient’s prescription, filled by a state-licensed compounding pharmacy. 503B is for office-use supply from an FDA-registered outsourcing facility, following facility enrollment. Both pathways use one account, with separate carts, checkouts, and records." },
  { question: "Can my clinic or my patient pay?", answer: "Patient-specific ordering supports clinic-pay and patient-pay checkout. You can review the selected pharmacy’s price before placing an order. Office-use orders follow their separate checkout." },
  { question: "How do I know which pharmacies can ship to my patient?", answer: "The catalog uses the patient’s state to show products from pharmacy partners licensed to ship there. Coverage across the network spans all 50 states and DC; the available pharmacy and formulation depend on the destination." },
  { question: "Are compounded medications FDA-approved?", answer: "Compounded medications are not FDA-approved. FDA does not review them for safety, effectiveness, or quality before dispensing. A licensed provider determines whether a compounded preparation is appropriate for a patient, and the dispensing pharmacy reviews the prescription." },
  { question: "How does my practice get started?", answer: "Create an account and complete your practice and prescriber information. Ordering becomes available after account activation. If you’d like to see the workflow first, request a demo with the ScriptLinkRx team." },
];

export function RaycastLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const desktop = window.matchMedia("(min-width: 901px)");
    const close = () => { if (desktop.matches) setMenuOpen(false); };
    window.addEventListener("keydown", escape);
    desktop.addEventListener("change", close);
    return () => { window.removeEventListener("keydown", escape); desktop.removeEventListener("change", close); };
  }, [menuOpen]);

  return <div className="rc-page">
    <a href="#rc-main-content" className="rc-skip" onClick={event => { event.preventDefault(); document.getElementById("rc-main-content")?.focus(); }}>Skip to content</a>
    <header className="rc-header"><div className="rc-container rc-header-inner"><a href="#hero" aria-label="ScriptLinkRx home"><Brand /></a><nav className="rc-desktop-nav" aria-label="Main navigation">{navLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav><div className="rc-header-actions"><VersionMenu value={version} onChange={onVersionChange} /><a className="rc-login" href="?view=login">Log in</a><a className="rc-button rc-button-small" href="?view=register">Get started</a><button ref={menuButton} type="button" className="rc-menu-button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="rc-mobile-menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button></div></div>{menuOpen && <nav className="rc-mobile-nav" id="rc-mobile-menu" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>{navLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}<a href="?view=login">Log in</a><a href="?view=request-demo">Request a demo</a></nav>}</header>

    <div id="rc-main-content" tabIndex={-1}>
      <section className="rc-hero" id="hero" aria-labelledby="rc-hero-title"><div className="rc-hero-aura" aria-hidden="true"><i /><i /><i /></div><div className="rc-container rc-hero-content"><a className="rc-announcement" href="#ordering"><span>503A + 503B</span> Two pathways. One platform.<ChevronRight size={13} aria-hidden="true" /></a><h1 id="rc-hero-title">Your shortcut to<br /><span>simpler pharmacy ordering.</span></h1><p className="rc-hero-description">One workspace for your compounding pharmacy network.<br className="rc-desktop-break" /> Find formulations, prescribe, and track. Get back to your practice.</p><div className="rc-hero-actions"><a className="rc-button" href="?view=register"><Brand compact />Get started</a><a className="rc-button rc-button-secondary" href="?view=request-demo">Book a demo<span className="rc-key" aria-hidden="true">↵</span></a></div><p className="rc-hero-footnote">Built for clinics, med spas, and telehealth practices.</p><ProductWorkspace /></div></section>

      <section className="rc-partners rc-container" aria-labelledby="rc-partners-title"><dl className="rc-stats">{stats.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}{item.suffix && <small>{item.suffix}</small>}</dd></div>)}</dl><p id="rc-partners-title">Independent pharmacies. <span>One connected network.</span></p><ul className="rc-partner-logos">{partnerLogos.map(partner => <li key={partner.name}><img src={partner.src} alt="" width="28" height="28" loading="lazy" decoding="async" />{partner.name}</li>)}<li className="rc-partner-more"><a href="#network">+ {17 - partnerLogos.length} more in the network<ChevronRight size={13} aria-hidden="true" /></a></li></ul></section>

      <section className="rc-benefits rc-container" aria-labelledby="rc-benefits-title"><div className="rc-section-heading"><span className="rc-eyebrow"><Sparkles size={15} aria-hidden="true" />Made for the way you practice</span><h2 id="rc-benefits-title">Less busywork.<br /><span>More room for your practice.</span></h2><p>Pharmacy ordering shouldn’t be a juggling act.<br className="rc-desktop-break" /> Bring the everyday essentials into one place.</p></div><div className="rc-benefit-grid"><article className="rc-benefit-card rc-benefit-wide"><div className="rc-benefit-copy"><span className="rc-feature-icon"><LayoutGrid size={19} aria-hidden="true" /></span><h3>Your network.<br />A single workspace.</h3><p>Explore pharmacy options without moving between portals. See each pharmacy’s price before you place an order.</p></div><div className="rc-floating-catalog" aria-hidden="true"><div className="rc-floating-search"><Search size={16} /><span>What does your patient need?</span><kbd>⌘ K</kbd></div>{demoProducts.slice(0, 3).map((product, i) => <div className="rc-floating-product" key={product.id} style={{ "--rc-row": i } as CSSProperties}><span className="rc-mini-vial"><ProductImage product={product} /></span><span><strong>{product.name}</strong><small>{product.category}</small></span><span className="rc-floating-check"><Check size={14} /></span></div>)}</div></article><article className="rc-benefit-card rc-benefit-state"><div className="rc-state-art" aria-hidden="true"><span className="rc-state-ring" /><span className="rc-state-ring" /><span className="rc-state-ring" /><div><MapPin size={29} /><span>Right state.<br /><strong>Right options.</strong></span></div><span className="rc-state-chip rc-state-chip-one">FL<Check size={12} /></span><span className="rc-state-chip rc-state-chip-two">TX<Check size={12} /></span><span className="rc-state-chip rc-state-chip-three">CA<Check size={12} /></span></div><div className="rc-benefit-copy"><h3>A catalog that knows<br />where your patient is.</h3><p>See formulations from pharmacies licensed to ship to the selected patient’s state.</p></div></article><article className="rc-benefit-card rc-benefit-pay"><div className="rc-benefit-copy"><span className="rc-feature-icon"><CreditCard size={19} aria-hidden="true" /></span><h3>Payment that fits<br />your practice.</h3><p>Choose clinic-pay or patient-pay for patient prescriptions. Keep office-use checkout separate.</p></div><div className="rc-payment-art" aria-hidden="true"><span><Building2 size={19} />Clinic pays<Check size={15} /></span><span><UserRound size={19} />Patient pays<Check size={15} /></span></div></article><article className="rc-benefit-card rc-benefit-wide rc-benefit-tracking"><div className="rc-benefit-copy"><span className="rc-feature-icon"><Truck size={19} aria-hidden="true" /></span><h3>Less “where’s my order?”<br />More “it’s on the way.”</h3><p>Follow pharmacy preparation and shipping updates in your dashboard, through to delivery and follow-up.</p></div><div className="rc-notifications" aria-hidden="true"><div><span><FlaskConical size={18} /></span><p><strong>Pharmacy preparation</strong>Your order is being prepared.</p><small>Example</small></div><div><span><Truck size={18} /></span><p><strong>Your order has shipped</strong>Tracking is ready in your workspace.</p><CheckCheck size={16} /></div><div><span><Bell size={18} /></span><p><strong>Stay one step ahead</strong>Delivery and refill reminders.</p></div></div></article></div></section>

      <section id="ordering" className="rc-ordering rc-container" aria-labelledby="rc-ordering-title"><div className="rc-section-heading"><span className="rc-eyebrow"><Pill size={15} aria-hidden="true" />Two ways to order</span><h2 id="rc-ordering-title">For your patients.<br /><span>And your practice.</span></h2><p>Patient prescriptions and office-use supply.<br className="rc-desktop-break" /> One account, with the right workflow for each.</p></div><div className="rc-pathway-cards"><article className="rc-pathway-card"><div className="rc-pathway-text"><span className="rc-pathway-label">503A<span>Patient-specific</span></span><h3>Personalized care<br />starts here.</h3><p>Order preparations tailored to an individual patient’s prescription through licensed compounding pharmacies.</p><a href="?view=sales-catalog">Explore patient ordering<ChevronRight size={14} aria-hidden="true" /></a></div><div className="rc-pathway-vials"><img src={landingAsset("Product-image-6.png")} loading="lazy" decoding="async" alt="Illustrative glutathione vial" /><img src={landingAsset("Product-image-1.png")} loading="lazy" decoding="async" alt="Illustrative NAD+ vial" /></div><div className="rc-pathway-footer"><UserRound size={15} aria-hidden="true" />Individual prescription<Check size={14} aria-hidden="true" /></div></article><article className="rc-pathway-card rc-office-path"><div className="rc-pathway-text"><span className="rc-pathway-label">503B<span>Office use</span></span><h3>Keep your practice<br />ready for care.</h3><p>Source office-use supply from FDA-registered outsourcing facilities, with separate carts and records.</p><a href="?view=sales-catalog">Explore office-use ordering<ChevronRight size={14} aria-hidden="true" /></a></div><div className="rc-pathway-vials"><img src={officeVial} loading="lazy" decoding="async" alt="Illustrative testosterone cypionate office-use vial" /></div><div className="rc-pathway-footer"><Building2 size={15} aria-hidden="true" />Facility enrollment required<Check size={14} aria-hidden="true" /></div></article></div><p className="rc-formulation-note">Vials are illustrative. Availability depends on the pharmacy, patient state, and ordering requirements.</p></section>

      <section id="how-it-works" className="rc-workflow rc-container" aria-labelledby="rc-workflow-title"><div className="rc-workflow-head"><div className="rc-section-heading rc-heading-left"><span className="rc-eyebrow"><Command size={15} aria-hidden="true" />A simpler everyday workflow</span><h2 id="rc-workflow-title">From first search.<br /><span>To the front door.</span></h2></div><a className="rc-text-link" href="?view=request-demo">See the full workflow in a demo<ChevronRight size={14} aria-hidden="true" /></a></div><ol className="rc-workflow-steps">{[{ icon: Search, title: "Find your formulation", body: "Select your patient’s state and explore eligible pharmacy options." }, { icon: FileCheck2, title: "Build the order", body: "Add the patient and prescriber, review the pharmacy’s price, and complete checkout." }, { icon: FlaskConical, title: "Let the pharmacy take it", body: "Your pharmacy partner reviews the prescription and prepares the medication." }, { icon: Truck, title: "Follow it through", body: "Track shipment, see delivery updates, and keep follow-up in view." }].map((item, i) => <li key={item.title}><div className="rc-step-top"><span className="rc-workflow-icon"><item.icon size={22} aria-hidden="true" /></span><span className="rc-step-key" aria-hidden="true">{i + 1}</span></div><h3>{item.title}</h3><p>{item.body}</p></li>)}</ol></section>

      <section className="rc-comparison-section rc-container" aria-labelledby="rc-comparison-title"><div className="rc-comparison-copy"><span className="rc-eyebrow"><UsersRound size={15} aria-hidden="true" />The power of one</span><h2 id="rc-comparison-title">A network.<br /><span>Without the<br className="rc-desktop-break" /> runaround.</span></h2><p>Give your team more pharmacy options without adding another set of portals to their day.</p><ul><li><Check size={16} aria-hidden="true" />One account for your pharmacy network</li><li><Check size={16} aria-hidden="true" />One place for orders and updates</li><li><Check size={16} aria-hidden="true" />Separate patient and office-use records</li></ul><a href="?view=register" className="rc-button rc-button-secondary">Bring it all together</a></div><NetworkComparison /></section>

      <section id="network" className="rc-coverage rc-container" aria-labelledby="rc-network-title"><div className="rc-section-heading"><span className="rc-eyebrow"><MapPin size={15} aria-hidden="true" />Connected across the country</span><h2 id="rc-network-title">Your practice is local.<br /><span>Your network goes further.</span></h2><p>Pharmacy partners with licenses across all 50 states and DC.<br className="rc-desktop-break" /> Explore the network wherever your patients call home.</p></div><CoverageExplorer /><div className="rc-responsibilities"><ShieldCheck size={23} aria-hidden="true" /><div><h3>Technology connects. Licensed professionals care.</h3><p>ScriptLinkRx is the ordering platform. Your provider prescribes. Independent pharmacy partners review, prepare, and dispense. Compounded medications are not FDA-approved.</p></div><a href={`${SITE}/how-it-works`}>How it works<ChevronRight size={14} aria-hidden="true" /></a></div></section>

      <section className="rc-faq-section rc-container" id="faq" aria-labelledby="rc-faq-title"><div className="rc-faq-intro"><span className="rc-eyebrow"><CircleHelp size={15} aria-hidden="true" />A little more clarity</span><h2 id="rc-faq-title">Good questions.<br /><span>Clear answers.</span></h2><p>Everything else you’re wondering?</p><a href="?view=request-demo" className="rc-text-link">Let’s talk<ChevronRight size={14} aria-hidden="true" /></a></div><div className="rc-faq-list">{faq.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></section>

      <section id="cta" className="rc-closing" aria-labelledby="rc-closing-title"><div className="rc-closing-glow" aria-hidden="true" /><div className="rc-container"><div className="rc-closing-icon"><Brand compact /></div><h2 id="rc-closing-title">Your next order.<br /><span>A better way forward.</span></h2><p>A connected pharmacy network is closer than you think.</p><div className="rc-hero-actions"><a href="?view=register" className="rc-button">Get started with ScriptLinkRx</a><a href="?view=request-demo" className="rc-button rc-button-secondary">Book a demo</a></div><p className="rc-closing-mail">Questions first? <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></p></div></section>
    </div>

    <footer className="rc-footer rc-container"><div className="rc-footer-top"><div><a href="#hero" aria-label="ScriptLinkRx home"><Brand /></a><p>Your compounding pharmacy network.<br />One powerful workspace.</p><p className="rc-footer-legal">ScriptLinkRx is an ordering platform, not a pharmacy or prescriber. Partner pharmacies compound, dispense, and ship. Compounded medications are not FDA-approved.</p></div><div className="rc-footer-links"><div><strong>Platform</strong><a href="#platform">Product preview</a><a href="#ordering">503A & 503B ordering</a><a href="#network">Pharmacy network</a><a href="?view=login">Log in</a></div><div><strong>Get connected</strong><a href="?view=register">Create an account</a><a href="?view=request-demo">Request a demo</a><a href="?view=sales">Partner with us</a><a href={`${SITE}/blog`}>Guides for clinics</a></div></div></div><div className="rc-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy</a><a href={`${SITE}/terms-and-services`}>Terms</a><a href="#hero">Back to top</a></div></div></footer>
  </div>;
}
