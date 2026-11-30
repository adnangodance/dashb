import { useEffect, useRef } from "react";

// Slanted glass reeds over a diagonal brand-blue band, drawn behind the hero.
// The CSS gradient on .sx-glass shows instead when WebGL is unavailable.
const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }";

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float scale;
uniform float time;

const vec2 ACROSS = vec2(.966, .259);
const float PITCH = 54.;
const vec3 WHITE = vec3(1.);
const vec3 ICE = vec3(.78, .84, 1.);
const vec3 BLUE = vec3(.247, .369, .984);
const vec3 NAVY = vec3(.051, .071, .318);

vec3 field(vec2 css) {
  vec2 n = css / size;
  float ridge = .97 - .8 * smoothstep(.18, 1.05, n.x)
    + .03 * sin(n.x * 5. + time * .3) + .012 * sin(n.x * 9. - time * .4);
  float d = (n.y - ridge) / (.7 + .5 * smoothstep(.3, 1., n.x));
  vec3 c = mix(WHITE, ICE, smoothstep(-.24, -.03, d));
  c = mix(c, BLUE, smoothstep(-.03, .15, d));
  c = mix(c, NAVY, smoothstep(.15, .34, d));
  return mix(c, ICE, smoothstep(.38, .66, d));
}

void main() {
  vec2 css = vec2(gl_FragCoord.x, size.y * scale - gl_FragCoord.y) / scale;
  float u = fract(dot(css, ACROSS) / PITCH);
  float lens = (u - .5) * 2.;
  vec3 c = field(css + ACROSS * lens * PITCH * 1.5 + vec2(0., (lens * lens - .35) * PITCH * .4));
  float tint = 1. - min(c.r, c.g);
  c *= 1. - .05 * smoothstep(.4, 1., u);
  c += (.42 * exp(-pow(u / .035, 2.)) + .12 * exp(-pow((1. - u) / .03, 2.))) * mix(.3, 1., tint);
  gl_FragColor = vec4(min(c, 1.), 1.);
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
    let locations: Record<"size" | "scale" | "time", WebGLUniformLocation | null> | null = null;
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
      locations = { size: gl.getUniformLocation(program, "size"), scale: gl.getUniformLocation(program, "scale"), time: gl.getUniformLocation(program, "time") };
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
