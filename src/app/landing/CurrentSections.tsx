import { useState, type ReactNode } from "react";
import { Building2, Check, ClipboardList, FlaskConical, FolderLock, Pill, Plus, Stethoscope, Users, type LucideIcon } from "lucide-react";
import { landingAsset } from "./assets";
import "./CurrentSections.css";

// Three sections taken from Version 60 (PineconeLanding: #orders, #roles, #faq) and redrawn for
// the Current design: white panels, black mono kickers, large regular-weight headlines, square
// corners and hairlines. The copy follows Version 60. In the orders mock-up the patients and
// orders are fictional, so pharmacies are named by licence type rather than by a real partner.
const SITE = "https://scriptlinkrx.com";

function Head({ id, kick, title, action, children }: { id: string; kick: string; title: ReactNode; action?: ReactNode; children?: ReactNode }) {
  return <header className="slrx-cs-head">
    <div>
      <p className="sx-kick">{kick}</p>
      <h2 id={id}>{title}</h2>
      {children && <p className="slrx-cs-lede">{children}</p>}
    </div>
    {action}
  </header>;
}

/* ---------- Orders: a clickable mock of the orders list ---------- */

type Order = { id: string; product: string; who: string; kind: "503A" | "503B"; pharmacy: string; ships: string; stage: number };
const stages = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];
const orders: Order[] = [
  { id: "SL-1048", product: "Testosterone Cypionate", who: "Example Patient A", kind: "503A", pharmacy: "Licensed 503A pharmacy", ships: "Patient", stage: 2 },
  { id: "SL-1047", product: "NAD+ Injection", who: "Example Patient B", kind: "503A", pharmacy: "Licensed 503A pharmacy", ships: "Clinic", stage: 1 },
  { id: "SL-1046", product: "Sermorelin", who: "Example Patient C", kind: "503A", pharmacy: "Licensed 503A pharmacy", ships: "Patient", stage: 3 },
  { id: "SL-1045", product: "Office-use order", who: "Practice stock", kind: "503B", pharmacy: "Enrolled 503B facility", ships: "Your practice", stage: 4 },
  { id: "SL-1044", product: "Glutathione", who: "Example Patient D", kind: "503A", pharmacy: "Licensed 503A pharmacy", ships: "Clinic", stage: 0 },
  { id: "SL-1043", product: "Refill · Testosterone Cypionate", who: "Example Patient A", kind: "503A", pharmacy: "Licensed 503A pharmacy", ships: "Patient", stage: 4 },
  { id: "SL-1042", product: "Office-use order", who: "Practice stock", kind: "503B", pharmacy: "Enrolled 503B facility", ships: "Your practice", stage: 1 },
];
const sideItems: [LucideIcon, string][] = [[ClipboardList, "Orders"], [Pill, "Catalog"], [Users, "Patients"], [Building2, "Pharmacies"], [FolderLock, "Records"]];
type Filter = "all" | "503A" | "503B";

export function OrdersBoard() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState(orders[0].id);
  const list = orders.filter(order => filter === "all" || order.kind === filter);
  const current = orders.find(order => order.id === selected) ?? orders[0];
  const choose = (next: Filter) => {
    setFilter(next);
    const visible = orders.filter(order => next === "all" || order.kind === next);
    if (!visible.some(order => order.id === selected)) setSelected(visible[0].id);
  };

  return <section id="orders" className="slrx-cs" aria-labelledby="slrx-orders-title">
    <Head id="slrx-orders-title" kick="Orders" title={<>Every order,<br />always visible.</>} action={<a className="slrx-cs-button slrx-cs-button-line" href="?view=request-demo">See it in a demo</a>}>
      Pharmacy review, compounding, shipment and delivery in one list, with live tracking pushed to your dashboard. Select an order to see where it is.
    </Head>

    <figure className="slrx-ob" aria-label="Illustrative preview of the orders list in ScriptLinkRx">
      <div className="slrx-ob-bar"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" /><span>ScriptLinkRx · Orders</span></div>
      <div className="slrx-ob-app">
        <div className="slrx-ob-side" aria-hidden="true">
          <p>Ordering</p>
          <ul>{sideItems.map(([Icon, text]) => <li key={text} data-on={text === "Orders"}><Icon size={14} strokeWidth={1.5} />{text}</li>)}</ul>
          <p>Account</p>
          <ul><li><Building2 size={14} strokeWidth={1.5} />Example Clinic</li></ul>
        </div>

        <div className="slrx-ob-main">
          <div className="slrx-ob-head">
            <strong>Orders <span>({list.length})</span></strong>
            <span className="slrx-ob-new" aria-hidden="true"><Plus size={13} strokeWidth={1.8} />New order</span>
          </div>
          <div className="slrx-ob-tabs" role="group" aria-label="Filter orders">
            {(["all", "503A", "503B"] as const).map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => choose(item)}>
              {item === "all" ? "All" : item}<em>{orders.filter(order => item === "all" || order.kind === item).length}</em>
            </button>)}
          </div>
          <div className="slrx-ob-row slrx-ob-th" aria-hidden="true"><span>Order</span><span>Status</span><span>Type</span><span>Ships to</span></div>
          <ul className="slrx-ob-list">{list.map(order => <li key={order.id}>
            <button type="button" className="slrx-ob-row" aria-pressed={order.id === current.id} aria-controls="slrx-ob-detail" onClick={() => setSelected(order.id)}>
              <span className="slrx-ob-product"><b>{order.product}</b><small>{order.id} · {order.who}</small></span>
              <span className="slrx-ob-stage" data-stage={order.stage}><i aria-hidden="true" />{stages[order.stage]}</span>
              <span className="slrx-ob-kind">{order.kind}</span>
              <span className="slrx-ob-ships">{order.ships}</span>
            </button>
          </li>)}</ul>
        </div>

        <div id="slrx-ob-detail" className="slrx-ob-detail" aria-live="polite">
          <p className="slrx-ob-id">{current.id} · {current.kind}</p>
          <strong>{current.product}</strong>
          <dl>
            <div><dt>For</dt><dd>{current.who}</dd></div>
            <div><dt>Filled by</dt><dd>{current.pharmacy}</dd></div>
            <div><dt>Ships to</dt><dd>{current.ships}</dd></div>
          </dl>
          <ol className="slrx-ob-track">{stages.map((stage, index) => <li key={stage} data-state={index < current.stage ? "done" : index === current.stage ? "now" : "next"}>
            <i aria-hidden="true">{index < current.stage && <Check size={10} strokeWidth={3} />}</i>{stage}
          </li>)}</ol>
        </div>
      </div>
      <figcaption>Illustrative preview. Patients and orders are fictional.</figcaption>
    </figure>
  </section>;
}

/* ---------- Who does what: one row per job, one column per party ---------- */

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

export function WhoDoesWhat() {
  return <section id="responsibilities" className="slrx-cs" aria-labelledby="slrx-roles-title">
    <Head id="slrx-roles-title" kick="Who does what" title={<>Not a pharmacy. Not a prescriber.<br />The platform between them.</>}>
      ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.
    </Head>

    <div className="slrx-wd">
      <table>
        <caption className="slrx-cs-sr">Which party is responsible for each part of an order</caption>
        <thead><tr>
          <th scope="col"><span className="slrx-wd-label">Responsibility</span></th>
          {parties.map(party => <th key={party.name} scope="col">
            <span className="slrx-wd-icon" aria-hidden="true">{party.icon ? <party.icon size={16} strokeWidth={1.4} /> : <img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" />}</span>
            <span className="slrx-wd-long">{party.name}</span><span className="slrx-wd-short" aria-hidden="true">{party.short}</span>
          </th>)}
        </tr></thead>
        <tbody>{duties.map(([duty, owner], row) => <tr key={duty} data-group-start={row > 0 && duties[row - 1][1] !== owner ? "" : undefined}>
          <th scope="row">{duty}</th>
          {parties.map((party, index) => <td key={party.name}>
            {index === owner
              ? <span className="slrx-wd-yes"><Check size={11} strokeWidth={3} aria-hidden="true" /><span className="slrx-cs-sr">{party.name}</span></span>
              : <span className="slrx-wd-no"><span className="slrx-cs-sr">Not {party.name}</span></span>}
          </td>)}
        </tr>)}</tbody>
      </table>
    </div>
  </section>;
}

/* ---------- FAQ ---------- */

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

export function LandingFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return <section id="faq" className="slrx-cs" aria-labelledby="slrx-faq-title">
    <div className="slrx-faq">
      <aside className="slrx-faq-aside">
        <Head id="slrx-faq-title" kick="FAQ" title={<>Fair questions.<br />Straight answers.</>} />
        <div className="slrx-faq-card">
          <p className="slrx-faq-card-title">Still have a question?</p>
          <p>Read the <a href={`${SITE}/blog`}>guides for clinics</a>, or write to <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
          <a className="slrx-cs-button" href="?view=request-demo">Book a demo</a>
        </div>
      </aside>
      <div className="slrx-faq-list">{faqs.map((item, index) => <div key={item.q} className="slrx-faq-item" data-open={open === index}>
        <h3><button type="button" aria-expanded={open === index} aria-controls={`slrx-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>
          <span className="slrx-faq-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="slrx-faq-question">{item.q}</span>
          <span className="slrx-faq-toggle" aria-hidden="true"><Plus size={16} strokeWidth={1.5} /></span>
        </button></h3>
        {/* Always in the page so it can open smoothly; hidden from assistive tech and from tabbing while closed. */}
        <div id={`slrx-faq-${index}`} className="slrx-faq-answer" role="region" aria-label={item.q} aria-hidden={open !== index}><div><p>{item.a}</p></div></div>
      </div>)}</div>
    </div>
  </section>;
}
