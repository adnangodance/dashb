import { useEffect, useRef, useState } from "react";
import { Bell, ClipboardCheck, FlaskConical, Truck, UserRound } from "lucide-react";
import { JourneyScenes } from "./JourneyScenes";
import journey from "./journey.json";
import "./JourneyFlow.css";

// "How it works" for the Current design, laid out like Version 2's journey card (OnaLanding
// #how-it-works): the animated scene on the left; on the right the step's description above a
// compact list of the five steps. Drawn in Current's sharp style: square corners, hairlines,
// mono step numbers, the navy button, and the sunlit scene wall Current already uses.
const icons = [UserRound, ClipboardCheck, FlaskConical, Truck, Bell];
const STEP_MS = 5200;

export function JourneyFlow() {
  const cardRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<HTMLOListElement>(null);
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  // Steps advance on their own while the card is on screen and nobody is pointing at or focused
  // in it; the same clock fills the active row's progress line.
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    let visible = false;
    let elapsed = 0;
    let last = performance.now();
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: .25 });
    observer.observe(card);
    const tick = (now: number) => {
      const running = visible && !motion.matches && !document.hidden && !card.matches(":hover, :focus-within");
      if (running) elapsed += now - last;
      last = now;
      if (elapsed >= STEP_MS) { elapsed = 0; setIndex(value => (value + 1) % journey.length); }
      rowsRef.current?.style.setProperty("--flow-progress", String(Math.min(elapsed / STEP_MS, 1)));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const reset = () => { elapsed = 0; };
    card.addEventListener("flow:reset", reset);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); motion.removeEventListener("change", syncMotion); card.removeEventListener("flow:reset", reset); };
  }, []);

  const select = (step: number) => {
    setIndex(step);
    cardRef.current?.dispatchEvent(new Event("flow:reset"));
  };

  return <section className="slrx-journey slrx-flow" id="how-it-works" aria-labelledby="slrx-flow-heading">
    <header className="slrx-journey-header">
      <p className="sx-kick">How it works</p>
      <h2 id="slrx-flow-heading">From your practice<span>to your patient’s door.</span></h2>
      <p>One connected journey. Every step in view.</p>
    </header>

    <div className="slrx-flow-card" ref={cardRef}>
      <div className="slrx-flow-scene"><JourneyScenes index={index} reduced={reduced} /></div>
      <div className="slrx-flow-copy">
        <h3>Your order journey</h3>
        <p id="slrx-flow-detail" className="slrx-flow-detail"><span key={index} className="slrx-journey-copy-reveal">{journey[index].description}</span></p>
        <ol className="slrx-flow-rows" ref={rowsRef}>
          {journey.map((item, step) => {
            const Icon = icons[step];
            return <li key={item.title}>
              <button type="button" aria-pressed={step === index} aria-controls="slrx-flow-detail" onClick={() => select(step)}>
                <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                <span>{item.title}</span>
                <small aria-hidden="true">{String(step + 1).padStart(2, "0")}</small>
              </button>
            </li>;
          })}
        </ol>
        <a className="slrx-journey-demo" href="?view=request-demo">See it in action</a>
      </div>
    </div>
  </section>;
}
