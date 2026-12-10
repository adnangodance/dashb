import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, BellRing, Building2, Check, ChevronsLeftRight, FileSignature, FlaskConical, FolderLock, Headset, KeyRound, Mail, PackageCheck, Phone, Printer, Send, ShoppingCart, Stethoscope, StickyNote, TrendingDown, TrendingUp, Truck, User, X, type LucideIcon } from "lucide-react";
import { landingAsset } from "./assets";
import { type LandingVersion } from "./LandingVersions";
import { Btn, FaqList, Head, PineconeShell, SITE, comparison, duties, faqs, footerGroups, orders, parties, sourcingRows, stages, start, useOnScreen, useReducedMotion, type PineFooterGroup, type PineNavItem } from "./PineconeKit";
import "./LandingPine2.css";

/* Version 60.2, "Before and after": the page argues by contrast. One visual language throughout:
   "before" is grey, dashed and cluttered; "after" is brand blue, solid and orderly. Shared parts come
   from PineconeKit.tsx; own classes are prefixed p2- (LandingPine2.css). Every "before" item is generic
   ("Portal 7 of 17"); no ordering method is attributed to a named pharmacy. */

const nav: PineNavItem[] = [
  { label: "The old way", href: "#old" },
  { label: "The numbers", href: "#numbers" },
  { label: "Your team", href: "#team" },
  { label: "503A & 503B", href: "#kinds" },
  { label: "Switching", href: "#switch" },
];
const footer: PineFooterGroup[] = [
  { label: "Before and after", links: [{ label: "One order, the old way", href: "#old" }, { label: "The same order here", href: "#new" }, { label: "The numbers", href: "#numbers" }, { label: "Who does what", href: "#roles" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "503A and 503B", href: "#kinds" }, { label: "About", href: `${SITE}/about` }] },
  ...footerGroups.slice(2),
];

const pad2 = (value: number) => String(value).padStart(2, "0");
const Logo = ({ size = 22 }: { size?: number }) => <img src={landingAsset("new_logo.svg")} width={size} height={Math.round(size * 0.81)} alt="" />;

// The small Before / After label used in every section.
function Side({ after, children }: { after?: boolean; children: ReactNode }) {
  return <span className="p2-side" data-after={!!after}><i aria-hidden="true" />{children}</span>;
}

function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setSize({ w: Math.round(entry.contentRect.width), h: Math.round(entry.contentRect.height) }));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, size] as const;
}

/* ---------- 1. Hero: the same order drawn twice, split by a divider ---------- */

type Pt = [number, number];
const heroNodes: { icon: LucideIcon | null; name: string; short: string; role: string }[] = [
  { icon: Stethoscope, name: "Your practice", short: "Practice", role: "Signs the order" },
  { icon: null, name: "ScriptLinkRx", short: "ScriptLinkRx", role: "1 login" },
  { icon: FlaskConical, name: "Licensed pharmacy", short: "Pharmacy", role: "Compounds, ships" },
  { icon: User, name: "Patient or clinic", short: "Patient", role: "Delivered" },
];
const heroChips: { portal: number; text: string; wide?: boolean }[] = [
  { portal: 6, text: "Portal 7 of 17" }, { portal: 1, text: "Password reset" }, { portal: 13, text: "Fax the form" },
  { portal: 9, text: "Phone tag", wide: true }, { portal: 4, text: "PDF form", wide: true },
];

// A smooth curve through the points (Catmull-Rom as cubic Béziers).
function smooth(points: Pt[]) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[Math.max(0, i - 1)], b = points[i], c = points[i + 1], e = points[Math.min(points.length - 1, i + 2)];
    d += ` C${Math.round(b[0] + (c[0] - a[0]) / 4)} ${Math.round(b[1] + (c[1] - a[1]) / 4)} ${Math.round(c[0] - (e[0] - b[0]) / 4)} ${Math.round(c[1] - (e[1] - b[1]) / 4)} ${c[0]} ${c[1]}`;
  }
  return d;
}

function HeroCompare({ reduced }: { reduced: boolean }) {
  const [ref, { w, h }] = useSize<HTMLDivElement>();
  const [onRef, onScreen] = useOnScreen<HTMLDivElement>(0.2);
  const wide = w > 700;
  const rest = wide ? 38 : 36;
  const [pos, setPos] = useState<number | null>(null);
  const [intro, setIntro] = useState(!reduced);
  const [glide, setGlide] = useState(false);
  useEffect(() => {
    if (!intro) return;
    const timer = window.setTimeout(() => { setGlide(true); setIntro(false); }, 900);
    return () => window.clearTimeout(timer);
  }, [intro]);
  const shown = pos ?? (intro ? 74 : rest);
  const jump = (value: number) => { setGlide(!reduced); setIntro(false); setPos(value); };

  const geo = useMemo(() => {
    if (!w || !h) return null;
    const pad = wide ? 84 : 36, cy = Math.round(h / 2), x0 = pad, x1 = w - pad;
    const at = (wide ? [0, 0.5, 0.76, 1] : [0, 0.52, 0.76, 1]).map(t => Math.round(x0 + (x1 - x0) * t));
    const cols = wide ? 6 : 4, rows = wide ? 3 : 5, skip = wide ? [8] : [5, 10, 14];
    const left = x0 + (wide ? 150 : 58), right = x1 - (wide ? 150 : 58), top = wide ? 70 : 62, bottom = h - (wide ? 70 : 62);
    const portals: Pt[] = [];
    for (let i = 0; i < cols * rows; i++) {
      if (skip.includes(i)) continue;
      const jx = Math.sin(i * 12.9898 + 1) * (wide ? 24 : 8), jy = Math.cos(i * 78.233 + 2) * (wide ? 22 : 9);
      portals.push([Math.round(left + ((right - left) * (i % cols)) / (cols - 1) + jx), Math.round(top + ((bottom - top) * Math.floor(i / cols)) / (rows - 1) + jy)]);
    }
    const bend = wide ? 70 : 26;
    const threads = portals.map(([x, y], i) => {
      const sway = (i % 2 ? 1 : -1) * (wide ? 34 : 16);
      return `M${x0} ${cy} C${x0 + bend} ${cy + sway} ${x - bend} ${y - sway} ${x} ${y} C${x + bend} ${y + sway} ${x1 - bend} ${cy - sway} ${x1} ${cy}`;
    });
    const scribble = smooth([[x0, cy], ...[1, 9, 3, 12, 6, 15, 10, 16].map(i => portals[i]), [x1, cy]]);
    return { cy, x0, x1, at, portals, threads, scribble };
  }, [w, h, wide]);

  return <div ref={onRef} className="p2-compare">
    <div ref={ref} className="p2-stage" data-glide={glide} data-run={onScreen && !reduced} style={{ "--p2-pos": `${shown}%` } as CSSProperties}>
      <p className="pin-sr">Schematic of one order drawn twice. Before: the practice reaches the patient through a tangle of 17 separate pharmacy portals, with faxes, forms and phone calls. After: one straight line from the practice through ScriptLinkRx to a licensed pharmacy and on to the patient or clinic.</p>
      {geo && <>
        <div className="p2-layer p2-before" aria-hidden="true">
          <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
            {geo.threads.map((d, i) => <path key={i} className="p2-thread" d={d} />)}
            <path className="p2-scribble" d={geo.scribble} />
          </svg>
          {geo.portals.map(([x, y], i) => <span key={i} className="p2-portal" style={{ left: x, top: y }}>{pad2(i + 1)}</span>)}
          {heroChips.map(chip => <span key={chip.text} className="p2-scrap" data-wide={!!chip.wide} style={{ left: Math.min(Math.max(geo.portals[chip.portal][0], 64), w - 64), top: geo.portals[chip.portal][1] - 30 }}>{chip.text}</span>)}
          {[0, 3].map(index => { const node = heroNodes[index], Icon = node.icon ?? User; return <span key={index} className="p2-node" style={{ left: index ? geo.x1 : geo.x0, top: geo.cy }}><i><Icon size={20} strokeWidth={1.25} /></i><b><span className="p2-long">{node.name}</span><span className="p2-short">{node.short}</span></b></span>; })}
          <p className="p2-layer-tag"><Side>Before<span className="p2-long"> · 17 logins</span></Side></p>
        </div>
        <div className="p2-layer p2-after" aria-hidden="true">
          <span className="p2-line" style={{ left: geo.x0, width: geo.x1 - geo.x0, top: geo.cy }}><i /></span>
          <span className="p2-seventeen" style={{ left: geo.at[2], top: geo.cy - 52 }}>{Array.from({ length: 17 }, (_, i) => <i key={i} data-on={i === 6} />)}</span>
          {heroNodes.map((node, index) => <span key={node.name} className="p2-node" data-hub={index === 1} style={{ left: geo.at[index], top: geo.cy }}>
            <i>{node.icon ? <node.icon size={20} strokeWidth={1.25} /> : <Logo />}</i>
            <b><span className="p2-long">{node.name}</span><span className="p2-short">{node.short}</span></b>
            <small>{node.role}</small>
          </span>)}
          <p className="p2-layer-tag"><Side after>After<span className="p2-long"> · 1 login</span></Side></p>
        </div>
        <input className="p2-range" type="range" min={0} max={100} step={1} value={Math.round(shown)} aria-label="Divider between the old way (left) and ScriptLinkRx (right)" aria-valuetext={`Old way shown across ${Math.round(shown)} percent`} onChange={event => { setGlide(false); setIntro(false); setPos(Number(event.target.value)); }} />
        <span className="p2-handle" aria-hidden="true"><i><ChevronsLeftRight size={16} /></i></span>
      </>}
    </div>
    <div className="p2-compare-bar">
      <div className="p2-seg" role="group" aria-label="Show">
        <button type="button" aria-pressed={shown >= 99} onClick={() => jump(100)}>Old way</button>
        <button type="button" aria-pressed={shown > 1 && shown < 99} onClick={() => jump(rest)}>Split</button>
        <button type="button" aria-pressed={shown <= 1} data-after="true" onClick={() => jump(0)}>ScriptLinkRx</button>
      </div>
      <p>Illustrative schematic. Drag the divider, or pick a side.</p>
    </div>
  </div>;
}

/* ---------- 2. The old way, one order ---------- */

const chores = [
  "Work out which pharmacy can ship to the patient’s state",
  "Find that pharmacy’s login and sign in",
  "Re-enter the patient in its order form",
  "Re-enter the prescriber’s details",
  "Download, fill, sign and fax the form",
  "Call to check the fax arrived",
  "Email to ask where the order is",
  "File the receipt in a paper chart",
];

function OldWay() {
  const [tab, setTab] = useState(6);
  const stuck = (tab * 3 + 2) % chores.length;
  return <figure className="p2-pile" aria-label="Illustrative composite of placing one order through separate pharmacy portals">
    <div className="p2-tabs" role="group" aria-label="Pharmacy portals, one browser tab each">
      {Array.from({ length: 17 }, (_, index) => <button key={index} type="button" aria-pressed={tab === index} aria-label={`Portal ${index + 1} of 17`} onClick={() => setTab(index)}>
        <KeyRound size={12} aria-hidden="true" /><span>{tab === index ? `Portal ${index + 1} of 17` : pad2(index + 1)}</span>{tab === index && <X size={12} aria-hidden="true" />}
      </button>)}
    </div>
    <div className="p2-pile-url" aria-hidden="true"><span>portal-{pad2(tab + 1)}.example/sign-in</span><em>Session expired. Sign in again.</em></div>
    <div className="p2-pile-body">
      <div className="p2-chores" aria-live="polite">
        <p className="p2-chores-title"><b>Portal {tab + 1} of 17</b> · one order · Example Patient C</p>
        <ol>{chores.map((chore, index) => { const state = index < stuck ? "done" : index === stuck ? "now" : "todo"; return <li key={chore} data-state={state}>
          <i aria-hidden="true">{state === "done" && <Check size={12} strokeWidth={2.5} />}</i>
          <span>{chore}</span>
          <em>{state === "done" ? "Done" : state === "now" ? "Stuck" : "To do"}</em>
        </li>; })}</ol>
        <p className="p2-chores-foot">Different portal, same chores. Pick another tab.</p>
      </div>
      <div className="p2-desk" aria-hidden="true">
        <div className="p2-paper p2-paper-fax"><p><Printer size={14} />Fax cover sheet</p><dl><div><dt>To</dt><dd>Pharmacy {tab + 1}</dd></div><div><dt>Re</dt><dd>Order form, page 1 of 3</dd></div><div><dt>Status</dt><dd>Sent. No reply yet.</dd></div></dl></div>
        <div className="p2-paper p2-paper-mail"><p><Mail size={14} />Re: Re: Fwd: any update?</p><span>“Just checking this one was received.”</span></div>
        <div className="p2-paper p2-paper-note"><p><StickyNote size={14} />Portal {tab + 1} password?</p><span>Ask the front desk.</span></div>
        <div className="p2-paper p2-paper-call"><p><Phone size={14} />On hold</p><span>Line 2 · pharmacy {tab + 1}</span></div>
      </div>
    </div>
    <figcaption>Illustrative composite of ordering from separate pharmacies one at a time. It does not describe any specific pharmacy.</figcaption>
  </figure>;
}

/* ---------- 3. The same order on ScriptLinkRx ---------- */

const composer: { icon: LucideIcon; label: string; value: string; note: string; text: string }[] = [
  { icon: Stethoscope, label: "Prescriber", value: "Dr. Example Prescriber", note: "Signs for an identified patient", text: "A licensed prescriber on your account signs. No separate form for each pharmacy." },
  { icon: User, label: "Patient", value: "Example Patient C · Texas", note: "Catalog filtered to Texas", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that state." },
  { icon: FlaskConical, label: "Product", value: "Sermorelin", note: "Price shown before you order", text: "Choose the product. Each pharmacy’s price is in view before the order is placed." },
];

function NewWay({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.4);
  const [step, setStep] = useState(reduced ? 3 : 0);
  const [held, setHeld] = useState(false);
  const running = onScreen && !reduced && !held;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % 4), step === 3 ? 4200 : 1700);
    return () => window.clearTimeout(timer);
  }, [step, running]);
  const pick = (index: number) => { setStep(index); setHeld(true); };
  const labels = [...composer.map(item => item.label), "Sent"];
  const texts = [...composer.map(item => item.text), "Send it in under a minute. No paperwork, no faxes. The order routes to the pharmacy and appears in your order list."];

  return <div ref={ref} className="p2-new">
    <ol className="p2-new-steps">
      {labels.map((label, index) => <li key={label} data-state={index < step ? "done" : index === step ? "now" : "next"}>
        <button type="button" aria-pressed={index === step} onClick={() => pick(index)}>
          <i aria-hidden="true">{index < step ? <Check size={13} strokeWidth={2.5} /> : pad2(index + 1)}</i>
          <span><b>{label}</b><small>{texts[index]}</small></span>
        </button>
      </li>)}
    </ol>
    <p className="p2-new-now">{texts[step]}</p>
    <figure className="p2-composer" aria-label="Illustrative preview of the ScriptLinkRx order form">
      <div className="p2-composer-top"><span><Logo size={16} />New order · 503A patient cart</span><em>1 login</em></div>
      <div className="p2-composer-fields">
        {composer.map((field, index) => <div key={field.label} className="p2-field" data-state={index < step ? "done" : index === step ? "now" : "next"}>
          <span className="p2-field-icon"><field.icon size={17} strokeWidth={1.4} aria-hidden="true" /></span>
          <span className="p2-field-label">{field.label}</span>
          <span className="p2-field-value">{index <= step ? field.value : <i>Select</i>}</span>
          <span className="p2-field-note">{index <= step ? <><Check size={12} strokeWidth={2.5} aria-hidden="true" />{field.note}</> : " "}</span>
        </div>)}
      </div>
      <div className="p2-composer-send" data-sent={step === 3}>
        {step === 3
          ? <p><span className="p2-sent"><Check size={14} strokeWidth={2.5} aria-hidden="true" />Sent to the pharmacy</span><small>SL-1046 · {stages[0]} · tracking starts in your order list</small></p>
          : <p><span className="p2-send-button" data-ready={step === 2}><Send size={14} aria-hidden="true" />Sign and send</span><small>{step === 2 ? "Ready to send" : `${2 - step} more to fill`}</small></p>}
      </div>
      <figcaption>Illustrative preview. The prescriber, patient and order are fictional.</figcaption>
    </figure>
    <div className="p2-gone">
      <p><Side>No longer on your list</Side></p>
      <ul>{chores.map(chore => <li key={chore}><s>{chore}</s></li>)}</ul>
    </div>
  </div>;
}

/* ---------- 4. The numbers ---------- */

function Numbers({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLTableElement>(0.35);
  const [count, setCount] = useState(reduced ? 1 : 17);
  const [started, setStarted] = useState(false);
  useEffect(() => { if (onScreen) setStarted(true); }, [onScreen]);
  useEffect(() => {
    if (reduced) { setCount(1); return; }
    if (!started || count <= 1) return;
    const timer = window.setTimeout(() => setCount(value => value - 1), count === 17 ? 700 : 75);
    return () => window.clearTimeout(timer);
  }, [started, count, reduced]);
  const dots = (on: number) => <span className="p2-dots" aria-hidden="true">{Array.from({ length: 17 }, (_, i) => <i key={i} data-on={i < on} />)}</span>;

  return <table ref={ref} className="p2-numbers">
    <caption className="pin-sr">Ordering from 17 pharmacies the old way and through ScriptLinkRx</caption>
    <thead><tr>
      <td />
      <th scope="col"><Side>The old way</Side></th>
      <th scope="col"><span className="p2-numbers-brand"><Logo size={18} />ScriptLinkRx</span></th>
    </tr></thead>
    <tbody>{comparison.map((row, index) => {
      const collapses = row.before === "17" && row.after === "1";
      return <tr key={row.label}>
        <th scope="row"><span>{pad2(index + 1)}</span>{row.label}</th>
        <td className="p2-num-before" data-text={row.before.length > 2}>
          <b>{row.before}</b>
          {row.before === "17" ? dots(17) : row.label === "Platforms" ? <span className="p2-stack" aria-hidden="true"><i /><i /><i /><i /><i /></span> : <span className="p2-trend" aria-hidden="true"><TrendingUp size={22} strokeWidth={1.5} /></span>}
        </td>
        <td className="p2-num-after" data-text={row.after.length > 2}>
          {collapses ? <b><span aria-hidden="true">{count}</span><span className="pin-sr">1</span></b> : <b>{row.after}</b>}
          {row.after === "17" ? dots(17) : collapses ? dots(count) : row.label === "Platforms" ? <span className="p2-stack" aria-hidden="true"><i /></span> : <span className="p2-trend" aria-hidden="true"><TrendingDown size={22} strokeWidth={1.5} /></span>}
        </td>
      </tr>;
    })}</tbody>
  </table>;
}

/* ---------- 5. What changes for your team ---------- */

const team: { id: string; icon: LucideIcon; name: string; line: string; swaps: [string, string][] }[] = [
  { id: "prescriber", icon: Stethoscope, name: "Prescriber", line: "Signs once, in one form", swaps: [
    ["Signing a different form for every pharmacy", "Signs in one order form, for an identified patient"],
    ["Printing and faxing prescriptions", "Sends the order in under a minute. No paperwork, no faxes"],
    ["Checking which pharmacy can ship where", "Sees only pharmacies licensed to ship to the patient’s state"],
  ] },
  { id: "desk", icon: Headset, name: "Front desk", line: "Watches one list instead of chasing", swaps: [
    ["Keeping a login for every pharmacy", "One login for all 17 partner pharmacies"],
    ["Calling and emailing to ask where an order is", "Every order in one list, with live tracking"],
    ["Reminding patients about refills by hand", "Delivery confirmations and refill reminders go out automatically"],
  ] },
  { id: "owner", icon: Building2, name: "Owner", line: "One platform, records in one place", swaps: [
    ["A separate vendor workflow for each pharmacy", "One platform and one workflow in front of 17 pharmacies"],
    ["Comparing prices across separate portals", "Each pharmacy’s price shown before the order is placed"],
    ["Pulling paper files together for an audit", "Records retained per patient and per business"],
  ] },
];

function Team() {
  const [role, setRole] = useState(0);
  const current = team[role];
  return <div className="p2-team">
    <div className="p2-team-tabs" role="tablist" aria-label="Role">
      {team.map((item, index) => <button key={item.id} type="button" role="tab" id={`p2-tab-${item.id}`} aria-selected={role === index} aria-controls="p2-team-panel" tabIndex={role === index ? 0 : -1} onClick={() => setRole(index)}
        onKeyDown={event => { const move = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0; if (!move) return; event.preventDefault(); const next = (index + move + team.length) % team.length; setRole(next); document.getElementById(`p2-tab-${team[next].id}`)?.focus(); }}>
        <span className="pin-icon-box"><item.icon size={20} strokeWidth={1.25} aria-hidden="true" /></span>
        <span><b>{item.name}</b><small>{item.line}</small></span>
      </button>)}
    </div>
    <div id="p2-team-panel" className="p2-team-panel" role="tabpanel" aria-labelledby={`p2-tab-${current.id}`}>
      <div className="p2-swap-head" aria-hidden="true"><Side>Stops doing</Side><span /><Side after>Does instead</Side></div>
      <ul key={current.id} className="p2-swaps">{current.swaps.map(([before, after]) => <li key={before}>
        <p className="p2-swap-before"><span className="pin-sr">Stops: </span><s>{before}</s></p>
        <span className="p2-swap-arrow" aria-hidden="true"><ArrowRight size={16} /></span>
        <p className="p2-swap-after"><span className="pin-sr">Instead: </span>{after}</p>
      </li>)}</ul>
      <div key={`${current.id}-mock`} className="p2-team-mock">
        {role === 0 && <div className="p2-mock-sign"><p className="pin-mono">Order SL-1046 · 503A</p><strong>Sermorelin</strong><small>For Example Patient C · ships to patient</small><span className="p2-signed"><FileSignature size={15} aria-hidden="true" />Signed by Dr. Example Prescriber</span></div>}
        {role === 1 && <ul className="p2-mock-list">{orders.filter(order => ["NAD+ Injection", "Sermorelin", "Glutathione"].includes(order.product)).map(order => <li key={order.id}><span><b>{order.product}</b><small>{order.id} · {order.who}</small></span><span className="pin-stage" data-stage={order.stage}><i />{stages[order.stage]}</span></li>)}</ul>}
        {role === 2 && <dl className="p2-mock-account"><div><dt>Partner pharmacies</dt><dd>17</dd></div><div><dt>Logins</dt><dd>1</dd></div><div><dt>Workflows</dt><dd>1</dd></div><div><dt>Records</dt><dd>Per patient, per business</dd></div></dl>}
        <p className="p2-mock-cap">Illustrative. Names and orders are fictional.</p>
      </div>
    </div>
  </div>;
}

/* ---------- 7. Two kinds of order, one place ---------- */

const carts: { kind: "503A" | "503B"; before: string; item: string; who: string }[] = [
  { kind: "503A", before: "A pharmacy relationship for patient prescriptions", item: "Sermorelin", who: "Example Patient C" },
  { kind: "503B", before: "A separate facility relationship for office stock", item: "Office-use order", who: "Practice stock" },
];

function Kinds() {
  const [after, setAfter] = useState(true);
  return <div className="p2-kinds" data-after={after}>
    <div className="p2-kinds-bar">
      <div className="p2-seg" role="group" aria-label="Show">
        <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>Before</button>
        <button type="button" aria-pressed={after} data-after="true" onClick={() => setAfter(true)}>After</button>
      </div>
      <p aria-live="polite">{after ? "One account, one login, two separate carts." : "Two relationships, each with its own login and paperwork."}</p>
    </div>
    <div className="p2-account">
      <div className="p2-account-head"><span><Logo size={16} />ScriptLinkRx account · Example Clinic</span><em><KeyRound size={13} aria-hidden="true" />1 login</em></div>
      <div className="p2-carts">
        {carts.map(cart => <article key={cart.kind} className="p2-cart">
          <header>
            <span className="pin-chip">{`{${cart.kind}}`}</span>
            <em className="p2-cart-login"><KeyRound size={13} aria-hidden="true" />{after ? "Same login" : "Its own login"}</em>
            <h3>{after ? sourcingRows[cart.kind][0][1].split(" · ")[1] : cart.before}</h3>
          </header>
          <div className="p2-cart-item"><ShoppingCart size={16} strokeWidth={1.4} aria-hidden="true" /><span><b>{cart.item}</b><small>{cart.who}</small></span><em>1 item</em></div>
          <dl>{sourcingRows[cart.kind].slice(1).map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
        </article>)}
      </div>
    </div>
    <p className="pin-note">Illustrative. 503B ordering opens after you enroll with that outsourcing facility. Carts, checkouts and records stay separate.</p>
  </div>;
}

/* ---------- 8. After the order ---------- */

const aftercare: { stage: string; icon: LucideIcon; before: string; after: string }[] = [
  { stage: "Submitted", icon: Send, before: "Call to check the fax went through", after: "The order is in your list the moment it is sent" },
  { stage: "Pharmacy review", icon: FileSignature, before: "Email: “any update on this one?”", after: "Status changes on its own. Nobody has to ask" },
  { stage: "Compounding", icon: FlaskConical, before: "Phone tag with the pharmacy", after: "Status: compounding" },
  { stage: "Shipped", icon: Truck, before: "Ask for a tracking number, copy it into the chart", after: "Live tracking on your dashboard" },
  { stage: "Delivered", icon: PackageCheck, before: "Wait for the patient to say it arrived", after: "Delivery confirmation goes out automatically" },
  { stage: "Refill", icon: BellRing, before: "A note to remind the patient", after: "Refill reminder goes out automatically" },
];
const records = ["Directions", "Reason to compound", "Clinical notes", "Rx records", "Receipts", "Order history"];

function Aftercare({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  const [at, setAt] = useState(reduced ? aftercare.length - 1 : 0);
  useEffect(() => {
    if (reduced || !onScreen) return;
    const timer = window.setTimeout(() => setAt(value => (value + 1) % aftercare.length), at === aftercare.length - 1 ? 3600 : 1500);
    return () => window.clearTimeout(timer);
  }, [at, onScreen, reduced]);
  return <div ref={ref} className="p2-care">
    <div className="p2-care-legend" aria-hidden="true"><Side>Before: you chase it</Side><Side after>After: it reports in</Side></div>
    <ol className="p2-care-track" style={{ "--p2-at": at } as CSSProperties}>
      {aftercare.map((item, index) => <li key={item.stage} data-on={index <= at} data-now={index === at}>
        <p className="p2-care-before"><span className="pin-sr">Before: </span>{item.before}</p>
        <div className="p2-care-node"><i><item.icon size={16} strokeWidth={1.5} aria-hidden="true" /></i><b>{item.stage}</b></div>
        <p className="p2-care-after"><span className="pin-sr">After: </span>{item.after}</p>
      </li>)}
    </ol>
    <div className="p2-records">
      <p className="p2-records-before"><Side>Before</Side><span>Paper files and inboxes, one per pharmacy</span></p>
      <div className="p2-records-after"><p><FolderLock size={16} strokeWidth={1.5} aria-hidden="true" />Retained per patient and per business, for audit and board inquiries</p><ul>{records.map(item => <li key={item}>{item}</li>)}</ul></div>
    </div>
    <p className="pin-note">Illustrative order. The “before” column is a generic composite and does not describe any specific pharmacy.</p>
  </div>;
}

/* ---------- Page ---------- */

export function Pine2Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const objections = [1, 6, 5, 3, 7].map(index => faqs[index]);

  return <PineconeShell version={version} onVersionChange={onVersionChange} nav={nav} footer={footer}>
    <section id="hero" className="pin-hero p2-hero" aria-labelledby="p2-hero-title">
      <div className="pin-wrap">
        <div className="p2-hero-top">
          <div>
            <p className="pin-hero-eyebrow">Compounding orders, before and after</p>
            <h1 id="p2-hero-title"><span className="p2-h1-before">17 pharmacy portals.</span> <span className="p2-h1-after">Or one login.</span></h1>
          </div>
          <div>
            <p className="pin-lede">ScriptLinkRx is a compounding medications ordering platform. Your clinic orders from 17 independently licensed 503A pharmacies and FDA-registered 503B facilities through one account, instead of a separate login and workflow for each.</p>
            <div className="pin-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="line">Request a demo</Btn></div>
          </div>
        </div>
        <HeroCompare reduced={reduced} />
      </div>
    </section>

    <section id="old" className="pin-sec p2-old" aria-labelledby="p2-old-title">
      <div className="pin-wrap">
        <Head id="p2-old-title" eyebrow="Before · one order" title={<>One order, the old way. <span>Then the next pharmacy, from the top.</span></>}>Ordering from separate pharmacies means a portal, a form, a fax or a phone call for each one. Here is a single order as a to-do list. Open another tab and the list starts again.</Head>
        <OldWay />
      </div>
    </section>

    <section id="new" className="pin-sec" aria-labelledby="p2-new-title">
      <div className="pin-wrap">
        <Head id="p2-new-title" eyebrow="After · the same order" title={<>The same order on ScriptLinkRx: <span>prescriber, patient, product, sent.</span></>} action={<Btn href="?view=sales-catalog" tone="line">View the catalog</Btn>}>One form for every partner pharmacy. Build the order and send it in under a minute, with no paperwork and no faxes.</Head>
        <NewWay reduced={reduced} />
      </div>
    </section>

    <section id="numbers" className="pin-sec p2-numbers-sec" aria-labelledby="p2-numbers-title">
      <div className="pin-wrap">
        <div className="p2-numbers-head">
          <p className="pin-eyebrow">The numbers</p>
          <h2 id="p2-numbers-title">Same 17 pharmacies. <span>Everything else becomes one.</span></h2>
        </div>
        <Numbers reduced={reduced} />
      </div>
    </section>

    <section id="team" className="pin-sec" aria-labelledby="p2-team-title">
      <div className="pin-wrap">
        <Head id="p2-team-title" eyebrow="What changes for your team" title={<>Three people stop doing chores. <span>Here is what each does instead.</span></>} />
        <Team />
      </div>
    </section>

    <section id="roles" className="pin-sec" aria-labelledby="p2-roles-title">
      <div className="pin-wrap p2-roles">
        <div className="p2-roles-side">
          <p className="pin-eyebrow">What does not change</p>
          <h2 id="p2-roles-title">Who is responsible stays exactly where it was.</h2>
          <p>Your practice decides and prescribes. Licensed pharmacies compound and ship, and are responsible for their own compliance.</p>
          <p className="p2-roles-stamp"><Logo size={18} /><span>ScriptLinkRx is <b>not a pharmacy</b> and <b>not a prescriber</b>. It does not compound, dispense or ship.</span></p>
          <p className="p2-roles-fine">Compounded medications are not FDA-approved. Controlled substances are sent by a DEA-registered prescriber from their own e-prescribing software.</p>
        </div>
        <div className="p2-lanes">
          <div className="p2-lanes-head" aria-hidden="true">{parties.map((party, index) => <div key={party.name} data-lane={index}><span className="p2-lane-icon">{party.icon ? <party.icon size={17} strokeWidth={1.25} /> : <Logo size={18} />}</span><b>{party.name}</b></div>)}</div>
          <ol>{duties.map(([duty, owner], index) => <li key={duty} data-lane={owner}>
            {parties.map((party, lane) => lane === owner
              ? <p key={party.name}><i aria-hidden="true">{pad2(index + 1)}</i><span>{duty}<em>{party.name}</em></span></p>
              : <span key={party.name} aria-hidden="true" />)}
          </li>)}</ol>
          <p className="p2-lanes-foot"><span aria-hidden="true" />Drawn in black because it is the same before and after.</p>
        </div>
      </div>
    </section>

    <section id="kinds" className="pin-sec" aria-labelledby="p2-kinds-title">
      <div className="pin-wrap">
        <Head id="p2-kinds-title" eyebrow="Two kinds of order, one place" title={<>503A for one named patient. 503B for the office. <span>Once separate relationships, now separate carts.</span></>}>503A orders are patient-specific prescriptions filled by a state-licensed pharmacy. 503B orders are office-use products from an FDA-registered outsourcing facility. Both run from one account.</Head>
        <Kinds />
      </div>
    </section>

    <section id="after" className="pin-sec" aria-labelledby="p2-after-title">
      <div className="pin-wrap">
        <Head id="p2-after-title" eyebrow="After the order" title={<>Stop chasing the order. <span>Let it report in.</span></>}>Orders move through pharmacy review, compounding and shipment in one list with live tracking. Delivery confirmations and refill reminders go out automatically, and the records stay with the patient.</Head>
        <Aftercare reduced={reduced} />
      </div>
    </section>

    <section id="switch" className="pin-sec" aria-labelledby="p2-switch-title">
      <div className="pin-wrap p2-switch">
        <div className="p2-switch-head">
          <p className="pin-eyebrow">Switching</p>
          <h2 id="p2-switch-title">From 17 logins to one, in three steps</h2>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        </div>
        <ol className="p2-path">
          <li className="p2-path-end" aria-hidden="true"><KeyRound size={18} strokeWidth={1.4} /><b>17 logins</b><small>Today</small></li>
          {start.map((item, index) => <li key={item.tag} className="p2-path-step">
            <span className="p2-path-rail" aria-hidden="true"><i>{pad2(index + 1)}</i></span>
            <p className="pin-how-tag">{item.tag}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <a className="pin-arrow-link" href={item.href}>{item.cta}<ArrowRight size={15} aria-hidden="true" /></a>
          </li>)}
          <li className="p2-path-end" data-after="true" aria-hidden="true"><KeyRound size={18} strokeWidth={1.4} /><b>1 login</b><small>After</small></li>
        </ol>
      </div>
    </section>

    <section id="cta" className="pin-sec p2-cta" aria-labelledby="p2-cta-title">
      <div className="pin-wrap p2-final">
        <div className="p2-final-before" aria-hidden="true">
          <Side>Before</Side>
          <div className="p2-keys">{Array.from({ length: 17 }, (_, index) => <span key={index}><KeyRound size={16} strokeWidth={1.4} /></span>)}</div>
          <p>17 pharmacies, 17 logins, 17 workflows.</p>
        </div>
        <div className="p2-final-after">
          <Side after>After</Side>
          <h2 id="p2-cta-title"><span>Seventeen logins before.</span> <span>One login after.</span></h2>
          <p>The same 17 licensed pharmacies, one workflow, one platform, lower overhead.</p>
          <div className="pin-actions"><Btn href="?view=register" tone="line">Get started</Btn><Btn href="?view=request-demo" tone="ink">Request a demo</Btn></div>
          <a className="p2-final-login" href="?view=login">Already ordering? Log in <ArrowRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="pin-wrap pin-faq p2-faq">
        <div className="pin-faq-side">
          <p className="pin-eyebrow">Before you switch</p>
          <h3 className="p2-faq-title">The fair objections</h3>
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <FaqList items={objections} idPrefix="p2-faq" />
      </div>
    </section>
  </PineconeShell>;
}
