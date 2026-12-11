import { useEffect, useRef, type CSSProperties } from "react";
import { landingAsset } from "./assets";
import partners from "./partners.json";
import { partnerCount } from "./LandingInteractions";
import "./LandingTrustGrid.css";

// "Trusted by" logo grid for the Current design, the same layout as the Terminal yard version
// (DockyardLanding .dk-logos): an 8-column hairline grid with + marks at the cell corners, a
// "+N more" tile, empty cells that fade out, and grey logos that take their colour on hover.
const emptyCells = 8;

export function LandingTrustGrid() {
  const gridRef = useRef<HTMLDivElement>(null);

  // Cells fade in one after another the first time the grid enters the viewport.
  // The hidden state is set from script, so the logos stay visible without it.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    grid.dataset.tgIn = "0";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      grid.dataset.tgIn = "1";
      observer.disconnect();
    }, { rootMargin: "0px 0px -8% 0px" });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  const more = partnerCount - partners.length;

  return <section id="our-partners" className="slrx-trust-grid" aria-labelledby="slrx-trust-grid-title">
    <h2 id="slrx-trust-grid-title">Trusted by leading compounding pharmacies</h2>
    <div ref={gridRef} className="slrx-trust-grid-cells">
      <ul>
        {partners.map((partner, index) => <li key={partner.image} style={{ "--i": index } as CSSProperties}>
          <img src={landingAsset(partner.image)} alt={partner.name} loading="lazy" decoding="async" />
        </li>)}
        {more > 0 && <li className="slrx-trust-grid-more" style={{ "--i": partners.length } as CSSProperties}><b>+{more}</b><span>more on the network</span></li>}
        {Array.from({ length: emptyCells }, (_, index) => <li key={`empty-${index}`} className="slrx-trust-grid-empty" aria-hidden="true" />)}
      </ul>
    </div>
    <p className="slrx-trust-grid-fine">Logos and trademarks are the property of their respective owners.</p>
  </section>;
}
