import { Fragment, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardList, EyeOff, FileText, FlaskConical, History, Mail, Pill, Receipt, Stethoscope, StickyNote, type LucideIcon } from "lucide-react";
import { landingAsset } from "./assets";
import { type LandingVersion } from "./LandingVersions";
import { Btn, FaqList, Head, NetworkCanvas, PineconeShell, SITE, facts, logos, orders, useReducedMotion, type PineFooterGroup, type PineNavItem } from "./PineconeKit";
import coverage from "./coverage-map.json";
import "./LandingPine4.css";

// Version 60.4, "Network and compliance": the Pinecone-style page for a careful buyer (owner, compliance
// lead, medical director). Ten sections: hero, network, state filter, 503A/503B, who answers for what,
// what ScriptLinkRx is not, prescriber sign-off, records, LegitScript and fine print, questions.
// Shared parts come from PineconeKit; own classes are prefixed p4- (LandingPine4.css). Per-state counts
// are computed from coverage-map.json (a saved snapshot). Patients, prescribers and orders are fictional.

const nav: PineNavItem[] = [
  { label: "Network", href: "#network" },
  { label: "Licensing", href: "#state" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Roles", href: "#roles" },
  { label: "Records", href: "#records" },
  { label: "FAQ", href: "#cta" },
];

const footer: PineFooterGroup[] = [
  { label: "Network", links: [{ label: "Partner pharmacies", href: "#network" }, { label: "Licensed by state", href: "#state" }, { label: "503A and 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Compliance", links: [{ label: "Who answers for what", href: "#roles" }, { label: "What ScriptLinkRx is not", href: "#limits" }, { label: "Prescriber sign-off", href: "#prescriber" }, { label: "Records", href: "#records" }, { label: "LegitScript and fine print", href: "#fineprint" }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "Ask a question", href: "#cta" }] },
];

const figureNotes = ["503A pharmacies and 503B facilities", "in one catalog", "ordering through one login", "where partners hold licenses"];

/* ---------- Coverage snapshot: partners licensed per state ---------- */

type StateRow = { id: string; name: string; count: number };
const stateRows: StateRow[] = (coverage.states as { id: string; name: string; partners: string[] }[])
  .filter(state => state.id).map(state => ({ id: state.id, name: state.name, count: state.partners.length }));
const byId = new Map(stateRows.map(state => [state.id, state]));
const byName = [...stateRows].sort((a, b) => a.name.localeCompare(b.name));
// Tile cartogram: [column, row] on an 11 x 8 grid.
const tiles: Record<string, [number, number]> = {
  AK: [0, 0], ME: [10, 0], WI: [5, 1], VT: [9, 1], NH: [10, 1],
  WA: [0, 2], ID: [1, 2], MT: [2, 2], ND: [3, 2], MN: [4, 2], IL: [5, 2], MI: [6, 2], NY: [8, 2], MA: [9, 2],
  OR: [0, 3], NV: [1, 3], WY: [2, 3], SD: [3, 3], IA: [4, 3], IN: [5, 3], OH: [6, 3], PA: [7, 3], NJ: [8, 3], CT: [9, 3], RI: [10, 3],
  CA: [0, 4], UT: [1, 4], CO: [2, 4], NE: [3, 4], MO: [4, 4], KY: [5, 4], WV: [6, 4], VA: [7, 4], MD: [8, 4], DE: [9, 4],
  AZ: [1, 5], NM: [2, 5], KS: [3, 5], AR: [4, 5], TN: [5, 5], NC: [6, 5], SC: [7, 5],
  OK: [3, 6], LA: [4, 6], MS: [5, 6], AL: [6, 6], GA: [7, 6],
  HI: [0, 7], TX: [3, 7], FL: [8, 7],
};
const bands: { min: number; label: string }[] = [{ min: 15, label: "15 or more" }, { min: 13, label: "13 to 14" }, { min: 10, label: "10 to 12" }, { min: 0, label: "Fewer than 10" }];
const bandOf = (count: number) => bands.findIndex(band => count >= band.min);
const quickStates = ["TX", "FL", "CA", "NY", "AZ"];

function TileMap({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  return <div className="p4-tiles" role="group" aria-label="Partner pharmacies licensed, by state">
    {stateRows.filter(state => tiles[state.id]).map(state => <button key={state.id} type="button" className="p4-tile" data-band={bandOf(state.count)} aria-pressed={value === state.id}
      aria-label={`${state.name}: ${state.count} partner pharmacies licensed`} title={`${state.name}: ${state.count}`}
      style={{ gridColumn: tiles[state.id][0] + 1, gridRow: tiles[state.id][1] + 1 }} onClick={() => onChange(state.id)}>{state.id}</button>)}
  </div>;
}

/* ---------- Section data ---------- */

const mockProducts = ["NAD+ Injection", "Glutathione", "Sermorelin", "Tri-Mix"];

const lanes: { code: string; name: string; text: string; cart: string; steps: [string, string][] }[] = [
  { code: "503A", name: "Patient-specific prescription", text: "Compounded by a state-licensed pharmacy for one named patient, on a prescription signed by a licensed prescriber.", cart: "503A · patient cart", steps: [
    ["A prescriber signs", "One prescription, for one named patient."],
    ["Licensed for the patient’s state", "Only pharmacies licensed to ship there appear."],
    ["The pharmacy reviews and compounds", "A state-licensed 503A pharmacy reviews the prescription, then compounds and dispenses it."],
    ["Ships to the patient or the clinic", "Tracked in the same order list."],
  ] },
  { code: "503B", name: "Office-use order", text: "Compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration.", cart: "503B · office cart", steps: [
    ["The practice enrolls with the facility", "Required before the first office-use order."],
    ["An office-use order is placed", "For the practice, not for a named patient."],
    ["The facility compounds in batches", "An FDA-registered 503B outsourcing facility."],
    ["Ships to your practice", "For in-office administration."],
  ] },
];

const parties: { name: string; short: string; icon: LucideIcon | null }[] = [
  { name: "Your practice", short: "Practice", icon: Stethoscope },
  { name: "ScriptLinkRx", short: "Platform", icon: null },
  { name: "The pharmacy", short: "Pharmacy", icon: FlaskConical },
];
// In the order things happen. The number indexes `parties`.
const duties: [string, number][] = [
  ["Makes the clinical decision", 0], ["Prescribes and signs for an identified patient", 0], ["Chooses clinic-pay or patient-pay", 0],
  ["Filters the catalog by the patient’s state", 1], ["Routes the order to the pharmacy", 1],
  ["Reviews every prescription", 2], ["Compounds and dispenses", 2], ["Ships to the clinic or the patient", 2],
  ["Shows status, tracking and refills", 1], ["Retains the order’s records, per patient and per business", 1],
  ["Answers for its own licensing and compliance", 2],
];

const limits: { lead: string; not: string; tail: string; gloss: string }[] = [
  { lead: "ScriptLinkRx is ", not: "not", tail: " a pharmacy.", gloss: "Orders are filled by independently licensed 503A pharmacies and FDA-registered 503B outsourcing facilities." },
  { lead: "It is ", not: "not", tail: " a prescriber.", gloss: "The clinical decision and the prescription stay with your licensed prescriber." },
  { lead: "It does ", not: "not", tail: " compound, dispense or ship.", gloss: "The pharmacy does, and it is responsible for its own compliance." },
  { lead: "Compounded medications are ", not: "not", tail: " FDA-approved.", gloss: "The FDA does not review them for safety, effectiveness or quality before they are dispensed." },
];

const signPaths = {
  standard: { tab: "Most prescriptions", product: "Glutathione", steps: [
    ["Clinic", "Builds the order: patient, product, pharmacy."],
    ["Prescriber", "A licensed prescriber signs for the identified patient."],
    ["Pharmacy", "Reviews the prescription before it compounds and dispenses."],
  ] },
  controlled: { tab: "Controlled substances", product: "Testosterone Cypionate", steps: [
    ["Clinic", "Places the order in the catalog."],
    ["Order page", "Names the dispensing pharmacy to send the prescription to."],
    ["Prescriber", "With a DEA registration, sends the prescription from their own e-prescribing software."],
    ["Pharmacy", "Reviews the prescription before it compounds and dispenses."],
  ] },
} as const;
type SignPath = keyof typeof signPaths;

const records: { icon: LucideIcon; name: string; short: string; text: string }[] = [
  { icon: ClipboardList, name: "Directions", short: "Dir", text: "The directions for use, as the prescriber wrote them." },
  { icon: FlaskConical, name: "Reason to compound", short: "Reason", text: "Why a compounded preparation was ordered for this patient." },
  { icon: StickyNote, name: "Clinical notes", short: "Notes", text: "Notes the practice attached to the order." },
  { icon: FileText, name: "Rx record", short: "Rx", text: "The signed prescription: prescriber, patient, product and pharmacy." },
  { icon: Receipt, name: "Receipt", short: "Rcpt", text: "Paid by the clinic or through the patient payment link." },
  { icon: History, name: "Order history", short: "Hist", text: "Every order and refill for the patient, with its status." },
];
const patientOrders = orders.filter(order => order.kind === "503A");

const clauses: [string, string][] = [
  ["Platform, not pharmacy", "ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications."],
  ["Independent pharmacies", "Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance."],
  ["Not FDA-approved", "Compounded medications are not FDA-approved. The FDA does not review them for safety, effectiveness or quality before they are dispensed."],
  ["Not medical advice", "ScriptLinkRx’s guides are written for licensed healthcare providers and are educational. Prescribing decisions rest with the treating provider under federal and state law."],
  ["Coverage figures", "State counts on this page read a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account."],
  ["Marks", "Pharmacy logos and trademarks belong to their respective owners."],
];

const hardQuestions = [
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "Who is responsible for the pharmacy’s compliance?", a: "The pharmacy. Each partner is independently licensed and answers for its own licensing and compliance. ScriptLinkRx filters the catalog by the patient’s state, routes the order and keeps its records; your practice makes the clinical decision and prescribes." },
  { q: "How do you keep an order from going to a pharmacy that is not licensed in the patient’s state?", a: "Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "What is kept if a board or an auditor asks?", a: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained per patient and per business for audit and board inquiries." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. Prescribing decisions rest with the treating provider under federal and state law." },
];

const Logo = ({ size = 18 }: { size?: number }) => <img src={landingAsset("new_logo.svg")} width={size} height={Math.round(size * 0.8)} alt="" />;

/* ---------- Page ---------- */

export function Pine4Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [stateId, setStateId] = useState("TX");
  const [party, setParty] = useState<number | null>(null);
  const [path, setPath] = useState<SignPath>("standard");
  const [scope, setScope] = useState<"patient" | "business">("patient");
  const state = byId.get(stateId) ?? stateRows[0];
  const sign = signPaths[path];

  return <PineconeShell version={version} onVersionChange={onVersionChange} nav={nav} footer={footer}>
    {/* 1. Hero */}
    <section id="hero" className="pin-hero p4-hero" aria-labelledby="p4-hero-title">
      <div className="pin-wrap pin-hero-inner">
        <div className="pin-hero-visual"><NetworkCanvas reduced={reduced} /><p className="pin-hero-note">Schematic of how an order is routed. Not live activity.</p></div>
        <div className="pin-hero-fade" aria-hidden="true" />
        <div className="pin-hero-copy">
          <p className="pin-hero-eyebrow">Network and compliance</p>
          <h1 id="p4-hero-title">A licensed pharmacy network behind <span>one login</span></h1>
          <p className="pin-lede">ScriptLinkRx is an ordering platform for compounded medications, not a pharmacy. One account replaces a separate login and workflow for each pharmacy: you order from independently licensed 503A pharmacies and FDA-registered 503B outsourcing facilities. Below: who is behind an order, and who answers for what.</p>
          <div className="pin-actions"><Btn href="?view=request-demo">Request a demo</Btn><Btn href="#roles" tone="line">Who answers for what</Btn></div>
        </div>
      </div>
      <dl className="pin-wrap pin-stats p4-figures" aria-label="The network today">{facts.map((item, index) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd><dd className="p4-figure-note">{figureNotes[index]}</dd></div>)}</dl>
    </section>

    {/* 2. The network */}
    <section id="network" className="pin-sec" aria-labelledby="p4-network-title">
      <div className="pin-wrap">
        <Head id="p4-network-title" eyebrow="01 · The network" title={<>17 partner pharmacies. <span>Each one independently licensed.</span></>} action={<Btn href={`${SITE}/pharmacies`} tone="line">Partner pharmacies <ArrowUpRight size={15} aria-hidden="true" /></Btn>}>Every order is filled by a state-licensed 503A pharmacy or an FDA-registered 503B outsourcing facility. ScriptLinkRx puts them behind one catalog and one workflow; it does not own or operate them.</Head>
        <div className="p4-network">
          <div className="p4-dir">
            <p className="p4-bar"><span>Directory</span><em>Selected partners</em></p>
            <ol>{logos.map((item, index) => <li key={item.name}><i>{String(index + 1).padStart(2, "0")}</i><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ol>
            <p className="p4-dir-more"><b>+5</b> more partners on the network. Logos and trademarks belong to their respective owners.</p>
          </div>
          <div className="p4-map">
            <p className="p4-bar"><span>By state</span><em>Partners licensed to ship there</em></p>
            <div className="p4-map-body">
              <TileMap value={stateId} onChange={setStateId} />
              <ul className="p4-legend" aria-label="Legend">{bands.map((band, index) => <li key={band.label}><i data-band={index} />{band.label}</li>)}</ul>
            </div>
            <p className="p4-readout" aria-live="polite"><b>{state.count}</b><span><strong>{state.name}</strong>partner pharmacies licensed to ship there</span><a className="pin-arrow-link" href="#state">See the filter<ArrowRight size={15} aria-hidden="true" /></a></p>
          </div>
        </div>
        <p className="pin-note">Counts read a saved snapshot of the pharmacy directory, which lists the 50 states. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    {/* 3. Licensed for the patient's state */}
    <section id="state" className="pin-sec" aria-labelledby="p4-state-title">
      <div className="pin-wrap">
        <Head id="p4-state-title" eyebrow="02 · State licensing" title="Licensed for the patient’s state, or not shown">Each pharmacy records the states it is licensed in. When you pick a patient, the catalog only shows products from pharmacies licensed to ship to that patient’s state. Change the state and watch the filter.</Head>
        <figure className="p4-filter" aria-label="Illustrative diagram of the state filter">
          <div className="p4-gate p4-gate-in">
            <p className="pin-how-tag">01 · Patient</p>
            <div className="p4-card">
              <p className="p4-card-top"><Stethoscope size={14} strokeWidth={1.5} aria-hidden="true" />Example Patient A</p>
              <label htmlFor="p4-state-select">Ships to</label>
              <span className="pin-select p4-select"><select id="p4-state-select" value={stateId} onChange={event => setStateId(event.target.value)}>{byName.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></span>
              <div className="p4-quick" role="group" aria-label="Try a state">{quickStates.map(id => <button key={id} type="button" aria-pressed={stateId === id} onClick={() => setStateId(id)}>{id}</button>)}</div>
            </div>
          </div>
          <div className="p4-gate p4-gate-check" aria-live="polite">
            <p className="pin-how-tag">02 · License check</p>
            <div className="p4-card">
              <p className="p4-card-top"><Logo size={15} />ScriptLinkRx · {state.id}</p>
              <p className="p4-count"><b>{state.count}</b> partner pharmacies licensed to ship to {state.name}</p>
              <div key={state.id} className="p4-cells" aria-hidden="true">{Array.from({ length: state.count }, (_, index) => <i key={index} style={{ "--p4-i": index } as CSSProperties}><Check size={11} strokeWidth={3} /></i>)}</div>
              <p className="p4-hidden"><EyeOff size={14} aria-hidden="true" />Pharmacies without a {state.name} license: products not shown</p>
            </div>
          </div>
          <div className="p4-gate p4-gate-out">
            <p className="pin-how-tag">03 · Catalog</p>
            <div className="p4-card">
              <p className="p4-card-top"><Pill size={14} strokeWidth={1.5} aria-hidden="true" />Catalog · shipping to {state.id}</p>
              <ul className="p4-products">{mockProducts.map(product => <li key={product}><span>{product}</span><em>Licensed in {state.id}</em></li>)}</ul>
              <p className="p4-card-foot">Each pharmacy’s price is shown before the order is placed.</p>
            </div>
          </div>
          <figcaption>Illustrative. The patient and the product list are fictional; the count for each state reads a saved snapshot of the pharmacy directory.</figcaption>
        </figure>
      </div>
    </section>

    {/* 4. 503A and 503B */}
    <section id="sourcing" className="pin-sec" aria-labelledby="p4-sourcing-title">
      <div className="pin-wrap">
        <Head id="p4-sourcing-title" eyebrow="03 · 503A and 503B" title="503A and 503B, precisely" action={<Btn href={`${SITE}/blog/503a-vs-503b-compounding-pharmacies`} tone="line">503A vs 503B guide <ArrowUpRight size={15} aria-hidden="true" /></Btn>}>Two different legal routes, kept apart from cart to record. One account runs both.</Head>
        <div className="p4-lanes">
          {lanes.map((lane, laneIndex) => <Fragment key={lane.code}>{laneIndex === 1 && <div className="p4-wall" aria-hidden="true"><span>Separate carts</span><span>Separate checkouts</span><span>Separate records</span></div>}<article className="p4-lane" data-lane={lane.code}>
            <header><h3>{lane.code}</h3><p className="pin-how-tag">{lane.name}</p></header>
            <p className="p4-lane-text">{lane.text}</p>
            <ol>{lane.steps.map(([title, text], index) => <li key={title}><i>{index + 1}</i><strong>{title}</strong><span>{text}</span></li>)}</ol>
            <p className="pin-chip">{`{${lane.cart}}`}</p>
          </article></Fragment>)}
        </div>
        <p className="pin-note"><span className="pin-sr">503A and 503B orders run in separate carts, separate checkouts and separate records. </span>“FDA-registered” describes the outsourcing facility. Compounded medications, from either route, are not FDA-approved.</p>
      </div>
    </section>

    {/* 5. Who answers for what */}
    <section id="roles" className="pin-sec" aria-labelledby="p4-roles-title">
      <div className="pin-wrap">
        <Head id="p4-roles-title" eyebrow="04 · Responsibility" title="Who answers for what">One order, read top to bottom. Each step sits in the lane of the party that answers for it. Select a party to isolate its part.</Head>
        <div className="p4-swim-frame">
          <table className="p4-swim" data-party={party ?? "all"}>
            <caption className="pin-sr">Which party is responsible for each step of an order</caption>
            <thead><tr><th scope="col"><span className="pin-mono">Step</span></th>{parties.map((item, index) => <th key={item.name} scope="col">
              <button type="button" aria-pressed={party === index} onClick={() => setParty(party === index ? null : index)}>
                <span className="pin-matrix-icon">{item.icon ? <item.icon size={16} strokeWidth={1.25} aria-hidden="true" /> : <Logo />}</span>{item.name}
                <small>{duties.filter(duty => duty[1] === index).length} steps</small>
              </button>
            </th>)}</tr></thead>
            <tbody>{duties.map(([duty, owner], index) => <tr key={duty} data-owner={owner}>
              <th scope="row"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className="pin-sr">{duty}</span></th>
              {parties.map((item, column) => <td key={item.name} data-on={column === owner}>{column === owner ? <span className="p4-duty"><em>{item.short}</em>{duty}</span> : <span className="pin-sr">Not {item.name}</span>}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>

    {/* 6. What ScriptLinkRx is not */}
    <section id="limits" className="p4-limits" aria-labelledby="p4-limits-title">
      <div className="pin-wrap">
        <div className="p4-limits-head"><p className="pin-eyebrow">05 · The limits</p><h2 id="p4-limits-title">What ScriptLinkRx is not</h2></div>
        <ol>{limits.map((item, index) => <li key={item.tail}>
          <i>{String(index + 1).padStart(2, "0")}</i>
          <p className="p4-limit">{item.lead}<b>{item.not}</b>{item.tail}</p>
          <p className="p4-gloss">{item.gloss}</p>
        </li>)}</ol>
      </div>
    </section>

    {/* 7. Prescriber sign-off and controlled substances */}
    <section id="prescriber" className="pin-sec" aria-labelledby="p4-sign-title">
      <div className="pin-wrap p4-sign">
        <div className="p4-sign-copy">
          <p className="pin-eyebrow">06 · Prescriber sign-off</p>
          <h2 id="p4-sign-title">No prescription leaves without a prescriber</h2>
          <p>Every prescription is signed by a licensed prescriber for an identified patient. Controlled substances are available only to prescribers with a DEA registration, and that prescription is sent from the prescriber’s own e-prescribing software.</p>
          <div className="p4-tabs" role="group" aria-label="Choose a prescription type">{(Object.keys(signPaths) as SignPath[]).map(key => <button key={key} type="button" aria-pressed={path === key} onClick={() => setPath(key)}>{signPaths[key].tab}</button>)}</div>
          <ol className="p4-steps" aria-live="polite">{sign.steps.map(([who, text], index) => <li key={who + index}><i>{index + 1}</i><strong>{who}</strong><span>{text}</span></li>)}</ol>
        </div>
        <figure className="p4-rx" data-path={path} aria-label="Illustrative order page">
          <div className="p4-rx-top"><span><Logo size={15} />Order SL-1048 · 503A</span><em>{path === "controlled" ? "Controlled" : "Prescription"}</em></div>
          <dl>
            <div><dt>Patient</dt><dd>Example Patient A</dd></div>
            <div><dt>Product</dt><dd>{sign.product}</dd></div>
            <div><dt>Pharmacy</dt><dd>Example Partner Pharmacy</dd></div>
            <div><dt>Prescriber</dt><dd>Example Prescriber, MD</dd></div>
          </dl>
          {path === "standard" ? <div className="p4-rx-sign">
            <svg viewBox="0 0 220 56" aria-hidden="true"><path d="M6 40c14-22 22-30 26-24s-10 28-4 28 14-26 22-26-4 22 4 22 10-16 18-16 0 14 8 14 16-22 24-22-6 24 2 24 18-12 30-14 40-4 78-10" /></svg>
            <p><Check size={13} strokeWidth={3} aria-hidden="true" />Signed</p>
            <small>Signature of a licensed prescriber</small>
          </div> : <div className="p4-rx-dea">
            <p className="pin-how-tag">DEA registration required</p>
            <p>Send this prescription to <b>Example Partner Pharmacy</b> from your own e-prescribing software.</p>
            <small><span className="pin-dot" aria-hidden="true" />Waiting for the prescriber’s prescription</small>
          </div>}
          <figcaption>Illustrative. The patient, prescriber, pharmacy and order are fictional.</figcaption>
        </figure>
      </div>
    </section>

    {/* 8. Records */}
    <section id="records" className="pin-sec" aria-labelledby="p4-records-title">
      <div className="pin-wrap">
        <Head id="p4-records-title" eyebrow="07 · Records" title="Records for audits and board inquiries">Six things are retained with every patient order, and they can be read two ways: by patient or across the business.</Head>
        <figure className="p4-file" aria-label="Illustrative records view">
          <div className="p4-file-bar">
            <div className="p4-tabs" role="group" aria-label="Read the records">{(["patient", "business"] as const).map(key => <button key={key} type="button" aria-pressed={scope === key} onClick={() => setScope(key)}>{key === "patient" ? "Per patient" : "Per business"}</button>)}</div>
            <p>{scope === "patient" ? "Example Patient A · order SL-1048" : "Example Clinic · patient orders"}</p>
          </div>
          {scope === "patient" ? <ol className="p4-file-rows">{records.map((item, index) => <li key={item.name}>
            <i>{String(index + 1).padStart(2, "0")}</i><span className="p4-file-icon"><item.icon size={16} strokeWidth={1.4} aria-hidden="true" /></span>
            <strong>{item.name}</strong><span>{item.text}</span><em><Check size={11} strokeWidth={3} aria-hidden="true" />Retained</em>
          </li>)}</ol> : <div className="p4-grid-wrap"><table className="p4-grid">
            <caption className="pin-sr">Records retained for each patient order</caption>
            <thead><tr><th scope="col">Order</th>{records.map(item => <th key={item.name} scope="col"><item.icon size={15} strokeWidth={1.4} aria-hidden="true" /><span>{item.name}</span></th>)}</tr></thead>
            <tbody>{patientOrders.map(order => <tr key={order.id}><th scope="row"><b>{order.id}</b><span>{order.who}</span></th>{records.map(item => <td key={item.name}><span className="pin-yes"><Check size={11} strokeWidth={3} aria-hidden="true" /><span className="pin-sr">{item.name} retained</span></span></td>)}</tr>)}</tbody>
          </table></div>}
          <figcaption>Illustrative. Patients and orders are fictional. 503B office-use orders are kept in separate records.</figcaption>
        </figure>
      </div>
    </section>

    {/* 9. LegitScript and the fine print */}
    <section id="fineprint" className="pin-sec" aria-labelledby="p4-fine-title">
      <div className="pin-wrap p4-fine">
        <div className="p4-badge">
          <p className="pin-eyebrow">08 · Certification</p>
          <h2 id="p4-fine-title">LegitScript certified, and the fine print in plain words</h2>
          <div className="p4-badge-plate"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
          <p>ScriptLinkRx is LegitScript certified. It is the one certification this page claims.</p>
        </div>
        <ol className="p4-clauses">{clauses.map(([title, text], index) => <li key={title}><i>§{index + 1}</i><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
      </div>
    </section>

    {/* 10. Ask us the hard questions */}
    <section id="cta" className="pin-sec p4-ask" aria-labelledby="p4-ask-title">
      <div className="pin-wrap pin-faq">
        <div className="pin-faq-side">
          <p className="pin-eyebrow">09 · Questions</p>
          <h2 id="p4-ask-title">Ask us the hard questions</h2>
          <p>Bring your compliance lead to the demo, or write to us first. We will tell you where the platform’s part ends.</p>
          <a className="p4-mail" href="mailto:hello@scriptlinkrx.com"><Mail size={18} strokeWidth={1.5} aria-hidden="true" />hello@scriptlinkrx.com</a>
          <div className="pin-actions"><Btn href="?view=request-demo">Request a demo</Btn><Btn href="?view=register" tone="line">Get started</Btn></div>
        </div>
        <FaqList items={hardQuestions} idPrefix="p4-faq" />
      </div>
    </section>
  </PineconeShell>;
}
