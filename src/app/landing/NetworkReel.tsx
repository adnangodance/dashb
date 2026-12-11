import { useEffect, useRef, type CSSProperties } from "react";
import { partnerCount } from "./LandingInteractions";
import { PortalRails } from "./PortalRails";
import "./NetworkReel.css";

// A scroll-pinned, full-width white scene for the Current design, placed after "Trusted by": two
// PortalRails plays first (pharmacies on rails running together into one), then two sentences rise
// in together and light up letter by letter (after Terminal yard's manifesto). Progress is written
// to --p; NetworkReel.css holds the timeline. Earlier versions had a map and took over from the
// hero (holding and dissolving it); both were removed at the user's request.
const vars = (values: Record<string, string | number>) => values as CSSProperties;

const lines = [
  `${partnerCount} pharmacies used to mean ${partnerCount} logins, ${partnerCount} workflows and a stack of vendors…`,
  "…now it is one login, one workflow, one connected platform.",
];

// Letters light up one by one across both sentences, so each letter gets its place in the whole
// text; words stay whole so a line never breaks inside one.
const letterIndex = lines.map((_, index) => lines.slice(0, index).reduce((sum, line) => sum + line.replace(/ /g, "").length, 0));
const offsets = lines.map(line => line.split(" ").map((_, index, words) => words.slice(0, index).reduce((sum, word) => sum + word.length, 0)));
const letterCount = lines.reduce((sum, line) => sum + line.replace(/ /g, "").length, 0);

export function NetworkReel() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      const box = section.getBoundingClientRect();
      const travel = Math.max(1, box.height - window.innerHeight);
      const p = reduced.matches ? 1 : Math.min(1, Math.max(0, -box.top / travel));
      section.style.setProperty("--p", p.toFixed(4));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const still = () => { section.dataset.still = String(reduced.matches); schedule(); };
    still();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", still);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", still);
    };
  }, []);

  return <section ref={ref} className="slrx-nr" aria-labelledby="slrx-nr-title">
    <div className="slrx-nr-pin">
      <h2 id="slrx-nr-title" className="slrx-nr-kick">The network</h2>

      <PortalRails />

      <div className="slrx-nr-lines" style={vars({ "--n": letterCount })}>
        {lines.map((line, lineIndex) => {
          const words = line.split(" ");
          return <p key={line} aria-label={line}>
            {words.map((word, wordIndex) => <span key={wordIndex} className="slrx-nr-word" data-accent={lineIndex === lines.length - 1 && wordIndex >= words.length - 3 ? "" : undefined} aria-hidden="true">
              {Array.from(word).map((char, charIndex) => <span key={charIndex} style={vars({ "--i": letterIndex[lineIndex] + offsets[lineIndex][wordIndex] + charIndex })}>{char}</span>)}
            </span>)}
          </p>;
        })}
      </div>

      <p className="slrx-nr-hint" aria-hidden="true">Scroll<i /></p>
    </div>
  </section>;
}
