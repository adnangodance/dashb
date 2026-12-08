import { useEffect, useRef, useState } from "react";
import { ArrowRight, BellRing, Building2, ChevronLeft, ChevronRight, CreditCard, FileCheck2, FlaskConical, Menu, Plus, Search, ShieldCheck, Truck, UserRound, X } from "lucide-react";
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

// Rebuilt from visual inspection of Pylon's live site: violet light fields, a floating black
// header, split hero, media-first tabs, ruled cards, a compact directory, and a radial band.
const pharmacies = [
  { name: "Rush Pharmacy", image: rush },
  { name: "Pharmko", image: pharmko },
  { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision },
  { name: "Optimal Balance", image: optimal },
  { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis },
  { name: "VIOS Compounding", image: vios },
  { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells },
  { name: "Spring Creek Pharmacy", image: springCreek },
  { name: "National Health RX", image: national },
];
const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Pharmacies", href: "#network" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
];
const modes = [
  { title: "Find the right preparation", short: "Discover", icon: Search, text: "Start with your patient’s state. See preparations from appropriately licensed pharmacies, with the pharmacy and price shown before ordering.", heading: "Catalog", chip: "Patient state · Texas",
    rows: [["Sample cream · 30 g", "Hormone Therapy · 503A", "Ships to TX"], ["Sample injectable · 5 mL", "Weight Management · 503A", "Ships to TX"], ["Sample troche · 30 ct", "Sexual Health · 503A", "Ships to TX"], ["Sample topical · 60 mL", "Hair & Skin · 503A", "Ships to TX"]],
    detailTitle: "Selected preparation", detail: [["Patient state", "Texas"], ["Pharmacy", "Licensed in Texas"], ["Price", "Shown before ordering"], ["Pathway", "503A · patient-specific"]] },
  { title: "Prepare the prescription", short: "Prescribe", icon: FileCheck2, text: "Build the patient-specific order. A licensed prescriber reviews and signs the prescription, while office-use supply follows its own ordering path.", heading: "New prescription", chip: "503A · Patient-specific",
    rows: [["Patient", "Alex Morgan · example patient", "Added"], ["Directions", "Entered by the practice", "Added"], ["Reason to compound", "Recorded with the order", "Added"], ["Prescriber signature", "Licensed prescriber", "Signed"]],
    detailTitle: "Order summary", detail: [["Preparation", "Sample cream · 30 g"], ["Pharmacy", "Licensed in Texas"], ["Prescriber", "Licensed provider"], ["Status", "Ready for checkout"]] },
  { title: "Choose the payment route", short: "Checkout", icon: CreditCard, text: "Use clinic-pay or patient-pay for patient prescriptions. Keep 503A and 503B carts and checkouts separate, in one familiar account.", heading: "Checkout", chip: "Carts kept separate",
    rows: [["503A cart", "1 patient prescription", "Open"], ["503B cart", "Office use, after enrollment", "Separate"], ["Clinic pays", "Practice checkout", "Selected"], ["Patient pays", "Secure payment link", "Available"]],
    detailTitle: "Payment", detail: [["Pharmacy price", "Shown before you order"], ["Paid by", "Clinic"], ["Receipt", "Saved to the patient record"], ["Status", "Ready to submit"]] },
  { title: "Follow the order through", short: "Track", icon: Truck, text: "Independent pharmacies prepare and dispense each order. Follow pharmacy fulfillment, shipment tracking, delivery, and refill reminders in one place.", heading: "Orders", chip: "Live tracking",
    rows: [["Order SAMPLE-1042", "Alex Morgan · example patient", "Shipped"], ["Order SAMPLE-1041", "Example patient B", "Compounding"], ["Order SAMPLE-1040", "Example patient C", "Pharmacy review"], ["Order SAMPLE-1039", "Example patient D", "Delivered"]],
    detailTitle: "Order SAMPLE-1042", detail: [["Pharmacy review", "Complete"], ["Compounding", "Complete"], ["Shipment", "In transit"], ["Follow-up", "Refill reminder set"]] },
];
const stats = [["17", "Partner pharmacies"], ["5,000+", "Product SKUs"], ["1,250+", "Clinics ordering"], ["50 + DC", "States with licensed partners"]];
const journey = [
  { icon: Search, title: "Spot the need", text: "Pick the patient and state. The catalog shows what licensed pharmacies can ship there." },
  { icon: FileCheck2, title: "Submit in clicks", text: "Under a minute, with no paperwork and no faxes. A licensed prescriber signs." },
  { icon: FlaskConical, title: "The pharmacy compounds it", text: "An independent partner pharmacy reviews, prepares, and dispenses the order." },
  { icon: Truck, title: "Track every mile", text: "Review, compounding, and shipment in one list, with live tracking." },
  { icon: BellRing, title: "Follow-up handled", text: "Delivery confirmations and refill reminders go out automatically." },
];
const features = [
  { title: "503A prescriptions", tag: "PATIENT-SPECIFIC", text: "Individual prescriptions through state-licensed compounding pharmacies. Care starts with the named patient.", icon: UserRound, kind: 0, href: "?view=sales-catalog" },
  { title: "503B office use", tag: "FOR YOUR PRACTICE", text: "Eligible office-use supply from FDA-registered outsourcing facilities, after clinic enrollment.", icon: Building2, kind: 1, href: "?view=sales-catalog" },
  { title: "Flexible checkout", tag: "PAYMENT", text: "Clinic-pay and patient-pay options for patient prescriptions. Pharmacy prices are visible before you order.", icon: CreditCard, kind: 2, href: "#platform" },
  { title: "Connected tracking", tag: "FULFILLMENT", text: "Follow orders from pharmacy preparation to shipment and delivery, with refill reminders in view.", icon: Truck, kind: 3, href: "#platform" },
];
const questions = [
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx provides the ordering platform. Independent licensed pharmacies and outsourcing facilities compound and dispense orders and remain responsible for their own compliance." },
  { q: "What is the difference between 503A and 503B?", a: "503A orders are prescriptions for a named patient through a state-licensed compounding pharmacy. 503B orders are eligible office-use supply from an FDA-registered outsourcing facility, after clinic enrollment. Their carts and checkouts stay separate." },
  { q: "How does pharmacy coverage work?", a: "Partner pharmacies hold licenses across all 50 states and DC. Individual coverage varies, and the selected patient’s state determines which pharmacies and preparations appear in the catalog." },
  { q: "Are compounded medications FDA-approved?", a: "No. Compounded medications are not FDA-approved. The treating licensed provider makes prescribing decisions, and the dispensing pharmacy reviews prescriptions before fulfillment." },
  { q: "How does my practice get started?", a: "Book a demo or register online, then complete onboarding with your business and prescriber details. Ordering becomes available after account activation." },
];
function Brand() {
  return <a className="py-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="30" height="24" alt="" /><span>ScriptLinkRx</span></a>;
}

function Atmosphere({ burst = false }: { burst?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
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
  return <div ref={ref} className={`py-atmosphere${burst ? " py-atmosphere-burst" : ""}`} data-active={active} aria-hidden="true"><i /><i /><i /><i /><i /><span /></div>;
}

function DemoLink() {
  return <a className="py-demo-link" href="?view=request-demo"><span>See it for your practice</span><strong>Book a demo</strong></a>;
}

function PlatformScene({ mode }: { mode: number }) {
  const item = modes[mode];
  return <div className="py-platform-media" aria-label="Illustrative ordering workflow">
    <Atmosphere burst />
    <div className="py-media-corner"><span className="py-orbit-mark" />ScriptLinkRx workspace</div>
    <div className="py-window">
      <div className="py-window-bar"><i /><i /><i /><span>ScriptLinkRx · {item.heading}</span><em>Illustrative</em></div>
      <div className="py-window-body">
        <div className="py-window-side">{modes.map((entry, index) => <span key={entry.short} data-active={index === mode}><entry.icon size={15} strokeWidth={1.6} />{entry.heading}</span>)}<small>503A and 503B carts stay separate</small></div>
        <div className="py-window-main" key={mode} aria-live="polite">
          <div className="py-window-head"><strong>{item.heading}</strong><span>{item.chip}</span></div>
          <div className="py-window-list">{item.rows.map(([title, sub, status], index) => <div key={title} data-selected={index === 0}><span><strong>{title}</strong><small>{sub}</small></span><em>{status}</em></div>)}</div>
        </div>
        <div className="py-window-detail" key={`detail-${mode}`}>
          <p>{item.detailTitle}</p>
          <dl>{item.detail.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <div className="py-window-steps" aria-hidden="true">{modes.map((entry, index) => <i key={entry.short} data-done={index <= mode} />)}</div>
          <small>Step {mode + 1} of 4 · {item.short}</small>
        </div>
      </div>
    </div>
    <div className="py-media-caption"><span>ILLUSTRATIVE PRODUCT PREVIEW</span><span>Fictional patient and order details</span></div>
  </div>;
}

function FeatureArt({ kind }: { kind: number }) {
  return <div className={`py-feature-art py-feature-art-${kind}`} aria-hidden="true"><div className="py-art-light" /><svg viewBox="0 0 360 190" fill="none" stroke="currentColor" strokeWidth="1.2">
    {kind === 0 ? <><rect x="74" y="36" width="90" height="116" rx="4" /><circle cx="119" cy="72" r="14" /><path d="M96 114c0-28 46-28 46 0M92 132h54" /><rect x="189" y="49" width="92" height="116" rx="4" /><path d="M205 73h41m-41 12h58m-58 19h58m-58 12h40m-40 22h20" /><path d="M164 94h25m-13-5 7 5-7 5" /></> : kind === 1 ? <><path d="M69 151V66h82v85M85 66V44h50v22M96 44v-9h18v9M105 83h10m-5-5v10M84 104h11m23 0h11M84 120h11m23 0h11M100 151v-16h21v16" /><path d="M178 103 222 82l44 21v49l-44 20-44-20v-49Zm0 0 44 21 44-21m-44 21v48m-23-79 44 21" /><path d="M151 110h20" /></> : kind === 2 ? <><rect x="66" y="47" width="116" height="77" rx="5" /><path d="M66 69h116M81 103h24m9 0h16" /><rect x="171" y="94" width="115" height="77" rx="5" /><path d="M171 117h115m-99 33h24m9 0h16" /><circle cx="264" cy="52" r="20" /><path d="m255 52 6 6 12-13" /></> : <><path d="M73 141h50c28 0 24-81 52-81h109" strokeDasharray="4 4" /><circle cx="73" cy="141" r="9" /><circle cx="284" cy="60" r="9" /><rect x="144" y="93" width="68" height="35" rx="3" /><path d="M212 104h21l15 16v18h-36m-68-10v10h16m20 0h42" /><circle cx="170" cy="139" r="10" /><circle cx="232" cy="139" r="10" /></>}
  </svg><span>{features[kind].tag}</span></div>;
}

export function PylonLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mode, setMode] = useState(0);
  const [coverageOpen, setCoverageOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const featureRail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const breakpoint = window.matchMedia("(min-width: 1101px)");
    const resize = () => { if (breakpoint.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); breakpoint.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); breakpoint.removeEventListener("change", resize); };
  }, [menuOpen]);
  function moveFeatures(direction: number) {
    const rail = featureRail.current;
    if (!rail) return;
    const card = rail.firstElementChild as HTMLElement;
    rail.scrollBy({ left: direction * (card.offsetWidth + 20), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  function openCoverage() {
    setCoverageOpen(true);
    requestAnimationFrame(() => {
      const panel = document.getElementById("py-coverage-panel");
      panel?.focus({ preventScroll: true });
      panel?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    });
  }
  function showCoverage() {
    if (coverageOpen) setCoverageOpen(false);
    else openCoverage();
  }
  return <>
    <header className="py-header"><div className="py-header-row"><Brand />
      <nav className="py-nav" aria-label="Main navigation">{navigation.map(item => <a href={item.href} key={item.href}>{item.label}</a>)}</nav>
      <div className="py-header-actions"><VersionMenu value={version} onChange={onVersionChange} /><a className="py-login" href="?view=login">Sign in</a><a className="py-button py-button-outline" href="?view=request-demo">Book a demo</a><button ref={menuButton} className="py-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="py-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button></div>
    </div>{menuOpen && <nav id="py-mobile-nav" className="py-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>{navigation.map(item => <a href={item.href} key={item.href}>{item.label}</a>)}<a href="?view=login">Sign in</a><a className="py-button" href="?view=request-demo">Book a demo</a></nav>}</header>

    <section id="hero" className="py-hero" aria-labelledby="py-hero-heading"><Atmosphere />
      <div className="py-hero-bottom py-container"><div><p className="py-eyebrow">THE COMPOUNDING ORDERING PLATFORM</p><h1 id="py-hero-heading">The new way to order <br />compounded medications.</h1></div><div className="py-hero-description"><p>Connect your practice to licensed 503A and 503B pharmacy partners. Prescriptions, office-use supply, and every order update—in one place.</p><DemoLink /><a className="py-hero-catalog" href="?view=sales-catalog">Explore the catalog</a></div></div>
    </section>

    <section className="py-partners py-container" aria-label="Partner pharmacy network"><p>1,250+ clinics order from 17 independent pharmacies through one account.</p><ul>{pharmacies.slice(0, 6).map(item => <li key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul></section>

    <section id="platform" className="py-platform py-container" aria-label="Explore the ordering platform"><PlatformScene mode={mode} /><div className="py-platform-tabs" role="group" aria-label="Ordering workflow">{modes.map((item, index) => <button key={item.short} type="button" aria-pressed={mode === index} onClick={() => setMode(index)}><span>{item.short}</span>{mode === index && <p>{item.text}</p>}</button>)}</div><p className="py-mobile-tab-description" aria-live="polite">{modes[mode].text}</p></section>

    <section id="sourcing" className="py-section py-container" aria-labelledby="py-features-heading"><div className="py-section-heading"><div><h2 id="py-features-heading">Less time coordinating.<br />More time for care.</h2><p>A patient prescription or an order for your practice. Bring the right pharmacy, payment, and fulfillment steps together.</p></div><div className="py-rail-controls"><button type="button" aria-label="Previous platform capabilities" onClick={() => moveFeatures(-1)}><ChevronLeft size={20} /></button><button type="button" aria-label="Next platform capabilities" onClick={() => moveFeatures(1)}><ChevronRight size={20} /></button></div></div><div ref={featureRail} className="py-feature-rail" tabIndex={0} role="region" aria-label="Platform capabilities">{features.map(item => <a className="py-feature-card" key={item.title} href={item.href} onClick={() => { if (item.kind > 1) setMode(item.kind); }}><FeatureArt kind={item.kind} /><div><h3>{item.title}</h3><p>{item.text}</p><span className="py-feature-explore">Explore {item.kind < 2 ? "ordering" : "the workflow"}</span></div></a>)}</div><p className="py-disclaimer">Product availability varies by pharmacy, state, and prescribing requirements. Compounded medications are not FDA-approved.</p></section>

    <section id="network" className="py-section py-directory py-container" aria-labelledby="py-network-heading"><div className="py-section-heading"><div><h2 id="py-network-heading">A pharmacy network.<br />Without the portal hopping.</h2><p>Connect with independent pharmacies through one catalog. Your patient’s state determines which licensed partners and preparations are available.</p></div><button className="py-button" type="button" aria-expanded={coverageOpen} aria-controls="py-coverage-panel" onClick={showCoverage}>{coverageOpen ? "Hide state coverage" : "View state coverage"}</button></div><dl className="py-stats">{stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><div className="py-directory-grid">{[0, 1, 2].map(column => <div key={column}>{pharmacies.slice(column * 4, column * 4 + 4).map(item => <div className="py-directory-row" key={item.name}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span><small>PHARMACY</small></div>)}</div>)}</div><p className="py-directory-note">Selected network partners. Logos and trademarks belong to their respective owners.</p><div id="py-coverage-panel" tabIndex={-1} aria-label="Pharmacy coverage by state" hidden={!coverageOpen}><LandingCoverage /><p className="py-disclaimer">Directory snapshot. Confirm current pharmacy and product availability in your account.</p></div></section>

    <section id="quality" className="py-statement-band" aria-labelledby="py-statement-heading"><div aria-hidden="true" className="py-statement-rays" /><div className="py-statement py-container"><div><p className="py-eyebrow">CONNECTED WORK. CLEAR RESPONSIBILITIES.</p><h2 id="py-statement-heading">Your team delivers the care.<br />We connect the workflow.</h2><p>Licensed providers prescribe. Independent pharmacy partners compound and dispense. ScriptLinkRx keeps the ordering journey together.</p></div><div className="py-statement-roles"><span><UserRound size={21} /><strong>Your practice</strong><small>Clinical decisions & prescribing</small></span><span><ShieldCheck size={21} /><strong>Pharmacy partners</strong><small>Compounding & dispensing</small></span><span><img src={landingAsset("new_logo.svg")} width="21" height="18" alt="" /><strong>ScriptLinkRx</strong><small>The connected ordering platform</small></span></div></div></section>

    <section id="how-it-works" className="py-section py-container py-journey" aria-labelledby="py-journey-heading"><div className="py-section-heading"><div><h2 id="py-journey-heading">One order.<br />Every step connected.</h2><p>From the first search to your patient’s door, the next step stays in view.</p></div><a className="py-button" href="?view=request-demo">See it in action</a></div><ol className="py-journey-line">{journey.map((item, index) => <li key={item.title}><span className="py-journey-mark"><b>0{index + 1}</b><item.icon size={20} strokeWidth={1.4} /></span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol></section>

    <section id="faq" className="py-faq py-container" aria-labelledby="py-faq-heading"><h2 id="py-faq-heading">Good questions.<br />Clear answers.</h2><div>{questions.map(item => <details key={item.q} open={item === questions[0]}><summary>{item.q}<Plus size={18} /></summary><p>{item.a}</p></details>)}</div></section>

    <section id="cta" className="py-closing" aria-labelledby="py-closing-heading"><Atmosphere /><div><p className="py-eyebrow">17 PHARMACIES. 1 LOGIN. 1 WORKFLOW.</p><h2 id="py-closing-heading">Get connected.</h2><p>Your pharmacy network, on one platform.</p><DemoLink /><a className="py-closing-register" href="?view=register">Or get started online <ArrowRight size={15} /></a></div></section>
    <footer className="py-footer"><div className="py-container"><div className="py-footer-top"><Brand /><p>The connected<br />compounding platform.</p><div><strong>Platform</strong><a href="#how-it-works">How it works</a><a href="#sourcing">503A & 503B</a><a href="#network">Pharmacy network</a><a href="#quality">Our approach</a></div><div><strong>Resources</strong><a href="?view=sales-catalog">View catalog</a><a href="#platform">Explore ordering</a><a href="#faq">Questions</a><a href="?view=sales">Sales resources</a></div><div><strong>Connect</strong><a href="?view=request-demo">Book a demo</a><a href="?view=register">Get started</a><a href="?view=login">Sign in</a><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div></div><p className="py-footer-note">ScriptLinkRx is an ordering platform, not a pharmacy or a prescriber. Independent partner pharmacies compound, dispense, and ship, and are responsible for their own compliance. Compounded medications are not FDA-approved.</p><div className="py-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx</span><div><a href="https://scriptlinkrx.com/privacy-policy">Privacy policy</a><a href="https://scriptlinkrx.com/terms-and-services">Terms of service</a></div><a href="#hero">Back to top</a></div></div></footer>
  </>;
}
