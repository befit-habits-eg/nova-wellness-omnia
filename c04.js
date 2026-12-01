function tf(e, i, o) {
  return { instance: e, listener: i, currentTarget: o };
}
function oe(e, i) {
  for (var o = i + "Capture", a = []; e !== null; ) {
    var c = e, d = c.stateNode;
    c.tag === 5 && d !== null && (c = d, d = Kb(e, o), d != null && a.unshift(tf(e, d, c)), d = Kb(e, i), d != null && a.push(tf(e, d, c))), e = e.return;
  }
  return a;
}
function vf(e) {
  if (e === null) return null;
  do
    e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function wf(e, i, o, a, c) {
  for (var d = i._reactName, h = []; o !== null && o !== a; ) {
    var g = o, j = g.alternate, $ = g.stateNode;
    if (j !== null && j === a) break;
    g.tag === 5 && $ !== null && (g = $, c ? (j = Kb(o, d), j != null && h.unshift(tf(o, j, g))) : c || (j = Kb(o, d), j != null && h.push(tf(o, j, g)))), o = o.return;
  }
  h.length !== 0 && e.push({ event: i, listeners: h });
}
var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
function zf(e) {
  return (typeof e == "string" ? e : "" + e).replace(xf, `
`).replace(yf, "");
}
function Af(e, i, o) {
  if (i = zf(i), zf(e) !== i && o) throw Error(p(425));
}
function Bf() {
}
var Cf = null, Df = null;
function Ef(e, i) {
  return e === "textarea" || e === "noscript" || typeof i.children == "string" || typeof i.children == "number" || typeof i.dangerouslySetInnerHTML == "object" && i.dangerouslySetInnerHTML !== null && i.dangerouslySetInnerHTML.__html != null;
}
var Ff = typeof setTimeout == "function" ? setTimeout : void 0, Gf = typeof clearTimeout == "function" ? clearTimeout : void 0, Hf = typeof Promise == "function" ? Promise : void 0, Jf = typeof queueMicrotask == "function" ? queueMicrotask : typeof Hf < "u" ? function(e) {
  return Hf.resolve(null).then(e).catch(If);
} : Ff;
function If(e) {
  setTimeout(function() {
    throw e;
  });
}
function Kf(e, i) {
  var o = i, a = 0;
  do {
    var c = o.nextSibling;
    if (e.removeChild(o), c && c.nodeType === 8) if (o = c.data, o === "/$") {
      if (a === 0) {
        e.removeChild(c), bd(i);
        return;
      }
      a--;
    } else o !== "$" && o !== "$?" && o !== "$!" || a++;
    o = c;
  } while (o);
  bd(i);
}
function Lf(e) {
  for (; e != null; e = e.nextSibling) {
    var i = e.nodeType;
    if (i === 1 || i === 3) break;
    if (i === 8) {
      if (i = e.data, i === "$" || i === "$!" || i === "$?") break;
      if (i === "/$") return null;
    }
  }
  return e;
}
function Mf(e) {
  e = e.previousSibling;
  for (var i = 0; e; ) {
    if (e.nodeType === 8) {
      var o = e.data;
      if (o === "$" || o === "$!" || o === "$?") {
        if (i === 0) return e;
        i--;
      } else o === "/$" && i++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
function Wc(e) {
  var i = e[Of];
  if (i) return i;
  for (var o = e.parentNode; o; ) {
    if (i = o[uf] || o[Of]) {
      if (o = i.alternate, i.child !== null || o !== null && o.child !== null) for (e = Mf(e); e !== null; ) {
        if (o = e[Of]) return o;
        e = Mf(e);
      }
      return i;
    }
    e = o, o = e.parentNode;
  }
  return null;
}
function Cb(e) {
  return e = e[Of] || e[uf], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
}
function ue(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(p(33));
}
function Db(e) {
  return e[Pf] || null;
}
var Sf = [], Tf = -1;
function Uf(e) {
  return { current: e };
}
function E(e) {
  0 > Tf || (e.current = Sf[Tf], Sf[Tf] = null, Tf--);
}
function G(e, i) {
  Tf++, Sf[Tf] = e.current, e.current = i;
}
var Vf = {}, H = Uf(Vf), Wf = Uf(!1), Xf = Vf;
function Yf(e, i) {
  var o = e.type.contextTypes;
  if (!o) return Vf;
  var a = e.stateNode;
  if (a && a.__reactInternalMemoizedUnmaskedChildContext === i) return a.__reactInternalMemoizedMaskedChildContext;
  var c = {}, d;
  for (d in o) c[d] = i[d];
  return a && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = i, e.__reactInternalMemoizedMaskedChildContext = c), c;
}
function Zf(e) {
  return e = e.childContextTypes, e != null;
}
function $f() {
  E(Wf), E(H);
}
function ag(e, i, o) {
  if (H.current !== Vf) throw Error(p(168));
  G(H, i), G(Wf, o);
}
function bg(e, i, o) {
  var a = e.stateNode;
  if (i = i.childContextTypes, typeof a.getChildContext != "function") return o;
  a = a.getChildContext();
  for (var c in a) if (!(c in i)) throw Error(p(108, Ra(e) || "Unknown", c));
  return A({}, o, a);
}
function cg(e) {
  return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Vf, Xf = H.current, G(H, e), G(Wf, Wf.current), !0;
}
function dg(e, i, o) {
  var a = e.stateNode;
  if (!a) throw Error(p(169));
  o ? (e = bg(e, i, Xf), a.__reactInternalMemoizedMergedChildContext = e, E(Wf), E(H), G(H, e)) : E(Wf), G(Wf, o);
}
var eg = null, fg = !1, gg = !1;
function hg(e) {
  eg === null ? eg = [e] : eg.push(e);
}
function ig(e) {
  fg = !0, hg(e);
}
function jg() {
  if (!gg && eg !== null) {
    gg = !0;
    var e = 0, i = C;
    try {
      var o = eg;
      for (C = 1; e < o.length; e++) {
        var a = o[e];
        do
          a = a(!0);
        while (a !== null);
      }
      eg = null, fg = !1;
    } catch (c) {
      throw eg !== null && (eg = eg.slice(e + 1)), ac(fc, jg), c;
    } finally {
      C = i, gg = !1;
    }
  }
  return null;
}
var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
function tg(e, i) {
  kg[lg++] = ng, kg[lg++] = mg, mg = e, ng = i;
}
function ug(e, i, o) {
  og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, qg = e;
  var a = rg;
  e = sg;
  var c = 32 - oc(a) - 1;
  a &= ~(1 << c), o += 1;
  var d = 32 - oc(i) + c;
  if (30 < d) {
    var h = c - c % 5;
    d = (a & (1 << h) - 1).toString(32), a >>= h, c -= h, rg = 1 << 32 - oc(i) + c | o << c | a, sg = d + e;
  } else rg = 1 << d | o << c | a, sg = e;
}
function vg(e) {
  e.return !== null && (tg(e, 1), ug(e, 1, 0));
}
function wg(e) {
  for (; e === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
  for (; e === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
}
var xg = null, yg = null, I = !1, zg = null;
function Ag(e, i) {
  var o = Bg(5, null, null, 0);
  o.elementType = "DELETED", o.stateNode = i, o.return = e, i = e.deletions, i === null ? (e.deletions = [o], e.flags |= 16) : i.push(o);
}
function Cg(e, i) {
  switch (e.tag) {
    case 5:
      var o = e.type;
      return i = i.nodeType !== 1 || o.toLowerCase() !== i.nodeName.toLowerCase() ? null : i, i !== null ? (e.stateNode = i, xg = e, yg = Lf(i.firstChild), !0) : !1;
    case 6:
      return i = e.pendingProps === "" || i.nodeType !== 3 ? null : i, i !== null ? (e.stateNode = i, xg = e, yg = null, !0) : !1;
    case 13:
      return i = i.nodeType !== 8 ? null : i, i !== null ? (o = qg !== null ? { id: rg, overflow: sg } : null, e.memoizedState = { dehydrated: i, treeContext: o, retryLane: 1073741824 }, o = Bg(18, null, null, 0), o.stateNode = i, o.return = e, e.child = o, xg = e, yg = null, !0) : !1;
    default:
      return !1;
  }
}
function Dg(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Eg(e) {
  if (I) {
    var i = yg;
    if (i) {
      var o = i;
      if (!Cg(e, i)) {
        if (Dg(e)) throw Error(p(418));
        i = Lf(o.nextSibling);
        var a = xg;
        i && Cg(e, i) ? Ag(a, o) : (e.flags = e.flags & -4097 | 2, I = !1, xg = e);
      }
    } else {
      if (Dg(e)) throw Error(p(418));
      e.flags = e.flags & -4097 | 2, I = !1, xg = e;
    }
  }
}
function Fg(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
  xg = e;
}
function Gg(e) {
  if (e !== xg) return !1;
  if (!I) return Fg(e), I = !0, !1;
  var i;
  if ((i = e.tag !== 3) && !(i = e.tag !== 5) && (i = e.type, i = i !== "head" && i !== "body" && !Ef(e.type, e.memoizedProps)), i && (i = yg)) {
    if (Dg(e)) throw Hg(), Error(p(418));
    for (; i; ) Ag(e, i), i = Lf(i.nextSibling);
  }
  if (Fg(e), e.tag === 13) {
    if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(p(317));
    e: {
      for (e = e.nextSibling, i = 0; e; ) {
        if (e.nodeType === 8) {
          var o = e.data;
          if (o === "/$") {
            if (i === 0) {
              yg = Lf(e.nextSibling);
              break e;
            }
            i--;
          } else o !== "$" && o !== "$!" && o !== "$?" || i++;
        }
        e = e.nextSibling;
      }
      yg = null;
    }
  } else yg = xg ? Lf(e.stateNode.nextSibling) : null;
  return !0;
}
function Hg() {
  for (var e = yg; e; ) e = Lf(e.nextSibling);
}
function Ig() {
  yg = xg = null, I = !1;
}
function Jg(e) {
  zg === null ? zg = [e] : zg.push(e);
}
var Kg = ua.ReactCurrentBatchConfig;
function Lg(e, i, o) {
  if (e = o.ref, e !== null && typeof e != "function" && typeof e != "object") {
    if (o._owner) {
      if (o = o._owner, o) {
        if (o.tag !== 1) throw Error(p(309));
        var a = o.stateNode;
      }
      if (!a) throw Error(p(147, e));
      var c = a, d = "" + e;
      return i !== null && i.ref !== null && typeof i.ref == "function" && i.ref._stringRef === d ? i.ref : (i = function(h) {
        var g = c.refs;
        h === null ? delete g[d] : g[d] = h;
      }, i._stringRef = d, i);
    }
    if (typeof e != "string") throw Error(p(284));
    if (!o._owner) throw Error(p(290, e));
  }
  return e;
}
function Mg(e, i) {
  throw e = Object.prototype.toString.call(i), Error(p(31, e === "[object Object]" ? "object with keys {" + Object.keys(i).join(", ") + "}" : e));
}
function Ng(e) {
  var i = e._init;
  return i(e._payload);
}
function Og(e) {
  function i(b, _) {
    if (e) {
      var _e = b.deletions;
      _e === null ? (b.deletions = [_], b.flags |= 16) : _e.push(_);
    }
  }
  function o(b, _) {
    if (!e) return null;
    for (; _ !== null; ) i(b, _), _ = _.sibling;
    return null;
  }
  function a(b, _) {
    for (b = /* @__PURE__ */ new Map(); _ !== null; ) _.key !== null ? b.set(_.key, _) : b.set(_.index, _), _ = _.sibling;
    return b;
  }
  function c(b, _) {
    return b = Pg(b, _), b.index = 0, b.sibling = null, b;
  }
  function d(b, _, _e) {
    return b.index = _e, e ? (_e = b.alternate, _e !== null ? (_e = _e.index, _e < _ ? (b.flags |= 2, _) : _e) : (b.flags |= 2, _)) : (b.flags |= 1048576, _);
  }
  function h(b) {
    return e && b.alternate === null && (b.flags |= 2), b;
  }
  function g(b, _, _e, ln) {
    return _ === null || _.tag !== 6 ? (_ = Qg(_e, b.mode, ln), _.return = b, _) : (_ = c(_, _e), _.return = b, _);
  }
  function j(b, _, _e, ln) {
    var cn = _e.type;
    return cn === ya ? en(b, _, _e.props.children, ln, _e.key) : _ !== null && (_.elementType === cn || typeof cn == "object" && cn !== null && cn.$$typeof === Ha && Ng(cn) === _.type) ? (ln = c(_, _e.props), ln.ref = Lg(b, _, _e), ln.return = b, ln) : (ln = Rg(_e.type, _e.key, _e.props, null, b.mode, ln), ln.ref = Lg(b, _, _e), ln.return = b, ln);
  }
  function $(b, _, _e, ln) {
    return _ === null || _.tag !== 4 || _.stateNode.containerInfo !== _e.containerInfo || _.stateNode.implementation !== _e.implementation ? (_ = Sg(_e, b.mode, ln), _.return = b, _) : (_ = c(_, _e.children || []), _.return = b, _);
  }
  function en(b, _, _e, ln, cn) {
    return _ === null || _.tag !== 7 ? (_ = Tg(_e, b.mode, ln, cn), _.return = b, _) : (_ = c(_, _e), _.return = b, _);
  }
  function tn(b, _, _e) {
    if (typeof _ == "string" && _ !== "" || typeof _ == "number") return _ = Qg("" + _, b.mode, _e), _.return = b, _;
    if (typeof _ == "object" && _ !== null) {
      switch (_.$$typeof) {
        case va:
          return _e = Rg(_.type, _.key, _.props, null, b.mode, _e), _e.ref = Lg(b, null, _), _e.return = b, _e;
        case wa:
          return _ = Sg(_, b.mode, _e), _.return = b, _;
        case Ha:
          var ln = _._init;
          return tn(b, ln(_._payload), _e);
      }
      if (eb(_) || Ka(_)) return _ = Tg(_, b.mode, _e, null), _.return = b, _;
      Mg(b, _);
    }
    return null;
  }
  function nn(b, _, _e, ln) {
    var cn = _ !== null ? _.key : null;
    if (typeof _e == "string" && _e !== "" || typeof _e == "number") return cn !== null ? null : g(b, _, "" + _e, ln);
    if (typeof _e == "object" && _e !== null) {
      switch (_e.$$typeof) {
        case va:
          return _e.key === cn ? j(b, _, _e, ln) : null;
        case wa:
          return _e.key === cn ? $(b, _, _e, ln) : null;
        case Ha:
          return cn = _e._init, nn(
            b,
            _,
            cn(_e._payload),
            ln
          );
      }
      if (eb(_e) || Ka(_e)) return cn !== null ? null : en(b, _, _e, ln, null);
      Mg(b, _e);
    }
    return null;
  }
  function sn(b, _, _e, ln, cn) {
    if (typeof ln == "string" && ln !== "" || typeof ln == "number") return b = b.get(_e) || null, g(_, b, "" + ln, cn);
    if (typeof ln == "object" && ln !== null) {
      switch (ln.$$typeof) {
        case va:
          return b = b.get(ln.key === null ? _e : ln.key) || null, j(_, b, ln, cn);
        case wa:
          return b = b.get(ln.key === null ? _e : ln.key) || null, $(_, b, ln, cn);
        case Ha:
          var fn = ln._init;
          return sn(b, _, _e, fn(ln._payload), cn);
      }
      if (eb(ln) || Ka(ln)) return b = b.get(_e) || null, en(_, b, ln, cn, null);
      Mg(_, ln);
    }
    return null;
  }
  function an(b, _, _e, ln) {
    for (var cn = null, fn = null, pn = _, hn = _ = 0, xn = null; pn !== null && hn < _e.length; hn++) {
      pn.index > hn ? (xn = pn, pn = null) : xn = pn.sibling;
      var gn = nn(b, pn, _e[hn], ln);
      if (gn === null) {
        pn === null && (pn = xn);
        break;
      }
      e && pn && gn.alternate === null && i(b, pn), _ = d(gn, _, hn), fn === null ? cn = gn : fn.sibling = gn, fn = gn, pn = xn;
    }
    if (hn === _e.length) return o(b, pn), I && tg(b, hn), cn;
    if (pn === null) {
      for (; hn < _e.length; hn++) pn = tn(b, _e[hn], ln), pn !== null && (_ = d(pn, _, hn), fn === null ? cn = pn : fn.sibling = pn, fn = pn);
      return I && tg(b, hn), cn;
    }
    for (pn = a(b, pn); hn < _e.length; hn++) xn = sn(pn, b, hn, _e[hn], ln), xn !== null && (e && xn.alternate !== null && pn.delete(xn.key === null ? hn : xn.key), _ = d(xn, _, hn), fn === null ? cn = xn : fn.sibling = xn, fn = xn);
    return e && pn.forEach(function(Nn) {
      return i(b, Nn);
    }), I && tg(b, hn), cn;
  }
  function un(b, _, _e, ln) {
    var cn = Ka(_e);
    if (typeof cn != "function") throw Error(p(150));
    if (_e = cn.call(_e), _e == null) throw Error(p(151));
    for (var fn = cn = null, pn = _, hn = _ = 0, xn = null, gn = _e.next(); pn !== null && !gn.done; hn++, gn = _e.next()) {
      pn.index > hn ? (xn = pn, pn = null) : xn = pn.sibling;
      var Nn = nn(b, pn, gn.value, ln);
      if (Nn === null) {
        pn === null && (pn = xn);
        break;
      }
      e && pn && Nn.alternate === null && i(b, pn), _ = d(Nn, _, hn), fn === null ? cn = Nn : fn.sibling = Nn, fn = Nn, pn = xn;
    }
    if (gn.done) return o(
      b,
      pn
    ), I && tg(b, hn), cn;
    if (pn === null) {
      for (; !gn.done; hn++, gn = _e.next()) gn = tn(b, gn.value, ln), gn !== null && (_ = d(gn, _, hn), fn === null ? cn = gn : fn.sibling = gn, fn = gn);
      return I && tg(b, hn), cn;
    }
    for (pn = a(b, pn); !gn.done; hn++, gn = _e.next()) gn = sn(pn, b, hn, gn.value, ln), gn !== null && (e && gn.alternate !== null && pn.delete(gn.key === null ? hn : gn.key), _ = d(gn, _, hn), fn === null ? cn = gn : fn.sibling = gn, fn = gn);
    return e && pn.forEach(function(on) {
      return i(b, on);
    }), I && tg(b, hn), cn;
  }
  function kn(b, _, _e, ln) {
    if (typeof _e == "object" && _e !== null && _e.type === ya && _e.key === null && (_e = _e.props.children), typeof _e == "object" && _e !== null) {
      switch (_e.$$typeof) {
        case va:
          e: {
            for (var cn = _e.key, fn = _; fn !== null; ) {
              if (fn.key === cn) {
                if (cn = _e.type, cn === ya) {
                  if (fn.tag === 7) {
                    o(b, fn.sibling), _ = c(fn, _e.props.children), _.return = b, b = _;
                    break e;
                  }
                } else if (fn.elementType === cn || typeof cn == "object" && cn !== null && cn.$$typeof === Ha && Ng(cn) === fn.type) {
                  o(b, fn.sibling), _ = c(fn, _e.props), _.ref = Lg(b, fn, _e), _.return = b, b = _;
                  break e;
                }
                o(b, fn);
                break;
              } else i(b, fn);
              fn = fn.sibling;
            }
            _e.type === ya ? (_ = Tg(_e.props.children, b.mode, ln, _e.key), _.return = b, b = _) : (ln = Rg(_e.type, _e.key, _e.props, null, b.mode, ln), ln.ref = Lg(b, _, _e), ln.return = b, b = ln);
          }
          return h(b);
        case wa:
          e: {
            for (fn = _e.key; _ !== null; ) {
              if (_.key === fn) if (_.tag === 4 && _.stateNode.containerInfo === _e.containerInfo && _.stateNode.implementation === _e.implementation) {
                o(b, _.sibling), _ = c(_, _e.children || []), _.return = b, b = _;
                break e;
              } else {
                o(b, _);
                break;
              }
              else i(b, _);
              _ = _.sibling;
            }
            _ = Sg(_e, b.mode, ln), _.return = b, b = _;
          }
          return h(b);
        case Ha:
          return fn = _e._init, kn(b, _, fn(_e._payload), ln);
      }
      if (eb(_e)) return an(b, _, _e, ln);
      if (Ka(_e)) return un(b, _, _e, ln);
      Mg(b, _e);
    }
    return typeof _e == "string" && _e !== "" || typeof _e == "number" ? (_e = "" + _e, _ !== null && _.tag === 6 ? (o(b, _.sibling), _ = c(_, _e), _.return = b, b = _) : (o(b, _), _ = Qg(_e, b.mode, ln), _.return = b, b = _), h(b)) : o(b, _);
  }
  return kn;
}
var Ug = Og(!0), Vg = Og(!1), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
function $g() {
  Zg = Yg = Xg = null;
}
function ah(e) {
  var i = Wg.current;
  E(Wg), e._currentValue = i;
}
function bh(e, i, o) {
  for (; e !== null; ) {
    var a = e.alternate;
    if ((e.childLanes & i) !== i ? (e.childLanes |= i, a !== null && (a.childLanes |= i)) : a !== null && (a.childLanes & i) !== i && (a.childLanes |= i), e === o) break;
    e = e.return;
  }
}
function ch(e, i) {
  Xg = e, Zg = Yg = null, e = e.dependencies, e !== null && e.firstContext !== null && (e.lanes & i && (dh = !0), e.firstContext = null);
}
function eh(e) {
  var i = e._currentValue;
  if (Zg !== e) if (e = { context: e, memoizedValue: i, next: null }, Yg === null) {
    if (Xg === null) throw Error(p(308));
    Yg = e, Xg.dependencies = { lanes: 0, firstContext: e };
  } else Yg = Yg.next = e;
  return i;
}
var fh = null;
function gh(e) {
  fh === null ? fh = [e] : fh.push(e);
}
function hh(e, i, o, a) {
  var c = i.interleaved;
  return c === null ? (o.next = o, gh(i)) : (o.next = c.next, c.next = o), i.interleaved = o, ih(e, a);
}
function ih(e, i) {
  e.lanes |= i;
  var o = e.alternate;
  for (o !== null && (o.lanes |= i), o = e, e = e.return; e !== null; ) e.childLanes |= i, o = e.alternate, o !== null && (o.childLanes |= i), o = e, e = e.return;
  return o.tag === 3 ? o.stateNode : null;
}
var jh = !1;
function kh(e) {
  e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function lh(e, i) {
  e = e.updateQueue, i.updateQueue === e && (i.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
}
function mh(e, i) {
  return { eventTime: e, lane: i, tag: 0, payload: null, callback: null, next: null };
}
function nh(e, i, o) {
  var a = e.updateQueue;
  if (a === null) return null;
  if (a = a.shared, K & 2) {
    var c = a.pending;
    return c === null ? i.next = i : (i.next = c.next, c.next = i), a.pending = i, ih(e, o);
  }
  return c = a.interleaved, c === null ? (i.next = i, gh(a)) : (i.next = c.next, c.next = i), a.interleaved = i, ih(e, o);
}
function oh(e, i, o) {
  if (i = i.updateQueue, i !== null && (i = i.shared, (o & 4194240) !== 0)) {
    var a = i.lanes;
    a &= e.pendingLanes, o |= a, i.lanes = o, Cc(e, o);
  }
}
function ph(e, i) {
  var o = e.updateQueue, a = e.alternate;
  if (a !== null && (a = a.updateQueue, o === a)) {
    var c = null, d = null;
    if (o = o.firstBaseUpdate, o !== null) {
      do {
        var h = { eventTime: o.eventTime, lane: o.lane, tag: o.tag, payload: o.payload, callback: o.callback, next: null };
        d === null ? c = d = h : d = d.next = h, o = o.next;
      } while (o !== null);
      d === null ? c = d = i : d = d.next = i;
    } else c = d = i;
    o = { baseState: a.baseState, firstBaseUpdate: c, lastBaseUpdate: d, shared: a.shared, effects: a.effects }, e.updateQueue = o;
    return;
  }
  e = o.lastBaseUpdate, e === null ? o.firstBaseUpdate = i : e.next = i, o.lastBaseUpdate = i;
}
function qh(e, i, o, a) {
  var c = e.updateQueue;
  jh = !1;
  var d = c.firstBaseUpdate, h = c.lastBaseUpdate, g = c.shared.pending;
  if (g !== null) {
    c.shared.pending = null;
    var j = g, $ = j.next;
    j.next = null, h === null ? d = $ : h.next = $, h = j;
    var en = e.alternate;
    en !== null && (en = en.updateQueue, g = en.lastBaseUpdate, g !== h && (g === null ? en.firstBaseUpdate = $ : g.next = $, en.lastBaseUpdate = j));
  }
  if (d !== null) {
    var tn = c.baseState;
    h = 0, en = $ = j = null, g = d;
    do {
      var nn = g.lane, sn = g.eventTime;
      if ((a & nn) === nn) {
        en !== null && (en = en.next = {
          eventTime: sn,
          lane: 0,
          tag: g.tag,
          payload: g.payload,
          callback: g.callback,
          next: null
        });
        e: {
          var an = e, un = g;
          switch (nn = i, sn = o, un.tag) {
            case 1:
              if (an = un.payload, typeof an == "function") {
                tn = an.call(sn, tn, nn);
                break e;
              }
              tn = an;
              break e;
            case 3:
              an.flags = an.flags & -65537 | 128;
            case 0:
              if (an = un.payload, nn = typeof an == "function" ? an.call(sn, tn, nn) : an, nn == null) break e;
              tn = A({}, tn, nn);
              break e;
            case 2:
              jh = !0;
          }
        }
        g.callback !== null && g.lane !== 0 && (e.flags |= 64, nn = c.effects, nn === null ? c.effects = [g] : nn.push(g));
      } else sn = { eventTime: sn, lane: nn, tag: g.tag, payload: g.payload, callback: g.callback, next: null }, en === null ? ($ = en = sn, j = tn) : en = en.next = sn, h |= nn;
      if (g = g.next, g === null) {
        if (g = c.shared.pending, g === null) break;
        nn = g, g = nn.next, nn.next = null, c.lastBaseUpdate = nn, c.shared.pending = null;
      }
    } while (!0);
    if (en === null && (j = tn), c.baseState = j, c.firstBaseUpdate = $, c.lastBaseUpdate = en, i = c.shared.interleaved, i !== null) {
      c = i;
      do
        h |= c.lane, c = c.next;
      while (c !== i);
    } else d === null && (c.shared.lanes = 0);
    rh |= h, e.lanes = h, e.memoizedState = tn;
  }
}
function sh(e, i, o) {
  if (e = i.effects, i.effects = null, e !== null) for (i = 0; i < e.length; i++) {
    var a = e[i], c = a.callback;
    if (c !== null) {
      if (a.callback = null, a = o, typeof c != "function") throw Error(p(191, c));
      c.call(a);
    }
  }
}
var th = {}, uh = Uf(th), vh = Uf(th), wh = Uf(th);
function xh(e) {
  if (e === th) throw Error(p(174));
  return e;
  }
