import { W as E, S as j, P as q, h as i, i as z, j as O, a as V, M as Z, k as D } from "./three.module-Da8hKK40.js";
const F = [
  [0, 0.75],
  [0.12, 0.69],
  [0.2, 0.57],
  [0.27, 0.55],
  [0.33, 0.61],
  [0.41, 0.58],
  [0.46, 0.64],
  [0.55, 0.54],
  [0.61, 0.57],
  [0.646, 0.5],
  [0.678, 0.47],
  [0.742, 0.385],
  [0.776, 0.416],
  [0.829, 0.487],
  [0.863, 0.513],
  [0.89, 0.472],
  [0.922, 0.526],
  [0.96, 0.54],
  [1, 0.512]
], I = [
  [0, 0.9],
  [0.18, 0.94],
  [0.27, 0.83],
  [0.34, 0.81],
  [0.396, 0.69],
  [0.437, 0.64],
  [0.478, 0.735],
  [0.522, 0.65],
  [0.549, 0.678],
  [0.585, 0.605],
  [0.615, 0.628],
  [0.693, 0.773],
  [0.746, 0.683],
  [0.808, 0.741],
  [0.862, 0.654],
  [0.913, 0.686],
  [0.966, 0.59],
  [1, 0.65]
], J = [
  [0, 1.04],
  [0.21, 1.01],
  [0.37, 0.96],
  [0.52, 0.89],
  [0.618, 0.852],
  [0.69, 0.748],
  [0.727, 0.765],
  [0.773, 0.781],
  [0.826, 0.729],
  [0.852, 0.686],
  [0.883, 0.653],
  [0.929, 0.751],
  [1, 0.647]
];
function H(t, e) {
  for (let n = 1; n < t.length; n++) {
    const [r, l] = t[n];
    if (e <= r) {
      const [d, p] = t[n - 1];
      return i.lerp(p, l, (e - d) / (r - d));
    }
  }
  return t[t.length - 1][1];
}
function K(t, e) {
  const n = H(F, t), r = H(I, t), l = H(J, t);
  return 13 - 3.7 * i.smoothstep(e, n - 0.025, n + 0.086) - 2.65 * i.smoothstep(e, r - 0.04, r + 0.085) - 2.35 * i.smoothstep(e, l - 0.028, l + 0.102);
}
function Q(t, e) {
  const n = t.getContext("webgl2", {
    alpha: !0,
    antialias: !1,
    depth: !0,
    stencil: !1,
    powerPreference: "low-power"
  });
  if (!n) return;
  const r = new E({ canvas: t, context: n });
  r.setClearAlpha(0);
  const l = new j(), d = new q(45, 1, 0.1, 30), p = Math.tan(i.degToRad(d.fov / 2)), R = new z(e);
  R.colorSpace = O;
  const S = new V(1, 1, 112, 64), X = S.getAttribute("position"), b = S.getAttribute("uv"), k = new Z(
    S,
    new D({ map: R, toneMapped: !1 })
  );
  k.frustumCulled = !1, l.add(k);
  let v = "", C = 0, G = 0, L = 0, P = 0, W = !1, A = !1;
  t.addEventListener("webglcontextlost", () => {
    W = !0, A = !1, t.classList.remove("is-rendered");
  }), t.addEventListener("webglcontextrestored", () => {
    W = !1, v = "", C = 0;
  });
  function y(s, o) {
    C = s, G = o;
    const a = e.naturalWidth / e.naturalHeight, h = a < 2, f = s / o, m = Math.max(1, a / f), M = Math.max(1, f / a), g = (1 - m) * (h ? 0.61 : 0.62), w = 1.13 + 0.11 * i.smoothstep(f, 1.85, 2.4);
    for (let c = 0; c < b.count; c++) {
      const u = b.getX(c), T = b.getY(c), B = h ? 0.3044 + u * (a / 2.4) : u, U = K(B, 1 - T), Y = 2 * p * U * w;
      X.setXYZ(
        c,
        (g + u * m - 0.5) * Y * f,
        (T - 0.5) * M * Y,
        -U
      );
    }
    X.needsUpdate = !0;
    const x = Math.min(
      window.devicePixelRatio || 1,
      1.5,
      Math.sqrt(145e4 / (s * o))
    );
    r.setPixelRatio(x), r.setSize(s, o, !1);
  }
  return {
    draw(s, o, a, h, f, m) {
      if (W || !s || !o || !e.complete || !e.naturalWidth) return;
      const M = v !== e.currentSrc;
      M && (v = e.currentSrc, R.needsUpdate = !0), (M || s !== C || o !== G) && y(s, o);
      const g = 1 - Math.exp(-2.3 * h);
      L += (i.clamp(f, -1, 1) - L) * g, P += (i.clamp(m, -1, 1) - P) * g;
      const w = 0.36 * Math.sin(a * 0.42) + 0.26 * L, x = 0.13 * Math.sin(a * 0.31) - 0.11 * P, c = -0.21 * (1 - Math.cos(a * 0.24));
      d.position.set(w * (s / o), x, c);
      const u = 2 * p * (9.5 + c);
      d.setViewOffset(s, o, -w * s / u, x * o / u, s, o), r.render(l, d), A || (t.classList.add("is-rendered"), A = !0);
    }
  };
}
export {
  Q as makeWinterTerrain
};
