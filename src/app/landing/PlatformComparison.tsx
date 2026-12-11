import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Building2, Check, Pause, Play } from "lucide-react";
import { landingAsset } from "./assets";
import { partnerCount } from "./LandingInteractions";
import firstChoice from "@/assets/pharmacies/first-choice.png";
import dca from "@/assets/pharmacies/dca.png";
import lush from "@/assets/pharmacies/lush.png";
import nationalHealthRx from "@/assets/pharmacies/national-health-rx.png";
import optimalBalance from "@/assets/pharmacies/optimal-balance.png";
import pharmko from "@/assets/pharmacies/pharmko.png";
import precision from "@/assets/pharmacies/precision.png";
import rush from "@/assets/pharmacies/rush.png";
import springCreek from "@/assets/pharmacies/spring-creek.png";
import striker from "@/assets/pharmacies/striker.png";
import thesis from "@/assets/pharmacies/thesis.png";
import vios from "@/assets/pharmacies/vios.png";
import wells from "@/assets/pharmacies/wells.png";
import "./PlatformComparison.css";
import "./PlatformComparisonCurrent.css";

type Mode = "old" | "connected";
type Point = { x: number; y: number };
type Layout = { w: number; h: number; clinic: Point; hub: Point; hubR: number; nodes: Point[] };

type Pharmacy = { label: string; name: string; src: string; channel: "Fax" | "Portal" | "Phone" | "Email"; crop?: "left" };

// All 16 partners: the catalog icons plus the three that appear only in the public directory (partners.json).
const PHARMACIES: Pharmacy[] = [
  { label: "1st Choice", name: "1st Choice Compounding Pharmacy", src: firstChoice, channel: "Fax" },
  { label: "Carie Boyd", name: "Carie Boyd Pharmaceuticals", src: landingAsset("partner-14.svg"), channel: "Portal", crop: "left" },
  { label: "DCA", name: "DCA Pharmacy", src: dca, channel: "Portal" },
  { label: "Emerald", name: "Emerald Compounding Pharmacy", src: landingAsset("partner-12.png"), channel: "Portal" },
  { label: "Lush", name: "Lush Pharmacy", src: lush, channel: "Phone" },
  { label: "National Health RX", name: "National Health RX", src: nationalHealthRx, channel: "Email" },
  { label: "Optimal Balance", name: "Optimal Balance Pharmacy", src: optimalBalance, channel: "Portal" },
  { label: "Pharmko", name: "Pharmko Pharmacy", src: pharmko, channel: "Fax" },
  { label: "Precision", name: "Precision Fulfillment Pharmacy", src: precision, channel: "Portal" },
  { label: "Rush FL", name: "Rush Pharmacy FL", src: rush, channel: "Portal" },
  { label: "Rush TX", name: "Rush Pharmacy TX", src: rush, channel: "Portal" },
  { label: "Spring Creek", name: "Spring Creek Pharmacy", src: springCreek, channel: "Portal" },
  { label: "Striker", name: "Striker Pharmacy", src: striker, channel: "Portal" },
  { label: "Thesis", name: "Thesis Pharmacy", src: thesis, channel: "Portal" },
  { label: "VIOS", name: "VIOS Pharmacy", src: vios, channel: "Portal" },
  { label: "Wells", name: "Wells Pharmacy", src: wells, channel: "Portal" },
];
const OLD_TILT = [-.8, .5, -.3, .9, -.6, .3, .7];

// The section's original intro, split into its three promises.
const POINTS = [
  { title: "One catalog", body: "Every compounding pharmacy has its own portal and pricing sheet. ScriptLinkRx puts them in one catalog." },
  { title: "One checkout", body: "One login and one checkout, instead of a portal, fax line or phone call for each pharmacy." },
  { title: "One dashboard", body: "Every partner pharmacy in one dashboard. Add partners without adding work." },
];

// Mirrors the original comparison rows; no new claims.
const metrics = [
  { label: "Logins", old: String(partnerCount), connected: "1" },
  { label: "Workflows", old: String(partnerCount), connected: "1" },
  { label: "Platforms", old: "Many", connected: "1" },
  { label: "Overhead", old: "High", connected: "Lower" },
];

const copy = {
  old: { title: ["Complex. Costly.", "Hard to scale."], note: "Every pharmacy you add is another portal, another invoice and another inbox to watch.", clinic: `${partnerCount} logins to juggle` },
  connected: { title: ["Simple. Unified.", "Built for growth."], note: "Same network of pharmacies, one connected workflow. Add partners without adding work.", clinic: "1 login · 1 checkout" },
} as const;

const DOT_COLORS = ["#3f9b5f", "#c0457a", "#d9822b", "#3d6fd8", "#7c5cd6", "#1f8a8a", "#c24e4e", "#b7791f"];

// Desktop: clinic on the left, hub in the middle, every pharmacy in one column on the right.
const ROW = 42;
const DESKTOP_H = ROW * (PHARMACIES.length - 1) + 72;
const DESKTOP: Layout = {
  w: 1100, h: DESKTOP_H, clinic: { x: 130, y: DESKTOP_H / 2 }, hub: { x: 450, y: DESKTOP_H / 2 }, hubR: 40,
  nodes: PHARMACIES.map((_, i) => ({ x: 750, y: DESKTOP_H / 2 + (i - (PHARMACIES.length - 1) / 2) * ROW })),
};

// Phones: clinic on top, hub in the middle, pharmacies in a two-column grid fed by one line down the middle.
const MOBILE_ROW = 62;
const MOBILE_CARD_HALF = 360 * .44 / 2; // cards are 44cqw wide on phones
const MOBILE: Layout = {
  w: 360, h: 300 + (Math.ceil(PHARMACIES.length / 2) - 1) * MOBILE_ROW + 32, clinic: { x: 180, y: 50 }, hub: { x: 180, y: 190 }, hubR: 30,
  nodes: PHARMACIES.map((_, i) => ({ x: i % 2 ? 271 : 89, y: 300 + Math.floor(i / 2) * MOBILE_ROW })),
};

const MOBILE_QUERY = "(max-width: 760px)";

function useLayout() {
  const [mobile, setMobile] = useState(() => typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches);
  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return mobile ? MOBILE : DESKTOP;
}

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

// `points`: the three "One catalog / One checkout / One dashboard" cards under the heading. The
// Current design turns them off (the user asked to remove them there on 2026-12-11).
// `squareDots`: the signals travelling along the lines are small squares turned to face the way they
// go, instead of round dots, and they take 1.6 times as long to run their lines (the Current design, where
// the user asked for both on 2026-12-11).
export function PlatformComparison({ points = true, squareDots = false }: { points?: boolean; squareDots?: boolean }) {
  // One signal: a round dot, or a square that follows its line's direction.
  const Signal = squareDots ? "rect" : "circle";
  const signalShape = squareDots ? { x: -3, y: -3, width: 6, height: 6 } : { r: 3.2 };
  const signalTurn = squareDots ? "auto" : undefined;
  const slow = squareDots ? 1.6 : 1; // how much longer a signal takes to run its line
  const layout = useLayout();
  const mobile = layout === MOBILE;
  const [mode, setMode] = useState<Mode>("connected");
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);
  const touched = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const connected = mode === "connected";
  const { clinic, hub, hubR, nodes, w, h } = layout;

  // First time the stage scrolls into view, show the old way briefly, then transform it.
  useEffect(() => {
    const section = sectionRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(motion.matches);
    if (!section || motion.matches) return;
    let timer = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || touched.current) return;
      observer.disconnect();
      setMode("old");
      timer = window.setTimeout(() => { if (!touched.current) setMode("connected"); }, 2200);
    }, { threshold: .45 });
    observer.observe(section);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (paused) svg.pauseAnimations(); else svg.unpauseAnimations();
  }, [paused, mobile]);

  const choose = (value: Mode) => { touched.current = true; setMode(value); };

  // Connections: dotted lines through the hub for the network, tangled direct lines for the old way.
  const trunk = mobile
    ? `M${clinic.x},${clinic.y + 34} L${hub.x},${hub.y - hubR - 6}`
    : `M${clinic.x + 106},${clinic.y} L${hub.x - hubR - 6},${hub.y}`;
  const branch = (n: Point) => {
    if (mobile) {
      const edge = n.x < hub.x ? n.x + MOBILE_CARD_HALF : n.x - MOBILE_CARD_HALF;
      return `M${hub.x},${hub.y + hubR + 6} L${hub.x},${n.y - 10} Q${hub.x},${n.y} ${edge},${n.y}`;
    }
    const dx = n.x - hub.x, dy = n.y - hub.y, len = Math.hypot(dx, dy);
    return `M${hub.x + (dx / len) * (hubR + 6)},${hub.y + (dy / len) * (hubR + 6)} L${n.x - 3},${n.y}`;
  };
  const tangle = (n: Point, i: number) => {
    const bend = (i % 2 ? -1 : 1) * (40 + (i % 3) * 34);
    return mobile
      ? `M${clinic.x},${clinic.y + 34} C${clinic.x + bend * 1.6},${clinic.y + 150} ${n.x - bend},${n.y - 150} ${n.x},${n.y - 26}`
      : `M${clinic.x + 106},${clinic.y} C${clinic.x + 230 + i * 12},${clinic.y + bend * 2.2} ${n.x - 230 + i * 8},${n.y - bend * 1.4} ${n.x - 3},${n.y}`;
  };

  return (
    <section ref={sectionRef} className="slrx-comparison" id="old-vs-new" aria-labelledby="slrx-comparison-heading" data-mode={mode} data-paused={paused || undefined}>
      <header className="slrx-comparison-header">
        <p className="sx-kick">Old vs new</p>
        <h2 id="slrx-comparison-heading">One connection. Every pharmacy.</h2>
        {points && <div className="slrx-comparison-points">
          {POINTS.map(point => <div key={point.title}>
            <h3>{point.title}</h3>
            <p>{point.body}</p>
          </div>)}
        </div>}
        <div className="slrx-comparison-toggle" role="group" aria-label="Compare workflows">
          <span className="slrx-comparison-toggle-thumb" aria-hidden="true" />
          <button type="button" aria-pressed={!connected} onClick={() => choose("old")}>The old way</button>
          <button type="button" aria-pressed={connected} onClick={() => choose("connected")}>With ScriptLinkRx</button>
        </div>
      </header>

      <div className="slrx-net">
        <div className="slrx-net-panel"><div className="slrx-net-stage" style={{ aspectRatio: `${w} / ${h}` }}>
          <svg ref={svgRef} className="slrx-net-lines" viewBox={`0 0 ${w} ${h}`} aria-hidden="true" key={mobile ? "m" : "d"}>
            <g className="slrx-net-old">
              {nodes.map((n, i) => <path key={i} d={tangle(n, i)} className="slrx-net-tangle" style={{ animationDelay: `${i * -.4}s` }} />)}
            </g>

            <g className="slrx-net-new">
              <path id="slrx-net-trunk" d={trunk} className="slrx-net-dots" />
              {nodes.map((n, i) => <path key={i} id={`slrx-net-b${i}`} d={branch(n)} className="slrx-net-dots" />)}
              {!reduced && <>
                {[0, 1].map(k => <Signal key={`t${k}`} {...signalShape} fill="#1a1a1a">
                  <animateMotion dur={`${2 * slow}s`} begin={`${k * slow}s`} repeatCount="indefinite" rotate={signalTurn}><mpath href="#slrx-net-trunk" /></animateMotion>
                </Signal>)}
                {nodes.map((_, i) => <Signal key={`p${i}`} {...signalShape} fill={DOT_COLORS[i % DOT_COLORS.length]}>
                  <animateMotion dur={`${(mobile ? 1.8 + Math.floor(i / 2) * .3 : 2.8) * slow}s`} begin={`${((i * .41) % 2.8) * slow}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".4 0 .2 1" rotate={signalTurn}><mpath href={`#slrx-net-b${i}`} /></animateMotion>
                </Signal>)}
              </>}
            </g>
          </svg>

          <div className="slrx-net-clinic" style={{ left: pct(clinic.x, w), top: pct(clinic.y, h) }}>
            <span className="slrx-net-clinic-icon"><Building2 size={18} strokeWidth={1.8} /></span>
            <span className="slrx-net-clinic-text">
              <strong>Your clinic</strong>
              <small key={mode}>{copy[mode].clinic}</small>
            </span>
          </div>

          <div className="slrx-net-hub" style={{ left: pct(hub.x, w), top: pct(hub.y, h), width: pct(hubR * 2, w) }} aria-hidden="true">
            <img src={landingAsset("new_logo.svg")} alt="" width="30" height="24" />
          </div>

          <ul className="slrx-net-pharmacies" aria-label={`All ${partnerCount} partner pharmacies`}>
            {PHARMACIES.map((pharmacy, i) => <li key={pharmacy.name} className="slrx-net-card" title={pharmacy.name}
              style={{ left: pct(nodes[i].x, w), top: pct(nodes[i].y, h), "--i": i, "--tilt": `${OLD_TILT[i % OLD_TILT.length]}deg` } as CSSProperties}>
              <img src={pharmacy.src} alt="" data-crop={pharmacy.crop} />
              <span className="slrx-net-card-text">
                <strong>{pharmacy.label}</strong>
                <small>{connected ? "Connected" : pharmacy.channel === "Portal" ? "Separate login" : `By ${pharmacy.channel.toLowerCase()}`}</small>
              </span>
              <span className="slrx-net-check" aria-hidden="true">{connected && <Check size={11} strokeWidth={3.2} />}</span>
            </li>)}
          </ul>

          <p className="slrx-net-caption">
            <strong key={mode}>{copy[mode].title[0]} <span>{copy[mode].title[1]}</span></strong>
          </p>

          {!reduced && <button type="button" className="slrx-net-pause" onClick={() => setPaused(p => !p)} aria-label={paused ? "Play animation" : "Pause animation"}>
            {paused ? <Play size={11} fill="currentColor" strokeWidth={0} /> : <Pause size={11} fill="currentColor" strokeWidth={0} />}
          </button>}
        </div></div>

        <div className="slrx-net-metrics" aria-live="polite">
          <div className="slrx-net-metric">
            <span className="slrx-net-metric-label">Partner pharmacies</span>
            <strong>{partnerCount}</strong>
            <small>{connected ? "One network" : "Managed one by one"}</small>
          </div>
          {metrics.map(metric => <div key={metric.label} className="slrx-net-metric">
            <span className="slrx-net-metric-label">{metric.label}</span>
            <strong key={mode} className="slrx-net-metric-value">{connected ? metric.connected : metric.old}</strong>
            <small>{connected ? `Was ${metric.old.toLowerCase()}` : "Today"}</small>
          </div>)}
        </div>
        <p className="slrx-net-note">{copy[mode].note}</p>
      </div>
    </section>
  );
}
