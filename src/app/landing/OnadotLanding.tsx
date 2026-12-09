import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, Building2, ClipboardCheck, FlaskConical, HeartPulse, MapPin, Menu, PackageCheck, Pill, Plus, Scale, ShieldCheck, Sparkles, Stethoscope, Syringe, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource-variable/newsreader/opsz.css";
import { landingAsset } from "./assets";
import coverage from "./coverage-map.json";
import partners from "./partners.json";
import { LandingCoverage } from "./LandingInteractions";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import "./LandingOnadot.css";

// "Ona dots" (id onadot), a second, closer take on ona.com (December 2026): an off-white page with
// a serif headline, a grey pill nav, a deep-blue panel, a white card split by hairlines into cells
// with dot-matrix figures, alternating feature cards with small product mocks and arrow rows, a
// warm dark panel with a list card, a green statement block with serif figures, and a card footer.
// The blue panel is a live dot field that forms the logo, the licensing map and the two lanes.
// Copy follows the live scriptlinkrx.com. Pharmacy counts read the bundled licensing snapshot;
// the order and events shown in the mocks are samples.

const SITE = "https://scriptlinkrx.com";
// Partner pharmacies on the network, as the live site states it.
const partnerCount = 17;

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Catalog", href: "#catalog" },
  { label: "Coverage", href: "#coverage-map" },
  { label: "FAQ", href: "#faq" },
];

const texas = coverage.states.find(state => state.id === "TX") ?? coverage.states[0];
const texasCount = (texas.partners ?? []).length;

// What the hero's dot field draws, in turn.
const shapes = [
  { key: "mark", label: "One platform", note: "All your compounding pharmacies, connected" },
  { key: "map", label: "Coverage", note: "Licensed in all 50 states, plus DC" },
  { key: "lanes", label: "Two lanes", note: "503A patient-specific and 503B office-use" },
  { key: "count", label: "The network", note: `${partnerCount} partner pharmacies in one catalog` },
] as const;

const pillars = [
  { pattern: "diagonal", title: "Licensed pharmacies only", body: "Select the patient and the catalog shows only products from pharmacies licensed to ship to their state.", link: "See coverage", href: "#coverage-map" },
  { pattern: "blocks", title: "Price before you order", body: "Compare partner pharmacies in one catalog, then check out with clinic-pay or patient-pay.", link: "View Catalog", href: "?view=sales-catalog" },
  { pattern: "rise", title: "Every order tracked", body: "Live tracking is pushed to your dashboard. Delivery confirmations and refill reminders go out on their own.", link: "See how it works", href: "#how-it-works" },
  { pattern: "weave", title: "Separate carts, one account", body: "Patient prescriptions and office-use orders stay in separate carts and records, under one login.", link: "Compare 503A and 503B", href: "#lanes" },
] as const;

const events = [
  { title: "Prescription signed", meta: "Just now", source: "Prescriber" },
  { title: "Routed to a licensed pharmacy", meta: "7 seconds ago", source: "ScriptLinkRx" },
  { title: "Tracking pushed to dashboard", meta: "1 minute ago", source: "Partner pharmacy" },
];

// The live site's five-step order journey.
const journey = [
  { tag: "Your clinic", title: "Spot the need", body: "A patient needs a custom formula, strength, or delivery method you can’t stock." },
  { tag: "Your clinic", title: "Submit in clicks", body: "Prescriber, patient, product — sent in under a minute. No paperwork, no faxes." },
  { tag: "Partner pharmacy", title: "The pharmacy compounds it", body: "Routed to a partner pharmacy licensed in the patient’s state." },
  { tag: "ScriptLinkRx", title: "Track every mile", body: "Live tracking pushed to your dashboard automatically." },
  { tag: "ScriptLinkRx", title: "Follow-up handled", body: "Delivery confirmations and refill reminders go out on their own." },
];

const specialties = [
  { icon: Syringe, title: "Hormone therapy", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { icon: Scale, title: "Weight management", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { icon: HeartPulse, title: "Sexual health", href: `${SITE}/blog#sexual-wellness` },
  { icon: Sparkles, title: "Hair and skin", href: `${SITE}/blog#skin-aesthetics` },
  { icon: Pill, title: "General health and wellness", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
  { icon: FlaskConical, title: "503A patient-specific prescriptions", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
  { icon: Building2, title: "503B office-use supply", href: `${SITE}/solutions/503b-office-use-ordering` },
];

const roles = [
  { icon: Stethoscope, tone: "ink", name: "Your prescriber", note: "Signs every prescription" },
  { icon: ClipboardCheck, tone: "green", name: "ScriptLinkRx", note: "Routes and tracks the order" },
  { icon: FlaskConical, tone: "blue", name: "Partner pharmacy", note: "Compounds and dispenses" },
  { icon: UserRound, tone: "red", name: "Your patient", note: "Receives the medication" },
];

const figures = [
  { value: `${partnerCount}`, label: "partner pharmacies in one catalog" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics ordering" },
];

const assurances = [
  { mark: "503A", label: "State-licensed pharmacies" },
  { mark: "503B", label: "FDA-registered outsourcing facilities" },
  { mark: "50", label: "States covered, plus DC" },
  { mark: "LegitScript", label: "Certified", href: "https://www.legitscript.com" },
];

const faqs = [
  { tag: "Platform", q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { tag: "Platform", q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { tag: "503A & 503B", q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { tag: "Coverage", q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { tag: "Ordering", q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { tag: "503A & 503B", q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
  { tag: "Ordering", q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
];

const footerGroups = [
  { label: "Platform", links: [{ label: "One catalog", href: "#platform" }, { label: "How it works", href: "#how-it-works" }, { label: "Coverage by state", href: "#coverage-map" }, { label: "View Catalog", href: "?view=sales-catalog" }] },
  { label: "Solutions", links: [
    { label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` },
    { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  ] },
  { label: "Specialties", links: specialties.slice(0, 5).map(item => ({ label: item.title, href: item.href })) },
  { label: "Company", links: [{ label: "About", href: `${SITE}/about` }, { label: "Blog", href: `${SITE}/blog` }, { label: "Request a demo", href: "?view=request-demo" }, { label: "Log in", href: "?view=login" }] },
];

const vars = (values: Record<string, string | number>) => values as CSSProperties;
const logoUrl = landingAsset("new_logo.svg");
const logo = vars({ "--logo": `url("${logoUrl}")` });

// A 10 × 10 dot-matrix figure. Each pattern gives every dot a shade from 0 (faint) to 3 (ink) and
// a delay, so the figure shimmers along its own shape.
type Pattern = (typeof pillars)[number]["pattern"];
const shade = (pattern: Pattern, x: number, y: number): [number, number] => {
  if (pattern === "diagonal") { const d = Math.abs(x + y - 9); return [d === 0 ? 3 : d === 1 ? 2 : x + y < 9 ? 0 : 1, x + y]; }
  if (pattern === "blocks") { const on = x % 5 > 0 && x % 5 < 4 && y % 5 > 0 && y % 5 < 4; return [on ? 3 : 1, Math.floor(x / 5) * 4 + Math.floor(y / 5) * 8]; }
  if (pattern === "rise") { const top = 3 + Math.round(Math.abs(4.5 - x) * .9); return [y >= top + 2 ? 3 : y >= top ? 2 : 1, 9 - y + Math.abs(4.5 - x)]; }
  const on = y === 4 || y === 6 || y === 8 || ((x === 1 || x === 5 || x === 8) && y >= 4); return [on ? 3 : y > 4 && (x + y) % 2 === 0 ? 2 : 1, x + (y % 3) * 3];
};
function Dots({ pattern }: { pattern: Pattern }) {
  return <span className="od-dots" aria-hidden="true">
    {Array.from({ length: 100 }, (_, index) => { const [level, delay] = shade(pattern, index % 10, Math.floor(index / 10)); return <i key={index} data-l={level} style={vars({ "--d": `${delay * -.16}s` })} />; })}
  </span>;
}

// The hero panel: a field of dots that forms one shape after another and leans toward the pointer.
function DotField({ onShape }: { onShape: (index: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const report = useRef(onShape);
  report.current = onShape;
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const image = new Image();
    let cols = 0, rows = 0, gap = 14, width = 0, height = 0;
    let masks: Float32Array[] = [];
    let current = new Float32Array(0);
    let shape = reduced ? 1 : 0, since = 0, frame = 0, visible = true;
    const pointer = { x: -9999, y: -9999 };
    const mapPaths = coverage.states.map(state => new Path2D(state.path));

    // Draw each shape small, one pixel per dot, and read how much ink lands on every dot.
    const build = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = box.width; height = box.height;
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      gap = width < 640 ? 10 : 14;
      cols = Math.ceil(width / gap); rows = Math.ceil(height / gap);
      const stamp = document.createElement("canvas");
      stamp.width = cols; stamp.height = rows;
      const ink = stamp.getContext("2d", { willReadFrequently: true });
      if (!ink) return;
      const read = () => { const data = ink.getImageData(0, 0, cols, rows).data; const mask = new Float32Array(cols * rows); for (let i = 0; i < mask.length; i++) mask[i] = data[i * 4 + 3] / 255; return mask; };
      const text = (value: string, size: number) => { ink.clearRect(0, 0, cols, rows); ink.fillStyle = "#fff"; ink.textAlign = "center"; ink.textBaseline = "middle"; ink.font = `700 ${size}px Geist Variable, Arial, sans-serif`; ink.fillText(value, cols / 2, rows / 2 + 1); return read(); };
      masks = shapes.map(item => {
        ink.setTransform(1, 0, 0, 1, 0, 0);
        if (item.key === "mark") {
          ink.clearRect(0, 0, cols, rows);
          if (!image.complete || !image.naturalWidth) return text("Rx", rows * .62);
          const h = rows * .5, w = h * (image.naturalWidth / image.naturalHeight);
          ink.drawImage(image, (cols - w) / 2, (rows - h) / 2, w, h);
          return read();
        }
        if (item.key === "map") {
          ink.clearRect(0, 0, cols, rows);
          const scale = Math.min(cols * .78 / 820, rows * .84 / 510);
          ink.setTransform(scale, 0, 0, scale, cols / 2 - (380 * scale), rows / 2 - (310 * scale));
          ink.fillStyle = "#fff";
          mapPaths.forEach(path => ink.fill(path));
          ink.setTransform(1, 0, 0, 1, 0, 0);
          return read();
        }
        if (item.key === "lanes") return text(cols > 60 ? "503A · 503B" : "503A·B", Math.min(rows * .44, cols * (cols > 60 ? .15 : .22)));
        return text(`${partnerCount}`, rows * .7);
      });
      if (current.length !== cols * rows) current = new Float32Array(masks[shape] ?? cols * rows);
    };

    const draw = (time: number) => {
      frame = 0;
      if (!masks.length) return;
      if (!since) since = time;
      if (!reduced && time - since > 4200) { shape = (shape + 1) % shapes.length; since = time; report.current(shape); }
      const target = masks[shape];
      context.clearRect(0, 0, width, height);
      const offsetX = (width - (cols - 1) * gap) / 2, offsetY = (height - (rows - 1) * gap) / 2;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        // Dots settle in a wave from the centre outward.
        const lag = Math.hypot(x - cols / 2, y - rows / 2) * 14;
        const ready = reduced ? 1 : Math.min(1, Math.max(0, (time - since - lag) / 700));
        current[i] += (target[i] - current[i]) * (reduced ? 1 : .05 + ready * .12) * ready;
        const px = offsetX + x * gap, py = offsetY + y * gap;
        const near = Math.max(0, 1 - Math.hypot(px - pointer.x, py - pointer.y) / 130);
        const drift = reduced ? 0 : (Math.sin(x * .45 + time * .0011) + Math.cos(y * .6 - time * .0009)) * .05;
        const value = Math.min(1, Math.max(0, current[i] + near * .55 + drift));
        context.globalAlpha = .13 + value * .87;
        context.beginPath();
        context.arc(px, py, (gap < 12 ? .8 : 1) + value * (gap * .27), 0, Math.PI * 2);
        context.fill();
      }
      if (!reduced && visible) frame = requestAnimationFrame(draw);
    };
    const start = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const resize = () => { build(); context.fillStyle = "#fff"; start(); };
    const move = (event: PointerEvent) => { const box = canvas.getBoundingClientRect(); pointer.x = event.clientX - box.left; pointer.y = event.clientY - box.top; };
    const leave = () => { pointer.x = pointer.y = -9999; };
    const watch = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (visible) start(); });
    image.onload = resize;
    image.src = logoUrl;
    resize();
    report.current(shape);
    watch.observe(canvas);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(frame); watch.disconnect(); window.removeEventListener("resize", resize); canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerleave", leave); };
  }, []);
  return <canvas ref={canvasRef} className="od-field" aria-hidden="true" />;
}

function Brand() {
  return <a className="od-brand" href="#hero" aria-label="ScriptLinkRx home"><i style={logo} /><span>ScriptLinkRx</span></a>;
}

type Props = { version: LandingVersion; onVersionChange: (version: LandingVersion) => void };

export function OnadotLanding({ version, onVersionChange }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [shape, setShape] = useState(0);
  const [tick, setTick] = useState(0);
  const [lane, setLane] = useState<"503A" | "503B">("503A");
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const risers = reduced ? [] : Array.from(root.querySelectorAll<HTMLElement>("[data-od-rise]"));
    const rise = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      (entry.target as HTMLElement).dataset.odRise = "in";
      rise.unobserve(entry.target);
    }), { rootMargin: "0px 0px -7% 0px" });
    risers.forEach(element => { element.dataset.odRise = "out"; rise.observe(element); });
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    // The mocks step through their sample events on a slow clock.
    const clock = reduced ? 0 : window.setInterval(() => setTick(value => value + 1), 2600);
    return () => { rise.disconnect(); risers.forEach(element => { element.dataset.odRise = ""; }); window.removeEventListener("scroll", onScroll, { capture: true }); window.clearInterval(clock); };
  }, []);

  const step = tick % journey.length;

  return <div className="od-root" ref={rootRef}>
    <header className="od-header" data-scrolled={scrolled} data-open={menuOpen}>
      <div className="od-header-row">
        <Brand />
        <nav className="od-nav" aria-label="Main navigation">{navigation.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <div className="od-account">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="od-chip od-wide" href="?view=login">Log in</a>
          <a className="od-chip od-wide" href="?view=request-demo">Request a demo</a>
          <button type="button" className="od-chip od-burger" aria-expanded={menuOpen} aria-controls="od-mobile-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? <X size={18} strokeWidth={1.7} /> : <Menu size={18} strokeWidth={1.7} />}
          </button>
        </div>
      </div>
      {menuOpen && <nav id="od-mobile-navigation" className="od-mobile-nav" aria-label="Mobile navigation" onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
        {navigation.map(link => <a key={link.href} href={link.href}>{link.label}<ArrowRight size={16} strokeWidth={1.6} /></a>)}
        <div><a className="od-button" href="?view=register">Get started</a><a className="od-chip" href="?view=request-demo">Request a demo</a><a className="od-chip" href="?view=login">Log in</a></div>
      </nav>}
    </header>

    <section id="hero" className="od-hero">
      <div className="od-hero-copy">
        <h1>All your compounding pharmacies, connected in one platform</h1>
        <p>Order from 503A and 503B compounding pharmacies licensed in all 50 states. Built for clinics, med spas and telehealth practices.</p>
        <div className="od-actions"><a className="od-button" href="?view=register">Get started</a><a className="od-chip od-chip-large" href="?view=request-demo">Request a demo</a></div>
      </div>
      <div className="od-panel">
        <DotField onShape={setShape} />
        <p className="od-panel-note" key={shape}><b>{shapes[shape].label}</b><span>{shapes[shape].note}</span></p>
        <ol className="od-panel-steps" aria-hidden="true">{shapes.map((item, index) => <li key={item.key} data-on={index === shape} />)}</ol>
        <a className="od-toast" href="#coverage-map"><i><MapPin size={16} strokeWidth={1.7} /></i><span>Now ordering in all 50 states</span><ArrowRight size={15} strokeWidth={1.6} /></a>
      </div>
    </section>

    <section className="od-logos" aria-label="Partner pharmacies">
      <p>Trusted by leading compounding pharmacies</p>
      <div><ul>{[0, 1].map(copy => partners.map(partner => <li key={`${copy}${partner.image}`} aria-hidden={copy === 1}><img src={landingAsset(partner.image)} alt={copy ? "" : partner.name} loading="lazy" decoding="async" /></li>))}</ul></div>
    </section>

    <section id="platform" className="od-wrap">
      <div className="od-card od-grid-card" data-od-rise>
        <h2 className="od-title">The compounding ordering platform. <span>Select the patient. ScriptLinkRx shows who can ship, at what price, and tracks it to the door.</span></h2>
        <div className="od-cells">
          {pillars.map(pillar => <article key={pillar.title}>
            <div><h3>{pillar.title}</h3><p>{pillar.body}</p><a className="od-link" href={pillar.href}>{pillar.link} <ArrowRight size={15} strokeWidth={1.6} /></a></div>
            <Dots pattern={pillar.pattern} />
          </article>)}
        </div>
      </div>
    </section>

    <section id="how-it-works" className="od-wrap od-stack">
      <h2 className="od-title" data-od-rise>Put one catalog to work across your practice. <span>With every order tracked.</span></h2>

      <article id="lanes" className="od-card od-feature" data-od-rise>
        <div className="od-media od-media-grey">
          <ul className="od-events">{events.map((event, index) => <li key={event.title} data-pos={(index - (tick % events.length) + events.length) % events.length}>
            <i /><p><b>{event.title}</b><span>{event.meta} <em>•</em> {event.source}</span></p>
          </li>)}</ul>
          <small>Sample events</small>
        </div>
        <div className="od-feature-copy">
          <h3>Order for one named patient</h3>
          <p>A licensed prescriber signs the prescription, a state-licensed 503A pharmacy fills it, and it ships to your clinic or straight to the patient.</p>
          <ul className="od-rows">
            <li><a href={`${SITE}/solutions/503a-compounding-pharmacy-ordering`}><FlaskConical size={17} strokeWidth={1.5} /><span>503A pharmacy ordering</span><ArrowRight size={16} strokeWidth={1.5} /></a></li>
            <li><a href={`${SITE}/solutions/med-spa-compounding-pharmacy`}><Sparkles size={17} strokeWidth={1.5} /><span>Ordering for med spas</span><ArrowRight size={16} strokeWidth={1.5} /></a></li>
            <li><a href={`${SITE}/solutions/telehealth-compounding-pharmacy`}><Stethoscope size={17} strokeWidth={1.5} /><span>Ordering for telehealth companies</span><ArrowRight size={16} strokeWidth={1.5} /></a></li>
          </ul>
        </div>
      </article>

      <article className="od-card od-feature od-feature-flip" data-od-rise>
        <div className="od-media od-media-green">
          <div className="od-tiles">
            <section>
              <header><ShieldCheck size={14} strokeWidth={1.7} /><b>Licensing</b><em>Checked</em></header>
              <p><small>Patient state</small><span>Texas</span></p>
              <p><small>Can ship</small><span>{texasCount} pharmacies</span></p>
              <p className="od-tile-box"><small>Catalog</small><span>Licensed products only</span></p>
            </section>
            <section>
              <header><PackageCheck size={14} strokeWidth={1.7} /><b>Order</b><em>{lane}</em></header>
              <p className="od-switch" role="group" aria-label="Order lane">{(["503A", "503B"] as const).map(id => <button key={id} type="button" aria-pressed={lane === id} onClick={() => setLane(id)}>{id}</button>)}</p>
              <p><small>Made for</small><span>{lane === "503A" ? "One named patient" : "In-office administration"}</span></p>
              <p><small>Filled by</small><span>{lane === "503A" ? "A state-licensed pharmacy" : "An FDA-registered facility"}</span></p>
            </section>
            <section>
              <header><Truck size={14} strokeWidth={1.7} /><b>Checkout and tracking</b><em>Live</em></header>
              <p className="od-tags"><span>Clinic-pay</span><span>Patient-pay</span><span>Tracking</span><span>Refill reminders</span></p>
            </section>
          </div>
        </div>
        <div className="od-feature-copy">
          <h3>Stock medications for in-office use</h3>
          <p>Enroll with an FDA-registered 503B facility and order office-use supply shipped to your practice. Separate cart, same account.</p>
          <ul className="od-rows">
            <li><a href={`${SITE}/solutions/503b-office-use-ordering`}><Building2 size={17} strokeWidth={1.5} /><span>503B office-use ordering</span><ArrowRight size={16} strokeWidth={1.5} /></a></li>
            <li><a href="?view=sales-catalog"><Pill size={17} strokeWidth={1.5} /><span>Browse the catalog</span><ArrowRight size={16} strokeWidth={1.5} /></a></li>
            <li><a href="#coverage-map"><MapPin size={17} strokeWidth={1.5} /><span>Check coverage by state</span><ArrowRight size={16} strokeWidth={1.5} /></a></li>
          </ul>
        </div>
      </article>

      <article className="od-card od-feature" data-od-rise>
        <div className="od-media od-media-blue">
          <ol className="od-flow">{journey.map((item, index) => <li key={item.title} data-on={index === step} data-done={index < step} style={vars({ "--i": index })}>
            {index === 0 && <em>Order</em>}<b>{item.title}</b><span>{item.body}</span>
          </li>)}</ol>
        </div>
        <div className="od-feature-copy">
          <h3>From the need to the follow-up</h3>
          <p>Five steps from the moment a patient needs a compounded medication to the refill reminder, with the pharmacy doing the compounding.</p>
          <ol className="od-rows od-rows-steps">{journey.map((item, index) => <li key={item.title} data-on={index === step}><button type="button" onClick={() => setTick(index)}><small>{`0${index + 1}`}</small><span>{item.title}</span><em>{item.tag}</em></button></li>)}</ol>
        </div>
      </article>
    </section>

    <section id="catalog" className="od-wrap">
      <div className="od-dusk" data-od-rise>
        <h2>What clinics order through ScriptLinkRx.</h2>
        <div className="od-screen" aria-hidden="true">
          <div><i /><i /><i /><b>Catalog</b></div>
          <ul>{Array.from({ length: 6 }, (_, index) => <li key={index}><span /><span /><em /></li>)}</ul>
        </div>
        <div className="od-list">
          <ul>{specialties.map(item => <li key={item.title}><a href={item.href}><item.icon size={17} strokeWidth={1.5} /><span>{item.title}</span></a></li>)}</ul>
          <a className="od-link" href="?view=sales-catalog">View the catalog <ArrowRight size={15} strokeWidth={1.6} /></a>
        </div>
      </div>
    </section>

    <section className="od-wrap">
      <div className="od-card od-invite" data-od-rise>
        <div>
          <p className="od-kicker">Walkthrough available</p>
          <h2>Request a demo and we will walk you through it</h2>
          <p>See the catalog, a patient-specific order and an office-use order from start to finish, then register online when you are ready.</p>
          <a className="od-button od-button-red" href="?view=request-demo">Request a demo</a>
        </div>
        <div>
          <p className="od-kicker od-kicker-ink">Who does what</p>
          <ul>{roles.map(role => <li key={role.name}><i data-tone={role.tone}><role.icon size={26} strokeWidth={1.4} /></i><b>{role.name}</b><span>{role.note}</span></li>)}</ul>
          <a className="od-serif-link" href="#faq">Read the questions…</a>
        </div>
      </div>
    </section>

    <section className="od-wrap">
      <div className="od-statement" data-od-rise>
        <p>How the network works</p>
        <blockquote>ScriptLinkRx does not compound or dispense medications. Every prescription is dispensed by an independently licensed pharmacy.</blockquote>
        <a href="#faq">Read the full answer <ArrowRight size={15} strokeWidth={1.6} /></a>
      </div>
      <ul className="od-figures">{figures.map(figure => <li key={figure.label} className="od-card" data-od-rise><b>{figure.value}</b><span>{figure.label}</span></li>)}</ul>

      <a className="od-guide" href={`${SITE}/blog/what-are-compounded-medications`} data-od-rise>
        <span className="od-book" aria-hidden="true"><i><b style={logo} /><em>What are compounded medications?</em></i></span>
        <span className="od-guide-copy"><small>Featured guide</small><b>What are compounded medications?</b><span>A guide for licensed healthcare providers on 503A and 503B compounding, when clinics prescribe compounded medications, and what the FDA does and does not review.</span><em className="od-link">Read the guide <ArrowRight size={15} strokeWidth={1.6} /></em></span>
      </a>

      <h2 className="od-title od-title-small" data-od-rise>Built on licensed partners. <span>Independently licensed pharmacies and FDA-registered facilities, each responsible for its own compliance.</span></h2>
      <ul className="od-assure">{assurances.map(item => <li key={item.mark} className="od-card" data-od-rise>{item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer"><b>{item.mark}</b><span>{item.label}</span></a> : <><b>{item.mark}</b><span>{item.label}</span></>}</li>)}</ul>
    </section>

    <div className="od-wrap od-coverage"><div className="od-card"><LandingCoverage /></div></div>

    <section id="faq" className="od-faq">
      <h2 data-od-rise>Common questions about <a href={`${SITE}/blog`}>compounding</a></h2>
      <div>{faqs.map(item => {
        const open = openFaq === item.q;
        return <article key={item.q} className="od-card" data-open={open} data-od-rise>
          <h3><button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : item.q)}><span>{item.q}</span><i><Plus size={16} strokeWidth={1.7} /></i></button></h3>
          {open && <p>{item.a}</p>}
          <footer><i style={logo} /><span>ScriptLinkRx</span><em>{item.tag}</em></footer>
        </article>;
      })}</div>
    </section>

    <section id="cta" className="od-cta">
      <h2 data-od-rise>Move your ordering into one platform</h2>
      <p>Request a demo for a walkthrough, or register online and start once your account is activated</p>
      <div className="od-actions"><a className="od-button" href="?view=request-demo">Request a demo</a><a className="od-chip od-chip-large" href="?view=register">Get started</a></div>
    </section>

    <footer id="footer" className="od-footer">
      <div className="od-card">
        <div className="od-footer-top">
          <a className="od-footer-mark" href="#hero" aria-label="ScriptLinkRx home"><i style={logo} /></a>
          {footerGroups.map(group => <div key={group.label}><h3>{group.label}</h3><ul>{group.links.map(link => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul></div>)}
        </div>
        <div className="od-footer-bottom">
          <p><span>© 2026 ScriptLinkRx</span><a href={`${SITE}/privacy-policy`}>Privacy policy</a><a href={`${SITE}/terms-and-services`}>Terms of service</a><a href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer">LegitScript certified</a></p>
          <p>ScriptLinkRx does not compound or dispense medications. Compounded medications are not FDA-approved. Logos and trademarks are the property of their respective owners.</p>
        </div>
      </div>
    </footer>
  </div>;
}
