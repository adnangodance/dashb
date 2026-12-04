import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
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
  Lock,
  MapPin,
  Menu,
  PackageCheck,
  Pill,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import { JourneyScenes } from "./JourneyScenes";
import { LandingCoverage, LandingPartners, partnerCount } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import journey from "./journey.json";
import partners from "./partners.json";
import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import nadInjectionVial from "../../assets/landing-reference/nad-injection-vial-v2.png";
import semaglutideVial from "../../assets/landing-reference/semaglutide-pyridoxine-vial.png";
import "./LandingAccessGrid.css";

// Version 4, laid out after accessgrid.com: crisp white and cool #f7f7f8 surfaces framed by 1px
// architectural rails, tight geometric display type, electric #285df5 primary actions, a floating
// #1b1b1e dark interactive showcase, searchable formulation list, live support thread, 5-step pill
// accordion, and FAQ + guides drawn from scriptlinkrx.com and the existing landing data.

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Quality", href: "#quality" },
  { label: "FAQ", href: "#faq" },
  { label: "Sales", href: "?view=sales" },
];

const proofMetrics = [
  { label: "Partner pharmacies", value: `${partnerCount}+` },
  { label: "Patient prescriptions", value: "503A" },
  { label: "Office-use supply", value: "503B" },
  { label: "Connected platform", value: "1" },
];

type FormulationItem = {
  name: string;
  pathway: "503A" | "503B";
  form: string;
  specialty: string;
  image: string;
};

const catalogItems: FormulationItem[] = [
  { name: "NAD+ 200 mg/mL", pathway: "503A", form: "Sterile Injectable", specialty: "General Wellness", image: nadInjectionVial },
  { name: "Testosterone Cypionate 200 mg/mL", pathway: "503B", form: "Office-Use Vial", specialty: "Hormone Therapy", image: testosteroneCypionate },
  { name: "Tri-Mix (Papaverine / Phentolamine / PGE1)", pathway: "503A", form: "Sterile Injectable", specialty: "Sexual Health", image: landingAsset("Product-image-2.png") },
  { name: "Glutathione 200 mg/mL", pathway: "503B", form: "Multi-Dose Vial", specialty: "General Wellness", image: landingAsset("Product-image-6.png") },
  { name: "Sermorelin Acetate", pathway: "503A", form: "Lyophilized Vial", specialty: "Hormone Therapy", image: landingAsset("Product-image-5.png") },
  { name: "Nandrolone Decanoate", pathway: "503A", form: "Sterile Injectable", specialty: "Hormone Therapy", image: landingAsset("Product-image-3.png") },
  { name: "Semaglutide + Pyridoxine (B6)", pathway: "503A", form: "Patient-Specific Rx", specialty: "Weight Management", image: semaglutideVial },
  { name: "Tirzepatide + Pyridoxine (B6)", pathway: "503A", form: "Patient-Specific Rx", specialty: "Weight Management", image: landingAsset("Product-image-1.png") },
  { name: "Bi-Est / Progesterone Cream", pathway: "503A", form: "Topical Pump", specialty: "Hormone Therapy", image: landingAsset("Product-image-4.png") },
  { name: "Minoxidil / Finasteride Solution", pathway: "503A", form: "Topical Dropper", specialty: "Hair & Skin", image: landingAsset("Product-image-1.png") },
  { name: "Oxytocin Sublingual Troche", pathway: "503A", form: "Sublingual Troche", specialty: "Sexual Health", image: landingAsset("Product-image-2.png") },
  { name: "B-Complex + MIC Lipotropic", pathway: "503B", form: "Office-Use Vial", specialty: "General Wellness", image: landingAsset("Product-image-6.png") },
  { name: "Estriol / Tretinoin Facial Cream", pathway: "503A", form: "Topical Compound", specialty: "Hair & Skin", image: landingAsset("Product-image-5.png") },
  { name: "L-Carnitine 500 mg/mL", pathway: "503B", form: "Sterile Injectable", specialty: "Weight Management", image: landingAsset("Product-image-3.png") },
];

const specialties = [
  { icon: Activity, title: "Hormone Therapy", short: "HRT & TRT", body: "Injectable, topical, and oral preparations ordered by hormone therapy practices." },
  { icon: Scale, title: "Weight Management", short: "Metabolic", body: "Patient-specific prescriptions for medically supervised weight management programs." },
  { icon: Heart, title: "Sexual Health", short: "Intimacy", body: "Personalized preparations ordered by men’s and women’s sexual health practices." },
  { icon: Sparkles, title: "Hair & Skin", short: "Derm & Aesthetics", body: "Topical and oral formulations ordered by dermatology and aesthetic practices." },
  { icon: HeartPulse, title: "General Health & Wellness", short: "Longevity", body: "Topical, oral, and injectable preparations ordered by everyday wellness practices." },
];

const darkTabs = [
  {
    id: "503a",
    label: "503A Prescriptions",
    badge: "Patient-specific",
    headline: "State-licensed 503A compounding",
    summary: "Tailored prescriptions compounded for one named patient and shipped directly to their door.",
    vial: nadInjectionVial,
    vialName: "NAD+ 200 mg/mL · 10 mL",
    routeTag: "503A · Ship-to-patient",
    stateChip: "Licensed in TX · Verified",
    rows: [
      { code: "RX-4821", title: "NAD+ 200 mg/mL · Custom strength", status: "Routed", state: "issued" },
      { code: "RX-4822", title: "Tri-Mix · Patient-specific", status: "Compounding", state: "moving" },
      { code: "RX-4823", title: "Sermorelin · Lyophilized vial", status: "In transit", state: "issued" },
      { code: "RX-4824", title: "Bi-Est Cream · Topical pump", status: "QA pending", state: "soon" },
    ],
    features: [
      { title: "State-filtered catalog", body: "Select a patient and see only preparations from partner pharmacies legally licensed to ship to their state." },
      { title: "Upfront pharmacy pricing", body: "Compare each dispensing pharmacy’s transparent price directly in the catalog before you submit." },
      { title: "Clinic-pay or patient-pay", body: "Pay from your practice account or send a secure checkout link straight to the patient." },
      { title: "Address validation built in", body: "Validate patient shipping addresses before checkout so prescriptions arrive on the first attempt." },
    ],
  },
  {
    id: "503b",
    label: "503B Office Use",
    badge: "FDA-registered",
    headline: "In-office stock from 503B facilities",
    summary: "Source CGMP batch-compounded medications for in-clinic administration alongside patient orders.",
    vial: testosteroneCypionate,
    vialName: "Testosterone Cypionate · 503B",
    routeTag: "503B · Office stock",
    stateChip: "CGMP Facility · Enrolled",
    rows: [
      { code: "OU-1904", title: "Testosterone Cypionate · 10×10 mL", status: "Shipped", state: "issued" },
      { code: "OU-1905", title: "Glutathione 200 mg/mL · 25 vials", status: "Batch QA", state: "moving" },
      { code: "OU-1906", title: "MIC + B12 Lipotropic · Clinic pack", status: "Delivered", state: "issued" },
      { code: "OU-1907", title: "Ascorbic Acid · Office stock", status: "Queued", state: "soon" },
    ],
    features: [
      { title: "Separate carts & records", body: "Patient-specific 503A prescriptions and 503B office-use orders stay cleanly separated for compliance." },
      { title: "Streamlined facility enrollment", body: "Complete clinic enrollment once for eligible 503B outsourcing facilities in permitted states." },
      { title: "CGMP batch documentation", body: "Access pharmacy license standings, COAs, and batch testing records from your order history." },
      { title: "Predictable clinic replenishment", body: "Reorder staple injectables and wellness kits in clicks without juggling vendor spreadsheets." },
    ],
  },
  {
    id: "medspa",
    label: "Clinics & Med Spas",
    badge: "Multi-specialty",
    headline: "Built for busy clinical teams",
    summary: "One shared workspace for coordinators, medical directors, and multi-location practices.",
    vial: landingAsset("Product-image-6.png"),
    vialName: "Glutathione 200 mg/mL",
    routeTag: "Clinic Workspace",
    stateChip: "3 Locations · Active",
    rows: [
      { code: "CL-308", title: "Austin Flagship · Office stock", status: "Active", state: "issued" },
      { code: "CL-309", title: "Dallas Uptown · Dermatology Rx", status: "Approved", state: "issued" },
      { code: "CL-310", title: "Scottsdale · Anti-aging protocol", status: "Review", state: "moving" },
      { code: "CL-311", title: "Miami Beach · Hormone clinic", status: "Scheduled", state: "soon" },
    ],
    features: [
      { title: "Prescriber sign-off in seconds", body: "Staff prepare carts and licensed prescribers review and sign electronically from one queue." },
      { title: "DEA controlled-substance handoff", body: "Order scheduled therapies in the catalog with guided e-prescribing handoff to the dispensing pharmacy." },
      { title: "Multi-specialty dosage forms", body: "Sterile injectables, topicals, sublingual troches, capsules, nasal sprays, and patches in one place." },
      { title: "Automated refill reminders", body: "Keep protocols on schedule with delivery confirmations and timely refill prompts." },
    ],
  },
  {
    id: "telehealth",
    label: "Telehealth",
    badge: "50 states + DC",
    headline: "Scale across all 50 states",
    summary: "Route national patient volume to licensed 503A partners without adding pharmacy ops overhead.",
    vial: semaglutideVial,
    vialName: "Custom Patient-Specific Vial",
    routeTag: "Nationwide Routing",
    stateChip: "50 States + DC · Live",
    rows: [
      { code: "TH-901", title: "California · Licensed 503A match", status: "Dispatched", state: "issued" },
      { code: "TH-902", title: "Florida · Patient-pay completed", status: "Compounding", state: "moving" },
      { code: "TH-903", title: "New York · Express cold-pack", status: "In transit", state: "issued" },
      { code: "TH-904", title: "Illinois · Prescriber e-signed", status: "Routing", state: "soon" },
    ],
    features: [
      { title: "All 50 states & Washington, D.C.", body: "Partner pharmacies maintain active state licenses nationwide so geographic expansion never stalls." },
      { title: "Live courier visibility", body: "Tracking numbers push automatically back to your clinic dashboard from fulfillment to front door." },
      { title: "Audit-ready order trail", body: "Retain structured clinical notes, prescription receipts, and pharmacy fulfillment logs per patient." },
      { title: "Zero vendor fragmentation", body: "Replace 17 separate portals, fax lines, and pricing sheets with one consistent login." },
    ],
  },
] as const;

const stories = [
  {
    category: "Dermatology",
    metric: "Zero sourcing headaches",
    quote: "I can now offer precise dermatology prescriptions without sourcing headaches. My patients get exactly what they need, when they need it.",
    name: "Dr. Michael Chen",
    role: "Dermatologist, Advanced Skin Care",
  },
  {
    category: "Med Spa",
    metric: "50% faster turnaround",
    quote: "ScriptlinkRx cut our turnaround time by 50% and boosted client satisfaction with custom anti-aging formulas. Our clients love the results!",
    name: "Sarah Johnson",
    role: "Med Spa Owner, Rejuvenate",
  },
  {
    category: "Weight Management",
    metric: "+30% expanded offerings",
    quote: "Since partnering with ScriptlinkRx, our weight loss clinic has expanded offerings by 30%. The custom metabolic compounds have been a game-changer for our patients.",
    name: "Dr. Lisa Rodriguez",
    role: "Director, New Life Weight Management",
  },
];

const journeyIcons = [UserRound, ClipboardCheck, FlaskConical, Truck, Bell];

const workflowCapabilities = [
  { icon: MapPin, label: "State license filter" },
  { icon: FileCheck2, label: "E-Prescribing & EPCS" },
  { icon: CreditCard, label: "Clinic-pay & patient-pay" },
  { icon: Lock, label: "Separate 503A / 503B carts" },
  { icon: PackageCheck, label: "Address validation" },
  { icon: Truck, label: "Automated tracking" },
];

const oldWayItems = [
  "17+ separate pharmacy portals & logins",
  "Manual state-license checks per patient",
  "PDF pricing sheets, phone calls & faxes",
  "Disconnected tracking across couriers",
  "Mixed 503A & office-use paperwork",
];

const newWayItems = [
  "1 unified login across 17+ pharmacies",
  "Automatic state-filtered product catalog",
  "Upfront pharmacy pricing before checkout",
  "Live tracking pushed to one dashboard",
  "Cleanly separated 503A & 503B carts",
];

const whyClinics = [
  { icon: Building2, title: "Independently licensed partners", body: "Every order is filled by an independently licensed 503A compounding pharmacy or FDA-registered 503B outsourcing facility." },
  { icon: MapPin, title: "State-filtered catalog", body: "Only see preparations from partner pharmacies legally licensed to ship to your selected patient’s state." },
  { icon: CreditCard, title: "Upfront pricing visibility", body: "Each partner pharmacy’s transparent price is shown directly inside the catalog before you place the order." },
  { icon: ShieldCheck, title: "Quality & USP alignment", body: "USP <797> / <800> aligned compounding, FDA-registered GMP ingredients, sterility and third-party batch testing." },
  { icon: Pill, title: "Multiple dosage forms", body: "Sterile injectables, lyophilized vials, topicals, sublingual troches, oral capsules, nasal sprays, and patches." },
];

const scaleStats = [
  { label: "Partner pharmacies", value: `${partnerCount}+`, detail: "Independently licensed 503A & 503B partners" },
  { label: "Product SKUs", value: "5,000+", detail: "Compounding formulas & customizable options" },
  { label: "Active clinics", value: "1,250+", detail: "Clinics, med spas & telehealth practices" },
  { label: "Nationwide access", value: "50 + DC", detail: "Licensed coverage across every U.S. state" },
];

const certifications = [
  { name: "LegitScript", image: "legitscript-logo.svg", width: 162, height: 62 },
  { name: "PCAB", image: "cert-pcab.png", width: 142, height: 83 },
  { name: "NABP", image: "cert-nabp.png", width: 195, height: 62 },
];

const faqs = [
  {
    q: "What is ScriptLinkRx?",
    tag: "Platform",
    a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices, and telehealth companies. It connects your practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout, and live order tracking built in.",
  },
  {
    q: "What is the difference between 503A and 503B ordering?",
    tag: "Compliance",
    a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility under CGMP standards and shipped to the practice for in-office administration after facility enrollment. Both run from one ScriptLinkRx account with separate carts and checkouts.",
  },
  {
    q: "Is ScriptLinkRx a pharmacy?",
    tag: "Network",
    a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own regulatory compliance.",
  },
  {
    q: "Which states does the pharmacy network cover?",
    tag: "Coverage",
    a: "Partner pharmacies hold licenses across all 50 states and Washington, D.C. Each pharmacy records the states it is licensed in, and the catalog automatically filters to show only products from pharmacies that can lawfully ship to the selected patient’s state.",
  },
  {
    q: "Can clinics order controlled substances?",
    tag: "DEA / EPCS",
    a: "Yes, for prescribers with an active DEA registration. The clinic builds the order in the catalog and the prescriber transmits the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order record identifies the exact receiving pharmacy.",
  },
  {
    q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?",
    tag: "Post-shortage rules",
    a: "Yes, only where lawful under current FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when a licensed prescriber determines and documents a clinical change that produces a significant difference for that named patient. 503B facilities cannot compound semaglutide or tirzepatide from bulk for office use.",
  },
  {
    q: "How does a clinic get started?",
    tag: "Onboarding",
    a: "Request a demo for a guided walkthrough, or register online and complete onboarding with your practice and prescriber credentials. Catalog access and ordering open as soon as your account is activated.",
  },
  {
    q: "Are compounded medications FDA-approved?",
    tag: "Disclosure",
    a: "No. Compounded medications are not FDA-approved, and the FDA does not review them for safety, effectiveness, or quality prior to dispensing. Prescribing decisions rest solely with the treating licensed provider under federal and state law.",
  },
];

const clinicGuides = [
  "503A pharmacy ordering",
  "503B office-use ordering",
  "503A vs 503B compounding",
  "TRT sourcing",
  "Peptide sourcing",
  "GLP-1 ordering rules",
  "For med spas",
  "For telehealth companies",
  "Compounded glutathione",
];

const footerGroups = [
  {
    label: "Platform",
    links: [
      { label: "Unified catalog", href: "#platform" },
      { label: "503A & 503B sourcing", href: "#sourcing" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Old vs new workflow", href: "#old-vs-new" },
      { label: "Coverage by state", href: "#coverage-map" },
    ],
  },
  {
    label: "Specialties",
    links: specialties.map(item => ({ label: item.title, href: "#platform" })),
  },
  {
    label: "Solutions",
    links: [
      { label: "Explore catalog", href: "?view=sales-catalog" },
      { label: "Request a demo", href: "?view=request-demo" },
      { label: "Quality & testing", href: "#quality" },
      { label: "FAQ & guides", href: "#faq" },
      { label: "Sales overview", href: "?view=sales" },
    ],
  },
  {
    label: "Legal",
    links: [
      { label: "Privacy Policy", href: "https://scriptlinkrx.com/privacy-policy" },
      { label: "Terms and Services", href: "https://scriptlinkrx.com/terms-and-services" },
      { label: "Contact: hello@scriptlinkrx.com", href: "mailto:hello@scriptlinkrx.com" },
    ],
  },
];

const hubPartnerSample = partners.filter(p => p.image).slice(0, 6);

// AccessGrid's signature micro-interaction: a chevron that glides right and grows a stem on hover.
function AgArrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`ag-arrow ${className}`} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path className="ag-arrow-stem" d="M2 6h7" pathLength={1} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path className="ag-arrow-head" d="M5.5 3L8.5 6L5.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const STEP_MS = 5200;
const DARK_MS = 4800;

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function AccessGridLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroMode, setHeroMode] = useState<"503A" | "503B">("503A");
  const [query, setQuery] = useState("");
  const [hoveredItem, setHoveredItem] = useState<FormulationItem | null>(null);
  const [darkTab, setDarkTab] = useState(0);
  const [darkFeature, setDarkFeature] = useState(0);
  const [darkPaused, setDarkPaused] = useState(false);
  const [step, setStep] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [compareMode, setCompareMode] = useState<"new" | "old">("new");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const journeyRef = useRef<HTMLDivElement>(null);
  const darkRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const wide = window.matchMedia("(min-width: 960px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", closeWide);
    return () => { document.removeEventListener("keydown", onKey); wide.removeEventListener("change", closeWide); };
  }, [menuOpen]);

  // Auto-advance the 5-step order journey while visible and not hovered.
  useEffect(() => {
    const element = journeyRef.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.25 });
    observer.observe(element);
    let waited = 0;
    const timer = window.setInterval(() => {
      if (!visible || motion.matches || document.hidden || element.matches(":hover, :focus-within")) return;
      waited += 400;
      if (waited >= STEP_MS) { waited = 0; setStep(v => (v + 1) % journey.length); }
    }, 400);
    const reset = () => { waited = 0; };
    element.addEventListener("ag:reset", reset);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      element.removeEventListener("ag:reset", reset);
    };
  }, []);

  // Auto-cycle the 4 feature highlights inside the dark section while visible.
  useEffect(() => {
    const element = darkRef.current;
    if (!element) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.25 });
    observer.observe(element);
    const timer = window.setInterval(() => {
      if (!visible || motion.matches || document.hidden || darkPaused) return;
      setDarkFeature(f => (f + 1) % 4);
    }, DARK_MS);
    return () => { clearInterval(timer); observer.disconnect(); };
  }, [darkPaused, darkTab]);

  const filteredCatalog = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalogItems;
    return catalogItems.filter(item =>
      item.name.toLowerCase().includes(q) ||
      item.pathway.toLowerCase().includes(q) ||
      item.form.toLowerCase().includes(q) ||
      item.specialty.toLowerCase().includes(q)
    );
  }, [query]);

  const activeDark = darkTabs[darkTab];
  const selectStep = (index: number) => {
    setStep(index);
    journeyRef.current?.dispatchEvent(new Event("ag:reset"));
  };

  return (
    <div className="ag-page">
      {/* Persistent AccessGrid-style architectural 1px vertical rails */}
      <div className="ag-rails" aria-hidden="true" />

      <header className="ag-header" data-scrolled={scrolled} data-open={menuOpen}>
        <div className="ag-header-inner">
          <a className="ag-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home">
            <img alt="" width="25" height="20" src={landingAsset("new_logo.svg")} />
            <span>ScriptLinkRx</span>
          </a>
          <nav className="ag-nav" aria-label="Main navigation">
            {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
          </nav>
          <div className="ag-account">
            <VersionMenu value={version} onChange={onVersionChange} />
            <a className="ag-signin" href="?view=login">Log in</a>
            <a className="ag-btn ag-btn-primary ag-header-cta" href="?view=register">Get started</a>
            <button
              type="button"
              className="ag-burger"
              aria-expanded={menuOpen}
              aria-controls="ag-mobile-navigation"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              onClick={() => setMenuOpen(open => !open)}
            >
              {menuOpen ? <X size={19} strokeWidth={1.8} /> : <Menu size={19} strokeWidth={1.8} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav
            id="ag-mobile-navigation"
            className="ag-mobile-nav"
            aria-label="Mobile navigation"
            onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}
          >
            {navigation.map(item => <a key={item.href} href={item.href}><span>{item.label}</span><AgArrow /></a>)}
            <div className="ag-mobile-actions">
              <a className="ag-btn ag-btn-secondary" href="?view=login">Log in</a>
              <a className="ag-btn ag-btn-primary" href="?view=register">Get started</a>
            </div>
          </nav>
        )}
      </header>

      {/* HERO: Cool ag-gray-50 surface, bold tight geometric H1 on left, dashed 80px grid + clinical order device on right */}
      <section id="hero" className="ag-hero" aria-labelledby="ag-hero-title">
        <div className="ag-hero-grid" aria-hidden="true">
          <span className="ag-grid-pulse ag-pulse-1" />
          <span className="ag-grid-pulse ag-pulse-2" />
          <span className="ag-grid-pulse ag-pulse-3" />
          <span className="ag-grid-pulse ag-pulse-4" />
        </div>
        <div className="ag-wrap ag-hero-inner">
          <div className="ag-hero-copy">
            <a className="ag-eyebrow" href="#coverage-map">
              <span className="ag-eyebrow-dot" aria-hidden="true" />
              <span>503A &amp; 503B network · Licensed across all 50 states</span>
              <AgArrow />
            </a>
            <h1 id="ag-hero-title">Compounding ordering made easy.</h1>
            <p className="ag-hero-lede">
              Order from {partnerCount}+ licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog. State-filtered pricing, e-prescribing, and live tracking for clinics, med spas, and telehealth practices.
            </p>
            <div className="ag-actions">
              <a className="ag-btn ag-btn-primary" href="?view=register">Get started</a>
              <a className="ag-btn ag-btn-secondary" href="#how-it-works">See how it works</a>
              <a className="ag-inline-link" href="?view=request-demo">Request a demo <AgArrow /></a>
            </div>
          </div>

          <div className="ag-hero-stage">
            <div className="ag-device-wrap">
              <div className="ag-device">
                <div className="ag-device-top">
                  <span className="ag-device-time">9:41</span>
                  <div className="ag-device-pill" role="tablist" aria-label="Preview order type">
                    <button type="button" role="tab" aria-selected={heroMode === "503A"} onClick={() => setHeroMode("503A")}>503A Rx</button>
                    <button type="button" role="tab" aria-selected={heroMode === "503B"} onClick={() => setHeroMode("503B")}>503B Stock</button>
                  </div>
                  <span className="ag-device-signal" aria-hidden="true"><i /><i /><i /></span>
                </div>

                {/* AccessGrid-style glowing credential/prescription card with diagonal shimmer */}
                <div className="ag-rx-card" data-mode={heroMode}>
                  <div className="ag-rx-shimmer" aria-hidden="true"><i /></div>
                  <div className="ag-rx-card-head">
                    <span className="ag-rx-badge">{heroMode === "503A" ? "503A · Patient-Specific" : "503B · Office-Use Stock"}</span>
                    <span className="ag-rx-verified"><Check size={11} strokeWidth={2.6} /> State verified</span>
                  </div>
                  <div className="ag-rx-card-body">
                    <div className="ag-rx-meta">
                      <strong>{heroMode === "503A" ? "NAD+ 200 mg/mL" : "Testosterone Cypionate"}</strong>
                      <span>{heroMode === "503A" ? "10 mL Sterile Vial · Custom Rx" : "200 mg/mL · 10×10 mL Clinic Pack"}</span>
                      <div className="ag-rx-chips">
                        <span>{heroMode === "503A" ? "Patient: TX" : "CGMP Batch"}</span>
                        <span>{heroMode === "503A" ? "Upfront price" : "COA Ready"}</span>
                      </div>
                    </div>
                    <img
                      className="ag-rx-vial"
                      src={heroMode === "503A" ? nadInjectionVial : testosteroneCypionate}
                      alt={heroMode === "503A" ? "NAD+ injectable vial" : "Testosterone Cypionate vial"}
                      width="200"
                      height="260"
                    />
                  </div>
                  <div className="ag-rx-card-foot">
                    <span>{heroMode === "503A" ? "Patient-pay link or Clinic-pay" : "Separate 503B office-use cart"}</span>
                    <b><ShieldCheck size={12} strokeWidth={2} /> USP &lt;797&gt;</b>
                  </div>
                </div>

                <div className="ag-device-feed">
                  <div className="ag-feed-row">
                    <span className="ag-feed-icon is-blue"><MapPin size={12} strokeWidth={2} /></span>
                    <div><strong>State license matched</strong><small>{heroMode === "503A" ? "12 pharmacies licensed for TX" : "FDA-registered 503B partner"}</small></div>
                    <em>Live</em>
                  </div>
                  <div className="ag-feed-row">
                    <span className="ag-feed-icon"><ClipboardCheck size={12} strokeWidth={2} /></span>
                    <div><strong>Prescriber e-signed</strong><small>Order routed in 42 seconds</small></div>
                    <em>Done</em>
                  </div>
                  <div className="ag-feed-row">
                    <span className="ag-feed-icon"><Truck size={12} strokeWidth={2} /></span>
                    <div><strong>Cold-chain tracking</strong><small>Pushed directly to clinic portal</small></div>
                    <em>Auto</em>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF BAND: Hairline-separated partner pharmacy logos + 4 crisp metrics */}
      <section className="ag-proof" aria-label="Partner pharmacy network">
        <div className="ag-wrap ag-proof-top">
          <p>
            <strong>{partnerCount}+ partner compounding pharmacies</strong> licensed across all 50 states and D.C.{" "}
            <a className="ag-inline-link" href="#coverage-map">View state coverage <AgArrow /></a>
          </p>
          <dl className="ag-proof-metrics">
            {proofMetrics.map(item => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="ag-proof-logos">
          <LandingPartners />
        </div>
      </section>

      {/* STATEMENT + 3-COLUMN ARCHITECTURAL BENTO (modeled directly on AccessGrid's statement & 3 cards) */}
      <section id="platform" className="ag-section ag-statement" aria-labelledby="ag-statement-title">
        <div className="ag-wrap">
          <h2 id="ag-statement-title" className="ag-statement-heading">
            We’ve done the hard work of connecting licensed 503A pharmacies and FDA-registered 503B facilities nationwide—with state-filtered catalogs, upfront pricing, and live tracking—so your clinic doesn’t have to.
          </h2>

          <div className="ag-pillars">
            {/* Column 1: AccessGrid's signature searchable & drifting list, adapted for ScriptLinkRx formulations */}
            <article className="ag-pillar">
              <div className="ag-pillar-visual ag-catalog-box" data-searching={query.trim().length > 0}>
                <label className="ag-search-bar">
                  <Search size={14} strokeWidth={1.8} aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Search 5,000+ SKUs, 503A, 503B…"
                    aria-label="Search sample compounded formulations"
                  />
                  {query && (
                    <button type="button" className="ag-search-clear" onClick={() => setQuery("")} aria-label="Clear search">
                      <X size={12} strokeWidth={2} />
                    </button>
                  )}
                </label>

                <div className="ag-drift-window">
                  <ul className="ag-drift-list" aria-label="Sample formulations">
                    {(query.trim() ? filteredCatalog : [...catalogItems, ...catalogItems]).map((item, idx) => (
                      <li
                        key={`${item.name}-${idx}`}
                        className={hoveredItem?.name === item.name ? "is-hovered" : ""}
                        onMouseEnter={() => setHoveredItem(item)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <span className="ag-drift-name">{item.name}</span>
                        <span className="ag-drift-tag" data-pathway={item.pathway}>{item.pathway}</span>
                      </li>
                    ))}
                    {query.trim() && filteredCatalog.length === 0 && (
                      <li className="ag-drift-empty">No matching sample SKUs — 5,000+ more inside the full catalog.</li>
                    )}
                  </ul>
                </div>

                {hoveredItem && (
                  <div className="ag-hover-card" aria-hidden="true">
                    <img src={hoveredItem.image} alt="" />
                    <div>
                      <small>{hoveredItem.pathway} · {hoveredItem.specialty}</small>
                      <strong>{hoveredItem.form}</strong>
                    </div>
                  </div>
                )}
              </div>

              <div className="ag-pillar-copy">
                <h3>State-filtered catalog</h3>
                <p>Browse 5,000+ preparations filtered automatically to pharmacies licensed in your patient’s state.</p>
                <a className="ag-inline-link" href="?view=sales-catalog">Explore the catalog <AgArrow /></a>
              </div>
            </article>

            {/* Column 2: Comprehensive specialty coverage */}
            <article className="ag-pillar">
              <div className="ag-pillar-visual ag-spec-box">
                <div className="ag-spec-grid">
                  {specialties.map(item => {
                    const Icon = item.icon;
                    return (
                      <a key={item.title} href="?view=sales-catalog" className="ag-spec-tile">
                        <span className="ag-spec-icon"><Icon size={15} strokeWidth={1.7} aria-hidden="true" /></span>
                        <div>
                          <strong>{item.title}</strong>
                          <small>{item.short}</small>
                        </div>
                      </a>
                    );
                  })}
                  <a href="#sourcing" className="ag-spec-tile ag-spec-tile-accent">
                    <span className="ag-spec-icon"><Stethoscope size={15} strokeWidth={1.7} aria-hidden="true" /></span>
                    <div>
                      <strong>503A &amp; 503B</strong>
                      <small>Rx + Office stock</small>
                    </div>
                  </a>
                </div>
              </div>
              <div className="ag-pillar-copy">
                <h3>Comprehensive specialty coverage</h3>
                <p>From hormone therapy and weight management to dermatology, sexual health, and longevity.</p>
                <a className="ag-inline-link" href="#feedback">View clinic outcomes <AgArrow /></a>
              </div>
            </article>

            {/* Column 3: AccessGrid's signature live clinical support chat card */}
            <article className="ag-pillar">
              <div className="ag-pillar-visual ag-chat-box" aria-label="Example clinical onboarding conversation">
                <div className="ag-chat-thread">
                  <div className="ag-chat-msg ag-chat-clinic">
                    <p>We’re launching 503B office-use stock in TX and FL next week. Do we need separate pharmacy portals?</p>
                  </div>
                  <div className="ag-chat-msg ag-chat-team">
                    <span className="ag-chat-avatar" aria-hidden="true">SL</span>
                    <div className="ag-chat-stack">
                      <p>No—both 503A patient prescriptions and 503B office-use orders run in one ScriptLinkRx account with separate carts and records.</p>
                      <p>Want me to walk your prescribers through state-filtered pricing on a quick call?</p>
                    </div>
                  </div>
                  <div className="ag-chat-msg ag-chat-clinic">
                    <p>Yes, and can patients pay via secure link?</p>
                  </div>
                  <div className="ag-chat-msg ag-chat-team">
                    <span className="ag-chat-avatar" aria-hidden="true">SL</span>
                    <p className="ag-chat-typing">
                      <span>Clinic-pay &amp; patient-pay are both built in</span>
                      <i aria-hidden="true" />
                    </p>
                  </div>
                </div>
              </div>
              <div className="ag-pillar-copy">
                <h3>Real clinical support built-in</h3>
                <p>Dedicated onboarding for your prescribers, coordinators, and multi-state rollout—at no extra platform friction.</p>
                <a className="ag-inline-link" href="?view=request-demo">Book a walkthrough <AgArrow /></a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SIGNATURE FLOATING DARK BAND (#1b1b1e): Modeled directly on AccessGrid's iconic dark showcase */}
      <section
        id="sourcing"
        ref={darkRef}
        className="ag-dark-band"
        aria-labelledby="ag-dark-title"
        onMouseEnter={() => setDarkPaused(true)}
        onMouseLeave={() => setDarkPaused(false)}
      >
        <div className="ag-dark-inner">
          <div className="ag-dark-head">
            <h2 id="ag-dark-title">503A &amp; 503B fulfillment,<br />without the fragmentation.</h2>
            <div className="ag-dark-tabs" role="tablist" aria-label="Compounding workflows">
              {darkTabs.map((tab, index) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={index === darkTab}
                  className={index === darkTab ? "is-active" : ""}
                  onClick={() => { setDarkTab(index); setDarkFeature(0); }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center glowing dark canvas: active pass/vial card + live routing console */}
          <div className="ag-dark-stage" key={activeDark.id}>
            <div className="ag-dark-spotlight">
              <div className="ag-dark-vial-card">
                <div className="ag-dark-card-top">
                  <span className="ag-dark-tag">{activeDark.badge}</span>
                  <span className="ag-dark-state">{activeDark.stateChip}</span>
                </div>
                <div className="ag-dark-card-mid">
                  <img src={activeDark.vial} alt={activeDark.vialName} loading="lazy" decoding="async" />
                </div>
                <div className="ag-dark-card-bot">
                  <small>{activeDark.routeTag}</small>
                  <strong>{activeDark.vialName}</strong>
                </div>
              </div>

              <div className="ag-dark-console">
                <div className="ag-dark-console-head">
                  <div>
                    <small>ACTIVE WORKFLOW</small>
                    <h3>{activeDark.headline}</h3>
                  </div>
                  <span className="ag-dark-live"><i />Synced</span>
                </div>
                <p className="ag-dark-console-sub">{activeDark.summary}</p>
                <ul className="ag-dark-rows">
                  {activeDark.rows.map((row, rIdx) => (
                    <li key={row.code} className={rIdx === darkFeature ? "is-lit" : ""}>
                      <code>{row.code}</code>
                      <span>{row.title}</span>
                      <em data-state={row.state}>{row.status}</em>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 4 bottom feature highlights with subtle progress indicator */}
          <div className="ag-dark-features">
            {activeDark.features.map((feat, idx) => (
              <button
                key={feat.title}
                type="button"
                className={`ag-dark-feat ${idx === darkFeature ? "is-active" : ""}`}
                onClick={() => setDarkFeature(idx)}
              >
                <span className="ag-dark-feat-head">
                  <strong>{feat.title}</strong>
                  <span className="ag-dark-ring" aria-hidden="true">
                    <svg viewBox="0 0 18 18" width="16" height="16">
                      <circle cx="9" cy="9" r="7" className="ag-ring-bg" />
                      <circle cx="9" cy="9" r="7" className="ag-ring-fill" />
                    </svg>
                  </span>
                </span>
                <p>{feat.body}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* STORIES / OUTCOMES: Modeled on AccessGrid's "Partnering with you to deliver outcomes that matter" */}
      <section id="feedback" className="ag-section ag-stories" aria-labelledby="ag-stories-title">
        <div className="ag-wrap">
          <div className="ag-section-head">
            <div>
              <h2 id="ag-stories-title">Partnering with clinics to<br />deliver outcomes that matter.</h2>
            </div>
            <a className="ag-inline-link" href="?view=request-demo">See how clinics scale <AgArrow /></a>
          </div>

          <div className="ag-stories-grid">
            {stories.map(item => (
              <figure key={item.name} className="ag-story-card">
                <div className="ag-story-meta">
                  <span className="ag-story-pill">{item.category}</span>
                  <span className="ag-story-metric">{item.metric}</span>
                </div>
                <blockquote>“{item.quote}”</blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS: AccessGrid's 5-step electric-blue pill accordion + JourneyScenes visual preview */}
      <section id="how-it-works" className="ag-section ag-steps-section" aria-labelledby="ag-steps-title">
        <div className="ag-wrap">
          <div className="ag-section-head">
            <div>
              <h2 id="ag-steps-title">A few simple steps<br />to get started.</h2>
              <p className="ag-section-sub">From your practice to your patient’s door. One connected journey, every step in view.</p>
            </div>
            <a className="ag-btn ag-btn-secondary" href="?view=request-demo">Request walkthrough</a>
          </div>

          <div className="ag-steps-layout" ref={journeyRef}>
            <ol className="ag-steps-list">
              {journey.map((item, index) => {
                const Icon = journeyIcons[index];
                const isOpen = index === step;
                return (
                  <li key={item.title} className={`ag-step-item ${isOpen ? "is-open" : ""}`}>
                    <button
                      type="button"
                      className="ag-step-tab"
                      aria-expanded={isOpen}
                      onClick={() => selectStep(index)}
                    >
                      <span className="ag-step-icon"><Icon size={15} strokeWidth={1.8} aria-hidden="true" /></span>
                      <span>{index + 1}. {item.title}</span>
                    </button>
                    <div className="ag-step-more">
                      <div>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="ag-steps-stage">
              <div className="ag-steps-chrome" aria-hidden="true">
                <i /><i /><i />
                <span>scriptlinkrx.com / order-journey / step-0{step + 1}</span>
              </div>
              <div className="ag-steps-scene">
                <JourneyScenes index={step} reduced={reduced} />
              </div>
            </div>
          </div>

          <div className="ag-protocols">
            <p>Works with the clinical workflows you already rely on</p>
            <ul>
              {workflowCapabilities.map(cap => {
                const Icon = cap.icon;
                return (
                  <li key={cap.label}>
                    <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                    <span>{cap.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* CONNECT / OLD WAY VS SCRIPTLINKRX WAY: AccessGrid's tinted ag-gray-50 band with animated blue flow lines */}
      <section id="old-vs-new" className="ag-section ag-connect" aria-labelledby="ag-connect-title">
        <div className="ag-wrap">
          <div className="ag-connect-head">
            <div>
              <h2 id="ag-connect-title">Replace 17 fragmented portals.<br />Run on one platform.</h2>
              <p className="ag-section-sub">
                Every compounding pharmacy has its own portal, fax line, and pricing sheet. ScriptLinkRx unifies your entire pharmacy network behind a single clinical workflow.
              </p>
            </div>
            <div className="ag-switch" role="tablist" aria-label="Compare old and new workflow">
              <button type="button" role="tab" aria-selected={compareMode === "new"} className={compareMode === "new" ? "is-on" : ""} onClick={() => setCompareMode("new")}>
                The ScriptLinkRx way
              </button>
              <button type="button" role="tab" aria-selected={compareMode === "old"} className={compareMode === "old" ? "is-on" : ""} onClick={() => setCompareMode("old")}>
                The old way
              </button>
            </div>
          </div>

          <div className="ag-connect-diagram" data-mode={compareMode}>
            <div className="ag-connect-col">
              <span className="ag-col-label">Partner Network ({partnerCount}+)</span>
              <div className="ag-node-grid">
                {hubPartnerSample.map(partner => (
                  <div key={partner.image} className="ag-node-card">
                    <img src={landingAsset(partner.image)} alt={partner.name} loading="lazy" decoding="async" />
                  </div>
                ))}
              </div>
            </div>

            <div className="ag-connect-hub">
              <svg className="ag-wires" viewBox="0 0 240 120" aria-hidden="true">
                <path className="ag-wire-base" d="M0 24 C80 24, 90 60, 120 60 C150 60, 160 24, 240 24" />
                <path className="ag-wire-base" d="M0 60 L240 60" />
                <path className="ag-wire-base" d="M0 96 C80 96, 90 60, 120 60 C150 60, 160 96, 240 96" />
                {compareMode === "new" && (
                  <>
                    <path className="ag-wire-pulse" d="M0 24 C80 24, 90 60, 120 60 C150 60, 160 24, 240 24" />
                    <path className="ag-wire-pulse ag-wire-pulse-2" d="M0 60 L240 60" />
                    <path className="ag-wire-pulse ag-wire-pulse-3" d="M0 96 C80 96, 90 60, 120 60 C150 60, 160 96, 240 96" />
                  </>
                )}
              </svg>
              <div className="ag-hub-badge">
                <img src={landingAsset("new_logo.svg")} alt="" width="24" height="20" />
                <strong>{compareMode === "new" ? "ScriptLinkRx" : "17 Portals"}</strong>
                <small>{compareMode === "new" ? "1 login · 1 workflow" : "Manual routing"}</small>
              </div>
            </div>

            <div className="ag-connect-col">
              <span className="ag-col-label">{compareMode === "new" ? "Simple. Unified. Built for growth." : "Complex. Costly. Hard to scale."}</span>
              <ul className="ag-compare-list">
                {(compareMode === "new" ? newWayItems : oldWayItems).map(text => (
                  <li key={text}>
                    <span className="ag-compare-mark" aria-hidden="true">
                      {compareMode === "new" ? <Check size={12} strokeWidth={2.6} /> : <X size={12} strokeWidth={2.4} />}
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RELIABILITY, QUALITY & NATIONWIDE COVERAGE: Modeled on AccessGrid's "Built for reliability at any scale" */}
      <section id="quality" className="ag-section ag-reliability" aria-labelledby="ag-reliability-title">
        <div className="ag-wrap">
          <div className="ag-section-head">
            <div>
              <h2 id="ag-reliability-title">Licensed pharmacies, built for<br />clinical reliability at any scale.</h2>
              <p className="ag-section-sub">
                Every order routes to an independently licensed 503A pharmacy or FDA-registered 503B facility—with transparent pricing, USP compliance, and nationwide reach.
              </p>
            </div>
            <a className="ag-inline-link" href="?view=sales-catalog">Browse formulations <AgArrow /></a>
          </div>

          <dl className="ag-scale-stats" id="stats">
            {scaleStats.map(stat => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  <strong>{stat.value}</strong>
                  <span>{stat.detail}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="ag-why-grid">
            {whyClinics.map(item => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="ag-why-card">
                  <span className="ag-why-icon"><Icon size={17} strokeWidth={1.7} aria-hidden="true" /></span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              );
            })}
          </div>

          <div id="certifications" className="ag-certs-bar">
            <div className="ag-certs-copy">
              <strong>Certifications behind every partnership</strong>
              <span>LegitScript, PCAB, and NABP standards across our compounding network.</span>
            </div>
            <ul>
              {certifications.map(cert => (
                <li key={cert.name}>
                  <img src={landingAsset(cert.image)} alt={`${cert.name} Certification`} width={cert.width} height={cert.height} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ag-coverage-wrap">
          <LandingCoverage />
        </div>
      </section>

      {/* FAQ & CLINICAL GUIDES: AccessGrid's Changelog 2-column hairline layout + live scriptlinkrx.com FAQ */}
      <section id="faq" className="ag-section ag-faq-section" aria-labelledby="ag-faq-title">
        <div className="ag-wrap ag-faq-grid">
          <div className="ag-faq-aside">
            <h2 id="ag-faq-title">Questions clinics ask</h2>
            <p>
              Clear answers on 503A patient-specific prescriptions, 503B office-use ordering, state licensing, controlled substances, and onboarding.
            </p>
            <div className="ag-guides-box">
              <p className="ag-guides-label">Guides for clinics</p>
              <div className="ag-guides-pills">
                {clinicGuides.map(guide => (
                  <a key={guide} href="?view=request-demo">{guide}</a>
                ))}
              </div>
            </div>
            <p className="ag-disclaimer">
              ScriptLinkRx is an ordering platform and does not compound or dispense medications. Compounded medications are not FDA-approved; prescribing decisions rest with the treating licensed provider.
            </p>
          </div>

          <div className="ag-faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <article key={item.q} className={`ag-faq-entry ${idx === 0 ? "is-latest" : ""} ${isOpen ? "is-open" : ""}`}>
                  <span className="ag-faq-dot" aria-hidden="true" />
                  <button
                    type="button"
                    className="ag-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span className="ag-faq-q">
                      <h3>{item.q}</h3>
                      <span className="ag-faq-tag">{item.tag}</span>
                    </span>
                    <ChevronDown size={16} strokeWidth={1.8} className="ag-faq-chev" aria-hidden="true" />
                  </button>
                  <div className="ag-faq-body">
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING CTA: AccessGrid's spacious 56px centered display CTA */}
      <section id="cta" className="ag-cta" aria-labelledby="ag-cta-title">
        <div className="ag-wrap ag-cta-inner">
          <h2 id="ag-cta-title">Compounding fulfillment.<br />Zero complexity.</h2>
          <p>Discover how ScriptLinkRx can help your clinic streamline pharmacy operations and expand treatment offerings nationwide.</p>
          <div className="ag-actions ag-actions-center">
            <a className="ag-btn ag-btn-primary" href="?view=register">Get started</a>
            <a className="ag-btn ag-btn-secondary" href="?view=request-demo">Request a demo</a>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL FOOTER */}
      <footer id="footer" className="ag-footer">
        <div className="ag-wrap">
          <div className="ag-footer-top">
            <div className="ag-footer-brand">
              <a className="ag-brand" href="#hero" aria-label="Back to top">
                <img alt="" width="25" height="20" src={landingAsset("new_logo.svg")} />
                <span>ScriptLinkRx</span>
              </a>
              <p>A 503A and 503B compounding pharmacy network for clinics, med spas, and telehealth practices—one platform for ordering, e-prescribing, and tracking.</p>
              <a className="ag-footer-cert" href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer">
                <ShieldCheck size={14} strokeWidth={1.8} aria-hidden="true" />
                <span>LegitScript certified</span>
              </a>
            </div>
            <div className="ag-footer-cols">
              {footerGroups.map(group => (
                <div key={group.label} className="ag-footer-col">
                  <h2>{group.label}</h2>
                  <ul>
                    {group.links.map(link => (
                      <li key={link.label}><a href={link.href}>{link.label}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="ag-footer-bottom">
            <p>© 2026 <a href="https://scriptlinkrx.com">ScriptLinkRx</a>. All rights reserved.</p>
            <div className="ag-footer-socials">
              <a href="https://www.linkedin.com/company/scriptlinkrx" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://www.instagram.com/scriptlinkrx" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="#hero">Back to top</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
