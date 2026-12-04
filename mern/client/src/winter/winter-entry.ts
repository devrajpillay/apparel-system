import {
  animate,
  cancelFrame,
  frame,
  hover,
  motionValue,
  springValue,
} from "motion";
import { makeCloth } from "./winter-cloth";
import { activateWinterWeather } from "./winter-snow";

function activateSweater(figure: HTMLElement) {
  const image = figure.querySelector<HTMLImageElement>("img")!;
  const canvas = figure.querySelector<HTMLCanvasElement>("canvas")!;
  const button = figure.querySelector<HTMLButtonElement>("button")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const wind = motionValue(0);
  const pointerX = springValue<number>(0.5, { stiffness: 105, damping: 20 });
  const pointerY = springValue<number>(0.55, { stiffness: 105, damping: 20 });
  let cloth: ReturnType<typeof makeCloth>;
  let width = 1;
  let height = 1;
  let hovering = false;
  let visible = true;
  let rendering = false;
  let unavailable = false;
  let start = 0;
  let request = 0;

  function stopRendering() {
    cancelFrame(draw);
    rendering = false;
    figure.classList.remove("is-rippling");
  }

  function stopMotion() {
    request++;
    hovering = false;
    wind.jump(0);
    pointerX.jump(0.5);
    pointerY.jump(0.55);
    stopRendering();
  }

  function draw({ timestamp }: { timestamp: number }) {
    const strength = wind.get();
    if (strength < 0.001 && !wind.isAnimating()) {
      stopRendering();
      return;
    }
    if (!start) {
      start = timestamp;
      figure.classList.add("is-rippling");
    }
    cloth?.draw(
      (timestamp - start) / 1000,
      Math.max(0, strength),
      pointerX.get(),
      pointerY.get(),
    );
  }

  function schedule() {
    if (rendering) return;
    start = 0;
    rendering = true;
    frame.render(draw, true);
  }

  async function prepare() {
    if (!cloth && !unavailable) {
      try {
        await image.decode();
        if (!cloth && !unavailable && !reduced.matches && visible) {
          cloth = makeCloth(canvas, image);
          unavailable = !cloth;
          cloth?.resize(width, height);
        }
      } catch {
        unavailable = true;
      }
      if (unavailable) button.hidden = true;
    }
    return Boolean(cloth && !reduced.matches && visible && !document.hidden);
  }

  async function gust(single: boolean) {
    const current = ++request;
    const ready = await prepare();
    if (!ready || current !== request) return;
    if (single) {
      animate(wind, [wind.get(), 1.12, 0.38, hovering ? 0.78 : 0], {
        duration: 1.24,
        times: [0, 0.23, 0.65, 1],
        ease: "easeInOut",
      });
    } else {
      animate(wind, 0.8, { type: "spring", stiffness: 85, damping: 18 });
    }
    schedule();
  }

  function updatePointer(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    pointerX.set(Math.max(0, Math.min(1, event.offsetX / width)));
    pointerY.set(Math.max(0, Math.min(1, event.offsetY / height)));
  }

  hover(button, (_, event) => {
    hovering = true;
    updatePointer(event);
    void gust(false);
    return () => {
      hovering = false;
      request++;
      if (rendering)
        animate(wind, 0, { type: "spring", stiffness: 65, damping: 16 });
    };
  });
  button.addEventListener("pointermove", updatePointer, { passive: true });
  button.addEventListener("click", () => {
    if (!hovering) {
      pointerX.set(0.5);
      pointerY.set(0.55);
    }
    void gust(true);
  });

  new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    cloth?.resize(width, height);
  }).observe(figure);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) stopMotion();
  }).observe(figure);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopMotion();
  });
  canvas.addEventListener("webglcontextlost", () => {
    unavailable = true;
    button.hidden = true;
    cloth = undefined;
    stopMotion();
  });
  function updatePreference() {
    button.hidden = reduced.matches || unavailable;
    if (reduced.matches) stopMotion();
  }
  reduced.addEventListener("change", updatePreference);
  updatePreference();
}

const hero = document.querySelector<HTMLElement>(".winter-print");
if (hero) activateWinterWeather(hero);

const sweater = document.querySelector<HTMLElement>("[data-winter-sweater]");
if (sweater) activateSweater(sweater);
