import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// Version 25's hero, in real 3D: one order drawn as a cube of glossy blocks (its parts), with the
// yellow "Pharmacy" block hovering over the one gap until it drops in. Same layout as the SVG cube
// it replaces, read in iso units: x runs to the front right (+X), y to the front left (+Z), z up (+Y).

export type CubeFrame = {
  // Anchors for the HTML tags, in CSS pixels inside the host.
  patient: { x: number; y: number };
  piece: { x: number; y: number };
  slot: { x: number; y: number };
  // 0 while the piece hovers, 1 once it sits in the gap.
  seated: number;
};

export type PageloopCubeScene = {
  setProgress(progress: number): void;
  setPointer(x: number, y: number): void;
  setRunning(running: boolean): void;
  resize(): void;
  dispose(): void;
};

type Part = { x: number; y: number; z: number; w: number; d: number; h: number; tone: "blue" | "sky" | "deep"; front?: string; side?: string };

const H = 0.8;
const parts: Part[] = [
  { x: 0, y: 0, z: 0, w: 3, d: 1.5, h: H, tone: "deep" },
  { x: 0, y: 1.5, z: 0, w: 1.6, d: 1.5, h: H, tone: "deep", front: "Refills" },
  { x: 1.6, y: 1.5, z: 0, w: 1.4, d: 1.5, h: H, tone: "deep", front: "Records" },
  { x: 0, y: 0, z: H, w: 1.5, d: 3, h: H, tone: "blue", front: "Tracking" },
  { x: 1.5, y: 0, z: H, w: 1.5, d: 3, h: H, tone: "sky", front: "Payment", side: "Prescription" },
  { x: 0, y: 0, z: H * 2, w: 1.5, d: 1.5, h: H, tone: "sky" },
  { x: 0, y: 1.5, z: H * 2, w: 1.5, d: 1.5, h: H, tone: "blue", front: "Patient" },
  { x: 1.5, y: 1.5, z: H * 2, w: 1.5, d: 1.5, h: H, tone: "blue", front: "Catalog", side: "Price" },
];
const slot = { x: 1.5, y: 0, z: H * 2, w: 1.5, d: 1.5, h: H };
const SEAM = 0.055;
const HOVER = 1.35;
const CENTER = new THREE.Vector3(1.5, 1.2, 1.5);

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (a: number, b: number, value: number) => { const t = clamp((value - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeOutBack = (t: number) => { const c = 1.5; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
// A drop that lands at t = .72 and settles with one small bounce.
const dropCurve = (t: number) => {
  if (t < 0.72) { const u = t / 0.72; return u * u; }
  const u = (t - 0.72) / 0.28;
  return 1 - Math.sin(u * Math.PI) * 0.06 * (1 - u);
};

// Text for a block face: a small document glyph and the label, white on transparent.
function labelTexture(text: string, ink: string, renderer: THREE.WebGLRenderer) {
  const scale = 4;
  const font = `500 ${15 * scale}px "Geist Variable", "ScriptLink Landing Inter", Arial, sans-serif`;
  const measure = document.createElement("canvas").getContext("2d")!;
  measure.font = font;
  const width = Math.ceil(measure.measureText(text).width + 34 * scale);
  const height = 26 * scale;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  context.font = font;
  context.fillStyle = ink;
  context.strokeStyle = ink;
  context.lineWidth = 1.5 * scale;
  context.lineJoin = "round";
  // Document glyph
  const gx = 4 * scale, gy = 6 * scale, gw = 11 * scale, gh = 14 * scale, fold = 3.5 * scale;
  context.beginPath();
  context.moveTo(gx, gy);
  context.lineTo(gx + gw - fold, gy);
  context.lineTo(gx + gw, gy + fold);
  context.lineTo(gx + gw, gy + gh);
  context.lineTo(gx, gy + gh);
  context.closePath();
  context.stroke();
  context.beginPath();
  context.moveTo(gx + 3 * scale, gy + 7 * scale); context.lineTo(gx + gw - 3 * scale, gy + 7 * scale);
  context.moveTo(gx + 3 * scale, gy + 10 * scale); context.lineTo(gx + gw - 4 * scale, gy + 10 * scale);
  context.stroke();
  context.textBaseline = "middle";
  context.fillText(text, 22 * scale, height / 2 + scale);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return { texture, aspect: width / height };
}

export async function createPageloopCube(host: HTMLElement, options: { reduced: boolean; onFrame: (frame: CubeFrame) => void; onReady: () => void }): Promise<PageloopCubeScene> {
  await document.fonts?.ready;
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.className = "pl-cube-canvas";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.03).texture;
  scene.environment = environment;
  room.dispose?.();

  const camera = new THREE.PerspectiveCamera(22, 1, 0.1, 100);
  // Key from above and a little to the left: tops brightest, the left faces mid, the right faces deepest.
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(-2, 10, 3.5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xcfe0ff, 0.55);
  fill.position.set(8, 3, 2);
  scene.add(fill);
  scene.add(new THREE.HemisphereLight(0xdfe9ff, 0x0f2a6e, 0.35));

  const disposables: { dispose(): void }[] = [pmrem, environment];
  const material = (color: string, extra: THREE.MeshPhysicalMaterialParameters = {}) => {
    const surface = new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 0.42, ...extra });
    disposables.push(surface);
    return surface;
  };
  const surfaces = {
    deep: material("#1e4fc4"),
    blue: material("#2563dc"),
    sky: material("#4a87ec"),
    yellow: material("#f3c62e", { roughness: 0.36, clearcoat: 0.9, envMapIntensity: 0.4 }),
  };

  // Everything turns together; `rig` holds the blocks in iso units, centred.
  const rig = new THREE.Group();
  rig.position.copy(CENTER).multiplyScalar(-1);
  const turn = new THREE.Group();
  turn.add(rig);
  scene.add(turn);

  const labelMaterial = (text: string, ink = "#ffffff") => {
    const { texture, aspect } = labelTexture(text, ink, renderer);
    const surface = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.94, polygonOffset: true, polygonOffsetFactor: -2 });
    disposables.push(texture, surface);
    return { surface, aspect };
  };
  const LABEL_H = 0.27;
  const addLabels = (target: THREE.Object3D, box: { w: number; d: number; h: number }, front?: string, side?: string, ink?: string) => {
    if (front) {
      const { surface, aspect } = labelMaterial(front, ink);
      const plane = new THREE.PlaneGeometry(LABEL_H * aspect, LABEL_H);
      disposables.push(plane);
      const mesh = new THREE.Mesh(plane, surface);
      mesh.position.set(-box.w / 2 + 0.16 + (LABEL_H * aspect) / 2, box.h * 0.04, box.d / 2 + 0.004);
      target.add(mesh);
    }
    if (side) {
      const { surface, aspect } = labelMaterial(side, ink);
      const plane = new THREE.PlaneGeometry(LABEL_H * aspect, LABEL_H);
      disposables.push(plane);
      const mesh = new THREE.Mesh(plane, surface);
      mesh.rotation.y = Math.PI / 2;
      mesh.position.set(box.w / 2 + 0.004, box.h * 0.04, box.d / 2 - 0.16 - (LABEL_H * aspect) / 2);
      target.add(mesh);
    }
  };

  const block = (box: { w: number; d: number; h: number }, surface: THREE.Material) => {
    const geometry = new RoundedBoxGeometry(box.w - SEAM, box.h - SEAM, box.d - SEAM, 5, 0.075);
    disposables.push(geometry);
    return new THREE.Mesh(geometry, surface);
  };

  type Built = { group: THREE.Group; home: THREE.Vector3; order: number };
  const built: Built[] = parts.map((part, index) => {
    const group = new THREE.Group();
    group.add(block(part, surfaces[part.tone]));
    addLabels(group, { w: part.w - SEAM, d: part.d - SEAM, h: part.h - SEAM }, part.front, part.side);
    const home = new THREE.Vector3(part.x + part.w / 2, part.z + part.h / 2, part.y + part.d / 2);
    group.position.copy(home);
    rig.add(group);
    return { group, home, order: index };
  });

  // The gap: faint glass with a dashed yellow outline.
  const slotHome = new THREE.Vector3(slot.x + slot.w / 2, slot.z + slot.h / 2, slot.y + slot.d / 2);
  const ghostGeometry = new RoundedBoxGeometry(slot.w - SEAM, slot.h - SEAM, slot.d - SEAM, 3, 0.06);
  const ghostMaterial = new THREE.MeshPhysicalMaterial({ color: "#eaf1ff", transparent: true, opacity: 0.22, roughness: 0.15, clearcoat: 1, depthWrite: false, envMapIntensity: 1.2 });
  const ghost = new THREE.Mesh(ghostGeometry, ghostMaterial);
  ghost.position.copy(slotHome);
  ghost.renderOrder = 2;
  rig.add(ghost);
  const edgeGeometry = new THREE.EdgesGeometry(new THREE.BoxGeometry(slot.w - SEAM, slot.h - SEAM, slot.d - SEAM));
  const edgeMaterial = new THREE.LineDashedMaterial({ color: "#ffe27a", dashSize: 0.09, gapSize: 0.07, transparent: true, opacity: 0.95, depthWrite: false });
  const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
  edges.computeLineDistances();
  edges.position.copy(slotHome);
  edges.renderOrder = 3;
  rig.add(edges);
  disposables.push(ghostGeometry, ghostMaterial, edgeGeometry, edgeMaterial);

  // The landing ring: a flat glow that spreads from the slot's top when the piece lands.
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 256;
  const glowContext = glowCanvas.getContext("2d")!;
  const glowGradient = glowContext.createRadialGradient(128, 128, 0, 128, 128, 128);
  glowGradient.addColorStop(0, "rgba(255, 248, 214, 0)");
  glowGradient.addColorStop(0.55, "rgba(255, 248, 214, 0)");
  glowGradient.addColorStop(0.78, "rgba(255, 248, 214, 0.75)");
  glowGradient.addColorStop(1, "rgba(255, 248, 214, 0)");
  glowContext.fillStyle = glowGradient;
  glowContext.fillRect(0, 0, 256, 256);
  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  disposables.push(glowTexture);
  const ringGeometry = new THREE.PlaneGeometry(2.1, 2.1);
  const ringMaterial = new THREE.MeshBasicMaterial({ map: glowTexture, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(ringGeometry, ringMaterial);
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(slotHome.x, slot.z + slot.h + 0.02, slotHome.z);
  rig.add(ring);
  disposables.push(ringGeometry, ringMaterial);

  const piece = new THREE.Group();
  piece.add(block(slot, surfaces.yellow));
  addLabels(piece, { w: slot.w - SEAM, d: slot.d - SEAM, h: slot.h - SEAM }, undefined, "Pharmacy", "#4a3a05");
  rig.add(piece);

  // State
  let progress = 0;
  const pointer = new THREE.Vector2();
  const eased = new THREE.Vector2();
  let running = false;
  let frame = 0;
  let width = 1, height = 1;
  const start = performance.now();
  let introAt = options.reduced ? -Infinity : -1;
  let seat = options.reduced ? 1 : 0;
  let seatFrom = seat, seatTo = seat, seatAt = 0;
  let landedAt = -Infinity;
  let previousT = 1;
  let disposed = false;

  const toScreen = (point: THREE.Vector3) => {
    const projected = point.clone().project(camera);
    return { x: (projected.x * 0.5 + 0.5) * width, y: (-projected.y * 0.5 + 0.5) * height };
  };

  const resize = () => {
    width = Math.max(1, host.clientWidth);
    height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Fit the cube plus the hovering piece; narrow hosts pull the camera back.
    const distance = 15.2 * Math.max(1, 1.15 / camera.aspect);
    const direction = new THREE.Vector3(1, 0.78, 1).normalize();
    camera.position.copy(direction.multiplyScalar(distance));
    camera.lookAt(0, 0.35, 0);
    camera.updateProjectionMatrix();
    if (!running) draw(performance.now());
  };

  const draw = (now: number) => {
    const time = (now - start) / 1000;
    if (introAt < 0 && introAt !== -Infinity) introAt = time;
    const intro = introAt === -Infinity ? 99 : time - introAt;

    // Seat target: scrolled past the start, or the idle loop while the page sits at the top.
    let target = 0;
    if (options.reduced || progress > 0.16) target = 1;
    else if (intro > 3.4) target = Math.floor((intro - 3.4) / 4.5) % 2 === 0 ? 1 : 0;
    if (target !== seatTo) {
      seatFrom = seat;
      seatTo = target;
      seatAt = time;
    }
    const span = seatTo === 1 ? 0.75 : 0.65;
    const t = clamp((time - seatAt) / span);
    seat = seatTo === 1 ? seatFrom + (1 - seatFrom) * dropCurve(t) : seatFrom * (1 - smooth(0, 1, t));
    if (seatTo === 1 && seatFrom < 0.5 && previousT < 0.72 && t >= 0.72) landedAt = time;
    previousT = seatTo === 1 ? t : 0;

    // Blocks build up from below on the first appearance.
    for (const item of built) {
      const local = clamp((intro - 0.12 * item.order) / 0.7);
      const rise = easeOutBack(local);
      item.group.position.set(item.home.x, item.home.y + (1 - rise) * 2.2, item.home.z);
      item.group.scale.setScalar(0.75 + 0.25 * clamp(local * 1.4));
      item.group.visible = local > 0;
    }
    const pieceIntro = clamp((intro - 1.1) / 0.8);
    const bob = options.reduced ? 0 : Math.sin(time * 1.8) * 0.06 * (1 - seat);
    const hover = HOVER * (1 - seat) + bob + (1 - easeOutBack(pieceIntro)) * 2.4;
    piece.position.set(slotHome.x, slotHome.y + hover, slotHome.z);
    piece.rotation.set(0.06 * (1 - seat), 0.22 * (1 - seat) * Math.sin(time * 0.6 + 0.4), -0.05 * (1 - seat));
    piece.visible = pieceIntro > 0;

    // Landing: a small squash of the cube and a ring of light from the slot.
    const sinceLanding = time - landedAt;
    const thump = sinceLanding >= 0 && sinceLanding < 0.4 ? Math.sin((sinceLanding / 0.4) * Math.PI) : 0;
    rig.scale.set(1 + thump * 0.012, 1 - thump * 0.02, 1 + thump * 0.012);
    const ringT = clamp(sinceLanding / 0.9);
    ringMaterial.opacity = sinceLanding >= 0 && ringT < 1 ? (1 - ringT) ** 1.5 * 0.9 : 0;
    ring.scale.setScalar(0.9 + ringT * 1.3);
    ghostMaterial.opacity = 0.22 * (1 - seat);
    edgeMaterial.opacity = 0.95 * (1 - smooth(0.6, 1, seat));
    edges.visible = edgeMaterial.opacity > 0.01;

    // Scroll turns and lifts the cube a little; the pointer leans it.
    eased.lerp(pointer, options.reduced ? 1 : 0.06);
    turn.rotation.y = -0.16 + progress * 0.42 + eased.x * 0.1;
    turn.rotation.x = eased.y * 0.05;
    turn.position.y = progress * 0.5 + (options.reduced ? 0 : Math.sin(time * 0.9) * 0.04);
    turn.scale.setScalar(1 + progress * 0.14);

    renderer.render(scene, camera);
    const anchor = (x: number, y: number, z: number) => toScreen(new THREE.Vector3(x, y, z).applyMatrix4(rig.matrixWorld));
    options.onFrame({
      patient: anchor(0, H * 2.5, 3),
      piece: toScreen(new THREE.Vector3(slot.w / 2, slot.h / 2, -slot.d / 2).applyMatrix4(piece.matrixWorld)),
      slot: anchor(slot.x + slot.w, slot.z + slot.h * 0.5, slot.y + 0.2),
      seated: seat,
    });
  };

  const loop = (now: number) => {
    frame = 0;
    if (!running || disposed) return;
    draw(now);
    frame = requestAnimationFrame(loop);
  };

  resize();
  options.onReady();

  return {
    setProgress(value) { progress = clamp(value); if (!running) draw(performance.now()); },
    setPointer(x, y) { pointer.set(clamp(x, -1, 1), clamp(y, -1, 1)); },
    setRunning(value) {
      const next = value && !options.reduced;
      if (next === running) { if (!next) draw(performance.now()); return; }
      running = next;
      if (running && !frame) frame = requestAnimationFrame(loop);
      if (!running) { cancelAnimationFrame(frame); frame = 0; draw(performance.now()); }
    },
    resize,
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      for (const item of disposables) item.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
