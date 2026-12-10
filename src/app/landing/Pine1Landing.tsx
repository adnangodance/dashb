import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Building2, Check, ChevronDown, CreditCard, FileSignature, FileText, FlaskConical, FolderLock, History, Link2, Lock, MapPin, NotebookPen, Pause, PenLine, Play, Receipt, RotateCcw, Search, Stethoscope, Syringe, Truck, Users, type LucideIcon } from "lucide-react";
import { type LandingVersion } from "./LandingVersions";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import { Btn, FaqList, PineconeShell, SITE, comparison, facts, faqs, stages, useOnScreen, useReducedMotion, type PineFooterGroup, type PineNavItem } from "./PineconeKit";
import "./LandingPine1.css";

/* Version 60.1, "Guided tour": the product shown screen by screen. Ten sections: hero (tour rail and
   app window), eight stops (patient, catalog, pharmacy, sign, pay, track, records, coverage) and the
   closing call to action with a short FAQ. Shared parts come from PineconeKit.tsx; own classes are
   prefixed p1- (LandingPine1.css). Every mock-up is illustrative: patients, prescriber, clinic, order
   numbers and times are fictional, pharmacies are unnamed, and no price is shown. */

type MapState = { id: string; name: string; path: string; partners: string[] };
const mapStates = (coverage.states as MapState[]).filter(state => state.id && state.partners.length > 0);
const stateById: Record<string, MapState> = Object.fromEntries(mapStates.map(state => [state.id, state]));
const stateList = [...mapStates].sort((a, b) => a.name.localeCompare(b.name));
const licensed = (id: string) => stateById[id]?.partners.length ?? 0;

// The fictional patient can live in one of six states; the address follows the state.
const tourStates = [
  { id: "TX", city: "Austin", zip: "78701" }, { id: "CA", city: "Sacramento", zip: "95814" }, { id: "FL", city: "Tampa", zip: "33602" },
  { id: "NY", city: "Albany", zip: "12207" }, { id: "CO", city: "Denver", zip: "80202" }, { id: "WA", city: "Seattle", zip: "98101" },
];

const stops = [
  { id: "patient", ask: "Who is the order for?", label: "Pick the patient", term: "Patient", value: "Example Patient A" },
  { id: "catalog", ask: "What does the patient need?", label: "Browse the catalog", term: "Product", value: "Sermorelin" },
  { id: "pharmacy", ask: "Which pharmacy fills it?", label: "Choose the pharmacy", term: "Pharmacy", value: "Partner pharmacy B · 503A" },
  { id: "sign", ask: "A licensed prescriber signs", label: "Sign", term: "Prescription", value: "Signed by the prescriber" },
  { id: "pay", ask: "Who pays for it?", label: "Pay", term: "Payment", value: "Patient payment link" },
  { id: "track", ask: "Where is it now?", label: "Track", term: "Status", value: "Compounding" },
  { id: "records", ask: "What stays on file?", label: "Keep the records", term: "Records", value: "Six records on file" },
  { id: "coverage", ask: "Can it ship there?", label: "Where it ships", term: "Ships to", value: "The patient, in Texas" },
];

const nav: PineNavItem[] = [
  { label: "Catalog", href: "#catalog" }, { label: "Sign & pay", href: "#sign" },
  { label: "Track", href: "#track" }, { label: "Records", href: "#records" }, { label: "Coverage", href: "#coverage" },
];
const footer: PineFooterGroup[] = [
  { label: "The tour", links: [{ label: "Pick the patient", href: "#patient" }, { label: "Browse the catalog", href: "#catalog" }, { label: "Choose the pharmacy", href: "#pharmacy" }, { label: "Sign", href: "#sign" }, { label: "Pay", href: "#pay" }] },
  { label: "After the order", links: [{ label: "Track", href: "#track" }, { label: "Keep the records", href: "#records" }, { label: "Coverage by state", href: "#coverage" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "About", href: `${SITE}/about` }] },
];

const products = [
  { name: "Sermorelin", form: "Injectable" }, { name: "NAD+ Injection", form: "Injectable" }, { name: "Glutathione", form: "Injectable" },
  { name: "Tri-Mix", form: "Injectable" }, { name: "Testosterone Cypionate", form: "Injectable" }, { name: "Nandrolone Decanoate", form: "Injectable" },
];
const forms = ["All forms", "Injectable", "Topical", "Oral"];

const offers = [
  { key: "A", name: "Partner pharmacy A", kind: "503A", type: "State-licensed 503A pharmacy", pack: "Vial · strength as listed by the pharmacy", cart: "Patient cart" },
  { key: "B", name: "Partner pharmacy B", kind: "503A", type: "State-licensed 503A pharmacy", pack: "Vial · strength as listed by the pharmacy", cart: "Patient cart" },
  { key: "C", name: "Outsourcing facility C", kind: "503B", type: "FDA-registered 503B facility", pack: "Vial · strength as listed by the pharmacy", cart: "Office cart, after you enroll" },
];

const tourOrders = [
  { id: "SL-1048", product: "Sermorelin", who: "Example Patient A", ships: "Patient", stage: 2 },
  { id: "SL-1047", product: "NAD+ Injection", who: "Example Patient B", ships: "Clinic", stage: 1 },
  { id: "SL-1046", product: "Tri-Mix", who: "Example Patient C", ships: "Patient", stage: 3 },
  { id: "SL-1045", product: "Glutathione", who: "Example Patient D", ships: "Clinic", stage: 4 },
  { id: "SL-1044", product: "NAD+ Injection", who: "Example Patient E", ships: "Patient", stage: 0 },
  { id: "SL-1043", product: "Sermorelin", who: "Example Patient A", ships: "Patient", stage: 4 },
];
const stageOwner = ["Your practice", "The pharmacy", "The pharmacy", "The pharmacy ships it", "Clinic or patient"];
const stageTime = ["9:02 AM", "9:40 AM", "2:15 PM", "5:05 PM", "1:20 PM"];

const records: { icon: LucideIcon; name: string; text: string }[] = [
  { icon: FileText, name: "Directions", text: "How the medication is to be used, as written on the prescription." },
  { icon: FlaskConical, name: "Reason to compound", text: "Why a compounded preparation was prescribed for this patient." },
  { icon: NotebookPen, name: "Clinical notes", text: "The notes your practice attached to the order." },
  { icon: FileSignature, name: "Rx record", text: "The signed prescription, and the prescriber who signed it." },
  { icon: Receipt, name: "Receipt", text: "Who paid, the clinic or the patient, with the receipt." },
  { icon: History, name: "Order history", text: "Every status change, from submitted to delivered." },
];

const closingFaqs = [faqs[1], faqs[2], faqs[5], faqs[6], faqs[7]];
const logo = () => landingAsset("new_logo.svg");
const two = (value: number) => String(value).padStart(2, "0");

/* ---------- Small shared parts ---------- */

function Pin({ n, hot }: { n: number; hot?: number }) {
  return <i className="p1-pin" data-hot={hot === n} aria-hidden="true">{n}</i>;
}

// The numbered callouts beside a mock-up. Hovering one lights the matching pin on the screen.
function Notes({ items, hot, onHot, row }: { items: [string, string][]; hot: number; onHot: (value: number) => void; row?: boolean }) {
  return <ol className="p1-notes" data-row={row}>{items.map(([title, text], index) => <li key={title} data-hot={hot === index + 1} onPointerEnter={() => onHot(index + 1)} onPointerLeave={() => onHot(0)}>
    <Pin n={index + 1} hot={hot} />
    <div><h3>{title}</h3><p>{text}</p></div>
  </li>)}</ol>;
}

function StopHead({ n, id, title, children }: { n: number; id: string; title: ReactNode; children: ReactNode }) {
  return <div className="p1-head">
    <p className="p1-stop"><b>Stop {two(n)}</b><span className="p1-meter" aria-hidden="true">{stops.map((stop, index) => <i key={stop.id} data-on={index < n} />)}</span><span>{stops[n - 1].label}</span></p>
    <h2 id={id}>{title}</h2>
    <p className="p1-head-text">{children}</p>
  </div>;
}

function Win({ title, label, children, note = "Illustrative preview. The patient, prescriber, clinic and order are fictional." }: { title: string; label: string; children: ReactNode; note?: string }) {
  return <figure className="p1-win" aria-label={label}>
    <div className="p1-win-bar"><span><img src={logo()} width="16" height="13" alt="" />{title}</span><em>Illustrative</em></div>
    {children}
    <figcaption>{note}</figcaption>
  </figure>;
}

function StateSwitch({ value, onChange, label }: { value: string; onChange: (id: string) => void; label: string }) {
  return <span className="p1-states" role="group" aria-label={label}>{tourStates.map(state => <button key={state.id} type="button" aria-pressed={value === state.id} aria-label={stateById[state.id].name} onClick={() => onChange(state.id)}>{state.id}</button>)}</span>;
}

function Mask() {
  return <span className="p1-mask"><i aria-hidden="true" /><span className="pin-sr">Price hidden in this preview</span></span>;
}

function Squares({ count }: { count: number }) {
  return <span className="p1-squares" aria-hidden="true">{Array.from({ length: count }, (_, index) => <i key={index} style={{ "--p1-i": index } as CSSProperties} />)}</span>;
}

function Signature({ drawn }: { drawn: boolean }) {
  return <svg className="p1-signature" data-drawn={drawn} viewBox="0 0 180 48" aria-hidden="true"><path pathLength={1} d="M6 34C14 8 24 6 22 28s10 14 16-6 12-12 12 8 12 4 16-8 10 2 14 8 12-10 20-8 10 10 22 4 24-10 44-6" /></svg>;
}

/* ---------- 1. Hero: the tour rail beside the app window ---------- */

function TourPane({ step, count }: { step: number; count: number }) {
  if (step === 0) return <>
    <div className="p1-person"><span className="p1-avatar" aria-hidden="true">EA</span><p><b>Example Patient A</b><small>100 Example St, Austin, TX 78701</small></p><em className="p1-ok"><Check size={12} strokeWidth={2.5} aria-hidden="true" />Address validated</em></div>
    <p className="p1-line"><MapPin size={15} aria-hidden="true" /><span>State on record: <b>Texas</b>. The catalog follows it.</span></p>
  </>;
  if (step === 1) return <>
    <p className="p1-field"><Search size={15} aria-hidden="true" />sermorelin<i aria-hidden="true" /></p>
    <ul className="p1-rows"><li data-on="true"><b>Sermorelin</b><span>Injectable</span></li></ul>
    <p className="p1-line"><span>Showing products from <b>{count} pharmacies</b> licensed to ship to Texas.</span></p>
  </>;
  if (step === 2) return <ul className="p1-rows">{offers.map(offer => <li key={offer.key} data-on={offer.key === "B"}><b>{offer.name}</b><span className="p1-tag">{offer.kind}</span><Mask /></li>)}<li className="p1-rows-note">Each pharmacy’s price is shown here before you order.</li></ul>;
  if (step === 3) return <>
    <div className="p1-signbox"><Signature drawn /><small>Dr. Example Prescriber</small></div>
    <p className="p1-line"><em className="p1-ok"><Check size={12} strokeWidth={2.5} aria-hidden="true" />Signed</em><span>for one named patient, by a licensed prescriber.</span></p>
  </>;
  if (step === 4) return <ul className="p1-rows"><li><CreditCard size={16} aria-hidden="true" /><b>Clinic pays</b><span>You bill the patient</span></li><li data-on="true"><Link2 size={16} aria-hidden="true" /><b>Patient pays</b><span>Secure payment link</span></li></ul>;
  if (step === 5) return <>
    <ol className="p1-steps">{stages.map((stage, index) => <li key={stage} data-state={index < 2 ? "done" : index === 2 ? "now" : "next"}><i>{index <= 2 && <Check size={10} strokeWidth={3} aria-hidden="true" />}</i><span>{stage}</span></li>)}</ol>
    <p className="p1-line"><Truck size={15} aria-hidden="true" /><span>Live tracking appears once the pharmacy ships.</span></p>
  </>;
  if (step === 6) return <ul className="p1-chips">{records.map(record => <li key={record.name}><record.icon size={14} aria-hidden="true" />{record.name}<Check size={12} strokeWidth={2.5} aria-hidden="true" /></li>)}</ul>;
  return <>
    <p className="p1-big"><b>{count}</b><span>partner pharmacies licensed to ship to Texas</span></p>
    <Squares count={count} />
    <p className="p1-line"><span>Across the network: all 50 states and DC.</span></p>
  </>;
}

function Hero({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLElement>(0.3);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const running = !reduced && !paused && !hover && onScreen;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % stops.length), step === stops.length - 1 ? 4200 : 3000);
    return () => window.clearTimeout(timer);
  }, [step, running]);
  const stop = stops[step];

  return <section id="hero" className="pin-hero p1-hero" aria-labelledby="p1-hero-title">
    <div className="pin-wrap">
      <div className="p1-hero-top">
        <div>
          <p className="pin-hero-eyebrow">Guided tour · eight screens</p>
          <h1 id="p1-hero-title">See the whole order, <span>screen by screen</span></h1>
        </div>
        <div>
          <p className="pin-lede">ScriptLinkRx is the compounding medications ordering platform for clinics, med spas and telehealth practices. One login to order from 17 licensed partner pharmacies. Follow one order from the patient’s record to the audit file.</p>
          <div className="pin-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="line">Request a demo</Btn></div>
        </div>
      </div>

      <figure ref={ref} className="p1-tour" style={{ "--p1-step": step } as CSSProperties} aria-label="Illustrative preview: the eight screens of one order" onPointerEnter={event => { if (event.pointerType === "mouse") setHover(true); }} onPointerLeave={() => setHover(false)}>
        <div className="p1-win-bar">
          <span><img src={logo()} width="16" height="13" alt="" />ScriptLinkRx · New order SL-1048</span>
          <em>Stop {two(step + 1)} / 08</em>
          {!reduced && <button type="button" className="pin-how-toggle" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? "Play" : "Pause"}</button>}
        </div>
        <div className="p1-tour-body">
          <ol className="p1-rail" aria-label="Tour stops">{stops.map((item, index) => <li key={item.id} data-state={index < step ? "done" : index === step ? "now" : "next"}>
            <button type="button" aria-pressed={index === step} aria-label={`Stop ${index + 1}: ${item.label}`} onClick={() => { setStep(index); setPaused(true); }}>
              <i>{index < step ? <Check size={12} strokeWidth={3} aria-hidden="true" /> : two(index + 1)}</i><span>{item.label}</span>
            </button>
          </li>)}</ol>
          <div className="p1-pane">
            <p className="p1-pane-tag">Stop {two(step + 1)} · {stop.label}</p>
            <div key={step} className="p1-pane-body"><p className="p1-pane-ask">{stop.ask}</p><TourPane step={step} count={licensed("TX")} /></div>
            <a className="pin-arrow-link" href={`#${stop.id}`}>See this screen<ArrowDown size={15} aria-hidden="true" /></a>
          </div>
          <div className="p1-sofar">
            <p className="pin-mono">Order so far</p>
            <dl>{stops.map((item, index) => <div key={item.id} data-set={index <= step}><dt>{item.term}</dt><dd>{index <= step ? item.value : <i aria-hidden="true" />}</dd></div>)}</dl>
          </div>
        </div>
        <figcaption>Illustrative preview. The patient, prescriber and order are fictional; no price is shown.</figcaption>
      </figure>

      <dl className="p1-swap" aria-label="What ScriptLinkRx replaces">
        <div className="p1-swap-lead"><dt className="pin-mono">What it replaces</dt><dd>The old way, then ScriptLinkRx</dd></div>
        {comparison.slice(1).map(row => <div key={row.label}><dt className="pin-mono">{row.label}</dt><dd><s>{row.before}</s><ArrowRight size={14} aria-hidden="true" /><b>{row.after}</b></dd></div>)}
      </dl>
    </div>
  </section>;
}

/* ---------- 2. Pick the patient ---------- */

function Patient({ state, onState }: { state: string; onState: (id: string) => void }) {
  const [hot, setHot] = useState(0);
  const place = tourStates.find(item => item.id === state) ?? tourStates[0];
  const name = stateById[state].name;
  return <section id="patient" className="pin-sec" aria-labelledby="p1-patient-title">
    <div className="pin-wrap p1-split">
      <div className="p1-split-copy">
        <StopHead n={1} id="p1-patient-title" title="Every order starts with a patient">A patient-specific order is written for one named person, so the patient comes first. Try another state on the record and watch the next screen change.</StopHead>
        <Notes hot={hot} onHot={setHot} items={[
          ["The patient, not the pharmacy", "You never start by picking a pharmacy portal. You open the patient and order from there."],
          ["A validated address", "The shipping address is checked on the record, before any order is built."],
          ["The state decides the catalog", "Only products from pharmacies licensed to ship to that state will appear."],
        ]} />
      </div>
      <div className="p1-split-stage">
        <Win title="ScriptLinkRx · Patients" label="Illustrative preview of a patient record">
          <div className="p1-record">
            <div className="p1-record-top">
              <span className="p1-avatar" aria-hidden="true">EA</span>
              <p><b>Example Patient A</b><small>Patient of Example Clinic</small></p>
              <Pin n={1} hot={hot} />
              <span className="p1-fauxbtn" aria-hidden="true">New order</span>
            </div>
            <dl className="p1-fields">
              <div><dt>Date of birth</dt><dd>01/01/1980</dd></div>
              <div><dt>Phone</dt><dd>(555) 010-0100</dd></div>
              <div className="p1-fields-wide"><dt>Shipping address <Pin n={2} hot={hot} /></dt><dd aria-live="polite">100 Example St, {place.city}, {place.id} {place.zip}<em className="p1-ok"><Check size={12} strokeWidth={2.5} aria-hidden="true" />Validated</em></dd></div>
              <div className="p1-fields-wide"><dt>State <small>(try another)</small></dt><dd><StateSwitch value={state} onChange={onState} label="Patient’s state" /></dd></div>
            </dl>
            <div className="p1-record-out" aria-live="polite">
              <Pin n={3} hot={hot} />
              <p>Catalog for this patient: products from <b>{licensed(state)} partner pharmacies</b> licensed to ship to <b>{name}</b>.</p>
              <a className="pin-arrow-link" href="#catalog">Open the catalog<ArrowDown size={15} aria-hidden="true" /></a>
            </div>
          </div>
        </Win>
      </div>
    </div>
  </section>;
}

/* ---------- 3. Browse the catalog ---------- */

function Catalog({ state, onState }: { state: string; onState: (id: string) => void }) {
  const [hot, setHot] = useState(0);
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(forms[0]);
  const name = stateById[state].name;
  const count = licensed(state);
  const list = products.filter(product => (form === forms[0] || product.form === form) && product.name.toLowerCase().includes(query.trim().toLowerCase()));
  return <section id="catalog" className="pin-sec" aria-labelledby="p1-catalog-title">
    <div className="pin-wrap">
      <div className="p1-head-row">
        <StopHead n={2} id="p1-catalog-title" title="One catalog, already filtered to the state">Every partner pharmacy sits behind the same search: 5,000+ product SKUs, narrowed to the pharmacies that can lawfully ship to your patient.</StopHead>
        <Btn href="?view=sales-catalog" tone="line">View the catalog</Btn>
      </div>
      <div className="p1-band">
        <Win title="ScriptLinkRx · Catalog" label="Illustrative preview of the catalog" note="Illustrative preview with six sample products. Pharmacy counts come from a saved snapshot of the pharmacy directory.">
          <div className="p1-catalog">
            <div className="p1-catalog-tools">
              <p className="p1-catalog-ship"><Pin n={1} hot={hot} /><span>Shipping to</span><StateSwitch value={state} onChange={onState} label="Ship to state" /></p>
              <label className="p1-search"><Pin n={2} hot={hot} /><Search size={16} aria-hidden="true" /><span className="pin-sr">Search the sample products</span><input type="search" value={query} placeholder="Search products" onChange={event => setQuery(event.target.value)} /></label>
            </div>
            <div className="p1-catalog-count" aria-live="polite">
              <p><b>{count}</b> partner pharmacies licensed to ship to {name}</p>
              <Squares key={state} count={count} />
            </div>
            <div className="p1-formchips" role="group" aria-label="Dosage form"><Pin n={3} hot={hot} />{forms.map(item => <button key={item} type="button" aria-pressed={form === item} onClick={() => setForm(item)}>{item}</button>)}</div>
            {list.length > 0 ? <ul className="p1-products">{list.map(product => <li key={product.name}>
              <span className="p1-product-icon" aria-hidden="true"><Syringe size={18} strokeWidth={1.25} /></span>
              <p><b>{product.name}</b><small>{product.form} · 503A, patient-specific</small></p>
              <a href="#pharmacy" aria-label={`Compare pharmacies for ${product.name}`}>Compare pharmacies<ArrowRight size={14} aria-hidden="true" /></a>
            </li>)}</ul> : <p className="p1-empty">{query.trim() ? "No sample product matches that search." : `The six sample products in this preview are all injectables.`} The full catalog holds 5,000+ SKUs across dosage forms.</p>}
          </div>
        </Win>
      </div>
      <Notes row hot={hot} onHot={setHot} items={[
        ["Filtered before you search", "The catalog only shows products from pharmacies licensed to ship to the patient’s state."],
        ["One search, every pharmacy", "No second portal to check. The same search covers all partner pharmacies."],
        ["Narrow by dosage form", "Injectable, topical or oral: filter to the preparation you intend to prescribe."],
      ]} />
    </div>
  </section>;
}

/* ---------- 4. Choose the pharmacy ---------- */

function Pharmacy({ state }: { state: string }) {
  const [hot, setHot] = useState(0);
  const [picked, setPicked] = useState("B");
  const name = stateById[state].name;
  const current = offers.find(offer => offer.key === picked) ?? offers[1];
  return <section id="pharmacy" className="pin-sec" aria-labelledby="p1-pharmacy-title">
    <div className="pin-wrap">
      <StopHead n={3} id="p1-pharmacy-title" title={<>The same product, <span>side by side</span></>}>When more than one pharmacy offers the product, you compare them on one screen and choose. Each one’s price is in view before the order is placed.</StopHead>
      <div className="p1-compare">
        <div className="p1-compare-side">
          <p className="pin-mono">Comparing</p>
          <p className="p1-compare-what"><b>Sermorelin</b><small>for Example Patient A · {name}</small></p>
          <Notes hot={hot} onHot={setHot} items={[
            ["503A or 503B, labelled", "Patient prescriptions go to 503A pharmacies. Office-use stock comes from 503B facilities."],
            ["Price before you order", "Each pharmacy’s price is shown at this step. This preview hides it."],
            ["Separate carts", "503A and 503B orders keep separate carts, checkouts and records."],
          ]} />
        </div>
        <ul className="p1-offers" aria-label="Pharmacies offering this product">{offers.map(offer => <li key={offer.key} data-on={picked === offer.key}>
          <div className="p1-offer-top"><span className="p1-offer-mark" aria-hidden="true">{offer.key}</span><b>{offer.name}</b><span className="p1-tag" data-kind={offer.kind}>{offer.kind}{offer.key === "A" && <Pin n={1} hot={hot} />}</span></div>
          <dl>
            <div><dt>Type</dt><dd>{offer.type}</dd></div>
            <div><dt>Ships to</dt><dd><Check size={13} strokeWidth={2.5} aria-hidden="true" />{offer.kind === "503A" ? `${name}: patient or clinic` : "Your practice"}</dd></div>
            <div><dt>Pack</dt><dd>{offer.pack}</dd></div>
            <div><dt>Price {offer.key === "A" && <Pin n={2} hot={hot} />}</dt><dd><Mask /><small>shown before you order</small></dd></div>
            <div><dt>Cart {offer.key === "A" && <Pin n={3} hot={hot} />}</dt><dd>{offer.cart}</dd></div>
          </dl>
          <button type="button" aria-pressed={picked === offer.key} onClick={() => setPicked(offer.key)}>{picked === offer.key ? <><Check size={14} strokeWidth={2.5} aria-hidden="true" />Selected</> : "Select"}<span className="pin-sr"> {offer.name}</span></button>
        </li>)}</ul>
      </div>
      <p className="p1-compare-foot" aria-live="polite"><span><b>{current.name}</b> selected. {current.kind === "503A" ? "A patient-specific prescription: it goes to the patient cart and needs a prescriber’s signature." : "An office-use order: it ships to your practice from the office cart, after you enroll with that facility."}</span><em>Illustrative. Pharmacies are unnamed.</em></p>
    </div>
  </section>;
}

/* ---------- 5. Sign ---------- */

function Sign({ reduced }: { reduced: boolean }) {
  const [hot, setHot] = useState(0);
  const [signed, setSigned] = useState(false);
  return <section id="sign" className="pin-sec" aria-labelledby="p1-sign-title">
    <div className="pin-wrap p1-split p1-split-flip">
      <div className="p1-split-copy">
        <StopHead n={4} id="p1-sign-title" title="The prescriber signs. Nobody else can.">ScriptLinkRx is not a prescriber. A licensed prescriber at your practice makes the clinical decision and signs for an identified patient. Try the button: it is a demo, and nothing is sent.</StopHead>
        <Notes hot={hot} onHot={setHot} items={[
          ["Directions on the sheet", "Directions and the reason to compound are written once and kept with the order."],
          ["One signature, no fax", "The signed prescription goes to the chosen pharmacy. No paperwork, no faxes."],
          ["Controlled substances", "A DEA-registered prescriber sends those from their own e-prescribing software; the order page names the pharmacy."],
        ]} />
      </div>
      <div className="p1-split-stage">
        <figure className="p1-sheet" aria-label="Illustrative preview of a prescription sheet">
          <div className="p1-sheet-top"><p><b>Prescription</b><small>Order SL-1048 · Example Clinic</small></p><span className="pin-chip">{"{503A · patient-specific}"}</span></div>
          <dl className="p1-sheet-grid">
            <div><dt>Patient</dt><dd>Example Patient A</dd></div>
            <div><dt>Prescriber</dt><dd>Dr. Example Prescriber</dd></div>
            <div><dt>Medication</dt><dd>Sermorelin, as listed by the pharmacy</dd></div>
            <div><dt>Dispensing pharmacy</dt><dd>Partner pharmacy B · 503A</dd></div>
            <div className="p1-sheet-wide"><dt>Directions <Pin n={1} hot={hot} /></dt><dd>As written by the prescriber.</dd></div>
            <div className="p1-sheet-wide"><dt>Reason to compound</dt><dd>Recorded by the prescriber.</dd></div>
          </dl>
          <div className="p1-sheet-sign" data-signed={signed}>
            <div className="p1-sheet-line">
              <span className="pin-mono">Prescriber signature <Pin n={2} hot={hot} /></span>
              {signed ? <Signature key="on" drawn={reduced} /> : <span className="p1-sheet-x" aria-hidden="true">×</span>}
            </div>
            <div className="p1-sheet-act">
              <p aria-live="polite">{signed ? <><em className="p1-ok"><Check size={12} strokeWidth={2.5} aria-hidden="true" />Signed electronically</em><span>Dr. Example Prescriber · 10:42 AM. Demo only: nothing was sent.</span></> : <span>Waiting for the prescriber’s signature.</span>}</p>
              <button type="button" className="p1-signbtn" data-tone={signed ? "line" : "blue"} onClick={() => setSigned(value => !value)}>{signed ? <><RotateCcw size={15} aria-hidden="true" />Clear</> : <><PenLine size={15} aria-hidden="true" />Sign</>}</button>
            </div>
          </div>
          <figcaption>Illustrative preview. Patient, prescriber and time are fictional; clinical fields are placeholders.</figcaption>
        </figure>
      </div>
    </div>
  </section>;
}

/* ---------- 6. Pay ---------- */

const payFlows = {
  clinic: { label: "Clinic pays", steps: [["The clinic checks out", "You pay for the order as the practice, at the price you saw when you chose the pharmacy."], ["The order goes to the pharmacy", "The signed prescription and the order reach the pharmacy you picked."], ["You bill the patient yourself", "Your own fees and billing stay in your practice. The receipt is kept with the order."]] },
  patient: { label: "Patient pays by link", steps: [["You send a secure payment link", "Choose patient-pay at checkout and the patient receives a secure link."], ["The patient pays on their own device", "No card details pass through your front desk."], ["The receipt joins the record", "Who paid, and the receipt, are kept with the order."]] },
} as const;

function Pay() {
  const [mode, setMode] = useState<"clinic" | "patient">("patient");
  const flow = payFlows[mode];
  return <section id="pay" className="pin-sec" aria-labelledby="p1-pay-title">
    <div className="pin-wrap">
      <div className="p1-head-row">
        <StopHead n={5} id="p1-pay-title" title="Two ways to pay, chosen per order">Pay as the clinic and bill the patient yourself, or send the patient a secure payment link. Switch between them to see each flow.</StopHead>
        <div className="p1-switch" role="group" aria-label="Who pays">{(["clinic", "patient"] as const).map(item => <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)}>{item === "clinic" ? <CreditCard size={16} aria-hidden="true" /> : <Link2 size={16} aria-hidden="true" />}{payFlows[item].label}</button>)}</div>
      </div>
      <div className="p1-pay">
        <ol className="p1-pay-steps" aria-live="polite">{flow.steps.map(([title, text], index) => <li key={title}><i className="p1-pin" aria-hidden="true">{index + 1}</i><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
        <figure className="p1-pay-stage" data-mode={mode} aria-label={`Illustrative preview: ${flow.label}`}>
          <div className="p1-checkout">
            <p className="pin-mono">Checkout · SL-1048</p>
            <p className="p1-checkout-item"><b>Sermorelin</b><small>Partner pharmacy B · 503A</small></p>
            <dl>
              <div><dt>Paid by</dt><dd>{mode === "clinic" ? "Example Clinic" : "Example Patient A"}</dd></div>
              <div><dt>Total</dt><dd><Mask /></dd></div>
            </dl>
            <span className="p1-fauxbtn p1-fauxbtn-wide" aria-hidden="true">{mode === "clinic" ? "Pay and submit" : "Send payment link"}</span>
          </div>
          <span className="p1-pay-wire" aria-hidden="true"><i key={mode} /></span>
          {mode === "clinic" ? <div key="clinic" className="p1-paid">
            <span className="pin-icon-box"><FlaskConical size={20} strokeWidth={1.25} aria-hidden="true" /></span>
            <p className="pin-mono">Partner pharmacy B</p>
            <p><b>Order received</b><small>Paid by the clinic. Receipt saved to the order.</small></p>
            <em className="p1-ok"><Check size={12} strokeWidth={2.5} aria-hidden="true" />In pharmacy review</em>
          </div> : <div key="patient" className="p1-phone">
            <p className="p1-phone-msg"><b>Example Clinic</b>You have a secure payment link for your prescription order.</p>
            <div className="p1-phone-card">
              <p><Lock size={13} aria-hidden="true" />Secure payment</p>
              <b>Sermorelin</b>
              <dl><div><dt>Total</dt><dd><Mask /></dd></div></dl>
              <span className="p1-fauxbtn p1-fauxbtn-wide" aria-hidden="true">Pay securely</span>
            </div>
          </div>}
          <figcaption>Illustrative preview. No amount is shown and nothing is charged.</figcaption>
        </figure>
      </div>
    </div>
  </section>;
}

/* ---------- 7. Track ---------- */

function Track({ reduced }: { reduced: boolean }) {
  const [hot, setHot] = useState(0);
  const [selected, setSelected] = useState("SL-1046");
  const current = tourOrders.find(order => order.id === selected) ?? tourOrders[0];
  const leg = current.stage < 3 ? 0 : current.stage === 3 ? 1 : 2;
  return <section id="track" className="pin-sec" aria-labelledby="p1-track-title">
    <div className="pin-wrap">
      <div className="p1-head-row p1-head-row-notes">
        <StopHead n={6} id="p1-track-title" title="One list for every order, at every pharmacy">Pharmacy review, compounding, shipment and delivery all show in the same list, whichever pharmacy is filling the order. Select an order to follow it.</StopHead>
        <Notes hot={hot} onHot={setHot} items={[
          ["Five stages, one column", "No calling a pharmacy to ask where an order is."],
          ["Live tracking", "Pushed to your dashboard once the pharmacy ships."],
          ["Follow-up handled", "Delivery confirmations and refill reminders go out automatically."],
        ]} />
      </div>
      <div className="p1-band">
        <Win title="ScriptLinkRx · Orders" label="Illustrative preview of the orders list" note="Illustrative preview. Patients, orders and times are fictional; times are not turnaround estimates.">
          <div className="p1-track">
            <div className="p1-track-main">
              <div className="p1-track-row p1-track-th" aria-hidden="true"><span>Order</span><span>Progress <Pin n={1} hot={hot} /></span><span>Stage</span><span>Ships to</span></div>
              <ul>{tourOrders.map(order => <li key={order.id}><button type="button" className="p1-track-row" aria-pressed={order.id === current.id} onClick={() => setSelected(order.id)}>
                <span><b>{order.product}</b><small>{order.id} · {order.who}</small></span>
                <span className="p1-bar" aria-hidden="true">{stages.map((stage, index) => <i key={stage} data-on={index <= order.stage} />)}</span>
                <span className="pin-stage" data-stage={order.stage}><i />{stages[order.stage]}</span>
                <span className="p1-track-ships">{order.ships}</span>
              </button></li>)}</ul>
              <dl className="p1-track-sum" aria-label="Orders at each stage">{stages.map((stage, index) => <div key={stage}><dt className="pin-stage" data-stage={index}><i />{stage}</dt><dd>{tourOrders.filter(order => order.stage === index).length}</dd></div>)}</dl>
            </div>
            <div className="p1-track-detail" aria-live="polite">
              <p className="pin-mono">{current.id} · 503A</p>
              <p className="p1-track-name"><b>{current.product}</b><small>{current.who} · ships to the {current.ships.toLowerCase()}</small></p>
              <div className="p1-route" data-leg={leg} data-still={reduced}>
                <p className="pin-mono">Live tracking <Pin n={2} hot={hot} /></p>
                <div className="p1-route-line" aria-hidden="true"><i /><b /><span><FlaskConical size={14} /></span><span><Truck size={14} /></span><span><MapPin size={14} /></span></div>
                <p className="p1-route-text">{leg === 0 ? "Tracking starts when the pharmacy ships." : leg === 1 ? "In transit. Tracking is live on your dashboard." : "Delivered. Confirmation sent automatically."}</p>
              </div>
              <ol className="p1-log">{stages.map((stage, index) => <li key={stage} data-state={index < current.stage ? "done" : index === current.stage ? "now" : "next"}>
                <i>{index <= current.stage && <Check size={10} strokeWidth={3} aria-hidden="true" />}</i>
                <span><b>{stage}</b><small>{stageOwner[index]}</small></span>
                <time>{index <= current.stage ? stageTime[index] : ""}</time>
              </li>)}</ol>
              <p className="p1-track-after"><Pin n={3} hot={hot} /><span>{current.stage === 4 ? "Delivery confirmation sent. Refill reminder scheduled." : "Delivery confirmation and refill reminder will go out automatically."}</span></p>
            </div>
          </div>
        </Win>
      </div>
    </div>
  </section>;
}

/* ---------- 8. Keep the records ---------- */

function Records() {
  const [hot, setHot] = useState(0);
  const [scope, setScope] = useState<"patient" | "business">("business");
  const [tab, setTab] = useState(3);
  const list = scope === "patient" ? tourOrders.filter(order => order.who === "Example Patient A") : tourOrders;
  const record = records[tab];
  const owner = scope === "patient" ? "Example Patient A" : "Example Clinic";
  return <section id="records" className="pin-sec" aria-labelledby="p1-records-title">
    <div className="pin-wrap">
      <div className="p1-head-row">
        <StopHead n={7} id="p1-records-title" title="The order closes. The file stays.">Every order leaves the same six records behind, retained per patient and per business for audits and board inquiries.</StopHead>
        <div className="p1-switch" role="group" aria-label="Show records">{(["patient", "business"] as const).map(item => <button key={item} type="button" aria-pressed={scope === item} onClick={() => setScope(item)}>{item === "patient" ? <Users size={16} aria-hidden="true" /> : <Building2 size={16} aria-hidden="true" />}{item === "patient" ? "Per patient" : "Per business"}</button>)}</div>
      </div>
      <div className="p1-file">
        <div className="p1-file-tabs" role="group" aria-label="Record type">
          <p className="pin-mono">Six per order <Pin n={1} hot={hot} /></p>
          {records.map((item, index) => <button key={item.name} type="button" aria-pressed={tab === index} onClick={() => setTab(index)}><item.icon size={16} strokeWidth={1.5} aria-hidden="true" /><span>{item.name}</span><em>{list.length}</em></button>)}
        </div>
        <figure className="p1-file-view" aria-label="Illustrative preview of the records file">
          <div className="p1-file-head" aria-live="polite">
            <p className="p1-file-crumb"><FolderLock size={15} aria-hidden="true" />Records<span>/</span>{owner}<span>/</span><b>{record.name}</b> <Pin n={2} hot={hot} /></p>
            <p className="p1-file-text">{record.text}</p>
          </div>
          <div className="p1-file-row p1-file-th" aria-hidden="true"><span>Order</span><span>Patient</span><span>On file</span></div>
          <ul>{list.map(order => <li key={order.id} className="p1-file-row">
            <span><b>{order.product}</b><small>{order.id}</small></span>
            <span>{order.who}</span>
            <span className="p1-ok"><Check size={12} strokeWidth={2.5} aria-hidden="true" />{record.name}</span>
          </li>)}</ul>
          <figcaption>Illustrative preview. Patients and orders are fictional.</figcaption>
        </figure>
        <div className="p1-file-notes">
          <Notes hot={hot} onHot={setHot} items={[
            ["Written once, kept with the order", "Directions, reason to compound and clinical notes are saved as the order is built."],
            ["Two ways in", "Open one patient’s history, or look across the whole business."],
            ["Ready for an inquiry", "Prescription records, receipts and order history are there when an auditor or a board asks."],
          ]} />
        </div>
      </div>
    </div>
  </section>;
}

/* ---------- 9. Where it ships ---------- */

const shade = (count: number) => (count <= 8 ? 0 : count <= 12 ? 1 : count <= 14 ? 2 : 3);

function Coverage({ initial }: { initial: string }) {
  const [selected, setSelected] = useState(initial);
  const current = stateById[selected];
  const count = current.partners.length;
  return <section id="coverage" className="pin-sec" aria-labelledby="p1-coverage-title">
    <div className="pin-wrap">
      <StopHead n={8} id="p1-coverage-title" title="Licensed where your patients live">Partner pharmacies hold licenses across all 50 states and DC. Each pharmacy records where it is licensed, and that list is what filters the catalog at stop two.</StopHead>
      <div className="p1-cover">
        <div className="p1-cover-map">
          <svg viewBox="-24 68 792 472" role="img" aria-label={`Map of the United States shaded by the number of partner pharmacies licensed in each state. ${current.name} is selected.`}>
            {mapStates.map(state => <path key={state.id} d={state.path} data-shade={shade(state.partners.length)} data-on={state.id === selected} onClick={() => setSelected(state.id)}><title>{state.name}</title></path>)}
            <path className="p1-cover-top" d={current.path} />
          </svg>
          <p className="p1-cover-legend" aria-hidden="true"><span>Fewer</span><i data-shade="0" /><i data-shade="1" /><i data-shade="2" /><i data-shade="3" /><span>More partners</span></p>
        </div>
        <div className="p1-cover-panel">
          <label className="pin-mono" htmlFor="p1-cover-state">Patient’s state</label>
          <span className="pin-select"><select id="p1-cover-state" value={selected} onChange={event => setSelected(event.target.value)}>{stateList.map(state => <option key={state.id} value={state.id}>{state.name}</option>)}</select><ChevronDown size={18} aria-hidden="true" /></span>
          <div aria-live="polite">
            <p className="p1-big"><b>{count}</b><span>partner pharmacies licensed to ship to {current.name}</span></p>
            <Squares key={selected} count={count} />
            <p className="p1-cover-text">Pick a patient in {current.name} and the catalog shows only what those pharmacies offer.</p>
          </div>
          <a className="pin-arrow-link" href="#catalog">Back to the catalog stop<ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <p className="pin-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      <dl className="pin-stats">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
    </div>
  </section>;
}

/* ---------- 10. Run your first order ---------- */

const who: [LucideIcon | null, string, string][] = [
  [Stethoscope, "Your practice", "decides, prescribes and signs"],
  [null, "ScriptLinkRx", "filters, routes and tracks"],
  [FlaskConical, "The pharmacy", "reviews, compounds and ships"],
];

function Closing() {
  return <section id="cta" className="pin-sec p1-cta" aria-labelledby="p1-cta-title">
    <div className="pin-wrap p1-cta-grid">
      <div className="p1-cta-main">
        <p className="p1-stop"><b>End of the tour</b><span className="p1-meter" aria-hidden="true">{stops.map(stop => <i key={stop.id} data-on="true" />)}</span></p>
        <h2 id="p1-cta-title">Run your first order</h2>
        <p className="p1-head-text">Register online and complete onboarding with your business and prescriber details, or ask for a walkthrough first. Ordering opens once your account is activated, and an order takes under a minute to submit.</p>
        <div className="pin-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="line">Request a demo</Btn></div>
        <ul className="p1-who" aria-label="Who is responsible for what">{who.map(([Icon, name, text]) => <li key={name}>
          <span className="pin-icon-box">{Icon ? <Icon size={20} strokeWidth={1.25} aria-hidden="true" /> : <img src={logo()} width="22" height="18" alt="" />}</span>
          <p><b>{name}</b>{text}</p>
        </li>)}</ul>
        <p className="p1-cta-fine"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />ScriptLinkRx is not a pharmacy and not a prescriber. Partner pharmacies are responsible for their own compliance.</p>
      </div>
      <div className="p1-cta-faq">
        <p className="pin-mono">Before you start</p>
        <FaqList items={closingFaqs} idPrefix="p1-faq" />
        <p className="p1-cta-more">More questions? <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></p>
      </div>
    </div>
  </section>;
}

export function Pine1Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [state, setState] = useState("TX"); // the fictional patient's state, shared by stops 1 to 3
  return <PineconeShell version={version} onVersionChange={onVersionChange} nav={nav} footer={footer}>
    <Hero reduced={reduced} />
    <Patient state={state} onState={setState} />
    <Catalog state={state} onState={setState} />
    <Pharmacy state={state} />
    <Sign reduced={reduced} />
    <Pay />
    <Track reduced={reduced} />
    <Records />
    <Coverage initial="TX" />
    <Closing />
  </PineconeShell>;
}
