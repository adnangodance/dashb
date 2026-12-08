import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Bell, Check, ChevronDown, ChevronLeft, ClipboardCheck, FlaskConical, Menu, Package, RefreshCw, ShieldCheck, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { LandingCoverage, LandingPartners } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import "./LandingPrism.css";

// "Photon prism" (id prism), laid out after photonhealth.com (December 2026): a pale grey page in a
// light-weight grotesque, a black announcement bar, a floating white header with a cyan button, a
// grainy coral-to-violet hero around a phone, mono pill tags, white cards whose lower half is a
// colour field holding product cards, a navy band, a statement card with gradient words, and a
// blue closing field with a white footer card and a giant wordmark.
// Copy follows the live scriptlinkrx.com. Section choices borrow patterns from competitor pages:
// an old-way comparison, two 503A / 503B lanes, steps tagged with who acts, and a "who does what"
// block. The pharmacy lists read the bundled licensing snapshot; orders in figures are fictional.

const SITE = "https://scriptlinkrx.com";
// Partner pharmacies on the network, as the live site states it. The per-state lists below are
// still computed from the bundled licensing snapshot.
const partnerCount = 17;

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "503A & 503B", href: "#lanes" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
];

const licensedStates = coverage.states.filter(state => state.id);
const texas = licensedStates.find(state => state.id === "TX") ?? licensedStates[0];
const pickerStates = ["TX", "CA", "FL", "NY", "IL"].filter(id => licensedStates.some(state => state.id === id));
// How many states each partner pharmacy is licensed in, from the snapshot.
const statesPerPharmacy = licensedStates.reduce<Record<string, number>>((count, state) => {
  state.partners.forEach(name => { count[name] = (count[name] ?? 0) + 1; });
  return count;
}, {});
const initials = (name: string) => name.split(" ").map(word => word[0]).join("").slice(0, 2).toUpperCase();

// The live site's five-step order journey, each step tagged with who acts.
const journey = [
  { icon: UserRound, owner: "Your clinic", tone: "coral", title: "Spot the need", body: "A patient needs a custom formula, strength, or delivery method you can’t stock. With ScriptLinkRx, you say yes anyway." },
  { icon: ClipboardCheck, owner: "Your clinic", tone: "coral", title: "Submit in clicks", body: "Build the order in the portal — prescriber, patient, product — and send it in under a minute. No paperwork, no faxes." },
  { icon: FlaskConical, owner: "Partner pharmacy", tone: "violet", title: "The pharmacy compounds it", body: "Your order routes to a partner pharmacy licensed in the patient’s state, which compounds and dispenses it." },
  { icon: Truck, owner: "ScriptLinkRx", tone: "cyan", title: "Track every mile", body: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically." },
  { icon: Bell, owner: "ScriptLinkRx", tone: "cyan", title: "Follow-up handled", body: "Delivery confirmations and refill reminders go out on their own." },
];

const lanes = [
  { tag: "503A", name: "Patient prescriptions", rows: [["Made for", "One named patient"], ["Requires", "A prescription signed by a licensed prescriber"], ["Filled by", "A state-licensed 503A pharmacy"], ["Ships to", "Your clinic or the patient"]] },
  { tag: "503B", name: "Office-use supply", rows: [["Made for", "In-office administration"], ["Requires", "Enrollment with the facility"], ["Filled by", "An FDA-registered 503B facility"], ["Ships to", "Your practice"]] },
];

const roles = [
  { title: "Your prescriber", items: ["Decides the treatment for each patient", "Signs every prescription for an identified patient", "Sends controlled-substance prescriptions from their own e-prescribing software"] },
  { title: "ScriptLinkRx", items: ["Shows only products from pharmacies licensed in the patient’s state", "Shows each pharmacy’s price before you place the order", "Keeps patient prescriptions and office-use orders in separate carts and records", "Tracks every order to delivery"] },
  { title: "The partner pharmacy", items: ["Independently licensed pharmacy or FDA-registered outsourcing facility", "Reviews every prescription before dispensing", "Compounds and dispenses the medication", "Responsible for its own compliance"] },
];

const comparison = [
  { old: `${partnerCount} pharmacies`, now: `${partnerCount} pharmacies` },
  { old: `${partnerCount} logins`, now: "1 login" },
  { old: `${partnerCount} workflows`, now: "1 workflow" },
  { old: "Multiple vendors", now: "1 platform" },
  { old: "High overhead", now: "Lower overhead" },
];

const stats = [
  { value: `${partnerCount}`, label: "Partner pharmacies" },
  { value: "5,000+", label: "Product SKUs" },
  { value: "1,250+", label: "Clinics" },
  { value: "50", label: "States, plus DC" },
];

const specialties = [
  { tone: "a", title: "Hormone Therapy", body: "Injectable, topical and oral preparations", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { tone: "b", title: "Weight Management", body: "Patient-specific prescriptions", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { tone: "c", title: "Sexual Health", body: "Patient-specific preparations", href: `${SITE}/blog#sexual-wellness` },
  { tone: "d", title: "Hair & Skin", body: "Topical and oral formulations", href: `${SITE}/blog#skin-aesthetics` },
  { tone: "e", title: "General Health & Wellness", body: "Topical, oral and injectable preparations", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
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
  { label: "Platform", links: [{ label: "One catalog", href: "#platform" }, { label: "How it works", href: "#how-it-works" }, { label: "503A & 503B", href: "#lanes" }, { label: "Coverage by state", href: "#coverage-map" }, { label: "View Catalog", href: "?view=sales-catalog" }] },
  { label: "Solutions", links: [
    { label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
    { label: "TRT sourcing", href: `${SITE}/solutions/trt-compounding-pharmacy` }, { label: "Peptide sourcing", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
    { label: "GLP-1 ordering", href: `${SITE}/solutions/glp-1-compounding-pharmacy` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
    { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  ] },
  { label: "Resources", links: [
    { label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` },
    { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }, { label: "Blog", href: `${SITE}/blog` }, { label: "FAQ", href: "#faq" },
  ] },
  { label: "Company", links: [{ label: "Get started", href: "?view=register" }, { label: "Request a demo", href: "?view=request-demo" }, { label: "Log in", href: "?view=login" }, { label: "About", href: `${SITE}/about` }] },
];

function Tag({ children, lead }: { children: string; lead?: boolean }) {
  return <span className="pm-tag" data-lead={lead}><i aria-hidden="true" />{children}</span>;
}

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function PrismLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bar, setBar] = useState(true);
  const [stateId, setStateId] = useState("TX");
  const state = useMemo(() => licensedStates.find(item => item.id === stateId) ?? licensedStates[0], [stateId]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const wide = window.matchMedia("(min-width: 1000px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", close);
    wide.addEventListener("change", closeWide);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", closeWide); };
  }, [menuOpen]);

  return <>
    {bar && <div className="pm-bar">
      <p>503A and 503B ordering, now from one account <a href="#lanes">See how<ArrowRight size={13} strokeWidth={2} aria-hidden="true" /></a></p>
      <button type="button" aria-label="Dismiss announcement" onClick={() => setBar(false)}><X size={14} strokeWidth={1.8} /></button>
    </div>}
    <header className="pm-header" data-open={menuOpen}>
      <div className="pm-header-row">
        <a className="pm-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home"><img alt="" width="26" height="21" src={landingAsset("new_logo.svg")} /><span>ScriptLinkRx</span></a>
        <nav className="pm-nav" aria-label="Main navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <div className="pm-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="pm-button pm-button-line pm-wide" href="?view=login">Log in</a>
          <a className="pm-button pm-register" href="?view=register">Get started<ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" /></a>
          <button type="button" className="pm-burger" aria-expanded={menuOpen} aria-controls="pm-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="pm-mobile-navigation" className="pm-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <div><a className="pm-button pm-button-line" href="?view=login">Log in</a><a className="pm-button pm-button-line" href="?view=request-demo">Request a demo</a><a className="pm-button" href="?view=register">Get started</a></div>
      </nav>}
    </header>

    <section id="hero" className="pm-hero" aria-labelledby="pm-hero-title">
      <div className="pm-hero-copy">
        <p className="pm-hero-tag"><i aria-hidden="true" />Compounding ordering platform</p>
        <h1 id="pm-hero-title">All your compounding pharmacies, connected in one platform</h1>
        <p className="pm-hero-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states.</p>
        <div className="pm-actions">
          <a className="pm-button pm-button-white" href="?view=register">Get started<ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" /></a>
          <a className="pm-button pm-button-glass" href="?view=request-demo">Request a demo</a>
        </div>
      </div>
      <div className="pm-hero-art" aria-hidden="true">
        <div className="pm-phone">
          <div className="pm-phone-top"><ChevronLeft size={20} strokeWidth={2} /><p><i><img alt="" src={landingAsset("new_logo.svg")} /></i><span>ScriptLinkRx</span></p></div>
          <div className="pm-phone-body">
            <p className="pm-phone-product"><span><strong>NAD+ Injection</strong>Patient in {texas.name} · sample order</span><em>503A</em></p>
            <h2>Choose a pharmacy</h2>
            {texas.partners.slice(0, 4).map((name, index) => <div key={name} className="pm-phone-row" data-on={index === 0} style={{ animationDelay: `${400 + index * 160}ms` }}>
              <b>{initials(name)}</b><p><strong>{name}</strong><span><Check size={12} strokeWidth={2.6} />Licensed in {texas.id}</span></p><em>Price shown</em>
            </div>)}
            <p className="pm-phone-note">{texas.partners.length} partner pharmacies can ship to {texas.name}</p>
          </div>
        </div>
        <p className="pm-chip pm-chip-a"><i><Truck size={18} strokeWidth={1.8} /></i><span><b>Order in transit</b>Live tracking on your dashboard</span></p>
        <p className="pm-chip pm-chip-b"><i><Bell size={18} strokeWidth={1.8} /></i><span><b>Refill reminder</b>Sent automatically</span></p>
      </div>
    </section>

    <div className="pm-trust"><LandingPartners /></div>

    <section id="platform" className="pm-section" aria-labelledby="pm-platform-title">
      <p className="pm-kicker">One login instead of {partnerCount}</p>
      <h2 id="pm-platform-title" className="pm-display">A compounding pharmacy network built on licensing and transparency</h2>
      <div className="pm-features">
        <article className="pm-card pm-card-tall">
          <div className="pm-card-copy">
            <p className="pm-tags"><Tag lead>Catalog</Tag><Tag>Filtered by state</Tag><Tag>{`${partnerCount} pharmacies`}</Tag></p>
            <h3>See only pharmacies licensed in your patient’s state</h3>
            <p>Select the patient and the catalog shows only products from pharmacies licensed to ship to their state.</p>
          </div>
          <div className="pm-field" data-tone="coral">
            <div className="pm-states" role="group" aria-label="Patient state">
              {pickerStates.map(id => <button key={id} type="button" aria-pressed={id === stateId} onClick={() => setStateId(id)}>{id}</button>)}
            </div>
            <div className="pm-stack" key={state.id} aria-live="polite">
              {state.partners.slice(1, 4).reverse().map((name, index) => <div key={name} className="pm-pharmacy pm-pharmacy-small" style={{ "--i": 2 - index } as CSSProperties}>
                <b>{initials(name)}</b><strong>{name}</strong><em>Licensed in {state.id}</em>
              </div>)}
              <div className="pm-pharmacy">
                <p><b>{initials(state.partners[0])}</b><strong>{state.partners[0]}</strong><em>Price<span>Shown before you order</span></em></p>
                <p className="pm-pharmacy-line"><span>Licensed</span> · {state.name}</p>
                <p className="pm-pharmacy-line">Licensed in {statesPerPharmacy[state.partners[0]]} states</p>
                <p className="pm-pharmacy-flag"><Check size={14} strokeWidth={2.4} />{state.partners.length} pharmacies shown for {state.name}</p>
              </div>
            </div>
          </div>
        </article>
        <article className="pm-card">
          <div className="pm-card-copy">
            <p className="pm-tags"><Tag lead>Transparency</Tag><Tag>Price up front</Tag><Tag>Clinic-pay or patient-pay</Tag></p>
            <h3>Each pharmacy’s price, shown before you place the order</h3>
            <p>Compare partner pharmacies in one catalog, then check out with clinic-pay or patient-pay.</p>
          </div>
          <div className="pm-field pm-field-crop" data-tone="cyan" aria-hidden="true">
            <div className="pm-pharmacy pm-pharmacy-big"><p><b>{initials(texas.partners[1])}</b><strong>{texas.partners[1]}</strong><em>Price<span>Shown before you order</span></em></p><p className="pm-pharmacy-line">Clinic-pay or patient-pay</p><p className="pm-pharmacy-line">5,000+ product SKUs in one catalog</p></div>
          </div>
        </article>
        <article className="pm-card">
          <div className="pm-card-copy">
            <p className="pm-tags"><Tag lead>Tracking</Tag><Tag>Live status</Tag><Tag>Refill reminders</Tag></p>
            <h3>Track every order without calling the pharmacy</h3>
            <p>Live tracking is pushed to your dashboard. Delivery confirmations and refill reminders go out on their own.</p>
          </div>
          <div className="pm-field" data-tone="violet" aria-hidden="true">
            <div className="pm-pharmacy pm-order">
              <p><b><Package size={16} strokeWidth={1.9} /></b><strong>Order #4821</strong><em>Sample</em></p>
              <p className="pm-pharmacy-line">NAD+ Injection · patient-specific</p>
              <p className="pm-pharmacy-line"><span>In transit</span> · Delivery confirmation on arrival</p>
              <span className="pm-order-main"><Truck size={15} strokeWidth={1.9} />Track shipment</span>
              <span className="pm-order-alt"><RefreshCw size={15} strokeWidth={1.9} />Refill reminder scheduled</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section id="how-it-works" className="pm-navy" aria-labelledby="pm-journey-title">
      <Tag lead>How it works</Tag>
      <h2 id="pm-journey-title">From your practice to your patient’s door</h2>
      <p>One connected journey. Every step in view, and you always know who is acting.</p>
      <a className="pm-button pm-button-white pm-button-small" href="?view=request-demo">See it in action</a>
      <ol className="pm-journey">
        {journey.map((step, index) => <li key={step.title} data-tone={step.tone}>
          <div className="pm-journey-art"><span>{String(index + 1).padStart(2, "0")}</span><step.icon size={30} strokeWidth={1.4} aria-hidden="true" /></div>
          <p className="pm-journey-owner">{step.owner}</p>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </li>)}
      </ol>
    </section>

    <section id="lanes" className="pm-section" aria-labelledby="pm-lanes-title">
      <p className="pm-kicker">Patient prescriptions and office-use supply</p>
      <h2 id="pm-lanes-title" className="pm-display">503A and 503B. Separate carts, one account.</h2>
      <div className="pm-lanes">
        {lanes.map((lane, index) => <article key={lane.tag} className="pm-card pm-lane" data-tone={index ? "violet" : "coral"}>
          <p className="pm-tags"><Tag lead>{lane.tag}</Tag><Tag>Separate cart</Tag></p>
          <h3>{lane.name}</h3>
          <dl>{lane.rows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
        </article>)}
      </div>

      <article id="roles" className="pm-card pm-statement">
        <p className="pm-statement-by"><span><ShieldCheck size={20} strokeWidth={1.7} aria-hidden="true" /></span><b>A platform, not a pharmacy</b><a href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer">LegitScript certified</a></p>
        <h2>ScriptLinkRx does not compound or dispense medications. Every order is filled by an <em>independently licensed pharmacy</em>.</h2>
        <ul className="pm-roles">
          {roles.map(role => <li key={role.title}><h3>{role.title}</h3><ul>{role.items.map(item => <li key={item}><Check size={15} strokeWidth={2} aria-hidden="true" />{item}</li>)}</ul></li>)}
        </ul>
      </article>

      <div className="pm-compare" role="table" aria-label="The old way compared with the ScriptLinkRx way">
        <div role="row" className="pm-compare-head">
          <p role="columnheader"><b>The old way</b>Complex. Costly. Hard to scale.</p>
          <p role="columnheader"><b>The ScriptLinkRx way</b>Simple. Unified. Built for growth.</p>
        </div>
        {comparison.map(row => <div role="row" key={row.old}>
          <p role="cell"><X size={16} strokeWidth={2} aria-hidden="true" />{row.old}</p>
          <p role="cell"><Check size={16} strokeWidth={2.2} aria-hidden="true" />{row.now}</p>
        </div>)}
      </div>
    </section>

    <div className="pm-coverage"><LandingCoverage /></div>

    <section id="faq" className="pm-section pm-faq" aria-labelledby="pm-faq-title">
      <p className="pm-kicker">Frequently asked questions</p>
      <h2 id="pm-faq-title" className="pm-display">Questions clinics ask</h2>
      <div className="pm-faq-list">
        {faqs.map(item => <details key={item.q} className="pm-card" name="pm-faq">
          <summary>{item.q}<ChevronDown size={18} strokeWidth={1.8} aria-hidden="true" /></summary>
          <p>{item.a}</p>
        </details>)}
      </div>
    </section>

    <div className="pm-blue">
      <section id="specialty-services" className="pm-specialties" aria-labelledby="pm-specialty-title">
        <Tag lead>Specialties</Tag>
        <h2 id="pm-specialty-title">Ordering for a wide range of specialties</h2>
        <ul>
          {specialties.map(item => <li key={item.title}>
            <a href={item.href}>
              <div data-tone={item.tone}><span>{item.body}</span></div>
              <h3>{item.title}<ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" /></h3>
            </a>
          </li>)}
        </ul>
        <dl className="pm-stats">{stats.map(stat => <div key={stat.label}><dd>{stat.value}</dd><dt>{stat.label}</dt></div>)}</dl>
      </section>

      <section id="cta" className="pm-closing" aria-labelledby="pm-cta-title">
        <Tag lead>Get started</Tag>
        <h2 id="pm-cta-title">Start ordering with ScriptLinkRx</h2>
        <p>Discover how ScriptLinkRx can help your clinic streamline operations and expand treatment offerings.</p>
        <div className="pm-actions"><a className="pm-button pm-button-white" href="?view=register">Get started<ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" /></a><a className="pm-button pm-button-glass" href="?view=request-demo">Request a demo</a></div>
      </section>

      <footer id="footer" className="pm-footer">
        <div className="pm-footer-card">
          {footerGroups.map(group => <div key={group.label}>
            <h2>{group.label}</h2>
            <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>)}
        </div>
        <p className="pm-wordmark" aria-hidden="true"><span>ScriptLinkRx</span></p>
        <div className="pm-footer-bottom">
          <p><a href={`${SITE}/terms-and-services`}>Terms</a><a href={`${SITE}/privacy-policy`}>Privacy</a><a href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer">LegitScript certified</a></p>
          <p>ScriptLinkRx does not compound or dispense medications. Compounded medications are not FDA-approved. © 2026 ScriptLinkRx. All rights reserved.</p>
        </div>
      </footer>
    </div>
  </>;
}
