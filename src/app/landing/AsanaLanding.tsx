import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  FileSignature,
  FlaskConical,
  Heart,
  HeartPulse,
  Kanban,
  KeyRound,
  ListChecks,
  MapPin,
  Menu,
  Package,
  Printer,
  Receipt,
  RefreshCw,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { LandingCoverage, LandingPartners } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";

// Version 19, laid out after asana.com: crisp white and warm alabaster surfaces paired with
// Asana's signature blush (#ffeaec), deep burgundy (#690031), coral (#f06a6a), and pastel status
// pills. Features an interactive multi-view Order Workspace (List, Board, Timeline, State Router),
// audience use-case tabs, Work Graph capability bento, 503A/503B side-by-side lanes, a deep
// burgundy responsibility & compliance band, 5-step order journey, live US coverage map, guides,
// 10-question FAQ, and a charcoal sitemap footer. Sample orders and names are illustrative.

const SITE = "https://scriptlinkrx.com";
const PARTNER_COUNT = 17;

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Use cases", href: "#use-cases" },
  { label: "503A & 503B", href: "#solutions" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
];

const licensedStates = coverage.states
  .filter(state => state.id)
  .slice()
  .sort((a, b) => a.id.localeCompare(b.id));

const quickStates = ["TX", "CA", "FL", "NY", "IL", "AZ", "GA", "CO"];

// Illustrative orders for Asana-style List / Board / Timeline workspace views
const sampleOrders = [
  { id: "SL-4829", product: "NAD+ Injection · 100 mg/mL", lane: "503A", state: "TX", pharmacy: "Pharmacy R", prescriber: "Dr. Elena Vance", pay: "Patient-pay", stage: "In transit", tone: "sky", eta: "Tracking live", pct: 78 },
  { id: "SL-4828", product: "Glutathione · 200 mg/mL", lane: "503B", state: "FL", pharmacy: "Facility S", prescriber: "Office use", pay: "Clinic-pay", stage: "Compounding", tone: "lavender", eta: "At the facility", pct: 55 },
  { id: "SL-4827", product: "Sermorelin · 9 mg vial", lane: "503A", state: "CA", pharmacy: "Pharmacy A", prescriber: "Dr. Priya Nair", pay: "Patient-pay", stage: "Pharmacy review", tone: "marigold", eta: "Rx received", pct: 34 },
  { id: "SL-4826", product: "Testosterone Cypionate · 200 mg/mL", lane: "503A", state: "NY", pharmacy: "Pharmacy P", prescriber: "Dr. Elena Vance", pay: "Clinic-pay", stage: "Delivered", tone: "mint", eta: "Refill reminder set", pct: 100 },
  { id: "SL-4825", product: "Tri-Mix · 5 mL vial", lane: "503A", state: "AZ", pharmacy: "Pharmacy W", prescriber: "Dr. Marcus Reed", pay: "Patient-pay", stage: "Delivered", tone: "mint", eta: "Confirmed", pct: 100 },
] as const;

const boardColumns = ["Pharmacy review", "Compounding", "In transit", "Delivered"] as const;

const impactStats = [
  { value: `${PARTNER_COUNT}`, label: "Partner pharmacies", note: "Licensed 503A pharmacies and FDA-registered 503B facilities" },
  { value: "5,000+", label: "Product SKUs", note: "Injectable, oral and topical, in one catalog" },
  { value: "1,250+", label: "Clinics", note: "Clinics, med spas, men’s health and telehealth" },
  { value: "50", label: "States + DC", note: "Catalog filtered to the patient’s state" },
];

// Asana-style Audience / Use-Case Tabs
const useCases = [
  {
    id: "medspa",
    label: "Med Spas",
    tag: "503A + 503B hybrid",
    title: "Run in-office supply and patient prescriptions without crossing wires.",
    summary: "Keep 503B office-use supply for in-clinic treatments cleanly separated from 503A patient prescriptions, all under one clinic login.",
    bullets: [
      "Separate 503A patient and 503B office-use carts & records automatically",
      "Send patient-pay links so front-desk staff aren’t chasing card details",
      "Delivery confirmations and refill reminders go out automatically",
    ],
    cardTitle: "Sample med spa · Active carts",
    cardRows: [
      { label: "503B office-use cart", meta: "Glutathione · Clinic-pay", pill: "Office use", tone: "lavender" },
      { label: "503A patient cart", meta: "Sermorelin · Patient-pay link", pill: "Patient Rx", tone: "coral" },
      { label: "Refill reminders", meta: "Sent automatically after delivery", pill: "Automatic", tone: "mint" },
    ],
    href: `${SITE}/solutions/med-spa-compounding-pharmacy`,
  },
  {
    id: "telehealth",
    label: "Telehealth",
    tag: "50-state routing",
    title: "Coordinate multi-state fulfillment without managing 17 pharmacy portals.",
    summary: "See only products from partner pharmacies licensed to ship to each patient’s state, with every pharmacy’s price shown before you order and every shipment in one list.",
    bullets: [
      "Catalog auto-hides pharmacies not licensed in the patient’s shipping state",
      "17 partner pharmacies behind one login and one workflow",
      "One order list from pharmacy review to delivery, with live tracking",
    ],
    cardTitle: "Orders by patient state",
    cardRows: [
      { label: "Patient in TX → Pharmacy R", meta: "NAD+ Injection · Licensed in TX", pill: "Delivered", tone: "mint" },
      { label: "Patient in CA → Pharmacy A", meta: "Sermorelin · Licensed in CA", pill: "In transit", tone: "sky" },
      { label: "Patient in FL → Pharmacy S", meta: "Tri-Mix · Licensed in FL", pill: "In review", tone: "marigold" },
    ],
    href: `${SITE}/solutions/telehealth-compounding-pharmacy`,
  },
  {
    id: "hormone",
    label: "TRT & Hormone",
    tag: "Controlled substances",
    title: "Streamline hormone therapy with clear dispensing-pharmacy handoff.",
    summary: "Order injectable, topical, and oral hormone preparations from one catalog. For controlled substances, the order page clearly names the dispensing pharmacy for your DEA e-Rx software.",
    bullets: [
      "Order details name the exact dispensing pharmacy for DEA e-prescribing",
      "Injectable, topical, and oral preparations in one catalog",
      "Refill reminders go out automatically after delivery",
    ],
    cardTitle: "Hormone therapy orders",
    cardRows: [
      { label: "Testosterone Cypionate", meta: "Prescriber e-Rx → Pharmacy P", pill: "Pharmacy named", tone: "lavender" },
      { label: "Nandrolone Decanoate", meta: "503A patient-specific · Pharmacy A", pill: "Compounding", tone: "marigold" },
      { label: "Refill reminder", meta: "Sent automatically after delivery", pill: "Automatic", tone: "mint" },
    ],
    href: `${SITE}/solutions/trt-compounding-pharmacy`,
  },
  {
    id: "weight",
    label: "Weight Management",
    tag: "Patient-specific 503A",
    title: "Support supervised weight programs with clear roles at every step.",
    summary: "A licensed prescriber signs every prescription and the dispensing pharmacy reviews it, with each pharmacy’s price shown upfront and live tracking after shipment.",
    bullets: [
      "Know which licensed pharmacy dispenses every order before checkout",
      "Patient-specific 503A prescriptions for one named patient",
      "Tracking updates appear in your clinic’s order list",
    ],
    cardTitle: "Order checkpoints",
    cardRows: [
      { label: "Prescription", meta: "Signed by a licensed prescriber", pill: "Signed", tone: "coral" },
      { label: "Pharmacy review", meta: "By the dispensing pharmacy", pill: "Complete", tone: "mint" },
      { label: "Shipment", meta: "Live tracking in the order list", pill: "In transit", tone: "sky" },
    ],
    href: `${SITE}/solutions/glp-1-compounding-pharmacy`,
  },
  {
    id: "wellness",
    label: "Longevity & Peptides",
    tag: "5,000+ SKUs",
    title: "Expand personalized wellness menus from one transparent catalog.",
    summary: "Source peptides, NAD+, glutathione, and other wellness preparations across licensed partners without juggling separate vendor accounts or price sheets.",
    bullets: [
      "5,000+ product SKUs across injectable, oral, and topical forms",
      "Each pharmacy’s price is shown before you place the order",
      "Deliver straight to the patient or stock approved 503B office supplies",
    ],
    cardTitle: "Catalog snapshot",
    cardRows: [
      { label: "NAD+ Injection", meta: "Patient-specific prescription", pill: "503A", tone: "coral" },
      { label: "Sermorelin", meta: "Patient-specific prescription", pill: "503A", tone: "coral" },
      { label: "Glutathione", meta: "Patient Rx or office-use supply", pill: "503A · 503B", tone: "lavender" },
    ],
    href: `${SITE}/solutions/peptide-compounding-pharmacy`,
  },
] as const;

const lanes = [
  {
    code: "503A",
    tone: "blush",
    eyebrow: "Patient-specific prescriptions",
    title: "Tailored compounding for individual patients",
    body: "Custom preparations compounded by a state-licensed 503A pharmacy for one named patient under a signed prescription.",
    rows: [
      ["Made for", "One identified patient with a clinical need"],
      ["Requires", "Prescription signed by a licensed prescriber"],
      ["Dispensed by", "State-licensed 503A compounding pharmacy"],
      ["State rules", "Only pharmacies licensed in the patient’s state"],
      ["Delivery", "Direct to patient’s door or to your clinic"],
      ["Checkout", "Clinic-pay or patient-pay · Dedicated 503A cart"],
    ],
    linkText: "Explore 503A ordering",
    href: `${SITE}/solutions/503a-compounding-pharmacy-ordering`,
  },
  {
    code: "503B",
    tone: "slate",
    eyebrow: "Office-use supply",
    title: "In-office medications for your clinic",
    body: "Batch-compounded medications produced by FDA-registered 503B outsourcing facilities for in-practice administration.",
    rows: [
      ["Made for", "In-office administration & clinical protocols"],
      ["Requires", "Enrollment with the 503B outsourcing facility"],
      ["Dispensed by", "FDA-registered 503B outsourcing facility"],
      ["State rules", "Available per facility registration & state law"],
      ["Delivery", "Shipped directly to your verified practice"],
      ["Checkout", "Clinic-pay checkout · Dedicated 503B cart"],
    ],
    linkText: "Explore 503B office use",
    href: `${SITE}/solutions/503b-office-use-ordering`,
  },
];

// Competitor-inspired role clarity (Beluga / OpenLoop / live ScriptLinkRx "not a pharmacy")
const roleCards = [
  {
    num: "01",
    icon: UserRound,
    owner: "Your Prescribers",
    tag: "Clinical care",
    body: "Evaluate patients, decide when a compounded preparation is appropriate, and sign every prescription.",
    items: ["Clinical decisions stay with you", "A licensed prescriber signs", "Own e-Rx software for controlled substances"],
  },
  {
    num: "02",
    icon: Building2,
    owner: "ScriptLinkRx",
    tag: "Ordering software",
    body: "Connects your clinic to the network—filtering by state, showing upfront prices, and tracking every order.",
    items: ["17 pharmacies in one catalog", "Clinic-pay or patient-pay", "Live tracking & refill alerts"],
  },
  {
    num: "03",
    icon: FlaskConical,
    owner: "Partner Pharmacies",
    tag: "Compounding & dispensing",
    body: "Independently licensed 503A pharmacies and 503B facilities review, compound, dispense, and manage compliance.",
    items: ["Pharmacy review of every order", "Responsible for their own compliance", "Compounding, dispensing & shipment"],
  },
];

const journeySteps = [
  {
    num: "1",
    owner: "Your clinic",
    title: "Select the patient & see licensed options",
    body: "Choose the patient’s state and browse only formulations from pharmacies legally licensed to ship there, with each pharmacy’s price shown upfront.",
    pill: "State-filtered",
    tone: "coral",
    previewTitle: "Catalog · Patient in Texas (TX)",
    previewDetails: [
      ["Visible partners", "Only TX-licensed pharmacies shown"],
      ["Pricing", "Shown per pharmacy before checkout"],
      ["Dosage forms", "Injectable, oral & topical"],
    ],
  },
  {
    num: "2",
    owner: "Your clinic",
    title: "Build & submit the order in clicks",
    body: "Pair prescriber, patient, preparation, and shipping preference in under a minute. No paperwork, no faxes.",
    pill: "Digital Rx",
    tone: "lavender",
    previewTitle: "Order #SL-4829 · 503A Cart",
    previewDetails: [
      ["Prescriber", "Dr. Elena Vance (sample)"],
      ["Preparation", "NAD+ Injection · 100 mg/mL"],
      ["Submission", "Sent directly to dispensing partner"],
    ],
  },
  {
    num: "3",
    owner: "Clinic or patient",
    title: "Checkout your way",
    body: "Choose clinic-pay or send a secure patient-pay link. 503A prescriptions and 503B office-use supplies always remain in separate carts.",
    pill: "Dual pay",
    tone: "marigold",
    previewTitle: "Checkout · Payment mode",
    previewDetails: [
      ["Mode", "Patient-pay link or Clinic-pay"],
      ["Transparency", "Pharmacy rate visible pre-checkout"],
      ["Ledger", "Separated by 503A / 503B lane"],
    ],
  },
  {
    num: "4",
    owner: "Partner pharmacy",
    title: "Independent review & compounding",
    body: "The selected partner pharmacy reviews the signed prescription, compounds the preparation, and ships it.",
    pill: "Pharmacy review",
    tone: "sky",
    previewTitle: "Dispensing Partner · Pharmacy R",
    previewDetails: [
      ["Review", "Prescription reviewed by the pharmacy"],
      ["Compounding", "Prepared to patient-specific order"],
      ["Shipment", "Shipped with tracking"],
    ],
  },
  {
    num: "5",
    owner: "ScriptLinkRx",
    title: "Track every mile & automate refills",
    body: "Live carrier tracking updates inside your workspace automatically, followed by delivery confirmation and scheduled refill reminders.",
    pill: "Tracked",
    tone: "mint",
    previewTitle: "Delivery & refill follow-up",
    previewDetails: [
      ["Tracking", "Live in your order list"],
      ["Notification", "Delivery confirmation recorded"],
      ["Follow-up", "Refill reminder sent automatically"],
    ],
  },
];

const specialties = [
  { icon: Activity, title: "Hormone Therapy", body: "Injectable, topical, and oral HRT and TRT preparations.", href: `${SITE}/solutions/trt-compounding-pharmacy`, tone: "coral" },
  { icon: Scale, title: "Weight Management", body: "Patient-specific prescriptions for supervised metabolic care.", href: `${SITE}/solutions/glp-1-compounding-pharmacy`, tone: "lavender" },
  { icon: Heart, title: "Sexual Health", body: "Personalized preparations for men’s and women’s sexual health.", href: `${SITE}/blog#sexual-wellness`, tone: "marigold" },
  { icon: Sparkles, title: "Hair & Skin", body: "Custom topical and oral formulations for aesthetics & derm.", href: `${SITE}/blog#skin-aesthetics`, tone: "sky" },
  { icon: HeartPulse, title: "General Wellness", body: "Everyday longevity, peptide, and wellness preparations.", href: `${SITE}/solutions/peptide-compounding-pharmacy`, tone: "mint" },
];

const guides = [
  { tag: "Basics", title: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` },
  { tag: "Regulations", title: "503A vs 503B compounding pharmacies", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` },
  { tag: "Clinical", title: "GLP-1 prescribing after FDA shortage changes", href: `${SITE}/blog/what-is-glp-1` },
  { tag: "Formularies", title: "What are peptides in clinical practice?", href: `${SITE}/blog/what-are-peptides` },
];

const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices, and telehealth companies. It connects your practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout, and live order tracking built in." },
  { q: "What are compounded medications?", a: "Compounded medications are custom preparations made by a state-licensed 503A compounding pharmacy for an identified patient’s prescription, or in batches by an FDA-registered 503B outsourcing facility for clinic office use. Clinics prescribe compounded medications such as glutathione, peptides, hormone preparations, and other formulations when an approved drug does not meet a specific patient’s documented clinical need. Compounded medications are not FDA-approved." },
  { q: "How does a compounding medications ordering platform work for clinics?", a: "It brings multiple partner 503A compounding pharmacies and 503B outsourcing facilities into one catalog. On ScriptLinkRx, the clinic selects the patient to view preparations from pharmacies licensed in that patient’s state, a licensed prescriber signs the prescription, payment is handled via clinic-pay or patient-pay checkout, and the clinic tracks fulfillment and refills in one dashboard." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states and DC. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration after facility enrollment. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug—meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic builds the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page clearly names the pharmacy to send it to." },
  { q: "How does a clinic get started?", a: "Request a demo for a live walkthrough, or register online and complete onboarding with your practice and prescriber details. Ordering opens once your account is activated." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness, or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
];

const footerGroups = [
  {
    label: "Solutions",
    links: [
      { label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
      { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
      { label: "TRT sourcing", href: `${SITE}/solutions/trt-compounding-pharmacy` },
      { label: "Peptide sourcing", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
      { label: "GLP-1 ordering", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
      { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
      { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
    ],
  },
  {
    label: "Specialties",
    links: specialties.map(item => ({ label: item.title, href: item.href })),
  },
  {
    label: "Platform",
    links: [
      { label: "Capabilities", href: "#platform" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Partner pharmacies", href: "#our-partners" },
      { label: "Coverage by state", href: "#coverage-map" },
      { label: "View Catalog", href: "?view=sales-catalog" },
      { label: "Request a demo", href: "?view=request-demo" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Compounded medications", href: `${SITE}/blog/what-are-compounded-medications` },
      { label: "503A vs 503B guide", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` },
      { label: "GLP-1 rules", href: `${SITE}/blog/what-is-glp-1` },
      { label: "Peptide overview", href: `${SITE}/blog/what-are-peptides` },
      { label: "Blog", href: `${SITE}/blog` },
    ],
  },
  {
    label: "Company",
    links: [
      { label: "About", href: `${SITE}/about` },
      { label: "Log in", href: "?view=login" },
      { label: "Register", href: "?view=register" },
      { label: "Privacy Policy", href: `${SITE}/privacy-policy` },
      { label: "Terms & Services", href: `${SITE}/terms-and-services` },
    ],
  },
];

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function AsanaLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Interactive Hero Workspace state (Asana multi-view signature!)
  const [workspaceView, setWorkspaceView] = useState<"list" | "board" | "timeline" | "router">("list");
  const [routerStateId, setRouterStateId] = useState("TX");

  // Interactive sections state
  const [activeUseCaseId, setActiveUseCaseId] = useState<typeof useCases[number]["id"]>("medspa");
  const [filterStateId, setFilterStateId] = useState("TX");
  const [payMode, setPayMode] = useState<"patient" | "clinic">("patient");
  const [activeStep, setActiveStep] = useState(0);

  const routerState = useMemo(
    () => licensedStates.find(s => s.id === routerStateId) ?? licensedStates[0],
    [routerStateId]
  );

  const filterState = useMemo(
    () => licensedStates.find(s => s.id === filterStateId) ?? licensedStates[0],
    [filterStateId]
  );

  const activeUseCase = useMemo(
    () => useCases.find(u => u.id === activeUseCaseId) ?? useCases[0],
    [activeUseCaseId]
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    const mq = window.matchMedia("(min-width: 960px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", closeWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", closeWide);
    };
  }, [menuOpen]);

  return (
    <div className="as-root">
      {/* 1. STICKY CRISP WHITE HEADER */}
      <header className="as-header" data-open={menuOpen}>
        <div className="as-header-inner">
          <a className="as-skip" href="#as-hero-title">Skip to content</a>
          <div className="as-header-left">
            <a className="as-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home">
              <span className="as-brand-mark" aria-hidden="true">
                <img alt="" width="24" height="19" src={landingAsset("new_logo.svg")} />
              </span>
              <span>ScriptLinkRx</span>
            </a>
            <nav className="as-nav" aria-label="Main navigation">
              {navigation.map(item => (
                <a key={item.href} href={item.href}>{item.label}</a>
              ))}
            </nav>
          </div>
          <div className="as-header-right">
            <VersionMenu value={version} onChange={onVersionChange} />
            <a className="as-nav-link as-wide" href="?view=request-demo">Contact sales</a>
            <a className="as-nav-link as-wide" href="?view=login">Log in</a>
            <a className="as-btn as-btn-dark as-register" href="?view=register">Get started</a>
            <button
              type="button"
              className="as-burger"
              aria-expanded={menuOpen}
              aria-controls="as-mobile-nav"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="as-mobile-nav"
            className="as-mobile-nav"
            aria-label="Mobile navigation"
            onClick={e => { if ((e.target as Element).closest("a")) setMenuOpen(false); }}
          >
            {navigation.map(item => (
              <a key={item.href} href={item.href}>
                <span>{item.label}</span>
                <ChevronRight size={15} strokeWidth={1.7} aria-hidden="true" />
              </a>
            ))}
            <div className="as-mobile-nav-actions">
              <a className="as-btn as-btn-outline" href="?view=login">Log in</a>
              <a className="as-btn as-btn-burgundy" href="?view=register">Get started</a>
            </div>
          </nav>
        )}
      </header>

      {/* 2. EDITORIAL BLUSH HERO + INTERACTIVE MULTI-VIEW WORKSPACE */}
      <section id="hero" className="as-hero" aria-labelledby="as-hero-title">
        <div className="as-container">
          <div className="as-hero-copy">
            <a className="as-hero-pill" href="#solutions">
              <span className="as-coral-dots" aria-hidden="true"><i /><i /><i /></span>
              <span>503A &amp; 503B Compounding Network</span>
              <ArrowRight size={13} aria-hidden="true" />
            </a>

            <h1 id="as-hero-title">
              Where clinics and pharmacies coordinate every prescription.
            </h1>

            <p className="as-hero-lede">
              Connect your practice to {PARTNER_COUNT} licensed 503A compounding pharmacies and 503B
              outsourcing facilities. Filter catalogs by patient state, see pharmacy prices upfront,
              and track every shipment from one calm workspace.
            </p>

            <div className="as-hero-actions">
              <a className="as-btn as-btn-burgundy as-btn-lg" href="?view=register">Get started</a>
              <a className="as-btn as-btn-outline as-btn-lg" href="?view=request-demo">Request a demo</a>
            </div>
          </div>

          {/* Interactive Asana-Style Workspace Frame */}
          <div className="as-workspace-shell">
            <div className="as-workspace">
              <div className="as-ws-side" aria-hidden="true">
                <div className="as-ws-side-org">
                  <span className="as-ws-badge"><FlaskConical size={14} strokeWidth={2} /></span>
                  <span>Sample Clinic</span>
                </div>
                <ul>
                  <li data-on><Package size={15} /> Orders</li>
                  <li><Search size={15} /> Catalog</li>
                  <li><UserRound size={15} /> Patients</li>
                  <li><Building2 size={15} /> Pharmacies</li>
                  <li><Receipt size={15} /> Records</li>
                </ul>
                <p>Carts</p>
                <ul>
                  <li><i data-tone="coral" /> 503A patient Rx</li>
                  <li><i data-tone="lavender" /> 503B office use</li>
                </ul>
              </div>
              <div className="as-ws-main">
              <div className="as-ws-header">
                <div className="as-ws-title">
                  <div>
                    <strong>Orders</strong>
                    <span>All pharmacies, one list · Illustrative preview</span>
                  </div>
                </div>

                <div className="as-ws-views" role="tablist" aria-label="Workspace views">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={workspaceView === "list"}
                    onClick={() => setWorkspaceView("list")}
                  >
                    <ListChecks size={14} aria-hidden="true" />
                    <span>List</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={workspaceView === "board"}
                    onClick={() => setWorkspaceView("board")}
                  >
                    <Kanban size={14} aria-hidden="true" />
                    <span>Board</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={workspaceView === "timeline"}
                    onClick={() => setWorkspaceView("timeline")}
                  >
                    <Calendar size={14} aria-hidden="true" />
                    <span>Timeline</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={workspaceView === "router"}
                    onClick={() => setWorkspaceView("router")}
                  >
                    <MapPin size={14} aria-hidden="true" />
                    <span>State Router</span>
                  </button>
                </div>
              </div>

              <div className="as-ws-body" role="tabpanel">
                {workspaceView === "list" && (
                  <div className="as-ws-list">
                    <div className="as-ws-list-head">
                      <span>Order</span>
                      <span>Lane</span>
                      <span>State &amp; pharmacy</span>
                      <span>Checkout</span>
                      <span>Status</span>
                    </div>
                    {sampleOrders.map(order => (
                      <div key={order.id} className="as-ws-list-row">
                        <div className="as-ws-order-cell">
                          <CheckCircle2
                            size={15}
                            className={order.stage === "Delivered" ? "as-check-done" : "as-check-open"}
                            aria-hidden="true"
                          />
                          <div>
                            <strong>{order.product}</strong>
                            <small>{order.id} · {order.prescriber}</small>
                          </div>
                        </div>
                        <div>
                          <span className="as-tag" data-tone={order.lane === "503A" ? "coral" : "lavender"}>
                            {order.lane}
                          </span>
                        </div>
                        <div className="as-ws-partner-cell">
                          <b>{order.state}</b>
                          <span>{order.pharmacy}</span>
                        </div>
                        <div className="as-ws-pay-cell">{order.pay}</div>
                        <div>
                          <span className="as-tag" data-tone={order.tone}>{order.stage}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {workspaceView === "board" && (
                  <div className="as-ws-board">
                    {boardColumns.map(col => {
                      const items = sampleOrders.filter(o => o.stage === col);
                      return (
                        <div key={col} className="as-board-col">
                          <div className="as-board-col-head">
                            <strong>{col}</strong>
                            <span>{items.length}</span>
                          </div>
                          <div className="as-board-cards">
                            {items.map(order => (
                              <div key={order.id} className="as-board-card">
                                <div className="as-board-tags">
                                  <span className="as-tag" data-tone={order.lane === "503A" ? "coral" : "lavender"}>
                                    {order.lane}
                                  </span>
                                  <span className="as-tag" data-tone={order.tone}>{order.state}</span>
                                </div>
                                <strong>{order.product}</strong>
                                <p>{order.pharmacy} · {order.pay}</p>
                                <div className="as-board-foot">
                                  <span>{order.prescriber}</span>
                                  <b>{order.eta}</b>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {workspaceView === "timeline" && (
                  <div className="as-ws-timeline">
                    <div className="as-tl-scale">
                      <span>Order</span>
                      <span>Submitted</span>
                      <span>Pharmacy review</span>
                      <span>Compounded</span>
                      <span>Delivered</span>
                    </div>
                    {sampleOrders.map(order => (
                      <div key={order.id} className="as-tl-row">
                        <div className="as-tl-label">
                          <strong>{order.product}</strong>
                          <span>{order.pharmacy} · {order.state}</span>
                        </div>
                        <div className="as-tl-track">
                          <div
                            className="as-tl-bar"
                            data-tone={order.tone}
                            style={{ width: `${order.pct}%` }}
                          >
                            <span>{order.stage}</span>
                            <small>{order.eta}</small>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {workspaceView === "router" && (
                  <div className="as-ws-router">
                    <div className="as-router-left">
                      <p className="as-router-label">Select patient shipping state</p>
                      <label className="as-select">
                        <span className="as-sr-only">Patient state</span>
                        <select
                          value={routerStateId}
                          onChange={e => setRouterStateId(e.target.value)}
                        >
                          {licensedStates.map(st => (
                            <option key={st.id} value={st.id}>
                              {st.name} ({st.partners.length} licensed)
                            </option>
                          ))}
                        </select>
                        <ChevronDown size={15} aria-hidden="true" />
                      </label>
                      <div className="as-state-chips">
                        {quickStates.map(code => (
                          <button
                            key={code}
                            type="button"
                            aria-pressed={routerStateId === code}
                            onClick={() => setRouterStateId(code)}
                          >
                            {code}
                          </button>
                        ))}
                      </div>
                      <p className="as-router-note">
                        <ShieldCheck size={14} aria-hidden="true" />
                        <span>Pharmacies not licensed there are hidden for <b>{routerState.name}</b>.</span>
                      </p>
                    </div>

                    <div className="as-router-right">
                      <div className="as-router-right-head">
                        <strong>Licensed partner pharmacies in {routerState.name}</strong>
                        <span className="as-tag" data-tone="mint">{routerState.partners.length} available</span>
                      </div>
                      <ul className="as-router-partners">
                        {routerState.partners.map(name => (
                          <li key={name}>
                            <Check size={13} strokeWidth={2.4} aria-hidden="true" />
                            <span>{name}</span>
                          </li>
                        ))}
                        {!routerState.partners.length && (
                          <li className="as-router-empty">Ask our team about current coverage in {routerState.name}.</li>
                        )}
                      </ul>
                      <a className="as-inline-link" href="?view=sales-catalog">
                        <span>Explore the full catalog</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
              </div>
            </div>
            <p className="as-caption">
              Interactive workspace preview. State Router uses the bundled licensing snapshot; order entries are illustrative.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SOCIAL PROOF + IMPACT METRICS */}
      <section className="as-trust-band">
        <div className="as-container">
          <LandingPartners />
          <dl className="as-stats-row">
            {impactStats.map(stat => (
              <div key={stat.label} className="as-stat-card">
                <dd>{stat.value}</dd>
                <dt>{stat.label}</dt>
                <p>{stat.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. SIGNATURE ASANA USE-CASE TABS ("See how practices coordinate care") */}
      <section id="use-cases" className="as-section as-usecases-band" aria-labelledby="as-usecases-title">
        <div className="as-container">
          <div className="as-section-head">
            <span className="as-eyebrow">Built for every practice model</span>
            <h2 id="as-usecases-title">See how modern clinics streamline compounding.</h2>
            <p>
              Whether you operate an in-person med spa or a 50-state telehealth brand, ScriptLinkRx adapts to your prescribing and fulfillment flow.
            </p>
          </div>

          <div className="as-pill-tabs" role="tablist" aria-label="Practice use cases">
            {useCases.map(item => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeUseCaseId === item.id}
                onClick={() => setActiveUseCaseId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="as-usecase-stage" role="tabpanel" key={activeUseCase.id}>
            <div className="as-usecase-copy">
              <span className="as-tag" data-tone="coral">{activeUseCase.tag}</span>
              <h3>{activeUseCase.title}</h3>
              <p>{activeUseCase.summary}</p>
              <ul>
                {activeUseCase.bullets.map(bullet => (
                  <li key={bullet}>
                    <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="as-usecase-actions">
                <a className="as-btn as-btn-burgundy" href="?view=request-demo">See a tailored demo</a>
                <a className="as-inline-link" href={activeUseCase.href}>
                  <span>Learn more</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="as-usecase-card">
              <div className="as-usecase-card-head">
                <strong>{activeUseCase.cardTitle}</strong>
                <span>Illustrative</span>
              </div>
              <div className="as-usecase-rows">
                {activeUseCase.cardRows.map(row => (
                  <div key={row.label} className="as-usecase-row">
                    <div>
                      <strong>{row.label}</strong>
                      <span>{row.meta}</span>
                    </div>
                    <span className="as-tag" data-tone={row.tone}>{row.pill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ASANA WORK GRAPH BENTO — CORE CAPABILITIES */}
      <section id="platform" className="as-section as-bento-band" aria-labelledby="as-platform-title">
        <div className="as-container">
          <div className="as-section-head">
            <span className="as-eyebrow">Connected platform</span>
            <h2 id="as-platform-title">Everything your team needs to order with clarity.</h2>
            <p>
              Replace scattered pharmacy logins, fax sheets, and shipment emails with four connected building blocks.
            </p>
          </div>

          <div className="as-bento">
            {/* Wide Card 1: State-Filtered Catalog */}
            <article className="as-bento-card as-bento-wide">
              <div className="as-bento-copy">
                <span className="as-bento-icon" data-tone="coral"><Search size={17} aria-hidden="true" /></span>
                <h3>Search one catalog filtered by patient state</h3>
                <p>
                  Select the patient’s state and ScriptLinkRx shows only preparations from partner pharmacies licensed to ship there, with each pharmacy’s price shown before you order.
                </p>
                <div className="as-mini-states" role="group" aria-label="Preview state filter">
                  {["TX", "CA", "FL", "NY"].map(code => (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={filterStateId === code}
                      onClick={() => setFilterStateId(code)}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
              <div className="as-bento-visual">
                <div className="as-mini-window">
                  <div className="as-mini-window-head">
                    <span><MapPin size={12} aria-hidden="true" /> Patient state: <b>{filterState.name}</b></span>
                    <span className="as-tag" data-tone="mint">{filterState.partners.length} licensed</span>
                  </div>
                  <div className="as-mini-rows">
                    {[
                      { sku: "NAD+ Injection · 100 mg/mL", lane: "503A" },
                      { sku: "Sermorelin · 9 mg vial", lane: "503A" },
                      { sku: "Glutathione · 200 mg/mL", lane: "503B" },
                    ].map(row => (
                      <div key={row.sku} className="as-mini-row">
                        <div>
                          <strong>{row.sku}</strong>
                          <span>Ships to {filterState.id} · price shown before checkout</span>
                        </div>
                        <span className="as-tag" data-tone={row.lane === "503A" ? "coral" : "lavender"}>{row.lane}</span>
                      </div>
                    ))}
                  </div>
                  <p className="as-mini-foot">Illustrative products. Pharmacy count from the bundled licensing snapshot.</p>
                </div>
              </div>
            </article>

            {/* Card 2: Flexible Checkout */}
            <article className="as-bento-card">
              <span className="as-bento-icon" data-tone="lavender"><CreditCard size={17} aria-hidden="true" /></span>
              <h3>Clinic-pay or patient-pay checkout</h3>
              <p>
                Choose how every order gets paid with transparent pharmacy pricing displayed before submission.
              </p>
              <div className="as-pay-box">
                <div className="as-pay-toggle" role="group" aria-label="Checkout mode">
                  <button type="button" aria-pressed={payMode === "patient"} onClick={() => setPayMode("patient")}>
                    Patient-pay
                  </button>
                  <button type="button" aria-pressed={payMode === "clinic"} onClick={() => setPayMode("clinic")}>
                    Clinic-pay
                  </button>
                </div>
                <p className="as-pay-copy">
                  {payMode === "patient"
                    ? "Send a clean direct checkout link to the patient so they pay the pharmacy total directly."
                    : "Settle orders on your clinic account—ideal for bundled memberships and 503B office supply."}
                </p>
                <div className="as-pay-carts">
                  <span><b>503A cart</b> Patient Rx</span>
                  <span><b>503B cart</b> Office use</span>
                </div>
              </div>
            </article>

            {/* Card 3: Before vs After */}
            <article className="as-bento-card">
              <span className="as-bento-icon" data-tone="marigold"><KeyRound size={17} aria-hidden="true" /></span>
              <h3>1 login instead of {PARTNER_COUNT} portals</h3>
              <p>
                Stop chasing passwords, fax confirmations, and scattered shipment emails across separate pharmacies.
              </p>
              <div className="as-vs-stack">
                <div className="as-vs-item as-vs-old">
                  <Printer size={14} aria-hidden="true" />
                  <div>
                    <strong>Before</strong>
                    <span>{PARTNER_COUNT} logins · {PARTNER_COUNT} workflows · multiple vendors</span>
                  </div>
                </div>
                <div className="as-vs-item as-vs-new">
                  <ShieldCheck size={14} aria-hidden="true" />
                  <div>
                    <strong>With ScriptLinkRx</strong>
                    <span>1 login · 1 workflow · 1 platform</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Wide Card 4: Live Tracking, Refills & DEA Handoff */}
            <article className="as-bento-card as-bento-wide">
              <div className="as-bento-copy">
                <span className="as-bento-icon" data-tone="mint"><Truck size={17} aria-hidden="true" /></span>
                <h3>Live tracking, refill reminders &amp; a clear controlled-substance handoff</h3>
                <p>
                  Every shipment milestone pushes straight into your clinic timeline. Delivery confirmations and refill reminders run automatically, and controlled-substance orders clearly identify the dispensing pharmacy for DEA e-Rx software.
                </p>
              </div>
              <div className="as-bento-visual">
                <div className="as-signal-list">
                  <div className="as-signal-item">
                    <span className="as-signal-dot" data-tone="sky"><Truck size={13} aria-hidden="true" /></span>
                    <div>
                      <strong>Live carrier tracking</strong>
                      <span>Pharmacy to clinic or patient doorstep</span>
                    </div>
                    <span className="as-tag" data-tone="sky">In transit</span>
                  </div>
                  <div className="as-signal-item">
                    <span className="as-signal-dot" data-tone="mint"><Bell size={13} aria-hidden="true" /></span>
                    <div>
                      <strong>Automated refill reminder</strong>
                      <span>Scheduled automatically after delivery</span>
                    </div>
                    <span className="as-tag" data-tone="mint">Automated</span>
                  </div>
                  <div className="as-signal-item">
                    <span className="as-signal-dot" data-tone="lavender"><FileSignature size={13} aria-hidden="true" /></span>
                    <div>
                      <strong>Controlled substance handoff</strong>
                      <span>Dispensing pharmacy named for DEA e-Rx</span>
                    </div>
                    <span className="as-tag" data-tone="lavender">Pharmacy named</span>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 6. 503A vs 503B SIDE-BY-SIDE LANES */}
      <section id="solutions" className="as-section as-lanes-band" aria-labelledby="as-lanes-title">
        <div className="as-container">
          <div className="as-section-head">
            <span className="as-eyebrow">503A &amp; 503B clarity</span>
            <h2 id="as-lanes-title">Two compliant ordering lanes. One account.</h2>
            <p>
              Manage patient-specific 503A prescriptions and 503B office-use batches side by side while keeping carts, billing, and records strictly separated.
            </p>
          </div>

          <div className="as-lanes-grid">
            {lanes.map(lane => (
              <article key={lane.code} className="as-lane-card" data-tone={lane.tone}>
                <div className="as-lane-head">
                  <span className="as-lane-code">{lane.code}</span>
                  <span className="as-lane-eyebrow">{lane.eyebrow}</span>
                </div>
                <h3>{lane.title}</h3>
                <p className="as-lane-body">{lane.body}</p>
                <dl className="as-lane-specs">
                  {lane.rows.map(([key, val]) => (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
                <a className="as-inline-link" href={lane.href}>
                  <span>{lane.linkText}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          <div className="as-fda-note">
            <ShieldCheck size={16} aria-hidden="true" />
            <p>
              <strong>Important disclosure:</strong> Compounded medications are not FDA-approved.
              Prescribing decisions rest with the licensed treating provider under federal and state law.
            </p>
          </div>
        </div>
      </section>

      {/* 7. DEEP BURGUNDY AUTHORITY BAND — CLEAR DIVISION OF RESPONSIBILITY */}
      <section id="quality" className="as-section as-burgundy-band" aria-labelledby="as-quality-title">
        <div className="as-container">
          <div className="as-burgundy-head">
            <span className="as-eyebrow as-eyebrow-light">Clear roles &amp; compliance</span>
            <h2 id="as-quality-title">Ordering software, not a pharmacy.</h2>
            <p>
              ScriptLinkRx does not compound or dispense medications. Each party has a clearly defined role, from the prescription to the doorstep.
            </p>
          </div>

          <div className="as-roles-grid">
            {roleCards.map(role => (
              <article key={role.num} className="as-role-card">
                <div className="as-role-top">
                  <span className="as-role-icon"><role.icon size={17} aria-hidden="true" /></span>
                  <span className="as-role-num">{role.num} · {role.tag}</span>
                </div>
                <h3>{role.owner}</h3>
                <p>{role.body}</p>
                <ul>
                  {role.items.map(item => (
                    <li key={item}>
                      <Check size={13} strokeWidth={2.4} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="as-burgundy-bar">
            <div className="as-trust-chips">
              <span><ShieldCheck size={14} aria-hidden="true" /> Independently licensed pharmacies</span>
              <span><MapPin size={14} aria-hidden="true" /> State-by-state license gating</span>
              <span><Receipt size={14} aria-hidden="true" /> Upfront pharmacy pricing</span>
              <span><ClipboardCheck size={14} aria-hidden="true" /> Separate 503A &amp; 503B records</span>
            </div>
            <a
              className="as-legit-pill"
              href="https://www.legitscript.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ShieldCheck size={14} aria-hidden="true" />
              <span>LegitScript Certified</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 8. 5-STEP ORDER JOURNEY */}
      <section id="how-it-works" className="as-section as-journey-band" aria-labelledby="as-journey-title">
        <div className="as-container">
          <div className="as-section-head">
            <span className="as-eyebrow">How it works</span>
            <h2 id="as-journey-title">From patient need to doorstep in five clear steps.</h2>
            <p>
              Click any milestone to see who acts and how your team stays informed without phone calls or fax machines.
            </p>
          </div>

          <div className="as-journey-grid">
            <ol className="as-steps">
              {journeySteps.map((step, idx) => (
                <li key={step.num}>
                  <button
                    type="button"
                    aria-pressed={activeStep === idx}
                    onClick={() => setActiveStep(idx)}
                  >
                    <span className="as-step-badge">{step.num}</span>
                    <div className="as-step-copy">
                      <div className="as-step-meta">
                        <span>{step.owner}</span>
                        <span className="as-tag" data-tone={step.tone}>{step.pill}</span>
                      </div>
                      <strong>{step.title}</strong>
                      <p>{step.body}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ol>

            <div className="as-step-preview">
              <div className="as-preview-card" key={journeySteps[activeStep].num}>
                <div className="as-preview-top">
                  <span>Step {journeySteps[activeStep].num} of 5</span>
                  <span className="as-tag" data-tone={journeySteps[activeStep].tone}>
                    {journeySteps[activeStep].owner}
                  </span>
                </div>
                <h3>{journeySteps[activeStep].previewTitle}</h3>
                <dl className="as-preview-dl">
                  {journeySteps[activeStep].previewDetails.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="as-preview-bars" aria-hidden="true">
                  {journeySteps.map((s, i) => (
                    <span key={s.num} data-on={i <= activeStep || undefined} />
                  ))}
                </div>
                <div className="as-preview-controls">
                  <button
                    type="button"
                    onClick={() => setActiveStep(s => (s - 1 + journeySteps.length) % journeySteps.length)}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStep(s => (s + 1) % journeySteps.length)}
                  >
                    Next step
                  </button>
                </div>
              </div>
              <p className="as-caption">Illustrative workflow view.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. INTERACTIVE NATIONWIDE COVERAGE MAP + SPECIALTIES */}
      <section className="as-section as-coverage-band">
        <div className="as-container">
          <LandingCoverage />
          <p className="as-caption">
            Interactive US licensing map using the bundled pharmacy directory snapshot. Confirm live product and state availability in the catalog.
          </p>

          <div id="specialty-services" className="as-specialties-wrap">
            <div className="as-section-head as-section-head-compact">
              <span className="as-eyebrow">Clinical specialties</span>
              <h2>Compounded preparations across five core specialties.</h2>
            </div>
            <ul className="as-specialties-grid">
              {specialties.map(item => (
                <li key={item.title}>
                  <a className="as-specialty-card" href={item.href}>
                    <span className="as-bento-icon" data-tone={item.tone}>
                      <item.icon size={17} aria-hidden="true" />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    <span className="as-specialty-more">
                      Explore <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. CLINICAL GUIDES + 10-QUESTION FAQ */}
      <section id="faq" className="as-section as-faq-band" aria-labelledby="as-faq-title">
        <div className="as-container">
          <div className="as-guides-strip">
            <div className="as-guides-head">
              <strong><BookOpen size={15} aria-hidden="true" /> Guides for healthcare clinics</strong>
              <a className="as-inline-link" href={`${SITE}/blog`}>
                <span>Browse all guides</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="as-guides-grid">
              {guides.map(guide => (
                <a key={guide.title} className="as-guide-card" href={guide.href}>
                  <span className="as-tag" data-tone="coral">{guide.tag}</span>
                  <strong>{guide.title}</strong>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="as-faq-grid">
            <div className="as-faq-intro">
              <span className="as-eyebrow">FAQ</span>
              <h2 id="as-faq-title">Clear answers before you onboard.</h2>
              <p>
                Everything clinics ask about 503A/503B ordering, multi-state coverage, GLP-1 rules, controlled substances, and compliance.
              </p>
              <div className="as-faq-actions">
                <a className="as-btn as-btn-burgundy" href="?view=request-demo">Request a demo</a>
                <a className="as-btn as-btn-outline" href="?view=sales-catalog">View Catalog</a>
              </div>
            </div>
            <div className="as-faq-list">
              {faqs.map(item => (
                <details key={item.q} name="as-faq">
                  <summary>
                    <span>{item.q}</span>
                    <ChevronDown size={16} strokeWidth={1.8} aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. ASANA DEEP BURGUNDY CLOSING CTA */}
      <section id="cta" className="as-closing" aria-labelledby="as-cta-title">
        <div className="as-container">
          <div className="as-closing-inner">
            <span className="as-coral-dots as-coral-dots-lg" aria-hidden="true"><i /><i /><i /></span>
            <h2 id="as-cta-title">
              The calmest way to coordinate your clinic’s compounding workflow.
            </h2>
            <p>
              Join 1,250+ practices sourcing 503A patient prescriptions and 503B office-use supply through one connected network.
            </p>
            <div className="as-closing-actions">
              <a className="as-btn as-btn-blush as-btn-lg" href="?view=register">Get started</a>
              <a className="as-btn as-btn-outline-light as-btn-lg" href="?view=request-demo">Request a demo</a>
            </div>
            <div className="as-closing-notes">
              <span><ShieldCheck size={15} aria-hidden="true" /> 503A &amp; 503B in one account</span>
              <span><Package size={15} aria-hidden="true" /> {PARTNER_COUNT} partner pharmacies</span>
              <span><RefreshCw size={15} aria-hidden="true" /> Live tracking &amp; refills</span>
            </div>
          </div>
        </div>
      </section>

      {/* 12. ASANA DARK CHARCOAL SITEMAP FOOTER */}
      <footer id="footer" className="as-footer">
        <div className="as-container">
          <div className="as-footer-top">
            <div className="as-footer-brand">
              <a className="as-brand as-brand-light" href="#hero" aria-label="ScriptLinkRx home">
                <span className="as-brand-mark" aria-hidden="true">
                  <img alt="" width="24" height="19" src={landingAsset("new_logo.svg")} />
                </span>
                <span>ScriptLinkRx</span>
              </a>
              <p>
                Compounding pharmacy ordering platform connecting clinics, med spas, and telehealth
                companies to licensed 503A pharmacies and 503B outsourcing facilities.
              </p>
            </div>
            {footerGroups.map(group => (
              <div key={group.label} className="as-footer-col">
                <h2>{group.label}</h2>
                <ul>
                  {group.links.map(link => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="as-footer-bottom">
            <p>
              ScriptLinkRx is a software platform and does not compound or dispense medications.
              Compounded medications are not FDA-approved.
            </p>
            <p>© 2026 <a href={SITE}>ScriptLinkRx</a>. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
