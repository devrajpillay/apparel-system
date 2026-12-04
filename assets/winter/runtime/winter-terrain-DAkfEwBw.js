import { W as B, S as E, P as O, h as l, i as j, j as q, a as z, M as V, k as Z } from "./three.module-Da8hKK40.js";
const D = [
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
], F = [
  [0, 0.466],
  [0.12, 0.48],
  [0.22, 0.485],
  [0.35, 0.471],
  [0.52, 0.472],
  [0.65, 0.439],
  [0.79, 0.459],
  [0.9, 0.398],
  [1, 0.411]
], I = [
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
      const [i, p] = t[o - 1];
      return l.lerp(p, c, (e - i) / (r - i));
    }
  }
  return t[t.length - 1][1];
}
function J(t, e) {
  const o = A(D, t), r = A(F, t), c = A(I, t);
  return 13 - 3.7 * l.smoothstep(e, o - 0.025, o + 0.086) - 2.65 * l.smoothstep(e, r - 0.04, r + 0.085) - 2.35 * l.smoothstep(e, c - 0.028, c + 0.102);
}
function N(t, e) {
  const o = t.getContext("webgl2", {
    alpha: !0,
    antialias: !1,
    depth: !0,
    stencil: !1,
    powerPreference: "low-power"
  });
  if (!o) return;
  const r = new B({ canvas: t, context: o });
  r.setClearAlpha(0);
  const c = new E(), i = new O(45, 1, 0.1, 30), p = Math.tan(l.degToRad(i.fov / 2)), v = new j(e);
  v.colorSpace = q;
  const S = new z(1, 1, 112, 64), H = S.getAttribute("position"), b = S.getAttribute("uv"), G = new V(
    S,
    new Z({ map: v, toneMapped: !1 })
  );
  G.frustumCulled = !1, c.add(G);
  let R = "", C = 0, T = 0, L = 0, P = 0, W = !1, k = !1;
  t.addEventListener("webglcontextlost", () => {
    W = !0, k = !1, t.classList.remove("is-rendered");
  }), t.addEventListener("webglcontextrestored", () => {
    W = !1, R = "", C = 0;
  });
  function y(s, n) {
    C = s, T = n;
    const d = e.naturalWidth / e.naturalHeight, f = s / n, h = Math.max(1, d / f), m = Math.max(1, f / d), M = (1 - h) * 0.5, x = (0.32 - 0.5) * (m - 1), g = 1.1;
    for (let a = 0; a < b.count; a++) {
      const u = b.getX(a), U = b.getY(a), X = J(u, 1 - U), Y = 2 * p * X * g;
      H.setXYZ(
        a,
        (M + u * h - 0.5) * Y * f,
        ((U - 0.5) * m + x) * Y,
        -X
      );
    }
    H.needsUpdate = !0;
    const w = Math.min(
      window.devicePixelRatio || 1,
      1.5,
      Math.sqrt(145e4 / (s * n))
    );
    r.setPixelRatio(w), r.setSize(s, n, !1);
  }
  return {
    draw(s, n, d, f, h, m) {
      if (W || !s || !n || !e.complete || !e.naturalWidth) return;
      const M = R !== e.currentSrc;
      M && (R = e.currentSrc, v.needsUpdate = !0), (M || s !== C || n !== T) && y(s, n);
      const x = 1 - Math.exp(-2.3 * f);
      L += (l.clamp(h, -1, 1) - L) * x, P += (l.clamp(m, -1, 1) - P) * x;
      const g = 0.21 * Math.sin(d * 0.27) + 0.16 * L, w = 0.075 * Math.sin(d * 0.22) - 0.07 * P, a = -0.14 * (1 - Math.cos(d * 0.24));
      i.position.set(g * (s / n), w, a);
      const u = 2 * p * (9.5 + a);
      i.setViewOffset(s, n, -g * s / u, w * n / u, s, n), r.render(c, i), k || (t.classList.add("is-rendered"), k = !0);
    }
  };
}
export {
  N as makeWinterTerrain
};
