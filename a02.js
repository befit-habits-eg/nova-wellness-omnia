var Ht={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ud=["Webkit","ms","Moz","O"];
Object.keys(Ht).forEach(function(e){ud.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),Ht[n]=Ht[e]})});
function $s(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||Ht.hasOwnProperty(e)&&Ht[e]?(""+n).trim():n+"px"}
function Hs(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,l=$s(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,l):e[t]=l}}
var cd=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});
function ji(e,n){if(n){if(cd[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(w(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(w(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(w(61))}if(n.style!=null&&typeof n.style!="object")throw Error(w(62))}}
function Ai(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}
var Ci=null;
function wa(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}
var Pi=null,ht=null,mt=null;
function mo(e){if(e=vr(e)){if(typeof Pi!="function")throw Error(w(280));var n=e.stateNode;n&&(n=Tl(n),Pi(e.stateNode,e.type,n))}}
function Us(e){ht?mt?mt.push(e):mt=[e]:ht=e}
function bs(){if(ht){var e=ht,n=mt;if(mt=ht=null,mo(e),n)for(e=0;e<n.length;e++)mo(n[e])}}
function Vs(e,n){return e(n)}
function Qs(){}
var Vl=!1;
function Gs(e,n,t){if(Vl)return e(n,t);Vl=!0;try{return Vs(e,n,t)}finally{Vl=!1,(ht!==null||mt!==null)&&(Qs(),bs())}}
function qt(e,n){var t=e.stateNode;if(t===null)return null;var r=Tl(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(w(231,n,typeof t));return t}
var Ti=!1;
if(rn)try{var Lt={};Object.defineProperty(Lt,"passive",{get:function(){Ti=!0}}),window.addEventListener("test",Lt,Lt),window.removeEventListener("test",Lt,Lt)}catch{Ti=!1}
function dd(e,n,t,r,l,i,a,s,u){var d=Array.prototype.slice.call(arguments,3);try{n.apply(t,d)}catch(m){this.onError(m)}}
var Ut=!1,Jr=null,qr=!1,Li=null,fd={onError:function(e){Ut=!0,Jr=e}};
function pd(e,n,t,r,l,i,a,s,u){Ut=!1,Jr=null,dd.apply(fd,arguments)}
function hd(e,n,t,r,l,i,a,s,u){if(pd.apply(this,arguments),Ut){if(Ut){var d=Jr;Ut=!1,Jr=null}else throw Error(w(198));qr||(qr=!0,Li=d)}}
function Kn(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}
function Ks(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}
function go(e){if(Kn(e)!==e)throw Error(w(188))}
function md(e){var n=e.alternate;if(!n){if(n=Kn(e),n===null)throw Error(w(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===t)return go(l),e;if(i===r)return go(l),n;i=i.sibling}throw Error(w(188))}if(t.return!==r.return)t=l,r=i;else{for(var a=!1,s=l.child;s;){if(s===t){a=!0,t=l,r=i;break}if(s===r){a=!0,r=l,t=i;break}s=s.sibling}if(!a){for(s=i.child;s;){if(s===t){a=!0,t=i,r=l;break}if(s===r){a=!0,r=i,t=l;break}s=s.sibling}if(!a)throw Error(w(189))}}if(t.alternate!==r)throw Error(w(190))}if(t.tag!==3)throw Error(w(188));return t.stateNode.current===t?e:n}
function Ys(e){return e=md(e),e!==null?Xs(e):null}
function Xs(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=Xs(e);if(n!==null)return n;e=e.sibling}return null}
var Zs=Pe.unstable_scheduleCallback,vo=Pe.unstable_cancelCallback,gd=Pe.unstable_shouldYield,vd=Pe.unstable_requestPaint,ee=Pe.unstable_now,yd=Pe.unstable_getCurrentPriorityLevel,ka=Pe.unstable_ImmediatePriority,Js=Pe.unstable_UserBlockingPriority,el=Pe.unstable_NormalPriority,wd=Pe.unstable_LowPriority,qs=Pe.unstable_IdlePriority,jl=null,Ye=null;
function kd(e){if(Ye&&typeof Ye.onCommitFiberRoot=="function")try{Ye.onCommitFiberRoot(jl,e,void 0,(e.current.flags&128)===128)}catch{}}
var $e=Math.clz32?Math.clz32:Sd,xd=Math.log,Ed=Math.LN2;
function Sd(e){return e>>>=0,e===0?32:31-(xd(e)/Ed|0)|0}
var jr=64,Ar=4194304;
function Bt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}
function nl(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,a=t&268435455;if(a!==0){var s=a&~l;s!==0?r=Bt(s):(i&=a,i!==0&&(r=Bt(i)))}else a=t&~l,a!==0?r=Bt(a):i!==0&&(r=Bt(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&l)&&(l=r&-r,i=n&-n,l>=i||l===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-$e(n),l=1<<t,r|=e[t],n&=~l;return r}
function Nd(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}
function jd(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var a=31-$e(i),s=1<<a,u=l[a];u===-1?(!(s&t)||s&r)&&(l[a]=Nd(s,n)):u<=n&&(e.expiredLanes|=s),i&=~s}}
function _i(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}
function eu(){var e=jr;return jr<<=1,!(jr&4194240)&&(jr=64),e}
function Ql(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}
function mr(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-$e(n),e[n]=t}
function Ad(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-$e(t),i=1<<l;n[l]=0,r[l]=-1,e[l]=-1,t&=~i}}
function xa(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-$e(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}
var B=0;
function nu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}
var tu,Ea,ru,lu,iu,Mi=!1,Cr=[],yn=null,wn=null,kn=null,er=new Map,nr=new Map,hn=[],Cd="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function yo(e,n){switch(e){case"focusin":case"focusout":yn=null;break;case"dragenter":case"dragleave":wn=null;break;case"mouseover":case"mouseout":kn=null;break;case"pointerover":case"pointerout":er.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":nr.delete(n.pointerId)}}
function _t(e,n,t,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},n!==null&&(n=vr(n),n!==null&&Ea(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}
function Pd(e,n,t,r,l){switch(n){case"focusin":return yn=_t(yn,e,n,t,r,l),!0;case"dragenter":return wn=_t(wn,e,n,t,r,l),!0;case"mouseover":return kn=_t(kn,e,n,t,r,l),!0;case"pointerover":var i=l.pointerId;return er.set(i,_t(er.get(i)||null,e,n,t,r,l)),!0;case"gotpointercapture":return i=l.pointerId,nr.set(i,_t(nr.get(i)||null,e,n,t,r,l)),!0}return!1}
function au(e){var n=zn(e.target);if(n!==null){var t=Kn(n);if(t!==null){if(n=t.tag,n===13){if(n=Ks(t),n!==null){e.blockedOn=n,iu(e.priority,function(){ru(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}
function Br(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Di(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Ci=r,t.target.dispatchEvent(r),Ci=null}else return n=vr(t),n!==null&&Ea(n),e.blockedOn=t,!1;n.shift()}return!0}
function wo(e,n,t){Br(e)&&t.delete(n)}
function Td(){Mi=!1,yn!==null&&Br(yn)&&(yn=null),wn!==null&&Br(wn)&&(wn=null),kn!==null&&Br(kn)&&(kn=null),er.forEach(wo),nr.forEach(wo)}
function Mt(e,n){e.blockedOn===n&&(e.blockedOn=null,Mi||(Mi=!0,Pe.unstable_scheduleCallback(Pe.unstable_NormalPriority,Td)))}
function tr(e){function n(l){return Mt(l,e)}if(0<Cr.length){Mt(Cr[0],e);for(var t=1;t<Cr.length;t++){var r=Cr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(yn!==null&&Mt(yn,e),wn!==null&&Mt(wn,e),kn!==null&&Mt(kn,e),er.forEach(n),nr.forEach(n),t=0;t<hn.length;t++)r=hn[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<hn.length&&(t=hn[0],t.blockedOn===null);)au(t),t.blockedOn===null&&hn.shift()}
var gt=sn.ReactCurrentBatchConfig,tl=!0;
function Ld(e,n,t,r){var l=B,i=gt.transition;gt.transition=null;try{B=1,Sa(e,n,t,r)}finally{B=l,gt.transition=i}}
function _d(e,n,t,r){var l=B,i=gt.transition;gt.transition=null;try{B=4,Sa(e,n,t,r)}finally{B=l,gt.transition=i}}
function Sa(e,n,t,r){if(tl){var l=Di(e,n,t,r);if(l===null)ti(e,n,r,rl,t),yo(e,r);else if(Pd(l,e,n,t,r))r.stopPropagation();else if(yo(e,r),n&4&&-1<Cd.indexOf(e)){for(;l!==null;){var i=vr(l);if(i!==null&&tu(i),i=Di(e,n,t,r),i===null&&ti(e,n,r,rl,t),i===l)break;l=i}l!==null&&r.stopPropagation()}else ti(e,n,r,null,t)}}
var rl=null;
function Di(e,n,t,r){if(rl=null,e=wa(r),e=zn(e),e!==null)if(n=Kn(e),n===null)e=null;else if(t=n.tag,t===13){if(e=Ks(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return rl=e,null}
function ou(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(yd()){case ka:return 1;case Js:return 4;case el:case wd:return 16;case qs:return 536870912;default:return 16}default:return 16}}
var gn=null,Na=null,$r=null;
function su(){if($r)return $r;var e,n=Na,t=n.length,r,l="value"in gn?gn.value:gn.textContent,i=l.length;for(e=0;e<t&&n[e]===l[e];e++);var a=t-e;for(r=1;r<=a&&n[t-r]===l[i-r];r++);return $r=l.slice(e,1<r?1-r:void 0)}
function Hr(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}
function Pr(){return!0}
function ko(){return!1}
function Le(e){function n(t,r,l,i,a){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=a,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(t=e[s],this[s]=t?t(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Pr:ko,this.isPropagationStopped=ko,this}return X(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Pr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Pr)},persist:function(){},isPersistent:Pr}),n}
var Ct={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ja=Le(Ct),gr=X({},Ct,{view:0,detail:0}),Md=Le(gr),Gl,Kl,Dt,Al=X({},gr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Aa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Dt&&(Dt&&e.type==="mousemove"?(Gl=e.screenX-Dt.screenX,Kl=e.screenY-Dt.screenY):Kl=Gl=0,Dt=e),Gl)},movementY:function(e){return"movementY"in e?e.movementY:Kl}}),xo=Le(Al),Dd=X({},Al,{dataTransfer:0}),Id=Le(Dd),zd=X({},gr,{relatedTarget:0}),Yl=Le(zd),Od=X({},Ct,{animationName:0,elapsedTime:0,pseudoElement:0}),Rd=Le(Od),Fd=X({},Ct,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Wd=Le(Fd),Bd=X({},Ct,{data:0}),Eo=Le(Bd),$d={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Hd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ud={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};
function bd(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Ud[e])?!!n[e]:!1}
function Aa(){return bd}
var Vd=X({},gr,{key:function(e){if(e.key){var n=$d[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Hr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Hd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Aa,charCode:function(e){return e.type==="keypress"?Hr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Hr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Qd=Le(Vd),Gd=X({},Al,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),So=Le(Gd),Kd=X({},gr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Aa}),Yd=Le(Kd),Xd=X({},Ct,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zd=Le(Xd),Jd=X({},Al,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),qd=Le(Jd),ef=[9,13,27,32],Ca=rn&&"CompositionEvent"in window,bt=null;
rn&&"documentMode"in document&&(bt=document.documentMode);
var nf=rn&&"TextEvent"in window&&!bt,uu=rn&&(!Ca||bt&&8<bt&&11>=bt),No=" ",jo=!1;
function cu(e,n){switch(e){case"keyup":return ef.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}
function du(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}
var tt=!1;
function tf(e,n){switch(e){case"compositionend":return du(n);case"keypress":return n.which!==32?null:(jo=!0,No);case"textInput":return e=n.data,e===No&&jo?null:e;default:return null}}
function rf(e,n){if(tt)return e==="compositionend"||!Ca&&cu(e,n)?(e=su(),$r=Na=gn=null,tt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return uu&&n.locale!=="ko"?null:n.data;default:return null}}
var lf={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};
function Ao(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!lf[e.type]:n==="textarea"}
function fu(e,n,t,r){Us(r),n=ll(n,"onChange"),0<n.length&&(t=new ja("onChange","change",null,t,r),e.push({event:t,listeners:n}))}
var Vt=null,rr=null;
function af(e){Su(e,0)}
function Cl(e){var n=it(e);if(Os(n))return e}
function of(e,n){if(e==="change")return n}
var pu=!1;
if(rn){var Xl;if(rn){var Zl="oninput"in document;if(!Zl){var Co=document.createElement("div");Co.setAttribute("oninput","return;"),Zl=typeof Co.oninput=="function"}Xl=Zl}else Xl=!1;pu=Xl&&(!document.documentMode||9<document.documentMode)}
function Po(){Vt&&(Vt.detachEvent("onpropertychange",hu),rr=Vt=null)}
function hu(e){if(e.propertyName==="value"&&Cl(rr)){var n=[];fu(n,rr,e,wa(e)),Gs(af,n)}}
function sf(e,n,t){e==="focusin"?(Po(),Vt=n,rr=t,Vt.attachEvent("onpropertychange",hu)):e==="focusout"&&Po()}
function uf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Cl(rr)}
function cf(e,n){if(e==="click")return Cl(n)}
function df(e,n){if(e==="input"||e==="change")return Cl(n)}
function ff(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}
var Ue=typeof Object.is=="function"?Object.is:ff;
function lr(e,n){if(Ue(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!mi.call(n,l)||!Ue(e[l],n[l]))return!1}return!0}
function To(e){for(;e&&e.firstChild;)e=e.firstChild;return e}
function Lo(e,n){var t=To(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=To(t)}}
function mu(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?mu(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}
function gu(){for(var e=window,n=Zr();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Zr(e.document)}return n}
function Pa(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}
function pf(e){var n=gu(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&mu(t.ownerDocument.documentElement,t)){if(r!==null&&Pa(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=Lo(t,i);var a=Lo(t,r);l&&a&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(a.node,a.offset)):(n.setEnd(a.node,a.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}
var hf=rn&&"documentMode"in document&&11>=document.documentMode,rt=null,Ii=null,Qt=null,zi=!1;
function _o(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;zi||rt==null||rt!==Zr(r)||(r=rt,"selectionStart"in r&&Pa(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Qt&&lr(Qt,r)||(Qt=r,r=ll(Ii,"onSelect"),0<r.length&&(n=new ja("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=rt)))}
function Tr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}
var lt={animationend:Tr("Animation","AnimationEnd"),animationiteration:Tr("Animation","AnimationIteration"),animationstart:Tr("Animation","AnimationStart"),transitionend:Tr("Transition","TransitionEnd")},Jl={},vu={};
rn&&(vu=document.createElement("div").style,"AnimationEvent"in window||(delete lt.animationend.animation,delete lt.animationiteration.animation,delete lt.animationstart.animation),"TransitionEvent"in window||delete lt.transitionend.transition);
function Pl(e){if(Jl[e])return Jl[e];if(!lt[e])return e;var n=lt[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in vu)return Jl[e]=n[t];return e}
var yu=Pl("animationend"),wu=Pl("animationiteration"),ku=Pl("animationstart"),xu=Pl("transitionend"),Eu=new Map,Mo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Pn(e,n){Eu.set(e,n),Gn(n,[e])}
for(var ql=0;ql<Mo.length;ql++){var ei=Mo[ql],mf=ei.toLowerCase(),gf=ei[0].toUpperCase()+ei.slice(1);Pn(mf,"on"+gf)}
Pn(yu,"onAnimationEnd");
Pn(wu,"onAnimationIteration");
Pn(ku,"onAnimationStart");
Pn("dblclick","onDoubleClick");
Pn("focusin","onFocus");
Pn("focusout","onBlur");
Pn(xu,"onTransitionEnd");
wt("onMouseEnter",["mouseout","mouseover"]);
wt("onMouseLeave",["mouseout","mouseover"]);
wt("onPointerEnter",["pointerout","pointerover"]);
wt("onPointerLeave",["pointerout","pointerover"]);
Gn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));
Gn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Gn("onBeforeInput",["compositionend","keypress","textInput","paste"]);
Gn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));
Gn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));
Gn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var $t="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vf=new Set("cancel close invalid load scroll toggle".split(" ").concat($t));
function Do(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,hd(r,n,void 0,e),e.currentTarget=null}
function Su(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var a=r.length-1;0<=a;a--){var s=r[a],u=s.instance,d=s.currentTarget;if(s=s.listener,u!==i&&l.isPropagationStopped())break e;Do(l,s,d),i=u}else for(a=0;a<r.length;a++){if(s=r[a],u=s.instance,d=s.currentTarget,s=s.listener,u!==i&&l.isPropagationStopped())break e;Do(l,s,d),i=u}}}if(qr)throw e=Li,qr=!1,Li=null,e}
function b(e,n){var t=n[Bi];t===void 0&&(t=n[Bi]=new Set);var r=e+"__bubble";t.has(r)||(Nu(n,e,2,!1),t.add(r))}
function ni(e,n,t){var r=0;n&&(r|=4),Nu(t,e,r,n)}
var Lr="_reactListening"+Math.random().toString(36).slice(2);
function ir(e){if(!e[Lr]){e[Lr]=!0,_s.forEach(function(t){t!=="selectionchange"&&(vf.has(t)||ni(t,!1,e),ni(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Lr]||(n[Lr]=!0,ni("selectionchange",!1,n))}}
