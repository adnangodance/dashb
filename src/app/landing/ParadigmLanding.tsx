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
  CreditCard,
  FileCheck2,
  FlaskConical,
  Heart,
  HeartPulse,
  Layers,
  Lock,
  MapPin,
  Menu,
  Pause,
  Pill,
  Play,
  Scale,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource-variable/newsreader";
import { landingAsset } from "./assets";
import { JourneyScenes } from "./JourneyScenes";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import partners from "./partners.json";
import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import nadInjectionVial from "../../assets/landing-reference/nad-injection-vial-v2.png";
import semaglutideVial from "../../assets/landing-reference/semaglutide-pyridoxine-vial.png";
import "./LandingParadigm.css";

// Version 7, inspired by paradigmai.com and grounded in live scriptlinkrx.com sections:
// editorial Newsreader serif headings paired with Geist grotesk UI, cool #f6f6f8 / #ffffff light
// planes alternating with deep #080b12 obsidian and cobalt-horizon dark bands, crisp 1px hairline
// architectural frames, sharp 0px buttons, boxed uppercase eyebrows, a 4-column hairline partner
// grid, interactive clinical order matrix, 503A/503B two-cart explainer, 5-step order journey,
// nationwide coverage + specialty explorer, compliance spread grid, live 10-question FAQ accordion,
// clinic guides, and a numbered 01–04 dark architectural footer.

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "Quality", href: "#quality" },
  { label: "FAQ", href: "#faq" },
  { label: "Sales", href: "?view=sales" },
];

type HeroOrderRow = {
  id: string;
  preparation: string;
  strength: string;
  pathway: "503A" | "503B";
  state: "FL" | "TX" | "CA" | "NY";
  pharmacy: string;
  checkout: "Patient-pay" | "Clinic-pay";
  price: string;
  status: "In Transit" | "QA Verified" | "Compounding" | "Delivered";
  eta: string;
  specialty: string;
};

// Fictional orders demonstrating state-licensed routing, upfront pricing, separate carts, and tracking.
const heroOrderRows: HeroOrderRow[] = [
  {
    id: "SLX-8492",
    preparation: "NAD+ Injection",
    strength: "200 mg/mL · 10 mL vial",
    pathway: "503A",
    state: "FL",
    pharmacy: "Licensed 503A · FL/48 states",
    checkout: "Patient-pay",
    price: "$168.00",
    status: "In Transit",
    eta: "FedEx Overnight · Arriving 10:30 AM",
    specialty: "Wellness",
  },
  {
    id: "SLX-8487",
    preparation: "Testosterone Cypionate",
    strength: "200 mg/mL · 10 mL (5-pack)",
    pathway: "503B",
    state: "TX",
    pharmacy: "FDA-Reg. 503B · Office Use",
    checkout: "Clinic-pay",
    price: "$245.00",
    status: "QA Verified",
    eta: "Batch #B26-411 · Released",
    specialty: "Hormone Therapy",
  },
  {
    id: "SLX-8481",
    preparation: "Tri-Mix Sterile Injectable",
    strength: "30 / 1 / 10 mcg · 5 mL vial",
    pathway: "503A",
    state: "CA",
    pharmacy: "Licensed 503A · CA/44 states",
    checkout: "Patient-pay",
    price: "$112.00",
    status: "Compounding",
    eta: "Cold-pack dispatch today",
    specialty: "Sexual Health",
  },
  {
    id: "SLX-8476",
    preparation: "Glutathione Sterile Vial",
    strength: "200 mg/mL · 30 mL multi-dose",
    pathway: "503B",
    state: "NY",
    pharmacy: "FDA-Reg. 503B · Office Use",
    checkout: "Clinic-pay",
    price: "$194.00",
    status: "Delivered",
    eta: "Signed at clinic · 09:14 AM",
    specialty: "Wellness",
  },
  {
    id: "SLX-8469",
    preparation: "Sermorelin Acetate",
    strength: "15 mg lyophilized vial",
    pathway: "503A",
    state: "TX",
    pharmacy: "Licensed 503A · TX/49 states",
    checkout: "Clinic-pay",
    price: "$136.00",
    status: "In Transit",
    eta: "UPS Next Day · Out for delivery",
    specialty: "Hormone Therapy",
  },
  {
    id: "SLX-8462",
    preparation: "Minoxidil / Finasteride Topical",
    strength: "7% / 0.1% · 60 mL dropper",
    pathway: "503A",
    state: "CA",
    pharmacy: "Licensed 503A · CA/46 states",
    checkout: "Patient-pay",
    price: "$58.00",
    status: "Delivered",
    eta: "Patient confirmed · Refill day 25",
    specialty: "Hair & Skin",
  },
  {
    id: "SLX-8455",
    preparation: "B-Complex + MIC Lipotropic",
    strength: "30 mL office-use vial",
    pathway: "503B",
    state: "FL",
    pharmacy: "FDA-Reg. 503B · Office Use",
    checkout: "Clinic-pay",
    price: "$89.00",
    status: "QA Verified",
    eta: "Lot COA attached · Ready to ship",
    specialty: "Weight Management",
  },
];

const heroStates = ["ALL", "FL", "TX", "CA", "NY"] as const;

const partnerHighlights = [
  { value: "17+", label: "Partner pharmacies", detail: "Licensed 503A & FDA-registered 503B" },
  { value: "503A", label: "Patient prescriptions", detail: "Tailored Rx shipped to door or clinic" },
  { value: "503B", label: "Office-use supply", detail: "Batch-compounded clinic stock" },
  { value: "1", label: "Connected platform", detail: "Ordering, checkout & live tracking" },
];

const comparisonRows = [
  { metric: "Pharmacy network", oldWay: "17 separate relationships", newWay: "17+ pharmacies in one catalog" },
  { metric: "Portal access", oldWay: "17 logins & credentials", newWay: "1 login for the whole practice" },
  { metric: "Clinical workflow", oldWay: "17 fax forms & order sheets", newWay: "1 unified ordering workflow" },
  { metric: "Systems & billing", oldWay: "Multiple disconnected vendors", newWay: "1 platform · clinic-pay or patient-pay" },
  { metric: "Operational cost", oldWay: "High staff overhead & chasing status", newWay: "Lower overhead · live dashboard tracking" },
];

const journeySteps = [
  {
    num: "01",
    title: "Spot the need",
    short: "Patient & treatment",
    caption: "Care tailored to their needs",
    description: "A patient needs a custom formula, strength, or delivery method you can't stock. With ScriptLinkRx, you say yes anyway.",
    icon: UserRound,
  },
  {
    num: "02",
    title: "Submit in clicks",
    short: "Order submitted",
    caption: "Sent to your pharmacy partner",
    description: "Build the order in the portal — prescriber, patient, product — and send it in under a minute. No paperwork, no faxes.",
    icon: ClipboardCheck,
  },
  {
    num: "03",
    title: "The pharmacy compounds it",
    short: "Pharmacy preparation",
    caption: "Compounded by the pharmacy",
    description: "Your order routes to a partner pharmacy licensed in the patient's state, which compounds and dispenses it.",
    icon: FlaskConical,
  },
  {
    num: "04",
    title: "Track every mile",
    short: "Shipment tracking",
    caption: "Follow every mile in your dashboard",
    description: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically.",
    icon: Truck,
  },
  {
    num: "05",
    title: "Follow-up handled",
    short: "Delivery & follow-up",
    caption: "Confirmations and refill reminders",
    description: "Delivery confirmations and refill reminders go out on their own, keeping patients on protocol without manual chasing.",
    icon: Bell,
  },
];

const darkArchitectureCards = [
  {
    icon: MapPin,
    title: "State-licensed catalog filtering",
    body: "Select the patient and the catalog automatically shows only preparations from pharmacies licensed to lawfully ship to that patient's state.",
  },
  {
    icon: CreditCard,
    title: "Upfront per-pharmacy pricing",
    body: "Every partner pharmacy's price is visible before you submit, with seamless clinic-pay or patient-pay checkout built into the same flow.",
  },
  {
    icon: Layers,
    title: "Strict 503A & 503B separation",
    body: "Patient-specific 503A prescriptions and 503B office-use stock live under one login, while carts, checkouts, and records stay strictly separated.",
  },
];

const networkStats = [
  { value: "17+", label: "Pharmacies", body: "Empower your clinic with vetted 503A and 503B compounding partners in one connected network." },
  { value: "5,000+", label: "Product SKUs", body: "Access thousands of compounding formulas and customizable dosage options to meet diverse patient needs." },
  { value: "1,250+", label: "Clinics", body: "Trusted by clinics, med spas, men’s health practices, and telehealth groups nationwide." },
  { value: "50", label: "Nationwide Access", body: "Order from pharmacies licensed across all 50 states and DC—wherever your patients are." },
];

type SpecialtyKey = "hormone" | "weight" | "sexual" | "hair-skin" | "wellness";

type FormulationSpec = {
  name: string;
  pathway: "503A" | "503B";
  dosageForm: string;
  note: string;
  image: string;
};

const specialties: {
  id: SpecialtyKey;
  icon: typeof Activity;
  title: string;
  eyebrow: string;
  description: string;
  dosageForms: string[];
  formulations: FormulationSpec[];
}[] = [
  {
    id: "hormone",
    icon: Activity,
    title: "Hormone Therapy",
    eyebrow: "HRT & TRT",
    description: "Injectable, topical and oral preparations ordered by hormone therapy practices.",
    dosageForms: ["Sterile Injectable", "Topical Cream", "Sublingual Troche", "Oral Capsule"],
    formulations: [
      { name: "Testosterone Cypionate 200 mg/mL", pathway: "503B", dosageForm: "Office-Use Multi-Dose Vial", note: "In-office administration stock via FDA-registered 503B", image: testosteroneCypionate },
      { name: "Nandrolone Decanoate", pathway: "503A", dosageForm: "Sterile Injectable", note: "Patient-specific prescription compounded to protocol", image: landingAsset("Product-image-3.png") },
      { name: "Bi-Est / Progesterone Cream", pathway: "503A", dosageForm: "Metered Topical Pump", note: "Custom strength ratios tailored to patient labs", image: landingAsset("Product-image-4.png") },
    ],
  },
  {
    id: "weight",
    icon: Scale,
    title: "Weight Management",
    eyebrow: "Metabolic Care",
    description: "Patient-specific prescriptions for medically supervised programs.",
    dosageForms: ["Patient-Specific Rx", "Lipotropic Injectable", "Oral Preparation"],
    formulations: [
      { name: "Semaglutide + Pyridoxine (B6)", pathway: "503A", dosageForm: "Patient-Specific Rx", note: "Lawful patient-specific orders with documented clinical need", image: semaglutideVial },
      { name: "B-Complex + MIC Lipotropic", pathway: "503B", dosageForm: "Office-Use Sterile Vial", note: "Clinic-administered metabolic support preparation", image: landingAsset("Product-image-6.png") },
      { name: "L-Carnitine 500 mg/mL", pathway: "503B", dosageForm: "Sterile Injectable", note: "Batch-compounded for in-office administration", image: landingAsset("Product-image-1.png") },
    ],
  },
  {
    id: "sexual",
    icon: Heart,
    title: "Sexual Health",
    eyebrow: "Men’s & Women’s Care",
    description: "Patient-specific preparations ordered by sexual health practices.",
    dosageForms: ["Sterile Injectable", "Sublingual Troche", "Topical Cream"],
    formulations: [
      { name: "Tri-Mix (Papaverine / Phentolamine / PGE1)", pathway: "503A", dosageForm: "Sterile Injectable", note: "Custom ratios shipped cold-chain to the patient", image: landingAsset("Product-image-2.png") },
      { name: "Oxytocin Sublingual Troche", pathway: "503A", dosageForm: "Rapid-Dissolve Troche", note: "Patient-specific compounded formulation", image: landingAsset("Product-image-5.png") },
      { name: "Scream Cream Topical", pathway: "503A", dosageForm: "Topical Pump", note: "Individually compounded per prescriber protocol", image: landingAsset("Product-image-4.png") },
    ],
  },
  {
    id: "hair-skin",
    icon: Sparkles,
    title: "Hair & Skin",
    eyebrow: "Dermatology & Aesthetics",
    description: "Topical and oral formulations ordered by dermatology and aesthetic practices.",
    dosageForms: ["Topical Dropper", "Foam / Gel", "Facial Cream", "Oral Capsule"],
    formulations: [
      { name: "Minoxidil / Finasteride Solution", pathway: "503A", dosageForm: "Topical Dropper", note: "Custom combination scalp solution per patient", image: landingAsset("Product-image-1.png") },
      { name: "Estriol / Tretinoin Facial Cream", pathway: "503A", dosageForm: "Airless Topical Pump", note: "Dermatology-grade tailored aesthetic compound", image: landingAsset("Product-image-5.png") },
      { name: "GHK-Cu Topical Serum", pathway: "503A", dosageForm: "Topical Preparation", note: "Prepared by licensed 503A partner pharmacies", image: landingAsset("Product-image-4.png") },
    ],
  },
  {
    id: "wellness",
    icon: HeartPulse,
    title: "General Health & Wellness",
    eyebrow: "Longevity & Recovery",
    description: "Topical, oral and injectable preparations ordered by wellness practices.",
    dosageForms: ["Sterile Injectable", "Lyophilized Vial", "Nasal Spray", "Oral Capsule"],
    formulations: [
      { name: "NAD+ 200 mg/mL", pathway: "503A", dosageForm: "Sterile Injectable", note: "Cold-chain delivery directly to patient or clinic", image: nadInjectionVial },
      { name: "Glutathione 200 mg/mL", pathway: "503B", dosageForm: "Multi-Dose Office Vial", note: "In-office IV/IM wellness stock from 503B facility", image: landingAsset("Product-image-6.png") },
      { name: "Sermorelin Acetate", pathway: "503A", dosageForm: "Lyophilized Vial", note: "Compounded to individualized patient prescription", image: landingAsset("Product-image-5.png") },
    ],
  },
];

const compliancePillars = [
  {
    icon: ShieldCheck,
    title: "Independently licensed pharmacies",
    body: "Every order is filled by a state-licensed 503A compounding pharmacy or FDA-registered 503B outsourcing facility responsible for its own compliance.",
  },
  {
    icon: FileCheck2,
    title: "USP <797> & <800> quality standards",
    body: "Partner pharmacies follow rigorous sterility, potency, ingredient sourcing, and third-party verification protocols before batch release.",
  },
  {
    icon: Lock,
    title: "DEA & EPCS ready workflow",
    body: "Prescribers with DEA registration order in the catalog and transmit controlled-substance scripts directly from their own e-prescribing software.",
  },
  {
    icon: Stethoscope,
    title: "Prescriber-led clinical decisions",
    body: "Built for licensed healthcare providers with transparent pharmacy pricing, state-filtered catalogs, and cleanly separated patient and office records.",
  },
];

const certifications = [
  { name: "LegitScript", image: "legitscript-logo.svg", width: 148, height: 54 },
  { name: "PCAB", image: "cert-pcab.png", width: 122, height: 70 },
  { name: "NABP", image: "cert-nabp.png", width: 172, height: 54 },
];

const testimonials = [
  {
    quote: "I can now offer precise dermatology prescriptions without sourcing headaches. My patients get exactly what they need, when they need it.",
    name: "Dr. Michael Chen",
    role: "Dermatologist, Advanced Skin Care",
  },
  {
    quote: "ScriptLinkRx cut our turnaround time by 50% and boosted client satisfaction with custom anti-aging formulas. Our clients love the results.",
    name: "Sarah Johnson",
    role: "Med Spa Owner, Rejuvenate",
  },
  {
    quote: "Since partnering with ScriptLinkRx, our weight management clinic has expanded offerings by 30%. Having one portal changed our operations.",
    name: "Dr. Lisa Rodriguez",
    role: "Director, New Life Weight Management",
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

const clinicGuides = [
  { label: "503A pharmacy ordering", href: "#sourcing" },
  { label: "503B office-use ordering", href: "#sourcing" },
  { label: "TRT & hormone sourcing", href: "#coverage-map" },
  { label: "Peptide sourcing", href: "#coverage-map" },
  { label: "GLP-1 ordering rules", href: "#faq" },
  { label: "For med spas & telehealth", href: "#platform" },
  { label: "Partner pharmacies by state", href: "#coverage-map" },
  { label: "503A vs 503B compounding", href: "#faq" },
];

const footerColumns = [
  {
    num: "01",
    heading: "Categories",
    links: [
      { label: "Hormone Therapy", href: "#coverage-map" },
      { label: "Weight Management", href: "#coverage-map" },
      { label: "Sexual Health", href: "#coverage-map" },
      { label: "Hair & Skin", href: "#coverage-map" },
      { label: "General Health & Wellness", href: "#coverage-map" },
    ],
  },
  {
    num: "02",
    heading: "Solutions",
    links: [
      { label: "503A pharmacy ordering", href: "#sourcing" },
      { label: "503B office-use ordering", href: "#sourcing" },
      { label: "TRT & peptide sourcing", href: "#coverage-map" },
      { label: "For med spas & clinics", href: "#platform" },
      { label: "For telehealth companies", href: "#how-it-works" },
    ],
  },
  {
    num: "03",
    heading: "Platform",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Partner pharmacies", href: "#our-partners" },
      { label: "Coverage by state", href: "#coverage-map" },
      { label: "View Catalog", href: "?view=sales-catalog" },
      { label: "Request a demo", href: "?view=request-demo" },
      { label: "Sales", href: "?view=sales" },
    ],
  },
  {
    num: "04",
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "https://scriptlinkrx.com/privacy-policy" },
      { label: "Terms and Services", href: "https://scriptlinkrx.com/terms-and-services" },
      { label: "Compliance & FAQ", href: "#faq" },
      { label: "Log in", href: "?view=login" },
      { label: "Get started", href: "?view=register" },
    ],
  },
];

function Arrow() {
  return <ArrowRight className="pd-arrow" size={14} strokeWidth={1.75} aria-hidden="true" />;
}

export function ParadigmLanding({
  version,
  onVersionChange,
}: {
  version: LandingVersion;
  onVersionChange: (version: LandingVersion) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hero interactive clinical routing table filters
  const [pathwayFilter, setPathwayFilter] = useState<"ALL" | "503A" | "503B">("ALL");
  const [stateFilter, setStateFilter] = useState<(typeof heroStates)[number]>("ALL");
  const [selectedOrderId, setSelectedOrderId] = useState<string>(heroOrderRows[0].id);

  // Partner logo grid expand state
  const [showAllPartners, setShowAllPartners] = useState(false);

  // Old way vs ScriptLinkRx way switcher
  const [compareMode, setCompareMode] = useState<"new" | "old">("new");

  // Order journey interactive step state + autoplay
  const journeyRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [journeyPaused, setJourneyPaused] = useState(false);
  const [journeyVisible, setJourneyVisible] = useState(false);

  // Specialty explorer tab
  const [activeSpecialty, setActiveSpecialty] = useState<SpecialtyKey>("hormone");

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const node = journeyRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setJourneyVisible(entry.isIntersecting),
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!journeyVisible || journeyPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveStep(prev => (prev + 1) % journeySteps.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [journeyVisible, journeyPaused]);

  const filteredOrders = useMemo(() => {
    return heroOrderRows.filter(row => {
      if (pathwayFilter !== "ALL" && row.pathway !== pathwayFilter) return false;
      if (stateFilter !== "ALL" && row.state !== stateFilter) return false;
      return true;
    });
  }, [pathwayFilter, stateFilter]);

  const selectedOrder =
    filteredOrders.find(row => row.id === selectedOrderId) ?? filteredOrders[0] ?? heroOrderRows[0];

  const visiblePartners = showAllPartners ? partners : partners.slice(0, 8);
  const currentSpecialty = specialties.find(item => item.id === activeSpecialty) ?? specialties[0];

  return (
    <div className="pd-root">
      {/* Sticky architectural header with 1px hairline bottom rule */}
      <header className="pd-header" data-scrolled={scrolled}>
        <div className="pd-header-inner">
          <a href="#hero" className="pd-brand" aria-label="ScriptLinkRx home">
            <img src={landingAsset("new_logo.svg")} alt="" width="28" height="28" />
            <span>ScriptLinkRx</span>
          </a>

          <nav className="pd-nav" aria-label="Primary">
            {navigation.map(item => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pd-header-actions">
            <VersionMenu value={version} onChange={onVersionChange} />
            <a href="?view=login" className="pd-header-login">
              Log in
            </a>
            <a href="?view=request-demo" className="pd-btn pd-btn-filled pd-btn-sm">
              <span>Request a demo</span>
              <Arrow />
            </a>
            <button
              type="button"
              className="pd-menu-toggle"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="pd-mobile-nav" aria-label="Mobile navigation">
            {navigation.map(item => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>{item.label}</span>
                <Arrow />
              </a>
            ))}
            <div className="pd-mobile-nav-actions">
              <a href="?view=login" className="pd-btn pd-btn-outline" onClick={() => setMenuOpen(false)}>
                Log in
              </a>
              <a href="?view=request-demo" className="pd-btn pd-btn-filled" onClick={() => setMenuOpen(false)}>
                <span>Request a demo</span>
                <Arrow />
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* HERO — Paradigm asymmetric editorial serif intro + full-width clinical routing matrix */}
      <section id="hero" className="pd-section pd-hero" data-tone="light">
        <div className="pd-container">
          <div className="pd-hero-intro">
            <div className="pd-hero-copy">
              <div className="pd-eyebrow-row">
                <span className="pd-eyebrow">COMPOUNDING PHARMACY NETWORK</span>
                <span className="pd-eyebrow-meta">503A &amp; 503B · ALL 50 STATES + DC</span>
              </div>
              <h1 className="pd-display">
                Your compounding pharmacy network.
                <span>503A &amp; 503B. One platform.</span>
              </h1>
              <p className="pd-lead">
                Order from licensed 503A compounding pharmacies and FDA-registered 503B outsourcing
                facilities in one unified portal—with state-filtered catalogs, upfront pharmacy
                pricing, clinic-pay or patient-pay checkout, and live shipment tracking.
              </p>
            </div>

            <div className="pd-hero-cta">
              <a href="?view=request-demo" className="pd-btn pd-btn-filled">
                <span>Request a demo</span>
                <Arrow />
              </a>
              <a href="?view=register" className="pd-btn pd-btn-outline">
                <span>Get started</span>
              </a>
              <p className="pd-hero-note">For clinics, med spas, men’s health &amp; telehealth practices</p>
            </div>
          </div>

          {/* Interactive Paradigm-inspired Structured Clinical Matrix */}
          <div className="pd-matrix-frame" role="region" aria-label="Interactive ScriptLinkRx order routing preview">
            <div className="pd-matrix-bar">
              <div className="pd-matrix-bar-left">
                <span className="pd-matrix-dot" aria-hidden="true" />
                <span className="pd-matrix-title">Unified Clinical Catalog &amp; Fulfillment Ledger</span>
                <span className="pd-matrix-badge">Live State-License Routing</span>
              </div>

              <div className="pd-matrix-controls">
                <div className="pd-seg" role="group" aria-label="Filter by pathway">
                  {(["ALL", "503A", "503B"] as const).map(tab => (
                    <button
                      key={tab}
                      type="button"
                      className="pd-seg-btn"
                      data-active={pathwayFilter === tab}
                      onClick={() => setPathwayFilter(tab)}
                    >
                      {tab === "ALL" ? "All pathways" : tab === "503A" ? "503A Patient Rx" : "503B Office Use"}
                    </button>
                  ))}
                </div>

                <div className="pd-seg pd-seg-states" role="group" aria-label="Filter by patient state">
                  {heroStates.map(st => (
                    <button
                      key={st}
                      type="button"
                      className="pd-seg-btn"
                      data-active={stateFilter === st}
                      onClick={() => setStateFilter(st)}
                    >
                      {st === "ALL" ? "50 States" : st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pd-matrix-scroll">
              <table className="pd-matrix-table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Preparation</th>
                    <th>Pathway</th>
                    <th>State</th>
                    <th>Licensed Pharmacy</th>
                    <th>Checkout</th>
                    <th>Upfront Price</th>
                    <th>Fulfillment Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="pd-matrix-empty">
                        No sample rows match that filter combination — choose “All pathways” or “50 States” to inspect the full routing ledger.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map(row => (
                      <tr
                        key={row.id}
                        data-selected={selectedOrder.id === row.id}
                        onClick={() => setSelectedOrderId(row.id)}
                      >
                        <td className="pd-mono">{row.id}</td>
                        <td>
                          <strong>{row.preparation}</strong>
                          <span className="pd-cell-sub">{row.strength}</span>
                        </td>
                        <td>
                          <span className="pd-pill" data-kind={row.pathway}>
                            {row.pathway}
                          </span>
                        </td>
                        <td className="pd-mono">{row.state}</td>
                        <td>{row.pharmacy}</td>
                        <td>{row.checkout}</td>
                        <td className="pd-mono pd-price">{row.price}</td>
                        <td>
                          <span className="pd-status" data-state={row.status.toLowerCase().replace(/\s+/g, "-")}>
                            <i aria-hidden="true" />
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="pd-matrix-footer">
              <div className="pd-matrix-inspector">
                <span className="pd-mono pd-inspector-tag">SELECTED · {selectedOrder.id}</span>
                <strong>{selectedOrder.preparation}</strong>
                <span>·</span>
                <span>{selectedOrder.specialty}</span>
                <span>·</span>
                <span>{selectedOrder.eta}</span>
              </div>
              <div className="pd-matrix-meta">
                <span>Separate 503A &amp; 503B carts enforced</span>
                <a href="?view=sales-catalog" className="pd-inline-link">
                  <span>View full catalog</span>
                  <Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNER NETWORK — Paradigm 4-column hairline logo grid + live 4-metric proof bar */}
      <section id="our-partners" className="pd-section pd-partners" data-tone="light">
        <svg className="pd-logo-filter-svg" aria-hidden="true" focusable="false">
          <defs>
            <filter id="pd-white-bg-remove" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -.34016 -1.14432 -.11552 0 1.55" />
              <feComposite in2="SourceAlpha" operator="in" />
            </filter>
          </defs>
        </svg>

        <div className="pd-container">
          <div className="pd-partners-head">
            <h2 className="pd-supporting-heading">
              Our partner compounding pharmacies — vetted 503A &amp; 503B network across all 50 states
            </h2>
            <a href="#coverage-map" className="pd-inline-link">
              <span>See all partner pharmacies and licensed states</span>
              <Arrow />
            </a>
          </div>

          <ul className="pd-logo-grid" aria-label="Partner compounding pharmacies">
            {visiblePartners.map(partner => (
              <li key={partner.image} className="pd-logo-cell">
                <img
                  src={landingAsset(partner.image)}
                  alt={partner.name}
                  loading="lazy"
                  decoding="async"
                  className={partner.square ? "pd-logo-img pd-logo-img-sq" : "pd-logo-img"}
                  data-monochrome={partner.monochrome}
                />
              </li>
            ))}
          </ul>

          <div className="pd-partners-controls">
            <p className="pd-disclaimer">Logos and trademarks are the property of their respective owners.</p>
            <button
              type="button"
              className="pd-text-toggle"
              onClick={() => setShowAllPartners(prev => !prev)}
            >
              {showAllPartners ? "Show fewer partners" : `Show all ${partners.length} partner logos`}
            </button>
          </div>

          <div className="pd-proof-strip">
            {partnerHighlights.map(item => (
              <div key={item.label} className="pd-proof-cell">
                <span className="pd-proof-value">{item.value}</span>
                <strong>{item.label}</strong>
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1 — PLATFORM (Paradigm "RESEARCH" split + Old Way vs ScriptLinkRx Way) */}
      <section id="platform" className="pd-section pd-platform" data-tone="light">
        <div className="pd-container">
          <div className="pd-split-feature">
            <div className="pd-split-copy">
              <p className="pd-eyebrow">PLATFORM</p>
              <h2 className="pd-h2">Scale your clinic’s compounding network without the overhead</h2>
              <p className="pd-body">
                Managing separate pharmacy portals, fax sheets, pricing spreadsheets, and shipping
                emails slows every clinical team down. ScriptLinkRx unifies 17+ licensed partner
                pharmacies into one structured ordering layer built for growth.
              </p>
              <div className="pd-split-actions">
                <a href="?view=request-demo" className="pd-btn pd-btn-filled">
                  <span>Book a platform walkthrough</span>
                  <Arrow />
                </a>
                <a href="?view=sales-catalog" className="pd-inline-link">
                  <span>Explore the catalog</span>
                  <Arrow />
                </a>
              </div>
            </div>

            <div className="pd-compare-panel">
              <div className="pd-compare-top">
                <div className="pd-seg" role="tablist" aria-label="Compare pharmacy workflows">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={compareMode === "new"}
                    className="pd-seg-btn"
                    data-active={compareMode === "new"}
                    onClick={() => setCompareMode("new")}
                  >
                    The ScriptLinkRx way
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={compareMode === "old"}
                    className="pd-seg-btn"
                    data-active={compareMode === "old"}
                    onClick={() => setCompareMode("old")}
                  >
                    The old way
                  </button>
                </div>
                <span className="pd-compare-verdict" data-mode={compareMode}>
                  {compareMode === "new" ? "Simple. Unified. Built for growth." : "Complex. Costly. Hard to scale."}
                </span>
              </div>

              <div className="pd-compare-rows">
                {comparisonRows.map(row => (
                  <div key={row.metric} className="pd-compare-row" data-mode={compareMode}>
                    <span className="pd-compare-metric">{row.metric}</span>
                    <span className="pd-compare-val">
                      {compareMode === "new" ? (
                        <>
                          <Check size={14} className="pd-icon-ok" aria-hidden="true" />
                          <strong>{row.newWay}</strong>
                        </>
                      ) : (
                        <>
                          <X size={14} className="pd-icon-bad" aria-hidden="true" />
                          <span>{row.oldWay}</span>
                        </>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* FULL-WIDTH FRAMED CARD + 2-UP BLUE-WASHED BENTO — 503A & 503B */}
          <div id="sourcing" className="pd-sourcing-stack">
            <div className="pd-framed-card">
              <div className="pd-framed-head">
                <div>
                  <p className="pd-eyebrow">503A &amp; 503B PRODUCTS</p>
                  <h2 className="pd-h2">For your patients and your practice.</h2>
                </div>
                <div className="pd-framed-copy">
                  <p className="pd-body">
                    Patient-specific prescriptions route to state-licensed 503A compounding
                    pharmacies; office-use stock comes from FDA-registered 503B outsourcing
                    facilities. Both operate from one ScriptLinkRx account with separate carts,
                    checkouts, and compliance records.
                  </p>
                  <a href="?view=register" className="pd-inline-link">
                    <span>Open your practice account</span>
                    <Arrow />
                  </a>
                </div>
              </div>

              {/* Architectural Two-Cart Visual Diagram */}
              <div className="pd-twocart-visual">
                <div className="pd-twocart-lane">
                  <div className="pd-lane-head">
                    <span className="pd-pill" data-kind="503A">503A CART</span>
                    <span className="pd-mono">PATIENT-SPECIFIC RX</span>
                  </div>
                  <div className="pd-lane-vials">
                    <div className="pd-vial-chip">
                      <img src={nadInjectionVial} alt="NAD+ injectable vial" loading="lazy" />
                      <div>
                        <strong>NAD+ 200 mg/mL</strong>
                        <span>Named patient · Direct to door</span>
                      </div>
                    </div>
                    <div className="pd-vial-chip">
                      <img src={semaglutideVial} alt="Compounded peptide vial" loading="lazy" />
                      <div>
                        <strong>Custom Peptide Rx</strong>
                        <span>State-licensed 503A · Clinic or Patient pay</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pd-twocart-divider" aria-hidden="true">
                  <span>1 LOGIN · SEPARATE CARTS</span>
                </div>

                <div className="pd-twocart-lane">
                  <div className="pd-lane-head">
                    <span className="pd-pill" data-kind="503B">503B CART</span>
                    <span className="pd-mono">OFFICE-USE STOCK</span>
                  </div>
                  <div className="pd-lane-vials">
                    <div className="pd-vial-chip">
                      <img src={testosteroneCypionate} alt="Testosterone Cypionate 503B vial" loading="lazy" />
                      <div>
                        <strong>Testosterone Cypionate</strong>
                        <span>FDA-registered 503B · In-office administration</span>
                      </div>
                    </div>
                    <div className="pd-vial-chip">
                      <img src={landingAsset("Product-image-6.png")} alt="Glutathione multi-dose vial" loading="lazy" />
                      <div>
                        <strong>Glutathione 200 mg/mL</strong>
                        <span>Batch QA tested · Shipped to clinic</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2-Up Atmospheric Blue-Washed Bento Cards (mirroring Paradigm's Enrich + Criteria cards) */}
            <div className="pd-bento-two">
              <article className="pd-bento-card pd-bento-blue-a">
                <div className="pd-bento-top">
                  <span className="pd-bento-code">503A · INDIVIDUAL PATIENTS</span>
                  <h3 className="pd-h3">Personalized prescriptions for individual patients</h3>
                  <p className="pd-body">
                    Compounded medications tailored to each patient’s prescription by state-licensed
                    503A pharmacies, with flexible clinic-pay or patient-pay checkout and direct
                    patient delivery.
                  </p>
                </div>
                <ul className="pd-bento-list">
                  <li><Check size={14} aria-hidden="true" /> Automatically filtered to pharmacies licensed in the patient’s state</li>
                  <li><Check size={14} aria-hidden="true" /> Built-in e-prescribing and refill management</li>
                  <li><Check size={14} aria-hidden="true" /> Automated patient delivery confirmations and reminders</li>
                </ul>
                <a href="?view=sales-catalog" className="pd-inline-link">
                  <span>Explore 503A ordering</span>
                  <Arrow />
                </a>
              </article>

              <article className="pd-bento-card pd-bento-blue-b">
                <div className="pd-bento-top">
                  <span className="pd-bento-code">503B · IN-OFFICE SUPPLY</span>
                  <h3 className="pd-h3">Office-use products for your practice</h3>
                  <p className="pd-body">
                    Source batch-compounded medications for in-office administration from
                    FDA-registered 503B outsourcing facilities—with transparent pricing and clean
                    facility enrollment in one place.
                  </p>
                </div>
                <ul className="pd-bento-list">
                  <li><Check size={14} aria-hidden="true" /> FDA-registered 503B outsourcing facilities with batch testing</li>
                  <li><Check size={14} aria-hidden="true" /> Dedicated office-use cart separated from patient Rx records</li>
                  <li><Check size={14} aria-hidden="true" /> Predictable clinic restocking and live shipment visibility</li>
                </ul>
                <a href="?view=request-demo" className="pd-inline-link">
                  <span>Explore 503B office use</span>
                  <Arrow />
                </a>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — DARK OBSIDIAN BAND (Paradigm "Agent harness" → Connected Order Journey) */}
      <section ref={journeyRef} id="how-it-works" className="pd-section pd-dark-band" data-tone="dark">
        <div className="pd-container">
          <div className="pd-band-header">
            <div>
              <p className="pd-eyebrow">HOW IT WORKS</p>
              <h2 className="pd-h2">From your practice to your patient’s door.</h2>
              <p className="pd-lead-dark">
                One connected journey. Every step in view—from selecting a state-licensed formula to
                automated delivery confirmations and refill follow-ups.
              </p>
            </div>

            <button
              type="button"
              className="pd-btn pd-btn-outline pd-btn-sm pd-pause-btn"
              onClick={() => setJourneyPaused(prev => !prev)}
            >
              {journeyPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
              <span>{journeyPaused ? "Resume walkthrough" : "Pause walkthrough"}</span>
            </button>
          </div>

          <div className="pd-journey-frame">
            <div className="pd-journey-steps" role="tablist" aria-label="Order workflow steps">
              {journeySteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === activeStep;
                return (
                  <button
                    key={step.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className="pd-step-btn"
                    data-active={isActive}
                    onClick={() => {
                      setActiveStep(index);
                      setJourneyPaused(true);
                    }}
                  >
                    <div className="pd-step-top">
                      <span className="pd-mono pd-step-num">{step.num}</span>
                      <Icon size={15} className="pd-step-icon" aria-hidden="true" />
                      <strong>{step.title}</strong>
                    </div>
                    <p>{step.description}</p>
                    <span className="pd-step-caption">{step.short} · {step.caption}</span>
                  </button>
                );
              })}
            </div>

            <div className="pd-journey-stage">
              <div className="pd-stage-chrome">
                <span className="pd-mono">STEP {journeySteps[activeStep].num} / 05</span>
                <span>{journeySteps[activeStep].title}</span>
              </div>
              <div className="pd-stage-canvas">
                <JourneyScenes index={activeStep} />
              </div>
            </div>
          </div>

          {/* 3-Column Hairline Feature Row (Paradigm's Cross-referenced / Traceable / Auditing row) */}
          <div className="pd-tri-grid">
            {darkArchitectureCards.map(card => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="pd-tri-card">
                  <div className="pd-icon-box">
                    <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 — COBALT HORIZON DARK BAND (Paradigm "SIGNAL" → Nationwide Coverage & Specialties) */}
      <section id="coverage-map" className="pd-section pd-horizon-band" data-tone="dark">
        <div className="pd-horizon-glow" aria-hidden="true" />
        <div className="pd-container pd-horizon-inner">
          <div className="pd-horizon-head">
            <div>
              <p className="pd-eyebrow">NATIONWIDE COVERAGE &amp; SPECIALTIES</p>
              <h2 className="pd-h2">Proudly serving nationwide. In the dosage forms your patients need.</h2>
            </div>
            <p className="pd-lead-dark">
              Partner pharmacies hold licenses in all 50 states and DC. Select any state on the
              map to view licensed pharmacy partners, or explore formulations across five core
              clinical specialties.
            </p>
          </div>

          {/* 4 Live Network KPI Cells */}
          <div className="pd-kpi-grid">
            {networkStats.map(stat => (
              <div key={stat.label} className="pd-kpi-cell">
                <span className="pd-kpi-val">{stat.value}</span>
                <strong>{stat.label}</strong>
                <p>{stat.body}</p>
              </div>
            ))}
          </div>

          {/* Interactive 50-State Coverage Map inside crisp framed container */}
          <div className="pd-map-frame">
            <LandingCoverage />
          </div>

          {/* Interactive Specialty & Formulation Explorer */}
          <div id="specialty-services" className="pd-specialty-explorer">
            <div className="pd-specialty-top">
              <div>
                <p className="pd-eyebrow">CLINICAL SPECIALTIES</p>
                <h3 className="pd-h3-serif">Compounded medication ordering for a wide range of specialties</h3>
              </div>
              <div className="pd-specialty-tabs" role="tablist" aria-label="Clinical specialties">
                {specialties.map(spec => {
                  const Icon = spec.icon;
                  return (
                    <button
                      key={spec.id}
                      type="button"
                      role="tab"
                      aria-selected={activeSpecialty === spec.id}
                      className="pd-spec-tab"
                      data-active={activeSpecialty === spec.id}
                      onClick={() => setActiveSpecialty(spec.id)}
                    >
                      <Icon size={14} aria-hidden="true" />
                      <span>{spec.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pd-specialty-body">
              <div className="pd-specialty-summary">
                <span className="pd-mono pd-spec-eyebrow">{currentSpecialty.eyebrow}</span>
                <h4>{currentSpecialty.title}</h4>
                <p>{currentSpecialty.description}</p>
                <div className="pd-dosage-wrap">
                  <span className="pd-mono pd-dosage-label">AVAILABLE DOSAGE FORMS</span>
                  <ul className="pd-dosage-list">
                    {currentSpecialty.dosageForms.map(form => (
                      <li key={form}>
                        <Pill size={12} aria-hidden="true" />
                        <span>{form}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="?view=sales-catalog" className="pd-btn pd-btn-filled pd-btn-sm">
                  <span>Browse {currentSpecialty.title} catalog</span>
                  <Arrow />
                </a>
              </div>

              <div className="pd-formulation-grid">
                {currentSpecialty.formulations.map(item => (
                  <article key={item.name} className="pd-formulation-card">
                    <div className="pd-formulation-media">
                      <img src={item.image} alt={item.name} loading="lazy" />
                      <span className="pd-pill" data-kind={item.pathway}>{item.pathway}</span>
                    </div>
                    <div className="pd-formulation-info">
                      <span className="pd-mono pd-formulation-form">{item.dosageForm}</span>
                      <h5>{item.name}</h5>
                      <p>{item.note}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — TRUST & COMPLIANCE (Paradigm 4-column hairline icon spread grid + Certs + Proof) */}
      <section id="quality" className="pd-section pd-trust" data-tone="light">
        <div className="pd-container">
          <div className="pd-trust-head">
            <div>
              <p className="pd-eyebrow">TRUST &amp; COMPLIANCE</p>
              <h2 className="pd-h2">Why clinics choose ScriptLinkRx</h2>
            </div>
            <a href="?view=request-demo" className="pd-btn pd-btn-outline">
              <span>Explore our pharmacies</span>
              <Arrow />
            </a>
          </div>

          <div className="pd-icon-grid" role="list">
            {compliancePillars.map(pillar => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} role="listitem" className="pd-icon-card">
                  <div className="pd-icon-box-light">
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </article>
              );
            })}
          </div>

          {/* Pharmacy accreditation & certification marks */}
          <div className="pd-cert-strip">
            <div className="pd-cert-label">
              <Building2 size={16} aria-hidden="true" />
              <span>Accredited &amp; independently verified pharmacy standards across our network</span>
            </div>
            <div className="pd-cert-logos">
              {certifications.map(cert => (
                <div key={cert.name} className="pd-cert-item">
                  <img
                    src={landingAsset(cert.image)}
                    alt={cert.name}
                    width={cert.width}
                    height={cert.height}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Concise clinical testimonials */}
          <div className="pd-testimonials-grid">
            {testimonials.map(item => (
              <blockquote key={item.name} className="pd-quote-card">
                <p>“{item.quote}”</p>
                <footer>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — LIVE SCRIPTLINKRX FAQ + GUIDES FOR CLINICS */}
      <section id="faq" className="pd-section pd-faq" data-tone="light">
        <div className="pd-container">
          <div className="pd-faq-layout">
            <div className="pd-faq-sidebar">
              <p className="pd-eyebrow">QUESTIONS CLINICS ASK</p>
              <h2 className="pd-h2">Frequently asked questions about ScriptLinkRx</h2>
              <p className="pd-body">
                Clear answers on 503A vs. 503B pathways, state licensing, post-shortage GLP-1 rules,
                controlled substances, and clinic onboarding.
              </p>

              <div className="pd-guides-box">
                <span className="pd-mono pd-guides-title">GUIDES FOR CLINICS</span>
                <ul className="pd-guides-list">
                  {clinicGuides.map(guide => (
                    <li key={guide.label}>
                      <a href={guide.href}>
                        <span>{guide.label}</span>
                        <Arrow />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pd-faq-list" role="region" aria-label="Frequently asked questions">
              {clinicFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="pd-faq-item" data-open={isOpen}>
                    <button
                      type="button"
                      className="pd-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span className="pd-mono pd-faq-num">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="pd-faq-q">{item.q}</span>
                      <ChevronDown size={16} className="pd-faq-chevron" aria-hidden="true" />
                    </button>
                    {isOpen && (
                      <div className="pd-faq-answer">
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

      {/* SECTION 6 — FULL-BLEED DARK COBALT-HORIZON FINAL CTA (Paradigm "Turn data into action") */}
      <section id="cta" className="pd-section pd-final-cta" data-tone="dark">
        <div className="pd-final-glow" aria-hidden="true" />
        <div className="pd-container pd-final-inner">
          <p className="pd-eyebrow">GET STARTED</p>
          <h2 className="pd-display pd-final-heading">Ready to simplify pharmacy fulfillment?</h2>
          <p className="pd-lead-dark pd-final-copy">
            Discover how ScriptLinkRx can help your clinic streamline 503A and 503B ordering, expand
            treatment offerings, and track every shipment in one place.
          </p>
          <div className="pd-final-actions">
            <a href="?view=request-demo" className="pd-btn pd-btn-filled">
              <span>Request a demo</span>
              <Arrow />
            </a>
            <a href="?view=register" className="pd-btn pd-btn-outline">
              <span>Get started</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER — Paradigm Dark Numbered 01 / 02 / 03 / 04 Architectural Footer */}
      <footer className="pd-footer" data-tone="dark">
        <div className="pd-container">
          <div className="pd-footer-top">
            <div className="pd-footer-brand">
              <a href="#hero" className="pd-brand pd-brand-dark">
                <img src={landingAsset("new_logo.svg")} alt="" width="28" height="28" />
                <span>ScriptLinkRx</span>
              </a>
              <p>
                A 503A and 503B compounding pharmacy network for clinics, med spas and telehealth
                practices—one platform for ordering, e-prescribing and tracking.
              </p>
            </div>

            <nav className="pd-footer-nav" aria-label="Footer">
              {footerColumns.map(col => (
                <div key={col.num} className="pd-footer-col">
                  <h3>
                    <span className="pd-mono">{col.num}</span>
                    {col.heading}
                  </h3>
                  <ul>
                    {col.links.map(link => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className="pd-footer-bottom">
            <p className="pd-footer-legal">
              © 2026 ScriptLinkRx. All rights reserved. ScriptLinkRx is a technology ordering
              platform, not a pharmacy. Compounded medications are not FDA-approved and are
              dispensed exclusively by independently licensed 503A pharmacies or FDA-registered 503B
              outsourcing facilities.
            </p>
            <a href="#hero" className="pd-back-top">
              <span>Back to top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="pd-footer-wordmark" aria-hidden="true">
            ScriptLinkRx
          </div>
        </div>
      </footer>
    </div>
  );
}
