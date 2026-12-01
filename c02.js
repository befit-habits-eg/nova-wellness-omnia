var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = Symbol.for("react.element"), wa = Symbol.for("react.portal"), ya = Symbol.for("react.fragment"), za = Symbol.for("react.strict_mode"), Aa = Symbol.for("react.profiler"), Ba = Symbol.for("react.provider"), Ca = Symbol.for("react.context"), Da = Symbol.for("react.forward_ref"), Ea = Symbol.for("react.suspense"), Fa = Symbol.for("react.suspense_list"), Ga = Symbol.for("react.memo"), Ha = Symbol.for("react.lazy"), Ia = Symbol.for("react.offscreen"), Ja = Symbol.iterator;
function Ka(e) {
  return e === null || typeof e != "object" ? null : (e = Ja && e[Ja] || e["@@iterator"], typeof e == "function" ? e : null);
}
var A = Object.assign, La;
function Ma(e) {
  if (La === void 0) try {
    throw Error();
  } catch (o) {
    var i = o.stack.trim().match(/\n( *(at )?)/);
    La = i && i[1] || "";
  }
  return `
` + La + e;
}
var Na = !1;
function Oa(e, i) {
  if (!e || Na) return "";
  Na = !0;
  var o = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (i) if (i = function() {
      throw Error();
    }, Object.defineProperty(i.prototype, "props", { set: function() {
      throw Error();
    } }), typeof Reflect == "object" && Reflect.construct) {
      try {
        Reflect.construct(i, []);
      } catch ($) {
        var a = $;
      }
      Reflect.construct(e, [], i);
    } else {
      try {
        i.call();
      } catch ($) {
        a = $;
      }
      e.call(i.prototype);
    }
    else {
      try {
        throw Error();
      } catch ($) {
        a = $;
      }
      e();
    }
  } catch ($) {
    if ($ && a && typeof $.stack == "string") {
      for (var c = $.stack.split(`
`), d = a.stack.split(`
`), h = c.length - 1, g = d.length - 1; 1 <= h && 0 <= g && c[h] !== d[g]; ) g--;
      for (; 1 <= h && 0 <= g; h--, g--) if (c[h] !== d[g]) {
        if (h !== 1 || g !== 1)
          do
            if (h--, g--, 0 > g || c[h] !== d[g]) {
              var j = `
` + c[h].replace(" at new ", " at ");
              return e.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", e.displayName)), j;
            }
          while (1 <= h && 0 <= g);
        break;
      }
    }
  } finally {
    Na = !1, Error.prepareStackTrace = o;
  }
  return (e = e ? e.displayName || e.name : "") ? Ma(e) : "";
}
function Pa(e) {
  switch (e.tag) {
    case 5:
      return Ma(e.type);
    case 16:
      return Ma("Lazy");
    case 13:
      return Ma("Suspense");
    case 19:
      return Ma("SuspenseList");
    case 0:
    case 2:
    case 15:
      return e = Oa(e.type, !1), e;
    case 11:
      return e = Oa(e.type.render, !1), e;
    case 1:
      return e = Oa(e.type, !0), e;
    default:
      return "";
  }
}
function Qa(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case ya:
      return "Fragment";
    case wa:
      return "Portal";
    case Aa:
      return "Profiler";
    case za:
      return "StrictMode";
    case Ea:
      return "Suspense";
    case Fa:
      return "SuspenseList";
  }
  if (typeof e == "object") switch (e.$$typeof) {
    case Ca:
      return (e.displayName || "Context") + ".Consumer";
    case Ba:
      return (e._context.displayName || "Context") + ".Provider";
    case Da:
      var i = e.render;
      return e = e.displayName, e || (e = i.displayName || i.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
    case Ga:
      return i = e.displayName || null, i !== null ? i : Qa(e.type) || "Memo";
    case Ha:
      i = e._payload, e = e._init;
      try {
        return Qa(e(i));
      } catch {
      }
  }
  return null;
}
function Ra(e) {
  var i = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (i.displayName || "Context") + ".Consumer";
    case 10:
      return (i._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return e = i.render, e = e.displayName || e.name || "", i.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return i;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Qa(i);
    case 8:
      return i === za ? "StrictMode" : "Mode";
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
      if (typeof i == "function") return i.displayName || i.name || null;
      if (typeof i == "string") return i;
  }
  return null;
}
function Sa(e) {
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
function Ta(e) {
  var i = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (i === "checkbox" || i === "radio");
}
function Ua(e) {
  var i = Ta(e) ? "checked" : "value", o = Object.getOwnPropertyDescriptor(e.constructor.prototype, i), a = "" + e[i];
  if (!e.hasOwnProperty(i) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
    var c = o.get, d = o.set;
    return Object.defineProperty(e, i, { configurable: !0, get: function() {
      return c.call(this);
    }, set: function(h) {
      a = "" + h, d.call(this, h);
    } }), Object.defineProperty(e, i, { enumerable: o.enumerable }), { getValue: function() {
      return a;
    }, setValue: function(h) {
      a = "" + h;
    }, stopTracking: function() {
      e._valueTracker = null, delete e[i];
    } };
  }
}
function Va(e) {
  e._valueTracker || (e._valueTracker = Ua(e));
}
function Wa(e) {
  if (!e) return !1;
  var i = e._valueTracker;
  if (!i) return !0;
  var o = i.getValue(), a = "";
  return e && (a = Ta(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== o ? (i.setValue(e), !0) : !1;
}
function Xa(e) {
  if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Ya(e, i) {
  var o = i.checked;
  return A({}, i, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: o ?? e._wrapperState.initialChecked });
}
function Za(e, i) {
  var o = i.defaultValue == null ? "" : i.defaultValue, a = i.checked != null ? i.checked : i.defaultChecked;
  o = Sa(i.value != null ? i.value : o), e._wrapperState = { initialChecked: a, initialValue: o, controlled: i.type === "checkbox" || i.type === "radio" ? i.checked != null : i.value != null };
}
function ab(e, i) {
  i = i.checked, i != null && ta(e, "checked", i, !1);
}
function bb(e, i) {
  ab(e, i);
  var o = Sa(i.value), a = i.type;
  if (o != null) a === "number" ? (o === 0 && e.value === "" || e.value != o) && (e.value = "" + o) : e.value !== "" + o && (e.value = "" + o);
  else if (a === "submit" || a === "reset") {
    e.removeAttribute("value");
    return;
  }
  i.hasOwnProperty("value") ? cb(e, i.type, o) : i.hasOwnProperty("defaultValue") && cb(e, i.type, Sa(i.defaultValue)), i.checked == null && i.defaultChecked != null && (e.defaultChecked = !!i.defaultChecked);
}
function db(e, i, o) {
  if (i.hasOwnProperty("value") || i.hasOwnProperty("defaultValue")) {
    var a = i.type;
    if (!(a !== "submit" && a !== "reset" || i.value !== void 0 && i.value !== null)) return;
    i = "" + e._wrapperState.initialValue, o || i === e.value || (e.value = i), e.defaultValue = i;
  }
  o = e.name, o !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, o !== "" && (e.name = o);
}
function cb(e, i, o) {
  (i !== "number" || Xa(e.ownerDocument) !== e) && (o == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + o && (e.defaultValue = "" + o));
}
var eb = Array.isArray;
function fb(e, i, o, a) {
  if (e = e.options, i) {
    i = {};
    for (var c = 0; c < o.length; c++) i["$" + o[c]] = !0;
    for (o = 0; o < e.length; o++) c = i.hasOwnProperty("$" + e[o].value), e[o].selected !== c && (e[o].selected = c), c && a && (e[o].defaultSelected = !0);
  } else {
    for (o = "" + Sa(o), i = null, c = 0; c < e.length; c++) {
      if (e[c].value === o) {
        e[c].selected = !0, a && (e[c].defaultSelected = !0);
        return;
      }
      i !== null || e[c].disabled || (i = e[c]);
    }
    i !== null && (i.selected = !0);
  }
}
function gb(e, i) {
  if (i.dangerouslySetInnerHTML != null) throw Error(p(91));
  return A({}, i, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
}
function hb(e, i) {
  var o = i.value;
  if (o == null) {
    if (o = i.children, i = i.defaultValue, o != null) {
      if (i != null) throw Error(p(92));
      if (eb(o)) {
        if (1 < o.length) throw Error(p(93));
        o = o[0];
      }
      i = o;
    }
    i == null && (i = ""), o = i;
  }
  e._wrapperState = { initialValue: Sa(o) };
}
function ib(e, i) {
  var o = Sa(i.value), a = Sa(i.defaultValue);
  o != null && (o = "" + o, o !== e.value && (e.value = o), i.defaultValue == null && e.defaultValue !== o && (e.defaultValue = o)), a != null && (e.defaultValue = "" + a);
}
function jb(e) {
  var i = e.textContent;
  i === e._wrapperState.initialValue && i !== "" && i !== null && (e.value = i);
}
function kb(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lb(e, i) {
  return e == null || e === "http://www.w3.org/1999/xhtml" ? kb(i) : e === "http://www.w3.org/2000/svg" && i === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
}
var mb, nb = function(e) {
  return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(i, o, a, c) {
    MSApp.execUnsafeLocalFunction(function() {
      return e(i, o, a, c);
    });
  } : e;
}(function(e, i) {
  if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = i;
  else {
    for (mb = mb || document.createElement("div"), mb.innerHTML = "<svg>" + i.valueOf().toString() + "</svg>", i = mb.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
    for (; i.firstChild; ) e.appendChild(i.firstChild);
  }
});
function ob(e, i) {
  if (i) {
    var o = e.firstChild;
    if (o && o === e.lastChild && o.nodeType === 3) {
      o.nodeValue = i;
      return;
    }
  }
  e.textContent = i;
}
var pb = {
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
}, qb = ["Webkit", "ms", "Moz", "O"];
Object.keys(pb).forEach(function(e) {
  qb.forEach(function(i) {
    i = i + e.charAt(0).toUpperCase() + e.substring(1), pb[i] = pb[e];
  });
});
function rb(e, i, o) {
  return i == null || typeof i == "boolean" || i === "" ? "" : o || typeof i != "number" || i === 0 || pb.hasOwnProperty(e) && pb[e] ? ("" + i).trim() : i + "px";
}
function sb(e, i) {
  e = e.style;
  for (var o in i) if (i.hasOwnProperty(o)) {
    var a = o.indexOf("--") === 0, c = rb(o, i[o], a);
    o === "float" && (o = "cssFloat"), a ? e.setProperty(o, c) : e[o] = c;
  }
}
var tb = A({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
function ub(e, i) {
  if (i) {
    if (tb[e] && (i.children != null || i.dangerouslySetInnerHTML != null)) throw Error(p(137, e));
    if (i.dangerouslySetInnerHTML != null) {
      if (i.children != null) throw Error(p(60));
      if (typeof i.dangerouslySetInnerHTML != "object" || !("__html" in i.dangerouslySetInnerHTML)) throw Error(p(61));
    }
    if (i.style != null && typeof i.style != "object") throw Error(p(62));
  }
}
function vb(e, i) {
  if (e.indexOf("-") === -1) return typeof i.is == "string";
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
var wb = null;
function xb(e) {
  return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
}
var yb = null, zb = null, Ab = null;
function Bb(e) {
  if (e = Cb(e)) {
    if (typeof yb != "function") throw Error(p(280));
    var i = e.stateNode;
    i && (i = Db(i), yb(e.stateNode, e.type, i));
  }
}
function Eb(e) {
  zb ? Ab ? Ab.push(e) : Ab = [e] : zb = e;
}
function Fb() {
  if (zb) {
    var e = zb, i = Ab;
    if (Ab = zb = null, Bb(e), i) for (e = 0; e < i.length; e++) Bb(i[e]);
  }
}
function Gb(e, i) {
  return e(i);
}
function Hb() {
}
var Ib = !1;
function Jb(e, i, o) {
  if (Ib) return e(i, o);
  Ib = !0;
  try {
    return Gb(e, i, o);
  } finally {
    Ib = !1, (zb !== null || Ab !== null) && (Hb(), Fb());
  }
}
function Kb(e, i) {
  var o = e.stateNode;
  if (o === null) return null;
  var a = Db(o);
  if (a === null) return null;
  o = a[i];
  e: switch (i) {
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
      (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (o && typeof o != "function") throw Error(p(231, i, typeof o));
  return o;
}
var Lb = !1;
if (ia) try {
  var Mb = {};
  Object.defineProperty(Mb, "passive", { get: function() {
    Lb = !0;
  } }), window.addEventListener("test", Mb, Mb), window.removeEventListener("test", Mb, Mb);
} catch {
  Lb = !1;
}
function Nb(e, i, o, a, c, d, h, g, j) {
  var $ = Array.prototype.slice.call(arguments, 3);
  try {
    i.apply(o, $);
  } catch (en) {
    this.onError(en);
  }
}
var Ob = !1, Pb = null, Qb = !1, Rb = null, Sb = { onError: function(e) {
  Ob = !0, Pb = e;
} };
function Tb(e, i, o, a, c, d, h, g, j) {
  Ob = !1, Pb = null, Nb.apply(Sb, arguments);
}
function Ub(e, i, o, a, c, d, h, g, j) {
  if (Tb.apply(this, arguments), Ob) {
    if (Ob) {
      var $ = Pb;
      Ob = !1, Pb = null;
    } else throw Error(p(198));
    Qb || (Qb = !0, Rb = $);
  }
}
function Vb(e) {
  var i = e, o = e;
  if (e.alternate) for (; i.return; ) i = i.return;
  else {
    e = i;
    do
      i = e, i.flags & 4098 && (o = i.return), e = i.return;
    while (e);
  }
  return i.tag === 3 ? o : null;
}
function Wb(e) {
  if (e.tag === 13) {
    var i = e.memoizedState;
    if (i === null && (e = e.alternate, e !== null && (i = e.memoizedState)), i !== null) return i.dehydrated;
  }
  return null;
}
function Xb(e) {
  if (Vb(e) !== e) throw Error(p(188));
}
function Yb(e) {
  var i = e.alternate;
  if (!i) {
    if (i = Vb(e), i === null) throw Error(p(188));
    return i !== e ? null : e;
  }
  for (var o = e, a = i; ; ) {
    var c = o.return;
    if (c === null) break;
    var d = c.alternate;
    if (d === null) {
      if (a = c.return, a !== null) {
        o = a;
        continue;
      }
      break;
    }
    if (c.child === d.child) {
      for (d = c.child; d; ) {
        if (d === o) return Xb(c), e;
        if (d === a) return Xb(c), i;
        d = d.sibling;
      }
      throw Error(p(188));
    }
    if (o.return !== a.return) o = c, a = d;
    else {
      for (var h = !1, g = c.child; g; ) {
        if (g === o) {
          h = !0, o = c, a = d;
          break;
        }
        if (g === a) {
          h = !0, a = c, o = d;
          break;
        }
        g = g.sibling;
      }
      if (!h) {
        for (g = d.child; g; ) {
          if (g === o) {
            h = !0, o = d, a = c;
            break;
          }
          if (g === a) {
            h = !0, a = d, o = c;
            break;
          }
          g = g.sibling;
        }
        if (!h) throw Error(p(189));
      }
    }
    if (o.alternate !== a) throw Error(p(190));
  }
  if (o.tag !== 3) throw Error(p(188));
  return o.stateNode.current === o ? e : i;
}
function Zb(e) {
  return e = Yb(e), e !== null ? $b(e) : null;
}
function $b(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var i = $b(e);
    if (i !== null) return i;
    e = e.sibling;
  }
  return null;
}
var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
function mc(e) {
  if (lc && typeof lc.onCommitFiberRoot == "function") try {
    lc.onCommitFiberRoot(kc, e, void 0, (e.current.flags & 128) === 128);
  } catch {
  }
}
var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
function nc(e) {
  return e >>>= 0, e === 0 ? 32 : 31 - (pc(e) / qc | 0) | 0;
}
var rc = 64, sc = 4194304;
function tc(e) {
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
function uc(e, i) {
  var o = e.pendingLanes;
  if (o === 0) return 0;
  var a = 0, c = e.suspendedLanes, d = e.pingedLanes, h = o & 268435455;
  if (h !== 0) {
    var g = h & ~c;
    g !== 0 ? a = tc(g) : (d &= h, d !== 0 && (a = tc(d)));
  } else h = o & ~c, h !== 0 ? a = tc(h) : d !== 0 && (a = tc(d));
  if (a === 0) return 0;
  if (i !== 0 && i !== a && !(i & c) && (c = a & -a, d = i & -i, c >= d || c === 16 && (d & 4194240) !== 0)) return i;
  if (a & 4 && (a |= o & 16), i = e.entangledLanes, i !== 0) for (e = e.entanglements, i &= a; 0 < i; ) o = 31 - oc(i), c = 1 << o, a |= e[o], i &= ~c;
  return a;
}
function vc(e, i) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return i + 250;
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
      return i + 5e3;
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
function wc(e, i) {
  for (var o = e.suspendedLanes, a = e.pingedLanes, c = e.expirationTimes, d = e.pendingLanes; 0 < d; ) {
    var h = 31 - oc(d), g = 1 << h, j = c[h];
    j === -1 ? (!(g & o) || g & a) && (c[h] = vc(g, i)) : j <= i && (e.expiredLanes |= g), d &= ~g;
  }
}
function xc(e) {
  return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
}
function yc() {
  var e = rc;
  return rc <<= 1, !(rc & 4194240) && (rc = 64), e;
}
function zc(e) {
  for (var i = [], o = 0; 31 > o; o++) i.push(e);
  return i;
}
function Ac(e, i, o) {
  e.pendingLanes |= i, i !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, i = 31 - oc(i), e[i] = o;
}
function Bc(e, i) {
  var o = e.pendingLanes & ~i;
  e.pendingLanes = i, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= i, e.mutableReadLanes &= i, e.entangledLanes &= i, i = e.entanglements;
  var a = e.eventTimes;
  for (e = e.expirationTimes; 0 < o; ) {
    var c = 31 - oc(o), d = 1 << c;
    i[c] = 0, a[c] = -1, e[c] = -1, o &= ~d;
  }
}
function Cc(e, i) {
  var o = e.entangledLanes |= i;
  for (e = e.entanglements; o; ) {
    var a = 31 - oc(o), c = 1 << a;
    c & i | e[a] & i && (e[a] |= i), o &= ~c;
  }
}
var C = 0;
function Dc(e) {
  return e &= -e, 1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1;
}
var Ec, Fc, Gc, Hc, Ic, Jc = !1, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(e, i) {
  switch (e) {
    case "focusin":
    case "focusout":
      Lc = null;
      break;
    case "dragenter":
    case "dragleave":
      Mc = null;
      break;
    case "mouseover":
    case "mouseout":
      Nc = null;
      break;
    case "pointerover":
    case "pointerout":
      Oc.delete(i.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Pc.delete(i.pointerId);
  }
}
function Tc(e, i, o, a, c, d) {
  return e === null || e.nativeEvent !== d ? (e = { blockedOn: i, domEventName: o, eventSystemFlags: a, nativeEvent: d, targetContainers: [c] }, i !== null && (i = Cb(i), i !== null && Fc(i)), e) : (e.eventSystemFlags |= a, i = e.targetContainers, c !== null && i.indexOf(c) === -1 && i.push(c), e);
}
function Uc(e, i, o, a, c) {
  switch (i) {
    case "focusin":
      return Lc = Tc(Lc, e, i, o, a, c), !0;
    case "dragenter":
      return Mc = Tc(Mc, e, i, o, a, c), !0;
    case "mouseover":
      return Nc = Tc(Nc, e, i, o, a, c), !0;
    case "pointerover":
      var d = c.pointerId;
      return Oc.set(d, Tc(Oc.get(d) || null, e, i, o, a, c)), !0;
    case "gotpointercapture":
      return d = c.pointerId, Pc.set(d, Tc(Pc.get(d) || null, e, i, o, a, c)), !0;
  }
  return !1;
}
function Vc(e) {
  var i = Wc(e.target);
  if (i !== null) {
    var o = Vb(i);
    if (o !== null) {
      if (i = o.tag, i === 13) {
        if (i = Wb(o), i !== null) {
          e.blockedOn = i, Ic(e.priority, function() {
            Gc(o);
          });
          return;
        }
      } else if (i === 3 && o.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Xc(e) {
  if (e.blockedOn !== null) return !1;
  for (var i = e.targetContainers; 0 < i.length; ) {
    var o = Yc(e.domEventName, e.eventSystemFlags, i[0], e.nativeEvent);
    if (o === null) {
      o = e.nativeEvent;
      var a = new o.constructor(o.type, o);
      wb = a, o.target.dispatchEvent(a), wb = null;
    } else return i = Cb(o), i !== null && Fc(i), e.blockedOn = o, !1;
    i.shift();
  }
  return !0;
    }
