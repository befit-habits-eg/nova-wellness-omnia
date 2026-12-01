function yh(e, i) {
  switch (G(wh, i), G(vh, e), G(uh, th), e = i.nodeType, e) {
    case 9:
    case 11:
      i = (i = i.documentElement) ? i.namespaceURI : lb(null, "");
      break;
    default:
      e = e === 8 ? i.parentNode : i, i = e.namespaceURI || null, e = e.tagName, i = lb(i, e);
  }
  E(uh), G(uh, i);
}
function zh() {
  E(uh), E(vh), E(wh);
}
function Ah(e) {
  xh(wh.current);
  var i = xh(uh.current), o = lb(i, e.type);
  i !== o && (G(vh, e), G(uh, o));
}
function Bh(e) {
  vh.current === e && (E(uh), E(vh));
}
var L$1 = Uf(0);
function Ch(e) {
  for (var i = e; i !== null; ) {
    if (i.tag === 13) {
      var o = i.memoizedState;
      if (o !== null && (o = o.dehydrated, o === null || o.data === "$?" || o.data === "$!")) return i;
    } else if (i.tag === 19 && i.memoizedProps.revealOrder !== void 0) {
      if (i.flags & 128) return i;
    } else if (i.child !== null) {
      i.child.return = i, i = i.child;
      continue;
    }
    if (i === e) break;
    for (; i.sibling === null; ) {
      if (i.return === null || i.return === e) return null;
      i = i.return;
    }
    i.sibling.return = i.return, i = i.sibling;
  }
  return null;
}
var Dh = [];
function Eh() {
  for (var e = 0; e < Dh.length; e++) Dh[e]._workInProgressVersionPrimary = null;
  Dh.length = 0;
}
var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = !1, Jh = !1, Kh = 0, Lh = 0;
function P() {
  throw Error(p(321));
}
function Mh(e, i) {
  if (i === null) return !1;
  for (var o = 0; o < i.length && o < e.length; o++) if (!He(e[o], i[o])) return !1;
  return !0;
}
function Nh(e, i, o, a, c, d) {
  if (Hh = d, M = i, i.memoizedState = null, i.updateQueue = null, i.lanes = 0, Fh.current = e === null || e.memoizedState === null ? Oh : Ph, e = o(a, c), Jh) {
    d = 0;
    do {
      if (Jh = !1, Kh = 0, 25 <= d) throw Error(p(301));
      d += 1, O = N = null, i.updateQueue = null, Fh.current = Qh, e = o(a, c);
    } while (Jh);
  }
  if (Fh.current = Rh, i = N !== null && N.next !== null, Hh = 0, O = N = M = null, Ih = !1, i) throw Error(p(300));
  return e;
}
function Sh() {
  var e = Kh !== 0;
  return Kh = 0, e;
}
function Th() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return O === null ? M.memoizedState = O = e : O = O.next = e, O;
}
function Uh() {
  if (N === null) {
    var e = M.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = N.next;
  var i = O === null ? M.memoizedState : O.next;
  if (i !== null) O = i, N = e;
  else {
    if (e === null) throw Error(p(310));
    N = e, e = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null }, O === null ? M.memoizedState = O = e : O = O.next = e;
  }
  return O;
}
function Vh(e, i) {
  return typeof i == "function" ? i(e) : i;
}
function Wh(e) {
  var i = Uh(), o = i.queue;
  if (o === null) throw Error(p(311));
  o.lastRenderedReducer = e;
  var a = N, c = a.baseQueue, d = o.pending;
  if (d !== null) {
    if (c !== null) {
      var h = c.next;
      c.next = d.next, d.next = h;
    }
    a.baseQueue = c = d, o.pending = null;
  }
  if (c !== null) {
    d = c.next, a = a.baseState;
    var g = h = null, j = null, $ = d;
    do {
      var en = $.lane;
      if ((Hh & en) === en) j !== null && (j = j.next = { lane: 0, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }), a = $.hasEagerState ? $.eagerState : e(a, $.action);
      else {
        var tn = {
          lane: en,
          action: $.action,
          hasEagerState: $.hasEagerState,
          eagerState: $.eagerState,
          next: null
        };
        j === null ? (g = j = tn, h = a) : j = j.next = tn, M.lanes |= en, rh |= en;
      }
      $ = $.next;
    } while ($ !== null && $ !== d);
    j === null ? h = a : j.next = g, He(a, i.memoizedState) || (dh = !0), i.memoizedState = a, i.baseState = h, i.baseQueue = j, o.lastRenderedState = a;
  }
  if (e = o.interleaved, e !== null) {
    c = e;
    do
      d = c.lane, M.lanes |= d, rh |= d, c = c.next;
    while (c !== e);
  } else c === null && (o.lanes = 0);
  return [i.memoizedState, o.dispatch];
}
function Xh(e) {
  var i = Uh(), o = i.queue;
  if (o === null) throw Error(p(311));
  o.lastRenderedReducer = e;
  var a = o.dispatch, c = o.pending, d = i.memoizedState;
  if (c !== null) {
    o.pending = null;
    var h = c = c.next;
    do
      d = e(d, h.action), h = h.next;
    while (h !== c);
    He(d, i.memoizedState) || (dh = !0), i.memoizedState = d, i.baseQueue === null && (i.baseState = d), o.lastRenderedState = d;
  }
  return [d, a];
}
function Yh() {
}
function Zh(e, i) {
  var o = M, a = Uh(), c = i(), d = !He(a.memoizedState, c);
  if (d && (a.memoizedState = c, dh = !0), a = a.queue, $h(ai.bind(null, o, a, e), [e]), a.getSnapshot !== i || d || O !== null && O.memoizedState.tag & 1) {
    if (o.flags |= 2048, bi(9, ci.bind(null, o, a, c, i), void 0, null), Q === null) throw Error(p(349));
    Hh & 30 || di(o, i, c);
  }
  return c;
}
function di(e, i, o) {
  e.flags |= 16384, e = { getSnapshot: i, value: o }, i = M.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, M.updateQueue = i, i.stores = [e]) : (o = i.stores, o === null ? i.stores = [e] : o.push(e));
}
function ci(e, i, o, a) {
  i.value = o, i.getSnapshot = a, ei(i) && fi(e);
}
function ai(e, i, o) {
  return o(function() {
    ei(i) && fi(e);
  });
}
function ei(e) {
  var i = e.getSnapshot;
  e = e.value;
  try {
    var o = i();
    return !He(e, o);
  } catch {
    return !0;
  }
}
function fi(e) {
  var i = ih(e, 1);
  i !== null && gi(i, e, 1, -1);
}
function hi(e) {
  var i = Th();
  return typeof e == "function" && (e = e()), i.memoizedState = i.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: e }, i.queue = e, e = e.dispatch = ii.bind(null, M, e), [i.memoizedState, e];
}
function bi(e, i, o, a) {
  return e = { tag: e, create: i, destroy: o, deps: a, next: null }, i = M.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, M.updateQueue = i, i.lastEffect = e.next = e) : (o = i.lastEffect, o === null ? i.lastEffect = e.next = e : (a = o.next, o.next = e, e.next = a, i.lastEffect = e)), e;
}
function ji() {
  return Uh().memoizedState;
}
function ki(e, i, o, a) {
  var c = Th();
  M.flags |= e, c.memoizedState = bi(1 | i, o, void 0, a === void 0 ? null : a);
}
function li(e, i, o, a) {
  var c = Uh();
  a = a === void 0 ? null : a;
  var d = void 0;
  if (N !== null) {
    var h = N.memoizedState;
    if (d = h.destroy, a !== null && Mh(a, h.deps)) {
      c.memoizedState = bi(i, o, d, a);
      return;
    }
  }
  M.flags |= e, c.memoizedState = bi(1 | i, o, d, a);
}
function mi(e, i) {
  return ki(8390656, 8, e, i);
}
function $h(e, i) {
  return li(2048, 8, e, i);
}
function ni(e, i) {
  return li(4, 2, e, i);
}
function oi(e, i) {
  return li(4, 4, e, i);
}
function pi(e, i) {
  if (typeof i == "function") return e = e(), i(e), function() {
    i(null);
  };
  if (i != null) return e = e(), i.current = e, function() {
    i.current = null;
  };
}
function qi(e, i, o) {
  return o = o != null ? o.concat([e]) : null, li(4, 4, pi.bind(null, i, e), o);
}
function ri() {
}
function si(e, i) {
  var o = Uh();
  i = i === void 0 ? null : i;
  var a = o.memoizedState;
  return a !== null && i !== null && Mh(i, a[1]) ? a[0] : (o.memoizedState = [e, i], e);
}
function ti(e, i) {
  var o = Uh();
  i = i === void 0 ? null : i;
  var a = o.memoizedState;
  return a !== null && i !== null && Mh(i, a[1]) ? a[0] : (e = e(), o.memoizedState = [e, i], e);
}
function ui(e, i, o) {
  return Hh & 21 ? (He(o, i) || (o = yc(), M.lanes |= o, rh |= o, e.baseState = !0), i) : (e.baseState && (e.baseState = !1, dh = !0), e.memoizedState = o);
}
function vi(e, i) {
  var o = C;
  C = o !== 0 && 4 > o ? o : 4, e(!0);
  var a = Gh.transition;
  Gh.transition = {};
  try {
    e(!1), i();
  } finally {
    C = o, Gh.transition = a;
  }
}
function wi() {
  return Uh().memoizedState;
}
function xi(e, i, o) {
  var a = yi(e);
  if (o = { lane: a, action: o, hasEagerState: !1, eagerState: null, next: null }, zi(e)) Ai(i, o);
  else if (o = hh(e, i, o, a), o !== null) {
    var c = R();
    gi(o, e, a, c), Bi(o, i, a);
  }
}
function ii(e, i, o) {
  var a = yi(e), c = { lane: a, action: o, hasEagerState: !1, eagerState: null, next: null };
  if (zi(e)) Ai(i, c);
  else {
    var d = e.alternate;
    if (e.lanes === 0 && (d === null || d.lanes === 0) && (d = i.lastRenderedReducer, d !== null)) try {
      var h = i.lastRenderedState, g = d(h, o);
      if (c.hasEagerState = !0, c.eagerState = g, He(g, h)) {
        var j = i.interleaved;
        j === null ? (c.next = c, gh(i)) : (c.next = j.next, j.next = c), i.interleaved = c;
        return;
      }
    } catch {
    } finally {
    }
    o = hh(e, i, c, a), o !== null && (c = R(), gi(o, e, a, c), Bi(o, i, a));
  }
}
function zi(e) {
  var i = e.alternate;
  return e === M || i !== null && i === M;
}
function Ai(e, i) {
  Jh = Ih = !0;
  var o = e.pending;
  o === null ? i.next = i : (i.next = o.next, o.next = i), e.pending = i;
}
function Bi(e, i, o) {
  if (o & 4194240) {
    var a = i.lanes;
    a &= e.pendingLanes, o |= a, i.lanes = o, Cc(e, o);
  }
}
var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: !1 }, Oh = { readContext: eh, useCallback: function(e, i) {
  return Th().memoizedState = [e, i === void 0 ? null : i], e;
}, useContext: eh, useEffect: mi, useImperativeHandle: function(e, i, o) {
  return o = o != null ? o.concat([e]) : null, ki(
    4194308,
    4,
    pi.bind(null, i, e),
    o
  );
}, useLayoutEffect: function(e, i) {
  return ki(4194308, 4, e, i);
}, useInsertionEffect: function(e, i) {
  return ki(4, 2, e, i);
}, useMemo: function(e, i) {
  var o = Th();
  return i = i === void 0 ? null : i, e = e(), o.memoizedState = [e, i], e;
}, useReducer: function(e, i, o) {
  var a = Th();
  return i = o !== void 0 ? o(i) : i, a.memoizedState = a.baseState = i, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: i }, a.queue = e, e = e.dispatch = xi.bind(null, M, e), [a.memoizedState, e];
}, useRef: function(e) {
  var i = Th();
  return e = { current: e }, i.memoizedState = e;
}, useState: hi, useDebugValue: ri, useDeferredValue: function(e) {
  return Th().memoizedState = e;
}, useTransition: function() {
  var e = hi(!1), i = e[0];
  return e = vi.bind(null, e[1]), Th().memoizedState = e, [i, e];
}, useMutableSource: function() {
}, useSyncExternalStore: function(e, i, o) {
  var a = M, c = Th();
  if (I) {
    if (o === void 0) throw Error(p(407));
    o = o();
  } else {
    if (o = i(), Q === null) throw Error(p(349));
    Hh & 30 || di(a, i, o);
  }
  c.memoizedState = o;
  var d = { value: o, getSnapshot: i };
  return c.queue = d, mi(ai.bind(
    null,
    a,
    d,
    e
  ), [e]), a.flags |= 2048, bi(9, ci.bind(null, a, d, o, i), void 0, null), o;
}, useId: function() {
  var e = Th(), i = Q.identifierPrefix;
  if (I) {
    var o = sg, a = rg;
    o = (a & ~(1 << 32 - oc(a) - 1)).toString(32) + o, i = ":" + i + "R" + o, o = Kh++, 0 < o && (i += "H" + o.toString(32)), i += ":";
  } else o = Lh++, i = ":" + i + "r" + o.toString(32) + ":";
  return e.memoizedState = i;
}, unstable_isNewReconciler: !1 }, Ph = {
  readContext: eh,
  useCallback: si,
  useContext: eh,
  useEffect: $h,
  useImperativeHandle: qi,
  useInsertionEffect: ni,
  useLayoutEffect: oi,
  useMemo: ti,
  useReducer: Wh,
  useRef: ji,
  useState: function() {
    return Wh(Vh);
  },
  useDebugValue: ri,
  useDeferredValue: function(e) {
    var i = Uh();
    return ui(i, N.memoizedState, e);
  },
  useTransition: function() {
    var e = Wh(Vh)[0], i = Uh().memoizedState;
    return [e, i];
  },
  useMutableSource: Yh,
  useSyncExternalStore: Zh,
  useId: wi,
  unstable_isNewReconciler: !1
}, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
  return Xh(Vh);
}, useDebugValue: ri, useDeferredValue: function(e) {
  var i = Uh();
  return N === null ? i.memoizedState = e : ui(i, N.memoizedState, e);
}, useTransition: function() {
  var e = Xh(Vh)[0], i = Uh().memoizedState;
  return [e, i];
}, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: !1 };
function Ci(e, i) {
  if (e && e.defaultProps) {
    i = A({}, i), e = e.defaultProps;
    for (var o in e) i[o] === void 0 && (i[o] = e[o]);
    return i;
  }
  return i;
}
function Di(e, i, o, a) {
  i = e.memoizedState, o = o(a, i), o = o == null ? i : A({}, i, o), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
}
var Ei = { isMounted: function(e) {
  return (e = e._reactInternals) ? Vb(e) === e : !1;
}, enqueueSetState: function(e, i, o) {
  e = e._reactInternals;
  var a = R(), c = yi(e), d = mh(a, c);
  d.payload = i, o != null && (d.callback = o), i = nh(e, d, c), i !== null && (gi(i, e, c, a), oh(i, e, c));
}, enqueueReplaceState: function(e, i, o) {
  e = e._reactInternals;
  var a = R(), c = yi(e), d = mh(a, c);
  d.tag = 1, d.payload = i, o != null && (d.callback = o), i = nh(e, d, c), i !== null && (gi(i, e, c, a), oh(i, e, c));
}, enqueueForceUpdate: function(e, i) {
  e = e._reactInternals;
  var o = R(), a = yi(e), c = mh(o, a);
  c.tag = 2, i != null && (c.callback = i), i = nh(e, c, a), i !== null && (gi(i, e, a, o), oh(i, e, a));
} };
function Fi(e, i, o, a, c, d, h) {
  return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, d, h) : i.prototype && i.prototype.isPureReactComponent ? !Ie(o, a) || !Ie(c, d) : !0;
}
function Gi(e, i, o) {
  var a = !1, c = Vf, d = i.contextType;
  return typeof d == "object" && d !== null ? d = eh(d) : (c = Zf(i) ? Xf : H.current, a = i.contextTypes, d = (a = a != null) ? Yf(e, c) : Vf), i = new i(o, d), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ei, e.stateNode = i, i._reactInternals = e, a && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = c, e.__reactInternalMemoizedMaskedChildContext = d), i;
}
function Hi(e, i, o, a) {
  e = i.state, typeof i.componentWillReceiveProps == "function" && i.componentWillReceiveProps(o, a), typeof i.UNSAFE_componentWillReceiveProps == "function" && i.UNSAFE_componentWillReceiveProps(o, a), i.state !== e && Ei.enqueueReplaceState(i, i.state, null);
}
function Ii(e, i, o, a) {
  var c = e.stateNode;
  c.props = o, c.state = e.memoizedState, c.refs = {}, kh(e);
  var d = i.contextType;
  typeof d == "object" && d !== null ? c.context = eh(d) : (d = Zf(i) ? Xf : H.current, c.context = Yf(e, d)), c.state = e.memoizedState, d = i.getDerivedStateFromProps, typeof d == "function" && (Di(e, i, d, o), c.state = e.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (i = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), i !== c.state && Ei.enqueueReplaceState(c, c.state, null), qh(e, o, c, a), c.state = e.memoizedState), typeof c.componentDidMount == "function" && (e.flags |= 4194308);
}
function Ji(e, i) {
  try {
    var o = "", a = i;
    do
      o += Pa(a), a = a.return;
    while (a);
    var c = o;
  } catch (d) {
    c = `
Error generating stack: ` + d.message + `
` + d.stack;
  }
  return { value: e, source: i, stack: c, digest: null };
}
function Ki(e, i, o) {
  return { value: e, source: null, stack: o ?? null, digest: i ?? null };
}
function Li(e, i) {
  try {
    console.error(i.value);
  } catch (o) {
    setTimeout(function() {
      throw o;
    });
  }
}
var Mi = typeof WeakMap == "function" ? WeakMap : Map;
function Ni(e, i, o) {
  o = mh(-1, o), o.tag = 3, o.payload = { element: null };
  var a = i.value;
  return o.callback = function() {
    Oi || (Oi = !0, Pi = a), Li(e, i);
  }, o;
}
function Qi(e, i, o) {
  o = mh(-1, o), o.tag = 3;
  var a = e.type.getDerivedStateFromError;
  if (typeof a == "function") {
    var c = i.value;
    o.payload = function() {
      return a(c);
    }, o.callback = function() {
      Li(e, i);
    };
  }
  var d = e.stateNode;
  return d !== null && typeof d.componentDidCatch == "function" && (o.callback = function() {
    Li(e, i), typeof a != "function" && (Ri === null ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
    var h = i.stack;
    this.componentDidCatch(i.value, { componentStack: h !== null ? h : "" });
  }), o;
}
function Si(e, i, o) {
  var a = e.pingCache;
  if (a === null) {
    a = e.pingCache = new Mi();
    var c = /* @__PURE__ */ new Set();
    a.set(i, c);
  } else c = a.get(i), c === void 0 && (c = /* @__PURE__ */ new Set(), a.set(i, c));
  c.has(o) || (c.add(o), e = Ti.bind(null, e, i, o), i.then(e, e));
}
function Ui(e) {
  do {
    var i;
    if ((i = e.tag === 13) && (i = e.memoizedState, i = i !== null ? i.dehydrated !== null : !0), i) return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Vi(e, i, o, a, c) {
  return e.mode & 1 ? (e.flags |= 65536, e.lanes = c, e) : (e === i ? e.flags |= 65536 : (e.flags |= 128, o.flags |= 131072, o.flags &= -52805, o.tag === 1 && (o.alternate === null ? o.tag = 17 : (i = mh(-1, 1), i.tag = 2, nh(o, i, 1))), o.lanes |= 1), e);
}
var Wi = ua.ReactCurrentOwner, dh = !1;
function Xi(e, i, o, a) {
  i.child = e === null ? Vg(i, null, o, a) : Ug(i, e.child, o, a);
}
function Yi(e, i, o, a, c) {
  o = o.render;
  var d = i.ref;
  return ch(i, c), a = Nh(e, i, o, a, d, c), o = Sh(), e !== null && !dh ? (i.updateQueue = e.updateQueue, i.flags &= -2053, e.lanes &= ~c, Zi(e, i, c)) : (I && o && vg(i), i.flags |= 1, Xi(e, i, a, c), i.child);
}
function $i(e, i, o, a, c) {
  if (e === null) {
    var d = o.type;
    return typeof d == "function" && !aj(d) && d.defaultProps === void 0 && o.compare === null && o.defaultProps === void 0 ? (i.tag = 15, i.type = d, bj(e, i, d, a, c)) : (e = Rg(o.type, null, a, i, i.mode, c), e.ref = i.ref, e.return = i, i.child = e);
  }
  if (d = e.child, !(e.lanes & c)) {
    var h = d.memoizedProps;
    if (o = o.compare, o = o !== null ? o : Ie, o(h, a) && e.ref === i.ref) return Zi(e, i, c);
  }
  return i.flags |= 1, e = Pg(d, a), e.ref = i.ref, e.return = i, i.child = e;
}
function bj(e, i, o, a, c) {
  if (e !== null) {
    var d = e.memoizedProps;
    if (Ie(d, a) && e.ref === i.ref) if (dh = !1, i.pendingProps = a = d, (e.lanes & c) !== 0) e.flags & 131072 && (dh = !0);
    else return i.lanes = e.lanes, Zi(e, i, c);
  }
  return cj(e, i, o, a, c);
}
function dj(e, i, o) {
  var a = i.pendingProps, c = a.children, d = e !== null ? e.memoizedState : null;
  if (a.mode === "hidden") if (!(i.mode & 1)) i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= o;
  else {
    if (!(o & 1073741824)) return e = d !== null ? d.baseLanes | o : o, i.lanes = i.childLanes = 1073741824, i.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, i.updateQueue = null, G(ej, fj), fj |= e, null;
    i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, a = d !== null ? d.baseLanes : o, G(ej, fj), fj |= a;
  }
  else d !== null ? (a = d.baseLanes | o, i.memoizedState = null) : a = o, G(ej, fj), fj |= a;
  return Xi(e, i, c, o), i.child;
}
function gj(e, i) {
  var o = i.ref;
  (e === null && o !== null || e !== null && e.ref !== o) && (i.flags |= 512, i.flags |= 2097152);
}
function cj(e, i, o, a, c) {
  var d = Zf(o) ? Xf : H.current;
  return d = Yf(i, d), ch(i, c), o = Nh(e, i, o, a, d, c), a = Sh(), e !== null && !dh ? (i.updateQueue = e.updateQueue, i.flags &= -2053, e.lanes &= ~c, Zi(e, i, c)) : (I && a && vg(i), i.flags |= 1, Xi(e, i, o, c), i.child);
}
function hj(e, i, o, a, c) {
  if (Zf(o)) {
    var d = !0;
    cg(i);
  } else d = !1;
  if (ch(i, c), i.stateNode === null) ij(e, i), Gi(i, o, a), Ii(i, o, a, c), a = !0;
  else if (e === null) {
    var h = i.stateNode, g = i.memoizedProps;
    h.props = g;
    var j = h.context, $ = o.contextType;
    typeof $ == "object" && $ !== null ? $ = eh($) : ($ = Zf(o) ? Xf : H.current, $ = Yf(i, $));
    var en = o.getDerivedStateFromProps, tn = typeof en == "function" || typeof h.getSnapshotBeforeUpdate == "function";
    tn || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (g !== a || j !== $) && Hi(i, h, a, $), jh = !1;
    var nn = i.memoizedState;
    h.state = nn, qh(i, a, h, c), j = i.memoizedState, g !== a || nn !== j || Wf.current || jh ? (typeof en == "function" && (Di(i, o, en, a), j = i.memoizedState), (g = jh || Fi(i, o, g, a, nn, j, $)) ? (tn || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()), typeof h.componentDidMount == "function" && (i.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (i.flags |= 4194308), i.memoizedProps = a, i.memoizedState = j), h.props = a, h.state = j, h.context = $, a = g) : (typeof h.componentDidMount == "function" && (i.flags |= 4194308), a = !1);
  } else {
    h = i.stateNode, lh(e, i), g = i.memoizedProps, $ = i.type === i.elementType ? g : Ci(i.type, g), h.props = $, tn = i.pendingProps, nn = h.context, j = o.contextType, typeof j == "object" && j !== null ? j = eh(j) : (j = Zf(o) ? Xf : H.current, j = Yf(i, j));
    var sn = o.getDerivedStateFromProps;
    (en = typeof sn == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (g !== tn || nn !== j) && Hi(i, h, a, j), jh = !1, nn = i.memoizedState, h.state = nn, qh(i, a, h, c);
    var an = i.memoizedState;
    g !== tn || nn !== an || Wf.current || jh ? (typeof sn == "function" && (Di(i, o, sn, a), an = i.memoizedState), ($ = jh || Fi(i, o, $, a, nn, an, j) || !1) ? (en || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(a, an, j), typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(a, an, j)), typeof h.componentDidUpdate == "function" && (i.flags |= 4), typeof h.getSnapshotBeforeUpdate == "function" && (i.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || g === e.memoizedProps && nn === e.memoizedState || (i.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && nn === e.memoizedState || (i.flags |= 1024), i.memoizedProps = a, i.memoizedState = an), h.props = a, h.state = an, h.context = j, a = $) : (typeof h.componentDidUpdate != "function" || g === e.memoizedProps && nn === e.memoizedState || (i.flags |= 4), typeof h.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && nn === e.memoizedState || (i.flags |= 1024), a = !1);
  }
  return jj(e, i, o, a, d, c);
}
function jj(e, i, o, a, c, d) {
  gj(e, i);
  var h = (i.flags & 128) !== 0;
  if (!a && !h) return c && dg(i, o, !1), Zi(e, i, d);
  a = i.stateNode, Wi.current = i;
  var g = h && typeof o.getDerivedStateFromError != "function" ? null : a.render();
  return i.flags |= 1, e !== null && h ? (i.child = Ug(i, e.child, null, d), i.child = Ug(i, null, g, d)) : Xi(e, i, g, d), i.memoizedState = a.state, c && dg(i, o, !0), i.child;
}
