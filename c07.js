function Pj(e, i, o) {
  var a = i.updateQueue;
  if (a = a !== null ? a.lastEffect : null, a !== null) {
    var c = a = a.next;
    do {
      if ((c.tag & e) === e) {
        var d = c.destroy;
        c.destroy = void 0, d !== void 0 && Mj(i, o, d);
      }
      c = c.next;
    } while (c !== a);
  }
}
function Qj(e, i) {
  if (i = i.updateQueue, i = i !== null ? i.lastEffect : null, i !== null) {
    var o = i = i.next;
    do {
      if ((o.tag & e) === e) {
        var a = o.create;
        o.destroy = a();
      }
      o = o.next;
    } while (o !== i);
  }
}
function Rj(e) {
  var i = e.ref;
  if (i !== null) {
    var o = e.stateNode;
    switch (e.tag) {
      case 5:
        e = o;
        break;
      default:
        e = o;
    }
    typeof i == "function" ? i(e) : i.current = e;
  }
}
function Sj(e) {
  var i = e.alternate;
  i !== null && (e.alternate = null, Sj(i)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (i = e.stateNode, i !== null && (delete i[Of], delete i[Pf], delete i[of], delete i[Qf], delete i[Rf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
}
function Tj(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Uj(e) {
  e: for (; ; ) {
    for (; e.sibling === null; ) {
      if (e.return === null || Tj(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      e.child.return = e, e = e.child;
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Vj(e, i, o) {
  var a = e.tag;
  if (a === 5 || a === 6) e = e.stateNode, i ? o.nodeType === 8 ? o.parentNode.insertBefore(e, i) : o.insertBefore(e, i) : (o.nodeType === 8 ? (i = o.parentNode, i.insertBefore(e, o)) : (i = o, i.appendChild(e)), o = o._reactRootContainer, o != null || i.onclick !== null || (i.onclick = Bf));
  else if (a !== 4 && (e = e.child, e !== null)) for (Vj(e, i, o), e = e.sibling; e !== null; ) Vj(e, i, o), e = e.sibling;
}
function Wj(e, i, o) {
  var a = e.tag;
  if (a === 5 || a === 6) e = e.stateNode, i ? o.insertBefore(e, i) : o.appendChild(e);
  else if (a !== 4 && (e = e.child, e !== null)) for (Wj(e, i, o), e = e.sibling; e !== null; ) Wj(e, i, o), e = e.sibling;
}
var X = null, Xj = !1;
function Yj(e, i, o) {
  for (o = o.child; o !== null; ) Zj(e, i, o), o = o.sibling;
}
function Zj(e, i, o) {
  if (lc && typeof lc.onCommitFiberUnmount == "function") try {
    lc.onCommitFiberUnmount(kc, o);
  } catch {
  }
  switch (o.tag) {
    case 5:
      U || Lj(o, i);
    case 6:
      var a = X, c = Xj;
      X = null, Yj(e, i, o), X = a, Xj = c, X !== null && (Xj ? (e = X, o = o.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(o) : e.removeChild(o)) : X.removeChild(o.stateNode));
      break;
    case 18:
      X !== null && (Xj ? (e = X, o = o.stateNode, e.nodeType === 8 ? Kf(e.parentNode, o) : e.nodeType === 1 && Kf(e, o), bd(e)) : Kf(X, o.stateNode));
      break;
    case 4:
      a = X, c = Xj, X = o.stateNode.containerInfo, Xj = !0, Yj(e, i, o), X = a, Xj = c;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!U && (a = o.updateQueue, a !== null && (a = a.lastEffect, a !== null))) {
        c = a = a.next;
        do {
          var d = c, h = d.destroy;
          d = d.tag, h !== void 0 && (d & 2 || d & 4) && Mj(o, i, h), c = c.next;
        } while (c !== a);
      }
      Yj(e, i, o);
      break;
    case 1:
      if (!U && (Lj(o, i), a = o.stateNode, typeof a.componentWillUnmount == "function")) try {
        a.props = o.memoizedProps, a.state = o.memoizedState, a.componentWillUnmount();
      } catch (g) {
        W(o, i, g);
      }
      Yj(e, i, o);
      break;
    case 21:
      Yj(e, i, o);
      break;
    case 22:
      o.mode & 1 ? (U = (a = U) || o.memoizedState !== null, Yj(e, i, o), U = a) : Yj(e, i, o);
      break;
    default:
      Yj(e, i, o);
  }
}
function ak(e) {
  var i = e.updateQueue;
  if (i !== null) {
    e.updateQueue = null;
    var o = e.stateNode;
    o === null && (o = e.stateNode = new Kj()), i.forEach(function(a) {
      var c = bk.bind(null, e, a);
      o.has(a) || (o.add(a), a.then(c, c));
    });
  }
}
function ck(e, i) {
  var o = i.deletions;
  if (o !== null) for (var a = 0; a < o.length; a++) {
    var c = o[a];
    try {
      var d = e, h = i, g = h;
      e: for (; g !== null; ) {
        switch (g.tag) {
          case 5:
            X = g.stateNode, Xj = !1;
            break e;
          case 3:
            X = g.stateNode.containerInfo, Xj = !0;
            break e;
          case 4:
            X = g.stateNode.containerInfo, Xj = !0;
            break e;
        }
        g = g.return;
      }
      if (X === null) throw Error(p(160));
      Zj(d, h, c), X = null, Xj = !1;
      var j = c.alternate;
      j !== null && (j.return = null), c.return = null;
    } catch ($) {
      W(c, i, $);
    }
  }
  if (i.subtreeFlags & 12854) for (i = i.child; i !== null; ) dk(i, e), i = i.sibling;
}
function dk(e, i) {
  var o = e.alternate, a = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if (ck(i, e), ek(e), a & 4) {
        try {
          Pj(3, e, e.return), Qj(3, e);
        } catch (un) {
          W(e, e.return, un);
        }
        try {
          Pj(5, e, e.return);
        } catch (un) {
          W(e, e.return, un);
        }
      }
      break;
    case 1:
      ck(i, e), ek(e), a & 512 && o !== null && Lj(o, o.return);
      break;
    case 5:
      if (ck(i, e), ek(e), a & 512 && o !== null && Lj(o, o.return), e.flags & 32) {
        var c = e.stateNode;
        try {
          ob(c, "");
        } catch (un) {
          W(e, e.return, un);
        }
      }
      if (a & 4 && (c = e.stateNode, c != null)) {
        var d = e.memoizedProps, h = o !== null ? o.memoizedProps : d, g = e.type, j = e.updateQueue;
        if (e.updateQueue = null, j !== null) try {
          g === "input" && d.type === "radio" && d.name != null && ab(c, d), vb(g, h);
          var $ = vb(g, d);
          for (h = 0; h < j.length; h += 2) {
            var en = j[h], tn = j[h + 1];
            en === "style" ? sb(c, tn) : en === "dangerouslySetInnerHTML" ? nb(c, tn) : en === "children" ? ob(c, tn) : ta(c, en, tn, $);
          }
          switch (g) {
            case "input":
              bb(c, d);
              break;
            case "textarea":
              ib(c, d);
              break;
            case "select":
              var nn = c._wrapperState.wasMultiple;
              c._wrapperState.wasMultiple = !!d.multiple;
              var sn = d.value;
              sn != null ? fb(c, !!d.multiple, sn, !1) : nn !== !!d.multiple && (d.defaultValue != null ? fb(
                c,
                !!d.multiple,
                d.defaultValue,
                !0
              ) : fb(c, !!d.multiple, d.multiple ? [] : "", !1));
          }
          c[Pf] = d;
        } catch (un) {
          W(e, e.return, un);
        }
      }
      break;
    case 6:
      if (ck(i, e), ek(e), a & 4) {
        if (e.stateNode === null) throw Error(p(162));
        c = e.stateNode, d = e.memoizedProps;
        try {
          c.nodeValue = d;
        } catch (un) {
          W(e, e.return, un);
        }
      }
      break;
    case 3:
      if (ck(i, e), ek(e), a & 4 && o !== null && o.memoizedState.isDehydrated) try {
        bd(i.containerInfo);
      } catch (un) {
        W(e, e.return, un);
      }
      break;
    case 4:
      ck(i, e), ek(e);
      break;
    case 13:
      ck(i, e), ek(e), c = e.child, c.flags & 8192 && (d = c.memoizedState !== null, c.stateNode.isHidden = d, !d || c.alternate !== null && c.alternate.memoizedState !== null || (fk = B())), a & 4 && ak(e);
      break;
    case 22:
      if (en = o !== null && o.memoizedState !== null, e.mode & 1 ? (U = ($ = U) || en, ck(i, e), U = $) : ck(i, e), ek(e), a & 8192) {
        if ($ = e.memoizedState !== null, (e.stateNode.isHidden = $) && !en && e.mode & 1) for (V = e, en = e.child; en !== null; ) {
          for (tn = V = en; V !== null; ) {
            switch (nn = V, sn = nn.child, nn.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Pj(4, nn, nn.return);
                break;
              case 1:
                Lj(nn, nn.return);
                var an = nn.stateNode;
                if (typeof an.componentWillUnmount == "function") {
                  a = nn, o = nn.return;
                  try {
                    i = a, an.props = i.memoizedProps, an.state = i.memoizedState, an.componentWillUnmount();
                  } catch (un) {
                    W(a, o, un);
                  }
                }
                break;
              case 5:
                Lj(nn, nn.return);
                break;
              case 22:
                if (nn.memoizedState !== null) {
                  gk(tn);
                  continue;
                }
            }
            sn !== null ? (sn.return = nn, V = sn) : gk(tn);
          }
          en = en.sibling;
        }
        e: for (en = null, tn = e; ; ) {
          if (tn.tag === 5) {
            if (en === null) {
              en = tn;
              try {
                c = tn.stateNode, $ ? (d = c.style, typeof d.setProperty == "function" ? d.setProperty("display", "none", "important") : d.display = "none") : (g = tn.stateNode, j = tn.memoizedProps.style, h = j != null && j.hasOwnProperty("display") ? j.display : null, g.style.display = rb("display", h));
              } catch (un) {
                W(e, e.return, un);
              }
            }
          } else if (tn.tag === 6) {
            if (en === null) try {
              tn.stateNode.nodeValue = $ ? "" : tn.memoizedProps;
            } catch (un) {
              W(e, e.return, un);
            }
          } else if ((tn.tag !== 22 && tn.tag !== 23 || tn.memoizedState === null || tn === e) && tn.child !== null) {
            tn.child.return = tn, tn = tn.child;
            continue;
          }
          if (tn === e) break e;
          for (; tn.sibling === null; ) {
            if (tn.return === null || tn.return === e) break e;
            en === tn && (en = null), tn = tn.return;
          }
          en === tn && (en = null), tn.sibling.return = tn.return, tn = tn.sibling;
        }
      }
      break;
    case 19:
      ck(i, e), ek(e), a & 4 && ak(e);
      break;
    case 21:
      break;
    default:
      ck(
        i,
        e
      ), ek(e);
  }
}
function ek(e) {
  var i = e.flags;
  if (i & 2) {
    try {
      e: {
        for (var o = e.return; o !== null; ) {
          if (Tj(o)) {
            var a = o;
            break e;
          }
          o = o.return;
        }
        throw Error(p(160));
      }
      switch (a.tag) {
        case 5:
          var c = a.stateNode;
          a.flags & 32 && (ob(c, ""), a.flags &= -33);
          var d = Uj(e);
          Wj(e, d, c);
          break;
        case 3:
        case 4:
          var h = a.stateNode.containerInfo, g = Uj(e);
          Vj(e, g, h);
          break;
        default:
          throw Error(p(161));
      }
    } catch (j) {
      W(e, e.return, j);
    }
    e.flags &= -3;
  }
  i & 4096 && (e.flags &= -4097);
}
function hk(e, i, o) {
  V = e, ik(e);
}
function ik(e, i, o) {
  for (var a = (e.mode & 1) !== 0; V !== null; ) {
    var c = V, d = c.child;
    if (c.tag === 22 && a) {
      var h = c.memoizedState !== null || Jj;
      if (!h) {
        var g = c.alternate, j = g !== null && g.memoizedState !== null || U;
        g = Jj;
        var $ = U;
        if (Jj = h, (U = j) && !$) for (V = c; V !== null; ) h = V, j = h.child, h.tag === 22 && h.memoizedState !== null ? jk(c) : j !== null ? (j.return = h, V = j) : jk(c);
        for (; d !== null; ) V = d, ik(d), d = d.sibling;
        V = c, Jj = g, U = $;
      }
      kk(e);
    } else c.subtreeFlags & 8772 && d !== null ? (d.return = c, V = d) : kk(e);
  }
}
function kk(e) {
  for (; V !== null; ) {
    var i = V;
    if (i.flags & 8772) {
      var o = i.alternate;
      try {
        if (i.flags & 8772) switch (i.tag) {
          case 0:
          case 11:
          case 15:
            U || Qj(5, i);
            break;
          case 1:
            var a = i.stateNode;
            if (i.flags & 4 && !U) if (o === null) a.componentDidMount();
            else {
              var c = i.elementType === i.type ? o.memoizedProps : Ci(i.type, o.memoizedProps);
              a.componentDidUpdate(c, o.memoizedState, a.__reactInternalSnapshotBeforeUpdate);
            }
            var d = i.updateQueue;
            d !== null && sh(i, d, a);
            break;
          case 3:
            var h = i.updateQueue;
            if (h !== null) {
              if (o = null, i.child !== null) switch (i.child.tag) {
                case 5:
                  o = i.child.stateNode;
                  break;
                case 1:
                  o = i.child.stateNode;
              }
              sh(i, h, o);
            }
            break;
          case 5:
            var g = i.stateNode;
            if (o === null && i.flags & 4) {
              o = g;
              var j = i.memoizedProps;
              switch (i.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  j.autoFocus && o.focus();
                  break;
                case "img":
                  j.src && (o.src = j.src);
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
            if (i.memoizedState === null) {
              var $ = i.alternate;
              if ($ !== null) {
                var en = $.memoizedState;
                if (en !== null) {
                  var tn = en.dehydrated;
                  tn !== null && bd(tn);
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
            throw Error(p(163));
        }
        U || i.flags & 512 && Rj(i);
      } catch (nn) {
        W(i, i.return, nn);
      }
    }
    if (i === e) {
      V = null;
      break;
    }
    if (o = i.sibling, o !== null) {
      o.return = i.return, V = o;
      break;
    }
    V = i.return;
  }
}
function gk(e) {
  for (; V !== null; ) {
    var i = V;
    if (i === e) {
      V = null;
      break;
    }
    var o = i.sibling;
    if (o !== null) {
      o.return = i.return, V = o;
      break;
    }
    V = i.return;
  }
}
function jk(e) {
  for (; V !== null; ) {
    var i = V;
    try {
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          var o = i.return;
          try {
            Qj(4, i);
          } catch (j) {
            W(i, o, j);
          }
          break;
        case 1:
          var a = i.stateNode;
          if (typeof a.componentDidMount == "function") {
            var c = i.return;
            try {
              a.componentDidMount();
            } catch (j) {
              W(i, c, j);
            }
          }
          var d = i.return;
          try {
            Rj(i);
          } catch (j) {
            W(i, d, j);
          }
          break;
        case 5:
          var h = i.return;
          try {
            Rj(i);
          } catch (j) {
            W(i, h, j);
          }
      }
    } catch (j) {
      W(i, i.return, j);
    }
    if (i === e) {
      V = null;
      break;
    }
    var g = i.sibling;
    if (g !== null) {
      g.return = i.return, V = g;
      break;
    }
    V = i.return;
  }
}
var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = 1 / 0, uk = null, Oi = !1, Pi = null, Ri = null, vk = !1, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
function R() {
  return K & 6 ? B() : Ak !== -1 ? Ak : Ak = B();
}
function yi(e) {
  return e.mode & 1 ? K & 2 && Z !== 0 ? Z & -Z : Kg.transition !== null ? (Bk === 0 && (Bk = yc()), Bk) : (e = C, e !== 0 || (e = window.event, e = e === void 0 ? 16 : jd(e.type)), e) : 1;
}
function gi(e, i, o, a) {
  if (50 < yk) throw yk = 0, zk = null, Error(p(185));
  Ac(e, o, a), (!(K & 2) || e !== Q) && (e === Q && (!(K & 2) && (qk |= o), T === 4 && Ck(e, Z)), Dk(e, a), o === 1 && K === 0 && !(i.mode & 1) && (Gj = B() + 500, fg && jg()));
}
function Dk(e, i) {
  var o = e.callbackNode;
  wc(e, i);
  var a = uc(e, e === Q ? Z : 0);
  if (a === 0) o !== null && bc(o), e.callbackNode = null, e.callbackPriority = 0;
  else if (i = a & -a, e.callbackPriority !== i) {
    if (o != null && bc(o), i === 1) e.tag === 0 ? ig(Ek.bind(null, e)) : hg(Ek.bind(null, e)), Jf(function() {
      !(K & 6) && jg();
    }), o = null;
    else {
      switch (Dc(a)) {
        case 1:
          o = fc;
          break;
        case 4:
          o = gc;
          break;
        case 16:
          o = hc;
          break;
        case 536870912:
          o = jc;
          break;
        default:
          o = hc;
      }
      o = Fk(o, Gk.bind(null, e));
    }
    e.callbackPriority = i, e.callbackNode = o;
  }
}
function Gk(e, i) {
  if (Ak = -1, Bk = 0, K & 6) throw Error(p(327));
  var o = e.callbackNode;
  if (Hk() && e.callbackNode !== o) return null;
  var a = uc(e, e === Q ? Z : 0);
  if (a === 0) return null;
  if (a & 30 || a & e.expiredLanes || i) i = Ik(e, a);
  else {
    i = a;
    var c = K;
    K |= 2;
    var d = Jk();
    (Q !== e || Z !== i) && (uk = null, Gj = B() + 500, Kk(e, i));
    do
      try {
        Lk();
        break;
      } catch (g) {
        Mk(e, g);
      }
    while (!0);
    $g(), mk.current = d, K = c, Y !== null ? i = 0 : (Q = null, Z = 0, i = T);
  }
  if (i !== 0) {
    if (i === 2 && (c = xc(e), c !== 0 && (a = c, i = Nk(e, c))), i === 1) throw o = pk, Kk(e, 0), Ck(e, a), Dk(e, B()), o;
    if (i === 6) Ck(e, a);
    else {
      if (c = e.current.alternate, !(a & 30) && !Ok(c) && (i = Ik(e, a), i === 2 && (d = xc(e), d !== 0 && (a = d, i = Nk(e, d))), i === 1)) throw o = pk, Kk(e, 0), Ck(e, a), Dk(e, B()), o;
      switch (e.finishedWork = c, e.finishedLanes = a, i) {
        case 0:
        case 1:
          throw Error(p(345));
        case 2:
          Pk(e, tk, uk);
          break;
        case 3:
          if (Ck(e, a), (a & 130023424) === a && (i = fk + 500 - B(), 10 < i)) {
            if (uc(e, 0) !== 0) break;
            if (c = e.suspendedLanes, (c & a) !== a) {
              R(), e.pingedLanes |= e.suspendedLanes & c;
              break;
            }
            e.timeoutHandle = Ff(Pk.bind(null, e, tk, uk), i);
            break;
          }
          Pk(e, tk, uk);
          break;
        case 4:
          if (Ck(e, a), (a & 4194240) === a) break;
          for (i = e.eventTimes, c = -1; 0 < a; ) {
            var h = 31 - oc(a);
            d = 1 << h, h = i[h], h > c && (c = h), a &= ~d;
          }
          if (a = c, a = B() - a, a = (120 > a ? 120 : 480 > a ? 480 : 1080 > a ? 1080 : 1920 > a ? 1920 : 3e3 > a ? 3e3 : 4320 > a ? 4320 : 1960 * lk(a / 1960)) - a, 10 < a) {
            e.timeoutHandle = Ff(Pk.bind(null, e, tk, uk), a);
            break;
          }
          Pk(e, tk, uk);
          break;
        case 5:
          Pk(e, tk, uk);
          break;
        default:
          throw Error(p(329));
      }
    }
  }
  return Dk(e, B()), e.callbackNode === o ? Gk.bind(null, e) : null;
}
function Nk(e, i) {
  var o = sk;
  return e.current.memoizedState.isDehydrated && (Kk(e, i).flags |= 256), e = Ik(e, i), e !== 2 && (i = tk, tk = o, i !== null && Fj(i)), e;
}
function Fj(e) {
  tk === null ? tk = e : tk.push.apply(tk, e);
}
function Ok(e) {
  for (var i = e; ; ) {
    if (i.flags & 16384) {
      var o = i.updateQueue;
      if (o !== null && (o = o.stores, o !== null)) for (var a = 0; a < o.length; a++) {
        var c = o[a], d = c.getSnapshot;
        c = c.value;
        try {
          if (!He(d(), c)) return !1;
        } catch {
          return !1;
        }
      }
    }
    if (o = i.child, i.subtreeFlags & 16384 && o !== null) o.return = i, i = o;
    else {
      if (i === e) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === e) return !0;
        i = i.return;
      }
      i.sibling.return = i.return, i = i.sibling;
    }
  }
  return !0;
}
function Ck(e, i) {
  for (i &= ~rk, i &= ~qk, e.suspendedLanes |= i, e.pingedLanes &= ~i, e = e.expirationTimes; 0 < i; ) {
    var o = 31 - oc(i), a = 1 << o;
    e[o] = -1, i &= ~a;
  }
}
function Ek(e) {
  if (K & 6) throw Error(p(327));
  Hk();
  var i = uc(e, 0);
  if (!(i & 1)) return Dk(e, B()), null;
  var o = Ik(e, i);
  if (e.tag !== 0 && o === 2) {
    var a = xc(e);
    a !== 0 && (i = a, o = Nk(e, a));
  }
  if (o === 1) throw o = pk, Kk(e, 0), Ck(e, i), Dk(e, B()), o;
  if (o === 6) throw Error(p(345));
  return e.finishedWork = e.current.alternate, e.finishedLanes = i, Pk(e, tk, uk), Dk(e, B()), null;
}
function Qk(e, i) {
  var o = K;
  K |= 1;
  try {
    return e(i);
  } finally {
    K = o, K === 0 && (Gj = B() + 500, fg && jg());
  }
}
function Rk(e) {
  wk !== null && wk.tag === 0 && !(K & 6) && Hk();
  var i = K;
  K |= 1;
  var o = ok.transition, a = C;
  try {
    if (ok.transition = null, C = 1, e) return e();
  } finally {
    C = a, ok.transition = o, K = i, !(K & 6) && jg();
  }
}
function Hj() {
  fj = ej.current, E(ej);
}
function Kk(e, i) {
  e.finishedWork = null, e.finishedLanes = 0;
  var o = e.timeoutHandle;
  if (o !== -1 && (e.timeoutHandle = -1, Gf(o)), Y !== null) for (o = Y.return; o !== null; ) {
    var a = o;
    switch (wg(a), a.tag) {
      case 1:
        a = a.type.childContextTypes, a != null && $f();
        break;
      case 3:
        zh(), E(Wf), E(H), Eh();
        break;
      case 5:
        Bh(a);
        break;
      case 4:
        zh();
        break;
      case 13:
        E(L$1);
        break;
      case 19:
        E(L$1);
        break;
      case 10:
        ah(a.type._context);
        break;
      case 22:
      case 23:
        Hj();
    }
    o = o.return;
  }
  if (Q = e, Y = e = Pg(e.current, null), Z = fj = i, T = 0, pk = null, rk = qk = rh = 0, tk = sk = null, fh !== null) {
    for (i = 0; i < fh.length; i++) if (o = fh[i], a = o.interleaved, a !== null) {
      o.interleaved = null;
      var c = a.next, d = o.pending;
      if (d !== null) {
        var h = d.next;
        d.next = c, a.next = h;
      }
      o.pending = a;
    }
    fh = null;
  }
  return e;
}
function Mk(e, i) {
  do {
    var o = Y;
    try {
      if ($g(), Fh.current = Rh, Ih) {
        for (var a = M.memoizedState; a !== null; ) {
          var c = a.queue;
          c !== null && (c.pending = null), a = a.next;
        }
        Ih = !1;
      }
      if (Hh = 0, O = N = M = null, Jh = !1, Kh = 0, nk.current = null, o === null || o.return === null) {
        T = 1, pk = i, Y = null;
        break;
      }
      e: {
        var d = e, h = o.return, g = o, j = i;
        if (i = Z, g.flags |= 32768, j !== null && typeof j == "object" && typeof j.then == "function") {
          var $ = j, en = g, tn = en.tag;
          if (!(en.mode & 1) && (tn === 0 || tn === 11 || tn === 15)) {
            var nn = en.alternate;
            nn ? (en.updateQueue = nn.updateQueue, en.memoizedState = nn.memoizedState, en.lanes = nn.lanes) : (en.updateQueue = null, en.memoizedState = null);
          }
          var sn = Ui(h);
          if (sn !== null) {
            sn.flags &= -257, Vi(sn, h, g, d, i), sn.mode & 1 && Si(d, $, i), i = sn, j = $;
            var an = i.updateQueue;
            if (an === null) {
              var un = /* @__PURE__ */ new Set();
              un.add(j), i.updateQueue = un;
            } else an.add(j);
            break e;
          } else {
            if (!(i & 1)) {
              Si(d, $, i), tj();
              break e;
            }
            j = Error(p(426));
          }
        } else if (I && g.mode & 1) {
          var kn = Ui(h);
          if (kn !== null) {
            !(kn.flags & 65536) && (kn.flags |= 256), Vi(kn, h, g, d, i), Jg(Ji(j, g));
            break e;
          }
        }
        d = j = Ji(j, g), T !== 4 && (T = 2), sk === null ? sk = [d] : sk.push(d), d = h;
        do {
          switch (d.tag) {
            case 3:
              d.flags |= 65536, i &= -i, d.lanes |= i;
              var b = Ni(d, j, i);
              ph(d, b);
              break e;
            case 1:
              g = j;
              var _ = d.type, _e = d.stateNode;
              if (!(d.flags & 128) && (typeof _.getDerivedStateFromError == "function" || _e !== null && typeof _e.componentDidCatch == "function" && (Ri === null || !Ri.has(_e)))) {
                d.flags |= 65536, i &= -i, d.lanes |= i;
                var ln = Qi(d, g, i);
                ph(d, ln);
                break e;
              }
          }
          d = d.return;
        } while (d !== null);
      }
      Sk(o);
    } catch (cn) {
      i = cn, Y === o && o !== null && (Y = o = o.return);
      continue;
    }
    break;
  } while (!0);
                    }
