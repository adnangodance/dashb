import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, FileText, FolderLock, Link2, MapPin, Menu, Minus, Plus, RefreshCw, Search, ShieldCheck, Stethoscope, Truck, UserRound, X, type LucideIcon } from "lucide-react";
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
import "./LandingVzero.css";

// Laid out after v0.app as read on 8 December 2026: a #fafafa page with white cards, #171717 ink,
// #4d4d4d secondary text, #00000014 hairlines, Geist at weight 600 with tight tracking, pill chips,
// a large composer box under a question headline, a "start with a template" gallery with category
// pills, and a three-word heading over a feature grid. Here the composer is the order form, the
// gallery holds example order set-ups per specialty (not a product feature), and the three words
// "Search. Sign. Track." each get a full-width band. Copy and facts follow RampLanding.tsx.
// Names, patients and orders in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Order flow", href: "#flow" },
  { label: "Example set-ups", href: "#setups" },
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

/* ---------- Hero composer (illustrative) ---------- */

type Row = { name: string; meta: string; tag: string; logo?: string; pick?: boolean; off?: boolean };
type Scenario = { label: string; icon: LucideIcon; query: string; rows: Row[]; chips: string[]; go: string };

const scenarios: Scenario[] = [
  { label: "Patient prescription", icon: UserRound, query: "Testosterone Cypionate", go: "Sign and send",
    chips: ["503A · Patient-specific", "Example Patient · TX", "Ships to patient", "Clinic pays"],
    rows: [
      { name: "Testosterone Cypionate", meta: "Injectable · Rush Pharmacy", tag: "Licensed in TX", logo: rush, pick: true },
      { name: "Testosterone Cypionate", meta: "Injectable · Pharmko", tag: "Licensed in TX", logo: pharmko },
      { name: "Pharmacy not licensed in TX", meta: "Left out of this patient’s catalog", tag: "Hidden", off: true },
    ] },
  { label: "Office-use order", icon: Building2, query: "Glutathione", go: "Submit order",
    chips: ["503B · Office use", "Your practice", "Ships to clinic", "Clinic pays"],
    rows: [
      { name: "Glutathione", meta: "Injectable · 503B outsourcing facility", tag: "Enrolled", pick: true },
      { name: "Glutathione", meta: "Injectable · 503B outsourcing facility", tag: "Enroll to order" },
      { name: "503A pharmacies", meta: "Patient-specific orders use the patient cart", tag: "Other cart", off: true },
    ] },
  { label: "Patient pays by link", icon: Link2, query: "NAD+ Injection", go: "Send payment link",
    chips: ["503A · Patient-specific", "Example Patient · TX", "Ships to patient", "Patient pays by link"],
    rows: [
      { name: "NAD+ Injection", meta: "Injectable · Pharmko", tag: "Licensed in TX", logo: pharmko, pick: true },
      { name: "NAD+ Injection", meta: "Injectable · Rush Pharmacy", tag: "Licensed in TX", logo: rush },
      { name: "Pharmacy not licensed in TX", meta: "Left out of this patient’s catalog", tag: "Hidden", off: true },
    ] },
  { label: "Refill", icon: RefreshCw, query: "Example Patient", go: "Start refill",
    chips: ["503A · Refill", "Same patient record", "Ships to patient", "Clinic pays"],
    rows: [
      { name: "Example Patient", meta: "Patient record · Austin, TX", tag: "Record", pick: true },
      { name: "Testosterone Cypionate", meta: "Last order · Delivered", tag: "Refill" },
      { name: "Directions and clinical notes", meta: "Kept on the same record", tag: "On file" },
    ] },
];

/* ---------- Example set-ups (illustrative, not a saved-template feature) ---------- */

type Setup = { title: string; initials: string; practice: string; types: string[]; source: "503A" | "503B"; ship: "Clinic" | "Patient"; pay: "Clinic" | "Patient link"; extras: string[]; text: string; href: string };

const practiceFilters = ["All", "Clinics", "Med spas", "Men’s health", "Telehealth"];

const setups: Setup[] = [
  { title: "Hormone Therapy", initials: "HT", practice: "Men’s health practice", types: ["Men’s health", "Clinics"], source: "503A", ship: "Patient", pay: "Patient link", extras: ["Injectable", "Topical", "Oral"], text: "Patient-specific orders for one named patient, shipped to their address and paid through a secure link.", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { title: "Weight Management", initials: "WM", practice: "Telehealth company", types: ["Telehealth", "Clinics"], source: "503A", ship: "Patient", pay: "Patient link", extras: ["Patient-specific", "Refills on record"], text: "Patient-specific prescriptions for medically supervised programs, shipped straight to the patient.", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { title: "Sexual Health", initials: "SH", practice: "Clinic", types: ["Clinics", "Men’s health", "Telehealth"], source: "503A", ship: "Patient", pay: "Clinic", extras: ["Patient-specific", "Tracking"], text: "Patient-specific preparations shipped to the patient, paid by the clinic, which bills the patient itself.", href: `${SITE}/blog#sexual-wellness` },
  { title: "Hair & Skin", initials: "HS", practice: "Med spa", types: ["Med spas", "Clinics"], source: "503A", ship: "Clinic", pay: "Clinic", extras: ["Topical", "Oral"], text: "Topical and oral formulations for dermatology and aesthetic practices, shipped to the clinic.", href: `${SITE}/blog#skin-aesthetics` },
  { title: "General Health & Wellness", initials: "GW", practice: "Clinic", types: ["Clinics", "Med spas"], source: "503A", ship: "Clinic", pay: "Patient link", extras: ["Topical", "Oral", "Injectable"], text: "Topical, oral and injectable preparations for wellness practices, with refills on the same patient record.", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
  { title: "Office-use stock", initials: "OU", practice: "Med spa", types: ["Med spas", "Clinics", "Men’s health"], source: "503B", ship: "Clinic", pay: "Clinic", extras: ["Office use", "Enroll first"], text: "Office-use products from an FDA-registered 503B facility, after you enroll with it, shipped to your practice.", href: `${SITE}/solutions/503b-office-use-ordering` },
];

/* ---------- Content ---------- */

const flowWords = ["Search.", "Sign.", "Track."];

const features = [
  { kind: "login", title: "One login, 17 pharmacies", text: "Every partner pharmacy sits behind the same account, the same catalog and the same workflow." },
  { kind: "price", title: "Prices before you order", text: "Each pharmacy’s price is shown on the product before the order is placed." },
  { kind: "pay", title: "Clinic-pay or a patient link", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link." },
  { kind: "records", title: "Records that keep themselves", text: "Directions, reason to compound, clinical notes, receipts and order history, kept per patient and per business." },
  { kind: "refill", title: "Refills on the same record", text: "Refills start from the patient record, and refill reminders and delivery confirmations go out automatically." },
  { kind: "dea", title: "Controlled substances", text: "For prescribers with a DEA registration. The order page names the pharmacy to send the prescription to." },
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
  { label: "Platform", links: [{ label: "Order flow", href: "#flow" }, { label: "Example set-ups", href: "#setups" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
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

// True while the element overlaps the (margin-trimmed) viewport and the tab is visible; timers wait for it.
function useOnScreen<T extends Element>(rootMargin = "0px") {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { rootMargin });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [rootMargin]);
  return [ref, active] as const;
}

// Steps a scene from 0 to `last`, holds the finished state for a few ticks, then starts again.
// Reduced motion shows the finished state and never ticks.
function usePhase(last: number, ms: number, run: boolean, reduced: boolean) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (reduced || !run) return;
    const timer = window.setTimeout(() => setPhase(current => (current + 1) % (last + 4)), ms);
    return () => window.clearTimeout(timer);
  }, [phase, run, reduced, last, ms]);
  return reduced ? last : Math.min(phase, last);
}

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="vzr-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /><span>ScriptLinkRx</span></a>;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="vzr-eyebrow">{children}</p>;
}

function Composer({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLDivElement>();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const auto = useRef(true);
  const scene = scenarios[index];
  const done = reduced || typed >= scene.query.length;

  useEffect(() => {
    if (reduced || !active) return;
    if (typed < scene.query.length) {
      const timer = window.setTimeout(() => setTyped(count => count + 1), 52);
      return () => window.clearTimeout(timer);
    }
    if (!auto.current) return;
    const timer = window.setTimeout(() => { setIndex(current => (current + 1) % scenarios.length); setTyped(0); }, 5600);
    return () => window.clearTimeout(timer);
  }, [typed, index, active, reduced, scene.query.length]);

  const choose = (next: number) => { auto.current = false; setIndex(next); setTyped(0); };

  return <div ref={ref} className="vzr-composer">
    <figure className="vzr-box" aria-label={`Illustrative preview of the order form: ${scene.label}`}>
      <div aria-hidden="true">
        <p className="vzr-box-field"><Search size={18} /><span className="vzr-box-query">{reduced ? scene.query : scene.query.slice(0, typed)}<i className="vzr-caret" data-on={!done} /></span><em>5,000+ products</em></p>
        <ul className="vzr-box-rows" data-show={done} key={index}>
          {scene.rows.map((row, i) => <li key={`${row.name}-${i}`} data-pick={row.pick || undefined} data-off={row.off || undefined} style={{ "--vzr-i": i } as CSSProperties}>
            {row.logo ? <img src={row.logo} alt="" /> : <b>{row.off ? <Minus size={13} /> : <Building2 size={13} />}</b>}
            <span><strong>{row.name}</strong><small>{row.meta}</small></span>
            <em>{row.pick && <Check size={12} />}{row.tag}</em>
          </li>)}
        </ul>
        <div className="vzr-box-bar">
          <ul>{scene.chips.map(chip => <li key={chip}>{chip}</li>)}</ul>
          <span className="vzr-box-go" data-ready={done}>{scene.go}<ArrowRight size={15} /></span>
        </div>
      </div>
    </figure>
    <div className="vzr-pills" role="group" aria-label="Example orders">
      {scenarios.map((item, i) => <button key={item.label} type="button" aria-pressed={i === index} onClick={() => choose(i)}><item.icon size={14} aria-hidden="true" />{item.label}</button>)}
    </div>
    <p className="vzr-note">Illustrative preview. Patients and orders are fictional.</p>
  </div>;
}

function Seg({ options, value }: { options: string[]; value: string }) {
  return <span className="vzr-seg">{options.map(option => <b key={option} data-on={option === value}>{option}</b>)}</span>;
}

function SetupCard({ item }: { item: Setup }) {
  return <li className="vzr-tpl">
    <a href={item.href}>
      <div className="vzr-tpl-thumb" aria-hidden="true">
        <div className="vzr-tpl-win">
          <p className="vzr-tpl-head"><span>New order</span><em>{item.title}</em></p>
          <div className="vzr-tpl-row"><small>Sourcing</small><Seg options={["503A", "503B"]} value={item.source} /></div>
          <div className="vzr-tpl-row"><small>Ships to</small><Seg options={["Clinic", "Patient"]} value={item.ship} /></div>
          <div className="vzr-tpl-row"><small>Who pays</small><Seg options={["Clinic", "Patient link"]} value={item.pay} /></div>
          <p className="vzr-tpl-extras">{item.extras.map(extra => <i key={extra}>{extra}</i>)}</p>
        </div>
      </div>
      <div className="vzr-tpl-meta">
        <span className="vzr-tpl-avatar" aria-hidden="true">{item.initials}</span>
        <div><h3>{item.title}</h3><p>{item.practice} · example set-up</p></div>
        <span className="vzr-tpl-tag">{item.source}</span>
      </div>
      <p className="vzr-tpl-text">{item.text}</p>
      <span className="vzr-tpl-link">Read the guide <ArrowUpRight size={14} aria-hidden="true" /></span>
    </a>
  </li>;
}

/* ---------- Flow scenes (illustrative) ---------- */

const searchRows = [
  { pharmacy: "Rush Pharmacy", logo: rush, pick: true },
  { pharmacy: "Pharmko", logo: pharmko },
  { pharmacy: "Pharmacy C", off: true },
  { pharmacy: "Pharmacy D", off: true },
];

function SearchScene({ run, reduced }: { run: boolean; reduced: boolean }) {
  const phase = usePhase(4, 1100, run, reduced);
  return <div className="vzr-win vzr-search">
    <p className="vzr-win-bar"><span>Catalog</span><em><UserRound size={12} />Example Patient · Austin, TX</em></p>
    <p className="vzr-s-field"><Search size={15} /><span className="vzr-s-type" data-on={phase >= 1}>Testosterone</span><i className="vzr-caret" data-on={phase < 2} /></p>
    <p className="vzr-s-chips"><span data-on={phase >= 2}><MapPin size={12} />Ships to TX</span><span>Injectable</span><span>Topical</span></p>
    <ul className="vzr-s-rows">
      {searchRows.map(row => <li key={row.pharmacy} data-off={!!row.off && phase >= 3} data-pick={!!row.pick && phase >= 4}>
        {row.logo ? <img src={row.logo} alt="" /> : <b />}
        <span><strong>Testosterone Cypionate</strong><small>{row.pharmacy}</small></span>
        <em>{row.off ? (phase >= 3 ? "Not licensed in TX" : "Price shown") : row.pick && phase >= 4 ? <><Check size={12} />Selected</> : "Price shown"}</em>
      </li>)}
    </ul>
    <p className="vzr-win-foot">{phase >= 3 ? "Only pharmacies licensed in Texas are shown" : "Searching every partner pharmacy"}</p>
  </div>;
}

const signFields = [["Prescriber", "Example Prescriber"], ["Patient", "Example Patient · TX"], ["Product", "Testosterone Cypionate"], ["Ships to", "Patient’s address"], ["Who pays", "Clinic pays"]];

function SignScene({ run, reduced }: { run: boolean; reduced: boolean }) {
  const phase = usePhase(4, 1100, run, reduced);
  return <div className="vzr-win vzr-sign">
    <p className="vzr-win-bar"><span>New order</span><em>503A · Patient-specific</em></p>
    <dl className="vzr-g-form">{signFields.map(([term, value], i) => <div key={term} data-on={phase >= (i < 2 ? 1 : 2)}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    <div className="vzr-g-pad" data-on={phase >= 3}>
      <svg viewBox="0 0 220 50" fill="none"><path pathLength={1} d="M8 36c10-20 18-27 23-22s-9 24-2 24 15-24 22-22-4 20 2 20 11-13 17-13 2 11 9 11 13-9 22-9 11 7 20 7 18-5 29-7 20-3 30-3" /></svg>
      <small>Prescriber signature</small>
    </div>
    <p className="vzr-g-sent" data-on={phase >= 4}><Check size={14} />Sent to Rush Pharmacy<em>No paperwork, no faxes</em></p>
  </div>;
}

const trackStages = [["Submitted", "Order sent from the portal"], ["Pharmacy review", "The pharmacy reviews the prescription"], ["Compounding", "Prepared to the prescription"], ["Shipped", "Live tracking on your dashboard"], ["Delivered", "To the clinic or the patient"]];

function TrackScene({ run, reduced }: { run: boolean; reduced: boolean }) {
  const phase = usePhase(5, 1000, run, reduced);
  const reached = Math.min(phase, 4);
  return <div className="vzr-win vzr-track" style={{ "--vzr-p": reached / 4 } as CSSProperties}>
    <p className="vzr-win-bar"><span>Order · Example Patient</span><em><i />Live</em></p>
    <ol className="vzr-t-steps">
      {trackStages.map(([title, text], i) => <li key={title} data-done={i < reached || reached === 4} data-now={i === reached && reached < 4}><i>{(i < reached || reached === 4) && <Check size={11} />}</i><strong>{title}</strong><small>{text}</small></li>)}
    </ol>
    <div className="vzr-t-route"><span>Pharmacy</span><p><b><Truck size={14} /></b></p><span>Door</span></div>
    <ul className="vzr-t-notes"><li data-on={phase >= 4}><Check size={13} />Delivery confirmation sent</li><li data-on={phase >= 5}><RefreshCw size={13} />Refill reminder scheduled</li></ul>
  </div>;
}

function FlowBand({ index, title, text, points, onActive, reduced, Scene }: { index: number; title: string; text: string; points: string[]; onActive: (index: number) => void; reduced: boolean; Scene: ComponentType<{ run: boolean; reduced: boolean }> }) {
  const [ref, run] = useOnScreen<HTMLElement>("-30% 0px -30% 0px");
  useEffect(() => { if (run) onActive(index); }, [run, index, onActive]);
  return <article ref={ref} id={`vzr-flow-${index}`} className="vzr-band" data-run={run} aria-labelledby={`vzr-word-${index}`}>
    <div className="vzr-wrap vzr-band-grid">
      <div className="vzr-band-head">
        <h3 id={`vzr-word-${index}`} className="vzr-word">{flowWords[index]}</h3>
        <span className="vzr-band-step">{String(index + 1).padStart(2, "0")} / 03</span>
      </div>
      <div className="vzr-band-copy">
        <p className="vzr-band-title">{title}</p>
        <p>{text}</p>
        <ul>{points.map(point => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
      </div>
      <figure className="vzr-scene" aria-label={`Illustration: ${title}`}>
        <div aria-hidden="true"><Scene run={run} reduced={reduced} /></div>
        <figcaption>Illustrative. Patient, prescriber and order are fictional.</figcaption>
      </figure>
    </div>
  </article>;
}

function FeatureArt({ kind }: { kind: string }) {
  if (kind === "login") return <div className="vzr-art vzr-art-login"><ul>{Array.from({ length: 17 }, (_, i) => <li key={i} />)}</ul><span className="vzr-art-hub"><img src={landingAsset("new_logo.svg")} width="14" height="11" alt="" />1 login</span></div>;
  if (kind === "price") return <div className="vzr-art vzr-art-price">{["Pharmacy A", "Pharmacy B", "Pharmacy C"].map((name, i) => <p key={name} data-on={i === 1}><span>{name}</span><i style={{ width: `${[68, 52, 80][i]}%` }} /><em>{i === 1 ? <Check size={12} /> : null}</em></p>)}</div>;
  if (kind === "pay") return <div className="vzr-art vzr-art-pay"><p><span><Building2 size={14} />Clinic pays</span><span><Link2 size={14} />Patient link</span><i /></p><small>Chosen per order at checkout</small></div>;
  if (kind === "records") return <div className="vzr-art vzr-art-records"><p><FolderLock size={13} />Order record</p>{["Directions", "Reason to compound", "Clinical notes", "Receipts"].map(item => <span key={item}><FileText size={13} />{item}<Check size={12} /></span>)}</div>;
  if (kind === "refill") return <div className="vzr-art vzr-art-refill"><RefreshCw size={22} /><p><strong>Example Patient</strong><span>Last order · Delivered</span><span data-on="true">Refill · same record</span></p></div>;
  return <div className="vzr-art vzr-art-dea"><span>Order placed in the catalog</span><b /><span>Prescriber sends the prescription from their own e-prescribing software</span></div>;
}

/* ---------- Page ---------- */

export function VzeroLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [practice, setPractice] = useState("All");
  const [flowStep, setFlowStep] = useState(0);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  const shown = setups.filter(item => practice === "All" || item.types.includes(practice));

  return <>
    <header className="vzr-header" data-scrolled={scrolled || menuOpen}>
      <div className="vzr-wrap vzr-header-row">
        <Brand />
        <nav className="vzr-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="vzr-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="vzr-btn vzr-btn-line vzr-btn-sm vzr-header-login" href="?view=login">Log in</a>
          <a className="vzr-btn vzr-btn-ink vzr-btn-sm vzr-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="vzr-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="vzr-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="vzr-mobile-nav" className="vzr-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="vzr-btn vzr-btn-ink" href="?view=request-demo">Book a demo</a>
        <a className="vzr-btn vzr-btn-line" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="vzr-hero" aria-labelledby="vzr-hero-title">
      <div className="vzr-hero-dots" aria-hidden="true" />
      <div className="vzr-wrap vzr-hero-inner">
        <a className="vzr-announce" href="#coverage"><span>Network</span>17 pharmacies · 50 states and DC<ArrowRight size={14} aria-hidden="true" /></a>
        <h1 id="vzr-hero-title">What are you ordering today?</h1>
        <p className="vzr-lede">Patient-specific 503A prescriptions and 503B office-use orders from one account, filled by partner pharmacies licensed in all 50 states. For clinics, med spas and telehealth practices.</p>
        <div className="vzr-actions"><a className="vzr-btn vzr-btn-ink" href="?view=request-demo">Book a demo</a><a className="vzr-btn vzr-btn-line" href="?view=register">Get started <ArrowRight size={15} aria-hidden="true" /></a></div>
        <Composer reduced={reduced} />
        <dl className="vzr-facts">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
      </div>
    </section>

    <section id="setups" className="vzr-section" aria-labelledby="vzr-setups-title">
      <div className="vzr-wrap">
        <div className="vzr-setups-head">
          <h2 id="vzr-setups-title" className="vzr-h-sm">Start from an example set-up</h2>
          <div className="vzr-filter" role="group" aria-label="Filter example set-ups by practice type">
            {practiceFilters.map(item => <button key={item} type="button" aria-pressed={practice === item} onClick={() => setPractice(item)}>{item}</button>)}
          </div>
          <a className="vzr-ghost" href="?view=sales-catalog">View catalog <ArrowRight size={14} aria-hidden="true" /></a>
        </div>
        <p className="vzr-setups-note"><span>Example set-ups</span>Illustrative starting points showing the choices behind an order: sourcing, where it ships and who pays. They are examples, not saved templates. <span className="vzr-sr" aria-live="polite">{`Showing ${shown.length} of ${setups.length} example set-ups`}</span></p>
        <ul className="vzr-tpls">{shown.map(item => <SetupCard key={item.title} item={item} />)}</ul>
        <p className="vzr-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="flow" className="vzr-flow" aria-labelledby="vzr-flow-title">
      <div className="vzr-flow-bar">
        <div className="vzr-wrap">
          <h2 id="vzr-flow-title">{flowWords.map((word, i) => <a key={word} href={`#vzr-flow-${i}`} data-on={flowStep === i}>{word}</a>)}</h2>
          <p>Three steps for every order, whichever partner pharmacy fills it.</p>
        </div>
      </div>
      <FlowBand index={0} onActive={setFlowStep} reduced={reduced} Scene={SearchScene} title="Search a catalog that already knows the state" text="Pick the patient and search 5,000+ products. The catalog only shows products from pharmacies licensed to ship to that patient’s state, with each price in view." points={["One catalog across 17 partner pharmacies", "Filtered by the patient’s state"]} />
      <FlowBand index={1} onActive={setFlowStep} reduced={reduced} Scene={SignScene} title="Prescribe and send in under a minute" text="Prescriber, patient and product on one form. A licensed prescriber signs for an identified patient, and the order goes to the pharmacy. No paperwork, no faxes." points={["Clinic-pay or a secure patient link", "Ship to the clinic or the patient"]} />
      <FlowBand index={2} onActive={setFlowStep} reduced={reduced} Scene={TrackScene} title="Track it from review to the door" text="Pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard. Delivery confirmations and refill reminders go out automatically." points={["Refills from the same patient record", "Records kept per patient and per business"]} />
    </section>

    <section id="platform" className="vzr-section" aria-labelledby="vzr-platform-title">
      <div className="vzr-wrap">
        <div className="vzr-head"><Eyebrow>Platform</Eyebrow><h2 id="vzr-platform-title">Everything else an order needs.</h2><p>Patient prescriptions and office-use stock, from the first search to the patient’s door, in one account.</p></div>
        <ul className="vzr-bento">{features.map(item => <li key={item.kind}><div className="vzr-bento-art" aria-hidden="true"><FeatureArt kind={item.kind} /></div><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
      </div>
    </section>

    <section id="roles" className="vzr-section" aria-labelledby="vzr-roles-title">
      <div className="vzr-wrap">
        <div className="vzr-head"><Eyebrow>Who does what</Eyebrow><h2 id="vzr-roles-title">Not a pharmacy. Not a prescriber. The platform between them.</h2><p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p></div>
        <div className="vzr-roles">
          <article><span className="vzr-role-icon"><Stethoscope size={18} aria-hidden="true" /></span><p className="vzr-role-tag">01 · Practice</p><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="vzr-role-us"><span className="vzr-role-icon"><img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" /></span><p className="vzr-role-tag">02 · Platform</p><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
          <article><span className="vzr-role-icon"><ShieldCheck size={18} aria-hidden="true" /></span><p className="vzr-role-tag">03 · Pharmacy</p><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="sourcing" className="vzr-section" aria-labelledby="vzr-sourcing-title">
      <div className="vzr-wrap vzr-split">
        <div className="vzr-head vzr-head-stack"><Eyebrow>503A & 503B</Eyebrow><h2 id="vzr-sourcing-title">503A for your patients. 503B for your practice.</h2><p>One account runs both, in separate carts, checkouts and records.</p>
          <p className="vzr-links"><a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide <ArrowUpRight size={14} aria-hidden="true" /></a><a href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide <ArrowUpRight size={14} aria-hidden="true" /></a></p>
        </div>
        <div className="vzr-table-wrap">
          <table className="vzr-table">
            <caption className="vzr-sr">503A and 503B ordering compared</caption>
            <thead><tr><td /><th scope="col"><UserRound size={14} aria-hidden="true" />503A · Patient cart</th><th scope="col"><Building2 size={14} aria-hidden="true" />503B · Office cart</th></tr></thead>
            <tbody>
              {[["For", "One named patient", "In-office care"], ["Filled by", "State-licensed compounding pharmacy", "FDA-registered outsourcing facility"], ["Ships to", "Clinic or patient", "Your practice"], ["Before ordering", "Prescriber signs for an identified patient", "Enroll with that facility"], ["Kept", "Its own cart, checkout and records", "Its own cart, checkout and records"]].map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="network" className="vzr-section" aria-labelledby="vzr-network-title">
      <div className="vzr-wrap">
        <div className="vzr-head"><Eyebrow>Network</Eyebrow><h2 id="vzr-network-title">Every order, filled by an independently licensed partner.</h2><p>Independently licensed 503A pharmacies and FDA-registered 503B outsourcing facilities, each responsible for its own compliance.</p></div>
        <ul className="vzr-logos" aria-label="Selected partner pharmacies">{logos.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        <p className="vzr-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
        <div className="vzr-proof">
          <dl className="vzr-stats">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
          <div className="vzr-badge"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><p><strong>LegitScript certified</strong>ScriptLinkRx is LegitScript certified. Every prescription is reviewed by the dispensing pharmacy.</p></div>
        </div>
      </div>
    </section>

    <section id="coverage" className="vzr-section" aria-labelledby="vzr-coverage-title">
      <div className="vzr-wrap">
        <div className="vzr-head"><Eyebrow>Coverage</Eyebrow><h2 id="vzr-coverage-title">Your patient’s state decides what you see.</h2><p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p></div>
        <div className="vzr-coverage"><LandingCoverage /></div>
        <p className="vzr-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="start" className="vzr-section" aria-labelledby="vzr-start-title">
      <div className="vzr-wrap">
        <div className="vzr-head"><Eyebrow>Getting started</Eyebrow><h2 id="vzr-start-title">Three steps to your first order.</h2><p>Nothing to install. Ordering opens once your account is activated.</p></div>
        <ol className="vzr-steps">
          <li><span className="vzr-step-n">01</span><h3>Book a demo</h3><p>A walkthrough of the catalog, the order form and tracking, with your questions answered.</p><a className="vzr-ghost" href="?view=request-demo">Book a demo <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><span className="vzr-step-n">02</span><h3>Register and onboard</h3><p>Register online and complete onboarding with your business and prescriber details.</p><a className="vzr-ghost" href="?view=register">Get started <ArrowRight size={14} aria-hidden="true" /></a></li>
          <li><span className="vzr-step-n">03</span><h3>Search. Sign. Track.</h3><p>Patient prescriptions and office-use orders from the same login, once the account is active.</p><a className="vzr-ghost" href="?view=sales-catalog">View the catalog <ArrowRight size={14} aria-hidden="true" /></a></li>
        </ol>
      </div>
    </section>

    <section id="faq" className="vzr-section" aria-labelledby="vzr-faq-title">
      <div className="vzr-wrap vzr-faq">
        <div className="vzr-head vzr-head-stack"><Eyebrow>FAQ</Eyebrow><h2 id="vzr-faq-title">Questions, answered.</h2><p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p></div>
        <div className="vzr-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`vzr-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}{open === index ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}</button></h3>
            <div id={`vzr-faq-${index}`} className="vzr-faq-answer" role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="vzr-closing" aria-labelledby="vzr-closing-title">
      <div className="vzr-closing-dots" aria-hidden="true" />
      <div className="vzr-wrap">
        <h2 id="vzr-closing-title">Search. Sign. Track. <span>From one login.</span></h2>
        <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        <div className="vzr-actions"><a className="vzr-btn vzr-btn-ink vzr-btn-lg" href="?view=request-demo">Book a demo</a><a className="vzr-btn vzr-btn-line vzr-btn-lg" href="?view=register">Get started</a></div>
      </div>
    </section>

    <footer className="vzr-footer">
      <div className="vzr-wrap">
        <div className="vzr-footer-top">
          <div className="vzr-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="vzr-footer-col"><h2>{group.label}</h2><ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul></div>)}
        </div>
        <p className="vzr-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
        <div className="vzr-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><p><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></p></div>
      </div>
    </footer>
  </>;
}
