(function() {
  const i = document.createElement("link").relList;
  if (i && i.supports && i.supports("modulepreload"))
    return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]'))
    a(c);
  new MutationObserver((c) => {
    for (const d of c)
      if (d.type === "childList")
        for (const h of d.addedNodes)
          h.tagName === "LINK" && h.rel === "modulepreload" && a(h);
  }).observe(document, { childList: !0, subtree: !0 });
  function o(c) {
    const d = {};
    return c.integrity && (d.integrity = c.integrity), c.referrerPolicy && (d.referrerPolicy = c.referrerPolicy), c.crossOrigin === "use-credentials" ? d.credentials = "include" : c.crossOrigin === "anonymous" ? d.credentials = "omit" : d.credentials = "same-origin", d;
  }
  function a(c) {
    if (c.ep)
      return;
    c.ep = !0;
    const d = o(c);
    fetch(c.href, d);
  }
})();
function getDefaultExportFromCjs(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var jsxRuntime = { exports: {} }, reactJsxRuntime_production_min = {}, react = { exports: {} }, react_production_min = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l$1 = Symbol.for("react.element"), n$2 = Symbol.for("react.portal"), p$2 = Symbol.for("react.fragment"), q$1 = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t$1 = Symbol.for("react.provider"), u = Symbol.for("react.context"), v$1 = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z$1 = Symbol.iterator;
function A$1(e) {
  return e === null || typeof e != "object" ? null : (e = z$1 && e[z$1] || e["@@iterator"], typeof e == "function" ? e : null);
}
var B$1 = { isMounted: function() {
  return !1;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, C$1 = Object.assign, D$1 = {};
function E$1(e, i, o) {
  this.props = e, this.context = i, this.refs = D$1, this.updater = o || B$1;
}
E$1.prototype.isReactComponent = {}, E$1.prototype.setState = function(e, i) {
  if (typeof e != "object" && typeof e != "function" && e != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, e, i, "setState");
}, E$1.prototype.forceUpdate = function(e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function F() {
}
F.prototype = E$1.prototype;
function G$1(e, i, o) {
  this.props = e, this.context = i, this.refs = D$1, this.updater = o || B$1;
}
var H$1 = G$1.prototype = new F();
H$1.constructor = G$1, C$1(H$1, E$1.prototype), H$1.isPureReactComponent = !0;
var I$1 = Array.isArray, J = Object.prototype.hasOwnProperty, K$1 = { current: null }, L$2 = { key: !0, ref: !0, __self: !0, __source: !0 };
function M$1(e, i, o) {
  var a, c = {}, d = null, h = null;
  if (i != null) for (a in i.ref !== void 0 && (h = i.ref), i.key !== void 0 && (d = "" + i.key), i) J.call(i, a) && !L$2.hasOwnProperty(a) && (c[a] = i[a]);
  var g = arguments.length - 2;
  if (g === 1) c.children = o;
  else if (1 < g) {
    for (var j = Array(g), $ = 0; $ < g; $++) j[$] = arguments[$ + 2];
    c.children = j;
  }
  if (e && e.defaultProps) for (a in g = e.defaultProps, g) c[a] === void 0 && (c[a] = g[a]);
  return { $$typeof: l$1, type: e, key: d, ref: h, props: c, _owner: K$1.current };
}
function N$1(e, i) {
  return { $$typeof: l$1, type: e.type, key: i, ref: e.ref, props: e.props, _owner: e._owner };
}
function O$1(e) {
  return typeof e == "object" && e !== null && e.$$typeof === l$1;
}
function escape(e) {
  var i = { "=": "=0", ":": "=2" };
  return "$" + e.replace(/[=:]/g, function(o) {
    return i[o];
  });
}
var P$1 = /\/+/g;
function Q$1(e, i) {
  return typeof e == "object" && e !== null && e.key != null ? escape("" + e.key) : i.toString(36);
}
function R$1(e, i, o, a, c) {
  var d = typeof e;
  (d === "undefined" || d === "boolean") && (e = null);
  var h = !1;
  if (e === null) h = !0;
  else switch (d) {
    case "string":
    case "number":
      h = !0;
      break;
    case "object":
      switch (e.$$typeof) {
        case l$1:
        case n$2:
          h = !0;
      }
  }
  if (h) return h = e, c = c(h), e = a === "" ? "." + Q$1(h, 0) : a, I$1(c) ? (o = "", e != null && (o = e.replace(P$1, "$&/") + "/"), R$1(c, i, o, "", function($) {
    return $;
  })) : c != null && (O$1(c) && (c = N$1(c, o + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P$1, "$&/") + "/") + e)), i.push(c)), 1;
  if (h = 0, a = a === "" ? "." : a + ":", I$1(e)) for (var g = 0; g < e.length; g++) {
    d = e[g];
    var j = a + Q$1(d, g);
    h += R$1(d, i, o, j, c);
  }
  else if (j = A$1(e), typeof j == "function") for (e = j.call(e), g = 0; !(d = e.next()).done; ) d = d.value, j = a + Q$1(d, g++), h += R$1(d, i, o, j, c);
  else if (d === "object") throw i = String(e), Error("Objects are not valid as a React child (found: " + (i === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : i) + "). If you meant to render a collection of children, use an array instead.");
  return h;
}
function S$1(e, i, o) {
  if (e == null) return e;
  var a = [], c = 0;
  return R$1(e, a, "", "", function(d) {
    return i.call(o, d, c++);
  }), a;
}
function T$1(e) {
  if (e._status === -1) {
    var i = e._result;
    i = i(), i.then(function(o) {
      (e._status === 0 || e._status === -1) && (e._status = 1, e._result = o);
    }, function(o) {
      (e._status === 0 || e._status === -1) && (e._status = 2, e._result = o);
    }), e._status === -1 && (e._status = 0, e._result = i);
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var U$1 = { current: null }, V$1 = { transition: null }, W$1 = { ReactCurrentDispatcher: U$1, ReactCurrentBatchConfig: V$1, ReactCurrentOwner: K$1 };
function X$1() {
  throw Error("act(...) is not supported in production builds of React.");
}
react_production_min.Children = { map: S$1, forEach: function(e, i, o) {
  S$1(e, function() {
    i.apply(this, arguments);
  }, o);
}, count: function(e) {
  var i = 0;
  return S$1(e, function() {
    i++;
  }), i;
}, toArray: function(e) {
  return S$1(e, function(i) {
    return i;
  }) || [];
}, only: function(e) {
  if (!O$1(e)) throw Error("React.Children.only expected to receive a single React element child.");
  return e;
} }, react_production_min.Component = E$1, react_production_min.Fragment = p$2, react_production_min.Profiler = r, react_production_min.PureComponent = G$1, react_production_min.StrictMode = q$1, react_production_min.Suspense = w, react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W$1, react_production_min.act = X$1, react_production_min.cloneElement = function(e, i, o) {
  if (e == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
  var a = C$1({}, e.props), c = e.key, d = e.ref, h = e._owner;
  if (i != null) {
    if (i.ref !== void 0 && (d = i.ref, h = K$1.current), i.key !== void 0 && (c = "" + i.key), e.type && e.type.defaultProps) var g = e.type.defaultProps;
    for (j in i) J.call(i, j) && !L$2.hasOwnProperty(j) && (a[j] = i[j] === void 0 && g !== void 0 ? g[j] : i[j]);
  }
  var j = arguments.length - 2;
  if (j === 1) a.children = o;
  else if (1 < j) {
    g = Array(j);
    for (var $ = 0; $ < j; $++) g[$] = arguments[$ + 2];
    a.children = g;
  }
  return { $$typeof: l$1, type: e.type, key: c, ref: d, props: a, _owner: h };
}, react_production_min.createContext = function(e) {
  return e = { $$typeof: u, _currentValue: e, _currentValue2: e, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, e.Provider = { $$typeof: t$1, _context: e }, e.Consumer = e;
}, react_production_min.createElement = M$1, react_production_min.createFactory = function(e) {
  var i = M$1.bind(null, e);
  return i.type = e, i;
}, react_production_min.createRef = function() {
  return { current: null };
}, react_production_min.forwardRef = function(e) {
  return { $$typeof: v$1, render: e };
}, react_production_min.isValidElement = O$1, react_production_min.lazy = function(e) {
  return { $$typeof: y, _payload: { _status: -1, _result: e }, _init: T$1 };
}, react_production_min.memo = function(e, i) {
  return { $$typeof: x, type: e, compare: i === void 0 ? null : i };
}, react_production_min.startTransition = function(e) {
  var i = V$1.transition;
  V$1.transition = {};
  try {
    e();
  } finally {
    V$1.transition = i;
  }
}, react_production_min.unstable_act = X$1, react_production_min.useCallback = function(e, i) {
  return U$1.current.useCallback(e, i);
}, react_production_min.useContext = function(e) {
  return U$1.current.useContext(e);
}, react_production_min.useDebugValue = function() {
}, react_production_min.useDeferredValue = function(e) {
  return U$1.current.useDeferredValue(e);
}, react_production_min.useEffect = function(e, i) {
  return U$1.current.useEffect(e, i);
}, react_production_min.useId = function() {
  return U$1.current.useId();
}, react_production_min.useImperativeHandle = function(e, i, o) {
  return U$1.current.useImperativeHandle(e, i, o);
}, react_production_min.useInsertionEffect = function(e, i) {
  return U$1.current.useInsertionEffect(e, i);
}, react_production_min.useLayoutEffect = function(e, i) {
  return U$1.current.useLayoutEffect(e, i);
}, react_production_min.useMemo = function(e, i) {
  return U$1.current.useMemo(e, i);
}, react_production_min.useReducer = function(e, i, o) {
  return U$1.current.useReducer(e, i, o);
}, react_production_min.useRef = function(e) {
  return U$1.current.useRef(e);
}, react_production_min.useState = function(e) {
  return U$1.current.useState(e);
}, react_production_min.useSyncExternalStore = function(e, i, o) {
  return U$1.current.useSyncExternalStore(e, i, o);
}, react_production_min.useTransition = function() {
  return U$1.current.useTransition();
}, react_production_min.version = "18.3.1", react.exports = react_production_min;
var reactExports = react.exports;
const React = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f = reactExports, k = Symbol.for("react.element"), l = Symbol.for("react.fragment"), m$1 = Object.prototype.hasOwnProperty, n$1 = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p$1 = { key: !0, ref: !0, __self: !0, __source: !0 };
function q(e, i, o) {
  var a, c = {}, d = null, h = null;
  o !== void 0 && (d = "" + o), i.key !== void 0 && (d = "" + i.key), i.ref !== void 0 && (h = i.ref);
  for (a in i) m$1.call(i, a) && !p$1.hasOwnProperty(a) && (c[a] = i[a]);
  if (e && e.defaultProps) for (a in i = e.defaultProps, i) c[a] === void 0 && (c[a] = i[a]);
  return { $$typeof: k, type: e, key: d, ref: h, props: c, _owner: n$1.current };
}
reactJsxRuntime_production_min.Fragment = l, reactJsxRuntime_production_min.jsx = q, reactJsxRuntime_production_min.jsxs = q, jsxRuntime.exports = reactJsxRuntime_production_min;
var jsxRuntimeExports = jsxRuntime.exports, reactDom = { exports: {} }, reactDom_production_min = {}, scheduler = { exports: {} }, scheduler_production_min = {};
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
  function i(dn, vn) {
    var yn = dn.length;
    dn.push(vn);
    e: for (; 0 < yn; ) {
      var En = yn - 1 >>> 1, Sn = dn[En];
      if (0 < c(Sn, vn)) dn[En] = vn, dn[yn] = Sn, yn = En;
      else break e;
    }
  }
  function o(dn) {
    return dn.length === 0 ? null : dn[0];
  }
  function a(dn) {
    if (dn.length === 0) return null;
    var vn = dn[0], yn = dn.pop();
    if (yn !== vn) {
      dn[0] = yn;
      e: for (var En = 0, Sn = dn.length, _n = Sn >>> 1; En < _n; ) {
        var An = 2 * (En + 1) - 1, Ln = dn[An], Pn = An + 1, Tn = dn[Pn];
        if (0 > c(Ln, yn)) Pn < Sn && 0 > c(Tn, Ln) ? (dn[En] = Tn, dn[Pn] = yn, En = Pn) : (dn[En] = Ln, dn[An] = yn, En = An);
        else if (Pn < Sn && 0 > c(Tn, yn)) dn[En] = Tn, dn[Pn] = yn, En = Pn;
        else break e;
      }
    }
    return vn;
  }
  function c(dn, vn) {
    var yn = dn.sortIndex - vn.sortIndex;
    return yn !== 0 ? yn : dn.id - vn.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var d = performance;
    e.unstable_now = function() {
      return d.now();
    };
  } else {
    var h = Date, g = h.now();
    e.unstable_now = function() {
      return h.now() - g;
    };
  }
  var j = [], $ = [], en = 1, tn = null, nn = 3, sn = !1, an = !1, un = !1, kn = typeof setTimeout == "function" ? setTimeout : null, b = typeof clearTimeout == "function" ? clearTimeout : null, _ = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function _e(dn) {
    for (var vn = o($); vn !== null; ) {
      if (vn.callback === null) a($);
      else if (vn.startTime <= dn) a($), vn.sortIndex = vn.expirationTime, i(j, vn);
      else break;
      vn = o($);
    }
  }
  function ln(dn) {
    if (un = !1, _e(dn), !an) if (o(j) !== null) an = !0, wn(cn);
    else {
      var vn = o($);
      vn !== null && Cn(ln, vn.startTime - dn);
    }
  }
  function cn(dn, vn) {
    an = !1, un && (un = !1, b(hn), hn = -1), sn = !0;
    var yn = nn;
    try {
      for (_e(vn), tn = o(j); tn !== null && (!(tn.expirationTime > vn) || dn && !Nn()); ) {
        var En = tn.callback;
        if (typeof En == "function") {
          tn.callback = null, nn = tn.priorityLevel;
          var Sn = En(tn.expirationTime <= vn);
          vn = e.unstable_now(), typeof Sn == "function" ? tn.callback = Sn : tn === o(j) && a(j), _e(vn);
        } else a(j);
        tn = o(j);
      }
      if (tn !== null) var _n = !0;
      else {
        var An = o($);
        An !== null && Cn(ln, An.startTime - vn), _n = !1;
      }
      return _n;
    } finally {
      tn = null, nn = yn, sn = !1;
    }
  }
  var fn = !1, pn = null, hn = -1, xn = 5, gn = -1;
  function Nn() {
    return !(e.unstable_now() - gn < xn);
  }
  function on() {
    if (pn !== null) {
      var dn = e.unstable_now();
      gn = dn;
      var vn = !0;
      try {
        vn = pn(!0, dn);
      } finally {
        vn ? mn() : (fn = !1, pn = null);
      }
    } else fn = !1;
  }
  var mn;
  if (typeof _ == "function") mn = function() {
    _(on);
  };
  else if (typeof MessageChannel < "u") {
    var jn = new MessageChannel(), rn = jn.port2;
    jn.port1.onmessage = on, mn = function() {
      rn.postMessage(null);
    };
  } else mn = function() {
    kn(on, 0);
  };
  function wn(dn) {
    pn = dn, fn || (fn = !0, mn());
  }
  function Cn(dn, vn) {
    hn = kn(function() {
      dn(e.unstable_now());
    }, vn);
  }
  e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(dn) {
    dn.callback = null;
  }, e.unstable_continueExecution = function() {
    an || sn || (an = !0, wn(cn));
  }, e.unstable_forceFrameRate = function(dn) {
    0 > dn || 125 < dn ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : xn = 0 < dn ? Math.floor(1e3 / dn) : 5;
  }, e.unstable_getCurrentPriorityLevel = function() {
    return nn;
  }, e.unstable_getFirstCallbackNode = function() {
    return o(j);
  }, e.unstable_next = function(dn) {
    switch (nn) {
      case 1:
      case 2:
      case 3:
        var vn = 3;
        break;
      default:
        vn = nn;
    }
    var yn = nn;
    nn = vn;
    try {
      return dn();
    } finally {
      nn = yn;
    }
  }, e.unstable_pauseExecution = function() {
  }, e.unstable_requestPaint = function() {
  }, e.unstable_runWithPriority = function(dn, vn) {
    switch (dn) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        dn = 3;
    }
    var yn = nn;
    nn = dn;
    try {
      return vn();
    } finally {
      nn = yn;
    }
  }, e.unstable_scheduleCallback = function(dn, vn, yn) {
    var En = e.unstable_now();
    switch (typeof yn == "object" && yn !== null ? (yn = yn.delay, yn = typeof yn == "number" && 0 < yn ? En + yn : En) : yn = En, dn) {
      case 1:
        var Sn = -1;
        break;
      case 2:
        Sn = 250;
        break;
      case 5:
        Sn = 1073741823;
        break;
      case 4:
        Sn = 1e4;
        break;
      default:
        Sn = 5e3;
    }
    return Sn = yn + Sn, dn = { id: en++, callback: vn, priorityLevel: dn, startTime: yn, expirationTime: Sn, sortIndex: -1 }, yn > En ? (dn.sortIndex = yn, i($, dn), o(j) === null && dn === o($) && (un ? (b(hn), hn = -1) : un = !0, Cn(ln, yn - En))) : (dn.sortIndex = Sn, i(j, dn), an || sn || (an = !0, wn(cn))), dn;
  }, e.unstable_shouldYield = Nn, e.unstable_wrapCallback = function(dn) {
    var vn = nn;
    return function() {
      var yn = nn;
      nn = vn;
      try {
        return dn.apply(this, arguments);
      } finally {
        nn = yn;
      }
    };
  };
})(scheduler_production_min), scheduler.exports = scheduler_production_min;
var schedulerExports = scheduler.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aa = reactExports, ca = schedulerExports;
function p(e) {
  for (var i = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, o = 1; o < arguments.length; o++) i += "&args[]=" + encodeURIComponent(arguments[o]);
  return "Minified React error #" + e + "; visit " + i + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var da = /* @__PURE__ */ new Set(), ea = {};
function fa(e, i) {
  ha(e, i), ha(e + "Capture", i);
}
function ha(e, i) {
  for (ea[e] = i, e = 0; e < i.length; e++) da.add(i[e]);
}
var ia = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), ja = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
function oa(e) {
  return ja.call(ma, e) ? !0 : ja.call(la, e) ? !1 : ka.test(e) ? ma[e] = !0 : (la[e] = !0, !1);
}
function pa(e, i, o, a) {
  if (o !== null && o.type === 0) return !1;
  switch (typeof i) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return a ? !1 : o !== null ? !o.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function qa(e, i, o, a) {
  if (i === null || typeof i > "u" || pa(e, i, o, a)) return !0;
  if (a) return !1;
  if (o !== null) switch (o.type) {
    case 3:
      return !i;
    case 4:
      return i === !1;
    case 5:
      return isNaN(i);
    case 6:
      return isNaN(i) || 1 > i;
  }
  return !1;
}
function v(e, i, o, a, c, d, h) {
  this.acceptsBooleans = i === 2 || i === 3 || i === 4, this.attributeName = a, this.attributeNamespace = c, this.mustUseProperty = o, this.propertyName = e, this.type = i, this.sanitizeURL = d, this.removeEmptyString = h;
}
var z = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
  z[e] = new v(e, 0, !1, e, null, !1, !1);
}), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
  var i = e[0];
  z[i] = new v(i, 1, !1, e[1], null, !1, !1);
}), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
  z[e] = new v(e, 2, !1, e.toLowerCase(), null, !1, !1);
}), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
  z[e] = new v(e, 2, !1, e, null, !1, !1);
}), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
  z[e] = new v(e, 3, !1, e.toLowerCase(), null, !1, !1);
}), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
  z[e] = new v(e, 3, !0, e, null, !1, !1);
}), ["capture", "download"].forEach(function(e) {
  z[e] = new v(e, 4, !1, e, null, !1, !1);
}), ["cols", "rows", "size", "span"].forEach(function(e) {
  z[e] = new v(e, 6, !1, e, null, !1, !1);
}), ["rowSpan", "start"].forEach(function(e) {
  z[e] = new v(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var ra = /[\-:]([a-z])/g;
function sa(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
  var i = e.replace(
    ra,
    sa
  );
  z[i] = new v(i, 1, !1, e, null, !1, !1);
}), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
  var i = e.replace(ra, sa);
  z[i] = new v(i, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
}), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
  var i = e.replace(ra, sa);
  z[i] = new v(i, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
}), ["tabIndex", "crossOrigin"].forEach(function(e) {
  z[e] = new v(e, 1, !1, e.toLowerCase(), null, !1, !1);
}), z.xlinkHref = new v("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
  z[e] = new v(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function ta(e, i, o, a) {
  var c = z.hasOwnProperty(i) ? z[i] : null;
  (c !== null ? c.type !== 0 : a || !(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N") && (qa(i, o, c, a) && (o = null), a || c === null ? oa(i) && (o === null ? e.removeAttribute(i) : e.setAttribute(i, "" + o)) : c.mustUseProperty ? e[c.propertyName] = o === null ? c.type === 3 ? !1 : "" : o : (i = c.attributeName, a = c.attributeNamespace, o === null ? e.removeAttribute(i) : (c = c.type, o = c === 3 || c === 4 && o === !0 ? "" : "" + o, a ? e.setAttributeNS(a, i, o) : e.setAttribute(i, o))));
    }
