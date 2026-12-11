import { useEffect, useId, useLayoutEffect, useRef, useState, type RefObject } from "react";
import type { VialBurstScene, VialRest } from "./vial-burst-scene";
import { VIALS, type VialName } from "./vial-burst-vials";
import "./VialBurst.css";

/** True while the page shows the Current design; read before the first paint, so nothing flashes. */
export function useCurrentDesign(ref: RefObject<HTMLElement | null>) {
  const [current, setCurrent] = useState(false);
  useLayoutEffect(() => {
    const page = ref.current?.closest<HTMLElement>("[data-version]");
    if (!page) return;
    const read = () => setCurrent(page.dataset.version === "current");
    read();
    const watcher = new MutationObserver(read);
    watcher.observe(page, { attributes: true, attributeFilter: ["data-version"] });
    return () => watcher.disconnect();
  }, [ref]);
  return current;
}

let webgl: boolean | undefined;
function webglAvailable() {
  if (webgl === undefined) {
    try { webgl = !!document.createElement("canvas").getContext("webgl2"); }
    catch { webgl = false; }
  }
  return webgl;
}

/**
 * A vial of the 503A / 503B cards. On the Current design it is the 3D model of its own product shot,
 * shooting up into the card the way the bottle enters boomrx.com's hero: a fast rise, the cap pops
 * and the vial's contents burst out (oil, capsules, tablets or pills, by vial), everything drops into
 * slow motion, then the cap twists back on and the vial rests exactly where the photograph sits, and
 * hands back to it. The slot is empty until the entrance starts. Without WebGL or with reduced
 * motion the photograph shows from the start; if the model is slow to arrive it comes back.
 */
/** `className` places the photograph (one of the card's vial slots); the 3D vial lands exactly on it. */
export function VialBurst({ className, vial }: { className: string; vial: VialName }) {
  const spec = VIALS[vial];
  const imageRef = useRef<HTMLImageElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement>(null);
  const filterId = `vial-burst-blur-${useId().replace(/[^a-z0-9]/gi, "")}`;
  const current = useCurrentDesign(imageRef);
  // photo: the photograph. wait: the slot is empty while the model is prepared, so the page opens
  // on the entrance and not on the photograph followed by the entrance (the user asked for this on
  // 2026-12-11). model: the 3D vial is playing.
  // handoff: the vial has landed exactly where the photograph sits, which fades in over it before
  // the 3D layer is released.
  const [mode, setMode] = useState<"photo" | "wait" | "model" | "handoff">("photo");
  // Decided before the first paint, so the photograph never shows ahead of the entrance.
  useLayoutEffect(() => {
    if (current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && webglAvailable()) setMode("wait");
  }, [current]);
  /** The entrance is not going to play (slow or failed download): the photograph comes back. */
  const fallBack = () => setMode(now => now === "wait" ? "photo" : now);

  useEffect(() => {
    const image = imageRef.current, stage = stageRef.current;
    const card = image?.closest<HTMLElement>(".injection-feature-card");
    if (!current || !image || !stage || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !webglAvailable()) return;

    const abort = new AbortController();
    let scene: VialBurstScene | undefined;
    let frame = 0;
    let started = 0;
    let elapsed = 0;
    let inView = false;
    let ready = false;
    let handoff = 0;
    let giveUp = 0;
    let shadow = "";

    /** Where an element's layout box sits in the card, in CSS px (before its own transform). */
    const inCard = (element: HTMLElement) => {
      let x = 0, y = 0;
      for (let node: Element | null = element; node instanceof HTMLElement && node !== card; node = node.offsetParent) {
        x += node.offsetLeft;
        y += node.offsetTop;
      }
      return [x, y];
    };
    /** The slot's shadow at a strength from 0 to 1 (its colours' alpha scaled). */
    const shadowAt = (strength: number) => shadow.replace(/rgba?\(([^)]+)\)/g, (_, inner: string) => {
      const [r, g, b, a = "1"] = inner.split(/[\s,/]+/).filter(Boolean);
      return `rgba(${r}, ${g}, ${b}, ${(parseFloat(a) * strength).toFixed(4)})`;
    });
    const paint = (blur: number, time: number) => {
      // A vertical motion blur while the vial is shooting up. In the air the vial and what flies out
      // of it cast no shadow; the slot's shadow grows under the vial as it comes to rest (from the
      // cap going back on to the landing), so it is the photograph's shadow by the hand-off.
      blurRef.current?.setAttribute("stdDeviation", `0 ${blur.toFixed(2)}`);
      const canvas = stage.firstElementChild as HTMLElement | null;
      if (!canvas || !scene) return;
      const settle = Math.min(1, Math.max(0, (time - (scene.duration - 1)) / 0.65));
      const cast = shadow && settle > 0 ? shadowAt(settle * settle * (3 - 2 * settle)) : "";
      canvas.style.transition = "";
      canvas.style.filter = `${blur > 0.3 ? `url(#${filterId})` : ""} ${cast}`.trim() || "none";
    };
    const layout = () => {
      if (!scene) return;
      // The stage covers the whole card from inside the photograph's positioned box.
      const holder = image.offsetParent instanceof HTMLElement && image.offsetParent !== card ? inCard(image.offsetParent) : [0, 0];
      Object.assign(stage.style, { left: `${-holder[0]}px`, top: `${-holder[1]}px`, width: `${card.clientWidth}px`, height: `${card.clientHeight}px` });
      const style = getComputedStyle(image);
      shadow = style.filter === "none" ? "" : style.filter;
      const turn = new DOMMatrixReadOnly(style.transform === "none" ? undefined : style.transform);
      // The card's lines of text, which the cap must not fly into.
      const frame = card.getBoundingClientRect();
      const obstacles: VialRest["obstacles"] = [];
      const range = document.createRange();
      for (const block of card.querySelectorAll(".injection-feature-category, h3, .injection-feature-description")) {
        // Text runs only: a block element's own box would span the whole card.
        const texts = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
        for (let text = texts.nextNode(); text; text = texts.nextNode()) {
          range.selectNodeContents(text);
          for (const line of range.getClientRects()) {
            const left = line.left - frame.left - card.clientLeft, top = line.top - frame.top - card.clientTop;
            obstacles.push({ left, top, right: left + line.width, bottom: top + line.height });
          }
        }
      }
      const [left, top] = inCard(image);
      scene.resize(card.clientWidth, card.clientHeight, {
        left, top, width: image.offsetWidth, height: image.offsetHeight, angle: Math.atan2(turn.b, turn.a), obstacles,
      });
      paint(0, Math.min(Math.max(0, elapsed / 1000 - spec.delay), scene.duration));
    };
    const draw = (time: number) => {
      if (scene) paint(scene.render(time), time);
    };
    const tick = (now: number) => {
      frame = 0;
      if (!scene) return;
      // The entrance's own clock: a frame that arrives late slows it for a moment, it never skips ahead.
      if (started > 0) elapsed += Math.min(now - started, 40);
      started = now;
      const time = Math.min(Math.max(0, elapsed / 1000 - spec.delay), scene.duration);
      draw(time);
      if (time < scene.duration) { frame = requestAnimationFrame(tick); return; }
      setMode("handoff");
      // The photograph brings its own shadow as it fades in, so the 3D vial's fades out under it at
      // the same pace: one shadow throughout, not two that add up and then drop to one.
      const canvas = stage.firstElementChild as HTMLElement | null;
      if (canvas && shadow) { canvas.style.transition = "filter .35s ease"; canvas.style.filter = shadowAt(0); }
      // Two steps, so nothing jumps: the photograph fades in over the still 3D vial (solid parts
      // never thin out, as they would if both faded at once); then the 3D vial fades away beneath
      // it, where it still showed through the photograph's clear glass, and only then is released.
      handoff = window.setTimeout(() => {
        stage.style.transition = "opacity .4s ease";
        stage.style.opacity = "0";
        handoff = window.setTimeout(() => { scene?.dispose(); scene = undefined; setMode("photo"); stage.style.transition = stage.style.opacity = ""; }, 420);
      }, 360);
    };
    // Development only: stop the entrance and draw any moment of it, for checking frames.
    if (import.meta.env.DEV) Object.assign(stage, { seekVialBurst: (time: number) => { window.clearTimeout(handoff); stage.style.transition = stage.style.opacity = ""; started = -1; cancelAnimationFrame(frame); frame = 0; setMode("model"); draw(time); } });
    // The slot stays empty until the vial actually enters.
    const play = () => {
      if (!scene || !ready || !inView || started || frame) return;
      setMode("model");
      frame = requestAnimationFrame(tick);
    };

    // Plays once, when most of the card is on screen.
    const watcher = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; play(); }, { threshold: 0.35 });
    watcher.observe(card);
    const resize = new ResizeObserver(layout);
    resize.observe(card);

    // The model is fetched once the card is within two screens; a slow or failed download leaves the photograph.
    const load = () => {
      giveUp = window.setTimeout(() => { abort.abort(); fallBack(); }, 15000);
      import("./vial-burst-scene")
        .then(async module => {
          const created = await module.createVialBurstScene(stage, abort.signal, spec);
          if (abort.signal.aborted) { created.dispose(); return; }
          window.clearTimeout(giveUp);
          scene = created;
          layout();
          // Building a vial stalls the page for a moment, so none enters while another is being
          // built; then they wait for the page to be quiet, and go off together.
          await module.vialBurstsBuilt();
          if (abort.signal.aborted) return;
          ready = true;
          play();
        })
        .catch(() => { window.clearTimeout(giveUp); fallBack(); });
    };
    const near = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { near.disconnect(); load(); } }, { rootMargin: "200% 0px" });
    near.observe(card);

    return () => {
      abort.abort();
      window.clearTimeout(giveUp);
      window.clearTimeout(handoff);
      cancelAnimationFrame(frame);
      watcher.disconnect();
      near.disconnect();
      resize.disconnect();
      scene?.dispose();
      stage.style.transition = stage.style.opacity = "";
      setMode("photo");
    };
  }, [current, filterId, spec]);

  return (
    <>
      {/* The stage comes first so the photograph paints over it during the hand-off. */}
      <div ref={stageRef} className="vial-burst-stage" aria-hidden="true" hidden={mode !== "model" && mode !== "handoff"} />
      <img ref={imageRef} className={`${className} vial-burst-photo${mode === "model" || mode === "wait" ? " is-replaced" : ""}`} src={spec.photo} alt={spec.alt} loading="lazy" decoding="async" width={spec.shot.width} height={spec.shot.height} />
      <svg className="vial-burst-filters" aria-hidden="true" focusable="false">
        <filter id={filterId} x="-5%" y="-20%" width="110%" height="140%"><feGaussianBlur ref={blurRef} stdDeviation="0 0" /></filter>
      </svg>
    </>
  );
}
