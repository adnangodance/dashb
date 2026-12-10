import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, BadgeCheck, Building2, Check, ChevronDown, ClipboardList, FlaskConical, FolderLock, Layers, Menu, Pause, Pill, Play, Plus, ShieldCheck, Stethoscope, Truck, Users, X, type LucideIcon } from "lucide-react";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { landingAsset } from "./assets";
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
import "./LandingPinecone.css";

/* Shared parts of the Pinecone-style design: Version 60 (PineconeLanding.tsx) and its variants 60.1 to
   60.6 (Pine1Landing.tsx ... Pine6Landing.tsx). Everything here is a COPY of what PineconeLanding.tsx
   has; that file does not import this one. All `pin-` classes are styled by LandingPinecone.css, which is
   scoped to `.slrx-v-pinecone`, so a variant's <main> must carry `slrx-v-pinecone` AND `slrx-v-pineN`.
   A variant puts only its own sections in LandingPineN.css, scoped to `.slrx-v-pineN`, prefixed `pN-`.

   A variant page is:  <PineconeShell version onVersionChange nav={...}> ...sections... </PineconeShell>
   It must contain <section id="hero"> and <section id="cta"> (the page's sticky mobile bar observes both;
   Brand and "Back to top" link to #hero). Sections get `scroll-margin-top: 72px` from the base sheet.

   EXPORTS

   Shell
     PineconeShell({ version, onVersionChange, nav?, footer?, notice?, children })
                      Sticky header (Brand, nav links, VersionMenu, "Log in", "Book a demo", mobile menu
                      button + drawer; drawer closes on link click, Escape and at >= 1041px), children,
                      then the Version 60 footer. nav: PineNavItem[] (default `navigation`); footer: link
                      groups (default `footerGroups`, whose anchors are #how #orders #sourcing #roles
                      #coverage: pass your own if your ids differ); notice: optional content for the
                      dismissible announcement bar above the header (omitted: no bar).
     PineNavItem      type { label: string; href: string }
     PineFooterGroup  type { label: string; links: PineNavItem[] }

   Building blocks
     Brand()          Logo + "ScriptLinkRx" wordmark linking to #hero.
     Btn({ href, children, tone? })   Square button with eight corner ticks that close in on hover.
                      tone "blue" (default, filled blue) | "line" (white, grey border) | "ink" (black).
     Head({ id, eyebrow, title, action?, children? })   Section heading block: mono eyebrow, h2 (id goes on
                      the h2, for aria-labelledby), optional action on the right (usually a line Btn),
                      children as the grey intro paragraph. A <span> inside title is muted grey.
     FaqList({ items?, idPrefix? })   The accordion of questions (one open at a time, first open).
     LogoStrip({ reduced, label? })   Label cell + greyscale pharmacy logo marquee on dots; runs on screen.

   Hooks
     useReducedMotion()               boolean, tracks prefers-reduced-motion.
     useOnScreen<T>(threshold = 0.25) [ref, active]; active while the element is on screen and the tab is
                                      visible. Use it to gate timers and animation.
     useTyping(run, words = heroWords) string; types and deletes each word in turn while `run` is true.

   Visuals (same props as in Version 60)
     NetworkCanvas({ reduced })   <canvas class="pin-canvas"> that fills its parent (give the parent a
                      height): practices -> ScriptLinkRx hub -> 17 pharmacy nodes -> clinic/patient, with
                      blue packets. At >= 1041px it draws in the RIGHT half only (made to sit behind hero
                      copy); below that it is centred. Still frame when reduced.
     HowItWorks({ reduced })      "One order, four hops": bar with pause button, four route cards joined
                      by wires on a dotted ground, four numbered metric columns, sliding indicator.
     OrdersConsole()              Illustrative orders app: sidebar, filter tabs (All/503A/503B), order
                      rows, detail pane with a five-stage tracker. Has its own side margins and caption.
     Sourcing()                   "I'm ordering [..] to ship to [..]" sentence with two selects; the right
                      pane resolves to the 503A or 503B route. Uses ids pin-kind / pin-ship (use once).

   Data (wording exactly as PineconeLanding.tsx unless marked RAMP)
     SITE             "https://scriptlinkrx.com"
     logos            12 partner pharmacies { name, image }
     navigation       default header links { label, href }
     facts            4 headline figures { value, label }: 17 / 5,000+ / 1,250+ / 50
     heroWords        the hero's typed phrases
     triad            Licensed / Certified / Separate { icon, title, text, badge? }
     route            the four hops { tag, node, role, status, icon, metric, caption, text }
     stages           the five order statuses (Submitted ... Delivered)
     orders, Order    7 fictional orders for the console; consoleSide: its sidebar items
     capabilities     6 platform rows { tag, title, text, value, unit }
     parties, duties  roles, "who does what": 3 parties { name, short, icon } and 9 [duty, partyIndex]
     sourcingRows     503A / 503B descriptions as [term, value] rows; sourcingClinic: the 503A "Ships to"
                      value when shipping to the clinic; sourcingHint; sourcingGuides (two guide links)
     start            3 getting-started cards { tag, title, text, href, cta }
     faqs             8 { q, a }
     footerGroups     4 footer link groups; footerBlurb, footerLegal: footer paragraphs
     steps            RAMP. The five steps { title, text } (Version 60 itself only has the four hops).
     comparison       RAMP. Old way vs ScriptLinkRx rows { label, before, after }.
     specialties      RAMP. 5 { title, text, image, href }; image is a file name for landingAsset(image).
   RAMP = not in PineconeLanding.tsx; copied word for word from RampLanding.tsx, the page Version 60's
   copy and figures follow. Other assets: landingAsset("new_logo.svg"),
   landingAsset("legit_script_certified.png"). The state map is <LandingCoverage /> from
   ./LandingInteractions, restyled by the base sheet when wrapped in <div className="pin-coverage">.

   REUSABLE `pin-` CLASSES (LandingPinecone.css)

   Tokens (CSS variables on <main>): --pin-bg #fbfbfc page, --pin-paper #fff, --pin-ink #1c1917,
     --pin-soft #57534e body grey, --pin-mute #78716c labels, --pin-faint #a8a29e, --pin-line #e7e5e4
     hairline, --pin-line-2 #d6d3d1 stronger hairline, --pin-blue #002bff, --pin-blue-dark #222160,
     --pin-navy #1a194c, --pin-wash #f0f3ff pale blue fill, --pin-pad 32px (24px <= 1040, 18px <= 760)
     cell padding, --pin-sans Geist, --pin-mono Geist Mono, --pin-dots dotted-grid background layer
     (use as `background: var(--pin-dots), var(--pin-bg)`). Corners are square everywhere; h1-h3 are
     weight 400. Breakpoints used: 1180, 1040 (nav collapses), 760 (grids go to one column), 560, 480.

   Layout
     pin-sec          Section wrapper: just a top hairline. <section className="pin-sec">.
     pin-wrap         Container: max 1216px, centred, with a hairline rail on its left and right. It has NO
                      inner padding; content inside pads itself with var(--pin-pad) so hairlines run rail
                      to rail.
     pin-head         Heading block (what Head renders): tall top padding, --pin-pad sides. Inside:
                      pin-eyebrow, pin-head-row (h2 left, action right, wraps), pin-head-text (grey, 64ch).
     pin-note / pin-fine   Small grey 12.5px footnote row with a top hairline and --pin-pad sides.
     pin-sr           Visually hidden, for screen-reader text.
   Type
     pin-eyebrow, pin-mono, pin-how-tag   12px uppercase mono label, tracked, grey ("01 · PRESCRIBE").
     pin-hero-eyebrow                     The same label in blue.
     pin-lede         17px grey lead paragraph, 50ch (margin-top 26px).
     pin-chip         Mono 13px blue text in a white hairline box, e.g. {one catalog}. Inline-size.
   Buttons and links
     pin-btn + pin-btn-blue | pin-btn-line | pin-btn-ink   Corner-tick button; needs an inner <span> (use Btn).
     pin-actions      Flex row of Btns with the -6px offset that aligns the ticks to the text edge.
     pin-hbtn (+ pin-hbtn-blue)   Compact 38px header button without ticks: white/grey, or filled blue.
     pin-arrow-link   Blue medium-weight text link whose trailing icon nudges right on hover.
     pin-links        Flex row of small blue links with trailing icons (underline on hover).
     pin-select       Wrapper for a square white <select> with blue text + an absolutely placed chevron.
   Cards, grids, tables (each is a full-width band; put it directly inside pin-wrap)
     pin-triad        3 white columns split by hairlines (<article>: pin-triad-top with pin-icon-box,
                      h3, p). Parent section uses pin-triad-sec. One column <= 760px.
     pin-icon-box     48px square hairline box that centres an icon.
     pin-stats        <dl> of 4 columns: mono label over a large blue figure. 2 columns <= 760px.
     pin-start        <ol> of 3 white columns: pin-how-tag, h3, grey p, pin-arrow-link pinned to the bottom.
     pin-caps > pin-cap[data-open]   Accordion rows: button grid of pin-chip, pin-cap-title, pin-cap-stat
                      (blue figure + small unit), plus icon pin-cap-icon; then pin-cap-body.
     pin-matrix-frame > table.pin-matrix   Hairline table, first column 40% left-aligned, others centred;
                      pin-matrix-icon in header cells, pin-yes (blue check square) / pin-no (grey dot) in
                      cells, tr[data-owner="1"] tinted pale blue; pin-long / pin-short header labels.
     pin-builder      2 columns: pin-builder-ask (dotted ground, pin-builder-sentence large text) and
                      pin-builder-result (white; pin-chip, then a <dl> of mono term / value rows).
     pin-faq          2 columns: sticky pin-faq-side (eyebrow, h2, p with blue links) and pin-faq-list
                      (rows with data-open; button with question + plus icon; pin-faq-answer).
     pin-coverage     Padded dotted white panel for <LandingCoverage />.
     pin-network > pin-network-row   Logo strip: pin-network-label cell + pin-marquee[data-run] on dots.
     pin-how          The HowItWorks frame: pin-how-bar, pin-route (cards on dots), pin-how-cols /
                      pin-how-col[aria-pressed] (metric columns), pin-how-indicator. Set --pin-step.
     pin-dot          7px blinking blue square (live marker).
     pin-console...   The orders mock-up; pin-stage[data-stage="0..4"] is a status dot + label
                      (grey, amber, blue, navy, green), pin-kind a mono type tag.
   Hero and closing
     pin-hero > pin-hero-inner   Min-height row with pin-hero-visual (absolute, holds pin-canvas and
                      pin-hero-note), pin-hero-fade (page-colour gradient over the left) and pin-hero-copy
                      (pin-hero-eyebrow, h1 up to 64px, pin-type = blue typed line with caret <i/>,
                      pin-lede, pin-actions, pin-hero-facts = mono fact list split by hairlines).
     pin-closing      Closing section: pin-closing-band (dotted strip), then pin-closing-row = three cells
                      pin-closing-title (h2), pin-closing-text (p), pin-closing-actions (stacked Btns).
   Shell (rendered by PineconeShell; listed so variants do not reuse the names)
     pin-notice, pin-header, pin-header-row, pin-brand, pin-nav, pin-header-actions, pin-header-login,
     pin-header-demo, pin-menu-button, pin-mobile-nav, pin-footer, pin-footer-top, pin-footer-brand,
     pin-footer-group, pin-footer-legal, pin-footer-bottom. */

export const SITE = "https://scriptlinkrx.com";

export const logos = [
  { name: "Rush Pharmacy", image: rush }, { name: "Pharmko Pharmacy", image: pharmko }, { name: "Striker Pharmacy", image: striker },
  { name: "Precision Compounding", image: precision }, { name: "Optimal Balance", image: optimal }, { name: "1st Choice Compounding", image: firstChoice },
  { name: "Thesis Pharmacy", image: thesis }, { name: "VIOS Pharmacy", image: vios }, { name: "DCA Pharmacy", image: dca },
  { name: "Wells Pharmacy", image: wells }, { name: "Spring Creek Pharmacy", image: springCreek }, { name: "National Health RX", image: national },
];

export type PineNavItem = { label: string; href: string };
export type PineFooterGroup = { label: string; links: PineNavItem[] };

export const navigation: PineNavItem[] = [
  { label: "How it works", href: "#how" },
  { label: "Orders", href: "#orders" },
  { label: "503A & 503B", href: "#sourcing" },
  { label: "Coverage", href: "#coverage" },
  { label: "FAQ", href: "#faq" },
];

export const facts = [
  { value: "17", label: "partner pharmacies" },
  { value: "5,000+", label: "product SKUs" },
  { value: "1,250+", label: "clinics" },
  { value: "50", label: "states and DC" },
];

export const heroWords = ["17 pharmacies", "503A and 503B", "every order"];

export const triad: { icon: LucideIcon; title: string; text: string; badge?: boolean }[] = [
  { icon: ShieldCheck, title: "Licensed", text: "Every order is filled by a state-licensed 503A pharmacy or an FDA-registered 503B outsourcing facility, each responsible for its own compliance." },
  { icon: BadgeCheck, title: "Certified", text: "ScriptLinkRx is LegitScript certified.", badge: true },
  { icon: Layers, title: "Separate", text: "503A patient prescriptions and 503B office-use orders run in separate carts, checkouts and records." },
];

// icon null = the ScriptLinkRx logo.
export const route: { tag: string; node: string; role: string; status: string; icon: LucideIcon | null; metric: string; caption: string; text: string }[] = [
  { tag: "Prescribe", node: "Your practice", role: "Decides and signs", status: "Signed and sent", icon: Stethoscope, metric: "Under a minute", caption: "to build and send the order", text: "Pick the patient and the product. A licensed prescriber signs for an identified patient. No paperwork, no faxes." },
  { tag: "Route", node: "ScriptLinkRx", role: "Filters, routes, tracks", status: "Routed · TX", icon: null, metric: "By state", caption: "catalog filtered to the patient", text: "Only pharmacies licensed to ship to the patient’s state appear, each with its price shown before you order." },
  { tag: "Compound", node: "Licensed pharmacy", role: "Reviews, compounds, dispenses", status: "Compounding", icon: FlaskConical, metric: "17", caption: "partner pharmacies", text: "A state-licensed 503A pharmacy or an FDA-registered 503B facility reviews the prescription, then compounds and dispenses it." },
  { tag: "Deliver", node: "Clinic or patient", role: "Receives the order", status: "Delivered", icon: Truck, metric: "Live", caption: "tracking on your dashboard", text: "Shipped to the clinic or straight to the patient. Delivery confirmations and refill reminders go out automatically." },
];

// Fictional orders for mock-ups. `stage` indexes `stages`.
export type Order = { id: string; product: string; who: string; kind: "503A" | "503B"; pharmacy: string; logo: string | null; ships: string; stage: number };
export const stages = ["Submitted", "Pharmacy review", "Compounding", "Shipped", "Delivered"];
export const orders: Order[] = [
  { id: "SL-1048", product: "Testosterone Cypionate", who: "Example Patient A", kind: "503A", pharmacy: "Rush Pharmacy", logo: rush, ships: "Patient", stage: 2 },
  { id: "SL-1047", product: "NAD+ Injection", who: "Example Patient B", kind: "503A", pharmacy: "Pharmko", logo: pharmko, ships: "Clinic", stage: 1 },
  { id: "SL-1046", product: "Sermorelin", who: "Example Patient C", kind: "503A", pharmacy: "Striker Pharmacy", logo: striker, ships: "Patient", stage: 3 },
  { id: "SL-1045", product: "Office-use order", who: "Practice stock", kind: "503B", pharmacy: "Enrolled 503B facility", logo: null, ships: "Your practice", stage: 4 },
  { id: "SL-1044", product: "Glutathione", who: "Example Patient D", kind: "503A", pharmacy: "Precision Compounding", logo: precision, ships: "Clinic", stage: 0 },
  { id: "SL-1043", product: "Refill · Testosterone Cypionate", who: "Example Patient A", kind: "503A", pharmacy: "Rush Pharmacy", logo: rush, ships: "Patient", stage: 4 },
  { id: "SL-1042", product: "Office-use order", who: "Practice stock", kind: "503B", pharmacy: "Enrolled 503B facility", logo: null, ships: "Your practice", stage: 1 },
];
export const consoleSide: [LucideIcon, string][] = [[ClipboardList, "Orders"], [Pill, "Catalog"], [Users, "Patients"], [Building2, "Pharmacies"], [FolderLock, "Records"]];

export const capabilities = [
  { tag: "one catalog", title: "Every partner pharmacy behind one login", text: "17 pharmacies, 1 login, 1 workflow. Every partner pharmacy sits behind the same account and the same catalog.", value: "5,000+", unit: "product SKUs" },
  { tag: "state filter", title: "A catalog that already knows the state", text: "Pick the patient and the catalog only shows products from pharmacies licensed to ship to that patient’s state.", value: "50", unit: "states and DC" },
  { tag: "prices first", title: "Prices in view before you order", text: "Each pharmacy’s price is shown before the order is placed, so the choice is made with the number in view.", value: "Before", unit: "checkout" },
  { tag: "who pays", title: "Clinic-pay or a secure patient link", text: "Pay as the clinic and bill the patient yourself, or send the patient a secure payment link.", value: "2", unit: "ways to pay" },
  { tag: "records", title: "Records and refills on the same patient", text: "Directions, reason to compound, clinical notes, prescription records, receipts and order history are retained per patient and per business for audit and board inquiries. Refills run from the same record.", value: "Per patient", unit: "and per business" },
  { tag: "controlled", title: "Controlled substances, for DEA-registered prescribers", text: "The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software. The order page names the pharmacy.", value: "DEA", unit: "registration required" },
];

// Who does what. icon null = the ScriptLinkRx logo; the number in `duties` indexes `parties`.
export const parties: { name: string; short: string; icon: LucideIcon | null }[] = [
  { name: "Your practice", short: "Practice", icon: Stethoscope },
  { name: "ScriptLinkRx", short: "Platform", icon: null },
  { name: "Partner pharmacies", short: "Pharmacy", icon: FlaskConical },
];
export const duties: [string, number][] = [
  ["Makes the clinical decision", 0], ["Prescribes and signs for an identified patient", 0], ["Chooses clinic-pay or patient-pay", 0],
  ["Filters the catalog by patient state", 1], ["Routes the order to the pharmacy", 1], ["Shows status, tracking and refills", 1],
  ["Reviews every prescription", 2], ["Compounds and dispenses", 2], ["Ships to the clinic or the patient", 2],
];

// 503A and 503B, as the rows the Sourcing builder resolves to. A 503A order ships to the patient's
// address (the row below) or to the clinic (`sourcingClinic`).
export const sourcingRows: Record<"503A" | "503B", [string, string][]> = {
  "503A": [["Cart", "503A · Patient cart"], ["Filled by", "A state-licensed 503A pharmacy licensed in the patient’s state"], ["Prescription", "Signed by a licensed prescriber for one named patient"], ["Ships to", "The patient’s address"], ["Records", "Kept apart from 503B orders"]],
  "503B": [["Cart", "503B · Office cart"], ["Filled by", "An FDA-registered 503B outsourcing facility, after you enroll with it"], ["For", "In-office administration, compounded in batches"], ["Ships to", "Your practice"], ["Records", "Kept apart from 503A orders"]],
};
export const sourcingClinic = "Your clinic";
export const sourcingHint = "Both run from one ScriptLinkRx account, in separate carts and checkouts.";
export const sourcingGuides: PineNavItem[] = [
  { label: "503A ordering guide", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` },
  { label: "503B ordering guide", href: `${SITE}/solutions/503b-office-use-ordering` },
];

export const start = [
  { tag: "Demo", title: "See it with your own workflow", text: "A walkthrough of the catalog, the order form and tracking, with your questions answered.", href: "?view=request-demo", cta: "Book a demo" },
  { tag: "Register", title: "Add your business and prescriber details", text: "Register online and complete onboarding with your business and prescriber details.", href: "?view=register", cta: "Get started" },
  { tag: "Order", title: "Order once your account is activated", text: "Patient prescriptions and office-use orders, from the same login.", href: "?view=sales-catalog", cta: "View the catalog" },
];

export const faqs = [
  { q: "What is ScriptLinkRx?", a: "ScriptLinkRx is a compounding medications ordering platform for clinics, med spas, men’s health practices and telehealth companies. It connects a practice with licensed 503A compounding pharmacies and FDA-registered 503B outsourcing facilities through one catalog, with e-prescribing, clinic-pay or patient-pay checkout and order tracking built in." },
  { q: "Is ScriptLinkRx a pharmacy?", a: "No. ScriptLinkRx does not compound or dispense medications. Every prescription is signed by a licensed prescriber for an identified patient and dispensed by an independently licensed pharmacy or outsourcing facility on the network, which is responsible for its own compliance." },
  { q: "What is the difference between 503A and 503B ordering?", a: "503A orders are patient-specific prescriptions compounded by a state-licensed pharmacy for one named patient. 503B orders are office-use medications compounded in batches by an FDA-registered outsourcing facility and shipped to the practice for in-office administration, after the clinic enrolls with that facility. Both run from one ScriptLinkRx account with separate carts and checkouts." },
  { q: "Which states does the pharmacy network cover?", a: "Partner pharmacies hold licenses across all 50 states. Each pharmacy records the states it is licensed in, and the catalog only shows products from pharmacies that can lawfully ship to the selected patient’s state." },
  { q: "Can clinics use ScriptLinkRx for patient-specific GLP-1 prescriptions?", a: "Yes, only where lawful under post-shortage FDA rules. Because semaglutide and tirzepatide are off the FDA drug shortage list, a 503A pharmacy may compound a patient-specific prescription only when it is not essentially a copy of an approved drug, meaning a licensed prescriber determines and documents a change that produces a significant difference for that named patient. Under current FDA bulks-list and shortage-list rules, 503B outsourcing facilities cannot compound semaglutide or tirzepatide from bulk for office use, and each independently licensed pharmacy reviews every prescription before dispensing." },
  { q: "Can clinics order controlled substances?", a: "Yes, for prescribers with a DEA registration. The clinic places the order in the catalog, and the prescriber sends the controlled-substance prescription to the dispensing pharmacy from their own e-prescribing software; the order page names the pharmacy to send it to." },
  { q: "Are compounded medications FDA-approved?", a: "No. The FDA does not review compounded medications for safety, effectiveness or quality before they are dispensed. ScriptLinkRx’s guides are written for licensed healthcare providers and are educational, not medical advice; prescribing decisions rest with the treating provider under federal and state law." },
  { q: "How does a clinic get started?", a: "Request a demo for a walkthrough, or register online and complete onboarding with your business and prescriber details. Ordering opens once the account is activated." },
];

export const footerGroups: PineFooterGroup[] = [
  { label: "Platform", links: [{ label: "How it works", href: "#how" }, { label: "Orders", href: "#orders" }, { label: "503A & 503B", href: "#sourcing" }, { label: "Who does what", href: "#roles" }, { label: "View catalog", href: "?view=sales-catalog" }] },
  { label: "Network", links: [{ label: "Partner pharmacies", href: `${SITE}/pharmacies` }, { label: "Coverage by state", href: "#coverage" }, { label: "About", href: `${SITE}/about` }] },
  { label: "Solutions", links: [{ label: "503A pharmacy ordering", href: `${SITE}/solutions/503a-compounding-pharmacy-ordering` }, { label: "503B office-use ordering", href: `${SITE}/solutions/503b-office-use-ordering` }, { label: "For med spas", href: `${SITE}/solutions/med-spa-compounding-pharmacy` }, { label: "For telehealth companies", href: `${SITE}/solutions/telehealth-compounding-pharmacy` }] },
  { label: "Learn", links: [{ label: "What are compounded medications?", href: `${SITE}/blog/what-are-compounded-medications` }, { label: "503A vs 503B compounding", href: `${SITE}/blog/503a-vs-503b-compounding-pharmacies` }, { label: "What is GLP-1?", href: `${SITE}/blog/what-is-glp-1` }, { label: "What are peptides?", href: `${SITE}/blog/what-are-peptides` }] },
];
export const footerBlurb = "The compounding medications ordering platform for clinics, med spas and telehealth practices.";
export const footerLegal = "ScriptLinkRx is not a pharmacy and not a prescriber. It does not compound, dispense or ship medications. Orders are filled by independently licensed pharmacies and outsourcing facilities, which are responsible for their own compliance. Compounded medications are not FDA-approved.";

/* ---------- Data not in PineconeLanding.tsx: word for word from RampLanding.tsx ---------- */

export const steps = [
  { title: "Spot the need", text: "A patient needs a custom formula, strength or delivery method you can’t stock." },
  { title: "Submit in clicks", text: "Build the order in the portal with prescriber, patient and product, and send it in under a minute. No paperwork, no faxes." },
  { title: "The pharmacy compounds it", text: "The order routes to a partner pharmacy licensed in the patient’s state, which reviews, compounds and dispenses it." },
  { title: "Track every mile", text: "Shipped to the clinic or straight to the patient, with live tracking pushed to your dashboard." },
  { title: "Follow-up handled", text: "Delivery confirmations and refill reminders go out automatically." },
];

// "The old way" (before) against ScriptLinkRx (after).
export const comparison = [
  { label: "Pharmacies", before: "17", after: "17" },
  { label: "Logins", before: "17", after: "1" },
  { label: "Workflows", before: "17", after: "1" },
  { label: "Platforms", before: "Multiple vendors", after: "1" },
  { label: "Overhead", before: "High", after: "Lower" },
];

// `image` is a file name: <img src={landingAsset(item.image)} />.
export const specialties = [
  { title: "Hormone Therapy", text: "Injectable, topical and oral preparations ordered by hormone therapy practices.", image: "hormone_therapy.png", href: `${SITE}/solutions/trt-compounding-pharmacy` },
  { title: "Weight Management", text: "Patient-specific prescriptions for medically supervised programs.", image: "weight_management.png", href: `${SITE}/solutions/glp-1-compounding-pharmacy` },
  { title: "Sexual Health", text: "Patient-specific preparations ordered by sexual health practices.", image: "sexual_health.png", href: `${SITE}/blog#sexual-wellness` },
  { title: "Hair & Skin", text: "Topical and oral formulations ordered by dermatology and aesthetic practices.", image: "hair_skin.png", href: `${SITE}/blog#skin-aesthetics` },
  { title: "General Health & Wellness", text: "Topical, oral and injectable preparations ordered by wellness practices.", image: "general_health.png", href: `${SITE}/solutions/peptide-compounding-pharmacy` },
];

/* ---------- Hooks ---------- */

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

// True while the element is on screen and the tab is visible; timers wait for it.
export function useOnScreen<T extends Element>(threshold = 0.25) {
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

// Types and deletes each of `words` in turn while `run` is true. Pass a constant array (not one built
// during render). Starts with the first word fully typed.
export function useTyping(run: boolean, words: string[] = heroWords) {
  const [state, setState] = useState({ word: 0, length: words[0].length, deleting: false });
  useEffect(() => {
    if (!run) return;
    const full = words[state.word];
    const delay = !state.deleting && state.length === full.length ? 2600 : state.deleting && state.length === 0 ? 320 : state.deleting ? 36 : 72;
    const timer = window.setTimeout(() => setState(current => {
      const word = words[current.word];
      if (!current.deleting && current.length === word.length) return { ...current, deleting: true };
      if (current.deleting && current.length === 0) return { word: (current.word + 1) % words.length, length: 0, deleting: false };
      return { ...current, length: current.length + (current.deleting ? -1 : 1) };
    }), delay);
    return () => window.clearTimeout(timer);
  }, [state, run, words]);
  return words[state.word].slice(0, state.length);
}

/* ---------- Small parts ---------- */

export function Brand() {
  return <a className="pin-brand" href="#hero" aria-label="ScriptLinkRx home"><img src={landingAsset("new_logo.svg")} width="26" height="21" alt="" /><span>ScriptLinkRx</span></a>;
}

// Square button framed by eight corner ticks that close in on hover.
export function Btn({ href, children, tone = "blue" }: { href: string; children: ReactNode; tone?: "blue" | "line" | "ink" }) {
  return <a className={`pin-btn pin-btn-${tone}`} href={href}><span>{children}</span></a>;
}

export function Head({ id, eyebrow, title, action, children }: { id: string; eyebrow: string; title: ReactNode; action?: ReactNode; children?: ReactNode }) {
  return <div className="pin-head">
    <p className="pin-eyebrow">{eyebrow}</p>
    <div className="pin-head-row"><h2 id={id}>{title}</h2>{action}</div>
    {children && <p className="pin-head-text">{children}</p>}
  </div>;
}

// The FAQ accordion (the right-hand column of `pin-faq`). One answer open at a time.
export function FaqList({ items = faqs, idPrefix = "pin-faq" }: { items?: { q: string; a: string }[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="pin-faq-list">{items.map((item, index) => <div key={item.q} data-open={open === index}>
    <h3><button type="button" aria-expanded={open === index} aria-controls={`${idPrefix}-${index}`} onClick={() => setOpen(open === index ? null : index)}><span>{item.q}</span><Plus size={18} aria-hidden="true" /></button></h3>
    <div id={`${idPrefix}-${index}`} className="pin-faq-answer" role="region" aria-label={item.q} hidden={open !== index}><p>{item.a}</p></div>
  </div>)}</div>;
}

// The partner-logo marquee row (the inside of a `pin-network` section, without the fine print).
export function LogoStrip({ reduced, label = "Filled by independently licensed pharmacies" }: { reduced: boolean; label?: string }) {
  const [ref, active] = useOnScreen<HTMLDivElement>(0);
  return <div className="pin-wrap pin-network-row">
    <p className="pin-network-label">{label}</p>
    <div ref={ref} className="pin-marquee" data-run={active && !reduced} tabIndex={0} role="group" aria-label="Partner pharmacy logos">
      <ul>{[...logos, ...logos].map((item, index) => <li key={index} aria-hidden={index >= logos.length}><img src={item.image} alt="" loading="lazy" /><span>{item.name}</span></li>)}</ul>
    </div>
  </div>;
}

/* ---------- Hero canvas: orders traced across the network (schematic) ---------- */

type Pt = [number, number];
const NW = 640, NH = 480, BUS_A = 120, BUS_B = 290, BUS_C = 560, SPEED = 0.15;
const SOURCES: Pt[] = [[40, 110], [40, 240], [40, 370]];
const HUB: Pt = [200, 240];
const ROWS = [70, 138, 206, 274, 342, 410];
const PHARMACIES: Pt[] = Array.from({ length: 17 }, (_, index) => [360 + (index % 3) * 66, ROWS[Math.floor(index / 3)]] as Pt);
const DESTS: Pt[] = [[604, 150], [604, 330]];
const HOLDS: [number, number][] = [[3, 360], [6, 1000]]; // pause at the hub, then at the pharmacy
type Packet = { path: Pt[]; cum: number[]; dist: number; wait: number; pharmacy: number; dest: number; done: number | null };

// `at` places the packet on a vertex of its path (used for the still frame).
function makePacket(source: number, pharmacy: number, dest: number, at = 0): Packet {
  const s = SOURCES[source], p = PHARMACIES[pharmacy], d = DESTS[dest];
  const path: Pt[] = [s, [BUS_A, s[1]], [BUS_A, HUB[1]], HUB, [BUS_B, HUB[1]], [BUS_B, p[1]], p, [BUS_C, p[1]], [BUS_C, d[1]], d];
  const cum = [0];
  for (let i = 1; i < path.length; i++) cum.push(cum[i - 1] + Math.abs(path[i][0] - path[i - 1][0]) + Math.abs(path[i][1] - path[i - 1][1]));
  return { path, cum, dist: cum[at], wait: 0, pharmacy, dest, done: at === path.length - 1 ? 0 : null };
}

function pointAt(packet: Packet, dist: number): Pt {
  const { path, cum } = packet;
  for (let i = 1; i < path.length; i++) {
    if (dist <= cum[i]) {
      const span = cum[i] - cum[i - 1] || 1, t = (dist - cum[i - 1]) / span;
      return [path[i - 1][0] + (path[i][0] - path[i - 1][0]) * t, path[i - 1][1] + (path[i][1] - path[i - 1][1]) * t];
    }
  }
  return path[path.length - 1];
}

export function NetworkCanvas({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const layer = document.createElement("canvas");
    const lctx = layer.getContext("2d");
    if (!lctx) return;
    let w = 0, h = 0, s = 1, ox = 0, oy = 0, dpr = 1, node = 12, frame = 0, last = 0, clock = 0, spawn = 0, visible = false, alive = true;
    let packets: Packet[] = reduced ? [makePacket(0, 4, 0, 4), makePacket(1, 8, 1, 7), makePacket(2, 13, 1, 9)] : [];
    const X = (x: number) => ox + x * s, Y = (y: number) => oy + y * s;
    const label = (c: CanvasRenderingContext2D, text: string, x: number, y: number, color: string, align: CanvasTextAlign = "left") => {
      c.font = "500 10px 'Geist Mono Variable', 'ScriptLink Geist Mono', monospace";
      c.fillStyle = color; c.textAlign = align; c.fillText(text, x, y);
    };
    const square = (c: CanvasRenderingContext2D, [x, y]: Pt, size: number, fill: string, stroke: string) => {
      const half = size / 2;
      c.fillStyle = fill; c.fillRect(X(x) - half, Y(y) - half, size, size);
      c.strokeStyle = stroke; c.lineWidth = 1; c.strokeRect(Math.round(X(x) - half) + 0.5, Math.round(Y(y) - half) + 0.5, Math.round(size) - 1, Math.round(size) - 1);
    };

    const paintLayer = () => {
      layer.width = canvas.width; layer.height = canvas.height;
      lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lctx.fillStyle = "rgba(120, 113, 108, 0.3)";
      for (let x = 8; x < w; x += 16) for (let y = 8; y < h; y += 16) lctx.fillRect(x, y, 1, 1);
      lctx.strokeStyle = "#dcd8d5"; lctx.lineWidth = 1;
      const line = (points: Pt[]) => { lctx.beginPath(); points.forEach(([x, y], i) => i ? lctx.lineTo(Math.round(X(x)) + 0.5, Math.round(Y(y)) + 0.5) : lctx.moveTo(Math.round(X(x)) + 0.5, Math.round(Y(y)) + 0.5)); lctx.stroke(); };
      SOURCES.forEach(src => line([src, [BUS_A, src[1]]]));
      line([[BUS_A, SOURCES[0][1]], [BUS_A, SOURCES[2][1]]]); line([[BUS_A, HUB[1]], HUB, [BUS_B, HUB[1]]]);
      line([[BUS_B, ROWS[0]], [BUS_B, ROWS[ROWS.length - 1]]]); line([[BUS_C, ROWS[0]], [BUS_C, ROWS[ROWS.length - 1]]]);
      ROWS.forEach(y => line([[BUS_B, y], [BUS_C, y]]));
      DESTS.forEach(dest => line([[BUS_C, dest[1]], dest]));
      SOURCES.forEach(src => square(lctx, src, node, "#fff", "#a8a29e"));
      PHARMACIES.forEach(p => square(lctx, p, node, "#fff", "#a8a29e"));
      DESTS.forEach(dest => square(lctx, dest, node, "#fff", "#a8a29e"));
      square(lctx, HUB, Math.max(26, 44 * s), "#fff", "#002bff"); square(lctx, HUB, Math.max(9, 14 * s), "#002bff", "#002bff");
      label(lctx, "PRACTICES", X(SOURCES[0][0]) - node / 2, Y(SOURCES[0][1]) - node - 4, "#78716c");
      label(lctx, "SCRIPTLINKRX", X(HUB[0]), Y(HUB[1]) + Math.max(26, 44 * s) / 2 + 16, "#002bff", "center");
      label(lctx, "17 PARTNER PHARMACIES", X(PHARMACIES[0][0]) - node / 2, Y(ROWS[0]) - node - 4, "#78716c");
      label(lctx, "CLINIC", X(DESTS[0][0]) + node / 2, Y(DESTS[0][1]) - node - 4, "#78716c", "right");
      label(lctx, "PATIENT", X(DESTS[1][0]) + node / 2, Y(DESTS[1][1]) + node + 12, "#78716c", "right");
    };

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(layer, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const packet of packets) {
        const fade = packet.done !== null ? Math.max(0, 1 - (clock - packet.done) / 900) : 1;
        const end = Math.min(packet.dist, packet.cum[packet.cum.length - 1]);
        ctx.strokeStyle = `rgba(0, 43, 255, ${0.5 * fade})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(X(packet.path[0][0]), Y(packet.path[0][1]));
        for (let i = 1; i < packet.path.length && packet.cum[i] <= end; i++) ctx.lineTo(X(packet.path[i][0]), Y(packet.path[i][1]));
        const [hx, hy] = pointAt(packet, end);
        ctx.lineTo(X(hx), Y(hy)); ctx.stroke();
        if (end >= packet.cum[6]) square(ctx, PHARMACIES[packet.pharmacy], node, `rgba(0, 43, 255, ${fade})`, "#002bff");
        if (packet.done !== null) square(ctx, DESTS[packet.dest], node, `rgba(0, 43, 255, ${fade})`, "#002bff");
        if (packet.wait > 0 && end === packet.cum[3]) { ctx.strokeStyle = "rgba(0, 43, 255, 0.25)"; const r = Math.max(36, 60 * s) / 2; ctx.strokeRect(X(HUB[0]) - r, Y(HUB[1]) - r, r * 2, r * 2); }
        if (packet.done === null) { ctx.fillStyle = end > packet.cum[6] ? "#1a194c" : "#002bff"; ctx.fillRect(X(hx) - 3.5, Y(hy) - 3.5, 7, 7); }
      }
    };

    const step = (time: number) => {
      const dt = Math.min(64, last ? time - last : 16);
      last = time; clock += dt; spawn -= dt;
      if (spawn <= 0 && packets.length < 4) { packets.push(makePacket(Math.floor(Math.random() * 3), Math.floor(Math.random() * 17), Math.floor(Math.random() * 2))); spawn = 1500; }
      for (const packet of packets) {
        const total = packet.cum[packet.cum.length - 1];
        if (packet.wait > 0) { packet.wait -= dt; continue; }
        const before = packet.dist;
        packet.dist = Math.min(total, packet.dist + dt * SPEED);
        for (const [vertex, hold] of HOLDS) if (before < packet.cum[vertex] && packet.dist >= packet.cum[vertex]) { packet.dist = packet.cum[vertex]; packet.wait = hold; }
        if (packet.dist >= total && packet.done === null) packet.done = clock;
      }
      packets = packets.filter(packet => packet.done === null || clock - packet.done < 900);
      draw();
      frame = window.requestAnimationFrame(step);
    };
    const run = () => {
      const go = visible && !document.hidden && !reduced;
      if (go && !frame) { last = 0; frame = window.requestAnimationFrame(step); }
      if (!go && frame) { window.cancelAnimationFrame(frame); frame = 0; }
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height; dpr = Math.min(2, window.devicePixelRatio || 1);
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      const wide = window.matchMedia("(min-width: 1041px)").matches; // canvas sits behind the copy; draw on the right half
      s = wide ? Math.min((w * 0.5) / NW, (h - 56) / NH) : Math.min((w - 24) / NW, (h - 24) / NH);
      ox = wide ? w - NW * s - 32 : (w - NW * s) / 2; oy = (h - NH * s) / 2;
      node = Math.max(7, 12 * s);
      paintLayer();
      draw();
    };
    const sizer = new ResizeObserver(resize);
    sizer.observe(canvas);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", run);
    document.fonts?.ready.then(() => { if (alive) resize(); });
    return () => { alive = false; sizer.disconnect(); observer.disconnect(); document.removeEventListener("visibilitychange", run); if (frame) window.cancelAnimationFrame(frame); };
  }, [reduced]);
  return <canvas ref={ref} className="pin-canvas" role="img" aria-label="Schematic: orders travel from practices through ScriptLinkRx to one of 17 partner pharmacies, then on to the clinic or the patient." />;
}

/* ---------- How it works: one order, four hops ---------- */

export function HowItWorks({ reduced }: { reduced: boolean }) {
  const [ref, onScreen] = useOnScreen<HTMLDivElement>(0.35);
  const [step, setStep] = useState(() => (reduced ? route.length - 1 : 0));
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const running = !reduced && !paused && !hover && onScreen;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(current => (current + 1) % route.length), step === route.length - 1 ? 3800 : 2700);
    return () => window.clearTimeout(timer);
  }, [step, running]);
  const pick = (index: number) => { setStep(index); setPaused(true); };

  return <div ref={ref} className="pin-how" style={{ "--pin-step": step } as CSSProperties} onPointerEnter={event => { if (event.pointerType === "mouse") setHover(true); }} onPointerLeave={() => setHover(false)}>
    <div className="pin-how-bar">
      <p><span className="pin-dot" aria-hidden="true" />One order, four hops <em>Illustrative order · patient in Texas</em></p>
      {!reduced && <button type="button" className="pin-how-toggle" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? "Play" : "Pause"}</button>}
    </div>
    <ol className="pin-route">
      {route.map((item, index) => <li key={item.tag} data-state={index < step ? "done" : index === step ? "now" : "next"} aria-current={index === step ? "step" : undefined}>
        <span className="pin-route-icon">{item.icon ? <item.icon size={20} strokeWidth={1.25} aria-hidden="true" /> : <img src={landingAsset("new_logo.svg")} width="22" height="18" alt="" />}</span>
        <span className="pin-route-tag">{String(index + 1).padStart(2, "0")} · {item.tag}</span>
        <strong>{item.node}</strong>
        <small>{item.role}</small>
        <em>{index <= step ? <><Check size={11} strokeWidth={2.5} aria-hidden="true" />{item.status}</> : "Waiting"}</em>
        <p className="pin-route-text">{item.text}</p>
        {index < route.length - 1 && <span className="pin-wire" aria-hidden="true">{index === step - 1 && !reduced && <i key={step} className="pin-packet" />}</span>}
      </li>)}
    </ol>
    <div className="pin-how-cols">
      {route.map((item, index) => <button key={item.tag} type="button" className="pin-how-col" aria-pressed={index === step} onClick={() => pick(index)}>
        <span className="pin-how-tag">{String(index + 1).padStart(2, "0")} · {item.tag}</span>
        <span className="pin-how-metric"><b>{item.metric}</b><small>{item.caption}</small></span>
        <span className="pin-how-text">{item.text}</span>
      </button>)}
    </div>
    <div className="pin-how-indicator" aria-hidden="true"><i /></div>
  </div>;
}

/* ---------- Orders console (illustrative) ---------- */

export function OrdersConsole() {
  const [filter, setFilter] = useState<"all" | "503A" | "503B">("all");
  const [selected, setSelected] = useState(orders[0].id);
  const list = orders.filter(order => filter === "all" || order.kind === filter);
  const current = orders.find(order => order.id === selected) ?? orders[0];
  const choose = (next: "all" | "503A" | "503B") => {
    setFilter(next);
    const visible = orders.filter(order => next === "all" || order.kind === next);
    if (!visible.some(order => order.id === selected)) setSelected(visible[0].id);
  };
  return <figure className="pin-console" aria-label="Illustrative preview of the orders list in ScriptLinkRx">
    <div className="pin-console-top"><span><img src={landingAsset("new_logo.svg")} width="16" height="13" alt="" />ScriptLinkRx · Orders</span></div>
    <div className="pin-console-app">
      <div className="pin-console-side" aria-hidden="true">
        <p>Ordering</p>
        <ul>{consoleSide.map(([Icon, text]) => <li key={text} data-on={text === "Orders"}><Icon size={14} strokeWidth={1.5} />{text}</li>)}</ul>
        <p>Account</p>
        <ul><li><Building2 size={14} strokeWidth={1.5} />Example Clinic</li></ul>
      </div>
      <div className="pin-console-main">
        <div className="pin-console-head"><strong>Orders <span>({list.length})</span></strong><span className="pin-console-new" aria-hidden="true"><Plus size={13} />New order</span></div>
        <div className="pin-console-tabs" role="group" aria-label="Filter orders">
          {(["all", "503A", "503B"] as const).map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => choose(item)}>{item === "all" ? "All" : item}<em>{orders.filter(order => item === "all" || order.kind === item).length}</em></button>)}
        </div>
        <div className="pin-console-row pin-console-th" aria-hidden="true"><span>Order</span><span>Status</span><span>Type</span><span>Ships to</span></div>
        <ul className="pin-console-list">{list.map(order => <li key={order.id}>
          <button type="button" className="pin-console-row" aria-pressed={order.id === current.id} onClick={() => setSelected(order.id)}>
            <span><b>{order.product}</b><small>{order.id} · {order.who}</small></span>
            <span className="pin-stage" data-stage={order.stage}><i />{stages[order.stage]}</span>
            <span className="pin-kind">{order.kind}</span>
            <span className="pin-ships">{order.ships}</span>
          </button>
        </li>)}</ul>
      </div>
      <div className="pin-console-detail" aria-live="polite">
        <p className="pin-console-id">{current.id} · {current.kind}</p>
        <strong>{current.product}</strong>
        <dl>
          <div><dt>For</dt><dd>{current.who}</dd></div>
          <div><dt>Filled by</dt><dd>{current.logo ? <img src={current.logo} alt="" loading="lazy" /> : <Building2 size={14} aria-hidden="true" />}{current.pharmacy}</dd></div>
          <div><dt>Ships to</dt><dd>{current.ships}</dd></div>
        </dl>
        <ol className="pin-console-track">{stages.map((stage, index) => <li key={stage} data-state={index < current.stage ? "done" : index === current.stage ? "now" : "next"}><i>{index <= current.stage && <Check size={10} strokeWidth={3} aria-hidden="true" />}</i>{stage}</li>)}</ol>
      </div>
    </div>
    <figcaption>Illustrative preview. Patients and orders are fictional.</figcaption>
  </figure>;
}

/* ---------- 503A or 503B: a sentence that resolves to a route ---------- */

export function Sourcing() {
  const [kind, setKind] = useState<"503A" | "503B">("503A");
  const [ship, setShip] = useState<"patient" | "clinic">("patient");
  const patient = kind === "503A";
  const rows = sourcingRows[kind].map(([term, value]) => [term, patient && term === "Ships to" && ship === "clinic" ? sourcingClinic : value]);
  return <div className="pin-builder">
    <div className="pin-builder-ask">
      <p className="pin-builder-sentence">
        <label htmlFor="pin-kind">I’m ordering</label>{" "}
        <span className="pin-select"><select id="pin-kind" value={kind} onChange={event => setKind(event.target.value === "503B" ? "503B" : "503A")}><option value="503A">for one named patient</option><option value="503B">office-use stock</option></select><ChevronDown size={18} aria-hidden="true" /></span>{" "}
        <label htmlFor="pin-ship">to ship to</label>{" "}
        <span className="pin-select"><select id="pin-ship" value={patient ? ship : "practice"} disabled={!patient} onChange={event => setShip(event.target.value === "clinic" ? "clinic" : "patient")}>{patient ? <><option value="patient">the patient</option><option value="clinic">the clinic</option></> : <option value="practice">my practice</option>}</select><ChevronDown size={18} aria-hidden="true" /></span>
      </p>
      <p className="pin-builder-hint">{sourcingHint}</p>
      <div className="pin-links">{sourcingGuides.map(link => <a key={link.href} href={link.href}>{link.label} <ArrowUpRight size={15} aria-hidden="true" /></a>)}</div>
    </div>
    <div className="pin-builder-result" aria-live="polite">
      <p className="pin-chip">{`{${kind}}`}</p>
      <dl>{rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </div>;
}

/* ---------- Shell: announcement (optional), header, the variant's sections, footer ---------- */

export function PineconeShell({ version, onVersionChange, nav = navigation, footer = footerGroups, notice, children }: { version: LandingVersion; onVersionChange: (version: LandingVersion) => void; nav?: PineNavItem[]; footer?: PineFooterGroup[]; notice?: ReactNode; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [noticeOpen, setNoticeOpen] = useState(true);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } };
    const wide = window.matchMedia("(min-width: 1041px)");
    const resize = () => { if (wide.matches) setMenuOpen(false); };
    document.addEventListener("keydown", close); wide.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", close); wide.removeEventListener("change", resize); };
  }, [menuOpen]);

  return <>
    {notice && noticeOpen && <div className="pin-notice">
      <p>{notice}</p>
      <button type="button" aria-label="Dismiss announcement" onClick={() => setNoticeOpen(false)}><X size={14} /></button>
    </div>}

    <header className="pin-header">
      <div className="pin-wrap pin-header-row">
        <Brand />
        <nav className="pin-nav" aria-label="Main navigation">{nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
        <div className="pin-header-actions">
          <VersionMenu value={version} onChange={onVersionChange} />
          <a className="pin-hbtn pin-header-login" href="?view=login">Log in</a>
          <a className="pin-hbtn pin-hbtn-blue pin-header-demo" href="?view=request-demo">Book a demo</a>
          <button ref={menuButton} className="pin-menu-button" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="pin-mobile-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="pin-mobile-nav" className="pin-mobile-nav" aria-label="Mobile navigation" onClick={() => setMenuOpen(false)}>
        {nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
        <a href="?view=login">Log in</a>
        <a className="pin-hbtn pin-hbtn-blue" href="?view=request-demo">Book a demo</a>
        <a className="pin-hbtn" href="?view=register">Get started</a>
      </nav>}
    </header>

    {children}

    <footer className="pin-footer">
      <div className="pin-wrap">
        <div className="pin-footer-top">
          <div className="pin-footer-brand"><Brand /><p>{footerBlurb}</p><a href="mailto:hello@scriptlinkrx.com">hello@scriptlinkrx.com</a></div>
          {footer.map(group => <div key={group.label} className="pin-footer-group"><strong>{group.label}</strong>{group.links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
        </div>
        <p className="pin-footer-legal">{footerLegal}</p>
        <div className="pin-footer-bottom"><span>© {new Date().getFullYear()} ScriptLinkRx. All rights reserved.</span><div><a href={`${SITE}/privacy-policy`}>Privacy Policy</a><a href={`${SITE}/terms-and-services`}>Terms and Services</a><a href="#hero">Back to top</a></div></div>
      </div>
    </footer>
  </>;
}
