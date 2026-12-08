import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  FileSignature,
  FlaskConical,
  Heart,
  HeartPulse,
  KeyRound,
  Lock,
  MapPin,
  Menu,
  Moon,
  Printer,
  Receipt,
  RefreshCw,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { LandingCoverage, LandingPartners } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";

// Version 14, laid out after vercel.com (Geist design system): a 1080px architectural 1px hairline
// grid with corner crosshairs (+), Geist Sans + monospace telemetry, prismatic hero light field,
// interactive state-routing console, 2x2 capability modules, side-by-side 503A/503B matrix,
// 3-layer practice responsibility stack, interactive practice-type explorer, 5-step order journey,
// live coverage map, specialties + guides, 10-question FAQ, and a Light/Dark theme switcher.
// Copy follows the live scriptlinkrx.com; sample orders, prices and names are illustrative.

const SITE = "https://scriptlinkrx.com";
const PARTNER_COUNT = 17;

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#solutions" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "Compliance", href: "#quality" },
  { label: "FAQ", href: "#faq" },
];

const licensedStates = coverage.states
  .filter(state => state.id)
  .slice()
  .sort((a, b) => a.id.localeCompare(b.id));

const featuredStateIds = ["TX", "CA", "FL", "NY", "IL", "AZ", "GA", "CO"];

const scaleMetrics = [
  { value: `${PARTNER_COUNT}`, label: "Partner pharmacies", detail: "503A pharmacies & 503B facilities" },
  { value: "5,000+", label: "Product SKUs", detail: "Injectable, oral & topical formulas" },
  { value: "1,250+", label: "Clinics", detail: "Med spas, TRT & telehealth teams" },
  { value: "50", label: "States + DC", detail: "Auto-filtered by patient location" },
];

const catalogSamples: Record<"503A" | "503B", { name: string; form: string; strength: string; note: string; turnaround: string }[]> = {
  "503A": [
    { name: "NAD+ Injection", form: "Injectable", strength: "100 mg/mL · 10 mL", note: "Patient-specific Rx", turnaround: "Clinic or patient" },
    { name: "Sermorelin Acetate", form: "Lyophilized vial", strength: "9 mg / 15 mg", note: "Patient-specific Rx", turnaround: "Cold-chain tracked" },
    { name: "Glutathione", form: "Injectable", strength: "200 mg/mL · 30 mL", note: "Patient-specific Rx", turnaround: "Direct to patient" },
    { name: "Testosterone Cypionate", form: "Injectable", strength: "200 mg/mL · 10 mL", note: "DEA e-Rx handoff", turnaround: "Direct or clinic" },
  ],
  "503B": [
    { name: "Glutathione Office Supply", form: "Sterile batch", strength: "200 mg/mL · Multi-vial", note: "In-office administration", turnaround: "Facility enrolled" },
    { name: "MIC + B12 Lipotropic", form: "Sterile batch", strength: "30 mL office vial", note: "In-office administration", turnaround: "cGMP outsourced" },
    { name: "Tri-Immune Wellness", form: "Sterile batch", strength: "30 mL office vial", note: "In-office administration", turnaround: "Ships to practice" },
    { name: "Ascorbic Acid IV", form: "Sterile batch", strength: "500 mg/mL · 50 mL", note: "In-office administration", turnaround: "Batch QA documented" },
  ],
};

const oldWayItems = [
  { icon: KeyRound, label: `${PARTNER_COUNT} pharmacy logins`, detail: "Separate portals, expired passwords, and fragmented order histories." },
  { icon: Printer, label: "Manual faxes & PDF forms", detail: "Re-typing patient demographics and calling to confirm receipt." },
  { icon: MapPin, label: "Manual state license checks", detail: "Guessing which pharmacy can legally ship to a patient’s state." },
  { icon: Receipt, label: "Hidden pricing & split billing", detail: "Chasing quotes across spreadsheets and reconciling multiple invoices." },
  { icon: Truck, label: "Scattered tracking emails", detail: "No single view for staff or patients asking where their shipment is." },
];

const newWayItems = [
  { icon: Lock, label: "1 connected account", detail: "One login for 503A patient prescriptions and 503B office-use supply." },
  { icon: FileSignature, label: "Click-through prescribing", detail: "Combine patient, prescriber, and preparation in under a minute." },
  { icon: ShieldCheck, label: "Automatic state filtering", detail: "Catalog only displays partners licensed to ship to the patient’s state." },
  { icon: CreditCard, label: "Upfront pricing & dual pay", detail: "See each pharmacy’s price before checkout; choose clinic-pay or patient-pay." },
  { icon: Bell, label: "Unified tracking & refills", detail: "Live shipment milestones and automated refill reminders in one timeline." },
];

const laneComparison = [
  {
    code: "503A",
    badge: "Patient-specific Rx",
    title: "Personalized prescriptions for individual patients",
    summary: "Compounded medications prepared for one identified patient under a signed prescription from a licensed provider.",
    specs: [
      ["Made for", "One named patient with a documented clinical need"],
      ["Requirement", "Signed prescription from a licensed prescriber"],
      ["Fulfilled by", "State-licensed 503A compounding pharmacy"],
      ["State routing", "Filtered strictly to pharmacies licensed in patient’s state"],
      ["Ships to", "Direct to patient’s door or to your clinic"],
      ["Checkout", "Clinic-pay or patient-pay link, separate 503A cart"],
    ],
    cta: "Explore 503A ordering",
    href: `${SITE}/solutions/503a-compounding-pharmacy-ordering`,
  },
  {
    code: "503B",
    badge: "Office-use supply",
    title: "In-office medications for your practice",
    summary: "Batch-compounded preparations manufactured by FDA-registered 503B outsourcing facilities for in-clinic administration.",
    specs: [
      ["Made for", "In-office administration and clinic protocols"],
      ["Requirement", "Facility enrollment completed through onboarding"],
      ["Fulfilled by", "FDA-registered 503B outsourcing facility (cGMP)"],
      ["State routing", "Available according to facility registration & state rules"],
      ["Ships to", "Directly to your verified clinic address"],
      ["Checkout", "Clinic-pay checkout in a separate 503B office-use cart"],
    ],
    cta: "Explore 503B office use",
    href: `${SITE}/solutions/503b-office-use-ordering`,
  },
];

// Competitor-inspired architectural clarity: who owns each layer of the care & fulfillment stack.
const responsibilityStack = [
  {
    layer: "LAYER 01",
    owner: "Your Clinic & Prescribers",
    role: "Clinical authority",
    icon: UserRound,
    points: [
      "Evaluate each patient and determine clinical appropriateness",
      "Sign patient-specific prescriptions and manage medical charts",
      "Direct controlled-substance e-Rx via DEA-registered software",
    ],
  },
  {
    layer: "LAYER 02",
    owner: "ScriptLinkRx Platform",
    role: "Ordering & routing infrastructure",
    icon: Building2,
    highlight: true,
    points: [
      "Filter 5,000+ SKUs strictly by pharmacies licensed in the patient’s state",
      "Show each pharmacy’s pricing upfront with clinic-pay or patient-pay",
      "Keep 503A and 503B carts separate, push live tracking & refill reminders",
    ],
  },
  {
    layer: "LAYER 03",
    owner: "Independent Partner Pharmacies",
    role: "Compounding & dispensing",
    icon: FlaskConical,
    points: [
      "Review every prescription independently before dispensing",
      "Compound, package, and ship under state board & USP standards",
      "Maintain licensure, quality testing, and pharmacy compliance",
    ],
  },
];

// Competitor-inspired practice-type workbench so different buyers immediately see their fit.
const practiceModels = [
  {
    id: "medspa",
    label: "Med Spas & Aesthetics",
    headline: "Stock in-office protocols and ship take-home prescriptions from one login.",
    summary: "Run 503B office-use vials for in-clinic treatments alongside 503A patient-specific skincare, hair, and wellness prescriptions without mixing carts or invoices.",
    highlights: [
      "Separate 503A patient and 503B office-use carts & records",
      "Patient-pay checkout links eliminate front-desk billing friction",
      "Direct-to-patient delivery for ongoing aesthetic regimens",
    ],
    metrics: [
      { k: "Primary lanes", v: "503A + 503B" },
      { k: "Checkout", v: "Clinic or Patient-pay" },
      { k: "Core categories", v: "Hair, Skin & Wellness" },
    ],
    href: `${SITE}/solutions/med-spa-compounding-pharmacy`,
  },
  {
    id: "telehealth",
    label: "Telehealth Companies",
    headline: "Scale across all 50 states without managing 17 pharmacy relationships.",
    summary: "Automatically match every patient’s shipping state to licensed partner pharmacies, compare transparent pharmacy pricing, and track every parcel from one central dashboard.",
    highlights: [
      "Automatic state-license gating across all 50 states and DC",
      "Redundant multi-pharmacy network reduces fulfillment bottlenecks",
      "Live shipment status and automated refill prompts keep retention high",
    ],
    metrics: [
      { k: "Coverage", v: "50 States + DC" },
      { k: "Network", v: `${PARTNER_COUNT} Pharmacies` },
      { k: "Fulfillment", v: "Direct-to-patient" },
    ],
    href: `${SITE}/solutions/telehealth-compounding-pharmacy`,
  },
  {
    id: "hormone",
    label: "TRT & Hormone Clinics",
    headline: "Streamlined hormone therapy ordering with clear DEA e-Rx handoff.",
    summary: "Compare injectable, topical, and oral hormone formulations across vetted partners, with clear pharmacy identification for DEA-registered controlled substance prescribing.",
    highlights: [
      "Order page names the exact dispensing pharmacy for DEA e-Rx",
      "Multiple dosage forms: injectables, creams, troches, and capsules",
      "Automated refill reminders support consistent long-term protocols",
    ],
    metrics: [
      { k: "Controlled Rx", v: "DEA workflow ready" },
      { k: "Dosage forms", v: "Injectable / Topical / Oral" },
      { k: "Follow-up", v: "Auto refill alerts" },
    ],
    href: `${SITE}/solutions/trt-compounding-pharmacy`,
  },
  {
    id: "wellness",
    label: "Longevity & Weight Clinics",
    headline: "Transparent sourcing for peptides, metabolic care, and wellness.",
    summary: "Access thousands of custom preparations from independently licensed pharmacies with upfront visibility into which pharmacy fills every order and what it costs.",
    highlights: [
      "Know which licensed pharmacy fills every order before checkout",
      "Patient-specific 503A workflow aligned with federal & state rules",
      "Cold-chain shipment tracking visible directly to your care team",
    ],
    metrics: [
      { k: "Catalog depth", v: "5,000+ SKUs" },
      { k: "Pricing", v: "Shown pre-checkout" },
      { k: "Compliance", v: "Licensed Rx review" },
    ],
    href: `${SITE}/solutions/peptide-compounding-pharmacy`,
  },
] as const;

const journeySteps = [
  {
    step: "01",
    owner: "Your clinic",
    title: "Select the patient & preparation",
    body: "Choose the patient’s state to see only formulations from pharmacies licensed to ship there, with each pharmacy’s price displayed upfront.",
    status: "STATE VERIFIED",
    preview: {
      eyebrow: "Catalog Filter · Patient in TX",
      title: "NAD+ Injection · 100 mg/mL",
      lines: [
        ["Patient state", "Texas (TX)"],
        ["Eligible partners", "Licensed TX pharmacies shown"],
        ["Pricing", "Transparent per-pharmacy rate"],
      ],
    },
  },
  {
    step: "02",
    owner: "Your clinic",
    title: "Submit in under a minute",
    body: "Combine patient, prescriber, dosage instructions, and delivery destination in one clean order flow—no faxes, PDFs, or re-keying.",
    status: "ORDER SUBMITTED",
    preview: {
      eyebrow: "Order #SL-4829 · 503A Cart",
      title: "Signed by Dr. Elena Vance, MD",
      lines: [
        ["Prescriber", "Verified NPI · Active license"],
        ["Destination", "Direct to patient address"],
        ["Submission", "Routed digitally — zero faxing"],
      ],
    },
  },
  {
    step: "03",
    owner: "Clinic or patient",
    title: "Complete clinic-pay or patient-pay",
    body: "Pay directly on the clinic account or send a frictionless payment link to the patient. 503A and 503B checkouts stay cleanly separated.",
    status: "PAYMENT CONFIRMED",
    preview: {
      eyebrow: "Checkout · Transparent Billing",
      title: "Patient-Pay Link Completed",
      lines: [
        ["Payment mode", "Patient-pay (or Clinic-pay)"],
        ["Cart isolation", "503A patient ledger only"],
        ["Receipt", "Logged to order record"],
      ],
    },
  },
  {
    step: "04",
    owner: "Partner pharmacy",
    title: "Independent review & compounding",
    body: "The selected, independently licensed pharmacy reviews the prescription, compounds the preparation, and dispatches with full traceability.",
    status: "COMPOUNDING & QA",
    preview: {
      eyebrow: "Dispensing Partner · Pharmacy R",
      title: "Pharmacist Review Passed",
      lines: [
        ["License check", "Active 503A · Licensed in TX"],
        ["Dispensing", "Compounded & labeled to Rx"],
        ["Packaging", "Insulated cold-chain pack"],
      ],
    },
  },
  {
    step: "05",
    owner: "ScriptLinkRx",
    title: "Live tracking & automated refills",
    body: "Shipment milestones push straight to your dashboard automatically, followed by delivery confirmation and scheduled refill reminders.",
    status: "DELIVERED + REFILL SET",
    preview: {
      eyebrow: "Fulfillment Telemetry",
      title: "Delivered · Refill Scheduled",
      lines: [
        ["Carrier tracking", "Live updates in dashboard"],
        ["Confirmation", "Delivery alert recorded"],
        ["Continuity", "28-day refill reminder armed"],
      ],
    },
  },
];

const specialties = [
  { icon: Activity, title: "Hormone Therapy", body: "Injectable, topical, and oral HRT and TRT preparations ordered by hormone practices.", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { icon: Scale, title: "Weight Management", body: "Patient-specific prescriptions for medically supervised weight management programs.", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { icon: Heart, title: "Sexual Health", body: "Personalized compounded preparations ordered by men’s and women’s sexual health clinics.", href: `${SITE}/blog#sexual-wellness` },
  { icon: Sparkles, title: "Hair & Skin", body: "Custom topical and oral formulations for dermatology and aesthetic practices.", href: `${SITE}/blog#skin-aesthetics` },
  { icon: HeartPulse, title: "General Health & Wellness", body: "Topical, oral, and injectable preparations supporting longevity and everyday wellness.", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

const guides = [
  { tag: "Fundamentals", title: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` },
  { tag: "Compliance", title: "503A vs 503B compounding pharmacies explained", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` },
  { tag: "Clinical", title: "What is GLP-1? Post-shortage rules for clinics", href: `${SITE}/blog/what-is-glp-1` },
  { tag: "Therapies", title: "What are peptides in clinical practice?", href: `${SITE}/blog/what-are-peptides` },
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
  { q: "How does a clinic get started?", a: "Request a demo for a live walkthrough, or register online and complete onboarding with your practice and prescriber details. Ordering opens as soon as your account is activated." },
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

// Precision architectural corner crosshairs (+) signature to Vercel's Geist grid.
function Crosshairs({ bottom = false }: { bottom?: boolean }) {
  return (
    <>
      <span className="vc-cross vc-cross-tl" aria-hidden="true" />
      <span className="vc-cross vc-cross-tr" aria-hidden="true" />
      {bottom && <span className="vc-cross vc-cross-bl" aria-hidden="true" />}
      {bottom && <span className="vc-cross vc-cross-br" aria-hidden="true" />}
    </>
  );
}

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function VercelLanding({ version, onVersionChange }: Props) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);

  // Interactive Hero Routing Console state
  const [heroStateId, setHeroStateId] = useState("TX");
  const [heroLane, setHeroLane] = useState<"503A" | "503B">("503A");
  const [selectedPartnerIdx, setSelectedPartnerIdx] = useState(0);

  // Interactive Comparison & Capability Module states
  const [compareMode, setCompareMode] = useState<"new" | "old">("new");
  const [checkoutMode, setCheckoutMode] = useState<"patient" | "clinic">("patient");
  const [activePractice, setActivePractice] = useState<typeof practiceModels[number]["id"]>("medspa");
  const [activeStep, setActiveStep] = useState(0);

  const activeState = useMemo(
    () => licensedStates.find(s => s.id === heroStateId) ?? licensedStates[0],
    [heroStateId]
  );

  const activePracticeObj = useMemo(
    () => practiceModels.find(m => m.id === activePractice) ?? practiceModels[0],
    [activePractice]
  );

  function selectHeroState(id: string) {
    setHeroStateId(id);
    setSelectedPartnerIdx(0);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const mq = window.matchMedia("(min-width: 960px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", closeWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", closeWide);
    };
  }, [menuOpen]);

  const activePartnerName = activeState.partners[selectedPartnerIdx] ?? activeState.partners[0] ?? "Licensed partner";
  const heroFormulas = catalogSamples[heroLane];

  return (
    <div className="vc-root" data-vc-theme={theme}>
      {/* Sticky Minimalist Vercel Header */}
      <header className="vc-header" data-open={menuOpen}>
        <div className="vc-header-inner">
          <a className="vc-skip" href="#vc-hero-title">Skip to content</a>
          <div className="vc-header-left">
            <a className="vc-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home">
              <img alt="" width="24" height="19" src={landingAsset("new_logo.svg")} />
              <span>ScriptLinkRx</span>
            </a>
            <nav className="vc-nav" aria-label="Main navigation">
              {navigation.map(item => (
                <a key={item.href} href={item.href}>{item.label}</a>
              ))}
            </nav>
          </div>
          <div className="vc-header-right">
            <VersionMenu value={version} onChange={onVersionChange} />
            <button
              type="button"
              className="vc-theme-icon"
              onClick={() => setTheme(t => (t === "dark" ? "light" : "dark"))}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              {theme === "dark" ? <Sun size={15} strokeWidth={1.7} /> : <Moon size={15} strokeWidth={1.7} />}
            </button>
            <a className="vc-btn vc-btn-ghost vc-wide" href="?view=login">Log in</a>
            <a className="vc-btn vc-btn-ghost vc-wide" href="?view=request-demo">Contact</a>
            <a className="vc-btn vc-btn-primary vc-register" href="?view=register">Get started</a>
            <button
              type="button"
              className="vc-burger"
              aria-expanded={menuOpen}
              aria-controls="vc-mobile-nav"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <X size={18} strokeWidth={1.7} /> : <Menu size={18} strokeWidth={1.7} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="vc-mobile-nav"
            className="vc-mobile-nav"
            aria-label="Mobile navigation"
            onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}
          >
            {navigation.map(item => (
              <a key={item.href} href={item.href}>
                <span>{item.label}</span>
                <ChevronRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </a>
            ))}
            <div className="vc-mobile-nav-actions">
              <a className="vc-btn vc-btn-secondary" href="?view=login">Log in</a>
              <a className="vc-btn vc-btn-primary" href="?view=register">Get started</a>
            </div>
          </nav>
        )}
      </header>

      {/* Main Architectural Grid Container */}
      <div className="vc-shell">
        {/* 1. HERO — Prismatic Grid + Interactive State-Routing Console */}
        <section id="hero" className="vc-band vc-hero" aria-labelledby="vc-hero-title">
          <Crosshairs bottom />
          <div className="vc-hero-grid-bg" aria-hidden="true" />
          <div className="vc-hero-prism" aria-hidden="true" />

          <div className="vc-hero-copy">
            <a className="vc-announce" href="#solutions">
              <span className="vc-dot" aria-hidden="true" />
              <span>503A + 503B Network</span>
              <span className="vc-announce-sep" aria-hidden="true">/</span>
              <b>{PARTNER_COUNT} partner pharmacies, all 50 states and DC</b>
              <ArrowRight size={13} aria-hidden="true" />
            </a>

            <h1 id="vc-hero-title">
              One platform to source, route, and track compounded care.
            </h1>

            <p className="vc-hero-lede">
              ScriptLinkRx connects clinics, med spas, and telehealth teams to licensed 503A
              compounding pharmacies and 503B outsourcing facilities—with state-filtered catalogs,
              upfront pricing, flexible checkout, and live fulfillment tracking.
            </p>

            <div className="vc-hero-actions">
              <a className="vc-btn vc-btn-primary vc-btn-lg" href="?view=register">
                <span className="vc-tri" aria-hidden="true" />
                Start ordering
              </a>
              <a className="vc-btn vc-btn-secondary vc-btn-lg" href="?view=request-demo">
                Request a demo
              </a>
            </div>
          </div>

          {/* Interactive Vercel-style Routing Console anchored inside the hero grid */}
          <div className="vc-console-wrap">
            <div className="vc-console">
              <div className="vc-console-bar">
                <div className="vc-console-dots" aria-hidden="true">
                  <i /><i /><i />
                </div>
                <span className="vc-mono vc-console-path">
                  <Lock size={11} aria-hidden="true" />
                  portal.scriptlinkrx.com / routing / {activeState.id.toLowerCase()}
                </span>
                <div className="vc-lane-switch" role="group" aria-label="Ordering lane">
                  <button
                    type="button"
                    aria-pressed={heroLane === "503A"}
                    onClick={() => setHeroLane("503A")}
                  >
                    503A Patient Rx
                  </button>
                  <button
                    type="button"
                    aria-pressed={heroLane === "503B"}
                    onClick={() => setHeroLane("503B")}
                  >
                    503B Office Use
                  </button>
                </div>
              </div>

              <div className="vc-console-grid">
                {/* Column 1: Patient State selector */}
                <div className="vc-console-col">
                  <div className="vc-console-head">
                    <span className="vc-mono">01 / PATIENT STATE</span>
                    <span className="vc-badge-ok">
                      <ShieldCheck size={11} aria-hidden="true" />
                      Auto-gated
                    </span>
                  </div>
                  <label className="vc-state-select">
                    <span className="vc-sr-only">Choose patient state</span>
                    <select
                      value={heroStateId}
                      onChange={event => selectHeroState(event.target.value)}
                    >
                      {licensedStates.map(item => (
                        <option key={item.id} value={item.id}>
                          {item.name} ({item.partners.length} licensed)
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={14} aria-hidden="true" />
                  </label>
                  <div className="vc-state-pills" role="group" aria-label="Quick state selection">
                    {featuredStateIds.map(code => {
                      const st = licensedStates.find(s => s.id === code);
                      if (!st) return null;
                      return (
                        <button
                          key={code}
                          type="button"
                          aria-pressed={heroStateId === code}
                          onClick={() => selectHeroState(code)}
                        >
                          {code}
                        </button>
                      );
                    })}
                  </div>
                  <p className="vc-console-footnote">
                    Showing <b>{activeState.partners.length}</b> partner{" "}
                    {activeState.partners.length === 1 ? "pharmacy" : "pharmacies"} licensed in{" "}
                    <b>{activeState.name}</b> from the bundled directory snapshot.
                  </p>
                </div>

                {/* Column 2: Licensed Partner Pharmacies in Selected State */}
                <div className="vc-console-col">
                  <div className="vc-console-head">
                    <span className="vc-mono">02 / ELIGIBLE PHARMACIES</span>
                    <span className="vc-mono vc-muted">{activeState.id} · {activeState.partners.length}</span>
                  </div>
                  <ul className="vc-partner-list" aria-label={`Pharmacies licensed in ${activeState.name}`}>
                    {activeState.partners.slice(0, 6).map((name, idx) => (
                      <li key={name}>
                        <button
                          type="button"
                          aria-pressed={idx === selectedPartnerIdx}
                          onClick={() => setSelectedPartnerIdx(idx)}
                        >
                          <span className="vc-partner-name">
                            <span className="vc-status-dot" aria-hidden="true" />
                            {name}
                          </span>
                          <span className="vc-mono vc-partner-tag">Licensed {activeState.id}</span>
                        </button>
                      </li>
                    ))}
                    {activeState.partners.length > 6 && (
                      <li className="vc-partner-more vc-mono">
                        +{activeState.partners.length - 6} more licensed in {activeState.name}
                      </li>
                    )}
                    {!activeState.partners.length && (
                      <li className="vc-partner-more">
                        Ask our team about current coverage in {activeState.name}.
                      </li>
                    )}
                  </ul>
                </div>

                {/* Column 3: Filtered Catalog & Route Telemetry */}
                <div className="vc-console-col">
                  <div className="vc-console-head">
                    <span className="vc-mono">03 / {heroLane} PREPARATIONS</span>
                    <span className="vc-mono vc-muted">Illustrative</span>
                  </div>
                  <div className="vc-route-banner">
                    <span>Active route</span>
                    <strong>{activePartnerName} → {activeState.id}</strong>
                  </div>
                  <ul className="vc-sku-list">
                    {heroFormulas.map(item => (
                      <li key={item.name}>
                        <div>
                          <strong>{item.name}</strong>
                          <span>{item.strength} · {item.form}</span>
                        </div>
                        <span className="vc-sku-chip">{item.turnaround}</span>
                      </li>
                    ))}
                  </ul>
                  <a className="vc-console-link" href="?view=sales-catalog">
                    <span>Open interactive catalog</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <p className="vc-caption">
              Interactive preview using the bundled pharmacy licensing snapshot. Sample formulations are illustrative; confirm live availability in the catalog.
            </p>
          </div>
        </section>

        {/* 2. SOCIAL PROOF — Monochrome Partner Marquee + 4-Cell Scale Strip */}
        <div className="vc-band vc-partners-band">
          <LandingPartners />
        </div>

        <section className="vc-band vc-metrics-band" aria-label="Network scale">
          <Crosshairs />
          <dl className="vc-metrics-grid">
            {scaleMetrics.map(stat => (
              <div key={stat.label} className="vc-metric-cell">
                <dd>{stat.value}</dd>
                <dt>{stat.label}</dt>
                <p>{stat.detail}</p>
              </div>
            ))}
          </dl>
        </section>

        {/* 3. STATEMENT + BEFORE / AFTER COMPARISON */}
        <section className="vc-band vc-statement-band" aria-labelledby="vc-statement-title">
          <div className="vc-statement-inner">
            <h2 id="vc-statement-title" className="vc-statement">
              <span className="vc-statement-line">Search by state <span className="vc-inline-chip"><MapPin size={16} aria-hidden="true" /></span></span>{" "}
              <span className="vc-statement-line">Route to licensed partners <span className="vc-inline-chip"><ShieldCheck size={16} aria-hidden="true" /></span></span>{" "}
              <span className="vc-statement-line">Track every shipment to the door <span className="vc-inline-chip vc-inline-chip-accent"><Truck size={16} aria-hidden="true" /></span></span>
            </h2>
            <p className="vc-statement-sub">
              Replace disconnected portals, faxed order sheets, and manual state-license checks with a single clinical ordering layer.
            </p>
          </div>

          <div className="vc-compare-grid">
            <div className="vc-compare-control">
              <span className="vc-eyebrow">Workflow consolidation</span>
              <h3>Stop juggling {PARTNER_COUNT} pharmacy portals.</h3>
              <p>
                Clinics lose hours every week logging into separate pharmacies, verifying state licenses by hand, and chasing tracking numbers in email threads.
              </p>
              <div className="vc-segmented" role="group" aria-label="Compare workflows">
                <button
                  type="button"
                  aria-pressed={compareMode === "old"}
                  onClick={() => setCompareMode("old")}
                >
                  The old way ({PARTNER_COUNT} logins)
                </button>
                <button
                  type="button"
                  aria-pressed={compareMode === "new"}
                  onClick={() => setCompareMode("new")}
                >
                  With ScriptLinkRx (1 login)
                </button>
              </div>
              <dl className="vc-compare-summary">
                <div>
                  <dt>Logins</dt>
                  <dd className={compareMode === "new" ? "vc-good" : "vc-warn"}>
                    {compareMode === "new" ? "1" : `${PARTNER_COUNT}`}
                  </dd>
                </div>
                <div>
                  <dt>Workflows</dt>
                  <dd className={compareMode === "new" ? "vc-good" : "vc-warn"}>
                    {compareMode === "new" ? "1 unified" : `${PARTNER_COUNT} separate`}
                  </dd>
                </div>
                <div>
                  <dt>State gating</dt>
                  <dd className={compareMode === "new" ? "vc-good" : "vc-warn"}>
                    {compareMode === "new" ? "Automatic" : "Manual"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="vc-compare-list" data-mode={compareMode}>
              <div className="vc-compare-list-head">
                <span className="vc-mono">
                  {compareMode === "new" ? "SCRIPTLINKRX WORKSPACE" : "FRAGMENTED PORTAL STACK"}
                </span>
                <span className={compareMode === "new" ? "vc-badge-ok" : "vc-badge-warn"}>
                  {compareMode === "new" ? "Unified · 1 account" : "High admin overhead"}
                </span>
              </div>
              <ul>
                {(compareMode === "new" ? newWayItems : oldWayItems).map(item => (
                  <li key={item.label}>
                    <span className="vc-compare-icon">
                      <item.icon size={15} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <strong>{item.label}</strong>
                      <p>{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. CORE 2x2 VERCEL CAPABILITIES GRID */}
        <section id="platform" className="vc-band vc-bento-band" aria-labelledby="vc-platform-title">
          <Crosshairs />
          <div className="vc-band-head">
            <div>
              <span className="vc-eyebrow">Platform capabilities</span>
              <h2 id="vc-platform-title">Engineered for clinical speed and compliance.</h2>
            </div>
            <p>
              Every part of the compounding workflow—catalog discovery, checkout flexibility,
              fulfillment observability, and automated refills—built into one grid.
            </p>
          </div>

          <div className="vc-bento-grid">
            {/* Tile 1: State-Filtered Catalog */}
            <article className="vc-bento-card">
              <div className="vc-bento-copy">
                <p className="vc-bento-kicker"><Search size={14} aria-hidden="true" /> State-Filtered Catalog</p>
                <h3><strong>Only compliant options.</strong> Pick the patient and see licensed pharmacies with upfront pricing.</h3>
              </div>
              <div className="vc-mock vc-mock-catalog">
                <div className="vc-mock-top">
                  <span className="vc-mono"><MapPin size={11} aria-hidden="true" /> Patient: TX</span>
                  <span className="vc-badge-ok">Unlicensed hidden</span>
                </div>
                <div className="vc-mock-rows">
                  {[
                    { sku: "NAD+ Injection 100mg/mL", pharm: "Pharmacy R", tag: "503A · TX" },
                    { sku: "Sermorelin 9mg Vial", pharm: "Pharmacy A", tag: "503A · TX" },
                    { sku: "Glutathione 200mg/mL", pharm: "Pharmacy S", tag: "503A · TX" },
                  ].map(row => (
                    <div key={row.sku} className="vc-mock-row">
                      <div>
                        <strong>{row.sku}</strong>
                        <span>{row.pharm} · Price shown before checkout</span>
                      </div>
                      <em className="vc-mono">{row.tag}</em>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Tile 2: Flexible Checkout (Interactive) */}
            <article className="vc-bento-card">
              <div className="vc-bento-copy">
                <p className="vc-bento-kicker"><CreditCard size={14} aria-hidden="true" /> Dual-Pay Checkout</p>
                <h3><strong>Pay your way.</strong> Switch between clinic-pay and patient-pay with separate 503A &amp; 503B carts.</h3>
              </div>
              <div className="vc-mock vc-mock-checkout">
                <div className="vc-mock-top">
                  <span className="vc-mono">CHECKOUT MODE</span>
                  <div className="vc-mini-toggle" role="group" aria-label="Checkout payment mode">
                    <button
                      type="button"
                      aria-pressed={checkoutMode === "patient"}
                      onClick={() => setCheckoutMode("patient")}
                    >
                      Patient-pay
                    </button>
                    <button
                      type="button"
                      aria-pressed={checkoutMode === "clinic"}
                      onClick={() => setCheckoutMode("clinic")}
                    >
                      Clinic-pay
                    </button>
                  </div>
                </div>
                <div className="vc-checkout-card">
                  <div className="vc-checkout-status">
                    <span className="vc-badge-ok">
                      {checkoutMode === "patient" ? "Direct payment link" : "Billed to practice"}
                    </span>
                    <span className="vc-mono">503A Cart</span>
                  </div>
                  <p className="vc-checkout-desc">
                    {checkoutMode === "patient"
                      ? "Patient receives a branded checkout link showing the exact total before the pharmacy dispenses."
                      : "Clinic settles the pharmacy rate directly on file—ideal for bundled care memberships and office-use orders."}
                  </p>
                  <div className="vc-cart-pills">
                    <span><b>503A cart</b> Patient Rx</span>
                    <span><b>503B cart</b> Office use</span>
                  </div>
                </div>
              </div>
            </article>

            {/* Tile 3: Fulfillment Telemetry (Vercel Observability style) */}
            <article className="vc-bento-card">
              <div className="vc-bento-copy">
                <p className="vc-bento-kicker"><Truck size={14} aria-hidden="true" /> Live Fulfillment Telemetry</p>
                <h3><strong>Track every mile.</strong> Real-time pharmacy status and carrier tracking pushed to your dashboard.</h3>
              </div>
              <div className="vc-mock vc-mock-telemetry">
                <div className="vc-mock-top">
                  <span className="vc-mono">ORDER #SL-4821 · COLD CHAIN</span>
                  <span className="vc-badge-blue">In transit</span>
                </div>
                <ol className="vc-pipeline">
                  {[
                    { step: "Submitted", time: "09:12", done: true },
                    { step: "Rx Review", time: "09:44", done: true },
                    { step: "Compounded", time: "14:05", done: true },
                    { step: "In Transit", time: "Live", now: true },
                    { step: "Delivered", time: "Est. Tue", done: false },
                  ].map(node => (
                    <li key={node.step} data-done={node.done || undefined} data-now={node.now || undefined}>
                      <span className="vc-pipe-dot" aria-hidden="true" />
                      <strong>{node.step}</strong>
                      <span className="vc-mono">{node.time}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </article>

            {/* Tile 4: Refills & DEA Controlled Handoff */}
            <article className="vc-bento-card">
              <div className="vc-bento-copy">
                <p className="vc-bento-kicker"><RefreshCw size={14} aria-hidden="true" /> Continuity &amp; DEA Ready</p>
                <h3><strong>Follow-up handled.</strong> Automated refill alerts plus clear pharmacy handoff for controlled substances.</h3>
              </div>
              <div className="vc-mock vc-mock-events">
                <div className="vc-event-item">
                  <span className="vc-event-icon vc-event-green"><Check size={13} aria-hidden="true" /></span>
                  <div>
                    <strong>Delivery confirmed</strong>
                    <span>Order #SL-4819 delivered to patient · Austin, TX</span>
                  </div>
                  <span className="vc-mono">Auto</span>
                </div>
                <div className="vc-event-item">
                  <span className="vc-event-icon vc-event-blue"><Bell size={13} aria-hidden="true" /></span>
                  <div>
                    <strong>Refill reminder scheduled</strong>
                    <span>Patient notified ahead of cycle completion</span>
                  </div>
                  <span className="vc-mono">Day 24</span>
                </div>
                <div className="vc-event-item">
                  <span className="vc-event-icon"><FileSignature size={13} aria-hidden="true" /></span>
                  <div>
                    <strong>Controlled substance e-Rx target</strong>
                    <span>Dispensing pharmacy named for DEA prescriber software</span>
                  </div>
                  <span className="vc-mono">DEA</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* 5. COMPETITOR-INSPIRED CLARITY: 503A vs 503B SIDE-BY-SIDE MATRIX */}
        <section id="solutions" className="vc-band vc-lanes-band" aria-labelledby="vc-lanes-title">
          <Crosshairs />
          <div className="vc-band-head">
            <div>
              <span className="vc-eyebrow">503A &amp; 503B architecture</span>
              <h2 id="vc-lanes-title">Two regulatory lanes. One unified account.</h2>
            </div>
            <p>
              Patient-specific 503A prescriptions and 503B office-use batches follow different federal
              and state rules. ScriptLinkRx supports both while keeping carts, billing, and records strictly separated.
            </p>
          </div>

          <div className="vc-lanes-grid">
            {laneComparison.map(lane => (
              <article key={lane.code} className="vc-lane-card">
                <div className="vc-lane-top">
                  <span className="vc-lane-code vc-mono">{lane.code}</span>
                  <span className="vc-lane-badge">{lane.badge}</span>
                </div>
                <h3>{lane.title}</h3>
                <p className="vc-lane-summary">{lane.summary}</p>
                <dl className="vc-spec-table">
                  {lane.specs.map(([key, val]) => (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>
                <a className="vc-text-link" href={lane.href}>
                  <span>{lane.cta}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          <div className="vc-regulatory-strip">
            <ShieldCheck size={16} aria-hidden="true" />
            <p>
              <strong>Regulatory note:</strong> Compounded medications are not FDA-approved. Prescribing
              decisions rest with the licensed provider, and every prescription is reviewed independently by
              the dispensing pharmacy.
            </p>
          </div>
        </section>

        {/* 6. COMPETITOR-INSPIRED CLARITY: PRACTICE STACK + WHO IT'S BUILT FOR */}
        <section id="quality" className="vc-band vc-stack-band" aria-labelledby="vc-stack-title">
          <div className="vc-band-head">
            <div>
              <span className="vc-eyebrow">Clear division of roles</span>
              <h2 id="vc-stack-title">Software infrastructure—not a pharmacy.</h2>
            </div>
            <p>
              Every party has a clear, compliant boundary. Your clinicians direct care, ScriptLinkRx
              powers catalog routing and tracking, and independently licensed pharmacies dispense.
            </p>
          </div>

          <div className="vc-stack-grid">
            {responsibilityStack.map(tier => (
              <article key={tier.layer} className="vc-stack-card" data-highlight={tier.highlight || undefined}>
                <div className="vc-stack-head">
                  <span className="vc-mono vc-stack-layer">{tier.layer}</span>
                  <span className="vc-stack-icon"><tier.icon size={16} strokeWidth={1.7} aria-hidden="true" /></span>
                </div>
                <h3>{tier.owner}</h3>
                <p className="vc-stack-role">{tier.role}</p>
                <ul>
                  {tier.points.map(pt => (
                    <li key={pt}>
                      <Check size={13} strokeWidth={2.2} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Interactive Practice-Type Explorer */}
          <div className="vc-practice-panel">
            <div className="vc-practice-tabs" role="tablist" aria-label="Practice types">
              {practiceModels.map(model => (
                <button
                  key={model.id}
                  type="button"
                  role="tab"
                  aria-selected={activePractice === model.id}
                  onClick={() => setActivePractice(model.id)}
                >
                  {model.label}
                </button>
              ))}
            </div>
            <div className="vc-practice-body" role="tabpanel">
              <div className="vc-practice-copy">
                <h3>{activePracticeObj.headline}</h3>
                <p>{activePracticeObj.summary}</p>
                <ul>
                  {activePracticeObj.highlights.map(item => (
                    <li key={item}>
                      <Check size={13} strokeWidth={2.2} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="vc-practice-actions">
                  <a className="vc-btn vc-btn-primary" href="?view=request-demo">Book a practice walkthrough</a>
                  <a className="vc-text-link" href={activePracticeObj.href}>
                    <span>Explore {activePracticeObj.label.toLowerCase()}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <dl className="vc-practice-metrics">
                {activePracticeObj.metrics.map(m => (
                  <div key={m.k}>
                    <dt className="vc-mono">{m.k}</dt>
                    <dd>{m.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* 7. HOW IT WORKS — 5-Step Interactive Order Lifecycle */}
        <section id="how-it-works" className="vc-band vc-journey-band" aria-labelledby="vc-journey-title">
          <Crosshairs />
          <div className="vc-band-head">
            <div>
              <span className="vc-eyebrow">How it works</span>
              <h2 id="vc-journey-title">From clinical need to doorstep in five steps.</h2>
            </div>
            <p>
              Select any stage to inspect who acts, what gets verified, and how data stays synchronized from submission to refill.
            </p>
          </div>

          <div className="vc-journey-grid">
            <ol className="vc-step-list">
              {journeySteps.map((item, idx) => (
                <li key={item.step}>
                  <button
                    type="button"
                    aria-pressed={activeStep === idx}
                    onClick={() => setActiveStep(idx)}
                  >
                    <span className="vc-step-num vc-mono">{item.step}</span>
                    <div className="vc-step-text">
                      <span className="vc-step-owner">{item.owner}</span>
                      <strong>{item.title}</strong>
                      <p>{item.body}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ol>

            <div className="vc-step-stage">
              <div className="vc-stage-card" key={journeySteps[activeStep].step}>
                <div className="vc-stage-top">
                  <span className="vc-mono">STEP {journeySteps[activeStep].step} / 05</span>
                  <span className="vc-badge-ok">{journeySteps[activeStep].status}</span>
                </div>
                <p className="vc-stage-eyebrow vc-mono">{journeySteps[activeStep].preview.eyebrow}</p>
                <h3>{journeySteps[activeStep].preview.title}</h3>
                <dl className="vc-stage-lines">
                  {journeySteps[activeStep].preview.lines.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="vc-stage-progress" aria-hidden="true">
                  {journeySteps.map((s, i) => (
                    <span key={s.step} data-active={i <= activeStep || undefined} />
                  ))}
                </div>
                <div className="vc-stage-foot">
                  <span>Actor: <b>{journeySteps[activeStep].owner}</b></span>
                  <div className="vc-stage-nav">
                    <button
                      type="button"
                      onClick={() => setActiveStep(s => (s - 1 + journeySteps.length) % journeySteps.length)}
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStep(s => (s + 1) % journeySteps.length)}
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
              <p className="vc-caption">Illustrative order record for workflow demonstration.</p>
            </div>
          </div>
        </section>

        {/* 8. NATIONWIDE COVERAGE MAP + SPECIALTIES */}
        <div className="vc-band vc-coverage-band">
          <LandingCoverage />
          <p className="vc-coverage-caption">
            Interactive US licensing map from the bundled directory snapshot. Confirm current product and state availability inside the live catalog.
          </p>
        </div>

        <section id="specialty-services" className="vc-band vc-specialties-band" aria-labelledby="vc-specialties-title">
          <div className="vc-band-head">
            <div>
              <span className="vc-eyebrow">Clinical specialties</span>
              <h2 id="vc-specialties-title">Five core specialties, one catalog.</h2>
            </div>
            <p>
              Browse injectable, oral, and topical formulations tailored to the clinical programs your practice delivers.
            </p>
          </div>
          <ul className="vc-specialties-grid">
            {specialties.map(item => (
              <li key={item.title}>
                <a className="vc-specialty-card" href={item.href}>
                  <span className="vc-specialty-icon"><item.icon size={17} strokeWidth={1.6} aria-hidden="true" /></span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <span className="vc-specialty-cta">
                    Explore <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="vc-guides-bar">
            <div className="vc-guides-head">
              <span className="vc-mono"><BookOpen size={13} aria-hidden="true" /> GUIDES FOR CLINICS</span>
              <a className="vc-text-link" href={`${SITE}/blog`}>
                All guides <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
            <div className="vc-guides-grid">
              {guides.map(guide => (
                <a key={guide.title} className="vc-guide-card" href={guide.href}>
                  <span className="vc-mono vc-guide-tag">{guide.tag}</span>
                  <strong>{guide.title}</strong>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 10. FAQ ACCORDION */}
        <section id="faq" className="vc-band vc-faq-band" aria-labelledby="vc-faq-title">
          <div className="vc-faq-grid">
            <div className="vc-faq-intro">
              <span className="vc-eyebrow">FAQ</span>
              <h2 id="vc-faq-title">Questions clinics ask before onboarding.</h2>
              <p>
                Clear answers on 503A/503B ordering, state licensing, GLP-1 rules, controlled substances, and pharmacy responsibility.
              </p>
              <div className="vc-faq-actions">
                <a className="vc-btn vc-btn-primary" href="?view=request-demo">Request a demo</a>
                <a className="vc-btn vc-btn-secondary" href="?view=sales-catalog">View Catalog</a>
              </div>
            </div>
            <div className="vc-faq-list">
              {faqs.map(item => (
                <details key={item.q} name="vc-faq">
                  <summary>
                    <span>{item.q}</span>
                    <ChevronDown size={15} strokeWidth={1.7} aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11. VERCEL-STYLE SPLIT CLOSING CTA GRID */}
        <section id="cta" className="vc-band vc-cta-band" aria-labelledby="vc-cta-title">
          <Crosshairs bottom />
          <div className="vc-cta-grid-bg" aria-hidden="true" />
          <div className="vc-cta-glow" aria-hidden="true" />
          <div className="vc-cta-inner">
            <span className="vc-eyebrow">{PARTNER_COUNT} pharmacies · 1 login · 1 workflow</span>
            <h2 id="vc-cta-title">Ready to simplify compounding?</h2>
            <p>
              Connect your practice to licensed 503A pharmacies and 503B outsourcing facilities
              through one account. Browse the catalog before you onboard.
            </p>
            <div className="vc-cta-actions">
              <a className="vc-btn vc-btn-primary vc-btn-lg" href="?view=register">
                <span className="vc-tri" aria-hidden="true" />
                Get started
              </a>
              <a className="vc-btn vc-btn-secondary vc-btn-lg" href="?view=request-demo">
                Request a demo
              </a>
            </div>
            <div className="vc-cta-links">
              <a className="vc-text-link" href="?view=sales-catalog">
                View Catalog <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a className="vc-text-link" href="?view=login">
                Existing clinic? Log in <ArrowRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* 12. VERCEL-STYLE SITEMAP FOOTER WITH STATUS & THEME SWITCHER */}
      <footer id="footer" className="vc-footer">
        <div className="vc-footer-inner">
          <div className="vc-footer-top">
            <div className="vc-footer-brand">
              <a className="vc-brand" href="#hero" aria-label="ScriptLinkRx home">
                <img alt="" width="24" height="19" src={landingAsset("new_logo.svg")} />
                <span>ScriptLinkRx</span>
              </a>
              <p>
                Compounding pharmacy ordering platform connecting clinics, med spas, and telehealth
                practices to licensed 503A pharmacies and 503B outsourcing facilities.
              </p>
              <a
                href="https://www.legitscript.com"
                target="_blank"
                rel="noopener noreferrer"
                className="vc-legit-link"
              >
                <ShieldCheck size={14} aria-hidden="true" />
                <span>LegitScript Certified</span>
              </a>
            </div>

            {footerGroups.map(group => (
              <div key={group.label} className="vc-footer-col">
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

          <div className="vc-footer-bottom">
            <a className="vc-status-pill" href="mailto:hello@scriptlinkrx.com">
              <span className="vc-status-live" aria-hidden="true" />
              <span>hello@scriptlinkrx.com</span>
            </a>

            <div className="vc-theme-switch" role="group" aria-label="Color theme">
              <button
                type="button"
                aria-pressed={theme === "light"}
                onClick={() => setTheme("light")}
                aria-label="Light theme"
              >
                <Sun size={13} aria-hidden="true" />
                <span>Light</span>
              </button>
              <button
                type="button"
                aria-pressed={theme === "dark"}
                onClick={() => setTheme("dark")}
                aria-label="Dark theme"
              >
                <Moon size={13} aria-hidden="true" />
                <span>Dark</span>
              </button>
            </div>
          </div>

          <div className="vc-footer-legal">
            <p>
              ScriptLinkRx is an ordering platform and does not compound or dispense medications.
              Compounded medications are not FDA-approved.
            </p>
            <p>© 2026 <a href={SITE}>ScriptLinkRx</a>. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
