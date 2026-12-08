import { useEffect, useState } from "react";
import { ArrowRight, ArrowUp, ArrowUpRight, Check, ChevronDown, Menu, X } from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import { JourneyScenes } from "./JourneyScenes";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";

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
import "./LandingRetool.css";

// Version 16 — Retool style (.slrx-v-retool)
// Modeled on retool.com: neutral near-black canvas (#151515), warm off-white ink (#E9EBDF),
// light-weight tight headlines, cream pill CTAs, a rounded gradient hero panel with a cream
// "prompt" box over a product window, and pastel colour-block panels for product mock-ups.
// All mock-up orders are fictional and labelled as illustrative; no prices are shown.

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Governance", href: "#governance" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
  { label: "Sales", href: "?view=sales" },
];

const partnerLogos = [
  { name: "Rush Pharmacy", image: rush },
  { name: "Pharmko", image: pharmko },
  { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision },
  { name: "Optimal Balance", image: optimal },
  { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis },
  { name: "VIOS Compounding", image: vios },
  { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells },
  { name: "Spring Creek Pharmacy", image: springCreek },
  { name: "National Health RX", image: national },
];

const stats = [
  { value: "17", label: "partner pharmacies", detail: "503A pharmacies and 503B facilities" },
  { value: "5,000+", label: "product SKUs", detail: "in one searchable catalog" },
  { value: "1,250+", label: "clinics", detail: "ordering through one account" },
  { value: "50 + DC", label: "states licensed", detail: "catalog filtered by patient state" },
];

const vials = {
  nad: landingAsset("Product-image-1.png"),
  trimix: landingAsset("Product-image-2.png"),
  nandrolone: landingAsset("Product-image-3.png"),
  testosterone: landingAsset("Product-image-4.png"),
  sermorelin: landingAsset("Product-image-5.png"),
  glutathione: landingAsset("Product-image-6.png"),
};

type Scenario = {
  id: string;
  chip: string;
  verb: string;
  product: string;
  image: string;
  audience: string;
  stateName: string;
  stateCode: string;
  pathway: "503A" | "503B";
  pay: string;
  checks: { label: string; value: string }[];
  rows: string[];
};

// Fictional sample orders for the hero preview. No real patients, pharmacies or prices.
const scenarios: Scenario[] = [
  {
    id: "nad-tx",
    chip: "NAD+ Injection · Texas",
    verb: "Order",
    product: "NAD+ Injection",
    image: vials.nad,
    audience: "for a patient in",
    stateName: "Texas",
    stateCode: "TX",
    pathway: "503A",
    pay: "patient pays by link",
    checks: [
      { label: "Patient state", value: "Texas" },
      { label: "Catalog", value: "Only pharmacies licensed in TX" },
      { label: "Pathway", value: "503A · patient-specific" },
      { label: "Signature", value: "Licensed prescriber signs" },
      { label: "Payment", value: "Secure patient payment link" },
    ],
    rows: ["Partner pharmacy A", "Partner pharmacy B", "Partner pharmacy C"],
  },
  {
    id: "tc-fl",
    chip: "Testosterone Cypionate · Florida",
    verb: "Restock",
    product: "Testosterone Cypionate",
    image: vials.testosterone,
    audience: "for a practice in",
    stateName: "Florida",
    stateCode: "FL",
    pathway: "503B",
    pay: "clinic pays",
    checks: [
      { label: "Ship-to state", value: "Florida" },
      { label: "Catalog", value: "Only facilities licensed in FL" },
      { label: "Pathway", value: "503B · office use" },
      { label: "Enrollment", value: "Practice enrolled with facility" },
      { label: "Payment", value: "Pay by clinic" },
    ],
    rows: ["503B facility A", "503B facility B"],
  },
  {
    id: "trimix-ca",
    chip: "Tri-Mix · California",
    verb: "Order",
    product: "Tri-Mix",
    image: vials.trimix,
    audience: "for a patient in",
    stateName: "California",
    stateCode: "CA",
    pathway: "503A",
    pay: "clinic pays",
    checks: [
      { label: "Patient state", value: "California" },
      { label: "Catalog", value: "Only pharmacies licensed in CA" },
      { label: "Pathway", value: "503A · patient-specific" },
      { label: "Signature", value: "Licensed prescriber signs" },
      { label: "Payment", value: "Pay by clinic" },
    ],
    rows: ["Partner pharmacy D", "Partner pharmacy E", "Partner pharmacy F"],
  },
  {
    id: "glut-ny",
    chip: "Glutathione · New York",
    verb: "Restock",
    product: "Glutathione",
    image: vials.glutathione,
    audience: "for a practice in",
    stateName: "New York",
    stateCode: "NY",
    pathway: "503B",
    pay: "clinic pays",
    checks: [
      { label: "Ship-to state", value: "New York" },
      { label: "Catalog", value: "Only facilities licensed in NY" },
      { label: "Pathway", value: "503B · office use" },
      { label: "Enrollment", value: "Practice enrolled with facility" },
      { label: "Payment", value: "Pay by clinic" },
    ],
    rows: ["503B facility C", "503B facility D"],
  },
];

type PillarId = "catalog" | "carts" | "checkout" | "tracking";

const pillars: { id: PillarId; title: string; body: string; tone: string }[] = [
  {
    id: "catalog",
    title: "One state-filtered catalog",
    body: "Pick the patient and the catalog shows only products from pharmacies licensed to ship to that patient’s state.",
    tone: "purple",
  },
  {
    id: "carts",
    title: "503A and 503B, kept apart",
    body: "Patient-specific prescriptions and office-use supply run from one login, with separate carts and separate records.",
    tone: "blue",
  },
  {
    id: "checkout",
    title: "Price first, then sign and pay",
    body: "Each pharmacy’s price is shown before the order is placed. A licensed prescriber signs; the clinic pays or the patient gets a secure payment link.",
    tone: "orange",
  },
  {
    id: "tracking",
    title: "Every order in one list",
    body: "Orders move through pharmacy review, compounding and shipment with live tracking. Delivery confirmations and refill reminders go out automatically.",
    tone: "green",
  },
];

const comparison = [
  { label: "Partner pharmacies", old: "17", next: "17" },
  { label: "Logins", old: "17", next: "1" },
  { label: "Ordering workflows", old: "17", next: "1" },
  { label: "Vendors to manage", old: "Many", next: "One" },
  { label: "Admin overhead", old: "High", next: "Lower" },
];

const journeySteps = [
  { num: "01", title: "Spot the need", description: "A patient needs a strength or dosage form that isn’t on the shelf. Pick the patient to load the options licensed for their state." },
  { num: "02", title: "Submit in clicks", description: "Compare each pharmacy’s price, sign as prescriber and choose who pays. Under a minute, no paperwork, no faxes." },
  { num: "03", title: "The pharmacy compounds it", description: "An independently licensed 503A pharmacy or enrolled 503B facility reviews and compounds the order." },
  { num: "04", title: "Track every mile", description: "Shipment tracking shows up in the same order list. No status calls." },
  { num: "05", title: "Follow-up handled", description: "Delivery confirmations and refill reminders go out automatically." },
];

const ledger = [
  {
    who: "Your practice and prescribers",
    tag: "Clinical decisions",
    tone: "orange",
    what: "Evaluate the patient, document the reason to compound, sign the prescription and choose pay-by-clinic or a patient payment link. Prescribers with a DEA registration send controlled substances from their own e-prescribing software.",
  },
  {
    who: "ScriptLinkRx",
    tag: "Ordering software",
    tone: "purple",
    what: "Filters the catalog by patient state, shows each pharmacy’s price before the order is placed, keeps 503A and 503B carts separate, tracks orders and sends delivery confirmations and refill reminders.",
  },
  {
    who: "Partner pharmacies and facilities",
    tag: "Compounding and dispensing",
    tone: "green",
    what: "Independently licensed 503A pharmacies and FDA-registered 503B outsourcing facilities review, compound, dispense and ship. Each one is responsible for its own compliance.",
  },
];

const retainedRecords = ["Directions", "Reason to compound", "Clinical notes", "Rx records", "Receipts", "Order history"];

const catalogTiles = [
  { name: "NAD+ Injection", specialty: "General Health & Wellness", image: vials.nad, tone: "blue" },
  { name: "Testosterone Cypionate", specialty: "Hormone Therapy", image: vials.testosterone, tone: "orange" },
  { name: "Glutathione", specialty: "General Health & Wellness", image: vials.glutathione, tone: "purple" },
  { name: "Nandrolone Decanoate", specialty: "Hormone Therapy", image: vials.nandrolone, tone: "pink" },
  { name: "Tri-Mix", specialty: "Sexual Health", image: vials.trimix, tone: "green" },
  { name: "Sermorelin", specialty: "General Health & Wellness", image: vials.sermorelin, tone: "lime" },
];

const specialtyNames = ["Hormone Therapy", "Weight Management", "Sexual Health", "Hair & Skin", "General Health & Wellness"];

const clinicFaqs = [
  {
    q: "What is ScriptLinkRx?",
    a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices, and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing support, clinic-pay or patient-pay checkout, and live order tracking built in.",
  },
  {
    q: "What are compounded medications?",
    a: "Compounded medications are custom preparations made by a state-licensed 503A compounding pharmacy for an identified patient’s prescription, or in batches by an FDA-registered 503B outsourcing facility for clinic office use. Clinics prescribe compounded medications when an approved drug does not meet a specific patient’s documented clinical need. Compounded medications are not FDA-approved.",
  },
  {
    q: "How does a compounding medications ordering platform work for clinics?",
    a: "It unifies multiple partner 503A compounding pharmacies and 503B outsourcing facilities into one searchable catalog. On ScriptLinkRx, your practice selects the patient to view preparations from pharmacies licensed in that patient’s state, a licensed prescriber signs the prescription, payment runs via clinic-pay or patient-pay checkout, and your team tracks fulfillment and refills in one place.",
  },
  {
    q: "Is ScriptLinkRx a pharmacy?",
    a: "No. ScriptLinkRx is technology software and does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which remains responsible for its own compliance.",
  },
  {
    q: "Which states does the pharmacy network cover?",
    a: "Partner pharmacies hold licenses across all 50 states and DC. Each pharmacy records its active state licenses, and the catalog automatically shows only preparations from pharmacies licensed to lawfully ship to the selected patient’s state.",
  },
  {
    q: "What is the difference between 503A and 503B ordering?",
    a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are eligible office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after clinic enrollment. Both run from one ScriptLinkRx login with strictly separate carts and checkouts.",
  },
  {
    q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?",
    a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug—meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing.",
  },
  {
    q: "Can clinics order controlled substances?",
    a: "Yes, for prescribers with a valid DEA registration. The clinic builds the order in the catalog, and the prescriber transmits the controlled-substance prescription directly to the dispensing pharmacy from their own e-prescribing software; the order page clearly names the pharmacy.",
  },
  {
    q: "How does a clinic get started?",
    a: "Book a demo for a guided walkthrough, or register online and complete onboarding with your business and prescriber credentials. Ordering activates as soon as verification finishes.",
  },
  {
    q: "Are compounded medications FDA-approved?",
    a: "No. The FDA does not review compounded medications for safety, effectiveness, or quality before they are dispensed. ScriptLinkRx materials are educational for licensed healthcare providers and are not medical advice; prescribing decisions rest with the treating provider under federal and state law.",
  },
];

const footerColumns = [
  {
    heading: "Specialties",
    links: specialtyNames.map((label) => ({ label, href: "#catalog" })),
  },
  {
    heading: "Platform",
    links: [
      { label: "How the platform works", href: "#platform" },
      { label: "Old way vs. one login", href: "#compare" },
      { label: "503A patient prescriptions", href: "#sourcing" },
      { label: "503B office use", href: "#sourcing" },
      { label: "Order journey", href: "#how-it-works" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Governance", href: "#governance" },
      { label: "Coverage map", href: "#coverage-map" },
      { label: "View catalog", href: "?view=sales-catalog" },
      { label: "Request a demo", href: "?view=request-demo" },
      { label: "Sales", href: "?view=sales" },
    ],
  },
  {
    heading: "Account & legal",
    links: [
      { label: "Sign in", href: "?view=login" },
      { label: "Get started", href: "?view=register" },
      { label: "FAQ", href: "#faq" },
      { label: "Privacy Policy", href: "https://scriptlinkrx.com/privacy-policy" },
      { label: "Terms and Services", href: "https://scriptlinkrx.com/terms-and-services" },
    ],
  },
];

function PillarMock({ id }: { id: PillarId }) {
  if (id === "catalog") {
    return (
      <div className="rt-mock">
        <div className="rt-mock-bar">
          <span>Catalog</span>
          <span className="rt-mock-select">Patient state: Texas</span>
        </div>
        <ul className="rt-mock-list">
          {[
            { name: "NAD+ Injection", image: vials.nad },
            { name: "Glutathione", image: vials.glutathione },
            { name: "Sermorelin", image: vials.sermorelin },
          ].map((item) => (
            <li key={item.name}>
              <span className="rt-mock-thumb"><img src={item.image} alt="" loading="lazy" decoding="async" /></span>
              <strong>{item.name}</strong>
              <span className="rt-tag rt-tag-ok"><Check size={12} aria-hidden="true" /> Ships to TX</span>
            </li>
          ))}
        </ul>
        <p className="rt-mock-foot">Pharmacies not licensed in Texas are hidden.</p>
      </div>
    );
  }
  if (id === "carts") {
    return (
      <div className="rt-mock rt-mock-split">
        <div className="rt-mock-cart">
          <span className="rt-mock-kicker">503A cart</span>
          <strong>Patient-specific</strong>
          <div className="rt-mock-line">
            <span className="rt-mock-thumb"><img src={vials.trimix} alt="" loading="lazy" decoding="async" /></span>
            <span><b>Tri-Mix</b><i>For one named patient</i></span>
          </div>
          <span className="rt-tag">Ships to patient</span>
        </div>
        <div className="rt-mock-cart">
          <span className="rt-mock-kicker">503B cart</span>
          <strong>Office use</strong>
          <div className="rt-mock-line">
            <span className="rt-mock-thumb"><img src={vials.testosterone} alt="" loading="lazy" decoding="async" /></span>
            <span><b>Testosterone Cypionate</b><i>For the practice</i></span>
          </div>
          <span className="rt-tag">Ships to practice</span>
        </div>
      </div>
    );
  }
  if (id === "checkout") {
    return (
      <div className="rt-mock">
        <div className="rt-mock-bar">
          <span>Review order</span>
          <span className="rt-tag rt-tag-ok"><Check size={12} aria-hidden="true" /> Price shown</span>
        </div>
        <div className="rt-mock-line rt-mock-line-pad">
          <span className="rt-mock-thumb"><img src={vials.nandrolone} alt="" loading="lazy" decoding="async" /></span>
          <span><b>Nandrolone Decanoate</b><i>Partner pharmacy A</i></span>
        </div>
        <div className="rt-mock-sign">
          <span>Prescriber signature</span>
          <span className="rt-mock-scribble" aria-hidden="true" />
          <span className="rt-tag rt-tag-ok"><Check size={12} aria-hidden="true" /> Signed</span>
        </div>
        <div className="rt-mock-pay">
          <span>Pay by clinic</span>
          <span data-on="true">Patient payment link</span>
        </div>
      </div>
    );
  }
  return (
    <div className="rt-mock">
      <div className="rt-mock-bar">
        <span>Orders</span>
        <span className="rt-mock-select">All statuses</span>
      </div>
      <ul className="rt-mock-orders">
        {[
          { name: "Glutathione", status: "Pharmacy review", step: 1 },
          { name: "Sermorelin", status: "Compounding", step: 2 },
          { name: "NAD+ Injection", status: "Shipped", step: 3 },
        ].map((order) => (
          <li key={order.name}>
            <strong>{order.name}</strong>
            <span className="rt-mock-steps" data-step={order.step} aria-hidden="true"><i /><i /><i /></span>
            <span className="rt-mock-status">{order.status}</span>
          </li>
        ))}
      </ul>
      <p className="rt-mock-foot">Refill reminder scheduled automatically after delivery.</p>
    </div>
  );
}

export function RetoolLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scenarioId, setScenarioId] = useState<string>(scenarios[0].id);
  const [pillarId, setPillarId] = useState<PillarId>("catalog");
  const [journeyIndex, setJourneyIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];
  const pillar = pillars.find((item) => item.id === pillarId) ?? pillars[0];

  return (
    <div className="rt-root">
      <header className="rt-header">
        <div className="rt-wrap rt-header-inner">
          <a className="rt-brand" href="#hero" aria-label="ScriptLinkRx home">
            <img src={landingAsset("new_logo.svg")} width="26" height="22" alt="" />
            <span>ScriptLinkRx</span>
          </a>

          <nav className="rt-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="rt-header-actions">
            <VersionMenu value={version} onChange={onVersionChange} />
            <a className="rt-signin" href="?view=login">
              Sign in
            </a>
            <a className="rt-btn rt-btn-sm rt-btn-ghost" href="?view=request-demo">
              Request a demo
            </a>
            <a className="rt-btn rt-btn-sm rt-btn-cream" href="?view=register">
              Get started
            </a>
            <button
              type="button"
              className="rt-menu-btn"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="rt-mobile-drawer">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a href="?view=login" onClick={() => setMobileMenuOpen(false)}>
              Sign in
            </a>
            <div className="rt-mobile-drawer-actions">
              <a className="rt-btn rt-btn-ghost" href="?view=request-demo" onClick={() => setMobileMenuOpen(false)}>
                Request a demo
              </a>
              <a className="rt-btn rt-btn-cream" href="?view=register" onClick={() => setMobileMenuOpen(false)}>
                Get started
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero: gradient panel, cream prompt box, order preview window */}
      <section id="hero" className="rt-hero">
        <div className="rt-hero-panel">
          <div className="rt-hero-top">
            <a className="rt-pill" href="#coverage-map">
              <span>17 partner pharmacies, licensed across all 50 states and DC</span>
              <ArrowRight size={13} aria-hidden="true" />
            </a>
            <h1 className="rt-h1">Every compounding order, one console.</h1>
            <p className="rt-hero-sub">
              One account connects your clinic to independently licensed 503A pharmacies and FDA-registered 503B facilities. Pick the patient, see each pharmacy’s price, sign and track the order in one place.
            </p>
            <div className="rt-hero-ctas">
              <a className="rt-btn rt-btn-lg rt-btn-cream" href="?view=register">
                Get started <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a className="rt-btn rt-btn-lg rt-btn-ghost" href="?view=request-demo">
                Request a demo
              </a>
            </div>
          </div>

          <div className="rt-stage" role="region" aria-label="Illustrative order preview">
            <div className="rt-prompt">
              <div className="rt-prompt-row">
                <p className="rt-prompt-text">
                  {scenario.verb} <mark>{scenario.product}</mark> {scenario.audience} <mark>{scenario.stateName}</mark>, <mark>{scenario.pay}</mark>
                </p>
                <a className="rt-prompt-send" href="?view=sales-catalog" aria-label="Browse the catalog">
                  <ArrowUp size={17} aria-hidden="true" />
                </a>
              </div>
              <div className="rt-prompt-chips" role="group" aria-label="Choose a sample order">
                <span className="rt-prompt-label">Sample orders</span>
                {scenarios.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="rt-prompt-chip"
                    aria-pressed={scenarioId === item.id}
                    onClick={() => setScenarioId(item.id)}
                  >
                    {item.chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="rt-window" aria-live="polite">
              <div className="rt-window-bar">
                <span className="rt-window-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="rt-window-title">Order preview</span>
                <span className="rt-window-note">Illustrative · fictional order</span>
              </div>
              <div className="rt-window-body" key={scenario.id}>
                <div className="rt-checks">
                  <span className="rt-label">Before the order is placed</span>
                  <ul>
                    {scenario.checks.map((check) => (
                      <li key={check.label}>
                        <span className="rt-check-icon" aria-hidden="true"><Check size={12} strokeWidth={2.6} /></span>
                        <span className="rt-check-label">{check.label}</span>
                        <span className="rt-check-value">{check.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rt-quote">
                  <div className="rt-quote-head">
                    <span className="rt-quote-thumb"><img src={scenario.image} alt="" /></span>
                    <div>
                      <strong>{scenario.product}</strong>
                      <span>Licensed for {scenario.stateName} · choose a pharmacy</span>
                    </div>
                    <span className={`rt-tag rt-tag-${scenario.pathway === "503A" ? "green" : "blue"}`}>{scenario.pathway}</span>
                  </div>
                  <ul className="rt-quote-rows">
                    {scenario.rows.map((row, index) => (
                      <li key={row} data-selected={index === 0 || undefined}>
                        <span className="rt-radio" aria-hidden="true" />
                        <span className="rt-quote-name">
                          <strong>{row}</strong>
                          <span>Licensed in {scenario.stateCode}</span>
                        </span>
                        <span className="rt-price" aria-label="Price hidden in this preview">$ •••.••</span>
                      </li>
                    ))}
                  </ul>
                  <p className="rt-quote-foot">Each pharmacy’s price is shown before you order. Prices are hidden in this preview.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Numbers and partner network */}
      <section className="rt-band" aria-label="ScriptLinkRx in numbers">
        <div className="rt-wrap">
          <dl className="rt-stats">
            {stats.map((item) => (
              <div key={item.label} className="rt-stat">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
                <dd className="rt-stat-detail">{item.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="rt-logos">
            <p>Partner pharmacies include</p>
            <ul aria-label="Partner compounding pharmacies">
              {partnerLogos.map((partner) => (
                <li key={partner.name} title={partner.name}>
                  <img src={partner.image} alt={partner.name} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Platform: accordion list with a colour-block mock-up panel */}
      <section id="platform" className="rt-section">
        <div className="rt-wrap rt-platform">
          <div className="rt-platform-copy">
            <span className="rt-eyebrow">Platform</span>
            <h2 className="rt-h2">The whole order, from catalog to follow-up</h2>
            <div className="rt-acc" role="tablist" aria-label="Platform capabilities" aria-orientation="vertical">
              {pillars.map((item) => {
                const active = item.id === pillarId;
                return (
                  <div key={item.id} className="rt-acc-item" data-active={active || undefined}>
                    <button
                      type="button"
                      role="tab"
                      id={`rt-tab-${item.id}`}
                      aria-selected={active}
                      aria-controls="rt-platform-panel"
                      className="rt-acc-btn"
                      onClick={() => setPillarId(item.id)}
                    >
                      <span aria-hidden="true">_</span>
                      {item.title}
                    </button>
                    {active && <p className="rt-acc-body">{item.body}</p>}
                  </div>
                );
              })}
            </div>
            <a className="rt-link" href="?view=sales-catalog">
              Browse the catalog <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div
            id="rt-platform-panel"
            role="tabpanel"
            aria-labelledby={`rt-tab-${pillar.id}`}
            className={`rt-panel rt-tone-${pillar.tone}`}
          >
            <div className="rt-panel-inner" key={pillar.id}>
              <PillarMock id={pillar.id} />
            </div>
            <span className="rt-panel-note">Illustrative screen · sample data</span>
          </div>
        </div>
      </section>

      {/* Old way vs ScriptLinkRx: the one light section */}
      <section id="compare" className="rt-section rt-light">
        <div className="rt-wrap rt-compare">
          <div className="rt-compare-copy">
            <span className="rt-eyebrow">Old way vs. ScriptLinkRx</span>
            <h2 className="rt-h2">Seventeen pharmacies used to mean seventeen logins.</h2>
            <p className="rt-lead">
              Same pharmacy network, one account. Your team stops juggling portals and price sheets and works from a single order list.
            </p>
            <a className="rt-btn rt-btn-dark" href="?view=register">
              Get started <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <table className="rt-compare-table">
            <thead>
              <tr>
                <th scope="col"><span className="rt-sr">Measure</span></th>
                <th scope="col">The old way</th>
                <th scope="col">ScriptLinkRx</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.old}</td>
                  <td>{row.next}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 503A and 503B */}
      <section id="sourcing" className="rt-section">
        <div className="rt-wrap">
          <div className="rt-sec-head">
            <span className="rt-eyebrow">503A &amp; 503B</span>
            <h2 className="rt-h2">Two ordering pathways, one login</h2>
            <p className="rt-lead">
              Patient-specific prescriptions and office-use supply follow different rules, so ScriptLinkRx keeps them in separate carts with separate records.
            </p>
          </div>

          <div className="rt-dual">
            <article className="rt-path rt-path-a">
              <span className="rt-path-num" aria-hidden="true">503A</span>
              <h3>Patient-specific prescriptions</h3>
              <p>Compounded by a state-licensed pharmacy for one named patient, on a prescription signed by a licensed prescriber.</p>
              <ul className="rt-ticks">
                <li><Check size={15} aria-hidden="true" /> Catalog filtered to the patient’s state</li>
                <li><Check size={15} aria-hidden="true" /> Each pharmacy’s price shown before you order</li>
                <li><Check size={15} aria-hidden="true" /> Pay by clinic or a secure patient payment link</li>
              </ul>
              <a className="rt-link" href="?view=sales-catalog">
                Explore the 503A catalog <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>

            <article className="rt-path rt-path-b">
              <span className="rt-path-num" aria-hidden="true">503B</span>
              <h3>Office-use supply</h3>
              <p>Compounded in batches by an FDA-registered outsourcing facility and shipped to the practice, after you enroll with that facility.</p>
              <ul className="rt-ticks">
                <li><Check size={15} aria-hidden="true" /> A separate office-use cart, never mixed with 503A</li>
                <li><Check size={15} aria-hidden="true" /> Enroll once with each facility you order from</li>
                <li><Check size={15} aria-hidden="true" /> Records kept per business</li>
              </ul>
              <a className="rt-link" href="?view=sales-catalog">
                Explore 503B office use <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Five-step order journey */}
      <section id="how-it-works" className="rt-section rt-section-alt">
        <div className="rt-wrap">
          <div className="rt-sec-head rt-sec-head-center">
            <span className="rt-eyebrow">How it works</span>
            <h2 className="rt-h2">From the clinical need to the refill, in five steps</h2>
          </div>

          <div className="rt-journey">
            <div className="rt-journey-stage">
              <JourneyScenes index={journeyIndex} reduced={reducedMotion} />
            </div>
            <ol className="rt-journey-list">
              {journeySteps.map((step, idx) => (
                <li key={step.num}>
                  <button
                    type="button"
                    className="rt-journey-item"
                    aria-current={journeyIndex === idx ? "step" : undefined}
                    onClick={() => setJourneyIndex(idx)}
                  >
                    <span className="rt-journey-num">{step.num}</span>
                    <span className="rt-journey-text">
                      <strong>{step.title}</strong>
                      <span>{step.description}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Governance */}
      <section id="governance" className="rt-section">
        <div className="rt-wrap">
          <div className="rt-sec-head">
            <span className="rt-eyebrow">Governance</span>
            <h2 className="rt-h2">Clear lines on who does what</h2>
            <p className="rt-lead">
              ScriptLinkRx is ordering software. It is not a pharmacy and not a prescriber; it does not compound, dispense or ship.
            </p>
          </div>

          <div className="rt-gov">
            <ol className="rt-ledger">
              {ledger.map((row, idx) => (
                <li key={row.who} className={`rt-ledger-row rt-tone-${row.tone}`}>
                  <span className="rt-ledger-num">0{idx + 1}</span>
                  <div>
                    <h3>{row.who}</h3>
                    <p>{row.what}</p>
                  </div>
                  <span className="rt-ledger-tag">{row.tag}</span>
                </li>
              ))}
            </ol>

            <aside className="rt-records">
              <span className="rt-label">Records retained</span>
              <h3>Ready for an audit or a board inquiry</h3>
              <ul>
                {retainedRecords.map((record) => (
                  <li key={record}><Check size={13} aria-hidden="true" /> {record}</li>
                ))}
              </ul>
              <p>Kept per patient and per business.</p>
              <div className="rt-legit">
                <img src={landingAsset("legitscript-logo.svg")} alt="LegitScript" loading="lazy" decoding="async" />
                <span>LegitScript certified</span>
              </div>
            </aside>
          </div>
          <p className="rt-fineprint">Compounded medications are not FDA-approved. Partner pharmacies are responsible for their own compliance.</p>
        </div>
      </section>

      {/* Catalog tiles and coverage map */}
      <section id="catalog" className="rt-section rt-section-alt">
        <div className="rt-wrap">
          <div className="rt-sec-head rt-sec-head-split">
            <div>
              <span className="rt-eyebrow">Catalog</span>
              <h2 className="rt-h2">5,000+ SKUs across five specialties</h2>
            </div>
            <a className="rt-btn rt-btn-ghost" href="?view=sales-catalog">
              View the catalog <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>

          <ul className="rt-specialties" aria-label="Specialties">
            {specialtyNames.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>

          <div className="rt-tiles">
            {catalogTiles.map((tile) => (
              <a key={tile.name} className={`rt-tile rt-tone-${tile.tone}`} href="?view=sales-catalog">
                <span className="rt-tile-media"><img src={tile.image} alt="" loading="lazy" decoding="async" /></span>
                <span className="rt-tile-body">
                  <strong>{tile.name}</strong>
                  <span>{tile.specialty}</span>
                </span>
              </a>
            ))}
          </div>
          <p className="rt-fineprint">A sample of catalog products. Availability depends on the patient’s state.</p>

          <div className="rt-map-panel">
            <LandingCoverage />
            <div className="rt-map-foot">
              <span>The map reads a saved snapshot of the public pharmacy directory. Live ordering filters by patient state.</span>
              <a href="?view=register">
                Check availability for your clinic <ArrowRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="rt-section">
        <div className="rt-wrap rt-faq-grid">
          <div className="rt-faq-aside">
            <span className="rt-eyebrow">FAQ</span>
            <h2 className="rt-h2">Questions from clinical and operations teams</h2>
            <p className="rt-lead">
              Straight answers on 503A and 503B ordering, controlled substances and getting started.
            </p>
            <a className="rt-link" href="mailto:hello@scriptlinkrx.com">
              hello@scriptlinkrx.com <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="rt-faq-list">
            {clinicFaqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="rt-faq-item" data-open={isOpen || undefined}>
                  <h3>
                    <button
                      type="button"
                      className="rt-faq-btn"
                      aria-expanded={isOpen}
                      aria-controls={`rt-faq-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={18} aria-hidden="true" />
                    </button>
                  </h3>
                  {isOpen && <p id={`rt-faq-${idx}`} className="rt-faq-body">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section id="cta" className="rt-cta">
        <div className="rt-cta-panel">
          <span className="rt-eyebrow">Start today</span>
          <h2>One login for your whole pharmacy network.</h2>
          <p>Register your clinic online, or ask for a walkthrough of the catalog with our team.</p>
          <div className="rt-hero-ctas">
            <a className="rt-btn rt-btn-lg rt-btn-cream" href="?view=register">
              Get started <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a className="rt-btn rt-btn-lg rt-btn-ghost" href="?view=request-demo">
              Request a demo
            </a>
          </div>
        </div>
      </section>

      <footer className="rt-footer">
        <div className="rt-wrap">
          <div className="rt-footer-top">
            <div className="rt-footer-brand">
              <a className="rt-brand" href="#hero" aria-label="ScriptLinkRx home">
                <img src={landingAsset("new_logo.svg")} width="26" height="22" alt="" />
                <span>ScriptLinkRx</span>
              </a>
              <p>
                A compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies.
              </p>
              <a className="rt-footer-mail" href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>
            </div>

            {footerColumns.map((col) => (
              <div key={col.heading} className="rt-footer-col">
                <h3>{col.heading}</h3>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="rt-footer-legal">
            ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Compounded medications are not FDA-approved. Pharmacy logos and trademarks belong to their respective owners.
          </p>

          <div className="rt-footer-bottom">
            <p>© 2026 <a href="https://scriptlinkrx.com">ScriptLinkRx</a>. All rights reserved.</p>
            <div className="rt-footer-links">
              <a href="https://www.linkedin.com/company/scriptlinkrx" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://www.instagram.com/scriptlinkrx" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="#hero">
                Back to top <ArrowUp size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
