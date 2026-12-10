import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { landingAsset } from "./assets";
import { type LandingVersion } from "./LandingVersions";
import { Clay, ClayShell, Head, SITE, carts, facts, faqs, features, roles, specialties, useOnScreen, type Tone } from "./ClayKit";
import "./LandingClay4.css";

// Version 40.4, "Editorial": the Clay-style page set as a magazine long-read. Big type, hairlines,
// margin notes and very few boxes; the fruit tones appear as highlighter marks, numerals and one
// full-bleed band instead of cards. Copy and facts follow ClayKit.tsx. There are no mock-ups here,
// so nothing is fictional: every line is a platform fact or a link.

const nav = [
  { label: "Chapters", href: "#product" },
  { label: "Who does what", href: "#roles" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Specialties", href: "#specialties" },
  { label: "FAQ", href: "#faq" },
];

const masthead = ["The long read", "Compounded medication ordering", "Clinics · Med spas · Men’s health · Telehealth"];

// The manifesto is one paragraph; a tone marks the phrase as a highlighter stroke.
const manifesto: { text: string; tone?: Tone }[] = [
  { text: "ScriptLinkRx puts " }, { text: "17 partner pharmacies", tone: "matcha" }, { text: " and " }, { text: "5,000+ SKUs", tone: "ube" },
  { text: " behind one login. Pick the patient, and the catalog shows only products from pharmacies " }, { text: "licensed to ship to that state", tone: "slushie" },
  { text: ". Build the order, have the prescriber sign it, and send it " }, { text: "in under a minute, with no fax", tone: "lemon" },
  { text: ". Let " }, { text: "the clinic or the patient pay", tone: "tangerine" }, { text: ", then follow the order " }, { text: "from pharmacy review to the door", tone: "dragonfruit" }, { text: "." },
];

const chapterWords = ["One", "Two", "Three", "Four"];

// Dictionary entries for the two kinds of order. Senses restate the FAQ answer in the kit.
const glossary = [
  { ...carts[0], kind: "patient-specific order", senses: ["A prescription compounded by a state-licensed pharmacy for one named patient.", "Signed by a licensed prescriber and shipped to the clinic or to the patient."], usage: "Goes in the patient cart." },
  { ...carts[1], kind: "office-use order", senses: ["Medication compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration.", "Open to a clinic after it enrolls with that facility."], usage: "Goes in the office cart." },
];

const notes: { label: string; tone: Tone; title: string; text: string }[] = [
  { label: "FDA approval", tone: "tangerine", title: "Compounded medications are not FDA-approved.", text: "The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. Prescribing decisions rest with the treating provider under federal and state law." },
  { label: "GLP-1", tone: "matcha", title: "Patient-specific GLP-1 prescriptions, only where lawful.", text: "Semaglutide and tirzepatide are off the FDA drug shortage list. A 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug: a licensed prescriber determines and documents a change that produces a significant difference for that named patient. 503B outsourcing facilities cannot compound either from bulk for office use, and each pharmacy reviews every prescription before dispensing." },
  { label: "Controlled substances", tone: "ube", title: "Controlled substances need a DEA registration.", text: "The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software. The order page names the pharmacy to send it to." },
];

// The three questions answered in the notes above are left out here, so nothing is said twice.
const inNotes = /GLP-1|controlled substances|FDA-approved/;
const questions = faqs.filter(item => !inNotes.test(item.q)).map(item => {
  const cut = item.a.indexOf(". ") + 1;
  const long = item.a.length > 340 && cut > 0;
  return { q: item.q, lead: long ? item.a.slice(0, cut) : item.a, rest: long ? item.a.slice(cut + 1) : "" };
});

/* ---------- Specialty index: a text list; hover or focus swaps the picture beside it ---------- */

function SpecialtyIndex() {
  const [active, setActive] = useState(0);
  return <section id="specialties" className="cla-section" aria-labelledby="c4-spec-title">
    <div className="cla-container">
      <Head id="c4-spec-title" eyebrow="Index" title="Five specialties," span="one catalog.">Compounded medication ordering for a wide range of practices. Each entry links to its guide.</Head>
      <div className="c4-index">
        <ol>{specialties.map((item, position) => <li key={item.title} data-tone={item.tone} data-on={position === active}>
          <a href={item.href} onMouseEnter={() => setActive(position)} onFocus={() => setActive(position)}>
            <span className="c4-index-num" aria-hidden="true">{`0${position + 1}`}</span>
            <span className="c4-index-copy"><strong>{item.title}</strong><span>{item.text}</span></span>
            <img className="c4-index-thumb" src={landingAsset(item.image)} alt="" loading="lazy" />
            <ArrowUpRight className="c4-index-arrow" size={22} aria-hidden="true" />
          </a>
        </li>)}</ol>
        {/* Decoration: the list already names every specialty, so the picture frame is hidden from assistive tech. */}
        <figure className="c4-index-plate" data-tone={specialties[active].tone} aria-hidden="true">
          {specialties.map((item, position) => <img key={item.image} src={landingAsset(item.image)} alt="" loading="lazy" data-on={position === active} />)}
          <figcaption><span>{`Plate 0${active + 1}`}</span>{specialties[active].title}</figcaption>
        </figure>
      </div>
      <p className="cla-fine">Product availability varies by pharmacy, state and prescribing requirements. Compounded medications are not FDA-approved.</p>
    </div>
  </section>;
}

/* ---------- Closing note: the underline is drawn once, when the note first scrolls into view ---------- */

function ClosingNote() {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.4);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => { if (onScreen) setDrawn(true); }, [onScreen]);
  return <section id="cta" className="cla-section c4-closing" aria-labelledby="c4-closing-title">
    <div ref={ref} className="cla-container c4-closing-note">
      <Clay kind="capsule" tone="dragonfruit" size={30} at={{ right: "4%", top: "0" }} r={-22} bob />
      <p className="cla-eyebrow">A closing note</p>
      <h2 id="c4-closing-title">Start with the practice you <span className="c4-underline" data-on={drawn}>already run.<svg viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true"><path d="M4 13c38-9 80-10 121-6 52 5 78 11 110 6 22-3 40-7 61-4" pathLength={1} /></svg></span></h2>
      <p className="c4-closing-text">Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once your account is activated.</p>
      <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=register">Get started</a><a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a></div>
      <p className="c4-closing-sign">Questions first? Write to <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>, or <a href="?view=sales-catalog">read the catalog</a> before you decide.</p>
    </div>
  </section>;
}

/* ---------- Page ---------- */

export function Clay4Landing({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  return <ClayShell version={version} onVersionChange={onVersionChange} nav={nav}>
    {/* 1. Hero: a statement headline with a narrow side-note column */}
    <section id="hero" className="c4-hero" aria-labelledby="c4-hero-title">
      <div className="cla-container">
        <p className="c4-masthead">{masthead.map(item => <span key={item}>{item}</span>)}</p>
        <div className="c4-hero-grid">
          <div className="c4-hero-main">
            <h1 id="c4-hero-title">Every compounding order, in <em>one place.</em></h1>
            <p className="c4-lede">One catalog across licensed 503A pharmacies and FDA-registered 503B outsourcing facilities, filtered to your patient’s state, with e-prescribing, payment and tracking built in.</p>
            <div className="cla-actions"><a className="cla-btn cla-btn-ink" href="?view=register">Get started</a><a className="cla-btn cla-btn-light" href="?view=request-demo">Book a demo</a></div>
          </div>
          <aside className="c4-sidenote" aria-label="Side note">
            <Clay kind="capsule" tone="ube" size={26} at={{ right: "0", top: "-8px" }} r={-24} bob />
            <p className="cla-eyebrow">Side note</p>
            <p>ScriptLinkRx is not a pharmacy and not a prescriber. Every order is filled by an independently licensed pharmacy or outsourcing facility.</p>
            <dl>{facts.map(item => <div key={item.label}><dt>{item.value}</dt><dd>{item.label}</dd></div>)}</dl>
            <a className="cla-link" href="?view=sales-catalog">Browse the catalog <ArrowRight size={15} aria-hidden="true" /></a>
          </aside>
        </div>
      </div>
    </section>

    {/* 2. Manifesto: one large paragraph, highlighter marks in the tone colours */}
    <section id="manifesto" className="cla-section" aria-labelledby="c4-manifesto-title">
      <div className="cla-container c4-manifesto">
        <h2 id="c4-manifesto-title" className="cla-eyebrow">The premise</h2>
        <p className="c4-manifesto-text">{manifesto.map((part, position) => part.tone ? <mark key={position} data-tone={part.tone}>{part.text}</mark> : part.text)}</p>
        {/* The shell's banner and footer link to #coverage; this footnote is where coverage is stated. */}
        <p id="coverage" className="c4-footnote"><sup>*</sup><span><strong>On coverage.</strong> Partner pharmacies hold licenses across all 50 states and DC. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state.</span></p>
      </div>
    </section>

    {/* 3. Chapters: the four features as numbered rows */}
    <section id="product" className="cla-section" aria-labelledby="c4-chapters-title">
      <div className="cla-container">
        <Head id="c4-chapters-title" eyebrow="In four chapters" title="Search, send, pay and track" span="any compounding order.">One workflow from the first search to the patient’s door, for clinics, med spas, men’s health practices and telehealth companies.</Head>
        <ol className="c4-chapters">{features.map((feature, position) => <li key={feature.pill} data-tone={feature.tone}>
          <span className="c4-chapter-num" aria-hidden="true">{`0${position + 1}`}</span>
          <div className="c4-chapter-title">
            <p className="cla-eyebrow">Chapter {chapterWords[position]} · {feature.pill}</p>
            <h3>{feature.title} <span>{feature.span}</span></h3>
          </div>
          <div className="c4-chapter-body">
            <p>{feature.text}</p>
            <a className="cla-link" href={feature.link.href}>{feature.link.label} <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
        </li>)}</ol>
      </div>
    </section>

    {/* 4. Statement band: full-bleed colour, the platform's own position (not a quotation) */}
    <section id="statement" className="c4-band" aria-labelledby="c4-band-title">
      <div className="cla-container">
        <Clay kind="ring" tone="lemon" size={92} at={{ right: "2%", top: "-34px" }} r={12} bob />
        <p className="cla-eyebrow">For the record</p>
        <h2 id="c4-band-title">Not a pharmacy. <span>Not a prescriber.</span></h2>
        <p className="c4-band-text">ScriptLinkRx is the platform between them. It does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
      </div>
    </section>

    {/* 5. Roles ledger: who does what, as a three-column table */}
    <section id="roles" className="cla-section" aria-labelledby="c4-roles-title">
      <div className="cla-container">
        <Head id="c4-roles-title" eyebrow="The ledger" title="Who does what," span="line by line.">Three parties appear on every order. Read across a line to see what each one does.</Head>
        <table className="c4-ledger">
          <caption className="cla-sr">What the practice, ScriptLinkRx and the partner pharmacies each do on an order</caption>
          <thead><tr><td />{roles.map(role => <th key={role.title} scope="col" data-tone={role.tone}><i aria-hidden="true" />{role.title}</th>)}</tr></thead>
          <tbody>
            <tr><th scope="row">Role</th>{roles.map(role => <td key={role.title} data-col={role.title}>{role.text}</td>)}</tr>
            {[0, 1, 2].map(line => <tr key={line}><th scope="row">{`Line 0${line + 1}`}</th>{roles.map(role => <td key={role.title} data-col={role.title}>{role.points[line]}</td>)}</tr>)}
          </tbody>
        </table>
        <p className="cla-fine">Partner pharmacies are independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.</p>
      </div>
    </section>

    {/* 6. Glossary: 503A and 503B as dictionary entries */}
    <section id="sourcing" className="cla-section" aria-labelledby="c4-glossary-title">
      <div className="cla-container">
        <Head id="c4-glossary-title" eyebrow="Glossary" title="Two terms" span="worth knowing.">One account runs both, in separate carts, checkouts and records.</Head>
        <div className="c4-glossary">{glossary.map(entry => <article key={entry.code} data-tone={entry.tone} aria-labelledby={`c4-term-${entry.code}`}>
          <h3 id={`c4-term-${entry.code}`}>{entry.code}</h3>
          <p className="c4-term-kind"><em>noun</em> · {entry.kind}</p>
          <ol>{entry.senses.map(sense => <li key={sense}>{sense}</li>)}</ol>
          <dl>{entry.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
          <p className="c4-term-usage"><em>Usage.</em> {entry.usage}</p>
          <p className="c4-term-see"><em>See also</em> <a className="cla-link" href={entry.href}>{entry.link} <ArrowUpRight size={15} aria-hidden="true" /></a></p>
        </article>)}</div>
      </div>
    </section>

    {/* 7. Specialty index */}
    <SpecialtyIndex />

    {/* 8. Notes for prescribers: margin labels beside readable notes */}
    <section id="notes" className="cla-section" aria-labelledby="c4-notes-title">
      <div className="cla-container c4-notes">
        <div className="c4-notes-head">
          <Head id="c4-notes-title" eyebrow="Notes for prescribers" title="Three things" span="to read before you order." />
          <p className="c4-certified"><img src={landingAsset("legit_script_certified.png")} alt="" loading="lazy" /><span>ScriptLinkRx is LegitScript certified. Its <a href={`${SITE}/blog`}>guides for clinics</a> are educational, not medical advice.</span></p>
        </div>
        <ol className="c4-notes-list">{notes.map((note, position) => <li key={note.label} data-tone={note.tone}>
          <p className="c4-note-margin"><sup>{position + 1}</sup>{note.label}</p>
          <div><h3>{note.title}</h3><p>{note.text}</p></div>
        </li>)}</ol>
      </div>
    </section>

    {/* 9. FAQ: open questions and answers in two columns; only the long answers fold */}
    <section id="faq" className="cla-section" aria-labelledby="c4-faq-title">
      <div className="cla-container">
        <Head id="c4-faq-title" eyebrow="Questions & answers" title="Fair questions." span="Straight answers.">GLP-1 prescriptions, controlled substances and FDA approval are covered in the <a className="c4-inline" href="#notes">notes for prescribers</a>.</Head>
        <dl className="c4-qa">{questions.map((item, position) => <div key={item.q}>
          <dt><span aria-hidden="true">Q{position + 1}</span>{item.q}</dt>
          <dd>
            <p>{item.lead}</p>
            {item.rest && <details><summary><Plus size={15} aria-hidden="true" />Read the full answer<span className="cla-sr"> to: {item.q}</span></summary><p>{item.rest}</p></details>}
          </dd>
        </div>)}</dl>
      </div>
    </section>

    {/* 10. Closing note */}
    <ClosingNote />
  </ClayShell>;
}
