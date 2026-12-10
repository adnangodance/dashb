import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Building2, Check, ChevronLeft, ChevronRight, Link2, MapPin, PenLine, Plus, Search, Send } from "lucide-react";
import { landingAsset } from "./assets";
import { LandingCoverage } from "./LandingInteractions";
import { type LandingVersion } from "./LandingVersions";
import { Clay, ClayShell, Head, SITE, carts, facts, faqs, features, logos, roles, specialties, startSteps, trust, type Tone } from "./ClayKit";
import "./LandingClay1.css";

// Version 40.1, "Bento grid": the Clay-style page rebuilt as a mosaic of rounded tiles. Ten
// sections: hero mosaic, logo wall, features bento, giant numerals, roles diagram, specialty cards,
// 503A/503B table, coverage frame, FAQ cards and two closing path tiles. Copy and facts come from
// ClayKit. Patients, orders and "Pharmacy A-E" in the sketches are fictional, and nothing loops.
const stages = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];
const STAGE_NOW = 2;
const letters: { letter: string; tone: Tone; ok: boolean }[] = [
  { letter: "A", tone: "matcha", ok: true }, { letter: "B", tone: "ube", ok: true }, { letter: "C", tone: "lemon", ok: false },
  { letter: "D", tone: "slushie", ok: true }, { letter: "E", tone: "dragonfruit", ok: false },
];

// What passes along each connector of the roles diagram (out = left to right, back = right to left).
const flows = [
  { out: "Signed order: prescriber, patient and product", back: "Status, tracking, refills and records" },
  { out: "The order, routed to a pharmacy licensed in the patient’s state", back: "Review, compounding and shipment updates" },
];

const compare: [string, string, string][] = [
  ["Order type", "Patient-specific prescription", "Office-use products"],
  ["For", "One named patient", "In-office care"],
  ["Filled by", "State-licensed 503A pharmacy", "FDA-registered 503B outsourcing facility"],
  ["Ships to", "Clinic or patient", "Your practice"],
  ["Before you order", "A licensed prescriber signs for an identified patient", "Enroll with that facility"],
  ["Cart and records", "Patient cart, with its own checkout and records", "Office cart, with its own checkout and records"],
];

const faqTones: Tone[] = ["matcha", "ube", "lemon", "slushie", "dragonfruit", "tangerine", "blueberry", "matcha"];
const faqColumns = [0, 1].map(column => faqs.map((item, index) => ({ ...item, index })).filter(item => item.index % 2 === column));
const paths = startSteps.slice(0, 2);

/* ---------- Tiny UI sketches inside the feature tiles (illustrative) ---------- */

function Sketch({ index }: { index: number }) {
  if (index === 0) return <div className="c1-sketch" aria-hidden="true">
    <p className="c1-sk-bar"><Search size={13} />Search 5,000+ products<em><MapPin size={11} />Ships to TX</em></p>
    <ul className="c1-sk-letters">{letters.map(item => <li key={item.letter} data-tone={item.tone} data-off={!item.ok}><b>{item.letter}</b><span>Pharmacy {item.letter}</span><small>{item.ok ? "Shown" : "Hidden"}</small></li>)}</ul>
    <p className="c1-sk-tag">Illustrative</p>
  </div>;
  if (index === 1) return <div className="c1-sketch" aria-hidden="true">
    <ul className="c1-sk-fields">{["Prescriber", "Example Patient", "Product"].map(field => <li key={field}><Check size={12} />{field}</li>)}</ul>
    <p className="c1-sk-send"><PenLine size={13} />Sign and send</p>
    <p className="c1-sk-tag">Illustrative</p>
  </div>;
  if (index === 2) return <div className="c1-sketch" aria-hidden="true">
    <div className="c1-sk-pay"><span data-on="true"><Building2 size={15} /><b>Clinic pays</b></span><span><Link2 size={15} /><b>Patient link</b></span></div>
    <p className="c1-sk-line"><span>Price</span><b>Shown before you order</b></p>
    <p className="c1-sk-tag">Illustrative</p>
  </div>;
  return <div className="c1-sketch" aria-hidden="true">
    <ol className="c1-sk-track">{stages.map((stage, position) => <li key={stage} data-on={position <= STAGE_NOW}><i>{position < STAGE_NOW && <Check size={10} />}</i>{stage}</li>)}</ol>
    <p className="c1-sk-line"><span>Order · Example Patient</span><b>Compounding</b></p>
    <p className="c1-sk-tag">Illustrative</p>
  </div>;
}

/* ---------- FAQ: two columns of independent accordion cards ---------- */

function FaqCards() {
  const [open, setOpen] = useState<number[]>([0]);
  const toggle = (index: number) => setOpen(current => current.includes(index) ? current.filter(item => item !== index) : [...current, index]);
  return <div className="c1-faq">{faqColumns.map((column, position) => <div key={position} className="c1-faq-col">
    {column.map(item => {
      const isOpen = open.includes(item.index);
      return <div key={item.q} className="c1-faq-card" data-tone={faqTones[item.index]} data-open={isOpen}>
        <h3><button type="button" id={`c1-faq-q-${item.index}`} aria-expanded={isOpen} aria-controls={`c1-faq-a-${item.index}`} onClick={() => toggle(item.index)}>
          <span className="c1-faq-num" aria-hidden="true">{`0${item.index + 1}`}</span><span>{item.q}</span><span className="c1-faq-icon" aria-hidden="true"><Plus size={16} /></span>
        </button></h3>
        <div id={`c1-faq-a-${item.index}`} role="region" aria-labelledby={`c1-faq-q-${item.index}`} hidden={!isOpen}><p>{item.a}</p></div>
      </div>;
    })}
  </div>)}</div>;
}

/* ---------- Page ---------- */

export function Clay1Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const fact = (index: number, wide = false) => <li className="c1-tile c1-fact" data-tone={facts[index].tone} data-wide={wide || undefined}><strong>{facts[index].value}</strong><span>{facts[index].label}</span></li>;

  return <ClayShell version={version} onVersionChange={onVersionChange}>
    <section id="hero" className="c1-hero" aria-labelledby="c1-hero-title">
      <div className="cla-container c1-hero-grid">
        <div className="c1-hero-copy">
          <p className="cla-eyebrow">Compounding orders, in one place</p>
          <h1 id="c1-hero-title">One login for every compounding order</h1>
          <p className="c1-lede">One catalog across licensed 503A pharmacies and FDA-registered 503B outsourcing facilities, filtered to your patient’s state, with e-prescribing, payment and tracking built in.</p>
          <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=register">Get started</a><a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a></div>
          <p className="c1-hero-alt">or <a href="?view=sales-catalog">browse the catalog <ArrowRight size={14} aria-hidden="true" /></a></p>
        </div>
        <ul className="c1-mosaic">
          {fact(0)}
          <li className="c1-tile c1-order" data-tone="ube"><div role="img" aria-label="Illustrative order card: a fictional patient order from Pharmacy B, currently at the compounding stage">
            <p className="c1-order-head"><Send size={14} />Order · Example Patient<em>503A</em></p>
            <dl><div><dt>Product</dt><dd>Testosterone Cypionate</dd></div><div><dt>From</dt><dd>Pharmacy B</dd></div><div><dt>Ships to</dt><dd>Patient’s home</dd></div><div><dt>Price</dt><dd>In view</dd></div></dl>
            <ol className="c1-order-track">{stages.map((stage, position) => <li key={stage} data-on={position <= STAGE_NOW}><i />{stage}</li>)}</ol>
            <p className="c1-sk-tag">Illustrative · fictional order</p>
          </div></li>
          <li className="c1-tile c1-shapes" data-tone="slushie" aria-hidden="true">
            <Clay kind="ball" tone="lemon" size={58} at={{ left: "14%", top: "14%" }} />
            <Clay kind="capsule" tone="dragonfruit" size={22} at={{ right: "10%", bottom: "20%" }} r={-24} />
            <Clay kind="ring" tone="ube" size={40} at={{ left: "12%", bottom: "8%" }} />
          </li>
          {fact(3)}
          {fact(2)}
          {fact(1, true)}
          <li className="c1-tile c1-nofax" data-tone="tangerine"><Clay kind="cube" tone="tangerine" size={30} at={{ right: "12%", top: "14%" }} r={14} /><strong>No fax</strong><span>Sent in under a minute</span></li>
          <li className="c1-tile c1-legit"><img src={landingAsset("legit_script_certified.png")} alt="" loading="lazy" /><span>LegitScript certified</span></li>
        </ul>
      </div>
    </section>

    <section id="partners" className="cla-section c1-wall-band" aria-labelledby="c1-wall-title">
      <div className="cla-container">
        <div className="c1-wall-head">
          <div><p className="cla-eyebrow">The network</p><h2 id="c1-wall-title">Filled by independently licensed partner pharmacies.</h2></div>
          <p>Ordered by <strong>1,250+ clinics</strong>. Each partner reviews every prescription and is responsible for its own compliance.</p>
        </div>
        <ul className="c1-wall">{logos.map(item => <li key={item.name} className="c1-tile"><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
        <p className="cla-fine">Selected network partners. Logos and trademarks belong to their respective owners.</p>
      </div>
    </section>

    <section id="product" className="cla-section" aria-labelledby="c1-product-title">
      <div className="cla-container">
        <Head id="c1-product-title" eyebrow="The platform" title="Four tiles," span="one order workflow.">Search, send, pay and track any compounding order, for clinics, med spas, men’s health practices and telehealth companies.</Head>
        <div className="c1-bento">{features.map((feature, position) => <article key={feature.pill} className="c1-tile c1-feature" data-tone={feature.tone} data-wide={position === 0 || position === 3 || undefined} aria-labelledby={`c1-feature-${position}`}>
          <div className="c1-feature-copy">
            <p className="c1-pill">{`0${position + 1}`} · {feature.pill}</p>
            <h3 id={`c1-feature-${position}`}>{feature.title} <span>{feature.span}</span></h3>
            <p>{feature.text}</p>
            <a className="cla-link" href={feature.link.href}>{feature.link.label} <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
          <Sketch index={position} />
        </article>)}</div>
      </div>
    </section>

    <section id="network" className="cla-section" aria-labelledby="c1-nums-title">
      <div className="cla-container">
        <Head id="c1-nums-title" eyebrow="In numbers" title="A wide network," span="behind one login." center />
        <ul className="c1-nums">{facts.map((item, position) => <li key={item.label} data-tone={item.tone}>
          <Clay kind={item.kind} tone={item.tone} size={item.kind === "capsule" ? 64 : 150} at={position % 2 ? { right: "8%", bottom: "14%" } : { right: "10%", top: "12%" }} r={item.kind === "capsule" ? -22 : 12} />
          <strong>{item.value}</strong><span>{item.label}</span>
        </li>)}</ul>
      </div>
    </section>

    <section id="roles" className="cla-section" aria-labelledby="c1-roles-title">
      <div className="cla-container">
        <Head id="c1-roles-title" eyebrow="Who does what" title="Three parties," span="and what passes between them.">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications, and it does not prescribe.</Head>
        <div className="c1-diagram">{roles.map((role, position) => <div key={role.title} className="c1-diagram-part">
          <article className="c1-tile c1-node" data-tone={role.tone} data-us={!role.icon || undefined}>
            <span className="c1-node-icon">{role.icon ? <role.icon size={22} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" />}</span>
            <h3>{role.title}</h3>
            <p>{role.text}</p>
            <ul>{role.points.map(point => <li key={point}><Check size={14} aria-hidden="true" />{point}</li>)}</ul>
          </article>
          {position < flows.length && <div className="c1-flow">
            <p data-dir="out"><span>{flows[position].out}</span><i aria-hidden="true"><Wave /><ChevronRight className="c1-h" size={16} /><ArrowDown className="c1-v" size={16} /></i></p>
            <p data-dir="back"><i aria-hidden="true"><ChevronLeft className="c1-h" size={16} /><Wave /><ArrowUp className="c1-v" size={16} /></i><span>{flows[position].back}</span></p>
          </div>}
        </div>)}</div>
      </div>
    </section>

    <section id="specialties" className="cla-section" aria-labelledby="c1-spec-title">
      <div className="cla-container">
        <Head id="c1-spec-title" eyebrow="Specialties" title="Five specialties," span="one catalog." center>Compounded medication ordering for a wide range of practices.</Head>
        <ul className="c1-specs">{specialties.map(item => <li key={item.title} className="c1-tile c1-spec" data-tone={item.tone}>
          <img src={landingAsset(item.image)} alt="" loading="lazy" />
          <div><h3>{item.title}</h3><p>{item.text}</p><a className="cla-link" href={item.href} aria-label={`Read the ${item.title} guide`}>Read the guide <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        </li>)}</ul>
        <p className="cla-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
      </div>
    </section>

    <section id="sourcing" className="cla-section" aria-labelledby="c1-table-title">
      <div className="cla-container">
        <Head id="c1-table-title" eyebrow="503A & 503B" title="Two kinds of order," span="compared line by line.">One account runs both, in separate carts and records.</Head>
        <div className="c1-table-wrap">
          <table className="c1-table">
            <caption className="cla-sr">503A patient orders compared with 503B office-use orders</caption>
            <thead><tr><td />{carts.map(cart => <th key={cart.code} scope="col" data-tone={cart.tone}><b>{cart.code}</b><span><cart.icon size={13} aria-hidden="true" />{cart.tag}</span></th>)}</tr></thead>
            <tbody>
              {compare.map(([label, a, b]) => <tr key={label}><th scope="row">{label}</th><td data-tone={carts[0].tone}>{a}</td><td data-tone={carts[1].tone}>{b}</td></tr>)}
              <tr><th scope="row">Guide</th>{carts.map(cart => <td key={cart.code} data-tone={cart.tone}><a className="cla-link" href={cart.href}>{cart.link} <ArrowUpRight size={14} aria-hidden="true" /></a></td>)}</tr>
            </tbody>
          </table>
        </div>
        <ul className="cla-ticks c1-table-notes">
          <li><Check size={15} aria-hidden="true" />503B office-use products, after you enroll with that facility</li>
          <li><Check size={15} aria-hidden="true" />Controlled substances for prescribers with a DEA registration</li>
        </ul>
      </div>
    </section>

    <section id="coverage" className="cla-section" aria-labelledby="c1-coverage-title">
      <div className="cla-container">
        <Head id="c1-coverage-title" eyebrow="Coverage" title="Pick a state," span="see who is licensed there.">Partner pharmacies hold licenses in all 50 states and DC. Select a state to see how many partners are licensed there.</Head>
        <div className="c1-cover">
          <div className="cla-coverage"><LandingCoverage /></div>
          <ul className="c1-cover-side">
            <li className="c1-tile" data-tone="matcha"><Clay kind="ring" tone="matcha" size={54} at={{ right: "8%", top: "10%" }} /><strong>50 + DC</strong><p>Partner pharmacies hold licenses across all 50 states and DC.</p></li>
            <li className="c1-tile" data-tone="ube"><Clay kind="capsule" tone="ube" size={22} at={{ right: "8%", top: "14%" }} r={-24} /><strong>17</strong><p>Partner pharmacies behind one login.</p><a className="cla-link" href={`${SITE}/pharmacies`}>Partner pharmacies <ArrowUpRight size={14} aria-hidden="true" /></a></li>
            <li className="c1-tile" data-tone="slushie"><MapPin size={20} aria-hidden="true" /><strong>{trust[1].title}</strong><p>{trust[1].text}</p></li>
          </ul>
        </div>
        <p className="cla-fine">The map reads a saved snapshot of the pharmacy directory. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="faq" className="cla-section" aria-labelledby="c1-faq-title">
      <div className="cla-container">
        <Head id="c1-faq-title" eyebrow="FAQ" title="Eight questions," span="eight short cards.">More in the <a className="c1-inline" href={`${SITE}/blog`}>guides for clinics</a>, or ask us at <a className="c1-inline" href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</Head>
        <FaqCards />
      </div>
    </section>

    <section id="cta" className="cla-section" aria-labelledby="c1-cta-title">
      <div className="cla-container">
        <Head id="c1-cta-title" eyebrow="Getting started" title="Two ways in." span="Pick the one that fits today." center />
        <div className="c1-paths">{paths.map((item, position) => <article key={item.tag} className="c1-tile c1-path" data-tone={item.tone} aria-labelledby={`c1-path-${position}`}>
          <Clay kind={item.kind} tone={item.tone} size={item.kind === "capsule" ? 44 : 110} at={{ right: "7%", top: "10%" }} r={item.kind === "capsule" ? -26 : 0} />
          <p className="c1-pill">Path {position + 1} · {item.tag}</p>
          <h3 id={`c1-path-${position}`}>{item.title}</h3>
          <p>{item.text}</p>
          <a className={`cla-btn ${position ? "cla-btn-ink" : "cla-btn-light"}`} href={item.href}>{item.cta}<ArrowRight size={16} aria-hidden="true" /></a>
        </article>)}</div>
        <p className="c1-paths-foot">Ordering opens once your account is activated. Want to look around first? <a className="c1-inline" href="?view=sales-catalog">View the catalog</a>.</p>
      </div>
    </section>
  </ClayShell>;
}

// The drawn connector line; it stretches with its column, so the stroke is kept unscaled.
function Wave() {
  return <svg className="c1-h" viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M0 6Q12.5 0 25 6T50 6T75 6T100 6" fill="none" vectorEffect="non-scaling-stroke" /></svg>;
}
