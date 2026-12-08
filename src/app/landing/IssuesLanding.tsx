import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Bell, BookOpen, Check, CircleDashed, CircleDot, ClipboardCheck, CreditCard, FlaskConical, Inbox, Mail, MapPin, Menu, Package, Plus, ShieldCheck, Star, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/inter";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { LandingCoverage, LandingPartners, partnerCount } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import "./LandingIssues.css";

// "Linear issues" (id issues), laid out after linear.app (December 2026): a near-black page in
// Inter at weight 510 with tight tracking, a left-aligned hero over a full product window (one
// order shown the way an issue tracker shows an issue: stages, activity, properties), a statement
// heading that fades from white to grey, three line-drawn columns, feature sections split into a
// two-line heading and a large paragraph over a product view and a four-point strip, a five-step
// line, label-tinted specialty cards over four figures, and a centred closing call. Another session has its own
// Linear version in LinearLanding.tsx; this one keeps separate files and classes (li-).
// Copy follows the live scriptlinkrx.com. Section choices borrow patterns from competitor pages:
// an old-way comparison, two 503A / 503B lanes, steps tagged with who acts, and a "who does what"
// block. The catalog view reads the bundled licensing snapshot; orders in figures are fictional.

const SITE = "https://scriptlinkrx.com";

const navigation = [
  { label: "Catalog", href: "#catalog" },
  { label: "503A & 503B", href: "#lanes" },
  { label: "Tracking", href: "#tracking" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
];

const licensedStates = coverage.states.filter(state => state.id);
const allPharmacies = Array.from(new Set(licensedStates.flatMap(state => state.partners))).sort((a, b) => a.localeCompare(b));
const pickerStates = ["TX", "CA", "FL", "NY", "IL", "WA"].filter(id => licensedStates.some(state => state.id === id));

const texas = licensedStates.find(state => state.id === "TX") ?? licensedStates[0];

// Fictional activity for the hero's order view.
const activity = [
  { who: "Your clinic", text: "created the order for an identified patient in Texas", when: "9:02" },
  { who: "ScriptLinkRx", text: `showed ${texas.partners.length} pharmacies licensed in Texas, each with its price`, when: "9:02" },
  { who: "Prescriber", text: "signed the prescription", when: "9:04" },
  { who: texas.partners[1], text: "reviewed the prescription and started compounding", when: "11:30" },
  { who: "ScriptLinkRx", text: "moved the order from Compounding to In transit", when: "Next day" },
];

const stages = ["Submitted", "Review", "Compounding", "In transit", "Delivered"];

const pillars = [
  { title: "One catalog", body: "Products from every partner pharmacy in one place, filtered by the patient’s state." },
  { title: "Two paths, one account", body: "Patient-specific 503A prescriptions and 503B office-use supply, in separate carts." },
  { title: "Tracked to the door", body: "Live tracking, delivery confirmations and refill reminders without the phone calls." },
];

const diff = [
  { label: "Pharmacies", old: `${partnerCount} pharmacies`, now: `${partnerCount} pharmacies`, same: true },
  { label: "Logins", old: `${partnerCount} logins`, now: "1 login" },
  { label: "Workflows", old: `${partnerCount} workflows`, now: "1 workflow" },
  { label: "Platforms", old: "Multiple vendors", now: "1 platform" },
  { label: "Overhead", old: "High overhead", now: "Lower overhead" },
];

const lanes = [
  { tag: "503A", name: "Patient prescriptions", rows: [["Made for", "One named patient"], ["Requires", "A prescription signed by a licensed prescriber"], ["Filled by", "A state-licensed 503A pharmacy"], ["Ships to", "Your clinic or the patient"]] },
  { tag: "503B", name: "Office-use supply", rows: [["Made for", "In-office administration"], ["Requires", "Enrollment with the facility"], ["Filled by", "An FDA-registered 503B facility"], ["Ships to", "Your practice"]] },
];

// Fictional orders for the tracking view.
const orderGroups = [
  { status: "In transit", tone: "violet", orders: [{ id: "RX-4821", product: "NAD+ Injection", pharmacy: texas.partners[1], type: "503A" }, { id: "RX-4820", product: "Testosterone Cypionate", pharmacy: "Pharmacy R", type: "503B" }] },
  { status: "Compounding", tone: "amber", orders: [{ id: "RX-4823", product: "Testosterone Cypionate", pharmacy: "Pharmacy R", type: "503A" }] },
  { status: "Submitted", tone: "blue", orders: [{ id: "RX-4825", product: "Tri-Mix", pharmacy: "Pharmacy A", type: "503A" }, { id: "RX-4824", product: "Glutathione", pharmacy: "Pharmacy S", type: "503B" }] },
  { status: "Delivered", tone: "green", orders: [{ id: "RX-4819", product: "NAD+ Injection", pharmacy: "Pharmacy S", type: "503A" }] },
];
const trackSteps = ["Submitted", "Compounding", "In transit", "Delivered"];

const stats = [
  { value: "1,250+", label: "clinics on the platform" },
  { value: String(partnerCount), label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "50", label: "states, plus DC" },
];

const roles = [
  { icon: UserRound, title: "Your prescriber", items: ["Decides the treatment for each patient", "Signs every prescription for an identified patient", "Sends controlled-substance prescriptions from their own e-prescribing software"] },
  { icon: ShieldCheck, title: "ScriptLinkRx", items: ["Shows only products from pharmacies licensed in the patient’s state", "Shows each pharmacy’s price before you place the order", "Keeps patient prescriptions and office-use orders in separate carts and records", "Tracks every order to delivery"] },
  { icon: FlaskConical, title: "The partner pharmacy", items: ["Independently licensed pharmacy or FDA-registered outsourcing facility", "Reviews every prescription before dispensing", "Compounds and dispenses the medication", "Responsible for its own compliance"] },
];

// The live site's five-step order journey, each step tagged with who acts.
const journey = [
  { icon: UserRound, owner: "Your clinic", title: "Spot the need", body: "A patient needs a custom formula, strength, or delivery method you can’t stock. With ScriptLinkRx, you say yes anyway." },
  { icon: ClipboardCheck, owner: "Your clinic", title: "Submit in clicks", body: "Build the order in the portal — prescriber, patient, product — and send it in under a minute. No paperwork, no faxes." },
  { icon: FlaskConical, owner: "Partner pharmacy", title: "The pharmacy compounds it", body: "Your order routes to a partner pharmacy licensed in the patient’s state, which compounds and dispenses it." },
  { icon: Truck, owner: "ScriptLinkRx", title: "Track every mile", body: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically." },
  { icon: Bell, owner: "ScriptLinkRx", title: "Follow-up handled", body: "Delivery confirmations and refill reminders go out on their own." },
];

const specialties = [
  { tone: "lavender", title: "Hormone Therapy", body: "Injectable, topical and oral preparations ordered by hormone therapy practices.", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { tone: "lime", title: "Weight Management", body: "Patient-specific prescriptions for medically supervised programs.", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { tone: "ink", title: "Sexual Health", body: "Patient-specific preparations ordered by sexual health practices.", href: `${SITE}/blog#sexual-wellness` },
  { tone: "sky", title: "Hair & Skin", body: "Topical and oral formulations ordered by dermatology and aesthetic practices.", href: `${SITE}/blog#skin-aesthetics` },
  { tone: "sand", title: "General Health & Wellness", body: "Topical, oral and injectable preparations ordered by wellness practices.", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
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
  { label: "Platform", links: [{ label: "Catalog", href: "#catalog" }, { label: "503A & 503B", href: "#lanes" }, { label: "Tracking", href: "#tracking" }, { label: "How it works", href: "#how-it-works" }, { label: "Coverage by state", href: "#coverage-map" }, { label: "View Catalog", href: "?view=sales-catalog" }] },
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
  return <><img alt="" width="24" height="20" src={landingAsset("new_logo.svg")} /><span>ScriptLinkRx</span></>;
}

function Status({ tone }: { tone: string }) {
  return <i className="li-status" data-tone={tone} aria-hidden="true" />;
}

// Line drawings for the three columns under the statement.
function Drawing({ index }: { index: number }) {
  const plate = "M100 0 200 50 100 100 0 50Z";
  return <svg className="li-drawing" viewBox="-10 -10 220 200" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
    {index === 0 && [0, 1, 2, 3, 4, 5].map(step => <path key={step} d={plate} transform={`translate(0 ${75 - step * 15})`} opacity={step === 5 ? 1 : .25 + step * .1} fill="#08090a" />)}
    {index === 1 && <>
      <path d={plate} transform="translate(-4 40) scale(.62)" fill="#08090a" opacity=".5" /><path d="M-4 71v40l62 31 62-31V71M58 102v40" opacity=".5" />
      <path d={plate} transform="translate(80 62) scale(.62)" fill="#08090a" /><path d="M80 93v40l62 31 62-31V93M142 124v40" />
    </>}
    {index === 2 && [0, 1, 2, 3, 4, 5, 6, 7, 8].map(step => <path key={step} d={`M${step * 18} ${82 + step * 9}l40-20v${-(30 + (4 - Math.abs(4 - step)) * 12)}l-40 20z`} opacity={.4 + (step % 3) * .25} fill="#08090a" />)}
  </svg>;
}

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function IssuesLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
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
    <header className="li-header" data-open={menuOpen}>
      <div className="li-header-row">
        <a className="li-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home"><Brand /></a>
        <nav className="li-nav" aria-label="Main navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <div className="li-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="li-login li-wide" href="?view=login">Log in</a>
          <a className="li-button li-small" href="?view=register">Get started</a>
          <button type="button" className="li-burger" aria-expanded={menuOpen} aria-controls="li-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="li-mobile-navigation" className="li-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <div><a className="li-button li-button-dark" href="?view=login">Log in</a><a className="li-button li-button-dark" href="?view=request-demo">Request a demo</a><a className="li-button" href="?view=register">Get started</a></div>
      </nav>}
    </header>

    <section id="hero" className="li-hero" aria-labelledby="li-hero-title">
      <p className="li-eyebrow"><Status tone="violet" />Compounding medications ordering platform</p>
      <h1 id="li-hero-title">All your compounding pharmacies, all your orders, connected in one platform</h1>
      <div className="li-hero-row">
        <p>Order from 503A and 503B compounding pharmacies licensed in all 50 states. Built for clinics, med spas and telehealth practices.</p>
        <div className="li-actions">
          <a className="li-button li-big" href="?view=register">Get started</a>
          <a className="li-button li-button-dark li-big" href="?view=request-demo">Request a demo</a>
        </div>
      </div>
      <div className="li-window" aria-hidden="true">
        <div className="li-window-side">
          <p><img alt="" src={landingAsset("new_logo.svg")} />ScriptLinkRx</p>
          <ul>
            <li><Inbox size={15} strokeWidth={1.7} />Inbox</li>
            <li data-on="true"><CircleDot size={15} strokeWidth={1.7} />My orders</li>
            <li><BookOpen size={15} strokeWidth={1.7} />Catalog</li>
            <li><MapPin size={15} strokeWidth={1.7} />Pharmacies</li>
          </ul>
          <small>Carts</small>
          <ul>
            <li><UserRound size={15} strokeWidth={1.7} />503A · patient</li>
            <li><Package size={15} strokeWidth={1.7} />503B · office use</li>
          </ul>
          <small>Recent orders</small>
          <ul>
            <li><Status tone="violet" />NAD+ Injection</li>
            <li><Status tone="amber" />Testosterone Cypionate</li>
            <li><Status tone="blue" />Tri-Mix</li>
            <li><Status tone="green" />Glutathione</li>
          </ul>
        </div>
        <div className="li-window-main">
          <div className="li-window-bar"><span>My orders</span><i>/</i><span className="li-mono">RX-4821</span><Star size={14} strokeWidth={1.7} /><em>Sample order</em></div>
          <div className="li-window-body">
            <div className="li-order">
              <h2>NAD+ Injection</h2>
              <p>Patient-specific prescription, compounded by a <code>503A</code> pharmacy licensed in the patient’s state.</p>
              <ol className="li-stages">{stages.map((stage, index) => <li key={stage} data-on={index <= 3} data-now={index === 3}>{stage}</li>)}</ol>
              <h3>Activity</h3>
              <ol className="li-activity">
                {activity.map((item, index) => <li key={index} style={{ animationDelay: `${300 + index * 220}ms` }}><i /><span><b>{item.who}</b> {item.text}</span><em>{item.when}</em></li>)}
              </ol>
            </div>
            <div className="li-props">
              <small>Properties</small>
              <dl>
                <div><dt>Status</dt><dd><Status tone="violet" />In transit</dd></div>
                <div><dt>Type</dt><dd><UserRound size={15} strokeWidth={1.7} />503A · patient</dd></div>
                <div><dt>Pharmacy</dt><dd><FlaskConical size={15} strokeWidth={1.7} />{texas.partners[1]}</dd></div>
                <div><dt>Patient state</dt><dd><MapPin size={15} strokeWidth={1.7} />Texas</dd></div>
                <div><dt>Ships to</dt><dd><Truck size={15} strokeWidth={1.7} />Patient</dd></div>
                <div><dt>Payment</dt><dd><CreditCard size={15} strokeWidth={1.7} />Patient-pay link</dd></div>
              </dl>
              <small>Licensed in Texas<em>{texas.partners.length} of {partnerCount}</em></small>
              <ul>{texas.partners.slice(0, 4).map(name => <li key={name}><Check size={14} strokeWidth={2.2} />{name}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
      <p className="li-note">Sample order, shown for illustration.</p>
    </section>

    <div className="li-trust"><LandingPartners /></div>

    <section className="li-section" aria-labelledby="li-statement-title">
      <h2 id="li-statement-title" className="li-statement">One login instead of {partnerCount}. <span>ScriptLinkRx brings licensed 503A pharmacies and FDA-registered 503B facilities into one catalog, one checkout and one tracking view.</span></h2>
      <ul className="li-pillars">
        {pillars.map((item, index) => <li key={item.title}><Drawing index={index} /><h3>{item.title}</h3><p>{item.body}</p></li>)}
      </ul>
      <div className="li-diff" role="table" aria-label="The old way compared with the ScriptLinkRx way">
        <div className="li-diff-head" role="row"><span role="columnheader">The old way<small>Complex. Costly. Hard to scale.</small></span><span role="columnheader">The ScriptLinkRx way<small>Simple. Unified. Built for growth.</small></span></div>
        {diff.map((row, index) => <div key={row.label} className="li-diff-row" role="row" data-same={row.same}>
          <span role="cell"><em>{String(index + 1).padStart(2, "0")}</em><i>{row.same ? " " : "−"}</i>{row.old}</span>
          <span role="cell"><em>{String(index + 1).padStart(2, "0")}</em><i>{row.same ? " " : "+"}</i>{row.now}</span>
        </div>)}
      </div>
    </section>

    <section id="catalog" className="li-section li-feature" aria-labelledby="li-catalog-title">
      <div className="li-split">
        <h2 id="li-catalog-title">Catalog <br />and licensing</h2>
        <div><p>Select the patient and the catalog shows only products from pharmacies licensed to ship to their state, with each pharmacy’s price shown before you place the order.</p><a className="li-more" href="?view=sales-catalog">View Catalog<ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" /></a></div>
      </div>
      <div className="li-catalog">
        <div className="li-picker">
          <p className="li-picker-title"><MapPin size={15} strokeWidth={1.7} aria-hidden="true" />Patient state</p>
          <div className="li-picker-states" role="group" aria-label="Patient state">
            {pickerStates.map(id => <button key={id} type="button" aria-pressed={id === stateId} onClick={() => setStateId(id)}>{id}</button>)}
          </div>
          <p className="li-picker-count" aria-live="polite"><b>{state.partners.length}</b><span>of {partnerCount} partner pharmacies are licensed to ship to {state.name}</span></p>
          <div className="li-meter" aria-hidden="true">{allPharmacies.map(name => <i key={name} data-on={state.partners.includes(name)} />)}</div>
          <p className="li-picker-note">The catalog hides products from pharmacies that are not licensed in the patient’s state.</p>
        </div>
        <ul className="li-tiles" aria-label={`Partner pharmacies and their licensing in ${state.name}`}>
          {allPharmacies.map(name => {
            const licensed = state.partners.includes(name);
            return <li key={name} data-on={licensed}>
              {licensed ? <Check size={13} strokeWidth={2.4} aria-hidden="true" /> : <CircleDashed size={15} strokeWidth={1.8} aria-hidden="true" />}
              <b>{name}</b>
              <span>{licensed ? `Licensed in ${state.id}` : `Not shown for ${state.id}`}</span>
            </li>;
          })}
        </ul>
      </div>
      <ul className="li-points">
        <li><Check size={15} strokeWidth={2} aria-hidden="true" />Filtered by patient state</li><li><Check size={15} strokeWidth={2} aria-hidden="true" />Price before you order</li><li><Check size={15} strokeWidth={2} aria-hidden="true" />5,000+ product SKUs</li><li><Check size={15} strokeWidth={2} aria-hidden="true" />Clinic-pay or patient-pay</li>
      </ul>
    </section>

    <section id="lanes" className="li-section li-feature" aria-labelledby="li-lanes-title">
      <div className="li-split">
        <h2 id="li-lanes-title">503A <br />and 503B</h2>
        <div><p>Personalized prescriptions for individual patients, and office-use products for your practice. Kept in separate carts and records, run from one account.</p><a className="li-more" href={`${SITE}/blog/503a-vs-503b-compounding-pharmacies`}>503A vs 503B<ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" /></a></div>
      </div>
      <div className="li-lanes">
        {lanes.map(lane => <div key={lane.tag} className="li-lane">
          <p className="li-lane-head"><span>{lane.tag}</span>{lane.name}<em>Separate cart</em></p>
          <dl>{lane.rows.map(([key, value], index) => <div key={key}><i>{String(index + 1).padStart(2, "0")}</i><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
        </div>)}
      </div>
      <ul className="li-points">
        <li><Check size={15} strokeWidth={2} aria-hidden="true" />Patient-specific prescriptions</li><li><Check size={15} strokeWidth={2} aria-hidden="true" />Office-use supply</li><li><Check size={15} strokeWidth={2} aria-hidden="true" />Separate carts and checkouts</li><li><Check size={15} strokeWidth={2} aria-hidden="true" />Facility enrollment for 503B</li>
      </ul>
    </section>

    <section id="tracking" className="li-section li-feature" aria-labelledby="li-tracking-title">
      <div className="li-split">
        <h2 id="li-tracking-title">Tracking <br />and follow-up</h2>
        <div><p>Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically. Delivery confirmations and refill reminders go out on their own.</p><a className="li-more" href="#how-it-works">See the order journey<ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" /></a></div>
      </div>
      <div className="li-tracking" aria-hidden="true">
        <div className="li-list">
          {orderGroups.map(group => <div key={group.status}>
            <p><Status tone={group.tone} />{group.status}<span>{group.orders.length}</span></p>
            <ul>{group.orders.map(order => <li key={order.id}><em>{order.id}</em><Status tone={group.tone} /><b>{order.product}</b><span>{order.type}</span><small>{order.pharmacy}</small></li>)}</ul>
          </div>)}
        </div>
        <div className="li-track">
          <p className="li-track-head"><Status tone="violet" /><span>RX-4821</span>NAD+ Injection<em>Sample</em></p>
          <ol>{trackSteps.map((step, index) => <li key={step} data-on={index < 3} data-now={index === 2}><i />{step}</li>)}</ol>
          <dl>
            <div><dt>Type</dt><dd>503A · patient</dd></div>
            <div><dt>Pharmacy</dt><dd>{texas.partners[1]}</dd></div>
            <div><dt>Ships to</dt><dd>Patient</dd></div>
          </dl>
          <small>Follow-up</small>
          <ul>
            <li><Truck size={16} strokeWidth={1.7} />Live tracking<span>On your dashboard</span></li>
            <li><Check size={16} strokeWidth={1.7} />Delivery confirmation<span>Automatic</span></li>
            <li><Bell size={16} strokeWidth={1.7} />Refill reminder<span>Automatic</span></li>
          </ul>
        </div>
      </div>
      <ul className="li-points">
        <li><Check size={15} strokeWidth={2} aria-hidden="true" />Live order tracking</li><li><Check size={15} strokeWidth={2} aria-hidden="true" />Delivery confirmations</li><li><Check size={15} strokeWidth={2} aria-hidden="true" />Refill reminders</li><li><Check size={15} strokeWidth={2} aria-hidden="true" />Ship to clinic or patient</li>
      </ul>
    </section>

    <section id="roles" className="li-section li-feature" aria-labelledby="li-roles-title">
      <div className="li-split">
        <h2 id="li-roles-title">A platform, <br />not a pharmacy</h2>
        <div><p>ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber and filled by an independently licensed pharmacy.</p><a className="li-more" href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer"><ShieldCheck size={15} strokeWidth={1.6} aria-hidden="true" />LegitScript certified</a></div>
      </div>
      <ul className="li-roles">
        {roles.map(role => <li key={role.title}>
          <p><role.icon size={14} strokeWidth={1.7} aria-hidden="true" />{role.title}</p>
          <ul>{role.items.map(item => <li key={item}><Check size={14} strokeWidth={1.8} aria-hidden="true" />{item}</li>)}</ul>
        </li>)}
      </ul>
    </section>

    <section id="how-it-works" className="li-section li-feature" aria-labelledby="li-journey-title">
      <h2 id="li-journey-title">From your practice to your patient’s door</h2>
      <ol className="li-journey">
        {journey.map((step, index) => <li key={step.title} data-owner={step.owner === "Your clinic" ? "clinic" : step.owner === "Partner pharmacy" ? "pharmacy" : "platform"}>
          <i aria-hidden="true"><step.icon size={18} strokeWidth={1.6} /></i>
          <div>
            <small><b>{String(index + 1).padStart(2, "0")}</b>{step.owner}</small>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </li>)}
      </ol>
      <a className="li-more" href="?view=request-demo">See it in action<ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" /></a>
    </section>

    <section id="specialty-services" className="li-section li-feature" aria-labelledby="li-specialty-title">
      <div className="li-split">
        <h2 id="li-specialty-title">One account, <br />five specialties</h2>
        <div><p>Clinics, med spas, men’s health practices and telehealth companies order across every category from the same catalog.</p><a className="li-more" href="?view=sales-catalog">View Catalog<ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" /></a></div>
      </div>
      <ul className="li-cards">
        {specialties.map(item => <li key={item.title} data-tone={item.tone}>
          <a href={item.href}><i aria-hidden="true" /><h3>{item.title}</h3><p>{item.body}</p><span>Learn more<ArrowRight size={14} strokeWidth={1.7} aria-hidden="true" /></span></a>
        </li>)}
      </ul>
      <dl className="li-stats">
        {stats.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
      </dl>
    </section>

    <div className="li-coverage"><LandingCoverage /></div>

    <section id="faq" className="li-section li-feature li-faq" aria-labelledby="li-faq-title">
      <div className="li-split">
        <div className="li-faq-aside">
          <h2 id="li-faq-title">Questions <br />clinics ask</h2>
          <p>Something else? Write to us and we will walk you through it.</p>
          <a className="li-more" href="mailto:hello@scriptlinkrx.com"><Mail size={15} strokeWidth={1.6} aria-hidden="true" />hello@scriptlinkrx.com</a>
        </div>
        <div className="li-faq-list">
          {faqs.map(item => <details key={item.q} name="li-faq">
            <summary>{item.q}<Plus size={16} strokeWidth={1.6} aria-hidden="true" /></summary>
            <p>{item.a}</p>
          </details>)}
        </div>
      </div>
    </section>

    <section id="cta" className="li-closing" aria-labelledby="li-cta-title">
      <h2 id="li-cta-title">One login. <br />All {partnerCount} partner pharmacies.</h2>
      <p>Register online and complete onboarding, or request a demo for a walkthrough.</p>
      <div className="li-actions"><a className="li-button li-big" href="?view=register">Get started</a><a className="li-button li-button-dark li-big" href="?view=request-demo">Request a demo</a></div>
    </section>

    <footer id="footer" className="li-footer">
      <div className="li-footer-top">
        <a className="li-brand" href="#hero" aria-label="ScriptLinkRx home"><img alt="" width="24" height="20" src={landingAsset("new_logo.svg")} /></a>
        {footerGroups.map(group => <div key={group.label}>
          <h2>{group.label}</h2>
          <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
        </div>)}
      </div>
      <div className="li-footer-bottom">
        <p>ScriptLinkRx does not compound or dispense medications. Compounded medications are not FDA-approved.</p>
        <p>© 2026 <a href={SITE}>ScriptLinkRx</a>. All rights reserved.</p>
      </div>
    </footer>
  </>;
}
