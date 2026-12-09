import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { ArrowRight, ArrowUpRight, Building2, Check, ClipboardList, CreditCard, FileCheck2, FolderLock, Link2, MapPin, Menu, Minus, PenLine, Plus, RefreshCw, Search, ShieldCheck, Stethoscope, Truck, UserRound, X } from "lucide-react";
import "@fontsource-variable/archivo";
import { landingAsset } from "./assets";
import { VersionMenu, type LandingVersion } from "./LandingVersions";
import coverage from "./coverage-map.json";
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
import "./LandingBolt.css";

// Laid out after bolt.new as read on 8 December 2026: a near-black #111114 page, a hero card with a
// hairline edge that fades out, a glowing horizon over a 12px dot grid, a question as the headline
// above one large prompt box (24px radius, #3c3c41 edge lit blue from the top-left) with suggestion
// chips and "or start from" pills under it, a muted logo strip, semibold two-tone headlines with one
// glowing phrase, and an "Everything you need. Built in." bento of #1e1e21 tiles. Here the prompt box
// is a working pharmacy finder. It reads the saved pharmacy-directory snapshot (coverage-map.json, the
// file LandingCoverage reads) for per-state counts only: never pharmacy names, never a network total.
// The coverage map further down shares the same selection, so a state picked in either place lights
// up in both. Archivo stands in for Schibsted Grotesk. Copy and facts follow RampLanding.tsx.
const SITE = "https://scriptlinkrx.com";

const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek", image: springCreek }, { name: "National Health RX", image: national },
];

const navigation = [
  { label: "Product", href: "#product" },
  { label: "Built in", href: "#built-in" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

const specialties = ["Hormone therapy", "Weight management", "Sexual health", "Hair & skin", "General wellness"];

const roles: { icon: ReactNode; title: string; text: string; items: string[]; us?: boolean }[] = [
  { icon: <Stethoscope size={18} />, title: "Your practice", text: "Makes the clinical decision. A licensed prescriber signs every prescription for an identified patient.", items: ["Selects patient and product", "Prescribes and signs", "Chooses clinic-pay or patient-pay"] },
  { icon: <img src={landingAsset("new_logo.svg")} width="20" height="16" alt="" />, title: "ScriptLinkRx", text: "Connects the two. One catalog, one order workflow and one place to track, pay and keep records.", items: ["Filters the catalog by patient state", "Routes the order to the pharmacy", "Shows status, tracking and refills"], us: true },
  { icon: <ShieldCheck size={18} />, title: "Partner pharmacies", text: "Independently licensed 503A pharmacies and FDA-registered 503B facilities, each responsible for its own compliance.", items: ["Review every prescription", "Compound and dispense", "Ship to the clinic or the patient"] },
];

const guides = [
  { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` },
  { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` },
  { label: "Hormone therapy", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { label: "Weight management", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
];

const kinds = [
  { tag: "503A", title: "For your patients", text: "Patient-specific prescriptions, compounded by a state-licensed pharmacy for one named patient.", rows: [["For", "One named patient"], ["Filled by", "State-licensed 503A pharmacy"], ["Ships to", "Clinic or patient"], ["Cart", "Patient cart"]], link: "503A ordering guide", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering`, icon: <UserRound size={16} aria-hidden="true" /> },
  { tag: "503B", title: "For your practice", text: "Office-use medications, compounded in batches by an FDA-registered outsourcing facility, once the clinic enrolls with it.", rows: [["For", "In-office administration"], ["Filled by", "FDA-registered 503B facility"], ["Ships to", "Your practice"], ["Cart", "Office cart"]], link: "503B office-use guide", href: `${SITE}/solutions/503b-office-use-ordering`, icon: <Building2 size={16} aria-hidden="true" /> },
];

const steps = [
  { title: "Book a demo", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", cta: "Book a demo", href: "?view=request-demo" },
  { title: "Register your practice", text: "Register online and complete onboarding with your business and prescriber details.", cta: "Get started", href: "?view=register" },
  { title: "Place your first order", text: "Ordering opens once your account is activated. Patient prescriptions and office-use orders, one login.", cta: "View the catalog", href: "?view=sales-catalog" },
];

const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
  { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
];

const footerGroups = [
  { label: "Platform", links: [{ label: "Pharmacy finder", href: "#hero" }, { label: "Built in", href: "#built-in" }, { label: "503A & 503B", href: "#sourcing" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "Who does what", href: "#roles" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];

/* ---------- Directory snapshot: per-state counts only ---------- */

type Place = { id: string; name: string; count: number; path: string };
const places: Place[] = coverage.states.filter(state => state.id)
  .map(state => ({ id: state.id, name: state.name, count: state.partners.length, path: state.path }))
  .sort((a, b) => a.name.localeCompare(b.name));
const placeById: Record<string, Place> = Object.fromEntries(places.map(place => [place.id, place]));
const pins: Record<string, string> = Object.fromEntries(coverage.markers.map(marker => [marker.id, marker.transform]));
const LOW = Math.min(...places.map(place => place.count));
const HIGH = Math.max(...places.map(place => place.count));
const level = (count: number) => count <= 8 ? 1 : count <= 11 ? 2 : count <= 13 ? 3 : count <= 15 ? 4 : 5;
const legend = [`${LOW}–8`, "9–11", "12–13", "14–15", HIGH > 16 ? `16–${HIGH}` : "16"];
const plural = (count: number) => `${count} partner ${count === 1 ? "pharmacy" : "pharmacies"}`;
const suggestions = ["TX", "FL", "CA", "NY", "AZ", "PA"].map(id => placeById[id]).filter(Boolean);
const samples = ["Texas", "Florida", "New York", "Arizona", "Pennsylvania"];

const clean = (text: string) => text.trim().toLowerCase().replace(/\s+/g, " ").replace(/\.$/, "");
function matches(query: string) {
  const q = clean(query);
  if (!q) return places;
  const first = places.filter(place => place.id.toLowerCase() === q || place.name.toLowerCase().startsWith(q));
  return [...first, ...places.filter(place => !first.includes(place) && place.name.toLowerCase().includes(q))];
}
function resolve(query: string) {
  const q = clean(query);
  if (!q) return undefined;
  const exact = places.find(place => place.id.toLowerCase() === q || place.name.toLowerCase() === q);
  const found = matches(query);
  return exact ?? (found.length === 1 ? found[0] : undefined);
}
// Bounding box of an M/L/Z path, used to frame one state on its own.
function bounds(path: string) {
  const n = (path.match(/-?\d+(?:\.\d+)?(?:e-?\d+)?/gi) ?? []).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 1 < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]); }
  return [x0, y0, x1 - x0, y1 - y0] as const;
}

/* ---------- Hooks ---------- */

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

// True while the element is on screen and the tab is visible; timers and loops wait for it.
function useOnScreen<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let visible = false;
    const update = () => setActive(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, [threshold]);
  return [ref, active] as const;
}

/* ---------- Small parts ---------- */

function Brand() {
  return <a className="blt-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="24" height="19" alt="" /><span>ScriptLinkRx</span></a>;
}

function Dots({ count }: { count: number }) {
  return <span className="blt-dots" aria-hidden="true">{Array.from({ length: count }, (_, index) => <i key={index} style={{ "--blt-i": index } as CSSProperties} />)}</span>;
}

// The placeholder types sample states, as the reference's prompt does. Visual only.
function Ghost({ run, reduced }: { run: boolean; reduced: boolean }) {
  const [state, setState] = useState({ word: 0, size: samples[0].length, back: false });
  useEffect(() => {
    if (!run || reduced) return;
    const full = !state.back && state.size === samples[state.word].length;
    const empty = state.back && state.size === 0;
    const timer = window.setTimeout(() => setState(current => full ? { ...current, back: true } : empty ? { word: (current.word + 1) % samples.length, size: 0, back: false } : { ...current, size: current.size + (current.back ? -1 : 1) }), full ? 1700 : empty ? 280 : state.back ? 45 : 95);
    return () => window.clearTimeout(timer);
  }, [run, reduced, state]);
  return <span className="blt-ghost" aria-hidden="true">Type a state, like <b>{reduced ? samples[0] : samples[state.word].slice(0, state.size)}</b><i data-run={run && !reduced} /></span>;
}

// One state drawn on its own from the snapshot's map path.
function StateShape({ place }: { place: Place }) {
  const gradient = `blt-g${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [x, y, w, h] = useMemo(() => bounds(place.path), [place.path]);
  const size = Math.max(w, h), pad = size * 0.1;
  return <svg key={place.id} className="blt-shape" viewBox={`${(x - pad).toFixed(1)} ${(y - pad).toFixed(1)} ${(w + pad * 2).toFixed(1)} ${(h + pad * 2).toFixed(1)}`} aria-hidden="true">
    <defs><linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2ba6ff" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient></defs>
    <path d={place.path} className="blt-shape-fill" fill={`url(#${gradient})`} />
    <path d={place.path} className="blt-shape-line" stroke={`url(#${gradient})`} strokeWidth={(size / 110).toFixed(2)} pathLength={1} />
  </svg>;
}

// Rotates through words in place; screen readers get every word at once.
function Swap({ words, run }: { words: string[]; run: boolean }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!run) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % words.length), 2400);
    return () => window.clearInterval(timer);
  }, [run, words.length]);
  return <span className="blt-swap"><span className="blt-sr">{words.join(" or ")}</span><span aria-hidden="true">{words.map((word, i) => <b key={word} data-on={i === index}>{word}</b>)}</span></span>;
}

/* ---------- The finder: an accessible combobox over the 50-state snapshot ---------- */

function Finder({ selected, onPick, inputRef, run = false, reduced, compact = false }: { selected: Place | null; onPick: (place: Place) => void; inputRef?: Ref<HTMLInputElement>; run?: boolean; reduced: boolean; compact?: boolean }) {
  const uid = useId();
  const inputId = `${uid}input`, listId = `${uid}list`, hintId = `${uid}hint`;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [message, setMessage] = useState("");
  const [announce, setAnnounce] = useState("");
  const [focused, setFocused] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  const list = useMemo(() => matches(query), [query]);
  const expanded = open && list.length > 0;

  useEffect(() => { if (selected) { setQuery(selected.name); setMessage(""); } }, [selected]);
  useEffect(() => {
    const box = listRef.current, item = box?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (!box || !item) return;
    if (item.offsetTop < box.scrollTop) box.scrollTop = item.offsetTop;
    else if (item.offsetTop + item.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = item.offsetTop + item.offsetHeight - box.clientHeight;
  }, [active]);

  const pick = (place: Place) => {
    onPick(place); setQuery(place.name); setOpen(false); setActive(-1); setMessage("");
    setAnnounce(`${place.name}: ${plural(place.count)} licensed in the directory snapshot.`);
  };
  const submit = () => {
    const hit = resolve(query);
    if (hit) return pick(hit);
    const q = query.trim();
    const text = !q ? "Type a state name or a two-letter code." : list.length > 1 ? `${list.length} states match “${q}”. Pick one from the list.` : `No state matches “${q}”. The snapshot covers the 50 states, so try a full name or a two-letter code.`;
    setMessage(text); setAnnounce(text);
    if (q && list.length > 1) { setOpen(true); setActive(0); }
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!list.length) return;
      const down = event.key === "ArrowDown";
      if (!open) { setOpen(true); setActive(down ? 0 : list.length - 1); return; }
      setActive(current => down ? Math.min(list.length - 1, current + 1) : Math.max(0, current - 1));
    } else if (event.key === "Enter" && expanded && active >= 0 && list[active]) {
      event.preventDefault(); pick(list[active]);
    } else if (event.key === "Escape") {
      if (expanded) { event.preventDefault(); setOpen(false); setActive(-1); }
      else if (query) { event.preventDefault(); setQuery(""); setMessage(""); }
    } else if (event.key === "Tab") setOpen(false);
  };

  return <div className="blt-finder" data-compact={compact}>
    <div className="blt-finder-glow" aria-hidden="true" />
    <form className="blt-box" role="search" aria-label={compact ? "Look up another state" : "Pharmacy finder"} onSubmit={event => { event.preventDefault(); submit(); }}>
      <div className="blt-box-inner">
        <div className="blt-field" data-ghost={!compact && !query && !focused}>
          <label className="blt-field-label" htmlFor={inputId}>Patient state</label>
          <div className="blt-field-row">
            <input ref={inputRef} id={inputId} className="blt-input" type="text" role="combobox" aria-expanded={expanded} aria-controls={listId} aria-autocomplete="list"
              aria-activedescendant={expanded && active >= 0 && list[active] ? `${listId}-${list[active].id}` : undefined} aria-describedby={hintId}
              autoComplete="off" autoCapitalize="words" spellCheck={false} enterKeyHint="search" placeholder="Type a state, like Texas or TX" value={query}
              onChange={event => { setQuery(event.target.value); setOpen(true); setActive(-1); setMessage(""); }}
              onKeyDown={onKeyDown} onClick={() => setOpen(true)} onFocus={() => setFocused(true)} onBlur={() => { setFocused(false); setOpen(false); setActive(-1); }} />
            {!compact && <Ghost run={run && !query && !focused} reduced={reduced} />}
            {query && <button type="button" className="blt-clear" aria-label="Clear state" onClick={() => { setQuery(""); setMessage(""); setOpen(false); }}><X size={15} aria-hidden="true" /></button>}
            <ul ref={listRef} id={listId} className="blt-options" role="listbox" aria-label="States in the snapshot" hidden={!expanded}>
              {list.map((place, index) => <li key={place.id} id={`${listId}-${place.id}`} role="option" aria-selected={index === active} data-index={index}
                onMouseDown={event => event.preventDefault()} onMouseMove={() => setActive(index)} onClick={() => pick(place)}>
                <span className="blt-option-code">{place.id}</span><span className="blt-option-name">{place.name}</span><span className="blt-option-count">{place.count} licensed</span>
              </li>)}
            </ul>
          </div>
          <p id={hintId} className={message ? "blt-hint" : "blt-sr"}>{message || "Type a state name or a two-letter code, then press Enter. Counts come from a saved snapshot of the pharmacy directory covering the 50 states."}</p>
        </div>
        <div className="blt-bar">
          <span className="blt-bar-icon" aria-hidden="true"><MapPin size={15} /></span>
          <span className="blt-bar-chip">50-state snapshot</span>
          <button type="submit" className="blt-go"><span>Look up</span><ArrowRight size={16} aria-hidden="true" /></button>
        </div>
        {!compact && <div className="blt-answer" data-open={Boolean(selected)}>
          <div className="blt-answer-body">
            {selected && <div className="blt-answer-grid">
              <div className="blt-answer-shape"><StateShape place={selected} /><span>{selected.id}</span></div>
              <div className="blt-answer-copy">
                <p className="blt-mono">{selected.name} · directory snapshot</p>
                <p className="blt-answer-count"><strong>{selected.count}</strong><span>partner {selected.count === 1 ? "pharmacy" : "pharmacies"} licensed to ship to {selected.name}</span></p>
                <Dots key={selected.id} count={selected.count} />
                <p className="blt-answer-text">Choose a patient in {selected.name} and the catalog only shows products from pharmacies licensed there, each with its price shown before you order.</p>
                <div className="blt-answer-actions">
                  <a className="blt-btn blt-btn-blue blt-btn-sm" href="?view=request-demo">Book a demo</a>
                  <a className="blt-btn blt-btn-ghost blt-btn-sm" href="?view=sales-catalog">View catalog</a>
                  <a className="blt-link" href="#coverage">See it on the map <ArrowRight size={14} aria-hidden="true" /></a>
                </div>
              </div>
            </div>}
          </div>
        </div>}
      </div>
    </form>
    {compact && selected && <p className="blt-compact-answer"><MapPin size={14} aria-hidden="true" /><strong>{selected.name}</strong>{plural(selected.count)} licensed in the snapshot</p>}
    {!compact && <div className="blt-try">
      <span id={`${uid}try`}>Try</span>
      <ul aria-labelledby={`${uid}try`}>{suggestions.map(place => <li key={place.id}><button type="button" aria-pressed={selected?.id === place.id} onClick={() => pick(place)}><MapPin size={13} aria-hidden="true" />{place.name}</button></li>)}</ul>
    </div>}
    <p className="blt-sr" role="status">{announce}</p>
  </div>;
}

/* ---------- Coverage map: same snapshot, same selection ---------- */

function CoverageMap({ selected, onPick, onFind }: { selected: Place | null; onPick: (place: Place) => void; onFind: () => void }) {
  const [hover, setHover] = useState<Place | null>(null);
  const [said, setSaid] = useState("");
  const selectId = useId();
  const choose = (place: Place) => { onPick(place); setSaid(`${place.name}: ${plural(place.count)} licensed in the directory snapshot.`); };
  const shown = hover ?? selected;
  const shapes = useMemo(() => places.map(place => <path key={place.id} d={place.path} className="blt-geo" data-level={level(place.count)} data-on={place.id === selected?.id || undefined}
    onClick={() => choose(place)} onMouseEnter={() => setHover(place)} onMouseLeave={() => setHover(null)} />),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [selected]);
  return <div className="blt-map-grid">
    <div className="blt-map">
      <svg viewBox="-30 55 820 510" role="img" aria-label="Map of the United States shaded by how many partner pharmacies are licensed in each state. Use the state list to choose a state.">
        <g>{shapes}</g>
        {selected && <path d={selected.path} className="blt-geo-glow" />}
        {selected && pins[selected.id] && <g transform={pins[selected.id]} className="blt-pin"><circle r="15" /><text textAnchor="middle" dy="4">{selected.id}</text></g>}
      </svg>
    </div>
    <div className="blt-readout" role="group" aria-label="Selected state">
      <label className="blt-mono" htmlFor={selectId}>State</label>
      <select id={selectId} value={selected?.id ?? ""} onChange={event => { const place = placeById[event.target.value]; if (place) choose(place); }}>
        <option value="" disabled>Choose a state</option>
        {places.map(place => <option key={place.id} value={place.id}>{place.name} · {place.count}</option>)}
      </select>
      {shown ? <div className="blt-readout-body" data-preview={Boolean(hover && hover.id !== selected?.id)}>
        <p className="blt-readout-name">{shown.name}<span>{shown.id}</span></p>
        <p className="blt-readout-count"><strong>{shown.count}</strong>partner {shown.count === 1 ? "pharmacy" : "pharmacies"} licensed</p>
        <Dots key={shown.id} count={shown.count} />
      </div> : <p className="blt-readout-empty">Pick a state on the map, in this list or in the finder at the top of the page.</p>}
      <div className="blt-legend"><p>Partner pharmacies licensed per state</p><ul>{legend.map((label, index) => <li key={label}><i data-level={index + 1} />{label}</li>)}</ul></div>
      <button type="button" className="blt-btn blt-btn-ghost blt-btn-sm" onClick={onFind}><Search size={14} aria-hidden="true" />Type a state instead</button>
      <p className="blt-sr" role="status">{said}</p>
    </div>
  </div>;
}

/* ---------- Illustrations (simplified, illustrative) ---------- */

function PickerMock() {
  return <figure className="blt-picker" aria-label="Illustrative preview: the pharmacy list filtered to the patient’s state">
    <div className="blt-picker-menu" aria-hidden="true">
      <p className="blt-picker-head"><MapPin size={13} />Pharmacies · ships to TX</p>
      {["A", "B", "C"].map((key, index) => <p key={key} className="blt-picker-row" data-on={index === 0 || undefined}><b>{key}</b><span>Partner pharmacy {key}<small>Licensed in TX</small></span>{index === 0 && <Check size={14} />}</p>)}
      <p className="blt-picker-row" data-off="true"><b>D</b><span>Partner pharmacy D<small>Not licensed in TX · hidden</small></span></p>
    </div>
    <div className="blt-picker-detail" aria-hidden="true">
      <p className="blt-picker-title">Partner pharmacy A</p>
      <p className="blt-picker-sub">Licensed in the patient’s state</p>
      <dl>{[["Order type", "503A · patient-specific"], ["Price", "Shown before you order"], ["Ships to", "Clinic or patient"], ["Tracking", "On your dashboard"]].map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    </div>
    <figcaption>Illustrative preview. Pharmacies A to D are placeholders.</figcaption>
  </figure>;
}

const tiles: { key: string; title: string; text: string; art: ReactNode }[] = [
  { key: "a", title: "State-licensure filtering", text: "The catalog only shows pharmacies licensed to ship to the patient’s state.", art: <div className="blt-ill blt-ill-filter"><span className="blt-ill-pill"><MapPin size={12} />Patient ships to TX</span><ul>{["A", "B", "C"].map((key, index) => <li key={key} data-off={index === 2 || undefined}><b>{key}</b>Pharmacy {key}<em>{index === 2 ? <><Minus size={12} />Hidden</> : <><Check size={12} />Shown</>}</em></li>)}</ul></div> },
  { key: "b", title: "E-prescribing", text: "Prescriber, patient, product. Sent in under a minute, no faxes.", art: <div className="blt-ill blt-ill-sign"><p><span>Prescriber</span><span>Patient</span><span>Product</span></p><svg viewBox="0 0 200 44" fill="none"><path d="M6 32c10-18 18-24 22-20s-8 22-2 22 14-22 20-20-4 18 2 18 10-12 16-12 2 10 8 10 12-8 20-8 10 6 18 6 16-4 26-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} /></svg><em><PenLine size={13} />Sign and send</em></div> },
  { key: "c", title: "Order tracking", text: "Pharmacy review, compounding and shipment in one list, with live tracking on your dashboard.", art: <div className="blt-ill blt-ill-track"><ol>{["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"].map((label, index) => <li key={label} data-state={index < 2 ? "done" : index === 2 ? "now" : undefined}><i>{index < 2 && <Check size={10} />}</i>{label}</li>)}</ol><p><RefreshCw size={13} />Refill reminder on the same record</p><p><Truck size={13} />Ships to the clinic or the patient</p></div> },
  { key: "d", title: "Clinic-pay or patient-pay", text: "Pay as the clinic, or send the patient a secure payment link.", art: <div className="blt-ill blt-ill-pay"><span data-on="true"><CreditCard size={15} /><b>Clinic pays</b><Check size={13} /></span><span><Link2 size={15} /><b>Patient link</b></span></div> },
  { key: "e", title: "Records for audits", text: "Directions, notes, receipts and order history, kept per patient and per business.", art: <div className="blt-ill blt-ill-records">{["Reason to compound", "Clinical notes", "Receipts"].map(item => <span key={item}><FileCheck2 size={13} />{item}<Check size={12} /></span>)}</div> },
];

/* ---------- Page ---------- */

export function BoltLanding({ version, onVersionChange }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void }) {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [solid, setSolid] = useState(false);
  const [picked, setPicked] = useState<Place | null>(null);
  const [faq, setFaq] = useState<number | null>(0);
  const finderInput = useRef<HTMLInputElement>(null);
  const [heroRef, heroActive] = useOnScreen<HTMLElement>(0.05);
  const [swapRef, swapActive] = useOnScreen<HTMLElement>(0.3);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  const findState = () => { const input = finderInput.current; if (!input) return; input.focus(); input.select(); };

  return <>
    <header className="blt-header" data-solid={solid || menuOpen}>
      <div className="blt-wrap blt-header-row">
        <Brand />
        <nav className="blt-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="blt-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="blt-login" href="?view=login">Log in</a>
          <a className="blt-btn blt-btn-blue blt-btn-sm blt-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="blt-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="blt-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}</button>
        </div>
      </div>
      {menuOpen && <nav id="blt-mobile-nav" className="blt-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="blt-btn blt-btn-blue" href="?view=request-demo">Book a demo</a>
        <a className="blt-btn blt-btn-ghost" href="?view=register">Get started</a>
      </nav>}
    </header>

    <section ref={heroRef} id="hero" className="blt-hero" data-run={heroActive && !reduced} aria-labelledby="blt-hero-title">
      <div className="blt-hero-art" aria-hidden="true"><span className="blt-dotgrid" /><span className="blt-horizon" /><span className="blt-grain" /></div>
      <div className="blt-hero-inner">
        <a className="blt-pill" href="#coverage"><span>Network</span>17 partner pharmacies · all 50 states and DC<ArrowRight size={14} aria-hidden="true" /></a>
        <h1 id="blt-hero-title">Where does your patient live?</h1>
        <p className="blt-hero-sub">Type a state to see how many partner pharmacies are licensed to ship there. The catalog runs the same check on every order.</p>
        <Finder selected={picked} onPick={setPicked} inputRef={finderInput} run={heroActive} reduced={reduced} />
        <p className="blt-from"><span>or go straight to</span><a href="?view=sales-catalog"><ClipboardList size={14} aria-hidden="true" />View catalog</a><a href="?view=request-demo"><Stethoscope size={14} aria-hidden="true" />Book a demo</a><a href="?view=register"><Plus size={14} aria-hidden="true" />Get started</a></p>
      </div>
      <div className="blt-logos">
        <p>Orders are filled by independently licensed partner pharmacies</p>
        <div className="blt-marquee" aria-hidden="true"><ul>{[...logos, ...logos].map((item, index) => <li key={index}><img src={item.image} alt="" loading="lazy" />{item.name}</li>)}</ul></div>
        <p className="blt-sr">Partners include {logos.map(item => item.name).join(", ")}.</p>
      </div>
    </section>

    <section id="product" className="blt-section" aria-labelledby="blt-product-title">
      <div className="blt-wrap">
        <div className="blt-intro">
          <div className="blt-orb" aria-hidden="true"><i /><img src={landingAsset("new_logo.svg")} width="40" height="32" alt="" /></div>
          <h2 id="blt-product-title" className="blt-h2"><span className="blt-dim">Built for the practice placing the order,</span> with one catalog for every partner pharmacy</h2>
          <p className="blt-lede">ScriptLinkRx handles the licensure filter, the routing and the tracking, so your team spends its time on patients instead of pharmacy portals.</p>
        </div>
        <div className="blt-cards">
          <article className="blt-card blt-card-wide">
            <div className="blt-card-copy"><h3>The right pharmacy for the patient’s state</h3><p>Pick the patient and the catalog only shows pharmacies licensed to ship to them, with each pharmacy’s price shown before you order.</p></div>
            <PickerMock />
          </article>
          <article className="blt-card blt-card-stat">
            <p className="blt-big" aria-hidden="true">17</p>
            <h3><span className="blt-sr">17 </span>partner pharmacies, one login</h3>
            <p>Every partner pharmacy sits behind the same account, the same catalog and the same workflow.</p>
          </article>
          <article className="blt-card blt-card-stat">
            <h3>Search <em>5,000+ product SKUs</em> in one catalog</h3>
            <p>Injectable, topical and oral preparations, ordered by practices across five specialties.</p>
            <ul className="blt-tags">{specialties.map(item => <li key={item}>{item}</li>)}</ul>
          </article>
          <article ref={swapRef} className="blt-card blt-card-swap">
            <h3>Order for <Swap words={["your patients", "your practice"]} run={swapActive && !reduced} /></h3>
            <p>Patient-specific 503A prescriptions and 503B office-use stock run from one account, in separate carts and separate records.</p>
            <div className="blt-carts" aria-hidden="true"><span><UserRound size={14} />503A · Patient cart</span><i /><span><Building2 size={14} />503B · Office cart</span></div>
          </article>
        </div>
      </div>
    </section>

    <section id="built-in" className="blt-built" aria-labelledby="blt-built-title">
      <span className="blt-built-line" aria-hidden="true" />
      <div className="blt-wrap">
        <div className="blt-intro">
          <h2 id="blt-built-title" className="blt-h2"><span className="blt-dim">Everything an order needs.</span> <span className="blt-glow blt-block">Built in.</span></h2>
          <p className="blt-lede">Stop juggling pharmacy logins, faxes and status calls. One account covers the catalog, e-prescribing, payment, tracking and records.</p>
        </div>
        <div className="blt-bento">
          {tiles.map(tile => <article key={tile.key} className={`blt-tile blt-tile-${tile.key}`}><h3>{tile.title}</h3><p>{tile.text}</p><div className="blt-tile-art" aria-hidden="true">{tile.art}</div></article>)}
        </div>
        <p className="blt-note blt-center">Illustrative previews. Pharmacies A to C are placeholders.</p>
        <div className="blt-divider" aria-hidden="true"><i /></div>
        <p className="blt-statement">17 pharmacies, one login, one workflow. <span>No paperwork, no faxes.</span></p>
      </div>
    </section>

    <section id="roles" className="blt-section" aria-labelledby="blt-roles-title">
      <div className="blt-wrap">
        <div className="blt-intro">
          <p className="blt-kicker">Not a pharmacy. Not a prescriber.</p>
          <h2 id="blt-roles-title" className="blt-h2 blt-glow">The platform between them.</h2>
          <p className="blt-lede">ScriptLinkRx does not compound, dispense or ship medications, and it does not prescribe. Each party keeps its own job and its own responsibility.</p>
        </div>
        <div className="blt-roles">
          {roles.map(role => <article key={role.title} className="blt-role" data-us={role.us || undefined}>
            <span className="blt-role-icon" aria-hidden="true">{role.icon}</span>
            <h3>{role.title}</h3>
            <p>{role.text}</p>
            <ul>{role.items.map(item => <li key={item}><Check size={14} aria-hidden="true" />{item}</li>)}</ul>
          </article>)}
        </div>
        <div className="blt-guides"><p>Built for clinics, med spas, men’s health practices and telehealth companies.</p><ul>{guides.map(item => <li key={item.label}><a href={item.href}>{item.label}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul></div>
      </div>
    </section>

    <section id="sourcing" className="blt-section" aria-labelledby="blt-sourcing-title">
      <div className="blt-wrap">
        <div className="blt-intro">
          <p className="blt-chip">503A & 503B</p>
          <h2 id="blt-sourcing-title" className="blt-h2"><span className="blt-dim">Two kinds of order.</span> <span className="blt-glow">One account.</span></h2>
          <p className="blt-lede">Patient-specific prescriptions go to licensed 503A pharmacies. Office-use stock comes from FDA-registered 503B outsourcing facilities. Separate carts, separate checkouts, separate records.</p>
        </div>
        <div className="blt-versus">
          {kinds.map(kind => <article key={kind.tag} className="blt-kind">
            <p className="blt-kind-tag">{kind.icon}{kind.tag}</p>
            <h3>{kind.title}</h3>
            <p>{kind.text}</p>
            <dl>{kind.rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
            <a className="blt-link" href={kind.href}>{kind.link}<ArrowUpRight size={14} aria-hidden="true" /></a>
          </article>)}
          <span className="blt-versus-mark" aria-hidden="true">vs</span>
        </div>
        <p className="blt-note blt-center">Controlled substances can be ordered by prescribers with a DEA registration; the prescriber sends that prescription from their own e-prescribing software to the pharmacy named on the order page.</p>
      </div>
    </section>

    <section id="coverage" className="blt-section" aria-labelledby="blt-coverage-title">
      <div className="blt-wrap">
        <div className="blt-intro">
          <p className="blt-chip">Coverage</p>
          <h2 id="blt-coverage-title" className="blt-h2"><span className="blt-dim">Every state you look up</span> <span className="blt-glow">lights up here.</span></h2>
          <p className="blt-lede">Partner pharmacies hold licenses in all 50 states and DC. The finder at the top of the page and this map read the same snapshot, so a state picked in one shows in the other.</p>
        </div>
        <CoverageMap selected={picked} onPick={setPicked} onFind={findState} />
        <p className="blt-note blt-center">The finder and the map read a saved snapshot of the pharmacy directory that covers the 50 states. It counts licensed partners per state; it does not show product availability. Confirm current pharmacy and product availability in your account.</p>
      </div>
    </section>

    <section id="trust" className="blt-section" aria-labelledby="blt-trust-title">
      <div className="blt-wrap blt-trust">
        <div>
          <p className="blt-chip">Trust</p>
          <h2 id="blt-trust-title" className="blt-h2 blt-left"><span className="blt-dim">Compliance stays with</span> the people licensed for it.</h2>
          <ul className="blt-trust-list">
            <li><ShieldCheck size={18} aria-hidden="true" /><div><strong>Independently licensed</strong><p>Every order is filled by an independently licensed pharmacy or outsourcing facility, which reviews each prescription and is responsible for its own compliance.</p></div></li>
            <li><Stethoscope size={18} aria-hidden="true" /><div><strong>Signed by your prescriber</strong><p>Every prescription is signed by a licensed prescriber for an identified patient. ScriptLinkRx does not prescribe.</p></div></li>
            <li><MapPin size={18} aria-hidden="true" /><div><strong>Filtered by state</strong><p>The catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state.</p></div></li>
            <li><FolderLock size={18} aria-hidden="true" /><div><strong>Separate by design</strong><p>503A and 503B orders keep separate carts and records, retained per patient and per business for audits.</p></div></li>
          </ul>
        </div>
        <div className="blt-badge">
          <div className="blt-badge-tile"><img src={landingAsset("legit_script_certified.png")} alt="LegitScript certified" loading="lazy" /></div>
          <p>ScriptLinkRx is LegitScript certified.</p>
          <dl className="blt-facts">{facts.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
        </div>
      </div>
    </section>

    <section id="start" className="blt-section" aria-labelledby="blt-start-title">
      <div className="blt-wrap">
        <div className="blt-intro">
          <p className="blt-chip">Getting started</p>
          <h2 id="blt-start-title" className="blt-h2"><span className="blt-dim">Start with the practice</span> you already run.</h2>
        </div>
        <ol className="blt-steps">
          {steps.map((step, index) => <li key={step.title}>
            <span className="blt-step-n" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3><span className="blt-sr">Step {index + 1}: </span>{step.title}</h3>
            <p>{step.text}</p>
            <a className="blt-link" href={step.href}>{step.cta}<ArrowRight size={14} aria-hidden="true" /></a>
          </li>)}
        </ol>
      </div>
    </section>

    <section id="faq" className="blt-section" aria-labelledby="blt-faq-title">
      <div className="blt-wrap blt-faq">
        <div>
          <p className="blt-chip">FAQ</p>
          <h2 id="blt-faq-title" className="blt-h2 blt-left">Questions, <span className="blt-glow">answered.</span></h2>
          <p className="blt-lede blt-left">More in the <a href={`${SITE}/blog`}>guides for clinics</a>, or write to <a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a>.</p>
        </div>
        <div className="blt-faq-list">
          {faqs.map((item, index) => <div key={item.q} className="blt-faq-item" data-open={faq === index}>
            <h3><button type="button" id={`blt-faq-q-${index}`} aria-expanded={faq === index} aria-controls={`blt-faq-a-${index}`} onClick={() => setFaq(faq === index ? null : index)}>{item.q}<Plus size={18} aria-hidden="true" /></button></h3>
            <div id={`blt-faq-a-${index}`} className="blt-faq-answer" role="region" aria-labelledby={`blt-faq-q-${index}`} hidden={faq !== index}><p>{item.a}</p></div>
          </div>)}
        </div>
      </div>
    </section>

    <section id="cta" className="blt-closing" aria-labelledby="blt-closing-title">
      <div className="blt-closing-art" aria-hidden="true" />
      <div className="blt-wrap blt-closing-row">
        <div className="blt-closing-copy">
          <h2 id="blt-closing-title">Ready when your next patient is.</h2>
          <p>Look up their state, then book a demo or register online. Ordering opens once your account is activated.</p>
          <div className="blt-actions"><a className="blt-btn blt-btn-blue" href="?view=request-demo">Book a demo</a><a className="blt-btn blt-btn-ghost" href="?view=register">Get started</a></div>
        </div>
        <Finder compact selected={picked} onPick={setPicked} reduced={reduced} />
      </div>
    </section>

    <footer className="blt-footer">
      <div className="blt-wrap">
        <div className="blt-footer-top">
          <div className="blt-footer-brand"><Brand /><p>The compounding medications ordering platform for clinics, med spas and telehealth practices.</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footerGroups.map(group => <div key={group.label} className="blt-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="blt-footer-legal">ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved. Selected network partners are shown; logos and trademarks belong to their respective owners.</p>
        <div className="blt-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="?view=login">Log in</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
