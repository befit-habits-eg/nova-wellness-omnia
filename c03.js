function Zc(e, i, o) {
  Xc(e) && o.delete(i);
}
function $c() {
  Jc = !1, Lc !== null && Xc(Lc) && (Lc = null), Mc !== null && Xc(Mc) && (Mc = null), Nc !== null && Xc(Nc) && (Nc = null), Oc.forEach(Zc), Pc.forEach(Zc);
}
function ad(e, i) {
  e.blockedOn === i && (e.blockedOn = null, Jc || (Jc = !0, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
}
function bd(e) {
  function i(c) {
    return ad(c, e);
  }
  if (0 < Kc.length) {
    ad(Kc[0], e);
    for (var o = 1; o < Kc.length; o++) {
      var a = Kc[o];
      a.blockedOn === e && (a.blockedOn = null);
    }
  }
  for (Lc !== null && ad(Lc, e), Mc !== null && ad(Mc, e), Nc !== null && ad(Nc, e), Oc.forEach(i), Pc.forEach(i), o = 0; o < Qc.length; o++) a = Qc[o], a.blockedOn === e && (a.blockedOn = null);
  for (; 0 < Qc.length && (o = Qc[0], o.blockedOn === null); ) Vc(o), o.blockedOn === null && Qc.shift();
}
var cd = ua.ReactCurrentBatchConfig, dd = !0;
function ed(e, i, o, a) {
  var c = C, d = cd.transition;
  cd.transition = null;
  try {
    C = 1, fd(e, i, o, a);
  } finally {
    C = c, cd.transition = d;
  }
}
function gd(e, i, o, a) {
  var c = C, d = cd.transition;
  cd.transition = null;
  try {
    C = 4, fd(e, i, o, a);
  } finally {
    C = c, cd.transition = d;
  }
}
function fd(e, i, o, a) {
  if (dd) {
    var c = Yc(e, i, o, a);
    if (c === null) hd(e, i, a, id, o), Sc(e, a);
    else if (Uc(c, e, i, o, a)) a.stopPropagation();
    else if (Sc(e, a), i & 4 && -1 < Rc.indexOf(e)) {
      for (; c !== null; ) {
        var d = Cb(c);
        if (d !== null && Ec(d), d = Yc(e, i, o, a), d === null && hd(e, i, a, id, o), d === c) break;
        c = d;
      }
      c !== null && a.stopPropagation();
    } else hd(e, i, a, null, o);
  }
}
var id = null;
function Yc(e, i, o, a) {
  if (id = null, e = xb(a), e = Wc(e), e !== null) if (i = Vb(e), i === null) e = null;
  else if (o = i.tag, o === 13) {
    if (e = Wb(i), e !== null) return e;
    e = null;
  } else if (o === 3) {
    if (i.stateNode.current.memoizedState.isDehydrated) return i.tag === 3 ? i.stateNode.containerInfo : null;
    e = null;
  } else i !== e && (e = null);
  return id = e, null;
}
function jd(e) {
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
      switch (ec()) {
        case fc:
          return 1;
        case gc:
          return 4;
        case hc:
        case ic:
          return 16;
        case jc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var kd = null, ld = null, md = null;
function nd() {
  if (md) return md;
  var e, i = ld, o = i.length, a, c = "value" in kd ? kd.value : kd.textContent, d = c.length;
  for (e = 0; e < o && i[e] === c[e]; e++) ;
  var h = o - e;
  for (a = 1; a <= h && i[o - a] === c[d - a]; a++) ;
  return md = c.slice(e, 1 < a ? 1 - a : void 0);
}
function od(e) {
  var i = e.keyCode;
  return "charCode" in e ? (e = e.charCode, e === 0 && i === 13 && (e = 13)) : e = i, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
}
function pd() {
  return !0;
}
function qd() {
  return !1;
}
function rd(e) {
  function i(o, a, c, d, h) {
    this._reactName = o, this._targetInst = c, this.type = a, this.nativeEvent = d, this.target = h, this.currentTarget = null;
    for (var g in e) e.hasOwnProperty(g) && (o = e[g], this[g] = o ? o(d) : d[g]);
    return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? pd : qd, this.isPropagationStopped = qd, this;
  }
  return A(i.prototype, { preventDefault: function() {
    this.defaultPrevented = !0;
    var o = this.nativeEvent;
    o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = pd);
  }, stopPropagation: function() {
    var o = this.nativeEvent;
    o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = pd);
  }, persist: function() {
  }, isPersistent: pd }), i;
}
var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
  return e.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(e) {
  return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
}, movementX: function(e) {
  return "movementX" in e ? e.movementX : (e !== yd && (yd && e.type === "mousemove" ? (wd = e.screenX - yd.screenX, xd = e.screenY - yd.screenY) : xd = wd = 0, yd = e), wd);
}, movementY: function(e) {
  return "movementY" in e ? e.movementY : xd;
} }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(e) {
  return "clipboardData" in e ? e.clipboardData : window.clipboardData;
} }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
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
}, Nd = {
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
}, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Pd(e) {
  var i = this.nativeEvent;
  return i.getModifierState ? i.getModifierState(e) : (e = Od[e]) ? !!i[e] : !1;
}
function zd() {
  return Pd;
}
var Qd = A({}, ud, { key: function(e) {
  if (e.key) {
    var i = Md[e.key] || e.key;
    if (i !== "Unidentified") return i;
  }
  return e.type === "keypress" ? (e = od(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Nd[e.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(e) {
  return e.type === "keypress" ? od(e) : 0;
}, keyCode: function(e) {
  return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
}, which: function(e) {
  return e.type === "keypress" ? od(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
} }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
  deltaX: function(e) {
    return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
  },
  deltaY: function(e) {
    return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
ia && "documentMode" in document && (be = document.documentMode);
var ce = ia && "TextEvent" in window && !be, de = ia && (!ae || be && 8 < be && 11 >= be), ee = " ", fe = !1;
function ge(e, i) {
  switch (e) {
    case "keyup":
      return $d.indexOf(i.keyCode) !== -1;
    case "keydown":
      return i.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function he(e) {
  return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
}
var ie = !1;
function je(e, i) {
  switch (e) {
    case "compositionend":
      return he(i);
    case "keypress":
      return i.which !== 32 ? null : (fe = !0, ee);
    case "textInput":
      return e = i.data, e === ee && fe ? null : e;
    default:
      return null;
  }
}
function ke(e, i) {
  if (ie) return e === "compositionend" || !ae && ge(e, i) ? (e = nd(), md = ld = kd = null, ie = !1, e) : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(i.ctrlKey || i.altKey || i.metaKey) || i.ctrlKey && i.altKey) {
        if (i.char && 1 < i.char.length) return i.char;
        if (i.which) return String.fromCharCode(i.which);
      }
      return null;
    case "compositionend":
      return de && i.locale !== "ko" ? null : i.data;
    default:
      return null;
  }
}
var le = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
function me(e) {
  var i = e && e.nodeName && e.nodeName.toLowerCase();
  return i === "input" ? !!le[e.type] : i === "textarea";
}
function ne(e, i, o, a) {
  Eb(a), i = oe(i, "onChange"), 0 < i.length && (o = new td("onChange", "change", null, o, a), e.push({ event: o, listeners: i }));
}
var pe = null, qe = null;
function re(e) {
  se(e, 0);
}
function te(e) {
  var i = ue(e);
  if (Wa(i)) return e;
}
function ve(e, i) {
  if (e === "change") return i;
}
var we = !1;
if (ia) {
  var xe;
  if (ia) {
    var ye = "oninput" in document;
    if (!ye) {
      var ze = document.createElement("div");
      ze.setAttribute("oninput", "return;"), ye = typeof ze.oninput == "function";
    }
    xe = ye;
  } else xe = !1;
  we = xe && (!document.documentMode || 9 < document.documentMode);
}
function Ae() {
  pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
}
function Be(e) {
  if (e.propertyName === "value" && te(qe)) {
    var i = [];
    ne(i, qe, e, xb(e)), Jb(re, i);
  }
}
function Ce(e, i, o) {
  e === "focusin" ? (Ae(), pe = i, qe = o, pe.attachEvent("onpropertychange", Be)) : e === "focusout" && Ae();
}
function De(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return te(qe);
}
function Ee(e, i) {
  if (e === "click") return te(i);
}
function Fe(e, i) {
  if (e === "input" || e === "change") return te(i);
}
function Ge(e, i) {
  return e === i && (e !== 0 || 1 / e === 1 / i) || e !== e && i !== i;
}
var He = typeof Object.is == "function" ? Object.is : Ge;
function Ie(e, i) {
  if (He(e, i)) return !0;
  if (typeof e != "object" || e === null || typeof i != "object" || i === null) return !1;
  var o = Object.keys(e), a = Object.keys(i);
  if (o.length !== a.length) return !1;
  for (a = 0; a < o.length; a++) {
    var c = o[a];
    if (!ja.call(i, c) || !He(e[c], i[c])) return !1;
  }
  return !0;
}
function Je(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function Ke(e, i) {
  var o = Je(e);
  e = 0;
  for (var a; o; ) {
    if (o.nodeType === 3) {
      if (a = e + o.textContent.length, e <= i && a >= i) return { node: o, offset: i - e };
      e = a;
    }
    e: {
      for (; o; ) {
        if (o.nextSibling) {
          o = o.nextSibling;
          break e;
        }
        o = o.parentNode;
      }
      o = void 0;
    }
    o = Je(o);
  }
}
function Le(e, i) {
  return e && i ? e === i ? !0 : e && e.nodeType === 3 ? !1 : i && i.nodeType === 3 ? Le(e, i.parentNode) : "contains" in e ? e.contains(i) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(i) & 16) : !1 : !1;
}
function Me() {
  for (var e = window, i = Xa(); i instanceof e.HTMLIFrameElement; ) {
    try {
      var o = typeof i.contentWindow.location.href == "string";
    } catch {
      o = !1;
    }
    if (o) e = i.contentWindow;
    else break;
    i = Xa(e.document);
  }
  return i;
}
function Ne(e) {
  var i = e && e.nodeName && e.nodeName.toLowerCase();
  return i && (i === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || i === "textarea" || e.contentEditable === "true");
}
function Oe(e) {
  var i = Me(), o = e.focusedElem, a = e.selectionRange;
  if (i !== o && o && o.ownerDocument && Le(o.ownerDocument.documentElement, o)) {
    if (a !== null && Ne(o)) {
      if (i = a.start, e = a.end, e === void 0 && (e = i), "selectionStart" in o) o.selectionStart = i, o.selectionEnd = Math.min(e, o.value.length);
      else if (e = (i = o.ownerDocument || document) && i.defaultView || window, e.getSelection) {
        e = e.getSelection();
        var c = o.textContent.length, d = Math.min(a.start, c);
        a = a.end === void 0 ? d : Math.min(a.end, c), !e.extend && d > a && (c = a, a = d, d = c), c = Ke(o, d);
        var h = Ke(
          o,
          a
        );
        c && h && (e.rangeCount !== 1 || e.anchorNode !== c.node || e.anchorOffset !== c.offset || e.focusNode !== h.node || e.focusOffset !== h.offset) && (i = i.createRange(), i.setStart(c.node, c.offset), e.removeAllRanges(), d > a ? (e.addRange(i), e.extend(h.node, h.offset)) : (i.setEnd(h.node, h.offset), e.addRange(i)));
      }
    }
    for (i = [], e = o; e = e.parentNode; ) e.nodeType === 1 && i.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof o.focus == "function" && o.focus(), o = 0; o < i.length; o++) e = i[o], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
  }
}
var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = !1;
function Ue(e, i, o) {
  var a = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
  Te || Qe == null || Qe !== Xa(a) || (a = Qe, "selectionStart" in a && Ne(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = { anchorNode: a.anchorNode, anchorOffset: a.anchorOffset, focusNode: a.focusNode, focusOffset: a.focusOffset }), Se && Ie(Se, a) || (Se = a, a = oe(Re, "onSelect"), 0 < a.length && (i = new td("onSelect", "select", null, i, o), e.push({ event: i, listeners: a }), i.target = Qe)));
}
function Ve(e, i) {
  var o = {};
  return o[e.toLowerCase()] = i.toLowerCase(), o["Webkit" + e] = "webkit" + i, o["Moz" + e] = "moz" + i, o;
}
var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
function Ze(e) {
  if (Xe[e]) return Xe[e];
  if (!We[e]) return e;
  var i = We[e], o;
  for (o in i) if (i.hasOwnProperty(o) && o in Ye) return Xe[e] = i[o];
  return e;
}
var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(e, i) {
  df.set(e, i), fa(i, [e]);
}
for (var gf = 0; gf < ef.length; gf++) {
  var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
  ff(jf, "on" + kf);
}
ff($e, "onAnimationEnd"), ff(af, "onAnimationIteration"), ff(bf, "onAnimationStart"), ff("dblclick", "onDoubleClick"), ff("focusin", "onFocus"), ff("focusout", "onBlur"), ff(cf, "onTransitionEnd"), ha("onMouseEnter", ["mouseout", "mouseover"]), ha("onMouseLeave", ["mouseout", "mouseover"]), ha("onPointerEnter", ["pointerout", "pointerover"]), ha("onPointerLeave", ["pointerout", "pointerover"]), fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(e, i, o) {
  var a = e.type || "unknown-event";
  e.currentTarget = o, Ub(a, i, void 0, e), e.currentTarget = null;
}
function se(e, i) {
  i = (i & 4) !== 0;
  for (var o = 0; o < e.length; o++) {
    var a = e[o], c = a.event;
    a = a.listeners;
    e: {
      var d = void 0;
      if (i) for (var h = a.length - 1; 0 <= h; h--) {
        var g = a[h], j = g.instance, $ = g.currentTarget;
        if (g = g.listener, j !== d && c.isPropagationStopped()) break e;
        nf(c, g, $), d = j;
      }
      else for (h = 0; h < a.length; h++) {
        if (g = a[h], j = g.instance, $ = g.currentTarget, g = g.listener, j !== d && c.isPropagationStopped()) break e;
        nf(c, g, $), d = j;
      }
    }
  }
  if (Qb) throw e = Rb, Qb = !1, Rb = null, e;
}
function D(e, i) {
  var o = i[of];
  o === void 0 && (o = i[of] = /* @__PURE__ */ new Set());
  var a = e + "__bubble";
  o.has(a) || (pf(i, e, 2, !1), o.add(a));
}
function qf(e, i, o) {
  var a = 0;
  i && (a |= 4), pf(o, e, a, i);
}
var rf = "_reactListening" + Math.random().toString(36).slice(2);
function sf(e) {
  if (!e[rf]) {
    e[rf] = !0, da.forEach(function(o) {
      o !== "selectionchange" && (mf.has(o) || qf(o, !1, e), qf(o, !0, e));
    });
    var i = e.nodeType === 9 ? e : e.ownerDocument;
    i === null || i[rf] || (i[rf] = !0, qf("selectionchange", !1, i));
  }
}
function pf(e, i, o, a) {
  switch (jd(i)) {
    case 1:
      var c = ed;
      break;
    case 4:
      c = gd;
      break;
    default:
      c = fd;
  }
  o = c.bind(null, i, o, e), c = void 0, !Lb || i !== "touchstart" && i !== "touchmove" && i !== "wheel" || (c = !0), a ? c !== void 0 ? e.addEventListener(i, o, { capture: !0, passive: c }) : e.addEventListener(i, o, !0) : c !== void 0 ? e.addEventListener(i, o, { passive: c }) : e.addEventListener(i, o, !1);
}
function hd(e, i, o, a, c) {
  var d = a;
  if (!(i & 1) && !(i & 2) && a !== null) e: for (; ; ) {
    if (a === null) return;
    var h = a.tag;
    if (h === 3 || h === 4) {
      var g = a.stateNode.containerInfo;
      if (g === c || g.nodeType === 8 && g.parentNode === c) break;
      if (h === 4) for (h = a.return; h !== null; ) {
        var j = h.tag;
        if ((j === 3 || j === 4) && (j = h.stateNode.containerInfo, j === c || j.nodeType === 8 && j.parentNode === c))
          return;
        h = h.return;
      }
      for (; g !== null; ) {
        if (h = Wc(g), h === null) return;
        if (j = h.tag, j === 5 || j === 6) {
          a = d = h;
          continue e;
        }
        g = g.parentNode;
      }
    }
    a = a.return;
  }
  Jb(function() {
    var $ = d, en = xb(o), tn = [];
    e: {
      var nn = df.get(e);
      if (nn !== void 0) {
        var sn = td, an = e;
        switch (e) {
          case "keypress":
            if (od(o) === 0) break e;
          case "keydown":
          case "keyup":
            sn = Rd;
            break;
          case "focusin":
            an = "focus", sn = Fd;
            break;
          case "focusout":
            an = "blur", sn = Fd;
            break;
          case "beforeblur":
          case "afterblur":
            sn = Fd;
            break;
          case "click":
            if (o.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            sn = Bd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            sn = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            sn = Vd;
            break;
          case $e:
          case af:
          case bf:
            sn = Hd;
            break;
          case cf:
            sn = Xd;
            break;
          case "scroll":
            sn = vd;
            break;
          case "wheel":
            sn = Zd;
            break;
          case "copy":
          case "cut":
          case "paste":
            sn = Jd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            sn = Td;
        }
        var un = (i & 4) !== 0, kn = !un && e === "scroll", b = un ? nn !== null ? nn + "Capture" : null : nn;
        un = [];
        for (var _ = $, _e; _ !== null; ) {
          _e = _;
          var ln = _e.stateNode;
          if (_e.tag === 5 && ln !== null && (_e = ln, b !== null && (ln = Kb(_, b), ln != null && un.push(tf(_, ln, _e)))), kn) break;
          _ = _.return;
        }
        0 < un.length && (nn = new sn(nn, an, null, o, en), tn.push({ event: nn, listeners: un }));
      }
    }
    if (!(i & 7)) {
      e: {
        if (nn = e === "mouseover" || e === "pointerover", sn = e === "mouseout" || e === "pointerout", nn && o !== wb && (an = o.relatedTarget || o.fromElement) && (Wc(an) || an[uf])) break e;
        if ((sn || nn) && (nn = en.window === en ? en : (nn = en.ownerDocument) ? nn.defaultView || nn.parentWindow : window, sn ? (an = o.relatedTarget || o.toElement, sn = $, an = an ? Wc(an) : null, an !== null && (kn = Vb(an), an !== kn || an.tag !== 5 && an.tag !== 6) && (an = null)) : (sn = null, an = $), sn !== an)) {
          if (un = Bd, ln = "onMouseLeave", b = "onMouseEnter", _ = "mouse", (e === "pointerout" || e === "pointerover") && (un = Td, ln = "onPointerLeave", b = "onPointerEnter", _ = "pointer"), kn = sn == null ? nn : ue(sn), _e = an == null ? nn : ue(an), nn = new un(ln, _ + "leave", sn, o, en), nn.target = kn, nn.relatedTarget = _e, ln = null, Wc(en) === $ && (un = new un(b, _ + "enter", an, o, en), un.target = _e, un.relatedTarget = kn, ln = un), kn = ln, sn && an) n: {
            for (un = sn, b = an, _ = 0, _e = un; _e; _e = vf(_e)) _++;
            for (_e = 0, ln = b; ln; ln = vf(ln)) _e++;
            for (; 0 < _ - _e; ) un = vf(un), _--;
            for (; 0 < _e - _; ) b = vf(b), _e--;
            for (; _--; ) {
              if (un === b || b !== null && un === b.alternate) break n;
              un = vf(un), b = vf(b);
            }
            un = null;
          }
          else un = null;
          sn !== null && wf(tn, nn, sn, un, !1), an !== null && kn !== null && wf(tn, kn, an, un, !0);
        }
      }
      e: {
        if (nn = $ ? ue($) : window, sn = nn.nodeName && nn.nodeName.toLowerCase(), sn === "select" || sn === "input" && nn.type === "file") var cn = ve;
        else if (me(nn)) if (we) cn = Fe;
        else {
          cn = De;
          var fn = Ce;
        }
        else (sn = nn.nodeName) && sn.toLowerCase() === "input" && (nn.type === "checkbox" || nn.type === "radio") && (cn = Ee);
        if (cn && (cn = cn(e, $))) {
          ne(tn, cn, o, en);
          break e;
        }
        fn && fn(e, nn, $), e === "focusout" && (fn = nn._wrapperState) && fn.controlled && nn.type === "number" && cb(nn, "number", nn.value);
      }
      switch (fn = $ ? ue($) : window, e) {
        case "focusin":
          (me(fn) || fn.contentEditable === "true") && (Qe = fn, Re = $, Se = null);
          break;
        case "focusout":
          Se = Re = Qe = null;
          break;
        case "mousedown":
          Te = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Te = !1, Ue(tn, o, en);
          break;
        case "selectionchange":
          if (Pe) break;
        case "keydown":
        case "keyup":
          Ue(tn, o, en);
      }
      var pn;
      if (ae) e: {
        switch (e) {
          case "compositionstart":
            var hn = "onCompositionStart";
            break e;
          case "compositionend":
            hn = "onCompositionEnd";
            break e;
          case "compositionupdate":
            hn = "onCompositionUpdate";
            break e;
        }
        hn = void 0;
      }
      else ie ? ge(e, o) && (hn = "onCompositionEnd") : e === "keydown" && o.keyCode === 229 && (hn = "onCompositionStart");
      hn && (de && o.locale !== "ko" && (ie || hn !== "onCompositionStart" ? hn === "onCompositionEnd" && ie && (pn = nd()) : (kd = en, ld = "value" in kd ? kd.value : kd.textContent, ie = !0)), fn = oe($, hn), 0 < fn.length && (hn = new Ld(hn, e, null, o, en), tn.push({ event: hn, listeners: fn }), pn ? hn.data = pn : (pn = he(o), pn !== null && (hn.data = pn)))), (pn = ce ? je(e, o) : ke(e, o)) && ($ = oe($, "onBeforeInput"), 0 < $.length && (en = new Ld("onBeforeInput", "beforeinput", null, o, en), tn.push({ event: en, listeners: $ }), en.data = pn));
    }
    se(tn, i);
  });
        }
