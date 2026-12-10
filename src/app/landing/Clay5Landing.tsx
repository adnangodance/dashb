import { useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Building2, CalendarDays, Check, ChevronDown, ClipboardList, Command, CreditCard, FileText, Link2, LogIn, Mail, MapPin, Minus, PenLine, Pill, Plus, Receipt, RefreshCw, Search, Tag, Truck, UserRound, Users, type LucideIcon } from "lucide-react";
import { landingAsset } from "./assets";
import { type LandingVersion } from "./LandingVersions";
import { Clay, ClayShell, Head, carts, facts, features, roles, startSteps, type Tone } from "./ClayKit";
import "./LandingClay5.css";

// Version 40.5, "Product windows": the Clay-style page told through product UI. Every section is an
// app window or panel: an orders dashboard, an app tour with a sidebar, a catalog table, an order
// drawer with callouts, a patient record, two carts, a status bar, a permissions matrix, an
// onboarding checklist and a command palette. All of it is illustrative: patients, clinics,
// "Pharmacy A-E" and "Facility A" are fictional and nothing here searches or submits anything.
const STAGES = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];
const stageTones: Tone[] = ["blueberry", "ube", "lemon", "slushie", "matcha"];

const nav = [
  { label: "App tour", href: "#product" },
  { label: "Catalog", href: "#catalog" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Who does what", href: "#roles" },
  { label: "Get started", href: "#start" },
];

type Order = { who: string; product: string; cart: "503A" | "503B"; from: string; pay: string; stage: number; refill?: boolean };
const orders: Order[] = [
  { who: "Example Patient 1", product: "Testosterone Cypionate", cart: "503A", from: "Pharmacy B", pay: "Clinic pays", stage: 2 },
  { who: "Example Clinic", product: "NAD+ Injection", cart: "503B", from: "Facility A", pay: "Clinic pays", stage: 1 },
  { who: "Example Patient 2", product: "Sermorelin", cart: "503A", from: "Pharmacy C", pay: "Patient link", stage: 3 },
  { who: "Example Patient 3", product: "Glutathione", cart: "503A", from: "Pharmacy D", pay: "Clinic pays", stage: 4 },
  { who: "Example Patient 1", product: "Testosterone Cypionate", cart: "503A", from: "Pharmacy B", pay: "Patient link", stage: 0, refill: true },
];
const stageLabel = (order: Order) => order.cart === "503B" && order.stage === 1 ? "Facility review" : STAGES[order.stage];
const filters = [{ label: "All orders", cart: "" }, { label: "503A · Patient", cart: "503A" }, { label: "503B · Office", cart: "503B" }];

const sideItems: { label: string; icon: LucideIcon }[] = [
  { label: "Catalog", icon: BookOpen }, { label: "Orders", icon: ClipboardList }, { label: "Patients", icon: Users }, { label: "Payments", icon: CreditCard },
];

const tour: { label: string; icon: LucideIcon; tone: Tone; title: string; text: string; link: { label: string; href: string } }[] = [
  { label: "Catalog", icon: BookOpen, tone: "matcha", title: "One catalog, filtered to your patient’s state", text: features[0].text, link: features[0].link },
  { label: "Orders", icon: ClipboardList, tone: "ube", title: "Sent in under a minute, tracked to the door", text: "Build the order with prescriber, patient and product, then send it without a fax. Orders move through pharmacy review, compounding and shipment in one list, with live tracking on your dashboard.", link: { label: "See an order up close", href: "#order" } },
  { label: "Patients", icon: Users, tone: "dragonfruit", title: "Refills and records on the same patient record", text: "Directions, reason to compound, clinical notes, receipts and order history stay with the patient, so a refill starts from the record you already have.", link: { label: "Open a patient record", href: "#record" } },
  { label: "Payments", icon: CreditCard, tone: "lemon", title: "Choose who pays, the clinic or the patient", text: features[2].text, link: { label: "Compare the two carts", href: "#sourcing" } },
];

const catalogRows = [
  { product: "Testosterone Cypionate", from: "Pharmacy A", ok: true, cart: "503A" },
  { product: "Testosterone Cypionate", from: "Pharmacy B", ok: true, cart: "503A" },
  { product: "Sermorelin", from: "Pharmacy C", ok: false, cart: "503A" },
  { product: "Glutathione", from: "Pharmacy D", ok: true, cart: "503A" },
  { product: "Sermorelin", from: "Pharmacy E", ok: true, cart: "503A" },
  { product: "NAD+ Injection", from: "Facility A", ok: true, cart: "503B" },
];
const columns: { label: string; icon: LucideIcon; tone: Tone; text: string }[] = [
  { label: "Product", icon: Pill, tone: "ube", text: "5,000+ SKUs in one catalog, patient-specific and office-use." },
  { label: "Filled by", icon: Building2, tone: "blueberry", text: "17 partner pharmacies, each independently licensed." },
  { label: "Ships to", icon: MapPin, tone: "matcha", text: "Only pharmacies licensed to ship to the patient’s state are shown." },
  { label: "Price", icon: Tag, tone: "lemon", text: "Each price is in view before you order." },
];

const callouts: { title: string; text: string; tone: Tone }[] = [
  { title: "Patient and state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that state.", tone: "matcha" },
  { title: "Product and pharmacy", text: "The product, the pharmacy that fills it and its price are in view before you order.", tone: "ube" },
  { title: "Prescriber signature", text: "E-prescribing is built in. A licensed prescriber signs every prescription for an identified patient.", tone: "tangerine" },
  { title: "Who pays", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", tone: "lemon" },
  { title: "Status", text: "Submitted, pharmacy review, compounding, shipped and delivered, with live tracking on your dashboard.", tone: "slushie" },
];

const recordPanes: { title: string; icon: LucideIcon; tone: Tone; rows: [string, string][] }[] = [
  { title: "Refills", icon: RefreshCw, tone: "matcha", rows: [["Testosterone Cypionate", "Refill ready to reorder"], ["Sermorelin", "Order in compounding"]] },
  { title: "Notes", icon: FileText, tone: "ube", rows: [["Directions", "Kept with the prescription"], ["Reason to compound", "Documented by the prescriber"], ["Clinical notes", "On the same record"]] },
  { title: "Receipts", icon: Receipt, tone: "lemon", rows: [["Clinic paid", "Receipt kept with the order"], ["Patient paid by link", "Receipt kept with the order"]] },
];

const commands: { group: string; items: { label: string; hint: string; href: string; icon: LucideIcon }[] }[] = [
  { group: "Start", items: [
    { label: "Get started", hint: "Register online and complete onboarding", href: "?view=register", icon: ArrowRight },
    { label: "Book a demo", hint: "A walkthrough with your questions answered", href: "?view=request-demo", icon: CalendarDays },
  ] },
  { group: "Look around", items: [
    { label: "View the catalog", hint: "5,000+ SKUs across 17 partner pharmacies", href: "?view=sales-catalog", icon: BookOpen },
    { label: "Log in", hint: "For practices with an account", href: "?view=login", icon: LogIn },
    { label: "Email us", hint: "hello@scriptlinkrx.com", href: "mailto:hello@scriptlinkrx.com", icon: Mail },
  ] },
];

/* ---------- The window frame every section sits in ---------- */

// `mock` hides a static mock-up's body from assistive tech; the caption still says it is illustrative.
function Win({ title, crumb, tag, tone, note, mock = false, className = "", children }: { title: string; crumb?: string; tag?: string; tone: Tone; note: string; mock?: boolean; className?: string; children: ReactNode }) {
  return <figure className={`c5-win ${className}`} data-tone={tone}>
    <div className="c5-win-bar" aria-hidden="true"><span className="c5-dots"><i /><i /><i /></span><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" /><strong>{title}</strong>{crumb && <span>{crumb}</span>}{tag && <em>{tag}</em>}</div>
    <div className="c5-win-body" aria-hidden={mock || undefined}>{children}</div>
    <figcaption>{note}</figcaption>
  </figure>;
}

function Side({ active }: { active: string }) {
  return <div className="c5-side" aria-hidden="true">{sideItems.map(item => <span key={item.label} data-on={item.label === active}><item.icon size={15} />{item.label}</span>)}</div>;
}

/* ---------- Hero: orders dashboard (a labelled demo; the filter only narrows five fictional rows) ---------- */

function OrdersWindow() {
  const [filter, setFilter] = useState(0);
  const shown = orders.filter(order => !filters[filter].cart || order.cart === filters[filter].cart);
  return <Win className="c5-dash" title="Orders" crumb="Example Clinic" tag="Demo" tone="ube" note="Illustrative demo. The filter only narrows these five fictional orders; patients, pharmacies and facilities are made up.">
    <div className="c5-dash-grid">
      <Side active="Orders" />
      <div className="c5-dash-main">
        <div className="c5-dash-tools">
          <div className="c5-filter" role="group" aria-label="Filter the example orders">{filters.map((item, position) => <button key={item.label} type="button" aria-pressed={position === filter} onClick={() => setFilter(position)}>{item.label}</button>)}</div>
          <span className="c5-search" aria-hidden="true"><Search size={13} />Orders in one list</span>
        </div>
        <div className="c5-or c5-or-head" aria-hidden="true"><span>Order for</span><span>Product</span><span className="c5-col-from">Filled by</span><span className="c5-col-pay">Payment</span><span>Status</span></div>
        <ul className="c5-orders" aria-label="Example orders">{shown.map((order, position) => <li key={`${order.who}-${order.stage}`} className="c5-or" data-tone={stageTones[order.stage]}>
          <span className="c5-or-who"><b data-tone={stageTones[(position + 2) % 5]} aria-hidden="true">{order.cart === "503B" ? <Building2 size={12} /> : <UserRound size={12} />}</b><span>{order.who}<small>{order.cart}{order.refill ? " · Refill" : ""}</small></span></span>
          <span>{order.product}</span>
          <span className="c5-col-from">{order.from}</span>
          <span className="c5-col-pay">{order.pay}</span>
          <span className="c5-or-status"><em>{stageLabel(order)}</em><span className="c5-meter" aria-hidden="true">{STAGES.map((stage, index) => <i key={stage} data-on={index <= order.stage} />)}</span></span>
        </li>)}</ul>
        <p className="cla-sr" aria-live="polite">{shown.length} of {orders.length} example orders shown.</p>
      </div>
    </div>
  </Win>;
}

/* ---------- App tour: the sidebar is a real tab list ---------- */

function TourArt({ index }: { index: number }) {
  if (index === 0) return <div className="c5-art c5-art-tiles">
    <p className="c5-art-line"><Search size={13} />Search 5,000+ products<em><MapPin size={11} />Ships to TX</em></p>
    <ul>{catalogRows.slice(0, 4).map(row => <li key={row.from} data-off={!row.ok}><strong>{row.product}</strong><span>{row.from}</span>{row.ok ? <em>Price in view</em> : <small>Hidden · not licensed in TX</small>}</li>)}</ul>
  </div>;
  if (index === 1) return <div className="c5-art c5-art-board">{STAGES.map((stage, position) => <div key={stage} data-tone={stageTones[position]}>
    <p>{stage}</p>
    {orders.filter(order => order.stage === position).map(order => <span key={order.product + order.who}><strong>{order.product}</strong>{order.from}</span>)}
  </div>)}</div>;
  if (index === 2) return <ul className="c5-art c5-art-list">{[["Example Patient 1", "TX", "Refill ready to reorder", "matcha"], ["Example Patient 2", "FL", "Order in compounding", "lemon"], ["Example Patient 3", "AZ", "Delivered · records kept", "slushie"]].map(([name, state, status, tone]) => <li key={name} data-tone={tone}>
    <b><UserRound size={14} /></b><span><strong>{name}</strong>Ships to {state}</span><em>{status}</em>
  </li>)}</ul>;
  return <ul className="c5-art c5-art-list">{[["Clinic pays", "You bill the patient yourself", "Receipt kept", Building2, "blueberry"], ["Patient pays", "Secure payment link sent", "Link sent", Link2, "lemon"], ["Patient pays", "Paid through the secure link", "Receipt kept", Receipt, "matcha"]].map(([name, text, status, Icon, tone], position) => {
    const RowIcon = Icon as LucideIcon;
    return <li key={position} data-tone={tone as Tone}><b><RowIcon size={14} /></b><span><strong>{name as string}</strong>{text as string}</span><em>{status as string}</em></li>;
  })}</ul>;
}

function Tour() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = tour[active];
  const onKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: tour.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + tour.length) % tour.length;
    setActive(next); tabs.current[next]?.focus();
  };
  return <Win className="c5-tour" title="ScriptLinkRx" crumb={`Example Clinic · ${item.label}`} tag="Tour" tone={item.tone} note="Illustrative tour. The sidebar switches this panel only; patients, orders and Pharmacies A–E are fictional.">
    <div className="c5-tour-grid">
      <div className="c5-side c5-side-tabs" role="tablist" aria-label="App tour" aria-orientation="vertical" onKeyDown={onKey}>
        {tour.map((tab, position) => <button key={tab.label} ref={element => { tabs.current[position] = element; }} id={`c5-tour-tab-${position}`} type="button" role="tab" aria-selected={position === active} aria-controls="c5-tour-panel" tabIndex={position === active ? 0 : -1} onClick={() => setActive(position)}><tab.icon size={15} aria-hidden="true" />{tab.label}</button>)}
      </div>
      <div key={active} id="c5-tour-panel" className="c5-tour-panel" role="tabpanel" aria-labelledby={`c5-tour-tab-${active}`} tabIndex={0}>
        <div className="c5-tour-copy">
          <p className="c5-chip">{`0${active + 1}`} · {item.label}</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a className="cla-link" href={item.link.href}>{item.link.label} <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="c5-tour-art" aria-hidden="true"><TourArt index={active} /></div>
      </div>
    </div>
  </Win>;
}

/* ---------- Onboarding checklist: one item open at a time; the links are real ---------- */

function Checklist() {
  const [open, setOpen] = useState(0);
  return <Win className="c5-check" title="Getting started" crumb="Your practice" tag={`Step ${open + 1} of ${startSteps.length}`} tone={startSteps[open].tone} note="Illustrative checklist. Nothing is ticked off for you; the links open the real pages.">
    <div className="c5-check-bar" aria-hidden="true">{startSteps.map((step, position) => <i key={step.tag} data-on={position <= open} />)}</div>
    <ol>{startSteps.map((step, position) => <li key={step.tag} data-open={position === open} data-tone={step.tone}>
      <h3><button type="button" id={`c5-check-q-${position}`} aria-expanded={position === open} aria-controls={`c5-check-${position}`} onClick={() => setOpen(position)}>
        <b aria-hidden="true">{position + 1}</b><span><small>{step.tag}</small>{step.title}</span><ChevronDown size={16} aria-hidden="true" />
      </button></h3>
      <div id={`c5-check-${position}`} role="region" aria-labelledby={`c5-check-q-${position}`} hidden={position !== open}>
        <p>{step.text}</p>
        <a className={`cla-btn cla-btn-sm ${position === 1 ? "cla-btn-ink" : "cla-btn-light"}`} href={step.href}>{step.cta}<ArrowRight size={15} aria-hidden="true" /></a>
      </div>
    </li>)}</ol>
  </Win>;
}

/* ---------- Command palette: real links, arrow keys move between them ---------- */

function Palette() {
  const rows = useRef<(HTMLAnchorElement | null)[]>([]);
  const flat = commands.flatMap(group => group.items);
  const onKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const current = rows.current.findIndex(row => row === document.activeElement);
    if (current < 0) return;
    event.preventDefault();
    rows.current[(current + (event.key === "ArrowDown" ? 1 : -1) + flat.length) % flat.length]?.focus();
  };
  return <div className="c5-palette" onKeyDown={onKey}>
    <div className="c5-palette-top"><Command size={18} aria-hidden="true" /><h2 id="c5-cta-title">What would you like to do next?</h2></div>
    {commands.map(group => <div key={group.group} className="c5-palette-group">
      <p className="cla-eyebrow">{group.group}</p>
      <ul>{group.items.map(item => {
        const position = flat.indexOf(item);
        return <li key={item.label}><a ref={element => { rows.current[position] = element; }} href={item.href} data-primary={position === 0 || undefined}>
          <i aria-hidden="true"><item.icon size={16} /></i><span><strong>{item.label}</strong><small>{item.hint}</small></span><ArrowUpRight size={16} aria-hidden="true" />
        </a></li>;
      })}</ul>
    </div>)}
    <p className="c5-palette-foot">Ordering opens once your account is activated. Nothing to install.</p>
  </div>;
}

/* ---------- Page ---------- */

export function Clay5Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  return <ClayShell version={version} onVersionChange={onVersionChange} nav={nav}>
    <section id="hero" className="c5-hero" aria-labelledby="c5-hero-title">
      <div className="cla-container">
        <div className="c5-hero-copy">
          <p className="cla-eyebrow">Compounding orders · one login</p>
          <h1 id="c5-hero-title">Every compounding order in one window</h1>
          <p>One catalog across licensed 503A pharmacies and FDA-registered 503B outsourcing facilities, filtered to your patient’s state, with e-prescribing, payment and tracking built in.</p>
          <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=register">Get started</a><a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a></div>
        </div>
        <div className="c5-hero-stage">
          <Clay kind="ball" tone="lemon" size={72} at={{ left: "1.5%", top: "6%" }} />
          <Clay kind="ring" tone="matcha" size={84} at={{ right: "1%", top: "30%" }} r={-12} />
          <Clay kind="capsule" tone="dragonfruit" size={30} at={{ left: "2%", bottom: "5%" }} r={-18} />
          <Clay kind="cube" tone="slushie" size={44} at={{ right: "4%", bottom: "4%" }} r={14} />
          <OrdersWindow />
        </div>
      </div>
    </section>

    <section id="product" className="cla-section" aria-labelledby="c5-tour-title">
      <div className="cla-container">
        <Head id="c5-tour-title" eyebrow="App tour" title="Four tabs." span="One login." center>Catalog, orders, patients and payments sit side by side, for clinics, med spas, men’s health practices and telehealth companies.</Head>
        <Tour />
      </div>
    </section>

    <section id="catalog" className="cla-section" aria-labelledby="c5-catalog-title">
      <div className="cla-container">
        <Head id="c5-catalog-title" eyebrow="Catalog" title="One table across" span="17 partner pharmacies.">Each column answers a question you used to chase across separate portals.</Head>
        <Win mock className="c5-cat" title="Catalog" crumb="Example Patient · Austin, TX" tag="Ships to TX" tone="matcha" note="Illustrative catalog. Products are examples; Pharmacies A–E and Facility A are fictional and no prices are shown here.">
          <div className="c5-ct c5-ct-head"><span className="c5-ct-num">#</span>{columns.map(column => <span key={column.label} className={column.label === "Price" ? "c5-ct-price" : undefined}><em data-tone={column.tone}><column.icon size={11} />{column.label}</em></span>)}<span className="c5-ct-cart"><em data-tone="dragonfruit">Cart</em></span></div>
          {catalogRows.map((row, position) => <div key={row.from} className="c5-ct" data-off={!row.ok}>
            <span className="c5-ct-num">{position + 1}</span>
            <span><strong>{row.product}</strong></span>
            <span>{row.from}</span>
            <span>{row.ok ? <em data-tone="matcha"><Check size={11} />{row.cart === "503B" ? "Enrolled" : "Licensed in TX"}</em> : <small>Not in TX · hidden</small>}</span>
            <span className="c5-ct-price">{row.ok ? <em data-tone="lemon">In view</em> : <small>—</small>}</span>
            <span className="c5-ct-cart"><em data-tone={row.cart === "503B" ? "slushie" : "dragonfruit"}>{row.cart}</em></span>
          </div>)}
        </Win>
        <ul className="c5-legend">{columns.map(column => <li key={column.label} data-tone={column.tone}><em><column.icon size={12} aria-hidden="true" />{column.label}</em><p>{column.text}</p></li>)}</ul>
        <p className="cla-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved. <a className="cla-link" href="?view=sales-catalog">View the catalog <ArrowRight size={14} aria-hidden="true" /></a></p>
      </div>
    </section>

    <section id="order" className="cla-section" aria-labelledby="c5-order-title">
      <div className="cla-container c5-order">
        <Win mock className="c5-drawer-win" title="Orders" crumb="Order detail" tag="503A" tone="ube" note="Illustrative order. The patient, the pharmacy and the order are fictional.">
          <div className="c5-drawer-grid">
            <div className="c5-ghost">{[62, 48, 70, 54, 66, 44].map((width, position) => <i key={position} style={{ width: `${width}%` }} />)}</div>
            <div className="c5-drawer">
              <p className="c5-drawer-title">Order · Example Patient</p>
              <div data-tone="matcha"><b>1</b><small>Patient</small><strong>Example Patient</strong><span><MapPin size={12} />Austin, TX · catalog set to Texas</span></div>
              <div data-tone="ube"><b>2</b><small>Product</small><strong>Testosterone Cypionate</strong><span><Building2 size={12} />Pharmacy B · price shown before you order</span></div>
              <div data-tone="tangerine"><b>3</b><small>Prescriber</small><svg viewBox="0 0 200 36" fill="none"><path d="M6 26c10-16 18-20 22-17s-8 19-2 19 14-19 20-17-4 15 2 15 10-10 16-10 2 8 8 8 12-7 20-7 10 5 18 5 16-3 26-5" /></svg><span><PenLine size={12} />Signed before sending</span></div>
              <div data-tone="lemon"><b>4</b><small>Payment</small><p className="c5-seg"><span data-on="true">Clinic pays</span><span>Patient link</span></p></div>
              <div data-tone="slushie"><b>5</b><small>Status</small><ol>{STAGES.map((stage, position) => <li key={stage} data-on={position <= 2}><i />{stage}</li>)}</ol></div>
            </div>
          </div>
        </Win>
        <div>
          <Head id="c5-order-title" eyebrow="Order detail" title="Every part of an order" span="on one panel.">Sent in under a minute, with no fax. Controlled substances work for prescribers with a DEA registration.</Head>
          <ol className="c5-callouts">{callouts.map((item, position) => <li key={item.title} data-tone={item.tone}><b aria-hidden="true">{position + 1}</b><div><strong>{item.title}</strong><p>{item.text}</p></div></li>)}</ol>
        </div>
      </div>
    </section>

    <section id="record" className="cla-section" aria-labelledby="c5-record-title">
      <div className="cla-container">
        <div className="c5-record-top">
          <Head id="c5-record-title" eyebrow="Patient record" title="Refills, notes and receipts" span="stay with the patient." />
          <ul className="cla-ticks" data-tone="matcha">{["A refill starts from the same patient record", "Directions, reason to compound and clinical notes", "Receipts kept with the order", "Order history per patient and per business"].map(point => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
        </div>
        <Win mock className="c5-record" title="Patients" crumb="Example Patient" tag="Record" tone="dragonfruit" note="Illustrative record. Example Patient and Example Clinic are fictional; no real patient data is shown.">
          <div className="c5-record-grid">
            <div className="c5-record-who"><b><UserRound size={22} /></b><strong>Example Patient</strong><span>Austin, TX</span><span>Example Clinic</span><em><Truck size={12} />Ships to the patient’s home</em></div>
            {recordPanes.map(pane => <div key={pane.title} className="c5-pane" data-tone={pane.tone}>
              <p><i><pane.icon size={13} /></i>{pane.title}</p>
              <ul>{pane.rows.map(([name, text]) => <li key={name}><strong>{name}</strong><span>{text}</span></li>)}</ul>
              {pane.title === "Refills" && <span className="c5-pane-button"><RefreshCw size={13} />Reorder from this record</span>}
            </div>)}
          </div>
        </Win>
      </div>
    </section>

    <section id="sourcing" className="cla-section" aria-labelledby="c5-carts-title">
      <div className="cla-container">
        <Head id="c5-carts-title" eyebrow="503A & 503B" title="Two carts." span="One account." center>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities, after you enroll with that facility.</Head>
        <p className="c5-account"><img src={landingAsset("new_logo.svg")} width="18" height="15" alt="" />One ScriptLinkRx account<span>Separate carts, checkouts and records</span></p>
        <div className="c5-carts">{carts.map((cart, position) => <article key={cart.code} data-tone={cart.tone}>
          <Win mock title={cart.tag} crumb="Example Clinic" tag={cart.code} tone={cart.tone} note={`Illustrative ${cart.tag.toLowerCase()}. ${position ? "Facility A is" : "The patient and Pharmacy B are"} fictional.`}>
            <div className="c5-cart-item"><i><cart.icon size={18} /></i><span><strong>{position ? "NAD+ Injection" : "Testosterone Cypionate"}</strong>{position ? "Facility A · enrolled" : "Pharmacy B · licensed in TX"}</span><em>Price in view</em></div>
            <dl>{cart.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
            <div className="c5-cart-foot"><span>{position ? "Clinic pays" : "Clinic pays or patient link"}</span><b>{position ? <><Plus size={13} />Place order</> : <><PenLine size={13} />Sign and send</>}</b></div>
          </Win>
          <h3>{cart.title}</h3>
          <a className="cla-link" href={cart.href}>{cart.link} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </article>)}</div>
        <p className="cla-fine c5-center">Controlled substances are available to prescribers with a DEA registration. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="coverage" className="c5-status-band" aria-labelledby="c5-status-title">
      <div className="cla-container">
        <h2 id="c5-status-title" className="cla-eyebrow">The network, at a glance</h2>
        <div className="c5-status">
          <span className="c5-status-tag"><i aria-hidden="true" />Network</span>
          <ul>{facts.map(item => <li key={item.label} data-tone={item.tone}><strong>{item.value}</strong>{item.label}</li>)}</ul>
          <span className="c5-status-legit"><img src={landingAsset("legit_script_certified.png")} alt="" loading="lazy" />LegitScript certified</span>
        </div>
        <p className="cla-fine">Partner pharmacies hold licenses across all 50 states and DC. The catalog only shows products from pharmacies licensed to ship to the patient’s state.</p>
      </div>
    </section>

    <section id="roles" className="cla-section" aria-labelledby="c5-roles-title">
      <div className="cla-container c5-roles">
        <div>
          <Head id="c5-roles-title" eyebrow="Who does what" title="Each party keeps" span="its own permissions.">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications, and it does not prescribe.</Head>
          <ul className="c5-role-key">{roles.map(role => <li key={role.title} data-tone={role.tone}><strong>{role.title}</strong><p>{role.text}</p></li>)}</ul>
        </div>
        <Win className="c5-matrix" title="Settings" crumb="Roles and permissions" tone="ube" note="Illustrative settings window. The split of responsibilities it shows is how ScriptLinkRx works.">
          <table>
            <caption className="cla-sr">Who does what on an order</caption>
            <thead><tr><th scope="col">Step</th>{roles.map((role, position) => <th key={role.title} scope="col" data-tone={role.tone}><em><span className="c5-mx-full">{role.title}</span><span className="c5-mx-short" aria-hidden="true">{["Practice", "Platform", "Pharmacy"][position]}</span></em></th>)}</tr></thead>
            <tbody>{roles.flatMap((role, owner) => role.points.map(point => <tr key={point}>
              <th scope="row">{point}</th>
              {roles.map((column, position) => <td key={column.title} data-tone={column.tone}>{position === owner ? <i><Check size={14} aria-hidden="true" /><span className="cla-sr">Yes</span></i> : <u><Minus size={14} aria-hidden="true" /><span className="cla-sr">No</span></u>}</td>)}
            </tr>))}</tbody>
          </table>
        </Win>
      </div>
    </section>

    <section id="start" className="cla-section" aria-labelledby="c5-start-title">
      <div className="cla-container c5-start">
        <div className="c5-start-copy">
          <Head id="c5-start-title" eyebrow="Getting started" title="Three items" span="to your first order.">Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Head>
          <div className="c5-start-shapes" aria-hidden="true">
            <Clay kind="ball" tone="lemon" size={64} at={{ left: "4%", top: "18%" }} />
            <Clay kind="capsule" tone="ube" size={30} at={{ left: "34%", top: "46%" }} r={-20} />
            <Clay kind="cube" tone="matcha" size={52} at={{ right: "10%", top: "14%" }} r={14} />
          </div>
        </div>
        <Checklist />
      </div>
    </section>

    <section id="cta" className="c5-cta" aria-labelledby="c5-cta-title">
      <div className="cla-container">
        <div className="c5-cta-stage">
          <Clay kind="ball" tone="dragonfruit" size={76} at={{ left: "5%", top: "14%" }} />
          <Clay kind="ring" tone="lemon" size={70} at={{ right: "6%", top: "10%" }} r={16} />
          <Clay kind="cube" tone="slushie" size={46} at={{ left: "9%", bottom: "12%" }} r={-14} />
          <Clay kind="capsule" tone="matcha" size={32} at={{ right: "7%", bottom: "14%" }} r={22} />
          <Palette />
        </div>
      </div>
    </section>
  </ClayShell>;
}
