import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Menu, Minus, Plus, RotateCcw, X } from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import coverage from "./coverage-map.json";
import { comparison, facts, faqs, footerBlurb, footerGroups, footerLegal, logos, SITE, sourcingGuides, sourcingHint, sourcingRows, specialties, steps, useOnScreen, useReducedMotion } from "./PineconeKit";
import "./LandingBem.css";

// Version 76, laid out after bem.ai as read on 9 December 2026: a fixed ink header, an ink hero on a
// twelve-column hairline grid whose picture turns a noisy cell matrix into one clean record through
// a row of lanes and a numbered pipeline (text resolves out of scrambled glyphs), then sections that
// alternate ink, paper and one signal-blue surface. Every section opens with a hairline, a mono
// label in the first columns and a large tight headline from the fourth column on.
// Copy and figures follow the live scriptlinkrx.com and PineconeKit. Patients, prescribers and order
// numbers inside the mock-ups are fictional, prices are masked and nothing is sent anywhere.

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how" },
  { label: "Coverage", href: "#coverage" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Who does what", href: "#roles" },
  { label: "FAQ", href: "#faq" },
];

/* ---------- Data ---------- */

type MapState = (typeof coverage.states)[number];
const stateById = new Map<string, MapState>(coverage.states.filter(state => state.id).map(state => [state.id, state]));
const licensedIn = (id: string) => stateById.get(id)?.partners.length ?? 0;
const stateName = (id: string) => stateById.get(id)?.name ?? id;
const maxLicensed = Math.max(...coverage.states.map(state => state.partners.length), 1);

// Tile map: one square per state, [column, row] on an 11 by 8 grid.
const tiles: [string, number, number][] = [
  ["AK", 0, 0], ["ME", 10, 0], ["VT", 9, 1], ["NH", 10, 1],
  ["WA", 0, 2], ["ID", 1, 2], ["MT", 2, 2], ["ND", 3, 2], ["MN", 4, 2], ["IL", 5, 2], ["WI", 6, 2], ["MI", 7, 2], ["NY", 8, 2], ["RI", 9, 2], ["MA", 10, 2],
  ["OR", 0, 3], ["NV", 1, 3], ["WY", 2, 3], ["SD", 3, 3], ["IA", 4, 3], ["IN", 5, 3], ["OH", 6, 3], ["PA", 7, 3], ["NJ", 8, 3], ["CT", 9, 3],
  ["CA", 0, 4], ["UT", 1, 4], ["CO", 2, 4], ["NE", 3, 4], ["MO", 4, 4], ["KY", 5, 4], ["WV", 6, 4], ["VA", 7, 4], ["MD", 8, 4], ["DE", 9, 4],
  ["AZ", 1, 5], ["NM", 2, 5], ["KS", 3, 5], ["AR", 4, 5], ["TN", 5, 5], ["NC", 6, 5], ["SC", 7, 5], ["DC", 8, 5],
  ["OK", 3, 6], ["LA", 4, 6], ["MS", 5, 6], ["AL", 6, 6], ["GA", 7, 6],
  ["HI", 0, 7], ["TX", 3, 7], ["FL", 8, 7],
];
const mapTiles = tiles.filter(([id]) => stateById.has(id));
const stateOptions = [...mapTiles].map(([id]) => id).sort((a, b) => stateName(a).localeCompare(stateName(b)));

const heroStates = ["TX", "FL", "NY", "CA", "OH"].filter(id => stateById.has(id));
const lanes = ["Logins", "Paperwork", "Faxes", "Vendors", "Workflows"];
const pipeline = ["State", "Catalog", "Sign", "Pay", "Compound", "Track"];
const heroChips = [
  { label: "Hormone therapy" }, { label: "Weight management" }, { label: "Sexual health" }, { label: "Hair & skin" }, { label: "Wellness" },
];

// Mock catalog. The two controlled products are plain rows: their prescriptions are sent from the
// prescriber's own e-prescribing software, so they are never the order being built here.
const catalog: { name: string; path: "503A" | "503B"; controlled?: boolean }[] = [
  { name: "Sermorelin", path: "503A" },
  { name: "NAD+ Injection", path: "503A" },
  { name: "Glutathione", path: "503B" },
  { name: "Tri-Mix", path: "503A" },
  { name: "Testosterone Cypionate", path: "503A", controlled: true },
  { name: "Nandrolone Decanoate", path: "503A", controlled: true },
];

const pillars = [
  { art: "login", name: "One login", text: "All 17 partner pharmacies sit behind the same account and the same catalog. Seventeen logins become one.", href: "#problem" },
  { art: "workflow", name: "One workflow", text: "Patient, product, prescriber sign-off, payment and tracking follow the same steps, whichever pharmacy fills the order.", href: "#how" },
  { art: "platform", name: "One platform", text: "Catalog, checkout, order tracking and records live in one place instead of across multiple vendors.", href: "#orders" },
] as const;

const stages = ["Pharmacy review", "Compounding", "Shipped", "Delivered"];
const trail: { at: number; text: string }[] = [
  { at: 0, text: "Signed by the prescriber and sent to the pharmacy" },
  { at: 0, text: "Pharmacy review started" },
  { at: 1, text: "Review passed, compounding started" },
  { at: 2, text: "Shipped, tracking pushed to your dashboard" },
  { at: 3, text: "Delivered, confirmation sent automatically" },
  { at: 3, text: "Refill reminder scheduled" },
];
const autos = [
  { at: 2, label: "Live tracking", on: "On your dashboard", off: "Starts at shipment" },
  { at: 3, label: "Delivery confirmation", on: "Sent automatically", off: "Sent on delivery" },
  { at: 3, label: "Refill reminder", on: "Scheduled", off: "Set after delivery" },
];

const roles = [
  { tone: "line", who: "Your practice", does: "Makes the clinical decision, prescribes and signs for an identified patient, and chooses clinic-pay or patient-pay." },
  { tone: "fill", who: "ScriptLinkRx", does: "Filters the catalog by patient state, routes the order to the pharmacy, and shows status, tracking and refills." },
  { tone: "dash", who: "Partner pharmacy", does: "Reviews every prescription, compounds and dispenses, and ships to the clinic or the patient." },
];
const records = [
  { title: "Directions", text: "The directions on every prescription." },
  { title: "Reason to compound", text: "The prescriber’s documented reason." },
  { title: "Clinical notes", text: "Notes attached to the order." },
  { title: "Prescription records", text: "Every signed prescription." },
  { title: "Receipts", text: "Clinic-pay and patient-pay receipts." },
  { title: "Order history", text: "Every order and its status trail." },
];

const proofLabels = ["Network", "Catalog", "Clinics", "Coverage"];
const proofNotes = ["Independently licensed 503A pharmacies and FDA-registered 503B facilities.", "In one catalog, filtered by the patient’s state.", "Clinics, med spas, men’s health practices and telehealth companies.", "Partner pharmacies hold licenses across all 50 states and DC."];

/* ---------- Small pieces ---------- */

function Mark() {
  return <svg className="bm-mark" viewBox="0 0 30 24" width="22" height="18" aria-hidden="true"><path fill="currentColor" d="M8.152 24V19.416L25.267 12.708V10.618L7.612 17.596L0.169 18.202V7.584L5.483 7.281L22.528 0V4.854L4.873 11.528V13.348L24.657 6.371H29.831V16.989H25.57L8.152 24Z" /></svg>;
}

function Brand() {
  return <a className="bm-brand" href="#hero" aria-label="ScriptLinkRx home"><Mark />ScriptLinkRx</a>;
}

function Btn({ href, children, tone = "primary", small }: { href: string; children: ReactNode; tone?: "primary" | "ghost"; small?: boolean }) {
  return <a className="bm-btn" data-tone={tone} data-small={small || undefined} href={href}>{children}{tone === "primary" && !small && <ArrowRight size={16} aria-hidden="true" />}</a>;
}

// Text link on a hairline whose arrow slides on hover.
function Go({ href, children, out }: { href: string; children: ReactNode; out?: boolean }) {
  return <a className="bm-go" href={href}>{children}{out ? <ArrowUpRight size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}</a>;
}

function Chip({ children, check }: { children: ReactNode; check?: boolean }) {
  return <span className="bm-chip">{check && <Check size={12} strokeWidth={2.4} aria-hidden="true" />}{children}</span>;
}

function Head({ id, index, label, title, children }: { id: string; index: string; label: string; title: ReactNode; children?: ReactNode }) {
  return <header className="bm-head" data-reveal="">
    <p className="bm-mono bm-head-meta"><span>{index}</span>{label}</p>
    <div className="bm-head-main">
      <h2 id={`${id}-title`}>{title}</h2>
      {children && <p className="bm-lede">{children}</p>}
    </div>
  </header>;
}

// Text that resolves, left to right, out of scrambled glyphs whenever `run` changes.
const GLYPHS = "#%&/+=01<>";
function Scramble({ text, run, delay = 0 }: { text: string; run: string | number; delay?: number }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setOut(text); return; }
    let frame = 0;
    const span = 12;
    const noise = (from: number) => [...text.slice(from)].map(char => char === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join("");
    setOut(noise(0));
    const timer = window.setInterval(() => {
      frame += 1;
      const keep = Math.floor(Math.max(0, (frame - delay) / span) * text.length);
      if (keep >= text.length) { window.clearInterval(timer); setOut(text); return; }
      setOut(text.slice(0, keep) + noise(keep));
    }, 42);
    return () => window.clearInterval(timer);
  }, [text, run, delay]);
  return <span className="bm-scramble"><span className="bm-sr">{text}</span><span aria-hidden="true">{out}</span></span>;
}

// A price that is deliberately not shown.
function Masked() {
  return <span className="bm-masked" role="img" aria-label="Price masked in this illustration"><b>$</b><i /><i /><i /><b>.</b><i /><i /></span>;
}

/* ---------- Hero picture ---------- */

// The noisy cell matrix: cells flicker in drifting clusters, turn blue near the pointer, and a blue
// scan line runs down it whenever `pulse` changes. One still frame under reduced motion.
function Matrix({ pulse }: { pulse: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pulseAt = useRef(-1e9);
  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } pulseAt.current = performance.now(); }, [pulse]);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const step = 9;
    let cols = 0, rows = 0, width = 0, height = 0, frame = 0, last = 0, visible = false;
    let seed = new Float32Array(0);
    const pointer = { x: -999, y: -999 };
    const draw = (now: number) => {
      const time = now / 1000;
      const ox = Math.round((width - (cols * step - 1)) / 2), oy = Math.round((height - (rows * step - 1)) / 2);
      const scan = (now - pulseAt.current) / 900;
      const scanRow = scan >= 0 && scan < 1 ? scan * rows : -9;
      context.clearRect(0, 0, width, height);
      for (let y = 0; y < rows; y += 1) for (let x = 0; x < cols; x += 1) {
        const s = seed[y * cols + x];
        const n = Math.sin(x * .46 + time * .55) * Math.cos(y * .41 - time * .38) + Math.sin((x - y) * .23 + time * .21) * .55 + (s - .5) * 1.5;
        let alpha = n > .92 ? 1 : n > .5 ? .5 : n > .12 ? .2 : .075;
        if (s > .94 && Math.sin(time * 2.6 + s * 90) > 0) alpha = 1;
        const cx = ox + x * step + 4, cy = oy + y * step + 4;
        const near = Math.hypot(cx - pointer.x, cy - pointer.y) < 38;
        const lit = near || Math.abs(y - scanRow) < 1.6;
        context.fillStyle = lit ? `rgba(108,152,255,${Math.max(alpha, .55)})` : `rgba(244,245,247,${alpha})`;
        context.fillRect(cx - 4, cy - 4, step - 1, step - 1);
      }
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width; height = rect.height;
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      cols = Math.max(1, Math.floor((width + 1) / step)); rows = Math.max(1, Math.floor((height + 1) / step));
      seed = Float32Array.from({ length: cols * rows }, () => Math.random());
      draw(performance.now());
    };
    const tick = (now: number) => {
      frame = 0;
      if (!visible || reduced.matches) return;
      if (now - last > 70) { last = now; draw(now); }
      frame = window.requestAnimationFrame(tick);
    };
    const start = () => { if (!frame && visible && !reduced.matches) frame = window.requestAnimationFrame(tick); };
    const watch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; start(); });
    const sizes = new ResizeObserver(resize);
    const move = (event: PointerEvent) => { const rect = canvas.getBoundingClientRect(); pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top; };
    const leave = () => { pointer.x = -999; pointer.y = -999; };
    watch.observe(canvas); sizes.observe(canvas);
    if (hover) { canvas.addEventListener("pointermove", move); canvas.addEventListener("pointerleave", leave); }
    reduced.addEventListener("change", start);
    return () => {
      window.cancelAnimationFrame(frame); watch.disconnect(); sizes.disconnect(); reduced.removeEventListener("change", start);
      canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <canvas ref={ref} className="bm-matrix-canvas" aria-hidden="true" />;
}

// Five lanes that bend into one numbered pipeline. Drawn in real pixels from the measured width so
// the lines stay hairlines and the squares that travel along them stay square.
function Lanes() {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 720, h: 400 });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const sizes = new ResizeObserver(() => { const rect = element.getBoundingClientRect(); if (rect.width > 0) setSize({ w: Math.round(rect.width), h: Math.round(rect.height) }); });
    sizes.observe(element);
    return () => sizes.disconnect();
  }, []);
  const { w, h } = size;
  const mid = Math.round(h / 2), bend = Math.round(w * .27), join = Math.round(w * .43), gap = Math.round((h - 110) / 4);
  const ys = lanes.map((_, index) => mid + (index - 2) * gap);
  const path = (y: number) => `M0 ${y} H${bend} L${join} ${mid} H${w}`;
  const nodeX = (index: number) => Math.round(join + 24 + (w - join - 96) * (index / (pipeline.length - 1)));
  return <div ref={ref} className="bm-lanes" aria-hidden="true">
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <path className="bm-lanes-tick" d={`M${Math.round(bend * .72)} ${ys[0] - 18} V${ys[4] + 18}`} />
      {ys.map((y, index) => <path key={index} d={`M0 ${y} H${bend} L${join} ${mid}`} data-on={index === 0 || undefined} />)}
      <path d={`M${join} ${mid} H${w}`} data-on="" />
    </svg>
    {ys.map((y, index) => <span key={index} className="bm-lane-label bm-mono" data-on={index === 0 || undefined} style={{ top: y - 22, right: w - bend + 10 }}>{lanes[index]}</span>)}
    {ys.flatMap((y, lane) => [0, 1, 2].map(dot => <i key={`${lane}-${dot}`} className="bm-dot" data-on={lane === 0 || undefined} style={{ offsetPath: `path("${path(y)}")`, animationDuration: `${5.2 + ((lane * 7 + dot * 3) % 5) * .7}s`, animationDelay: `${-(lane * 1.3 + dot * 2.1)}s` } as CSSProperties} />))}
    {pipeline.map((label, index) => <span key={label} className="bm-node" data-low={index % 2 === 1 || undefined} style={{ left: nodeX(index), top: mid, "--i": index } as CSSProperties}>
      <i /><span className="bm-mono"><b>{String(index + 1).padStart(2, "0")}</b> {label}</span>
    </span>)}
  </div>;
}

function HeroStage({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(.3);
  const [stateId, setStateId] = useState(heroStates[0]);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (!onScreen || touched || reduced) return;
    const timer = window.setInterval(() => setStateId(current => heroStates[(heroStates.indexOf(current) + 1) % heroStates.length]), 5600);
    return () => window.clearInterval(timer);
  }, [onScreen, touched, reduced]);
  const count = licensedIn(stateId);
  const rows: [string, string][] = [
    ["patient_state", stateName(stateId)],
    ["product", "Sermorelin"],
    ["pathway", "503A · patient-specific"],
    ["licensed_to_ship", `${count} partner ${count === 1 ? "pharmacy" : "pharmacies"}`],
    ["price", "Shown before you order"],
    ["prescriber", "Signed"],
    ["payment", "Clinic pays"],
  ];
  return <div ref={ref} className="bm-stage" data-loop={onScreen ? "on" : "off"}>
    <figure className="bm-matrix" aria-label="The old way: 17 pharmacies, 17 logins and 17 workflows">
      <Matrix pulse={stateId} />
      <figcaption><span className="bm-mono">The old way in</span><small>Portals, paperwork, faxes</small></figcaption>
      <p className="bm-matrix-box"><b>17</b> pharmacies · <b>17</b> logins · <b>17</b> workflows</p>
      <i className="bm-corner" data-at="tl" /><i className="bm-corner" data-at="tr" /><i className="bm-corner" data-at="bl" /><i className="bm-corner" data-at="br" />
    </figure>
    <Lanes />
    <ol className="bm-stage-steps bm-mono" aria-label="What the platform does with an order">{pipeline.map((label, index) => <li key={label}><b>{String(index + 1).padStart(2, "0")}</b> {label}</li>)}</ol>
    <figure className="bm-record" aria-live="off">
      <header><span><span className="bm-mono">One order out</span><small>One login, one workflow</small></span><span className="bm-record-id">SL-0000 · illustrative</span></header>
      <dl>{rows.map(([key, value], index) => <div key={key}><dt>{key}</dt><dd><Scramble text={value} run={stateId} delay={index * 3} /></dd><i aria-hidden="true" style={{ animationDelay: `${.5 + index * .13}s` }} key={`${stateId}-${key}`} /></div>)}</dl>
      <footer>
        <span className="bm-mono">Status · example order</span>
        <strong><Scramble text="Sent to pharmacy review" run={stateId} delay={22} /></strong>
        <span className="bm-mono bm-record-live"><i />Tracking in one list</span>
      </footer>
    </figure>
    <div className="bm-samples">
      <span className="bm-mono" id="bm-samples-label">Patient in</span>
      <div role="group" aria-labelledby="bm-samples-label">{heroStates.map(id => <button key={id} type="button" className="bm-sample" aria-pressed={id === stateId} onClick={() => { setTouched(true); setStateId(id); }}><i aria-hidden="true" />{stateName(id)}</button>)}</div>
      <p>Pick the patient’s state and the order re-routes to pharmacies licensed to ship there. Illustrative order; nothing is sent.</p>
    </div>
  </div>;
}

/* ---------- Pillar drawings ---------- */

function PillarArt({ kind }: { kind: "login" | "workflow" | "platform" }) {
  if (kind === "login") return <svg className="bm-pillar-art" viewBox="0 0 260 96" aria-hidden="true">
    {Array.from({ length: 17 }, (_, index) => <rect key={index} className="bm-art-cell" style={{ "--i": index } as CSSProperties} x={1 + (index % 6) * 22} y={7 + Math.floor(index / 6) * 30} width="14" height="14" />)}
    <path d="M140 48H196" /><path d="M188 42l8 6-8 6" />
    <rect className="bm-art-solid" x="212" y="28" width="40" height="40" />
  </svg>;
  if (kind === "workflow") return <svg className="bm-pillar-art" viewBox="0 0 260 96" aria-hidden="true">
    <path d="M0 14l14 8 12-12 14 10 16-6 12 9 16-4 12 25" /><path d="M0 48l16-7 12 11 16-9 14 8 14-6 24 3" /><path d="M0 84l12-9 16 10 14-12 16 8 14-5 12-10 12-18" />
    <path className="bm-art-dash" d="M96 4V92" />
    <path className="bm-art-main" d="M96 48H258" />
    {[0, 1, 2, 3, 4].map(index => <rect key={index} className="bm-art-node" style={{ "--i": index } as CSSProperties} x={112 + index * 34} y="43" width="10" height="10" />)}
  </svg>;
  return <svg className="bm-pillar-art" viewBox="0 0 260 96" aria-hidden="true">
    <rect x="1" y="1" width="206" height="94" />
    <rect className="bm-art-tile" x="13" y="13" width="86" height="30" /><rect className="bm-art-tile" x="109" y="13" width="86" height="30" />
    <rect className="bm-art-tile" x="13" y="53" width="86" height="30" /><rect className="bm-art-solid" x="109" y="53" width="86" height="30" />
  </svg>;
}

/* ---------- Sections with state ---------- */

// Seventeen identical portals on the left, one account on the right.
function Problem() {
  const dashes = useMemo(() => Array.from({ length: 17 }, (_, row) => Array.from({ length: 26 }, (_, slot) => {
    const value = Math.abs(Math.sin((row + 1) * 12.9898 + (slot + 1) * 78.233) * 43758.5453) % 1;
    return value < .2 ? 0 : value < .5 ? 1 : value < .78 ? 2 : 3;
  })), []);
  return <div className="bm-problem">
    <div className="bm-problem-in" data-reveal="">
      <p className="bm-mono bm-problem-cap"><span>The old way</span><span>17 logins · 17 workflows</span></p>
      <ol aria-label="Seventeen separate pharmacy logins">{dashes.map((row, index) => <li key={index}>
        <span className="bm-mono">{String(index + 1).padStart(2, "0")}</span>
        <span className="bm-problem-name">Pharmacy portal<em> · own login · own workflow</em></span>
        <span className="bm-dashes" aria-hidden="true">{row.map((level, slot) => <i key={slot} data-l={level} />)}</span>
      </li>)}</ol>
    </div>
    <svg className="bm-converge" viewBox="0 0 100 170" preserveAspectRatio="none" aria-hidden="true" data-reveal="">
      {Array.from({ length: 17 }, (_, index) => <path key={index} pathLength={1} d={`M0 ${5 + index * 10} H18 L62 85 H100`} style={{ transitionDelay: `${index * 35}ms` }} />)}
      <path className="bm-converge-main" pathLength={1} d="M62 85 H100" />
    </svg>
    <figure className="bm-card bm-problem-out" data-reveal="">
      <header className="bm-mono"><span>One account out</span><span>ScriptLinkRx</span></header>
      <dl>{comparison.map(item => <div key={item.label}>
        <dt className="bm-mono">{item.label}</dt>
        <dd><s>{item.before}</s><ArrowRight size={14} aria-hidden="true" /><strong data-same={item.before === item.after || undefined}>{item.after}</strong></dd>
      </div>)}</dl>
      <figcaption>The old way, struck through, against ScriptLinkRx. The same 17 pharmacies, behind one login.</figcaption>
    </figure>
  </div>;
}

// Tile map as the patient-state switch, beside a catalog whose offers follow the chosen state.
function Catalog() {
  const [stateId, setStateId] = useState("TX");
  const [product, setProduct] = useState(0);
  const count = licensedIn(stateId);
  const item = catalog[product];
  const offers = item.path === "503B"
    ? [{ name: "Enrolled 503B facility", note: "FDA-registered outsourcing facility · ships to your practice" }]
    : ["A", "B"].slice(0, Math.min(2, count)).map(letter => ({ name: `Partner pharmacy ${letter}`, note: `State-licensed 503A pharmacy · licensed in ${stateId}` }));
  return <div className="bm-catalog">
    <div className="bm-map" data-reveal="">
      <p className="bm-mono bm-map-cap"><span>Patient’s state</span><span>50 states and DC</span></p>
      <div className="bm-map-grid" role="group" aria-label="Choose the patient’s state">{mapTiles.map(([id, column, row]) => {
        const licensed = licensedIn(id);
        return <button key={id} type="button" className="bm-tile" aria-pressed={id === stateId} aria-label={`${stateName(id)}: ${licensed} partner pharmacies licensed`} title={stateName(id)} style={{ gridColumn: column + 1, gridRow: row + 1, "--fill": (.16 + .84 * (licensed / maxLicensed)).toFixed(2) } as CSSProperties} onClick={() => setStateId(id)}>{id}</button>;
      })}</div>
      <label className="bm-map-select"><span className="bm-mono">Or choose from the list</span>
        <select value={stateId} onChange={event => setStateId(event.target.value)}>{stateOptions.map(id => <option key={id} value={id}>{stateName(id)}</option>)}</select>
      </label>
      <div className="bm-map-read" aria-live="polite">
        <strong>{stateName(stateId)}</strong>
        <p><b>{count}</b> partner {count === 1 ? "pharmacy" : "pharmacies"} licensed to ship here</p>
      </div>
    </div>
    <figure className="bm-card bm-cat" data-reveal="">
      <header className="bm-mono"><span>Catalog · patient in <Scramble text={stateName(stateId)} run={stateId} /></span><span>Illustrative</span></header>
      <ul className="bm-cat-rows">{catalog.map((row, index) => <li key={row.name}>
        {row.controlled
          ? <div className="bm-cat-row" data-plain=""><span className="bm-cat-name">{row.name}</span><em className="bm-tag" data-path={row.path}>{row.path}</em><span className="bm-cat-note">Controlled · sent from the prescriber’s own e-prescribing software</span></div>
          : <button type="button" className="bm-cat-row" aria-pressed={index === product} onClick={() => setProduct(index)}><span className="bm-cat-name">{row.name}</span><em className="bm-tag" data-path={row.path}>{row.path}</em><span className="bm-cat-note">{row.path === "503B" ? "Office use · after enrolling" : "Patient-specific"}</span><Masked /></button>}
      </li>)}</ul>
      <div className="bm-offers" aria-live="polite">
        <p className="bm-mono"><span>Prices for {item.name}</span><span>Before you order</span></p>
        <ul key={`${stateId}-${product}`}>{offers.map((offer, index) => <li key={offer.name} style={{ animationDelay: `${index * 70}ms` }}>
          <span className="bm-offer-name">{offer.name}<small>{offer.note}</small></span>
          <em className="bm-tag" data-path={item.path}>{item.path}</em>
          <Masked />
        </li>)}</ul>
      </div>
      <figcaption>Illustrative catalog; state counts come from the partner directory. Prices are masked on this page. In the product, each pharmacy’s price is shown before the order is placed.</figcaption>
    </figure>
  </div>;
}

// A working sign-off and payment demo. It only changes what this panel shows.
function SignPay() {
  const [signed, setSigned] = useState(false);
  const [pay, setPay] = useState<"clinic" | "link">("clinic");
  const [sent, setSent] = useState(false);
  const result = !signed ? { title: "Waiting for sign-off", text: "A licensed prescriber signs for an identified patient before anything goes to a pharmacy." }
    : !sent ? { title: "Ready to submit", text: pay === "clinic" ? "The clinic pays for the order and bills the patient itself." : "The patient gets a secure payment link for this order." }
      : pay === "clinic" ? { title: "Sent to pharmacy review", text: "Signed by the prescriber, paid by the clinic. You bill the patient yourself." }
        : { title: "Payment link created", text: "Signed by the prescriber. A secure payment link goes to the patient." };
  const fields: [string, string][] = [["product", "Sermorelin"], ["pathway", "503A · patient-specific"], ["patient", "Example Patient"], ["prescriber", "Dr. Example Prescriber"], ["directions", "As written by the prescriber"], ["payment", pay === "clinic" ? "Clinic pays" : "Patient payment link"]];
  return <figure className="bm-run" data-reveal="">
    <header className="bm-mono"><span>Try it · example order SL-0000</span><span>Illustrative · nothing is sent</span></header>
    <div className="bm-run-grid">
      <section aria-labelledby="bm-run-a">
        <h4 className="bm-mono" id="bm-run-a">The order</h4>
        <dl className="bm-fields">{fields.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      </section>
      <section aria-labelledby="bm-run-b">
        <h4 className="bm-mono" id="bm-run-b">Your steps</h4>
        <ol className="bm-todo">
          <li data-done={signed || undefined}><span className="bm-mono">1</span><div>
            <p>A licensed prescriber signs.</p>
            <button type="button" className="bm-act" data-done={signed || undefined} disabled={sent} aria-pressed={signed} onClick={() => setSigned(value => !value)}>{signed ? <><Check size={15} aria-hidden="true" />Signed by Dr. Example</> : "Sign as Dr. Example"}</button>
          </div></li>
          <li data-done={signed || undefined}><span className="bm-mono">2</span><div>
            <p id="bm-pay-label">Choose who pays.</p>
            <div className="bm-seg" role="radiogroup" aria-labelledby="bm-pay-label">
              {([["clinic", "Clinic pays"], ["link", "Patient payment link"]] as const).map(([id, label]) => <button key={id} type="button" role="radio" aria-checked={pay === id} disabled={sent} onClick={() => setPay(id)}>{label}</button>)}
            </div>
          </div></li>
          <li data-done={sent || undefined}><span className="bm-mono">3</span><div>
            <p>Submit. Under a minute, no paperwork, no faxes.</p>
            {sent
              ? <button type="button" className="bm-act" data-quiet="" onClick={() => { setSent(false); setSigned(false); }}><RotateCcw size={14} aria-hidden="true" />Start again</button>
              : <button type="button" className="bm-act" data-primary="" disabled={!signed} onClick={() => setSent(true)}>Submit order<ArrowRight size={15} aria-hidden="true" /></button>}
          </div></li>
        </ol>
      </section>
      <section className="bm-run-out" aria-labelledby="bm-run-c" aria-live="polite" data-state={sent ? "sent" : signed ? "ready" : "wait"}>
        <h4 className="bm-mono" id="bm-run-c">Result</h4>
        <strong key={result.title}>{result.title}</strong>
        <p>{result.text}</p>
        <span className="bm-mono">Demo <b>nothing leaves this page</b></span>
      </section>
    </div>
  </figure>;
}

// One order walked along a four-stage line; the trail and the automatic follow-ups fill in.
function Tracking({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(.35);
  const [stage, setStage] = useState(reduced ? 3 : 0);
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (!onScreen || touched || reduced) return;
    const timer = window.setTimeout(() => setStage(current => (current + 1) % stages.length), stage === stages.length - 1 ? 4200 : 2300);
    return () => window.clearTimeout(timer);
  }, [onScreen, touched, reduced, stage]);
  return <div ref={ref} className="bm-track" data-reveal="">
    <div className="bm-track-top">
      <p className="bm-track-order"><span className="bm-mono">SL-0000 · illustrative · press a stage</span><strong>Sermorelin</strong><span>Example Patient · 503A · ships to the patient</span></p>
      <p className="bm-track-now" aria-live="polite"><span className="bm-mono">Now</span><strong>{stages[stage]}</strong></p>
    </div>
    <div className="bm-rail" style={{ "--p": stage / (stages.length - 1) } as CSSProperties}>
      <i className="bm-rail-fill" aria-hidden="true" />
      <div role="group" aria-label="Order stage">{stages.map((label, index) => <button key={label} type="button" className="bm-stop" data-done={index <= stage || undefined} aria-pressed={index === stage} onClick={() => { setTouched(true); setStage(index); }}>
        <i aria-hidden="true" /><span className="bm-mono"><b>{String(index + 1).padStart(2, "0")}</b> {label}</span>
      </button>)}</div>
    </div>
    <div className="bm-track-grid">
      <ol className="bm-trail" aria-label="Order trail">{trail.map((event, index) => <li key={event.text} data-on={event.at <= stage || undefined}><span className="bm-mono">{String(index + 1).padStart(2, "0")}</span>{event.text}</li>)}</ol>
      <ul className="bm-autos">{autos.map(auto => <li key={auto.label} data-on={auto.at <= stage || undefined}>
        <span className="bm-mono">{auto.label}</span>
        <strong>{auto.at <= stage ? auto.on : auto.off}</strong>
        <i aria-hidden="true" />
      </li>)}</ul>
    </div>
  </div>;
}

function Faq() {
  const [open, setOpen] = useState(0);
  return <div className="bm-faq" data-reveal="">{faqs.map((item, index) => <div key={item.q} className="bm-faq-item" data-open={open === index || undefined}>
    <h3><button type="button" aria-expanded={open === index} aria-controls={`bm-faq-${index}`} id={`bm-faq-q-${index}`} onClick={() => setOpen(open === index ? -1 : index)}>
      <span className="bm-mono">{String(index + 1).padStart(2, "0")}</span><span>{item.q}</span><i aria-hidden="true">{open === index ? <Minus size={14} /> : <Plus size={14} />}</i>
    </button></h3>
    <div id={`bm-faq-${index}`} role="region" aria-labelledby={`bm-faq-q-${index}`} hidden={open !== index}><p>{item.a}</p></div>
  </div>)}</div>;
}

/* ---------- Page ---------- */

export function BemLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1081px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  // Blocks rise in once as they enter the viewport; looping drawings only run while on screen.
  useEffect(() => {
    const root = page.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const loops = new IntersectionObserver(entries => entries.forEach(entry => entry.target.setAttribute("data-loop", entry.isIntersecting ? "on" : "off")), { rootMargin: "80px 0px" });
    root.querySelectorAll<HTMLElement>("[data-loop-watch]").forEach(item => loops.observe(item));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => loops.disconnect();
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.setAttribute("data-reveal", "in"); reveal.unobserve(entry.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach(item => { if (item.getBoundingClientRect().top > window.innerHeight * .92) { item.setAttribute("data-reveal", "wait"); reveal.observe(item); } });
    return () => { loops.disconnect(); reveal.disconnect(); };
  }, []);

  return <div ref={page} className="bm-page">
    <header className="bm-nav" data-surface="ink">
      <div className="bm-wrap bm-nav-bar">
        <Brand />
        <nav className="bm-nav-links" aria-label="Primary">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="bm-nav-end">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="bm-nav-login" href="?view=login">Log in</a>
          <Btn href="?view=register" small>Get started</Btn>
          <button ref={menuButton} className="bm-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="bm-drawer" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      <nav id="bm-drawer" className="bm-drawer" aria-label="Mobile" hidden={!menuOpen}>
        <div className="bm-wrap">
          {navigation.map((item, index) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}><span className="bm-mono">{String(index + 1).padStart(2, "0")}</span>{item.label}<ArrowRight size={16} aria-hidden="true" /></a>)}
          <div className="bm-drawer-actions"><Btn href="?view=login" tone="ghost">Log in</Btn><Btn href="?view=request-demo" tone="ghost">Request a demo</Btn><Btn href="?view=register">Get started</Btn></div>
        </div>
      </nav>
    </header>

    {/* 01 Hero */}
    <section id="hero" className="bm-hero" data-surface="ink" aria-labelledby="hero-title">
      <div className="bm-wrap bm-hero-inner">
        <div className="bm-hero-grid" aria-hidden="true">{Array.from({ length: 12 }, (_, index) => <span key={index} />)}</div>
        <div className="bm-hero-head">
          <h1 id="hero-title"><span>17 compounding pharmacies.</span> <span>One login.</span></h1>
          <div className="bm-hero-aside">
            <p>ScriptLinkRx is the compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. One account orders from licensed 503A pharmacies and FDA-registered 503B outsourcing facilities.</p>
            <div className="bm-hero-cta"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="ghost">Request a demo</Btn></div>
            <a className="bm-hero-hint" href="#coverage">Or check coverage for a patient’s state<ArrowRight size={14} aria-hidden="true" /></a>
            <ul className="bm-hero-chips" aria-label="Specialties">{heroChips.map(chip => <li key={chip.label}><a className="bm-chip" href="#specialties">{chip.label}</a></li>)}</ul>
          </div>
        </div>
        <HeroStage reduced={reduced} />
      </div>
    </section>

    {/* 02 Proof */}
    <section id="proof" className="bm-section" data-surface="paper" aria-labelledby="proof-title">
      <div className="bm-wrap">
        <Head id="proof" index="01" label="Network" title="One account. Seventeen licensed pharmacies.">Every order is filled by an independently licensed 503A compounding pharmacy or an FDA-registered 503B outsourcing facility on the network.</Head>
        <ul className="bm-logos" data-reveal="" aria-label="Partner pharmacies on the network">
          {logos.slice(0, 6).map(logo => <li key={logo.name}><img src={logo.image} alt="" loading="lazy" /><span>{logo.name}</span></li>)}
          <li className="bm-logos-more"><span className="bm-mono">And more</span><strong>17 partners</strong></li>
        </ul>
        <dl className="bm-stats" data-reveal="">{facts.map((fact, index) => <div key={fact.label}>
          <dt className="bm-mono">{proofLabels[index]}</dt>
          <dd><strong>{fact.value}</strong><span>{fact.label}</span><small>{proofNotes[index]}</small></dd>
        </div>)}</dl>
        <div className="bm-foot" data-reveal="">
          <div className="bm-chips"><Chip check>LegitScript certified</Chip><Chip check>503A</Chip><Chip check>503B</Chip></div>
          <div className="bm-links"><Go href={`${SITE}/pharmacies`} out>Partner pharmacies</Go><Go href="?view=sales-catalog">View the catalog</Go></div>
        </div>
      </div>
    </section>

    {/* 03 Pillars */}
    <section id="platform" className="bm-section" data-surface="ink" aria-labelledby="platform-title">
      <div className="bm-wrap">
        <Head id="platform" index="02" label="Platform" title="One login. One workflow. One platform." />
        <ul className="bm-pillars" data-loop-watch="">{pillars.map((pillar, index) => <li key={pillar.name} data-reveal="" style={{ transitionDelay: `${index * 80}ms` }}>
          <PillarArt kind={pillar.art} />
          <h3>{pillar.name}</h3>
          <p>{pillar.text}</p>
          <Go href={pillar.href}>See how</Go>
        </li>)}</ul>
      </div>
    </section>

    {/* 04 The problem */}
    <section id="problem" className="bm-section" data-surface="paper" aria-labelledby="problem-title">
      <div className="bm-wrap">
        <Head id="problem" index="03" label="What it replaces" title={<>Seventeen logins in. <br />One login out.</>}>Ordering from 17 pharmacies used to mean 17 logins and 17 workflows across multiple vendors. ScriptLinkRx puts the same 17 pharmacies behind one account.</Head>
        <p className="bm-plain" data-reveal=""><span className="bm-mono">In plain words</span>17 pharmacies, 1 login, 1 workflow, 1 platform, and lower overhead.</p>
        <Problem />
      </div>
    </section>

    {/* 05 How an order works */}
    <section id="how" className="bm-section" data-surface="ink" aria-labelledby="how-title">
      <div className="bm-wrap">
        <Head id="how" index="04" label="How an order works" title="Five steps, the same for every pharmacy.">The practice decides and signs. The platform routes. A licensed pharmacy compounds and ships. Each step does one job, so you always know where an order is.</Head>
        <ol className="bm-steps">{steps.map((step, index) => <li key={step.title} data-reveal="" style={{ transitionDelay: `${index * 70}ms`, "--i": index } as CSSProperties}>
          <i aria-hidden="true" />
          <span className="bm-mono">{String(index + 1).padStart(2, "0")}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>)}</ol>
        <div className="bm-range" data-reveal="">
          <p><strong>Under a minute.</strong> Prescriber, patient and product go into one order and it is sent. No paperwork, no faxes.</p>
          <div className="bm-range-bar" aria-hidden="true"><span className="bm-mono">Start</span><i><b /><em style={{ left: "33.3%" }} /><em style={{ left: "66.6%" }} /></i><span className="bm-mono">Sent</span></div>
        </div>
        <div className="bm-foot" data-reveal=""><div className="bm-links"><Go href="?view=request-demo">See it in a demo</Go><Go href="?view=sales-catalog">View the catalog</Go></div></div>
      </div>
    </section>

    {/* 06 Coverage and catalog */}
    <section id="coverage" className="bm-section" data-surface="paper" aria-labelledby="coverage-title">
      <div className="bm-wrap">
        <Head id="coverage" index="05" label="Coverage and catalog" title="A catalog that already knows the patient’s state.">Partner pharmacies are licensed across all 50 states and DC. Pick the patient and the catalog only shows products from pharmacies licensed to ship there, each with its price in view before the order is placed.</Head>
        <Catalog />
      </div>
    </section>

    {/* 07 Sign and pay */}
    <section id="sign" className="bm-section" data-surface="signal" aria-labelledby="sign-title">
      <div className="bm-wrap">
        <Head id="sign" index="06" label="Sign and pay" title="A prescriber signs. You choose who pays.">Every prescription is signed by a licensed prescriber for an identified patient. Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.</Head>
        <SignPay />
        <p className="bm-run-note" data-reveal="">Controlled substances, for prescribers with a DEA registration, are sent to the dispensing pharmacy from the prescriber’s own e-prescribing software.</p>
      </div>
    </section>

    {/* 08 One order, followed */}
    <section id="orders" className="bm-section" data-surface="ink" aria-labelledby="orders-title">
      <div className="bm-wrap">
        <Head id="orders" index="07" label="One order, followed" title="From pharmacy review to the doorstep, in one list.">Orders move through pharmacy review, compounding and shipment in one list, with live tracking. Delivery confirmations and refill reminders go out automatically.</Head>
        <Tracking reduced={reduced} />
      </div>
    </section>

    {/* 09 503A and 503B */}
    <section id="sourcing" className="bm-section" data-surface="paper" aria-labelledby="sourcing-title">
      <div className="bm-wrap">
        <Head id="sourcing" index="08" label="503A and 503B" title={<>A named patient, or your practice’s shelf.</>}>503A orders are patient-specific prescriptions. 503B orders are office-use products for the practice, after you enroll with that facility. {sourcingHint}</Head>
        <div className="bm-split" data-reveal="">
          {(["503A", "503B"] as const).map(kind => <div key={kind} className="bm-split-col">
            <p className="bm-mono"><b>{kind}</b>{kind === "503A" ? "Patient-specific" : "Office use"}</p>
            <dl>{sourcingRows[kind].filter(([key]) => key !== "Records").map(([key, value]) => <div key={key}><dt className="bm-mono">{key}</dt><dd>{value}{kind === "503A" && key === "Ships to" ? ", or your clinic" : ""}</dd></div>)}</dl>
          </div>)}
          <p className="bm-split-line bm-mono" aria-hidden="true"><span>Separate carts and records</span></p>
        </div>
        <div className="bm-foot" data-reveal=""><div className="bm-links">{sourcingGuides.map(guide => <Go key={guide.href} href={guide.href} out>{guide.label}</Go>)}</div></div>
      </div>
    </section>

    {/* 10 Specialties */}
    <section id="specialties" className="bm-section" data-surface="ink" aria-labelledby="specialties-title">
      <div className="bm-wrap">
        <Head id="specialties" index="09" label="Specialties" title="Five specialties. One catalog.">More than 5,000 product SKUs in one catalog, across the five specialties ScriptLinkRx serves.</Head>
        <ul className="bm-rows" data-reveal="">{specialties.map(item => {
          const [what, who] = item.text.replace(/\.$/, "").split(/ ordered by | for /);
          return <li key={item.title}><a href={item.href}>
            <h3>{item.title}</h3>
            <span className="bm-rows-points"><span>{what}</span>{who && <span>{item.text.includes(" ordered by ") ? `Ordered by ${who}` : `For ${who}`}</span>}</span>
            <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
          </a></li>;
        })}</ul>
      </div>
    </section>

    {/* 11 Who does what, and records */}
    <section id="roles" className="bm-section" data-surface="paper" aria-labelledby="roles-title">
      <div className="bm-wrap">
        <Head id="roles" index="10" label="Who does what" title={<>Not a pharmacy. <br />Not a prescriber.</>}>ScriptLinkRx is the ordering platform between the two. It does not compound, dispense or ship: a licensed prescriber signs every prescription, and an independently licensed pharmacy fills it and is responsible for its own compliance.</Head>
        <div className="bm-roles">
          <div className="bm-roles-stack" data-reveal="">
            <p className="bm-mono bm-roles-cap"><span>Three parties, three jobs</span><span>Every order</span></p>
            <ol className="bm-stack">{roles.map(role => <li key={role.who} data-tone={role.tone}><span className="bm-mono">{role.who}</span><p>{role.does}</p></li>)}</ol>
          </div>
          <div className="bm-roles-records" data-reveal="">
            <h3>Records kept for audits and board inquiries.</h3>
            <p>Retained per patient and per business, in the same account the order was placed from.</p>
            <ul className="bm-records">{records.map((record, index) => <li key={record.title}><span className="bm-mono">{String(index + 1).padStart(2, "0")}</span><h4>{record.title}</h4><p>{record.text}</p></li>)}</ul>
          </div>
        </div>
      </div>
    </section>

    {/* 12 FAQ */}
    <section id="faq" className="bm-section" data-surface="paper" data-tint="" aria-labelledby="faq-title">
      <div className="bm-wrap">
        <Head id="faq" index="11" label="Questions" title="Asked before the first order." />
        <Faq />
      </div>
    </section>

    {/* 13 Closing */}
    <section id="cta" className="bm-section bm-cta" data-surface="ink" aria-labelledby="cta-title">
      <div className="bm-wrap">
        <i className="bm-cta-rule" aria-hidden="true" data-reveal="" />
        <h2 id="cta-title" data-reveal="">Start ordering.</h2>
        <div className="bm-cta-row" data-reveal="">
          <p className="bm-lede">Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated.</p>
          <div className="bm-cta-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="ghost">Request a demo</Btn><Go href="?view=sales-catalog">View the catalog</Go></div>
        </div>
      </div>
    </section>

    <footer className="bm-footer" data-surface="ink">
      <div className="bm-wrap">
        <div className="bm-footer-top">
          <div className="bm-footer-brand">
            <Brand />
            <p>{footerBlurb}</p>
            <div className="bm-chips"><Chip check>LegitScript certified</Chip></div>
          </div>
          {footerGroups.map(group => <div key={group.label} className="bm-footer-group">
            <h3 className="bm-mono">{group.label}</h3>
            <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>)}
        </div>
        <p className="bm-footer-legal">{footerLegal} Questions: <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></p>
        <div className="bm-footer-bottom">
          <span>© 2026 ScriptLinkRx. All rights reserved.</span>
          <nav aria-label="Legal"><a href={`${SITE}/privacy-policy`}>Privacy policy</a><a href={`${SITE}/terms-and-services`}>Terms and services</a><a href="?view=login">Log in</a><a href="mailto:hello@scriptlinkrx.com">Contact</a></nav>
        </div>
      </div>
    </footer>
  </div>;
}
