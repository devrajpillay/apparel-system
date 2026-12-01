import { makeClouds } from "./winter-clouds";
import type { makeWinterTerrain } from "./winter-terrain";

const TAU = Math.PI * 2;

type Flake = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  phase: number;
  size: number;
};

function makeFlakeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 28;
  const ctx = canvas.getContext("2d")!;
  const light = ctx.createRadialGradient(14, 14, 0, 14, 14, 14);
  light.addColorStop(0, "#fffefa");
  light.addColorStop(0.34, "#f8fbffef");
  light.addColorStop(0.68, "#e7efff70");
  light.addColorStop(1, "#e7efff00");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 28, 28);
  return canvas;
}

export function activateWinterWeather(hero: HTMLElement) {
  const canvas = hero.querySelector<HTMLCanvasElement>(".winter-weather");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;
  const weather = canvas;
  const context = ctx;
  const clouds = makeClouds();
  const flakeTexture = makeFlakeTexture();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const sweater = hero.querySelector<HTMLElement>(".winter-sweater");
  const terrainCanvas = hero.querySelector<HTMLCanvasElement>(".winter-terrain");
  const landscape = hero.querySelector<HTMLImageElement>(".winter-landscape img");
  const pointer = { x: 0, y: 0, vx: 0, vy: 0, live: false, overSweater: false };
  let terrain: ReturnType<typeof makeWinterTerrain>;
  let terrainRequested = false;
  let sweaterReach = 0;
  let width = 0;
  let height = 0;
  let clock = 0;
  let lastFrame = 0;
  let lastWeather = 0;
  let frame = 0;
  let visible = false;
  let flakes: Flake[] = [];

  function resize(w: number, h: number) {
    if (!w || !h || (width === w && height === h)) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.4);
    weather.width = Math.round(w * dpr);
    weather.height = Math.round(h * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    width = w;
    height = h;
    sweaterReach = (sweater?.clientWidth ?? 0) * 0.69;
    const count = Math.round(Math.min(720, Math.max(210, (w * h) / 1880)));
    flakes = Array.from({ length: count }, () => {
      const depth = Math.random();
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        vx: 0,
        vy: 0,
        depth,
        phase: Math.random() * TAU,
        size: 1.55 + 5.6 * depth ** 3,
      };
    });
    drawWeather(0, 0, 0);
  }

  function scatter(x: number, y: number) {
    const radius = Math.min(165, width * 0.42);
    for (const flake of flakes) {
      const dx = flake.x - x;
      const dy = flake.y - y;
      const distance = Math.hypot(dx, dy);
      if (distance >= radius || distance < 0.5) continue;
      const impulse = (1 - distance / radius) * (155 + 55 * flake.depth);
      flake.vx += (dx / distance) * impulse;
      flake.vy += (dy / distance) * impulse;
    }
    clouds.nudge(x < width / 2 ? 1 : -1);
  }

  function drawWeather(dt: number, x: number, y: number) {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    clouds.draw(context, width, height, clock, dt, x, y);
    const localReach = Math.min(145, width * 0.37);
    const reach = pointer.overSweater
      ? Math.max(localReach, sweaterReach)
      : localReach;
    const reachSquared = reach * reach;
    const damping = Math.exp(-2.7 * dt);
    const finish = height * 0.89;
    const wind = 18 + 8 * Math.sin(clock * 0.46) + 4 * Math.sin(clock * 0.93);
    for (const flake of flakes) {
      const { depth, phase, size } = flake;
      const dx = flake.x - pointer.x;
      const dy = flake.y - pointer.y;
      const distanceSquared = dx * dx + dy * dy;
      if (
        pointer.live &&
        distanceSquared > 0.25 &&
        distanceSquared < reachSquared
      ) {
        const distance = Math.sqrt(distanceSquared);
        const influence = (1 - distance / reach) * dt;
        const push = 365 + depth * 75;
        const curl = 72;
        flake.vx +=
          ((dx * push - dy * curl) / distance + pointer.vx * 12) * influence;
        flake.vy +=
          ((dy * push + dx * curl) / distance + pointer.vy * 12) * influence;
      }
      flake.vx *= damping;
      flake.vy *= damping;
      const flutter = Math.sin(clock * (0.9 + depth * 0.7) + phase);
      flake.x += (flake.vx + wind * (0.48 + depth) + flutter * 11) * dt;
      flake.y += (flake.vy + 12 + depth * depth * 55 + flutter * 3) * dt;
      if (flake.y > height + 5) {
        flake.y = -5;
        flake.x = Math.random() * width;
      } else if (flake.y < -5) flake.y = height + 5;
      if (flake.x > width + 5) flake.x = -5;
      if (flake.x < -5) flake.x = width + 5;
      const bottomFade =
        flake.y > finish
          ? Math.max(0, (height - flake.y) / (height - finish))
          : 1;
      context.globalAlpha = (0.44 + depth * 0.48) * bottomFade;
      context.drawImage(
        flakeTexture,
        flake.x - size / 2,
        flake.y - size / 2,
        size,
        size,
      );
    }
    context.globalAlpha = 1;
    pointer.vx *= damping;
    pointer.vy *= damping;
  }

  function run(now: number) {
    frame = requestAnimationFrame(run);
    const elapsed = lastFrame ? now - lastFrame : 17;
    if (elapsed < 15) return;
    const dt = Math.min(elapsed / 1000, 0.055);
    clock += dt;
    lastFrame = now;
    const x = pointer.live && width ? (2 * pointer.x) / width - 1 : 0;
    const y = pointer.live && height ? (2 * pointer.y) / height - 1 : 0;
    const weatherElapsed = lastWeather ? now - lastWeather : 33;
    if (weatherElapsed >= 31) {
      drawWeather(Math.min(weatherElapsed / 1000, 0.055), x, y);
      lastWeather = now;
    }
    terrain?.draw(width, height, clock, dt, x, y);
  }

  function prepareTerrain() {
    if (terrainRequested || !terrainCanvas || !landscape) return;
    terrainRequested = true;
    void import("./winter-terrain")
      .then(({ makeWinterTerrain }) => {
        if (!frame) {
          terrainRequested = false;
          return;
        }
        terrain = makeWinterTerrain(terrainCanvas, landscape);
      })
      .catch(() => {
        // The responsive photograph stays visible if the renderer cannot load.
      });
  }

  function syncPlayback() {
    const playing = visible && !document.hidden && !reduced.matches;
    if (playing && !frame) {
      frame = requestAnimationFrame(run);
      prepareTerrain();
    }
    if (!playing && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = 0;
      lastWeather = 0;
      pointer.live = false;
    }
  }

  function trackPointer(event: PointerEvent) {
    if (!frame || event.pointerType === "touch") return;
    const bounds = hero.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    if (pointer.live) {
      pointer.vx = Math.max(-20, Math.min(20, x - pointer.x));
      pointer.vy = Math.max(-20, Math.min(20, y - pointer.y));
    }
    pointer.x = x;
    pointer.y = y;
    pointer.overSweater = Boolean(sweater?.contains(event.target as Node));
    pointer.live = true;
  }

  hero.addEventListener("pointerenter", trackPointer, { passive: true });
  hero.addEventListener("pointermove", trackPointer, { passive: true });
  hero.addEventListener("pointerleave", () => {
    pointer.live = false;
  });
  hero.addEventListener(
    "pointerdown",
    (event) => {
      if (!frame || event.button !== 0) return;
      const bounds = hero.getBoundingClientRect();
      scatter(event.clientX - bounds.left, event.clientY - bounds.top);
    },
    { passive: true },
  );

  new ResizeObserver(() => {
    resize(hero.clientWidth, hero.clientHeight);
  }).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(hero);
  reduced.addEventListener("change", syncPlayback);
  document.addEventListener("visibilitychange", syncPlayback);
  resize(hero.clientWidth, hero.clientHeight);
}
