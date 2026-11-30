var Vu = { exports: {} }, Al = {}, Qu = { exports: {} }, H = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zr = Symbol.for("react.element"), kf = Symbol.for("react.portal"), xf = Symbol.for("react.fragment"), wf = Symbol.for("react.strict_mode"), Cf = Symbol.for("react.profiler"), Sf = Symbol.for("react.provider"), Mf = Symbol.for("react.context"), Lf = Symbol.for("react.forward_ref"), Ef = Symbol.for("react.suspense"), jf = Symbol.for("react.memo"), _f = Symbol.for("react.lazy"), Rs = Symbol.iterator;
function $f(e) {
  return e === null || typeof e != "object" ? null : (e = Rs && e[Rs] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Ku = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, Xu = Object.assign, Yu = {};
function Zn(e, t, n) {
  this.props = e, this.context = t, this.refs = Yu, this.updater = n || Ku;
}
Zn.prototype.isReactComponent = {};
Zn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
};
Zn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Gu() {
}
Gu.prototype = Zn.prototype;
function Ti(e, t, n) {
  this.props = e, this.context = t, this.refs = Yu, this.updater = n || Ku;
}
var Oi = Ti.prototype = new Gu();
Oi.constructor = Ti;
Xu(Oi, Zn.prototype);
Oi.isPureReactComponent = !0;
var Ts = Array.isArray, Ju = Object.prototype.hasOwnProperty, Ii = { current: null }, qu = { key: !0, ref: !0, __self: !0, __source: !0 };
function bu(e, t, n) {
  var r, l = {}, o = null, i = null;
  if (t != null) for (r in t.ref !== void 0 && (i = t.ref), t.key !== void 0 && (o = "" + t.key), t) Ju.call(t, r) && !qu.hasOwnProperty(r) && (l[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) l.children = n;
  else if (1 < s) {
    for (var u = Array(s), f = 0; f < s; f++) u[f] = arguments[f + 2];
    l.children = u;
  }
  if (e && e.defaultProps) for (r in s = e.defaultProps, s) l[r] === void 0 && (l[r] = s[r]);
  return { $$typeof: zr, type: e, key: o, ref: i, props: l, _owner: Ii.current };
}
function Nf(e, t) {
  return { $$typeof: zr, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function Fi(e) {
  return typeof e == "object" && e !== null && e.$$typeof === zr;
}
function Pf(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Os = /\/+/g;
function so(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Pf("" + e.key) : t.toString(36);
}
function rl(e, t, n, r, l) {
  var o = typeof e;
  (o === "undefined" || o === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else switch (o) {
    case "string":
    case "number":
      i = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case zr:
        case kf:
          i = !0;
      }
  }
  if (i) return i = e, l = l(i), e = r === "" ? "." + so(i, 0) : r, Ts(l) ? (n = "", e != null && (n = e.replace(Os, "$&/") + "/"), rl(l, t, n, "", function(f) {
    return f;
  })) : l != null && (Fi(l) && (l = Nf(l, n + (!l.key || i && i.key === l.key ? "" : ("" + l.key).replace(Os, "$&/") + "/") + e)), t.push(l)), 1;
  if (i = 0, r = r === "" ? "." : r + ":", Ts(e)) for (var s = 0; s < e.length; s++) {
    o = e[s];
    var u = r + so(o, s);
    i += rl(o, t, n, u, l);
  }
  else if (u = $f(e), typeof u == "function") for (e = u.call(e), s = 0; !(o = e.next()).done; ) o = o.value, u = r + so(o, s++), i += rl(o, t, n, u, l);
  else if (o === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return i;
}
function Ur(e, t, n) {
  if (e == null) return e;
  var r = [], l = 0;
  return rl(e, r, "", "", function(o) {
    return t.call(n, o, l++);
  }), r;
}
function zf(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t(), t.then(function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = n);
    }, function(n) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = n);
    }), e._status === -1 && (e._status = 0, e._result = t);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var Pe = { current: null }, ll = { transition: null }, Rf = { ReactCurrentDispatcher: Pe, ReactCurrentBatchConfig: ll, ReactCurrentOwner: Ii };
function ea() {
  throw Error("act(...) is not supported in production builds of React.");
}
H.Children = { map: Ur, forEach: function(e, t, n) {
  Ur(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return Ur(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return Ur(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!Fi(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} };
H.Component = Zn;
H.Fragment = xf;
H.Profiler = Cf;
H.PureComponent = Ti;
H.StrictMode = wf;
H.Suspense = Ef;
H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Rf;
H.act = ea;
H.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = Xu({}, e.props), l = e.key, o = e.ref, i = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (o = t.ref, i = Ii.current), t.key !== void 0 && (l = "" + t.key), e.type && e.type.defaultProps) var s = e.type.defaultProps;
    for (u in t) Ju.call(t, u) && !qu.hasOwnProperty(u) && (r[u] = t[u] === void 0 && s !== void 0 ? s[u] : t[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = n;
  else if (1 < u) {
    s = Array(u);
    for (var f = 0; f < u; f++) s[f] = arguments[f + 2];
    r.children = s;
  }
  return { $$typeof: zr, type: e.type, key: l, ref: o, props: r, _owner: i };
};
H.createContext = function(e) {
  return e = { $$typeof: Mf, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Sf, _context: e }, e.Consumer = e;
};
H.createElement = bu;
H.createFactory = function(e) {
  var t = bu.bind(null, e);
  return t.type = e, t;
};
H.createRef = function() {
  return { current: null };
};
H.forwardRef = function(e) {
  return { $$typeof: Lf, render: e };
};
H.isValidElement = Fi;
H.lazy = function(e) {
  return { $$typeof: _f, _payload: { _status: -1, _result: e }, _init: zf };
};
H.memo = function(e, t) {
  return { $$typeof: jf, type: e, compare: t === void 0 ? null : t };
};
H.startTransition = function(e) {
  var t = ll.transition;
  ll.transition = {};
  try {
    e();
  } finally {
    ll.transition = t;
  }
};
H.unstable_act = ea;
H.useCallback = function(e, t) {
  return Pe.current.useCallback(e, t);
};
H.useContext = function(e) {
  return Pe.current.useContext(e);
};
H.useDebugValue = function() {
};
H.useDeferredValue = function(e) {
  return Pe.current.useDeferredValue(e);
};
H.useEffect = function(e, t) {
  return Pe.current.useEffect(e, t);
};
H.useId = function() {
  return Pe.current.useId();
};
H.useImperativeHandle = function(e, t, n) {
  return Pe.current.useImperativeHandle(e, t, n);
};
H.useInsertionEffect = function(e, t) {
  return Pe.current.useInsertionEffect(e, t);
};
H.useLayoutEffect = function(e, t) {
  return Pe.current.useLayoutEffect(e, t);
};
H.useMemo = function(e, t) {
  return Pe.current.useMemo(e, t);
};
H.useReducer = function(e, t, n) {
  return Pe.current.useReducer(e, t, n);
};
H.useRef = function(e) {
  return Pe.current.useRef(e);
};
H.useState = function(e) {
  return Pe.current.useState(e);
};
H.useSyncExternalStore = function(e, t, n) {
  return Pe.current.useSyncExternalStore(e, t, n);
};
H.useTransition = function() {
  return Pe.current.useTransition();
};
H.version = "18.3.1";
Qu.exports = H;
var T = Qu.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Tf = T, Of = Symbol.for("react.element"), If = Symbol.for("react.fragment"), Ff = Object.prototype.hasOwnProperty, Df = Tf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Uf = { key: !0, ref: !0, __self: !0, __source: !0 };
function ta(e, t, n) {
  var r, l = {}, o = null, i = null;
  n !== void 0 && (o = "" + n), t.key !== void 0 && (o = "" + t.key), t.ref !== void 0 && (i = t.ref);
  for (r in t) Ff.call(t, r) && !Uf.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) l[r] === void 0 && (l[r] = t[r]);
  return { $$typeof: Of, type: e, key: o, ref: i, props: l, _owner: Df.current };
}
Al.Fragment = If;
Al.jsx = ta;
Al.jsxs = ta;
Vu.exports = Al;
var a = Vu.exports, na = { exports: {} }, Ze = {}, ra = { exports: {} }, la = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
  function t(L, F) {
    var Z = L.length;
    L.push(F);
    e: for (; 0 < Z; ) {
      var b = Z - 1 >>> 1, ee = L[b];
      if (0 < l(ee, F)) L[b] = F, L[Z] = ee, Z = b;
      else break e;
    }
  }
  function n(L) {
    return L.length === 0 ? null : L[0];
  }
  function r(L) {
    if (L.length === 0) return null;
    var F = L[0], Z = L.pop();
    if (Z !== F) {
      L[0] = Z;
      e: for (var b = 0, ee = L.length, be = ee >>> 1; b < be; ) {
        var Me = 2 * (b + 1) - 1, $t = L[Me], U = Me + 1, qt = L[U];
        if (0 > l($t, Z)) U < ee && 0 > l(qt, $t) ? (L[b] = qt, L[U] = Z, b = U) : (L[b] = $t, L[Me] = Z, b = Me);
        else if (U < ee && 0 > l(qt, Z)) L[b] = qt, L[U] = Z, b = U;
        else break e;
      }
    }
    return F;
  }
  function l(L, F) {
    var Z = L.sortIndex - F.sortIndex;
    return Z !== 0 ? Z : L.id - F.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var o = performance;
    e.unstable_now = function() {
      return o.now();
    };
  } else {
    var i = Date, s = i.now();
    e.unstable_now = function() {
      return i.now() - s;
    };
  }
  var u = [], f = [], y = 1, g = null, v = 3, x = !1, C = !1, E = !1, X = typeof setTimeout == "function" ? setTimeout : null, p = typeof clearTimeout == "function" ? clearTimeout : null, c = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function m(L) {
    for (var F = n(f); F !== null; ) {
      if (F.callback === null) r(f);
      else if (F.startTime <= L) r(f), F.sortIndex = F.expirationTime, t(u, F);
      else break;
      F = n(f);
    }
  }
  function k(L) {
    if (E = !1, m(L), !C) if (n(u) !== null) C = !0, Y(_);
    else {
      var F = n(f);
      F !== null && Se(k, F.startTime - L);
    }
  }
  function _(L, F) {
    C = !1, E && (E = !1, p(j), j = -1), x = !0;
    var Z = v;
    try {
      for (m(F), g = n(u); g !== null && (!(g.expirationTime > F) || L && !Ce()); ) {
        var b = g.callback;
        if (typeof b == "function") {
          g.callback = null, v = g.priorityLevel;
          var ee = b(g.expirationTime <= F);
          F = e.unstable_now(), typeof ee == "function" ? g.callback = ee : g === n(u) && r(u), m(F);
        } else r(u);
        g = n(u);
      }
      if (g !== null) var be = !0;
      else {
        var Me = n(f);
        Me !== null && Se(k, Me.startTime - F), be = !1;
      }
      return be;
    } finally {
      g = null, v = Z, x = !1;
    }
  }
  var R = !1, $ = null, j = -1, G = 5, I = -1;
  function Ce() {
    return !(e.unstable_now() - I < G);
  }
  function ut() {
    if ($ !== null) {
      var L = e.unstable_now();
      I = L;
      var F = !0;
      try {
        F = $(!0, L);
      } finally {
        F ? S() : (R = !1, $ = null);
      }
    } else R = !1;
  }
  var S;
  if (typeof c == "function") S = function() {
    c(ut);
  };
  else if (typeof MessageChannel < "u") {
    var M = new MessageChannel(), oe = M.port2;
    M.port1.onmessage = ut, S = function() {
      oe.postMessage(null);
    };
  } else S = function() {
    X(ut, 0);
  };
  function Y(L) {
    $ = L, R || (R = !0, S());
  }
  function Se(L, F) {
    j = X(function() {
      L(e.unstable_now());
    }, F);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(L) {
    L.callback = null;
  }, e.unstable_continueExecution = function() {
    C || x || (C = !0, Y(_));
  }, e.unstable_forceFrameRate = function(L) {
    0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : G = 0 < L ? Math.floor(1e3 / L) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return v;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(u);
  }, e.unstable_next = function(L) {
    switch (v) {
      case 1:
      case 2:
      case 3:
        var F = 3;
        break;
      default:
        F = v;
    }
    var Z = v;
    v = F;
    try {
      return L();
    } finally {
      v = Z;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(L, F) {
    switch (L) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        L = 3;
    }
    var Z = v;
    v = L;
    try {
      return F();
    } finally {
      v = Z;
    }
  }, e.unstable_scheduleCallback = function(L, F, Z) {
    var b = e.unstable_now();
    switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? b + Z : b) : Z = b, L) {
      case 1:
        var ee = -1;
        break;
      case 2:
        ee = 250;
        break;
      case 5:
        ee = 1073741823;
        break;
      case 4:
        ee = 1e4;
        break;
      default:
        ee = 5e3;
    }
    return ee = Z + ee, L = { id: y++, callback: F, priorityLevel: L, startTime: Z, expirationTime: ee, sortIndex: -1 }, Z > b ? (L.sortIndex = Z, t(f, L), n(u) === null && L === n(f) && (E ? (p(j), j = -1) : E = !0, Se(k, Z - b))) : (L.sortIndex = ee, t(u, L), C || x || (C = !0, Y(_))), L;
  }, e.unstable_shouldYield = Ce, e.unstable_wrapCallback = function(L) {
    var F = v;
    return function() {
      var Z = v;
      v = F;
      try {
        return L.apply(this, arguments);
      } finally {
        v = Z;
      }
    };
  };
})(la);
ra.exports = la;
var Af = ra.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Wf = T, Be = Af;
function w(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var oa = /* @__PURE__ */ new Set(), mr = {};
function mn(e, t) {
  In(e, t), In(e + "Capture", t);
}
function In(e, t) {
  for (mr[e] = t, e = 0; e < t.length; e++) oa.add(t[e]);
}
var Mt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Do = Object.prototype.hasOwnProperty, Bf = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Is = {}, Fs = {};
function Zf(e) {
  return Do.call(Fs, e) ? !0 : Do.call(Is, e) ? !1 : Bf.test(e) ? Fs[e] = !0 : (Is[e] = !0, !1);
}
function Hf(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Vf(e, t, n, r) {
  if (t === null || typeof t > "u" || Hf(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === !1;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return !1;
}
function ze(e, t, n, r, l, o, i) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
}
var we = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  we[e] = new ze(e, 0, !1, e, null, !1, !1);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  we[t] = new ze(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  we[e] = new ze(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  we[e] = new ze(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  we[e] = new ze(e, 3, !1, e.toLowerCase(), null, !1, !1);
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
  we[e] = new ze(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function(e) {
  we[e] = new ze(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function(e) {
  we[e] = new ze(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function(e) {
  we[e] = new ze(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Di = /[\-:]([a-z])/g;
function Ui(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(
    Di,
    Ui
  );
  we[t] = new ze(t, 1, !1, e, null, !1, !1);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(Di, Ui);
  we[t] = new ze(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(Di, Ui);
  we[t] = new ze(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function(e) {
  we[e] = new ze(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
we.xlinkHref = new ze("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function(e) {
  we[e] = new ze(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Ai(e, t, n, r) {
  var l = we.hasOwnProperty(t) ? we[t] : null;
  (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Vf(t, n, l, r) && (n = null), r || l === null ? Zf(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var _t = Wf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Ar = Symbol.for("react.element"), yn = Symbol.for("react.portal"), kn = Symbol.for("react.fragment"), Wi = Symbol.for("react.strict_mode"), Uo = Symbol.for("react.profiler"), ia = Symbol.for("react.provider"), sa = Symbol.for("react.context"), Bi = Symbol.for("react.forward_ref"), Ao = Symbol.for("react.suspense"), Wo = Symbol.for("react.suspense_list"), Zi = Symbol.for("react.memo"), Rt = Symbol.for("react.lazy"), ua = Symbol.for("react.offscreen"), Ds = Symbol.iterator;
function Xn(e) {
  return e === null || typeof e != "object" ? null : (e = Ds && e[Ds] || e["@@iterator"], typeof e == "function" ? e : null);
}
var ce = Object.assign, uo;
function nr(e) {
  if (uo === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    uo = t && t[1] || "";
  }
  return `
` + uo + e;
}
var ao = !1;
function co(e, t) {
  if (!e || ao) return "";
  ao = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) if (t = function() {
      throw Error();
    }, Object.defineProperty(t.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(t, []);
      } catch (f) {
        var r = f;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (f) {
        r = f;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (f) {
        r = f;
      }
      e();
    }
  } catch (f) {
    if (f && r && typeof f.stack == "string") {
      for (var l = f.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, s = o.length - 1; 1 <= i && 0 <= s && l[i] !== o[s]; ) s--;
      for (; 1 <= i && 0 <= s; i--, s--) if (l[i] !== o[s]) {
        if (i !== 1 || s !== 1)
          do
            if (i--, s--, 0 > s || l[i] !== o[s]) {
              var u = `
` + l[i].replace(" at new ", " at ");
              return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
            }
          while (1 <= i && 0 <= s);
        break;
      }
    }
  } finally {
    ao = !1, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? nr(e) : "";
}
function Qf(e) {
  switch (e.tag) {
    case 5:
      return nr(e.type);
    case 16:
      return nr("Lazy");
    case 13:
      return nr("Suspense");
    case 19:
      return nr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = co(e.type, !1), e;
    case 11:
      return e = co(e.type.render, !1), e;
    case 1:
      return e = co(e.type, !0), e;
    default:
      return "";
  }
}
function Bo(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case kn:
      return "Fragment";
    case yn:
      return "Portal";
    case Uo:
      return "Profiler";
    case Wi:
      return "StrictMode";
    case Ao:
      return "Suspense";
    case Wo:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case sa:
      return (e.displayName || "Context") + ".Consumer";
    case ia:
      return (e._context.displayName || "Context") + ".Provider";
    case Bi:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Zi:
      return t = e.displayName || null, t !== null ? t : Bo(e.type) || "Memo";
    case Rt:
      t = e._payload, e = e._init;
      try {
        return Bo(e(t));
      } catch {
      }
  }
  return null;
}
function Kf(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Bo(t);
    case 8:
      return t === Wi ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Kt(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function aa(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Xf(e) {
  var t = aa(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var l = n.get, o = n.set;
    return Object.defineProperty(e, t, { configurable: !0, get: function() {
      return l.call(this);
    }, set: function(i) {
      r = "" + i, o.call(this, i);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(i) {
      r = "" + i;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function Wr(e) {
  e._valueTracker || (e._valueTracker = Xf(e));
}
function ca(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(), r = "";
  return e && (r = aa(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
}
function ml(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Zo(e, t) {
  var n = t.checked;
  return ce({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function Us(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Kt(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function fa(e, t) {
  t = t.checked, t != null && Ai(e, "checked", t, !1);
}
function Ho(e, t) {
  fa(e, t);
  var n = Kt(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Vo(e, t.type, n) : t.hasOwnProperty("defaultValue") && Vo(e, t.type, Kt(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function As(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Vo(e, t, n) {
  (t !== "number" || ml(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var rr = Array.isArray;
function Nn(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
  } else {
    for (n = "" + Kt(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        e[l].selected = !0, r && (e[l].defaultSelected = !0);
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Qo(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(w(91));
  return ce({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function Ws(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(w(92));
      if (rr(n)) {
        if (1 < n.length) throw Error(w(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Kt(n) };
}
function da(e, t) {
  var n = Kt(t.value), r = Kt(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function Bs(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function pa(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Ko(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? pa(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Br, ha = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, l);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Br = Br || document.createElement("div"), Br.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Br.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function gr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var ir = {
  animationIterationCount: !0,
  aspectRatio: !0,
  borderImageOutset: !0,
  borderImageSlice: !0,
  borderImageWidth: !0,
  boxFlex: !0,
  boxFlexGroup: !0,
  boxOrdinalGroup: !0,
  columnCount: !0,
  columns: !0,
  flex: !0,
  flexGrow: !0,
  flexPositive: !0,
  flexShrink: !0,
  flexNegative: !0,
  flexOrder: !0,
  gridArea: !0,
  gridRow: !0,
  gridRowEnd: !0,
  gridRowSpan: !0,
  gridRowStart: !0,
  gridColumn: !0,
  gridColumnEnd: !0,
  gridColumnSpan: !0,
  gridColumnStart: !0,
  fontWeight: !0,
  lineClamp: !0,
  lineHeight: !0,
  opacity: !0,
  order: !0,
  orphans: !0,
  tabSize: !0,
  widows: !0,
  zIndex: !0,
  zoom: !0,
  fillOpacity: !0,
  floodOpacity: !0,
  stopOpacity: !0,
  strokeDasharray: !0,
  strokeDashoffset: !0,
  strokeMiterlimit: !0,
  strokeOpacity: !0,
  strokeWidth: !0
}, Yf = ["Webkit", "ms", "Moz", "O"];
Object.keys(ir).forEach(function(e) {
  Yf.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), ir[t] = ir[e];
  });
});
function ma(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || ir.hasOwnProperty(e) && ir[e] ? ("" + t).trim() : t + "px";
}
function ga(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, l = ma(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
  }
}
var Gf = ce({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function Xo(e, t) {
  if (t) {
    if (Gf[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(w(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(w(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(w(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(w(62));
  }
}
function Yo(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Go = null;
function Hi(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Jo = null, Pn = null, zn = null;
function Zs(e) {
  if (e = Or(e)) {
    if (typeof Jo != "function") throw Error(w(280));
    var t = e.stateNode;
    t && (t = Vl(t), Jo(e.stateNode, e.type, t));
  }
}
function va(e) {
  Pn ? zn ? zn.push(e) : zn = [e] : Pn = e;
}
function ya() {
  if (Pn) {
    var e = Pn, t = zn;
    if (zn = Pn = null, Zs(e), t) for (e = 0; e < t.length; e++) Zs(t[e]);
  }
}
function ka(e, t) {
  return e(t);
}
function xa() {
}
var fo = !1;
function wa(e, t, n) {
  if (fo) return e(t, n);
  fo = !0;
  try {
    return ka(e, t, n);
  } finally {
    fo = !1, (Pn !== null || zn !== null) && (xa(), ya());
  }
}
function vr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Vl(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(w(231, t, typeof n));
  return n;
}
var qo = !1;
if (Mt) try {
  var Yn = {};
  Object.defineProperty(Yn, "passive", { get: function() {
    qo = !0;
  } }), window.addEventListener("test", Yn, Yn), window.removeEventListener("test", Yn, Yn);
} catch {
  qo = !1;
}
function Jf(e, t, n, r, l, o, i, s, u) {
  var f = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, f);
  } catch (y) {
    this.onError(y);
  }
}
var sr = !1, gl = null, vl = !1, bo = null, qf = { onError: function(e) {
  sr = !0, gl = e;
} };
function bf(e, t, n, r, l, o, i, s, u) {
  sr = !1, gl = null, Jf.apply(qf, arguments);
}
function ed(e, t, n, r, l, o, i, s, u) {
  if (bf.apply(this, arguments), sr) {
    if (sr) {
      var f = gl;
      sr = !1, gl = null;
    } else throw Error(w(198));
    vl || (vl = !0, bo = f);
  }
}
function gn(e) {
  var t = e, n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do
      t = e, t.flags & 4098 && (n = t.return), e = t.return;
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Ca(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Hs(e) {
  if (gn(e) !== e) throw Error(w(188));
}
function td(e) {
  var t = e.alternate;
  if (!t) {
    if (t = gn(e), t === null) throw Error(w(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var o = l.alternate;
    if (o === null) {
      if (r = l.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === o.child) {
      for (o = l.child; o; ) {
        if (o === n) return Hs(l), e;
        if (o === r) return Hs(l), t;
        o = o.sibling;
      }
      throw Error(w(188));
    }
    if (n.return !== r.return) n = l, r = o;
    else {
      for (var i = !1, s = l.child; s; ) {
        if (s === n) {
          i = !0, n = l, r = o;
          break;
        }
        if (s === r) {
          i = !0, r = l, n = o;
          break;
        }
        s = s.sibling;
      }
      if (!i) {
        for (s = o.child; s; ) {
          if (s === n) {
            i = !0, n = o, r = l;
            break;
          }
          if (s === r) {
            i = !0, r = o, n = l;
            break;
          }
          s = s.sibling;
        }
        if (!i) throw Error(w(189));
      }
    }
    if (n.alternate !== r) throw Error(w(190));
  }
  if (n.tag !== 3) throw Error(w(188));
  return n.stateNode.current === n ? e : t;
}
function Sa(e) {
  return e = td(e), e !== null ? Ma(e) : null;
}
function Ma(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Ma(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var La = Be.unstable_scheduleCallback, Vs = Be.unstable_cancelCallback, nd = Be.unstable_shouldYield, rd = Be.unstable_requestPaint, de = Be.unstable_now, ld = Be.unstable_getCurrentPriorityLevel, Vi = Be.unstable_ImmediatePriority, Ea = Be.unstable_UserBlockingPriority, yl = Be.unstable_NormalPriority, od = Be.unstable_LowPriority, ja = Be.unstable_IdlePriority, Wl = null, ht = null;
function id(e) {
  if (ht && typeof ht.onCommitFiberRoot == "function") try {
    ht.onCommitFiberRoot(Wl, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var ot = Math.clz32 ? Math.clz32 : ad, sd = Math.log, ud = Math.LN2;
function ad(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (sd(e) / ud | 0) | 0;
}
var Zr = 64, Hr = 4194304;
function lr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function kl(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
  if (i !== 0) {
    var s = i & ~l;
    s !== 0 ? r = lr(s) : (o &= i, o !== 0 && (r = lr(o)));
  } else i = n & ~l, i !== 0 ? r = lr(i) : o !== 0 && (r = lr(o));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & l) && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - ot(t), l = 1 << n, r |= e[n], t &= ~l;
  return r;
}
function cd(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function fd(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
    var i = 31 - ot(o), s = 1 << i, u = l[i];
    u === -1 ? (!(s & n) || s & r) && (l[i] = cd(s, t)) : u <= t && (e.expiredLanes |= s), o &= ~s;
  }
}
function ei(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function _a() {
  var e = Zr;
  return Zr <<= 1, !(Zr & 4194240) && (Zr = 64), e;
}
function po(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Rr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ot(t), e[t] = n;
}
function dd(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - ot(n), o = 1 << l;
    t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
  }
}
function Qi(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - ot(n), l = 1 << r;
    l & t | e[r] & t && (e[r] |= t), n &= ~l;
  }
}
var J = 0;
function $a(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Na, Ki, Pa, za, Ra, ti = !1, Vr = [], Ut = null, At = null, Wt = null, yr = /* @__PURE__ */ new Map(), kr = /* @__PURE__ */ new Map(), Ot = [], pd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Qs(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Ut = null;
      break;
    case "dragenter":
    case "dragleave":
      At = null;
      break;
    case "mouseover":
    case "mouseout":
      Wt = null;
      break;
    case "pointerover":
    case "pointerout":
      yr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      kr.delete(t.pointerId);
  }
}
function Gn(e, t, n, r, l, o) {
  return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = Or(t), t !== null && Ki(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
}
function hd(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return Ut = Gn(Ut, e, t, n, r, l), !0;
    case "dragenter":
      return At = Gn(At, e, t, n, r, l), !0;
    case "mouseover":
      return Wt = Gn(Wt, e, t, n, r, l), !0;
    case "pointerover":
      var o = l.pointerId;
      return yr.set(o, Gn(yr.get(o) || null, e, t, n, r, l)), !0;
    case "gotpointercapture":
      return o = l.pointerId, kr.set(o, Gn(kr.get(o) || null, e, t, n, r, l)), !0;
  }
  return !1;
}
function Ta(e) {
  var t = ln(e.target);
  if (t !== null) {
    var n = gn(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = Ca(n), t !== null) {
          e.blockedOn = t, Ra(e.priority, function() {
            Pa(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function ol(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = ni(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      Go = r, n.target.dispatchEvent(r), Go = null;
    } else return t = Or(n), t !== null && Ki(t), e.blockedOn = n, !1;
    t.shift();
  }
  return !0;
}
function Ks(e, t, n) {
  ol(e) && n.delete(t);
}
function md() {
  ti = !1, Ut !== null && ol(Ut) && (Ut = null), At !== null && ol(At) && (At = null), Wt !== null && ol(Wt) && (Wt = null), yr.forEach(Ks), kr.forEach(Ks);
}
function Jn(e, t) {
  e.blockedOn === t && (e.blockedOn = null, ti || (ti = !0, Be.unstable_scheduleCallback(Be.unstable_NormalPriority, md)));
}
function xr(e) {
  function t(l) {
    return Jn(l, e);
  }
  if (0 < Vr.length) {
    Jn(Vr[0], e);
    for (var n = 1; n < Vr.length; n++) {
      var r = Vr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Ut !== null && Jn(Ut, e), At !== null && Jn(At, e), Wt !== null && Jn(Wt, e), yr.forEach(t), kr.forEach(t), n = 0; n < Ot.length; n++) r = Ot[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Ot.length && (n = Ot[0], n.blockedOn === null); ) Ta(n), n.blockedOn === null && Ot.shift();
}
var Rn = _t.ReactCurrentBatchConfig, xl = !0;
function gd(e, t, n, r) {
  var l = J, o = Rn.transition;
  Rn.transition = null;
  try {
    J = 1, Xi(e, t, n, r);
  } finally {
    J = l, Rn.transition = o;
  }
}
function vd(e, t, n, r) {
  var l = J, o = Rn.transition;
  Rn.transition = null;
  try {
    J = 4, Xi(e, t, n, r);
  } finally {
    J = l, Rn.transition = o;
  }
}
function Xi(e, t, n, r) {
  if (xl) {
    var l = ni(e, t, n, r);
    if (l === null) So(e, t, r, wl, n), Qs(e, r);
    else if (hd(l, e, t, n, r)) r.stopPropagation();
    else if (Qs(e, r), t & 4 && -1 < pd.indexOf(e)) {
      for (; l !== null; ) {
        var o = Or(l);
        if (o !== null && Na(o), o = ni(e, t, n, r), o === null && So(e, t, r, wl, n), o === l) break;
        l = o;
      }
      l !== null && r.stopPropagation();
    } else So(e, t, r, null, n);
  }
}
var wl = null;
function ni(e, t, n, r) {
  if (wl = null, e = Hi(r), e = ln(e), e !== null) if (t = gn(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = Ca(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return wl = e, null;
}
function Oa(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (ld()) {
        case Vi:
          return 1;
        case Ea:
          return 4;
        case yl:
        case od:
          return 16;
        case ja:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Ft = null, Yi = null, il = null;
function Ia() {
  if (il) return il;
  var e, t = Yi, n = t.length, r, l = "value" in Ft ? Ft.value : Ft.textContent, o = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++) ;
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
  return il = l.slice(e, 1 < r ? 1 - r : void 0);
}
function sl(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function Qr() {
  return !0;
}
function Xs() {
  return !1;
}
function He(e) {
  function t(n, r, l, o, i) {
    this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
    for (var s in e) e.hasOwnProperty(s) && (n = e[s], this[s] = n ? n(o) : o[s]);
    return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Qr : Xs, this.isPropagationStopped = Xs, this;
  }
  return ce(t.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Qr);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Qr);
  }, persist: function() {
  }, isPersistent: Qr }), t;
}
var Hn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Gi = He(Hn), Tr = ce({}, Hn, { view: 0, detail: 0 }), yd = He(Tr), ho, mo, qn, Bl = ce({}, Tr, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ji, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== qn && (qn && e.type === "mousemove" ? (ho = e.screenX - qn.screenX, mo = e.screenY - qn.screenY) : mo = ho = 0, qn = e), ho);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : mo;
} }), Ys = He(Bl), kd = ce({}, Bl, { dataTransfer: 0 }), xd = He(kd), wd = ce({}, Tr, { relatedTarget: 0 }), go = He(wd), Cd = ce({}, Hn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Sd = He(Cd), Md = ce({}, Hn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Ld = He(Md), Ed = ce({}, Hn, { data: 0 }), Gs = He(Ed), jd = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, _d = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, $d = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Nd(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = $d[e]) ? !!t[e] : !1;
}
function Ji() {
  return Nd;
}
var Pd = ce({}, Tr, { key: function(e) {
  if (e.key) {
    var t = jd[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = sl(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? _d[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ji, charCode: function(e) {
  return e.type === "keypress" ? sl(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? sl(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), zd = He(Pd), Rd = ce({}, Bl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Js = He(Rd), Td = ce({}, Tr, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ji }), Od = He(Td), Id = ce({}, Hn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Fd = He(Id), Dd = ce({}, Bl, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Ud = He(Dd), Ad = [9, 13, 27, 32], qi = Mt && "CompositionEvent" in window, ur = null;
Mt && "documentMode" in document && (ur = document.documentMode);
var Wd = Mt && "TextEvent" in window && !ur, Fa = Mt && (!qi || ur && 8 < ur && 11 >= ur), qs = " ", bs = !1;
function Da(e, t) {
  switch (e) {
    case "keyup":
      return Ad.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Ua(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var xn = !1;
function Bd(e, t) {
  switch (e) {
    case "compositionend":
      return Ua(t);
    case "keypress":
      return t.which !== 32 ? null : (bs = !0, qs);
    case "textInput":
      return e = t.data, e === qs && bs ? null : e;
    default:
      return null;
  }
}
function Zd(e, t) {
  if (xn) return e === "compositionend" || !qi && Da(e, t) ? (e = Ia(), il = Yi = Ft = null, xn = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Fa && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Hd = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function eu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Hd[e.type] : t === "textarea";
}
function Aa(e, t, n, r) {
  va(r), t = Cl(t, "onChange"), 0 < t.length && (n = new Gi("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var ar = null, wr = null;
function Vd(e) {
  Ja(e, 0);
}
function Zl(e) {
  var t = Sn(e);
  if (ca(t)) return e;
}
function Qd(e, t) {
  if (e === "change") return t;
}
var Wa = !1;
if (Mt) {
  var vo;
  if (Mt) {
    var yo = "oninput" in document;
    if (!yo) {
      var tu = document.createElement("div");
      tu.setAttribute("oninput", "return;"), yo = typeof tu.oninput == "function";
    }
    vo = yo;
  } else vo = !1;
  Wa = vo && (!document.documentMode || 9 < document.documentMode);
}
function nu() {
  ar && (ar.detachEvent("onpropertychange", Ba), wr = ar = null);
}
function Ba(e) {
  if (e.propertyName === "value" && Zl(wr)) {
    var t = [];
    Aa(t, wr, e, Hi(e)), wa(Vd, t);
  }
}
function Kd(e, t, n) {
  e === "focusin" ? (nu(), ar = t, wr = n, ar.attachEvent("onpropertychange", Ba)) : e === "focusout" && nu();
}
function Xd(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Zl(wr);
}
function Yd(e, t) {
  if (e === "click") return Zl(t);
}
function Gd(e, t) {
  if (e === "input" || e === "change") return Zl(t);
}
function Jd(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var st = typeof Object.is == "function" ? Object.is : Jd;
function Cr(e, t) {
  if (st(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!Do.call(t, l) || !st(e[l], t[l])) return !1;
  }
  return !0;
}
function ru(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function lu(e, t) {
  var n = ru(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = ru(n);
  }
}
function Za(e, t) {
  return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Za(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
}
function Ha() {
  for (var e = window, t = ml(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = ml(e.document);
  }
  return t;
}
function bi(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function qd(e) {
  var t = Ha(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Za(n.ownerDocument.documentElement, n)) {
    if (r !== null && bi(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var l = n.textContent.length, o = Math.min(r.start, l);
        r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = lu(n, o);
        var i = lu(
          n,
          r
        );
        l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var bd = Mt && "documentMode" in document && 11 >= document.documentMode, wn = null, ri = null, cr = null, li = !1;
function ou(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  li || wn == null || wn !== ml(r) || (r = wn, "selectionStart" in r && bi(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), cr && Cr(cr, r) || (cr = r, r = Cl(ri, "onSelect"), 0 < r.length && (t = new Gi("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = wn)));
}
function Kr(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Cn = { animationend: Kr("Animation", "AnimationEnd"), animationiteration: Kr("Animation", "AnimationIteration"), animationstart: Kr("Animation", "AnimationStart"), transitionend: Kr("Transition", "TransitionEnd") }, ko = {}, Va = {};
Mt && (Va = document.createElement("div").style, "AnimationEvent" in window || (delete Cn.animationend.animation, delete Cn.animationiteration.animation, delete Cn.animationstart.animation), "TransitionEvent" in window || delete Cn.transitionend.transition);
function Hl(e) {
  if (ko[e]) return ko[e];
  if (!Cn[e]) return e;
  var t = Cn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in Va) return ko[e] = t[n];
  return e;
}
var Qa = Hl("animationend"), Ka = Hl("animationiteration"), Xa = Hl("animationstart"), Ya = Hl("transitionend"), Ga = /* @__PURE__ */ new Map(), iu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Yt(e, t) {
  Ga.set(e, t), mn(t, [e]);
}
for (var xo = 0; xo < iu.length; xo++) {
  var wo = iu[xo], e0 = wo.toLowerCase(), t0 = wo[0].toUpperCase() + wo.slice(1);
  Yt(e0, "on" + t0);
}
Yt(Qa, "onAnimationEnd");
Yt(Ka, "onAnimationIteration");
Yt(Xa, "onAnimationStart");
Yt("dblclick", "onDoubleClick");
Yt("focusin", "onFocus");
Yt("focusout", "onBlur");
Yt(Ya, "onTransitionEnd");
In("onMouseEnter", ["mouseout", "mouseover"]);
In("onMouseLeave", ["mouseout", "mouseover"]);
In("onPointerEnter", ["pointerout", "pointerover"]);
In("onPointerLeave", ["pointerout", "pointerover"]);
mn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
mn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
mn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
mn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
mn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
mn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var or = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), n0 = new Set("cancel close invalid load scroll toggle".split(" ").concat(or));
function su(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, ed(r, t, void 0, e), e.currentTarget = null;
}
function Ja(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], l = r.event;
    r = r.listeners;
    e: {
      var o = void 0;
      if (t) for (var i = r.length - 1; 0 <= i; i--) {
        var s = r[i], u = s.instance, f = s.currentTarget;
        if (s = s.listener, u !== o && l.isPropagationStopped()) break e;
        su(l, s, f), o = u;
      }
      else for (i = 0; i < r.length; i++) {
        if (s = r[i], u = s.instance, f = s.currentTarget, s = s.listener, u !== o && l.isPropagationStopped()) break e;
        su(l, s, f), o = u;
      }
    }
  }
  if (vl) throw e = bo, vl = !1, bo = null, e;
}
function ne(e, t) {
  var n = t[ai];
  n === void 0 && (n = t[ai] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (qa(t, e, 2, !1), n.add(r));
}
function Co(e, t, n) {
  var r = 0;
  t && (r |= 4), qa(n, e, r, t);
}
var Xr = "_reactListening" + Math.random().toString(36).slice(2);
function Sr(e) {
  if (!e[Xr]) {
    e[Xr] = !0, oa.forEach(function(n) {
      n !== "selectionchange" && (n0.has(n) || Co(n, !1, e), Co(n, !0, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Xr] || (t[Xr] = !0, Co("selectionchange", !1, t));
  }
}
function qa(e, t, n, r) {
  switch (Oa(t)) {
    case 1:
      var l = gd;
      break;
    case 4:
      l = vd;
      break;
    default:
      l = Xi;
  }
  n = l.bind(null, t, n, e), l = void 0, !qo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
}
function So(e, t, n, r, l) {
  var o = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var i = r.tag;
    if (i === 3 || i === 4) {
      var s = r.stateNode.containerInfo;
      if (s === l || s.nodeType === 8 && s.parentNode === l) break;
      if (i === 4) for (i = r.return; i !== null; ) {
        var u = i.tag;
        if ((u === 3 || u === 4) && (u = i.stateNode.containerInfo, u === l || u.nodeType === 8 && u.parentNode === l)) return;
        i = i.return;
      }
      for (; s !== null; ) {
        if (i = ln(s), i === null) return;
        if (u = i.tag, u === 5 || u === 6) {
          r = o = i;
          continue e;
        }
        s = s.parentNode;
      }
    }
    r = r.return;
  }
  wa(function() {
    var f = o, y = Hi(n), g = [];
    e: {
      var v = Ga.get(e);
      if (v !== void 0) {
        var x = Gi, C = e;
        switch (e) {
          case "keypress":
            if (sl(n) === 0) break e;
          case "keydown":
          case "keyup":
            x = zd;
            break;
          case "focusin":
            C = "focus", x = go;
            break;
          case "focusout":
            C = "blur", x = go;
            break;
          case "beforeblur":
          case "afterblur":
            x = go;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            x = Ys;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            x = xd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            x = Od;
            break;
          case Qa:
          case Ka:
          case Xa:
            x = Sd;
            break;
          case Ya:
            x = Fd;
            break;
          case "scroll":
            x = yd;
            break;
          case "wheel":
            x = Ud;
            break;
          case "copy":
          case "cut":
          case "paste":
            x = Ld;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            x = Js;
        }
        var E = (t & 4) !== 0, X = !E && e === "scroll", p = E ? v !== null ? v + "Capture" : null : v;
        E = [];
        for (var c = f, m; c !== null; ) {
          m = c;
          var k = m.stateNode;
          if (m.tag === 5 && k !== null && (m = k, p !== null && (k = vr(c, p), k != null && E.push(Mr(c, k, m)))), X) break;
          c = c.return;
        }
        0 < E.length && (v = new x(v, C, null, n, y), g.push({ event: v, listeners: E }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (v = e === "mouseover" || e === "pointerover", x = e === "mouseout" || e === "pointerout", v && n !== Go && (C = n.relatedTarget || n.fromElement) && (ln(C) || C[Lt])) break e;
        if ((x || v) && (v = y.window === y ? y : (v = y.ownerDocument) ? v.defaultView || v.parentWindow : window, x ? (C = n.relatedTarget || n.toElement, x = f, C = C ? ln(C) : null, C !== null && (X = gn(C), C !== X || C.tag !== 5 && C.tag !== 6) && (C = null)) : (x = null, C = f), x !== C)) {
          if (E = Ys, k = "onMouseLeave", p = "onMouseEnter", c = "mouse", (e === "pointerout" || e === "pointerover") && (E = Js, k = "onPointerLeave", p = "onPointerEnter", c = "pointer"), X = x == null ? v : Sn(x), m = C == null ? v : Sn(C), v = new E(k, c + "leave", x, n, y), v.target = X, v.relatedTarget = m, k = null, ln(y) === f && (E = new E(p, c + "enter", C, n, y), E.target = m, E.relatedTarget = X, k = E), X = k, x && C) t: {
            for (E = x, p = C, c = 0, m = E; m; m = vn(m)) c++;
            for (m = 0, k = p; k; k = vn(k)) m++;
            for (; 0 < c - m; ) E = vn(E), c--;
            for (; 0 < m - c; ) p = vn(p), m--;
            for (; c--; ) {
              if (E === p || p !== null && E === p.alternate) break t;
              E = vn(E), p = vn(p);
            }
            E = null;
          }
          else E = null;
          x !== null && uu(g, v, x, E, !1), C !== null && X !== null && uu(g, X, C, E, !0);
        }
      }
      e: {
        if (v = f ? Sn(f) : window, x = v.nodeName && v.nodeName.toLowerCase(), x === "select" || x === "input" && v.type === "file") var _ = Qd;
        else if (eu(v)) if (Wa) _ = Gd;
        else {
          _ = Xd;
          var R = Kd;
        }
        else (x = v.nodeName) && x.toLowerCase() === "input" && (v.type === "checkbox" || v.type === "radio") && (_ = Yd);
        if (_ && (_ = _(e, f))) {
          Aa(g, _, n, y);
          break e;
        }
        R && R(e, v, f), e === "focusout" && (R = v._wrapperState) && R.controlled && v.type === "number" && Vo(v, "number", v.value);
      }
      switch (R = f ? Sn(f) : window, e) {
        case "focusin":
          (eu(R) || R.contentEditable === "true") && (wn = R, ri = f, cr = null);
          break;
        case "focusout":
          cr = ri = wn = null;
          break;
        case "mousedown":
          li = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          li = !1, ou(g, n, y);
          break;
        case "selectionchange":
          if (bd) break;
        case "keydown":
        case "keyup":
          ou(g, n, y);
      }
      var $;
      if (qi) e: {
        switch (e) {
          case "compositionstart":
            var j = "onCompositionStart";
            break e;
          case "compositionend":
            j = "onCompositionEnd";
            break e;
          case "compositionupdate":
            j = "onCompositionUpdate";
            break e;
        }
        j = void 0;
      }
      else xn ? Da(e, n) && (j = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (j = "onCompositionStart");
      j && (Fa && n.locale !== "ko" && (xn || j !== "onCompositionStart" ? j === "onCompositionEnd" && xn && ($ = Ia()) : (Ft = y, Yi = "value" in Ft ? Ft.value : Ft.textContent, xn = !0)), R = Cl(f, j), 0 < R.length && (j = new Gs(j, e, null, n, y), g.push({ event: j, listeners: R }), $ ? j.data = $ : ($ = Ua(n), $ !== null && (j.data = $)))), ($ = Wd ? Bd(e, n) : Zd(e, n)) && (f = Cl(f, "onBeforeInput"), 0 < f.length && (y = new Gs("onBeforeInput", "beforeinput", null, n, y), g.push({ event: y, listeners: f }), y.data = $));
    }
    Ja(g, t);
  });
}
function Mr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Cl(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var l = e, o = l.stateNode;
    l.tag === 5 && o !== null && (l = o, o = vr(e, n), o != null && r.unshift(Mr(e, o, l)), o = vr(e, t), o != null && r.push(Mr(e, o, l))), e = e.return;
  }
  return r;
}
function vn(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function uu(e, t, n, r, l) {
  for (var o = t._reactName, i = []; n !== null && n !== r; ) {
    var s = n, u = s.alternate, f = s.stateNode;
    if (u !== null && u === r) break;
    s.tag === 5 && f !== null && (s = f, l ? (u = vr(n, o), u != null && i.unshift(Mr(n, u, s))) : l || (u = vr(n, o), u != null && i.push(Mr(n, u, s)))), n = n.return;
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var r0 = /\r\n?/g, l0 = /\u0000|\uFFFD/g;
function au(e) {
  return (typeof e == "string" ? e : "" + e).replace(r0, `
`).replace(l0, "");
}
function Yr(e, t, n) {
  if (t = au(t), au(e) !== t && n) throw Error(w(425));
}
function Sl() {
}
var oi = null, ii = null;
function si(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var ui = typeof setTimeout == "function" ? setTimeout : void 0, o0 = typeof clearTimeout == "function" ? clearTimeout : void 0, cu = typeof Promise == "function" ? Promise : void 0, i0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof cu < "u" ? function(e) {
  return cu.resolve(null).then(e).catch(s0);
} : ui;
function s0(e) {
  setTimeout(function() {
    throw e;
  });
}
function Mo(e, t) {
  var n = t, r = 0;
  do {
    var l = n.nextSibling;
    if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
      if (r === 0) {
        e.removeChild(l), xr(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = l;
  } while (n);
  xr(t);
}
function Bt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function fu(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Vn = Math.random().toString(36).slice(2), pt = "__reactFiber$" + Vn, Lr = "__reactProps$" + Vn, Lt = "__reactContainer$" + Vn, ai = "__reactEvents$" + Vn, u0 = "__reactListeners$" + Vn, a0 = "__reactHandles$" + Vn;
function ln(e) {
  var t = e[pt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[Lt] || n[pt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = fu(e); e !== null; ) {
        if (n = e[pt]) return n;
        e = fu(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Or(e) {
  return e = e[pt] || e[Lt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function Sn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(w(33));
}
function Vl(e) {
  return e[Lr] || null;
}
var ci = [], Mn = -1;
function Gt(e) {
  return { current: e };
}
function le(e) {
  0 > Mn || (e.current = ci[Mn], ci[Mn] = null, Mn--);
}
function te(e, t) {
  Mn++, ci[Mn] = e.current, e.current = t;
}
var Xt = {}, _e = Gt(Xt), Ie = Gt(!1), cn = Xt;
function Fn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Xt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var l = {}, o;
  for (o in n) l[o] = t[o];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
}
function Fe(e) {
  return e = e.childContextTypes, e != null;
}
function Ml() {
  le(Ie), le(_e);
}
function du(e, t, n) {
  if (_e.current !== Xt) throw Error(w(168));
  te(_e, t), te(Ie, n);
}
function ba(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(w(108, Kf(e) || "Unknown", l));
  return ce({}, n, r);
}
function Ll(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Xt, cn = _e.current, te(_e, e), te(Ie, Ie.current), !0;
}
function pu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(w(169));
  n ? (e = ba(e, t, cn), r.__reactInternalMemoizedMergedChildContext = e, le(Ie), le(_e), te(_e, e)) : le(Ie), te(Ie, n);
}
var xt = null, Ql = !1, Lo = !1;
function ec(e) {
  xt === null ? xt = [e] : xt.push(e);
}
function c0(e) {
  Ql = !0, ec(e);
}
function Jt() {
  if (!Lo && xt !== null) {
    Lo = !0;
    var e = 0, t = J;
    try {
      var n = xt;
      for (J = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(!0);
        while (r !== null);
      }
      xt = null, Ql = !1;
    } catch (l) {
      throw xt !== null && (xt = xt.slice(e + 1)), La(Vi, Jt), l;
    } finally {
      J = t, Lo = !1;
    }
  }
  return null;
}
var Ln = [], En = 0, El = null, jl = 0, Qe = [], Ke = 0, fn = null, wt = 1, Ct = "";
function nn(e, t) {
  Ln[En++] = jl, Ln[En++] = El, El = e, jl = t;
}
function tc(e, t, n) {
  Qe[Ke++] = wt, Qe[Ke++] = Ct, Qe[Ke++] = fn, fn = e;
  var r = wt;
  e = Ct;
  var l = 32 - ot(r) - 1;
  r &= ~(1 << l), n += 1;
  var o = 32 - ot(t) + l;
  if (30 < o) {
    var i = l - l % 5;
    o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, wt = 1 << 32 - ot(t) + l | n << l | r, Ct = o + e;
  } else wt = 1 << o | n << l | r, Ct = e;
}
function es(e) {
  e.return !== null && (nn(e, 1), tc(e, 1, 0));
}
function ts(e) {
  for (; e === El; ) El = Ln[--En], Ln[En] = null, jl = Ln[--En], Ln[En] = null;
  for (; e === fn; ) fn = Qe[--Ke], Qe[Ke] = null, Ct = Qe[--Ke], Qe[Ke] = null, wt = Qe[--Ke], Qe[Ke] = null;
}
var We = null, Ae = null, ie = !1, lt = null;
function nc(e, t) {
  var n = Ye(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function hu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, We = e, Ae = Bt(t.firstChild), !0) : !1;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, We = e, Ae = null, !0) : !1;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = fn !== null ? { id: wt, overflow: Ct } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ye(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, We = e, Ae = null, !0) : !1;
    default:
      return !1;
  }
}
function fi(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function di(e) {
  if (ie) {
    var t = Ae;
    if (t) {
      var n = t;
      if (!hu(e, t)) {
        if (fi(e)) throw Error(w(418));
        t = Bt(n.nextSibling);
        var r = We;
        t && hu(e, t) ? nc(r, n) : (e.flags = e.flags & -4097 | 2, ie = !1, We = e);
      }
    } else {
      if (fi(e)) throw Error(w(418));
      e.flags = e.flags & -4097 | 2, ie = !1, We = e;
    }
  }
}
function mu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  We = e;
}
function Gr(e) {
  if (e !== We) return !1;
  if (!ie) return mu(e), ie = !0, !1;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !si(e.type, e.memoizedProps)), t && (t = Ae)) {
    if (fi(e)) throw rc(), Error(w(418));
    for (; t; ) nc(e, t), t = Bt(t.nextSibling);
  }
  if (mu(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(w(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ae = Bt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Ae = null;
    }
  } else Ae = We ? Bt(e.stateNode.nextSibling) : null;
  return !0;
}
function rc() {
  for (var e = Ae; e; ) e = Bt(e.nextSibling);
}
function Dn() {
  Ae = We = null, ie = !1;
}
function ns(e) {
  lt === null ? lt = [e] : lt.push(e);
}
var f0 = _t.ReactCurrentBatchConfig;
function bn(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(w(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(w(147, e));
      var l = r, o = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
        var s = l.refs;
        i === null ? delete s[o] : s[o] = i;
      }, t._stringRef = o, t);
    }
    if (typeof e != "string") throw Error(w(284));
    if (!n._owner) throw Error(w(290, e));
  }
  return e;
}
function Jr(e, t) {
  throw e = Object.prototype.toString.call(t), Error(w(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function gu(e) {
  var t = e._init;
  return t(e._payload);
}
function lc(e) {
  function t(p, c) {
    if (e) {
      var m = p.deletions;
      m === null ? (p.deletions = [c], p.flags |= 16) : m.push(c);
    }
  }
  function n(p, c) {
    if (!e) return null;
    for (; c !== null; ) t(p, c), c = c.sibling;
    return null;
  }
  function r(p, c) {
    for (p = /* @__PURE__ */ new Map(); c !== null; ) c.key !== null ? p.set(c.key, c) : p.set(c.index, c), c = c.sibling;
    return p;
  }
  function l(p, c) {
    return p = Qt(p, c), p.index = 0, p.sibling = null, p;
  }
  function o(p, c, m) {
    return p.index = m, e ? (m = p.alternate, m !== null ? (m = m.index, m < c ? (p.flags |= 2, c) : m) : (p.flags |= 2, c)) : (p.flags |= 1048576, c);
  }
  function i(p) {
    return e && p.alternate === null && (p.flags |= 2), p;
  }
  function s(p, c, m, k) {
    return c === null || c.tag !== 6 ? (c = zo(m, p.mode, k), c.return = p, c) : (c = l(c, m), c.return = p, c);
  }
  function u(p, c, m, k) {
    var _ = m.type;
    return _ === kn ? y(p, c, m.props.children, k, m.key) : c !== null && (c.elementType === _ || typeof _ == "object" && _ !== null && _.$$typeof === Rt && gu(_) === c.type) ? (k = l(c, m.props), k.ref = bn(p, c, m), k.return = p, k) : (k = hl(m.type, m.key, m.props, null, p.mode, k), k.ref = bn(p, c, m), k.return = p, k);
  }
  function f(p, c, m, k) {
    return c === null || c.tag !== 4 || c.stateNode.containerInfo !== m.containerInfo || c.stateNode.implementation !== m.implementation ? (c = Ro(m, p.mode, k), c.return = p, c) : (c = l(c, m.children || []), c.return = p, c);
  }
  function y(p, c, m, k, _) {
    return c === null || c.tag !== 7 ? (c = an(m, p.mode, k, _), c.return = p, c) : (c = l(c, m), c.return = p, c);
  }
  function g(p, c, m) {
    if (typeof c == "string" && c !== "" || typeof c == "number") return c = zo("" + c, p.mode, m), c.return = p, c;
    if (typeof c == "object" && c !== null) {
      switch (c.$$typeof) {
        case Ar:
          return m = hl(c.type, c.key, c.props, null, p.mode, m), m.ref = bn(p, null, c), m.return = p, m;
        case yn:
          return c = Ro(c, p.mode, m), c.return = p, c;
        case Rt:
          var k = c._init;
          return g(p, k(c._payload), m);
      }
      if (rr(c) || Xn(c)) return c = an(c, p.mode, m, null), c.return = p, c;
      Jr(p, c);
    }
    return null;
  }
  function v(p, c, m, k) {
    var _ = c !== null ? c.key : null;
    if (typeof m == "string" && m !== "" || typeof m == "number") return _ !== null ? null : s(p, c, "" + m, k);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case Ar:
          return m.key === _ ? u(p, c, m, k) : null;
        case yn:
          return m.key === _ ? f(p, c, m, k) : null;
        case Rt:
          return _ = m._init, v(
            p,
            c,
            _(m._payload),
            k
          );
      }
      if (rr(m) || Xn(m)) return _ !== null ? null : y(p, c, m, k, null);
      Jr(p, m);
    }
    return null;
  }
  function x(p, c, m, k, _) {
    if (typeof k == "string" && k !== "" || typeof k == "number") return p = p.get(m) || null, s(c, p, "" + k, _);
    if (typeof k == "object" && k !== null) {
      switch (k.$$typeof) {
        case Ar:
          return p = p.get(k.key === null ? m : k.key) || null, u(c, p, k, _);
        case yn:
          return p = p.get(k.key === null ? m : k.key) || null, f(c, p, k, _);
        case Rt:
          var R = k._init;
          return x(p, c, m, R(k._payload), _);
      }
      if (rr(k) || Xn(k)) return p = p.get(m) || null, y(c, p, k, _, null);
      Jr(c, k);
    }
    return null;
  }
  function C(p, c, m, k) {
    for (var _ = null, R = null, $ = c, j = c = 0, G = null; $ !== null && j < m.length; j++) {
      $.index > j ? (G = $, $ = null) : G = $.sibling;
      var I = v(p, $, m[j], k);
      if (I === null) {
        $ === null && ($ = G);
        break;
      }
      e && $ && I.alternate === null && t(p, $), c = o(I, c, j), R === null ? _ = I : R.sibling = I, R = I, $ = G;
    }
    if (j === m.length) return n(p, $), ie && nn(p, j), _;
    if ($ === null) {
      for (; j < m.length; j++) $ = g(p, m[j], k), $ !== null && (c = o($, c, j), R === null ? _ = $ : R.sibling = $, R = $);
      return ie && nn(p, j), _;
    }
    for ($ = r(p, $); j < m.length; j++) G = x($, p, j, m[j], k), G !== null && (e && G.alternate !== null && $.delete(G.key === null ? j : G.key), c = o(G, c, j), R === null ? _ = G : R.sibling = G, R = G);
    return e && $.forEach(function(Ce) {
      return t(p, Ce);
    }), ie && nn(p, j), _;
  }
  function E(p, c, m, k) {
    var _ = Xn(m);
    if (typeof _ != "function") throw Error(w(150));
    if (m = _.call(m), m == null) throw Error(w(151));
    for (var R = _ = null, $ = c, j = c = 0, G = null, I = m.next(); $ !== null && !I.done; j++, I = m.next()) {
      $.index > j ? (G = $, $ = null) : G = $.sibling;
      var Ce = v(p, $, I.value, k);
      if (Ce === null) {
        $ === null && ($ = G);
        break;
      }
      e && $ && Ce.alternate === null && t(p, $), c = o(Ce, c, j), R === null ? _ = Ce : R.sibling = Ce, R = Ce, $ = G;
    }
    if (I.done) return n(
      p,
      $
    ), ie && nn(p, j), _;
    if ($ === null) {
      for (; !I.done; j++, I = m.next()) I = g(p, I.value, k), I !== null && (c = o(I, c, j), R === null ? _ = I : R.sibling = I, R = I);
      return ie && nn(p, j), _;
    }
    for ($ = r(p, $); !I.done; j++, I = m.next()) I = x($, p, j, I.value, k), I !== null && (e && I.alternate !== null && $.delete(I.key === null ? j : I.key), c = o(I, c, j), R === null ? _ = I : R.sibling = I, R = I);
    return e && $.forEach(function(ut) {
      return t(p, ut);
    }), ie && nn(p, j), _;
  }
  function X(p, c, m, k) {
    if (typeof m == "object" && m !== null && m.type === kn && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case Ar:
          e: {
            for (var _ = m.key, R = c; R !== null; ) {
              if (R.key === _) {
                if (_ = m.type, _ === kn) {
                  if (R.tag === 7) {
                    n(p, R.sibling), c = l(R, m.props.children), c.return = p, p = c;
                    break e;
                  }
                } else if (R.elementType === _ || typeof _ == "object" && _ !== null && _.$$typeof === Rt && gu(_) === R.type) {
                  n(p, R.sibling), c = l(R, m.props), c.ref = bn(p, R, m), c.return = p, p = c;
                  break e;
                }
                n(p, R);
                break;
              } else t(p, R);
              R = R.sibling;
            }
            m.type === kn ? (c = an(m.props.children, p.mode, k, m.key), c.return = p, p = c) : (k = hl(m.type, m.key, m.props, null, p.mode, k), k.ref = bn(p, c, m), k.return = p, p = k);
          }
          return i(p);
        case yn:
          e: {
            for (R = m.key; c !== null; ) {
              if (c.key === R) if (c.tag === 4 && c.stateNode.containerInfo === m.containerInfo && c.stateNode.implementation === m.implementation) {
                n(p, c.sibling), c = l(c, m.children || []), c.return = p, p = c;
                break e;
              } else {
                n(p, c);
                break;
              }
              else t(p, c);
              c = c.sibling;
            }
            c = Ro(m, p.mode, k), c.return = p, p = c;
          }
          return i(p);
        case Rt:
          return R = m._init, X(p, c, R(m._payload), k);
      }
      if (rr(m)) return C(p, c, m, k);
      if (Xn(m)) return E(p, c, m, k);
      Jr(p, m);
    }
    return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m, c !== null && c.tag === 6 ? (n(p, c.sibling), c = l(c, m), c.return = p, p = c) : (n(p, c), c = zo(m, p.mode, k), c.return = p, p = c), i(p)) : n(p, c);
  }
  return X;
}
var Un = lc(!0), oc = lc(!1), _l = Gt(null), $l = null, jn = null, rs = null;
function ls() {
  rs = jn = $l = null;
}
function os(e) {
  var t = _l.current;
  le(_l), e._currentValue = t;
}
function pi(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Tn(e, t) {
  $l = e, rs = jn = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Oe = !0), e.firstContext = null);
}
function Je(e) {
  var t = e._currentValue;
  if (rs !== e) if (e = { context: e, memoizedValue: t, next: null }, jn === null) {
    if ($l === null) throw Error(w(308));
    jn = e, $l.dependencies = { lanes: 0, firstContext: e };
  } else jn = jn.next = e;
  return t;
}
var on = null;
function is(e) {
  on === null ? on = [e] : on.push(e);
}
function ic(e, t, n, r) {
  var l = t.interleaved;
  return l === null ? (n.next = n, is(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Et(e, r);
}
function Et(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Tt = !1;
function ss(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function sc(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function St(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Zt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, Q & 2) {
    var l = r.pending;
    return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Et(e, n);
  }
  return l = r.interleaved, l === null ? (t.next = t, is(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Et(e, n);
}
function ul(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Qi(e, n);
  }
}
function vu(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var l = null, o = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        o === null ? l = o = i : o = o.next = i, n = n.next;
      } while (n !== null);
      o === null ? l = o = t : o = o.next = t;
    } else l = o = t;
    n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function Nl(e, t, n, r) {
  var l = e.updateQueue;
  Tt = !1;
  var o = l.firstBaseUpdate, i = l.lastBaseUpdate, s = l.shared.pending;
  if (s !== null) {
    l.shared.pending = null;
    var u = s, f = u.next;
    u.next = null, i === null ? o = f : i.next = f, i = u;
    var y = e.alternate;
    y !== null && (y = y.updateQueue, s = y.lastBaseUpdate, s !== i && (s === null ? y.firstBaseUpdate = f : s.next = f, y.lastBaseUpdate = u));
  }
  if (o !== null) {
    var g = l.baseState;
    i = 0, y = f = u = null, s = o;
    do {
      var v = s.lane, x = s.eventTime;
      if ((r & v) === v) {
        y !== null && (y = y.next = {
          eventTime: x,
          lane: 0,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        });
        e: {
          var C = e, E = s;
          switch (v = t, x = n, E.tag) {
            case 1:
              if (C = E.payload, typeof C == "function") {
                g = C.call(x, g, v);
                break e;
              }
              g = C;
              break e;
            case 3:
              C.flags = C.flags & -65537 | 128;
            case 0:
              if (C = E.payload, v = typeof C == "function" ? C.call(x, g, v) : C, v == null) break e;
              g = ce({}, g, v);
              break e;
            case 2:
              Tt = !0;
          }
        }
        s.callback !== null && s.lane !== 0 && (e.flags |= 64, v = l.effects, v === null ? l.effects = [s] : v.push(s));
      } else x = { eventTime: x, lane: v, tag: s.tag, payload: s.payload, callback: s.callback, next: null }, y === null ? (f = y = x, u = g) : y = y.next = x, i |= v;
      if (s = s.next, s === null) {
        if (s = l.shared.pending, s === null) break;
        v = s, s = v.next, v.next = null, l.lastBaseUpdate = v, l.shared.pending = null;
      }
    } while (!0);
    if (y === null && (u = g), l.baseState = u, l.firstBaseUpdate = f, l.lastBaseUpdate = y, t = l.shared.interleaved, t !== null) {
      l = t;
      do
        i |= l.lane, l = l.next;
      while (l !== t);
    } else o === null && (l.shared.lanes = 0);
    pn |= i, e.lanes = i, e.memoizedState = g;
  }
}
function yu(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], l = r.callback;
    if (l !== null) {
      if (r.callback = null, r = n, typeof l != "function") throw Error(w(191, l));
      l.call(r);
    }
  }
}
var Ir = {}, mt = Gt(Ir), Er = Gt(Ir), jr = Gt(Ir);
function sn(e) {
  if (e === Ir) throw Error(w(174));
  return e;
}
function us(e, t) {
  switch (te(jr, t), te(Er, e), te(mt, Ir), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Ko(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ko(t, e);
  }
  le(mt), te(mt, t);
}
function An() {
  le(mt), le(Er), le(jr);
}
function uc(e) {
  sn(jr.current);
  var t = sn(mt.current), n = Ko(t, e.type);
  t !== n && (te(Er, e), te(mt, n));
}
function as(e) {
  Er.current === e && (le(mt), le(Er));
}
var ue = Gt(0);
function Pl(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      t.child.return = t, t = t.child;
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    t.sibling.return = t.return, t = t.sibling;
  }
  return null;
}
var Eo = [];
function cs() {
  for (var e = 0; e < Eo.length; e++) Eo[e]._workInProgressVersionPrimary = null;
  Eo.length = 0;
}
var al = _t.ReactCurrentDispatcher, jo = _t.ReactCurrentBatchConfig, dn = 0, ae = null, he = null, ve = null, zl = !1, fr = !1, _r = 0, d0 = 0;
function Le() {
  throw Error(w(321));
}
function fs(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!st(e[n], t[n])) return !1;
  return !0;
}
function ds(e, t, n, r, l, o) {
  if (dn = o, ae = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, al.current = e === null || e.memoizedState === null ? g0 : v0, e = n(r, l), fr) {
    o = 0;
    do {
      if (fr = !1, _r = 0, 25 <= o) throw Error(w(301));
      o += 1, ve = he = null, t.updateQueue = null, al.current = y0, e = n(r, l);
    } while (fr);
  }
  if (al.current = Rl, t = he !== null && he.next !== null, dn = 0, ve = he = ae = null, zl = !1, t) throw Error(w(300));
  return e;
}
function ps() {
  var e = _r !== 0;
  return _r = 0, e;
}
function dt() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return ve === null ? ae.memoizedState = ve = e : ve = ve.next = e, ve;
}
function qe() {
  if (he === null) {
    var e = ae.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = he.next;
  var t = ve === null ? ae.memoizedState : ve.next;
  if (t !== null) ve = t, he = e;
  else {
    if (e === null) throw Error(w(310));
    he = e, e = { memoizedState: he.memoizedState, baseState: he.baseState, baseQueue: he.baseQueue, queue: he.queue, next: null }, ve === null ? ae.memoizedState = ve = e : ve = ve.next = e;
  }
  return ve;
}
function $r(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function _o(e) {
  var t = qe(), n = t.queue;
  if (n === null) throw Error(w(311));
  n.lastRenderedReducer = e;
  var r = he, l = r.baseQueue, o = n.pending;
  if (o !== null) {
    if (l !== null) {
      var i = l.next;
      l.next = o.next, o.next = i;
    }
    r.baseQueue = l = o, n.pending = null;
  }
  if (l !== null) {
    o = l.next, r = r.baseState;
    var s = i = null, u = null, f = o;
    do {
      var y = f.lane;
      if ((dn & y) === y) u !== null && (u = u.next = { lane: 0, action: f.action, hasEagerState: f.hasEagerState, eagerState: f.eagerState, next: null }), r = f.hasEagerState ? f.eagerState : e(r, f.action);
      else {
        var g = {
          lane: y,
          action: f.action,
          hasEagerState: f.hasEagerState,
          eagerState: f.eagerState,
          next: null
        };
        u === null ? (s = u = g, i = r) : u = u.next = g, ae.lanes |= y, pn |= y;
      }
      f = f.next;
    } while (f !== null && f !== o);
    u === null ? i = r : u.next = s, st(r, t.memoizedState) || (Oe = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = u, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    l = e;
    do
      o = l.lane, ae.lanes |= o, pn |= o, l = l.next;
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function $o(e) {
  var t = qe(), n = t.queue;
  if (n === null) throw Error(w(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, l = n.pending, o = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = l = l.next;
    do
      o = e(o, i.action), i = i.next;
    while (i !== l);
    st(o, t.memoizedState) || (Oe = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
  }
  return [o, r];
}
function ac() {
}
function cc(e, t) {
  var n = ae, r = qe(), l = t(), o = !st(r.memoizedState, l);
  if (o && (r.memoizedState = l, Oe = !0), r = r.queue, hs(pc.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || ve !== null && ve.memoizedState.tag & 1) {
    if (n.flags |= 2048, Nr(9, dc.bind(null, n, r, l, t), void 0, null), ye === null) throw Error(w(349));
    dn & 30 || fc(n, t, l);
  }
  return l;
}
function fc(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ae.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function dc(e, t, n, r) {
  t.value = n, t.getSnapshot = r, hc(t) && mc(e);
}
function pc(e, t, n) {
  return n(function() {
    hc(t) && mc(e);
  });
}
function hc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !st(e, n);
  } catch {
    return !0;
  }
}
function mc(e) {
  var t = Et(e, 1);
  t !== null && it(t, e, 1, -1);
}
function ku(e) {
  var t = dt();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: $r, lastRenderedState: e }, t.queue = e, e = e.dispatch = m0.bind(null, ae, e), [t.memoizedState, e];
}
function Nr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = ae.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, ae.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function gc() {
  return qe().memoizedState;
}
function cl(e, t, n, r) {
  var l = dt();
  ae.flags |= e, l.memoizedState = Nr(1 | t, n, void 0, r === void 0 ? null : r);
}
function Kl(e, t, n, r) {
  var l = qe();
  r = r === void 0 ? null : r;
  var o = void 0;
  if (he !== null) {
    var i = he.memoizedState;
    if (o = i.destroy, r !== null && fs(r, i.deps)) {
      l.memoizedState = Nr(t, n, o, r);
      return;
    }
  }
  ae.flags |= e, l.memoizedState = Nr(1 | t, n, o, r);
}
function xu(e, t) {
  return cl(8390656, 8, e, t);
}
function hs(e, t) {
  return Kl(2048, 8, e, t);
}
function vc(e, t) {
  return Kl(4, 2, e, t);
}
function yc(e, t) {
  return Kl(4, 4, e, t);
}
function kc(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function xc(e, t, n) {
  return n = n != null ? n.concat([e]) : null, Kl(4, 4, kc.bind(null, t, e), n);
}
function ms() {
}
function wc(e, t) {
  var n = qe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && fs(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function Cc(e, t) {
  var n = qe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && fs(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function Sc(e, t, n) {
  return dn & 21 ? (st(n, t) || (n = _a(), ae.lanes |= n, pn |= n, e.baseState = !0), t) : (e.baseState && (e.baseState = !1, Oe = !0), e.memoizedState = n);
}
function p0(e, t) {
  var n = J;
  J = n !== 0 && 4 > n ? n : 4, e(!0);
  var r = jo.transition;
  jo.transition = {};
  try {
    e(!1), t();
  } finally {
    J = n, jo.transition = r;
  }
}
function Mc() {
  return qe().memoizedState;
}
function h0(e, t, n) {
  var r = Vt(e);
  if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Lc(e)) Ec(t, n);
  else if (n = ic(e, t, n, r), n !== null) {
    var l = Ne();
    it(n, e, r, l), jc(n, t, r);
  }
}
function m0(e, t, n) {
  var r = Vt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Lc(e)) Ec(t, l);
  else {
    var o = e.alternate;
    if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
      var i = t.lastRenderedState, s = o(i, n);
      if (l.hasEagerState = !0, l.eagerState = s, st(s, i)) {
        var u = t.interleaved;
        u === null ? (l.next = l, is(t)) : (l.next = u.next, u.next = l), t.interleaved = l;
        return;
      }
    } catch {
    } finally {
    }
    n = ic(e, t, l, r), n !== null && (l = Ne(), it(n, e, r, l), jc(n, t, r));
  }
}
function Lc(e) {
  var t = e.alternate;
  return e === ae || t !== null && t === ae;
}
function Ec(e, t) {
  fr = zl = !0;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function jc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, Qi(e, n);
  }
}
var Rl = { readContext: Je, useCallback: Le, useContext: Le, useEffect: Le, useImperativeHandle: Le, useInsertionEffect: Le, useLayoutEffect: Le, useMemo: Le, useReducer: Le, useRef: Le, useState: Le, useDebugValue: Le, useDeferredValue: Le, useTransition: Le, useMutableSource: Le, useSyncExternalStore: Le, useId: Le, unstable_isNewReconciler: !1 }, g0 = { readContext: Je, useCallback: function(e, t) {
  return dt().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: Je, useEffect: xu, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, cl(
    4194308,
    4,
    kc.bind(null, t, e),
    n
  );
}, useLayoutEffect: function(e, t) {
  return cl(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return cl(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = dt();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = dt();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = h0.bind(null, ae, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = dt();
  return e = { current: e }, t.memoizedState = e;
}, useState: ku, useDebugValue: ms, useDeferredValue: function(e) {
  return dt().memoizedState = e;
}, useTransition: function() {
  var e = ku(!1), t = e[0];
  return e = p0.bind(null, e[1]), dt().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = ae, l = dt();
  if (ie) {
    if (n === void 0) throw Error(w(407));
    n = n();
  } else {
    if (n = t(), ye === null) throw Error(w(349));
    dn & 30 || fc(r, t, n);
  }
  l.memoizedState = n;
  var o = { value: n, getSnapshot: t };
  return l.queue = o, xu(pc.bind(
    null,
    r,
    o,
    e
  ), [e]), r.flags |= 2048, Nr(9, dc.bind(null, r, o, n, t), void 0, null), n;
}, useId: function() {
  var e = dt(), t = ye.identifierPrefix;
  if (ie) {
    var n = Ct, r = wt;
    n = (r & ~(1 << 32 - ot(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = _r++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = d0++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: !1 }, v0 = {
  readContext: Je,
  useCallback: wc,
  useContext: Je,
  useEffect: hs,
  useImperativeHandle: xc,
  useInsertionEffect: vc,
  useLayoutEffect: yc,
  useMemo: Cc,
  useReducer: _o,
  useRef: gc,
  useState: function() {
    return _o($r);
  },
  useDebugValue: ms,
  useDeferredValue: function(e) {
    var t = qe();
    return Sc(t, he.memoizedState, e);
  },
  useTransition: function() {
    var e = _o($r)[0], t = qe().memoizedState;
    return [e, t];
  },
  useMutableSource: ac,
  useSyncExternalStore: cc,
  useId: Mc,
  unstable_isNewReconciler: !1
}, y0 = { readContext: Je, useCallback: wc, useContext: Je, useEffect: hs, useImperativeHandle: xc, useInsertionEffect: vc, useLayoutEffect: yc, useMemo: Cc, useReducer: $o, useRef: gc, useState: function() {
  return $o($r);
}, useDebugValue: ms, useDeferredValue: function(e) {
  var t = qe();
  return he === null ? t.memoizedState = e : Sc(t, he.memoizedState, e);
}, useTransition: function() {
  var e = $o($r)[0], t = qe().memoizedState;
  return [e, t];
}, useMutableSource: ac, useSyncExternalStore: cc, useId: Mc, unstable_isNewReconciler: !1 };
function nt(e, t) {
  if (e && e.defaultProps) {
    t = ce({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function hi(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : ce({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var Xl = { isMounted: function(e) {
  return (e = e._reactInternals) ? gn(e) === e : !1;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ne(), l = Vt(e), o = St(r, l);
  o.payload = t, n != null && (o.callback = n), t = Zt(e, o, l), t !== null && (it(t, e, l, r), ul(t, e, l));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = Ne(), l = Vt(e), o = St(r, l);
  o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Zt(e, o, l), t !== null && (it(t, e, l, r), ul(t, e, l));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = Ne(), r = Vt(e), l = St(n, r);
  l.tag = 2, t != null && (l.callback = t), t = Zt(e, l, r), t !== null && (it(t, e, r, n), ul(t, e, r));
} };
function wu(e, t, n, r, l, o, i) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !Cr(n, r) || !Cr(l, o) : !0;
}
function _c(e, t, n) {
  var r = !1, l = Xt, o = t.contextType;
  return typeof o == "object" && o !== null ? o = Je(o) : (l = Fe(t) ? cn : _e.current, r = t.contextTypes, o = (r = r != null) ? Fn(e, l) : Xt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = Xl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
}
function Cu(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Xl.enqueueReplaceState(t, t.state, null);
}
function mi(e, t, n, r) {
  var l = e.stateNode;
  l.props = n, l.state = e.memoizedState, l.refs = {}, ss(e);
  var o = t.contextType;
  typeof o == "object" && o !== null ? l.context = Je(o) : (o = Fe(t) ? cn : _e.current, l.context = Fn(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (hi(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && Xl.enqueueReplaceState(l, l.state, null), Nl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
}
function Wn(e, t) {
  try {
    var n = "", r = t;
    do
      n += Qf(r), r = r.return;
    while (r);
    var l = n;
  } catch (o) {
    l = `
Error generating stack: ` + o.message + `
` + o.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function No(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function gi(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var k0 = typeof WeakMap == "function" ? WeakMap : Map;
function $c(e, t, n) {
  n = St(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    Ol || (Ol = !0, Ei = r), gi(e, t);
  }, n;
}
function Nc(e, t, n) {
  n = St(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    n.payload = function() {
      return r(l);
    }, n.callback = function() {
      gi(e, t);
    };
  }
  var o = e.stateNode;
  return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
    gi(e, t), typeof r != "function" && (Ht === null ? Ht = /* @__PURE__ */ new Set([this]) : Ht.add(this));
    var i = t.stack;
    this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
  }), n;
}
function Su(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new k0();
    var l = /* @__PURE__ */ new Set();
    r.set(t, l);
  } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
  l.has(n) || (l.add(n), e = R0.bind(null, e, t, n), t.then(e, e));
}
function Mu(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Lu(e, t, n, r, l) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = l, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = St(-1, 1), t.tag = 2, Zt(n, t, 1))), n.lanes |= 1), e);
}
var x0 = _t.ReactCurrentOwner, Oe = !1;
function $e(e, t, n, r) {
  t.child = e === null ? oc(t, null, n, r) : Un(t, e.child, n, r);
}
function Eu(e, t, n, r, l) {
  n = n.render;
  var o = t.ref;
  return Tn(t, l), r = ds(e, t, n, r, o, l), n = ps(), e !== null && !Oe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jt(e, t, l)) : (ie && n && es(t), t.flags |= 1, $e(e, t, r, l), t.child);
}
function ju(e, t, n, r, l) {
  if (e === null) {
    var o = n.type;
    return typeof o == "function" && !Ss(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Pc(e, t, o, r, l)) : (e = hl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (o = e.child, !(e.lanes & l)) {
    var i = o.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Cr, n(i, r) && e.ref === t.ref) return jt(e, t, l);
  }
  return t.flags |= 1, e = Qt(o, r), e.ref = t.ref, e.return = t, t.child = e;
}
function Pc(e, t, n, r, l) {
  if (e !== null) {
    var o = e.memoizedProps;
    if (Cr(o, r) && e.ref === t.ref) if (Oe = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) e.flags & 131072 && (Oe = !0);
    else return t.lanes = e.lanes, jt(e, t, l);
  }
  return vi(e, t, n, r, l);
}
function zc(e, t, n) {
  var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, te($n, Ue), Ue |= n;
  else {
    if (!(n & 1073741824)) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, te($n, Ue), Ue |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, te($n, Ue), Ue |= r;
  }
  else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, te($n, Ue), Ue |= r;
  return $e(e, t, l, n), t.child;
}
function Rc(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function vi(e, t, n, r, l) {
  var o = Fe(n) ? cn : _e.current;
  return o = Fn(t, o), Tn(t, l), n = ds(e, t, n, r, o, l), r = ps(), e !== null && !Oe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, jt(e, t, l)) : (ie && r && es(t), t.flags |= 1, $e(e, t, n, l), t.child);
}
function _u(e, t, n, r, l) {
  if (Fe(n)) {
    var o = !0;
    Ll(t);
  } else o = !1;
  if (Tn(t, l), t.stateNode === null) fl(e, t), _c(t, n, r), mi(t, n, r, l), r = !0;
  else if (e === null) {
    var i = t.stateNode, s = t.memoizedProps;
    i.props = s;
    var u = i.context, f = n.contextType;
    typeof f == "object" && f !== null ? f = Je(f) : (f = Fe(n) ? cn : _e.current, f = Fn(t, f));
    var y = n.getDerivedStateFromProps, g = typeof y == "function" || typeof i.getSnapshotBeforeUpdate == "function";
    g || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== r || u !== f) && Cu(t, i, r, f), Tt = !1;
    var v = t.memoizedState;
    i.state = v, Nl(t, r, i, l), u = t.memoizedState, s !== r || v !== u || Ie.current || Tt ? (typeof y == "function" && (hi(t, n, y, r), u = t.memoizedState), (s = Tt || wu(t, n, s, r, v, u, f)) ? (g || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = u), i.props = r, i.state = u, i.context = f, r = s) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
  } else {
    i = t.stateNode, sc(e, t), s = t.memoizedProps, f = t.type === t.elementType ? s : nt(t.type, s), i.props = f, g = t.pendingProps, v = i.context, u = n.contextType, typeof u == "object" && u !== null ? u = Je(u) : (u = Fe(n) ? cn : _e.current, u = Fn(t, u));
    var x = n.getDerivedStateFromProps;
    (y = typeof x == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (s !== g || v !== u) && Cu(t, i, r, u), Tt = !1, v = t.memoizedState, i.state = v, Nl(t, r, i, l);
    var C = t.memoizedState;
    s !== g || v !== C || Ie.current || Tt ? (typeof x == "function" && (hi(t, n, x, r), C = t.memoizedState), (f = Tt || wu(t, n, f, r, v, C, u) || !1) ? (y || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, C, u), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, C, u)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = C), i.props = r, i.state = C, i.context = u, r = f) : (typeof i.componentDidUpdate != "function" || s === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || s === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), r = !1);
  }
  return yi(e, t, n, r, o, l);
}
function yi(e, t, n, r, l, o) {
  Rc(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return l && pu(t, n, !1), jt(e, t, o);
  r = t.stateNode, x0.current = t;
  var s = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && i ? (t.child = Un(t, e.child, null, o), t.child = Un(t, null, s, o)) : $e(e, t, s, o), t.memoizedState = r.state, l && pu(t, n, !0), t.child;
}
function Tc(e) {
  var t = e.stateNode;
  t.pendingContext ? du(e, t.pendingContext, t.pendingContext !== t.context) : t.context && du(e, t.context, !1), us(e, t.containerInfo);
}
function $u(e, t, n, r, l) {
  return Dn(), ns(l), t.flags |= 256, $e(e, t, n, r), t.child;
}
var ki = { dehydrated: null, treeContext: null, retryLane: 0 };
function xi(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Oc(e, t, n) {
  var r = t.pendingProps, l = ue.current, o = !1, i = (t.flags & 128) !== 0, s;
  if ((s = i) || (s = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), s ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), te(ue, l & 1), e === null)
    return di(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, !(r & 1) && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = Jl(i, r, 0, null), e = an(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = xi(n), t.memoizedState = ki, e) : gs(t, i));
  if (l = e.memoizedState, l !== null && (s = l.dehydrated, s !== null)) return w0(e, t, i, r, s, l, n);
  if (o) {
    o = r.fallback, i = t.mode, l = e.child, s = l.sibling;
    var u = { mode: "hidden", children: r.children };
    return !(i & 1) && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = u, t.deletions = null) : (r = Qt(l, u), r.subtreeFlags = l.subtreeFlags & 14680064), s !== null ? o = Qt(s, o) : (o = an(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? xi(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = ki, r;
  }
  return o = e.child, e = o.sibling, r = Qt(o, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function gs(e, t) {
  return t = Jl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function qr(e, t, n, r) {
  return r !== null && ns(r), Un(t, e.child, null, n), e = gs(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function w0(e, t, n, r, l, o, i) {
  if (n)
    return t.flags & 256 ? (t.flags &= -257, r = No(Error(w(422))), qr(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Jl({ mode: "visible", children: r.children }, l, 0, null), o = an(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, t.mode & 1 && Un(t, e.child, null, i), t.child.memoizedState = xi(i), t.memoizedState = ki, o);
  if (!(t.mode & 1)) return qr(e, t, i, null);
  if (l.data === "$!") {
    if (r = l.nextSibling && l.nextSibling.dataset, r) var s = r.dgst;
    return r = s, o = Error(w(419)), r = No(o, r, void 0), qr(e, t, i, r);
  }
  if (s = (i & e.childLanes) !== 0, Oe || s) {
    if (r = ye, r !== null) {
      switch (i & -i) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      l = l & (r.suspendedLanes | i) ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Et(e, l), it(r, e, l, -1));
    }
    return Cs(), r = No(Error(w(421))), qr(e, t, i, r);
  }
  return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = T0.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, Ae = Bt(l.nextSibling), We = t, ie = !0, lt = null, e !== null && (Qe[Ke++] = wt, Qe[Ke++] = Ct, Qe[Ke++] = fn, wt = e.id, Ct = e.overflow, fn = t), t = gs(t, r.children), t.flags |= 4096, t);
}
function Nu(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), pi(e.return, t, n);
}
function Po(e, t, n, r, l) {
  var o = e.memoizedState;
  o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
}
function Ic(e, t, n) {
  var r = t.pendingProps, l = r.revealOrder, o = r.tail;
  if ($e(e, t, r.children, n), r = ue.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Nu(e, n, t);
      else if (e.tag === 19) Nu(e, n, t);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    r &= 1;
  }
  if (te(ue, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (l) {
    case "forwards":
      for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Pl(e) === null && (l = n), n = n.sibling;
      n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Po(t, !1, l, n, o);
      break;
    case "backwards":
      for (n = null, l = t.child, t.child = null; l !== null; ) {
        if (e = l.alternate, e !== null && Pl(e) === null) {
          t.child = l;
          break;
        }
        e = l.sibling, l.sibling = n, n = l, l = e;
      }
      Po(t, !0, n, null, o);
      break;
    case "together":
      Po(t, !1, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function fl(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function jt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), pn |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(w(153));
  if (t.child !== null) {
    for (e = t.child, n = Qt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Qt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function C0(e, t, n) {
  switch (t.tag) {
    case 3:
      Tc(t), Dn();
      break;
    case 5:
      uc(t);
      break;
    case 1:
      Fe(t.type) && Ll(t);
      break;
    case 4:
      us(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, l = t.memoizedProps.value;
      te(_l, r._currentValue), r._currentValue = l;
      break;
    case 13:
      if (r = t.memoizedState, r !== null)
        return r.dehydrated !== null ? (te(ue, ue.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? Oc(e, t, n) : (te(ue, ue.current & 1), e = jt(e, t, n), e !== null ? e.sibling : null);
      te(ue, ue.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Ic(e, t, n);
        t.flags |= 128;
      }
      if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), te(ue, ue.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, zc(e, t, n);
  }
  return jt(e, t, n);
}
var Fc, wi, Dc, Uc;
Fc = function(e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      n.child.return = n, n = n.child;
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    n.sibling.return = n.return, n = n.sibling;
  }
};
wi = function() {
};
Dc = function(e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    e = t.stateNode, sn(mt.current);
    var o = null;
    switch (n) {
      case "input":
        l = Zo(e, l), r = Zo(e, r), o = [];
        break;
      case "select":
        l = ce({}, l, { value: void 0 }), r = ce({}, r, { value: void 0 }), o = [];
        break;
      case "textarea":
        l = Qo(e, l), r = Qo(e, r), o = [];
        break;
      default:
        typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Sl);
    }
    Xo(n, r);
    var i;
    n = null;
    for (f in l) if (!r.hasOwnProperty(f) && l.hasOwnProperty(f) && l[f] != null) if (f === "style") {
      var s = l[f];
      for (i in s) s.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
    } else f !== "dangerouslySetInnerHTML" && f !== "children" && f !== "suppressContentEditableWarning" && f !== "suppressHydrationWarning" && f !== "autoFocus" && (mr.hasOwnProperty(f) ? o || (o = []) : (o = o || []).push(f, null));
    for (f in r) {
      var u = r[f];
      if (s = l != null ? l[f] : void 0, r.hasOwnProperty(f) && u !== s && (u != null || s != null)) if (f === "style") if (s) {
        for (i in s) !s.hasOwnProperty(i) || u && u.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
        for (i in u) u.hasOwnProperty(i) && s[i] !== u[i] && (n || (n = {}), n[i] = u[i]);
      } else n || (o || (o = []), o.push(
        f,
        n
      )), n = u;
      else f === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, s = s ? s.__html : void 0, u != null && s !== u && (o = o || []).push(f, u)) : f === "children" ? typeof u != "string" && typeof u != "number" || (o = o || []).push(f, "" + u) : f !== "suppressContentEditableWarning" && f !== "suppressHydrationWarning" && (mr.hasOwnProperty(f) ? (u != null && f === "onScroll" && ne("scroll", e), o || s === u || (o = [])) : (o = o || []).push(f, u));
    }
    n && (o = o || []).push("style", n);
    var f = o;
    (t.updateQueue = f) && (t.flags |= 4);
  }
};
Uc = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function er(e, t) {
  if (!ie) switch (e.tailMode) {
    case "hidden":
      t = e.tail;
      for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
      n === null ? e.tail = null : n.sibling = null;
      break;
    case "collapsed":
      n = e.tail;
      for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
      r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
  }
}
function Ee(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
  else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function S0(e, t, n) {
  var r = t.pendingProps;
  switch (ts(t), t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return Ee(t), null;
    case 1:
      return Fe(t.type) && Ml(), Ee(t), null;
    case 3:
      return r = t.stateNode, An(), le(Ie), le(_e), cs(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (Gr(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, lt !== null && ($i(lt), lt = null))), wi(e, t), Ee(t), null;
    case 5:
      as(t);
      var l = sn(jr.current);
      if (n = t.type, e !== null && t.stateNode != null) Dc(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(w(166));
          return Ee(t), null;
        }
        if (e = sn(mt.current), Gr(t)) {
          r = t.stateNode, n = t.type;
          var o = t.memoizedProps;
          switch (r[pt] = t, r[Lr] = o, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              ne("cancel", r), ne("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              ne("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < or.length; l++) ne(or[l], r);
              break;
            case "source":
              ne("error", r);
              break;
            case "img":
            case "image":
            case "link":
              ne(
                "error",
                r
              ), ne("load", r);
              break;
            case "details":
              ne("toggle", r);
              break;
            case "input":
              Us(r, o), ne("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!o.multiple }, ne("invalid", r);
              break;
            case "textarea":
              Ws(r, o), ne("invalid", r);
          }
          Xo(n, o), l = null;
          for (var i in o) if (o.hasOwnProperty(i)) {
            var s = o[i];
            i === "children" ? typeof s == "string" ? r.textContent !== s && (o.suppressHydrationWarning !== !0 && Yr(r.textContent, s, e), l = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (o.suppressHydrationWarning !== !0 && Yr(
              r.textContent,
              s,
              e
            ), l = ["children", "" + s]) : mr.hasOwnProperty(i) && s != null && i === "onScroll" && ne("scroll", r);
          }
          switch (n) {
            case "input":
              Wr(r), As(r, o, !0);
              break;
            case "textarea":
              Wr(r), Bs(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof o.onClick == "function" && (r.onclick = Sl);
          }
          r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = pa(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[pt] = t, e[Lr] = r, Fc(e, t, !1, !1), t.stateNode = e;
          e: {
            switch (i = Yo(n, r), n) {
              case "dialog":
                ne("cancel", e), ne("close", e), l = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                ne("load", e), l = r;
                break;
              case "video":
              case "audio":
                for (l = 0; l < or.length; l++) ne(or[l], e);
                l = r;
                break;
              case "source":
                ne("error", e), l = r;
                break;
              case "img":
              case "image":
              case "link":
                ne(
                  "error",
                  e
                ), ne("load", e), l = r;
                break;
              case "details":
                ne("toggle", e), l = r;
                break;
              case "input":
                Us(e, r), l = Zo(e, r), ne("invalid", e);
                break;
              case "option":
                l = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, l = ce({}, r, { value: void 0 }), ne("invalid", e);
                break;
              case "textarea":
                Ws(e, r), l = Qo(e, r), ne("invalid", e);
                break;
              default:
                l = r;
            }
            Xo(n, l), s = l;
            for (o in s) if (s.hasOwnProperty(o)) {
              var u = s[o];
              o === "style" ? ga(e, u) : o === "dangerouslySetInnerHTML" ? (u = u ? u.__html : void 0, u != null && ha(e, u)) : o === "children" ? typeof u == "string" ? (n !== "textarea" || u !== "") && gr(e, u) : typeof u == "number" && gr(e, "" + u) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (mr.hasOwnProperty(o) ? u != null && o === "onScroll" && ne("scroll", e) : u != null && Ai(e, o, u, i));
            }
            switch (n) {
              case "input":
                Wr(e), As(e, r, !1);
                break;
              case "textarea":
                Wr(e), Bs(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Kt(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, o = r.value, o != null ? Nn(e, !!r.multiple, o, !1) : r.defaultValue != null && Nn(
                  e,
                  !!r.multiple,
                  r.defaultValue,
                  !0
                );
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = Sl);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return Ee(t), null;
    case 6:
      if (e && t.stateNode != null) Uc(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(w(166));
        if (n = sn(jr.current), sn(mt.current), Gr(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[pt] = t, (o = r.nodeValue !== n) && (e = We, e !== null)) switch (e.tag) {
            case 3:
              Yr(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== !0 && Yr(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          o && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[pt] = t, t.stateNode = r;
      }
      return Ee(t), null;
    case 13:
      if (le(ue), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (ie && Ae !== null && t.mode & 1 && !(t.flags & 128)) rc(), Dn(), t.flags |= 98560, o = !1;
        else if (o = Gr(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!o) throw Error(w(318));
            if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(w(317));
            o[pt] = t;
          } else Dn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          Ee(t), o = !1;
        } else lt !== null && ($i(lt), lt = null), o = !0;
        if (!o) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || ue.current & 1 ? me === 0 && (me = 3) : Cs())), t.updateQueue !== null && (t.flags |= 4), Ee(t), null);
    case 4:
      return An(), wi(e, t), e === null && Sr(t.stateNode.containerInfo), Ee(t), null;
    case 10:
      return os(t.type._context), Ee(t), null;
    case 17:
      return Fe(t.type) && Ml(), Ee(t), null;
    case 19:
      if (le(ue), o = t.memoizedState, o === null) return Ee(t), null;
      if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) er(o, !1);
      else {
        if (me !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (i = Pl(e), i !== null) {
            for (t.flags |= 128, er(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return te(ue, ue.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        o.tail !== null && de() > Bn && (t.flags |= 128, r = !0, er(o, !1), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = Pl(i), e !== null) {
          if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), er(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !ie) return Ee(t), null;
        } else 2 * de() - o.renderingStartTime > Bn && n !== 1073741824 && (t.flags |= 128, r = !0, er(o, !1), t.lanes = 4194304);
        o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
      }
      return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = de(), t.sibling = null, n = ue.current, te(ue, r ? n & 1 | 2 : n & 1), t) : (Ee(t), null);
    case 22:
    case 23:
      return ws(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Ue & 1073741824 && (Ee(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ee(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(w(156, t.tag));
}
function M0(e, t) {
  switch (ts(t), t.tag) {
    case 1:
      return Fe(t.type) && Ml(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return An(), le(Ie), le(_e), cs(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return as(t), null;
    case 13:
      if (le(ue), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(w(340));
        Dn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return le(ue), null;
    case 4:
      return An(), null;
    case 10:
      return os(t.type._context), null;
    case 22:
    case 23:
      return ws(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var br = !1, je = !1, L0 = typeof WeakSet == "function" ? WeakSet : Set, z = null;
function _n(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    fe(e, t, r);
  }
  else n.current = null;
}
function Ci(e, t, n) {
  try {
    n();
  } catch (r) {
    fe(e, t, r);
  }
}
var Pu = !1;
function E0(e, t) {
  if (oi = xl, e = Ha(), bi(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var l = r.anchorOffset, o = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, o.nodeType;
        } catch {
          n = null;
          break e;
        }
        var i = 0, s = -1, u = -1, f = 0, y = 0, g = e, v = null;
        t: for (; ; ) {
          for (var x; g !== n || l !== 0 && g.nodeType !== 3 || (s = i + l), g !== o || r !== 0 && g.nodeType !== 3 || (u = i + r), g.nodeType === 3 && (i += g.nodeValue.length), (x = g.firstChild) !== null; )
            v = g, g = x;
          for (; ; ) {
            if (g === e) break t;
            if (v === n && ++f === l && (s = i), v === o && ++y === r && (u = i), (x = g.nextSibling) !== null) break;
            g = v, v = g.parentNode;
          }
          g = x;
        }
        n = s === -1 || u === -1 ? null : { start: s, end: u };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (ii = { focusedElem: e, selectionRange: n }, xl = !1, z = t; z !== null; ) if (t = z, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, z = e;
  else for (; z !== null; ) {
    t = z;
    try {
      var C = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (C !== null) {
            var E = C.memoizedProps, X = C.memoizedState, p = t.stateNode, c = p.getSnapshotBeforeUpdate(t.elementType === t.type ? E : nt(t.type, E), X);
            p.__reactInternalSnapshotBeforeUpdate = c;
          }
          break;
        case 3:
          var m = t.stateNode.containerInfo;
          m.nodeType === 1 ? m.textContent = "" : m.nodeType === 9 && m.documentElement && m.removeChild(m.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(w(163));
      }
    } catch (k) {
      fe(t, t.return, k);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, z = e;
      break;
    }
    z = t.return;
  }
  return C = Pu, Pu = !1, C;
}
function dr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var l = r = r.next;
    do {
      if ((l.tag & e) === e) {
        var o = l.destroy;
        l.destroy = void 0, o !== void 0 && Ci(t, n, o);
      }
      l = l.next;
    } while (l !== r);
  }
}
function Yl(e, t) {
  if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Si(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : t.current = e;
  }
}
function Ac(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Ac(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[pt], delete t[Lr], delete t[ai], delete t[u0], delete t[a0])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Wc(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function zu(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Wc(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Mi(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Sl));
  else if (r !== 4 && (e = e.child, e !== null)) for (Mi(e, t, n), e = e.sibling; e !== null; ) Mi(e, t, n), e = e.sibling;
}
function Li(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (Li(e, t, n), e = e.sibling; e !== null; ) Li(e, t, n), e = e.sibling;
}
var ke = null, rt = !1;
function zt(e, t, n) {
  for (n = n.child; n !== null; ) Bc(e, t, n), n = n.sibling;
}
function Bc(e, t, n) {
  if (ht && typeof ht.onCommitFiberUnmount == "function") try {
    ht.onCommitFiberUnmount(Wl, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      je || _n(n, t);
    case 6:
      var r = ke, l = rt;
      ke = null, zt(e, t, n), ke = r, rt = l, ke !== null && (rt ? (e = ke, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ke.removeChild(n.stateNode));
      break;
    case 18:
      ke !== null && (rt ? (e = ke, n = n.stateNode, e.nodeType === 8 ? Mo(e.parentNode, n) : e.nodeType === 1 && Mo(e, n), xr(e)) : Mo(ke, n.stateNode));
      break;
    case 4:
      r = ke, l = rt, ke = n.stateNode.containerInfo, rt = !0, zt(e, t, n), ke = r, rt = l;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!je && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        l = r = r.next;
        do {
          var o = l, i = o.destroy;
          o = o.tag, i !== void 0 && (o & 2 || o & 4) && Ci(n, t, i), l = l.next;
        } while (l !== r);
      }
      zt(e, t, n);
      break;
    case 1:
      if (!je && (_n(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (s) {
        fe(n, t, s);
      }
      zt(e, t, n);
      break;
    case 21:
      zt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (je = (r = je) || n.memoizedState !== null, zt(e, t, n), je = r) : zt(e, t, n);
      break;
    default:
      zt(e, t, n);
  }
}
function Ru(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new L0()), t.forEach(function(r) {
      var l = O0.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(l, l));
    });
  }
}
function tt(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var l = n[r];
    try {
      var o = e, i = t, s = i;
      e: for (; s !== null; ) {
        switch (s.tag) {
          case 5:
            ke = s.stateNode, rt = !1;
            break e;
          case 3:
            ke = s.stateNode.containerInfo, rt = !0;
            break e;
          case 4:
            ke = s.stateNode.containerInfo, rt = !0;
            break e;
        }
        s = s.return;
      }
      if (ke === null) throw Error(w(160));
      Bc(o, i, l), ke = null, rt = !1;
      var u = l.alternate;
      u !== null && (u.return = null), l.return = null;
    } catch (f) {
      fe(l, t, f);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Zc(t, e), t = t.sibling;
}
function Zc(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (tt(t, e), ft(e), r & 4) {
        try {
          dr(3, e, e.return), Yl(3, e);
        } catch (E) {
          fe(e, e.return, E);
        }
        try {
          dr(5, e, e.return);
        } catch (E) {
          fe(e, e.return, E);
        }
      }
      break;
    case 1:
      tt(t, e), ft(e), r & 512 && n !== null && _n(n, n.return);
      break;
    case 5:
      if (tt(t, e), ft(e), r & 512 && n !== null && _n(n, n.return), e.flags & 32) {
        var l = e.stateNode;
        try {
          gr(l, "");
        } catch (E) {
          fe(e, e.return, E);
        }
      }
      if (r & 4 && (l = e.stateNode, l != null)) {
        var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, s = e.type, u = e.updateQueue;
        if (e.updateQueue = null, u !== null) try {
          s === "input" && o.type === "radio" && o.name != null && fa(l, o), Yo(s, i);
          var f = Yo(s, o);
          for (i = 0; i < u.length; i += 2) {
            var y = u[i], g = u[i + 1];
            y === "style" ? ga(l, g) : y === "dangerouslySetInnerHTML" ? ha(l, g) : y === "children" ? gr(l, g) : Ai(l, y, g, f);
          }
          switch (s) {
            case "input":
              Ho(l, o);
              break;
            case "textarea":
              da(l, o);
              break;
            case "select":
              var v = l._wrapperState.wasMultiple;
              l._wrapperState.wasMultiple = !!o.multiple;
              var x = o.value;
              x != null ? Nn(l, !!o.multiple, x, !1) : v !== !!o.multiple && (o.defaultValue != null ? Nn(
                l,
                !!o.multiple,
                o.defaultValue,
                !0
              ) : Nn(l, !!o.multiple, o.multiple ? [] : "", !1));
          }
          l[Lr] = o;
        } catch (E) {
          fe(e, e.return, E);
        }
      }
      break;
    case 6:
      if (tt(t, e), ft(e), r & 4) {
        if (e.stateNode === null) throw Error(w(162));
        l = e.stateNode, o = e.memoizedProps;
        try {
          l.nodeValue = o;
        } catch (E) {
          fe(e, e.return, E);
        }
      }
      break;
    case 3:
      if (tt(t, e), ft(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        xr(t.containerInfo);
      } catch (E) {
        fe(e, e.return, E);
      }
      break;
    case 4:
      tt(t, e), ft(e);
      break;
    case 13:
      tt(t, e), ft(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (ks = de())), r & 4 && Ru(e);
      break;
    case 22:
      if (y = n !== null && n.memoizedState !== null, e.mode & 1 ? (je = (f = je) || y, tt(t, e), je = f) : tt(t, e), ft(e), r & 8192) {
        if (f = e.memoizedState !== null, (e.stateNode.isHidden = f) && !y && e.mode & 1) for (z = e, y = e.child; y !== null; ) {
          for (g = z = y; z !== null; ) {
            switch (v = z, x = v.child, v.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                dr(4, v, v.return);
                break;
              case 1:
                _n(v, v.return);
                var C = v.stateNode;
                if (typeof C.componentWillUnmount == "function") {
                  r = v, n = v.return;
                  try {
                    t = r, C.props = t.memoizedProps, C.state = t.memoizedState, C.componentWillUnmount();
                  } catch (E) {
                    fe(r, n, E);
                  }
                }
                break;
              case 5:
                _n(v, v.return);
                break;
              case 22:
                if (v.memoizedState !== null) {
                  Ou(g);
                  continue;
                }
            }
            x !== null ? (x.return = v, z = x) : Ou(g);
          }
          y = y.sibling;
        }
        e: for (y = null, g = e; ; ) {
          if (g.tag === 5) {
            if (y === null) {
              y = g;
              try {
                l = g.stateNode, f ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (s = g.stateNode, u = g.memoizedProps.style, i = u != null && u.hasOwnProperty("display") ? u.display : null, s.style.display = ma("display", i));
              } catch (E) {
                fe(e, e.return, E);
              }
            }
          } else if (g.tag === 6) {
            if (y === null) try {
              g.stateNode.nodeValue = f ? "" : g.memoizedProps;
            } catch (E) {
              fe(e, e.return, E);
            }
          } else if ((g.tag !== 22 && g.tag !== 23 || g.memoizedState === null || g === e) && g.child !== null) {
            g.child.return = g, g = g.child;
            continue;
          }
          if (g === e) break e;
          for (; g.sibling === null; ) {
            if (g.return === null || g.return === e) break e;
            y === g && (y = null), g = g.return;
          }
          y === g && (y = null), g.sibling.return = g.return, g = g.sibling;
        }
      }
      break;
    case 19:
      tt(t, e), ft(e), r & 4 && Ru(e);
      break;
    case 21:
      break;
    default:
      tt(
        t,
        e
      ), ft(e);
  }
}
function ft(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Wc(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(w(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (gr(l, ""), r.flags &= -33);
          var o = zu(e);
          Li(e, o, l);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo, s = zu(e);
          Mi(e, s, i);
          break;
        default:
          throw Error(w(161));
      }
    } catch (u) {
      fe(e, e.return, u);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function j0(e, t, n) {
  z = e, Hc(e);
}
function Hc(e, t, n) {
  for (var r = (e.mode & 1) !== 0; z !== null; ) {
    var l = z, o = l.child;
    if (l.tag === 22 && r) {
      var i = l.memoizedState !== null || br;
      if (!i) {
        var s = l.alternate, u = s !== null && s.memoizedState !== null || je;
        s = br;
        var f = je;
        if (br = i, (je = u) && !f) for (z = l; z !== null; ) i = z, u = i.child, i.tag === 22 && i.memoizedState !== null ? Iu(l) : u !== null ? (u.return = i, z = u) : Iu(l);
        for (; o !== null; ) z = o, Hc(o), o = o.sibling;
        z = l, br = s, je = f;
      }
      Tu(e);
    } else l.subtreeFlags & 8772 && o !== null ? (o.return = l, z = o) : Tu(e);
  }
}
function Tu(e) {
  for (; z !== null; ) {
    var t = z;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            je || Yl(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !je) if (n === null) r.componentDidMount();
            else {
              var l = t.elementType === t.type ? n.memoizedProps : nt(t.type, n.memoizedProps);
              r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var o = t.updateQueue;
            o !== null && yu(t, o, r);
            break;
          case 3:
            var i = t.updateQueue;
            if (i !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              yu(t, i, n);
            }
            break;
          case 5:
            var s = t.stateNode;
            if (n === null && t.flags & 4) {
              n = s;
              var u = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u.autoFocus && n.focus();
                  break;
                case "img":
                  u.src && (n.src = u.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (t.memoizedState === null) {
              var f = t.alternate;
              if (f !== null) {
                var y = f.memoizedState;
                if (y !== null) {
                  var g = y.dehydrated;
                  g !== null && xr(g);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(w(163));
        }
        je || t.flags & 512 && Si(t);
      } catch (v) {
        fe(t, t.return, v);
      }
    }
    if (t === e) {
      z = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, z = n;
      break;
    }
    z = t.return;
  }
}
function Ou(e) {
  for (; z !== null; ) {
    var t = z;
    if (t === e) {
      z = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, z = n;
      break;
    }
    z = t.return;
  }
}
function Iu(e) {
  for (; z !== null; ) {
    var t = z;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Yl(4, t);
          } catch (u) {
            fe(t, n, u);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (u) {
              fe(t, l, u);
            }
          }
          var o = t.return;
          try {
            Si(t);
          } catch (u) {
            fe(t, o, u);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Si(t);
          } catch (u) {
            fe(t, i, u);
          }
      }
    } catch (u) {
      fe(t, t.return, u);
    }
    if (t === e) {
      z = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return, z = s;
      break;
    }
    z = t.return;
  }
}
var _0 = Math.ceil, Tl = _t.ReactCurrentDispatcher, vs = _t.ReactCurrentOwner, Ge = _t.ReactCurrentBatchConfig, Q = 0, ye = null, pe = null, xe = 0, Ue = 0, $n = Gt(0), me = 0, Pr = null, pn = 0, Gl = 0, ys = 0, pr = null, Te = null, ks = 0, Bn = 1 / 0, kt = null, Ol = !1, Ei = null, Ht = null, el = !1, Dt = null, Il = 0, hr = 0, ji = null, dl = -1, pl = 0;
function Ne() {
  return Q & 6 ? de() : dl !== -1 ? dl : dl = de();
}
function Vt(e) {
  return e.mode & 1 ? Q & 2 && xe !== 0 ? xe & -xe : f0.transition !== null ? (pl === 0 && (pl = _a()), pl) : (e = J, e !== 0 || (e = window.event, e = e === void 0 ? 16 : Oa(e.type)), e) : 1;
}
function it(e, t, n, r) {
  if (50 < hr) throw hr = 0, ji = null, Error(w(185));
  Rr(e, n, r), (!(Q & 2) || e !== ye) && (e === ye && (!(Q & 2) && (Gl |= n), me === 4 && It(e, xe)), De(e, r), n === 1 && Q === 0 && !(t.mode & 1) && (Bn = de() + 500, Ql && Jt()));
}
function De(e, t) {
  var n = e.callbackNode;
  fd(e, t);
  var r = kl(e, e === ye ? xe : 0);
  if (r === 0) n !== null && Vs(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Vs(n), t === 1) e.tag === 0 ? c0(Fu.bind(null, e)) : ec(Fu.bind(null, e)), i0(function() {
      !(Q & 6) && Jt();
    }), n = null;
    else {
      switch ($a(r)) {
        case 1:
          n = Vi;
          break;
        case 4:
          n = Ea;
          break;
        case 16:
          n = yl;
          break;
        case 536870912:
          n = ja;
          break;
        default:
          n = yl;
      }
      n = qc(n, Vc.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function Vc(e, t) {
  if (dl = -1, pl = 0, Q & 6) throw Error(w(327));
  var n = e.callbackNode;
  if (On() && e.callbackNode !== n) return null;
  var r = kl(e, e === ye ? xe : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Fl(e, r);
  else {
    t = r;
    var l = Q;
    Q |= 2;
    var o = Kc();
    (ye !== e || xe !== t) && (kt = null, Bn = de() + 500, un(e, t));
    do
      try {
        P0();
        break;
      } catch (s) {
        Qc(e, s);
      }
    while (!0);
    ls(), Tl.current = o, Q = l, pe !== null ? t = 0 : (ye = null, xe = 0, t = me);
  }
  if (t !== 0) {
    if (t === 2 && (l = ei(e), l !== 0 && (r = l, t = _i(e, l))), t === 1) throw n = Pr, un(e, 0), It(e, r), De(e, de()), n;
    if (t === 6) It(e, r);
    else {
      if (l = e.current.alternate, !(r & 30) && !$0(l) && (t = Fl(e, r), t === 2 && (o = ei(e), o !== 0 && (r = o, t = _i(e, o))), t === 1)) throw n = Pr, un(e, 0), It(e, r), De(e, de()), n;
      switch (e.finishedWork = l, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(w(345));
        case 2:
          rn(e, Te, kt);
          break;
        case 3:
          if (It(e, r), (r & 130023424) === r && (t = ks + 500 - de(), 10 < t)) {
            if (kl(e, 0) !== 0) break;
            if (l = e.suspendedLanes, (l & r) !== r) {
              Ne(), e.pingedLanes |= e.suspendedLanes & l;
              break;
            }
            e.timeoutHandle = ui(rn.bind(null, e, Te, kt), t);
            break;
          }
          rn(e, Te, kt);
          break;
        case 4:
          if (It(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, l = -1; 0 < r; ) {
            var i = 31 - ot(r);
            o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
          }
          if (r = l, r = de() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * _0(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = ui(rn.bind(null, e, Te, kt), r);
            break;
          }
          rn(e, Te, kt);
          break;
        case 5:
          rn(e, Te, kt);
          break;
        default:
          throw Error(w(329));
      }
    }
  }
  return De(e, de()), e.callbackNode === n ? Vc.bind(null, e) : null;
}
function _i(e, t) {
  var n = pr;
  return e.current.memoizedState.isDehydrated && (un(e, t).flags |= 256), e = Fl(e, t), e !== 2 && (t = Te, Te = n, t !== null && $i(t)), e;
}
function $i(e) {
  Te === null ? Te = e : Te.push.apply(Te, e);
}
function $0(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var l = n[r], o = l.getSnapshot;
        l = l.value;
        try {
          if (!st(o(), l)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return !0;
}
function It(e, t) {
  for (t &= ~ys, t &= ~Gl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - ot(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Fu(e) {
  if (Q & 6) throw Error(w(327));
  On();
  var t = kl(e, 0);
  if (!(t & 1)) return De(e, de()), null;
  var n = Fl(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = ei(e);
    r !== 0 && (t = r, n = _i(e, r));
  }
  if (n === 1) throw n = Pr, un(e, 0), It(e, t), De(e, de()), n;
  if (n === 6) throw Error(w(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, rn(e, Te, kt), De(e, de()), null;
}
function xs(e, t) {
  var n = Q;
  Q |= 1;
  try {
    return e(t);
  } finally {
    Q = n, Q === 0 && (Bn = de() + 500, Ql && Jt());
  }
}
function hn(e) {
  Dt !== null && Dt.tag === 0 && !(Q & 6) && On();
  var t = Q;
  Q |= 1;
  var n = Ge.transition, r = J;
  try {
    if (Ge.transition = null, J = 1, e) return e();
  } finally {
    J = r, Ge.transition = n, Q = t, !(Q & 6) && Jt();
  }
}
function ws() {
  Ue = $n.current, le($n);
}
function un(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, o0(n)), pe !== null) for (n = pe.return; n !== null; ) {
    var r = n;
    switch (ts(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Ml();
        break;
      case 3:
        An(), le(Ie), le(_e), cs();
        break;
      case 5:
        as(r);
        break;
      case 4:
        An();
        break;
      case 13:
        le(ue);
        break;
      case 19:
        le(ue);
        break;
      case 10:
        os(r.type._context);
        break;
      case 22:
      case 23:
        ws();
    }
    n = n.return;
  }
  if (ye = e, pe = e = Qt(e.current, null), xe = Ue = t, me = 0, Pr = null, ys = Gl = pn = 0, Te = pr = null, on !== null) {
    for (t = 0; t < on.length; t++) if (n = on[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var l = r.next, o = n.pending;
      if (o !== null) {
        var i = o.next;
        o.next = l, r.next = i;
      }
      n.pending = r;
    }
    on = null;
  }
  return e;
}
function Qc(e, t) {
  do {
    var n = pe;
    try {
      if (ls(), al.current = Rl, zl) {
        for (var r = ae.memoizedState; r !== null; ) {
          var l = r.queue;
          l !== null && (l.pending = null), r = r.next;
        }
        zl = !1;
      }
      if (dn = 0, ve = he = ae = null, fr = !1, _r = 0, vs.current = null, n === null || n.return === null) {
        me = 1, Pr = t, pe = null;
        break;
      }
      e: {
        var o = e, i = n.return, s = n, u = t;
        if (t = xe, s.flags |= 32768, u !== null && typeof u == "object" && typeof u.then == "function") {
          var f = u, y = s, g = y.tag;
          if (!(y.mode & 1) && (g === 0 || g === 11 || g === 15)) {
            var v = y.alternate;
            v ? (y.updateQueue = v.updateQueue, y.memoizedState = v.memoizedState, y.lanes = v.lanes) : (y.updateQueue = null, y.memoizedState = null);
          }
          var x = Mu(i);
          if (x !== null) {
            x.flags &= -257, Lu(x, i, s, o, t), x.mode & 1 && Su(o, f, t), t = x, u = f;
            var C = t.updateQueue;
            if (C === null) {
              var E = /* @__PURE__ */ new Set();
              E.add(u), t.updateQueue = E;
            } else C.add(u);
            break e;
          } else {
            if (!(t & 1)) {
              Su(o, f, t), Cs();
              break e;
            }
            u = Error(w(426));
          }
        } else if (ie && s.mode & 1) {
          var X = Mu(i);
          if (X !== null) {
            !(X.flags & 65536) && (X.flags |= 256), Lu(X, i, s, o, t), ns(Wn(u, s));
            break e;
          }
        }
        o = u = Wn(u, s), me !== 4 && (me = 2), pr === null ? pr = [o] : pr.push(o), o = i;
        do {
          switch (o.tag) {
            case 3:
              o.flags |= 65536, t &= -t, o.lanes |= t;
              var p = $c(o, u, t);
              vu(o, p);
              break e;
            case 1:
              s = u;
              var c = o.type, m = o.stateNode;
              if (!(o.flags & 128) && (typeof c.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (Ht === null || !Ht.has(m)))) {
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var k = Nc(o, s, t);
                vu(o, k);
                break e;
              }
          }
          o = o.return;
        } while (o !== null);
      }
      Yc(n);
    } catch (_) {
      t = _, pe === n && n !== null && (pe = n = n.return);
      continue;
    }
    break;
  } while (!0);
}
function Kc() {
  var e = Tl.current;
  return Tl.current = Rl, e === null ? Rl : e;
}
function Cs() {
  (me === 0 || me === 3 || me === 2) && (me = 4), ye === null || !(pn & 268435455) && !(Gl & 268435455) || It(ye, xe);
}
function Fl(e, t) {
  var n = Q;
  Q |= 2;
  var r = Kc();
  (ye !== e || xe !== t) && (kt = null, un(e, t));
  do
    try {
      N0();
      break;
    } catch (l) {
      Qc(e, l);
    }
  while (!0);
  if (ls(), Q = n, Tl.current = r, pe !== null) throw Error(w(261));
  return ye = null, xe = 0, me;
}
function N0() {
  for (; pe !== null; ) Xc(pe);
}
function P0() {
  for (; pe !== null && !nd(); ) Xc(pe);
}
function Xc(e) {
  var t = Jc(e.alternate, e, Ue);
  e.memoizedProps = e.pendingProps, t === null ? Yc(e) : pe = t, vs.current = null;
}
function Yc(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = M0(n, t), n !== null) {
        n.flags &= 32767, pe = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        me = 6, pe = null;
        return;
      }
    } else if (n = S0(n, t, Ue), n !== null) {
      pe = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      pe = t;
      return;
    }
    pe = t = e;
  } while (t !== null);
  me === 0 && (me = 5);
}
function rn(e, t, n) {
  var r = J, l = Ge.transition;
  try {
    Ge.transition = null, J = 1, z0(e, t, n, r);
  } finally {
    Ge.transition = l, J = r;
  }
  return null;
}
function z0(e, t, n, r) {
  do
    On();
  while (Dt !== null);
  if (Q & 6) throw Error(w(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(w(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var o = n.lanes | n.childLanes;
  if (dd(e, o), e === ye && (pe = ye = null, xe = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || el || (el = !0, qc(yl, function() {
    return On(), null;
  })), o = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || o) {
    o = Ge.transition, Ge.transition = null;
    var i = J;
    J = 1;
    var s = Q;
    Q |= 4, vs.current = null, E0(e, n), Zc(n, e), qd(ii), xl = !!oi, ii = oi = null, e.current = n, j0(n), rd(), Q = s, J = i, Ge.transition = o;
  } else e.current = n;
  if (el && (el = !1, Dt = e, Il = l), o = e.pendingLanes, o === 0 && (Ht = null), id(n.stateNode), De(e, de()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
  if (Ol) throw Ol = !1, e = Ei, Ei = null, e;
  return Il & 1 && e.tag !== 0 && On(), o = e.pendingLanes, o & 1 ? e === ji ? hr++ : (hr = 0, ji = e) : hr = 0, Jt(), null;
}
function On() {
  if (Dt !== null) {
    var e = $a(Il), t = Ge.transition, n = J;
    try {
      if (Ge.transition = null, J = 16 > e ? 16 : e, Dt === null) var r = !1;
      else {
        if (e = Dt, Dt = null, Il = 0, Q & 6) throw Error(w(331));
        var l = Q;
        for (Q |= 4, z = e.current; z !== null; ) {
          var o = z, i = o.child;
          if (z.flags & 16) {
            var s = o.deletions;
            if (s !== null) {
              for (var u = 0; u < s.length; u++) {
                var f = s[u];
                for (z = f; z !== null; ) {
                  var y = z;
                  switch (y.tag) {
                    case 0:
                    case 11:
                    case 15:
                      dr(8, y, o);
                  }
                  var g = y.child;
                  if (g !== null) g.return = y, z = g;
                  else for (; z !== null; ) {
                    y = z;
                    var v = y.sibling, x = y.return;
                    if (Ac(y), y === f) {
                      z = null;
                      break;
                    }
                    if (v !== null) {
                      v.return = x, z = v;
                      break;
                    }
                    z = x;
                  }
                }
              }
              var C = o.alternate;
              if (C !== null) {
                var E = C.child;
                if (E !== null) {
                  C.child = null;
                  do {
                    var X = E.sibling;
                    E.sibling = null, E = X;
                  } while (E !== null);
                }
              }
              z = o;
            }
          }
          if (o.subtreeFlags & 2064 && i !== null) i.return = o, z = i;
          else e: for (; z !== null; ) {
            if (o = z, o.flags & 2048) switch (o.tag) {
              case 0:
              case 11:
              case 15:
                dr(9, o, o.return);
            }
            var p = o.sibling;
            if (p !== null) {
              p.return = o.return, z = p;
              break e;
            }
            z = o.return;
          }
        }
        var c = e.current;
        for (z = c; z !== null; ) {
          i = z;
          var m = i.child;
          if (i.subtreeFlags & 2064 && m !== null) m.return = i, z = m;
          else e: for (i = c; z !== null; ) {
            if (s = z, s.flags & 2048) try {
              switch (s.tag) {
                case 0:
                case 11:
                case 15:
                  Yl(9, s);
              }
            } catch (_) {
              fe(s, s.return, _);
            }
            if (s === i) {
              z = null;
              break e;
            }
            var k = s.sibling;
            if (k !== null) {
              k.return = s.return, z = k;
              break e;
            }
            z = s.return;
          }
        }
        if (Q = l, Jt(), ht && typeof ht.onPostCommitFiberRoot == "function") try {
          ht.onPostCommitFiberRoot(Wl, e);
        } catch {
        }
        r = !0;
      }
      return r;
    } finally {
      J = n, Ge.transition = t;
    }
  }
  return !1;
}
function Du(e, t, n) {
  t = Wn(n, t), t = $c(e, t, 1), e = Zt(e, t, 1), t = Ne(), e !== null && (Rr(e, 1, t), De(e, t));
}
function fe(e, t, n) {
  if (e.tag === 3) Du(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Du(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Ht === null || !Ht.has(r))) {
        e = Wn(n, e), e = Nc(t, e, 1), t = Zt(t, e, 1), e = Ne(), t !== null && (Rr(t, 1, e), De(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function R0(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = Ne(), e.pingedLanes |= e.suspendedLanes & n, ye === e && (xe & n) === n && (me === 4 || me === 3 && (xe & 130023424) === xe && 500 > de() - ks ? un(e, 0) : ys |= n), De(e, t);
}
function Gc(e, t) {
  t === 0 && (e.mode & 1 ? (t = Hr, Hr <<= 1, !(Hr & 130023424) && (Hr = 4194304)) : t = 1);
  var n = Ne();
  e = Et(e, t), e !== null && (Rr(e, t, n), De(e, n));
}
function T0(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Gc(e, n);
}
function O0(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(w(314));
  }
  r !== null && r.delete(t), Gc(e, n);
}
var Jc;
Jc = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || Ie.current) Oe = !0;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Oe = !1, C0(e, t, n);
    Oe = !!(e.flags & 131072);
  }
  else Oe = !1, ie && t.flags & 1048576 && tc(t, jl, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      fl(e, t), e = t.pendingProps;
      var l = Fn(t, _e.current);
      Tn(t, n), l = ds(null, t, r, e, l, n);
      var o = ps();
      return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Fe(r) ? (o = !0, Ll(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, ss(t), l.updater = Xl, t.stateNode = l, l._reactInternals = t, mi(t, r, e, n), t = yi(null, t, r, !0, o, n)) : (t.tag = 0, ie && o && es(t), $e(null, t, l, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (fl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = F0(r), e = nt(r, e), l) {
          case 0:
            t = vi(null, t, r, e, n);
            break e;
          case 1:
            t = _u(null, t, r, e, n);
            break e;
          case 11:
            t = Eu(null, t, r, e, n);
            break e;
          case 14:
            t = ju(null, t, r, nt(r.type, e), n);
            break e;
        }
        throw Error(w(
          306,
          r,
          ""
        ));
      }
      return t;
    case 0:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : nt(r, l), vi(e, t, r, l, n);
    case 1:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : nt(r, l), _u(e, t, r, l, n);
    case 3:
      e: {
        if (Tc(t), e === null) throw Error(w(387));
        r = t.pendingProps, o = t.memoizedState, l = o.element, sc(e, t), Nl(t, r, null, n);
        var i = t.memoizedState;
        if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
          l = Wn(Error(w(423)), t), t = $u(e, t, r, n, l);
          break e;
        } else if (r !== l) {
          l = Wn(Error(w(424)), t), t = $u(e, t, r, n, l);
          break e;
        } else for (Ae = Bt(t.stateNode.containerInfo.firstChild), We = t, ie = !0, lt = null, n = oc(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Dn(), r === l) {
            t = jt(e, t, n);
            break e;
          }
          $e(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return uc(t), e === null && di(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, si(r, l) ? i = null : o !== null && si(r, o) && (t.flags |= 32), Rc(e, t), $e(e, t, i, n), t.child;
    case 6:
      return e === null && di(t), null;
    case 13:
      return Oc(e, t, n);
    case 4:
      return us(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Un(t, null, r, n) : $e(e, t, r, n), t.child;
    case 11:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : nt(r, l), Eu(e, t, r, l, n);
    case 7:
      return $e(e, t, t.pendingProps, n), t.child;
    case 8:
      return $e(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return $e(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, te(_l, r._currentValue), r._currentValue = i, o !== null) if (st(o.value, i)) {
          if (o.children === l.children && !Ie.current) {
            t = jt(e, t, n);
            break e;
          }
        } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
          var s = o.dependencies;
          if (s !== null) {
            i = o.child;
            for (var u = s.firstContext; u !== null; ) {
              if (u.context === r) {
                if (o.tag === 1) {
                  u = St(-1, n & -n), u.tag = 2;
                  var f = o.updateQueue;
                  if (f !== null) {
                    f = f.shared;
                    var y = f.pending;
                    y === null ? u.next = u : (u.next = y.next, y.next = u), f.pending = u;
                  }
                }
                o.lanes |= n, u = o.alternate, u !== null && (u.lanes |= n), pi(
                  o.return,
                  n,
                  t
                ), s.lanes |= n;
                break;
              }
              u = u.next;
            }
          } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
          else if (o.tag === 18) {
            if (i = o.return, i === null) throw Error(w(341));
            i.lanes |= n, s = i.alternate, s !== null && (s.lanes |= n), pi(i, n, t), i = o.sibling;
          } else i = o.child;
          if (i !== null) i.return = o;
          else for (i = o; i !== null; ) {
            if (i === t) {
              i = null;
              break;
            }
            if (o = i.sibling, o !== null) {
              o.return = i.return, i = o;
              break;
            }
            i = i.return;
          }
          o = i;
        }
        $e(e, t, l.children, n), t = t.child;
      }
      return t;
    case 9:
      return l = t.type, r = t.pendingProps.children, Tn(t, n), l = Je(l), r = r(l), t.flags |= 1, $e(e, t, r, n), t.child;
    case 14:
      return r = t.type, l = nt(r, t.pendingProps), l = nt(r.type, l), ju(e, t, r, l, n);
    case 15:
      return Pc(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : nt(r, l), fl(e, t), t.tag = 1, Fe(r) ? (e = !0, Ll(t)) : e = !1, Tn(t, n), _c(t, r, l), mi(t, r, l, n), yi(null, t, r, !0, e, n);
    case 19:
      return Ic(e, t, n);
    case 22:
      return zc(e, t, n);
  }
  throw Error(w(156, t.tag));
};
function qc(e, t) {
  return La(e, t);
}
function I0(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ye(e, t, n, r) {
  return new I0(e, t, n, r);
}
function Ss(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function F0(e) {
  if (typeof e == "function") return Ss(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === Bi) return 11;
    if (e === Zi) return 14;
  }
  return 2;
}
function Qt(e, t) {
  var n = e.alternate;
  return n === null ? (n = Ye(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function hl(e, t, n, r, l, o) {
  var i = 2;
  if (r = e, typeof e == "function") Ss(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else e: switch (e) {
    case kn:
      return an(n.children, l, o, t);
    case Wi:
      i = 8, l |= 8;
      break;
    case Uo:
      return e = Ye(12, n, t, l | 2), e.elementType = Uo, e.lanes = o, e;
    case Ao:
      return e = Ye(13, n, t, l), e.elementType = Ao, e.lanes = o, e;
    case Wo:
      return e = Ye(19, n, t, l), e.elementType = Wo, e.lanes = o, e;
    case ua:
      return Jl(n, l, o, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case ia:
          i = 10;
          break e;
        case sa:
          i = 9;
          break e;
        case Bi:
          i = 11;
          break e;
        case Zi:
          i = 14;
          break e;
        case Rt:
          i = 16, r = null;
          break e;
      }
      throw Error(w(130, e == null ? e : typeof e, ""));
  }
  return t = Ye(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
}
function an(e, t, n, r) {
  return e = Ye(7, e, r, t), e.lanes = n, e;
}
function Jl(e, t, n, r) {
  return e = Ye(22, e, r, t), e.elementType = ua, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
}
function zo(e, t, n) {
  return e = Ye(6, e, null, t), e.lanes = n, e;
}
function Ro(e, t, n) {
  return t = Ye(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function D0(e, t, n, r, l) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = po(0), this.expirationTimes = po(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = po(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
}
function Ms(e, t, n, r, l, o, i, s, u) {
  return e = new D0(e, t, n, s, u), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = Ye(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, ss(o), e;
}
function U0(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: yn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function bc(e) {
  if (!e) return Xt;
  e = e._reactInternals;
  e: {
    if (gn(e) !== e || e.tag !== 1) throw Error(w(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Fe(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(w(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Fe(n)) return ba(e, n, t);
  }
  return t;
}
function ef(e, t, n, r, l, o, i, s, u) {
  return e = Ms(n, r, !0, e, l, o, i, s, u), e.context = bc(null), n = e.current, r = Ne(), l = Vt(n), o = St(r, l), o.callback = t ?? null, Zt(n, o, l), e.current.lanes = l, Rr(e, l, r), De(e, r), e;
}
function ql(e, t, n, r) {
  var l = t.current, o = Ne(), i = Vt(l);
  return n = bc(n), t.context === null ? t.context = n : t.pendingContext = n, t = St(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Zt(l, t, i), e !== null && (it(e, l, i, o), ul(e, l, i)), i;
}
function Dl(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Uu(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Ls(e, t) {
  Uu(e, t), (e = e.alternate) && Uu(e, t);
}
function A0() {
  return null;
}
var tf = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function Es(e) {
  this._internalRoot = e;
}
bl.prototype.render = Es.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(w(409));
  ql(e, t, null, null);
};
bl.prototype.unmount = Es.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    hn(function() {
      ql(null, e, null, null);
    }), t[Lt] = null;
  }
};
function bl(e) {
  this._internalRoot = e;
}
bl.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = za();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Ot.length && t !== 0 && t < Ot[n].priority; n++) ;
    Ot.splice(n, 0, e), n === 0 && Ta(e);
  }
};
function js(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function eo(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function Au() {
}
function W0(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var o = r;
      r = function() {
        var f = Dl(i);
        o.call(f);
      };
    }
    var i = ef(t, r, e, 0, null, !1, !1, "", Au);
    return e._reactRootContainer = i, e[Lt] = i.current, Sr(e.nodeType === 8 ? e.parentNode : e), hn(), i;
  }
  for (; l = e.lastChild; ) e.removeChild(l);
  if (typeof r == "function") {
    var s = r;
    r = function() {
      var f = Dl(u);
      s.call(f);
    };
  }
  var u = Ms(e, 0, !1, null, null, !1, !1, "", Au);
  return e._reactRootContainer = u, e[Lt] = u.current, Sr(e.nodeType === 8 ? e.parentNode : e), hn(function() {
    ql(t, u, n, r);
  }), u;
}
function to(e, t, n, r, l) {
  var o = n._reactRootContainer;
  if (o) {
    var i = o;
    if (typeof l == "function") {
      var s = l;
      l = function() {
        var u = Dl(i);
        s.call(u);
      };
    }
    ql(t, i, e, l);
  } else i = W0(n, t, e, l, r);
  return Dl(i);
}
Na = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = lr(t.pendingLanes);
        n !== 0 && (Qi(t, n | 1), De(t, de()), !(Q & 6) && (Bn = de() + 500, Jt()));
      }
      break;
    case 13:
      hn(function() {
        var r = Et(e, 1);
        if (r !== null) {
          var l = Ne();
          it(r, e, 1, l);
        }
      }), Ls(e, 1);
  }
};
Ki = function(e) {
  if (e.tag === 13) {
    var t = Et(e, 134217728);
    if (t !== null) {
      var n = Ne();
      it(t, e, 134217728, n);
    }
    Ls(e, 134217728);
  }
};
Pa = function(e) {
  if (e.tag === 13) {
    var t = Vt(e), n = Et(e, t);
    if (n !== null) {
      var r = Ne();
      it(n, e, t, r);
    }
    Ls(e, t);
  }
};
za = function() {
  return J;
};
Ra = function(e, t) {
  var n = J;
  try {
    return J = e, t();
  } finally {
    J = n;
  }
};
Jo = function(e, t, n) {
  switch (t) {
    case "input":
      if (Ho(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = Vl(r);
            if (!l) throw Error(w(90));
            ca(r), Ho(r, l);
          }
        }
      }
      break;
    case "textarea":
      da(e, n);
      break;
    case "select":
      t = n.value, t != null && Nn(e, !!n.multiple, t, !1);
  }
};
ka = xs;
xa = hn;
var B0 = { usingClientEntryPoint: !1, Events: [Or, Sn, Vl, va, ya, xs] }, tr = { findFiberByHostInstance: ln, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Z0 = { bundleType: tr.bundleType, version: tr.version, rendererPackageName: tr.rendererPackageName, rendererConfig: tr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: _t.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Sa(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: tr.findFiberByHostInstance || A0, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var tl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!tl.isDisabled && tl.supportsFiber) try {
    Wl = tl.inject(Z0), ht = tl;
  } catch {
  }
}
Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = B0;
Ze.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!js(t)) throw Error(w(200));
  return U0(e, t, null, n);
};
Ze.createRoot = function(e, t) {
  if (!js(e)) throw Error(w(299));
  var n = !1, r = "", l = tf;
  return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Ms(e, 1, !1, null, null, n, !1, r, l), e[Lt] = t.current, Sr(e.nodeType === 8 ? e.parentNode : e), new Es(t);
};
Ze.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function" ? Error(w(188)) : (e = Object.keys(e).join(","), Error(w(268, e)));
  return e = Sa(t), e = e === null ? null : e.stateNode, e;
};
Ze.flushSync = function(e) {
  return hn(e);
};
Ze.hydrate = function(e, t, n) {
  if (!eo(t)) throw Error(w(200));
  return to(null, e, t, !0, n);
};
Ze.hydrateRoot = function(e, t, n) {
  if (!js(e)) throw Error(w(405));
  var r = n != null && n.hydratedSources || null, l = !1, o = "", i = tf;
  if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = ef(t, null, e, 1, n ?? null, l, !1, o, i), e[Lt] = t.current, Sr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
    n,
    l
  );
  return new bl(t);
};
Ze.render = function(e, t, n) {
  if (!eo(t)) throw Error(w(200));
  return to(null, e, t, !1, n);
};
Ze.unmountComponentAtNode = function(e) {
  if (!eo(e)) throw Error(w(40));
  return e._reactRootContainer ? (hn(function() {
    to(null, null, e, !1, function() {
      e._reactRootContainer = null, e[Lt] = null;
    });
  }), !0) : !1;
};
Ze.unstable_batchedUpdates = xs;
Ze.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!eo(n)) throw Error(w(200));
  if (e == null || e._reactInternals === void 0) throw Error(w(38));
  return to(e, t, n, !1, r);
};
Ze.version = "18.3.1-next-f1338f8080-20240426";
function nf() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(nf);
    } catch (e) {
      console.error(e);
    }
}
nf(), na.exports = Ze;
var rf = na.exports, lf, Wu = rf;
lf = Wu.createRoot, Wu.hydrateRoot;
const ge = 200, re = 310, Ni = ge / re, Pi = 4, H0 = 4.6, Re = -70, nl = 1100, To = 0.035, V0 = 400, Q0 = 200, K0 = 340, X0 = {
  front: "Front",
  back: "Back",
  close: "Close",
  show: "Show"
}, Y0 = "M80,34 C88,45 112,45 120,34", G0 = {
  tee: {
    front: {
      body: `${Y0} C132,36 146,40 156,45 C160,48 163,52 164,57 C158,72 152,88 152,102 L153,236 C128,241 72,241 47,236 L48,102 C48,88 42,72 36,57 C37,52 40,48 44,45 C54,40 68,36 80,34 Z`,
      sleeves: [
        "M44,45 C38,47 33,50 31,55 C24,64 17,76 13,92 C18,100 24,106 30,110 C35,106 42,102 48,102 C47,84 45,62 44,45 Z",
        "M156,45 C162,47 167,50 169,55 C176,64 183,76 187,92 C182,100 176,106 170,110 C165,106 158,102 152,102 C153,84 155,62 156,45 Z"
      ],
      under: "M80,34 C90,30 110,30 120,34 C112,45 88,45 80,34 Z",
      ribs: ["M80,34 C88,45 112,45 120,34 L124,36 C114,50 86,50 76,36 Z"],
      panels: [],
      seams: [
        "M80,34 C68,36 54,40 44,45",
        "M120,34 C132,36 146,40 156,45",
        "M48,102 C47,84 45,62 44,45",
        "M152,102 C153,84 155,62 156,45"
      ],
      stitches: [
        "M14,93 C19,101 25,106 30,109",
        "M186,93 C181,101 175,106 170,109",
        "M50,229 C74,233 126,233 150,229"
      ],
      folds: [
        "M40,56 C58,76 76,94 90,120",
        "M160,56 C142,76 124,94 110,120",
        "M70,126 C66,164 72,204 66,234",
        "M131,128 C135,164 129,204 134,234",
        "M100,112 C98,160 103,204 100,236",
        "M31,62 C27,74 23,84 21,96",
        "M169,62 C173,74 177,84 179,96",
        "M78,50 C88,58 112,58 122,50"
      ]
    },
    back: {
      body: "M80,34 C90,31 110,31 120,34 C132,36 146,40 156,45 C160,48 163,52 164,57 C158,72 152,88 152,102 L153,236 C128,241 72,241 47,236 L48,102 C48,88 42,72 36,57 C37,52 40,48 44,45 C54,40 68,36 80,34 Z",
      sleeves: [
        "M44,45 C38,47 33,50 31,55 C24,64 17,76 13,92 C18,100 24,106 30,110 C35,106 42,102 48,102 C47,84 45,62 44,45 Z",
        "M156,45 C162,47 167,50 169,55 C176,64 183,76 187,92 C182,100 176,106 170,110 C165,106 158,102 152,102 C153,84 155,62 156,45 Z"
      ],
      ribs: ["M80,34 C90,31 110,31 120,34 L121,38 C110,35 90,35 79,38 Z"],
      panels: [],
      seams: ["M80,34 C68,36 54,40 44,45", "M120,34 C132,36 146,40 156,45"],
      stitches: [
        "M14,93 C19,101 25,106 30,109",
        "M186,93 C181,101 175,106 170,109",
        "M50,229 C74,233 126,233 150,229"
      ],
      folds: [
        "M40,56 C60,74 80,88 96,104",
        "M160,56 C140,74 120,88 104,104",
        "M72,120 C68,164 74,204 68,234",
        "M128,122 C132,164 126,204 132,234",
        "M100,60 C98,150 102,200 100,236",
        "M31,62 C27,74 23,84 21,96",
        "M169,62 C173,74 177,84 179,96"
      ]
    }
  },
  knit: {
    front: {
      body: "M80,34 C88,46 112,46 120,34 L158,46 C162,52 163,60 163,70 L163,226 C140,231 60,231 37,226 L37,70 C37,60 38,52 42,46 Z",
      sleeves: [
        "M42,46 C32,52 27,62 26,76 L20,216 C26,221 36,222 44,219 L47,98 C46,80 45,62 42,46 Z",
        "M158,46 C168,52 173,62 174,76 L180,216 C174,221 164,222 156,219 L153,98 C154,80 155,62 158,46 Z"
      ],
      under: "M80,34 C90,30 110,30 120,34 C112,46 88,46 80,34 Z",
      ribs: [
        "M37,211 L163,211 L163,226 C140,231 60,231 37,226 Z",
        "M21,203 L45,206 L44,219 C36,222 26,221 20,216 Z",
        "M179,203 L155,206 L156,219 C164,222 174,221 180,216 Z",
        "M80,34 C88,46 112,46 120,34 L125,37 C115,53 85,53 75,37 Z"
      ],
      panels: [],
      seams: ["M47,98 C46,80 45,62 42,46", "M153,98 C154,80 155,62 158,46"],
      stitches: [],
      folds: [
        "M66,60 C62,110 70,160 64,210",
        "M134,62 C138,112 130,162 136,210",
        "M100,56 C98,110 102,160 100,210",
        "M33,80 C31,130 33,170 30,204",
        "M167,80 C169,130 167,170 170,204"
      ]
    },
    back: {
      body: "M80,34 C90,31 110,31 120,34 L158,46 C162,52 163,60 163,70 L163,226 C140,231 60,231 37,226 L37,70 C37,60 38,52 42,46 Z",
      sleeves: [
        "M42,46 C32,52 27,62 26,76 L20,216 C26,221 36,222 44,219 L47,98 C46,80 45,62 42,46 Z",
        "M158,46 C168,52 173,62 174,76 L180,216 C174,221 164,222 156,219 L153,98 C154,80 155,62 158,46 Z"
      ],
      ribs: [
        "M37,211 L163,211 L163,226 C140,231 60,231 37,226 Z",
        "M21,203 L45,206 L44,219 C36,222 26,221 20,216 Z",
        "M179,203 L155,206 L156,219 C164,222 174,221 180,216 Z",
        "M80,34 C90,31 110,31 120,34 L122,39 C110,35 90,35 78,39 Z"
      ],
      panels: [],
      seams: ["M47,98 C46,80 45,62 42,46", "M153,98 C154,80 155,62 158,46"],
      stitches: [],
      folds: [
        "M68,60 C64,110 70,160 66,210",
        "M132,62 C136,112 130,162 134,210",
        "M100,50 C99,110 101,160 100,210"
      ]
    }
  },
  hoodie: {
    front: {
      body: "M80,36 C88,47 112,47 120,36 L160,48 C164,54 165,62 165,72 L165,228 C141,233 59,233 35,228 L35,72 C35,62 36,54 40,48 Z",
      sleeves: [
        "M40,48 C30,54 25,64 24,80 L18,218 C24,223 35,224 43,221 L46,100 C45,82 43,64 40,48 Z",
        "M160,48 C170,54 175,64 176,80 L182,218 C176,223 165,224 157,221 L154,100 C155,82 157,64 160,48 Z"
      ],
      hood: "M72,42 C64,28 68,12 86,8 L114,8 C132,12 136,28 128,42 C116,30 84,30 72,42 Z",
      under: "M78,38 C88,31 112,31 122,38 C112,48 88,48 78,38 Z",
      ribs: [
        "M35,213 L165,213 L165,228 C141,233 59,233 35,228 Z",
        "M19,205 L45,208 L43,221 C35,224 24,223 18,218 Z",
        "M181,205 L155,208 L157,221 C165,224 176,223 182,218 Z"
      ],
      panels: [
        { d: "M62,148 L138,148 L150,196 L50,196 Z", t: 0.035 },
        {
          d: "M80,36 C76,46 80,56 92,60 L96,55 C88,52 84,45 85,38 Z",
          t: -0.12
        },
        {
          d: "M120,36 C124,46 120,56 108,60 L104,55 C112,52 116,45 115,38 Z",
          t: -0.12
        }
      ],
      seams: [
        "M62,148 L52,186",
        "M138,148 L148,186",
        "M46,100 C45,82 43,64 40,48",
        "M154,100 C155,82 157,64 160,48"
      ],
      stitches: ["M64,151 L136,151", "M51,193 L149,193"],
      folds: [
        "M68,64 C64,110 70,140 66,148",
        "M132,66 C136,110 130,140 134,148",
        "M100,62 C98,100 102,130 100,148",
        "M31,84 C29,130 31,170 28,206",
        "M169,84 C171,130 169,170 172,206",
        "M76,198 C74,204 76,208 74,212",
        "M124,198 C126,204 124,208 126,212"
      ],
      cords: ["M92,50 C91,72 89,88 90,104", "M108,50 C109,72 111,88 110,104"]
    },
    back: {
      body: "M80,36 C90,32 110,32 120,36 L160,48 C164,54 165,62 165,72 L165,228 C141,233 59,233 35,228 L35,72 C35,62 36,54 40,48 Z",
      sleeves: [
        "M40,48 C30,54 25,64 24,80 L18,218 C24,223 35,224 43,221 L46,100 C45,82 43,64 40,48 Z",
        "M160,48 C170,54 175,64 176,80 L182,218 C176,223 165,224 157,221 L154,100 C155,82 157,64 160,48 Z"
      ],
      ribs: [
        "M35,213 L165,213 L165,228 C141,233 59,233 35,228 Z",
        "M19,205 L45,208 L43,221 C35,224 24,223 18,218 Z",
        "M181,205 L155,208 L157,221 C165,224 176,223 182,218 Z"
      ],
      panels: [
        {
          d: "M76,36 C66,50 64,82 80,110 C88,120 112,120 120,110 C136,82 134,50 124,36 C112,30 88,30 76,36 Z",
          t: -0.06
        }
      ],
      seams: [
        "M100,32 L100,118",
        "M46,100 C45,82 43,64 40,48",
        "M154,100 C155,82 157,64 160,48"
      ],
      stitches: ["M80,108 C90,116 110,116 120,108"],
      folds: [
        "M70,120 C66,160 72,190 68,212",
        "M130,120 C134,160 128,190 132,212",
        "M31,84 C29,130 31,170 28,206",
        "M169,84 C171,130 169,170 172,206"
      ]
    }
  },
  shirt: {
    front: {
      body: "M80,34 C88,40 112,40 120,34 L160,47 C164,53 165,60 165,70 L163,232 C150,244 124,242 100,238 C76,242 50,244 37,232 L35,70 C35,60 36,53 40,47 Z",
      sleeves: [
        "M40,47 C30,53 26,63 25,78 L21,204 L45,206 L47,98 C46,80 44,63 40,47 Z",
        "M160,47 C170,53 174,63 175,78 L179,204 L155,206 L153,98 C154,80 156,63 160,47 Z"
      ],
      under: "M80,34 C90,29 110,29 120,34 L120,39 C110,34 90,34 80,39 Z",
      ribs: [],
      panels: [
        { d: "M21,204 L45,206 L45,218 C37,220 28,220 21,217 Z", t: -0.05 },
        {
          d: "M179,204 L155,206 L155,218 C163,220 172,220 179,217 Z",
          t: -0.05
        },
        { d: "M96,46 L104,46 L104,238 L96,238 Z", t: -0.03 },
        { d: "M55,84 L87,84 L87,118 L71,124 L55,118 Z", t: 0.02 },
        { d: "M113,84 L145,84 L145,118 L129,124 L113,118 Z", t: 0.02 },
        { d: "M54,81 L88,81 L88,92 L71,96 L54,92 Z", t: -0.06 },
        { d: "M112,81 L146,81 L146,92 L129,96 L112,92 Z", t: -0.06 },
        { d: "M100,48 L80,34 C78,42 74,52 69,62 L90,64 Z", t: 0.04 },
        { d: "M100,48 L120,34 C122,42 126,52 131,62 L110,64 Z", t: 0.04 }
      ],
      seams: [
        "M96,64 L96,238",
        "M104,64 L104,238",
        "M47,98 C46,80 44,63 40,47",
        "M153,98 C154,80 156,63 160,47"
      ],
      stitches: [
        "M57,116 L71,121 L85,116",
        "M115,116 L129,121 L143,116",
        "M39,230 C54,239 76,238 100,234 C124,238 146,239 161,230"
      ],
      folds: [
        "M66,128 C62,170 68,200 62,234",
        "M134,128 C138,170 132,200 138,234",
        "M31,90 C29,130 31,170 28,200",
        "M169,90 C171,130 169,170 172,200"
      ],
      buttons: [
        [100, 72],
        [100, 102],
        [100, 132],
        [100, 162],
        [100, 192],
        [100, 222],
        [71, 92],
        [129, 92]
      ]
    },
    back: {
      body: "M80,34 C90,30 110,30 120,34 L160,47 C164,53 165,60 165,70 L163,232 C150,244 124,242 100,238 C76,242 50,244 37,232 L35,70 C35,60 36,53 40,47 Z",
      sleeves: [
        "M40,47 C30,53 26,63 25,78 L21,204 L45,206 L47,98 C46,80 44,63 40,47 Z",
        "M160,47 C170,53 174,63 175,78 L179,204 L155,206 L153,98 C154,80 156,63 160,47 Z"
      ],
      ribs: [],
      panels: [
        { d: "M21,204 L45,206 L45,218 C37,220 28,220 21,217 Z", t: -0.05 },
        {
          d: "M179,204 L155,206 L155,218 C163,220 172,220 179,217 Z",
          t: -0.05
        },
        {
          d: "M80,34 C90,30 110,30 120,34 L122,41 C110,36 90,36 78,41 Z",
          t: 0.03
        },
        {
          d: "M40,47 L80,34 C90,30 110,30 120,34 L160,47 C162,56 163,62 164,68 C130,74 70,74 36,68 C37,62 38,56 40,47 Z",
          t: 0.025
        }
      ],
      seams: [
        "M36,68 C70,74 130,74 164,68",
        "M97,72 L97,238",
        "M103,72 L103,238"
      ],
      stitches: ["M39,230 C54,239 76,238 100,234 C124,238 146,239 161,230"],
      folds: [
        "M70,90 C66,150 72,200 66,234",
        "M130,90 C134,150 128,200 134,234",
        "M31,90 C29,130 31,170 28,200",
        "M169,90 C171,130 169,170 172,200"
      ]
    }
  },
  jacket: {
    front: {
      body: "M80,34 C88,40 112,40 120,34 L162,48 C166,54 167,61 167,72 L166,230 L34,230 L33,72 C33,61 34,54 38,48 Z",
      sleeves: [
        "M38,48 C28,54 24,64 23,80 L19,218 C26,222 37,222 44,219 L46,100 C45,82 42,64 38,48 Z",
        "M162,48 C172,54 176,64 177,80 L181,218 C174,222 163,222 156,219 L154,100 C155,82 158,64 162,48 Z"
      ],
      under: "M80,34 C90,30 110,30 120,34 L122,40 C110,35 90,35 78,40 Z",
      ribs: [],
      panels: [
        { d: "M100,58 L106,58 L106,230 L100,230 Z", t: -0.07 },
        { d: "M112,86 L142,86 L142,118 L112,118 Z", t: 0.025 },
        { d: "M46,152 L88,152 L88,198 L46,198 Z", t: 0.025 },
        { d: "M112,152 L154,152 L154,198 L112,198 Z", t: 0.025 },
        { d: "M100,58 L80,34 C72,40 64,50 58,64 L90,72 Z", t: -0.04 },
        { d: "M100,58 L120,34 C128,40 136,50 142,64 L110,72 Z", t: -0.04 }
      ],
      seams: [
        "M100,58 L100,230",
        "M46,100 C45,82 42,64 38,48",
        "M154,100 C155,82 158,64 162,48"
      ],
      stitches: [
        "M114,88 L140,88 L140,116 L114,116 Z",
        "M48,154 L86,154 L86,196 L48,196 Z",
        "M114,154 L152,154 L152,196 L114,196 Z",
        "M35,224 L165,224",
        "M22,208 L44,210",
        "M178,208 L156,210"
      ],
      folds: [
        "M70,74 C66,110 72,130 68,150",
        "M130,122 C134,136 130,146 132,150",
        "M68,200 C66,212 70,220 66,228",
        "M30,92 C28,140 30,180 27,214",
        "M170,92 C172,140 170,180 173,214"
      ],
      buttons: [
        [106, 84],
        [106, 118],
        [106, 152],
        [106, 186],
        [106, 218]
      ]
    },
    back: {
      body: "M80,34 C90,30 110,30 120,34 L162,48 C166,54 167,61 167,72 L166,230 L34,230 L33,72 C33,61 34,54 38,48 Z",
      sleeves: [
        "M38,48 C28,54 24,64 23,80 L19,218 C26,222 37,222 44,219 L46,100 C45,82 42,64 38,48 Z",
        "M162,48 C172,54 176,64 177,80 L181,218 C174,222 163,222 156,219 L154,100 C155,82 158,64 162,48 Z"
      ],
      ribs: [],
      panels: [
        {
          d: "M80,34 C90,30 110,30 120,34 L126,46 C110,39 90,39 74,46 Z",
          t: -0.04
        }
      ],
      seams: [
        "M36,76 C70,82 130,82 164,76",
        "M46,100 C45,82 42,64 38,48",
        "M154,100 C155,82 158,64 162,48"
      ],
      stitches: ["M35,224 L165,224", "M36,80 C70,86 130,86 164,80"],
      folds: [
        "M70,90 C66,150 72,196 68,228",
        "M130,90 C134,150 128,196 132,228",
        "M30,92 C28,140 30,180 27,214",
        "M170,92 C172,140 170,180 173,214"
      ]
    }
  },
  coat: {
    front: {
      body: "M80,34 C88,40 112,40 120,34 L164,50 C168,56 169,63 169,74 L174,294 L26,294 L31,74 C31,63 32,56 36,50 Z",
      sleeves: [
        "M36,50 C26,56 22,66 21,82 L16,240 C23,244 34,244 42,241 L45,104 C44,86 40,66 36,50 Z",
        "M164,50 C174,56 178,66 179,82 L184,240 C177,244 166,244 158,241 L155,104 C156,86 160,66 164,50 Z"
      ],
      under: "M80,34 C90,28 110,28 120,34 L118,42 C110,37 90,37 82,42 Z",
      ribs: [],
      panels: [
        { d: "M100,128 L106,128 L106,294 L100,294 Z", t: -0.06 },
        { d: "M100,128 L80,34 C74,44 70,56 66,72 L76,78 L70,90 Z", t: 0.045 },
        {
          d: "M100,128 L120,34 C126,44 130,56 134,72 L124,78 L130,90 Z",
          t: 0.045
        },
        { d: "M42,206 L84,206 L84,217 L42,217 Z", t: -0.05 },
        { d: "M116,206 L158,206 L158,217 L116,217 Z", t: -0.05 }
      ],
      seams: [
        "M100,128 L100,294",
        "M45,104 C44,86 40,66 36,50",
        "M155,104 C156,86 160,66 164,50",
        "M42,217 L84,217",
        "M116,217 L158,217"
      ],
      stitches: ["M28,288 L172,288"],
      folds: [
        "M60,96 C56,170 64,230 54,292",
        "M140,96 C144,170 136,230 146,292",
        "M84,140 C82,200 86,250 82,292",
        "M28,96 C26,150 28,200 24,236",
        "M172,96 C174,150 172,200 176,236"
      ],
      buttons: [
        [112, 146],
        [112, 180],
        [112, 214]
      ]
    },
    back: {
      body: "M80,34 C90,30 110,30 120,34 L164,50 C168,56 169,63 169,74 L174,294 L26,294 L31,74 C31,63 32,56 36,50 Z",
      sleeves: [
        "M36,50 C26,56 22,66 21,82 L16,240 C23,244 34,244 42,241 L45,104 C44,86 40,66 36,50 Z",
        "M164,50 C174,56 178,66 179,82 L184,240 C177,244 166,244 158,241 L155,104 C156,86 160,66 164,50 Z"
      ],
      ribs: [],
      panels: [
        {
          d: "M80,34 C90,30 110,30 120,34 L124,48 C110,41 90,41 76,48 Z",
          t: 0.04
        },
        { d: "M100,232 L106,232 L106,294 L100,294 Z", t: -0.07 }
      ],
      seams: [
        "M100,44 L100,294",
        "M45,104 C44,86 40,66 36,50",
        "M155,104 C156,86 160,66 164,50"
      ],
      stitches: ["M28,288 L172,288"],
      folds: [
        "M62,96 C58,170 66,230 56,292",
        "M138,96 C142,170 134,230 144,292",
        "M28,96 C26,150 28,200 24,236",
        "M172,96 C174,150 172,200 176,236"
      ]
    }
  }
}, Bu = ["tee", "knit", "hoodie", "shirt", "jacket", "coat"], Ul = {
  tee: { hem: 240, long: !1, hood: !1, width: 0.23 },
  knit: { hem: 232, long: !0, hood: !1, width: 0.25 },
  hoodie: { hem: 234, long: !0, hood: !0, width: 0.33 },
  shirt: { hem: 244, long: !0, hood: !1, width: 0.25 },
  jacket: { hem: 234, long: !0, hood: !1, width: 0.27 },
  coat: { hem: 296, long: !0, hood: !1, width: 0.27 }
};
function zi(e) {
  const t = Ul[e], n = t.hem, r = t.long ? n - 24 : 104, l = `M86,60 C85,96 88,132 85,168 C83,196 84,${n - 18} 85,${n} C92,${n + 5} 109,${n + 5} 116,${n} C117,${n - 18} 118,196 116,168 C113,132 116,96 114,60 Z`, o = `M84,56 C84,47 90,43 100,43 C110,43 116,47 116,56 C117,${Math.round(r * 0.62)} 119,${r - 14} 119,${r - 2} C119,${r + 4} 116,${r + 7} 111,${r + 7} C100,${r + 8} 90,${r + 6} 83,${r + 2} C80,${r - 1} 80,${r - 6} 81,${r - 10} C83,${r - 24} 83,70 84,56 Z`, i = t.hood ? "M110,46 C128,36 138,54 134,76 C130,90 118,94 113,86 C113,74 112,60 110,46 Z" : null;
  return { body: l, sleeve: o, hood: i, cuff: r };
}
function no(e, t) {
  const n = G0[e];
  return t === "front" ? n.front : n.back;
}
function of(e) {
  return [e.body, ...e.sleeves, ...e.hood ? [e.hood] : []];
}
const Zu = /* @__PURE__ */ new Map();
function Oo(e, t) {
  const n = `${e}:${t}`, r = Zu.get(n);
  if (r) return r;
  const l = of(no(e, t)).map((i) => `<path d='${i}'/>`).join(""), o = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${ge} ${re}' preserveAspectRatio='xMidYMin meet'>${l}</svg>`)}")`;
  return Zu.set(n, o), o;
}
function Xe(e, t) {
  if (t === 0) return e;
  const n = Math.round((1 - Math.min(1, Math.abs(t))) * 1e3) / 10;
  return `color-mix(in oklab, ${e} ${n}%, ${t > 0 ? "white" : "black"})`;
}
function Ve(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function J0(e) {
  const t = e * Math.PI / 180;
  return 0.66 + 0.34 * Math.max(0, Math.sin(t) * 0.42 + Math.cos(t) * 0.91);
}
function q0({ uid: e }) {
  return /* @__PURE__ */ a.jsx(
    "svg",
    {
      "aria-hidden": "true",
      width: "0",
      height: "0",
      className: "absolute",
      focusable: "false",
      children: /* @__PURE__ */ a.jsxs("defs", { children: [
        Bu.map(
          (t) => ["front", "back"].map((n) => /* @__PURE__ */ a.jsx(
            "clipPath",
            {
              id: `${e}-clip-${t}-${n}`,
              children: of(no(t, n)).map((r) => /* @__PURE__ */ a.jsx("path", { d: r }, r))
            },
            `${t}-${n}`
          ))
        ),
        /* @__PURE__ */ a.jsxs("linearGradient", { id: `${e}-volume`, x1: "0", x2: "1", y1: "0", y2: "0", children: [
          /* @__PURE__ */ a.jsx("stop", { offset: "0", stopColor: "black", stopOpacity: "0.34" }),
          /* @__PURE__ */ a.jsx("stop", { offset: "0.16", stopColor: "black", stopOpacity: "0.1" }),
          /* @__PURE__ */ a.jsx("stop", { offset: "0.42", stopColor: "white", stopOpacity: "0.07" }),
          /* @__PURE__ */ a.jsx("stop", { offset: "0.58", stopColor: "white", stopOpacity: "0.04" }),
          /* @__PURE__ */ a.jsx("stop", { offset: "0.84", stopColor: "black", stopOpacity: "0.12" }),
          /* @__PURE__ */ a.jsx("stop", { offset: "1", stopColor: "black", stopOpacity: "0.38" })
        ] }),
        /* @__PURE__ */ a.jsxs("linearGradient", { id: `${e}-drape`, x1: "0", x2: "0", y1: "0", y2: "1", children: [
          /* @__PURE__ */ a.jsx("stop", { offset: "0", stopColor: "white", stopOpacity: "0.16" }),
          /* @__PURE__ */ a.jsx("stop", { offset: "0.22", stopColor: "white", stopOpacity: "0" }),
          /* @__PURE__ */ a.jsx("stop", { offset: "0.75", stopColor: "black", stopOpacity: "0.04" }),
          /* @__PURE__ */ a.jsx("stop", { offset: "1", stopColor: "black", stopOpacity: "0.2" })
        ] }),
        /* @__PURE__ */ a.jsxs(
          "linearGradient",
          {
            id: `${e}-sidevol`,
            gradientUnits: "userSpaceOnUse",
            x1: "80",
            x2: "120",
            y1: "0",
            y2: "0",
            children: [
              /* @__PURE__ */ a.jsx("stop", { offset: "0", stopColor: "white", stopOpacity: "0.14" }),
              /* @__PURE__ */ a.jsx("stop", { offset: "0.28", stopColor: "white", stopOpacity: "0.04" }),
              /* @__PURE__ */ a.jsx("stop", { offset: "0.7", stopColor: "black", stopOpacity: "0.08" }),
              /* @__PURE__ */ a.jsx("stop", { offset: "0.95", stopColor: "black", stopOpacity: "0.3" }),
              /* @__PURE__ */ a.jsx("stop", { offset: "1", stopColor: "black", stopOpacity: "0.18" })
            ]
          }
        ),
        /* @__PURE__ */ a.jsxs("filter", { id: `${e}-cloth`, x: "-12%", y: "-4%", width: "124%", height: "108%", children: [
          /* @__PURE__ */ a.jsx(
            "feTurbulence",
            {
              type: "fractalNoise",
              baseFrequency: "0.016 0.028",
              numOctaves: "2",
              seed: "3",
              result: "n"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "feDisplacementMap",
            {
              in: "SourceGraphic",
              in2: "n",
              scale: "2.6",
              xChannelSelector: "R",
              yChannelSelector: "G"
            }
          )
        ] }),
        Bu.map((t) => /* @__PURE__ */ a.jsxs(T.Fragment, { children: [
          /* @__PURE__ */ a.jsx("clipPath", { id: `${e}-sb-${t}`, children: /* @__PURE__ */ a.jsx("path", { d: zi(t).body }) }),
          /* @__PURE__ */ a.jsx("clipPath", { id: `${e}-ss-${t}`, children: /* @__PURE__ */ a.jsx("path", { d: zi(t).sleeve }) })
        ] }, `side-${t}`)),
        /* @__PURE__ */ a.jsxs("linearGradient", { id: `${e}-wood`, x1: "0", x2: "0", y1: "0", y2: "1", children: [
          /* @__PURE__ */ a.jsx("stop", { offset: "0", stopColor: "color-mix(in oklab, sienna 55%, white)" }),
          /* @__PURE__ */ a.jsx(
            "stop",
            {
              offset: "0.45",
              stopColor: "color-mix(in oklab, sienna 80%, black)"
            }
          ),
          /* @__PURE__ */ a.jsx("stop", { offset: "1", stopColor: "color-mix(in oklab, sienna 45%, black)" })
        ] }),
        /* @__PURE__ */ a.jsxs(
          "linearGradient",
          {
            id: `${e}-woodgrain`,
            gradientUnits: "userSpaceOnUse",
            spreadMethod: "repeat",
            x1: "0",
            x2: "11",
            y1: "0",
            y2: "0.6",
            children: [
              /* @__PURE__ */ a.jsx("stop", { offset: "0", stopColor: "black", stopOpacity: "0" }),
              /* @__PURE__ */ a.jsx("stop", { offset: "0.45", stopColor: "black", stopOpacity: "0.16" }),
              /* @__PURE__ */ a.jsx("stop", { offset: "0.6", stopColor: "white", stopOpacity: "0.08" }),
              /* @__PURE__ */ a.jsx("stop", { offset: "1", stopColor: "black", stopOpacity: "0" })
            ]
          }
        ),
        /* @__PURE__ */ a.jsxs(
          "linearGradient",
          {
            id: `${e}-chrome`,
            gradientUnits: "userSpaceOnUse",
            x1: "98.5",
            x2: "101.7",
            y1: "0",
            y2: "0",
            children: [
              /* @__PURE__ */ a.jsx("stop", { offset: "0", stopColor: "color-mix(in oklab, white 45%, gray)" }),
              /* @__PURE__ */ a.jsx("stop", { offset: "0.35", stopColor: "white" }),
              /* @__PURE__ */ a.jsx(
                "stop",
                {
                  offset: "0.78",
                  stopColor: "color-mix(in oklab, gray 65%, black)"
                }
              ),
              /* @__PURE__ */ a.jsx("stop", { offset: "1", stopColor: "color-mix(in oklab, gray 75%, white)" })
            ]
          }
        ),
        /* @__PURE__ */ a.jsxs(
          "pattern",
          {
            id: `${e}-rib`,
            width: "2.6",
            height: "8",
            patternUnits: "userSpaceOnUse",
            children: [
              /* @__PURE__ */ a.jsx("rect", { width: "1.1", height: "8", fill: "black", fillOpacity: "0.2" }),
              /* @__PURE__ */ a.jsx(
                "rect",
                {
                  x: "1.3",
                  width: "0.7",
                  height: "8",
                  fill: "white",
                  fillOpacity: "0.08"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ a.jsx(
          "pattern",
          {
            id: `${e}-knit`,
            width: "5",
            height: "4",
            patternUnits: "userSpaceOnUse",
            children: /* @__PURE__ */ a.jsx(
              "path",
              {
                d: "M0,0 L2.5,4 L5,0",
                fill: "none",
                stroke: "black",
                strokeOpacity: "0.09",
                strokeWidth: "0.7"
              }
            )
          }
        ),
        /* @__PURE__ */ a.jsxs("filter", { id: `${e}-grain`, x: "0", y: "0", width: "100%", height: "100%", children: [
          /* @__PURE__ */ a.jsx(
            "feTurbulence",
            {
              type: "fractalNoise",
              baseFrequency: "0.9",
              numOctaves: "2",
              seed: "7"
            }
          ),
          /* @__PURE__ */ a.jsx("feColorMatrix", { type: "saturate", values: "0" }),
          /* @__PURE__ */ a.jsx("feComponentTransfer", { children: /* @__PURE__ */ a.jsx("feFuncA", { type: "table", tableValues: "0 0.55" }) })
        ] }),
        /* @__PURE__ */ a.jsx("filter", { id: `${e}-soft`, x: "-20%", y: "-5%", width: "140%", height: "110%", children: /* @__PURE__ */ a.jsx("feGaussianBlur", { stdDeviation: "2.4" }) })
      ] })
    }
  );
}
const Hu = "M100,36 L100,-0.4 C100,-3.4 102.2,-4.2 103.9,-2.8 C104.9,-2 105.4,-1.2 105.6,-0.2", b0 = "M99.5,30 L99.5,-0.2 C99.5,-2.4 101,-3.2 102.4,-2.6", Io = "M38,57 Q70,38 100,36 Q130,38 162,57", e1 = "M40,54.5 Q71,35.5 100,33.5 Q129,35.5 160,54.5";
function sf({ uid: e }) {
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx(
      "path",
      {
        d: Hu,
        fill: "none",
        stroke: "black",
        strokeOpacity: "0.28",
        strokeWidth: "3.4",
        strokeLinecap: "round",
        transform: "translate(0.9 1.1)"
      }
    ),
    /* @__PURE__ */ a.jsx(
      "path",
      {
        d: Hu,
        fill: "none",
        stroke: `url(#${e}-chrome)`,
        strokeWidth: "2.6",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ a.jsx(
      "path",
      {
        d: b0,
        fill: "none",
        stroke: "white",
        strokeOpacity: "0.6",
        strokeWidth: "0.6",
        strokeLinecap: "round"
      }
    ),
    /* @__PURE__ */ a.jsx(
      "ellipse",
      {
        cx: "105.9",
        cy: "0.6",
        rx: "1.9",
        ry: "0.9",
        fill: "black",
        fillOpacity: "0.4"
      }
    ),
    /* @__PURE__ */ a.jsx(
      "rect",
      {
        x: "96",
        y: "27",
        width: "8",
        height: "9",
        rx: "2",
        fill: `url(#${e}-chrome)`
      }
    ),
    /* @__PURE__ */ a.jsx(
      "rect",
      {
        x: "97.2",
        y: "28.2",
        width: "2",
        height: "6.6",
        rx: "1",
        fill: "white",
        fillOpacity: "0.5"
      }
    )
  ] });
}
function uf({
  uid: e,
  side: t,
  kind: n,
  material: r
}) {
  const l = n ? no(n, t) : null, o = r === "wood" ? `url(#${e}-wood)` : "currentColor";
  return /* @__PURE__ */ a.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      viewBox: `0 0 ${ge} ${re}`,
      preserveAspectRatio: "xMidYMin meet",
      className: `absolute inset-0 size-full overflow-visible ${r === "matte" ? "text-foreground/85" : ""}`,
      children: [
        (l == null ? void 0 : l.hood) && /* @__PURE__ */ a.jsx("path", { d: l.hood, fill: "var(--garment-color)" }),
        (l == null ? void 0 : l.hood) && /* @__PURE__ */ a.jsx("path", { d: l.hood, fill: "black", fillOpacity: "0.22" }),
        (l == null ? void 0 : l.under) && /* @__PURE__ */ a.jsx("path", { d: l.under, fill: "var(--garment-under)" }),
        r !== "none" && /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx(
            "path",
            {
              d: Io,
              fill: "none",
              stroke: "black",
              strokeOpacity: "0.25",
              strokeWidth: "9.5",
              strokeLinecap: "round",
              transform: "translate(0.6 1.6)"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "path",
            {
              d: Io,
              fill: "none",
              stroke: o,
              strokeWidth: "8.5",
              strokeLinecap: "round"
            }
          ),
          r === "wood" && /* @__PURE__ */ a.jsx(
            "path",
            {
              d: Io,
              fill: "none",
              stroke: `url(#${e}-woodgrain)`,
              strokeWidth: "8.5",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "path",
            {
              d: e1,
              fill: "none",
              stroke: "white",
              strokeOpacity: r === "wood" ? 0.3 : 0.14,
              strokeWidth: "1.1",
              strokeLinecap: "round"
            }
          ),
          /* @__PURE__ */ a.jsx(sf, { uid: e })
        ] })
      ]
    }
  );
}
function t1({
  uid: e,
  material: t
}) {
  if (t === "none") return null;
  const n = t === "wood" ? `url(#${e}-wood)` : "currentColor";
  return /* @__PURE__ */ a.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      viewBox: `0 0 ${ge} ${re}`,
      preserveAspectRatio: "xMidYMin meet",
      className: `absolute inset-0 size-full overflow-visible ${t === "matte" ? "text-foreground/85" : ""}`,
      children: [
        /* @__PURE__ */ a.jsx("path", { d: "M97.8,35 L102.2,35 L104.5,50 L95.5,50 Z", fill: n }),
        /* @__PURE__ */ a.jsx(
          "path",
          {
            d: "M98.6,36 L100,36 L100,49 L97.3,49 Z",
            fill: "white",
            fillOpacity: "0.22"
          }
        ),
        /* @__PURE__ */ a.jsx(sf, { uid: e })
      ]
    }
  );
}
function af({
  uid: e,
  kind: t,
  side: n,
  color: r,
  trim: l
}) {
  var u, f, y;
  const o = no(t, n), i = `url(#${e}-clip-${t}-${n})`, s = t === "knit";
  return /* @__PURE__ */ a.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      viewBox: `0 0 ${ge} ${re}`,
      preserveAspectRatio: "xMidYMin meet",
      className: "absolute inset-0 size-full overflow-visible",
      children: [
        /* @__PURE__ */ a.jsx("path", { d: o.body, fill: r }),
        o.sleeves.map((g) => /* @__PURE__ */ a.jsx("path", { d: g, fill: r }, g)),
        /* @__PURE__ */ a.jsxs("g", { clipPath: i, children: [
          s && /* @__PURE__ */ a.jsx("rect", { width: ge, height: re, fill: `url(#${e}-knit)` }),
          o.panels.map((g) => /* @__PURE__ */ a.jsx("path", { d: g.d, fill: Xe(r, g.t) }, g.d)),
          o.ribs.map((g) => /* @__PURE__ */ a.jsx("path", { d: g, fill: Xe(l, 0) }, g)),
          o.ribs.map((g) => /* @__PURE__ */ a.jsx("path", { d: g, fill: `url(#${e}-rib)` }, `${g}-rib`)),
          /* @__PURE__ */ a.jsxs("g", { filter: `url(#${e}-soft)`, fill: "none", strokeLinecap: "round", children: [
            o.folds.map((g) => /* @__PURE__ */ a.jsx(
              "path",
              {
                d: g,
                stroke: "black",
                strokeOpacity: "0.22",
                strokeWidth: "4"
              },
              g
            )),
            o.folds.map((g) => /* @__PURE__ */ a.jsx(
              "path",
              {
                d: g,
                stroke: "white",
                strokeOpacity: "0.1",
                strokeWidth: "2",
                transform: "translate(2.2 0)"
              },
              `${g}-hi`
            )),
            o.sleeves.map((g) => /* @__PURE__ */ a.jsx(
              "path",
              {
                d: g,
                stroke: "black",
                strokeOpacity: "0.2",
                strokeWidth: "3"
              },
              `${g}-edge`
            ))
          ] }),
          /* @__PURE__ */ a.jsx("rect", { width: ge, height: re, fill: `url(#${e}-volume)` }),
          /* @__PURE__ */ a.jsx("rect", { width: ge, height: re, fill: `url(#${e}-drape)` }),
          /* @__PURE__ */ a.jsx(
            "rect",
            {
              width: ge,
              height: re,
              filter: `url(#${e}-grain)`,
              opacity: "0.16",
              style: { mixBlendMode: "multiply" }
            }
          )
        ] }),
        /* @__PURE__ */ a.jsxs("g", { fill: "none", strokeLinecap: "round", strokeLinejoin: "round", children: [
          o.seams.map((g) => /* @__PURE__ */ a.jsx(
            "path",
            {
              d: g,
              stroke: "black",
              strokeOpacity: "0.22",
              strokeWidth: "0.8"
            },
            g
          )),
          o.stitches.map((g) => /* @__PURE__ */ a.jsx(
            "path",
            {
              d: g,
              stroke: Xe(r, 0.35),
              strokeOpacity: "0.5",
              strokeWidth: "0.6",
              strokeDasharray: "1.6 1.4"
            },
            g
          )),
          (u = o.cords) == null ? void 0 : u.map((g) => /* @__PURE__ */ a.jsx("path", { d: g, stroke: l, strokeWidth: "1.8" }, g))
        ] }),
        (f = o.cords) == null ? void 0 : f.map((g) => {
          var x;
          const v = ((x = g.trim().split(" ").at(-1)) == null ? void 0 : x.split(",").map(Number)) ?? [
            0,
            0
          ];
          return /* @__PURE__ */ a.jsx(
            "rect",
            {
              x: (v[0] ?? 0) - 1.4,
              y: (v[1] ?? 0) - 1,
              width: "2.8",
              height: "6",
              rx: "1",
              fill: Xe(l, -0.3)
            },
            `${g}-tip`
          );
        }),
        (y = o.buttons) == null ? void 0 : y.map(([g, v]) => /* @__PURE__ */ a.jsxs("g", { children: [
          /* @__PURE__ */ a.jsx("circle", { cx: g, cy: v, r: "2.6", fill: Xe(l, -0.15) }),
          /* @__PURE__ */ a.jsx(
            "circle",
            {
              cx: (g ?? 0) - 0.6,
              cy: (v ?? 0) - 0.7,
              r: "0.9",
              fill: "white",
              fillOpacity: "0.45"
            }
          )
        ] }, `${g}-${v}`))
      ]
    }
  );
}
function n1({
  uid: e,
  kind: t,
  color: n,
  trim: r
}) {
  const { body: l, sleeve: o, hood: i, cuff: s } = zi(t), u = t === "knit", f = `url(#${e}-soft)`, y = Ul[t].hem;
  return /* @__PURE__ */ a.jsxs(
    "svg",
    {
      "aria-hidden": "true",
      viewBox: `0 0 ${ge} ${re}`,
      preserveAspectRatio: "xMidYMin meet",
      className: "absolute inset-0 size-full overflow-visible",
      children: [
        /* @__PURE__ */ a.jsxs("g", { filter: `url(#${e}-cloth)`, children: [
          i && /* @__PURE__ */ a.jsx("path", { d: i, fill: Xe(n, -0.14) }),
          i && /* @__PURE__ */ a.jsx(
            "path",
            {
              d: i,
              fill: "none",
              stroke: "black",
              strokeOpacity: "0.2",
              strokeWidth: "1.2"
            }
          ),
          /* @__PURE__ */ a.jsx("path", { d: l, fill: n }),
          /* @__PURE__ */ a.jsxs("g", { clipPath: `url(#${e}-sb-${t})`, children: [
            u && /* @__PURE__ */ a.jsx("rect", { width: ge, height: re, fill: `url(#${e}-knit)` }),
            /* @__PURE__ */ a.jsxs("g", { filter: f, fill: "none", strokeLinecap: "round", children: [
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M90,${s + 10} C87,150 92,190 88,${y - 4}`,
                  stroke: "black",
                  strokeOpacity: "0.24",
                  strokeWidth: "2.6"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M92,${s + 10} C89,150 94,190 90,${y - 4}`,
                  stroke: "white",
                  strokeOpacity: "0.14",
                  strokeWidth: "1.2"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M106,${s + 6} C109,140 104,186 108,${y - 2}`,
                  stroke: "black",
                  strokeOpacity: "0.17",
                  strokeWidth: "2.2"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M107.6,${s + 6} C110.6,140 105.6,186 109.6,${y - 2}`,
                  stroke: "white",
                  strokeOpacity: "0.1",
                  strokeWidth: "1"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M99,${s + 30} C97,170 101,205 98,${y - 2}`,
                  stroke: "black",
                  strokeOpacity: "0.1",
                  strokeWidth: "2"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M112,${s + 40} C113,170 111,200 113,${y - 10}`,
                  stroke: "black",
                  strokeOpacity: "0.12",
                  strokeWidth: "1.6"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M84,${s + 50} C86,160 85,200 86,${y - 6}`,
                  stroke: "white",
                  strokeOpacity: "0.2",
                  strokeWidth: "1.4"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M80,${s + 6} C90,${s + 12} 110,${s + 12} 120,${s + 7}`,
                  stroke: "black",
                  strokeOpacity: "0.4",
                  strokeWidth: "6"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M84,${y + 1} C92,${y + 6} 108,${y + 6} 116,${y + 1}`,
                  stroke: "black",
                  strokeOpacity: "0.32",
                  strokeWidth: "6"
                }
              )
            ] }),
            /* @__PURE__ */ a.jsx("rect", { width: ge, height: re, fill: `url(#${e}-sidevol)` }),
            /* @__PURE__ */ a.jsx("rect", { width: ge, height: re, fill: `url(#${e}-drape)` }),
            /* @__PURE__ */ a.jsx(
              "rect",
              {
                width: ge,
                height: re,
                filter: `url(#${e}-grain)`,
                opacity: "0.16",
                style: { mixBlendMode: "multiply" }
              }
            )
          ] }),
          /* @__PURE__ */ a.jsx("path", { d: o, fill: n }),
          /* @__PURE__ */ a.jsxs("g", { clipPath: `url(#${e}-ss-${t})`, children: [
            u && /* @__PURE__ */ a.jsx("rect", { width: ge, height: re, fill: `url(#${e}-knit)` }),
            /* @__PURE__ */ a.jsxs("g", { filter: f, fill: "none", strokeLinecap: "round", children: [
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M91,62 C88,78 90,${s - 14} 91,${s}`,
                  stroke: "black",
                  strokeOpacity: "0.16",
                  strokeWidth: "2.6"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M92.6,62 C89.6,78 91.6,${s - 14} 92.6,${s}`,
                  stroke: "white",
                  strokeOpacity: "0.12",
                  strokeWidth: "1.1"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M109,58 C112,76 110,${s - 14} 109,${s}`,
                  stroke: "black",
                  strokeOpacity: "0.2",
                  strokeWidth: "2.6"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M86,72 C94,80 104,86 115,${s - 10}`,
                  stroke: "black",
                  strokeOpacity: "0.1",
                  strokeWidth: "2.4"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: "M84,53 C92,49 108,49 116,53",
                  stroke: "black",
                  strokeOpacity: "0.24",
                  strokeWidth: "3.6"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M81,${s - 2} C92,${s + 4} 108,${s + 5} 119,${s + 2}`,
                  stroke: "black",
                  strokeOpacity: "0.34",
                  strokeWidth: "3.2"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "path",
                {
                  d: `M85,60 C84,80 85,${s - 20} 85,${s - 4}`,
                  stroke: "white",
                  strokeOpacity: "0.22",
                  strokeWidth: "1.4"
                }
              ),
              /* @__PURE__ */ a.jsx(
                "ellipse",
                {
                  cx: "94",
                  cy: "47.5",
                  rx: "6",
                  ry: "2.4",
                  fill: "white",
                  fillOpacity: "0.22",
                  stroke: "none"
                }
              )
            ] }),
            /* @__PURE__ */ a.jsx("rect", { width: ge, height: re, fill: `url(#${e}-sidevol)` }),
            /* @__PURE__ */ a.jsx("rect", { width: ge, height: re, fill: `url(#${e}-drape)` }),
            /* @__PURE__ */ a.jsx(
              "rect",
              {
                width: ge,
                height: re,
                filter: `url(#${e}-grain)`,
                opacity: "0.16",
                style: { mixBlendMode: "multiply" }
              }
            )
          ] }),
          /* @__PURE__ */ a.jsx(
            "path",
            {
              d: `M82,${s + 1} C92,${s + 6} 108,${s + 7} 118,${s + 4}`,
              fill: "none",
              stroke: Xe(n, 0.35),
              strokeOpacity: "0.45",
              strokeWidth: "0.6",
              strokeDasharray: "1.6 1.4"
            }
          ),
          /* @__PURE__ */ a.jsx(
            "path",
            {
              d: `M86,${y - 3} C92,${y + 1} 109,${y + 1} 115,${y - 3}`,
              fill: "none",
              stroke: Xe(n, 0.35),
              strokeOpacity: "0.4",
              strokeWidth: "0.6",
              strokeDasharray: "1.6 1.4"
            }
          )
        ] }),
        /* @__PURE__ */ a.jsx("ellipse", { cx: "100", cy: "46", rx: "10", ry: "3.2", fill: r }),
        /* @__PURE__ */ a.jsx("ellipse", { cx: "100", cy: "46", rx: "10", ry: "3.2", fill: `url(#${e}-rib)` }),
        /* @__PURE__ */ a.jsx(
          "ellipse",
          {
            cx: "100",
            cy: "46",
            rx: "10",
            ry: "3.2",
            fill: "none",
            stroke: "black",
            strokeOpacity: "0.2",
            strokeWidth: "0.6"
          }
        )
      ]
    }
  );
}
function Ri({
  src: e,
  alt: t,
  full: n
}) {
  return /* @__PURE__ */ a.jsx(
    "img",
    {
      src: e,
      alt: t,
      draggable: !1,
      decoding: "async",
      className: `pointer-events-none absolute inset-x-0 bottom-0 size-auto w-full select-none object-contain object-top ${n ? "top-0 h-full" : "top-[8%] h-[92%]"}`
    }
  );
}
function r1() {
  return {
    x: [],
    vx: [],
    tx: [],
    px: [],
    turn: [],
    vturn: [],
    tturn: [],
    swing: [],
    vswing: [],
    tag: [],
    vtag: [],
    drag: -1,
    grab: 0,
    free: 0,
    last: 0,
    raf: 0
  };
}
function yt(e, t, n = 0.4) {
  const r = Ve(1 - t / Re, 0, 1), l = r * r * (3 - 2 * r);
  return e * Ni * (n + (0.94 - n) * l);
}
function l1({
  items: e,
  eyebrow: t,
  heading: n,
  caption: r,
  action: l,
  autoplay: o = !1,
  interval: i = 2600,
  hanger: s = "wood",
  labels: u = X0,
  onOpenChange: f,
  className: y,
  ...g
}) {
  const v = T.useId().replace(/[^a-zA-Z0-9_-]/g, ""), x = e.length, C = T.useRef(null), E = T.useRef([]), X = T.useRef([]), p = T.useRef([]), c = T.useRef([]), m = T.useRef([]), k = T.useRef([]), _ = T.useRef([]), R = T.useRef([]), $ = T.useRef(r1()), [j, G] = T.useState({ width: 0, h: 300, carousel: !1 }), [I, Ce] = T.useState(null), [ut, S] = T.useState(0), [M, oe] = T.useState(null), [Y, Se] = T.useState(!1), [L, F] = T.useState(o), [Z, b] = T.useState(null), ee = T.useRef(null), be = T.useRef(-1), Me = T.useRef({
    id: -1,
    index: -1,
    x: 0,
    y: 0,
    t: 0,
    moved: !1,
    kind: "",
    swipe: 0,
    lastX: 0,
    lastT: 0,
    v: 0
  }), $t = T.useMemo(
    () => e.map(
      (h) => h.image ? h.sideImage ? 0.3 : 0.4 : Ul[h.kind ?? "tee"].width
    ),
    [e]
  ), U = T.useRef({
    active: null,
    size: j,
    reduced: Y,
    count: x,
    openIndex: null,
    carouselIndex: 0,
    sideWidths: $t
  });
  U.current = {
    ...U.current,
    active: I,
    size: j,
    reduced: Y,
    count: x,
    openIndex: M,
    sideWidths: $t
  };
  const qt = j.carousel ? I ?? U.current.carouselIndex : null;
  T.useEffect(() => {
    const h = window.matchMedia("(prefers-reduced-motion: reduce)"), d = () => Se(h.matches);
    return d(), h.addEventListener("change", d), () => h.removeEventListener("change", d);
  }, []), T.useEffect(() => {
    F(o);
  }, [o]), T.useLayoutEffect(() => {
    const h = C.current;
    if (!h) return;
    const d = (B) => {
      const P = U.current.sideWidths.reduce((D, W) => D + W, 0) / Math.max(1, U.current.sideWidths.length), se = yt(1, Re, P) + To, q = yt(1, 0, P) + To, K = (B - 24) / (x * se + (q - se)), O = K < Q0, A = O ? Math.min(K0, Math.max(220, B * 0.86)) : Math.min(V0, K);
      G(
        (D) => Math.abs(D.width - B) < 0.5 && D.carousel === O && Math.abs(D.h - A) < 0.5 ? D : { width: B, h: Math.round(A), carousel: O }
      );
    };
    d(h.clientWidth);
    const N = new ResizeObserver((B) => {
      const P = B[0];
      P && d(P.contentRect.width);
    });
    return N.observe(h), () => N.disconnect();
  }, [x]);
  const ro = T.useCallback(
    (h, d, N, B) => {
      const P = e.map(
        (K, O) => yt(h, O === B ? 0 : Re, $t[O]) + h * To
      );
      if (N) {
        const K = B ?? 0, O = P.map(() => 0);
        O[K] = d / 2;
        for (let A = K + 1; A < P.length; A++)
          O[A] = (O[A - 1] ?? 0) + ((P[A - 1] ?? 0) + (P[A] ?? 0)) / 2;
        for (let A = K - 1; A >= 0; A--)
          O[A] = (O[A + 1] ?? 0) - ((P[A + 1] ?? 0) + (P[A] ?? 0)) / 2;
        return O;
      }
      const se = P.reduce((K, O) => K + O, 0);
      let q = (d - se) / 2;
      return P.map((K) => {
        const O = q + K / 2;
        return q += K, O;
      });
    },
    [e, $t]
  ), bt = T.useCallback((h) => {
    const d = $.current, { h: N } = U.current.size, B = N * Ni, P = E.current[h];
    if (!P) return;
    const se = d.turn[h] ?? Re, q = d.swing[h] ?? 0;
    P.style.transform = `translate3d(${((d.x[h] ?? 0) - B / 2).toFixed(2)}px,0,0)`;
    const K = X.current[h];
    K && (K.style.transform = `rotate(${q.toFixed(3)}deg)`);
    const O = Ve(1 - se / Re, 0, 1), A = p.current[h], D = c.current[h];
    A && (A.style.transform = `perspective(${nl}px) rotateY(${se.toFixed(2)}deg)`, A.style.opacity = D ? Ve((O - 0.44) / 0.12, 0, 1).toFixed(3) : "1"), D && (D.style.opacity = Ve((0.56 - O) / 0.12, 0, 1).toFixed(3), D.style.transform = `perspective(${nl}px) rotateY(${(Math.min(1, O * 2) * -84).toFixed(2)}deg)`);
    const W = Ve(-(d.vswing[h] ?? 0) * 0.018, -5, 5), V = m.current[h];
    V && V.style.setProperty("--drape", `${W.toFixed(3)}deg`);
    const et = k.current[h];
    et && et.style.setProperty("--shade", (1 - J0(se)).toFixed(3));
    const Pt = _.current[h];
    Pt && (Pt.style.transform = `translate3d(${(B * 0.05).toFixed(1)}px, ${(N * 0.035).toFixed(1)}px, 0) scaleX(${Math.max(0.12, Math.abs(Math.cos(se * Math.PI / 180))).toFixed(3)})`);
    const Qn = R.current[h];
    Qn && (Qn.style.transform = `rotate(${(-12 + (d.tag[h] ?? 0)).toFixed(2)}deg)`);
  }, []), lo = T.useCallback(
    (h) => {
      const d = $.current, N = U.current.count, B = d.last ? Math.min(0.034, (h - d.last) / 1e3) : 1 / 60;
      d.last = h;
      const { h: P, width: se, carousel: q } = U.current.size;
      let K = !1;
      const O = 2, A = B / O;
      for (let D = 0; D < O; D++) {
        for (let W = 0; W < N; W++) {
          const V = d.vx[W] ?? 0;
          if (W !== d.drag) {
            const Kn = h > d.free, Fr = Kn ? 130 : 0, Dr = Kn ? 2 * Math.sqrt(130) * 0.86 : 3.2, yf = -Fr * ((d.x[W] ?? 0) - (d.tx[W] ?? 0)) - Dr * V;
            d.vx[W] = V + yf * A, d.x[W] = (d.x[W] ?? 0) + (d.vx[W] ?? 0) * A;
          }
          const et = ((d.vx[W] ?? 0) - V) / A, Pt = -150 * ((d.turn[W] ?? 0) - (d.tturn[W] ?? 0)) - 2 * Math.sqrt(150) * 0.78 * (d.vturn[W] ?? 0);
          d.vturn[W] = (d.vturn[W] ?? 0) + Pt * A, d.turn[W] = (d.turn[W] ?? 0) + (d.vturn[W] ?? 0) * A;
          const Qn = -24 * (d.swing[W] ?? 0) - 2.1 * (d.vswing[W] ?? 0) - Ve(et, -6e3, 6e3) * 45e-4;
          d.vswing[W] = (d.vswing[W] ?? 0) + Qn * A, d.swing[W] = Ve(
            (d.swing[W] ?? 0) + (d.vswing[W] ?? 0) * A,
            -12,
            12
          );
          const tn = -46 * ((d.tag[W] ?? 0) - (d.swing[W] ?? 0) * 0.6) - 3.4 * (d.vtag[W] ?? 0) - (d.vswing[W] ?? 0) * 0.9;
          d.vtag[W] = (d.vtag[W] ?? 0) + tn * A, d.tag[W] = Ve((d.tag[W] ?? 0) + (d.vtag[W] ?? 0) * A, -30, 30);
        }
        for (let W = 0; W < 2; W++)
          for (let V = 0; V < N - 1; V++) {
            const et = d.x[V] ?? 0, Pt = d.x[V + 1] ?? 0, tn = (yt(P, d.turn[V] ?? Re, U.current.sideWidths[V]) + yt(
              P,
              d.turn[V + 1] ?? Re,
              U.current.sideWidths[V + 1]
            )) / 2 + P * 0.012 - (Pt - et);
            if (tn <= 0) continue;
            V === d.drag ? d.x[V + 1] = Pt + tn : V + 1 === d.drag ? d.x[V] = et - tn : (d.x[V] = et - tn / 2, d.x[V + 1] = Pt + tn / 2);
            const Kn = d.vx[V] ?? 0, Fr = d.vx[V + 1] ?? 0;
            if (Kn > Fr) {
              const Dr = (Kn + Fr) / 2;
              V !== d.drag && (d.vx[V] = Dr), V + 1 !== d.drag && (d.vx[V + 1] = Dr);
            }
          }
        if (!q && N > 0) {
          const W = P * 0.06, V = W + yt(P, d.turn[0] ?? Re, U.current.sideWidths[0]) / 2, et = se - W - yt(
            P,
            d.turn[N - 1] ?? Re,
            U.current.sideWidths[N - 1]
          ) / 2;
          (d.x[0] ?? 0) < V && (d.x[0] = V, d.vx[0] = Math.abs(d.vx[0] ?? 0) * 0.3), (d.x[N - 1] ?? 0) > et && (d.x[N - 1] = et, d.vx[N - 1] = -Math.abs(d.vx[N - 1] ?? 0) * 0.3);
        }
      }
      for (let D = 0; D < N; D++)
        bt(D), (Math.abs(d.vx[D] ?? 0) > 0.4 || h > d.free && Math.abs((d.x[D] ?? 0) - (d.tx[D] ?? 0)) > 0.25 || Math.abs((d.turn[D] ?? 0) - (d.tturn[D] ?? 0)) > 0.05 || Math.abs(d.vturn[D] ?? 0) > 0.05 || Math.abs(d.swing[D] ?? 0) > 0.02 || Math.abs(d.vswing[D] ?? 0) > 0.05 || Math.abs(d.tag[D] ?? 0) > 0.05 || Math.abs(d.vtag[D] ?? 0) > 0.08) && (K = !0);
      if ((d.drag >= 0 || h < d.free) && (K = !0), K) d.raf = requestAnimationFrame(lo);
      else {
        d.raf = 0, d.last = 0;
        for (let D = 0; D < N; D++)
          h > d.free && (d.x[D] = d.tx[D] ?? 0), d.swing[D] = 0, d.vswing[D] = 0, d.tag[D] = 0, d.vtag[D] = 0, bt(D);
      }
    },
    [bt]
  ), en = T.useCallback(() => {
    const h = $.current;
    if (U.current.reduced) {
      for (let d = 0; d < U.current.count; d++)
        h.x[d] = h.tx[d] ?? 0, h.turn[d] = h.tturn[d] ?? Re, h.vx[d] = 0, h.vturn[d] = 0, h.swing[d] = 0, h.vswing[d] = 0, bt(d);
      return;
    }
    h.raf || (h.last = 0, h.raf = requestAnimationFrame(lo));
  }, [bt, lo]), at = T.useCallback(
    (h, d) => {
      const N = $.current;
      U.current.reduced || h < 0 || h >= U.current.count || (N.vswing[h] = (N.vswing[h] ?? 0) + d, en());
    },
    [en]
  );
  T.useLayoutEffect(() => {
    if (!j.width) return;
    const h = $.current, d = j.carousel ? I ?? U.current.carouselIndex : I, N = ro(j.h, j.width, j.carousel, d), B = h.x.length !== x;
    for (let P = 0; P < x; P++)
      h.tx[P] = (N[P] ?? 0) + (j.carousel ? Me.current.swipe : 0), h.tturn[P] = P === d ? 0 : Re, (B || Y) && (h.x[P] = h.tx[P] ?? 0, h.vx[P] = 0, h.px[P] = 0, h.turn[P] = h.tturn[P] ?? Re, h.vturn[P] = 0, h.swing[P] = h.swing[P] ?? 0, h.vswing[P] = h.vswing[P] ?? 0, h.tag[P] = 0, h.vtag[P] = 0);
    if (B) {
      h.x.length = x;
      for (let P = 0; P < x; P++) bt(P);
    }
    en();
  }, [j, I, x, Y, ro, bt, en]);
  const _s = T.useRef(!1);
  T.useEffect(() => {
    if (!j.width || _s.current || Y) return;
    _s.current = !0;
    const h = e.map(
      (d, N) => window.setTimeout(() => at(N, 46 - N * 2.5), 120 + N * 55)
    );
    return () => h.forEach((d) => window.clearTimeout(d));
  }, [j.width, Y, e, at]), T.useEffect(
    () => () => {
      cancelAnimationFrame($.current.raf), $.current.raf = 0;
    },
    []
  ), T.useLayoutEffect(() => {
    var d;
    if (M !== null || Z !== null || ee.current === null)
      return;
    const h = ee.current;
    ee.current = null, (d = E.current[h]) == null || d.focus({ preventScroll: !0 });
  }, [M, Z]);
  const gt = T.useCallback(
    (h) => {
      Ce((d) => d === h ? d : (h !== null && (at(h - 1, -30), at(h + 1, 30)), d !== null && d !== h && (at(d - 1, 14), at(d + 1, -14)), h !== null && (U.current.carouselIndex = h), h));
    },
    [at]
  ), Nt = T.useCallback(() => F(!1), []);
  T.useEffect(() => {
    if (!L || Y || M !== null || x === 0 || !j.width)
      return;
    let d = window.setTimeout(
      function N() {
        const B = U.current.active;
        gt(B === null ? 0 : (B + 1) % U.current.count), d = window.setTimeout(N, i);
      },
      I === null ? 1100 : i
    );
    return () => window.clearTimeout(d);
  }, [
    L,
    Y,
    M,
    x,
    i,
    j.width,
    gt,
    I
  ]);
  const cf = T.useCallback(
    (h) => {
      Nt(), Ce(h), oe(h), f == null || f(h);
    },
    [f, Nt]
  ), $s = T.useCallback(() => {
    oe(null), f == null || f(null);
  }, [f]);
  function Ns(h, d) {
    const N = C.current;
    if (!N) return null;
    const B = N.getBoundingClientRect(), P = h - B.left, se = d - B.top, { h: q } = U.current.size;
    if (se < 0 || se > q + 46) return null;
    const K = $.current;
    let O = null, A = 1 / 0;
    for (let D = 0; D < U.current.count; D++) {
      const W = yt(q, K.turn[D] ?? Re, U.current.sideWidths[D]) / 2 + 4, V = Math.abs(P - (K.x[D] ?? 0));
      V < W && V < A && (O = D, A = V);
    }
    return O;
  }
  const ff = (h) => {
    const d = Me.current, N = $.current, B = C.current;
    if (d.id === h.pointerId && B) {
      const q = h.clientX - d.x, K = performance.now();
      if (!d.moved && Math.abs(q) > 6 && Math.abs(q) > Math.abs(h.clientY - d.y) && (d.moved = !0, Nt(), B.isConnected && B.setPointerCapture(h.pointerId), !U.current.size.carousel && d.index >= 0 && (N.drag = d.index, N.grab = h.clientX - B.getBoundingClientRect().left - (N.x[d.index] ?? 0))), d.moved) {
        const O = (h.clientX - d.lastX) / Math.max(1, K - d.lastT);
        if (d.v = d.v * 0.6 + O * 0.4, d.lastX = h.clientX, d.lastT = K, N.drag >= 0) {
          const A = h.clientX - B.getBoundingClientRect().left - N.grab;
          N.vx[N.drag] = d.v * 1e3, N.x[N.drag] = A, N.free = K + 900, en();
        } else if (U.current.size.carousel) {
          d.swipe = q;
          const A = ro(
            U.current.size.h,
            U.current.size.width,
            !0,
            U.current.active ?? U.current.carouselIndex
          );
          for (let D = 0; D < U.current.count; D++)
            N.tx[D] = (A[D] ?? 0) + q;
          en();
        }
      }
      return;
    }
    if (h.pointerType !== "mouse" || U.current.size.carousel || U.current.openIndex !== null)
      return;
    const P = Ns(h.clientX, h.clientY), se = U.current.active;
    if (se !== null && P !== se) {
      const q = B == null ? void 0 : B.getBoundingClientRect();
      if ((q ? Math.abs(h.clientX - q.left - (N.x[se] ?? 0)) < yt(U.current.size.h, 0) / 2 + 14 : !1) && (P === null || Math.abs(h.clientY - ((q == null ? void 0 : q.top) ?? 0)) < U.current.size.h + 40))
        return;
    }
    P !== null && (Nt(), gt(P));
  }, df = (h) => {
    if (h.button !== 0) return;
    const d = Ns(h.clientX, h.clientY), N = performance.now();
    be.current = -1, Me.current = {
      id: h.pointerId,
      index: d ?? -1,
      x: h.clientX,
      y: h.clientY,
      t: N,
      moved: !1,
      kind: h.pointerType,
      swipe: 0,
      lastX: h.clientX,
      lastT: N,
      v: 0
    };
  }, Ps = (h, d) => {
    const N = Me.current;
    if (N.id !== h.pointerId) return;
    const B = $.current, P = C.current;
    if (P != null && P.hasPointerCapture(h.pointerId) && P.releasePointerCapture(h.pointerId), Me.current = { ...N, id: -1 }, B.drag >= 0) {
      B.drag = -1, B.free = performance.now() + 700, en();
      return;
    }
    if (N.moved && U.current.size.carousel) {
      const q = h.clientX - N.x, K = U.current.active ?? U.current.carouselIndex, O = Math.abs(q) > 40 || Math.abs(N.v) > 0.45 ? q < 0 ? 1 : -1 : 0;
      Me.current.swipe = 0, gt(Ve(K + O, 0, U.current.count - 1));
      for (let A = 0; A < U.current.count; A++)
        at(A, Ve(-N.v * 22, -30, 30));
      return;
    }
    if (d || N.moved || N.index < 0) return;
    Nt(), N.kind !== "mouse" && U.current.active !== N.index ? gt(N.index) : be.current = N.index;
  }, pf = (h) => {
    var P;
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(h.key)) return;
    h.preventDefault(), Nt();
    const N = I ?? ut, B = h.key === "Home" ? 0 : h.key === "End" ? x - 1 : Ve(N + (h.key === "ArrowRight" ? 1 : -1), 0, x - 1);
    S(B), gt(B), (P = E.current[B]) == null || P.focus({ preventScroll: !0 });
  }, hf = T.useCallback(
    () => {
      var h;
      return M === null ? null : ((h = p.current[M]) == null ? void 0 : h.getBoundingClientRect()) ?? null;
    },
    [M]
  ), mf = T.useCallback(
    (h) => b(h ? M : null),
    [M]
  ), gf = T.useCallback(() => {
    M !== null && (ee.current = M, $s(), at(M, (M % 2 ? 1 : -1) * 44));
  }, [M, $s, at]), ct = I === null ? null : e[I], vt = j.h, zs = vt * Ni, oo = Math.round(vt * 0.07) + 10, io = Math.max(3, Math.round(H0 / re * vt * 10) / 10), vf = x ? Math.max(
    ...e.map(
      (h) => h.image ? re : Ul[h.kind ?? "tee"].hem + 8
    )
  ) / re : 1;
  return /* @__PURE__ */ a.jsxs(
    "section",
    {
      ...g,
      "data-slot": "clothing-rail-hero",
      "data-mode": j.carousel ? "carousel" : "rail",
      "data-active": I ?? "",
      "aria-roledescription": "clothing rail",
      className: `relative isolate w-full overflow-hidden bg-background text-foreground ${y ?? ""}`,
      children: [
        /* @__PURE__ */ a.jsx(q0, { uid: v }),
        /* @__PURE__ */ a.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "pointer-events-none absolute inset-0 -z-10",
            style: {
              background: "radial-gradient(120% 70% at 18% 0%, color-mix(in oklab, var(--color-foreground) 7%, transparent), transparent 62%), linear-gradient(to bottom, transparent 55%, color-mix(in oklab, var(--color-foreground) 5%, transparent))"
            }
          }
        ),
        (t || n) && /* @__PURE__ */ a.jsxs("header", { className: "relative z-10 flex flex-col items-center gap-2 px-6 pt-8 text-center", children: [
          t && /* @__PURE__ */ a.jsx("p", { className: "text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground", children: t }),
          n && /* @__PURE__ */ a.jsx("h2", { className: "text-balance text-2xl font-medium tracking-tight sm:text-3xl", children: n })
        ] }),
        /* @__PURE__ */ a.jsxs(
          "div",
          {
            ref: C,
            "data-stage": !0,
            role: "group",
            "aria-label": n ?? "Clothing rail",
            className: "relative mt-5 w-full touch-pan-y select-none",
            style: {
              height: Math.round(oo + vt * vf + vt * 0.05 + 12),
              overflowX: "clip"
            },
            onPointerMove: ff,
            onPointerDown: df,
            onPointerUp: (h) => Ps(h, !1),
            onPointerCancel: (h) => Ps(h, !0),
            onPointerLeave: (h) => {
              var d;
              h.pointerType === "mouse" && Me.current.id < 0 && !j.carousel && !((d = document.activeElement) != null && d.matches("[data-garment]:focus-visible")) && gt(null);
            },
            onKeyDown: pf,
            children: [
              /* @__PURE__ */ a.jsxs(
                "div",
                {
                  "aria-hidden": "true",
                  "data-rail": !0,
                  className: "pointer-events-none absolute inset-x-0 z-0",
                  style: { top: oo - io, height: io * 2 },
                  children: [
                    /* @__PURE__ */ a.jsx(
                      "div",
                      {
                        className: "absolute inset-x-0 h-3 rounded-full bg-foreground/10 blur-[5px]",
                        style: { top: io * 2 + 1 }
                      }
                    ),
                    /* @__PURE__ */ a.jsx(
                      "div",
                      {
                        className: "absolute inset-0 rounded-full",
                        style: {
                          background: "linear-gradient(to bottom, color-mix(in oklab, var(--color-muted-foreground) 35%, white) 0%, white 18%, color-mix(in oklab, var(--color-muted-foreground) 70%, white) 38%, var(--color-muted-foreground) 62%, color-mix(in oklab, var(--color-muted-foreground) 55%, black) 100%)",
                          boxShadow: "0 1px 0 color-mix(in oklab, var(--color-foreground) 18%, transparent)"
                        }
                      }
                    ),
                    /* @__PURE__ */ a.jsx(
                      "div",
                      {
                        className: "absolute inset-0 rounded-full opacity-40 mix-blend-overlay",
                        style: {
                          background: "repeating-linear-gradient(90deg, transparent 0 2px, color-mix(in oklab, white 40%, transparent) 2px 3px, transparent 3px 7px)"
                        }
                      }
                    ),
                    [0, 1].map((h) => /* @__PURE__ */ a.jsxs(
                      "div",
                      {
                        className: "absolute top-1/2 h-7 w-4 -translate-y-1/2 rounded-[3px]",
                        style: {
                          [h ? "right" : "left"]: 6,
                          background: "linear-gradient(to right, color-mix(in oklab, var(--color-muted-foreground) 60%, white), var(--color-muted-foreground) 55%, color-mix(in oklab, var(--color-muted-foreground) 60%, black))",
                          boxShadow: "0 3px 6px color-mix(in oklab, var(--color-foreground) 18%, transparent)"
                        },
                        children: [
                          /* @__PURE__ */ a.jsx("span", { className: "absolute left-1/2 top-1 size-1 -translate-x-1/2 rounded-full bg-foreground/35" }),
                          /* @__PURE__ */ a.jsx("span", { className: "absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-foreground/35" })
                        ]
                      },
                      h
                    ))
                  ]
                }
              ),
              e.map((h, d) => {
                const N = h.kind ?? "tee", B = h.color ?? "var(--color-muted-foreground)", P = h.trim ?? Xe(B, -0.12), se = I === d, q = h.image ? `url("${h.image}")` : Oo(N, "front"), K = s === "none" ? "inset-0" : "inset-x-0 bottom-0 top-[8%]";
                return /* @__PURE__ */ a.jsx(
                  "button",
                  {
                    ref: (O) => {
                      E.current[d] = O;
                    },
                    type: "button",
                    "data-garment": d,
                    "data-front": se || void 0,
                    tabIndex: d === (I ?? ut) ? 0 : -1,
                    "aria-label": h.name,
                    "aria-describedby": `${v}-caption`,
                    "aria-pressed": se,
                    className: "absolute left-0 cursor-pointer rounded-xl outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                    style: {
                      top: oo - Pi / re * vt,
                      width: zs,
                      height: vt,
                      zIndex: se ? 30 : 10 + d,
                      visibility: Z === d ? "hidden" : void 0,
                      transform: `translate3d(${(($.current.x[d] ?? 0) - zs / 2).toFixed(2)}px,0,0)`
                    },
                    onFocus: () => {
                      S(d), Me.current.id < 0 && (Nt(), gt(d));
                    },
                    onClick: (O) => {
                      const A = be.current;
                      be.current = -1, (O.detail === 0 || A === d) && cf(d);
                    },
                    children: /* @__PURE__ */ a.jsxs(
                      "span",
                      {
                        ref: (O) => {
                          X.current[d] = O;
                        },
                        className: "absolute inset-0",
                        style: { transformOrigin: `50% ${Pi / re * 100}%` },
                        children: [
                          /* @__PURE__ */ a.jsx(
                            "span",
                            {
                              "aria-hidden": "true",
                              className: "pointer-events-none absolute inset-0",
                              style: {
                                filter: `blur(${Math.max(3, vt * 0.022).toFixed(1)}px)`
                              },
                              children: /* @__PURE__ */ a.jsx(
                                "span",
                                {
                                  ref: (O) => {
                                    _.current[d] = O;
                                  },
                                  className: `absolute block bg-black opacity-[0.16] dark:opacity-60 ${h.image ? K : "inset-0"}`,
                                  style: {
                                    WebkitMask: `${q} top center / contain no-repeat`,
                                    mask: `${q} top center / contain no-repeat`
                                  }
                                }
                              )
                            }
                          ),
                          (h.sideImage || !h.image) && /* @__PURE__ */ a.jsxs(
                            "span",
                            {
                              ref: (O) => {
                                c.current[d] = O;
                              },
                              "data-face": "side",
                              className: "absolute inset-0",
                              style: {
                                transform: `perspective(${nl}px) rotateY(0deg)`
                              },
                              children: [
                                /* @__PURE__ */ a.jsx(t1, { uid: v, material: s }),
                                h.sideImage ? /* @__PURE__ */ a.jsx(
                                  Ri,
                                  {
                                    src: h.sideImage,
                                    alt: "",
                                    full: s === "none"
                                  }
                                ) : /* @__PURE__ */ a.jsx(
                                  n1,
                                  {
                                    uid: v,
                                    kind: N,
                                    color: B,
                                    trim: P
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ a.jsx(
                            "span",
                            {
                              ref: (O) => {
                                p.current[d] = O;
                              },
                              "data-turn": !0,
                              className: "absolute inset-0 rounded-lg [transform-style:preserve-3d]",
                              style: {
                                transform: `perspective(${nl}px) rotateY(${Re}deg)`,
                                opacity: h.image && !h.sideImage ? 1 : 0
                              },
                              children: ["front", "back"].map((O) => /* @__PURE__ */ a.jsxs(
                                "span",
                                {
                                  "data-face": O,
                                  className: "absolute inset-0 [backface-visibility:hidden]",
                                  style: {
                                    transform: O === "back" ? "rotateY(180deg)" : void 0,
                                    "--garment-color": B,
                                    "--garment-under": Xe(B, -0.42)
                                  },
                                  children: [
                                    /* @__PURE__ */ a.jsx(
                                      uf,
                                      {
                                        uid: v,
                                        side: O,
                                        kind: h.image ? null : N,
                                        material: s
                                      }
                                    ),
                                    /* @__PURE__ */ a.jsxs(
                                      "span",
                                      {
                                        ref: O === "front" ? (A) => {
                                          m.current[d] = A;
                                        } : void 0,
                                        "data-drape": !0,
                                        className: "absolute inset-0 origin-top [transform:skewX(var(--drape,0deg))]",
                                        style: O === "back" ? {
                                          transform: "skewX(calc(var(--drape, 0deg) * -1))"
                                        } : void 0,
                                        children: [
                                          h.image ? /* @__PURE__ */ a.jsx(
                                            Ri,
                                            {
                                              src: (O === "back" ? h.backImage : void 0) ?? h.image,
                                              alt: "",
                                              full: s === "none"
                                            }
                                          ) : /* @__PURE__ */ a.jsx(
                                            af,
                                            {
                                              uid: v,
                                              kind: N,
                                              side: O,
                                              color: B,
                                              trim: P
                                            }
                                          ),
                                          /* @__PURE__ */ a.jsx(
                                            "span",
                                            {
                                              ref: O === "front" ? (A) => {
                                                k.current[d] = A;
                                              } : void 0,
                                              className: `pointer-events-none absolute bg-black ${h.image ? K : "inset-0"}`,
                                              style: {
                                                opacity: "var(--shade, 0.2)",
                                                WebkitMask: `${h.image ? `url("${(O === "back" ? h.backImage : void 0) ?? h.image}")` : Oo(N, O)} top center / contain no-repeat`,
                                                mask: `${h.image ? `url("${(O === "back" ? h.backImage : void 0) ?? h.image}")` : Oo(N, O)} top center / contain no-repeat`
                                              }
                                            }
                                          )
                                        ]
                                      }
                                    )
                                  ]
                                },
                                O
                              ))
                            }
                          ),
                          h.tag && /* @__PURE__ */ a.jsxs(
                            "span",
                            {
                              ref: (O) => {
                                R.current[d] = O;
                              },
                              "aria-hidden": "true",
                              className: "pointer-events-none absolute left-1/2 origin-top",
                              style: {
                                top: 32 / re * vt,
                                transform: "rotate(-12deg)"
                              },
                              children: [
                                /* @__PURE__ */ a.jsx("span", { className: "block h-[14px] w-px translate-x-[3px] bg-foreground/35" }),
                                /* @__PURE__ */ a.jsxs("span", { className: "block -translate-x-1/2 translate-x-[3px] whitespace-nowrap rounded-[3px] border border-foreground/10 bg-card px-1.5 pb-1 pt-2 text-[9px] font-semibold leading-none tracking-wide text-card-foreground shadow-[0_2px_6px_color-mix(in_oklab,var(--color-foreground)_18%,transparent)]", children: [
                                  /* @__PURE__ */ a.jsx("span", { className: "absolute left-1/2 top-[3px] size-[3px] -translate-x-1/2 rounded-full bg-foreground/30" }),
                                  h.tag
                                ] })
                              ]
                            }
                          )
                        ]
                      }
                    )
                  },
                  h.id
                );
              })
            ]
          }
        ),
        j.carousel && x > 1 && /* @__PURE__ */ a.jsx(
          "div",
          {
            className: "relative z-10 mt-1 flex justify-center gap-1.5",
            role: "group",
            "aria-label": u.show,
            children: e.map((h, d) => /* @__PURE__ */ a.jsx(
              "button",
              {
                type: "button",
                "aria-label": `${u.show} ${h.name}`,
                "aria-current": qt === d,
                onClick: () => {
                  Nt(), gt(d);
                },
                className: `rail-page-dot h-1.5 rounded-full outline-none transition-[width,background-color] duration-300 focus-visible:ring-2 focus-visible:ring-ring ${qt === d ? "w-6 bg-foreground" : "w-1.5 bg-foreground/25 hover:bg-foreground/45"}`
              },
              h.id
            ))
          }
        ),
        /* @__PURE__ */ a.jsxs("div", { className: "relative z-10 flex flex-col items-center gap-4 px-6 pb-8 pt-4 text-center", children: [
          /* @__PURE__ */ a.jsxs(
            "div",
            {
              id: `${v}-caption`,
              "aria-live": "polite",
              className: "min-h-[3.25rem]",
              children: [
                /* @__PURE__ */ a.jsx(
                  "p",
                  {
                    className: "animate-in fade-in text-sm font-medium [animation-duration:300ms] motion-reduce:animate-none",
                    children: ct ? ct.name : r
                  },
                  (ct == null ? void 0 : ct.id) ?? "caption"
                ),
                (ct == null ? void 0 : ct.description) && /* @__PURE__ */ a.jsx(
                  "p",
                  {
                    className: "mx-auto mt-1 max-w-[42ch] text-[13px] leading-relaxed text-muted-foreground",
                    children: ct.description
                  },
                  `${ct.id}-d`
                )
              ]
            }
          ),
          l
        ] }),
        M !== null && e[M] && /* @__PURE__ */ a.jsx(
          o1,
          {
            uid: v,
            item: e[M],
            index: M,
            total: x,
            hanger: s,
            labels: u,
            reduced: Y,
            source: hf,
            onLift: mf,
            onClose: gf
          }
        )
      ]
    }
  );
}
function o1({
  uid: e,
  item: t,
  index: n,
  total: r,
  hanger: l,
  labels: o,
  reduced: i,
  source: s,
  onLift: u,
  onClose: f
}) {
  const y = T.useRef(null), g = T.useRef(null), v = T.useRef(null), x = T.useRef(null), [C, E] = T.useState("front"), [X, p] = T.useState(!1), c = T.useRef({
    value: 0,
    target: 0,
    velocity: 0,
    raf: 0,
    last: 0,
    dragging: !1,
    startX: 0,
    startAngle: 0
  }), m = T.useRef(!1), k = t.kind ?? "tee", _ = t.color ?? "var(--color-muted-foreground)", R = t.trim ?? Xe(_, -0.12), $ = `${e}-detail-title`, j = T.useCallback(() => {
    const S = c.current, M = v.current, oe = (Y) => {
      const Se = S.last ? Math.min(0.034, (Y - S.last) / 1e3) : 0.016666666666666666;
      S.last = Y;
      const L = -90 * (S.value - S.target) - 2 * Math.sqrt(90) * 0.82 * S.velocity;
      if (S.velocity += L * Se, S.value += S.velocity * Se, M && (M.style.transform = `rotateY(${S.value.toFixed(2)}deg)`), Math.abs(S.value - S.target) < 0.05 && Math.abs(S.velocity) < 0.05) {
        S.value = S.target, M && (M.style.transform = `rotateY(${S.value}deg)`), S.raf = 0, S.last = 0;
        return;
      }
      S.raf = requestAnimationFrame(oe);
    };
    if (i) {
      S.value = S.target, M && (M.style.transform = `rotateY(${S.value}deg)`);
      return;
    }
    S.raf || (S.raf = requestAnimationFrame(oe));
  }, [i]), G = T.useCallback(
    (S) => {
      const M = c.current, oe = Math.round(M.value / 360) * 360;
      M.target = oe + (S === "back" ? 180 : 0), Math.abs(M.target - M.value) > 180 && (M.target -= 360 * Math.sign(M.target - M.value)), E(S), j();
    },
    [j]
  );
  T.useLayoutEffect(() => {
    var L;
    const S = g.current, M = s();
    (L = x.current) == null || L.focus({ preventScroll: !0 });
    const oe = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let Y = null;
    if (S && M && !i && M.width > 0) {
      const F = S.getBoundingClientRect(), Z = M.height / F.height, b = M.left + M.width / 2 - (F.left + F.width / 2), ee = M.top - F.top, be = Math.min(90, Math.abs(ee) * 0.25 + 30);
      u(!0), Y = S.animate(
        [
          { transform: `translate(${b}px, ${ee}px) scale(${Z})` },
          {
            transform: `translate(${b * 0.4}px, ${ee * 0.4 - be}px) scale(${(Z + 1) / 2 * 1.03}) rotate(${b > 0 ? -2.5 : 2.5}deg)`,
            offset: 0.5
          },
          { transform: "none" }
        ],
        { duration: 680, easing: "cubic-bezier(.22,.85,.3,1)" }
      );
    }
    const Se = requestAnimationFrame(() => p(!0));
    return () => {
      cancelAnimationFrame(Se), Y == null || Y.cancel(), document.body.style.overflow = oe, cancelAnimationFrame(c.current.raf), u(!1);
    };
  }, [s, i, u]);
  const I = T.useCallback(() => {
    if (m.current) return;
    m.current = !0, p(!1);
    const S = g.current, M = s();
    if (!S || !M || i || M.width === 0) {
      f();
      return;
    }
    const oe = S.getBoundingClientRect(), Y = M.height / oe.height, Se = M.left + M.width / 2 - (oe.left + oe.width / 2), L = M.top - oe.top, F = S.animate(
      [
        { transform: (v.current, "none") },
        {
          transform: `translate(${Se * 0.6}px, ${L * 0.6 - 30}px) scale(${(Y + 1) / 2})`,
          offset: 0.55
        },
        { transform: `translate(${Se}px, ${L}px) scale(${Y})` }
      ],
      { duration: 560, easing: "cubic-bezier(.45,0,.55,1)", fill: "forwards" }
    );
    F.onfinish = () => f();
  }, [s, i, f]);
  T.useEffect(() => {
    const S = (M) => {
      const oe = y.current;
      if (!(!oe || oe.contains(M.target))) {
        if (M.key === "Escape")
          M.preventDefault(), I();
        else if (M.key === "ArrowLeft" || M.key === "ArrowRight")
          G(C === "front" ? "back" : "front");
        else if (M.key === "Tab") {
          const Y = oe.querySelector("button");
          Y && (M.preventDefault(), Y.focus());
        }
      }
    };
    return document.addEventListener("keydown", S), () => document.removeEventListener("keydown", S);
  }, [I, G, C]);
  const Ce = (S) => {
    var Se;
    if (S.key === "Escape") {
      S.preventDefault(), I();
      return;
    }
    if (S.key === "ArrowLeft" || S.key === "ArrowRight") {
      G(C === "front" ? "back" : "front");
      return;
    }
    if (S.key !== "Tab") return;
    const M = [
      ...((Se = y.current) == null ? void 0 : Se.querySelectorAll("button")) ?? []
    ].filter((L) => !L.disabled), oe = M[0], Y = M.at(-1);
    !oe || !Y || (S.shiftKey && document.activeElement === oe ? (S.preventDefault(), Y.focus()) : !S.shiftKey && document.activeElement === Y && (S.preventDefault(), oe.focus()));
  }, ut = /* @__PURE__ */ a.jsxs(
    "div",
    {
      ref: g,
      className: "relative mx-auto aspect-[200/310] h-[min(62vh,560px)] max-h-full origin-top",
      children: [
        /* @__PURE__ */ a.jsx(
          "div",
          {
            "aria-hidden": "true",
            className: "absolute left-1/2 top-[-40vh] h-[40vh] w-[3px] -translate-x-1/2 rounded-full",
            style: {
              background: "linear-gradient(to right, color-mix(in oklab, var(--color-muted-foreground) 50%, white), var(--color-muted-foreground), color-mix(in oklab, var(--color-muted-foreground) 50%, black))",
              top: `calc(-40vh + ${Pi / re * 100}%)`
            }
          }
        ),
        /* @__PURE__ */ a.jsx(
          "div",
          {
            className: "absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing",
            style: { perspective: "1400px" },
            onPointerDown: (S) => {
              const M = c.current;
              M.dragging = !0, M.startX = S.clientX, M.startAngle = M.value, cancelAnimationFrame(M.raf), M.raf = 0, M.last = 0, S.currentTarget.setPointerCapture(S.pointerId);
            },
            onPointerMove: (S) => {
              const M = c.current;
              M.dragging && (M.value = Ve(
                M.startAngle + (S.clientX - M.startX) * 0.45,
                M.startAngle - 220,
                M.startAngle + 220
              ), v.current && (v.current.style.transform = `rotateY(${M.value.toFixed(2)}deg)`));
            },
            onPointerUp: () => {
              const S = c.current;
              if (!S.dragging) return;
              S.dragging = !1;
              const M = (S.value % 360 + 360) % 360;
              G(M > 90 && M < 270 ? "back" : "front");
            },
            onPointerCancel: () => {
              c.current.dragging = !1, G(C);
            },
            children: /* @__PURE__ */ a.jsx(
              "div",
              {
                ref: v,
                className: "absolute inset-0 [transform-style:preserve-3d]",
                children: ["front", "back"].map((S) => /* @__PURE__ */ a.jsxs(
                  "div",
                  {
                    className: "absolute inset-0 [backface-visibility:hidden]",
                    style: {
                      transform: S === "back" ? "rotateY(180deg)" : void 0,
                      "--garment-color": _,
                      "--garment-under": Xe(_, -0.42)
                    },
                    children: [
                      /* @__PURE__ */ a.jsx(
                        uf,
                        {
                          uid: e,
                          side: S,
                          kind: t.image ? null : k,
                          material: l
                        }
                      ),
                      t.image ? /* @__PURE__ */ a.jsx(
                        Ri,
                        {
                          src: (S === "back" ? t.backImage : void 0) ?? t.image,
                          alt: S === "front" ? t.name : "",
                          full: l === "none"
                        }
                      ) : /* @__PURE__ */ a.jsx(
                        af,
                        {
                          uid: e,
                          kind: k,
                          side: S,
                          color: _,
                          trim: R
                        }
                      )
                    ]
                  },
                  S
                ))
              }
            )
          }
        )
      ]
    }
  );
  return rf.createPortal(
    /* @__PURE__ */ a.jsx("div", { className: "rail-widget dark", children: /* @__PURE__ */ a.jsxs(
      "div",
      {
        ref: y,
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": $,
        className: "rail-detail fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-6 text-foreground",
        onKeyDown: Ce,
        children: [
          /* @__PURE__ */ a.jsx(
            "div",
            {
              "aria-hidden": "true",
              className: `absolute inset-0 bg-background/90 backdrop-blur-xl transition-opacity duration-300 motion-reduce:transition-none ${X ? "opacity-100" : "opacity-0"}`,
              onClick: I
            }
          ),
          /* @__PURE__ */ a.jsxs(
            "button",
            {
              ref: x,
              type: "button",
              onClick: I,
              className: `absolute right-5 top-5 z-10 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground outline-none transition-[opacity,color] duration-300 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none ${X ? "opacity-100" : "opacity-0"}`,
              children: [
                o.close,
                /* @__PURE__ */ a.jsx(
                  "svg",
                  {
                    "aria-hidden": "true",
                    viewBox: "0 0 16 16",
                    className: "size-3.5",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    children: /* @__PURE__ */ a.jsx("path", { d: "M3 3l10 10M13 3L3 13" })
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ a.jsxs("div", { className: "relative grid w-full max-w-5xl items-center gap-10 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]", children: [
            ut,
            /* @__PURE__ */ a.jsxs(
              "div",
              {
                className: `flex flex-col gap-4 text-center transition-[opacity,transform] delay-150 duration-500 motion-reduce:transition-none md:text-left ${X ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`,
                children: [
                  /* @__PURE__ */ a.jsxs("p", { className: "font-mono text-[11px] tracking-[0.2em] text-muted-foreground", children: [
                    String(n + 1).padStart(2, "0"),
                    " /",
                    " ",
                    String(r).padStart(2, "0")
                  ] }),
                  /* @__PURE__ */ a.jsx(
                    "h3",
                    {
                      id: $,
                      className: "text-2xl font-medium tracking-tight sm:text-3xl",
                      children: t.name
                    }
                  ),
                  t.description && /* @__PURE__ */ a.jsx("p", { className: "text-sm leading-relaxed text-muted-foreground", children: t.description }),
                  t.details && t.details.length > 0 && /* @__PURE__ */ a.jsx("ul", { className: "flex flex-wrap justify-center gap-2 md:justify-start", children: t.details.map((S) => /* @__PURE__ */ a.jsx(
                    "li",
                    {
                      className: "rounded-full border border-border px-3 py-1 text-xs text-muted-foreground",
                      children: S
                    },
                    S
                  )) }),
                  /* @__PURE__ */ a.jsx(
                    "div",
                    {
                      role: "group",
                      "aria-label": `${o.front} / ${o.back}`,
                      className: "mt-2 inline-flex justify-center gap-6 md:justify-start",
                      children: ["front", "back"].map((S) => /* @__PURE__ */ a.jsxs(
                        "button",
                        {
                          type: "button",
                          "aria-pressed": C === S,
                          onClick: () => G(S),
                          className: `relative pb-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring ${C === S ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`,
                          children: [
                            S === "front" ? o.front : o.back,
                            /* @__PURE__ */ a.jsx(
                              "span",
                              {
                                "aria-hidden": "true",
                                className: `absolute inset-x-0 bottom-0 h-px origin-left bg-foreground transition-transform duration-300 motion-reduce:transition-none ${C === S ? "scale-x-100" : "scale-x-0"}`
                              }
                            )
                          ]
                        },
                        S
                      ))
                    }
                  )
                ]
              }
            )
          ] })
        ]
      }
    ) }),
    document.body
  );
}
const i1 = [
  {
    id: "bone-tee",
    name: "Heavyweight tee · Bone",
    kind: "tee",
    color: "#EFEBE2",
    tag: "$48",
    description: "240 gsm organic cotton with a tonal embroidery on the chest.",
    details: ["240 gsm", "Regular fit", "Tonal embroidery"],
    image: "assets/rail/garment-01-front.webp",
    backImage: "assets/rail/garment-01-back.webp",
    sideImage: "assets/rail/garment-01-side.webp"
  },
  {
    id: "cc-graphic",
    name: "Graphic tee · Ink",
    kind: "tee",
    color: "#101214",
    tag: "$52",
    description: "Black tee with a contrasting wordmark printed front and back.",
    details: ["240 gsm", "Regular fit", "Screen print"],
    image: "assets/rail/garment-02-front.webp",
    backImage: "assets/rail/garment-02-back.webp",
    sideImage: "assets/rail/garment-02-side.webp"
  },
  {
    id: "oxford-sky",
    name: "Oxford shirt · Sky",
    kind: "shirt",
    color: "#A3D3EB",
    tag: "$74",
    description: "Pale sky oxford with a button-down collar and a subtle embroidery.",
    details: ["Oxford cotton", "Button-down collar", "Chest pocket"],
    image: "assets/rail/garment-03-front.webp",
    backImage: "assets/rail/garment-03-back.webp",
    sideImage: "assets/rail/garment-03-side.webp"
  },
  {
    id: "cardigan-olive",
    name: "Knit cardigan · Olive",
    kind: "knit",
    color: "#758151",
    tag: "$96",
    description: "Chunky olive wool cardigan with wooden buttons and ribbed trims.",
    details: ["Lambswool", "Wooden buttons", "V-neck"],
    image: "assets/rail/garment-04-front.webp",
    backImage: "assets/rail/garment-04-back.webp",
    sideImage: "assets/rail/garment-04-side.webp"
  },
  {
    id: "hoodie-heather",
    name: "Hoodie · Heather",
    kind: "hoodie",
    color: "#A0A5AB",
    tag: "$88",
    description: "Heather fleece hoodie with a tonal wordmark across the chest.",
    details: ["400 gsm fleece", "Kangaroo pocket", "Chest print"],
    image: "assets/rail/garment-05-front.webp",
    backImage: "assets/rail/garment-05-back.webp",
    sideImage: "assets/rail/garment-05-side.webp"
  },
  {
    id: "sweat-lilac",
    name: "Crewneck sweatshirt · Lilac",
    kind: "knit",
    color: "#CCB2E0",
    tag: "$78",
    description: "Muted lilac fleece crewneck with a raised puff print.",
    details: ["400 gsm fleece", "Ribbed trims", "Puff print"],
    image: "assets/rail/garment-06-front.webp",
    backImage: "assets/rail/garment-06-back.webp",
    sideImage: "assets/rail/garment-06-side.webp"
  },
  {
    id: "polo-forest",
    name: "Piqué polo · Forest",
    kind: "tee",
    color: "#185B37",
    tag: "$62",
    description: "Forest piqué polo with a bone embroidery on the chest.",
    details: ["Piqué knit", "Two-button placket", "Embroidered"],
    image: "assets/rail/garment-07-front.webp",
    backImage: "assets/rail/garment-07-back.webp",
    sideImage: "assets/rail/garment-07-side.webp"
  },
  {
    id: "henley-brick",
    name: "Henley · Brick",
    kind: "knit",
    color: "#B05139",
    tag: "$56",
    description: "Dusty brick henley with a three-button placket, worn in from day one.",
    details: ["Slub cotton", "Three buttons", "Long sleeve"],
    image: "assets/rail/garment-08-front.webp",
    backImage: "assets/rail/garment-08-back.webp",
    sideImage: "assets/rail/garment-08-side.webp"
  },
  {
    id: "breton",
    name: "Breton long sleeve",
    kind: "knit",
    color: "#E4DFD3",
    tag: "$58",
    description: "Classic ink-and-bone Breton stripe with a boat neck.",
    details: ["220 gsm", "Boat neck", "Long sleeve"],
    image: "assets/rail/garment-09-front.webp",
    backImage: "assets/rail/garment-09-back.webp",
    sideImage: "assets/rail/garment-09-side.webp"
  },
  {
    id: "oversized-ochre",
    name: "Oversized tee · Ochre",
    kind: "tee",
    color: "#DE9C31",
    tag: "$52",
    description: "Boxy ochre tee with a small chest mark and a large back print.",
    details: ["Oversized", "Dropped shoulder", "Back print"],
    image: "assets/rail/garment-10-front.webp",
    backImage: "assets/rail/garment-10-back.webp",
    sideImage: "assets/rail/garment-10-side.webp"
  }
], Fo = document.getElementById("product-rail-root");
if (Fo) {
  const e = () => lf(Fo).render(
    /* @__PURE__ */ a.jsx("div", { className: "rail-widget dark", children: /* @__PURE__ */ a.jsx(
      l1,
      {
        items: i1,
        hanger: "none",
        autoplay: !1,
        "aria-label": "Interactive capsule collection",
        caption: "Brush to browse. Choose a piece to take a closer look.",
        action: /* @__PURE__ */ a.jsxs("a", { className: "rail-shop-link", href: "#products", children: [
          "Explore the collection ",
          /* @__PURE__ */ a.jsx("span", { "aria-hidden": "true", children: "↗" })
        ] })
      }
    ) })
  );
  if ("IntersectionObserver" in window) {
    const t = new IntersectionObserver(
      (n) => {
        n.some((r) => r.isIntersecting) && (t.disconnect(), e());
      },
      { rootMargin: "350px" }
    );
    t.observe(Fo);
  } else e();
}
