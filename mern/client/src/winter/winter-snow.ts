import { makeClouds } from "./winter-clouds";

const TAU = Math.PI * 2;
const dotColors = ["#eef1ff", "#f7f8ff", "#fffafc"];

type Flake = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  phase: number;
};

export function activateWinterWeather(hero: HTMLElement) {
  const canvas = hero.querySelector<HTMLCanvasElement>(".winter-weather");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;
  const weather = canvas;
  const context = ctx;
  const clouds = makeClouds();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const sweater = hero.querySelector<HTMLElement>(".winter-sweater");
  const pointer = { x: 0, y: 0, vx: 0, vy: 0, live: false, overSweater: false };
  let sweaterReach = 0;
  let width = 0;
  let height = 0;
  let clock = 0;
  let last = 0;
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
    const count = Math.round(Math.min(340, Math.max(100, (w * h) / 3900)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0,
      vy: 0,
      depth: Math.random(),
      phase: Math.random() * TAU,
    }));
    draw(0);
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

  function draw(dt: number) {
    if (!width || !height) return;
    clock += dt;
    context.clearRect(0, 0, width, height);
    clouds.draw(
      context,
      width,
      height,
      clock,
      dt,
      pointer.live ? (2 * pointer.x) / width - 1 : 0,
      pointer.live ? (2 * pointer.y) / height - 1 : 0,
    );
    const localReach = Math.min(145, width * 0.37);
    const reach = pointer.overSweater
      ? Math.max(localReach, sweaterReach)
      : localReach;
    const reachSquared = reach * reach;
    const damping = Math.exp(-2.7 * dt);
    const finish = height * 0.89;
    for (const flake of flakes) {
      const { depth, phase } = flake;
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
      flake.x += (flake.vx + 7 + Math.sin(clock * 0.94 + phase) * 10) * dt;
      flake.y += (flake.vy + 8 + depth * 24) * dt;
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
      context.globalAlpha = (0.46 + depth * 0.47) * bottomFade;
      context.fillStyle = dotColors[depth < 0.38 ? 0 : depth < 0.72 ? 1 : 2];
      context.beginPath();
      context.arc(flake.x, flake.y, 0.53 + depth * depth * 1.02, 0, TAU);
      context.fill();
    }
    pointer.vx *= damping;
    pointer.vy *= damping;
  }

  function run(now: number) {
    const elapsed = last ? now - last : 33;
    if (elapsed >= 31) {
      draw(Math.min(elapsed / 1000, 0.055));
      last = now;
    }
    frame = requestAnimationFrame(run);
  }

  function syncPlayback() {
    const playing = visible && !document.hidden && !reduced.matches;
    if (playing && !frame) frame = requestAnimationFrame(run);
    if (!playing && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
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
