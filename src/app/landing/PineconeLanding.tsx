import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BadgeCheck, Building2, Check, ChevronDown, ClipboardList, FlaskConical, FolderLock, Layers, Menu, Pause, Pill, Play, Plus, ShieldCheck, Stethoscope, Truck, Users, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { landingAsset } from "./assets";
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
import "./LandingPinecone.css";

// Laid out after pinecone.io as read on 8 December 2026: a #fbfbfc page framed by hairline rails, one
// electric blue (#002bff), square corners, buttons with corner ticks, small uppercase labels, a canvas
// hero that fades in from the right, a "how it works" strip of numbered columns with a sliding
// indicator, and a three-part trust triad. Here the canvas and the route diagram trace one order from
// the practice through ScriptLinkRx to a licensed pharmacy and on to the clinic or patient. Copy and
// figures follow RampLanding. Orders and patients in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "How it works", href: "#how" },
  { label: "Orders", href: "#orders" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

const heroWords = ["17 pharmacies", "503A and 503B", "every order"];

const triad: { icon: LucideIcon; title: string; text: string; badge?: boolean }[] = [
  { icon: ShieldCheck, title: "Licensed", text: "Every order is filled by a state-licensed 503A pharmacy or an FDA-registered 503B outsourcing facility, each responsible for its own compliance." },
  { icon: BadgeCheck, title: "Certified", text: "ScriptLinkRx is LegitScript certified.", badge: true },
  { icon: Layers, title: "Separate", text: "503A patient prescriptions and 503B office-use orders run in separate carts, checkouts and records." },
];

const route: { tag: string; node: string; role: string; status: string; icon: LucideIcon | null; metric: string; caption: string; text: string }[] = [
  { tag: "Prescribe", node: "Your practice", role: "Decides and signs", status: "Signed and sent", icon: Stethoscope, metric: "Under a minute", caption: "to build and send the order", text: "Pick the patient and the product. A licensed prescriber signs for an identified patient. No paperwork, no faxes." },
  { tag: "Route", node: "ScriptLinkRx", role: "Filters, routes, tracks", status: "Routed · TX", icon: null, metric: "By state", caption: "catalog filtered to the patient", text: "Only pharmacies licensed to ship to the patient’s state appear, each with its price shown before you order." },
  { tag: "Compound", node: "Licensed pharmacy", role: "Reviews, compounds, dispenses", status: "Compounding", icon: FlaskConical, metric: "17", caption: "partner pharmacies", text: "A state-licensed 503A pharmacy or an FDA-registered 503B facility reviews the prescription, then compounds and dispenses it." },
  { tag: "Deliver", node: "Clinic or patient", role: "Receives the order", status: "Delivered", icon: Truck, metric: "Live", caption: "tracking on your dashboard", text: "Shipped to the clinic or straight to the patient. Delivery confirmations and refill reminders go out automatically." },
];

type Order = { id: string; product: string; who: string; kind: "503A" | "503B"; pharmacy: string; logo: string | null; ships: string; stage: number };
const stages = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];
const orders: Order[] = [
  { id: "SL-1048", product: "Testosterone Cypionate", who: "Example Patient A", kind: "503A", pharmacy: "Rush Pharmacy", logo: rush, ships: "Patient", stage: 2 },
  { id: "SL-1047", product: "NAD+ Injection", who: "Example Patient B", kind: "503A", pharmacy: "Pharmko", logo: pharmko, ships: "Clinic", stage: 1 },
  { id: "SL-1046", product: "Sermorelin", who: "Example Patient C", kind: "503A", pharmacy: "Striker Pharmacy", logo: striker, ships: "Patient", stage: 3 },
  { id: "SL-1045", product: "Office-use order", who: "Practice stock", kind: "503B", pharmacy: "Enrolled 503B facility", logo: null, ships: "Your practice", stage: 4 },
  { id: "SL-1044", product: "Glutathione", who: "Example Patient D", kind: "503A", pharmacy: "Precision Compounding", logo: precision, ships: "Clinic", stage: 0 },
  { id: "SL-1043", product: "Refill · Testosterone Cypionate", who: "Example Patient A", kind: "503A", pharmacy: "Rush Pharmacy", logo: rush, ships: "Patient", stage: 4 },
  { id: "SL-1042", product: "Office-use order", who: "Practice stock", kind: "503B", pharmacy: "Enrolled 503B facility", logo: null, ships: "Your practice", stage: 1 },
];
const consoleSide: [LucideIcon, string][] = [[ClipboardList, "Orders"], [Pill, "Catalog"], [Users, "Patients"], [Building2, "Pharmacies"], [FolderLock, "Records"]];

const capabilities = [
  { tag: "one catalog", title: "Every partner pharmacy behind one login", text: "17 pharmacies, 1 login, 1 workflow. Every partner pharmacy sits behind the same account and the same catalog.", value: "5,000+", unit: "product SKUs" },
  { tag: "state filter", title: "A catalog that already knows the state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state.", value: "50", unit: "states and DC" },
  { tag: "prices first", title: "Prices in view before you order", text: "Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view.", value: "Before", unit: "checkout" },
  { tag: "who pays", title: "Clinic-pay or a secure patient link", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", value: "2", unit: "ways to pay" },
  { tag: "records", title: "Records and refills on the same patient", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained per patient and per business for audit and board inquiries. Refills run from the same record.", value: "Per patient", unit: "and per business" },
  { tag: "controlled", title: "Controlled substances, for DEA-registered prescribers", text: "The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software. The order page names the pharmacy.", value: "DEA", unit: "registration required" },
];

const parties: { name: string; short: string; icon: LucideIcon | null }[] = [
  { name: "Your practice", short: "Practice", icon: Stethoscope },
  { name: "ScriptLinkRx", short: "Platform", icon: null },
  { name: "Partner pharmacies", short: "Pharmacy", icon: FlaskConical },
];
const duties: [string, number][] = [
  ["Makes the clinical decision", 0], ["Prescribes and signs for an identified patient", 0], ["Chooses clinic-pay or patient-pay", 0],
  ["Filters the catalog by patient state", 1], ["Routes the order to the pharmacy", 1], ["Shows status, tracking and refills", 1],
  ["Reviews every prescription", 2], ["Compounds and dispenses", 2], ["Ships to the clinic or the patient", 2],
];

const start = [
  { tag: "Demo", title: "See it with your own workflow", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", href: "?view=request-demo", cta: "Book a demo" },
  { tag: "Register", title: "Add your business and prescriber details", text: "Register online and complete onboarding with your business and prescriber details.", href: "?view=register", cta: "Get started" },
  { tag: "Order", title: "Order once your account is activated", text: "Patient prescriptions and office-use orders, from the same login.", href: "?view=sales-catalog", cta: "View the catalog" },
];

const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
  { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
];

const footerGroups = [
  { label: "Platform", links: [{ label: "How it works", href: "#how" }, { label: "Orders", href: "#orders" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Who does what", href: "#roles" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

/* ---------- Hooks ---------- */

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

// True while the element is on screen and the tab is visible; timers wait for it.
function useOnScreen<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [threshold]);
  return [ref, active] as const;
}

// Types and deletes the hero's blue phrase while `run` is true.
function useTyping(run: boolean) {
  const [state, setState] = useState({ word: 0, length: heroWords[0].length, deleting: false });
  useEffect(() => {
    if (!run) return;
    const full = heroWords[state.word];
    const delay = !state.deleting && state.length === full.length ? 2600 : state.deleting && state.length === 0 ? 320 : state.deleting ? 36 : 72;
    const timer = window.setTimeout(() => setState(current => {
      const word = heroWords[current.word];
      if (!current.deleting && current.length === word.length) return { ...current, deleting: true };
      if (current.deleting && current.length === 0) return { word: (current.word + 1) % heroWords.length, length: 0, deleting: false };
      return { ...current, length: current.length + (current.deleting ? -1 : 1) };
    }), delay);
    return () => window.clearTimeout(timer);
  }, [state, run]);
  return heroWords[state.word].slice(0, state.length);
}

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="pin-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

// Square button framed by eight corner ticks that close in on hover.
function Btn({ href, children, tone = "blue" }: { href: string; children: ReactNode; tone?: "blue" | "line" | "ink" }) {
  return <a className={`pin-btn pin-btn-${tone}`} href={href}><span>{children}</span></a>;
}

function Head({ id, eyebrow, title, action, children }: { id: string; eyebrow: string; title: ReactNode; action?: ReactNode; children?: ReactNode }) {
  return <div className="pin-head">
    <p className="pin-eyebrow">{eyebrow}</p>
    <div className="pin-head-row"><h2 id={id}>{title}</h2>{action}</div>
    {children && <p className="pin-head-text">{children}</p>}
  </div>;
}

/* ---------- Hero canvas: orders traced across the network (schematic) ---------- */

type Pt = [number, number];
const NW = 640, NH = 480, BUS_A = 120, BUS_B = 290, BUS_C = 560, SPEED = 0.15;
const SOURCES: Pt[] = [[40, 110], [40, 240], [40, 370]];
const HUB: Pt = [200, 240];
const ROWS = [70, 138, 206, 274, 342, 410];
const PHARMACIES: Pt[] = Array.from({ length: 17 }, (_, index) => [360 + (index % 3) * 66, ROWS[Math.floor(index / 3)]] as Pt);
const DESTS: Pt[] = [[604, 150], [604, 330]];
const HOLDS: [number, number][] = [[3, 360], [6, 1000]]; // pause at the hub, then at the pharmacy
type Packet = { path: Pt[]; cum: number[]; dist: number; wait: number; pharmacy: number; dest: number; done: number | null };

// `at` places the packet on a vertex of its path (used for the still frame).
function makePacket(source: number, pharmacy: number, dest: number, at = 0): Packet {
  const s = SOURCES[source], p = PHARMACIES[pharmacy], d = DESTS[dest];
  const path: Pt[] = [s, [BUS_A, s[1]], [BUS_A, HUB[1]], HUB, [BUS_B, HUB[1]], [BUS_B, p[1]], p, [BUS_C, p[1]], [BUS_C, d[1]], d];
  const cum = [0];
  for (let i = 1; i < path.length; i++) cum.push(cum[i - 1] + Math.abs(path[i][0] - path[i - 1][0]) + Math.abs(path[i][1] - path[i - 1][1]));
  return { path, cum, dist: cum[at], wait: 0, pharmacy, dest, done: at === path.length - 1 ? 0 : null };
}

function pointAt(packet: Packet, dist: number): Pt {
  const { path, cum } = packet;
  for (let i = 1; i < path.length; i++) {
    if (dist <= cum[i]) {
      const span = cum[i] - cum[i - 1] || 1, t = (dist - cum[i - 1]) / span;
      return [path[i - 1][0] + (path[i][0] - path[i - 1][0]) * t, path[i - 1][1] + (path[i][1] - path[i - 1][1]) * t];
    }
  }
  return path[path.length - 1];
}

function NetworkCanvas({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const layer = document.createElement("canvas");
    const lctx = layer.getContext("2d");
    if (!lctx) return;
    let w = 0, h = 0, s = 1, ox = 0, oy = 0, dpr = 1, node = 12, frame = 0, last = 0, clock = 0, spawn = 0, visible = false, alive = true;
    let packets: Packet[] = reduced ? [makePacket(0, 4, 0, 4), makePacket(1, 8, 1, 7), makePacket(2, 13, 1, 9)] : [];
    const X = (x: number) => ox + x * s, Y = (y: number) => oy + y * s;
    const label = (c: CanvasRenderingContext2D, text: string, x: number, y: number, color: string, align: CanvasTextAlign = "left") => {
      c.font = "500 10px 'Geist Mono Variable', 'ScriptLink Geist Mono', monospace";
      c.fillStyle = color; c.textAlign = align; c.fillText(text, x, y);
    };
    const square = (c: CanvasRenderingContext2D, [x, y]: Pt, size: number, fill: string, stroke: string) => {
      const half = size / 2;
      c.fillStyle = fill; c.fillRect(X(x) - half, Y(y) - half, size, size);
      c.strokeStyle = stroke; c.lineWidth = 1; c.strokeRect(Math.round(X(x) - half) + 0.5, Math.round(Y(y) - half) + 0.5, Math.round(size) - 1, Math.round(size) - 1);
    };

    const paintLayer = () => {
      layer.width = canvas.width; layer.height = canvas.height;
      lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lctx.fillStyle = "rgba(120, 113, 108, 0.3)";
      for (let x = 8; x < w; x += 16) for (let y = 8; y < h; y += 16) lctx.fillRect(x, y, 1, 1);
      lctx.strokeStyle = "#dcd8d5"; lctx.lineWidth = 1;
      const line = (points: Pt[]) => { lctx.beginPath(); points.forEach(([x, y], i) => i ? lctx.lineTo(Math.round(X(x)) + 0.5, Math.round(Y(y)) + 0.5) : lctx.moveTo(Math.round(X(x)) + 0.5, Math.round(Y(y)) + 0.5)); lctx.stroke(); };
      SOURCES.forEach(src => line([src, [BUS_A, src[1]]]));
      line([[BUS_A, SOURCES[0][1]], [BUS_A, SOURCES[2][1]]]); line([[BUS_A, HUB[1]], HUB, [BUS_B, HUB[1]]]);
      line([[BUS_B, ROWS[0]], [BUS_B, ROWS[ROWS.length - 1]]]); line([[BUS_C, ROWS[0]], [BUS_C, ROWS[ROWS.length - 1]]]);
      ROWS.forEach(y => line([[BUS_B, y], [BUS_C, y]]));
      DESTS.forEach(dest => line([[BUS_C, dest[1]], dest]));
      SOURCES.forEach(src => square(lctx, src, node, "#fff", "#a8a29e"));
      PHARMACIES.forEach(p => square(lctx, p, node, "#fff", "#a8a29e"));
      DESTS.forEach(dest => square(lctx, dest, node, "#fff", "#a8a29e"));
      square(lctx, HUB, Math.max(26, 44 * s), "#fff", "#002bff"); square(lctx, HUB, Math.max(9, 14 * s), "#002bff", "#002bff");
      label(lctx, "PRACTICES", X(SOURCES[0][0]) - node / 2, Y(SOURCES[0][1]) - node - 4, "#78716c");
      label(lctx, "SCRIPTLINKRX", X(HUB[0]), Y(HUB[1]) + Math.max(26, 44 * s) / 2 + 16, "#002bff", "center");
      label(lctx, "17 PARTNER PHARMACIES", X(PHARMACIES[0][0]) - node / 2, Y(ROWS[0]) - node - 4, "#78716c");
      label(lctx, "CLINIC", X(DESTS[0][0]) + node / 2, Y(DESTS[0][1]) - node - 4, "#78716c", "right");
      label(lctx, "PATIENT", X(DESTS[1][0]) + node / 2, Y(DESTS[1][1]) + node + 12, "#78716c", "right");
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(layer, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const packet of packets) {
        const fade = packet.done !== null ? Math.max(0, 1 - (clock - packet.done) / 900) : 1;
        const end = Math.min(packet.dist, packet.cum[packet.cum.length - 1]);
        ctx.strokeStyle = `rgba(0, 43, 255, ${0.5 * fade})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(X(packet.path[0][0]), Y(packet.path[0][1]));
        for (let i = 1; i < packet.path.length && packet.cum[i] <= end; i++) ctx.lineTo(X(packet.path[i][0]), Y(packet.path[i][1]));
        const [hx, hy] = pointAt(packet, end);
        ctx.lineTo(X(hx), Y(hy)); ctx.stroke();
        if (end >= packet.cum[6]) square(ctx, PHARMACIES[packet.pharmacy], node, `rgba(0, 43, 255, ${fade})`, "#002bff");
        if (packet.done !== null) square(ctx, DESTS[packet.dest], node, `rgba(0, 43, 255, ${fade})`, "#002bff");
        if (packet.wait > 0 && end === packet.cum[3]) { ctx.strokeStyle = "rgba(0, 43, 255, 0.25)"; const r = Math.max(36, 60 * s) / 2; ctx.strokeRect(X(HUB[0]) - r, Y(HUB[1]) - r, r * 2, r * 2); }
        if (packet.done === null) { ctx.fillStyle = end > packet.cum[6] ? "#1a194c" : "#002bff"; ctx.fillRect(X(hx) - 3.5, Y(hy) - 3.5, 7, 7); }
      }
    };

    const step = (time: number) => {
      const dt = Math.min(64, last ? time - last : 16);
      last = time; clock += dt; spawn -= dt;
      if (spawn <= 0 && packets.length < 4) { packets.push(makePacket(Math.floor(Math.random() * 3), Math.floor(Math.random() * 17), Math.floor(Math.random() * 2))); spawn = 1500; }
      for (const packet of packets) {
        const total = packet.cum[packet.cum.length - 1];
        if (packet.wait > 0) { packet.wait -= dt; continue; }
        const before = packet.dist;
        packet.dist = Math.min(total, packet.dist + dt * SPEED);
        for (const [vertex, hold] of HOLDS) if (before < packet.cum[vertex] && packet.dist >= packet.cum[vertex]) { packet.dist = packet.cum[vertex]; packet.wait = hold; }
        if (packet.dist >= total && packet.done === null) packet.done = clock;
      }
      packets = packets.filter(packet => packet.done === null || clock - packet.done < 900);
      draw();
      frame = window.requestAnimationFrame(step);
    };
    const run = () => {
      const go = visible && !document.hidden && !reduced;
      if (go && !frame) { last = 0; frame = window.requestAnimationFrame(step); }
      if (!go && frame) { window.cancelAnimationFrame(frame); frame = 0; }
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height; dpr = Math.min(2, window.devicePixelRatio || 1);
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      const wide = window.matchMedia("(min-width: 1041px)").matches; // canvas sits behind the copy; draw on the right half
      s = wide ? Math.min((w * 0.5) / NW, (h - 56) / NH) : Math.min((w - 24) / NW, (h - 24) / NH);
      ox = wide ? w - NW * s - 32 : (w - NW * s) / 2; oy = (h - NH * s) / 2;
      node = Math.max(7, 12 * s);
      paintLayer();
      draw();
    };
    const sizer = new ResizeObserver(resize);
    sizer.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", run);
    document.fonts?.ready.then(() => { if (alive) resize(); });
    return () => { alive = false; sizer.disconnect(); observer.disconnect(); document.removeEventListener("visibilitychange", run); if (frame) window.cancelAnimationFrame(frame); };
  }, [reduced]);
  return <canvas ref={ref} className="pin-canvas" role="img" aria-label="Schematic: orders travel from practices through ScriptLinkRx to one of 17 partner pharmacies, then on to the clinic or the patient." />;
}

/* ---------- How it works: one order, four hops ---------- */

function HowItWorks({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.35);
  const [step, setStep] = useState(() => (reduced ? route.length - 1 : 0));
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const running = !reduced && !paused && !hover && onScreen;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % route.length), step === route.length - 1 ? 3800 : 2700);
    return () => window.clearTimeout(timer);
  }, [step, running]);
  const pick = (index: number) => { setStep(index); setPaused(true); };

  return <div ref={ref} className="pin-how" style={{ "--pin-step": step } as CSSProperties} onPointerEnter={event => { if (event.pointerType === "mouse") setHover(true); }} onPointerLeave={() => setHover(false)}>
    <div className="pin-how-bar">
      <p><span className="pin-dot" aria-hidden="true" />One order, four hops <em>Illustrative order · patient in Texas</em></p>
      {!reduced && <button type="button" className="pin-how-toggle" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? "Play" : "Pause"}</button>}
    </div>
    <ol className="pin-route">
      {route.map((item, index) => <li key={item.tag} data-state={index < step ? "done" : index === step ? "now" : "next"} aria-current={index === step ? "step" : undefined}>
        <span className="pin-route-icon">{item.icon ? <item.icon size={20} strokeWidth={1.25} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" />}</span>
        <span className="pin-route-tag">{String(index + 1).padStart(2, "0")} · {item.tag}</span>
        <strong>{item.node}</strong>
        <small>{item.role}</small>
        <em>{index <= step ? <><Check size={11} strokeWidth={2.5} aria-hidden="true" />{item.status}</> : "Waiting"}</em>
        <p className="pin-route-text">{item.text}</p>
        {index < route.length - 1 && <span className="pin-wire" aria-hidden="true">{index === step - 1 && !reduced && <i key={step} className="pin-packet" />}</span>}
      </li>)}
    </ol>
    <div className="pin-how-cols">
      {route.map((item, index) => <button key={item.tag} type="button" className="pin-how-col" aria-pressed={index === step} onClick={() => pick(index)}>
        <span className="pin-how-tag">{String(index + 1).padStart(2, "0")} · {item.tag}</span>
        <span className="pin-how-metric"><b>{item.metric}</b><small>{item.caption}</small></span>
        <span className="pin-how-text">{item.text}</span>
      </button>)}
    </div>
    <div className="pin-how-indicator" aria-hidden="true"><i /></div>
  </div>;
}

/* ---------- Orders console (illustrative) ---------- */

function OrdersConsole() {
  const [filter, setFilter] = useState<"all" | "503A" | "503B">("all");
  const [selected, setSelected] = useState(orders[0].id);
  const list = orders.filter(order => filter === "all" || order.kind === filter);
  const current = orders.find(order => order.id === selected) ?? orders[0];
  const choose = (next: "all" | "503A" | "503B") => {
    setFilter(next);
    const visible = orders.filter(order => next === "all" || order.kind === next);
    if (!visible.some(order => order.id === selected)) setSelected(visible[0].id);
  };
  return <figure className="pin-console" aria-label="Illustrative preview of the orders list in ScriptLinkRx">
    <div className="pin-console-top"><span><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />ScriptLinkRx · Orders</span></div>
    <div className="pin-console-app">
      <div className="pin-console-side" aria-hidden="true">
        <p>Ordering</p>
        <ul>{consoleSide.map(([Icon, text]) => <li key={text} data-on={text === "Orders"}><Icon size={14} strokeWidth={1.5} />{text}</li>)}</ul>
        <p>Account</p>
        <ul><li><Building2 size={14} strokeWidth={1.5} />Example Clinic</li></ul>
      </div>
      <div className="pin-console-main">
        <div className="pin-console-head"><strong>Orders <span>({list.length})</span></strong><span className="pin-console-new" aria-hidden="true"><Plus size={13} />New order</span></div>
        <div className="pin-console-tabs" role="group" aria-label="Filter orders">
          {(["all", "503A", "503B"] as const).map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => choose(item)}>{item === "all" ? "All" : item}<em>{orders.filter(order => item === "all" || order.kind === item).length}</em></button>)}
        </div>
        <div className="pin-console-row pin-console-th" aria-hidden="true"><span>Order</span><span>Status</span><span>Type</span><span>Ships to</span></div>
        <ul className="pin-console-list">{list.map(order => <li key={order.id}>
          <button type="button" className="pin-console-row" aria-pressed={order.id === current.id} onClick={() => setSelected(order.id)}>
            <span><b>{order.product}</b><small>{order.id} · {order.who}</small></span>
            <span className="pin-stage" data-stage={order.stage}><i />{stages[order.stage]}</span>
            <span className="pin-kind">{order.kind}</span>
            <span className="pin-ships">{order.ships}</span>
          </button>
        </li>)}</ul>
      </div>
      <div className="pin-console-detail" aria-live="polite">
        <p className="pin-console-id">{current.id} · {current.kind}</p>
        <strong>{current.product}</strong>
        <dl>
          <div><dt>For</dt><dd>{current.who}</dd></div>
          <div><dt>Filled by</dt><dd>{current.logo ? <img src={current.logo} alt="" loading="lazy" /> : <Building2 size={14} aria-hidden="true" />}{current.pharmacy}</dd></div>
          <div><dt>Ships to</dt><dd>{current.ships}</dd></div>
        </dl>
        <ol className="pin-console-track">{stages.map((stage, index) => <li key={stage} data-state={index < current.stage ? "done" : index === current.stage ? "now" : "next"}><i>{index <= current.stage && <Check size={10} strokeWidth={3} aria-hidden="true" />}</i>{stage}</li>)}</ol>
      </div>
    </div>
    <figcaption>Illustrative preview. Patients and orders are fictional.</figcaption>
  </figure>;
}

/* ---------- 503A or 503B: a sentence that resolves to a route ---------- */

function Sourcing() {
  const [kind, setKind] = useState<"503A" | "503B">("503A");
  const [ship, setShip] = useState<"patient" | "clinic">("patient");
  const patient = kind === "503A";
  const rows = patient
    ? [["Cart", "503A · Patient cart"], ["Filled by", "A state-licensed 503A pharmacy licensed in the patient’s state"], ["Prescription", "Signed by a licensed prescriber for one named patient"], ["Ships to", ship === "patient" ? "The patient’s address" : "Your clinic"], ["Records", "Kept apart from 503B orders"]]
    : [["Cart", "503B · Office cart"], ["Filled by", "An FDA-registered 503B outsourcing facility, after you enroll with it"], ["For", "In-office administration, compounded in batches"], ["Ships to", "Your practice"], ["Records", "Kept apart from 503A orders"]];
  return <div className="pin-builder">
    <div className="pin-builder-ask">
      <p className="pin-builder-sentence">
        <label htmlFor="pin-kind">I’m ordering</label>{" "}
        <span className="pin-select"><select id="pin-kind" value={kind} onChange={event => setKind(event.target.value === "503B" ? "503B" : "503A")}><option value="503A">for one named patient</option><option value="503B">office-use stock</option></select><ChevronDown size={18} aria-hidden="true" /></span>{" "}
        <label htmlFor="pin-ship">to ship to</label>{" "}
        <span className="pin-select"><select id="pin-ship" value={patient ? ship : "practice"} disabled={!patient} onChange={event => setShip(event.target.value === "clinic" ? "clinic" : "patient")}>{patient ? <><option value="patient">the patient</option><option value="clinic">the clinic</option></> : <option value="practice">my practice</option>}</select><ChevronDown size={18} aria-hidden="true" /></span>
      </p>
      <p className="pin-builder-hint">Both run from one ScriptLinkRx account, in separate carts and checkouts.</p>
      <div className="pin-links"><a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a><a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowUpRight size={15} aria-hidden="true" /></a></div>
    </div>
    <div className="pin-builder-result" aria-live="polite">
      <p className="pin-chip">{`{${kind}}`}</p>
      <dl>{rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </div>;
}

/* ---------- Page ---------- */

export function PineconeLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [notice, setNotice] = useState(true);
  const [heroRef, heroActive] = useOnScreen<HTMLElement>(0.2);
  const [stripRef, stripActive] = useOnScreen<HTMLDivElement>(0);
  const typed = useTyping(heroActive && !reduced);
  const [cap, setCap] = useState<number | null>(0);
  const [faq, setFaq] = useState<number | null>(0);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    {notice && <div className="pin-notice">
      <p><span>Network</span>17 partner pharmacies licensed across all 50 states and DC. <a href="#coverage">See coverage</a></p>
      <button type="button" aria-label="Dismiss announcement" onClick={() => setNotice(false)}><X size={14} /></button>
    </div>}

    <header className="pin-header">
      <div className="pin-wrap pin-header-row">
        <Brand />
        <nav className="pin-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="pin-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="pin-hbtn pin-header-login" href="?view=login">Log in</a>
          <a className="pin-hbtn pin-hbtn-blue pin-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="pin-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="pin-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="pin-mobile-nav" className="pin-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="pin-hbtn pin-hbtn-blue" href="?view=request-demo">Book a demo</a>
        <a className="pin-hbtn" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" ref={heroRef} className="pin-hero" aria-labelledby="pin-hero-title">
      <div className="pin-wrap pin-hero-inner">
        <div className="pin-hero-visual"><NetworkCanvas reduced={reduced} /><p className="pin-hero-note">Schematic of how an order is routed. Not live activity.</p></div>
        <div className="pin-hero-fade" aria-hidden="true" />
        <div className="pin-hero-copy">
          <p className="pin-hero-eyebrow">Compounding, ordered</p>
          <h1 id="pin-hero-title">One login for <span className="pin-sr">17 partner pharmacies</span><span className="pin-type" aria-hidden="true">{reduced ? heroWords[0] : typed}<i /></span></h1>
          <p className="pin-lede">The compounding medications ordering platform for clinics, med spas and telehealth practices. Order from licensed 503A pharmacies and FDA-registered 503B facilities, and track every order in one list.</p>
          <div className="pin-actions"><Btn href="?view=request-demo">Book a demo</Btn><Btn href="?view=register" tone="line">Get started</Btn></div>
          <ul className="pin-hero-facts" aria-label="The network today">{facts.map(item => <li key={item.label}><b>{item.value}</b> {item.label}</li>)}</ul>
        </div>
      </div>
    </section>

    <section className="pin-triad-sec" aria-labelledby="pin-triad-title">
      <h2 id="pin-triad-title" className="pin-sr">Why practices can rely on the network</h2>
      <div className="pin-wrap pin-triad">
        {triad.map(item => <article key={item.title}>
          <div className="pin-triad-top"><span className="pin-icon-box"><item.icon size={22} strokeWidth={1} aria-hidden="true" /></span>{item.badge && <img className="pin-triad-badge" src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />}</div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>)}
      </div>
    </section>

    <section id="how" className="pin-sec" aria-labelledby="pin-how-title">
      <div className="pin-wrap">
        <Head id="pin-how-title" eyebrow="How it works" title="How ScriptLinkRx works" action={<Btn href="?view=request-demo" tone="line">See a walkthrough</Btn>}>ScriptLinkRx sits between your practice and licensed compounding pharmacies. It filters, routes and tracks the order. It does not prescribe, compound or dispense.</Head>
        <HowItWorks reduced={reduced} />
      </div>
    </section>

    <section className="pin-network" aria-label="Partner pharmacies">
      <div className="pin-wrap pin-network-row">
        <p className="pin-network-label">Filled by independently licensed pharmacies</p>
        <div ref={stripRef} className="pin-marquee" data-run={stripActive && !reduced} tabIndex={0} role="group" aria-label="Partner pharmacy logos">
          <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        </div>
      </div>
      <p className="pin-wrap pin-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
    </section>

    <section id="orders" className="pin-sec" aria-labelledby="pin-orders-title">
      <div className="pin-wrap">
        <Head id="pin-orders-title" eyebrow="Orders" title="Every order, always visible" action={<Btn href="?view=request-demo" tone="line">See it in a demo</Btn>}>Pharmacy review, compounding, shipment and delivery in one list, with live tracking pushed to your dashboard. Select an order to see where it is.</Head>
        <OrdersConsole />
      </div>
    </section>

    <section id="platform" className="pin-sec" aria-labelledby="pin-platform-title">
      <div className="pin-wrap">
        <Head id="pin-platform-title" eyebrow="Platform" title="One account for all of compounding" action={<Btn href="?view=sales-catalog" tone="line">View catalog</Btn>}>Patient prescriptions and office-use stock, from the first search to the patient’s door.</Head>
        <div className="pin-caps">
          {capabilities.map((item, index) => <div key={item.tag} className="pin-cap" data-open={cap === index}>
            <h3><button type="button" aria-expanded={cap === index} aria-controls={`pin-cap-${index}`} onClick={() => setCap(cap === index ? null : index)}>
              <span className="pin-chip">{`{${item.tag}}`}</span>
              <span className="pin-cap-title">{item.title}</span>
              <span className="pin-cap-stat"><b>{item.value}</b><small>{item.unit}</small></span>
              <Plus className="pin-cap-icon" size={18} aria-hidden="true" />
            </button></h3>
            <div id={`pin-cap-${index}`} className="pin-cap-body" role="region" aria-label={item.title} hidden={cap !== index}><p>{item.text}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="roles" className="pin-sec" aria-labelledby="pin-roles-title">
      <div className="pin-wrap">
        <Head id="pin-roles-title" eyebrow="Who does what" title={<>Not a pharmacy. Not a prescriber. <span>The platform between them.</span></>}>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Head>
        <div className="pin-matrix-frame">
          <table className="pin-matrix">
            <caption className="pin-sr">Which party is responsible for each part of an order</caption>
            <thead><tr><th scope="col"><span className="pin-mono">Responsibility</span></th>{parties.map(party => <th key={party.name} scope="col"><span className="pin-matrix-icon">{party.icon ? <party.icon size={16} strokeWidth={1.25} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" />}</span><span className="pin-long">{party.name}</span><span className="pin-short" aria-hidden="true">{party.short}</span></th>)}</tr></thead>
            <tbody>{duties.map(([duty, owner]) => <tr key={duty} data-owner={owner}><th scope="row">{duty}</th>{parties.map((party, index) => <td key={party.name}>{index === owner ? <span className="pin-yes"><Check size={11} strokeWidth={3} aria-hidden="true" /><span className="pin-sr">{party.name}</span></span> : <span className="pin-no"><span className="pin-sr">Not {party.name}</span></span>}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="sourcing" className="pin-sec" aria-labelledby="pin-sourcing-title">
      <div className="pin-wrap">
        <Head id="pin-sourcing-title" eyebrow="503A & 503B" title="503A for your patients. 503B for your practice." action={<Btn href={`${SITE}/blog/503a-vs-503b-compounding-pharmacies`} tone="line">503A vs 503B guide</Btn>}>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. Tell us what you are ordering and see the route.</Head>
        <Sourcing />
      </div>
    </section>

    <section id="coverage" className="pin-sec" aria-labelledby="pin-coverage-title">
      <div className="pin-wrap">
        <Head id="pin-coverage-title" eyebrow="Coverage" title="Your patient’s state decides what you see">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Head>
        <div className="pin-coverage"><LandingCoverage /></div>
        <p className="pin-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
        <dl className="pin-stats">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </div>
    </section>

    <section id="start" className="pin-sec" aria-labelledby="pin-start-title">
      <div className="pin-wrap">
        <Head id="pin-start-title" eyebrow="Getting started" title="Start with the practice you already run">Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Head>
        <ol className="pin-start">{start.map((item, index) => <li key={item.tag}>
          <p className="pin-how-tag">{String(index + 1).padStart(2, "0")} · {item.tag}</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a className="pin-arrow-link" href={item.href}>{item.cta}<ArrowRight size={15} aria-hidden="true" /></a>
        </li>)}</ol>
      </div>
    </section>

    <section id="faq" className="pin-sec" aria-labelledby="pin-faq-title">
      <div className="pin-wrap pin-faq">
        <div className="pin-faq-side">
          <p className="pin-eyebrow">FAQ</p>
          <h2 id="pin-faq-title">Fair questions. Straight answers.</h2>
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="pin-faq-list">{faqs.map((item, index) => <div key={item.q} data-open={faq === index}>
          <h3><button type="button" aria-expanded={faq === index} aria-controls={`pin-faq-${index}`} onClick={() => setFaq(faq === index ? null : index)}><span>{item.q}</span><Plus size={18} aria-hidden="true" /></button></h3>
          <div id={`pin-faq-${index}`} className="pin-faq-answer" role="region" aria-label={item.q} hidden={faq !== index}><p>{item.a}</p></div>
        </div>)}</div>
      </div>
    </section>

    <section id="cta" className="pin-closing" aria-labelledby="pin-closing-title">
      <div className="pin-wrap pin-closing-band" aria-hidden="true" />
      <div className="pin-wrap pin-closing-row">
        <div className="pin-closing-title"><h2 id="pin-closing-title">Start ordering from 17 pharmacies with one login</h2></div>
        <div className="pin-closing-text"><p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p></div>
        <div className="pin-closing-actions"><Btn href="?view=request-demo" tone="ink">Book a demo</Btn><Btn href="?view=register" tone="line">Get started</Btn></div>
      </div>
    </section>

    <footer className="pin-footer">
      <div className="pin-wrap">
        <div className="pin-footer-top">
          <div className="pin-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="pin-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="pin-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="pin-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
