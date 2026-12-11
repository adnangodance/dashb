import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { ArrowRight, ArrowUp, Building2, Check, ChevronDown, ClipboardList, CreditCard, FileText, FolderLock, Home, KeyRound, Link2, MapPin, Menu, MousePointer2, Package, Phone, Pill, Plus, Printer, RefreshCw, Search, ShieldCheck, Stethoscope, Tag, Truck, UserRound, Users, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import type { CubeFrame, PageloopCubeScene } from "./pageloop-cube-scene";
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
import "./LandingPageloop.css";

// Laid out after pageloop.ai: a royal-blue hero that fades to white, light-weight headlines, a glossy
// 3D cube of blocks with one yellow piece that drops into the gap, a sticky scroll story (the problem,
// then "Introducing", which opens onto the product), and a three-column walkthrough with a sticky
// mock-up in the middle. Here the cube is one order and the yellow piece is the pharmacy licensed in
// the patient's state. Copy and figures follow the live scriptlinkrx.com as used by the other versions.
// Names, orders and the "what you've tried" cards in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#product" },
  { label: "Who does what", href: "#roles" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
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
  { label: "ScriptLinkRx", links: [{ label: "Product", href: "#product" }, { label: "View catalog", href: "?view=sales-catalog" }, { label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "About", href: `${SITE}/about` }, { label: "Request a demo", href: "?view=request-demo" }] },
  { label: "On this page", links: [{ label: "Who does what", href: "#roles" }, { label: "Getting started", href: "#start" }, { label: "Coverage", href: "#coverage" }, { label: "FAQs", href: "#faq" }] },
  { label: "Guides", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (a: number, b: number, value: number) => { const t = clamp((value - a) / (b - a)); return t * t * (3 - 2 * t); };
const vars = (values: Record<string, string | number>) => values as CSSProperties;

/* ---------- Isometric blocks ---------- */

const COS = Math.cos(Math.PI / 6);
type Box = { x: number; y: number; z: number; w: number; d: number; h: number };
type Tone = "blue" | "sky" | "yellow" | "glass" | "brand";
// Faces use the shared gradients in <PieceShading>, so the small pieces read as glossy blocks.
const tones: Record<Tone, { top: string; left: string; right: string; ink: string; edge: string }> = {
  blue: { top: "url(#pl-g-blue-top)", left: "url(#pl-g-blue-left)", right: "url(#pl-g-blue-right)", ink: "#fff", edge: "#ffffff70" },
  sky: { top: "url(#pl-g-sky-top)", left: "url(#pl-g-sky-left)", right: "url(#pl-g-sky-right)", ink: "#fff", edge: "#ffffff70" },
  yellow: { top: "url(#pl-g-yellow-top)", left: "url(#pl-g-yellow-left)", right: "url(#pl-g-yellow-right)", ink: "#4a3a05", edge: "#fffbe6cc" },
  // ScriptLinkRx's own blues (Current's --sx-ice, --sx-blue and --sx-navy), for the walkthrough on Current.
  brand: { top: "url(#pl-g-brand-top)", left: "url(#pl-g-brand-left)", right: "url(#pl-g-brand-right)", ink: "#fff", edge: "#ffffff80" },
  glass: { top: "#ffffff73", left: "#ffffff40", right: "#ffffff26", ink: "#fff", edge: "#ffffffb3" },
};

function PieceShading() {
  const face = (id: string, from: string, to: string, angle: [number, number, number, number]) => <linearGradient id={id} x1={angle[0]} y1={angle[1]} x2={angle[2]} y2={angle[3]}><stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>;
  return <svg className="pl-shading" width="0" height="0" aria-hidden="true" focusable="false">
    <defs>
      {face("pl-g-yellow-top", "#fff6c4", "#f8dc6a", [0, 0, 1, 1])}
      {face("pl-g-yellow-left", "#f7d95a", "#e9bf33", [0, 0, 0, 1])}
      {face("pl-g-yellow-right", "#e6bd3a", "#cf9f1f", [0, 0, 0, 1])}
      {face("pl-g-blue-top", "#b4d3fb", "#7eaff2", [0, 0, 1, 1])}
      {face("pl-g-blue-left", "#4f8cee", "#2f6be0", [0, 0, 0, 1])}
      {face("pl-g-blue-right", "#2e66d8", "#1f4fb8", [0, 0, 0, 1])}
      {face("pl-g-sky-top", "#d2e5fd", "#a9cbf8", [0, 0, 1, 1])}
      {face("pl-g-sky-left", "#6ea5f2", "#4a86e6", [0, 0, 0, 1])}
      {face("pl-g-sky-right", "#4a82e2", "#3267cf", [0, 0, 0, 1])}
      {face("pl-g-brand-top", "#dfe5ff", "#a9b8ff", [0, 0, 1, 1])}
      {face("pl-g-brand-left", "#5873ff", "#3f5efb", [0, 0, 0, 1])}
      {face("pl-g-brand-right", "#2a3fc4", "#0d1251", [0, 0, 0, 1])}
    </defs>
  </svg>;
}

function iso(unit: number, x: number, y: number, z: number): [number, number] {
  return [(x - y) * COS * unit, (x + y) * 0.5 * unit - z * unit];
}

// One cuboid drawn as its three visible faces. x runs down-right, y down-left, z up.
function IsoBlock({ box, tone, unit, left, right }: { box: Box; tone: Tone; unit: number; left?: string; right?: string }) {
  const { x, y, z, w, d, h } = box;
  const p = (a: number, b: number, c: number) => iso(unit, a, b, c).map(n => n.toFixed(1)).join(",");
  const color = tones[tone];
  const [lx, ly] = iso(unit, x, y + d, z + h);
  const [rx, ry] = iso(unit, x + w, y + d, z + h);
  const middle = (h * unit) / 2 + 4.5;
  return <g stroke={color.edge} strokeWidth="0.8" strokeLinejoin="round">
    <polygon points={[p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h)].join(" ")} fill={color.top} />
    <polygon points={[p(x, y + d, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x, y + d, z)].join(" ")} fill={color.left} />
    <polygon points={[p(x + w, y, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x + w, y, z)].join(" ")} fill={color.right} />
    <polyline points={[p(x, y + d, z + h), p(x + w, y + d, z + h), p(x + w, y, z + h)].join(" ")} fill="none" stroke="#ffffff" strokeOpacity={tone === "glass" ? 0 : 0.75} strokeWidth="1.1" />
    {left && <text transform={`matrix(${COS.toFixed(3)},0.5,0,1,${lx.toFixed(1)},${ly.toFixed(1)})`} x="11" y={middle} fill={color.ink} stroke="none" className="pl-iso-label">{left}</text>}
    {right && <text transform={`matrix(${COS.toFixed(3)},-0.5,0,1,${rx.toFixed(1)},${ry.toFixed(1)})`} x="11" y={middle} fill={color.ink} stroke="none" className="pl-iso-label">{right}</text>}
  </g>;
}

// Small yellow pieces used as chapter marks and decoration.
const shapes: Record<"bar" | "ell" | "plus" | "pair" | "step", Box[]> = {
  bar: [{ x: 0, y: 0, z: 0, w: 1, d: 2.4, h: 0.7 }],
  ell: [{ x: 0, y: 0, z: 0, w: 1, d: 2, h: 0.7 }, { x: 1, y: 1, z: 0, w: 1, d: 1, h: 0.7 }],
  plus: [{ x: 1, y: 0, z: 0, w: 1, d: 1, h: 0.7 }, { x: 0, y: 1, z: 0, w: 3, d: 1, h: 0.7 }, { x: 1, y: 2, z: 0, w: 1, d: 1, h: 0.7 }],
  pair: [{ x: 0, y: 0, z: 0, w: 1.1, d: 2, h: 0.6 }, { x: 1.5, y: 0.7, z: 0, w: 1.1, d: 2, h: 0.6 }],
  step: [{ x: 0, y: 0, z: 0, w: 2, d: 1, h: 0.7 }, { x: 1, y: 1, z: 0, w: 2, d: 1, h: 0.7 }],
};

function Piece({ shape, size = 64, tone = "yellow", className = "", style }: { shape: keyof typeof shapes; size?: number; tone?: Tone; className?: string; style?: CSSProperties }) {
  const unit = 20;
  const boxes = shapes[shape];
  const corners = boxes.flatMap(b => [iso(unit, b.x, b.y, b.z + b.h), iso(unit, b.x + b.w, b.y, b.z + b.h), iso(unit, b.x, b.y + b.d, b.z + b.h), iso(unit, b.x + b.w, b.y + b.d, b.z), iso(unit, b.x + b.w, b.y, b.z), iso(unit, b.x, b.y + b.d, b.z)]);
  const xs = corners.map(c => c[0]), ys = corners.map(c => c[1]);
  const minX = Math.min(...xs) - 2, minY = Math.min(...ys) - 2, width = Math.max(...xs) - minX + 2, height = Math.max(...ys) - minY + 2;
  return <svg className={`pl-piece ${className}`} style={style} width={size} height={size * height / width} viewBox={`${minX} ${minY} ${width} ${height}`} aria-hidden="true">
    {boxes.map((box, index) => <IsoBlock key={index} box={box} tone={tone} unit={unit} />)}
  </svg>;
}

// The SVG cube: shown while the 3D scene loads, and kept if WebGL is not available.
function OrderCubeDrawing() {
  const unit = 50, h = 0.8;
  const base: { box: Box; tone: Tone; left?: string; right?: string }[] = [
    { box: { x: 0, y: 0, z: 0, w: 3, d: 1.5, h }, tone: "blue" },
    { box: { x: 0, y: 1.5, z: 0, w: 1.6, d: 1.5, h }, tone: "blue", left: "Refills" },
    { box: { x: 1.6, y: 1.5, z: 0, w: 1.4, d: 1.5, h }, tone: "blue", left: "Records" },
  ];
  const middle: typeof base = [
    { box: { x: 0, y: 0, z: h, w: 1.5, d: 3, h }, tone: "blue", left: "Tracking" },
    { box: { x: 1.5, y: 0, z: h, w: 1.5, d: 3, h }, tone: "sky", left: "Payment", right: "Prescription" },
  ];
  const top: typeof base = [
    { box: { x: 0, y: 0, z: h * 2, w: 1.5, d: 1.5, h }, tone: "sky" },
    { box: { x: 0, y: 1.5, z: h * 2, w: 1.5, d: 1.5, h }, tone: "blue", left: "Patient" },
  ];
  return <svg className="pl-cube-poster" viewBox="-170 -250 340 420" role="presentation">
    <g className="pl-cube-base">{base.map((item, index) => <IsoBlock key={index} unit={unit} {...item} />)}</g>
    {middle.map((item, index) => <IsoBlock key={index} unit={unit} {...item} />)}
    {top.map((item, index) => <IsoBlock key={index} unit={unit} {...item} />)}
    <IsoBlock unit={unit} box={{ x: 1.5, y: 0, z: h * 2, w: 1.5, d: 1.5, h }} tone="glass" />
    <g className="pl-cube-key"><IsoBlock unit={unit} box={{ x: 1.5, y: 0, z: h * 2, w: 1.5, d: 1.5, h }} tone="yellow" right="Pharmacy" /></g>
    <IsoBlock unit={unit} box={{ x: 1.5, y: 1.5, z: h * 2, w: 1.5, d: 1.5, h }} tone="blue" left="Catalog" right="Price" />
  </svg>;
}

// Hero: one order as a cube of its parts. The yellow piece is the pharmacy licensed in the patient's
// state. A three.js scene takes over from the drawing once it has loaded: blocks build up, the piece
// hovers and drops in (on a loop at the top of the page, for good once you scroll), and the cube
// turns with the scroll and leans toward the pointer. The tags follow points on the cube.
function HeroCube({ reduced }: { reduced: boolean }) {
  const figureRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tagA = useRef<HTMLParagraphElement>(null);
  const tagB = useRef<HTMLParagraphElement>(null);
  const tagC = useRef<HTMLParagraphElement>(null);
  const [mode, setMode] = useState<"drawing" | "model">("drawing");

  useEffect(() => {
    const figure = figureRef.current, stage = stageRef.current;
    const hero = figure?.closest<HTMLElement>(".pl-hero");
    if (!figure || !stage || !hero) return;
    let scene: PageloopCubeScene | undefined;
    let cancelled = false;
    let visible = true;
    let seated: boolean | null = null;
    let frame = 0;

    const place = (tag: HTMLElement | null, point: { x: number; y: number }) => { tag?.style.setProperty("translate", `${point.x.toFixed(1)}px ${point.y.toFixed(1)}px`); };
    const onFrame = (state: CubeFrame) => {
      place(tagA.current, state.patient);
      place(tagB.current, state.piece);
      place(tagC.current, state.slot);
      const now = state.seated > 0.9;
      if (now !== seated) { seated = now; figure.dataset.seated = String(now); }
    };
    const update = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const progress = clamp(-rect.top / (rect.height * 0.55));
      hero.style.setProperty("--pl-h", progress.toFixed(4));
      scene?.setProgress(progress);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const run = () => scene?.setRunning(visible && !document.hidden);
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    watcher.observe(figure);
    const resize = new ResizeObserver(() => scene?.resize());
    resize.observe(stage);
    const point = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = figure.getBoundingClientRect();
      scene?.setPointer((event.clientX - rect.left) / rect.width * 2 - 1, (event.clientY - rect.top) / rect.height * 2 - 1);
    };
    const leave = () => scene?.setPointer(0, 0);
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    document.addEventListener("visibilitychange", run);
    hero.addEventListener("pointermove", point);
    hero.addEventListener("pointerleave", leave);

    import("./pageloop-cube-scene")
      .then(module => module.createPageloopCube(stage, { reduced, onFrame, onReady: () => { if (!cancelled) setMode("model"); } }))
      .then(created => {
        if (cancelled) { created.dispose(); return; }
        scene = created;
        update();
        run();
      })
      .catch(() => setMode("drawing"));

    return () => {
      cancelled = true;
      if (frame) cancelAnimationFrame(frame);
      watcher.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      document.removeEventListener("visibilitychange", run);
      hero.removeEventListener("pointermove", point);
      hero.removeEventListener("pointerleave", leave);
      scene?.dispose();
    };
  }, [reduced]);

  return <figure ref={figureRef} className="pl-cube" data-mode={mode} data-seated="false" aria-label="Illustration: an order is built from its parts, and the pharmacy licensed in the patient’s state is the piece that completes it">
    <div className="pl-cube-halo" aria-hidden="true" />
    <OrderCubeDrawing />
    <div ref={stageRef} className="pl-cube-stage" aria-hidden="true" />
    <p ref={tagA} className="pl-tag pl-tag-a"><UserRound size={13} aria-hidden="true" /><span>New order</span>Patient ships to Texas</p>
    <p ref={tagB} className="pl-tag pl-tag-b"><MapPin size={13} aria-hidden="true" /><span>Missing piece</span>A pharmacy licensed in TX</p>
    <p ref={tagC} className="pl-tag pl-tag-c"><Check size={13} aria-hidden="true" /><span>Matched</span>Order sent, no fax</p>
  </figure>;
}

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

// `active` is true while the element is near the middle of the screen; `seen` latches the first time.
function useActive<T extends Element>(margin = "-30% 0px -30% 0px") {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => { setActive(entry.isIntersecting); if (entry.isIntersecting) setSeen(true); }, { rootMargin: margin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [margin]);
  return [ref, active, seen] as const;
}

// Marks every [data-reveal] inside the page with data-in once it scrolls into view.
function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const scope = root.current?.parentElement;
    if (!scope) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { (entry.target as HTMLElement).dataset.in = "true"; observer.unobserve(entry.target); }
    }, { rootMargin: "0px 0px -12% 0px" });
    scope.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [root]);
}

// Writes where an element is on screen to --pl-v: -1 entering from below, 0 centred, 1 leaving above.
function useScreenPosition<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const centre = rect.top + rect.height / 2 - window.innerHeight / 2;
      element.style.setProperty("--pl-v", clamp(-centre / ((window.innerHeight + rect.height) / 2), -1, 1).toFixed(4));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); if (frame) cancelAnimationFrame(frame); };
  }, []);
  return ref;
}

/* ---------- Small parts ---------- */

// Splits text into word spans (--i is the word's index, --n the count on the wrapper) for staggered and scroll-linked reveals.
function Words({ text, className = "", start = 0 }: { text: string | string[]; className?: string; start?: number }) {
  const lines = Array.isArray(text) ? text : [text];
  let index = start;
  const count = lines.join(" ").split(/\s+/).length;
  return <span className={`pl-words ${className}`} style={vars({ "--n": count })}>
    {lines.map((line, lineIndex) => <span key={lineIndex} className="pl-words-line">
      {line.split(/\s+/).map((word, wordIndex, all) => <span key={wordIndex}><span className="pl-w" style={vars({ "--i": index++ })}>{word}</span>{wordIndex < all.length - 1 ? " " : ""}</span>)}
      {lineIndex < lines.length - 1 && <br />}
    </span>)}
  </span>;
}

function Brand({ tone = "ink" }: { tone?: "ink" | "white" | "blue" }) {
  return <a className="pl-brand" data-tone={tone} href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /><span>ScriptLinkRx</span></a>;
}

function Chip({ children }: { children: ReactNode }) {
  return <p className="pl-chip" data-reveal><Plus size={12} strokeWidth={2.4} aria-hidden="true" />{children}</p>;
}

function Arrowed({ href, children, tone = "white" }: { href: string; children: ReactNode; tone?: "white" | "blue" | "line" }) {
  return <a className={`pl-button pl-button-${tone}`} href={href}>{children}<span className="pl-button-arrow" aria-hidden="true"><ArrowRight size={15} /></span></a>;
}

// Dashed frame with four blue corner dots, as around Pageloop's mock-ups.
function Frame({ children, label }: { children: ReactNode; label: string }) {
  return <div className="pl-frame" role="img" aria-label={label}><i /><i /><i /><i /><div aria-hidden="true">{children}</div></div>;
}

// Counts up to a figure such as "5,000+" the first time it is on screen.
function CountUp({ value, reduced }: { value: string; reduced: boolean }) {
  const target = Number(value.replace(/[^\d]/g, ""));
  const suffix = value.replace(/[\d,]/g, "");
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(reduced ? target : 0);
  useEffect(() => {
    if (reduced) { setShown(target); return; }
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = clamp((now - start) / 1400);
        setShown(Math.round(target * (1 - (1 - t) ** 4)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(element);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [target, reduced]);
  return <dd ref={ref}><span className="pl-sr">{value}</span><span aria-hidden="true">{shown.toLocaleString("en-US")}{suffix}</span></dd>;
}

/* ---------- Story: the problem, then the introduction ---------- */

const portals = [
  { ...logos[0], left: 27, top: 14, speed: 1.0 }, { ...logos[1], left: 71, top: 20, speed: 0.6 },
  { ...logos[2], left: 12, top: 29, speed: 0.5 }, { ...logos[3], left: 87, top: 33, speed: 0.9 },
  { ...logos[6], left: 17, top: 67, speed: 0.8 }, { ...logos[7], left: 81, top: 72, speed: 0.5 },
  { ...logos[9], left: 33, top: 81, speed: 1.1 }, { ...logos[8], left: 66, top: 87, speed: 0.7 },
];

const attempts: { icon: LucideIcon; title: string; tag: string; text: string; left: number; top: number }[] = [
  { icon: KeyRound, title: "pharmacy-logins.xlsx", tag: "17 rows", text: "One password for every portal", left: 50, top: 17 },
  { icon: Printer, title: "Fax the prescription", tag: "Manual", text: "Sent. Did it arrive?", left: 13, top: 31 },
  { icon: Phone, title: "Where is the order?", tag: "On hold", text: "Calling the pharmacy again", left: 87, top: 34 },
  { icon: MapPin, title: "Licensed in Texas?", tag: "By hand", text: "Licensure checked per order", left: 22, top: 68 },
  { icon: Tag, title: "Three tabs open", tag: "Comparing", text: "Same product, three portals, three prices", left: 79, top: 70 },
];

const sidebar: [LucideIcon, string, string?][] = [[Home, "Home"], [ClipboardList, "Catalog"], [Package, "Orders", "23"], [Users, "Patients"], [Pill, "Pharmacies", "17"], [FolderLock, "Records"]];

// The product, as the story opens onto it: one catalog, filtered to the patient's state.
function CatalogApp({ partners = 17 }: { partners?: number }) {
  const items = [
    { name: "Testosterone Cypionate", by: "Rush Pharmacy", logo: rush, kind: "503A · patient-specific" },
    { name: "NAD+ Injection", by: "Pharmko Pharmacy", logo: pharmko, kind: "503A · patient-specific" },
    { name: "Sermorelin", by: "Striker Pharmacy", logo: striker, kind: "503A · patient-specific" },
    { name: "Office-use order", by: "Precision Compounding", logo: precision, kind: "503B · office use" },
  ];
  return <div className="pl-app" role="img" aria-label="Illustrative preview of the ScriptLinkRx catalog, filtered to pharmacies licensed in the patient’s state">
    <div className="pl-app-side" aria-hidden="true">
      <p><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />ScriptLinkRx</p>
      <span className="pl-inbox-new"><Plus size={13} />New order</span>
      <ul>{sidebar.map(([Icon, label, count]) => <li key={label} data-on={label === "Catalog"}><Icon size={14} strokeWidth={1.7} />{label}{count && <em>{label === "Pharmacies" ? partners : count}</em>}</li>)}</ul>
    </div>
    <div className="pl-app-main" aria-hidden="true">
      <div className="pl-app-bar">
        <p className="pl-app-search"><Search size={14} />Search products</p>
        <p className="pl-app-chip"><UserRound size={13} />Example Patient<b>Ships to TX</b></p>
      </div>
      <p className="pl-app-tabs"><span data-on="true">Patient · 503A</span><span>Office · 503B</span><em>Showing pharmacies licensed in Texas</em></p>
      <ul className="pl-app-grid">
        {items.map(item => <li key={item.name}>
          <p><img src={item.logo} alt="" loading="lazy" /><small>{item.kind}</small></p>
          <strong>{item.name}</strong>
          <span>{item.by}</span>
          <b><Check size={12} />Licensed in TX</b>
        </li>)}
        <li data-off="true"><p><i /><small>Hidden</small></p><strong>Not licensed in Texas</strong><span>Left out of this patient’s catalog</span></li>
        <li data-more="true"><strong>5,000+</strong><span>products from {partners} partner pharmacies, one login</span></li>
      </ul>
    </div>
  </div>;
}

// The story is one tall section with a sticky stage. Scroll progress is split into named stretches
// written as CSS variables: --a (first line), --ax (it leaves), --b (workarounds), --bw (wires draw),
// --bx (cards leave, wires turn blue), --c (the wires gather into "Introducing"), --d (it opens onto the product).
// Also shown on the Current design (LandingPage.tsx), which passes its own partner count and, as
// `app`, the product shot the story opens onto (Version 1's HeroDashboard instead of CatalogApp).
export function PageloopStory({ count = 17, app }: { count?: number; app?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  // The wires are drawn in the stage's own pixels so their dashes and pulses keep their length.
  const [size, setSize] = useState({ w: 1440, h: 900 });
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new ResizeObserver(([entry]) => setSize({ w: Math.round(entry.contentRect.width), h: Math.round(entry.contentRect.height) }));
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);
  const X = (value: number) => (value * size.w / 100).toFixed(1);
  const Y = (value: number) => (value * size.h / 100).toFixed(1);
  const wire = (left: number, top: number) => `M ${X(left)} ${Y(top + 4)} C ${X(left)} ${Y(84)}, ${X(50)} ${Y(74)}, ${X(50)} ${Y(100)}`;
  const spine = `M ${X(50)} 0 V ${Y(100)}`;
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame = 0;
    const set = (name: string, value: number) => element.style.setProperty(name, value.toFixed(4));
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const p = clamp(-rect.top / travel);
      set("--pl-p", p);
      set("--a", smooth(-0.04, 0.12, p));
      set("--ax", smooth(0.2, 0.27, p));
      set("--b", smooth(0.27, 0.4, p));
      set("--bw", smooth(0.31, 0.47, p));
      set("--bx", smooth(0.5, 0.58, p));
      set("--c", smooth(0.56, 0.65, p));
      set("--ci", smooth(0.63, 0.7, p));
      set("--d", smooth(0.72, 0.92, p));
      setPhase(p < 0.24 ? 0 : p < 0.56 ? 1 : 2);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); if (frame) cancelAnimationFrame(frame); };
  }, []);

  return <section ref={ref} className="pl-story" data-phase={phase} aria-labelledby="pl-story-title">
    <div ref={stageRef} className="pl-story-stage">
      <div className="pl-story-rails" aria-hidden="true">{portals.map(item => <i key={item.name} style={{ left: `${item.left}%` }} />)}</div>
      <ul className="pl-portals" aria-hidden={phase !== 0}>
        {portals.map(item => <li key={item.name} style={vars({ left: `${item.left}%`, top: `${item.top}%`, "--pl-speed": item.speed, "--pl-side": item.left < 50 ? -1 : 1 })}>
          <img src={item.image} alt="" loading="lazy" /><strong>{item.name}</strong><span><KeyRound size={11} aria-hidden="true" />Own login</span>
        </li>)}
      </ul>
      <svg className="pl-story-wires" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
        <defs><linearGradient id="pl-wire-hot" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={size.h}><stop offset="0" stopColor="#9fbcf5" stopOpacity="0" /><stop offset=".55" stopColor="#5b8cf0" /><stop offset="1" stopColor="#1d58c8" /></linearGradient></defs>
        {attempts.map(item => <path key={item.title} className="pl-wire" pathLength={1} d={wire(item.left, item.top)} />)}
        <path className="pl-wire pl-wire-spine" pathLength={1} d={spine} />
        {attempts.map((item, index) => <path key={`hot-${item.title}`} className="pl-wire-hot" pathLength={1} style={vars({ "--pl-n": index })} d={wire(item.left, item.top)} />)}
        <path className="pl-wire-hot pl-wire-spine" pathLength={1} d={spine} />
      </svg>
      <ul className="pl-attempts" aria-hidden={phase !== 1}>
        {attempts.map((item, index) => <li key={item.title} style={vars({ left: `${item.left}%`, top: `${item.top}%`, "--pl-n": index })}>
          <item.icon size={16} strokeWidth={1.7} aria-hidden="true" />
          <strong>{item.title}</strong><span>{item.tag.replace("17", String(count))}</span>
          <p>{item.text}</p>
        </li>)}
      </ul>
      <h2 id="pl-story-title" className="pl-story-line pl-story-a"><span className="pl-story-grey"><Words text="Your practice orders from" /></span> <Words text={`${count} pharmacies`} start={4} /></h2>
      <p className="pl-story-line pl-story-b"><span className="pl-story-grey"><Words text="But every one has its own portal" /></span><br /><span className="pl-story-grey"><Words text="&" start={7} /></span> <Words text="you’ve tried everything" start={8} /></p>
      <i className="pl-story-dot" aria-hidden="true" />
      <p className="pl-story-line pl-story-intro">
        <span className="pl-intro-a">Introducing</span>
        <span className="pl-intro-b"><img src={landingAsset("new_logo.svg")} width="42" height="34" alt="" /> ScriptLinkRx</span>
      </p>
      <div className="pl-story-app">{app ?? <CatalogApp partners={count} />}</div>
    </div>
  </section>;
}

/* ---------- Walkthrough mock-ups (all illustrative) ---------- */

const delay = (step: number) => vars({ "--pl-d": step });

function MockFilter() {
  return <>
    <p className="pl-m-status" style={delay(0)}><MapPin size={14} />Reading patient address <em className="pl-m-type">Austin, TX</em><i className="pl-m-caret" /></p>
    <div className="pl-m-card pl-m-scan" style={delay(1)}>
      <p className="pl-m-head"><ClipboardList size={14} />Catalog<span>Filtered to Texas</span></p>
      <ul className="pl-m-rows">
        <li style={delay(2)}><img src={rush} alt="" /><div><strong>Testosterone Cypionate</strong><small>Rush Pharmacy · licensed in TX</small></div><Check size={14} /></li>
        <li style={delay(3)}><img src={pharmko} alt="" /><div><strong>NAD+ Injection</strong><small>Pharmko · licensed in TX</small></div><Check size={14} /></li>
        <li className="pl-m-cut" style={delay(4)}><i /><div><strong>Not licensed in Texas</strong><small>Hidden from this patient’s catalog</small></div><X size={14} /></li>
      </ul>
    </div>
    <p className="pl-m-status pl-m-status-ok" style={delay(7)}><Check size={14} />2 of 3 shown <em>filtered by state licence</em></p>
  </>;
}

function MockSend() {
  return <>
    <div className="pl-m-card" style={delay(0)}>
      <p className="pl-m-head"><FileText size={14} />New order<span>503A · patient-specific</span></p>
      <dl className="pl-m-form">
        <div style={delay(1)}><dt>Prescriber</dt><dd><Stethoscope size={13} /><span className="pl-m-fill">Signed</span></dd></div>
        <div style={delay(2)}><dt>Patient</dt><dd><span className="pl-m-fill">Example Patient · TX</span></dd></div>
        <div style={delay(3)}><dt>Product</dt><dd><span className="pl-m-fill">Testosterone Cypionate</span></dd></div>
        <div style={delay(4)}><dt>Price</dt><dd><span className="pl-m-fill">Shown before you order</span></dd></div>
      </dl>
    </div>
    <p className="pl-m-compose" style={delay(5)}><span><b>Send order</b> to the pharmacy</span><i className="pl-m-send"><ArrowUp size={14} /><Check size={14} /></i><MousePointer2 className="pl-m-cursor" size={18} /></p>
    <p className="pl-m-status pl-m-status-ok" style={delay(8)}><Check size={14} />Sent in under a minute <em>no paperwork, no faxes</em></p>
  </>;
}

function MockCarts({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [tab, setTab] = useState(0);
  useEffect(() => {
    if (!active || reduced) return;
    const timer = window.setInterval(() => setTab(current => 1 - current), 2800);
    return () => window.clearInterval(timer);
  }, [active, reduced]);
  const carts = [
    { tag: "503A", title: "Patient cart", rows: [["For", "One named patient"], ["Filled by", "State-licensed pharmacy"], ["Ships to", "Clinic or patient"]] },
    { tag: "503B", title: "Office cart", rows: [["For", "In-office care"], ["Filled by", "FDA-registered facility"], ["Ships to", "Your practice"]] },
  ];
  return <>
    <p className="pl-m-tabs" data-tab={tab} style={delay(0)}><span data-on={tab === 0}><UserRound size={13} />Patient · 503A</span><span data-on={tab === 1}><Building2 size={13} />Office · 503B</span></p>
    <div className="pl-m-card" style={delay(1)}>
      <p className="pl-m-head"><Package size={14} />{carts[tab].title}<span>{carts[tab].tag} · kept separate</span></p>
      <dl className="pl-m-form pl-m-form-swap" key={tab}>{carts[tab].rows.map(([term, value], index) => <div key={term} style={vars({ "--pl-k": index })}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    </div>
    <p className="pl-m-split" style={delay(2)}><FolderLock size={14} /><span>Separate carts, checkouts and records</span></p>
  </>;
}

function MockTrack() {
  const rows = [["Pharmacy review", "Prescription reviewed by the pharmacy"], ["Compounding", "Prepared to the prescription"], ["Shipped", "Live tracking on your dashboard"], ["Delivered", "Confirmation sent automatically"]];
  return <>
    <div className="pl-m-card" style={delay(0)}>
      <p className="pl-m-head"><Truck size={14} />Order · Example Patient<span className="pl-m-live">Live</span></p>
      <ol className="pl-m-track">{rows.map(([title, text], index) => <li key={title} style={delay(index + 1)}><i><Check size={11} /></i><strong>{title}</strong><small>{text}</small></li>)}</ol>
    </div>
    <p className="pl-m-status pl-m-status-ok" style={delay(6)}><RefreshCw size={14} />Refill reminder scheduled <em>same patient record</em></p>
  </>;
}

function Chapter({ index, shape, title, statement, label, extra, tone, children }: { index: number; tone?: Tone; shape: keyof typeof shapes; title: string; statement: string; label: string; extra: ReactNode; children: (active: boolean) => ReactNode }) {
  const [ref, active, seen] = useActive<HTMLElement>();
  // Each time the chapter comes back to the middle of the screen, its mock-up plays again.
  const [plays, setPlays] = useState(0);
  useEffect(() => { if (active) setPlays(count => count + 1); }, [active]);
  return <article ref={ref} className="pl-chapter" data-seen={seen} data-active={active}>
    <div className="pl-chapter-title"><div>
      <p className="pl-chapter-count" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><i>{[0, 1, 2, 3].map(step => <b key={step} data-on={step <= index} />)}</i><span>04</span></p>
      <div className="pl-chapter-piece"><Piece shape={shape} size={58} tone={tone} /></div>
      <h3>{title}</h3>
    </div></div>
    <div className="pl-chapter-mock"><Frame key={plays} label={label}>{children(active)}</Frame></div>
    <div className="pl-chapter-copy"><div><p className="pl-statement"><ArrowRight size={18} aria-hidden="true" /><Words text={statement} /></p><div className="pl-chapter-extra">{extra}</div></div></div>
  </article>;
}

// The four-chapter walkthrough. Also shown on the Current design (LandingPage.tsx) in place of its
// "How it works" card, with Current's partner count and section id.
// On the Current design `pinned` holds the whole walkthrough still on wide screens: the titles and
// statements stay in one place and swap as the page scrolls, and only the illustration changes.
// Phones and reduced motion get the ordinary scrolling chapters.
/**
 * `pinned` holds the walkthrough on screen while the page scrolls through its four steps. `timed`
 * (seconds a step) keeps it in one place in the page instead and moves to the next step by itself,
 * while it is on screen and the pointer is not resting on it; the step dots also pick a step.
 */
export function PageloopWalk({ count = 17, id = "product", header, pinned = false, timed = 0, tone }: { count?: number; id?: string; header?: ReactNode; pinned?: boolean; timed?: number; tone?: Tone }) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 1000px)").matches);
  const auto = timed > 0 && wide && !reduced;
  const hold = !auto && pinned && wide && !reduced;
  // Bumped when a step is picked by hand, so the timer starts over from that step.
  const [picked, setPicked] = useState(0);
  useEffect(() => {
    const track = trackRef.current;
    if (!auto || !track) return;
    let timer = 0;
    let onScreen = false, resting = false;
    const sync = () => {
      window.clearInterval(timer);
      timer = onScreen && !resting ? window.setInterval(() => setStep(current => (current + 1) % 4), timed * 1000) : 0;
    };
    const watcher = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; sync(); }, { threshold: 0.4 });
    watcher.observe(track);
    const rest = () => { resting = true; sync(); };
    const leave = () => { resting = false; sync(); };
    track.addEventListener("pointerenter", rest);
    track.addEventListener("pointerleave", leave);
    return () => { window.clearInterval(timer); watcher.disconnect(); track.removeEventListener("pointerenter", rest); track.removeEventListener("pointerleave", leave); };
  }, [auto, timed, picked]);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1000px)");
    const update = () => setWide(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const track = trackRef.current;
    if (!hold || !track) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const progress = clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));
      setStep(Math.min(3, Math.floor(progress * 4)));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); if (frame) cancelAnimationFrame(frame); };
  }, [hold]);
  const chapters = [
    <Chapter tone={tone} index={0} shape="bar" title="Filters the catalog to your patient’s state" label="Illustration: the catalog filtered to pharmacies licensed in Texas" statement="Pick the patient. See only what can lawfully ship to them, from every partner pharmacy." extra={<dl className="pl-figures"><div><dd>50</dd><dt>states and DC</dt></div><div><dd>{count}</dd><dt>partner pharmacies</dt></div></dl>}>{() => <MockFilter />}</Chapter>,
    <Chapter tone={tone} index={1} shape="ell" title="Sends the order in under a minute" label="Illustration: an order form that fills in and is sent to the pharmacy" statement="Prescriber, patient, product, payment. No paperwork and no faxes." extra={<ul className="pl-options"><li><CreditCard size={15} aria-hidden="true" /><strong>Clinic pays</strong>and bills the patient itself</li><li><Link2 size={15} aria-hidden="true" /><strong>Patient pays</strong>through a secure payment link</li></ul>}>{() => <MockSend />}</Chapter>,
    <Chapter tone={tone} index={2} shape="plus" title="Runs 503A and 503B from one account" label="Illustration: a patient cart and an office cart kept separate" statement="Patient prescriptions and office-use stock, in separate carts and separate records." extra={<p className="pl-links">Read the guides<a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A pharmacy ordering</a><a href={`${SITE}/solutions/503b-office-use-ordering`}>503B office-use ordering</a></p>}>{active => <MockCarts active={active} reduced={reduced} />}</Chapter>,
    <Chapter tone={tone} index={3} shape="pair" title="Tracks every order to the patient’s door" label="Illustration: one order moving from pharmacy review to delivery" statement="Review, compounding and shipment in one list. Refills live on the same record." extra={<div className="pl-filled"><p>Filled by partners such as</p><ul>{logos.slice(0, 7).map(item => <li key={item.name}><img src={item.image} alt={item.name} loading="lazy" /></li>)}<li aria-hidden="true"><Plus size={14} /></li></ul></div>}>{() => <MockTrack />}</Chapter>,
  ];
  return <section id={id} className="pl-walk" aria-label="What ScriptLinkRx does">
    <div className="pl-container pl-walk-grid">
      {/* Outside Version 25's own page the pieces' shared gradients are not on the page, so bring them along. */}
      {header && <PieceShading />}
      {header}
      {!hold && !auto ? chapters.map((chapter, index) => <Fragment key={index}>{chapter}</Fragment>) : <div ref={trackRef} className={`pl-pin-track${auto ? " pl-timed" : ""}`}>
        <div className="pl-chapter pl-chapter-pin" data-active="true" data-seen="true">
          <div className="pl-chapter-title">{chapters.map(({ props }, index) => <div key={index} className="pl-pin-item" data-on={index === step} aria-hidden={index !== step}>
            <p className="pl-chapter-count" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><i>{[0, 1, 2, 3].map(dot => <b key={dot} data-on={dot <= index} onClick={auto ? () => { setStep(dot); setPicked(count => count + 1); } : undefined} />)}</i><span>04</span></p>
            <div className="pl-chapter-piece"><Piece shape={props.shape} size={58} tone={tone} /></div>
            <h3>{props.title}</h3>
          </div>)}</div>
          <div className="pl-chapter-mock"><Frame key={step} label={chapters[step].props.label}>{chapters[step].props.children(true)}</Frame></div>
          <div className="pl-chapter-copy">{chapters.map(({ props }, index) => <div key={index} className="pl-pin-item" data-on={index === step} aria-hidden={index !== step}>
            <p className="pl-statement"><ArrowRight size={18} aria-hidden="true" /><Words text={props.statement} /></p>
            <div className="pl-chapter-extra">{props.extra}</div>
          </div>)}</div>
        </div>
      </div>}
    </div>
  </section>;
}

/* ---------- Orders inbox (illustrative, live) ---------- */

type Row = { id: number; title: string; who: string; status: number; logo: string };
const statuses = [
  { label: "Awaiting payment", tone: "wait" }, { label: "Pharmacy review", tone: "wait" }, { label: "Compounding", tone: "work" },
  { label: "Shipped", tone: "ship" }, { label: "Delivered", tone: "done" },
];
const firstRows: Row[] = [
  { id: 1048, title: "Testosterone Cypionate", who: "Example Patient A", status: 1, logo: rush },
  { id: 1047, title: "NAD+ Injection", who: "Example Patient B", status: 2, logo: pharmko },
  { id: 1046, title: "Sermorelin", who: "Example Patient C", status: 3, logo: striker },
  { id: 1045, title: "Office-use order · 503B", who: "Practice stock", status: 4, logo: precision },
  { id: 1044, title: "Patient payment link", who: "Example Patient D", status: 0, logo: thesis },
  { id: 1043, title: "NAD+ Injection", who: "Example Patient E", status: 4, logo: pharmko },
  { id: 1042, title: "Refill · Testosterone Cypionate", who: "Example Patient A", status: 4, logo: rush },
];
const incoming = [
  { title: "Sermorelin", who: "Example Patient F", logo: striker },
  { title: "Office-use order · 503B", who: "Practice stock", logo: precision },
  { title: "Testosterone Cypionate", who: "Example Patient G", logo: rush },
  { title: "NAD+ Injection", who: "Example Patient H", logo: pharmko },
];

function Inbox({ reduced }: { reduced: boolean }) {
  const [ref, active] = useActive<HTMLElement>("-15% 0px -15% 0px");
  const [rows, setRows] = useState(firstRows);
  const [flash, setFlash] = useState<number | null>(null);
  const tick = useRef(0);
  useEffect(() => {
    if (!active || reduced) return;
    const timer = window.setInterval(() => {
      tick.current += 1;
      setRows(current => {
        // Every third beat a new order arrives; otherwise the oldest open order moves on a step.
        if (tick.current % 3 === 0) {
          const next = incoming[(tick.current / 3 - 1) % incoming.length];
          const id = current[0].id + 1;
          setFlash(id);
          return [{ id, status: 1, ...next }, ...current.slice(0, 6)];
        }
        const open = current.map((row, index) => ({ row, index })).filter(({ row }) => row.status < 4);
        if (!open.length) return current;
        const { row, index } = open[open.length - 1];
        setFlash(row.id);
        return current.map((item, itemIndex) => itemIndex === index ? { ...item, status: item.status + 1 } : item);
      });
    }, 2200);
    return () => window.clearInterval(timer);
  }, [active, reduced]);

  return <figure ref={ref} className="pl-inbox" data-reveal aria-label="Illustrative preview of the orders list in ScriptLinkRx">
    <div className="pl-inbox-side" aria-hidden="true">
      <p><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />ScriptLinkRx</p>
      <span className="pl-inbox-new"><Plus size={13} />New order</span>
      <ul>{sidebar.map(([Icon, label, count]) => <li key={label} data-on={label === "Orders"}><Icon size={14} strokeWidth={1.7} />{label}{count && <em>{count}</em>}</li>)}</ul>
    </div>
    <div className="pl-inbox-main" aria-hidden="true">
      <p className="pl-inbox-title">Orders<span className="pl-m-live">Live</span></p>
      <p className="pl-inbox-tabs"><span data-on="true">Open <em>12</em></span><span>Shipped <em>6</em></span><span>Delivered <em>5</em></span><span>503B</span></p>
      <table>
        <thead><tr><th>ID</th><th>Order</th><th>For</th><th>Status</th><th>Pharmacy</th></tr></thead>
        <tbody>{rows.map(row => <tr key={row.id} data-flash={flash === row.id}><td>SL-{row.id}</td><td>{row.title}</td><td>{row.who}</td><td><span key={row.status} data-tone={statuses[row.status].tone}>{statuses[row.status].label}</span></td><td><img src={row.logo} alt="" loading="lazy" /></td></tr>)}</tbody>
      </table>
    </div>
  </figure>;
}

/* ---------- Getting started ---------- */

const steps = [
  { tag: "Step 01 · Demo", title: "See it with your own workflow", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", href: "?view=request-demo", cta: "Book a demo" },
  { tag: "Step 02 · Register", title: "Add your business and prescriber details", text: "Register online and complete onboarding. Nothing to install.", href: "?view=register", cta: "Get started" },
  { tag: "Step 03 · Order", title: "Order once your account is activated", text: "Patient prescriptions and office-use orders, from the same login.", href: "?view=sales-catalog", cta: "View the catalog" },
];

function StartStep({ index, onActive, current }: { index: number; onActive: (index: number) => void; current: number }) {
  const [ref, active] = useActive<HTMLLIElement>("-42% 0px -42% 0px");
  useEffect(() => { if (active) onActive(index); }, [active, index, onActive]);
  const step = steps[index];
  return <li ref={ref} data-on={current === index} data-done={current > index}>
    <p className="pl-step-tag">{step.tag}</p><h3>{step.title}</h3><p>{step.text}</p><Arrowed href={step.href} tone="line">{step.cta}</Arrowed>
  </li>;
}

function GettingStarted() {
  const [current, setCurrent] = useState(0);
  const status = ["Walkthrough", "Onboarding", "Account activated"][current];
  const checks = [["Business details", 1], ["Prescriber details", 1], ["17 partner pharmacies behind one account", 2]] as const;
  return <div className="pl-start">
    <div className="pl-start-art" data-step={current} data-reveal aria-hidden="true">
      <ul>{logos.slice(0, 5).map((item, index) => <li key={item.name} style={vars({ "--pl-n": index })}><img src={item.image} alt="" loading="lazy" /></li>)}</ul>
      <svg viewBox="0 0 400 70" preserveAspectRatio="none">
        {["M40 0C40 44 200 30 200 70", "M120 0C120 40 200 34 200 70", "M200 0V70", "M280 0C280 40 200 34 200 70", "M360 0C360 44 200 30 200 70"].map((d, index) => <g key={d}><path className="pl-start-wire" pathLength={1} d={d} /><path className="pl-start-pulse" pathLength={1} d={d} style={vars({ "--pl-n": index })} /></g>)}
      </svg>
      <p className="pl-start-bar"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />One login</p>
      <div className="pl-start-card">
        <p><strong>{status}</strong><span data-open={current === 2}>{current === 2 ? "Ordering is open" : `Step ${current + 1} of 3`}</span></p>
        <ul>{checks.map(([label, from]) => <li key={label} data-on={current >= from}><i><Check size={12} /></i>{label}</li>)}</ul>
      </div>
    </div>
    <ol className="pl-start-steps">{steps.map((_, index) => <StartStep key={index} index={index} current={current} onActive={setCurrent} />)}</ol>
  </div>;
}

/* ---------- Page ---------- */

export function PageloopLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  const headerRef = useRef<HTMLElement>(null);
  const closingRef = useScreenPosition<HTMLElement>();
  const footerGrid = useRef<HTMLDivElement>(null);
  useReveal(headerRef);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 921px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  // The footer grid lights up around the pointer.
  useEffect(() => {
    const grid = footerGrid.current;
    if (!grid || reduced) return;
    const move = (event: PointerEvent) => {
      const rect = grid.getBoundingClientRect();
      grid.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      grid.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    const leave = () => { grid.style.removeProperty("--mx"); grid.style.removeProperty("--my"); };
    grid.addEventListener("pointermove", move);
    grid.addEventListener("pointerleave", leave);
    return () => { grid.removeEventListener("pointermove", move); grid.removeEventListener("pointerleave", leave); };
  }, [reduced]);

  return <>
    <PieceShading />
    <header ref={headerRef} className="pl-header" data-solid={solid || menuOpen}>
      <div className="pl-container pl-header-row">
        <Brand tone={solid || menuOpen ? "ink" : "white"} />
        <nav className="pl-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="pl-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="pl-button pl-button-small pl-button-line pl-header-login" href="?view=login">Log in</a>
          <a className="pl-button pl-button-small pl-button-flip pl-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="pl-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="pl-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="pl-mobile-nav" className="pl-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="pl-button pl-button-blue" href="?view=request-demo">Book a demo</a>
        <a className="pl-button pl-button-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="pl-hero" aria-labelledby="pl-hero-title">
      <div className="pl-hero-guides" aria-hidden="true" />
      <div className="pl-container">
        <div className="pl-hero-copy">
          <a className="pl-new" href="#coverage"><span>Network</span>17 partner pharmacies in all 50 states. <u>See coverage</u></a>
          <h1 id="pl-hero-title"><Words text="Finally, one login for every compounding order." /></h1>
          <p className="pl-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering, with live tracking.</p>
          <div className="pl-actions">
            <Arrowed href="?view=request-demo">Book a demo</Arrowed>
            <a className="pl-button pl-button-blue" href="?view=register">Get started</a>
          </div>
        </div>
        <HeroCube reduced={reduced} />
      </div>
      <div className="pl-container pl-trust">
        <p>Filled by independently licensed pharmacies</p>
        <div className="pl-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
          <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        </div>
      </div>
    </section>

    <PageloopStory />

    <PageloopWalk />

    <section id="roles" className="pl-section" aria-labelledby="pl-roles-title">
      <div className="pl-container">
        <Chip>Who does what</Chip>
        <div className="pl-heading"><h2 id="pl-roles-title" data-reveal><Words text={["Not a pharmacy.", "Not a prescriber.", "The platform between them."]} /></h2><p data-reveal>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p></div>
        <div className="pl-relay" data-reveal aria-hidden="true">
          <i /><i /><i />
          <span className="pl-relay-track pl-relay-1"><b><FileText size={12} />Signed prescription</b></span>
          <span className="pl-relay-track pl-relay-2"><b><Package size={12} />Order</b></span>
          <span className="pl-relay-track pl-relay-back"><b><Truck size={12} />Status and tracking</b></span>
        </div>
        <div className="pl-roles">
          <article data-reveal style={vars({ "--pl-n": 0 })}><span><Stethoscope size={18} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="pl-role-us" data-reveal style={vars({ "--pl-n": 1 })}><Piece shape="step" size={74} className="pl-role-piece" /><span><img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
          <article data-reveal style={vars({ "--pl-n": 2 })}><span><ShieldCheck size={18} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="features" className="pl-section" aria-labelledby="pl-features-title">
      <div className="pl-container">
        <div className="pl-features-top">
          <div><Chip>All features</Chip><h2 id="pl-features-title" data-reveal><Words text="Built around how your practice works" /></h2><p className="pl-note">Illustrative preview. Patients and orders are fictional.</p></div>
          <Inbox reduced={reduced} />
        </div>
        <div className="pl-cards">
          <article data-reveal style={vars({ "--pl-n": 0 })}>
            <div className="pl-card-art" aria-hidden="true"><div className="pl-art-price"><p>Same product, by pharmacy</p><span style={vars({ "--w": "76%", "--pl-k": 0 })}><i /></span><span data-on="true" style={vars({ "--w": "52%", "--pl-k": 1 })}><i /><Check size={13} /></span><span style={vars({ "--w": "64%", "--pl-k": 2 })}><i /></span></div></div>
            <h3>Prices before you order</h3><p>Each pharmacy’s price is on the product before checkout.</p>
            <Arrowed href="?view=sales-catalog" tone="line">View the catalog</Arrowed>
          </article>
          <article data-reveal style={vars({ "--pl-n": 1 })}>
            <div className="pl-card-art" aria-hidden="true"><div className="pl-art-records"><p><FolderLock size={14} />Order record</p>{["Directions", "Reason to compound", "Clinical notes", "Receipts"].map((item, index) => <span key={item} style={vars({ "--pl-k": index })}><FileText size={13} />{item}<Check size={13} /></span>)}</div></div>
            <h3>Records that keep themselves</h3><p>Retained per patient and per business for audits and board inquiries.</p>
            <Arrowed href="#faq" tone="line">How records work</Arrowed>
          </article>
          <article data-reveal style={vars({ "--pl-n": 2 })}>
            <div className="pl-card-art" aria-hidden="true"><div className="pl-art-dea"><p><ShieldCheck size={14} />Controlled substance</p><span>Order placed in the catalog</span><b /><span>Prescriber sends the prescription from their own e-prescribing software</span></div></div>
            <h3>Controlled substances</h3><p>For prescribers with a DEA registration; the order page names the pharmacy.</p>
            <Arrowed href="#faq" tone="line">Read the answer</Arrowed>
          </article>
        </div>
      </div>
    </section>

    <section id="start" className="pl-section" aria-labelledby="pl-start-title">
      <div className="pl-container">
        <Chip>Getting started</Chip>
        <div className="pl-heading"><h2 id="pl-start-title" data-reveal><Words text="Start with the practice you already run" /></h2><p data-reveal>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p></div>
        <GettingStarted />
      </div>
    </section>

    <section id="coverage" className="pl-section" aria-labelledby="pl-coverage-title">
      <div className="pl-container">
        <Chip>Coverage</Chip>
        <div className="pl-heading"><h2 id="pl-coverage-title" data-reveal><Words text="Your patient’s state decides what you see" /></h2><p data-reveal>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p></div>
        <div className="pl-coverage" data-reveal><LandingCoverage /></div>
        <p className="pl-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
        <dl className="pl-stats">{facts.map((item, index) => <div key={item.label} data-reveal style={vars({ "--pl-n": index })}><CountUp value={item.value} reduced={reduced} /><dt>{item.label}</dt></div>)}</dl>
      </div>
    </section>

    <section id="trust" className="pl-section" aria-labelledby="pl-trust-title">
      <div className="pl-container pl-trustgrid">
        <div>
          <Chip>Licensed by design</Chip>
          <h2 id="pl-trust-title" data-reveal><Words text="Licensed pharmacies, built in" /></h2>
          <p className="pl-trust-lede" data-reveal>Every order is filled by an independently licensed pharmacy or outsourcing facility. ScriptLinkRx is LegitScript certified.</p>
          <ul className="pl-trust-list">
            <li data-reveal style={vars({ "--pl-n": 0 })}><ShieldCheck size={16} aria-hidden="true" /><strong>Independently licensed</strong><p>Each partner is responsible for its own compliance and reviews every prescription.</p></li>
            <li data-reveal style={vars({ "--pl-n": 1 })}><MapPin size={16} aria-hidden="true" /><strong>Filtered by state</strong><p>The catalog only shows products from pharmacies licensed to ship to the patient’s state.</p></li>
            <li data-reveal style={vars({ "--pl-n": 2 })}><FolderLock size={16} aria-hidden="true" /><strong>Separate by design</strong><p>Patient prescriptions and office-use orders are kept in separate carts and records.</p></li>
          </ul>
        </div>
        {[{ code: "503A", text: "Patient-specific prescriptions", label: "503A: patient-specific prescriptions", piece: "bar" as const }, { code: "503B", text: "Office-use medications", label: "503B: office-use medications", piece: "ell" as const }].map((coin, index) => <div key={coin.code} className="pl-tile" data-reveal style={vars({ "--pl-n": index })}>
          <Piece shape={coin.piece} size={index ? 58 : 54} tone="blue" className={`pl-tile-piece${index ? " pl-tile-piece-b" : ""}`} />
          <div className="pl-coin">
            <svg viewBox="0 0 240 190" aria-label={coin.label} role="img">
              <defs>
                <linearGradient id={`pl-coin-rim-${index}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f4fb8" /><stop offset=".45" stopColor="#5b8ff0" /><stop offset="1" stopColor="#1b3f95" /></linearGradient>
                <radialGradient id={`pl-coin-face-${index}`} cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#eef3fd" /><stop offset="1" stopColor="#d6e2fa" /></radialGradient>
              </defs>
              <ellipse cx="120" cy="120" rx="92" ry="53" fill={`url(#pl-coin-rim-${index})`} />
              <rect x="28" y="100" width="184" height="20" fill={`url(#pl-coin-rim-${index})`} />
              <ellipse cx="120" cy="100" rx="92" ry="53" fill={`url(#pl-coin-face-${index})`} stroke="#ffffff" strokeWidth="1.5" />
              <ellipse cx="120" cy="100" rx="76" ry="43" className="pl-coin-ring" />
              <text transform="matrix(0.866,-0.5,0.866,0.5,120,100)" textAnchor="middle" y="9" className="pl-coin-text">{coin.code}</text>
            </svg>
          </div>
          <p>{coin.text}</p>
        </div>)}
      </div>
    </section>

    <section id="faq" className="pl-faq" aria-labelledby="pl-faq-title">
      <div className="pl-container pl-faq-grid">
        <div>
          <Chip>FAQs</Chip>
          <h2 id="pl-faq-title" data-reveal><Words text={["Good questions.", "Clear answers."]} /></h2>
          <p>Understand how ScriptLinkRx fits your practice before your first order goes out.</p>
          <div className="pl-contact" data-reveal><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /><p>Want to learn more?<br />Ask us at hello@scriptlinkrx.com, or read the guides for clinics.</p><a className="pl-button pl-button-white pl-button-small" href="mailto:hello@scriptlinkrx.com">Contact us</a><a className="pl-contact-link" href={`${SITE}/blog`}>Guides for clinics <ArrowRight size={13} aria-hidden="true" /></a></div>
        </div>
        <div className="pl-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index} data-reveal style={vars({ "--pl-n": index })}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`pl-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`pl-faq-${index}`} className="pl-faq-answer" role="region" aria-label={item.q} aria-hidden={open !== index}><div><p>{item.a}</p></div></div>
          </div>)}
        </div>
      </div>
    </section>

    <section ref={closingRef} id="cta" className="pl-closing" aria-labelledby="pl-closing-title">
      <Piece shape="step" size={150} className="pl-float" style={vars({ left: "9%", top: "4%", "--pl-r": "-8deg", "--pl-z": 70 })} />
      <Piece shape="ell" size={118} className="pl-float" style={vars({ right: "12%", top: "2%", "--pl-r": "14deg", "--pl-z": 110 })} />
      <Piece shape="plus" size={132} className="pl-float" style={vars({ left: "2%", bottom: "6%", "--pl-r": "6deg", "--pl-z": -60 })} />
      <Piece shape="bar" size={76} className="pl-float" style={vars({ right: "4%", bottom: "12%", "--pl-r": "-18deg", "--pl-z": -120 })} />
      <div className="pl-container">
        <Chip>For clinics, med spas and telehealth practices</Chip>
        <h2 id="pl-closing-title" data-reveal><Words text="Make compounding orders something your whole team can place" /></h2>
        <p data-reveal>ScriptLinkRx filters the catalog to the patient’s state, sends the order to a licensed pharmacy and tracks it to the door.</p>
        <div className="pl-actions" data-reveal><Arrowed href="?view=request-demo" tone="blue">Book a demo</Arrowed><a className="pl-button pl-button-line" href="?view=register">Get started</a></div>
      </div>
    </section>

    <footer className="pl-footer">
      <div className="pl-container">
        <div className="pl-footer-top">
          <div><Brand /><p className="pl-footer-line" data-reveal><span>Every pharmacy has its own portal.</span> ScriptLinkRx puts them behind one.</p></div>
          <div className="pl-footer-badge"><p>Built for practices that can’t take risks</p><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
        </div>
        <div className="pl-footer-links">{footerGroups.map(group => <div key={group.label}><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}<div><strong>Contact</strong><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a><a href="?view=login">Log in</a></div></div>
        <p className="pl-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
      </div>
      <div ref={footerGrid} className="pl-footer-grid">
        <Piece shape="ell" size={70} className="pl-float" style={vars({ left: "16%", top: "24%", "--pl-r": "20deg" })} />
        <Piece shape="step" size={66} className="pl-float" style={vars({ right: "34%", bottom: "2%", "--pl-r": "-10deg" })} />
        <Piece shape="bar" size={52} className="pl-float" style={vars({ right: "6%", bottom: "10%", "--pl-r": "30deg" })} />
        <div className="pl-wordmark" data-reveal><span><img src={landingAsset("new_logo.svg")} width="60" height="48" alt="" /></span><strong><span className="pl-sr">ScriptLinkRx</span><span aria-hidden="true">{"ScriptLinkRx".split("").map((letter, index) => <em key={index} style={vars({ "--pl-n": index })}>{letter}</em>)}</span></strong></div>
        <p><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href="#hero">Back to top</a></p>
        <small>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</small>
      </div>
    </footer>
  </>;
}
