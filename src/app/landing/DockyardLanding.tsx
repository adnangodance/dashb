import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Menu, Plus, X } from "lucide-react";
import "@fontsource-variable/inter";
import "@fontsource-variable/geist-mono";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import partners from "./partners.json";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import "./LandingDockyard.css";

// "Terminal yard" (id dockyard), laid out after terminal-industries.com (December 2026): a floating
// grey glass nav with mono buttons (lime, white, grey), a pinned cinematic hero that scrolls from a
// sunset silhouette into a wireframe on black, a statement that lights up word by word on a dark
// grid, logo and fact grids with plus marks at the crossings, grey cards with mono labels, a
// notched dark-teal result card, a sticky notched media panel beside copy that turns lime as it
// becomes active, a tabbed card carousel, FAQ tabs and a dark teal close.
// Copy follows the live scriptlinkrx.com. The pharmacy lists read the bundled licensing snapshot;
// the order shown in figures is fictional.

const SITE = "https://scriptlinkrx.com";
// Partner pharmacies on the network, as the live site states it. Per-state lists are computed
// from the bundled licensing snapshot.
const partnerCount = 17;

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "503A & 503B", href: "#lanes" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
];

const licensedStates = coverage.states.filter(state => state.id).sort((a, b) => a.name.localeCompare(b.name));
const quickStates = ["TX", "CA", "FL", "NY", "IL"].filter(id => licensedStates.some(state => state.id === id));
const texas = licensedStates.find(state => state.id === "TX") ?? licensedStates[0];
const initials = (name: string) => name.split(" ").map(word => word[0]).join("").slice(0, 2).toUpperCase();
// Where each state's centre sits on the map, for the glowing nodes of the wireframe.
const nodes = coverage.markers.map(marker => {
  const [x, y] = (marker.transform.match(/-?[\d.]+/g) ?? ["0", "0"]).map(Number);
  return { id: marker.id, x, y };
});

const manifesto = [
  `${partnerCount} pharmacies used to mean ${partnerCount} logins, ${partnerCount} workflows and a stack of vendors…`,
  "…now it is one login, one workflow, one connected platform.",
];

const lanes = [
  { id: "503A", tag: "Patient-specific", name: "Patient prescriptions", rows: [["Made for", "One named patient"], ["Requires", "A prescription signed by a licensed prescriber"], ["Filled by", "A state-licensed 503A pharmacy"], ["Ships to", "Your clinic or the patient"]] },
  { id: "503B", tag: "Office-use", name: "Office-use supply", rows: [["Made for", "In-office administration"], ["Requires", "Enrollment with the facility"], ["Filled by", "An FDA-registered 503B facility"], ["Ships to", "Your practice"]] },
];

const paths = [
  { art: "vials", label: "503A · Patient-specific", title: "Order for One Named Patient", body: "A licensed prescriber signs the prescription, a state-licensed 503A pharmacy fills it, and it ships to your clinic or straight to the patient.", action: "503A ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
  { art: "boxes", label: "503B · Office-use", title: "Stock Medications for In-Office Use", body: "Enroll with an FDA-registered 503B facility and order office-use supply shipped to your practice. Separate cart, same account.", action: "503B ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
  { art: "map", label: "All 50 states", title: "Order for Patients in Any State", body: "Partner pharmacies hold licenses across all 50 states. The catalog only shows products from pharmacies that can lawfully ship to the patient’s state.", action: "See coverage", href: "#coverage-map" },
] as const;

const benefits = [
  { title: "See Only Licensed Pharmacies", body: "Select the patient and the catalog shows only products from pharmacies licensed to ship to their state." },
  { title: "Price Before You Order", body: "Compare partner pharmacies in one catalog, then check out with clinic-pay or patient-pay." },
  { title: "Track Every Order", body: "Live tracking is pushed to your dashboard. Delivery confirmations and refill reminders go out on their own." },
  { title: "Separate Carts, One Account", body: "Patient prescriptions and office-use orders stay in separate carts and records, under one login." },
];

// The live site's five-step order journey, each step tagged with who acts.
const journey = [
  { tab: "Spot", owner: "Your clinic", title: "Spot the Need", body: "A patient needs a custom formula, strength, or delivery method you can’t stock. With ScriptLinkRx, you say yes anyway." },
  { tab: "Submit", owner: "Your clinic", title: "Submit in Clicks", body: "Build the order in the portal — prescriber, patient, product — and send it in under a minute. No paperwork, no faxes." },
  { tab: "Compound", owner: "Partner pharmacy", title: "The Pharmacy Compounds It", body: "Your order routes to a partner pharmacy licensed in the patient’s state, which compounds and dispenses it." },
  { tab: "Track", owner: "ScriptLinkRx", title: "Track Every Mile", body: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically." },
  { tab: "Follow up", owner: "ScriptLinkRx", title: "Follow-Up Handled", body: "Delivery confirmations and refill reminders go out on their own." },
];

const roles = [
  { title: "Your prescriber", items: ["Decides the treatment for each patient", "Signs every prescription for an identified patient", "Sends controlled-substance prescriptions from their own e-prescribing software"] },
  { title: "ScriptLinkRx", items: ["Shows only products from pharmacies licensed in the patient’s state", "Shows each pharmacy’s price before you place the order", "Keeps patient prescriptions and office-use orders in separate carts and records", "Tracks every order to delivery"] },
  { title: "The partner pharmacy", items: ["Independently licensed pharmacy or FDA-registered outsourcing facility", "Reviews every prescription before dispensing", "Compounds and dispenses the medication", "Responsible for its own compliance"] },
];

const stats = [
  { value: `${partnerCount}`, label: "Partner pharmacies" },
  { value: "5,000+", label: "Product SKUs" },
  { value: "1,250+", label: "Clinics" },
  { value: "50", label: "States, plus DC" },
];

const specialties = [
  { title: "Hormone Therapy", body: "Injectable, topical and oral preparations", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { title: "Weight Management", body: "Patient-specific prescriptions", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { title: "Sexual Health", body: "Patient-specific preparations", href: `${SITE}/blog#sexual-wellness` },
  { title: "Hair & Skin", body: "Topical and oral formulations", href: `${SITE}/blog#skin-aesthetics` },
  { title: "General Health & Wellness", body: "Topical, oral and injectable preparations", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

const faqs = [
  { group: 0, q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { group: 0, q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { group: 1, q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { group: 2, q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { group: 0, q: "How does a compounding medications ordering platform work for clinics?", a: "A compounding medications ordering platform brings multiple partner 503A compounding pharmacies and 503B outsourcing facilities into one catalog for a practice. On ScriptLinkRx, the clinic selects the patient to view preparations offered by pharmacies licensed in that patient’s state, a licensed prescriber signs the prescription, payment is handled by clinic-pay or patient-pay checkout, and the clinic tracks fulfillment and refills in one place." },
  { group: 1, q: "What are compounded medications?", a: "Compounded medications are custom preparations made by a state-licensed 503A compounding pharmacy for an identified patient’s prescription, or in batches by an FDA-registered 503B outsourcing facility for clinic office use. Clinics prescribe compounded medications such as glutathione, peptides, hormone preparations and other formulations when an approved drug does not meet a specific patient’s documented clinical need. Compounded medications are not FDA-approved." },
  { group: 2, q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { group: 2, q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { group: 0, q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
  { group: 1, q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
];
const faqGroups = ["The platform", "503A & 503B", "Ordering"];

const footerGroups = [
  { label: "Platform", links: [{ label: "One catalog", href: "#platform" }, { label: "How it works", href: "#how-it-works" }, { label: "503A & 503B", href: "#lanes" }, { label: "Coverage by state", href: "#coverage-map" }, { label: "View Catalog", href: "?view=sales-catalog" }] },
  { label: "Solutions", links: [
    { label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
    { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  ] },
  { label: "Company", links: [{ label: "About", href: `${SITE}/about` }, { label: "Blog", href: `${SITE}/blog` }, { label: "Request a demo", href: "?view=request-demo" }, { label: "Log in", href: "?view=login" }] },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const vars = (values: Record<string, string | number>) => values as CSSProperties;

// The state outlines of the licensing map, drawn as a wireframe.
function WireMap({ glow = true }: { glow?: boolean }) {
  return <svg className="dk-wire" viewBox="-30 55 820 510" aria-hidden="true" focusable="false">
    <g className="dk-wire-states">{coverage.states.map((state, index) => <path key={index} d={state.path} />)}</g>
    {glow && <g className="dk-wire-nodes">{nodes.map((node, index) => <circle key={node.id} cx={node.x} cy={node.y} r="2.4" style={vars({ "--d": `${(index % 7) * -.5}s` })} />)}</g>}
  </svg>;
}

// A fulfilment yard on a ground plane, in plan units: a dock building, container stacks, two
// docked trucks and one truck driving out. Each box is drawn as CSS 3D faces, so the same scene
// can be shown solid at dusk, from above, or as a wireframe.
type YardBox = { k: string; x: number; y: number; w: number; d: number; h: number; hero?: boolean };
const yardBoxes: YardBox[] = [
  { k: "hall", x: 760, y: 40, w: 940, d: 270, h: 150 },
  { k: "hall-low", x: 1700, y: 90, w: 220, d: 200, h: 90 },
  // Container stacks, back left.
  { k: "crate-b", x: 40, y: 40, w: 300, d: 92, h: 184 }, { k: "crate-a", x: 360, y: 60, w: 92, d: 300, h: 92 },
  { k: "crate-c", x: 40, y: 150, w: 300, d: 92, h: 92 }, { k: "crate-a", x: 60, y: 262, w: 270, d: 92, h: 92 },
  { k: "crate-b", x: 470, y: 90, w: 92, d: 280, h: 184 }, { k: "crate-c", x: 100, y: 380, w: 300, d: 92, h: 92 },
  { k: "crate-a", x: 580, y: 150, w: 92, d: 240, h: 92 }, { k: "crate-b", x: -280, y: 120, w: 280, d: 92, h: 92 },
  { k: "crate-c", x: -300, y: 300, w: 300, d: 92, h: 184 }, { k: "crate-a", x: -260, y: 520, w: 300, d: 92, h: 92 },
  // Trucks backed onto the dock.
  { k: "trailer", x: 930, y: 312, w: 78, d: 300, h: 92 }, { k: "cab", x: 934, y: 618, w: 70, d: 84, h: 78 },
  { k: "trailer", x: 1370, y: 312, w: 78, d: 300, h: 92 }, { k: "cab", x: 1374, y: 618, w: 70, d: 84, h: 78 },
  { k: "trailer", x: 1560, y: 312, w: 78, d: 260, h: 92 },
  // The truck driving out.
  { k: "trailer", x: 500, y: 760, w: 580, d: 86, h: 96, hero: true }, { k: "cab", x: 1096, y: 765, w: 104, d: 76, h: 86, hero: true }, { k: "cab", x: 1200, y: 772, w: 56, d: 62, h: 52, hero: true },
  // Containers in the foreground.
  { k: "crate-c", x: 60, y: 980, w: 560, d: 150, h: 150 }, { k: "crate-b", x: 690, y: 1010, w: 420, d: 130, h: 130 },
  { k: "crate-a", x: 1160, y: 1040, w: 420, d: 130, h: 130 }, { k: "crate-b", x: 620, y: 1170, w: 600, d: 140, h: 140 },
  { k: "crate-a", x: -360, y: 860, w: 360, d: 120, h: 120 }, { k: "crate-c", x: 1640, y: 900, w: 360, d: 130, h: 130 },
  { k: "crate-a", x: 1700, y: 560, w: 300, d: 92, h: 92 }, { k: "bush", x: 1290, y: 930, w: 330, d: 60, h: 34 }, { k: "bush", x: 20, y: 640, w: 240, d: 60, h: 34 },
];

function Yard() {
  return <div className="dk-yard" aria-hidden="true">
    <div className="dk-yard-plane">
      <div className="dk-yard-ground" /><div className="dk-yard-grid" /><div className="dk-yard-bays" /><div className="dk-yard-lamp" /><div className="dk-yard-beam" />
      {yardBoxes.map((box, index) => <div key={index} className="dk-box" data-kind={box.k} data-hero={box.hero} style={vars({ "--x": box.x, "--y": box.y, "--w": box.w, "--d": box.d, "--h": box.h })}><i /><i /><i /><i /></div>)}
    </div>
  </div>;
}

// A courier truck in side view: a silhouette against the sunset.
function Truck() {
  return <svg className="dk-truck" viewBox="0 0 1400 270" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="dk-box" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c1411" /><stop offset=".7" stopColor="#2a1d17" /><stop offset="1" stopColor="#3a2a20" /></linearGradient>
      <linearGradient id="dk-cab" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3d3029" /><stop offset=".5" stopColor="#8a7767" /><stop offset="1" stopColor="#c9b7a3" /></linearGradient>
      <linearGradient id="dk-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".1" /><stop offset=".25" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".3" /></linearGradient>
      <pattern id="dk-ribs" width="22" height="170" patternUnits="userSpaceOnUse"><rect width="1.5" height="170" fill="#000" opacity=".35" /><rect x="1.5" width="1" height="170" fill="#fff" opacity=".05" /></pattern>
      <pattern id="dk-tape" width="26" height="4" patternUnits="userSpaceOnUse"><rect width="13" height="4" fill="#e9e2d6" /><rect x="13" width="13" height="4" fill="#b23a2a" /></pattern>
    </defs>
    <rect x="941" y="26" width="7" height="184" fill="#0d0907" />
    <rect x="36" y="36" width="894" height="170" rx="3" fill="url(#dk-box)" />
    <rect x="36" y="36" width="894" height="170" fill="url(#dk-ribs)" />
    <rect x="36" y="36" width="894" height="170" fill="url(#dk-top)" />
    <rect x="60" y="194" width="846" height="3" fill="url(#dk-tape)" opacity=".5" />
    <rect x="36" y="36" width="894" height="5" fill="#0d0907" />
    <rect x="36" y="198" width="894" height="8" fill="#0d0907" />
    {[44, 330, 620, 914].map(x => <rect key={x} x={x} y="38" width="9" height="3" fill="#fff" />)}
    <rect x="40" y="196" width="6" height="4" fill="#fff" opacity=".9" />
    <path d="M60 206h90v22H60zM690 206h34l22 26h-30z" fill="#0b0705" />
    <rect x="800" y="206" width="424" height="24" fill="#120c0a" />
    <path d="M956 206V72q0-16 16-16h58q42 0 64 32l32 58h62q26 0 32 24l6 36z" fill="url(#dk-cab)" />
    <path d="M956 206V72q0-16 16-16h30v150z" fill="#17100d" />
    <path d="M1046 84h16q22 4 34 24l16 30h-66z" fill="#f4dcae" opacity=".92" />
    <rect x="1012" y="92" width="22" height="46" fill="#f6e2b8" opacity=".8" />
    <path d="M1128 150h58q22 2 28 18h-86z" fill="#e9dccb" opacity=".8" />
    <path d="M1062 84v122M1126 146v60" stroke="#17100d" strokeOpacity=".5" strokeWidth="1.5" />
    <rect x="1108" y="124" width="5" height="26" rx="2" fill="#17100d" />
    <path d="M1190 172v32M1198 174v30M1206 177v27" stroke="#17100d" strokeOpacity=".55" strokeWidth="2" />
    <rect x="1060" y="206" width="52" height="16" fill="#0d0907" />
    <path d="M286 206h34v34h-34zM884 206h26v30h-26z" fill="#0b0705" />
    <rect x="1211" y="172" width="13" height="11" rx="2" fill="#fff6d8" />
    <rect x="1200" y="206" width="30" height="20" fill="#2a211c" />
    {[176, 252, 850, 926, 1150].map(x => <g key={x}><circle cx={x} cy="230" r="34" fill="#0a0605" /><circle cx={x} cy="230" r="19" fill="#1d1613" /><circle cx={x} cy="230" r="15" fill="#3b302a" /><circle cx={x} cy="230" r="15" fill="none" stroke="#5a4a40" strokeWidth="1.5" /><circle cx={x} cy="230" r="6" fill="#16100d" /></g>)}
  </svg>;
}

function CardArt({ kind }: { kind: "vials" | "boxes" | "map" }) {
  // The first two cards show the yard from above, like an aerial photograph.
  if (kind !== "map") return <div className="dk-art dk-shot" data-shot={kind} aria-hidden="true"><Yard /></div>;
  if (kind === "map") return <div className="dk-art dk-art-map" aria-hidden="true"><WireMap /></div>;
  if (kind === "boxes") {
    return <svg className="dk-art dk-art-boxes" viewBox="0 0 360 224" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <rect width="360" height="224" fill="#2b2622" />
      <path d="M0 150 360 96v128H0z" fill="#3a332d" />
      <path d="M-10 60 370 20M-10 104 370 64" stroke="#8a7a66" strokeWidth="1" strokeDasharray="10 12" />
      {Array.from({ length: 11 }, (_, index) => {
        const x = 26 + index * 30, y = 146 - index * 5 + (index % 3) * 4;
        return <g key={index} transform={`rotate(${-8 + (index % 4) * 3} ${x} ${y})`}><rect x={x - 11} y={y - 30} width="22" height="60" rx="2" fill={index % 5 === 2 ? "#abff02" : index % 4 === 1 ? "#e7b07a" : "#f4efe6"} /><rect x={x - 11} y={y + 24} width="22" height="6" fill="#0004" /></g>;
      })}
      {[60, 130, 210, 290].map((x, index) => <rect key={x} x={x} y={18 + index * 3} width="44" height="26" rx="2" fill="#12100e" stroke="#6d5f50" />)}
    </svg>;
  }
  const palette = ["#f2f0ea", "#f2f0ea", "#e07a3c", "#1d6f6a", "#abff02", "#f2f0ea", "#2f4fb0", "#d8443a", "#f2f0ea", "#e9c44a"];
  return <svg className="dk-art dk-art-vials" viewBox="0 0 360 224" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="360" height="224" fill="#8d8f8a" />
    <path d="M0 0h360v224H0z" fill="url(#dk-vial-shade)" />
    <defs><linearGradient id="dk-vial-shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".18" /><stop offset="1" stopColor="#000" stopOpacity=".28" /></linearGradient></defs>
    {Array.from({ length: 7 }, (_, row) => Array.from({ length: 13 }, (_, column) => {
      const x = 18 + column * 27 + (row % 2) * 6, y = 20 + row * 31;
      return <g key={`${row}-${column}`}><circle cx={x + 3} cy={y + 4} r="10" fill="#0003" /><circle cx={x} cy={y} r="10" fill="#dfe2de" /><circle cx={x} cy={y} r="6.5" fill={palette[(row * 5 + column * 3 + (column % 4)) % palette.length]} /></g>;
    }))}
  </svg>;
}

// A button label that resolves out of lime blocks, as on the reference site's closing button.
function Scramble({ text }: { text: string }) {
  const [shown, setShown] = useState(text.length);
  const timer = useRef(0);
  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearInterval(timer.current);
    let step = 0;
    setShown(0);
    timer.current = window.setInterval(() => {
      step += 1;
      setShown(step);
      if (step >= text.length) window.clearInterval(timer.current);
    }, 45);
  };
  useEffect(() => () => window.clearInterval(timer.current), []);
  return <span className="dk-scramble" onMouseEnter={run} onFocus={run} aria-label={text}>
    {text.split("").map((char, index) => {
      const state = index < shown ? "on" : index < shown + 3 && char !== " " ? "block" : "off";
      return <span key={index} data-state={state} aria-hidden="true">{char === " " ? " " : char}</span>;
    })}
  </span>;
}

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function DockyardLanding({ version, onVersionChange }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [stateId, setStateId] = useState("TX");
  const [laneId, setLaneId] = useState("503A");
  const [benefit, setBenefit] = useState(0);
  const [step, setStep] = useState(0);
  const [faqGroup, setFaqGroup] = useState(0);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const state = useMemo(() => licensedStates.find(item => item.id === stateId) ?? texas, [stateId]);
  const lane = lanes.find(item => item.id === laneId) ?? lanes[0];

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const wide = window.matchMedia("(min-width: 1180px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", close);
    wide.addEventListener("change", closeWide);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", closeWide); };
  }, [menuOpen]);

  // One scroll loop drives the pinned hero, the word-by-word statement, the headings that sweep
  // from grey to ink, and which benefit is active beside the sticky panel.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pins = Array.from(root.querySelectorAll<HTMLElement>("[data-dk-pin]"));
    const reads = Array.from(root.querySelectorAll<HTMLElement>("[data-dk-read]"));
    const sweeps = Array.from(root.querySelectorAll<HTMLElement>("[data-dk-sweep]"));
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-dk-benefit]"));
    let frame = 0;
    // Headings, cards and grids rise into place the first time they enter the viewport.
    const risers = reduced.matches ? [] : Array.from(root.querySelectorAll<HTMLElement>(".dk-h2, .dk-h3, .dk-kicker, .dk-lede, .dk-paths > li, .dk-check > *, .dk-logo-grid, .dk-cells, .dk-start-grid > *, .dk-faq > *, .dk-tabs-row, .dk-rail, .dk-dusk h2, .dk-closing > *"));
    const rise = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      (entry.target as HTMLElement).dataset.dkIn = "1";
      rise.unobserve(entry.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    risers.forEach(element => { element.dataset.dkIn = "0"; rise.observe(element); });
    const draw = () => {
      frame = 0;
      const height = window.innerHeight;
      const still = reduced.matches;
      const pinBoxes = pins.map(element => element.getBoundingClientRect());
      const readBoxes = reads.map(element => element.getBoundingClientRect());
      const sweepBoxes = sweeps.map(element => element.getBoundingClientRect());
      const itemBoxes = items.map(element => element.getBoundingClientRect());
      pins.forEach((element, index) => element.style.setProperty("--p", still ? "0" : clamp(-pinBoxes[index].top / Math.max(1, pinBoxes[index].height - height)).toFixed(4)));
      reads.forEach((element, index) => element.style.setProperty("--p", still ? "1" : clamp((height * .82 - readBoxes[index].top) / Math.max(1, readBoxes[index].height)).toFixed(4)));
      sweeps.forEach((element, index) => element.style.setProperty("--p", still ? "1" : clamp((height * .95 - sweepBoxes[index].top) / (height * .5)).toFixed(4)));
      let nearest = 0, distance = Infinity;
      itemBoxes.forEach((box, index) => {
        const gap = Math.abs(box.top + box.height / 2 - height * .5);
        if (gap < distance) { distance = gap; nearest = index; }
      });
      setBenefit(nearest);
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", request, { passive: true, capture: true });
    window.addEventListener("resize", request);
    return () => { rise.disconnect(); risers.forEach(element => { delete element.dataset.dkIn; }); cancelAnimationFrame(frame); window.removeEventListener("scroll", request, { capture: true }); window.removeEventListener("resize", request); };
  }, []);

  const goStep = (index: number) => {
    const rail = railRef.current;
    const card = rail?.children[Math.min(journey.length - 1, Math.max(0, index))] as HTMLElement | undefined;
    if (!rail || !card) return;
    rail.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  const syncStep = () => {
    const rail = railRef.current;
    if (!rail) return;
    const edge = rail.scrollLeft + parseFloat(getComputedStyle(rail).paddingLeft);
    let nearest = 0, distance = Infinity;
    Array.from(rail.children).forEach((card, index) => {
      const gap = Math.abs((card as HTMLElement).offsetLeft - edge);
      if (gap < distance) { distance = gap; nearest = index; }
    });
    setStep(nearest);
  };

  const visibleFaqs = faqs.filter(item => item.group === faqGroup);

  return <div className="dk-root" ref={rootRef}>
    <header className="dk-header" data-open={menuOpen}>
      <div className="dk-bar">
        <a className="dk-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home"><img alt="" width="26" height="21" src={landingAsset("new_logo.svg")} /><span>ScriptLinkRx</span></a>
        <nav className="dk-nav" aria-label="Main navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <div className="dk-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="dk-button dk-lime" href="?view=register">Get<br />started</a>
          <a className="dk-button dk-white dk-wide" href="?view=request-demo">Request<br />demo</a>
          <a className="dk-button dk-grey dk-wide" href="?view=login">Log<br />in</a>
          <button type="button" className="dk-burger" aria-expanded={menuOpen} aria-controls="dk-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="dk-mobile-navigation" className="dk-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <div><a className="dk-button dk-lime" href="?view=register">Get started</a><a className="dk-button dk-white" href="?view=request-demo">Request demo</a><a className="dk-button dk-grey" href="?view=login">Log in</a></div>
      </nav>}
    </header>

    <section id="hero" className="dk-stage" data-dk-pin aria-labelledby="dk-hero-title">
      <div className="dk-pin">
        <div className="dk-sky" aria-hidden="true" />
        <div className="dk-aerial" aria-hidden="true">
          <div className="dk-aerial-sky" />
          <div className="dk-night"><div className="dk-stars" /><div className="dk-stars dk-stars-far" /></div>
          <Yard />
          <p className="dk-aerial-tag"><i />Digital twin · every order in view</p>
        </div>
        <div className="dk-space" aria-hidden="true">
          <div className="dk-twin"><WireMap /></div>
          <p className="dk-hud dk-hud-a"><b>{partnerCount}</b> partner pharmacies</p>
          <p className="dk-hud dk-hud-b"><b>50</b> states, plus DC</p>
          <p className="dk-hud dk-hud-c"><b>5,000+</b> product SKUs</p>
        </div>
        <div className="dk-road" aria-hidden="true"><div className="dk-beam" /><Truck /></div>
        <div className="dk-ground" aria-hidden="true" />
        <div className="dk-hero-copy">
          <h1 id="dk-hero-title">All your compounding pharmacies, all your orders, connected in one platform</h1>
          <div>
            <p>Order from 503A and 503B compounding pharmacies licensed in all 50 states. Built for clinics, med spas and telehealth practices.</p>
            <p className="dk-actions"><a className="dk-button dk-lime dk-large" href="?view=register">Get started</a><a className="dk-button dk-white dk-large" href="?view=request-demo">Request a demo</a></p>
          </div>
        </div>
        <p className="dk-scroll" aria-hidden="true">Scroll<i /></p>
      </div>
    </section>

    <section className="dk-manifesto" data-dk-pin aria-label="Why one platform">
      <div className="dk-manifesto-pin">
        <div className="dk-grid-bg" aria-hidden="true" />
        {manifesto.map((line, lineIndex) => {
          // Letters light up one by one; words stay whole so lines never break inside one.
          let letter = 0;
          return <p key={line} data-line={lineIndex} aria-label={line} style={vars({ "--n": line.replace(/ /g, "").length })}>
            {line.split(" ").map((item, wordIndex) => <span key={wordIndex} className="dk-word" aria-hidden="true">{Array.from(item).map((char, charIndex) => <span key={charIndex} style={vars({ "--i": letter++ })}>{char}</span>)}</span>)}
          </p>;
        })}
      </div>
      <i className="dk-tab dk-tab-down" aria-hidden="true" />
    </section>

    <section className="dk-section dk-logos" aria-labelledby="dk-logos-title">
      <h2 id="dk-logos-title" className="dk-h2">Trusted by leading compounding pharmacies</h2>
      <div className="dk-logo-grid">
        <ul>
          {partners.map((partner, index) => <li key={partner.image} style={vars({ "--i": index })}><img src={landingAsset(partner.image)} alt={partner.name} loading="lazy" decoding="async" /></li>)}
          <li className="dk-logo-more" style={vars({ "--i": partners.length })}><b>+{partnerCount - partners.length}</b><span>more on the network</span></li>
          {Array.from({ length: 8 }, (_, index) => <li key={index} className="dk-logo-empty" aria-hidden="true" />)}
        </ul>
      </div>
      <p className="dk-fine">Logos and trademarks are the property of their respective owners.</p>
    </section>

    <section id="lanes" className="dk-section" aria-labelledby="dk-lanes-title">
      <h2 id="dk-lanes-title" className="dk-h2">Order one prescription today. Add office‑use on your timetable.</h2>
      <ul className="dk-paths">
        {paths.map((path, index) => <li key={path.title}>
          <p className="dk-mono">{`0${index + 1}`} {path.label}</p>
          <h3>{path.title}</h3>
          <p>{path.body}</p>
          <CardArt kind={path.art} />
          <a className="dk-slab" href={path.href}>{path.action}</a>
        </li>)}
      </ul>
    </section>

    <section id="catalog" className="dk-section" aria-labelledby="dk-check-title">
      <p className="dk-kicker">License check</p>
      <h2 id="dk-check-title" className="dk-h2">Who can ship to your patient?</h2>
      <div className="dk-check">
        <div className="dk-form">
          <p className="dk-kicker">Catalog filter</p>
          <h3>Tell us about your order:</h3>
          <label className="dk-field"><span>Patient’s state</span>
            <select value={stateId} onChange={event => setStateId(event.target.value)}>{licensedStates.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select>
          </label>
          <div className="dk-chips" role="group" aria-label="Common states">{quickStates.map(id => <button type="button" key={id} aria-pressed={id === stateId} onClick={() => setStateId(id)}>{id}</button>)}</div>
          <div className="dk-field"><span id="dk-lane-label">Order type</span>
            <div className="dk-switch" role="group" aria-labelledby="dk-lane-label">{lanes.map(item => <button type="button" key={item.id} aria-pressed={item.id === laneId} onClick={() => setLaneId(item.id)}><b>{item.id}</b>{item.name}</button>)}</div>
          </div>
          <p className="dk-fine">Counts come from the licensing snapshot bundled with this page.</p>
        </div>
        <div className="dk-result" aria-live="polite">
          <p className="dk-result-lead">In {state.name} <span>your catalog shows</span></p>
          <p className="dk-result-big"><b>{state.partners.length}</b> pharmacies</p>
          <p className="dk-result-sub">Licensed to ship there, each with its price shown before you order.</p>
          <ul className="dk-result-names">{state.partners.slice(0, 6).map(name => <li key={name}><i aria-hidden="true">{initials(name)}</i>{name}</li>)}{state.partners.length > 6 && <li>+{state.partners.length - 6} more</li>}</ul>
          <h4>{lane.name} ({lane.id}):</h4>
          <dl>{lane.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <div className="dk-result-more">
            <h4>Want to see it with your own patients?</h4>
            <p>Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details.</p>
            <p className="dk-actions"><a className="dk-button dk-lime dk-large" href="?view=register">Get started</a><a className="dk-button dk-grey dk-large" href="?view=request-demo">Request a demo</a></p>
          </div>
        </div>
      </div>
    </section>

    <section id="platform" className="dk-section dk-why" aria-labelledby="dk-why-title">
      <p className="dk-kicker">Why ScriptLinkRx</p>
      <h2 id="dk-why-title" className="dk-h2">Introducing one catalog for every partner pharmacy</h2>
      <p className="dk-lede">ScriptLinkRx brings licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities into one catalog, with checkout and order tracking built in. Its key benefits include:</p>
      <div className="dk-benefits">
        <ol>
          {benefits.map((item, index) => <li key={item.title} data-dk-benefit data-active={index === benefit}>
            <span className="dk-mono">{`0${index + 1}`}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>)}
        </ol>
        <div className="dk-media" data-scene={benefit} aria-hidden="true">
          <div className="dk-stars" />
          <Yard />
          <div className="dk-media-map"><WireMap /></div>
          <p className="dk-media-cam">CAM {`0${benefit + 1}`} · {["CATALOG", "PRICING", "TRACKING", "RECORDS"][benefit]}</p>
          <div className="dk-scene" data-on={benefit === 0}>
            <p className="dk-mono">Patient in {texas.name}</p>
            <ul>{texas.partners.slice(0, 4).map(name => <li key={name}><i>{initials(name)}</i><b>{name}</b><span>Licensed in TX</span></li>)}</ul>
            <p className="dk-scene-foot">{texas.partners.length} pharmacies can ship to {texas.name}</p>
          </div>
          <div className="dk-scene" data-on={benefit === 1}>
            <p className="dk-mono">Same product, each pharmacy</p>
            <ul>{texas.partners.slice(0, 3).map(name => <li key={name}><i>{initials(name)}</i><b>{name}</b><span>Price shown</span></li>)}</ul>
            <p className="dk-scene-foot">Clinic-pay or patient-pay checkout</p>
          </div>
          <div className="dk-scene" data-on={benefit === 2}>
            <p className="dk-mono">Sample order RX-4821</p>
            <ol className="dk-track">{["Order submitted", "Compounded by the pharmacy", "In transit", "Delivered"].map((label, index) => <li key={label} data-done={index < 3}><i />{label}</li>)}</ol>
            <p className="dk-scene-foot">Refill reminder scheduled</p>
          </div>
          <div className="dk-scene" data-on={benefit === 3}>
            <p className="dk-mono">One account</p>
            <div className="dk-carts">{lanes.map(item => <div key={item.id}><b>{item.id}</b><span>{item.name}</span><small>Separate cart</small></div>)}</div>
            <p className="dk-scene-foot">Separate carts and records</p>
          </div>
        </div>
      </div>
    </section>

    <section id="how-it-works" className="dk-section dk-journey" aria-labelledby="dk-journey-title">
      <p className="dk-kicker">How it works</p>
      <h2 id="dk-journey-title" className="dk-h3"><span>From your practice</span> to your patient’s door</h2>
      <p className="dk-lede">One connected journey from your clinic to the pharmacy to the patient. Every step is in view, and you always know who is acting.</p>
      <div className="dk-tabs-row">
        <div className="dk-tabs" role="group" aria-label="Order steps">{journey.map((item, index) => <button type="button" key={item.tab} aria-pressed={index === step} onClick={() => goStep(index)}>{item.tab}</button>)}</div>
        <div className="dk-arrows">
          <button type="button" aria-label="Previous step" disabled={step === 0} onClick={() => goStep(step - 1)}><ArrowLeft size={18} strokeWidth={1.6} /></button>
          <button type="button" aria-label="Next step" disabled={step === journey.length - 1} onClick={() => goStep(step + 1)}><ArrowRight size={18} strokeWidth={1.6} /></button>
        </div>
      </div>
      <div className="dk-rail" ref={railRef} onScroll={syncStep} tabIndex={0} role="region" aria-label="Order journey steps">
        {journey.map((item, index) => <article key={item.title} data-active={index === step} data-tone={index}>
          <p className="dk-mono">{`0${index + 1}`} · {item.owner}</p>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          <span className="dk-rail-num" aria-hidden="true">{`0${index + 1}`}</span>
        </article>)}
      </div>
    </section>

    <section id="roles" className="dk-section dk-roles" aria-labelledby="dk-roles-title">
      <p className="dk-kicker">A platform, not a pharmacy</p>
      <h2 id="dk-roles-title" className="dk-h2">Built so the prescriber prescribes and the pharmacy dispenses</h2>
      <div className="dk-cells dk-cells-3">
        {roles.map(role => <div key={role.title}>
          <h3>{role.title}</h3>
          <ul>{role.items.map(item => <li key={item}><Check size={15} strokeWidth={2} aria-hidden="true" />{item}</li>)}</ul>
        </div>)}
      </div>
      <dl className="dk-cells dk-cells-4">{stats.map(item => <div key={item.label}><dd>{item.value}</dd><dt>{item.label}</dt></div>)}</dl>
    </section>

    <section className="dk-dusk" aria-labelledby="dk-dusk-title">
      <i className="dk-tab dk-tab-up" aria-hidden="true" />
      <div className="dk-dusk-scene" aria-hidden="true"><div className="dk-stars" /><Truck /></div>
      <h2 id="dk-dusk-title">ScriptLinkRx does not compound or dispense medications. Every order is filled by an independently licensed pharmacy.</h2>
      <p>A platform, not a pharmacy</p>
      <p><a href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer">LegitScript certified</a></p>
      <i className="dk-tab dk-tab-white" aria-hidden="true" />
    </section>

    <div className="dk-coverage"><LandingCoverage /></div>

    <section className="dk-section dk-start" aria-labelledby="dk-start-title">
      <h2 id="dk-start-title" className="dk-h2 dk-sweep" data-dk-sweep>Request a demo and we will walk you through it</h2>
      <div className="dk-start-grid">
        <div>
          <p className="dk-start-lead">Getting a clinic onto ScriptLinkRx takes three steps:</p>
          <ul className="dk-bullets"><li>Request a demo for a walkthrough, or register online</li><li>Complete onboarding with your business and prescriber details</li><li>Ordering opens once the account is activated</li></ul>
          <p className="dk-start-trust">Trusted by leading compounding pharmacies.</p>
          <ul className="dk-start-logos">{partners.slice(0, 6).map(partner => <li key={partner.image}><img src={landingAsset(partner.image)} alt="" loading="lazy" decoding="async" /></li>)}</ul>
        </div>
        <div id="specialty-services" className="dk-slate">
          <p className="dk-mono">Specialties</p>
          <h3>Ordering for a wide range of specialties</h3>
          <ul>{specialties.map(item => <li key={item.title}><a href={item.href}><span><b>{item.title}</b>{item.body}</span><ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" /></a></li>)}</ul>
          <p className="dk-actions"><a className="dk-button dk-lime dk-large" href="?view=request-demo">Request a demo</a><a className="dk-button dk-white dk-large" href="?view=sales-catalog">View catalog</a></p>
        </div>
      </div>
    </section>

    <section id="faq" className="dk-section dk-faq" aria-labelledby="dk-faq-title">
      <div>
        <h2 id="dk-faq-title">FAQs</h2>
        <p>Here are the most common questions clinics have before getting started with ScriptLinkRx.</p>
      </div>
      <div>
        <div className="dk-tabs" role="group" aria-label="Question topics">{faqGroups.map((label, index) => <button type="button" key={label} aria-pressed={index === faqGroup} onClick={() => { setFaqGroup(index); setOpenFaq(null); }}>{label}</button>)}</div>
        <ul className="dk-faq-list">
          {visibleFaqs.map((item, index) => {
            const open = openFaq === item.q;
            return <li key={item.q} data-open={open}>
              <h3><button type="button" aria-expanded={open} aria-controls={`dk-faq-${faqGroup}-${index}`} onClick={() => setOpenFaq(open ? null : item.q)}>{item.q}<Plus size={28} strokeWidth={1} aria-hidden="true" /></button></h3>
              <div id={`dk-faq-${faqGroup}-${index}`} role="region" hidden={!open}><p>{item.a}</p></div>
            </li>;
          })}
        </ul>
      </div>
    </section>

    <div className="dk-end">
      <i className="dk-tab dk-tab-page" aria-hidden="true" />
      <section id="cta" className="dk-closing" aria-labelledby="dk-cta-title">
        <h2 id="dk-cta-title">Start ordering with ScriptLinkRx today.</h2>
        <a className="dk-take" href="?view=register"><Scramble text="GET YOUR CLINIC STARTED" /></a>
      </section>
      <footer id="footer" className="dk-footer">
        <div className="dk-footer-brand">
          <a className="dk-brand" href="#hero" aria-label="ScriptLinkRx home"><i><img alt="" width="26" height="21" src={landingAsset("new_logo.svg")} /></i><span>ScriptLinkRx</span></a>
          <p><a href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer">LegitScript certified</a><br />Compounding pharmacy network<br />503A and 503B ordering</p>
        </div>
        {footerGroups.map(group => <nav key={group.label} aria-label={group.label}>
          <h3>{group.label}</h3>
          <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
        </nav>)}
        <p className="dk-legal"><span>ScriptLinkRx does not compound or dispense medications. Compounded medications are not FDA-approved. © 2026 ScriptLinkRx. All rights reserved.</span><span><a href={`${SITE}/terms-and-services`}>Terms</a><a href={`${SITE}/privacy-policy`}>Privacy</a></span></p>
      </footer>
    </div>
  </div>;
}
