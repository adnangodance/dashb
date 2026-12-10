import { useEffect, useState, type ReactNode } from "react";
import { Activity, ArrowRight, ArrowUpRight, Ban, Check, ChevronDown, ClipboardList, CreditCard, FileText, FlaskConical, FolderLock, History, Lock, MessageSquareText, NotebookPen, Pause, Play, Receipt, ScrollText, Smartphone, Sparkles, Stethoscope, Video, type LucideIcon } from "lucide-react";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { type LandingVersion } from "./LandingVersions";
import { Btn, FaqList, PineconeShell, SITE, comparison, duties, faqs, logos, orders, parties, sourcingGuides, specialties, start, steps, useOnScreen, useReducedMotion, type PineFooterGroup, type PineNavItem } from "./PineconeKit";
import "./LandingPine6.css";

/* Version 60.6, "Answers first": a Pinecone-style variant that reads like product documentation. Every
   section is a question a clinic owner asks (Q1 to Q10), answered in one bold sentence, shown with one
   visual and closed with an "In short" line. A sticky question index follows the reader on desktop; on
   phones it becomes a jump menu. Shared parts come from PineconeKit.tsx; classes here are prefixed p6-
   (LandingPine6.css). Patients, prescribers and orders in the mock-ups are fictional. */

const questions = [
  { id: "hero", q: "What is ScriptLinkRx?" },
  { id: "who", q: "Who is it for?" },
  { id: "catalog", q: "What can I order?" },
  { id: "coverage", q: "Where can it ship?" },
  { id: "order", q: "How does an order work?" },
  { id: "pay", q: "Who pays, and how?" },
  { id: "roles", q: "Who is responsible for what?" },
  { id: "sourcing", q: "What is the difference between 503A and 503B?" },
  { id: "records", q: "What do I keep for an audit?" },
  { id: "cta", q: "How do I start?" },
];

const nav: PineNavItem[] = [
  { label: "Who it’s for", href: "#who" },
  { label: "Catalog", href: "#catalog" },
  { label: "Coverage", href: "#coverage" },
  { label: "Ordering", href: "#order" },
  { label: "503A & 503B", href: "#sourcing" },
];

const footer: PineFooterGroup[] = [
  { label: "Platform", links: [{ label: "How an order works", href: "#order" }, { label: "What you can order", href: "#catalog" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Who does what", href: "#roles" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

/* ---------- Question index: which section is being read ---------- */

function useCurrentQuestion() {
  const [current, setCurrent] = useState("hero");
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let id = "hero";
      for (const item of questions) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= 150) id = item.id;
      }
      setCurrent(id);
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (frame) window.cancelAnimationFrame(frame); };
  }, []);
  return current;
}

function jumpTo(id: string) {
  const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (id === "hero") window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "instant" });
  else document.getElementById(id)?.scrollIntoView({ behavior: smooth ? "smooth" : "instant" });
}

function QuestionIndex({ current }: { current: string }) {
  const at = Math.max(0, questions.findIndex(item => item.id === current));
  return <>
    <aside className="p6-index">
      <nav aria-label="Questions on this page">
        <p className="p6-index-title"><span>Questions</span><b>{String(at + 1).padStart(2, "0")} / {questions.length}</b></p>
        <ol>{questions.map((item, index) => <li key={item.id}>
          <a href={`#${item.id}`} aria-current={item.id === current ? "true" : undefined} data-done={index < at}><i>Q{index + 1}</i><span>{item.q}</span></a>
        </li>)}</ol>
        <div className="p6-index-foot"><a className="pin-arrow-link" href="?view=request-demo">Ask it on a demo <ArrowRight size={15} aria-hidden="true" /></a></div>
      </nav>
    </aside>
    <div className="p6-jump">
      <label htmlFor="p6-jump-select">Jump to</label>
      <span className="pin-select">
        <select id="p6-jump-select" value={current} onChange={event => jumpTo(event.target.value)}>{questions.map((item, index) => <option key={item.id} value={item.id}>Q{index + 1} · {item.q}</option>)}</select>
        <ChevronDown size={16} aria-hidden="true" />
      </span>
    </div>
  </>;
}

/* One question: number, the question as the heading, the answer in bold, the visual, "In short". */
function Q({ n, layout = "stack", answer, note, short, children }: { n: number; layout?: "stack" | "split"; answer: ReactNode; note?: ReactNode; short: ReactNode; children: ReactNode }) {
  const item = questions[n - 1];
  return <section id={item.id} className={`p6-q p6-q-${layout} p6-at-${item.id}`} aria-labelledby={`p6-h-${item.id}`}>
    <header className="p6-q-head">
      <h2 id={`p6-h-${item.id}`}><i>Q{n}</i>{item.q}</h2>
      <p className="p6-answer">{answer}</p>
      {note && <p className="p6-note">{note}</p>}
    </header>
    {children}
    <p className="p6-short"><b>In short</b><span>{short}</span></p>
  </section>;
}

/* ---------- Q1: your practice, one login, 17 pharmacies ---------- */

const pharmacyCells = Array.from({ length: 17 }, (_, index) => logos[index] ?? null);

function LoginDiagram({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>(0.3);
  const [lit, setLit] = useState(4);
  const run = active && !reduced;
  useEffect(() => {
    if (!run) return;
    const timer = window.setInterval(() => setLit(current => (current + 5) % 17), 1800);
    return () => window.clearInterval(timer);
  }, [run]);
  return <figure ref={ref} className="p6-diagram" data-run={run} aria-label="Diagram: your practice signs in once to ScriptLinkRx and reaches 17 partner pharmacies.">
    <div className="p6-diagram-flow">
      <div className="p6-node">
        <span className="pin-icon-box"><Stethoscope size={20} strokeWidth={1.25} aria-hidden="true" /></span>
        <strong>Your practice</strong>
        <small>Decides, prescribes, signs</small>
      </div>
      <span className="p6-wire" aria-hidden="true"><i /></span>
      <div className="p6-login">
        <p><img src={landingAsset("new_logo.svg")} width="18" height="15" alt="" />ScriptLinkRx</p>
        <span className="p6-field">clinic@example.com</span>
        <span className="p6-field" aria-hidden="true">••••••••••</span>
        <span className="p6-login-button">One login</span>
        <small>1 catalog · 1 workflow</small>
      </div>
      <span className="p6-wire p6-wire-fan" aria-hidden="true"><i key={lit} /></span>
      <div className="p6-pharmacies">
        <p className="pin-mono">17 partner pharmacies</p>
        <ul>
          {pharmacyCells.map((item, index) => <li key={index} data-on={index === lit}>{item ? <img src={item.image} alt="" loading="lazy" /> : <FlaskConical size={15} strokeWidth={1.5} aria-hidden="true" />}</li>)}
          <li className="p6-pharmacies-count" aria-hidden="true">17</li>
        </ul>
        <small>503A pharmacies and 503B facilities, each independently licensed</small>
      </div>
    </div>
    <figcaption>Schematic. Not every partner logo is shown.</figcaption>
  </figure>;
}

function Hero({ reduced }: { reduced: boolean }) {
  return <section id="hero" className="p6-hero" aria-labelledby="p6-h-hero">
    <div className="pin-wrap">
      <div className="p6-hero-grid">
        <div className="p6-hero-copy">
          <p className="p6-hero-q"><i>Q1</i>What is ScriptLinkRx?</p>
          <h1 id="p6-h-hero">One login for ordering compounded medications from <em>17 licensed pharmacies.</em></h1>
          <p className="pin-lede">ScriptLinkRx is a compounding medications ordering platform. Your practice uses one account to order from independently licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities. It is not a pharmacy and not a prescriber.</p>
          <div className="pin-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="line">Request a demo</Btn></div>
          <p className="p6-hero-cert"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><span>Nine more questions answered below, in the order clinic owners ask them.</span></p>
        </div>
        <LoginDiagram reduced={reduced} />
      </div>
      <div className="p6-replace">
        <p className="pin-mono">What it replaces</p>
        <dl>{comparison.map(row => <div key={row.label}>
          <dt>{row.label}</dt>
          <dd><s>{row.before}</s><ArrowRight size={14} aria-hidden="true" /><span className="pin-sr">becomes</span><b>{row.after}</b></dd>
        </div>)}</dl>
      </div>
      <p className="p6-short"><b>In short</b><span>The same 17 pharmacies, without 17 logins and 17 workflows.</span></p>
    </div>
  </section>;
}

/* ---------- Q2: who it is for ---------- */

const audiences: { icon: LucideIcon; name: string; text: string; href?: string }[] = [
  { icon: Stethoscope, name: "Clinics", text: "Patient prescriptions, shipped to the clinic or straight to the patient." },
  { icon: Sparkles, name: "Med spas", text: "Office-use stock for in-office administration, plus patient prescriptions.", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
  { icon: Activity, name: "Men’s health practices", text: "Hormone therapy and sexual health preparations, patient by patient." },
  { icon: Video, name: "Telehealth companies", text: "A catalog filtered to each patient’s state, shipped to the patient’s address.", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
];
const needs = ["A licensed prescriber who signs", "Your business details", "Patients in the 50 states or DC"];

function Audiences() {
  return <div className="p6-aud">
    <ul className="p6-aud-row">{audiences.map((item, index) => <li key={item.name}>
      <span className="pin-mono">{String(index + 1).padStart(2, "0")}</span>
      <span className="pin-icon-box"><item.icon size={20} strokeWidth={1.25} aria-hidden="true" /></span>
      <h3>{item.name}</h3>
      <p>{item.text}</p>
      {item.href && <a href={item.href}>Guide <ArrowUpRight size={14} aria-hidden="true" /></a>}
    </li>)}</ul>
    <div className="p6-aud-bus" aria-hidden="true"><i /><i /><i /><i /></div>
    <div className="p6-aud-account">
      <p><img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" /><strong>One ScriptLinkRx account</strong><small>The same catalog, order form and tracking for all four.</small></p>
      <ul aria-label="What every account needs">{needs.map(item => <li key={item}><Check size={13} strokeWidth={2.5} aria-hidden="true" />{item}</li>)}</ul>
    </div>
  </div>;
}

/* ---------- Q3: what can I order ---------- */

const catalog: Record<string, { forms: string[]; rows: string[] }> = {
  "Hormone Therapy": { forms: ["Injectable", "Topical", "Oral"], rows: ["Testosterone Cypionate", "Nandrolone Decanoate"] },
  "Weight Management": { forms: ["Patient-specific"], rows: [] },
  "Sexual Health": { forms: ["Injectable"], rows: ["Tri-Mix"] },
  "Hair & Skin": { forms: ["Topical", "Oral"], rows: [] },
  "General Health & Wellness": { forms: ["Injectable", "Topical", "Oral"], rows: ["NAD+ Injection", "Glutathione", "Sermorelin"] },
};

function CatalogMock() {
  const [pick, setPick] = useState(0);
  const item = specialties[pick];
  const entry = catalog[item.title];
  return <figure className="p6-cat" aria-label="Illustrative preview of the catalog, filtered by specialty">
    <div className="p6-cat-bar"><span><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />Catalog</span><em>Patient state · Texas</em><b>5,000+ SKUs</b></div>
    <div className="p6-cat-body">
      <div className="p6-cat-side" role="group" aria-label="Specialty">
        {specialties.map((specialty, index) => <button key={specialty.title} type="button" aria-pressed={index === pick} onClick={() => setPick(index)}>
          <img src={landingAsset(specialty.image)} alt="" loading="lazy" /><span>{specialty.title}</span>
        </button>)}
      </div>
      <div className="p6-cat-main" aria-live="polite">
        <div className="p6-cat-head">
          <div><h3>{item.title}</h3><p>{item.text}</p></div>
          <ul aria-label="Dosage forms">{entry.forms.map(form => <li key={form}>{form}</li>)}</ul>
        </div>
        <div className="p6-cat-row p6-cat-th" aria-hidden="true"><span>Product</span><span>Form</span><span>Type</span><span>Price</span></div>
        {entry.rows.length ? <ul className="p6-cat-list">{entry.rows.map(name => <li key={name} className="p6-cat-row">
          <span><b>{name}</b></span><span>As listed</span><span className="pin-kind">503A</span><span className="p6-price"><Lock size={12} aria-hidden="true" />Shown per pharmacy</span>
        </li>)}</ul> : <p className="p6-cat-empty">No sample rows are shown for this specialty here. The catalog lists what partner pharmacies licensed in the patient’s state offer.</p>}
        <a className="pin-arrow-link" href="?view=sales-catalog">Browse the catalog <ArrowRight size={15} aria-hidden="true" /></a>
      </div>
    </div>
    <figcaption>Illustrative preview with sample rows. No prices are shown on this page; in the catalog, each pharmacy’s price is shown before the order is placed.</figcaption>
  </figure>;
}

/* ---------- Q4: where can it ship (state lookup, computed from coverage-map.json) ---------- */

const TILES: [string, number, number][] = [
  ["AK", 1, 1], ["ME", 11, 1],
  ["WI", 6, 2], ["VT", 10, 2], ["NH", 11, 2],
  ["WA", 1, 3], ["ID", 2, 3], ["MT", 3, 3], ["ND", 4, 3], ["MN", 5, 3], ["IL", 6, 3], ["MI", 7, 3], ["NY", 9, 3], ["MA", 10, 3],
  ["OR", 1, 4], ["NV", 2, 4], ["WY", 3, 4], ["SD", 4, 4], ["IA", 5, 4], ["IN", 6, 4], ["OH", 7, 4], ["PA", 8, 4], ["NJ", 9, 4], ["CT", 10, 4], ["RI", 11, 4],
  ["CA", 1, 5], ["UT", 2, 5], ["CO", 3, 5], ["NE", 4, 5], ["MO", 5, 5], ["KY", 6, 5], ["WV", 7, 5], ["VA", 8, 5], ["MD", 9, 5], ["DE", 10, 5],
  ["AZ", 2, 6], ["NM", 3, 6], ["KS", 4, 6], ["AR", 5, 6], ["TN", 6, 6], ["NC", 7, 6], ["SC", 8, 6],
  ["OK", 4, 7], ["LA", 5, 7], ["MS", 6, 7], ["AL", 7, 7], ["GA", 8, 7],
  ["HI", 1, 8], ["TX", 4, 8], ["FL", 9, 8],
];
const stateInfo = new Map((coverage.states as { id: string; name: string; partners: string[] }[]).filter(state => state.id).map(state => [state.id, { name: state.name, count: state.partners.length }]));
const stateList = [...stateInfo.entries()].map(([id, value]) => ({ id, ...value })).sort((a, b) => a.name.localeCompare(b.name));
const level = (count: number) => (count >= 14 ? 3 : count >= 10 ? 2 : 1);

function StateLookup() {
  const [pick, setPick] = useState("TX");
  const state = stateInfo.get(pick) ?? { name: pick, count: 0 };
  return <div className="p6-cov">
    <div className="p6-cov-panel">
      <label className="pin-mono" htmlFor="p6-state">Patient’s state</label>
      <span className="pin-select"><select id="p6-state" value={pick} onChange={event => setPick(event.target.value)}>{stateList.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select><ChevronDown size={18} aria-hidden="true" /></span>
      <div className="p6-cov-result" aria-live="polite">
        <p className="p6-cov-count"><b key={pick}>{state.count}</b><span>partner pharmacies licensed to ship to {state.name}</span></p>
        <p>Pick a patient in {state.name} and the catalog only shows products from those pharmacies, each with its price.</p>
      </div>
      <ul className="p6-cov-legend" aria-label="Legend"><li><i data-level="1" />Fewer</li><li><i data-level="2" /></li><li><i data-level="3" />More pharmacies</li></ul>
    </div>
    <div className="p6-cov-map" role="group" aria-label="Pick a state">
      {TILES.map(([id, column, row]) => {
        const info = stateInfo.get(id);
        return <button key={id} type="button" style={{ gridColumn: column, gridRow: row }} data-level={level(info?.count ?? 0)} aria-pressed={id === pick} aria-label={`${info?.name ?? id}: ${info?.count ?? 0} partner pharmacies`} onClick={() => setPick(id)}>{id}</button>;
      })}
    </div>
    <p className="pin-note">Counts are computed from the states each partner pharmacy has recorded a license in. The District of Columbia is covered too, but is not in this lookup’s data.</p>
  </div>;
}

/* ---------- Q5: how an order works (five steps, one order ticket) ---------- */

const ticketStatus = ["Draft", "Submitted", "Compounding", "Shipped", "Delivered"];
const ticketLog: { step: number; icon: LucideIcon; text: string; tag?: string }[] = [
  { step: 0, icon: NotebookPen, text: "Need identified for Example Patient A, as determined by the prescriber." },
  { step: 1, icon: ClipboardList, text: "Order built: prescriber, patient and product.", tag: "Under a minute" },
  { step: 1, icon: Check, text: "Signed by Dr. Example Prescriber and sent. No paperwork, no faxes." },
  { step: 2, icon: FlaskConical, text: "Routed to a partner pharmacy licensed in Texas, which reviews, compounds and dispenses it." },
  { step: 3, icon: ArrowRight, text: "Shipped to the patient. Live tracking is on your dashboard." },
  { step: 4, icon: MessageSquareText, text: "Delivery confirmation sent. Refill reminder scheduled." },
];

function OrderSteps({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.35);
  const [step, setStep] = useState(() => (reduced ? steps.length - 1 : 0));
  const [paused, setPaused] = useState(false);
  const running = !reduced && !paused && onScreen;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % steps.length), step === steps.length - 1 ? 4200 : 2800);
    return () => window.clearTimeout(timer);
  }, [step, running]);
  return <div ref={ref} className="p6-steps">
    <ol className="p6-steps-list">{steps.map((item, index) => <li key={item.title}>
      <button type="button" aria-pressed={index === step} data-done={index < step} onClick={() => { setStep(index); setPaused(true); }}>
        <i>{index < step ? <Check size={13} strokeWidth={2.5} aria-hidden="true" /> : index + 1}</i>
        <span><b>{item.title}</b><small>{item.text}</small></span>
      </button>
    </li>)}</ol>
    <figure className="p6-ticket" aria-label="Illustrative order, followed through the five steps">
      <div className="p6-ticket-top">
        <p className="pin-mono">SL-1048 · 503A</p>
        {!reduced && <button type="button" className="pin-how-toggle" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? "Play" : "Pause"}</button>}
      </div>
      <div className="p6-ticket-head">
        <div><strong>Sermorelin</strong><small>Example Patient A · Texas</small></div>
        <span className="p6-status" data-step={step} aria-live="polite">{ticketStatus[step]}</span>
      </div>
      <div className="p6-ticket-bar" aria-hidden="true">{steps.map((item, index) => <i key={item.title} data-on={index <= step} />)}</div>
      <ul className="p6-ticket-log">{ticketLog.map(entry => <li key={entry.text} data-state={entry.step < step ? "done" : entry.step === step ? "now" : "next"}>
        <i><entry.icon size={13} strokeWidth={2} aria-hidden="true" /></i>
        <span><em>Step {entry.step + 1}</em>{entry.text}{entry.tag && <b>{entry.tag}</b>}</span>
      </li>)}</ul>
      <figcaption>Illustrative order. Patient and prescriber are fictional.</figcaption>
    </figure>
  </div>;
}

/* ---------- Q6: who pays, and how ---------- */

const offers = logos.slice(0, 3);

function Checkout() {
  const [pharmacy, setPharmacy] = useState(0);
  const [payer, setPayer] = useState<"clinic" | "patient">("clinic");
  return <figure className="p6-pay" aria-label="Illustrative checkout: choose a pharmacy, then who pays">
    <div className="p6-pay-card">
      <p className="pin-mono">Checkout · NAD+ Injection</p>
      <small>For Example Patient B</small>
      <fieldset>
        <legend>1 · Choose a pharmacy</legend>
        {offers.map((item, index) => <label key={item.name} data-on={index === pharmacy}>
          <input type="radio" name="p6-pharmacy" checked={index === pharmacy} onChange={() => setPharmacy(index)} />
          <img src={item.image} alt="" loading="lazy" /><span>{item.name}</span><em><Lock size={12} aria-hidden="true" />Its price, shown here</em>
        </label>)}
      </fieldset>
      <fieldset>
        <legend>2 · Who pays?</legend>
        <div className="p6-pay-toggle">
          <label data-on={payer === "clinic"}><input type="radio" name="p6-payer" checked={payer === "clinic"} onChange={() => setPayer("clinic")} /><CreditCard size={16} strokeWidth={1.5} aria-hidden="true" />The clinic</label>
          <label data-on={payer === "patient"}><input type="radio" name="p6-payer" checked={payer === "patient"} onChange={() => setPayer("patient")} /><Smartphone size={16} strokeWidth={1.5} aria-hidden="true" />The patient</label>
        </div>
      </fieldset>
    </div>
    <div className="p6-pay-out" aria-live="polite">
      {payer === "clinic" ? <div key="clinic" className="p6-pay-clinic">
        <p className="pin-chip">{"{clinic-pay}"}</p>
        <dl>
          <div><dt>Pays</dt><dd>Example Clinic</dd></div>
          <div><dt>Pharmacy</dt><dd>{offers[pharmacy].name}</dd></div>
          <div><dt>Patient</dt><dd>You bill the patient yourself</dd></div>
          <div><dt>Receipt</dt><dd>Retained on the order</dd></div>
        </dl>
      </div> : <div key="patient" className="p6-pay-phone">
        <p className="pin-chip">{"{patient-pay}"}</p>
        <div className="p6-phone">
          <span className="p6-phone-from">Example Clinic</span>
          <p>Your prescription from {offers[pharmacy].name} is ready for payment.</p>
          <span className="p6-phone-pay"><Lock size={13} aria-hidden="true" />Secure payment link</span>
        </div>
        <small>The patient pays through the link; the receipt is retained on the order.</small>
      </div>}
    </div>
    <figcaption>Illustrative checkout. No prices are shown on this page.</figcaption>
  </figure>;
}

/* ---------- Q7: who is responsible for what ---------- */

const never = ["Compound", "Dispense", "Ship", "Prescribe"];

function Roles() {
  const [focus, setFocus] = useState<number | null>(null);
  return <div className="p6-roles">
    <div className="p6-roles-filter" role="group" aria-label="Highlight one party">
      <span className="pin-mono">Show duties of</span>
      <button type="button" aria-pressed={focus === null} onClick={() => setFocus(null)}>Everyone</button>
      {parties.map((party, index) => <button key={party.name} type="button" aria-pressed={focus === index} onClick={() => setFocus(index)}>{party.name}</button>)}
    </div>
    <div className="pin-matrix-frame">
      <table className="pin-matrix" data-focus={focus ?? "all"}>
        <caption className="pin-sr">Who does what: your practice, ScriptLinkRx and partner pharmacies</caption>
        <thead><tr>
          <th scope="col">Responsibility</th>
          {parties.map(party => <th key={party.name} scope="col"><span className="pin-matrix-icon">{party.icon ? <party.icon size={17} strokeWidth={1.5} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="18" height="15" alt="" />}</span><span className="pin-long">{party.name}</span><span className="pin-short" aria-hidden="true">{party.short}</span></th>)}
        </tr></thead>
        <tbody>{duties.map(([duty, owner]) => <tr key={duty} data-owner={owner} data-dim={focus !== null && focus !== owner}>
          <th scope="row">{duty}</th>
          {parties.map((party, index) => <td key={party.name}>{index === owner ? <span className="pin-yes"><Check size={13} strokeWidth={3} aria-hidden="true" /><span className="pin-sr">Yes</span></span> : <span className="pin-no" aria-hidden="true" />}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
    <div className="p6-never">
      <p><strong>ScriptLinkRx does not</strong><small>It is not a pharmacy and not a prescriber.</small></p>
      <ul>{never.map(item => <li key={item}><Ban size={14} strokeWidth={1.75} aria-hidden="true" />{item}</li>)}</ul>
    </div>
  </div>;
}

/* ---------- Q8: 503A against 503B ---------- */

const versus: { term: string; a: string; b: string }[] = [
  { term: "Ordered for", a: "One named patient", b: "Your practice, for in-office administration" },
  { term: "Filled by", a: "A state-licensed 503A pharmacy licensed in the patient’s state", b: "An FDA-registered 503B outsourcing facility, compounding in batches" },
  { term: "Before you order", a: "A licensed prescriber signs the prescription", b: "You enroll with that facility" },
  { term: "Ships to", a: "The patient’s address or your clinic", b: "Your practice" },
  { term: "Records", a: "Kept apart from 503B orders", b: "Kept apart from 503A orders" },
];

function Versus() {
  return <div className="p6-vs">
    <div className="p6-vs-login"><img src={landingAsset("new_logo.svg")} width="18" height="15" alt="" /><span>One ScriptLinkRx account</span><em>two separate carts and checkouts</em></div>
    <table>
      <caption className="pin-sr">503A patient orders compared with 503B office-use orders</caption>
      <thead><tr>
        <td />
        <th scope="col"><span className="pin-chip">{"{503A}"}</span><strong>Patient cart</strong><small><i />Sermorelin · Example Patient C</small></th>
        <th scope="col"><span className="pin-chip">{"{503B}"}</span><strong>Office cart</strong><small><i />Office-use order · Practice stock</small></th>
      </tr></thead>
      <tbody>{versus.map(row => <tr key={row.term}><th scope="row">{row.term}</th><td data-kind="503A">{row.a}</td><td data-kind="503B">{row.b}</td></tr>)}</tbody>
    </table>
    <div className="p6-vs-foot"><span>Cart contents are illustrative.</span><div className="pin-links">{sourcingGuides.map(link => <a key={link.href} href={link.href}>{link.label} <ArrowUpRight size={15} aria-hidden="true" /></a>)}</div></div>
  </div>;
}

/* ---------- Q9: what is kept for an audit ---------- */

const records: { icon: LucideIcon; name: string; text: string }[] = [
  { icon: ScrollText, name: "Directions", text: "As written by the prescriber" },
  { icon: FlaskConical, name: "Reason to compound", text: "As documented by the prescriber" },
  { icon: NotebookPen, name: "Clinical notes", text: "Entered with the order" },
  { icon: FileText, name: "Prescription record", text: "The signed prescription" },
  { icon: Receipt, name: "Receipt", text: "Clinic-pay or patient-pay" },
  { icon: History, name: "Order history", text: "Every order and refill" },
];
// SL-1048 is shown as Sermorelin on this page, so no mock-up follows a controlled product in-app.
const businessOrders = orders.slice(0, 5).map(order => (order.id === "SL-1048" ? { ...order, product: "Sermorelin" } : order));

function Records() {
  const [view, setView] = useState<"patient" | "business">("patient");
  return <figure className="p6-rec" aria-label="Illustrative records view, per patient or per business">
    <div className="p6-rec-top">
      <span><FolderLock size={15} strokeWidth={1.5} aria-hidden="true" />Records</span>
      <div role="group" aria-label="Group records">
        <button type="button" aria-pressed={view === "patient"} onClick={() => setView("patient")}>Per patient</button>
        <button type="button" aria-pressed={view === "business"} onClick={() => setView("business")}>Per business</button>
      </div>
    </div>
    <div className="p6-rec-body" aria-live="polite">
      {view === "patient" ? <div key="patient">
        <p className="p6-rec-who"><strong>Example Patient A</strong><small>SL-1048 · Sermorelin</small></p>
        <ul className="p6-rec-list">{records.map(item => <li key={item.name}>
          <i><item.icon size={15} strokeWidth={1.5} aria-hidden="true" /></i>
          <span><b>{item.name}</b><small>{item.text}</small></span>
          <em><Check size={12} strokeWidth={2.5} aria-hidden="true" />Retained</em>
        </li>)}</ul>
      </div> : <div key="business">
        <p className="p6-rec-who"><strong>Example Clinic</strong><small>All patients and office-use orders</small></p>
        <ul className="p6-rec-list">{businessOrders.map(order => <li key={order.id}>
          <i className="pin-kind">{order.kind}</i>
          <span><b>{order.product}</b><small>{order.id} · {order.who}</small></span>
          <em><Check size={12} strokeWidth={2.5} aria-hidden="true" />Retained</em>
        </li>)}</ul>
      </div>}
    </div>
    <figcaption>Illustrative. Patients and orders are fictional.</figcaption>
  </figure>;
}

/* ---------- Q10: how do I start ---------- */

const moreFaqs = faqs.filter(item => ["Is ScriptLinkRx a pharmacy?", "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", "Can clinics order controlled substances?", "Are compounded medications FDA-approved?"].includes(item.q));

function Start() {
  return <>
    <ol className="p6-start">{start.map((item, index) => <li key={item.tag}>
      <p className="p6-start-mark"><i>{index + 1}</i><span className="pin-mono">{item.tag}</span></p>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <a className="pin-arrow-link" href={item.href}>{item.cta} <ArrowRight size={15} aria-hidden="true" /></a>
    </li>)}</ol>
    <div className="p6-faq">
      <div className="p6-faq-side"><p className="pin-mono">Also asked</p><h3>The questions that did not get a section</h3><p>Anything else: <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></p></div>
      <FaqList items={moreFaqs} idPrefix="p6-faq" />
    </div>
  </>;
}

/* ---------- Page ---------- */

export function Pine6Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const current = useCurrentQuestion();
  return <PineconeShell version={version} onVersionChange={onVersionChange} nav={nav} footer={footer}>
    <Hero reduced={reduced} />
    <div className="pin-wrap p6-doc">
      <QuestionIndex current={current} />
      <div className="p6-body">
        <Q n={2} answer="Practices whose prescribers order compounded medications: clinics, med spas, men’s health practices and telehealth companies." note="1,250+ clinics order through ScriptLinkRx today." short="If a licensed prescriber at your practice signs for patients, it is for you.">
          <Audiences />
        </Q>
        <Q n={3} answer="Compounded preparations across five specialties: 5,000+ product SKUs in injectable, topical and oral forms." short="Five specialties, one catalog, filtered to what can lawfully ship to your patient.">
          <CatalogMock />
        </Q>
        <Q n={4} answer="To patients in all 50 states and DC. The catalog already knows which pharmacies are licensed in the patient’s state." short="You never check a pharmacy’s license list yourself; the catalog does it.">
          <StateLookup />
        </Q>
        <Q n={5} answer="Five steps, and only the first two are yours: spot the need, then submit the order in under a minute." short="You submit once; the pharmacy compounds and ships; tracking and follow-up run by themselves.">
          <OrderSteps reduced={reduced} />
        </Q>
        <Q n={6} layout="split" answer="The clinic pays, or the patient pays through a secure payment link. You choose on each order." note="Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view." short="See every pharmacy’s price first, then pick who pays.">
          <Checkout />
        </Q>
        <Q n={7} answer="Your practice prescribes, ScriptLinkRx routes and tracks, and the pharmacy compounds, dispenses and ships." note="Partner pharmacies are independently licensed and responsible for their own compliance." short="Clinical decisions stay with you, compounding stays with the pharmacy, and the platform connects the two.">
          <Roles />
        </Q>
        <Q n={8} answer="503A is a prescription for one named patient. 503B is office-use stock for your practice." short="Patient-specific goes in one cart, office-use in the other, and the two never mix.">
          <Versus />
        </Q>
        <Q n={9} layout="split" answer="Nothing to file yourself: every order’s records are retained per patient and per business." note={<>They are kept for audits and board inquiries.<span className="p6-aside"><strong>Controlled substances.</strong> For prescribers with a DEA registration: the clinic places the order in the catalog, and the prescriber sends the prescription to the dispensing pharmacy from their own e-prescribing software. The order page names the pharmacy.</span></>} short="The paper trail builds itself as you order.">
          <Records />
        </Q>
        <Q n={10} answer={<>Register online, or book a demo first. Ordering opens once your account is activated.<span className="pin-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="line">Request a demo</Btn></span></>} short={<>Register, complete onboarding, order. <a href="?view=login">Already registered? Log in.</a></>}>
          <Start />
        </Q>
      </div>
    </div>
  </PineconeShell>;
}
