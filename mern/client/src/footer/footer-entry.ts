import type { makeSeasonScene } from "./season-scene";

const seasons = ["winter", "spring", "summer", "rain"] as const;

function activateFooter(footer: HTMLElement) {
  const canvas = footer.querySelector<HTMLCanvasElement>(".footer-sky")!;
  const poster = footer.querySelector<HTMLImageElement>(".footer-still")!;
  const portrait = footer.querySelector<HTMLSourceElement>(".footer-portrait")!;
  const controls = footer.querySelector<HTMLElement>(".weather-controls")!;
  const flight = footer.querySelector<HTMLElement>(".flight-controls")!;
  const modes = Array.from(
    controls.querySelectorAll<HTMLButtonElement>("[data-mode]"),
  );
  const rideButton = controls.querySelector<HTMLButtonElement>(".cloud-ride")!;
  const pauseButton =
    controls.querySelector<HTMLButtonElement>(".cloud-pause")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const aim = { x: 0, y: 0 };
  const weights = [1, 0, 0, 0];
  let scene: ReturnType<typeof makeSeasonScene>;
  let mode = "auto";
  let cycle = 0;
  let elapsed = 0;
  let frame = 0;
  let last = 0;
  let visible = false;
  let paused = false;
  let riding = false;
  let loading = false;
  let unavailable = false;
  let lost = false;

  function setRide(on: boolean) {
    riding = on;
    rideButton.setAttribute("aria-pressed", String(on));
    rideButton.textContent = on ? "End ride" : "Ride the clouds";
  }

  function updateControls() {
    const staticOnly = reduced.matches || unavailable || lost;
    for (const button of modes) {
      button.hidden = button.dataset.mode === "auto" && staticOnly;
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    }
    flight.hidden = staticOnly || !scene;
    rideButton.disabled = paused;
    pauseButton.classList.toggle("is-paused", paused);
    pauseButton.title = paused ? "Resume motion" : "Pause motion";
    pauseButton.setAttribute("aria-label", pauseButton.title);
  }

  function showStill(index: number) {
    const src = "assets/seasons/" + seasons[index] + ".webp";
    if (poster.getAttribute("src") !== src) {
      portrait.srcset = "assets/seasons/" + seasons[index] + "-portrait.webp";
      poster.src = src;
    }
    footer.classList.remove("has-sky");
  }

  function useStill() {
    const index = weights.indexOf(Math.max(...weights));
    mode = seasons[index];
    setRide(false);
    showStill(index);
    updateControls();
  }

  function paint(dt: number) {
    elapsed += dt;
    if (mode === "auto") cycle += dt / 16;
    const index =
      mode === "auto"
        ? Math.floor(cycle) % 4
        : seasons.findIndex((season) => season === mode);
    const t = Math.max(0, ((cycle % 1) - 0.62) / 0.38);
    const blend = mode === "auto" ? t * t * (3 - 2 * t) : 0;
    const ease = 1 - Math.exp(-dt * 3.2);
    for (let i = 0; i < 4; i++) {
      const target =
        i === index ? 1 - blend : i === (index + 1) % 4 ? blend : 0;
      weights[i] += (target - weights[i]) * ease;
    }
    scene?.draw(dt, elapsed, aim, riding, weights);
    footer.classList.add("has-sky");
  }

  function step(now: number) {
    frame = requestAnimationFrame(step);
    const delta = last ? (now - last) / 1000 : 1 / 60;
    if (last && delta < 0.024) return;
    last = now;
    paint(Math.min(delta, 0.12));
  }

  function sync() {
    const active =
      visible &&
      !document.hidden &&
      !paused &&
      !reduced.matches &&
      !lost &&
      !unavailable;
    if (!active) {
      cancelAnimationFrame(frame);
      frame = last = 0;
      return;
    }
    if (scene) {
      if (!frame) frame = requestAnimationFrame(step);
      return;
    }
    if (loading) return;
    loading = true;
    void import("./season-scene")
      .then(({ makeSeasonScene }) => {
        if (!visible || document.hidden || reduced.matches) return;
        scene = makeSeasonScene(canvas);
        unavailable = !scene;
      })
      .catch(() => {
        unavailable = true;
      })
      .finally(() => {
        loading = false;
        if (unavailable) useStill();
        updateControls();
        sync();
      });
  }

  for (const button of modes) {
    button.addEventListener("click", () => {
      mode = button.dataset.mode!;
      if (mode === "auto") {
        cycle = weights.indexOf(Math.max(...weights));
      } else if (paused || reduced.matches || unavailable || lost || !scene) {
        const index = seasons.findIndex((season) => season === mode);
        weights.fill(0);
        weights[index] = 1;
        showStill(index);
      }
      updateControls();
    });
  }
  rideButton.addEventListener("click", () => setRide(!riding));
  const steeringKeys: Record<string, [number, number]> = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, 1],
    ArrowDown: [0, -1],
  };
  rideButton.addEventListener("keydown", (event) => {
    const direction = steeringKeys[event.key];
    if (!riding || !direction) return;
    event.preventDefault();
    [aim.x, aim.y] = direction;
  });
  rideButton.addEventListener("keyup", (event) => {
    if (riding && steeringKeys[event.key]) centre();
  });
  rideButton.addEventListener("blur", centre);
  pauseButton.addEventListener("click", () => {
    paused = !paused;
    if (paused) setRide(false);
    updateControls();
    sync();
  });
  function steer(event: PointerEvent) {
    if (
      !frame ||
      (event.target instanceof Element && event.target.closest("button,a"))
    )
      return;
    const box = footer.getBoundingClientRect();
    aim.x = (2 * (event.clientX - box.left)) / box.width - 1;
    aim.y = 1 - (2 * (event.clientY - box.top)) / box.height;
  }
  function centre() {
    aim.x = aim.y = 0;
  }
  footer.addEventListener("pointermove", steer, { passive: true });
  footer.addEventListener("pointerdown", steer, { passive: true });
  footer.addEventListener("pointerleave", centre);
  footer.addEventListener("pointercancel", centre);
  footer.addEventListener("pointerup", (event) => {
    if (event.pointerType === "touch") centre();
  });
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    lost = true;
    useStill();
    sync();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    lost = false;
    updateControls();
    sync();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) centre();
    sync();
  }).observe(footer);
  reduced.addEventListener("change", () => {
    if (reduced.matches) useStill();
    updateControls();
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  if (reduced.matches) useStill();
  controls.hidden = false;
  updateControls();
}

const footer = document.querySelector<HTMLElement>("#weather-footer");
if (footer) activateFooter(footer);
