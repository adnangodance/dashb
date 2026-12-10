import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { ArrowRight, ArrowUpRight, Bell, Building2, Check, ChevronDown, CreditCard, FileText, FlaskConical, History, Home, Link2, Lock, NotebookPen, PackageCheck, Pause, PenLine, Play, Receipt, RefreshCw, ScrollText, Search, Stethoscope, Truck, type LucideIcon } from "lucide-react";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { type LandingVersion } from "./LandingVersions";
import { Btn, FaqList, PineconeShell, SITE, comparison, duties, facts, faqs, footerGroups, logos, parties, specialties, stages, useOnScreen, useReducedMotion, type PineFooterGroup, type PineNavItem } from "./PineconeKit";
import "./LandingPine5.css";

/* Version 60.5, "One order, end to end": a Pinecone-style variant told as a story. The page follows one
   sample order (ORD-4212, Sermorelin, patient-specific, "Example Patient" in Texas) through
   eight stops, from the need to the refill. A route rail stays beside the stops (a sticky side rail at
   >= 1041px, a sticky status bar below that) and its status chip changes stop by stop. The order,
   patient, prescriber, pharmacy labels and times are illustrative and said to be so near the top.
   Shared parts come from PineconeKit; classes here are prefixed p5- (LandingPine5.css). */

const ORDER = "ORD-4212";
const PRODUCT = "Sermorelin";
const PATIENT = "Example Patient";
const PRESCRIBER = "Dr. Sample Prescriber";
const CLINIC = "Example Clinic";

type Tone = "draft" | "blue" | "amber" | "navy" | "green";
type Stop = { id: string; label: string; short: string; status: string; tone: Tone; time?: string };
const stops: Stop[] = [
  { id: "need", label: "Spot the need", short: "Need", status: "Need identified", tone: "draft", time: "09:12" },
  { id: "find", label: "Find it", short: "Find", status: "Product chosen", tone: "draft", time: "09:12" },
  { id: "pharmacy", label: "Choose the pharmacy", short: "Pharmacy", status: "Pharmacy chosen", tone: "draft", time: "09:12" },
  { id: "sign", label: "Sign", short: "Sign", status: "Signed", tone: "blue", time: "09:13" },
  { id: "pay", label: "Pay", short: "Pay", status: "Paid · submitted", tone: "blue", time: "09:13" },
  { id: "compound", label: "The pharmacy compounds it", short: "Compound", status: "Compounding", tone: "amber" },
  { id: "track", label: "Track every mile", short: "Track", status: "Shipped", tone: "navy" },
  { id: "followup", label: "Follow-up handled", short: "Follow-up", status: "Delivered", tone: "green" },
];
const num = (index: number) => String(index + 1).padStart(2, "0");

// Per-state pharmacy counts and the pharmacy labels in the price table come from the coverage snapshot.
type CoverageState = { id: string; name: string; partners: string[] };
const coverageStates = (coverage.states as CoverageState[]).filter(state => state.id && state.partners.length > 0).sort((a, b) => a.name.localeCompare(b.name));
const texas = coverageStates.find(state => state.id === "TX") ?? coverageStates[0];
const texasShown = texas.partners.filter(name => name.startsWith("Pharmacy ")).slice(0, 5);
const texasMore = texas.partners.length - texasShown.length;

const catalog = ["NAD+ Injection", PRODUCT, "Glutathione", "Tri-Mix", "Testosterone Cypionate", "Nandrolone Decanoate"];

const nav: PineNavItem[] = [
  { label: "The need", href: "#need" },
  { label: "Ordering", href: "#find" },
  { label: "The pharmacy", href: "#compound" },
  { label: "Tracking", href: "#track" },
  { label: "FAQ", href: "#faq" },
];
const footer: PineFooterGroup[] = [
  { label: "The order", links: [{ label: "Spot the need", href: "#need" }, { label: "Find and choose", href: "#find" }, { label: "Sign and pay", href: "#sign" }, { label: "Who compounds it", href: "#compound" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Tracking", href: "#track" }, { label: "About", href: `${SITE}/about` }] },
  ...footerGroups.slice(2),
];

function Chip({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className="p5-chip" data-tone={tone}><i aria-hidden="true" />{children}</span>;
}

function Logo({ size = 18 }: { size?: number }) {
  return <img src={landingAsset("new_logo.svg")} width={size} height={Math.round(size * 0.81)} alt="" />;
}

/* ---------- Which stop is on screen; also writes the rail's fill as a CSS variable ---------- */

function useStop(rail: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.42;
      let index = 0, within = 0;
      stops.forEach((stop, i) => {
        const rect = document.getElementById(stop.id)?.getBoundingClientRect();
        if (rect && rect.top <= line) { index = i; within = Math.min(1, Math.max(0, (line - rect.top) / Math.max(1, rect.height))); }
      });
      rail.current?.style.setProperty("--p5-fill", String(Math.min(1, (index + within) / (stops.length - 1))));
      setActive(index);
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); if (frame) window.cancelAnimationFrame(frame); };
  }, [rail]);
  return active;
}

/* ---------- 1. Hero: the order ticket and the whole route in miniature ---------- */

function Hero({ reduced, pharmacy }: { reduced: boolean; pharmacy: string }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.2);
  const [step, setStep] = useState(() => (reduced ? stops.length - 1 : 0));
  const [paused, setPaused] = useState(false);
  const running = !reduced && !paused && onScreen;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % stops.length), step === stops.length - 1 ? 3600 : 1700);
    return () => window.clearTimeout(timer);
  }, [step, running]);
  const rows: [string, string, number][] = [
    ["Patient", `${PATIENT} · Texas`, 0],
    ["Pharmacy", `${pharmacy} · licensed in TX`, 2],
    ["Signed by", PRESCRIBER, 3],
    ["Paid by", CLINIC, 4],
    ["Shipping", "To the patient’s door · tracked", 6],
    ["Follow-up", "Delivered · refill reminder set", 7],
  ];
  const stop = stops[step];
  return <section id="hero" className="pin-hero p5-hero" aria-labelledby="p5-hero-title">
    <div ref={ref} className="pin-wrap">
      <div className="p5-hero-grid">
        <div className="p5-hero-copy">
          <p className="pin-hero-eyebrow">A compounded order, stop by stop</p>
          <h1 id="p5-hero-title">Follow one order, <span>end to end.</span></h1>
          <p className="pin-lede">ScriptLinkRx is the ordering platform clinics, med spas, men’s health practices and telehealth companies use to order compounded medications from 17 independently licensed pharmacies, with one login. Follow a single sample order from the moment the need appears to the refill.</p>
          <div className="pin-actions"><Btn href="?view=register">Get started</Btn><Btn tone="line" href="?view=request-demo">Request a demo</Btn></div>
          <p className="p5-illus"><b>Illustrative.</b> {ORDER}, the patient, the prescriber, the pharmacy labels and every time shown on this page are made up to tell the story.</p>
        </div>
        <div className="p5-hero-stage">
          <figure className="p5-ticket" aria-label={`Illustrative order ticket for ${ORDER}`}>
            <div className="p5-ticket-top"><span><Logo size={16} />Order ticket</span><b>{ORDER}</b></div>
            <div className="p5-ticket-main">
              <p className="p5-ticket-kind">503A · patient-specific</p>
              <p className="p5-ticket-product">{PRODUCT}</p>
              <p className="p5-ticket-status"><Chip tone={stop.tone}>{stop.status}</Chip><span>Stop {num(step)} of {num(stops.length - 1)}</span></p>
            </div>
            <dl className="p5-ticket-rows">{rows.map(([term, value, from]) => <div key={term} data-on={step >= from}>
              <dt>{term}</dt><dd>{step >= from ? <><Check size={13} strokeWidth={2.5} aria-hidden="true" />{value}</> : "Pending"}</dd>
            </div>)}</dl>
            <div className="p5-ticket-stub" aria-hidden="true"><i /><span>{ORDER} · TX · 503A</span></div>
          </figure>
        </div>
      </div>
      <div className="p5-mini">
        <div className="p5-mini-bar">
          <p><span className="pin-dot" aria-hidden="true" />The whole route, eight stops <em>Select a stop to jump to it</em></p>
          {!reduced && <button type="button" className="pin-how-toggle" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? "Play" : "Pause"}</button>}
        </div>
        <ol className="p5-mini-route" style={{ "--p5-step": step } as CSSProperties}>
          {stops.map((item, index) => <li key={item.id} data-state={index < step ? "done" : index === step ? "now" : "next"}>
            <a href={`#${item.id}`}><i>{index < step ? <Check size={13} strokeWidth={2.5} aria-hidden="true" /> : num(index)}</i><span>{item.short}</span><span className="pin-sr">: {item.label}</span></a>
          </li>)}
        </ol>
      </div>
    </div>
  </section>;
}

/* ---------- The rail: a sticky side column at >= 1041px, a sticky status bar below ---------- */

function Rail({ active, railRef }: { active: number; railRef: RefObject<HTMLElement | null> }) {
  const stop = stops[active];
  return <aside ref={railRef} className="p5-rail" aria-label={`Progress of sample order ${ORDER}`}>
    <div className="p5-rail-ticket">
      <p className="p5-rail-id"><Logo size={15} />{ORDER}</p>
      <p className="p5-rail-product">{PRODUCT}</p>
      <p className="p5-rail-who">{PATIENT} · TX · 503A</p>
      <p className="p5-rail-now">{num(active)}<span>/{num(stops.length - 1)}</span> {stop.label}</p>
      <p className="p5-rail-status" key={active}><Chip tone={stop.tone}>{stop.status}</Chip></p>
    </div>
    <ol className="p5-rail-stops">
      {stops.map((item, index) => <li key={item.id} data-state={index < active ? "done" : index === active ? "now" : "next"}>
        <a href={`#${item.id}`} aria-current={index === active ? "step" : undefined}><i>{index < active && <Check size={10} strokeWidth={3} aria-hidden="true" />}</i><small>{num(index)}</small><span>{item.label}</span></a>
      </li>)}
    </ol>
    <p className="p5-rail-note">Illustrative order</p>
    <span className="p5-rail-bar" aria-hidden="true"><i /></span>
  </aside>;
}

/* ---------- A stop: numbered tag with the order's status, heading, intro, then the visual ---------- */

function StopSection({ index, title, lede, layout = "stack", children }: { index: number; title: ReactNode; lede: ReactNode; layout?: "stack" | "split" | "flip" | "wide"; children: ReactNode }) {
  const stop = stops[index];
  return <section id={stop.id} className={`p5-stop p5-${stop.id}`} data-layout={layout} aria-labelledby={`p5-${stop.id}-title`}>
    <header className="p5-stop-head">
      <p className="p5-stop-tag"><b>{num(index)}</b><span>{stop.label}</span>{stop.time && <em>{stop.time}</em>}<Chip tone={stop.tone}>{stop.status}</Chip></p>
      <h2 id={`p5-${stop.id}-title`}>{title}</h2>
      <p className="p5-stop-lede">{lede}</p>
    </header>
    {children}
  </section>;
}

/* ---------- 2. Spot the need ---------- */

const needs = [
  { tag: "Formula", text: "A custom formula" },
  { tag: "Strength", text: "A strength you don’t stock", on: true },
  { tag: "Delivery method", text: "A different delivery method" },
];

function Need() {
  return <>
    <figure className="p5-chart" aria-label="Illustrative patient chart and clinic shelf">
      <div className="p5-chart-top"><span><Stethoscope size={15} strokeWidth={1.5} aria-hidden="true" />Chart · {PATIENT}</span><em>Texas</em></div>
      <div className="p5-shelf" aria-hidden="true">
        <p>Clinic shelf</p>
        <div className="p5-shelf-row">{Array.from({ length: 7 }, (_, index) => <i key={index} data-gap={index === 4}>{index === 4 && <em>Not on the shelf</em>}</i>)}</div>
        <div className="p5-shelf-board" />
      </div>
      <ul className="p5-needs">{needs.map(item => <li key={item.tag} data-on={!!item.on}>
        <span>{item.tag}</span><b>{item.text}</b>{item.on ? <em><Check size={12} strokeWidth={2.5} aria-hidden="true" />This order</em> : <em>Also common</em>}
      </li>)}</ul>
      <figcaption>The prescriber decides a compounded preparation is right for this one patient. Illustrative.</figcaption>
    </figure>
    <div className="p5-before">
      <p className="p5-before-title"><span>What the next step used to be</span>A different login, form and workflow for every pharmacy.</p>
      <ul>{comparison.map(row => <li key={row.label}>
        <span>{row.label}</span>
        <s><span className="pin-sr">The old way: </span>{row.before}</s>
        <b><span className="pin-sr">With ScriptLinkRx: </span>{row.after}</b>
      </li>)}</ul>
    </div>
  </>;
}

/* ---------- 3. Find it: the catalog narrowed to the patient's state ---------- */

function Find() {
  const [stateId, setStateId] = useState(texas.id);
  const state = coverageStates.find(item => item.id === stateId) ?? texas;
  const count = state.partners.length;
  return <figure className="p5-catalog" aria-label="Illustrative preview of the ScriptLinkRx catalog">
    <div className="p5-catalog-top"><span><Logo size={16} />ScriptLinkRx · Catalog</span><span className="p5-catalog-search" aria-hidden="true"><Search size={14} />Search 5,000+ product SKUs</span></div>
    <div className="p5-catalog-app">
      <div className="p5-catalog-side">
        <label htmlFor="p5-state">Patient’s state</label>
        <span className="pin-select"><select id="p5-state" value={stateId} onChange={event => setStateId(event.target.value)}>{coverageStates.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></span>
        <p className="p5-count" aria-live="polite"><b>{count}</b><span>{count === 1 ? "pharmacy" : "pharmacies"} licensed to ship to {state.name}</span></p>
        <div className="p5-count-dots" aria-hidden="true">{state.partners.map((name, index) => <i key={name} style={{ animationDelay: `${index * 35}ms` }} />)}</div>
        <p className="p5-catalog-hint">The story’s patient is in Texas. Change the state and the catalog narrows to the pharmacies licensed there.</p>
      </div>
      <div className="p5-catalog-main">
        <p className="p5-catalog-th"><span>Product</span><span>Type</span><span>Ships to {state.id}</span></p>
        <ul>{catalog.map(name => <li key={name} data-on={name === PRODUCT}>
          <span className="p5-vial" aria-hidden="true"><i /></span>
          <b>{name}</b>
          <span className="p5-tag">503A</span>
          <span className="p5-ok"><Check size={13} strokeWidth={2.5} aria-hidden="true" />Licensed</span>
          {name === PRODUCT && <em>Chosen <ArrowRight size={13} aria-hidden="true" /></em>}
        </li>)}</ul>
      </div>
    </div>
    <figcaption>Illustrative preview. Counts come from the pharmacies’ recorded state licenses.</figcaption>
  </figure>;
}

/* ---------- 4. Choose the pharmacy: prices in view before the order is placed (masked here) ---------- */

const maskWidths = [[18, 14], [22, 14], [18, 14], [26, 14], [22, 14]];

function Pharmacy({ pharmacy, onPick }: { pharmacy: string; onPick: (name: string) => void }) {
  return <figure className="p5-quotes" aria-label="Illustrative price comparison">
    <fieldset>
      <legend><span>{PRODUCT} · ships to Texas</span><em>Price before you order</em></legend>
      {texasShown.map((name, index) => <label key={name} className="p5-quote" data-on={name === pharmacy}>
        <input type="radio" name="p5-pharmacy" value={name} checked={name === pharmacy} onChange={() => onPick(name)} />
        <span className="p5-radio" aria-hidden="true" />
        <span className="p5-quote-name"><b>{name}</b><small>503A pharmacy · licensed in TX</small></span>
        <span className="p5-price"><span className="pin-sr">Price hidden in this preview</span><span aria-hidden="true">$<i style={{ width: maskWidths[index][0] }} />.<i style={{ width: maskWidths[index][1] }} /></span></span>
        <span className="p5-quote-pick">{name === pharmacy ? <><Check size={13} strokeWidth={2.5} aria-hidden="true" />Selected</> : "Select"}</span>
      </label>)}
      {texasMore > 0 && <p className="p5-quote-more">+ {texasMore} more licensed to ship to Texas</p>}
    </fieldset>
    <figcaption><Lock size={13} aria-hidden="true" />Prices are masked on this page. In your account each pharmacy’s price is shown before the order is placed. Pharmacy names here are placeholders.</figcaption>
  </figure>;
}

/* ---------- 5. Sign ---------- */

function Sign({ reduced, pharmacy }: { reduced: boolean; pharmacy: string }) {
  const [ref, onScreen] = useOnScreen<HTMLElement>(0.5);
  const [signed, setSigned] = useState(reduced);
  const seen = useRef(reduced);
  useEffect(() => { if (onScreen && !seen.current) { seen.current = true; setSigned(true); } }, [onScreen]);
  const rows = [["Patient", `${PATIENT} · Texas`], ["Medication", PRODUCT], ["Directions", "As written by the prescriber"], ["Reason to compound", "Documented by the prescriber"], ["Dispensing pharmacy", pharmacy]];
  return <>
    <figure ref={ref} className="p5-rx" aria-label="Illustrative prescription awaiting signature">
      <div className="p5-rx-sheet">
        <div className="p5-rx-top"><span className="p5-rx-mark" aria-hidden="true">Rx</span><p><b>Prescription · 503A</b><small>For one named patient · {ORDER}</small></p></div>
        <dl>{rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
        <div className="p5-rx-sign" data-signed={signed}>
          <svg viewBox="0 0 240 64" aria-hidden="true"><path pathLength={1} d="M8 44c10-18 20-34 26-30 7 5-14 40-8 42 8 2 18-30 28-30 7 0-4 22 4 22 9 0 12-20 22-20 8 0-2 18 6 18 10 0 14-24 26-26 8-1-6 28 6 26 12-2 18-18 30-20 10-2 20 8 34 4 12-3 22-10 48-12" /></svg>
          <p><span>{signed ? `${PRESCRIBER} · licensed prescriber` : "Awaiting the prescriber’s signature"}</span><em aria-live="polite">{signed ? "Signed 09:13" : "Not signed"}</em></p>
        </div>
        <button type="button" className="p5-rx-btn" onClick={() => setSigned(value => !value)}>{signed ? <><RefreshCw size={14} aria-hidden="true" />Clear signature</> : <><PenLine size={14} aria-hidden="true" />Sign prescription</>}</button>
      </div>
      <figcaption>Illustrative. Prescriber and patient are fictional.</figcaption>
    </figure>
    <ul className="p5-points">
      <li><b>The practice decides.</b> The clinical decision and the signature belong to a licensed prescriber, for one identified patient.</li>
      <li><b>ScriptLinkRx is not a prescriber.</b> It carries the signed order to the pharmacy the clinic chose.</li>
      <li><b>Controlled substances.</b> For prescribers with a DEA registration, the prescription is sent to the dispensing pharmacy from the prescriber’s own e-prescribing software. The order page names the pharmacy.</li>
    </ul>
  </>;
}

/* ---------- 6. Pay: two branches, one taken ---------- */

function Pay({ pharmacy }: { pharmacy: string }) {
  const [pay, setPay] = useState<"clinic" | "patient">("clinic");
  return <figure className="p5-fork" data-pay={pay} aria-label="Illustrative checkout with two ways to pay">
    <div className="p5-fork-node"><CreditCard size={16} strokeWidth={1.5} aria-hidden="true" /><span>Checkout · {ORDER}</span><em className="p5-price"><span className="pin-sr">Total hidden in this preview</span><span aria-hidden="true">$<i style={{ width: 22 }} />.<i style={{ width: 14 }} /></span></em></div>
    <div className="p5-fork-branches" role="group" aria-label="Who pays">
      <button type="button" className="p5-branch" aria-pressed={pay === "clinic"} onClick={() => setPay("clinic")}>
        <span className="p5-branch-tag">A · Clinic pays<em>{pay === "clinic" ? "Taken on this order" : "Not taken"}</em></span>
        <strong>The clinic pays the pharmacy’s price</strong>
        <span className="p5-branch-text">Pay as the clinic and bill the patient yourself.</span>
        <span className="p5-branch-mock"><Building2 size={15} strokeWidth={1.5} aria-hidden="true" /><span><b>{CLINIC}</b><small>Paid at checkout · receipt saved</small></span><Check size={14} strokeWidth={2.5} aria-hidden="true" /></span>
      </button>
      <button type="button" className="p5-branch" aria-pressed={pay === "patient"} onClick={() => setPay("patient")}>
        <span className="p5-branch-tag">B · Patient pays<em>{pay === "patient" ? "Taken on this order" : "Not taken"}</em></span>
        <strong>The patient gets a secure payment link</strong>
        <span className="p5-branch-text">Send the link and the patient pays for the order directly.</span>
        <span className="p5-branch-mock"><Link2 size={15} strokeWidth={1.5} aria-hidden="true" /><span><b>Secure payment link</b><small>Sent to {PATIENT}</small></span><Lock size={14} aria-hidden="true" /></span>
      </button>
    </div>
    <div className="p5-fork-node p5-fork-end" aria-live="polite"><Check size={16} strokeWidth={2.5} aria-hidden="true" /><span>Submitted to {pharmacy}</span><em>{pay === "clinic" ? "Paid by the clinic" : "Paid by the patient"}</em></div>
    <figcaption>Built and sent in under a minute. No paperwork, no faxes. Illustrative; select a branch to switch.</figcaption>
  </figure>;
}

/* ---------- 7. The pharmacy compounds it: the handoff ---------- */

const pharmacySteps = [
  { title: "Reviews", text: "A pharmacist reviews the prescription.", status: "Pharmacy review" },
  { title: "Compounds", text: "The preparation is compounded for the named patient.", status: "Compounding" },
  { title: "Dispenses", text: "The pharmacy dispenses and hands it to the carrier.", status: "Ready to ship" },
];

function Compound({ reduced, pharmacy }: { reduced: boolean; pharmacy: string }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.4);
  const [step, setStep] = useState(1);
  const [hover, setHover] = useState(false);
  const running = !reduced && onScreen && !hover;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % pharmacySteps.length), 2600);
    return () => window.clearTimeout(timer);
  }, [step, running]);
  return <>
    <div ref={ref} className="p5-handoff" onPointerEnter={event => { if (event.pointerType === "mouse") setHover(true); }} onPointerLeave={() => setHover(false)}>
      <div className="p5-hand-ours">
        <p className="p5-hand-tag">ScriptLinkRx</p>
        <p className="p5-hand-name"><Logo size={20} />Routes the order</p>
        <p className="p5-hand-text">Carries the signed order to the pharmacy and shows you its status. It does not compound, dispense or ship.</p>
      </div>
      <div className="p5-hand-line" aria-hidden="true"><span>Handoff</span>{!reduced && <i />}</div>
      <div className="p5-hand-theirs">
        <p className="p5-hand-tag">The pharmacy’s part<em>{pharmacySteps[step].status}</em></p>
        <p className="p5-hand-name"><FlaskConical size={20} strokeWidth={1.5} aria-hidden="true" />{pharmacy}<small>Independently licensed 503A pharmacy · licensed in Texas</small></p>
        <ol>{pharmacySteps.map((item, index) => <li key={item.title} data-state={index < step ? "done" : index === step ? "now" : "next"}>
          <button type="button" aria-pressed={index === step} onClick={() => setStep(index)}><i>{index < step ? <Check size={12} strokeWidth={3} aria-hidden="true" /> : index + 1}</i><b>{item.title}</b><span>{item.text}</span></button>
        </li>)}</ol>
      </div>
    </div>
    <div className="p5-lanes">
      {parties.map((party, index) => <div key={party.name} data-now={index === 2}>
        <p>{party.icon ? <party.icon size={16} strokeWidth={1.5} aria-hidden="true" /> : <Logo size={16} />}{party.name}{index === 2 && <em>This stop</em>}</p>
        <ul>{duties.filter(([, owner]) => owner === index).map(([duty]) => <li key={duty}>{duty}</li>)}</ul>
      </div>)}
    </div>
    <p className="p5-legal">ScriptLinkRx is not a pharmacy. Each partner pharmacy is responsible for its own compliance. Compounded medications are not FDA-approved. The pharmacy label is a placeholder.</p>
  </>;
}

/* ---------- 8. Track every mile ---------- */

function Track({ reduced, pharmacy }: { reduced: boolean; pharmacy: string }) {
  const [dest, setDest] = useState<"patient" | "clinic">("patient");
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  return <figure className="p5-tracker" aria-label="Illustrative shipment tracking">
    <div className="p5-track-side">
      <p className="p5-track-id">{ORDER} · tracking</p>
      <ol>{stages.map((stage, index) => <li key={stage} data-state={index < 3 ? "done" : index === 3 ? "now" : "next"}><i>{index <= 3 && <Check size={10} strokeWidth={3} aria-hidden="true" />}</i>{stage}{index === 3 && <em>Live</em>}</li>)}</ol>
      <div className="p5-seg" role="group" aria-label="Ships to">
        <span>Ships to</span>
        <button type="button" aria-pressed={dest === "patient"} onClick={() => setDest("patient")}><Home size={14} strokeWidth={1.5} aria-hidden="true" />Patient’s door</button>
        <button type="button" aria-pressed={dest === "clinic"} onClick={() => setDest("clinic")}><Building2 size={14} strokeWidth={1.5} aria-hidden="true" />The clinic</button>
      </div>
    </div>
    <div ref={ref} className="p5-map" data-dest={dest} data-run={onScreen && !reduced}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className="p5-map-base" d="M16 50H64" />
        <path className="p5-map-leg" data-leg="clinic" d="M64 50V22H84" />
        <path className="p5-map-leg" data-leg="patient" d="M64 50V78H84" />
      </svg>
      <span className="p5-map-node" style={{ left: "16%", top: "50%" }}><i><FlaskConical size={16} strokeWidth={1.5} aria-hidden="true" /></i><b>{pharmacy}</b><small>Shipped by the pharmacy</small></span>
      <span className="p5-map-node" data-end="clinic" style={{ left: "84%", top: "22%" }}><i><Building2 size={16} strokeWidth={1.5} aria-hidden="true" /></i><b>{CLINIC}</b><small>The clinic</small></span>
      <span className="p5-map-node" data-end="patient" style={{ left: "84%", top: "78%" }}><i><Home size={16} strokeWidth={1.5} aria-hidden="true" /></i><b>{PATIENT}</b><small>Patient’s door</small></span>
      <span className="p5-map-truck" key={dest} aria-hidden="true"><Truck size={14} strokeWidth={1.75} /><em>In transit</em></span>
      <p className="p5-map-note" aria-live="polite">To {dest === "patient" ? "the patient’s door" : "the clinic"} · live on your dashboard</p>
    </div>
    <figcaption>Illustrative. Schematic route, not a map.</figcaption>
  </figure>;
}

/* ---------- 9. Follow-up handled ---------- */

const records: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ScrollText, title: "Directions", text: "The directions for use, as the prescriber wrote them." },
  { icon: FlaskConical, title: "Reason to compound", text: "Why a compounded preparation was needed for this patient." },
  { icon: NotebookPen, title: "Clinical notes", text: "The notes the practice attached to the order." },
  { icon: FileText, title: "Rx record", text: "The signed prescription: prescriber, patient, product and pharmacy." },
  { icon: Receipt, title: "Receipt", text: "Who paid and how: the clinic at checkout, or the patient by secure link." },
  { icon: History, title: "Order history", text: "Every status from submitted to delivered, and each refill after it." },
];

function FollowUp() {
  const [open, setOpen] = useState(3);
  const record = records[open];
  return <div className="p5-follow">
    <div className="p5-notes">
      <p className="p5-notes-label">Sent automatically</p>
      <div className="p5-note" data-tone="green"><span><PackageCheck size={18} strokeWidth={1.5} aria-hidden="true" /></span><p><b>Delivery confirmation</b>{ORDER} was delivered. The order closes as Delivered in your list.</p></div>
      <div className="p5-note"><span><Bell size={18} strokeWidth={1.5} aria-hidden="true" /></span><p><b>Refill reminder</b>A reminder goes out when the refill is due. The refill runs from the same patient record.</p></div>
      <a className="pin-arrow-link" href="#hero">Follow the refill from the top <ArrowRight size={16} aria-hidden="true" /></a>
    </div>
    <figure className="p5-records" aria-label="Illustrative records kept for the order">
      <div className="p5-records-top"><span>Records · {PATIENT}</span><em>{ORDER}</em></div>
      <div className="p5-records-body">
        <ul role="group" aria-label="Records kept">{records.map((item, index) => <li key={item.title}>
          <button type="button" aria-pressed={index === open} onClick={() => setOpen(index)}><item.icon size={15} strokeWidth={1.5} aria-hidden="true" />{item.title}</button>
        </li>)}</ul>
        <div className="p5-doc" aria-live="polite" key={open}>
          <p className="p5-doc-tag"><record.icon size={14} strokeWidth={1.5} aria-hidden="true" />{record.title}</p>
          <p className="p5-doc-text">{record.text}</p>
          <div className="p5-doc-lines" aria-hidden="true"><i /><i /><i /><i /></div>
          <p className="p5-doc-foot">Kept per patient and per business</p>
        </div>
      </div>
      <figcaption>Retained for audit and board inquiries. Illustrative preview.</figcaption>
    </figure>
  </div>;
}

/* ---------- 10. Now do it for every patient ---------- */

const closingFaqs = [faqs[0], faqs[1], faqs[2], faqs[6], faqs[7]];

function Closing({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.2);
  return <section id="cta" className="pin-sec p5-cta" aria-labelledby="p5-cta-title">
    <div className="pin-wrap">
      <div className="p5-cta-head">
        <div>
          <p className="pin-hero-eyebrow">The same route, every time</p>
          <h2 id="p5-cta-title">Now do it for every patient.</h2>
        </div>
        <div>
          <p>One login, one workflow, the same eight stops: whichever of the 17 partner pharmacies fills the order, and whatever your practice treats.</p>
          <div className="pin-actions"><Btn href="?view=register">Get started</Btn><Btn tone="line" href="?view=request-demo">Request a demo</Btn></div>
        </div>
      </div>
      <div ref={ref} className="p5-fan" data-run={onScreen && !reduced}>
        <ul className="p5-fan-rows">{specialties.map((item, row) => <li key={item.title}>
          <a href={item.href}><span>{item.title}</span><ArrowUpRight size={15} aria-hidden="true" /></a>
          <span className="p5-fan-line" aria-hidden="true" style={{ "--p5-row": row } as CSSProperties}>{stops.map(stop => <i key={stop.id} />)}<b /></span>
        </li>)}</ul>
        <div className="p5-fan-net">
          <p><b>17</b> partner pharmacies behind one login</p>
          <ul aria-hidden="true">{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /></li>)}<li className="p5-fan-more">+ {17 - logos.length} more partner pharmacies</li></ul>
          <a className="pin-arrow-link" href="?view=sales-catalog">View the catalog <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <dl className="pin-stats">{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
      <div id="faq" className="pin-faq p5-faq">
        <div className="pin-faq-side">
          <p className="pin-eyebrow">Before you start</p>
          <h3 className="p5-faq-title">Short answers</h3>
          <p>Something else? Write to <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a> or <a href="?view=login">log in</a> if you already have an account.</p>
          <img className="p5-legit" src={landingAsset("legit_script_certified.png")} width="66" height="72" alt="LegitScript certified" loading="lazy" />
        </div>
        <FaqList items={closingFaqs} idPrefix="p5-faq" />
      </div>
    </div>
  </section>;
}

/* ---------- Page ---------- */

export function Pine5Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const rail = useRef<HTMLElement>(null);
  const active = useStop(rail);
  const [pharmacy, setPharmacy] = useState(texasShown[1] ?? texasShown[0] ?? "Partner pharmacy");
  return <PineconeShell version={version} onVersionChange={onVersionChange} nav={nav} footer={footer}>
    <Hero reduced={reduced} pharmacy={pharmacy} />

    <div className="p5-journey">
      <div className="pin-wrap p5-journey-grid">
        <Rail active={active} railRef={rail} />
        <div className="p5-stops">
          <StopSection index={0} layout="split" title={<>A patient needs something <span>you can’t stock.</span></>} lede="A custom formula, a strength or a delivery method that isn’t on the clinic’s shelf. The prescriber decides a compounded preparation is the answer. That is where every order starts.">
            <Need />
          </StopSection>
          <StopSection index={1} title={<>The catalog already knows <span>the patient’s state.</span></>} lede="Pick the patient and the catalog only shows products from pharmacies licensed to ship there. No calling around to ask who can fill it.">
            <Find />
          </StopSection>
          <StopSection index={2} layout="wide" title={<>Every pharmacy’s price, <span>before you order.</span></>} lede="Each licensed pharmacy that offers the product is listed with its own price. The clinic picks one with the number in view.">
            <Pharmacy pharmacy={pharmacy} onPick={setPharmacy} />
          </StopSection>
          <StopSection index={3} layout="flip" title={<>A licensed prescriber signs <span>for the named patient.</span></>} lede="This is a 503A order: one prescription, one identified patient. Directions and the reason to compound travel with it.">
            <Sign reduced={reduced} pharmacy={pharmacy} />
          </StopSection>
          <StopSection index={4} title={<>The clinic pays, or the patient <span>gets a secure link.</span></>} lede="Two ways through checkout. Either one sends the order on its way.">
            <Pay pharmacy={pharmacy} />
          </StopSection>
          <StopSection index={5} title={<>Now it’s the pharmacy’s. <span>Not ours.</span></>} lede="The order is with an independently licensed pharmacy. Its pharmacists review the prescription, then compound and dispense it. ScriptLinkRx does none of that.">
            <Compound reduced={reduced} pharmacy={pharmacy} />
          </StopSection>
          <StopSection index={6} layout="wide" title={<>Shipped, with live tracking <span>the whole way.</span></>} lede="The pharmacy ships to the clinic or straight to the patient’s door. The status sits in the same list as every other order.">
            <Track reduced={reduced} pharmacy={pharmacy} />
          </StopSection>
          <StopSection index={7} title={<>Delivered, reminded <span>and on the record.</span></>} lede="Delivery confirmations and refill reminders go out on their own. What the order leaves behind is kept with the patient.">
            <FollowUp />
          </StopSection>
        </div>
      </div>
    </div>

    <Closing reduced={reduced} />
  </PineconeShell>;
}
