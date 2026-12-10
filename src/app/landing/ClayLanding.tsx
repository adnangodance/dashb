import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, CreditCard, FileText, Info, Link2, MapPin, Pause, PenLine, Pill, Play, Plus, RefreshCw, RotateCcw, Search, Stethoscope, Tag, Truck, UserRound } from "lucide-react";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { type LandingVersion } from "./LandingVersions";
import { Clay, ClayShell, Head, Hills, SITE, carts, facts, faqs, features, logos, roles, specialties, startSteps, trust, useOnScreen, useReducedMotion, type Tone } from "./ClayKit";

// Laid out after clay.com as read on 8 December 2026: an oat-white page with hairline frame rules,
// fruit-named colour families (matcha, ube, lemon, slushie, dragonfruit, tangerine), soft clay-like
// 3D shapes on green hills under a blue sky, a prompt box with preset chips ("What do you want to
// build?"), feature rows tagged with coloured pills and table-like product UI. Here the prompt box
// asks what the practice needs compounded and plays a pre-made, self-running clip of that order
// moving through the catalog. It is a demo: it does not search or read the request. Copy and facts
// follow RampLanding.tsx. Patients, orders and "Pharmacy A-E" in the mock-ups are fictional.
const LETTERS = "ABCDE";

/* ---------- The prompt clips (pre-made, illustrative) ---------- */

type Clip = {
  id: string; chip: string; prompt: string; tone: Tone; cart: string; who: string; filter: string;
  fitLabel: string; okLabel: string; noLabel: string; rowNoun: string; product: string;
  ok: boolean[]; pick: number; pay: 0 | 1; shipTo: string; send: string; first: string; check: string; track: string[];
};

const track = (review: string) => ["Submitted", review, "Compounding", "Shipped", "Delivered"];

const clips: Clip[] = [
  { id: "rx", chip: "Patient prescription", prompt: "Testosterone Cypionate for a patient in Austin, Texas, shipped to their home", tone: "ube", cart: "503A · Patient cart", who: "Example Patient · Austin, TX", filter: "Ships to TX", fitLabel: "Licensed in TX", okLabel: "Licensed", noLabel: "Not in TX", rowNoun: "Pharmacy", product: "Testosterone Cypionate", ok: [true, true, false, true, false], pick: 1, pay: 0, shipTo: "Patient’s home", send: "Sign and send", first: "Patient picked · catalog set to Texas", check: "Checking which pharmacies are licensed in Texas", track: track("Pharmacy review") },
  { id: "office", chip: "Office-use stock", prompt: "NAD+ Injection for in-office use at our practice", tone: "slushie", cart: "503B · Office cart", who: "Example Clinic · office use", filter: "503B facilities", fitLabel: "Enrolled", okLabel: "Enrolled", noLabel: "Enroll first", rowNoun: "Facility", product: "NAD+ Injection", ok: [true, false, true, false, false], pick: 0, pay: 0, shipTo: "Your practice", send: "Place order", first: "Office cart opened · 503B facilities only", check: "Checking which facilities you’re enrolled with", track: track("Facility review") },
  { id: "refill", chip: "Refill, patient pays", prompt: "A Sermorelin refill for a patient in Florida, paid through a secure patient link", tone: "dragonfruit", cart: "503A · Refill", who: "Example Patient · refill", filter: "Ships to FL", fitLabel: "Licensed in FL", okLabel: "Licensed", noLabel: "Not in FL", rowNoun: "Pharmacy", product: "Sermorelin", ok: [false, true, true, false, true], pick: 2, pay: 1, shipTo: "Patient’s home", send: "Sign and send", first: "Refill opened from the same patient record", check: "Checking which pharmacies are licensed in Florida", track: track("Pharmacy review") },
  { id: "clinic", chip: "Ship to the clinic", prompt: "Glutathione for a patient in Arizona, shipped to our clinic", tone: "tangerine", cart: "503A · Patient cart", who: "Example Patient · Phoenix, AZ", filter: "Ships to AZ", fitLabel: "Licensed in AZ", okLabel: "Licensed", noLabel: "Not in AZ", rowNoun: "Pharmacy", product: "Glutathione", ok: [true, false, true, true, false], pick: 3, pay: 0, shipTo: "Your clinic", send: "Sign and send", first: "Patient picked · catalog set to Arizona", check: "Checking which pharmacies are licensed in Arizona", track: track("Pharmacy review") },
];
const avatarTones: Tone[] = ["matcha", "ube", "lemon", "slushie", "dragonfruit"];

type Phase = "typing" | "waiting" | "playing" | "done";
const LAST = 9, STEP_MS = 950, TYPE_MS = 24, HOLD_MS = 4200;

function caption(clip: Clip, step: number) {
  const plural = clip.rowNoun === "Facility" ? "facilities" : "pharmacies";
  return [`New order · ${clip.cart}`, clip.first, clip.check, `${clip.product} from matched ${plural} only`, "Each price in view before you order", `${clip.rowNoun} ${LETTERS[clip.pick]} picked · ${clip.id === "office" ? "office cart ready" : "prescriber signs"}`, clip.pay ? "Sent · secure payment link to the patient" : "Sent in under a minute · no fax", clip.track[1], "Compounding", "Shipped · live tracking on your dashboard"][step];
}

// Keyword match only: the box picks the closest of four pre-made clips. Nothing is searched or read.
function matchClip(value: string) {
  const text = value.toLowerCase();
  if (/503b|office|stock|nad/.test(text)) return 1;
  if (/refill|link|patient pay|sermorelin|florida/.test(text)) return 2;
  if (/clinic|glutathione|arizona/.test(text)) return 3;
  return 0;
}

function Cell({ state, className = "", children }: { state: "idle" | "run" | "done"; className?: string; children: ReactNode }) {
  return <span className={`cla-cell ${className}`} data-state={state}>{state === "done" ? <span className="cla-val">{children}</span> : <i className="cla-skel" />}</span>;
}

/* ---------- Hero centrepiece: prompt box + self-running clip ---------- */

function ClipWindow({ clip, step, phase, status, controls }: { clip: Clip; step: number; phase: Phase; status: string; controls: ReactNode }) {
  const state = (start: number): "idle" | "run" | "done" => step > start ? "done" : step === start && phase === "playing" ? "run" : "idle";
  const reached = step >= 6 ? step - 5 : 0;
  const ready = step >= 5;
  return <figure className="cla-clip" data-tone={clip.tone} aria-label={`Illustrative preview: the “${clip.chip}” example order moving through the ScriptLinkRx catalog`}>
    <div className="cla-clip-screen" aria-hidden="true">
      <div className="cla-clip-bar"><span className="cla-clip-dots"><i /><i /><i /></span><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" /><strong>New order</strong><span>Example Clinic</span><em>{clip.cart}</em></div>
      <div className="cla-clip-tools">
        <span className="cla-clip-search"><Search size={13} />Search 5,000+ products</span>
        <span data-on={step >= 1}><UserRound size={13} />{step >= 1 ? clip.who : "Choose a patient"}</span>
        <span data-on={step >= 1}><MapPin size={13} />{clip.filter}</span>
      </div>
      <div className="cla-table">
        <div className="cla-tr cla-th"><span className="cla-num">#</span><span><i data-tone="blueberry"><Building2 size={11} /></i>{clip.rowNoun}</span><span><i data-tone="matcha"><MapPin size={11} /></i>{clip.fitLabel}</span><span><i data-tone="ube"><Pill size={11} /></i>Product</span><span className="cla-col-price"><i data-tone="lemon"><Tag size={11} /></i>Price</span><span className="cla-col-status"><i data-tone="slushie"><Truck size={11} /></i>Status</span></div>
        {clip.ok.map((ok, index) => <div key={`${clip.id}-${index}`} className="cla-tr" data-off={!ok && step >= 3} data-pick={index === clip.pick && ready} style={{ "--i": index } as CSSProperties}>
          <span className="cla-num">{index + 1}</span>
          <span className="cla-name"><b data-tone={avatarTones[index]}>{LETTERS[index]}</b>{clip.rowNoun} {LETTERS[index]}</span>
          <Cell state={state(2)}>{ok ? <em className="cla-pill-ok"><Check size={11} />{clip.okLabel}</em> : <em className="cla-pill-no">{clip.noLabel}</em>}</Cell>
          <Cell state={state(3)}>{ok ? clip.product : <small>Hidden</small>}</Cell>
          <Cell state={state(4)} className="cla-col-price">{ok ? <em className="cla-pill-price">In view</em> : <small>—</small>}</Cell>
          <Cell state={step >= 6 ? "done" : "idle"} className="cla-col-status">{index === clip.pick ? <em className="cla-pill-status" data-stage={reached}>{clip.track[reached - 1]}</em> : <small>—</small>}</Cell>
        </div>)}
      </div>
      <div className="cla-drawer" data-on={ready}>
        <dl>
          <div><dt>Product</dt><dd>{ready ? clip.product : "—"}</dd></div>
          <div><dt>From</dt><dd>{ready ? `${clip.rowNoun} ${LETTERS[clip.pick]}` : "—"}</dd></div>
          <div><dt>Ships to</dt><dd>{ready ? clip.shipTo : "—"}</dd></div>
        </dl>
        <span className="cla-seg"><b data-on={ready && clip.pay === 0}>Clinic pays</b><b data-on={ready && clip.pay === 1}>Patient link</b></span>
        <span className="cla-send" data-sent={step >= 6}>{step >= 6 ? <><Check size={14} />Sent</> : <><PenLine size={14} />{clip.send}</>}</span>
      </div>
      <ol className="cla-track">{clip.track.map((label, index) => <li key={label} data-on={index < reached}><i />{label}</li>)}</ol>
    </div>
    <div className="cla-clip-foot"><p aria-hidden="true"><span data-live={phase === "playing" || phase === "typing"} />{status}</p>{controls}</div>
    <figcaption>Illustrative preview. Patients, orders and Pharmacies A–E are fictional.</figcaption>
  </figure>;
}

function PromptStage({ reduced }: { reduced: boolean }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(reduced ? clips[0].prompt : "");
  const [phase, setPhase] = useState<Phase>(reduced ? "done" : "typing");
  const [step, setStep] = useState(reduced ? LAST : 0);
  const [auto, setAuto] = useState(!reduced);
  const [paused, setPaused] = useState(false);
  const [note, setNote] = useState("");
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.2);
  const go = useRef<HTMLAnchorElement>(null);
  const clip = clips[index];
  const running = onScreen && !paused && !reduced;

  // Reduced motion switched on mid-clip: show the finished frame and stop cycling.
  useEffect(() => {
    if (!reduced) return;
    setAuto(false); setStep(LAST); setPhase("done");
    setText(current => current || clips[0].prompt);
  }, [reduced]);

  // One timer drives the whole clip: type the example, step through the order, hold, then the next example.
  useEffect(() => {
    let timer = 0;
    const later = (ms: number, run: () => void) => { timer = window.setTimeout(run, ms); };
    if (phase === "waiting") {
      if (text.trim()) later(650, () => {
        const next = matchClip(text);
        setIndex(next); setNote(`Playing the closest example clip: ${clips[next].chip}.`);
        if (reduced) { setStep(LAST); setPhase("done"); } else { setStep(0); setPaused(false); setPhase("playing"); }
      });
    } else if (running) {
      if (phase === "typing") later(text.length < clip.prompt.length ? TYPE_MS : 320, () => {
        if (text.length < clip.prompt.length) setText(clip.prompt.slice(0, text.length + 1)); else { setStep(0); setPhase("playing"); }
      });
      else if (phase === "playing") later(STEP_MS, () => { if (step >= LAST) setPhase("done"); else setStep(step + 1); });
      else if (auto) later(HOLD_MS, () => { setIndex((index + 1) % clips.length); setText(""); setStep(0); setPhase("typing"); });
    }
    return () => window.clearTimeout(timer);
  }, [phase, text, step, auto, running, reduced, index, clip.prompt]);

  const choose = (next: number) => {
    setAuto(false); setIndex(next); setPaused(false);
    setNote(`Playing the ${clips[next].chip} example clip.`);
    if (reduced) { setText(clips[next].prompt); setStep(LAST); setPhase("done"); }
    else { setText(""); setStep(0); setPhase("typing"); }
  };
  const focus = () => {
    setAuto(false);
    if (phase === "typing") { setText(clip.prompt); setStep(0); setPhase("playing"); }
  };
  const keyDown = (event: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); go.current?.click(); }
  };
  const replay = () => { setPaused(false); setStep(0); setPhase("playing"); };

  const status = paused ? "Paused" : phase === "typing" ? "Typing an example request…" : phase === "waiting" ? (text.trim() ? "Finding the closest example clip…" : "Type a request, or pick an example") : caption(clip, step);
  const controls = reduced ? null : <div className="cla-clip-controls">
    <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play the clip" : "Pause the clip"}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}</button>
    <button type="button" onClick={replay} aria-label="Replay the clip"><RotateCcw size={14} aria-hidden="true" /></button>
  </div>;

  return <div ref={ref} className="cla-stage" data-tone={clip.tone}>
    <Hills className="cla-hills" />
    <span className="cla-cloud" style={{ left: "5%", top: "7%" }} aria-hidden="true" />
    <span className="cla-cloud cla-cloud-b" style={{ right: "18%", top: "3%" }} aria-hidden="true" />
    <Clay kind="ball" tone="lemon" size={84} at={{ right: "1.5%", top: "9%" }} bob />
    <Clay kind="ring" tone="ube" size={78} at={{ right: "4%", bottom: "3%" }} r={-10} bob />
    <Clay kind="capsule" tone="dragonfruit" size={34} at={{ left: "3%", bottom: "6%" }} r={-14} />
    <Clay kind="ball" tone="tangerine" size={28} at={{ left: "25%", bottom: "5%" }} />
    <Clay kind="cube" tone="matcha" size={42} at={{ left: "31%", bottom: "8%" }} r={16} />
    <Clay kind="blob" tone="slushie" size={46} at={{ left: "1.5%", top: "44%" }} bob />

    <div className="cla-prompt">
      <label className="cla-prompt-title" htmlFor="cla-prompt-input">What do you need compounded?</label>
      <div className="cla-prompt-box">
        <textarea id="cla-prompt-input" rows={3} value={text} placeholder="Describe an order, or pick an example below" aria-describedby="cla-prompt-note" onChange={event => { setAuto(false); setText(event.target.value); setPhase("waiting"); }} onFocus={focus} onKeyDown={keyDown} />
        <div className="cla-prompt-row">
          <span className="cla-prompt-match"><i data-tone={clip.tone} />Example: {clip.chip}</span>
          <a ref={go} className="cla-prompt-go" href="?view=sales-catalog">Open catalog<ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="cla-chips" role="group" aria-label="Example orders">
        {clips.map((item, position) => <button key={item.id} type="button" data-tone={item.tone} aria-pressed={position === index} onClick={() => choose(position)}><i aria-hidden="true" />{item.chip}</button>)}
      </div>
      <p id="cla-prompt-note" className="cla-prompt-note"><Info size={14} aria-hidden="true" /><span>Illustrative preview. The box plays one of four pre-made clips; it doesn’t search or read what you type. Enter opens the real catalog.</span></p>
    </div>

    <div className="cla-tube" data-flow={phase === "playing" && !paused} aria-hidden="true"><i /><i /><i /></div>
    <ClipWindow clip={clip} step={step} phase={phase} status={status} controls={controls} />
    <p className="cla-sr" aria-live="polite">{note}</p>
  </div>;
}

/* ---------- Feature art (illustrative) ---------- */

function FeatureArt({ index }: { index: number }) {
  if (index === 0) return <>
    <span className="cla-lens" aria-hidden="true" />
    <Clay kind="ball" tone="lemon" size={30} at={{ right: "12%", top: "14%" }} bob />
    <div className="cla-ui" aria-hidden="true">
      <p className="cla-ui-head"><MapPin size={14} />Patient ships to Texas<em>Filtered</em></p>
      <ul className="cla-ui-rows">{[{ name: "Pharmacy A", ok: true }, { name: "Pharmacy B", ok: true }, { name: "Pharmacy C", ok: false }].map(row => <li key={row.name} data-off={!row.ok}><b>{row.name.slice(-1)}</b>{row.name}<em>{row.ok ? <><Check size={12} />Shown</> : "Hidden"}</em></li>)}</ul>
      <p className="cla-ui-foot"><Search size={13} />5,000+ SKUs, filtered by licensure</p>
    </div>
  </>;
  if (index === 1) return <>
    <Clay kind="capsule" tone="ube" size={40} at={{ left: "7%", top: "12%" }} r={-32} bob />
    <Clay kind="ball" tone="dragonfruit" size={26} at={{ right: "9%", bottom: "16%" }} />
    <div className="cla-ui" aria-hidden="true">
      <p className="cla-ui-head"><FileText size={14} />New order<em>503A</em></p>
      <dl className="cla-ui-form"><div><dt>Prescriber</dt><dd><Stethoscope size={13} />Signs before sending</dd></div><div><dt>Patient</dt><dd>Example Patient · TX</dd></div><div><dt>Product</dt><dd>Testosterone Cypionate</dd></div></dl>
      <svg className="cla-ui-sign" viewBox="0 0 200 44" fill="none"><path d="M6 32c10-18 18-24 22-20s-8 22-2 22 14-22 20-20-4 18 2 18 10-12 16-12 2 10 8 10 12-8 20-8 10 6 18 6 16-4 26-6" /></svg>
      <span className="cla-ui-button"><PenLine size={14} />Sign and send</span>
    </div>
  </>;
  if (index === 2) return <>
    <span className="cla-coins" aria-hidden="true"><i /><i /><i /></span>
    <Clay kind="ring" tone="tangerine" size={44} at={{ right: "9%", top: "12%" }} bob />
    <div className="cla-ui" aria-hidden="true">
      <p className="cla-ui-head"><CreditCard size={14} />Checkout</p>
      <p className="cla-ui-line"><span>Pharmacy price</span><b>Shown before you order</b></p>
      <div className="cla-ui-options"><span data-on="true"><Building2 size={16} /><b>Clinic pays</b><small>You bill the patient</small><Check size={14} /></span><span><Link2 size={16} /><b>Patient pays</b><small>Secure payment link</small></span></div>
    </div>
  </>;
  return <>
    <span className="cla-parcel" aria-hidden="true" />
    <Clay kind="ball" tone="matcha" size={28} at={{ right: "10%", top: "16%" }} bob />
    <div className="cla-ui" aria-hidden="true">
      <p className="cla-ui-head"><Truck size={14} />Order · Example Patient<em>Live</em></p>
      <ol className="cla-ui-track">{[{ label: "Pharmacy review", on: "done" }, { label: "Compounding", on: "done" }, { label: "Shipped", on: "now" }, { label: "Delivered", on: "next" }].map(row => <li key={row.label} data-on={row.on}><i>{row.on === "done" && <Check size={10} />}</i>{row.label}</li>)}</ol>
      <p className="cla-ui-foot"><RefreshCw size={13} />Refill reminder on the same record</p>
    </div>
  </>;
}

/* ---------- Specialty tabs ---------- */

function Specialties() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = specialties[active];
  const onKey = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: specialties.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = (moves[event.key] + specialties.length) % specialties.length;
    setActive(next); tabs.current[next]?.focus();
  };
  return <section id="specialties" className="cla-section" aria-labelledby="cla-spec-title">
    <div className="cla-container">
      <Head id="cla-spec-title" eyebrow="Specialties" title="Practices build" span="on ScriptLinkRx." center>Compounded medication ordering for a wide range of specialties, from one catalog.</Head>
      <div className="cla-tabs" role="tablist" aria-label="Specialties" onKeyDown={onKey}>
        {specialties.map((tab, position) => <button key={tab.title} ref={element => { tabs.current[position] = element; }} id={`cla-tab-${position}`} type="button" role="tab" aria-selected={position === active} aria-controls="cla-tab-panel" tabIndex={position === active ? 0 : -1} data-tone={tab.tone} onClick={() => setActive(position)}><i aria-hidden="true" />{tab.title}</button>)}
      </div>
      <div id="cla-tab-panel" className="cla-tab-panel" role="tabpanel" aria-labelledby={`cla-tab-${active}`} tabIndex={0} data-tone={item.tone}>
        <div className="cla-tab-copy">
          <p className="cla-eyebrow">{`0${active + 1} / 0${specialties.length}`}</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul className="cla-ticks">{["Catalog filtered to the patient’s state", "Prices shown before you order", "Clinic-pay or patient-pay checkout"].map(point => <li key={point}><Check size={15} aria-hidden="true" />{point}</li>)}</ul>
          <a className="cla-link" href={item.href}>Read the {item.title.toLowerCase()} guide <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="cla-tab-art">
          <Clay kind="ball" tone={item.tone} size={64} at={{ left: "6%", top: "10%" }} bob />
          <Clay kind="capsule" tone="lemon" size={26} at={{ right: "8%", bottom: "12%" }} r={24} />
          <img key={item.image} src={landingAsset(item.image)} alt="" loading="lazy" />
          <p className="cla-tab-chip" aria-hidden="true"><Pill size={14} />One catalog · {item.title}</p>
        </div>
      </div>
      <p className="cla-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
    </div>
  </section>;
}

/* ---------- Page ---------- */

export function ClayLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return <ClayShell version={version} onVersionChange={onVersionChange}>
    <section id="hero" className="cla-hero" aria-labelledby="cla-hero-title">
      <div className="cla-container">
        <div className="cla-hero-copy">
          <h1 id="cla-hero-title">Build every compounding order in one place</h1>
          <p className="cla-lede">One catalog across licensed 503A pharmacies and FDA-registered 503B outsourcing facilities, filtered to your patient’s state, with e-prescribing, payment and tracking built in.</p>
          <div className="cla-actions">
            <a className="cla-btn cla-btn-ink" href="?view=register">Get started</a>
            <a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a>
          </div>
          <p className="cla-hero-alt">or look around first, <a href="?view=sales-catalog">browse the catalog <ArrowRight size={14} aria-hidden="true" /></a></p>
        </div>
        <PromptStage reduced={reduced} />
      </div>
    </section>

    <section className="cla-logos" aria-label="Partner pharmacies">
      <p className="cla-container">Filled by independently licensed partner pharmacies. Ordered by <strong>1,250+ clinics</strong>.</p>
      <div className="cla-marquee" tabIndex={0} role="group" aria-label="Partner pharmacy logos">
        <ul>{[...logos, ...logos].map((item, position) => <li key={position} aria-hidden={position >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
      </div>
      <p className="cla-container cla-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
    </section>

    <section className="cla-facts-band" aria-label="The network in numbers">
      <ul className="cla-container cla-facts">{facts.map(item => <li key={item.label} data-tone={item.tone}>
        <Clay kind={item.kind} tone={item.tone} size={item.kind === "capsule" ? 30 : 58} at={{ right: "8%", top: "12%" }} r={item.kind === "capsule" ? -24 : 10} />
        <strong>{item.value}</strong><span>{item.label}</span>
      </li>)}</ul>
    </section>

    <section id="product" className="cla-section" aria-labelledby="cla-product-title">
      <div className="cla-container">
        <Head id="cla-product-title" eyebrow="The platform" title="Search, send, pay and track" span="any compounding order." center>One workflow from the first search to the patient’s door, for clinics, med spas and telehealth practices.</Head>
        <div className="cla-features">
          {features.map((feature, position) => <article key={feature.pill} className="cla-feature" data-tone={feature.tone} aria-labelledby={`cla-feature-${position}`}>
            <div className="cla-feature-copy">
              <div className="cla-pills">{features.map((pill, other) => other === position ? <span key={pill.pill} data-tone={pill.tone} data-on="true">{pill.pill}</span> : <span key={pill.pill} data-tone={pill.tone} aria-hidden="true" />)}</div>
              <h3 id={`cla-feature-${position}`}>{feature.title} <span>{feature.span}</span></h3>
              <p>{feature.text}</p>
              <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=register">Get started</a><a className="cla-btn cla-btn-light" href={feature.link.href}>{feature.link.label}</a></div>
            </div>
            <div className="cla-feature-art" role="img" aria-label={`Illustration: ${feature.pill.toLowerCase()} step in ScriptLinkRx, with fictional details`}><FeatureArt index={position} /></div>
          </article>)}
        </div>
      </div>
    </section>

    <section id="roles" className="cla-section" aria-labelledby="cla-roles-title">
      <div className="cla-container">
        <Head id="cla-roles-title" eyebrow="Who does what" title="Not a pharmacy. Not a prescriber." span="The platform between them.">ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</Head>
        <div className="cla-roles">{roles.map((role, position) => <article key={role.title} data-tone={role.tone} data-us={!role.icon || undefined}>
          <span className="cla-role-icon">{role.icon ? <role.icon size={22} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" />}</span>
          <p className="cla-role-step">{`0${position + 1}`}</p>
          <h3>{role.title}</h3>
          <p>{role.text}</p>
          <ul>{role.points.map(point => <li key={point}><Check size={14} aria-hidden="true" />{point}</li>)}</ul>
        </article>)}</div>
      </div>
    </section>

    <Specialties />

    <section id="sourcing" className="cla-section" aria-labelledby="cla-sourcing-title">
      <div className="cla-container">
        <Head id="cla-sourcing-title" eyebrow="503A & 503B" title="503A for your patients." span="503B for your practice." center>Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. One account runs both, in separate carts and records.</Head>
        <div className="cla-carts">
          {carts.map(cart => <article key={cart.code} data-tone={cart.tone}>
            <p className="cla-cart-code" aria-hidden="true">{cart.code}</p>
            <p className="cla-cart-tag"><cart.icon size={14} aria-hidden="true" />{cart.code} · {cart.tag}</p>
            <h3>{cart.title}</h3>
            <dl>{cart.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
            <a className="cla-link" href={cart.href}>{cart.link} <ArrowUpRight size={15} aria-hidden="true" /></a>
          </article>)}
          <span className="cla-carts-join" aria-hidden="true">Kept separate · one account</span>
        </div>
        <ul className="cla-notes">
          <li><Check size={15} aria-hidden="true" />503B office-use products, after you enroll with that facility</li>
          <li><Check size={15} aria-hidden="true" />Controlled substances for prescribers with a DEA registration</li>
          <li><Check size={15} aria-hidden="true" />Separate carts, checkouts and records</li>
        </ul>
      </div>
    </section>

    <section id="coverage" className="cla-section" aria-labelledby="cla-coverage-title">
      <div className="cla-container">
        <Head id="cla-coverage-title" eyebrow="Coverage" title="Your patient’s state decides" span="what you see.">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Head>
        <div className="cla-coverage"><LandingCoverage /></div>
        <p className="cla-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="cla-section" aria-labelledby="cla-trust-title">
      <div className="cla-container cla-trust">
        <div className="cla-trust-badge" data-tone="matcha">
          <Clay kind="ball" tone="lemon" size={54} at={{ left: "8%", top: "9%" }} bob />
          <Clay kind="ring" tone="ube" size={60} at={{ right: "7%", bottom: "8%" }} r={20} />
          <img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" />
          <p>ScriptLinkRx is LegitScript certified.</p>
        </div>
        <div>
          <Head id="cla-trust-title" eyebrow="Trust & compliance" title="Licensed pharmacies," span="built in.">Every order is filled by an independently licensed pharmacy or outsourcing facility, which is responsible for its own compliance.</Head>
          <ul className="cla-trust-list">{trust.map(item => <li key={item.title}><span data-tone={item.tone}><item.icon size={18} aria-hidden="true" /></span><div><strong>{item.title}</strong><p>{item.text}</p></div></li>)}</ul>
        </div>
      </div>
    </section>

    <section id="start" className="cla-section" aria-labelledby="cla-start-title">
      <div className="cla-container">
        <Head id="cla-start-title" eyebrow="Getting started" title="Start with the practice" span="you already run.">Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</Head>
        <ol className="cla-start">{startSteps.map((item, position) => <li key={item.tag} data-tone={item.tone}>
          <div className="cla-start-art" aria-hidden="true"><span className="cla-start-num">{`0${position + 1}`}</span><Clay kind={item.kind} tone={item.tone} size={item.kind === "capsule" ? 30 : 52} at={{ right: "12%", top: "16%" }} r={item.kind === "capsule" ? -28 : 12} bob /></div>
          <p className="cla-eyebrow">Step {position + 1} · {item.tag}</p>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a className="cla-link" href={item.href}>{item.cta} <ArrowRight size={15} aria-hidden="true" /></a>
        </li>)}</ol>
      </div>
    </section>

    <section id="faq" className="cla-section" aria-labelledby="cla-faq-title">
      <div className="cla-container cla-faq">
        <div className="cla-faq-intro">
          <Head id="cla-faq-title" eyebrow="FAQ" title="Fair questions." span="Straight answers." />
          <p>More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="cla-faq-list">{faqs.map((item, position) => <div key={item.q} data-open={open === position}>
          <h3><button type="button" id={`cla-faq-q-${position}`} aria-expanded={open === position} aria-controls={`cla-faq-${position}`} onClick={() => setOpen(open === position ? null : position)}>{item.q}<span className="cla-faq-icon" aria-hidden="true"><Plus size={16} /></span></button></h3>
          <div id={`cla-faq-${position}`} role="region" aria-labelledby={`cla-faq-q-${position}`} hidden={open !== position}><p>{item.a}</p></div>
        </div>)}</div>
      </div>
    </section>

    <section id="cta" className="cla-closing-band" aria-labelledby="cla-closing-title">
      <div className="cla-container">
        <div className="cla-closing">
          <Hills className="cla-hills" />
          <span className="cla-cloud" style={{ left: "8%", top: "12%" }} aria-hidden="true" />
          <span className="cla-cloud cla-cloud-b" style={{ right: "12%", top: "20%" }} aria-hidden="true" />
          <Clay kind="ball" tone="dragonfruit" size={70} at={{ left: "7%", bottom: "16%" }} bob />
          <Clay kind="capsule" tone="ube" size={36} at={{ right: "8%", bottom: "20%" }} r={-18} bob />
          <Clay kind="cube" tone="lemon" size={44} at={{ left: "20%", bottom: "8%" }} r={18} />
          <Clay kind="ring" tone="slushie" size={58} at={{ right: "22%", bottom: "6%" }} />
          <h2 id="cla-closing-title">Turn your next prescription into a tracked order today</h2>
          <p>Request a demo for a walkthrough, or register online. Ordering opens once your account is activated.</p>
          <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=register">Get started</a><a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a></div>
        </div>
      </div>
    </section>
  </ClayShell>;
}
