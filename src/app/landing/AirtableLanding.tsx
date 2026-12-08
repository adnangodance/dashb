import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUp,
  Building2,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  FileCheck2,
  FlaskConical,
  Heart,
  HeartPulse,
  Kanban,
  Layers,
  LayoutGrid,
  Lock,
  MapPin,
  Menu,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Table2,
  Truck,
  UserRound,
  X,
} from "lucide-react";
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

import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import nadInjectionVial from "../../assets/landing-reference/nad-injection-vial-v2.png";
import semaglutideVial from "../../assets/landing-reference/semaglutide-pyridoxine-vial.png";
import tirzepatideVial from "../../assets/landing-reference/tirzepatide-pyridoxine-vial.png";
import "./LandingAirtable.css";

// Version 15 — Airtable style (.slrx-v-airtable)
// Inspired by airtable.com: crisp white editorial canvas (#FFFFFF) and near-black ink (#181D26)
// punctuated by Airtable's signature full-bleed color-blocked storytelling bands:
// Signature Coral (#AA2D00), Warm Cream (#F5EFE4), Soft Mint (#EAF5EF), and Deep Forest Green (#0A2E0E),
// paired with Airtable's two-radius geometry (10-12px controls, 24-28px editorial containers),
// interactive multi-view clinical base (Grid / Board / Checkout & Refills), left-rail platform workbench,
// and competitor-grade clarity sections (503A/503B deep comparison, interactive time-saved estimator,
// 3-way responsibility split, practice-type switcher, 5-step JourneyScenes, and 4-step clinic onboarding).

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Solutions", href: "#solutions" },
  { label: "How it works", href: "#how-it-works" },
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

const proofMetrics = [
  { value: "17", label: "Partner pharmacies", note: "Licensed 503A pharmacies and FDA-registered 503B facilities" },
  { value: "5,000+", label: "Product SKUs", note: "Across five clinical specialties" },
  { value: "1,250+", label: "Clinics", note: "Med spas, men’s health, hormone and telehealth practices" },
  { value: "50", label: "States, plus DC", note: "Catalog filtered by each patient’s state" },
];

type BaseView = "grid" | "board" | "checkout";
type StateFilter = "ALL" | "TX" | "FL" | "CA" | "NY";
type PathwayFilter = "ALL" | "503A" | "503B";

type ClinicalRecord = {
  id: string;
  preparation: string;
  strength: string;
  specialty: string;
  pathway: "503A" | "503B";
  state: Exclude<StateFilter, "ALL">;
  pharmacy: string;
  licenseNote: string;
  checkout: "Patient-pay" | "Clinic-pay";
  status: "Compounding" | "QA Verified" | "In Transit" | "Delivered";
  eta: string;
  prescriber: string;
  carrier: string;
  refillDay: string;
  timeline: { title: string; detail: string; done: boolean }[];
};

// Illustrative fictional clinical records demonstrating ScriptLinkRx workflows.
const clinicalRecords: ClinicalRecord[] = [
  {
    id: "SLX-9104",
    preparation: "NAD+ Sterile Injection",
    strength: "200 mg/mL · 10 mL vial",
    specialty: "Longevity",
    pathway: "503A",
    state: "FL",
    pharmacy: "Licensed 503A Partner",
    licenseNote: "Licensed to ship to FL",
    checkout: "Patient-pay",
    status: "In Transit",
    eta: "Overnight carrier · 10:30 AM",
    prescriber: "Dr. M. Alvarez, MD (Signed)",
    carrier: "Cold-chain insulated pack",
    refillDay: "Refill reminder set",
    timeline: [
      { title: "Patient state verified (FL)", detail: "Catalog filtered to FL-licensed 503A partners", done: true },
      { title: "Prescriber signed & patient paid", detail: "Patient-pay link cleared without staff handling card", done: true },
      { title: "Compounded & QA released", detail: "Dispensed by independently licensed pharmacy", done: true },
      { title: "Out for overnight delivery", detail: "Refill reminder scheduled automatically", done: false },
    ],
  },
  {
    id: "SLX-9098",
    preparation: "Testosterone Cypionate",
    strength: "200 mg/mL · 10 mL (5-pack)",
    specialty: "Hormone",
    pathway: "503B",
    state: "TX",
    pharmacy: "FDA-Registered 503B Facility",
    licenseNote: "TX office-use · Clinic enrolled",
    checkout: "Clinic-pay",
    status: "QA Verified",
    eta: "Batch #B26-419 · Released",
    prescriber: "Office-use stock · Clinic account",
    carrier: "Priority clinic freight",
    refillDay: "Restock alert · 14 days",
    timeline: [
      { title: "503B clinic enrollment confirmed", detail: "Isolated 503B office-use cart active", done: true },
      { title: "Clinic-pay checkout approved", detail: "Upfront wholesale price locked prior to submit", done: true },
      { title: "Batch COA & sterility passed", detail: "cGMP lot release documentation attached", done: true },
      { title: "Queued for clinic dispatch", detail: "Ships directly to practice inventory room", done: false },
    ],
  },
  {
    id: "SLX-9091",
    preparation: "Tri-Mix Sterile Injectable",
    strength: "30 / 1 / 10 mcg · 5 mL vial",
    specialty: "Sexual Health",
    pathway: "503A",
    state: "CA",
    pharmacy: "Licensed 503A Partner",
    licenseNote: "Licensed to ship to CA",
    checkout: "Patient-pay",
    status: "Compounding",
    eta: "Cold-pack dispatch today",
    prescriber: "Dr. R. Patel, DO (Signed)",
    carrier: "Overnight cold pack",
    refillDay: "Refill reminder set",
    timeline: [
      { title: "Patient state matched (CA)", detail: "Out-of-state pharmacies hidden automatically", done: true },
      { title: "Signed & routed digitally", detail: "Submitted in under 60 seconds — zero faxes", done: true },
      { title: "Custom sterile compounding active", detail: "Tailored ratio prepared for named patient", done: false },
      { title: "Carrier scan pending", detail: "Tracking pushes live to dashboard on handoff", done: false },
    ],
  },
  {
    id: "SLX-9085",
    preparation: "Glutathione Multi-Dose",
    strength: "200 mg/mL · 30 mL vial",
    specialty: "Wellness",
    pathway: "503B",
    state: "NY",
    pharmacy: "FDA-Registered 503B Facility",
    licenseNote: "NY office-use · Clinic enrolled",
    checkout: "Clinic-pay",
    status: "Delivered",
    eta: "Signed at clinic · 09:14 AM",
    prescriber: "Office-use stock · Clinic account",
    carrier: "Priority overnight",
    refillDay: "Restock alert · 21 days",
    timeline: [
      { title: "503B facility matched (NY)", detail: "Eligible office-use preparation selected", done: true },
      { title: "Clinic-pay ledger updated", detail: "Separate 503B accounting record kept clean", done: true },
      { title: "Sterility & potency verified", detail: "Batch release sheet stored on order", done: true },
      { title: "Delivered to practice", detail: "Signed by clinic inventory coordinator", done: true },
    ],
  },
  {
    id: "SLX-9079",
    preparation: "Sermorelin Acetate",
    strength: "15 mg lyophilized vial",
    specialty: "Longevity",
    pathway: "503A",
    state: "TX",
    pharmacy: "Licensed 503A Partner",
    licenseNote: "Licensed to ship to TX",
    checkout: "Clinic-pay",
    status: "In Transit",
    eta: "Next-day · Out for delivery",
    prescriber: "K. Brooks, NP (Signed)",
    carrier: "Next-day air",
    refillDay: "Refill reminder set",
    timeline: [
      { title: "TX-licensed partner selected", detail: "Transparent pharmacy pricing reviewed upfront", done: true },
      { title: "Clinic-pay authorized", detail: "Charged to practice card on file", done: true },
      { title: "Compounded & shipped", detail: "Carrier tracking synced automatically", done: true },
      { title: "Out for patient doorstep", detail: "Delivery confirmation armed", done: false },
    ],
  },
  {
    id: "SLX-9072",
    preparation: "Minoxidil / Finasteride",
    strength: "7% / 0.1% · 60 mL dropper",
    specialty: "Hair & Skin",
    pathway: "503A",
    state: "CA",
    pharmacy: "Licensed 503A Partner",
    licenseNote: "Licensed to ship to CA",
    checkout: "Patient-pay",
    status: "Delivered",
    eta: "Delivered · Refill reminder set",
    prescriber: "Dr. M. Chen, MD (Signed)",
    carrier: "Tracked ground",
    refillDay: "Refill reminder set",
    timeline: [
      { title: "Patient state filtered (CA)", detail: "Matched to CA-licensed dermatology partner", done: true },
      { title: "Patient-pay checkout complete", detail: "No manual billing follow-up for staff", done: true },
      { title: "Dispensed & delivered", detail: "Confirmed delivered to patient address", done: true },
      { title: "Automated refill active", detail: "Keeps patient adherent between clinic visits", done: true },
    ],
  },
];

const stateCounts: Record<StateFilter, { label: string; count: string }> = {
  ALL: { label: "All States", count: "6 orders" },
  TX: { label: "TX", count: "2 orders" },
  FL: { label: "FL", count: "1 order" },
  CA: { label: "CA", count: "2 orders" },
  NY: { label: "NY", count: "1 order" },
};

const platformPillars = [
  {
    id: "discover",
    num: "01",
    short: "State-Filtered Catalog",
    title: "Select the patient’s state. Only licensed pharmacies appear.",
    body: "Stop checking PDF spreadsheets or calling reps to verify state shipping rules. ScriptLinkRx filters all 17 partner pharmacies by active state licenses and shows upfront pricing before you submit.",
    icon: Search,
    accent: "blue",
  },
  {
    id: "prescribe",
    num: "02",
    short: "Prescribe & DEA EPCS",
    title: "Review, sign, and route prescriptions in under a minute.",
    body: "Build patient-specific 503A scripts with licensed prescriber sign-off built into the flow. For controlled substances, build the order in the catalog and transmit from your DEA-registered EPCS software to the named pharmacy.",
    icon: FileCheck2,
    accent: "coral",
  },
  {
    id: "checkout",
    num: "03",
    short: "Flexible Checkout & Carts",
    title: "Clinic-pay or patient-pay — with isolated 503A & 503B carts.",
    body: "Bill the practice card for bundled care plans or send a frictionless patient-pay link so staff never chase payments. Patient prescriptions and clinic office-use orders stay in strictly separate carts and ledgers.",
    icon: CreditCard,
    accent: "amber",
  },
  {
    id: "track",
    num: "04",
    short: "Live Tracking & Refills",
    title: "Watch every vial from intake to doorstep — automatically.",
    body: "Live pharmacy status updates and carrier tracking sync straight into your dashboard. Automated delivery confirmations and refill reminders keep patients consistent without manual staff phone tag.",
    icon: Truck,
    accent: "forest",
  },
] as const;

type PillarId = (typeof platformPillars)[number]["id"];

const discoveryByState: Record<
  Exclude<StateFilter, "ALL">,
  { licensed: number; hidden: number; rows: { name: string; partner: string; pathway: "503A" | "503B"; turnaround: string }[] }
> = {
  TX: {
    licensed: 15,
    hidden: 2,
    rows: [
      { name: "NAD+ 200 mg/mL (10 mL vial)", partner: "Licensed 503A · TX verified", pathway: "503A", turnaround: "1–2 bus. days" },
      { name: "Testosterone Cypionate 200 mg/mL", partner: "FDA-Reg. 503B · Office Use", pathway: "503B", turnaround: "Next-day dispatch" },
      { name: "Sermorelin Acetate 15 mg", partner: "Licensed 503A · TX verified", pathway: "503A", turnaround: "2 bus. days" },
    ],
  },
  FL: {
    licensed: 14,
    hidden: 3,
    rows: [
      { name: "NAD+ 200 mg/mL (10 mL vial)", partner: "Licensed 503A · FL verified", pathway: "503A", turnaround: "1–2 bus. days" },
      { name: "B-Complex + MIC Lipotropic 30 mL", partner: "FDA-Reg. 503B · Office Use", pathway: "503B", turnaround: "Next-day dispatch" },
      { name: "Bi-Est / Progesterone Cream", partner: "Licensed 503A · FL verified", pathway: "503A", turnaround: "2 bus. days" },
    ],
  },
  CA: {
    licensed: 11,
    hidden: 6,
    rows: [
      { name: "Tri-Mix 30 / 1 / 10 mcg (5 mL)", partner: "Licensed 503A · CA verified", pathway: "503A", turnaround: "2 bus. days" },
      { name: "Minoxidil 7% / Finasteride 0.1%", partner: "Licensed 503A · CA verified", pathway: "503A", turnaround: "1–2 bus. days" },
      { name: "Glutathione 200 mg/mL (30 mL)", partner: "FDA-Reg. 503B · Office Use", pathway: "503B", turnaround: "Next-day dispatch" },
    ],
  },
  NY: {
    licensed: 12,
    hidden: 5,
    rows: [
      { name: "Glutathione 200 mg/mL (30 mL)", partner: "FDA-Reg. 503B · Office Use", pathway: "503B", turnaround: "Next-day dispatch" },
      { name: "Oxytocin Sublingual Troche", partner: "Licensed 503A · NY verified", pathway: "503A", turnaround: "2 bus. days" },
      { name: "Estriol / Tretinoin Facial Cream", partner: "Licensed 503A · NY verified", pathway: "503A", turnaround: "2 bus. days" },
    ],
  },
};

type SourcingLens = "regulatory" | "workflow" | "checkout";

const sourcingComparison: Record<
  SourcingLens,
  {
    label: string;
    a503: { title: string; points: string[]; tag: string };
    b503: { title: string; points: string[]; tag: string };
  }
> = {
  regulatory: {
    label: "Regulatory basis",
    a503: {
      title: "Traditional patient-specific compounding",
      tag: "State Boards of Pharmacy · USP <797>/<800>",
      points: [
        "Requires an individual, valid prescription for one identified patient",
        "Used when a prescriber documents a specific clinical need not met by a commercial drug",
        "Compounded and dispensed by independently state-licensed 503A pharmacies",
      ],
    },
    b503: {
      title: "FDA-registered outsourcing facilities",
      tag: "Direct FDA Oversight · cGMP Standards",
      points: [
        "Permitted to compound batch supply for eligible in-office clinical administration",
        "Subject to federal cGMP manufacturing, sterility, and potency batch release protocols",
        "Clinic enrolls directly with the participating 503B facility prior to office-use ordering",
      ],
    },
  },
  workflow: {
    label: "Ordering flow",
    a503: {
      title: "Start from the patient profile",
      tag: "Ships to patient’s door or clinic",
      points: [
        "Select the patient to automatically filter to pharmacies licensed in that patient’s state",
        "Licensed provider reviews formulation, dosage strength, and signs digitally (or via EPCS)",
        "Cold-chain tracking and automated refill reminders attach to the patient record",
      ],
    },
    b503: {
      title: "Start from the clinic office-use catalog",
      tag: "Ships directly to practice",
      points: [
        "Verify practice enrollment once with your chosen FDA-registered 503B outsourcing facility",
        "Order multi-dose vials and in-office protocols for IV lounges, aesthetics, and TRT clinics",
        "Batch lot records and Certificates of Analysis stay organized with each clinic order",
      ],
    },
  },
  checkout: {
    label: "Carts & checkout",
    a503: {
      title: "Dedicated 503A prescription cart",
      tag: "Clinic-pay or patient-pay",
      points: [
        "Upfront per-pharmacy price shown before submission — no hidden quotes",
        "Toggle between practice billing or sending a direct patient-pay checkout link",
        "Never mixed with office-use stock so clinical and financial logs stay audit-ready",
      ],
    },
    b503: {
      title: "Strictly isolated 503B office-use cart",
      tag: "Clinic-pay wholesale ledger",
      points: [
        "Runs inside the exact same ScriptLinkRx login with a separate checkout lane",
        "Transparent wholesale per-vial pricing visible across enrolled outsourcing facilities",
        "Clean practice-level invoices separated from patient-specific prescription billing",
      ],
    },
  },
};

type PersonaId = "medspa" | "hormone" | "telehealth" | "weight";

const clinicPersonas: {
  id: PersonaId;
  label: string;
  badge: string;
  icon: typeof Sparkles;
  headline: string;
  description: string;
  highlights: string[];
  stats: { label: string; value: string }[];
}[] = [
  {
    id: "medspa",
    label: "Med Spas & Aesthetics",
    badge: "In-office + Take-home",
    icon: Sparkles,
    headline: "Stock in-office wellness & aesthetic protocols without vendor chaos.",
    description:
      "Combine 503B office-use supply for IV lounges and aesthetic treatments with patient-specific 503A dermatology topicals—all coordinated between your medical director and front desk in one place.",
    highlights: [
      "503B office-use stock kept cleanly separated from 503A patient scripts",
      "Custom hair restoration & skin topicals shipped directly to clients",
      "Clinic-pay for practice stock, patient-pay links for take-home prescriptions",
    ],
    stats: [
      { label: "Primary pathways", value: "503B office + 503A Rx" },
      { label: "Top categories", value: "Hair & Skin · Wellness" },
      { label: "Logins", value: "One for every pharmacy" },
    ],
  },
  {
    id: "hormone",
    label: "Hormone & Men’s Health",
    badge: "TRT · HRT · Refills",
    icon: Activity,
    headline: "Run TRT, HRT, and sexual health refills on predictable rails.",
    description:
      "Compare licensed pharmacies across injectable, topical, and sublingual troche preparations. Keep DEA-registered EPCS controlled scripts crystal clear and automate refill reminders.",
    highlights: [
      "Side-by-side upfront pricing across licensed 503A & 503B hormone partners",
      "Clear target-pharmacy handoff for DEA-registered EPCS controlled prescriptions",
      "Automated delivery alerts and refill reminders that keep patients on protocol",
    ],
    stats: [
      { label: "Primary pathways", value: "503A Rx + 503B office" },
      { label: "Top categories", value: "Hormone · Sexual Health" },
      { label: "Controlled Rx", value: "Catalog + Provider EPCS" },
    ],
  },
  {
    id: "telehealth",
    label: "Telehealth & Multi-State",
    badge: "50 States + DC",
    icon: MapPin,
    headline: "Scale across all 50 states without rebuilding pharmacy contracts.",
    description:
      "When patients book from TX, CA, FL, or NY, ScriptLinkRx automatically maps each patient’s residency to licensed 503A pharmacies so providers never accidentally route to an unlicensed partner.",
    highlights: [
      "Automatic state-license filtering across 17 partner pharmacies",
      "Zero single-pharmacy lock-in when supply or turnaround shifts",
      "Unified tracking board across every state and carrier",
    ],
    stats: [
      { label: "State routing", value: "Automatic by patient" },
      { label: "Network depth", value: "17 pharmacies · 5,000+ SKUs" },
      { label: "Checkout", value: "Patient-pay or practice" },
    ],
  },
  {
    id: "weight",
    label: "Weight & Longevity Clinics",
    badge: "Compliant Sourcing",
    icon: Scale,
    headline: "Transparent sourcing for medically supervised metabolic & longevity care.",
    description:
      "Review upfront pharmacy pricing before ordering patient-specific formulations, with strict adherence to post-shortage FDA rules and clear separation from office-use wellness stock.",
    highlights: [
      "Upfront per-pharmacy cost transparency prior to order confirmation",
      "Prescriber-led clinical need documentation for lawful 503A prescriptions",
      "Cold-chain carrier tracking pushed live to your clinic dashboard",
    ],
    stats: [
      { label: "Primary pathways", value: "503A patient · 503B office" },
      { label: "Compliance", value: "Prescriber-led clinical need" },
      { label: "Visibility", value: "Live order & cold-chain status" },
    ],
  },
];

const oldVsNewRows = [
  { topic: "Pharmacy access", oldWay: "17 pharmacies, 17 logins, 17 workflows", newWay: "17 pharmacies, one login, one workflow" },
  { topic: "State licensing", oldWay: "Manually checking which pharmacy ships where", newWay: "Automatic catalog filtering by the patient’s state" },
  { topic: "Pricing clarity", oldWay: "Emailing reps or waiting on callback quotes", newWay: "Upfront per-pharmacy price visible before submit" },
  { topic: "503A & 503B carts", oldWay: "Mixed spreadsheets & fragmented invoices", newWay: "One login with strictly separated 503A & 503B carts" },
  { topic: "Payment handling", oldWay: "Manual card collection & billing workarounds", newWay: "Built-in clinic-pay or direct patient-pay checkout" },
  { topic: "Status & refills", oldWay: "Pharmacy phone tag for tracking numbers", newWay: "Live dashboard tracking, delivery alerts & refills" },
];

const responsibilityColumns = [
  {
    step: "01 · Your Practice",
    title: "Clinical judgment & patient care",
    note: "You keep control of clinical decisions and the patient relationship.",
    icon: Stethoscope,
    tone: "light",
    items: [
      "Evaluate patients and document individualized clinical need",
      "Choose preparations, dosage strengths, and care protocols",
      "Review & sign 503A prescriptions (and transmit controlled Rx via EPCS)",
      "Decide clinic-pay or patient-pay checkout on every order",
    ],
  },
  {
    step: "02 · ScriptLinkRx Platform",
    title: "Ordering, routing & tracking software",
    note: "Technology platform only — ScriptLinkRx is not a pharmacy and never dispenses.",
    icon: Layers,
    tone: "accent",
    items: [
      "Automatically filter the catalog by each pharmacy’s active state licenses",
      "Surface transparent per-pharmacy pricing before orders are submitted",
      "Keep 503A patient scripts and 503B office-use carts strictly separated",
      "Sync live carrier tracking, delivery confirmations, and refill reminders",
    ],
  },
  {
    step: "03 · Licensed Pharmacies",
    title: "Compounding, QA & fulfillment",
    note: "Independently state-licensed 503A pharmacies & FDA-registered 503B facilities.",
    icon: FlaskConical,
    tone: "light",
    items: [
      "Maintain active state pharmacy licenses and FDA 503B registrations",
      "Independently review every prescription for clinical & legal compliance",
      "Compound under USP <797>/<800> or cGMP quality & testing protocols",
      "Dispense and ship cold-chain packages directly to patients or clinics",
    ],
  },
];

const journeySteps = [
  {
    num: "01",
    title: "Spot the clinical need",
    description: "A patient requires a tailored strength or dosage form not available off-the-shelf. Pick the patient to view licensed options.",
  },
  {
    num: "02",
    title: "Order in under a minute",
    description: "Compare upfront pharmacy pricing, confirm prescriber sign-off, and select clinic-pay or patient-pay checkout.",
  },
  {
    num: "03",
    title: "Partner pharmacy compounds",
    description: "Your order routes digitally to an independently licensed 503A pharmacy or enrolled 503B facility for compounding and QA.",
  },
  {
    num: "04",
    title: "Track every shipment live",
    description: "Compounding milestones and carrier scans stream right into your dashboard — no chasing faxes or calling pharmacies.",
  },
  {
    num: "05",
    title: "Automated delivery & refills",
    description: "Delivery confirmations and timely refill reminders keep patients adherent to protocol without manual staff outreach.",
  },
];

type SpecialtyKey = "hormone" | "weight" | "sexual" | "hair-skin" | "wellness";

const specialties: {
  id: SpecialtyKey;
  icon: typeof Activity;
  title: string;
  description: string;
  formulations: { name: string; pathway: "503A" | "503B"; dosageForm: string; note: string; image: string }[];
}[] = [
  {
    id: "hormone",
    icon: Activity,
    title: "Hormone Therapy",
    description: "Injectable, topical, and oral preparations ordered by HRT & TRT practices.",
    formulations: [
      {
        name: "Testosterone Cypionate 200 mg/mL",
        pathway: "503B",
        dosageForm: "Office-Use Multi-Dose Vial",
        note: "Batch-compounded in-office stock via FDA-registered 503B facility.",
        image: testosteroneCypionate,
      },
      {
        name: "Nandrolone Decanoate",
        pathway: "503A",
        dosageForm: "Sterile Injectable",
        note: "Patient-specific prescription compounded to provider protocol.",
        image: landingAsset("Product-image-3.png"),
      },
      {
        name: "Bi-Est / Progesterone Cream",
        pathway: "503A",
        dosageForm: "Metered Topical Pump",
        note: "Custom strength ratios tailored to individual patient lab markers.",
        image: landingAsset("Product-image-4.png"),
      },
    ],
  },
  {
    id: "weight",
    icon: Scale,
    title: "Weight Management",
    description: "Patient-specific prescriptions and clinic-use metabolic support for medically supervised care.",
    formulations: [
      {
        name: "Semaglutide + Pyridoxine (B6)",
        pathway: "503A",
        dosageForm: "Patient-Specific Rx",
        note: "Lawful patient-specific 503A orders with documented clinical need.",
        image: semaglutideVial,
      },
      {
        name: "Tirzepatide + Pyridoxine (B6)",
        pathway: "503A",
        dosageForm: "Patient-Specific Rx",
        note: "Compounded only when prescriber documents a significant patient difference.",
        image: tirzepatideVial,
      },
      {
        name: "B-Complex + MIC Lipotropic",
        pathway: "503B",
        dosageForm: "Office-Use Sterile Vial",
        note: "Batch-compounded preparation for in-office metabolic administration.",
        image: landingAsset("Product-image-6.png"),
      },
    ],
  },
  {
    id: "sexual",
    icon: Heart,
    title: "Sexual Health",
    description: "Patient-specific sterile injectables, rapid-dissolve troches, and topicals.",
    formulations: [
      {
        name: "Tri-Mix (Papaverine / Phentolamine / PGE1)",
        pathway: "503A",
        dosageForm: "Sterile Injectable",
        note: "Custom strength ratios shipped cold-chain directly to the patient.",
        image: landingAsset("Product-image-2.png"),
      },
      {
        name: "Oxytocin Sublingual Troche",
        pathway: "503A",
        dosageForm: "Rapid-Dissolve Troche",
        note: "Patient-specific compounded formulation via licensed 503A pharmacy.",
        image: landingAsset("Product-image-5.png"),
      },
      {
        name: "Scream Cream Topical",
        pathway: "503A",
        dosageForm: "Metered Topical Pump",
        note: "Individually compounded per treating prescriber protocol.",
        image: landingAsset("Product-image-4.png"),
      },
    ],
  },
  {
    id: "hair-skin",
    icon: Sparkles,
    title: "Hair & Skin",
    description: "Custom dermatology and aesthetic topicals and oral formulations.",
    formulations: [
      {
        name: "Minoxidil / Finasteride Solution",
        pathway: "503A",
        dosageForm: "Topical Dropper",
        note: "Custom combination scalp solution prepared per named patient.",
        image: landingAsset("Product-image-1.png"),
      },
      {
        name: "Estriol / Tretinoin Facial Cream",
        pathway: "503A",
        dosageForm: "Airless Topical Pump",
        note: "Dermatology-grade tailored aesthetic preparation.",
        image: landingAsset("Product-image-5.png"),
      },
      {
        name: "GHK-Cu Topical Serum",
        pathway: "503A",
        dosageForm: "Topical Preparation",
        note: "Prepared by independently licensed 503A partner pharmacies.",
        image: landingAsset("Product-image-4.png"),
      },
    ],
  },
  {
    id: "wellness",
    icon: HeartPulse,
    title: "General Health & Wellness",
    description: "Longevity, recovery, and IV/IM support across injectable, lyophilized, and oral formats.",
    formulations: [
      {
        name: "NAD+ 200 mg/mL",
        pathway: "503A",
        dosageForm: "Sterile Injectable",
        note: "Cold-chain delivery directly to patient or clinic.",
        image: nadInjectionVial,
      },
      {
        name: "Glutathione 200 mg/mL",
        pathway: "503B",
        dosageForm: "Multi-Dose Office Vial",
        note: "In-office IV/IM wellness supply from FDA-registered 503B facility.",
        image: landingAsset("Product-image-6.png"),
      },
      {
        name: "Sermorelin Acetate",
        pathway: "503A",
        dosageForm: "Lyophilized Vial",
        note: "Compounded to individualized patient prescription.",
        image: landingAsset("Product-image-5.png"),
      },
    ],
  },
];

const compliancePillars = [
  {
    icon: ShieldCheck,
    title: "Independently licensed pharmacies",
    body: "Every order is fulfilled by a state-licensed 503A compounding pharmacy or FDA-registered 503B outsourcing facility responsible for its own compliance.",
  },
  {
    icon: FileCheck2,
    title: "Records kept for audits",
    body: "Directions, reason to compound, clinical notes, Rx records, receipts, and order history are retained per patient and per business for audits and board inquiries.",
  },
  {
    icon: Lock,
    title: "DEA & EPCS ready controlled workflow",
    body: "Prescribers with valid DEA registrations build controlled-substance orders in the catalog and transmit directly from their e-prescribing software.",
  },
  {
    icon: Stethoscope,
    title: "Prescriber-led clinical control",
    body: "Compounded medications are not FDA-approved. Clinical decisions remain solely with the licensed treating provider under federal and state law.",
  },
];


const onboardingSteps = [
  { step: "01", title: "Register or book a demo", body: "Walk through the live catalog with our team or create your clinic account online in minutes." },
  { step: "02", title: "Verify clinic & prescribers", body: "Submit practice details, NPI, state licenses, and DEA info if ordering controlled prescriptions." },
  { step: "03", title: "Optional 503B enrollment", body: "Complete direct facility enrollment when your clinic wants FDA-registered 503B office-use supply." },
  { step: "04", title: "Order across 50 states", body: "Once verified, immediately compare upfront pricing, submit scripts, and track shipments live." },
];

const clinicFaqs = [
  {
    q: "What is ScriptLinkRx?",
    a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices, and telehealth companies. It connects your practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with prescribing workflow, clinic-pay or patient-pay checkout, and live order tracking built in.",
  },
  {
    q: "What are compounded medications?",
    a: "Compounded medications are custom preparations made by a state-licensed 503A compounding pharmacy for an identified patient’s prescription, or in batches by an FDA-registered 503B outsourcing facility for clinic office use. Clinics prescribe compounded medications when an approved drug does not meet a specific patient’s documented clinical need. Compounded medications are not FDA-approved.",
  },
  {
    q: "How does a compounding medications ordering platform work for clinics?",
    a: "A compounding ordering platform brings multiple partner 503A pharmacies and 503B outsourcing facilities into one catalog. On ScriptLinkRx, your clinic selects the patient to view preparations from pharmacies licensed in that patient’s state, a licensed prescriber signs the prescription, payment runs via clinic-pay or patient-pay checkout, and your team tracks fulfillment and refills in one workspace.",
  },
  {
    q: "Is ScriptLinkRx a pharmacy?",
    a: "No. ScriptLinkRx is a software ordering platform and does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which remains responsible for its own compliance.",
  },
  {
    q: "Which states does the pharmacy network cover?",
    a: "Partner pharmacies hold licenses across all 50 states and DC. Each pharmacy records its active state licenses, and the catalog only shows products from pharmacies licensed to lawfully ship to the selected patient’s state.",
  },
  {
    q: "What is the difference between 503A and 503B ordering?",
    a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are eligible office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run under one ScriptLinkRx account with strictly separate carts and checkouts.",
  },
  {
    q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?",
    a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug—meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing.",
  },
  {
    q: "Can clinics order controlled substances?",
    a: "Yes, for prescribers with a valid DEA registration. The clinic builds the order in the catalog, and the prescriber transmits the controlled-substance prescription directly to the dispensing pharmacy from their own e-prescribing software; the order page clearly identifies the target pharmacy.",
  },
  {
    q: "How does a clinic get started?",
    a: "Request a demo for a live walkthrough, or register online and complete onboarding with your practice and prescriber details. Ordering unlocks as soon as your account is verified and activated.",
  },
  {
    q: "Are compounded medications FDA-approved?",
    a: "No. The FDA does not review compounded medications for safety, effectiveness, or quality before they are dispensed. ScriptLinkRx’s content is written for licensed healthcare providers for educational purposes and is not medical advice; prescribing decisions rest with the treating provider under federal and state law.",
  },
];

const quickGuides = [
  { label: "503A vs. 503B ordering rules", href: "#sourcing" },
  { label: "State-filtered catalog demo", href: "#platform" },
  { label: "Practice workflow templates", href: "#solutions" },
  { label: "Who does what (Responsibility)", href: "#how-it-works" },
  { label: "50-state pharmacy license map", href: "#coverage-map" },
  { label: "Quality, compliance & records", href: "#quality" },
];

const footerColumns = [
  {
    heading: "Specialties",
    links: [
      { label: "Hormone Therapy", href: "#specialties" },
      { label: "Weight Management", href: "#specialties" },
      { label: "Sexual Health", href: "#specialties" },
      { label: "Hair & Skin", href: "#specialties" },
      { label: "General Health & Wellness", href: "#specialties" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "503A Patient Prescriptions", href: "#sourcing" },
      { label: "503B Office-Use Supply", href: "#sourcing" },
      { label: "Med Spas & Aesthetics", href: "#solutions" },
      { label: "Telehealth & Multi-State", href: "#solutions" },
      { label: "Responsibility Split", href: "#how-it-works" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "Interactive Workspace", href: "#hero" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Nationwide Coverage", href: "#coverage-map" },
      { label: "View Catalog", href: "?view=sales-catalog" },
      { label: "Request a Demo", href: "?view=request-demo" },
      { label: "Sales", href: "?view=sales" },
    ],
  },
  {
    heading: "Legal & Account",
    links: [
      { label: "Privacy Policy", href: "https://scriptlinkrx.com/privacy-policy" },
      { label: "Terms and Services", href: "https://scriptlinkrx.com/terms-and-services" },
      { label: "Compliance & FAQ", href: "#faq" },
      { label: "Sign In", href: "?view=login" },
      { label: "Create Account", href: "?view=register" },
    ],
  },
];

function statusClass(status: ClinicalRecord["status"]) {
  if (status === "Delivered") return "ab-pill-mint";
  if (status === "In Transit") return "ab-pill-blue";
  if (status === "QA Verified") return "ab-pill-plum";
  return "ab-pill-amber";
}

export function AirtableLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Airtable Base interactive state
  const [baseView, setBaseView] = useState<BaseView>("grid");
  const [stateFilter, setStateFilter] = useState<StateFilter>("ALL");
  const [pathwayFilter, setPathwayFilter] = useState<PathwayFilter>("ALL");
  const [selectedId, setSelectedId] = useState<string>(clinicalRecords[0].id);

  // Platform left-rail workbench state
  const [activePillar, setActivePillar] = useState<PillarId>("discover");
  const [wbState, setWbState] = useState<Exclude<StateFilter, "ALL">>("TX");
  const [wbCheckoutMode, setWbCheckoutMode] = useState<"patient" | "clinic">("patient");

  // 503A vs 503B Coral section lens
  const [sourcingLens, setSourcingLens] = useState<SourcingLens>("regulatory");

  // Warm cream Solutions state
  const [personaId, setPersonaId] = useState<PersonaId>("medspa");

  // 5-Step JourneyScenes state
  const [journeyIndex, setJourneyIndex] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  // Specialty Explorer state
  const [specialtyKey, setSpecialtyKey] = useState<SpecialtyKey>("hormone");

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const filteredRecords = useMemo(() => {
    return clinicalRecords.filter((rec) => {
      if (stateFilter !== "ALL" && rec.state !== stateFilter) return false;
      if (pathwayFilter !== "ALL" && rec.pathway !== pathwayFilter) return false;
      return true;
    });
  }, [stateFilter, pathwayFilter]);

  const activeRecord = useMemo(() => {
    return filteredRecords.find((r) => r.id === selectedId) ?? filteredRecords[0] ?? clinicalRecords[0];
  }, [filteredRecords, selectedId]);

  const activePersona = clinicPersonas.find((p) => p.id === personaId) ?? clinicPersonas[0];
  const activeSpecialty = specialties.find((s) => s.id === specialtyKey) ?? specialties[0];
  const discoveryData = discoveryByState[wbState];
  const activeSourcing = sourcingComparison[sourcingLens];


  return (
    <div className="ab-root">
      {/* Slim Top Announcement Bar */}
      <div className="ab-announce">
        <div className="ab-announce-inner">
          <span className="ab-announce-pill">503A &amp; 503B</span>
          <span>17 partner pharmacies, licensed across all 50 states and DC, in one state-filtered catalog.</span>
          <a className="ab-announce-link" href="#coverage-map">
            Explore 50-state map <ArrowRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Sticky Airtable-Style Clean White Header */}
      <header className="ab-header">
        <div className="ab-header-inner">
          <a className="ab-brand" href="#hero" aria-label="ScriptLinkRx home">
            <img src={landingAsset("new_logo.svg")} width="28" height="24" alt="" />
            <span>ScriptLinkRx</span>
          </a>

          <nav className="ab-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ab-header-actions">
            <VersionMenu value={version} onChange={onVersionChange} />
            <a className="ab-link-signin" href="?view=login">
              Sign in
            </a>
            <a className="ab-btn ab-btn-sm ab-btn-outline ab-hide-tablet" href="?view=request-demo">
              Request demo
            </a>
            <a className="ab-btn ab-btn-sm ab-btn-ink" href="?view=register">
              Get started
            </a>
            <button
              type="button"
              className="ab-menu-btn"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="ab-mobile-drawer">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <div className="ab-mobile-drawer-ctas">
              <a className="ab-btn ab-btn-outline" href="?view=login" onClick={() => setMobileMenuOpen(false)}>
                Sign in
              </a>
              <a className="ab-btn ab-btn-outline" href="?view=request-demo" onClick={() => setMobileMenuOpen(false)}>
                Request demo
              </a>
              <a className="ab-btn ab-btn-ink" href="?view=register" onClick={() => setMobileMenuOpen(false)}>
                Get started
              </a>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          SECTION 1 — Hero + Interactive Multi-View Clinical Base (Airtable DNA)
         ===================================================================== */}
      <section id="hero" className="ab-hero">
        <div className="ab-wrap">
          <div className="ab-hero-copy">
            <div className="ab-eyebrow-pill">
              <span className="ab-eyebrow-dots" aria-hidden="true">
                <i className="ab-dot-blue" />
                <i className="ab-dot-amber" />
                <i className="ab-dot-coral" />
              </span>
              <span>The compounding medications ordering platform</span>
            </div>

            <h1 className="ab-h1">
              Every compounding pharmacy, in one clinic workspace.
            </h1>

            <p className="ab-hero-sub">
              One account to order from 17 independently licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities. Filtered by patient state, priced before you order, tracked to the door.
            </p>

            <div className="ab-hero-ctas">
              <a className="ab-btn ab-btn-lg ab-btn-ink" href="?view=register">
                Get started <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="ab-btn ab-btn-lg ab-btn-outline" href="?view=request-demo">
                Request a demo
              </a>
              <a className="ab-hero-catalog-link" href="?view=sales-catalog">
                Browse catalog <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>

            <ul className="ab-hero-checks" aria-label="Key platform advantages">
              <li><Check size={15} aria-hidden="true" /> No single-pharmacy lock-in</li>
              <li><Check size={15} aria-hidden="true" /> Filtered by patient state</li>
              <li><Check size={15} aria-hidden="true" /> Separate 503A &amp; 503B carts</li>
              <li><Check size={15} aria-hidden="true" /> Orders submitted in under a minute</li>
            </ul>
          </div>

          {/* Interactive Airtable-Style Multi-View Workspace Showcase */}
          <div className="ab-stage" role="region" aria-label="Interactive ScriptLinkRx clinical ordering workspace preview">
            <div className="ab-base-window">
              {/* Top Base Header */}
              <div className="ab-base-top">
                <div className="ab-base-identity">
                  <span className="ab-base-icon" aria-hidden="true">
                    <Layers size={15} />
                  </span>
                  <div className="ab-base-titles">
                    <strong>ScriptLinkRx · Clinic Operations</strong>
                    <span>Unified 503A &amp; 503B Network</span>
                  </div>
                </div>

                {/* Airtable-Style View Switcher */}
                <div className="ab-view-switcher" role="tablist" aria-label="Workspace view mode">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={baseView === "grid"}
                    className={`ab-view-tab${baseView === "grid" ? " is-active" : ""}`}
                    onClick={() => setBaseView("grid")}
                  >
                    <Table2 size={14} className="ab-vicon-blue" aria-hidden="true" />
                    <span>Orders Grid</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={baseView === "board"}
                    className={`ab-view-tab${baseView === "board" ? " is-active" : ""}`}
                    onClick={() => setBaseView("board")}
                  >
                    <Kanban size={14} className="ab-vicon-coral" aria-hidden="true" />
                    <span>Fulfillment Board</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={baseView === "checkout"}
                    className={`ab-view-tab${baseView === "checkout" ? " is-active" : ""}`}
                    onClick={() => setBaseView("checkout")}
                  >
                    <LayoutGrid size={14} className="ab-vicon-forest" aria-hidden="true" />
                    <span>Checkout &amp; Refills</span>
                  </button>
                </div>

                <span className="ab-demo-tag">Illustrative data</span>
              </div>

              {/* Toolbar: State Filter + Pathway Filter */}
              <div className="ab-base-toolbar">
                <div className="ab-toolbar-group" role="group" aria-label="Filter orders by patient state">
                  <span className="ab-toolbar-label">
                    <MapPin size={13} aria-hidden="true" /> Patient state
                  </span>
                  {(["ALL", "TX", "FL", "CA", "NY"] as StateFilter[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`ab-filter-chip${stateFilter === st ? " is-active" : ""}`}
                      onClick={() => setStateFilter(st)}
                    >
                      <span>{stateCounts[st].label}</span>
                      {stateFilter === st && <small>{stateCounts[st].count}</small>}
                    </button>
                  ))}
                </div>

                <div className="ab-toolbar-group" role="group" aria-label="Filter by 503A or 503B pathway">
                  {(["ALL", "503A", "503B"] as PathwayFilter[]).map((pw) => (
                    <button
                      key={pw}
                      type="button"
                      className={`ab-pathway-chip${pathwayFilter === pw ? " is-active" : ""}`}
                      onClick={() => setPathwayFilter(pw)}
                    >
                      {pw === "ALL" ? "All pathways" : pw === "503A" ? "503A Patient Rx" : "503B Office Use"}
                    </button>
                  ))}
                </div>
              </div>

              {/* View Content Area */}
              <div className="ab-base-body">
                {baseView === "grid" && (
                  <div className="ab-grid-split">
                    <div className="ab-table-wrap">
                      <table className="ab-table">
                        <thead>
                          <tr>
                            <th>Order</th>
                            <th>Preparation</th>
                            <th>Pathway</th>
                            <th>State</th>
                            <th>Checkout</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredRecords.map((rec) => {
                            const selected = activeRecord.id === rec.id;
                            return (
                              <tr
                                key={rec.id}
                                className={selected ? "is-selected" : undefined}
                                onClick={() => setSelectedId(rec.id)}
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    setSelectedId(rec.id);
                                  }
                                }}
                              >
                                <td className="ab-td-id">{rec.id}</td>
                                <td>
                                  <strong className="ab-td-prep">{rec.preparation}</strong>
                                  <span className="ab-td-sub">{rec.strength}</span>
                                </td>
                                <td>
                                  <span className={`ab-pill ${rec.pathway === "503A" ? "ab-pill-blue" : "ab-pill-coral"}`}>
                                    {rec.pathway}
                                  </span>
                                </td>
                                <td>
                                  <span className="ab-state-badge">{rec.state}</span>
                                </td>
                                <td>
                                  <span className={`ab-pill ${rec.checkout === "Patient-pay" ? "ab-pill-sand" : "ab-pill-slate"}`}>
                                    {rec.checkout}
                                  </span>
                                </td>
                                <td>
                                  <span className={`ab-pill ${statusClass(rec.status)}`}>{rec.status}</span>
                                </td>
                              </tr>
                            );
                          })}
                          {filteredRecords.length === 0 && (
                            <tr>
                              <td colSpan={6} className="ab-table-empty">
                                No sample rows match this filter — try switching state or pathway above.
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Side Record Inspector (Airtable Record Detail Drawer) */}
                    <aside className="ab-inspector" aria-label="Selected order details">
                      <div className="ab-inspector-head">
                        <div>
                          <span className="ab-inspector-id">{activeRecord.id}</span>
                          <h3>{activeRecord.preparation}</h3>
                          <p>{activeRecord.strength}</p>
                        </div>
                        <span className={`ab-pill ${statusClass(activeRecord.status)}`}>{activeRecord.status}</span>
                      </div>

                      <dl className="ab-inspector-meta">
                        <div>
                          <dt>Routing</dt>
                          <dd>{activeRecord.pharmacy}</dd>
                        </div>
                        <div>
                          <dt>State License</dt>
                          <dd>{activeRecord.licenseNote}</dd>
                        </div>
                        <div>
                          <dt>Prescriber / Account</dt>
                          <dd>{activeRecord.prescriber}</dd>
                        </div>
                        <div>
                          <dt>Carrier &amp; ETA</dt>
                          <dd>{activeRecord.eta}</dd>
                        </div>
                      </dl>

                      <div className="ab-inspector-steps">
                        <p className="ab-inspector-label">Fulfillment trail</p>
                        {activeRecord.timeline.map((step) => (
                          <div key={step.title} className={`ab-mini-step${step.done ? " is-done" : ""}`}>
                            <span className="ab-mini-dot" aria-hidden="true">
                              {step.done && <Check size={10} strokeWidth={2.6} />}
                            </span>
                            <div>
                              <strong>{step.title}</strong>
                              <span>{step.detail}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </aside>
                  </div>
                )}

                {baseView === "board" && (
                  <div className="ab-kanban">
                    {(["Compounding", "QA Verified", "In Transit", "Delivered"] as ClinicalRecord["status"][]).map((col) => {
                      const items = filteredRecords.filter((r) => r.status === col);
                      return (
                        <div key={col} className="ab-kanban-col">
                          <div className="ab-kanban-head">
                            <span className={`ab-pill ${statusClass(col)}`}>{col}</span>
                            <span className="ab-kanban-count">{items.length}</span>
                          </div>
                          <div className="ab-kanban-cards">
                            {items.map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                className={`ab-kanban-card${activeRecord.id === item.id ? " is-selected" : ""}`}
                                onClick={() => {
                                  setSelectedId(item.id);
                                  setBaseView("grid");
                                }}
                              >
                                <div className="ab-kanban-card-top">
                                  <span className="ab-td-id">{item.id}</span>
                                  <span className={`ab-pill ${item.pathway === "503A" ? "ab-pill-blue" : "ab-pill-coral"}`}>
                                    {item.pathway} · {item.state}
                                  </span>
                                </div>
                                <strong>{item.preparation}</strong>
                                <p>{item.strength}</p>
                                <div className="ab-kanban-card-foot">
                                  <span>{item.checkout}</span>
                                  <span>{item.pharmacy}</span>
                                </div>
                              </button>
                            ))}
                            {items.length === 0 && <div className="ab-kanban-empty">No orders in stage</div>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {baseView === "checkout" && (
                  <div className="ab-interface-grid">
                    <div className="ab-iface-card">
                      <div className="ab-iface-head">
                        <span className="ab-pill ab-pill-blue">503A Patient Rx Cart</span>
                        <strong>Isolated from 503B</strong>
                      </div>
                      <p className="ab-iface-desc">
                        Patient-specific prescriptions support clinic-pay or frictionless patient-pay links with upfront pricing shown before submission.
                      </p>
                      <div className="ab-iface-rows">
                        {clinicalRecords.filter((r) => r.pathway === "503A").slice(0, 3).map((r) => (
                          <div key={r.id} className="ab-iface-row">
                            <div>
                              <strong>{r.preparation}</strong>
                              <span>{r.state} · {r.checkout}</span>
                            </div>
                            <span className={`ab-pill ${statusClass(r.status)}`}>{r.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="ab-iface-card">
                      <div className="ab-iface-head">
                        <span className="ab-pill ab-pill-coral">503B Office-Use Cart</span>
                        <strong>Practice Supply Ledger</strong>
                      </div>
                      <p className="ab-iface-desc">
                        Batch-compounded clinic stock ordered from enrolled FDA-registered 503B outsourcing facilities on its own clean checkout lane.
                      </p>
                      <div className="ab-iface-rows">
                        {clinicalRecords.filter((r) => r.pathway === "503B").map((r) => (
                          <div key={r.id} className="ab-iface-row">
                            <div>
                              <strong>{r.preparation}</strong>
                              <span>{r.state} · {r.eta}</span>
                            </div>
                            <span className={`ab-pill ${statusClass(r.status)}`}>{r.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="ab-iface-card ab-iface-card-accent">
                      <div className="ab-iface-head">
                        <span className="ab-pill ab-pill-mint">Automated Continuity</span>
                        <strong>Refill Cadence</strong>
                      </div>
                      <p className="ab-iface-desc">
                        Delivery confirmations and refill reminders keep patients consistent without staff making manual follow-up calls.
                      </p>
                      <ul className="ab-iface-checklist">
                        <li><Check size={14} aria-hidden="true" /> Live carrier scan updates in the order list</li>
                        <li><Check size={14} aria-hidden="true" /> Automated patient delivery notifications</li>
                        <li><Check size={14} aria-hidden="true" /> Refill reminders sent automatically</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2 — Trusted Pharmacy Network & Proof Strip
         ===================================================================== */}
      <section id="our-partners" className="ab-partners-band" aria-labelledby="ab-partners-title">
        <div className="ab-wrap">
          <div className="ab-partners-head">
            <h2 id="ab-partners-title">Order from independently licensed 503A &amp; 503B partner pharmacies</h2>
            <p>Logos and trademarks are the property of their respective owners.</p>
          </div>

          <div className="ab-logo-grid">
            {partnerLogos.map((partner) => (
              <div key={partner.name} className="ab-logo-cell">
                <img src={partner.image} alt={partner.name} loading="lazy" decoding="async" />
              </div>
            ))}
          </div>

          <div className="ab-proof-grid">
            {proofMetrics.map((metric) => (
              <div key={metric.label} className="ab-proof-card">
                <span className="ab-proof-val">{metric.value}</span>
                <strong>{metric.label}</strong>
                <p>{metric.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3 — Airtable Signature Left-Rail Feature Workbench
         ===================================================================== */}
      <section id="platform" className="ab-section">
        <div className="ab-wrap">
          <div className="ab-sec-head">
            <span className="ab-kicker">One Connected Platform</span>
            <h2 className="ab-h2">From patient-state search to doorstep tracking, in one flow.</h2>
            <p className="ab-lead">
              Replace scattered pharmacy portals, fax forms, and price sheets with one operational workspace built around how clinics actually prescribe and stock.
            </p>
          </div>

          <div className="ab-rail-layout">
            {/* Left Tab Rail */}
            <div className="ab-rail-tabs" role="tablist" aria-label="Platform capabilities">
              {platformPillars.map((pillar) => {
                const Icon = pillar.icon;
                const active = activePillar === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`ab-rail-tab ab-accent-${pillar.accent}${active ? " is-active" : ""}`}
                    onClick={() => setActivePillar(pillar.id)}
                  >
                    <div className="ab-rail-tab-top">
                      <span className="ab-rail-icon">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="ab-rail-num">{pillar.num}</span>
                      <strong>{pillar.short}</strong>
                    </div>
                    <p>{pillar.body}</p>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Product Pane */}
            <div className="ab-rail-stage" role="tabpanel">
              {activePillar === "discover" && (
                <div className="ab-pane">
                  <div className="ab-pane-head">
                    <div>
                      <span className="ab-pill ab-pill-blue">Live State Filter</span>
                      <h3>Automatic state-license catalog</h3>
                    </div>
                    <div className="ab-pane-state-pills" role="group" aria-label="Preview state licensing">
                      {(["TX", "FL", "CA", "NY"] as Exclude<StateFilter, "ALL">[]).map((st) => (
                        <button
                          key={st}
                          type="button"
                          className={`ab-mini-pill${wbState === st ? " is-active" : ""}`}
                          onClick={() => setWbState(st)}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="ab-pane-callout">
                    <ShieldCheck size={16} aria-hidden="true" />
                    <span>
                      Showing <strong>{discoveryData.licensed} licensed partner pharmacies</strong> authorized to ship into <strong>{wbState}</strong> · {discoveryData.hidden} out-of-state partners automatically hidden.
                    </span>
                  </div>

                  <div className="ab-pane-rows">
                    {discoveryData.rows.map((row) => (
                      <div key={row.name} className="ab-catalog-row">
                        <div>
                          <div className="ab-catalog-row-title">
                            <strong>{row.name}</strong>
                            <span className={`ab-pill ${row.pathway === "503A" ? "ab-pill-blue" : "ab-pill-coral"}`}>
                              {row.pathway}
                            </span>
                          </div>
                          <span className="ab-catalog-row-sub">{row.partner} · Est. {row.turnaround}</span>
                        </div>
                        <div className="ab-catalog-row-right">
                          <strong>Ships to {wbState}</strong>
                          <span>Price shown before you order</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="ab-pane-footnote">Illustrative catalog rows and counts for demonstration. Real pricing is shown per pharmacy before you order.</p>
                </div>
              )}

              {activePillar === "prescribe" && (
                <div className="ab-pane">
                  <div className="ab-pane-head">
                    <div>
                      <span className="ab-pill ab-pill-coral">Prescriber Workflow</span>
                      <h3>Sign 503A orders &amp; route EPCS clearly</h3>
                    </div>
                    <span className="ab-pane-badge"><Clock size={13} aria-hidden="true" /> Under 60 seconds</span>
                  </div>

                  <div className="ab-rx-card">
                    <div className="ab-rx-row">
                      <span>Patient &amp; State</span>
                      <strong>Named Patient · Florida (FL)</strong>
                    </div>
                    <div className="ab-rx-row">
                      <span>Formulation</span>
                      <strong>NAD+ 200 mg/mL · 10 mL Sterile Vial</strong>
                    </div>
                    <div className="ab-rx-row">
                      <span>Clinical Documentation</span>
                      <strong>Prescriber-verified custom dosing protocol</strong>
                    </div>
                    <div className="ab-rx-row">
                      <span>Dispensing Pharmacy</span>
                      <strong>Independently Licensed 503A Partner (FL-verified)</strong>
                    </div>
                  </div>

                  <div className="ab-epcs-box">
                    <Lock size={16} aria-hidden="true" />
                    <div>
                      <strong>Controlled Substances (DEA / EPCS)</strong>
                      <p>
                        Build controlled-substance orders inside ScriptLinkRx to lock pricing and state eligibility, then transmit the script directly to the clearly identified pharmacy from your own DEA-registered EPCS software.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activePillar === "checkout" && (
                <div className="ab-pane">
                  <div className="ab-pane-head">
                    <div>
                      <span className="ab-pill ab-pill-amber">Flexible Checkout</span>
                      <h3>Choose how each order is paid</h3>
                    </div>
                    <div className="ab-seg-toggle" role="group" aria-label="Checkout payment mode">
                      <button
                        type="button"
                        className={wbCheckoutMode === "patient" ? "is-active" : undefined}
                        onClick={() => setWbCheckoutMode("patient")}
                      >
                        Patient-pay
                      </button>
                      <button
                        type="button"
                        className={wbCheckoutMode === "clinic" ? "is-active" : undefined}
                        onClick={() => setWbCheckoutMode("clinic")}
                      >
                        Clinic-pay
                      </button>
                    </div>
                  </div>

                  <div className="ab-checkout-preview">
                    {wbCheckoutMode === "patient" ? (
                      <>
                        <div className="ab-checkout-banner ab-banner-blue">
                          <strong>Patient-Pay Checkout Link</strong>
                          <p>Send a secure checkout link directly to the patient. Once paid, the order releases immediately to the partner pharmacy—zero card collection for front-desk staff.</p>
                        </div>
                        <div className="ab-cart-split-cards">
                          <div className="ab-cart-box">
                            <span className="ab-pill ab-pill-blue">503A Patient Cart</span>
                            <strong>Patient pays pharmacy total directly</strong>
                            <p>Clean receipt &amp; tracking link sent straight to patient.</p>
                          </div>
                          <div className="ab-cart-box ab-cart-box-muted">
                            <span className="ab-pill ab-pill-coral">503B Office Cart</span>
                            <strong>Strictly separated lane</strong>
                            <p>Office-use stock never mixes into patient checkouts.</p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="ab-checkout-banner ab-banner-ink">
                          <strong>Clinic-Pay Practice Billing</strong>
                          <p>Ideal for concierge memberships, bundled weight-loss or TRT programs, and 503B in-office inventory. Upfront per-pharmacy cost is locked before you submit.</p>
                        </div>
                        <div className="ab-cart-split-cards">
                          <div className="ab-cart-box">
                            <span className="ab-pill ab-pill-blue">503A Patient Cart</span>
                            <strong>Billed to clinic card on file</strong>
                            <p>Ships straight to the patient’s doorstep or clinic.</p>
                          </div>
                          <div className="ab-cart-box">
                            <span className="ab-pill ab-pill-coral">503B Office Cart</span>
                            <strong>Separate wholesale invoice</strong>
                            <p>Clean practice accounting for FDA-registered 503B stock.</p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {activePillar === "track" && (
                <div className="ab-pane">
                  <div className="ab-pane-head">
                    <div>
                      <span className="ab-pill ab-pill-mint">Live Fulfillment</span>
                      <h3>End-to-end carrier &amp; refill visibility</h3>
                    </div>
                    <span className="ab-pane-badge"><Truck size={13} aria-hidden="true" /> Live tracking</span>
                  </div>

                  <div className="ab-track-feed">
                    {[
                      { time: "08:12 AM", label: "Order submitted & state-verified", sub: "SLX-9104 · FL licensed 503A pharmacy", done: true },
                      { time: "01:40 PM", label: "Compounded & QA batch released", sub: "Cold-chain thermal pack sealed", done: true },
                      { time: "06:05 PM", label: "Carrier picked up · priority overnight", sub: "Tracking auto-synced to clinic dashboard", done: true },
                      { time: "Later", label: "Automated refill reminder scheduled", sub: "Prompts timely renewal so care never lapses", done: false },
                    ].map((evt) => (
                      <div key={evt.label} className={`ab-track-item${evt.done ? " is-done" : ""}`}>
                        <span className="ab-track-time">{evt.time}</span>
                        <span className="ab-track-node" aria-hidden="true" />
                        <div>
                          <strong>{evt.label}</strong>
                          <p>{evt.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4 — Signature Airtable Coral Block: 503A vs. 503B Clarity
         ===================================================================== */}
      <section id="sourcing" className="ab-block-section">
        <div className="ab-wrap">
          <div className="ab-coral-block">
            <div className="ab-coral-top">
              <div>
                <span className="ab-kicker ab-kicker-light">503A &amp; 503B Clarity</span>
                <h2 className="ab-h2 ab-h2-light">
                  Patient prescriptions and office-use supply. One account, never mixed.
                </h2>
                <p className="ab-lead ab-lead-light">
                  Compounding compliance starts with keeping patient-specific 503A orders and FDA-registered 503B office-use batches clearly separated. Compare how ScriptLinkRx handles both pathways.
                </p>
              </div>

              <div className="ab-coral-lens" role="tablist" aria-label="Compare 503A and 503B by topic">
                {(["regulatory", "workflow", "checkout"] as SourcingLens[]).map((lens) => (
                  <button
                    key={lens}
                    type="button"
                    role="tab"
                    aria-selected={sourcingLens === lens}
                    className={sourcingLens === lens ? "is-active" : undefined}
                    onClick={() => setSourcingLens(lens)}
                  >
                    {sourcingComparison[lens].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ab-sourcing-grid">
              {/* 503A Card */}
              <article className="ab-sourcing-card">
                <div className="ab-sourcing-card-head">
                  <div>
                    <span className="ab-pill ab-pill-blue">503A · For Your Patients</span>
                    <h3>{activeSourcing.a503.title}</h3>
                    <p className="ab-sourcing-tag">{activeSourcing.a503.tag}</p>
                  </div>
                  <div className="ab-vial-thumb">
                    <img src={nadInjectionVial} alt="Illustrative 503A patient-specific vial" loading="lazy" decoding="async" />
                  </div>
                </div>
                <ul className="ab-sourcing-list">
                  {activeSourcing.a503.points.map((pt) => (
                    <li key={pt}>
                      <Check size={15} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>

              {/* 503B Card */}
              <article className="ab-sourcing-card ab-sourcing-card-peach">
                <div className="ab-sourcing-card-head">
                  <div>
                    <span className="ab-pill ab-pill-coral">503B · For Your Practice</span>
                    <h3>{activeSourcing.b503.title}</h3>
                    <p className="ab-sourcing-tag">{activeSourcing.b503.tag}</p>
                  </div>
                  <div className="ab-vial-thumb">
                    <img src={testosteroneCypionate} alt="Illustrative 503B office-use vial" loading="lazy" decoding="async" />
                  </div>
                </div>
                <ul className="ab-sourcing-list">
                  {activeSourcing.b503.points.map((pt) => (
                    <li key={pt}>
                      <Check size={15} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <div className="ab-coral-foot">
              <p>
                Compounded medications are not FDA-approved. 503A prescriptions require an identified patient with prescriber-documented clinical need; 503B office-use ordering requires practice enrollment with the participating outsourcing facility.
              </p>
              <a className="ab-btn ab-btn-sm ab-btn-white" href="?view=sales-catalog">
                Inspect catalog <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5 — Warm Cream Editorial Band: Practice Models + Savings & Comparison
         ===================================================================== */}
      <section id="solutions" className="ab-cream-band">
        <div className="ab-wrap">
          <div className="ab-sec-head">
            <span className="ab-kicker">Solutions by Practice Type</span>
            <h2 className="ab-h2">Built for how your care model actually runs.</h2>
            <p className="ab-lead">
              Whether you run a single-location med spa or a 50-state telehealth group, ScriptLinkRx adapts to your ordering cadence, billing model, and clinical specialties.
            </p>
          </div>

          {/* Persona Selector Tabs (Airtable Solutions Switcher) */}
          <div className="ab-persona-tabs" role="tablist" aria-label="Select your practice type">
            {clinicPersonas.map((p) => {
              const Icon = p.icon;
              const active = p.id === personaId;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ab-persona-tab${active ? " is-active" : ""}`}
                  onClick={() => setPersonaId(p.id)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>

          <div className="ab-persona-panel" role="tabpanel">
            <div className="ab-persona-main">
              <span className="ab-pill ab-pill-sand">{activePersona.badge}</span>
              <h3>{activePersona.headline}</h3>
              <p>{activePersona.description}</p>
              <ul className="ab-persona-list">
                {activePersona.highlights.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="ab-persona-actions">
                <a className="ab-btn ab-btn-ink" href="?view=request-demo">
                  Book a workflow walkthrough <ArrowRight size={15} aria-hidden="true" />
                </a>
                <a className="ab-btn ab-btn-outline" href="?view=sales-catalog">
                  Explore catalog
                </a>
              </div>
            </div>

            <div className="ab-persona-stats">
              {activePersona.stats.map((st) => (
                <div key={st.label} className="ab-persona-stat-card">
                  <span>{st.label}</span>
                  <strong>{st.value}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Old way vs. ScriptLinkRx */}
          <div className="ab-compare-shell">
            <div className="ab-compare-intro">
              <span className="ab-kicker">The old way vs. ScriptLinkRx</span>
              <h3 className="ab-h3">Stop playing pharmacy phone tag.</h3>
              <p>Same 17 pharmacies. One login, one workflow, one platform, and lower overhead for your staff.</p>
              <dl className="ab-compare-tally" aria-label="Logins needed for 17 pharmacies">
                <div>
                  <dt>The old way</dt>
                  <dd>17 <span>logins</span></dd>
                </div>
                <ArrowRight size={20} aria-hidden="true" />
                <div className="is-new">
                  <dt>ScriptLinkRx</dt>
                  <dd>1 <span>login</span></dd>
                </div>
              </dl>
            </div>

            <div className="ab-compare-table-card">
              <div className="ab-compare-row ab-compare-row-head" aria-hidden="true">
                <span />
                <span>The old way</span>
                <span>With ScriptLinkRx</span>
              </div>
              <div className="ab-compare-rows">
                {oldVsNewRows.map((row) => (
                  <div key={row.topic} className="ab-compare-row">
                    <span className="ab-compare-topic">{row.topic}</span>
                    <span className="ab-compare-old">{row.oldWay}</span>
                    <span className="ab-compare-new">
                      <Check size={14} aria-hidden="true" />
                      {row.newWay}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6 — Clear Roles (Responsibility Split) + 5-Step JourneyScenes
         ===================================================================== */}
      <section id="how-it-works" className="ab-section">
        <div className="ab-wrap">
          <div className="ab-sec-head ab-sec-head-center">
            <span className="ab-kicker">Architecture &amp; Responsibility</span>
            <h2 className="ab-h2">Who does what, on every order.</h2>
            <p className="ab-lead">
              ScriptLinkRx is ordering software, not a pharmacy. Every clinical decision stays with your licensed prescribers, and every medication is compounded and dispensed by independently licensed partner pharmacies.
            </p>
          </div>

          <div className="ab-roles-grid">
            {responsibilityColumns.map((col) => {
              const Icon = col.icon;
              return (
                <article key={col.step} className={`ab-role-card${col.tone === "accent" ? " is-accent" : ""}`}>
                  <div className="ab-role-top">
                    <span className="ab-role-icon">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="ab-role-step">{col.step}</span>
                  </div>
                  <h3>{col.title}</h3>
                  <p className="ab-role-note">{col.note}</p>
                  <ul className="ab-role-list">
                    {col.items.map((item) => (
                      <li key={item}>
                        <Check size={14} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* 5-Step Interactive Order Journey reusing JourneyScenes */}
          <div className="ab-journey-wrap">
            <div className="ab-journey-header">
              <div>
                <span className="ab-kicker">5-Step Order Journey</span>
                <h3 className="ab-h3">How every prescription moves from consult to refill.</h3>
              </div>
              <a className="ab-btn ab-btn-sm ab-btn-outline" href="?view=register">
                Try the portal <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="ab-journey-grid">
              <div className="ab-journey-stage">
                <JourneyScenes index={journeyIndex} reduced={reducedMotion} />
              </div>

              <div className="ab-journey-steps" role="tablist" aria-label="Order journey steps">
                {journeySteps.map((step, index) => {
                  const active = journeyIndex === index;
                  return (
                    <button
                      key={step.num}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`ab-journey-step${active ? " is-active" : ""}`}
                      onClick={() => setJourneyIndex(index)}
                    >
                      <span className="ab-journey-num">{step.num}</span>
                      <div>
                        <strong>{step.title}</strong>
                        <p>{step.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7 — Soft Mint Band: Specialties + 50-State Coverage + Deep Forest Quality Card
         ===================================================================== */}
      <section id="specialties" className="ab-mint-band">
        <div className="ab-wrap">
          <div className="ab-sec-head">
            <span className="ab-kicker">Clinical Specialties</span>
            <h2 className="ab-h2">Custom compounding across five high-demand care areas.</h2>
            <p className="ab-lead">
              Explore injectable, topical, oral, and lyophilized formulations across our 503A and 503B partner pharmacy network.
            </p>
          </div>

          <div className="ab-spec-tabs" role="tablist" aria-label="Clinical specialties">
            {specialties.map((spec) => {
              const Icon = spec.icon;
              const active = spec.id === specialtyKey;
              return (
                <button
                  key={spec.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ab-spec-tab${active ? " is-active" : ""}`}
                  onClick={() => setSpecialtyKey(spec.id)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{spec.title}</span>
                </button>
              );
            })}
          </div>

          <div className="ab-spec-panel" role="tabpanel">
            <p className="ab-spec-desc">{activeSpecialty.description}</p>
            <div className="ab-spec-cards">
              {activeSpecialty.formulations.map((form) => (
                <article key={form.name} className="ab-form-card">
                  <div className="ab-form-media">
                    <img src={form.image} alt={form.name} loading="lazy" decoding="async" />
                    <span className={`ab-pill ${form.pathway === "503A" ? "ab-pill-blue" : "ab-pill-coral"}`}>
                      {form.pathway}
                    </span>
                  </div>
                  <div className="ab-form-body">
                    <span className="ab-form-dosage">{form.dosageForm}</span>
                    <h3>{form.name}</h3>
                    <p>{form.note}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Interactive 50-State Coverage Map (shared component, restyled) */}
      <div className="ab-coverage-band">
        <div className="ab-wrap">
          <LandingCoverage />
        </div>
      </div>

      {/* Signature Airtable Deep Forest Green (#0A2E0E) full-bleed quality band */}
      <section id="quality" className="ab-forest-band" aria-labelledby="ab-quality-title">
        <div className="ab-wrap">
          <div className="ab-forest-block">
            <div className="ab-forest-head">
              <div>
                <span className="ab-kicker ab-kicker-mint">Quality, Compliance &amp; Trust</span>
                <h2 id="ab-quality-title" className="ab-h2 ab-h2-light">Clear lines of responsibility, on every order.</h2>
                <p className="ab-lead ab-lead-light">
                  ScriptLinkRx is ordering software. It is not a pharmacy or a prescriber, and it does not compound, dispense or ship.
                </p>
              </div>
              <div className="ab-cert-pill">
                <img src={landingAsset("legitscript-logo.svg")} alt="LegitScript" loading="lazy" decoding="async" />
                <span>LegitScript certified</span>
              </div>
            </div>

            <div className="ab-compliance-grid">
              {compliancePillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="ab-compliance-card">
                    <span className="ab-compliance-icon">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8 — 4-Step Clinic Onboarding + Live 10-Question FAQ
         ===================================================================== */}
      <section id="faq" className="ab-section">
        <div className="ab-wrap">
          {/* 4-Step Onboarding Strip */}
          <div className="ab-onboard-box">
            <div className="ab-onboard-head">
              <span className="ab-kicker">Fast Clinic Onboarding</span>
              <h2 className="ab-h2">From sign-up to first order in four steps.</h2>
            </div>
            <div className="ab-onboard-grid">
              {onboardingSteps.map((step) => (
                <div key={step.step} className="ab-onboard-step">
                  <span className="ab-onboard-num">{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Accordion + Quick Guides */}
          <div className="ab-faq-grid">
            <div className="ab-faq-aside">
              <span className="ab-kicker">Frequently Asked Questions</span>
              <h2 className="ab-h2">Answers for clinics, prescribers &amp; compliance teams.</h2>
              <p className="ab-lead">
                Everything you need to know about 503A vs. 503B ordering, post-shortage GLP-1 rules, controlled substances, and state coverage.
              </p>

              <div className="ab-guides-box">
                <p className="ab-guides-title">Quick reference</p>
                <ul>
                  {quickGuides.map((g) => (
                    <li key={g.label}>
                      <a href={g.href}>
                        <span>{g.label}</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="ab-faq-list">
              {clinicFaqs.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q} className={`ab-faq-item${open ? " is-open" : ""}`}>
                    <button
                      type="button"
                      className="ab-faq-trigger"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={18} aria-hidden="true" />
                    </button>
                    {open && (
                      <div className="ab-faq-body">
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

      {/* =====================================================================
          SECTION 9 — Deep Ink Conversion Band + Multi-Column Footer
         ===================================================================== */}
      <section id="cta" className="ab-cta-band">
        <div className="ab-wrap">
          <div className="ab-cta-card">
            <span className="ab-kicker ab-kicker-light">Get Started with ScriptLinkRx</span>
            <h2>Ready to connect every compounding pharmacy in one workspace?</h2>
            <p>
              Create your clinic account to order from 17 licensed 503A &amp; 503B partner pharmacies with one login, or book a live walkthrough with our team.
            </p>
            <div className="ab-cta-actions">
              <a className="ab-btn ab-btn-lg ab-btn-white" href="?view=register">
                Get started <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="ab-btn ab-btn-lg ab-btn-ghost-dark" href="?view=request-demo">
                Request a demo
              </a>
              <a className="ab-btn ab-btn-lg ab-btn-ghost-dark" href="?view=sales-catalog">
                View catalog
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer id="footer" className="ab-footer">
        <div className="ab-wrap">
          <div className="ab-footer-top">
            <div className="ab-footer-brand">
              <a className="ab-brand ab-brand-light" href="#hero" aria-label="ScriptLinkRx home">
                <img src={landingAsset("new_logo.svg")} width="28" height="24" alt="" />
                <span>ScriptLinkRx</span>
              </a>
              <p>
                Compounding medications ordering platform connecting clinics, med spas, men’s health practices, and telehealth groups with licensed 503A &amp; 503B pharmacy partners.
              </p>
              <a
                href="https://www.legitscript.com"
                target="_blank"
                rel="noopener noreferrer"
                className="ab-legitscript"
                aria-label="LegitScript Certified"
              >
                <img src={landingAsset("legit_script_certified.png")} alt="LegitScript Certified" width="96" height="104" loading="lazy" decoding="async" />
              </a>
            </div>

            <div className="ab-footer-cols">
              {footerColumns.map((col) => (
                <div key={col.heading} className="ab-footer-col">
                  <h4>{col.heading}</h4>
                  <ul>
                    {col.links.map((link) => (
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
            </div>
          </div>

          <div className="ab-footer-disclaimer">
            <p>
              ScriptLinkRx is a software platform and is not a pharmacy; it does not compound or dispense medications. Compounded medications are not FDA-approved and are dispensed only by independently licensed 503A compounding pharmacies or FDA-registered 503B outsourcing facilities pursuant to applicable federal and state law. Content is intended for licensed healthcare providers for informational purposes and is not medical advice.
            </p>
          </div>

          <div className="ab-footer-bottom">
            <span>© 2026 ScriptLinkRx. All rights reserved.</span>
            <a className="ab-top-link" href="#hero">
              Back to top <ArrowUp size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
