import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import vialUrl from "../../assets/testosterone-vial/Testosterone_Cypionate_Vial.glb?url";
import type { VialSpec } from "./vial-burst-vials";

/**
 * The product shot's layout box in stage CSS px and its CSS rotation (radians, clockwise), plus the
 * card's lines of text (stage CSS px), which the popped cap stays clear of.
 */
export type VialRest = {
  left: number; top: number; width: number; height: number; angle: number;
  obstacles: { left: number; top: number; right: number; bottom: number }[];
};

export type VialBurstScene = {
  /** Draws the entrance `time` seconds in; returns the vertical motion blur for the canvas, in CSS px. */
  render: (time: number) => number;
  resize: (width: number, height: number, rest: VialRest) => void;
  duration: number;
  dispose: () => void;
};

// The model's label is a front projection of the product shot, so mesh x/y map linearly to shot pixels
// (a vial's \`shot\`) and to the label photograph, which every vial's shot is aligned to.
const LABEL_U = [0.5756234, 0.5042373] as const; // u = a * x + b
const LABEL_V = [-0.4536189, 0.4920477] as const; // v = a * y + b
const NECK_TOP = 0.605; // top of the glass neck, mesh units
const NECK_BORE = 0.285; // the neck's inner radius at the top, once fitted
const REFLECTIONS = 0.85; // opacity of the photographed glass reflections at rest

// The mesh is the NAD vial, whose cap and neck are a little larger than these vials'. The cap is fitted
// to the shot's cap (a vial's \`cap\`), and the glass above the label is narrowed by height to the
// shot's shoulder and neck (a vial's \`neck\`).
// How high the popped cap floats above the neck (mesh units) when the card has room above the vial.
// It drifts sideways by one of CAP_SIDEWAYS (mesh units; right first, then left, out over the vial
// behind), as little as leaves room for the oil's jet beside it, and floats only as high as stays
// clear of the text and inside the card.
const CAP_LIFT = 0.55;
const CAP_TILT = 0.45; // its largest tilt in flight, radians
const CAP_SIDEWAYS = [0.13, 0.22, 0.32, 0.45, 0.6, 0.75, 0.9, 1.05, 1.2, -0.45, -0.6, -0.75, -0.9];
// How far the jet may lean per unit of height, in order of preference.
const JET_LEANS = [0, -0.12, 0.12, -0.24, 0.24, -0.36, 0.36, -0.5, 0.5, -0.7, 0.7, -1, 1];

// Timeline, in seconds. The vial shoots up from below the card, the cap pops off and the oil bursts
// out; at SLOW everything drops into slow motion, then the cap screws back on and the vial rests
// exactly where the product shot sits.
const POP = 0.2;
const SLOW = 0.34;
const RESEAT = 2.35;
const LANDED = 3.05;
const DURATION = 3.4;
const SLOW_MOTION = 0.095;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const span = (time: number, start: number, end: number) => clamp01((time - start) / (end - start));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const easeOutQuad = (t: number) => 1 - (1 - t) ** 2;
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const smoothstep = (start: number, end: number, value: number) => (t => t * t * (3 - 2 * t))(span(value, start, end));

function fitNeck(position: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, { from, step, shift, scale }: VialSpec["neck"]) {
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i);
    if (y <= from) continue;
    const at = Math.min((y - from) / step, scale.length - 1);
    const k = Math.min(Math.floor(at), scale.length - 2);
    const factor = scale[k] + (scale[k + 1] - scale[k]) * (at - k);
    position.setXYZ(i, position.getX(i) * factor + shift * smoothstep(0.3, 0.46, y), y, position.getZ(i) * factor);
  }
  position.needsUpdate = true;
}
/** Fast first stretch (still moving when it reaches `mid`), then a slow ease that lands on `rest`. */
function twoSpeed(time: number, from: number, mid: number, rest: number, slowFor = 2.5, ease = easeOutCubic) {
  if (time >= SLOW) return mid + (rest - mid) * ease(span(time, SLOW, SLOW + slowFor));
  const t = span(time, 0, SLOW);
  return from + (mid - from) * (1.6 * t - 0.6 * t * t);
}

// Just before the cap comes back, the oil's clock ramps out of slow motion (from RAMP_FROM, over
// RAMP seconds, to RAMP_RATE times real time), so the oil falls back into the vial and away while
// the cap still hovers.
const RAMP_FROM = 2.2;
const RAMP = 0.25;
const RAMP_RATE = 1.5;
/** Story time for the oil: real time until SLOW, then slow motion, then the ramp. */
function dropletClock(time: number) {
  const ramp = span(time, RAMP_FROM, RAMP_FROM + RAMP);
  return Math.max(0, Math.min(time, SLOW) - POP) + Math.max(0, time - SLOW) * SLOW_MOTION
    + (RAMP_RATE - SLOW_MOTION) * (RAMP * (ramp ** 3 - ramp ** 4 / 2) + Math.max(0, time - RAMP_FROM - RAMP));
}
/** How many story seconds pass per real second at `time`. */
const clockRate = (time: number) =>
  time < POP ? 0 : time < SLOW ? 1 : SLOW_MOTION + (RAMP_RATE - SLOW_MOTION) * smoothstep(RAMP_FROM, RAMP_FROM + RAMP, time);

// The oil moves relative to the open neck, which keeps rising and turning with the vial, and falls
// back under GRAVITY (mesh units per story second squared).
const GRAVITY = 9;
// The jet: balls of oil launched up the neck together, the fastest on top. They spread apart with
// time, so the column stretches and beads and its head pinches off as a drop, while the slowest fall
// back into the neck. Their fields add up (a smooth, compact kernel), and the oil's surface is where
// the sum reaches JET_SURFACE, so near balls merge into one smooth body.
const JET = [
  { speed: 0.95, radius: 0.058 }, { speed: 1.3, radius: 0.052 }, { speed: 1.62, radius: 0.047 }, { speed: 1.92, radius: 0.043 },
  { speed: 2.2, radius: 0.041 }, { speed: 2.48, radius: 0.04 }, { speed: 2.75, radius: 0.043 }, { speed: 3.25, radius: 0.068 },
];
const JET_SURFACE = 0.25;
const JET_SUPPORT = 1 / Math.sqrt(1 - Math.cbrt(JET_SURFACE)); // a ball's field reaches this many of its radii
const JET_ROWS = 112;
const JET_SIDES = 40;
const JET_FLOOR = -0.015; // the oil's surface in the neck, below its top (mesh units)

type JetBall = { s: number; support2: number };

function jetField(balls: JetBall[], s: number, r2: number) {
  let field = 0;
  for (const ball of balls) {
    const q = 1 - ((s - ball.s) ** 2 + r2) / ball.support2;
    if (q > 0) field += q * q * q;
  }
  return field;
}

/** The jet's radius at height `s` up its axis, or 0 where there is no oil. */
function jetRadius(balls: JetBall[], s: number) {
  if (jetField(balls, s, 0) < JET_SURFACE) return 0;
  let low = 0, high = 0;
  for (const ball of balls) high = Math.max(high, Math.sqrt(Math.max(0, ball.support2 - (s - ball.s) ** 2)));
  for (let i = 0; i < 18; i++) {
    const mid = (low + high) / 2;
    if (jetField(balls, s, mid * mid) >= JET_SURFACE) low = mid; else high = mid;
  }
  return low;
}

/**
 * Lays the jet's surface out as JET_ROWS rings up its axis (heights `rowS`, radii `rowR`): each
 * stretch of oil gets rings in proportion to its length, closing to a point at its ends.
 */
function profileJet(balls: JetBall[], rowS: Float32Array, rowR: Float32Array) {
  let low = Infinity, high = -Infinity;
  for (const ball of balls) {
    const reach = Math.sqrt(ball.support2);
    low = Math.min(low, ball.s - reach);
    high = Math.max(high, ball.s + reach);
  }
  low = Math.max(low, JET_FLOOR);
  const inside = (s: number) => jetField(balls, s, 0) >= JET_SURFACE;
  const edge = (from: number, to: number) => {
    const at = inside(from);
    for (let i = 0; i < 16; i++) {
      const mid = (from + to) / 2;
      if (inside(mid) === at) from = mid; else to = mid;
    }
    return (from + to) / 2;
  };
  let stretches: [number, number][] = [];
  const steps = 260;
  let was = inside(low), start = low, previous = low;
  for (let i = 1; i <= steps && high > low; i++) {
    const s = low + ((high - low) * i) / steps;
    const now = inside(s);
    if (now !== was) {
      const at = edge(previous, s);
      if (now) start = at; else stretches.push([start, at]);
      was = now;
    }
    previous = s;
  }
  if (was) stretches.push([start, high]);
  const least = 8;
  stretches = stretches.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])).slice(0, Math.floor(JET_ROWS / least)).sort((a, b) => a[0] - b[0]);
  if (!stretches.length) return false;
  const total = stretches.reduce((sum, [a, b]) => sum + b - a, 0);
  const spare = JET_ROWS - least * stretches.length;
  const counts = stretches.map(([a, b]) => least + Math.floor((spare * (b - a)) / total));
  counts[counts.indexOf(Math.max(...counts))] += JET_ROWS - counts.reduce((sum, count) => sum + count, 0);
  let row = 0;
  stretches.forEach(([a, b], index) => {
    const count = counts[index];
    for (let j = 0; j < count; j++, row++) {
      // Denser near the ends, where the surface turns fastest.
      const s = a + ((b - a) * (1 - Math.cos((Math.PI * j) / (count - 1)))) / 2;
      rowS[row] = s;
      // The bottom ring is the oil's flat surface in the neck; every other end closes to a point.
      rowR[row] = j === 0 || j === count - 1 ? 0 : Math.min(jetRadius(balls, s), NECK_BORE);
    }
  });
  return true;
}

const DROPLET_VERTEX = `
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`;

// Clear golden oil on a white card, for the jet, the drops and the surface in the neck: pale gold
// face-on, deepening to amber where the light crosses more of it; the bright spot where light gathers
// on the side away from the key, as through a lens; and the studio in its gloss: a soft window and a
// pin-point key upper left, and the white card at the very rim.
const OIL_FRAGMENT = `
uniform float opacity;
uniform vec3 tint;
varying vec3 vNormal;
void main() {
  vec3 n = normalize(vNormal);
  float grazing = 1. - clamp(n.z, 0., 1.);
  vec3 color = mix(tint, vec3(.64, .38, .06), smoothstep(.2, 1., grazing));
  color = mix(color, vec3(1., .95, .7), .65 * smoothstep(.5, .96, dot(n, normalize(vec3(.4, -.55, .73)))));
  vec3 mirrored = reflect(vec3(0., 0., -1.), n);
  float window = smoothstep(.84, .97, dot(mirrored, normalize(vec3(-.62, .52, .58))));
  float key = pow(max(dot(mirrored, normalize(vec3(-.36, .7, .62))), 0.), 220.);
  color += .42 * window + 1.2 * key;
  color = mix(color, vec3(.96, .95, .92), .4 * pow(grazing, 5.));
  gl_FragColor = vec4(min(color, 1.), mix(.88, 1., grazing) * opacity);
}`;

// Alpha glass: an alpha canvas over the card cannot refract the page, so the rim carries the look.
function glassEdges(surface: THREE.MeshPhysicalMaterial) {
  surface.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      float glassEdge = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.5);
      diffuseColor.a = mix(diffuseColor.a, 0.62, glassEdge);
      outgoingLight = mix(outgoingLight, vec3(0.28, 0.32, 0.34), glassEdge * 0.45);
      #include <opaque_fragment>
    `);
  };
  surface.customProgramCacheKey = () => "vial-burst-glass-v1";
}

// The photographed surfaces carry the shot's light, baked in, so on their own they look painted on
// while the vial turns. They are lit again as a difference from the resting pose: a key light from
// the upper left shades the side turning away and moves a sheen across the paper and the metal. At
// rest the difference is exactly zero, so the vial still matches the shot. The cap's top face, which
// the shot never shows, becomes lit, lightly brushed aluminium.
const RELIGHT_DECLARATIONS = `
uniform mat3 relightRest;
uniform float relightAmount;
uniform vec2 relightGlint;
varying vec3 vRelightNow;
varying vec3 vRelightRest;
varying vec3 vRelightObject;
varying vec3 vRelightPosition;
`;
const RELIGHT_VERTEX = `#include <begin_vertex>
  vRelightNow = normalize(normalMatrix * normal);
  vRelightRest = normalize(relightRest * normal);
  vRelightObject = normal;
  vRelightPosition = position;
`;
const RELIGHT_FRAGMENT = `
  vec3 relightKey = normalize(vec3(-.42, .5, .76));
  vec3 nNow = normalize(vRelightNow), nRest = normalize(vRelightRest);
  float shadeNow = max(dot(nNow, relightKey), 0.), shadeRest = max(dot(nRest, relightKey), 0.);
  float sheenNow = pow(max(reflect(-relightKey, nNow).z, 0.), 14.), sheenRest = pow(max(reflect(-relightKey, nRest).z, 0.), 14.);
  outgoingLight = outgoingLight * (1. + relightAmount * .55 * (shadeNow - shadeRest)) + relightAmount * .32 * (sheenNow - sheenRest);
  // The landing glint: a soft band of light sweeping across once (x: where, y: how bright).
  outgoingLight += relightGlint.y * exp(-pow((nNow.x - relightGlint.x) / .17, 2.));
  #ifdef RELIGHT_CAP_TOP
    float radius = length(vRelightPosition.xz);
    float facingUp = smoothstep(.7, .96, vRelightObject.y);
    float well = (1. - smoothstep(.245, .262, radius)) * step(.88, vRelightPosition.y);
    float capTop = max(facingUp, well);
    vec3 aluminium = vec3(.7, .715, .735) * (.62 + .5 * shadeNow) * (1. - .16 * well * (1. - facingUp) - .06 * well)
      + .85 * pow(max(reflect(-relightKey, nNow).z, 0.), 36.)
      + .018 * sin(radius * 150.);
    outgoingLight = mix(outgoingLight, aluminium, capTop);
  #endif
  #include <opaque_fragment>`;

type RelightUniforms = { relightRest: { value: THREE.Matrix3 }; relightAmount: { value: number }; relightGlint: { value: THREE.Vector2 } };

function relight(surface: THREE.MeshBasicMaterial, uniforms: RelightUniforms, capTop: boolean) {
  surface.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    if (capTop) shader.defines = { ...shader.defines, RELIGHT_CAP_TOP: "" };
    shader.vertexShader = RELIGHT_DECLARATIONS + shader.vertexShader.replace("#include <begin_vertex>", RELIGHT_VERTEX);
    shader.fragmentShader = RELIGHT_DECLARATIONS + shader.fragmentShader.replace("#include <opaque_fragment>", RELIGHT_FRAGMENT);
  };
  surface.customProgramCacheKey = () => (capTop ? "vial-burst-relight-cap-v1" : "vial-burst-relight-v1");
}

// A drop's `from` is its start beside the neck's top and `velocity` its launch (x, up, z), both in
// the rig's frame; `gone` is when it has faded out, in seconds.
type Droplet = { mesh: THREE.Mesh; material: THREE.ShaderMaterial; from: THREE.Vector3; velocity: THREE.Vector3; radius: number; wobble: number; gone: number[] };

// A capsule, tablet or pill thrown from the neck: it flies like a drop, and tumbles (from \`turn\`,
// about \`spinAxis\` at \`spin\` radians per story second).
type Piece = {
  mesh: THREE.Mesh; material: THREE.MeshPhysicalMaterial; from: THREE.Vector3; velocity: THREE.Vector3; size: number;
  turn: THREE.Quaternion; spinAxis: THREE.Vector3; spin: number; gone: number[];
};
type SolidKind = Exclude<VialSpec["contents"]["kind"], "oil">;
// Sizes in mesh units (the vial's body is 0.95 wide): a capsule's or pill's radius, a tablet's radius.
const PIECE_SIZE: Record<SolidKind, number> = { capsules: 0.054, tablets: 0.092, pills: 0.058 };
const PIECE_REACH: Record<SolidKind, number> = { capsules: 0.21, tablets: 0.1, pills: 0.18 }; // the farthest point of one, for keeping clear of the text

/**
 * A piece's shape, of unit radius about its long (y) axis, coloured per vertex.
 * capsules: two halves, the cap half a little wider and lapping over the body, each its own colour.
 * tablets: a pressed round tablet, domed on both faces with a bevelled edge.
 * pills: a coated caplet, an oblong flattened front to back.
 */
function pieceGeometry(kind: SolidKind, colours: number[]) {
  const outline: [number, number, number][] = []; // radius, height, which colour
  const arc = (centre: number, radius: number, from: number, to: number, colour: number, steps = 12) => {
    for (let i = 0; i <= steps; i++) {
      const angle = from + ((to - from) * i) / steps;
      outline.push([Math.max(0, radius * Math.cos(angle)), centre + radius * Math.sin(angle), colour]);
    }
  };
  if (kind === "tablets") {
    arc(-0.22, 0.14, -Math.PI / 2, 0, 0, 6);
    arc(0.22, 0.14, 0, Math.PI / 2, 0, 6);
    for (const point of outline) point[0] += 0.86;
    // The domed faces, from the bevel to the axis.
    const dome = (sign: number) => Array.from({ length: 10 }, (_, i): [number, number, number] => {
      const r = (0.86 * (i + 1)) / 10;
      return [0.86 - r, sign * (0.36 + 0.1 * Math.sin((Math.PI / 2) * (r / 0.86))), 0];
    });
    outline.unshift(...dome(-1).reverse());
    outline.push(...dome(1));
  } else if (kind === "capsules") {
    // A size 0 capsule is nearly three times as long as it is wide.
    arc(-1.85, 0.93, -Math.PI / 2, 0, 1);
    outline.push([0.93, 0.1, 1], [0.985, 0.1, 0], [1, 0.14, 0]);
    arc(1.85, 1, 0, Math.PI / 2, 0);
  } else {
    arc(-1.2, 1, -Math.PI / 2, 0, 0);
    arc(1.2, 1, 0, Math.PI / 2, 0);
  }
  const sides = 40;
  const geometry = new THREE.LatheGeometry(outline.map(([r, y]) => new THREE.Vector2(r, y)), sides);
  const position = geometry.getAttribute("position"), normal = geometry.getAttribute("normal");
  if (kind === "pills") {
    const flat = 0.66;
    for (let i = 0; i < position.count; i++) {
      position.setZ(i, position.getZ(i) * flat);
      const n = new THREE.Vector3(normal.getX(i), normal.getY(i), normal.getZ(i) / flat).normalize();
      normal.setXYZ(i, n.x, n.y, n.z);
    }
  }
  // Lathe vertices run along the outline for each side in turn.
  const tints = colours.map(colour => new THREE.Color(colour));
  const colour = new Float32Array(position.count * 3);
  for (let i = 0; i < position.count; i++) tints[Math.min(outline[i % outline.length][2], tints.length - 1)].toArray(colour, i * 3);
  geometry.setAttribute("color", new THREE.BufferAttribute(colour, 3));
  return geometry;
}

// How a piece is shaded beyond the studio lights, so it reads as a solid thing on the white card
// and not a pale cut-out: its colour deepens where the surface turns away from the camera and on its
// underside. A pressed tablet also gets its break line: a shallow groove across one face, shaded as
// the light falls into it.
function pieceLook(surface: THREE.MeshPhysicalMaterial, kind: SolidKind) {
  const tablet = kind === "tablets";
  surface.onBeforeCompile = shader => {
    if (tablet) shader.vertexShader = "varying vec3 vTablet;\n" + shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vTablet = position;");
    shader.fragmentShader = (tablet ? "varying vec3 vTablet;\n" : "") + shader.fragmentShader
      .replace("#include <color_fragment>", tablet ? `#include <color_fragment>
      float tabletScore = (1. - smoothstep(.025, .1, abs(vTablet.x))) * step(0., vTablet.y) * (1. - smoothstep(.74, .84, length(vTablet.xz)));
      diffuseColor.rgb *= 1. - .2 * tabletScore;` : "#include <color_fragment>")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      float pieceFacing = clamp(normal.z, 0., 1.);
      diffuseColor.rgb *= mix(.62, 1., pow(pieceFacing, .8)) * mix(.84, 1., smoothstep(-.9, .5, normal.y));`);
  };
  surface.customProgramCacheKey = () => `vial-burst-piece-v2-${kind}`;
}

// The inside of the glass, in mesh units, for the pieces the vial carries: its floor, how high they
// are heaped (into the shoulder, above the label), and the wall's radius by height.
const STASH_FLOOR = -0.75;
const STASH_TOP = 0.4;
const stashWall = (y: number) => 0.415 - 0.165 * smoothstep(0.24, 0.44, y);
// How many pieces: against the glass, a second layer behind them, and across the top of the heap.
const STASH_COUNT: Record<SolidKind, number[]> = { capsules: [60, 24, 10], pills: [60, 24, 10], tablets: [70, 26, 12] };

// The model is downloaded once for all the vials.
let modelBytes: Promise<ArrayBuffer> | undefined;
function loadModel() {
  modelBytes ??= fetch(vialUrl)
    .then(response => {
      if (!response.ok) throw new Error(`Vial model could not load (${response.status}).`);
      return response.arrayBuffer();
    })
    .catch(error => { modelBytes = undefined; throw error; });
  return modelBytes;
}

// Vials are built one after another, so several entering together do not stall the page at once.
let building: Promise<unknown> = Promise.resolve();
export function createVialBurstScene(host: HTMLElement, signal: AbortSignal, vial: VialSpec): Promise<VialBurstScene> {
  const built = building.then(() => { signal.throwIfAborted(); return buildVialBurstScene(host, signal, vial); });
  building = built.catch(() => undefined);
  return built;
}

/**
 * Resolves once no vial is being built and the page is quiet. Building stalls the page for a moment
 * at a time, so every vial waits for this before it enters: none is in flight while another is built.
 */
export async function vialBurstsBuilt() {
  for (let seen: Promise<unknown> | undefined; seen !== building;) await (seen = building);
  // Then one shared wait for the page to be quiet, so the vials waiting together go off together.
  await (quiet ??= new Promise<void>(resolve => {
    if ("requestIdleCallback" in window) window.requestIdleCallback(() => resolve(), { timeout: 1500 });
    else setTimeout(resolve, 60);
  }).then(() => { quiet = undefined; }));
}
let quiet: Promise<void> | undefined;

/** Lets the page draw a frame and handle input between the heavy steps of a build. */
const breathe = () => new Promise<void>(resolve => setTimeout(resolve));

async function buildVialBurstScene(host: HTMLElement, signal: AbortSignal, vial: VialSpec): Promise<VialBurstScene> {
  const { shot: SHOT, cap: CAP_SHOT, neck: NECK_FIT, contents } = vial;
  const liquid = contents.kind === "oil";
  const bytes = await loadModel();
  signal.throwIfAborted();
  const gltf = await new GLTFLoader().parseAsync(bytes, "");
  signal.throwIfAborted();

  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();
  const track = (object: THREE.Object3D) => object.traverse(child => {
    if (!(child instanceof THREE.Mesh)) return;
    geometries.add(child.geometry);
    for (const surface of [child.material].flat() as THREE.Material[]) {
      materials.add(surface);
      for (const value of Object.values(surface)) if (value instanceof THREE.Texture) textures.add(value);
    }
  });

  // Work in mesh space: the node's own scale and offset are dropped, the rig places the vial.
  const node = gltf.scene.children[0];
  node.position.set(0, 0, 0);
  node.scale.set(1, 1, 1);
  const meshes: THREE.Mesh[] = [];
  node.traverse(child => { if (child instanceof THREE.Mesh) meshes.push(child); });
  const named = (name: string) => meshes.find(mesh => (mesh.material as THREE.Material).name.startsWith(name));
  const label = named("Editable product label");
  const margin = named("Unprinted label paper — edge margin");
  const cap = named("Frosted silver");
  const seal = named("Graphite rubber seal");
  if (!label || !margin || !cap || !seal || !(label.material as THREE.MeshBasicMaterial).map) throw new Error("Vial model is missing parts.");

  // The label and the cap wear one photograph: the model's own is the reference shot, another vial brings its own.
  if (vial.label) {
    const photograph = await new THREE.TextureLoader().loadAsync(vial.label);
    signal.throwIfAborted();
    const original = (label.material as THREE.MeshBasicMaterial).map!;
    photograph.flipY = original.flipY;
    photograph.colorSpace = original.colorSpace;
    photograph.wrapS = original.wrapS;
    photograph.wrapT = original.wrapT;
    photograph.minFilter = original.minFilter;
    photograph.magFilter = original.magFilter;
    for (const mesh of [label, cap]) {
      const surface = mesh.material as THREE.MeshBasicMaterial;
      surface.map?.dispose();
      surface.map = photograph;
    }
  }

  // The photograph of the glass's own reflections: right at rest, but painted on while the vial turns,
  // so it thins out in flight and the live glass carries the look.
  const reflections: THREE.Material[] = [];
  for (const mesh of meshes) {
    const surface = mesh.material as THREE.Material;
    // Photographed surfaces already carry their studio exposure.
    if (surface instanceof THREE.MeshBasicMaterial) surface.toneMapped = false;
    // An alpha canvas over the card cannot refract the page, so the glass is alpha glass with a visible rim.
    if (surface instanceof THREE.MeshPhysicalMaterial) {
      const base = surface.name.startsWith("Smooth solid glass base");
      surface.transmission = 0;
      surface.thickness = 0;
      surface.transparent = true;
      surface.opacity = base ? 0.26 : 0.15;
      surface.depthWrite = false;
      surface.roughness = base ? 0.1 : 0.055;
      surface.side = THREE.FrontSide;
      glassEdges(surface);
    }
    if (surface.name.startsWith("Soft front and rear photographic reflections")) {
      surface.opacity = REFLECTIONS;
      surface.depthWrite = false;
      reflections.push(surface);
    }
  }
  // The printed panel stops short of the label's sides, where the shot still shows the band's
  // ends; project the shot onto the side strips too.
  const position = margin.geometry.getAttribute("position");
  const projected = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i++) {
    projected[i * 2] = LABEL_U[0] * position.getX(i) + LABEL_U[1];
    projected[i * 2 + 1] = LABEL_V[0] * position.getY(i) + LABEL_V[1];
  }
  margin.geometry = margin.geometry.clone();
  margin.geometry.setAttribute("uv", new THREE.BufferAttribute(projected, 2));
  margin.material = (label.material as THREE.MeshBasicMaterial).clone();
  const glint = new THREE.Vector2();
  const bodyLight: RelightUniforms = { relightRest: { value: new THREE.Matrix3() }, relightAmount: { value: 1 }, relightGlint: { value: glint } };
  const capLight: RelightUniforms = { relightRest: { value: new THREE.Matrix3() }, relightAmount: { value: 1 }, relightGlint: { value: glint } };
  for (const mesh of meshes) {
    const surface = mesh.material;
    if (!(surface instanceof THREE.MeshBasicMaterial) || reflections.includes(surface)) continue;
    relight(surface, mesh === cap || mesh === seal ? capLight : bodyLight, mesh === cap);
  }
  const fitted = new Set<unknown>();
  for (const mesh of meshes) {
    const position = mesh.geometry.getAttribute("position");
    if (mesh === cap || mesh === seal || fitted.has(position)) continue;
    fitted.add(position);
    fitNeck(position, NECK_FIT);
    mesh.geometry.computeBoundingSphere();
  }
  track(gltf.scene);

  let renderer: THREE.WebGLRenderer | undefined;
  let environment: THREE.WebGLRenderTarget | undefined;
  let disposed = false;
  const dispose = () => {
    if (disposed) return;
    disposed = true;
    geometries.forEach(value => value.dispose());
    materials.forEach(value => value.dispose());
    textures.forEach(value => value.dispose());
    environment?.dispose();
    renderer?.dispose();
    renderer?.domElement.remove();
  };

  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    const webgl = renderer;
    // Full sharpness is for the landing, where the vial must match the photograph; in flight, where
    // everything moves, a lighter canvas keeps the frame rate up.
    const sharpRatio = Math.min(window.devicePixelRatio || 1, 2), flightRatio = Math.min(sharpRatio, 1.5);
    let ratio = flightRatio;
    webgl.setPixelRatio(ratio);
    webgl.setClearColor(0x000000, 0);
    webgl.toneMapping = THREE.ACESFilmicToneMapping;
    webgl.outputColorSpace = THREE.SRGBColorSpace;
    textures.forEach(value => { value.anisotropy = Math.min(8, webgl.capabilities.getMaxAnisotropy()); });

    const scene = new THREE.Scene();
    // One world unit is one CSS px of the stage, y up.
    const camera = new THREE.OrthographicCamera(0, 1, 0, -1, 1, 4000);
    camera.position.z = 2000;

    const studio = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(webgl);
    try { environment = pmrem.fromScene(studio, 0.04); }
    finally { studio.dispose(); pmrem.dispose(); }
    scene.environment = environment.texture;
    scene.add(new THREE.HemisphereLight(0xffffff, 0xb5b8ab, 1.5));
    const key = new THREE.DirectionalLight(0xffffff, 2);
    key.position.set(-4, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xe6f0ff, 1.2);
    rim.position.set(4, 3, -2);
    scene.add(rim);

    // rig: the product shot's place and scale. motion: the vial's flight. capPivot: the cap and seal.
    const rig = new THREE.Group();
    const motion = new THREE.Group();
    rig.add(motion);
    motion.add(gltf.scene);
    scene.add(rig);
    rig.updateMatrixWorld(true);
    const capOnly = new THREE.Box3().setFromObject(cap);
    const capCenter = capOnly.clone().union(new THREE.Box3().setFromObject(seal)).getCenter(new THREE.Vector3());
    // The pivot's rest transform maps the mesh cap's box onto the shot's cap box (the seal follows).
    const shotX = (px: number) => (px - SHOT.x0) / SHOT.xScale;
    const shotY = (row: number) => (SHOT.y0 - row) / SHOT.yScale;
    const capScaleX = (shotX(CAP_SHOT.right) - shotX(CAP_SHOT.left)) / (capOnly.max.x - capOnly.min.x);
    const capScaleY = (shotY(CAP_SHOT.top) - shotY(CAP_SHOT.bottom)) / (capOnly.max.y - capOnly.min.y);
    const capRest = new THREE.Vector3(
      shotX(CAP_SHOT.left) - capScaleX * (capOnly.min.x - capCenter.x),
      shotY(CAP_SHOT.bottom) - capScaleY * (capOnly.min.y - capCenter.y),
      capCenter.z,
    );
    const capMesh: THREE.Mesh = cap;
    cap.geometry.computeBoundingBox();
    const capBox = cap.geometry.boundingBox!;
    const capPivot = new THREE.Group();
    capPivot.position.copy(capRest);
    capPivot.scale.set(capScaleX, capScaleY, capScaleX);
    motion.add(capPivot);
    for (const part of [cap, seal]) {
      part.removeFromParent();
      part.position.sub(capCenter);
      capPivot.add(part);
    }

    // The oil that leaves the open neck: the jet, and drops in three kinds: a fountain of large drops
    // from the rim, a spray, and a fine mist.
    const random = (() => { let seed = vial.seed; return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; })();
    const pick = ([low, high]: number[]) => low + (high - low) * random();
    const oil = (warm: number) => {
      const material = new THREE.ShaderMaterial({
        vertexShader: DROPLET_VERTEX, fragmentShader: OIL_FRAGMENT, transparent: true,
        uniforms: { opacity: { value: 0 }, tint: { value: new THREE.Color(0.99, 0.83 + 0.06 * warm, 0.42 + 0.12 * warm) } },
      });
      materials.add(material);
      return material;
    };
    const sphere = new THREE.SphereGeometry(1, 32, 20);
    geometries.add(sphere);
    const droplets: Droplet[] = [];
    const drop = (from: THREE.Vector3, velocity: THREE.Vector3, radius: number, gone: number[]) => {
      const material = oil(random());
      const mesh = new THREE.Mesh(sphere, material);
      mesh.visible = false;
      mesh.renderOrder = -1; // before the glass, which then lies over the oil it is in front of
      rig.add(mesh);
      droplets.push({ mesh, material, from, velocity, radius, wobble: random() * Math.PI * 2, gone });
    };
    for (let i = 0; liquid && i < 10; i++) {
      const around = (Math.PI * 2 * (i + 0.6 * random())) / 10, out = pick([0.45, 1.1]);
      drop(new THREE.Vector3(Math.cos(around) * 0.24, 0.01, Math.sin(around) * 0.24),
        new THREE.Vector3(Math.cos(around) * out, pick([1.4, 3]), Math.sin(around) * out), pick([0.022, 0.048]), [2.35 + 0.1 * random(), 2.7 + 0.1 * random()]);
    }
    for (let i = 0; liquid && i < 12; i++) {
      drop(new THREE.Vector3((random() - 0.5) * 0.2, 0.02, (random() - 0.5) * 0.2),
        new THREE.Vector3((random() - 0.5) * 1.7, pick([2, 3.1]), (random() - 0.5) * 1.1), pick([0.012, 0.028]), [2.3 + 0.1 * random(), 2.65 + 0.1 * random()]);
    }
    for (let i = 0; liquid && i < 14; i++) {
      drop(new THREE.Vector3((random() - 0.5) * 0.3, 0.02, (random() - 0.5) * 0.3),
        new THREE.Vector3((random() - 0.5) * 2.6, pick([2, 3.2]), (random() - 0.5) * 1.7), pick([0.006, 0.012]), [2.1 + 0.1 * random(), 2.45 + 0.1 * random()]);
    }

    // Or the solid pieces: a column straight up the middle, a fountain from the rim, and a wider spray.
    const pieces: Piece[] = [];
    let stash: { group: THREE.Group; material: THREE.MeshPhysicalMaterial } | undefined;
    if (contents.kind !== "oil") {
      const kind = contents.kind;
      const shapes = contents.colours.map(colours => pieceGeometry(kind, colours));
      shapes.forEach(shape => geometries.add(shape));
      // Gelatin capsules and coated pills are glossy; a pressed tablet is chalky.
      // Gelatin capsules are glassy, film-coated pills satin, and a pressed tablet chalky.
      const finish = {
        capsules: { roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.06 },
        pills: { roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.22 },
        tablets: { roughness: 0.82, clearcoat: 0, clearcoatRoughness: 0.5 },
      }[kind];
      const piece = (from: THREE.Vector3, velocity: THREE.Vector3, gone: number[]) => {
        const material = new THREE.MeshPhysicalMaterial({ ...finish, vertexColors: true, transparent: true, envMapIntensity: 0.7 });
        pieceLook(material, kind);
        materials.add(material);
        const mesh = new THREE.Mesh(shapes[pieces.length % shapes.length], material);
        mesh.visible = false;
        mesh.renderOrder = -1; // before the glass, like the oil
        rig.add(mesh);
        pieces.push({
          mesh, material, from, velocity, size: PIECE_SIZE[kind] * pick([0.98, 1.02]), gone,
          turn: new THREE.Quaternion().setFromEuler(new THREE.Euler(random() * 6.3, random() * 6.3, random() * 6.3)),
          spinAxis: new THREE.Vector3(random() - 0.5, 0.4 * (random() - 0.5), random() - 0.5).normalize(),
          spin: pick([7, 17]) * (random() < 0.5 ? -1 : 1),
        });
      };
      for (let i = 0; i < 7; i++) {
        piece(new THREE.Vector3((random() - 0.5) * 0.16, -0.04 - 0.2 * random(), (random() - 0.5) * 0.16),
          new THREE.Vector3((random() - 0.5) * 0.5, 1.35 + 0.3 * i + 0.15 * random(), (random() - 0.5) * 0.5), [2.92 + 0.04 * random(), 3 + 0.04 * random()]);
      }
      for (let i = 0; i < 10; i++) {
        const around = (Math.PI * 2 * (i + 0.6 * random())) / 10, out = pick([0.5, 1.15]);
        piece(new THREE.Vector3(Math.cos(around) * 0.17, -0.03 - 0.12 * random(), Math.sin(around) * 0.17),
          new THREE.Vector3(Math.cos(around) * out, pick([1.4, 3]), Math.sin(around) * out), [2.92 + 0.04 * random(), 3 + 0.04 * random()]);
      }
      for (let i = 0; i < 9; i++) {
        piece(new THREE.Vector3((random() - 0.5) * 0.2, -0.04 - 0.16 * random(), (random() - 0.5) * 0.2),
          new THREE.Vector3((random() - 0.5) * 2.2, pick([1.9, 3.1]), (random() - 0.5) * 1.3), [2.92 + 0.04 * random(), 3 + 0.04 * random()]);
      }

      // The vial arrives carrying its pieces: a heap inside the glass, seen through it as the vial
      // turns, which the thrown ones leave from. Drawn as instances (one draw per colour), lying
      // against the wall; each is placed as far from the ones before it as a few tries allow.
      const [outer, inner, top] = STASH_COUNT[kind];
      const total = outer + inner + top;
      // A touch deeper than the thrown ones, as things are behind glass, so pale pieces still read.
      const material = new THREE.MeshPhysicalMaterial({ ...finish, color: 0xdfe0e8, vertexColors: true, transparent: true, envMapIntensity: 0.55 });
      pieceLook(material, kind);
      materials.add(material);
      const group = new THREE.Group();
      const heaps = shapes.map((shape, index) => {
        const heap = new THREE.InstancedMesh(shape, material, Math.ceil((total - index) / shapes.length));
        heap.frustumCulled = false;
        heap.renderOrder = -1; // before the glass
        group.add(heap);
        return heap;
      });
      const thick = kind === "tablets" ? 0.46 * PIECE_SIZE.tablets : PIECE_SIZE[kind];
      const upright = new THREE.Vector3(0, 1, 0), lie = new THREE.Vector3(), turn = new THREE.Quaternion(), roll = new THREE.Quaternion();
      const placed: THREE.Vector3[] = [], at = new THREE.Vector3(), best = new THREE.Vector3(), matrix = new THREE.Matrix4();
      for (let i = 0; i < total; i++) {
        const layer = i < outer ? 0 : i < outer + inner ? 1 : 2;
        let farthest = -1;
        for (let attempt = 0; attempt < (layer === 2 ? 6 : 14); attempt++) {
          const around = random() * Math.PI * 2;
          const y = layer === 2 ? STASH_TOP - 0.03 * random() : STASH_FLOOR + (STASH_TOP - 0.06 - STASH_FLOOR) * random();
          const reach = stashWall(y) - thick - 0.012;
          const r = layer === 0 ? reach : layer === 1 ? reach - 2.1 * thick : Math.sqrt(random()) * reach;
          at.set(Math.cos(around) * r, y, Math.sin(around) * r);
          const room = placed.reduce((least, other, index) => (index < outer) === (layer === 0) ? Math.min(least, other.distanceToSquared(at)) : least, Infinity);
          if (room > farthest) { farthest = room; best.copy(at); }
        }
        placed.push(best.clone());
        const around = Math.atan2(best.z, best.x), lean = random() * Math.PI * 2;
        // A tablet lies with a face to the glass; a capsule or pill lies along it, any way round.
        if (kind === "tablets") lie.set(Math.cos(around) + 0.5 * (random() - 0.5), 0.5 * (random() - 0.5), Math.sin(around) + 0.5 * (random() - 0.5));
        else lie.set(-Math.sin(around) * Math.cos(lean) + 0.2 * (random() - 0.5) * Math.cos(around), Math.sin(lean), Math.cos(around) * Math.cos(lean) + 0.2 * (random() - 0.5) * Math.sin(around));
        if (layer === 2) lie.set(random() - 0.5, 0.6 * (random() - 0.5), random() - 0.5);
        turn.setFromUnitVectors(upright, lie.normalize()).multiply(roll.setFromAxisAngle(upright, random() * Math.PI * 2));
        best.x += NECK_FIT.shift * smoothstep(0.3, 0.46, best.y);
        matrix.compose(best, turn, at.setScalar(PIECE_SIZE[kind]));
        heaps[i % shapes.length].setMatrixAt(Math.floor(i / shapes.length), matrix);
      }
      motion.add(group);
      stash = { group, material };
    }
    const spun = new THREE.Quaternion();

    // The jet's surface: JET_ROWS rings of JET_SIDES points, rebuilt every frame around its axis.
    const jetGeometry = new THREE.BufferGeometry();
    const jetPositions = new THREE.BufferAttribute(new Float32Array(JET_ROWS * JET_SIDES * 3), 3);
    const jetNormals = new THREE.BufferAttribute(new Float32Array(JET_ROWS * JET_SIDES * 3), 3);
    jetPositions.setUsage(THREE.DynamicDrawUsage);
    jetNormals.setUsage(THREE.DynamicDrawUsage);
    jetGeometry.setAttribute("position", jetPositions);
    jetGeometry.setAttribute("normal", jetNormals);
    const jetIndex: number[] = [];
    for (let row = 0; row < JET_ROWS - 1; row++) {
      for (let side = 0; side < JET_SIDES; side++) {
        const a = row * JET_SIDES + side, b = row * JET_SIDES + ((side + 1) % JET_SIDES);
        jetIndex.push(a, a + JET_SIDES, b, b, a + JET_SIDES, b + JET_SIDES);
      }
    }
    jetGeometry.setIndex(jetIndex);
    geometries.add(jetGeometry);
    const jetMaterial = oil(0.5);
    const jet = new THREE.Mesh(jetGeometry, jetMaterial);
    jet.frustumCulled = false;
    jet.visible = false;
    jet.renderOrder = -1;
    rig.add(jet);
    const jetBalls: JetBall[] = [{ s: 0, support2: 0 }, ...JET.map(() => ({ s: 0, support2: 0 }))];
    const rowS = new Float32Array(JET_ROWS), rowR = new Float32Array(JET_ROWS);
    const ring = Array.from({ length: JET_SIDES }, (_, side) => [Math.cos((Math.PI * 2 * side) / JET_SIDES), Math.sin((Math.PI * 2 * side) / JET_SIDES)]);

    // With the cap off, the neck shows its rounded glass lip and the oil standing at its brim.
    const neckCentre = NECK_FIT.shift;
    const lipGlass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false });
    glassEdges(lipGlass);
    materials.add(lipGlass);
    const lipShape = new THREE.TorusGeometry(NECK_BORE + 0.022, 0.022, 14, 72).rotateX(Math.PI / 2);
    geometries.add(lipShape);
    const lip = new THREE.Mesh(lipShape, lipGlass);
    lip.position.set(neckCentre, NECK_TOP, 0);
    // A shallow dome, so the oil's surface catches the light across it.
    const brimShape = new THREE.SphereGeometry(1, 72, 10, 0, Math.PI * 2, 0, 0.5);
    brimShape.translate(0, -Math.cos(0.5), 0).scale(NECK_BORE / Math.sin(0.5), 0.05 / (1 - Math.cos(0.5)), NECK_BORE / Math.sin(0.5));
    geometries.add(brimShape);
    const brimOil = oil(0.5);
    brimOil.uniforms.opacity.value = 1;
    const brim = new THREE.Mesh(brimShape, brimOil);
    brim.position.set(neckCentre, NECK_TOP + JET_FLOOR, 0);
    brim.renderOrder = -1;
    for (const part of [lip, brim]) {
      part.visible = false;
      motion.add(part);
    }

    let restScale = 1;
    let capLift = CAP_LIFT;
    let capSideways = CAP_SIDEWAYS[0];
    // A vial right under the card's text has no room above it for its cap to float. It hovers this far
    // (mesh units) below its place through the slow motion instead, opening the gap beneath the cap,
    // and rises the rest of the way as its contents fall back and the cap returns.
    let sink = 0;
    // How high the oil may rise (a share of its full height) and how far the jet leans left per unit
    // of height, so it stays clear of the floating cap and the card's text.
    let oilReach = 1;
    let jetLean = 0;
    const restPosition = new THREE.Vector3();
    let restAngle = 0;
    let lastTime = 0;
    const heading = new THREE.Vector3();
    const axis = new THREE.Vector3(0, 1, 0);
    const mouth = new THREE.Vector3();
    const jetAxis = new THREE.Vector3(), jetU = new THREE.Vector3(), jetW = new THREE.Vector3();
    const towardCamera = new THREE.Vector3(0, 0, 1);

    function vialRise(time: number) {
      const dip = time > LANDED ? -0.012 * Math.sin(Math.PI * span(time, LANDED, LANDED + 0.2)) : 0;
      // The cap's release kicks the vial back down a touch.
      const recoil = -0.05 * Math.sin(Math.PI * span(time, POP, POP + 0.16));
      return twoSpeed(time, -2.5, -0.2, 0) + dip + recoil - sink * (1 - easeInOutCubic(span(time, RAMP_FROM - 0.05, LANDED - 0.1)));
    }

    /** Places the vial and its cap for `time`, and finds the centre of the neck's top in the rig. */
    function pose(time: number) {
      motion.position.set(0, vialRise(time), 0);
      // In slow motion the vial keeps turning, bringing the label round to face the camera.
      motion.rotation.set(
        twoSpeed(time, 0.32, 0.1, 0, 2.6, easeOutQuad),
        twoSpeed(time, -1.6, -0.5, 0, 2.62, easeOutQuad),
        twoSpeed(time, 0.24, 0.05, 0, 2.6, easeOutQuad),
      );
      motion.updateMatrix();
      mouth.set(neckCentre, NECK_TOP, 0).applyMatrix4(motion.matrix);

      // The cap pops straight up off the neck, flips, and floats at its height (capLift, the most the
      // space under the card's text allows) while the vial rises beneath it in slow motion; then it
      // levels out and twists back on.
      const popped = easeOutCubic(span(time, POP, SLOW));
      const drift = easeOutCubic(span(time, SLOW, RESEAT));
      const stay = 1 - easeInOutCubic(span(time, RESEAT, LANDED));
      const hold = time < SLOW
        ? (capLift - vialRise(SLOW)) * popped
        : capLift - vialRise(time) + 0.03 * Math.sin(Math.PI * drift);
      capPivot.position.set(capRest.x + capSideways * (0.6 * popped + 0.4 * drift) * stay, capRest.y + hold * stay, capRest.z + 0.12 * popped * stay);
      const level = stay * stay; // the cap levels out before it comes down onto the neck
      capPivot.rotation.set(
        CAP_TILT * (0.78 * popped + 0.22 * drift) * level,
        (0.9 * popped + 1.1 * drift) * stay + Math.PI * 2 * (1 - stay),
        -(0.22 * popped + 0.06 * drift) * level * Math.sign(capSideways), // it tips the way it flies
      );
      capPivot.updateMatrix();
    }

    /** How far up the jet's axis a ball launched at `speed` is, `clock` story seconds in. */
    const climb = (speed: number, clock: number) => (speed * clock - 0.5 * GRAVITY * clock * clock) * oilReach;

    function shapeJet(clock: number, fade: number) {
      // The oil surges up through the neck as a dome, which settles as the column draws it out.
      const surge = 1 - smoothstep(0, 0.1, clock);
      const base = (0.075 + 0.15 * surge) * (0.75 + 0.25 * fade);
      jetBalls[0].s = JET_FLOOR + 0.25 * base;
      jetBalls[0].support2 = (base * JET_SUPPORT) ** 2;
      JET.forEach((ball, index) => {
        jetBalls[index + 1].s = climb(ball.speed, clock);
        jetBalls[index + 1].support2 = (ball.radius * (0.8 + 0.2 * fade) * JET_SUPPORT) ** 2;
      });
      if (!profileJet(jetBalls, rowS, rowR)) return false;
      jetAxis.set(jetLean, 1, 0).normalize();
      jetU.crossVectors(jetAxis, towardCamera).normalize();
      jetW.crossVectors(jetU, jetAxis);
      const positions = jetPositions.array as Float32Array, normals = jetNormals.array as Float32Array;
      for (let row = 0; row < JET_ROWS; row++) {
        const along = rowS[row], radius = rowR[row];
        // The surface's normal is against the field's gradient, in the (along, out) plane.
        let alongSlope = 0, outSlope = 0;
        for (const ball of jetBalls) {
          const q = 1 - ((along - ball.s) ** 2 + radius * radius) / ball.support2;
          if (q <= 0) continue;
          const k = (6 * q * q) / ball.support2;
          alongSlope += k * (along - ball.s);
          outSlope += k * radius;
        }
        const length = Math.hypot(alongSlope, outSlope) || 1;
        alongSlope /= length;
        outSlope /= length;
        const centreX = mouth.x + jetAxis.x * along, centreY = mouth.y + jetAxis.y * along, centreZ = mouth.z;
        for (let side = 0; side < JET_SIDES; side++) {
          const [c, n] = ring[side];
          const ox = jetU.x * c + jetW.x * n, oy = jetU.y * c + jetW.y * n, oz = jetU.z * c + jetW.z * n;
          const at = (row * JET_SIDES + side) * 3;
          positions[at] = centreX + ox * radius;
          positions[at + 1] = centreY + oy * radius;
          positions[at + 2] = centreZ + oz * radius;
          normals[at] = jetAxis.x * alongSlope + ox * outSlope;
          normals[at + 1] = jetAxis.y * alongSlope + oy * outSlope;
          normals[at + 2] = oz * outSlope;
        }
      }
      jetPositions.needsUpdate = true;
      jetNormals.needsUpdate = true;
      return true;
    }

    function render(time: number) {
      if (disposed) return 0;
      lastTime = time;
      const wanted = time >= RAMP_FROM + 0.15 ? sharpRatio : flightRatio;
      if (wanted !== ratio) webgl.setPixelRatio((ratio = wanted));
      const push = 0.92 + 0.08 * easeInOutSine(span(time, 0.1, 3.05));
      // A short camera jolt when the cap pops.
      const jolt = 2.2 * Math.exp(-28 * Math.max(0, time - POP)) * Math.sin(70 * Math.max(0, time - POP)) * (time > POP ? 1 : 0);
      rig.position.set(restPosition.x, restPosition.y + jolt, restPosition.z);
      rig.rotation.set(0, 0, restAngle);
      rig.scale.set(restScale * push * SHOT.xScale / SHOT.yScale, restScale * push, restScale * push * SHOT.xScale / SHOT.yScale);
      pose(time);

      // The live lighting and the glass's own reflections hand back to the shot as it settles.
      const flight = 1 - easeInOutSine(span(time, 1.7, 3.0));
      for (const surface of reflections) surface.opacity = REFLECTIONS * (1 - 0.6 * flight);
      // As the cap goes back on, one glint sweeps left to right; it is gone before the vial rests.
      const sweep = span(time, 2.5, 3.25);
      glint.set(-1.15 + 2.3 * easeInOutSine(sweep), 0.2 * Math.sin(Math.PI * sweep));

      // The open neck: its lip and the oil at its brim show until the cap is back on.
      const open = time >= POP && time < LANDED;
      lip.visible = open;
      brim.visible = open && liquid;

      const clock = dropletClock(time);
      const rate = clockRate(time);
      const jetFade = 1 - span(time, 2.45, 2.75);
      jet.visible = liquid && open && clock > 0 && jetFade > 0 && shapeJet(clock, jetFade);
      jetMaterial.uniforms.opacity.value = jetFade;
      jetMaterial.depthWrite = jetFade > 0.6;

      // Drops fly from beside the neck's top, which they leave behind as they rise.
      for (const drop of droplets) {
        const fade = 1 - span(time, drop.gone[0], drop.gone[1]);
        const visible = time >= POP && clock > 0 && fade > 0;
        drop.mesh.visible = visible;
        if (!visible) continue;
        const up = climb(drop.velocity.y, clock);
        drop.mesh.position.set(
          mouth.x + drop.from.x + drop.velocity.x * clock + jetLean * up,
          mouth.y + drop.from.y + up,
          mouth.z + drop.from.z + drop.velocity.z * clock,
        );
        const rising = (drop.velocity.y - GRAVITY * clock) * oilReach;
        heading.set(drop.velocity.x + jetLean * rising, rising, drop.velocity.z);
        // Drops streak along their path when they move fast on screen, and wobble in slow motion.
        const stretch = 1 + Math.min(0.9, 0.22 * rate * heading.length()) + 0.06 * Math.sin(time * 3.1 + drop.wobble);
        heading.normalize();
        drop.mesh.quaternion.setFromUnitVectors(axis, heading);
        const size = drop.radius * (1 + 0.3 * Math.max(0, drop.mesh.position.z - mouth.z)) * (0.6 + 0.4 * span(clock, 0, 0.05)) * (0.8 + 0.2 * fade);
        drop.mesh.scale.set(size / Math.sqrt(stretch), size * stretch, size / Math.sqrt(stretch));
        drop.material.uniforms.opacity.value = fade;
        drop.material.depthWrite = fade > 0.6;
      }

      // Pieces fly the same paths, tumbling; nearer ones are a little larger. Being solid they do not
      // fade: as the clock runs back up to speed they drop out of the card, before the vial settles.
      for (const piece of pieces) {
        const fade = 1 - span(time, piece.gone[0], piece.gone[1]);
        const visible = time >= POP && clock > 0 && fade > 0;
        piece.mesh.visible = visible;
        if (!visible) continue;
        const up = climb(piece.velocity.y, clock);
        piece.mesh.position.set(
          mouth.x + piece.from.x + piece.velocity.x * clock + jetLean * up,
          mouth.y + piece.from.y + up,
          mouth.z + piece.from.z + piece.velocity.z * clock,
        );
        piece.mesh.quaternion.copy(spun.setFromAxisAngle(piece.spinAxis, piece.spin * clock)).multiply(piece.turn);
        piece.mesh.scale.setScalar(piece.size * (1 + 0.3 * Math.max(0, piece.mesh.position.z - mouth.z)));
        piece.material.opacity = fade;
        piece.material.depthWrite = fade > 0.6;
      }

      // The pieces still in the vial ride with it. The product shot the vial lands on has none, so
      // as the clock runs back up and the cap returns they settle down behind the label and are gone
      // before the vial rests.
      if (stash) {
        const left = 1 - smoothstep(RAMP_FROM + 0.1, LANDED - 0.2, time);
        stash.group.visible = left > 0;
        stash.group.position.y = -0.12 * (1 - left);
        stash.material.opacity = left;
        stash.material.depthWrite = left > 0.6;
      }

      webgl.render(scene, camera);
      return time < SLOW ? 16 * (1 - time / SLOW) ** 1.5 : 0;
    }

    function resize(width: number, height: number, rest: VialRest) {
      if (!width || !height || disposed) return;
      webgl.setSize(width, height);
      camera.left = 0;
      camera.right = width;
      camera.top = 0;
      camera.bottom = -height;
      camera.updateProjectionMatrix();
      // Where the shot's mesh origin lands once the CSS box is rotated about its centre.
      const shotScale = Math.min(rest.width / SHOT.width, rest.height / SHOT.height);
      const localX = (rest.width - SHOT.width * shotScale) / 2 + SHOT.x0 * shotScale - rest.width / 2;
      const localY = (rest.height - SHOT.height * shotScale) / 2 + SHOT.y0 * shotScale - rest.height / 2;
      const cos = Math.cos(rest.angle), sin = Math.sin(rest.angle);
      const x = rest.left + rest.width / 2 + localX * cos - localY * sin;
      const y = rest.top + rest.height / 2 + localX * sin + localY * cos;
      restPosition.set(x, -y, 0);
      restAngle = -rest.angle;
      restScale = SHOT.yScale * shotScale;

      // The highest the cap can float: its box at the top of its flight (tilted, so taller) must keep
      // clear of every line of text and of the card's top edge.
      const toCard = (u: number, v: number) => {
        const lx = localX + u * SHOT.xScale * shotScale, ly = localY - v * SHOT.yScale * shotScale;
        return [rest.left + rest.width / 2 + lx * cos - ly * sin, rest.top + rest.height / 2 + lx * sin + ly * cos];
      };
      const capWidth = shotX(CAP_SHOT.right) - shotX(CAP_SHOT.left), capHeight = shotY(CAP_SHOT.top) - shotY(CAP_SHOT.bottom);
      const taller = (capHeight * Math.cos(CAP_TILT) + capWidth * Math.sin(CAP_TILT) - capHeight) / 2 + 0.03;
      const blocked = (lift: number, sideways: number) => {
        // Its sides widen a little as it tilts and turns in flight.
        const corners = [
          toCard(shotX(CAP_SHOT.left) - 0.12 + sideways, shotY(CAP_SHOT.bottom) + lift),
          toCard(shotX(CAP_SHOT.right) + 0.12 + sideways, shotY(CAP_SHOT.bottom) + lift),
          toCard(shotX(CAP_SHOT.left) - 0.12 + sideways, shotY(CAP_SHOT.top) + lift + taller),
          toCard(shotX(CAP_SHOT.right) + 0.12 + sideways, shotY(CAP_SHOT.top) + lift + taller),
        ];
        const left = Math.min(...corners.map(c => c[0])), right = Math.max(...corners.map(c => c[0]));
        const top = Math.min(...corners.map(c => c[1])), bottom = Math.max(...corners.map(c => c[1]));
        if (top < 8 || left < 8 || right > width - 8) return true;
        // Clear by 18px beside a line of text and 10px above or below it.
        return rest.obstacles.some(line => left < line.right + 18 && right > line.left - 18 && top < line.bottom + 10 && bottom > line.top - 10);
      };
      // The oil's height and the jet's lean (left or right) for a cap drift: the most height, then the least lean,
      // that keeps the jet's head clear of the floating cap (its box in the rig through the slow
      // motion) and of the text. A larger lean must buy clearly more height.
      capMesh.updateMatrix();
      const corner = new THREE.Vector3(), toRig = new THREE.Matrix4();
      const head = JET[JET.length - 1];
      const fitJet = () => {
        const moments = [0.45, 0.8, 1.2, 1.6, 2.0].map(time => {
          pose(time);
          toRig.copy(motion.matrix).multiply(capPivot.matrix).multiply(capMesh.matrix);
          const box = { left: Infinity, right: -Infinity, bottom: Infinity, top: -Infinity };
          for (let i = 0; i < 8; i++) {
            corner.set(i & 1 ? capBox.max.x : capBox.min.x, i & 2 ? capBox.max.y : capBox.min.y, i & 4 ? capBox.max.z : capBox.min.z).applyMatrix4(toRig);
            box.left = Math.min(box.left, corner.x); box.right = Math.max(box.right, corner.x);
            box.bottom = Math.min(box.bottom, corner.y); box.top = Math.max(box.top, corner.y);
          }
          return { clock: dropletClock(time), mouth: mouth.clone(), box };
        });
        const clear = (reach: number, lean: number) => moments.every(({ clock, mouth: from, box }) => {
          const along = (head.speed * clock - 0.5 * GRAVITY * clock * clock) * reach / Math.hypot(lean, 1);
          const x = from.x + lean * along, y = from.y + along, r = (contents.kind === "oil" ? head.radius : PIECE_REACH[contents.kind]) + 0.04;
          // Oil must not run into the cap; solid pieces scatter around it.
          if (liquid && x + r > box.left && x - r < box.right && y + r > box.bottom && y - r < box.top) return false;
          const [left, top] = toCard(x - r, y + r), [right, bottom] = toCard(x + r, y - r);
          if (Math.min(top, bottom) < 8) return false;
          return !rest.obstacles.some(line => Math.min(left, right) < line.right + 6 && Math.max(left, right) > line.left - 6
            && Math.min(top, bottom) < line.bottom + 6 && Math.max(top, bottom) > line.top - 6);
        });
        let chosen = { reach: -1, lean: 0 };
        for (const lean of JET_LEANS) {
          let reach = 1;
          while (reach > 0.25 && !clear(reach, lean)) reach -= 0.05;
          if (reach > chosen.reach + 0.1) chosen = { reach, lean };
        }
        return chosen;
      };
      // The first drift that lets the cap float high and the jet rise nearly in full wins; failing
      // that, the best mix of the two, the oil's height counting most.
      // The most room any drift leaves above the vial decides whether it must hover lower.
      let room = 0;
      for (const sideways of CAP_SIDEWAYS) {
        let lift = CAP_LIFT;
        while (lift > room && blocked(lift, sideways)) lift -= 0.01;
        room = Math.max(room, lift);
      }
      sink = room >= 0.35 ? 0 : 0.5 - room;
      let best = { lift: 0, sideways: CAP_SIDEWAYS[0], reach: 0, lean: 0, score: -1 };
      for (const sideways of CAP_SIDEWAYS) {
        // Well out to the side, the cap may also sink a little below its seat, clear of the neck.
        const lowest = Math.abs(sideways) >= 0.6 ? -0.15 : 0;
        let lift = CAP_LIFT;
        while (lift > lowest && blocked(lift, sideways)) lift -= 0.01;
        // No height clears the text or keeps the cap inside the card at this drift.
        if (blocked(Math.max(lowest, lift), sideways)) continue;
        capLift = Math.max(lowest, lift);
        capSideways = sideways;
        const { reach, lean } = fitJet();
        // An upright jet looks most natural, so lean costs a little.
        const gap = capLift + sink;
        const score = 0.5 * gap + reach - 0.3 * Math.abs(lean), good = gap >= 0.35 && reach >= 0.85 && Math.abs(lean) <= 0.36;
        if (good || score > best.score + 0.08) best = { lift: capLift, sideways, reach, lean, score };
        if (good) break;
      }
      if (best.score < 0) {
        // Nowhere fits: the cap just pops off its neck, and the oil rises what it can.
        capLift = 0;
        capSideways = CAP_SIDEWAYS[0];
        Object.assign(best, { lift: 0, sideways: capSideways }, fitJet());
      }
      capLift = best.lift;
      capSideways = best.sideways;
      oilReach = best.reach;
      jetLean = best.lean;
      if (import.meta.env.DEV) Object.assign(host, { vialBurstOil: { capLift, capSideways, oilReach, jetLean, sink } });
      const width3d = SHOT.xScale / SHOT.yScale;
      const restBody = new THREE.Matrix4().makeRotationZ(restAngle).multiply(new THREE.Matrix4().makeScale(width3d, 1, width3d));
      bodyLight.relightRest.value.getNormalMatrix(restBody);
      capLight.relightRest.value.getNormalMatrix(restBody.multiply(new THREE.Matrix4().makeScale(capScaleX, capScaleY, capScaleX)));
      render(lastTime);
    }

    // Every shader is compiled and every texture uploaded now, with the hidden parts shown for the
    // moment, so nothing stalls the first frames of the entrance.
    const hidden: THREE.Object3D[] = [];
    scene.traverse(object => { if (!object.visible) { object.visible = true; hidden.push(object); } });
    try { await webgl.compileAsync(scene, camera); }
    finally { for (const object of hidden) object.visible = false; }
    signal.throwIfAborted();
    for (const value of textures) {
      webgl.initTexture(value);
      await breathe();
      signal.throwIfAborted();
    }
    // One real frame, off the page, with every part drawn: the graphics driver prepares a shader on
    // its first draw, which would otherwise be the frame a part first appears in during the entrance.
    const culled: THREE.Object3D[] = [];
    scene.traverse(object => { if (object.frustumCulled) { object.frustumCulled = false; culled.push(object); } });
    for (const object of hidden) object.visible = true;
    try { webgl.render(scene, camera); }
    finally {
      for (const object of hidden) object.visible = false;
      for (const object of culled) object.frustumCulled = true;
    }
    webgl.clear();
    await breathe();
    signal.throwIfAborted();

    host.appendChild(webgl.domElement);
    return { render, resize, duration: DURATION, dispose };
  } catch (error) {
    dispose();
    throw error;
  }
}
