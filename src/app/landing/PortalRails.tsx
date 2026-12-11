import type { CSSProperties } from "react";
import { KeyRound } from "lucide-react";
import { partnerCount } from "./LandingInteractions";
import rush from "../../assets/pharmacies/rush.png";
import pharmko from "../../assets/pharmacies/pharmko.png";
import striker from "../../assets/pharmacies/striker.png";
import precision from "../../assets/pharmacies/precision.png";
import thesis from "../../assets/pharmacies/thesis.png";
import vios from "../../assets/pharmacies/vios.png";
import dca from "../../assets/pharmacies/dca.png";
import wells from "../../assets/pharmacies/wells.png";
import "./PortalRails.css";

// The opening beat of NetworkReel's pinned scene, made to look and move the way Version 25's story
// does (the user asked for the same effect on 2026-12-11): partner pharmacies hang on vertical
// rails, each with its own login, around one line of text, and drift with the scroll; then, as in
// V25, they part to the sides and fade while the line lifts away, and NetworkReel's two sentences
// take over. Driven by the section's --p (see PortalRails.css for the timeline).
const vars = (values: Record<string, string | number>) => values as CSSProperties;

// x / y: place on the stage in percent. speed: how far the pill drifts as the page scrolls.
const portals = [
  { name: "Rush Pharmacy", image: rush, x: 27, y: 14, speed: 1 },
  { name: "Pharmko Pharmacy", image: pharmko, x: 71, y: 20, speed: .6 },
  { name: "Striker Pharmacy", image: striker, x: 12, y: 29, speed: .5 },
  { name: "Precision Compounding", image: precision, x: 87, y: 33, speed: .9 },
  { name: "Thesis Pharmacy", image: thesis, x: 17, y: 67, speed: .8 },
  { name: "VIOS Pharmacy", image: vios, x: 81, y: 72, speed: .5 },
  { name: "DCA Pharmacy", image: dca, x: 33, y: 81, speed: 1.1 },
  { name: "Wells Pharmacy", image: wells, x: 66, y: 87, speed: .7 },
];

const lead = "Your practice orders from".split(" ");
const tail = [String(partnerCount), "pharmacies"];
export function PortalRails() {
  return <div className="slrx-pr">
    <div className="slrx-pr-rails" aria-hidden="true">
      {portals.map((item, index) => <i key={item.name} style={vars({ "--x": item.x, "--n": index })} />)}
    </div>

    <ul className="slrx-pr-pills" aria-hidden="true">
      {portals.map((item, index) => <li key={item.name} style={vars({ "--x": item.x, "--y": item.y, "--s": item.speed, "--side": item.x < 50 ? -1 : 1, "--n": index })}>
        <div>
          <img src={item.image} alt="" width="22" height="22" loading="lazy" decoding="async" />
          <strong>{item.name}</strong>
          <span><KeyRound size={11} strokeWidth={2} />Own login</span>
        </div>
      </li>)}
    </ul>

    <p className="slrx-pr-line" aria-label={`${lead.join(" ")} ${tail.join(" ")}`}>
      {[...lead, ...tail].map((word, index) => <span key={index} aria-hidden="true" data-accent={index >= lead.length ? "" : undefined} style={vars({ "--i": index })}>{word}</span>).flatMap((node, index) => index === lead.length - 1 ? [node, <br key="br" />] : [node])}
    </p>
  </div>;
}
