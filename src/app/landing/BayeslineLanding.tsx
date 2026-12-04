import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUp,
  Bell,
  Building2,
  Check,
  ChevronDown,
  ClipboardCheck,
  FlaskConical,
  Heart,
  HeartPulse,
  Layers,
  Lock,
  MapPin,
  Menu,
  PackageCheck,
  Pill,
  Scale,
  ShieldCheck,
  Sparkles,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import { JourneyScenes } from "./JourneyScenes";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import partners from "./partners.json";
import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import nadInjectionVial from "../../assets/landing-reference/nad-injection-vial-v2.png";
import semaglutideVial from "../../assets/landing-reference/semaglutide-pyridoxine-vial.png";
import "./LandingBayesline.css";

// Version 8, laid out after bayesline.com and grounded in live scriptlinkrx.com sections:
// deep velvet plum (#24001c / #3c0728) architectural hero and problem band with faint vertical
// hairline rails, dark interactive clinical portal table with emerald/coral status heat cells,
// centered metric readout, warm ivory (#f6f5f3) 4-tab product workbench inside a rounded bezel,
// Bayesline's signature asymmetric 3-card bento (deep plum Roman-numeral scale timeline, warm
// stone-taupe specialty barcode card, rich plum compliance lattice card), editorial pull-quote,
// warm limestone + floating butter-gold (#f5d484) Old Way vs. ScriptLinkRx comparison alongside
// the interactive 50-state coverage map, live 10-question FAQ + clinic guides, and a minimalist
// deep plum footer.

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#workbench" },
  { label: "Specialties", href: "#specialties" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
  { label: "Sales", href: "?view=sales" },
];

type PortalOrder = {
  date: string;
  id: string;
  preparation: string;
  pathway: "503A" | "503B";
  state: "FL" | "TX" | "CA" | "NY";
  turnaround: string;
  price: string;
  status: "Delivered" | "In Transit" | "QA Passed" | "Compounding";
  tone: "pos" | "mid" | "warn";
  pharmacy: string;
  checkout: "Patient-pay" | "Clinic-pay";
  cart: "Patient Rx Cart" | "Office-Use Cart";
  tracking: string;
};

// Fictional orders for the dark plum Bayesline-inspired hero portal.
const portalOrders: PortalOrder[] = [
  {
    date: "Today · 14:22",
    id: "RX-9041",
    preparation: "NAD+ 200 mg/mL · 10 mL",
    pathway: "503A",
    state: "FL",
    turnaround: "24h",
    price: "$168.00",
    status: "In Transit",
    tone: "pos",
    pharmacy: "Licensed 503A · FL + 47 states",
    checkout: "Patient-pay",
    cart: "Patient Rx Cart",
    tracking: "FedEx Priority Overnight · Cold-pack verified",
  },
  {
    date: "Today · 13:05",
    id: "OF-4418",
    preparation: "Testosterone Cyp. 200 mg/mL",
    pathway: "503B",
    state: "TX",
    turnaround: "48h",
    price: "$245.00",
    status: "QA Passed",
    tone: "pos",
    pharmacy: "FDA-Registered 503B Facility",
    checkout: "Clinic-pay",
    cart: "Office-Use Cart",
    tracking: "Lot #B26-411 · COA & sterility attached",
  },
  {
    date: "Today · 11:48",
    id: "RX-9038",
    preparation: "Tri-Mix 30/1/10 · 5 mL",
    pathway: "503A",
    state: "CA",
    turnaround: "36h",
    price: "$112.00",
    status: "Compounding",
    tone: "warn",
    pharmacy: "Licensed 503A · CA + 43 states",
    checkout: "Patient-pay",
    cart: "Patient Rx Cart",
    tracking: "In cleanroom preparation · Ships tonight",
  },
  {
    date: "Today · 10:15",
    id: "OF-4412",
    preparation: "Glutathione 200 mg/mL · 30 mL",
    pathway: "503B",
    state: "NY",
    turnaround: "24h",
    price: "$194.00",
    status: "Delivered",
    tone: "pos",
    pharmacy: "FDA-Registered 503B Facility",
    checkout: "Clinic-pay",
    cart: "Office-Use Cart",
    tracking: "Signed at clinic reception · 09:42 AM",
  },
  {
    date: "Today · 09:30",
    id: "RX-9031",
    preparation: "Sermorelin 15 mg Lyophilized",
    pathway: "503A",
    state: "TX",
    turnaround: "28h",
    price: "$136.00",
    status: "In Transit",
    tone: "pos",
    pharmacy: "Licensed 503A · TX + 48 states",
    checkout: "Clinic-pay",
    cart: "Patient Rx Cart",
    tracking: "UPS Next Day Air · Direct to patient",
  },
  {
    date: "Yesterday",
    id: "RX-9024",
    preparation: "Minoxidil / Finasteride 7%/0.1%",
    pathway: "503A",
    state: "CA",
    turnaround: "22h",
    price: "$58.00",
    status: "Delivered",
    tone: "pos",
    pharmacy: "Licensed 503A · CA + 45 states",
    checkout: "Patient-pay",
    cart: "Patient Rx Cart",
    tracking: "Delivered · Automated refill scheduled",
  },
  {
    date: "Yesterday",
    id: "OF-4409",
    preparation: "B-Complex + MIC Lipotropic",
    pathway: "503B",
    state: "FL",
    turnaround: "32h",
    price: "$89.00",
    status: "QA Passed",
    tone: "mid",
    pharmacy: "FDA-Registered 503B Facility",
    checkout: "Clinic-pay",
    cart: "Office-Use Cart",
    tracking: "Batch verified · Awaiting carrier pickup",
  },
];

type WorkbenchTab = "503a" | "503b" | "journey" | "tracking";

const workbenchTabs: { id: WorkbenchTab; label: string; icon: typeof Pill }[] = [
  { id: "503a", label: "503A Patient Rx", icon: Pill },
  { id: "503b", label: "503B Office Use", icon: Building2 },
  { id: "journey", label: "Order Journey", icon: Layers },
  { id: "tracking", label: "Live Tracking", icon: Truck },
];

const catalog503A = [
  {
    name: "NAD+ 200 mg/mL Injectable",
    specialty: "General Wellness",
    form: "10 mL Sterile Vial",
    states: ["FL", "TX", "CA", "NY"],
    price: "$168.00",
    checkout: "Clinic-pay or Patient-pay",
    image: nadInjectionVial,
  },
  {
    name: "Tri-Mix (30 / 1 / 10 mcg)",
    specialty: "Sexual Health",
    form: "5 mL Cold-Chain Vial",
    states: ["FL", "TX", "CA"],
    price: "$112.00",
    checkout: "Direct to patient door",
    image: landingAsset("Product-image-2.png"),
  },
  {
    name: "Semaglutide + Pyridoxine (B6)",
    specialty: "Weight Management",
    form: "Patient-Specific Rx",
    states: ["FL", "TX", "NY"],
    price: "Upfront by pharmacy",
    checkout: "Documented clinical need",
    image: semaglutideVial,
  },
  {
    name: "Bi-Est / Progesterone Cream",
    specialty: "Hormone Therapy",
    form: "Metered Topical Pump",
    states: ["FL", "TX", "CA", "NY"],
    price: "$64.00",
    checkout: "Refill reminder enabled",
    image: landingAsset("Product-image-4.png"),
  },
];

const catalog503B = [
  {
    name: "Testosterone Cypionate 200 mg/mL",
    facility: "FDA-Registered 503B Outsourcing Facility",
    lot: "Batch #B26-411 · USP <71> Sterility Passed",
    pack: "10 mL Multi-Dose Office Vial",
    price: "$245.00",
    image: testosteroneCypionate,
  },
  {
    name: "Glutathione 200 mg/mL",
    facility: "FDA-Registered 503B Outsourcing Facility",
    lot: "Batch #B26-389 · Endotoxin & Potency Verified",
    pack: "30 mL In-Office Clinic Stock",
    price: "$194.00",
    image: landingAsset("Product-image-6.png"),
  },
  {
    name: "B-Complex + MIC Lipotropic",
    facility: "FDA-Registered 503B Outsourcing Facility",
    lot: "Batch #B26-402 · Ready for Clinic Dispatch",
    pack: "30 mL Office-Use Sterile Vial",
    price: "$89.00",
    image: landingAsset("Product-image-1.png"),
  },
];

const journeySteps = [
  {
    num: "01",
    title: "Spot the need",
    short: "Patient & treatment",
    body: "A patient needs a custom formula, strength, or delivery method you can't stock. With ScriptLinkRx, you say yes anyway.",
    icon: UserRound,
  },
  {
    num: "02",
    title: "Submit in clicks",
    short: "Order submitted",
    body: "Build the order in the portal — prescriber, patient, product — and send it in under a minute. No paperwork, no faxes.",
    icon: ClipboardCheck,
  },
  {
    num: "03",
    title: "The pharmacy compounds it",
    short: "Pharmacy preparation",
    body: "Your order routes to a partner pharmacy licensed in the patient's state, which compounds and dispenses it.",
    icon: FlaskConical,
  },
  {
    num: "04",
    title: "Track every mile",
    short: "Shipment tracking",
    body: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically.",
    icon: Truck,
  },
  {
    num: "05",
    title: "Follow-up handled",
    short: "Delivery & follow-up",
    body: "Delivery confirmations and refill reminders go out on their own.",
    icon: Bell,
  },
];

const trackingFeed = [
  {
    code: "RX-9041",
    patient: "Patient Rx · Miami, FL",
    item: "NAD+ 200 mg/mL (503A)",
    carrier: "FedEx Priority Overnight",
    stage: "Out for delivery · Est. 10:30 AM",
    progress: 86,
  },
  {
    code: "OF-4418",
    patient: "Clinic Office Stock · Austin, TX",
    item: "Testosterone Cypionate (503B)",
    carrier: "UPS Cold-Chain Express",
    stage: "Departed 503B facility · COA uploaded",
    progress: 62,
  },
  {
    code: "RX-9024",
    patient: "Patient Rx · San Diego, CA",
    item: "Minoxidil / Finasteride Topical (503A)",
    carrier: "USPS Priority",
    stage: "Delivered · Refill reminder queued (Day 25)",
    progress: 100,
  },
];

const specialties = [
  {
    id: "hormone",
    icon: Activity,
    title: "Hormone Therapy",
    summary: "Injectable, topical and oral preparations ordered by hormone therapy practices.",
    bars: [
      { label: "INJECTABLE", density: [9, 6, 10, 4, 8, 9, 5, 10, 7, 8, 6, 9, 10, 4, 7] },
      { label: "TOPICAL", density: [5, 8, 4, 9, 6, 7, 10, 4, 8, 5, 9, 6, 4, 8, 7] },
      { label: "ORAL / TROCHE", density: [6, 4, 7, 5, 9, 4, 6, 8, 5, 7, 4, 8, 6, 5, 6] },
    ],
  },
  {
    id: "weight",
    icon: Scale,
    title: "Weight Management",
    summary: "Patient-specific prescriptions for medically supervised metabolic programs.",
    bars: [
      { label: "PATIENT RX", density: [10, 8, 9, 7, 10, 6, 8, 9, 7, 10, 8, 6, 9, 8, 7] },
      { label: "LIPOTROPIC", density: [7, 5, 8, 6, 4, 9, 7, 5, 8, 6, 9, 5, 7, 6, 8] },
      { label: "ORAL SUPPORT", density: [4, 6, 5, 7, 4, 6, 5, 4, 7, 5, 6, 4, 5, 7, 5] },
    ],
  },
  {
    id: "sexual",
    icon: Heart,
    title: "Sexual Health",
    summary: "Patient-specific preparations ordered by men’s and women’s sexual health practices.",
    bars: [
      { label: "STERILE RX", density: [8, 9, 6, 10, 7, 8, 5, 9, 8, 6, 10, 7, 8, 6, 9] },
      { label: "TROCHES", density: [7, 6, 9, 5, 8, 7, 9, 6, 4, 8, 7, 9, 6, 5, 7] },
      { label: "TOPICAL", density: [5, 7, 4, 6, 5, 8, 6, 5, 7, 4, 6, 5, 7, 6, 4] },
    ],
  },
  {
    id: "hair",
    icon: Sparkles,
    title: "Hair & Skin",
    summary: "Topical and oral formulations ordered by dermatology and aesthetic practices.",
    bars: [
      { label: "TOPICAL PUMP", density: [9, 10, 7, 8, 9, 6, 10, 8, 7, 9, 8, 10, 6, 9, 8] },
      { label: "DROPPERS", density: [8, 6, 9, 7, 5, 8, 7, 9, 6, 8, 5, 7, 9, 6, 8] },
      { label: "ORAL CAPS", density: [5, 4, 6, 7, 5, 4, 6, 5, 7, 6, 4, 5, 6, 4, 5] },
    ],
  },
  {
    id: "wellness",
    icon: HeartPulse,
    title: "General Health & Wellness",
    summary: "Topical, oral and injectable preparations ordered by wellness practices.",
    bars: [
      { label: "INJECTABLE", density: [10, 7, 9, 8, 10, 6, 9, 8, 7, 9, 10, 7, 8, 9, 6] },
      { label: "LYOPHILIZED", density: [8, 9, 6, 7, 8, 9, 5, 7, 8, 6, 9, 8, 7, 5, 8] },
      { label: "NASAL / ORAL", density: [6, 5, 7, 4, 6, 8, 5, 6, 4, 7, 5, 6, 8, 5, 6] },
    ],
  },
];

const quotes = [
  {
    quote: "ScriptLinkRx cut our turnaround time by 50% and boosted client satisfaction with custom formulas across every clinic location.",
    author: "Sarah Johnson",
    role: "Med Spa Owner, Rejuvenate",
    initials: "SJ",
  },
  {
    quote: "I can now offer precise dermatology prescriptions without sourcing headaches. My patients get exactly what they need, when they need it.",
    author: "Dr. Michael Chen",
    role: "Dermatologist, Advanced Skin Care",
    initials: "MC",
  },
  {
    quote: "Since partnering with ScriptLinkRx, our weight management clinic expanded offerings by 30% while moving every pharmacy workflow into one login.",
    author: "Dr. Lisa Rodriguez",
    role: "Director, New Life Weight Management",
    initials: "LR",
  },
];

const clinicFaqs = [
  {
    q: "What is ScriptLinkRx?",
    a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men's health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in.",
  },
  {
    q: "What are compounded medications?",
    a: "Compounded medications are custom preparations made by a state-licensed 503A compounding pharmacy for an identified patient's prescription, or in batches by an FDA-registered 503B outsourcing facility for clinic office use. Clinics prescribe compounded medications such as glutathione, peptides, hormone preparations and other formulations when an approved drug does not meet a specific patient's documented clinical need. Compounded medications are not FDA-approved.",
  },
  {
    q: "How does a compounding medications ordering platform work for clinics?",
    a: "A compounding medications ordering platform brings multiple partner 503A compounding pharmacies and 503B outsourcing facilities into one catalog for a practice. On ScriptLinkRx, the clinic selects the patient to view preparations offered by pharmacies licensed in that patient's state, a licensed prescriber signs the prescription, payment is handled by clinic-pay or patient-pay checkout, and the clinic tracks fulfillment and refills in one place.",
  },
  {
    q: "Is ScriptLinkRx a pharmacy?",
    a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance.",
  },
  {
    q: "Which states does the pharmacy network cover?",
    a: "Partner pharmacies hold licenses across all 50 states and DC. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient's state.",
  },
  {
    q: "What is the difference between 503A and 503B ordering?",
    a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts.",
  },
  {
    q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?",
    a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing.",
  },
  {
    q: "Can clinics order controlled substances?",
    a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to.",
  },
  {
    q: "How does a clinic get started?",
    a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated.",
  },
  {
    q: "Are compounded medications FDA-approved?",
    a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx's guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law.",
  },
];

const guides = [
  { label: "503A pharmacy ordering", href: "#workbench" },
  { label: "503B office-use ordering", href: "#workbench" },
  { label: "TRT & hormone sourcing", href: "#specialties" },
  { label: "Peptide sourcing", href: "#specialties" },
  { label: "GLP-1 ordering rules", href: "#faq" },
  { label: "For med spas & telehealth", href: "#stages" },
  { label: "Partner pharmacies by state", href: "#coverage-map" },
  { label: "503A vs 503B compounding", href: "#faq" },
];

const barcodeColumns = [
  [32, 48, 26, 62, 44, 28, 54, 38, 60, 30, 46, 52],
  [54, 30, 46, 24, 58, 42, 34, 62, 28, 50, 36, 48],
  [28, 56, 40, 52, 30, 64, 44, 26, 54, 38, 60, 32],
  [46, 34, 60, 28, 48, 36, 58, 42, 30, 52, 40, 56],
];

const footerLinks = [
  { label: "Terms of Service", href: "https://scriptlinkrx.com/terms-and-services" },
  { label: "Privacy Policy", href: "https://scriptlinkrx.com/privacy-policy" },
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#workbench" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "Catalog", href: "?view=sales-catalog" },
  { label: "Sales", href: "?view=sales" },
];

export function BayeslineLanding({
  version,
  onVersionChange,
}: {
  version: LandingVersion;
  onVersionChange: (version: LandingVersion) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Dark plum hero portal interactive state
  const [heroFilter, setHeroFilter] = useState<"ALL" | "503A" | "503B">("ALL");
  const [selectedOrderId, setSelectedOrderId] = useState(portalOrders[0].id);

  // Light warm ivory 4-tab workbench
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("503a");
  const [stateFilter503A, setStateFilter503A] = useState<"ALL" | "FL" | "TX" | "CA" | "NY">("ALL");
  const [journeyStep, setJourneyStep] = useState(0);

  // Asymmetric stone-taupe specialty card
  const [activeSpecialtyId, setActiveSpecialtyId] = useState(specialties[0].id);

  // Pull-quote switcher
  const [quoteIndex, setQuoteIndex] = useState(0);

  // FAQ accordion
  const [openFaq, setOpenFaq] = useState<number>(0);

  const workbenchRef = useRef<HTMLDivElement>(null);

  const visiblePortalOrders = useMemo(() => {
    if (heroFilter === "ALL") return portalOrders;
    return portalOrders.filter(order => order.pathway === heroFilter);
  }, [heroFilter]);

  const activeOrder =
    visiblePortalOrders.find(order => order.id === selectedOrderId) ??
    visiblePortalOrders[0] ??
    portalOrders[0];

  const visible503A = useMemo(() => {
    if (stateFilter503A === "ALL") return catalog503A;
    return catalog503A.filter(item => item.states.includes(stateFilter503A));
  }, [stateFilter503A]);

  const currentSpecialty =
    specialties.find(item => item.id === activeSpecialtyId) ?? specialties[0];
  const currentQuote = quotes[quoteIndex];

  useEffect(() => {
    if (activeTab !== "journey") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setJourneyStep(prev => (prev + 1) % journeySteps.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [activeTab]);

  return (
    <div className="bl-root">
      {/* DARK VELVET PLUM BAND — Framed Header + Hero + Portal + Editorial Problem */}
      <div className="bl-plum-zone">
        <div className="bl-grid-lines" aria-hidden="true">
          <span /><span /><span /><span />
        </div>

        {/* Framed floating Bayesline header */}
        <header className="bl-header">
          <div className="bl-container bl-header-row">
            <div className="bl-nav-box">
              <a href="#hero" className="bl-brand" aria-label="ScriptLinkRx home">
                <img src={landingAsset("new_logo.svg")} alt="" width="22" height="22" />
                <span>SCRIPTLINKRX</span>
              </a>
              <nav className="bl-nav" aria-label="Primary">
                {navigation.map(item => (
                  <a key={item.label} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="bl-header-right">
              <VersionMenu value={version} onChange={onVersionChange} />
              <a href="?view=login" className="bl-header-pill bl-login-pill">
                <span>Log in</span>
              </a>
              <a href="?view=request-demo" className="bl-header-pill bl-demo-pill">
                <span>503A &amp; 503B · Request demo</span>
                <ArrowRight size={13} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="bl-menu-toggle"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                onClick={() => setMenuOpen(open => !open)}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="bl-mobile-nav" aria-label="Mobile navigation">
              {navigation.map(item => (
                <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                  <span>{item.label}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              ))}
              <div className="bl-mobile-actions">
                <a href="?view=login" className="bl-btn bl-btn-plum-outline" onClick={() => setMenuOpen(false)}>
                  Log in
                </a>
                <a href="?view=request-demo" className="bl-btn bl-btn-ivory" onClick={() => setMenuOpen(false)}>
                  Request a demo
                </a>
              </div>
            </nav>
          )}
        </header>

        {/* HERO */}
        <section id="hero" className="bl-hero">
          <div className="bl-container">
            <div className="bl-hero-top">
              <h1 className="bl-hero-title">
                Compounding
                <span>for modern</span>
                <span>clinics.</span>
              </h1>

              <div className="bl-hero-aside">
                <p className="bl-hero-lead">
                  Order from 17+ licensed 503A compounding pharmacies and FDA-registered 503B
                  outsourcing facilities across all 50 states—with upfront pricing, separate carts,
                  and live tracking in one portal.
                </p>
                <div className="bl-hero-actions">
                  <a href="?view=request-demo" className="bl-btn bl-btn-ivory">
                    Request a demo
                  </a>
                  <a href="?view=register" className="bl-btn bl-btn-plum-outline">
                    Get started
                  </a>
                </div>
              </div>
            </div>

            {/* Dark Velvet Plum Interactive Portal Frame (echoing Bayesline's dark Reports frame) */}
            <div className="bl-portal-shell" role="region" aria-label="Interactive ScriptLinkRx pharmacy portal preview">
              <div className="bl-portal-topbar">
                <div className="bl-portal-brand">
                  <span className="bl-portal-glyph" aria-hidden="true">❖</span>
                  <strong>Orders &amp; Routing</strong>
                  <span className="bl-mono bl-portal-chip">LIVE 50-STATE LICENSE FILTER</span>
                </div>

                <div className="bl-portal-filters" role="group" aria-label="Filter sample orders">
                  {(["ALL", "503A", "503B"] as const).map(mode => (
                    <button
                      key={mode}
                      type="button"
                      className="bl-portal-tab"
                      data-active={heroFilter === mode}
                      onClick={() => setHeroFilter(mode)}
                    >
                      {mode === "ALL" ? "All pathways" : mode === "503A" ? "503A Rx" : "503B Office"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bl-portal-body">
                <div className="bl-portal-table-wrap">
                  <table className="bl-portal-table">
                    <thead>
                      <tr>
                        <th>Updated</th>
                        <th>Order</th>
                        <th>Preparation</th>
                        <th>Type</th>
                        <th>State</th>
                        <th>SLA</th>
                        <th>Price</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visiblePortalOrders.map(row => (
                        <tr
                          key={row.id}
                          data-selected={activeOrder.id === row.id}
                          onClick={() => setSelectedOrderId(row.id)}
                        >
                          <td className="bl-mono bl-dim">{row.date}</td>
                          <td className="bl-mono">{row.id}</td>
                          <td className="bl-prep">{row.preparation}</td>
                          <td>
                            <span className="bl-heat" data-kind={row.pathway}>
                              {row.pathway}
                            </span>
                          </td>
                          <td className="bl-mono">{row.state}</td>
                          <td>
                            <span className="bl-heat" data-tone={row.tone}>
                              {row.turnaround}
                            </span>
                          </td>
                          <td className="bl-mono">{row.price}</td>
                          <td>
                            <span className="bl-heat" data-tone={row.tone}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <aside className="bl-portal-inspector" aria-label="Selected order routing settings">
                  <div className="bl-inspector-head">
                    <span className="bl-mono">ROUTING INSPECTOR</span>
                    <strong className="bl-mono">{activeOrder.id}</strong>
                  </div>

                  <div className="bl-inspector-group">
                    <label>DISPENSING PARTNER</label>
                    <div className="bl-inspector-val">{activeOrder.pharmacy}</div>
                  </div>

                  <div className="bl-inspector-group">
                    <label>CART ISOLATION</label>
                    <div className="bl-inspector-val">{activeOrder.cart}</div>
                  </div>

                  <div className="bl-inspector-split">
                    <div className="bl-inspector-group">
                      <label>CHECKOUT</label>
                      <div className="bl-inspector-val">{activeOrder.checkout}</div>
                    </div>
                    <div className="bl-inspector-group">
                      <label>UPFRONT PRICE</label>
                      <div className="bl-inspector-val bl-mono">{activeOrder.price}</div>
                    </div>
                  </div>

                  <div className="bl-inspector-group">
                    <label>SHIPMENT TELEMETRY</label>
                    <div className="bl-inspector-val bl-telemetry">{activeOrder.tracking}</div>
                  </div>

                  <a href="?view=sales-catalog" className="bl-inspector-cta">
                    <span>Open catalog preview</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </a>
                </aside>
              </div>
            </div>

            {/* Bayesline signature centered counter bar */}
            <p className="bl-odometer">
              The compounding network connecting{" "}
              <strong className="bl-mono">17+</strong> licensed pharmacies,{" "}
              <strong className="bl-mono">5,000+</strong> SKUs, and{" "}
              <strong className="bl-mono">1,250+</strong> clinics across{" "}
              <strong className="bl-mono">50</strong> states &amp; DC
            </p>
          </div>
        </section>

        {/* DARK PLUM PROBLEM BAND — "Markets move fast. Models should too." */}
        <section id="platform" className="bl-problem">
          <div className="bl-container">
            <div className="bl-problem-top">
              <h2 className="bl-problem-title">
                Clinics move fast.
                <span>Pharmacy ordering should too.</span>
              </h2>
              <p className="bl-problem-lead">
                Growing clinics, med spas, and telehealth teams face severe operational bottlenecks
                when juggling 17 separate pharmacy portals, fax forms, and state-licensing spreadsheets.
              </p>
            </div>

            {/* Bayesline signature 4-column micro-barcode architectural rhythm */}
            <div className="bl-barcode-band" aria-hidden="true">
              {barcodeColumns.map((col, ci) => (
                <div key={ci} className="bl-barcode-col">
                  {col.map((w, ri) => (
                    <span key={ri} style={{ width: `${w}%` }} />
                  ))}
                </div>
              ))}
            </div>

            <div className="bl-problem-cols">
              <p>
                Every state enforces different compounding rules, and every pharmacy maintains its
                own catalog, pricing, and shipping workflow. Without a unified layer, staff spend
                hours chasing order status, re-keying prescriptions, and guessing which partner can
                lawfully ship to a patient’s address.
              </p>
              <p>
                ScriptLinkRx replaces fragmented vendor portals with one structured ordering layer:
                patient-specific 503A prescriptions and office-use 503B stock share one login while
                keeping carts, checkouts, pricing, and compliance records cleanly separated.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* WARM IVORY LIGHT CANVAS — 4-Tab Interactive Product Workbench */}
      <section id="workbench" ref={workbenchRef} className="bl-light-section bl-workbench">
        <div className="bl-container">
          <div className="bl-center-head">
            <h2 className="bl-light-h2">503A &amp; 503B ordering on one platform.</h2>
            <p className="bl-light-sub">
              Patient-specific prescriptions go to state-licensed 503A compounding pharmacies;
              office-use stock comes from FDA-registered 503B outsourcing facilities. Inspect how
              every step operates inside a single clinic workspace.
            </p>
          </div>

          {/* Bayesline's 4 uppercase mono tabs */}
          <div className="bl-tabs" role="tablist" aria-label="Platform capabilities">
            {workbenchTabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  className="bl-tab"
                  data-active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Rounded-bezel light app window echoing Bayesline's Holdings Overrides frame */}
          <div className="bl-bezel">
            <div className="bl-bezel-inner">
              {activeTab === "503a" && (
                <div className="bl-panel-503a">
                  <div className="bl-panel-bar">
                    <div>
                      <span className="bl-mono bl-panel-kicker">503A PATIENT-SPECIFIC PRESCRIPTIONS</span>
                      <h3>Catalog filtered automatically by patient state</h3>
                    </div>
                    <div className="bl-state-pills" role="group" aria-label="Filter 503A catalog by state">
                      {(["ALL", "FL", "TX", "CA", "NY"] as const).map(st => (
                        <button
                          key={st}
                          type="button"
                          className="bl-chip-btn"
                          data-active={stateFilter503A === st}
                          onClick={() => setStateFilter503A(st)}
                        >
                          {st === "ALL" ? "All 50 States" : st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bl-rx-grid">
                    {visible503A.map(item => (
                      <article key={item.name} className="bl-rx-card">
                        <div className="bl-rx-media">
                          <img src={item.image} alt={item.name} loading="lazy" />
                        </div>
                        <div className="bl-rx-meta">
                          <span className="bl-mono bl-rx-spec">{item.specialty}</span>
                          <h4>{item.name}</h4>
                          <p>{item.form} · {item.checkout}</p>
                          <div className="bl-rx-foot">
                            <span className="bl-mono bl-rx-price">{item.price}</span>
                            <span className="bl-mono bl-rx-states">Licensed: {item.states.join(", ")}</span>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "503b" && (
                <div className="bl-panel-503b">
                  <div className="bl-panel-bar">
                    <div>
                      <span className="bl-mono bl-panel-kicker">503B OFFICE-USE SUPPLY</span>
                      <h3>Batch-compounded stock from FDA-registered outsourcing facilities</h3>
                    </div>
                    <span className="bl-mono bl-separate-badge">SEPARATE OFFICE-USE CART ENFORCED</span>
                  </div>

                  <div className="bl-503b-list">
                    {catalog503B.map(item => (
                      <article key={item.name} className="bl-503b-row">
                        <img src={item.image} alt={item.name} loading="lazy" />
                        <div className="bl-503b-info">
                          <strong>{item.name}</strong>
                          <span>{item.facility} · {item.pack}</span>
                          <em className="bl-mono">{item.lot}</em>
                        </div>
                        <div className="bl-503b-right">
                          <span className="bl-mono bl-rx-price">{item.price}</span>
                          <a href="?view=request-demo" className="bl-mini-link">
                            Enroll &amp; order <ArrowRight size={12} aria-hidden="true" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "journey" && (
                <div className="bl-panel-journey">
                  <div className="bl-journey-rail" role="tablist" aria-label="Order journey steps">
                    {journeySteps.map((step, i) => {
                      const Icon = step.icon;
                      return (
                        <button
                          key={step.num}
                          type="button"
                          role="tab"
                          aria-selected={journeyStep === i}
                          className="bl-jstep"
                          data-active={journeyStep === i}
                          onClick={() => setJourneyStep(i)}
                        >
                          <div className="bl-jstep-head">
                            <span className="bl-mono">{step.num}</span>
                            <Icon size={14} aria-hidden="true" />
                            <strong>{step.title}</strong>
                          </div>
                          <p>{step.body}</p>
                        </button>
                      );
                    })}
                  </div>
                  <div className="bl-journey-visual">
                    <JourneyScenes index={journeyStep} />
                  </div>
                </div>
              )}

              {activeTab === "tracking" && (
                <div className="bl-panel-tracking">
                  <div className="bl-panel-bar">
                    <div>
                      <span className="bl-mono bl-panel-kicker">LIVE SHIPMENT TELEMETRY &amp; FOLLOW-UP</span>
                      <h3>Every mile pushed to your clinic dashboard automatically</h3>
                    </div>
                    <span className="bl-mono bl-separate-badge">AUTO REFILL REMINDERS ACTIVE</span>
                  </div>

                  <div className="bl-track-list">
                    {trackingFeed.map(item => (
                      <div key={item.code} className="bl-track-card">
                        <div className="bl-track-top">
                          <div>
                            <span className="bl-mono bl-track-code">{item.code}</span>
                            <strong>{item.item}</strong>
                            <span>{item.patient}</span>
                          </div>
                          <span className="bl-mono bl-track-carrier">{item.carrier}</span>
                        </div>
                        <div className="bl-track-bar" aria-hidden="true">
                          <i style={{ width: `${item.progress}%` }} />
                        </div>
                        <div className="bl-track-foot">
                          <span><PackageCheck size={14} aria-hidden="true" /> {item.stage}</span>
                          <span className="bl-mono">{item.progress}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="bl-bezel-fade" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* SIGNATURE BAYESLINE ASYMMETRIC 3-CARD BENTO (Deep Plum Left + Stone Taupe Top-Right + Rich Plum Bottom-Right) */}
      <section id="stages" className="bl-light-section bl-bento-section">
        <div className="bl-container">
          <div className="bl-bento-grid">
            {/* Tall Left Deep Velvet Plum Card */}
            <article className="bl-bento-tall">
              <div className="bl-bento-copy">
                <h3>Designed to meet your practice where you are today.</h3>
                <p>
                  Whether you are a single-provider med spa launching custom formulations or a
                  50-state telehealth group consolidating 17 pharmacy vendors, ScriptLinkRx adapts
                  to your prescribing, payment, and compliance workflow.
                </p>
                <a href="?view=register" className="bl-btn bl-btn-ivory bl-btn-sm">
                  How clinics adopt ScriptLinkRx
                </a>
              </div>

              {/* Signature stepped Roman-numeral timeline graphic (I · II · III) */}
              <div className="bl-roman-diagram" aria-label="Three stages of clinic adoption">
                <div className="bl-roman-stage">
                  <span className="bl-mono bl-roman-num">I</span>
                  <div className="bl-roman-bracket" />
                  <div className="bl-roman-meta">
                    <strong>Onboard once</strong>
                    <span>Verify clinic &amp; prescribers</span>
                  </div>
                </div>
                <div className="bl-roman-stage bl-roman-mid">
                  <span className="bl-mono bl-roman-num">II</span>
                  <div className="bl-roman-bracket" />
                  <div className="bl-roman-meta">
                    <strong>Route 503A &amp; 503B</strong>
                    <span>State-licensed catalog + upfront pricing</span>
                  </div>
                </div>
                <div className="bl-roman-stage bl-roman-high">
                  <span className="bl-mono bl-roman-num">III</span>
                  <div className="bl-roman-bracket" />
                  <div className="bl-roman-meta">
                    <strong>Scale nationwide</strong>
                    <span>Live tracking &amp; automated refills across 50 states</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Right Column Stack */}
            <div className="bl-bento-right">
              {/* Warm Stone-Taupe Card ("End-to-end analytics." → Specialties + Barcode Distribution) */}
              <article id="specialties" className="bl-bento-stone">
                <div className="bl-stone-top">
                  <div>
                    <h3>End-to-end specialty coverage.</h3>
                    <p>{currentSpecialty.summary}</p>
                  </div>
                  <a href="?view=sales-catalog" className="bl-btn bl-btn-charcoal bl-btn-sm">
                    See all specialties
                  </a>
                </div>

                <div className="bl-spec-pills" role="tablist" aria-label="Clinical specialties">
                  {specialties.map(spec => {
                    const Icon = spec.icon;
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        role="tab"
                        aria-selected={activeSpecialtyId === spec.id}
                        className="bl-spec-chip"
                        data-active={activeSpecialtyId === spec.id}
                        onClick={() => setActiveSpecialtyId(spec.id)}
                      >
                        <Icon size={13} aria-hidden="true" />
                        <span>{spec.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Bayesline's iconic horizontal barcode strips */}
                <div className="bl-stone-bars" aria-hidden="true">
                  {currentSpecialty.bars.map(row => (
                    <div key={row.label} className="bl-stone-bar-row">
                      <span className="bl-mono">{row.label}</span>
                      <div className="bl-stone-ticks">
                        {row.density.map((val, idx) => (
                          <i key={idx} style={{ opacity: 0.22 + val * 0.075 }} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* Rich Plum Wine Card ("Deployed in your environment." → Licensed & Compliant) */}
              <article id="quality" className="bl-bento-wine">
                <div className="bl-wine-copy">
                  <h3>Independently licensed. Compliant by design.</h3>
                  <p>
                    ScriptLinkRx is a technology ordering platform, not a pharmacy. Every order is
                    signed by a licensed prescriber and dispensed by an independently licensed 503A
                    pharmacy or FDA-registered 503B facility—with DEA/EPCS support and USP
                    &lt;797&gt;/&lt;800&gt; partner QA.
                  </p>
                </div>

                <div className="bl-wine-visual">
                  <div className="bl-wine-node">
                    <ShieldCheck size={16} aria-hidden="true" />
                    <span className="bl-mono">STATE-FILTERED</span>
                  </div>
                  <div className="bl-wine-line" aria-hidden="true" />
                  <div className="bl-wine-mosaic" aria-hidden="true">
                    {Array.from({ length: 36 }, (_, idx) => (
                      <i key={idx} data-v={(idx * 7 + 3) % 5} />
                    ))}
                    <span className="bl-wine-emblem">
                      <Lock size={14} />
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* WARM IVORY EDITORIAL PULL-QUOTE + PARTNER PHARMACY WALL */}
      <section id="our-partners" className="bl-light-section bl-quote-section">
        <svg className="bl-svg-filter" aria-hidden="true" focusable="false">
          <defs>
            <filter id="bl-white-bg-remove" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -.34016 -1.14432 -.11552 0 1.55" />
              <feComposite in2="SourceAlpha" operator="in" />
            </filter>
          </defs>
        </svg>

        <div className="bl-container">
          <div className="bl-quote-wrap">
            <blockquote className="bl-pullquote">
              “{currentQuote.quote}”
            </blockquote>
            <div className="bl-quote-attr">
              <span className="bl-avatar" aria-hidden="true">{currentQuote.initials}</span>
              <div>
                <strong>{currentQuote.author}</strong>
                <span>{currentQuote.role}</span>
              </div>
              <div className="bl-quote-dots" role="tablist" aria-label="Clinic testimonials">
                {quotes.map((q, idx) => (
                  <button
                    key={q.author}
                    type="button"
                    role="tab"
                    aria-selected={quoteIndex === idx}
                    aria-label={`Read quote from ${q.author}`}
                    className="bl-dot"
                    data-active={quoteIndex === idx}
                    onClick={() => setQuoteIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="bl-partner-strip">
            <div className="bl-partner-head">
              <span className="bl-mono">OUR PARTNER COMPOUNDING PHARMACIES · 17+ LICENSED FACILITIES</span>
              <span className="bl-partner-disclaimer">Logos and trademarks are the property of their respective owners.</span>
            </div>
            <ul className="bl-partner-grid" aria-label="Partner compounding pharmacies">
              {partners.slice(0, 12).map(partner => (
                <li key={partner.image} className="bl-partner-cell">
                  <img
                    src={landingAsset(partner.image)}
                    alt={partner.name}
                    loading="lazy"
                    decoding="async"
                    className={partner.square ? "bl-partner-logo bl-partner-logo-sq" : "bl-partner-logo"}
                    data-monochrome={partner.monochrome}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BAYESLINE'S ICONIC FLOATING BUTTER-GOLD + WARM LIMESTONE COMPARISON & 50-STATE COVERAGE BAND */}
      <section id="coverage-map" className="bl-light-section bl-gold-band">
        <div className="bl-container">
          <div className="bl-limestone-stage">
            {/* Tall Floating Butter-Gold (#f5d484) Slab */}
            <aside className="bl-gold-slab">
              <h2 className="bl-gold-title">Compare ScriptLinkRx with the old way.</h2>

              <div className="bl-gold-block">
                <span className="bl-gold-label">The old way</span>
                <strong className="bl-gold-metric">17 logins · 17 workflows</strong>
                <p>Multiple disconnected vendors, manual faxes, opaque pricing, and high clinic overhead.</p>
              </div>

              <div className="bl-gold-divider" aria-hidden="true" />

              <div className="bl-gold-block">
                <span className="bl-gold-label">The ScriptLinkRx way</span>
                <strong className="bl-gold-metric">1 login · 1 platform</strong>
                <p>17+ licensed 503A &amp; 503B pharmacies, state-filtered catalog, upfront pricing, and live tracking.</p>
              </div>
            </aside>

            {/* Right Limestone Area + Framed 50-State Interactive Coverage Map */}
            <div className="bl-limestone-content">
              <div className="bl-limestone-head">
                <p className="bl-limestone-lead">
                  Partner pharmacies hold licenses across all 50 states and DC. Select any state
                  below to inspect licensed pharmacy coverage, or book a live platform walkthrough
                  with our team.
                </p>
                <div className="bl-limestone-actions">
                  <a href="?view=request-demo" className="bl-btn bl-btn-plum">
                    Request a demo
                  </a>
                  <span className="bl-limestone-note">Talk to our onboarding specialists directly.</span>
                </div>
              </div>

              <div className="bl-coverage-bezel">
                <div className="bl-coverage-chrome">
                  <span className="bl-mono"><MapPin size={13} aria-hidden="true" /> NATIONWIDE COVERAGE · ALL 50 STATES &amp; DC</span>
                  <span className="bl-mono">17+ PHARMACIES · 5,000+ SKUS</span>
                </div>
                <div className="bl-coverage-body">
                  <LandingCoverage />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WARM IVORY LIVE FAQ ACCORDION + GUIDES FOR CLINICS */}
      <section id="faq" className="bl-light-section bl-faq-section">
        <div className="bl-container">
          <div className="bl-faq-grid">
            <div className="bl-faq-left">
              <span className="bl-mono bl-faq-kicker">QUESTIONS CLINICS ASK</span>
              <h2 className="bl-light-h2 bl-faq-h2">Frequently asked questions.</h2>
              <p className="bl-light-sub bl-faq-sub">
                Direct answers on 503A vs. 503B pathways, state licensing, post-shortage GLP-1
                rules, DEA controlled substances, and clinic activation.
              </p>

              <div className="bl-guides-card">
                <span className="bl-mono bl-guides-head">GUIDES FOR CLINICS</span>
                <ul className="bl-guides-list">
                  {guides.map(item => (
                    <li key={item.label}>
                      <a href={item.href}>
                        <span>{item.label}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bl-faq-list" role="region" aria-label="Frequently asked questions">
              {clinicFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="bl-faq-item" data-open={isOpen}>
                    <button
                      type="button"
                      className="bl-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span className="bl-mono bl-faq-num">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="bl-faq-q">{item.q}</span>
                      <ChevronDown size={16} className="bl-faq-chev" aria-hidden="true" />
                    </button>
                    {isOpen && (
                      <div className="bl-faq-ans">
                        <p>{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MINIMALIST DEEP VELVET PLUM FOOTER (echoing Bayesline's closing band) */}
      <footer id="cta" className="bl-footer">
        <div className="bl-container">
          <div className="bl-footer-cta-row">
            <div>
              <h2>Ready to simplify pharmacy fulfillment?</h2>
              <p>
                A 503A and 503B compounding pharmacy network for clinics, med spas and telehealth
                practices—one platform for ordering, e-prescribing and tracking.
              </p>
              <div className="bl-footer-actions">
                <a href="?view=request-demo" className="bl-btn bl-btn-ivory">
                  Request a demo
                </a>
                <a href="?view=register" className="bl-btn bl-btn-plum-outline">
                  Get started
                </a>
              </div>
            </div>

            <div className="bl-footer-emblem" aria-hidden="true">
              <span /><span /><span />
              <span /><span /><span />
              <span /><span /><span />
            </div>
          </div>

          <div className="bl-footer-bar">
            <nav className="bl-footer-nav" aria-label="Footer navigation">
              {footerLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="bl-footer-right">
              <span className="bl-mono">© 2026 · SCRIPTLINKRX</span>
              <a href="#hero" className="bl-top-link" aria-label="Back to top">
                <ArrowUp size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="bl-footer-disclosure">
            ScriptLinkRx is a technology ordering platform and does not compound or dispense
            medications. Compounded medications are not FDA-approved and are dispensed exclusively
            by independently licensed 503A compounding pharmacies or FDA-registered 503B
            outsourcing facilities.
          </p>
        </div>
      </footer>
    </div>
  );
}
