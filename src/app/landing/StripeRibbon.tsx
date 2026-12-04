import { useEffect, useRef } from "react";

// A twisted silk ribbon for the version 1 hero, drawn on a 2D canvas as fine strands that follow one
// curved path. Each strand sits at a fixed place across the ribbon's width; the twist folds that width
// along the path, so the strands bunch where the ribbon turns edge-on. It draws one still frame for
// reduced motion and only animates while the canvas is on screen.

type Rgb = [number, number, number];
const hex = (value: string): Rgb => [1, 3, 5].map(i => parseInt(value.slice(i, i + 2), 16)) as Rgb;
const FRONT = ["#ffcf8a", "#ff8a3d", "#ff5b6e", "#ff4fa3", "#d14dff", "#8b6bff"].map(hex);
const BACK = ["#b9c8ff", "#8b9bff", "#7a5cff", "#a64dff", "#e14fd0", "#ff7aa8"].map(hex);
const STRANDS = 64;
const SAMPLES = 90;

function mix(a: Rgb, b: Rgb, t: number): Rgb {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}
function palette(colors: Rgb[], t: number): Rgb {
  const x = Math.min(.9999, Math.max(0, t)) * (colors.length - 1);
  return mix(colors[Math.floor(x)], colors[Math.floor(x) + 1], x - Math.floor(x));
}
const css = ([r, g, b]: Rgb, alpha = 1) => `rgba(${r | 0},${g | 0},${b | 0},${alpha})`;

// Cubic Bézier through four points given as fractions of the canvas.
function point(p: number[][], s: number, w: number, h: number) {
  const u = 1 - s;
  const a = u * u * u, b = 3 * u * u * s, c = 3 * u * s * s, d = s * s * s;
  return [(a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0]) * w, (a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1]) * h];
}

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, time: number) {
  ctx.clearRect(0, 0, w, h);
  const narrow = w < 640;
  // The path enters above the top edge, swings left, then leaves past the bottom right.
  const sway = Math.sin(time * .00021) * .025;
  const path = narrow
    ? [[.78, -.25], [.2 + sway, .28], [.9, .62], [1.2, 1.12]]
    : [[.52, -.18], [.18 + sway, .36], [.86 - sway, .52], [.98, 1.12]];
  const half = Math.min(w, h) * (narrow ? .2 : .19);

  const centre: number[][] = [], normal: number[][] = [], twist: number[] = [], width: number[] = [];
  for (let i = 0; i <= SAMPLES; i++) {
    const s = i / SAMPLES;
    const [x, y] = point(path, s, w, h);
    const [x2, y2] = point(path, Math.min(1, s + .004), w, h);
    const [x1, y1] = point(path, Math.max(0, s - .004), w, h);
    const length = Math.hypot(x2 - x1, y2 - y1) || 1;
    centre.push([x, y]);
    normal.push([-(y2 - y1) / length, (x2 - x1) / length]);
    twist.push(Math.cos(s * Math.PI * 2.35 + time * .00034 + Math.sin(s * 3 + time * .0002) * .6));
    width.push(half * (.78 + .22 * Math.sin(s * Math.PI * 1.4 + .6)));
  }

  // Strands at the ribbon's edges go first so the middle reads as the front of the fold.
  const order = Array.from({ length: STRANDS }, (_, i) => i).sort((a, b) => Math.abs(b - (STRANDS - 1) / 2) - Math.abs(a - (STRANDS - 1) / 2));
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const k of order) {
    const across = k / (STRANDS - 1) * 2 - 1;
    const gradient = ctx.createLinearGradient(0, centre[0][1], 0, centre[SAMPLES][1]);
    ctx.beginPath();
    for (let i = 0; i <= SAMPLES; i++) {
      const fold = twist[i];
      const offset = across * width[i] * fold;
      const x = centre[i][0] + normal[i][0] * offset;
      const y = centre[i][1] + normal[i][1] * offset;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      if (i % 6 === 0) {
        // The face turned to the viewer is warm, the reverse is cool; it brightens as it turns edge-on.
        const face = fold >= 0 ? palette(FRONT, (across + 1) / 2) : palette(BACK, (1 - across) / 2);
        const light = Math.pow(1 - Math.abs(fold), 2.4) * .55;
        const fade = Math.min(1, i / (SAMPLES * .12)) * Math.min(1, (SAMPLES - i) / (SAMPLES * .06));
        // The path only ever moves down, so the centre's height places each stop along the strand.
        const stop = (centre[i][1] - centre[0][1]) / (centre[SAMPLES][1] - centre[0][1]);
        gradient.addColorStop(Math.min(1, Math.max(0, stop)), css(mix(face, [255, 255, 255], light), .92 * fade));
      }
    }
    ctx.strokeStyle = gradient;
    ctx.lineWidth = Math.max(1, (half * 2) / STRANDS * 1.55);
    ctx.stroke();
  }
}

export function StripeRibbon({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, visible = true, width = 0, height = 0;
    const start = performance.now() - 9000;

    const render = (now: number) => {
      frame = 0;
      draw(ctx, width, height, reduced.matches ? 9000 : now - start);
      if (visible && !reduced.matches) frame = requestAnimationFrame(render);
    };
    const restart = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(render); };
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    };
    const sizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) restart(); });
    sizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    reduced.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      reduced.removeEventListener("change", restart);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
