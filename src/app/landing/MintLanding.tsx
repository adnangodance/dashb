import { useEffect, useRef, useState, type ReactNode } from "react";
import { Activity, ArrowLeft, ArrowRight, BadgeDollarSign, Boxes, ChevronDown, ChevronRight, ClipboardList, CreditCard, FileSignature, Heart, HeartPulse, LayoutGrid, MapPin, Menu, PackageCheck, PenLine, Scale, Search, ShieldCheck, Sparkles, Stethoscope, Truck, Users, X } from "lucide-react";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import partners from "./partners.json";
import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import "@fontsource-variable/newsreader/opsz.css";
import "./LandingMint.css";

// Laid out after mintlify.com: a near-black page ruled by hairlines, a product window over a twist
// of fine lines, a bento of feature tiles, wide coloured cards, a line chart, and an FAQ.
// Copy follows the live scriptlinkrx.com homepage (captured December 4, 2026) rather than the older
// versions, so it has the FAQ and the "why clinics choose us" list and no testimonials. Names,
// states and order details inside the product mock-ups are fictional.

const SITE = "https://scriptlinkrx.com";
// The live site's figure. The bundled directory snapshot (partners.json, coverage-map.json) is older.
const PHARMACIES = 17;

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "503A & 503B", href: "#compounding-products" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pharmacies", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
];

const glance = [
  { label: "Partner pharmacies", value: String(PHARMACIES) },
  { label: "Patient prescriptions", value: "503A" },
  { label: "Office-use supply", value: "503B" },
  { label: "Connected platform", value: "1" },
  { label: "Product SKUs", value: "5,000+" },
  { label: "Licensed states", value: "50 + DC" },
];

// Logos that are plain marks on a transparent ground, so they can be shown in white.
const wall = partners.filter(partner => !("monochrome" in partner) && !partner.square).slice(0, 8);

const journey = [
  { icon: Stethoscope, title: "Spot the need", body: "A patient needs a custom formula, strength, or delivery method you can't stock. With ScriptLinkRx, you say yes anyway." },
  { icon: ClipboardList, title: "Submit in clicks", body: "Build the order in the portal — prescriber, patient, product — and send it in under a minute. No paperwork, no faxes." },
  { icon: Boxes, title: "The pharmacy compounds it", body: "Your order routes to a partner pharmacy licensed in the patient's state, which compounds and dispenses it." },
  { icon: Truck, title: "Track every mile", body: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically." },
  { icon: PackageCheck, title: "Follow-up handled", body: "Delivery confirmations and refill reminders go out on their own." },
];

const comparison = [
  { label: "Logins", old: String(PHARMACIES), now: "1" },
  { label: "Workflows", old: String(PHARMACIES), now: "1" },
  { label: "Platforms", old: "Multiple vendors", now: "1" },
  { label: "Overhead", old: "High", now: "Lower" },
];

const specialties = [
  { icon: Activity, tone: "violet", title: "Hormone Therapy", body: "Injectable, topical and oral preparations ordered by hormone therapy practices." },
  { icon: Scale, tone: "blue", title: "Weight Management", body: "Patient-specific prescriptions for medically supervised programs." },
  { icon: Heart, tone: "rose", title: "Sexual Health", body: "Patient-specific preparations ordered by sexual health practices." },
  { icon: Sparkles, tone: "teal", title: "Hair & Skin", body: "Topical and oral formulations ordered by dermatology and aesthetic practices." },
  { icon: HeartPulse, tone: "amber", title: "General Health & Wellness", body: "Topical, oral and injectable preparations ordered by wellness practices." },
];

const reasons = [
  { icon: ShieldCheck, title: "Independently licensed", body: "Every order is filled by an independently licensed pharmacy or outsourcing facility." },
  { icon: MapPin, title: "Matched to the patient's state", body: "The catalog only shows products from pharmacies licensed to ship to your patient's state." },
  { icon: BadgeDollarSign, title: "Prices up front", body: "Each pharmacy's price is shown before you place the order." },
  { icon: LayoutGrid, title: "503A and 503B kept apart", body: "Patient prescriptions and office-use orders are kept in separate carts and records." },
  { icon: Boxes, title: "The dosage form you need", body: "A wide range of dosage forms, prepared to each patient's prescription." },
];

const stats = [
  { value: `${PHARMACIES}+`, label: "Pharmacies", body: "Empower your pharmacy to grow and serve more patients with our all-in-one compounding platform." },
  { value: "5,000+", label: "Product SKUs", body: "Access thousands of compounding formulas and customizable options to meet diverse patient needs." },
  { value: "1,250+", label: "Clinics", body: "Partner with clinics nationwide and expand access to personalized compounding care." },
  { value: "50", label: "Nationwide access", body: "Order from pharmacies licensed across all 50 states and DC—wherever your patients are." },
];

const guides = [
  { tone: "blue", tag: "Guide", title: "How to choose an ordering platform", href: `${SITE}/blog/how-to-choose-compounding-pharmacy-ordering-platform` },
  { tone: "violet", tag: "Explainer", title: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` },
  { tone: "teal", tag: "Explainer", title: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` },
];

const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men's health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "How does a compounding medications ordering platform work for clinics?", a: "A compounding medications ordering platform brings multiple partner 503A compounding pharmacies and 503B outsourcing facilities into one catalog for a practice. On ScriptLinkRx, the clinic selects the patient to view preparations offered by pharmacies licensed in that patient's state, a licensed prescriber signs the prescription, payment is handled by clinic-pay or patient-pay checkout, and the clinic tracks fulfillment and refills in one place." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient's state." },
  { q: "What are compounded medications?", a: "Compounded medications are custom preparations made by a state-licensed 503A compounding pharmacy for an identified patient's prescription, or in batches by an FDA-registered 503B outsourcing facility for clinic office use. Clinics prescribe compounded medications such as glutathione, peptides, hormone preparations and other formulations when an approved drug does not meet a specific patient's documented clinical need. Compounded medications are not FDA-approved." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx's guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
];

const footerGroups = [
  { label: "Categories", links: specialties.map(item => ({ label: item.title, href: "#specialty-services" })) },
  { label: "Solutions", links: [
    { label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
    { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
    { label: "TRT sourcing", href: `${SITE}/solutions/trt-compounding-pharmacy` },
    { label: "Peptide sourcing", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
    { label: "GLP-1 ordering", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
    { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
    { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  ] },
  { label: "Main", links: [
    { label: "Homepage", href: "#hero" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Request a demo", href: "?view=request-demo" },
    { label: "View catalog", href: "?view=sales-catalog" },
    { label: "Coverage by state", href: "#coverage-map" },
    { label: "Sales", href: "?view=sales" },
  ] },
  { label: "Learn", links: [
    { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` },
    { label: "What is semaglutide?", href: `${SITE}/blog/what-is-semaglutide` },
    { label: "What is tirzepatide?", href: `${SITE}/blog/what-is-tirzepatide` },
    { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` },
    { label: "Compounded glutathione", href: `${SITE}/blog/compounded-glutathione` },
  ] },
  { label: "Legal", links: [
    { label: "Privacy Policy", href: `${SITE}/privacy-policy` },
    { label: "Terms and Services", href: `${SITE}/terms-and-services` },
  ] },
];

// A fan of fine lines that cross over, like a twisted ribbon. `from` and `to` are the y positions
// of the first line at the left and right edge; each next line is offset by `spread`.
function Lines({ className, count = 18, from = 420, to = -30, spread = [9, 13], bend = [0.26, 0.5] }: { className?: string; count?: number; from?: number; to?: number; spread?: [number, number]; bend?: [number, number] }) {
  return <svg className={`mt-lines ${className ?? ""}`} viewBox="0 0 1200 480" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="mt-line-ink" x1="0" x2="1">
        <stop offset="0" stopColor="#3f5efb" stopOpacity="0" />
        <stop offset=".3" stopColor="#3f5efb" />
        <stop offset=".75" stopColor="#9db0ff" />
        <stop offset="1" stopColor="#9db0ff" stopOpacity="0" />
      </linearGradient>
    </defs>
    {Array.from({ length: count }, (_, i) => {
      const y0 = from + i * spread[0];
      const y1 = to + i * spread[1];
      return <path key={i} d={`M-20 ${y0} C ${1200 * bend[0]} ${y0 - i * 3}, ${1200 * bend[1]} ${y1 + (count - i) * 6}, 1220 ${y1}`} />;
    })}
  </svg>;
}

// Seventeen separate lines on the left meet at one point and leave as a single bright strand.
function Converge() {
  const mid = 130;
  return <svg className="mt-converge" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="mt-converge-in" x1="0" x2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity=".12" />
        <stop offset=".7" stopColor="#ffffff" stopOpacity=".3" />
        <stop offset="1" stopColor="#9db0ff" />
      </linearGradient>
      <linearGradient id="mt-converge-out" x1="0" x2="1">
        <stop offset="0" stopColor="#9db0ff" />
        <stop offset="1" stopColor="#3f5efb" />
      </linearGradient>
    </defs>
    {Array.from({ length: PHARMACIES }, (_, i) => {
      const y = 14 + i * (232 / (PHARMACIES - 1));
      const wobble = (i % 3 - 1) * 22;
      return <path key={i} className="mt-converge-in" d={`M0 ${y} C 140 ${y + wobble}, 260 ${y - wobble}, 360 ${mid + (y - mid) * .45} S 470 ${mid}, 520 ${mid}`} />;
    })}
    {[-2, -1, 0, 1, 2].map(i => <path key={i} className="mt-converge-out" d={`M520 ${mid} C 680 ${mid}, 800 ${mid + i * 3}, 1000 ${mid + i * 5}`} />)}
  </svg>;
}

function Chevron() {
  return <ChevronRight className="mt-chevron" size={14} strokeWidth={2} aria-hidden="true" />;
}

function Heading({ id, lead, rest, children }: { id: string; lead: string; rest?: string; children?: ReactNode }) {
  return <div className="mt-heading">
    <h2 id={id}>{lead}{rest && <> <span>{rest}</span></>}</h2>
    {children && <div className="mt-heading-actions">{children}</div>}
  </div>;
}

// A horizontally scrolling row with previous / next buttons.
function useRail() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (by: number) => {
    const rail = ref.current;
    if (!rail) return;
    const step = (rail.firstElementChild as HTMLElement | null)?.offsetWidth ?? rail.clientWidth;
    rail.scrollBy({ left: by * (step + 12), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return { ref, move };
}

function RailButtons({ label, move }: { label: string; move: (by: number) => void }) {
  return <>
    <button type="button" className="mt-icon-button" aria-label={`Previous ${label}`} onClick={() => move(-1)}><ArrowLeft size={15} strokeWidth={1.8} /></button>
    <button type="button" className="mt-icon-button" aria-label={`Next ${label}`} onClick={() => move(1)}><ArrowRight size={15} strokeWidth={1.8} /></button>
  </>;
}

// The product window in the hero: a sketch of the ordering portal.
function PortalWindow() {
  const items = [
    { name: "NAD+", image: "Product-image-1.png" },
    { name: "Tri-Mix", image: "Product-image-2.png" },
    { name: "Sermorelin", image: "Product-image-5.png" },
    { name: "Glutathione", image: "Product-image-6.png" },
  ];
  return <div className="mt-window" aria-hidden="true">
    <div className="mt-window-side">
      <p className="mt-window-brand"><img alt="" width="18" height="15" src={landingAsset("new_logo.svg")} />Scriptlinkrx</p>
      {[[Search, "Catalog", true], [ClipboardList, "Orders"], [Users, "Patients"], [PenLine, "Prescribers"], [Truck, "Tracking"], [CreditCard, "Billing"]].map(([Icon, label, active]) => {
        const I = Icon as typeof Search;
        return <span key={label as string} data-active={active ? "true" : undefined}><I size={13} strokeWidth={1.7} />{label as string}</span>;
      })}
      <i /><i /><i />
    </div>
    <div className="mt-window-main">
      <div className="mt-window-tabs"><b>503A · Patient-specific</b><span>503B · Office use</span><em><Search size={12} strokeWidth={1.8} />Search formulations</em></div>
      <p className="mt-window-kicker">Catalog</p>
      <p className="mt-window-title">Order for Alex M.</p>
      <p className="mt-window-note"><MapPin size={12} strokeWidth={1.8} />Showing pharmacies licensed to ship to Texas</p>
      <div className="mt-window-grid">
        {items.map(item => <div key={item.name}>
          <span><img src={landingAsset(item.image)} alt="" width="960" height="1280" decoding="async" /></span>
          <strong>{item.name}</strong>
          <small><i />Price shown per pharmacy</small>
        </div>)}
      </div>
    </div>
  </div>;
}

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function MintLanding({ version, onVersionChange }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const products = useRail();
  const specialtyRail = useRail();

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const wide = window.matchMedia("(min-width: 960px)");
    const closeWide = () => setMenuOpen(false);
    document.addEventListener("keydown", close);
    wide.addEventListener("change", closeWide);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", closeWide); };
  }, [menuOpen]);

  return <>
    <header className="mt-header">
      <div className="mt-header-row">
        <a className="mt-brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="ScriptLinkRx home">
          <img alt="" width="24" height="20" src={landingAsset("new_logo.svg")} />
          <span>Scriptlinkrx</span>
        </a>
        <nav className="mt-nav" aria-label="Main navigation">
          {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="mt-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="mt-button mt-button-ghost mt-login" href="?view=login">Log in</a>
          <a className="mt-button mt-demo" href="?view=request-demo">Request a demo</a>
          <button type="button" className="mt-icon-button mt-menu-toggle" aria-expanded={menuOpen} aria-controls="mt-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={18} strokeWidth={1.7} /> : <Menu size={18} strokeWidth={1.7} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="mt-mobile-navigation" className="mt-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}<Chevron /></a>)}
        <a href="?view=sales">Sales<Chevron /></a>
        <a href="?view=login">Log in<Chevron /></a>
        <a href="?view=register">Get started<Chevron /></a>
      </nav>}
    </header>

    <section id="hero" className="mt-hero" aria-labelledby="mt-hero-title">
      <Lines className="mt-hero-lines" count={22} />
      <div className="mt-hero-copy">
        <a className="mt-pill" href="#coverage-map">Partner pharmacies <b>{PHARMACIES}</b><Chevron /></a>
        <h1 id="mt-hero-title">Your compounding pharmacy network. <span>503A &amp; 503B. One platform.</span></h1>
        <p>Order from 503A and 503B compounding pharmacies licensed in all 50 states. Patient-specific and office-use ordering and live tracking for <b>clinics</b>, <b>med spas</b> and <b>telehealth practices</b>.</p>
        <div className="mt-actions">
          <a className="mt-button" href="?view=register">Get started<Chevron /></a>
          <a className="mt-button mt-button-ghost" href="?view=request-demo">Request a demo</a>
        </div>
        <a className="mt-hero-catalog" href="?view=sales-catalog">Explore the catalog<ChevronDown size={14} strokeWidth={2} aria-hidden="true" /></a>
      </div>
      <PortalWindow />
    </section>

    <section id="our-partners" className="mt-band mt-partners" aria-labelledby="mt-partners-title">
      <div className="mt-partners-copy">
        <h2 id="mt-partners-title">Order from <b>{PHARMACIES}</b> partner compounding pharmacies through one account.</h2>
        <a className="mt-button" href="#coverage-map">See pharmacies and licensed states<Chevron /></a>
      </div>
      <ul className="mt-wall">
        {wall.map(partner => <li key={partner.image}><img src={landingAsset(partner.image)} alt={partner.name} loading="lazy" decoding="async" /></li>)}
      </ul>
      <p className="mt-partners-note">Logos and trademarks are the property of their respective owners.</p>
    </section>

    <div className="mt-band mt-glance" role="group" aria-label="The network at a glance">
      <strong>The network at a glance</strong>
      <dl>{glance.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
    </div>

    <section id="platform" className="mt-section" aria-labelledby="mt-platform-title">
      <Heading id="mt-platform-title" lead="One platform for every compounding order." rest="Catalog, e-prescribing, checkout and tracking in one place.">
        <a className="mt-button" href="?view=register">Get started<Chevron /></a>
      </Heading>
      <div className="mt-bento">
        <article className="mt-tile mt-tile-wide">
          <div className="mt-tile-art">
            <Lines count={12} from={60} to={300} spread={[7, 10]} bend={[.3, .62]} />
            <p className="mt-search"><Search size={16} strokeWidth={1.8} />Search 5,000+ formulations…<ArrowRight size={16} strokeWidth={1.8} /></p>
          </div>
          <h3>One catalog across {PHARMACIES} pharmacies</h3>
          <p>Every partner 503A pharmacy and 503B outsourcing facility in a single catalog, instead of a portal, fax line or phone call for each.</p>
        </article>
        <article className="mt-tile">
          <div className="mt-tile-art mt-art-state">
            <p><MapPin size={13} strokeWidth={1.8} />Patient state <b>TX</b></p>
            <span data-on="true"><i />Licensed in Texas</span>
            <span data-on="true"><i />Licensed in Texas</span>
            <span><i />Not licensed · hidden</span>
          </div>
          <h3>Matched to your patient’s state</h3>
          <p>The catalog only shows products from pharmacies licensed to ship to your patient’s state.</p>
        </article>
        <article className="mt-tile">
          <div className="mt-tile-art mt-art-price">
            {["Pharmacy A", "Pharmacy B", "Pharmacy C"].map((name, i) => <span key={name} data-on={i === 0 ? "true" : undefined}><b>{name}</b><i /><em>$</em></span>)}
          </div>
          <h3>Prices before you order</h3>
          <p>Each pharmacy’s price is shown before you place the order.</p>
        </article>
        <article className="mt-tile">
          <div className="mt-tile-art mt-art-sign">
            <p><FileSignature size={15} strokeWidth={1.7} />Prescription signed<b>Licensed prescriber</b></p>
            <div><span data-on="true">Clinic pay</span><span>Patient pay</span></div>
          </div>
          <h3>E-prescribing and checkout built in</h3>
          <p>A licensed prescriber signs the prescription; payment runs through clinic-pay or patient-pay checkout.</p>
        </article>
        <article className="mt-tile">
          <div className="mt-tile-art mt-art-carts">
            <div><b>503A</b><span>Patient prescriptions</span><i /><i /></div>
            <div><b>503B</b><span>Office-use orders</span><i /></div>
          </div>
          <h3>Separate carts and records</h3>
          <p>Patient prescriptions and office-use orders are kept in separate carts and records, under one account.</p>
        </article>
        <article className="mt-tile mt-tile-full">
          <div className="mt-tile-art mt-art-track">
            <Lines count={14} from={380} to={120} spread={[5, 9]} bend={[.34, .6]} />
            <ol>
              <li data-done="true"><span>Order submitted</span></li>
              <li data-done="true"><span>Compounded by the pharmacy</span></li>
              <li data-live="true"><span>On the way</span></li>
              <li><span>Delivered</span></li>
            </ol>
          </div>
          <h3>Fulfillment and refills tracked in one place</h3>
          <p>Live tracking is pushed to your dashboard, and delivery confirmations and refill reminders go out on their own.</p>
        </article>
      </div>
    </section>

    <section id="compounding-products" className="mt-section" aria-labelledby="mt-products-title">
      <Heading id="mt-products-title" lead="503A & 503B products." rest="For your patients and your practice.">
        <RailButtons label="product type" move={products.move} />
        <a className="mt-button" href="?view=sales-catalog">Explore the catalog<Chevron /></a>
      </Heading>
      <p className="mt-lede">Patient-specific prescriptions go to licensed 503A compounding pharmacies; office-use stock comes from FDA-registered 503B outsourcing facilities.</p>
      <div className="mt-rail mt-stories" ref={products.ref} tabIndex={0} role="region" aria-label="503A and 503B ordering">
        <article className="mt-story" data-tone="blue">
          <div className="mt-story-copy">
            <p className="mt-story-tag">503A</p>
            <h3>Personalized prescriptions <span>for individual patients</span></h3>
            <p>Compounded medications tailored to each patient’s prescription.</p>
            <dl>
              <div><dt>For</dt><dd>One named patient</dd></div>
              <div><dt>Filled by</dt><dd>State-licensed pharmacy</dd></div>
            </dl>
            <a className="mt-button" href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}>Explore 503A ordering<Chevron /></a>
          </div>
          <div className="mt-story-art">
            <img src={landingAsset("Product-image-6.png")} alt="Glutathione vial" width="480" height="640" loading="lazy" decoding="async" />
            <img src={landingAsset("Product-image-2.png")} alt="Tri-Mix vial" width="960" height="1280" loading="lazy" decoding="async" />
          </div>
        </article>
        <article className="mt-story" data-tone="plum">
          <div className="mt-story-copy">
            <p className="mt-story-tag">503B</p>
            <h3>Office-use products <span>for your practice</span></h3>
            <p>Source medications for in-office care through our pharmacy network.</p>
            <dl>
              <div><dt>For</dt><dd>In-office administration</dd></div>
              <div><dt>Filled by</dt><dd>FDA-registered outsourcing facility</dd></div>
            </dl>
            <a className="mt-button" href={`${SITE}/solutions/503b-office-use-ordering`}>Explore 503B office use<Chevron /></a>
          </div>
          <div className="mt-story-art">
            <img src={landingAsset("Product-image-4.png")} alt="Testosterone Cypionate vial" width="960" height="1280" loading="lazy" decoding="async" />
            <img src={testosteroneCypionate} alt="Testosterone Cypionate 503B vial" width="1084" height="1429" loading="lazy" decoding="async" />
          </div>
        </article>
      </div>
    </section>

    <section id="old-vs-new" className="mt-section" aria-labelledby="mt-scale-title">
      <Heading id="mt-scale-title" lead="Simple. Unified. Built for growth." rest={`The same ${PHARMACIES} pharmacies, behind one login and one workflow.`}>
        <a className="mt-button" href="?view=request-demo">Request a demo<Chevron /></a>
      </Heading>
      <div className="mt-chart">
        <p className="mt-chart-old">The old way · {PHARMACIES} logins</p>
        <p className="mt-chart-new">ScriptLinkRx · 1 login</p>
        <Converge />
        <span className="mt-chart-hub"><img alt="" width="20" height="16" src={landingAsset("new_logo.svg")} /></span>
      </div>
      <dl className="mt-figures">
        {comparison.map(item => <div key={item.label}>
          <dt>{item.label}</dt>
          <dd><s>{item.old}</s><ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" /><b>{item.now}</b></dd>
        </div>)}
      </dl>
    </section>

    <section id="how-it-works" className="mt-section" aria-labelledby="mt-journey-title">
      <Heading id="mt-journey-title" lead="From your practice to your patient’s door." rest="One connected journey. Every step in view.">
        <a className="mt-button" href={`${SITE}/how-it-works`}>How ordering works<Chevron /></a>
      </Heading>
      <ol className="mt-steps">
        {journey.map((step, index) => {
          const Icon = step.icon;
          return <li key={step.title}>
            <p><span>{String(index + 1).padStart(2, "0")}</span><Icon size={16} strokeWidth={1.6} aria-hidden="true" /></p>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>;
        })}
      </ol>
    </section>

    <section id="specialty-services" className="mt-section" aria-labelledby="mt-specialty-title">
      <Heading id="mt-specialty-title" lead="Compounded medication ordering" rest="for a wide range of specialties.">
        <RailButtons label="specialty" move={specialtyRail.move} />
        <a className="mt-button" href="?view=sales-catalog">View catalog<Chevron /></a>
      </Heading>
      <div className="mt-rail mt-cards" ref={specialtyRail.ref} tabIndex={0} role="region" aria-label="Specialties">
        {specialties.map(item => {
          const Icon = item.icon;
          return <article key={item.title} className="mt-card">
            <div className="mt-card-art" data-tone={item.tone}>
              <Lines count={16} from={520} to={-120} spread={[-14, 22]} bend={[.3, .7]} />
              <span><Icon size={30} strokeWidth={1.5} aria-hidden="true" /></span>
            </div>
            <p><b>{item.title}</b> {item.body}</p>
          </article>;
        })}
      </div>
    </section>

    <section id="quality" className="mt-section" aria-labelledby="mt-quality-title">
      <Heading id="mt-quality-title" lead="Licensed pharmacies," rest="in the dosage forms your patients need.">
        <a className="mt-button" href="#coverage-map">Explore our pharmacies<Chevron /></a>
      </Heading>
      <ul className="mt-reasons">
        {reasons.map(item => {
          const Icon = item.icon;
          return <li key={item.title}>
            <p><span><Icon size={18} strokeWidth={1.6} aria-hidden="true" /></span><b>{item.title}</b><small>Why clinics choose us</small></p>
            <p>{item.body}</p>
          </li>;
        })}
        <li className="mt-reasons-note">
          <p><span><ShieldCheck size={18} strokeWidth={1.6} aria-hidden="true" /></span><b>ScriptLinkRx is not a pharmacy</b><small>Good to know</small></p>
          <p>It does not compound or dispense medications. Every prescription is signed by a licensed prescriber and dispensed by an independently licensed pharmacy or outsourcing facility.</p>
        </li>
      </ul>
    </section>

    <div className="mt-coverage"><LandingCoverage /></div>

    <section id="stats" className="mt-section mt-section-tight" aria-labelledby="mt-stats-title">
      <h2 id="mt-stats-title" className="mt-eyebrow">Platform network at a glance</h2>
      <ul className="mt-stats">
        {stats.map(stat => <li key={stat.label}>
          <strong>{stat.value}</strong>
          <h3>{stat.label}</h3>
          <p>{stat.body}</p>
        </li>)}
      </ul>
    </section>

    <section id="guides" className="mt-section" aria-labelledby="mt-guides-title">
      <Heading id="mt-guides-title" lead="Guides for clinics">
        <a className="mt-button" href={`${SITE}/blog`}>All guides<Chevron /></a>
      </Heading>
      <div className="mt-guides">
        {guides.map(guide => <a key={guide.title} className="mt-guide" href={guide.href} target="_blank" rel="noopener noreferrer">
          <div className="mt-card-art" data-tone={guide.tone}>
            <Lines count={10} from={-40} to={500} spread={[30, -8]} bend={[.4, .6]} />
            <span><img alt="" width="34" height="28" src={landingAsset("new_logo.svg")} /></span>
          </div>
          <p><small>{guide.tag}</small></p>
          <h3>{guide.title}</h3>
        </a>)}
      </div>
    </section>

    <section id="faq" className="mt-section mt-faq" aria-labelledby="mt-faq-title">
      <h2 id="mt-faq-title">Frequently asked questions</h2>
      <div>
        {faqs.map((item, index) => <details key={item.q} open={index === 0}>
          <summary>{item.q}<ChevronDown size={16} strokeWidth={1.8} aria-hidden="true" /></summary>
          <p>{item.a}</p>
        </details>)}
      </div>
    </section>

    <section id="cta" className="mt-band mt-cta" aria-labelledby="mt-cta-title">
      <div>
        <h2 id="mt-cta-title">Ready to simplify pharmacy fulfillment?</h2>
        <p>Discover how ScriptLinkRx can help your clinic streamline operations and expand treatment offerings.</p>
      </div>
      <div className="mt-actions">
        <a className="mt-button mt-button-ghost" href="?view=request-demo">Request a demo</a>
        <a className="mt-button" href="?view=register">Get started<Chevron /></a>
      </div>
    </section>

    <footer id="footer" className="mt-footer">
      <div className="mt-footer-top">
        <div className="mt-footer-brand">
          <a className="mt-brand" href="#hero" aria-label="Back to top">
            <img alt="" width="24" height="20" src={landingAsset("new_logo.svg")} />
            <span>Scriptlinkrx</span>
          </a>
          <p>A 503A and 503B compounding pharmacy network for clinics, med spas and telehealth practices—one platform for ordering, e-prescribing and tracking.</p>
        </div>
        {footerGroups.map(group => <div key={group.label} className="mt-footer-group">
          <p>{group.label}</p>
          <ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
        </div>)}
      </div>
      <div className="mt-footer-bottom">
        <p>© 2026 <a href={SITE}>ScriptLinkRx</a>. All rights reserved.</p>
        <a href="https://www.linkedin.com/company/scriptlinkrx" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://www.instagram.com/scriptlinkrx" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a href="#hero">Back to top</a>
      </div>
    </footer>
  </>;
}
