var Nu = { exports: {} }, yi = {}, Ou = { exports: {} }, N = {};
var ar = Symbol.for("react.element"), gg = Symbol.for("react.portal"), yg = Symbol.for("react.fragment"), vg = Symbol.for("react.strict_mode"), wg = Symbol.for("react.profiler"), Sg = Symbol.for("react.provider"), xg = Symbol.for("react.context"), kg = Symbol.for("react.forward_ref"), Tg = Symbol.for("react.suspense"), Pg = Symbol.for("react.memo"), Eg = Symbol.for("react.lazy"), Fu = Symbol.iterator;
function Cg(e) {
  return e === null || typeof e != "object" ? null : (e = Fu && e[Fu] || e["@@iterator"], typeof e == "function" ? e : null);
}
var Iu = { isMounted: function() {
  return false;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, zu = Object.assign, ju = {};
function xn(e, t, n) {
  this.props = e, this.context = t, this.refs = ju, this.updater = n || Iu;
}
xn.prototype.isReactComponent = {}, xn.prototype.setState = function(e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, t, "setState");
}, xn.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Bu() {
}
Bu.prototype = xn.prototype;
function oo(e, t, n) {
  this.props = e, this.context = t, this.refs = ju, this.updater = n || Iu;
}
var lo = oo.prototype = new Bu();
lo.constructor = oo, zu(lo, xn.prototype), lo.isPureReactComponent = true;
var Uu = Array.isArray, $u = Object.prototype.hasOwnProperty, ao = { current: null }, Wu = { key: true, ref: true, __self: true, __source: true };
function Hu(e, t, n) {
  var r, i = {}, s = null, o = null;
  if (t != null) for (r in t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (s = "" + t.key), t) $u.call(t, r) && !Wu.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) i.children = n;
  else if (1 < l) {
    for (var a = Array(l), u = 0; u < l; u++) a[u] = arguments[u + 2];
    i.children = a;
  }
  if (e && e.defaultProps) for (r in l = e.defaultProps, l) i[r] === void 0 && (i[r] = l[r]);
  return { $$typeof: ar, type: e, key: s, ref: o, props: i, _owner: ao.current };
}
function Ag(e, t) {
  return { $$typeof: ar, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function uo(e) {
  return typeof e == "object" && e !== null && e.$$typeof === ar;
}
function Mg(e) {
  var t = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(n) {
    return t[n];
  });
}
var Ku = /\/+/g;
function co(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? Mg("" + e.key) : t.toString(36);
}
function vi(e, t, n, r, i) {
  var s = typeof e;
  (s === "undefined" || s === "boolean") && (e = null);
  var o = false;
  if (e === null) o = true;
  else switch (s) {
    case "string":
    case "number":
      o = true;
      break;
    case "object":
      switch (e.$$typeof) {
        case ar:
        case gg:
          o = true;
      }
  }
  if (o) return o = e, i = i(o), e = r === "" ? "." + co(o, 0) : r, Uu(i) ? (n = "", e != null && (n = e.replace(Ku, "$&/") + "/"), vi(i, t, n, "", function(u) {
    return u;
  })) : i != null && (uo(i) && (i = Ag(i, n + (!i.key || o && o.key === i.key ? "" : ("" + i.key).replace(Ku, "$&/") + "/") + e)), t.push(i)), 1;
  if (o = 0, r = r === "" ? "." : r + ":", Uu(e)) for (var l = 0; l < e.length; l++) {
    s = e[l];
    var a = r + co(s, l);
    o += vi(s, t, n, a, i);
  }
  else if (a = Cg(e), typeof a == "function") for (e = a.call(e), l = 0; !(s = e.next()).done; ) s = s.value, a = r + co(s, l++), o += vi(s, t, n, a, i);
  else if (s === "object") throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
  return o;
}
function wi(e, t, n) {
  if (e == null) return e;
  var r = [], i = 0;
  return vi(e, r, "", "", function(s) {
    return t.call(n, s, i++);
  }), r;
}
function Dg(e) {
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
var ge = { current: null }, Si = { transition: null }, Lg = { ReactCurrentDispatcher: ge, ReactCurrentBatchConfig: Si, ReactCurrentOwner: ao };
function Gu() {
  throw Error("act(...) is not supported in production builds of React.");
}
N.Children = { map: wi, forEach: function(e, t, n) {
  wi(e, function() {
    t.apply(this, arguments);
  }, n);
}, count: function(e) {
  var t = 0;
  return wi(e, function() {
    t++;
  }), t;
}, toArray: function(e) {
  return wi(e, function(t) {
    return t;
  }) || [];
}, only: function(e) {
  if (!uo(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} }, N.Component = xn, N.Fragment = yg, N.Profiler = wg, N.PureComponent = oo, N.StrictMode = vg, N.Suspense = Tg, N.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Lg, N.act = Gu, N.cloneElement = function(e, t, n) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var r = zu({}, e.props), i = e.key, s = e.ref, o = e._owner;
  if (t != null) {
    if (t.ref !== void 0 && (s = t.ref, o = ao.current), t.key !== void 0 && (i = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
    for (a in t) $u.call(t, a) && !Wu.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a]);
  }
  var a = arguments.length - 2;
  if (a === 1) r.children = n;
  else if (1 < a) {
    l = Array(a);
    for (var u = 0; u < a; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: ar, type: e.type, key: i, ref: s, props: r, _owner: o };
}, N.createContext = function(e) {
  return e = { $$typeof: xg, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: Sg, _context: e }, e.Consumer = e;
}, N.createElement = Hu, N.createFactory = function(e) {
  var t = Hu.bind(null, e);
  return t.type = e, t;
}, N.createRef = function() {
  return { current: null };
}, N.forwardRef = function(e) {
  return { $$typeof: kg, render: e };
}, N.isValidElement = uo, N.lazy = function(e) {
  return { $$typeof: Eg, _payload: { _status: -1, _result: e }, _init: Dg };
}, N.memo = function(e, t) {
  return { $$typeof: Pg, type: e, compare: t === void 0 ? null : t };
}, N.startTransition = function(e) {
  var t = Si.transition;
  Si.transition = {};
  try {
    e();
  } finally {
    Si.transition = t;
  }
}, N.unstable_act = Gu, N.useCallback = function(e, t) {
  return ge.current.useCallback(e, t);
}, N.useContext = function(e) {
  return ge.current.useContext(e);
}, N.useDebugValue = function() {
}, N.useDeferredValue = function(e) {
  return ge.current.useDeferredValue(e);
}, N.useEffect = function(e, t) {
  return ge.current.useEffect(e, t);
}, N.useId = function() {
  return ge.current.useId();
}, N.useImperativeHandle = function(e, t, n) {
  return ge.current.useImperativeHandle(e, t, n);
}, N.useInsertionEffect = function(e, t) {
  return ge.current.useInsertionEffect(e, t);
}, N.useLayoutEffect = function(e, t) {
  return ge.current.useLayoutEffect(e, t);
}, N.useMemo = function(e, t) {
  return ge.current.useMemo(e, t);
}, N.useReducer = function(e, t, n) {
  return ge.current.useReducer(e, t, n);
}, N.useRef = function(e) {
  return ge.current.useRef(e);
}, N.useState = function(e) {
  return ge.current.useState(e);
}, N.useSyncExternalStore = function(e, t, n) {
  return ge.current.useSyncExternalStore(e, t, n);
}, N.useTransition = function() {
  return ge.current.useTransition();
}, N.version = "18.3.1", Ou.exports = N;
var A = Ou.exports;
var Vg = A, Rg = Symbol.for("react.element"), _g = Symbol.for("react.fragment"), Ng = Object.prototype.hasOwnProperty, Og = Vg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, Fg = { key: true, ref: true, __self: true, __source: true };
function Qu(e, t, n) {
  var r, i = {}, s = null, o = null;
  n !== void 0 && (s = "" + n), t.key !== void 0 && (s = "" + t.key), t.ref !== void 0 && (o = t.ref);
  for (r in t) Ng.call(t, r) && !Fg.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in t = e.defaultProps, t) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: Rg, type: e, key: s, ref: o, props: i, _owner: Og.current };
}
yi.Fragment = _g, yi.jsx = Qu, yi.jsxs = Qu, Nu.exports = yi;
var He = Nu.exports, Yu = { exports: {} }, Ce = {}, Xu = { exports: {} }, Zu = {};
(function(e) {
  function t(E, R) {
    var _ = E.length;
    E.push(R);
    e: for (; 0 < _; ) {
      var W = _ - 1 >>> 1, J = E[W];
      if (0 < i(J, R)) E[W] = R, E[_] = J, _ = W;
      else break e;
    }
  }
  function n(E) {
    return E.length === 0 ? null : E[0];
  }
  function r(E) {
    if (E.length === 0) return null;
    var R = E[0], _ = E.pop();
    if (_ !== R) {
      E[0] = _;
      e: for (var W = 0, J = E.length, Xt = J >>> 1; W < Xt; ) {
        var et = 2 * (W + 1) - 1, dt = E[et], Oe = et + 1, ht = E[Oe];
        if (0 > i(dt, _)) Oe < J && 0 > i(ht, dt) ? (E[W] = ht, E[Oe] = _, W = Oe) : (E[W] = dt, E[et] = _, W = et);
        else if (Oe < J && 0 > i(ht, _)) E[W] = ht, E[Oe] = _, W = Oe;
        else break e;
      }
    }
    return R;
  }
  function i(E, R) {
    var _ = E.sortIndex - R.sortIndex;
    return _ !== 0 ? _ : E.id - R.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var s = performance;
    e.unstable_now = function() {
      return s.now();
    };
  } else {
    var o = Date, l = o.now();
    e.unstable_now = function() {
      return o.now() - l;
    };
  }
  var a = [], u = [], c = 1, f = null, d = 3, g = false, y = false, v = false, x = typeof setTimeout == "function" ? setTimeout : null, p = typeof clearTimeout == "function" ? clearTimeout : null, h = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function m(E) {
    for (var R = n(u); R !== null; ) {
      if (R.callback === null) r(u);
      else if (R.startTime <= E) r(u), R.sortIndex = R.expirationTime, t(a, R);
      else break;
      R = n(u);
    }
  }
  function w(E) {
    if (v = false, m(E), !y) if (n(a) !== null) y = true, Sn(S);
    else {
      var R = n(u);
      R !== null && j(w, R.startTime - E);
    }
  }
  function S(E, R) {
    y = false, v && (v = false, p(T), T = -1), g = true;
    var _ = d;
    try {
      for (m(R), f = n(a); f !== null && (!(f.expirationTime > R) || E && !z()); ) {
        var W = f.callback;
        if (typeof W == "function") {
          f.callback = null, d = f.priorityLevel;
          var J = W(f.expirationTime <= R);
          R = e.unstable_now(), typeof J == "function" ? f.callback = J : f === n(a) && r(a), m(R);
        } else r(a);
        f = n(a);
      }
      if (f !== null) var Xt = true;
      else {
        var et = n(u);
        et !== null && j(w, et.startTime - R), Xt = false;
      }
      return Xt;
    } finally {
      f = null, d = _, g = false;
    }
  }
  var k = false, C = null, T = -1, D = 5, L = -1;
  function z() {
    return !(e.unstable_now() - L < D);
  }
  function _e() {
    if (C !== null) {
      var E = e.unstable_now();
      L = E;
      var R = true;
      try {
        R = C(true, E);
      } finally {
        R ? Ne() : (k = false, C = null);
      }
    } else k = false;
  }
  var Ne;
  if (typeof h == "function") Ne = function() {
    h(_e);
  };
  else if (typeof MessageChannel < "u") {
    var wn = new MessageChannel(), so = wn.port2;
    wn.port1.onmessage = _e, Ne = function() {
      so.postMessage(null);
    };
  } else Ne = function() {
    x(_e, 0);
  };
  function Sn(E) {
    C = E, k || (k = true, Ne());
  }
  function j(E, R) {
    T = x(function() {
      E(e.unstable_now());
    }, R);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(E) {
    E.callback = null;
  }, e.unstable_continueExecution = function() {
    y || g || (y = true, Sn(S));
  }, e.unstable_forceFrameRate = function(E) {
    0 > E || 125 < E ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : D = 0 < E ? Math.floor(1e3 / E) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return d;
  }, e.unstable_getFirstCallbackNode = function() {
    return n(a);
  }, e.unstable_next = function(E) {
    switch (d) {
      case 1:
      case 2:
      case 3:
        var R = 3;
        break;
      default:
        R = d;
    }
    var _ = d;
    d = R;
    try {
      return E();
    } finally {
      d = _;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(E, R) {
    switch (E) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        E = 3;
    }
    var _ = d;
    d = E;
    try {
      return R();
    } finally {
      d = _;
    }
  }, e.unstable_scheduleCallback = function(E, R, _) {
    var W = e.unstable_now();
    switch (typeof _ == "object" && _ !== null ? (_ = _.delay, _ = typeof _ == "number" && 0 < _ ? W + _ : W) : _ = W, E) {
      case 1:
        var J = -1;
        break;
      case 2:
        J = 250;
        break;
      case 5:
        J = 1073741823;
        break;
      case 4:
        J = 1e4;
        break;
      default:
        J = 5e3;
    }
    return J = _ + J, E = { id: c++, callback: R, priorityLevel: E, startTime: _, expirationTime: J, sortIndex: -1 }, _ > W ? (E.sortIndex = _, t(u, E), n(a) === null && E === n(u) && (v ? (p(T), T = -1) : v = true, j(w, _ - W))) : (E.sortIndex = J, t(a, E), y || g || (y = true, Sn(S))), E;
  }, e.unstable_shouldYield = z, e.unstable_wrapCallback = function(E) {
    var R = d;
    return function() {
      var _ = d;
      d = R;
      try {
        return E.apply(this, arguments);
      } finally {
        d = _;
      }
    };
  };
})(Zu), Xu.exports = Zu;
var Ig = Xu.exports;
var zg = A, Ae = Ig;
function P(e) {
  for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
  return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var qu = /* @__PURE__ */ new Set(), ur = {};
function Zt(e, t) {
  kn(e, t), kn(e + "Capture", t);
}
function kn(e, t) {
  for (ur[e] = t, e = 0; e < t.length; e++) qu.add(t[e]);
}
var pt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), fo = Object.prototype.hasOwnProperty, jg = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, Ju = {}, bu = {};
function Bg(e) {
  return fo.call(bu, e) ? true : fo.call(Ju, e) ? false : jg.test(e) ? bu[e] = true : (Ju[e] = true, false);
}
function Ug(e, t, n, r) {
  if (n !== null && n.type === 0) return false;
  switch (typeof t) {
    case "function":
    case "symbol":
      return true;
    case "boolean":
      return r ? false : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return false;
  }
}
function $g(e, t, n, r) {
  if (t === null || typeof t > "u" || Ug(e, t, n, r)) return true;
  if (r) return false;
  if (n !== null) switch (n.type) {
    case 3:
      return !t;
    case 4:
      return t === false;
    case 5:
      return isNaN(t);
    case 6:
      return isNaN(t) || 1 > t;
  }
  return false;
}
function ye(e, t, n, r, i, s, o) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = i, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = s, this.removeEmptyString = o;
}
var le = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  le[e] = new ye(e, 0, false, e, null, false, false);
}), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var t = e[0];
  le[t] = new ye(t, 1, false, e[1], null, false, false);
}), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  le[e] = new ye(e, 2, false, e.toLowerCase(), null, false, false);
}), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  le[e] = new ye(e, 2, false, e, null, false, false);
}), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  le[e] = new ye(e, 3, false, e.toLowerCase(), null, false, false);
}), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
  le[e] = new ye(e, 3, true, e, null, false, false);
}), ["capture", "download"].forEach(function(e) {
  le[e] = new ye(e, 4, false, e, null, false, false);
}), ["cols", "rows", "size", "span"].forEach(function(e) {
  le[e] = new ye(e, 6, false, e, null, false, false);
}), ["rowSpan", "start"].forEach(function(e) {
  le[e] = new ye(e, 5, false, e.toLowerCase(), null, false, false);
});
var ho = /[\-:]([a-z])/g;
function po(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var t = e.replace(ho, po);
  le[t] = new ye(t, 1, false, e, null, false, false);
}), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var t = e.replace(ho, po);
  le[t] = new ye(t, 1, false, e, "http://www.w3.org/1999/xlink", false, false);
}), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var t = e.replace(ho, po);
  le[t] = new ye(t, 1, false, e, "http://www.w3.org/XML/1998/namespace", false, false);
}), ["tabIndex", "crossOrigin"].forEach(function(e) {
  le[e] = new ye(e, 1, false, e.toLowerCase(), null, false, false);
}), le.xlinkHref = new ye("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false), ["src", "href", "action", "formAction"].forEach(function(e) {
  le[e] = new ye(e, 1, false, e.toLowerCase(), null, true, true);
});
function mo(e, t, n, r) {
  var i = le.hasOwnProperty(t) ? le[t] : null;
  (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && ($g(t, n, i, r) && (n = null), r || i === null ? Bg(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? false : "" : n : (t = i.attributeName, r = i.attributeNamespace, n === null ? e.removeAttribute(t) : (i = i.type, n = i === 3 || i === 4 && n === true ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var mt = zg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, xi = Symbol.for("react.element"), Tn = Symbol.for("react.portal"), Pn = Symbol.for("react.fragment"), go = Symbol.for("react.strict_mode"), yo = Symbol.for("react.profiler"), ec = Symbol.for("react.provider"), tc = Symbol.for("react.context"), vo = Symbol.for("react.forward_ref"), wo = Symbol.for("react.suspense"), So = Symbol.for("react.suspense_list"), xo = Symbol.for("react.memo"), Pt = Symbol.for("react.lazy"), nc = Symbol.for("react.offscreen"), rc = Symbol.iterator;
function cr(e) {
  return e === null || typeof e != "object" ? null : (e = rc && e[rc] || e["@@iterator"], typeof e == "function" ? e : null);
}
var G = Object.assign, ko;
function fr(e) {
  if (ko === void 0) try {
    throw Error();
  } catch (n) {
    var t = n.stack.trim().match(/\n( *(at )?)/);
    ko = t && t[1] || "";
  }
  return `
` + ko + e;
}
var To = false;
function Po(e, t) {
  if (!e || To) return "";
  To = true;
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
      } catch (u) {
        var r = u;
      }
      Reflect.construct(e, [], t);
    } else {
      try {
        t.call();
      } catch (u) {
        r = u;
      }
      e.call(t.prototype);
    }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (var i = u.stack.split(`
`), s = r.stack.split(`
`), o = i.length - 1, l = s.length - 1; 1 <= o && 0 <= l && i[o] !== s[l]; ) l--;
      for (; 1 <= o && 0 <= l; o--, l--) if (i[o] !== s[l]) {
        if (o !== 1 || l !== 1) do
          if (o--, l--, 0 > l || i[o] !== s[l]) {
            var a = `
` + i[o].replace(" at new ", " at ");
            return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)), a;
          }
        while (1 <= o && 0 <= l);
        break;
      }
    }
  } finally {
    To = false, Error.prepareStackTrace = n;
  }
  return (e = e ? e.displayName || e.name : "") ? fr(e) : "";
}
function Wg(e) {
  switch (e.tag) {
    case 5:
      return fr(e.type);
    case 16:
      return fr("Lazy");
    case 13:
      return fr("Suspense");
    case 19:
      return fr("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Po(e.type, false), e;
    case 11:
      return e = Po(e.type.render, false), e;
    case 1:
      return e = Po(e.type, true), e;
    default:
      return "";
  }
}
function Eo(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Pn:
      return "Fragment";
    case Tn:
      return "Portal";
    case yo:
      return "Profiler";
    case go:
      return "StrictMode";
    case wo:
      return "Suspense";
    case So:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case tc:
      return (e.displayName || "Context") + ".Consumer";
    case ec:
      return (e._context.displayName || "Context") + ".Provider";
    case vo:
      var t = e.render;
      return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case xo:
      return t = e.displayName || null, t !== null ? t : Eo(e.type) || "Memo";
    case Pt:
      t = e._payload, e = e._init;
      try {
        return Eo(e(t));
      } catch {
      }
  }
  return null;
}
function Hg(e) {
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
      return Eo(t);
    case 8:
      return t === go ? "StrictMode" : "Mode";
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
function Et(e) {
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
function ic(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function Kg(e) {
  var t = ic(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
  if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
    var i = n.get, s = n.set;
    return Object.defineProperty(e, t, { configurable: true, get: function() {
      return i.call(this);
    }, set: function(o) {
      r = "" + o, s.call(this, o);
    } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
      return r;
    }, setValue: function(o) {
      r = "" + o;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[t];
    } };
  }
}
function ki(e) {
  e._valueTracker || (e._valueTracker = Kg(e));
}
function sc(e) {
  if (!e) return false;
  var t = e._valueTracker;
  if (!t) return true;
  var n = t.getValue(), r = "";
  return e && (r = ic(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), true) : false;
}
function Ti(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Co(e, t) {
  var n = t.checked;
  return G({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
}
function oc(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
  n = Et(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
}
function lc(e, t) {
  t = t.checked, t != null && mo(e, "checked", t, false);
}
function Ao(e, t) {
  lc(e, t);
  var n = Et(t.value), r = t.type;
  if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  t.hasOwnProperty("value") ? Mo(e, t.type, n) : t.hasOwnProperty("defaultValue") && Mo(e, t.type, Et(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
}
function ac(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
    t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
  }
  n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
}
function Mo(e, t, n) {
  (t !== "number" || Ti(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var dr = Array.isArray;
function En(e, t, n, r) {
  if (e = e.options, t) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = true;
    for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = true);
  } else {
    for (n = "" + Et(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = true, r && (e[i].defaultSelected = true);
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = true);
  }
}
function Do(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(P(91));
  return G({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function uc(e, t) {
  var n = t.value;
  if (n == null) {
    if (n = t.children, t = t.defaultValue, n != null) {
      if (t != null) throw Error(P(92));
      if (dr(n)) {
        if (1 < n.length) throw Error(P(93));
        n = n[0];
      }
      t = n;
    }
    t == null && (t = ""), n = t;
  }
  e._wrapperState = { initialValue: Et(n) };
}
function cc(e, t) {
  var n = Et(t.value), r = Et(t.defaultValue);
  n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
}
function fc(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function dc(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Lo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? dc(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var Pi, hc = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(t, n, r, i);
    });
  } : e;
}(function(e, t) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
  else {
    for (Pi = Pi || document.createElement("div"), Pi.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Pi.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; t.firstChild; ) e.appendChild(t.firstChild);
  }
});
function hr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var pr = { animationIterationCount: true, aspectRatio: true, borderImageOutset: true, borderImageSlice: true, borderImageWidth: true, boxFlex: true, boxFlexGroup: true, boxOrdinalGroup: true, columnCount: true, columns: true, flex: true, flexGrow: true, flexPositive: true, flexShrink: true, flexNegative: true, flexOrder: true, gridArea: true, gridRow: true, gridRowEnd: true, gridRowSpan: true, gridRowStart: true, gridColumn: true, gridColumnEnd: true, gridColumnSpan: true, gridColumnStart: true, fontWeight: true, lineClamp: true, lineHeight: true, opacity: true, order: true, orphans: true, tabSize: true, widows: true, zIndex: true, zoom: true, fillOpacity: true, floodOpacity: true, stopOpacity: true, strokeDasharray: true, strokeDashoffset: true, strokeMiterlimit: true, strokeOpacity: true, strokeWidth: true }, Gg = ["Webkit", "ms", "Moz", "O"];
Object.keys(pr).forEach(function(e) {
  Gg.forEach(function(t) {
    t = t + e.charAt(0).toUpperCase() + e.substring(1), pr[t] = pr[e];
  });
});
function pc(e, t, n) {
  return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || pr.hasOwnProperty(e) && pr[e] ? ("" + t).trim() : t + "px";
}
function mc(e, t) {
  e = e.style;
  for (var n in t) if (t.hasOwnProperty(n)) {
    var r = n.indexOf("--") === 0, i = pc(n, t[n], r);
    n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : e[n] = i;
  }
}
var Qg = G({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
function Vo(e, t) {
  if (t) {
    if (Qg[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(P(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(P(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(P(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(P(62));
  }
}
function Ro(e, t) {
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
      return false;
    default:
      return true;
  }
}
var _o = null;
function No(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var Oo = null, Cn = null, An = null;
function gc(e) {
  if (e = Fr(e)) {
    if (typeof Oo != "function") throw Error(P(280));
    var t = e.stateNode;
    t && (t = Qi(t), Oo(e.stateNode, e.type, t));
  }
}
function yc(e) {
  Cn ? An ? An.push(e) : An = [e] : Cn = e;
}
function vc() {
  if (Cn) {
    var e = Cn, t = An;
    if (An = Cn = null, gc(e), t) for (e = 0; e < t.length; e++) gc(t[e]);
  }
}
function wc(e, t) {
  return e(t);
}
function Sc() {
}
var Fo = false;
function xc(e, t, n) {
  if (Fo) return e(t, n);
  Fo = true;
  try {
    return wc(e, t, n);
  } finally {
    Fo = false, (Cn !== null || An !== null) && (Sc(), vc());
  }
}
function mr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Qi(n);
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
      e = false;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(P(231, t, typeof n));
  return n;
}
var Io = false;
if (pt) try {
  var gr = {};
  Object.defineProperty(gr, "passive", { get: function() {
    Io = true;
  } }), window.addEventListener("test", gr, gr), window.removeEventListener("test", gr, gr);
} catch {
  Io = false;
}
function Yg(e, t, n, r, i, s, o, l, a) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (c) {
    this.onError(c);
  }
}
var yr = false, Ei = null, Ci = false, zo = null, Xg = { onError: function(e) {
  yr = true, Ei = e;
} };
function Zg(e, t, n, r, i, s, o, l, a) {
  yr = false, Ei = null, Yg.apply(Xg, arguments);
}
function qg(e, t, n, r, i, s, o, l, a) {
  if (Zg.apply(this, arguments), yr) {
    if (yr) {
      var u = Ei;
      yr = false, Ei = null;
    } else throw Error(P(198));
    Ci || (Ci = true, zo = u);
  }
}
function qt(e) {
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
function kc(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
  }
  return null;
}
function Tc(e) {
  if (qt(e) !== e) throw Error(P(188));
}
function Jg(e) {
  var t = e.alternate;
  if (!t) {
    if (t = qt(e), t === null) throw Error(P(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var i = n.return;
    if (i === null) break;
    var s = i.alternate;
    if (s === null) {
      if (r = i.return, r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === s.child) {
      for (s = i.child; s; ) {
        if (s === n) return Tc(i), e;
        if (s === r) return Tc(i), t;
        s = s.sibling;
      }
      throw Error(P(188));
    }
    if (n.return !== r.return) n = i, r = s;
    else {
      for (var o = false, l = i.child; l; ) {
        if (l === n) {
          o = true, n = i, r = s;
          break;
        }
        if (l === r) {
          o = true, r = i, n = s;
          break;
        }
        l = l.sibling;
      }
      if (!o) {
        for (l = s.child; l; ) {
          if (l === n) {
            o = true, n = s, r = i;
            break;
          }
          if (l === r) {
            o = true, r = s, n = i;
            break;
          }
          l = l.sibling;
        }
        if (!o) throw Error(P(189));
      }
    }
    if (n.alternate !== r) throw Error(P(190));
  }
  if (n.tag !== 3) throw Error(P(188));
  return n.stateNode.current === n ? e : t;
}
function Pc(e) {
  return e = Jg(e), e !== null ? Ec(e) : null;
}
function Ec(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Ec(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Cc = Ae.unstable_scheduleCallback, Ac = Ae.unstable_cancelCallback, bg = Ae.unstable_shouldYield, ey = Ae.unstable_requestPaint, b = Ae.unstable_now, ty = Ae.unstable_getCurrentPriorityLevel, jo = Ae.unstable_ImmediatePriority, Mc = Ae.unstable_UserBlockingPriority, Ai = Ae.unstable_NormalPriority, ny = Ae.unstable_LowPriority, Dc = Ae.unstable_IdlePriority, Mi = null, tt = null;
function ry(e) {
  if (tt && typeof tt.onCommitFiberRoot == "function") try {
    tt.onCommitFiberRoot(Mi, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var Ke = Math.clz32 ? Math.clz32 : oy, iy = Math.log, sy = Math.LN2;
function oy(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (iy(e) / sy | 0) | 0;
}
var Di = 64, Li = 4194304;
function vr(e) {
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
function Vi(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0, i = e.suspendedLanes, s = e.pingedLanes, o = n & 268435455;
  if (o !== 0) {
    var l = o & ~i;
    l !== 0 ? r = vr(l) : (s &= o, s !== 0 && (r = vr(s)));
  } else o = n & ~i, o !== 0 ? r = vr(o) : s !== 0 && (r = vr(s));
  if (r === 0) return 0;
  if (t !== 0 && t !== r && !(t & i) && (i = r & -r, s = t & -t, i >= s || i === 16 && (s & 4194240) !== 0)) return t;
  if (r & 4 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - Ke(t), i = 1 << n, r |= e[n], t &= ~i;
  return r;
}
function ly(e, t) {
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
function ay(e, t) {
  for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, s = e.pendingLanes; 0 < s; ) {
    var o = 31 - Ke(s), l = 1 << o, a = i[o];
    a === -1 ? (!(l & n) || l & r) && (i[o] = ly(l, t)) : a <= t && (e.expiredLanes |= l), s &= ~l;
  }
}
function Bo(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function Lc() {
  var e = Di;
  return Di <<= 1, !(Di & 4194240) && (Di = 64), e;
}
function Uo(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function wr(e, t, n) {
  e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - Ke(t), e[t] = n;
}
function uy(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var i = 31 - Ke(n), s = 1 << i;
    t[i] = 0, r[i] = -1, e[i] = -1, n &= ~s;
  }
}
function $o(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n; ) {
    var r = 31 - Ke(n), i = 1 << r;
    i & t | e[r] & t && (e[r] |= t), n &= ~i;
  }
}
var I = 0;
function Vc(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Rc, Wo, _c, Nc, Oc, Ho = false, Ri = [], Ct = null, At = null, Mt = null, Sr = /* @__PURE__ */ new Map(), xr = /* @__PURE__ */ new Map(), Dt = [], cy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Fc(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Ct = null;
      break;
    case "dragenter":
    case "dragleave":
      At = null;
      break;
    case "mouseover":
    case "mouseout":
      Mt = null;
      break;
    case "pointerover":
    case "pointerout":
      Sr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      xr.delete(t.pointerId);
  }
}
function kr(e, t, n, r, i, s) {
  return e === null || e.nativeEvent !== s ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: s, targetContainers: [i] }, t !== null && (t = Fr(t), t !== null && Wo(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
}
function fy(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return Ct = kr(Ct, e, t, n, r, i), true;
    case "dragenter":
      return At = kr(At, e, t, n, r, i), true;
    case "mouseover":
      return Mt = kr(Mt, e, t, n, r, i), true;
    case "pointerover":
      var s = i.pointerId;
      return Sr.set(s, kr(Sr.get(s) || null, e, t, n, r, i)), true;
    case "gotpointercapture":
      return s = i.pointerId, xr.set(s, kr(xr.get(s) || null, e, t, n, r, i)), true;
  }
  return false;
}
function Ic(e) {
  var t = Jt(e.target);
  if (t !== null) {
    var n = qt(t);
    if (n !== null) {
      if (t = n.tag, t === 13) {
        if (t = kc(n), t !== null) {
          e.blockedOn = t, Oc(e.priority, function() {
            _c(n);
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
function _i(e) {
  if (e.blockedOn !== null) return false;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Go(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      _o = r, n.target.dispatchEvent(r), _o = null;
    } else return t = Fr(n), t !== null && Wo(t), e.blockedOn = n, false;
    t.shift();
  }
  return true;
}
function zc(e, t, n) {
  _i(e) && n.delete(t);
}
function dy() {
  Ho = false, Ct !== null && _i(Ct) && (Ct = null), At !== null && _i(At) && (At = null), Mt !== null && _i(Mt) && (Mt = null), Sr.forEach(zc), xr.forEach(zc);
}
function Tr(e, t) {
  e.blockedOn === t && (e.blockedOn = null, Ho || (Ho = true, Ae.unstable_scheduleCallback(Ae.unstable_NormalPriority, dy)));
}
function Pr(e) {
  function t(i) {
    return Tr(i, e);
  }
  if (0 < Ri.length) {
    Tr(Ri[0], e);
    for (var n = 1; n < Ri.length; n++) {
      var r = Ri[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (Ct !== null && Tr(Ct, e), At !== null && Tr(At, e), Mt !== null && Tr(Mt, e), Sr.forEach(t), xr.forEach(t), n = 0; n < Dt.length; n++) r = Dt[n], r.blockedOn === e && (r.blockedOn = null);
  for (; 0 < Dt.length && (n = Dt[0], n.blockedOn === null); ) Ic(n), n.blockedOn === null && Dt.shift();
}
var Mn = mt.ReactCurrentBatchConfig, Ni = true;
function hy(e, t, n, r) {
  var i = I, s = Mn.transition;
  Mn.transition = null;
  try {
    I = 1, Ko(e, t, n, r);
  } finally {
    I = i, Mn.transition = s;
  }
}
function py(e, t, n, r) {
  var i = I, s = Mn.transition;
  Mn.transition = null;
  try {
    I = 4, Ko(e, t, n, r);
  } finally {
    I = i, Mn.transition = s;
  }
}
function Ko(e, t, n, r) {
  if (Ni) {
    var i = Go(e, t, n, r);
    if (i === null) ul(e, t, r, Oi, n), Fc(e, r);
    else if (fy(i, e, t, n, r)) r.stopPropagation();
    else if (Fc(e, r), t & 4 && -1 < cy.indexOf(e)) {
      for (; i !== null; ) {
        var s = Fr(i);
        if (s !== null && Rc(s), s = Go(e, t, n, r), s === null && ul(e, t, r, Oi, n), s === i) break;
        i = s;
      }
      i !== null && r.stopPropagation();
    } else ul(e, t, r, null, n);
  }
}
var Oi = null;
function Go(e, t, n, r) {
  if (Oi = null, e = No(r), e = Jt(e), e !== null) if (t = qt(e), t === null) e = null;
  else if (n = t.tag, n === 13) {
    if (e = kc(t), e !== null) return e;
    e = null;
  } else if (n === 3) {
    if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
    e = null;
  } else t !== e && (e = null);
  return Oi = e, null;
}
function jc(e) {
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
      switch (ty()) {
        case jo:
          return 1;
        case Mc:
          return 4;
        case Ai:
        case ny:
          return 16;
        case Dc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Lt = null, Qo = null, Fi = null;
function Bc() {
  if (Fi) return Fi;
  var e, t = Qo, n = t.length, r, i = "value" in Lt ? Lt.value : Lt.textContent, s = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++) ;
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === i[s - r]; r++) ;
  return Fi = i.slice(e, 1 < r ? 1 - r : void 0);
}
function Ii(e) {
  var t = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function zi() {
  return true;
}
function Uc() {
  return false;
}
function Me(e) {
  function t(n, r, i, s, o) {
    this._reactName = n, this._targetInst = i, this.type = r, this.nativeEvent = s, this.target = o, this.currentTarget = null;
    for (var l in e) e.hasOwnProperty(l) && (n = e[l], this[l] = n ? n(s) : s[l]);
    return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === false) ? zi : Uc, this.isPropagationStopped = Uc, this;
  }
  return G(t.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var n = this.nativeEvent;
    n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = false), this.isDefaultPrevented = zi);
  }, stopPropagation: function() {
    var n = this.nativeEvent;
    n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = true), this.isPropagationStopped = zi);
  }, persist: function() {
  }, isPersistent: zi }), t;
}
var Dn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, Yo = Me(Dn), Er = G({}, Dn, { view: 0, detail: 0 }), my = Me(Er), Xo, Zo, Cr, ji = G({}, Er, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Jo, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== Cr && (Cr && e.type === "mousemove" ? (Xo = e.screenX - Cr.screenX, Zo = e.screenY - Cr.screenY) : Zo = Xo = 0, Cr = e), Xo);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : Zo;
} }), $c = Me(ji), gy = G({}, ji, { dataTransfer: 0 }), yy = Me(gy), vy = G({}, Er, { relatedTarget: 0 }), qo = Me(vy), wy = G({}, Dn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Sy = Me(wy), xy = G({}, Dn, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), ky = Me(xy), Ty = G({}, Dn, { data: 0 }), Wc = Me(Ty), Py = { Esc: "Escape", Spacebar: " ", Left: "ArrowLeft", Up: "ArrowUp", Right: "ArrowRight", Down: "ArrowDown", Del: "Delete", Win: "OS", Menu: "ContextMenu", Apps: "ContextMenu", Scroll: "ScrollLock", MozPrintableKey: "Unidentified" }, Ey = { 8: "Backspace", 9: "Tab", 12: "Clear", 13: "Enter", 16: "Shift", 17: "Control", 18: "Alt", 19: "Pause", 20: "CapsLock", 27: "Escape", 32: " ", 33: "PageUp", 34: "PageDown", 35: "End", 36: "Home", 37: "ArrowLeft", 38: "ArrowUp", 39: "ArrowRight", 40: "ArrowDown", 45: "Insert", 46: "Delete", 112: "F1", 113: "F2", 114: "F3", 115: "F4", 116: "F5", 117: "F6", 118: "F7", 119: "F8", 120: "F9", 121: "F10", 122: "F11", 123: "F12", 144: "NumLock", 145: "ScrollLock", 224: "Meta" }, Cy = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Ay(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Cy[e]) ? !!t[e] : false;
}
function Jo() {
  return Ay;
}
var My = G({}, Er, { key: function(e) {
  if (e.key) {
    var t = Py[e.key] || e.key;
    if (t !== "Unidentified") return t;
  }
  return e.type === "keypress" ? (e = Ii(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Ey[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Jo, charCode: function(e) {
  return e.type === "keypress" ? Ii(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? Ii(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Dy = Me(My), Ly = G({}, ji, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Hc = Me(Ly), Vy = G({}, Er, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Jo }), Ry = Me(Vy), _y = G({}, Dn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Ny = Me(_y), Oy = G({}, ji, { deltaX: function(e) {
  return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
}, deltaY: function(e) {
  return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
}, deltaZ: 0, deltaMode: 0 }), Fy = Me(Oy), Iy = [9, 13, 27, 32], bo = pt && "CompositionEvent" in window, Ar = null;
pt && "documentMode" in document && (Ar = document.documentMode);
var zy = pt && "TextEvent" in window && !Ar, Kc = pt && (!bo || Ar && 8 < Ar && 11 >= Ar), Gc = " ", Qc = false;
function Yc(e, t) {
  switch (e) {
    case "keyup":
      return Iy.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function Xc(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var Ln = false;
function jy(e, t) {
  switch (e) {
    case "compositionend":
      return Xc(t);
    case "keypress":
      return t.which !== 32 ? null : (Qc = true, Gc);
    case "textInput":
      return e = t.data, e === Gc && Qc ? null : e;
    default:
      return null;
  }
}
function By(e, t) {
  if (Ln) return e === "compositionend" || !bo && Yc(e, t) ? (e = Bc(), Fi = Qo = Lt = null, Ln = false, e) : null;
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
      return Kc && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Uy = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
function Zc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Uy[e.type] : t === "textarea";
}
function qc(e, t, n, r) {
  yc(r), t = Hi(t, "onChange"), 0 < t.length && (n = new Yo("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
}
var Mr = null, Dr = null;
function $y(e) {
  gf(e, 0);
}
function Bi(e) {
  var t = On(e);
  if (sc(t)) return e;
}
function Wy(e, t) {
  if (e === "change") return t;
}
var Jc = false;
if (pt) {
  var el;
  if (pt) {
    var tl = "oninput" in document;
    if (!tl) {
      var bc = document.createElement("div");
      bc.setAttribute("oninput", "return;"), tl = typeof bc.oninput == "function";
    }
    el = tl;
  } else el = false;
  Jc = el && (!document.documentMode || 9 < document.documentMode);
}
function ef() {
  Mr && (Mr.detachEvent("onpropertychange", tf), Dr = Mr = null);
}
function tf(e) {
  if (e.propertyName === "value" && Bi(Dr)) {
    var t = [];
    qc(t, Dr, e, No(e)), xc($y, t);
  }
}
function Hy(e, t, n) {
  e === "focusin" ? (ef(), Mr = t, Dr = n, Mr.attachEvent("onpropertychange", tf)) : e === "focusout" && ef();
}
function Ky(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return Bi(Dr);
}
function Gy(e, t) {
  if (e === "click") return Bi(t);
}
function Qy(e, t) {
  if (e === "input" || e === "change") return Bi(t);
}
function Yy(e, t) {
  return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
}
var Ge = typeof Object.is == "function" ? Object.is : Yy;
function Lr(e, t) {
  if (Ge(e, t)) return true;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return false;
  var n = Object.keys(e), r = Object.keys(t);
  if (n.length !== r.length) return false;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!fo.call(t, i) || !Ge(e[i], t[i])) return false;
  }
  return true;
}
function nf(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function rf(e, t) {
  var n = nf(e);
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
    n = nf(n);
  }
}
function sf(e, t) {
  return e && t ? e === t ? true : e && e.nodeType === 3 ? false : t && t.nodeType === 3 ? sf(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : false : false;
}
function of() {
  for (var e = window, t = Ti(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = false;
    }
    if (n) e = t.contentWindow;
    else break;
    t = Ti(e.document);
  }
  return t;
}
function nl(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
}
function Xy(e) {
  var t = of(), n = e.focusedElem, r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && sf(n.ownerDocument.documentElement, n)) {
    if (r !== null && nl(n)) {
      if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
      else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var i = n.textContent.length, s = Math.min(r.start, i);
        r = r.end === void 0 ? s : Math.min(r.end, i), !e.extend && s > r && (i = r, r = s, s = i), i = rf(n, s);
        var o = rf(n, r);
        i && o && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== o.node || e.focusOffset !== o.offset) && (t = t.createRange(), t.setStart(i.node, i.offset), e.removeAllRanges(), s > r ? (e.addRange(t), e.extend(o.node, o.offset)) : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Zy = pt && "documentMode" in document && 11 >= document.documentMode, Vn = null, rl = null, Vr = null, il = false;
function lf(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  il || Vn == null || Vn !== Ti(r) || (r = Vn, "selectionStart" in r && nl(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), Vr && Lr(Vr, r) || (Vr = r, r = Hi(rl, "onSelect"), 0 < r.length && (t = new Yo("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Vn)));
}
function Ui(e, t) {
  var n = {};
  return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
}
var Rn = { animationend: Ui("Animation", "AnimationEnd"), animationiteration: Ui("Animation", "AnimationIteration"), animationstart: Ui("Animation", "AnimationStart"), transitionend: Ui("Transition", "TransitionEnd") }, sl = {}, af = {};
pt && (af = document.createElement("div").style, "AnimationEvent" in window || (delete Rn.animationend.animation, delete Rn.animationiteration.animation, delete Rn.animationstart.animation), "TransitionEvent" in window || delete Rn.transitionend.transition);
function $i(e) {
  if (sl[e]) return sl[e];
  if (!Rn[e]) return e;
  var t = Rn[e], n;
  for (n in t) if (t.hasOwnProperty(n) && n in af) return sl[e] = t[n];
  return e;
}
var uf = $i("animationend"), cf = $i("animationiteration"), ff = $i("animationstart"), df = $i("transitionend"), hf = /* @__PURE__ */ new Map(), pf = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Vt(e, t) {
  hf.set(e, t), Zt(t, [e]);
}
for (var ol = 0; ol < pf.length; ol++) {
  var ll = pf[ol], qy = ll.toLowerCase(), Jy = ll[0].toUpperCase() + ll.slice(1);
  Vt(qy, "on" + Jy);
}
Vt(uf, "onAnimationEnd"), Vt(cf, "onAnimationIteration"), Vt(ff, "onAnimationStart"), Vt("dblclick", "onDoubleClick"), Vt("focusin", "onFocus"), Vt("focusout", "onBlur"), Vt(df, "onTransitionEnd"), kn("onMouseEnter", ["mouseout", "mouseover"]), kn("onMouseLeave", ["mouseout", "mouseover"]), kn("onPointerEnter", ["pointerout", "pointerover"]), kn("onPointerLeave", ["pointerout", "pointerover"]), Zt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Zt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Zt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Zt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Zt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Zt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Rr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), by = new Set("cancel close invalid load scroll toggle".split(" ").concat(Rr));
function mf(e, t, n) {
  var r = e.type || "unknown-event";
  e.currentTarget = n, qg(r, t, void 0, e), e.currentTarget = null;
}
function gf(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n], i = r.event;
    r = r.listeners;
    e: {
      var s = void 0;
      if (t) for (var o = r.length - 1; 0 <= o; o--) {
        var l = r[o], a = l.instance, u = l.currentTarget;
        if (l = l.listener, a !== s && i.isPropagationStopped()) break e;
        mf(i, l, u), s = a;
      }
      else for (o = 0; o < r.length; o++) {
        if (l = r[o], a = l.instance, u = l.currentTarget, l = l.listener, a !== s && i.isPropagationStopped()) break e;
        mf(i, l, u), s = a;
      }
    }
  }
  if (Ci) throw e = zo, Ci = false, zo = null, e;
}
function U(e, t) {
  var n = t[ml];
  n === void 0 && (n = t[ml] = /* @__PURE__ */ new Set());
  var r = e + "__bubble";
  n.has(r) || (yf(t, e, 2, false), n.add(r));
}
function al(e, t, n) {
  var r = 0;
  t && (r |= 4), yf(n, e, r, t);
}
var Wi = "_reactListening" + Math.random().toString(36).slice(2);
function _r(e) {
  if (!e[Wi]) {
    e[Wi] = true, qu.forEach(function(n) {
      n !== "selectionchange" && (by.has(n) || al(n, false, e), al(n, true, e));
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Wi] || (t[Wi] = true, al("selectionchange", false, t));
  }
}
function yf(e, t, n, r) {
  switch (jc(t)) {
    case 1:
      var i = hy;
      break;
    case 4:
      i = py;
      break;
    default:
      i = Ko;
  }
  n = i.bind(null, t, n, e), i = void 0, !Io || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = true), r ? i !== void 0 ? e.addEventListener(t, n, { capture: true, passive: i }) : e.addEventListener(t, n, true) : i !== void 0 ? e.addEventListener(t, n, { passive: i }) : e.addEventListener(t, n, false);
}
function ul(e, t, n, r, i) {
  var s = r;
  if (!(t & 1) && !(t & 2) && r !== null) e: for (; ; ) {
    if (r === null) return;
    var o = r.tag;
    if (o === 3 || o === 4) {
      var l = r.stateNode.containerInfo;
      if (l === i || l.nodeType === 8 && l.parentNode === i) break;
      if (o === 4) for (o = r.return; o !== null; ) {
        var a = o.tag;
        if ((a === 3 || a === 4) && (a = o.stateNode.containerInfo, a === i || a.nodeType === 8 && a.parentNode === i)) return;
        o = o.return;
      }
      for (; l !== null; ) {
        if (o = Jt(l), o === null) return;
        if (a = o.tag, a === 5 || a === 6) {
          r = s = o;
          continue e;
        }
        l = l.parentNode;
      }
    }
    r = r.return;
  }
  xc(function() {
    var u = s, c = No(n), f = [];
    e: {
      var d = hf.get(e);
      if (d !== void 0) {
        var g = Yo, y = e;
        switch (e) {
          case "keypress":
            if (Ii(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = Dy;
            break;
          case "focusin":
            y = "focus", g = qo;
            break;
          case "focusout":
            y = "blur", g = qo;
            break;
          case "beforeblur":
          case "afterblur":
            g = qo;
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
            g = $c;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = yy;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = Ry;
            break;
          case uf:
          case cf:
          case ff:
            g = Sy;
            break;
          case df:
            g = Ny;
            break;
          case "scroll":
            g = my;
            break;
          case "wheel":
            g = Fy;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = ky;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = Hc;
        }
        var v = (t & 4) !== 0, x = !v && e === "scroll", p = v ? d !== null ? d + "Capture" : null : d;
        v = [];
        for (var h = u, m; h !== null; ) {
          m = h;
          var w = m.stateNode;
          if (m.tag === 5 && w !== null && (m = w, p !== null && (w = mr(h, p), w != null && v.push(Nr(h, w, m)))), x) break;
          h = h.return;
        }
        0 < v.length && (d = new g(d, y, null, n, c), f.push({ event: d, listeners: v }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (d = e === "mouseover" || e === "pointerover", g = e === "mouseout" || e === "pointerout", d && n !== _o && (y = n.relatedTarget || n.fromElement) && (Jt(y) || y[gt])) break e;
        if ((g || d) && (d = c.window === c ? c : (d = c.ownerDocument) ? d.defaultView || d.parentWindow : window, g ? (y = n.relatedTarget || n.toElement, g = u, y = y ? Jt(y) : null, y !== null && (x = qt(y), y !== x || y.tag !== 5 && y.tag !== 6) && (y = null)) : (g = null, y = u), g !== y)) {
          if (v = $c, w = "onMouseLeave", p = "onMouseEnter", h = "mouse", (e === "pointerout" || e === "pointerover") && (v = Hc, w = "onPointerLeave", p = "onPointerEnter", h = "pointer"), x = g == null ? d : On(g), m = y == null ? d : On(y), d = new v(w, h + "leave", g, n, c), d.target = x, d.relatedTarget = m, w = null, Jt(c) === u && (v = new v(p, h + "enter", y, n, c), v.target = m, v.relatedTarget = x, w = v), x = w, g && y) t: {
            for (v = g, p = y, h = 0, m = v; m; m = _n(m)) h++;
            for (m = 0, w = p; w; w = _n(w)) m++;
            for (; 0 < h - m; ) v = _n(v), h--;
            for (; 0 < m - h; ) p = _n(p), m--;
            for (; h--; ) {
              if (v === p || p !== null && v === p.alternate) break t;
              v = _n(v), p = _n(p);
            }
            v = null;
          }
          else v = null;
          g !== null && vf(f, d, g, v, false), y !== null && x !== null && vf(f, x, y, v, true);
        }
      }
      e: {
        if (d = u ? On(u) : window, g = d.nodeName && d.nodeName.toLowerCase(), g === "select" || g === "input" && d.type === "file") var S = Wy;
        else if (Zc(d)) if (Jc) S = Qy;
        else {
          S = Ky;
          var k = Hy;
        }
        else (g = d.nodeName) && g.toLowerCase() === "input" && (d.type === "checkbox" || d.type === "radio") && (S = Gy);
        if (S && (S = S(e, u))) {
          qc(f, S, n, c);
          break e;
        }
        k && k(e, d, u), e === "focusout" && (k = d._wrapperState) && k.controlled && d.type === "number" && Mo(d, "number", d.value);
      }
      switch (k = u ? On(u) : window, e) {
        case "focusin":
          (Zc(k) || k.contentEditable === "true") && (Vn = k, rl = u, Vr = null);
          break;
        case "focusout":
          Vr = rl = Vn = null;
          break;
        case "mousedown":
          il = true;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          il = false, lf(f, n, c);
          break;
        case "selectionchange":
          if (Zy) break;
        case "keydown":
        case "keyup":
          lf(f, n, c);
      }
      var C;
      if (bo) e: {
        switch (e) {
          case "compositionstart":
            var T = "onCompositionStart";
            break e;
          case "compositionend":
            T = "onCompositionEnd";
            break e;
          case "compositionupdate":
            T = "onCompositionUpdate";
            break e;
        }
        T = void 0;
      }
      else Ln ? Yc(e, n) && (T = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (T = "onCompositionStart");
      T && (Kc && n.locale !== "ko" && (Ln || T !== "onCompositionStart" ? T === "onCompositionEnd" && Ln && (C = Bc()) : (Lt = c, Qo = "value" in Lt ? Lt.value : Lt.textContent, Ln = true)), k = Hi(u, T), 0 < k.length && (T = new Wc(T, e, null, n, c), f.push({ event: T, listeners: k }), C ? T.data = C : (C = Xc(n), C !== null && (T.data = C)))), (C = zy ? jy(e, n) : By(e, n)) && (u = Hi(u, "onBeforeInput"), 0 < u.length && (c = new Wc("onBeforeInput", "beforeinput", null, n, c), f.push({ event: c, listeners: u }), c.data = C));
    }
    gf(f, t);
  });
}
function Nr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Hi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var i = e, s = i.stateNode;
    i.tag === 5 && s !== null && (i = s, s = mr(e, n), s != null && r.unshift(Nr(e, s, i)), s = mr(e, t), s != null && r.push(Nr(e, s, i))), e = e.return;
  }
  return r;
}
function _n(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function vf(e, t, n, r, i) {
  for (var s = t._reactName, o = []; n !== null && n !== r; ) {
    var l = n, a = l.alternate, u = l.stateNode;
    if (a !== null && a === r) break;
    l.tag === 5 && u !== null && (l = u, i ? (a = mr(n, s), a != null && o.unshift(Nr(n, a, l))) : i || (a = mr(n, s), a != null && o.push(Nr(n, a, l)))), n = n.return;
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var ev = /\r\n?/g, tv = /\u0000|\uFFFD/g;
function wf(e) {
  return (typeof e == "string" ? e : "" + e).replace(ev, `
`).replace(tv, "");
}
function Ki(e, t, n) {
  if (t = wf(t), wf(e) !== t && n) throw Error(P(425));
}
function Gi() {
}
var cl = null, fl = null;
function dl(e, t) {
  return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
var hl = typeof setTimeout == "function" ? setTimeout : void 0, nv = typeof clearTimeout == "function" ? clearTimeout : void 0, Sf = typeof Promise == "function" ? Promise : void 0, rv = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sf < "u" ? function(e) {
  return Sf.resolve(null).then(e).catch(iv);
} : hl;
function iv(e) {
  setTimeout(function() {
    throw e;
  });
}
function pl(e, t) {
  var n = t, r = 0;
  do {
    var i = n.nextSibling;
    if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$") {
      if (r === 0) {
        e.removeChild(i), Pr(t);
        return;
      }
      r--;
    } else n !== "$" && n !== "$?" && n !== "$!" || r++;
    n = i;
  } while (n);
  Pr(t);
}
function Rt(e) {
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
function xf(e) {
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
var Nn = Math.random().toString(36).slice(2), nt = "__reactFiber$" + Nn, Or = "__reactProps$" + Nn, gt = "__reactContainer$" + Nn, ml = "__reactEvents$" + Nn, sv = "__reactListeners$" + Nn, ov = "__reactHandles$" + Nn;
function Jt(e) {
  var t = e[nt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if (t = n[gt] || n[nt]) {
      if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = xf(e); e !== null; ) {
        if (n = e[nt]) return n;
        e = xf(e);
      }
      return t;
    }
    e = n, n = e.parentNode;
  }
  return null;
}
function Fr(e) {
  return e = e[nt] || e[gt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function On(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(P(33));
}
function Qi(e) {
  return e[Or] || null;
}
var gl = [], Fn = -1;
function _t(e) {
  return { current: e };
}
function $(e) {
  0 > Fn || (e.current = gl[Fn], gl[Fn] = null, Fn--);
}
function B(e, t) {
  Fn++, gl[Fn] = e.current, e.current = t;
}
var Nt = {}, fe = _t(Nt), xe = _t(false), bt = Nt;
function In(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Nt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
  var i = {}, s;
  for (s in n) i[s] = t[s];
  return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = i), i;
}
function ke(e) {
  return e = e.childContextTypes, e != null;
}
function Yi() {
  $(xe), $(fe);
}
function kf(e, t, n) {
  if (fe.current !== Nt) throw Error(P(168));
  B(fe, t), B(xe, n);
}
function Tf(e, t, n) {
  var r = e.stateNode;
  if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(P(108, Hg(e) || "Unknown", i));
  return G({}, n, r);
}
function Xi(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Nt, bt = fe.current, B(fe, e), B(xe, xe.current), true;
}
function Pf(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(P(169));
  n ? (e = Tf(e, t, bt), r.__reactInternalMemoizedMergedChildContext = e, $(xe), $(fe), B(fe, e)) : $(xe), B(xe, n);
}
var yt = null, Zi = false, yl = false;
function Ef(e) {
  yt === null ? yt = [e] : yt.push(e);
}
function lv(e) {
  Zi = true, Ef(e);
}
function Ot() {
  if (!yl && yt !== null) {
    yl = true;
    var e = 0, t = I;
    try {
      var n = yt;
      for (I = 1; e < n.length; e++) {
        var r = n[e];
        do
          r = r(true);
        while (r !== null);
      }
      yt = null, Zi = false;
    } catch (i) {
      throw yt !== null && (yt = yt.slice(e + 1)), Cc(jo, Ot), i;
    } finally {
      I = t, yl = false;
    }
  }
  return null;
}
var zn = [], jn = 0, qi = null, Ji = 0, Fe = [], Ie = 0, en = null, vt = 1, wt = "";
function tn(e, t) {
  zn[jn++] = Ji, zn[jn++] = qi, qi = e, Ji = t;
}
function Cf(e, t, n) {
  Fe[Ie++] = vt, Fe[Ie++] = wt, Fe[Ie++] = en, en = e;
  var r = vt;
  e = wt;
  var i = 32 - Ke(r) - 1;
  r &= ~(1 << i), n += 1;
  var s = 32 - Ke(t) + i;
  if (30 < s) {
    var o = i - i % 5;
    s = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, vt = 1 << 32 - Ke(t) + i | n << i | r, wt = s + e;
  } else vt = 1 << s | n << i | r, wt = e;
}
function vl(e) {
  e.return !== null && (tn(e, 1), Cf(e, 1, 0));
}
function wl(e) {
  for (; e === qi; ) qi = zn[--jn], zn[jn] = null, Ji = zn[--jn], zn[jn] = null;
  for (; e === en; ) en = Fe[--Ie], Fe[Ie] = null, wt = Fe[--Ie], Fe[Ie] = null, vt = Fe[--Ie], Fe[Ie] = null;
}
var De = null, Le = null, H = false, Qe = null;
function Af(e, t) {
  var n = Ue(5, null, null, 0);
  n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
}
function Mf(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, De = e, Le = Rt(t.firstChild), true) : false;
    case 6:
      return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, De = e, Le = null, true) : false;
    case 13:
      return t = t.nodeType !== 8 ? null : t, t !== null ? (n = en !== null ? { id: vt, overflow: wt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = Ue(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, De = e, Le = null, true) : false;
    default:
      return false;
  }
}
function Sl(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function xl(e) {
  if (H) {
    var t = Le;
    if (t) {
      var n = t;
      if (!Mf(e, t)) {
        if (Sl(e)) throw Error(P(418));
        t = Rt(n.nextSibling);
        var r = De;
        t && Mf(e, t) ? Af(r, n) : (e.flags = e.flags & -4097 | 2, H = false, De = e);
      }
    } else {
      if (Sl(e)) throw Error(P(418));
      e.flags = e.flags & -4097 | 2, H = false, De = e;
    }
  }
}
function Df(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  De = e;
}
function bi(e) {
  if (e !== De) return false;
  if (!H) return Df(e), H = true, false;
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !dl(e.type, e.memoizedProps)), t && (t = Le)) {
    if (Sl(e)) throw Lf(), Error(P(418));
    for (; t; ) Af(e, t), t = Rt(t.nextSibling);
  }
  if (Df(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(P(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Le = Rt(e.nextSibling);
              break e;
            }
            t--;
          } else n !== "$" && n !== "$!" && n !== "$?" || t++;
        }
        e = e.nextSibling;
      }
      Le = null;
    }
  } else Le = De ? Rt(e.stateNode.nextSibling) : null;
  return true;
}
function Lf() {
  for (var e = Le; e; ) e = Rt(e.nextSibling);
}
function Bn() {
  Le = De = null, H = false;
}
function kl(e) {
  Qe === null ? Qe = [e] : Qe.push(e);
}
var av = mt.ReactCurrentBatchConfig;
function Ir(e, t, n) {
  if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (n._owner) {
      if (n = n._owner, n) {
        if (n.tag !== 1) throw Error(P(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(P(147, e));
      var i = r, s = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === s ? t.ref : (t = function(o) {
        var l = i.refs;
        o === null ? delete l[s] : l[s] = o;
      }, t._stringRef = s, t);
    }
    if (typeof e != "string") throw Error(P(284));
    if (!n._owner) throw Error(P(290, e));
  }
  return e;
}
function es(e, t) {
  throw e = Object.prototype.toString.call(t), Error(P(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
}
function Vf(e) {
  var t = e._init;
  return t(e._payload);
}
function Rf(e) {
  function t(p, h) {
    if (e) {
      var m = p.deletions;
      m === null ? (p.deletions = [h], p.flags |= 16) : m.push(h);
    }
  }
  function n(p, h) {
    if (!e) return null;
    for (; h !== null; ) t(p, h), h = h.sibling;
    return null;
  }
  function r(p, h) {
    for (p = /* @__PURE__ */ new Map(); h !== null; ) h.key !== null ? p.set(h.key, h) : p.set(h.index, h), h = h.sibling;
    return p;
  }
  function i(p, h) {
    return p = Wt(p, h), p.index = 0, p.sibling = null, p;
  }
  function s(p, h, m) {
    return p.index = m, e ? (m = p.alternate, m !== null ? (m = m.index, m < h ? (p.flags |= 2, h) : m) : (p.flags |= 2, h)) : (p.flags |= 1048576, h);
  }
  function o(p) {
    return e && p.alternate === null && (p.flags |= 2), p;
  }
  function l(p, h, m, w) {
    return h === null || h.tag !== 6 ? (h = ha(m, p.mode, w), h.return = p, h) : (h = i(h, m), h.return = p, h);
  }
  function a(p, h, m, w) {
    var S = m.type;
    return S === Pn ? c(p, h, m.props.children, w, m.key) : h !== null && (h.elementType === S || typeof S == "object" && S !== null && S.$$typeof === Pt && Vf(S) === h.type) ? (w = i(h, m.props), w.ref = Ir(p, h, m), w.return = p, w) : (w = Ps(m.type, m.key, m.props, null, p.mode, w), w.ref = Ir(p, h, m), w.return = p, w);
  }
  function u(p, h, m, w) {
    return h === null || h.tag !== 4 || h.stateNode.containerInfo !== m.containerInfo || h.stateNode.implementation !== m.implementation ? (h = pa(m, p.mode, w), h.return = p, h) : (h = i(h, m.children || []), h.return = p, h);
  }
  function c(p, h, m, w, S) {
    return h === null || h.tag !== 7 ? (h = cn(m, p.mode, w, S), h.return = p, h) : (h = i(h, m), h.return = p, h);
  }
  function f(p, h, m) {
    if (typeof h == "string" && h !== "" || typeof h == "number") return h = ha("" + h, p.mode, m), h.return = p, h;
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case xi:
          return m = Ps(h.type, h.key, h.props, null, p.mode, m), m.ref = Ir(p, null, h), m.return = p, m;
        case Tn:
          return h = pa(h, p.mode, m), h.return = p, h;
        case Pt:
          var w = h._init;
          return f(p, w(h._payload), m);
      }
      if (dr(h) || cr(h)) return h = cn(h, p.mode, m, null), h.return = p, h;
      es(p, h);
    }
    return null;
  }
  function d(p, h, m, w) {
    var S = h !== null ? h.key : null;
    if (typeof m == "string" && m !== "" || typeof m == "number") return S !== null ? null : l(p, h, "" + m, w);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case xi:
          return m.key === S ? a(p, h, m, w) : null;
        case Tn:
          return m.key === S ? u(p, h, m, w) : null;
        case Pt:
          return S = m._init, d(p, h, S(m._payload), w);
      }
      if (dr(m) || cr(m)) return S !== null ? null : c(p, h, m, w, null);
      es(p, m);
    }
    return null;
  }
  function g(p, h, m, w, S) {
    if (typeof w == "string" && w !== "" || typeof w == "number") return p = p.get(m) || null, l(h, p, "" + w, S);
    if (typeof w == "object" && w !== null) {
      switch (w.$$typeof) {
        case xi:
          return p = p.get(w.key === null ? m : w.key) || null, a(h, p, w, S);
        case Tn:
          return p = p.get(w.key === null ? m : w.key) || null, u(h, p, w, S);
        case Pt:
          var k = w._init;
          return g(p, h, m, k(w._payload), S);
      }
      if (dr(w) || cr(w)) return p = p.get(m) || null, c(h, p, w, S, null);
      es(h, w);
    }
    return null;
  }
  function y(p, h, m, w) {
    for (var S = null, k = null, C = h, T = h = 0, D = null; C !== null && T < m.length; T++) {
      C.index > T ? (D = C, C = null) : D = C.sibling;
      var L = d(p, C, m[T], w);
      if (L === null) {
        C === null && (C = D);
        break;
      }
      e && C && L.alternate === null && t(p, C), h = s(L, h, T), k === null ? S = L : k.sibling = L, k = L, C = D;
    }
    if (T === m.length) return n(p, C), H && tn(p, T), S;
    if (C === null) {
      for (; T < m.length; T++) C = f(p, m[T], w), C !== null && (h = s(C, h, T), k === null ? S = C : k.sibling = C, k = C);
      return H && tn(p, T), S;
    }
    for (C = r(p, C); T < m.length; T++) D = g(C, p, T, m[T], w), D !== null && (e && D.alternate !== null && C.delete(D.key === null ? T : D.key), h = s(D, h, T), k === null ? S = D : k.sibling = D, k = D);
    return e && C.forEach(function(z) {
      return t(p, z);
    }), H && tn(p, T), S;
  }
  function v(p, h, m, w) {
    var S = cr(m);
    if (typeof S != "function") throw Error(P(150));
    if (m = S.call(m), m == null) throw Error(P(151));
    for (var k = S = null, C = h, T = h = 0, D = null, L = m.next(); C !== null && !L.done; T++, L = m.next()) {
      C.index > T ? (D = C, C = null) : D = C.sibling;
      var z = d(p, C, L.value, w);
      if (z === null) {
        C === null && (C = D);
        break;
      }
      e && C && z.alternate === null && t(p, C), h = s(z, h, T), k === null ? S = z : k.sibling = z, k = z, C = D;
    }
    if (L.done) return n(p, C), H && tn(p, T), S;
    if (C === null) {
      for (; !L.done; T++, L = m.next()) L = f(p, L.value, w), L !== null && (h = s(L, h, T), k === null ? S = L : k.sibling = L, k = L);
      return H && tn(p, T), S;
    }
    for (C = r(p, C); !L.done; T++, L = m.next()) L = g(C, p, T, L.value, w), L !== null && (e && L.alternate !== null && C.delete(L.key === null ? T : L.key), h = s(L, h, T), k === null ? S = L : k.sibling = L, k = L);
    return e && C.forEach(function(_e) {
      return t(p, _e);
    }), H && tn(p, T), S;
  }
  function x(p, h, m, w) {
    if (typeof m == "object" && m !== null && m.type === Pn && m.key === null && (m = m.props.children), typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case xi:
          e: {
            for (var S = m.key, k = h; k !== null; ) {
              if (k.key === S) {
                if (S = m.type, S === Pn) {
                  if (k.tag === 7) {
                    n(p, k.sibling), h = i(k, m.props.children), h.return = p, p = h;
                    break e;
                  }
                } else if (k.elementType === S || typeof S == "object" && S !== null && S.$$typeof === Pt && Vf(S) === k.type) {
                  n(p, k.sibling), h = i(k, m.props), h.ref = Ir(p, k, m), h.return = p, p = h;
                  break e;
                }
                n(p, k);
                break;
              } else t(p, k);
              k = k.sibling;
            }
            m.type === Pn ? (h = cn(m.props.children, p.mode, w, m.key), h.return = p, p = h) : (w = Ps(m.type, m.key, m.props, null, p.mode, w), w.ref = Ir(p, h, m), w.return = p, p = w);
          }
          return o(p);
        case Tn:
          e: {
            for (k = m.key; h !== null; ) {
              if (h.key === k) if (h.tag === 4 && h.stateNode.containerInfo === m.containerInfo && h.stateNode.implementation === m.implementation) {
                n(p, h.sibling), h = i(h, m.children || []), h.return = p, p = h;
                break e;
              } else {
                n(p, h);
                break;
              }
              else t(p, h);
              h = h.sibling;
            }
            h = pa(m, p.mode, w), h.return = p, p = h;
          }
          return o(p);
        case Pt:
          return k = m._init, x(p, h, k(m._payload), w);
      }
      if (dr(m)) return y(p, h, m, w);
      if (cr(m)) return v(p, h, m, w);
      es(p, m);
    }
    return typeof m == "string" && m !== "" || typeof m == "number" ? (m = "" + m, h !== null && h.tag === 6 ? (n(p, h.sibling), h = i(h, m), h.return = p, p = h) : (n(p, h), h = ha(m, p.mode, w), h.return = p, p = h), o(p)) : n(p, h);
  }
  return x;
}
var Un = Rf(true), _f = Rf(false), ts = _t(null), ns = null, $n = null, Tl = null;
function Pl() {
  Tl = $n = ns = null;
}
function El(e) {
  var t = ts.current;
  $(ts), e._currentValue = t;
}
function Cl(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
    e = e.return;
  }
}
function Wn(e, t) {
  ns = e, Tl = $n = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & t && (Te = true), e.firstContext = null);
}
function ze(e) {
  var t = e._currentValue;
  if (Tl !== e) if (e = { context: e, memoizedValue: t, next: null }, $n === null) {
    if (ns === null) throw Error(P(308));
    $n = e, ns.dependencies = { lanes: 0, firstContext: e };
  } else $n = $n.next = e;
  return t;
}
var nn = null;
function Al(e) {
  nn === null ? nn = [e] : nn.push(e);
}
function Nf(e, t, n, r) {
  var i = t.interleaved;
  return i === null ? (n.next = n, Al(t)) : (n.next = i.next, i.next = n), t.interleaved = n, St(e, r);
}
function St(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
  return n.tag === 3 ? n.stateNode : null;
}
var Ft = false;
function Ml(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function Of(e, t) {
  e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function xt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function It(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (r = r.shared, O & 2) {
    var i = r.pending;
    return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, St(e, n);
  }
  return i = r.interleaved, i === null ? (t.next = t, Al(r)) : (t.next = i.next, i.next = t), r.interleaved = t, St(e, n);
}
function rs(e, t, n) {
  if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, $o(e, n);
  }
}
function Ff(e, t) {
  var n = e.updateQueue, r = e.alternate;
  if (r !== null && (r = r.updateQueue, n === r)) {
    var i = null, s = null;
    if (n = n.firstBaseUpdate, n !== null) {
      do {
        var o = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
        s === null ? i = s = o : s = s.next = o, n = n.next;
      } while (n !== null);
      s === null ? i = s = t : s = s.next = t;
    } else i = s = t;
    n = { baseState: r.baseState, firstBaseUpdate: i, lastBaseUpdate: s, shared: r.shared, effects: r.effects }, e.updateQueue = n;
    return;
  }
  e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
}
function is(e, t, n, r) {
  var i = e.updateQueue;
  Ft = false;
  var s = i.firstBaseUpdate, o = i.lastBaseUpdate, l = i.shared.pending;
  if (l !== null) {
    i.shared.pending = null;
    var a = l, u = a.next;
    a.next = null, o === null ? s = u : o.next = u, o = a;
    var c = e.alternate;
    c !== null && (c = c.updateQueue, l = c.lastBaseUpdate, l !== o && (l === null ? c.firstBaseUpdate = u : l.next = u, c.lastBaseUpdate = a));
  }
  if (s !== null) {
    var f = i.baseState;
    o = 0, c = u = a = null, l = s;
    do {
      var d = l.lane, g = l.eventTime;
      if ((r & d) === d) {
        c !== null && (c = c.next = { eventTime: g, lane: 0, tag: l.tag, payload: l.payload, callback: l.callback, next: null });
        e: {
          var y = e, v = l;
          switch (d = t, g = n, v.tag) {
            case 1:
              if (y = v.payload, typeof y == "function") {
                f = y.call(g, f, d);
                break e;
              }
              f = y;
              break e;
            case 3:
              y.flags = y.flags & -65537 | 128;
            case 0:
              if (y = v.payload, d = typeof y == "function" ? y.call(g, f, d) : y, d == null) break e;
              f = G({}, f, d);
              break e;
            case 2:
              Ft = true;
          }
        }
        l.callback !== null && l.lane !== 0 && (e.flags |= 64, d = i.effects, d === null ? i.effects = [l] : d.push(l));
      } else g = { eventTime: g, lane: d, tag: l.tag, payload: l.payload, callback: l.callback, next: null }, c === null ? (u = c = g, a = f) : c = c.next = g, o |= d;
      if (l = l.next, l === null) {
        if (l = i.shared.pending, l === null) break;
        d = l, l = d.next, d.next = null, i.lastBaseUpdate = d, i.shared.pending = null;
      }
    } while (true);
    if (c === null && (a = f), i.baseState = a, i.firstBaseUpdate = u, i.lastBaseUpdate = c, t = i.shared.interleaved, t !== null) {
      i = t;
      do
        o |= i.lane, i = i.next;
      while (i !== t);
    } else s === null && (i.shared.lanes = 0);
    on |= o, e.lanes = o, e.memoizedState = f;
  }
}
function If(e, t, n) {
  if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
    var r = e[t], i = r.callback;
    if (i !== null) {
      if (r.callback = null, r = n, typeof i != "function") throw Error(P(191, i));
      i.call(r);
    }
  }
}
var zr = {}, rt = _t(zr), jr = _t(zr), Br = _t(zr);
function rn(e) {
  if (e === zr) throw Error(P(174));
  return e;
}
function Dl(e, t) {
  switch (B(Br, t), B(jr, e), B(rt, zr), e = t.nodeType, e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Lo(null, "");
      break;
    default:
      e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Lo(t, e);
  }
  $(rt), B(rt, t);
}
function Hn() {
  $(rt), $(jr), $(Br);
}
function zf(e) {
  rn(Br.current);
  var t = rn(rt.current), n = Lo(t, e.type);
  t !== n && (B(jr, e), B(rt, n));
}
function Ll(e) {
  jr.current === e && ($(rt), $(jr));
}
var Q = _t(0);
function ss(e) {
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
var Vl = [];
function Rl() {
  for (var e = 0; e < Vl.length; e++) Vl[e]._workInProgressVersionPrimary = null;
  Vl.length = 0;
}
var os = mt.ReactCurrentDispatcher, _l = mt.ReactCurrentBatchConfig, sn = 0, Y = null, ne = null, se = null, ls = false, Ur = false, $r = 0, uv = 0;
function de() {
  throw Error(P(321));
}
function Nl(e, t) {
  if (t === null) return false;
  for (var n = 0; n < t.length && n < e.length; n++) if (!Ge(e[n], t[n])) return false;
  return true;
}
function Ol(e, t, n, r, i, s) {
  if (sn = s, Y = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, os.current = e === null || e.memoizedState === null ? hv : pv, e = n(r, i), Ur) {
    s = 0;
    do {
      if (Ur = false, $r = 0, 25 <= s) throw Error(P(301));
      s += 1, se = ne = null, t.updateQueue = null, os.current = mv, e = n(r, i);
    } while (Ur);
  }
  if (os.current = cs, t = ne !== null && ne.next !== null, sn = 0, se = ne = Y = null, ls = false, t) throw Error(P(300));
  return e;
}
function Fl() {
  var e = $r !== 0;
  return $r = 0, e;
}
function it() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return se === null ? Y.memoizedState = se = e : se = se.next = e, se;
}
function je() {
  if (ne === null) {
    var e = Y.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ne.next;
  var t = se === null ? Y.memoizedState : se.next;
  if (t !== null) se = t, ne = e;
  else {
    if (e === null) throw Error(P(310));
    ne = e, e = { memoizedState: ne.memoizedState, baseState: ne.baseState, baseQueue: ne.baseQueue, queue: ne.queue, next: null }, se === null ? Y.memoizedState = se = e : se = se.next = e;
  }
  return se;
}
function Wr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Il(e) {
  var t = je(), n = t.queue;
  if (n === null) throw Error(P(311));
  n.lastRenderedReducer = e;
  var r = ne, i = r.baseQueue, s = n.pending;
  if (s !== null) {
    if (i !== null) {
      var o = i.next;
      i.next = s.next, s.next = o;
    }
    r.baseQueue = i = s, n.pending = null;
  }
  if (i !== null) {
    s = i.next, r = r.baseState;
    var l = o = null, a = null, u = s;
    do {
      var c = u.lane;
      if ((sn & c) === c) a !== null && (a = a.next = { lane: 0, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null }), r = u.hasEagerState ? u.eagerState : e(r, u.action);
      else {
        var f = { lane: c, action: u.action, hasEagerState: u.hasEagerState, eagerState: u.eagerState, next: null };
        a === null ? (l = a = f, o = r) : a = a.next = f, Y.lanes |= c, on |= c;
      }
      u = u.next;
    } while (u !== null && u !== s);
    a === null ? o = r : a.next = l, Ge(r, t.memoizedState) || (Te = true), t.memoizedState = r, t.baseState = o, t.baseQueue = a, n.lastRenderedState = r;
  }
  if (e = n.interleaved, e !== null) {
    i = e;
    do
      s = i.lane, Y.lanes |= s, on |= s, i = i.next;
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function zl(e) {
  var t = je(), n = t.queue;
  if (n === null) throw Error(P(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch, i = n.pending, s = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var o = i = i.next;
    do
      s = e(s, o.action), o = o.next;
    while (o !== i);
    Ge(s, t.memoizedState) || (Te = true), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), n.lastRenderedState = s;
  }
  return [s, r];
}
function jf() {
}
function Bf(e, t) {
  var n = Y, r = je(), i = t(), s = !Ge(r.memoizedState, i);
  if (s && (r.memoizedState = i, Te = true), r = r.queue, jl(Wf.bind(null, n, r, e), [e]), r.getSnapshot !== t || s || se !== null && se.memoizedState.tag & 1) {
    if (n.flags |= 2048, Hr(9, $f.bind(null, n, r, i, t), void 0, null), oe === null) throw Error(P(349));
    sn & 30 || Uf(n, t, i);
  }
  return i;
}
function Uf(e, t, n) {
  e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Y.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Y.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
}
function $f(e, t, n, r) {
  t.value = n, t.getSnapshot = r, Hf(t) && Kf(e);
}
function Wf(e, t, n) {
  return n(function() {
    Hf(t) && Kf(e);
  });
}
function Hf(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Ge(e, n);
  } catch {
    return true;
  }
}
function Kf(e) {
  var t = St(e, 1);
  t !== null && qe(t, e, 1, -1);
}
function Gf(e) {
  var t = it();
  return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Wr, lastRenderedState: e }, t.queue = e, e = e.dispatch = dv.bind(null, Y, e), [t.memoizedState, e];
}
function Hr(e, t, n, r) {
  return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Y.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Y.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
}
function Qf() {
  return je().memoizedState;
}
function as(e, t, n, r) {
  var i = it();
  Y.flags |= e, i.memoizedState = Hr(1 | t, n, void 0, r === void 0 ? null : r);
}
function us(e, t, n, r) {
  var i = je();
  r = r === void 0 ? null : r;
  var s = void 0;
  if (ne !== null) {
    var o = ne.memoizedState;
    if (s = o.destroy, r !== null && Nl(r, o.deps)) {
      i.memoizedState = Hr(t, n, s, r);
      return;
    }
  }
  Y.flags |= e, i.memoizedState = Hr(1 | t, n, s, r);
}
function Yf(e, t) {
  return as(8390656, 8, e, t);
}
function jl(e, t) {
  return us(2048, 8, e, t);
}
function Xf(e, t) {
  return us(4, 2, e, t);
}
function Zf(e, t) {
  return us(4, 4, e, t);
}
function qf(e, t) {
  if (typeof t == "function") return e = e(), t(e), function() {
    t(null);
  };
  if (t != null) return e = e(), t.current = e, function() {
    t.current = null;
  };
}
function Jf(e, t, n) {
  return n = n != null ? n.concat([e]) : null, us(4, 4, qf.bind(null, t, e), n);
}
function Bl() {
}
function bf(e, t) {
  var n = je();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Nl(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
}
function ed(e, t) {
  var n = je();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Nl(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
}
function td(e, t, n) {
  return sn & 21 ? (Ge(n, t) || (n = Lc(), Y.lanes |= n, on |= n, e.baseState = true), t) : (e.baseState && (e.baseState = false, Te = true), e.memoizedState = n);
}
function cv(e, t) {
  var n = I;
  I = n !== 0 && 4 > n ? n : 4, e(true);
  var r = _l.transition;
  _l.transition = {};
  try {
    e(false), t();
  } finally {
    I = n, _l.transition = r;
  }
}
function nd() {
  return je().memoizedState;
}
function fv(e, t, n) {
  var r = Ut(e);
  if (n = { lane: r, action: n, hasEagerState: false, eagerState: null, next: null }, rd(e)) id(t, n);
  else if (n = Nf(e, t, n, r), n !== null) {
    var i = we();
    qe(n, e, r, i), sd(n, t, r);
  }
}
function dv(e, t, n) {
  var r = Ut(e), i = { lane: r, action: n, hasEagerState: false, eagerState: null, next: null };
  if (rd(e)) id(t, i);
  else {
    var s = e.alternate;
    if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null)) try {
      var o = t.lastRenderedState, l = s(o, n);
      if (i.hasEagerState = true, i.eagerState = l, Ge(l, o)) {
        var a = t.interleaved;
        a === null ? (i.next = i, Al(t)) : (i.next = a.next, a.next = i), t.interleaved = i;
        return;
      }
    } catch {
    } finally {
    }
    n = Nf(e, t, i, r), n !== null && (i = we(), qe(n, e, r, i), sd(n, t, r));
  }
}
function rd(e) {
  var t = e.alternate;
  return e === Y || t !== null && t === Y;
}
function id(e, t) {
  Ur = ls = true;
  var n = e.pending;
  n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
}
function sd(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes, n |= r, t.lanes = n, $o(e, n);
  }
}
var cs = { readContext: ze, useCallback: de, useContext: de, useEffect: de, useImperativeHandle: de, useInsertionEffect: de, useLayoutEffect: de, useMemo: de, useReducer: de, useRef: de, useState: de, useDebugValue: de, useDeferredValue: de, useTransition: de, useMutableSource: de, useSyncExternalStore: de, useId: de, unstable_isNewReconciler: false }, hv = { readContext: ze, useCallback: function(e, t) {
  return it().memoizedState = [e, t === void 0 ? null : t], e;
}, useContext: ze, useEffect: Yf, useImperativeHandle: function(e, t, n) {
  return n = n != null ? n.concat([e]) : null, as(4194308, 4, qf.bind(null, t, e), n);
}, useLayoutEffect: function(e, t) {
  return as(4194308, 4, e, t);
}, useInsertionEffect: function(e, t) {
  return as(4, 2, e, t);
}, useMemo: function(e, t) {
  var n = it();
  return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
}, useReducer: function(e, t, n) {
  var r = it();
  return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = fv.bind(null, Y, e), [r.memoizedState, e];
}, useRef: function(e) {
  var t = it();
  return e = { current: e }, t.memoizedState = e;
}, useState: Gf, useDebugValue: Bl, useDeferredValue: function(e) {
  return it().memoizedState = e;
}, useTransition: function() {
  var e = Gf(false), t = e[0];
  return e = cv.bind(null, e[1]), it().memoizedState = e, [t, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, t, n) {
  var r = Y, i = it();
  if (H) {
    if (n === void 0) throw Error(P(407));
    n = n();
  } else {
    if (n = t(), oe === null) throw Error(P(349));
    sn & 30 || Uf(r, t, n);
  }
  i.memoizedState = n;
  var s = { value: n, getSnapshot: t };
  return i.queue = s, Yf(Wf.bind(null, r, s, e), [e]), r.flags |= 2048, Hr(9, $f.bind(null, r, s, n, t), void 0, null), n;
}, useId: function() {
  var e = it(), t = oe.identifierPrefix;
  if (H) {
    var n = wt, r = vt;
    n = (r & ~(1 << 32 - Ke(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = $r++, 0 < n && (t += "H" + n.toString(32)), t += ":";
  } else n = uv++, t = ":" + t + "r" + n.toString(32) + ":";
  return e.memoizedState = t;
}, unstable_isNewReconciler: false }, pv = { readContext: ze, useCallback: bf, useContext: ze, useEffect: jl, useImperativeHandle: Jf, useInsertionEffect: Xf, useLayoutEffect: Zf, useMemo: ed, useReducer: Il, useRef: Qf, useState: function() {
  return Il(Wr);
}, useDebugValue: Bl, useDeferredValue: function(e) {
  var t = je();
  return td(t, ne.memoizedState, e);
}, useTransition: function() {
  var e = Il(Wr)[0], t = je().memoizedState;
  return [e, t];
}, useMutableSource: jf, useSyncExternalStore: Bf, useId: nd, unstable_isNewReconciler: false }, mv = { readContext: ze, useCallback: bf, useContext: ze, useEffect: jl, useImperativeHandle: Jf, useInsertionEffect: Xf, useLayoutEffect: Zf, useMemo: ed, useReducer: zl, useRef: Qf, useState: function() {
  return zl(Wr);
}, useDebugValue: Bl, useDeferredValue: function(e) {
  var t = je();
  return ne === null ? t.memoizedState = e : td(t, ne.memoizedState, e);
}, useTransition: function() {
  var e = zl(Wr)[0], t = je().memoizedState;
  return [e, t];
}, useMutableSource: jf, useSyncExternalStore: Bf, useId: nd, unstable_isNewReconciler: false };
function Ye(e, t) {
  if (e && e.defaultProps) {
    t = G({}, t), e = e.defaultProps;
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ul(e, t, n, r) {
  t = e.memoizedState, n = n(r, t), n = n == null ? t : G({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
}
var fs = { isMounted: function(e) {
  return (e = e._reactInternals) ? qt(e) === e : false;
}, enqueueSetState: function(e, t, n) {
  e = e._reactInternals;
  var r = we(), i = Ut(e), s = xt(r, i);
  s.payload = t, n != null && (s.callback = n), t = It(e, s, i), t !== null && (qe(t, e, i, r), rs(t, e, i));
}, enqueueReplaceState: function(e, t, n) {
  e = e._reactInternals;
  var r = we(), i = Ut(e), s = xt(r, i);
  s.tag = 1, s.payload = t, n != null && (s.callback = n), t = It(e, s, i), t !== null && (qe(t, e, i, r), rs(t, e, i));
}, enqueueForceUpdate: function(e, t) {
  e = e._reactInternals;
  var n = we(), r = Ut(e), i = xt(n, r);
  i.tag = 2, t != null && (i.callback = t), t = It(e, i, r), t !== null && (qe(t, e, r, n), rs(t, e, r));
} };
function od(e, t, n, r, i, s, o) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, s, o) : t.prototype && t.prototype.isPureReactComponent ? !Lr(n, r) || !Lr(i, s) : true;
}
function ld(e, t, n) {
  var r = false, i = Nt, s = t.contextType;
  return typeof s == "object" && s !== null ? s = ze(s) : (i = ke(t) ? bt : fe.current, r = t.contextTypes, s = (r = r != null) ? In(e, i) : Nt), t = new t(n, s), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = fs, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = s), t;
}
function ad(e, t, n, r) {
  e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && fs.enqueueReplaceState(t, t.state, null);
}
function $l(e, t, n, r) {
  var i = e.stateNode;
  i.props = n, i.state = e.memoizedState, i.refs = {}, Ml(e);
  var s = t.contextType;
  typeof s == "object" && s !== null ? i.context = ze(s) : (s = ke(t) ? bt : fe.current, i.context = In(e, s)), i.state = e.memoizedState, s = t.getDerivedStateFromProps, typeof s == "function" && (Ul(e, t, s, n), i.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), t !== i.state && fs.enqueueReplaceState(i, i.state, null), is(e, n, i, r), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308);
}
function Kn(e, t) {
  try {
    var n = "", r = t;
    do
      n += Wg(r), r = r.return;
    while (r);
    var i = n;
  } catch (s) {
    i = `
Error generating stack: ` + s.message + `
` + s.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function Wl(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Hl(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function() {
      throw n;
    });
  }
}
var gv = typeof WeakMap == "function" ? WeakMap : Map;
function ud(e, t, n) {
  n = xt(-1, n), n.tag = 3, n.payload = { element: null };
  var r = t.value;
  return n.callback = function() {
    vs || (vs = true, sa = r), Hl(e, t);
  }, n;
}
function cd(e, t, n) {
  n = xt(-1, n), n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    n.payload = function() {
      return r(i);
    }, n.callback = function() {
      Hl(e, t);
    };
  }
  var s = e.stateNode;
  return s !== null && typeof s.componentDidCatch == "function" && (n.callback = function() {
    Hl(e, t), typeof r != "function" && (jt === null ? jt = /* @__PURE__ */ new Set([this]) : jt.add(this));
    var o = t.stack;
    this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
  }), n;
}
function fd(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new gv();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
  i.has(n) || (i.add(n), e = Lv.bind(null, e, t, n), t.then(e, e));
}
function dd(e) {
  do {
    var t;
    if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : true), t) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function hd(e, t, n, r, i) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = i, e) : (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = xt(-1, 1), t.tag = 2, It(n, t, 1))), n.lanes |= 1), e);
}
var yv = mt.ReactCurrentOwner, Te = false;
function ve(e, t, n, r) {
  t.child = e === null ? _f(t, null, n, r) : Un(t, e.child, n, r);
}
function pd(e, t, n, r, i) {
  n = n.render;
  var s = t.ref;
  return Wn(t, i), r = Ol(e, t, n, r, s, i), n = Fl(), e !== null && !Te ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, kt(e, t, i)) : (H && n && vl(t), t.flags |= 1, ve(e, t, r, i), t.child);
}
function md(e, t, n, r, i) {
  if (e === null) {
    var s = n.type;
    return typeof s == "function" && !da(s) && s.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = s, gd(e, t, s, r, i)) : (e = Ps(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
  }
  if (s = e.child, !(e.lanes & i)) {
    var o = s.memoizedProps;
    if (n = n.compare, n = n !== null ? n : Lr, n(o, r) && e.ref === t.ref) return kt(e, t, i);
  }
  return t.flags |= 1, e = Wt(s, r), e.ref = t.ref, e.return = t, t.child = e;
}
function gd(e, t, n, r, i) {
  if (e !== null) {
    var s = e.memoizedProps;
    if (Lr(s, r) && e.ref === t.ref) if (Te = false, t.pendingProps = r = s, (e.lanes & i) !== 0) e.flags & 131072 && (Te = true);
    else return t.lanes = e.lanes, kt(e, t, i);
  }
  return Kl(e, t, n, r, i);
}
function yd(e, t, n) {
  var r = t.pendingProps, i = r.children, s = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden") if (!(t.mode & 1)) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, B(Qn, Ve), Ve |= n;
  else {
    if (!(n & 1073741824)) return e = s !== null ? s.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, B(Qn, Ve), Ve |= e, null;
    t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = s !== null ? s.baseLanes : n, B(Qn, Ve), Ve |= r;
  }
  else s !== null ? (r = s.baseLanes | n, t.memoizedState = null) : r = n, B(Qn, Ve), Ve |= r;
  return ve(e, t, i, n), t.child;
}
function vd(e, t) {
  var n = t.ref;
  (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
}
function Kl(e, t, n, r, i) {
  var s = ke(n) ? bt : fe.current;
  return s = In(t, s), Wn(t, i), n = Ol(e, t, n, r, s, i), r = Fl(), e !== null && !Te ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~i, kt(e, t, i)) : (H && r && vl(t), t.flags |= 1, ve(e, t, n, i), t.child);
}
function wd(e, t, n, r, i) {
  if (ke(n)) {
    var s = true;
    Xi(t);
  } else s = false;
  if (Wn(t, i), t.stateNode === null) hs(e, t), ld(t, n, r), $l(t, n, r, i), r = true;
  else if (e === null) {
    var o = t.stateNode, l = t.memoizedProps;
    o.props = l;
    var a = o.context, u = n.contextType;
    typeof u == "object" && u !== null ? u = ze(u) : (u = ke(n) ? bt : fe.current, u = In(t, u));
    var c = n.getDerivedStateFromProps, f = typeof c == "function" || typeof o.getSnapshotBeforeUpdate == "function";
    f || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== r || a !== u) && ad(t, o, r, u), Ft = false;
    var d = t.memoizedState;
    o.state = d, is(t, r, o, i), a = t.memoizedState, l !== r || d !== a || xe.current || Ft ? (typeof c == "function" && (Ul(t, n, c, r), a = t.memoizedState), (l = Ft || od(t, n, l, r, d, a, u)) ? (f || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = a), o.props = r, o.state = a, o.context = u, r = l) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), r = false);
  } else {
    o = t.stateNode, Of(e, t), l = t.memoizedProps, u = t.type === t.elementType ? l : Ye(t.type, l), o.props = u, f = t.pendingProps, d = o.context, a = n.contextType, typeof a == "object" && a !== null ? a = ze(a) : (a = ke(n) ? bt : fe.current, a = In(t, a));
    var g = n.getDerivedStateFromProps;
    (c = typeof g == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (l !== f || d !== a) && ad(t, o, r, a), Ft = false, d = t.memoizedState, o.state = d, is(t, r, o, i);
    var y = t.memoizedState;
    l !== f || d !== y || xe.current || Ft ? (typeof g == "function" && (Ul(t, n, g, r), y = t.memoizedState), (u = Ft || od(t, n, u, r, d, y, a) || false) ? (c || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, y, a), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, y, a)), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = y), o.props = r, o.state = y, o.context = a, r = u) : (typeof o.componentDidUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && d === e.memoizedState || (t.flags |= 1024), r = false);
  }
  return Gl(e, t, n, r, s, i);
}
function Gl(e, t, n, r, i, s) {
  vd(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return i && Pf(t, n, false), kt(e, t, s);
  r = t.stateNode, yv.current = t;
  var l = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return t.flags |= 1, e !== null && o ? (t.child = Un(t, e.child, null, s), t.child = Un(t, null, l, s)) : ve(e, t, l, s), t.memoizedState = r.state, i && Pf(t, n, true), t.child;
}
function Sd(e) {
  var t = e.stateNode;
  t.pendingContext ? kf(e, t.pendingContext, t.pendingContext !== t.context) : t.context && kf(e, t.context, false), Dl(e, t.containerInfo);
}
function xd(e, t, n, r, i) {
  return Bn(), kl(i), t.flags |= 256, ve(e, t, n, r), t.child;
}
var Ql = { dehydrated: null, treeContext: null, retryLane: 0 };
function Yl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function kd(e, t, n) {
  var r = t.pendingProps, i = Q.current, s = false, o = (t.flags & 128) !== 0, l;
  if ((l = o) || (l = e !== null && e.memoizedState === null ? false : (i & 2) !== 0), l ? (s = true, t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1), B(Q, i & 1), e === null) return xl(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1, null) : (o = r.children, e = r.fallback, s ? (r = t.mode, s = t.child, o = { mode: "hidden", children: o }, !(r & 1) && s !== null ? (s.childLanes = 0, s.pendingProps = o) : s = Es(o, r, 0, null), e = cn(e, r, n, null), s.return = t, e.return = t, s.sibling = e, t.child = s, t.child.memoizedState = Yl(n), t.memoizedState = Ql, e) : Xl(t, o));
  if (i = e.memoizedState, i !== null && (l = i.dehydrated, l !== null)) return vv(e, t, o, r, l, i, n);
  if (s) {
    s = r.fallback, o = t.mode, i = e.child, l = i.sibling;
    var a = { mode: "hidden", children: r.children };
    return !(o & 1) && t.child !== i ? (r = t.child, r.childLanes = 0, r.pendingProps = a, t.deletions = null) : (r = Wt(i, a), r.subtreeFlags = i.subtreeFlags & 14680064), l !== null ? s = Wt(l, s) : (s = cn(s, o, n, null), s.flags |= 2), s.return = t, r.return = t, r.sibling = s, t.child = r, r = s, s = t.child, o = e.child.memoizedState, o = o === null ? Yl(n) : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }, s.memoizedState = o, s.childLanes = e.childLanes & ~n, t.memoizedState = Ql, r;
  }
  return s = e.child, e = s.sibling, r = Wt(s, { mode: "visible", children: r.children }), !(t.mode & 1) && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
}
function Xl(e, t) {
  return t = Es({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
}
function ds(e, t, n, r) {
  return r !== null && kl(r), Un(t, e.child, null, n), e = Xl(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
}
function vv(e, t, n, r, i, s, o) {
  if (n) return t.flags & 256 ? (t.flags &= -257, r = Wl(Error(P(422))), ds(e, t, o, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (s = r.fallback, i = t.mode, r = Es({ mode: "visible", children: r.children }, i, 0, null), s = cn(s, i, o, null), s.flags |= 2, r.return = t, s.return = t, r.sibling = s, t.child = r, t.mode & 1 && Un(t, e.child, null, o), t.child.memoizedState = Yl(o), t.memoizedState = Ql, s);
  if (!(t.mode & 1)) return ds(e, t, o, null);
  if (i.data === "$!") {
    if (r = i.nextSibling && i.nextSibling.dataset, r) var l = r.dgst;
    return r = l, s = Error(P(419)), r = Wl(s, r, void 0), ds(e, t, o, r);
  }
  if (l = (o & e.childLanes) !== 0, Te || l) {
    if (r = oe, r !== null) {
      switch (o & -o) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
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
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      i = i & (r.suspendedLanes | o) ? 0 : i, i !== 0 && i !== s.retryLane && (s.retryLane = i, St(e, i), qe(r, e, i, -1));
    }
    return fa(), r = Wl(Error(P(421))), ds(e, t, o, r);
  }
  return i.data === "$?" ? (t.flags |= 128, t.child = e.child, t = Vv.bind(null, e), i._reactRetry = t, null) : (e = s.treeContext, Le = Rt(i.nextSibling), De = t, H = true, Qe = null, e !== null && (Fe[Ie++] = vt, Fe[Ie++] = wt, Fe[Ie++] = en, vt = e.id, wt = e.overflow, en = t), t = Xl(t, r.children), t.flags |= 4096, t);
}
function Td(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  r !== null && (r.lanes |= t), Cl(e.return, t, n);
}
function Zl(e, t, n, r, i) {
  var s = e.memoizedState;
  s === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: i } : (s.isBackwards = t, s.rendering = null, s.renderingStartTime = 0, s.last = r, s.tail = n, s.tailMode = i);
}
function Pd(e, t, n) {
  var r = t.pendingProps, i = r.revealOrder, s = r.tail;
  if (ve(e, t, r.children, n), r = Q.current, r & 2) r = r & 1 | 2, t.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = t.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && Td(e, n, t);
      else if (e.tag === 19) Td(e, n, t);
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
  if (B(Q, r), !(t.mode & 1)) t.memoizedState = null;
  else switch (i) {
    case "forwards":
      for (n = t.child, i = null; n !== null; ) e = n.alternate, e !== null && ss(e) === null && (i = n), n = n.sibling;
      n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Zl(t, false, i, n, s);
      break;
    case "backwards":
      for (n = null, i = t.child, t.child = null; i !== null; ) {
        if (e = i.alternate, e !== null && ss(e) === null) {
          t.child = i;
          break;
        }
        e = i.sibling, i.sibling = n, n = i, i = e;
      }
      Zl(t, true, n, null, s);
      break;
    case "together":
      Zl(t, false, null, null, void 0);
      break;
    default:
      t.memoizedState = null;
  }
  return t.child;
}
function hs(e, t) {
  !(t.mode & 1) && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
}
function kt(e, t, n) {
  if (e !== null && (t.dependencies = e.dependencies), on |= t.lanes, !(n & t.childLanes)) return null;
  if (e !== null && t.child !== e.child) throw Error(P(153));
  if (t.child !== null) {
    for (e = t.child, n = Wt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Wt(e, e.pendingProps), n.return = t;
    n.sibling = null;
  }
  return t.child;
}
function wv(e, t, n) {
  switch (t.tag) {
    case 3:
      Sd(t), Bn();
      break;
    case 5:
      zf(t);
      break;
    case 1:
      ke(t.type) && Xi(t);
      break;
    case 4:
      Dl(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context, i = t.memoizedProps.value;
      B(ts, r._currentValue), r._currentValue = i;
      break;
    case 13:
      if (r = t.memoizedState, r !== null) return r.dehydrated !== null ? (B(Q, Q.current & 1), t.flags |= 128, null) : n & t.child.childLanes ? kd(e, t, n) : (B(Q, Q.current & 1), e = kt(e, t, n), e !== null ? e.sibling : null);
      B(Q, Q.current & 1);
      break;
    case 19:
      if (r = (n & t.childLanes) !== 0, e.flags & 128) {
        if (r) return Pd(e, t, n);
        t.flags |= 128;
      }
      if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), B(Q, Q.current), r) break;
      return null;
    case 22:
    case 23:
      return t.lanes = 0, yd(e, t, n);
  }
  return kt(e, t, n);
}
var Ed, ql, Cd, Ad;
Ed = function(e, t) {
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
}, ql = function() {
}, Cd = function(e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    e = t.stateNode, rn(rt.current);
    var s = null;
    switch (n) {
      case "input":
        i = Co(e, i), r = Co(e, r), s = [];
        break;
      case "select":
        i = G({}, i, { value: void 0 }), r = G({}, r, { value: void 0 }), s = [];
        break;
      case "textarea":
        i = Do(e, i), r = Do(e, r), s = [];
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Gi);
    }
    Vo(n, r);
    var o;
    n = null;
    for (u in i) if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null) if (u === "style") {
      var l = i[u];
      for (o in l) l.hasOwnProperty(o) && (n || (n = {}), n[o] = "");
    } else u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (ur.hasOwnProperty(u) ? s || (s = []) : (s = s || []).push(u, null));
    for (u in r) {
      var a = r[u];
      if (l = i == null ? void 0 : i[u], r.hasOwnProperty(u) && a !== l && (a != null || l != null)) if (u === "style") if (l) {
        for (o in l) !l.hasOwnProperty(o) || a && a.hasOwnProperty(o) || (n || (n = {}), n[o] = "");
        for (o in a) a.hasOwnProperty(o) && l[o] !== a[o] && (n || (n = {}), n[o] = a[o]);
      } else n || (s || (s = []), s.push(u, n)), n = a;
      else u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, l = l ? l.__html : void 0, a != null && l !== a && (s = s || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (s = s || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (ur.hasOwnProperty(u) ? (a != null && u === "onScroll" && U("scroll", e), s || l === a || (s = [])) : (s = s || []).push(u, a));
    }
    n && (s = s || []).push("style", n);
    var u = s;
    (t.updateQueue = u) && (t.flags |= 4);
  }
}, Ad = function(e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Kr(e, t) {
  if (!H) switch (e.tailMode) {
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
function he(e) {
  var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
  if (t) for (var i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 14680064, r |= i.flags & 14680064, i.return = e, i = i.sibling;
  else for (i = e.child; i !== null; ) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
  return e.subtreeFlags |= r, e.childLanes = n, t;
}
function Sv(e, t, n) {
  var r = t.pendingProps;
  switch (wl(t), t.tag) {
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
      return he(t), null;
    case 1:
      return ke(t.type) && Yi(), he(t), null;
    case 3:
      return r = t.stateNode, Hn(), $(xe), $(fe), Rl(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (bi(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Qe !== null && (aa(Qe), Qe = null))), ql(e, t), he(t), null;
    case 5:
      Ll(t);
      var i = rn(Br.current);
      if (n = t.type, e !== null && t.stateNode != null) Cd(e, t, n, r, i), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(P(166));
          return he(t), null;
        }
        if (e = rn(rt.current), bi(t)) {
          r = t.stateNode, n = t.type;
          var s = t.memoizedProps;
          switch (r[nt] = t, r[Or] = s, e = (t.mode & 1) !== 0, n) {
            case "dialog":
              U("cancel", r), U("close", r);
              break;
            case "iframe":
            case "object":
            case "embed":
              U("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < Rr.length; i++) U(Rr[i], r);
              break;
            case "source":
              U("error", r);
              break;
            case "img":
            case "image":
            case "link":
              U("error", r), U("load", r);
              break;
            case "details":
              U("toggle", r);
              break;
            case "input":
              oc(r, s), U("invalid", r);
              break;
            case "select":
              r._wrapperState = { wasMultiple: !!s.multiple }, U("invalid", r);
              break;
            case "textarea":
              uc(r, s), U("invalid", r);
          }
          Vo(n, s), i = null;
          for (var o in s) if (s.hasOwnProperty(o)) {
            var l = s[o];
            o === "children" ? typeof l == "string" ? r.textContent !== l && (s.suppressHydrationWarning !== true && Ki(r.textContent, l, e), i = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (s.suppressHydrationWarning !== true && Ki(r.textContent, l, e), i = ["children", "" + l]) : ur.hasOwnProperty(o) && l != null && o === "onScroll" && U("scroll", r);
          }
          switch (n) {
            case "input":
              ki(r), ac(r, s, true);
              break;
            case "textarea":
              ki(r), fc(r);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof s.onClick == "function" && (r.onclick = Gi);
          }
          r = i, t.updateQueue = r, r !== null && (t.flags |= 4);
        } else {
          o = i.nodeType === 9 ? i : i.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = dc(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = o.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = o.createElement(n, { is: r.is }) : (e = o.createElement(n), n === "select" && (o = e, r.multiple ? o.multiple = true : r.size && (o.size = r.size))) : e = o.createElementNS(e, n), e[nt] = t, e[Or] = r, Ed(e, t, false, false), t.stateNode = e;
          e: {
            switch (o = Ro(n, r), n) {
              case "dialog":
                U("cancel", e), U("close", e), i = r;
                break;
              case "iframe":
              case "object":
              case "embed":
                U("load", e), i = r;
                break;
              case "video":
              case "audio":
                for (i = 0; i < Rr.length; i++) U(Rr[i], e);
                i = r;
                break;
              case "source":
                U("error", e), i = r;
                break;
              case "img":
              case "image":
              case "link":
                U("error", e), U("load", e), i = r;
                break;
              case "details":
                U("toggle", e), i = r;
                break;
              case "input":
                oc(e, r), i = Co(e, r), U("invalid", e);
                break;
              case "option":
                i = r;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!r.multiple }, i = G({}, r, { value: void 0 }), U("invalid", e);
                break;
              case "textarea":
                uc(e, r), i = Do(e, r), U("invalid", e);
                break;
              default:
                i = r;
            }
            Vo(n, i), l = i;
            for (s in l) if (l.hasOwnProperty(s)) {
              var a = l[s];
              s === "style" ? mc(e, a) : s === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0, a != null && hc(e, a)) : s === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && hr(e, a) : typeof a == "number" && hr(e, "" + a) : s !== "suppressContentEditableWarning" && s !== "suppressHydrationWarning" && s !== "autoFocus" && (ur.hasOwnProperty(s) ? a != null && s === "onScroll" && U("scroll", e) : a != null && mo(e, s, a, o));
            }
            switch (n) {
              case "input":
                ki(e), ac(e, r, false);
                break;
              case "textarea":
                ki(e), fc(e);
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Et(r.value));
                break;
              case "select":
                e.multiple = !!r.multiple, s = r.value, s != null ? En(e, !!r.multiple, s, false) : r.defaultValue != null && En(e, !!r.multiple, r.defaultValue, true);
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = Gi);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = true;
                break e;
              default:
                r = false;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
      }
      return he(t), null;
    case 6:
      if (e && t.stateNode != null) Ad(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(P(166));
        if (n = rn(Br.current), rn(rt.current), bi(t)) {
          if (r = t.stateNode, n = t.memoizedProps, r[nt] = t, (s = r.nodeValue !== n) && (e = De, e !== null)) switch (e.tag) {
            case 3:
              Ki(r.nodeValue, n, (e.mode & 1) !== 0);
              break;
            case 5:
              e.memoizedProps.suppressHydrationWarning !== true && Ki(r.nodeValue, n, (e.mode & 1) !== 0);
          }
          s && (t.flags |= 4);
        } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[nt] = t, t.stateNode = r;
      }
      return he(t), null;
    case 13:
      if ($(Q), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (H && Le !== null && t.mode & 1 && !(t.flags & 128)) Lf(), Bn(), t.flags |= 98560, s = false;
        else if (s = bi(t), r !== null && r.dehydrated !== null) {
          if (e === null) {
            if (!s) throw Error(P(318));
            if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(P(317));
            s[nt] = t;
          } else Bn(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
          he(t), s = false;
        } else Qe !== null && (aa(Qe), Qe = null), s = true;
        if (!s) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, t.mode & 1 && (e === null || Q.current & 1 ? re === 0 && (re = 3) : fa())), t.updateQueue !== null && (t.flags |= 4), he(t), null);
    case 4:
      return Hn(), ql(e, t), e === null && _r(t.stateNode.containerInfo), he(t), null;
    case 10:
      return El(t.type._context), he(t), null;
    case 17:
      return ke(t.type) && Yi(), he(t), null;
    case 19:
      if ($(Q), s = t.memoizedState, s === null) return he(t), null;
      if (r = (t.flags & 128) !== 0, o = s.rendering, o === null) if (r) Kr(s, false);
      else {
        if (re !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null; ) {
          if (o = ss(e), o !== null) {
            for (t.flags |= 128, Kr(s, false), r = o.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) s = n, e = r, s.flags &= 14680066, o = s.alternate, o === null ? (s.childLanes = 0, s.lanes = e, s.child = null, s.subtreeFlags = 0, s.memoizedProps = null, s.memoizedState = null, s.updateQueue = null, s.dependencies = null, s.stateNode = null) : (s.childLanes = o.childLanes, s.lanes = o.lanes, s.child = o.child, s.subtreeFlags = 0, s.deletions = null, s.memoizedProps = o.memoizedProps, s.memoizedState = o.memoizedState, s.updateQueue = o.updateQueue, s.type = o.type, e = o.dependencies, s.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
            return B(Q, Q.current & 1 | 2), t.child;
          }
          e = e.sibling;
        }
        s.tail !== null && b() > Yn && (t.flags |= 128, r = true, Kr(s, false), t.lanes = 4194304);
      }
      else {
        if (!r) if (e = ss(o), e !== null) {
          if (t.flags |= 128, r = true, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), Kr(s, true), s.tail === null && s.tailMode === "hidden" && !o.alternate && !H) return he(t), null;
        } else 2 * b() - s.renderingStartTime > Yn && n !== 1073741824 && (t.flags |= 128, r = true, Kr(s, false), t.lanes = 4194304);
        s.isBackwards ? (o.sibling = t.child, t.child = o) : (n = s.last, n !== null ? n.sibling = o : t.child = o, s.last = o);
      }
      return s.tail !== null ? (t = s.tail, s.rendering = t, s.tail = t.sibling, s.renderingStartTime = b(), t.sibling = null, n = Q.current, B(Q, r ? n & 1 | 2 : n & 1), t) : (he(t), null);
    case 22:
    case 23:
      return ca(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && t.mode & 1 ? Ve & 1073741824 && (he(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : he(t), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(P(156, t.tag));
}
function xv(e, t) {
  switch (wl(t), t.tag) {
    case 1:
      return ke(t.type) && Yi(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 3:
      return Hn(), $(xe), $(fe), Rl(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
    case 5:
      return Ll(t), null;
    case 13:
      if ($(Q), e = t.memoizedState, e !== null && e.dehydrated !== null) {
        if (t.alternate === null) throw Error(P(340));
        Bn();
      }
      return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
    case 19:
      return $(Q), null;
    case 4:
      return Hn(), null;
    case 10:
      return El(t.type._context), null;
    case 22:
    case 23:
      return ca(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var ps = false, pe = false, kv = typeof WeakSet == "function" ? WeakSet : Set, M = null;
function Gn(e, t) {
  var n = e.ref;
  if (n !== null) if (typeof n == "function") try {
    n(null);
  } catch (r) {
    X(e, t, r);
  }
  else n.current = null;
}
function Jl(e, t, n) {
  try {
    n();
  } catch (r) {
    X(e, t, r);
  }
}
var Md = false;
function Tv(e, t) {
  if (cl = Ni, e = of(), nl(e)) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      n = (n = e.ownerDocument) && n.defaultView || window;
      var r = n.getSelection && n.getSelection();
      if (r && r.rangeCount !== 0) {
        n = r.anchorNode;
        var i = r.anchorOffset, s = r.focusNode;
        r = r.focusOffset;
        try {
          n.nodeType, s.nodeType;
        } catch {
          n = null;
          break e;
        }
        var o = 0, l = -1, a = -1, u = 0, c = 0, f = e, d = null;
        t: for (; ; ) {
          for (var g; f !== n || i !== 0 && f.nodeType !== 3 || (l = o + i), f !== s || r !== 0 && f.nodeType !== 3 || (a = o + r), f.nodeType === 3 && (o += f.nodeValue.length), (g = f.firstChild) !== null; ) d = f, f = g;
          for (; ; ) {
            if (f === e) break t;
            if (d === n && ++u === i && (l = o), d === s && ++c === r && (a = o), (g = f.nextSibling) !== null) break;
            f = d, d = f.parentNode;
          }
          f = g;
        }
        n = l === -1 || a === -1 ? null : { start: l, end: a };
      } else n = null;
    }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (fl = { focusedElem: e, selectionRange: n }, Ni = false, M = t; M !== null; ) if (t = M, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, M = e;
  else for (; M !== null; ) {
    t = M;
    try {
      var y = t.alternate;
      if (t.flags & 1024) switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (y !== null) {
            var v = y.memoizedProps, x = y.memoizedState, p = t.stateNode, h = p.getSnapshotBeforeUpdate(t.elementType === t.type ? v : Ye(t.type, v), x);
            p.__reactInternalSnapshotBeforeUpdate = h;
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
          throw Error(P(163));
      }
    } catch (w) {
      X(t, t.return, w);
    }
    if (e = t.sibling, e !== null) {
      e.return = t.return, M = e;
      break;
    }
    M = t.return;
  }
  return y = Md, Md = false, y;
}
function Gr(e, t, n) {
  var r = t.updateQueue;
  if (r = r !== null ? r.lastEffect : null, r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var s = i.destroy;
        i.destroy = void 0, s !== void 0 && Jl(t, n, s);
      }
      i = i.next;
    } while (i !== r);
  }
}
function ms(e, t) {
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
function bl(e) {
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
function Dd(e) {
  var t = e.alternate;
  t !== null && (e.alternate = null, Dd(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[nt], delete t[Or], delete t[ml], delete t[sv], delete t[ov])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Ld(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Vd(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Ld(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ea(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Gi));
  else if (r !== 4 && (e = e.child, e !== null)) for (ea(e, t, n), e = e.sibling; e !== null; ) ea(e, t, n), e = e.sibling;
}
function ta(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
  else if (r !== 4 && (e = e.child, e !== null)) for (ta(e, t, n), e = e.sibling; e !== null; ) ta(e, t, n), e = e.sibling;
}
var ae = null, Xe = false;
function zt(e, t, n) {
  for (n = n.child; n !== null; ) Rd(e, t, n), n = n.sibling;
}
function Rd(e, t, n) {
  if (tt && typeof tt.onCommitFiberUnmount == "function") try {
    tt.onCommitFiberUnmount(Mi, n);
  } catch {
  }
  switch (n.tag) {
    case 5:
      pe || Gn(n, t);
    case 6:
      var r = ae, i = Xe;
      ae = null, zt(e, t, n), ae = r, Xe = i, ae !== null && (Xe ? (e = ae, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : ae.removeChild(n.stateNode));
      break;
    case 18:
      ae !== null && (Xe ? (e = ae, n = n.stateNode, e.nodeType === 8 ? pl(e.parentNode, n) : e.nodeType === 1 && pl(e, n), Pr(e)) : pl(ae, n.stateNode));
      break;
    case 4:
      r = ae, i = Xe, ae = n.stateNode.containerInfo, Xe = true, zt(e, t, n), ae = r, Xe = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!pe && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        i = r = r.next;
        do {
          var s = i, o = s.destroy;
          s = s.tag, o !== void 0 && (s & 2 || s & 4) && Jl(n, t, o), i = i.next;
        } while (i !== r);
      }
      zt(e, t, n);
      break;
    case 1:
      if (!pe && (Gn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
        r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
      } catch (l) {
        X(n, t, l);
      }
      zt(e, t, n);
      break;
    case 21:
      zt(e, t, n);
      break;
    case 22:
      n.mode & 1 ? (pe = (r = pe) || n.memoizedState !== null, zt(e, t, n), pe = r) : zt(e, t, n);
      break;
    default:
      zt(e, t, n);
  }
}
function _d(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    n === null && (n = e.stateNode = new kv()), t.forEach(function(r) {
      var i = Rv.bind(null, e, r);
      n.has(r) || (n.add(r), r.then(i, i));
    });
  }
}
function Ze(e, t) {
  var n = t.deletions;
  if (n !== null) for (var r = 0; r < n.length; r++) {
    var i = n[r];
    try {
      var s = e, o = t, l = o;
      e: for (; l !== null; ) {
        switch (l.tag) {
          case 5:
            ae = l.stateNode, Xe = false;
            break e;
          case 3:
            ae = l.stateNode.containerInfo, Xe = true;
            break e;
          case 4:
            ae = l.stateNode.containerInfo, Xe = true;
            break e;
        }
        l = l.return;
      }
      if (ae === null) throw Error(P(160));
      Rd(s, o, i), ae = null, Xe = false;
      var a = i.alternate;
      a !== null && (a.return = null), i.return = null;
    } catch (u) {
      X(i, t, u);
    }
  }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) Nd(t, e), t = t.sibling;
}
function Nd(e, t) {
  var n = e.alternate, r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (Ze(t, e), st(e), r & 4) {
        try {
          Gr(3, e, e.return), ms(3, e);
        } catch (v) {
          X(e, e.return, v);
        }
        try {
          Gr(5, e, e.return);
        } catch (v) {
          X(e, e.return, v);
        }
      }
      break;
    case 1:
      Ze(t, e), st(e), r & 512 && n !== null && Gn(n, n.return);
      break;
    case 5:
      if (Ze(t, e), st(e), r & 512 && n !== null && Gn(n, n.return), e.flags & 32) {
        var i = e.stateNode;
        try {
          hr(i, "");
        } catch (v) {
          X(e, e.return, v);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var s = e.memoizedProps, o = n !== null ? n.memoizedProps : s, l = e.type, a = e.updateQueue;
        if (e.updateQueue = null, a !== null) try {
          l === "input" && s.type === "radio" && s.name != null && lc(i, s), Ro(l, o);
          var u = Ro(l, s);
          for (o = 0; o < a.length; o += 2) {
            var c = a[o], f = a[o + 1];
            c === "style" ? mc(i, f) : c === "dangerouslySetInnerHTML" ? hc(i, f) : c === "children" ? hr(i, f) : mo(i, c, f, u);
          }
          switch (l) {
            case "input":
              Ao(i, s);
              break;
            case "textarea":
              cc(i, s);
              break;
            case "select":
              var d = i._wrapperState.wasMultiple;
              i._wrapperState.wasMultiple = !!s.multiple;
              var g = s.value;
              g != null ? En(i, !!s.multiple, g, false) : d !== !!s.multiple && (s.defaultValue != null ? En(i, !!s.multiple, s.defaultValue, true) : En(i, !!s.multiple, s.multiple ? [] : "", false));
          }
          i[Or] = s;
        } catch (v) {
          X(e, e.return, v);
        }
      }
      break;
    case 6:
      if (Ze(t, e), st(e), r & 4) {
        if (e.stateNode === null) throw Error(P(162));
        i = e.stateNode, s = e.memoizedProps;
        try {
          i.nodeValue = s;
        } catch (v) {
          X(e, e.return, v);
        }
      }
      break;
    case 3:
      if (Ze(t, e), st(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
        Pr(t.containerInfo);
      } catch (v) {
        X(e, e.return, v);
      }
      break;
    case 4:
      Ze(t, e), st(e);
      break;
    case 13:
      Ze(t, e), st(e), i = e.child, i.flags & 8192 && (s = i.memoizedState !== null, i.stateNode.isHidden = s, !s || i.alternate !== null && i.alternate.memoizedState !== null || (ia = b())), r & 4 && _d(e);
      break;
    case 22:
      if (c = n !== null && n.memoizedState !== null, e.mode & 1 ? (pe = (u = pe) || c, Ze(t, e), pe = u) : Ze(t, e), st(e), r & 8192) {
        if (u = e.memoizedState !== null, (e.stateNode.isHidden = u) && !c && e.mode & 1) for (M = e, c = e.child; c !== null; ) {
          for (f = M = c; M !== null; ) {
            switch (d = M, g = d.child, d.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Gr(4, d, d.return);
                break;
              case 1:
                Gn(d, d.return);
                var y = d.stateNode;
                if (typeof y.componentWillUnmount == "function") {
                  r = d, n = d.return;
                  try {
                    t = r, y.props = t.memoizedProps, y.state = t.memoizedState, y.componentWillUnmount();
                  } catch (v) {
                    X(r, n, v);
                  }
                }
                break;
              case 5:
                Gn(d, d.return);
                break;
              case 22:
                if (d.memoizedState !== null) {
                  Id(f);
                  continue;
                }
            }
            g !== null ? (g.return = d, M = g) : Id(f);
          }
          c = c.sibling;
        }
        e: for (c = null, f = e; ; ) {
          if (f.tag === 5) {
            if (c === null) {
              c = f;
              try {
                i = f.stateNode, u ? (s = i.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none") : (l = f.stateNode, a = f.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null, l.style.display = pc("display", o));
              } catch (v) {
                X(e, e.return, v);
              }
            }
          } else if (f.tag === 6) {
            if (c === null) try {
              f.stateNode.nodeValue = u ? "" : f.memoizedProps;
            } catch (v) {
              X(e, e.return, v);
            }
          } else if ((f.tag !== 22 && f.tag !== 23 || f.memoizedState === null || f === e) && f.child !== null) {
            f.child.return = f, f = f.child;
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            c === f && (c = null), f = f.return;
          }
          c === f && (c = null), f.sibling.return = f.return, f = f.sibling;
        }
      }
      break;
    case 19:
      Ze(t, e), st(e), r & 4 && _d(e);
      break;
    case 21:
      break;
    default:
      Ze(t, e), st(e);
  }
}
function st(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Ld(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(P(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (hr(i, ""), r.flags &= -33);
          var s = Vd(e);
          ta(e, s, i);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo, l = Vd(e);
          ea(e, l, o);
          break;
        default:
          throw Error(P(161));
      }
    } catch (a) {
      X(e, e.return, a);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Pv(e, t, n) {
  M = e, Od(e);
}
function Od(e, t, n) {
  for (var r = (e.mode & 1) !== 0; M !== null; ) {
    var i = M, s = i.child;
    if (i.tag === 22 && r) {
      var o = i.memoizedState !== null || ps;
      if (!o) {
        var l = i.alternate, a = l !== null && l.memoizedState !== null || pe;
        l = ps;
        var u = pe;
        if (ps = o, (pe = a) && !u) for (M = i; M !== null; ) o = M, a = o.child, o.tag === 22 && o.memoizedState !== null ? zd(i) : a !== null ? (a.return = o, M = a) : zd(i);
        for (; s !== null; ) M = s, Od(s), s = s.sibling;
        M = i, ps = l, pe = u;
      }
      Fd(e);
    } else i.subtreeFlags & 8772 && s !== null ? (s.return = i, M = s) : Fd(e);
  }
}
function Fd(e) {
  for (; M !== null; ) {
    var t = M;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            pe || ms(5, t);
            break;
          case 1:
            var r = t.stateNode;
            if (t.flags & 4 && !pe) if (n === null) r.componentDidMount();
            else {
              var i = t.elementType === t.type ? n.memoizedProps : Ye(t.type, n.memoizedProps);
              r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
            }
            var s = t.updateQueue;
            s !== null && If(t, s, r);
            break;
          case 3:
            var o = t.updateQueue;
            if (o !== null) {
              if (n = null, t.child !== null) switch (t.child.tag) {
                case 5:
                  n = t.child.stateNode;
                  break;
                case 1:
                  n = t.child.stateNode;
              }
              If(t, o, n);
            }
            break;
          case 5:
            var l = t.stateNode;
            if (n === null && t.flags & 4) {
              n = l;
              var a = t.memoizedProps;
              switch (t.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  a.autoFocus && n.focus();
                  break;
                case "img":
                  a.src && (n.src = a.src);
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
              var u = t.alternate;
              if (u !== null) {
                var c = u.memoizedState;
                if (c !== null) {
                  var f = c.dehydrated;
                  f !== null && Pr(f);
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
            throw Error(P(163));
        }
        pe || t.flags & 512 && bl(t);
      } catch (d) {
        X(t, t.return, d);
      }
    }
    if (t === e) {
      M = null;
      break;
    }
    if (n = t.sibling, n !== null) {
      n.return = t.return, M = n;
      break;
    }
    M = t.return;
  }
}
function Id(e) {
  for (; M !== null; ) {
    var t = M;
    if (t === e) {
      M = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return, M = n;
      break;
    }
    M = t.return;
  }
}
function zd(e) {
  for (; M !== null; ) {
    var t = M;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            ms(4, t);
          } catch (a) {
            X(t, n, a);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (a) {
              X(t, i, a);
            }
          }
          var s = t.return;
          try {
            bl(t);
          } catch (a) {
            X(t, s, a);
          }
          break;
        case 5:
          var o = t.return;
          try {
            bl(t);
          } catch (a) {
            X(t, o, a);
          }
      }
    } catch (a) {
      X(t, t.return, a);
    }
    if (t === e) {
      M = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      l.return = t.return, M = l;
      break;
    }
    M = t.return;
  }
}
var Ev = Math.ceil, gs = mt.ReactCurrentDispatcher, na = mt.ReactCurrentOwner, Be = mt.ReactCurrentBatchConfig, O = 0, oe = null, ee = null, ue = 0, Ve = 0, Qn = _t(0), re = 0, Qr = null, on = 0, ys = 0, ra = 0, Yr = null, Pe = null, ia = 0, Yn = 1 / 0, Tt = null, vs = false, sa = null, jt = null, ws = false, Bt = null, Ss = 0, Xr = 0, oa = null, xs = -1, ks = 0;
function we() {
  return O & 6 ? b() : xs !== -1 ? xs : xs = b();
}
function Ut(e) {
  return e.mode & 1 ? O & 2 && ue !== 0 ? ue & -ue : av.transition !== null ? (ks === 0 && (ks = Lc()), ks) : (e = I, e !== 0 || (e = window.event, e = e === void 0 ? 16 : jc(e.type)), e) : 1;
}
function qe(e, t, n, r) {
  if (50 < Xr) throw Xr = 0, oa = null, Error(P(185));
  wr(e, n, r), (!(O & 2) || e !== oe) && (e === oe && (!(O & 2) && (ys |= n), re === 4 && $t(e, ue)), Ee(e, r), n === 1 && O === 0 && !(t.mode & 1) && (Yn = b() + 500, Zi && Ot()));
}
function Ee(e, t) {
  var n = e.callbackNode;
  ay(e, t);
  var r = Vi(e, e === oe ? ue : 0);
  if (r === 0) n !== null && Ac(n), e.callbackNode = null, e.callbackPriority = 0;
  else if (t = r & -r, e.callbackPriority !== t) {
    if (n != null && Ac(n), t === 1) e.tag === 0 ? lv(Bd.bind(null, e)) : Ef(Bd.bind(null, e)), rv(function() {
      !(O & 6) && Ot();
    }), n = null;
    else {
      switch (Vc(r)) {
        case 1:
          n = jo;
          break;
        case 4:
          n = Mc;
          break;
        case 16:
          n = Ai;
          break;
        case 536870912:
          n = Dc;
          break;
        default:
          n = Ai;
      }
      n = Yd(n, jd.bind(null, e));
    }
    e.callbackPriority = t, e.callbackNode = n;
  }
}
function jd(e, t) {
  if (xs = -1, ks = 0, O & 6) throw Error(P(327));
  var n = e.callbackNode;
  if (Xn() && e.callbackNode !== n) return null;
  var r = Vi(e, e === oe ? ue : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ts(e, r);
  else {
    t = r;
    var i = O;
    O |= 2;
    var s = $d();
    (oe !== e || ue !== t) && (Tt = null, Yn = b() + 500, an(e, t));
    do
      try {
        Mv();
        break;
      } catch (l) {
        Ud(e, l);
      }
    while (true);
    Pl(), gs.current = s, O = i, ee !== null ? t = 0 : (oe = null, ue = 0, t = re);
  }
  if (t !== 0) {
    if (t === 2 && (i = Bo(e), i !== 0 && (r = i, t = la(e, i))), t === 1) throw n = Qr, an(e, 0), $t(e, r), Ee(e, b()), n;
    if (t === 6) $t(e, r);
    else {
      if (i = e.current.alternate, !(r & 30) && !Cv(i) && (t = Ts(e, r), t === 2 && (s = Bo(e), s !== 0 && (r = s, t = la(e, s))), t === 1)) throw n = Qr, an(e, 0), $t(e, r), Ee(e, b()), n;
      switch (e.finishedWork = i, e.finishedLanes = r, t) {
        case 0:
        case 1:
          throw Error(P(345));
        case 2:
          un(e, Pe, Tt);
          break;
        case 3:
          if ($t(e, r), (r & 130023424) === r && (t = ia + 500 - b(), 10 < t)) {
            if (Vi(e, 0) !== 0) break;
            if (i = e.suspendedLanes, (i & r) !== r) {
              we(), e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = hl(un.bind(null, e, Pe, Tt), t);
            break;
          }
          un(e, Pe, Tt);
          break;
        case 4:
          if ($t(e, r), (r & 4194240) === r) break;
          for (t = e.eventTimes, i = -1; 0 < r; ) {
            var o = 31 - Ke(r);
            s = 1 << o, o = t[o], o > i && (i = o), r &= ~s;
          }
          if (r = i, r = b() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Ev(r / 1960)) - r, 10 < r) {
            e.timeoutHandle = hl(un.bind(null, e, Pe, Tt), r);
            break;
          }
          un(e, Pe, Tt);
          break;
        case 5:
          un(e, Pe, Tt);
          break;
        default:
          throw Error(P(329));
      }
    }
  }
  return Ee(e, b()), e.callbackNode === n ? jd.bind(null, e) : null;
}
function la(e, t) {
  var n = Yr;
  return e.current.memoizedState.isDehydrated && (an(e, t).flags |= 256), e = Ts(e, t), e !== 2 && (t = Pe, Pe = n, t !== null && aa(t)), e;
}
function aa(e) {
  Pe === null ? Pe = e : Pe.push.apply(Pe, e);
}
function Cv(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
        var i = n[r], s = i.getSnapshot;
        i = i.value;
        try {
          if (!Ge(s(), i)) return false;
        } catch {
          return false;
        }
      }
    }
    if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return true;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
  }
  return true;
}
function $t(e, t) {
  for (t &= ~ra, t &= ~ys, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
    var n = 31 - Ke(t), r = 1 << n;
    e[n] = -1, t &= ~r;
  }
}
function Bd(e) {
  if (O & 6) throw Error(P(327));
  Xn();
  var t = Vi(e, 0);
  if (!(t & 1)) return Ee(e, b()), null;
  var n = Ts(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Bo(e);
    r !== 0 && (t = r, n = la(e, r));
  }
  if (n === 1) throw n = Qr, an(e, 0), $t(e, t), Ee(e, b()), n;
  if (n === 6) throw Error(P(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = t, un(e, Pe, Tt), Ee(e, b()), null;
}
function ua(e, t) {
  var n = O;
  O |= 1;
  try {
    return e(t);
  } finally {
    O = n, O === 0 && (Yn = b() + 500, Zi && Ot());
  }
}
function ln(e) {
  Bt !== null && Bt.tag === 0 && !(O & 6) && Xn();
  var t = O;
  O |= 1;
  var n = Be.transition, r = I;
  try {
    if (Be.transition = null, I = 1, e) return e();
  } finally {
    I = r, Be.transition = n, O = t, !(O & 6) && Ot();
  }
}
function ca() {
  Ve = Qn.current, $(Qn);
}
function an(e, t) {
  e.finishedWork = null, e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1 && (e.timeoutHandle = -1, nv(n)), ee !== null) for (n = ee.return; n !== null; ) {
    var r = n;
    switch (wl(r), r.tag) {
      case 1:
        r = r.type.childContextTypes, r != null && Yi();
        break;
      case 3:
        Hn(), $(xe), $(fe), Rl();
        break;
      case 5:
        Ll(r);
        break;
      case 4:
        Hn();
        break;
      case 13:
        $(Q);
        break;
      case 19:
        $(Q);
        break;
      case 10:
        El(r.type._context);
        break;
      case 22:
      case 23:
        ca();
    }
    n = n.return;
  }
  if (oe = e, ee = e = Wt(e.current, null), ue = Ve = t, re = 0, Qr = null, ra = ys = on = 0, Pe = Yr = null, nn !== null) {
    for (t = 0; t < nn.length; t++) if (n = nn[t], r = n.interleaved, r !== null) {
      n.interleaved = null;
      var i = r.next, s = n.pending;
      if (s !== null) {
        var o = s.next;
        s.next = i, r.next = o;
      }
      n.pending = r;
    }
    nn = null;
  }
  return e;
}
function Ud(e, t) {
  do {
    var n = ee;
    try {
      if (Pl(), os.current = cs, ls) {
        for (var r = Y.memoizedState; r !== null; ) {
          var i = r.queue;
          i !== null && (i.pending = null), r = r.next;
        }
        ls = false;
      }
      if (sn = 0, se = ne = Y = null, Ur = false, $r = 0, na.current = null, n === null || n.return === null) {
        re = 1, Qr = t, ee = null;
        break;
      }
      e: {
        var s = e, o = n.return, l = n, a = t;
        if (t = ue, l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
          var u = a, c = l, f = c.tag;
          if (!(c.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var d = c.alternate;
            d ? (c.updateQueue = d.updateQueue, c.memoizedState = d.memoizedState, c.lanes = d.lanes) : (c.updateQueue = null, c.memoizedState = null);
          }
          var g = dd(o);
          if (g !== null) {
            g.flags &= -257, hd(g, o, l, s, t), g.mode & 1 && fd(s, u, t), t = g, a = u;
            var y = t.updateQueue;
            if (y === null) {
              var v = /* @__PURE__ */ new Set();
              v.add(a), t.updateQueue = v;
            } else y.add(a);
            break e;
          } else {
            if (!(t & 1)) {
              fd(s, u, t), fa();
              break e;
            }
            a = Error(P(426));
          }
        } else if (H && l.mode & 1) {
          var x = dd(o);
          if (x !== null) {
            !(x.flags & 65536) && (x.flags |= 256), hd(x, o, l, s, t), kl(Kn(a, l));
            break e;
          }
        }
        s = a = Kn(a, l), re !== 4 && (re = 2), Yr === null ? Yr = [s] : Yr.push(s), s = o;
        do {
          switch (s.tag) {
            case 3:
              s.flags |= 65536, t &= -t, s.lanes |= t;
              var p = ud(s, a, t);
              Ff(s, p);
              break e;
            case 1:
              l = a;
              var h = s.type, m = s.stateNode;
              if (!(s.flags & 128) && (typeof h.getDerivedStateFromError == "function" || m !== null && typeof m.componentDidCatch == "function" && (jt === null || !jt.has(m)))) {
                s.flags |= 65536, t &= -t, s.lanes |= t;
                var w = cd(s, l, t);
                Ff(s, w);
                break e;
              }
          }
          s = s.return;
        } while (s !== null);
      }
      Hd(n);
    } catch (S) {
      t = S, ee === n && n !== null && (ee = n = n.return);
      continue;
    }
    break;
  } while (true);
}
function $d() {
  var e = gs.current;
  return gs.current = cs, e === null ? cs : e;
}
function fa() {
  (re === 0 || re === 3 || re === 2) && (re = 4), oe === null || !(on & 268435455) && !(ys & 268435455) || $t(oe, ue);
}
function Ts(e, t) {
  var n = O;
  O |= 2;
  var r = $d();
  (oe !== e || ue !== t) && (Tt = null, an(e, t));
  do
    try {
      Av();
      break;
    } catch (i) {
      Ud(e, i);
    }
  while (true);
  if (Pl(), O = n, gs.current = r, ee !== null) throw Error(P(261));
  return oe = null, ue = 0, re;
}
function Av() {
  for (; ee !== null; ) Wd(ee);
}
function Mv() {
  for (; ee !== null && !bg(); ) Wd(ee);
}
function Wd(e) {
  var t = Qd(e.alternate, e, Ve);
  e.memoizedProps = e.pendingProps, t === null ? Hd(e) : ee = t, na.current = null;
}
function Hd(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (e = t.return, t.flags & 32768) {
      if (n = xv(n, t), n !== null) {
        n.flags &= 32767, ee = n;
        return;
      }
      if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
      else {
        re = 6, ee = null;
        return;
      }
    } else if (n = Sv(n, t, Ve), n !== null) {
      ee = n;
      return;
    }
    if (t = t.sibling, t !== null) {
      ee = t;
      return;
    }
    ee = t = e;
  } while (t !== null);
  re === 0 && (re = 5);
}
function un(e, t, n) {
  var r = I, i = Be.transition;
  try {
    Be.transition = null, I = 1, Dv(e, t, n, r);
  } finally {
    Be.transition = i, I = r;
  }
  return null;
}
function Dv(e, t, n, r) {
  do
    Xn();
  while (Bt !== null);
  if (O & 6) throw Error(P(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(P(177));
  e.callbackNode = null, e.callbackPriority = 0;
  var s = n.lanes | n.childLanes;
  if (uy(e, s), e === oe && (ee = oe = null, ue = 0), !(n.subtreeFlags & 2064) && !(n.flags & 2064) || ws || (ws = true, Yd(Ai, function() {
    return Xn(), null;
  })), s = (n.flags & 15990) !== 0, n.subtreeFlags & 15990 || s) {
    s = Be.transition, Be.transition = null;
    var o = I;
    I = 1;
    var l = O;
    O |= 4, na.current = null, Tv(e, n), Nd(n, e), Xy(fl), Ni = !!cl, fl = cl = null, e.current = n, Pv(n), ey(), O = l, I = o, Be.transition = s;
  } else e.current = n;
  if (ws && (ws = false, Bt = e, Ss = i), s = e.pendingLanes, s === 0 && (jt = null), ry(n.stateNode), Ee(e, b()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) i = t[n], r(i.value, { componentStack: i.stack, digest: i.digest });
  if (vs) throw vs = false, e = sa, sa = null, e;
  return Ss & 1 && e.tag !== 0 && Xn(), s = e.pendingLanes, s & 1 ? e === oa ? Xr++ : (Xr = 0, oa = e) : Xr = 0, Ot(), null;
}
function Xn() {
  if (Bt !== null) {
    var e = Vc(Ss), t = Be.transition, n = I;
    try {
      if (Be.transition = null, I = 16 > e ? 16 : e, Bt === null) var r = false;
      else {
        if (e = Bt, Bt = null, Ss = 0, O & 6) throw Error(P(331));
        var i = O;
        for (O |= 4, M = e.current; M !== null; ) {
          var s = M, o = s.child;
          if (M.flags & 16) {
            var l = s.deletions;
            if (l !== null) {
              for (var a = 0; a < l.length; a++) {
                var u = l[a];
                for (M = u; M !== null; ) {
                  var c = M;
                  switch (c.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Gr(8, c, s);
                  }
                  var f = c.child;
                  if (f !== null) f.return = c, M = f;
                  else for (; M !== null; ) {
                    c = M;
                    var d = c.sibling, g = c.return;
                    if (Dd(c), c === u) {
                      M = null;
                      break;
                    }
                    if (d !== null) {
                      d.return = g, M = d;
                      break;
                    }
                    M = g;
                  }
                }
              }
              var y = s.alternate;
              if (y !== null) {
                var v = y.child;
                if (v !== null) {
                  y.child = null;
                  do {
                    var x = v.sibling;
                    v.sibling = null, v = x;
                  } while (v !== null);
                }
              }
              M = s;
            }
          }
          if (s.subtreeFlags & 2064 && o !== null) o.return = s, M = o;
          else e: for (; M !== null; ) {
            if (s = M, s.flags & 2048) switch (s.tag) {
              case 0:
              case 11:
              case 15:
                Gr(9, s, s.return);
            }
            var p = s.sibling;
            if (p !== null) {
              p.return = s.return, M = p;
              break e;
            }
            M = s.return;
          }
        }
        var h = e.current;
        for (M = h; M !== null; ) {
          o = M;
          var m = o.child;
          if (o.subtreeFlags & 2064 && m !== null) m.return = o, M = m;
          else e: for (o = h; M !== null; ) {
            if (l = M, l.flags & 2048) try {
              switch (l.tag) {
                case 0:
                case 11:
                case 15:
                  ms(9, l);
              }
            } catch (S) {
              X(l, l.return, S);
            }
            if (l === o) {
              M = null;
              break e;
            }
            var w = l.sibling;
            if (w !== null) {
              w.return = l.return, M = w;
              break e;
            }
            M = l.return;
          }
        }
        if (O = i, Ot(), tt && typeof tt.onPostCommitFiberRoot == "function") try {
          tt.onPostCommitFiberRoot(Mi, e);
        } catch {
        }
        r = true;
      }
      return r;
    } finally {
      I = n, Be.transition = t;
    }
  }
  return false;
}
function Kd(e, t, n) {
  t = Kn(n, t), t = ud(e, t, 1), e = It(e, t, 1), t = we(), e !== null && (wr(e, 1, t), Ee(e, t));
}
function X(e, t, n) {
  if (e.tag === 3) Kd(e, e, n);
  else for (; t !== null; ) {
    if (t.tag === 3) {
      Kd(t, e, n);
      break;
    } else if (t.tag === 1) {
      var r = t.stateNode;
      if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (jt === null || !jt.has(r))) {
        e = Kn(n, e), e = cd(t, e, 1), t = It(t, e, 1), e = we(), t !== null && (wr(t, 1, e), Ee(t, e));
        break;
      }
    }
    t = t.return;
  }
}
function Lv(e, t, n) {
  var r = e.pingCache;
  r !== null && r.delete(t), t = we(), e.pingedLanes |= e.suspendedLanes & n, oe === e && (ue & n) === n && (re === 4 || re === 3 && (ue & 130023424) === ue && 500 > b() - ia ? an(e, 0) : ra |= n), Ee(e, t);
}
function Gd(e, t) {
  t === 0 && (e.mode & 1 ? (t = Li, Li <<= 1, !(Li & 130023424) && (Li = 4194304)) : t = 1);
  var n = we();
  e = St(e, t), e !== null && (wr(e, t, n), Ee(e, n));
}
function Vv(e) {
  var t = e.memoizedState, n = 0;
  t !== null && (n = t.retryLane), Gd(e, n);
}
function Rv(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode, i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(P(314));
  }
  r !== null && r.delete(t), Gd(e, n);
}
var Qd;
Qd = function(e, t, n) {
  if (e !== null) if (e.memoizedProps !== t.pendingProps || xe.current) Te = true;
  else {
    if (!(e.lanes & n) && !(t.flags & 128)) return Te = false, wv(e, t, n);
    Te = !!(e.flags & 131072);
  }
  else Te = false, H && t.flags & 1048576 && Cf(t, Ji, t.index);
  switch (t.lanes = 0, t.tag) {
    case 2:
      var r = t.type;
      hs(e, t), e = t.pendingProps;
      var i = In(t, fe.current);
      Wn(t, n), i = Ol(null, t, r, e, i, n);
      var s = Fl();
      return t.flags |= 1, typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, ke(r) ? (s = true, Xi(t)) : s = false, t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, Ml(t), i.updater = fs, t.stateNode = i, i._reactInternals = t, $l(t, r, e, n), t = Gl(null, t, r, true, s, n)) : (t.tag = 0, H && s && vl(t), ve(null, t, i, n), t = t.child), t;
    case 16:
      r = t.elementType;
      e: {
        switch (hs(e, t), e = t.pendingProps, i = r._init, r = i(r._payload), t.type = r, i = t.tag = Nv(r), e = Ye(r, e), i) {
          case 0:
            t = Kl(null, t, r, e, n);
            break e;
          case 1:
            t = wd(null, t, r, e, n);
            break e;
          case 11:
            t = pd(null, t, r, e, n);
            break e;
          case 14:
            t = md(null, t, r, Ye(r.type, e), n);
            break e;
        }
        throw Error(P(306, r, ""));
      }
      return t;
    case 0:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ye(r, i), Kl(e, t, r, i, n);
    case 1:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ye(r, i), wd(e, t, r, i, n);
    case 3:
      e: {
        if (Sd(t), e === null) throw Error(P(387));
        r = t.pendingProps, s = t.memoizedState, i = s.element, Of(e, t), is(t, r, null, n);
        var o = t.memoizedState;
        if (r = o.element, s.isDehydrated) if (s = { element: r, isDehydrated: false, cache: o.cache, pendingSuspenseBoundaries: o.pendingSuspenseBoundaries, transitions: o.transitions }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
          i = Kn(Error(P(423)), t), t = xd(e, t, r, n, i);
          break e;
        } else if (r !== i) {
          i = Kn(Error(P(424)), t), t = xd(e, t, r, n, i);
          break e;
        } else for (Le = Rt(t.stateNode.containerInfo.firstChild), De = t, H = true, Qe = null, n = _f(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
        else {
          if (Bn(), r === i) {
            t = kt(e, t, n);
            break e;
          }
          ve(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return zf(t), e === null && xl(t), r = t.type, i = t.pendingProps, s = e !== null ? e.memoizedProps : null, o = i.children, dl(r, i) ? o = null : s !== null && dl(r, s) && (t.flags |= 32), vd(e, t), ve(e, t, o, n), t.child;
    case 6:
      return e === null && xl(t), null;
    case 13:
      return kd(e, t, n);
    case 4:
      return Dl(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Un(t, null, r, n) : ve(e, t, r, n), t.child;
    case 11:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ye(r, i), pd(e, t, r, i, n);
    case 7:
      return ve(e, t, t.pendingProps, n), t.child;
    case 8:
      return ve(e, t, t.pendingProps.children, n), t.child;
    case 12:
      return ve(e, t, t.pendingProps.children, n), t.child;
    case 10:
      e: {
        if (r = t.type._context, i = t.pendingProps, s = t.memoizedProps, o = i.value, B(ts, r._currentValue), r._currentValue = o, s !== null) if (Ge(s.value, o)) {
          if (s.children === i.children && !xe.current) {
            t = kt(e, t, n);
            break e;
          }
        } else for (s = t.child, s !== null && (s.return = t); s !== null; ) {
          var l = s.dependencies;
          if (l !== null) {
            o = s.child;
            for (var a = l.firstContext; a !== null; ) {
              if (a.context === r) {
                if (s.tag === 1) {
                  a = xt(-1, n & -n), a.tag = 2;
                  var u = s.updateQueue;
                  if (u !== null) {
                    u = u.shared;
                    var c = u.pending;
                    c === null ? a.next = a : (a.next = c.next, c.next = a), u.pending = a;
                  }
                }
                s.lanes |= n, a = s.alternate, a !== null && (a.lanes |= n), Cl(s.return, n, t), l.lanes |= n;
                break;
              }
              a = a.next;
            }
          } else if (s.tag === 10) o = s.type === t.type ? null : s.child;
          else if (s.tag === 18) {
            if (o = s.return, o === null) throw Error(P(341));
            o.lanes |= n, l = o.alternate, l !== null && (l.lanes |= n), Cl(o, n, t), o = s.sibling;
          } else o = s.child;
          if (o !== null) o.return = s;
          else for (o = s; o !== null; ) {
            if (o === t) {
              o = null;
              break;
            }
            if (s = o.sibling, s !== null) {
              s.return = o.return, o = s;
              break;
            }
            o = o.return;
          }
          s = o;
        }
        ve(e, t, i.children, n), t = t.child;
      }
      return t;
    case 9:
      return i = t.type, r = t.pendingProps.children, Wn(t, n), i = ze(i), r = r(i), t.flags |= 1, ve(e, t, r, n), t.child;
    case 14:
      return r = t.type, i = Ye(r, t.pendingProps), i = Ye(r.type, i), md(e, t, r, i, n);
    case 15:
      return gd(e, t, t.type, t.pendingProps, n);
    case 17:
      return r = t.type, i = t.pendingProps, i = t.elementType === r ? i : Ye(r, i), hs(e, t), t.tag = 1, ke(r) ? (e = true, Xi(t)) : e = false, Wn(t, n), ld(t, r, i), $l(t, r, i, n), Gl(null, t, r, true, e, n);
    case 19:
      return Pd(e, t, n);
    case 22:
      return yd(e, t, n);
  }
  throw Error(P(156, t.tag));
};
function Yd(e, t) {
  return Cc(e, t);
}
function _v(e, t, n, r) {
  this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
}
function Ue(e, t, n, r) {
  return new _v(e, t, n, r);
}
function da(e) {
  return e = e.prototype, !(!e || !e.isReactComponent);
}
function Nv(e) {
  if (typeof e == "function") return da(e) ? 1 : 0;
  if (e != null) {
    if (e = e.$$typeof, e === vo) return 11;
    if (e === xo) return 14;
  }
  return 2;
}
function Wt(e, t) {
  var n = e.alternate;
  return n === null ? (n = Ue(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
}
function Ps(e, t, n, r, i, s) {
  var o = 2;
  if (r = e, typeof e == "function") da(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else e: switch (e) {
    case Pn:
      return cn(n.children, i, s, t);
    case go:
      o = 8, i |= 8;
      break;
    case yo:
      return e = Ue(12, n, t, i | 2), e.elementType = yo, e.lanes = s, e;
    case wo:
      return e = Ue(13, n, t, i), e.elementType = wo, e.lanes = s, e;
    case So:
      return e = Ue(19, n, t, i), e.elementType = So, e.lanes = s, e;
    case nc:
      return Es(n, i, s, t);
    default:
      if (typeof e == "object" && e !== null) switch (e.$$typeof) {
        case ec:
          o = 10;
          break e;
        case tc:
          o = 9;
          break e;
        case vo:
          o = 11;
          break e;
        case xo:
          o = 14;
          break e;
        case Pt:
          o = 16, r = null;
          break e;
      }
      throw Error(P(130, e == null ? e : typeof e, ""));
  }
  return t = Ue(o, n, t, i), t.elementType = e, t.type = r, t.lanes = s, t;
}
function cn(e, t, n, r) {
  return e = Ue(7, e, r, t), e.lanes = n, e;
}
function Es(e, t, n, r) {
  return e = Ue(22, e, r, t), e.elementType = nc, e.lanes = n, e.stateNode = { isHidden: false }, e;
}
function ha(e, t, n) {
  return e = Ue(6, e, null, t), e.lanes = n, e;
}
function pa(e, t, n) {
  return t = Ue(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
}
function Ov(e, t, n, r, i) {
  this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Uo(0), this.expirationTimes = Uo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Uo(0), this.identifierPrefix = r, this.onRecoverableError = i, this.mutableSourceEagerHydrationData = null;
}
function ma(e, t, n, r, i, s, o, l, a) {
  return e = new Ov(e, t, n, l, a), t === 1 ? (t = 1, s === true && (t |= 8)) : t = 0, s = Ue(3, null, null, t), e.current = s, s.stateNode = e, s.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ml(s), e;
}
function Fv(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return { $$typeof: Tn, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
}
function Xd(e) {
  if (!e) return Nt;
  e = e._reactInternals;
  e: {
    if (qt(e) !== e || e.tag !== 1) throw Error(P(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ke(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(P(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ke(n)) return Tf(e, n, t);
  }
  return t;
}
function Zd(e, t, n, r, i, s, o, l, a) {
  return e = ma(n, r, true, e, i, s, o, l, a), e.context = Xd(null), n = e.current, r = we(), i = Ut(n), s = xt(r, i), s.callback = t ?? null, It(n, s, i), e.current.lanes = i, wr(e, i, r), Ee(e, r), e;
}
function Cs(e, t, n, r) {
  var i = t.current, s = we(), o = Ut(i);
  return n = Xd(n), t.context === null ? t.context = n : t.pendingContext = n, t = xt(s, o), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = It(i, t, o), e !== null && (qe(e, i, o, s), rs(e, i, o)), o;
}
function As(e) {
  if (e = e.current, !e.child) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function qd(e, t) {
  if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function ga(e, t) {
  qd(e, t), (e = e.alternate) && qd(e, t);
}
function Iv() {
  return null;
}
var Jd = typeof reportError == "function" ? reportError : function(e) {
  console.error(e);
};
function ya(e) {
  this._internalRoot = e;
}
Ms.prototype.render = ya.prototype.render = function(e) {
  var t = this._internalRoot;
  if (t === null) throw Error(P(409));
  Cs(e, t, null, null);
}, Ms.prototype.unmount = ya.prototype.unmount = function() {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    ln(function() {
      Cs(null, e, null, null);
    }), t[gt] = null;
  }
};
function Ms(e) {
  this._internalRoot = e;
}
Ms.prototype.unstable_scheduleHydration = function(e) {
  if (e) {
    var t = Nc();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Dt.length && t !== 0 && t < Dt[n].priority; n++) ;
    Dt.splice(n, 0, e), n === 0 && Ic(e);
  }
};
function va(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
}
function Ds(e) {
  return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
}
function bd() {
}
function zv(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var s = r;
      r = function() {
        var u = As(o);
        s.call(u);
      };
    }
    var o = Zd(t, r, e, 0, null, false, false, "", bd);
    return e._reactRootContainer = o, e[gt] = o.current, _r(e.nodeType === 8 ? e.parentNode : e), ln(), o;
  }
  for (; i = e.lastChild; ) e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function() {
      var u = As(a);
      l.call(u);
    };
  }
  var a = ma(e, 0, false, null, null, false, false, "", bd);
  return e._reactRootContainer = a, e[gt] = a.current, _r(e.nodeType === 8 ? e.parentNode : e), ln(function() {
    Cs(t, a, n, r);
  }), a;
}
function Ls(e, t, n, r, i) {
  var s = n._reactRootContainer;
  if (s) {
    var o = s;
    if (typeof i == "function") {
      var l = i;
      i = function() {
        var a = As(o);
        l.call(a);
      };
    }
    Cs(t, o, e, i);
  } else o = zv(n, t, e, i, r);
  return As(o);
}
Rc = function(e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = vr(t.pendingLanes);
        n !== 0 && ($o(t, n | 1), Ee(t, b()), !(O & 6) && (Yn = b() + 500, Ot()));
      }
      break;
    case 13:
      ln(function() {
        var r = St(e, 1);
        if (r !== null) {
          var i = we();
          qe(r, e, 1, i);
        }
      }), ga(e, 1);
  }
}, Wo = function(e) {
  if (e.tag === 13) {
    var t = St(e, 134217728);
    if (t !== null) {
      var n = we();
      qe(t, e, 134217728, n);
    }
    ga(e, 134217728);
  }
}, _c = function(e) {
  if (e.tag === 13) {
    var t = Ut(e), n = St(e, t);
    if (n !== null) {
      var r = we();
      qe(n, e, t, r);
    }
    ga(e, t);
  }
}, Nc = function() {
  return I;
}, Oc = function(e, t) {
  var n = I;
  try {
    return I = e, t();
  } finally {
    I = n;
  }
}, Oo = function(e, t, n) {
  switch (t) {
    case "input":
      if (Ao(e, n), t = n.name, n.type === "radio" && t != null) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Qi(r);
            if (!i) throw Error(P(90));
            sc(r), Ao(r, i);
          }
        }
      }
      break;
    case "textarea":
      cc(e, n);
      break;
    case "select":
      t = n.value, t != null && En(e, !!n.multiple, t, false);
  }
}, wc = ua, Sc = ln;
var jv = { usingClientEntryPoint: false, Events: [Fr, On, Qi, yc, vc, ua] }, Zr = { findFiberByHostInstance: Jt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Bv = { bundleType: Zr.bundleType, version: Zr.version, rendererPackageName: Zr.rendererPackageName, rendererConfig: Zr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: mt.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
  return e = Pc(e), e === null ? null : e.stateNode;
}, findFiberByHostInstance: Zr.findFiberByHostInstance || Iv, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Vs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Vs.isDisabled && Vs.supportsFiber) try {
    Mi = Vs.inject(Bv), tt = Vs;
  } catch {
  }
}
Ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jv, Ce.createPortal = function(e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!va(t)) throw Error(P(200));
  return Fv(e, t, null, n);
}, Ce.createRoot = function(e, t) {
  if (!va(e)) throw Error(P(299));
  var n = false, r = "", i = Jd;
  return t != null && (t.unstable_strictMode === true && (n = true), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (i = t.onRecoverableError)), t = ma(e, 1, false, null, null, n, false, r, i), e[gt] = t.current, _r(e.nodeType === 8 ? e.parentNode : e), new ya(t);
}, Ce.findDOMNode = function(e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0) throw typeof e.render == "function" ? Error(P(188)) : (e = Object.keys(e).join(","), Error(P(268, e)));
  return e = Pc(t), e = e === null ? null : e.stateNode, e;
}, Ce.flushSync = function(e) {
  return ln(e);
}, Ce.hydrate = function(e, t, n) {
  if (!Ds(t)) throw Error(P(200));
  return Ls(null, e, t, true, n);
}, Ce.hydrateRoot = function(e, t, n) {
  if (!va(e)) throw Error(P(405));
  var r = n != null && n.hydratedSources || null, i = false, s = "", o = Jd;
  if (n != null && (n.unstable_strictMode === true && (i = true), n.identifierPrefix !== void 0 && (s = n.identifierPrefix), n.onRecoverableError !== void 0 && (o = n.onRecoverableError)), t = Zd(t, null, e, 1, n ?? null, i, false, s, o), e[gt] = t.current, _r(e), r) for (e = 0; e < r.length; e++) n = r[e], i = n._getVersion, i = i(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(n, i);
  return new Ms(t);
}, Ce.render = function(e, t, n) {
  if (!Ds(t)) throw Error(P(200));
  return Ls(null, e, t, false, n);
}, Ce.unmountComponentAtNode = function(e) {
  if (!Ds(e)) throw Error(P(40));
  return e._reactRootContainer ? (ln(function() {
    Ls(null, null, e, false, function() {
      e._reactRootContainer = null, e[gt] = null;
    });
  }), true) : false;
}, Ce.unstable_batchedUpdates = ua, Ce.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
  if (!Ds(n)) throw Error(P(200));
  if (e == null || e._reactInternals === void 0) throw Error(P(38));
  return Ls(e, t, n, false, r);
}, Ce.version = "18.3.1-next-f1338f8080-20240426";
function eh() {
  if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(eh);
  } catch (e) {
    console.error(e);
  }
}
eh(), Yu.exports = Ce;
var Uv = Yu.exports, th, nh = Uv;
th = nh.createRoot, nh.hydrateRoot;
const wa = A.createContext({});
function fn(e) {
  const t = A.useRef(null);
  return t.current === null && (t.current = e()), t.current;
}
const Rs = A.createContext(null), dn = A.createContext({ transformPagePoint: (e) => e, isStatic: false, reducedMotion: "never" });
class $v extends A.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.childRef.current;
    if (n && t.isPresent && !this.props.isPresent) {
      const r = this.props.sizeRef.current;
      r.height = n.offsetHeight || 0, r.width = n.offsetWidth || 0, r.top = n.offsetTop, r.left = n.offsetLeft;
    }
    return null;
  }
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function Wv({ children: e, isPresent: t }) {
  const n = A.useId(), r = A.useRef(null), i = A.useRef({ width: 0, height: 0, top: 0, left: 0 }), { nonce: s } = A.useContext(dn);
  return A.useInsertionEffect(() => {
    const { width: o, height: l, top: a, left: u } = i.current;
    if (t || !r.current || !o || !l) return;
    r.current.dataset.motionPopId = n;
    const c = document.createElement("style");
    return s && (c.nonce = s), document.head.appendChild(c), c.sheet && c.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${o}px !important;
            height: ${l}px !important;
            top: ${a}px !important;
            left: ${u}px !important;
          }
        `), () => {
      document.head.removeChild(c);
    };
  }, [t]), He.jsx($v, { isPresent: t, childRef: r, sizeRef: i, children: A.cloneElement(e, { ref: r }) });
}
const Hv = ({ children: e, initial: t, isPresent: n, onExitComplete: r, custom: i, presenceAffectsLayout: s, mode: o }) => {
  const l = fn(Kv), a = A.useId(), u = A.useCallback((f) => {
    l.set(f, true);
    for (const d of l.values()) if (!d) return;
    r && r();
  }, [l, r]), c = A.useMemo(() => ({ id: a, initial: t, isPresent: n, custom: i, onExitComplete: u, register: (f) => (l.set(f, false), () => l.delete(f)) }), s ? [Math.random(), u] : [n, u]);
  return A.useMemo(() => {
    l.forEach((f, d) => l.set(d, false));
  }, [n]), A.useEffect(() => {
    !n && !l.size && r && r();
  }, [n]), o === "popLayout" && (e = He.jsx(Wv, { isPresent: n, children: e })), He.jsx(Rs.Provider, { value: c, children: e });
};
function Kv() {
  return /* @__PURE__ */ new Map();
}
function rh(e = true) {
  const t = A.useContext(Rs);
  if (t === null) return [true, null];
  const { isPresent: n, onExitComplete: r, register: i } = t, s = A.useId();
  A.useEffect(() => {
    e && i(s);
  }, [e]);
  const o = A.useCallback(() => e && r && r(s), [s, r, e]);
  return !n && r ? [false, o] : [true];
}
const _s = (e) => e.key || "";
function ih(e) {
  const t = [];
  return A.Children.forEach(e, (n) => {
    A.isValidElement(n) && t.push(n);
  }), t;
}
const Sa = typeof window < "u", qr = Sa ? A.useLayoutEffect : A.useEffect, Gv = ({ children: e, custom: t, initial: n = true, onExitComplete: r, presenceAffectsLayout: i = true, mode: s = "sync", propagate: o = false }) => {
  const [l, a] = rh(o), u = A.useMemo(() => ih(e), [e]), c = o && !l ? [] : u.map(_s), f = A.useRef(true), d = A.useRef(u), g = fn(() => /* @__PURE__ */ new Map()), [y, v] = A.useState(u), [x, p] = A.useState(u);
  qr(() => {
    f.current = false, d.current = u;
    for (let w = 0; w < x.length; w++) {
      const S = _s(x[w]);
      c.includes(S) ? g.delete(S) : g.get(S) !== true && g.set(S, false);
    }
  }, [x, c.length, c.join("-")]);
  const h = [];
  if (u !== y) {
    let w = [...u];
    for (let S = 0; S < x.length; S++) {
      const k = x[S], C = _s(k);
      c.includes(C) || (w.splice(S, 0, k), h.push(k));
    }
    s === "wait" && h.length && (w = h), p(ih(w)), v(u);
    return;
  }
  const { forceRender: m } = A.useContext(wa);
  return He.jsx(He.Fragment, { children: x.map((w) => {
    const S = _s(w), k = o && !l ? false : u === x || c.includes(S), C = () => {
      if (g.has(S)) g.set(S, true);
      else return;
      let T = true;
      g.forEach((D) => {
        D || (T = false);
      }), T && (m == null ? void 0 : m(), p(d.current), o && (a == null ? void 0 : a()), r && r());
    };
    return He.jsx(Hv, { isPresent: k, initial: !f.current || n ? void 0 : false, custom: k ? void 0 : t, presenceAffectsLayout: i, mode: s, onExitComplete: k ? void 0 : C, children: w }, S);
  }) });
}, Se = (e) => e;
let Qv = Se, sh = Se;
function xa(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const Ht = (e, t, n) => {
  const r = t - e;
  return r === 0 ? 1 : (n - e) / r;
}, ot = (e) => e * 1e3, lt = (e) => e / 1e3, Yv = { useManualTiming: false };
function Xv(e) {
  let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = false, i = false;
  const s = /* @__PURE__ */ new WeakSet();
  let o = { delta: 0, timestamp: 0, isProcessing: false };
  function l(u) {
    s.has(u) && (a.schedule(u), e()), u(o);
  }
  const a = { schedule: (u, c = false, f = false) => {
    const g = f && r ? t : n;
    return c && s.add(u), g.has(u) || g.add(u), u;
  }, cancel: (u) => {
    n.delete(u), s.delete(u);
  }, process: (u) => {
    if (o = u, r) {
      i = true;
      return;
    }
    r = true, [t, n] = [n, t], t.forEach(l), t.clear(), r = false, i && (i = false, a.process(u));
  } };
  return a;
}
const Ns = ["read", "resolveKeyframes", "update", "preRender", "render", "postRender"], Zv = 40;
function oh(e, t) {
  let n = false, r = true;
  const i = { delta: 0, timestamp: 0, isProcessing: false }, s = () => n = true, o = Ns.reduce((p, h) => (p[h] = Xv(s), p), {}), { read: l, resolveKeyframes: a, update: u, preRender: c, render: f, postRender: d } = o, g = () => {
    const p = performance.now();
    n = false, i.delta = r ? 1e3 / 60 : Math.max(Math.min(p - i.timestamp, Zv), 1), i.timestamp = p, i.isProcessing = true, l.process(i), a.process(i), u.process(i), c.process(i), f.process(i), d.process(i), i.isProcessing = false, n && t && (r = false, e(g));
  }, y = () => {
    n = true, r = true, i.isProcessing || e(g);
  };
  return { schedule: Ns.reduce((p, h) => {
    const m = o[h];
    return p[h] = (w, S = false, k = false) => (n || y(), m.schedule(w, S, k)), p;
  }, {}), cancel: (p) => {
    for (let h = 0; h < Ns.length; h++) o[Ns[h]].cancel(p);
  }, state: i, steps: o };
}
const { schedule: F, cancel: Je, state: ie, steps: ka } = oh(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Se, true), lh = A.createContext({ strict: false }), ah = { animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"], exit: ["exit"], drag: ["drag", "dragControls"], focus: ["whileFocus"], hover: ["whileHover", "onHoverStart", "onHoverEnd"], tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"], pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"], inView: ["whileInView", "onViewportEnter", "onViewportLeave"], layout: ["layout", "layoutId"] }, Zn = {};
for (const e in ah) Zn[e] = { isEnabled: (t) => ah[e].some((n) => !!t[n]) };
function qv(e) {
  for (const t in e) Zn[t] = { ...Zn[t], ...e[t] };
}
const Jv = /* @__PURE__ */ new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);
function Os(e) {
  return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || Jv.has(e);
}
let uh = (e) => !Os(e);
function ch(e) {
  e && (uh = (t) => t.startsWith("on") ? !Os(t) : e(t));
}
try {
  ch(require("@emotion/is-prop-valid").default);
} catch {
}
function bv(e, t, n) {
  const r = {};
  for (const i in e) i === "values" && typeof e.values == "object" || (uh(i) || n === true && Os(i) || !t && !Os(i) || e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
  return r;
}
function e0({ children: e, isValidProp: t, ...n }) {
  t && ch(t), n = { ...A.useContext(dn), ...n }, n.isStatic = fn(() => n.isStatic);
  const r = A.useMemo(() => n, [JSON.stringify(n.transition), n.transformPagePoint, n.reducedMotion]);
  return He.jsx(dn.Provider, { value: r, children: e });
}
function t0(e) {
  if (typeof Proxy > "u") return e;
  const t = /* @__PURE__ */ new Map(), n = (...r) => e(...r);
  return new Proxy(n, { get: (r, i) => i === "create" ? e : (t.has(i) || t.set(i, e(i)), t.get(i)) });
}
const Fs = A.createContext({});
function Jr(e) {
  return typeof e == "string" || Array.isArray(e);
}
function Is(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
const Ta = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"], Pa = ["initial", ...Ta];
function zs(e) {
  return Is(e.animate) || Pa.some((t) => Jr(e[t]));
}
function fh(e) {
  return !!(zs(e) || e.variants);
}
function n0(e, t) {
  if (zs(e)) {
    const { initial: n, animate: r } = e;
    return { initial: n === false || Jr(n) ? n : void 0, animate: Jr(r) ? r : void 0 };
  }
  return e.inherit !== false ? t : {};
}
function r0(e) {
  const { initial: t, animate: n } = n0(e, A.useContext(Fs));
  return A.useMemo(() => ({ initial: t, animate: n }), [dh(t), dh(n)]);
}
function dh(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const i0 = Symbol.for("motionComponentSymbol");
function qn(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function s0(e, t, n) {
  return A.useCallback((r) => {
    r && e.onMount && e.onMount(r), t && (r ? t.mount(r) : t.unmount()), n && (typeof n == "function" ? n(r) : qn(n) && (n.current = r));
  }, [t]);
}
const Ea = (e) => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(), o0 = "framerAppearId", hh = "data-" + Ea(o0), { schedule: Ca } = oh(queueMicrotask, false), ph = A.createContext({});
function l0(e, t, n, r, i) {
  var s, o;
  const { visualElement: l } = A.useContext(Fs), a = A.useContext(lh), u = A.useContext(Rs), c = A.useContext(dn).reducedMotion, f = A.useRef(null);
  r = r || a.renderer, !f.current && r && (f.current = r(e, { visualState: t, parent: l, props: n, presenceContext: u, blockInitialAnimation: u ? u.initial === false : false, reducedMotionConfig: c }));
  const d = f.current, g = A.useContext(ph);
  d && !d.projection && i && (d.type === "html" || d.type === "svg") && a0(f.current, n, i, g);
  const y = A.useRef(false);
  A.useInsertionEffect(() => {
    d && y.current && d.update(n, u);
  });
  const v = n[hh], x = A.useRef(!!v && !(!((s = window.MotionHandoffIsComplete) === null || s === void 0) && s.call(window, v)) && ((o = window.MotionHasOptimisedAnimation) === null || o === void 0 ? void 0 : o.call(window, v)));
  return qr(() => {
    d && (y.current = true, window.MotionIsMounted = true, d.updateFeatures(), Ca.render(d.render), x.current && d.animationState && d.animationState.animateChanges());
  }), A.useEffect(() => {
    d && (!x.current && d.animationState && d.animationState.animateChanges(), x.current && (queueMicrotask(() => {
      var p;
      (p = window.MotionHandoffMarkAsComplete) === null || p === void 0 || p.call(window, v);
    }), x.current = false));
  }), d;
}
function a0(e, t, n, r) {
  const { layoutId: i, layout: s, drag: o, dragConstraints: l, layoutScroll: a, layoutRoot: u } = t;
  e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : mh(e.parent)), e.projection.setOptions({ layoutId: i, layout: s, alwaysMeasureLayout: !!o || l && qn(l), visualElement: e, animationType: typeof s == "string" ? s : "both", initialPromotionConfig: r, layoutScroll: a, layoutRoot: u });
}
function mh(e) {
  if (e) return e.options.allowProjection !== false ? e.projection : mh(e.parent);
}
function u0({ preloadedFeatures: e, createVisualElement: t, useRender: n, useVisualState: r, Component: i }) {
  var s, o;
  e && qv(e);
  function l(u, c) {
    let f;
    const d = { ...A.useContext(dn), ...u, layoutId: c0(u) }, { isStatic: g } = d, y = r0(u), v = r(u, g);
    if (!g && Sa) {
      f0();
      const x = d0(d);
      f = x.MeasureLayout, y.visualElement = l0(i, v, d, t, x.ProjectionNode);
    }
    return He.jsxs(Fs.Provider, { value: y, children: [f && y.visualElement ? He.jsx(f, { visualElement: y.visualElement, ...d }) : null, n(i, u, s0(v, y.visualElement, c), v, g, y.visualElement)] });
  }
  l.displayName = `motion.${typeof i == "string" ? i : `create(${(o = (s = i.displayName) !== null && s !== void 0 ? s : i.name) !== null && o !== void 0 ? o : ""})`}`;
  const a = A.forwardRef(l);
  return a[i0] = i, a;
}
function c0({ layoutId: e }) {
  const t = A.useContext(wa).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function f0(e, t) {
  A.useContext(lh).strict;
}
function d0(e) {
  const { drag: t, layout: n } = Zn;
  if (!t && !n) return {};
  const r = { ...t, ...n };
  return { MeasureLayout: (t == null ? void 0 : t.isEnabled(e)) || (n == null ? void 0 : n.isEnabled(e)) ? r.MeasureLayout : void 0, ProjectionNode: r.ProjectionNode };
}
const h0 = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function Aa(e) {
  return typeof e != "string" || e.includes("-") ? false : !!(h0.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function gh(e) {
  const t = [{}, {}];
  return e == null ? void 0 : e.values.forEach((n, r) => {
    t[0][r] = n.get(), t[1][r] = n.getVelocity();
  }), t;
}
function Ma(e, t, n, r) {
  if (typeof t == "function") {
    const [i, s] = gh(r);
    t = t(n !== void 0 ? n : e.custom, i, s);
  }
  if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
    const [i, s] = gh(r);
    t = t(n !== void 0 ? n : e.custom, i, s);
  }
  return t;
}
const Da = (e) => Array.isArray(e), p0 = (e) => !!(e && typeof e == "object" && e.mix && e.toValue), m0 = (e) => Da(e) ? e[e.length - 1] || 0 : e, te = (e) => !!(e && e.getVelocity);
function js(e) {
  const t = te(e) ? e.get() : e;
  return p0(t) ? t.toValue() : t;
}
function g0({ scrapeMotionValuesFromProps: e, createRenderState: t, onUpdate: n }, r, i, s) {
  const o = { latestValues: y0(r, i, s, e), renderState: t() };
  return n && (o.onMount = (l) => n({ props: r, current: l, ...o }), o.onUpdate = (l) => n(l)), o;
}
const yh = (e) => (t, n) => {
  const r = A.useContext(Fs), i = A.useContext(Rs), s = () => g0(e, t, r, i);
  return n ? s() : fn(s);
};
function y0(e, t, n, r) {
  const i = {}, s = r(e, {});
  for (const d in s) i[d] = js(s[d]);
  let { initial: o, animate: l } = e;
  const a = zs(e), u = fh(e);
  t && u && !a && e.inherit !== false && (o === void 0 && (o = t.initial), l === void 0 && (l = t.animate));
  let c = n ? n.initial === false : false;
  c = c || o === false;
  const f = c ? l : o;
  if (f && typeof f != "boolean" && !Is(f)) {
    const d = Array.isArray(f) ? f : [f];
    for (let g = 0; g < d.length; g++) {
      const y = Ma(e, d[g]);
      if (y) {
        const { transitionEnd: v, transition: x, ...p } = y;
        for (const h in p) {
          let m = p[h];
          if (Array.isArray(m)) {
            const w = c ? m.length - 1 : 0;
            m = m[w];
          }
          m !== null && (i[h] = m);
        }
        for (const h in v) i[h] = v[h];
      }
    }
  }
  return i;
}
const Jn = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"], hn = new Set(Jn), vh = (e) => (t) => typeof t == "string" && t.startsWith(e), wh = vh("--"), v0 = vh("var(--"), La = (e) => v0(e) ? w0.test(e.split("/*")[0].trim()) : false, w0 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu, Sh = (e, t) => t && typeof e == "number" ? t.transform(e) : e, at = (e, t, n) => n > t ? t : n < e ? e : n, bn = { test: (e) => typeof e == "number", parse: parseFloat, transform: (e) => e }, br = { ...bn, transform: (e) => at(0, 1, e) }, Bs = { ...bn, default: 1 }, ei = (e) => ({ test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1, parse: parseFloat, transform: (t) => `${t}${e}` }), Kt = ei("deg"), ut = ei("%"), V = ei("px"), S0 = ei("vh"), x0 = ei("vw"), xh = { ...ut, parse: (e) => ut.parse(e) / 100, transform: (e) => ut.transform(e * 100) }, k0 = { borderWidth: V, borderTopWidth: V, borderRightWidth: V, borderBottomWidth: V, borderLeftWidth: V, borderRadius: V, radius: V, borderTopLeftRadius: V, borderTopRightRadius: V, borderBottomRightRadius: V, borderBottomLeftRadius: V, width: V, maxWidth: V, height: V, maxHeight: V, top: V, right: V, bottom: V, left: V, padding: V, paddingTop: V, paddingRight: V, paddingBottom: V, paddingLeft: V, margin: V, marginTop: V, marginRight: V, marginBottom: V, marginLeft: V, backgroundPositionX: V, backgroundPositionY: V }, T0 = { rotate: Kt, rotateX: Kt, rotateY: Kt, rotateZ: Kt, scale: Bs, scaleX: Bs, scaleY: Bs, scaleZ: Bs, skew: Kt, skewX: Kt, skewY: Kt, distance: V, translateX: V, translateY: V, translateZ: V, x: V, y: V, z: V, perspective: V, transformPerspective: V, opacity: br, originX: xh, originY: xh, originZ: V }, kh = { ...bn, transform: Math.round }, Va = { ...k0, ...T0, zIndex: kh, size: V, fillOpacity: br, strokeOpacity: br, numOctaves: kh }, P0 = { x: "translateX", y: "translateY", z: "translateZ", transformPerspective: "perspective" }, E0 = Jn.length;
function C0(e, t, n) {
  let r = "", i = true;
  for (let s = 0; s < E0; s++) {
    const o = Jn[s], l = e[o];
    if (l === void 0) continue;
    let a = true;
    if (typeof l == "number" ? a = l === (o.startsWith("scale") ? 1 : 0) : a = parseFloat(l) === 0, !a || n) {
      const u = Sh(l, Va[o]);
      if (!a) {
        i = false;
        const c = P0[o] || o;
        r += `${c}(${u}) `;
      }
      n && (t[o] = u);
    }
  }
  return r = r.trim(), n ? r = n(t, i ? "" : r) : i && (r = "none"), r;
}
function Ra(e, t, n) {
  const { style: r, vars: i, transformOrigin: s } = e;
  let o = false, l = false;
  for (const a in t) {
    const u = t[a];
    if (hn.has(a)) {
      o = true;
      continue;
    } else if (wh(a)) {
      i[a] = u;
      continue;
    } else {
      const c = Sh(u, Va[a]);
      a.startsWith("origin") ? (l = true, s[a] = c) : r[a] = c;
    }
  }
  if (t.transform || (o || n ? r.transform = C0(t, e.transform, n) : r.transform && (r.transform = "none")), l) {
    const { originX: a = "50%", originY: u = "50%", originZ: c = 0 } = s;
    r.transformOrigin = `${a} ${u} ${c}`;
  }
}
const A0 = { offset: "stroke-dashoffset", array: "stroke-dasharray" }, M0 = { offset: "strokeDashoffset", array: "strokeDasharray" };
function D0(e, t, n = 1, r = 0, i = true) {
  e.pathLength = 1;
  const s = i ? A0 : M0;
  e[s.offset] = V.transform(-r);
  const o = V.transform(t), l = V.transform(n);
  e[s.array] = `${o} ${l}`;
}
function Th(e, t, n) {
  return typeof e == "string" ? e : V.transform(t + n * e);
}
function L0(e, t, n) {
  const r = Th(t, e.x, e.width), i = Th(n, e.y, e.height);
  return `${r} ${i}`;
}
function _a(e, { attrX: t, attrY: n, attrScale: r, originX: i, originY: s, pathLength: o, pathSpacing: l = 1, pathOffset: a = 0, ...u }, c, f) {
  if (Ra(e, u, f), c) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  e.attrs = e.style, e.style = {};
  const { attrs: d, style: g, dimensions: y } = e;
  d.transform && (y && (g.transform = d.transform), delete d.transform), y && (i !== void 0 || s !== void 0 || g.transform) && (g.transformOrigin = L0(y, i !== void 0 ? i : 0.5, s !== void 0 ? s : 0.5)), t !== void 0 && (d.x = t), n !== void 0 && (d.y = n), r !== void 0 && (d.scale = r), o !== void 0 && D0(d, o, l, a, false);
}
const Na = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} }), Ph = () => ({ ...Na(), attrs: {} }), Oa = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function Eh(e, { style: t, vars: n }, r, i) {
  Object.assign(e.style, t, i && i.getProjectionStyles(r));
  for (const s in n) e.style.setProperty(s, n[s]);
}
const Ch = /* @__PURE__ */ new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);
function Ah(e, t, n, r) {
  Eh(e, t, void 0, r);
  for (const i in t.attrs) e.setAttribute(Ch.has(i) ? i : Ea(i), t.attrs[i]);
}
const Us = {};
function V0(e) {
  Object.assign(Us, e);
}
function Mh(e, { layout: t, layoutId: n }) {
  return hn.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Us[e] || e === "opacity");
}
function Fa(e, t, n) {
  var r;
  const { style: i } = e, s = {};
  for (const o in i) (te(i[o]) || t.style && te(t.style[o]) || Mh(o, e) || ((r = n == null ? void 0 : n.getValue(o)) === null || r === void 0 ? void 0 : r.liveStyle) !== void 0) && (s[o] = i[o]);
  return s;
}
function Dh(e, t, n) {
  const r = Fa(e, t, n);
  for (const i in e) if (te(e[i]) || te(t[i])) {
    const s = Jn.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
    r[s] = e[i];
  }
  return r;
}
function R0(e, t) {
  try {
    t.dimensions = typeof e.getBBox == "function" ? e.getBBox() : e.getBoundingClientRect();
  } catch {
    t.dimensions = { x: 0, y: 0, width: 0, height: 0 };
  }
}
const Lh = ["x", "y", "width", "height", "cx", "cy", "r"], _0 = { useVisualState: yh({ scrapeMotionValuesFromProps: Dh, createRenderState: Ph, onUpdate: ({ props: e, prevProps: t, current: n, renderState: r, latestValues: i }) => {
  if (!n) return;
  let s = !!e.drag;
  if (!s) {
    for (const l in i) if (hn.has(l)) {
      s = true;
      break;
    }
  }
  if (!s) return;
  let o = !t;
  if (t) for (let l = 0; l < Lh.length; l++) {
    const a = Lh[l];
    e[a] !== t[a] && (o = true);
  }
  o && F.read(() => {
    R0(n, r), F.render(() => {
      _a(r, i, Oa(n.tagName), e.transformTemplate), Ah(n, r);
    });
  });
} }) }, N0 = { useVisualState: yh({ scrapeMotionValuesFromProps: Fa, createRenderState: Na }) };
function Vh(e, t, n) {
  for (const r in t) !te(t[r]) && !Mh(r, n) && (e[r] = t[r]);
}
function O0({ transformTemplate: e }, t) {
  return A.useMemo(() => {
    const n = Na();
    return Ra(n, t, e), Object.assign({}, n.vars, n.style);
  }, [t]);
}
function F0(e, t) {
  const n = e.style || {}, r = {};
  return Vh(r, n, e), Object.assign(r, O0(e, t)), r;
}
function I0(e, t) {
  const n = {}, r = F0(e, t);
  return e.drag && e.dragListener !== false && (n.draggable = false, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = e.drag === true ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = r, n;
}
function z0(e, t, n, r) {
  const i = A.useMemo(() => {
    const s = Ph();
    return _a(s, t, Oa(r), e.transformTemplate), { ...s.attrs, style: { ...s.style } };
  }, [t]);
  if (e.style) {
    const s = {};
    Vh(s, e.style, e), i.style = { ...s, ...i.style };
  }
  return i;
}
function j0(e = false) {
  return (n, r, i, { latestValues: s }, o) => {
    const a = (Aa(n) ? z0 : I0)(r, s, o, n), u = bv(r, typeof n == "string", e), c = n !== A.Fragment ? { ...u, ...a, ref: i } : {}, { children: f } = r, d = A.useMemo(() => te(f) ? f.get() : f, [f]);
    return A.createElement(n, { ...c, children: d });
  };
}
function B0(e, t) {
  return function(r, { forwardMotionProps: i } = { forwardMotionProps: false }) {
    const o = { ...Aa(r) ? _0 : N0, preloadedFeatures: e, useRender: j0(i), createVisualElement: t, Component: r };
    return u0(o);
  };
}
function Rh(e, t) {
  if (!Array.isArray(t)) return false;
  const n = t.length;
  if (n !== e.length) return false;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return false;
  return true;
}
function $s(e, t, n) {
  const r = e.getProps();
  return Ma(r, t, n !== void 0 ? n : r.custom, e);
}
const _h = xa(() => window.ScrollTimeline !== void 0);
class U0 {
  constructor(t) {
    this.stop = () => this.runAll("stop"), this.animations = t.filter(Boolean);
  }
  get finished() {
    return Promise.all(this.animations.map((t) => "finished" in t ? t.finished : t));
  }
  getAll(t) {
    return this.animations[0][t];
  }
  setAll(t, n) {
    for (let r = 0; r < this.animations.length; r++) this.animations[r][t] = n;
  }
  attachTimeline(t, n) {
    const r = this.animations.map((i) => {
      if (_h() && i.attachTimeline) return i.attachTimeline(t);
      if (typeof n == "function") return n(i);
    });
    return () => {
      r.forEach((i, s) => {
        i && i(), this.animations[s].stop();
      });
    };
  }
  get time() {
    return this.getAll("time");
  }
  set time(t) {
    this.setAll("time", t);
  }
  get speed() {
    return this.getAll("speed");
  }
  set speed(t) {
    this.setAll("speed", t);
  }
  get startTime() {
    return this.getAll("startTime");
  }
  get duration() {
    let t = 0;
    for (let n = 0; n < this.animations.length; n++) t = Math.max(t, this.animations[n].duration);
    return t;
  }
  runAll(t) {
    this.animations.forEach((n) => n[t]());
  }
  flatten() {
    this.runAll("flatten");
  }
  play() {
    this.runAll("play");
  }
  pause() {
    this.runAll("pause");
  }
  cancel() {
    this.runAll("cancel");
  }
  complete() {
    this.runAll("complete");
  }
}
class Nh extends U0 {
  then(t, n) {
    return Promise.all(this.animations).then(t).catch(n);
  }
}
function Ia(e, t) {
  return e ? e[t] || e.default || e : void 0;
}
const Ws = 2e4;
function za(e) {
  let t = 0;
  const n = 50;
  let r = e.next(t);
  for (; !r.done && t < Ws; ) t += n, r = e.next(t);
  return t >= Ws ? 1 / 0 : t;
}
function $0(e, t = 100, n) {
  const r = n({ ...e, keyframes: [0, t] }), i = Math.min(za(r), Ws);
  return { type: "keyframes", ease: (s) => r.next(i * s).value / t, duration: lt(i) };
}
function Hs(e) {
  return typeof e == "function";
}
function Oh(e, t) {
  e.timeline = t, e.onfinish = null;
}
const ja = (e) => Array.isArray(e) && typeof e[0] == "number", W0 = { linearEasing: void 0 };
function H0(e, t) {
  const n = xa(e);
  return () => {
    var r;
    return (r = W0[t]) !== null && r !== void 0 ? r : n();
  };
}
const Ks = H0(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return false;
  }
  return true;
}, "linearEasing"), Fh = (e, t, n = 10) => {
  let r = "";
  const i = Math.max(Math.round(t / n), 2);
  for (let s = 0; s < i; s++) r += e(Ht(0, i - 1, s)) + ", ";
  return `linear(${r.substring(0, r.length - 2)})`;
};
function Ih(e) {
  return !!(typeof e == "function" && Ks() || !e || typeof e == "string" && (e in Ba || Ks()) || ja(e) || Array.isArray(e) && e.every(Ih));
}
const ti = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, Ba = { linear: "linear", ease: "ease", easeIn: "ease-in", easeOut: "ease-out", easeInOut: "ease-in-out", circIn: ti([0, 0.65, 0.55, 1]), circOut: ti([0.55, 0, 1, 0.45]), backIn: ti([0.31, 0.01, 0.66, -0.59]), backOut: ti([0.33, 1.53, 0.69, 0.99]) };
function zh(e, t) {
  if (e) return typeof e == "function" && Ks() ? Fh(e, t) : ja(e) ? ti(e) : Array.isArray(e) ? e.map((n) => zh(n, t) || Ba.easeOut) : Ba[e];
}
const be = { x: false, y: false };
function jh() {
  return be.x || be.y;
}
function Gs(e, t, n) {
  var r;
  if (e instanceof Element) return [e];
  if (typeof e == "string") {
    let i = document;
    const s = (r = n == null ? void 0 : n[e]) !== null && r !== void 0 ? r : i.querySelectorAll(e);
    return s ? Array.from(s) : [];
  }
  return Array.from(e);
}
function Bh(e, t) {
  const n = Gs(e), r = new AbortController(), i = { passive: true, ...t, signal: r.signal };
  return [n, i, () => r.abort()];
}
function Uh(e) {
  return (t) => {
    t.pointerType === "touch" || jh() || e(t);
  };
}
function K0(e, t, n = {}) {
  const [r, i, s] = Bh(e, n), o = Uh((l) => {
    const { target: a } = l, u = t(l);
    if (typeof u != "function" || !a) return;
    const c = Uh((f) => {
      u(f), a.removeEventListener("pointerleave", c);
    });
    a.addEventListener("pointerleave", c, i);
  });
  return r.forEach((l) => {
    l.addEventListener("pointerenter", o, i);
  }), s;
}
const $h = (e, t) => t ? e === t ? true : $h(e, t.parentElement) : false, Ua = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== false, G0 = /* @__PURE__ */ new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function Q0(e) {
  return G0.has(e.tagName) || e.tabIndex !== -1;
}
const ni = /* @__PURE__ */ new WeakSet();
function Wh(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function $a(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: true, bubbles: true }));
}
const Y0 = (e, t) => {
  const n = e.currentTarget;
  if (!n) return;
  const r = Wh(() => {
    if (ni.has(n)) return;
    $a(n, "down");
    const i = Wh(() => {
      $a(n, "up");
    }), s = () => $a(n, "cancel");
    n.addEventListener("keyup", i, t), n.addEventListener("blur", s, t);
  });
  n.addEventListener("keydown", r, t), n.addEventListener("blur", () => n.removeEventListener("keydown", r), t);
};
function Hh(e) {
  return Ua(e) && !jh();
}
function X0(e, t, n = {}) {
  const [r, i, s] = Bh(e, n), o = (l) => {
    const a = l.currentTarget;
    if (!Hh(l) || ni.has(a)) return;
    ni.add(a);
    const u = t(l), c = (g, y) => {
      window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", d), !(!Hh(g) || !ni.has(a)) && (ni.delete(a), typeof u == "function" && u(g, { success: y }));
    }, f = (g) => {
      c(g, n.useGlobalTarget || $h(a, g.target));
    }, d = (g) => {
      c(g, false);
    };
    window.addEventListener("pointerup", f, i), window.addEventListener("pointercancel", d, i);
  };
  return r.forEach((l) => {
    !Q0(l) && l.getAttribute("tabindex") === null && (l.tabIndex = 0), (n.useGlobalTarget ? window : l).addEventListener("pointerdown", o, i), l.addEventListener("focus", (u) => Y0(u, i), i);
  }), s;
}
function Z0(e) {
  return e === "x" || e === "y" ? be[e] ? null : (be[e] = true, () => {
    be[e] = false;
  }) : be.x || be.y ? null : (be.x = be.y = true, () => {
    be.x = be.y = false;
  });
}
const Kh = /* @__PURE__ */ new Set(["width", "height", "top", "left", "right", "bottom", ...Jn]);
let Qs;
function q0() {
  Qs = void 0;
}
const ct = { now: () => (Qs === void 0 && ct.set(ie.isProcessing || Yv.useManualTiming ? ie.timestamp : performance.now()), Qs), set: (e) => {
  Qs = e, queueMicrotask(q0);
} };
function Wa(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function Ys(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
class Ha {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return Wa(this.subscriptions, t), () => Ys(this.subscriptions, t);
  }
  notify(t, n, r) {
    const i = this.subscriptions.length;
    if (i) if (i === 1) this.subscriptions[0](t, n, r);
    else for (let s = 0; s < i; s++) {
      const o = this.subscriptions[s];
      o && o(t, n, r);
    }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
function Ka(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const Gh = 30, J0 = (e) => !isNaN(parseFloat(e)), ri = { current: void 0 };
class b0 {
  constructor(t, n = {}) {
    this.version = "11.18.2", this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (r, i = true) => {
      const s = ct.now();
      this.updatedAt !== s && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && this.events.change && this.events.change.notify(this.current), i && this.events.renderRequest && this.events.renderRequest.notify(this.current);
    }, this.hasAnimated = false, this.setCurrent(t), this.owner = n.owner;
  }
  setCurrent(t) {
    this.current = t, this.updatedAt = ct.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = J0(this.current));
  }
  setPrevFrameValue(t = this.current) {
    this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt;
  }
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new Ha());
    const r = this.events[t].add(n);
    return t === "change" ? () => {
      r(), F.read(() => {
        this.events.change.getSize() || this.stop();
      });
    } : r;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, n) {
    this.passiveEffect = t, this.stopPassiveEffect = n;
  }
  set(t, n = true) {
    !n || !this.passiveEffect ? this.updateAndNotify(t, n) : this.passiveEffect(t, this.updateAndNotify);
  }
  setWithVelocity(t, n, r) {
    this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - r;
  }
  jump(t, n = true) {
    this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  get() {
    return ri.current && ri.current.push(this), this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const t = ct.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > Gh) return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Gh);
    return Ka(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  start(t) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = true, this.animation = t(n), this.events.animationStart && this.events.animationStart.notify();
    }).then(() => {
      this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation();
    });
  }
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function ft(e, t) {
  return new b0(e, t);
}
function e1(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, ft(n));
}
function t1(e, t) {
  const n = $s(e, t);
  let { transitionEnd: r = {}, transition: i = {}, ...s } = n || {};
  s = { ...s, ...r };
  for (const o in s) {
    const l = m0(s[o]);
    e1(e, o, l);
  }
}
function n1(e) {
  return !!(te(e) && e.add);
}
function Ga(e, t) {
  const n = e.getValue("willChange");
  if (n1(n)) return n.add(t);
}
function Qh(e) {
  return e.props[hh];
}
const Yh = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, r1 = 1e-7, i1 = 12;
function s1(e, t, n, r, i) {
  let s, o, l = 0;
  do
    o = t + (n - t) / 2, s = Yh(o, r, i) - e, s > 0 ? n = o : t = o;
  while (Math.abs(s) > r1 && ++l < i1);
  return o;
}
function ii(e, t, n, r) {
  if (e === t && n === r) return Se;
  const i = (s) => s1(s, 0, 1, e, n);
  return (s) => s === 0 || s === 1 ? s : Yh(i(s), t, r);
}
const Xh = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, Zh = (e) => (t) => 1 - e(1 - t), qh = ii(0.33, 1.53, 0.69, 0.99), Qa = Zh(qh), Jh = Xh(Qa), bh = (e) => (e *= 2) < 1 ? 0.5 * Qa(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))), Ya = (e) => 1 - Math.sin(Math.acos(e)), ep = Zh(Ya), tp = Xh(Ya), np = (e) => /^0[^.\s]+$/u.test(e);
function o1(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || np(e) : true;
}
const si = (e) => Math.round(e * 1e5) / 1e5, Xa = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function l1(e) {
  return e == null;
}
const a1 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Za = (e, t) => (n) => !!(typeof n == "string" && a1.test(n) && n.startsWith(e) || t && !l1(n) && Object.prototype.hasOwnProperty.call(n, t)), rp = (e, t, n) => (r) => {
  if (typeof r != "string") return r;
  const [i, s, o, l] = r.match(Xa);
  return { [e]: parseFloat(i), [t]: parseFloat(s), [n]: parseFloat(o), alpha: l !== void 0 ? parseFloat(l) : 1 };
}, u1 = (e) => at(0, 255, e), qa = { ...bn, transform: (e) => Math.round(u1(e)) }, pn = { test: Za("rgb", "red"), parse: rp("red", "green", "blue"), transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + qa.transform(e) + ", " + qa.transform(t) + ", " + qa.transform(n) + ", " + si(br.transform(r)) + ")" };
function c1(e) {
  let t = "", n = "", r = "", i = "";
  return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, r += r, i += i), { red: parseInt(t, 16), green: parseInt(n, 16), blue: parseInt(r, 16), alpha: i ? parseInt(i, 16) / 255 : 1 };
}
const Ja = { test: Za("#"), parse: c1, transform: pn.transform }, er = { test: Za("hsl", "hue"), parse: rp("hue", "saturation", "lightness"), transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + ut.transform(si(t)) + ", " + ut.transform(si(n)) + ", " + si(br.transform(r)) + ")" }, me = { test: (e) => pn.test(e) || Ja.test(e) || er.test(e), parse: (e) => pn.test(e) ? pn.parse(e) : er.test(e) ? er.parse(e) : Ja.parse(e), transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? pn.transform(e) : er.transform(e) }, f1 = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function d1(e) {
  var t, n;
  return isNaN(e) && typeof e == "string" && (((t = e.match(Xa)) === null || t === void 0 ? void 0 : t.length) || 0) + (((n = e.match(f1)) === null || n === void 0 ? void 0 : n.length) || 0) > 0;
}
const ip = "number", sp = "color", h1 = "var", p1 = "var(", op = "${}", m1 = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function oi(e) {
  const t = e.toString(), n = [], r = { color: [], number: [], var: [] }, i = [];
  let s = 0;
  const l = t.replace(m1, (a) => (me.test(a) ? (r.color.push(s), i.push(sp), n.push(me.parse(a))) : a.startsWith(p1) ? (r.var.push(s), i.push(h1), n.push(a)) : (r.number.push(s), i.push(ip), n.push(parseFloat(a))), ++s, op)).split(op);
  return { values: n, split: l, indexes: r, types: i };
}
function lp(e) {
  return oi(e).values;
}
function ap(e) {
  const { split: t, types: n } = oi(e), r = t.length;
  return (i) => {
    let s = "";
    for (let o = 0; o < r; o++) if (s += t[o], i[o] !== void 0) {
      const l = n[o];
      l === ip ? s += si(i[o]) : l === sp ? s += me.transform(i[o]) : s += i[o];
    }
    return s;
  };
}
const g1 = (e) => typeof e == "number" ? 0 : e;
function y1(e) {
  const t = lp(e);
  return ap(e)(t.map(g1));
}
const Gt = { test: d1, parse: lp, createTransformer: ap, getAnimatableNone: y1 }, v1 = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function w1(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [r] = n.match(Xa) || [];
  if (!r) return e;
  const i = n.replace(r, "");
  let s = v1.has(t) ? 1 : 0;
  return r !== n && (s *= 100), t + "(" + s + i + ")";
}
const S1 = /\b([a-z-]*)\(.*?\)/gu, ba = { ...Gt, getAnimatableNone: (e) => {
  const t = e.match(S1);
  return t ? t.map(w1).join(" ") : e;
} }, x1 = { ...Va, color: me, backgroundColor: me, outlineColor: me, fill: me, stroke: me, borderColor: me, borderTopColor: me, borderRightColor: me, borderBottomColor: me, borderLeftColor: me, filter: ba, WebkitFilter: ba }, eu = (e) => x1[e];
function up(e, t) {
  let n = eu(e);
  return n !== ba && (n = Gt), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
const k1 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function T1(e, t, n) {
  let r = 0, i;
  for (; r < e.length && !i; ) {
    const s = e[r];
    typeof s == "string" && !k1.has(s) && oi(s).values.length && (i = e[r]), r++;
  }
  if (i && n) for (const s of t) e[s] = up(n, i);
}
const cp = (e) => e === bn || e === V, fp = (e, t) => parseFloat(e.split(", ")[t]), dp = (e, t) => (n, { transform: r }) => {
  if (r === "none" || !r) return 0;
  const i = r.match(/^matrix3d\((.+)\)$/u);
  if (i) return fp(i[1], t);
  {
    const s = r.match(/^matrix\((.+)\)$/u);
    return s ? fp(s[1], e) : 0;
  }
}, P1 = /* @__PURE__ */ new Set(["x", "y", "z"]), E1 = Jn.filter((e) => !P1.has(e));
function C1(e) {
  const t = [];
  return E1.forEach((n) => {
    const r = e.getValue(n);
    r !== void 0 && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
  }), t;
}
const tr = { width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n), height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) => e.max - e.min - parseFloat(t) - parseFloat(n), top: (e, { top: t }) => parseFloat(t), left: (e, { left: t }) => parseFloat(t), bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min), right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min), x: dp(4, 13), y: dp(5, 14) };
tr.translateX = tr.x, tr.translateY = tr.y;
const mn = /* @__PURE__ */ new Set();
let tu = false, nu = false;
function hp() {
  if (nu) {
    const e = Array.from(mn).filter((r) => r.needsMeasurement), t = new Set(e.map((r) => r.element)), n = /* @__PURE__ */ new Map();
    t.forEach((r) => {
      const i = C1(r);
      i.length && (n.set(r, i), r.render());
    }), e.forEach((r) => r.measureInitialState()), t.forEach((r) => {
      r.render();
      const i = n.get(r);
      i && i.forEach(([s, o]) => {
        var l;
        (l = r.getValue(s)) === null || l === void 0 || l.set(o);
      });
    }), e.forEach((r) => r.measureEndState()), e.forEach((r) => {
      r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY);
    });
  }
  nu = false, tu = false, mn.forEach((e) => e.complete()), mn.clear();
}
function pp() {
  mn.forEach((e) => {
    e.readKeyframes(), e.needsMeasurement && (nu = true);
  });
}
function A1() {
  pp(), hp();
}
class ru {
  constructor(t, n, r, i, s, o = false) {
    this.isComplete = false, this.isAsync = false, this.needsMeasurement = false, this.isScheduled = false, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = r, this.motionValue = i, this.element = s, this.isAsync = o;
  }
  scheduleResolve() {
    this.isScheduled = true, this.isAsync ? (mn.add(this), tu || (tu = true, F.read(pp), F.resolveKeyframes(hp))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: r, motionValue: i } = this;
    for (let s = 0; s < t.length; s++) if (t[s] === null) if (s === 0) {
      const o = i == null ? void 0 : i.get(), l = t[t.length - 1];
      if (o !== void 0) t[0] = o;
      else if (r && n) {
        const a = r.readValue(n, l);
        a != null && (t[0] = a);
      }
      t[0] === void 0 && (t[0] = l), i && o === void 0 && i.set(t[0]);
    } else t[s] = t[s - 1];
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete() {
    this.isComplete = true, this.onComplete(this.unresolvedKeyframes, this.finalKeyframe), mn.delete(this);
  }
  cancel() {
    this.isComplete || (this.isScheduled = false, mn.delete(this));
  }
  resume() {
    this.isComplete || this.scheduleResolve();
  }
}
const mp = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), M1 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function D1(e) {
  const t = M1.exec(e);
  if (!t) return [,];
  const [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
function gp(e, t, n = 1) {
  const [r, i] = D1(e);
  if (!r) return;
  const s = window.getComputedStyle(t).getPropertyValue(r);
  if (s) {
    const o = s.trim();
    return mp(o) ? parseFloat(o) : o;
  }
  return La(i) ? gp(i, t, n + 1) : i;
}
const yp = (e) => (t) => t.test(e), L1 = { test: (e) => e === "auto", parse: (e) => e }, vp = [bn, V, ut, Kt, x0, S0, L1], wp = (e) => vp.find(yp(e));
class Sp extends ru {
  constructor(t, n, r, i, s) {
    super(t, n, r, i, s, true);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: r } = this;
    if (!n || !n.current) return;
    super.readKeyframes();
    for (let a = 0; a < t.length; a++) {
      let u = t[a];
      if (typeof u == "string" && (u = u.trim(), La(u))) {
        const c = gp(u, n.current);
        c !== void 0 && (t[a] = c), a === t.length - 1 && (this.finalKeyframe = u);
      }
    }
    if (this.resolveNoneKeyframes(), !Kh.has(r) || t.length !== 2) return;
    const [i, s] = t, o = wp(i), l = wp(s);
    if (o !== l) if (cp(o) && cp(l)) for (let a = 0; a < t.length; a++) {
      const u = t[a];
      typeof u == "string" && (t[a] = parseFloat(u));
    }
    else this.needsMeasurement = true;
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this, r = [];
    for (let i = 0; i < t.length; i++) o1(t[i]) && r.push(i);
    r.length && T1(t, r, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: r } = this;
    if (!t || !t.current) return;
    r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = tr[r](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
    const i = n[n.length - 1];
    i !== void 0 && t.getValue(r, i).jump(i, false);
  }
  measureEndState() {
    var t;
    const { element: n, name: r, unresolvedKeyframes: i } = this;
    if (!n || !n.current) return;
    const s = n.getValue(r);
    s && s.jump(this.measuredOrigin, false);
    const o = i.length - 1, l = i[o];
    i[o] = tr[r](n.measureViewportBox(), window.getComputedStyle(n.current)), l !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = l), !((t = this.removedTransforms) === null || t === void 0) && t.length && this.removedTransforms.forEach(([a, u]) => {
      n.getValue(a).set(u);
    }), this.resolveNoneKeyframes();
  }
}
const xp = (e, t) => t === "zIndex" ? false : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (Gt.test(e) || e === "0") && !e.startsWith("url("));
function V1(e) {
  const t = e[0];
  if (e.length === 1) return true;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return true;
}
function R1(e, t, n, r) {
  const i = e[0];
  if (i === null) return false;
  if (t === "display" || t === "visibility") return true;
  const s = e[e.length - 1], o = xp(i, t), l = xp(s, t);
  return !o || !l ? false : V1(e) || (n === "spring" || Hs(n)) && r;
}
const _1 = (e) => e !== null;
function Xs(e, { repeat: t, repeatType: n = "loop" }, r) {
  const i = e.filter(_1), s = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return !s || r === void 0 ? i[s] : r;
}
const N1 = 40;
class kp {
  constructor({ autoplay: t = true, delay: n = 0, type: r = "keyframes", repeat: i = 0, repeatDelay: s = 0, repeatType: o = "loop", ...l }) {
    this.isStopped = false, this.hasAttemptedResolve = false, this.createdAt = ct.now(), this.options = { autoplay: t, delay: n, type: r, repeat: i, repeatDelay: s, repeatType: o, ...l }, this.updateFinishedPromise();
  }
  calcStartTime() {
    return this.resolvedAt ? this.resolvedAt - this.createdAt > N1 ? this.resolvedAt : this.createdAt : this.createdAt;
  }
  get resolved() {
    return !this._resolved && !this.hasAttemptedResolve && A1(), this._resolved;
  }
  onKeyframesResolved(t, n) {
    this.resolvedAt = ct.now(), this.hasAttemptedResolve = true;
    const { name: r, type: i, velocity: s, delay: o, onComplete: l, onUpdate: a, isGenerator: u } = this.options;
    if (!u && !R1(t, r, i, s)) if (o) this.options.duration = 0;
    else {
      a && a(Xs(t, this.options, n)), l && l(), this.resolveFinishedPromise();
      return;
    }
    const c = this.initPlayback(t, n);
    c !== false && (this._resolved = { keyframes: t, finalKeyframe: n, ...c }, this.onPostResolved());
  }
  onPostResolved() {
  }
  then(t, n) {
    return this.currentFinishedPromise.then(t, n);
  }
  flatten() {
    this.options.type = "keyframes", this.options.ease = "linear";
  }
  updateFinishedPromise() {
    this.currentFinishedPromise = new Promise((t) => {
      this.resolveFinishedPromise = t;
    });
  }
}
const K = (e, t, n) => e + (t - e) * n;
function iu(e, t, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function O1({ hue: e, saturation: t, lightness: n, alpha: r }) {
  e /= 360, t /= 100, n /= 100;
  let i = 0, s = 0, o = 0;
  if (!t) i = s = o = n;
  else {
    const l = n < 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - l;
    i = iu(a, l, e + 1 / 3), s = iu(a, l, e), o = iu(a, l, e - 1 / 3);
  }
  return { red: Math.round(i * 255), green: Math.round(s * 255), blue: Math.round(o * 255), alpha: r };
}
function Zs(e, t) {
  return (n) => n > 0 ? t : e;
}
const su = (e, t, n) => {
  const r = e * e, i = n * (t * t - r) + r;
  return i < 0 ? 0 : Math.sqrt(i);
}, F1 = [Ja, pn, er], I1 = (e) => F1.find((t) => t.test(e));
function Tp(e) {
  const t = I1(e);
  if (!t) return false;
  let n = t.parse(e);
  return t === er && (n = O1(n)), n;
}
const Pp = (e, t) => {
  const n = Tp(e), r = Tp(t);
  if (!n || !r) return Zs(e, t);
  const i = { ...n };
  return (s) => (i.red = su(n.red, r.red, s), i.green = su(n.green, r.green, s), i.blue = su(n.blue, r.blue, s), i.alpha = K(n.alpha, r.alpha, s), pn.transform(i));
}, z1 = (e, t) => (n) => t(e(n)), li = (...e) => e.reduce(z1), ou = /* @__PURE__ */ new Set(["none", "hidden"]);
function j1(e, t) {
  return ou.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
function B1(e, t) {
  return (n) => K(e, t, n);
}
function lu(e) {
  return typeof e == "number" ? B1 : typeof e == "string" ? La(e) ? Zs : me.test(e) ? Pp : W1 : Array.isArray(e) ? Ep : typeof e == "object" ? me.test(e) ? Pp : U1 : Zs;
}
function Ep(e, t) {
  const n = [...e], r = n.length, i = e.map((s, o) => lu(s)(s, t[o]));
  return (s) => {
    for (let o = 0; o < r; o++) n[o] = i[o](s);
    return n;
  };
}
function U1(e, t) {
  const n = { ...e, ...t }, r = {};
  for (const i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = lu(e[i])(e[i], t[i]));
  return (i) => {
    for (const s in r) n[s] = r[s](i);
    return n;
  };
}
function $1(e, t) {
  var n;
  const r = [], i = { color: 0, var: 0, number: 0 };
  for (let s = 0; s < t.values.length; s++) {
    const o = t.types[s], l = e.indexes[o][i[o]], a = (n = e.values[l]) !== null && n !== void 0 ? n : 0;
    r[s] = a, i[o]++;
  }
  return r;
}
const W1 = (e, t) => {
  const n = Gt.createTransformer(t), r = oi(e), i = oi(t);
  return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? ou.has(e) && !i.values.length || ou.has(t) && !r.values.length ? j1(e, t) : li(Ep($1(r, i), i.values), n) : Zs(e, t);
};
function Cp(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number" ? K(e, t, n) : lu(e)(e, t);
}
const H1 = 5;
function Ap(e, t, n) {
  const r = Math.max(t - H1, 0);
  return Ka(n - e(r), t - r);
}
const Z = { stiffness: 100, damping: 10, mass: 1, velocity: 0, duration: 800, bounce: 0.3, visualDuration: 0.3, restSpeed: { granular: 0.01, default: 2 }, restDelta: { granular: 5e-3, default: 0.5 }, minDuration: 0.01, maxDuration: 10, minDamping: 0.05, maxDamping: 1 }, au = 1e-3;
function K1({ duration: e = Z.duration, bounce: t = Z.bounce, velocity: n = Z.velocity, mass: r = Z.mass }) {
  let i, s, o = 1 - t;
  o = at(Z.minDamping, Z.maxDamping, o), e = at(Z.minDuration, Z.maxDuration, lt(e)), o < 1 ? (i = (u) => {
    const c = u * o, f = c * e, d = c - n, g = uu(u, o), y = Math.exp(-f);
    return au - d / g * y;
  }, s = (u) => {
    const f = u * o * e, d = f * n + n, g = Math.pow(o, 2) * Math.pow(u, 2) * e, y = Math.exp(-f), v = uu(Math.pow(u, 2), o);
    return (-i(u) + au > 0 ? -1 : 1) * ((d - g) * y) / v;
  }) : (i = (u) => {
    const c = Math.exp(-u * e), f = (u - n) * e + 1;
    return -au + c * f;
  }, s = (u) => {
    const c = Math.exp(-u * e), f = (n - u) * (e * e);
    return c * f;
  });
  const l = 5 / e, a = Q1(i, s, l);
  if (e = ot(e), isNaN(a)) return { stiffness: Z.stiffness, damping: Z.damping, duration: e };
  {
    const u = Math.pow(a, 2) * r;
    return { stiffness: u, damping: o * 2 * Math.sqrt(r * u), duration: e };
  }
}
const G1 = 12;
function Q1(e, t, n) {
  let r = n;
  for (let i = 1; i < G1; i++) r = r - e(r) / t(r);
  return r;
}
function uu(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const Y1 = ["duration", "bounce"], X1 = ["stiffness", "damping", "mass"];
function Mp(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function Z1(e) {
  let t = { velocity: Z.velocity, stiffness: Z.stiffness, damping: Z.damping, mass: Z.mass, isResolvedFromDuration: false, ...e };
  if (!Mp(e, X1) && Mp(e, Y1)) if (e.visualDuration) {
    const n = e.visualDuration, r = 2 * Math.PI / (n * 1.2), i = r * r, s = 2 * at(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
    t = { ...t, mass: Z.mass, stiffness: i, damping: s };
  } else {
    const n = K1(e);
    t = { ...t, ...n, mass: Z.mass }, t.isResolvedFromDuration = true;
  }
  return t;
}
function cu(e = Z.visualDuration, t = Z.bounce) {
  const n = typeof e != "object" ? { visualDuration: e, keyframes: [0, 1], bounce: t } : e;
  let { restSpeed: r, restDelta: i } = n;
  const s = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], l = { done: false, value: s }, { stiffness: a, damping: u, mass: c, duration: f, velocity: d, isResolvedFromDuration: g } = Z1({ ...n, velocity: -lt(n.velocity || 0) }), y = d || 0, v = u / (2 * Math.sqrt(a * c)), x = o - s, p = lt(Math.sqrt(a / c)), h = Math.abs(x) < 5;
  r || (r = h ? Z.restSpeed.granular : Z.restSpeed.default), i || (i = h ? Z.restDelta.granular : Z.restDelta.default);
  let m;
  if (v < 1) {
    const S = uu(p, v);
    m = (k) => {
      const C = Math.exp(-v * p * k);
      return o - C * ((y + v * p * x) / S * Math.sin(S * k) + x * Math.cos(S * k));
    };
  } else if (v === 1) m = (S) => o - Math.exp(-p * S) * (x + (y + p * x) * S);
  else {
    const S = p * Math.sqrt(v * v - 1);
    m = (k) => {
      const C = Math.exp(-v * p * k), T = Math.min(S * k, 300);
      return o - C * ((y + v * p * x) * Math.sinh(T) + S * x * Math.cosh(T)) / S;
    };
  }
  const w = { calculatedDuration: g && f || null, next: (S) => {
    const k = m(S);
    if (g) l.done = S >= f;
    else {
      let C = 0;
      v < 1 && (C = S === 0 ? ot(y) : Ap(m, S, k));
      const T = Math.abs(C) <= r, D = Math.abs(o - k) <= i;
      l.done = T && D;
    }
    return l.value = l.done ? o : k, l;
  }, toString: () => {
    const S = Math.min(za(w), Ws), k = Fh((C) => w.next(S * C).value, S, 30);
    return S + "ms " + k;
  } };
  return w;
}
function Dp({ keyframes: e, velocity: t = 0, power: n = 0.8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: s = 500, modifyTarget: o, min: l, max: a, restDelta: u = 0.5, restSpeed: c }) {
  const f = e[0], d = { done: false, value: f }, g = (T) => l !== void 0 && T < l || a !== void 0 && T > a, y = (T) => l === void 0 ? a : a === void 0 || Math.abs(l - T) < Math.abs(a - T) ? l : a;
  let v = n * t;
  const x = f + v, p = o === void 0 ? x : o(x);
  p !== x && (v = p - f);
  const h = (T) => -v * Math.exp(-T / r), m = (T) => p + h(T), w = (T) => {
    const D = h(T), L = m(T);
    d.done = Math.abs(D) <= u, d.value = d.done ? p : L;
  };
  let S, k;
  const C = (T) => {
    g(d.value) && (S = T, k = cu({ keyframes: [d.value, y(d.value)], velocity: Ap(m, T, d.value), damping: i, stiffness: s, restDelta: u, restSpeed: c }));
  };
  return C(0), { calculatedDuration: null, next: (T) => {
    let D = false;
    return !k && S === void 0 && (D = true, w(T), C(T)), S !== void 0 && T >= S ? k.next(T - S) : (!D && w(T), d);
  } };
}
const q1 = ii(0.42, 0, 1, 1), J1 = ii(0, 0, 0.58, 1), Lp = ii(0.42, 0, 0.58, 1), Vp = (e) => Array.isArray(e) && typeof e[0] != "number", b1 = { linear: Se, easeIn: q1, easeInOut: Lp, easeOut: J1, circIn: Ya, circInOut: tp, circOut: ep, backIn: Qa, backInOut: Jh, backOut: qh, anticipate: bh }, Rp = (e) => {
  if (ja(e)) {
    sh(e.length === 4);
    const [t, n, r, i] = e;
    return ii(t, n, r, i);
  } else if (typeof e == "string") return b1[e];
  return e;
};
function ew(e, t, n) {
  const r = [], i = n || Cp, s = e.length - 1;
  for (let o = 0; o < s; o++) {
    let l = i(e[o], e[o + 1]);
    if (t) {
      const a = Array.isArray(t) ? t[o] || Se : t;
      l = li(a, l);
    }
    r.push(l);
  }
  return r;
}
function fu(e, t, { clamp: n = true, ease: r, mixer: i } = {}) {
  const s = e.length;
  if (sh(s === t.length), s === 1) return () => t[0];
  if (s === 2 && t[0] === t[1]) return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[s - 1] && (e = [...e].reverse(), t = [...t].reverse());
  const l = ew(t, r, i), a = l.length, u = (c) => {
    if (o && c < e[0]) return t[0];
    let f = 0;
    if (a > 1) for (; f < e.length - 2 && !(c < e[f + 1]); f++) ;
    const d = Ht(e[f], e[f + 1], c);
    return l[f](d);
  };
  return n ? (c) => u(at(e[0], e[s - 1], c)) : u;
}
function _p(e, t) {
  const n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    const i = Ht(0, t, r);
    e.push(K(n, 1, i));
  }
}
function du(e) {
  const t = [0];
  return _p(t, e.length - 1), t;
}
function tw(e, t) {
  return e.map((n) => n * t);
}
function nw(e, t) {
  return e.map(() => t || Lp).splice(0, e.length - 1);
}
function qs({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
  const i = Vp(r) ? r.map(Rp) : Rp(r), s = { done: false, value: t[0] }, o = tw(n && n.length === t.length ? n : du(t), e), l = fu(o, t, { ease: Array.isArray(i) ? i : nw(t, i) });
  return { calculatedDuration: e, next: (a) => (s.value = l(a), s.done = a >= e, s) };
}
const rw = (e) => {
  const t = ({ timestamp: n }) => e(n);
  return { start: () => F.update(t, true), stop: () => Je(t), now: () => ie.isProcessing ? ie.timestamp : ct.now() };
}, iw = { decay: Dp, inertia: Dp, tween: qs, keyframes: qs, spring: cu }, sw = (e) => e / 100;
class Js extends kp {
  constructor(t) {
    super(t), this.holdTime = null, this.cancelTime = null, this.currentTime = 0, this.playbackSpeed = 1, this.pendingPlayState = "running", this.startTime = null, this.state = "idle", this.stop = () => {
      if (this.resolver.cancel(), this.isStopped = true, this.state === "idle") return;
      this.teardown();
      const { onStop: a } = this.options;
      a && a();
    };
    const { name: n, motionValue: r, element: i, keyframes: s } = this.options, o = (i == null ? void 0 : i.KeyframeResolver) || ru, l = (a, u) => this.onKeyframesResolved(a, u);
    this.resolver = new o(s, l, n, r, i), this.resolver.scheduleResolve();
  }
  flatten() {
    super.flatten(), this._resolved && Object.assign(this._resolved, this.initPlayback(this._resolved.keyframes));
  }
  initPlayback(t) {
    const { type: n = "keyframes", repeat: r = 0, repeatDelay: i = 0, repeatType: s, velocity: o = 0 } = this.options, l = Hs(n) ? n : iw[n] || qs;
    let a, u;
    l !== qs && typeof t[0] != "number" && (a = li(sw, Cp(t[0], t[1])), t = [0, 100]);
    const c = l({ ...this.options, keyframes: t });
    s === "mirror" && (u = l({ ...this.options, keyframes: [...t].reverse(), velocity: -o })), c.calculatedDuration === null && (c.calculatedDuration = za(c));
    const { calculatedDuration: f } = c, d = f + i, g = d * (r + 1) - i;
    return { generator: c, mirroredGenerator: u, mapPercentToKeyframes: a, calculatedDuration: f, resolvedDuration: d, totalDuration: g };
  }
  onPostResolved() {
    const { autoplay: t = true } = this.options;
    this.play(), this.pendingPlayState === "paused" || !t ? this.pause() : this.state = this.pendingPlayState;
  }
  tick(t, n = false) {
    const { resolved: r } = this;
    if (!r) {
      const { keyframes: T } = this.options;
      return { done: true, value: T[T.length - 1] };
    }
    const { finalKeyframe: i, generator: s, mirroredGenerator: o, mapPercentToKeyframes: l, keyframes: a, calculatedDuration: u, totalDuration: c, resolvedDuration: f } = r;
    if (this.startTime === null) return s.next(0);
    const { delay: d, repeat: g, repeatType: y, repeatDelay: v, onUpdate: x } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - c / this.speed, this.startTime)), n ? this.currentTime = t : this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = Math.round(t - this.startTime) * this.speed;
    const p = this.currentTime - d * (this.speed >= 0 ? 1 : -1), h = this.speed >= 0 ? p < 0 : p > c;
    this.currentTime = Math.max(p, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = c);
    let m = this.currentTime, w = s;
    if (g) {
      const T = Math.min(this.currentTime, c) / f;
      let D = Math.floor(T), L = T % 1;
      !L && T >= 1 && (L = 1), L === 1 && D--, D = Math.min(D, g + 1), !!(D % 2) && (y === "reverse" ? (L = 1 - L, v && (L -= v / f)) : y === "mirror" && (w = o)), m = at(0, 1, L) * f;
    }
    const S = h ? { done: false, value: a[0] } : w.next(m);
    l && (S.value = l(S.value));
    let { done: k } = S;
    !h && u !== null && (k = this.speed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
    const C = this.holdTime === null && (this.state === "finished" || this.state === "running" && k);
    return C && i !== void 0 && (S.value = Xs(a, this.options, i)), x && x(S.value), C && this.finish(), S;
  }
  get duration() {
    const { resolved: t } = this;
    return t ? lt(t.calculatedDuration) : 0;
  }
  get time() {
    return lt(this.currentTime);
  }
  set time(t) {
    t = ot(t), this.currentTime = t, this.holdTime !== null || this.speed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.speed);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    const n = this.playbackSpeed !== t;
    this.playbackSpeed = t, n && (this.time = lt(this.currentTime));
  }
  play() {
    if (this.resolver.isScheduled || this.resolver.resume(), !this._resolved) {
      this.pendingPlayState = "running";
      return;
    }
    if (this.isStopped) return;
    const { driver: t = rw, onPlay: n, startTime: r } = this.options;
    this.driver || (this.driver = t((s) => this.tick(s))), n && n();
    const i = this.driver.now();
    this.holdTime !== null ? this.startTime = i - this.holdTime : this.startTime ? this.state === "finished" && (this.startTime = i) : this.startTime = r ?? this.calcStartTime(), this.state === "finished" && this.updateFinishedPromise(), this.cancelTime = this.startTime, this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    var t;
    if (!this._resolved) {
      this.pendingPlayState = "paused";
      return;
    }
    this.state = "paused", this.holdTime = (t = this.currentTime) !== null && t !== void 0 ? t : 0;
  }
  complete() {
    this.state !== "running" && this.play(), this.pendingPlayState = this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.teardown(), this.state = "finished";
    const { onComplete: t } = this.options;
    t && t();
  }
  cancel() {
    this.cancelTime !== null && this.tick(this.cancelTime), this.teardown(), this.updateFinishedPromise();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.resolveFinishedPromise(), this.updateFinishedPromise(), this.startTime = this.cancelTime = null, this.resolver.cancel();
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(t) {
    return this.startTime = 0, this.tick(t, true);
  }
}
function ow(e) {
  return new Js(e);
}
const lw = /* @__PURE__ */ new Set(["opacity", "clipPath", "filter", "transform"]);
function aw(e, t, n, { delay: r = 0, duration: i = 300, repeat: s = 0, repeatType: o = "loop", ease: l = "easeInOut", times: a } = {}) {
  const u = { [t]: n };
  a && (u.offset = a);
  const c = zh(l, i);
  return Array.isArray(c) && (u.easing = c), e.animate(u, { delay: r, duration: i, easing: Array.isArray(c) ? "linear" : c, fill: "both", iterations: s + 1, direction: o === "reverse" ? "alternate" : "normal" });
}
const uw = xa(() => Object.hasOwnProperty.call(Element.prototype, "animate")), bs = 10, cw = 2e4;
function fw(e) {
  return Hs(e.type) || e.type === "spring" || !Ih(e.ease);
}
function dw(e, t) {
  const n = new Js({ ...t, keyframes: e, repeat: 0, delay: 0, isGenerator: true });
  let r = { done: false, value: e[0] };
  const i = [];
  let s = 0;
  for (; !r.done && s < cw; ) r = n.sample(s), i.push(r.value), s += bs;
  return { times: void 0, keyframes: i, duration: s - bs, ease: "linear" };
}
const Np = { anticipate: bh, backInOut: Jh, circInOut: tp };
function hw(e) {
  return e in Np;
}
class Op extends kp {
  constructor(t) {
    super(t);
    const { name: n, motionValue: r, element: i, keyframes: s } = this.options;
    this.resolver = new Sp(s, (o, l) => this.onKeyframesResolved(o, l), n, r, i), this.resolver.scheduleResolve();
  }
  initPlayback(t, n) {
    let { duration: r = 300, times: i, ease: s, type: o, motionValue: l, name: a, startTime: u } = this.options;
    if (!l.owner || !l.owner.current) return false;
    if (typeof s == "string" && Ks() && hw(s) && (s = Np[s]), fw(this.options)) {
      const { onComplete: f, onUpdate: d, motionValue: g, element: y, ...v } = this.options, x = dw(t, v);
      t = x.keyframes, t.length === 1 && (t[1] = t[0]), r = x.duration, i = x.times, s = x.ease, o = "keyframes";
    }
    const c = aw(l.owner.current, a, t, { ...this.options, duration: r, times: i, ease: s });
    return c.startTime = u ?? this.calcStartTime(), this.pendingTimeline ? (Oh(c, this.pendingTimeline), this.pendingTimeline = void 0) : c.onfinish = () => {
      const { onComplete: f } = this.options;
      l.set(Xs(t, this.options, n)), f && f(), this.cancel(), this.resolveFinishedPromise();
    }, { animation: c, duration: r, times: i, type: o, ease: s, keyframes: t };
  }
  get duration() {
    const { resolved: t } = this;
    if (!t) return 0;
    const { duration: n } = t;
    return lt(n);
  }
  get time() {
    const { resolved: t } = this;
    if (!t) return 0;
    const { animation: n } = t;
    return lt(n.currentTime || 0);
  }
  set time(t) {
    const { resolved: n } = this;
    if (!n) return;
    const { animation: r } = n;
    r.currentTime = ot(t);
  }
  get speed() {
    const { resolved: t } = this;
    if (!t) return 1;
    const { animation: n } = t;
    return n.playbackRate;
  }
  set speed(t) {
    const { resolved: n } = this;
    if (!n) return;
    const { animation: r } = n;
    r.playbackRate = t;
  }
  get state() {
    const { resolved: t } = this;
    if (!t) return "idle";
    const { animation: n } = t;
    return n.playState;
  }
  get startTime() {
    const { resolved: t } = this;
    if (!t) return null;
    const { animation: n } = t;
    return n.startTime;
  }
  attachTimeline(t) {
    if (!this._resolved) this.pendingTimeline = t;
    else {
      const { resolved: n } = this;
      if (!n) return Se;
      const { animation: r } = n;
      Oh(r, t);
    }
    return Se;
  }
  play() {
    if (this.isStopped) return;
    const { resolved: t } = this;
    if (!t) return;
    const { animation: n } = t;
    n.playState === "finished" && this.updateFinishedPromise(), n.play();
  }
  pause() {
    const { resolved: t } = this;
    if (!t) return;
    const { animation: n } = t;
    n.pause();
  }
  stop() {
    if (this.resolver.cancel(), this.isStopped = true, this.state === "idle") return;
    this.resolveFinishedPromise(), this.updateFinishedPromise();
    const { resolved: t } = this;
    if (!t) return;
    const { animation: n, keyframes: r, duration: i, type: s, ease: o, times: l } = t;
    if (n.playState === "idle" || n.playState === "finished") return;
    if (this.time) {
      const { motionValue: u, onUpdate: c, onComplete: f, element: d, ...g } = this.options, y = new Js({ ...g, keyframes: r, duration: i, type: s, ease: o, times: l, isGenerator: true }), v = ot(this.time);
      u.setWithVelocity(y.sample(v - bs).value, y.sample(v).value, bs);
    }
    const { onStop: a } = this.options;
    a && a(), this.cancel();
  }
  complete() {
    const { resolved: t } = this;
    t && t.animation.finish();
  }
  cancel() {
    const { resolved: t } = this;
    t && t.animation.cancel();
  }
  static supports(t) {
    const { motionValue: n, name: r, repeatDelay: i, repeatType: s, damping: o, type: l } = t;
    if (!n || !n.owner || !(n.owner.current instanceof HTMLElement)) return false;
    const { onUpdate: a, transformTemplate: u } = n.owner.getProps();
    return uw() && r && lw.has(r) && !a && !u && !i && s !== "mirror" && o !== 0 && l !== "inertia";
  }
}
const pw = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 }, mw = (e) => ({ type: "spring", stiffness: 550, damping: e === 0 ? 2 * Math.sqrt(550) : 30, restSpeed: 10 }), gw = { type: "keyframes", duration: 0.8 }, yw = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 }, vw = (e, { keyframes: t }) => t.length > 2 ? gw : hn.has(e) ? e.startsWith("scale") ? mw(t[1]) : pw : yw;
function ww({ when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: s, repeatType: o, repeatDelay: l, from: a, elapsed: u, ...c }) {
  return !!Object.keys(c).length;
}
const hu = (e, t, n, r = {}, i, s) => (o) => {
  const l = Ia(r, e) || {}, a = l.delay || r.delay || 0;
  let { elapsed: u = 0 } = r;
  u = u - ot(a);
  let c = { keyframes: Array.isArray(n) ? n : [null, n], ease: "easeOut", velocity: t.getVelocity(), ...l, delay: -u, onUpdate: (d) => {
    t.set(d), l.onUpdate && l.onUpdate(d);
  }, onComplete: () => {
    o(), l.onComplete && l.onComplete();
  }, name: e, motionValue: t, element: s ? void 0 : i };
  ww(l) || (c = { ...c, ...vw(e, c) }), c.duration && (c.duration = ot(c.duration)), c.repeatDelay && (c.repeatDelay = ot(c.repeatDelay)), c.from !== void 0 && (c.keyframes[0] = c.from);
  let f = false;
  if ((c.type === false || c.duration === 0 && !c.repeatDelay) && (c.duration = 0, c.delay === 0 && (f = true)), f && !s && t.get() !== void 0) {
    const d = Xs(c.keyframes, l);
    if (d !== void 0) return F.update(() => {
      c.onUpdate(d), c.onComplete();
    }), new Nh([]);
  }
  return !s && Op.supports(c) ? new Op(c) : new Js(c);
};
function Sw({ protectedKeys: e, needsAnimating: t }, n) {
  const r = e.hasOwnProperty(n) && t[n] !== true;
  return t[n] = false, r;
}
function pu(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  var s;
  let { transition: o = e.getDefaultTransition(), transitionEnd: l, ...a } = t;
  r && (o = r);
  const u = [], c = i && e.animationState && e.animationState.getState()[i];
  for (const f in a) {
    const d = e.getValue(f, (s = e.latestValues[f]) !== null && s !== void 0 ? s : null), g = a[f];
    if (g === void 0 || c && Sw(c, f)) continue;
    const y = { delay: n, ...Ia(o || {}, f) };
    let v = false;
    if (window.MotionHandoffAnimation) {
      const p = Qh(e);
      if (p) {
        const h = window.MotionHandoffAnimation(p, f, F);
        h !== null && (y.startTime = h, v = true);
      }
    }
    Ga(e, f), d.start(hu(f, d, g, e.shouldReduceMotion && Kh.has(f) ? { type: false } : y, e, v));
    const x = d.animation;
    x && u.push(x);
  }
  return l && Promise.all(u).then(() => {
    F.update(() => {
      l && t1(e, l);
    });
  }), u;
}
function mu(e, t, n = {}) {
  var r;
  const i = $s(e, t, n.type === "exit" ? (r = e.presenceContext) === null || r === void 0 ? void 0 : r.custom : void 0);
  let { transition: s = e.getDefaultTransition() || {} } = i || {};
  n.transitionOverride && (s = n.transitionOverride);
  const o = i ? () => Promise.all(pu(e, i, n)) : () => Promise.resolve(), l = e.variantChildren && e.variantChildren.size ? (u = 0) => {
    const { delayChildren: c = 0, staggerChildren: f, staggerDirection: d } = s;
    return xw(e, t, c + u, f, d, n);
  } : () => Promise.resolve(), { when: a } = s;
  if (a) {
    const [u, c] = a === "beforeChildren" ? [o, l] : [l, o];
    return u().then(() => c());
  } else return Promise.all([o(), l(n.delay)]);
}
function xw(e, t, n = 0, r = 0, i = 1, s) {
  const o = [], l = (e.variantChildren.size - 1) * r, a = i === 1 ? (u = 0) => u * r : (u = 0) => l - u * r;
  return Array.from(e.variantChildren).sort(kw).forEach((u, c) => {
    u.notify("AnimationStart", t), o.push(mu(u, t, { ...s, delay: n + a(c) }).then(() => u.notify("AnimationComplete", t)));
  }), Promise.all(o);
}
function kw(e, t) {
  return e.sortNodePosition(t);
}
function Tw(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let r;
  if (Array.isArray(t)) {
    const i = t.map((s) => mu(e, s, n));
    r = Promise.all(i);
  } else if (typeof t == "string") r = mu(e, t, n);
  else {
    const i = typeof t == "function" ? $s(e, t, n.custom) : t;
    r = Promise.all(pu(e, i, n));
  }
  return r.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const Pw = Pa.length;
function Fp(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const n = e.parent ? Fp(e.parent) || {} : {};
    return e.props.initial !== void 0 && (n.initial = e.props.initial), n;
  }
  const t = {};
  for (let n = 0; n < Pw; n++) {
    const r = Pa[n], i = e.props[r];
    (Jr(i) || i === false) && (t[r] = i);
  }
  return t;
}
const Ew = [...Ta].reverse(), Cw = Ta.length;
function Aw(e) {
  return (t) => Promise.all(t.map(({ animation: n, options: r }) => Tw(e, n, r)));
}
function Mw(e) {
  let t = Aw(e), n = Ip(), r = true;
  const i = (a) => (u, c) => {
    var f;
    const d = $s(e, c, a === "exit" ? (f = e.presenceContext) === null || f === void 0 ? void 0 : f.custom : void 0);
    if (d) {
      const { transition: g, transitionEnd: y, ...v } = d;
      u = { ...u, ...v, ...y };
    }
    return u;
  };
  function s(a) {
    t = a(e);
  }
  function o(a) {
    const { props: u } = e, c = Fp(e.parent) || {}, f = [], d = /* @__PURE__ */ new Set();
    let g = {}, y = 1 / 0;
    for (let x = 0; x < Cw; x++) {
      const p = Ew[x], h = n[p], m = u[p] !== void 0 ? u[p] : c[p], w = Jr(m), S = p === a ? h.isActive : null;
      S === false && (y = x);
      let k = m === c[p] && m !== u[p] && w;
      if (k && r && e.manuallyAnimateOnMount && (k = false), h.protectedKeys = { ...g }, !h.isActive && S === null || !m && !h.prevProp || Is(m) || typeof m == "boolean") continue;
      const C = Dw(h.prevProp, m);
      let T = C || p === a && h.isActive && !k && w || x > y && w, D = false;
      const L = Array.isArray(m) ? m : [m];
      let z = L.reduce(i(p), {});
      S === false && (z = {});
      const { prevResolvedValues: _e = {} } = h, Ne = { ..._e, ...z }, wn = (j) => {
        T = true, d.has(j) && (D = true, d.delete(j)), h.needsAnimating[j] = true;
        const E = e.getValue(j);
        E && (E.liveStyle = false);
      };
      for (const j in Ne) {
        const E = z[j], R = _e[j];
        if (g.hasOwnProperty(j)) continue;
        let _ = false;
        Da(E) && Da(R) ? _ = !Rh(E, R) : _ = E !== R, _ ? E != null ? wn(j) : d.add(j) : E !== void 0 && d.has(j) ? wn(j) : h.protectedKeys[j] = true;
      }
      h.prevProp = m, h.prevResolvedValues = z, h.isActive && (g = { ...g, ...z }), r && e.blockInitialAnimation && (T = false), T && (!(k && C) || D) && f.push(...L.map((j) => ({ animation: j, options: { type: p } })));
    }
    if (d.size) {
      const x = {};
      d.forEach((p) => {
        const h = e.getBaseTarget(p), m = e.getValue(p);
        m && (m.liveStyle = true), x[p] = h ?? null;
      }), f.push({ animation: x });
    }
    let v = !!f.length;
    return r && (u.initial === false || u.initial === u.animate) && !e.manuallyAnimateOnMount && (v = false), r = false, v ? t(f) : Promise.resolve();
  }
  function l(a, u) {
    var c;
    if (n[a].isActive === u) return Promise.resolve();
    (c = e.variantChildren) === null || c === void 0 || c.forEach((d) => {
      var g;
      return (g = d.animationState) === null || g === void 0 ? void 0 : g.setActive(a, u);
    }), n[a].isActive = u;
    const f = o(a);
    for (const d in n) n[d].protectedKeys = {};
    return f;
  }
  return { animateChanges: o, setActive: l, setAnimateFunction: s, getState: () => n, reset: () => {
    n = Ip(), r = true;
  } };
}
function Dw(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !Rh(t, e) : false;
}
function gn(e = false) {
  return { isActive: e, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
}
function Ip() {
  return { animate: gn(true), whileInView: gn(), whileHover: gn(), whileTap: gn(), whileDrag: gn(), whileFocus: gn(), exit: gn() };
}
class Qt {
  constructor(t) {
    this.isMounted = false, this.node = t;
  }
  update() {
  }
}
class Lw extends Qt {
  constructor(t) {
    super(t), t.animationState || (t.animationState = Mw(t));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    Is(t) && (this.unmountControls = t.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(), { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    var t;
    this.node.animationState.reset(), (t = this.unmountControls) === null || t === void 0 || t.call(this);
  }
}
let Vw = 0;
class Rw extends Qt {
  constructor() {
    super(...arguments), this.id = Vw++;
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext, { isPresent: r } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === r) return;
    const i = this.node.animationState.setActive("exit", !t);
    n && !t && i.then(() => n(this.id));
  }
  mount() {
    const { register: t } = this.node.presenceContext || {};
    t && (this.unmount = t(this.id));
  }
  unmount() {
  }
}
const _w = { animation: { Feature: Lw }, exit: { Feature: Rw } };
function ai(e, t, n, r = { passive: true }) {
  return e.addEventListener(t, n, r), () => e.removeEventListener(t, n);
}
function ui(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
const Nw = (e) => (t) => Ua(t) && e(t, ui(t));
function ci(e, t, n, r) {
  return ai(e, t, Nw(n), r);
}
const zp = (e, t) => Math.abs(e - t);
function Ow(e, t) {
  const n = zp(e.x, t.x), r = zp(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
class jp {
  constructor(t, n, { transformPagePoint: r, contextWindow: i, dragSnapToOrigin: s = false } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
      const f = yu(this.lastMoveEventInfo, this.history), d = this.startEvent !== null, g = Ow(f.offset, { x: 0, y: 0 }) >= 3;
      if (!d && !g) return;
      const { point: y } = f, { timestamp: v } = ie;
      this.history.push({ ...y, timestamp: v });
      const { onStart: x, onMove: p } = this.handlers;
      d || (x && x(this.lastMoveEvent, f), this.startEvent = this.lastMoveEvent), p && p(this.lastMoveEvent, f);
    }, this.handlePointerMove = (f, d) => {
      this.lastMoveEvent = f, this.lastMoveEventInfo = gu(d, this.transformPagePoint), F.update(this.updatePoint, true);
    }, this.handlePointerUp = (f, d) => {
      this.end();
      const { onEnd: g, onSessionEnd: y, resumeAnimation: v } = this.handlers;
      if (this.dragSnapToOrigin && v && v(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
      const x = yu(f.type === "pointercancel" ? this.lastMoveEventInfo : gu(d, this.transformPagePoint), this.history);
      this.startEvent && g && g(f, x), y && y(f, x);
    }, !Ua(t)) return;
    this.dragSnapToOrigin = s, this.handlers = n, this.transformPagePoint = r, this.contextWindow = i || window;
    const o = ui(t), l = gu(o, this.transformPagePoint), { point: a } = l, { timestamp: u } = ie;
    this.history = [{ ...a, timestamp: u }];
    const { onSessionStart: c } = n;
    c && c(t, yu(l, this.history)), this.removeListeners = li(ci(this.contextWindow, "pointermove", this.handlePointerMove), ci(this.contextWindow, "pointerup", this.handlePointerUp), ci(this.contextWindow, "pointercancel", this.handlePointerUp));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    this.removeListeners && this.removeListeners(), Je(this.updatePoint);
  }
}
function gu(e, t) {
  return t ? { point: t(e.point) } : e;
}
function Bp(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function yu({ point: e }, t) {
  return { point: e, delta: Bp(e, Up(t)), offset: Bp(e, Fw(t)), velocity: Iw(t, 0.1) };
}
function Fw(e) {
  return e[0];
}
function Up(e) {
  return e[e.length - 1];
}
function Iw(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1, r = null;
  const i = Up(e);
  for (; n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > ot(t))); ) n--;
  if (!r) return { x: 0, y: 0 };
  const s = lt(i.timestamp - r.timestamp);
  if (s === 0) return { x: 0, y: 0 };
  const o = { x: (i.x - r.x) / s, y: (i.y - r.y) / s };
  return o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o;
}
const $p = 1e-4, zw = 1 - $p, jw = 1 + $p, Wp = 0.01, Bw = 0 - Wp, Uw = 0 + Wp;
function Re(e) {
  return e.max - e.min;
}
function $w(e, t, n) {
  return Math.abs(e - t) <= n;
}
function Hp(e, t, n, r = 0.5) {
  e.origin = r, e.originPoint = K(t.min, t.max, e.origin), e.scale = Re(n) / Re(t), e.translate = K(n.min, n.max, e.origin) - e.originPoint, (e.scale >= zw && e.scale <= jw || isNaN(e.scale)) && (e.scale = 1), (e.translate >= Bw && e.translate <= Uw || isNaN(e.translate)) && (e.translate = 0);
}
function fi(e, t, n, r) {
  Hp(e.x, t.x, n.x, r ? r.originX : void 0), Hp(e.y, t.y, n.y, r ? r.originY : void 0);
}
function Kp(e, t, n) {
  e.min = n.min + t.min, e.max = e.min + Re(t);
}
function Ww(e, t, n) {
  Kp(e.x, t.x, n.x), Kp(e.y, t.y, n.y);
}
function Gp(e, t, n) {
  e.min = t.min - n.min, e.max = e.min + Re(t);
}
function di(e, t, n) {
  Gp(e.x, t.x, n.x), Gp(e.y, t.y, n.y);
}
function Hw(e, { min: t, max: n }, r) {
  return t !== void 0 && e < t ? e = r ? K(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? K(n, e, r.max) : Math.min(e, n)), e;
}
function Qp(e, t, n) {
  return { min: t !== void 0 ? e.min + t : void 0, max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0 };
}
function Kw(e, { top: t, left: n, bottom: r, right: i }) {
  return { x: Qp(e.x, n, i), y: Qp(e.y, t, r) };
}
function Yp(e, t) {
  let n = t.min - e.min, r = t.max - e.max;
  return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r };
}
function Gw(e, t) {
  return { x: Yp(e.x, t.x), y: Yp(e.y, t.y) };
}
function Qw(e, t) {
  let n = 0.5;
  const r = Re(e), i = Re(t);
  return i > r ? n = Ht(t.min, t.max - r, e.min) : r > i && (n = Ht(e.min, e.max - i, t.min)), at(0, 1, n);
}
function Yw(e, t) {
  const n = {};
  return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
const vu = 0.35;
function Xw(e = vu) {
  return e === false ? e = 0 : e === true && (e = vu), { x: Xp(e, "left", "right"), y: Xp(e, "top", "bottom") };
}
function Xp(e, t, n) {
  return { min: Zp(e, t), max: Zp(e, n) };
}
function Zp(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const qp = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }), nr = () => ({ x: qp(), y: qp() }), Jp = () => ({ min: 0, max: 0 }), q = () => ({ x: Jp(), y: Jp() });
function $e(e) {
  return [e("x"), e("y")];
}
function bp({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function Zw({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function qw(e, t) {
  if (!t) return e;
  const n = t({ x: e.left, y: e.top }), r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function wu(e) {
  return e === void 0 || e === 1;
}
function Su({ scale: e, scaleX: t, scaleY: n }) {
  return !wu(e) || !wu(t) || !wu(n);
}
function yn(e) {
  return Su(e) || em(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function em(e) {
  return tm(e.x) || tm(e.y);
}
function tm(e) {
  return e && e !== "0%";
}
function eo(e, t, n) {
  const r = e - n, i = t * r;
  return n + i;
}
function nm(e, t, n, r, i) {
  return i !== void 0 && (e = eo(e, i, r)), eo(e, n, r) + t;
}
function xu(e, t = 0, n = 1, r, i) {
  e.min = nm(e.min, t, n, r, i), e.max = nm(e.max, t, n, r, i);
}
function rm(e, { x: t, y: n }) {
  xu(e.x, t.translate, t.scale, t.originPoint), xu(e.y, n.translate, n.scale, n.originPoint);
}
const im = 0.999999999999, sm = 1.0000000000001;
function Jw(e, t, n, r = false) {
  const i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let s, o;
  for (let l = 0; l < i; l++) {
    s = n[l], o = s.projectionDelta;
    const { visualElement: a } = s.options;
    a && a.props.style && a.props.style.display === "contents" || (r && s.options.layoutScroll && s.scroll && s !== s.root && ir(e, { x: -s.scroll.offset.x, y: -s.scroll.offset.y }), o && (t.x *= o.x.scale, t.y *= o.y.scale, rm(e, o)), r && yn(s.latestValues) && ir(e, s.latestValues));
  }
  t.x < sm && t.x > im && (t.x = 1), t.y < sm && t.y > im && (t.y = 1);
}
function rr(e, t) {
  e.min = e.min + t, e.max = e.max + t;
}
function om(e, t, n, r, i = 0.5) {
  const s = K(e.min, e.max, i);
  xu(e, t, n, s, r);
}
function ir(e, t) {
  om(e.x, t.x, t.scaleX, t.scale, t.originX), om(e.y, t.y, t.scaleY, t.scale, t.originY);
}
function lm(e, t) {
  return bp(qw(e.getBoundingClientRect(), t));
}
function bw(e, t, n) {
  const r = lm(e, n), { scroll: i } = t;
  return i && (rr(r.x, i.offset.x), rr(r.y, i.offset.y)), r;
}
const am = ({ current: e }) => e ? e.ownerDocument.defaultView : null, eS = /* @__PURE__ */ new WeakMap();
class tS {
  constructor(t) {
    this.openDragLock = null, this.isDragging = false, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = false, this.hasMutatedConstraints = false, this.elastic = q(), this.visualElement = t;
  }
  start(t, { snapToCursor: n = false } = {}) {
    const { presenceContext: r } = this.visualElement;
    if (r && r.isPresent === false) return;
    const i = (c) => {
      const { dragSnapToOrigin: f } = this.getProps();
      f ? this.pauseAnimation() : this.stopAnimation(), n && this.snapToCursor(ui(c).point);
    }, s = (c, f) => {
      const { drag: d, dragPropagation: g, onDragStart: y } = this.getProps();
      if (d && !g && (this.openDragLock && this.openDragLock(), this.openDragLock = Z0(d), !this.openDragLock)) return;
      this.isDragging = true, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = true, this.visualElement.projection.target = void 0), $e((x) => {
        let p = this.getAxisMotionValue(x).get() || 0;
        if (ut.test(p)) {
          const { projection: h } = this.visualElement;
          if (h && h.layout) {
            const m = h.layout.layoutBox[x];
            m && (p = Re(m) * (parseFloat(p) / 100));
          }
        }
        this.originPoint[x] = p;
      }), y && F.postRender(() => y(c, f)), Ga(this.visualElement, "transform");
      const { animationState: v } = this.visualElement;
      v && v.setActive("whileDrag", true);
    }, o = (c, f) => {
      const { dragPropagation: d, dragDirectionLock: g, onDirectionLock: y, onDrag: v } = this.getProps();
      if (!d && !this.openDragLock) return;
      const { offset: x } = f;
      if (g && this.currentDirection === null) {
        this.currentDirection = nS(x), this.currentDirection !== null && y && y(this.currentDirection);
        return;
      }
      this.updateAxis("x", f.point, x), this.updateAxis("y", f.point, x), this.visualElement.render(), v && v(c, f);
    }, l = (c, f) => this.stop(c, f), a = () => $e((c) => {
      var f;
      return this.getAnimationState(c) === "paused" && ((f = this.getAxisMotionValue(c).animation) === null || f === void 0 ? void 0 : f.play());
    }), { dragSnapToOrigin: u } = this.getProps();
    this.panSession = new jp(t, { onSessionStart: i, onStart: s, onMove: o, onSessionEnd: l, resumeAnimation: a }, { transformPagePoint: this.visualElement.getTransformPagePoint(), dragSnapToOrigin: u, contextWindow: am(this.visualElement) });
  }
  stop(t, n) {
    const r = this.isDragging;
    if (this.cancel(), !r) return;
    const { velocity: i } = n;
    this.startAnimation(i);
    const { onDragEnd: s } = this.getProps();
    s && F.postRender(() => s(t, n));
  }
  cancel() {
    this.isDragging = false;
    const { projection: t, animationState: n } = this.visualElement;
    t && (t.isAnimationBlocked = false), this.panSession && this.panSession.end(), this.panSession = void 0;
    const { dragPropagation: r } = this.getProps();
    !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", false);
  }
  updateAxis(t, n, r) {
    const { drag: i } = this.getProps();
    if (!r || !to(t, i, this.currentDirection)) return;
    const s = this.getAxisMotionValue(t);
    let o = this.originPoint[t] + r[t];
    this.constraints && this.constraints[t] && (o = Hw(o, this.constraints[t], this.elastic[t])), s.set(o);
  }
  resolveConstraints() {
    var t;
    const { dragConstraints: n, dragElastic: r } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(false) : (t = this.visualElement.projection) === null || t === void 0 ? void 0 : t.layout, s = this.constraints;
    n && qn(n) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : n && i ? this.constraints = Kw(i.layoutBox, n) : this.constraints = false, this.elastic = Xw(r), s !== this.constraints && i && this.constraints && !this.hasMutatedConstraints && $e((o) => {
      this.constraints !== false && this.getAxisMotionValue(o) && (this.constraints[o] = Yw(i.layoutBox[o], this.constraints[o]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !qn(t)) return false;
    const r = t.current, { projection: i } = this.visualElement;
    if (!i || !i.layout) return false;
    const s = bw(r, i.root, this.visualElement.getTransformPagePoint());
    let o = Gw(i.layout.layoutBox, s);
    if (n) {
      const l = n(Zw(o));
      this.hasMutatedConstraints = !!l, l && (o = bp(l));
    }
    return o;
  }
  startAnimation(t) {
    const { drag: n, dragMomentum: r, dragElastic: i, dragTransition: s, dragSnapToOrigin: o, onDragTransitionEnd: l } = this.getProps(), a = this.constraints || {}, u = $e((c) => {
      if (!to(c, n, this.currentDirection)) return;
      let f = a && a[c] || {};
      o && (f = { min: 0, max: 0 });
      const d = i ? 200 : 1e6, g = i ? 40 : 1e7, y = { type: "inertia", velocity: r ? t[c] : 0, bounceStiffness: d, bounceDamping: g, timeConstant: 750, restDelta: 1, restSpeed: 10, ...s, ...f };
      return this.startAxisValueAnimation(c, y);
    });
    return Promise.all(u).then(l);
  }
  startAxisValueAnimation(t, n) {
    const r = this.getAxisMotionValue(t);
    return Ga(this.visualElement, t), r.start(hu(t, r, 0, n, this.visualElement, false));
  }
  stopAnimation() {
    $e((t) => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    $e((t) => {
      var n;
      return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.pause();
    });
  }
  getAnimationState(t) {
    var n;
    return (n = this.getAxisMotionValue(t).animation) === null || n === void 0 ? void 0 : n.state;
  }
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`, r = this.visualElement.getProps(), i = r[n];
    return i || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0);
  }
  snapToCursor(t) {
    $e((n) => {
      const { drag: r } = this.getProps();
      if (!to(n, r, this.currentDirection)) return;
      const { projection: i } = this.visualElement, s = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: o, max: l } = i.layout.layoutBox[n];
        s.set(t[n] - K(o, l, 0.5));
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: t, dragConstraints: n } = this.getProps(), { projection: r } = this.visualElement;
    if (!qn(n) || !r || !this.constraints) return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    $e((o) => {
      const l = this.getAxisMotionValue(o);
      if (l && this.constraints !== false) {
        const a = l.get();
        i[o] = Qw({ min: a, max: a }, this.constraints[o]);
      }
    });
    const { transformTemplate: s } = this.visualElement.getProps();
    this.visualElement.current.style.transform = s ? s({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.resolveConstraints(), $e((o) => {
      if (!to(o, t, null)) return;
      const l = this.getAxisMotionValue(o), { min: a, max: u } = this.constraints[o];
      l.set(K(a, u, i[o]));
    });
  }
  addListeners() {
    if (!this.visualElement.current) return;
    eS.set(this.visualElement, this);
    const t = this.visualElement.current, n = ci(t, "pointerdown", (a) => {
      const { drag: u, dragListener: c = true } = this.getProps();
      u && c && this.start(a);
    }), r = () => {
      const { dragConstraints: a } = this.getProps();
      qn(a) && a.current && (this.constraints = this.resolveRefConstraints());
    }, { projection: i } = this.visualElement, s = i.addEventListener("measure", r);
    i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), F.read(r);
    const o = ai(window, "resize", () => this.scalePositionWithinConstraints()), l = i.addEventListener("didUpdate", ({ delta: a, hasLayoutChanged: u }) => {
      this.isDragging && u && ($e((c) => {
        const f = this.getAxisMotionValue(c);
        f && (this.originPoint[c] += a[c].translate, f.set(f.get() + a[c].translate));
      }), this.visualElement.render());
    });
    return () => {
      o(), n(), s(), l && l();
    };
  }
  getProps() {
    const t = this.visualElement.getProps(), { drag: n = false, dragDirectionLock: r = false, dragPropagation: i = false, dragConstraints: s = false, dragElastic: o = vu, dragMomentum: l = true } = t;
    return { ...t, drag: n, dragDirectionLock: r, dragPropagation: i, dragConstraints: s, dragElastic: o, dragMomentum: l };
  }
}
function to(e, t, n) {
  return (t === true || t === e) && (n === null || n === e);
}
function nS(e, t = 10) {
  let n = null;
  return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
class rS extends Qt {
  constructor(t) {
    super(t), this.removeGroupControls = Se, this.removeListeners = Se, this.controls = new tS(t);
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Se;
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners();
  }
}
const um = (e) => (t, n) => {
  e && F.postRender(() => e(t, n));
};
class iS extends Qt {
  constructor() {
    super(...arguments), this.removePointerDownListener = Se;
  }
  onPointerDown(t) {
    this.session = new jp(t, this.createPanHandlers(), { transformPagePoint: this.node.getTransformPagePoint(), contextWindow: am(this.node) });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: i } = this.node.getProps();
    return { onSessionStart: um(t), onStart: um(n), onMove: r, onEnd: (s, o) => {
      delete this.session, i && F.postRender(() => i(s, o));
    } };
  }
  mount() {
    this.removePointerDownListener = ci(this.node.current, "pointerdown", (t) => this.onPointerDown(t));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
const no = { hasAnimatedSinceResize: true, hasEverUpdated: false };
function cm(e, t) {
  return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
const hi = { correct: (e, t) => {
  if (!t.target) return e;
  if (typeof e == "string") if (V.test(e)) e = parseFloat(e);
  else return e;
  const n = cm(e, t.target.x), r = cm(e, t.target.y);
  return `${n}% ${r}%`;
} }, sS = { correct: (e, { treeScale: t, projectionDelta: n }) => {
  const r = e, i = Gt.parse(e);
  if (i.length > 5) return r;
  const s = Gt.createTransformer(e), o = typeof i[0] != "number" ? 1 : 0, l = n.x.scale * t.x, a = n.y.scale * t.y;
  i[0 + o] /= l, i[1 + o] /= a;
  const u = K(l, a, 0.5);
  return typeof i[2 + o] == "number" && (i[2 + o] /= u), typeof i[3 + o] == "number" && (i[3 + o] /= u), s(i);
} };
class oS extends A.Component {
  componentDidMount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: i } = this.props, { projection: s } = t;
    V0(lS), s && (n.group && n.group.add(s), r && r.register && i && r.register(s), s.root.didUpdate(), s.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), s.setOptions({ ...s.options, onExitComplete: () => this.safeToRemove() })), no.hasEverUpdated = true;
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: n, visualElement: r, drag: i, isPresent: s } = this.props, o = r.projection;
    return o && (o.isPresent = s, i || t.layoutDependency !== n || n === void 0 ? o.willUpdate() : this.safeToRemove(), t.isPresent !== s && (s ? o.promote() : o.relegate() || F.postRender(() => {
      const l = o.getStack();
      (!l || !l.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t && (t.root.didUpdate(), Ca.postRender(() => {
      !t.currentAnimation && t.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: r } = this.props, { projection: i } = t;
    i && (i.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(i), r && r.deregister && r.deregister(i));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function fm(e) {
  const [t, n] = rh(), r = A.useContext(wa);
  return He.jsx(oS, { ...e, layoutGroup: r, switchLayoutGroup: A.useContext(ph), isPresent: t, safeToRemove: n });
}
const lS = { borderRadius: { ...hi, applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"] }, borderTopLeftRadius: hi, borderTopRightRadius: hi, borderBottomLeftRadius: hi, borderBottomRightRadius: hi, boxShadow: sS };
function dm(e, t, n) {
  const r = te(e) ? e : ft(e);
  return r.start(hu("", r, t, n)), r.animation;
}
function hm(e) {
  return e instanceof SVGElement && e.tagName !== "svg";
}
const aS = (e, t) => e.depth - t.depth;
class uS {
  constructor() {
    this.children = [], this.isDirty = false;
  }
  add(t) {
    Wa(this.children, t), this.isDirty = true;
  }
  remove(t) {
    Ys(this.children, t), this.isDirty = true;
  }
  forEach(t) {
    this.isDirty && this.children.sort(aS), this.isDirty = false, this.children.forEach(t);
  }
}
function cS(e, t) {
  const n = ct.now(), r = ({ timestamp: i }) => {
    const s = i - n;
    s >= t && (Je(r), e(s - t));
  };
  return F.read(r, true), () => Je(r);
}
const pm = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"], fS = pm.length, mm = (e) => typeof e == "string" ? parseFloat(e) : e, gm = (e) => typeof e == "number" || V.test(e);
function dS(e, t, n, r, i, s) {
  i ? (e.opacity = K(0, n.opacity !== void 0 ? n.opacity : 1, hS(r)), e.opacityExit = K(t.opacity !== void 0 ? t.opacity : 1, 0, pS(r))) : s && (e.opacity = K(t.opacity !== void 0 ? t.opacity : 1, n.opacity !== void 0 ? n.opacity : 1, r));
  for (let o = 0; o < fS; o++) {
    const l = `border${pm[o]}Radius`;
    let a = ym(t, l), u = ym(n, l);
    if (a === void 0 && u === void 0) continue;
    a || (a = 0), u || (u = 0), a === 0 || u === 0 || gm(a) === gm(u) ? (e[l] = Math.max(K(mm(a), mm(u), r), 0), (ut.test(u) || ut.test(a)) && (e[l] += "%")) : e[l] = u;
  }
  (t.rotate || n.rotate) && (e.rotate = K(t.rotate || 0, n.rotate || 0, r));
}
function ym(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const hS = vm(0, 0.5, ep), pS = vm(0.5, 0.95, Se);
function vm(e, t, n) {
  return (r) => r < e ? 0 : r > t ? 1 : n(Ht(e, t, r));
}
function wm(e, t) {
  e.min = t.min, e.max = t.max;
}
function We(e, t) {
  wm(e.x, t.x), wm(e.y, t.y);
}
function Sm(e, t) {
  e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
function xm(e, t, n, r, i) {
  return e -= t, e = eo(e, 1 / n, r), i !== void 0 && (e = eo(e, 1 / i, r)), e;
}
function mS(e, t = 0, n = 1, r = 0.5, i, s = e, o = e) {
  if (ut.test(t) && (t = parseFloat(t), t = K(o.min, o.max, t / 100) - o.min), typeof t != "number") return;
  let l = K(s.min, s.max, r);
  e === s && (l -= t), e.min = xm(e.min, t, n, l, i), e.max = xm(e.max, t, n, l, i);
}
function km(e, t, [n, r, i], s, o) {
  mS(e, t[n], t[r], t[i], t.scale, s, o);
}
const gS = ["x", "scaleX", "originX"], yS = ["y", "scaleY", "originY"];
function Tm(e, t, n, r) {
  km(e.x, t, gS, n ? n.x : void 0, r ? r.x : void 0), km(e.y, t, yS, n ? n.y : void 0, r ? r.y : void 0);
}
function Pm(e) {
  return e.translate === 0 && e.scale === 1;
}
function Em(e) {
  return Pm(e.x) && Pm(e.y);
}
function Cm(e, t) {
  return e.min === t.min && e.max === t.max;
}
function vS(e, t) {
  return Cm(e.x, t.x) && Cm(e.y, t.y);
}
function Am(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function Mm(e, t) {
  return Am(e.x, t.x) && Am(e.y, t.y);
}
function Dm(e) {
  return Re(e.x) / Re(e.y);
}
function Lm(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
class wS {
  constructor() {
    this.members = [];
  }
  add(t) {
    Wa(this.members, t), t.scheduleRender();
  }
  remove(t) {
    if (Ys(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    const n = this.members.findIndex((i) => t === i);
    if (n === 0) return false;
    let r;
    for (let i = n; i >= 0; i--) {
      const s = this.members[i];
      if (s.isPresent !== false) {
        r = s;
        break;
      }
    }
    return r ? (this.promote(r), true) : false;
  }
  promote(t, n) {
    const r = this.lead;
    if (t !== r && (this.prevLead = r, this.lead = t, t.show(), r)) {
      r.instance && r.scheduleRender(), t.scheduleRender(), t.resumeFrom = r, n && (t.resumeFrom.preserveOpacity = true), r.snapshot && (t.snapshot = r.snapshot, t.snapshot.latestValues = r.animationValues || r.latestValues), t.root && t.root.isUpdating && (t.isLayoutDirty = true);
      const { crossfade: i } = t.options;
      i === false && r.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      const { options: n, resumingFrom: r } = t;
      n.onExitComplete && n.onExitComplete(), r && r.options.onExitComplete && r.options.onExitComplete();
    });
  }
  scheduleRender() {
    this.members.forEach((t) => {
      t.instance && t.scheduleRender(false);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
function SS(e, t, n) {
  let r = "";
  const i = e.x.translate / t.x, s = e.y.translate / t.y, o = (n == null ? void 0 : n.z) || 0;
  if ((i || s || o) && (r = `translate3d(${i}px, ${s}px, ${o}px) `), (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `), n) {
    const { transformPerspective: u, rotate: c, rotateX: f, rotateY: d, skewX: g, skewY: y } = n;
    u && (r = `perspective(${u}px) ${r}`), c && (r += `rotate(${c}deg) `), f && (r += `rotateX(${f}deg) `), d && (r += `rotateY(${d}deg) `), g && (r += `skewX(${g}deg) `), y && (r += `skewY(${y}deg) `);
  }
  const l = e.x.scale * t.x, a = e.y.scale * t.y;
  return (l !== 1 || a !== 1) && (r += `scale(${l}, ${a})`), r || "none";
}
const vn = { type: "projectionFrame", totalNodes: 0, resolvedTargetDeltas: 0, recalculatedProjection: 0 }, pi = typeof window < "u" && window.MotionDebug !== void 0, ku = ["", "X", "Y", "Z"], xS = { visibility: "hidden" }, Vm = 1e3;
let kS = 0;
function Tu(e, t, n, r) {
  const { latestValues: i } = t;
  i[e] && (n[e] = i[e], t.setStaticValue(e, 0), r && (r[e] = 0));
}
function Rm(e) {
  if (e.hasCheckedOptimisedAppear = true, e.root === e) return;
  const { visualElement: t } = e.options;
  if (!t) return;
  const n = Qh(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: s } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", F, !(i || s));
  }
  const { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && Rm(r);
}
function _m({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i }) {
  return class {
    constructor(o = {}, l = t == null ? void 0 : t()) {
      this.id = kS++, this.animationId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = false, this.isAnimationBlocked = false, this.isLayoutDirty = false, this.isProjectionDirty = false, this.isSharedProjectionDirty = false, this.isTransformDirty = false, this.updateManuallyBlocked = false, this.updateBlockedByResize = false, this.isUpdating = false, this.isSVG = false, this.needsReset = false, this.shouldResetTransform = false, this.hasCheckedOptimisedAppear = false, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = false, this.updateScheduled = false, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = false, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = false, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = false, pi && (vn.totalNodes = vn.resolvedTargetDeltas = vn.recalculatedProjection = 0), this.nodes.forEach(ES), this.nodes.forEach(LS), this.nodes.forEach(VS), this.nodes.forEach(CS), pi && window.MotionDebug.record(vn);
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = false, this.isVisible = true, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = o, this.root = l ? l.root || l : this, this.path = l ? [...l.path, l] : [], this.parent = l, this.depth = l ? l.depth + 1 : 0;
      for (let a = 0; a < this.path.length; a++) this.path[a].shouldResetTransform = true;
      this.root === this && (this.nodes = new uS());
    }
    addEventListener(o, l) {
      return this.eventHandlers.has(o) || this.eventHandlers.set(o, new Ha()), this.eventHandlers.get(o).add(l);
    }
    notifyListeners(o, ...l) {
      const a = this.eventHandlers.get(o);
      a && a.notify(...l);
    }
    hasListeners(o) {
      return this.eventHandlers.has(o);
    }
    mount(o, l = this.root.hasTreeAnimated) {
      if (this.instance) return;
      this.isSVG = hm(o), this.instance = o;
      const { layoutId: a, layout: u, visualElement: c } = this.options;
      if (c && !c.current && c.mount(o), this.root.nodes.add(this), this.parent && this.parent.children.add(this), l && (u || a) && (this.isLayoutDirty = true), e) {
        let f;
        const d = () => this.root.updateBlockedByResize = false;
        e(o, () => {
          this.root.updateBlockedByResize = true, f && f(), f = cS(d, 250), no.hasAnimatedSinceResize && (no.hasAnimatedSinceResize = false, this.nodes.forEach(Om));
        });
      }
      a && this.root.registerSharedNode(a, this), this.options.animate !== false && c && (a || u) && this.addEventListener("didUpdate", ({ delta: f, hasLayoutChanged: d, hasRelativeTargetChanged: g, layout: y }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const v = this.options.transition || c.getDefaultTransition() || FS, { onLayoutAnimationStart: x, onLayoutAnimationComplete: p } = c.getProps(), h = !this.targetLayout || !Mm(this.targetLayout, y) || g, m = !d && g;
        if (this.options.layoutRoot || this.resumeFrom && this.resumeFrom.instance || m || d && (h || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0), this.setAnimationOrigin(f, m);
          const w = { ...Ia(v, "layout"), onPlay: x, onComplete: p };
          (c.shouldReduceMotion || this.options.layoutRoot) && (w.delay = 0, w.type = false), this.startAnimation(w);
        } else d || Om(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = y;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const o = this.getStack();
      o && o.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, Je(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = true;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = false;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || false;
    }
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = true, this.nodes && this.nodes.forEach(RS), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: o } = this.options;
      return o && o.getProps().transformTemplate;
    }
    willUpdate(o = true) {
      if (this.root.hasTreeAnimated = true, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Rm(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
      this.isLayoutDirty = true;
      for (let c = 0; c < this.path.length; c++) {
        const f = this.path[c];
        f.shouldResetTransform = true, f.updateScroll("snapshot"), f.options.layoutRoot && f.willUpdate(false);
      }
      const { layoutId: l, layout: a } = this.options;
      if (l === void 0 && !a) return;
      const u = this.getTransformTemplate();
      this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0, this.updateSnapshot(), o && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = false, this.isUpdateBlocked()) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(Nm);
        return;
      }
      this.isUpdating || this.nodes.forEach(MS), this.isUpdating = false, this.nodes.forEach(DS), this.nodes.forEach(TS), this.nodes.forEach(PS), this.clearAllSnapshots();
      const l = ct.now();
      ie.delta = at(0, 1e3 / 60, l - ie.timestamp), ie.timestamp = l, ie.isProcessing = true, ka.update.process(ie), ka.preRender.process(ie), ka.render.process(ie), ie.isProcessing = false;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = true, Ca.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(AS), this.sharedNodes.forEach(_S);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = true, F.preRender(this.updateProjection, false, true));
    }
    scheduleCheckAfterUnmount() {
      F.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure());
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
      if (this.resumeFrom && !this.resumeFrom.instance) for (let a = 0; a < this.path.length; a++) this.path[a].updateScroll();
      const o = this.layout;
      this.layout = this.measure(false), this.layoutCorrected = q(), this.isLayoutDirty = false, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: l } = this.options;
      l && l.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0);
    }
    updateScroll(o = "measure") {
      let l = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === o && (l = false), l) {
        const a = r(this.instance);
        this.scroll = { animationId: this.root.animationId, phase: o, isRoot: a, offset: n(this.instance), wasRoot: this.scroll ? this.scroll.isRoot : a };
      }
    }
    resetTransform() {
      if (!i) return;
      const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, l = this.projectionDelta && !Em(this.projectionDelta), a = this.getTransformTemplate(), u = a ? a(this.latestValues, "") : void 0, c = u !== this.prevTransformTemplateValue;
      o && (l || yn(this.latestValues) || c) && (i(this.instance, u), this.shouldResetTransform = false, this.scheduleRender());
    }
    measure(o = true) {
      const l = this.measurePageBox();
      let a = this.removeElementScroll(l);
      return o && (a = this.removeTransform(a)), IS(a), { animationId: this.root.animationId, measuredBox: l, layoutBox: a, latestValues: {}, source: this.id };
    }
    measurePageBox() {
      var o;
      const { visualElement: l } = this.options;
      if (!l) return q();
      const a = l.measureViewportBox();
      if (!(((o = this.scroll) === null || o === void 0 ? void 0 : o.wasRoot) || this.path.some(zS))) {
        const { scroll: c } = this.root;
        c && (rr(a.x, c.offset.x), rr(a.y, c.offset.y));
      }
      return a;
    }
    removeElementScroll(o) {
      var l;
      const a = q();
      if (We(a, o), !((l = this.scroll) === null || l === void 0) && l.wasRoot) return a;
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u], { scroll: f, options: d } = c;
        c !== this.root && f && d.layoutScroll && (f.wasRoot && We(a, o), rr(a.x, f.offset.x), rr(a.y, f.offset.y));
      }
      return a;
    }
    applyTransform(o, l = false) {
      const a = q();
      We(a, o);
      for (let u = 0; u < this.path.length; u++) {
        const c = this.path[u];
        !l && c.options.layoutScroll && c.scroll && c !== c.root && ir(a, { x: -c.scroll.offset.x, y: -c.scroll.offset.y }), yn(c.latestValues) && ir(a, c.latestValues);
      }
      return yn(this.latestValues) && ir(a, this.latestValues), a;
    }
    removeTransform(o) {
      const l = q();
      We(l, o);
      for (let a = 0; a < this.path.length; a++) {
        const u = this.path[a];
        if (!u.instance || !yn(u.latestValues)) continue;
        Su(u.latestValues) && u.updateSnapshot();
        const c = q(), f = u.measurePageBox();
        We(c, f), Tm(l, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c);
      }
      return yn(this.latestValues) && Tm(l, this.latestValues), l;
    }
    setTargetDelta(o) {
      this.targetDelta = o, this.root.scheduleUpdateProjection(), this.isProjectionDirty = true;
    }
    setOptions(o) {
      this.options = { ...this.options, ...o, crossfade: o.crossfade !== void 0 ? o.crossfade : true };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = false;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== ie.timestamp && this.relativeParent.resolveTargetDelta(true);
    }
    resolveTargetDelta(o = false) {
      var l;
      const a = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
      const u = !!this.resumingFrom || this !== a;
      if (!(o || u && this.isSharedProjectionDirty || this.isProjectionDirty || !((l = this.parent) === null || l === void 0) && l.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
      const { layout: f, layoutId: d } = this.options;
      if (!(!this.layout || !(f || d))) {
        if (this.resolvedRelativeTargetAt = ie.timestamp, !this.targetDelta && !this.relativeTarget) {
          const g = this.getClosestProjectingParent();
          g && g.layout && this.animationProgress !== 1 ? (this.relativeParent = g, this.forceRelativeParentToResolveTarget(), this.relativeTarget = q(), this.relativeTargetOrigin = q(), di(this.relativeTargetOrigin, this.layout.layoutBox, g.layout.layoutBox), We(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
        }
        if (!(!this.relativeTarget && !this.targetDelta)) {
          if (this.target || (this.target = q(), this.targetWithTransforms = q()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Ww(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : We(this.target, this.layout.layoutBox), rm(this.target, this.targetDelta)) : We(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget) {
            this.attemptToResolveRelativeTarget = false;
            const g = this.getClosestProjectingParent();
            g && !!g.resumingFrom == !!this.resumingFrom && !g.options.layoutScroll && g.target && this.animationProgress !== 1 ? (this.relativeParent = g, this.forceRelativeParentToResolveTarget(), this.relativeTarget = q(), this.relativeTargetOrigin = q(), di(this.relativeTargetOrigin, this.target, g.target), We(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0;
          }
          pi && vn.resolvedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (!(!this.parent || Su(this.parent.latestValues) || em(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    calcProjection() {
      var o;
      const l = this.getLead(), a = !!this.resumingFrom || this !== l;
      let u = true;
      if ((this.isProjectionDirty || !((o = this.parent) === null || o === void 0) && o.isProjectionDirty) && (u = false), a && (this.isSharedProjectionDirty || this.isTransformDirty) && (u = false), this.resolvedRelativeTargetAt === ie.timestamp && (u = false), u) return;
      const { layout: c, layoutId: f } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(c || f)) return;
      We(this.layoutCorrected, this.layout.layoutBox);
      const d = this.treeScale.x, g = this.treeScale.y;
      Jw(this.layoutCorrected, this.treeScale, this.path, a), l.layout && !l.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (l.target = l.layout.layoutBox, l.targetWithTransforms = q());
      const { target: y } = l;
      if (!y) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Sm(this.prevProjectionDelta.x, this.projectionDelta.x), Sm(this.prevProjectionDelta.y, this.projectionDelta.y)), fi(this.projectionDelta, this.layoutCorrected, y, this.latestValues), (this.treeScale.x !== d || this.treeScale.y !== g || !Lm(this.projectionDelta.x, this.prevProjectionDelta.x) || !Lm(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = true, this.scheduleRender(), this.notifyListeners("projectionUpdate", y)), pi && vn.recalculatedProjection++;
    }
    hide() {
      this.isVisible = false;
    }
    show() {
      this.isVisible = true;
    }
    scheduleRender(o = true) {
      var l;
      if ((l = this.options.visualElement) === null || l === void 0 || l.scheduleRender(), o) {
        const a = this.getStack();
        a && a.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = nr(), this.projectionDelta = nr(), this.projectionDeltaWithTransform = nr();
    }
    setAnimationOrigin(o, l = false) {
      const a = this.snapshot, u = a ? a.latestValues : {}, c = { ...this.latestValues }, f = nr();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !l;
      const d = q(), g = a ? a.source : void 0, y = this.layout ? this.layout.source : void 0, v = g !== y, x = this.getStack(), p = !x || x.members.length <= 1, h = !!(v && !p && this.options.crossfade === true && !this.path.some(OS));
      this.animationProgress = 0;
      let m;
      this.mixTargetDelta = (w) => {
        const S = w / 1e3;
        Fm(f.x, o.x, S), Fm(f.y, o.y, S), this.setTargetDelta(f), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (di(d, this.layout.layoutBox, this.relativeParent.layout.layoutBox), NS(this.relativeTarget, this.relativeTargetOrigin, d, S), m && vS(this.relativeTarget, m) && (this.isProjectionDirty = false), m || (m = q()), We(m, this.relativeTarget)), v && (this.animationValues = c, dS(c, u, this.latestValues, S, h, p)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = S;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(o) {
      this.notifyListeners("animationStart"), this.currentAnimation && this.currentAnimation.stop(), this.resumingFrom && this.resumingFrom.currentAnimation && this.resumingFrom.currentAnimation.stop(), this.pendingAnimation && (Je(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = F.update(() => {
        no.hasAnimatedSinceResize = true, this.currentAnimation = dm(0, Vm, { ...o, onUpdate: (l) => {
          this.mixTargetDelta(l), o.onUpdate && o.onUpdate(l);
        }, onComplete: () => {
          o.onComplete && o.onComplete(), this.completeAnimation();
        } }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const o = this.getStack();
      o && o.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(Vm), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const o = this.getLead();
      let { targetWithTransforms: l, target: a, layout: u, latestValues: c } = o;
      if (!(!l || !a || !u)) {
        if (this !== o && this.layout && u && Um(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
          a = this.target || q();
          const f = Re(this.layout.layoutBox.x);
          a.x.min = o.target.x.min, a.x.max = a.x.min + f;
          const d = Re(this.layout.layoutBox.y);
          a.y.min = o.target.y.min, a.y.max = a.y.min + d;
        }
        We(l, a), ir(l, c), fi(this.projectionDeltaWithTransform, this.layoutCorrected, l, c);
      }
    }
    registerSharedNode(o, l) {
      this.sharedNodes.has(o) || this.sharedNodes.set(o, new wS()), this.sharedNodes.get(o).add(l);
      const u = l.options.initialPromotionConfig;
      l.promote({ transition: u ? u.transition : void 0, preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(l) : void 0 });
    }
    isLead() {
      const o = this.getStack();
      return o ? o.lead === this : true;
    }
    getLead() {
      var o;
      const { layoutId: l } = this.options;
      return l ? ((o = this.getStack()) === null || o === void 0 ? void 0 : o.lead) || this : this;
    }
    getPrevLead() {
      var o;
      const { layoutId: l } = this.options;
      return l ? (o = this.getStack()) === null || o === void 0 ? void 0 : o.prevLead : void 0;
    }
    getStack() {
      const { layoutId: o } = this.options;
      if (o) return this.root.sharedNodes.get(o);
    }
    promote({ needsReset: o, transition: l, preserveFollowOpacity: a } = {}) {
      const u = this.getStack();
      u && u.promote(this, a), o && (this.projectionDelta = void 0, this.needsReset = true), l && this.setOptions({ transition: l });
    }
    relegate() {
      const o = this.getStack();
      return o ? o.relegate(this) : false;
    }
    resetSkewAndRotation() {
      const { visualElement: o } = this.options;
      if (!o) return;
      let l = false;
      const { latestValues: a } = o;
      if ((a.z || a.rotate || a.rotateX || a.rotateY || a.rotateZ || a.skewX || a.skewY) && (l = true), !l) return;
      const u = {};
      a.z && Tu("z", o, u, this.animationValues);
      for (let c = 0; c < ku.length; c++) Tu(`rotate${ku[c]}`, o, u, this.animationValues), Tu(`skew${ku[c]}`, o, u, this.animationValues);
      o.render();
      for (const c in u) o.setStaticValue(c, u[c]), this.animationValues && (this.animationValues[c] = u[c]);
      o.scheduleRender();
    }
    getProjectionStyles(o) {
      var l, a;
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) return xS;
      const u = { visibility: "" }, c = this.getTransformTemplate();
      if (this.needsReset) return this.needsReset = false, u.opacity = "", u.pointerEvents = js(o == null ? void 0 : o.pointerEvents) || "", u.transform = c ? c(this.latestValues, "") : "none", u;
      const f = this.getLead();
      if (!this.projectionDelta || !this.layout || !f.target) {
        const v = {};
        return this.options.layoutId && (v.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, v.pointerEvents = js(o == null ? void 0 : o.pointerEvents) || ""), this.hasProjected && !yn(this.latestValues) && (v.transform = c ? c({}, "") : "none", this.hasProjected = false), v;
      }
      const d = f.animationValues || f.latestValues;
      this.applyTransformsToTarget(), u.transform = SS(this.projectionDeltaWithTransform, this.treeScale, d), c && (u.transform = c(d, u.transform));
      const { x: g, y } = this.projectionDelta;
      u.transformOrigin = `${g.origin * 100}% ${y.origin * 100}% 0`, f.animationValues ? u.opacity = f === this ? (a = (l = d.opacity) !== null && l !== void 0 ? l : this.latestValues.opacity) !== null && a !== void 0 ? a : 1 : this.preserveOpacity ? this.latestValues.opacity : d.opacityExit : u.opacity = f === this ? d.opacity !== void 0 ? d.opacity : "" : d.opacityExit !== void 0 ? d.opacityExit : 0;
      for (const v in Us) {
        if (d[v] === void 0) continue;
        const { correct: x, applyTo: p } = Us[v], h = u.transform === "none" ? d[v] : x(d[v], f);
        if (p) {
          const m = p.length;
          for (let w = 0; w < m; w++) u[p[w]] = h;
        } else u[v] = h;
      }
      return this.options.layoutId && (u.pointerEvents = f === this ? js(o == null ? void 0 : o.pointerEvents) || "" : "none"), u;
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((o) => {
        var l;
        return (l = o.currentAnimation) === null || l === void 0 ? void 0 : l.stop();
      }), this.root.nodes.forEach(Nm), this.root.sharedNodes.clear();
    }
  };
}
function TS(e) {
  e.updateLayout();
}
function PS(e) {
  var t;
  const n = ((t = e.resumeFrom) === null || t === void 0 ? void 0 : t.snapshot) || e.snapshot;
  if (e.isLead() && e.layout && n && e.hasListeners("didUpdate")) {
    const { layoutBox: r, measuredBox: i } = e.layout, { animationType: s } = e.options, o = n.source !== e.layout.source;
    s === "size" ? $e((f) => {
      const d = o ? n.measuredBox[f] : n.layoutBox[f], g = Re(d);
      d.min = r[f].min, d.max = d.min + g;
    }) : Um(s, n.layoutBox, r) && $e((f) => {
      const d = o ? n.measuredBox[f] : n.layoutBox[f], g = Re(r[f]);
      d.max = d.min + g, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = true, e.relativeTarget[f].max = e.relativeTarget[f].min + g);
    });
    const l = nr();
    fi(l, r, n.layoutBox);
    const a = nr();
    o ? fi(a, e.applyTransform(i, true), n.measuredBox) : fi(a, r, n.layoutBox);
    const u = !Em(l);
    let c = false;
    if (!e.resumeFrom) {
      const f = e.getClosestProjectingParent();
      if (f && !f.resumeFrom) {
        const { snapshot: d, layout: g } = f;
        if (d && g) {
          const y = q();
          di(y, n.layoutBox, d.layoutBox);
          const v = q();
          di(v, r, g.layoutBox), Mm(y, v) || (c = true), f.options.layoutRoot && (e.relativeTarget = v, e.relativeTargetOrigin = y, e.relativeParent = f);
        }
      }
    }
    e.notifyListeners("didUpdate", { layout: r, snapshot: n, delta: a, layoutDelta: l, hasLayoutChanged: u, hasRelativeTargetChanged: c });
  } else if (e.isLead()) {
    const { onExitComplete: r } = e.options;
    r && r();
  }
  e.options.transition = void 0;
}
function ES(e) {
  pi && vn.totalNodes++, e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function CS(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = false;
}
function AS(e) {
  e.clearSnapshot();
}
function Nm(e) {
  e.clearMeasurements();
}
function MS(e) {
  e.isLayoutDirty = false;
}
function DS(e) {
  const { visualElement: t } = e.options;
  t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function Om(e) {
  e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = true;
}
function LS(e) {
  e.resolveTargetDelta();
}
function VS(e) {
  e.calcProjection();
}
function RS(e) {
  e.resetSkewAndRotation();
}
function _S(e) {
  e.removeLeadSnapshot();
}
function Fm(e, t, n) {
  e.translate = K(t.translate, 0, n), e.scale = K(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function Im(e, t, n, r) {
  e.min = K(t.min, n.min, r), e.max = K(t.max, n.max, r);
}
function NS(e, t, n, r) {
  Im(e.x, t.x, n.x, r), Im(e.y, t.y, n.y, r);
}
function OS(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const FS = { duration: 0.45, ease: [0.4, 0, 0.1, 1] }, zm = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), jm = zm("applewebkit/") && !zm("chrome/") ? Math.round : Se;
function Bm(e) {
  e.min = jm(e.min), e.max = jm(e.max);
}
function IS(e) {
  Bm(e.x), Bm(e.y);
}
function Um(e, t, n) {
  return e === "position" || e === "preserve-aspect" && !$w(Dm(t), Dm(n), 0.2);
}
function zS(e) {
  var t;
  return e !== e.root && ((t = e.scroll) === null || t === void 0 ? void 0 : t.wasRoot);
}
const jS = _m({ attachResizeListener: (e, t) => ai(e, "resize", t), measureScroll: () => ({ x: document.documentElement.scrollLeft || document.body.scrollLeft, y: document.documentElement.scrollTop || document.body.scrollTop }), checkIsScrollRoot: () => true }), Pu = { current: void 0 }, $m = _m({ measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }), defaultParent: () => {
  if (!Pu.current) {
    const e = new jS({});
    e.mount(window), e.setOptions({ layoutScroll: true }), Pu.current = e;
  }
  return Pu.current;
}, resetTransform: (e, t) => {
  e.style.transform = t !== void 0 ? t : "none";
}, checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed" }), BS = { pan: { Feature: iS }, drag: { Feature: rS, ProjectionNode: $m, MeasureLayout: fm } };
function Wm(e, t, n) {
  const { props: r } = e;
  e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n, s = r[i];
  s && F.postRender(() => s(t, ui(t)));
}
class US extends Qt {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = K0(t, (n) => (Wm(this.node, n, "Start"), (r) => Wm(this.node, r, "End"))));
  }
  unmount() {
  }
}
class $S extends Qt {
  constructor() {
    super(...arguments), this.isActive = false;
  }
  onFocus() {
    let t = false;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = true;
    }
    !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", true), this.isActive = true);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", false), this.isActive = false);
  }
  mount() {
    this.unmount = li(ai(this.node.current, "focus", () => this.onFocus()), ai(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Hm(e, t, n) {
  const { props: r } = e;
  e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n), s = r[i];
  s && F.postRender(() => s(t, ui(t)));
}
class WS extends Qt {
  mount() {
    const { current: t } = this.node;
    t && (this.unmount = X0(t, (n) => (Hm(this.node, n, "Start"), (r, { success: i }) => Hm(this.node, r, i ? "End" : "Cancel")), { useGlobalTarget: this.node.props.globalTapTarget }));
  }
  unmount() {
  }
}
const Eu = /* @__PURE__ */ new WeakMap(), Cu = /* @__PURE__ */ new WeakMap(), HS = (e) => {
  const t = Eu.get(e.target);
  t && t(e);
}, KS = (e) => {
  e.forEach(HS);
};
function GS({ root: e, ...t }) {
  const n = e || document;
  Cu.has(n) || Cu.set(n, {});
  const r = Cu.get(n), i = JSON.stringify(t);
  return r[i] || (r[i] = new IntersectionObserver(KS, { root: e, ...t })), r[i];
}
function QS(e, t, n) {
  const r = GS(t);
  return Eu.set(e, n), r.observe(e), () => {
    Eu.delete(e), r.unobserve(e);
  };
}
const YS = { some: 0, all: 1 };
class XS extends Qt {
  constructor() {
    super(...arguments), this.hasEnteredView = false, this.isInView = false;
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(), { root: n, margin: r, amount: i = "some", once: s } = t, o = { root: n ? n.current : void 0, rootMargin: r, threshold: typeof i == "number" ? i : YS[i] }, l = (a) => {
      const { isIntersecting: u } = a;
      if (this.isInView === u || (this.isInView = u, s && !u && this.hasEnteredView)) return;
      u && (this.hasEnteredView = true), this.node.animationState && this.node.animationState.setActive("whileInView", u);
      const { onViewportEnter: c, onViewportLeave: f } = this.node.getProps(), d = u ? c : f;
      d && d(a);
    };
    return QS(this.node.current, o, l);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(ZS(t, n)) && this.startObserver();
  }
  unmount() {
  }
}
function ZS({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const qS = { inView: { Feature: XS }, tap: { Feature: WS }, focus: { Feature: $S }, hover: { Feature: US } }, JS = { layout: { ProjectionNode: $m, MeasureLayout: fm } }, Au = { current: null }, Km = { current: false };
function bS() {
  if (Km.current = true, !!Sa) if (window.matchMedia) {
    const e = window.matchMedia("(prefers-reduced-motion)"), t = () => Au.current = e.matches;
    e.addListener(t), t();
  } else Au.current = false;
}
const ex = [...vp, me, Gt], tx = (e) => ex.find(yp(e)), sr = /* @__PURE__ */ new WeakMap();
function nx(e, t, n) {
  for (const r in t) {
    const i = t[r], s = n[r];
    if (te(i)) e.addValue(r, i);
    else if (te(s)) e.addValue(r, ft(i, { owner: e }));
    else if (s !== i) if (e.hasValue(r)) {
      const o = e.getValue(r);
      o.liveStyle === true ? o.jump(i) : o.hasAnimated || o.set(i);
    } else {
      const o = e.getStaticValue(r);
      e.addValue(r, ft(o !== void 0 ? o : i, { owner: e }));
    }
  }
  for (const r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
const Gm = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
class Qm {
  scrapeMotionValuesFromProps(t, n, r) {
    return {};
  }
  constructor({ parent: t, props: n, presenceContext: r, reducedMotionConfig: i, blockInitialAnimation: s, visualState: o }, l = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = false, this.isControllingVariants = false, this.shouldReduceMotion = null, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = ru, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const g = ct.now();
      this.renderScheduledAt < g && (this.renderScheduledAt = g, F.render(this.render, false, true));
    };
    const { latestValues: a, renderState: u, onUpdate: c } = o;
    this.onUpdate = c, this.latestValues = a, this.baseTarget = { ...a }, this.initialValues = n.initial ? { ...a } : {}, this.renderState = u, this.parent = t, this.props = n, this.presenceContext = r, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = i, this.options = l, this.blockInitialAnimation = !!s, this.isControllingVariants = zs(n), this.isVariantNode = fh(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(t && t.current);
    const { willChange: f, ...d } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const g in d) {
      const y = d[g];
      a[g] !== void 0 && te(y) && y.set(a[g], false);
    }
  }
  mount(t) {
    this.current = t, sr.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((n, r) => this.bindToMotionValue(r, n)), Km.current || bS(), this.shouldReduceMotion = this.reducedMotionConfig === "never" ? false : this.reducedMotionConfig === "always" ? true : Au.current, this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext);
  }
  unmount() {
    sr.delete(this.current), this.projection && this.projection.unmount(), Je(this.notifyUpdate), Je(this.render), this.valueSubscriptions.forEach((t) => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this);
    for (const t in this.events) this.events[t].clear();
    for (const t in this.features) {
      const n = this.features[t];
      n && (n.unmount(), n.isMounted = false);
    }
    this.current = null;
  }
  bindToMotionValue(t, n) {
    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
    const r = hn.has(t), i = n.on("change", (l) => {
      this.latestValues[t] = l, this.props.onUpdate && F.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = true);
    }), s = n.on("renderRequest", this.scheduleRender);
    let o;
    window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, t, n)), this.valueSubscriptions.set(t, () => {
      i(), s(), o && o(), n.owner && n.stop();
    });
  }
  sortNodePosition(t) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in Zn) {
      const n = Zn[t];
      if (!n) continue;
      const { isEnabled: r, Feature: i } = n;
      if (!this.features[t] && i && r(this.props) && (this.features[t] = new i(this)), this.features[t]) {
        const s = this.features[t];
        s.isMounted ? s.update() : (s.mount(), s.isMounted = true);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : q();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  update(t, n) {
    (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let r = 0; r < Gm.length; r++) {
      const i = Gm[r];
      this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
      const s = "on" + i, o = t[s];
      o && (this.propEventSubscriptions[i] = this.on(i, o));
    }
    this.prevMotionValues = nx(this, this.scrapeMotionValuesFromProps(t, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue(), this.onUpdate && this.onUpdate(this);
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n) return n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t);
  }
  addValue(t, n) {
    const r = this.values.get(t);
    n !== r && (r && this.removeValue(t), this.bindToMotionValue(t, n), this.values.set(t, n), this.latestValues[t] = n.get());
  }
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    n && (n(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState);
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let r = this.values.get(t);
    return r === void 0 && n !== void 0 && (r = ft(n === null ? void 0 : n, { owner: this }), this.addValue(t, r)), r;
  }
  readValue(t, n) {
    var r;
    let i = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : (r = this.getBaseTargetFromProps(this.props, t)) !== null && r !== void 0 ? r : this.readValueFromInstance(this.current, t, this.options);
    return i != null && (typeof i == "string" && (mp(i) || np(i)) ? i = parseFloat(i) : !tx(i) && Gt.test(n) && (i = up(t, n)), this.setBaseTarget(t, te(i) ? i.get() : i)), te(i) ? i.get() : i;
  }
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  getBaseTarget(t) {
    var n;
    const { initial: r } = this.props;
    let i;
    if (typeof r == "string" || typeof r == "object") {
      const o = Ma(this.props, r, (n = this.presenceContext) === null || n === void 0 ? void 0 : n.custom);
      o && (i = o[t]);
    }
    if (r && i !== void 0) return i;
    const s = this.getBaseTargetFromProps(this.props, t);
    return s !== void 0 && !te(s) ? s : this.initialValues[t] !== void 0 && i === void 0 ? void 0 : this.baseTarget[t];
  }
  on(t, n) {
    return this.events[t] || (this.events[t] = new Ha()), this.events[t].add(n);
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
}
class Ym extends Qm {
  constructor() {
    super(...arguments), this.KeyframeResolver = Sp;
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    return t.style ? t.style[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: r }) {
    delete n[t], delete r[t];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    te(t) && (this.childSubscription = t.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
function rx(e) {
  return window.getComputedStyle(e);
}
class Xm extends Ym {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = Eh;
  }
  readValueFromInstance(t, n) {
    if (hn.has(n)) {
      const r = eu(n);
      return r && r.default || 0;
    } else {
      const r = rx(t), i = (wh(n) ? r.getPropertyValue(n) : r[n]) || 0;
      return typeof i == "string" ? i.trim() : i;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return lm(t, n);
  }
  build(t, n, r) {
    Ra(t, n, r.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return Fa(t, n, r);
  }
}
class Zm extends Ym {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = false, this.measureInstanceViewportBox = q;
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (hn.has(n)) {
      const r = eu(n);
      return r && r.default || 0;
    }
    return n = Ch.has(n) ? n : Ea(n), t.getAttribute(n);
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return Dh(t, n, r);
  }
  build(t, n, r) {
    _a(t, n, this.isSVGTag, r.transformTemplate);
  }
  renderInstance(t, n, r, i) {
    Ah(t, n, r, i);
  }
  mount(t) {
    this.isSVGTag = Oa(t.tagName), super.mount(t);
  }
}
const ix = (e, t) => Aa(e) ? new Zm(t) : new Xm(t, { allowProjection: e !== A.Fragment }), sx = B0({ ..._w, ...qS, ...BS, ...JS }, ix), ox = t0(sx);
function qm(e, t) {
  let n;
  const r = () => {
    const { currentTime: i } = t, o = (i === null ? 0 : i.value) / 100;
    n !== o && e(o), n = o;
  };
  return F.update(r, true), () => Je(r);
}
const ro = /* @__PURE__ */ new WeakMap();
let Yt;
function lx(e, t) {
  if (t) {
    const { inlineSize: n, blockSize: r } = t[0];
    return { width: n, height: r };
  } else return e instanceof SVGElement && "getBBox" in e ? e.getBBox() : { width: e.offsetWidth, height: e.offsetHeight };
}
function ax({ target: e, contentRect: t, borderBoxSize: n }) {
  var r;
  (r = ro.get(e)) === null || r === void 0 || r.forEach((i) => {
    i({ target: e, contentSize: t, get size() {
      return lx(e, n);
    } });
  });
}
function ux(e) {
  e.forEach(ax);
}
function cx() {
  typeof ResizeObserver > "u" || (Yt = new ResizeObserver(ux));
}
function fx(e, t) {
  Yt || cx();
  const n = Gs(e);
  return n.forEach((r) => {
    let i = ro.get(r);
    i || (i = /* @__PURE__ */ new Set(), ro.set(r, i)), i.add(t), Yt == null ? void 0 : Yt.observe(r);
  }), () => {
    n.forEach((r) => {
      const i = ro.get(r);
      i == null ? void 0 : i.delete(t), (i == null ? void 0 : i.size) || (Yt == null ? void 0 : Yt.unobserve(r));
    });
  };
}
const io = /* @__PURE__ */ new Set();
let mi;
function dx() {
  mi = () => {
    const e = { width: window.innerWidth, height: window.innerHeight }, t = { target: window, size: e, contentSize: e };
    io.forEach((n) => n(t));
  }, window.addEventListener("resize", mi);
}
function hx(e) {
  return io.add(e), mi || dx(), () => {
    io.delete(e), !io.size && mi && (mi = void 0);
  };
}
function px(e, t) {
  return typeof e == "function" ? hx(e) : fx(e, t);
}
const mx = 50, Jm = () => ({ current: 0, offset: [], progress: 0, scrollLength: 0, targetOffset: 0, targetLength: 0, containerLength: 0, velocity: 0 }), gx = () => ({ time: 0, x: Jm(), y: Jm() }), yx = { x: { length: "Width", position: "Left" }, y: { length: "Height", position: "Top" } };
function bm(e, t, n, r) {
  const i = n[t], { length: s, position: o } = yx[t], l = i.current, a = n.time;
  i.current = e[`scroll${o}`], i.scrollLength = e[`scroll${s}`] - e[`client${s}`], i.offset.length = 0, i.offset[0] = 0, i.offset[1] = i.scrollLength, i.progress = Ht(0, i.scrollLength, i.current);
  const u = r - a;
  i.velocity = u > mx ? 0 : Ka(i.current - l, u);
}
function vx(e, t, n) {
  bm(e, "x", t, n), bm(e, "y", t, n), t.time = n;
}
function wx(e, t) {
  const n = { x: 0, y: 0 };
  let r = e;
  for (; r && r !== t; ) if (r instanceof HTMLElement) n.x += r.offsetLeft, n.y += r.offsetTop, r = r.offsetParent;
  else if (r.tagName === "svg") {
    const i = r.getBoundingClientRect();
    r = r.parentElement;
    const s = r.getBoundingClientRect();
    n.x += i.left - s.left, n.y += i.top - s.top;
  } else if (r instanceof SVGGraphicsElement) {
    const { x: i, y: s } = r.getBBox();
    n.x += i, n.y += s;
    let o = null, l = r.parentNode;
    for (; !o; ) l.tagName === "svg" && (o = l), l = r.parentNode;
    r = o;
  } else break;
  return n;
}
const Mu = { start: 0, center: 0.5, end: 1 };
function eg(e, t, n = 0) {
  let r = 0;
  if (e in Mu && (e = Mu[e]), typeof e == "string") {
    const i = parseFloat(e);
    e.endsWith("px") ? r = i : e.endsWith("%") ? e = i / 100 : e.endsWith("vw") ? r = i / 100 * document.documentElement.clientWidth : e.endsWith("vh") ? r = i / 100 * document.documentElement.clientHeight : e = i;
  }
  return typeof e == "number" && (r = t * e), n + r;
}
const Sx = [0, 0];
function xx(e, t, n, r) {
  let i = Array.isArray(e) ? e : Sx, s = 0, o = 0;
  return typeof e == "number" ? i = [e, e] : typeof e == "string" && (e = e.trim(), e.includes(" ") ? i = e.split(" ") : i = [e, Mu[e] ? e : "0"]), s = eg(i[0], n, r), o = eg(i[1], t), s - o;
}
const kx = { All: [[0, 0], [1, 1]] }, Tx = { x: 0, y: 0 };
function Px(e) {
  return "getBBox" in e && e.tagName !== "svg" ? e.getBBox() : { width: e.clientWidth, height: e.clientHeight };
}
function Ex(e, t, n) {
  const { offset: r = kx.All } = n, { target: i = e, axis: s = "y" } = n, o = s === "y" ? "height" : "width", l = i !== e ? wx(i, e) : Tx, a = i === e ? { width: e.scrollWidth, height: e.scrollHeight } : Px(i), u = { width: e.clientWidth, height: e.clientHeight };
  t[s].offset.length = 0;
  let c = !t[s].interpolate;
  const f = r.length;
  for (let d = 0; d < f; d++) {
    const g = xx(r[d], u[o], a[o], l[s]);
    !c && g !== t[s].interpolatorOffsets[d] && (c = true), t[s].offset[d] = g;
  }
  c && (t[s].interpolate = fu(t[s].offset, du(r), { clamp: false }), t[s].interpolatorOffsets = [...t[s].offset]), t[s].progress = at(0, 1, t[s].interpolate(t[s].current));
}
function Cx(e, t = e, n) {
  if (n.x.targetOffset = 0, n.y.targetOffset = 0, t !== e) {
    let r = t;
    for (; r && r !== e; ) n.x.targetOffset += r.offsetLeft, n.y.targetOffset += r.offsetTop, r = r.offsetParent;
  }
  n.x.targetLength = t === e ? t.scrollWidth : t.clientWidth, n.y.targetLength = t === e ? t.scrollHeight : t.clientHeight, n.x.containerLength = e.clientWidth, n.y.containerLength = e.clientHeight;
}
function Ax(e, t, n, r = {}) {
  return { measure: () => Cx(e, r.target, n), update: (i) => {
    vx(e, n, i), (r.offset || r.target) && Ex(e, n, r);
  }, notify: () => t(n) };
}
const gi = /* @__PURE__ */ new WeakMap(), tg = /* @__PURE__ */ new WeakMap(), Du = /* @__PURE__ */ new WeakMap(), ng = (e) => e === document.documentElement ? window : e;
function Lu(e, { container: t = document.documentElement, ...n } = {}) {
  let r = Du.get(t);
  r || (r = /* @__PURE__ */ new Set(), Du.set(t, r));
  const i = gx(), s = Ax(t, e, i, n);
  if (r.add(s), !gi.has(t)) {
    const l = () => {
      for (const d of r) d.measure();
    }, a = () => {
      for (const d of r) d.update(ie.timestamp);
    }, u = () => {
      for (const d of r) d.notify();
    }, c = () => {
      F.read(l, false, true), F.read(a, false, true), F.update(u, false, true);
    };
    gi.set(t, c);
    const f = ng(t);
    window.addEventListener("resize", c, { passive: true }), t !== document.documentElement && tg.set(t, px(t, c)), f.addEventListener("scroll", c, { passive: true });
  }
  const o = gi.get(t);
  return F.read(o, false, true), () => {
    var l;
    Je(o);
    const a = Du.get(t);
    if (!a || (a.delete(s), a.size)) return;
    const u = gi.get(t);
    gi.delete(t), u && (ng(t).removeEventListener("scroll", u), (l = tg.get(t)) === null || l === void 0 || l(), window.removeEventListener("resize", u));
  };
}
function Mx({ source: e, container: t, axis: n = "y" }) {
  e && (t = e);
  const r = { value: 0 }, i = Lu((s) => {
    r.value = s[n].progress * 100;
  }, { container: t, axis: n });
  return { currentTime: r, cancel: i };
}
const Vu = /* @__PURE__ */ new Map();
function rg({ source: e, container: t = document.documentElement, axis: n = "y" } = {}) {
  e && (t = e), Vu.has(t) || Vu.set(t, {});
  const r = Vu.get(t);
  return r[n] || (r[n] = _h() ? new ScrollTimeline({ source: t, axis: n }) : Mx({ source: t, axis: n })), r[n];
}
function Dx(e) {
  return e.length === 2;
}
function ig(e) {
  return e && (e.target || e.offset);
}
function Lx(e, t) {
  return Dx(e) || ig(t) ? Lu((n) => {
    e(n[t.axis].progress, n);
  }, t) : qm(e, rg(t));
}
function Vx(e, t) {
  if (e.flatten(), ig(t)) return e.pause(), Lu((n) => {
    e.time = e.duration * n[t.axis].progress;
  }, t);
  {
    const n = rg(t);
    return e.attachTimeline ? e.attachTimeline(n, (r) => (r.pause(), qm((i) => {
      r.time = r.duration * i;
    }, n))) : Se;
  }
}
function Rx(e, { axis: t = "y", ...n } = {}) {
  const r = { axis: t, ...n };
  return typeof e == "function" ? Lx(e, r) : Vx(e, r);
}
function sg(e, t) {
  Qv(!!(!t || t.current));
}
const _x = () => ({ scrollX: ft(0), scrollY: ft(0), scrollXProgress: ft(0), scrollYProgress: ft(0) });
function Nx({ container: e, target: t, layoutEffect: n = true, ...r } = {}) {
  const i = fn(_x);
  return (n ? qr : A.useEffect)(() => (sg("target", t), sg("container", e), Rx((o, { x: l, y: a }) => {
    i.scrollX.set(l.current), i.scrollXProgress.set(l.progress), i.scrollY.set(a.current), i.scrollYProgress.set(a.progress);
  }, { ...r, container: (e == null ? void 0 : e.current) || void 0, target: (t == null ? void 0 : t.current) || void 0 })), [e, t, JSON.stringify(r.offset)]), i;
}
function Ru(e) {
  const t = fn(() => ft(e)), { isStatic: n } = A.useContext(dn);
  if (n) {
    const [, r] = A.useState(e);
    A.useEffect(() => t.on("change", r), []);
  }
  return t;
}
function og(e, t) {
  const n = Ru(t()), r = () => n.set(t());
  return r(), qr(() => {
    const i = () => F.preRender(r, false, true), s = e.map((o) => o.on("change", i));
    return () => {
      s.forEach((o) => o()), Je(r);
    };
  }), n;
}
function lg(e) {
  return typeof e == "number" ? e : parseFloat(e);
}
function Ox(e, t = {}) {
  const { isStatic: n } = A.useContext(dn), r = A.useRef(null), i = Ru(te(e) ? lg(e.get()) : e), s = A.useRef(i.get()), o = A.useRef(() => {
  }), l = () => {
    const u = r.current;
    u && u.time === 0 && u.sample(ie.delta), a(), r.current = ow({ keyframes: [i.get(), s.current], velocity: i.getVelocity(), type: "spring", restDelta: 1e-3, restSpeed: 0.01, ...t, onUpdate: o.current });
  }, a = () => {
    r.current && r.current.stop();
  };
  return A.useInsertionEffect(() => i.attach((u, c) => n ? c(u) : (s.current = u, o.current = c, F.update(l), i.get()), a), [JSON.stringify(t)]), qr(() => {
    if (te(e)) return e.on("change", (u) => i.set(lg(u)));
  }, [i]), i;
}
const Fx = (e) => e && typeof e == "object" && e.mix, Ix = (e) => Fx(e) ? e.mix : void 0;
function zx(...e) {
  const t = !Array.isArray(e[0]), n = t ? 0 : -1, r = e[0 + n], i = e[1 + n], s = e[2 + n], o = e[3 + n], l = fu(i, s, { mixer: Ix(s[0]), ...o });
  return t ? l(r) : l;
}
function jx(e) {
  ri.current = [], e();
  const t = og(ri.current, e);
  return ri.current = void 0, t;
}
function Bx(e, t, n, r) {
  if (typeof e == "function") return jx(e);
  const i = typeof t == "function" ? t : zx(t, n, r);
  return Array.isArray(e) ? ag(e, i) : ag([e], ([s]) => i(s));
}
function ag(e, t) {
  const n = fn(() => []);
  return og(e, () => {
    n.length = 0;
    const r = e.length;
    for (let i = 0; i < r; i++) n[i] = e[i].get();
    return t(n);
  });
}
const Ux = (e, t, n) => {
  const r = t - e;
  return ((n - e) % r + r) % r + e;
};
function ug(e, t) {
  return Vp(e) ? e[Ux(0, e.length, t)] : e;
}
function _u(e) {
  return typeof e == "object" && !Array.isArray(e);
}
function cg(e, t, n, r) {
  return typeof e == "string" && _u(t) ? Gs(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e : [e];
}
function $x(e, t, n) {
  return e * (t + 1);
}
function fg(e, t, n, r) {
  var i;
  return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : (i = r.get(t)) !== null && i !== void 0 ? i : e;
}
function Wx(e, t, n) {
  for (let r = 0; r < e.length; r++) {
    const i = e[r];
    i.at > t && i.at < n && (Ys(e, i), r--);
  }
}
function Hx(e, t, n, r, i, s) {
  Wx(e, i, s);
  for (let o = 0; o < t.length; o++) e.push({ value: t[o], at: K(i, s, r[o]), easing: ug(n, o) });
}
function Kx(e, t) {
  for (let n = 0; n < e.length; n++) e[n] = e[n] / (t + 1);
}
function Gx(e, t) {
  return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at;
}
const Qx = "easeInOut";
function Yx(e, { defaultTransition: t = {}, ...n } = {}, r, i) {
  const s = t.duration || 0.3, o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), a = {}, u = /* @__PURE__ */ new Map();
  let c = 0, f = 0, d = 0;
  for (let g = 0; g < e.length; g++) {
    const y = e[g];
    if (typeof y == "string") {
      u.set(y, f);
      continue;
    } else if (!Array.isArray(y)) {
      u.set(y.name, fg(f, y.at, c, u));
      continue;
    }
    let [v, x, p = {}] = y;
    p.at !== void 0 && (f = fg(f, p.at, c, u));
    let h = 0;
    const m = (w, S, k, C = 0, T = 0) => {
      const D = Xx(w), { delay: L = 0, times: z = du(D), type: _e = "keyframes", repeat: Ne, repeatType: wn, repeatDelay: so = 0, ...Sn } = S;
      let { ease: j = t.ease || "easeOut", duration: E } = S;
      const R = typeof L == "function" ? L(C, T) : L, _ = D.length, W = Hs(_e) ? _e : i == null ? void 0 : i[_e];
      if (_ <= 2 && W) {
        let dt = 100;
        if (_ === 2 && Jx(D)) {
          const or = D[1] - D[0];
          dt = Math.abs(or);
        }
        const Oe = { ...Sn };
        E !== void 0 && (Oe.duration = ot(E));
        const ht = $0(Oe, dt, W);
        j = ht.ease, E = ht.duration;
      }
      E ?? (E = s);
      const J = f + R;
      z.length === 1 && z[0] === 0 && (z[1] = 1);
      const Xt = z.length - D.length;
      if (Xt > 0 && _p(z, Xt), D.length === 1 && D.unshift(null), Ne) {
        E = $x(E, Ne);
        const dt = [...D], Oe = [...z];
        j = Array.isArray(j) ? [...j] : [j];
        const ht = [...j];
        for (let or = 0; or < Ne; or++) {
          D.push(...dt);
          for (let lr = 0; lr < dt.length; lr++) z.push(Oe[lr] + (or + 1)), j.push(lr === 0 ? "linear" : ug(ht, lr - 1));
        }
        Kx(z, Ne);
      }
      const et = J + E;
      Hx(k, D, j, z, J, et), h = Math.max(R + E, h), d = Math.max(et, d);
    };
    if (te(v)) {
      const w = dg(v, l);
      m(x, p, hg("default", w));
    } else {
      const w = cg(v, x, r, a), S = w.length;
      for (let k = 0; k < S; k++) {
        x = x, p = p;
        const C = w[k], T = dg(C, l);
        for (const D in x) m(x[D], Zx(p, D), hg(D, T), k, S);
      }
    }
    c = f, f += h;
  }
  return l.forEach((g, y) => {
    for (const v in g) {
      const x = g[v];
      x.sort(Gx);
      const p = [], h = [], m = [];
      for (let S = 0; S < x.length; S++) {
        const { at: k, value: C, easing: T } = x[S];
        p.push(C), h.push(Ht(0, d, k)), m.push(T || "easeOut");
      }
      h[0] !== 0 && (h.unshift(0), p.unshift(p[0]), m.unshift(Qx)), h[h.length - 1] !== 1 && (h.push(1), p.push(null)), o.has(y) || o.set(y, { keyframes: {}, transition: {} });
      const w = o.get(y);
      w.keyframes[v] = p, w.transition[v] = { ...t, duration: d, ease: m, times: h, ...n };
    }
  }), o;
}
function dg(e, t) {
  return !t.has(e) && t.set(e, {}), t.get(e);
}
function hg(e, t) {
  return t[e] || (t[e] = []), t[e];
}
function Xx(e) {
  return Array.isArray(e) ? e : [e];
}
function Zx(e, t) {
  return e && e[t] ? { ...e, ...e[t] } : { ...e };
}
const qx = (e) => typeof e == "number", Jx = (e) => e.every(qx);
function bx(e, t) {
  return e in t;
}
class ek extends Qm {
  constructor() {
    super(...arguments), this.type = "object";
  }
  readValueFromInstance(t, n) {
    if (bx(n, t)) {
      const r = t[n];
      if (typeof r == "string" || typeof r == "number") return r;
    }
  }
  getBaseTargetFromProps() {
  }
  removeValueFromRenderState(t, n) {
    delete n.output[t];
  }
  measureInstanceViewportBox() {
    return q();
  }
  build(t, n) {
    Object.assign(t.output, n);
  }
  renderInstance(t, { output: n }) {
    Object.assign(t, n);
  }
  sortInstanceNodePosition() {
    return 0;
  }
}
function tk(e) {
  const t = { presenceContext: null, props: {}, visualState: { renderState: { transform: {}, transformOrigin: {}, style: {}, vars: {}, attrs: {} }, latestValues: {} } }, n = hm(e) ? new Zm(t) : new Xm(t);
  n.mount(e), sr.set(e, n);
}
function nk(e) {
  const t = { presenceContext: null, props: {}, visualState: { renderState: { output: {} }, latestValues: {} } }, n = new ek(t);
  n.mount(e), sr.set(e, n);
}
function rk(e, t) {
  return te(e) || typeof e == "number" || typeof e == "string" && !_u(t);
}
function pg(e, t, n, r) {
  const i = [];
  if (rk(e, t)) i.push(dm(e, _u(t) && t.default || t, n && (n.default || n)));
  else {
    const s = cg(e, t, r), o = s.length;
    for (let l = 0; l < o; l++) {
      const a = s[l], u = a instanceof Element ? tk : nk;
      sr.has(a) || u(a);
      const c = sr.get(a), f = { ...n };
      "delay" in f && typeof f.delay == "function" && (f.delay = f.delay(l, o)), i.push(...pu(c, { ...t, transition: f }, {}));
    }
  }
  return i;
}
function ik(e, t, n) {
  const r = [];
  return Yx(e, t, n, { spring: cu }).forEach(({ keyframes: s, transition: o }, l) => {
    r.push(...pg(l, s, o));
  }), r;
}
function sk(e) {
  return Array.isArray(e) && e.some(Array.isArray);
}
function ok(e) {
  function t(n, r, i) {
    let s = [];
    return sk(n) ? s = ik(n, r, e) : s = pg(n, r, i, e), new Nh(s);
  }
  return t;
}
const lk = ok(), ak = { some: 0, all: 1 };
function uk(e, t, { root: n, margin: r, amount: i = "some" } = {}) {
  const s = Gs(e), o = /* @__PURE__ */ new WeakMap(), l = (u) => {
    u.forEach((c) => {
      const f = o.get(c.target);
      if (c.isIntersecting !== !!f) if (c.isIntersecting) {
        const d = t(c);
        typeof d == "function" ? o.set(c.target, d) : a.unobserve(c.target);
      } else typeof f == "function" && (f(c), o.delete(c.target));
    });
  }, a = new IntersectionObserver(l, { root: n, rootMargin: r, threshold: typeof i == "number" ? i : ak[i] });
  return s.forEach((u) => a.observe(u)), () => a.disconnect();
}
function ck(e, { root: t, margin: n, amount: r, once: i = false } = {}) {
  const [s, o] = A.useState(false);
  return A.useEffect(() => {
    if (!e.current || i && s) return;
    const l = () => (o(true), i ? void 0 : () => o(false)), a = { root: t && t.current || void 0, margin: n, amount: r };
    return uk(e.current, l, a);
  }, [t, e, n, i, r]), s;
}
const fk = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), mg = (...e) => e.filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
var dk = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
const hk = A.forwardRef(({ color: e = "currentColor", size: t = 24, strokeWidth: n = 2, absoluteStrokeWidth: r, className: i = "", children: s, iconNode: o, ...l }, a) => A.createElement("svg", { ref: a, ...dk, width: t, height: t, stroke: e, strokeWidth: r ? Number(n) * 24 / Number(t) : n, className: mg("lucide", i), ...l }, [...o.map(([u, c]) => A.createElement(u, c)), ...Array.isArray(s) ? s : [s]]));
const ce = (e, t) => {
  const n = A.forwardRef(({ className: r, ...i }, s) => A.createElement(hk, { ref: s, iconNode: t, className: mg(`lucide-${fk(e)}`, r), ...i }));
  return n.displayName = `${e}`, n;
};
const pk = ce("ArrowLeft", [["path", { d: "m12 19-7-7 7-7", key: "1l729n" }], ["path", { d: "M19 12H5", key: "x3x0zl" }]]);
const mk = ce("ArrowRight", [["path", { d: "M5 12h14", key: "1ays0h" }], ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]]);
const gk = ce("CalendarCheck", [["path", { d: "M8 2v4", key: "1cmpym" }], ["path", { d: "M16 2v4", key: "4m81vk" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }], ["path", { d: "M3 10h18", key: "8toen8" }], ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]]);
const yk = ce("Disc3", [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }], ["path", { d: "M6 12c0-1.7.7-3.2 1.8-4.2", key: "oqkarx" }], ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }], ["path", { d: "M18 12c0 1.7-.7 3.2-1.8 4.2", key: "1eah9h" }]]);
const vk = ce("ExternalLink", [["path", { d: "M15 3h6v6", key: "1q9fwt" }], ["path", { d: "M10 14 21 3", key: "gplh6r" }], ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]]);
const wk = ce("GalleryHorizontal", [["path", { d: "M2 3v18", key: "pzttux" }], ["rect", { width: "12", height: "18", x: "6", y: "3", rx: "2", key: "btr8bg" }], ["path", { d: "M22 3v18", key: "6jf3v" }]]);
const Sk = ce("GraduationCap", [["path", { d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z", key: "j76jl0" }], ["path", { d: "M22 10v6", key: "1lu8f3" }], ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]]);
const xk = ce("Instagram", [["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }], ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }], ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }]]);
const kk = ce("LayoutGrid", [["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }], ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }], ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }], ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]]);
const Tk = ce("MessageCircle", [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]]);
const Pk = ce("MicVocal", [["path", { d: "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12", key: "80a601" }], ["path", { d: "M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5", key: "j0ngtp" }], ["circle", { cx: "16", cy: "7", r: "5", key: "d08jfb" }]]);
const Ek = ce("Pause", [["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }], ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]]);
const Ck = ce("Play", [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]]);
const Ak = ce("Presentation", [["path", { d: "M2 3h20", key: "91anmk" }], ["path", { d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3", key: "2k9sn8" }], ["path", { d: "m7 21 5-5 5 5", key: "bip4we" }]]);
const Mk = ce("Send", [["path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z", key: "1ffxy3" }], ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]]);
const Dk = ce("X", [["path", { d: "M18 6 6 18", key: "1bl5f8" }], ["path", { d: "m6 6 12 12", key: "d8bk6v" }]]);
const Lk = ce("Youtube", [["path", { d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17", key: "1q2vi4" }], ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }]]);
export {
  Gv as A,
  gk as C,
  yk as D,
  vk as E,
  Sk as G,
  xk as I,
  kk as L,
  e0 as M,
  Ck as P,
  Mk as S,
  Dk as X,
  Lk as Y,
  Ox as a,
  Ek as b,
  Pk as c,
  Ak as d,
  Bx as e,
  wk as f,
  pk as g,
  mk as h,
  Tk as i,
  He as j,
  Ru as k,
  ck as l,
  ox as m,
  lk as n,
  th as o,
  A as r,
  Nx as u
};
