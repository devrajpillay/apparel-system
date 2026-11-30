function hi(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function ae(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const Tt = (e, t, n) => n > t ? t : n < e ? e : n, ct = {}, fs = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), Ke = (e) => typeof e == "object" && e !== null, ds = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function fi(e) {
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
    return hi(this.subscriptions, t), () => this.remove(t);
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
const rt = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, Q = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, ps = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? e * (1e3 / t) : 0, di = (e, t, n) => {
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
const ms = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, We = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), gs = /* @__PURE__ */ Yt(0.33, 1.53, 0.69, 0.99), Ue = /* @__PURE__ */ We(gs), ys = /* @__PURE__ */ ms(Ue), vs = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * Ue(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), Ge = (e) => 1 - Math.sin(Math.acos(e)), pi = /* @__PURE__ */ We(Ge), Ts = /* @__PURE__ */ ms(Ge), mi = /* @__PURE__ */ Yt(0.42, 0, 1, 1), gi = /* @__PURE__ */ Yt(0, 0, 0.58, 1), Xe = /* @__PURE__ */ Yt(0.42, 0, 0.58, 1), Ye = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// @__NO_SIDE_EFFECTS__
function bs(e, t) {
  return /* @__PURE__ */ Ye(e) ? e[di(0, e.length, t)] : e;
}
const ze = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", yi = {
  linear: Xt,
  easeIn: mi,
  easeInOut: Xe,
  easeOut: gi,
  circIn: Ge,
  circInOut: Ts,
  circOut: pi,
  backIn: Ue,
  backInOut: ys,
  backOut: gs,
  anticipate: vs
}, vi = (e) => typeof e == "string", xe = (e) => {
  if (/* @__PURE__ */ ze(e)) {
    const [t, n, s, i] = e;
    return /* @__PURE__ */ Yt(t, n, s, i);
  } else if (vi(e))
    return yi[e];
  return e;
}, ot = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let te;
function Ti() {
  te = void 0;
}
const q = {
  now: () => (te === void 0 && q.set(ot.isProcessing || ct.useManualTiming ? ot.timestamp : performance.now()), te),
  set: (e) => {
    te = e, queueMicrotask(Ti);
  }
}, wt = (e) => Math.round(e * 1e5) / 1e5, bi = (e) => (t) => typeof t == "string" && t.startsWith(e), Ai = /* @__PURE__ */ bi("var(--"), je = (e) => Ai(e) ? xi.test(e.split("/*")[0].trim()) : !1, xi = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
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
}, $e = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Si(e) {
  return e == null;
}
const Mi = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, qe = (e, t) => (n) => !!(typeof n == "string" && Mi.test(n) && n.startsWith(e) || t && !Si(n) && Object.prototype.hasOwnProperty.call(n, t)), As = (e, t, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, r, o, a] = s.match($e);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(r),
    [n]: parseFloat(o),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, wi = (e) => Tt(0, 255, e), fe = {
  ...Vt,
  transform: (e) => Math.round(wi(e))
}, mt = {
  test: /* @__PURE__ */ qe("rgb", "red"),
  parse: /* @__PURE__ */ As("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: s = 1 }) => "rgba(" + fe.transform(e) + ", " + fe.transform(t) + ", " + fe.transform(n) + ", " + wt(Kt.transform(s)) + ")"
}, Ht = (e, t, n) => {
  const s = e.substring(1 + t * n, 1 + (t + 1) * n);
  return n > 1 ? s : s + s;
};
function Ei(e) {
  const t = e.length > 5 ? 2 : 1, n = Ht(e, 3, t);
  return {
    red: parseInt(Ht(e, 0, t), 16),
    green: parseInt(Ht(e, 1, t), 16),
    blue: parseInt(Ht(e, 2, t), 16),
    alpha: n ? parseInt(n, 16) / 255 : 1
  };
}
const Se = {
  test: /* @__PURE__ */ qe("#"),
  parse: Ei,
  transform: mt.transform
}, zt = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), at = /* @__PURE__ */ zt("deg"), Et = /* @__PURE__ */ zt("%"), S = /* @__PURE__ */ zt("px"), Di = /* @__PURE__ */ zt("vh"), Ri = /* @__PURE__ */ zt("vw"), yn = {
  ...Et,
  parse: (e) => Et.parse(e) / 100,
  transform: (e) => Et.transform(e * 100)
}, xt = {
  test: /* @__PURE__ */ qe("hsl", "hue"),
  parse: /* @__PURE__ */ As("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(e) + ", " + Et.transform(wt(t)) + ", " + Et.transform(wt(n)) + ", " + wt(Kt.transform(s)) + ")"
}, Z = {
  test: (e) => mt.test(e) || Se.test(e) || xt.test(e),
  parse: (e) => mt.test(e) ? mt.parse(e) : xt.test(e) ? xt.parse(e) : Se.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? mt.transform(e) : xt.transform(e),
  getAnimatableNone: (e) => {
    const t = Z.parse(e);
    return t.alpha = 0, Z.transform(t);
  }
}, Pi = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, xs = /* @__PURE__ */ new RegExp($e.source), Ss = /* @__PURE__ */ new RegExp(Pi.source, "i");
function Fi(e) {
  return isNaN(e) && typeof e == "string" && (xs.test(e) || Ss.test(e));
}
const Ms = "number", ws = "color", Vi = "var", ki = "var(", vn = "${}", Ci = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;
function Ii(e) {
  const t = e.toString();
  return xs.test(t) || Ss.test(t);
}
function Bt(e) {
  const t = e.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let r = 0;
  const a = t.replace(Ci, (c) => (Z.test(c) ? (s.color.push(r), i.push(ws), n.push(Z.parse(c))) : c.startsWith(ki) ? (s.var.push(r), i.push(Vi), n.push(c)) : (s.number.push(r), i.push(Ms), n.push(parseFloat(c))), ++r, vn)).split(vn);
  return { values: n, split: a, indexes: s, types: i };
}
function Oi(e) {
  return Bt(e).values;
}
function Ze({ split: e, types: t }) {
  const n = e.length;
  return (s) => {
    let i = "";
    for (let r = 0; r < n; r++)
      if (i += e[r], s[r] !== void 0) {
        const o = t[r];
        o === Ms ? i += wt(s[r]) : o === ws ? i += Z.transform(s[r]) : i += s[r];
      }
    return i;
  };
}
function Ni(e) {
  return Ze(Bt(e));
}
const _i = (e) => typeof e == "number" ? 0 : Z.test(e) ? Z.getAnimatableNone(e) : e, Li = (e, t) => typeof e == "number" ? t != null && t.trim().endsWith("/") ? e : 0 : _i(e);
function Ki(e) {
  const t = Bt(e);
  return Ze(t)(t.values.map((s, i) => Li(s, t.split[i])));
}
const ht = {
  test: Fi,
  parse: Oi,
  createTransformer: Ni,
  getAnimatableNone: Ki
};
function de(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Bi({ hue: e, saturation: t, lightness: n, alpha: s }) {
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
}, Wi = [Se, mt, xt], Ui = (e) => Wi.find((t) => t.test(e));
function Tn(e) {
  const t = Ui(e);
  if (!t)
    return !1;
  let n = t.parse(e);
  return t === xt && (n = Bi(n)), n;
}
const bn = (e, t) => {
  const n = Tn(e), s = Tn(t);
  if (!n || !s)
    return ne(e, t);
  const i = { ...n };
  return (r) => (i.red = pe(n.red, s.red, r), i.green = pe(n.green, s.green, r), i.blue = pe(n.blue, s.blue, r), i.alpha = bt(n.alpha, s.alpha, r), mt.transform(i));
}, Me = /* @__PURE__ */ new Set(["none", "hidden"]);
function Gi(e, t) {
  return Me.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function Xi(e, t) {
  return (n) => bt(e, t, n);
}
function He(e) {
  return typeof e == "number" ? Xi : typeof e == "string" ? je(e) ? ne : Z.test(e) ? bn : ji : Array.isArray(e) ? Es : typeof e == "object" ? Z.test(e) ? bn : Yi : ne;
}
function Es(e, t) {
  const n = [...e], s = n.length, i = e.map((r, o) => He(r)(r, t[o]));
  return (r) => {
    for (let o = 0; o < s; o++)
      n[o] = i[o](r);
    return n;
  };
}
function Yi(e, t) {
  const n = { ...e, ...t }, s = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (s[i] = He(e[i])(e[i], t[i]));
  return (i) => {
    for (const r in s)
      n[r] = s[r](i);
    return n;
  };
}
function zi(e, t) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const r = t.types[i], o = e.indexes[r][s[r]], a = e.values[o] ?? 0;
    n[i] = a, s[r]++;
  }
  return n;
}
const ji = (e, t) => {
  const n = Bt(e), s = Bt(t);
  return n.indexes.var.length === s.indexes.var.length && n.indexes.color.length === s.indexes.color.length && n.indexes.number.length >= s.indexes.number.length ? Me.has(e) && !s.values.length || Me.has(t) && !n.values.length ? Gi(e, t) : Be(Es(zi(n, s), s.values), Ze(s)) : ne(e, t);
}, An = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function $i(e, t) {
  const n = An.exec(e);
  if (!n)
    return;
  const s = An.exec(t);
  if (!s || n[2] !== s[2])
    return;
  const i = n[2], r = parseFloat(n[1]), o = parseFloat(s[1]);
  return (a) => wt(bt(r, o, a)) + i;
}
function Je(e, t, n) {
  if (typeof e == "number" && typeof t == "number" && typeof n == "number")
    return bt(e, t, n);
  if (typeof e == "string" && typeof t == "string") {
    const i = $i(e, t);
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
function qi(e) {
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
      const p = f && s, m = p ? t : n;
      return h && o.add(u), p && u !== r && m.delete(u), m.add(u), u;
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
const Zi = 40;
function Hi(e, t, n = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let s = !1, i = !0;
  const r = () => s = !0, o = Jt.reduce((w, E) => (w[E] = qi(r), w), {}), { setup: a, read: c, resolveKeyframes: l, preUpdate: u, update: h, preRender: f, render: p, postRender: m } = o, b = () => {
    const w = ct.useManualTiming, E = w ? n.timestamp : performance.now();
    s = !1, w || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(E - n.timestamp, Zi), 1)), n.timestamp = E, n.isProcessing = !0, a.process(n), c.process(n), l.process(n), u.process(n), h.process(n), f.process(n), p.process(n), m.process(n), n.isProcessing = !1, s && t && (i = !1, e(b));
  }, y = () => {
    s = !0, i = !0, n.isProcessing || e(b);
  };
  return { schedule: Jt.reduce((w, E) => {
    const k = o[E];
    return w[E] = (N, d = !1, T = !1) => (s || y(), k.schedule(N, d, T)), w;
  }, {}), cancel: (w) => {
    for (let E = 0; E < Jt.length; E++)
      o[Jt[E]].cancel(w);
  }, state: n, steps: o };
}
const { schedule: tt, cancel: Qe } = /* @__PURE__ */ Hi(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Xt, !0, ot), tn = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: (n = !0) => tt.update(t, n),
    stop: () => Qe(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => ot.isProcessing ? ot.timestamp : q.now()
  };
}, Ds = (e, t, n = 10) => {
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
function Rs(e, t = 100, n) {
  const { keyframes: s, velocity: i } = e, r = s && s[s.length - 1] - s[0], o = n({
    ...e,
    velocity: i && r ? i * t / r : i,
    keyframes: [0, t]
  }), a = Math.min(nn(o), en);
  return {
    type: "keyframes",
    ease: (c) => o.next(a * c).value / t,
    duration: /* @__PURE__ */ Q(a)
  };
}
const xn = 100, Sn = 10, Ji = 1, Qi = 800, Ps = 0.3, tr = 0.3, er = 0.01, nr = 2, sr = 5e-3, ir = 0.5, rr = 0.01, or = 10, Mn = 0.05, Fs = (e) => e < 0 ? 1 / Math.max(1 + e, Mn) : Math.max(1 - e, Mn);
function Vs(e, t) {
  if (!(e > 1))
    return 1;
  const n = Math.sqrt(e * e - 1), s = e - n, i = e + n, r = 2 * n * Math.exp(-t) * (1 + t);
  return ks((o) => i * Math.exp(-s * o) - s * Math.exp(-i * o) - r, (o) => Math.exp(-i * o) - Math.exp(-s * o), t) / t;
}
function we(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const ar = 12;
function ks(e, t, n) {
  let s = n;
  for (let i = 1; i < ar; i++)
    s = s - e(s) / t(s);
  return s;
}
const me = 1e-3;
function cr({ duration: e = Qi, bounce: t = Ps }) {
  let n, s;
  const i = Fs(t);
  e = Tt(rr, or, /* @__PURE__ */ Q(e)), i < 1 ? (n = (l) => {
    const u = l * i, h = u * e, f = we(l, i), p = Math.exp(-h);
    return me - u / f * p;
  }, s = (l) => {
    const h = l * i * e, f = i * i * l * l * e, p = Math.exp(-h), m = we(l * l, i);
    return (-n(l) + me > 0 ? -1 : 1) * -f * p / m;
  }) : (n = (l) => {
    const u = Math.exp(-l * e), h = l * e + 1;
    return -me + u * h;
  }, s = (l) => {
    const u = Math.exp(-l * e), h = -l * (e * e);
    return u * h;
  });
  const r = 5 / e, o = ks(n, s, r), a = o * Vs(i, o * e), c = a * a;
  return {
    stiffness: c,
    damping: i * 2 * Math.sqrt(c),
    duration: /* @__PURE__ */ rt(e)
  };
}
const Ee = (e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0;
function ge(e, t) {
  if (Ee(e, t))
    return e;
}
function lr(e) {
  const t = ge(e.stiffness), n = ge(e.damping, !0), s = ge(e.mass), i = {
    ...e,
    stiffness: t ?? xn,
    damping: n ?? Sn,
    mass: s ?? Ji,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (t ?? n ?? s) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
  };
  if (i.isTimeDefined) {
    if (e.visualDuration) {
      const r = Fs(e.bounce || 0), o = 2 * Math.PI / (e.visualDuration * 1.2) * Vs(r, 2 * Math.PI / 1.2);
      i.stiffness = o * o, i.damping = 2 * r * Math.sqrt(i.stiffness);
    } else
      Object.assign(i, cr(i)), i.isResolvedFromDuration = !0;
    (!Ee(i.stiffness) || !Ee(i.damping, !0)) && (i.stiffness = xn, i.damping = Sn);
  }
  return i;
}
function wn(e = tr, t = Ps) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e, s = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], r = { done: !1, value: s }, { stiffness: o, damping: a, mass: c, duration: l, isResolvedFromDuration: u, isTimeDefined: h } = lr({ ...n }), f = (d) => u ? 0 : -/* @__PURE__ */ Q(d), p = a / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ Q(Math.sqrt(o / c)), b = p * m, y = {
    target: i,
    delta: i - s,
    velocity: f(n.velocity) || 0,
    restSpeed: 0,
    restDelta: 0
  }, M = () => {
    const d = Math.abs(y.delta) < 5;
    y.restSpeed = n.restSpeed || (d ? er : nr), y.restDelta = n.restDelta || (d ? sr : ir);
  };
  M();
  let D, w, E;
  if (p < 1) {
    const d = we(m, p), T = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    E = () => {
      T.A = (y.velocity + b * y.delta) / d, T.sinC = b * T.A + y.delta * d, T.cosC = b * y.delta - T.A * d;
    };
    const R = (C) => {
      C !== T.t && (T.t = C, T.env = Math.exp(-b * C), T.sin = Math.sin(d * C), T.cos = Math.cos(d * C));
    };
    D = (C) => (R(C), y.target - T.env * (T.A * T.sin + y.delta * T.cos)), w = (C) => (R(C), T.env * (T.sinC * T.sin + T.cosC * T.cos));
  } else if (p === 1) {
    D = (T) => y.target - Math.exp(-m * T) * (y.delta + (y.velocity + m * y.delta) * T);
    const d = { C: 0 };
    E = () => {
      d.C = y.velocity + m * y.delta;
    }, w = (T) => Math.exp(-m * T) * (m * d.C * T - y.velocity);
  } else {
    const d = m * Math.sqrt(p * p - 1), T = b - d, R = b + d, C = d < 1 || h ? 1 / 0 : 300 / d, U = (F, z) => Math.exp(z > C ? (b - F) * C - b * z : -F * z), B = { S: 0, F: 0 };
    E = () => {
      const F = (y.velocity + b * y.delta) / d;
      B.S = (y.delta + F) / 2, B.F = (y.delta - F) / 2;
    }, D = (F) => y.target - B.S * U(T, F) - B.F * U(R, F), w = (F) => T * B.S * U(T, F) + R * B.F * U(R, F);
  }
  E();
  const k = u && l || null, N = {
    calculatedDuration: k,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (d, T) => {
      y.target = d[d.length - 1], y.delta = y.target - d[0], y.velocity = f(T), n.restSpeed && n.restDelta || M(), N.calculatedDuration = k, r.done = !1, E();
    },
    velocity: (d) => /* @__PURE__ */ rt(w(d)),
    next: (d) => {
      const T = D(d);
      if (u)
        r.done = d >= l;
      else {
        const R = /* @__PURE__ */ rt(w(d));
        r.done = Math.abs(R) <= y.restSpeed && Math.abs(y.target - T) <= y.restDelta;
      }
      return r.value = r.done ? y.target : T, r;
    },
    toString: () => {
      const d = Math.min(nn(N), en), T = Ds((R) => N.next(d * R).value, d, 30);
      return d + "ms " + T;
    }
  };
  return N;
}
const ce = /* @__PURE__ */ Object.assign(wn, {
  applyToOptions: (e) => {
    const t = Rs(e, 100, wn);
    return e.ease = t.ease, e.duration = /* @__PURE__ */ rt(t.duration), e.type = "keyframes", e;
  }
});
function se({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: r = 500, modifyTarget: o, min: a, max: c, restDelta: l = 0.5, restSpeed: u }) {
  const h = e[0], f = {
    done: !1,
    value: h
  }, p = (d) => d < a || d > c, m = (d) => a === void 0 ? c : c === void 0 || Math.abs(a - d) < Math.abs(c - d) ? a : c;
  let b = n * t;
  const y = h + b, M = o ? o(y) : y;
  M !== y && (b = M - h);
  const D = (d) => -b * Math.exp(-d / s), w = (d) => {
    const T = D(d);
    f.done = Math.abs(T) <= l, f.value = f.done ? M : d ? M + T : h;
  };
  let E, k;
  const N = (d) => {
    p(f.value) && (E = d, k = ce({
      keyframes: [f.value, m(f.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -D(d) / s * 1e3,
      damping: i,
      stiffness: r,
      restDelta: l,
      restSpeed: u
    }));
  };
  return N(0), {
    calculatedDuration: null,
    next: (d) => {
      let T = !1;
      return !k && E === void 0 && (T = !0, w(d), N(d)), E !== void 0 && d >= E ? k.next(d - E) : (!T && w(d), f);
    }
  };
}
function ur(e, t, n) {
  const s = [], i = ct.mix || Je, r = e.length - 1;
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
function hr(e, t, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const r = e.length;
  if (r === 1)
    return () => t[0];
  if (r === 2 && t[0] === t[1])
    return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[r - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const a = ur(t, s, i), c = a.length, l = (u) => {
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
function fr(e, t) {
  return e.map((n) => n * t);
}
function dr(e, t) {
  return e.map(() => t || Xe).splice(0, e.length - 1);
}
function ft({ duration: e = 300, keyframes: t, times: n, ease: s = "easeInOut", mixer: i }) {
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
    const h = n && n.length === t.length ? n : Rt(t), f = h[c] * e, p = h[c + 1] * e, m = t[c], b = t[c + 1], y = Array.isArray(o) ? o[c] : o, M = (ct.mix || Je)(m, b), D = t.length - 2;
    return {
      calculatedDuration: e,
      next: (w) => (a.value = c && w < f ? M(0) : c < D && (w >= p || !e) ? typeof b == "number" ? b : M(1) : M(y(w >= p || !e ? 1 : w <= f ? 0 : (w - f) / (p - f))), a.done = w >= e, a)
    };
  }
  const l = fr(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === t.length ? n : Rt(t),
    e
  ), u = hr(l, t, {
    ease: Array.isArray(o) ? o : dr(t, o),
    mixer: r
  });
  return {
    calculatedDuration: e,
    next: (h) => (a.value = u(h), a.done = h >= e, a)
  };
}
const pr = 5;
function mr(e, t, n) {
  const s = Math.max(t - pr, 0);
  return /* @__PURE__ */ ps(n - e(s), t - s);
}
function Is(e, t, n = 0) {
  return t <= 0 ? n : e.velocity ? e.velocity(t) : mr((s) => e.next(s).value, t, e.next(t).value);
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
const gr = {
  decay: se,
  inertia: se,
  tween: ft,
  keyframes: ft,
  spring: ce
};
function Os(e) {
  typeof e.type == "string" && (e.type = gr[e.type]);
}
const yr = 40, sn = (e, t) => t - e > yr && !ct.useManualTiming ? t : e;
function vr(e, t) {
  return {
    kind: e,
    animation: t,
    timestamp: q.now(),
    frameTimestamp: ot.timestamp,
    frameIsProcessing: ot.isProcessing
  };
}
function Ns(e, t, n) {
  const s = globalThis.__MOTION_INSPECT__;
  if (s)
    try {
      s({
        ...vr("animation-start", e),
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
const Tr = (e) => e / 100, Ut = (e) => Math.round(e * 1e4) / 1e4;
class Pt extends le {
  constructor(t) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var i, r;
      const { motionValue: n } = this.options, s = q.now();
      n && n.updatedAt !== s && this.tick(n.updatedAt = s), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (r = (i = this.options).onStop) == null || r.call(i));
    }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause(), Ns(this, this.options);
  }
  initAnimation() {
    var h;
    const { options: t } = this;
    Os(t);
    const { type: n = ft, repeat: s = 0, repeatDelay: i = 0, repeatType: r, velocity: o = 0 } = t;
    let { keyframes: a } = t;
    const c = n || ft;
    this.mixKeyframes = void 0, c !== ft && typeof a[0] != "number" && (this.mixKeyframes = Be(Tr, ((h = t.mixer) == null ? void 0 : h.call(t, a[0], a[1])) || Je(a[0], a[1])), a = [0, 100]);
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
    const p = this.generate(this.currentTime, f);
    let { done: m } = p;
    f || (m = this.playbackSpeed >= 0 ? r < 1 / 0 ? this.currentTime >= i : m : this.currentTime <= 0);
    const b = this.holdTime === null && (this.state === "finished" || this.state === "running" && m);
    return b && c !== se && (p.value = Wt(a, this.options, u, this.speed)), l && l(p.value), b && this.finish(), p;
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
    let f = t, p = s;
    if (l) {
      const b = Math.min(t, i) / a;
      let y = Math.floor(b), M = b % 1;
      !M && b >= 1 && (M = 1), M === 1 && y--, y = Math.min(y, l + 1), !!(y % 2) && (u === "reverse" ? (M = 1 - M, h && (M -= h / a)) : u === "mirror" && (p = o)), f = Tt(0, 1, M) * a;
    }
    let m;
    return n ? (this.delayState.value = c[0], m = this.delayState) : m = p.next(f), r && !n && (m.value = r(m.value)), m;
  }
  get duration() {
    return /* @__PURE__ */ Q(this.calculatedDuration);
  }
  get iterationDuration() {
    return this.duration + /* @__PURE__ */ Q(this.options.delay ?? 0);
  }
  get time() {
    return /* @__PURE__ */ Q(this.currentTime);
  }
  set time(t) {
    this.state === "finished" && this.updateFinished(), t = /* @__PURE__ */ rt(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = t, this.tick(t));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    return Is(this.generator, this.currentTime, this.options.velocity);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    n && this.driver && this.updateTime(q.now()), this.playbackSpeed = t, n && this.driver && (this.time = /* @__PURE__ */ Q(this.currentTime));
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
    this.state = "paused", this.updateTime(q.now()), this.holdTime = this.currentTime;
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
const br = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Ar(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [s] = n.match($e) || [];
  if (!s)
    return e;
  const i = n.replace(s, "");
  let r = br.has(t) ? 1 : 0;
  return s !== n && (r *= 100), t + "(" + r + i + ")";
}
const xr = /\b([a-z-]*)\(.*?\)/gu, De = {
  ...ht,
  getAnimatableNone: (e) => {
    const t = e.match(xr);
    return t ? t.map(Ar).join(" ") : e;
  }
}, Re = {
  ...ht,
  getAnimatableNone: (e) => {
    const t = ht.parse(e);
    return ht.createTransformer(e)(t.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, En = {
  ...Vt,
  transform: Math.round
}, _s = {
  rotate: at,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: at,
  rotateX: at,
  rotateY: at,
  rotateZ: at,
  scale: Zt,
  scaleX: Zt,
  scaleY: Zt,
  scaleZ: Zt,
  skew: at,
  skewX: at,
  skewY: at,
  distance: S,
  translateX: S,
  translateY: S,
  translateZ: S,
  x: S,
  y: S,
  z: S,
  perspective: S,
  transformPerspective: S,
  opacity: Kt,
  originX: yn,
  originY: yn,
  originZ: S
}, yt = {
  // Border props
  borderWidth: S,
  borderTopWidth: S,
  borderRightWidth: S,
  borderBottomWidth: S,
  borderLeftWidth: S,
  borderRadius: S,
  borderTopLeftRadius: S,
  borderTopRightRadius: S,
  borderBottomRightRadius: S,
  borderBottomLeftRadius: S,
  // Positioning props
  width: S,
  maxWidth: S,
  height: S,
  maxHeight: S,
  top: S,
  right: S,
  bottom: S,
  left: S,
  inset: S,
  insetBlock: S,
  insetBlockStart: S,
  insetBlockEnd: S,
  insetInline: S,
  insetInlineStart: S,
  insetInlineEnd: S,
  // Spacing props
  padding: S,
  paddingTop: S,
  paddingRight: S,
  paddingBottom: S,
  paddingLeft: S,
  paddingBlock: S,
  paddingBlockStart: S,
  paddingBlockEnd: S,
  paddingInline: S,
  paddingInlineStart: S,
  paddingInlineEnd: S,
  margin: S,
  marginTop: S,
  marginRight: S,
  marginBottom: S,
  marginLeft: S,
  marginBlock: S,
  marginBlockStart: S,
  marginBlockEnd: S,
  marginInline: S,
  marginInlineStart: S,
  marginInlineEnd: S,
  // Typography
  fontSize: S,
  // Misc
  backgroundPositionX: S,
  backgroundPositionY: S,
  ..._s,
  zIndex: En,
  // SVG
  fillOpacity: Kt,
  strokeOpacity: Kt,
  numOctaves: En
}, Sr = {
  ...yt,
  // Color props
  color: Z,
  backgroundColor: Z,
  outlineColor: Z,
  fill: Z,
  stroke: Z,
  // Border props
  borderColor: Z,
  borderTopColor: Z,
  borderRightColor: Z,
  borderBottomColor: Z,
  borderLeftColor: Z,
  filter: De,
  WebkitFilter: De,
  mask: Re,
  WebkitMask: Re
}, Mr = (e) => Sr[e], wr = /* @__PURE__ */ new Set([De, Re]);
let Dn, Rn, ye;
function Ls(e, t) {
  if (e === Dn && t === Rn)
    return ye;
  let n = Mr(e);
  return wr.has(n) || (n = ht), ye = n.getAnimatableNone ? n.getAnimatableNone(t) : void 0, Dn = e, Rn = t, ye;
}
function Er(e) {
  for (let t = 1; t < e.length; t++)
    e[t] ?? (e[t] = e[t - 1]);
}
const gt = (e) => e * 180 / Math.PI, Pe = (e) => {
  const t = gt(Math.atan2(e[1], e[0]));
  return Fe(t);
}, Dr = {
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
}, Fe = (e) => (e = e % 360, e < 0 && (e += 360), e), Pn = Pe, Fn = (e) => Math.hypot(e[0], e[1]), Vn = (e) => Math.hypot(e[4], e[5]), Rr = {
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
function kn(e) {
  return e.includes("scale") ? 1 : 0;
}
function rn(e, t) {
  if (!e || e === "none")
    return kn(t);
  const n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
  if (!n)
    return kn(t);
  const s = (n[1] ? Rr : Dr)[t], i = n[2].split(",").map((r) => parseFloat(r));
  return typeof s == "function" ? s(i) : i[s];
}
const Pr = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return rn(n, t);
}, lt = [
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
], Ft = /* @__PURE__ */ new Set([...lt, "pathRotation"]), Cn = (e) => e === Vt || e === S, Fr = /* @__PURE__ */ new Set(["x", "y", "z"]), Vr = /* @__PURE__ */ lt.filter((e) => !Fr.has(e));
function kr(e) {
  const t = [];
  return Vr.forEach((n) => {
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
let Ve = !1, ke = !1, Ce = !1;
function Ks() {
  if (ke) {
    const e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    vt.forEach((i) => {
      i.needsMeasurement && (e.push(i), t.add(i.element), Cr.has(i.name) && n.add(i.element));
    });
    const s = /* @__PURE__ */ new Map();
    n.forEach((i) => {
      const r = kr(i);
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
  ke = !1, Ve = !1, vt.forEach((e) => e.complete(Ce)), vt.clear();
}
function Bs() {
  vt.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (ke = !0);
  });
}
function Ir() {
  Ce = !0, Bs(), Ks(), Ce = !1;
}
function Or(e, t, n) {
  if (typeof e == "string") {
    if (fs(e) || ds(e))
      return parseFloat(e);
    if (!ht.test(e) && ht.test(n))
      return Ls(t, n);
  }
  return e ?? void 0;
}
class Ws {
  constructor(t, n, s, i, r, o = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = s, this.motionValue = i, this.element = r, this.isAsync = o;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (vt.add(this), Ve || (Ve = !0, tt.read(Bs), tt.resolveKeyframes(Ks))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: s, motionValue: i } = this;
    if (t[0] === null) {
      const r = i == null ? void 0 : i.get(), o = t[t.length - 1];
      if (r !== void 0)
        t[0] = r;
      else if (s && n) {
        const a = Or(s.readValue(n, o), n, o);
        a !== void 0 && (t[0] = a);
      }
      t[0] === void 0 && (t[0] = o), i && r === void 0 && i.set(t[0]);
    }
    Er(t);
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
const jt = (e) => e.startsWith("--");
function Us(e, t, n) {
  jt(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
const Nr = {};
function Gs(e, t) {
  const n = /* @__PURE__ */ fi(e);
  return () => Nr[t] ?? n();
}
const _r = /* @__PURE__ */ Gs(() => window.ScrollTimeline !== void 0, "scrollTimeline"), on = /* @__PURE__ */ Gs(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), St = ([e, t, n, s]) => `cubic-bezier(${e}, ${t}, ${n}, ${s})`, Ie = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ St([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ St([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ St([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ St([0.33, 1.53, 0.69, 0.99])
};
function Xs(e, t) {
  if (e)
    return typeof e == "function" ? on() ? Ds(e, t) : "ease-out" : /* @__PURE__ */ ze(e) ? St(e) : Array.isArray(e) ? e.map((n) => Xs(n, t) || Ie.easeOut) : Ie[e];
}
function Lr(e, t, n, { delay: s = 0, duration: i = 300, repeat: r = 0, repeatType: o = "loop", ease: a = "easeOut", times: c } = {}, l = void 0) {
  const u = {
    [t]: n
  };
  c && (u.offset = c);
  const h = Xs(a, i);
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
function Kr({ type: e, ...t }) {
  return an(e) && on() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class Br extends le {
  constructor(t) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t)
      return;
    const { element: n, name: s, keyframes: i, pseudoElement: r, allowFlatten: o = !1, finalKeyframe: a, onComplete: c } = t;
    this.isPseudoElement = !!r, this.allowFlatten = o, this.options = t;
    const l = Kr(t);
    this.animation = Lr(n, s, i, l, r), l.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
      var u;
      if (this.animation.onfinish = null, this.finishedTime = this.time, !r) {
        const h = Wt(i, this.options, a, this.speed);
        (u = this.updateMotionValue) == null || u.call(this, h), Us(n, s, h), this.animation.cancel();
      }
      c == null || c(), this.notifyFinished();
    }, Ns(this, t, l);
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
    return /* @__PURE__ */ Q(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Q(t);
  }
  get time() {
    return /* @__PURE__ */ Q(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    const n = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ rt(t), n && (this.animation.pause(), this.updateFinished());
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
    return this.allowFlatten && ((i = this.animation.effect) == null || i.updateTiming({ easing: "linear" })), this.animation.onfinish = this.onFinish = null, t && _r() ? (this.animation.timeline = t, n == null || n(this.animation), Xt) : s(this);
  }
}
const Ys = {
  anticipate: vs,
  backInOut: ys,
  circInOut: Ts
};
function Wr(e) {
  return e in Ys;
}
function Ur(e) {
  typeof e.ease == "string" && Wr(e.ease) && (e.ease = Ys[e.ease]);
}
const ie = 10;
class Gr extends Br {
  constructor(t) {
    Ur(t), Os(t), super(t), t.startTime !== void 0 && t.autoplay !== !1 && (this.startTime = t.startTime), this.options = t;
  }
  /**
   * The animation's time now, in ms. Wall-clock rather than WAAPI's
   * currentTime while running, as under CPU load currentTime may not
   * reflect the actual elapsed time, causing incorrect sampling and
   * visual jumps.
   */
  elapsed() {
    return this.state === "running" ? (q.now() - this.startTime) * this.speed : this.time * 1e3;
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
    s && i && Us(s, i, c), n.setWithVelocity(this.sample(o - a * Math.sign(r)), c, a / Math.abs(r || 1));
  }
}
const _n = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(ht.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function Xr(e) {
  const t = e[0];
  if (e.length === 1)
    return !0;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t)
      return !0;
}
function Yr(e, t, n, s) {
  const i = e[0];
  if (i === null)
    return !1;
  if (t === "display" || t === "visibility")
    return !0;
  const r = e[e.length - 1], o = _n(i, t), a = _n(r, t);
  return !o || !a ? !1 : Xr(e) || (n === "spring" || an(n)) && s;
}
function Oe(e) {
  e.duration = 0, e.type = "keyframes";
}
const Ln = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
]), zr = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function jr(e) {
  for (let t = 0; t < e.length; t++)
    if (typeof e[t] == "string" && zr.test(e[t]))
      return !0;
  return !1;
}
const zs = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, s) => s && e(t[s - 1], n)), Kn = /* @__PURE__ */ new Set([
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
]), js = () => !ct.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function $r(e) {
  var h;
  const { motionValue: t, name: n, repeatDelay: s, repeatType: i, damping: r, type: o, keyframes: a } = e;
  if (!n || !(Ln.has(n) || Kn.has(n)))
    return !1;
  const c = (h = t == null ? void 0 : t.owner) == null ? void 0 : h.current;
  if (!(c instanceof HTMLElement) && !(c instanceof SVGElement))
    return !1;
  const { onUpdate: l, transformTemplate: u } = t.owner.getProps();
  return js() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Ln.has(n) || Kn.has(n) && jr(a)) && (n !== "transform" || !u) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !l && !s && i !== "mirror" && r !== 0 && o !== "inertia" && !zs(e);
}
const Gt = (e, t) => t && typeof e == "number" ? t.transform(e) : e, qr = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
};
lt.length;
const Bn = {}, Ne = (e, t, n = Gt(t, _s[e])) => (Bn[e] || (Bn[e] = (qr[e] || e) + "(")) + n + ")", _e = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === (e.startsWith("scale") ? 1 : 0), re = /* @__PURE__ */ new WeakMap(), Zr = 200, $s = 1e-3, Hr = 0.1, Jr = 1e-3, Qr = 100, Wn = 100, to = /* @__PURE__ */ new Set(["linear", "easeIn", "easeOut", "easeInOut"]), eo = (e) => to.has(e), Un = /* @__PURE__ */ new WeakMap(), no = (e, t) => {
  let n = Un.get(e);
  return (n == null ? void 0 : n[0]) !== t && (n = [
    t,
    "linear(" + Rt(Array(t + 1)).map((s) => Ut(e(s)) + " " + Ut(s * 100) + "%") + ")"
  ], Un.set(e, n)), n[1];
}, Gn = (e, t) => Math.min(Zr, Math.max(2, Math.ceil((t - e) / ie))), Nt = (e, t) => Math.abs(e - t) <= $s, Te = (e, t) => e - t, Xn = (e, t, n) => Rt(Array(n + 1)).map((s) => bt(e, t, s)), ee = (e) => e.motionValue.owner, oe = (e) => re.get(e), Yn = ({ state: e }) => e === "idle" || e === "finished", Mt = (e, t) => {
  var n;
  return e.latestValues ? e.latestValues[t] : (n = e.getValue(t)) == null ? void 0 : n.get();
}, so = ({ name: e, motionValue: t }) => {
  var n;
  return e && lt.includes(e) && ((n = t == null ? void 0 : t.owner) == null ? void 0 : n.current) instanceof HTMLElement && js() && on();
};
function io(e) {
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
    !zs(e)
  );
}
class ro {
  constructor(t, n, s, i) {
    this.element = t, this.update = n, this.makeDriver = s, this.animation = i;
  }
  get js() {
    return this.driver || (this.driver = this.makeDriver(this.update));
  }
  now() {
    return this.driver || this.makeDriver !== tn ? this.js.now() : ot.isProcessing ? ot.timestamp : q.now();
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
class oo extends Pt {
  constructor(t) {
    const n = ee(t).current, { driver: s = tn } = t;
    let i;
    const r = io(t);
    t.driver = (c) => new ro(n, c, s, i), super(t), i = this;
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
    return this.isAccelerated() ? this.sampleAt(q.now()) : void 0;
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
    if (s || n !== ft || this.holdTime !== null)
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
      const l = /* @__PURE__ */ ze(o) ? St(o) : eo(o) ? Ie[o] : xe(o);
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
    const { startTime: s, speed: i, resolvedDuration: r, options: o } = this, { delay: a = 0, repeat: c = 0, repeatDelay: l = 0, repeatType: u, type: h } = o, f = (h || ft) === ft ? this.offsets() : [0, 1], p = s + a / i, m = [];
    if (this.holdTime !== null || !(r > 0))
      return m;
    for (let b = Math.max(0, Math.floor((t - p) * i / r)); b <= c; b++) {
      const y = p + b * r / i;
      if (y > n)
        break;
      for (const M of f) {
        const D = y + (b % 2 && u && u !== "loop" ? 1 - M : M) * (r - l) / i;
        D > t && D < n && m.push(D);
      }
    }
    return m;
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
    const t = q.now(), n = this.sampleAt(t, !0);
    this.options.motionValue.setWithVelocity(this.holdTime === null ? this.sampleAt(t - ie, !0) : n, n, ie);
  }
  play() {
    this.isStopped || ((this.group || co(ee(this.options))).tracks.add(this), super.play());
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
    t && !t.isJS && this.tick(q.now());
  }
  /**
   * Without a tick to rebase it, a held time still includes the delay,
   * so take it off here, as a JS animation does on its next tick.
   */
  get time() {
    return this.isAccelerated() ? /* @__PURE__ */ Q(Tt(0, this.totalDuration, this.at(q.now()) - (this.options.delay || 0))) : super.time;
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
const ao = (e) => {
  It || queueMicrotask(() => {
    const t = It;
    It = void 0, t.forEach((n) => n());
  }), (It || (It = [])).push(e);
};
function co(e) {
  const t = e.current, n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  let i = {}, r = [], o = /* @__PURE__ */ new Map(), a = [], c = !1, l = !1, u = !1, h = !1, f = -1 / 0, p, m = 1 / 0, b;
  const y = (v) => {
    for (const g of n)
      if (g.name === v)
        return !0;
  }, M = (v, g) => {
    const x = {};
    for (const A of v === void 0 ? lt : r) {
      const P = s.get(A), I = v === void 0 ? Mt(e, A) : P ? P.sampleAt(g > v && !P.timing()[1] ? g : v) : i[A];
      I !== void 0 && (x[A] = I);
    }
    return x;
  }, D = (v, g) => {
    let x = "";
    for (const A in v) {
      const P = v[A];
      (!g || !_e(A, P)) && (x += Ne(A, P) + " ");
    }
    return (g ? x.trim() : x) || "none";
  }, w = (v, g) => D(M(v, g)), E = (v = M()) => {
    t.style.transform = D(v, !0);
  }, k = (v) => {
    v.onfinish = v.oncancel = null, v.cancel();
  }, N = (v = !0) => {
    clearTimeout(p), m = 1 / 0, b = void 0, v && E(), a.forEach(({ animation: g }) => k(g)), a = [];
  }, d = (v, g) => new Animation(new KeyframeEffect(t, v, g)), T = (v, g, x = 1 / 0) => {
    const A = { animation: v, offset: g, end: x };
    v.startTime = q.now() + g, x < 1 / 0 && (v.onfinish = () => {
      A.isDone = !0, a.some((P) => P.end === 1 / 0) && (k(v), a = a.filter((P) => P !== A)), W.schedule(!1);
    }), v.oncancel = () => a.includes(A) && W.demote(), a.push(A);
  }, R = (v, g, x) => {
    const A = (I, _) => Math.abs(v(_) - v(I)), P = A(g, x);
    for (; x - g > 0.01; ) {
      const I = (g + x) / 2;
      A(g, I) > A(I, x) ? x = I : g = I;
    }
    return A(g, x) > P / 2 ? [g, x] : [];
  }, C = (v, g, x, A) => {
    const P = Gn(g, x);
    if (A.length * 4 > P)
      return;
    let I;
    for (const V of v) {
      const L = V.numberAt(g), X = (V.numberAt((g + x) / 2) - L) / (V.numberAt(x) - L);
      if (X === X) {
        if (I === void 0)
          I = X;
        else if (!Nt(X, I))
          return;
      }
    }
    const _ = Xn(g, x, P).concat(A).sort(Te), G = (V) => /* @__PURE__ */ Lt(g, x, V);
    let O, K;
    for (const V of v) {
      const L = V.numberAt(g), X = _.map((J) => V.numberAt(J) - L), et = X[X.length - 1], H = X.some((J) => Math.abs(J) * $s > Math.abs(et)) ? 0 : et, pt = X.map((J) => H ? J / H : J);
      if (H && !O)
        O = pt, K = (J) => (V.numberAt(J) - L) / H;
      else if (pt.some((J, qt) => !Nt(J, H && O[qt])))
        return;
    }
    if (!O || O.every((V, L) => Nt(V, G(_[L]))))
      return "linear";
    const $ = [], Y = (V, L = K(V)) => $.push(Ut(L) + " " + Ut(G(V) * 100) + "%");
    return O.forEach((V, L) => {
      L && Math.abs(V - O[L - 1]) > 0.2 && R(K, _[L - 1], _[L]).forEach((X) => Y(X)), Y(_[L], V);
    }), "linear(" + $ + ")";
  }, U = (v, g, x, A) => {
    const P = [g], I = [];
    let _ = x, G = g;
    for (const V of v) {
      const L = V.tween();
      if ((L == null ? void 0 : L[2]) !== "linear") {
        const [X, et] = V.timing(), [H, pt] = L || [g, et ? x : X];
        _ = Math.min(_, H), G = Math.max(G, pt), I.push(V);
      }
    }
    _ = Math.max(g, _), G = Math.min(x, G);
    const O = (V, L) => I.every((X) => !(Math.abs(X.numberAt((V + L) / 2) - (X.numberAt(V) + X.numberAt(L)) / 2) > (X.name.startsWith("scale") ? Jr : Hr))), K = (V, L, X) => {
      if (L - V < 1 || O(V, L))
        P.push(L);
      else if (X < 4)
        K(V, (V + L) / 2, X + 1), K((V + L) / 2, L, X + 1);
      else {
        for (const et of v)
          P.push(...R((H) => et.numberAt(H), V, L));
        P.push(L);
      }
    }, $ = G > _ ? Xn(_, G, Math.ceil((G - _) / 100)) : [];
    $.push(x);
    for (const V of A)
      $.push(V, Math.min(V + 0.01, x));
    let Y = g;
    for (const V of $.sort(Te))
      V > Y && K(Y, V, 0), Y = V;
    return P.sort(Te);
  }, B = (v) => {
    let g;
    for (const x of v) {
      const A = x.tween();
      if (!A || g && (Math.abs(A[0] - g[0]) > 1 || Math.abs(A[1] - g[1]) > 1))
        return;
      g = [
        A[0],
        A[1],
        !g || A[2] === g[2] ? A[2] : void 0
      ];
    }
    return g;
  }, F = (v, g, x, A, P = { fill: "both" }, I) => {
    const _ = A ? [] : v.flatMap((Y) => Y.boundaries(g, x)), G = A || C(v, g, x, _), O = G ? [g, x] : U(v, g, x, _), K = O.map((Y) => w(Y, I));
    let $ = { transform: K };
    return G || ($.offset = O.map((Y) => /* @__PURE__ */ Lt(g, x, Y))), K.every((Y) => Y === K[0]) && (E(M(g, I)), $ = null), d($, {
      ...P,
      duration: x - g,
      easing: G || "linear"
    });
  }, z = (v) => {
    const g = q.now() + v;
    g < m && (clearTimeout(p), m = g, p = setTimeout(() => {
      m = 1 / 0, W.schedule(!1);
    }, v));
  }, dt = (v) => {
    let g = v, x = 0, A = 0;
    const P = [], I = [], _ = /* @__PURE__ */ new Set();
    s.clear(), o = /* @__PURE__ */ new Map();
    for (const O of n) {
      s.set(O.name, O);
      const [K, $] = O.timing(), Y = K === 1 / 0;
      if (o.set(O, [O.at(v), O.speed, Y]), !Y) {
        if (O.speed < 0)
          return;
        if ($) {
          if (x) {
            const V = (K - A) / $;
            if (Math.abs($ - x) > 1 || Math.abs(V - Math.round(V)) * x > 1)
              return;
          } else
            x = $, A = K;
          I.push(O);
        } else
          _.add(K);
        P.push(O), g = Math.max(g, K);
      }
    }
    i = {}, r = lt.filter((O) => {
      if (s.has(O))
        return !0;
      const K = i[O] = Mt(e, O);
      return K !== void 0 && !_e(O, K);
    }), N(!1);
    const G = !x && B(P);
    try {
      if (g > v) {
        let O;
        if (G && G[1] > v) {
          const [K, $, Y] = G;
          if (K - v > Wn)
            return P.forEach((V) => V.sync()), z(b = K - v - Wn), !0;
          O = typeof Y == "string" ? Y : Y ? no(Y, Gn(K, $)) : C(P, K, $, []), O && T(F(P, K, $, O, {
            fill: "both",
            endDelay: g - $
          }), K - v, g - K);
        }
        O || T(F(P, v, g), 0, g - v), _.forEach((K) => K < g - 1 && T(d(null, { duration: K - v }), 0, K - v));
      }
      if (x) {
        const O = A + Math.floor((g - A) / x) * x;
        T(F(I, O, O + x, void 0, {
          iterations: 1 / 0,
          iterationStart: (g - O) / x,
          /**
           * It must not fill backwards over the finite part
           * that runs before it.
           */
          fill: "forwards"
        }, g), g - v);
      }
    } catch {
      return;
    }
    return a.length || N(), !0;
  }, nt = (v, g) => {
    let x, A = 0;
    for (const P of n) {
      const I = o.get(P);
      if (!I)
        return !1;
      const [_, G, O] = I, K = P.at(v), $ = P.timing()[0] === 1 / 0;
      if (O) {
        if ($ && (K === _ || !a.length))
          continue;
        return !1;
      }
      const Y = (K - _) / G, V = $ ? 0 : P.speed / G;
      if (x === void 0)
        x = Y, A = V;
      else if (Math.abs(Y - x) > 1 || V !== A)
        return !1;
    }
    if (x === void 0)
      return !0;
    if (!a.length) {
      if (b === void 0 || g && A)
        return !1;
      if (A) {
        const P = (b - x) / A;
        if (P < 1)
          return !1;
        z(P);
      }
      return !0;
    }
    for (const { offset: P, end: I, isDone: _ } of a) {
      const G = x - P;
      if (I < 1 / 0 && (_ ? G < I - 1 : G < 0 && (g || P <= 0) || G >= I))
        return !1;
    }
    for (const { animation: P, offset: I, isDone: _ } of a) {
      if (_)
        continue;
      const G = x - I;
      A && P.updatePlaybackRate && P.playState === "running" && Math.abs(Number(P.currentTime) - G) < 20 ? P.playbackRate !== A && P.updatePlaybackRate(A) : A ? (P.playbackRate !== A && (P.playbackRate = A), P.startTime = v - G / A) : (P.startTime = null, P.currentTime = G);
    }
    return !0;
  }, j = () => n.size ? !1 : (u = !0, oe(t) === W && re.delete(t), W.isJS || N(), !0), st = () => {
    const v = q.now();
    if (W.isJS || (W.isFinishing = !0, n.forEach((A) => {
      const [P, I] = A.timing();
      A.state === "running" && A.speed > 0 && !I && P <= v + 1 && (A.complete(), i[A.name] = Mt(e, A.name), o.has(A) || (c = !0));
    }), W.isFinishing = !1), l = !1, u || (n.forEach((A) => Yn(A) && n.delete(A)), j()))
      return;
    for (const A of n)
      if (!A.canAccelerate)
        return W.demote(!0);
    W.isJS && (W.isJS = !1, c = !0, n.forEach((A) => A.stopJS()));
    const g = c, x = h;
    if (c = h = !1, g || !nt(v, x)) {
      if (x) {
        if (v - f < Qr)
          return W.demote();
        f = v;
      }
      if (!dt(v))
        return W.demote();
    } else if (b !== void 0 && !x)
      return;
    n.forEach((A) => A.timing()[0] === 1 / 0 && A.sync());
  }, W = {
    tracks: n,
    isJS: !1,
    isFinishing: !1,
    schedule(v, g) {
      u || (c || (c = v), h || (h = !!g), l || (l = !0, ot.isProcessing ? tt.render(st, !1, !0) : ao(st)));
    },
    /**
     * End the group now, rather than when it next builds, so the
     * element's transform is the caller's again as soon as its last
     * animation is stopped.
     */
    release(v) {
      Yn(v) && n.delete(v), j() || W.schedule(!0);
    },
    /**
     * An outside write. Rebuild once, but if it keeps happening, move
     * to the main thread.
     */
    check() {
      if (!W.isJS) {
        for (const v in i)
          if (Mt(e, v) !== i[v] && !y(v))
            return W.schedule(!0, !0);
      }
    },
    demote(v) {
      if (!(W.isJS || u))
        return n.forEach((g) => {
          g.isAccelerated() && g.sync(), v || (g.canAccelerate = !1);
        }), W.isJS = !0, o = /* @__PURE__ */ new Map(), N(), n.forEach((g) => {
          var x;
          return g.state === "running" && ((x = g.js) == null ? void 0 : x.start());
        }), !0;
    }
  };
  return re.set(t, W), W;
}
class lo extends le {
  constructor(t) {
    var c;
    super(), this.stop = () => {
      var l, u;
      this._animation && (this._animation.stop(), (l = this.stopTimeline) == null || l.call(this)), (u = this.keyframeResolver) == null || u.cancel();
    }, this.createdAt = q.now();
    const { keyframes: n, name: s, motionValue: i, element: r } = t, o = t;
    o.autoplay ?? (o.autoplay = !0), o.delay ?? (o.delay = 0), o.type ?? (o.type = "keyframes"), o.repeat ?? (o.repeat = 0), o.repeatDelay ?? (o.repeatDelay = 0), o.repeatType ?? (o.repeatType = "loop");
    const a = (r == null ? void 0 : r.KeyframeResolver) || Ws;
    this.keyframeResolver = new a(n, (l, u, h) => this.onKeyframesResolved(l, u, o, !h), s, i, r), (c = this.keyframeResolver) == null || c.scheduleResolve();
  }
  onKeyframesResolved(t, n, s, i) {
    var y, M;
    this.keyframeResolver = void 0;
    const { name: r, type: o, velocity: a, delay: c, isHandoff: l, onUpdate: u } = s;
    this.resolvedAt = q.now();
    const h = Yr(t, r, o, a);
    h || ((ct.instantAnimations || !c) && (u == null || u(Wt(t, s, n))), t[0] = t[t.length - 1], Oe(s), s.repeat = 0);
    const { onComplete: f } = s;
    s.finalKeyframe = n, s.keyframes = t, s.onComplete = () => {
      f == null || f(), this.notifyFinished();
    };
    const p = h && !l && $r(s), m = !p && so(s);
    i && (p || m || this.resolvedAt !== this.createdAt) && (s.startTime ?? (s.startTime = sn(this.createdAt, this.resolvedAt)));
    let b;
    if (p) {
      s.element = (M = (y = s.motionValue) == null ? void 0 : y.owner) == null ? void 0 : M.current;
      try {
        b = new Gr(s);
      } catch {
        b = new Pt(s);
      }
    } else m ? b = new oo(s) : b = new Pt(s);
    this.pendingTimeline && (this.stopTimeline = b.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = b;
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
    return this._animation || ((t = this.keyframeResolver) == null || t.resume(), Ir()), this._animation;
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
class uo {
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
    return jn(this.animations, "duration");
  }
  get iterationDuration() {
    return jn(this.animations, "iterationDuration");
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
function jn(e, t) {
  let n = 0;
  for (let s = 0; s < e.length; s++) {
    const i = e[s][t];
    i !== null && i > n && (n = i);
  }
  return n;
}
class $n extends uo {
  then(t, n) {
    return this.finished.finally(t).then(() => {
    });
  }
}
const qn = 30, ho = (e) => !isNaN(parseFloat(e));
class _t {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(t, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      const i = q.now();
      if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && (this.dirty(), this.dependents))
        for (const r of this.dependents)
          r.dirty();
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = q.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = ho(this.current));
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
    tt.read(() => {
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
    n && (this.updatedAt = q.now(), this.stop()), this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, (s = this.stopPassiveEffect) == null || s.call(this);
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
    const t = q.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > qn)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, qn);
    return /* @__PURE__ */ ps(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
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
function kt(e, t) {
  return new _t(e, t);
}
function fo(e, t) {
  if (e != null && e.inherit && t) {
    const { inherit: n, ...s } = e;
    return { ...t, ...s };
  }
  return e;
}
function po(e, t) {
  const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
  return n !== e ? fo(n, e) : n;
}
const mo = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, go = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), yo = {
  type: "keyframes",
  duration: 0.8
}, vo = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, To = (e, { keyframes: t }) => t.length > 2 ? yo : Ft.has(e) ? e.startsWith("scale") ? go(t[1]) : mo : vo, bo = /* @__PURE__ */ new Set([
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
function Ao(e) {
  for (const t in e)
    if (!bo.has(t))
      return !0;
  return !1;
}
const qs = (e, t, n, s = {}, i, r) => (o) => {
  const a = po(s, e) || {}, c = a.delay || s.delay || 0;
  let { elapsed: l = 0 } = s;
  l = l - /* @__PURE__ */ rt(c);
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
  Ao(a) || Object.assign(u, To(e, u)), u.duration && (u.duration = /* @__PURE__ */ rt(u.duration)), u.repeatDelay && (u.repeatDelay = /* @__PURE__ */ rt(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
  let h = !1;
  if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Oe(u), u.delay === 0 && (h = !0)), (ct.instantAnimations || ct.skipAnimations || i != null && i.shouldSkipAnimations || a.skipAnimations) && (h = !0, Oe(u), u.delay = 0), u.allowFlatten = !a.type && !a.ease, h && t.get() !== void 0) {
    const f = Wt(u.keyframes, a);
    if (f !== void 0) {
      tt.update(() => {
        u.onUpdate(f), u.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new Pt(u) : new lo(u);
}, xo = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function So(e) {
  const t = xo.exec(e);
  if (!t)
    return [,];
  const [, n, s, i] = t;
  return [`--${n ?? s}`, i];
}
function Zs(e, t, n = 1) {
  const [s, i] = So(e);
  if (!s)
    return;
  const r = window.getComputedStyle(t).getPropertyValue(s);
  if (r) {
    const o = r.trim();
    return fs(o) ? parseFloat(o) : o;
  }
  return je(i) ? Zs(i, t, n + 1) : i;
}
const Hs = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...lt
]), $t = (e) => !!(e && e.getVelocity), Mo = {
  test: (e) => e === "auto",
  parse: (e) => e
}, wo = (e) => (t) => t.test(e), Eo = [Vt, S, Et, at, Ri, Di, Mo], Zn = (e) => Eo.find(wo(e));
function Do(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || ds(e) : !0;
}
const Ro = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Po(e, t, n) {
  let s = 0, i;
  for (; s < e.length && !i; ) {
    const r = e[s];
    typeof r == "string" && !Ro.has(r) && Ii(r) && (i = e[s]), s++;
  }
  if (i && n)
    for (const r of t)
      e[r] !== i && (e[r] = Ls(n, i));
}
class Fo extends Ws {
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
      if (typeof h == "string" && (h = h.trim(), je(h))) {
        const f = Zs(h, n.current);
        f !== void 0 && (t[u] = f), u === t.length - 1 && (this.finalKeyframe = h);
      }
    }
    if (this.resolveNoneKeyframes(), !Hs.has(s) || t.length !== 2)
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
      if (Cn(o) && Cn(a))
        for (let u = 0; u < t.length; u++) {
          const h = t[u];
          typeof h == "string" && (t[u] = parseFloat(h));
        }
      else ve[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, s = [];
    for (let i = 0; i < t.length; i++)
      (t[i] === null || Do(t[i])) && s.push(i);
    s.length && Po(t, s, n);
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
function Vo(e) {
  Js(e), cn.unshift(e);
}
function Js(e) {
  ae(cn, e);
}
function ko(e) {
  return cn.find((t) => t.test(e));
}
function Qs(e, t, n = {}, s) {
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
      tt.update(() => h.set(u));
      continue;
    }
    h.run(qs(l, h, u, a && Hs.has(l) ? { type: !1 } : n, s)), h.animation && i.push(h.animation);
  }
  const { transitionEnd: c } = t;
  if (c) {
    const l = () => tt.update(() => {
      for (const u in c)
        e(u).set(c[u]);
    });
    i.length ? Promise.all(i).then(l) : l();
  }
  return i;
}
function ti(e, t, n, s, i) {
  let r, o = !1;
  const a = Qs((c) => {
    let l = (r == null ? void 0 : r[c]) ?? e.get(t, c);
    if (!l) {
      let u;
      if (!i) {
        const h = n[c];
        u = Co(h) ?? e.read(t, c, h);
      }
      l = kt(u, { owner: i }), o ? e(t, { [c]: l }) : (r || (r = {}))[c] = l;
    }
    return l;
  }, n, s, i);
  return o = !0, r && e(t, r), a;
}
function Co(e) {
  const t = Array.isArray(e) ? e[0] : void 0;
  return t === null ? void 0 : t;
}
function ei(e) {
  return Ke(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
function ln(e) {
  return Ke(e) && "ownerSVGElement" in e;
}
const it = {};
function Io(e) {
  var t;
  return (t = it.current) == null || t.add(e), e;
}
const Oo = (e) => it.current ? it.current.bind(e) : e;
function ni(e, t, n) {
  var s;
  if (e == null)
    return [];
  if (e instanceof EventTarget)
    return [e];
  if (typeof e == "string") {
    const i = t ? t.current : ((s = it.current) == null ? void 0 : s.root) || document, r = (n == null ? void 0 : n[e]) ?? i.querySelectorAll(e);
    return r ? Array.from(r) : [];
  }
  return Array.from(e).filter((i) => i != null);
}
class No {
  /**
   * @param step - The frameloop step renders are scheduled in. Defaults
   * to `frame.render`. Effects that feed a render loop running in
   * `frame.render` (GPU scenes) should write in `frame.preRender`.
   */
  constructor(t = tt.render) {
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
    const a = s.get(r) ?? new No(t);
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
function _o(e) {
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
const si = /* @__PURE__ */ new Set(["originX", "originY", "originZ"]), be = (e, t) => {
  var n;
  return Gt((n = e.get(t)) == null ? void 0 : n.get(), yt[t]);
}, hn = (e, t, n, s) => {
  let i, r;
  if (Ft.has(n)) {
    if (n !== "pathRotation") {
      const o = t.transformKeys ?? (t.transformKeys = []);
      (t.transformValues ?? (t.transformValues = {}))[n] = s, o.includes(n) || (o.push(n), o.sort((a, c) => lt.indexOf(a) - lt.indexOf(c)));
    }
    t.get("transform") || (!ei(e) && !t.get("transformBox") && hn(e, t, "transformBox", new _t("fill-box")), t.set("transform", new _t("none"), () => {
      var o;
      (o = re.get(e)) == null || o.check(), e.style.transform = _o(t);
    })), r = t.get("transform");
  } else si.has(n) ? (t.get("transformOrigin") || t.set("transformOrigin", new _t(""), () => {
    const o = be(t, "originX") ?? "50%", a = be(t, "originY") ?? "50%", c = be(t, "originZ") ?? 0;
    e.style.transformOrigin = `${o} ${a} ${c}`;
  }), r = t.get("transformOrigin")) : jt(n) ? i = () => {
    e.style.setProperty(n, s.getCurrent());
  } : i = () => {
    e.style[n] = Gt(s.getCurrent(), yt[n]);
  };
  return t.set(n, s, i, r);
}, Lo = (e) => ei(e) || ln(e), ii = (e, t) => {
  if (Ft.has(t))
    return Pr(e, t);
  const n = getComputedStyle(e), s = jt(t) ? n.getPropertyValue(t) : n[t];
  return typeof s == "string" && s.trim() || 0;
}, Ko = /* @__PURE__ */ un(hn, {
  test: Lo,
  read: ii
});
function Le(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
const Bo = [
  "transform",
  "opacity",
  "clipPath",
  "filter",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function Wo(e, t) {
  if (!(t in e))
    return !1;
  const n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
  return n && typeof n.set == "function";
}
const Hn = (e, t, n, s, i = n) => {
  const r = Wo(e, i);
  !r && (i.startsWith("data") || i.startsWith("aria")) && (i = Le(i));
  const o = yt[n] || yt[i], a = r ? () => {
    e[i] = Gt(s.get(), yt[n]);
  } : () => {
    const c = Gt(s.get(), o);
    c == null ? e.removeAttribute(i) : e.setAttribute(i, String(c));
  };
  return t.set(n, s, a);
};
function Uo(e, t, n, s) {
  return tt.render(() => e.setAttribute("pathLength", "1")), n === "pathOffset" ? t.set(n, s, () => {
    const i = s.get();
    e.setAttribute("stroke-dashoffset", `${-i}`);
  }) : (t.get("stroke-dasharray") || t.set("stroke-dasharray", new _t("1 1"), () => {
    var o, a;
    const i = ((o = t.get("pathLength")) == null ? void 0 : o.get()) ?? 1, r = (a = t.get("pathSpacing")) == null ? void 0 : a.get();
    e.setAttribute("stroke-dasharray", `${i} ${r ?? 1 - Number(i)}`);
  }), t.set(n, s, void 0, t.get("stroke-dasharray")));
}
const Go = (e, t, n, s) => n.startsWith("path") && !Ft.has(n) ? Uo(e, t, n, s) : n.startsWith("attr") ? Hn(e, t, n, s, ri(n)) : n === "d" ? t.set(n, s, () => {
  var o;
  const r = (o = s.get()) == null ? void 0 : o.replace(/path\(|["')]/g, "");
  r === void 0 ? e.removeAttribute(n) : e.setAttribute(n, r);
}) : (Ft.has(n) || si.has(n) || jt(n) || n in e.style ? hn : Hn)(e, t, n, s), Xo = (e, t) => {
  var n;
  return Ft.has(t) ? ((n = yt[t]) == null ? void 0 : n.default) || 0 : jt(t) || Bo.includes(t) ? ii(e, t) || e.getAttribute(Le(t)) || 0 : (t = ri(t), e.getAttribute(Le(t)) ?? e.getAttribute(t) ?? void 0);
}, Yo = /* @__PURE__ */ un(Go, {
  test: ln,
  read: Xo
});
function ri(e) {
  return e.replace(/^attr([A-Z])/, (t, n) => n.toLowerCase());
}
function zo({ top: e, left: t, right: n, bottom: s }) {
  return {
    x: { min: t, max: n },
    y: { min: e, max: s }
  };
}
function jo(e, t) {
  return e;
}
function $o(e, t) {
  return zo(jo(e.getBoundingClientRect()));
}
const qo = {}, Zo = (e) => ln(e) ? Yo : Ko;
class Ho {
  constructor(t, n) {
    this.effect = t, this.current = n, this.KeyframeResolver = Fo;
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
    return $o(this.current);
  }
  getProps() {
    return qo;
  }
}
function Jo(e, t, n, s) {
  var r;
  if ((r = it.current) == null || r.track(e), s)
    return Qs((o) => s.getValue(o, null), t, n, s);
  const i = Zo(e);
  return ti(i, e, t, n, new Ho(i, e));
}
const Qo = /* @__PURE__ */ un((e, t, n, s) => t.set(n, s, () => {
  e[n] = s.get();
}), {
  test: (e) => Ke(e),
  read: (e, t) => {
    const n = e[t];
    return typeof n == "string" || typeof n == "number" ? n : void 0;
  }
});
function oi(e, t, n) {
  const s = $t(e) ? e : kt(e);
  return s.run(qs("", s, t, n)), s.animation;
}
const Qt = (e) => typeof e == "number" ? e : parseFloat(e), ta = /* @__PURE__ */ new WeakMap(), ea = {
  y: !1
};
function na() {
  return ea.y;
}
function sa(e, t) {
  const n = ni(e), s = new AbortController(), i = {
    passive: !0,
    ...t,
    signal: s.signal
  }, r = Io(() => s.abort());
  return [n, i, r];
}
function ia(e) {
  return !(e.pointerType === "touch" || na());
}
function ra(e, t, n = {}) {
  t = Oo(t);
  const [s, i, r] = sa(e, n);
  return s.forEach((o) => {
    let a = !1, c = !1, l;
    const u = () => {
      o.removeEventListener("pointerleave", m);
    }, h = (y) => {
      l && (l(y), l = void 0), u();
    }, f = (y) => {
      a = !1, window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), c && (c = !1, h(y));
    }, p = () => {
      a = !0, window.addEventListener("pointerup", f, i), window.addEventListener("pointercancel", f, i);
    }, m = (y) => {
      if (y.pointerType !== "touch") {
        if (a) {
          c = !0;
          return;
        }
        h(y);
      }
    }, b = (y) => {
      if (!ia(y))
        return;
      c = !1;
      const M = t(o, y);
      typeof M == "function" && (l = M, o.addEventListener("pointerleave", m, i));
    };
    o.addEventListener("pointerenter", b, i), o.addEventListener("pointerdown", p, i);
  }), r;
}
const Ot = /* @__PURE__ */ new Set(), Jn = ({ timestamp: e }) => {
  Ot.forEach((t) => t.tick(e));
};
class oa extends le {
  constructor(t) {
    super(), this.state = "idle", this.startTime = 0, this.currentTime = 0, this.started = !1, this.hasNextTarget = !1, this.nextTarget = 0, this.stop = () => {
      var s, i;
      this.state !== "idle" && (this.teardown(), (i = (s = this.options).onStop) == null || i.call(s));
    }, this.options = t, this.factory = t.type, this.generator = this.factory(t);
    const { driver: n } = t;
    n && (this.driver = n((s) => this.tick(s))), this.startTime = this.now(), this.state = "running", this.driver ? this.driver.start() : (Ot.size || tt.update(Jn, !0), Ot.add(this));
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
    return Is(this.generator, this.currentTime, this.options.velocity);
  }
  now() {
    return this.driver ? this.driver.now() : q.now();
  }
  teardown() {
    this.state = "idle", this.driver ? this.driver.stop() : (Ot.delete(this), Ot.size || Qe(Jn));
  }
}
function aa(e, t, n) {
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
    const p = Qt(e.get()), m = i ? i.getGeneratorVelocity() : e.getVelocity();
    if (l(), p === f)
      return;
    const b = {
      keyframes: [p, f],
      velocity: m,
      restDelta: 1e-3,
      restSpeed: 0.01,
      ...n,
      onUpdate: a
    }, y = i = new oa({
      ...b,
      onPlay: c
    });
    e.animation = y, y.then(() => {
      var M;
      i === y && (i = null, e.animation = void 0, (M = e.events.animationComplete) == null || M.notify());
    });
  }, l), $t(t)) {
    let u = n.skipInitialAnimation === !0;
    const h = (b) => {
      u ? (u = !1, e.jump(Qn(b, o), !1)) : e.set(Qn(b, o));
    }, f = t.on("change", h), p = t.get();
    Qt(p) - Qt(e.get()) && h(p);
    const m = e.on("destroy", f);
    return () => {
      f(), m(), l();
    };
  }
  return l;
}
function Qn(e, t) {
  return t ? e + t : e;
}
function ts(e, t) {
  const n = kt($t(e) ? e.get() : e);
  return ca(n, e, t), n;
}
function ca(e, t, n) {
  return aa(e, t, { ...n, type: ce });
}
function fn(e) {
  return typeof e == "object" && !Array.isArray(e);
}
function ai(e, t, n, s) {
  return e == null ? [] : typeof e == "string" && fn(t) ? ni(e, n, s) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((i) => i != null) : [e];
}
function la(e, t, n) {
  return e * (t + 1) + n * t;
}
function ci(e, t) {
  if (t.has(e))
    return t.get(e);
  const [, n, s] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
  return t.has(n) ? Math.max(0, t.get(n) + parseFloat(s)) : void 0;
}
function ua(e, t, n, s) {
  return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : ci(t, s) ?? e;
}
function ha(e, t, n) {
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    i.at > t && i.at < n && (ae(e, i), s--);
  }
}
function fa(e, t, n, s, i, r) {
  ha(e, i, r);
  for (let o = 0; o < t.length; o++)
    e.push({
      value: t[o],
      at: bt(i, r, s[o]),
      easing: /* @__PURE__ */ bs(n, o)
    });
}
function da(e, t, n = 0) {
  const s = t + 1 + t * n;
  for (let i = 0; i < e.length; i++)
    e[i] = e[i] / s;
}
function pa(e, t) {
  return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
const ma = "easeInOut", ga = 20;
function ya(e, { defaultTransition: t = {}, ...n } = {}, s, i, r) {
  const o = t.duration || 0.3, a = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), l = {}, u = /* @__PURE__ */ new Map();
  let h = 0, f = 0, p = 0;
  const m = (M, D) => {
    let w = D;
    const E = (k) => typeof k == "number" ? D + k : ua(f, k, h, u);
    for (let k = 0; k < M.length; k++) {
      const N = M[k];
      if (typeof N == "string") {
        u.set(N, f);
        continue;
      } else if (!Array.isArray(N)) {
        const B = N.at === void 0 ? f : E(N.at);
        "sequence" in N ? (h = f = B, f = m(N.sequence, B), h = B, w = Math.max(w, f)) : u.set(N.name, B);
        continue;
      }
      let [d, T, R = {}] = N;
      R.at !== void 0 && (f = E(R.at));
      let C = 0;
      const U = (B, F, z, dt = 0, nt = 0) => {
        const j = va(B), { delay: st = 0, times: W = Rt(j), type: v = t.type || "keyframes", repeat: g, repeatType: x, repeatDelay: A = 0, ...P } = F;
        let { ease: I = t.ease || "easeOut", duration: _ } = F;
        z.mixer || (z.mixer = F.mixer);
        const G = typeof st == "function" ? st(dt, nt) : st, O = j.length, K = an(v) ? v : i == null ? void 0 : i[v || "keyframes"];
        if (O <= 2 && K) {
          let L = 100;
          if (O === 2 && Aa(j)) {
            const H = j[1] - j[0];
            L = Math.abs(H);
          }
          const X = {
            ...t,
            ...P
          };
          _ !== void 0 && (X.duration = /* @__PURE__ */ rt(_));
          const et = Rs(X, L, K);
          I = et.ease, _ = et.duration;
        }
        _ ?? (_ = o);
        const $ = f + G;
        W.length === 1 && W[0] === 0 && (W[1] = 1);
        const Y = W.length - j.length;
        if (Y > 0 && Cs(W, Y), j.length === 1 && j.unshift(null), g && g < ga) {
          const L = _ > 0 ? A / _ : 0;
          _ = la(_, g, A);
          const X = [...j], et = [...W];
          I = Array.isArray(I) ? [...I] : [I];
          const H = [...I], pt = x === "reverse" || x === "mirror";
          let J = X, qt = H;
          pt && (J = [...X].reverse(), x === "reverse" && (qt = [...H].reverse().map((ut) => typeof ut == "function" ? /* @__PURE__ */ We(ut) : ut)));
          for (let ut = 0; ut < g; ut++) {
            const dn = pt && ut % 2 === 0, pn = dn ? J : X, ui = dn ? qt : H, mn = (ut + 1) * (1 + L);
            L > 0 && (j.push(j[j.length - 1]), W.push(mn), I.push("linear")), j.push(...pn);
            for (let Ct = 0; Ct < pn.length; Ct++)
              W.push(et[Ct] + mn), I.push(Ct === 0 ? "linear" : /* @__PURE__ */ bs(ui, Ct - 1));
          }
          da(W, g, L);
        }
        const V = $ + _;
        fa(z, j, I, W, $, V), C = Math.max(G + _, C), p = Math.max(V, p);
      };
      if ($t(d)) {
        const B = es(d, c);
        U(T, R, ns("default", B));
      } else {
        const B = ai(d, T, s, l), F = B.length;
        for (let z = 0; z < F; z++) {
          T = T, R = R;
          const dt = B[z], nt = es(dt, c);
          for (const j in T)
            U(T[j], Ta(R, j), ns(j, nt), z, F);
        }
      }
      h = f, f += C, w = Math.max(w, f);
    }
    return w;
  };
  m(e, 0), r && (r.duration = p, r.labels = u);
  const { type: b, ...y } = t;
  return c.forEach((M, D) => {
    for (const w in M) {
      const E = M[w];
      E.sort(pa);
      const k = [], N = [], d = [];
      for (let R = 0; R < E.length; R++) {
        const { at: C, value: U, easing: B } = E[R];
        k.push(U), N.push(/* @__PURE__ */ Lt(0, p, C)), d.push(B || "easeOut");
      }
      N[0] !== 0 && (N.unshift(0), k.unshift(k[0]), d.unshift(ma)), N[N.length - 1] !== 1 && (N.push(1), k.push(null)), a.has(D) || a.set(D, {
        keyframes: {},
        transition: {}
      });
      const T = a.get(D);
      T.keyframes[w] = k, T.transition[w] = {
        ...y,
        duration: p,
        ease: d,
        times: N,
        mixer: E.mixer || t.mixer,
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
function va(e) {
  return Array.isArray(e) ? e : [e];
}
function Ta(e, t) {
  return e && e[t] ? {
    ...e,
    ...e[t]
  } : { ...e };
}
const ba = (e) => typeof e == "number", Aa = (e) => e.every(ba);
function xa(e, t) {
  return $t(e) || typeof e == "number" || typeof e == "string" && !fn(t);
}
function li(e, t, n, s) {
  const i = [];
  if (xa(e, t))
    i.push(oi(e, fn(t) && t.default || t, n && (n.default || n)));
  else {
    if (e == null)
      return i;
    const r = ai(e, t, s), o = r.length;
    for (let a = 0; a < o; a++) {
      const c = r[a], l = { ...n };
      "delay" in l && typeof l.delay == "function" && (l.delay = l.delay(a, o)), c instanceof Element ? i.push(...Jo(c, t, l, ta.get(c))) : i.push(...ti(ko(c) ?? Qo, c, t, l));
    }
  }
  return i;
}
function Sa(e, t, n, s) {
  var c;
  const i = [], r = e.map((l) => {
    if (Array.isArray(l) && typeof l[0] == "function") {
      const u = l[0], h = kt(0);
      return h.on("change", u), l.length === 1 ? [h, [0, 1]] : l.length === 2 ? [h, [0, 1], l[1]] : [h, l[1], l[2]];
    }
    return l;
  }), o = ya(r, t, n, { spring: ce }, s), a = (t == null ? void 0 : t.reduceMotion) ?? ((c = t == null ? void 0 : t.defaultTransition) == null ? void 0 : c.reduceMotion);
  return o.forEach(({ keyframes: l, transition: u }, h) => {
    i.push(...li(h, l, {
      ...u,
      reduceMotion: a
    }));
  }), i;
}
let ss = 0;
function At({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: s = 0 }, i, r, o) {
  const a = i + t, c = o === void 0;
  if (c) {
    const l = Math.max(0, r - s);
    o = a && l > 0 ? Math.min(e, Math.ceil(l / a - 1e-9) - 1) : 0, r = Math.min(l - o * a, i);
  }
  return n !== "loop" && o % 2 && (r = i - r), [o, c ? r : s + o * a + r];
}
function Ma(e, t) {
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
    this.options = n, this.entries = [], this.repeatIndex = 0, this.prevTime = 0, this.markers = [], this.labels = /* @__PURE__ */ new Map(), this.totalDuration = 0, this.isDirty = !1, this.isDone = !1, this.isRebuilding = !1, this.playbackSpeed = 1, this.motionScope = it.current, this.isKilled = !1, this.isWrapped = !1, this.stop = () => {
      var i;
      this.flush(), (i = this.group) == null || i.stop();
    }, this.isPaused = n.autoplay === !1, this.newFinished(), t.forEach((i) => this.add(i)), s ? (this.isDirty = !1, this.isWrapped = !0, this.group = new $n(s), this.watch()) : (this.invalidate(), this.flush());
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
    const n = this.resolve(t), s = this.iterationDuration, i = this.time, [r] = At(this.options, s, i), o = At(this.options, s, n, r)[1], a = Math.abs(this.speed);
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
    var C;
    const t = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
    this.isDirty = !1, this.isWrapped = !1;
    const n = this.group;
    let s = 0;
    n && (this.isRebuilding = !0, this.scrollTimeline ? ((C = this.detachScroll) == null || C.call(this), n.cancel()) : (s = n.animations.length ? n.time : 0, rs(n)), this.isRebuilding = !1);
    const { defaultTransition: i, onComplete: r, onUpdate: o, onRepeat: a, onReverseComplete: c, autoplay: l, scope: u, ...h } = this.options, f = {};
    (u == null ? void 0 : u.reduceMotion) !== void 0 && (f.reduceMotion = u.reduceMotion), (u == null ? void 0 : u.skipAnimations) !== void 0 && (f.skipAnimations = u.skipAnimations), Object.assign(f, h);
    const p = /* @__PURE__ */ new Map(), m = {}, b = it.current;
    it.current = this.motionScope;
    let y;
    try {
      y = Sa(this.toSequence(p), { defaultTransition: i, ...f }, u, m);
    } finally {
      it.current = b;
    }
    const M = m.labels;
    let D = f.duration ?? m.duration;
    const w = m.duration ? D / m.duration : 1;
    if (M.forEach((U, B) => M.set(B, U * w)), this.markers = [], p.forEach((U, B) => {
      U.time = M.get(B), M.delete(B), D = Math.max(D, U.time), this.markers.push(U);
    }), this.markers.sort((U, B) => U.time - B.time), this.labels = M, this.totalDuration = D, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || o || a) {
      const U = this.clock = kt(0);
      U.on("change", (B) => U === this.clock && this.onClock(B)), y.unshift(this.clockAnimation = oi(U, [0, D], {
        ...f,
        duration: D,
        ease: "linear"
      }));
    }
    const E = this.group = new $n(y), { delay: k = 0, repeat: N = 0, repeatDelay: d = 0 } = this.options, [T, R] = At(this.options, t, s);
    s > k && (s = At(this.options, D, Math.min(R, D), T)[1]), this.isDone && s < k + (N + 1) * (D + d) - d && this.newFinished(), this.scrollTimeline ? this.detachScroll = E.attachTimeline(this.scrollTimeline) : (E.speed = this.playbackSpeed, this.isPaused && E.pause(), s && (E.time = s)), this.repeatIndex = this.currentRepeat(), this.prevTime = s || -1, this.watch();
  }
  toSequence(t) {
    return this.entries.map(({ item: n, at: s, marker: i }) => i ? (t.set(i.name, i), is(i.name, s)) : n instanceof Dt ? { sequence: n.toSequence(t), at: s } : typeof n == "string" ? is(n, s) : s === void 0 ? n : Array.isArray(n) ? Ma(n, s) : { ...n, at: s });
  }
  resolve(t) {
    return this.flush(), typeof t == "number" ? t : ci(t, this.labels) ?? this.time;
  }
  /**
   * The repeat the clock is in, from its time across all repeats.
   */
  currentRepeat() {
    var t;
    return At(this.options, this.totalDuration, ((t = this.clockAnimation) == null ? void 0 : t.time) ?? 0)[0];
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
    return this.pause(), this.time = At(this.options, this.totalDuration, t, this.repeatIndex)[1], !0;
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
function wa(e) {
  return Array.isArray(e) && e.some((t) => Array.isArray(t) || (t == null ? void 0 : t.sequence));
}
function Ea(e = {}) {
  const { scope: t, reduceMotion: n, skipAnimations: s } = e;
  function i(r, o, a) {
    var h, f;
    const c = (h = it.current) == null ? void 0 : h.transition, l = {};
    n !== void 0 && (l.reduceMotion = n), s !== void 0 && (l.skipAnimations = s);
    let u;
    if (wa(r)) {
      const p = {
        ...l,
        ...o,
        scope: t
      };
      c && (p.defaultTransition = {
        ...c,
        ...p.defaultTransition
      }), p.reduceMotion = (o == null ? void 0 : o.reduceMotion) ?? ((f = p.defaultTransition) == null ? void 0 : f.reduceMotion) ?? n, u = new Dt(r, p);
    } else {
      const { onComplete: p, ...m } = a || {}, b = {
        ...l,
        ...c,
        ...m
      }, { onUpdate: y } = m, M = typeof r == "number" || typeof r == "string" && (typeof o == "string" || Array.isArray(o)) ? [
        y || (() => {
        }),
        Array.isArray(o) ? o : [r, o],
        { ...b, onUpdate: void 0 }
      ] : [r, o, b];
      u = new Dt([M], { ...l, onComplete: p, scope: t }, li(r, o, b, t));
    }
    return u;
  }
  return i;
}
const Ae = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ Ea(),
  {
    /**
     * Register an effect so `animate()` can animate the subjects it
     * claims, for instance `animate.addEffect(threeEffect)`. The most
     * recently added effect is tested first. DOM elements are always
     * animated directly.
     */
    addEffect: Vo,
    removeEffect: Js
  }
), Da = `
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
`, Ra = `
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
function Pa(e, t) {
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
  const i = n.createBuffer(), r = n.createBuffer(), o = n.createTexture(), a = os(n, Da, n.VERTEX_SHADER), c = os(n, Ra, n.FRAGMENT_SHADER);
  if (n.attachShader(s, a), n.attachShader(s, c), n.linkProgram(s), n.deleteShader(a), n.deleteShader(c), !n.getProgramParameter(s, n.LINK_STATUS)) return;
  n.useProgram(s);
  const l = 48, u = l + 1, h = new Float32Array(u * u * 2), f = new Uint16Array(l * l * 6);
  let p = 0;
  for (let D = 0; D < u; D++)
    for (let w = 0; w < u; w++) {
      const E = D * u + w;
      if (h[E * 2] = w / l, h[E * 2 + 1] = D / l, D === l || w === l) continue;
      const k = E + u;
      f.set([E, k, E + 1, E + 1, k, k + 1], p), p += 6;
    }
  n.bindBuffer(n.ARRAY_BUFFER, i), n.bufferData(n.ARRAY_BUFFER, h, n.STATIC_DRAW), n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, r), n.bufferData(n.ELEMENT_ARRAY_BUFFER, f, n.STATIC_DRAW);
  const m = n.getAttribLocation(s, "texCoord");
  n.vertexAttribPointer(m, 2, n.FLOAT, !1, 0, 0), n.enableVertexAttribArray(m), n.bindTexture(n.TEXTURE_2D, o), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t), n.clearColor(0, 0, 0, 0);
  const b = n.getUniformLocation(s, "time"), y = n.getUniformLocation(s, "strength"), M = n.getUniformLocation(s, "pointer");
  return {
    resize(D, w) {
      const E = Math.min(window.devicePixelRatio || 1, 1.6);
      e.width = Math.max(1, Math.round(D * E)), e.height = Math.max(1, Math.round(w * E)), n.viewport(0, 0, e.width, e.height);
    },
    draw(D, w, E, k) {
      n.clear(n.COLOR_BUFFER_BIT), n.uniform1f(b, D), n.uniform1f(y, w), n.uniform2f(M, E, k), n.drawElements(n.TRIANGLES, f.length, n.UNSIGNED_SHORT, 0);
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
    const c = Math.floor(o), l = Math.floor(a), u = o - c, h = a - l, f = u * u * (3 - 2 * u), p = h * h * (3 - 2 * h), m = i(c, l) * (1 - p) + i(c, l + 1) * p, b = i(c + 1, l) * (1 - p) + i(c + 1, l + 1) * p;
    return m * (1 - f) + b * f;
  }
  for (let o = 0; o < t.height; o++)
    for (let a = 0; a < t.width; a++) {
      const c = a / (t.width - 1), l = o / (t.height - 1), u = Math.sin(Math.PI * c) ** 1.15, f = 0.57 - 0.24 * (r(c * 6.7 + e, 3.8) - 0.36) * u, p = 0.5 * r(c * 9 + e, l * 6 + 5) + 0.31 * r(c * 21 + 2, l * 14 + e) + 0.19 * r(c * 48 + e, l * 28 + 10), m = l - f + 0.14 * (p - 0.5), b = Math.exp(-(m ** 2) / (0.013 + 0.035 * u)), y = Math.exp(-((l - 0.7 + c * 0.13) ** 2) / 0.014), M = u * (b * (0.57 + p * 0.91) + y * p * 0.2), D = Math.max(0, Math.min(1, (M - 0.15) / 0.88)), w = D * D * (3 - 2 * D), E = Math.max(0, Math.min(1, 1.21 - 1.18 * l + 0.25 * p)), k = (o * t.width + a) * 4;
      s.data[k] = 214 + E * 40, s.data[k + 1] = 220 + E * 30, s.data[k + 2] = 237 + E * 17, s.data[k + 3] = w * 246 * Math.sin(Math.PI * l) ** 0.7;
    }
  return n.putImageData(s, 0, 0), t;
}
function Fa() {
  const e = [cs(3.8), cs(14.6)];
  let t = 0, n = 0, s = 0, i = 0;
  return {
    nudge(r) {
      s = r * 66;
    },
    draw(r, o, a, c, l, u, h) {
      const f = 1 - Math.exp(-1.7 * l);
      t += (u * 27 - t) * f, n += (h * 9 - n) * f, i += (s - i) * f, s *= Math.exp(-1.2 * l);
      for (let p = 0; p < as.length; p++) {
        const m = as[p], b = Math.max(o * m.width, 210), y = o + b, D = ((o * m.x + b / 2 + c * m.drift * o) % y + y) % y - b, w = Math.sin(c * 0.22 + p * 1.7);
        r.globalAlpha = m.opacity + w * 0.025, r.drawImage(
          e[p % e.length],
          D + (t + i) * m.depth,
          a * m.y + w * 4 + n * m.depth,
          b,
          b * m.aspect
        );
      }
    }
  };
}
const ls = Math.PI * 2, Va = ["#eef1ff", "#f7f8ff", "#fffafc"];
function ka(e) {
  const t = e.querySelector(".winter-weather"), n = t == null ? void 0 : t.getContext("2d");
  if (!t || !n) return;
  const s = t, i = n, r = Fa(), o = matchMedia("(prefers-reduced-motion: reduce)"), a = e.querySelector(".winter-sweater"), c = { x: 0, y: 0, vx: 0, vy: 0, live: !1, overSweater: !1 };
  let l = 0, u = 0, h = 0, f = 0, p = 0, m = 0, b = !1, y = [];
  function M(d, T) {
    if (!d || !T || u === d && h === T) return;
    const R = Math.min(window.devicePixelRatio || 1, 1.4);
    s.width = Math.round(d * R), s.height = Math.round(T * R), i.setTransform(R, 0, 0, R, 0, 0), u = d, h = T, l = ((a == null ? void 0 : a.clientWidth) ?? 0) * 0.69;
    const C = Math.round(Math.min(340, Math.max(100, d * T / 3900)));
    y = Array.from({ length: C }, () => ({
      x: Math.random() * d,
      y: Math.random() * T,
      vx: 0,
      vy: 0,
      depth: Math.random(),
      phase: Math.random() * ls
    })), w(0);
  }
  function D(d, T) {
    const R = Math.min(165, u * 0.42);
    for (const C of y) {
      const U = C.x - d, B = C.y - T, F = Math.hypot(U, B);
      if (F >= R || F < 0.5) continue;
      const z = (1 - F / R) * (155 + 55 * C.depth);
      C.vx += U / F * z, C.vy += B / F * z;
    }
    r.nudge(d < u / 2 ? 1 : -1);
  }
  function w(d) {
    if (!u || !h) return;
    f += d, i.clearRect(0, 0, u, h), r.draw(
      i,
      u,
      h,
      f,
      d,
      c.live ? 2 * c.x / u - 1 : 0,
      c.live ? 2 * c.y / h - 1 : 0
    );
    const T = Math.min(145, u * 0.37), R = c.overSweater ? Math.max(T, l) : T, C = R * R, U = Math.exp(-2.7 * d), B = h * 0.89;
    for (const F of y) {
      const { depth: z, phase: dt } = F, nt = F.x - c.x, j = F.y - c.y, st = nt * nt + j * j;
      if (c.live && st > 0.25 && st < C) {
        const v = Math.sqrt(st), g = (1 - v / R) * d, x = 365 + z * 75, A = 72;
        F.vx += ((nt * x - j * A) / v + c.vx * 12) * g, F.vy += ((j * x + nt * A) / v + c.vy * 12) * g;
      }
      F.vx *= U, F.vy *= U, F.x += (F.vx + 7 + Math.sin(f * 0.94 + dt) * 10) * d, F.y += (F.vy + 8 + z * 24) * d, F.y > h + 5 ? (F.y = -5, F.x = Math.random() * u) : F.y < -5 && (F.y = h + 5), F.x > u + 5 && (F.x = -5), F.x < -5 && (F.x = u + 5);
      const W = F.y > B ? Math.max(0, (h - F.y) / (h - B)) : 1;
      i.globalAlpha = (0.46 + z * 0.47) * W, i.fillStyle = Va[z < 0.38 ? 0 : z < 0.72 ? 1 : 2], i.beginPath(), i.arc(F.x, F.y, 0.53 + z * z * 1.02, 0, ls), i.fill();
    }
    c.vx *= U, c.vy *= U;
  }
  function E(d) {
    const T = p ? d - p : 33;
    T >= 31 && (w(Math.min(T / 1e3, 0.055)), p = d), m = requestAnimationFrame(E);
  }
  function k() {
    const d = b && !document.hidden && !o.matches;
    d && !m && (m = requestAnimationFrame(E)), !d && m && (cancelAnimationFrame(m), m = 0, p = 0, c.live = !1);
  }
  function N(d) {
    if (!m || d.pointerType === "touch") return;
    const T = e.getBoundingClientRect(), R = d.clientX - T.left, C = d.clientY - T.top;
    c.live && (c.vx = Math.max(-20, Math.min(20, R - c.x)), c.vy = Math.max(-20, Math.min(20, C - c.y))), c.x = R, c.y = C, c.overSweater = !!(a != null && a.contains(d.target)), c.live = !0;
  }
  e.addEventListener("pointerenter", N, { passive: !0 }), e.addEventListener("pointermove", N, { passive: !0 }), e.addEventListener("pointerleave", () => {
    c.live = !1;
  }), e.addEventListener(
    "pointerdown",
    (d) => {
      if (!m || d.button !== 0) return;
      const T = e.getBoundingClientRect();
      D(d.clientX - T.left, d.clientY - T.top);
    },
    { passive: !0 }
  ), new ResizeObserver(() => {
    M(e.clientWidth, e.clientHeight);
  }).observe(e), new IntersectionObserver(([d]) => {
    b = d.isIntersecting, k();
  }).observe(e), o.addEventListener("change", k), document.addEventListener("visibilitychange", k), M(e.clientWidth, e.clientHeight);
}
function Ca(e) {
  const t = e.querySelector("img"), n = e.querySelector("canvas"), s = e.querySelector("button"), i = matchMedia("(prefers-reduced-motion: reduce)"), r = kt(0), o = ts(0.5, { stiffness: 105, damping: 20 }), a = ts(0.55, { stiffness: 105, damping: 20 });
  let c, l = 1, u = 1, h = !1, f = !0, p = !1, m = !1, b = 0, y = 0;
  function M() {
    Qe(w), p = !1, e.classList.remove("is-rippling");
  }
  function D() {
    y++, h = !1, r.jump(0), o.jump(0.5), a.jump(0.55), M();
  }
  function w({ timestamp: R }) {
    const C = r.get();
    if (C < 1e-3 && !r.isAnimating()) {
      M();
      return;
    }
    b || (b = R, e.classList.add("is-rippling")), c == null || c.draw(
      (R - b) / 1e3,
      Math.max(0, C),
      o.get(),
      a.get()
    );
  }
  function E() {
    p || (b = 0, p = !0, tt.render(w, !0));
  }
  async function k() {
    if (!c && !m) {
      try {
        await t.decode(), !c && !m && !i.matches && f && (c = Pa(n, t), m = !c, c == null || c.resize(l, u));
      } catch {
        m = !0;
      }
      m && (s.hidden = !0);
    }
    return !!(c && !i.matches && f && !document.hidden);
  }
  async function N(R) {
    const C = ++y;
    !await k() || C !== y || (R ? Ae(r, [r.get(), 1.12, 0.38, h ? 0.78 : 0], {
      duration: 1.24,
      times: [0, 0.23, 0.65, 1],
      ease: "easeInOut"
    }) : Ae(r, 0.8, { type: "spring", stiffness: 85, damping: 18 }), E());
  }
  function d(R) {
    R.pointerType !== "touch" && (o.set(Math.max(0, Math.min(1, R.offsetX / l))), a.set(Math.max(0, Math.min(1, R.offsetY / u))));
  }
  ra(s, (R, C) => (h = !0, d(C), N(!1), () => {
    h = !1, y++, p && Ae(r, 0, { type: "spring", stiffness: 65, damping: 16 });
  })), s.addEventListener("pointermove", d, { passive: !0 }), s.addEventListener("click", () => {
    h || (o.set(0.5), a.set(0.55)), N(!0);
  }), new ResizeObserver(([R]) => {
    l = R.contentRect.width, u = R.contentRect.height, c == null || c.resize(l, u);
  }).observe(e), new IntersectionObserver(([R]) => {
    f = R.isIntersecting, f || D();
  }).observe(e), document.addEventListener("visibilitychange", () => {
    document.hidden && D();
  }), n.addEventListener("webglcontextlost", () => {
    m = !0, s.hidden = !0, c = void 0, D();
  });
  function T() {
    s.hidden = i.matches || m, i.matches && D();
  }
  i.addEventListener("change", T), T();
}
const us = document.querySelector(".winter-hero");
us && ka(us);
const hs = document.querySelector("[data-winter-sweater]");
hs && Ca(hs);
