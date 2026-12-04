import { W as y, S as B, P as E, h as l, i as j, j as q, a as z, M as O, k as V } from "./three.module-Da8hKK40.js";
const Z = [
  [0, 0.393],
  [0.048, 0.35],
  [0.1, 0.372],
  [0.141, 0.327],
  [0.19, 0.39],
  [0.27, 0.335],
  [0.329, 0.306],
  [0.355, 0.283],
  [0.41, 0.335],
  [0.477, 0.266],
  [0.52, 0.288],
  [0.548, 0.267],
  [0.58, 0.218],
  [0.612, 0.25],
  [0.649, 0.233],
  [0.711, 0.322],
  [0.775, 0.302],
  [0.838, 0.366],
  [0.9, 0.35],
  [0.957, 0.28],
  [1, 0.253]
], D = [
  [0, 0.466],
  [0.12, 0.48],
  [0.22, 0.485],
  [0.35, 0.471],
  [0.52, 0.472],
  [0.65, 0.439],
  [0.79, 0.459],
  [0.9, 0.398],
  [1, 0.411]
], F = [
  [0, 0.534],
  [0.16, 0.57],
  [0.25, 0.69],
  [0.38, 0.83],
  [0.48, 0.859],
  [0.61, 0.877],
  [0.74, 0.89],
  [0.87, 0.894],
  [1, 0.96]
];
function A(t, e) {
  for (let o = 1; o < t.length; o++) {
    const [r, c] = t[o];
    if (e <= r) {
      const [i, h] = t[o - 1];
      return l.lerp(h, c, (e - i) / (r - i));
    }
  }
  return t[t.length - 1][1];
}
function I(t, e) {
  const o = A(Z, t), r = A(D, t), c = A(F, t);
  return 13 - 3.7 * l.smoothstep(e, o - 0.025, o + 0.086) - 2.65 * l.smoothstep(e, r - 0.04, r + 0.085) - 2.35 * l.smoothstep(e, c - 0.028, c + 0.102);
}
function K(t, e) {
  const o = t.getContext("webgl2", {
    alpha: !0,
    antialias: !1,
    depth: !0,
    stencil: !1,
    powerPreference: "low-power"
  });
  if (!o) return;
  const r = new y({ canvas: t, context: o });
  r.setClearAlpha(0);
  const c = new B(), i = new E(45, 1, 0.1, 30), h = Math.tan(l.degToRad(i.fov / 2)), w = new j(e);
  w.colorSpace = q;
  const v = new z(1, 1, 112, 64), H = v.getAttribute("position"), S = v.getAttribute("uv"), G = new O(
    v,
    new V({ map: w, toneMapped: !1 })
  );
  G.frustumCulled = !1, c.add(G);
  let b = "", R = 0, T = 0, C = 0, L = 0, P = !1, W = !1;
  t.addEventListener("webglcontextlost", () => {
    P = !0, W = !1, t.classList.remove("is-rendered");
  }), t.addEventListener("webglcontextrestored", () => {
    P = !1, b = "", R = 0;
  });
  function Y(s, n) {
    R = s, T = n;
    const d = e.naturalWidth / e.naturalHeight, f = s / n, m = Math.max(1, d / f), k = Math.max(1, f / d), M = (1 - m) * 0.5, x = 1.04;
    for (let a = 0; a < S.count; a++) {
      const u = S.getX(a), p = S.getY(a), U = I(u, 1 - p), X = 2 * h * U * x;
      H.setXYZ(
        a,
        (M + u * m - 0.5) * X * f,
        (p - 0.5) * k * X,
        -U
      );
    }
    H.needsUpdate = !0;
    const g = Math.min(
      window.devicePixelRatio || 1,
      1.5,
      Math.sqrt(145e4 / (s * n))
    );
    r.setPixelRatio(g), r.setSize(s, n, !1);
  }
  return {
    draw(s, n, d, f, m, k) {
      if (P || !s || !n || !e.complete || !e.naturalWidth) return;
      const M = b !== e.currentSrc;
      M && (b = e.currentSrc, w.needsUpdate = !0), (M || s !== R || n !== T) && Y(s, n);
      const x = 1 - Math.exp(-2.3 * f);
      C += (l.clamp(m, -1, 1) - C) * x, L += (l.clamp(k, -1, 1) - L) * x;
      const g = 0.065 * Math.sin(d * 0.3) + 0.12 * C, a = 0.03 * Math.sin(d * 0.24) - 0.052 * L, u = -0.045 * (1 - Math.cos(d * 0.2));
      i.position.set(g * (s / n), a, u);
      const p = 2 * h * (9.5 + u);
      i.setViewOffset(s, n, -g * s / p, a * n / p, s, n), r.render(c, i), W || (t.classList.add("is-rendered"), W = !0);
    }
  };
}
export {
  K as makeWinterTerrain
};
