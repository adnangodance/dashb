import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Building2,
  Check,
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  FlaskConical,
  Layers,
  LayoutGrid,
  Lock,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Truck,
  X,
} from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource-variable/newsreader";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import networkData from "./raycast-network.json";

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

import nadVial from "../../assets/landing-reference/Product-image-1.png";
import triMixVial from "../../assets/landing-reference/Product-image-2.png";
import nandroloneVial from "../../assets/landing-reference/Product-image-3.png";
import testosteroneVial from "../../assets/landing-reference/Product-image-4.png";
import sermorelinVial from "../../assets/landing-reference/Product-image-5.png";
import glutathioneVial from "../../assets/landing-reference/Product-image-6.png";
import pharmacistHero from "../../assets/landing-editorial/pharmacist-quality-hero.png";

import "./LandingNotion.css";

// Version 20 — Notion style (.slrx-v-notion)
// Inspired by notion.com: warm paper-white canvas (#FFFFFF), warm stone surfaces (#F6F5F4),
// deep ink (#191919), Notion Cobalt (#0075DE), selective Newsreader serif editorial accents,
// whimsical 1.75px black-ink spot illustrations, pastel Notion property pills & callout blocks,
// an interactive Notion-style clinical prescribing workspace in the hero (with live state licensing
// from raycast-network.json and quick "/" block switchers), a 4-view database switcher,
// a Notion-style "Consolidate 17 pharmacy portals" interactive checklist, a 503A vs 503B decision guide,
// clinic playbook templates, nationwide coverage, and authentic Notion toggle-block FAQs.

const navLinks = [
  { label: "Workspace", href: "#workspace-views" },
  { label: "503A & 503B", href: "#lanes" },
  { label: "Specialties", href: "#playbooks" },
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

const stateNames: Record<string, string> = {
  TX: "Texas",
  FL: "Florida",
  CA: "California",
  NY: "New York",
  AZ: "Arizona",
  CO: "Colorado",
  WA: "Washington",
  IL: "Illinois",
  GA: "Georgia",
  NC: "North Carolina",
};

const featuredStates = ["TX", "FL", "CA", "NY", "AZ", "CO", "WA", "IL"] as const;

type HeroTab = "prescribe" | "stock" | "licensing" | "tracking";
type PayMode = "patient" | "clinic";
type DatabaseView = "catalog" | "checkout" | "board" | "roles";
type LaneScenario = "patient" | "office";

type SampleFormulation = {
  id: string;
  name: string;
  strength: string;
  form: string;
  pathway: "503A" | "503B";
  category: string;
  vial: string;
  tagTone: "blue" | "amber" | "mint" | "plum" | "rose";
  cadence: string;
  notes: string;
};

// Sample catalog rows for the mock-ups. Names come from the ScriptLinkRx product list;
// no prices are shown anywhere.
const sampleFormulations: SampleFormulation[] = [
  {
    id: "nad-inj",
    name: "NAD+ Injection",
    strength: "200 mg/mL",
    form: "Injectable vial",
    pathway: "503A",
    category: "General Health & Wellness",
    vial: nadVial,
    tagTone: "blue",
    cadence: "Patient-specific prescription",
    notes: "Prescribed for one named patient and filled by a 503A pharmacy licensed in the patient’s state.",
  },
  {
    id: "glutathione",
    name: "Glutathione",
    strength: "200 mg/mL",
    form: "Injectable vial",
    pathway: "503A",
    category: "General Health & Wellness",
    vial: glutathioneVial,
    tagTone: "plum",
    cadence: "Patient-specific prescription",
    notes: "Prescribed for one named patient and filled by a 503A pharmacy licensed in the patient’s state.",
  },
  {
    id: "sermorelin",
    name: "Sermorelin",
    strength: "Multi-dose vial",
    form: "Injectable",
    pathway: "503A",
    category: "General Health & Wellness",
    vial: sermorelinVial,
    tagTone: "mint",
    cadence: "Patient-specific prescription",
    notes: "Prescribed for one named patient and filled by a 503A pharmacy licensed in the patient’s state.",
  },
  {
    id: "tri-mix",
    name: "Tri-Mix",
    strength: "Multi-dose vial",
    form: "Injectable",
    pathway: "503A",
    category: "Sexual Health",
    vial: triMixVial,
    tagTone: "rose",
    cadence: "Patient-specific prescription",
    notes: "Prescribed for one named patient and filled by a 503A pharmacy licensed in the patient’s state.",
  },
  {
    id: "test-cyp-503b",
    name: "Testosterone Cypionate",
    strength: "200 mg/mL",
    form: "Office-use vial",
    pathway: "503B",
    category: "Hormone Therapy",
    vial: testosteroneVial,
    tagTone: "amber",
    cadence: "Office use · 503B facility",
    notes: "Ordered for the practice from an FDA-registered 503B outsourcing facility, after enrolling with that facility.",
  },
  {
    id: "nandrolone-503b",
    name: "Nandrolone Decanoate",
    strength: "200 mg/mL",
    form: "Office-use vial",
    pathway: "503B",
    category: "Hormone Therapy",
    vial: nandroloneVial,
    tagTone: "amber",
    cadence: "Office use · 503B facility",
    notes: "Ordered for the practice from an FDA-registered 503B outsourcing facility, after enrolling with that facility.",
  },
];

type OrderStage = "Pharmacy review" | "Compounding" | "Shipped" | "Delivered";

const orderStages: OrderStage[] = ["Pharmacy review", "Compounding", "Shipped", "Delivered"];

const stageTone: Record<OrderStage, string> = {
  "Pharmacy review": "nt-tag-plum",
  Compounding: "nt-tag-amber",
  Shipped: "nt-tag-blue",
  Delivered: "nt-tag-mint",
};

type SampleOrder = {
  id: string;
  code: string;
  patientOrClinic: string;
  formula: string;
  pathway: "503A" | "503B";
  state: string;
  pharmacy: string;
  stage: OrderStage;
  payMode: "Patient payment link" | "Pay-by-clinic";
  eta: string;
};

// Sample orders: fictional, shown only to illustrate the order list.
const sampleOrders: SampleOrder[] = [
  {
    id: "ord-1",
    code: "SMPL-104",
    patientOrClinic: "Sample patient A",
    formula: "NAD+ Injection",
    pathway: "503A",
    state: "TX",
    pharmacy: "503A partner pharmacy",
    stage: "Shipped",
    payMode: "Patient payment link",
    eta: "Live tracking on",
  },
  {
    id: "ord-2",
    code: "SMPL-103",
    patientOrClinic: "Sample patient B",
    formula: "Glutathione",
    pathway: "503A",
    state: "FL",
    pharmacy: "503A partner pharmacy",
    stage: "Compounding",
    payMode: "Patient payment link",
    eta: "Being compounded",
  },
  {
    id: "ord-3",
    code: "SMPL-102",
    patientOrClinic: "Sample clinic · office use",
    formula: "Testosterone Cypionate",
    pathway: "503B",
    state: "AZ",
    pharmacy: "503B outsourcing facility",
    stage: "Pharmacy review",
    payMode: "Pay-by-clinic",
    eta: "With the facility",
  },
  {
    id: "ord-4",
    code: "SMPL-101",
    patientOrClinic: "Sample patient C",
    formula: "Sermorelin",
    pathway: "503A",
    state: "CA",
    pharmacy: "503A partner pharmacy",
    stage: "Delivered",
    payMode: "Pay-by-clinic",
    eta: "Refill reminder set",
  },
];

const legacyToolStack = [
  {
    id: "portals",
    label: "17 pharmacy logins",
    pain: "A separate portal, password and order form for every pharmacy.",
    replacedBy: "One login and one catalog",
  },
  {
    id: "licensing",
    label: "State-licensing look-ups",
    pain: "Checking by hand which pharmacy can ship to each patient’s state.",
    replacedBy: "A catalog filtered by the patient’s state",
  },
  {
    id: "fax",
    label: "Paperwork and faxes",
    pain: "Orders written out on forms and faxed, pharmacy by pharmacy.",
    replacedBy: "Orders submitted in clicks, in under a minute",
  },
  {
    id: "billing",
    label: "A payment set-up per vendor",
    pain: "Different billing arrangements to reconcile for every pharmacy.",
    replacedBy: "Pay-by-clinic or a secure patient payment link",
  },
  {
    id: "tracking",
    label: "Tracking updates in scattered emails",
    pain: "Order status lives in a different inbox thread for every pharmacy.",
    replacedBy: "One order list with live tracking and refill reminders",
  },
];

const fiveSteps = [
  { title: "Spot the need", note: "Find the product in one catalog." },
  { title: "Submit in clicks", note: "Under a minute. No paperwork, no faxes." },
  { title: "The pharmacy compounds it", note: "A licensed partner pharmacy fills the order." },
  { title: "Track every mile", note: "Review, compounding and shipment in one list." },
  { title: "Follow-up handled", note: "Delivery confirmations and refill reminders go out automatically." },
];

type PlaybookId = "hormone" | "weight" | "sexual" | "hairskin" | "wellness";

const playbooks: {
  id: PlaybookId;
  tab: string;
  title: string;
  summary: string;
  image: string;
  laneMix: string;
  practices: string;
  formulas: string[];
  workflowBullets: string[];
}[] = [
  {
    id: "hormone",
    tab: "Hormone Therapy",
    title: "Hormone therapy, in two clearly separate lanes",
    summary:
      "Send patient-specific prescriptions to 503A pharmacies and order office-use products from 503B facilities, each with its own cart and its own records.",
    image: landingAsset("hormone_therapy.png"),
    laneMix: "503A patient prescriptions · 503B office use",
    practices: "Men’s health practices, clinics, telehealth",
    formulas: ["Testosterone Cypionate", "Nandrolone Decanoate"],
    workflowBullets: [
      "Controlled substances: for prescribers with a DEA registration, sent from the prescriber’s own e-prescribing software",
      "Refill reminders go out automatically",
      "Rx records and order history kept per patient and per business",
    ],
  },
  {
    id: "weight",
    tab: "Weight Management",
    title: "Weight management programs across state lines",
    summary:
      "Pick the patient’s state and the catalog shows only products from pharmacies licensed to ship there, so the order starts with a pharmacy that can fill it.",
    image: landingAsset("weight_management.png"),
    laneMix: "503A patient prescriptions",
    practices: "Clinics, med spas, telehealth companies",
    formulas: [],
    workflowBullets: [
      "Each pharmacy’s price is shown before the order is placed",
      "Pay-by-clinic, or send the patient a secure payment link",
      "Pharmacy review, compounding and shipment tracked in one list",
    ],
  },
  {
    id: "sexual",
    tab: "Sexual Health",
    title: "Sexual health prescriptions without the fax machine",
    summary:
      "A licensed prescriber signs, the order goes to a licensed partner pharmacy, and the patient gets a delivery confirmation when it arrives.",
    image: landingAsset("sexual_health.png"),
    laneMix: "503A patient prescriptions",
    practices: "Men’s health practices, telehealth companies",
    formulas: ["Tri-Mix"],
    workflowBullets: [
      "Submitted in clicks, in under a minute",
      "Live tracking from pharmacy review to shipment",
      "Directions and Rx records retained per patient",
    ],
  },
  {
    id: "hairskin",
    tab: "Hair & Skin",
    title: "Hair and skin compounds from one catalog",
    summary:
      "Browse hair and skin products across partner pharmacies in one place instead of keeping a separate portal open for each one.",
    image: landingAsset("hair_skin.png"),
    laneMix: "503A patient prescriptions",
    practices: "Med spas, clinics, telehealth companies",
    formulas: [],
    workflowBullets: [
      "One login in place of one per pharmacy",
      "Pay-by-clinic, or send the patient a secure payment link",
      "Refill reminders go out automatically",
    ],
  },
  {
    id: "wellness",
    tab: "General Health & Wellness",
    title: "Wellness products for patients and for the practice",
    summary:
      "Order patient-specific prescriptions and, after enrolling with a 503B facility, office-use products for the practice, from the same account.",
    image: landingAsset("general_health.png"),
    laneMix: "503A patient prescriptions · 503B office use",
    practices: "Clinics, med spas, telehealth companies",
    formulas: ["NAD+ Injection", "Glutathione", "Sermorelin"],
    workflowBullets: [
      "5,000+ product SKUs across 17 partner pharmacies",
      "Separate carts and records for 503A and 503B",
      "Clinical notes, receipts and order history kept for audit",
    ],
  },
];

const notionFaqs = [
  {
    q: "Is ScriptLinkRx a compounding pharmacy?",
    a: "No. ScriptLinkRx is a compounding medications ordering platform. It is not a pharmacy and not a prescriber: it does not compound, dispense or ship. Orders are filled by independently licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities.",
  },
  {
    q: "What is the difference between 503A and 503B ordering?",
    a: "503A is for patient-specific prescriptions written for one named patient. 503B is for office-use products ordered for the practice, after enrolling with that facility. ScriptLinkRx keeps the two in separate carts with separate records.",
  },
  {
    q: "How does state-license filtering work?",
    a: "The catalog only shows products from pharmacies licensed to ship to the patient’s state. Partner pharmacies are licensed across all 50 states and DC.",
  },
  {
    q: "Can patients pay directly, or does the clinic pay?",
    a: "Either. Choose pay-by-clinic, or send the patient a secure payment link. Each pharmacy’s price is shown before the order is placed.",
  },
  {
    q: "How many pharmacies and products can my clinic access?",
    a: "One account reaches 17 partner pharmacies and 5,000+ product SKUs across hormone therapy, weight management, sexual health, hair and skin, and general health and wellness.",
  },
  {
    q: "Are compounded medications FDA-approved?",
    a: "No. Compounded medications are not FDA-approved. Partner pharmacies are responsible for their own compliance, and a licensed prescriber signs every prescription.",
  },
  {
    q: "Does ScriptLinkRx support controlled substances?",
    a: "Yes, for prescribers with a DEA registration. Controlled-substance prescriptions are sent from the prescriber’s own e-prescribing software.",
  },
  {
    q: "What records does ScriptLinkRx keep?",
    a: "Directions, reason to compound, clinical notes, Rx records, receipts and order history are retained per patient and per business, for audit and board inquiries.",
  },
];

/* ───────────────────────────────────────────────────────────────
   Hand-crafted Notion-style editorial ink illustrations (1.75px)
   Minimalist, human, calm monochrome line-art — zero clutter.
   ─────────────────────────────────────────────────────────────── */

function NotionHeroCharacters() {
  return (
    <svg
      className="nt-hero-doodle"
      viewBox="0 0 260 72"
      fill="none"
      aria-hidden="true"
    >
      {/* Left peeking clinician with stethoscope */}
      <g stroke="#191919" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26 70c2-15 11-22 24-22s22 7 24 22" fill="#FFFFFF" />
        <circle cx="50" cy="30" r="14" fill="#FFFFFF" />
        {/* Hair tuft */}
        <path d="M37 26c2-9 10-14 19-12 6 1 9 6 8 11-6-3-16-4-27 1z" fill="#191919" />
        {/* Friendly eyes & smile */}
        <circle cx="45.5" cy="30" r="1.2" fill="#191919" stroke="none" />
        <circle cx="54.5" cy="30" r="1.2" fill="#191919" stroke="none" />
        <path d="M46.5 35.5c2 2 5 2 7 0" />
        {/* Stethoscope */}
        <path d="M40 49c0 8 4 12 10 12s10-4 10-12" />
        <circle cx="60" cy="60" r="3" fill="#E7F3F8" />
        {/* Peeking hands on top edge of workspace */}
        <path d="M22 68c0-4 6-5 8-1M78 68c0-4-6-5-8-1" fill="#FFFFFF" />
      </g>

      {/* Center floating Rx block & vial */}
      <g stroke="#191919" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="102" y="14" width="56" height="44" rx="8" fill="#FBF3DB" />
        <path d="M112 27h24M112 35h34M112 43h18" />
        <circle cx="146" cy="45" r="7" fill="#FFFFFF" />
        <path d="M143 45l2 2 4-4" stroke="#0075DE" strokeWidth="2" />
        {/* Spark accents */}
        <path d="M93 20l-4-3M168 18l4-3M130 6v4" stroke="#787774" strokeWidth="1.5" />
      </g>

      {/* Right peeking pharmacist holding a vial */}
      <g stroke="#191919" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M186 70c2-15 11-22 24-22s22 7 24 22" fill="#FFFFFF" />
        <circle cx="210" cy="30" r="14" fill="#FFFFFF" />
        {/* Glasses */}
        <rect x="200" y="26.5" width="8" height="6" rx="2.5" fill="#FFFFFF" />
        <rect x="212" y="26.5" width="8" height="6" rx="2.5" fill="#FFFFFF" />
        <path d="M208 29.5h4" />
        {/* Hair bun */}
        <circle cx="222" cy="17" r="5" fill="#191919" />
        <path d="M197 25c3-9 13-13 24-9" fill="#191919" />
        <path d="M207 36.5c2 1.6 4.5 1.6 6.5 0" />
        {/* Small vial held up */}
        <rect x="236" y="34" width="12" height="22" rx="3" fill="#EDF3EC" />
        <path d="M238 34v-4h8v4M236 44h12" />
        <path d="M182 68c0-4 6-5 8-1M238 68c0-4-6-5-8-1" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

function NotionBlocksDoodle() {
  return (
    <svg className="nt-spot-doodle" viewBox="0 0 96 64" fill="none" aria-hidden="true">
      <g stroke="#191919" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="30" width="26" height="26" rx="5" fill="#E7F3F8" />
        <rect x="38" y="30" width="26" height="26" rx="5" fill="#FBF3DB" />
        <rect x="23" y="8" width="26" height="22" rx="5" fill="#FFFFFF" />
        <path d="M31 19h10M16 43h10M46 43h10" />
        <path d="M72 22c6 0 12 4 14 12" strokeDasharray="3 4" />
        <path d="M82 32l4 3 2-5" />
      </g>
    </svg>
  );
}

function NotionCtaDoodle() {
  return (
    <svg className="nt-cta-doodle" viewBox="0 0 180 64" fill="none" aria-hidden="true">
      <g stroke="#191919" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {/* Paper plane / prescription flying to mailbox */}
        <path d="M18 36l38-16-14 34-6-13-18-5z" fill="#E7F3F8" />
        <path d="M56 20L36 41" />
        <path d="M64 38c14 4 28-6 40-2" strokeDasharray="3 4" stroke="#787774" />
        {/* Clinic door / box */}
        <rect x="114" y="18" width="46" height="36" rx="6" fill="#FFFFFF" />
        <path d="M114 29h46M137 29v25" />
        <path d="M132 18l5-8 5 8" fill="#FBF3DB" />
        <circle cx="149" cy="41" r="4" fill="#EDF3EC" />
      </g>
    </svg>
  );
}

export function NotionLanding({
  version,
  onVersionChange,
}: {
  version: LandingVersion;
  onVersionChange: (version: LandingVersion) => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Interactive Notion Workspace State
  const [heroTab, setHeroTab] = useState<HeroTab>("prescribe");
  const [selectedState, setSelectedState] = useState<(typeof featuredStates)[number]>("TX");
  const [selectedFormulaId, setSelectedFormulaId] = useState<string>(sampleFormulations[0].id);
  const [payMode, setPayMode] = useState<PayMode>("patient");
  const [workspaceQuery, setWorkspaceQuery] = useState("");

  // Section 2: "One Order, Four Views" Database Switcher
  const [dbView, setDbView] = useState<DatabaseView>("catalog");
  const [selectedOrderId, setSelectedOrderId] = useState<string>(sampleOrders[0].id);

  // Section 3: Stack Consolidation Checklist (Notion signature pattern!)
  const [checkedLegacy, setCheckedLegacy] = useState<Record<string, boolean>>({
    portals: true,
    licensing: true,
    fax: true,
    billing: true,
    tracking: false,
  });

  // Section 4: 503A vs 503B Decision Guide
  const [laneScenario, setLaneScenario] = useState<LaneScenario>("patient");

  // Section 5: Clinic Playbooks Gallery
  const [activePlaybook, setActivePlaybook] = useState<PlaybookId>("hormone");

  // Section 7: Notion Toggle-Block FAQ
  const [openFaq, setOpenFaq] = useState<number[]>([0, 1]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const licensedPharmacies = useMemo(() => {
    const map = networkData.states as Record<string, string[]>;
    return map[selectedState] ?? [];
  }, [selectedState]);

  const filteredFormulations = useMemo(() => {
    const q = workspaceQuery.trim().toLowerCase();
    return sampleFormulations.filter((item) => {
      if (heroTab === "prescribe" && item.pathway !== "503A") return false;
      if (heroTab === "stock" && item.pathway !== "503B") return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.form.toLowerCase().includes(q)
      );
    });
  }, [heroTab, workspaceQuery]);

  const activeFormula = useMemo(() => {
    return (
      filteredFormulations.find((item) => item.id === selectedFormulaId) ??
      filteredFormulations[0] ??
      sampleFormulations[0]
    );
  }, [filteredFormulations, selectedFormulaId]);

  const activeOrder = useMemo(
    () => sampleOrders.find((order) => order.id === selectedOrderId) ?? sampleOrders[0],
    [selectedOrderId]
  );

  const consolidatedCount = Object.values(checkedLegacy).filter(Boolean).length;
  const currentPlaybook = playbooks.find((item) => item.id === activePlaybook) ?? playbooks[0];

  function toggleLegacyItem(id: string) {
    setCheckedLegacy((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleFaqItem(index: number) {
    setOpenFaq((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  }

  function switchHeroTab(tab: HeroTab) {
    setHeroTab(tab);
    if (tab === "prescribe") {
      setSelectedFormulaId("nad-inj");
    } else if (tab === "stock") {
      setSelectedFormulaId("test-cyp-503b");
    }
  }

  return (
    <div className="nt-root">
      {/* ─── Sticky Notion-Minimalist Header ─── */}
      <header className="nt-header">
        <div className="nt-header-inner">
          <div className="nt-header-left">
            <a href="#hero" className="nt-brand" aria-label="ScriptLinkRx home">
              <img
                src={landingAsset("new_logo.svg")}
                alt=""
                className="nt-brand-mark"
                width={26}
                height={26}
              />
              <span className="nt-brand-name">ScriptLinkRx</span>
            </a>
            <nav className="nt-nav" aria-label="Primary navigation">
              {navLinks.map((item) => (
                <a key={item.label} href={item.href} className="nt-nav-link">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="nt-header-right">
            <VersionMenu value={version} onChange={onVersionChange} />
            <a href="?view=login" className="nt-btn nt-btn-ghost nt-hide-sm">
              Log in
            </a>
            <a href="?view=request-demo" className="nt-btn nt-btn-ghost nt-hide-md">
              Request a demo
            </a>
            <a href="?view=register" className="nt-btn nt-btn-primary nt-hide-xs">
              Get started
            </a>
            <button
              type="button"
              className="nt-mobile-toggle"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="nt-mobile-drawer" role="dialog" aria-label="Mobile menu">
            <nav className="nt-mobile-nav">
              {navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="nt-mobile-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="nt-mobile-actions">
              <a
                href="?view=register"
                className="nt-btn nt-btn-primary nt-btn-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get started
              </a>
              <a
                href="?view=request-demo"
                className="nt-btn nt-btn-outline nt-btn-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Request a demo
              </a>
              <a
                href="?view=login"
                className="nt-btn nt-btn-ghost nt-btn-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Log in
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ─── Section 1: Hero + Interactive Notion Clinical Workspace ─── */}
      <section id="hero" className="nt-hero">
        <div className="nt-container">
          <div className="nt-hero-copy">
            <div className="nt-hero-eyebrow">
              <span className="nt-pill nt-pill-blue">503A &amp; 503B Network</span>
              <span className="nt-eyebrow-sep" aria-hidden="true">·</span>
              <span>17 partner pharmacies, licensed in all 50 states &amp; DC</span>
            </div>

            <h1 className="nt-hero-title">
              One workspace for{" "}
              <span className="nt-highlight-word">every</span>{" "}
              <span className="nt-nowrap">compounding pharmacy.</span>
            </h1>

            <p className="nt-hero-sub">
              Order from 17 licensed 503A and 503B pharmacies with one login. The catalog
              shows only what can ship to your patient’s state, and every order is tracked
              in one list.
            </p>

            <div className="nt-hero-actions">
              <a href="?view=register" className="nt-btn nt-btn-primary nt-btn-lg">
                Get started
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="?view=request-demo" className="nt-btn nt-btn-soft nt-btn-lg">
                Request a demo
              </a>
              <a href="?view=sales-catalog" className="nt-link-inline">
                Browse catalog
                <ChevronRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Whimsical Notion characters peeking above the live workspace frame */}
          <div className="nt-workspace-wrap">
            <NotionHeroCharacters />

            {/* Interactive Notion-Style Clinical Workspace */}
            <div
              className="nt-workspace"
              role="region"
              aria-label="Interactive ScriptLinkRx clinical workspace preview"
            >
              {/* Left Sidebar */}
              <aside className="nt-ws-sidebar" aria-label="Workspace pages">
                <div className="nt-ws-brand-row">
                  <span className="nt-ws-avatar" aria-hidden="true">S</span>
                  <div>
                    <strong>Sample Clinic</strong>
                    <span>Illustrative workspace</span>
                  </div>
                </div>

                <div className="nt-ws-search">
                  <Search size={13} aria-hidden="true" />
                  <input
                    type="search"
                    value={workspaceQuery}
                    onChange={(e) => {
                      setWorkspaceQuery(e.target.value);
                      if (heroTab === "licensing" || heroTab === "tracking") {
                        setHeroTab("prescribe");
                      }
                    }}
                    placeholder="Filter products…"
                    aria-label="Filter sample products"
                  />
                </div>

                <div className="nt-ws-nav-group">
                  <p className="nt-ws-group-label">Ordering</p>
                  <button
                    type="button"
                    className={`nt-ws-nav-item ${heroTab === "prescribe" ? "is-active" : ""}`}
                    onClick={() => switchHeroTab("prescribe")}
                  >
                    <Stethoscope size={14} aria-hidden="true" />
                    <span>503A Patient Rx</span>
                    <span className="nt-ws-badge">4</span>
                  </button>
                  <button
                    type="button"
                    className={`nt-ws-nav-item ${heroTab === "stock" ? "is-active" : ""}`}
                    onClick={() => switchHeroTab("stock")}
                  >
                    <Building2 size={14} aria-hidden="true" />
                    <span>503B Office Use</span>
                    <span className="nt-ws-badge">2</span>
                  </button>
                  <button
                    type="button"
                    className={`nt-ws-nav-item ${heroTab === "licensing" ? "is-active" : ""}`}
                    onClick={() => switchHeroTab("licensing")}
                  >
                    <MapPin size={14} aria-hidden="true" />
                    <span>State Licensing</span>
                    <span className="nt-ws-badge">{licensedPharmacies.length}</span>
                  </button>
                  <button
                    type="button"
                    className={`nt-ws-nav-item ${heroTab === "tracking" ? "is-active" : ""}`}
                    onClick={() => switchHeroTab("tracking")}
                  >
                    <Truck size={14} aria-hidden="true" />
                    <span>Orders</span>
                    <span className="nt-ws-badge">4</span>
                  </button>
                </div>

                <div className="nt-ws-nav-group nt-ws-state-box">
                  <label className="nt-ws-group-label" htmlFor="nt-hero-state">
                    Patient State Filter
                  </label>
                  <select
                    id="nt-hero-state"
                    className="nt-ws-select"
                    value={selectedState}
                    onChange={(e) =>
                      setSelectedState(e.target.value as (typeof featuredStates)[number])
                    }
                  >
                    {featuredStates.map((code) => (
                      <option key={code} value={code}>
                        {code} — {stateNames[code]}
                      </option>
                    ))}
                  </select>
                  <p className="nt-ws-license-note">
                    <strong>{licensedPharmacies.length} pharmacies</strong> licensed in{" "}
                    {stateNames[selectedState]}
                  </p>
                </div>

                <div className="nt-ws-illustrative-note">
                  Illustrative preview. Sample records only.
                </div>
              </aside>

              {/* Main Notion Page Canvas */}
              <div className="nt-ws-canvas">
                {/* Breadcrumb / Top Bar */}
                <div className="nt-ws-topbar">
                  <div className="nt-ws-breadcrumb">
                    <span>Clinic Workspace</span>
                    <span aria-hidden="true">/</span>
                    <strong>
                      {heroTab === "prescribe" && "503A Patient Prescriptions"}
                      {heroTab === "stock" && "503B Office Use"}
                      {heroTab === "licensing" && `Licensed Partners in ${stateNames[selectedState]}`}
                      {heroTab === "tracking" && "Orders"}
                    </strong>
                  </div>
                  <div className="nt-ws-slash-bar" role="tablist" aria-label="Quick workspace blocks">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={heroTab === "prescribe"}
                      className={`nt-slash-chip ${heroTab === "prescribe" ? "is-active" : ""}`}
                      onClick={() => switchHeroTab("prescribe")}
                    >
                      /503A Rx
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={heroTab === "stock"}
                      className={`nt-slash-chip ${heroTab === "stock" ? "is-active" : ""}`}
                      onClick={() => switchHeroTab("stock")}
                    >
                      /503B Office
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={heroTab === "licensing"}
                      className={`nt-slash-chip ${heroTab === "licensing" ? "is-active" : ""}`}
                      onClick={() => switchHeroTab("licensing")}
                    >
                      /State Check
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={heroTab === "tracking"}
                      className={`nt-slash-chip ${heroTab === "tracking" ? "is-active" : ""}`}
                      onClick={() => switchHeroTab("tracking")}
                    >
                      /Track Order
                    </button>
                  </div>
                </div>

                {/* Canvas Body */}
                {(heroTab === "prescribe" || heroTab === "stock") && (
                  <div className="nt-ws-body nt-ws-split">
                    {/* Left: Formula List Block */}
                    <div className="nt-ws-list-col">
                      <div className="nt-ws-page-head">
                        <span className="nt-ws-page-icon" aria-hidden="true">
                          {heroTab === "prescribe" ? <Stethoscope size={20} /> : <Building2 size={20} />}
                        </span>
                        <div>
                          <h2>
                            {heroTab === "prescribe"
                              ? "Patient prescriptions (503A)"
                              : "Office-use products (503B)"}
                          </h2>
                          <p>
                            Patient state: <strong>{stateNames[selectedState]}</strong> ·{" "}
                            {licensedPharmacies.length} licensed pharmacies
                          </p>
                        </div>
                      </div>

                      {/* Quick state chips inside canvas for effortless clicking */}
                      <div className="nt-state-pills" role="group" aria-label="Quick state selector">
                        {featuredStates.slice(0, 6).map((code) => (
                          <button
                            key={code}
                            type="button"
                            className={`nt-state-pill ${selectedState === code ? "is-active" : ""}`}
                            onClick={() => setSelectedState(code)}
                          >
                            {code}
                          </button>
                        ))}
                      </div>

                      <div className="nt-formula-list">
                        {filteredFormulations.length === 0 ? (
                          <div className="nt-empty-callout">
                            No sample products match “{workspaceQuery}”. Clear the filter to see all.
                          </div>
                        ) : (
                          filteredFormulations.map((item) => {
                            const selected = item.id === activeFormula.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`nt-formula-row ${selected ? "is-selected" : ""}`}
                                onClick={() => setSelectedFormulaId(item.id)}
                              >
                                <img
                                  src={item.vial}
                                  alt=""
                                  className="nt-formula-thumb"
                                  width={33}
                                  height={44}
                                />
                                <div className="nt-formula-meta">
                                  <strong>{item.name}</strong>
                                  <span>
                                    {item.strength} · {item.form}
                                  </span>
                                </div>
                                <span className={`nt-tag nt-tag-${item.tagTone}`}>
                                  {item.pathway}
                                </span>
                              </button>
                            );
                          })
                        )}
                      </div>

                      <div className="nt-callout nt-callout-warm nt-ws-list-note">
                        <ShieldCheck size={16} aria-hidden="true" />
                        <p>
                          Only products from pharmacies licensed to ship to{" "}
                          {stateNames[selectedState]} are shown.
                        </p>
                      </div>
                    </div>

                    {/* Right: Notion-Style Side Peek Order Card */}
                    <div className="nt-ws-peek">
                      <div className="nt-peek-stage">
                        <span className={`nt-tag nt-tag-${activeFormula.tagTone}`}>
                          {activeFormula.pathway} · {activeFormula.category}
                        </span>
                        <img
                          src={activeFormula.vial}
                          alt={activeFormula.name}
                          className="nt-peek-vial"
                        />
                      </div>

                      <div className="nt-peek-details">
                        <h3>{activeFormula.name}</h3>
                        <p className="nt-peek-sub">{activeFormula.cadence}</p>

                        <dl className="nt-prop-table">
                          <div>
                            <dt>Strength</dt>
                            <dd>{activeFormula.strength}</dd>
                          </div>
                          <div>
                            <dt>Patient state</dt>
                            <dd>
                              <span className="nt-tag nt-tag-mint">
                                {selectedState} · {licensedPharmacies.length} licensed
                              </span>
                            </dd>
                          </div>
                          <div>
                            <dt>Price</dt>
                            <dd>Shown per pharmacy before you order</dd>
                          </div>
                          <div>
                            <dt>Cart</dt>
                            <dd>Separate {activeFormula.pathway} cart</dd>
                          </div>
                        </dl>

                        <div className="nt-pay-switcher">
                          <span className="nt-pay-label">Payment</span>
                          <div className="nt-pay-pills">
                            <button
                              type="button"
                              className={payMode === "patient" ? "is-active" : ""}
                              onClick={() => setPayMode("patient")}
                            >
                              Patient link
                            </button>
                            <button
                              type="button"
                              className={payMode === "clinic" ? "is-active" : ""}
                              onClick={() => setPayMode("clinic")}
                            >
                              Pay-by-clinic
                            </button>
                          </div>
                        </div>

                        <div className="nt-callout nt-callout-blue">
                          <Sparkles size={15} aria-hidden="true" />
                          <p>
                            {payMode === "patient"
                              ? "The patient receives a secure payment link for this order."
                              : "The clinic pays for this order directly."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {heroTab === "licensing" && (
                  <div className="nt-ws-body">
                    <div className="nt-ws-page-head">
                      <span className="nt-ws-page-icon" aria-hidden="true">
                        <MapPin size={20} />
                      </span>
                      <div>
                        <h2>Licensed pharmacies in {stateNames[selectedState]}</h2>
                        <p>
                          Directory snapshot ({networkData.directoryAsOf}) ·{" "}
                          <strong>{licensedPharmacies.length}</strong> partner pharmacies licensed here.
                        </p>
                      </div>
                    </div>

                    <div className="nt-state-pills" role="group" aria-label="Choose state to inspect">
                      {featuredStates.map((code) => (
                        <button
                          key={code}
                          type="button"
                          className={`nt-state-pill ${selectedState === code ? "is-active" : ""}`}
                          onClick={() => setSelectedState(code)}
                        >
                          {code} · {stateNames[code]}
                        </button>
                      ))}
                    </div>

                    <div className="nt-license-grid">
                      {licensedPharmacies.map((pharmacy) => (
                        <div key={pharmacy} className="nt-license-chip">
                          <Check size={14} aria-hidden="true" />
                          <span>{pharmacy}</span>
                        </div>
                      ))}
                    </div>

                    <div className="nt-callout nt-callout-warm">
                      <ShieldCheck size={16} aria-hidden="true" />
                      <p>
                        The catalog only shows products from pharmacies licensed to ship to the
                        patient’s state.
                      </p>
                    </div>
                  </div>
                )}

                {heroTab === "tracking" && (
                  <div className="nt-ws-body">
                    <div className="nt-ws-page-head">
                      <span className="nt-ws-page-icon" aria-hidden="true">
                        <Truck size={20} />
                      </span>
                      <div>
                        <h2>Orders</h2>
                        <p>Pharmacy review, compounding and shipment in one list. Sample orders.</p>
                      </div>
                    </div>

                    <div className="nt-track-table" role="table" aria-label="Sample order tracking">
                      <div className="nt-track-row nt-track-head" role="row">
                        <span role="columnheader">Order</span>
                        <span role="columnheader">Product</span>
                        <span role="columnheader">Pharmacy</span>
                        <span role="columnheader">Stage</span>
                        <span role="columnheader">Status note</span>
                      </div>
                      {sampleOrders.map((ord) => (
                        <div key={ord.id} className="nt-track-row" role="row">
                          <span role="cell" className="nt-mono">
                            {ord.code}
                          </span>
                          <span role="cell">
                            <strong>{ord.formula}</strong>
                            <small>{ord.patientOrClinic}</small>
                          </span>
                          <span role="cell">{ord.pharmacy}</span>
                          <span role="cell">
                            <span className={`nt-tag ${stageTone[ord.stage]}`}>{ord.stage}</span>
                          </span>
                          <span role="cell" className="nt-muted-cell">
                            {ord.eta}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Partner proof: full-colour logo row + four headline figures ─── */}
      <section className="nt-proof" aria-labelledby="nt-proof-heading">
        <div className="nt-container">
          <p id="nt-proof-heading" className="nt-proof-label">
            One account. 17 independently licensed partner pharmacies.
          </p>
          <ul className="nt-logo-grid" aria-label="Partner pharmacies">
            {partnerLogos.map((partner) => (
              <li key={partner.name} className="nt-logo-tile">
                <img src={partner.image} alt="" loading="lazy" />
                <span>{partner.name}</span>
              </li>
            ))}
          </ul>
          <p className="nt-proof-disclaimer">
            12 of 17 partners shown. Logos and trademarks are the property of their respective owners.
          </p>

          <dl className="nt-metrics-strip">
            <div className="nt-metric-card">
              <dd>17</dd>
              <dt>Partner pharmacies</dt>
            </div>
            <div className="nt-metric-card">
              <dd>5,000+</dd>
              <dt>Product SKUs</dt>
            </div>
            <div className="nt-metric-card">
              <dd>1,250+</dd>
              <dt>Clinics</dt>
            </div>
            <div className="nt-metric-card">
              <dd>50 + DC</dd>
              <dt>States licensed</dt>
            </div>
          </dl>
        </div>
      </section>

      {/* ─── Section 2: "One Order, Four Views" (Notion Database Metaphor for Product Explanation) ─── */}
      <section id="workspace-views" className="nt-section">
        <div className="nt-container">
          <div className="nt-section-head nt-section-head-split">
            <div>
              <span className="nt-kicker">How ScriptLinkRx works</span>
              <h2 className="nt-h2">
                One clinical workspace.{" "}
                <span className="nt-serif-accent">Four calm views.</span>
              </h2>
              <p className="nt-lead">
                Catalog, checkout, tracking and responsibilities sit side by side, instead of
                being scattered across 17 portals and inboxes.
              </p>
            </div>
            <NotionBlocksDoodle />
          </div>

          {/* Notion-Style Database View Tabs */}
          <div className="nt-db-shell">
            <div className="nt-db-tabs" role="tablist" aria-label="Product capability views">
              <button
                type="button"
                role="tab"
                aria-selected={dbView === "catalog"}
                className={`nt-db-tab ${dbView === "catalog" ? "is-active" : ""}`}
                onClick={() => setDbView("catalog")}
              >
                <LayoutGrid size={15} aria-hidden="true" />
                <span>Catalog</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dbView === "checkout"}
                className={`nt-db-tab ${dbView === "checkout" ? "is-active" : ""}`}
                onClick={() => setDbView("checkout")}
              >
                <CreditCard size={15} aria-hidden="true" />
                <span>Checkout</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dbView === "board"}
                className={`nt-db-tab ${dbView === "board" ? "is-active" : ""}`}
                onClick={() => setDbView("board")}
              >
                <Truck size={15} aria-hidden="true" />
                <span>Order board</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={dbView === "roles"}
                className={`nt-db-tab ${dbView === "roles" ? "is-active" : ""}`}
                onClick={() => setDbView("roles")}
              >
                <ShieldCheck size={15} aria-hidden="true" />
                <span>Who does what</span>
              </button>
            </div>

            <div className="nt-db-panel">
              {dbView === "catalog" && (
                <div className="nt-db-catalog">
                  <div className="nt-db-intro">
                    <h3>One catalog across 17 pharmacies, without opening 17 tabs.</h3>
                    <p>
                      Only products from pharmacies licensed to ship to the patient’s state are
                      shown, and each pharmacy’s price appears before the order is placed.
                    </p>
                  </div>
                  <div className="nt-catalog-cards">
                    {sampleFormulations.slice(0, 4).map((item) => (
                      <article key={item.id} className="nt-catalog-card">
                        <div className="nt-catalog-media">
                          <img src={item.vial} alt="" loading="lazy" />
                        </div>
                        <div className="nt-catalog-body">
                          <div className="nt-catalog-tags">
                            <span className={`nt-tag nt-tag-${item.tagTone}`}>{item.pathway}</span>
                            <span className="nt-tag nt-tag-gray">{item.form}</span>
                          </div>
                          <h4>{item.name}</h4>
                          <p className="nt-catalog-strength">{item.strength}</p>
                          <p className="nt-catalog-cadence">{item.cadence}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {dbView === "checkout" && (
                <div className="nt-db-checkout">
                  <div className="nt-db-intro">
                    <h3>Two ways to pay. Two carts that never mix.</h3>
                    <p>
                      Choose how each order is paid, and keep patient prescriptions and
                      office-use products in separate carts with separate records.
                    </p>
                  </div>

                  <div className="nt-checkout-grid">
                    <div className="nt-checkout-card">
                      <span className="nt-tag nt-tag-blue">Patient payment link</span>
                      <h4>Send the patient a secure payment link</h4>
                      <ul className="nt-check-list">
                        <li>
                          <Check size={15} aria-hidden="true" />
                          <span>The patient pays for their own order</span>
                        </li>
                        <li>
                          <Check size={15} aria-hidden="true" />
                          <span>The pharmacy’s price is shown before the order is placed</span>
                        </li>
                        <li>
                          <Check size={15} aria-hidden="true" />
                          <span>The receipt is kept with the order</span>
                        </li>
                      </ul>
                    </div>

                    <div className="nt-checkout-card">
                      <span className="nt-tag nt-tag-amber">Pay-by-clinic</span>
                      <h4>Or the clinic pays for the order</h4>
                      <ul className="nt-check-list">
                        <li>
                          <Check size={15} aria-hidden="true" />
                          <span>Available for patient prescriptions</span>
                        </li>
                        <li>
                          <Check size={15} aria-hidden="true" />
                          <span>Used for 503B office-use orders for the practice</span>
                        </li>
                        <li>
                          <Check size={15} aria-hidden="true" />
                          <span>Order history kept per business</span>
                        </li>
                      </ul>
                    </div>

                    <div className="nt-checkout-card nt-checkout-card-accent">
                      <span className="nt-tag nt-tag-mint">Before it is sent</span>
                      <h4>A licensed prescriber signs.</h4>
                      <p>
                        Controlled substances are available to prescribers with a DEA
                        registration and are sent from the prescriber’s own e-prescribing
                        software.
                      </p>
                      <a href="?view=request-demo" className="nt-link-inline">
                        See it in a demo
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {dbView === "board" && (
                <div className="nt-db-board">
                  <div className="nt-db-intro">
                    <h3>Every order, from every pharmacy, on one board.</h3>
                    <p>
                      Orders move through pharmacy review, compounding and shipment in one list.
                      Select a sample order to see its details.
                    </p>
                  </div>

                  <div className="nt-kanban-layout">
                    <div className="nt-kanban-cols">
                      {orderStages.map(
                        (stage) => {
                          const cards = sampleOrders.filter((order) => order.stage === stage);
                          return (
                            <div key={stage} className="nt-kanban-col">
                              <div className="nt-kanban-col-head">
                                <span>{stage}</span>
                                <small>{cards.length}</small>
                              </div>
                              {cards.map((order) => (
                                <button
                                  key={order.id}
                                  type="button"
                                  className={`nt-kanban-card ${
                                    activeOrder.id === order.id ? "is-selected" : ""
                                  }`}
                                  onClick={() => setSelectedOrderId(order.id)}
                                >
                                  <div className="nt-kanban-card-top">
                                    <span className="nt-mono">{order.code}</span>
                                    <span
                                      className={`nt-tag ${
                                        order.pathway === "503A" ? "nt-tag-blue" : "nt-tag-amber"
                                      }`}
                                    >
                                      {order.pathway}
                                    </span>
                                  </div>
                                  <strong>{order.formula}</strong>
                                  <span className="nt-kanban-pharm">{order.pharmacy}</span>
                                  <span className="nt-kanban-eta">{order.eta}</span>
                                </button>
                              ))}
                            </div>
                          );
                        }
                      )}
                    </div>

                    <div className="nt-kanban-inspector">
                      <span className="nt-kicker">Sample order · Illustrative</span>
                      <h4>
                        {activeOrder.code} — {activeOrder.formula}
                      </h4>
                      <dl className="nt-prop-table">
                        <div>
                          <dt>Recipient</dt>
                          <dd>{activeOrder.patientOrClinic}</dd>
                        </div>
                        <div>
                          <dt>Pharmacy</dt>
                          <dd>{activeOrder.pharmacy}</dd>
                        </div>
                        <div>
                          <dt>State &amp; lane</dt>
                          <dd>
                            {activeOrder.state} · {activeOrder.pathway}
                          </dd>
                        </div>
                        <div>
                          <dt>Payment</dt>
                          <dd>{activeOrder.payMode}</dd>
                        </div>
                        <div>
                          <dt>Status</dt>
                          <dd>
                            <span className={`nt-tag ${stageTone[activeOrder.stage]}`}>
                              {activeOrder.stage}
                            </span>
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              )}

              {dbView === "roles" && (
                <div className="nt-db-roles">
                  <div className="nt-db-intro">
                    <h3>ScriptLinkRx is the ordering platform, not the pharmacy.</h3>
                    <p>
                      It does not prescribe, compound, dispense or ship. Here is how your
                      practice, ScriptLinkRx and the partner pharmacies fit together.
                    </p>
                  </div>

                  <div className="nt-roles-grid">
                    <div className="nt-role-card">
                      <div className="nt-role-icon nt-role-icon-blue">
                        <Stethoscope size={18} aria-hidden="true" />
                      </div>
                      <h4>Your clinic and prescribers</h4>
                      <p className="nt-role-sub">Clinical judgment and patient care</p>
                      <ul className="nt-check-list">
                        <li>
                          <Check size={14} aria-hidden="true" />
                          <span>Decide what each patient needs</span>
                        </li>
                        <li>
                          <Check size={14} aria-hidden="true" />
                          <span>Choose the product and write the directions</span>
                        </li>
                        <li>
                          <Check size={14} aria-hidden="true" />
                          <span>A licensed prescriber signs each prescription</span>
                        </li>
                      </ul>
                    </div>

                    <div className="nt-role-card nt-role-card-featured">
                      <div className="nt-role-icon nt-role-icon-ink">
                        <Layers size={18} aria-hidden="true" />
                      </div>
                      <h4>ScriptLinkRx</h4>
                      <p className="nt-role-sub">The ordering platform</p>
                      <ul className="nt-check-list">
                        <li>
                          <Check size={14} aria-hidden="true" />
                          <span>One login across 17 partner pharmacies</span>
                        </li>
                        <li>
                          <Check size={14} aria-hidden="true" />
                          <span>A catalog filtered to the patient’s state</span>
                        </li>
                        <li>
                          <Check size={14} aria-hidden="true" />
                          <span>Payment, tracking and records in one place</span>
                        </li>
                      </ul>
                    </div>

                    <div className="nt-role-card">
                      <div className="nt-role-icon nt-role-icon-mint">
                        <FlaskConical size={18} aria-hidden="true" />
                      </div>
                      <h4>Partner pharmacies</h4>
                      <p className="nt-role-sub">Compounding and dispensing</p>
                      <ul className="nt-check-list">
                        <li>
                          <Check size={14} aria-hidden="true" />
                          <span>Independently licensed 503A and FDA-registered 503B</span>
                        </li>
                        <li>
                          <Check size={14} aria-hidden="true" />
                          <span>Compound, dispense and ship each order</span>
                        </li>
                        <li>
                          <Check size={14} aria-hidden="true" />
                          <span>Responsible for their own compliance</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 3: Notion-Style Bento Grid + "Replace 17 Portals" Interactive Checklist ─── */}
      <section className="nt-section nt-section-stone">
        <div className="nt-container">
          <div className="nt-section-head">
            <span className="nt-kicker">Consolidate your stack</span>
            <h2 className="nt-h2">
              17 logins, 17 workflows.{" "}
              <span className="nt-serif-accent">Or just one.</span>
            </h2>
            <p className="nt-lead">
              Tick what your team is still juggling today and see what one ScriptLinkRx
              account puts in its place.
            </p>
          </div>

          <div className="nt-bento-grid">
            {/* Wide Left Bento: Interactive Notion Checklist */}
            <div className="nt-bento-card nt-bento-wide">
              <div className="nt-bento-card-head">
                <span className="nt-tag nt-tag-rose">The old way</span>
                <h3>What is your clinic juggling today?</h3>
              </div>

              <div className="nt-checklist">
                {legacyToolStack.map((item) => {
                  const checked = !!checkedLegacy[item.id];
                  return (
                    <label
                      key={item.id}
                      className={`nt-check-row ${checked ? "is-checked" : ""}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleLegacyItem(item.id)}
                      />
                      <span className="nt-check-box" aria-hidden="true">
                        {checked && <Check size={13} strokeWidth={2.5} />}
                      </span>
                      <span className="nt-check-text">
                        <strong>{item.label}</strong>
                        <small>{checked ? `Now: ${item.replacedBy}` : item.pain}</small>
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="nt-consolidation-summary">
                <div>
                  <span className="nt-summary-num">
                    {consolidatedCount} {consolidatedCount === 1 ? "chore" : "chores"}
                  </span>
                  <span className="nt-summary-arrow" aria-hidden="true">→</span>
                  <span className="nt-summary-one">1 ScriptLinkRx workspace</span>
                </div>
                <a href="?view=register" className="nt-btn nt-btn-primary nt-btn-sm">
                  Get started
                </a>
              </div>
            </div>

            {/* Right top: state licensing, from the directory snapshot */}
            <div className="nt-bento-card nt-bento-tint-blue">
              <span className="nt-tag nt-tag-blue">State-aware</span>
              <h3>The catalog already knows who can ship where.</h3>
              <p>
                Every pharmacy holds different state licenses. Pick the patient’s state and
                only products from pharmacies licensed to ship there are shown.
              </p>
              <div className="nt-mini-states">
                {(["TX", "FL", "CA", "NY"] as const).map((code) => {
                  const count = (networkData.states as Record<string, string[]>)[code]?.length ?? 0;
                  return (
                    <div key={code}>
                      <span>{code}</span>
                      <strong>{count} licensed</strong>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right bottom: the five steps */}
            <div className="nt-bento-card nt-bento-tint-amber">
              <span className="nt-tag nt-tag-amber">Five steps</span>
              <h3>From need to follow-up.</h3>
              <ol className="nt-steps">
                {fiveSteps.map((step, index) => (
                  <li key={step.title}>
                    <span className="nt-step-num" aria-hidden="true">{index + 1}</span>
                    <span>
                      <strong>{step.title}</strong>
                      <small>{step.note}</small>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 4: Interactive 503A vs. 503B Decision Guide ─── */}
      <section id="lanes" className="nt-section">
        <div className="nt-container">
          <div className="nt-section-head nt-center">
            <span className="nt-kicker">503A &amp; 503B</span>
            <h2 className="nt-h2">
              Two lanes. <span className="nt-serif-accent">Never mixed.</span>
            </h2>
            <p className="nt-lead">
              Choose who the order is for. ScriptLinkRx keeps each lane in its own cart, with
              its own records.
            </p>

            <div className="nt-lane-toggle" role="tablist" aria-label="Ordering scenario">
              <button
                type="button"
                role="tab"
                aria-selected={laneScenario === "patient"}
                className={laneScenario === "patient" ? "is-active" : ""}
                onClick={() => setLaneScenario("patient")}
              >
                <Stethoscope size={15} aria-hidden="true" />
                For one named patient
                <span className="nt-lane-toggle-code">503A</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={laneScenario === "office"}
                className={laneScenario === "office" ? "is-active" : ""}
                onClick={() => setLaneScenario("office")}
              >
                <Building2 size={15} aria-hidden="true" />
                For the practice
                <span className="nt-lane-toggle-code">503B</span>
              </button>
            </div>
          </div>

          <div className="nt-lanes-grid">
            <article
              className={`nt-lane-card nt-lane-card-a ${laneScenario === "patient" ? "is-highlighted" : ""}`}
            >
              <div className="nt-lane-top">
                <div>
                  <span className="nt-tag nt-tag-blue">503A · Patient-specific</span>
                  <h3>A prescription for one named patient</h3>
                </div>
                <img src={nadVial} alt="" className="nt-lane-vial" loading="lazy" />
              </div>

              <p className="nt-lane-desc">
                Filled by an independently licensed 503A compounding pharmacy that is licensed
                to ship to the patient’s state.
              </p>

              <dl className="nt-lane-specs">
                <div>
                  <dt>Ordered for</dt>
                  <dd>One named patient</dd>
                </div>
                <div>
                  <dt>Signed by</dt>
                  <dd>A licensed prescriber</dd>
                </div>
                <div>
                  <dt>Payment</dt>
                  <dd>Pay-by-clinic or a secure patient payment link</dd>
                </div>
                <div>
                  <dt>Records</dt>
                  <dd>Kept per patient</dd>
                </div>
              </dl>

              <a href="?view=sales-catalog" className="nt-btn nt-btn-outline nt-btn-sm">
                Browse the catalog
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>

            <article
              className={`nt-lane-card nt-lane-card-b ${laneScenario === "office" ? "is-highlighted" : ""}`}
            >
              <div className="nt-lane-top">
                <div>
                  <span className="nt-tag nt-tag-amber">503B · Office use</span>
                  <h3>Office-use products for the practice</h3>
                </div>
                <img src={testosteroneVial} alt="" className="nt-lane-vial" loading="lazy" />
              </div>

              <p className="nt-lane-desc">
                Supplied by an FDA-registered 503B outsourcing facility, once the practice has
                enrolled with that facility.
              </p>

              <dl className="nt-lane-specs">
                <div>
                  <dt>Ordered for</dt>
                  <dd>The practice, for office use</dd>
                </div>
                <div>
                  <dt>Before ordering</dt>
                  <dd>Enroll with the 503B facility</dd>
                </div>
                <div>
                  <dt>Cart</dt>
                  <dd>A separate 503B cart</dd>
                </div>
                <div>
                  <dt>Records</dt>
                  <dd>Kept per business</dd>
                </div>
              </dl>

              <a href="?view=request-demo" className="nt-btn nt-btn-outline nt-btn-sm">
                Ask about 503B in a demo
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ─── Section 5: Notion Template-Style "Clinical Playbooks" Gallery ─── */}
      <section id="playbooks" className="nt-section nt-section-stone">
        <div className="nt-container">
          <div className="nt-section-head">
            <span className="nt-kicker">Five specialties</span>
            <h2 className="nt-h2">
              One account,{" "}
              <span className="nt-serif-accent">whatever you practice.</span>
            </h2>
            <p className="nt-lead">
              Clinics, med spas, men’s health practices and telehealth companies order across
              five specialties from the same catalog.
            </p>
          </div>

          {/* Notion-style Horizontal Playbook Tabs */}
          <div className="nt-playbook-tabs" role="tablist" aria-label="Clinic specialties">
            {playbooks.map((pb) => (
              <button
                key={pb.id}
                type="button"
                role="tab"
                aria-selected={activePlaybook === pb.id}
                className={`nt-playbook-tab ${activePlaybook === pb.id ? "is-active" : ""}`}
                onClick={() => setActivePlaybook(pb.id)}
              >
                <span>{pb.tab}</span>
              </button>
            ))}
          </div>

          <div className="nt-playbook-card">
            <div className="nt-playbook-media">
              <img src={currentPlaybook.image} alt="" loading="lazy" />
              <div className="nt-playbook-badge">{currentPlaybook.tab}</div>
            </div>

            <div className="nt-playbook-body">
              <h3>{currentPlaybook.title}</h3>
              <p className="nt-playbook-summary">{currentPlaybook.summary}</p>

              <dl className="nt-playbook-props">
                <div>
                  <dt>Ordering lane</dt>
                  <dd>{currentPlaybook.laneMix}</dd>
                </div>
                <div>
                  <dt>Typical practices</dt>
                  <dd>{currentPlaybook.practices}</dd>
                </div>
                {currentPlaybook.formulas.length > 0 && (
                  <div>
                    <dt>In the catalog</dt>
                    <dd className="nt-formula-chips">
                      {currentPlaybook.formulas.map((f) => (
                        <span key={f} className="nt-tag nt-tag-gray">
                          {f}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>

              <ul className="nt-check-list">
                {currentPlaybook.workflowBullets.map((bullet) => (
                  <li key={bullet}>
                    <Check size={15} aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="nt-playbook-actions">
                <a href="?view=sales-catalog" className="nt-btn nt-btn-primary nt-btn-sm">
                  Browse the catalog
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
                <a href="?view=request-demo" className="nt-btn nt-btn-ghost nt-btn-sm">
                  Request a demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 6: Trust & records ─── */}
      <section className="nt-section">
        <div className="nt-container">
          <div className="nt-quality-card">
            <div className="nt-quality-copy">
              <span className="nt-kicker">Trust &amp; records</span>
              <h2 className="nt-h2">
                Licensed pharmacies.{" "}
                <span className="nt-serif-accent">Records kept for you.</span>
              </h2>
              <p className="nt-lead">
                ScriptLinkRx is not a pharmacy and not a prescriber. Orders are filled by
                independently licensed partners, and the paperwork stays in one place.
              </p>

              <div className="nt-quality-points">
                <div>
                  <FlaskConical size={18} aria-hidden="true" />
                  <div>
                    <strong>Independently licensed partners</strong>
                    <p>503A compounding pharmacies and FDA-registered 503B outsourcing facilities, each responsible for its own compliance.</p>
                  </div>
                </div>
                <div>
                  <ClipboardCheck size={18} aria-hidden="true" />
                  <div>
                    <strong>Records per patient and per business</strong>
                    <p>Directions, reason to compound, clinical notes, Rx records, receipts and order history.</p>
                  </div>
                </div>
                <div>
                  <Lock size={18} aria-hidden="true" />
                  <div>
                    <strong>Ready for audits and board inquiries</strong>
                    <p>Retained so you can answer the question without rebuilding the file.</p>
                  </div>
                </div>
              </div>

              <div className="nt-cert-row">
                <img
                  src={landingAsset("legitscript-logo.svg")}
                  alt="LegitScript certified"
                  height={34}
                  loading="lazy"
                />
                <span className="nt-cert-divider" aria-hidden="true" />
                <span className="nt-cert-note">
                  ScriptLinkRx is LegitScript certified. Compounded medications are not
                  FDA-approved.
                </span>
              </div>
            </div>

            <figure className="nt-quality-visual">
              <img
                src={pharmacistHero}
                alt="A pharmacist holding a vial in a compounding lab"
                loading="lazy"
              />
              <figcaption className="nt-quality-caption">
                Compounding is done by the partner pharmacy, not by ScriptLinkRx.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ─── Section 7: Nationwide coverage map (shared LandingCoverage, restyled) ─── */}
      <section className="nt-section nt-section-stone nt-coverage-band">
        <div className="nt-container">
          <LandingCoverage />
        </div>
      </section>

      {/* ─── Section 8: Authentic Notion Toggle-Block FAQ ─── */}
      <section id="faq" className="nt-section">
        <div className="nt-container nt-container-narrow">
          <div className="nt-section-head nt-center">
            <span className="nt-kicker">Questions &amp; answers</span>
            <h2 className="nt-h2">Frequently asked questions</h2>
          </div>

          <div className="nt-faq-list">
            {notionFaqs.map((item, index) => {
              const isOpen = openFaq.includes(index);
              return (
                <div key={item.q} className={`nt-toggle-block ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="nt-toggle-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaqItem(index)}
                  >
                    <span className="nt-toggle-triangle" aria-hidden="true">
                      ▶
                    </span>
                    <span className="nt-toggle-q">{item.q}</span>
                  </button>
                  {isOpen && (
                    <div className="nt-toggle-body">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Section 9: Warm Notion Closing CTA ─── */}
      <section id="cta" className="nt-cta-section">
        <div className="nt-container">
          <div className="nt-cta-card">
            <NotionCtaDoodle />
            <h2 className="nt-cta-title">
              Start prescribing from{" "}
              <span className="nt-serif-accent">one calm workspace.</span>
            </h2>
            <p className="nt-cta-sub">
              Register your clinic to order from 17 partner pharmacies with one login, or
              ask us for a walkthrough first.
            </p>
            <div className="nt-cta-actions">
              <a href="?view=register" className="nt-btn nt-btn-primary nt-btn-lg">
                Get started
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="?view=request-demo" className="nt-btn nt-btn-outline nt-btn-lg">
                Request a demo
              </a>
            </div>
            <p className="nt-cta-contact">
              Questions? <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>
            </p>
          </div>
        </div>
      </section>

      {/* ─── Section 10: Clean Notion Multi-Column Footer ─── */}
      <footer className="nt-footer">
        <div className="nt-container">
          <div className="nt-footer-grid">
            <div className="nt-footer-brand">
              <a href="#hero" className="nt-brand">
                <img
                  src={landingAsset("new_logo.svg")}
                  alt=""
                  className="nt-brand-mark"
                  width={26}
                  height={26}
                />
                <span className="nt-brand-name">ScriptLinkRx</span>
              </a>
              <p className="nt-footer-tagline">
                A compounding medications ordering platform. ScriptLinkRx is not a pharmacy
                and does not compound, dispense or ship.
              </p>
              <a
                href="https://www.legitscript.com"
                target="_blank"
                rel="noopener noreferrer"
                className="nt-footer-legitscript"
                aria-label="LegitScript Certified"
              >
                <img
                  src={landingAsset("legit_script_certified.png")}
                  alt="LegitScript Certified"
                  width={84}
                  height={91}
                  loading="lazy"
                />
              </a>
            </div>

            <div className="nt-footer-col">
              <h3>Platform</h3>
              <ul>
                <li><a href="#workspace-views">Clinical workspace</a></li>
                <li><a href="#lanes">503A &amp; 503B lanes</a></li>
                <li><a href="#coverage-map">State coverage</a></li>
                <li><a href="?view=sales-catalog">View catalog</a></li>
              </ul>
            </div>

            <div className="nt-footer-col">
              <h3>Specialties</h3>
              <ul>
                <li><a href="#playbooks">Hormone Therapy</a></li>
                <li><a href="#playbooks">Weight Management</a></li>
                <li><a href="#playbooks">Sexual Health</a></li>
                <li><a href="#playbooks">Hair &amp; Skin</a></li>
                <li><a href="#playbooks">General Health &amp; Wellness</a></li>
              </ul>
            </div>

            <div className="nt-footer-col">
              <h3>Clinic Access</h3>
              <ul>
                <li><a href="?view=register">Create clinic account</a></li>
                <li><a href="?view=login">Clinic log in</a></li>
                <li><a href="?view=request-demo">Request a demo</a></li>
                <li><a href="?view=sales">Sales portal</a></li>
              </ul>
            </div>

            <div className="nt-footer-col">
              <h3>Compliance &amp; Legal</h3>
              <ul>
                <li><a href="#faq">FAQ</a></li>
                <li>
                  <a href="https://scriptlinkrx.com/privacy-policy" target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="https://scriptlinkrx.com/terms-and-services" target="_blank" rel="noopener noreferrer">
                    Terms &amp; Services
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="nt-footer-bottom">
            <p>
              © 2026 <a href="https://scriptlinkrx.com">ScriptLinkRx</a>. Compounded medications are
              not FDA-approved. Partner pharmacies are responsible for their own compliance.
            </p>
            <div className="nt-footer-utilities">
              <a
                href="https://www.linkedin.com/company/scriptlinkrx"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/scriptlinkrx"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <a href="#hero" className="nt-back-top">
                Back to top <ArrowUp size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
