var Ht={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},sd=["Webkit","ms","Moz","O"];
Object.keys(Ht).forEach(function(e){sd.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Ht[n]=Ht[e]})});
function $s(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Ht.hasOwnProperty(e)&&Ht[e]?(""+n).trim():n+"px"}
function Bs(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,l=$s(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,l):e[t]=l}}
var ud=G({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});
function Si(e,n){if(n){if(ud[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(x(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(x(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(x(61))}if(n.style!=null&&typeof n.style!="object")throw Error(x(62))}}
function Ni(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}
var ji=null;
function va(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}
var Ai=null,pt=null,ht=null;
function ho(e){if(e=vr(e)){if(typeof Ai!="function")throw Error(x(280));var n=e.stateNode;n&&(n=Pl(n),Ai(e.stateNode,e.type,n))}}
function Hs(e){pt?ht?ht.push(e):ht=[e]:pt=e}
function Us(){if(pt){var e=pt,n=ht;if(ht=pt=null,ho(e),n)for(e=0;e<n.length;e++)ho(n[e])}}
function Vs(e,n){return e(n)}
function bs(){}
var Vl=!1;
function Qs(e,n,t){if(Vl)return e(n,t);Vl=!0;try{return Vs(e,n,t)}finally{Vl=!1,(pt!==null||ht!==null)&&(bs(),Us())}}
function qt(e,n){var t=e.stateNode;if(t===null)return null;var r=Pl(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(x(231,n,typeof t));return t}
var Ci=!1;
if(en)try{var Lt={};Object.defineProperty(Lt,"passive",{get:function(){Ci=!0}}),window.addEventListener("test",Lt,Lt),window.removeEventListener("test",Lt,Lt)}catch{Ci=!1}
function cd(e,n,t,r,l,i,a,s,u){var d=Array.prototype.slice.call(arguments,3);try{n.apply(t,d)}catch(m){this.onError(m)}}
var Ut=!1,Jr=null,qr=!1,Pi=null,dd={onError:function(e){Ut=!0,Jr=e}};
function fd(e,n,t,r,l,i,a,s,u){Ut=!1,Jr=null,cd.apply(dd,arguments)}
function pd(e,n,t,r,l,i,a,s,u){if(fd.apply(this,arguments),Ut){if(Ut){var d=Jr;Ut=!1,Jr=null}else throw Error(x(198));qr||(qr=!0,Pi=d)}}
function Qn(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}
function Gs(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}
function mo(e){if(Qn(e)!==e)throw Error(x(188))}
function hd(e){var n=e.alternate;if(!n){if(n=Qn(e),n===null)throw Error(x(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===t)return mo(l),e;if(i===r)return mo(l),n;i=i.sibling}throw Error(x(188))}if(t.return!==r.return)t=l,r=i;else{for(var a=!1,s=l.child;s;){if(s===t){a=!0,t=l,r=i;break}if(s===r){a=!0,r=l,t=i;break}s=s.sibling}if(!a){for(s=i.child;s;){if(s===t){a=!0,t=i,r=l;break}if(s===r){a=!0,r=i,t=l;break}s=s.sibling}if(!a)throw Error(x(189))}}if(t.alternate!==r)throw Error(x(190))}if(t.tag!==3)throw Error(x(188));return t.stateNode.current===t?e:n}
function Ks(e){return e=hd(e),e!==null?Ys(e):null}
function Ys(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Ys(e);if(n!==null)return n;e=e.sibling}return null}
var Xs=Ce.unstable_scheduleCallback,go=Ce.unstable_cancelCallback,md=Ce.unstable_shouldYield,gd=Ce.unstable_requestPaint,J=Ce.unstable_now,vd=Ce.unstable_getCurrentPriorityLevel,ya=Ce.unstable_ImmediatePriority,Zs=Ce.unstable_UserBlockingPriority,el=Ce.unstable_NormalPriority,yd=Ce.unstable_LowPriority,Js=Ce.unstable_IdlePriority,Nl=null,Qe=null;
function wd(e){if(Qe&&typeof Qe.onCommitFiberRoot=="function")try{Qe.onCommitFiberRoot(Nl,e,void 0,(e.current.flags&128)===128)}catch{}}
var $e=Math.clz32?Math.clz32:Ed,kd=Math.log,xd=Math.LN2;
function Ed(e){return e>>>=0,e===0?32:31-(kd(e)/xd|0)|0}
var jr=64,Ar=4194304;
function $t(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}
function nl(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,a=t&268435455;if(a!==0){var s=a&~l;s!==0?r=$t(s):(i&=a,i!==0&&(r=$t(i)))}else a=t&~l,a!==0?r=$t(a):i!==0&&(r=$t(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&l)&&(l=r&-r,i=n&-n,l>=i||l===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-$e(n),l=1<<t,r|=e[t],n&=~l;return r}
function Sd(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}
function Nd(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var a=31-$e(i),s=1<<a,u=l[a];u===-1?(!(s&t)||s&r)&&(l[a]=Sd(s,n)):u<=n&&(e.expiredLanes|=s),i&=~s}}
function Ti(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}
function qs(){var e=jr;return jr<<=1,!(jr&4194240)&&(jr=64),e}
function bl(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}
function mr(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-$e(n),e[n]=t}
function jd(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-$e(t),i=1<<l;n[l]=0,r[l]=-1,e[l]=-1,t&=~i}}
function wa(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-$e(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}
var W=0;
function eu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}
var nu,ka,tu,ru,lu,Li=!1,Cr=[],gn=null,vn=null,yn=null,er=new Map,nr=new Map,fn=[],Ad="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function vo(e,n){switch(e){case"focusin":case"focusout":gn=null;break;case"dragenter":case"dragleave":vn=null;break;case"mouseover":case"mouseout":yn=null;break;case"pointerover":case"pointerout":er.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nr.delete(n.pointerId)}}
function _t(e,n,t,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},n!==null&&(n=vr(n),n!==null&&ka(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}
function Cd(e,n,t,r,l){switch(n){case"focusin":return gn=_t(gn,e,n,t,r,l),!0;case"dragenter":return vn=_t(vn,e,n,t,r,l),!0;case"mouseover":return yn=_t(yn,e,n,t,r,l),!0;case"pointerover":var i=l.pointerId;return er.set(i,_t(er.get(i)||null,e,n,t,r,l)),!0;case"gotpointercapture":return i=l.pointerId,nr.set(i,_t(nr.get(i)||null,e,n,t,r,l)),!0}return!1}
function iu(e){var n=Dn(e.target);if(n!==null){var t=Qn(n);if(t!==null){if(n=t.tag,n===13){if(n=Gs(t),n!==null){e.blockedOn=n,lu(e.priority,function(){tu(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}
function $r(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=_i(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);ji=r,t.target.dispatchEvent(r),ji=null}else return n=vr(t),n!==null&&ka(n),e.blockedOn=t,!1;n.shift()}return!0}
function yo(e,n,t){$r(e)&&t.delete(n)}
function Pd(){Li=!1,gn!==null&&$r(gn)&&(gn=null),vn!==null&&$r(vn)&&(vn=null),yn!==null&&$r(yn)&&(yn=null),er.forEach(yo),nr.forEach(yo)}
function Mt(e,n){e.blockedOn===n&&(e.blockedOn=null,Li||(Li=!0,Ce.unstable_scheduleCallback(Ce.unstable_NormalPriority,Pd)))}
function tr(e){function n(l){return Mt(l,e)}if(0<Cr.length){Mt(Cr[0],e);for(var t=1;t<Cr.length;t++){var r=Cr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(gn!==null&&Mt(gn,e),vn!==null&&Mt(vn,e),yn!==null&&Mt(yn,e),er.forEach(n),nr.forEach(n),t=0;t<fn.length;t++)r=fn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<fn.length&&(t=fn[0],t.blockedOn===null);)iu(t),t.blockedOn===null&&fn.shift()}
var mt=ln.ReactCurrentBatchConfig,tl=!0;
function Td(e,n,t,r){var l=W,i=mt.transition;mt.transition=null;try{W=1,xa(e,n,t,r)}finally{W=l,mt.transition=i}}
function Ld(e,n,t,r){var l=W,i=mt.transition;mt.transition=null;try{W=4,xa(e,n,t,r)}finally{W=l,mt.transition=i}}
function xa(e,n,t,r){if(tl){var l=_i(e,n,t,r);if(l===null)ni(e,n,r,rl,t),vo(e,r);else if(Cd(l,e,n,t,r))r.stopPropagation();else if(vo(e,r),n&4&&-1<Ad.indexOf(e)){for(;l!==null;){var i=vr(l);if(i!==null&&nu(i),i=_i(e,n,t,r),i===null&&ni(e,n,r,rl,t),i===l)break;l=i}l!==null&&r.stopPropagation()}else ni(e,n,r,null,t)}}
var rl=null;
function _i(e,n,t,r){if(rl=null,e=va(r),e=Dn(e),e!==null)if(n=Qn(e),n===null)e=null;else if(t=n.tag,t===13){if(e=Gs(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return rl=e,null}
function au(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(vd()){case ya:return 1;case Zs:return 4;case el:case yd:return 16;case Js:return 536870912;default:return 16}default:return 16}}
var hn=null,Ea=null,Br=null;
function ou(){if(Br)return Br;var e,n=Ea,t=n.length,r,l="value"in hn?hn.value:hn.textContent,i=l.length;for(e=0;e<t&&n[e]===l[e];e++);var a=t-e;for(r=1;r<=a&&n[t-r]===l[i-r];r++);return Br=l.slice(e,1<r?1-r:void 0)}
function Hr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}
function Pr(){return!0}
function wo(){return!1}
function Te(e){function n(t,r,l,i,a){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=a,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Pr:wo,this.isPropagationStopped=wo,this}return G(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Pr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Pr)},persist:function(){},isPersistent:Pr}),n}
var At={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Sa=Te(At),gr=G({},At,{view:0,detail:0}),_d=Te(gr),Ql,Gl,Dt,jl=G({},gr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Na,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Dt&&(Dt&&e.type==="mousemove"?(Ql=e.screenX-Dt.screenX,Gl=e.screenY-Dt.screenY):Gl=Ql=0,Dt=e),Ql)},movementY:function(e){return"movementY"in e?e.movementY:Gl}}),ko=Te(jl),Md=G({},jl,{dataTransfer:0}),Dd=Te(Md),zd=G({},gr,{relatedTarget:0}),Kl=Te(zd),Id=G({},At,{animationName:0,elapsedTime:0,pseudoElement:0}),Rd=Te(Id),Od=G({},At,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Fd=Te(Od),Wd=G({},At,{data:0}),xo=Te(Wd),$d={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};
function Ud(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Hd[e])?!!n[e]:!1}
function Na(){return Ud}
var Vd=G({},gr,{key:function(e){if(e.key){var n=$d[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Hr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Na,charCode:function(e){return e.type==="keypress"?Hr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Hr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),bd=Te(Vd),Qd=G({},jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Eo=Te(Qd),Gd=G({},gr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Na}),Kd=Te(Gd),Yd=G({},At,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xd=Te(Yd),Zd=G({},jl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Jd=Te(Zd),qd=[9,13,27,32],ja=en&&"CompositionEvent"in window,Vt=null;
en&&"documentMode"in document&&(Vt=document.documentMode);
var ef=en&&"TextEvent"in window&&!Vt,su=en&&(!ja||Vt&&8<Vt&&11>=Vt),So=" ",No=!1;
function uu(e,n){switch(e){case"keyup":return qd.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}
function cu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}
var nt=!1;
function nf(e,n){switch(e){case"compositionend":return cu(n);case"keypress":return n.which!==32?null:(No=!0,So);case"textInput":return e=n.data,e===So&&No?null:e;default:return null}}
function tf(e,n){if(nt)return e==="compositionend"||!ja&&uu(e,n)?(e=ou(),Br=Ea=hn=null,nt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return su&&n.locale!=="ko"?null:n.data;default:return null}}
var rf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};
function jo(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!rf[e.type]:n==="textarea"}
function du(e,n,t,r){Hs(r),n=ll(n,"onChange"),0<n.length&&(t=new Sa("onChange","change",null,t,r),e.push({event:t,listeners:n}))}
var bt=null,rr=null;
function lf(e){Eu(e,0)}
function Al(e){var n=lt(e);if(Is(n))return e}
function af(e,n){if(e==="change")return n}
var fu=!1;
if(en){var Yl;if(en){var Xl="oninput"in document;if(!Xl){var Ao=document.createElement("div");Ao.setAttribute("oninput","return;"),Xl=typeof Ao.oninput=="function"}Yl=Xl}else Yl=!1;fu=Yl&&(!document.documentMode||9<document.documentMode)}
function Co(){bt&&(bt.detachEvent("onpropertychange",pu),rr=bt=null)}
function pu(e){if(e.propertyName==="value"&&Al(rr)){var n=[];du(n,rr,e,va(e)),Qs(lf,n)}}
function of(e,n,t){e==="focusin"?(Co(),bt=n,rr=t,bt.attachEvent("onpropertychange",pu)):e==="focusout"&&Co()}
function sf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Al(rr)}
function uf(e,n){if(e==="click")return Al(n)}
function cf(e,n){if(e==="input"||e==="change")return Al(n)}
function df(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}
var He=typeof Object.is=="function"?Object.is:df;
function lr(e,n){if(He(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!pi.call(n,l)||!He(e[l],n[l]))return!1}return!0}
function Po(e){for(;e&&e.firstChild;)e=e.firstChild;return e}
function To(e,n){var t=Po(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Po(t)}}
function hu(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?hu(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}
function mu(){for(var e=window,n=Zr();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Zr(e.document)}return n}
function Aa(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}
function ff(e){var n=mu(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&hu(t.ownerDocument.documentElement,t)){if(r!==null&&Aa(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=To(t,i);var a=To(t,r);l&&a&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(a.node,a.offset)):(n.setEnd(a.node,a.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}
var pf=en&&"documentMode"in document&&11>=document.documentMode,tt=null,Mi=null,Qt=null,Di=!1;
function Lo(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Di||tt==null||tt!==Zr(r)||(r=tt,"selectionStart"in r&&Aa(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Qt&&lr(Qt,r)||(Qt=r,r=ll(Mi,"onSelect"),0<r.length&&(n=new Sa("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=tt)))}
function Tr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}
var rt={animationend:Tr("Animation","AnimationEnd"),animationiteration:Tr("Animation","AnimationIteration"),animationstart:Tr("Animation","AnimationStart"),transitionend:Tr("Transition","TransitionEnd")},Zl={},gu={};
en&&(gu=document.createElement("div").style,"AnimationEvent"in window||(delete rt.animationend.animation,delete rt.animationiteration.animation,delete rt.animationstart.animation),"TransitionEvent"in window||delete rt.transitionend.transition);
function Cl(e){if(Zl[e])return Zl[e];if(!rt[e])return e;var n=rt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in gu)return Zl[e]=n[t];return e}
var vu=Cl("animationend"),yu=Cl("animationiteration"),wu=Cl("animationstart"),ku=Cl("transitionend"),xu=new Map,_o="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function An(e,n){xu.set(e,n),bn(n,[e])}
for(var Jl=0;Jl<_o.length;Jl++){var ql=_o[Jl],hf=ql.toLowerCase(),mf=ql[0].toUpperCase()+ql.slice(1);An(hf,"on"+mf)}
An(vu,"onAnimationEnd");
An(yu,"onAnimationIteration");
An(wu,"onAnimationStart");
An("dblclick","onDoubleClick");
An("focusin","onFocus");
An("focusout","onBlur");
An(ku,"onTransitionEnd");
yt("onMouseEnter",["mouseout","mouseover"]);
yt("onMouseLeave",["mouseout","mouseover"]);
yt("onPointerEnter",["pointerout","pointerover"]);
yt("onPointerLeave",["pointerout","pointerover"]);
bn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));
bn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
bn("onBeforeInput",["compositionend","keypress","textInput","paste"]);
bn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));
bn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));
bn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var Bt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gf=new Set("cancel close invalid load scroll toggle".split(" ").concat(Bt));
function Mo(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,pd(r,n,void 0,e),e.currentTarget=null}
function Eu(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var a=r.length-1;0<=a;a--){var s=r[a],u=s.instance,d=s.currentTarget;if(s=s.listener,u!==i&&l.isPropagationStopped())break e;Mo(l,s,d),i=u}else for(a=0;a<r.length;a++){if(s=r[a],u=s.instance,d=s.currentTarget,s=s.listener,u!==i&&l.isPropagationStopped())break e;Mo(l,s,d),i=u}}}if(qr)throw e=Pi,qr=!1,Pi=null,e}
function H(e,n){var t=n[Fi];t===void 0&&(t=n[Fi]=new Set);var r=e+"__bubble";t.has(r)||(Su(n,e,2,!1),t.add(r))}
function ei(e,n,t){var r=0;n&&(r|=4),Su(t,e,r,n)}
var Lr="_reactListening"+Math.random().toString(36).slice(2);
function ir(e){if(!e[Lr]){e[Lr]=!0,Ls.forEach(function(t){t!=="selectionchange"&&(gf.has(t)||ei(t,!1,e),ei(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Lr]||(n[Lr]=!0,ei("selectionchange",!1,n))}}
