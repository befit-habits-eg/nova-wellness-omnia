function kj(e) {
  var i = e.stateNode;
  i.pendingContext ? ag(e, i.pendingContext, i.pendingContext !== i.context) : i.context && ag(e, i.context, !1), yh(e, i.containerInfo);
}
function lj(e, i, o, a, c) {
  return Ig(), Jg(c), i.flags |= 256, Xi(e, i, o, a), i.child;
}
var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
function nj(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function oj(e, i, o) {
  var a = i.pendingProps, c = L$1.current, d = !1, h = (i.flags & 128) !== 0, g;
  if ((g = h) || (g = e !== null && e.memoizedState === null ? !1 : (c & 2) !== 0), g ? (d = !0, i.flags &= -129) : (e === null || e.memoizedState !== null) && (c |= 1), G(L$1, c & 1), e === null)
    return Eg(i), e = i.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? (i.mode & 1 ? e.data === "$!" ? i.lanes = 8 : i.lanes = 1073741824 : i.lanes = 1, null) : (h = a.children, e = a.fallback, d ? (a = i.mode, d = i.child, h = { mode: "hidden", children: h }, !(a & 1) && d !== null ? (d.childLanes = 0, d.pendingProps = h) : d = pj(h, a, 0, null), e = Tg(e, a, o, null), d.return = i, e.return = i, d.sibling = e, i.child = d, i.child.memoizedState = nj(o), i.memoizedState = mj, e) : qj(i, h));
  if (c = e.memoizedState, c !== null && (g = c.dehydrated, g !== null)) return rj(e, i, h, a, g, c, o);
  if (d) {
    d = a.fallback, h = i.mode, c = e.child, g = c.sibling;
    var j = { mode: "hidden", children: a.children };
    return !(h & 1) && i.child !== c ? (a = i.child, a.childLanes = 0, a.pendingProps = j, i.deletions = null) : (a = Pg(c, j), a.subtreeFlags = c.subtreeFlags & 14680064), g !== null ? d = Pg(g, d) : (d = Tg(d, h, o, null), d.flags |= 2), d.return = i, a.return = i, a.sibling = d, i.child = a, a = d, d = i.child, h = e.child.memoizedState, h = h === null ? nj(o) : { baseLanes: h.baseLanes | o, cachePool: null, transitions: h.transitions }, d.memoizedState = h, d.childLanes = e.childLanes & ~o, i.memoizedState = mj, a;
  }
  return d = e.child, e = d.sibling, a = Pg(d, { mode: "visible", children: a.children }), !(i.mode & 1) && (a.lanes = o), a.return = i, a.sibling = null, e !== null && (o = i.deletions, o === null ? (i.deletions = [e], i.flags |= 16) : o.push(e)), i.child = a, i.memoizedState = null, a;
}
function qj(e, i) {
  return i = pj({ mode: "visible", children: i }, e.mode, 0, null), i.return = e, e.child = i;
}
function sj(e, i, o, a) {
  return a !== null && Jg(a), Ug(i, e.child, null, o), e = qj(i, i.pendingProps.children), e.flags |= 2, i.memoizedState = null, e;
}
function rj(e, i, o, a, c, d, h) {
  if (o)
    return i.flags & 256 ? (i.flags &= -257, a = Ki(Error(p(422))), sj(e, i, h, a)) : i.memoizedState !== null ? (i.child = e.child, i.flags |= 128, null) : (d = a.fallback, c = i.mode, a = pj({ mode: "visible", children: a.children }, c, 0, null), d = Tg(d, c, h, null), d.flags |= 2, a.return = i, d.return = i, a.sibling = d, i.child = a, i.mode & 1 && Ug(i, e.child, null, h), i.child.memoizedState = nj(h), i.memoizedState = mj, d);
  if (!(i.mode & 1)) return sj(e, i, h, null);
  if (c.data === "$!") {
    if (a = c.nextSibling && c.nextSibling.dataset, a) var g = a.dgst;
    return a = g, d = Error(p(419)), a = Ki(d, a, void 0), sj(e, i, h, a);
  }
  if (g = (h & e.childLanes) !== 0, dh || g) {
    if (a = Q, a !== null) {
      switch (h & -h) {
        case 4:
          c = 2;
          break;
        case 16:
          c = 8;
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
          c = 32;
          break;
        case 536870912:
          c = 268435456;
          break;
        default:
          c = 0;
      }
      c = c & (a.suspendedLanes | h) ? 0 : c, c !== 0 && c !== d.retryLane && (d.retryLane = c, ih(e, c), gi(a, e, c, -1));
    }
    return tj(), a = Ki(Error(p(421))), sj(e, i, h, a);
  }
  return c.data === "$?" ? (i.flags |= 128, i.child = e.child, i = uj.bind(null, e), c._reactRetry = i, null) : (e = d.treeContext, yg = Lf(c.nextSibling), xg = i, I = !0, zg = null, e !== null && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = e.id, sg = e.overflow, qg = i), i = qj(i, a.children), i.flags |= 4096, i);
}
function vj(e, i, o) {
  e.lanes |= i;
  var a = e.alternate;
  a !== null && (a.lanes |= i), bh(e.return, i, o);
}
function wj(e, i, o, a, c) {
  var d = e.memoizedState;
  d === null ? e.memoizedState = { isBackwards: i, rendering: null, renderingStartTime: 0, last: a, tail: o, tailMode: c } : (d.isBackwards = i, d.rendering = null, d.renderingStartTime = 0, d.last = a, d.tail = o, d.tailMode = c);
}
function xj(e, i, o) {
  var a = i.pendingProps, c = a.revealOrder, d = a.tail;
  if (Xi(e, i, a.children, o), a = L$1.current, a & 2) a = a & 1 | 2, i.flags |= 128;
  else {
    if (e !== null && e.flags & 128) e: for (e = i.child; e !== null; ) {
      if (e.tag === 13) e.memoizedState !== null && vj(e, o, i);
      else if (e.tag === 19) vj(e, o, i);
      else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === i) break e;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === i) break e;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    a &= 1;
  }
  if (G(L$1, a), !(i.mode & 1)) i.memoizedState = null;
  else switch (c) {
    case "forwards":
      for (o = i.child, c = null; o !== null; ) e = o.alternate, e !== null && Ch(e) === null && (c = o), o = o.sibling;
      o = c, o === null ? (c = i.child, i.child = null) : (c = o.sibling, o.sibling = null), wj(i, !1, c, o, d);
      break;
    case "backwards":
      for (o = null, c = i.child, i.child = null; c !== null; ) {
        if (e = c.alternate, e !== null && Ch(e) === null) {
          i.child = c;
          break;
        }
        e = c.sibling, c.sibling = o, o = c, c = e;
      }
      wj(i, !0, o, null, d);
      break;
    case "together":
      wj(i, !1, null, null, void 0);
      break;
    default:
      i.memoizedState = null;
  }
  return i.child;
}
function ij(e, i) {
  !(i.mode & 1) && e !== null && (e.alternate = null, i.alternate = null, i.flags |= 2);
}
function Zi(e, i, o) {
  if (e !== null && (i.dependencies = e.dependencies), rh |= i.lanes, !(o & i.childLanes)) return null;
  if (e !== null && i.child !== e.child) throw Error(p(153));
  if (i.child !== null) {
    for (e = i.child, o = Pg(e, e.pendingProps), i.child = o, o.return = i; e.sibling !== null; ) e = e.sibling, o = o.sibling = Pg(e, e.pendingProps), o.return = i;
    o.sibling = null;
  }
  return i.child;
}
function yj(e, i, o) {
  switch (i.tag) {
    case 3:
      kj(i), Ig();
      break;
    case 5:
      Ah(i);
      break;
    case 1:
      Zf(i.type) && cg(i);
      break;
    case 4:
      yh(i, i.stateNode.containerInfo);
      break;
    case 10:
      var a = i.type._context, c = i.memoizedProps.value;
      G(Wg, a._currentValue), a._currentValue = c;
      break;
    case 13:
      if (a = i.memoizedState, a !== null)
        return a.dehydrated !== null ? (G(L$1, L$1.current & 1), i.flags |= 128, null) : o & i.child.childLanes ? oj(e, i, o) : (G(L$1, L$1.current & 1), e = Zi(e, i, o), e !== null ? e.sibling : null);
      G(L$1, L$1.current & 1);
      break;
    case 19:
      if (a = (o & i.childLanes) !== 0, e.flags & 128) {
        if (a) return xj(e, i, o);
        i.flags |= 128;
      }
      if (c = i.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), G(L$1, L$1.current), a) break;
      return null;
    case 22:
    case 23:
      return i.lanes = 0, dj(e, i, o);
  }
  return Zi(e, i, o);
}
var zj, Aj, Bj, Cj;
zj = function(e, i) {
  for (var o = i.child; o !== null; ) {
    if (o.tag === 5 || o.tag === 6) e.appendChild(o.stateNode);
    else if (o.tag !== 4 && o.child !== null) {
      o.child.return = o, o = o.child;
      continue;
    }
    if (o === i) break;
    for (; o.sibling === null; ) {
      if (o.return === null || o.return === i) return;
      o = o.return;
    }
    o.sibling.return = o.return, o = o.sibling;
  }
}, Aj = function() {
}, Bj = function(e, i, o, a) {
  var c = e.memoizedProps;
  if (c !== a) {
    e = i.stateNode, xh(uh.current);
    var d = null;
    switch (o) {
      case "input":
        c = Ya(e, c), a = Ya(e, a), d = [];
        break;
      case "select":
        c = A({}, c, { value: void 0 }), a = A({}, a, { value: void 0 }), d = [];
        break;
      case "textarea":
        c = gb(e, c), a = gb(e, a), d = [];
        break;
      default:
        typeof c.onClick != "function" && typeof a.onClick == "function" && (e.onclick = Bf);
    }
    ub(o, a);
    var h;
    o = null;
    for ($ in c) if (!a.hasOwnProperty($) && c.hasOwnProperty($) && c[$] != null) if ($ === "style") {
      var g = c[$];
      for (h in g) g.hasOwnProperty(h) && (o || (o = {}), o[h] = "");
    } else $ !== "dangerouslySetInnerHTML" && $ !== "children" && $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && $ !== "autoFocus" && (ea.hasOwnProperty($) ? d || (d = []) : (d = d || []).push($, null));
    for ($ in a) {
      var j = a[$];
      if (g = c?.[$], a.hasOwnProperty($) && j !== g && (j != null || g != null)) if ($ === "style") if (g) {
        for (h in g) !g.hasOwnProperty(h) || j && j.hasOwnProperty(h) || (o || (o = {}), o[h] = "");
        for (h in j) j.hasOwnProperty(h) && g[h] !== j[h] && (o || (o = {}), o[h] = j[h]);
      } else o || (d || (d = []), d.push(
        $,
        o
      )), o = j;
      else $ === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, g = g ? g.__html : void 0, j != null && g !== j && (d = d || []).push($, j)) : $ === "children" ? typeof j != "string" && typeof j != "number" || (d = d || []).push($, "" + j) : $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && (ea.hasOwnProperty($) ? (j != null && $ === "onScroll" && D("scroll", e), d || g === j || (d = [])) : (d = d || []).push($, j));
    }
    o && (d = d || []).push("style", o);
    var $ = d;
    (i.updateQueue = $) && (i.flags |= 4);
  }
}, Cj = function(e, i, o, a) {
  o !== a && (i.flags |= 4);
};
function Dj(e, i) {
  if (!I) switch (e.tailMode) {
    case "hidden":
      i = e.tail;
      for (var o = null; i !== null; ) i.alternate !== null && (o = i), i = i.sibling;
      o === null ? e.tail = null : o.sibling = null;
      break;
    case "collapsed":
      o = e.tail;
      for (var a = null; o !== null; ) o.alternate !== null && (a = o), o = o.sibling;
      a === null ? i || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
  }
}
function S(e) {
  var i = e.alternate !== null && e.alternate.child === e.child, o = 0, a = 0;
  if (i) for (var c = e.child; c !== null; ) o |= c.lanes | c.childLanes, a |= c.subtreeFlags & 14680064, a |= c.flags & 14680064, c.return = e, c = c.sibling;
  else for (c = e.child; c !== null; ) o |= c.lanes | c.childLanes, a |= c.subtreeFlags, a |= c.flags, c.return = e, c = c.sibling;
  return e.subtreeFlags |= a, e.childLanes = o, i;
}
function Ej(e, i, o) {
  var a = i.pendingProps;
  switch (wg(i), i.tag) {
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
      return S(i), null;
    case 1:
      return Zf(i.type) && $f(), S(i), null;
    case 3:
      return a = i.stateNode, zh(), E(Wf), E(H), Eh(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (e === null || e.child === null) && (Gg(i) ? i.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(i.flags & 256) || (i.flags |= 1024, zg !== null && (Fj(zg), zg = null))), Aj(e, i), S(i), null;
    case 5:
      Bh(i);
      var c = xh(wh.current);
      if (o = i.type, e !== null && i.stateNode != null) Bj(e, i, o, a, c), e.ref !== i.ref && (i.flags |= 512, i.flags |= 2097152);
      else {
        if (!a) {
          if (i.stateNode === null) throw Error(p(166));
          return S(i), null;
        }
        if (e = xh(uh.current), Gg(i)) {
          a = i.stateNode, o = i.type;
          var d = i.memoizedProps;
          switch (a[Of] = i, a[Pf] = d, e = (i.mode & 1) !== 0, o) {
            case "dialog":
              D("cancel", a), D("close", a);
              break;
            case "iframe":
            case "object":
            case "embed":
              D("load", a);
              break;
            case "video":
            case "audio":
              for (c = 0; c < lf.length; c++) D(lf[c], a);
              break;
            case "source":
              D("error", a);
              break;
            case "img":
            case "image":
            case "link":
              D(
                "error",
                a
              ), D("load", a);
              break;
            case "details":
              D("toggle", a);
              break;
            case "input":
              Za(a, d), D("invalid", a);
              break;
            case "select":
              a._wrapperState = { wasMultiple: !!d.multiple }, D("invalid", a);
              break;
            case "textarea":
              hb(a, d), D("invalid", a);
          }
          ub(o, d), c = null;
          for (var h in d) if (d.hasOwnProperty(h)) {
            var g = d[h];
            h === "children" ? typeof g == "string" ? a.textContent !== g && (d.suppressHydrationWarning !== !0 && Af(a.textContent, g, e), c = ["children", g]) : typeof g == "number" && a.textContent !== "" + g && (d.suppressHydrationWarning !== !0 && Af(
              a.textContent,
              g,
              e
            ), c = ["children", "" + g]) : ea.hasOwnProperty(h) && g != null && h === "onScroll" && D("scroll", a);
          }
          switch (o) {
            case "input":
              Va(a), db(a, d, !0);
              break;
            case "textarea":
              Va(a), jb(a);
              break;
            case "select":
            case "option":
              break;
            default:
              typeof d.onClick == "function" && (a.onclick = Bf);
          }
          a = c, i.updateQueue = a, a !== null && (i.flags |= 4);
        } else {
          h = c.nodeType === 9 ? c : c.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = kb(o)), e === "http://www.w3.org/1999/xhtml" ? o === "script" ? (e = h.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof a.is == "string" ? e = h.createElement(o, { is: a.is }) : (e = h.createElement(o), o === "select" && (h = e, a.multiple ? h.multiple = !0 : a.size && (h.size = a.size))) : e = h.createElementNS(e, o), e[Of] = i, e[Pf] = a, zj(e, i, !1, !1), i.stateNode = e;
          e: {
            switch (h = vb(o, a), o) {
              case "dialog":
                D("cancel", e), D("close", e), c = a;
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", e), c = a;
                break;
              case "video":
              case "audio":
                for (c = 0; c < lf.length; c++) D(lf[c], e);
                c = a;
                break;
              case "source":
                D("error", e), c = a;
                break;
              case "img":
              case "image":
              case "link":
                D(
                  "error",
                  e
                ), D("load", e), c = a;
                break;
              case "details":
                D("toggle", e), c = a;
                break;
              case "input":
                Za(e, a), c = Ya(e, a), D("invalid", e);
                break;
              case "option":
                c = a;
                break;
              case "select":
                e._wrapperState = { wasMultiple: !!a.multiple }, c = A({}, a, { value: void 0 }), D("invalid", e);
                break;
              case "textarea":
                hb(e, a), c = gb(e, a), D("invalid", e);
                break;
              default:
                c = a;
            }
            ub(o, c), g = c;
            for (d in g) if (g.hasOwnProperty(d)) {
              var j = g[d];
              d === "style" ? sb(e, j) : d === "dangerouslySetInnerHTML" ? (j = j ? j.__html : void 0, j != null && nb(e, j)) : d === "children" ? typeof j == "string" ? (o !== "textarea" || j !== "") && ob(e, j) : typeof j == "number" && ob(e, "" + j) : d !== "suppressContentEditableWarning" && d !== "suppressHydrationWarning" && d !== "autoFocus" && (ea.hasOwnProperty(d) ? j != null && d === "onScroll" && D("scroll", e) : j != null && ta(e, d, j, h));
            }
            switch (o) {
              case "input":
                Va(e), db(e, a, !1);
                break;
              case "textarea":
                Va(e), jb(e);
                break;
              case "option":
                a.value != null && e.setAttribute("value", "" + Sa(a.value));
                break;
              case "select":
                e.multiple = !!a.multiple, d = a.value, d != null ? fb(e, !!a.multiple, d, !1) : a.defaultValue != null && fb(
                  e,
                  !!a.multiple,
                  a.defaultValue,
                  !0
                );
                break;
              default:
                typeof c.onClick == "function" && (e.onclick = Bf);
            }
            switch (o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
          }
          a && (i.flags |= 4);
        }
        i.ref !== null && (i.flags |= 512, i.flags |= 2097152);
      }
      return S(i), null;
    case 6:
      if (e && i.stateNode != null) Cj(e, i, e.memoizedProps, a);
      else {
        if (typeof a != "string" && i.stateNode === null) throw Error(p(166));
        if (o = xh(wh.current), xh(uh.current), Gg(i)) {
          if (a = i.stateNode, o = i.memoizedProps, a[Of] = i, (d = a.nodeValue !== o) && (e = xg, e !== null))
            switch (e.tag) {
              case 3:
                Af(a.nodeValue, o, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Af(a.nodeValue, o, (e.mode & 1) !== 0);
            }
          d && (i.flags |= 4);
        } else a = (o.nodeType === 9 ? o : o.ownerDocument).createTextNode(a), a[Of] = i, i.stateNode = a;
      }
      return S(i), null;
    case 13:
      if (E(L$1), a = i.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (I && yg !== null && i.mode & 1 && !(i.flags & 128)) Hg(), Ig(), i.flags |= 98560, d = !1;
        else if (d = Gg(i), a !== null && a.dehydrated !== null) {
          if (e === null) {
            if (!d) throw Error(p(318));
            if (d = i.memoizedState, d = d !== null ? d.dehydrated : null, !d) throw Error(p(317));
            d[Of] = i;
          } else Ig(), !(i.flags & 128) && (i.memoizedState = null), i.flags |= 4;
          S(i), d = !1;
        } else zg !== null && (Fj(zg), zg = null), d = !0;
        if (!d) return i.flags & 65536 ? i : null;
      }
      return i.flags & 128 ? (i.lanes = o, i) : (a = a !== null, a !== (e !== null && e.memoizedState !== null) && a && (i.child.flags |= 8192, i.mode & 1 && (e === null || L$1.current & 1 ? T === 0 && (T = 3) : tj())), i.updateQueue !== null && (i.flags |= 4), S(i), null);
    case 4:
      return zh(), Aj(e, i), e === null && sf(i.stateNode.containerInfo), S(i), null;
    case 10:
      return ah(i.type._context), S(i), null;
    case 17:
      return Zf(i.type) && $f(), S(i), null;
    case 19:
      if (E(L$1), d = i.memoizedState, d === null) return S(i), null;
      if (a = (i.flags & 128) !== 0, h = d.rendering, h === null) if (a) Dj(d, !1);
      else {
        if (T !== 0 || e !== null && e.flags & 128) for (e = i.child; e !== null; ) {
          if (h = Ch(e), h !== null) {
            for (i.flags |= 128, Dj(d, !1), a = h.updateQueue, a !== null && (i.updateQueue = a, i.flags |= 4), i.subtreeFlags = 0, a = o, o = i.child; o !== null; ) d = o, e = a, d.flags &= 14680066, h = d.alternate, h === null ? (d.childLanes = 0, d.lanes = e, d.child = null, d.subtreeFlags = 0, d.memoizedProps = null, d.memoizedState = null, d.updateQueue = null, d.dependencies = null, d.stateNode = null) : (d.childLanes = h.childLanes, d.lanes = h.lanes, d.child = h.child, d.subtreeFlags = 0, d.deletions = null, d.memoizedProps = h.memoizedProps, d.memoizedState = h.memoizedState, d.updateQueue = h.updateQueue, d.type = h.type, e = h.dependencies, d.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), o = o.sibling;
            return G(L$1, L$1.current & 1 | 2), i.child;
          }
          e = e.sibling;
        }
        d.tail !== null && B() > Gj && (i.flags |= 128, a = !0, Dj(d, !1), i.lanes = 4194304);
      }
      else {
        if (!a) if (e = Ch(h), e !== null) {
          if (i.flags |= 128, a = !0, o = e.updateQueue, o !== null && (i.updateQueue = o, i.flags |= 4), Dj(d, !0), d.tail === null && d.tailMode === "hidden" && !h.alternate && !I) return S(i), null;
        } else 2 * B() - d.renderingStartTime > Gj && o !== 1073741824 && (i.flags |= 128, a = !0, Dj(d, !1), i.lanes = 4194304);
        d.isBackwards ? (h.sibling = i.child, i.child = h) : (o = d.last, o !== null ? o.sibling = h : i.child = h, d.last = h);
      }
      return d.tail !== null ? (i = d.tail, d.rendering = i, d.tail = i.sibling, d.renderingStartTime = B(), i.sibling = null, o = L$1.current, G(L$1, a ? o & 1 | 2 : o & 1), i) : (S(i), null);
    case 22:
    case 23:
      return Hj(), a = i.memoizedState !== null, e !== null && e.memoizedState !== null !== a && (i.flags |= 8192), a && i.mode & 1 ? fj & 1073741824 && (S(i), i.subtreeFlags & 6 && (i.flags |= 8192)) : S(i), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(p(156, i.tag));
}
function Ij(e, i) {
  switch (wg(i), i.tag) {
    case 1:
      return Zf(i.type) && $f(), e = i.flags, e & 65536 ? (i.flags = e & -65537 | 128, i) : null;
    case 3:
      return zh(), E(Wf), E(H), Eh(), e = i.flags, e & 65536 && !(e & 128) ? (i.flags = e & -65537 | 128, i) : null;
    case 5:
      return Bh(i), null;
    case 13:
      if (E(L$1), e = i.memoizedState, e !== null && e.dehydrated !== null) {
        if (i.alternate === null) throw Error(p(340));
        Ig();
      }
      return e = i.flags, e & 65536 ? (i.flags = e & -65537 | 128, i) : null;
    case 19:
      return E(L$1), null;
    case 4:
      return zh(), null;
    case 10:
      return ah(i.type._context), null;
    case 22:
    case 23:
      return Hj(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Jj = !1, U = !1, Kj = typeof WeakSet == "function" ? WeakSet : Set, V = null;
function Lj(e, i) {
  var o = e.ref;
  if (o !== null) if (typeof o == "function") try {
    o(null);
  } catch (a) {
    W(e, i, a);
  }
  else o.current = null;
}
function Mj(e, i, o) {
  try {
    o();
  } catch (a) {
    W(e, i, a);
  }
}
var Nj = !1;
function Oj(e, i) {
  if (Cf = dd, e = Me(), Ne(e)) {
    if ("selectionStart" in e) var o = { start: e.selectionStart, end: e.selectionEnd };
    else e: {
      o = (o = e.ownerDocument) && o.defaultView || window;
      var a = o.getSelection && o.getSelection();
      if (a && a.rangeCount !== 0) {
        o = a.anchorNode;
        var c = a.anchorOffset, d = a.focusNode;
        a = a.focusOffset;
        try {
          o.nodeType, d.nodeType;
        } catch {
          o = null;
          break e;
        }
        var h = 0, g = -1, j = -1, $ = 0, en = 0, tn = e, nn = null;
        n: for (; ; ) {
          for (var sn; tn !== o || c !== 0 && tn.nodeType !== 3 || (g = h + c), tn !== d || a !== 0 && tn.nodeType !== 3 || (j = h + a), tn.nodeType === 3 && (h += tn.nodeValue.length), (sn = tn.firstChild) !== null; )
            nn = tn, tn = sn;
          for (; ; ) {
            if (tn === e) break n;
            if (nn === o && ++$ === c && (g = h), nn === d && ++en === a && (j = h), (sn = tn.nextSibling) !== null) break;
            tn = nn, nn = tn.parentNode;
          }
          tn = sn;
        }
        o = g === -1 || j === -1 ? null : { start: g, end: j };
      } else o = null;
    }
    o = o || { start: 0, end: 0 };
  } else o = null;
  for (Df = { focusedElem: e, selectionRange: o }, dd = !1, V = i; V !== null; ) if (i = V, e = i.child, (i.subtreeFlags & 1028) !== 0 && e !== null) e.return = i, V = e;
  else for (; V !== null; ) {
    i = V;
    try {
      var an = i.alternate;
      if (i.flags & 1024) switch (i.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (an !== null) {
            var un = an.memoizedProps, kn = an.memoizedState, b = i.stateNode, _ = b.getSnapshotBeforeUpdate(i.elementType === i.type ? un : Ci(i.type, un), kn);
            b.__reactInternalSnapshotBeforeUpdate = _;
          }
          break;
        case 3:
          var _e = i.stateNode.containerInfo;
          _e.nodeType === 1 ? _e.textContent = "" : _e.nodeType === 9 && _e.documentElement && _e.removeChild(_e.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(p(163));
      }
    } catch (ln) {
      W(i, i.return, ln);
    }
    if (e = i.sibling, e !== null) {
      e.return = i.return, V = e;
      break;
    }
    V = i.return;
  }
  return an = Nj, Nj = !1, an;
        }
