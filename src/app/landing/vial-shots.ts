import fits from "../../assets/vial-shots/vial-shots.json";
import propionateTexture from "../../assets/vial-shots/testosterone-cypionate-propionate.jpg?url";
import glutathioneTexture from "../../assets/vial-shots/glutathione.jpg?url";
import triMixTexture from "../../assets/vial-shots/tri-mix.jpg?url";

/**
 * How the 3D vial is fitted to one product shot. All the shots are the same vial photographed the
 * same way, so one model serves them all: `build_vial_shots.py` (in assets/vial-shots) measures each
 * shot against the Testosterone Cypionate one, which was fitted by hand.
 */
export type VialFit = {
  /** The cap-and-label texture: the shot aligned to the model's front projection. Absent: the model's own. */
  texture?: string;
  /** What bursts out: golden oil, or a clear solution. */
  liquid: "oil" | "water";
  /** The shot's size in pixels, and where mesh x = 0 / y = 0 fall in it and how many pixels a mesh unit spans. */
  frame: { width: number; height: number; x0: number; xScale: number; y0: number; yScale: number };
  /** The cap's box in the shot, in pixels. */
  cap: { left: number; right: number; top: number; bottom: number };
  /** The glass above the label, narrowed to the shot's shoulder and neck: x/z scale every `step` from `from`
   *  (mesh y), a shift to the neck's centre, and the neck's inner radius once fitted. */
  neck: { from: number; step: number; shift: number; bore: number; scale: number[] };
};

export type VialId = "testosterone-cypionate" | "testosterone-cypionate-propionate" | "glutathione" | "tri-mix";

const textures: Record<VialId, string | undefined> = {
  "testosterone-cypionate": undefined,
  "testosterone-cypionate-propionate": propionateTexture,
  glutathione: glutathioneTexture,
  "tri-mix": triMixTexture,
};

export function vialFit(id: VialId): VialFit {
  const fit = fits[id];
  return {
    texture: textures[id],
    liquid: fit.liquid === "water" ? "water" : "oil",
    frame: fit.frame,
    cap: fit.cap,
    neck: fit.neck,
  };
}
