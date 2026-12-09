import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, BadgeCheck, Bell, Boxes, Building2, Check, ChevronDown, ClipboardList, CreditCard, FolderLock, House, Link2, MapPin, Menu, Package, PenLine, Pill, RefreshCw, ShieldCheck, Stethoscope, Truck, UserRound, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/geist";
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
import "./LandingDecagon.css";

// Laid out after decagon.ai as read on 8 December 2026: a near-black canvas, book-weight headlines with
// tight tracking, frosted notification bubbles over a soft glow field in the hero, a logo ribbon, and a
// dark timeline section with one thin centre line and a point per step. Here the line is the spine of
// the page: it fills as you scroll, lights a node per step and starts that step's small looping scene.
// A warm ember accent replaces the reference's indigo. Copy and figures follow the live scriptlinkrx.com
// as used by the other versions. Practices, patients and orders in the mock-ups are fictional.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Shipping", href: "#routes" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts: { value: string; label: string; note: string; icon: LucideIcon }[] = [
  { value: "17", label: "partner pharmacies", note: "503A pharmacies and 503B outsourcing facilities", icon: Pill },
  { value: "5,000+", label: "product SKUs", note: "In one catalog, behind one login", icon: Boxes },
  { value: "1,250+", label: "clinics", note: "Practices ordering on the platform", icon: Stethoscope },
  { value: "50", label: "states and DC", note: "Partner licenses across all 50 states and DC", icon: MapPin },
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
  { label: "Platform", links: [{ label: "How it works", href: "#how-it-works" }, { label: "Clinic or patient shipping", href: "#routes" }, { label: "Features", href: "#features" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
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

// True while the element is on screen and the tab is visible; loops and timers wait for it.
function useOnScreen<T extends Element>() {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return [ref, active] as const;
}

// Steps through phases 0..last while `run` is true, holds the finished picture, then starts again.
// With reduced motion it stays on the last phase, so the scene is shown complete.
function useLoop(last: number, ms: number, run: boolean, reduced: boolean) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (!run || reduced) return;
    const wait = phase >= last ? ms * 3.2 : phase === 0 ? ms * 0.7 : ms;
    const timer = window.setTimeout(() => setPhase(current => (current >= last ? 0 : current + 1)), wait);
    return () => window.clearTimeout(timer);
  }, [phase, run, reduced, last, ms]);
  return reduced ? last : phase;
}

// The spine fills down to a line 62% of the way down the screen; `reached` counts the step nodes above
// that line. The fill is written to --dcg-fill so React only re-renders when a node lights.
function useSpine<T extends HTMLElement>(reduced: boolean, total: number) {
  const ref = useRef<T>(null);
  const [reached, setReached] = useState(0);
  useEffect(() => {
    const element = ref.current;
    if (!element || reduced) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.62;
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--dcg-fill", Math.min(1, Math.max(0, (line - rect.top) / Math.max(1, rect.height))).toFixed(4));
      let count = 0;
      element.querySelectorAll<HTMLElement>("[data-node]").forEach(node => { const box = node.getBoundingClientRect(); if (box.top + box.height / 2 <= line) count += 1; });
      setReached(count);
    };
    const queue = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); if (frame) window.cancelAnimationFrame(frame); };
  }, [reduced]);
  return [ref, reduced ? total : reached] as const;
}

/* ---------- Small parts ---------- */

function Mark({ size = 24 }: { size?: number }) {
  return <svg className="dcg-mark" width={size} height={Math.round(size * 0.8)} viewBox="0 0 30 24" aria-hidden="true"><path d="M8.152 24V19.416L25.267 12.708V10.618L7.612 17.596L0.169 18.202V7.584L5.483 7.281L22.528 0V4.854L4.873 11.528V13.348L24.657 6.371H29.831V16.989H25.57L8.152 24Z" fill="currentColor" /></svg>;
}

function Brand() {
  return <a className="dcg-brand" href="#hero" aria-label="ScriptLinkRx home"><Mark /><span>ScriptLinkRx</span></a>;
}

function Kicker({ children }: { children: string }) {
  return <p className="dcg-kicker"><i aria-hidden="true" />{children}</p>;
}

function Actions({ center = false }: { center?: boolean }) {
  return <div className={`dcg-actions${center ? " dcg-actions-center" : ""}`}>
    <a className="dcg-button dcg-button-warm" href="?view=request-demo">Book a demo<ArrowRight size={16} aria-hidden="true" /></a>
    <a className="dcg-button dcg-button-glass" href="?view=register">Get started</a>
  </div>;
}

/* ---------- Hero: frosted updates over a glow field (illustrative) ---------- */

const pings: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MapPin, title: "Catalog filtered to Texas", text: "Pharmacies licensed in TX only" },
  { icon: PenLine, title: "Signed by the prescriber", text: "Sent to the pharmacy, no fax" },
  { icon: ShieldCheck, title: "Pharmacy review", text: "Reviewed before compounding" },
  { icon: Pill, title: "Compounding", text: "Prepared to the prescription" },
  { icon: Truck, title: "Shipped to the patient", text: "Live tracking on your dashboard" },
  { icon: RefreshCw, title: "Refill reminder scheduled", text: "From the same patient record" },
];

function HeroStage({ reduced }: { reduced: boolean }) {
  const [ref, active] = useOnScreen<HTMLElement>();
  const [tick, setTick] = useState(2);
  useEffect(() => {
    if (!active || reduced) return;
    const timer = window.setInterval(() => setTick(value => value + 1), 2600);
    return () => window.clearInterval(timer);
  }, [active, reduced]);
  const current = tick % pings.length;
  return <figure ref={ref} className="dcg-stage" data-run={active && !reduced} aria-label="Illustrative preview: status updates for one order, from the catalog to a refill reminder">
    <div className="dcg-stage-glow" aria-hidden="true"><i /><i /><i /></div>
    <div className="dcg-stage-body" aria-hidden="true">
      <p className="dcg-stage-head"><span className="dcg-avatar">EP</span><span><strong>Example Patient</strong><small>Austin, Texas · 503A</small></span><em><i />Live</em></p>
      <ol className="dcg-pings">
        {[tick - 3, tick - 2, tick - 1, tick].filter(seq => seq >= 0).map(seq => {
          const item = pings[seq % pings.length];
          return <li key={seq} data-slot={seq - tick + 3}><span className="dcg-ping-icon"><item.icon size={18} /></span><span><strong>{item.title}</strong><small>{item.text}</small></span></li>;
        })}
      </ol>
      <p className="dcg-stage-dots">{pings.map((item, index) => <i key={item.title} data-on={index <= current} />)}<span>Update {current + 1} of {pings.length}</span></p>
    </div>
    <figcaption>Illustrative preview. Patient and order are fictional.</figcaption>
  </figure>;
}

/* ---------- The spine: three steps, each with a looping scene (illustrative) ---------- */

const setupFields = [
  { label: "Practice name", value: "Example Clinic" },
  { label: "Practice state", value: "Texas" },
  { label: "Prescriber", value: "Example Prescriber" },
];

function SetupArt({ phase }: { phase: number }) {
  return <div className="dcg-art">
    <p className="dcg-art-head"><Building2 size={14} />Practice onboarding<span>{phase >= 5 ? "Activated" : "In progress"}</span></p>
    <ul className="dcg-fields">
      {setupFields.map((field, index) => <li key={field.label} data-on={phase > index} data-typing={phase === index + 1}>
        <small>{field.label}</small>
        <span className="dcg-input"><b>{field.value}</b><Check size={14} /></span>
      </li>)}
    </ul>
    <p className="dcg-carts" data-on={phase >= 4}><span><UserRound size={13} />503A patient cart</span><span><Building2 size={13} />503B office cart</span></p>
    <p className="dcg-activated" data-on={phase >= 5}><BadgeCheck size={18} /><span><strong>Account activated</strong><small>Ordering is open · 17 pharmacies, 1 login</small></span></p>
  </div>;
}

function OrderArt({ phase }: { phase: number }) {
  return <div className="dcg-art">
    <p className="dcg-art-head"><ClipboardList size={14} />New order<span>503A · patient-specific</span></p>
    <dl className="dcg-lines">
      <div data-on={phase >= 1}><dt>Patient</dt><dd>Example Patient<small><MapPin size={11} />Ships to Texas</small></dd></div>
      <div data-on={phase >= 2}><dt>Product</dt><dd>NAD+ Injection<small>Catalog filtered to TX</small></dd></div>
      <div data-on={phase >= 3}><dt>Pharmacy</dt><dd><span className="dcg-bars"><i /><i data-pick="true" /><i /></span><small>Price shown before you order</small></dd></div>
      <div data-on={phase >= 4}><dt>Payment</dt><dd><span className="dcg-seg"><b data-on="true">Clinic pays</b><b>Patient link</b></span></dd></div>
    </dl>
    <div className="dcg-sign" data-on={phase >= 5}>
      <svg viewBox="0 0 200 40" fill="none"><path pathLength={1} d="M6 28c10-16 18-22 22-18s-8 20-2 20 14-20 20-18-4 16 2 16 10-11 16-11 2 9 8 9 12-7 20-7 10 5 18 5 16-4 26-6" /></svg>
      <small>Prescriber signature</small>
    </div>
    <p className="dcg-send" data-on={phase >= 6}><span><PenLine size={14} />Sign and send</span><span><Check size={14} />Sent to the pharmacy · no fax</span></p>
  </div>;
}

const statuses = [
  { label: "Submitted", note: "Sent from the portal" },
  { label: "Pharmacy review", note: "Reviewed by the pharmacy" },
  { label: "Compounding", note: "Prepared to the prescription" },
  { label: "Shipped", note: "Live tracking on your dashboard" },
  { label: "Delivered", note: "Confirmation sent automatically" },
];

function FollowArt({ phase }: { phase: number }) {
  return <div className="dcg-art">
    <p className="dcg-art-head"><Package size={14} />Order · Example Patient<span><i />Live</span></p>
    <ol className="dcg-status">
      {statuses.map((item, index) => <li key={item.label} data-state={index < phase ? "done" : index === phase ? "now" : "next"}>
        <i>{index < phase && <Check size={11} strokeWidth={3} />}</i><strong>{item.label}</strong><small>{item.note}</small>
      </li>)}
    </ol>
    <p className="dcg-refill" data-on={phase >= 6}><Bell size={16} /><span><strong>Refill reminder</strong><small>Same patient record · back to step 02</small></span></p>
  </div>;
}

const spineSteps = [
  { number: "01", title: "Set up your practice", text: "Register online and add your business and prescriber details. Ordering opens once the account is activated.", points: ["17 partner pharmacies behind one login", "503A patient and 503B office carts in one account", "A demo walkthrough first, if you want one"], label: "Illustration: a practice onboarding form fills in, then the account is activated", last: 5 },
  { number: "02", title: "Place the order", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that state. Prescriber, patient, product, and it is sent in under a minute.", points: ["Each pharmacy’s price shown before you order", "E-prescribing: no paperwork, no faxes", "Clinic-pay, or a secure payment link for the patient"], label: "Illustration: an order is built line by line, signed by the prescriber and sent", last: 6 },
  { number: "03", title: "Follow and refill", text: "Orders move through pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard.", points: ["Shipped to the clinic or straight to the patient", "Delivery confirmations and refill reminders go out automatically", "Refills managed from the same patient record"], label: "Illustration: an order's status advances from submitted to delivered, then a refill reminder appears", last: 6 },
];

function SpineStep({ index, lit, reduced }: { index: number; lit: boolean; reduced: boolean }) {
  const step = spineSteps[index];
  const [ref, onScreen] = useOnScreen<HTMLLIElement>();
  const run = lit && onScreen && !reduced;
  const phase = useLoop(step.last, 1050, run, reduced);
  return <li ref={ref} className="dcg-step" data-lit={lit} data-side={index % 2 ? "right" : "left"}>
    <span className="dcg-node" data-node="true" aria-hidden="true"><b>{step.number}</b></span>
    <div className="dcg-step-copy">
      <p className="dcg-step-tag">Step {step.number} of 03</p>
      <h3>{step.title}</h3>
      <p>{step.text}</p>
      <ul>{step.points.map(point => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
    </div>
    <figure className="dcg-step-art dcg-glass" data-run={run} role="img" aria-label={step.label}>
      <div aria-hidden="true">{index === 0 ? <SetupArt phase={phase} /> : index === 1 ? <OrderArt phase={phase} /> : <FollowArt phase={phase} />}</div>
    </figure>
  </li>;
}

function Spine({ reduced }: { reduced: boolean }) {
  const [ref, reached] = useSpine<HTMLDivElement>(reduced, spineSteps.length);
  return <div ref={ref} className="dcg-spine" data-done={reached >= spineSteps.length}>
    <div className="dcg-spine-track" aria-hidden="true"><i className="dcg-spine-fill" /><i className="dcg-spine-tip" /></div>
    <ol className="dcg-steps">{spineSteps.map((step, index) => <SpineStep key={step.number} index={index} lit={reached > index} reduced={reduced} />)}</ol>
    <p className="dcg-spine-end"><span aria-hidden="true"><RefreshCw size={15} /></span>The next refill starts again at step 02, from the same patient record.</p>
  </div>;
}

/* ---------- Order once: one order, routed to the clinic or the patient ---------- */

const routes = [
  { id: "clinic", tab: "To the clinic", icon: Building2, tag: "503A · patient-specific", title: "A named patient’s prescription, shipped to your practice.", text: "The order goes to a partner pharmacy licensed in the patient’s state, which reviews, compounds and dispenses it, then ships it to the clinic.", pay: "Clinic pays, and bills the patient itself", source: "Licensed 503A pharmacy", target: 0 },
  { id: "patient", tab: "To the patient", icon: House, tag: "503A · patient-specific", title: "Straight to the patient’s door, tracked on your dashboard.", text: "The same order can ship to the patient’s address instead, with live tracking pushed to your dashboard and a delivery confirmation when it arrives.", pay: "Clinic pays, or the patient pays through a secure link", source: "Licensed in the patient’s state", target: 1 },
  { id: "office", tab: "Office-use stock", icon: Package, tag: "503B · office use", title: "Batch-compounded stock for in-office care.", text: "Office-use medications from an FDA-registered outsourcing facility, shipped to the practice after you enroll with that facility. Kept in a separate cart and checkout.", pay: "Separate office cart and checkout", source: "FDA-registered 503B facility", target: 0 },
];

function Routes() {
  const [index, setIndex] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const route = routes[index];
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const jumps: Record<string, number> = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: routes.length - 1 };
    if (!(event.key in jumps)) return;
    event.preventDefault();
    const next = (jumps[event.key] + routes.length) % routes.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };
  return <div className="dcg-routes">
    <div className="dcg-routes-copy">
      <div className="dcg-tabs" role="tablist" aria-label="Where the order ships" onKeyDown={onKey}>
        {routes.map((item, i) => <button key={item.id} ref={node => { tabs.current[i] = node; }} id={`dcg-tab-${item.id}`} type="button" role="tab" aria-selected={i === index} aria-controls="dcg-route-panel" tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}><item.icon size={15} aria-hidden="true" />{item.tab}</button>)}
      </div>
      <div id="dcg-route-panel" className="dcg-route-panel" role="tabpanel" aria-labelledby={`dcg-tab-${route.id}`} key={route.id}>
        <p className="dcg-tag">{route.tag}</p>
        <h3>{route.title}</h3>
        <p>{route.text}</p>
        <p className="dcg-route-pay">{route.id === "patient" ? <Link2 size={15} aria-hidden="true" /> : <CreditCard size={15} aria-hidden="true" />}{route.pay}</p>
      </div>
    </div>
    <div className="dcg-route dcg-glass" data-target={route.target} role="img" aria-label={`Illustration: one order, filled by: ${route.source}, then shipped ${route.target ? "to the patient" : "to your practice"}`}>
      <svg viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true">
        <path className="dcg-route-line" data-on="true" d="M200 84 V164" />
        <path className="dcg-route-line" data-on={route.target === 0} d="M200 236 C200 292 100 266 100 318" />
        <path className="dcg-route-line" data-on={route.target === 1} d="M200 236 C200 292 300 266 300 318" />
      </svg>
      <div aria-hidden="true">
        <p className="dcg-rnode dcg-rnode-order"><ClipboardList size={16} /><span><strong>One order</strong><small>{route.tag}</small></span></p>
        <p className="dcg-rnode dcg-rnode-source"><ShieldCheck size={16} /><span><strong>{route.source}</strong><small>Reviews, compounds, dispenses</small></span></p>
        <p className="dcg-rnode dcg-rnode-a" data-on={route.target === 0}><Building2 size={16} /><span><strong>Your practice</strong><small>{route.id === "office" ? "In-office care" : "Clinic delivery"}</small></span></p>
        <p className="dcg-rnode dcg-rnode-b" data-on={route.target === 1}><House size={16} /><span><strong>Your patient</strong><small>{route.id === "office" ? "Not for office-use" : "Home delivery"}</small></span></p>
      </div>
    </div>
  </div>;
}

/* ---------- Page ---------- */

const features: { icon: LucideIcon; tag: string; title: string; text: string }[] = [
  { icon: MapPin, tag: "State licensure", title: "A catalog that knows the state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state." },
  { icon: CreditCard, tag: "Pricing", title: "Prices before you order", text: "Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view." },
  { icon: PenLine, tag: "E-prescribing", title: "Orders sent in under a minute", text: "Build the order with prescriber, patient and product, then send it. No paperwork, no faxes." },
  { icon: Link2, tag: "Checkout", title: "Clinic-pay or patient-pay", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link." },
  { icon: Truck, tag: "Tracking", title: "One list from review to delivery", text: "Pharmacy review, compounding and shipment in one list, with live tracking pushed to your dashboard." },
  { icon: FolderLock, tag: "Records", title: "Records per patient and per business", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history, kept for audits and board inquiries." },
];

const sourcing = [
  ["For", "One named patient", "In-office care at your practice"],
  ["Filled by", "State-licensed 503A pharmacy", "FDA-registered 503B outsourcing facility"],
  ["Made", "Compounded to one prescription", "Compounded in batches"],
  ["Ships to", "Clinic or patient", "Your practice"],
  ["Before you order", "Account activated", "Enroll with that facility"],
  ["In your account", "Patient cart and checkout", "Office cart and checkout"],
];

const starts = [
  { tag: "01 · Demo", title: "See it with your own workflow", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", href: "?view=request-demo", cta: "Book a demo" },
  { tag: "02 · Register", title: "Add business and prescriber details", text: "Register online and complete onboarding. Nothing to install.", href: "?view=register", cta: "Get started" },
  { tag: "03 · Order", title: "Order once your account is activated", text: "Patient prescriptions and office-use orders, from the same login.", href: "?view=sales-catalog", cta: "View the catalog" },
];

export function DecagonLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<number | null>(0);
  const [marqueeRef, marqueeOn] = useOnScreen<HTMLDivElement>();

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    <header className="dcg-header" data-solid={solid || menuOpen}>
      <div className="dcg-container dcg-header-row">
        <Brand />
        <nav className="dcg-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="dcg-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="dcg-login" href="?view=login">Log in</a>
          <a className="dcg-button dcg-button-light dcg-button-small dcg-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="dcg-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="dcg-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="dcg-mobile-nav" className="dcg-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="dcg-button dcg-button-warm" href="?view=request-demo">Book a demo</a>
        <a className="dcg-button dcg-button-glass" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section id="hero" className="dcg-hero" aria-labelledby="dcg-hero-title">
      <div className="dcg-hero-field" aria-hidden="true" />
      <div className="dcg-container dcg-hero-grid">
        <div className="dcg-hero-copy">
          <a className="dcg-pill" href="#coverage"><span>Network</span>17 partner pharmacies in all 50 states and DC<ArrowRight size={14} aria-hidden="true" /></a>
          <h1 id="dcg-hero-title">The ordering desk for every <em>compounded prescription.</em></h1>
          <p className="dcg-lede">Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering, with live tracking, for clinics, med spas and telehealth practices.</p>
          <Actions />
          <ul className="dcg-hero-facts" aria-label="The network today">{facts.map(item => <li key={item.label}><strong>{item.value}</strong>{item.label}</li>)}</ul>
        </div>
        <HeroStage reduced={reduced} />
      </div>
    </section>

    <section className="dcg-logos" aria-label="Partner pharmacies">
      <p className="dcg-container">Every order is filled by an independently licensed pharmacy or outsourcing facility.</p>
      <div ref={marqueeRef} className="dcg-marquee" data-run={marqueeOn && !reduced} tabIndex={0} role="group" aria-label="Partner pharmacy logos">
        <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
      </div>
      <p className="dcg-container dcg-note">Selected network partners. Logos and trademarks belong to their respective owners.</p>
    </section>

    <section className="dcg-section dcg-statement" aria-labelledby="dcg-statement-title">
      <div className="dcg-container">
        <Kicker>Why one account</Kicker>
        <h2 id="dcg-statement-title">Seventeen pharmacies used to mean seventeen logins. <span>Now it is one catalog, one order form and one list, from the first search to the next refill.</span></h2>
        <a className="dcg-link" href="#how-it-works">See the three steps<ArrowRight size={15} aria-hidden="true" /></a>
      </div>
    </section>

    <section id="how-it-works" className="dcg-section dcg-journey" aria-labelledby="dcg-journey-title">
      <div className="dcg-journey-glow" aria-hidden="true" />
      <div className="dcg-container">
        <div className="dcg-head dcg-head-center">
          <Kicker>How it works</Kicker>
          <h2 id="dcg-journey-title">Set up. Order. <span>Follow through.</span></h2>
          <p>Three steps, one account. Set up the practice once, place each order from one catalog, and follow it to the door and on to the next refill.</p>
        </div>
        <Spine reduced={reduced} />
        <p className="dcg-note dcg-center">Illustrative previews. Practices, patients and orders are fictional.</p>
      </div>
    </section>

    <section id="routes" className="dcg-section" aria-labelledby="dcg-routes-title">
      <div className="dcg-container">
        <div className="dcg-head">
          <Kicker>Order once</Kicker>
          <h2 id="dcg-routes-title">Order once. <span>Ship to the clinic or the patient.</span></h2>
          <p>One order form for every destination. Choose where it ships and who pays, and the same list tracks it either way.</p>
        </div>
        <Routes />
      </div>
    </section>

    <section id="roles" className="dcg-section" aria-labelledby="dcg-roles-title">
      <div className="dcg-container">
        <div className="dcg-head">
          <Kicker>Who does what</Kicker>
          <h2 id="dcg-roles-title">Not a pharmacy. Not a prescriber. <span>The platform between them.</span></h2>
          <p>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
        </div>
        <div className="dcg-roles">
          <article className="dcg-glass"><span className="dcg-icon"><Stethoscope size={18} aria-hidden="true" /></span><h3>Your practice</h3><p>Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.</p><ul><li>Selects patient and product</li><li>Prescribes and signs</li><li>Chooses clinic-pay or patient-pay</li></ul></article>
          <article className="dcg-glass dcg-role-us"><span className="dcg-icon"><Mark size={20} /></span><h3>ScriptLinkRx</h3><p>Connects the two. One catalog, one order workflow and one place to track, pay and keep records.</p><ul><li>Filters the catalog by patient state</li><li>Routes the order to the pharmacy</li><li>Shows status, tracking and refills</li></ul></article>
          <article className="dcg-glass"><span className="dcg-icon"><ShieldCheck size={18} aria-hidden="true" /></span><h3>Partner pharmacies</h3><p>Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p><ul><li>Review every prescription</li><li>Compound and dispense</li><li>Ship to the clinic or the patient</li></ul></article>
        </div>
      </div>
    </section>

    <section id="features" className="dcg-section" aria-labelledby="dcg-features-title">
      <div className="dcg-container">
        <div className="dcg-head">
          <Kicker>Features</Kicker>
          <h2 id="dcg-features-title">Everything an order needs. <span>Nothing it doesn’t.</span></h2>
          <a className="dcg-button dcg-button-glass" href="?view=sales-catalog">View the catalog<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <ul className="dcg-features">{features.map(item => <li key={item.title} className="dcg-glass"><span className="dcg-icon"><item.icon size={18} aria-hidden="true" /></span><p className="dcg-tag">{item.tag}</p><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
      </div>
    </section>

    <section id="sourcing" className="dcg-section" aria-labelledby="dcg-sourcing-title">
      <div className="dcg-container dcg-sourcing">
        <div className="dcg-head dcg-head-stack">
          <Kicker>503A &amp; 503B</Kicker>
          <h2 id="dcg-sourcing-title">503A for your patients. <span>503B for your practice.</span></h2>
          <p>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</p>
          <p className="dcg-guides"><a className="dcg-link" href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>503A ordering guide<ArrowUpRight size={15} aria-hidden="true" /></a><a className="dcg-link" href={`${SITE}/solutions/503b-office-use-ordering`}>503B ordering guide<ArrowUpRight size={15} aria-hidden="true" /></a></p>
        </div>
        <div className="dcg-table dcg-glass">
          <table>
            <caption className="dcg-sr">503A and 503B ordering compared</caption>
            <thead><tr><td /><th scope="col"><UserRound size={15} aria-hidden="true" />503A<small>Patient-specific</small></th><th scope="col"><Building2 size={15} aria-hidden="true" />503B<small>Office use</small></th></tr></thead>
            <tbody>{sourcing.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
          <p>Controlled substances: for prescribers with a DEA registration, sent from the prescriber’s own e-prescribing software to the pharmacy the order page names.</p>
        </div>
      </div>
    </section>

    <section id="coverage" className="dcg-section" aria-labelledby="dcg-coverage-title">
      <div className="dcg-container">
        <div className="dcg-head">
          <Kicker>Coverage</Kicker>
          <h2 id="dcg-coverage-title">Your patient’s state <span>decides what you see.</span></h2>
          <p>Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</p>
        </div>
        <div className="dcg-coverage dcg-glass"><LandingCoverage /></div>
        <p className="dcg-note">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="dcg-section" aria-labelledby="dcg-trust-title">
      <div className="dcg-container">
        <div className="dcg-head">
          <Kicker>The network</Kicker>
          <h2 id="dcg-trust-title">Licensed partners, <span>in four numbers.</span></h2>
          <p>Every order is filled by an independently licensed pharmacy or outsourcing facility, which is responsible for its own compliance.</p>
        </div>
        <ul className="dcg-metrics">
          {facts.map(item => <li key={item.label} className="dcg-glass"><span className="dcg-icon"><item.icon size={17} aria-hidden="true" /></span><strong>{item.value}</strong><p>{item.label}</p><small>{item.note}</small></li>)}
          <li className="dcg-glass dcg-metric-wide"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /><div><p>ScriptLinkRx is LegitScript certified.</p><small>ScriptLinkRx is not a pharmacy and not a prescriber. Compounded medications are not FDA-approved.</small></div></li>
        </ul>
      </div>
    </section>

    <section id="start" className="dcg-section" aria-labelledby="dcg-start-title">
      <div className="dcg-container">
        <div className="dcg-head">
          <Kicker>Getting started</Kicker>
          <h2 id="dcg-start-title">A demo, a form, <span>then your first order.</span></h2>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        </div>
        <ol className="dcg-starts">{starts.map(item => <li key={item.tag} className="dcg-glass"><p className="dcg-tag">{item.tag}</p><h3>{item.title}</h3><p>{item.text}</p><a className="dcg-link" href={item.href}>{item.cta}<ArrowRight size={15} aria-hidden="true" /></a></li>)}</ol>
      </div>
    </section>

    <section id="faq" className="dcg-section" aria-labelledby="dcg-faq-title">
      <div className="dcg-container dcg-faq">
        <div>
          <Kicker>FAQ</Kicker>
          <h2 id="dcg-faq-title">Questions, <span>answered plainly.</span></h2>
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="dcg-faq-list">
          {faqs.map((item, index) => <div key={item.q} data-open={open === index}>
            <h3><button type="button" aria-expanded={open === index} aria-controls={`dcg-faq-${index}`} onClick={() => setOpen(open === index ? null : index)}>{item.q}<ChevronDown size={18} aria-hidden="true" /></button></h3>
            <div id={`dcg-faq-${index}`} role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="dcg-closing" aria-labelledby="dcg-closing-title">
      <div className="dcg-closing-glow" aria-hidden="true" />
      <div className="dcg-container">
        <span className="dcg-closing-mark" aria-hidden="true"><Mark size={30} /></span>
        <h2 id="dcg-closing-title">One account for every <em>compounded order.</em></h2>
        <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
        <Actions center />
      </div>
    </section>

    <footer className="dcg-footer">
      <div className="dcg-container">
        <div className="dcg-footer-top">
          <div className="dcg-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label}><h2>{group.label}</h2>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="dcg-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="dcg-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
