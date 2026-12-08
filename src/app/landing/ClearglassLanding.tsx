import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowRight, ChevronRight, Layers, MapPin, Menu, Plus, X, Zap } from "lucide-react";
import "@fontsource-variable/geist";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import partners from "./partners.json";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import "./LandingClearglass.css";

// "Clear glass" (id clearglass), laid out after clearstreet.io (December 2026): an electric-blue
// page with a floating pill nav that turns dark over dark sections, a pinned hero whose tilted
// dashboard layers settle flat as you scroll, a ticker of figures with line glyphs, two picture
// cards, a dark full-screen story, a pale section of frosted glass bars and stacked feature cards,
// a dark product section, a large "For" list, the licensing map, and a rounded pale footer.
// Copy follows the live scriptlinkrx.com. The pharmacy list reads the bundled licensing snapshot;
// the dashboard figures and the order shown are samples.

const SITE = "https://scriptlinkrx.com";
// Partner pharmacies on the network, as the live site states it.
const partnerCount = 17;

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Portal", href: "#portal" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
];

const texas = coverage.states.find(state => state.id === "TX") ?? coverage.states[0];

const stats = [
  { glyph: "rings", value: `${partnerCount}`, label: "partner pharmacies" },
  { glyph: "beads", value: "5,000+", label: "product SKUs" },
  { glyph: "target", value: "1,250+", label: "clinics" },
  { glyph: "funnel", value: "50", label: "states, plus DC" },
] as const;

const story = [
  `${partnerCount} pharmacies used to mean ${partnerCount} logins and ${partnerCount} workflows`,
  "Plus paperwork, faxes and a stack of vendors for every order",
];

const features = [
  { icon: Layers, art: "prism", title: "Built for 503A and 503B", facts: ["Patient-specific prescriptions", "Office-use supply", "Separate carts, one account"] },
  { icon: Zap, art: "fan", title: "Priced Before You Order", facts: ["Compare partner pharmacies", "Clinic-pay or patient-pay", "One catalog"] },
  { icon: MapPin, art: "stack", title: "Licensed for the Patient’s State", facts: ["Licenses across all 50 states", "Only pharmacies that can lawfully ship", "Tracked to delivery"] },
] as const;

// The live site's five-step order journey.
const journey = [
  { title: "Spot the Need", body: "A patient needs a custom formula, strength, or delivery method you can’t stock. With ScriptLinkRx, you say yes anyway." },
  { title: "Submit in Clicks", body: "Build the order in the portal — prescriber, patient, product — and send it in under a minute. No paperwork, no faxes." },
  { title: "The Pharmacy Compounds It", body: "Your order routes to a partner pharmacy licensed in the patient’s state, which compounds and dispenses it." },
  { title: "Track Every Mile", body: "Shipped to your clinic or straight to your patient, with live tracking pushed to your dashboard automatically." },
  { title: "Follow-Up Handled", body: "Delivery confirmations and refill reminders go out on their own." },
];

const audiences = ["Clinics", "Med spas", "Men’s health practices", "Telehealth companies"];

const mission = "ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber and dispensed by an independently licensed pharmacy.";

const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
  { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
];

const footerGroups = [
  { label: "Platform", links: [{ label: "One catalog", href: "#platform" }, { label: "The portal", href: "#portal" }, { label: "How it works", href: "#how-it-works" }, { label: "Coverage by state", href: "#coverage-map" }, { label: "View Catalog", href: "?view=sales-catalog" }] },
  { label: "Solutions", links: [
    { label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
    { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  ] },
  { label: "Company", links: [{ label: "About", href: `${SITE}/about` }, { label: "Blog", href: `${SITE}/blog` }, { label: "Request a demo", href: "?view=request-demo" }] },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const vars = (values: Record<string, string | number>) => values as CSSProperties;
const logo = vars({ "--logo": `url("${landingAsset("new_logo.svg")}")` });

function Brand() {
  return <a className="cg-brand" href="#hero" aria-label="ScriptLinkRx home"><i style={logo} /><span>ScriptLinkRx</span></a>;
}

// Frosted glass bars set around a centre, like spokes.
function GlassRing({ count = 22 }: { count?: number }) {
  return <div className="cg-ring" aria-hidden="true"><div>
    {Array.from({ length: count }, (_, index) => <i key={index} style={vars({ "--a": `${(360 / count) * index + (index % 3) * 4}deg`, "--l": `${.74 + ((index * 7) % 5) * .09}`, "--o": `${.5 + ((index * 3) % 4) * .14}` })} />)}
  </div></div>;
}

// Line glyphs beside the figures in the ticker.
function Glyph({ kind }: { kind: (typeof stats)[number]["glyph"] }) {
  return <svg viewBox="0 0 72 72" className="cg-glyph" aria-hidden="true" focusable="false">
    {kind === "rings" && <><circle cx="28" cy="36" r="24" /><circle cx="44" cy="36" r="24" /><circle cx="36" cy="42" r="14" /></>}
    {kind === "beads" && Array.from({ length: 12 }, (_, i) => <circle key={i} cx={36 + Math.cos(i * Math.PI / 6) * 26} cy={36 + Math.sin(i * Math.PI / 6) * 26} r="6.5" />)}
    {kind === "target" && [32, 24, 16, 8].map(r => <circle key={r} cx="36" cy="36" r={r} />)}
    {kind === "funnel" && [[14, 30, 9], [28, 22, 7], [40, 16, 5.5], [50, 11, 4], [58, 7, 3]].map(([y, rx, ry]) => <ellipse key={y} cx="36" cy={y} rx={rx} ry={ry} />)}
  </svg>;
}

// The tilted dashboard of the hero: a board with panels floating above it. Figures are samples.
function Dashboard() {
  const area = "M0 70 L20 62 40 66 60 50 80 56 100 38 120 44 140 30 160 40 180 24 200 34 220 18 240 30 260 14 280 26 300 10 320 22 340 8 360 18 380 6 400 16";
  return <div className="cg-dash" aria-hidden="true">
    <div className="cg-dash-plane">
      <div className="cg-board" />
      <ul className="cg-side" style={vars({ "--z": 30 })}>{Array.from({ length: 7 }, (_, i) => <li key={i} />)}</ul>
      <div className="cg-panel cg-panel-a" style={vars({ "--z": 150 })}>
        <p><b>Orders</b><span data-on="true">Daily</span><span>Weekly</span><span>Monthly</span><em>Sample data</em></p>
        <svg viewBox="0 0 400 80" preserveAspectRatio="none"><defs><linearGradient id="cg-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3fd6a8" stopOpacity=".75" /><stop offset="1" stopColor="#3fd6a8" stopOpacity="0" /></linearGradient></defs><path d={`${area} L400 80 L0 80Z`} fill="url(#cg-area)" /><path d={area} fill="none" stroke="#5ff0c0" strokeWidth="1.2" /></svg>
      </div>
      <div className="cg-panel cg-panel-b" style={vars({ "--z": 90 })}>
        <p><b>Order tracking</b><span>Time</span><span data-on="true">Pharmacy</span><span>503A</span><span>503B</span></p>
        <svg viewBox="0 0 400 80" preserveAspectRatio="none"><path d="M0 66 L30 60 60 64 90 52 120 56 150 44 180 48 210 36 240 42 270 28 300 34 330 20 360 26 400 12" fill="none" stroke="#49d1ae" strokeWidth="1.4" /><path d="M0 58 L40 62 80 54 120 60 160 50 200 54 240 46 280 50 320 42 360 46 400 38" fill="none" stroke="#f0a36b" strokeWidth="1.1" strokeDasharray="3 3" /></svg>
      </div>
      <div className="cg-panel cg-panel-c" style={vars({ "--z": 200 })}>
        <p><b>Priority tasks</b></p>
        <ul><li><b>3</b> prescriptions to sign<i /></li><li><b>5</b> orders in transit<i /></li><li><b>2</b> refill reminders due<i /></li></ul>
      </div>
      <div className="cg-panel cg-panel-d" style={vars({ "--z": 120 })}>
        <p><b>By lane</b></p>
        <div className="cg-donut"><span>503A · 503B</span></div>
      </div>
    </div>
  </div>;
}

function FeatureArt({ kind }: { kind: (typeof features)[number]["art"] }) {
  if (kind === "prism") return <div className="cg-art cg-art-prism" aria-hidden="true"><i /><i /><i /></div>;
  if (kind === "fan") return <div className="cg-art cg-art-fan" aria-hidden="true"><div>{Array.from({ length: 30 }, (_, i) => <i key={i} style={vars({ "--a": `${i * 12}deg`, "--h": 190 - Math.abs(15 - ((i + 22) % 30)) * 11 })} />)}</div></div>;
  return <div className="cg-art cg-art-stack" aria-hidden="true"><div>{Array.from({ length: 6 }, (_, i) => <i key={i} style={vars({ "--i": i })} />)}</div></div>;
}

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function ClearglassLanding({ version, onVersionChange }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tone, setTone] = useState("light");
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0].q);

  // One scroll loop: progress of the pinned stages, the word-by-word statement, the "For" list,
  // and whether the nav sits over a light or dark section.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pins = Array.from(root.querySelectorAll<HTMLElement>("[data-cg-pin]"));
    const reads = Array.from(root.querySelectorAll<HTMLElement>("[data-cg-read]"));
    const names = Array.from(root.querySelectorAll<HTMLElement>("[data-cg-name]"));
    const tones = Array.from(root.querySelectorAll<HTMLElement>("[data-cg-tone]"));
    const risers = reduced.matches ? [] : Array.from(root.querySelectorAll<HTMLElement>("[data-cg-rise]"));
    const rise = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      (entry.target as HTMLElement).dataset.cgRise = "in";
      rise.unobserve(entry.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    risers.forEach(element => { element.dataset.cgRise = "out"; rise.observe(element); });
    let frame = 0;
    const draw = () => {
      frame = 0;
      const height = window.innerHeight;
      const still = reduced.matches;
      const pinBoxes = pins.map(element => element.getBoundingClientRect());
      const readBoxes = reads.map(element => element.getBoundingClientRect());
      const nameBoxes = names.map(element => element.getBoundingClientRect());
      const toneBoxes = tones.map(element => element.getBoundingClientRect());
      pins.forEach((element, index) => element.style.setProperty("--p", still ? "1" : clamp(-pinBoxes[index].top / Math.max(1, pinBoxes[index].height - height)).toFixed(4)));
      reads.forEach((element, index) => element.style.setProperty("--p", still ? "1" : clamp((height * .8 - readBoxes[index].top) / Math.max(1, readBoxes[index].height + height * .25)).toFixed(4)));
      names.forEach((element, index) => element.style.setProperty("--d", still ? "0" : clamp(Math.abs(nameBoxes[index].top + nameBoxes[index].height / 2 - height * .46) / (height * .42)).toFixed(3)));
      let next = "light";
      toneBoxes.forEach((box, index) => { if (box.top <= 60 && box.bottom > 60) next = tones[index].dataset.cgTone ?? "light"; });
      setTone(next);
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", request, { passive: true, capture: true });
    window.addEventListener("resize", request);
    return () => { rise.disconnect(); risers.forEach(element => { element.dataset.cgRise = ""; }); cancelAnimationFrame(frame); window.removeEventListener("scroll", request, { capture: true }); window.removeEventListener("resize", request); };
  }, []);

  let word = 0;
  const missionWords = mission.split(" ");

  return <div className="cg-root" ref={rootRef}>
    <header className="cg-header" data-tone={tone} data-open={menuOpen}>
      <div className="cg-bar">
        <Brand />
        <nav className="cg-nav" aria-label="Main navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <div className="cg-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="cg-pill cg-pill-line cg-wide" href="?view=login">Log in</a>
          <a className="cg-pill cg-wide" href="?view=request-demo">Request a demo</a>
          <button type="button" className="cg-burger" aria-expanded={menuOpen} aria-controls="cg-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={19} strokeWidth={1.7} /> : <Menu size={19} strokeWidth={1.7} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="cg-mobile-navigation" className="cg-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        <div><a className="cg-pill" href="?view=register">Get started</a><a className="cg-pill cg-pill-line" href="?view=request-demo">Request a demo</a><a className="cg-pill cg-pill-line" href="?view=login">Log in</a></div>
      </nav>}
    </header>

    <section id="hero" className="cg-hero" data-cg-pin data-cg-tone="light">
      <div className="cg-hero-pin">
        <Dashboard />
        <div className="cg-hero-copy">
          <h1>All your compounding pharmacies, all your orders, connected in one platform</h1>
          <p>Order from 503A and 503B compounding pharmacies licensed in all 50 states. Built for clinics, med spas and telehealth practices.</p>
          <div className="cg-hero-actions"><a className="cg-pill cg-pill-white" href="?view=register">Get started</a><a className="cg-pill cg-pill-ghost" href="?view=request-demo">Request a demo</a></div>
        </div>
        <a className="cg-down" href="#figures" aria-label="Scroll to the figures"><ArrowDown size={18} strokeWidth={1.5} /></a>
      </div>
    </section>

    <section id="figures" className="cg-blue" data-cg-tone="light">
      <div className="cg-ticker" aria-label="The network in figures">
        <ul>{[0, 1].map(copy => stats.map(stat => <li key={`${copy}${stat.label}`} aria-hidden={copy === 1}><Glyph kind={stat.glyph} /><p><b>{stat.value}</b><span>{stat.label}</span></p></li>))}</ul>
      </div>
      <div className="cg-duo">
        <article data-cg-rise>
          <h2>Clinics</h2>
          <a className="cg-picture cg-picture-bars" href="#for" aria-label="Who ScriptLinkRx is for">
            <span className="cg-bars" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={vars({ "--i": i })} />)}</span>
            <span className="cg-plus"><Plus size={20} strokeWidth={1.6} /></span>
          </a>
          <p><b>Clinics, med spas, men’s health practices and telehealth companies</b> order compounded medications through ScriptLinkRx.</p>
        </article>
        <article data-cg-rise>
          <h2>Ordering</h2>
          <a className="cg-picture cg-picture-chips" href="#how-it-works" aria-label="How ordering works">
            <span className="cg-chips" aria-hidden="true">
              <i data-c="rose"><small>Quantity</small>1</i><i data-c="salmon"><small>Lane</small>503A</i><i data-c="green"><small>Checkout</small>Clinic-pay</i>
              <i data-c="violet"><small>Ships to</small>Texas</i><i data-c="indigo"><small>Pharmacy</small>{texas.partners?.[0] ?? "Partner"}</i><i data-c="blue"><small>Sample order</small>RX-4821</i>
              <i data-c="mauve"><small>Prescriber</small>Signed</i><i data-c="teal"><small>Status</small>Live</i><i data-c="coral"><small>Tracking</small>In transit</i>
            </span>
            <span className="cg-plus"><Plus size={20} strokeWidth={1.6} /></span>
          </a>
          <p><b>One catalog connects your practice with licensed 503A pharmacies and FDA-registered 503B facilities,</b> with e-prescribing, checkout and order tracking built in.</p>
        </article>
      </div>
    </section>

    <section className="cg-story" data-cg-pin data-cg-tone="dark" aria-label="Before ScriptLinkRx">
      <div className="cg-story-pin">
        <div className="cg-scene cg-scene-towers" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="cg-scene cg-scene-paper" aria-hidden="true"><i /><i /><i /></div>
        {story.map((line, index) => <h2 key={line} data-line={index}>{line}</h2>)}
      </div>
    </section>

    <section id="platform" className="cg-pale" data-cg-tone="light">
      <div className="cg-arrive">
        <GlassRing />
        <h2 data-cg-rise>This is where ScriptLinkRx comes in.</h2>
      </div>
      <h2 className="cg-lead" data-cg-rise>One ordering platform designed for 503A and 503B compounding</h2>
      <div className="cg-features">
        {features.map((feature, index) => <article key={feature.title} style={vars({ "--i": index })}>
          <span className="cg-icon"><feature.icon size={22} strokeWidth={1.7} /></span>
          <FeatureArt kind={feature.art} />
          <h3>{feature.title}</h3>
          <ul>{feature.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
        </article>)}
      </div>
      <div className="cg-arc" aria-hidden="true" />
    </section>

    <section id="portal" className="cg-dark" data-cg-tone="dark">
      <div className="cg-shards" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} style={vars({ "--i": i })} />)}</div>
      <div className="cg-portal-copy" data-cg-rise>
        <p className="cg-gradient">ScriptLinkRx Portal</p>
        <h2>Order, pay and track <span>every compounded prescription from one dashboard</span></h2>
        <a className="cg-pill" href="?view=sales-catalog">View Catalog</a>
      </div>
      <div className="cg-cards">
        <article data-cg-rise>
          <h3>Order Tracking</h3>
          <div className="cg-mock">
            <p>Sample order RX-4821</p>
            <ol><li data-done="true">Order submitted</li><li data-done="true">Compounded by the pharmacy</li><li data-done="true">In transit</li><li>Delivered</li></ol>
            <p>Refill reminder scheduled</p>
          </div>
        </article>
        <article data-cg-rise>
          <h3>Licensed in Texas</h3>
          <div className="cg-mock">
            <ul>{(texas.partners ?? []).slice(0, 4).map(name => <li key={name}><span>{name}</span><em>Licensed</em></li>)}</ul>
            <p>{(texas.partners ?? []).length} pharmacies can ship to Texas</p>
          </div>
        </article>
      </div>
      <div id="how-it-works" className="cg-steps">
        <h2 data-cg-rise>From the need to the follow-up, <span>in five steps</span></h2>
        <ol>{journey.map((step, index) => <li key={step.title} data-cg-rise><small>{`0${index + 1}`}</small><h3>{step.title}</h3><p>{step.body}</p></li>)}</ol>
      </div>
      <div id="for" className="cg-for">
        <p aria-hidden="true">For</p>
        <ul aria-label="Who ScriptLinkRx is for">{audiences.map((name, index) => <li key={name} data-cg-name data-c={index}>{name}</li>)}</ul>
      </div>
      <p className="cg-mission" data-cg-read style={vars({ "--n": missionWords.length })}>{missionWords.map(item => <span key={word} style={vars({ "--i": word++ })}>{item} </span>)}</p>
      <div className="cg-coverage"><LandingCoverage /></div>
    </section>

    <section className="cg-pale cg-trust" data-cg-tone="light">
      <h2 className="cg-lead" data-cg-rise>Trusted by leading compounding pharmacies</h2>
      <ul className="cg-logos" data-cg-rise>
        {partners.map(partner => <li key={partner.image}><img src={landingAsset(partner.image)} alt={partner.name} loading="lazy" decoding="async" /></li>)}
        <li className="cg-logo-more"><b>+{partnerCount - partners.length}</b><span>more on the network</span></li>
      </ul>
      <p className="cg-fine">Logos and trademarks are the property of their respective owners.</p>
      <div id="faq" className="cg-faq">
        <h2 data-cg-rise>Questions, answered</h2>
        <div>{faqs.map(item => {
          const open = openFaq === item.q;
          return <article key={item.q} data-open={open}>
            <h3><button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : item.q)}><span>{item.q}</span><i><Plus size={18} strokeWidth={1.7} /></i></button></h3>
            {open && <p>{item.a}</p>}
          </article>;
        })}</div>
      </div>
    </section>

    <section id="cta" className="cg-cta" data-cg-tone="light">
      <GlassRing count={26} />
      <div className="cg-cta-card" data-cg-rise>
        <h2>Start ordering with ScriptLinkRx</h2>
        <a className="cg-pill" href="?view=request-demo">Request a demo</a>
        <a className="cg-link" href="?view=register">Get started <ChevronRight size={16} strokeWidth={1.8} /></a>
      </div>
    </section>

    <footer id="footer" className="cg-footer" data-cg-tone="light">
      <div className="cg-footer-main">
        <div><h3>Get started</h3><a className="cg-pill cg-pill-ink" href="?view=login">Log in</a></div>
        {footerGroups.map(group => <div key={group.label}><h3>{group.label}</h3><ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul></div>)}
        <div><h3>Network</h3><p><a href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer">LegitScript certified</a><br />Compounding pharmacy network<br />503A and 503B ordering</p></div>
        <nav aria-label="Legal"><Brand /><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms of Service</a><a href="#hero">Back to top <ArrowRight size={14} strokeWidth={1.8} /></a></nav>
      </div>
      <div className="cg-footer-legal">
        <p>Copyright © 2026 ScriptLinkRx. All rights reserved.</p>
        <p>ScriptLinkRx does not compound or dispense medications. Prescriptions are dispensed by independently licensed pharmacies and FDA-registered outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.</p>
      </div>
    </footer>
  </div>;
}
