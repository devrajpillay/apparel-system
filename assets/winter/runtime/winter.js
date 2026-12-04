function ci(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function ae(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const Tt = (e, t, n) => n > t ? t : n < e ? e : n, lt = {}, ls = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), Ke = (e) => typeof e == "object" && e !== null, us = (e) => /^0[^.\s]+$/u.test(e);
// @__NO_SIDE_EFFECTS__
function li(e) {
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
    return ci(this.subscriptions, t), () => this.remove(t);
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
const ot = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, nt = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, hs = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? e * (1e3 / t) : 0, ui = (e, t, n) => {
  const s = t - e;
  return ((n - e) % s + s) % s + e;
}, ue = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
// @__NO_SIDE_EFFECTS__
function Yt(e, t, n, s) {
  return e === t && n === s ? Xt : (i) => {
    let r = 0, o = 1, a = i;
    for (let u = 0; ; u++) {
      a >= r && a <= o || (a = (r + o) / 2);
      const c = ue(a, e, n) - i;
      if (c * c < 1e-28 || u === 40)
        break;
      c > 0 ? o = a : r = a, a -= c * 1e-7 / (ue(a + 1e-7, e, n) - i - c);
    }
    return ue(a, t, s);
  };
}
const fs = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, We = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), ds = /* @__PURE__ */ Yt(0.33, 1.53, 0.69, 0.99), Ue = /* @__PURE__ */ We(ds), ps = /* @__PURE__ */ fs(Ue), ms = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * Ue(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), Ge = (e) => 1 - Math.sin(Math.acos(e)), hi = /* @__PURE__ */ We(Ge), gs = /* @__PURE__ */ fs(Ge), fi = /* @__PURE__ */ Yt(0.42, 0, 1, 1), di = /* @__PURE__ */ Yt(0, 0, 0.58, 1), Xe = /* @__PURE__ */ Yt(0.42, 0, 0.58, 1), Ye = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number";
// @__NO_SIDE_EFFECTS__
function ys(e, t) {
  return /* @__PURE__ */ Ye(e) ? e[ui(0, e.length, t)] : e;
}
const ze = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", pi = {
  linear: Xt,
  easeIn: fi,
  easeInOut: Xe,
  easeOut: di,
  circIn: Ge,
  circInOut: gs,
  circOut: hi,
  backIn: Ue,
  backInOut: ps,
  backOut: ds,
  anticipate: ms
}, mi = (e) => typeof e == "string", Se = (e) => {
  if (/* @__PURE__ */ ze(e)) {
    const [t, n, s, i] = e;
    return /* @__PURE__ */ Yt(t, n, s, i);
  } else if (mi(e))
    return pi[e];
  return e;
}, at = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let te;
function gi() {
  te = void 0;
}
const $ = {
  now: () => (te === void 0 && $.set(at.isProcessing || lt.useManualTiming ? at.timestamp : performance.now()), te),
  set: (e) => {
    te = e, queueMicrotask(gi);
  }
}, wt = (e) => Math.round(e * 1e5) / 1e5, yi = (e) => (t) => typeof t == "string" && t.startsWith(e), vi = /* @__PURE__ */ yi("var(--"), je = (e) => vi(e) ? Ti.test(e.split("/*")[0].trim()) : !1, Ti = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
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
}, qe = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function bi(e) {
  return e == null;
}
const Ai = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, $e = (e, t) => (n) => !!(typeof n == "string" && Ai.test(n) && n.startsWith(e) || t && !bi(n) && Object.prototype.hasOwnProperty.call(n, t)), vs = (e, t, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [i, r, o, a] = s.match(qe);
  return {
    [e]: parseFloat(i),
    [t]: parseFloat(r),
    [n]: parseFloat(o),
    alpha: a !== void 0 ? parseFloat(a) : 1
  };
}, Si = (e) => Tt(0, 255, e), fe = {
  ...Vt,
  transform: (e) => Math.round(Si(e))
}, mt = {
  test: /* @__PURE__ */ $e("rgb", "red"),
  parse: /* @__PURE__ */ vs("red", "green", "blue"),
  transform: ({ red: e, green: t, blue: n, alpha: s = 1 }) => "rgba(" + fe.transform(e) + ", " + fe.transform(t) + ", " + fe.transform(n) + ", " + wt(Kt.transform(s)) + ")"
}, Ht = (e, t, n) => {
  const s = e.substring(1 + t * n, 1 + (t + 1) * n);
  return n > 1 ? s : s + s;
};
function xi(e) {
  const t = e.length > 5 ? 2 : 1, n = Ht(e, 3, t);
  return {
    red: parseInt(Ht(e, 0, t), 16),
    green: parseInt(Ht(e, 1, t), 16),
    blue: parseInt(Ht(e, 2, t), 16),
    alpha: n ? parseInt(n, 16) / 255 : 1
  };
}
const xe = {
  test: /* @__PURE__ */ $e("#"),
  parse: xi,
  transform: mt.transform
}, zt = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
  test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
  parse: parseFloat,
  transform: (t) => `${t}${e}`
}), ct = /* @__PURE__ */ zt("deg"), Et = /* @__PURE__ */ zt("%"), M = /* @__PURE__ */ zt("px"), Mi = /* @__PURE__ */ zt("vh"), wi = /* @__PURE__ */ zt("vw"), yn = {
  ...Et,
  parse: (e) => Et.parse(e) / 100,
  transform: (e) => Et.transform(e * 100)
}, St = {
  test: /* @__PURE__ */ $e("hsl", "hue"),
  parse: /* @__PURE__ */ vs("hue", "saturation", "lightness"),
  transform: ({ hue: e, saturation: t, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(e) + ", " + Et.transform(wt(t)) + ", " + Et.transform(wt(n)) + ", " + wt(Kt.transform(s)) + ")"
}, Z = {
  test: (e) => mt.test(e) || xe.test(e) || St.test(e),
  parse: (e) => mt.test(e) ? mt.parse(e) : St.test(e) ? St.parse(e) : xe.parse(e),
  transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? mt.transform(e) : St.transform(e),
  getAnimatableNone: (e) => {
    const t = Z.parse(e);
    return t.alpha = 0, Z.transform(t);
  }
}, Ei = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, Ts = /* @__PURE__ */ new RegExp(qe.source), bs = /* @__PURE__ */ new RegExp(Ei.source, "i");
function Di(e) {
  return isNaN(e) && typeof e == "string" && (Ts.test(e) || bs.test(e));
}
const As = "number", Ss = "color", Ri = "var", Pi = "var(", vn = "${}", Fi = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?![a-z]*\()/giu;
function Vi(e) {
  const t = e.toString();
  return Ts.test(t) || bs.test(t);
}
function Bt(e) {
  const t = e.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, i = [];
  let r = 0;
  const a = t.replace(Fi, (u) => (Z.test(u) ? (s.color.push(r), i.push(Ss), n.push(Z.parse(u))) : u.startsWith(Pi) ? (s.var.push(r), i.push(Ri), n.push(u)) : (s.number.push(r), i.push(As), n.push(parseFloat(u))), ++r, vn)).split(vn);
  return { values: n, split: a, indexes: s, types: i };
}
function Ci(e) {
  return Bt(e).values;
}
function Ze({ split: e, types: t }) {
  const n = e.length;
  return (s) => {
    let i = "";
    for (let r = 0; r < n; r++)
      if (i += e[r], s[r] !== void 0) {
        const o = t[r];
        o === As ? i += wt(s[r]) : o === Ss ? i += Z.transform(s[r]) : i += s[r];
      }
    return i;
  };
}
function ki(e) {
  return Ze(Bt(e));
}
const Ii = (e) => typeof e == "number" ? 0 : Z.test(e) ? Z.getAnimatableNone(e) : e, Oi = (e, t) => typeof e == "number" ? t != null && t.trim().endsWith("/") ? e : 0 : Ii(e);
function Ni(e) {
  const t = Bt(e);
  return Ze(t)(t.values.map((s, i) => Oi(s, t.split[i])));
}
const ft = {
  test: Di,
  parse: Ci,
  createTransformer: ki,
  getAnimatableNone: Ni
};
function de(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function _i({ hue: e, saturation: t, lightness: n, alpha: s }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, r = 0, o = 0;
  if (!t)
    i = r = o = n;
  else {
    const a = n < 0.5 ? n * (1 + t) : n + t - n * t, u = 2 * n - a;
    i = de(u, a, e + 1 / 3), r = de(u, a, e), o = de(u, a, e - 1 / 3);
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
}, Li = [xe, mt, St], Ki = (e) => Li.find((t) => t.test(e));
function Tn(e) {
  const t = Ki(e);
  if (!t)
    return !1;
  let n = t.parse(e);
  return t === St && (n = _i(n)), n;
}
const bn = (e, t) => {
  const n = Tn(e), s = Tn(t);
  if (!n || !s)
    return ne(e, t);
  const i = { ...n };
  return (r) => (i.red = pe(n.red, s.red, r), i.green = pe(n.green, s.green, r), i.blue = pe(n.blue, s.blue, r), i.alpha = bt(n.alpha, s.alpha, r), mt.transform(i));
}, Me = /* @__PURE__ */ new Set(["none", "hidden"]);
function Bi(e, t) {
  return Me.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function Wi(e, t) {
  return (n) => bt(e, t, n);
}
function He(e) {
  return typeof e == "number" ? Wi : typeof e == "string" ? je(e) ? ne : Z.test(e) ? bn : Xi : Array.isArray(e) ? xs : typeof e == "object" ? Z.test(e) ? bn : Ui : ne;
}
function xs(e, t) {
  const n = [...e], s = n.length, i = e.map((r, o) => He(r)(r, t[o]));
  return (r) => {
    for (let o = 0; o < s; o++)
      n[o] = i[o](r);
    return n;
  };
}
function Ui(e, t) {
  const n = { ...e, ...t }, s = {};
  for (const i in n)
    e[i] !== void 0 && t[i] !== void 0 && (s[i] = He(e[i])(e[i], t[i]));
  return (i) => {
    for (const r in s)
      n[r] = s[r](i);
    return n;
  };
}
function Gi(e, t) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const r = t.types[i], o = e.indexes[r][s[r]], a = e.values[o] ?? 0;
    n[i] = a, s[r]++;
  }
  return n;
}
const Xi = (e, t) => {
  const n = Bt(e), s = Bt(t);
  return n.indexes.var.length === s.indexes.var.length && n.indexes.color.length === s.indexes.color.length && n.indexes.number.length >= s.indexes.number.length ? Me.has(e) && !s.values.length || Me.has(t) && !n.values.length ? Bi(e, t) : Be(xs(Gi(n, s), s.values), Ze(s)) : ne(e, t);
}, An = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function Yi(e, t) {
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
    const i = Yi(e, t);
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
function zi(e) {
  let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, i = !1, r;
  const o = /* @__PURE__ */ new Set();
  let a = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function u(l) {
    o.has(l) && (n.add(l), e()), (r = l)(a);
  }
  const c = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (l, h = !1, f = !1) => {
      const m = f && s, y = m ? t : n;
      return h && o.add(l), m && l !== r && y.delete(l), y.add(l), l;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (l) => {
      n.delete(l), o.delete(l);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (l) => {
      if (a = l, s) {
        i = !0;
        return;
      }
      s = !0;
      const h = t;
      t = n, n = h, t.forEach(u), t.clear(), r = void 0, s = !1, i && (i = !1, c.process(l));
    }
  };
  return c;
}
const ji = 40;
function qi(e, t, n = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let s = !1, i = !0;
  const r = () => s = !0, o = Jt.reduce((D, R) => (D[R] = zi(r), D), {}), { setup: a, read: u, resolveKeyframes: c, preUpdate: l, update: h, preRender: f, render: m, postRender: y } = o, A = () => {
    const D = lt.useManualTiming, R = D ? n.timestamp : performance.now();
    s = !1, D || (n.delta = i ? 1e3 / 60 : Math.max(Math.min(R - n.timestamp, ji), 1)), n.timestamp = R, n.isProcessing = !0, a.process(n), u.process(n), c.process(n), l.process(n), h.process(n), f.process(n), m.process(n), y.process(n), n.isProcessing = !1, s && t && (i = !1, e(A));
  }, g = () => {
    s = !0, i = !0, n.isProcessing || e(A);
  };
  return { schedule: Jt.reduce((D, R) => {
    const B = o[R];
    return D[R] = (L, T = !1, S = !1) => (s || g(), B.schedule(L, T, S)), D;
  }, {}), cancel: (D) => {
    for (let R = 0; R < Jt.length; R++)
      o[Jt[R]].cancel(D);
  }, state: n, steps: o };
}
const { schedule: st, cancel: Qe } = /* @__PURE__ */ qi(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Xt, !0, at), tn = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return {
    start: (n = !0) => st.update(t, n),
    stop: () => Qe(t),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => at.isProcessing ? at.timestamp : $.now()
  };
}, Ms = (e, t, n = 10) => {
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
function ws(e, t = 100, n) {
  const { keyframes: s, velocity: i } = e, r = s && s[s.length - 1] - s[0], o = n({
    ...e,
    velocity: i && r ? i * t / r : i,
    keyframes: [0, t]
  }), a = Math.min(nn(o), en);
  return {
    type: "keyframes",
    ease: (u) => o.next(a * u).value / t,
    duration: /* @__PURE__ */ nt(a)
  };
}
const Sn = 100, xn = 10, $i = 1, Zi = 800, Es = 0.3, Hi = 0.3, Ji = 0.01, Qi = 2, tr = 5e-3, er = 0.5, nr = 0.01, sr = 10, Mn = 0.05, Ds = (e) => e < 0 ? 1 / Math.max(1 + e, Mn) : Math.max(1 - e, Mn);
function Rs(e, t) {
  if (!(e > 1))
    return 1;
  const n = Math.sqrt(e * e - 1), s = e - n, i = e + n, r = 2 * n * Math.exp(-t) * (1 + t);
  return Ps((o) => i * Math.exp(-s * o) - s * Math.exp(-i * o) - r, (o) => Math.exp(-i * o) - Math.exp(-s * o), t) / t;
}
function we(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const ir = 12;
function Ps(e, t, n) {
  let s = n;
  for (let i = 1; i < ir; i++)
    s = s - e(s) / t(s);
  return s;
}
const me = 1e-3;
function rr({ duration: e = Zi, bounce: t = Es }) {
  let n, s;
  const i = Ds(t);
  e = Tt(nr, sr, /* @__PURE__ */ nt(e)), i < 1 ? (n = (c) => {
    const l = c * i, h = l * e, f = we(c, i), m = Math.exp(-h);
    return me - l / f * m;
  }, s = (c) => {
    const h = c * i * e, f = i * i * c * c * e, m = Math.exp(-h), y = we(c * c, i);
    return (-n(c) + me > 0 ? -1 : 1) * -f * m / y;
  }) : (n = (c) => {
    const l = Math.exp(-c * e), h = c * e + 1;
    return -me + l * h;
  }, s = (c) => {
    const l = Math.exp(-c * e), h = -c * (e * e);
    return l * h;
  });
  const r = 5 / e, o = Ps(n, s, r), a = o * Rs(i, o * e), u = a * a;
  return {
    stiffness: u,
    damping: i * 2 * Math.sqrt(u),
    duration: /* @__PURE__ */ ot(e)
  };
}
const Ee = (e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0;
function ge(e, t) {
  if (Ee(e, t))
    return e;
}
function or(e) {
  const t = ge(e.stiffness), n = ge(e.damping, !0), s = ge(e.mass), i = {
    ...e,
    stiffness: t ?? Sn,
    damping: n ?? xn,
    mass: s ?? $i,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (t ?? n ?? s) === void 0 && (e.duration !== void 0 || e.bounce !== void 0)
  };
  if (i.isTimeDefined) {
    if (e.visualDuration) {
      const r = Ds(e.bounce || 0), o = 2 * Math.PI / (e.visualDuration * 1.2) * Rs(r, 2 * Math.PI / 1.2);
      i.stiffness = o * o, i.damping = 2 * r * Math.sqrt(i.stiffness);
    } else
      Object.assign(i, rr(i)), i.isResolvedFromDuration = !0;
    (!Ee(i.stiffness) || !Ee(i.damping, !0)) && (i.stiffness = Sn, i.damping = xn);
  }
  return i;
}
function wn(e = Hi, t = Es) {
  const n = typeof e != "object" ? {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  } : e, s = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], r = { done: !1, value: s }, { stiffness: o, damping: a, mass: u, duration: c, isResolvedFromDuration: l, isTimeDefined: h } = or({ ...n }), f = (T) => l ? 0 : -/* @__PURE__ */ nt(T), m = a / (2 * Math.sqrt(o * u)), y = /* @__PURE__ */ nt(Math.sqrt(o / u)), A = m * y, g = {
    target: i,
    delta: i - s,
    velocity: f(n.velocity) || 0,
    restSpeed: 0,
    restDelta: 0
  }, x = () => {
    const T = Math.abs(g.delta) < 5;
    g.restSpeed = n.restSpeed || (T ? Ji : Qi), g.restDelta = n.restDelta || (T ? tr : er);
  };
  x();
  let P, D, R;
  if (m < 1) {
    const T = we(y, m), S = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    R = () => {
      S.A = (g.velocity + A * g.delta) / T, S.sinC = A * S.A + g.delta * T, S.cosC = A * g.delta - S.A * T;
    };
    const k = (G) => {
      G !== S.t && (S.t = G, S.env = Math.exp(-A * G), S.sin = Math.sin(T * G), S.cos = Math.cos(T * G));
    };
    P = (G) => (k(G), g.target - S.env * (S.A * S.sin + g.delta * S.cos)), D = (G) => (k(G), S.env * (S.sinC * S.sin + S.cosC * S.cos));
  } else if (m === 1) {
    P = (S) => g.target - Math.exp(-y * S) * (g.delta + (g.velocity + y * g.delta) * S);
    const T = { C: 0 };
    R = () => {
      T.C = g.velocity + y * g.delta;
    }, D = (S) => Math.exp(-y * S) * (y * T.C * S - g.velocity);
  } else {
    const T = y * Math.sqrt(m * m - 1), S = A - T, k = A + T, G = T < 1 || h ? 1 / 0 : 300 / T, w = (W, X) => Math.exp(X > G ? (A - W) * G - A * X : -W * X), F = { S: 0, F: 0 };
    R = () => {
      const W = (g.velocity + A * g.delta) / T;
      F.S = (g.delta + W) / 2, F.F = (g.delta - W) / 2;
    }, P = (W) => g.target - F.S * w(S, W) - F.F * w(k, W), D = (W) => S * F.S * w(S, W) + k * F.F * w(k, W);
  }
  R();
  const B = l && c || null, L = {
    calculatedDuration: B,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (T, S) => {
      g.target = T[T.length - 1], g.delta = g.target - T[0], g.velocity = f(S), n.restSpeed && n.restDelta || x(), L.calculatedDuration = B, r.done = !1, R();
    },
    velocity: (T) => /* @__PURE__ */ ot(D(T)),
    next: (T) => {
      const S = P(T);
      if (l)
        r.done = T >= c;
      else {
        const k = /* @__PURE__ */ ot(D(T));
        r.done = Math.abs(k) <= g.restSpeed && Math.abs(g.target - S) <= g.restDelta;
      }
      return r.value = r.done ? g.target : S, r;
    },
    toString: () => {
      const T = Math.min(nn(L), en), S = Ms((k) => L.next(T * k).value, T, 30);
      return T + "ms " + S;
    }
  };
  return L;
}
const ce = /* @__PURE__ */ Object.assign(wn, {
  applyToOptions: (e) => {
    const t = ws(e, 100, wn);
    return e.ease = t.ease, e.duration = /* @__PURE__ */ ot(t.duration), e.type = "keyframes", e;
  }
});
function se({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: i = 10, bounceStiffness: r = 500, modifyTarget: o, min: a, max: u, restDelta: c = 0.5, restSpeed: l }) {
  const h = e[0], f = {
    done: !1,
    value: h
  }, m = (T) => T < a || T > u, y = (T) => a === void 0 ? u : u === void 0 || Math.abs(a - T) < Math.abs(u - T) ? a : u;
  let A = n * t;
  const g = h + A, x = o ? o(g) : g;
  x !== g && (A = x - h);
  const P = (T) => -A * Math.exp(-T / s), D = (T) => {
    const S = P(T);
    f.done = Math.abs(S) <= c, f.value = f.done ? x : T ? x + S : h;
  };
  let R, B;
  const L = (T) => {
    m(f.value) && (R = T, B = ce({
      keyframes: [f.value, y(f.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -P(T) / s * 1e3,
      damping: i,
      stiffness: r,
      restDelta: c,
      restSpeed: l
    }));
  };
  return L(0), {
    calculatedDuration: null,
    next: (T) => {
      let S = !1;
      return !B && R === void 0 && (S = !0, D(T), L(T)), R !== void 0 && T >= R ? B.next(T - R) : (!S && D(T), f);
    }
  };
}
function ar(e, t, n) {
  const s = [], i = lt.mix || Je, r = e.length - 1;
  for (let o = 0; o < r; o++) {
    let a = (n == null ? void 0 : n(e[o], e[o + 1])) || i(e[o], e[o + 1]);
    if (t) {
      const u = Array.isArray(t) ? t[o] || Xt : t;
      a = Be(u, a);
    }
    s.push(a);
  }
  return s;
}
function cr(e, t, { clamp: n = !0, ease: s, mixer: i } = {}) {
  const r = e.length;
  if (r === 1)
    return () => t[0];
  if (r === 2 && t[0] === t[1])
    return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[r - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const a = ar(t, s, i), u = a.length, c = (l) => {
    if (o && l < e[0])
      return t[0];
    let h = 0;
    if (u > 1)
      for (; h < e.length - 2 && !(l < e[h + 1]); h++)
        ;
    const f = /* @__PURE__ */ Lt(e[h], e[h + 1], l);
    return a[h](f);
  };
  return n ? (l) => c(Tt(e[0], e[r - 1], l)) : c;
}
function Fs(e, t) {
  const n = e[e.length - 1];
  for (let s = 1; s <= t; s++) {
    const i = /* @__PURE__ */ Lt(0, t, s);
    e.push(bt(n, 1, i));
  }
}
function Rt(e) {
  const t = [0];
  return Fs(t, e.length - 1), t;
}
function lr(e, t) {
  return e.map((n) => n * t);
}
function ur(e, t) {
  return e.map(() => t || Xe).splice(0, e.length - 1);
}
function dt({ duration: e = 300, keyframes: t, times: n, ease: s = "easeInOut", mixer: i }) {
  const r = typeof t[0] == "number" ? void 0 : i, o = /* @__PURE__ */ Ye(s) ? s.map(Se) : Se(s) || Xe, a = {
    done: !1,
    value: t[0]
  };
  let u = -1;
  if (!r) {
    for (let h = 1; h < t.length; h++)
      if (t[h] !== t[h - 1]) {
        if (u >= 0) {
          u = -2;
          break;
        }
        u = h - 1;
      }
  }
  if (u >= 0) {
    const h = n && n.length === t.length ? n : Rt(t), f = h[u] * e, m = h[u + 1] * e, y = t[u], A = t[u + 1], g = Array.isArray(o) ? o[u] : o, x = (lt.mix || Je)(y, A), P = t.length - 2;
    return {
      calculatedDuration: e,
      next: (D) => (a.value = u && D < f ? x(0) : u < P && (D >= m || !e) ? typeof A == "number" ? A : x(1) : x(g(D >= m || !e ? 1 : D <= f ? 0 : (D - f) / (m - f))), a.done = D >= e, a)
    };
  }
  const c = lr(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === t.length ? n : Rt(t),
    e
  ), l = cr(c, t, {
    ease: Array.isArray(o) ? o : ur(t, o),
    mixer: r
  });
  return {
    calculatedDuration: e,
    next: (h) => (a.value = l(h), a.done = h >= e, a)
  };
}
const hr = 5;
function fr(e, t, n) {
  const s = Math.max(t - hr, 0);
  return /* @__PURE__ */ hs(n - e(s), t - s);
}
function Vs(e, t, n = 0) {
  return t <= 0 ? n : e.velocity ? e.velocity(t) : fr((s) => e.next(s).value, t, e.next(t).value);
}
function Wt(e, { repeat: t, repeatType: n = "loop" }, s, i = 1) {
  let r, o, a = 0;
  for (let l = 0; l < e.length; l++) {
    const h = e[l];
    h !== null && (a++ || (r = h), o = h);
  }
  const c = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : a - 1;
  return !c || s === void 0 ? c ? o : r : s;
}
const dr = {
  decay: se,
  inertia: se,
  tween: dt,
  keyframes: dt,
  spring: ce
};
function Cs(e) {
  typeof e.type == "string" && (e.type = dr[e.type]);
}
const pr = 40, sn = (e, t) => t - e > pr && !lt.useManualTiming ? t : e;
function mr(e, t) {
  return {
    kind: e,
    animation: t,
    timestamp: $.now(),
    frameTimestamp: at.timestamp,
    frameIsProcessing: at.isProcessing
  };
}
function ks(e, t, n) {
  const s = globalThis.__MOTION_INSPECT__;
  if (s)
    try {
      s({
        ...mr("animation-start", e),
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
const gr = (e) => e / 100, Ut = (e) => Math.round(e * 1e4) / 1e4;
class Pt extends le {
  constructor(t) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      var i, r;
      const { motionValue: n } = this.options, s = $.now();
      n && n.updatedAt !== s && this.tick(n.updatedAt = s), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (r = (i = this.options).onStop) == null || r.call(i));
    }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause(), ks(this, this.options);
  }
  initAnimation() {
    var h;
    const { options: t } = this;
    Cs(t);
    const { type: n = dt, repeat: s = 0, repeatDelay: i = 0, repeatType: r, velocity: o = 0 } = t;
    let { keyframes: a } = t;
    const u = n || dt;
    this.mixKeyframes = void 0, u !== dt && typeof a[0] != "number" && (this.mixKeyframes = Be(gr, ((h = t.mixer) == null ? void 0 : h.call(t, a[0], a[1])) || Je(a[0], a[1])), a = [0, 100]);
    const c = u(a === t.keyframes ? t : { ...t, keyframes: a });
    r === "mirror" && (this.mirroredGenerator = u({
      ...t,
      keyframes: [...a].reverse(),
      velocity: -o
    })), c.calculatedDuration === null && (c.calculatedDuration = nn(c));
    const { calculatedDuration: l } = c;
    this.calculatedDuration = l, this.resolvedDuration = l + i, this.totalDuration = this.resolvedDuration * (s + 1) - i, this.generator = c;
  }
  updateTime(t) {
    this.currentTime = this.holdTime ?? Math.round(t - this.startTime) * this.playbackSpeed;
  }
  tick(t, n = !1) {
    const { generator: s, totalDuration: i, calculatedDuration: r } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: o = 0, keyframes: a, type: u, onUpdate: c, finalKeyframe: l } = this.options;
    this.startTime === this.pendingStartTime && (this.startTime = sn(this.startTime, t)), this.pendingStartTime = void 0, this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
    const h = this.currentTime - o * (this.playbackSpeed >= 0 ? 1 : -1), f = this.playbackSpeed >= 0 ? h < 0 : h > i;
    this.currentTime = Math.max(h, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = i);
    const m = this.generate(this.currentTime, f);
    let { done: y } = m;
    f || (y = this.playbackSpeed >= 0 ? r < 1 / 0 ? this.currentTime >= i : y : this.currentTime <= 0);
    const A = this.holdTime === null && (this.state === "finished" || this.state === "running" && y);
    return A && u !== se && (m.value = Wt(a, this.options, l, this.speed)), c && c(m.value), A && this.finish(), m;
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
    const { generator: s, totalDuration: i, mixKeyframes: r, mirroredGenerator: o, resolvedDuration: a } = this, { keyframes: u, repeat: c, repeatType: l, repeatDelay: h } = this.options;
    let f = t, m = s;
    if (c) {
      const A = Math.min(t, i) / a;
      let g = Math.floor(A), x = A % 1;
      !x && A >= 1 && (x = 1), x === 1 && g--, g = Math.min(g, c + 1), !!(g % 2) && (l === "reverse" ? (x = 1 - x, h && (x -= h / a)) : l === "mirror" && (m = o)), f = Tt(0, 1, x) * a;
    }
    let y;
    return n ? (this.delayState.value = u[0], y = this.delayState) : y = m.next(f), r && !n && (y.value = r(y.value)), y;
  }
  get duration() {
    return /* @__PURE__ */ nt(this.calculatedDuration);
  }
  get iterationDuration() {
    return this.duration + /* @__PURE__ */ nt(this.options.delay ?? 0);
  }
  get time() {
    return /* @__PURE__ */ nt(this.currentTime);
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
    return Vs(this.generator, this.currentTime, this.options.velocity);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    n && this.driver && this.updateTime($.now()), this.playbackSpeed = t, n && this.driver && (this.time = /* @__PURE__ */ nt(this.currentTime));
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
    this.state = "paused", this.updateTime($.now()), this.holdTime = this.currentTime;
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
const yr = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function vr(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow")
    return e;
  const [s] = n.match(qe) || [];
  if (!s)
    return e;
  const i = n.replace(s, "");
  let r = yr.has(t) ? 1 : 0;
  return s !== n && (r *= 100), t + "(" + r + i + ")";
}
const Tr = /\b([a-z-]*)\(.*?\)/gu, De = {
  ...ft,
  getAnimatableNone: (e) => {
    const t = e.match(Tr);
    return t ? t.map(vr).join(" ") : e;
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
}, Is = {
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
  distance: M,
  translateX: M,
  translateY: M,
  translateZ: M,
  x: M,
  y: M,
  z: M,
  perspective: M,
  transformPerspective: M,
  opacity: Kt,
  originX: yn,
  originY: yn,
  originZ: M
}, yt = {
  // Border props
  borderWidth: M,
  borderTopWidth: M,
  borderRightWidth: M,
  borderBottomWidth: M,
  borderLeftWidth: M,
  borderRadius: M,
  borderTopLeftRadius: M,
  borderTopRightRadius: M,
  borderBottomRightRadius: M,
  borderBottomLeftRadius: M,
  // Positioning props
  width: M,
  maxWidth: M,
  height: M,
  maxHeight: M,
  top: M,
  right: M,
  bottom: M,
  left: M,
  inset: M,
  insetBlock: M,
  insetBlockStart: M,
  insetBlockEnd: M,
  insetInline: M,
  insetInlineStart: M,
  insetInlineEnd: M,
  // Spacing props
  padding: M,
  paddingTop: M,
  paddingRight: M,
  paddingBottom: M,
  paddingLeft: M,
  paddingBlock: M,
  paddingBlockStart: M,
  paddingBlockEnd: M,
  paddingInline: M,
  paddingInlineStart: M,
  paddingInlineEnd: M,
  margin: M,
  marginTop: M,
  marginRight: M,
  marginBottom: M,
  marginLeft: M,
  marginBlock: M,
  marginBlockStart: M,
  marginBlockEnd: M,
  marginInline: M,
  marginInlineStart: M,
  marginInlineEnd: M,
  // Typography
  fontSize: M,
  // Misc
  backgroundPositionX: M,
  backgroundPositionY: M,
  ...Is,
  zIndex: En,
  // SVG
  fillOpacity: Kt,
  strokeOpacity: Kt,
  numOctaves: En
}, br = {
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
}, Ar = (e) => br[e], Sr = /* @__PURE__ */ new Set([De, Re]);
let Dn, Rn, ye;
function Os(e, t) {
  if (e === Dn && t === Rn)
    return ye;
  let n = Ar(e);
  return Sr.has(n) || (n = ft), ye = n.getAnimatableNone ? n.getAnimatableNone(t) : void 0, Dn = e, Rn = t, ye;
}
function xr(e) {
  for (let t = 1; t < e.length; t++)
    e[t] ?? (e[t] = e[t - 1]);
}
const gt = (e) => e * 180 / Math.PI, Pe = (e) => {
  const t = gt(Math.atan2(e[1], e[0]));
  return Fe(t);
}, Mr = {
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
}, Fe = (e) => (e = e % 360, e < 0 && (e += 360), e), Pn = Pe, Fn = (e) => Math.hypot(e[0], e[1]), Vn = (e) => Math.hypot(e[4], e[5]), wr = {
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
  const s = (n[1] ? wr : Mr)[t], i = n[2].split(",").map((r) => parseFloat(r));
  return typeof s == "function" ? s(i) : i[s];
}
const Er = (e, t) => {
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
], Ft = /* @__PURE__ */ new Set([...ut, "pathRotation"]), kn = (e) => e === Vt || e === M, Dr = /* @__PURE__ */ new Set(["x", "y", "z"]), Rr = /* @__PURE__ */ ut.filter((e) => !Dr.has(e));
function Pr(e) {
  const t = [];
  return Rr.forEach((n) => {
    const s = e.getValue(n);
    if (s !== void 0) {
      const i = s.get(), r = n.startsWith("scale") ? 1 : 0;
      if (i === r)
        return;
      t.push([n, i]), s.set(r);
    }
  }), t;
}
const Fr = /* @__PURE__ */ new Set(["bottom", "right"]);
function In(e, t, n, s, i, r) {
  const o = parseFloat(e);
  if (!isNaN(o))
    return o;
  const { min: a, max: u } = t()[n], c = u - a;
  return r === "border-box" ? c : c - parseFloat(s) - parseFloat(i);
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
function Ns() {
  if (Ce) {
    const e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    vt.forEach((i) => {
      i.needsMeasurement && (e.push(i), t.add(i.element), Fr.has(i.name) && n.add(i.element));
    });
    const s = /* @__PURE__ */ new Map();
    n.forEach((i) => {
      const r = Pr(i);
      r.length && (s.set(i, r), i.render());
    }), e.forEach((i) => i.measureInitialState()), t.forEach((i) => {
      i.render();
      const r = s.get(i);
      r && r.forEach(([o, a]) => {
        var u;
        (u = i.getValue(o)) == null || u.set(a);
      });
    }), e.forEach((i) => i.measureEndState()), e.forEach((i) => {
      i.suspendedScrollY !== void 0 && window.scrollTo(0, i.suspendedScrollY);
    });
  }
  Ce = !1, Ve = !1, vt.forEach((e) => e.complete(ke)), vt.clear();
}
function _s() {
  vt.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (Ce = !0);
  });
}
function Vr() {
  ke = !0, _s(), Ns(), ke = !1;
}
function Cr(e, t, n) {
  if (typeof e == "string") {
    if (ls(e) || us(e))
      return parseFloat(e);
    if (!ft.test(e) && ft.test(n))
      return Os(t, n);
  }
  return e ?? void 0;
}
class Ls {
  constructor(t, n, s, i, r, o = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = s, this.motionValue = i, this.element = r, this.isAsync = o;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (vt.add(this), Ve || (Ve = !0, st.read(_s), st.resolveKeyframes(Ns))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: s, motionValue: i } = this;
    if (t[0] === null) {
      const r = i == null ? void 0 : i.get(), o = t[t.length - 1];
      if (r !== void 0)
        t[0] = r;
      else if (s && n) {
        const a = Cr(s.readValue(n, o), n, o);
        a !== void 0 && (t[0] = a);
      }
      t[0] === void 0 && (t[0] = o), i && r === void 0 && i.set(t[0]);
    }
    xr(t);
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
function Ks(e, t, n) {
  jt(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
const kr = {};
function Bs(e, t) {
  const n = /* @__PURE__ */ li(e);
  return () => kr[t] ?? n();
}
const Ir = /* @__PURE__ */ Bs(() => window.ScrollTimeline !== void 0, "scrollTimeline"), on = /* @__PURE__ */ Bs(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), xt = ([e, t, n, s]) => `cubic-bezier(${e}, ${t}, ${n}, ${s})`, Ie = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ xt([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ xt([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ xt([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ xt([0.33, 1.53, 0.69, 0.99])
};
function Ws(e, t) {
  if (e)
    return typeof e == "function" ? on() ? Ms(e, t) : "ease-out" : /* @__PURE__ */ ze(e) ? xt(e) : Array.isArray(e) ? e.map((n) => Ws(n, t) || Ie.easeOut) : Ie[e];
}
function Or(e, t, n, { delay: s = 0, duration: i = 300, repeat: r = 0, repeatType: o = "loop", ease: a = "easeOut", times: u } = {}, c = void 0) {
  const l = {
    [t]: n
  };
  u && (l.offset = u);
  const h = Ws(a, i);
  Array.isArray(h) && (l.easing = h);
  const f = {
    delay: s,
    duration: i,
    easing: Array.isArray(h) ? "linear" : h,
    fill: "both",
    iterations: r + 1,
    direction: o === "reverse" ? "alternate" : "normal"
  };
  return c && (f.pseudoElement = c), e.animate(l, f);
}
function an(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function Nr({ type: e, ...t }) {
  return an(e) && on() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class _r extends le {
  constructor(t) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t)
      return;
    const { element: n, name: s, keyframes: i, pseudoElement: r, allowFlatten: o = !1, finalKeyframe: a, onComplete: u } = t;
    this.isPseudoElement = !!r, this.allowFlatten = o, this.options = t;
    const c = Nr(t);
    this.animation = Or(n, s, i, c, r), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = this.onFinish = () => {
      var l;
      if (this.animation.onfinish = null, this.finishedTime = this.time, !r) {
        const h = Wt(i, this.options, a, this.speed);
        (l = this.updateMotionValue) == null || l.call(this, h), Ks(n, s, h), this.animation.cancel();
      }
      u == null || u(), this.notifyFinished();
    }, ks(this, t, c);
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
    return /* @__PURE__ */ nt(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ nt(t);
  }
  get time() {
    return /* @__PURE__ */ nt(Number(this.animation.currentTime) || 0);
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
    return this.allowFlatten && ((i = this.animation.effect) == null || i.updateTiming({ easing: "linear" })), this.animation.onfinish = this.onFinish = null, t && Ir() ? (this.animation.timeline = t, n == null || n(this.animation), Xt) : s(this);
  }
}
const Us = {
  anticipate: ms,
  backInOut: ps,
  circInOut: gs
};
function Lr(e) {
  return e in Us;
}
function Kr(e) {
  typeof e.ease == "string" && Lr(e.ease) && (e.ease = Us[e.ease]);
}
const ie = 10;
class Br extends _r {
  constructor(t) {
    Kr(t), Cs(t), super(t), t.startTime !== void 0 && t.autoplay !== !1 && (this.startTime = t.startTime), this.options = t;
  }
  /**
   * The animation's time now, in ms. Wall-clock rather than WAAPI's
   * currentTime while running, as under CPU load currentTime may not
   * reflect the actual elapsed time, causing incorrect sampling and
   * visual jumps.
   */
  elapsed() {
    return this.state === "running" ? ($.now() - this.startTime) * this.speed : this.time * 1e3;
  }
  /**
   * The value at a time, from a renderless JS animation.
   */
  sample(t) {
    if (!this.sampler) {
      const { motionValue: n, onUpdate: s, onComplete: i, onPlay: r, onStop: o, element: a, ...u } = this.options;
      this.sampler = new Pt({ ...u, autoplay: !1 }), this.sampler.stop();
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
    const { speed: r } = this, o = this.elapsed(), a = this.state === "running" && r ? Tt(0, ie, o) : 0, u = this.sample(o);
    s && i && Ks(s, i, u), n.setWithVelocity(this.sample(o - a * Math.sign(r)), u, a / Math.abs(r || 1));
  }
}
const _n = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && // It's animatable if we have a string
(ft.test(e) || e === "0") && // And it contains numbers and/or colors
!e.startsWith("url("));
function Wr(e) {
  const t = e[0];
  if (e.length === 1)
    return !0;
  for (let n = 0; n < e.length; n++)
    if (e[n] !== t)
      return !0;
}
function Ur(e, t, n, s) {
  const i = e[0];
  if (i === null)
    return !1;
  if (t === "display" || t === "visibility")
    return !0;
  const r = e[e.length - 1], o = _n(i, t), a = _n(r, t);
  return !o || !a ? !1 : Wr(e) || (n === "spring" || an(n)) && s;
}
function Oe(e) {
  e.duration = 0, e.type = "keyframes";
}
const Ln = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform"
]), Gr = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function Xr(e) {
  for (let t = 0; t < e.length; t++)
    if (typeof e[t] == "string" && Gr.test(e[t]))
      return !0;
  return !1;
}
const Gs = ({ mixer: e, keyframes: t }) => e && typeof t[0] != "number" && t.some((n, s) => s && e(t[s - 1], n)), Kn = /* @__PURE__ */ new Set([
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
]), Xs = () => !lt.useManualTiming && Object.hasOwnProperty.call(Element.prototype, "animate");
function Yr(e) {
  var h;
  const { motionValue: t, name: n, repeatDelay: s, repeatType: i, damping: r, type: o, keyframes: a } = e;
  if (!n || !(Ln.has(n) || Kn.has(n)))
    return !1;
  const u = (h = t == null ? void 0 : t.owner) == null ? void 0 : h.current;
  if (!(u instanceof HTMLElement) && !(u instanceof SVGElement))
    return !1;
  const { onUpdate: c, transformTemplate: l } = t.owner.getProps();
  return Xs() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (Ln.has(n) || Kn.has(n) && Xr(a)) && (n !== "transform" || !l) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !c && !s && i !== "mirror" && r !== 0 && o !== "inertia" && !Gs(e);
}
const Gt = (e, t) => t && typeof e == "number" ? t.transform(e) : e, zr = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
};
ut.length;
const Bn = {}, Ne = (e, t, n = Gt(t, Is[e])) => (Bn[e] || (Bn[e] = (zr[e] || e) + "(")) + n + ")", _e = (e, t) => (typeof t == "number" ? t : parseFloat(t)) === (e.startsWith("scale") ? 1 : 0), re = /* @__PURE__ */ new WeakMap(), jr = 200, Ys = 1e-3, qr = 0.1, $r = 1e-3, Zr = 100, Wn = 100, Hr = /* @__PURE__ */ new Set(["linear", "easeIn", "easeOut", "easeInOut"]), Jr = (e) => Hr.has(e), Un = /* @__PURE__ */ new WeakMap(), Qr = (e, t) => {
  let n = Un.get(e);
  return (n == null ? void 0 : n[0]) !== t && (n = [
    t,
    "linear(" + Rt(Array(t + 1)).map((s) => Ut(e(s)) + " " + Ut(s * 100) + "%") + ")"
  ], Un.set(e, n)), n[1];
}, Gn = (e, t) => Math.min(jr, Math.max(2, Math.ceil((t - e) / ie))), Nt = (e, t) => Math.abs(e - t) <= Ys, Te = (e, t) => e - t, Xn = (e, t, n) => Rt(Array(n + 1)).map((s) => bt(e, t, s)), ee = (e) => e.motionValue.owner, oe = (e) => re.get(e), Yn = ({ state: e }) => e === "idle" || e === "finished", Mt = (e, t) => {
  var n;
  return e.latestValues ? e.latestValues[t] : (n = e.getValue(t)) == null ? void 0 : n.get();
}, to = ({ name: e, motionValue: t }) => {
  var n;
  return e && ut.includes(e) && ((n = t == null ? void 0 : t.owner) == null ? void 0 : n.current) instanceof HTMLElement && Xs() && on();
};
function eo(e) {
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
    !Gs(e)
  );
}
class no {
  constructor(t, n, s, i) {
    this.element = t, this.update = n, this.makeDriver = s, this.animation = i;
  }
  get js() {
    return this.driver || (this.driver = this.makeDriver(this.update));
  }
  now() {
    return this.driver || this.makeDriver !== tn ? this.js.now() : at.isProcessing ? at.timestamp : $.now();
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
class so extends Pt {
  constructor(t) {
    const n = ee(t).current, { driver: s = tn } = t;
    let i;
    const r = eo(t);
    t.driver = (u) => new no(n, u, s, i), super(t), i = this;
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
    return this.isAccelerated() ? this.sampleAt($.now()) : void 0;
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
    for (let c = 1; c < t.length; c++)
      if (t[c] !== t[c - 1]) {
        if (r >= 0)
          return;
        r = c - 1;
      }
    let { ease: o } = this.options;
    /* @__PURE__ */ Ye(o) && (o = o[r]);
    const a = this.offsets(), u = (c) => this.startTime + (i + a[c] * this.totalDuration) / this.speed;
    if (r >= 0) {
      const c = /* @__PURE__ */ ze(o) ? xt(o) : Jr(o) ? Ie[o] : Se(o);
      return [
        u(r),
        u(r + 1),
        typeof c == "string" || Nt(c(0), 0) && Nt(c(1), 1) ? c : void 0
      ];
    }
  }
  /**
   * The timestamps between two timestamps where this reaches a
   * keyframe or starts a repeat, where it can turn or jump.
   */
  boundaries(t, n) {
    const { startTime: s, speed: i, resolvedDuration: r, options: o } = this, { delay: a = 0, repeat: u = 0, repeatDelay: c = 0, repeatType: l, type: h } = o, f = (h || dt) === dt ? this.offsets() : [0, 1], m = s + a / i, y = [];
    if (this.holdTime !== null || !(r > 0))
      return y;
    for (let A = Math.max(0, Math.floor((t - m) * i / r)); A <= u; A++) {
      const g = m + A * r / i;
      if (g > n)
        break;
      for (const x of f) {
        const P = g + (A % 2 && l && l !== "loop" ? 1 - x : x) * (r - c) / i;
        P > t && P < n && y.push(P);
      }
    }
    return y;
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
    const t = $.now(), n = this.sampleAt(t, !0);
    this.options.motionValue.setWithVelocity(this.holdTime === null ? this.sampleAt(t - ie, !0) : n, n, ie);
  }
  play() {
    this.isStopped || ((this.group || ro(ee(this.options))).tracks.add(this), super.play());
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
    t && !t.isJS && this.tick($.now());
  }
  /**
   * Without a tick to rebase it, a held time still includes the delay,
   * so take it off here, as a JS animation does on its next tick.
   */
  get time() {
    return this.isAccelerated() ? /* @__PURE__ */ nt(Tt(0, this.totalDuration, this.at($.now()) - (this.options.delay || 0))) : super.time;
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
const io = (e) => {
  It || queueMicrotask(() => {
    const t = It;
    It = void 0, t.forEach((n) => n());
  }), (It || (It = [])).push(e);
};
function ro(e) {
  const t = e.current, n = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  let i = {}, r = [], o = /* @__PURE__ */ new Map(), a = [], u = !1, c = !1, l = !1, h = !1, f = -1 / 0, m, y = 1 / 0, A;
  const g = (p) => {
    for (const d of n)
      if (d.name === p)
        return !0;
  }, x = (p, d) => {
    const b = {};
    for (const v of p === void 0 ? ut : r) {
      const E = s.get(v), I = p === void 0 ? Mt(e, v) : E ? E.sampleAt(d > p && !E.timing()[1] ? d : p) : i[v];
      I !== void 0 && (b[v] = I);
    }
    return b;
  }, P = (p, d) => {
    let b = "";
    for (const v in p) {
      const E = p[v];
      (!d || !_e(v, E)) && (b += Ne(v, E) + " ");
    }
    return (d ? b.trim() : b) || "none";
  }, D = (p, d) => P(x(p, d)), R = (p = x()) => {
    t.style.transform = P(p, !0);
  }, B = (p) => {
    p.onfinish = p.oncancel = null, p.cancel();
  }, L = (p = !0) => {
    clearTimeout(m), y = 1 / 0, A = void 0, p && R(), a.forEach(({ animation: d }) => B(d)), a = [];
  }, T = (p, d) => new Animation(new KeyframeEffect(t, p, d)), S = (p, d, b = 1 / 0) => {
    const v = { animation: p, offset: d, end: b };
    p.startTime = $.now() + d, b < 1 / 0 && (p.onfinish = () => {
      v.isDone = !0, a.some((E) => E.end === 1 / 0) && (B(p), a = a.filter((E) => E !== v)), Y.schedule(!1);
    }), p.oncancel = () => a.includes(v) && Y.demote(), a.push(v);
  }, k = (p, d, b) => {
    const v = (I, O) => Math.abs(p(O) - p(I)), E = v(d, b);
    for (; b - d > 0.01; ) {
      const I = (d + b) / 2;
      v(d, I) > v(I, b) ? b = I : d = I;
    }
    return v(d, b) > E / 2 ? [d, b] : [];
  }, G = (p, d, b, v) => {
    const E = Gn(d, b);
    if (v.length * 4 > E)
      return;
    let I;
    for (const C of p) {
      const K = C.numberAt(d), z = (C.numberAt((d + b) / 2) - K) / (C.numberAt(b) - K);
      if (z === z) {
        if (I === void 0)
          I = z;
        else if (!Nt(z, I))
          return;
      }
    }
    const O = Xn(d, b, E).concat(v).sort(Te), U = (C) => /* @__PURE__ */ Lt(d, b, C);
    let N, _;
    for (const C of p) {
      const K = C.numberAt(d), z = O.map((et) => C.numberAt(et) - K), it = z[z.length - 1], Q = z.some((et) => Math.abs(et) * Ys > Math.abs(it)) ? 0 : it, pt = z.map((et) => Q ? et / Q : et);
      if (Q && !N)
        N = pt, _ = (et) => (C.numberAt(et) - K) / Q;
      else if (pt.some((et, $t) => !Nt(et, Q && N[$t])))
        return;
    }
    if (!N || N.every((C, K) => Nt(C, U(O[K]))))
      return "linear";
    const q = [], j = (C, K = _(C)) => q.push(Ut(K) + " " + Ut(U(C) * 100) + "%");
    return N.forEach((C, K) => {
      K && Math.abs(C - N[K - 1]) > 0.2 && k(_, O[K - 1], O[K]).forEach((z) => j(z)), j(O[K], C);
    }), "linear(" + q + ")";
  }, w = (p, d, b, v) => {
    const E = [d], I = [];
    let O = b, U = d;
    for (const C of p) {
      const K = C.tween();
      if ((K == null ? void 0 : K[2]) !== "linear") {
        const [z, it] = C.timing(), [Q, pt] = K || [d, it ? b : z];
        O = Math.min(O, Q), U = Math.max(U, pt), I.push(C);
      }
    }
    O = Math.max(d, O), U = Math.min(b, U);
    const N = (C, K) => I.every((z) => !(Math.abs(z.numberAt((C + K) / 2) - (z.numberAt(C) + z.numberAt(K)) / 2) > (z.name.startsWith("scale") ? $r : qr))), _ = (C, K, z) => {
      if (K - C < 1 || N(C, K))
        E.push(K);
      else if (z < 4)
        _(C, (C + K) / 2, z + 1), _((C + K) / 2, K, z + 1);
      else {
        for (const it of p)
          E.push(...k((Q) => it.numberAt(Q), C, K));
        E.push(K);
      }
    }, q = U > O ? Xn(O, U, Math.ceil((U - O) / 100)) : [];
    q.push(b);
    for (const C of v)
      q.push(C, Math.min(C + 0.01, b));
    let j = d;
    for (const C of q.sort(Te))
      C > j && _(j, C, 0), j = C;
    return E.sort(Te);
  }, F = (p) => {
    let d;
    for (const b of p) {
      const v = b.tween();
      if (!v || d && (Math.abs(v[0] - d[0]) > 1 || Math.abs(v[1] - d[1]) > 1))
        return;
      d = [
        v[0],
        v[1],
        !d || v[2] === d[2] ? v[2] : void 0
      ];
    }
    return d;
  }, W = (p, d, b, v, E = { fill: "both" }, I) => {
    const O = v ? [] : p.flatMap((j) => j.boundaries(d, b)), U = v || G(p, d, b, O), N = U ? [d, b] : w(p, d, b, O), _ = N.map((j) => D(j, I));
    let q = { transform: _ };
    return U || (q.offset = N.map((j) => /* @__PURE__ */ Lt(d, b, j))), _.every((j) => j === _[0]) && (R(x(d, I)), q = null), T(q, {
      ...E,
      duration: b - d,
      easing: U || "linear"
    });
  }, X = (p) => {
    const d = $.now() + p;
    d < y && (clearTimeout(m), y = d, m = setTimeout(() => {
      y = 1 / 0, Y.schedule(!1);
    }, p));
  }, H = (p) => {
    let d = p, b = 0, v = 0;
    const E = [], I = [], O = /* @__PURE__ */ new Set();
    s.clear(), o = /* @__PURE__ */ new Map();
    for (const N of n) {
      s.set(N.name, N);
      const [_, q] = N.timing(), j = _ === 1 / 0;
      if (o.set(N, [N.at(p), N.speed, j]), !j) {
        if (N.speed < 0)
          return;
        if (q) {
          if (b) {
            const C = (_ - v) / q;
            if (Math.abs(q - b) > 1 || Math.abs(C - Math.round(C)) * b > 1)
              return;
          } else
            b = q, v = _;
          I.push(N);
        } else
          O.add(_);
        E.push(N), d = Math.max(d, _);
      }
    }
    i = {}, r = ut.filter((N) => {
      if (s.has(N))
        return !0;
      const _ = i[N] = Mt(e, N);
      return _ !== void 0 && !_e(N, _);
    }), L(!1);
    const U = !b && F(E);
    try {
      if (d > p) {
        let N;
        if (U && U[1] > p) {
          const [_, q, j] = U;
          if (_ - p > Wn)
            return E.forEach((C) => C.sync()), X(A = _ - p - Wn), !0;
          N = typeof j == "string" ? j : j ? Qr(j, Gn(_, q)) : G(E, _, q, []), N && S(W(E, _, q, N, {
            fill: "both",
            endDelay: d - q
          }), _ - p, d - _);
        }
        N || S(W(E, p, d), 0, d - p), O.forEach((_) => _ < d - 1 && S(T(null, { duration: _ - p }), 0, _ - p));
      }
      if (b) {
        const N = v + Math.floor((d - v) / b) * b;
        S(W(I, N, N + b, void 0, {
          iterations: 1 / 0,
          iterationStart: (d - N) / b,
          /**
           * It must not fill backwards over the finite part
           * that runs before it.
           */
          fill: "forwards"
        }, d), d - p);
      }
    } catch {
      return;
    }
    return a.length || L(), !0;
  }, tt = (p, d) => {
    let b, v = 0;
    for (const E of n) {
      const I = o.get(E);
      if (!I)
        return !1;
      const [O, U, N] = I, _ = E.at(p), q = E.timing()[0] === 1 / 0;
      if (N) {
        if (q && (_ === O || !a.length))
          continue;
        return !1;
      }
      const j = (_ - O) / U, C = q ? 0 : E.speed / U;
      if (b === void 0)
        b = j, v = C;
      else if (Math.abs(j - b) > 1 || C !== v)
        return !1;
    }
    if (b === void 0)
      return !0;
    if (!a.length) {
      if (A === void 0 || d && v)
        return !1;
      if (v) {
        const E = (A - b) / v;
        if (E < 1)
          return !1;
        X(E);
      }
      return !0;
    }
    for (const { offset: E, end: I, isDone: O } of a) {
      const U = b - E;
      if (I < 1 / 0 && (O ? U < I - 1 : U < 0 && (d || E <= 0) || U >= I))
        return !1;
    }
    for (const { animation: E, offset: I, isDone: O } of a) {
      if (O)
        continue;
      const U = b - I;
      v && E.updatePlaybackRate && E.playState === "running" && Math.abs(Number(E.currentTime) - U) < 20 ? E.playbackRate !== v && E.updatePlaybackRate(v) : v ? (E.playbackRate !== v && (E.playbackRate = v), E.startTime = p - U / v) : (E.startTime = null, E.currentTime = U);
    }
    return !0;
  }, V = () => n.size ? !1 : (l = !0, oe(t) === Y && re.delete(t), Y.isJS || L(), !0), J = () => {
    const p = $.now();
    if (Y.isJS || (Y.isFinishing = !0, n.forEach((v) => {
      const [E, I] = v.timing();
      v.state === "running" && v.speed > 0 && !I && E <= p + 1 && (v.complete(), i[v.name] = Mt(e, v.name), o.has(v) || (u = !0));
    }), Y.isFinishing = !1), c = !1, l || (n.forEach((v) => Yn(v) && n.delete(v)), V()))
      return;
    for (const v of n)
      if (!v.canAccelerate)
        return Y.demote(!0);
    Y.isJS && (Y.isJS = !1, u = !0, n.forEach((v) => v.stopJS()));
    const d = u, b = h;
    if (u = h = !1, d || !tt(p, b)) {
      if (b) {
        if (p - f < Zr)
          return Y.demote();
        f = p;
      }
      if (!H(p))
        return Y.demote();
    } else if (A !== void 0 && !b)
      return;
    n.forEach((v) => v.timing()[0] === 1 / 0 && v.sync());
  }, Y = {
    tracks: n,
    isJS: !1,
    isFinishing: !1,
    schedule(p, d) {
      l || (u || (u = p), h || (h = !!d), c || (c = !0, at.isProcessing ? st.render(J, !1, !0) : io(J)));
    },
    /**
     * End the group now, rather than when it next builds, so the
     * element's transform is the caller's again as soon as its last
     * animation is stopped.
     */
    release(p) {
      Yn(p) && n.delete(p), V() || Y.schedule(!0);
    },
    /**
     * An outside write. Rebuild once, but if it keeps happening, move
     * to the main thread.
     */
    check() {
      if (!Y.isJS) {
        for (const p in i)
          if (Mt(e, p) !== i[p] && !g(p))
            return Y.schedule(!0, !0);
      }
    },
    demote(p) {
      if (!(Y.isJS || l))
        return n.forEach((d) => {
          d.isAccelerated() && d.sync(), p || (d.canAccelerate = !1);
        }), Y.isJS = !0, o = /* @__PURE__ */ new Map(), L(), n.forEach((d) => {
          var b;
          return d.state === "running" && ((b = d.js) == null ? void 0 : b.start());
        }), !0;
    }
  };
  return re.set(t, Y), Y;
}
class oo extends le {
  constructor(t) {
    var u;
    super(), this.stop = () => {
      var c, l;
      this._animation && (this._animation.stop(), (c = this.stopTimeline) == null || c.call(this)), (l = this.keyframeResolver) == null || l.cancel();
    }, this.createdAt = $.now();
    const { keyframes: n, name: s, motionValue: i, element: r } = t, o = t;
    o.autoplay ?? (o.autoplay = !0), o.delay ?? (o.delay = 0), o.type ?? (o.type = "keyframes"), o.repeat ?? (o.repeat = 0), o.repeatDelay ?? (o.repeatDelay = 0), o.repeatType ?? (o.repeatType = "loop");
    const a = (r == null ? void 0 : r.KeyframeResolver) || Ls;
    this.keyframeResolver = new a(n, (c, l, h) => this.onKeyframesResolved(c, l, o, !h), s, i, r), (u = this.keyframeResolver) == null || u.scheduleResolve();
  }
  onKeyframesResolved(t, n, s, i) {
    var g, x;
    this.keyframeResolver = void 0;
    const { name: r, type: o, velocity: a, delay: u, isHandoff: c, onUpdate: l } = s;
    this.resolvedAt = $.now();
    const h = Ur(t, r, o, a);
    h || ((lt.instantAnimations || !u) && (l == null || l(Wt(t, s, n))), t[0] = t[t.length - 1], Oe(s), s.repeat = 0);
    const { onComplete: f } = s;
    s.finalKeyframe = n, s.keyframes = t, s.onComplete = () => {
      f == null || f(), this.notifyFinished();
    };
    const m = h && !c && Yr(s), y = !m && to(s);
    i && (m || y || this.resolvedAt !== this.createdAt) && (s.startTime ?? (s.startTime = sn(this.createdAt, this.resolvedAt)));
    let A;
    if (m) {
      s.element = (x = (g = s.motionValue) == null ? void 0 : g.owner) == null ? void 0 : x.current;
      try {
        A = new Br(s);
      } catch {
        A = new Pt(s);
      }
    } else y ? A = new so(s) : A = new Pt(s);
    this.pendingTimeline && (this.stopTimeline = A.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = A;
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
    return this._animation || ((t = this.keyframeResolver) == null || t.resume(), Vr()), this._animation;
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
class ao {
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
class qn extends ao {
  then(t, n) {
    return this.finished.finally(t).then(() => {
    });
  }
}
const $n = 30, co = (e) => !isNaN(parseFloat(e));
class _t {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(t, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      const i = $.now();
      if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && (this.dirty(), this.dependents))
        for (const r of this.dependents)
          r.dirty();
    }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = $.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = co(this.current));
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
    st.read(() => {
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
    n && (this.updatedAt = $.now(), this.stop()), this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, (s = this.stopPassiveEffect) == null || s.call(this);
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
    const t = $.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > $n)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, $n);
    return /* @__PURE__ */ hs(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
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
function lo(e, t) {
  if (e != null && e.inherit && t) {
    const { inherit: n, ...s } = e;
    return { ...t, ...s };
  }
  return e;
}
function uo(e, t) {
  const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
  return n !== e ? lo(n, e) : n;
}
const ho = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, fo = (e) => ({
  type: "spring",
  stiffness: 550,
  damping: e === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), po = {
  type: "keyframes",
  duration: 0.8
}, mo = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, go = (e, { keyframes: t }) => t.length > 2 ? po : Ft.has(e) ? e.startsWith("scale") ? fo(t[1]) : ho : mo, yo = /* @__PURE__ */ new Set([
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
function vo(e) {
  for (const t in e)
    if (!yo.has(t))
      return !0;
  return !1;
}
const zs = (e, t, n, s = {}, i, r) => (o) => {
  const a = uo(s, e) || {}, u = a.delay || s.delay || 0;
  let { elapsed: c = 0 } = s;
  c = c - /* @__PURE__ */ ot(u);
  const l = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: t.getVelocity(),
    ...a,
    delay: -c,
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
  vo(a) || Object.assign(l, go(e, l)), l.duration && (l.duration = /* @__PURE__ */ ot(l.duration)), l.repeatDelay && (l.repeatDelay = /* @__PURE__ */ ot(l.repeatDelay)), l.from !== void 0 && (l.keyframes[0] = l.from);
  let h = !1;
  if ((l.type === !1 || l.duration === 0 && !l.repeatDelay) && (Oe(l), l.delay === 0 && (h = !0)), (lt.instantAnimations || lt.skipAnimations || i != null && i.shouldSkipAnimations || a.skipAnimations) && (h = !0, Oe(l), l.delay = 0), l.allowFlatten = !a.type && !a.ease, h && t.get() !== void 0) {
    const f = Wt(l.keyframes, a);
    if (f !== void 0) {
      st.update(() => {
        l.onUpdate(f), l.onComplete();
      });
      return;
    }
  }
  return a.isSync ? new Pt(l) : new oo(l);
}, To = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function bo(e) {
  const t = To.exec(e);
  if (!t)
    return [,];
  const [, n, s, i] = t;
  return [`--${n ?? s}`, i];
}
function js(e, t, n = 1) {
  const [s, i] = bo(e);
  if (!s)
    return;
  const r = window.getComputedStyle(t).getPropertyValue(s);
  if (r) {
    const o = r.trim();
    return ls(o) ? parseFloat(o) : o;
  }
  return je(i) ? js(i, t, n + 1) : i;
}
const qs = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...ut
]), qt = (e) => !!(e && e.getVelocity), Ao = {
  test: (e) => e === "auto",
  parse: (e) => e
}, So = (e) => (t) => t.test(e), xo = [Vt, M, Et, ct, wi, Mi, Ao], Zn = (e) => xo.find(So(e));
function Mo(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || us(e) : !0;
}
const wo = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Eo(e, t, n) {
  let s = 0, i;
  for (; s < e.length && !i; ) {
    const r = e[s];
    typeof r == "string" && !wo.has(r) && Vi(r) && (i = e[s]), s++;
  }
  if (i && n)
    for (const r of t)
      e[r] !== i && (e[r] = Os(n, i));
}
class Do extends Ls {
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
    for (let l = 0; l < t.length; l++) {
      let h = t[l];
      if (typeof h == "string" && (h = h.trim(), je(h))) {
        const f = js(h, n.current);
        f !== void 0 && (t[l] = f), l === t.length - 1 && (this.finalKeyframe = h);
      }
    }
    if (this.resolveNoneKeyframes(), !qs.has(s) || t.length !== 2)
      return;
    const [i, r] = t;
    if (typeof i == "number" && typeof r == "number")
      return;
    const o = Zn(i), a = Zn(r), u = he(i), c = he(r);
    if (u !== c && ve[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (o !== a)
      if (kn(o) && kn(a))
        for (let l = 0; l < t.length; l++) {
          const h = t[l];
          typeof h == "string" && (t[l] = parseFloat(h));
        }
      else ve[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, s = [];
    for (let i = 0; i < t.length; i++)
      (t[i] === null || Mo(t[i])) && s.push(i);
    s.length && Eo(t, s, n);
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
function Ro(e) {
  $s(e), cn.unshift(e);
}
function $s(e) {
  ae(cn, e);
}
function Po(e) {
  return cn.find((t) => t.test(e));
}
function Zs(e, t, n = {}, s) {
  const i = [], { velocity: r, path: o } = n, a = n.reduceMotion ?? (s == null ? void 0 : s.shouldReduceMotion);
  o != null && o.animateValues && s && (t = { ...t }, o.animateValues(e, t, n, 0, i));
  for (const c in t) {
    if (c === "transition" || c === "transitionEnd")
      continue;
    const l = t[c];
    if (l === void 0)
      continue;
    const h = e(c), f = h.get();
    if (f !== void 0 && !h.isAnimating() && !Array.isArray(l) && l === f && !r) {
      st.update(() => h.set(l));
      continue;
    }
    h.run(zs(c, h, l, a && qs.has(c) ? { type: !1 } : n, s)), h.animation && i.push(h.animation);
  }
  const { transitionEnd: u } = t;
  if (u) {
    const c = () => st.update(() => {
      for (const l in u)
        e(l).set(u[l]);
    });
    i.length ? Promise.all(i).then(c) : c();
  }
  return i;
}
function Hs(e, t, n, s, i) {
  let r, o = !1;
  const a = Zs((u) => {
    let c = (r == null ? void 0 : r[u]) ?? e.get(t, u);
    if (!c) {
      let l;
      if (!i) {
        const h = n[u];
        l = Fo(h) ?? e.read(t, u, h);
      }
      c = Ct(l, { owner: i }), o ? e(t, { [u]: c }) : (r || (r = {}))[u] = c;
    }
    return c;
  }, n, s, i);
  return o = !0, r && e(t, r), a;
}
function Fo(e) {
  const t = Array.isArray(e) ? e[0] : void 0;
  return t === null ? void 0 : t;
}
function Js(e) {
  return Ke(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
function ln(e) {
  return Ke(e) && "ownerSVGElement" in e;
}
const rt = {};
function Vo(e) {
  var t;
  return (t = rt.current) == null || t.add(e), e;
}
const Co = (e) => rt.current ? rt.current.bind(e) : e;
function Qs(e, t, n) {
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
class ko {
  /**
   * @param step - The frameloop step renders are scheduled in. Defaults
   * to `frame.render`. Effects that feed a render loop running in
   * `frame.render` (GPU scenes) should write in `frame.preRender`.
   */
  constructor(t = st.render) {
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
    var u;
    if ((u = this.values.get(t)) == null || u.onRemove(), i)
      for (const c of this.values.values())
        c.value === i && (s = c.render);
    const r = () => s && this.schedule(s);
    n.get() !== void 0 && r();
    const o = n.on("change", r), a = () => {
      var c;
      o(), s && !i && this.cancel(s), ((c = this.values.get(t)) == null ? void 0 : c.onRemove) === a && this.values.delete(t);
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
    const a = s.get(r) ?? new ko(t);
    s.set(r, a);
    const u = [];
    for (const c in o) {
      const l = o[c], h = e(r, a, c, l);
      u.push(h);
    }
    return () => {
      for (const c of u)
        c();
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
function Io(e) {
  var r;
  let t = "";
  const { transformKeys: n = [], transformValues: s = {} } = e;
  for (let o = 0; o < n.length; o++) {
    const a = n[o], u = s[a].getCurrent();
    u !== void 0 && (_e(a, u) || (t += (t && " ") + Ne(a, u)));
  }
  const i = (r = e.get("pathRotation")) == null ? void 0 : r.get();
  return i && (t += (t && " ") + Ne("rotate", i)), t || "none";
}
const ti = /* @__PURE__ */ new Set(["originX", "originY", "originZ"]), be = (e, t) => {
  var n;
  return Gt((n = e.get(t)) == null ? void 0 : n.get(), yt[t]);
}, hn = (e, t, n, s) => {
  let i, r;
  if (Ft.has(n)) {
    if (n !== "pathRotation") {
      const o = t.transformKeys ?? (t.transformKeys = []);
      (t.transformValues ?? (t.transformValues = {}))[n] = s, o.includes(n) || (o.push(n), o.sort((a, u) => ut.indexOf(a) - ut.indexOf(u)));
    }
    t.get("transform") || (!Js(e) && !t.get("transformBox") && hn(e, t, "transformBox", new _t("fill-box")), t.set("transform", new _t("none"), () => {
      var o;
      (o = re.get(e)) == null || o.check(), e.style.transform = Io(t);
    })), r = t.get("transform");
  } else ti.has(n) ? (t.get("transformOrigin") || t.set("transformOrigin", new _t(""), () => {
    const o = be(t, "originX") ?? "50%", a = be(t, "originY") ?? "50%", u = be(t, "originZ") ?? 0;
    e.style.transformOrigin = `${o} ${a} ${u}`;
  }), r = t.get("transformOrigin")) : jt(n) ? i = () => {
    e.style.setProperty(n, s.getCurrent());
  } : i = () => {
    e.style[n] = Gt(s.getCurrent(), yt[n]);
  };
  return t.set(n, s, i, r);
}, Oo = (e) => Js(e) || ln(e), ei = (e, t) => {
  if (Ft.has(t))
    return Er(e, t);
  const n = getComputedStyle(e), s = jt(t) ? n.getPropertyValue(t) : n[t];
  return typeof s == "string" && s.trim() || 0;
}, No = /* @__PURE__ */ un(hn, {
  test: Oo,
  read: ei
});
function Le(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
const _o = [
  "transform",
  "opacity",
  "clipPath",
  "filter",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function Lo(e, t) {
  if (!(t in e))
    return !1;
  const n = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) || Object.getOwnPropertyDescriptor(e, t);
  return n && typeof n.set == "function";
}
const Hn = (e, t, n, s, i = n) => {
  const r = Lo(e, i);
  !r && (i.startsWith("data") || i.startsWith("aria")) && (i = Le(i));
  const o = yt[n] || yt[i], a = r ? () => {
    e[i] = Gt(s.get(), yt[n]);
  } : () => {
    const u = Gt(s.get(), o);
    u == null ? e.removeAttribute(i) : e.setAttribute(i, String(u));
  };
  return t.set(n, s, a);
};
function Ko(e, t, n, s) {
  return st.render(() => e.setAttribute("pathLength", "1")), n === "pathOffset" ? t.set(n, s, () => {
    const i = s.get();
    e.setAttribute("stroke-dashoffset", `${-i}`);
  }) : (t.get("stroke-dasharray") || t.set("stroke-dasharray", new _t("1 1"), () => {
    var o, a;
    const i = ((o = t.get("pathLength")) == null ? void 0 : o.get()) ?? 1, r = (a = t.get("pathSpacing")) == null ? void 0 : a.get();
    e.setAttribute("stroke-dasharray", `${i} ${r ?? 1 - Number(i)}`);
  }), t.set(n, s, void 0, t.get("stroke-dasharray")));
}
const Bo = (e, t, n, s) => n.startsWith("path") && !Ft.has(n) ? Ko(e, t, n, s) : n.startsWith("attr") ? Hn(e, t, n, s, ni(n)) : n === "d" ? t.set(n, s, () => {
  var o;
  const r = (o = s.get()) == null ? void 0 : o.replace(/path\(|["')]/g, "");
  r === void 0 ? e.removeAttribute(n) : e.setAttribute(n, r);
}) : (Ft.has(n) || ti.has(n) || jt(n) || n in e.style ? hn : Hn)(e, t, n, s), Wo = (e, t) => {
  var n;
  return Ft.has(t) ? ((n = yt[t]) == null ? void 0 : n.default) || 0 : jt(t) || _o.includes(t) ? ei(e, t) || e.getAttribute(Le(t)) || 0 : (t = ni(t), e.getAttribute(Le(t)) ?? e.getAttribute(t) ?? void 0);
}, Uo = /* @__PURE__ */ un(Bo, {
  test: ln,
  read: Wo
});
function ni(e) {
  return e.replace(/^attr([A-Z])/, (t, n) => n.toLowerCase());
}
function Go({ top: e, left: t, right: n, bottom: s }) {
  return {
    x: { min: t, max: n },
    y: { min: e, max: s }
  };
}
function Xo(e, t) {
  return e;
}
function Yo(e, t) {
  return Go(Xo(e.getBoundingClientRect()));
}
const zo = {}, jo = (e) => ln(e) ? Uo : No;
class qo {
  constructor(t, n) {
    this.effect = t, this.current = n, this.KeyframeResolver = Do;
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
    return Yo(this.current);
  }
  getProps() {
    return zo;
  }
}
function $o(e, t, n, s) {
  var r;
  if ((r = rt.current) == null || r.track(e), s)
    return Zs((o) => s.getValue(o, null), t, n, s);
  const i = jo(e);
  return Hs(i, e, t, n, new qo(i, e));
}
const Zo = /* @__PURE__ */ un((e, t, n, s) => t.set(n, s, () => {
  e[n] = s.get();
}), {
  test: (e) => Ke(e),
  read: (e, t) => {
    const n = e[t];
    return typeof n == "string" || typeof n == "number" ? n : void 0;
  }
});
function si(e, t, n) {
  const s = qt(e) ? e : Ct(e);
  return s.run(zs("", s, t, n)), s.animation;
}
const Qt = (e) => typeof e == "number" ? e : parseFloat(e), Ho = /* @__PURE__ */ new WeakMap(), Jo = {
  y: !1
};
function Qo() {
  return Jo.y;
}
function ta(e, t) {
  const n = Qs(e), s = new AbortController(), i = {
    passive: !0,
    ...t,
    signal: s.signal
  }, r = Vo(() => s.abort());
  return [n, i, r];
}
function ea(e) {
  return !(e.pointerType === "touch" || Qo());
}
function na(e, t, n = {}) {
  t = Co(t);
  const [s, i, r] = ta(e, n);
  return s.forEach((o) => {
    let a = !1, u = !1, c;
    const l = () => {
      o.removeEventListener("pointerleave", y);
    }, h = (g) => {
      c && (c(g), c = void 0), l();
    }, f = (g) => {
      a = !1, window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), u && (u = !1, h(g));
    }, m = () => {
      a = !0, window.addEventListener("pointerup", f, i), window.addEventListener("pointercancel", f, i);
    }, y = (g) => {
      if (g.pointerType !== "touch") {
        if (a) {
          u = !0;
          return;
        }
        h(g);
      }
    }, A = (g) => {
      if (!ea(g))
        return;
      u = !1;
      const x = t(o, g);
      typeof x == "function" && (c = x, o.addEventListener("pointerleave", y, i));
    };
    o.addEventListener("pointerenter", A, i), o.addEventListener("pointerdown", m, i);
  }), r;
}
const Ot = /* @__PURE__ */ new Set(), Jn = ({ timestamp: e }) => {
  Ot.forEach((t) => t.tick(e));
};
class sa extends le {
  constructor(t) {
    super(), this.state = "idle", this.startTime = 0, this.currentTime = 0, this.started = !1, this.hasNextTarget = !1, this.nextTarget = 0, this.stop = () => {
      var s, i;
      this.state !== "idle" && (this.teardown(), (i = (s = this.options).onStop) == null || i.call(s));
    }, this.options = t, this.factory = t.type, this.generator = this.factory(t);
    const { driver: n } = t;
    n && (this.driver = n((s) => this.tick(s))), this.startTime = this.now(), this.state = "running", this.driver ? this.driver.start() : (Ot.size || st.update(Jn, !0), Ot.add(this));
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
    const a = Math.round(t - this.startTime) - i, u = this.currentTime = Math.max(0, a), c = this.generator.next(u), l = a < 0 ? n.keyframes[0] : c.value;
    if (s) {
      this.hasNextTarget = !1;
      const { keyframes: f } = n;
      f[0] = l, f[1] = this.nextTarget, this.retarget(f, this.nextVelocity ?? this.getGeneratorVelocity());
    }
    (s || !this.started) && (this.started = !0, o == null || o()), this.state === "running" && (r == null || r(l), c.done && a >= 0 && !s && !this.hasNextTarget && this.state === "running" && (this.notifyFinished(), this.teardown(), this.state = "finished", (h = n.onComplete) == null || h.call(n)));
  }
  getGeneratorVelocity() {
    return Vs(this.generator, this.currentTime, this.options.velocity);
  }
  now() {
    return this.driver ? this.driver.now() : $.now();
  }
  teardown() {
    this.state = "idle", this.driver ? this.driver.stop() : (Ot.delete(this), Ot.size || Qe(Jn));
  }
}
function ia(e, t, n) {
  const s = e.get();
  let i = null, r;
  const o = typeof s == "string" ? s.replace(/[\d.-]/g, "") : void 0, a = (l) => r(o ? l + o : l), u = () => {
    var l;
    return (l = e.events.animationStart) == null ? void 0 : l.notify();
  }, c = () => {
    i && (i.stop(), i = null), e.animation = void 0;
  };
  if (e.attach((l, h) => {
    r = h;
    const f = Qt(l);
    if ((i == null ? void 0 : i.state) === "running") {
      i.setTarget(f, n.velocity);
      return;
    }
    const m = Qt(e.get()), y = i ? i.getGeneratorVelocity() : e.getVelocity();
    if (c(), m === f)
      return;
    const A = {
      keyframes: [m, f],
      velocity: y,
      restDelta: 1e-3,
      restSpeed: 0.01,
      ...n,
      onUpdate: a
    }, g = i = new sa({
      ...A,
      onPlay: u
    });
    e.animation = g, g.then(() => {
      var x;
      i === g && (i = null, e.animation = void 0, (x = e.events.animationComplete) == null || x.notify());
    });
  }, c), qt(t)) {
    let l = n.skipInitialAnimation === !0;
    const h = (A) => {
      l ? (l = !1, e.jump(Qn(A, o), !1)) : e.set(Qn(A, o));
    }, f = t.on("change", h), m = t.get();
    Qt(m) - Qt(e.get()) && h(m);
    const y = e.on("destroy", f);
    return () => {
      f(), y(), c();
    };
  }
  return c;
}
function Qn(e, t) {
  return t ? e + t : e;
}
function ts(e, t) {
  const n = Ct(qt(e) ? e.get() : e);
  return ra(n, e, t), n;
}
function ra(e, t, n) {
  return ia(e, t, { ...n, type: ce });
}
function fn(e) {
  return typeof e == "object" && !Array.isArray(e);
}
function ii(e, t, n, s) {
  return e == null ? [] : typeof e == "string" && fn(t) ? Qs(e, n, s) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e.filter((i) => i != null) : [e];
}
function oa(e, t, n) {
  return e * (t + 1) + n * t;
}
function ri(e, t) {
  if (t.has(e))
    return t.get(e);
  const [, n, s] = e.match(/^(.+?)([+-][\d.]+)$/) || [];
  return t.has(n) ? Math.max(0, t.get(n) + parseFloat(s)) : void 0;
}
function aa(e, t, n, s) {
  return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : ri(t, s) ?? e;
}
function ca(e, t, n) {
  for (let s = 0; s < e.length; s++) {
    const i = e[s];
    i.at > t && i.at < n && (ae(e, i), s--);
  }
}
function la(e, t, n, s, i, r) {
  ca(e, i, r);
  for (let o = 0; o < t.length; o++)
    e.push({
      value: t[o],
      at: bt(i, r, s[o]),
      easing: /* @__PURE__ */ ys(n, o)
    });
}
function ua(e, t, n = 0) {
  const s = t + 1 + t * n;
  for (let i = 0; i < e.length; i++)
    e[i] = e[i] / s;
}
function ha(e, t) {
  return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
const fa = "easeInOut", da = 20;
function pa(e, { defaultTransition: t = {}, ...n } = {}, s, i, r) {
  const o = t.duration || 0.3, a = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), c = {}, l = /* @__PURE__ */ new Map();
  let h = 0, f = 0, m = 0;
  const y = (x, P) => {
    let D = P;
    const R = (B) => typeof B == "number" ? P + B : aa(f, B, h, l);
    for (let B = 0; B < x.length; B++) {
      const L = x[B];
      if (typeof L == "string") {
        l.set(L, f);
        continue;
      } else if (!Array.isArray(L)) {
        const F = L.at === void 0 ? f : R(L.at);
        "sequence" in L ? (h = f = F, f = y(L.sequence, F), h = F, D = Math.max(D, f)) : l.set(L.name, F);
        continue;
      }
      let [T, S, k = {}] = L;
      k.at !== void 0 && (f = R(k.at));
      let G = 0;
      const w = (F, W, X, H = 0, tt = 0) => {
        const V = ma(F), { delay: J = 0, times: Y = Rt(V), type: p = t.type || "keyframes", repeat: d, repeatType: b, repeatDelay: v = 0, ...E } = W;
        let { ease: I = t.ease || "easeOut", duration: O } = W;
        X.mixer || (X.mixer = W.mixer);
        const U = typeof J == "function" ? J(H, tt) : J, N = V.length, _ = an(p) ? p : i == null ? void 0 : i[p || "keyframes"];
        if (N <= 2 && _) {
          let K = 100;
          if (N === 2 && va(V)) {
            const Q = V[1] - V[0];
            K = Math.abs(Q);
          }
          const z = {
            ...t,
            ...E
          };
          O !== void 0 && (z.duration = /* @__PURE__ */ ot(O));
          const it = ws(z, K, _);
          I = it.ease, O = it.duration;
        }
        O ?? (O = o);
        const q = f + U;
        Y.length === 1 && Y[0] === 0 && (Y[1] = 1);
        const j = Y.length - V.length;
        if (j > 0 && Fs(Y, j), V.length === 1 && V.unshift(null), d && d < da) {
          const K = O > 0 ? v / O : 0;
          O = oa(O, d, v);
          const z = [...V], it = [...Y];
          I = Array.isArray(I) ? [...I] : [I];
          const Q = [...I], pt = b === "reverse" || b === "mirror";
          let et = z, $t = Q;
          pt && (et = [...z].reverse(), b === "reverse" && ($t = [...Q].reverse().map((ht) => typeof ht == "function" ? /* @__PURE__ */ We(ht) : ht)));
          for (let ht = 0; ht < d; ht++) {
            const dn = pt && ht % 2 === 0, pn = dn ? et : z, ai = dn ? $t : Q, mn = (ht + 1) * (1 + K);
            K > 0 && (V.push(V[V.length - 1]), Y.push(mn), I.push("linear")), V.push(...pn);
            for (let kt = 0; kt < pn.length; kt++)
              Y.push(it[kt] + mn), I.push(kt === 0 ? "linear" : /* @__PURE__ */ ys(ai, kt - 1));
          }
          ua(Y, d, K);
        }
        const C = q + O;
        la(X, V, I, Y, q, C), G = Math.max(U + O, G), m = Math.max(C, m);
      };
      if (qt(T)) {
        const F = es(T, u);
        w(S, k, ns("default", F));
      } else {
        const F = ii(T, S, s, c), W = F.length;
        for (let X = 0; X < W; X++) {
          S = S, k = k;
          const H = F[X], tt = es(H, u);
          for (const V in S)
            w(S[V], ga(k, V), ns(V, tt), X, W);
        }
      }
      h = f, f += G, D = Math.max(D, f);
    }
    return D;
  };
  y(e, 0), r && (r.duration = m, r.labels = l);
  const { type: A, ...g } = t;
  return u.forEach((x, P) => {
    for (const D in x) {
      const R = x[D];
      R.sort(ha);
      const B = [], L = [], T = [];
      for (let k = 0; k < R.length; k++) {
        const { at: G, value: w, easing: F } = R[k];
        B.push(w), L.push(/* @__PURE__ */ Lt(0, m, G)), T.push(F || "easeOut");
      }
      L[0] !== 0 && (L.unshift(0), B.unshift(B[0]), T.unshift(fa)), L[L.length - 1] !== 1 && (L.push(1), B.push(null)), a.has(P) || a.set(P, {
        keyframes: {},
        transition: {}
      });
      const S = a.get(P);
      S.keyframes[D] = B, S.transition[D] = {
        ...g,
        duration: m,
        ease: T,
        times: L,
        mixer: R.mixer || t.mixer,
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
function ma(e) {
  return Array.isArray(e) ? e : [e];
}
function ga(e, t) {
  return e && e[t] ? {
    ...e,
    ...e[t]
  } : { ...e };
}
const ya = (e) => typeof e == "number", va = (e) => e.every(ya);
function Ta(e, t) {
  return qt(e) || typeof e == "number" || typeof e == "string" && !fn(t);
}
function oi(e, t, n, s) {
  const i = [];
  if (Ta(e, t))
    i.push(si(e, fn(t) && t.default || t, n && (n.default || n)));
  else {
    if (e == null)
      return i;
    const r = ii(e, t, s), o = r.length;
    for (let a = 0; a < o; a++) {
      const u = r[a], c = { ...n };
      "delay" in c && typeof c.delay == "function" && (c.delay = c.delay(a, o)), u instanceof Element ? i.push(...$o(u, t, c, Ho.get(u))) : i.push(...Hs(Po(u) ?? Zo, u, t, c));
    }
  }
  return i;
}
function ba(e, t, n, s) {
  var u;
  const i = [], r = e.map((c) => {
    if (Array.isArray(c) && typeof c[0] == "function") {
      const l = c[0], h = Ct(0);
      return h.on("change", l), c.length === 1 ? [h, [0, 1]] : c.length === 2 ? [h, [0, 1], c[1]] : [h, c[1], c[2]];
    }
    return c;
  }), o = pa(r, t, n, { spring: ce }, s), a = (t == null ? void 0 : t.reduceMotion) ?? ((u = t == null ? void 0 : t.defaultTransition) == null ? void 0 : u.reduceMotion);
  return o.forEach(({ keyframes: c, transition: l }, h) => {
    i.push(...oi(h, c, {
      ...l,
      reduceMotion: a
    }));
  }), i;
}
let ss = 0;
function At({ repeat: e = 0, repeatDelay: t = 0, repeatType: n = "loop", delay: s = 0 }, i, r, o) {
  const a = i + t, u = o === void 0;
  if (u) {
    const c = Math.max(0, r - s);
    o = a && c > 0 ? Math.min(e, Math.ceil(c / a - 1e-9) - 1) : 0, r = Math.min(c - o * a, i);
  }
  return n !== "loop" && o % 2 && (r = i - r), [o, u ? r : s + o * a + r];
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
    }, this.isPaused = n.autoplay === !1, this.newFinished(), t.forEach((i) => this.add(i)), s ? (this.isDirty = !1, this.isWrapped = !0, this.group = new qn(s), this.watch()) : (this.invalidate(), this.flush());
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
    var G;
    const t = this.isWrapped ? this.group.iterationDuration : this.totalDuration;
    this.isDirty = !1, this.isWrapped = !1;
    const n = this.group;
    let s = 0;
    n && (this.isRebuilding = !0, this.scrollTimeline ? ((G = this.detachScroll) == null || G.call(this), n.cancel()) : (s = n.animations.length ? n.time : 0, rs(n)), this.isRebuilding = !1);
    const { defaultTransition: i, onComplete: r, onUpdate: o, onRepeat: a, onReverseComplete: u, autoplay: c, scope: l, ...h } = this.options, f = {};
    (l == null ? void 0 : l.reduceMotion) !== void 0 && (f.reduceMotion = l.reduceMotion), (l == null ? void 0 : l.skipAnimations) !== void 0 && (f.skipAnimations = l.skipAnimations), Object.assign(f, h);
    const m = /* @__PURE__ */ new Map(), y = {}, A = rt.current;
    rt.current = this.motionScope;
    let g;
    try {
      g = ba(this.toSequence(m), { defaultTransition: i, ...f }, l, y);
    } finally {
      rt.current = A;
    }
    const x = y.labels;
    let P = f.duration ?? y.duration;
    const D = y.duration ? P / y.duration : 1;
    if (x.forEach((w, F) => x.set(F, w * D)), this.markers = [], m.forEach((w, F) => {
      w.time = x.get(F), x.delete(F), P = Math.max(P, w.time), this.markers.push(w);
    }), this.markers.sort((w, F) => w.time - F.time), this.labels = x, this.totalDuration = P, this.clock = this.clockAnimation = void 0, this.markers.length || this.stopAt !== void 0 || o || a) {
      const w = this.clock = Ct(0);
      w.on("change", (F) => w === this.clock && this.onClock(F)), g.unshift(this.clockAnimation = si(w, [0, P], {
        ...f,
        duration: P,
        ease: "linear"
      }));
    }
    const R = this.group = new qn(g), { delay: B = 0, repeat: L = 0, repeatDelay: T = 0 } = this.options, [S, k] = At(this.options, t, s);
    s > B && (s = At(this.options, P, Math.min(k, P), S)[1]), this.isDone && s < B + (L + 1) * (P + T) - T && this.newFinished(), this.scrollTimeline ? this.detachScroll = R.attachTimeline(this.scrollTimeline) : (R.speed = this.playbackSpeed, this.isPaused && R.pause(), s && (R.time = s)), this.repeatIndex = this.currentRepeat(), this.prevTime = s || -1, this.watch();
  }
  toSequence(t) {
    return this.entries.map(({ item: n, at: s, marker: i }) => i ? (t.set(i.name, i), is(i.name, s)) : n instanceof Dt ? { sequence: n.toSequence(t), at: s } : typeof n == "string" ? is(n, s) : s === void 0 ? n : Array.isArray(n) ? Aa(n, s) : { ...n, at: s });
  }
  resolve(t) {
    return this.flush(), typeof t == "number" ? t : ri(t, this.labels) ?? this.time;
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
      const u = this.speed > 0 == (r === "loop" || !(this.repeatIndex % 2)), c = u ? this.totalDuration : 0;
      if (this.cross(n, c))
        return;
      this.repeatIndex += a, i == null || i(), n = r === "loop" ? u ? -1 : 1 / 0 : c;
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
function Sa(e) {
  return Array.isArray(e) && e.some((t) => Array.isArray(t) || (t == null ? void 0 : t.sequence));
}
function xa(e = {}) {
  const { scope: t, reduceMotion: n, skipAnimations: s } = e;
  function i(r, o, a) {
    var h, f;
    const u = (h = rt.current) == null ? void 0 : h.transition, c = {};
    n !== void 0 && (c.reduceMotion = n), s !== void 0 && (c.skipAnimations = s);
    let l;
    if (Sa(r)) {
      const m = {
        ...c,
        ...o,
        scope: t
      };
      u && (m.defaultTransition = {
        ...u,
        ...m.defaultTransition
      }), m.reduceMotion = (o == null ? void 0 : o.reduceMotion) ?? ((f = m.defaultTransition) == null ? void 0 : f.reduceMotion) ?? n, l = new Dt(r, m);
    } else {
      const { onComplete: m, ...y } = a || {}, A = {
        ...c,
        ...u,
        ...y
      }, { onUpdate: g } = y, x = typeof r == "number" || typeof r == "string" && (typeof o == "string" || Array.isArray(o)) ? [
        g || (() => {
        }),
        Array.isArray(o) ? o : [r, o],
        { ...A, onUpdate: void 0 }
      ] : [r, o, A];
      l = new Dt([x], { ...c, onComplete: m, scope: t }, oi(r, o, A, t));
    }
    return l;
  }
  return i;
}
const Ae = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ xa(),
  {
    /**
     * Register an effect so `animate()` can animate the subjects it
     * claims, for instance `animate.addEffect(threeEffect)`. The most
     * recently added effect is tested first. DOM elements are always
     * animated directly.
     */
    addEffect: Ro,
    removeEffect: $s
  }
), Ma = `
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
`, wa = `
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
function Ea(e, t) {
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
  const i = n.createBuffer(), r = n.createBuffer(), o = n.createTexture(), a = os(n, Ma, n.VERTEX_SHADER), u = os(n, wa, n.FRAGMENT_SHADER);
  if (n.attachShader(s, a), n.attachShader(s, u), n.linkProgram(s), n.deleteShader(a), n.deleteShader(u), !n.getProgramParameter(s, n.LINK_STATUS)) return;
  n.useProgram(s);
  const c = 48, l = c + 1, h = new Float32Array(l * l * 2), f = new Uint16Array(c * c * 6);
  let m = 0;
  for (let P = 0; P < l; P++)
    for (let D = 0; D < l; D++) {
      const R = P * l + D;
      if (h[R * 2] = D / c, h[R * 2 + 1] = P / c, P === c || D === c) continue;
      const B = R + l;
      f.set([R, B, R + 1, R + 1, B, B + 1], m), m += 6;
    }
  n.bindBuffer(n.ARRAY_BUFFER, i), n.bufferData(n.ARRAY_BUFFER, h, n.STATIC_DRAW), n.bindBuffer(n.ELEMENT_ARRAY_BUFFER, r), n.bufferData(n.ELEMENT_ARRAY_BUFFER, f, n.STATIC_DRAW);
  const y = n.getAttribLocation(s, "texCoord");
  n.vertexAttribPointer(y, 2, n.FLOAT, !1, 0, 0), n.enableVertexAttribArray(y), n.bindTexture(n.TEXTURE_2D, o), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(n.TEXTURE_2D, n.TEXTURE_MAG_FILTER, n.LINEAR), n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, n.RGBA, n.UNSIGNED_BYTE, t), n.clearColor(0, 0, 0, 0);
  const A = n.getUniformLocation(s, "time"), g = n.getUniformLocation(s, "strength"), x = n.getUniformLocation(s, "pointer");
  return {
    resize(P, D) {
      const R = Math.min(window.devicePixelRatio || 1, 1.6);
      e.width = Math.max(1, Math.round(P * R)), e.height = Math.max(1, Math.round(D * R)), n.viewport(0, 0, e.width, e.height);
    },
    draw(P, D, R, B) {
      n.clear(n.COLOR_BUFFER_BIT), n.uniform1f(A, P), n.uniform1f(g, D), n.uniform2f(x, R, B), n.drawElements(n.TRIANGLES, f.length, n.UNSIGNED_SHORT, 0);
    }
  };
}
const Da = Math.PI * 2;
function Ra() {
  const e = document.createElement("canvas");
  e.width = e.height = 28;
  const t = e.getContext("2d"), n = t.createRadialGradient(14, 14, 0, 14, 14, 14);
  return n.addColorStop(0, "#fffefa"), n.addColorStop(0.34, "#f8fbffef"), n.addColorStop(0.68, "#e7efff70"), n.addColorStop(1, "#e7efff00"), t.fillStyle = n, t.fillRect(0, 0, 28, 28), e;
}
function Pa(e) {
  const t = e.querySelector(".winter-weather"), n = t == null ? void 0 : t.getContext("2d");
  if (!t || !n) return;
  const s = t, i = n, r = Ra(), o = matchMedia("(prefers-reduced-motion: reduce)"), a = e.querySelector(".winter-terrain"), u = e.querySelector(".winter-landscape img"), c = { x: 0, y: 0, vx: 0, vy: 0, live: !1 };
  let l, h = !1, f = 0, m = 0, y = 0, A = 0, g = 0, x = 0, P = !1, D = [];
  function R(w, F) {
    if (!w || !F || f === w && m === F) return;
    const W = Math.min(window.devicePixelRatio || 1, 1.4);
    s.width = Math.round(w * W), s.height = Math.round(F * W), i.setTransform(W, 0, 0, W, 0, 0), f = w, m = F;
    const X = Math.round(Math.min(720, Math.max(210, w * F / 1880)));
    D = Array.from({ length: X }, () => {
      const H = Math.random();
      return {
        x: Math.random() * w,
        y: Math.random() * F,
        vx: 0,
        vy: 0,
        depth: H,
        phase: Math.random() * Da,
        size: 1.2 + 2.6 * H ** 3
      };
    }), L(0);
  }
  function B(w, F) {
    const W = Math.min(165, f * 0.42);
    for (const X of D) {
      const H = X.x - w, tt = X.y - F, V = Math.hypot(H, tt);
      if (V >= W || V < 0.5) continue;
      const J = (1 - V / W) * (155 + 55 * X.depth);
      X.vx += H / V * J, X.vy += tt / V * J;
    }
  }
  function L(w) {
    if (!f || !m) return;
    i.clearRect(0, 0, f, m);
    const F = Math.min(145, f * 0.37), W = F * F, X = Math.exp(-2.7 * w), H = m * 0.89, tt = 18 + 8 * Math.sin(y * 0.46) + 4 * Math.sin(y * 0.93);
    for (const V of D) {
      const { depth: J, phase: Y, size: p } = V, d = V.x - c.x, b = V.y - c.y, v = d * d + b * b;
      if (c.live && v > 0.25 && v < W) {
        const O = Math.sqrt(v), U = (1 - O / F) * w, N = 365 + J * 75, _ = 72;
        V.vx += ((d * N - b * _) / O + c.vx * 12) * U, V.vy += ((b * N + d * _) / O + c.vy * 12) * U;
      }
      V.vx *= X, V.vy *= X;
      const E = Math.sin(y * (0.9 + J * 0.7) + Y);
      V.x += (V.vx + tt * (0.48 + J) + E * 11) * w, V.y += (V.vy + 12 + J * J * 55 + E * 3) * w, V.y > m + 5 ? (V.y = -5, V.x = Math.random() * f) : V.y < -5 && (V.y = m + 5), V.x > f + 5 && (V.x = -5), V.x < -5 && (V.x = f + 5);
      const I = V.y > H ? Math.max(0, (m - V.y) / (m - H)) : 1;
      i.globalAlpha = (0.18 + J * 0.34) * I, i.drawImage(
        r,
        V.x - p / 2,
        V.y - p / 2,
        p,
        p
      );
    }
    i.globalAlpha = 1, c.vx *= X, c.vy *= X;
  }
  function T(w) {
    x = requestAnimationFrame(T);
    const F = A ? w - A : 17;
    if (F < 15) return;
    const W = Math.min(F / 1e3, 0.055);
    y += W, A = w;
    const X = c.live && f ? 2 * c.x / f - 1 : 0, H = c.live && m ? 2 * c.y / m - 1 : 0, tt = g ? w - g : 33;
    tt >= 31 && (L(Math.min(tt / 1e3, 0.055)), g = w), l == null || l.draw(f, m, y, W, X, H);
  }
  function S() {
    h || !a || !u || (h = !0, import("./winter-terrain-B_cMFpNe.js").then(({ makeWinterTerrain: w }) => {
      if (!x) {
        h = !1;
        return;
      }
      l = w(a, u);
    }).catch(() => {
    }));
  }
  function k() {
    const w = P && !document.hidden && !o.matches;
    w && !x && (x = requestAnimationFrame(T), S()), !w && x && (cancelAnimationFrame(x), x = 0, A = 0, g = 0, c.live = !1);
  }
  function G(w) {
    if (!x || w.pointerType === "touch") return;
    const F = e.getBoundingClientRect(), W = w.clientX - F.left, X = w.clientY - F.top;
    c.live && (c.vx = Math.max(-20, Math.min(20, W - c.x)), c.vy = Math.max(-20, Math.min(20, X - c.y))), c.x = W, c.y = X, c.live = !0;
  }
  e.addEventListener("pointerenter", G, { passive: !0 }), e.addEventListener("pointermove", G, { passive: !0 }), e.addEventListener("pointerleave", () => {
    c.live = !1;
  }), e.addEventListener(
    "pointerdown",
    (w) => {
      if (!x || w.button !== 0) return;
      const F = e.getBoundingClientRect();
      B(w.clientX - F.left, w.clientY - F.top);
    },
    { passive: !0 }
  ), new ResizeObserver(() => {
    R(e.clientWidth, e.clientHeight);
  }).observe(e), new IntersectionObserver(([w]) => {
    P = w.isIntersecting, k();
  }).observe(e), o.addEventListener("change", k), document.addEventListener("visibilitychange", k), R(e.clientWidth, e.clientHeight);
}
function Fa(e) {
  const t = e.querySelector("img"), n = e.querySelector("canvas"), s = e.querySelector("button"), i = matchMedia("(prefers-reduced-motion: reduce)"), r = Ct(0), o = ts(0.5, { stiffness: 105, damping: 20 }), a = ts(0.55, { stiffness: 105, damping: 20 });
  let u, c = 1, l = 1, h = !1, f = !0, m = !1, y = !1, A = 0, g = 0;
  function x() {
    Qe(D), m = !1, e.classList.remove("is-rippling");
  }
  function P() {
    g++, h = !1, r.jump(0), o.jump(0.5), a.jump(0.55), x();
  }
  function D({ timestamp: k }) {
    const G = r.get();
    if (G < 1e-3 && !r.isAnimating()) {
      x();
      return;
    }
    A || (A = k, e.classList.add("is-rippling")), u == null || u.draw(
      (k - A) / 1e3,
      Math.max(0, G),
      o.get(),
      a.get()
    );
  }
  function R() {
    m || (A = 0, m = !0, st.render(D, !0));
  }
  async function B() {
    if (!u && !y) {
      try {
        await t.decode(), !u && !y && !i.matches && f && (u = Ea(n, t), y = !u, u == null || u.resize(c, l));
      } catch {
        y = !0;
      }
      y && (s.hidden = !0);
    }
    return !!(u && !i.matches && f && !document.hidden);
  }
  async function L(k) {
    const G = ++g;
    !await B() || G !== g || (k ? Ae(r, [r.get(), 1.12, 0.38, h ? 0.78 : 0], {
      duration: 1.24,
      times: [0, 0.23, 0.65, 1],
      ease: "easeInOut"
    }) : Ae(r, 0.8, { type: "spring", stiffness: 85, damping: 18 }), R());
  }
  function T(k) {
    k.pointerType !== "touch" && (o.set(Math.max(0, Math.min(1, k.offsetX / c))), a.set(Math.max(0, Math.min(1, k.offsetY / l))));
  }
  na(s, (k, G) => (h = !0, T(G), L(!1), () => {
    h = !1, g++, m && Ae(r, 0, { type: "spring", stiffness: 65, damping: 16 });
  })), s.addEventListener("pointermove", T, { passive: !0 }), s.addEventListener("click", () => {
    h || (o.set(0.5), a.set(0.55)), L(!0);
  }), new ResizeObserver(([k]) => {
    c = k.contentRect.width, l = k.contentRect.height, u == null || u.resize(c, l);
  }).observe(e), new IntersectionObserver(([k]) => {
    f = k.isIntersecting, f || P();
  }).observe(e), document.addEventListener("visibilitychange", () => {
    document.hidden && P();
  }), n.addEventListener("webglcontextlost", () => {
    y = !0, s.hidden = !0, u = void 0, P();
  });
  function S() {
    s.hidden = i.matches || y, i.matches && P();
  }
  i.addEventListener("change", S), S();
}
const as = document.querySelector(".winter-print");
as && Pa(as);
const cs = document.querySelector("[data-winter-sweater]");
cs && Fa(cs);
