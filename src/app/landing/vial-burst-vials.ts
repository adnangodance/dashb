import testosteroneCypionate from "../../assets/landing-reference/testosterone-cypionate-503b.png";
import testosteroneCypionatePropionate from "../../assets/landing-reference/testosterone-cypionate-propionate-503b.png";
import glutathione from "../../assets/landing-reference/Product-image-6.png";
import triMix from "../../assets/landing-reference/Product-image-2.png";
import testosteroneCypionatePropionateLabel from "../../assets/testosterone-vial/labels/testosterone-cypionate-propionate.jpg";
import glutathioneLabel from "../../assets/testosterone-vial/labels/glutathione.jpg";
import triMixLabel from "../../assets/testosterone-vial/labels/tri-mix.jpg";

/**
 * What leaves the open neck: oil (a jet and drops), or solid pieces. `colours` are the pieces' looks,
 * each one colour or two (a capsule's two halves), as sRGB hex.
 */
export type VialBurstContents =
  | { kind: "oil" }
  | { kind: "capsules" | "tablets" | "pills"; colours: number[][] };

/**
 * One vial of the 503A / 503B cards: its product shot, and how the shared 3D vial is fitted to it.
 * The numbers come from `assets/testosterone-vial/measure_shot.py` (see the README there).
 */
export type VialSpec = {
  photo: string;
  alt: string;
  /** The shot aligned to the model's label and cap; without one, the model's own (the reference shot). */
  label?: string;
  /** Mesh x/y to shot pixels: column = x0 + x * xScale, row = y0 - y * yScale. */
  shot: { width: number; height: number; x0: number; xScale: number; y0: number; yScale: number };
  /** The cap's box in shot pixels. */
  cap: { left: number; right: number; top: number; bottom: number };
  /** The glass above the label, narrowed to the shot's shoulder and neck: x/z scale every `step` of height from `from`, and a shift to the neck's centre. */
  neck: { from: number; step: number; shift: number; scale: number[] };
  contents: VialBurstContents;
  /** Seconds after the card comes into view before this vial enters, so the vials go off one after another. */
  delay: number;
  seed: number;
};

export type VialName = "testosterone-cypionate" | "testosterone-cypionate-propionate" | "glutathione" | "tri-mix";

export const VIALS: Record<VialName, VialSpec> = {
  "testosterone-cypionate": {
    photo: testosteroneCypionate,
    alt: "Testosterone Cypionate vial",
    shot: { width: 1084, height: 1429, x0: 550.46, xScale: 646.99, y0: 680.13, yScale: 657.86 },
    cap: { left: 275, right: 815, top: 69, bottom: 277 },
    neck: {
      from: 0.3, step: 0.01, shift: -0.0107,
      scale: [1.0012, 1.0007, 0.9979, 0.9955, 0.9902, 0.9836, 0.9756, 0.9681, 0.9571, 0.9476, 0.936, 0.9239, 0.9141, 0.8986, 0.8886, 0.8701,
        0.9017, 0.8955, 0.9083, 0.927, 0.9354, 0.9411, 0.9452, 0.9473, 0.9486, 0.9499, 0.9511, 0.9523, 0.9535, 0.9535, 0.9514, 0.9585],
    },
    contents: { kind: "oil" },
    delay: 0.45,
    seed: 7,
  },
  "testosterone-cypionate-propionate": {
    photo: testosteroneCypionatePropionate,
    alt: "Testosterone Cypionate / Propionate vial",
    label: testosteroneCypionatePropionateLabel,
    shot: { width: 423, height: 581, x0: 213.87, xScale: 264.37, y0: 272.96, yScale: 262.62 },
    cap: { left: 100, right: 322.1, top: 29, bottom: 112 },
    neck: {
      from: 0.3, step: 0.01, shift: -0.0094,
      scale: [0.9973, 0.997, 0.9931, 0.9873, 0.9811, 0.9727, 0.9614, 0.9518, 0.9397, 0.9257, 0.9116, 0.8964, 0.8808, 0.862, 0.8465, 0.8276,
        0.8732, 0.8799, 0.9055, 0.9262, 0.9332, 0.9395, 0.9437, 0.9458, 0.9471, 0.9484, 0.9496, 0.9507, 0.9519, 0.9519, 0.9498, 0.9569],
    },
    // Coated caplets in the label's plum and the cream of its lettering.
    contents: { kind: "pills", colours: [[0x5a1f3d], [0xf3dfa6], [0x5a1f3d], [0xfbf7ee]] },
    delay: 0.15,
    seed: 23,
  },
  glutathione: {
    photo: glutathione,
    alt: "Glutathione vial",
    label: glutathioneLabel,
    shot: { width: 480, height: 640, x0: 243.03, xScale: 271.17, y0: 313.02, yScale: 259.45 },
    cap: { left: 126.9, right: 355, top: 72, bottom: 154 },
    neck: {
      from: 0.3, step: 0.01, shift: -0.0074,
      scale: [0.9982, 0.994, 0.9888, 0.9811, 0.9735, 0.9616, 0.9486, 0.9361, 0.9198, 0.9023, 0.8819, 0.8602, 0.8384, 0.8145, 0.8031, 0.8046,
        0.864, 0.8784, 0.8998, 0.9233, 0.9341, 0.9416, 0.9457, 0.9477, 0.949, 0.9503, 0.9515, 0.9526, 0.9538, 0.9538, 0.9517, 0.9588],
    },
    // Two-piece capsules: the label's lavender over white.
    contents: { kind: "capsules", colours: [[0xa9a4f2, 0xfbfbff], [0xa9a4f2, 0xfbfbff], [0x7f78e6, 0xdcdafc]] },
    delay: 0,
    seed: 41,
  },
  "tri-mix": {
    photo: triMix,
    alt: "Tri-Mix vial",
    label: triMixLabel,
    shot: { width: 960, height: 1280, x0: 483.76, xScale: 526.61, y0: 630.43, yScale: 524.7 },
    cap: { left: 264.9, right: 695, top: 143, bottom: 308.9 },
    neck: {
      from: 0.3, step: 0.01, shift: -0.0081,
      scale: [1.0, 0.9993, 0.9971, 0.9922, 0.9869, 0.98, 0.9706, 0.9617, 0.9499, 0.9382, 0.9254, 0.912, 0.9012, 0.8831, 0.8718, 0.8492,
        0.879, 0.8751, 0.8885, 0.9067, 0.9159, 0.9232, 0.9273, 0.9294, 0.9305, 0.9318, 0.933, 0.9341, 0.9353, 0.9353, 0.9332, 0.9402],
    },
    // Pressed tablets: white, and the label's mint.
    contents: { kind: "tablets", colours: [[0xfbfcfb], [0xb5d6ce], [0xfbfcfb]] },
    delay: 0.3,
    seed: 59,
  },
};
