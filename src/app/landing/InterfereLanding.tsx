import { useEffect, useRef, useState } from "react";
import { Activity, ArrowRight, Bell, BookOpen, Check, ChevronRight, ClipboardCheck, FlaskConical, Heart, HeartPulse, Inbox, MapPin, Menu, Minus, Package, Plus, Scale, Search, Settings, ShieldCheck, Sparkles, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/newsreader/opsz.css";
import { landingAsset } from "./assets";
import { LandingCoverage, LandingPartners, partnerCount } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import "./LandingInterfere.css";

// Version 9, laid out after interfere.com: a near-black page with a narrow column, tight Inter
// headlines, small white and grey buttons with key hints, a product window on a red-to-blue glow,
// a sentence that lights up word by word, and copy on the left with a product figure running off
// the right. Sections and copy follow the live scriptlinkrx.com (fetched 4 December 2026),
// including its FAQ; names and order numbers inside the product figures are fictional.

const SITE = "https://scriptlinkrx.com";

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Pharmacies", href: "#our-partners" },
  { label: "Quality", href: "#quality" },
  { label: "Solutions", href: "#solutions" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { label: "Partner pharmacies", value: String(partnerCount) },
  { label: "Patient prescriptions", value: "503A" },
  { label: "Office-use supply", value: "503B" },
  { label: "Connected platform", value: "1" },
];

// The sentence under the logos. Words marked `chip` sit on a tile; `accent` ones turn blue.
const statement: { text: string; chip?: boolean; accent?: boolean }[] = [
  { text: "ScriptLinkRx" }, { text: "finds", chip: true }, { text: "a pharmacy licensed in your patient’s state," },
  { text: "routes", chip: true }, { text: "the prescription," }, { text: "and" },
  { text: "tracks", chip: true, accent: true }, { text: "every order from first click to refill." },
];

const sourcing = [
  { tag: "503A", title: "Personalized prescriptions for individual patients", body: "Compounded medications tailored to each patient’s prescription.", link: "Explore 503A ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
  { tag: "503B", title: "Office-use products for your practice", body: "Source medications for in-office care through our pharmacy network.", link: "Explore 503B office use", href: `${SITE}/solutions/503b-office-use-ordering` },
  { tag: "1 account", title: "Separate carts, one account", body: "Patient prescriptions and office-use orders are kept in separate carts and records.", link: "See how ordering works", href: "#how-it-works" },
];

const oldWay = [`${partnerCount} pharmacies`, `${partnerCount} logins`, `${partnerCount} workflows`, "Multiple vendors", "High overhead"];
const newWay = [`${partnerCount} pharmacies`, "1 login", "1 workflow", "1 platform", "Lower overhead"];

const journey = [
  { icon: UserRound, title: "Spot the need", body: "A patient needs a custom formula, strength, or delivery method you can’t stock. With ScriptLinkRx, you say yes anyway.", column: "Draft" },
  { icon: ClipboardCheck, title: "Submit in clicks", body: "Build the order in the portal — prescriber, patient, product — and send it in under a minute. No paperwork, no faxes.", column: "Submitted" },
  { icon: FlaskConical, title: "The pharmacy compounds it", body: "Your order routes to a partner pharmacy licensed in the patient’s state, which compounds and dispenses it.", column: "Compounding" },
  { icon: Truck, title: "Track every mile", body: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically.", column: "In transit" },
  { icon: Bell, title: "Follow-up handled", body: "Delivery confirmations and refill reminders go out on their own.", column: "Delivered" },
];

// Fictional orders for the board, by column.
const board = [
  [{ id: 4826, name: "Sermorelin", tag: "503A", note: "Draft · patient selected" }],
  [{ id: 4825, name: "Tri-Mix", tag: "503A", note: "Sent to pharmacy partner" }, { id: 4824, name: "Glutathione", tag: "503B", note: "Office use · clinic-pay" }],
  [{ id: 4823, name: "Testosterone Cypionate", tag: "503B", note: "Compounded by the pharmacy" }],
  [{ id: 4822, name: "Nandrolone Decanoate", tag: "503A", note: "Tracking pushed to dashboard" }, { id: 4821, name: "NAD+ Injection", tag: "503A", note: "Out for delivery" }],
  [{ id: 4819, name: "NAD+ Injection", tag: "503A", note: "Refill reminder scheduled" }, { id: 4818, name: "Tri-Mix", tag: "503A", note: "Delivery confirmed" }, { id: 4816, name: "Glutathione", tag: "503B", note: "Delivery confirmed" }],
];

const reasons = [
  "Every order is filled by an independently licensed pharmacy or outsourcing facility",
  "The catalog only shows products from pharmacies licensed to ship to your patient’s state",
  "Each pharmacy’s price is shown before you place the order",
  "Patient prescriptions and office-use orders are kept in separate carts and records",
  "A wide range of dosage forms, prepared to each patient’s prescription",
];

const catalogRows = [
  { product: "NAD+ Injection", pharmacy: "Pharmacy R", form: "Injectable" },
  { product: "NAD+ Injection", pharmacy: "Pharmacy A", form: "Injectable" },
  { product: "Glutathione", pharmacy: "Pharmacy S", form: "Injectable" },
  { product: "Testosterone Cypionate", pharmacy: "Pharmacy R", form: "Injectable" },
  { product: "Sermorelin", pharmacy: "Pharmacy B", form: "Injectable" },
];

const specialties = [
  { icon: Activity, title: "Hormone Therapy", body: "Injectable, topical and oral preparations ordered by hormone therapy practices.", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { icon: Scale, title: "Weight Management", body: "Patient-specific prescriptions for medically supervised programs.", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { icon: Heart, title: "Sexual Health", body: "Patient-specific preparations ordered by sexual health practices.", href: `${SITE}/blog#sexual-wellness` },
  { icon: Sparkles, title: "Hair & Skin", body: "Topical and oral formulations ordered by dermatology and aesthetic practices.", href: `${SITE}/blog#skin-aesthetics` },
  { icon: HeartPulse, title: "General Health & Wellness", body: "Topical, oral and injectable preparations ordered by wellness practices.", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

const stats = [
  { value: `${partnerCount}+`, label: "Pharmacies", body: "Empower your pharmacy to grow and serve more patients with our all-in-one compounding platform." },
  { value: "5,000+", label: "Product SKUs", body: "Access thousands of compounding formulas and customizable options to meet diverse patient needs." },
  { value: "1,250+", label: "Clinics", body: "Partner with clinics nationwide and expand access to personalized compounding care." },
  { value: "50", label: "Nationwide access", body: "Order from pharmacies licensed across all 50 states and DC—wherever your patients are." },
];

const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { q: "What are compounded medications?", a: "Compounded medications are custom preparations made by a state-licensed 503A compounding pharmacy for an identified patient’s prescription, or in batches by an FDA-registered 503B outsourcing facility for clinic office use. Clinics prescribe compounded medications such as glutathione, peptides, hormone preparations and other formulations when an approved drug does not meet a specific patient’s documented clinical need. Compounded medications are not FDA-approved." },
  { q: "How does a compounding medications ordering platform work for clinics?", a: "A compounding medications ordering platform brings multiple partner 503A compounding pharmacies and 503B outsourcing facilities into one catalog for a practice. On ScriptLinkRx, the clinic selects the patient to view preparations offered by pharmacies licensed in that patient’s state, a licensed prescriber signs the prescription, payment is handled by clinic-pay or patient-pay checkout, and the clinic tracks fulfillment and refills in one place." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
];

const footerGroups = [
  { label: "Categories", links: specialties.map(item => ({ label: item.title, href: item.href })) },
  { label: "Solutions", links: [
    { label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
    { label: "TRT sourcing", href: `${SITE}/solutions/trt-compounding-pharmacy` }, { label: "Peptide sourcing", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
    { label: "GLP-1 ordering", href: `${SITE}/solutions/glp-1-compounding-pharmacy` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
    { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  ] },
  { label: "Main", links: [
    { label: "Homepage", href: "#hero" }, { label: "How it works", href: "#how-it-works" }, { label: "Request a demo", href: "?view=request-demo" }, { label: "View Catalog", href: "?view=sales-catalog" },
    { label: "Partner pharmacies", href: "#our-partners" }, { label: "Coverage by state", href: "#coverage-map" }, { label: "Blog", href: `${SITE}/blog` }, { label: "About", href: `${SITE}/about` },
  ] },
  { label: "Learn", links: [
    { label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` },
    { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }, { label: "Compounded glutathione", href: `${SITE}/blog/compounded-glutathione` },
  ] },
  { label: "Legal", links: [{ label: "Privacy Policy", href: `${SITE}/privacy-policy` }, { label: "Terms and Services", href: `${SITE}/terms-and-services` }] },
];

function Brand() {
  return <><img alt="" width="27" height="22" src={landingAsset("new_logo.svg")} /><span>Scriptlinkrx</span></>;
}

// The hero's product window: one order, its details on the left and its activity on the right. Decorative.
function OrderWindow() {
  const fields = [["Type", "503A · patient-specific"], ["Patient state", "TX"], ["Prescription", "Signed by prescriber"], ["Pharmacy", "Pharmacy R"], ["Status", "In transit"], ["Payment", "Clinic-pay"]];
  const times = [["Submitted", "36 minutes ago"], ["Latest update", "Just now"], ["Refill reminder", "Scheduled"]];
  return <div className="ix-app" aria-hidden="true">
    <div className="ix-app-rail">
      <img alt="" width="18" height="15" src={landingAsset("new_logo.svg")} />
      {[Search, Inbox, BookOpen, Package, Truck, MapPin, Settings].map((Icon, index) => <i key={index} data-on={index === 1}><Icon size={14} strokeWidth={1.7} /></i>)}
    </div>
    <div className="ix-app-body">
      <div className="ix-app-bar"><Inbox size={13} strokeWidth={1.7} /><span>Orders</span><b>NAD+ Injection · patient-specific</b><em>LW</em></div>
      <div className="ix-app-split">
        <div className="ix-app-detail">
          <div className="ix-app-icon"><FlaskConical size={18} strokeWidth={1.7} /></div>
          <small>#4821</small>
          <p className="ix-app-title">NAD+ Injection · patient-specific</p>
          <p className="ix-app-sub">A patient-specific prescription, routed to a partner pharmacy licensed in the patient’s state.</p>
          <dl>{fields.map(([key, value]) => <div key={key}><dt>{key}</dt><dd data-state={key === "Status" || undefined}>{value}</dd></div>)}</dl>
          <dl className="ix-app-times">{times.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
          <p className="ix-app-stat"><span>States covered</span>50 + DC</p>
        </div>
        <div className="ix-app-feed">
          <div className="ix-app-tabs"><span data-on="true">Activity</span><span>Tracking</span><span>Documents</span></div>
          <ol>
            <li><p className="ix-app-meta">Order submitted<i>·</i>36 min ago</p><p>Prescriber, patient and product sent from the portal in under a minute. No paperwork, no faxes.</p></li>
            <li><p className="ix-app-meta">Status updated to <b>Routing</b><i>·</i>36 min ago</p></li>
            <li>
              <p className="ix-app-meta">Pharmacy match<i>·</i>35 min ago</p>
              <p>The catalog only shows pharmacies licensed to ship to the patient’s state. Each price is shown before the order is placed.</p>
              <div className="ix-app-code">
                <p><MapPin size={12} strokeWidth={1.8} />Licensed in TX<span>3 of 5</span></p>
                <pre>
                  <span><i>1</i>Pharmacy A    licensed in TX    price shown</span>
                  <span><i>2</i>Pharmacy B    licensed in TX    price shown</span>
                  <span data-diff="minus"><i>3</i>Pharmacy P    not licensed in TX    hidden</span>
                  <span data-diff="plus"><i>4</i>Pharmacy R    licensed in TX    selected</span>
                  <span data-diff="minus"><i>5</i>Pharmacy S    not licensed in TX    hidden</span>
                </pre>
              </div>
            </li>
            <li><p className="ix-app-meta">Status updated to <b>Compounding</b><i>·</i>31 min ago</p></li>
            <li><p className="ix-app-meta">Shipped<i>·</i>Just now</p><p>Shipped straight to the patient, with live tracking pushed to your dashboard automatically.</p></li>
          </ol>
        </div>
      </div>
    </div>
  </div>;
}

const STEP_MS = 4800;

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function InterfereLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [lit, setLit] = useState(false);
  const journeyRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const loginRef = useRef<HTMLAnchorElement>(null);
  const registerRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const wide = window.matchMedia("(min-width: 900px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", close);
    wide.addEventListener("change", closeWide);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", closeWide); };
  }, [menuOpen]);

  // The key hints in the header work: L opens the login screen and G the registration screen.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return;
      if ((event.target as Element).closest?.("input, select, textarea, [contenteditable], [role='menu']")) return;
      if (event.key === "l") loginRef.current?.click();
      else if (event.key === "g") registerRef.current?.click();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // The statement lights up word by word the first time it scrolls into view.
  useEffect(() => {
    const element = statementRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setLit(true); observer.disconnect(); } }, { threshold: .6 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // The journey advances on its own while it is on screen and nobody is pointing at it.
  useEffect(() => {
    const element = journeyRef.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: .3 });
    observer.observe(element);
    let waited = 0;
    const timer = window.setInterval(() => {
      if (!visible || motion.matches || document.hidden || element.matches(":hover, :focus-within")) return;
      waited += 400;
      if (waited >= STEP_MS) { waited = 0; setStep(value => (value + 1) % journey.length); }
    }, 400);
    const reset = () => { waited = 0; };
    element.addEventListener("ix:reset", reset);
    return () => { clearInterval(timer); observer.disconnect(); element.removeEventListener("ix:reset", reset); };
  }, []);

  const selectStep = (index: number) => { setStep(index); journeyRef.current?.dispatchEvent(new Event("ix:reset")); };

  return <>
    <header className="ix-header" data-open={menuOpen}>
      <div className="ix-header-row">
        <a className="ix-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home"><Brand /></a>
        <nav className="ix-nav" aria-label="Main navigation">
          {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="ix-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a ref={loginRef} className="ix-button ix-button-ghost ix-login" href="?view=login" aria-keyshortcuts="l">Log in<kbd aria-hidden="true">L</kbd></a>
          <a ref={registerRef} className="ix-button ix-button-quiet ix-register" href="?view=register" aria-keyshortcuts="g">Get started<kbd aria-hidden="true">G</kbd></a>
          <button type="button" className="ix-burger" aria-expanded={menuOpen} aria-controls="ix-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="ix-mobile-navigation" className="ix-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}<ChevronRight size={15} strokeWidth={1.6} aria-hidden="true" /></a>)}
        <div>
          <a className="ix-button ix-button-quiet" href="?view=login">Log in</a>
          <a className="ix-button" href="?view=register">Get started</a>
        </div>
      </nav>}
    </header>

    <section id="hero" className="ix-hero" aria-labelledby="ix-hero-title">
      <div className="ix-hero-copy">
        <h1 id="ix-hero-title">Your compounding pharmacy network. <span>503A &amp; 503B. One platform.</span></h1>
        <div>
          <p>Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering and live tracking for clinics, med spas and telehealth practices.</p>
          <div className="ix-actions">
            <a className="ix-button ix-button-quiet" href="?view=request-demo">Request a demo</a>
            <a className="ix-button" href="?view=register">Get started</a>
          </div>
        </div>
      </div>
      <div className="ix-stage"><OrderWindow /></div>
    </section>

    <div className="ix-trust">
      <LandingPartners />
      <dl className="ix-facts">
        {facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
      </dl>
    </div>

    <section id="solutions" className="ix-section" aria-labelledby="ix-statement">
      <p id="ix-statement" ref={statementRef} className="ix-statement" data-lit={lit} aria-label={statement.map(part => part.text).join(" ")}>
        {statement.flatMap((part, partIndex) => part.chip
          ? [<span key={partIndex} aria-hidden="true" className="ix-word ix-chip" data-accent={part.accent || undefined} style={{ transitionDelay: `${partIndex * 260}ms` }}>{part.text}</span>, " "]
          : [<span key={partIndex} aria-hidden="true" className="ix-word" style={{ transitionDelay: `${partIndex * 260}ms` }}>{part.text}</span>, " "])}
      </p>
      <div className="ix-cards">
        {sourcing.map((item, index) => <article key={item.tag}>
          <div className="ix-figure" data-figure={index} aria-hidden="true">
            <span className="ix-tag">{item.tag}</span>
            {index === 0 && <div className="ix-mini"><p><UserRound size={12} strokeWidth={1.8} />Patient · TX</p><i /><i /><p className="ix-mini-ok"><Check size={12} strokeWidth={2.2} />Prescription signed</p></div>}
            {index === 1 && <div className="ix-mini"><p><Package size={12} strokeWidth={1.8} />Office-use stock</p><i /><i /><p className="ix-mini-ok"><Check size={12} strokeWidth={2.2} />Shipped to practice</p></div>}
            {index === 2 && <div className="ix-mini ix-mini-carts"><p>503A cart<b>2</b></p><p>503B cart<b>1</b></p></div>}
          </div>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          <a className="ix-link" href={item.href}>{item.link}<ChevronRight size={13} strokeWidth={1.8} aria-hidden="true" /></a>
        </article>)}
      </div>
    </section>

    <section className="ix-section ix-section-tight" aria-labelledby="ix-versus-title">
      <div className="ix-panel">
        <h2 id="ix-versus-title" className="ix-visually-hidden">The old way and the ScriptLinkRx way</h2>
        <div className="ix-versus" data-side="old">
          <p className="ix-eyebrow">The old way</p>
          <p className="ix-serif">Complex. Costly. Hard to scale.</p>
          <ul>{oldWay.map(item => <li key={item}><Minus size={13} strokeWidth={2} aria-hidden="true" />{item}</li>)}</ul>
        </div>
        <span className="ix-vs" aria-hidden="true">vs</span>
        <div className="ix-versus" data-side="new">
          <p className="ix-eyebrow">The ScriptLinkRx way</p>
          <p className="ix-serif">Simple. Unified. Built for growth.</p>
          <ul>{newWay.map(item => <li key={item}><Check size={13} strokeWidth={2.2} aria-hidden="true" />{item}</li>)}</ul>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="ix-section ix-feature" aria-labelledby="ix-journey-title" ref={journeyRef}>
      <div className="ix-feature-copy">
        <h2 id="ix-journey-title">From your practice to your patient’s door</h2>
        <p>One connected journey. Every step in view.</p>
        <p className="ix-list-title">Your order journey</p>
        <ol className="ix-steps">
          {journey.map((item, index) => <li key={item.title}>
            <button type="button" aria-pressed={index === step} onClick={() => selectStep(index)}>
              <span><item.icon size={14} strokeWidth={1.7} aria-hidden="true" />{item.title}<small aria-hidden="true">{String(index + 1).padStart(2, "0")}</small></span>
              <em>{item.body}</em>
            </button>
          </li>)}
        </ol>
        <a className="ix-link" href="?view=request-demo">See it in action<ChevronRight size={13} strokeWidth={1.8} aria-hidden="true" /></a>
      </div>
      <div className="ix-feature-figure" aria-hidden="true">
        <div className="ix-window">
          <div className="ix-window-bar"><Inbox size={13} strokeWidth={1.7} />Orders</div>
          <div className="ix-board" style={{ transform: `translateX(calc(${-Math.max(0, step - 1)} * var(--ix-col)))` }}>
            {board.map((cards, column) => <div key={column} className="ix-board-col" data-on={column === step}>
              <p><i />{journey[column].column}<b>{cards.length}</b></p>
              {cards.map(card => <div key={card.id} className="ix-board-card">
                <small>#{card.id}<span>{card.tag}</span></small>
                <strong>{card.name}</strong>
                <em>{card.note}</em>
              </div>)}
            </div>)}
          </div>
        </div>
      </div>
    </section>

    <section id="quality" className="ix-section ix-feature" aria-labelledby="ix-quality-title">
      <div className="ix-feature-copy">
        <h2 id="ix-quality-title">Licensed pharmacies, in the dosage forms your patients need</h2>
        <p>ScriptLinkRx does not compound or dispense medications. Every prescription is dispensed by an independently licensed pharmacy or outsourcing facility on the network.</p>
        <p className="ix-list-title">Why clinics choose us</p>
        <ul className="ix-reasons">{reasons.map(reason => <li key={reason}><Check size={13} strokeWidth={2.2} aria-hidden="true" />{reason}</li>)}</ul>
        <a className="ix-link" href="#our-partners">Explore our pharmacies<ChevronRight size={13} strokeWidth={1.8} aria-hidden="true" /></a>
      </div>
      <div className="ix-feature-figure" aria-hidden="true">
        <div className="ix-window">
          <div className="ix-window-bar"><BookOpen size={13} strokeWidth={1.7} />Catalog<span><MapPin size={12} strokeWidth={1.8} />Patient state: TX</span></div>
          <div className="ix-catalog">
            <div className="ix-catalog-carts"><span data-on="true">503A cart · patient</span><span>503B cart · office use</span></div>
            <div className="ix-catalog-head"><span>Product</span><span>Pharmacy</span><span>Form</span><span>License</span><span>Price</span></div>
            {catalogRows.map((row, index) => <div key={index} className="ix-catalog-row">
              <strong>{row.product}</strong><span>{row.pharmacy}</span><span>{row.form}</span>
              <span className="ix-ok"><ShieldCheck size={12} strokeWidth={1.8} />TX</span>
              <span className="ix-price"><i style={{ width: `${34 + (index * 11) % 22}px` }} /><b><Plus size={12} strokeWidth={2} /></b></span>
            </div>)}
            <p className="ix-catalog-note"><Minus size={12} strokeWidth={2} />Products from pharmacies not licensed in TX are hidden</p>
          </div>
        </div>
      </div>
    </section>

    <section id="specialty-services" className="ix-section" aria-labelledby="ix-specialty-title">
      <h2 id="ix-specialty-title" className="ix-heading">Compounded medication ordering for a wide range of specialties</h2>
      <ul className="ix-specialties">
        {specialties.map(item => <li key={item.title}>
          <a href={item.href}>
            <item.icon size={16} strokeWidth={1.6} aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </a>
        </li>)}
      </ul>
    </section>

    <div className="ix-coverage"><LandingCoverage /></div>

    <section id="stats" className="ix-section ix-section-tight" aria-labelledby="ix-stats-title">
      <div className="ix-strip">
        <div>
          <h2 id="ix-stats-title">Platform network <span>at a glance.</span></h2>
          <a className="ix-link" href="#coverage-map">See coverage by state<ChevronRight size={13} strokeWidth={1.8} aria-hidden="true" /></a>
        </div>
        <dl>
          {stats.map(stat => <div key={stat.label}>
            <dd>{stat.value}</dd>
            <dt>{stat.label}<small>{stat.body}</small></dt>
          </div>)}
        </dl>
      </div>
    </section>

    <section id="faq" className="ix-section ix-faq" aria-labelledby="ix-faq-title">
      <div>
        <h2 id="ix-faq-title" className="ix-heading">Questions clinics ask</h2>
        <p>Frequently asked questions about ScriptLinkRx.</p>
        <a className="ix-link" href="?view=request-demo">Ask us in a demo<ChevronRight size={13} strokeWidth={1.8} aria-hidden="true" /></a>
      </div>
      <div className="ix-faq-list">
        {faqs.map((item, index) => <details key={item.q} name="ix-faq" open={index === 0}>
          <summary>{item.q}<Plus size={15} strokeWidth={1.7} aria-hidden="true" /></summary>
          <p>{item.a}</p>
        </details>)}
      </div>
    </section>

    <section id="cta" className="ix-closing" aria-labelledby="ix-cta-title">
      <h2 id="ix-cta-title">Ready to simplify pharmacy fulfillment?</h2>
      <p>Discover how ScriptLinkRx can help your clinic streamline operations and expand treatment offerings.</p>
      <div className="ix-actions">
        <a className="ix-button ix-button-quiet" href="?view=register">Get started</a>
        <a className="ix-button" href="?view=request-demo">Request Demo<ArrowRight size={13} strokeWidth={2} aria-hidden="true" /></a>
      </div>
    </section>

    <footer id="footer" className="ix-footer">
      <p className="ix-footer-lede">A 503A and 503B compounding pharmacy network for clinics, med spas and telehealth practices—one platform for ordering, e-prescribing and tracking.</p>
      <div className="ix-footer-top">
        {footerGroups.map(group => <div key={group.label}>
          <h2>{group.label}</h2>
          <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
        </div>)}
      </div>
      <div className="ix-footer-bottom">
        <p>© 2026 <a href={SITE}>ScriptLinkRx</a>. All rights reserved.</p>
        <p>ScriptLinkRx does not compound or dispense medications. Compounded medications are not FDA-approved.</p>
        <a className="ix-footer-badge" href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer"><ShieldCheck size={13} strokeWidth={1.6} aria-hidden="true" />LegitScript certified</a>
      </div>
      <div className="ix-wordmark" aria-hidden="true"><Brand /></div>
    </footer>
  </>;
}
