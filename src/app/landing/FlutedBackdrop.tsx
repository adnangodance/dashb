import { useEffect, useRef } from "react";

// Slanted glass reeds over one tight diagonal ribbon (ice, brand blue, indigo) on a pale ground,
// drawn behind the hero. Same construction as the BatchRx hero glass in its "beam" mode, in ScriptLinkRx colours.
// The CSS gradient on .sx-glass shows instead when WebGL is unavailable.
const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float scale;
uniform float time;
uniform float rise;

const vec2 ACROSS = vec2(.9659258, .258819);
const vec2 ALONG = vec2(-.258819, .9659258);
const float PITCH = 44.;
// The glass is laid out on a frame larger than the hero, in hero widths, so the ribbon crosses its right half.
const vec2 FRAME_AT = vec2(.15, .342);
const vec2 FRAME = vec2(1.75, 1.18);

const vec3 PAPER = vec3(1.);
const vec3 GROUND = vec3(.957, .965, .984);
const vec3 SHINE = vec3(.976, .984, 1.);
const vec3 ICE = vec3(.737, .788, 1.);
const vec3 BLUE = vec3(.247, .369, .984);
const vec3 INDIGO = vec3(.129, .188, .584);

vec3 hueShift(vec3 c, float angle) {
  const vec3 k = vec3(.57735);
  float co = cos(angle);
  return clamp(c * co + cross(k, c) * sin(angle) + k * dot(k, c) * (1. - co), 0., 1.);
}

// The ribbon seen through the glass: an ice leading edge on the upper right, brand blue,
// then indigo carrying down to the lower left; past it the pale ground returns.
vec3 ribbon(vec2 p, vec2 frame, vec3 blue) {
  vec2 n = p / frame;
  float nx = clamp(n.x, -.15, 1.25);
  float wave = .045 * sin(nx * 4.8 + .4 * sin(time * .25)) + .016 * sin(nx * 8.6 - time * .35);
  float d = (n.y - (.86 - .64 * smoothstep(0., .98, nx) + wave)) / (.72 + .56 * smoothstep(.22, 1., nx)) * 1.35;
  float warm = smoothstep(.3, .72, nx);
  float lead = mix(-.16, 0., warm);
  float wIce = smoothstep(-.2, -.08, d) * (1. - smoothstep(-.02, .08, d)) * warm;
  float wBlue = smoothstep(lead - .06, lead + .06, d) * (1. - smoothstep(.12, .22, d));
  float wIndigo = smoothstep(.1, .2, d) * (1. - smoothstep(.26, .4, d));
  float sum = wIce + wBlue + wIndigo;
  if (sum > 1.) { wIce /= sum; wBlue /= sum; wIndigo /= sum; sum = 1.; }
  vec3 c = GROUND * (1. - sum) + ICE * wIce + blue * wBlue + INDIGO * wIndigo;
  // Lift the seams between tones toward white, like light through glass.
  float seam = exp(-pow((d + .03) / .05, 2.)) * warm + exp(-pow((d - .16) / .05, 2.));
  return mix(c, SHINE, clamp(seam, 0., 1.) * .16);
}

void main() {
  vec2 css = vec2(gl_FragCoord.x, size.y * scale - gl_FragCoord.y) / scale;
  vec2 frame = FRAME * size.x;
  vec2 pos = css + FRAME_AT * size.x;
  vec2 drift = vec2(sin(time * .14), cos(time * .1) * .55) * 14.
    + vec2(sin(pos.y * .0036 + time * .4), cos(pos.x * .003 + time * .32)) * 10.;
  vec3 blue = hueShift(BLUE, .055 * sin(time * .28 + pos.x / frame.x * 1.4 - pos.y / frame.y * .8));

  // Four samples across each device pixel keep the reed edges and hairlines smooth.
  vec3 c = vec3(0.);
  for (int i = 0; i < 4; i++) {
    vec2 g = pos + ACROSS * (float(i) - 1.5) * .25 / scale;
    float u = fract(dot(g, ACROSS) / PITCH);
    float lens = (u - .5) * 2.;
    float across = (lens * .72 + lens * lens * lens * .28) * PITCH * 1.55;
    float along = (lens * lens - .35) * PITCH * .45;
    vec3 back = ribbon(g + ACROSS * across + ALONG * along + drift + vec2(0., rise), frame, blue);
    float light = .46 * exp(-pow((u - .018) / .012, 2.)) + .055 * exp(-pow((u - .1) / .09, 2.)) + .14 * exp(-pow((u - .985) / .012, 2.));
    float chroma = max(back.r, max(back.g, back.b)) - min(back.r, min(back.g, back.b));
    c += back * (1. - .022 * smoothstep(.45, .96, u)) + light * mix(.4, 1., smoothstep(.01, .2, chroma));
  }
  c = min(c * .25, 1.);

  // Fade to the plain panel toward the top left, behind the headline (a 155deg mask across the frame).
  vec2 dir = vec2(.4226183, .9063078);
  float t = .5 + dot(pos - frame * .5, dir) / (frame.x * dir.x + frame.y * dir.y);
  c = mix(PAPER, c, smoothstep(.28, .5, t));

  // Half a step of noise hides 8-bit banding in the long, pale gradients.
  float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  gl_FragColor = vec4(c + (grain - .5) / 255., 1.);
}`;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export function FlutedBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let gl: WebGLRenderingContext | null = null;
    let locations: Record<"size" | "scale" | "time" | "rise", WebGLUniformLocation | null> | null = null;
    let visible = false;
    let frame = 0;
    let elapsed = 0;
    let last = 0;

    const setup = () => {
      gl = canvas.getContext("webgl", { alpha: false, antialias: false });
      const program = gl && createProgram(gl);
      if (!gl || !program) { gl = null; canvas.hidden = true; return; }
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      locations = { size: gl.getUniformLocation(program, "size"), scale: gl.getUniformLocation(program, "scale"), time: gl.getUniformLocation(program, "time"), rise: gl.getUniformLocation(program, "rise") };
    };

    const draw = (now: number) => {
      frame = 0;
      if (!gl || !locations || !visible) return;
      elapsed += last ? Math.min(now - last, 50) / 1000 : 0;
      last = now;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const width = host.clientWidth, height = host.clientHeight;
      const pixelWidth = Math.max(1, Math.round(width * scale)), pixelHeight = Math.max(1, Math.round(height * scale));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) { canvas.width = pixelWidth; canvas.height = pixelHeight; }
      gl.viewport(0, 0, pixelWidth, pixelHeight);
      gl.uniform2f(locations.size, width, height);
      gl.uniform1f(locations.scale, scale);
      gl.uniform1f(locations.time, elapsed);
      // The ribbon rises into place over the first 1.6s on screen.
      gl.uniform1f(locations.rise, motion.matches ? 0 : 180 * Math.pow(1 - Math.min(1, elapsed / 1.6), 3));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const schedule = () => { if (!frame && visible && !document.hidden) { last = 0; frame = requestAnimationFrame(draw); } };

    // Nothing is created until the hero is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) { cancelAnimationFrame(frame); frame = 0; return; }
      if (!gl && !canvas.hidden) setup();
      schedule();
    });
    observer.observe(host);
    const resize = new ResizeObserver(schedule);
    resize.observe(host);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    const lost = () => { cancelAnimationFrame(frame); frame = 0; gl = null; canvas.hidden = true; };
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return <div className="sx-glass" aria-hidden="true"><canvas ref={ref} /></div>;
}
