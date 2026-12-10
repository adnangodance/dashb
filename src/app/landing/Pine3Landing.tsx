import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Activity, ArrowRight, ArrowUpRight, Ban, BellRing, Building2, Check, ClipboardList, CreditCard, FileText, FlaskConical, Heart, Home, KeyRound, Leaf, Link2, Lock, MapPin, PackageCheck, PenLine, RotateCcw, Scale, Send, ShieldCheck, Smartphone, Sparkles, Stethoscope, Store, Truck, Video, X, type LucideIcon } from "lucide-react";
import { landingAsset } from "./assets";
import { type LandingVersion } from "./LandingVersions";
import { Btn, FaqList, Head, LogoStrip, PineconeShell, SITE, comparison, duties, facts, faqs, logos, parties, specialties, useOnScreen, useReducedMotion, type PineFooterGroup, type PineNavItem } from "./PineconeKit";
import coverage from "./coverage-map.json";
import "./LandingPine3.css";

/* Version 60.3, "By role": the product explained through the five people around one order. Ten
   sections: hero, practices, prescriber, frontdesk, owner, patient, pharmacy, platform, catalog, cta.
   Shared parts come from PineconeKit.tsx; own classes are prefixed p3- (LandingPine3.css). Every
   mock-up is illustrative: patients, prescribers, order numbers and times are fictional, no prices. */

const nav: PineNavItem[] = [
  { label: "Practices", href: "#practices" },
  { label: "By role", href: "#prescriber" },
  { label: "Who does what", href: "#platform" },
  { label: "Catalog & coverage", href: "#catalog" },
  { label: "FAQ", href: "#faq" },
];

const footer: PineFooterGroup[] = [
  { label: "Platform", links: [{ label: "Your kind of practice", href: "#practices" }, { label: "By role", href: "#prescriber" }, { label: "Who does what", href: "#platform" }, { label: "Catalog and coverage", href: "#catalog" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#catalog" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

// The five people around one order, in section order. `stamp` is the line each adds to the hero order.
const roles: { id: string; name: string; short: string; icon: LucideIcon; stamp: string; part: string }[] = [
  { id: "prescriber", name: "The prescriber", short: "Prescriber", icon: Stethoscope, stamp: "Signed by the prescriber", part: "Picks the product, writes the directions and signs for one identified patient." },
  { id: "frontdesk", name: "The front desk", short: "Front desk", icon: ClipboardList, stamp: "Built and sent by the front desk", part: "Keeps the patient record, builds the order, chooses who pays and sends the payment link." },
  { id: "owner", name: "The owner or practice manager", short: "Owner", icon: Building2, stamp: "Price seen, record kept", part: "Runs one account in place of 17 logins, sees each pharmacy’s price before ordering and keeps records per business." },
  { id: "patient", name: "The patient", short: "Patient", icon: Smartphone, stamp: "Paid by link, delivered", part: "Pays through a secure link, receives the order at home or at the clinic, and gets confirmations and refill reminders." },
  { id: "pharmacy", name: "The pharmacy", short: "Pharmacy", icon: FlaskConical, stamp: "Reviewed, compounded, shipped", part: "An independently licensed pharmacy reviews, compounds and ships, and is responsible for its own compliance." },
];

/* ---------- 1. Hero: five roles around one order ---------- */

const SPOTS: [number, number][] = [[50, 10], [87, 38], [74, 85], [26, 85], [13, 38]];

function Hero({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  const [role, setRole] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (reduced || held || !onScreen) return;
    const timer = window.setTimeout(() => setRole(current => (current + 1) % roles.length), 3200);
    return () => window.clearTimeout(timer);
  }, [role, reduced, held, onScreen]);
  const pick = (index: number) => { setRole(index); setHeld(true); };
  const current = roles[role];

  return <section id="hero" className="pin-hero p3-hero" aria-labelledby="p3-hero-title">
    <div className="pin-wrap p3-hero-grid">
      <div className="pin-hero-copy p3-hero-copy">
        <p className="pin-hero-eyebrow">One order, five people</p>
        <h1 id="p3-hero-title">One order, five people. <span>Each sees their part.</span></h1>
        <p className="pin-lede">ScriptLinkRx is a compounding medications ordering platform. A prescriber signs, the front desk sends, a licensed pharmacy compounds and ships, the patient receives, and the owner sees every order across 17 partner pharmacies from one account.</p>
        <div className="pin-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="line">Request a demo</Btn></div>
        <ul className="pin-hero-facts">{facts.map(item => <li key={item.label}><b>{item.value}</b> {item.label}</li>)}</ul>
      </div>

      <div ref={ref} className="p3-stage">
        <div className="p3-orbit">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {SPOTS.map(([x, y], index) => <line key={index} x1="50" y1="50" x2={x} y2={y} data-on={index === role} />)}
          </svg>
          <div className="p3-order" aria-live="polite">
            <p className="p3-order-top"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />Order SL-1046<em>503A</em></p>
            <strong>Sermorelin</strong>
            <small>Example Patient C · Texas</small>
            <p key={role} className="p3-order-stamp"><Check size={12} strokeWidth={3} aria-hidden="true" />{current.stamp}</p>
            <div className="p3-order-pips" aria-hidden="true">{roles.map((item, index) => <i key={item.id} data-on={index === role} />)}</div>
          </div>
          {roles.map((item, index) => <button key={item.id} type="button" className="p3-node" style={{ "--x": `${SPOTS[index][0]}%`, "--y": `${SPOTS[index][1]}%` } as CSSProperties} aria-pressed={index === role} onClick={() => pick(index)}>
            <span className="p3-node-box"><item.icon size={22} strokeWidth={1.25} aria-hidden="true" /></span>
            <span className="p3-node-name">{item.short}</span>
          </button>)}
        </div>
        <div className="p3-switch" role="group" aria-label="Highlight one role’s part in the order">
          {roles.map((item, index) => <button key={item.id} type="button" aria-pressed={index === role} onClick={() => pick(index)}><span>{String(index + 1).padStart(2, "0")}</span>{item.short}</button>)}
        </div>
        <div className="p3-part">
          <p key={role}><b>{current.name}.</b> {current.part} <a href={`#${current.id}`}>See their view<ArrowRight size={14} aria-hidden="true" /></a></p>
          <small>Illustrative order. The patient and the order are fictional.</small>
        </div>
      </div>
    </div>
  </section>;
}

/* ---------- 2. Built for your kind of practice ---------- */

const specialtyIcons: LucideIcon[] = [Activity, Scale, Heart, Sparkles, Leaf];
// `fit` flags the five specialties in kit order: Hormone, Weight, Sexual Health, Hair & Skin, General.
const kinds: { name: string; icon: LucideIcon; line: string; fit: boolean[]; a: string; aTo: string[]; b: string; bTag: string }[] = [
  { name: "Clinics", icon: Stethoscope, line: "Practices with a prescriber and patients on site.", fit: [true, true, true, true, true], a: "Patient-specific prescriptions, shipped to the patient or to the clinic.", aTo: ["Patient’s door", "Clinic"], b: "Office-use products for in-office administration, after you enroll with the facility.", bTag: "Typical" },
  { name: "Med spas", icon: Sparkles, line: "Aesthetic and wellness treatments under a licensed prescriber.", fit: [false, true, false, true, true], a: "Prescriptions for one named patient, signed by your licensed prescriber.", aTo: ["Patient’s door", "Clinic"], b: "Office-use stock for treatments given on site, after you enroll with the facility.", bTag: "Typical" },
  { name: "Men’s health practices", icon: Store, line: "Hormone, sexual health and weight programs.", fit: [true, true, true, true, false], a: "Patient-specific prescriptions and refills, run from the same patient record.", aTo: ["Patient’s door", "Clinic"], b: "Office-use products for in-office administration, after you enroll with the facility.", bTag: "Typical" },
  { name: "Telehealth companies", icon: Video, line: "Care delivered remotely, across many states.", fit: [true, true, true, true, false], a: "Patient-specific prescriptions shipped straight to the patient, from a pharmacy licensed in that patient’s state.", aTo: ["Patient’s door"], b: "Office-use products ship to a practice location, so 503B applies only if you run one.", bTag: "If you have an office" },
];

function Practices() {
  const [kind, setKind] = useState(0);
  const current = kinds[kind];
  return <section id="practices" className="pin-sec" aria-labelledby="p3-practices-title">
    <div className="pin-wrap">
      <Head id="p3-practices-title" eyebrow="Who it is for" title={<>Built for your kind of practice. <span>Pick yours.</span></>}>Clinics, med spas, men’s health practices and telehealth companies order from the same catalog. What differs is which specialties you lean on and where the order ships.</Head>
      <div className="p3-kinds">
        <div className="p3-kind-list" role="group" aria-label="Kind of practice">
          {kinds.map((item, index) => <button key={item.name} type="button" aria-pressed={index === kind} onClick={() => setKind(index)}>
            <span className="p3-kind-icon"><item.icon size={18} strokeWidth={1.4} aria-hidden="true" /></span>
            <span><b>{item.name}</b><small>{item.line}</small></span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>)}
        </div>
        <div className="p3-kind-panel" aria-live="polite">
          <p className="pin-mono">Specialties {current.name.toLowerCase()} typically order</p>
          <ul className="p3-spec-row">{specialties.map((item, index) => { const Icon = specialtyIcons[index]; return <li key={item.title} data-on={current.fit[index]}>
            <Icon size={18} strokeWidth={1.4} aria-hidden="true" />
            <b>{item.title}</b>
            <em>{current.fit[index] ? "Typical" : "Also available"}</em>
          </li>; })}</ul>
          <p className="pin-mono">Order types</p>
          <div className="p3-types">
            <div>
              <p className="p3-type-top"><span className="pin-chip">{"{503A}"}</span><em data-on="true">Typical</em></p>
              <p>{current.a}</p>
              <p className="p3-flow"><span>Prescriber signs</span><i /><span>503A pharmacy</span><i />{current.aTo.map(to => <span key={to} data-end="true">{to}</span>)}</p>
            </div>
            <div>
              <p className="p3-type-top"><span className="pin-chip">{"{503B}"}</span><em data-on={current.bTag === "Typical"}>{current.bTag}</em></p>
              <p>{current.b}</p>
              <p className="p3-flow"><span>Practice enrolls</span><i /><span>503B facility</span><i /><span data-end="true">Your practice</span></p>
            </div>
          </div>
        </div>
      </div>
      <p className="pin-note">Typical patterns, not limits. 503A orders are patient-specific prescriptions for one named patient; 503B orders are office-use products. They run in separate carts and records.</p>
    </div>
  </section>;
}

/* ---------- Shared by the five role sections ---------- */

function RoleBar({ index }: { index: number }) {
  return <div className="p3-rolebar">
    <p className="pin-mono"><b>Role {String(index + 1).padStart(2, "0")}</b> / 05</p>
    <nav aria-label={`Roles, at ${roles[index].short}`}>{roles.map((item, at) => <a key={item.id} href={`#${item.id}`} aria-current={at === index ? "true" : undefined}>{item.short}</a>)}</nav>
  </div>;
}

function Mock({ title, caption, children, className = "" }: { title: string; caption: string; children: ReactNode; className?: string }) {
  return <figure className={`p3-mock ${className}`}>
    <div className="p3-mock-top"><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" /><span>{title}</span></div>
    {children}
    <figcaption>{caption}</figcaption>
  </figure>;
}

/* ---------- 3. The prescriber ---------- */

const rxProducts: { name: string; controlled: boolean }[] = [
  { name: "Sermorelin", controlled: false }, { name: "NAD+ Injection", controlled: false }, { name: "Glutathione", controlled: false },
  { name: "Testosterone Cypionate", controlled: true }, { name: "Nandrolone Decanoate", controlled: true },
];
const rxPoints = [
  { title: "Pick the product", text: "The catalog only shows products from pharmacies licensed to ship to the patient’s state." },
  { title: "Write the directions", text: "Directions, the reason to compound and clinical notes stay on the patient’s record." },
  { title: "Sign", text: "A licensed prescriber signs for one identified patient. No paperwork, no faxes." },
];

function Prescriber() {
  const [product, setProduct] = useState(0);
  const [signed, setSigned] = useState(false);
  const current = rxProducts[product];
  return <section id="prescriber" className="pin-sec p3-role" aria-labelledby="p3-prescriber-title">
    <div className="pin-wrap">
      <RoleBar index={0} />
      <div className="p3-split">
        <div className="p3-split-copy">
          <h2 id="p3-prescriber-title">The prescriber picks, writes and signs. <span>That is the whole job.</span></h2>
          <ol className="p3-points">{rxPoints.map((item, index) => <li key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
          <p className="p3-callout"><ShieldCheck size={18} strokeWidth={1.4} aria-hidden="true" /><span><b>Controlled substances.</b> For prescribers with a DEA registration, the prescription goes from the prescriber’s own e-prescribing software. The order page names the pharmacy to send it to.</span></p>
        </div>
        <Mock title="New prescription · 503A" caption="Illustrative preview. The patient, prescriber and directions are fictional." className="p3-rx">
          <div className="p3-rx-body">
            <div className="p3-rx-products" role="group" aria-label="Product to prescribe">
              <p className="pin-mono">Product</p>
              {rxProducts.map((item, index) => <button key={item.name} type="button" aria-pressed={index === product} onClick={() => { setProduct(index); setSigned(false); }}>
                <i aria-hidden="true" />{item.name}{item.controlled && <em>Controlled</em>}
              </button>)}
            </div>
            <div className="p3-rx-form">
              <dl>
                <div><dt>Patient</dt><dd>Example Patient C · Texas</dd></div>
                <div><dt>Product</dt><dd><b>{current.name}</b></dd></div>
                <div><dt>Directions</dt><dd className="p3-rx-written">Example directions, written by the prescriber.</dd></div>
                <div><dt>Reason to compound</dt><dd className="p3-rx-written">Example clinical reason for this patient.</dd></div>
              </dl>
              {current.controlled ? <div className="p3-rx-eprx" aria-live="polite">
                <p className="pin-mono">Controlled substance · DEA registration required</p>
                <ol>
                  <li><Check size={13} strokeWidth={2.5} aria-hidden="true" /><span>The clinic places the order in the catalog</span></li>
                  <li><Check size={13} strokeWidth={2.5} aria-hidden="true" /><span>The order page names the pharmacy: <b>Rush Pharmacy</b></span></li>
                  <li data-now="true"><Send size={13} aria-hidden="true" /><span>The prescriber sends the prescription from their own e-prescribing software</span></li>
                </ol>
              </div> : <div className="p3-rx-sign" data-signed={signed} aria-live="polite">
                <div className="p3-rx-line">
                  <svg viewBox="0 0 150 44" aria-hidden="true">{signed && <path pathLength={1} d="M6 31 C14 6 24 5 21 25 S31 41 39 19 S50 7 55 26 S66 35 75 17 S91 13 97 25 S110 30 118 20 M58 37 L132 33" />}</svg>
                  <span>{signed ? "Example Prescriber, MD" : "Signature of a licensed prescriber"}</span>
                </div>
                {signed
                  ? <p className="p3-rx-done"><Check size={13} strokeWidth={3} aria-hidden="true" />Signed · sent to pharmacy review<button type="button" onClick={() => setSigned(false)}><RotateCcw size={12} aria-hidden="true" />Clear</button></p>
                  : <button type="button" className="p3-do" onClick={() => setSigned(true)}><PenLine size={14} aria-hidden="true" />Sign prescription</button>}
              </div>}
            </div>
          </div>
        </Mock>
      </div>
    </div>
  </section>;
}

/* ---------- 4. The front desk ---------- */

const deskSteps = [
  { tag: "Patient", title: "Open the patient record", text: "Each patient has one record. The shipping address is validated as you enter it, and the patient’s state sets what the catalog shows." },
  { tag: "Order", title: "Build the order", text: "Pick the product and the pharmacy. Each pharmacy’s price is in view before the order is placed." },
  { tag: "Who pays", title: "Choose who pays", text: "Pay as the clinic and bill the patient yourself, or have the patient pay through a secure link." },
  { tag: "Send", title: "Send it", text: "The order goes out in under a minute. With patient-pay, the patient gets a secure payment link." },
];
const deskPharmacies = [logos[0], logos[1], logos[2]];

function FrontDesk() {
  const [step, setStep] = useState(0);
  const [pharmacy, setPharmacy] = useState(0);
  const [payer, setPayer] = useState<"clinic" | "patient">("patient");
  return <section id="frontdesk" className="pin-sec p3-role" aria-labelledby="p3-frontdesk-title">
    <div className="pin-wrap">
      <RoleBar index={1} />
      <div className="p3-role-head">
        <h2 id="p3-frontdesk-title">The front desk builds the order <span>and sends it in under a minute.</span></h2>
        <p>Patient record, order, payer, payment link: one after the other, with no paperwork and no faxes.</p>
      </div>
      <div className="p3-desk">
        <ol className="p3-desk-steps">{deskSteps.map((item, index) => <li key={item.tag} data-state={index < step ? "done" : index === step ? "now" : "next"}>
          <button type="button" aria-pressed={index === step} onClick={() => setStep(index)}>
            <i aria-hidden="true">{index < step ? <Check size={12} strokeWidth={3} /> : index + 1}</i>
            <span><b>{item.title}</b><small>{item.text}</small></span>
          </button>
        </li>)}</ol>
        <Mock title={`New order · ${deskSteps[step].tag}`} caption="Illustrative preview. The patient and address are fictional; no prices are shown here." className="p3-desk-mock">
          <div className="p3-desk-screen" aria-live="polite">
            {step === 0 && <div key="s0" className="p3-pane">
              <p className="p3-pane-title">Example Patient B</p>
              <dl className="p3-fields">
                <div><dt>State</dt><dd>Texas</dd></div>
                <div><dt>Ship to</dt><dd>123 Example Street, Austin, TX 78701<em><Check size={12} strokeWidth={3} aria-hidden="true" />Address validated</em></dd></div>
                <div><dt>On record</dt><dd>Directions · clinical notes · order history</dd></div>
              </dl>
              <p className="p3-pane-note"><MapPin size={14} aria-hidden="true" />Catalog filtered to pharmacies licensed to ship to Texas</p>
            </div>}
            {step === 1 && <div key="s1" className="p3-pane">
              <p className="p3-pane-title">NAD+ Injection <span>for Example Patient B · TX</span></p>
              <div className="p3-options" role="group" aria-label="Pharmacy to fill the order">
                {deskPharmacies.map((item, index) => <button key={item.name} type="button" aria-pressed={index === pharmacy} onClick={() => setPharmacy(index)}>
                  <img src={item.image} alt="" loading="lazy" />
                  <span><b>{item.name}</b><small>Licensed in TX</small></span>
                  <span className="p3-price"><i aria-hidden="true" />Price shown here</span>
                </button>)}
              </div>
            </div>}
            {step === 2 && <div key="s2" className="p3-pane">
              <p className="p3-pane-title">Who pays for this order?</p>
              <div className="p3-payers" role="group" aria-label="Who pays">
                <button type="button" aria-pressed={payer === "clinic"} onClick={() => setPayer("clinic")}><CreditCard size={18} strokeWidth={1.4} aria-hidden="true" /><b>Clinic pays</b><small>Pay as the clinic and bill the patient yourself.</small></button>
                <button type="button" aria-pressed={payer === "patient"} onClick={() => setPayer("patient")}><Link2 size={18} strokeWidth={1.4} aria-hidden="true" /><b>Patient pays</b><small>The patient gets a secure payment link.</small></button>
              </div>
            </div>}
            {step === 3 && <div key="s3" className="p3-pane">
              <p className="p3-pane-title">Order SL-1047 <span>NAD+ Injection · {deskPharmacies[pharmacy].name}</span></p>
              <ol className="p3-sent">
                <li><Check size={13} strokeWidth={3} aria-hidden="true" />Signed by a licensed prescriber</li>
                <li><Check size={13} strokeWidth={3} aria-hidden="true" />{payer === "patient" ? "Secure payment link sent to Example Patient B" : "Paid by the clinic"}</li>
                <li><Check size={13} strokeWidth={3} aria-hidden="true" />Submitted to {deskPharmacies[pharmacy].name} for review</li>
              </ol>
              <p className="p3-pane-note"><Truck size={14} aria-hidden="true" />Status and tracking now show in the orders list</p>
            </div>}
          </div>
          <div className="p3-desk-foot">
            <span className="pin-mono">Step {step + 1} of 4</span>
            <button type="button" className="p3-do" onClick={() => setStep((step + 1) % deskSteps.length)}>{step === 3 ? "Start again" : "Next"}<ArrowRight size={14} aria-hidden="true" /></button>
          </div>
        </Mock>
      </div>
    </div>
  </section>;
}

/* ---------- 5. The owner or practice manager ---------- */

const recordTypes = ["Directions", "Reason to compound", "Clinical notes", "Prescription records", "Receipts", "Order history"];

function Owner({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.5);
  const [mode, setMode] = useState<"old" | "new">(reduced ? "new" : "old");
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (touched || !onScreen || mode === "new") return;
    const timer = window.setTimeout(() => setMode("new"), 1400);
    return () => window.clearTimeout(timer);
  }, [touched, onScreen, mode]);
  const choose = (next: "old" | "new") => { setMode(next); setTouched(true); };
  return <section id="owner" className="pin-sec p3-role" aria-labelledby="p3-owner-title">
    <div className="pin-wrap">
      <RoleBar index={2} />
      <div className="p3-role-head">
        <h2 id="p3-owner-title">The owner gets one account <span>where there were 17 logins.</span></h2>
        <p>Same 17 pharmacies, one login and one workflow. Prices are in view before anyone orders, and the records are already filed when someone asks for them.</p>
      </div>
      <div className="p3-owner">
        <div ref={ref} className="p3-logins" data-mode={mode}>
          <div className="p3-logins-bar">
            <p className="pin-mono">Pharmacy accounts</p>
            <div className="p3-toggle" role="group" aria-label="Compare the old way with ScriptLinkRx">
              <button type="button" aria-pressed={mode === "old"} onClick={() => choose("old")}>The old way</button>
              <button type="button" aria-pressed={mode === "new"} onClick={() => choose("new")}>With ScriptLinkRx</button>
            </div>
          </div>
          <div className="p3-logins-grid">
            <ul aria-hidden="true">{Array.from({ length: 17 }, (_, index) => <li key={index} style={{ "--i": index } as CSSProperties}><KeyRound size={13} /><span>Login {String(index + 1).padStart(2, "0")}</span><i /></li>)}</ul>
            <div className="p3-one"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><b>1 login</b><small>17 pharmacies · 1 workflow</small></div>
          </div>
          <table className="p3-compare">
            <caption className="pin-sr">The old way compared with ScriptLinkRx</caption>
            <thead><tr><th scope="col"><span className="pin-sr">Measure</span></th><th scope="col" data-on={mode === "old"}>The old way</th><th scope="col" data-on={mode === "new"}>ScriptLinkRx</th></tr></thead>
            <tbody>{comparison.map(row => <tr key={row.label}><th scope="row">{row.label}</th><td data-on={mode === "old"}>{row.before}</td><td data-on={mode === "new"}>{row.after}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="p3-owner-side">
          <div className="p3-card">
            <p className="pin-mono">Before you order</p>
            <h3>Each pharmacy’s price, side by side</h3>
            <ul className="p3-prices">{deskPharmacies.map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span><span className="p3-price"><i aria-hidden="true" />Price shown</span></li>)}</ul>
          </div>
          <div className="p3-card">
            <p className="pin-mono">For audits and board inquiries</p>
            <h3>Records kept per patient and per business</h3>
            <ul className="p3-records">{recordTypes.map(item => <li key={item}><FileText size={14} strokeWidth={1.5} aria-hidden="true" />{item}<Check size={13} strokeWidth={2.5} aria-hidden="true" /></li>)}</ul>
          </div>
        </div>
      </div>
      <p className="pin-note">Illustrative preview. Prices are shown in your account, not on this page.</p>
    </div>
  </section>;
}

/* ---------- 6. The patient ---------- */

const patientSteps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Lock, title: "A secure payment link", text: "When the clinic chooses patient-pay, the patient pays through a secure payment link." },
  { icon: Home, title: "To their door, or the clinic", text: "The order ships straight to the patient’s address or to the clinic, as the clinic chose." },
  { icon: PackageCheck, title: "Delivery confirmation", text: "A confirmation goes out automatically when the order is delivered." },
  { icon: BellRing, title: "Refill reminders", text: "Reminders go out automatically, and the refill runs from the same patient record." },
];

function Patient({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.4);
  const [screen, setScreen] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (reduced || held || !onScreen) return;
    const timer = window.setTimeout(() => setScreen(current => (current + 1) % patientSteps.length), 3400);
    return () => window.clearTimeout(timer);
  }, [screen, reduced, held, onScreen]);
  const card = (index: number) => { const item = patientSteps[index]; return <button key={item.title} type="button" className="p3-pt-card" aria-pressed={index === screen} onClick={() => { setScreen(index); setHeld(true); }}>
    <span className="p3-pt-icon"><item.icon size={18} strokeWidth={1.4} aria-hidden="true" /></span>
    <span className="pin-mono">{String(index + 1).padStart(2, "0")}</span>
    <b>{item.title}</b>
    <small>{item.text}</small>
  </button>; };
  return <section id="patient" className="pin-sec p3-role" aria-labelledby="p3-patient-title">
    <div className="pin-wrap">
      <RoleBar index={3} />
      <div className="p3-role-head p3-center">
        <h2 id="p3-patient-title">The patient gets a link, a delivery and a reminder. <span>Automatically.</span></h2>
        <p>When the clinic chooses patient-pay, the patient pays through a secure link. Delivery confirmations and refill reminders go out without anyone at the clinic sending them.</p>
      </div>
      <div ref={ref} className="p3-pt">
        <div className="p3-pt-col">{card(0)}{card(1)}</div>
        <figure className="p3-phone">
          <div className="p3-phone-frame">
            <p className="p3-phone-bar"><span>9:14</span><span>Example Clinic</span></p>
            <div key={screen} className="p3-phone-screen" aria-live="polite">
              {screen === 0 && <>
                <p className="p3-bubble">Example Clinic sent you a secure payment link for your prescription.</p>
                <div className="p3-pay"><p><Lock size={13} aria-hidden="true" />Secure payment</p><b>NAD+ Injection</b><span className="p3-price"><i aria-hidden="true" />Amount shown here</span><em>Pay securely</em></div>
              </>}
              {screen === 1 && <>
                <p className="p3-bubble">Payment received. Your order is with the pharmacy.</p>
                <div className="p3-pay"><p><Truck size={13} aria-hidden="true" />Shipping to</p><b>123 Example Street</b><ol className="p3-mini-track"><li data-on="true">Pharmacy review</li><li data-on="true">Compounding</li><li data-now="true">Shipped</li><li>Delivered</li></ol></div>
              </>}
              {screen === 2 && <>
                <p className="p3-bubble">Your order was delivered.</p>
                <div className="p3-pay p3-pay-done"><span className="p3-big-check"><Check size={22} strokeWidth={2.5} aria-hidden="true" /></span><b>Delivered</b><small>Delivery confirmation sent automatically</small></div>
              </>}
              {screen === 3 && <>
                <p className="p3-bubble">Reminder from Example Clinic: your prescription may be due for a refill.</p>
                <div className="p3-pay"><p><BellRing size={13} aria-hidden="true" />Refill reminder</p><b>NAD+ Injection</b><small>Contact your clinic. They refill from your existing record.</small></div>
              </>}
            </div>
            <div className="p3-phone-dots" aria-hidden="true">{patientSteps.map((item, index) => <i key={item.title} data-on={index === screen} />)}</div>
          </div>
          <figcaption>Illustrative messages. The clinic, patient, address and time are fictional.</figcaption>
        </figure>
        <div className="p3-pt-col">{card(2)}{card(3)}</div>
      </div>
    </div>
  </section>;
}

/* ---------- 7. The pharmacy ---------- */

const stations: { name: string; icon: LucideIcon }[] = [{ name: "Review", icon: ShieldCheck }, { name: "Compound", icon: FlaskConical }, { name: "Ship", icon: Truck }];
const lanes = [
  { kind: "503A", who: "Compounding pharmacy", license: "State-licensed, independently licensed", fills: "Patient-specific prescriptions for one named patient", ships: "The patient or the clinic", ticket: "SL-1046 · Sermorelin", offset: 0 },
  { kind: "503B", who: "Outsourcing facility", license: "FDA-registered", fills: "Office-use products, after the practice enrolls with the facility", ships: "Your practice", ticket: "SL-1045 · Office-use order", offset: 1 },
];

function Pharmacy({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.3);
  const [tick, setTick] = useState(reduced ? 1 : 0);
  useEffect(() => {
    if (reduced || !onScreen) return;
    const timer = window.setTimeout(() => setTick(current => (current + 1) % 3), 2400);
    return () => window.clearTimeout(timer);
  }, [tick, reduced, onScreen]);
  return <section id="pharmacy" className="pin-sec p3-role" aria-labelledby="p3-pharmacy-title">
    <div className="pin-wrap">
      <RoleBar index={4} />
      <div className="p3-role-head">
        <h2 id="p3-pharmacy-title">The pharmacy reviews, compounds and ships. <span>Under its own license.</span></h2>
        <p>Every order is filled by an independently licensed 503A pharmacy or an FDA-registered 503B outsourcing facility. Each one reviews every prescription and is responsible for its own compliance.</p>
      </div>
      <div ref={ref} className="p3-bench" role="img" aria-label="Illustrative diagram: a 503A order and a 503B order each move through review, compounding and shipping at the pharmacy.">
        <div className="p3-bench-head" aria-hidden="true"><span />{stations.map((item, index) => <span key={item.name}><item.icon size={16} strokeWidth={1.4} />{String(index + 1).padStart(2, "0")} · {item.name}</span>)}</div>
        {lanes.map(lane => { const at = (tick + lane.offset) % 3; return <div key={lane.kind} className="p3-lane" aria-hidden="true">
          <div className="p3-lane-name"><span className="pin-chip">{`{${lane.kind}}`}</span><b>{lane.who}</b></div>
          {stations.map((item, index) => <div key={item.name} className="p3-cell" data-state={index < at ? "done" : index === at ? "now" : "next"}>
            {index === at ? <p key={tick} className="p3-ticket"><i />{lane.ticket}</p> : <p className="p3-slot">{index < at ? <><Check size={12} strokeWidth={3} />Done</> : "Waiting"}</p>}
          </div>)}
        </div>; })}
      </div>
      <div className="p3-lane-facts">{lanes.map(lane => <dl key={lane.kind}>
        <div><dt>{lane.kind}</dt><dd><b>{lane.who}</b></dd></div>
        <div><dt>License</dt><dd>{lane.license}</dd></div>
        <div><dt>Fills</dt><dd>{lane.fills}</dd></div>
        <div><dt>Ships to</dt><dd>{lane.ships}</dd></div>
      </dl>)}</div>
      <LogoStrip reduced={reduced} label="Among the 17 partner pharmacies" />
      <p className="pin-fine">Illustrative orders. Partner pharmacies are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
    </div>
  </section>;
}

/* ---------- 8. Where ScriptLinkRx sits ---------- */

const allDuties: [string, number][] = [...duties, ["Keeps records per patient and per business", 1]].sort((a, b) => a[1] - b[1]) as [string, number][];
const nots = ["Prescribe", "Compound", "Dispense", "Ship"];

function Platform() {
  return <section id="platform" className="p3-sits" aria-labelledby="p3-platform-title">
    <div className="pin-wrap p3-sits-grid">
      <div className="p3-sits-copy">
        <p className="pin-eyebrow">Where ScriptLinkRx sits</p>
        <h2 id="p3-platform-title">Not a pharmacy. Not a prescriber. <span>The platform between them.</span></h2>
        <p>ScriptLinkRx carries the order from the practice to a licensed pharmacy and shows everyone where it stands. Clinical decisions stay with the prescriber. Compounding, dispensing and shipping stay with the pharmacy.</p>
        <div className="p3-nots">
          <p className="pin-mono">ScriptLinkRx does not</p>
          <ul>{nots.map(item => <li key={item}><Ban size={14} aria-hidden="true" />{item}</li>)}</ul>
        </div>
      </div>
      <div className="p3-sits-table">
        <table>
          <caption className="pin-sr">Which party is responsible for each part of an order</caption>
          <thead><tr><th scope="col"><span className="pin-mono">Responsibility</span></th>{parties.map((party, index) => <th key={party.name} scope="col" data-us={index === 1}><span className="p3-sits-icon">{party.icon ? <party.icon size={16} strokeWidth={1.25} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="18" height="14" alt="" />}</span><span className="p3-long">{party.name}</span><span className="p3-short" aria-hidden="true">{party.short}</span></th>)}</tr></thead>
          <tbody>{allDuties.map(([duty, owner]) => <tr key={duty} data-owner={owner}><th scope="row">{duty}</th>{parties.map((party, index) => <td key={party.name} data-us={index === 1}>{index === owner ? <span className="p3-yes"><Check size={12} strokeWidth={3} aria-hidden="true" /><span className="pin-sr">{party.name}</span></span> : <span className="p3-no"><span className="pin-sr">Not {party.name}</span></span>}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  </section>;
}

/* ---------- 9. What you can order and where ---------- */

// Tile map: [state, row, column] on an 11-column grid.
const TILES: [string, number, number][] = [
  ["AK", 0, 0], ["ME", 0, 10], ["VT", 1, 9], ["NH", 1, 10],
  ["WA", 2, 0], ["ID", 2, 1], ["MT", 2, 2], ["ND", 2, 3], ["MN", 2, 4], ["IL", 2, 5], ["WI", 2, 6], ["MI", 2, 7], ["NY", 2, 8], ["RI", 2, 9], ["MA", 2, 10],
  ["OR", 3, 0], ["NV", 3, 1], ["WY", 3, 2], ["SD", 3, 3], ["IA", 3, 4], ["IN", 3, 5], ["OH", 3, 6], ["PA", 3, 7], ["NJ", 3, 8], ["CT", 3, 9],
  ["CA", 4, 0], ["UT", 4, 1], ["CO", 4, 2], ["NE", 4, 3], ["MO", 4, 4], ["KY", 4, 5], ["WV", 4, 6], ["VA", 4, 7], ["MD", 4, 8], ["DE", 4, 9],
  ["AZ", 5, 1], ["NM", 5, 2], ["KS", 5, 3], ["AR", 5, 4], ["TN", 5, 5], ["NC", 5, 6], ["SC", 5, 7], ["DC", 5, 8],
  ["OK", 6, 3], ["LA", 6, 4], ["MS", 6, 5], ["AL", 6, 6], ["GA", 6, 7],
  ["HI", 7, 0], ["TX", 7, 3], ["FL", 7, 8],
];
const stateInfo = new Map((coverage as { states: { id: string; name: string; partners: string[] }[] }).states.filter(item => item.id).map(item => [item.id, { name: item.name, count: item.partners.length }]));
const tier = (count: number) => (count >= 15 ? 3 : count >= 13 ? 2 : count >= 10 ? 1 : 0);

function Catalog() {
  const [state, setState] = useState("TX");
  const info = stateInfo.get(state);
  const name = info?.name ?? (state === "DC" ? "District of Columbia" : state);
  return <section id="catalog" className="pin-sec" aria-labelledby="p3-catalog-title">
    <div className="pin-wrap">
      <Head id="p3-catalog-title" eyebrow="Catalog and coverage" title={<>What you can order, <span>and where it can ship.</span></>} action={<Btn href="?view=sales-catalog" tone="line">View the catalog</Btn>}>More than 5,000 product SKUs across five specialties, from pharmacies licensed in all 50 states and DC. The patient’s state decides which of them you see.</Head>
      <div className="p3-cat">
        <ul className="p3-specs">{specialties.map((item, index) => <li key={item.title}>
          <a href={item.href}>
            <img src={landingAsset(item.image)} alt="" loading="lazy" />
            <span className="pin-mono">{String(index + 1).padStart(2, "0")}</span>
            <span><b>{item.title}</b><small>{item.text}</small></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </li>)}</ul>
        <div className="p3-map">
          <p className="pin-mono">Patient’s state</p>
          <div className="p3-tiles" role="group" aria-label="Choose a state">
            {TILES.map(([id, row, column]) => { const item = stateInfo.get(id); return <button key={id} type="button" style={{ gridRow: row + 1, gridColumn: column + 1 }} data-tier={item ? tier(item.count) : 1} aria-pressed={id === state} aria-label={item?.name ?? "District of Columbia"} onClick={() => setState(id)}>{id}</button>; })}
          </div>
          <div className="p3-map-read" aria-live="polite">
            <p><b>{name}</b></p>
            {info ? <p><strong>{info.count}</strong> partner pharmacies licensed to ship here</p> : <p>Covered. The count is not in this snapshot.</p>}
          </div>
          <p className="p3-map-legend"><span>Fewer</span><i data-tier="0" /><i data-tier="1" /><i data-tier="2" /><i data-tier="3" /><span>More partner pharmacies</span></p>
        </div>
      </div>
      <p className="pin-note">State counts read a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      <dl className="pin-stats">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
    </div>
  </section>;
}

/* ---------- 10. Bring your team ---------- */

const teamFaqs = [faqs[0], faqs[1], faqs[2], faqs[5], faqs[6], faqs[7]];
const seats = ["Prescribers sign", "The front desk sends", "The owner sees it all", "Patients pay and receive", "Pharmacies compound and ship"];

function Closing() {
  return <section id="cta" className="pin-sec p3-cta" aria-labelledby="p3-cta-title">
    <div className="pin-wrap p3-cta-grid">
      <div className="p3-cta-copy">
        <p className="pin-hero-eyebrow">Bring your team</p>
        <h2 id="p3-cta-title">Bring your team onto one account</h2>
        <p>Request a demo for a walkthrough with your own workflow, or register online with your business and prescriber details. Ordering opens once your account is activated.</p>
        <div className="pin-actions"><Btn href="?view=register">Get started</Btn><Btn href="?view=request-demo" tone="line">Request a demo</Btn></div>
        <ul className="p3-seats">{seats.map((item, index) => { const Icon = roles[index].icon; return <li key={item}><Icon size={15} strokeWidth={1.4} aria-hidden="true" />{item}</li>; })}</ul>
        <p className="p3-cta-mail">Questions first? <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></p>
      </div>
      <div id="faq" className="p3-cta-faq">
        <h3 className="pin-mono">Asked before teams sign up</h3>
        <FaqList items={teamFaqs} idPrefix="p3-faq" />
      </div>
    </div>
  </section>;
}

export function Pine3Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  return <PineconeShell version={version} onVersionChange={onVersionChange} nav={nav} footer={footer}>
    <Hero reduced={reduced} />
    <Practices />
    <Prescriber />
    <FrontDesk />
    <Owner reduced={reduced} />
    <Patient reduced={reduced} />
    <Pharmacy reduced={reduced} />
    <Platform />
    <Catalog />
    <Closing />
  </PineconeShell>;
}
