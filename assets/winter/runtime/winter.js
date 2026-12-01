function ui(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function ae(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const Tt = (e, t, n) => n > t ? t : n < e ? e : n, lt = {}, hs = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), Ke = (e) => typeof e == "object" && e !== null, fs = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function hi(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const Xt = /* @__NO_SIDE_EFFECTS__ */ (e) => e, Be = (...e) => e.reduce((t, n) => (s) => n(t(s))), Lt = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
  const s = t - e;
  return s ? (n - e) / s : 1;
};
class gn {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return ui(this.subscriptions, t), () => this.remove(t);
  }
  remove(t) {
    ae(this.subscriptions, t);
  }
  notify(t, n, s) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1)
        this.subscriptions[0](t, n, s);
      else
        for (let r = 0; r < i; r++) {
          const o = this.subscriptions[r];
          o && o(t, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const ot = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, st = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, ds = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? e * (1e3 / t) : 0, fi = (e, t, n) => {
  const s = t - e;
  return ((n - e) % s + s) % s + e;
}, ue = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
// @__NO_SIDE_EFFECTS__
function Yt(e, t, n, s) {
  return e === t && n === s ? Xt : (i) => {
    let r = 0, o = 1, a = i;
    for (let c = 0; ; c++) {
      a >= r && a <= o || (a = (r + o) / 2);
      const l = ue(a, e, n) - i;
      if (l * l < 1e-28 || c === 40)
        break;
      l > 0 ? o = a : r = a, a -= l * 1e-7 / (ue(a + 1e-7, e, n) - i - l);
    }
    return ue(a, t, s);
  };
}
const ps = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, We = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), ms = /* @__PURE__ */ Yt(0.33, 1.53, 0.69, 0.99), Ue = /* @__PURE__ */ We(ms), gs = /* @__PURE__ */ ps(Ue), ys = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * Ue(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), Ge = (e) => 1 - Math.sin(Math.acos(e)), di = /* @__PURE__ */ We(Ge), vs = /* @__PURE__ */ ps(Ge), pi = /* @__PURE__ */ Yt(0.42, 0, 1, 1), mi = /* @__PURE__ */ Yt(0, 0, 0.58, 1), Xe = /* @__PURE__ */ Yt(0.42, 0, 0.58, 1), Ye = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// @__NO_SIDE_EFFECTS__
function Ts(e, t) {
  return /* @__PURE__ */ Ye(e) ? e[fi(0, e.length, t)] : e;
}
const ze = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", gi = {
  linear: Xt,
  easeIn: pi,
  easeInOut: Xe,
  easeOut: mi,
  circIn: Ge,
  circInOut: vs,
  circOut: di,
  backIn: Ue,
  backInOut: gs,
  backOut: ms,
  anticipate: ys
}, yi = (e) => typeof e == "string", xe = (e) => {
  if (/* @__PURE__ */ ze(e)) {
    const [t, n, s, i] = e;
    return /* @__PURE__ */ Yt(t, n, s, i);
  } else if (yi(e))
    return gi[e];
  return e;
}, at = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let te;
function vi() {
  te = void 0;
}
const Z = {
  now: () => (te === void 0 && Z.set(at.isProcessing || lt.useManualTiming ? at.timestamp : performance.now()), te),
  set: (e) => {
    te = e, queueMicrotask(vi);
  }
}, wt = (e) => Math.round(e * 1e5) / 1e5, Ti = (e) => (t) => typeof t == "string" && t.startsWith(e), bi = /* @__PURE__ */ Ti("var(--"), qe = (e) => bi(e) ? Si.test(e.split("/*")[0].trim()) : !1, Si = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function he(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const Vt = {
  test: (e) => typeof e == "number",
  parse: parseFloat,
  transform: (e) => e
}, Kt = {
  ...Vt,
  transform: (e) => Tt(0, 1, e)
}, Zt = {
  ...Vt,
  default: 1
}, je = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function xi(e) {
  return e == null;
}
const Ai = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, $e = (e, t) => (n) => !!(typeof n == "string" && Ai.test(n) && n.startsWith(e) || t && !xi(n) && Object.prototype.hasOwnProperty.call(n, t)), bs = (e, t, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, r, o, a] = s.match(je);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(r),
    [n]: parseFloat(o),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, Mi = (e) => Tt(0, 255, e), fe = {
  ...Vt,
  transform: (e) => Math.round(Mi(e))
}, mt = {
  test: /* @__PURE__ */ $e("rgb", "red"),
  parse: /* @__PURE__ */ bs("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: s = 1 }) => "rgba(" + fe.transform(e) + ", " + fe.transform(t) + ", " + fe.transform(n) + ", " + wt(Kt.transform(s)) + ")"
}, Ht = (e, t, n) => {
  const s = e.substring(1 + t * n, 1 + (t + 1) * n);
  return n > 1 ? s : s + s;
};
function wi(e) {
  const t = e.length > 5 ? 2 : 1, n = Ht(e, 3, t);
  return {
    red: parseInt(Ht(e, 0, t), 16),
    green: parseInt(Ht(e, 1, t), 16),
    blue: parseInt(Ht(e, 2, t), 16),
    alpha: n ? parseInt(n, 16) / 255 : 1
  };
}
const Ae = {
  test: /* @__PURE__ */ $e("#"),
  parse: wi,
  transform: mt.transform
}, zt = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), ct = /* @__PURE__ */ zt("deg"), Et = /* @__PURE__ */ zt("%"), D = /* @__PURE__ */ zt("px"), Ei = /* @__PURE__ */ zt("vh"), Di = /* @__PURE__ */ zt("vw"), yn = {
  ...Et,
  parse: (e) => Et.parse(e) / 100,
  transform: (e) => Et.transform(e * 100)
}, xt = {
  test: /* @__PURE__ */ $e("hsl", "hue"),
  parse: /* @__PURE__ */ bs("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(e) + ", " + Et.transform(wt(t)) + ", " + Et.transform(wt(n)) + ", " + wt(Kt.transform(s)) + ")"
}, Q = {
  test: (e) => mt.test(e) || Ae.test(e) || xt.test(e),
  parse: (e) => mt.test(e) ? mt.parse(e) : xt.test(e) ? xt.parse(e) : Ae.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? mt.transform(e) : xt.transform(e),
  getAnimatableNone: (e) => {
    const t = Q.parse(e);
    return t.alpha = 0, Q.transform(t);
  }
}, Ri = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, Ss = /* @__PURE__ */ new RegExp(je.source), xs = /* @__PURE__ */ new RegExp(Ri.source, "i");
function Pi(e) {
  return isNaN(e) && typeof e == "string" && (Ss.test(e) || xs.test(e));
}
const As = "number", Ms = "color", Fi = "var", Vi = "var(", vn = "${}", Ci = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;
function ki(e) {
  const t = e.toString();
  return Ss.test(t) || xs.test(t);
}
function Bt(e) {
  const t = e.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let r = 0;
  const a = t.replace(Ci, (c) => (Q.test(c) ? (s.color.push(r), i.push(Ms), n.push(Q.parse(c))) : c.startsWith(Vi) ? (s.var.push(r), i.push(Fi), n.push(c)) : (s.number.push(r), i.push(As), n.push(parseFloat(c))), ++r, vn)).split(vn);
  return { values: n, split: a, indexes: s, types: i };
}
function Ii(e) {
  return Bt(e).values;
}
function Ze({ split: e, types: t }) {
  const n = e.length;
  return (s) => {
    let i = "";
    for (let r = 0; r < n; r++)
      if (i += e[r], s[r] !== void 0) {
        const o = t[r];
        o === As ? i += wt(s[r]) : o === Ms ? i += Q.transform(s[r]) : i += s[r];
      }
    return i;
  };
}
function Oi(e) {
  return Ze(Bt(e));
}
const Ni = (e) => typeof e == "number" ? 0 : Q.test(e) ? Q.getAnimatableNone(e) : e, _i = (e, t) => typeof e == "number" ? t != null && t.trim().endsWith("/") ? e : 0 : Ni(e);
function Li(e) {
  const t = Bt(e);
  return Ze(t)(t.values.map((s, i) => _i(s, t.split[i])));
}
const ft = {
  test: Pi,
  parse: Ii,
  createTransformer: Oi,
  getAnimatableNone: Li
};
function de(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Ki({ hue: e, saturation: t, lightness: n, alpha: s }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, r = 0, o = 0;
  if (!t)
    i = r = o = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t, c = 2 * n - a;
    i = de(c, a, e + 1 / 3), r = de(c, a, e), o = de(c, a, e - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(r * 255),
    blue: Math.round(o * 255),
    alpha: s
  };
}
function ne(e, t) {
  return (n) => n > 0 ? t : e;
}
const bt = (e, t, n) => e + (t - e) * n, pe = (e, t, n) => {
  const s = e * e, i = n * (t * t - s) + s;
  return i < 0 ? 0 : Math.sqrt(i);
}, Bi = [Ae, mt, xt], Wi = (e) => Bi.find((t) => t.test(e));
function Tn(e) {
  const t = Wi(e);
  if (!t)
    return !1;
  let n = t.parse(e);
  return t === xt && (n = Ki(n)), n;
}
const bn = (e, t) => {
  const n = Tn(e), s = Tn(t);
  if (!n || !s)
    return ne(e, t);
  const i = { ...n };
  return (r) => (i.red = pe(n.red, s.red, r), i.green = pe(n.green, s.green, r), i.blue = pe(n.blue, s.blue, r), i.alpha = bt(n.alpha, s.alpha, r), mt.transform(i));
}, Me = /* @__PURE__ */ new Set(["none", "hidden"]);
function Ui(e, t) {
  return Me.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function Gi(e, t) {
  return (n) => bt(e, t, n);
}
function He(e) {
  return typeof e == "number" ? Gi : typeof e == "string" ? qe(e) ? ne : Q.test(e) ? bn : zi : Array.isArray(e) ? ws : typeof e == "object" ? Q.test(e) ? bn : Xi : ne;
}
function ws(e, t) {
  const n = [...e], s = n.length, i = e.map((r, o) => He(r)(r, t[o]));
  return (r) => {
    for (let o = 0; o < s; o++)
      n[o] = i[o](r);
    return n;
  };
}
function Xi(e, t) {
  const n = { ...e, ...t }, s = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (s[i] = He(e[i])(e[i], t[i]));
  return (i) => {
    for (const r in s)
      n[r] = s[r](i);
    return n;
  };
}
function Yi(e, t) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const r = t.types[i], o = e.indexes[r][s[r]], a = e.values[o] ?? 0;
    n[i] = a, s[r]++;
  }
  return n;
}
const zi = (e, t) => {
  const n = Bt(e), s = Bt(t);
  return n.indexes.var.length === s.indexes.var.length && n.indexes.color.length === s.indexes.color.length && n.indexes.number.length >= s.indexes.number.length ? Me.has(e) && !s.values.length || Me.has(t) && !n.values.length ? Ui(e, t) : Be(ws(Yi(n, s), s.values), Ze(s)) : ne(e, t);
}, Sn = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function qi(e, t) {
  const n = Sn.exec(e);
  if (!n)
    return;
  const s = Sn.exec(t);
  if (!s || n[2] !== s[2])
    return;
  const i = n[2], r = parseFloat(n[1]), o = parseFloat(s[1]);
  return (a) => wt(bt(r, o, a)) + i;
}
function Je(e, t, n) {
  if (typeof e == "number" && typeof t == "number" && typeof n == "number")
    return bt(e, t, n);
  if (typeof e == "string" && typeof t == "string") {
    const i = qi(e, t);
    if (i)
      return i;
  }
  return He(e)(e, t);
}
const Jt = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function ji(e) {
  let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, i = !1, r;
  const o = /* @__PURE__ */ new Set();
  let a = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function c(u) {
    o.has(u) && (n.add(u), e()), (r = u)(a);
  }
  const l = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (u, h = !1, f = !1) => {
      const g = f && s, T = g ? t : n;
      return h && o.add(u), g && u !== r && T.delete(u), T.add(u), u;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (u) => {
      n.delete(u), o.delete(u);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (u) => {
      if (a = u, s) {
        i = !0;
        return;
      }
      s = !0;
      const h = t;
      t = n, n = h, t.forEach(c), t.clear(), r = void 0, s = !1, i && (i = !1, l.process(u));
    }
  };
  return l;
}
const $i = 40;
function Zi(e, t, n = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let s = !1, i = !0;
  const r = () => s = !0, o = Jt.reduce((w, x) => (w[x] = ji(r), w), {}), { setup: a, read: c, resolveKeyframes: l, preUpdate: u, update: h, preRender: f, render: g, postRender: T } = o, v = () => {
    const w = lt.useManualTiming, x = w ? n.timestamp : performance.now();
    s = !1, w || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(x - n.timestamp, $i), 1)), n.timestamp = x, n.isProcessing = !0, a.process(n), c.process(n), l.process(n), u.process(n), h.process(n), f.process(n), g.process(n), T.process(n), n.isProcessing = !1, s && t && (i = !1, e(v));
  }, d = () => {
    s = !0, i = !0, n.isProcessing || e(v);
  };
  return { schedule: Jt.reduce((w, x) => {
    const I = o[x];
    return w[x] = (L, b = !1, A = !1) => (s || d(), I.schedule(L, b, A)), w;
  }, {}), cancel: (w) => {
    for (let x = 0; x < Jt.length; x++)
      o[Jt[x]].cancel(w);
  }, state: n, steps: o };
}
const { schedule: it, cancel: Qe } = /* @__PURE__ */ Zi(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Xt, !0, at), tn = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: (n = !0) => it.update(t, n),
    stop: () => Qe(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => at.isProcessing ? at.timestamp : Z.now()
  };
}, Es = (e, t, n = 10) => {
  let s = "";
  const i = Math.max(Math.round(t / n), 2);
  for (let r = 0; r < i; r++)
    s += Math.round(e(r / (i - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, en = 2e4;
function nn(e, t = 50, n = en, s) {
  let i = 0, r = e.next(i);
  for (; !r.done && i < n; )
    i += t, r = e.next(i);
  return i >= n ? 1 / 0 : i;
}
function Ds(e, t = 100, n) {
  const { keyframes: s, velocity: i } = e, r = s && s[s.length - 1] - s[0], o = n({
    ...e,
    velocity: i && r ? i * t / r : i,
    keyframes: [0, t]
  }), a = Math.min(nn(o), en);
  return {
    type: "keyframes",
    ease: (c) => o.next(a * c).value / t,
    duration: /* @__PURE__ */ st(a)
  };
}
const xn = 100, An = 10, Hi = 1, Ji = 800, Rs = 0.3, Qi = 0.3, tr = 0.01, er = 2, nr = 5e-3, sr = 0.5, ir = 0.01, rr = 10, Mn = 0.05, Ps = (e) => e < 0 ? 1 / Math.max(1 + e, Mn) : Math.max(1 - e, Mn);
function Fs(e, t) {
  if (!(e > 1))
    return 1;
  const n = Math.sqrt(e * e - 1), s = e - n, i = e + n, r = 2 * n * Math.exp(-t) * (1 + t);
  return Vs((o) => i * Math.exp(-s * o) - s * Math.exp(-i * o) - r, (o) => Math.exp(-i * o) - Math.exp(-s * o), t) / t;
}
function we(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const or = 12;
function Vs(e, t, n) {
  let s = n;
  for (let i = 1; i < or; i++)
    s = s - e(s) / t(s);
  return s;
}
const me = 1e-3;
function ar({ duration: e = Ji, bounce: t = Rs }) {
  let n, s;
  const i = Ps(t);
  e = Tt(ir, rr, /* @__PURE__ */ st(e)), i < 1 ? (n = (l) => {
    const u = l * i, h = u * e, f = we(l, i), g = Math.exp(-h);
    return me - u / f * g;
  }, s = (l) => {
    const h = l * i * e, f = i * i * l * l * e, g = Math.exp(-h), T = we(l * l, i);
    return (-n(l) + me > 0 ? -1 : 1) * -f * g / T;
  }) : (n = (l) => {
    const u = Math.exp(-l * e), h = l * e + 1;
    return -me + u * h;
  }, s = (l) => {
    const u = Math.exp(-l * e), h = -l * (e * e);
    return u * h;
  });
  const r = 5 / e, o = Vs(n, s, r), a = o * Fs(i, o * e), c = a * a;
  return {
    stiffness: c,
    damping: i * 2 * Math.sqrt(c),
    duration: /* @__PURE__ */ ot(e)
  };
}
const Ee = (e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0;
function ge(e, t) {
  if (Ee(e, t))
    return e;
}
function cr(e) {
  const t = ge(e.stiffness), n = ge(e.damping, !0), s = ge(e.mass), i = {
    ...e,
    stiffness: t ?? xn,
    damping: n ?? An,
    mass: s ?? Hi,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (t ?? n ?? s) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
  };
  if (i.isTimeDefined) {
    if (e.visualDuration) {
      const r = Ps(e.bounce || 0), o = 2 * Math.PI / (e.visualDuration * 1.2) * Fs(r, 2 * Math.PI / 1.2);
      i.stiffness = o * o, i.damping = 2 * r * Math.sqrt(i.stiffness);
    } else
      Object.assign(i, ar(i)), i.isResolvedFromDuration = !0;
    (!Ee(i.stiffness) || !Ee(i.damping, !0)) && (i.stiffness = xn, i.damping = An);
  }
  return i;
}
function wn(e = Qi, t = Rs) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e, s = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], r = { done: !1, value: s }, { stiffness: o, damping: a, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: h } = cr({ ...n }), f = (b) => u ? 0 : -/* @__PURE__ */ st(b), g = a / (2 * Math.sqrt(o * c)), T = /* @__PURE__ */ st(Math.sqrt(o / c)), v = g * T, d = {
    target: i,
    delta: i - s,
    velocity: f(n.velocity) || 0,
    restSpeed: 0,
    restDelta: 0
  }, M = () => {
    const b = Math.abs(d.delta) < 5;
    d.restSpeed = n.restSpeed || (b ? tr : er), d.restDelta = n.restDelta || (b ? nr : sr);
  };
  M();
  let R, w, x;
  if (g < 1) {
    const b = we(T, g), A = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    x = () => {
      A.A = (d.velocity + v * d.delta) / b, A.sinC = v * A.A + d.delta * b, A.cosC = v * d.delta - A.A * b;
    };
    const O = (G) => {
      G !== A.t && (A.t = G, A.env = Math.exp(-v * G), A.sin = Math.sin(b * G), A.cos = Math.cos(b * G));
    };
    R = (G) => (O(G), d.target - A.env * (A.A * A.sin + d.delta * A.cos)), w = (G) => (O(G), A.env * (A.sinC * A.sin + A.cosC * A.cos));
  } else if (g === 1) {
    R = (A) => d.target - Math.exp(-T * A) * (d.delta + (d.velocity + T * d.delta) * A);
    const b = { C: 0 };
    x = () => {
      b.C = d.velocity + T * d.delta;
    }, w = (A) => Math.exp(-T * A) * (T * b.C * A - d.velocity);
  } else {
    const b = T * Math.sqrt(g * g - 1), A = v - b, O = v + b, G = b < 1 || h ? 1 / 0 : 300 / b, q = (j, F) => Math.exp(F > G ? (v - j) * G - v * F : -j * F), U = { S: 0, F: 0 };
    x = () => {
      const j = (d.velocity + v * d.delta) / b;
      U.S = (d.delta + j) / 2, U.F = (d.delta - j) / 2;
    }, R = (j) => d.target - U.S * q(A, j) - U.F * q(O, j), w = (j) => A * U.S * q(A, j) + O * U.F * q(O, j);
  }
  x();
  const I = u && l || null, L = {
    calculatedDuration: I,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (b, A) => {
      d.target = b[b.length - 1], d.delta = d.target - b[0], d.velocity = f(A), n.restSpeed && n.restDelta || M(), L.calculatedDuration = I, r.done = !1, x();
    },
    velocity: (b) => /* @__PURE__ */ ot(w(b)),
    next: (b) => {
      const A = R(b);
      if (u)
        r.done = b >= l;
      else {
        const O = /* @__PURE__ */ ot(w(b));
        r.done = Math.abs(O) <= d.restSpeed && Math.abs(d.target - A) <= d.restDelta;
      }
      return r.value = r.done ? d.target : A, r;
    },
    toString: () => {
      const b = Math.min(nn(L), en), A = Es((O) => L.next(b * O).value, b, 30);
      return b + "ms " + A;
    }
  };
  return L;
}
const ce = /* @__PURE__ */ Object.assign(wn, {
  applyToOptions: (e) => {
    const t = Ds(e, 100, wn);
    return e.ease = t.ease, e.duration = /* @__PURE__ */ ot(t.duration), e.type = "keyframes", e;
  }
});
function se({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: r = 500, modifyTarget: o, min: a, max: c, restDelta: l = 0.5, restSpeed: u }) {
  const h = e[0], f = {
    done: !1,
    value: h
  }, g = (b) => b < a || b > c, T = (b) => a === void 0 ? c : c === void 0 || Math.abs(a - b) < Math.abs(c - b) ? a : c;
  let v = n * t;
  const d = h + v, M = o ? o(d) : d;
  M !== d && (v = M - h);
  const R = (b) => -v * Math.exp(-b / s), w = (b) => {
    const A = R(b);
    f.done = Math.abs(A) <= l, f.value = f.done ? M : b ? M + A : h;
  };
  let x, I;
  const L = (b) => {
    g(f.value) && (x = b, I = ce({
      keyframes: [f.value, T(f.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -R(b) / s * 1e3,
      damping: i,
      stiffness: r,
      restDelta: l,
      restSpeed: u
    }));
  };
  return L(0), {
    calculatedDuration: null,
    next: (b) => {
      let A = !1;
      return !I && x === void 0 && (A = !0, w(b), L(b)), x !== void 0 && b >= x ? I.next(b - x) : (!A && w(b), f);
    }
  };
}
function lr(e, t, n) {
  const s = [], i = lt.mix || Je, r = e.length - 1;
  for (let o = 0; o < r; o++) {
    let a = (n == null ? void 0 : n(e[o], e[o + 1])) || i(e[o], e[o + 1]);
    if (t) {
      const c = Array.isArray(t) ? t[o] || Xt : t;
      a = Be(c, a);
    }
    s.push(a);
  }
  return s;
}
function ur(e, t, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const r = e.length;
  if (r === 1)
    return () => t[0];
  if (r === 2 && t[0] === t[1])
    return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[r - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const a = lr(t, s, i), c = a.length, l = (u) => {
    if (o && u < e[0])
      return t[0];
    let h = 0;
    if (c > 1)
      for (; h < e.length - 2 && !(u < e[h + 1]); h++)
        ;
    const f = /* @__PURE__ */ Lt(e[h], e[h + 1], u);
    return a[h](f);
  };
  return n ? (u) => l(Tt(e[0], e[r - 1], u)) : l;
}
function Cs(e, t) {
  const n = e[e.length - 1];
  for (let s = 1; s <= t; s++) {
    const i = /* @__PURE__ */ Lt(0, t, s);
    e.push(bt(n, 1, i));
  }
}
function Rt(e) {
  const t = [0];
  return Cs(t, e.length - 1), t;
}
function hr(e, t) {
  return e.map((n) => n * t);
}
function fr(e, t) {
  return e.map(() => t || Xe).splice(0, e.length - 1);
}
function dt({ duration: e = 300, keyframes: t, times: n, ease: s = "easeInOut", mixer: i }) {
  const r = typeof t[0] == "number" ? void 0 : i, o = /* @__PURE__ */ Ye(s) ? s.map(xe) : xe(s) || Xe, a = {
    done: !1,
    value: t[0]
  };
  let c = -1;
  if (!r) {
    for (let h = 1; h < t.length; h++)
      if (t[h] !== t[h - 1]) {
        if (c >= 0) {
          c = -2;
          break;
        }
        c = h - 1;
      }
  }
  if (c >= 0) {
    const h = n && n.length === t.length ? n : Rt(t), f = h[c] * e, g = h[c + 1] * e, T = t[c], v = t[c + 1], d = Array.isArray(o) ? o[c] : o, M = (lt.mix || Je)(T, v), R = t.length - 2;
    return {
      calculatedDuration: e,
      next: (w) => (a.value = c && w < f ? M(0) : c < R && (w >= g || !e) ? typeof v == "number" ? v : M(1) : M(d(w >= g || !e ? 1 : w <= f ? 0 : (w - f) / (g - f))), a.done = w >= e, a)
    };
  }
  const l = hr(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === t.length ? n : Rt(t),
    e
  ), u = ur(l, t, {
    ease: Array.isArray(o) ? o : fr(t, o),
    mixer: r
  });
  return {
    calculatedDuration: e,
    next: (h) => (a.value = u(h), a.done = h >= e, a)
  };
}
const dr = 5;
function pr(e, t, n) {
  const s = Math.max(t - dr, 0);
  return /* @__PURE__ */ ds(n - e(s), t - s);
}
function ks(e, t, n = 0) {
  return t <= 0 ? n : e.velocity ? e.velocity(t) : pr((s) => e.next(s).value, t, e.next(t).value);
}
function Wt(e, { repeat: t, repeatType: n = "loop" }, s, i = 1) {
  let r, o, a = 0;
  for (let u = 0; u < e.length; u++) {
    const h = e[u];
    h !== null && (a++ || (r = h), o = h);
  }
  const l = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : a - 1;
  return !l || s === void 0 ? l ? o : r : s;
}
const mr = {
  decay: se,
  inertia: se,
  tween: dt,
  keyframes: dt,
  spring: ce
};
function Is(e) {
  typeof e.type == "string" && (e.type = mr[e.type]);
}
const gr = 40, sn = (e, t) => t - e > gr && !lt.useManualTiming ? t : e;
function yr(e, t) {
  return {
    kind: e,
    animation: t,
    timestamp: Z.now(),
    frameTimestamp: at.timestamp,
    frameIsProcessing: at.isProcessing
  };
}
function Os(e, t, n) {
  const s = globalThis.__MOTION_INSPECT__;
  if (s)
    try {
      s({
        ...yr("animation-start", e),
        options: n ? { ...t, ...n } : t
      });
    } catch {
    }
}
class le {
  constructor() {
    this.isResolved = !1;
  }
  get finished() {
    return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((t) => {
      this._resolve = t;
    })), this._finished;
  }
  updateFinished() {
    this._finished = this._resolve = void 0, this.isResolved = !1;
  }
  notifyFinished() {
    var t;
    this.isResolved = !0, (t = this._resolve) == null || t.call(this);
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(t, n) {
    return this.finished.then(t, n);
  }
}
const vr = (e) => e / 100, Ut = (e) => Math.round(e * 1e4) / 1e4;
class Pt extends le {
  constructor(t) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var i, r;
      const { motionValue: n } = this.options, s = Z.now();
      n && n.updatedAt !== s && this.tick(n.updatedAt = s), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (r = (i = this.options).onStop) == null || r.call(i));
    }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause(), Os(this, this.options);
  }
  initAnimation() {
    var h;
    const { options: t } = this;
    Is(t);
    const { type: n = dt, repeat: s = 0, repeatDelay: i = 0, repeatType: r, velocity: o = 0 } = t;
    let { keyframes: a } = t;
    const c = n || dt;
    this.mixKeyframes = void 0, c !== dt && typeof a[0] != "number" && (this.mixKeyframes = Be(vr, ((h = t.mixer) == null ? void 0 : h.call(t, a[0], a[1])) || Je(a[0], a[1])), a = [0, 100]);
    const l = c(a === t.keyframes ? t : { ...t, keyframes: a });
    r === "mirror" && (this.mirroredGenerator = c({
      ...t,
      keyframes: [...a].reverse(),
      velocity: -o
    })), l.calculatedDuration === null && (l.calculatedDuration = nn(l));
    const { calculatedDuration: u } = l;
    this.calculatedDuration = u, this.resolvedDuration = u + i, this.totalDuration = this.resolvedDuration * (s + 1) - i, this.generator = l;
  }
  updateTime(t) {
    this.currentTime = this.holdTime ?? Math.round(t - this.startTime) * this.playbackSpeed;
  }
  tick(t, n = !1) {
    const { generator: s, totalDuration: i, calculatedDuration: r } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: o = 0, keyframes: a, type: c, onUpdate: l, finalKeyframe: u } = this.options;
    this.startTime === this.pendingStartTime && (this.startTime = sn(this.startTime, t)), this.pendingStartTime = void 0, this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
    const h = this.currentTime - o * (this.playbackSpeed >= 0 ? 1 : -1), f = this.playbackSpeed >= 0 ? h < 0 : h > i;
    this.currentTime = Math.max(h, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
    const g = this.generate(this.currentTime, f);
    let { done: T } = g;
    f || (T = this.playbackSpeed >= 0 ? r < 1 / 0 ? this.currentTime >= i : T : this.currentTime <= 0);
    const v = this.holdTime === null && (this.state === "finished" || this.state === "running" && T);
    return v && c !== se && (g.value = Wt(a, this.options, u, this.speed)), l && l(g.value), v && this.finish(), g;
  }
  /**
   * This animation's time, including delay, at a timestamp.
   */
  at(t) {
    return this.holdTime ?? Ut((t - this.startTime) * this.playbackSpeed);
  }
  /**
   * The value at a timestamp, without changing this animation's state.
   * If resolved, it ends at the last resolved keyframe, which is in the
   * same unit as the others, rather than at finalKeyframe.
   */
  sampleAt(t, n) {
    const { options: s, totalDuration: i } = this, r = this.at(t) - (s.delay || 0);
    return r >= i && s.type !== se ? Wt(s.keyframes, s, n ? void 0 : s.finalKeyframe) : this.generate(Math.max(r, 0), r < 0).value;
  }
  /**
   * The generator's state `currentTime` ms after the delay, without
   * changing the animation's own state.
   */
  generate(t, n) {
    const { generator: s, totalDuration: i, mixKeyframes: r, mirroredGenerator: o, resolvedDuration: a } = this, { keyframes: c, repeat: l, repeatType: u, repeatDelay: h } = this.options;
    let f = t, g = s;
    if (l) {
      const v = Math.min(t, i) / a;
      let d = Math.floor(v), M = v % 1;
      !M && v >= 1 && (M = 1), M === 1 && d--, d = Math.min(d, l + 1), !!(d % 2) && (u === "reverse" ? (M = 1 - M, h && (M -= h / a)) : u === "mirror" && (g = o)), f = Tt(0, 1, M) * a;
    }
    let T;
    return n ? (this.delayState.value = c[0], T = this.delayState) : T = g.next(f), r && !n && (T.value = r(T.value)), T;
  }
  get duration() {
    return /* @__PURE__ */ st(this.calculatedDuration);
  }
  get iterationDuration() {
    return this.duration + /* @__PURE__ */ st(this.options.delay ?? 0);
  }
  get time() {
    return /* @__PURE__ */ st(this.currentTime);
  }
  set time(t) {
    this.state === "finished" && this.updateFinished(), t = /* @__PURE__ */ ot(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = t, this.tick(t));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    return ks(this.generator, this.currentTime, this.options.velocity);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    n && this.driver && this.updateTime(Z.now()), this.playbackSpeed = t, n && this.driver && (this.time = /* @__PURE__ */ st(this.currentTime));
  }
  play() {
    var i, r;
    if (this.isStopped)
      return;
    const { driver: t = tn, startTime: n } = this.options;
    this.driver || (this.driver = t((o) => this.tick(o))), (r = (i = this.options).onPlay) == null || r.call(i);
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime / (this.playbackSpeed || 1) : this.startTime || (this.startTime = n ?? (this.pendingStartTime = s)), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Z.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    var t, n;
    this.notifyFinished(), this.teardown(), this.state = "finished", (n = (t = this.options).onComplete) == null || n.call(t);
  }
  cancel() {
    var t, n;
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (n = (t = this.options).onCancel) == null || n.call(t);
  }
  teardown() {
    var t;
    this.state = "idle", (t = this.driver) == null || t.stop(), this.driver = void 0, this.startTime = this.holdTime = null;
  }
  sample(t) {
    return this.startTime = 0, this.tick(t, !0);
  }
  attachTimeline(t) {
    var n;
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (n = this.driver) == null || n.stop(), t.observe(this);
  }
}
const Tr = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function br(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [s] = n.match(je) || [];
  if (!s)
    return e;
  const i = n.replace(s, "");
  let r = Tr.has(t) ? 1 : 0;
  return s !== n && (r *= 100), t + "(" + r + i + ")";
}
const Sr = /\b([a-z-]*)\(.*?\)/gu, De = {
  ...ft,
  getAnimatableNone: (e) => {
    const t = e.match(Sr);
    return t ? t.map(br).join(" ") : e;
  }
}, Re = {
  ...ft,
  getAnimatableNone: (e) => {
    const t = ft.parse(e);
    return ft.createTransformer(e)(t.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, En = {
  ...Vt,
  transform: Math.round
}, Ns = {
  rotate: ct,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: ct,
  rotateX: ct,
  rotateY: ct,
  rotateZ: ct,
  scale: Zt,
  scaleX: Zt,
  scaleY: Zt,
  scaleZ: Zt,
  skew: ct,
  skewX: ct,
  skewY: ct,
  distance: D,
  translateX: D,
  translateY: D,
  translateZ: D,
  x: D,
  y: D,
  z: D,
  perspective: D,
  transformPerspective: D,
  opacity: Kt,
  originX: yn,
  originY: yn,
  originZ: D
}, yt = {
  // Border props
  borderWidth: D,
  borderTopWidth: D,
  borderRightWidth: D,
  borderBottomWidth: D,
  borderLeftWidth: D,
  borderRadius: D,
  borderTopLeftRadius: D,
  borderTopRightRadius: D,
  borderBottomRightRadius: D,
  borderBottomLeftRadius: D,
  // Positioning props
  width: D,
  maxWidth: D,
  height: D,
  maxHeight: D,
  top: D,
  right: D,
  bottom: D,
  left: D,
  inset: D,
  insetBlock: D,
  insetBlockStart: D,
  insetBlockEnd: D,
  insetInline: D,
  insetInlineStart: D,
  insetInlineEnd: D,
  // Spacing props
  padding: D,
  paddingTop: D,
  paddingRight: D,
  paddingBottom: D,
  paddingLeft: D,
  paddingBlock: D,
  paddingBlockStart: D,
  paddingBlockEnd: D,
  paddingInline: D,
  paddingInlineStart: D,
  paddingInlineEnd: D,
  margin: D,
  marginTop: D,
  marginRight: D,
  marginBottom: D,
  marginLeft: D,
  marginBlock: D,
  marginBlockStart: D,
  marginBlockEnd: D,
  marginInline: D,
  marginInlineStart: D,
  marginInlineEnd: D,
  // Typography
  fontSize: D,
  // Misc
  backgroundPositionX: D,
  backgroundPositionY: D,
  ...Ns,
  zIndex: En,
  // SVG
  fillOpacity: Kt,
  strokeOpacity: Kt,
  numOctaves: En
}, xr = {
  ...yt,
  // Color props
  color: Q,
  backgroundColor: Q,
  outlineColor: Q,
  fill: Q,
  stroke: Q,
  // Border props
  borderColor: Q,
  borderTopColor: Q,
  borderRightColor: Q,
  borderBottomColor: Q,
  borderLeftColor: Q,
  filter: De,
  WebkitFilter: De,
  mask: Re,
  WebkitMask: Re
}, Ar = (e) => xr[e], Mr = /* @__PURE__ */ new Set([De, Re]);
let Dn, Rn, ye;
function _s(e, t) {
  if (e === Dn && t === Rn)
    return ye;
  let n = Ar(e);
  return Mr.has(n) || (n = ft), ye = n.getAnimatableNone ? n.getAnimatableNone(t) : void 0, Dn = e, Rn = t, ye;
}
function wr(e) {
  for (let t = 1; t < e.length; t++)
    e[t] ?? (e[t] = e[t - 1]);
}
const gt = (e) => e * 180 / Math.PI, Pe = (e) => {
  const t = gt(Math.atan2(e[1], e[0]));
  return Fe(t);
}, Er = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scaleZ: () => 1,
  scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
  rotate: Pe,
  rotateZ: Pe,
  skewX: (e) => gt(Math.atan(e[1])),
  skewY: (e) => gt(Math.atan(e[2])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, Fe = (e) => (e = e % 360, e < 0 && (e += 360), e), Pn = Pe, Fn = (e) => Math.hypot(e[0], e[1]), Vn = (e) => Math.hypot(e[4], e[5]), Dr = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: Fn,
  scaleY: Vn,
  scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
  scale: (e) => (Fn(e) + Vn(e)) / 2,
  rotateX: (e) => Fe(gt(Math.atan2(e[6], e[5]))),
  rotateY: (e) => Fe(gt(Math.atan2(-e[2], e[0]))),
  rotateZ: Pn,
  rotate: Pn,
  skewX: (e) => gt(Math.atan(e[4])),
  skewY: (e) => gt(Math.atan(e[1])),
  skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function Cn(e) {
  return e.includes("scale") ? 1 : 0;
}
function rn(e, t) {
  if (!e || e === "none")
    return Cn(t);
  const n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
  if (!n)
    return Cn(t);
  const s = (n[1] ? Dr : Er)[t], i = n[2].split(",").map((r) => parseFloat(r));
  return typeof s == "function" ? s(i) : i[s];
}
const Rr = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return rn(n, t);
}, ut = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "scaleZ",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], Ft = /* @__PURE__ */ new Set([...ut, "pathRotation"]), kn = (e) => e === Vt || e === D, Pr = /* @__PURE__ */ new Set(["x", "y", "z"]), Fr = /* @__PURE__ */ ut.filter((e) => !Pr.has(e));
function Vr(e) {
  const t = [];
  return Fr.forEach((n) => {
    const s = e.getValue(n);
    if (s !== void 0) {
      const i = s.get(), r = n.startsWith("scale") ? 1 : 0;
      if (i === r)
        return;
      t.push([n, i]), s.set(r);
    }
  }), t;
}
const Cr = /* @__PURE__ */ new Set(["bottom", "right"]);
function In(e, t, n, s, i, r) {
  const o = parseFloat(e);
  if (!isNaN(o))
    return o;
  const { min: a, max: c } = t()[n], l = c - a;
  return r === "border-box" ? l : l - parseFloat(s) - parseFloat(i);
}
const On = ({ transform: e }) => rn(e, "x"), Nn = ({ transform: e }) => rn(e, "y"), ve = {
  // Dimensions
  width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: s }, i) => In(e, i, "x", t, n, s),
  height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: s }, i) => In(e, i, "y", t, n, s),
  top: ({ top: e }) => parseFloat(e),
  left: ({ left: e }) => parseFloat(e),
  bottom: ({ top: e }, t) => {
    const { y: n } = t();
    return parseFloat(e) + (n.max - n.min);
  },
  right: ({ left: e }, t) => {
    const { x: n } = t();
    return parseFloat(e) + (n.max - n.min);
  },
  // Transform, including translate longform names
  x: On,
  y: Nn,
  translateX: On,
  translateY: Nn
}, vt = /* @__PURE__ */ new Set();
let Ve = !1, Ce = !1, ke = !1;
function Ls() {
  if (Ce) {
    const e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    vt.forEach((i) => {
      i.needsMeasurement && (e.push(i), t.add(i.element), Cr.has(i.name) && n.add(i.element));
    });
    const s = /* @__PURE__ */ new Map();
    n.forEach((i) => {
      const r = Vr(i);
      r.length && (s.set(i, r), i.render());
    }), e.forEach((i) => i.measureInitialState()), t.forEach((i) => {
      i.render();
      const r = s.get(i);
      r && r.forEach(([o, a]) => {
        var c;
        (c = i.getValue(o)) == null || c.set(a);
      });
    }), e.forEach((i) => i.measureEndState()), e.forEach((i) => {
      i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
    });
  }
  Ce = !1, Ve = !1, vt.forEach((e) => e.complete(ke)), vt.clear();
}
function Ks() {
  vt.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Ce = !0);
  });
}
function kr() {
  ke = !0, Ks(), Ls(), ke = !1;
}
function Ir(e, t, n) {
  if (typeof e == "string") {
    if (hs(e) || fs(e))
      return parseFloat(e);
    if (!ft.test(e) && ft.test(n))
      return _s(t, n);
  }
  return e ?? void 0;
}
class Bs {
  constructor(t, n, s, i, r, o = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = s, this.motionValue = i, this.element = r, this.isAsync = o;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (vt.add(this), Ve || (Ve = !0, it.read(Ks), it.resolveKeyframes(Ls))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: s, motionValue: i } = this;
    if (t[0] === null) {
      const r = i == null ? void 0 : i.get(), o = t[t.length - 1];
      if (r !== void 0)
        t[0] = r;
      else if (s && n) {
        const a = Ir(s.readValue(n, o), n, o);
        a !== void 0 && (t[0] = a);
      }
      t[0] === void 0 && (t[0] = o), i && r === void 0 && i.set(t[0]);
    }
    wr(t);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(t = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), vt.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (vt.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const qt = (e) => e.startsWith("--");
function Ws(e, t, n) {
  qt(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
const Or = {};
function Us(e, t) {
  const n = /* @__PURE__ */ hi(e);
  return () => Or[t] ?? n();
}
const Nr = /* @__PURE__ */ Us(() => window.ScrollTimeline !== void 0, "scrollTimeline"), on = /* @__PURE__ */ Us(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), At = ([e, t, n, s]) => `cubic-bezier(${e}, ${t}, ${n}, ${s})`, Ie = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ At([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ At([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ At([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ At([0.33, 1.53, 0.69, 0.99])
};
function Gs(e, t) {
  if (e)
    return typeof e == "function" ? on() ? Es(e, t) : "ease-out" : /* @__PURE__ */ ze(e) ? At(e) : Array.isArray(e) ? e.map((n) => Gs(n, t) || Ie.easeOut) : Ie[e];
}
function _r(e, t, n, { delay: s = 0, duration: i = 300, repeat: r = 0, repeatType: o = "loop", ease: a = "easeOut", times: c } = {}, l = void 0) {
  const u = {
    [t]: n
  };
  c && (u.offset = c);
  const h = Gs(a, i);
  Array.isArray(h) && (u.easing = h);
  const f = {
    delay: s,
    duration: i,
    easing: Array.isArray(h) ? "linear" : h,
    fill: "both",
    iterations: r + 1,
    direction: o === "reverse" ? "alternate" : "normal"
  };
  return l && (f.pseudoElement = l), e.animate(u, f);
}
function an(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function Lr({ type: e, ...t }) {
  return an(e) && on() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class Kr extends le {
  constructor(t) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t)
      return;
    const { element: n, name: s, keyframes: i, pseudoElement: r, allowFlatten: o = !1, finalKeyframe: a, onComplete: c } = t;
    this.isPseudoElement = !!r, this.allowFlatten = o, this.options = t;
    const l = Lr(t);
    this.animation = _r(n, s, i, l, r), l.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
      var u;
      if (this.animation.onfinish = null, this.finishedTime = this.time, !r) {
        const h = Wt(i, this.options, a, this.speed);
        (u = this.updateMotionValue) == null || u.call(this, h), Ws(n, s, h), this.animation.cancel();
      }
      c == null || c(), this.notifyFinished();
    }, Os(this, t, l);
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.onfinish = this.onFinish, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    var t, n;
    this.isStopped || (this.animation.onfinish = this.onFinish), (n = (t = this.animation).finish) == null || n.call(t);
  }
  cancel() {
    this.animation.onfinish = null;
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    this.isStopped || (this.isStopped = !0, !(this.state === "idle" || this.finishedTime !== null) && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel()));
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    var n, s, i;
    const t = (n = this.options) == null ? void 0 : n.element;
    !this.isPseudoElement && (t != null && t.isConnected) && ((i = (s = this.animation).commitStyles) == null || i.call(s));
  }
  get duration() {
    var n, s;
    const t = ((s = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : s.call(n).duration) || 0;
    return /* @__PURE__ */ st(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ st(t);
  }
  get time() {
    return /* @__PURE__ */ st(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    const n = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ ot(t), n && (this.animation.pause(), this.updateFinished());
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    t < 0 && (this.finishedTime = null), this.animation.playbackRate = t;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(t) {
    this.manualStartTime = this.animation.startTime = t;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({ timeline: t, onAttach: n, observe: s }) {
    var i;
    return this.allowFlatten && ((i = this.animation.effect) == null || i.updateTiming({ easing: "linear" })), this.animation.onfinish = this.onFinish = null, t && Nr() ? (this.animation.timeline = t, n == null || n(this.animation), Xt) : s(this);
  }
}
const Xs = {
  anticipate: ys,
  backInOut: gs,
  circInOut: vs
};
function Br(e) {
  return e in Xs;
}
function Wr(e) {
  typeof e.ease == "string" && Br(e.ease) && (e.ease = Xs[e.ease]);
}
const ie = 10;
class Ur extends Kr {
  constructor(t) {
    Wr(t), Is(t), super(t), t.startTime !== void 0 && t.autoplay !== !1 && (this.startTime = t.startTime), this.options = t;
  }
  /**
   * The animation's time now, in ms. Wall-clock rather than WAAPI's
   * currentTime while running, as under CPU load currentTime may not
   * reflect the actual elapsed time, causing incorrect sampling and
   * visual jumps.
   */
  elapsed() {
    return this.state === "running" ? (Z.now() - this.startTime) * this.speed : this.time * 1e3;
  }
  /**
   * The value at a time, from a renderless JS animation.
   */
  sample(t) {
    if (!this.sampler) {
      const { motionValue: n, onUpdate: s, onComplete: i, onPlay: r, onStop: o, element: a, ...c } = this.options;
      this.sampler = new Pt({ ...c, autoplay: !1 }), this.sampler.stop();
    }
    return this.sampler.sample(Math.max(0, t)).value;
  }
  /**
   * The value now, as WAAPI doesn't set the motion value while it runs.
   */
  liveValue() {
    const { state: t } = this;
    if (t === "running" || t === "paused")
      return this.sample(this.elapsed());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * sample a renderless JS animation twice to calculate its current
   * value, "previous" value, and therefore allow Motion to calculate
   * velocity for any subsequent animation.
   */
  updateMotionValue(t) {
    const { motionValue: n, element: s, name: i } = this.options;
    if (!n)
      return;
    if (t !== void 0) {
      n.set(t);
      return;
    }
    const { speed: r } = this, o = this.elapsed(), a = this.state === "running" && r ? Tt(0, ie, o) : 0, c = this.sample(o);
    s && i && Ws(s, i, c), n.setWithVelocity(this.sample(o - a * Math.sign(r)), c, a / Math.abs(r || 1));
  }
}
const _n = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(ft.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function Gr(e) {
  const t = e[0];
  if (e.length === 1)
    return !0;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t)
      return !0;
}
function Xr(e, t, n, s) {
  const i = e[0];
  if (i === null)
    return !1;
  if (t === "display" || t === "visibility")
    return !0;
  const r = e[e.length - 1], o = _n(i, t), a = _n(r, t);
  return !o || !a ? !1 : Gr(e) || (n === "spring" || an(n)) && s;
}
function Oe(e) {
  e.duration = 0, e.type = "keyframes";
}
const Ln = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
]), Yr = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function zr(e) {
  for (let t = 0; t < e.length; t++)
    if (typeof e[t] == "string" && Yr.test(e[t]))
      return !0;
  return !1;
}
const Ys = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, s) => s && e(t[s - 1], n)), Kn = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), zs = () => !lt.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function qr(e) {
  var h;
  const { motionValue: t, name: n, repeatDelay: s, repeatType: i, damping: r, type: o, keyframes: a } = e;
  if (!n || !(Ln.has(n) || Kn.has(n)))
    return !1;
  const c = (h = t == null ? void 0 : t.owner) == null ? void 0 : h.current;
  if (!(c instanceof HTMLElement) && !(c instanceof SVGElement))
    return !1;
  const { onUpdate: l, transformTemplate: u } = t.owner.getProps();
  return zs() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Ln.has(n) || Kn.has(n) && zr(a)) && (n !== "transform" || !u) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !l && !s && i !== "mirror" && r !== 0 && o !== "inertia" && !Ys(e);
}
const Gt = (e, t) => t && typeof e == "number" ? t.transform(e) : e, jr = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
};
ut.length;
const Bn = {}, Ne = (e, t, n = Gt(t, Ns[e])) => (Bn[e] || (Bn[e] = (jr[e] || e) + "(")) + n + ")", _e = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === (e.startsWith("scale") ? 1 : 0), re = /* @__PURE__ */ new WeakMap(), $r = 200, qs = 1e-3, Zr = 0.1, Hr = 1e-3, Jr = 100, Wn = 100, Qr = /* @__PURE__ */ new Set(["linear", "easeIn", "easeOut", "easeInOut"]), to = (e) => Qr.has(e), Un = /* @__PURE__ */ new WeakMap(), eo = (e, t) => {
  let n = Un.get(e);
  return (n == null ? void 0 : n[0]) !== t && (n = [
    t,
    "linear(" + Rt(Array(t + 1)).map((s) => Ut(e(s)) + " " + Ut(s * 100) + "%") + ")"
  ], Un.set(e, n)), n[1];
}, Gn = (e, t) => Math.min($r, Math.max(2, Math.ceil((t - e) / ie))), Nt = (e, t) => Math.abs(e - t) <= qs, Te = (e, t) => e - t, Xn = (e, t, n) => Rt(Array(n + 1)).map((s) => bt(e, t, s)), ee = (e) => e.motionValue.owner, oe = (e) => re.get(e), Yn = ({ state: e }) => e === "idle" || e === "finished", Mt = (e, t) => {
  var n;
  return e.latestValues ? e.latestValues[t] : (n = e.getValue(t)) == null ? void 0 : n.get();
}, no = ({ name: e, motionValue: t }) => {
  var n;
  return e && ut.includes(e) && ((n = t == null ? void 0 : t.owner) == null ? void 0 : n.current) instanceof HTMLElement && zs() && on();
};
function so(e) {
  var i;
  const t = ee(e), { onUpdate: n, transformTemplate: s } = t.getProps();
  return (
    /**
     * A handoff from an optimised appear animation is already running
     * on its own WAAPI animation. onUpdate needs every value, every
     * frame.
     */
    !e.isHandoff && !n && !e.hasOnUpdate && /**
     * transformTemplate could output anything.
     */
    !s && e.type !== "inertia" && /**
     * A literal transform, or pathRotation, replaces or adds to the
     * transform we'd build. styleEffect builds its own as "none".
     */
    (Mt(t, "transform") || "none") === "none" && !Mt(t, "pathRotation") && /**
     * Layout animations write transform every frame.
     */
    !((i = t.projection) != null && i.isProjecting()) && /**
     * A mixer that blends these values makes them every frame. It's
     * asked last, as it's user code.
     */
    !Ys(e)
  );
}
class io {
  constructor(t, n, s, i) {
    this.element = t, this.update = n, this.makeDriver = s, this.animation = i;
  }
  get js() {
    return this.driver || (this.driver = this.makeDriver(this.update));
  }
  now() {
    return this.driver || this.makeDriver !== tn ? this.js.now() : at.isProcessing ? at.timestamp : Z.now();
  }
  /**
   * keepAlive is false when seeking. Seeking the WAAPI animation is
   * free, but if a seek needs a rebuild and keeps happening, the group
   * moves to the main thread.
   */
  start(t = !0) {
    const n = oe(this.element);
    !n || n.isJS ? this.js.start(t) : n.schedule(!1, !t);
  }
  stopJS() {
    var t;
    (t = this.driver) == null || t.stop();
  }
  stop() {
    this.stopJS();
    const t = oe(this.element);
    t && !t.isFinishing && t.release(this.animation);
  }
}
let zn;
class ro extends Pt {
  constructor(t) {
    const n = ee(t).current, { driver: s = tn } = t;
    let i;
    const r = so(t);
    t.driver = (c) => new io(n, c, s, i), super(t), i = this;
    const o = this.driver;
    o && (o.animation = this), this.canAccelerate = r;
    const { stop: a } = this;
    this.stop = () => {
      this.isAccelerated() && this.sync(), a();
    };
  }
  /**
   * Each keyframe's offset, made once for the keyframes rather than on
   * every build.
   */
  offsets() {
    const { keyframes: t, times: n } = this.options;
    return n || (this.offsetsOf !== t && (this.offsetsOf = t, this.cachedOffsets = Rt(t)), this.cachedOffsets);
  }
  get group() {
    return oe(ee(this.options).current);
  }
  get js() {
    var t;
    return (t = this.driver) == null ? void 0 : t.js;
  }
  stopJS() {
    var t;
    (t = this.driver) == null || t.stopJS();
  }
  get name() {
    return this.options.name;
  }
  /**
   * When this stops moving, or, if it repeats forever, when it starts
   * repeating, and how long each repeat takes. Held (paused, or at
   * speed 0) animations never stop moving.
   */
  timing() {
    const { startTime: t, speed: n, totalDuration: s } = this, { delay: i = 0, repeatType: r } = this.options;
    return this.holdTime !== null ? [1 / 0, 0] : s === 1 / 0 ? [
      t + i / n,
      this.resolvedDuration * (r === "loop" ? 1 : 2) / n || 1
    ] : [t + (i + s) / n, 0];
  }
  /**
   * Whether this is running, or paused, on the compositor.
   */
  isAccelerated() {
    const { group: t, state: n } = this;
    return (t == null ? void 0 : t.tracks.has(this)) && !t.isJS && this.canAccelerate && (n === "running" || n === "paused");
  }
  /**
   * The value now, while this runs on the compositor and so doesn't
   * set its motion value every frame.
   */
  liveValue() {
    return this.isAccelerated() ? this.sampleAt(Z.now()) : void 0;
  }
  /**
   * If this moves between two keyframes only, holding still either side
   * of them, as each value of a sequence segment does, when it starts
   * and stops moving, and its easing: as a string if WAAPI runs it
   * exactly, otherwise its function, to trace.
   */
  tween() {
    const { keyframes: t, type: n, repeat: s, delay: i = 0 } = this.options;
    let r = -1;
    if (s || n !== dt || this.holdTime !== null)
      return;
    for (let l = 1; l < t.length; l++)
      if (t[l] !== t[l - 1]) {
        if (r >= 0)
          return;
        r = l - 1;
      }
    let { ease: o } = this.options;
    /* @__PURE__ */ Ye(o) && (o = o[r]);
    const a = this.offsets(), c = (l) => this.startTime + (i + a[l] * this.totalDuration) / this.speed;
    if (r >= 0) {
      const l = /* @__PURE__ */ ze(o) ? At(o) : to(o) ? Ie[o] : xe(o);
      return [
        c(r),
        c(r + 1),
        typeof l == "string" || Nt(l(0), 0) && Nt(l(1), 1) ? l : void 0
      ];
    }
  }
  /**
   * The timestamps between two timestamps where this reaches a
   * keyframe or starts a repeat, where it can turn or jump.
   */
  boundaries(t, n) {
    const { startTime: s, speed: i, resolvedDuration: r, options: o } = this, { delay: a = 0, repeat: c = 0, repeatDelay: l = 0, repeatType: u, type: h } = o, f = (h || dt) === dt ? this.offsets() : [0, 1], g = s + a / i, T = [];
    if (this.holdTime !== null || !(r > 0))
      return T;
    for (let v = Math.max(0, Math.floor((t - g) * i / r)); v <= c; v++) {
      const d = g + v * r / i;
      if (d > n)
        break;
      for (const M of f) {
        const R = d + (v % 2 && u && u !== "loop" ? 1 - M : M) * (r - l) / i;
        R > t && R < n && T.push(R);
      }
    }
    return T;
  }
  /**
   * The value at a timestamp, as a number.
   */
  numberAt(t) {
    return parseFloat(this.sampleAt(t, !0));
  }
  /**
   * Write the current value, and velocity, to the motion value.
   */
  sync() {
    const t = Z.now(), n = this.sampleAt(t, !0);
    this.options.motionValue.setWithVelocity(this.holdTime === null ? this.sampleAt(t - ie, !0) : n, n, ie);
  }
  play() {
    this.isStopped || ((this.group || ao(ee(this.options))).tracks.add(this), super.play());
  }
  pause() {
    super.pause(), this.isAccelerated() && this.group.schedule(!1);
  }
  /**
   * JSAnimation finishes on its next tick, which only happens once the
   * group is on the main thread, so finish now. That includes an
   * animation that can't be accelerated but reached its end before the
   * group could move there.
   */
  complete() {
    super.complete();
    const { group: t } = this;
    t && !t.isJS && this.tick(Z.now());
  }
  /**
   * Without a tick to rebase it, a held time still includes the delay,
   * so take it off here, as a JS animation does on its next tick.
   */
  get time() {
    return this.isAccelerated() ? /* @__PURE__ */ st(Tt(0, this.totalDuration, this.at(Z.now()) - (this.options.delay || 0))) : super.time;
  }
  /**
   * Calls JSAnimation's setter directly, as `super.time =` is a slow
   * path in V8 and this runs for every animation of a seeked sequence.
   */
  set time(t) {
    (zn ?? (zn = Object.getOwnPropertyDescriptor(Pt.prototype, "time").set)).call(this, t);
  }
  /**
   * Scroll timelines set time every frame, so run these on the main
   * thread.
   */
  attachTimeline(t) {
    var n;
    return this.canAccelerate = !1, (n = this.group) == null || n.demote(!0), super.attachTimeline(t);
  }
}
let It;
const oo = (e) => {
  It || queueMicrotask(() => {
    const t = It;
    It = void 0, t.forEach((n) => n());
  }), (It || (It = [])).push(e);
};
function ao(e) {
  const t = e.current, n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  let i = {}, r = [], o = /* @__PURE__ */ new Map(), a = [], c = !1, l = !1, u = !1, h = !1, f = -1 / 0, g, T = 1 / 0, v;
  const d = (y) => {
    for (const m of n)
      if (m.name === y)
        return !0;
  }, M = (y, m) => {
    const S = {};
    for (const p of y === void 0 ? ut : r) {
      const E = s.get(p), C = y === void 0 ? Mt(e, p) : E ? E.sampleAt(m > y && !E.timing()[1] ? m : y) : i[p];
      C !== void 0 && (S[p] = C);
    }
    return S;
  }, R = (y, m) => {
    let S = "";
    for (const p in y) {
      const E = y[p];
      (!m || !_e(p, E)) && (S += Ne(p, E) + " ");
    }
    return (m ? S.trim() : S) || "none";
  }, w = (y, m) => R(M(y, m)), x = (y = M()) => {
    t.style.transform = R(y, !0);
  }, I = (y) => {
    y.onfinish = y.oncancel = null, y.cancel();
  }, L = (y = !0) => {
    clearTimeout(g), T = 1 / 0, v = void 0, y && x(), a.forEach(({ animation: m }) => I(m)), a = [];
  }, b = (y, m) => new Animation(new KeyframeEffect(t, y, m)), A = (y, m, S = 1 / 0) => {
    const p = { animation: y, offset: m, end: S };
    y.startTime = Z.now() + m, S < 1 / 0 && (y.onfinish = () => {
      p.isDone = !0, a.some((E) => E.end === 1 / 0) && (I(y), a = a.filter((E) => E !== p)), K.schedule(!1);
    }), y.oncancel = () => a.includes(p) && K.demote(), a.push(p);
  }, O = (y, m, S) => {
    const p = (C, k) => Math.abs(y(k) - y(C)), E = p(m, S);
    for (; S - m > 0.01; ) {
      const C = (m + S) / 2;
      p(m, C) > p(C, S) ? S = C : m = C;
    }
    return p(m, S) > E / 2 ? [m, S] : [];
  }, G = (y, m, S, p) => {
    const E = Gn(m, S);
    if (p.length * 4 > E)
      return;
    let C;
    for (const P of y) {
      const _ = P.numberAt(m), X = (P.numberAt((m + S) / 2) - _) / (P.numberAt(S) - _);
      if (X === X) {
        if (C === void 0)
          C = X;
        else if (!Nt(X, C))
          return;
      }
    }
    const k = Xn(m, S, E).concat(p).sort(Te), W = (P) => /* @__PURE__ */ Lt(m, S, P);
    let V, N;
    for (const P of y) {
      const _ = P.numberAt(m), X = k.map((nt) => P.numberAt(nt) - _), et = X[X.length - 1], tt = X.some((nt) => Math.abs(nt) * qs > Math.abs(et)) ? 0 : et, pt = X.map((nt) => tt ? nt / tt : nt);
      if (tt && !V)
        V = pt, N = (nt) => (P.numberAt(nt) - _) / tt;
      else if (pt.some((nt, $t) => !Nt(nt, tt && V[$t])))
        return;
    }
    if (!V || V.every((P, _) => Nt(P, W(k[_]))))
      return "linear";
    const z = [], Y = (P, _ = N(P)) => z.push(Ut(_) + " " + Ut(W(P) * 100) + "%");
    return V.forEach((P, _) => {
      _ && Math.abs(P - V[_ - 1]) > 0.2 && O(N, k[_ - 1], k[_]).forEach((X) => Y(X)), Y(k[_], P);
    }), "linear(" + z + ")";
  }, q = (y, m, S, p) => {
    const E = [m], C = [];
    let k = S, W = m;
    for (const P of y) {
      const _ = P.tween();
      if ((_ == null ? void 0 : _[2]) !== "linear") {
        const [X, et] = P.timing(), [tt, pt] = _ || [m, et ? S : X];
        k = Math.min(k, tt), W = Math.max(W, pt), C.push(P);
      }
    }
    k = Math.max(m, k), W = Math.min(S, W);
    const V = (P, _) => C.every((X) => !(Math.abs(X.numberAt((P + _) / 2) - (X.numberAt(P) + X.numberAt(_)) / 2) > (X.name.startsWith("scale") ? Hr : Zr))), N = (P, _, X) => {
      if (_ - P < 1 || V(P, _))
        E.push(_);
      else if (X < 4)
        N(P, (P + _) / 2, X + 1), N((P + _) / 2, _, X + 1);
      else {
        for (const et of y)
          E.push(...O((tt) => et.numberAt(tt), P, _));
        E.push(_);
      }
    }, z = W > k ? Xn(k, W, Math.ceil((W - k) / 100)) : [];
    z.push(S);
    for (const P of p)
      z.push(P, Math.min(P + 0.01, S));
    let Y = m;
    for (const P of z.sort(Te))
      P > Y && N(Y, P, 0), Y = P;
    return E.sort(Te);
  }, U = (y) => {
    let m;
    for (const S of y) {
      const p = S.tween();
      if (!p || m && (Math.abs(p[0] - m[0]) > 1 || Math.abs(p[1] - m[1]) > 1))
        return;
      m = [
        p[0],
        p[1],
        !m || p[2] === m[2] ? p[2] : void 0
      ];
    }
    return m;
  }, j = (y, m, S, p, E = { fill: "both" }, C) => {
    const k = p ? [] : y.flatMap((Y) => Y.boundaries(m, S)), W = p || G(y, m, S, k), V = W ? [m, S] : q(y, m, S, k), N = V.map((Y) => w(Y, C));
    let z = { transform: N };
    return W || (z.offset = V.map((Y) => /* @__PURE__ */ Lt(m, S, Y))), N.every((Y) => Y === N[0]) && (x(M(m, C)), z = null), b(z, {
      ...E,
      duration: S - m,
      easing: W || "linear"
    });
  }, F = (y) => {
    const m = Z.now() + y;
    m < T && (clearTimeout(g), T = m, g = setTimeout(() => {
      T = 1 / 0, K.schedule(!1);
    }, y));
  }, $ = (y) => {
    let m = y, S = 0, p = 0;
    const E = [], C = [], k = /* @__PURE__ */ new Set();
    s.clear(), o = /* @__PURE__ */ new Map();
    for (const V of n) {
      s.set(V.name, V);
      const [N, z] = V.timing(), Y = N === 1 / 0;
      if (o.set(V, [V.at(y), V.speed, Y]), !Y) {
        if (V.speed < 0)
          return;
        if (z) {
          if (S) {
            const P = (N - p) / z;
            if (Math.abs(z - S) > 1 || Math.abs(P - Math.round(P)) * S > 1)
              return;
          } else
            S = z, p = N;
          C.push(V);
        } else
          k.add(N);
        E.push(V), m = Math.max(m, N);
      }
    }
    i = {}, r = ut.filter((V) => {
      if (s.has(V))
        return !0;
      const N = i[V] = Mt(e, V);
      return N !== void 0 && !_e(V, N);
    }), L(!1);
    const W = !S && U(E);
    try {
      if (m > y) {
        let V;
        if (W && W[1] > y) {
          const [N, z, Y] = W;
          if (N - y > Wn)
            return E.forEach((P) => P.sync()), F(v = N - y - Wn), !0;
          V = typeof Y == "string" ? Y : Y ? eo(Y, Gn(N, z)) : G(E, N, z, []), V && A(j(E, N, z, V, {
            fill: "both",
            endDelay: m - z
          }), N - y, m - N);
        }
        V || A(j(E, y, m), 0, m - y), k.forEach((N) => N < m - 1 && A(b(null, { duration: N - y }), 0, N - y));
      }
      if (S) {
        const V = p + Math.floor((m - p) / S) * S;
        A(j(C, V, V + S, void 0, {
          iterations: 1 / 0,
          iterationStart: (m - V) / S,
          /**
           * It must not fill backwards over the finite part
           * that runs before it.
           */
          fill: "forwards"
        }, m), m - y);
      }
    } catch {
      return;
    }
    return a.length || L(), !0;
  }, H = (y, m) => {
    let S, p = 0;
    for (const E of n) {
      const C = o.get(E);
      if (!C)
        return !1;
      const [k, W, V] = C, N = E.at(y), z = E.timing()[0] === 1 / 0;
      if (V) {
        if (z && (N === k || !a.length))
          continue;
        return !1;
      }
      const Y = (N - k) / W, P = z ? 0 : E.speed / W;
      if (S === void 0)
        S = Y, p = P;
      else if (Math.abs(Y - S) > 1 || P !== p)
        return !1;
    }
    if (S === void 0)
      return !0;
    if (!a.length) {
      if (v === void 0 || m && p)
        return !1;
      if (p) {
        const E = (v - S) / p;
        if (E < 1)
          return !1;
        F(E);
      }
      return !0;
    }
    for (const { offset: E, end: C, isDone: k } of a) {
      const W = S - E;
      if (C < 1 / 0 && (k ? W < C - 1 : W < 0 && (m || E <= 0) || W >= C))
        return !1;
    }
    for (const { animation: E, offset: C, isDone: k } of a) {
      if (k)
        continue;
      const W = S - C;
      p && E.updatePlaybackRate && E.playState === "running" && Math.abs(Number(E.currentTime) - W) < 20 ? E.playbackRate !== p && E.updatePlaybackRate(p) : p ? (E.playbackRate !== p && (E.playbackRate = p), E.startTime = y - W / p) : (E.startTime = null, E.currentTime = W);
    }
    return !0;
  }, B = () => n.size ? !1 : (u = !0, oe(t) === K && re.delete(t), K.isJS || L(), !0), J = () => {
    const y = Z.now();
    if (K.isJS || (K.isFinishing = !0, n.forEach((p) => {
      const [E, C] = p.timing();
      p.state === "running" && p.speed > 0 && !C && E <= y + 1 && (p.complete(), i[p.name] = Mt(e, p.name), o.has(p) || (c = !0));
    }), K.isFinishing = !1), l = !1, u || (n.forEach((p) => Yn(p) && n.delete(p)), B()))
      return;
    for (const p of n)
      if (!p.canAccelerate)
        return K.demote(!0);
    K.isJS && (K.isJS = !1, c = !0, n.forEach((p) => p.stopJS()));
    const m = c, S = h;
    if (c = h = !1, m || !H(y, S)) {
      if (S) {
        if (y - f < Jr)
          return K.demote();
        f = y;
      }
      if (!$(y))
        return K.demote();
    } else if (v !== void 0 && !S)
      return;
    n.forEach((p) => p.timing()[0] === 1 / 0 && p.sync());
  }, K = {
    tracks: n,
    isJS: !1,
    isFinishing: !1,
    schedule(y, m) {
      u || (c || (c = y), h || (h = !!m), l || (l = !0, at.isProcessing ? it.render(J, !1, !0) : oo(J)));
    },
    /**
     * End the group now, rather than when it next builds, so the
     * element's transform is the caller's again as soon as its last
     * animation is stopped.
     */
    release(y) {
      Yn(y) && n.delete(y), B() || K.schedule(!0);
    },
    /**
     * An outside write. Rebuild once, but if it keeps happening, move
     * to the main thread.
     */
    check() {
      if (!K.isJS) {
        for (const y in i)
          if (Mt(e, y) !== i[y] && !d(y))
            return K.schedule(!0, !0);
      }
    },
    demote(y) {
      if (!(K.isJS || u))
        return n.forEach((m) => {
          m.isAccelerated() && m.sync(), y || (m.canAccelerate = !1);
        }), K.isJS = !0, o = /* @__PURE__ */ new Map(), L(), n.forEach((m) => {
          var S;
          return m.state === "running" && ((S = m.js) == null ? void 0 : S.start());
        }), !0;
    }
  };
  return re.set(t, K), K;
}
class co extends le {
  constructor(t) {
    var c;
    super(), this.stop = () => {
      var l, u;
      this._animation && (this._animation.stop(), (l = this.stopTimeline) == null || l.call(this)), (u = this.keyframeResolver) == null || u.cancel();
    }, this.createdAt = Z.now();
    const { keyframes: n, name: s, motionValue: i, element: r } = t, o = t;
    o.autoplay ?? (o.autoplay = !0), o.delay ?? (o.delay = 0), o.type ?? (o.type = "keyframes"), o.repeat ?? (o.repeat = 0), o.repeatDelay ?? (o.repeatDelay = 0), o.repeatType ?? (o.repeatType = "loop");
    const a = (r == null ? void 0 : r.KeyframeResolver) || Bs;
    this.keyframeResolver = new a(n, (l, u, h) => this.onKeyframesResolved(l, u, o, !h), s, i, r), (c = this.keyframeResolver) == null || c.scheduleResolve();
  }
  onKeyframesResolved(t, n, s, i) {
    var d, M;
    this.keyframeResolver = void 0;
    const { name: r, type: o, velocity: a, delay: c, isHandoff: l, onUpdate: u } = s;
    this.resolvedAt = Z.now();
    const h = Xr(t, r, o, a);
    h || ((lt.instantAnimations || !c) && (u == null || u(Wt(t, s, n))), t[0] = t[t.length - 1], Oe(s), s.repeat = 0);
    const { onComplete: f } = s;
    s.finalKeyframe = n, s.keyframes = t, s.onComplete = () => {
      f == null || f(), this.notifyFinished();
    };
    const g = h && !l && qr(s), T = !g && no(s);
    i && (g || T || this.resolvedAt !== this.createdAt) && (s.startTime ?? (s.startTime = sn(this.createdAt, this.resolvedAt)));
    let v;
    if (g) {
      s.element = (M = (d = s.motionValue) == null ? void 0 : d.owner) == null ? void 0 : M.current;
      try {
        v = new Ur(s);
      } catch {
        v = new Pt(s);
      }
    } else T ? v = new ro(s) : v = new Pt(s);
    this.pendingTimeline && (this.stopTimeline = v.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = v;
  }
  get finished() {
    return this._animation ? this._animation.finished : super.finished;
  }
  then(t, n) {
    return this.finished.finally(t).then(() => {
    });
  }
  /**
   * The value now, if the animation runs on the compositor.
   */
  liveValue() {
    var t, n;
    return (n = (t = this._animation) == null ? void 0 : t.liveValue) == null ? void 0 : n.call(t);
  }
  get animation() {
    var t;
    return this._animation || ((t = this.keyframeResolver) == null || t.resume(), kr()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    var t, n;
    (t = this._animation) == null || t.cancel(), (n = this.keyframeResolver) == null || n.cancel();
  }
}
class lo {
  constructor(t) {
    this.stop = () => {
      for (const n of this.animations)
        n.stop();
    }, this.animations = t.filter(Boolean);
  }
  get finished() {
    return Promise.all(this.animations.map((t) => t.finished));
  }
  /**
   * TODO: Filter out cancelled or stopped animations before returning
   */
  getAll(t) {
    return this.animations[0][t];
  }
  attachTimeline(t) {
    const n = this.animations.map((s) => s.attachTimeline(t));
    return () => {
      n.forEach((s, i) => {
        s && s(), this.animations[i].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  /**
   * Setters and methods name the property directly, rather than through
   * a shared helper, so each call site stays monomorphic. Sequences
   * call these on every animation, many times a second.
   */
  set time(t) {
    for (const n of this.animations)
      n.time = t;
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(t) {
    for (const n of this.animations)
      n.speed = t;
  }
  get state() {
    return this.getAll("state");
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    return qn(this.animations, "duration");
  }
  get iterationDuration() {
    return qn(this.animations, "iterationDuration");
  }
  play() {
    for (const t of this.animations)
      t.play();
  }
  pause() {
    for (const t of this.animations)
      t.pause();
  }
  cancel() {
    for (const t of this.animations)
      t.cancel();
  }
  complete() {
    for (const t of this.animations)
      t.complete();
  }
}
function qn(e, t) {
  let n = 0;
  for (let s = 0; s < e.length; s++) {
    const i = e[s][t];
    i !== null && i > n && (n = i);
  }
  return n;
}
class jn extends lo {
  then(t, n) {
    return this.finished.finally(t).then(() => {
    });
  }
}
const $n = 30, uo = (e) => !isNaN(parseFloat(e));
class _t {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(t, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      const i = Z.now();
      if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && (this.dirty(), this.dependents))
        for (const r of this.dependents)
          r.dirty();
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = Z.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = uo(this.current));
  }
  setPrevFrameValue(t = this.current) {
    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    var s;
    return t === "change" ? this.onChangeSubscribe(n) : ((s = this.events)[t] || (s[t] = new gn())).add(n);
  }
  onChangeSubscribe(t) {
    const { events: n } = this;
    return !n.change && !this.changeSubscriber ? this.changeSubscriber = t : (n.change || (n.change = new gn(), n.change.add(this.changeSubscriber), this.changeSubscriber = void 0), n.change.add(t)), () => {
      var s;
      this.changeSubscriber === t ? this.changeSubscriber = void 0 : (s = n.change) == null || s.remove(t), this.stopIfUnobserved();
    };
  }
  /**
   * If we have no more change listeners by the start
   * of the next frame, stop active animations.
   */
  stopIfUnobserved() {
    it.read(() => {
      var t;
      !this.changeSubscriber && !((t = this.events.change) != null && t.getSize()) && this.stop();
    });
  }
  clearListeners() {
    this.changeSubscriber = void 0;
    for (const t in this.events)
      this.events[t].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(t, n) {
    this.passiveEffect = t, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(t) {
    this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t);
  }
  setWithVelocity(t, n, s) {
    this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(t, n = !0) {
    var s;
    n && (this.updatedAt = Z.now(), this.stop()), this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, (s = this.stopPassiveEffect) == null || s.call(this);
  }
  dirty() {
    var s;
    const { current: t, changeSubscriber: n } = this;
    n ? n(t) : (s = this.events.change) == null || s.notify(t);
  }
  addDependent(t) {
    (this.dependents || (this.dependents = /* @__PURE__ */ new Set())).add(t);
  }
  removeDependent(t) {
    var n;
    (n = this.dependents) == null || n.delete(t);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    var n, s;
    const t = (s = (n = this.animation) == null ? void 0 : n.liveValue) == null ? void 0 : s.call(n);
    return t === void 0 ? this.current : t;
  }
  /**
   * The value as last set. Unlike get(), this doesn't read an animation
   * running on the compositor, which renders the value itself.
   */
  getCurrent() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const t = Z.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > $n)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, $n);
    return /* @__PURE__ */ ds(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(t) {
    return new Promise((n) => this.run(t, n));
  }
  /**
   * As start(), without making a promise, for animations started
   * internally, which complete through their own controls.
   */
  run(t, n) {
    var r;
    this.stop(), this.hasAnimated = !0;
    let s = !1, i;
    i = t(() => {
      var o;
      s = !0, (o = this.events.animationComplete) == null || o.notify(), this.animation === i && (this.animation = void 0), n == null || n();
    }), s || (this.animation = i), (r = this.events.animationStart) == null || r.notify();
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    var t;
    this.animation && (this.animation.stop(), (t = this.events.animationCancel) == null || t.notify()), this.animation = void 0;
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    var t, n, s;
    (t = this.dependents) == null || t.clear(), (n = this.events.destroy) == null || n.notify(), this.clearListeners(), this.stop(), (s = this.stopPassiveEffect) == null || s.call(this);
  }
}
function Ct(e, t) {
  return new _t(e, t);
}
function ho(e, t) {
  if (e != null && e.inherit && t) {
    const { inherit: n, ...s } = e;
    return { ...t, ...s };
  }
  return e;
}
function fo(e, t) {
  const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
  return n !== e ? ho(n, e) : n;
}
const po = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, mo = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), go = {
  type: "keyframes",
  duration: 0.8
}, yo = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, vo = (e, { keyframes: t }) => t.length > 2 ? go : Ft.has(e) ? e.startsWith("scale") ? mo(t[1]) : po : yo, To = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed",
  "out",
  "mixer"
]);
function bo(e) {
  for (const t in e)
    if (!To.has(t))
      return !0;
  return !1;
}
const js = (e, t, n, s = {}, i, r) => (o) => {
  const a = fo(s, e) || {}, c = a.delay || s.delay || 0;
  let { elapsed: l = 0 } = s;
  l = l - /* @__PURE__ */ ot(c);
  const u = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: t.getVelocity(),
    ...a,
    delay: -l,
    onUpdate: (f) => {
      t.set(f), a.onUpdate && a.onUpdate(f);
    },
    onComplete: () => {
      o(), a.onComplete && a.onComplete();
    },
    name: e,
    motionValue: t,
    element: i,
    hasOnUpdate: !!a.onUpdate
  };
  bo(a) || Object.assign(u, vo(e, u)), u.duration && (u.duration = /* @__PURE__ */ ot(u.duration)), u.repeatDelay && (u.repeatDelay = /* @__PURE__ */ ot(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
  let h = !1;
  if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Oe(u), u.delay === 0 && (h = !0)), (lt.instantAnimations || lt.skipAnimations || i != null && i.shouldSkipAnimations || a.skipAnimations) && (h = !0, Oe(u), u.delay = 0), u.allowFlatten = !a.type && !a.ease, h && t.get() !== void 0) {
    const f = Wt(u.keyframes, a);
    if (f !== void 0) {
      it.update(() => {
        u.onUpdate(f), u.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new Pt(u) : new co(u);
}, So = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function xo(e) {
  const t = So.exec(e);
  if (!t)
    return [,];
  const [, n, s, i] = t;
  return [`--${n ?? s}`, i];
}
function $s(e, t, n = 1) {
  const [s, i] = xo(e);
  if (!s)
    return;
  const r = window.getComputedStyle(t).getPropertyValue(s);
  if (r) {
    const o = r.trim();
    return hs(o) ? parseFloat(o) : o;
  }
  return qe(i) ? $s(i, t, n + 1) : i;
}
const Zs = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...ut
]), jt = (e) => !!(e && e.getVelocity), Ao = {
  test: (e) => e === "auto",
  parse: (e) => e
}, Mo = (e) => (t) => t.test(e), wo = [Vt, D, Et, ct, Di, Ei, Ao], Zn = (e) => wo.find(Mo(e));
function Eo(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || fs(e) : !0;
}
const Do = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Ro(e, t, n) {
  let s = 0, i;
  for (; s < e.length && !i; ) {
    const r = e[s];
    typeof r == "string" && !Do.has(r) && ki(r) && (i = e[s]), s++;
  }
  if (i && n)
    for (const r of t)
      e[r] !== i && (e[r] = _s(n, i));
}
class Po extends Bs {
  /**
   * Passes isAsync to the base constructor rather than setting it as a
   * class field, which would compile to a constructor that spreads
   * `arguments` into super(). That spread is slow in the interpreter,
   * and animate() constructs one resolver per value.
   */
  constructor(t, n, s, i, r) {
    super(t, n, s, i, r, !0);
  }
  /**
   * Keyframes that don't need reading from the DOM, or measuring,
   * resolve straight away rather than in the frame loop's batched read.
   */
  scheduleResolve() {
    if (this.canReadNow() && (this.readKeyframes(), !this.needsMeasurement))
      return this.complete();
    super.scheduleResolve();
  }
  canReadNow() {
    const { unresolvedKeyframes: t, element: n, motionValue: s } = this, i = t[0] ?? (s == null ? void 0 : s.get());
    if (!(n != null && n.current) || i === void 0)
      return !1;
    for (let r = 0; r < t.length; r++)
      if (he(r ? t[r] : i))
        return !1;
    return !0;
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: s } = this;
    if (!(n != null && n.current))
      return;
    super.readKeyframes();
    for (let u = 0; u < t.length; u++) {
      let h = t[u];
      if (typeof h == "string" && (h = h.trim(), qe(h))) {
        const f = $s(h, n.current);
        f !== void 0 && (t[u] = f), u === t.length - 1 && (this.finalKeyframe = h);
      }
    }
    if (this.resolveNoneKeyframes(), !Zs.has(s) || t.length !== 2)
      return;
    const [i, r] = t;
    if (typeof i == "number" && typeof r == "number")
      return;
    const o = Zn(i), a = Zn(r), c = he(i), l = he(r);
    if (c !== l && ve[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (o !== a)
      if (kn(o) && kn(a))
        for (let u = 0; u < t.length; u++) {
          const h = t[u];
          typeof h == "string" && (t[u] = parseFloat(h));
        }
      else ve[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, s = [];
    for (let i = 0; i < t.length; i++)
      (t[i] === null || Eo(t[i])) && s.push(i);
    s.length && Ro(t, s, n);
  }
  measure() {
    const { element: t, name: n } = this;
    return ve[n](window.getComputedStyle(t.current), () => t.measureViewportBox());
  }
  measureInitialState() {
    var r;
    const { element: t, unresolvedKeyframes: n, name: s } = this;
    if (!(t != null && t.current))
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), n[0] = this.measuredOrigin;
    const i = n[n.length - 1];
    i !== void 0 && ((r = this.motionValue) == null || r.jump(i, !1));
  }
  measureEndState() {
    var r;
    const { element: t, unresolvedKeyframes: n } = this;
    if (!(t != null && t.current))
      return;
    (r = this.motionValue) == null || r.jump(this.measuredOrigin, !1);
    const s = n.length - 1, i = n[s];
    n[s] = this.measure(), i !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = i), this.resolveNoneKeyframes();
  }
}
const cn = [];
function Fo(e) {
  Hs(e), cn.unshift(e);
}
function Hs(e) {
  ae(cn, e);
}
function Vo(e) {
  return cn.find((t) => t.test(e));
}
function Js(e, t, n = {}, s) {
  const i = [], { velocity: r, path: o } = n, a = n.reduceMotion ?? (s == null ? void 0 : s.shouldReduceMotion);
  o != null && o.animateValues && s && (t = { ...t }, o.animateValues(e, t, n, 0, i));
  for (const l in t) {
    if (l === "transition" || l === "transitionEnd")
      continue;
    const u = t[l];
    if (u === void 0)
      continue;
    const h = e(l), f = h.get();
    if (f !== void 0 && !h.isAnimating() && !Array.isArray(u) && u === f && !r) {
      it.update(() => h.set(u));
      continue;
    }
    h.run(js(l, h, u, a && Zs.has(l) ? { type: !1 } : n, s)), h.animation && i.push(h.animation);
  }
  const { transitionEnd: c } = t;
  if (c) {
    const l = () => it.update(() => {
      for (const u in c)
        e(u).set(c[u]);
    });
    i.length ? Promise.all(i).then(l) : l();
  }
  return i;
}
function Qs(e, t, n, s, i) {
  let r, o = !1;
  const a = Js((c) => {
    let l = (r == null ? void 0 : r[c]) ?? e.get(t, c);
    if (!l) {
      let u;
      if (!i) {
        const h = n[c];
        u = Co(h) ?? e.read(t, c, h);
      }
      l = Ct(u, { owner: i }), o ? e(t, { [c]: l }) : (r || (r = {}))[c] = l;
    }
    return l;
  }, n, s, i);
  return o = !0, r && e(t, r), a;
}
function Co(e) {
  const t = Array.isArray(e) ? e[0] : void 0;
  return t === null ? void 0 : t;
}
function ti(e) {
  return Ke(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
function ln(e) {
  return Ke(e) && "ownerSVGElement" in e;
}
const rt = {};
function ko(e) {
  var t;
  return (t = rt.current) == null || t.add(e), e;
}
const Io = (e) => rt.current ? rt.current.bind(e) : e;
function ei(e, t, n) {
  var s;
  if (e == null)
    return [];
  if (e instanceof EventTarget)
    return [e];
  if (typeof e == "string") {
    const i = t ? t.current : ((s = rt.current) == null ? void 0 : s.root) || document, r = (n == null ? void 0 : n[e]) ?? i.querySelectorAll(e);
    return r ? Array.from(r) : [];
  }
  return Array.from(e).filter((i) => i != null);
}
class Oo {
  /**
   * @param step - The frameloop step renders are scheduled in. Defaults
   * to `frame.render`. Effects that feed a render loop running in
   * `frame.render` (GPU scenes) should write in `frame.preRender`.
   */
  constructor(t = it.render) {
    this.step = t, this.values = /* @__PURE__ */ new Map(), this.pending = [], this.numPending = 0, this.flush = () => {
      const { pending: n, numPending: s } = this;
      this.numPending = 0;
      for (let i = 0; i < s; i++)
        n[i]();
    };
  }
  /**
   * @param render - Writes the value to the subject. Renders read the
   * motion value directly rather than a cached copy, so there is one
   * place a value lives.
   * @param computed - A value already in this state (e.g. `transform`)
   * whose render should run whenever `value` changes.
   */
  set(t, n, s, i) {
    var c;
    if ((c = this.values.get(t)) == null || c.onRemove(), i)
      for (const l of this.values.values())
        l.value === i && (s = l.render);
    const r = () => s && this.schedule(s);
    n.get() !== void 0 && r();
    const o = n.on("change", r), a = () => {
      var l;
      o(), s && !i && this.cancel(s), ((l = this.values.get(t)) == null ? void 0 : l.onRemove) === a && this.values.delete(t);
    };
    return this.values.set(t, {
      value: n,
      render: i ? void 0 : s,
      onRemove: a
    }), a;
  }
  get(t) {
    var n;
    return (n = this.values.get(t)) == null ? void 0 : n.value;
  }
  /**
   * Detach every value from this state and return them, so another
   * renderer can take them over. The state stays cached by its effect,
   * so the bound transforms are reset too rather than leaking into
   * values bound later.
   */
  release() {
    const t = /* @__PURE__ */ new Map();
    return this.values.forEach((n, s) => {
      t.set(s, n.value), n.onRemove();
    }), this.transformKeys = this.transformValues = void 0, t;
  }
  schedule(t) {
    const { pending: n, numPending: s } = this;
    for (let i = 0; i < s; i++)
      if (n[i] === t)
        return;
    s || this.step(this.flush), n[this.numPending++] = t;
  }
  cancel(t) {
    const { pending: n } = this;
    for (let s = 0; s < this.numPending; s++)
      if (n[s] === t) {
        n[s] = n[--this.numPending];
        return;
      }
  }
}
function un(e, { step: t, ...n } = {}) {
  const s = /* @__PURE__ */ new WeakMap();
  return Object.assign((r, o) => {
    const a = s.get(r) ?? new Oo(t);
    s.set(r, a);
    const c = [];
    for (const l in o) {
      const u = o[l], h = e(r, a, l, u);
      c.push(h);
    }
    return () => {
      for (const l of c)
        l();
    };
  }, n, {
    get: (r, o) => {
      var a;
      return (a = s.get(r)) == null ? void 0 : a.get(o);
    },
    flush: (r) => {
      var o;
      return (o = s.get(r)) == null ? void 0 : o.flush();
    },
    state: (r) => s.get(r)
  });
}
function No(e) {
  var r;
  let t = "";
  const { transformKeys: n = [], transformValues: s = {} } = e;
  for (let o = 0; o < n.length; o++) {
    const a = n[o], c = s[a].getCurrent();
    c !== void 0 && (_e(a, c) || (t += (t && " ") + Ne(a, c)));
  }
  const i = (r = e.get("pathRotation")) == null ? void 0 : r.get();
  return i && (t += (t && " ") + Ne("rotate", i)), t || "none";
}
const ni = /* @__PURE__ */ new Set(["originX", "originY", "originZ"]), be = (e, t) => {
  var n;
  return Gt((n = e.get(t)) == null ? void 0 : n.get(), yt[t]);
}, hn = (e, t, n, s) => {
  let i, r;
  if (Ft.has(n)) {
    if (n !== "pathRotation") {
      const o = t.transformKeys ?? (t.transformKeys = []);
      (t.transformValues ?? (t.transformValues = {}))[n] = s, o.includes(n) || (o.push(n), o.sort((a, c) => ut.indexOf(a) - ut.indexOf(c)));
    }
    t.get("transform") || (!ti(e) && !t.get("transformBox") && hn(e, t, "transformBox", new _t("fill-box")), t.set("transform", new _t("none"), () => {
      var o;
      (o = re.get(e)) == null || o.check(), e.style.transform = No(t);
    })), r = t.get("transform");
  } else ni.has(n) ? (t.get("transformOrigin") || t.set("transformOrigin", new _t(""), () => {
    const o = be(t, "originX") ?? "50%", a = be(t, "originY") ?? "50%", c = be(t, "originZ") ?? 0;
    e.style.transformOrigin = `${o} ${a} ${c}`;
  }), r = t.get("transformOrigin")) : qt(n) ? i = () => {
    e.style.setProperty(n, s.getCurrent());
  } : i = () => {
    e.style[n] = Gt(s.getCurrent(), yt[n]);
  };
  return t.set(n, s, i, r);
}, _o = (e) => ti(e) || ln(e), si = (e, t) => {
  if (Ft.has(t))
    return Rr(e, t);
  const n = getComputedStyle(e), s = qt(t) ? n.getPropertyValue(t) : n[t];
  return typeof s == "string" && s.trim() || 0;
}, Lo = /* @__PURE__ */ un(hn, {
  test: _o,
  read: si
});
function Le(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
const Ko = [
  "transform",
  "opacity",
  "clipPath",
  "filter",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function Bo(e, t) {
  if (!(t in e))
    return !1;
  const n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
  return n && typeof n.set == "function";
}
const Hn = (e, t, n, s, i = n) => {
  const r = Bo(e, i);
  !r && (i.startsWith("data") || i.startsWith("aria")) && (i = Le(i));
  const o = yt[n] || yt[i], a = r ? () => {
    e[i] = Gt(s.get(), yt[n]);
  } : () => {
    const c = Gt(s.get(), o);
    c == null ? e.removeAttribute(i) : e.setAttribute(i, String(c));
  };
  return t.set(n, s, a);
};
function Wo(e, t, n, s) {
  return it.render(() => e.setAttribute("pathLength", "1")), n === "pathOffset" ? t.set(n, s, () => {
    const i = s.get();
    e.setAttribute("stroke-dashoffset", `${-i}`);
  }) : (t.get("stroke-dasharray") || t.set("stroke-dasharray", new _t("1 1"), () => {
    var o, a;
    const i = ((o = t.get("pathLength")) == null ? void 0 : o.get()) ?? 1, r = (a = t.get("pathSpacing")) == null ? void 0 : a.get();
    e.setAttribute("stroke-dasharray", `${i} ${r ?? 1 - Number(i)}`);
  }), t.set(n, s, void 0, t.get("stroke-dasharray")));
}
const Uo = (e, t, n, s) => n.startsWith("path") && !Ft.has(n) ? Wo(e, t, n, s) : n.startsWith("attr") ? Hn(e, t, n, s, ii(n)) : n === "d" ? t.set(n, s, () => {
  var o;
  const r = (o = s.get()) == null ? void 0 : o.replace(/path\(|["')]/g, "");
  r === void 0 ? e.removeAttribute(n) : e.setAttribute(n, r);
}) : (Ft.has(n) || ni.has(n) || qt(n) || n in e.style ? hn : Hn)(e, t, n, s), Go = (e, t) => {
  var n;
  return Ft.has(t) ? ((n = yt[t]) == null ? void 0 : n.default) || 0 : qt(t) || Ko.includes(t) ? si(e, t) || e.getAttribute(Le(t)) || 0 : (t = ii(t), e.getAttribute(Le(t)) ?? e.getAttribute(t) ?? void 0);
}, Xo = /* @__PURE__ */ un(Uo, {
  test: ln,
  read: Go
});
function ii(e) {
  return e.replace(/^attr([A-Z])/, (t, n) => n.toLowerCase());
}
function Yo({ top: e, left: t, right: n, bottom: s }) {
  return {
    x: { min: t, max: n },
    y: { min: e, max: s }
  };
}
function zo(e, t) {
  return e;
}
function qo(e, t) {
  return Yo(zo(e.getBoundingClientRect()));
}
const jo = {}, $o = (e) => ln(e) ? Xo : Lo;
class Zo {
  constructor(t, n) {
    this.effect = t, this.current = n, this.KeyframeResolver = Po;
  }
  getValue(t) {
    return this.effect.get(this.current, t);
  }
  readValue(t, n) {
    return this.effect.read(this.current, t, n);
  }
  render() {
    this.effect.flush(this.current);
  }
  measureViewportBox() {
    return qo(this.current);
  }
  getProps() {
    return jo;
  }
}
function Ho(e, t, n, s) {
  var r;
  if ((r = rt.current) == null || r.track(e), s)
    return Js((o) => s.getValue(o, null), t, n, s);
  const i = $o(e);
  return Qs(i, e, t, n, new Zo(i, e));
}
const Jo = /* @__PURE__ */ un((e, t, n, s) => t.set(n, s, () => {
  e[n] = s.get();
}), {
  test: (e) => Ke(e),
  read: (e, t) => {
    const n = e[t];
    return typeof n == "string" || typeof n == "number" ? n : void 0;
  }
});
function ri(e, t, n) {
  const s = jt(e) ? e : Ct(e);
  return s.run(js("", s, t, n)), s.animation;
}
const Qt = (e) => typeof e == "number" ? e : parseFloat(e), Qo = /* @__PURE__ */ new WeakMap(), ta = {
  y: !1
};
function ea() {
  return ta.y;
}
function na(e, t) {
  const n = ei(e), s = new AbortController(), i = {
    passive: !0,
    ...t,
    signal: s.signal
  }, r = ko(() => s.abort());
  return [n, i, r];
}
function sa(e) {
  return !(e.pointerType === "touch" || ea());
}
function ia(e, t, n = {}) {
  t = Io(t);
  const [s, i, r] = na(e, n);
  return s.forEach((o) => {
    let a = !1, c = !1, l;
    const u = () => {
      o.removeEventListener("pointerleave", T);
    }, h = (d) => {
      l && (l(d), l = void 0), u();
    }, f = (d) => {
      a = !1, window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), c && (c = !1, h(d));
    }, g = () => {
      a = !0, window.addEventListener("pointerup", f, i), window.addEventListener("pointercancel", f, i);
    }, T = (d) => {
      if (d.pointerType !== "touch") {
        if (a) {
          c = !0;
          return;
        }
        h(d);
      }
    }, v = (d) => {
      if (!sa(d))
        return;
      c = !1;
      const M = t(o, d);
      typeof M == "function" && (l = M, o.addEventListener("pointerleave", T, i));
    };
    o.addEventListener("pointerenter", v, i), o.addEventListener("pointerdown", g, i);
  }), r;
}
const Ot = /* @__PURE__ */ new Set(), Jn = ({ timestamp: e }) => {
  Ot.forEach((t) => t.tick(e));
};
class ra extends le {
  constructor(t) {
    super(), this.state = "idle", this.startTime = 0, this.currentTime = 0, this.started = !1, this.hasNextTarget = !1, this.nextTarget = 0, this.stop = () => {
      var s, i;
      this.state !== "idle" && (this.teardown(), (i = (s = this.options).onStop) == null || i.call(s));
    }, this.options = t, this.factory = t.type, this.generator = this.factory(t);
    const { driver: n } = t;
    n && (this.driver = n((s) => this.tick(s))), this.startTime = this.now(), this.state = "running", this.driver ? this.driver.start() : (Ot.size || it.update(Jn, !0), Ot.add(this));
  }
  /**
   * Aim at a new target from wherever the animation has reached by the
   * next tick. `velocity` fixes the velocity to steer with, otherwise
   * the generator's is used.
   */
  setTarget(t, n) {
    this.nextTarget = t, this.nextVelocity = n, this.hasNextTarget = !0;
  }
  /**
   * Steer towards new keyframes from the current position and velocity.
   * Springs are updated in place; other generators are recreated.
   */
  retarget(t, n) {
    const { options: s, generator: i } = this;
    s.keyframes = t, s.velocity = n, this.startTime = this.now(), this.currentTime = 0, i.retarget ? i.retarget(t, n) : this.generator = this.factory(s);
  }
  tick(t) {
    var h;
    const { options: n, hasNextTarget: s } = this, { delay: i = 0, onUpdate: r, onPlay: o } = n;
    this.started || (this.startTime = sn(this.startTime, t));
    const a = Math.round(t - this.startTime) - i, c = this.currentTime = Math.max(0, a), l = this.generator.next(c), u = a < 0 ? n.keyframes[0] : l.value;
    if (s) {
      this.hasNextTarget = !1;
      const { keyframes: f } = n;
      f[0] = u, f[1] = this.nextTarget, this.retarget(f, this.nextVelocity ?? this.getGeneratorVelocity());
    }
    (s || !this.started) && (this.started = !0, o == null || o()), this.state === "running" && (r == null || r(u), l.done && a >= 0 && !s && !this.hasNextTarget && this.state === "running" && (this.notifyFinished(), this.teardown(), this.state = "finished", (h = n.onComplete) == null || h.call(n)));
  }
  getGeneratorVelocity() {
    return ks(this.generator, this.currentTime, this.options.velocity);
  }
  now() {
    return this.driver ? this.driver.now() : Z.now();
  }
  teardown() {
    this.state = "idle", this.driver ? this.driver.stop() : (Ot.delete(this), Ot.size || Qe(Jn));
  }
}
function oa(e, t, n) {
  const s = e.get();
  let i = null, r;
  const o = typeof s == "string" ? s.replace(/[\d.-]/g, "") : void 0, a = (u) => r(o ? u + o : u), c = () => {
    var u;
    return (u = e.events.animationStart) == null ? void 0 : u.notify();
  }, l = () => {
    i && (i.stop(), i = null), e.animation = void 0;
  };
  if (e.attach((u, h) => {
    r = h;
    const f = Qt(u);
    if ((i == null ? void 0 : i.state) === "running") {
      i.setTarget(f, n.velocity);
      return;
    }
    const g = Qt(e.get()), T = i ? i.getGeneratorVelocity() : e.getVelocity();
    if (l(), g === f)
      return;
    const v = {
      keyframes: [g, f],
      velocity: T,
      restDelta: 1e-3,
      restSpeed: 0.01,
      ...n,
      onUpdate: a
    }, d = i = new ra({
      ...v,
      onPlay: c
    });
    e.animation = d, d.then(() => {
      var M;
      i === d && (i = null, e.animation = void 0, (M = e.events.animationComplete) == null || M.notify());
    });
  }, l), jt(t)) {
    let u = n.skipInitialAnimation === !0;
    const h = (v) => {
      u ? (u = !1, e.jump(Qn(v, o), !1)) : e.set(Qn(v, o));
    }, f = t.on("change", h), g = t.get();
    Qt(g) - Qt(e.get()) && h(g);
    const T = e.on("destroy", f);
    return () => {
      f(), T(), l();
    };
  }
  return l;
}
function Qn(e, t) {
  return t ? e + t : e;
}
function ts(e, t) {
  const n = Ct(jt(e) ? e.get() : e);
  return aa(n, e, t), n;
}
function aa(e, t, n) {
  return oa(e, t, { ...n, type: ce });
}
function fn(e) {
  return typeof e == "object" && !Array.isArray(e);
}
function oi(e, t, n, s) {
  return e == null ? [] : typeof e == "string" && fn(t) ? ei(e, n, s) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((i) => i != null) : [e];
}
function ca(e, t, n) {
  return e * (t + 1) + n * t;
}
function ai(e, t) {
  if (t.has(e))
    return t.get(e);
  const [, n, s] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
  return t.has(n) ? Math.max(0, t.get(n) + parseFloat(s)) : void 0;
}
function la(e, t, n, s) {
  return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : ai(t, s) ?? e;
}
function ua(e, t, n) {
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    i.at > t && i.at < n && (ae(e, i), s--);
  }
}
function ha(e, t, n, s, i, r) {
  ua(e, i, r);
  for (let o = 0; o < t.length; o++)
    e.push({
      value: t[o],
      at: bt(i, r, s[o]),
      easing: /* @__PURE__ */ Ts(n, o)
    });
}
function fa(e, t, n = 0) {
  const s = t + 1 + t * n;
  for (let i = 0; i < e.length; i++)
    e[i] = e[i] / s;
}
function da(e, t) {
  return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
const pa = "easeInOut", ma = 20;
function ga(e, { defaultTransition: t = {}, ...n } = {}, s, i, r) {
  const o = t.duration || 0.3, a = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map();
  let h = 0, f = 0, g = 0;
  const T = (M, R) => {
    let w = R;
    const x = (I) => typeof I == "number" ? R + I : la(f, I, h, u);
    for (let I = 0; I < M.length; I++) {
      const L = M[I];
      if (typeof L == "string") {
        u.set(L, f);
        continue;
      } else if (!Array.isArray(L)) {
        const U = L.at === void 0 ? f : x(L.at);
        "sequence" in L ? (h = f = U, f = T(L.sequence, U), h = U, w = Math.max(w, f)) : u.set(L.name, U);
        continue;
      }
      let [b, A, O = {}] = L;
      O.at !== void 0 && (f = x(O.at));
      let G = 0;
      const q = (U, j, F, $ = 0, H = 0) => {
        const B = ya(U), { delay: J = 0, times: K = Rt(B), type: y = t.type || "keyframes", repeat: m, repeatType: S, repeatDelay: p = 0, ...E } = j;
        let { ease: C = t.ease || "easeOut", duration: k } = j;
        F.mixer || (F.mixer = j.mixer);
        const W = typeof J == "function" ? J($, H) : J, V = B.length, N = an(y) ? y : i == null ? void 0 : i[y || "keyframes"];
        if (V <= 2 && N) {
          let _ = 100;
          if (V === 2 && ba(B)) {
            const tt = B[1] - B[0];
            _ = Math.abs(tt);
          }
          const X = {
            ...t,
            ...E
          };
          k !== void 0 && (X.duration = /* @__PURE__ */ ot(k));
          const et = Ds(X, _, N);
          C = et.ease, k = et.duration;
        }
        k ?? (k = o);
        const z = f + W;
        K.length === 1 && K[0] === 0 && (K[1] = 1);
        const Y = K.length - B.length;
        if (Y > 0 && Cs(K, Y), B.length === 1 && B.unshift(null), m && m < ma) {
          const _ = k > 0 ? p / k : 0;
          k = ca(k, m, p);
          const X = [...B], et = [...K];
          C = Array.isArray(C) ? [...C] : [C];
          const tt = [...C], pt = S === "reverse" || S === "mirror";
          let nt = X, $t = tt;
          pt && (nt = [...X].reverse(), S === "reverse" && ($t = [...tt].reverse().map((ht) => typeof ht == "function" ? /* @__PURE__ */ We(ht) : ht)));
          for (let ht = 0; ht < m; ht++) {
            const dn = pt && ht % 2 === 0, pn = dn ? nt : X, li = dn ? $t : tt, mn = (ht + 1) * (1 + _);
            _ > 0 && (B.push(B[B.length - 1]), K.push(mn), C.push("linear")), B.push(...pn);
            for (let kt = 0; kt < pn.length; kt++)
              K.push(et[kt] + mn), C.push(kt === 0 ? "linear" : /* @__PURE__ */ Ts(li, kt - 1));
          }
          fa(K, m, _);
        }
        const P = z + k;
        ha(F, B, C, K, z, P), G = Math.max(W + k, G), g = Math.max(P, g);
      };
      if (jt(b)) {
        const U = es(b, c);
        q(A, O, ns("default", U));
      } else {
        const U = oi(b, A, s, l), j = U.length;
        for (let F = 0; F < j; F++) {
          A = A, O = O;
          const $ = U[F], H = es($, c);
          for (const B in A)
            q(A[B], va(O, B), ns(B, H), F, j);
        }
      }
      h = f, f += G, w = Math.max(w, f);
    }
    return w;
  };
  T(e, 0), r && (r.duration = g, r.labels = u);
  const { type: v, ...d } = t;
  return c.forEach((M, R) => {
    for (const w in M) {
      const x = M[w];
      x.sort(da);
      const I = [], L = [], b = [];
      for (let O = 0; O < x.length; O++) {
        const { at: G, value: q, easing: U } = x[O];
        I.push(q), L.push(/* @__PURE__ */ Lt(0, g, G)), b.push(U || "easeOut");
      }
      L[0] !== 0 && (L.unshift(0), I.unshift(I[0]), b.unshift(pa)), L[L.length - 1] !== 1 && (L.push(1), I.push(null)), a.has(R) || a.set(R, {
        keyframes: {},
        transition: {}
      });
      const A = a.get(R);
      A.keyframes[w] = I, A.transition[w] = {
        ...d,
        duration: g,
        ease: b,
        times: L,
        mixer: x.mixer || t.mixer,
        ...n
      };
    }
  }), a;
}
function es(e, t) {
  return !t.has(e) && t.set(e, {}), t.get(e);
}
function ns(e, t) {
  return t[e] || (t[e] = []), t[e];
}
function ya(e) {
  return Array.isArray(e) ? e : [e];
}
function va(e, t) {
  return e && e[t] ? {
    ...e,
    ...e[t]
  } : { ...e };
}
const Ta = (e) => typeof e == "number", ba = (e) => e.every(Ta);
function Sa(e, t) {
  return jt(e) || typeof e == "number" || typeof e == "string" && !fn(t);
}
function ci(e, t, n, s) {
  const i = [];
  if (Sa(e, t))
    i.push(ri(e, fn(t) && t.default || t, n && (n.default || n)));
  else {
    if (e == null)
      return i;
    const r = oi(e, t, s), o = r.length;
    for (let a = 0; a < o; a++) {
      const c = r[a], l = { ...n };
      "delay" in l && typeof l.delay == "function" && (l.delay = l.delay(a, o)), c instanceof Element ? i.push(...Ho(c, t, l, Qo.get(c))) : i.push(...Qs(Vo(c) ?? Jo, c, t, l));
    }
  }
  return i;
}
function xa(e, t, n, s) {
  var c;
  const i = [], r = e.map((l) => {
    if (Array.isArray(l) && typeof l[0] == "function") {
      const u = l[0], h = Ct(0);
      return h.on("change", u), l.length === 1 ? [h, [0, 1]] : l.length === 2 ? [h, [0, 1], l[1]] : [h, l[1], l[2]];
    }
    return l;
  }), o = ga(r, t, n, { spring: ce }, s), a = (t == null ? void 0 : t.reduceMotion) ?? ((c = t == null ? void 0 : t.defaultTransition) == null ? void 0 : c.reduceMotion);
  return o.forEach(({ keyframes: l, transition: u }, h) => {
    i.push(...ci(h, l, {
      ...u,
      reduceMotion: a
    }));
  }), i;
}
let ss = 0;
function St({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: s = 0 }, i, r, o) {
  const a = i + t, c = o === void 0;
  if (c) {
    const l = Math.max(0, r - s);
    o = a && l > 0 ? Math.min(e, Math.ceil(l / a - 1e-9) - 1) : 0, r = Math.min(l - o * a, i);
  }
  return n !== "loop" && o % 2 && (r = i - r), [o, c ? r : s + o * a + r];
}
function Aa(e, t) {
  const n = [...e], s = typeof n[0] == "function" ? Math.max(1, n.length - 1) : 2;
  return n[s] = { ...n[s], at: t }, n;
}
const is = (e, t) => t === void 0 ? e : { name: e, at: t };
function rs(e) {
  e.pause(), e.time = 0, e.stop();
}
class Dt {
  /**
   * `animations` are already running animations of `items`, as
   * animate() makes them. The timeline plays these until it's first
   * changed, so it costs nothing over the animations themselves until
   * then.
   */
  constructor(t = [], n = {}, s) {
    this.options = n, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = rt.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
      var i;
      this.flush(), (i = this.group) == null || i.stop();
    }, this.isPaused = n.autoplay === !1, this.newFinished(), t.forEach((i) => this.add(i)), s ? (this.isDirty = !1, this.isWrapped = !0, this.group = new jn(s), this.watch()) : (this.invalidate(), this.flush());
  }
  /**
   * Add a segment, label or timeline. `at` overrides any `at` already
   * on the segment. The item itself is the handle for `move()` and
   * `remove()`.
   */
  add(t, n) {
    return t instanceof Dt && t.adopt(this), this.push({ item: t, at: n });
  }
  /**
   * Fire a callback when the playhead crosses `at`, in either direction.
   * It receives the direction: 1 forwards, -1 backwards.
   */
  call(t, n) {
    return this.push({
      item: t,
      at: n,
      marker: { name: "_m" + ss++, time: 0, callback: t }
    });
  }
  /**
   * Pause when the playhead reaches `at`.
   */
  addPause(t, n) {
    return this.push({
      item: n || {},
      at: t,
      marker: { name: "_m" + ss++, time: 0, callback: n, pause: !0 }
    });
  }
  /**
   * Change where an item starts.
   */
  move(t, n) {
    return this.entries.forEach((s) => {
      s.item === t && (s.at = n);
    }), this.invalidate();
  }
  /**
   * Remove a segment, label, callback or timeline.
   */
  remove(t) {
    return t instanceof Dt && (t.parent = void 0), this.entries = this.entries.filter((n) => n.item !== t), this.invalidate();
  }
  clear() {
    return this.entries = [], this.invalidate();
  }
  /**
   * The time of a label in seconds, or `undefined` if there's no label
   * with this name.
   */
  getLabelTime(t) {
    return this.flush(), this.labels.get(t);
  }
  /**
   * Jump to a time in seconds or a label.
   */
  seek(t) {
    return this.time = this.resolve(t), this;
  }
  /**
   * Play forwards or backwards to a time or label, then pause there.
   */
  playTo(t) {
    const n = this.resolve(t), s = this.iterationDuration, i = this.time, [r] = St(this.options, s, i), o = St(this.options, s, n, r)[1], a = Math.abs(this.speed);
    return this.speed = o < i ? -a : a, this.stopAt = n, this.clock || this.invalidate(), this.play(), this;
  }
  reverse() {
    return this.speed = -this.speed, this.play(), this;
  }
  get progress() {
    return this.duration ? this.time / this.duration : 0;
  }
  set progress(t) {
    this.time = t * this.duration;
  }
  get time() {
    var t;
    return ((t = this.active()) == null ? void 0 : t.time) ?? 0;
  }
  set time(t) {
    this.flush(), this.prevTime = t, this.group && (this.group.time = t), this.repeatIndex = this.currentRepeat();
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    this.playbackSpeed = t, this.group && (this.group.speed = t);
  }
  get duration() {
    return this.flush(), this.isWrapped ? this.group.duration : this.totalDuration;
  }
  get iterationDuration() {
    return this.flush(), this.isWrapped ? this.group.iterationDuration : this.totalDuration;
  }
  get state() {
    var t;
    return ((t = this.active()) == null ? void 0 : t.state) ?? "idle";
  }
  get startTime() {
    var t;
    return ((t = this.active()) == null ? void 0 : t.startTime) ?? null;
  }
  play() {
    var t;
    this.flush(), this.isPaused = !1, (t = this.group) == null || t.play(), this.isDone && (this.newFinished(), this.watch());
  }
  pause() {
    var t;
    this.flush(), this.isPaused = !0, (t = this.group) == null || t.pause();
  }
  cancel() {
    var t;
    this.flush(), (t = this.group) == null || t.cancel();
  }
  complete() {
    var t;
    this.flush(), (t = this.group) == null || t.complete();
  }
  attachTimeline(t) {
    var n;
    return this.flush(), this.scrollTimeline = t, this.detachScroll = (n = this.group) == null ? void 0 : n.attachTimeline(t), () => {
      var s;
      this.scrollTimeline = void 0, (s = this.detachScroll) == null || s.call(this);
    };
  }
  then(t, n) {
    return this.finished.then(t, n);
  }
  /**
   * The current animations, if any are running. Skipped animations
   * (skipAnimations, reduced motion) can leave the group empty.
   */
  active() {
    var t;
    return this.flush(), (t = this.group) != null && t.animations.length ? this.group : void 0;
  }
  push(t) {
    return this.entries.push(t), this.invalidate();
  }
  /**
   * Schedule a rebuild. A nested timeline passes changes up, as it's
   * built as part of its parent.
   */
  invalidate() {
    return this.parent ? this.parent.invalidate() : this.isDirty || (this.isDirty = !0, queueMicrotask(() => this.flush())), this;
  }
  /**
   * Apply pending changes now, so reads straight after a change
   * reflect it.
   */
  flush() {
    this.isDirty && !this.parent && !this.isKilled && this.build();
  }
  adopt(t) {
    this.group && (rs(this.group), this.group = void 0), this.isDirty = !1, this.parent = t;
  }
  build() {
    var G;
    const t = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
    this.isDirty = !1, this.isWrapped = !1;
    const n = this.group;
    let s = 0;
    n && (this.isRebuilding = !0, this.scrollTimeline ? ((G = this.detachScroll) == null || G.call(this), n.cancel()) : (s = n.animations.length ? n.time : 0, rs(n)), this.isRebuilding = !1);
    const { defaultTransition: i, onComplete: r, onUpdate: o, onRepeat: a, onReverseComplete: c, autoplay: l, scope: u, ...h } = this.options, f = {};
    (u == null ? void 0 : u.reduceMotion) !== void 0 && (f.reduceMotion = u.reduceMotion), (u == null ? void 0 : u.skipAnimations) !== void 0 && (f.skipAnimations = u.skipAnimations), Object.assign(f, h);
    const g = /* @__PURE__ */ new Map(), T = {}, v = rt.current;
    rt.current = this.motionScope;
    let d;
    try {
      d = xa(this.toSequence(g), { defaultTransition: i, ...f }, u, T);
    } finally {
      rt.current = v;
    }
    const M = T.labels;
    let R = f.duration ?? T.duration;
    const w = T.duration ? R / T.duration : 1;
    if (M.forEach((q, U) => M.set(U, q * w)), this.markers = [], g.forEach((q, U) => {
      q.time = M.get(U), M.delete(U), R = Math.max(R, q.time), this.markers.push(q);
    }), this.markers.sort((q, U) => q.time - U.time), this.labels = M, this.totalDuration = R, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || o || a) {
      const q = this.clock = Ct(0);
      q.on("change", (U) => q === this.clock && this.onClock(U)), d.unshift(this.clockAnimation = ri(q, [0, R], {
        ...f,
        duration: R,
        ease: "linear"
      }));
    }
    const x = this.group = new jn(d), { delay: I = 0, repeat: L = 0, repeatDelay: b = 0 } = this.options, [A, O] = St(this.options, t, s);
    s > I && (s = St(this.options, R, Math.min(O, R), A)[1]), this.isDone && s < I + (L + 1) * (R + b) - b && this.newFinished(), this.scrollTimeline ? this.detachScroll = x.attachTimeline(this.scrollTimeline) : (x.speed = this.playbackSpeed, this.isPaused && x.pause(), s && (x.time = s)), this.repeatIndex = this.currentRepeat(), this.prevTime = s || -1, this.watch();
  }
  toSequence(t) {
    return this.entries.map(({ item: n, at: s, marker: i }) => i ? (t.set(i.name, i), is(i.name, s)) : n instanceof Dt ? { sequence: n.toSequence(t), at: s } : typeof n == "string" ? is(n, s) : s === void 0 ? n : Array.isArray(n) ? Aa(n, s) : { ...n, at: s });
  }
  resolve(t) {
    return this.flush(), typeof t == "number" ? t : ai(t, this.labels) ?? this.time;
  }
  /**
   * The repeat the clock is in, from its time across all repeats.
   */
  currentRepeat() {
    var t;
    return St(this.options, this.totalDuration, ((t = this.clockAnimation) == null ? void 0 : t.time) ?? 0)[0];
  }
  onClock(t) {
    let n = this.prevTime;
    if (this.prevTime = t, this.isRebuilding)
      return;
    const { onUpdate: s, onRepeat: i, repeatType: r = "loop" } = this.options;
    s == null || s(t);
    const o = this.currentRepeat(), a = o > this.repeatIndex ? 1 : -1;
    for (; o !== this.repeatIndex; ) {
      const c = this.speed > 0 == (r === "loop" || !(this.repeatIndex % 2)), l = c ? this.totalDuration : 0;
      if (this.cross(n, l))
        return;
      this.repeatIndex += a, i == null || i(), n = r === "loop" ? c ? -1 : 1 / 0 : l;
    }
    this.cross(n, t);
  }
  /**
   * Fire markers between two playhead times. Returns `true` if it
   * paused.
   */
  cross(t, n) {
    var o;
    if (t === n)
      return;
    const s = n > t, i = (a) => s ? a > t && a <= n : a < t && a >= n, r = s ? this.markers : [...this.markers].reverse();
    for (const a of r)
      if (i(a.time) && ((o = a.callback) == null || o.call(a, s ? 1 : -1), a.pause))
        return this.pauseAt(a.time);
    if (this.stopAt !== void 0 && i(this.stopAt))
      return this.pauseAt(this.stopAt), this.stopAt = void 0, !0;
  }
  /**
   * Pause at a playhead position in the current repeat.
   */
  pauseAt(t) {
    return this.pause(), this.time = St(this.options, this.totalDuration, t, this.repeatIndex)[1], !0;
  }
  watch() {
    const t = this.group;
    t.finished.then(() => {
      if (t !== this.group || this.isDone)
        return;
      this.isDone = !0;
      const { onComplete: n, onReverseComplete: s } = this.options, i = this.speed < 0 && s || n, r = this.resolveFinished;
      i == null || i(), r();
    });
  }
  newFinished() {
    var s;
    this.isDone = !1, this.finished = new Promise((i) => {
      this.resolveFinished = i;
    });
    const { scope: t } = this.options, n = (s = this.motionScope) == null ? void 0 : s.add(() => {
      this.isKilled = !0, this.stop();
    });
    t == null || t.animations.push(this), this.finished.then(() => {
      n == null || n(), t && ae(t.animations, this);
    });
  }
}
function Ma(e) {
  return Array.isArray(e) && e.some((t) => Array.isArray(t) || (t == null ? void 0 : t.sequence));
}
function wa(e = {}) {
  const { scope: t, reduceMotion: n, skipAnimations: s } = e;
  function i(r, o, a) {
    var h, f;
    const c = (h = rt.current) == null ? void 0 : h.transition, l = {};
    n !== void 0 && (l.reduceMotion = n), s !== void 0 && (l.skipAnimations = s);
    let u;
    if (Ma(r)) {
      const g = {
        ...l,
        ...o,
        scope: t
      };
      c && (g.defaultTransition = {
        ...c,
        ...g.defaultTransition
      }), g.reduceMotion = (o == null ? void 0 : o.reduceMotion) ?? ((f = g.defaultTransition) == null ? void 0 : f.reduceMotion) ?? n, u = new Dt(r, g);
    } else {
      const { onComplete: g, ...T } = a || {}, v = {
        ...l,
        ...c,
        ...T
      }, { onUpdate: d } = T, M = typeof r == "number" || typeof r == "string" && (typeof o == "string" || Array.isArray(o)) ? [
        d || (() => {
        }),
        Array.isArray(o) ? o : [r, o],
        { ...v, onUpdate: void 0 }
      ] : [r, o, v];
      u = new Dt([M], { ...l, onComplete: g, scope: t }, ci(r, o, v, t));
    }
    return u;
  }
  return i;
}
const Se = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ wa(),
  {
    /**
     * Register an effect so `animate()` can animate the subjects it
     * claims, for instance `animate.addEffect(threeEffect)`. The most
     * recently added effect is tested first. DOM elements are always
     * animated directly.
     */
    addEffect: Fo,
    removeEffect: Hs
  }
), Ea = `
  attribute vec2 texCoord;
  uniform float strength;
  uniform float time;
  uniform vec2 pointer;
  varying vec2 uv;
  varying float crease;

  void main() {
    uv = texCoord;
    float side = smoothstep(0.12, 0.46, abs(uv.x - 0.5));
    float loose = smoothstep(0.14, 0.88, uv.y) * (0.64 + 0.36 * side);
    vec2 fromPointer = (uv - pointer) * vec2(1.0, 1.15);
    float distanceToPointer = length(fromPointer);
    float local = exp(-3.2 * distanceToPointer);
    float broad = 13.5 * uv.y + 6.0 * uv.x - 6.0 * time;
    float echo = 21.5 * uv.y - 8.0 * uv.x - 8.0 * time;
    float ripple = 23.0 * distanceToPointer - 9.0 * time;
    float fold = 0.68 * sin(broad) + 0.22 * sin(echo) + 0.32 * local * sin(ripple);
    float weight = loose * strength;
    vec2 offset = vec2(
      fold * 0.020 + 0.016 * sin(3.6 * time - uv.y * 4.2),
      0.014 * cos(broad) + 0.006 * sin(echo) + 0.005 * local * cos(ripple)
    ) * weight;
    crease = (0.66 * cos(broad) + 0.27 * cos(echo) + 0.31 * local * cos(ripple)) * weight;
    vec2 position = (uv + offset) * vec2(2.0, -2.0) + vec2(-1.0, 1.0);
    gl_Position = vec4(position, 0.0, 1.0);
  }
`, Da = `
  precision mediump float;
  uniform sampler2D image;
  varying vec2 uv;
  varying float crease;

  void main() {
    vec4 knit = texture2D(image, uv);
    vec3 lit = knit.rgb * (1.0 + 0.25 * crease);
    lit += vec3(0.12, 0.16, 0.24) * max(crease, 0.0) * 0.52;
    gl_FragColor = vec4(lit, knit.a);
  }
`;
function os(e, t, n) {
  const s = e.createShader(n);
  if (!s) throw new Error("Cloth shader unavailable");
  if (e.shaderSource(s, t), e.compileShader(s), !e.getShaderParameter(s, e.COMPILE_STATUS)) {
    const i = e.getShaderInfoLog(s);
    throw e.deleteShader(s), new Error(i ?? "Cloth shader compilation failed");
  }
  return s;
}
function Ra(e, t) {
  const n = e.getContext("webgl", {
    alpha: !0,
    antialias: !1,
    depth: !1,
    premultipliedAlpha: !1,
    powerPreference: "low-power"
  });
  if (!n) return;
  const s = n.createProgram();
  if (!s) return;
  const i = n.createBuffer(), r = n.createBuffer(), o = n.createTexture(), a = os(n, Ea, n.VERTEX_SHADER), c = os(n, Da, n.FRAGMENT_SHADER);
  if (n.attachShader(s, a), n.attachShader(s, c), n.linkProgram(s), n.deleteShader(a), n.deleteShader(c), !n.getProgramParameter(s, n.LINK_STATUS)) return;
  n.useProgram(s);
  const l = 48, u = l + 1, h = new Float32Array(u * u * 2), f = new Uint16Array(l * l * 6);
  let g = 0;
  for (let R = 0; R < u; R++)
    for (let w = 0; w < u; w++) {
      const x = R * u + w;
      if (h[x * 2] = w / l, h[x * 2 + 1] = R / l, R === l || w === l) continue;
      const I = x + u;
      f.set([x, I, x + 1, x + 1, I, I + 1], g), g += 6;
    }
  n.bindBuffer(n.ARRAY_BUFFER, i), n.bufferData(n.ARRAY_BUFFER, h, n.STATIC_DRAW), n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, r), n.bufferData(n.ELEMENT_ARRAY_BUFFER, f, n.STATIC_DRAW);
  const T = n.getAttribLocation(s, "texCoord");
  n.vertexAttribPointer(T, 2, n.FLOAT, !1, 0, 0), n.enableVertexAttribArray(T), n.bindTexture(n.TEXTURE_2D, o), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t), n.clearColor(0, 0, 0, 0);
  const v = n.getUniformLocation(s, "time"), d = n.getUniformLocation(s, "strength"), M = n.getUniformLocation(s, "pointer");
  return {
    resize(R, w) {
      const x = Math.min(window.devicePixelRatio || 1, 1.6);
      e.width = Math.max(1, Math.round(R * x)), e.height = Math.max(1, Math.round(w * x)), n.viewport(0, 0, e.width, e.height);
    },
    draw(R, w, x, I) {
      n.clear(n.COLOR_BUFFER_BIT), n.uniform1f(v, R), n.uniform1f(d, w), n.uniform2f(M, x, I), n.drawElements(n.TRIANGLES, f.length, n.UNSIGNED_SHORT, 0);
    }
  };
}
const as = [
  {
    x: 0.13,
    y: 0.22,
    width: 0.43,
    aspect: 0.29,
    opacity: 0.63,
    drift: 9e-3,
    depth: 0.45
  },
  {
    x: 0.84,
    y: 0.32,
    width: 0.53,
    aspect: 0.245,
    opacity: 0.66,
    drift: 65e-4,
    depth: 0.42
  },
  {
    x: 0.29,
    y: 0.54,
    width: 0.62,
    aspect: 0.22,
    opacity: 0.61,
    drift: 0.011,
    depth: 0.7
  },
  {
    x: 0.91,
    y: 0.64,
    width: 0.5,
    aspect: 0.18,
    opacity: 0.6,
    drift: 9e-3,
    depth: 0.68
  }
];
function cs(e) {
  const t = document.createElement("canvas");
  t.width = 300, t.height = 112;
  const n = t.getContext("2d");
  if (!n) return t;
  const s = n.createImageData(t.width, t.height);
  function i(o, a) {
    const c = Math.sin(o * 127.1 + a * 311.7) * 43758.5453;
    return c - Math.floor(c);
  }
  function r(o, a) {
    const c = Math.floor(o), l = Math.floor(a), u = o - c, h = a - l, f = u * u * (3 - 2 * u), g = h * h * (3 - 2 * h), T = i(c, l) * (1 - g) + i(c, l + 1) * g, v = i(c + 1, l) * (1 - g) + i(c + 1, l + 1) * g;
    return T * (1 - f) + v * f;
  }
  for (let o = 0; o < t.height; o++)
    for (let a = 0; a < t.width; a++) {
      const c = a / (t.width - 1), l = o / (t.height - 1), u = Math.sin(Math.PI * c) ** 1.15, f = 0.57 - 0.24 * (r(c * 6.7 + e, 3.8) - 0.36) * u, g = 0.5 * r(c * 9 + e, l * 6 + 5) + 0.31 * r(c * 21 + 2, l * 14 + e) + 0.19 * r(c * 48 + e, l * 28 + 10), T = l - f + 0.14 * (g - 0.5), v = Math.exp(-(T ** 2) / (0.013 + 0.035 * u)), d = Math.exp(-((l - 0.7 + c * 0.13) ** 2) / 0.014), M = u * (v * (0.57 + g * 0.91) + d * g * 0.2), R = Math.max(0, Math.min(1, (M - 0.15) / 0.88)), w = R * R * (3 - 2 * R), x = Math.max(0, Math.min(1, 1.21 - 1.18 * l + 0.25 * g)), I = (o * t.width + a) * 4;
      s.data[I] = 214 + x * 40, s.data[I + 1] = 220 + x * 30, s.data[I + 2] = 237 + x * 17, s.data[I + 3] = w * 246 * Math.sin(Math.PI * l) ** 0.7;
    }
  return n.putImageData(s, 0, 0), t;
}
function Pa() {
  const e = [cs(3.8), cs(14.6)];
  let t = 0, n = 0, s = 0, i = 0;
  return {
    nudge(r) {
      s = r * 66;
    },
    draw(r, o, a, c, l, u, h) {
      const f = 1 - Math.exp(-1.7 * l);
      t += (u * 27 - t) * f, n += (h * 9 - n) * f, i += (s - i) * f, s *= Math.exp(-1.2 * l);
      for (let g = 0; g < as.length; g++) {
        const T = as[g], v = Math.max(o * T.width, 210), d = o + v, R = ((o * T.x + v / 2 + c * T.drift * o) % d + d) % d - v, w = Math.sin(c * 0.22 + g * 1.7);
        r.globalAlpha = T.opacity + w * 0.025, r.drawImage(
          e[g % e.length],
          R + (t + i) * T.depth,
          a * T.y + w * 4 + n * T.depth,
          v,
          v * T.aspect
        );
      }
    }
  };
}
const Fa = Math.PI * 2;
function Va() {
  const e = document.createElement("canvas");
  e.width = e.height = 28;
  const t = e.getContext("2d"), n = t.createRadialGradient(14, 14, 0, 14, 14, 14);
  return n.addColorStop(0, "#fffefa"), n.addColorStop(0.34, "#f8fbffef"), n.addColorStop(0.68, "#e7efff70"), n.addColorStop(1, "#e7efff00"), t.fillStyle = n, t.fillRect(0, 0, 28, 28), e;
}
function Ca(e) {
  const t = e.querySelector(".winter-weather"), n = t == null ? void 0 : t.getContext("2d");
  if (!t || !n) return;
  const s = t, i = n, r = Pa(), o = Va(), a = matchMedia("(prefers-reduced-motion: reduce)"), c = e.querySelector(".winter-sweater"), l = e.querySelector(".winter-terrain"), u = e.querySelector(".winter-landscape img"), h = { x: 0, y: 0, vx: 0, vy: 0, live: !1, overSweater: !1 };
  let f, g = !1, T = 0, v = 0, d = 0, M = 0, R = 0, w = 0, x = 0, I = !1, L = [];
  function b(F, $) {
    if (!F || !$ || v === F && d === $) return;
    const H = Math.min(window.devicePixelRatio || 1, 1.4);
    s.width = Math.round(F * H), s.height = Math.round($ * H), i.setTransform(H, 0, 0, H, 0, 0), v = F, d = $, T = ((c == null ? void 0 : c.clientWidth) ?? 0) * 0.69;
    const B = Math.round(Math.min(720, Math.max(210, F * $ / 1880)));
    L = Array.from({ length: B }, () => {
      const J = Math.random();
      return {
        x: Math.random() * F,
        y: Math.random() * $,
        vx: 0,
        vy: 0,
        depth: J,
        phase: Math.random() * Fa,
        size: 1.55 + 5.6 * J ** 3
      };
    }), O(0, 0, 0);
  }
  function A(F, $) {
    const H = Math.min(165, v * 0.42);
    for (const B of L) {
      const J = B.x - F, K = B.y - $, y = Math.hypot(J, K);
      if (y >= H || y < 0.5) continue;
      const m = (1 - y / H) * (155 + 55 * B.depth);
      B.vx += J / y * m, B.vy += K / y * m;
    }
    r.nudge(F < v / 2 ? 1 : -1);
  }
  function O(F, $, H) {
    if (!v || !d) return;
    i.clearRect(0, 0, v, d), r.draw(i, v, d, M, F, $, H);
    const B = Math.min(145, v * 0.37), J = h.overSweater ? Math.max(B, T) : B, K = J * J, y = Math.exp(-2.7 * F), m = d * 0.89, S = 18 + 8 * Math.sin(M * 0.46) + 4 * Math.sin(M * 0.93);
    for (const p of L) {
      const { depth: E, phase: C, size: k } = p, W = p.x - h.x, V = p.y - h.y, N = W * W + V * V;
      if (h.live && N > 0.25 && N < K) {
        const P = Math.sqrt(N), _ = (1 - P / J) * F, X = 365 + E * 75, et = 72;
        p.vx += ((W * X - V * et) / P + h.vx * 12) * _, p.vy += ((V * X + W * et) / P + h.vy * 12) * _;
      }
      p.vx *= y, p.vy *= y;
      const z = Math.sin(M * (0.9 + E * 0.7) + C);
      p.x += (p.vx + S * (0.48 + E) + z * 11) * F, p.y += (p.vy + 12 + E * E * 55 + z * 3) * F, p.y > d + 5 ? (p.y = -5, p.x = Math.random() * v) : p.y < -5 && (p.y = d + 5), p.x > v + 5 && (p.x = -5), p.x < -5 && (p.x = v + 5);
      const Y = p.y > m ? Math.max(0, (d - p.y) / (d - m)) : 1;
      i.globalAlpha = (0.44 + E * 0.48) * Y, i.drawImage(
        o,
        p.x - k / 2,
        p.y - k / 2,
        k,
        k
      );
    }
    i.globalAlpha = 1, h.vx *= y, h.vy *= y;
  }
  function G(F) {
    x = requestAnimationFrame(G);
    const $ = R ? F - R : 17;
    if ($ < 15) return;
    const H = Math.min($ / 1e3, 0.055);
    M += H, R = F;
    const B = h.live && v ? 2 * h.x / v - 1 : 0, J = h.live && d ? 2 * h.y / d - 1 : 0, K = w ? F - w : 33;
    K >= 31 && (O(Math.min(K / 1e3, 0.055), B, J), w = F), f == null || f.draw(v, d, M, H, B, J);
  }
  function q() {
    g || !l || !u || (g = !0, import("./winter-terrain-BAlmePqA.js").then(({ makeWinterTerrain: F }) => {
      if (!x) {
        g = !1;
        return;
      }
      f = F(l, u);
    }).catch(() => {
    }));
  }
  function U() {
    const F = I && !document.hidden && !a.matches;
    F && !x && (x = requestAnimationFrame(G), q()), !F && x && (cancelAnimationFrame(x), x = 0, R = 0, w = 0, h.live = !1);
  }
  function j(F) {
    if (!x || F.pointerType === "touch") return;
    const $ = e.getBoundingClientRect(), H = F.clientX - $.left, B = F.clientY - $.top;
    h.live && (h.vx = Math.max(-20, Math.min(20, H - h.x)), h.vy = Math.max(-20, Math.min(20, B - h.y))), h.x = H, h.y = B, h.overSweater = !!(c != null && c.contains(F.target)), h.live = !0;
  }
  e.addEventListener("pointerenter", j, { passive: !0 }), e.addEventListener("pointermove", j, { passive: !0 }), e.addEventListener("pointerleave", () => {
    h.live = !1;
  }), e.addEventListener(
    "pointerdown",
    (F) => {
      if (!x || F.button !== 0) return;
      const $ = e.getBoundingClientRect();
      A(F.clientX - $.left, F.clientY - $.top);
    },
    { passive: !0 }
  ), new ResizeObserver(() => {
    b(e.clientWidth, e.clientHeight);
  }).observe(e), new IntersectionObserver(([F]) => {
    I = F.isIntersecting, U();
  }).observe(e), a.addEventListener("change", U), document.addEventListener("visibilitychange", U), b(e.clientWidth, e.clientHeight);
}
function ka(e) {
  const t = e.querySelector("img"), n = e.querySelector("canvas"), s = e.querySelector("button"), i = matchMedia("(prefers-reduced-motion: reduce)"), r = Ct(0), o = ts(0.5, { stiffness: 105, damping: 20 }), a = ts(0.55, { stiffness: 105, damping: 20 });
  let c, l = 1, u = 1, h = !1, f = !0, g = !1, T = !1, v = 0, d = 0;
  function M() {
    Qe(w), g = !1, e.classList.remove("is-rippling");
  }
  function R() {
    d++, h = !1, r.jump(0), o.jump(0.5), a.jump(0.55), M();
  }
  function w({ timestamp: O }) {
    const G = r.get();
    if (G < 1e-3 && !r.isAnimating()) {
      M();
      return;
    }
    v || (v = O, e.classList.add("is-rippling")), c == null || c.draw(
      (O - v) / 1e3,
      Math.max(0, G),
      o.get(),
      a.get()
    );
  }
  function x() {
    g || (v = 0, g = !0, it.render(w, !0));
  }
  async function I() {
    if (!c && !T) {
      try {
        await t.decode(), !c && !T && !i.matches && f && (c = Ra(n, t), T = !c, c == null || c.resize(l, u));
      } catch {
        T = !0;
      }
      T && (s.hidden = !0);
    }
    return !!(c && !i.matches && f && !document.hidden);
  }
  async function L(O) {
    const G = ++d;
    !await I() || G !== d || (O ? Se(r, [r.get(), 1.12, 0.38, h ? 0.78 : 0], {
      duration: 1.24,
      times: [0, 0.23, 0.65, 1],
      ease: "easeInOut"
    }) : Se(r, 0.8, { type: "spring", stiffness: 85, damping: 18 }), x());
  }
  function b(O) {
    O.pointerType !== "touch" && (o.set(Math.max(0, Math.min(1, O.offsetX / l))), a.set(Math.max(0, Math.min(1, O.offsetY / u))));
  }
  ia(s, (O, G) => (h = !0, b(G), L(!1), () => {
    h = !1, d++, g && Se(r, 0, { type: "spring", stiffness: 65, damping: 16 });
  })), s.addEventListener("pointermove", b, { passive: !0 }), s.addEventListener("click", () => {
    h || (o.set(0.5), a.set(0.55)), L(!0);
  }), new ResizeObserver(([O]) => {
    l = O.contentRect.width, u = O.contentRect.height, c == null || c.resize(l, u);
  }).observe(e), new IntersectionObserver(([O]) => {
    f = O.isIntersecting, f || R();
  }).observe(e), document.addEventListener("visibilitychange", () => {
    document.hidden && R();
  }), n.addEventListener("webglcontextlost", () => {
    T = !0, s.hidden = !0, c = void 0, R();
  });
  function A() {
    s.hidden = i.matches || T, i.matches && R();
  }
  i.addEventListener("change", A), A();
}
const ls = document.querySelector(".winter-hero");
ls && Ca(ls);
const us = document.querySelector("[data-winter-sweater]");
us && ka(us);
