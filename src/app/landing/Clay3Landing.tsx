import { useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, EyeOff, Info, Link2, MapPin, MousePointerClick, PenLine, Pill, Plus, ReceiptText, RotateCcw, Sparkles, Stethoscope, Building2, UserRound, type LucideIcon } from "lucide-react";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { type LandingVersion } from "./LandingVersions";
import { Clay, ClayShell, Head, SITE, carts, faqs, features, footerGroups, specialties, useReducedMotion, type Tone } from "./ClayKit";
import "./LandingClay3.css";

// Version 40.3, "Hands-on demos": the Clay-style page where every section has something to click.
// Each demo is a labelled illustration with fictional data ("Example Patient", "Pharmacy A-E"); none
// of them searches, sends or charges anything. Copy and facts follow ClayKit.tsx.
const LETTERS = "ABCDE";
const avatarTones: Tone[] = ["matcha", "ube", "lemon", "slushie", "dragonfruit"];

const nav = [
  { label: "Catalog", href: "#product" },
  { label: "Ordering", href: "#order" },
  { label: "Specialties", href: "#specialties" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];
// The kit's first footer group points at ids this variant does not have.
const footer = [{ label: "Platform", links: [{ label: "Catalog demo", href: "#product" }, { label: "Order builder", href: "#order" }, { label: "Order tracking", href: "#track" }, { label: "View catalog", href: "?view=sales-catalog" }] }, ...footerGroups.slice(1)];

const cartSamples = [
  { item: "Testosterone Cypionate", who: "Example Patient", from: "Pharmacy B", note: "A licensed prescriber signs each prescription for one named patient." },
  { item: "NAD+ Injection", who: "Example Clinic", from: "Facility A", note: "Office-use products open after you enroll with that facility." },
];

const audiences: { tab: string; tone: Tone; title: string; text: string; points: string[]; links: { label: string; href: string }[] }[] = [
  { tab: "Clinics", tone: "matcha", title: "One catalog for the whole clinic", text: "Licensed 503A pharmacies and FDA-registered 503B outsourcing facilities in one catalog, filtered to each patient’s state.", points: ["E-prescribing built in", "Clinic-pay or patient-pay checkout", "Refills and records on the patient record"], links: [{ label: "503A ordering guide", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "View the catalog", href: "?view=sales-catalog" }] },
  { tab: "Med spas", tone: "dragonfruit", title: "Patient orders and office stock, one login", text: "Patient-specific prescriptions and office-use products run from the same account, in separate carts and records.", points: ["503B office-use products, after you enroll with that facility", "Each price in view before you order", "Ship to the clinic or the patient"], links: [{ label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "503B ordering guide", href: `${SITE}/solutions/503b-office-use-ordering` }] },
  { tab: "Men’s health practices", tone: "ube", title: "Hormone therapy orders without the fax", text: "Build the order with prescriber, patient and product, then send it in under a minute.", points: ["Controlled substances for prescribers with a DEA registration", "Refills on the same patient record", "Tracking from pharmacy review to delivery"], links: [{ label: "Hormone therapy guide", href: `${SITE}/solutions/trt-compounding-pharmacy` }, { label: "Book a demo", href: "?view=request-demo" }] },
  { tab: "Telehealth companies", tone: "slushie", title: "Patients in any state, one workflow", text: "Partner pharmacies are licensed across all 50 states and DC. The catalog only shows the ones that can ship to the selected patient’s state.", points: ["Send the patient a secure payment link", "Ship to the patient’s home", "Live tracking on your dashboard"], links: [{ label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }, { label: "See coverage", href: "#coverage" }] },
];

// Made-up licence pattern for five fictional pharmacies; it only exists to show the filter working.
const demoStates = [
  { code: "TX", name: "Texas", ok: [true, true, false, true, false] },
  { code: "FL", name: "Florida", ok: [false, true, true, false, true] },
  { code: "AZ", name: "Arizona", ok: [true, false, true, true, false] },
  { code: "NY", name: "New York", ok: [true, false, false, true, true] },
];

const orderParts: { key: string; icon: LucideIcon; label: string; value: string; hint: string }[] = [
  { key: "prescriber", icon: Stethoscope, label: "Prescriber", value: "Signs before sending", hint: "A licensed prescriber signs every prescription." },
  { key: "patient", icon: UserRound, label: "Patient", value: "Example Patient · TX", hint: "Picking the patient sets the catalog to their state." },
  { key: "product", icon: Pill, label: "Product", value: "Testosterone Cypionate · Pharmacy B", hint: "From a pharmacy licensed to ship to that state." },
];

const payers = [
  { id: "clinic", icon: Building2, label: "Clinic pays", sub: "You bill the patient yourself", tone: "lemon" as Tone, paidBy: "Example Clinic", next: "The clinic bills the patient itself", stamp: "Clinic-pay" },
  { id: "patient", icon: Link2, label: "Patient pays", sub: "By secure payment link", tone: "ube" as Tone, paidBy: "Example Patient", next: "The patient gets a secure payment link", stamp: "Patient-pay" },
];

const stages: { label: string; tone: Tone; who: string; text: string }[] = [
  { label: "Submitted", tone: "ube", who: "Your practice", text: "The order is built with prescriber, patient and product, then sent. No fax." },
  { label: "Pharmacy review", tone: "lemon", who: "Partner pharmacy", text: "The independently licensed pharmacy reviews the prescription, as it does for every order." },
  { label: "Compounding", tone: "dragonfruit", who: "Partner pharmacy", text: "The pharmacy compounds the order. ScriptLinkRx does not compound or dispense." },
  { label: "Shipped", tone: "slushie", who: "Partner pharmacy", text: "The pharmacy ships to the clinic or the patient, with live tracking on your dashboard." },
  { label: "Delivered", tone: "matcha", who: "On the record", text: "The order closes out. Refills and records stay on the same patient record." },
];

// One topic per kit FAQ, in the kit's order.
const faqTopics = ["Platform", "Platform", "Ordering", "Ordering", "Compliance", "Ordering", "Compliance", "Platform"];
const topicTones: Record<string, Tone> = { Platform: "ube", Ordering: "slushie", Compliance: "matcha" };
const topics = ["All", "Platform", "Ordering", "Compliance"];

const intents: { chip: string; text: string; cta: string; href: string; tone: Tone }[] = [
  { chip: "Register online", text: "Register my practice and add our prescriber details", cta: "Get started", href: "?view=register", tone: "ube" },
  { chip: "See a walkthrough", text: "Walk me through the catalog, the order form and tracking", cta: "Book a demo", href: "?view=request-demo", tone: "lemon" },
  { chip: "Look around first", text: "Let me browse the catalog before anything else", cta: "View the catalog", href: "?view=sales-catalog", tone: "matcha" },
];

function DemoTag({ children = "Demo" }: { children?: ReactNode }) {
  return <p className="c3-demo"><MousePointerClick size={12} aria-hidden="true" />{children}</p>;
}
function Note({ children }: { children: ReactNode }) {
  return <p className="c3-note"><Info size={14} aria-hidden="true" /><span>{children}</span></p>;
}

/* ---------- 1. Hero: 503A / 503B cart switcher ---------- */

function CartSwitcher() {
  const [active, setActive] = useState(0);
  const cart = carts[active], sample = cartSamples[active];
  return <div className="c3-switch" data-tone={cart.tone}>
    <Clay kind="ball" tone="lemon" size={64} at={{ right: "4%", top: "5%" }} bob />
    <Clay kind="ring" tone="ube" size={62} at={{ left: "3%", bottom: "5%" }} r={-12} />
    <Clay kind="capsule" tone="matcha" size={26} at={{ right: "8%", bottom: "6%" }} r={-22} bob />
    <div className="c3-card">
      <div className="c3-card-top"><DemoTag>Demo · cart switcher</DemoTag><span>Example Clinic</span></div>
      <div className="c3-seg" role="group" aria-label="Choose a cart to preview">
        {carts.map((item, index) => <button key={item.code} type="button" data-tone={item.tone} aria-pressed={index === active} onClick={() => setActive(index)}><i aria-hidden="true" /><b>{item.code}</b><small>{item.tag}</small></button>)}
      </div>
      <div key={cart.code} className="c3-card-body">
        <p className="c3-card-tag"><cart.icon size={14} aria-hidden="true" />{cart.code} · {cart.tag}</p>
        <p className="c3-card-title">{cart.title}</p>
        <dl>{cart.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
        <p className="c3-card-item"><b data-tone={avatarTones[active]} aria-hidden="true">{sample.from.slice(-1)}</b><span><strong>{sample.item}</strong><small>{sample.who} · {sample.from}</small></span><em>Price in view</em></p>
        <p className="c3-card-note"><Check size={14} aria-hidden="true" />{sample.note}</p>
        <a className="cla-link" href={cart.href}>{cart.link} <ArrowUpRight size={15} aria-hidden="true" /></a>
      </div>
    </div>
    <p className="c3-switch-cap">Illustrative demo with fictional details. Both carts run from one account, with separate checkouts and records.</p>
  </div>;
}

/* ---------- 2. Audience selector ---------- */

function Audience() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = audiences[active];
  const onKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: audiences.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + audiences.length) % audiences.length;
    setActive(next); tabs.current[next]?.focus();
  };
  return <section id="audience" className="cla-section c3-audience" aria-labelledby="c3-audience-title">
    <div className="cla-container">
      <p className="cla-eyebrow">Who it’s for</p>
      <h2 id="c3-audience-title">ScriptLinkRx for</h2>
      <div className="c3-pills" role="tablist" aria-label="Kind of practice" onKeyDown={onKey}>
        {audiences.map((tab, index) => <button key={tab.tab} ref={element => { tabs.current[index] = element; }} id={`c3-aud-tab-${index}`} type="button" role="tab" aria-selected={index === active} aria-controls="c3-aud-panel" tabIndex={index === active ? 0 : -1} data-tone={tab.tone} onClick={() => setActive(index)}>{tab.tab}</button>)}
      </div>
      <div id="c3-aud-panel" className="c3-aud-panel" role="tabpanel" aria-labelledby={`c3-aud-tab-${active}`} tabIndex={0} data-tone={item.tone}>
        <div key={item.tab} className="c3-aud-copy">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <div className="c3-aud-links">{item.links.map(link => <a key={link.label} className="cla-link" href={link.href}>{link.label} {link.href.startsWith("http") ? <ArrowUpRight size={15} aria-hidden="true" /> : <ArrowRight size={15} aria-hidden="true" />}</a>)}</div>
        </div>
        <ul key={`${item.tab}-points`} className="c3-aud-points">{item.points.map((point, index) => <li key={point} style={{ "--i": index } as CSSProperties}><span aria-hidden="true"><Check size={14} /></span>{point}</li>)}</ul>
      </div>
    </div>
  </section>;
}

/* ---------- 3. Catalog filter demo ---------- */

function CatalogDemo() {
  const [active, setActive] = useState(0);
  const state = demoStates[active];
  const shown = state.ok.filter(Boolean).length;
  const feature = features[0];
  return <section id="product" className="cla-section" aria-labelledby="c3-catalog-title">
    <div className="cla-container c3-split">
      <div>
        <Head id="c3-catalog-title" eyebrow="Catalog" title={feature.title} span={feature.span}>{feature.text}</Head>
        <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=sales-catalog">View the catalog</a><a className="cla-btn cla-btn-light" href="#coverage">See coverage</a></div>
      </div>
      <div className="c3-panel" data-tone="matcha">
        <Clay kind="blob" tone="lemon" size={48} at={{ right: "3%", top: "-14px" }} bob />
        <div className="c3-ui">
          <div className="c3-ui-top"><DemoTag>Demo · state filter</DemoTag><span><MapPin size={13} aria-hidden="true" />Example Patient ships to</span></div>
          <div className="c3-chips" role="group" aria-label="Patient’s state (demo)">
            {demoStates.map((item, index) => <button key={item.code} type="button" aria-pressed={index === active} aria-label={item.name} onClick={() => setActive(index)}>{item.code}</button>)}
          </div>
          <ul className="c3-rows" aria-label={`Demo pharmacies for ${state.name}`}>
            {state.ok.map((ok, index) => <li key={index} data-off={!ok}>
              <b data-tone={avatarTones[index]} aria-hidden="true">{LETTERS[index]}</b>
              <span>Pharmacy {LETTERS[index]}</span>
              {ok ? <em className="c3-ok"><Check size={12} aria-hidden="true" />Licensed in {state.code} · price in view</em> : <em className="c3-no"><EyeOff size={12} aria-hidden="true" />Hidden for {state.code}</em>}
            </li>)}
          </ul>
          <p className="c3-count" aria-live="polite">{shown} of 5 demo pharmacies shown for {state.name}</p>
        </div>
        <Note>Illustrative. Pharmacies A–E and their licence pattern are made up; the demo does not search the real catalog.</Note>
      </div>
    </div>
  </section>;
}

/* ---------- 4. Order builder ---------- */

function OrderBuilder() {
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);
  const count = orderParts.filter(part => ticked[part.key]).length;
  const ready = count === orderParts.length;
  const toggle = (key: string) => { setSent(false); setTicked(current => ({ ...current, [key]: !current[key] })); };
  const status = sent ? "Demo only: nothing was sent. In the real workflow this takes under a minute, with no fax." : ready ? "Ready. The Send button is lit." : `${count} of 3 added. Tick all three to light the Send button.`;
  return <section id="order" className="cla-section" aria-labelledby="c3-order-title">
    <div className="cla-container">
      <Head id="c3-order-title" eyebrow="Prescribe" title="Prescriber, patient, product." span="Then send." center>E-prescribing is built in. The order goes to the partner pharmacy, which reviews every prescription before it compounds and ships.</Head>
      <div className="c3-builder" data-tone="ube" data-ready={ready} data-sent={sent}>
        <fieldset className="c3-ticks">
          <legend><DemoTag>Demo · order builder</DemoTag><span>Tick what the order needs</span></legend>
          {orderParts.map(part => <label key={part.key} className="c3-tick">
            <input type="checkbox" checked={!!ticked[part.key]} onChange={() => toggle(part.key)} />
            <span className="c3-tick-box" aria-hidden="true"><Check size={15} /></span>
            <span className="c3-tick-text"><strong>{part.label}</strong><small>{part.hint}</small></span>
            <part.icon size={18} aria-hidden="true" />
          </label>)}
        </fieldset>
        <div className="c3-slip">
          <p className="c3-slip-head"><PenLine size={14} aria-hidden="true" />New order<em>503A · Patient cart</em></p>
          <dl>{orderParts.map(part => <div key={part.key} data-on={!!ticked[part.key]}><dt>{part.label}</dt><dd>{ticked[part.key] ? part.value : "Not added yet"}</dd></div>)}</dl>
          <div className="c3-meter" aria-hidden="true"><i style={{ "--p": count / 3 } as CSSProperties} /></div>
          <div className="c3-slip-actions">
            <button type="button" className="c3-send" aria-disabled={!ready || sent} onClick={() => { if (ready) setSent(true); }}>{sent ? <><Check size={16} aria-hidden="true" />Demo complete</> : <><PenLine size={16} aria-hidden="true" />Sign and send (demo)</>}</button>
            <button type="button" className="c3-reset" onClick={() => { setTicked({}); setSent(false); }}><RotateCcw size={14} aria-hidden="true" />Reset</button>
          </div>
          <p className="c3-status" aria-live="polite">{status}</p>
        </div>
      </div>
      <p className="cla-fine c3-center">Illustrative, with fictional details. ScriptLinkRx is not a pharmacy and not a prescriber; controlled substances work for prescribers with a DEA registration.</p>
    </div>
  </section>;
}

/* ---------- 5. Who pays ---------- */

function WhoPays() {
  const [active, setActive] = useState(0);
  const payer = payers[active];
  const feature = features[2];
  return <section id="pay" className="cla-section" aria-labelledby="c3-pay-title">
    <div className="cla-container c3-split c3-split-flip">
      <div className="c3-pay-stage" data-tone={payer.tone}>
        <Clay kind="ball" tone={payer.tone} size={56} at={{ left: "5%", top: "7%" }} bob />
        <Clay kind="cube" tone="tangerine" size={38} at={{ right: "7%", bottom: "9%" }} r={14} />
        <div className="c3-receipt-wrap" role="img" aria-label={`Illustrative receipt: ${payer.label.toLowerCase()}. Paid by ${payer.paidBy}. ${payer.next}.`}>
          <div className="c3-receipt">
            <p className="c3-receipt-head"><ReceiptText size={15} />Receipt<em>Illustrative</em></p>
            <dl>
              <div><dt>Order</dt><dd>Example Patient · 503A</dd></div>
              <div><dt>Pharmacy price</dt><dd>Shown before you order</dd></div>
              <div key={payer.id} className="c3-swap"><dt>Paid by</dt><dd>{payer.paidBy}</dd></div>
              <div key={`${payer.id}-next`} className="c3-swap"><dt>Next</dt><dd>{payer.next}</dd></div>
              <div><dt>Receipt</dt><dd>Kept with the order</dd></div>
            </dl>
            <p key={`${payer.id}-stamp`} className="c3-stamp">{payer.stamp}</p>
          </div>
        </div>
      </div>
      <div>
        <Head id="c3-pay-title" eyebrow="Pay" title={feature.title} span={feature.span}>{feature.text}</Head>
        <fieldset className="c3-payers">
          <legend><DemoTag>Demo · who pays</DemoTag></legend>
          {payers.map((item, index) => <label key={item.id} data-tone={item.tone}>
            <input type="radio" name="c3-payer" checked={index === active} onChange={() => setActive(index)} />
            <span><item.icon size={18} aria-hidden="true" /><strong>{item.label}</strong><small>{item.sub}</small><i aria-hidden="true"><Check size={13} /></i></span>
          </label>)}
        </fieldset>
        <Note>Changes the example receipt only. No payment is taken on this page.</Note>
      </div>
    </div>
  </section>;
}

/* ---------- 6. Tracker ---------- */

function Tracker() {
  const [stage, setStage] = useState(0);
  const current = stages[stage];
  const last = stages.length - 1;
  return <section id="track" className="cla-section" aria-labelledby="c3-track-title">
    <div className="cla-container">
      <Head id="c3-track-title" eyebrow="Track" title="Drag an order" span="from review to the door." center>Orders move through the same five stages in one list. Slide the example along to see what happens at each one.</Head>
      <div className="c3-tracker" data-tone={current.tone} style={{ "--p": stage / last } as CSSProperties}>
        <div className="c3-tracker-top"><DemoTag>Demo · order tracker</DemoTag><span>Example Patient · Testosterone Cypionate</span></div>
        <ol className="c3-stations">{stages.map((item, index) => <li key={item.label}><button type="button" data-done={index < stage} aria-current={index === stage ? "step" : undefined} aria-label={`Stage ${index + 1}: ${item.label}`} onClick={() => setStage(index)}><i aria-hidden="true">{index < stage ? <Check size={13} /> : index + 1}</i><span aria-hidden="true">{item.label}</span></button></li>)}</ol>
        <input className="c3-range" type="range" min={0} max={last} step={1} value={stage} aria-label="Order stage (demo)" aria-valuetext={`${current.label}, stage ${stage + 1} of ${stages.length}`} onChange={event => setStage(Number(event.target.value))} />
        <div className="c3-stage-card">
          <button type="button" className="c3-step" aria-label="Previous stage" aria-disabled={stage === 0} onClick={() => setStage(Math.max(0, stage - 1))}><ChevronLeft size={18} aria-hidden="true" /></button>
          <div aria-live="polite">
            <p className="cla-eyebrow">{`0${stage + 1} / 0${stages.length} · ${current.who}`}</p>
            <h3>{current.label}</h3>
            <p>{current.text}</p>
          </div>
          <button type="button" className="c3-step" aria-label="Next stage" aria-disabled={stage === last} onClick={() => setStage(Math.min(last, stage + 1))}><ChevronRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
      <p className="cla-fine c3-center">Illustrative. The order shown is fictional; partner pharmacies review, compound and ship every order.</p>
    </div>
  </section>;
}

/* ---------- 7. Specialties carousel ---------- */

function Carousel({ reduced }: { reduced: boolean }) {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const sync = () => {
    const element = rail.current;
    if (element) setEdge({ start: element.scrollLeft < 8, end: element.scrollLeft + element.clientWidth > element.scrollWidth - 8 });
  };
  // Move by one card; smooth scrolling is skipped when motion is reduced.
  const move = (direction: number) => {
    const element = rail.current;
    if (!element) return;
    const card = element.querySelector("li");
    element.scrollBy({ left: direction * ((card?.offsetWidth ?? 300) + 14), behavior: reduced ? "auto" : "smooth" });
  };
  return <section id="specialties" className="cla-section" aria-labelledby="c3-spec-title">
    <div className="cla-container">
      <div className="c3-spec-head">
        <Head id="c3-spec-title" eyebrow="Specialties" title="Five specialties," span="one catalog.">Scroll the cards, or use the arrows. Each one links to a guide written for licensed healthcare providers.</Head>
        <div className="c3-arrows">
          <button type="button" aria-label="Previous specialties" aria-disabled={edge.start} onClick={() => move(-1)}><ChevronLeft size={20} aria-hidden="true" /></button>
          <button type="button" aria-label="Next specialties" aria-disabled={edge.end} onClick={() => move(1)}><ChevronRight size={20} aria-hidden="true" /></button>
        </div>
      </div>
      <div ref={rail} className="c3-rail" role="region" aria-label="Specialties, scrollable" tabIndex={0} onScroll={sync}>
        <ul>{specialties.map((item, index) => <li key={item.title} data-tone={item.tone}>
          <div className="c3-spec-art"><span aria-hidden="true">{`0${index + 1}`}</span><img src={landingAsset(item.image)} alt="" loading="lazy" /></div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a className="cla-link" href={item.href}>Read the guide<span className="cla-sr"> for {item.title}</span> <ArrowUpRight size={15} aria-hidden="true" /></a>
        </li>)}</ul>
      </div>
      <p className="cla-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
    </div>
  </section>;
}

/* ---------- 9. FAQ with filter chips ---------- */

function Faq() {
  const [topic, setTopic] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const rows = faqs.map((item, index) => ({ ...item, index, topic: faqTopics[index] })).filter(item => topic === "All" || item.topic === topic);
  return <section id="faq" className="cla-section" aria-labelledby="c3-faq-title">
    <div className="cla-container c3-faq">
      <Head id="c3-faq-title" eyebrow="FAQ" title="Pick a topic." span="Get the short list." center />
      <div className="c3-chips c3-topics" role="group" aria-label="Filter questions by topic">
        {topics.map(item => <button key={item} type="button" aria-pressed={item === topic} onClick={() => { setTopic(item); setOpen(null); }}>{item}<small>{item === "All" ? faqs.length : faqTopics.filter(value => value === item).length}</small></button>)}
      </div>
      <p className="cla-sr" aria-live="polite">{rows.length} questions shown</p>
      <div className="c3-faq-list">{rows.map(item => <div key={item.q} data-open={open === item.index}>
        <h3><button type="button" id={`c3-faq-q-${item.index}`} aria-expanded={open === item.index} aria-controls={`c3-faq-${item.index}`} onClick={() => setOpen(open === item.index ? null : item.index)}><em data-tone={topicTones[item.topic]}>{item.topic}</em><span>{item.q}</span><i aria-hidden="true"><Plus size={16} /></i></button></h3>
        <div id={`c3-faq-${item.index}`} role="region" aria-labelledby={`c3-faq-q-${item.index}`} hidden={open !== item.index}><p>{item.a}</p></div>
      </div>)}</div>
      <p className="c3-faq-more">More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
    </div>
  </section>;
}

/* ---------- 10. CTA: a prompt-bar-looking strip ---------- */

function PromptCta() {
  const [active, setActive] = useState(0);
  const intent = intents[active];
  return <section id="cta" className="c3-cta-band" aria-labelledby="c3-cta-title">
    <div className="cla-container">
      <div className="c3-cta" data-tone={intent.tone}>
        <Clay kind="ball" tone="dragonfruit" size={58} at={{ left: "5%", top: "12%" }} bob />
        <Clay kind="capsule" tone="matcha" size={28} at={{ right: "6%", top: "16%" }} r={-18} bob />
        <Clay kind="cube" tone="lemon" size={40} at={{ left: "9%", bottom: "12%" }} r={16} />
        <Clay kind="ring" tone="slushie" size={56} at={{ right: "8%", bottom: "10%" }} />
        <p className="cla-eyebrow">Your turn</p>
        <h2 id="c3-cta-title">Done clicking demos? <span>Try the real thing.</span></h2>
        <div className="c3-bar">
          <Sparkles size={20} aria-hidden="true" />
          <p aria-live="polite"><span key={intent.chip}>{intent.text}</span><i aria-hidden="true" /></p>
          <a className="cla-btn cla-btn-ink" href={intent.href}>{intent.cta}<ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="c3-chips c3-intents" role="group" aria-label="What would you like to do?">
          {intents.map((item, index) => <button key={item.chip} type="button" data-tone={item.tone} aria-pressed={index === active} onClick={() => setActive(index)}><i aria-hidden="true" />{item.chip}</button>)}
        </div>
        <p className="c3-cta-fine">Not a text box: pick one and the button takes you there. Ordering opens once your account is activated.</p>
      </div>
    </div>
  </section>;
}

/* ---------- Page ---------- */

export function Clay3Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();

  return <ClayShell version={version} onVersionChange={onVersionChange} nav={nav} footer={footer}>
    <section id="hero" className="c3-hero" aria-labelledby="c3-hero-title">
      <div className="cla-container c3-hero-grid">
        <div className="c3-hero-copy">
          <p className="cla-eyebrow">Compounding orders · hands-on tour</p>
          <h1 id="c3-hero-title">Click through a compounding order before you sign up</h1>
          <p className="c3-lede">One catalog across licensed 503A pharmacies and FDA-registered 503B outsourcing facilities. Every section below has a small demo to try, starting with the two carts.</p>
          <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=register">Get started</a><a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a></div>
          <ul className="c3-hero-facts"><li><strong>17</strong> partner pharmacies</li><li><strong>5,000+</strong> SKUs</li><li><strong>1,250+</strong> clinics</li><li><strong>50</strong> states and DC</li></ul>
        </div>
        <CartSwitcher />
      </div>
    </section>

    <Audience />
    <CatalogDemo />
    <OrderBuilder />
    <WhoPays />
    <Tracker />
    <Carousel reduced={reduced} />

    <section id="coverage" className="cla-section" aria-labelledby="c3-coverage-title">
      <div className="cla-container">
        <div className="c3-cov-head">
          <Head id="c3-coverage-title" eyebrow="Coverage" title="This one is real." span="Click your state.">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Head>
          <p className="c3-cov-tag"><MapPin size={15} aria-hidden="true" />Not a demo: the map reads the pharmacy directory snapshot.</p>
        </div>
        <div className="cla-coverage"><LandingCoverage /></div>
        <p className="cla-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <Faq />
    <PromptCta />
  </ClayShell>;
}
