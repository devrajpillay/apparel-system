const w = ["winter", "spring", "summer", "rain"];
function z(n) {
  const q = n.querySelector(".footer-sky"), R = n.querySelector(".footer-still"), T = n.querySelector(".footer-portrait"), x = n.querySelector(".weather-controls"), U = n.querySelector(".flight-controls"), F = Array.from(
    x.querySelectorAll("[data-mode]")
  ), c = x.querySelector(".cloud-ride"), v = x.querySelector(".cloud-pause"), d = matchMedia("(prefers-reduced-motion: reduce)"), l = { x: 0, y: 0 }, s = [1, 0, 0, 0];
  let r, i = "auto", E = 0, I = 0, m = 0, y = 0, A = !1, a = !1, g = !1, k = !1, h = !1, b = !1;
  function M(e) {
    g = e, c.setAttribute("aria-pressed", String(e)), c.textContent = e ? "End ride" : "Ride the clouds";
  }
  function u() {
    const e = d.matches || h || b;
    for (const t of F)
      t.hidden = t.dataset.mode === "auto" && e, t.setAttribute("aria-pressed", String(t.dataset.mode === i));
    U.hidden = e || !r, c.disabled = a, v.classList.toggle("is-paused", a), v.title = a ? "Resume motion" : "Pause motion", v.setAttribute("aria-label", v.title);
  }
  function O(e) {
    const t = "assets/seasons/" + w[e] + ".webp";
    R.getAttribute("src") !== t && (T.srcset = "assets/seasons/" + w[e] + "-portrait.webp", R.src = t), n.classList.remove("has-sky");
  }
  function S() {
    const e = s.indexOf(Math.max(...s));
    i = w[e], M(!1), O(e), u();
  }
  function X(e) {
    I += e, i === "auto" && (E += e / 16);
    const t = i === "auto" ? Math.floor(E) % 4 : w.findIndex((o) => o === i), L = Math.max(0, (E % 1 - 0.62) / 0.38), K = i === "auto" ? L * L * (3 - 2 * L) : 0, Y = 1 - Math.exp(-e * 3.2);
    for (let o = 0; o < 4; o++) {
      const j = o === t ? 1 - K : o === (t + 1) % 4 ? K : 0;
      s[o] += (j - s[o]) * Y;
    }
    r == null || r.draw(e, I, l, g, s), n.classList.add("has-sky");
  }
  function B(e) {
    m = requestAnimationFrame(B);
    const t = y ? (e - y) / 1e3 : 1 / 60;
    y && t < 0.024 || (y = e, X(Math.min(t, 0.12)));
  }
  function f() {
    if (!(A && !document.hidden && !a && !d.matches && !b && !h)) {
      cancelAnimationFrame(m), m = y = 0;
      return;
    }
    if (r) {
      m || (m = requestAnimationFrame(B));
      return;
    }
    k || (k = !0, import("./season-scene-lYiazW9C.js").then(({ makeSeasonScene: t }) => {
      !A || document.hidden || d.matches || (r = t(q), h = !r);
    }).catch(() => {
      h = !0;
    }).finally(() => {
      k = !1, h && S(), u(), f();
    }));
  }
  for (const e of F)
    e.addEventListener("click", () => {
      if (i = e.dataset.mode, i === "auto")
        E = s.indexOf(Math.max(...s));
      else if (a || d.matches || h || b || !r) {
        const t = w.findIndex((L) => L === i);
        s.fill(0), s[t] = 1, O(t);
      }
      u();
    });
  c.addEventListener("click", () => M(!g));
  const C = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, 1],
    ArrowDown: [0, -1]
  };
  c.addEventListener("keydown", (e) => {
    const t = C[e.key];
    !g || !t || (e.preventDefault(), [l.x, l.y] = t);
  }), c.addEventListener("keyup", (e) => {
    g && C[e.key] && p();
  }), c.addEventListener("blur", p), v.addEventListener("click", () => {
    a = !a, a && M(!1), u(), f();
  });
  function D(e) {
    if (!m || e.target instanceof Element && e.target.closest("button,a"))
      return;
    const t = n.getBoundingClientRect();
    l.x = 2 * (e.clientX - t.left) / t.width - 1, l.y = 1 - 2 * (e.clientY - t.top) / t.height;
  }
  function p() {
    l.x = l.y = 0;
  }
  n.addEventListener("pointermove", D, { passive: !0 }), n.addEventListener("pointerdown", D, { passive: !0 }), n.addEventListener("pointerleave", p), n.addEventListener("pointercancel", p), n.addEventListener("pointerup", (e) => {
    e.pointerType === "touch" && p();
  }), q.addEventListener("webglcontextlost", (e) => {
    e.preventDefault(), b = !0, S(), f();
  }), q.addEventListener("webglcontextrestored", () => {
    b = !1, u(), f();
  }), new IntersectionObserver(([e]) => {
    A = e.isIntersecting, A || p(), f();
  }).observe(n), d.addEventListener("change", () => {
    d.matches && S(), u(), f();
  }), document.addEventListener("visibilitychange", f), d.matches && S(), x.hidden = !1, u();
}
const P = document.querySelector("#weather-footer");
P && z(P);
