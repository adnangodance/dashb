import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, Link2, Menu, Plus, Stethoscope, Truck, UserRound, X } from "lucide-react";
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
import "./LandingNeon.css";

// Laid out after neon.com as seen on 7 December 2026: a black page, Inter at weight 400 with tight
// tracking, mono uppercase labels behind a small triangle, ghost section numbers, statements whose
// second half fades to grey, pale mint bands with highlighted phrases, and small terminal-style
// mock-ups in place of pictures. Copy and figures follow the live scriptlinkrx.com. Patients, order
// numbers and activity inside the mock-ups are fictional; no prices are shown.
const SITE = "https://scriptlinkrx.com";
const NETWORK = 17;

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Routing", href: "#routing" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Network", href: "#network" },
  { label: "FAQ", href: "#faq" },
];

// Licensed-partner counts come from the bundled directory snapshot, the same data as the coverage map.
const byId = new Map(coverage.states.filter(state => state.id).map(state => [state.id, state]));
const routeStates = ["TX", "FL", "NY", "CA", "CO", "WA"].map(id => byId.get(id)).filter((state): state is (typeof coverage.states)[number] => Boolean(state));

// Tile-grid map of the 50 states: [id, column, row]. The snapshot has no entry for DC, so it has no tile.
const tiles: [string, number, number][] = [
  ["AK", 0, 0], ["ME", 10, 0], ["VT", 9, 1], ["NH", 10, 1],
  ["WA", 0, 2], ["ID", 1, 2], ["MT", 2, 2], ["ND", 3, 2], ["MN", 4, 2], ["IL", 5, 2], ["WI", 6, 2], ["MI", 7, 2], ["NY", 8, 2], ["RI", 9, 2], ["MA", 10, 2],
  ["OR", 0, 3], ["NV", 1, 3], ["WY", 2, 3], ["SD", 3, 3], ["IA", 4, 3], ["IN", 5, 3], ["OH", 6, 3], ["PA", 7, 3], ["NJ", 8, 3], ["CT", 9, 3],
  ["CA", 0, 4], ["UT", 1, 4], ["CO", 2, 4], ["NE", 3, 4], ["MO", 4, 4], ["KY", 5, 4], ["WV", 6, 4], ["VA", 7, 4], ["MD", 8, 4], ["DE", 9, 4],
  ["AZ", 1, 5], ["NM", 2, 5], ["KS", 3, 5], ["AR", 4, 5], ["TN", 5, 5], ["NC", 6, 5], ["SC", 7, 5],
  ["OK", 3, 6], ["LA", 4, 6], ["MS", 5, 6], ["AL", 6, 6], ["GA", 7, 6],
  ["HI", 0, 7], ["TX", 3, 7], ["FL", 8, 7],
];
const tileState = (id: string) => byId.get(id);

const steps = [
  { title: "Spot the need", status: "Order drafted", text: "A patient needs a custom formula, strength or delivery method you can’t stock." },
  { title: "Submit in clicks", status: "Signed and sent", text: "Build the order in the portal with prescriber, patient and product, and send it in under a minute. No paperwork, no faxes." },
  { title: "The pharmacy compounds it", status: "Compounding", text: "The order routes to a partner pharmacy licensed in the patient’s state." },
  { title: "Track every mile", status: "Shipped", text: "Shipped to the clinic or straight to the patient, with live tracking pushed to your dashboard." },
  { title: "Follow-up handled", status: "Delivered", text: "Delivery confirmations and refill reminders go out automatically." },
];

const compare = [
  ["Pharmacies", "17", "17"], ["Logins", "17", "1"], ["Workflows", "17", "1"], ["Platforms", "Multiple vendors", "1"], ["Overhead", "High", "Lower"],
];

const specialties = [
  { title: "Hormone Therapy", text: "Injectable, topical and oral preparations.", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { title: "Weight Management", text: "Patient-specific prescriptions for medically supervised programs.", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { title: "Sexual Health", text: "Patient-specific preparations.", href: `${SITE}/blog#sexual-wellness` },
  { title: "Hair & Skin", text: "Topical and oral formulations for dermatology and aesthetic practices.", href: `${SITE}/blog#skin-aesthetics` },
  { title: "General Health & Wellness", text: "Topical, oral and injectable preparations.", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

const reasons = [
  { title: "Priced up front", text: "Each pharmacy’s price is shown before the order is placed." },
  { title: "Filtered by state", text: "The catalog only shows products from pharmacies licensed to ship to the patient’s state." },
  { title: "Two separate carts", text: "Patient prescriptions and office-use orders are kept in separate carts and records." },
  { title: "Licensed fulfilment", text: "Every order is filled by an independently licensed pharmacy or outsourcing facility." },
];

const faqGroups = [
  { label: "Platform", items: [
    { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
    { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
    { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
  ] },
  { label: "Ordering", items: [
    { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
    { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
    { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  ] },
  { label: "Compliance", items: [
    { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
    { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
  ] },
];

const footerGroups = [
  { label: "Product", links: [{ label: "Platform", href: "#platform" }, { label: "Routing by state", href: "#routing" }, { label: "How it works", href: "#how-it-works" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#network" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "Compounded medications", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

// Hero backdrop: clusters of thin vertical bars, placed by a fixed table so the picture never shifts.
const clusters = [
  [3, 8, 8, 18, 2], [13, 2, 7, 14, 1], [25, 6, 12, 18, 0], [40, 0, 9, 26, 1], [46, 14, 15, 20, 0], [61, 4, 9, 30, 0], [69, 12, 13, 20, 2], [80, 2, 9, 26, 0], [88, 16, 10, 20, 1],
  [32, 25, 13, 10, 0], [57, 36, 6, 10, 2], [63, 32, 14, 26, 0], [58, 2, 1.2, 36, 3], [76, 40, 15, 22, 0], [91, 42, 7, 18, 2], [72, 62, 12, 14, 1], [18, 20, 8, 12, 1],
];

function Label({ children }: { children: ReactNode }) {
  return <p className="ne-label"><i aria-hidden="true" />{children}</p>;
}

// Section opener as on neon.com: label and ghost number on the left, a statement on the right
// whose first sentence is white and whose remainder is grey.
function Head({ id, number, label, lead, children }: { id: string; number: string; label: string; lead: string; children: ReactNode }) {
  return <div className="ne-head">
    <div><Label>{label}</Label><span className="ne-ghost" aria-hidden="true">{number}</span></div>
    <h2 id={id}>{lead} <span>{children}</span></h2>
  </div>;
}

function BlockTitle({ lines, sub }: { lines: string[]; sub: string }) {
  return <div className="ne-block-title"><h3>{lines.map(line => <span key={line}>{line}</span>)}</h3><p>{sub}</p></div>;
}

function Bar({ value, cells = 20 }: { value: number; cells?: number }) {
  return <span className="ne-bar" aria-hidden="true">{Array.from({ length: cells }, (_, index) => <i key={index} data-on={index < Math.round(value * cells)} />)}</span>;
}

export function NeonLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [routeId, setRouteId] = useState(routeStates[0]?.id ?? "");
  const [payer, setPayer] = useState<"clinic" | "patient">("clinic");
  const [step, setStep] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [mapId, setMapId] = useState("TX");
  const route = routeStates.find(state => state.id === routeId) ?? routeStates[0];
  const routeCount = route?.partners.length ?? 0;
  const mapState = tileState(mapId);
  const texasCount = byId.get("TX")?.partners.length ?? 0;

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 961px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  // The order walk-through advances by itself until someone picks a step; never for reduced motion.
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setStep(value => (value + 1) % steps.length), 3200);
    return () => window.clearInterval(timer);
  }, [autoplay]);

  return <>
    <a className="ne-banner" href="#network"><span>17 partner pharmacies, licensed across all 50 states: see coverage by state</span><ArrowRight size={12} aria-hidden="true" /></a>
    <header className="ne-header">
      <div className="ne-header-row">
        <a className="ne-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /><span>ScriptLinkRx</span></a>
        <nav className="ne-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="ne-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="ne-button ne-button-line ne-button-small ne-login" href="?view=login">Log in</a>
          <a className="ne-button ne-button-small ne-start" href="?view=register">Get started</a>
          <button ref={menuButton} className="ne-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="ne-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="ne-mobile-nav" className="ne-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="ne-button" href="?view=register">Get started</a>
        <a className="ne-button ne-button-line" href="?view=request-demo">Request a demo</a>
      </nav>}
    </header>

    <section id="hero" className="ne-hero" aria-labelledby="ne-hero-title">
      <div className="ne-hero-art" aria-hidden="true">{clusters.map(([left, top, width, height, tone], index) => <i key={index} data-tone={tone} style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%`, animationDelay: `${(index % 5) * -1.3}s` }} />)}</div>
      <div className="ne-container ne-hero-grid">
        <div className="ne-hero-copy">
          <Label>503A &amp; 503B · One platform</Label>
          <h1 id="ne-hero-title">Your compounding pharmacy network, ordered from <em>one account</em>.</h1>
          <p>Order from 503A and 503B compounding pharmacies licensed in all 50 states, with prescribing, payment and tracking in one place.</p>
          <div className="ne-actions"><a className="ne-button" href="?view=register">Get started</a><a className="ne-button ne-button-line" href="?view=request-demo">Request a demo</a></div>
        </div>
        <div className="ne-window ne-shot" aria-hidden="true">
          <header><span>ORD-4212</span><em>Illustrative order</em></header>
          <dl>
            <div><dt>Product</dt><dd>Testosterone Cypionate</dd></div>
            <div><dt>Patient</dt><dd>Example Patient · TX</dd></div>
            <div><dt>Type</dt><dd>503A · patient-specific</dd></div>
            <div><dt>Network</dt><dd><b>{texasCount}</b> partners licensed in TX</dd></div>
          </dl>
          <div className="ne-window-bar"><Bar value={0.6} /><span>60%</span></div>
          <ul className="ne-checks">
            <li data-state="done">Signed by the prescriber</li>
            <li data-state="done">Pharmacy review</li>
            <li data-state="now">Compounding</li>
            <li data-state="todo">Shipped with live tracking</li>
          </ul>
        </div>
      </div>
      <div className="ne-container">
        <div className="ne-logos" aria-label="Partner pharmacies">
          <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" />{item.name}</li>)}</ul>
        </div>
        <p className="ne-note">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section id="platform" className="ne-section ne-container" aria-labelledby="ne-platform-title">
      <Head id="ne-platform-title" number="01" label="One account" lead="Not just a catalog.">ScriptLinkRx is the whole order: catalog, e‑prescribing, checkout, tracking and records for 503A and 503B.</Head>
      <div className="ne-stairs">
        <article>
          <p><strong>Catalog.</strong> Only products from pharmacies licensed to ship to the patient’s state.</p>
          <div className="ne-mock ne-mock-grid" aria-hidden="true">
            <small><i />Patient state · TX</small>
            <div>{Array.from({ length: 96 }, (_, index) => <i key={index} data-on={(index * 7 + Math.floor(index / 12) * 5) % 9 < 4} />)}</div>
            <footer><span data-on="true">Can ship</span><span>Hidden</span></footer>
          </div>
        </article>
        <article>
          <p><strong>E‑prescribing.</strong> Every prescription is signed by a licensed prescriber for an identified patient.</p>
          <div className="ne-mock ne-mock-form" aria-hidden="true">
            <b>New prescription</b>
            <label>Patient<span>Example Patient · TX</span></label>
            <label>Medication<span>Sermorelin</span></label>
            <label>Prescriber<span><Check size={13} />Signed</span></label>
          </div>
        </article>
        <article>
          <p><strong>Checkout.</strong> Pay as the clinic, or send the patient a secure payment link.</p>
          <div className="ne-mock ne-mock-pay">
            <div role="group" aria-label="Who pays">
              <button type="button" aria-pressed={payer === "clinic"} onClick={() => setPayer("clinic")}>Clinic pays</button>
              <button type="button" aria-pressed={payer === "patient"} onClick={() => setPayer("patient")}>Patient pays</button>
            </div>
            <p aria-live="polite">{payer === "clinic" ? <><Building2 size={14} aria-hidden="true" />Clinic pays and bills the patient</> : <><Link2 size={14} aria-hidden="true" />Secure link sent to the patient</>}</p>
            <span className="ne-mock-row" aria-hidden="true"><Check size={13} />Price shown before you order</span>
            <span className="ne-mock-cta" aria-hidden="true">{payer === "clinic" ? "Place order" : "Send payment link"}</span>
          </div>
        </article>
        <article>
          <p><strong>Tracking.</strong> Pharmacy review, compounding and shipment in one list.</p>
          <div className="ne-mock ne-mock-track" aria-hidden="true">
            <span data-main="true">ORD-4212</span>
            <ol><li data-done="true">Pharmacy review</li><li data-done="true">Compounding</li><li>Shipped</li><li>Delivered</li></ol>
          </div>
        </article>
        <article>
          <p><strong>Records.</strong> Retained per patient and per business for audit and board inquiries.</p>
          <div className="ne-mock ne-mock-records" aria-hidden="true">
            {["Directions", "Clinical notes", "Rx records", "Receipts", "Order history"].map(item => <span key={item}>{item}<Check size={13} /></span>)}
          </div>
        </article>
      </div>
    </section>

    <section id="routing" className="ne-section ne-container" aria-labelledby="ne-routing-title">
      <Head id="ne-routing-title" number="02" label="Routed by license" lead="Start from the patient.">The catalog narrows to pharmacies licensed in their state, and the order goes to the one that fills it.</Head>
      <div className="ne-route">
        <ul className="ne-points">
          <li><h3>Filtered by state</h3><p>Each pharmacy records the states it is licensed in. The catalog only shows products that can lawfully ship to the selected patient.</p></li>
          <li><h3>Two ordering paths</h3><p>503A for patient-specific prescriptions, 503B for office-use stock. Separate carts, separate checkouts, one account.</p></li>
          <li><h3>Reviewed before dispensing</h3><p>Each independently licensed pharmacy reviews every prescription before it dispenses.</p></li>
        </ul>
        <div className="ne-lanes">
          <div className="ne-lanes-tabs" role="group" aria-label="Patient state">{routeStates.map(state => <button key={state.id} type="button" aria-pressed={state.id === route?.id} onClick={() => setRouteId(state.id)}>{state.id}</button>)}</div>
          <div className="ne-lanes-art" aria-hidden="true">
            <span className="ne-chip-main"><UserRound size={12} />patient · {route?.id}</span>
            <div>{Array.from({ length: NETWORK }, (_, index) => <i key={index} data-on={index < routeCount} data-pick={index === Math.min(4, routeCount - 1)} style={{ "--i": index } as CSSProperties} />)}</div>
            <span className="ne-chip-end" style={{ "--i": Math.min(4, routeCount - 1) } as CSSProperties}><Truck size={12} />dispensing pharmacy</span>
          </div>
          <p aria-live="polite"><strong>{routeCount}</strong> partner pharmacies licensed in {route?.name}<small>directory snapshot · {NETWORK} in the network</small></p>
        </div>
        <aside className="ne-order" aria-label="Illustrative order">
          <header><span>ORD-4212</span><em>503A</em></header>
          <p className="ne-order-ask">Testosterone Cypionate for Example Patient, {route?.name}.</p>
          <ol key={route?.id}>
            <li>Catalog filtered to {route?.id}</li>
            <li>Price shown before checkout</li>
            <li>Signed by the prescriber</li>
            <li>Sent to the dispensing pharmacy</li>
            <li data-wait="true">Tracking appears when it ships</li>
          </ol>
          <footer><a href="?view=request-demo">See it in a demo<ArrowRight size={13} aria-hidden="true" /></a></footer>
        </aside>
      </div>
      <p className="ne-note">Illustrative. Patient and order number are fictional; state counts read a saved snapshot of the pharmacy directory.</p>
    </section>

    <section id="how-it-works" className="ne-section ne-container" aria-labelledby="ne-steps-title">
      <Head id="ne-steps-title" number="03" label="One connected journey" lead="From your practice to your patient’s door.">Five steps, every one of them in view, and none of them is a fax.</Head>
      <div className="ne-journey">
        <ol>{steps.map((item, index) => <li key={item.title}>
          <button type="button" aria-current={index === step ? "step" : undefined} data-done={index < step} onClick={() => { setStep(index); setAutoplay(false); }}>
            <span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div>
          </button>
        </li>)}</ol>
        <div className="ne-window ne-journey-window">
          <header><span>ORD-4212</span><em>{steps[step].status}…</em></header>
          <div className="ne-window-bar"><Bar value={(step + 1) / steps.length} /><span>{Math.round(((step + 1) / steps.length) * 100)}%</span></div>
          <ul className="ne-checks" aria-hidden="true">{steps.map((item, index) => <li key={item.title} data-state={index < step ? "done" : index === step ? "now" : "todo"}>{item.status}<span>{item.title}</span></li>)}</ul>
          <p aria-live="polite">Step {step + 1} of {steps.length}: {steps[step].title}. Illustrative order.</p>
        </div>
      </div>
    </section>

    <section id="network" className="ne-section ne-container" aria-labelledby="ne-network-title">
      <Head id="ne-network-title" number="04" label="Built for every practice" lead="From one prescriber to a telehealth program.">Clinics, med spas, men’s health practices and telehealth companies order through the same network.</Head>

      <div className="ne-block ne-block-clinics">
        <BlockTitle lines={["Where clinics", "prescribe"]} sub="Patient-specific 503A prescriptions, compounded for one named patient." />
        <div className="ne-cloud">
          <div className="ne-stat"><strong>1,250+</strong><p>Clinics connected to {NETWORK} partner pharmacies through one platform.</p></div>
          <ul aria-label="Selected network partners">{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" />{item.name}</li>)}</ul>
        </div>
      </div>

      <div className="ne-block ne-block-stock">
        <BlockTitle lines={["What practices", "order"]} sub="Compounded preparations across five specialties." />
        <ul className="ne-windows">
          {specialties.map(item => <li key={item.title}><a href={item.href}><header>{item.title}<ArrowUpRight size={14} aria-hidden="true" /></header><p>{item.text}</p></a></li>)}
          <li className="ne-stat"><strong>5,000+</strong><p>Product SKUs across the network.</p></li>
        </ul>
        <p className="ne-note">503B orders are compounded in batches and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>

      <div className="ne-block ne-block-map">
        <BlockTitle lines={["Where the", "network ships"]} sub="Proudly serving nationwide: all 50 states and DC." />
        <div className="ne-map">
          <div className="ne-tiles" role="group" aria-label="Partner pharmacies licensed by state">{tiles.map(([id, column, row]) => {
            const state = tileState(id); const count = state?.partners.length ?? 0;
            return <button key={id} type="button" aria-pressed={id === mapId} aria-label={`${state?.name ?? id}: ${count} partner pharmacies`} style={{ gridColumn: column + 1, gridRow: row + 1, "--level": count / NETWORK } as CSSProperties} onMouseEnter={() => setMapId(id)} onFocus={() => setMapId(id)} onClick={() => setMapId(id)}>{id}</button>;
          })}</div>
          <div className="ne-window ne-map-card" aria-live="polite">
            <header><span>Licensed in {mapState?.name ?? mapId}</span><em>{mapId}</em></header>
            <strong>{mapState?.partners.length ?? 0}</strong>
            <p>partner pharmacies in the directory snapshot.</p>
            <div className="ne-window-bar"><Bar value={(mapState?.partners.length ?? 0) / NETWORK} cells={NETWORK} /></div>
            <small>Hover or tap a state</small>
          </div>
        </div>
        <p className="ne-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="roles" className="ne-mint" aria-labelledby="ne-roles-title">
      <div className="ne-container">
        <h2 id="ne-roles-title" className="ne-mint-statement">The way clinics order compounds is changing, but the fundamentals remain the same: <mark>a licensed prescriber,</mark> <mark>a licensed pharmacy,</mark> and <mark>a clear record.</mark></h2>
        <div className="ne-arch">
          <div className="ne-arch-side"><Label>Who does what</Label><p>ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications.</p></div>
          <div className="ne-diagram">
            <div className="ne-node"><Stethoscope size={15} aria-hidden="true" /><b>Your practice</b><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses who pays</li></ul></div>
            <span className="ne-wire" aria-hidden="true">order</span>
            <div className="ne-node ne-node-us"><span>ScriptLinkRx</span><div><b>Catalog</b><b>Checkout</b><b>Tracking</b><b>Records</b></div><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></div>
            <span className="ne-wire" aria-hidden="true">routes</span>
            <div className="ne-node-pair">
              <div className="ne-node"><em>503A</em><b>State-licensed pharmacies</b><p>Review, compound and dispense for one named patient.</p></div>
              <div className="ne-node"><em>503B</em><b>FDA-registered facilities</b><p>Compound in batches for office use.</p></div>
            </div>
          </div>
        </div>
        <p className="ne-mint-lead">Each <mark>independently licensed pharmacy</mark> is responsible for its own compliance, and ships to the clinic or straight to the patient.</p>
      </div>
    </section>

    <section id="compare" className="ne-slate" aria-labelledby="ne-compare-title">
      <div className="ne-container">
        <div className="ne-slate-row">
          <p className="ne-side-nav"><i aria-hidden="true" />Old way, new way</p>
          <div>
            <h2 id="ne-compare-title" className="ne-statement">17 pharmacies used to mean 17 logins. <span>Now the whole network sits behind one account and one workflow.</span></h2>
            <div className="ne-versus">
              <div data-side="old">
                <small>The old way</small>
                <ul aria-hidden="true">{Array.from({ length: NETWORK }, (_, index) => <li key={index}>{String(index + 1).padStart(2, "0")}</li>)}</ul>
                <dl>{compare.map(([label, before]) => <div key={label}><dt>{label}</dt><dd>{before}</dd></div>)}</dl>
              </div>
              <div data-side="new">
                <small>The ScriptLinkRx way</small>
                <ul aria-hidden="true"><li><Check size={15} />One account</li></ul>
                <dl>{compare.map(([label, , after]) => <div key={label}><dt>{label}</dt><dd>{after}</dd></div>)}</dl>
              </div>
              <footer><span>Complex. Costly. Hard to scale.</span><ArrowRight size={13} aria-hidden="true" /><span>Simple. Unified. Built for growth.</span></footer>
            </div>
          </div>
        </div>
        <div className="ne-slate-row">
          <p className="ne-side-nav"><i aria-hidden="true" />Network at a glance</p>
          <dl className="ne-figures">
            <div className="ne-figure-badge"><dt>LegitScript certified.</dt><dd><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></dd></div>
            <div><dt>Partner pharmacies on one connected platform.</dt><dd>17</dd></div>
            <div><dt>Product SKUs in the catalog.</dt><dd>5,000+</dd></div>
            <div><dt>States with licensed partners, plus DC.</dt><dd>50</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section id="why" className="ne-mint ne-mint-why" aria-labelledby="ne-why-title">
      <div className="ne-container ne-why">
        <div>
          <Label>Why clinics choose us</Label>
          <h2 id="ne-why-title">Licensed pharmacies, in the dosage forms your patients need.</h2>
          <p>See each pharmacy’s price before you order, keep patient and office-use orders apart, and let the catalog work out who can ship where.</p>
          <a className="ne-button ne-button-dark" href="?view=sales-catalog">View catalog<ArrowRight size={15} aria-hidden="true" /></a>
        </div>
        <ul className="ne-cards">{reasons.map((item, index) => <li key={item.title}><span className="ne-dots" data-kind={index} aria-hidden="true">{Array.from({ length: 36 }, (_, dot) => <i key={dot} />)}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
      </div>
    </section>

    <section id="faq" className="ne-section ne-container" aria-labelledby="ne-faq-title">
      <Head id="ne-faq-title" number="05" label="FAQ" lead="Questions, answered plainly.">What ScriptLinkRx is, how ordering works, and where the compliance lines sit.</Head>
      <div className="ne-faq">{faqGroups.map(group => <div key={group.label}>
        <Label>{group.label}</Label>
        <div>{group.items.map(item => <details key={item.q}><summary>{item.q}<Plus size={16} aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div>
      </div>)}</div>
    </section>

    <section id="cta" className="ne-closing" aria-labelledby="ne-closing-title">
      <div className="ne-closing-art">
        <div className="ne-container">
          <h2 id="ne-closing-title">One login for your whole pharmacy network.</h2>
          <ol>
            <li><span>01</span>Request a demo for a walkthrough, or register online.</li>
            <li><span>02</span>Complete onboarding with your business and prescriber details.</li>
            <li><span>03</span>Ordering opens once the account is activated.</li>
          </ol>
        </div>
      </div>
      <div className="ne-container ne-closing-row">
        <p>Licensed pharmacies, one platform.<br />Ready to simplify pharmacy fulfillment?</p>
        <div className="ne-actions"><a className="ne-button" href="?view=register">Get started</a><a className="ne-button ne-button-line" href="?view=request-demo">Request a demo</a><a className="ne-button ne-button-green" href="?view=sales-catalog">View catalog</a></div>
      </div>
    </section>

    <footer className="ne-footer">
      <div className="ne-container ne-footer-grid">
        <div>
          <a className="ne-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /><span>ScriptLinkRx</span></a>
          <p>A compounding medications ordering platform for licensed healthcare providers.</p>
          <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>
        </div>
        {footerGroups.map(group => <nav key={group.label} aria-label={group.label}><h3>{group.label}</h3>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</nav>)}
      </div>
      <div className="ne-container ne-footer-legal">
        <p><i aria-hidden="true" />ScriptLinkRx is not a pharmacy and does not compound or dispense medications.</p>
        <p>Compounded medications are not FDA-approved. © {new Date().getFullYear()} ScriptLinkRx.</p>
      </div>
    </footer>
  </>;
}
