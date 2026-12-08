import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUp,
  Building2,
  Check,
  ChevronDown,
  CreditCard,
  FileCheck2,
  FlaskConical,
  Heart,
  HeartPulse,
  Layers,
  Lock,
  MapPin,
  Menu,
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
import "@fontsource-variable/newsreader";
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
import "./LandingAttio.css";

// Version 12 — Attio style (.slrx-v-attio)
// Combines attio.com's architectural hairline rail layout, tight Geist/Inter typography,
// #266DF0 cobalt accent, semantic status pills, interactive workspace & workflow canvas UI
// with ScriptLinkRx's live data and best-in-class healthcare competitor clarity sections
// (practice-type workflows, 3-way responsibility split, and 4-step clinic onboarding).

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Workflows", href: "#workflows" },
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

const partnerFacts = [
  { value: "17", label: "Partner pharmacies", sub: "Licensed 503A & FDA-registered 503B" },
  { value: "503A", label: "Patient prescriptions", sub: "Named-patient Rx to door or clinic" },
  { value: "503B", label: "Office-use supply", sub: "Batch stock with separate checkout" },
  { value: "50 + DC", label: "Nationwide access", sub: "Automatic state-license filtering" },
];

type WorkspaceView = "all" | "503A" | "503B" | "tracking";
type StateFilter = "ALL" | "TX" | "FL" | "CA" | "NY";

type SampleOrder = {
  id: string;
  preparation: string;
  strength: string;
  pathway: "503A" | "503B";
  state: Exclude<StateFilter, "ALL">;
  pharmacy: string;
  licenseNote: string;
  checkout: "Patient-pay" | "Clinic-pay";
  status: "In Transit" | "QA Verified" | "Compounding" | "Delivered";
  eta: string;
  prescriber: string;
  carrier: string;
  timeline: { title: string; detail: string; done: boolean }[];
};

// Illustrative fictional sample orders demonstrating real ScriptLinkRx workflows.
const sampleOrders: SampleOrder[] = [
  {
    id: "SLX-8492",
    preparation: "NAD+ Sterile Injection",
    strength: "200 mg/mL · 10 mL vial",
    pathway: "503A",
    state: "FL",
    pharmacy: "Licensed 503A Partner",
    licenseNote: "FL license verified",
    checkout: "Patient-pay",
    status: "In Transit",
    eta: "Overnight courier · 10:30 AM",
    prescriber: "Dr. M. Alvarez, MD (Signed)",
    carrier: "Cold-chain insulated pack",
    timeline: [
      { title: "State catalog matched", detail: "Filtered to FL-licensed 503A partners", done: true },
      { title: "Prescription signed & paid", detail: "Patient-pay checkout cleared", done: true },
      { title: "Compounded & QA released", detail: "Dispensed by partner pharmacy", done: true },
      { title: "Out for overnight delivery", detail: "Day-25 refill reminder armed", done: false },
    ],
  },
  {
    id: "SLX-8487",
    preparation: "Testosterone Cypionate",
    strength: "200 mg/mL · 10 mL (5-pack)",
    pathway: "503B",
    state: "TX",
    pharmacy: "FDA-Registered 503B Facility",
    licenseNote: "TX office-use · Clinic enrolled",
    checkout: "Clinic-pay",
    status: "QA Verified",
    eta: "Batch #B26-411 · Released",
    prescriber: "Office-use stock · Clinic account",
    carrier: "Priority clinic freight",
    timeline: [
      { title: "503B enrollment verified", detail: "Separate office-use cart active", done: true },
      { title: "Clinic-pay invoice approved", detail: "Upfront wholesale pricing locked", done: true },
      { title: "Batch COA & sterility passed", detail: "Lot documentation attached", done: true },
      { title: "Scheduled for clinic dispatch", detail: "Ships directly to practice", done: false },
    ],
  },
  {
    id: "SLX-8481",
    preparation: "Tri-Mix Sterile Injectable",
    strength: "30 / 1 / 10 mcg · 5 mL vial",
    pathway: "503A",
    state: "CA",
    pharmacy: "Licensed 503A Partner",
    licenseNote: "CA license verified",
    checkout: "Patient-pay",
    status: "Compounding",
    eta: "Cold-pack dispatch today",
    prescriber: "Dr. R. Patel, DO (Signed)",
    carrier: "Next-day cold-chain courier",
    timeline: [
      { title: "Patient state verified (CA)", detail: "CA-licensed 503A options shown", done: true },
      { title: "Signed & routed digitally", detail: "Zero fax forms or phone calls", done: true },
      { title: "Pharmacy compounding active", detail: "Custom patient-specific ratio", done: false },
      { title: "Courier tracking pending", detail: "Auto-pushed to dashboard on scan", done: false },
    ],
  },
  {
    id: "SLX-8476",
    preparation: "Glutathione Multi-Dose",
    strength: "200 mg/mL · 30 mL vial",
    pathway: "503B",
    state: "NY",
    pharmacy: "FDA-Registered 503B Facility",
    licenseNote: "NY office-use · Clinic enrolled",
    checkout: "Clinic-pay",
    status: "Delivered",
    eta: "Signed at clinic · 09:14 AM",
    prescriber: "Office-use stock · Clinic account",
    carrier: "Priority overnight courier",
    timeline: [
      { title: "503B facility matched", detail: "Authorized for NY clinic delivery", done: true },
      { title: "Clinic-pay checkout completed", detail: "Separate 503B ledger updated", done: true },
      { title: "Sterility & potency released", detail: "Batch lot record attached", done: true },
      { title: "Delivered to practice", detail: "Signed by clinic inventory lead", done: true },
    ],
  },
  {
    id: "SLX-8469",
    preparation: "Sermorelin Acetate",
    strength: "15 mg lyophilized vial",
    pathway: "503A",
    state: "TX",
    pharmacy: "Licensed 503A Partner",
    licenseNote: "TX license verified",
    checkout: "Clinic-pay",
    status: "In Transit",
    eta: "Next-day courier · Out for delivery",
    prescriber: "K. Brooks, NP (Signed)",
    carrier: "Next-day courier",
    timeline: [
      { title: "TX-licensed partner selected", detail: "Upfront price shown prior to order", done: true },
      { title: "Clinic-pay authorized", detail: "Billed to practice card on file", done: true },
      { title: "Compounded & shipped", detail: "Tracking synced automatically", done: true },
      { title: "Out for patient doorstep", detail: "Delivery confirmation queued", done: false },
    ],
  },
  {
    id: "SLX-8462",
    preparation: "Minoxidil / Finasteride",
    strength: "7% / 0.1% · 60 mL dropper",
    pathway: "503A",
    state: "CA",
    pharmacy: "Licensed 503A Partner",
    licenseNote: "CA license verified",
    checkout: "Patient-pay",
    status: "Delivered",
    eta: "Delivered · Refill reminder Day 25",
    prescriber: "Dr. M. Chen, MD (Signed)",
    carrier: "Tracked priority mail",
    timeline: [
      { title: "Patient state filtered (CA)", detail: "Matched to licensed derm partner", done: true },
      { title: "Patient-pay link completed", detail: "Clinic saved card-handling overhead", done: true },
      { title: "Dispensed & delivered", detail: "Confirmed at patient residence", done: true },
      { title: "Auto refill cadence active", detail: "Keeps patient on protocol", done: true },
    ],
  },
];

const workbenchTabs = [
  {
    id: "discover",
    num: "01",
    title: "State-filtered discovery",
    short: "Discover",
    icon: Search,
    summary: "Pick the patient’s state first. The catalog automatically hides out-of-state pharmacies and surfaces transparent upfront pricing from licensed partners.",
  },
  {
    id: "prescribe",
    num: "02",
    title: "Prescribe & sign in under a minute",
    short: "Prescribe",
    icon: FileCheck2,
    summary: "Build patient-specific 503A scripts with prescriber review built in—plus clear pharmacy routing for DEA-registered EPCS controlled-substance orders.",
  },
  {
    id: "checkout",
    num: "03",
    title: "Clinic-pay or patient-pay checkout",
    short: "Checkout",
    icon: CreditCard,
    summary: "Bill the practice or send a frictionless patient-pay checkout link. 503A patient prescriptions and 503B office-use carts stay cleanly separated.",
  },
  {
    id: "track",
    num: "04",
    title: "Live tracking & refill continuity",
    short: "Track",
    icon: Truck,
    summary: "Watch every order move from pharmacy intake through compounding and carrier delivery—with automated delivery confirmations and refill reminders.",
  },
] as const;

type WorkbenchTabId = (typeof workbenchTabs)[number]["id"];

const discoveryPreviewByState: Record<Exclude<StateFilter, "ALL">, { licensedCount: number; rows: { name: string; partner: string; pathway: "503A" | "503B" }[] }> = {
  TX: {
    licensedCount: 15,
    rows: [
      { name: "NAD+ 200 mg/mL (10 mL)", partner: "Licensed 503A · TX verified", pathway: "503A" },
      { name: "Testosterone Cypionate 200 mg/mL", partner: "FDA-Reg. 503B · Office Use", pathway: "503B" },
      { name: "Sermorelin Acetate 15 mg", partner: "Licensed 503A · TX verified", pathway: "503A" },
    ],
  },
  FL: {
    licensedCount: 14,
    rows: [
      { name: "NAD+ 200 mg/mL (10 mL)", partner: "Licensed 503A · FL verified", pathway: "503A" },
      { name: "B-Complex + MIC Lipotropic 30 mL", partner: "FDA-Reg. 503B · Office Use", pathway: "503B" },
      { name: "Bi-Est / Progesterone Cream", partner: "Licensed 503A · FL verified", pathway: "503A" },
    ],
  },
  CA: {
    licensedCount: 11,
    rows: [
      { name: "Tri-Mix 30 / 1 / 10 mcg (5 mL)", partner: "Licensed 503A · CA verified", pathway: "503A" },
      { name: "Minoxidil 7% / Finasteride 0.1%", partner: "Licensed 503A · CA verified", pathway: "503A" },
      { name: "Glutathione 200 mg/mL (30 mL)", partner: "FDA-Reg. 503B · Office Use", pathway: "503B" },
    ],
  },
  NY: {
    licensedCount: 12,
    rows: [
      { name: "Glutathione 200 mg/mL (30 mL)", partner: "FDA-Reg. 503B · Office Use", pathway: "503B" },
      { name: "Oxytocin Sublingual Troche", partner: "Licensed 503A · NY verified", pathway: "503A" },
      { name: "Estriol / Tretinoin Facial Cream", partner: "Licensed 503A · NY verified", pathway: "503A" },
    ],
  },
};

const routingFlows: Record<"503A" | "503B", { badge: string; nodes: { step: string; title: string; body: string; rule: string; icon: typeof UserRound }[] }> = {
  "503A": {
    badge: "Patient-Specific Prescription Path",
    nodes: [
      {
        step: "01 · Trigger",
        title: "Select named patient & state",
        body: "Start from the patient profile so state residency automatically scopes available pharmacies.",
        rule: "IF state == TX -> show TX-licensed 503A",
        icon: UserRound,
      },
      {
        step: "02 · Gate",
        title: "Prescriber reviews & signs",
        body: "Licensed provider confirms clinical need and signs (or transmits via DEA EPCS for controlled Rx).",
        rule: "REQUIRE valid_rx && provider_license",
        icon: FileCheck2,
      },
      {
        step: "03 · Cart",
        title: "Dedicated 503A checkout",
        body: "Isolated patient-Rx cart supports clinic-pay or patient-pay with upfront pharmacy pricing.",
        rule: "CART = 503A_ONLY · clinic_or_patient_pay",
        icon: CreditCard,
      },
      {
        step: "04 · Fulfill",
        title: "Compound & ship to door",
        body: "Independently licensed 503A pharmacy dispenses directly to the patient or clinic with tracking.",
        rule: "TRACK live_carrier + day25_refill",
        icon: Truck,
      },
    ],
  },
  "503B": {
    badge: "Clinic Office-Use Supply Path",
    nodes: [
      {
        step: "01 · Trigger",
        title: "Select clinic office-use catalog",
        body: "Browse batch-compounded preparations eligible for in-office clinical administration.",
        rule: "CATALOG = FDA_REGISTERED_503B",
        icon: Building2,
      },
      {
        step: "02 · Gate",
        title: "Facility enrollment verified",
        body: "Verify practice credentials once with the participating 503B outsourcing facility.",
        rule: "REQUIRE clinic_enrolled(503B_partner)",
        icon: ShieldCheck,
      },
      {
        step: "03 · Cart",
        title: "Isolated 503B office cart",
        body: "Kept strictly separate from 503A patient orders for clean accounting and regulatory records.",
        rule: "CART = 503B_OFFICE_USE · clinic_pay",
        icon: Layers,
      },
      {
        step: "04 · Fulfill",
        title: "Batch QA & clinic delivery",
        body: "FDA-registered outsourcing facility releases batch-tested stock straight to your practice.",
        rule: "ATTACH lot_coa -> ship_to_clinic",
        icon: FlaskConical,
      },
    ],
  },
};

const comparisonRows = [
  { metric: "Pharmacy access", oldWay: "17 separate contracts, portals & price sheets", newWay: "17 licensed pharmacies in one searchable catalog" },
  { metric: "State compliance", oldWay: "Manually checking which pharmacy ships to which state", newWay: "Automatic catalog filtering by patient state" },
  { metric: "Pricing visibility", oldWay: "Calling or emailing reps to confirm current costs", newWay: "Upfront per-pharmacy price visible before submit" },
  { metric: "503A & 503B carts", oldWay: "Mixed spreadsheets & separate vendor invoices", newWay: "One login with strictly separated 503A & 503B carts" },
  { metric: "Checkout model", oldWay: "Manual card collection or billing workarounds", newWay: "Built-in clinic-pay or patient-pay checkout" },
  { metric: "Order tracking", oldWay: "Playing pharmacy phone tag for tracking numbers", newWay: "Live dashboard tracking, delivery alerts & refills" },
];

type PersonaId = "medspa" | "hormone" | "telehealth" | "weight";

const practicePersonas: {
  id: PersonaId;
  label: string;
  icon: typeof Sparkles;
  headline: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
}[] = [
  {
    id: "medspa",
    label: "Med Spas & Aesthetics",
    icon: Sparkles,
    headline: "Stock in-office wellness & aesthetic protocols without vendor chaos.",
    description: "Pair 503B office-use vials for IV lounges and in-office injections with patient-specific 503A dermatology topicals—all managed by your medical director and front desk in one place.",
    tags: ["503B Office-Use Stock", "Custom Hair & Skin Topicals", "Clinic-Pay & Patient-Pay", "Multi-Location Ready"],
    metrics: [
      { label: "Primary pathways", value: "503B office-use + 503A take-home" },
      { label: "Top categories", value: "Hair & Skin · Wellness · Peptides" },
      { label: "Preferred checkout", value: "Clinic-pay for stock · Patient-pay for Rx" },
      { label: "Operational lift", value: "One workflow instead of many portals" },
    ],
  },
  {
    id: "hormone",
    label: "Hormone & Men’s Health",
    icon: Activity,
    headline: "Run TRT, HRT, and sexual health refills on predictable rails.",
    description: "Compare licensed partner pharmacies across injectable, topical, and troche formulations. Keep DEA-registered EPCS controlled scripts clear and automate refill follow-ups.",
    tags: ["TRT & HRT Formulations", "EPCS / DEA Workflow", "Cold-Chain Shipping", "Automated Refill Reminders"],
    metrics: [
      { label: "Primary pathways", value: "503A patient Rx + 503B in-office" },
      { label: "Top categories", value: "Hormone Therapy · Sexual Health" },
      { label: "Controlled scripts", value: "Order in catalog + send via provider EPCS" },
      { label: "Patient retention", value: "Automated delivery & refill nudges" },
    ],
  },
  {
    id: "telehealth",
    label: "Telehealth & Multi-State",
    icon: MapPin,
    headline: "Scale across all 50 states without rebuilding pharmacy integrations.",
    description: "When patients sign up from TX, CA, FL, or NY, ScriptLinkRx automatically maps each patient’s state to licensed 503A pharmacies so providers never accidentally order from an unlicensed partner.",
    tags: ["50 States + DC Coverage", "State-Filtered Catalog", "Zero Pharmacy Lock-In", "Centralized Tracking"],
    metrics: [
      { label: "State routing", value: "Automatic by patient residency" },
      { label: "Network depth", value: "17 pharmacies · 5,000+ SKUs" },
      { label: "Preferred checkout", value: "Patient-pay or practice billing" },
      { label: "Visibility", value: "Every order & carrier update in one view" },
    ],
  },
  {
    id: "weight",
    label: "Weight & Concierge Clinics",
    icon: Scale,
    headline: "Transparent sourcing for medically supervised longevity and metabolic care.",
    description: "Give providers upfront pharmacy pricing before submitting patient-specific orders, with clear regulatory separation between 503A prescriptions and 503B clinic supply.",
    tags: ["Upfront Pricing", "Post-Shortage 503A Clarity", "Lipotropic & Wellness", "Live Carrier Tracking"],
    metrics: [
      { label: "Primary pathways", value: "Patient-specific 503A · Office 503B" },
      { label: "Compliance posture", value: "Prescriber-documented clinical need" },
      { label: "Pricing transparency", value: "Visible per pharmacy before checkout" },
      { label: "Support model", value: "Dedicated onboarding & live dashboard" },
    ],
  },
];

const responsibilityMatrix = [
  {
    role: "01 · Your Practice & Prescribers",
    title: "Clinical judgment & patient care",
    subtitle: "You keep every clinical decision and the patient relationship.",
    icon: Stethoscope,
    featured: false,
    items: [
      "Evaluate patients and document clinical necessity",
      "Select appropriate preparations, strengths, and protocols",
      "Review & sign 503A prescriptions (and transmit controlled Rx via EPCS)",
      "Choose clinic-pay or patient-pay checkout per order",
    ],
  },
  {
    role: "02 · ScriptLinkRx Platform",
    title: "Ordering, routing & visibility software",
    subtitle: "Technology infrastructure only—ScriptLinkRx never compounds or dispenses.",
    icon: Layers,
    featured: true,
    items: [
      "Filter the catalog automatically by the patient’s state",
      "Display transparent per-pharmacy pricing before submission",
      "Keep 503A patient scripts and 503B office-use carts strictly separated",
      "Sync live shipment tracking, delivery alerts, and refill reminders",
    ],
  },
  {
    role: "03 · Licensed 503A & 503B Pharmacies",
    title: "Compounding, QA & fulfillment",
    subtitle: "Independently licensed pharmacies and FDA-registered facilities.",
    icon: FlaskConical,
    featured: false,
    items: [
      "Maintain state pharmacy licenses and FDA 503B registrations",
      "Review every prescription for clinical & regulatory compliance",
      "Compound, test and release each preparation under their own quality systems",
      "Dispense and ship cold-chain orders to patients or clinics",
    ],
  },
];

const journeySteps = [
  { num: "01", title: "Spot the clinical need", description: "A patient needs a tailored strength or dosage form you cannot stock on-shelf. Select the patient to view licensed options." },
  { num: "02", title: "Submit in under a minute", description: "Choose the preparation, confirm upfront pharmacy pricing, sign as prescriber, and pick clinic-pay or patient-pay." },
  { num: "03", title: "Partner pharmacy compounds", description: "Your order routes cleanly to an independently licensed 503A pharmacy or enrolled 503B facility for compounding and QA." },
  { num: "04", title: "Track every mile live", description: "Shipment status and carrier tracking sync straight into your ScriptLinkRx dashboard—no chasing pharmacy faxes or status calls." },
  { num: "05", title: "Automated follow-up & refills", description: "Delivery confirmations and timely refill reminders keep patients consistent on protocol without manual staff outreach." },
];

const onboardingSteps = [
  { step: "STEP 01", title: "Register or book a demo", body: "Walk through the live catalog with our team or sign up online in minutes." },
  { step: "STEP 02", title: "Verify practice & prescribers", body: "Submit business credentials, NPI, state licenses, and DEA details if prescribing controlled scripts." },
  { step: "STEP 03", title: "Optional 503B enrollment", body: "Enroll directly with FDA-registered 503B outsourcing facilities when your clinic wants office-use supply." },
  { step: "STEP 04", title: "Order across 50 states", body: "Account activates—your staff can immediately compare pricing, submit orders, and track fulfillment." },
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
      { name: "Testosterone Cypionate 200 mg/mL", pathway: "503B", dosageForm: "Office-Use Multi-Dose Vial", note: "In-office administration stock via FDA-registered 503B facility.", image: testosteroneCypionate },
      { name: "Nandrolone Decanoate", pathway: "503A", dosageForm: "Sterile Injectable", note: "Patient-specific prescription compounded to provider protocol.", image: landingAsset("Product-image-3.png") },
      { name: "Bi-Est / Progesterone Cream", pathway: "503A", dosageForm: "Metered Topical Pump", note: "Custom strength ratios tailored to individual patient labs.", image: landingAsset("Product-image-4.png") },
    ],
  },
  {
    id: "weight",
    icon: Scale,
    title: "Weight Management",
    description: "Patient-specific prescriptions and clinic-use metabolic support for medically supervised programs.",
    formulations: [
      { name: "Semaglutide + Pyridoxine (B6)", pathway: "503A", dosageForm: "Patient-Specific Rx", note: "Lawful patient-specific 503A orders with documented clinical need.", image: semaglutideVial },
      { name: "B-Complex + MIC Lipotropic", pathway: "503B", dosageForm: "Office-Use Sterile Vial", note: "Batch-compounded preparation for in-office administration.", image: landingAsset("Product-image-6.png") },
      { name: "L-Carnitine 500 mg/mL", pathway: "503B", dosageForm: "Sterile Injectable", note: "Office-use metabolic support supply from 503B partners.", image: landingAsset("Product-image-1.png") },
    ],
  },
  {
    id: "sexual",
    icon: Heart,
    title: "Sexual Health",
    description: "Patient-specific sterile injectables, rapid-dissolve troches, and topicals.",
    formulations: [
      { name: "Tri-Mix (Papaverine / Phentolamine / PGE1)", pathway: "503A", dosageForm: "Sterile Injectable", note: "Custom strength ratios shipped cold-chain directly to the patient.", image: landingAsset("Product-image-2.png") },
      { name: "Oxytocin Sublingual Troche", pathway: "503A", dosageForm: "Rapid-Dissolve Troche", note: "Patient-specific compounded formulation via licensed 503A.", image: landingAsset("Product-image-5.png") },
      { name: "Scream Cream Topical", pathway: "503A", dosageForm: "Metered Topical Pump", note: "Individually compounded per treating prescriber protocol.", image: landingAsset("Product-image-4.png") },
    ],
  },
  {
    id: "hair-skin",
    icon: Sparkles,
    title: "Hair & Skin",
    description: "Custom dermatology and aesthetic topicals and oral formulations.",
    formulations: [
      { name: "Minoxidil / Finasteride Solution", pathway: "503A", dosageForm: "Topical Dropper", note: "Custom combination scalp solution prepared per named patient.", image: landingAsset("Product-image-1.png") },
      { name: "Estriol / Tretinoin Facial Cream", pathway: "503A", dosageForm: "Airless Topical Pump", note: "Dermatology-grade tailored aesthetic preparation.", image: landingAsset("Product-image-5.png") },
      { name: "GHK-Cu Topical Serum", pathway: "503A", dosageForm: "Topical Preparation", note: "Prepared by independently licensed 503A partner pharmacies.", image: landingAsset("Product-image-4.png") },
    ],
  },
  {
    id: "wellness",
    icon: HeartPulse,
    title: "General Health & Wellness",
    description: "Longevity, recovery, and IV/IM support across injectable, lyophilized, and oral formats.",
    formulations: [
      { name: "NAD+ 200 mg/mL", pathway: "503A", dosageForm: "Sterile Injectable", note: "Cold-chain delivery directly to patient or clinic.", image: nadInjectionVial },
      { name: "Glutathione 200 mg/mL", pathway: "503B", dosageForm: "Multi-Dose Office Vial", note: "In-office IV/IM wellness supply from 503B facility.", image: landingAsset("Product-image-6.png") },
      { name: "Sermorelin Acetate", pathway: "503A", dosageForm: "Lyophilized Vial", note: "Compounded to individualized patient prescription.", image: landingAsset("Product-image-5.png") },
    ],
  },
];

const darkMetrics = [
  { value: "17", label: "Partner Pharmacies", body: "Vetted state-licensed 503A pharmacies and FDA-registered 503B outsourcing facilities." },
  { value: "5,000+", label: "Product SKUs", body: "Compounding formulas and customizable dosage options across five clinical specialties." },
  { value: "1,250+", label: "Clinics Served", body: "Used by medical practices, med spas, men’s health clinics, and telehealth groups." },
  { value: "50 + DC", label: "Nationwide Access", body: "Partner pharmacies licensed across all 50 states and DC, filtered automatically." },
];

const compliancePillars = [
  {
    icon: ShieldCheck,
    title: "Independently licensed pharmacies",
    body: "Every order is filled by a state-licensed 503A compounding pharmacy or FDA-registered 503B outsourcing facility responsible for its own regulatory compliance.",
  },
  {
    icon: FileCheck2,
    title: "Audit-ready records",
    body: "Directions, reason to compound, clinical notes, Rx records, receipts, and order history are retained per patient and per business for audits and board inquiries.",
  },
  {
    icon: Lock,
    title: "DEA & EPCS ready workflow",
    body: "Prescribers with DEA registration build controlled-substance orders in the catalog and transmit scripts from their own e-prescribing software to the named pharmacy.",
  },
  {
    icon: Stethoscope,
    title: "Prescriber-led clinical control",
    body: "Compounded medications are not FDA-approved. Clinical judgment always stays with the licensed treating provider, supported by transparent pricing and clean records.",
  },
];

const certifications = [
  { name: "LegitScript", image: "legitscript-logo.svg" },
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

const clinicGuides = [
  { label: "503A patient-Rx guide", href: "#sourcing" },
  { label: "503B office-use guide", href: "#sourcing" },
  { label: "TRT & hormone sourcing", href: "#coverage-map" },
  { label: "Peptide & wellness catalog", href: "#coverage-map" },
  { label: "Post-shortage GLP-1 rules", href: "#faq" },
  { label: "Med spas & telehealth", href: "#workflows" },
  { label: "50-state license map", href: "#coverage-map" },
  { label: "DEA / EPCS workflow", href: "#quality" },
];

const footerColumns = [
  {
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
    heading: "Solutions",
    links: [
      { label: "503A pharmacy ordering", href: "#sourcing" },
      { label: "503B office-use ordering", href: "#sourcing" },
      { label: "Med spas & clinics", href: "#workflows" },
      { label: "Telehealth groups", href: "#workflows" },
      { label: "Responsibility split", href: "#how-it-works" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "Interactive workspace", href: "#hero" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Coverage by state", href: "#coverage-map" },
      { label: "View Catalog", href: "?view=sales-catalog" },
      { label: "Request a demo", href: "?view=request-demo" },
      { label: "Sales", href: "?view=sales" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "https://scriptlinkrx.com/privacy-policy" },
      { label: "Terms and Services", href: "https://scriptlinkrx.com/terms-and-services" },
      { label: "FAQ & Compliance", href: "#faq" },
      { label: "Sign in", href: "?view=login" },
      { label: "Create account", href: "?view=register" },
    ],
  },
];

function statusTone(status: SampleOrder["status"]) {
  if (status === "Delivered") return "at-pill-emerald";
  if (status === "In Transit") return "at-pill-cobalt";
  if (status === "QA Verified") return "at-pill-violet";
  return "at-pill-amber";
}

export function AttioLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero Workspace interactive state
  const [wsView, setWsView] = useState<WorkspaceView>("all");
  const [wsState, setWsState] = useState<StateFilter>("ALL");
  const [selectedOrderId, setSelectedOrderId] = useState<string>(sampleOrders[0].id);

  // Section 3: Platform Workbench state
  const [wbTab, setWbTab] = useState<WorkbenchTabId>("discover");
  const [wbState, setWbState] = useState<Exclude<StateFilter, "ALL">>("TX");
  const [wbPayMode, setWbPayMode] = useState<"patient" | "clinic">("patient");

  // Section 4: 503A vs 503B Workflow Canvas
  const [activePathway, setActivePathway] = useState<"503A" | "503B">("503A");

  // Section 5: Practice Persona selector
  const [personaId, setPersonaId] = useState<PersonaId>("medspa");

  // Section 6: Order Journey scene stepper
  const [journeyIndex, setJourneyIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Section 7: Specialty explorer
  const [specialtyKey, setSpecialtyKey] = useState<SpecialtyKey>("hormone");

  // Section 9: FAQ accordion
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const filteredOrders = useMemo(() => {
    return sampleOrders.filter((order) => {
      if (wsView === "503A" && order.pathway !== "503A") return false;
      if (wsView === "503B" && order.pathway !== "503B") return false;
      if (wsView === "tracking" && order.status !== "In Transit" && order.status !== "Delivered") return false;
      if (wsState !== "ALL" && order.state !== wsState) return false;
      return true;
    });
  }, [wsView, wsState]);

  const activeOrder = useMemo(() => {
    return filteredOrders.find((o) => o.id === selectedOrderId) ?? filteredOrders[0] ?? sampleOrders[0];
  }, [filteredOrders, selectedOrderId]);

  const activePersona = practicePersonas.find((p) => p.id === personaId) ?? practicePersonas[0];
  const activeSpecialty = specialties.find((s) => s.id === specialtyKey) ?? specialties[0];
  const activeFlow = routingFlows[activePathway];
  const discoveryData = discoveryPreviewByState[wbState];

  return (
    <div className="at-root">
      {/* Slim Top Announcement Bar */}
      <div className="at-announce">
        <div className="at-announce-inner">
          <span className="at-pill at-pill-cobalt at-pill-mono">NETWORK</span>
          <span>17 licensed 503A &amp; FDA-registered 503B pharmacies in one state-filtered catalog.</span>
          <a className="at-announce-link" href="#coverage-map">
            Inspect 50-state coverage <ArrowRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Sticky Minimalist Attio Header */}
      <header className="at-header">
        <div className="at-header-inner">
          <a className="at-brand" href="#hero" aria-label="ScriptLinkRx home">
            <img src={landingAsset("new_logo.svg")} width="26" height="22" alt="" />
            <span>ScriptLinkRx</span>
          </a>

          <nav className="at-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="at-header-actions">
            <VersionMenu value={version} onChange={onVersionChange} />
            <a className="at-login-link" href="?view=login">
              Sign in
            </a>
            <a className="at-btn at-btn-sm at-btn-primary" href="?view=register">
              Get started
            </a>
            <button
              type="button"
              className="at-menu-btn"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="at-mobile-drawer">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <div className="at-mobile-drawer-actions">
              <a className="at-btn at-btn-secondary" href="?view=login" onClick={() => setMobileMenuOpen(false)}>
                Sign in
              </a>
              <a className="at-btn at-btn-primary" href="?view=register" onClick={() => setMobileMenuOpen(false)}>
                Get started
              </a>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          Section 1 — Hero + Interactive Attio Clinical Workspace
         ===================================================================== */}
      <section id="hero" className="at-band at-hero-band">
        <div className="at-frame at-hero-frame">
          <div className="at-hero-copy">
            <div className="at-hero-badge">
              <span className="at-hero-badge-tag">503A &amp; 503B</span>
              <span>Compounding pharmacy infrastructure for modern clinics</span>
            </div>

            <h1 className="at-h1">
              Compounding orders, built for how clinics <em>actually</em> run.
            </h1>

            <p className="at-hero-sub">
              Connect your practice to 17 licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities—with state-filtered catalogs, upfront pricing, clinic-pay or patient-pay checkout, and live tracking in one workspace.
            </p>

            <div className="at-hero-ctas">
              <a className="at-btn at-btn-lg at-btn-primary" href="?view=register">
                Start ordering free <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a className="at-btn at-btn-lg at-btn-secondary" href="?view=request-demo">
                Book a demo
              </a>
              <a className="at-btn at-btn-lg at-btn-ghost" href="?view=sales-catalog">
                View catalog <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="at-hero-meta" aria-label="Platform highlights">
              <span><Check size={14} aria-hidden="true" /> No pharmacy lock-in</span>
              <span><Check size={14} aria-hidden="true" /> Upfront per-pharmacy pricing</span>
              <span><Check size={14} aria-hidden="true" /> Dedicated 503A &amp; 503B carts</span>
            </div>
          </div>

          {/* Interactive Attio-Style Clinical Workspace */}
          <div className="at-workspace-shell" role="region" aria-label="Interactive ScriptLinkRx workspace preview">
            <div className="at-ws-chrome">
              <div className="at-ws-dots" aria-hidden="true">
                <i /><i /><i />
              </div>
              <div className="at-ws-url">
                <Lock size={11} aria-hidden="true" />
                app.scriptlinkrx.com / workspace / orders
              </div>
              <span className="at-ws-sample-tag">Illustrative preview · Fictional orders</span>
            </div>

            <div className="at-ws-body">
              {/* Left Workspace Navigation Rail */}
              <aside className="at-ws-sidebar" aria-label="Workspace views">
                <div className="at-ws-org">
                  <span className="at-ws-org-icon" aria-hidden="true">SL</span>
                  <div>
                    <strong>Apex Health Clinic</strong>
                    <span>50-state network</span>
                  </div>
                </div>

                <div>
                  <p className="at-ws-nav-label">Order Views</p>
                  <div className="at-ws-nav-list">
                    <button type="button" className="at-ws-nav-btn" aria-pressed={wsView === "all"} onClick={() => setWsView("all")}>
                      <span><Layers size={14} aria-hidden="true" /> All Orders</span>
                      <span className="at-ws-nav-count">{sampleOrders.length}</span>
                    </button>
                    <button type="button" className="at-ws-nav-btn" aria-pressed={wsView === "503A"} onClick={() => setWsView("503A")}>
                      <span><UserRound size={14} aria-hidden="true" /> 503A Patient Rx</span>
                      <span className="at-ws-nav-count">{sampleOrders.filter((o) => o.pathway === "503A").length}</span>
                    </button>
                    <button type="button" className="at-ws-nav-btn" aria-pressed={wsView === "503B"} onClick={() => setWsView("503B")}>
                      <span><Building2 size={14} aria-hidden="true" /> 503B Office Use</span>
                      <span className="at-ws-nav-count">{sampleOrders.filter((o) => o.pathway === "503B").length}</span>
                    </button>
                    <button type="button" className="at-ws-nav-btn" aria-pressed={wsView === "tracking"} onClick={() => setWsView("tracking")}>
                      <span><Truck size={14} aria-hidden="true" /> Live Shipments</span>
                      <span className="at-ws-nav-count">{sampleOrders.filter((o) => o.status === "In Transit" || o.status === "Delivered").length}</span>
                    </button>
                  </div>
                </div>

                <div className="at-ws-sidebar-note">
                  <strong>Separate carts enforced</strong>
                  503A named-patient scripts and 503B clinic office-use orders never mix at checkout.
                </div>
              </aside>

              {/* Center Relational Data Table */}
              <div className="at-ws-main">
                <div className="at-ws-toolbar">
                  <div className="at-ws-filters" role="group" aria-label="Filter orders by patient state">
                    <span className="at-ws-filter-label">
                      <MapPin size={13} aria-hidden="true" /> Patient state:
                    </span>
                    {(["ALL", "TX", "FL", "CA", "NY"] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        className="at-state-chip"
                        aria-pressed={wsState === st}
                        onClick={() => setWsState(st)}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <a className="at-btn at-btn-sm at-btn-cobalt" href="?view=sales-catalog">
                    + New order
                  </a>
                </div>

                <div className="at-ws-table-wrap">
                  <table className="at-ws-table">
                    <thead>
                      <tr>
                        <th>Preparation</th>
                        <th>Pathway</th>
                        <th>State</th>
                        <th>Checkout</th>
                        <th>Order</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.length ? (
                        filteredOrders.map((order) => (
                          <tr
                            key={order.id}
                            className="at-ws-row"
                            data-selected={activeOrder.id === order.id}
                            tabIndex={0}
                            onClick={() => setSelectedOrderId(order.id)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setSelectedOrderId(order.id);
                              }
                            }}
                          >
                            <td>
                              <div className="at-ws-prep">
                                <strong>{order.preparation}</strong>
                                <span>{order.strength}</span>
                              </div>
                            </td>
                            <td>
                              <span className={`at-pill at-pill-mono ${order.pathway === "503A" ? "at-pill-emerald" : "at-pill-cobalt"}`}>
                                {order.pathway}
                              </span>
                            </td>
                            <td>
                              <span className="at-pill at-pill-mono">{order.state}</span>
                            </td>
                            <td>
                              <span className={`at-pill ${order.checkout === "Patient-pay" ? "at-pill-violet" : ""}`}>
                                {order.checkout}
                              </span>
                            </td>
                            <td className="at-ws-price">{order.id}</td>
                            <td>
                              <span className={`at-pill ${statusTone(order.status)}`}>
                                <span className="at-dot" aria-hidden="true" />
                                {order.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6} style={{ padding: "28px 16px", textAlign: "center", color: "var(--at-muted)" }}>
                            No sample orders match that state + view filter. Try switching to <strong>ALL</strong> states.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right Attio Side-Peek Record Inspector */}
              <aside className="at-ws-inspector" aria-label="Selected order record details">
                <div>
                  <div className="at-insp-top">
                    <span className="at-insp-id">{activeOrder.id}</span>
                    <span className={`at-pill ${statusTone(activeOrder.status)}`}>
                      <span className="at-dot" aria-hidden="true" />
                      {activeOrder.status}
                    </span>
                  </div>
                  <h2 className="at-insp-title" style={{ marginTop: 8 }}>{activeOrder.preparation}</h2>
                  <p className="at-insp-sub">{activeOrder.strength}</p>
                </div>

                <dl className="at-insp-kv">
                  <div>
                    <dt>Fulfilled by</dt>
                    <dd>{activeOrder.pharmacy}</dd>
                  </div>
                  <div>
                    <dt>License check</dt>
                    <dd>{activeOrder.licenseNote}</dd>
                  </div>
                  <div>
                    <dt>Authorization</dt>
                    <dd>{activeOrder.prescriber}</dd>
                  </div>
                  <div>
                    <dt>Checkout</dt>
                    <dd>{activeOrder.checkout} · Price shown upfront</dd>
                  </div>
                  <div>
                    <dt>Fulfillment</dt>
                    <dd>{activeOrder.eta}</dd>
                  </div>
                </dl>

                <div className="at-insp-timeline">
                  <p className="at-insp-timeline-title">Order audit trail</p>
                  {activeOrder.timeline.map((item) => (
                    <div key={item.title} className="at-insp-step" data-done={item.done}>
                      <span className="at-insp-step-dot" aria-hidden="true">
                        <Check size={11} strokeWidth={2.5} />
                      </span>
                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          Section 2 — Partner Pharmacy Hairline Logo Grid & Facts Strip
         ===================================================================== */}
      <section id="our-partners" className="at-band">
        <div className="at-frame at-frame-flush">
          <div className="at-partners-head">
            <p>
              <strong>One connected network</strong> across vetted 503A compounding pharmacies &amp; FDA-registered 503B facilities.
            </p>
            <span className="at-pill at-pill-mono">Logos belong to their respective owners</span>
          </div>

          <div className="at-logo-grid" aria-label="Partner compounding pharmacies">
            {partnerLogos.map((partner) => (
              <div key={partner.name} className="at-logo-cell">
                <img src={partner.image} alt="" loading="lazy" decoding="async" />
                <span>{partner.name}</span>
              </div>
            ))}
          </div>

          <div className="at-facts-strip">
            {partnerFacts.map((fact) => (
              <div key={fact.label} className="at-fact-cell">
                <div className="at-fact-val">{fact.value}</div>
                <div className="at-fact-label">{fact.label}</div>
                <div className="at-fact-sub">{fact.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          Section 3 — Interactive Job-Named Platform Workbench (Attio 4-Tab)
         ===================================================================== */}
      <section id="platform" className="at-band at-band-subtle">
        <div className="at-frame">
          <div className="at-sec-head">
            <p className="at-kicker">
              <span className="at-kicker-num">01</span>
              Platform Workbench
            </p>
            <h2 className="at-h2">Every clinical handoff, engineered for clarity.</h2>
            <p className="at-lead">
              Traditional retail e-prescribing tools break down on cash-pay and custom compounded therapies. ScriptLinkRx gives clinics one structured workflow from state discovery to patient delivery.
            </p>
          </div>

          <div className="at-workbench">
            <div className="at-wb-tabs" role="tablist" aria-label="Core platform capabilities">
              {workbenchTabs.map((tab) => {
                const Icon = tab.icon;
                const active = wbTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className="at-wb-tab"
                    onClick={() => setWbTab(tab.id)}
                  >
                    <div className="at-wb-tab-head">
                      <span className="at-wb-icon" aria-hidden="true">
                        <Icon size={15} />
                      </span>
                      <strong>{tab.title}</strong>
                    </div>
                    <p>{tab.summary}</p>
                  </button>
                );
              })}
            </div>

            <div className="at-wb-stage" role="tabpanel" aria-live="polite">
              {wbTab === "discover" && (
                <div className="at-wb-card">
                  <div className="at-wb-card-bar">
                    <span className="at-wb-card-title">
                      <Search size={15} aria-hidden="true" />
                      State-Licensed Catalog Filter
                    </span>
                    <div className="at-ws-filters" role="group" aria-label="Test state catalog filtering">
                      {(["TX", "FL", "CA", "NY"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          className="at-state-chip"
                          aria-pressed={wbState === st}
                          onClick={() => setWbState(st)}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="at-wb-card-body">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                      <span className="at-pill at-pill-emerald">
                        <span className="at-dot" aria-hidden="true" />
                        {discoveryData.licensedCount} partner pharmacies licensed to ship to {wbState}
                      </span>
                      <span style={{ fontSize: 12, color: "var(--at-muted)" }}>Unlicensed options hidden automatically</span>
                    </div>
                    {discoveryData.rows.map((row) => (
                      <div key={row.name} className="at-wb-mini-row">
                        <div>
                          <strong>{row.name}</strong>
                          <span>{row.partner}</span>
                        </div>
                        <div className="at-wb-mini-right">
                          <span className={`at-pill at-pill-mono ${row.pathway === "503A" ? "at-pill-emerald" : "at-pill-cobalt"}`}>
                            {row.pathway}
                          </span>
                          <span className="at-pill">Price shown upfront</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {wbTab === "prescribe" && (
                <div className="at-wb-card">
                  <div className="at-wb-card-bar">
                    <span className="at-wb-card-title">
                      <FileCheck2 size={15} aria-hidden="true" />
                      Prescriber Review &amp; Controlled-Substance Routing
                    </span>
                    <span className="at-pill at-pill-cobalt">DEA / EPCS Ready</span>
                  </div>
                  <div className="at-wb-card-body">
                    <div className="at-wb-mini-row">
                      <div>
                        <strong>Patient &amp; Clinical Need</strong>
                        <span>Alex Morgan (TX) · Custom dosage &amp; delivery form documented</span>
                      </div>
                      <span className="at-pill at-pill-emerald">Verified</span>
                    </div>
                    <div className="at-wb-mini-row">
                      <div>
                        <strong>Non-Controlled 503A Prescriptions</strong>
                        <span>Licensed provider reviews &amp; signs directly inside the ScriptLinkRx order flow</span>
                      </div>
                      <span className="at-pill at-pill-cobalt">In-Portal Sign</span>
                    </div>
                    <div className="at-wb-mini-row">
                      <div>
                        <strong>Controlled Substances (DEA Registered)</strong>
                        <span>Order built in catalog; prescriber transmits script via their own EPCS software to the named pharmacy</span>
                      </div>
                      <span className="at-pill at-pill-violet">EPCS Handoff</span>
                    </div>
                  </div>
                </div>
              )}

              {wbTab === "checkout" && (
                <div className="at-wb-card">
                  <div className="at-wb-card-bar">
                    <span className="at-wb-card-title">
                      <CreditCard size={15} aria-hidden="true" />
                      Flexible Checkout &amp; Cart Isolation
                    </span>
                    <div className="at-wb-pay-toggle" role="group" aria-label="Preview payment mode">
                      <button type="button" aria-pressed={wbPayMode === "patient"} onClick={() => setWbPayMode("patient")}>
                        Patient-pay
                      </button>
                      <button type="button" aria-pressed={wbPayMode === "clinic"} onClick={() => setWbPayMode("clinic")}>
                        Clinic-pay
                      </button>
                    </div>
                  </div>
                  <div className="at-wb-card-body">
                    <div className="at-wb-mini-row">
                      <div>
                        <strong>{wbPayMode === "patient" ? "Secure Patient Checkout Link" : "Practice Card / Invoice Settlement"}</strong>
                        <span>
                          {wbPayMode === "patient"
                            ? "Patient pays the transparent pharmacy total directly—reducing clinic card-handling overhead."
                            : "Practice settles the order directly inside ScriptLinkRx with clean per-order ledger records."}
                        </span>
                      </div>
                      <span className="at-pill at-pill-violet">Total shown before submit</span>
                    </div>
                    <div className="at-wb-mini-row">
                      <div>
                        <strong>503A Cart · Named Patient Prescription</strong>
                        <span>NAD+ 200 mg/mL (10 mL) · Routed to TX-licensed 503A partner</span>
                      </div>
                      <span className="at-pill at-pill-emerald">Cart A · Isolated</span>
                    </div>
                    <div className="at-wb-mini-row">
                      <div>
                        <strong>503B Cart · Clinic Office-Use Supply</strong>
                        <span>Testosterone Cypionate 5-pack · FDA-registered 503B facility</span>
                      </div>
                      <span className="at-pill at-pill-cobalt">Cart B · Isolated</span>
                    </div>
                  </div>
                </div>
              )}

              {wbTab === "track" && (
                <div className="at-wb-card">
                  <div className="at-wb-card-bar">
                    <span className="at-wb-card-title">
                      <Truck size={15} aria-hidden="true" />
                      Live Fulfillment &amp; Refill Automation
                    </span>
                    <span className="at-pill at-pill-emerald">
                      <span className="at-dot" aria-hidden="true" />
                      Carrier synced
                    </span>
                  </div>
                  <div className="at-wb-card-body">
                    <div className="at-wb-mini-row">
                      <div>
                        <strong>Order Received &amp; Compounding</strong>
                        <span>Partner pharmacy verifies Rx and prepares cold-chain vial</span>
                      </div>
                      <span className="at-pill at-pill-emerald">Completed</span>
                    </div>
                    <div className="at-wb-mini-row">
                      <div>
                        <strong>Carrier Handoff &amp; Live Tracking</strong>
                        <span>Carrier tracking pushed straight to your clinic dashboard</span>
                      </div>
                      <span className="at-pill at-pill-cobalt">In Transit</span>
                    </div>
                    <div className="at-wb-mini-row">
                      <div>
                        <strong>Delivery Confirmation &amp; Refill Cadence</strong>
                        <span>Automated delivery notification + Day-25 refill reminder to keep patients on protocol</span>
                      </div>
                      <span className="at-pill at-pill-violet">Armed</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="at-wb-foot">
                <span>Illustrative workflow preview · Fictional sample data</span>
                <a className="at-announce-link" href="?view=sales-catalog">
                  Explore live catalog <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          Section 4 — Attio Workflow Canvas: 503A vs 503B Routing Clarity
         ===================================================================== */}
      <section id="sourcing" className="at-band">
        <div className="at-frame">
          <div className="at-sec-head at-sec-head-split">
            <div>
              <p className="at-kicker">
                <span className="at-kicker-num">02</span>
                503A &amp; 503B Architecture
              </p>
              <h2 className="at-h2">Patient prescriptions and office stock—unified, never mixed.</h2>
              <p className="at-lead">
                Toggle between pathways to see how ScriptLinkRx enforces FDA’s distinction between 503A patient-specific dispensing and 503B outsourcing-facility office supply.
              </p>
            </div>

            <div className="at-path-switch" role="group" aria-label="Select compounding pathway">
              <button
                type="button"
                className="at-path-btn"
                aria-pressed={activePathway === "503A"}
                onClick={() => setActivePathway("503A")}
              >
                <UserRound size={15} aria-hidden="true" />
                503A · Patient Rx
              </button>
              <button
                type="button"
                className="at-path-btn"
                aria-pressed={activePathway === "503B"}
                onClick={() => setActivePathway("503B")}
              >
                <Building2 size={15} aria-hidden="true" />
                503B · Office Use
              </button>
            </div>
          </div>

          {/* Attio-style Dotted Workflow Node Canvas */}
          <div className="at-flow-canvas" aria-live="polite">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18, flexWrap: "wrap", gap: 10 }}>
              <span className={`at-pill at-pill-mono ${activePathway === "503A" ? "at-pill-emerald" : "at-pill-cobalt"}`}>
                <span className="at-dot" aria-hidden="true" />
                {activeFlow.badge}
              </span>
              <span style={{ fontFamily: "var(--at-mono)", fontSize: 11.5, color: "var(--at-muted)" }}>
                ROUTING RULE ENGINE · AUTOMATIC CART SEPARATION
              </span>
            </div>

            <div className="at-flow-nodes">
              {activeFlow.nodes.map((node, idx) => {
                const Icon = node.icon;
                return (
                  <div key={node.title} className="at-flow-node" data-active={idx === 2}>
                    <div className="at-flow-node-head">
                      <span className="at-pill at-pill-mono">{node.step}</span>
                      <span className="at-flow-node-icon" aria-hidden="true">
                        <Icon size={15} />
                      </span>
                    </div>
                    <h3>{node.title}</h3>
                    <p>{node.body}</p>
                    <div className="at-flow-rule">{node.rule}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Side-by-Side 503A vs 503B Reference Cards */}
          <div className="at-dual-grid">
            <article className="at-pathway-card" data-highlighted={activePathway === "503A"}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <span className="at-pill at-pill-emerald at-pill-mono">503A · PATIENT-SPECIFIC</span>
                <span style={{ fontSize: 12.5, color: "var(--at-muted)" }}>State-licensed pharmacies</span>
              </div>
              <h3>Tailored prescriptions for one named patient</h3>
              <p>
                Compounded individually pursuant to a valid patient-specific prescription signed by a licensed provider and dispensed by a pharmacy licensed in the patient’s state.
              </p>
              <ul className="at-check-list">
                <li><Check size={15} aria-hidden="true" /> Shipped directly to the patient’s doorstep or to your clinic</li>
                <li><Check size={15} aria-hidden="true" /> Supports both clinic-pay and direct patient-pay checkout</li>
                <li><Check size={15} aria-hidden="true" /> Automatic catalog filtering by the patient’s state of residence</li>
              </ul>
              <div style={{ paddingTop: 6 }}>
                <a className="at-btn at-btn-sm at-btn-secondary" href="?view=sales-catalog">
                  Browse 503A catalog <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="at-pathway-card" data-highlighted={activePathway === "503B"}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <span className="at-pill at-pill-cobalt at-pill-mono">503B · OFFICE USE</span>
                <span style={{ fontSize: 12.5, color: "var(--at-muted)" }}>FDA-registered facilities</span>
              </div>
              <h3>Batch-compounded supply for in-office administration</h3>
              <p>
                Eligible office-use preparations produced in batches by FDA-registered 503B outsourcing facilities under cGMP standards, shipped straight to your practice after enrollment.
              </p>
              <ul className="at-check-list">
                <li><Check size={15} aria-hidden="true" /> Dedicated clinic-use cart strictly separated from 503A scripts</li>
                <li><Check size={15} aria-hidden="true" /> Streamlined one-time clinic enrollment with partner facilities</li>
                <li><Check size={15} aria-hidden="true" /> Transparent upfront pricing and batch lot documentation</li>
              </ul>
              <div style={{ paddingTop: 6 }}>
                <a className="at-btn at-btn-sm at-btn-secondary" href="?view=sales-catalog">
                  Browse 503B office-use <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          Section 5 — Old Way vs ScriptLinkRx + Built for Every Practice Model
         ===================================================================== */}
      <section id="workflows" className="at-band at-band-subtle">
        <div className="at-frame">
          <div className="at-sec-head">
            <p className="at-kicker">
              <span className="at-kicker-num">03</span>
              Operational Relief
            </p>
            <h2 className="at-h2">Stop playing pharmacy phone tag.</h2>
            <p className="at-lead">
              Replace fragmented pharmacy logins, manual fax sheets, and blind pricing with one predictable operating system—tailored to your clinic’s care model.
            </p>
          </div>

          <div className="at-compare-grid">
            <div className="at-compare-card">
              <div className="at-compare-head">
                <h3>The fragmented old way</h3>
                <span className="at-pill at-pill-rose">High staff overhead</span>
              </div>
              <div className="at-compare-rows">
                {comparisonRows.map((row) => (
                  <div key={row.metric} className="at-compare-row">
                    <span>{row.metric}</span>
                    <strong style={{ color: "var(--at-ink-2)" }}>{row.oldWay}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="at-compare-card at-compare-card-new">
              <div className="at-compare-head">
                <h3>With ScriptLinkRx</h3>
                <span className="at-pill at-pill-cobalt">One unified workspace</span>
              </div>
              <div className="at-compare-rows">
                {comparisonRows.map((row) => (
                  <div key={row.metric} className="at-compare-row">
                    <span>{row.metric}</span>
                    <strong>
                      <Check size={15} style={{ color: "var(--at-cobalt)", flex: "none" }} aria-hidden="true" />
                      {row.newWay}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Competitor-inspired Practice Model Selector in Attio UI */}
          <div className="at-persona-block" role="region" aria-label="Solutions by practice type">
            <div className="at-persona-tabs" role="tablist" aria-label="Choose your practice model">
              {practicePersonas.map((persona) => {
                const Icon = persona.icon;
                return (
                  <button
                    key={persona.id}
                    type="button"
                    role="tab"
                    aria-selected={personaId === persona.id}
                    className="at-persona-tab"
                    onClick={() => setPersonaId(persona.id)}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{persona.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="at-persona-panel" role="tabpanel" aria-live="polite">
              <div>
                <span className="at-pill at-pill-cobalt at-pill-mono">BUILT FOR {activePersona.label.toUpperCase()}</span>
                <h3 style={{ marginTop: 12 }}>{activePersona.headline}</h3>
                <p>{activePersona.description}</p>
                <div className="at-persona-tags">
                  {activePersona.tags.map((tag) => (
                    <span key={tag} className="at-pill">{tag}</span>
                  ))}
                </div>
                <div style={{ marginTop: 22 }}>
                  <a className="at-btn at-btn-sm at-btn-primary" href="?view=request-demo">
                    See a walkthrough for {activePersona.label} <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="at-persona-metrics">
                {activePersona.metrics.map((m) => (
                  <div key={m.label} className="at-persona-metric-row">
                    <span>{m.label}</span>
                    <strong>{m.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          Section 6 — Responsibility Split, Interactive Order Journey & Onboarding
         ===================================================================== */}
      <section id="how-it-works" className="at-band">
        <div className="at-frame">
          <div className="at-sec-head">
            <p className="at-kicker">
              <span className="at-kicker-num">04</span>
              How It Works &amp; Clear Boundaries
            </p>
            <h2 className="at-h2">Crystal-clear responsibilities from order to doorstep.</h2>
            <p className="at-lead">
              ScriptLinkRx is software infrastructure—not a pharmacy. Every party stays cleanly within its licensed scope while sharing one real-time operational thread.
            </p>
          </div>

          {/* 3-Column Competitor Trust Matrix: Who Handles What */}
          <div className="at-resp-grid">
            {responsibilityMatrix.map((col) => {
              const Icon = col.icon;
              return (
                <article key={col.role} className={`at-resp-card${col.featured ? " at-resp-card-center" : ""}`}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                    <span className="at-resp-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <span className={`at-pill at-pill-mono ${col.featured ? "at-pill-cobalt" : ""}`}>{col.role}</span>
                  </div>
                  <h3>{col.title}</h3>
                  <p>{col.subtitle}</p>
                  <ul className="at-check-list">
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

          {/* Interactive 5-Step Order Journey reusing JourneyScenes */}
          <div className="at-journey-panel" aria-label="Five-step order lifecycle">
            <div className="at-journey-visual">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <span className="at-pill at-pill-cobalt at-pill-mono">
                  STEP {journeySteps[journeyIndex].num} / 05
                </span>
                <span style={{ fontSize: 12, color: "var(--at-muted)" }}>Interactive order preview</span>
              </div>
              <div style={{ flex: 1, display: "grid", placeItems: "center", minHeight: 310 }}>
                <JourneyScenes index={journeyIndex} reduced={reducedMotion} />
              </div>
            </div>

            <div className="at-journey-steps" role="list">
              {journeySteps.map((step, idx) => (
                <button
                  key={step.num}
                  type="button"
                  className="at-journey-btn"
                  aria-current={journeyIndex === idx ? "step" : undefined}
                  onClick={() => setJourneyIndex(idx)}
                >
                  <span className="at-journey-num">{step.num}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 4-Step Fast Clinic Onboarding Strip */}
          <div className="at-onboard-strip" aria-label="Clinic onboarding timeline">
            {onboardingSteps.map((s) => (
              <div key={s.step} className="at-onboard-step">
                <span>{s.step}</span>
                <strong>{s.title}</strong>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          Section 7 — Specialties Explorer & Interactive 50-State Coverage Map
         ===================================================================== */}
      <section className="at-band at-band-subtle">
        <div className="at-frame">
          <div className="at-sec-head at-sec-head-split">
            <div>
              <p className="at-kicker">
                <span className="at-kicker-num">05</span>
                Catalog &amp; Coverage
              </p>
              <h2 className="at-h2">Five clinical specialties. All 50 states and DC.</h2>
              <p className="at-lead">
                Explore example compounded formulations across hormone therapy, metabolic care, sexual health, dermatology, and wellness—then click any state below to inspect licensed partner coverage.
              </p>
            </div>
            <a className="at-btn at-btn-secondary" href="?view=sales-catalog">
              Open full catalog <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="at-spec-bar" role="group" aria-label="Filter formulations by clinical specialty">
            {specialties.map((spec) => {
              const Icon = spec.icon;
              return (
                <button
                  key={spec.id}
                  type="button"
                  className="at-spec-pill"
                  aria-pressed={specialtyKey === spec.id}
                  onClick={() => setSpecialtyKey(spec.id)}
                >
                  <Icon size={14} aria-hidden="true" />
                  {spec.title}
                </button>
              );
            })}
          </div>

          <div className="at-spec-cards" aria-live="polite">
            {activeSpecialty.formulations.map((item) => (
              <article key={item.name} className="at-vial-card">
                <div className="at-vial-media">
                  <span className={`at-pill at-pill-mono ${item.pathway === "503A" ? "at-pill-emerald" : "at-pill-cobalt"}`}>
                    {item.pathway}
                  </span>
                  <img src={item.image} alt={item.name} loading="lazy" decoding="async" />
                </div>
                <div className="at-vial-body">
                  <span className="at-vial-form">{item.dosageForm}</span>
                  <strong>{item.name}</strong>
                  <p>{item.note}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Reuses existing interactive US Coverage Map */}
          <div className="at-coverage-wrap">
            <LandingCoverage />
            <div className="at-coverage-note">
              <span>Coverage map reflects the checked-in public directory snapshot. Live catalog filters in real time by patient state.</span>
              <a className="at-announce-link" href="?view=register">
                Verify coverage for your clinic <ArrowRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          Section 8 — Dark Enterprise Trust, Compliance & Testimonials (#101112)
         ===================================================================== */}
      <section id="quality" className="at-band at-band-dark">
        <div className="at-frame">
          <div className="at-sec-head">
            <p className="at-kicker">
              <span className="at-kicker-num">06</span>
              Compliance, Quality &amp; Scale
            </p>
            <h2 className="at-h2">Built for clinical rigor, with every role kept clear.</h2>
            <p className="at-lead">
              Every pharmacy partner operates under its own state licenses or FDA 503B registration. ScriptLinkRx keeps the ordering, signing, and record trail around them clear.
            </p>
          </div>

          <div className="at-dark-metrics">
            {darkMetrics.map((m) => (
              <div key={m.label} className="at-dark-metric">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
                <p>{m.body}</p>
              </div>
            ))}
          </div>

          <div className="at-compliance-grid">
            {compliancePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="at-compliance-card">
                  <span className="at-compliance-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.body}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="at-cert-row">
            <p>
              ScriptLinkRx is LegitScript certified. It is not a pharmacy or a prescriber and does not compound, dispense, or ship. Compounded medications are not FDA-approved.
            </p>
            <div className="at-cert-logos" aria-label="Certification">
              {certifications.map((cert) => (
                <div key={cert.name} className="at-cert-pill">
                  <img src={landingAsset(cert.image)} alt={cert.name} loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* =====================================================================
          Section 9 — Live 10-Question FAQ Accordion & Clinic Guides
         ===================================================================== */}
      <section id="faq" className="at-band">
        <div className="at-frame">
          <div className="at-faq-layout">
            <div className="at-faq-aside">
              <div>
                <p className="at-kicker">
                  <span className="at-kicker-num">07</span>
                  Questions &amp; Compliance
                </p>
                <h2 className="at-h2">Straight answers for clinics &amp; prescribers.</h2>
                <p className="at-lead">
                  Everything your clinical and operations team needs to know about 503A vs. 503B ordering, post-shortage GLP-1 rules, DEA controlled scripts, and onboarding.
                </p>
              </div>

              <div className="at-guides-box">
                <h3>Clinic Quick Guides</h3>
                <div className="at-guide-chips">
                  {clinicGuides.map((g) => (
                    <a key={g.label} href={g.href} className="at-guide-chip">
                      {g.label}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <a className="at-btn at-btn-secondary" href="?view=request-demo">
                  Talk to our onboarding team <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="at-faq-list">
              {clinicFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="at-faq-item">
                    <button
                      type="button"
                      className="at-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={17} aria-hidden="true" />
                    </button>
                    {isOpen && <div className="at-faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          Section 10 — Closing CTA Banner & Structured Dark Footer
         ===================================================================== */}
      <section id="cta" className="at-band at-band-subtle">
        <div className="at-frame at-frame-compact">
          <div className="at-cta-card">
            <div className="at-cta-copy">
              <span className="at-pill at-pill-cobalt at-pill-mono">GET STARTED</span>
              <h2 style={{ marginTop: 14 }}>Run compounding from one calm, connected workspace.</h2>
              <p>
                Join 1,250+ clinics, med spas, and telehealth teams ordering across 17 licensed 503A and 503B pharmacies nationwide.
              </p>
            </div>
            <div className="at-cta-actions">
              <a className="at-btn at-btn-lg at-btn-primary" href="?view=register">
                Create free account <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a className="at-btn at-btn-lg at-btn-secondary" href="?view=request-demo">
                Request a demo
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="at-footer">
        <div className="at-frame at-frame-compact">
          <div className="at-footer-top">
            <div className="at-footer-brand">
              <a className="at-brand" href="#hero" aria-label="ScriptLinkRx home">
                <img src={landingAsset("new_logo.svg")} width="26" height="22" alt="" />
                <span>ScriptLinkRx</span>
              </a>
              <p>
                Compounding medications ordering platform connecting healthcare practices with independently licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities.
              </p>
              <p style={{ fontSize: 12, color: "#767d8a" }}>
                ScriptLinkRx is not a pharmacy and does not compound or dispense medications. Compounded medications are not FDA-approved.
              </p>
            </div>

            {footerColumns.map((col) => (
              <div key={col.heading} className="at-footer-col">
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

          <div className="at-footer-bottom">
            <p>© 2026 <a href="https://scriptlinkrx.com">ScriptLinkRx</a>. All rights reserved.</p>
            <div className="at-footer-meta">
              <a href="https://www.linkedin.com/company/scriptlinkrx" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://www.instagram.com/scriptlinkrx" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="#hero" style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                Back to top <ArrowUp size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
