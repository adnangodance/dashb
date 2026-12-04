import { useEffect, useRef, useState } from "react";
import { Building2, Check, ChevronDown, ClipboardCheck, CreditCard, FileCheck2, FlaskConical, MapPin, Menu, PackageCheck, Search, ShieldCheck, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import partners from "./partners.json";
import nadVial from "../../assets/landing-reference/nad-injection-vial-v2.png";
import officeVial from "../../assets/landing-reference/testosterone-cypionate-503b.png";

// Headroom-inspired narrative and tangible work records, with ScriptLinkRx's own brand and
// capabilities checked against scriptlinkrx.com on December 4, 2026. All demo records are fictional.
const navigation = [
  { label: "The platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Our network", href: "#network" },
  { label: "Questions", href: "#faq" },
];
const steps = [
  { icon: Search, label: "Find the right preparation.", text: "Select a patient to see products from pharmacies licensed in their state. Review the formulation and pharmacy price before ordering.", heading: "A catalog that starts with your patient.", note: "Patient state", value: "Texas", status: "State-filtered catalog", detail: "Products shown from pharmacies licensed to ship to Texas.", rows: ["Patient-specific preparations", "Pharmacy pricing upfront", "Multiple dosage forms"] },
  { icon: FileCheck2, label: "Prescribe. Choose who pays.", text: "A licensed prescriber signs the prescription. Your practice can pay at checkout, or use the patient-pay option.", heading: "One clear path from cart to prescription.", note: "Prescription", value: "Signed by prescriber", status: "Ready for checkout", detail: "503A prescriptions and 503B office-use orders have separate carts and checkouts.", rows: ["Prescriber review & signature", "Clinic-pay checkout", "Patient-pay checkout"] },
  { icon: Truck, label: "Keep every order in view.", text: "The partner pharmacy prepares and dispenses the order. Follow fulfillment, shipment tracking, delivery, and refill reminders in one place.", heading: "The handoff happens. The visibility stays.", note: "Order status", value: "In transit", status: "Tracking available", detail: "Ship to your clinic or your patient, with tracking in your dashboard.", rows: ["Pharmacy fulfillment", "Shipment & delivery updates", "Refill reminders"] },
];
const specialties = [
  { title: "Clinics & med spas", short: "Clinics & med spas", image: "general_health.png", heading: "Less pharmacy admin. More time for care.", text: "Bring patient prescriptions and in-office supply into one account. Your team can review products, manage orders, and follow deliveries without switching between pharmacy portals.", tags: ["Patient prescriptions", "Office-use supply", "Clinic-pay or patient-pay"] },
  { title: "Telehealth practices", short: "Telehealth", image: "weight_management.png", heading: "A pharmacy network that follows your patients.", text: "See preparations from pharmacies licensed in each patient’s state. Send patient-specific orders through the same workflow and keep fulfillment visible as your practice reaches more people.", tags: ["State-filtered catalog", "Ship to patient", "Centralized tracking"] },
  { title: "Hormone & wellness practices", short: "Hormone & wellness", image: "hormone_therapy.png", heading: "More options for individualized care.", text: "Explore injectable, topical, and oral preparations across hormone therapy, sexual health, hair and skin, and general wellness. The treating prescriber determines the patient’s clinical needs.", tags: ["Multiple dosage forms", "Specialty preparations", "Refill reminders"] },
];
const faqs = [
  { q: "What is ScriptLinkRx?", a: "An ordering platform that connects healthcare practices with licensed compounding pharmacies and outsourcing facilities. Browse a shared catalog, manage prescriptions and payment, and track orders from one account." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Independent licensed pharmacies and outsourcing facilities prepare and dispense orders and are responsible for their own compliance." },
  { q: "What’s the difference between 503A and 503B?", a: "503A is for a named patient’s prescription through a state-licensed compounding pharmacy. 503B is for eligible office-use orders through an FDA-registered outsourcing facility after clinic enrollment. The platform keeps their carts and checkouts separate." },
  { q: "Can my practice pay, or can the patient pay?", a: "The platform supports clinic-pay and patient-pay checkout for patient-specific orders. Review the pharmacy’s price before placing an order." },
  { q: "How does state coverage work?", a: "Partner pharmacies hold licenses across all 50 states and DC. Individual pharmacy coverage varies. Select a patient to see products from pharmacies licensed to ship to that patient’s state." },
  { q: "Are compounded medications FDA-approved?", a: "No. Compounded medications are not FDA-approved. Prescribing decisions belong to the treating licensed provider, and the dispensing pharmacy reviews prescriptions before fulfillment." },
  { q: "How do we get started?", a: "Request a demo for a walkthrough, or register and complete onboarding with your business and prescriber details. Ordering becomes available after account activation." },
];

function Brand() {
  return <a className="hr-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="30" height="30" alt="" /><span>ScriptLink<span>Rx</span></span></a>;
}
function Actions({ secondary = true }: { secondary?: boolean }) {
  return <div className="hr-actions"><a className="hr-button" href="?view=request-demo">Book a demo</a>{secondary && <a className="hr-button hr-button-light" href="?view=register">Get started</a>}</div>;
}
function OrderRecord({ kind }: { kind: "prescription" | "tracking" | "office" | "payment" }) {
  const record = {
    prescription: { icon: FileCheck2, label: "Prescription", title: "Care made personal.", badge: "503A", rows: [["Patient", "Alex M. · Texas"], ["Preparation", "Patient-specific Rx"], ["Pharmacy", "Licensed in TX"]], end: "Signed by prescriber", tone: "blue" },
    tracking: { icon: Truck, label: "Shipment update", title: "Every mile, in view.", badge: "In transit", rows: [["Order", "RX–2048"], ["Destination", "Patient’s address"], ["Next step", "Delivery"]], end: "Tracking added to dashboard", tone: "green" },
    office: { icon: Building2, label: "Office-use order", title: "Your practice, stocked.", badge: "503B", rows: [["Account", "Example Clinic"], ["Source", "Outsourcing facility"], ["Ship to", "Clinic address"]], end: "Separate office-use checkout", tone: "purple" },
    payment: { icon: CreditCard, label: "Payment", title: "A simpler checkout.", badge: "Patient-pay", rows: [["Order", "RX–2048"], ["Paid by", "Patient"], ["Status", "Payment received"]], end: "Ready for pharmacy fulfillment", tone: "amber" },
  }[kind];
  const Icon = record.icon;
  return <article className={`hr-record hr-record-${kind}`}>
    <div className="hr-record-top"><span><Icon size={15} />{record.label}</span><span className={`hr-tag hr-tag-${record.tone}`}>{record.badge}</span></div>
    <h3>{record.title}</h3><dl>{record.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div className="hr-record-end"><Check size={14} />{record.end}</div>
  </article>;
}
function Workflow() {
  const [active, setActive] = useState(0);
  const current = steps[active];
  return <section id="how-it-works" className="hr-section hr-workflow" aria-labelledby="hr-workflow-heading">
    <div className="hr-section-intro"><p className="hr-eyebrow">The work, connected</p><h2 id="hr-workflow-heading">Find. Prescribe. Follow through.</h2><p>From the first search to the final delivery, know what happens next.</p></div>
    <div className="hr-workflow-grid">
      <div className="hr-step-list">{steps.map((step, index) => { const Icon = step.icon; return <div className="hr-step" data-active={active === index} key={step.label}>
        <button type="button" aria-expanded={active === index} aria-controls="hr-workflow-preview" onClick={() => setActive(index)}><Icon size={22} /><span>{step.label}</span><ChevronDown size={18} /></button>
        {active === index && <p>{step.text}</p>}
      </div>; })}<a className="hr-text-link" href="?view=sales-catalog">Explore the catalog</a></div>
      <div id="hr-workflow-preview" className="hr-workflow-preview" role="region" aria-label="Ordering workflow example" aria-live="polite">
        <div className="hr-preview-chrome"><span><img src={landingAsset("new_logo.svg")} width="20" height="20" alt="" />Your workspace</span><span>Illustrative preview</span></div>
        <div className="hr-preview-content" key={active}><span className="hr-preview-icon"><current.icon size={24} /></span><h3>{current.heading}</h3>
          <div className="hr-preview-field"><span>{current.note}</span><strong>{current.value}</strong>{active === 0 ? <MapPin size={20} /> : <Check size={20} />}</div>
          {active === 0 && <div className="hr-preview-product"><img src={nadVial} width="52" height="85" alt="Illustrative compounded preparation" /><div><strong>Patient-specific preparation</strong><span>503A · Injectable</span><span>View pharmacy & pricing</span></div><FlaskConical size={20} /></div>}
          {active === 1 && <div className="hr-payment-options"><span><Building2 size={19} />Clinic pays</span><span><UserRound size={19} />Patient pays</span></div>}
          {active === 2 && <div className="hr-shipping-line"><span><Check size={16} />Prepared</span><i /><span><Truck size={16} />Shipped</span><i /><span><PackageCheck size={16} />Delivery</span></div>}
          <div className="hr-preview-status"><ShieldCheck size={17} /><strong>{current.status}</strong></div><p>{current.detail}</p>
          <ul>{current.rows.map(row => <li key={row}><Check size={14} />{row}</li>)}</ul>
        </div>
      </div>
    </div>
  </section>;
}

export function HeadroomLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [specialty, setSpecialty] = useState(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const practice = specialties[specialty];
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const breakpoint = window.matchMedia("(min-width: 1101px)");
    const onResize = () => { if (breakpoint.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close);
    breakpoint.addEventListener("change", onResize);
    return () => { document.removeEventListener("keydown", close); breakpoint.removeEventListener("change", onResize); };
  }, [menuOpen]);
  return <>
    <a className="hr-skip" href="#platform">Skip to content</a>
    <header className="hr-header"><div className="hr-header-inner"><Brand /><nav className="hr-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <div className="hr-header-actions"><VersionMenu value={version} onChange={onVersionChange} /><a className="hr-login" href="?view=login">Log in</a><a className="hr-button hr-header-demo" href="?view=request-demo">Book a demo</a><button ref={menuButton} type="button" className="hr-menu-button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="hr-mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button></div>
    </div>{menuOpen && <nav id="hr-mobile-nav" className="hr-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}<a href="?view=login">Log in</a><Actions /></nav>}</header>

    <section id="hero" className="hr-hero" aria-labelledby="hr-hero-heading">
      <div className="hr-hero-copy"><p className="hr-eyebrow"><span className="hr-symbol">✳</span> Your compounding pharmacy network</p><h1 id="hr-hero-heading">You take care of people.<br /><span>We connect the rest.</span></h1><p className="hr-hero-lead">Patient prescriptions. Office-use supply. One place to order from licensed compounding pharmacies and keep every step in view.</p><Actions /><p className="hr-hero-footnote">503A & 503B <span>·</span> One account <span>·</span> Nationwide network</p></div>
      <div className="hr-activity" aria-label="Examples of connected ordering activity"><div className="hr-activity-line" aria-hidden="true" /><OrderRecord kind="office" /><OrderRecord kind="prescription" /><OrderRecord kind="tracking" /><OrderRecord kind="payment" /><div className="hr-activity-hub" aria-hidden="true"><img src={landingAsset("new_logo.svg")} width="30" height="30" alt="" /></div></div>
      <p className="hr-demo-note">Illustrative orders. Fictional patient and clinic details.</p>
    </section>

    <section className="hr-partners" aria-label="Partner pharmacy network"><p>Independent pharmacies.<br /><strong>One connected network.</strong></p><div>{partners.slice(0, 6).map(partner => <img key={partner.image} src={landingAsset(partner.image)} alt={partner.name} loading="lazy" />)}</div><a href="#network">Meet the network</a></section>

    <section id="platform" className="hr-section hr-story" aria-labelledby="hr-story-heading"><div className="hr-story-heading"><p className="hr-eyebrow">A little less back and forth</p><h2 id="hr-story-heading">Great care takes a team.<br /><span>It shouldn’t take a dozen portals.</span></h2></div>
      <div className="hr-before-after"><div className="hr-before"><span className="hr-small-label">The daily workaround</span><div className="hr-scattered"><span><CreditCard size={17} />Pricing sheet.xlsx</span><span><Building2 size={17} />Another pharmacy login</span><span><Truck size={17} />Where’s that shipment?</span><span><ClipboardCheck size={17} />A prescription to fax</span></div><p>Separate portals, scattered updates,<br />and one more thing to chase.</p></div><div className="hr-after"><span className="hr-small-label">The ScriptLinkRx way</span><div className="hr-connected-heading"><img src={landingAsset("new_logo.svg")} width="34" height="34" alt="" /><strong>Everything moves together.</strong></div><dl>{[["Pharmacy access", "One catalog"], ["Prescriptions & payment", "One workflow"], ["Orders & tracking", "One workspace"]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd><Check size={15} />{value}</dd></div>)}</dl><a href="#how-it-works">See how it comes together</a></div></div>
    </section>

    <Workflow />

    <section id="sourcing" className="hr-section hr-sourcing" aria-labelledby="hr-sourcing-heading"><div className="hr-section-intro"><p className="hr-eyebrow">For the patient. For the practice.</p><h2 id="hr-sourcing-heading">Two ordering paths.<br />One familiar workspace.</h2><p>The right source for each order, with separate carts and checkouts.</p></div><div className="hr-paths">
      <article className="hr-path hr-path-patient"><div className="hr-path-copy"><span className="hr-path-label">503A <span>Patient-specific</span></span><h3>Made for<br />one patient.</h3><p>Individual prescriptions through state-licensed compounding pharmacies, tailored to the prescriber’s order.</p><ul><li><Check size={16} />A named patient’s prescription</li><li><Check size={16} />Pharmacies filtered by patient state</li><li><Check size={16} />Clinic-pay or patient-pay checkout</li></ul><a className="hr-text-link" href="?view=sales-catalog">Explore patient ordering</a></div><img className="hr-path-vial" src={nadVial} width="180" height="300" loading="lazy" alt="Example NAD+ patient-specific preparation" /></article>
      <article className="hr-path hr-path-office"><div className="hr-path-copy"><span className="hr-path-label">503B <span>Office use</span></span><h3>Ready for<br />your practice.</h3><p>Eligible office-use medications from FDA-registered outsourcing facilities, delivered to your clinic.</p><ul><li><Check size={16} />For in-office administration</li><li><Check size={16} />Clinic enrollment with the facility</li><li><Check size={16} />Dedicated office-use checkout</li></ul><a className="hr-text-link" href="?view=sales-catalog">Explore office-use ordering</a></div><img className="hr-path-vial" src={officeVial} width="180" height="300" loading="lazy" alt="Example testosterone cypionate office-use vial" /></article>
    </div><p className="hr-sourcing-note">Product availability depends on pharmacy, state, and prescribing requirements. Compounded medications are not FDA-approved.</p></section>

    <section id="specialty-services" className="hr-section hr-practices" aria-labelledby="hr-practices-heading"><div className="hr-section-intro"><p className="hr-eyebrow">Built around your care</p><h2 id="hr-practices-heading">Your practice has its own rhythm.<br />Keep it.</h2></div><div className="hr-practice-tabs" role="group" aria-label="Explore by practice type">{specialties.map((item, index) => <button key={item.short} type="button" aria-pressed={specialty === index} onClick={() => setSpecialty(index)}>{item.short}</button>)}</div><div className="hr-practice-panel" aria-live="polite"><div><span className="hr-small-label">{practice.title}</span><h3>{practice.heading}</h3><p>{practice.text}</p><ul>{practice.tags.map(tag => <li key={tag}><Check size={16} />{tag}</li>)}</ul><Actions secondary={false} /></div><img key={practice.image} src={landingAsset(practice.image)} alt={practice.title} width="580" height="500" loading="lazy" /></div></section>

    <section id="quality" className="hr-section hr-trust" aria-labelledby="hr-trust-heading"><div className="hr-trust-intro"><p className="hr-eyebrow">Clear roles. Clear expectations.</p><h2 id="hr-trust-heading">Know who’s behind<br />every order.</h2><p>ScriptLinkRx connects the workflow. Licensed providers prescribe. Independent pharmacy partners compound and dispense.</p></div><div className="hr-trust-items">{[
      { icon: ShieldCheck, title: "Independent, licensed pharmacies.", text: "Orders are filled by licensed pharmacies or outsourcing facilities, each responsible for its own dispensing and compliance." },
      { icon: MapPin, title: "A catalog that respects state lines.", text: "The patient’s state determines which partner pharmacies and products appear in the catalog." },
      { icon: ClipboardCheck, title: "The details, before you order.", text: "Review the dispensing pharmacy, preparation, and price before checkout. Keep patient prescriptions and office-use orders in their own records." },
    ].map(item => <article key={item.title}><item.icon size={24} /><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></section>

    <div id="network" className="hr-network"><div className="hr-network-heading"><p className="hr-eyebrow">A wider circle of care</p><h2>A nationwide network.<br /><span>A local match for your patient.</span></h2><p>Partner pharmacies hold licenses across all 50 states and DC. Explore the available pharmacy partners by state.</p></div><LandingCoverage /><p className="hr-coverage-note">Directory snapshot. Confirm current pharmacy and product availability in your account.</p><div className="hr-network-facts"><span><strong>503A</strong>Patient prescriptions</span><span><strong>503B</strong>Office-use supply</span><span><strong>50 states + DC</strong>Network coverage</span><span><strong>1 account</strong>Connected ordering</span></div></div>

    <section id="faq" className="hr-section hr-faq" aria-labelledby="hr-faq-heading"><div><p className="hr-eyebrow">A few things to know</p><h2 id="hr-faq-heading">Good questions.<br />Clear answers.</h2><p>Have something else in mind?</p><a className="hr-text-link" href="?view=request-demo">Talk with our team</a></div><div className="hr-faq-list">{faqs.map(item => <details key={item.q}><summary>{item.q}<ChevronDown size={18} /></summary><p>{item.a}</p></details>)}</div></section>

    <section id="cta" className="hr-closing" aria-labelledby="hr-closing-heading"><span className="hr-closing-symbol" aria-hidden="true">✳</span><p className="hr-eyebrow">Make room for the work that matters</p><h2 id="hr-closing-heading">Your next chapter of care.<br /><span>A little more connected.</span></h2><p>See what a single pharmacy workspace could look like for your practice.</p><Actions /><a className="hr-closing-catalog" href="?view=sales-catalog">Or take a look at the catalog</a></section>
    <footer className="hr-footer"><div className="hr-footer-main"><div><Brand /><p>Compounding pharmacy access,<br />with everything connected.</p></div><div><strong>Platform</strong><a href="#how-it-works">How it works</a><a href="#sourcing">503A & 503B</a><a href="#quality">Our approach</a></div><div><strong>Explore</strong><a href="#network">Pharmacy coverage</a><a href="?view=sales-catalog">View catalog</a><a href="https://scriptlinkrx.com/blog">Guides for clinics</a></div><div><strong>Let’s connect</strong><a href="?view=request-demo">Book a demo</a><a href="?view=register">Get started</a><a href="?view=sales">Sales resources</a></div></div><div className="hr-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx</span><span><a href="https://scriptlinkrx.com/privacy-policy">Privacy policy</a><a href="https://scriptlinkrx.com/terms-and-services">Terms of service</a></span><a href="#hero">Back to top</a></div></footer>
  </>;
}
