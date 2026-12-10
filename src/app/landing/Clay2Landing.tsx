import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Check, CreditCard, FileText, FlaskConical, HeartPulse, Home, Link2, MapPin, PackageCheck, Pause, PenLine, Play, Receipt, RefreshCw, Search, Send, Smartphone, Sparkles, Stethoscope, Truck, UserRound, Video, type LucideIcon } from "lucide-react";
import { landingAsset } from "./assets";
import { type LandingVersion } from "./LandingVersions";
import { Clay, ClayShell, Head, Hills, SITE, carts, features, footerGroups, startSteps, trust, useOnScreen, useReducedMotion, type Tone } from "./ClayKit";
import "./LandingClay2.css";

// Version 40.2, "Storyline": the Clay-style page retold as one order, top to bottom. A capsule
// rides a tube through five stations in the hero, a sticky screen follows the four steps as they
// scroll by, then the page covers the three kinds of order, who pays, the five tracking stages,
// the patient record, who the platform is for, trust, and a three-stop path to the first order.
// Copy and facts follow ClayKit.tsx. Patients, clinics and "Pharmacy A-E" in mock-ups are fictional.
const nav = [
  { label: "The order", href: "#product" },
  { label: "Order types", href: "#sourcing" },
  { label: "Payment", href: "#pay" },
  { label: "Tracking", href: "#tracking" },
  { label: "Who it’s for", href: "#audience" },
];

// The kit footer points at #roles, which this variant does not have.
const footer = [
  { label: "Platform", links: [{ label: "The order, step by step", href: "#product" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Who it’s for", href: "#audience" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Network at a glance", href: "#coverage" }, { label: "About", href: `${SITE}/about` }, { label: "Request a demo", href: "?view=request-demo" }] },
  ...footerGroups.slice(2),
];

const stations: { label: string; note: string; icon: LucideIcon; tone: Tone }[] = [
  { label: "Catalog", note: "Filtered to the patient’s state", icon: Search, tone: "matcha" },
  { label: "Prescribe", note: "Prescriber signs, sent without a fax", icon: PenLine, tone: "lemon" },
  { label: "Pay", note: "Clinic pays, or a secure patient link", icon: CreditCard, tone: "tangerine" },
  { label: "Pharmacy", note: "A licensed pharmacy reviews and compounds", icon: FlaskConical, tone: "dragonfruit" },
  { label: "Door", note: "Shipped, with live tracking", icon: Home, tone: "slushie" },
];
// The kit's feature links point at sections this variant does not have, so the story uses its own.
const storyLinks = [
  { label: "View the catalog", href: "?view=sales-catalog" },
  { label: "Who signs and who fills", href: "#trust" },
  { label: "How payment works", href: "#pay" },
  { label: "See the five stages", href: "#tracking" },
];
const LAST = stations.length - 1, MOVE_MS = 1800, REST_MS = 3400;

const ticker: { text: string; tone: Tone }[] = [
  { text: "17 partner pharmacies", tone: "matcha" }, { text: "5,000+ SKUs in one catalog", tone: "ube" },
  { text: "1,250+ clinics", tone: "lemon" }, { text: "All 50 states and DC", tone: "slushie" },
  { text: "LegitScript certified", tone: "dragonfruit" }, { text: "E-prescribing built in", tone: "tangerine" },
  { text: "Clinic-pay or patient-pay", tone: "blueberry" }, { text: "Sent in under a minute, no fax", tone: "matcha" },
];

const stages: { label: string; who: string; title: string; text: string; icon: LucideIcon; tone: Tone }[] = [
  { label: "Submitted", who: "Your practice", title: "The order is sent", text: "Prescriber, patient and product are on the order and it goes to the pharmacy in under a minute, without a fax. E-prescribing is built in.", icon: Send, tone: "lemon" },
  { label: "Pharmacy review", who: "Partner pharmacy", title: "The pharmacy reviews it", text: "An independently licensed pharmacy reviews every prescription before dispensing, and is responsible for its own compliance.", icon: Stethoscope, tone: "tangerine" },
  { label: "Compounding", who: "Partner pharmacy", title: "The pharmacy compounds it", text: "The dispensing pharmacy or outsourcing facility prepares the order. ScriptLinkRx does not compound or dispense medications.", icon: FlaskConical, tone: "dragonfruit" },
  { label: "Shipped", who: "Partner pharmacy", title: "The pharmacy ships it", text: "The order ships to the clinic or to the patient, with live tracking on your dashboard.", icon: Truck, tone: "slushie" },
  { label: "Delivered", who: "Clinic or patient", title: "The order arrives", text: "The receipt and the order history stay on the same patient record, ready for the next refill.", icon: PackageCheck, tone: "matcha" },
];

const orderKinds: { code: string; side: string; tone: Tone; icon: LucideIcon; tag: string; title: string; text: string; rows: string[][]; link: string; href: string }[] = [
  { code: "503A", side: "Patient-specific", tone: carts[0].tone, icon: UserRound, tag: "503A · Patient cart", title: "A patient prescription", text: "A licensed prescriber signs a prescription for one named patient. A state-licensed 503A pharmacy reviews it, compounds it and ships to the clinic or the patient.", rows: carts[0].rows, link: carts[0].link, href: carts[0].href },
  { code: "503B", side: "Office use", tone: carts[1].tone, icon: Building2, tag: "503B · Office cart", title: "Office-use stock", text: "Products for in-office care come from an FDA-registered 503B outsourcing facility, after your clinic enrolls with that facility, and ship to your practice.", rows: carts[1].rows, link: carts[1].link, href: carts[1].href },
  { code: "Refill", side: "Same patient record", tone: "lemon", icon: RefreshCw, tag: "Refill · Patient record", title: "A refill", text: "Refills start from the patient record, where the earlier order, directions and receipts already sit. The clinic pays, or the patient gets a secure payment link.", rows: [["For", "The same named patient"], ["Starts from", "The patient record"], ["Paid by", "Clinic or patient link"]], link: "See the patient record", href: "#records" },
];

const lanes: { tone: Tone; tag: string; steps: { icon: LucideIcon; title: string; text: string }[] }[] = [
  { tone: "tangerine", tag: "Lane A · Clinic pays", steps: [{ icon: Building2, title: "The clinic checks out", text: "Pay as the clinic when you place the order." }, { icon: FileText, title: "You bill the patient", text: "Bill the patient yourself, as you already do." }] },
  { tone: "ube", tag: "Lane B · Patient pays", steps: [{ icon: Link2, title: "Send a secure link", text: "The patient gets a secure payment link." }, { icon: Smartphone, title: "The patient pays", text: "Payment is made through the link." }] },
];

const recordOrders: { product: string; meta: string; status: string; tone: Tone; refill?: boolean }[] = [
  { product: "Testosterone Cypionate", meta: "Pharmacy B · 503A", status: "Delivered", tone: "matcha", refill: true },
  { product: "Sermorelin", meta: "Pharmacy C · refill", status: "Shipped", tone: "slushie" },
  { product: "Glutathione", meta: "Pharmacy D · 503A", status: "Pharmacy review", tone: "lemon" },
];
const recordFiles = ["Directions", "Reason to compound", "Clinical notes", "Receipts", "Order history"];

const audiences: { title: string; text: string; icon: LucideIcon; tone: Tone; link: string; href: string }[] = [
  { title: "Clinics", text: "Patient prescriptions and office-use orders from the same login, with refills and records on the patient record.", icon: Stethoscope, tone: "matcha", link: "Book a demo", href: "?view=request-demo" },
  { title: "Med spas", text: "Topical, oral and injectable preparations from one catalog, with clinic-pay or patient-pay checkout.", icon: Sparkles, tone: "dragonfruit", link: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
  { title: "Men’s health practices", text: "Hormone therapy preparations from licensed pharmacies, and controlled substances for prescribers with a DEA registration.", icon: HeartPulse, tone: "tangerine", link: "Hormone therapy guide", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { title: "Telehealth companies", text: "A catalog filtered to each patient’s state, shipment to the patient, and a secure payment link when the patient pays.", icon: Video, tone: "slushie", link: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
];

/* ---------- Hero: a capsule riding a tube through five stations (illustrative) ---------- */

function Pipeline({ reduced }: { reduced: boolean }) {
  const [at, setAt] = useState(reduced ? LAST : 0);
  const [paused, setPaused] = useState(false);
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);

  // Reduced motion: park the capsule at the last station and stop.
  useEffect(() => { if (reduced) setAt(LAST); }, [reduced]);
  useEffect(() => {
    if (reduced || paused || !onScreen) return;
    const timer = window.setTimeout(() => setAt(value => (value + 1) % stations.length), at === LAST ? REST_MS : MOVE_MS);
    return () => window.clearTimeout(timer);
  }, [at, paused, onScreen, reduced]);

  return <figure className="c2-pipe">
    <div ref={ref} className="c2-pipe-scene" role="img" aria-label="Illustration: one example order moving through five stations, from the catalog, to the prescriber’s signature, to payment, to the pharmacy, to the door">
      <span className="cla-cloud" style={{ left: "6%", bottom: "34%" }} />
      <span className="cla-cloud cla-cloud-b" style={{ right: "9%", bottom: "30%" }} />
      <Hills className="c2-pipe-hills" />
      <div className="c2-rail" style={{ "--at": at } as CSSProperties}>
        <span className="c2-pod" data-at={at}><Clay kind="capsule" tone={stations[at].tone} size={22} at={{ left: 0, top: 0 }} /></span>
        <ol>{stations.map((station, position) => <li key={station.label} data-tone={station.tone} data-on={position <= at} data-now={position === at}>
          <span className="c2-stop"><station.icon size={22} /></span>
          <b>{station.label}</b>
          <small>{station.note}</small>
        </li>)}</ol>
      </div>
    </div>
    <figcaption className="c2-pipe-foot">
      <p aria-hidden="true"><i data-tone={stations[at].tone} />{`Stop ${at + 1} of ${stations.length} · ${stations[at].note}`}</p>
      <em>Illustrative</em>
      {!reduced && <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play the order animation" : "Pause the order animation"}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>}
    </figcaption>
  </figure>;
}

/* ---------- Sticky story: one order screen that changes with the step in view (illustrative) ---------- */

function StoryMock({ step }: { step: number }) {
  const feature = features[step];
  return <div className="c2-mock" data-tone={feature.tone} role="img" aria-label={`Illustrative order screen at the ${feature.pill.toLowerCase()} step, with fictional details`}>
    <div className="c2-mock-bar"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" /><strong>New order</strong><span>Example Clinic</span><em>Illustrative</em></div>
    <ol className="c2-mock-steps">{features.map((item, position) => <li key={item.pill} data-on={position <= step}>{item.pill}</li>)}</ol>
    <div key={step} className="c2-mock-body">
      {step === 0 && <>
        <p className="c2-mock-chip"><MapPin size={13} />Example Patient · ships to TX</p>
        <ul className="c2-mock-rows">{[true, true, false].map((ok, position) => <li key={position} data-off={!ok}><b>{"ABC"[position]}</b><span>Pharmacy {"ABC"[position]}<small>{ok ? "Licensed in TX" : "Not in TX"}</small></span><em>{ok ? "In view" : "Hidden"}</em></li>)}</ul>
        <p className="c2-mock-foot"><Search size={13} />5,000+ SKUs, filtered by licensure</p>
      </>}
      {step === 1 && <>
        <dl className="c2-mock-form">{[["Prescriber", "Signs before sending"], ["Patient", "Example Patient · TX"], ["Product", "Testosterone Cypionate"]].map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
        <span className="c2-mock-button"><PenLine size={14} />Sign and send</span>
        <p className="c2-mock-foot"><Send size={13} />Sent in under a minute, no fax</p>
      </>}
      {step === 2 && <>
        <p className="c2-mock-line"><span>Pharmacy price</span><b>Shown before you order</b></p>
        <div className="c2-mock-options"><span data-on="true"><i /><b>Clinic pays</b><small>You bill the patient</small></span><span><i /><b>Patient pays</b><small>Secure payment link</small></span></div>
        <p className="c2-mock-foot"><Receipt size={13} />Receipt kept with the order</p>
      </>}
      {step === 3 && <>
        <ol className="c2-mock-track">{stages.map((stage, position) => <li key={stage.label} data-on={position < 3 ? "done" : position === 3 ? "now" : "next"}><i>{position < 3 && <Check size={10} />}</i>{stage.label}</li>)}</ol>
        <p className="c2-mock-foot"><Truck size={13} />Live tracking on your dashboard</p>
      </>}
    </div>
  </div>;
}

function Story() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  // The step crossing the middle of the viewport sets the sticky screen.
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step)); }), { rootMargin: "-45% 0px -45% 0px" });
    steps.current.forEach(element => { if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, []);

  return <div className="c2-story">
    <div className="c2-story-sticky" data-tone={features[active].tone}>
      <Clay kind="ball" tone={features[active].tone} size={46} at={{ left: "7%", top: "8%" }} bob />
      <Clay kind="ring" tone="lemon" size={52} at={{ right: "6%", bottom: "7%" }} r={14} />
      <StoryMock step={active} />
    </div>
    <ol className="c2-story-steps">{features.map((feature, position) => <li key={feature.pill} ref={element => { steps.current[position] = element; }} data-step={position} data-tone={feature.tone} data-on={position === active}>
      <p className="c2-pill">{`Step 0${position + 1} · ${feature.pill}`}</p>
      <h3>{feature.title} <span>{feature.span}</span></h3>
      <p>{feature.text}</p>
      <div className="c2-story-inline"><StoryMock step={position} /></div>
      <a className="cla-link" href={storyLinks[position].href}>{storyLinks[position].label} <ArrowRight size={15} aria-hidden="true" /></a>
    </li>)}</ol>
  </div>;
}

/* ---------- Tracking: a five-stage stepper (explains the stages; tracks nothing) ---------- */

function Stepper() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return <div className="c2-stepper" data-tone={stage.tone}>
    <ol className="c2-stepper-rail">{stages.map((item, position) => <li key={item.label} data-reached={position <= active}>
      <button type="button" aria-current={position === active ? "step" : undefined} onClick={() => setActive(position)}>
        <span className="c2-stepper-dot" aria-hidden="true">{position < active ? <Check size={16} /> : position + 1}</span>
        <span className="c2-stepper-label">{item.label}</span>
      </button>
    </li>)}</ol>
    <div className="c2-stepper-panel">
      <span className="c2-stepper-icon" aria-hidden="true"><stage.icon size={30} /></span>
      <div aria-live="polite">
        <p className="cla-eyebrow">{`Stage ${active + 1} of ${stages.length} · ${stage.who}`}</p>
        <h3>{stage.title}</h3>
        <p>{stage.text}</p>
      </div>
      <div className="c2-stepper-nav">
        <button type="button" disabled={active === 0} onClick={() => setActive(active - 1)}><ArrowLeft size={16} aria-hidden="true" />Previous stage</button>
        <button type="button" disabled={active === stages.length - 1} onClick={() => setActive(active + 1)}>Next stage<ArrowRight size={16} aria-hidden="true" /></button>
      </div>
    </div>
  </div>;
}

/* ---------- Page ---------- */

export function Clay2Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [tickerPaused, setTickerPaused] = useState(false);

  return <ClayShell version={version} onVersionChange={onVersionChange} nav={nav} footer={footer}>
    <section id="hero" className="c2-hero" aria-labelledby="c2-hero-title">
      <div className="cla-container">
        <div className="c2-hero-copy">
          <p className="cla-eyebrow">One order, start to finish</p>
          <h1 id="c2-hero-title">Follow a compounding order from the catalog to the door</h1>
          <p>One catalog across licensed 503A pharmacies and FDA-registered 503B outsourcing facilities, filtered to your patient’s state, with e-prescribing, payment and tracking built in.</p>
          <div className="cla-actions">
            <a className="cla-btn cla-btn-ink" href="?view=register">Get started</a>
            <a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a>
          </div>
        </div>
        <Pipeline reduced={reduced} />
      </div>
    </section>

    <section id="coverage" className="c2-ticker" aria-labelledby="c2-ticker-title" data-still={reduced}>
      <h2 id="c2-ticker-title" className="cla-sr">The network at a glance</h2>
      <div className="cla-container c2-ticker-row">
        <div className="c2-ticker-view">
          {/* The second copy only exists to make the loop seamless. */}
          <ul className="c2-ticker-track" data-paused={tickerPaused}>{(reduced ? ticker : [...ticker, ...ticker]).map((item, position) => <li key={position} aria-hidden={position >= ticker.length || undefined}><i data-tone={item.tone} aria-hidden="true" />{item.text}</li>)}</ul>
        </div>
        {!reduced && <button type="button" className="c2-ticker-toggle" onClick={() => setTickerPaused(value => !value)} aria-label={tickerPaused ? "Play the facts ticker" : "Pause the facts ticker"}>{tickerPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>}
      </div>
    </section>

    <section id="product" className="cla-section" aria-labelledby="c2-story-title">
      <div className="cla-container">
        <Head id="c2-story-title" eyebrow="The order" title="Four steps," span="one order.">Scroll through an order the way a clinic places it: search the catalog, send the prescription, choose who pays, then track it.</Head>
        <Story />
        <p className="cla-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="sourcing" className="cla-section" aria-labelledby="c2-kinds-title">
      <div className="cla-container">
        <Head id="c2-kinds-title" eyebrow="Three kinds of order" title="A prescription, office stock or a refill." span="One account runs all three." center>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. Carts, checkouts and records stay separate.</Head>
        <ol className="c2-line">{orderKinds.map((kind, position) => <li key={kind.code} data-tone={kind.tone}>
          <span className="c2-line-node" aria-hidden="true">{`0${position + 1}`}</span>
          <div className="c2-line-side" aria-hidden="true"><p>{kind.code}</p><span>{kind.side}</span></div>
          <article className="c2-line-card">
            <p className="c2-line-tag"><kind.icon size={14} aria-hidden="true" />{kind.tag}</p>
            <h3>{kind.title}</h3>
            <p>{kind.text}</p>
            <dl>{kind.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
            <a className="cla-link" href={kind.href}>{kind.link} {kind.href.startsWith("#") ? <ArrowRight size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}</a>
          </article>
        </li>)}</ol>
        <p className="cla-fine c2-center">Controlled substances are available for prescribers with a DEA registration. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="pay" className="cla-section" aria-labelledby="c2-pay-title">
      <div className="cla-container">
        <Head id="c2-pay-title" eyebrow="Who pays" title="Two ways to pay," span="the clinic or the patient.">Each price is in view before you order. Then pay as the clinic and bill the patient yourself, or send the patient a secure payment link.</Head>
        <div className="c2-pay">
          <div className="c2-pay-start"><CreditCard size={22} aria-hidden="true" /><strong>Checkout</strong><p>The pharmacy price is shown before you order.</p></div>
          <div className="c2-pay-lanes">{lanes.map(lane => <div key={lane.tag} className="c2-lane" data-tone={lane.tone}>
            <h3 className="c2-lane-tag">{lane.tag}</h3>
            <ol>{lane.steps.map(step => <li key={step.title}><span aria-hidden="true"><step.icon size={18} /></span><div><strong>{step.title}</strong><p>{step.text}</p></div></li>)}</ol>
          </div>)}</div>
          <div className="c2-pay-end"><Receipt size={22} aria-hidden="true" /><strong>Receipt</strong><p>Either way, receipts are kept with the order.</p></div>
        </div>
      </div>
    </section>

    <section id="tracking" className="cla-section" aria-labelledby="c2-track-title">
      <div className="cla-container">
        <Head id="c2-track-title" eyebrow="Tracking" title="Five stages," span="one list." center>Orders move through pharmacy review, compounding and shipment in one list, with live tracking on your dashboard. Select a stage to see what happens there.</Head>
        <Stepper />
        <p className="cla-fine c2-center">Illustrative walkthrough of the stages. Nothing is tracked on this page.</p>
      </div>
    </section>

    <section id="records" className="cla-section" aria-labelledby="c2-records-title">
      <div className="cla-container c2-records">
        <div>
          <Head id="c2-records-title" eyebrow="Refills & records" title="The next order starts" span="from the same record.">Refills and records stay on the patient record, so a refill opens with the earlier order already in front of you.</Head>
          <ul className="cla-ticks" data-tone="ube">{["Refills opened from the patient record", "Directions, reason to compound and clinical notes", "Receipts and order history, per patient and per business"].map(point => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
        </div>
        <figure className="c2-record" data-tone="ube">
          <Clay kind="capsule" tone="dragonfruit" size={26} at={{ right: "6%", top: "5%" }} r={-22} bob />
          <Clay kind="cube" tone="lemon" size={40} at={{ left: "3%", bottom: "9%" }} r={14} />
          <div className="c2-record-card" role="img" aria-label="Illustrative patient record for a fictional patient, listing three orders with their status and the records kept on file">
            <div className="c2-record-tabs">{["Orders", "Refills", "Notes", "Receipts"].map((tab, position) => <span key={tab} data-on={position === 0}>{tab}</span>)}</div>
            <div className="c2-record-sheet">
              <div className="c2-record-who"><b>EP</b><div><strong>Example Patient</strong><span>Patient record · Example Clinic</span></div></div>
              <ul className="c2-record-orders">{recordOrders.map(order => <li key={order.product} data-tone={order.tone}>
                <i />
                <div><strong>{order.product}</strong><span>{order.meta}</span></div>
                <em>{order.status}</em>
                {order.refill && <span className="c2-record-refill"><RefreshCw size={12} />Refill</span>}
              </li>)}</ul>
              <ul className="c2-record-files">{recordFiles.map(file => <li key={file}><FileText size={12} />{file}</li>)}</ul>
            </div>
          </div>
          <figcaption>Illustrative. The patient, orders and Pharmacies B–D are fictional. Compounded medications are not FDA-approved.</figcaption>
        </figure>
      </div>
    </section>

    <section id="audience" className="cla-section" aria-labelledby="c2-aud-title">
      <div className="cla-container">
        <Head id="c2-aud-title" eyebrow="Who it’s for" title="Built for the practices" span="that order compounded medications.">ScriptLinkRx is an ordering platform for clinics, med spas, men’s health practices and telehealth companies.</Head>
        <ul className="c2-aud">{audiences.map((item, position) => <li key={item.title} data-tone={item.tone}>
          <div className="c2-aud-art" aria-hidden="true">
            <Clay kind={(["ball", "blob", "cube", "ring"] as const)[position]} tone={item.tone} size={54} at={{ right: "-10%", bottom: "-8%" }} r={12} />
            <span><item.icon size={24} /></span>
          </div>
          <div className="c2-aud-copy">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <a className="cla-link" href={item.href}>{item.link} {item.href.startsWith("?") ? <ArrowRight size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}</a>
          </div>
        </li>)}</ul>
      </div>
    </section>

    <section id="trust" className="cla-section" aria-labelledby="c2-trust-title">
      <div className="cla-container">
        <Head id="c2-trust-title" eyebrow="Trust & compliance" title="Not a pharmacy. Not a prescriber." span="Every order is filled by a licensed one." center>ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each partner is responsible for its own compliance.</Head>
        <div className="c2-trust">
          <div className="c2-trust-badge" data-tone="matcha">
            <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />
            <p>ScriptLinkRx is LegitScript certified.</p>
          </div>
          <ul className="c2-trust-list">{trust.map(item => <li key={item.title} data-tone={item.tone}>
            <span aria-hidden="true"><Check size={16} /></span>
            <strong>{item.title}</strong>
            <p>{item.text}</p>
          </li>)}</ul>
        </div>
      </div>
    </section>

    <section id="cta" className="cla-section" aria-labelledby="c2-end-title">
      <div className="cla-container">
        <Head id="c2-end-title" eyebrow="Getting started" title="Demo, register, order." span="Three stops to your first one." center>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Head>
        <ol className="c2-path">{startSteps.map((item, position) => <li key={item.tag} data-tone={item.tone}>
          <span className="c2-path-node" aria-hidden="true"><Clay kind={item.kind} tone={item.tone} size={item.kind === "capsule" ? 26 : 48} at={item.kind === "capsule" ? { left: 4, top: 23 } : { left: 12, top: 12 }} r={item.kind === "capsule" ? -20 : 10} /></span>
          <p className="cla-eyebrow">{`Stop ${position + 1} · ${item.tag}`}</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a className={`cla-btn ${position === 1 ? "cla-btn-ink" : "cla-btn-light"}`} href={item.href}>{item.cta}{position === 2 && <ArrowRight size={16} aria-hidden="true" />}</a>
        </li>)}</ol>
        <p className="cla-fine c2-center">Questions first? Write to <a className="c2-mail" href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
      </div>
    </section>
  </ClayShell>;
}
