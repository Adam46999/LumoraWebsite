(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function AE(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var _w={exports:{}},bd={},Ew={exports:{}},ve={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fl=Symbol.for("react.element"),PE=Symbol.for("react.portal"),jE=Symbol.for("react.fragment"),RE=Symbol.for("react.strict_mode"),ME=Symbol.for("react.profiler"),LE=Symbol.for("react.provider"),DE=Symbol.for("react.context"),OE=Symbol.for("react.forward_ref"),VE=Symbol.for("react.suspense"),FE=Symbol.for("react.memo"),zE=Symbol.for("react.lazy"),uy=Symbol.iterator;function UE(t){return t===null||typeof t!="object"?null:(t=uy&&t[uy]||t["@@iterator"],typeof t=="function"?t:null)}var Sw={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Tw=Object.assign,Iw={};function Zo(t,e,n){this.props=t,this.context=e,this.refs=Iw,this.updater=n||Sw}Zo.prototype.isReactComponent={};Zo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Zo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function kw(){}kw.prototype=Zo.prototype;function Xp(t,e,n){this.props=t,this.context=e,this.refs=Iw,this.updater=n||Sw}var Jp=Xp.prototype=new kw;Jp.constructor=Xp;Tw(Jp,Zo.prototype);Jp.isPureReactComponent=!0;var dy=Array.isArray,Cw=Object.prototype.hasOwnProperty,Zp={current:null},Nw={key:!0,ref:!0,__self:!0,__source:!0};function Aw(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)Cw.call(e,r)&&!Nw.hasOwnProperty(r)&&(s[r]=e[r]);var l=arguments.length-2;if(l===1)s.children=n;else if(1<l){for(var u=Array(l),d=0;d<l;d++)u[d]=arguments[d+2];s.children=u}if(t&&t.defaultProps)for(r in l=t.defaultProps,l)s[r]===void 0&&(s[r]=l[r]);return{$$typeof:Fl,type:t,key:i,ref:o,props:s,_owner:Zp.current}}function BE(t,e){return{$$typeof:Fl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function em(t){return typeof t=="object"&&t!==null&&t.$$typeof===Fl}function $E(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var hy=/\/+/g;function gh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?$E(""+t.key):e.toString(36)}function Xc(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Fl:case PE:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+gh(o,0):r,dy(s)?(n="",t!=null&&(n=t.replace(hy,"$&/")+"/"),Xc(s,e,n,"",function(d){return d})):s!=null&&(em(s)&&(s=BE(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(hy,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",dy(t))for(var l=0;l<t.length;l++){i=t[l];var u=r+gh(i,l);o+=Xc(i,e,n,u,s)}else if(u=UE(t),typeof u=="function")for(t=u.call(t),l=0;!(i=t.next()).done;)i=i.value,u=r+gh(i,l++),o+=Xc(i,e,n,u,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function _c(t,e,n){if(t==null)return t;var r=[],s=0;return Xc(t,r,"","",function(i){return e.call(n,i,s++)}),r}function HE(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Gt={current:null},Jc={transition:null},qE={ReactCurrentDispatcher:Gt,ReactCurrentBatchConfig:Jc,ReactCurrentOwner:Zp};function Pw(){throw Error("act(...) is not supported in production builds of React.")}ve.Children={map:_c,forEach:function(t,e,n){_c(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return _c(t,function(){e++}),e},toArray:function(t){return _c(t,function(e){return e})||[]},only:function(t){if(!em(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ve.Component=Zo;ve.Fragment=jE;ve.Profiler=ME;ve.PureComponent=Xp;ve.StrictMode=RE;ve.Suspense=VE;ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qE;ve.act=Pw;ve.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=Tw({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=Zp.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(u in e)Cw.call(e,u)&&!Nw.hasOwnProperty(u)&&(r[u]=e[u]===void 0&&l!==void 0?l[u]:e[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){l=Array(u);for(var d=0;d<u;d++)l[d]=arguments[d+2];r.children=l}return{$$typeof:Fl,type:t.type,key:s,ref:i,props:r,_owner:o}};ve.createContext=function(t){return t={$$typeof:DE,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:LE,_context:t},t.Consumer=t};ve.createElement=Aw;ve.createFactory=function(t){var e=Aw.bind(null,t);return e.type=t,e};ve.createRef=function(){return{current:null}};ve.forwardRef=function(t){return{$$typeof:OE,render:t}};ve.isValidElement=em;ve.lazy=function(t){return{$$typeof:zE,_payload:{_status:-1,_result:t},_init:HE}};ve.memo=function(t,e){return{$$typeof:FE,type:t,compare:e===void 0?null:e}};ve.startTransition=function(t){var e=Jc.transition;Jc.transition={};try{t()}finally{Jc.transition=e}};ve.unstable_act=Pw;ve.useCallback=function(t,e){return Gt.current.useCallback(t,e)};ve.useContext=function(t){return Gt.current.useContext(t)};ve.useDebugValue=function(){};ve.useDeferredValue=function(t){return Gt.current.useDeferredValue(t)};ve.useEffect=function(t,e){return Gt.current.useEffect(t,e)};ve.useId=function(){return Gt.current.useId()};ve.useImperativeHandle=function(t,e,n){return Gt.current.useImperativeHandle(t,e,n)};ve.useInsertionEffect=function(t,e){return Gt.current.useInsertionEffect(t,e)};ve.useLayoutEffect=function(t,e){return Gt.current.useLayoutEffect(t,e)};ve.useMemo=function(t,e){return Gt.current.useMemo(t,e)};ve.useReducer=function(t,e,n){return Gt.current.useReducer(t,e,n)};ve.useRef=function(t){return Gt.current.useRef(t)};ve.useState=function(t){return Gt.current.useState(t)};ve.useSyncExternalStore=function(t,e,n){return Gt.current.useSyncExternalStore(t,e,n)};ve.useTransition=function(){return Gt.current.useTransition()};ve.version="18.3.1";Ew.exports=ve;var R=Ew.exports;const ye=AE(R);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var WE=R,GE=Symbol.for("react.element"),KE=Symbol.for("react.fragment"),QE=Object.prototype.hasOwnProperty,YE=WE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,XE={key:!0,ref:!0,__self:!0,__source:!0};function jw(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)QE.call(e,r)&&!XE.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:GE,type:t,key:i,ref:o,props:s,_owner:YE.current}}bd.Fragment=KE;bd.jsx=jw;bd.jsxs=jw;_w.exports=bd;var a=_w.exports,_f={},Rw={exports:{}},wn={},Mw={exports:{}},Lw={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(D,V){var G=D.length;D.push(V);e:for(;0<G;){var W=G-1>>>1,te=D[W];if(0<s(te,V))D[W]=V,D[G]=te,G=W;else break e}}function n(D){return D.length===0?null:D[0]}function r(D){if(D.length===0)return null;var V=D[0],G=D.pop();if(G!==V){D[0]=G;e:for(var W=0,te=D.length,oe=te>>>1;W<oe;){var Se=2*(W+1)-1,pe=D[Se],Ne=Se+1,Nt=D[Ne];if(0>s(pe,G))Ne<te&&0>s(Nt,pe)?(D[W]=Nt,D[Ne]=G,W=Ne):(D[W]=pe,D[Se]=G,W=Se);else if(Ne<te&&0>s(Nt,G))D[W]=Nt,D[Ne]=G,W=Ne;else break e}}return V}function s(D,V){var G=D.sortIndex-V.sortIndex;return G!==0?G:D.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var u=[],d=[],h=1,f=null,m=3,b=!1,E=!1,P=!1,j=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function w(D){for(var V=n(d);V!==null;){if(V.callback===null)r(d);else if(V.startTime<=D)r(d),V.sortIndex=V.expirationTime,e(u,V);else break;V=n(d)}}function I(D){if(P=!1,w(D),!E)if(n(u)!==null)E=!0,U(O);else{var V=n(d);V!==null&&z(I,V.startTime-D)}}function O(D,V){E=!1,P&&(P=!1,_(v),v=-1),b=!0;var G=m;try{for(w(V),f=n(u);f!==null&&(!(f.expirationTime>V)||D&&!N());){var W=f.callback;if(typeof W=="function"){f.callback=null,m=f.priorityLevel;var te=W(f.expirationTime<=V);V=t.unstable_now(),typeof te=="function"?f.callback=te:f===n(u)&&r(u),w(V)}else r(u);f=n(u)}if(f!==null)var oe=!0;else{var Se=n(d);Se!==null&&z(I,Se.startTime-V),oe=!1}return oe}finally{f=null,m=G,b=!1}}var L=!1,S=null,v=-1,x=5,C=-1;function N(){return!(t.unstable_now()-C<x)}function M(){if(S!==null){var D=t.unstable_now();C=D;var V=!0;try{V=S(!0,D)}finally{V?k():(L=!1,S=null)}}else L=!1}var k;if(typeof g=="function")k=function(){g(M)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,Z=K.port2;K.port1.onmessage=M,k=function(){Z.postMessage(null)}}else k=function(){j(M,0)};function U(D){S=D,L||(L=!0,k())}function z(D,V){v=j(function(){D(t.unstable_now())},V)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(D){D.callback=null},t.unstable_continueExecution=function(){E||b||(E=!0,U(O))},t.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):x=0<D?Math.floor(1e3/D):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(u)},t.unstable_next=function(D){switch(m){case 1:case 2:case 3:var V=3;break;default:V=m}var G=m;m=V;try{return D()}finally{m=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(D,V){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var G=m;m=D;try{return V()}finally{m=G}},t.unstable_scheduleCallback=function(D,V,G){var W=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?W+G:W):G=W,D){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=G+te,D={id:h++,callback:V,priorityLevel:D,startTime:G,expirationTime:te,sortIndex:-1},G>W?(D.sortIndex=G,e(d,D),n(u)===null&&D===n(d)&&(P?(_(v),v=-1):P=!0,z(I,G-W))):(D.sortIndex=te,e(u,D),E||b||(E=!0,U(O))),D},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(D){var V=m;return function(){var G=m;m=V;try{return D.apply(this,arguments)}finally{m=G}}}})(Lw);Mw.exports=Lw;var JE=Mw.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ZE=R,vn=JE;function X(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Dw=new Set,ll={};function Ni(t,e){Mo(t,e),Mo(t+"Capture",e)}function Mo(t,e){for(ll[t]=e,t=0;t<e.length;t++)Dw.add(e[t])}var Lr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ef=Object.prototype.hasOwnProperty,eS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,fy={},py={};function tS(t){return Ef.call(py,t)?!0:Ef.call(fy,t)?!1:eS.test(t)?py[t]=!0:(fy[t]=!0,!1)}function nS(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function rS(t,e,n,r){if(e===null||typeof e>"u"||nS(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Kt(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var It={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){It[t]=new Kt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];It[e]=new Kt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){It[t]=new Kt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){It[t]=new Kt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){It[t]=new Kt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){It[t]=new Kt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){It[t]=new Kt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){It[t]=new Kt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){It[t]=new Kt(t,5,!1,t.toLowerCase(),null,!1,!1)});var tm=/[\-:]([a-z])/g;function nm(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(tm,nm);It[e]=new Kt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(tm,nm);It[e]=new Kt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(tm,nm);It[e]=new Kt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){It[t]=new Kt(t,1,!1,t.toLowerCase(),null,!1,!1)});It.xlinkHref=new Kt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){It[t]=new Kt(t,1,!1,t.toLowerCase(),null,!0,!0)});function rm(t,e,n,r){var s=It.hasOwnProperty(e)?It[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(rS(e,n,s,r)&&(n=null),r||s===null?tS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var Br=ZE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ec=Symbol.for("react.element"),io=Symbol.for("react.portal"),oo=Symbol.for("react.fragment"),sm=Symbol.for("react.strict_mode"),Sf=Symbol.for("react.profiler"),Ow=Symbol.for("react.provider"),Vw=Symbol.for("react.context"),im=Symbol.for("react.forward_ref"),Tf=Symbol.for("react.suspense"),If=Symbol.for("react.suspense_list"),om=Symbol.for("react.memo"),os=Symbol.for("react.lazy"),Fw=Symbol.for("react.offscreen"),my=Symbol.iterator;function wa(t){return t===null||typeof t!="object"?null:(t=my&&t[my]||t["@@iterator"],typeof t=="function"?t:null)}var We=Object.assign,yh;function Pa(t){if(yh===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);yh=e&&e[1]||""}return`
`+yh+t}var vh=!1;function wh(t,e){if(!t||vh)return"";vh=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,l=i.length-1;1<=o&&0<=l&&s[o]!==i[l];)l--;for(;1<=o&&0<=l;o--,l--)if(s[o]!==i[l]){if(o!==1||l!==1)do if(o--,l--,0>l||s[o]!==i[l]){var u=`
`+s[o].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=o&&0<=l);break}}}finally{vh=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Pa(t):""}function sS(t){switch(t.tag){case 5:return Pa(t.type);case 16:return Pa("Lazy");case 13:return Pa("Suspense");case 19:return Pa("SuspenseList");case 0:case 2:case 15:return t=wh(t.type,!1),t;case 11:return t=wh(t.type.render,!1),t;case 1:return t=wh(t.type,!0),t;default:return""}}function kf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case oo:return"Fragment";case io:return"Portal";case Sf:return"Profiler";case sm:return"StrictMode";case Tf:return"Suspense";case If:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Vw:return(t.displayName||"Context")+".Consumer";case Ow:return(t._context.displayName||"Context")+".Provider";case im:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case om:return e=t.displayName||null,e!==null?e:kf(t.type)||"Memo";case os:e=t._payload,t=t._init;try{return kf(t(e))}catch{}}return null}function iS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return kf(e);case 8:return e===sm?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ds(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function zw(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function oS(t){var e=zw(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Sc(t){t._valueTracker||(t._valueTracker=oS(t))}function Uw(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=zw(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function _u(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Cf(t,e){var n=e.checked;return We({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function gy(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=Ds(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Bw(t,e){e=e.checked,e!=null&&rm(t,"checked",e,!1)}function Nf(t,e){Bw(t,e);var n=Ds(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Af(t,e.type,n):e.hasOwnProperty("defaultValue")&&Af(t,e.type,Ds(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function yy(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Af(t,e,n){(e!=="number"||_u(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ja=Array.isArray;function bo(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+Ds(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Pf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(X(91));return We({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function vy(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(X(92));if(ja(n)){if(1<n.length)throw Error(X(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ds(n)}}function $w(t,e){var n=Ds(e.value),r=Ds(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function wy(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Hw(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Hw(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Tc,qw=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Tc=Tc||document.createElement("div"),Tc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Tc.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function cl(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ba={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},aS=["Webkit","ms","Moz","O"];Object.keys(Ba).forEach(function(t){aS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ba[e]=Ba[t]})});function Ww(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ba.hasOwnProperty(t)&&Ba[t]?(""+e).trim():e+"px"}function Gw(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=Ww(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var lS=We({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Rf(t,e){if(e){if(lS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(X(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(X(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(X(61))}if(e.style!=null&&typeof e.style!="object")throw Error(X(62))}}function Mf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lf=null;function am(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Df=null,_o=null,Eo=null;function xy(t){if(t=Bl(t)){if(typeof Df!="function")throw Error(X(280));var e=t.stateNode;e&&(e=Id(e),Df(t.stateNode,t.type,e))}}function Kw(t){_o?Eo?Eo.push(t):Eo=[t]:_o=t}function Qw(){if(_o){var t=_o,e=Eo;if(Eo=_o=null,xy(t),e)for(t=0;t<e.length;t++)xy(e[t])}}function Yw(t,e){return t(e)}function Xw(){}var xh=!1;function Jw(t,e,n){if(xh)return t(e,n);xh=!0;try{return Yw(t,e,n)}finally{xh=!1,(_o!==null||Eo!==null)&&(Xw(),Qw())}}function ul(t,e){var n=t.stateNode;if(n===null)return null;var r=Id(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(X(231,e,typeof n));return n}var Of=!1;if(Lr)try{var xa={};Object.defineProperty(xa,"passive",{get:function(){Of=!0}}),window.addEventListener("test",xa,xa),window.removeEventListener("test",xa,xa)}catch{Of=!1}function cS(t,e,n,r,s,i,o,l,u){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(h){this.onError(h)}}var $a=!1,Eu=null,Su=!1,Vf=null,uS={onError:function(t){$a=!0,Eu=t}};function dS(t,e,n,r,s,i,o,l,u){$a=!1,Eu=null,cS.apply(uS,arguments)}function hS(t,e,n,r,s,i,o,l,u){if(dS.apply(this,arguments),$a){if($a){var d=Eu;$a=!1,Eu=null}else throw Error(X(198));Su||(Su=!0,Vf=d)}}function Ai(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Zw(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function by(t){if(Ai(t)!==t)throw Error(X(188))}function fS(t){var e=t.alternate;if(!e){if(e=Ai(t),e===null)throw Error(X(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return by(s),t;if(i===r)return by(s),e;i=i.sibling}throw Error(X(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,l=s.child;l;){if(l===n){o=!0,n=s,r=i;break}if(l===r){o=!0,r=s,n=i;break}l=l.sibling}if(!o){for(l=i.child;l;){if(l===n){o=!0,n=i,r=s;break}if(l===r){o=!0,r=i,n=s;break}l=l.sibling}if(!o)throw Error(X(189))}}if(n.alternate!==r)throw Error(X(190))}if(n.tag!==3)throw Error(X(188));return n.stateNode.current===n?t:e}function e1(t){return t=fS(t),t!==null?t1(t):null}function t1(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=t1(t);if(e!==null)return e;t=t.sibling}return null}var n1=vn.unstable_scheduleCallback,_y=vn.unstable_cancelCallback,pS=vn.unstable_shouldYield,mS=vn.unstable_requestPaint,Ze=vn.unstable_now,gS=vn.unstable_getCurrentPriorityLevel,lm=vn.unstable_ImmediatePriority,r1=vn.unstable_UserBlockingPriority,Tu=vn.unstable_NormalPriority,yS=vn.unstable_LowPriority,s1=vn.unstable_IdlePriority,_d=null,ur=null;function vS(t){if(ur&&typeof ur.onCommitFiberRoot=="function")try{ur.onCommitFiberRoot(_d,t,void 0,(t.current.flags&128)===128)}catch{}}var qn=Math.clz32?Math.clz32:bS,wS=Math.log,xS=Math.LN2;function bS(t){return t>>>=0,t===0?32:31-(wS(t)/xS|0)|0}var Ic=64,kc=4194304;function Ra(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Iu(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~s;l!==0?r=Ra(l):(i&=o,i!==0&&(r=Ra(i)))}else o=n&~s,o!==0?r=Ra(o):i!==0&&(r=Ra(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-qn(e),s=1<<n,r|=t[n],e&=~s;return r}function _S(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ES(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-qn(i),l=1<<o,u=s[o];u===-1?(!(l&n)||l&r)&&(s[o]=_S(l,e)):u<=e&&(t.expiredLanes|=l),i&=~l}}function Ff(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function i1(){var t=Ic;return Ic<<=1,!(Ic&4194240)&&(Ic=64),t}function bh(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function zl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-qn(e),t[e]=n}function SS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-qn(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function cm(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-qn(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var Ae=0;function o1(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var a1,um,l1,c1,u1,zf=!1,Cc=[],xs=null,bs=null,_s=null,dl=new Map,hl=new Map,ls=[],TS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ey(t,e){switch(t){case"focusin":case"focusout":xs=null;break;case"dragenter":case"dragleave":bs=null;break;case"mouseover":case"mouseout":_s=null;break;case"pointerover":case"pointerout":dl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":hl.delete(e.pointerId)}}function ba(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Bl(e),e!==null&&um(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function IS(t,e,n,r,s){switch(e){case"focusin":return xs=ba(xs,t,e,n,r,s),!0;case"dragenter":return bs=ba(bs,t,e,n,r,s),!0;case"mouseover":return _s=ba(_s,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return dl.set(i,ba(dl.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,hl.set(i,ba(hl.get(i)||null,t,e,n,r,s)),!0}return!1}function d1(t){var e=hi(t.target);if(e!==null){var n=Ai(e);if(n!==null){if(e=n.tag,e===13){if(e=Zw(n),e!==null){t.blockedOn=e,u1(t.priority,function(){l1(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Uf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Lf=r,n.target.dispatchEvent(r),Lf=null}else return e=Bl(n),e!==null&&um(e),t.blockedOn=n,!1;e.shift()}return!0}function Sy(t,e,n){Zc(t)&&n.delete(e)}function kS(){zf=!1,xs!==null&&Zc(xs)&&(xs=null),bs!==null&&Zc(bs)&&(bs=null),_s!==null&&Zc(_s)&&(_s=null),dl.forEach(Sy),hl.forEach(Sy)}function _a(t,e){t.blockedOn===e&&(t.blockedOn=null,zf||(zf=!0,vn.unstable_scheduleCallback(vn.unstable_NormalPriority,kS)))}function fl(t){function e(s){return _a(s,t)}if(0<Cc.length){_a(Cc[0],t);for(var n=1;n<Cc.length;n++){var r=Cc[n];r.blockedOn===t&&(r.blockedOn=null)}}for(xs!==null&&_a(xs,t),bs!==null&&_a(bs,t),_s!==null&&_a(_s,t),dl.forEach(e),hl.forEach(e),n=0;n<ls.length;n++)r=ls[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<ls.length&&(n=ls[0],n.blockedOn===null);)d1(n),n.blockedOn===null&&ls.shift()}var So=Br.ReactCurrentBatchConfig,ku=!0;function CS(t,e,n,r){var s=Ae,i=So.transition;So.transition=null;try{Ae=1,dm(t,e,n,r)}finally{Ae=s,So.transition=i}}function NS(t,e,n,r){var s=Ae,i=So.transition;So.transition=null;try{Ae=4,dm(t,e,n,r)}finally{Ae=s,So.transition=i}}function dm(t,e,n,r){if(ku){var s=Uf(t,e,n,r);if(s===null)Ph(t,e,r,Cu,n),Ey(t,r);else if(IS(s,t,e,n,r))r.stopPropagation();else if(Ey(t,r),e&4&&-1<TS.indexOf(t)){for(;s!==null;){var i=Bl(s);if(i!==null&&a1(i),i=Uf(t,e,n,r),i===null&&Ph(t,e,r,Cu,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else Ph(t,e,r,null,n)}}var Cu=null;function Uf(t,e,n,r){if(Cu=null,t=am(r),t=hi(t),t!==null)if(e=Ai(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Zw(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Cu=t,null}function h1(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(gS()){case lm:return 1;case r1:return 4;case Tu:case yS:return 16;case s1:return 536870912;default:return 16}default:return 16}}var ms=null,hm=null,eu=null;function f1(){if(eu)return eu;var t,e=hm,n=e.length,r,s="value"in ms?ms.value:ms.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return eu=s.slice(t,1<r?1-r:void 0)}function tu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Nc(){return!0}function Ty(){return!1}function xn(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Nc:Ty,this.isPropagationStopped=Ty,this}return We(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Nc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Nc)},persist:function(){},isPersistent:Nc}),e}var ea={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fm=xn(ea),Ul=We({},ea,{view:0,detail:0}),AS=xn(Ul),_h,Eh,Ea,Ed=We({},Ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pm,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ea&&(Ea&&t.type==="mousemove"?(_h=t.screenX-Ea.screenX,Eh=t.screenY-Ea.screenY):Eh=_h=0,Ea=t),_h)},movementY:function(t){return"movementY"in t?t.movementY:Eh}}),Iy=xn(Ed),PS=We({},Ed,{dataTransfer:0}),jS=xn(PS),RS=We({},Ul,{relatedTarget:0}),Sh=xn(RS),MS=We({},ea,{animationName:0,elapsedTime:0,pseudoElement:0}),LS=xn(MS),DS=We({},ea,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),OS=xn(DS),VS=We({},ea,{data:0}),ky=xn(VS),FS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},US={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function BS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=US[t])?!!e[t]:!1}function pm(){return BS}var $S=We({},Ul,{key:function(t){if(t.key){var e=FS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=tu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?zS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pm,charCode:function(t){return t.type==="keypress"?tu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?tu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),HS=xn($S),qS=We({},Ed,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cy=xn(qS),WS=We({},Ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pm}),GS=xn(WS),KS=We({},ea,{propertyName:0,elapsedTime:0,pseudoElement:0}),QS=xn(KS),YS=We({},Ed,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),XS=xn(YS),JS=[9,13,27,32],mm=Lr&&"CompositionEvent"in window,Ha=null;Lr&&"documentMode"in document&&(Ha=document.documentMode);var ZS=Lr&&"TextEvent"in window&&!Ha,p1=Lr&&(!mm||Ha&&8<Ha&&11>=Ha),Ny=String.fromCharCode(32),Ay=!1;function m1(t,e){switch(t){case"keyup":return JS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function g1(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ao=!1;function eT(t,e){switch(t){case"compositionend":return g1(e);case"keypress":return e.which!==32?null:(Ay=!0,Ny);case"textInput":return t=e.data,t===Ny&&Ay?null:t;default:return null}}function tT(t,e){if(ao)return t==="compositionend"||!mm&&m1(t,e)?(t=f1(),eu=hm=ms=null,ao=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return p1&&e.locale!=="ko"?null:e.data;default:return null}}var nT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Py(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!nT[t.type]:e==="textarea"}function y1(t,e,n,r){Kw(r),e=Nu(e,"onChange"),0<e.length&&(n=new fm("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var qa=null,pl=null;function rT(t){C1(t,0)}function Sd(t){var e=uo(t);if(Uw(e))return t}function sT(t,e){if(t==="change")return e}var v1=!1;if(Lr){var Th;if(Lr){var Ih="oninput"in document;if(!Ih){var jy=document.createElement("div");jy.setAttribute("oninput","return;"),Ih=typeof jy.oninput=="function"}Th=Ih}else Th=!1;v1=Th&&(!document.documentMode||9<document.documentMode)}function Ry(){qa&&(qa.detachEvent("onpropertychange",w1),pl=qa=null)}function w1(t){if(t.propertyName==="value"&&Sd(pl)){var e=[];y1(e,pl,t,am(t)),Jw(rT,e)}}function iT(t,e,n){t==="focusin"?(Ry(),qa=e,pl=n,qa.attachEvent("onpropertychange",w1)):t==="focusout"&&Ry()}function oT(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Sd(pl)}function aT(t,e){if(t==="click")return Sd(e)}function lT(t,e){if(t==="input"||t==="change")return Sd(e)}function cT(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Kn=typeof Object.is=="function"?Object.is:cT;function ml(t,e){if(Kn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!Ef.call(e,s)||!Kn(t[s],e[s]))return!1}return!0}function My(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ly(t,e){var n=My(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=My(n)}}function x1(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?x1(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function b1(){for(var t=window,e=_u();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=_u(t.document)}return e}function gm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function uT(t){var e=b1(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&x1(n.ownerDocument.documentElement,n)){if(r!==null&&gm(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=Ly(n,i);var o=Ly(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var dT=Lr&&"documentMode"in document&&11>=document.documentMode,lo=null,Bf=null,Wa=null,$f=!1;function Dy(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;$f||lo==null||lo!==_u(r)||(r=lo,"selectionStart"in r&&gm(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Wa&&ml(Wa,r)||(Wa=r,r=Nu(Bf,"onSelect"),0<r.length&&(e=new fm("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=lo)))}function Ac(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var co={animationend:Ac("Animation","AnimationEnd"),animationiteration:Ac("Animation","AnimationIteration"),animationstart:Ac("Animation","AnimationStart"),transitionend:Ac("Transition","TransitionEnd")},kh={},_1={};Lr&&(_1=document.createElement("div").style,"AnimationEvent"in window||(delete co.animationend.animation,delete co.animationiteration.animation,delete co.animationstart.animation),"TransitionEvent"in window||delete co.transitionend.transition);function Td(t){if(kh[t])return kh[t];if(!co[t])return t;var e=co[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in _1)return kh[t]=e[n];return t}var E1=Td("animationend"),S1=Td("animationiteration"),T1=Td("animationstart"),I1=Td("transitionend"),k1=new Map,Oy="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Hs(t,e){k1.set(t,e),Ni(e,[t])}for(var Ch=0;Ch<Oy.length;Ch++){var Nh=Oy[Ch],hT=Nh.toLowerCase(),fT=Nh[0].toUpperCase()+Nh.slice(1);Hs(hT,"on"+fT)}Hs(E1,"onAnimationEnd");Hs(S1,"onAnimationIteration");Hs(T1,"onAnimationStart");Hs("dblclick","onDoubleClick");Hs("focusin","onFocus");Hs("focusout","onBlur");Hs(I1,"onTransitionEnd");Mo("onMouseEnter",["mouseout","mouseover"]);Mo("onMouseLeave",["mouseout","mouseover"]);Mo("onPointerEnter",["pointerout","pointerover"]);Mo("onPointerLeave",["pointerout","pointerover"]);Ni("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ni("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ni("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ni("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ni("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ni("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ma="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pT=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ma));function Vy(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,hS(r,e,void 0,t),t.currentTarget=null}function C1(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var l=r[o],u=l.instance,d=l.currentTarget;if(l=l.listener,u!==i&&s.isPropagationStopped())break e;Vy(s,l,d),i=u}else for(o=0;o<r.length;o++){if(l=r[o],u=l.instance,d=l.currentTarget,l=l.listener,u!==i&&s.isPropagationStopped())break e;Vy(s,l,d),i=u}}}if(Su)throw t=Vf,Su=!1,Vf=null,t}function Fe(t,e){var n=e[Kf];n===void 0&&(n=e[Kf]=new Set);var r=t+"__bubble";n.has(r)||(N1(e,t,2,!1),n.add(r))}function Ah(t,e,n){var r=0;e&&(r|=4),N1(n,t,r,e)}var Pc="_reactListening"+Math.random().toString(36).slice(2);function gl(t){if(!t[Pc]){t[Pc]=!0,Dw.forEach(function(n){n!=="selectionchange"&&(pT.has(n)||Ah(n,!1,t),Ah(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Pc]||(e[Pc]=!0,Ah("selectionchange",!1,e))}}function N1(t,e,n,r){switch(h1(e)){case 1:var s=CS;break;case 4:s=NS;break;default:s=dm}n=s.bind(null,e,n,t),s=void 0,!Of||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Ph(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===s||l.nodeType===8&&l.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===s||u.nodeType===8&&u.parentNode===s))return;o=o.return}for(;l!==null;){if(o=hi(l),o===null)return;if(u=o.tag,u===5||u===6){r=i=o;continue e}l=l.parentNode}}r=r.return}Jw(function(){var d=i,h=am(n),f=[];e:{var m=k1.get(t);if(m!==void 0){var b=fm,E=t;switch(t){case"keypress":if(tu(n)===0)break e;case"keydown":case"keyup":b=HS;break;case"focusin":E="focus",b=Sh;break;case"focusout":E="blur",b=Sh;break;case"beforeblur":case"afterblur":b=Sh;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=Iy;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=jS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=GS;break;case E1:case S1:case T1:b=LS;break;case I1:b=QS;break;case"scroll":b=AS;break;case"wheel":b=XS;break;case"copy":case"cut":case"paste":b=OS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=Cy}var P=(e&4)!==0,j=!P&&t==="scroll",_=P?m!==null?m+"Capture":null:m;P=[];for(var g=d,w;g!==null;){w=g;var I=w.stateNode;if(w.tag===5&&I!==null&&(w=I,_!==null&&(I=ul(g,_),I!=null&&P.push(yl(g,I,w)))),j)break;g=g.return}0<P.length&&(m=new b(m,E,null,n,h),f.push({event:m,listeners:P}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",b=t==="mouseout"||t==="pointerout",m&&n!==Lf&&(E=n.relatedTarget||n.fromElement)&&(hi(E)||E[Dr]))break e;if((b||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,b?(E=n.relatedTarget||n.toElement,b=d,E=E?hi(E):null,E!==null&&(j=Ai(E),E!==j||E.tag!==5&&E.tag!==6)&&(E=null)):(b=null,E=d),b!==E)){if(P=Iy,I="onMouseLeave",_="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(P=Cy,I="onPointerLeave",_="onPointerEnter",g="pointer"),j=b==null?m:uo(b),w=E==null?m:uo(E),m=new P(I,g+"leave",b,n,h),m.target=j,m.relatedTarget=w,I=null,hi(h)===d&&(P=new P(_,g+"enter",E,n,h),P.target=w,P.relatedTarget=j,I=P),j=I,b&&E)t:{for(P=b,_=E,g=0,w=P;w;w=Qi(w))g++;for(w=0,I=_;I;I=Qi(I))w++;for(;0<g-w;)P=Qi(P),g--;for(;0<w-g;)_=Qi(_),w--;for(;g--;){if(P===_||_!==null&&P===_.alternate)break t;P=Qi(P),_=Qi(_)}P=null}else P=null;b!==null&&Fy(f,m,b,P,!1),E!==null&&j!==null&&Fy(f,j,E,P,!0)}}e:{if(m=d?uo(d):window,b=m.nodeName&&m.nodeName.toLowerCase(),b==="select"||b==="input"&&m.type==="file")var O=sT;else if(Py(m))if(v1)O=lT;else{O=oT;var L=iT}else(b=m.nodeName)&&b.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(O=aT);if(O&&(O=O(t,d))){y1(f,O,n,h);break e}L&&L(t,m,d),t==="focusout"&&(L=m._wrapperState)&&L.controlled&&m.type==="number"&&Af(m,"number",m.value)}switch(L=d?uo(d):window,t){case"focusin":(Py(L)||L.contentEditable==="true")&&(lo=L,Bf=d,Wa=null);break;case"focusout":Wa=Bf=lo=null;break;case"mousedown":$f=!0;break;case"contextmenu":case"mouseup":case"dragend":$f=!1,Dy(f,n,h);break;case"selectionchange":if(dT)break;case"keydown":case"keyup":Dy(f,n,h)}var S;if(mm)e:{switch(t){case"compositionstart":var v="onCompositionStart";break e;case"compositionend":v="onCompositionEnd";break e;case"compositionupdate":v="onCompositionUpdate";break e}v=void 0}else ao?m1(t,n)&&(v="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(v="onCompositionStart");v&&(p1&&n.locale!=="ko"&&(ao||v!=="onCompositionStart"?v==="onCompositionEnd"&&ao&&(S=f1()):(ms=h,hm="value"in ms?ms.value:ms.textContent,ao=!0)),L=Nu(d,v),0<L.length&&(v=new ky(v,t,null,n,h),f.push({event:v,listeners:L}),S?v.data=S:(S=g1(n),S!==null&&(v.data=S)))),(S=ZS?eT(t,n):tT(t,n))&&(d=Nu(d,"onBeforeInput"),0<d.length&&(h=new ky("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:d}),h.data=S))}C1(f,e)})}function yl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Nu(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=ul(t,n),i!=null&&r.unshift(yl(t,i,s)),i=ul(t,e),i!=null&&r.push(yl(t,i,s))),t=t.return}return r}function Qi(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Fy(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var l=n,u=l.alternate,d=l.stateNode;if(u!==null&&u===r)break;l.tag===5&&d!==null&&(l=d,s?(u=ul(n,i),u!=null&&o.unshift(yl(n,u,l))):s||(u=ul(n,i),u!=null&&o.push(yl(n,u,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var mT=/\r\n?/g,gT=/\u0000|\uFFFD/g;function zy(t){return(typeof t=="string"?t:""+t).replace(mT,`
`).replace(gT,"")}function jc(t,e,n){if(e=zy(e),zy(t)!==e&&n)throw Error(X(425))}function Au(){}var Hf=null,qf=null;function Wf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Gf=typeof setTimeout=="function"?setTimeout:void 0,yT=typeof clearTimeout=="function"?clearTimeout:void 0,Uy=typeof Promise=="function"?Promise:void 0,vT=typeof queueMicrotask=="function"?queueMicrotask:typeof Uy<"u"?function(t){return Uy.resolve(null).then(t).catch(wT)}:Gf;function wT(t){setTimeout(function(){throw t})}function jh(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),fl(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);fl(e)}function Es(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function By(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ta=Math.random().toString(36).slice(2),lr="__reactFiber$"+ta,vl="__reactProps$"+ta,Dr="__reactContainer$"+ta,Kf="__reactEvents$"+ta,xT="__reactListeners$"+ta,bT="__reactHandles$"+ta;function hi(t){var e=t[lr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Dr]||n[lr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=By(t);t!==null;){if(n=t[lr])return n;t=By(t)}return e}t=n,n=t.parentNode}return null}function Bl(t){return t=t[lr]||t[Dr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function uo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(X(33))}function Id(t){return t[vl]||null}var Qf=[],ho=-1;function qs(t){return{current:t}}function ze(t){0>ho||(t.current=Qf[ho],Qf[ho]=null,ho--)}function Oe(t,e){ho++,Qf[ho]=t.current,t.current=e}var Os={},Vt=qs(Os),nn=qs(!1),wi=Os;function Lo(t,e){var n=t.type.contextTypes;if(!n)return Os;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function rn(t){return t=t.childContextTypes,t!=null}function Pu(){ze(nn),ze(Vt)}function $y(t,e,n){if(Vt.current!==Os)throw Error(X(168));Oe(Vt,e),Oe(nn,n)}function A1(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(X(108,iS(t)||"Unknown",s));return We({},n,r)}function ju(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Os,wi=Vt.current,Oe(Vt,t),Oe(nn,nn.current),!0}function Hy(t,e,n){var r=t.stateNode;if(!r)throw Error(X(169));n?(t=A1(t,e,wi),r.__reactInternalMemoizedMergedChildContext=t,ze(nn),ze(Vt),Oe(Vt,t)):ze(nn),Oe(nn,n)}var Cr=null,kd=!1,Rh=!1;function P1(t){Cr===null?Cr=[t]:Cr.push(t)}function _T(t){kd=!0,P1(t)}function Ws(){if(!Rh&&Cr!==null){Rh=!0;var t=0,e=Ae;try{var n=Cr;for(Ae=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Cr=null,kd=!1}catch(s){throw Cr!==null&&(Cr=Cr.slice(t+1)),n1(lm,Ws),s}finally{Ae=e,Rh=!1}}return null}var fo=[],po=0,Ru=null,Mu=0,In=[],kn=0,xi=null,Nr=1,Ar="";function li(t,e){fo[po++]=Mu,fo[po++]=Ru,Ru=t,Mu=e}function j1(t,e,n){In[kn++]=Nr,In[kn++]=Ar,In[kn++]=xi,xi=t;var r=Nr;t=Ar;var s=32-qn(r)-1;r&=~(1<<s),n+=1;var i=32-qn(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,Nr=1<<32-qn(e)+s|n<<s|r,Ar=i+t}else Nr=1<<i|n<<s|r,Ar=t}function ym(t){t.return!==null&&(li(t,1),j1(t,1,0))}function vm(t){for(;t===Ru;)Ru=fo[--po],fo[po]=null,Mu=fo[--po],fo[po]=null;for(;t===xi;)xi=In[--kn],In[kn]=null,Ar=In[--kn],In[kn]=null,Nr=In[--kn],In[kn]=null}var yn=null,gn=null,Be=!1,Un=null;function R1(t,e){var n=Nn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function qy(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,yn=t,gn=Es(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,yn=t,gn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=xi!==null?{id:Nr,overflow:Ar}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Nn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,yn=t,gn=null,!0):!1;default:return!1}}function Yf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Xf(t){if(Be){var e=gn;if(e){var n=e;if(!qy(t,e)){if(Yf(t))throw Error(X(418));e=Es(n.nextSibling);var r=yn;e&&qy(t,e)?R1(r,n):(t.flags=t.flags&-4097|2,Be=!1,yn=t)}}else{if(Yf(t))throw Error(X(418));t.flags=t.flags&-4097|2,Be=!1,yn=t}}}function Wy(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;yn=t}function Rc(t){if(t!==yn)return!1;if(!Be)return Wy(t),Be=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Wf(t.type,t.memoizedProps)),e&&(e=gn)){if(Yf(t))throw M1(),Error(X(418));for(;e;)R1(t,e),e=Es(e.nextSibling)}if(Wy(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(X(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){gn=Es(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}gn=null}}else gn=yn?Es(t.stateNode.nextSibling):null;return!0}function M1(){for(var t=gn;t;)t=Es(t.nextSibling)}function Do(){gn=yn=null,Be=!1}function wm(t){Un===null?Un=[t]:Un.push(t)}var ET=Br.ReactCurrentBatchConfig;function Sa(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(X(309));var r=n.stateNode}if(!r)throw Error(X(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var l=s.refs;o===null?delete l[i]:l[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(X(284));if(!n._owner)throw Error(X(290,t))}return t}function Mc(t,e){throw t=Object.prototype.toString.call(e),Error(X(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Gy(t){var e=t._init;return e(t._payload)}function L1(t){function e(_,g){if(t){var w=_.deletions;w===null?(_.deletions=[g],_.flags|=16):w.push(g)}}function n(_,g){if(!t)return null;for(;g!==null;)e(_,g),g=g.sibling;return null}function r(_,g){for(_=new Map;g!==null;)g.key!==null?_.set(g.key,g):_.set(g.index,g),g=g.sibling;return _}function s(_,g){return _=ks(_,g),_.index=0,_.sibling=null,_}function i(_,g,w){return _.index=w,t?(w=_.alternate,w!==null?(w=w.index,w<g?(_.flags|=2,g):w):(_.flags|=2,g)):(_.flags|=1048576,g)}function o(_){return t&&_.alternate===null&&(_.flags|=2),_}function l(_,g,w,I){return g===null||g.tag!==6?(g=zh(w,_.mode,I),g.return=_,g):(g=s(g,w),g.return=_,g)}function u(_,g,w,I){var O=w.type;return O===oo?h(_,g,w.props.children,I,w.key):g!==null&&(g.elementType===O||typeof O=="object"&&O!==null&&O.$$typeof===os&&Gy(O)===g.type)?(I=s(g,w.props),I.ref=Sa(_,g,w),I.return=_,I):(I=lu(w.type,w.key,w.props,null,_.mode,I),I.ref=Sa(_,g,w),I.return=_,I)}function d(_,g,w,I){return g===null||g.tag!==4||g.stateNode.containerInfo!==w.containerInfo||g.stateNode.implementation!==w.implementation?(g=Uh(w,_.mode,I),g.return=_,g):(g=s(g,w.children||[]),g.return=_,g)}function h(_,g,w,I,O){return g===null||g.tag!==7?(g=yi(w,_.mode,I,O),g.return=_,g):(g=s(g,w),g.return=_,g)}function f(_,g,w){if(typeof g=="string"&&g!==""||typeof g=="number")return g=zh(""+g,_.mode,w),g.return=_,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ec:return w=lu(g.type,g.key,g.props,null,_.mode,w),w.ref=Sa(_,null,g),w.return=_,w;case io:return g=Uh(g,_.mode,w),g.return=_,g;case os:var I=g._init;return f(_,I(g._payload),w)}if(ja(g)||wa(g))return g=yi(g,_.mode,w,null),g.return=_,g;Mc(_,g)}return null}function m(_,g,w,I){var O=g!==null?g.key:null;if(typeof w=="string"&&w!==""||typeof w=="number")return O!==null?null:l(_,g,""+w,I);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Ec:return w.key===O?u(_,g,w,I):null;case io:return w.key===O?d(_,g,w,I):null;case os:return O=w._init,m(_,g,O(w._payload),I)}if(ja(w)||wa(w))return O!==null?null:h(_,g,w,I,null);Mc(_,w)}return null}function b(_,g,w,I,O){if(typeof I=="string"&&I!==""||typeof I=="number")return _=_.get(w)||null,l(g,_,""+I,O);if(typeof I=="object"&&I!==null){switch(I.$$typeof){case Ec:return _=_.get(I.key===null?w:I.key)||null,u(g,_,I,O);case io:return _=_.get(I.key===null?w:I.key)||null,d(g,_,I,O);case os:var L=I._init;return b(_,g,w,L(I._payload),O)}if(ja(I)||wa(I))return _=_.get(w)||null,h(g,_,I,O,null);Mc(g,I)}return null}function E(_,g,w,I){for(var O=null,L=null,S=g,v=g=0,x=null;S!==null&&v<w.length;v++){S.index>v?(x=S,S=null):x=S.sibling;var C=m(_,S,w[v],I);if(C===null){S===null&&(S=x);break}t&&S&&C.alternate===null&&e(_,S),g=i(C,g,v),L===null?O=C:L.sibling=C,L=C,S=x}if(v===w.length)return n(_,S),Be&&li(_,v),O;if(S===null){for(;v<w.length;v++)S=f(_,w[v],I),S!==null&&(g=i(S,g,v),L===null?O=S:L.sibling=S,L=S);return Be&&li(_,v),O}for(S=r(_,S);v<w.length;v++)x=b(S,_,v,w[v],I),x!==null&&(t&&x.alternate!==null&&S.delete(x.key===null?v:x.key),g=i(x,g,v),L===null?O=x:L.sibling=x,L=x);return t&&S.forEach(function(N){return e(_,N)}),Be&&li(_,v),O}function P(_,g,w,I){var O=wa(w);if(typeof O!="function")throw Error(X(150));if(w=O.call(w),w==null)throw Error(X(151));for(var L=O=null,S=g,v=g=0,x=null,C=w.next();S!==null&&!C.done;v++,C=w.next()){S.index>v?(x=S,S=null):x=S.sibling;var N=m(_,S,C.value,I);if(N===null){S===null&&(S=x);break}t&&S&&N.alternate===null&&e(_,S),g=i(N,g,v),L===null?O=N:L.sibling=N,L=N,S=x}if(C.done)return n(_,S),Be&&li(_,v),O;if(S===null){for(;!C.done;v++,C=w.next())C=f(_,C.value,I),C!==null&&(g=i(C,g,v),L===null?O=C:L.sibling=C,L=C);return Be&&li(_,v),O}for(S=r(_,S);!C.done;v++,C=w.next())C=b(S,_,v,C.value,I),C!==null&&(t&&C.alternate!==null&&S.delete(C.key===null?v:C.key),g=i(C,g,v),L===null?O=C:L.sibling=C,L=C);return t&&S.forEach(function(M){return e(_,M)}),Be&&li(_,v),O}function j(_,g,w,I){if(typeof w=="object"&&w!==null&&w.type===oo&&w.key===null&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case Ec:e:{for(var O=w.key,L=g;L!==null;){if(L.key===O){if(O=w.type,O===oo){if(L.tag===7){n(_,L.sibling),g=s(L,w.props.children),g.return=_,_=g;break e}}else if(L.elementType===O||typeof O=="object"&&O!==null&&O.$$typeof===os&&Gy(O)===L.type){n(_,L.sibling),g=s(L,w.props),g.ref=Sa(_,L,w),g.return=_,_=g;break e}n(_,L);break}else e(_,L);L=L.sibling}w.type===oo?(g=yi(w.props.children,_.mode,I,w.key),g.return=_,_=g):(I=lu(w.type,w.key,w.props,null,_.mode,I),I.ref=Sa(_,g,w),I.return=_,_=I)}return o(_);case io:e:{for(L=w.key;g!==null;){if(g.key===L)if(g.tag===4&&g.stateNode.containerInfo===w.containerInfo&&g.stateNode.implementation===w.implementation){n(_,g.sibling),g=s(g,w.children||[]),g.return=_,_=g;break e}else{n(_,g);break}else e(_,g);g=g.sibling}g=Uh(w,_.mode,I),g.return=_,_=g}return o(_);case os:return L=w._init,j(_,g,L(w._payload),I)}if(ja(w))return E(_,g,w,I);if(wa(w))return P(_,g,w,I);Mc(_,w)}return typeof w=="string"&&w!==""||typeof w=="number"?(w=""+w,g!==null&&g.tag===6?(n(_,g.sibling),g=s(g,w),g.return=_,_=g):(n(_,g),g=zh(w,_.mode,I),g.return=_,_=g),o(_)):n(_,g)}return j}var Oo=L1(!0),D1=L1(!1),Lu=qs(null),Du=null,mo=null,xm=null;function bm(){xm=mo=Du=null}function _m(t){var e=Lu.current;ze(Lu),t._currentValue=e}function Jf(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function To(t,e){Du=t,xm=mo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(tn=!0),t.firstContext=null)}function jn(t){var e=t._currentValue;if(xm!==t)if(t={context:t,memoizedValue:e,next:null},mo===null){if(Du===null)throw Error(X(308));mo=t,Du.dependencies={lanes:0,firstContext:t}}else mo=mo.next=t;return e}var fi=null;function Em(t){fi===null?fi=[t]:fi.push(t)}function O1(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,Em(e)):(n.next=s.next,s.next=n),e.interleaved=n,Or(t,r)}function Or(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var as=!1;function Sm(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function V1(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Rr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ss(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,ke&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,Or(t,n)}return s=r.interleaved,s===null?(e.next=e,Em(r)):(e.next=s.next,s.next=e),r.interleaved=e,Or(t,n)}function nu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,cm(t,n)}}function Ky(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Ou(t,e,n,r){var s=t.updateQueue;as=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,l=s.shared.pending;if(l!==null){s.shared.pending=null;var u=l,d=u.next;u.next=null,o===null?i=d:o.next=d,o=u;var h=t.alternate;h!==null&&(h=h.updateQueue,l=h.lastBaseUpdate,l!==o&&(l===null?h.firstBaseUpdate=d:l.next=d,h.lastBaseUpdate=u))}if(i!==null){var f=s.baseState;o=0,h=d=u=null,l=i;do{var m=l.lane,b=l.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:b,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var E=t,P=l;switch(m=e,b=n,P.tag){case 1:if(E=P.payload,typeof E=="function"){f=E.call(b,f,m);break e}f=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=P.payload,m=typeof E=="function"?E.call(b,f,m):E,m==null)break e;f=We({},f,m);break e;case 2:as=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,m=s.effects,m===null?s.effects=[l]:m.push(l))}else b={eventTime:b,lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},h===null?(d=h=b,u=f):h=h.next=b,o|=m;if(l=l.next,l===null){if(l=s.shared.pending,l===null)break;m=l,l=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(1);if(h===null&&(u=f),s.baseState=u,s.firstBaseUpdate=d,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);_i|=o,t.lanes=o,t.memoizedState=f}}function Qy(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(X(191,s));s.call(r)}}}var $l={},dr=qs($l),wl=qs($l),xl=qs($l);function pi(t){if(t===$l)throw Error(X(174));return t}function Tm(t,e){switch(Oe(xl,e),Oe(wl,t),Oe(dr,$l),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:jf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=jf(e,t)}ze(dr),Oe(dr,e)}function Vo(){ze(dr),ze(wl),ze(xl)}function F1(t){pi(xl.current);var e=pi(dr.current),n=jf(e,t.type);e!==n&&(Oe(wl,t),Oe(dr,n))}function Im(t){wl.current===t&&(ze(dr),ze(wl))}var He=qs(0);function Vu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Mh=[];function km(){for(var t=0;t<Mh.length;t++)Mh[t]._workInProgressVersionPrimary=null;Mh.length=0}var ru=Br.ReactCurrentDispatcher,Lh=Br.ReactCurrentBatchConfig,bi=0,qe=null,ct=null,yt=null,Fu=!1,Ga=!1,bl=0,ST=0;function Pt(){throw Error(X(321))}function Cm(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Kn(t[n],e[n]))return!1;return!0}function Nm(t,e,n,r,s,i){if(bi=i,qe=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ru.current=t===null||t.memoizedState===null?CT:NT,t=n(r,s),Ga){i=0;do{if(Ga=!1,bl=0,25<=i)throw Error(X(301));i+=1,yt=ct=null,e.updateQueue=null,ru.current=AT,t=n(r,s)}while(Ga)}if(ru.current=zu,e=ct!==null&&ct.next!==null,bi=0,yt=ct=qe=null,Fu=!1,e)throw Error(X(300));return t}function Am(){var t=bl!==0;return bl=0,t}function or(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yt===null?qe.memoizedState=yt=t:yt=yt.next=t,yt}function Rn(){if(ct===null){var t=qe.alternate;t=t!==null?t.memoizedState:null}else t=ct.next;var e=yt===null?qe.memoizedState:yt.next;if(e!==null)yt=e,ct=t;else{if(t===null)throw Error(X(310));ct=t,t={memoizedState:ct.memoizedState,baseState:ct.baseState,baseQueue:ct.baseQueue,queue:ct.queue,next:null},yt===null?qe.memoizedState=yt=t:yt=yt.next=t}return yt}function _l(t,e){return typeof e=="function"?e(t):e}function Dh(t){var e=Rn(),n=e.queue;if(n===null)throw Error(X(311));n.lastRenderedReducer=t;var r=ct,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var l=o=null,u=null,d=i;do{var h=d.lane;if((bi&h)===h)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var f={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(l=u=f,o=r):u=u.next=f,qe.lanes|=h,_i|=h}d=d.next}while(d!==null&&d!==i);u===null?o=r:u.next=l,Kn(r,e.memoizedState)||(tn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=u,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,qe.lanes|=i,_i|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Oh(t){var e=Rn(),n=e.queue;if(n===null)throw Error(X(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);Kn(i,e.memoizedState)||(tn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function z1(){}function U1(t,e){var n=qe,r=Rn(),s=e(),i=!Kn(r.memoizedState,s);if(i&&(r.memoizedState=s,tn=!0),r=r.queue,Pm(H1.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||yt!==null&&yt.memoizedState.tag&1){if(n.flags|=2048,El(9,$1.bind(null,n,r,s,e),void 0,null),wt===null)throw Error(X(349));bi&30||B1(n,e,s)}return s}function B1(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=qe.updateQueue,e===null?(e={lastEffect:null,stores:null},qe.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function $1(t,e,n,r){e.value=n,e.getSnapshot=r,q1(e)&&W1(t)}function H1(t,e,n){return n(function(){q1(e)&&W1(t)})}function q1(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Kn(t,n)}catch{return!0}}function W1(t){var e=Or(t,1);e!==null&&Wn(e,t,1,-1)}function Yy(t){var e=or();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_l,lastRenderedState:t},e.queue=t,t=t.dispatch=kT.bind(null,qe,t),[e.memoizedState,t]}function El(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=qe.updateQueue,e===null?(e={lastEffect:null,stores:null},qe.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function G1(){return Rn().memoizedState}function su(t,e,n,r){var s=or();qe.flags|=t,s.memoizedState=El(1|e,n,void 0,r===void 0?null:r)}function Cd(t,e,n,r){var s=Rn();r=r===void 0?null:r;var i=void 0;if(ct!==null){var o=ct.memoizedState;if(i=o.destroy,r!==null&&Cm(r,o.deps)){s.memoizedState=El(e,n,i,r);return}}qe.flags|=t,s.memoizedState=El(1|e,n,i,r)}function Xy(t,e){return su(8390656,8,t,e)}function Pm(t,e){return Cd(2048,8,t,e)}function K1(t,e){return Cd(4,2,t,e)}function Q1(t,e){return Cd(4,4,t,e)}function Y1(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function X1(t,e,n){return n=n!=null?n.concat([t]):null,Cd(4,4,Y1.bind(null,e,t),n)}function jm(){}function J1(t,e){var n=Rn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Cm(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function Z1(t,e){var n=Rn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Cm(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function ex(t,e,n){return bi&21?(Kn(n,e)||(n=i1(),qe.lanes|=n,_i|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,tn=!0),t.memoizedState=n)}function TT(t,e){var n=Ae;Ae=n!==0&&4>n?n:4,t(!0);var r=Lh.transition;Lh.transition={};try{t(!1),e()}finally{Ae=n,Lh.transition=r}}function tx(){return Rn().memoizedState}function IT(t,e,n){var r=Is(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},nx(t))rx(e,n);else if(n=O1(t,e,n,r),n!==null){var s=Wt();Wn(n,t,r,s),sx(n,e,r)}}function kT(t,e,n){var r=Is(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(nx(t))rx(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,l=i(o,n);if(s.hasEagerState=!0,s.eagerState=l,Kn(l,o)){var u=e.interleaved;u===null?(s.next=s,Em(e)):(s.next=u.next,u.next=s),e.interleaved=s;return}}catch{}finally{}n=O1(t,e,s,r),n!==null&&(s=Wt(),Wn(n,t,r,s),sx(n,e,r))}}function nx(t){var e=t.alternate;return t===qe||e!==null&&e===qe}function rx(t,e){Ga=Fu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function sx(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,cm(t,n)}}var zu={readContext:jn,useCallback:Pt,useContext:Pt,useEffect:Pt,useImperativeHandle:Pt,useInsertionEffect:Pt,useLayoutEffect:Pt,useMemo:Pt,useReducer:Pt,useRef:Pt,useState:Pt,useDebugValue:Pt,useDeferredValue:Pt,useTransition:Pt,useMutableSource:Pt,useSyncExternalStore:Pt,useId:Pt,unstable_isNewReconciler:!1},CT={readContext:jn,useCallback:function(t,e){return or().memoizedState=[t,e===void 0?null:e],t},useContext:jn,useEffect:Xy,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,su(4194308,4,Y1.bind(null,e,t),n)},useLayoutEffect:function(t,e){return su(4194308,4,t,e)},useInsertionEffect:function(t,e){return su(4,2,t,e)},useMemo:function(t,e){var n=or();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=or();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=IT.bind(null,qe,t),[r.memoizedState,t]},useRef:function(t){var e=or();return t={current:t},e.memoizedState=t},useState:Yy,useDebugValue:jm,useDeferredValue:function(t){return or().memoizedState=t},useTransition:function(){var t=Yy(!1),e=t[0];return t=TT.bind(null,t[1]),or().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=qe,s=or();if(Be){if(n===void 0)throw Error(X(407));n=n()}else{if(n=e(),wt===null)throw Error(X(349));bi&30||B1(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,Xy(H1.bind(null,r,i,t),[t]),r.flags|=2048,El(9,$1.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=or(),e=wt.identifierPrefix;if(Be){var n=Ar,r=Nr;n=(r&~(1<<32-qn(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=bl++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=ST++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},NT={readContext:jn,useCallback:J1,useContext:jn,useEffect:Pm,useImperativeHandle:X1,useInsertionEffect:K1,useLayoutEffect:Q1,useMemo:Z1,useReducer:Dh,useRef:G1,useState:function(){return Dh(_l)},useDebugValue:jm,useDeferredValue:function(t){var e=Rn();return ex(e,ct.memoizedState,t)},useTransition:function(){var t=Dh(_l)[0],e=Rn().memoizedState;return[t,e]},useMutableSource:z1,useSyncExternalStore:U1,useId:tx,unstable_isNewReconciler:!1},AT={readContext:jn,useCallback:J1,useContext:jn,useEffect:Pm,useImperativeHandle:X1,useInsertionEffect:K1,useLayoutEffect:Q1,useMemo:Z1,useReducer:Oh,useRef:G1,useState:function(){return Oh(_l)},useDebugValue:jm,useDeferredValue:function(t){var e=Rn();return ct===null?e.memoizedState=t:ex(e,ct.memoizedState,t)},useTransition:function(){var t=Oh(_l)[0],e=Rn().memoizedState;return[t,e]},useMutableSource:z1,useSyncExternalStore:U1,useId:tx,unstable_isNewReconciler:!1};function Fn(t,e){if(t&&t.defaultProps){e=We({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Zf(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:We({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Nd={isMounted:function(t){return(t=t._reactInternals)?Ai(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=Wt(),s=Is(t),i=Rr(r,s);i.payload=e,n!=null&&(i.callback=n),e=Ss(t,i,s),e!==null&&(Wn(e,t,s,r),nu(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=Wt(),s=Is(t),i=Rr(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=Ss(t,i,s),e!==null&&(Wn(e,t,s,r),nu(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Wt(),r=Is(t),s=Rr(n,r);s.tag=2,e!=null&&(s.callback=e),e=Ss(t,s,r),e!==null&&(Wn(e,t,r,n),nu(e,t,r))}};function Jy(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!ml(n,r)||!ml(s,i):!0}function ix(t,e,n){var r=!1,s=Os,i=e.contextType;return typeof i=="object"&&i!==null?i=jn(i):(s=rn(e)?wi:Vt.current,r=e.contextTypes,i=(r=r!=null)?Lo(t,s):Os),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Nd,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function Zy(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Nd.enqueueReplaceState(e,e.state,null)}function ep(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},Sm(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=jn(i):(i=rn(e)?wi:Vt.current,s.context=Lo(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(Zf(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Nd.enqueueReplaceState(s,s.state,null),Ou(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function Fo(t,e){try{var n="",r=e;do n+=sS(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function Vh(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function tp(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var PT=typeof WeakMap=="function"?WeakMap:Map;function ox(t,e,n){n=Rr(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){Bu||(Bu=!0,dp=r),tp(t,e)},n}function ax(t,e,n){n=Rr(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){tp(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){tp(t,e),typeof r!="function"&&(Ts===null?Ts=new Set([this]):Ts.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function ev(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new PT;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=qT.bind(null,t,e,n),e.then(t,t))}function tv(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function nv(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Rr(-1,1),e.tag=2,Ss(n,e,1))),n.lanes|=1),t)}var jT=Br.ReactCurrentOwner,tn=!1;function Ht(t,e,n,r){e.child=t===null?D1(e,null,n,r):Oo(e,t.child,n,r)}function rv(t,e,n,r,s){n=n.render;var i=e.ref;return To(e,s),r=Nm(t,e,n,r,i,s),n=Am(),t!==null&&!tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Vr(t,e,s)):(Be&&n&&ym(e),e.flags|=1,Ht(t,e,r,s),e.child)}function sv(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!zm(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,lx(t,e,i,r,s)):(t=lu(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:ml,n(o,r)&&t.ref===e.ref)return Vr(t,e,s)}return e.flags|=1,t=ks(i,r),t.ref=e.ref,t.return=e,e.child=t}function lx(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(ml(i,r)&&t.ref===e.ref)if(tn=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(tn=!0);else return e.lanes=t.lanes,Vr(t,e,s)}return np(t,e,n,r,s)}function cx(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Oe(yo,fn),fn|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Oe(yo,fn),fn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Oe(yo,fn),fn|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,Oe(yo,fn),fn|=r;return Ht(t,e,s,n),e.child}function ux(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function np(t,e,n,r,s){var i=rn(n)?wi:Vt.current;return i=Lo(e,i),To(e,s),n=Nm(t,e,n,r,i,s),r=Am(),t!==null&&!tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Vr(t,e,s)):(Be&&r&&ym(e),e.flags|=1,Ht(t,e,n,s),e.child)}function iv(t,e,n,r,s){if(rn(n)){var i=!0;ju(e)}else i=!1;if(To(e,s),e.stateNode===null)iu(t,e),ix(e,n,r),ep(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var u=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=jn(d):(d=rn(n)?wi:Vt.current,d=Lo(e,d));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||u!==d)&&Zy(e,o,r,d),as=!1;var m=e.memoizedState;o.state=m,Ou(e,r,o,s),u=e.memoizedState,l!==r||m!==u||nn.current||as?(typeof h=="function"&&(Zf(e,n,h,r),u=e.memoizedState),(l=as||Jy(e,n,l,r,m,u,d))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=u),o.props=r,o.state=u,o.context=d,r=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,V1(t,e),l=e.memoizedProps,d=e.type===e.elementType?l:Fn(e.type,l),o.props=d,f=e.pendingProps,m=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=jn(u):(u=rn(n)?wi:Vt.current,u=Lo(e,u));var b=n.getDerivedStateFromProps;(h=typeof b=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==f||m!==u)&&Zy(e,o,r,u),as=!1,m=e.memoizedState,o.state=m,Ou(e,r,o,s);var E=e.memoizedState;l!==f||m!==E||nn.current||as?(typeof b=="function"&&(Zf(e,n,b,r),E=e.memoizedState),(d=as||Jy(e,n,d,r,m,E,u)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,E,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,E,u)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=E),o.props=r,o.state=E,o.context=u,r=d):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),r=!1)}return rp(t,e,n,r,i,s)}function rp(t,e,n,r,s,i){ux(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&Hy(e,n,!1),Vr(t,e,i);r=e.stateNode,jT.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=Oo(e,t.child,null,i),e.child=Oo(e,null,l,i)):Ht(t,e,l,i),e.memoizedState=r.state,s&&Hy(e,n,!0),e.child}function dx(t){var e=t.stateNode;e.pendingContext?$y(t,e.pendingContext,e.pendingContext!==e.context):e.context&&$y(t,e.context,!1),Tm(t,e.containerInfo)}function ov(t,e,n,r,s){return Do(),wm(s),e.flags|=256,Ht(t,e,n,r),e.child}var sp={dehydrated:null,treeContext:null,retryLane:0};function ip(t){return{baseLanes:t,cachePool:null,transitions:null}}function hx(t,e,n){var r=e.pendingProps,s=He.current,i=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(s&2)!==0),l?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Oe(He,s&1),t===null)return Xf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=jd(o,r,0,null),t=yi(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=ip(n),e.memoizedState=sp,t):Rm(e,o));if(s=t.memoizedState,s!==null&&(l=s.dehydrated,l!==null))return RT(t,e,o,r,l,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,l=s.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=u,e.deletions=null):(r=ks(s,u),r.subtreeFlags=s.subtreeFlags&14680064),l!==null?i=ks(l,i):(i=yi(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?ip(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=sp,r}return i=t.child,t=i.sibling,r=ks(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Rm(t,e){return e=jd({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Lc(t,e,n,r){return r!==null&&wm(r),Oo(e,t.child,null,n),t=Rm(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function RT(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=Vh(Error(X(422))),Lc(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=jd({mode:"visible",children:r.children},s,0,null),i=yi(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&Oo(e,t.child,null,o),e.child.memoizedState=ip(o),e.memoizedState=sp,i);if(!(e.mode&1))return Lc(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var l=r.dgst;return r=l,i=Error(X(419)),r=Vh(i,r,void 0),Lc(t,e,o,r)}if(l=(o&t.childLanes)!==0,tn||l){if(r=wt,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,Or(t,s),Wn(r,t,s,-1))}return Fm(),r=Vh(Error(X(421))),Lc(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=WT.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,gn=Es(s.nextSibling),yn=e,Be=!0,Un=null,t!==null&&(In[kn++]=Nr,In[kn++]=Ar,In[kn++]=xi,Nr=t.id,Ar=t.overflow,xi=e),e=Rm(e,r.children),e.flags|=4096,e)}function av(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Jf(t.return,e,n)}function Fh(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function fx(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(Ht(t,e,r.children,n),r=He.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&av(t,n,e);else if(t.tag===19)av(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Oe(He,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&Vu(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Fh(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&Vu(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Fh(e,!0,n,null,i);break;case"together":Fh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function iu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Vr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),_i|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(X(153));if(e.child!==null){for(t=e.child,n=ks(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ks(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function MT(t,e,n){switch(e.tag){case 3:dx(e),Do();break;case 5:F1(e);break;case 1:rn(e.type)&&ju(e);break;case 4:Tm(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;Oe(Lu,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Oe(He,He.current&1),e.flags|=128,null):n&e.child.childLanes?hx(t,e,n):(Oe(He,He.current&1),t=Vr(t,e,n),t!==null?t.sibling:null);Oe(He,He.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return fx(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Oe(He,He.current),r)break;return null;case 22:case 23:return e.lanes=0,cx(t,e,n)}return Vr(t,e,n)}var px,op,mx,gx;px=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};op=function(){};mx=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,pi(dr.current);var i=null;switch(n){case"input":s=Cf(t,s),r=Cf(t,r),i=[];break;case"select":s=We({},s,{value:void 0}),r=We({},r,{value:void 0}),i=[];break;case"textarea":s=Pf(t,s),r=Pf(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Au)}Rf(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var l=s[d];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(ll.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var u=r[d];if(l=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&u!==l&&(u!=null||l!=null))if(d==="style")if(l){for(o in l)!l.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&l[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(i||(i=[]),i.push(d,n)),n=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(i=i||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(ll.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&Fe("scroll",t),i||l===u||(i=[])):(i=i||[]).push(d,u))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};gx=function(t,e,n,r){n!==r&&(e.flags|=4)};function Ta(t,e){if(!Be)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function jt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function LT(t,e,n){var r=e.pendingProps;switch(vm(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return jt(e),null;case 1:return rn(e.type)&&Pu(),jt(e),null;case 3:return r=e.stateNode,Vo(),ze(nn),ze(Vt),km(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Rc(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Un!==null&&(pp(Un),Un=null))),op(t,e),jt(e),null;case 5:Im(e);var s=pi(xl.current);if(n=e.type,t!==null&&e.stateNode!=null)mx(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(X(166));return jt(e),null}if(t=pi(dr.current),Rc(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[lr]=e,r[vl]=i,t=(e.mode&1)!==0,n){case"dialog":Fe("cancel",r),Fe("close",r);break;case"iframe":case"object":case"embed":Fe("load",r);break;case"video":case"audio":for(s=0;s<Ma.length;s++)Fe(Ma[s],r);break;case"source":Fe("error",r);break;case"img":case"image":case"link":Fe("error",r),Fe("load",r);break;case"details":Fe("toggle",r);break;case"input":gy(r,i),Fe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Fe("invalid",r);break;case"textarea":vy(r,i),Fe("invalid",r)}Rf(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var l=i[o];o==="children"?typeof l=="string"?r.textContent!==l&&(i.suppressHydrationWarning!==!0&&jc(r.textContent,l,t),s=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(i.suppressHydrationWarning!==!0&&jc(r.textContent,l,t),s=["children",""+l]):ll.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&Fe("scroll",r)}switch(n){case"input":Sc(r),yy(r,i,!0);break;case"textarea":Sc(r),wy(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Au)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Hw(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[lr]=e,t[vl]=r,px(t,e,!1,!1),e.stateNode=t;e:{switch(o=Mf(n,r),n){case"dialog":Fe("cancel",t),Fe("close",t),s=r;break;case"iframe":case"object":case"embed":Fe("load",t),s=r;break;case"video":case"audio":for(s=0;s<Ma.length;s++)Fe(Ma[s],t);s=r;break;case"source":Fe("error",t),s=r;break;case"img":case"image":case"link":Fe("error",t),Fe("load",t),s=r;break;case"details":Fe("toggle",t),s=r;break;case"input":gy(t,r),s=Cf(t,r),Fe("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=We({},r,{value:void 0}),Fe("invalid",t);break;case"textarea":vy(t,r),s=Pf(t,r),Fe("invalid",t);break;default:s=r}Rf(n,s),l=s;for(i in l)if(l.hasOwnProperty(i)){var u=l[i];i==="style"?Gw(t,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&qw(t,u)):i==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&cl(t,u):typeof u=="number"&&cl(t,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(ll.hasOwnProperty(i)?u!=null&&i==="onScroll"&&Fe("scroll",t):u!=null&&rm(t,i,u,o))}switch(n){case"input":Sc(t),yy(t,r,!1);break;case"textarea":Sc(t),wy(t);break;case"option":r.value!=null&&t.setAttribute("value",""+Ds(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?bo(t,!!r.multiple,i,!1):r.defaultValue!=null&&bo(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Au)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return jt(e),null;case 6:if(t&&e.stateNode!=null)gx(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(X(166));if(n=pi(xl.current),pi(dr.current),Rc(e)){if(r=e.stateNode,n=e.memoizedProps,r[lr]=e,(i=r.nodeValue!==n)&&(t=yn,t!==null))switch(t.tag){case 3:jc(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&jc(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[lr]=e,e.stateNode=r}return jt(e),null;case 13:if(ze(He),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Be&&gn!==null&&e.mode&1&&!(e.flags&128))M1(),Do(),e.flags|=98560,i=!1;else if(i=Rc(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(X(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(X(317));i[lr]=e}else Do(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;jt(e),i=!1}else Un!==null&&(pp(Un),Un=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||He.current&1?dt===0&&(dt=3):Fm())),e.updateQueue!==null&&(e.flags|=4),jt(e),null);case 4:return Vo(),op(t,e),t===null&&gl(e.stateNode.containerInfo),jt(e),null;case 10:return _m(e.type._context),jt(e),null;case 17:return rn(e.type)&&Pu(),jt(e),null;case 19:if(ze(He),i=e.memoizedState,i===null)return jt(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)Ta(i,!1);else{if(dt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Vu(t),o!==null){for(e.flags|=128,Ta(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Oe(He,He.current&1|2),e.child}t=t.sibling}i.tail!==null&&Ze()>zo&&(e.flags|=128,r=!0,Ta(i,!1),e.lanes=4194304)}else{if(!r)if(t=Vu(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ta(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!Be)return jt(e),null}else 2*Ze()-i.renderingStartTime>zo&&n!==1073741824&&(e.flags|=128,r=!0,Ta(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Ze(),e.sibling=null,n=He.current,Oe(He,r?n&1|2:n&1),e):(jt(e),null);case 22:case 23:return Vm(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?fn&1073741824&&(jt(e),e.subtreeFlags&6&&(e.flags|=8192)):jt(e),null;case 24:return null;case 25:return null}throw Error(X(156,e.tag))}function DT(t,e){switch(vm(e),e.tag){case 1:return rn(e.type)&&Pu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Vo(),ze(nn),ze(Vt),km(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Im(e),null;case 13:if(ze(He),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(X(340));Do()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ze(He),null;case 4:return Vo(),null;case 10:return _m(e.type._context),null;case 22:case 23:return Vm(),null;case 24:return null;default:return null}}var Dc=!1,Lt=!1,OT=typeof WeakSet=="function"?WeakSet:Set,re=null;function go(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ye(t,e,r)}else n.current=null}function ap(t,e,n){try{n()}catch(r){Ye(t,e,r)}}var lv=!1;function VT(t,e){if(Hf=ku,t=b1(),gm(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,d=0,h=0,f=t,m=null;t:for(;;){for(var b;f!==n||s!==0&&f.nodeType!==3||(l=o+s),f!==i||r!==0&&f.nodeType!==3||(u=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(b=f.firstChild)!==null;)m=f,f=b;for(;;){if(f===t)break t;if(m===n&&++d===s&&(l=o),m===i&&++h===r&&(u=o),(b=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=b}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(qf={focusedElem:t,selectionRange:n},ku=!1,re=e;re!==null;)if(e=re,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,re=t;else for(;re!==null;){e=re;try{var E=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(E!==null){var P=E.memoizedProps,j=E.memoizedState,_=e.stateNode,g=_.getSnapshotBeforeUpdate(e.elementType===e.type?P:Fn(e.type,P),j);_.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var w=e.stateNode.containerInfo;w.nodeType===1?w.textContent="":w.nodeType===9&&w.documentElement&&w.removeChild(w.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(X(163))}}catch(I){Ye(e,e.return,I)}if(t=e.sibling,t!==null){t.return=e.return,re=t;break}re=e.return}return E=lv,lv=!1,E}function Ka(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&ap(e,n,i)}s=s.next}while(s!==r)}}function Ad(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function lp(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function yx(t){var e=t.alternate;e!==null&&(t.alternate=null,yx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[lr],delete e[vl],delete e[Kf],delete e[xT],delete e[bT])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function vx(t){return t.tag===5||t.tag===3||t.tag===4}function cv(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||vx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function cp(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Au));else if(r!==4&&(t=t.child,t!==null))for(cp(t,e,n),t=t.sibling;t!==null;)cp(t,e,n),t=t.sibling}function up(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(up(t,e,n),t=t.sibling;t!==null;)up(t,e,n),t=t.sibling}var Et=null,zn=!1;function Zr(t,e,n){for(n=n.child;n!==null;)wx(t,e,n),n=n.sibling}function wx(t,e,n){if(ur&&typeof ur.onCommitFiberUnmount=="function")try{ur.onCommitFiberUnmount(_d,n)}catch{}switch(n.tag){case 5:Lt||go(n,e);case 6:var r=Et,s=zn;Et=null,Zr(t,e,n),Et=r,zn=s,Et!==null&&(zn?(t=Et,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Et.removeChild(n.stateNode));break;case 18:Et!==null&&(zn?(t=Et,n=n.stateNode,t.nodeType===8?jh(t.parentNode,n):t.nodeType===1&&jh(t,n),fl(t)):jh(Et,n.stateNode));break;case 4:r=Et,s=zn,Et=n.stateNode.containerInfo,zn=!0,Zr(t,e,n),Et=r,zn=s;break;case 0:case 11:case 14:case 15:if(!Lt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&ap(n,e,o),s=s.next}while(s!==r)}Zr(t,e,n);break;case 1:if(!Lt&&(go(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){Ye(n,e,l)}Zr(t,e,n);break;case 21:Zr(t,e,n);break;case 22:n.mode&1?(Lt=(r=Lt)||n.memoizedState!==null,Zr(t,e,n),Lt=r):Zr(t,e,n);break;default:Zr(t,e,n)}}function uv(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new OT),e.forEach(function(r){var s=GT.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function Vn(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:Et=l.stateNode,zn=!1;break e;case 3:Et=l.stateNode.containerInfo,zn=!0;break e;case 4:Et=l.stateNode.containerInfo,zn=!0;break e}l=l.return}if(Et===null)throw Error(X(160));wx(i,o,s),Et=null,zn=!1;var u=s.alternate;u!==null&&(u.return=null),s.return=null}catch(d){Ye(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)xx(e,t),e=e.sibling}function xx(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Vn(e,t),rr(t),r&4){try{Ka(3,t,t.return),Ad(3,t)}catch(P){Ye(t,t.return,P)}try{Ka(5,t,t.return)}catch(P){Ye(t,t.return,P)}}break;case 1:Vn(e,t),rr(t),r&512&&n!==null&&go(n,n.return);break;case 5:if(Vn(e,t),rr(t),r&512&&n!==null&&go(n,n.return),t.flags&32){var s=t.stateNode;try{cl(s,"")}catch(P){Ye(t,t.return,P)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,l=t.type,u=t.updateQueue;if(t.updateQueue=null,u!==null)try{l==="input"&&i.type==="radio"&&i.name!=null&&Bw(s,i),Mf(l,o);var d=Mf(l,i);for(o=0;o<u.length;o+=2){var h=u[o],f=u[o+1];h==="style"?Gw(s,f):h==="dangerouslySetInnerHTML"?qw(s,f):h==="children"?cl(s,f):rm(s,h,f,d)}switch(l){case"input":Nf(s,i);break;case"textarea":$w(s,i);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var b=i.value;b!=null?bo(s,!!i.multiple,b,!1):m!==!!i.multiple&&(i.defaultValue!=null?bo(s,!!i.multiple,i.defaultValue,!0):bo(s,!!i.multiple,i.multiple?[]:"",!1))}s[vl]=i}catch(P){Ye(t,t.return,P)}}break;case 6:if(Vn(e,t),rr(t),r&4){if(t.stateNode===null)throw Error(X(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(P){Ye(t,t.return,P)}}break;case 3:if(Vn(e,t),rr(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{fl(e.containerInfo)}catch(P){Ye(t,t.return,P)}break;case 4:Vn(e,t),rr(t);break;case 13:Vn(e,t),rr(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Dm=Ze())),r&4&&uv(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Lt=(d=Lt)||h,Vn(e,t),Lt=d):Vn(e,t),rr(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!h&&t.mode&1)for(re=t,h=t.child;h!==null;){for(f=re=h;re!==null;){switch(m=re,b=m.child,m.tag){case 0:case 11:case 14:case 15:Ka(4,m,m.return);break;case 1:go(m,m.return);var E=m.stateNode;if(typeof E.componentWillUnmount=="function"){r=m,n=m.return;try{e=r,E.props=e.memoizedProps,E.state=e.memoizedState,E.componentWillUnmount()}catch(P){Ye(r,n,P)}}break;case 5:go(m,m.return);break;case 22:if(m.memoizedState!==null){hv(f);continue}}b!==null?(b.return=m,re=b):hv(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(l=f.stateNode,u=f.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,l.style.display=Ww("display",o))}catch(P){Ye(t,t.return,P)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=d?"":f.memoizedProps}catch(P){Ye(t,t.return,P)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Vn(e,t),rr(t),r&4&&uv(t);break;case 21:break;default:Vn(e,t),rr(t)}}function rr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(vx(n)){var r=n;break e}n=n.return}throw Error(X(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(cl(s,""),r.flags&=-33);var i=cv(t);up(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,l=cv(t);cp(t,l,o);break;default:throw Error(X(161))}}catch(u){Ye(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function FT(t,e,n){re=t,bx(t)}function bx(t,e,n){for(var r=(t.mode&1)!==0;re!==null;){var s=re,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||Dc;if(!o){var l=s.alternate,u=l!==null&&l.memoizedState!==null||Lt;l=Dc;var d=Lt;if(Dc=o,(Lt=u)&&!d)for(re=s;re!==null;)o=re,u=o.child,o.tag===22&&o.memoizedState!==null?fv(s):u!==null?(u.return=o,re=u):fv(s);for(;i!==null;)re=i,bx(i),i=i.sibling;re=s,Dc=l,Lt=d}dv(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,re=i):dv(t)}}function dv(t){for(;re!==null;){var e=re;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Lt||Ad(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Lt)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:Fn(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&Qy(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Qy(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var u=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&fl(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(X(163))}Lt||e.flags&512&&lp(e)}catch(m){Ye(e,e.return,m)}}if(e===t){re=null;break}if(n=e.sibling,n!==null){n.return=e.return,re=n;break}re=e.return}}function hv(t){for(;re!==null;){var e=re;if(e===t){re=null;break}var n=e.sibling;if(n!==null){n.return=e.return,re=n;break}re=e.return}}function fv(t){for(;re!==null;){var e=re;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ad(4,e)}catch(u){Ye(e,n,u)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(u){Ye(e,s,u)}}var i=e.return;try{lp(e)}catch(u){Ye(e,i,u)}break;case 5:var o=e.return;try{lp(e)}catch(u){Ye(e,o,u)}}}catch(u){Ye(e,e.return,u)}if(e===t){re=null;break}var l=e.sibling;if(l!==null){l.return=e.return,re=l;break}re=e.return}}var zT=Math.ceil,Uu=Br.ReactCurrentDispatcher,Mm=Br.ReactCurrentOwner,Pn=Br.ReactCurrentBatchConfig,ke=0,wt=null,rt=null,Tt=0,fn=0,yo=qs(0),dt=0,Sl=null,_i=0,Pd=0,Lm=0,Qa=null,Jt=null,Dm=0,zo=1/0,kr=null,Bu=!1,dp=null,Ts=null,Oc=!1,gs=null,$u=0,Ya=0,hp=null,ou=-1,au=0;function Wt(){return ke&6?Ze():ou!==-1?ou:ou=Ze()}function Is(t){return t.mode&1?ke&2&&Tt!==0?Tt&-Tt:ET.transition!==null?(au===0&&(au=i1()),au):(t=Ae,t!==0||(t=window.event,t=t===void 0?16:h1(t.type)),t):1}function Wn(t,e,n,r){if(50<Ya)throw Ya=0,hp=null,Error(X(185));zl(t,n,r),(!(ke&2)||t!==wt)&&(t===wt&&(!(ke&2)&&(Pd|=n),dt===4&&cs(t,Tt)),sn(t,r),n===1&&ke===0&&!(e.mode&1)&&(zo=Ze()+500,kd&&Ws()))}function sn(t,e){var n=t.callbackNode;ES(t,e);var r=Iu(t,t===wt?Tt:0);if(r===0)n!==null&&_y(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&_y(n),e===1)t.tag===0?_T(pv.bind(null,t)):P1(pv.bind(null,t)),vT(function(){!(ke&6)&&Ws()}),n=null;else{switch(o1(r)){case 1:n=lm;break;case 4:n=r1;break;case 16:n=Tu;break;case 536870912:n=s1;break;default:n=Tu}n=Nx(n,_x.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function _x(t,e){if(ou=-1,au=0,ke&6)throw Error(X(327));var n=t.callbackNode;if(Io()&&t.callbackNode!==n)return null;var r=Iu(t,t===wt?Tt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=Hu(t,r);else{e=r;var s=ke;ke|=2;var i=Sx();(wt!==t||Tt!==e)&&(kr=null,zo=Ze()+500,gi(t,e));do try{$T();break}catch(l){Ex(t,l)}while(1);bm(),Uu.current=i,ke=s,rt!==null?e=0:(wt=null,Tt=0,e=dt)}if(e!==0){if(e===2&&(s=Ff(t),s!==0&&(r=s,e=fp(t,s))),e===1)throw n=Sl,gi(t,0),cs(t,r),sn(t,Ze()),n;if(e===6)cs(t,r);else{if(s=t.current.alternate,!(r&30)&&!UT(s)&&(e=Hu(t,r),e===2&&(i=Ff(t),i!==0&&(r=i,e=fp(t,i))),e===1))throw n=Sl,gi(t,0),cs(t,r),sn(t,Ze()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(X(345));case 2:ci(t,Jt,kr);break;case 3:if(cs(t,r),(r&130023424)===r&&(e=Dm+500-Ze(),10<e)){if(Iu(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){Wt(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Gf(ci.bind(null,t,Jt,kr),e);break}ci(t,Jt,kr);break;case 4:if(cs(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-qn(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=Ze()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*zT(r/1960))-r,10<r){t.timeoutHandle=Gf(ci.bind(null,t,Jt,kr),r);break}ci(t,Jt,kr);break;case 5:ci(t,Jt,kr);break;default:throw Error(X(329))}}}return sn(t,Ze()),t.callbackNode===n?_x.bind(null,t):null}function fp(t,e){var n=Qa;return t.current.memoizedState.isDehydrated&&(gi(t,e).flags|=256),t=Hu(t,e),t!==2&&(e=Jt,Jt=n,e!==null&&pp(e)),t}function pp(t){Jt===null?Jt=t:Jt.push.apply(Jt,t)}function UT(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!Kn(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function cs(t,e){for(e&=~Lm,e&=~Pd,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-qn(e),r=1<<n;t[n]=-1,e&=~r}}function pv(t){if(ke&6)throw Error(X(327));Io();var e=Iu(t,0);if(!(e&1))return sn(t,Ze()),null;var n=Hu(t,e);if(t.tag!==0&&n===2){var r=Ff(t);r!==0&&(e=r,n=fp(t,r))}if(n===1)throw n=Sl,gi(t,0),cs(t,e),sn(t,Ze()),n;if(n===6)throw Error(X(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ci(t,Jt,kr),sn(t,Ze()),null}function Om(t,e){var n=ke;ke|=1;try{return t(e)}finally{ke=n,ke===0&&(zo=Ze()+500,kd&&Ws())}}function Ei(t){gs!==null&&gs.tag===0&&!(ke&6)&&Io();var e=ke;ke|=1;var n=Pn.transition,r=Ae;try{if(Pn.transition=null,Ae=1,t)return t()}finally{Ae=r,Pn.transition=n,ke=e,!(ke&6)&&Ws()}}function Vm(){fn=yo.current,ze(yo)}function gi(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,yT(n)),rt!==null)for(n=rt.return;n!==null;){var r=n;switch(vm(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Pu();break;case 3:Vo(),ze(nn),ze(Vt),km();break;case 5:Im(r);break;case 4:Vo();break;case 13:ze(He);break;case 19:ze(He);break;case 10:_m(r.type._context);break;case 22:case 23:Vm()}n=n.return}if(wt=t,rt=t=ks(t.current,null),Tt=fn=e,dt=0,Sl=null,Lm=Pd=_i=0,Jt=Qa=null,fi!==null){for(e=0;e<fi.length;e++)if(n=fi[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}fi=null}return t}function Ex(t,e){do{var n=rt;try{if(bm(),ru.current=zu,Fu){for(var r=qe.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Fu=!1}if(bi=0,yt=ct=qe=null,Ga=!1,bl=0,Mm.current=null,n===null||n.return===null){dt=1,Sl=e,rt=null;break}e:{var i=t,o=n.return,l=n,u=e;if(e=Tt,l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,h=l,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var b=tv(o);if(b!==null){b.flags&=-257,nv(b,o,l,i,e),b.mode&1&&ev(i,d,e),e=b,u=d;var E=e.updateQueue;if(E===null){var P=new Set;P.add(u),e.updateQueue=P}else E.add(u);break e}else{if(!(e&1)){ev(i,d,e),Fm();break e}u=Error(X(426))}}else if(Be&&l.mode&1){var j=tv(o);if(j!==null){!(j.flags&65536)&&(j.flags|=256),nv(j,o,l,i,e),wm(Fo(u,l));break e}}i=u=Fo(u,l),dt!==4&&(dt=2),Qa===null?Qa=[i]:Qa.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var _=ox(i,u,e);Ky(i,_);break e;case 1:l=u;var g=i.type,w=i.stateNode;if(!(i.flags&128)&&(typeof g.getDerivedStateFromError=="function"||w!==null&&typeof w.componentDidCatch=="function"&&(Ts===null||!Ts.has(w)))){i.flags|=65536,e&=-e,i.lanes|=e;var I=ax(i,l,e);Ky(i,I);break e}}i=i.return}while(i!==null)}Ix(n)}catch(O){e=O,rt===n&&n!==null&&(rt=n=n.return);continue}break}while(1)}function Sx(){var t=Uu.current;return Uu.current=zu,t===null?zu:t}function Fm(){(dt===0||dt===3||dt===2)&&(dt=4),wt===null||!(_i&268435455)&&!(Pd&268435455)||cs(wt,Tt)}function Hu(t,e){var n=ke;ke|=2;var r=Sx();(wt!==t||Tt!==e)&&(kr=null,gi(t,e));do try{BT();break}catch(s){Ex(t,s)}while(1);if(bm(),ke=n,Uu.current=r,rt!==null)throw Error(X(261));return wt=null,Tt=0,dt}function BT(){for(;rt!==null;)Tx(rt)}function $T(){for(;rt!==null&&!pS();)Tx(rt)}function Tx(t){var e=Cx(t.alternate,t,fn);t.memoizedProps=t.pendingProps,e===null?Ix(t):rt=e,Mm.current=null}function Ix(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=DT(n,e),n!==null){n.flags&=32767,rt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{dt=6,rt=null;return}}else if(n=LT(n,e,fn),n!==null){rt=n;return}if(e=e.sibling,e!==null){rt=e;return}rt=e=t}while(e!==null);dt===0&&(dt=5)}function ci(t,e,n){var r=Ae,s=Pn.transition;try{Pn.transition=null,Ae=1,HT(t,e,n,r)}finally{Pn.transition=s,Ae=r}return null}function HT(t,e,n,r){do Io();while(gs!==null);if(ke&6)throw Error(X(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(X(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(SS(t,i),t===wt&&(rt=wt=null,Tt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Oc||(Oc=!0,Nx(Tu,function(){return Io(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Pn.transition,Pn.transition=null;var o=Ae;Ae=1;var l=ke;ke|=4,Mm.current=null,VT(t,n),xx(n,t),uT(qf),ku=!!Hf,qf=Hf=null,t.current=n,FT(n),mS(),ke=l,Ae=o,Pn.transition=i}else t.current=n;if(Oc&&(Oc=!1,gs=t,$u=s),i=t.pendingLanes,i===0&&(Ts=null),vS(n.stateNode),sn(t,Ze()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Bu)throw Bu=!1,t=dp,dp=null,t;return $u&1&&t.tag!==0&&Io(),i=t.pendingLanes,i&1?t===hp?Ya++:(Ya=0,hp=t):Ya=0,Ws(),null}function Io(){if(gs!==null){var t=o1($u),e=Pn.transition,n=Ae;try{if(Pn.transition=null,Ae=16>t?16:t,gs===null)var r=!1;else{if(t=gs,gs=null,$u=0,ke&6)throw Error(X(331));var s=ke;for(ke|=4,re=t.current;re!==null;){var i=re,o=i.child;if(re.flags&16){var l=i.deletions;if(l!==null){for(var u=0;u<l.length;u++){var d=l[u];for(re=d;re!==null;){var h=re;switch(h.tag){case 0:case 11:case 15:Ka(8,h,i)}var f=h.child;if(f!==null)f.return=h,re=f;else for(;re!==null;){h=re;var m=h.sibling,b=h.return;if(yx(h),h===d){re=null;break}if(m!==null){m.return=b,re=m;break}re=b}}}var E=i.alternate;if(E!==null){var P=E.child;if(P!==null){E.child=null;do{var j=P.sibling;P.sibling=null,P=j}while(P!==null)}}re=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,re=o;else e:for(;re!==null;){if(i=re,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Ka(9,i,i.return)}var _=i.sibling;if(_!==null){_.return=i.return,re=_;break e}re=i.return}}var g=t.current;for(re=g;re!==null;){o=re;var w=o.child;if(o.subtreeFlags&2064&&w!==null)w.return=o,re=w;else e:for(o=g;re!==null;){if(l=re,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:Ad(9,l)}}catch(O){Ye(l,l.return,O)}if(l===o){re=null;break e}var I=l.sibling;if(I!==null){I.return=l.return,re=I;break e}re=l.return}}if(ke=s,Ws(),ur&&typeof ur.onPostCommitFiberRoot=="function")try{ur.onPostCommitFiberRoot(_d,t)}catch{}r=!0}return r}finally{Ae=n,Pn.transition=e}}return!1}function mv(t,e,n){e=Fo(n,e),e=ox(t,e,1),t=Ss(t,e,1),e=Wt(),t!==null&&(zl(t,1,e),sn(t,e))}function Ye(t,e,n){if(t.tag===3)mv(t,t,n);else for(;e!==null;){if(e.tag===3){mv(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ts===null||!Ts.has(r))){t=Fo(n,t),t=ax(e,t,1),e=Ss(e,t,1),t=Wt(),e!==null&&(zl(e,1,t),sn(e,t));break}}e=e.return}}function qT(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=Wt(),t.pingedLanes|=t.suspendedLanes&n,wt===t&&(Tt&n)===n&&(dt===4||dt===3&&(Tt&130023424)===Tt&&500>Ze()-Dm?gi(t,0):Lm|=n),sn(t,e)}function kx(t,e){e===0&&(t.mode&1?(e=kc,kc<<=1,!(kc&130023424)&&(kc=4194304)):e=1);var n=Wt();t=Or(t,e),t!==null&&(zl(t,e,n),sn(t,n))}function WT(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),kx(t,n)}function GT(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(X(314))}r!==null&&r.delete(e),kx(t,n)}var Cx;Cx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||nn.current)tn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return tn=!1,MT(t,e,n);tn=!!(t.flags&131072)}else tn=!1,Be&&e.flags&1048576&&j1(e,Mu,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;iu(t,e),t=e.pendingProps;var s=Lo(e,Vt.current);To(e,n),s=Nm(null,e,r,t,s,n);var i=Am();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,rn(r)?(i=!0,ju(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Sm(e),s.updater=Nd,e.stateNode=s,s._reactInternals=e,ep(e,r,t,n),e=rp(null,e,r,!0,i,n)):(e.tag=0,Be&&i&&ym(e),Ht(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(iu(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=QT(r),t=Fn(r,t),s){case 0:e=np(null,e,r,t,n);break e;case 1:e=iv(null,e,r,t,n);break e;case 11:e=rv(null,e,r,t,n);break e;case 14:e=sv(null,e,r,Fn(r.type,t),n);break e}throw Error(X(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:Fn(r,s),np(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:Fn(r,s),iv(t,e,r,s,n);case 3:e:{if(dx(e),t===null)throw Error(X(387));r=e.pendingProps,i=e.memoizedState,s=i.element,V1(t,e),Ou(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=Fo(Error(X(423)),e),e=ov(t,e,r,n,s);break e}else if(r!==s){s=Fo(Error(X(424)),e),e=ov(t,e,r,n,s);break e}else for(gn=Es(e.stateNode.containerInfo.firstChild),yn=e,Be=!0,Un=null,n=D1(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Do(),r===s){e=Vr(t,e,n);break e}Ht(t,e,r,n)}e=e.child}return e;case 5:return F1(e),t===null&&Xf(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,Wf(r,s)?o=null:i!==null&&Wf(r,i)&&(e.flags|=32),ux(t,e),Ht(t,e,o,n),e.child;case 6:return t===null&&Xf(e),null;case 13:return hx(t,e,n);case 4:return Tm(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Oo(e,null,r,n):Ht(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:Fn(r,s),rv(t,e,r,s,n);case 7:return Ht(t,e,e.pendingProps,n),e.child;case 8:return Ht(t,e,e.pendingProps.children,n),e.child;case 12:return Ht(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,Oe(Lu,r._currentValue),r._currentValue=o,i!==null)if(Kn(i.value,o)){if(i.children===s.children&&!nn.current){e=Vr(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var l=i.dependencies;if(l!==null){o=i.child;for(var u=l.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=Rr(-1,n&-n),u.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?u.next=u:(u.next=h.next,h.next=u),d.pending=u}}i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Jf(i.return,n,e),l.lanes|=n;break}u=u.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(X(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Jf(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}Ht(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,To(e,n),s=jn(s),r=r(s),e.flags|=1,Ht(t,e,r,n),e.child;case 14:return r=e.type,s=Fn(r,e.pendingProps),s=Fn(r.type,s),sv(t,e,r,s,n);case 15:return lx(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:Fn(r,s),iu(t,e),e.tag=1,rn(r)?(t=!0,ju(e)):t=!1,To(e,n),ix(e,r,s),ep(e,r,s,n),rp(null,e,r,!0,t,n);case 19:return fx(t,e,n);case 22:return cx(t,e,n)}throw Error(X(156,e.tag))};function Nx(t,e){return n1(t,e)}function KT(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Nn(t,e,n,r){return new KT(t,e,n,r)}function zm(t){return t=t.prototype,!(!t||!t.isReactComponent)}function QT(t){if(typeof t=="function")return zm(t)?1:0;if(t!=null){if(t=t.$$typeof,t===im)return 11;if(t===om)return 14}return 2}function ks(t,e){var n=t.alternate;return n===null?(n=Nn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function lu(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")zm(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case oo:return yi(n.children,s,i,e);case sm:o=8,s|=8;break;case Sf:return t=Nn(12,n,e,s|2),t.elementType=Sf,t.lanes=i,t;case Tf:return t=Nn(13,n,e,s),t.elementType=Tf,t.lanes=i,t;case If:return t=Nn(19,n,e,s),t.elementType=If,t.lanes=i,t;case Fw:return jd(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ow:o=10;break e;case Vw:o=9;break e;case im:o=11;break e;case om:o=14;break e;case os:o=16,r=null;break e}throw Error(X(130,t==null?t:typeof t,""))}return e=Nn(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function yi(t,e,n,r){return t=Nn(7,t,r,e),t.lanes=n,t}function jd(t,e,n,r){return t=Nn(22,t,r,e),t.elementType=Fw,t.lanes=n,t.stateNode={isHidden:!1},t}function zh(t,e,n){return t=Nn(6,t,null,e),t.lanes=n,t}function Uh(t,e,n){return e=Nn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function YT(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bh(0),this.expirationTimes=bh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bh(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Um(t,e,n,r,s,i,o,l,u){return t=new YT(t,e,n,l,u),e===1?(e=1,i===!0&&(e|=8)):e=0,i=Nn(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sm(i),t}function XT(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:io,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function Ax(t){if(!t)return Os;t=t._reactInternals;e:{if(Ai(t)!==t||t.tag!==1)throw Error(X(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(rn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(X(171))}if(t.tag===1){var n=t.type;if(rn(n))return A1(t,n,e)}return e}function Px(t,e,n,r,s,i,o,l,u){return t=Um(n,r,!0,t,s,i,o,l,u),t.context=Ax(null),n=t.current,r=Wt(),s=Is(n),i=Rr(r,s),i.callback=e??null,Ss(n,i,s),t.current.lanes=s,zl(t,s,r),sn(t,r),t}function Rd(t,e,n,r){var s=e.current,i=Wt(),o=Is(s);return n=Ax(n),e.context===null?e.context=n:e.pendingContext=n,e=Rr(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Ss(s,e,o),t!==null&&(Wn(t,s,o,i),nu(t,s,o)),o}function qu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function gv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Bm(t,e){gv(t,e),(t=t.alternate)&&gv(t,e)}function JT(){return null}var jx=typeof reportError=="function"?reportError:function(t){console.error(t)};function $m(t){this._internalRoot=t}Md.prototype.render=$m.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(X(409));Rd(t,e,null,null)};Md.prototype.unmount=$m.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ei(function(){Rd(null,t,null,null)}),e[Dr]=null}};function Md(t){this._internalRoot=t}Md.prototype.unstable_scheduleHydration=function(t){if(t){var e=c1();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ls.length&&e!==0&&e<ls[n].priority;n++);ls.splice(n,0,t),n===0&&d1(t)}};function Hm(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ld(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function yv(){}function ZT(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=qu(o);i.call(d)}}var o=Px(e,r,t,0,null,!1,!1,"",yv);return t._reactRootContainer=o,t[Dr]=o.current,gl(t.nodeType===8?t.parentNode:t),Ei(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var l=r;r=function(){var d=qu(u);l.call(d)}}var u=Um(t,0,!1,null,null,!1,!1,"",yv);return t._reactRootContainer=u,t[Dr]=u.current,gl(t.nodeType===8?t.parentNode:t),Ei(function(){Rd(e,u,n,r)}),u}function Dd(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var l=s;s=function(){var u=qu(o);l.call(u)}}Rd(e,o,t,s)}else o=ZT(n,e,t,s,r);return qu(o)}a1=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ra(e.pendingLanes);n!==0&&(cm(e,n|1),sn(e,Ze()),!(ke&6)&&(zo=Ze()+500,Ws()))}break;case 13:Ei(function(){var r=Or(t,1);if(r!==null){var s=Wt();Wn(r,t,1,s)}}),Bm(t,1)}};um=function(t){if(t.tag===13){var e=Or(t,134217728);if(e!==null){var n=Wt();Wn(e,t,134217728,n)}Bm(t,134217728)}};l1=function(t){if(t.tag===13){var e=Is(t),n=Or(t,e);if(n!==null){var r=Wt();Wn(n,t,e,r)}Bm(t,e)}};c1=function(){return Ae};u1=function(t,e){var n=Ae;try{return Ae=t,e()}finally{Ae=n}};Df=function(t,e,n){switch(e){case"input":if(Nf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=Id(r);if(!s)throw Error(X(90));Uw(r),Nf(r,s)}}}break;case"textarea":$w(t,n);break;case"select":e=n.value,e!=null&&bo(t,!!n.multiple,e,!1)}};Yw=Om;Xw=Ei;var e2={usingClientEntryPoint:!1,Events:[Bl,uo,Id,Kw,Qw,Om]},Ia={findFiberByHostInstance:hi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},t2={bundleType:Ia.bundleType,version:Ia.version,rendererPackageName:Ia.rendererPackageName,rendererConfig:Ia.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Br.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=e1(t),t===null?null:t.stateNode},findFiberByHostInstance:Ia.findFiberByHostInstance||JT,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vc.isDisabled&&Vc.supportsFiber)try{_d=Vc.inject(t2),ur=Vc}catch{}}wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=e2;wn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hm(e))throw Error(X(200));return XT(t,e,null,n)};wn.createRoot=function(t,e){if(!Hm(t))throw Error(X(299));var n=!1,r="",s=jx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Um(t,1,!1,null,null,n,!1,r,s),t[Dr]=e.current,gl(t.nodeType===8?t.parentNode:t),new $m(e)};wn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(X(188)):(t=Object.keys(t).join(","),Error(X(268,t)));return t=e1(e),t=t===null?null:t.stateNode,t};wn.flushSync=function(t){return Ei(t)};wn.hydrate=function(t,e,n){if(!Ld(e))throw Error(X(200));return Dd(null,t,e,!0,n)};wn.hydrateRoot=function(t,e,n){if(!Hm(t))throw Error(X(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=jx;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Px(e,null,t,1,n??null,s,!1,i,o),t[Dr]=e.current,gl(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new Md(e)};wn.render=function(t,e,n){if(!Ld(e))throw Error(X(200));return Dd(null,t,e,!1,n)};wn.unmountComponentAtNode=function(t){if(!Ld(t))throw Error(X(40));return t._reactRootContainer?(Ei(function(){Dd(null,null,t,!1,function(){t._reactRootContainer=null,t[Dr]=null})}),!0):!1};wn.unstable_batchedUpdates=Om;wn.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!Ld(n))throw Error(X(200));if(t==null||t._reactInternals===void 0)throw Error(X(38));return Dd(t,e,n,!1,r)};wn.version="18.3.1-next-f1338f8080-20240426";function Rx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Rx)}catch(t){console.error(t)}}Rx(),Rw.exports=wn;var Od=Rw.exports,vv=Od;_f.createRoot=vv.createRoot,_f.hydrateRoot=vv.hydrateRoot;/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),r2=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,n,r)=>r?r.toUpperCase():n.toLowerCase()),wv=t=>{const e=r2(t);return e.charAt(0).toUpperCase()+e.slice(1)},Mx=(...t)=>t.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim(),s2=t=>{for(const e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var i2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o2=R.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:s="",children:i,iconNode:o,...l},u)=>R.createElement("svg",{ref:u,...i2,width:e,height:e,stroke:t,strokeWidth:r?Number(n)*24/Number(e):n,className:Mx("lucide",s),...!i&&!s2(l)&&{"aria-hidden":"true"},...l},[...o.map(([d,h])=>R.createElement(d,h)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _e=(t,e)=>{const n=R.forwardRef(({className:r,...s},i)=>R.createElement(o2,{ref:i,iconNode:e,className:Mx(`lucide-${n2(wv(t))}`,`lucide-${t}`,r),...s}));return n.displayName=wv(t),n};/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],l2=_e("arrow-left",a2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c2=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Lx=_e("arrow-right",c2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u2=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8",key:"1k78r4"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4",key:"fb3tl2"}],["path",{d:"M12 4v6",key:"1dcgq2"}],["path",{d:"M2 18h20",key:"ajqnye"}]],Wu=_e("bed-double",u2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d2=[["path",{d:"M16 14v2.2l1.6 1",key:"fo4ql5"}],["path",{d:"M16 2v4",key:"4m81vk"}],["path",{d:"M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5",key:"1osxxc"}],["path",{d:"M3 10h5",key:"r794hk"}],["path",{d:"M8 2v4",key:"1cmpym"}],["circle",{cx:"16",cy:"16",r:"6",key:"qoo3c4"}]],h2=_e("calendar-clock",d2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f2=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],xv=_e("calendar-days",f2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p2=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ys=_e("check",p2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m2=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Xa=_e("chevron-down",m2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g2=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],mp=_e("chevron-left",g2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y2=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],gp=_e("chevron-right",y2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v2=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],w2=_e("circle-check",v2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x2=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],Uo=_e("clipboard-list",x2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b2=[["path",{d:"M12 6v6h4",key:"135r8i"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],yp=_e("clock-3",b2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _2=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],E2=_e("credit-card",_2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S2=[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]],T2=_e("droplets",S2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I2=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54",key:"1djwo0"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",key:"1tzkfa"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",key:"14pb5j"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],k2=_e("earth",I2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C2=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],N2=_e("eye-off",C2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A2=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],P2=_e("eye",A2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],bv=_e("image",j2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R2=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Gu=_e("layers",R2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M2=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Dx=_e("loader-circle",M2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L2=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],D2=_e("lock-keyhole",L2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O2=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],V2=_e("mail",O2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F2=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Ox=_e("map-pin",F2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z2=[["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 18h16",key:"19g7jn"}],["path",{d:"M4 6h16",key:"1o0s65"}]],U2=_e("menu",z2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B2=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],ko=_e("message-circle",B2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $2=[["path",{d:"M5 12h14",key:"1ays0h"}]],H2=_e("minus",$2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q2=[["path",{d:"m18 8 4 4-4 4",key:"1ak13k"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}]],W2=_e("move-horizontal",q2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G2=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],K2=_e("phone",G2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q2=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Hl=_e("plus",Q2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y2=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]],X2=_e("ruler",Y2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],qm=_e("shield-check",J2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z2=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3",key:"1dgpiv"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"xacw8m"}],["path",{d:"M4 18v2",key:"jwo5n2"}],["path",{d:"M20 18v2",key:"1ar1qi"}],["path",{d:"M12 4v9",key:"oqhhn3"}]],Tl=_e("sofa",Z2);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eI=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],Bo=_e("sparkles",eI);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tI=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],nI=_e("trash-2",tI);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rI=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],_v=_e("wallet",rI);/**
 * @license lucide-react v0.525.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sI=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Vd=_e("x",sI),iI={__lang:"ar",home:"الرئيسية",services:"الخدمات",beforeafter:"قبل / بعد",nav:{contact:"تواصل معنا"},heroStatic:"تنظيف احترافي لـ",heroHighlight1:"الكنب",heroHighlight2:"فرشات النوم",heroHighlight3:"السجاد",heroSubtitle:"تنظيف احترافي في بيتك للكنب وفرشات النوم والسجاد، مع إمكانية جمع أكثر من خدمة في طلب واحد. نخدم مناطق الشمال والمركز.",heroButton:"اطلب الخدمة",heroButtonPrimary:"جهّز طلبك",heroButtonSecondary:"شاهد خدماتنا",heroAlt:"خدمات تنظيف في بيت الزبون",whatsappLink:"https://wa.me/972543075619",callLink:"tel:+972543075619",showCallButton:!1,callNow:"اتصال",heroPill1:"الخدمة في بيتك",heroPill2:"الشمال والمركز",heroPill3:"طلب واحد لكل الخدمات",scrollExplore:"استكشف",servicesTitle1:"خدمات",servicesTitle2:"التنظيف",servicesDescription:"اختر خدمة واحدة أو اجمع الكنب والسجاد وفرشات النوم في نفس الطلب، وأدخل تفاصيل كل عنصر لحاله.",sofaTitle:"تنظيف الكنب",sofaDescription:"تنظيف عميق للكنب داخل بيتك. يتم تحديد الطلب حسب عدد المقاعد التي تريد تنظيفها.",mattressTitle:"تنظيف فرشات النوم",mattressDescription:"أضف كل فرشة حسب حجمها: مفرد، مفرد ونص أو مزدوج، وحدد تنظيف وجه واحد أو وجهين.",carpetTitle:"تنظيف السجاد",carpetDescription:"أضف كل سجادة لحالها مع الطول والعرض، أو اختر أن القياسات غير معروفة.",glassTitle:"تنظيف الزجاج",glassDescription:"تنظيف الشبابيك والواجهات الزجاجية للمنازل والمكاتب. الخدمة غير متاحة للحجز حاليًا.",beforeAlt:"قبل",afterAlt:"بعد",beforeAfterTitle:"قبل / بعد",beforeAfterSubtitle:"مقارنة واضحة للنتيجة قبل وبعد التنظيف.",beforeAfterAria:"قبل وبعد",contactTitleSpan:"تواصل",contactTitle:"معنا",contactSubtitle:"عندك استفسار أو ملاحظة؟ أرسل لنا رسالة وسنرد عليك.",contactSubjectLabel:"موضوع",contactNameLabel:"الاسم",contactPhoneLabel:"الهاتف",contactMessageLabel:"الرسالة",contactPhName:"الاسم الكامل",contactPhPhone:"رقم الهاتف",contactPhMessageInquiry:"اكتب سؤالك أو طلبك…",contactPhMessageBooking:"اكتب الخدمات والتفاصيل المناسبة…",contactPhMessageComplaint:"اكتب الشكوى…",contactPhMessageOther:"اكتب رسالتك…",contactSend:"إرسال",contactSending:"جارٍ الإرسال...",contactSent:"تم الإرسال!",contactNeedMore:"أكمل الحقول",contactAssistName:"اكتب اسمك الكامل كما سيظهر بالتواصل.",contactAssistPhone:"يفضّل رقم متاح على واتساب لسهولة الرد.",contactAssistMsg:"اكتب الخدمات المطلوبة والتفاصيل المهمة.",contactErrSubject:"اختر الموضوع",contactErrName:"اكتب اسمك",contactErrPhoneEmpty:"أدخل رقمك",contactErrPhoneInvalid:"رقم غير صالح",contactErrMessage:"اكتب الرسالة",contactMoreOpts:"خيارات إضافية",contactMoreOptsHide:"إخفاء الخيارات",contactPrefTitle:"طريقة التواصل المفضّلة",contactPrefPhone:"اتصال",contactPrefWA:"واتساب",contactPrefEither:"لا فرق",contactPrefSummary:"المفضّل:",contactClearPrefA11y:"إزالة التفضيل",contactWAButton:"واتساب",contactWAPreviewTitle:"معاينة واتساب",contactWAOpenNow:"فتح واتساب الآن",contactWACopy:"نسخ النص",contactWAPreviewClose:"إغلاق المعاينة",contactSavedHint:"تم حفظ بياناتك محليًا.",commonClose:"إغلاق",header:{brand:"Lumora",menu_title:"القائمة الرئيسية",services:"الخدمات",gallery:"معرض النتائج",contact:"تواصل معنا",sofa_clean:"تنظيف الكنب",mattress_clean:"تنظيف فرشات النوم",carpet_clean:"تنظيف السجاد",glass_clean:"تنظيف الزجاج",choose_language:"اختر اللغة",ar:"العربية",en:"الإنجليزية",he:"العبرية"},contact:{titleSpan:"تواصل",title:"معنا",subtitle:"عندك استفسار أو ملاحظة؟ أرسل لنا رسالة وسنرد عليك."},common:{close:"إغلاق",opening:"جاري الفتح…"},services:{section:{badge:"خدمات تنظيف في بيت الزبون",title:"اختر الخدمات",titleAccent:"المناسبة لك",subtitle:"أضف أي عدد من خدمات الكنب والسجاد وفرشات النوم، وحدد تفاصيل كل عنصر، ثم أرسل الطلب كاملًا عبر واتساب."},actions:{details:"عرض الخدمة",book:"أضف للطلب"},badges:{popular:"الأكثر طلبًا",fast:"إضافة سريعة"},modal:{includesTitle:"ماذا تشمل الخدمة؟",moreDetails:"أضف الخدمات والتفاصيل الأساسية، ثم تابع الطلب عبر واتساب.",footerHint:"يمكنك جمع أكثر من خدمة في نفس الطلب",quickQuestion:"اسأل عن الخدمة",bookNow:"أضف للطلب",sofaSeatsLabel:"عدد مقاعد الكنب",sofaSeatsHint:"احسب مجموع المقاعد التي تريد تنظيفها.",mattressCountLabel:"عدد فرشات النوم",mattressSizeLabel:"حجم الفرشة",mattressSidesLabel:"عدد الأوجه",carpetLengthLabel:"الطول بالمتر",carpetWidthLabel:"العرض بالمتر"},order:{title:"جهّز طلبك",subtitle:"أضف كل خدمة وكل عنصر بتفاصيله، ثم أرسل رسالة واتساب واحدة.",addSofa:"إضافة كنب",addCarpet:"إضافة سجادة",addMattress:"إضافة فرشة نوم",viewOrder:"عرض الطلب",clearOrder:"مسح الطلب",sendOrder:"إرسال الطلب عبر واتساب"},whatsapp:{questionIntro:"مرحبًا، أنا مهتم بخدمة {title}.",questionOutro:"ممكن تفاصيل أكثر؟",bookIntro:"مرحبًا، أريد طلب خدمات تنظيف في موقعي.",bookOutro:"سأرسل الصور اللازمة عبر واتساب.",sofaSeats:"عدد مقاعد الكنب: {count}",mattressDetails:"العدد: {count} | الحجم: {size} | التنظيف: {sides}",carpetMeasurements:"الطول: {length} متر × العرض: {width} متر"}}},oI={__lang:"en",home:"Home",services:"Services",beforeafter:"Before / After",nav:{contact:"Contact Us"},heroStatic:"Professional cleaning for",heroHighlight1:"sofas",heroHighlight2:"mattresses",heroHighlight3:"carpets",heroSubtitle:"Professional sofa, mattress, and carpet cleaning at your home. Combine several services and different items in one clear order. Available across northern and central areas.",heroButton:"Request Service",heroButtonPrimary:"Build Your Order",heroButtonSecondary:"View Our Services",heroAlt:"Professional cleaning service at the customer’s home",whatsappLink:"https://wa.me/972543075619",callLink:"tel:+972543075619",showCallButton:!1,callNow:"Call",heroPill1:"Service at your home",heroPill2:"North and center",heroPill3:"One order for all services",scrollExplore:"Explore",servicesTitle1:"Cleaning",servicesTitle2:"Services",servicesDescription:"Choose one service or combine sofas, carpets, and mattresses in the same order. Add the details of every item separately.",sofaTitle:"Sofa Cleaning",sofaDescription:"Deep sofa cleaning at your home. The order is calculated according to the total number of sofa seats you want cleaned.",mattressTitle:"Mattress Cleaning",mattressDescription:"Add each mattress according to its size: single, single-and-a-half, or double, and choose cleaning for one side or both sides.",carpetTitle:"Carpet Cleaning",carpetDescription:"Add each carpet separately with its length and width, or mark its measurements as unknown.",glassTitle:"Glass Cleaning",glassDescription:"Window and glass-front cleaning for homes and offices. This service is currently unavailable for booking.",beforeAlt:"Before",afterAlt:"After",beforeAfterTitle:"Before / After",beforeAfterSubtitle:"A clear comparison of the result before and after cleaning.",beforeAfterAria:"Before and after",enterFullscreen:"Enter fullscreen",exitFullscreen:"Exit fullscreen",contactTitleSpan:"Contact",contactTitle:"Us",contactSubtitle:"Have a question or note? Send us a message and we will get back to you.",contactSubjectLabel:"Subject",contactNameLabel:"Name",contactPhoneLabel:"Phone",contactMessageLabel:"Message",contactPhName:"Full name",contactPhPhone:"Phone number",contactPhMessageInquiry:"Write your question or request…",contactPhMessageBooking:"Write the requested services and details…",contactPhMessageComplaint:"Write your complaint…",contactPhMessageOther:"Write your message…",contactSend:"Send",contactSending:"Sending...",contactSent:"Sent!",contactNeedMore:"Complete the fields",contactAssistName:"Enter your full name as it should appear when we contact you.",contactAssistPhone:"A number available on WhatsApp is preferred for an easier response.",contactAssistMsg:"Write the requested services and the important details.",contactErrSubject:"Choose a subject",contactErrName:"Enter your name",contactErrPhoneEmpty:"Enter your phone number",contactErrPhoneInvalid:"Invalid phone number",contactErrMessage:"Enter your message",contactMoreOpts:"Additional options",contactMoreOptsHide:"Hide options",contactPrefTitle:"Preferred contact method",contactPrefPhone:"Phone call",contactPrefWA:"WhatsApp",contactPrefEither:"Either",contactPrefSummary:"Preferred:",contactClearPrefA11y:"Clear preference",contactWAButton:"WhatsApp",contactWAPreviewTitle:"WhatsApp Preview",contactWAOpenNow:"Open WhatsApp Now",contactWACopy:"Copy Text",contactWAPreviewClose:"Close Preview",contactSavedHint:"Your information has been saved locally.",commonClose:"Close",header:{brand:"Lumora",menu_title:"Main Menu",services:"Services",gallery:"Results Gallery",contact:"Contact Us",sofa_clean:"Sofa Cleaning",mattress_clean:"Mattress Cleaning",carpet_clean:"Carpet Cleaning",glass_clean:"Glass Cleaning",choose_language:"Choose Language",ar:"Arabic",en:"English",he:"Hebrew"},contact:{titleSpan:"Contact",title:"Us",subtitle:"Have a question or note? Send us a message and we will get back to you."},common:{close:"Close",opening:"Opening…"},services:{section:{badge:"Cleaning services at your home",title:"Choose the",titleAccent:"services you need",subtitle:"Add any number of sofa, carpet, and mattress services. Enter the details of every item, then send the complete order through WhatsApp."},actions:{details:"View Service",book:"Add to Order"},badges:{popular:"Most Popular",fast:"Quick Add"},modal:{includesTitle:"What does the service include?",moreDetails:"Add the requested services and basic details, then continue through WhatsApp.",footerHint:"You can combine several services in the same order",quickQuestion:"Ask About the Service",bookNow:"Add to Order",sofaSeatsLabel:"Number of Sofa Seats",sofaSeatsHint:"Enter the total number of seats you want cleaned.",mattressCountLabel:"Number of Mattresses",mattressSizeLabel:"Mattress Size",mattressSidesLabel:"Cleaning Sides",carpetLengthLabel:"Length in Meters",carpetWidthLabel:"Width in Meters"},order:{title:"Build Your Order",subtitle:"Add every service and item with its own details, then send one WhatsApp message.",addSofa:"Add Sofa",addCarpet:"Add Carpet",addMattress:"Add Mattress",viewOrder:"View Order",clearOrder:"Clear Order",sendOrder:"Send Order Through WhatsApp",location:"Town",locationPlaceholder:"Enter your town",notes:"Additional Notes",notesPlaceholder:"Example: stairs, high floor, or specific stains…",sofaSection:"Sofas",carpetSection:"Carpets",mattressSection:"Mattresses",sofaSeats:"Number of Seats",carpetLength:"Length in Meters",carpetWidth:"Width in Meters",carpetUnknown:"I do not know the measurements",mattressCount:"Number of Mattresses",mattressSize:"Size",mattressSides:"Cleaning Sides",single:"Single",singleAndHalf:"Single and a Half",double:"Double",oneSide:"One Side",twoSides:"Both Sides",addAnotherSofa:"Add Another Sofa",addAnotherCarpet:"Add Another Carpet",addAnotherMattress:"Add Another Mattress Combination",removeItem:"Remove Item"},whatsapp:{questionIntro:"Hello, I am interested in {title}.",questionOutro:"Could you provide more details?",bookIntro:"Hello, I would like to request cleaning services at my location.",bookOutro:"I will send the necessary photos through WhatsApp.",sofaSeats:"Number of sofa seats: {count}",mattressDetails:"Quantity: {count} | Size: {size} | Cleaning: {sides}",carpetMeasurements:"Length: {length} m × Width: {width} m",carpetUnknown:"Measurements are unknown"}}},aI={__lang:"he",home:"ראשי",services:"שירותים",beforeafter:"לפני / אחרי",nav:{contact:"צור קשר"},heroStatic:"ניקוי מקצועי של",heroHighlight1:"ספות",heroHighlight2:"מזרנים",heroHighlight3:"שטיחים",heroSubtitle:"ניקוי מקצועי של ספות, מזרנים ושטיחים בבית הלקוח. ניתן לשלב מספר שירותים ופריטים שונים בהזמנה אחת ברורה. השירות זמין באזורי הצפון והמרכז.",heroButton:"הזמנת שירות",heroButtonPrimary:"בניית ההזמנה",heroButtonSecondary:"צפייה בשירותים",heroAlt:"שירות ניקיון מקצועי בבית הלקוח",whatsappLink:"https://wa.me/972543075619",callLink:"tel:+972543075619",showCallButton:!1,callNow:"התקשרו",heroPill1:"שירות בבית הלקוח",heroPill2:"צפון ומרכז",heroPill3:"הזמנה אחת לכל השירותים",scrollExplore:"גלו עוד",servicesTitle1:"שירותי",servicesTitle2:"ניקיון",servicesDescription:"בחרו שירות אחד או שלבו ספות, שטיחים ומזרנים באותה הזמנה. ניתן להזין את הפרטים של כל פריט בנפרד.",sofaTitle:"ניקוי ספות",sofaDescription:"ניקוי עמוק של ספות בביתכם. ההזמנה מחושבת לפי מספר המושבים הכולל שתרצו לנקות.",mattressTitle:"ניקוי מזרנים",mattressDescription:"הוסיפו כל מזרן לפי גודלו: יחיד, מיטה וחצי או זוגי, ובחרו ניקוי צד אחד או שני צדדים.",carpetTitle:"ניקוי שטיחים",carpetDescription:"הוסיפו כל שטיח בנפרד עם האורך והרוחב שלו, או סמנו שהמידות אינן ידועות.",glassTitle:"ניקוי זכוכית",glassDescription:"ניקוי חלונות וחזיתות זכוכית בבתים ובמשרדים. השירות אינו זמין כרגע להזמנה.",beforeAlt:"לפני",afterAlt:"אחרי",beforeAfterTitle:"לפני / אחרי",beforeAfterSubtitle:"השוואה ברורה בין המצב לפני הניקוי לבין התוצאה אחריו.",beforeAfterAria:"לפני ואחרי",enterFullscreen:"מסך מלא",exitFullscreen:"יציאה ממסך מלא",contactTitleSpan:"צרו",contactTitle:"קשר",contactSubtitle:"יש לכם שאלה או הערה? שלחו לנו הודעה ונחזור אליכם.",contactSubjectLabel:"נושא",contactNameLabel:"שם",contactPhoneLabel:"טלפון",contactMessageLabel:"הודעה",contactPhName:"שם מלא",contactPhPhone:"מספר טלפון",contactPhMessageInquiry:"כתבו את השאלה או הבקשה שלכם…",contactPhMessageBooking:"כתבו את השירותים והפרטים המבוקשים…",contactPhMessageComplaint:"כתבו את התלונה שלכם…",contactPhMessageOther:"כתבו את ההודעה שלכם…",contactSend:"שליחה",contactSending:"שולח...",contactSent:"נשלח!",contactNeedMore:"יש להשלים את השדות",contactAssistName:"הזינו את שמכם המלא כפי שיופיע ביצירת הקשר.",contactAssistPhone:"מומלץ להזין מספר הזמין ב-WhatsApp לצורך מענה מהיר.",contactAssistMsg:"כתבו את השירותים המבוקשים ואת הפרטים החשובים.",contactErrSubject:"יש לבחור נושא",contactErrName:"יש להזין שם",contactErrPhoneEmpty:"יש להזין מספר טלפון",contactErrPhoneInvalid:"מספר הטלפון אינו תקין",contactErrMessage:"יש להזין הודעה",contactMoreOpts:"אפשרויות נוספות",contactMoreOptsHide:"הסתרת אפשרויות",contactPrefTitle:"דרך יצירת קשר מועדפת",contactPrefPhone:"שיחת טלפון",contactPrefWA:"WhatsApp",contactPrefEither:"אין העדפה",contactPrefSummary:"מועדף:",contactClearPrefA11y:"הסרת ההעדפה",contactWAButton:"WhatsApp",contactWAPreviewTitle:"תצוגה מקדימה של WhatsApp",contactWAOpenNow:"פתיחת WhatsApp עכשיו",contactWACopy:"העתקת הטקסט",contactWAPreviewClose:"סגירת התצוגה",contactSavedHint:"הפרטים שלכם נשמרו במכשיר.",commonClose:"סגירה",header:{brand:"Lumora",menu_title:"תפריט ראשי",services:"שירותים",gallery:"גלריית תוצאות",contact:"צור קשר",sofa_clean:"ניקוי ספות",mattress_clean:"ניקוי מזרנים",carpet_clean:"ניקוי שטיחים",glass_clean:"ניקוי זכוכית",choose_language:"בחירת שפה",ar:"ערבית",en:"אנגלית",he:"עברית"},contact:{titleSpan:"צרו",title:"קשר",subtitle:"יש לכם שאלה או הערה? שלחו לנו הודעה ונחזור אליכם."},common:{close:"סגירה",opening:"נפתח…"},services:{section:{badge:"שירותי ניקיון בבית הלקוח",title:"בחרו את",titleAccent:"השירותים המתאימים",subtitle:"הוסיפו כל מספר של שירותי ספות, שטיחים ומזרנים. הזינו את הפרטים של כל פריט ושלחו את ההזמנה המלאה דרך WhatsApp."},actions:{details:"צפייה בשירות",book:"הוספה להזמנה"},badges:{popular:"הכי מבוקש",fast:"הוספה מהירה"},modal:{includesTitle:"מה כולל השירות?",moreDetails:"הוסיפו את השירותים והפרטים המבוקשים ולאחר מכן המשיכו דרך WhatsApp.",footerHint:"ניתן לשלב מספר שירותים באותה הזמנה",quickQuestion:"שאלה על השירות",bookNow:"הוספה להזמנה",sofaSeatsLabel:"מספר מושבי הספה",sofaSeatsHint:"הזינו את מספר המושבים הכולל שתרצו לנקות.",mattressCountLabel:"מספר המזרנים",mattressSizeLabel:"גודל המזרן",mattressSidesLabel:"צדדי ניקוי",carpetLengthLabel:"אורך במטרים",carpetWidthLabel:"רוחב במטרים"},order:{title:"בניית ההזמנה",subtitle:"הוסיפו כל שירות ופריט עם הפרטים שלו ושלחו הודעת WhatsApp אחת.",addSofa:"הוספת ספה",addCarpet:"הוספת שטיח",addMattress:"הוספת מזרן",viewOrder:"צפייה בהזמנה",clearOrder:"ניקוי ההזמנה",sendOrder:"שליחת ההזמנה דרך WhatsApp",location:"יישוב",locationPlaceholder:"הקלידו את שם היישוב",notes:"הערות נוספות",notesPlaceholder:"לדוגמה: מדרגות, קומה גבוהה או כתמים מסוימים…",sofaSection:"ספות",carpetSection:"שטיחים",mattressSection:"מזרנים",sofaSeats:"מספר מושבים",carpetLength:"אורך במטרים",carpetWidth:"רוחב במטרים",carpetUnknown:"אינני יודע/ת את המידות",mattressCount:"מספר מזרנים",mattressSize:"גודל",mattressSides:"צדדי ניקוי",single:"יחיד",singleAndHalf:"מיטה וחצי",double:"זוגי",oneSide:"צד אחד",twoSides:"שני צדדים",addAnotherSofa:"הוספת ספה נוספת",addAnotherCarpet:"הוספת שטיח נוסף",addAnotherMattress:"הוספת שילוב מזרנים נוסף",removeItem:"הסרת הפריט"},whatsapp:{questionIntro:"שלום, אני מתעניין/ת בשירות {title}.",questionOutro:"אפשר לקבל פרטים נוספים?",bookIntro:"שלום, אני רוצה להזמין שירותי ניקיון במיקום שלי.",bookOutro:"אשלח את התמונות הדרושות דרך WhatsApp.",sofaSeats:"מספר מושבי הספה: {count}",mattressDetails:"כמות: {count} | גודל: {size} | ניקוי: {sides}",carpetMeasurements:"אורך: {length} מ׳ × רוחב: {width} מ׳",carpetUnknown:"המידות אינן ידועות"}}},Vx=R.createContext(null),vp="lumora-language",Bh={ar:iI,en:oI,he:aI},lI=new Set(["ar","he","en"]),Fx=new Set(["ar","he"]);function Ku(t){if(typeof t!="string")return null;const e=t.trim().toLowerCase().split(/[-_]/)[0];return lI.has(e)?e:null}function cI(){var e,n;if(typeof window>"u")return"ar";try{const r=Ku(window.localStorage.getItem(vp));if(r)return r}catch{}const t=Array.isArray((e=window.navigator)==null?void 0:e.languages)?window.navigator.languages:[(n=window.navigator)==null?void 0:n.language];for(const r of t){const s=Ku(r);if(s)return s}return"ar"}function Ev(t,e){if(!(!t||!e))return String(e).split(".").reduce((n,r)=>{if(n&&Object.prototype.hasOwnProperty.call(n,r))return n[r]},t)}function uI(t,e){return t==null?"":e?String(t).replace(/\{(\w+)\}/g,(n,r)=>{const s=e[r];return s==null?"":String(s)}):String(t)}function dI(t){if(typeof document>"u")return;const e=Fx.has(t)?"rtl":"ltr";document.documentElement.lang=t,document.documentElement.dir=e,document.body&&(document.body.lang=t,document.body.dir=e)}function hI({children:t}){const[e,n]=R.useState(cI),r=R.useCallback(l=>{n(u=>{const d=typeof l=="function"?l(u):l;return Ku(d)||u})},[]),s=Fx.has(e),i=s?"rtl":"ltr";R.useEffect(()=>{dI(e);try{window.localStorage.setItem(vp,e)}catch{}},[e]),R.useEffect(()=>{const l=u=>{if(u.key!==vp)return;const d=Ku(u.newValue);d&&n(d)};return window.addEventListener("storage",l),()=>{window.removeEventListener("storage",l)}},[]);const o=R.useMemo(()=>{const l=Bh[e]||Bh.ar,u=Bh.ar;return{lang:e,setLang:r,t:l,tFn:(h,f)=>{const m=Ev(l,h)??Ev(u,h);return m==null||typeof m=="object"?h:uI(m,f)},isRTL:s,dir:i,supportedLanguages:["ar","he","en"]}},[i,s,e,r]);return a.jsx(Vx.Provider,{value:o,children:t})}function zt(){const t=R.useContext(Vx);if(!t)throw new Error("useLanguage must be used inside LanguageProvider");return t}const fI=[{code:"ar",short:"AR",label:"العربية"},{code:"en",short:"EN",label:"English"},{code:"he",short:"HE",label:"עברית"}];function pI({menuOpen:t,setMenuOpen:e,navItems:n=[],scrollToSection:r,activeId:s,hintText:i,labels:o}){const{lang:l,setLang:u}=zt(),d=l==="ar"||l==="he",h=d?"rtl":"ltr",f=R.useRef(null),[m,b]=R.useState(null),E=R.useMemo(()=>d?mp:gp,[d]),P=R.useMemo(()=>l==="he"?{menuTitle:"תפריט ראשי",menuSubtitle:"ניווט מהיר באתר",languageTitle:"בחירת שפה",allServices:"כל השירותים",close:"סגירת התפריט",active:"פעיל",brandSub:"CLEANING"}:l==="en"?{menuTitle:"Main menu",menuSubtitle:"Quick website navigation",languageTitle:"Choose language",allServices:"All services",close:"Close menu",active:"Active",brandSub:"CLEANING"}:{menuTitle:"القائمة الرئيسية",menuSubtitle:"تنقّل سريع داخل الموقع",languageTitle:"اختر اللغة",allServices:"كل الخدمات",close:"إغلاق القائمة",active:"محدد",brandSub:"CLEANING"},[l]),j=R.useCallback(()=>{e(!1),b(null)},[e]),_=R.useCallback(w=>{if(w)try{r==null||r(w)}finally{j()}},[j,r]);if(R.useEffect(()=>{if(!t){b(null);return}const w=document.body.style.overflow;document.body.style.overflow="hidden";const I=L=>{L.key==="Escape"&&j()};window.addEventListener("keydown",I);const O=window.setTimeout(()=>{var L;(L=f.current)==null||L.focus()},30);return()=>{window.clearTimeout(O),window.removeEventListener("keydown",I),document.body.style.overflow=w}},[j,t]),R.useEffect(()=>{if(!t)return;const w=n.find(I=>{var O;return(O=I==null?void 0:I.subItems)==null?void 0:O.some(L=>L.id===s)});w!=null&&w.id&&b(w.id)},[s,t,n]),!t||typeof document>"u")return null;const g=a.jsxs("div",{className:"fixed inset-0 z-[10000]",role:"presentation",dir:h,children:[a.jsx("button",{type:"button","aria-label":P.close,onClick:j,className:`\r
          absolute\r
          inset-0\r
          h-full\r
          w-full\r
          cursor-default\r
          bg-[rgba(3,7,24,0.76)]\r
          backdrop-blur-sm\r
        `}),a.jsxs("aside",{ref:f,tabIndex:-1,role:"dialog","aria-modal":"true","aria-label":P.menuTitle,className:["absolute top-0 h-[100dvh]","w-[min(92vw,390px)]","overflow-hidden","border-white/10","bg-gradient-to-b","from-[var(--lumora-navy-900)]","via-[var(--lumora-navy-950)]","to-[#050817]","text-white","shadow-[0_0_80px_rgba(0,0,0,0.55)]","focus:outline-none",d?"right-0 border-l":"left-0 border-r"].join(" "),children:[a.jsx("img",{src:"/lumora-icon.png",alt:"","aria-hidden":"true",draggable:!1,className:["pointer-events-none","absolute -top-24","h-72 w-72","select-none object-contain","opacity-[0.055]",d?"-left-24":"-right-24"].join(" ")}),a.jsx("div",{"aria-hidden":"true",className:`\r
            pointer-events-none\r
            absolute\r
            -right-24\r
            top-28\r
            h-56\r
            w-56\r
            rounded-full\r
            bg-[rgba(16,148,192,0.16)]\r
            blur-3xl\r
          `}),a.jsx("div",{"aria-hidden":"true",className:`\r
            pointer-events-none\r
            absolute\r
            -bottom-24\r
            -left-20\r
            h-64\r
            w-64\r
            rounded-full\r
            bg-[rgba(174,221,57,0.10)]\r
            blur-3xl\r
          `}),a.jsxs("div",{className:"relative z-10 flex h-full flex-col",children:[a.jsxs("div",{className:`\r
              shrink-0\r
              border-b\r
              border-white/[0.08]\r
              px-4\r
              pb-4\r
              pt-[max(16px,env(safe-area-inset-top))]\r
            `,children:[a.jsxs("div",{className:"flex items-center justify-between gap-3",children:[a.jsxs("button",{type:"button",onClick:()=>_("home"),className:`\r
                  flex\r
                  min-w-0\r
                  items-center\r
                  gap-3\r
                  rounded-2xl\r
                  text-start\r
                `,children:[a.jsx("span",{className:`\r
                    flex\r
                    h-14\r
                    w-14\r
                    shrink-0\r
                    items-center\r
                    justify-center\r
                    overflow-hidden\r
                    rounded-full\r
                    border\r
                    border-[rgba(174,221,57,0.38)]\r
                    bg-[var(--lumora-navy-900)]\r
                    shadow-[0_0_28px_rgba(16,148,192,0.18)]\r
                  `,children:a.jsx("img",{src:"/lumora-icon.png",alt:"Lumora",draggable:!1,className:"h-full w-full object-cover"})}),a.jsxs("span",{className:"min-w-0",children:[a.jsx("span",{className:`\r
                      block\r
                      truncate\r
                      text-lg\r
                      font-black\r
                      leading-none\r
                      tracking-[0.08em]\r
                      text-white\r
                    `,children:"LUMORA"}),a.jsx("span",{className:`\r
                      mt-1.5\r
                      block\r
                      text-[9px]\r
                      font-black\r
                      leading-none\r
                      tracking-[0.32em]\r
                      text-[var(--lumora-lime)]\r
                    `,children:P.brandSub})]})]}),a.jsx("button",{type:"button",onClick:j,"aria-label":P.close,className:`\r
                  flex\r
                  h-11\r
                  w-11\r
                  shrink-0\r
                  items-center\r
                  justify-center\r
                  rounded-2xl\r
                  border\r
                  border-white/10\r
                  bg-white/[0.06]\r
                  text-white\r
                  transition\r
                  hover:border-[rgba(66,204,227,0.28)]\r
                  hover:bg-white/[0.10]\r
                  active:scale-95\r
                `,children:a.jsx(Vd,{"aria-hidden":"true",className:"h-5 w-5"})})]}),a.jsxs("div",{className:"mt-4",children:[a.jsxs("div",{className:`\r
                  inline-flex\r
                  items-center\r
                  gap-2\r
                  rounded-full\r
                  border\r
                  border-[rgba(174,221,57,0.18)]\r
                  bg-[rgba(174,221,57,0.07)]\r
                  px-3\r
                  py-1.5\r
                `,children:[a.jsx(Bo,{"aria-hidden":"true",className:"h-3.5 w-3.5 text-[var(--lumora-lime)]"}),a.jsx("span",{className:`\r
                    text-[11px]\r
                    font-extrabold\r
                    text-[var(--lumora-lime-light)]\r
                  `,children:P.menuTitle})]}),a.jsx("p",{className:"mt-2 text-xs leading-5 text-white/55",children:i||P.menuSubtitle})]})]}),a.jsx("div",{className:`\r
              min-h-0\r
              flex-1\r
              overflow-y-auto\r
              overscroll-contain\r
              px-3\r
              py-4\r
            `,children:a.jsx("nav",{"aria-label":P.menuTitle,className:"space-y-2",children:n.map(w=>{const I=Array.isArray(w.subItems)&&w.subItems.length>0,O=I?w.subItems.some(v=>v.id===s):!1,L=s===w.id||O,S=m===w.id;return I?a.jsxs("div",{className:["overflow-hidden rounded-[22px] border",L?["border-[rgba(174,221,57,0.24)]","bg-[rgba(174,221,57,0.055)]"].join(" "):["border-white/[0.07]","bg-white/[0.03]"].join(" ")].join(" "),children:[a.jsxs("button",{type:"button",onClick:()=>{b(v=>v===w.id?null:w.id)},"aria-expanded":S,className:["flex w-full items-center gap-3","px-4 py-3.5","text-start text-sm font-extrabold","transition",L?"text-[var(--lumora-lime-light)]":"text-white/80 hover:bg-white/[0.04] hover:text-white"].join(" "),children:[a.jsx("span",{className:["h-2 w-2 shrink-0 rounded-full",L?["bg-[var(--lumora-lime)]","shadow-[0_0_0_5px_rgba(174,221,57,0.10)]"].join(" "):"bg-white/20"].join(" ")}),a.jsx("span",{className:"flex-1",children:w.label}),a.jsx(Xa,{"aria-hidden":"true",className:["h-4 w-4 shrink-0 transition-transform duration-200",S?"rotate-180 text-[var(--lumora-lime)]":"text-white/35"].join(" ")})]}),S&&a.jsxs("div",{className:`\r
                          border-t\r
                          border-white/[0.07]\r
                          px-2\r
                          pb-2\r
                          pt-2\r
                        `,children:[a.jsxs("button",{type:"button",onClick:()=>_(w.id),className:["mb-1 flex w-full items-center gap-3","rounded-xl px-3 py-3","text-start text-sm font-bold","transition",s===w.id?["bg-[rgba(174,221,57,0.10)]","text-[var(--lumora-lime-light)]"].join(" "):["text-white/64","hover:bg-white/[0.055]","hover:text-white"].join(" ")].join(" "),children:[a.jsx("span",{className:`\r
                              h-1.5\r
                              w-1.5\r
                              shrink-0\r
                              rounded-full\r
                              bg-[var(--lumora-cyan)]\r
                            `}),a.jsx("span",{className:"flex-1",children:P.allServices}),s===w.id&&a.jsx(ys,{"aria-hidden":"true",className:"h-4 w-4"})]}),w.subItems.map(v=>{const x=v.icon,C=s===v.id;return a.jsxs("button",{type:"button",onClick:()=>_(v.id),className:["flex w-full items-center gap-3","rounded-xl px-3 py-2.5","text-start text-sm font-bold","transition",C?["bg-[rgba(16,148,192,0.13)]","text-[var(--lumora-cyan-light)]"].join(" "):["text-white/68","hover:bg-white/[0.055]","hover:text-white"].join(" ")].join(" "),children:[a.jsx("span",{className:["flex h-9 w-9 shrink-0","items-center justify-center","rounded-xl border",C?["border-[rgba(66,204,227,0.28)]","bg-[rgba(16,148,192,0.13)]","text-[var(--lumora-cyan-light)]"].join(" "):["border-white/[0.07]","bg-white/[0.04]","text-white/48"].join(" ")].join(" "),children:x?a.jsx(x,{"aria-hidden":"true",className:"h-[18px] w-[18px]"}):a.jsx("span",{className:"h-1.5 w-1.5 rounded-full bg-current"})}),a.jsx("span",{className:"flex-1",children:v.label}),C?a.jsx(ys,{"aria-hidden":"true",className:"h-4 w-4"}):a.jsx(E,{"aria-hidden":"true",className:"h-4 w-4 text-white/22"})]},v.id)})]})]},w.id):a.jsxs("button",{type:"button",onClick:()=>_(w.id),"aria-current":L?"page":void 0,className:["group flex w-full items-center gap-3","rounded-2xl border px-4 py-3.5","text-start text-sm font-extrabold","transition-all duration-200",L?["border-[rgba(174,221,57,0.28)]","bg-[rgba(174,221,57,0.10)]","text-[var(--lumora-lime-light)]","shadow-[inset_0_0_22px_rgba(174,221,57,0.035)]"].join(" "):["border-white/[0.07]","bg-white/[0.035]","text-white/78","hover:border-[rgba(66,204,227,0.22)]","hover:bg-white/[0.07]","hover:text-white"].join(" ")].join(" "),children:[a.jsx("span",{className:["h-2 w-2 shrink-0 rounded-full","transition",L?["bg-[var(--lumora-lime)]","shadow-[0_0_0_5px_rgba(174,221,57,0.10)]"].join(" "):"bg-white/20 group-hover:bg-[var(--lumora-cyan-light)]"].join(" ")}),a.jsx("span",{className:"flex-1",children:w.label}),L?a.jsx(ys,{"aria-hidden":"true",className:"h-4 w-4 shrink-0"}):a.jsx(E,{"aria-hidden":"true",className:`\r
                            h-4\r
                            w-4\r
                            shrink-0\r
                            text-white/28\r
                            transition\r
                            group-hover:text-[var(--lumora-cyan-light)]\r
                          `})]},w.id)})})}),a.jsxs("div",{className:`\r
              shrink-0\r
              border-t\r
              border-white/[0.08]\r
              bg-black/10\r
              px-4\r
              pb-[max(18px,env(safe-area-inset-bottom))]\r
              pt-4\r
            `,children:[a.jsxs("div",{className:"mb-3 flex items-center gap-2",children:[a.jsx(k2,{"aria-hidden":"true",className:"h-4 w-4 text-[var(--lumora-cyan-light)]"}),a.jsx("span",{className:"text-xs font-extrabold text-white/65",children:P.languageTitle})]}),a.jsx("div",{className:"grid grid-cols-3 gap-2",children:fI.map(w=>{const I=w.code===l;return a.jsxs("button",{type:"button",onClick:()=>u(w.code),"aria-pressed":I,className:["relative flex min-h-12 flex-col","items-center justify-center","rounded-2xl border px-2 py-2","transition-all duration-200",I?["border-[rgba(174,221,57,0.32)]","bg-[rgba(174,221,57,0.10)]","text-[var(--lumora-lime-light)]"].join(" "):["border-white/[0.08]","bg-white/[0.035]","text-white/62","hover:border-[rgba(66,204,227,0.24)]","hover:bg-white/[0.065]","hover:text-white"].join(" ")].join(" "),children:[a.jsx("span",{className:"text-xs font-black",children:w.short}),a.jsx("span",{className:"mt-0.5 text-[9px] font-bold opacity-70",children:w.label}),I&&a.jsx("span",{className:`\r
                          absolute\r
                          right-1.5\r
                          top-1.5\r
                          flex\r
                          h-4\r
                          w-4\r
                          items-center\r
                          justify-center\r
                          rounded-full\r
                          bg-[var(--lumora-lime)]\r
                          text-[var(--lumora-navy-950)]\r
                        `,children:a.jsx(ys,{"aria-hidden":"true",className:"h-2.5 w-2.5"})})]},w.code)})})]})]})]})]});return Od.createPortal(g,document.body)}const Sv={ar:{title:"كيف نقدر نساعدك؟",subtitle:"للاستفسار عن خدمات التنظيف وتنسيق المواعيد",wa:"راسلنا على واتساب",call:"اتصل بنا",hint:"أرسل تفاصيل الخدمة والصور",close:"إغلاق",message:"مرحبًا، حابب أستفسر عن خدمات التنظيف لدى Lumora."},he:{title:"איך נוכל לעזור?",subtitle:"לשאלות על שירותי הניקיון ולתיאום מועד",wa:"שלחו לנו הודעה בוואטסאפ",call:"התקשרו אלינו",hint:"שלחו פרטים ותמונות",close:"סגירה",message:"שלום, אשמח לפרטים על שירותי הניקיון של Lumora."},en:{title:"How can we help?",subtitle:"Ask about cleaning services or arrange a visit",wa:"Message us on WhatsApp",call:"Call us",hint:"Send service details and photos",close:"Close",message:"Hi, I'd like to ask about Lumora's cleaning services."}};function mI({open:t,onClose:e,contacts:n=[]}){const{lang:r}=zt(),s=Sv[r]||Sv.ar,i=r==="en"?"ltr":"rtl",o=R.useId(),l=R.useId(),u=R.useRef(null),d=R.useRef(e);d.current=e;const h=n.find(P=>P.id==="amir"),f=!!(t&&h);if(R.useEffect(()=>{if(!f)return;const P=u.current;if(!P)return;const j=document.activeElement,_=document.body.style.overflow;return P.showModal(),document.body.style.overflow="hidden",()=>{P.open&&P.close(),document.body.style.overflow=_,j instanceof HTMLElement&&j.isConnected&&j.focus({preventScroll:!0})}},[f]),!f||typeof document>"u")return null;const m=String(h.whatsappRaw||"").replace(/\D/g,""),b=String(h.phoneRaw||"").replace(/[^\d+]/g,""),E=`https://wa.me/${m}?text=${encodeURIComponent(s.message)}`;return Od.createPortal(a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
        .lumora-contact-dialog {
          position: fixed;
          inset: auto 0 0;
          margin: 0 auto;
          width: 100%;
          max-width: 100%;
          max-height: 90dvh;
          padding: 0;
          border: 0;
          border-radius: 26px 26px 0 0;
          background: #fff;
          color: #111827;
          overflow-y: auto;
          overscroll-behavior: contain;
          box-shadow: 0 -12px 60px rgb(0 0 0 / 20%);
          font-family: inherit;
        }
        .lumora-contact-dialog::backdrop {
          background: rgb(10 15 26 / 60%);
          backdrop-filter: blur(4px);
        }
        .lumora-contact-dialog[open] {
          animation: lumora-contact-enter 180ms ease-out;
        }
        .lumora-contact-dialog a:focus-visible,
        .lumora-contact-dialog button:focus-visible {
          outline: 3px solid #2563eb;
          outline-offset: 4px;
        }
        @keyframes lumora-contact-enter {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (min-width: 768px) {
          .lumora-contact-dialog {
            inset: 0;
            margin: auto;
            width: min(420px, calc(100vw - 32px));
            max-height: calc(100dvh - 48px);
            border-radius: 26px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .lumora-contact-dialog[open] { animation: none; }
        }
      `}),a.jsx("dialog",{ref:u,className:"lumora-contact-dialog",dir:i,"aria-labelledby":o,"aria-describedby":l,onCancel:P=>{var j;P.preventDefault(),(j=d.current)==null||j.call(d)},onClick:P=>{var _;if(P.target!==P.currentTarget)return;const j=P.currentTarget.getBoundingClientRect();(P.clientX<j.left||P.clientX>j.right||P.clientY<j.top||P.clientY>j.bottom)&&((_=d.current)==null||_.call(d))},children:a.jsxs("div",{className:"p-5 md:p-6",style:{paddingBottom:"max(24px, env(safe-area-inset-bottom))"},children:[a.jsxs("div",{className:"flex items-start justify-between gap-3",children:[a.jsxs("div",{className:"min-w-0 pt-1 text-start",children:[a.jsx("div",{dir:"ltr",className:"mb-2 text-xs font-extrabold tracking-[0.2em] text-gray-500",style:{textAlign:i==="rtl"?"right":"left"},children:"LUMORA"}),a.jsx("h2",{id:o,className:"m-0 text-xl font-extrabold leading-relaxed text-gray-900",children:s.title}),a.jsx("p",{id:l,className:"mt-1 text-sm leading-6 text-gray-500",children:s.subtitle})]}),a.jsx("button",{type:"button",autoFocus:!0,onClick:()=>{var P;return(P=d.current)==null?void 0:P.call(d)},"aria-label":s.close,className:"flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200",children:a.jsx(Vd,{className:"h-5 w-5","aria-hidden":"true"})})]}),a.jsxs("div",{className:"mt-4 grid gap-3",children:[a.jsxs("a",{href:E,target:"_blank",rel:"noopener noreferrer",onClick:()=>{var P;return(P=d.current)==null?void 0:P.call(d)},className:"flex min-h-14 items-center gap-4 rounded-2xl bg-emerald-700 px-4 py-4 text-start text-base font-bold text-white transition-colors hover:bg-emerald-800 active:bg-emerald-900",children:[a.jsx("span",{className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10",children:a.jsx(ko,{className:"h-6 w-6","aria-hidden":"true"})}),a.jsxs("span",{className:"min-w-0",children:[a.jsx("span",{className:"block leading-6",children:s.wa}),a.jsx("span",{className:"mt-1 block text-xs font-normal leading-5 text-white/90",children:s.hint})]})]}),a.jsxs("a",{href:`tel:${b}`,onClick:()=>{var P;return(P=d.current)==null?void 0:P.call(d)},className:"flex min-h-14 items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-4 text-start text-base font-bold text-gray-900 transition-colors hover:bg-gray-100 active:bg-gray-200",children:[a.jsx("span",{className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white",children:a.jsx(K2,{className:"h-5 w-5","aria-hidden":"true"})}),a.jsxs("span",{className:"min-w-0",children:[a.jsx("span",{className:"block leading-6",children:s.call}),a.jsx("span",{className:"mt-1 block text-sm font-normal leading-5 tracking-wide text-gray-600",children:a.jsx("bdi",{dir:"ltr",children:h.phoneDisplay})})]})]})]})]})})]}),document.body)}const gI=[{id:"amir",nameAr:"أمير",nameEn:"Amir",nameHe:"אמיר",phone:"050-272-7724",tel:"+972502727724",whatsapp:"972502727724"}],wp=[{code:"ar",short:"AR",label:"العربية"},{code:"en",short:"EN",label:"English"},{code:"he",short:"HE",label:"עברית"}];function yI({scrollToSection:t}){var K,Z;const{lang:e,setLang:n}=zt(),r=e==="ar"||e==="he",[s,i]=R.useState(!1),[o,l]=R.useState(!1),[u,d]=R.useState(!1),[h,f]=R.useState(!1),[m,b]=R.useState("home"),[E,P]=R.useState(!1),j=R.useRef(null),_=R.useRef(null),g=R.useRef(null),w=R.useRef(null),I=R.useMemo(()=>e==="he"?{brand:"LUMORA",brandSub:"CLEANING",results:"תוצאות",services:"שירותים",faq:"שאלות נפוצות",allServices:"כל השירותים",sofa:"ניקוי ספות",mattress:"ניקוי מזרנים",carpet:"ניקוי שטיחים",request:"הזמנת שירות",contact:"יצירת קשר",language:"שפה",openMenu:"פתיחת תפריט",home:"חזרה לראש הדף",skip:"דלג לתוכן",menuHint:"ניווט מהיר וברור באתר."}:e==="en"?{brand:"LUMORA",brandSub:"CLEANING",results:"Results",services:"Services",faq:"FAQ",allServices:"All services",sofa:"Sofa cleaning",mattress:"Mattress cleaning",carpet:"Carpet cleaning",request:"Request service",contact:"Contact us",language:"Language",openMenu:"Open menu",home:"Back to top",skip:"Skip to content",menuHint:"Fast and clear website navigation."}:{brand:"LUMORA",brandSub:"CLEANING",results:"النتائج",services:"الخدمات",faq:"الأسئلة الشائعة",allServices:"كل الخدمات",sofa:"تنظيف الكنب",mattress:"تنظيف فرشات النوم",carpet:"تنظيف السجاد",request:"جهّز طلبك",contact:"تواصل معنا",language:"اللغة",openMenu:"فتح القائمة",home:"العودة للأعلى",skip:"تجاوز إلى المحتوى",menuHint:"تنقّل سريع وواضح داخل الموقع."},[e]),O=R.useMemo(()=>[{id:"beforeafter",label:I.results},{id:"services",label:I.services,subItems:[{id:"sofa",label:I.sofa,icon:Tl},{id:"mattress",label:I.mattress,icon:Wu},{id:"carpet",label:I.carpet,icon:Gu}]},{id:"faq",label:I.faq}],[I]),L=R.useMemo(()=>wp.find(U=>U.code===e)||wp[0],[e]),S=R.useMemo(()=>(gI||[]).map(U=>({id:U.id,name:e==="en"?U.nameEn:e==="he"?U.nameHe:U.nameAr,phoneDisplay:U.phone,phoneRaw:U.tel,whatsappRaw:U.whatsapp,note:e==="en"?U.noteEn:e==="he"?U.noteHe:U.noteAr})),[e]),v=R.useCallback(()=>{l(!1),d(!1)},[]),x=R.useCallback(U=>{var V;if(U==="home"){window.scrollTo({top:0,behavior:"smooth"});return}const z=["sofa","mattress","carpet"];let D=document.getElementById(U);if(!D&&z.includes(U)&&(D=document.getElementById("services")),D){const G=((V=j.current)==null?void 0:V.offsetHeight)||68,W=D.getBoundingClientRect().top+window.scrollY-G-10;window.scrollTo({top:W,behavior:"smooth"});return}t==null||t(U)},[t]),C=R.useCallback(U=>{b(U),i(!1),v(),x(U)},[v,x]),N=R.useCallback(()=>{i(!1),v(),f(!0)},[v]);R.useEffect(()=>{const U=()=>{P(window.scrollY>10),window.scrollY<120&&b("home")};return U(),window.addEventListener("scroll",U,{passive:!0}),()=>{window.removeEventListener("scroll",U)}},[]),R.useEffect(()=>{const z=["beforeafter","services","faq"].map(V=>document.getElementById(V)).filter(Boolean);if(z.length===0||!("IntersectionObserver"in window))return;const D=new IntersectionObserver(V=>{var W;const G=V.filter(te=>te.isIntersecting).sort((te,oe)=>oe.intersectionRatio-te.intersectionRatio)[0];(W=G==null?void 0:G.target)!=null&&W.id&&b(G.target.id)},{rootMargin:"-25% 0px -60% 0px",threshold:[.05,.2,.4]});return z.forEach(V=>{D.observe(V)}),()=>{D.disconnect()}},[]),R.useEffect(()=>{const U=D=>{var te,oe,Se;const V=(te=_.current)==null?void 0:te.contains(D.target),G=(oe=g.current)==null?void 0:oe.contains(D.target),W=(Se=w.current)==null?void 0:Se.contains(D.target);!V&&!G&&l(!1),W||d(!1)},z=D=>{D.key==="Escape"&&v()};return document.addEventListener("mousedown",U),window.addEventListener("keydown",z),()=>{document.removeEventListener("mousedown",U),window.removeEventListener("keydown",z)}},[v]);const M=["services","sofa","mattress","carpet"].includes(m),k=U=>["relative inline-flex h-10 items-center justify-center gap-1.5","rounded-xl px-3.5 text-sm font-extrabold","transition-colors duration-200",U?"bg-white/10 text-[var(--lumora-lime-light)]":"text-white/75 hover:bg-white/[0.06] hover:text-white"].join(" ");return a.jsxs(a.Fragment,{children:[a.jsx("a",{href:"#beforeafter",className:`\r
          sr-only\r
          focus:not-sr-only\r
          focus:fixed\r
          focus:start-3\r
          focus:top-3\r
          focus:z-[99999]\r
          focus:rounded-xl\r
          focus:bg-white\r
          focus:px-4\r
          focus:py-2\r
          focus:text-slate-900\r
          focus:shadow-xl\r
        `,children:I.skip}),a.jsxs("header",{ref:j,dir:r?"rtl":"ltr",className:["sticky top-0 z-[9998] w-full border-b","transition-colors duration-200",E?["border-white/10","bg-[rgba(8,12,29,0.97)]","shadow-[0_10px_30px_rgba(3,7,24,0.22)]","backdrop-blur-xl"].join(" "):["border-white/[0.08]","bg-[rgba(8,12,29,0.94)]","backdrop-blur-lg"].join(" ")].join(" "),children:[a.jsx("div",{className:"mx-auto max-w-7xl px-3 sm:px-6",children:a.jsxs("div",{className:"flex h-[66px] items-center justify-between gap-2 sm:h-[72px]",children:[a.jsxs("button",{type:"button",dir:"ltr",onClick:()=>C("home"),"aria-label":I.home,className:`\r
                flex\r
                min-w-0\r
                shrink-0\r
                items-center\r
                gap-2.5\r
                rounded-xl\r
              `,children:[a.jsx("span",{className:`\r
                  flex\r
                  h-11\r
                  w-11\r
                  shrink-0\r
                  items-center\r
                  justify-center\r
                  overflow-hidden\r
                  rounded-full\r
                  border\r
                  border-[rgba(174,221,57,0.32)]\r
                  bg-[var(--lumora-navy-900)]\r
                  sm:h-12\r
                  sm:w-12\r
                `,children:a.jsx("img",{src:"/lumora-icon.png",alt:"","aria-hidden":"true",draggable:!1,className:"h-full w-full object-cover"})}),a.jsxs("span",{className:"hidden sm:block",children:[a.jsx("span",{className:`\r
                    block\r
                    text-[16px]\r
                    font-black\r
                    leading-none\r
                    tracking-[0.08em]\r
                    text-white\r
                  `,children:I.brand}),a.jsx("span",{className:`\r
                    mt-1\r
                    block\r
                    text-[8px]\r
                    font-black\r
                    leading-none\r
                    tracking-[0.3em]\r
                    text-[var(--lumora-lime)]\r
                  `,children:I.brandSub})]})]}),a.jsxs("nav",{"aria-label":"Primary navigation",className:`\r
                hidden\r
                items-center\r
                gap-1\r
                lg:flex\r
              `,children:[a.jsx("button",{type:"button",onClick:()=>C("beforeafter"),className:k(m==="beforeafter"),children:I.results}),a.jsxs("div",{ref:w,className:"relative",children:[a.jsxs("button",{type:"button",onClick:()=>{d(U=>!U),l(!1)},className:k(M),"aria-expanded":u,"aria-haspopup":"menu",children:[a.jsx("span",{children:I.services}),a.jsx(Xa,{"aria-hidden":"true",className:["h-4 w-4 transition-transform duration-200",u?"rotate-180":""].join(" ")})]}),u&&a.jsxs("div",{role:"menu",className:["absolute top-full mt-2 w-[260px]","rounded-2xl border border-white/10","bg-[rgba(8,12,29,0.98)] p-2","shadow-[0_20px_55px_rgba(0,0,0,0.38)]","backdrop-blur-xl",r?"right-0":"left-0"].join(" "),children:[a.jsxs("button",{type:"button",role:"menuitem",onClick:()=>C("services"),className:`\r
                        mb-1\r
                        flex\r
                        w-full\r
                        items-center\r
                        justify-between\r
                        rounded-xl\r
                        px-3\r
                        py-2.5\r
                        text-start\r
                        text-sm\r
                        font-extrabold\r
                        text-[var(--lumora-lime-light)]\r
                        transition\r
                        hover:bg-white/[0.06]\r
                      `,children:[a.jsx("span",{children:I.allServices}),m==="services"&&a.jsx(ys,{"aria-hidden":"true",className:"h-4 w-4"})]}),a.jsx("div",{className:"my-1 h-px bg-white/[0.08]"}),(Z=(K=O.find(U=>U.id==="services"))==null?void 0:K.subItems)==null?void 0:Z.map(U=>{const z=U.icon,D=m===U.id;return a.jsxs("button",{type:"button",role:"menuitem",onClick:()=>C(U.id),className:["flex w-full items-center gap-3","rounded-xl px-3 py-2.5","text-start text-sm font-bold","transition",D?["bg-[rgba(174,221,57,0.10)]","text-[var(--lumora-lime-light)]"].join(" "):["text-white/72","hover:bg-white/[0.06]","hover:text-white"].join(" ")].join(" "),children:[a.jsx("span",{className:`\r
                                  flex\r
                                  h-8\r
                                  w-8\r
                                  shrink-0\r
                                  items-center\r
                                  justify-center\r
                                  rounded-lg\r
                                  bg-[rgba(16,148,192,0.10)]\r
                                  text-[var(--lumora-cyan-light)]\r
                                `,children:a.jsx(z,{"aria-hidden":"true",className:"h-4 w-4"})}),a.jsx("span",{className:"flex-1",children:U.label}),D&&a.jsx(ys,{"aria-hidden":"true",className:"h-4 w-4"})]},U.id)})]})]}),a.jsx("button",{type:"button",onClick:()=>C("faq"),className:k(m==="faq"),children:I.faq})]}),a.jsxs("div",{className:"hidden items-center gap-2 lg:flex",children:[a.jsxs("div",{ref:_,className:"relative",children:[a.jsxs("button",{type:"button",onClick:()=>{l(U=>!U),d(!1)},className:`\r
                    inline-flex\r
                    h-10\r
                    items-center\r
                    gap-1.5\r
                    rounded-xl\r
                    border\r
                    border-white/10\r
                    bg-white/[0.04]\r
                    px-3\r
                    text-xs\r
                    font-extrabold\r
                    text-white/80\r
                    transition\r
                    hover:bg-white/[0.07]\r
                    hover:text-white\r
                  `,"aria-expanded":o,children:[a.jsx("span",{children:L.short}),a.jsx(Xa,{"aria-hidden":"true",className:["h-3.5 w-3.5 transition-transform",o?"rotate-180":""].join(" ")})]}),o&&a.jsx(Tv,{lang:e,isRTL:r,onSelect:U=>{n(U),l(!1)}})]}),a.jsxs("button",{type:"button",onClick:()=>window.dispatchEvent(new Event("lumora:open-order")),className:`\r
                  inline-flex\r
                  h-10\r
                  items-center\r
                  justify-center\r
                  gap-2\r
                  rounded-xl\r
                  bg-[var(--lumora-lime)]\r
                  px-4\r
                  text-sm\r
                  font-black\r
                  text-[var(--lumora-navy-950)]\r
                  transition\r
                  hover:brightness-105\r
                  active:scale-[0.98]\r
                `,children:[a.jsx(ko,{"aria-hidden":"true",className:"h-4 w-4"}),a.jsx("span",{children:I.request})]})]}),a.jsxs("div",{className:"flex items-center gap-1.5 lg:hidden",children:[a.jsxs("div",{ref:g,className:"relative",children:[a.jsxs("button",{type:"button",onClick:()=>l(U=>!U),"aria-label":I.language,"aria-expanded":o,className:`\r
                    flex\r
                    h-10\r
                    min-w-10\r
                    items-center\r
                    justify-center\r
                    gap-1\r
                    rounded-xl\r
                    border\r
                    border-white/10\r
                    bg-white/[0.05]\r
                    px-2\r
                    text-[11px]\r
                    font-black\r
                    text-white\r
                  `,children:[a.jsx("span",{children:L.short}),a.jsx(Xa,{"aria-hidden":"true",className:["h-3 w-3 transition-transform",o?"rotate-180":""].join(" ")})]}),o&&a.jsx(Tv,{lang:e,isRTL:r,onSelect:U=>{n(U),l(!1)}})]}),a.jsx("button",{type:"button",onClick:N,"aria-label":I.contact,className:`\r
                  flex\r
                  h-10\r
                  w-10\r
                  items-center\r
                  justify-center\r
                  rounded-xl\r
                  border\r
                  border-[rgba(174,221,57,0.26)]\r
                  bg-[rgba(174,221,57,0.08)]\r
                  text-[var(--lumora-lime-light)]\r
                  active:scale-95\r
                `,children:a.jsx(ko,{"aria-hidden":"true",className:"h-[18px] w-[18px]"})}),a.jsx("button",{type:"button",onClick:()=>{v(),i(!0)},"aria-label":I.openMenu,className:`\r
                  flex\r
                  h-10\r
                  w-10\r
                  items-center\r
                  justify-center\r
                  rounded-xl\r
                  border\r
                  border-white/10\r
                  bg-white/[0.05]\r
                  text-white\r
                  active:scale-95\r
                `,children:a.jsx(U2,{"aria-hidden":"true",className:"h-5 w-5"})})]})]})}),a.jsx(pI,{menuOpen:s,setMenuOpen:i,navItems:O,scrollToSection:C,activeId:m,hintText:I.menuHint,labels:I})]}),a.jsx(mI,{open:h,onClose:()=>f(!1),contacts:S,lang:e}),a.jsx("a",{href:"https://wa.me/972543075619?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D8%AA%D9%86%D8%B8%D9%8A%D9%81.",target:"_blank",rel:"noopener noreferrer","aria-label":e==="en"?"WhatsApp":e==="he"?"וואטסאפ":"واتساب",className:["fixed bottom-4 z-[9997]","flex h-14 w-14 items-center justify-center","rounded-full border border-white/25","bg-[#25D366] text-white","shadow-[0_12px_30px_rgba(0,0,0,0.24)]","transition-transform duration-200","hover:-translate-y-1","active:scale-95",r?"left-4":"right-4"].join(" "),children:a.jsx(ko,{"aria-hidden":"true",className:"h-6 w-6"})})]})}function Tv({lang:t,isRTL:e,onSelect:n}){return a.jsx("div",{className:["absolute top-full z-[9999] mt-2","w-[170px] rounded-2xl","border border-white/10","bg-[rgba(8,12,29,0.98)]","p-2 shadow-[0_18px_50px_rgba(0,0,0,0.38)]","backdrop-blur-xl",e?"left-0":"right-0"].join(" "),children:wp.map(r=>{const s=t===r.code;return a.jsxs("button",{type:"button",onClick:()=>n(r.code),className:["flex h-10 w-full items-center gap-2.5","rounded-xl px-3 text-start","text-sm font-bold transition",s?["bg-[rgba(174,221,57,0.10)]","text-[var(--lumora-lime-light)]"].join(" "):["text-white/72","hover:bg-white/[0.06]","hover:text-white"].join(" ")].join(" "),children:[a.jsx("span",{className:`\r
                flex\r
                h-6\r
                min-w-8\r
                items-center\r
                justify-center\r
                rounded-md\r
                bg-white/[0.05]\r
                text-[10px]\r
                font-black\r
              `,children:r.short}),a.jsx("span",{className:"flex-1",children:r.label}),s&&a.jsx(ys,{"aria-hidden":"true",className:"h-4 w-4"})]},r.code)})})}const Wm="/assets/hero1-d2b1a281.jpg",vI=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zx=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},wI=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],l=t[n++],u=((s&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Ux={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,l=o?t[s+1]:0,u=s+2<t.length,d=u?t[s+2]:0,h=i>>2,f=(i&3)<<4|l>>4;let m=(l&15)<<2|d>>6,b=d&63;u||(b=64,o||(m=64)),r.push(n[h],n[f],n[m],n[b])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(zx(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):wI(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],l=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||l==null||d==null||f==null)throw new xI;const m=i<<2|l>>4;if(r.push(m),d!==64){const b=l<<4&240|d>>2;if(r.push(b),f!==64){const E=d<<6&192|f;r.push(E)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class xI extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const bI=function(t){const e=zx(t);return Ux.encodeByteArray(e,!0)},Qu=function(t){return bI(t).replace(/\./g,"")},Bx=function(t){try{return Ux.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _I(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const EI=()=>_I().__FIREBASE_DEFAULTS__,SI=()=>{if(typeof process>"u"||typeof process.env>"u")return;const t={}.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},TI=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Bx(t[1]);return e&&JSON.parse(e)},Fd=()=>{try{return vI()||EI()||SI()||TI()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},$x=t=>{var e,n;return(n=(e=Fd())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},II=t=>{const e=$x(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},Hx=()=>{var t;return(t=Fd())==null?void 0:t.config},qx=t=>{var e;return(e=Fd())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kI{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function na(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Wx(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CI(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",s=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...t},l="";return[Qu(JSON.stringify(n)),Qu(JSON.stringify(o)),l].join(".")}const Ja={};function NI(){const t={prod:[],emulator:[]};for(const e of Object.keys(Ja))Ja[e]?t.emulator.push(e):t.prod.push(e);return t}function AI(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Iv=!1;function Gx(t,e){if(typeof window>"u"||typeof document>"u"||!na(window.location.host)||Ja[t]===e||Ja[t]||Iv)return;Ja[t]=e;function n(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=NI().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function l(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function u(m,b){m.setAttribute("width","24"),m.setAttribute("id",b),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{Iv=!0,o()},m}function h(m,b){m.setAttribute("id",b),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function f(){const m=AI(r),b=n("text"),E=document.getElementById(b)||document.createElement("span"),P=n("learnmore"),j=document.getElementById(P)||document.createElement("a"),_=n("preprendIcon"),g=document.getElementById(_)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const w=m.element;l(w),h(j,P);const I=d();u(g,_),w.append(g,E,j,I),document.body.appendChild(w)}i?(E.innerText="Preview backend disconnected.",g.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(g.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,E.innerText="Preview backend running in this workspace."),E.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ft(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function PI(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ft())}function jI(){var e;const t=(e=Fd())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function RI(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function MI(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function LI(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function DI(){const t=Ft();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function OI(){return!jI()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function VI(){try{return typeof indexedDB=="object"}catch{return!1}}function FI(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zI="FirebaseError";class $r extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=zI,Object.setPrototypeOf(this,$r.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ql.prototype.create)}}class ql{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?UI(i,r):"Error",l=`${this.serviceName}: ${o} (${s}).`;return new $r(s,l,r)}}function UI(t,e){return t.replace(BI,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const BI=/\{\$([^}]+)}/g;function $I(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Si(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(kv(i)&&kv(o)){if(!Si(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function kv(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wl(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function La(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Da(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function HI(t,e){const n=new qI(t,e);return n.subscribe.bind(n)}class qI{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");WI(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=$h),s.error===void 0&&(s.error=$h),s.complete===void 0&&(s.complete=$h);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function WI(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function $h(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function it(t){return t&&t._delegate?t._delegate:t}class Ti{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ui="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GI{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new kI;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(QI(e))try{this.getOrInitializeService({instanceIdentifier:ui})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=ui){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=ui){return this.instances.has(e)}getOptions(e=ui){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(i);r===l&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:KI(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=ui){return this.component?this.component.multipleInstances?e:ui:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function KI(t){return t===ui?void 0:t}function QI(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YI{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new GI(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(xe||(xe={}));const XI={debug:xe.DEBUG,verbose:xe.VERBOSE,info:xe.INFO,warn:xe.WARN,error:xe.ERROR,silent:xe.SILENT},JI=xe.INFO,ZI={[xe.DEBUG]:"log",[xe.VERBOSE]:"log",[xe.INFO]:"info",[xe.WARN]:"warn",[xe.ERROR]:"error"},ek=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=ZI[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Gm{constructor(e){this.name=e,this._logLevel=JI,this._logHandler=ek,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in xe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?XI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,xe.DEBUG,...e),this._logHandler(this,xe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,xe.VERBOSE,...e),this._logHandler(this,xe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,xe.INFO,...e),this._logHandler(this,xe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,xe.WARN,...e),this._logHandler(this,xe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,xe.ERROR,...e),this._logHandler(this,xe.ERROR,...e)}}const tk=(t,e)=>e.some(n=>t instanceof n);let Cv,Nv;function nk(){return Cv||(Cv=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function rk(){return Nv||(Nv=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Kx=new WeakMap,xp=new WeakMap,Qx=new WeakMap,Hh=new WeakMap,Km=new WeakMap;function sk(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(Cs(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Kx.set(n,t)}).catch(()=>{}),Km.set(e,t),e}function ik(t){if(xp.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});xp.set(t,e)}let bp={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return xp.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Qx.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Cs(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function ok(t){bp=t(bp)}function ak(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(qh(this),e,...n);return Qx.set(r,e.sort?e.sort():[e]),Cs(r)}:rk().includes(t)?function(...e){return t.apply(qh(this),e),Cs(Kx.get(this))}:function(...e){return Cs(t.apply(qh(this),e))}}function lk(t){return typeof t=="function"?ak(t):(t instanceof IDBTransaction&&ik(t),tk(t,nk())?new Proxy(t,bp):t)}function Cs(t){if(t instanceof IDBRequest)return sk(t);if(Hh.has(t))return Hh.get(t);const e=lk(t);return e!==t&&(Hh.set(t,e),Km.set(e,t)),e}const qh=t=>Km.get(t);function ck(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),l=Cs(o);return r&&o.addEventListener("upgradeneeded",u=>{r(Cs(o.result),u.oldVersion,u.newVersion,Cs(o.transaction),u)}),n&&o.addEventListener("blocked",u=>n(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}const uk=["get","getKey","getAll","getAllKeys","count"],dk=["put","add","delete","clear"],Wh=new Map;function Av(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Wh.get(e))return Wh.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=dk.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||uk.includes(n)))return;const i=async function(o,...l){const u=this.transaction(o,s?"readwrite":"readonly");let d=u.store;return r&&(d=d.index(l.shift())),(await Promise.all([d[n](...l),s&&u.done]))[0]};return Wh.set(e,i),i}ok(t=>({...t,get:(e,n,r)=>Av(e,n)||t.get(e,n,r),has:(e,n)=>!!Av(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hk{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(fk(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function fk(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const _p="@firebase/app",Pv="0.14.6";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fr=new Gm("@firebase/app"),pk="@firebase/app-compat",mk="@firebase/analytics-compat",gk="@firebase/analytics",yk="@firebase/app-check-compat",vk="@firebase/app-check",wk="@firebase/auth",xk="@firebase/auth-compat",bk="@firebase/database",_k="@firebase/data-connect",Ek="@firebase/database-compat",Sk="@firebase/functions",Tk="@firebase/functions-compat",Ik="@firebase/installations",kk="@firebase/installations-compat",Ck="@firebase/messaging",Nk="@firebase/messaging-compat",Ak="@firebase/performance",Pk="@firebase/performance-compat",jk="@firebase/remote-config",Rk="@firebase/remote-config-compat",Mk="@firebase/storage",Lk="@firebase/storage-compat",Dk="@firebase/firestore",Ok="@firebase/ai",Vk="@firebase/firestore-compat",Fk="firebase",zk="12.6.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ep="[DEFAULT]",Uk={[_p]:"fire-core",[pk]:"fire-core-compat",[gk]:"fire-analytics",[mk]:"fire-analytics-compat",[vk]:"fire-app-check",[yk]:"fire-app-check-compat",[wk]:"fire-auth",[xk]:"fire-auth-compat",[bk]:"fire-rtdb",[_k]:"fire-data-connect",[Ek]:"fire-rtdb-compat",[Sk]:"fire-fn",[Tk]:"fire-fn-compat",[Ik]:"fire-iid",[kk]:"fire-iid-compat",[Ck]:"fire-fcm",[Nk]:"fire-fcm-compat",[Ak]:"fire-perf",[Pk]:"fire-perf-compat",[jk]:"fire-rc",[Rk]:"fire-rc-compat",[Mk]:"fire-gcs",[Lk]:"fire-gcs-compat",[Dk]:"fire-fst",[Vk]:"fire-fst-compat",[Ok]:"fire-vertex","fire-js":"fire-js",[Fk]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Il=new Map,Bk=new Map,Sp=new Map;function jv(t,e){try{t.container.addComponent(e)}catch(n){Fr.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function $o(t){const e=t.name;if(Sp.has(e))return Fr.debug(`There were multiple attempts to register component ${e}.`),!1;Sp.set(e,t);for(const n of Il.values())jv(n,t);for(const n of Bk.values())jv(n,t);return!0}function Qm(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Bn(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $k={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ns=new ql("app","Firebase",$k);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hk{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Ti("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ns.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ra=zk;function Yx(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:Ep,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw Ns.create("bad-app-name",{appName:String(s)});if(n||(n=Hx()),!n)throw Ns.create("no-options");const i=Il.get(s);if(i){if(Si(n,i.options)&&Si(r,i.config))return i;throw Ns.create("duplicate-app",{appName:s})}const o=new YI(s);for(const u of Sp.values())o.addComponent(u);const l=new Hk(n,r,o);return Il.set(s,l),l}function Ym(t=Ep){const e=Il.get(t);if(!e&&t===Ep&&Hx())return Yx();if(!e)throw Ns.create("no-app",{appName:t});return e}function qk(){return Array.from(Il.values())}function As(t,e,n){let r=Uk[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Fr.warn(o.join(" "));return}$o(new Ti(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wk="firebase-heartbeat-database",Gk=1,kl="firebase-heartbeat-store";let Gh=null;function Xx(){return Gh||(Gh=ck(Wk,Gk,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(kl)}catch(n){console.warn(n)}}}}).catch(t=>{throw Ns.create("idb-open",{originalErrorMessage:t.message})})),Gh}async function Kk(t){try{const n=(await Xx()).transaction(kl),r=await n.objectStore(kl).get(Jx(t));return await n.done,r}catch(e){if(e instanceof $r)Fr.warn(e.message);else{const n=Ns.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Fr.warn(n.message)}}}async function Rv(t,e){try{const r=(await Xx()).transaction(kl,"readwrite");await r.objectStore(kl).put(e,Jx(t)),await r.done}catch(n){if(n instanceof $r)Fr.warn(n.message);else{const r=Ns.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Fr.warn(r.message)}}}function Jx(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qk=1024,Yk=30;class Xk{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Zk(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Mv();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>Yk){const o=eC(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Fr.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Mv(),{heartbeatsToSend:r,unsentEntries:s}=Jk(this._heartbeatsCache.heartbeats),i=Qu(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return Fr.warn(n),""}}}function Mv(){return new Date().toISOString().substring(0,10)}function Jk(t,e=Qk){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Lv(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),Lv(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class Zk{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return VI()?FI().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Kk(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Rv(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Rv(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Lv(t){return Qu(JSON.stringify({version:2,heartbeats:t})).length}function eC(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tC(t){$o(new Ti("platform-logger",e=>new hk(e),"PRIVATE")),$o(new Ti("heartbeat",e=>new Xk(e),"PRIVATE")),As(_p,Pv,t),As(_p,Pv,"esm2020"),As("fire-js","")}tC("");var Dv=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ps,Zx;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(S,v){function x(){}x.prototype=v.prototype,S.F=v.prototype,S.prototype=new x,S.prototype.constructor=S,S.D=function(C,N,M){for(var k=Array(arguments.length-2),K=2;K<arguments.length;K++)k[K-2]=arguments[K];return v.prototype[N].apply(C,k)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(S,v,x){x||(x=0);const C=Array(16);if(typeof v=="string")for(var N=0;N<16;++N)C[N]=v.charCodeAt(x++)|v.charCodeAt(x++)<<8|v.charCodeAt(x++)<<16|v.charCodeAt(x++)<<24;else for(N=0;N<16;++N)C[N]=v[x++]|v[x++]<<8|v[x++]<<16|v[x++]<<24;v=S.g[0],x=S.g[1],N=S.g[2];let M=S.g[3],k;k=v+(M^x&(N^M))+C[0]+3614090360&4294967295,v=x+(k<<7&4294967295|k>>>25),k=M+(N^v&(x^N))+C[1]+3905402710&4294967295,M=v+(k<<12&4294967295|k>>>20),k=N+(x^M&(v^x))+C[2]+606105819&4294967295,N=M+(k<<17&4294967295|k>>>15),k=x+(v^N&(M^v))+C[3]+3250441966&4294967295,x=N+(k<<22&4294967295|k>>>10),k=v+(M^x&(N^M))+C[4]+4118548399&4294967295,v=x+(k<<7&4294967295|k>>>25),k=M+(N^v&(x^N))+C[5]+1200080426&4294967295,M=v+(k<<12&4294967295|k>>>20),k=N+(x^M&(v^x))+C[6]+2821735955&4294967295,N=M+(k<<17&4294967295|k>>>15),k=x+(v^N&(M^v))+C[7]+4249261313&4294967295,x=N+(k<<22&4294967295|k>>>10),k=v+(M^x&(N^M))+C[8]+1770035416&4294967295,v=x+(k<<7&4294967295|k>>>25),k=M+(N^v&(x^N))+C[9]+2336552879&4294967295,M=v+(k<<12&4294967295|k>>>20),k=N+(x^M&(v^x))+C[10]+4294925233&4294967295,N=M+(k<<17&4294967295|k>>>15),k=x+(v^N&(M^v))+C[11]+2304563134&4294967295,x=N+(k<<22&4294967295|k>>>10),k=v+(M^x&(N^M))+C[12]+1804603682&4294967295,v=x+(k<<7&4294967295|k>>>25),k=M+(N^v&(x^N))+C[13]+4254626195&4294967295,M=v+(k<<12&4294967295|k>>>20),k=N+(x^M&(v^x))+C[14]+2792965006&4294967295,N=M+(k<<17&4294967295|k>>>15),k=x+(v^N&(M^v))+C[15]+1236535329&4294967295,x=N+(k<<22&4294967295|k>>>10),k=v+(N^M&(x^N))+C[1]+4129170786&4294967295,v=x+(k<<5&4294967295|k>>>27),k=M+(x^N&(v^x))+C[6]+3225465664&4294967295,M=v+(k<<9&4294967295|k>>>23),k=N+(v^x&(M^v))+C[11]+643717713&4294967295,N=M+(k<<14&4294967295|k>>>18),k=x+(M^v&(N^M))+C[0]+3921069994&4294967295,x=N+(k<<20&4294967295|k>>>12),k=v+(N^M&(x^N))+C[5]+3593408605&4294967295,v=x+(k<<5&4294967295|k>>>27),k=M+(x^N&(v^x))+C[10]+38016083&4294967295,M=v+(k<<9&4294967295|k>>>23),k=N+(v^x&(M^v))+C[15]+3634488961&4294967295,N=M+(k<<14&4294967295|k>>>18),k=x+(M^v&(N^M))+C[4]+3889429448&4294967295,x=N+(k<<20&4294967295|k>>>12),k=v+(N^M&(x^N))+C[9]+568446438&4294967295,v=x+(k<<5&4294967295|k>>>27),k=M+(x^N&(v^x))+C[14]+3275163606&4294967295,M=v+(k<<9&4294967295|k>>>23),k=N+(v^x&(M^v))+C[3]+4107603335&4294967295,N=M+(k<<14&4294967295|k>>>18),k=x+(M^v&(N^M))+C[8]+1163531501&4294967295,x=N+(k<<20&4294967295|k>>>12),k=v+(N^M&(x^N))+C[13]+2850285829&4294967295,v=x+(k<<5&4294967295|k>>>27),k=M+(x^N&(v^x))+C[2]+4243563512&4294967295,M=v+(k<<9&4294967295|k>>>23),k=N+(v^x&(M^v))+C[7]+1735328473&4294967295,N=M+(k<<14&4294967295|k>>>18),k=x+(M^v&(N^M))+C[12]+2368359562&4294967295,x=N+(k<<20&4294967295|k>>>12),k=v+(x^N^M)+C[5]+4294588738&4294967295,v=x+(k<<4&4294967295|k>>>28),k=M+(v^x^N)+C[8]+2272392833&4294967295,M=v+(k<<11&4294967295|k>>>21),k=N+(M^v^x)+C[11]+1839030562&4294967295,N=M+(k<<16&4294967295|k>>>16),k=x+(N^M^v)+C[14]+4259657740&4294967295,x=N+(k<<23&4294967295|k>>>9),k=v+(x^N^M)+C[1]+2763975236&4294967295,v=x+(k<<4&4294967295|k>>>28),k=M+(v^x^N)+C[4]+1272893353&4294967295,M=v+(k<<11&4294967295|k>>>21),k=N+(M^v^x)+C[7]+4139469664&4294967295,N=M+(k<<16&4294967295|k>>>16),k=x+(N^M^v)+C[10]+3200236656&4294967295,x=N+(k<<23&4294967295|k>>>9),k=v+(x^N^M)+C[13]+681279174&4294967295,v=x+(k<<4&4294967295|k>>>28),k=M+(v^x^N)+C[0]+3936430074&4294967295,M=v+(k<<11&4294967295|k>>>21),k=N+(M^v^x)+C[3]+3572445317&4294967295,N=M+(k<<16&4294967295|k>>>16),k=x+(N^M^v)+C[6]+76029189&4294967295,x=N+(k<<23&4294967295|k>>>9),k=v+(x^N^M)+C[9]+3654602809&4294967295,v=x+(k<<4&4294967295|k>>>28),k=M+(v^x^N)+C[12]+3873151461&4294967295,M=v+(k<<11&4294967295|k>>>21),k=N+(M^v^x)+C[15]+530742520&4294967295,N=M+(k<<16&4294967295|k>>>16),k=x+(N^M^v)+C[2]+3299628645&4294967295,x=N+(k<<23&4294967295|k>>>9),k=v+(N^(x|~M))+C[0]+4096336452&4294967295,v=x+(k<<6&4294967295|k>>>26),k=M+(x^(v|~N))+C[7]+1126891415&4294967295,M=v+(k<<10&4294967295|k>>>22),k=N+(v^(M|~x))+C[14]+2878612391&4294967295,N=M+(k<<15&4294967295|k>>>17),k=x+(M^(N|~v))+C[5]+4237533241&4294967295,x=N+(k<<21&4294967295|k>>>11),k=v+(N^(x|~M))+C[12]+1700485571&4294967295,v=x+(k<<6&4294967295|k>>>26),k=M+(x^(v|~N))+C[3]+2399980690&4294967295,M=v+(k<<10&4294967295|k>>>22),k=N+(v^(M|~x))+C[10]+4293915773&4294967295,N=M+(k<<15&4294967295|k>>>17),k=x+(M^(N|~v))+C[1]+2240044497&4294967295,x=N+(k<<21&4294967295|k>>>11),k=v+(N^(x|~M))+C[8]+1873313359&4294967295,v=x+(k<<6&4294967295|k>>>26),k=M+(x^(v|~N))+C[15]+4264355552&4294967295,M=v+(k<<10&4294967295|k>>>22),k=N+(v^(M|~x))+C[6]+2734768916&4294967295,N=M+(k<<15&4294967295|k>>>17),k=x+(M^(N|~v))+C[13]+1309151649&4294967295,x=N+(k<<21&4294967295|k>>>11),k=v+(N^(x|~M))+C[4]+4149444226&4294967295,v=x+(k<<6&4294967295|k>>>26),k=M+(x^(v|~N))+C[11]+3174756917&4294967295,M=v+(k<<10&4294967295|k>>>22),k=N+(v^(M|~x))+C[2]+718787259&4294967295,N=M+(k<<15&4294967295|k>>>17),k=x+(M^(N|~v))+C[9]+3951481745&4294967295,S.g[0]=S.g[0]+v&4294967295,S.g[1]=S.g[1]+(N+(k<<21&4294967295|k>>>11))&4294967295,S.g[2]=S.g[2]+N&4294967295,S.g[3]=S.g[3]+M&4294967295}r.prototype.v=function(S,v){v===void 0&&(v=S.length);const x=v-this.blockSize,C=this.C;let N=this.h,M=0;for(;M<v;){if(N==0)for(;M<=x;)s(this,S,M),M+=this.blockSize;if(typeof S=="string"){for(;M<v;)if(C[N++]=S.charCodeAt(M++),N==this.blockSize){s(this,C),N=0;break}}else for(;M<v;)if(C[N++]=S[M++],N==this.blockSize){s(this,C),N=0;break}}this.h=N,this.o+=v},r.prototype.A=function(){var S=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);S[0]=128;for(var v=1;v<S.length-8;++v)S[v]=0;v=this.o*8;for(var x=S.length-8;x<S.length;++x)S[x]=v&255,v/=256;for(this.v(S),S=Array(16),v=0,x=0;x<4;++x)for(let C=0;C<32;C+=8)S[v++]=this.g[x]>>>C&255;return S};function i(S,v){var x=l;return Object.prototype.hasOwnProperty.call(x,S)?x[S]:x[S]=v(S)}function o(S,v){this.h=v;const x=[];let C=!0;for(let N=S.length-1;N>=0;N--){const M=S[N]|0;C&&M==v||(x[N]=M,C=!1)}this.g=x}var l={};function u(S){return-128<=S&&S<128?i(S,function(v){return new o([v|0],v<0?-1:0)}):new o([S|0],S<0?-1:0)}function d(S){if(isNaN(S)||!isFinite(S))return f;if(S<0)return j(d(-S));const v=[];let x=1;for(let C=0;S>=x;C++)v[C]=S/x|0,x*=4294967296;return new o(v,0)}function h(S,v){if(S.length==0)throw Error("number format error: empty string");if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(S.charAt(0)=="-")return j(h(S.substring(1),v));if(S.indexOf("-")>=0)throw Error('number format error: interior "-" character');const x=d(Math.pow(v,8));let C=f;for(let M=0;M<S.length;M+=8){var N=Math.min(8,S.length-M);const k=parseInt(S.substring(M,M+N),v);N<8?(N=d(Math.pow(v,N)),C=C.j(N).add(d(k))):(C=C.j(x),C=C.add(d(k)))}return C}var f=u(0),m=u(1),b=u(16777216);t=o.prototype,t.m=function(){if(P(this))return-j(this).m();let S=0,v=1;for(let x=0;x<this.g.length;x++){const C=this.i(x);S+=(C>=0?C:4294967296+C)*v,v*=4294967296}return S},t.toString=function(S){if(S=S||10,S<2||36<S)throw Error("radix out of range: "+S);if(E(this))return"0";if(P(this))return"-"+j(this).toString(S);const v=d(Math.pow(S,6));var x=this;let C="";for(;;){const N=I(x,v).g;x=_(x,N.j(v));let M=((x.g.length>0?x.g[0]:x.h)>>>0).toString(S);if(x=N,E(x))return M+C;for(;M.length<6;)M="0"+M;C=M+C}},t.i=function(S){return S<0?0:S<this.g.length?this.g[S]:this.h};function E(S){if(S.h!=0)return!1;for(let v=0;v<S.g.length;v++)if(S.g[v]!=0)return!1;return!0}function P(S){return S.h==-1}t.l=function(S){return S=_(this,S),P(S)?-1:E(S)?0:1};function j(S){const v=S.g.length,x=[];for(let C=0;C<v;C++)x[C]=~S.g[C];return new o(x,~S.h).add(m)}t.abs=function(){return P(this)?j(this):this},t.add=function(S){const v=Math.max(this.g.length,S.g.length),x=[];let C=0;for(let N=0;N<=v;N++){let M=C+(this.i(N)&65535)+(S.i(N)&65535),k=(M>>>16)+(this.i(N)>>>16)+(S.i(N)>>>16);C=k>>>16,M&=65535,k&=65535,x[N]=k<<16|M}return new o(x,x[x.length-1]&-2147483648?-1:0)};function _(S,v){return S.add(j(v))}t.j=function(S){if(E(this)||E(S))return f;if(P(this))return P(S)?j(this).j(j(S)):j(j(this).j(S));if(P(S))return j(this.j(j(S)));if(this.l(b)<0&&S.l(b)<0)return d(this.m()*S.m());const v=this.g.length+S.g.length,x=[];for(var C=0;C<2*v;C++)x[C]=0;for(C=0;C<this.g.length;C++)for(let N=0;N<S.g.length;N++){const M=this.i(C)>>>16,k=this.i(C)&65535,K=S.i(N)>>>16,Z=S.i(N)&65535;x[2*C+2*N]+=k*Z,g(x,2*C+2*N),x[2*C+2*N+1]+=M*Z,g(x,2*C+2*N+1),x[2*C+2*N+1]+=k*K,g(x,2*C+2*N+1),x[2*C+2*N+2]+=M*K,g(x,2*C+2*N+2)}for(S=0;S<v;S++)x[S]=x[2*S+1]<<16|x[2*S];for(S=v;S<2*v;S++)x[S]=0;return new o(x,0)};function g(S,v){for(;(S[v]&65535)!=S[v];)S[v+1]+=S[v]>>>16,S[v]&=65535,v++}function w(S,v){this.g=S,this.h=v}function I(S,v){if(E(v))throw Error("division by zero");if(E(S))return new w(f,f);if(P(S))return v=I(j(S),v),new w(j(v.g),j(v.h));if(P(v))return v=I(S,j(v)),new w(j(v.g),v.h);if(S.g.length>30){if(P(S)||P(v))throw Error("slowDivide_ only works with positive integers.");for(var x=m,C=v;C.l(S)<=0;)x=O(x),C=O(C);var N=L(x,1),M=L(C,1);for(C=L(C,2),x=L(x,2);!E(C);){var k=M.add(C);k.l(S)<=0&&(N=N.add(x),M=k),C=L(C,1),x=L(x,1)}return v=_(S,N.j(v)),new w(N,v)}for(N=f;S.l(v)>=0;){for(x=Math.max(1,Math.floor(S.m()/v.m())),C=Math.ceil(Math.log(x)/Math.LN2),C=C<=48?1:Math.pow(2,C-48),M=d(x),k=M.j(v);P(k)||k.l(S)>0;)x-=C,M=d(x),k=M.j(v);E(M)&&(M=m),N=N.add(M),S=_(S,k)}return new w(N,S)}t.B=function(S){return I(this,S).h},t.and=function(S){const v=Math.max(this.g.length,S.g.length),x=[];for(let C=0;C<v;C++)x[C]=this.i(C)&S.i(C);return new o(x,this.h&S.h)},t.or=function(S){const v=Math.max(this.g.length,S.g.length),x=[];for(let C=0;C<v;C++)x[C]=this.i(C)|S.i(C);return new o(x,this.h|S.h)},t.xor=function(S){const v=Math.max(this.g.length,S.g.length),x=[];for(let C=0;C<v;C++)x[C]=this.i(C)^S.i(C);return new o(x,this.h^S.h)};function O(S){const v=S.g.length+1,x=[];for(let C=0;C<v;C++)x[C]=S.i(C)<<1|S.i(C-1)>>>31;return new o(x,S.h)}function L(S,v){const x=v>>5;v%=32;const C=S.g.length-x,N=[];for(let M=0;M<C;M++)N[M]=v>0?S.i(M+x)>>>v|S.i(M+x+1)<<32-v:S.i(M+x);return new o(N,S.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Zx=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=h,Ps=o}).apply(typeof Dv<"u"?Dv:typeof self<"u"?self:typeof window<"u"?window:{});var Fc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var eb,Oa,tb,cu,Tp,nb,rb,sb;(function(){var t,e=Object.defineProperty;function n(c){c=[typeof globalThis=="object"&&globalThis,c,typeof window=="object"&&window,typeof self=="object"&&self,typeof Fc=="object"&&Fc];for(var p=0;p<c.length;++p){var y=c[p];if(y&&y.Math==Math)return y}throw Error("Cannot find global object")}var r=n(this);function s(c,p){if(p)e:{var y=r;c=c.split(".");for(var A=0;A<c.length-1;A++){var $=c[A];if(!($ in y))break e;y=y[$]}c=c[c.length-1],A=y[c],p=p(A),p!=A&&p!=null&&e(y,c,{configurable:!0,writable:!0,value:p})}}s("Symbol.dispose",function(c){return c||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(c){return c||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(c){return c||function(p){var y=[],A;for(A in p)Object.prototype.hasOwnProperty.call(p,A)&&y.push([A,p[A]]);return y}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function l(c){var p=typeof c;return p=="object"&&c!=null||p=="function"}function u(c,p,y){return c.call.apply(c.bind,arguments)}function d(c,p,y){return d=u,d.apply(null,arguments)}function h(c,p){var y=Array.prototype.slice.call(arguments,1);return function(){var A=y.slice();return A.push.apply(A,arguments),c.apply(this,A)}}function f(c,p){function y(){}y.prototype=p.prototype,c.Z=p.prototype,c.prototype=new y,c.prototype.constructor=c,c.Ob=function(A,$,H){for(var ee=Array(arguments.length-2),ge=2;ge<arguments.length;ge++)ee[ge-2]=arguments[ge];return p.prototype[$].apply(A,ee)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?c=>c&&AsyncContext.Snapshot.wrap(c):c=>c;function b(c){const p=c.length;if(p>0){const y=Array(p);for(let A=0;A<p;A++)y[A]=c[A];return y}return[]}function E(c,p){for(let A=1;A<arguments.length;A++){const $=arguments[A];var y=typeof $;if(y=y!="object"?y:$?Array.isArray($)?"array":y:"null",y=="array"||y=="object"&&typeof $.length=="number"){y=c.length||0;const H=$.length||0;c.length=y+H;for(let ee=0;ee<H;ee++)c[y+ee]=$[ee]}else c.push($)}}class P{constructor(p,y){this.i=p,this.j=y,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function j(c){o.setTimeout(()=>{throw c},0)}function _(){var c=S;let p=null;return c.g&&(p=c.g,c.g=c.g.next,c.g||(c.h=null),p.next=null),p}class g{constructor(){this.h=this.g=null}add(p,y){const A=w.get();A.set(p,y),this.h?this.h.next=A:this.g=A,this.h=A}}var w=new P(()=>new I,c=>c.reset());class I{constructor(){this.next=this.g=this.h=null}set(p,y){this.h=p,this.g=y,this.next=null}reset(){this.next=this.g=this.h=null}}let O,L=!1,S=new g,v=()=>{const c=Promise.resolve(void 0);O=()=>{c.then(x)}};function x(){for(var c;c=_();){try{c.h.call(c.g)}catch(y){j(y)}var p=w;p.j(c),p.h<100&&(p.h++,c.next=p.g,p.g=c)}L=!1}function C(){this.u=this.u,this.C=this.C}C.prototype.u=!1,C.prototype.dispose=function(){this.u||(this.u=!0,this.N())},C.prototype[Symbol.dispose]=function(){this.dispose()},C.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function N(c,p){this.type=c,this.g=this.target=p,this.defaultPrevented=!1}N.prototype.h=function(){this.defaultPrevented=!0};var M=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var c=!1,p=Object.defineProperty({},"passive",{get:function(){c=!0}});try{const y=()=>{};o.addEventListener("test",y,p),o.removeEventListener("test",y,p)}catch{}return c}();function k(c){return/^[\s\xa0]*$/.test(c)}function K(c,p){N.call(this,c?c.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,c&&this.init(c,p)}f(K,N),K.prototype.init=function(c,p){const y=this.type=c.type,A=c.changedTouches&&c.changedTouches.length?c.changedTouches[0]:null;this.target=c.target||c.srcElement,this.g=p,p=c.relatedTarget,p||(y=="mouseover"?p=c.fromElement:y=="mouseout"&&(p=c.toElement)),this.relatedTarget=p,A?(this.clientX=A.clientX!==void 0?A.clientX:A.pageX,this.clientY=A.clientY!==void 0?A.clientY:A.pageY,this.screenX=A.screenX||0,this.screenY=A.screenY||0):(this.clientX=c.clientX!==void 0?c.clientX:c.pageX,this.clientY=c.clientY!==void 0?c.clientY:c.pageY,this.screenX=c.screenX||0,this.screenY=c.screenY||0),this.button=c.button,this.key=c.key||"",this.ctrlKey=c.ctrlKey,this.altKey=c.altKey,this.shiftKey=c.shiftKey,this.metaKey=c.metaKey,this.pointerId=c.pointerId||0,this.pointerType=c.pointerType,this.state=c.state,this.i=c,c.defaultPrevented&&K.Z.h.call(this)},K.prototype.h=function(){K.Z.h.call(this);const c=this.i;c.preventDefault?c.preventDefault():c.returnValue=!1};var Z="closure_listenable_"+(Math.random()*1e6|0),U=0;function z(c,p,y,A,$){this.listener=c,this.proxy=null,this.src=p,this.type=y,this.capture=!!A,this.ha=$,this.key=++U,this.da=this.fa=!1}function D(c){c.da=!0,c.listener=null,c.proxy=null,c.src=null,c.ha=null}function V(c,p,y){for(const A in c)p.call(y,c[A],A,c)}function G(c,p){for(const y in c)p.call(void 0,c[y],y,c)}function W(c){const p={};for(const y in c)p[y]=c[y];return p}const te="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function oe(c,p){let y,A;for(let $=1;$<arguments.length;$++){A=arguments[$];for(y in A)c[y]=A[y];for(let H=0;H<te.length;H++)y=te[H],Object.prototype.hasOwnProperty.call(A,y)&&(c[y]=A[y])}}function Se(c){this.src=c,this.g={},this.h=0}Se.prototype.add=function(c,p,y,A,$){const H=c.toString();c=this.g[H],c||(c=this.g[H]=[],this.h++);const ee=Ne(c,p,A,$);return ee>-1?(p=c[ee],y||(p.fa=!1)):(p=new z(p,this.src,H,!!A,$),p.fa=y,c.push(p)),p};function pe(c,p){const y=p.type;if(y in c.g){var A=c.g[y],$=Array.prototype.indexOf.call(A,p,void 0),H;(H=$>=0)&&Array.prototype.splice.call(A,$,1),H&&(D(p),c.g[y].length==0&&(delete c.g[y],c.h--))}}function Ne(c,p,y,A){for(let $=0;$<c.length;++$){const H=c[$];if(!H.da&&H.listener==p&&H.capture==!!y&&H.ha==A)return $}return-1}var Nt="closure_lm_"+(Math.random()*1e6|0),on={};function F(c,p,y,A,$){if(A&&A.once)return bn(c,p,y,A,$);if(Array.isArray(p)){for(let H=0;H<p.length;H++)F(c,p[H],y,A,$);return null}return y=Li(y),c&&c[Z]?c.J(p,y,l(A)?!!A.capture:!!A,$):J(c,p,y,!1,A,$)}function J(c,p,y,A,$,H){if(!p)throw Error("Invalid event type");const ee=l($)?!!$.capture:!!$;let ge=At(c);if(ge||(c[Nt]=ge=new Se(c)),y=ge.add(p,y,A,ee,H),y.proxy)return y;if(A=ae(),y.proxy=A,A.src=c,A.listener=y,c.addEventListener)M||($=ee),$===void 0&&($=!1),c.addEventListener(p.toString(),A,$);else if(c.attachEvent)c.attachEvent(_n(p.toString()),A);else if(c.addListener&&c.removeListener)c.addListener(A);else throw Error("addEventListener and attachEvent are unavailable.");return y}function ae(){function c(y){return p.call(c.src,c.listener,y)}const p=ot;return c}function bn(c,p,y,A,$){if(Array.isArray(p)){for(let H=0;H<p.length;H++)bn(c,p[H],y,A,$);return null}return y=Li(y),c&&c[Z]?c.K(p,y,l(A)?!!A.capture:!!A,$):J(c,p,y,!0,A,$)}function Mn(c,p,y,A,$){if(Array.isArray(p))for(var H=0;H<p.length;H++)Mn(c,p[H],y,A,$);else A=l(A)?!!A.capture:!!A,y=Li(y),c&&c[Z]?(c=c.i,H=String(p).toString(),H in c.g&&(p=c.g[H],y=Ne(p,y,A,$),y>-1&&(D(p[y]),Array.prototype.splice.call(p,y,1),p.length==0&&(delete c.g[H],c.h--)))):c&&(c=At(c))&&(p=c.g[p.toString()],c=-1,p&&(c=Ne(p,y,A,$)),(y=c>-1?p[c]:null)&&Pe(y))}function Pe(c){if(typeof c!="number"&&c&&!c.da){var p=c.src;if(p&&p[Z])pe(p.i,c);else{var y=c.type,A=c.proxy;p.removeEventListener?p.removeEventListener(y,A,c.capture):p.detachEvent?p.detachEvent(_n(y),A):p.addListener&&p.removeListener&&p.removeListener(A),(y=At(p))?(pe(y,c),y.h==0&&(y.src=null,p[Nt]=null)):D(c)}}}function _n(c){return c in on?on[c]:on[c]="on"+c}function ot(c,p){if(c.da)c=!0;else{p=new K(p,this);const y=c.listener,A=c.ha||c.src;c.fa&&Pe(c),c=y.call(A,p)}return c}function At(c){return c=c[Nt],c instanceof Se?c:null}var Xn="__closure_events_fn_"+(Math.random()*1e9>>>0);function Li(c){return typeof c=="function"?c:(c[Xn]||(c[Xn]=function(p){return c.handleEvent(p)}),c[Xn])}function Ge(){C.call(this),this.i=new Se(this),this.M=this,this.G=null}f(Ge,C),Ge.prototype[Z]=!0,Ge.prototype.removeEventListener=function(c,p,y,A){Mn(this,c,p,y,A)};function Ke(c,p){var y,A=c.G;if(A)for(y=[];A;A=A.G)y.push(A);if(c=c.M,A=p.type||p,typeof p=="string")p=new N(p,c);else if(p instanceof N)p.target=p.target||c;else{var $=p;p=new N(A,c),oe(p,$)}$=!0;let H,ee;if(y)for(ee=y.length-1;ee>=0;ee--)H=p.g=y[ee],$=Di(H,A,!0,p)&&$;if(H=p.g=c,$=Di(H,A,!0,p)&&$,$=Di(H,A,!1,p)&&$,y)for(ee=0;ee<y.length;ee++)H=p.g=y[ee],$=Di(H,A,!1,p)&&$}Ge.prototype.N=function(){if(Ge.Z.N.call(this),this.i){var c=this.i;for(const p in c.g){const y=c.g[p];for(let A=0;A<y.length;A++)D(y[A]);delete c.g[p],c.h--}}this.G=null},Ge.prototype.J=function(c,p,y,A){return this.i.add(String(c),p,!1,y,A)},Ge.prototype.K=function(c,p,y,A){return this.i.add(String(c),p,!0,y,A)};function Di(c,p,y,A){if(p=c.i.g[String(p)],!p)return!0;p=p.concat();let $=!0;for(let H=0;H<p.length;++H){const ee=p[H];if(ee&&!ee.da&&ee.capture==y){const ge=ee.listener,lt=ee.ha||ee.src;ee.fa&&pe(c.i,ee),$=ge.call(lt,A)!==!1&&$}}return $&&!A.defaultPrevented}function we(c,p){if(typeof c!="function")if(c&&typeof c.handleEvent=="function")c=d(c.handleEvent,c);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:o.setTimeout(c,p||0)}function nc(c){c.g=we(()=>{c.g=null,c.i&&(c.i=!1,nc(c))},c.l);const p=c.h;c.h=null,c.m.apply(null,p)}class Oi extends C{constructor(p,y){super(),this.m=p,this.l=y,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:nc(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function an(c){C.call(this),this.h=c,this.g={}}f(an,C);var Vi=[];function Ks(c){V(c.g,function(p,y){this.g.hasOwnProperty(y)&&Pe(p)},c),c.g={}}an.prototype.N=function(){an.Z.N.call(this),Ks(this)},an.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Qs=o.JSON.stringify,rc=o.JSON.parse,Fi=class{stringify(c){return o.JSON.stringify(c,void 0)}parse(c){return o.JSON.parse(c,void 0)}};function zi(){}function Ui(){}var wr={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Bi(){N.call(this,"d")}f(Bi,N);function Ys(){N.call(this,"c")}f(Ys,N);var Jn={},$i=null;function Hi(){return $i=$i||new Ge}Jn.Ia="serverreachability";function sc(c){N.call(this,Jn.Ia,c)}f(sc,N);function Ln(c){const p=Hi();Ke(p,new sc(p))}Jn.STAT_EVENT="statevent";function ic(c,p){N.call(this,Jn.STAT_EVENT,c),this.stat=p}f(ic,N);function xt(c){const p=Hi();Ke(p,new ic(p,c))}Jn.Ja="timingevent";function xr(c,p){N.call(this,Jn.Ja,c),this.size=p}f(xr,N);function Zn(c,p){if(typeof c!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){c()},p)}function Hr(){this.g=!0}Hr.prototype.ua=function(){this.g=!1};function oc(c,p,y,A,$,H){c.info(function(){if(c.g)if(H){var ee="",ge=H.split("&");for(let Re=0;Re<ge.length;Re++){var lt=ge[Re].split("=");if(lt.length>1){const mt=lt[0];lt=lt[1];const nr=mt.split("_");ee=nr.length>=2&&nr[1]=="type"?ee+(mt+"="+lt+"&"):ee+(mt+"=redacted&")}}}else ee=null;else ee=H;return"XMLHTTP REQ ("+A+") [attempt "+$+"]: "+p+`
`+y+`
`+ee})}function ac(c,p,y,A,$,H,ee){c.info(function(){return"XMLHTTP RESP ("+A+") [ attempt "+$+"]: "+p+`
`+y+`
`+H+" "+ee})}function ln(c,p,y,A){c.info(function(){return"XMLHTTP TEXT ("+p+"): "+ah(c,y)+(A?" "+A:"")})}function En(c,p){c.info(function(){return"TIMEOUT: "+p})}Hr.prototype.info=function(){};function ah(c,p){if(!c.g)return p;if(!p)return null;try{const H=JSON.parse(p);if(H){for(c=0;c<H.length;c++)if(Array.isArray(H[c])){var y=H[c];if(!(y.length<2)){var A=y[1];if(Array.isArray(A)&&!(A.length<1)){var $=A[0];if($!="noop"&&$!="stop"&&$!="close")for(let ee=1;ee<A.length;ee++)A[ee]=""}}}}return Qs(H)}catch{return p}}var qr={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},lc={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},cc;function br(){}f(br,zi),br.prototype.g=function(){return new XMLHttpRequest},cc=new br;function cn(c){return encodeURIComponent(String(c))}function Wr(c){var p=1;c=c.split(":");const y=[];for(;p>0&&c.length;)y.push(c.shift()),p--;return c.length&&y.push(c.join(":")),y}function Ut(c,p,y,A){this.j=c,this.i=p,this.l=y,this.S=A||1,this.V=new an(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Xs}function Xs(){this.i=null,this.g="",this.h=!1}var uc={},ca={};function ua(c,p,y){c.M=1,c.A=tr(Tn(p)),c.u=y,c.R=!0,dc(c,null)}function dc(c,p){c.F=Date.now(),Js(c),c.B=Tn(c.A);var y=c.B,A=c.S;Array.isArray(A)||(A=[String(A)]),Ve(y.i,"t",A),c.C=0,y=c.j.L,c.h=new Xs,c.g=oy(c.j,y?p:null,!c.u),c.P>0&&(c.O=new Oi(d(c.Y,c,c.g),c.P)),p=c.V,y=c.g,A=c.ba;var $="readystatechange";Array.isArray($)||($&&(Vi[0]=$.toString()),$=Vi);for(let H=0;H<$.length;H++){const ee=F(y,$[H],A||p.handleEvent,!1,p.h||p);if(!ee)break;p.g[ee.key]=ee}p=c.J?W(c.J):{},c.u?(c.v||(c.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",c.g.ea(c.B,c.v,c.u,p)):(c.v="GET",c.g.ea(c.B,c.v,null,p)),Ln(),oc(c.i,c.v,c.B,c.l,c.S,c.u)}Ut.prototype.ba=function(c){c=c.target;const p=this.O;p&&Yr(c)==3?p.j():this.Y(c)},Ut.prototype.Y=function(c){try{if(c==this.g)e:{const ge=Yr(this.g),lt=this.g.ya(),Re=this.g.ca();if(!(ge<3)&&(ge!=3||this.g&&(this.h.h||this.g.la()||Qg(this.g)))){this.K||ge!=4||lt==7||(lt==8||Re<=0?Ln(3):Ln(2)),ei(this);var p=this.g.ca();this.X=p;var y=lh(this);if(this.o=p==200,ac(this.i,this.v,this.B,this.l,this.S,ge,p),this.o){if(this.U&&!this.L){t:{if(this.g){var A,$=this.g;if((A=$.g?$.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!k(A)){var H=A;break t}}H=null}if(c=H)ln(this.i,this.l,c,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,ha(this,c);else{this.o=!1,this.m=3,xt(12),Er(this),Gr(this);break e}}if(this.R){c=!0;let mt;for(;!this.K&&this.C<y.length;)if(mt=da(this,y),mt==ca){ge==4&&(this.m=4,xt(14),c=!1),ln(this.i,this.l,null,"[Incomplete Response]");break}else if(mt==uc){this.m=4,xt(15),ln(this.i,this.l,y,"[Invalid Chunk]"),c=!1;break}else ln(this.i,this.l,mt,null),ha(this,mt);if(_r(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ge!=4||y.length!=0||this.h.h||(this.m=1,xt(16),c=!1),this.o=this.o&&c,!c)ln(this.i,this.l,y,"[Invalid Chunked Response]"),Er(this),Gr(this);else if(y.length>0&&!this.W){this.W=!0;var ee=this.j;ee.g==this&&ee.aa&&!ee.P&&(ee.j.info("Great, no buffering proxy detected. Bytes received: "+y.length),ph(ee),ee.P=!0,xt(11))}}else ln(this.i,this.l,y,null),ha(this,y);ge==4&&Er(this),this.o&&!this.K&&(ge==4?ny(this.j,this):(this.o=!1,Js(this)))}else CE(this.g),p==400&&y.indexOf("Unknown SID")>0?(this.m=3,xt(12)):(this.m=0,xt(13)),Er(this),Gr(this)}}}catch{}finally{}};function lh(c){if(!_r(c))return c.g.la();const p=Qg(c.g);if(p==="")return"";let y="";const A=p.length,$=Yr(c.g)==4;if(!c.h.i){if(typeof TextDecoder>"u")return Er(c),Gr(c),"";c.h.i=new o.TextDecoder}for(let H=0;H<A;H++)c.h.h=!0,y+=c.h.i.decode(p[H],{stream:!($&&H==A-1)});return p.length=0,c.h.g+=y,c.C=0,c.h.g}function _r(c){return c.g?c.v=="GET"&&c.M!=2&&c.j.Aa:!1}function da(c,p){var y=c.C,A=p.indexOf(`
`,y);return A==-1?ca:(y=Number(p.substring(y,A)),isNaN(y)?uc:(A+=1,A+y>p.length?ca:(p=p.slice(A,A+y),c.C=A+y,p)))}Ut.prototype.cancel=function(){this.K=!0,Er(this)};function Js(c){c.T=Date.now()+c.H,Zs(c,c.H)}function Zs(c,p){if(c.D!=null)throw Error("WatchDog timer not null");c.D=Zn(d(c.aa,c),p)}function ei(c){c.D&&(o.clearTimeout(c.D),c.D=null)}Ut.prototype.aa=function(){this.D=null;const c=Date.now();c-this.T>=0?(En(this.i,this.B),this.M!=2&&(Ln(),xt(17)),Er(this),this.m=2,Gr(this)):Zs(this,this.T-c)};function Gr(c){c.j.I==0||c.K||ny(c.j,c)}function Er(c){ei(c);var p=c.O;p&&typeof p.dispose=="function"&&p.dispose(),c.O=null,Ks(c.V),c.g&&(p=c.g,c.g=null,p.abort(),p.dispose())}function ha(c,p){try{var y=c.j;if(y.I!=0&&(y.g==c||Kr(y.h,c))){if(!c.L&&Kr(y.h,c)&&y.I==3){try{var A=y.Ba.g.parse(p)}catch{A=null}if(Array.isArray(A)&&A.length==3){var $=A;if($[0]==0){e:if(!y.v){if(y.g)if(y.g.F+3e3<c.F)wc(y),yc(y);else break e;fh(y),xt(18)}}else y.xa=$[1],0<y.xa-y.K&&$[2]<37500&&y.F&&y.A==0&&!y.C&&(y.C=Zn(d(y.Va,y),6e3));bt(y.h)<=1&&y.ta&&(y.ta=void 0)}else si(y,11)}else if((c.L||y.g==c)&&wc(y),!k(p))for($=y.Ba.g.parse(p),p=0;p<$.length;p++){let Re=$[p];const mt=Re[0];if(!(mt<=y.K))if(y.K=mt,Re=Re[1],y.I==2)if(Re[0]=="c"){y.M=Re[1],y.ba=Re[2];const nr=Re[3];nr!=null&&(y.ka=nr,y.j.info("VER="+y.ka));const ii=Re[4];ii!=null&&(y.za=ii,y.j.info("SVER="+y.za));const Xr=Re[5];Xr!=null&&typeof Xr=="number"&&Xr>0&&(A=1.5*Xr,y.O=A,y.j.info("backChannelRequestTimeoutMs_="+A)),A=y;const Jr=c.g;if(Jr){const bc=Jr.g?Jr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(bc){var H=A.h;H.g||bc.indexOf("spdy")==-1&&bc.indexOf("quic")==-1&&bc.indexOf("h2")==-1||(H.j=H.l,H.g=new Set,H.h&&(qi(H,H.h),H.h=null))}if(A.G){const mh=Jr.g?Jr.g.getResponseHeader("X-HTTP-Session-Id"):null;mh&&(A.wa=mh,je(A.J,A.G,mh))}}y.I=3,y.l&&y.l.ra(),y.aa&&(y.T=Date.now()-c.F,y.j.info("Handshake RTT: "+y.T+"ms")),A=y;var ee=c;if(A.na=iy(A,A.L?A.ba:null,A.W),ee.L){Bt(A.h,ee);var ge=ee,lt=A.O;lt&&(ge.H=lt),ge.D&&(ei(ge),Js(ge)),A.g=ee}else ey(A);y.i.length>0&&vc(y)}else Re[0]!="stop"&&Re[0]!="close"||si(y,7);else y.I==3&&(Re[0]=="stop"||Re[0]=="close"?Re[0]=="stop"?si(y,7):hh(y):Re[0]!="noop"&&y.l&&y.l.qa(Re),y.A=0)}}Ln(4)}catch{}}var Xe=class{constructor(c,p){this.g=c,this.map=p}};function hc(c){this.l=c||10,o.PerformanceNavigationTiming?(c=o.performance.getEntriesByType("navigation"),c=c.length>0&&(c[0].nextHopProtocol=="hq"||c[0].nextHopProtocol=="h2")):c=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=c?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function ti(c){return c.h?!0:c.g?c.g.size>=c.j:!1}function bt(c){return c.h?1:c.g?c.g.size:0}function Kr(c,p){return c.h?c.h==p:c.g?c.g.has(p):!1}function qi(c,p){c.g?c.g.add(p):c.h=p}function Bt(c,p){c.h&&c.h==p?c.h=null:c.g&&c.g.has(p)&&c.g.delete(p)}hc.prototype.cancel=function(){if(this.i=Wi(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const c of this.g.values())c.cancel();this.g.clear()}};function Wi(c){if(c.h!=null)return c.i.concat(c.h.G);if(c.g!=null&&c.g.size!==0){let p=c.i;for(const y of c.g.values())p=p.concat(y.G);return p}return b(c.i)}var ni=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Sn(c,p){if(c){c=c.split("&");for(let y=0;y<c.length;y++){const A=c[y].indexOf("=");let $,H=null;A>=0?($=c[y].substring(0,A),H=c[y].substring(A+1)):$=c[y],p($,H?decodeURIComponent(H.replace(/\+/g," ")):"")}}}function Dn(c){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;c instanceof Dn?(this.l=c.l,er(this,c.j),this.o=c.o,this.g=c.g,Qr(this,c.u),this.h=c.h,Gi(this,at(c.i)),this.m=c.m):c&&(p=String(c).match(ni))?(this.l=!1,er(this,p[1]||"",!0),this.o=ri(p[2]||""),this.g=ri(p[3]||"",!0),Qr(this,p[4]),this.h=ri(p[5]||"",!0),Gi(this,p[6]||"",!0),this.m=ri(p[7]||"")):(this.l=!1,this.i=new me(null,this.l))}Dn.prototype.toString=function(){const c=[];var p=this.j;p&&c.push(On(p,fa,!0),":");var y=this.g;return(y||p=="file")&&(c.push("//"),(p=this.o)&&c.push(On(p,fa,!0),"@"),c.push(cn(y).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),y=this.u,y!=null&&c.push(":",String(y))),(y=this.h)&&(this.g&&y.charAt(0)!="/"&&c.push("/"),c.push(On(y,y.charAt(0)=="/"?B:T,!0))),(y=this.i.toString())&&c.push("?",y),(y=this.m)&&c.push("#",On(y,ie)),c.join("")},Dn.prototype.resolve=function(c){const p=Tn(this);let y=!!c.j;y?er(p,c.j):y=!!c.o,y?p.o=c.o:y=!!c.g,y?p.g=c.g:y=c.u!=null;var A=c.h;if(y)Qr(p,c.u);else if(y=!!c.h){if(A.charAt(0)!="/")if(this.g&&!this.h)A="/"+A;else{var $=p.h.lastIndexOf("/");$!=-1&&(A=p.h.slice(0,$+1)+A)}if($=A,$==".."||$==".")A="";else if($.indexOf("./")!=-1||$.indexOf("/.")!=-1){A=$.lastIndexOf("/",0)==0,$=$.split("/");const H=[];for(let ee=0;ee<$.length;){const ge=$[ee++];ge=="."?A&&ee==$.length&&H.push(""):ge==".."?((H.length>1||H.length==1&&H[0]!="")&&H.pop(),A&&ee==$.length&&H.push("")):(H.push(ge),A=!0)}A=H.join("/")}else A=$}return y?p.h=A:y=c.i.toString()!=="",y?Gi(p,at(c.i)):y=!!c.m,y&&(p.m=c.m),p};function Tn(c){return new Dn(c)}function er(c,p,y){c.j=y?ri(p,!0):p,c.j&&(c.j=c.j.replace(/:$/,""))}function Qr(c,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);c.u=p}else c.u=null}function Gi(c,p,y){p instanceof me?(c.i=p,Sr(c.i,c.l)):(y||(p=On(p,q)),c.i=new me(p,c.l))}function je(c,p,y){c.i.set(p,y)}function tr(c){return je(c,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),c}function ri(c,p){return c?p?decodeURI(c.replace(/%25/g,"%2525")):decodeURIComponent(c):""}function On(c,p,y){return typeof c=="string"?(c=encodeURI(c).replace(p,fc),y&&(c=c.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),c):null}function fc(c){return c=c.charCodeAt(0),"%"+(c>>4&15).toString(16)+(c&15).toString(16)}var fa=/[#\/\?@]/g,T=/[#\?:]/g,B=/[#\?]/g,q=/[#\?@]/g,ie=/#/g;function me(c,p){this.h=this.g=null,this.i=c||null,this.j=!!p}function fe(c){c.g||(c.g=new Map,c.h=0,c.i&&Sn(c.i,function(p,y){c.add(decodeURIComponent(p.replace(/\+/g," ")),y)}))}t=me.prototype,t.add=function(c,p){fe(this),this.i=null,c=$t(this,c);let y=this.g.get(c);return y||this.g.set(c,y=[]),y.push(p),this.h+=1,this};function pt(c,p){fe(c),p=$t(c,p),c.g.has(p)&&(c.i=null,c.h-=c.g.get(p).length,c.g.delete(p))}function un(c,p){return fe(c),p=$t(c,p),c.g.has(p)}t.forEach=function(c,p){fe(this),this.g.forEach(function(y,A){y.forEach(function($){c.call(p,$,A,this)},this)},this)};function Ue(c,p){fe(c);let y=[];if(typeof p=="string")un(c,p)&&(y=y.concat(c.g.get($t(c,p))));else for(c=Array.from(c.g.values()),p=0;p<c.length;p++)y=y.concat(c[p]);return y}t.set=function(c,p){return fe(this),this.i=null,c=$t(this,c),un(this,c)&&(this.h-=this.g.get(c).length),this.g.set(c,[p]),this.h+=1,this},t.get=function(c,p){return c?(c=Ue(this,c),c.length>0?String(c[0]):p):p};function Ve(c,p,y){pt(c,p),y.length>0&&(c.i=null,c.g.set($t(c,p),b(y)),c.h+=y.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const c=[],p=Array.from(this.g.keys());for(let A=0;A<p.length;A++){var y=p[A];const $=cn(y);y=Ue(this,y);for(let H=0;H<y.length;H++){let ee=$;y[H]!==""&&(ee+="="+cn(y[H])),c.push(ee)}}return this.i=c.join("&")};function at(c){const p=new me;return p.i=c.i,c.g&&(p.g=new Map(c.g),p.h=c.h),p}function $t(c,p){return p=String(p),c.j&&(p=p.toLowerCase()),p}function Sr(c,p){p&&!c.j&&(fe(c),c.i=null,c.g.forEach(function(y,A){const $=A.toLowerCase();A!=$&&(pt(this,A),Ve(this,$,y))},c)),c.j=p}function pc(c,p){const y=new Hr;if(o.Image){const A=new Image;A.onload=h(Qt,y,"TestLoadImage: loaded",!0,p,A),A.onerror=h(Qt,y,"TestLoadImage: error",!1,p,A),A.onabort=h(Qt,y,"TestLoadImage: abort",!1,p,A),A.ontimeout=h(Qt,y,"TestLoadImage: timeout",!1,p,A),o.setTimeout(function(){A.ontimeout&&A.ontimeout()},1e4),A.src=c}else p(!1)}function ch(c,p){const y=new Hr,A=new AbortController,$=setTimeout(()=>{A.abort(),Qt(y,"TestPingServer: timeout",!1,p)},1e4);fetch(c,{signal:A.signal}).then(H=>{clearTimeout($),H.ok?Qt(y,"TestPingServer: ok",!0,p):Qt(y,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout($),Qt(y,"TestPingServer: error",!1,p)})}function Qt(c,p,y,A,$){try{$&&($.onload=null,$.onerror=null,$.onabort=null,$.ontimeout=null),A(y)}catch{}}function pa(){this.g=new Fi}function uh(c){this.i=c.Sb||null,this.h=c.ab||!1}f(uh,zi),uh.prototype.g=function(){return new mc(this.i,this.h)};function mc(c,p){Ge.call(this),this.H=c,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(mc,Ge),t=mc.prototype,t.open=function(c,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=c,this.D=p,this.readyState=1,ga(this)},t.send=function(c){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};c&&(p.body=c),(this.H||o).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ma(this)),this.readyState=0},t.Pa=function(c){if(this.g&&(this.l=c,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=c.headers,this.readyState=2,ga(this)),this.g&&(this.readyState=3,ga(this),this.g)))if(this.responseType==="arraybuffer")c.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in c){if(this.j=c.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;Hg(this)}else c.text().then(this.Oa.bind(this),this.ga.bind(this))};function Hg(c){c.j.read().then(c.Ma.bind(c)).catch(c.ga.bind(c))}t.Ma=function(c){if(this.g){if(this.o&&c.value)this.response.push(c.value);else if(!this.o){var p=c.value?c.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!c.done}))&&(this.response=this.responseText+=p)}c.done?ma(this):ga(this),this.readyState==3&&Hg(this)}},t.Oa=function(c){this.g&&(this.response=this.responseText=c,ma(this))},t.Na=function(c){this.g&&(this.response=c,ma(this))},t.ga=function(){this.g&&ma(this)};function ma(c){c.readyState=4,c.l=null,c.j=null,c.B=null,ga(c)}t.setRequestHeader=function(c,p){this.A.append(c,p)},t.getResponseHeader=function(c){return this.h&&this.h.get(c.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const c=[],p=this.h.entries();for(var y=p.next();!y.done;)y=y.value,c.push(y[0]+": "+y[1]),y=p.next();return c.join(`\r
`)};function ga(c){c.onreadystatechange&&c.onreadystatechange.call(c)}Object.defineProperty(mc.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(c){this.m=c?"include":"same-origin"}});function qg(c){let p="";return V(c,function(y,A){p+=A,p+=":",p+=y,p+=`\r
`}),p}function dh(c,p,y){e:{for(A in y){var A=!1;break e}A=!0}A||(y=qg(y),typeof c=="string"?y!=null&&cn(y):je(c,p,y))}function Qe(c){Ge.call(this),this.headers=new Map,this.L=c||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(Qe,Ge);var IE=/^https?$/i,kE=["POST","PUT"];t=Qe.prototype,t.Fa=function(c){this.H=c},t.ea=function(c,p,y,A){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+c);p=p?p.toUpperCase():"GET",this.D=c,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():cc.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(p,String(c),!0),this.B=!1}catch(H){Wg(this,H);return}if(c=y||"",y=new Map(this.headers),A)if(Object.getPrototypeOf(A)===Object.prototype)for(var $ in A)y.set($,A[$]);else if(typeof A.keys=="function"&&typeof A.get=="function")for(const H of A.keys())y.set(H,A.get(H));else throw Error("Unknown input type for opt_headers: "+String(A));A=Array.from(y.keys()).find(H=>H.toLowerCase()=="content-type"),$=o.FormData&&c instanceof o.FormData,!(Array.prototype.indexOf.call(kE,p,void 0)>=0)||A||$||y.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[H,ee]of y)this.g.setRequestHeader(H,ee);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(c),this.v=!1}catch(H){Wg(this,H)}};function Wg(c,p){c.h=!1,c.g&&(c.j=!0,c.g.abort(),c.j=!1),c.l=p,c.o=5,Gg(c),gc(c)}function Gg(c){c.A||(c.A=!0,Ke(c,"complete"),Ke(c,"error"))}t.abort=function(c){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=c||7,Ke(this,"complete"),Ke(this,"abort"),gc(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),gc(this,!0)),Qe.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?Kg(this):this.Xa())},t.Xa=function(){Kg(this)};function Kg(c){if(c.h&&typeof i<"u"){if(c.v&&Yr(c)==4)setTimeout(c.Ca.bind(c),0);else if(Ke(c,"readystatechange"),Yr(c)==4){c.h=!1;try{const H=c.ca();e:switch(H){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var y;if(!(y=p)){var A;if(A=H===0){let ee=String(c.D).match(ni)[1]||null;!ee&&o.self&&o.self.location&&(ee=o.self.location.protocol.slice(0,-1)),A=!IE.test(ee?ee.toLowerCase():"")}y=A}if(y)Ke(c,"complete"),Ke(c,"success");else{c.o=6;try{var $=Yr(c)>2?c.g.statusText:""}catch{$=""}c.l=$+" ["+c.ca()+"]",Gg(c)}}finally{gc(c)}}}}function gc(c,p){if(c.g){c.m&&(clearTimeout(c.m),c.m=null);const y=c.g;c.g=null,p||Ke(c,"ready");try{y.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Yr(c){return c.g?c.g.readyState:0}t.ca=function(){try{return Yr(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(c){if(this.g){var p=this.g.responseText;return c&&p.indexOf(c)==0&&(p=p.substring(c.length)),rc(p)}};function Qg(c){try{if(!c.g)return null;if("response"in c.g)return c.g.response;switch(c.F){case"":case"text":return c.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in c.g)return c.g.mozResponseArrayBuffer}return null}catch{return null}}function CE(c){const p={};c=(c.g&&Yr(c)>=2&&c.g.getAllResponseHeaders()||"").split(`\r
`);for(let A=0;A<c.length;A++){if(k(c[A]))continue;var y=Wr(c[A]);const $=y[0];if(y=y[1],typeof y!="string")continue;y=y.trim();const H=p[$]||[];p[$]=H,H.push(y)}G(p,function(A){return A.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function ya(c,p,y){return y&&y.internalChannelParams&&y.internalChannelParams[c]||p}function Yg(c){this.za=0,this.i=[],this.j=new Hr,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=ya("failFast",!1,c),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=ya("baseRetryDelayMs",5e3,c),this.Za=ya("retryDelaySeedMs",1e4,c),this.Ta=ya("forwardChannelMaxRetries",2,c),this.va=ya("forwardChannelRequestTimeoutMs",2e4,c),this.ma=c&&c.xmlHttpFactory||void 0,this.Ua=c&&c.Rb||void 0,this.Aa=c&&c.useFetchStreams||!1,this.O=void 0,this.L=c&&c.supportsCrossDomainXhr||!1,this.M="",this.h=new hc(c&&c.concurrentRequestLimit),this.Ba=new pa,this.S=c&&c.fastHandshake||!1,this.R=c&&c.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=c&&c.Pb||!1,c&&c.ua&&this.j.ua(),c&&c.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&c&&c.detectBufferingProxy||!1,this.ia=void 0,c&&c.longPollingTimeout&&c.longPollingTimeout>0&&(this.ia=c.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=Yg.prototype,t.ka=8,t.I=1,t.connect=function(c,p,y,A){xt(0),this.W=c,this.H=p||{},y&&A!==void 0&&(this.H.OSID=y,this.H.OAID=A),this.F=this.X,this.J=iy(this,null,this.W),vc(this)};function hh(c){if(Xg(c),c.I==3){var p=c.V++,y=Tn(c.J);if(je(y,"SID",c.M),je(y,"RID",p),je(y,"TYPE","terminate"),va(c,y),p=new Ut(c,c.j,p),p.M=2,p.A=tr(Tn(y)),y=!1,o.navigator&&o.navigator.sendBeacon)try{y=o.navigator.sendBeacon(p.A.toString(),"")}catch{}!y&&o.Image&&(new Image().src=p.A,y=!0),y||(p.g=oy(p.j,null),p.g.ea(p.A)),p.F=Date.now(),Js(p)}sy(c)}function yc(c){c.g&&(ph(c),c.g.cancel(),c.g=null)}function Xg(c){yc(c),c.v&&(o.clearTimeout(c.v),c.v=null),wc(c),c.h.cancel(),c.m&&(typeof c.m=="number"&&o.clearTimeout(c.m),c.m=null)}function vc(c){if(!ti(c.h)&&!c.m){c.m=!0;var p=c.Ea;O||v(),L||(O(),L=!0),S.add(p,c),c.D=0}}function NE(c,p){return bt(c.h)>=c.h.j-(c.m?1:0)?!1:c.m?(c.i=p.G.concat(c.i),!0):c.I==1||c.I==2||c.D>=(c.Sa?0:c.Ta)?!1:(c.m=Zn(d(c.Ea,c,p),ry(c,c.D)),c.D++,!0)}t.Ea=function(c){if(this.m)if(this.m=null,this.I==1){if(!c){this.V=Math.floor(Math.random()*1e5),c=this.V++;const $=new Ut(this,this.j,c);let H=this.o;if(this.U&&(H?(H=W(H),oe(H,this.U)):H=this.U),this.u!==null||this.R||($.J=H,H=null),this.S)e:{for(var p=0,y=0;y<this.i.length;y++){t:{var A=this.i[y];if("__data__"in A.map&&(A=A.map.__data__,typeof A=="string")){A=A.length;break t}A=void 0}if(A===void 0)break;if(p+=A,p>4096){p=y;break e}if(p===4096||y===this.i.length-1){p=y+1;break e}}p=1e3}else p=1e3;p=Zg(this,$,p),y=Tn(this.J),je(y,"RID",c),je(y,"CVER",22),this.G&&je(y,"X-HTTP-Session-Id",this.G),va(this,y),H&&(this.R?p="headers="+cn(qg(H))+"&"+p:this.u&&dh(y,this.u,H)),qi(this.h,$),this.Ra&&je(y,"TYPE","init"),this.S?(je(y,"$req",p),je(y,"SID","null"),$.U=!0,ua($,y,null)):ua($,y,p),this.I=2}}else this.I==3&&(c?Jg(this,c):this.i.length==0||ti(this.h)||Jg(this))};function Jg(c,p){var y;p?y=p.l:y=c.V++;const A=Tn(c.J);je(A,"SID",c.M),je(A,"RID",y),je(A,"AID",c.K),va(c,A),c.u&&c.o&&dh(A,c.u,c.o),y=new Ut(c,c.j,y,c.D+1),c.u===null&&(y.J=c.o),p&&(c.i=p.G.concat(c.i)),p=Zg(c,y,1e3),y.H=Math.round(c.va*.5)+Math.round(c.va*.5*Math.random()),qi(c.h,y),ua(y,A,p)}function va(c,p){c.H&&V(c.H,function(y,A){je(p,A,y)}),c.l&&V({},function(y,A){je(p,A,y)})}function Zg(c,p,y){y=Math.min(c.i.length,y);const A=c.l?d(c.l.Ka,c.l,c):null;e:{var $=c.i;let ge=-1;for(;;){const lt=["count="+y];ge==-1?y>0?(ge=$[0].g,lt.push("ofs="+ge)):ge=0:lt.push("ofs="+ge);let Re=!0;for(let mt=0;mt<y;mt++){var H=$[mt].g;const nr=$[mt].map;if(H-=ge,H<0)ge=Math.max(0,$[mt].g-100),Re=!1;else try{H="req"+H+"_"||"";try{var ee=nr instanceof Map?nr:Object.entries(nr);for(const[ii,Xr]of ee){let Jr=Xr;l(Xr)&&(Jr=Qs(Xr)),lt.push(H+ii+"="+encodeURIComponent(Jr))}}catch(ii){throw lt.push(H+"type="+encodeURIComponent("_badmap")),ii}}catch{A&&A(nr)}}if(Re){ee=lt.join("&");break e}}ee=void 0}return c=c.i.splice(0,y),p.G=c,ee}function ey(c){if(!c.g&&!c.v){c.Y=1;var p=c.Da;O||v(),L||(O(),L=!0),S.add(p,c),c.A=0}}function fh(c){return c.g||c.v||c.A>=3?!1:(c.Y++,c.v=Zn(d(c.Da,c),ry(c,c.A)),c.A++,!0)}t.Da=function(){if(this.v=null,ty(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var c=4*this.T;this.j.info("BP detection timer enabled: "+c),this.B=Zn(d(this.Wa,this),c)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,xt(10),yc(this),ty(this))};function ph(c){c.B!=null&&(o.clearTimeout(c.B),c.B=null)}function ty(c){c.g=new Ut(c,c.j,"rpc",c.Y),c.u===null&&(c.g.J=c.o),c.g.P=0;var p=Tn(c.na);je(p,"RID","rpc"),je(p,"SID",c.M),je(p,"AID",c.K),je(p,"CI",c.F?"0":"1"),!c.F&&c.ia&&je(p,"TO",c.ia),je(p,"TYPE","xmlhttp"),va(c,p),c.u&&c.o&&dh(p,c.u,c.o),c.O&&(c.g.H=c.O);var y=c.g;c=c.ba,y.M=1,y.A=tr(Tn(p)),y.u=null,y.R=!0,dc(y,c)}t.Va=function(){this.C!=null&&(this.C=null,yc(this),fh(this),xt(19))};function wc(c){c.C!=null&&(o.clearTimeout(c.C),c.C=null)}function ny(c,p){var y=null;if(c.g==p){wc(c),ph(c),c.g=null;var A=2}else if(Kr(c.h,p))y=p.G,Bt(c.h,p),A=1;else return;if(c.I!=0){if(p.o)if(A==1){y=p.u?p.u.length:0,p=Date.now()-p.F;var $=c.D;A=Hi(),Ke(A,new xr(A,y)),vc(c)}else ey(c);else if($=p.m,$==3||$==0&&p.X>0||!(A==1&&NE(c,p)||A==2&&fh(c)))switch(y&&y.length>0&&(p=c.h,p.i=p.i.concat(y)),$){case 1:si(c,5);break;case 4:si(c,10);break;case 3:si(c,6);break;default:si(c,2)}}}function ry(c,p){let y=c.Qa+Math.floor(Math.random()*c.Za);return c.isActive()||(y*=2),y*p}function si(c,p){if(c.j.info("Error code "+p),p==2){var y=d(c.bb,c),A=c.Ua;const $=!A;A=new Dn(A||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||er(A,"https"),tr(A),$?pc(A.toString(),y):ch(A.toString(),y)}else xt(2);c.I=0,c.l&&c.l.pa(p),sy(c),Xg(c)}t.bb=function(c){c?(this.j.info("Successfully pinged google.com"),xt(2)):(this.j.info("Failed to ping google.com"),xt(1))};function sy(c){if(c.I=0,c.ja=[],c.l){const p=Wi(c.h);(p.length!=0||c.i.length!=0)&&(E(c.ja,p),E(c.ja,c.i),c.h.i.length=0,b(c.i),c.i.length=0),c.l.oa()}}function iy(c,p,y){var A=y instanceof Dn?Tn(y):new Dn(y);if(A.g!="")p&&(A.g=p+"."+A.g),Qr(A,A.u);else{var $=o.location;A=$.protocol,p=p?p+"."+$.hostname:$.hostname,$=+$.port;const H=new Dn(null);A&&er(H,A),p&&(H.g=p),$&&Qr(H,$),y&&(H.h=y),A=H}return y=c.G,p=c.wa,y&&p&&je(A,y,p),je(A,"VER",c.ka),va(c,A),A}function oy(c,p,y){if(p&&!c.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=c.Aa&&!c.ma?new Qe(new uh({ab:y})):new Qe(c.ma),p.Fa(c.L),p}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function ay(){}t=ay.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function xc(){}xc.prototype.g=function(c,p){return new dn(c,p)};function dn(c,p){Ge.call(this),this.g=new Yg(p),this.l=c,this.h=p&&p.messageUrlParams||null,c=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(c?c["X-Client-Protocol"]="webchannel":c={"X-Client-Protocol":"webchannel"}),this.g.o=c,c=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(c?c["X-WebChannel-Content-Type"]=p.messageContentType:c={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(c?c["X-WebChannel-Client-Profile"]=p.sa:c={"X-WebChannel-Client-Profile":p.sa}),this.g.U=c,(c=p&&p.Qb)&&!k(c)&&(this.g.u=c),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!k(p)&&(this.g.G=p,c=this.h,c!==null&&p in c&&(c=this.h,p in c&&delete c[p])),this.j=new Ki(this)}f(dn,Ge),dn.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},dn.prototype.close=function(){hh(this.g)},dn.prototype.o=function(c){var p=this.g;if(typeof c=="string"){var y={};y.__data__=c,c=y}else this.v&&(y={},y.__data__=Qs(c),c=y);p.i.push(new Xe(p.Ya++,c)),p.I==3&&vc(p)},dn.prototype.N=function(){this.g.l=null,delete this.j,hh(this.g),delete this.g,dn.Z.N.call(this)};function ly(c){Bi.call(this),c.__headers__&&(this.headers=c.__headers__,this.statusCode=c.__status__,delete c.__headers__,delete c.__status__);var p=c.__sm__;if(p){e:{for(const y in p){c=y;break e}c=void 0}(this.i=c)&&(c=this.i,p=p!==null&&c in p?p[c]:void 0),this.data=p}else this.data=c}f(ly,Bi);function cy(){Ys.call(this),this.status=1}f(cy,Ys);function Ki(c){this.g=c}f(Ki,ay),Ki.prototype.ra=function(){Ke(this.g,"a")},Ki.prototype.qa=function(c){Ke(this.g,new ly(c))},Ki.prototype.pa=function(c){Ke(this.g,new cy)},Ki.prototype.oa=function(){Ke(this.g,"b")},xc.prototype.createWebChannel=xc.prototype.g,dn.prototype.send=dn.prototype.o,dn.prototype.open=dn.prototype.m,dn.prototype.close=dn.prototype.close,sb=function(){return new xc},rb=function(){return Hi()},nb=Jn,Tp={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},qr.NO_ERROR=0,qr.TIMEOUT=8,qr.HTTP_ERROR=6,cu=qr,lc.COMPLETE="complete",tb=lc,Ui.EventType=wr,wr.OPEN="a",wr.CLOSE="b",wr.ERROR="c",wr.MESSAGE="d",Ge.prototype.listen=Ge.prototype.J,Oa=Ui,Qe.prototype.listenOnce=Qe.prototype.K,Qe.prototype.getLastError=Qe.prototype.Ha,Qe.prototype.getLastErrorCode=Qe.prototype.ya,Qe.prototype.getStatus=Qe.prototype.ca,Qe.prototype.getResponseJson=Qe.prototype.La,Qe.prototype.getResponseText=Qe.prototype.la,Qe.prototype.send=Qe.prototype.ea,Qe.prototype.setWithCredentials=Qe.prototype.Fa,eb=Qe}).apply(typeof Fc<"u"?Fc:typeof self<"u"?self:typeof window<"u"?window:{});const Ov="@firebase/firestore",Vv="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Mt.UNAUTHENTICATED=new Mt(null),Mt.GOOGLE_CREDENTIALS=new Mt("google-credentials-uid"),Mt.FIRST_PARTY=new Mt("first-party-uid"),Mt.MOCK_USER=new Mt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let sa="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ii=new Gm("@firebase/firestore");function Zi(){return Ii.logLevel}function ne(t,...e){if(Ii.logLevel<=xe.DEBUG){const n=e.map(Xm);Ii.debug(`Firestore (${sa}): ${t}`,...n)}}function zr(t,...e){if(Ii.logLevel<=xe.ERROR){const n=e.map(Xm);Ii.error(`Firestore (${sa}): ${t}`,...n)}}function Ho(t,...e){if(Ii.logLevel<=xe.WARN){const n=e.map(Xm);Ii.warn(`Firestore (${sa}): ${t}`,...n)}}function Xm(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function le(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,ib(t,r,n)}function ib(t,e,n){let r=`FIRESTORE (${sa}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw zr(r),new Error(r)}function De(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||ib(e,s,r)}function be(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Y={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class se extends $r{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vi{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ob{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class nC{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Mt.UNAUTHENTICATED))}shutdown(){}}class rC{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class sC{constructor(e){this.t=e,this.currentUser=Mt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){De(this.o===void 0,42304);let r=this.i;const s=u=>this.i!==r?(r=this.i,n(u)):Promise.resolve();let i=new vi;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new vi,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},l=u=>{ne("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>l(u)),setTimeout(()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?l(u):(ne("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new vi)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(ne("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(De(typeof r.accessToken=="string",31837,{l:r}),new ob(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return De(e===null||typeof e=="string",2055,{h:e}),new Mt(e)}}class iC{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=Mt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class oC{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new iC(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(Mt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Fv{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class aC{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Bn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){De(this.o===void 0,3512);const r=i=>{i.error!=null&&ne("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,ne("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{ne("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):ne("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Fv(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(De(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new Fv(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lC(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jm{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=lC(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function Ee(t,e){return t<e?-1:t>e?1:0}function Ip(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return Kh(s)===Kh(i)?Ee(s,i):Kh(s)?1:-1}return Ee(t.length,e.length)}const cC=55296,uC=57343;function Kh(t){const e=t.charCodeAt(0);return e>=cC&&e<=uC}function qo(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zv="__name__";class ar{constructor(e,n,r){n===void 0?n=0:n>e.length&&le(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&le(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return ar.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof ar?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=ar.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return Ee(e.length,n.length)}static compareSegments(e,n){const r=ar.isNumericId(e),s=ar.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?ar.extractNumericId(e).compare(ar.extractNumericId(n)):Ip(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Ps.fromString(e.substring(4,e.length-2))}}class Le extends ar{construct(e,n,r){return new Le(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new se(Y.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new Le(n)}static emptyPath(){return new Le([])}}const dC=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Dt extends ar{construct(e,n,r){return new Dt(e,n,r)}static isValidIdentifier(e){return dC.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Dt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===zv}static keyField(){return new Dt([zv])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new se(Y.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const l=e[s];if(l==="\\"){if(s+1===e.length)throw new se(Y.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new se(Y.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,s+=2}else l==="`"?(o=!o,s++):l!=="."||o?(r+=l,s++):(i(),s++)}if(i(),o)throw new se(Y.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Dt(n)}static emptyPath(){return new Dt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ce{constructor(e){this.path=e}static fromPath(e){return new ce(Le.fromString(e))}static fromName(e){return new ce(Le.fromString(e).popFirst(5))}static empty(){return new ce(Le.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Le.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Le.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ce(new Le(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ab(t,e,n){if(!n)throw new se(Y.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function hC(t,e,n,r){if(e===!0&&r===!0)throw new se(Y.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Uv(t){if(!ce.isDocumentKey(t))throw new se(Y.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Bv(t){if(ce.isDocumentKey(t))throw new se(Y.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function lb(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function Zm(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":le(12329,{type:typeof t})}function Za(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new se(Y.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Zm(t);throw new se(Y.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function st(t,e){const n={typeString:t};return e&&(n.value=e),n}function Gl(t,e){if(!lb(t))throw new se(Y.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new se(Y.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $v=-62135596800,Hv=1e6;class $e{static now(){return $e.fromMillis(Date.now())}static fromDate(e){return $e.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*Hv);return new $e(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new se(Y.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new se(Y.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<$v)throw new se(Y.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new se(Y.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Hv}_compareTo(e){return this.seconds===e.seconds?Ee(this.nanoseconds,e.nanoseconds):Ee(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:$e._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Gl(e,$e._jsonSchema))return new $e(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-$v;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}$e._jsonSchemaVersion="firestore/timestamp/1.0",$e._jsonSchema={type:st("string",$e._jsonSchemaVersion),seconds:st("number"),nanoseconds:st("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class he{static fromTimestamp(e){return new he(e)}static min(){return new he(new $e(0,0))}static max(){return new he(new $e(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cl=-1;function fC(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=he.fromTimestamp(r===1e9?new $e(n+1,0):new $e(n,r));return new Vs(s,ce.empty(),e)}function pC(t){return new Vs(t.readTime,t.key,Cl)}class Vs{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Vs(he.min(),ce.empty(),Cl)}static max(){return new Vs(he.max(),ce.empty(),Cl)}}function mC(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ce.comparator(t.documentKey,e.documentKey),n!==0?n:Ee(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gC="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class yC{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zd(t){if(t.code!==Y.FAILED_PRECONDITION||t.message!==gC)throw t;ne("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&le(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new Q((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof Q?n:Q.resolve(n)}catch(n){return Q.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):Q.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):Q.reject(n)}static resolve(e){return new Q((n,r)=>{n(e)})}static reject(e){return new Q((n,r)=>{r(e)})}static waitFor(e){return new Q((n,r)=>{let s=0,i=0,o=!1;e.forEach(l=>{++s,l.next(()=>{++i,o&&i===s&&n()},u=>r(u))}),o=!0,i===s&&n()})}static or(e){let n=Q.resolve(!1);for(const r of e)n=n.next(s=>s?Q.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new Q((r,s)=>{const i=e.length,o=new Array(i);let l=0;for(let u=0;u<i;u++){const d=u;n(e[d]).next(h=>{o[d]=h,++l,l===i&&r(o)},h=>s(h))}})}static doWhile(e,n){return new Q((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}function vC(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function ia(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ud{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}Ud.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wC=-1;function Kl(t){return t==null}function Yu(t){return t===0&&1/t==-1/0}function xC(t){return typeof t=="number"&&Number.isInteger(t)&&!Yu(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cb="";function bC(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=qv(e)),e=_C(t.get(n),e);return qv(e)}function _C(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case cb:n+="";break;default:n+=i}}return n}function qv(t){return t+cb+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wv(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Pi(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function ub(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class et{constructor(e,n){this.comparator=e,this.root=n||St.EMPTY}insert(e,n){return new et(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,St.BLACK,null,null))}remove(e){return new et(this.comparator,this.root.remove(e,this.comparator).copy(null,null,St.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new zc(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new zc(this.root,e,this.comparator,!1)}getReverseIterator(){return new zc(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new zc(this.root,e,this.comparator,!0)}}class zc{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class St{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??St.RED,this.left=s??St.EMPTY,this.right=i??St.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new St(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return St.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return St.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,St.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,St.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw le(43730,{key:this.key,value:this.value});if(this.right.isRed())throw le(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw le(27949);return e+(this.isRed()?0:1)}}St.EMPTY=null,St.RED=!0,St.BLACK=!1;St.EMPTY=new class{constructor(){this.size=0}get key(){throw le(57766)}get value(){throw le(16141)}get color(){throw le(16727)}get left(){throw le(29726)}get right(){throw le(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new St(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ft{constructor(e){this.comparator=e,this.data=new et(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new Gv(this.data.getIterator())}getIteratorFrom(e){return new Gv(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof ft)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new ft(this.comparator);return n.data=e,n}}class Gv{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class An{constructor(e){this.fields=e,e.sort(Dt.comparator)}static empty(){return new An([])}unionWith(e){let n=new ft(Dt.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new An(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return qo(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class db extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new db("Invalid base64 string: "+i):i}}(e);return new kt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new kt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ee(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}kt.EMPTY_BYTE_STRING=new kt("");const EC=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Fs(t){if(De(!!t,39018),typeof t=="string"){let e=0;const n=EC.exec(t);if(De(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Je(t.seconds),nanos:Je(t.nanos)}}function Je(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function zs(t){return typeof t=="string"?kt.fromBase64String(t):kt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hb="server_timestamp",fb="__type__",pb="__previous_value__",mb="__local_write_time__";function eg(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[fb])==null?void 0:r.stringValue)===hb}function Bd(t){const e=t.mapValue.fields[pb];return eg(e)?Bd(e):e}function Nl(t){const e=Fs(t.mapValue.fields[mb].timestampValue);return new $e(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SC{constructor(e,n,r,s,i,o,l,u,d,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=h}}const Xu="(default)";class Al{constructor(e,n){this.projectId=e,this.database=n||Xu}static empty(){return new Al("","")}get isDefaultDatabase(){return this.database===Xu}isEqual(e){return e instanceof Al&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gb="__type__",yb="__max__",Uc={mapValue:{fields:{__type__:{stringValue:yb}}}},vb="__vector__",Ju="value";function Us(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?eg(t)?4:IC(t)?9007199254740991:TC(t)?10:11:le(28295,{value:t})}function yr(t,e){if(t===e)return!0;const n=Us(t);if(n!==Us(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Nl(t).isEqual(Nl(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=Fs(s.timestampValue),l=Fs(i.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return zs(s.bytesValue).isEqual(zs(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return Je(s.geoPointValue.latitude)===Je(i.geoPointValue.latitude)&&Je(s.geoPointValue.longitude)===Je(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Je(s.integerValue)===Je(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=Je(s.doubleValue),l=Je(i.doubleValue);return o===l?Yu(o)===Yu(l):isNaN(o)&&isNaN(l)}return!1}(t,e);case 9:return qo(t.arrayValue.values||[],e.arrayValue.values||[],yr);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},l=i.mapValue.fields||{};if(Wv(o)!==Wv(l))return!1;for(const u in o)if(o.hasOwnProperty(u)&&(l[u]===void 0||!yr(o[u],l[u])))return!1;return!0}(t,e);default:return le(52216,{left:t})}}function Pl(t,e){return(t.values||[]).find(n=>yr(n,e))!==void 0}function Wo(t,e){if(t===e)return 0;const n=Us(t),r=Us(e);if(n!==r)return Ee(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return Ee(t.booleanValue,e.booleanValue);case 2:return function(i,o){const l=Je(i.integerValue||i.doubleValue),u=Je(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1}(t,e);case 3:return Kv(t.timestampValue,e.timestampValue);case 4:return Kv(Nl(t),Nl(e));case 5:return Ip(t.stringValue,e.stringValue);case 6:return function(i,o){const l=zs(i),u=zs(o);return l.compareTo(u)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const l=i.split("/"),u=o.split("/");for(let d=0;d<l.length&&d<u.length;d++){const h=Ee(l[d],u[d]);if(h!==0)return h}return Ee(l.length,u.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const l=Ee(Je(i.latitude),Je(o.latitude));return l!==0?l:Ee(Je(i.longitude),Je(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return Qv(t.arrayValue,e.arrayValue);case 10:return function(i,o){var m,b,E,P;const l=i.fields||{},u=o.fields||{},d=(m=l[Ju])==null?void 0:m.arrayValue,h=(b=u[Ju])==null?void 0:b.arrayValue,f=Ee(((E=d==null?void 0:d.values)==null?void 0:E.length)||0,((P=h==null?void 0:h.values)==null?void 0:P.length)||0);return f!==0?f:Qv(d,h)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===Uc.mapValue&&o===Uc.mapValue)return 0;if(i===Uc.mapValue)return 1;if(o===Uc.mapValue)return-1;const l=i.fields||{},u=Object.keys(l),d=o.fields||{},h=Object.keys(d);u.sort(),h.sort();for(let f=0;f<u.length&&f<h.length;++f){const m=Ip(u[f],h[f]);if(m!==0)return m;const b=Wo(l[u[f]],d[h[f]]);if(b!==0)return b}return Ee(u.length,h.length)}(t.mapValue,e.mapValue);default:throw le(23264,{he:n})}}function Kv(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return Ee(t,e);const n=Fs(t),r=Fs(e),s=Ee(n.seconds,r.seconds);return s!==0?s:Ee(n.nanos,r.nanos)}function Qv(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=Wo(n[s],r[s]);if(i)return i}return Ee(n.length,r.length)}function Go(t){return kp(t)}function kp(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=Fs(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return zs(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ce.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=kp(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${kp(n.fields[o])}`;return s+"}"}(t.mapValue):le(61005,{value:t})}function uu(t){switch(Us(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Bd(t);return e?16+uu(e):16;case 5:return 2*t.stringValue.length;case 6:return zs(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+uu(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return Pi(r.fields,(i,o)=>{s+=i.length+uu(o)}),s}(t.mapValue);default:throw le(13486,{value:t})}}function Cp(t){return!!t&&"integerValue"in t}function tg(t){return!!t&&"arrayValue"in t}function Yv(t){return!!t&&"nullValue"in t}function Xv(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Qh(t){return!!t&&"mapValue"in t}function TC(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[gb])==null?void 0:r.stringValue)===vb}function el(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return Pi(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=el(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=el(t.arrayValue.values[n]);return e}return{...t}}function IC(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===yb}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class en{constructor(e){this.value=e}static empty(){return new en({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Qh(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=el(n)}setAll(e){let n=Dt.emptyPath(),r={},s=[];e.forEach((o,l)=>{if(!n.isImmediateParentOf(l)){const u=this.getFieldsMap(n);this.applyChanges(u,r,s),r={},s=[],n=l.popLast()}o?r[l.lastSegment()]=el(o):s.push(l.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());Qh(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return yr(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];Qh(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){Pi(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new en(el(this.value))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vt{constructor(e,n,r,s,i,o,l){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=l}static newInvalidDocument(e){return new vt(e,0,he.min(),he.min(),he.min(),en.empty(),0)}static newFoundDocument(e,n,r,s){return new vt(e,1,n,he.min(),r,s,0)}static newNoDocument(e,n){return new vt(e,2,n,he.min(),he.min(),en.empty(),0)}static newUnknownDocument(e,n){return new vt(e,3,n,he.min(),he.min(),en.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(he.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=en.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=en.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=he.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof vt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new vt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zu{constructor(e,n){this.position=e,this.inclusive=n}}function Jv(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=ce.comparator(ce.fromName(o.referenceValue),n.key):r=Wo(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Zv(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!yr(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ed{constructor(e,n="asc"){this.field=e,this.dir=n}}function kC(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wb{}class ut extends wb{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new NC(e,n,r):n==="array-contains"?new jC(e,r):n==="in"?new RC(e,r):n==="not-in"?new MC(e,r):n==="array-contains-any"?new LC(e,r):new ut(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new AC(e,r):new PC(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(Wo(n,this.value)):n!==null&&Us(this.value)===Us(n)&&this.matchesComparison(Wo(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return le(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class vr extends wb{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new vr(e,n)}matches(e){return xb(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function xb(t){return t.op==="and"}function bb(t){return CC(t)&&xb(t)}function CC(t){for(const e of t.filters)if(e instanceof vr)return!1;return!0}function Np(t){if(t instanceof ut)return t.field.canonicalString()+t.op.toString()+Go(t.value);if(bb(t))return t.filters.map(e=>Np(e)).join(",");{const e=t.filters.map(n=>Np(n)).join(",");return`${t.op}(${e})`}}function _b(t,e){return t instanceof ut?function(r,s){return s instanceof ut&&r.op===s.op&&r.field.isEqual(s.field)&&yr(r.value,s.value)}(t,e):t instanceof vr?function(r,s){return s instanceof vr&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,l)=>i&&_b(o,s.filters[l]),!0):!1}(t,e):void le(19439)}function Eb(t){return t instanceof ut?function(n){return`${n.field.canonicalString()} ${n.op} ${Go(n.value)}`}(t):t instanceof vr?function(n){return n.op.toString()+" {"+n.getFilters().map(Eb).join(" ,")+"}"}(t):"Filter"}class NC extends ut{constructor(e,n,r){super(e,n,r),this.key=ce.fromName(r.referenceValue)}matches(e){const n=ce.comparator(e.key,this.key);return this.matchesComparison(n)}}class AC extends ut{constructor(e,n){super(e,"in",n),this.keys=Sb("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class PC extends ut{constructor(e,n){super(e,"not-in",n),this.keys=Sb("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function Sb(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>ce.fromName(r.referenceValue))}class jC extends ut{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return tg(n)&&Pl(n.arrayValue,this.value)}}class RC extends ut{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&Pl(this.value.arrayValue,n)}}class MC extends ut{constructor(e,n){super(e,"not-in",n)}matches(e){if(Pl(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!Pl(this.value.arrayValue,n)}}class LC extends ut{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!tg(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>Pl(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DC{constructor(e,n=null,r=[],s=[],i=null,o=null,l=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=l,this.Te=null}}function e0(t,e=null,n=[],r=[],s=null,i=null,o=null){return new DC(t,e,n,r,s,i,o)}function ng(t){const e=be(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Np(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Kl(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Go(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Go(r)).join(",")),e.Te=n}return e.Te}function rg(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!kC(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!_b(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!Zv(t.startAt,e.startAt)&&Zv(t.endAt,e.endAt)}function Ap(t){return ce.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $d{constructor(e,n=null,r=[],s=[],i=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=l,this.endAt=u,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function OC(t,e,n,r,s,i,o,l){return new $d(t,e,n,r,s,i,o,l)}function sg(t){return new $d(t)}function t0(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function VC(t){return t.collectionGroup!==null}function tl(t){const e=be(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new ft(Dt.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(d=>{d.isInequality()&&(l=l.add(d.field))})}),l})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new ed(i,r))}),n.has(Dt.keyField().canonicalString())||e.Ie.push(new ed(Dt.keyField(),r))}return e.Ie}function hr(t){const e=be(t);return e.Ee||(e.Ee=FC(e,tl(t))),e.Ee}function FC(t,e){if(t.limitType==="F")return e0(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new ed(s.field,i)});const n=t.endAt?new Zu(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Zu(t.startAt.position,t.startAt.inclusive):null;return e0(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Pp(t,e,n){return new $d(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function Hd(t,e){return rg(hr(t),hr(e))&&t.limitType===e.limitType}function Tb(t){return`${ng(hr(t))}|lt:${t.limitType}`}function eo(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>Eb(s)).join(", ")}]`),Kl(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Go(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Go(s)).join(",")),`Target(${r})`}(hr(t))}; limitType=${t.limitType})`}function qd(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ce.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of tl(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,l,u){const d=Jv(o,l,u);return o.inclusive?d<=0:d<0}(r.startAt,tl(r),s)||r.endAt&&!function(o,l,u){const d=Jv(o,l,u);return o.inclusive?d>=0:d>0}(r.endAt,tl(r),s))}(t,e)}function zC(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function Ib(t){return(e,n)=>{let r=!1;for(const s of tl(t)){const i=UC(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function UC(t,e,n){const r=t.field.isKeyField()?ce.comparator(e.key,n.key):function(i,o,l){const u=o.data.field(i),d=l.data.field(i);return u!==null&&d!==null?Wo(u,d):le(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return le(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ji{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Pi(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return ub(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BC=new et(ce.comparator);function Bs(){return BC}const kb=new et(ce.comparator);function Va(...t){let e=kb;for(const n of t)e=e.insert(n.key,n);return e}function $C(t){let e=kb;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function mi(){return nl()}function Cb(){return nl()}function nl(){return new ji(t=>t.toString(),(t,e)=>t.isEqual(e))}const HC=new ft(ce.comparator);function Ie(...t){let e=HC;for(const n of t)e=e.add(n);return e}const qC=new ft(Ee);function WC(){return qC}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ig(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Yu(e)?"-0":e}}function Nb(t){return{integerValue:""+t}}function GC(t,e){return xC(e)?Nb(e):ig(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wd{constructor(){this._=void 0}}function KC(t,e,n){return t instanceof td?function(s,i){const o={fields:{[fb]:{stringValue:hb},[mb]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&eg(i)&&(i=Bd(i)),i&&(o.fields[pb]=i),{mapValue:o}}(n,e):t instanceof jl?Ab(t,e):t instanceof Rl?Pb(t,e):function(s,i){const o=YC(s,i),l=n0(o)+n0(s.Ae);return Cp(o)&&Cp(s.Ae)?Nb(l):ig(s.serializer,l)}(t,e)}function QC(t,e,n){return t instanceof jl?Ab(t,e):t instanceof Rl?Pb(t,e):n}function YC(t,e){return t instanceof nd?function(r){return Cp(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class td extends Wd{}class jl extends Wd{constructor(e){super(),this.elements=e}}function Ab(t,e){const n=jb(e);for(const r of t.elements)n.some(s=>yr(s,r))||n.push(r);return{arrayValue:{values:n}}}class Rl extends Wd{constructor(e){super(),this.elements=e}}function Pb(t,e){let n=jb(e);for(const r of t.elements)n=n.filter(s=>!yr(s,r));return{arrayValue:{values:n}}}class nd extends Wd{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function n0(t){return Je(t.integerValue||t.doubleValue)}function jb(t){return tg(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}function XC(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof jl&&s instanceof jl||r instanceof Rl&&s instanceof Rl?qo(r.elements,s.elements,yr):r instanceof nd&&s instanceof nd?yr(r.Ae,s.Ae):r instanceof td&&s instanceof td}(t.transform,e.transform)}class Cn{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new Cn}static exists(e){return new Cn(void 0,e)}static updateTime(e){return new Cn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function du(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class Gd{}function Rb(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new og(t.key,Cn.none()):new Ql(t.key,t.data,Cn.none());{const n=t.data,r=en.empty();let s=new ft(Dt.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new Ri(t.key,r,new An(s.toArray()),Cn.none())}}function JC(t,e,n){t instanceof Ql?function(s,i,o){const l=s.value.clone(),u=s0(s.fieldTransforms,i,o.transformResults);l.setAll(u),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(t,e,n):t instanceof Ri?function(s,i,o){if(!du(s.precondition,i))return void i.convertToUnknownDocument(o.version);const l=s0(s.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(Mb(s)),u.setAll(l),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function rl(t,e,n,r){return t instanceof Ql?function(i,o,l,u){if(!du(i.precondition,o))return l;const d=i.value.clone(),h=i0(i.fieldTransforms,u,o);return d.setAll(h),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof Ri?function(i,o,l,u){if(!du(i.precondition,o))return l;const d=i0(i.fieldTransforms,u,o),h=o.data;return h.setAll(Mb(i)),h.setAll(d),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,l){return du(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l}(t,e,n)}function r0(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&qo(r,s,(i,o)=>XC(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Ql extends Gd{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class Ri extends Gd{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Mb(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function s0(t,e,n){const r=new Map;De(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,l=e.data.field(i.field);r.set(i.field,QC(o,l,n[s]))}return r}function i0(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,KC(i,o,e))}return r}class og extends Gd{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Lb extends Gd{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZC{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&JC(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=rl(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=rl(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=Cb();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let l=this.applyToLocalView(o,i.mutatedFields);l=n.has(s.key)?null:l;const u=Rb(o,l);u!==null&&r.set(s.key,u),o.isValidDocument()||o.convertToNoDocument(he.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Ie())}isEqual(e){return this.batchId===e.batchId&&qo(this.mutations,e.mutations,(n,r)=>r0(n,r))&&qo(this.baseMutations,e.baseMutations,(n,r)=>r0(n,r))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eN{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tN{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var nt,Te;function nN(t){switch(t){case Y.OK:return le(64938);case Y.CANCELLED:case Y.UNKNOWN:case Y.DEADLINE_EXCEEDED:case Y.RESOURCE_EXHAUSTED:case Y.INTERNAL:case Y.UNAVAILABLE:case Y.UNAUTHENTICATED:return!1;case Y.INVALID_ARGUMENT:case Y.NOT_FOUND:case Y.ALREADY_EXISTS:case Y.PERMISSION_DENIED:case Y.FAILED_PRECONDITION:case Y.ABORTED:case Y.OUT_OF_RANGE:case Y.UNIMPLEMENTED:case Y.DATA_LOSS:return!0;default:return le(15467,{code:t})}}function Db(t){if(t===void 0)return zr("GRPC error has no .code"),Y.UNKNOWN;switch(t){case nt.OK:return Y.OK;case nt.CANCELLED:return Y.CANCELLED;case nt.UNKNOWN:return Y.UNKNOWN;case nt.DEADLINE_EXCEEDED:return Y.DEADLINE_EXCEEDED;case nt.RESOURCE_EXHAUSTED:return Y.RESOURCE_EXHAUSTED;case nt.INTERNAL:return Y.INTERNAL;case nt.UNAVAILABLE:return Y.UNAVAILABLE;case nt.UNAUTHENTICATED:return Y.UNAUTHENTICATED;case nt.INVALID_ARGUMENT:return Y.INVALID_ARGUMENT;case nt.NOT_FOUND:return Y.NOT_FOUND;case nt.ALREADY_EXISTS:return Y.ALREADY_EXISTS;case nt.PERMISSION_DENIED:return Y.PERMISSION_DENIED;case nt.FAILED_PRECONDITION:return Y.FAILED_PRECONDITION;case nt.ABORTED:return Y.ABORTED;case nt.OUT_OF_RANGE:return Y.OUT_OF_RANGE;case nt.UNIMPLEMENTED:return Y.UNIMPLEMENTED;case nt.DATA_LOSS:return Y.DATA_LOSS;default:return le(39323,{code:t})}}(Te=nt||(nt={}))[Te.OK=0]="OK",Te[Te.CANCELLED=1]="CANCELLED",Te[Te.UNKNOWN=2]="UNKNOWN",Te[Te.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Te[Te.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Te[Te.NOT_FOUND=5]="NOT_FOUND",Te[Te.ALREADY_EXISTS=6]="ALREADY_EXISTS",Te[Te.PERMISSION_DENIED=7]="PERMISSION_DENIED",Te[Te.UNAUTHENTICATED=16]="UNAUTHENTICATED",Te[Te.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Te[Te.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Te[Te.ABORTED=10]="ABORTED",Te[Te.OUT_OF_RANGE=11]="OUT_OF_RANGE",Te[Te.UNIMPLEMENTED=12]="UNIMPLEMENTED",Te[Te.INTERNAL=13]="INTERNAL",Te[Te.UNAVAILABLE=14]="UNAVAILABLE",Te[Te.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rN(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sN=new Ps([4294967295,4294967295],0);function o0(t){const e=rN().encode(t),n=new Zx;return n.update(e),new Uint8Array(n.digest())}function a0(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Ps([n,r],0),new Ps([s,i],0)]}class ag{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new Fa(`Invalid padding: ${n}`);if(r<0)throw new Fa(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Fa(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new Fa(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=Ps.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(Ps.fromNumber(r)));return s.compare(sN)===1&&(s=new Ps([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=o0(e),[r,s]=a0(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new ag(i,s,n);return r.forEach(l=>o.insert(l)),o}insert(e){if(this.ge===0)return;const n=o0(e),[r,s]=a0(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class Fa extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kd{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,Yl.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Kd(he.min(),s,new et(Ee),Bs(),Ie())}}class Yl{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Yl(r,n,Ie(),Ie(),Ie())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hu{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class Ob{constructor(e,n){this.targetId=e,this.Ce=n}}class Vb{constructor(e,n,r=kt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class l0{constructor(){this.ve=0,this.Fe=c0(),this.Me=kt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ie(),n=Ie(),r=Ie();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:le(38017,{changeType:i})}}),new Yl(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=c0()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,De(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class iN{constructor(e){this.Ge=e,this.ze=new Map,this.je=Bs(),this.Je=Bc(),this.He=Bc(),this.Ye=new et(Ee)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:le(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(Ap(i))if(r===0){const o=new ce(i.path);this.et(n,o,vt.newNoDocument(o,he.min()))}else De(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const l=this.ut(e),u=l?this.ct(l,e,o):1;if(u!==0){this.it(n);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,l;try{o=zs(r).toUint8Array()}catch(u){if(u instanceof db)return Ho("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new ag(o,s,i)}catch(u){return Ho(u instanceof Fa?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.ge===0?null:l}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),l=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const l=this.ot(o);if(l){if(i.current&&Ap(l.target)){const u=new ce(l.target.path);this.It(u).has(o)||this.Et(o,u)||this.et(o,u,vt.newNoDocument(u,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=Ie();this.He.forEach((i,o)=>{let l=!0;o.forEachWhile(u=>{const d=this.ot(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new Kd(e,n,this.Ye,this.je,r);return this.je=Bs(),this.Je=Bc(),this.He=Bc(),this.Ye=new et(Ee),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new l0,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new ft(Ee),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new ft(Ee),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||ne("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new l0),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function Bc(){return new et(ce.comparator)}function c0(){return new et(ce.comparator)}const oN=(()=>({asc:"ASCENDING",desc:"DESCENDING"}))(),aN=(()=>({"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"}))(),lN=(()=>({and:"AND",or:"OR"}))();class cN{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function jp(t,e){return t.useProto3Json||Kl(e)?e:{value:e}}function rd(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Fb(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function uN(t,e){return rd(t,e.toTimestamp())}function Mr(t){return De(!!t,49232),he.fromTimestamp(function(n){const r=Fs(n);return new $e(r.seconds,r.nanos)}(t))}function lg(t,e){return Rp(t,e).canonicalString()}function Rp(t,e){const n=function(s){return new Le(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function zb(t){const e=Le.fromString(t);return De(qb(e),10190,{key:e.toString()}),e}function sd(t,e){return lg(t.databaseId,e.path)}function sl(t,e){const n=zb(e);if(n.get(1)!==t.databaseId.projectId)throw new se(Y.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new se(Y.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ce(Bb(n))}function Ub(t,e){return lg(t.databaseId,e)}function dN(t){const e=zb(t);return e.length===4?Le.emptyPath():Bb(e)}function u0(t){return new Le(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function Bb(t){return De(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function d0(t,e,n){return{name:sd(t,e),fields:n.value.mapValue.fields}}function hN(t,e){return"found"in e?function(r,s){De(!!s.found,43571),s.found.name,s.found.updateTime;const i=sl(r,s.found.name),o=Mr(s.found.updateTime),l=s.found.createTime?Mr(s.found.createTime):he.min(),u=new en({mapValue:{fields:s.found.fields}});return vt.newFoundDocument(i,o,l,u)}(t,e):"missing"in e?function(r,s){De(!!s.missing,3894),De(!!s.readTime,22933);const i=sl(r,s.missing),o=Mr(s.readTime);return vt.newNoDocument(i,o)}(t,e):le(7234,{result:e})}function fN(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:le(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,h){return d.useProto3Json?(De(h===void 0||typeof h=="string",58123),kt.fromBase64String(h||"")):(De(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),kt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&function(d){const h=d.code===void 0?Y.UNKNOWN:Db(d.code);return new se(h,d.message||"")}(o);n=new Vb(r,s,i,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=sl(t,r.document.name),i=Mr(r.document.updateTime),o=r.document.createTime?Mr(r.document.createTime):he.min(),l=new en({mapValue:{fields:r.document.fields}}),u=vt.newFoundDocument(s,i,o,l),d=r.targetIds||[],h=r.removedTargetIds||[];n=new hu(d,h,u.key,u)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=sl(t,r.document),i=r.readTime?Mr(r.readTime):he.min(),o=vt.newNoDocument(s,i),l=r.removedTargetIds||[];n=new hu([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=sl(t,r.document),i=r.removedTargetIds||[];n=new hu([],i,s,null)}else{if(!("filter"in e))return le(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new tN(s,i),l=r.targetId;n=new Ob(l,o)}}return n}function pN(t,e){let n;if(e instanceof Ql)n={update:d0(t,e.key,e.value)};else if(e instanceof og)n={delete:sd(t,e.key)};else if(e instanceof Ri)n={update:d0(t,e.key,e.data),updateMask:_N(e.fieldMask)};else{if(!(e instanceof Lb))return le(16599,{Vt:e.type});n={verify:sd(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const l=o.transform;if(l instanceof td)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof jl)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof Rl)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof nd)return{fieldPath:o.field.canonicalString(),increment:l.Ae};throw le(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:uN(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:le(27497)}(t,e.precondition)),n}function mN(t,e){return{documents:[Ub(t,e.path)]}}function gN(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=Ub(t,s);const i=function(d){if(d.length!==0)return Hb(vr.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(h=>function(m){return{field:to(m.field),direction:wN(m.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const l=jp(t,e.limit);return l!==null&&(n.structuredQuery.limit=l),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function yN(t){let e=dN(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){De(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const m=$b(f);return m instanceof vr&&bb(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(m=>function(E){return new ed(no(E.field),function(j){switch(j){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(E.direction))}(m))}(n.orderBy));let l=null;n.limit&&(l=function(f){let m;return m=typeof f=="object"?f.value:f,Kl(m)?null:m}(n.limit));let u=null;n.startAt&&(u=function(f){const m=!!f.before,b=f.values||[];return new Zu(b,m)}(n.startAt));let d=null;return n.endAt&&(d=function(f){const m=!f.before,b=f.values||[];return new Zu(b,m)}(n.endAt)),OC(e,s,o,i,l,"F",u,d)}function vN(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return le(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function $b(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=no(n.unaryFilter.field);return ut.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=no(n.unaryFilter.field);return ut.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=no(n.unaryFilter.field);return ut.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=no(n.unaryFilter.field);return ut.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return le(61313);default:return le(60726)}}(t):t.fieldFilter!==void 0?function(n){return ut.create(no(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return le(58110);default:return le(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return vr.create(n.compositeFilter.filters.map(r=>$b(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return le(1026)}}(n.compositeFilter.op))}(t):le(30097,{filter:t})}function wN(t){return oN[t]}function xN(t){return aN[t]}function bN(t){return lN[t]}function to(t){return{fieldPath:t.canonicalString()}}function no(t){return Dt.fromServerFormat(t.fieldPath)}function Hb(t){return t instanceof ut?function(n){if(n.op==="=="){if(Xv(n.value))return{unaryFilter:{field:to(n.field),op:"IS_NAN"}};if(Yv(n.value))return{unaryFilter:{field:to(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(Xv(n.value))return{unaryFilter:{field:to(n.field),op:"IS_NOT_NAN"}};if(Yv(n.value))return{unaryFilter:{field:to(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:to(n.field),op:xN(n.op),value:n.value}}}(t):t instanceof vr?function(n){const r=n.getFilters().map(s=>Hb(s));return r.length===1?r[0]:{compositeFilter:{op:bN(n.op),filters:r}}}(t):le(54877,{filter:t})}function _N(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function qb(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vs{constructor(e,n,r,s,i=he.min(),o=he.min(),l=kt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new vs(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new vs(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new vs(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new vs(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EN{constructor(e){this.yt=e}}function SN(t){const e=yN({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Pp(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class TN{constructor(){this.Cn=new IN}addToCollectionParentIndex(e,n){return this.Cn.add(n),Q.resolve()}getCollectionParents(e,n){return Q.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return Q.resolve()}deleteFieldIndex(e,n){return Q.resolve()}deleteAllFieldIndexes(e){return Q.resolve()}createTargetIndexes(e,n){return Q.resolve()}getDocumentsMatchingTarget(e,n){return Q.resolve(null)}getIndexType(e,n){return Q.resolve(0)}getFieldIndexes(e,n){return Q.resolve([])}getNextCollectionGroupToUpdate(e){return Q.resolve(null)}getMinOffset(e,n){return Q.resolve(Vs.min())}getMinOffsetFromCollectionGroup(e,n){return Q.resolve(Vs.min())}updateCollectionGroup(e,n,r){return Q.resolve()}updateIndexEntries(e,n){return Q.resolve()}}class IN{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new ft(Le.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new ft(Le.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const h0={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Wb=41943040;class Xt{static withCacheSize(e){return new Xt(e,Xt.DEFAULT_COLLECTION_PERCENTILE,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xt.DEFAULT_COLLECTION_PERCENTILE=10,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Xt.DEFAULT=new Xt(Wb,Xt.DEFAULT_COLLECTION_PERCENTILE,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Xt.DISABLED=new Xt(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ko{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new Ko(0)}static cr(){return new Ko(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const f0="LruGarbageCollector",kN=1048576;function p0([t,e],[n,r]){const s=Ee(t,n);return s===0?Ee(e,r):s}class CN{constructor(e){this.Ir=e,this.buffer=new ft(p0),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();p0(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class NN{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){ne(f0,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){ia(n)?ne(f0,"Ignoring IndexedDB error during garbage collection: ",n):await zd(n)}await this.Vr(3e5)})}}class AN{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return Q.resolve(Ud.ce);const r=new CN(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(ne("LruGarbageCollector","Garbage collection skipped; disabled"),Q.resolve(h0)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(ne("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),h0):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,l,u,d;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(ne("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,l=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(d=Date.now(),Zi()<=xe.DEBUG&&ne("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(l-o)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${f} documents in `+(d-u)+`ms
Total Duration: ${d-h}ms`),Q.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function PN(t,e){return new AN(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jN{constructor(){this.changes=new ji(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,vt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?Q.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RN{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MN{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&rl(r.mutation,s,An.empty(),$e.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Ie()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Ie()){const s=mi();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=Va();return i.forEach((l,u)=>{o=o.insert(l,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=mi();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Ie()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,l)=>{n.set(o,l)})})}computeViews(e,n,r,s){let i=Bs();const o=nl(),l=function(){return nl()}();return n.forEach((u,d)=>{const h=r.get(d.key);s.has(d.key)&&(h===void 0||h.mutation instanceof Ri)?i=i.insert(d.key,d):h!==void 0?(o.set(d.key,h.mutation.getFieldMask()),rl(h.mutation,d,h.mutation.getFieldMask(),$e.now())):o.set(d.key,An.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((d,h)=>o.set(d,h)),n.forEach((d,h)=>l.set(d,new RN(h,o.get(d)??null))),l))}recalculateAndSaveOverlays(e,n){const r=nl();let s=new et((o,l)=>o-l),i=Ie();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const l of o)l.keys().forEach(u=>{const d=n.get(u);if(d===null)return;let h=r.get(u)||An.empty();h=l.applyToLocalView(d,h),r.set(u,h);const f=(s.get(l.batchId)||Ie()).add(u);s=s.insert(l.batchId,f)})}).next(()=>{const o=[],l=s.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),d=u.key,h=u.value,f=Cb();h.forEach(m=>{if(!i.has(m)){const b=Rb(n.get(m),r.get(m));b!==null&&f.set(m,b),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,f))}return Q.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return ce.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):VC(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):Q.resolve(mi());let l=Cl,u=i;return o.next(d=>Q.forEach(d,(h,f)=>(l<f.largestBatchId&&(l=f.largestBatchId),i.get(h)?Q.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{u=u.insert(h,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,u,d,Ie())).next(h=>({batchId:l,changes:$C(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ce(n)).next(r=>{let s=Va();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=Va();return this.indexManager.getCollectionParents(e,i).next(l=>Q.forEach(l,u=>{const d=function(f,m){return new $d(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(h=>{h.forEach((f,m)=>{o=o.insert(f,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((u,d)=>{const h=d.getKey();o.get(h)===null&&(o=o.insert(h,vt.newInvalidDocument(h)))});let l=Va();return o.forEach((u,d)=>{const h=i.get(u);h!==void 0&&rl(h.mutation,d,An.empty(),$e.now()),qd(n,d)&&(l=l.insert(u,d))}),l})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LN{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return Q.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Mr(s.createTime)}}(n)),Q.resolve()}getNamedQuery(e,n){return Q.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:SN(s.bundledQuery),readTime:Mr(s.readTime)}}(n)),Q.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DN{constructor(){this.overlays=new et(ce.comparator),this.qr=new Map}getOverlay(e,n){return Q.resolve(this.overlays.get(n))}getOverlays(e,n){const r=mi();return Q.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),Q.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),Q.resolve()}getOverlaysForCollection(e,n,r){const s=mi(),i=n.length+1,o=new ce(n.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,d=u.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>r&&s.set(u.getKey(),u)}return Q.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new et((d,h)=>d-h);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let h=i.get(d.largestBatchId);h===null&&(h=mi(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}const l=mi(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((d,h)=>l.set(d,h)),!(l.size()>=s)););return Q.resolve(l)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new eN(n,r));let i=this.qr.get(n);i===void 0&&(i=Ie(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ON{constructor(){this.sessionToken=kt.EMPTY_BYTE_STRING}getSessionToken(e){return Q.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,Q.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cg{constructor(){this.Qr=new ft(gt.$r),this.Ur=new ft(gt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new gt(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new gt(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new ce(new Le([])),r=new gt(n,e),s=new gt(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new ce(new Le([])),r=new gt(n,e),s=new gt(n,e+1);let i=Ie();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new gt(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class gt{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return ce.comparator(e.key,n.key)||Ee(e.Yr,n.Yr)}static Kr(e,n){return Ee(e.Yr,n.Yr)||ce.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VN{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new ft(gt.$r)}checkEmpty(e){return Q.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new ZC(i,n,r,s);this.mutationQueue.push(o);for(const l of s)this.Zr=this.Zr.add(new gt(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return Q.resolve(o)}lookupMutationBatch(e,n){return Q.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return Q.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return Q.resolve(this.mutationQueue.length===0?wC:this.tr-1)}getAllMutationBatches(e){return Q.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new gt(n,0),s=new gt(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const l=this.Xr(o.Yr);i.push(l)}),Q.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new ft(Ee);return n.forEach(s=>{const i=new gt(s,0),o=new gt(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],l=>{r=r.add(l.Yr)})}),Q.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;ce.isDocumentKey(i)||(i=i.child(""));const o=new gt(new ce(i),0);let l=new ft(Ee);return this.Zr.forEachWhile(u=>{const d=u.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(l=l.add(u.Yr)),!0)},o),Q.resolve(this.ti(l))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){De(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return Q.forEach(n.mutations,s=>{const i=new gt(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new gt(n,0),s=this.Zr.firstAfterOrEqual(r);return Q.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,Q.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class FN{constructor(e){this.ri=e,this.docs=function(){return new et(ce.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return Q.resolve(r?r.document.mutableCopy():vt.newInvalidDocument(n))}getEntries(e,n){let r=Bs();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():vt.newInvalidDocument(s))}),Q.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=Bs();const o=n.path,l=new ce(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){const{key:d,value:{document:h}}=u.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||mC(pC(h),r)<=0||(s.has(h.key)||qd(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return Q.resolve(i)}getAllFromCollectionGroup(e,n,r,s){le(9500)}ii(e,n){return Q.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new zN(this)}getSize(e){return Q.resolve(this.size)}}class zN extends jN{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),Q.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UN{constructor(e){this.persistence=e,this.si=new ji(n=>ng(n),rg),this.lastRemoteSnapshotVersion=he.min(),this.highestTargetId=0,this.oi=0,this._i=new cg,this.targetCount=0,this.ai=Ko.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),Q.resolve()}getLastRemoteSnapshotVersion(e){return Q.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return Q.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),Q.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),Q.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new Ko(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,Q.resolve()}updateTargetData(e,n){return this.Pr(n),Q.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,Q.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,l)=>{l.sequenceNumber<=n&&r.get(l.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),s++)}),Q.waitFor(i).next(()=>s)}getTargetCount(e){return Q.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return Q.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),Q.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),Q.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),Q.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return Q.resolve(r)}containsKey(e,n){return Q.resolve(this._i.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gb{constructor(e,n){this.ui={},this.overlays={},this.ci=new Ud(0),this.li=!1,this.li=!0,this.hi=new ON,this.referenceDelegate=e(this),this.Pi=new UN(this),this.indexManager=new TN,this.remoteDocumentCache=function(s){return new FN(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new EN(n),this.Ii=new LN(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new DN,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new VN(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){ne("MemoryPersistence","Starting transaction:",e);const s=new BN(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return Q.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class BN extends yC{constructor(e){super(),this.currentSequenceNumber=e}}class ug{constructor(e){this.persistence=e,this.Ri=new cg,this.Vi=null}static mi(e){return new ug(e)}get fi(){if(this.Vi)return this.Vi;throw le(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),Q.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),Q.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),Q.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return Q.forEach(this.fi,r=>{const s=ce.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,he.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return Q.or([()=>Q.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class id{constructor(e,n){this.persistence=e,this.pi=new ji(r=>bC(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=PN(this,n)}static mi(e,n){return new id(e,n)}Ei(){}di(e){return Q.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return Q.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?Q.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(l=>{l||(r++,i.removeEntry(o,he.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),Q.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),Q.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),Q.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),Q.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=uu(e.data.value)),n}br(e,n,r){return Q.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return Q.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dg{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=Ie(),s=Ie();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new dg(e,n.fromCache,r,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $N{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HN{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return OI()?8:vC(Ft())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new $N;return this.Ss(e,n,o).next(l=>{if(i.result=l,this.Vs)return this.bs(e,n,o,l.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?(Zi()<=xe.DEBUG&&ne("QueryEngine","SDK will not create cache indexes for query:",eo(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),Q.resolve()):(Zi()<=xe.DEBUG&&ne("QueryEngine","Query:",eo(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(Zi()<=xe.DEBUG&&ne("QueryEngine","The SDK decides to create cache indexes for query:",eo(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,hr(n))):Q.resolve())}ys(e,n){if(t0(n))return Q.resolve(null);let r=hr(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Pp(n,null,"F"),r=hr(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=Ie(...i);return this.ps.getDocuments(e,o).next(l=>this.indexManager.getMinOffset(e,r).next(u=>{const d=this.Ds(n,l);return this.Cs(n,d,o,u.readTime)?this.ys(e,Pp(n,null,"F")):this.vs(e,d,n,u)}))})))}ws(e,n,r,s){return t0(n)||s.isEqual(he.min())?Q.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?Q.resolve(null):(Zi()<=xe.DEBUG&&ne("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),eo(n)),this.vs(e,o,n,fC(s,Cl)).next(l=>l))})}Ds(e,n){let r=new ft(Ib(e));return n.forEach((s,i)=>{qd(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return Zi()<=xe.DEBUG&&ne("QueryEngine","Using full collection scan to execute query:",eo(n)),this.ps.getDocumentsMatchingQuery(e,n,Vs.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hg="LocalStore",qN=3e8;class WN{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new et(Ee),this.xs=new ji(i=>ng(i),rg),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new MN(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function GN(t,e,n,r){return new WN(t,e,n,r)}async function Kb(t,e){const n=be(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],l=[];let u=Ie();for(const d of s){o.push(d.batchId);for(const h of d.mutations)u=u.add(h.key)}for(const d of i){l.push(d.batchId);for(const h of d.mutations)u=u.add(h.key)}return n.localDocuments.getDocuments(r,u).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:l}))})})}function Qb(t){const e=be(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function KN(t,e){const n=be(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const l=[];e.targetChanges.forEach((h,f)=>{const m=s.get(f);if(!m)return;l.push(n.Pi.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Pi.addMatchingKeys(i,h.addedDocuments,f)));let b=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?b=b.withResumeToken(kt.EMPTY_BYTE_STRING,he.min()).withLastLimboFreeSnapshotVersion(he.min()):h.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(h.resumeToken,r)),s=s.insert(f,b),function(P,j,_){return P.resumeToken.approximateByteSize()===0||j.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=qN?!0:_.addedDocuments.size+_.modifiedDocuments.size+_.removedDocuments.size>0}(m,b,h)&&l.push(n.Pi.updateTargetData(i,b))});let u=Bs(),d=Ie();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&l.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),l.push(QN(i,o,e.documentUpdates).next(h=>{u=h.ks,d=h.qs})),!r.isEqual(he.min())){const h=n.Pi.getLastRemoteSnapshotVersion(i).next(f=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));l.push(h)}return Q.waitFor(l).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,u,d)).next(()=>u)}).then(i=>(n.Ms=s,i))}function QN(t,e,n){let r=Ie(),s=Ie();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=Bs();return n.forEach((l,u)=>{const d=i.get(l);u.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(l)),u.isNoDocument()&&u.version.isEqual(he.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):ne(hg,"Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",u.version)}),{ks:o,qs:s}})}function YN(t,e){const n=be(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,Q.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new vs(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function Mp(t,e,n){const r=be(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!ia(o))throw o;ne(hg,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function m0(t,e,n){const r=be(t);let s=he.min(),i=Ie();return r.persistence.runTransaction("Execute query","readwrite",o=>function(u,d,h){const f=be(u),m=f.xs.get(h);return m!==void 0?Q.resolve(f.Ms.get(m)):f.Pi.getTargetData(d,h)}(r,o,hr(e)).next(l=>{if(l)return s=l.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,l.targetId).next(u=>{i=u})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:he.min(),n?i:Ie())).next(l=>(XN(r,zC(e),l),{documents:l,Qs:i})))}function XN(t,e,n){let r=t.Os.get(e)||he.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}class g0{constructor(){this.activeTargetIds=WC()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class JN{constructor(){this.Mo=new g0,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new g0,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZN{Oo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const y0="ConnectivityMonitor";class v0{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){ne(y0,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){ne(y0,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let $c=null;function Lp(){return $c===null?$c=function(){return 268435456+Math.round(2147483648*Math.random())}():$c++,"0x"+$c.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yh="RestConnection",eA={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class tA{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===Xu?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=Lp(),l=this.zo(e,n.toUriEncodedString());ne(Yh,`Sending RPC '${e}' ${o}:`,l,r);const u={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(u,s,i);const{host:d}=new URL(l),h=na(d);return this.Jo(e,l,u,r,h).then(f=>(ne(Yh,`Received RPC '${e}' ${o}: `,f),f),f=>{throw Ho(Yh,`RPC '${e}' ${o} failed with error: `,f,"url: ",l,"request:",r),f})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+sa}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=eA[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nA{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rt="WebChannelConnection";class rA extends tA{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=Lp();return new Promise((l,u)=>{const d=new eb;d.setWithCredentials(!0),d.listenOnce(tb.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case cu.NO_ERROR:const f=d.getResponseJson();ne(Rt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),l(f);break;case cu.TIMEOUT:ne(Rt,`RPC '${e}' ${o} timed out`),u(new se(Y.DEADLINE_EXCEEDED,"Request time out"));break;case cu.HTTP_ERROR:const m=d.getStatus();if(ne(Rt,`RPC '${e}' ${o} failed with status:`,m,"response text:",d.getResponseText()),m>0){let b=d.getResponseJson();Array.isArray(b)&&(b=b[0]);const E=b==null?void 0:b.error;if(E&&E.status&&E.message){const P=function(_){const g=_.toLowerCase().replace(/_/g,"-");return Object.values(Y).indexOf(g)>=0?g:Y.UNKNOWN}(E.status);u(new se(P,E.message))}else u(new se(Y.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new se(Y.UNAVAILABLE,"Connection failed."));break;default:le(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{ne(Rt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);ne(Rt,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",h,r,15)})}T_(e,n,r){const s=Lp(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=sb(),l=rb(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.jo(u.initMessageHeaders,n,r),u.encodeInitMessageHeaders=!0;const h=i.join("");ne(Rt,`Creating RPC '${e}' stream ${s}: ${h}`,u);const f=o.createWebChannel(h,u);this.I_(f);let m=!1,b=!1;const E=new nA({Yo:j=>{b?ne(Rt,`Not sending because RPC '${e}' stream ${s} is closed:`,j):(m||(ne(Rt,`Opening RPC '${e}' stream ${s} transport.`),f.open(),m=!0),ne(Rt,`RPC '${e}' stream ${s} sending:`,j),f.send(j))},Zo:()=>f.close()}),P=(j,_,g)=>{j.listen(_,w=>{try{g(w)}catch(I){setTimeout(()=>{throw I},0)}})};return P(f,Oa.EventType.OPEN,()=>{b||(ne(Rt,`RPC '${e}' stream ${s} transport opened.`),E.o_())}),P(f,Oa.EventType.CLOSE,()=>{b||(b=!0,ne(Rt,`RPC '${e}' stream ${s} transport closed`),E.a_(),this.E_(f))}),P(f,Oa.EventType.ERROR,j=>{b||(b=!0,Ho(Rt,`RPC '${e}' stream ${s} transport errored. Name:`,j.name,"Message:",j.message),E.a_(new se(Y.UNAVAILABLE,"The operation could not be completed")))}),P(f,Oa.EventType.MESSAGE,j=>{var _;if(!b){const g=j.data[0];De(!!g,16349);const w=g,I=(w==null?void 0:w.error)||((_=w[0])==null?void 0:_.error);if(I){ne(Rt,`RPC '${e}' stream ${s} received error:`,I);const O=I.status;let L=function(x){const C=nt[x];if(C!==void 0)return Db(C)}(O),S=I.message;L===void 0&&(L=Y.INTERNAL,S="Unknown error status: "+O+" with message "+I.message),b=!0,E.a_(new se(L,S)),f.close()}else ne(Rt,`RPC '${e}' stream ${s} received:`,g),E.u_(g)}}),P(l,nb.STAT_EVENT,j=>{j.stat===Tp.PROXY?ne(Rt,`RPC '${e}' stream ${s} detected buffering proxy`):j.stat===Tp.NOPROXY&&ne(Rt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{E.__()},0),E}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}function Xh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qd(t){return new cN(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fg{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&ne("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const w0="PersistentStream";class sA{constructor(e,n,r,s,i,o,l,u){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new fg(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===Y.RESOURCE_EXHAUSTED?(zr(n.toString()),zr("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===Y.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new se(Y.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return ne(w0,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(ne(w0,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class iA extends sA{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=fN(this.serializer,e),r=function(i){if(!("targetChange"in i))return he.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?he.min():o.readTime?Mr(o.readTime):he.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=u0(this.serializer),n.addTarget=function(i,o){let l;const u=o.target;if(l=Ap(u)?{documents:mN(i,u)}:{query:gN(i,u).ft},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=Fb(i,o.resumeToken);const d=jp(i,o.expectedCount);d!==null&&(l.expectedCount=d)}else if(o.snapshotVersion.compareTo(he.min())>0){l.readTime=rd(i,o.snapshotVersion.toTimestamp());const d=jp(i,o.expectedCount);d!==null&&(l.expectedCount=d)}return l}(this.serializer,e);const r=vN(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=u0(this.serializer),n.removeTarget=e,this.q_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oA{}class aA extends oA{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new se(Y.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,Rp(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===Y.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new se(Y.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,l])=>this.connection.Ho(e,Rp(n,r),s,o,l,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===Y.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new se(Y.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class lA{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(zr(n),this.aa=!1):ne("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qo="RemoteStore";class cA{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{Jl(this)&&(ne(Qo,"Restarting streams for network reachability change."),await async function(u){const d=be(u);d.Ea.add(4),await Xl(d),d.Ra.set("Unknown"),d.Ea.delete(4),await Yd(d)}(this))})}),this.Ra=new lA(r,s)}}async function Yd(t){if(Jl(t))for(const e of t.da)await e(!0)}async function Xl(t){for(const e of t.da)await e(!1)}function Yb(t,e){const n=be(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),yg(n)?gg(n):oa(n).O_()&&mg(n,e))}function pg(t,e){const n=be(t),r=oa(n);n.Ia.delete(e),r.O_()&&Xb(n,e),n.Ia.size===0&&(r.O_()?r.L_():Jl(n)&&n.Ra.set("Unknown"))}function mg(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(he.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}oa(t).Y_(e)}function Xb(t,e){t.Va.Ue(e),oa(t).Z_(e)}function gg(t){t.Va=new iN({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),oa(t).start(),t.Ra.ua()}function yg(t){return Jl(t)&&!oa(t).x_()&&t.Ia.size>0}function Jl(t){return be(t).Ea.size===0}function Jb(t){t.Va=void 0}async function uA(t){t.Ra.set("Online")}async function dA(t){t.Ia.forEach((e,n)=>{mg(t,e)})}async function hA(t,e){Jb(t),yg(t)?(t.Ra.ha(e),gg(t)):t.Ra.set("Unknown")}async function fA(t,e,n){if(t.Ra.set("Online"),e instanceof Vb&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const l of i.targetIds)s.Ia.has(l)&&(await s.remoteSyncer.rejectListen(l,o),s.Ia.delete(l),s.Va.removeTarget(l))}(t,e)}catch(r){ne(Qo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await x0(t,r)}else if(e instanceof hu?t.Va.Ze(e):e instanceof Ob?t.Va.st(e):t.Va.tt(e),!n.isEqual(he.min()))try{const r=await Qb(t.localStore);n.compareTo(r)>=0&&await function(i,o){const l=i.Va.Tt(o);return l.targetChanges.forEach((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const h=i.Ia.get(d);h&&i.Ia.set(d,h.withResumeToken(u.resumeToken,o))}}),l.targetMismatches.forEach((u,d)=>{const h=i.Ia.get(u);if(!h)return;i.Ia.set(u,h.withResumeToken(kt.EMPTY_BYTE_STRING,h.snapshotVersion)),Xb(i,u);const f=new vs(h.target,u,d,h.sequenceNumber);mg(i,f)}),i.remoteSyncer.applyRemoteEvent(l)}(t,n)}catch(r){ne(Qo,"Failed to raise snapshot:",r),await x0(t,r)}}async function x0(t,e,n){if(!ia(e))throw e;t.Ea.add(1),await Xl(t),t.Ra.set("Offline"),n||(n=()=>Qb(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{ne(Qo,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await Yd(t)})}async function b0(t,e){const n=be(t);n.asyncQueue.verifyOperationInProgress(),ne(Qo,"RemoteStore received new credentials");const r=Jl(n);n.Ea.add(3),await Xl(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await Yd(n)}async function pA(t,e){const n=be(t);e?(n.Ea.delete(2),await Yd(n)):e||(n.Ea.add(2),await Xl(n),n.Ra.set("Unknown"))}function oa(t){return t.ma||(t.ma=function(n,r,s){const i=be(n);return i.sa(),new iA(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:uA.bind(null,t),t_:dA.bind(null,t),r_:hA.bind(null,t),H_:fA.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),yg(t)?gg(t):t.Ra.set("Unknown")):(await t.ma.stop(),Jb(t))})),t.ma}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vg{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new vi,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,l=new vg(e,n,o,s,i);return l.start(r),l}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new se(Y.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Zb(t,e){if(zr("AsyncQueue",`${e}: ${t}`),ia(t))return new se(Y.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Co{static emptySet(e){return new Co(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ce.comparator(n.key,r.key):(n,r)=>ce.comparator(n.key,r.key),this.keyedMap=Va(),this.sortedSet=new et(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof Co)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new Co;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _0{constructor(){this.ga=new et(ce.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):le(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class Yo{constructor(e,n,r,s,i,o,l,u,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(l=>{o.push({type:0,doc:l})}),new Yo(e,n,Co.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Hd(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mA{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class gA{constructor(){this.queries=E0(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=be(n),i=s.queries;s.queries=E0(),i.forEach((o,l)=>{for(const u of l.Sa)u.onError(r)})})(this,new se(Y.ABORTED,"Firestore shutting down"))}}function E0(){return new ji(t=>Tb(t),Hd)}async function yA(t,e){const n=be(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new mA,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const l=Zb(o,`Initialization of query '${eo(e.query)}' failed`);return void e.onError(l)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&wg(n)}async function vA(t,e){const n=be(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function wA(t,e){const n=be(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const l of o.Sa)l.Fa(s)&&(r=!0);o.wa=s}}r&&wg(n)}function xA(t,e,n){const r=be(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function wg(t){t.Ca.forEach(e=>{e.next()})}var Dp,S0;(S0=Dp||(Dp={})).Ma="default",S0.Cache="cache";class bA{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Yo(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=Yo.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Dp.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class e_{constructor(e){this.key=e}}class t_{constructor(e){this.key=e}}class _A{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ie(),this.mutatedKeys=Ie(),this.eu=Ib(e),this.tu=new Co(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new _0,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,l=!1;const u=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const m=s.get(h),b=qd(this.query,f)?f:null,E=!!m&&this.mutatedKeys.has(m.key),P=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations);let j=!1;m&&b?m.data.isEqual(b.data)?E!==P&&(r.track({type:3,doc:b}),j=!0):this.su(m,b)||(r.track({type:2,doc:b}),j=!0,(u&&this.eu(b,u)>0||d&&this.eu(b,d)<0)&&(l=!0)):!m&&b?(r.track({type:0,doc:b}),j=!0):m&&!b&&(r.track({type:1,doc:m}),j=!0,(u||d)&&(l=!0)),j&&(b?(o=o.add(b),i=P?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{tu:o,iu:r,Cs:l,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((h,f)=>function(b,E){const P=j=>{switch(j){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return le(20277,{Rt:j})}};return P(b)-P(E)}(h.type,f.type)||this.eu(h.doc,f.doc)),this.ou(r),s=s??!1;const l=n&&!s?this._u():[],u=this.Xa.size===0&&this.current&&!s?1:0,d=u!==this.Za;return this.Za=u,o.length!==0||d?{snapshot:new Yo(this.query,e.tu,i,o,e.mutatedKeys,u===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:l}:{au:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new _0,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Ie(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new t_(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new e_(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=Ie();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return Yo.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const xg="SyncEngine";class EA{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class SA{constructor(e){this.key=e,this.hu=!1}}class TA{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new ji(l=>Tb(l),Hd),this.Iu=new Map,this.Eu=new Set,this.du=new et(ce.comparator),this.Au=new Map,this.Ru=new cg,this.Vu={},this.mu=new Map,this.fu=Ko.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function IA(t,e,n=!0){const r=o_(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await n_(r,e,n,!0),s}async function kA(t,e){const n=o_(t);await n_(n,e,!0,!1)}async function n_(t,e,n,r){const s=await YN(t.localStore,hr(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let l;return r&&(l=await CA(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&Yb(t.remoteStore,s),l}async function CA(t,e,n,r,s){t.pu=(f,m,b)=>async function(P,j,_,g){let w=j.view.ru(_);w.Cs&&(w=await m0(P.localStore,j.query,!1).then(({documents:S})=>j.view.ru(S,w)));const I=g&&g.targetChanges.get(j.targetId),O=g&&g.targetMismatches.get(j.targetId)!=null,L=j.view.applyChanges(w,P.isPrimaryClient,I,O);return I0(P,j.targetId,L.au),L.snapshot}(t,f,m,b);const i=await m0(t.localStore,e,!0),o=new _A(e,i.Qs),l=o.ru(i.documents),u=Yl.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(l,t.isPrimaryClient,u);I0(t,n,d.au);const h=new EA(e,n,o);return t.Tu.set(e,h),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function NA(t,e,n){const r=be(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!Hd(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Mp(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&pg(r.remoteStore,s.targetId),Op(r,s.targetId)}).catch(zd)):(Op(r,s.targetId),await Mp(r.localStore,s.targetId,!0))}async function AA(t,e){const n=be(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),pg(n.remoteStore,r.targetId))}async function r_(t,e){const n=be(t);try{const r=await KN(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(De(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?De(o.hu,14607):s.removedDocuments.size>0&&(De(o.hu,42227),o.hu=!1))}),await i_(n,r,e)}catch(r){await zd(r)}}function T0(t,e,n){const r=be(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const l=o.view.va(e);l.snapshot&&s.push(l.snapshot)}),function(o,l){const u=be(o);u.onlineState=l;let d=!1;u.queries.forEach((h,f)=>{for(const m of f.Sa)m.va(l)&&(d=!0)}),d&&wg(u)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function PA(t,e,n){const r=be(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new et(ce.comparator);o=o.insert(i,vt.newNoDocument(i,he.min()));const l=Ie().add(i),u=new Kd(he.min(),new Map,new et(Ee),o,l);await r_(r,u),r.du=r.du.remove(i),r.Au.delete(e),bg(r)}else await Mp(r.localStore,e,!1).then(()=>Op(r,e,n)).catch(zd)}function Op(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||s_(t,r)})}function s_(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(pg(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),bg(t))}function I0(t,e,n){for(const r of n)r instanceof e_?(t.Ru.addReference(r.key,e),jA(t,r)):r instanceof t_?(ne(xg,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||s_(t,r.key)):le(19791,{wu:r})}function jA(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(ne(xg,"New document in limbo: "+n),t.Eu.add(r),bg(t))}function bg(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new ce(Le.fromString(e)),r=t.fu.next();t.Au.set(r,new SA(n)),t.du=t.du.insert(n,r),Yb(t.remoteStore,new vs(hr(sg(n.path)),r,"TargetPurposeLimboResolution",Ud.ce))}}async function i_(t,e,n){const r=be(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((l,u)=>{o.push(r.pu(u,e,n).then(d=>{var h;if((d||n)&&r.isPrimaryClient){const f=d?!d.fromCache:(h=n==null?void 0:n.targetChanges.get(u.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(u.targetId,f?"current":"not-current")}if(d){s.push(d);const f=dg.As(u.targetId,d);i.push(f)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(u,d){const h=be(u);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>Q.forEach(d,m=>Q.forEach(m.Es,b=>h.persistence.referenceDelegate.addReference(f,m.targetId,b)).next(()=>Q.forEach(m.ds,b=>h.persistence.referenceDelegate.removeReference(f,m.targetId,b)))))}catch(f){if(!ia(f))throw f;ne(hg,"Failed to update sequence numbers: "+f)}for(const f of d){const m=f.targetId;if(!f.fromCache){const b=h.Ms.get(m),E=b.snapshotVersion,P=b.withLastLimboFreeSnapshotVersion(E);h.Ms=h.Ms.insert(m,P)}}}(r.localStore,i))}async function RA(t,e){const n=be(t);if(!n.currentUser.isEqual(e)){ne(xg,"User change. New user:",e.toKey());const r=await Kb(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(l=>{l.forEach(u=>{u.reject(new se(Y.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await i_(n,r.Ls)}}function MA(t,e){const n=be(t),r=n.Au.get(e);if(r&&r.hu)return Ie().add(r.key);{let s=Ie();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const l=n.Tu.get(o);s=s.unionWith(l.view.nu)}return s}}function o_(t){const e=be(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=r_.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=MA.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=PA.bind(null,e),e.Pu.H_=wA.bind(null,e.eventManager),e.Pu.yu=xA.bind(null,e.eventManager),e}class od{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Qd(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return GN(this.persistence,new HN,e.initialUser,this.serializer)}Cu(e){return new Gb(ug.mi,this.serializer)}Du(e){return new JN}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}od.provider={build:()=>new od};class LA extends od{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){De(this.persistence.referenceDelegate instanceof id,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new NN(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?Xt.withCacheSize(this.cacheSizeBytes):Xt.DEFAULT;return new Gb(r=>id.mi(r,n),this.serializer)}}class Vp{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>T0(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=RA.bind(null,this.syncEngine),await pA(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new gA}()}createDatastore(e){const n=Qd(e.databaseInfo.databaseId),r=function(i){return new rA(i)}(e.databaseInfo);return function(i,o,l,u){return new aA(i,o,l,u)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,l){return new cA(r,s,i,o,l)}(this.localStore,this.datastore,e.asyncQueue,n=>T0(this.syncEngine,n,0),function(){return v0.v()?new v0:new ZN}())}createSyncEngine(e,n){return function(s,i,o,l,u,d,h){const f=new TA(s,i,o,l,u,d);return h&&(f.gu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=be(s);ne(Qo,"RemoteStore shutting down."),i.Ea.add(5),await Xl(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}Vp.provider={build:()=>new Vp};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DA{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):zr("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OA{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new se(Y.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const n=await async function(s,i){const o=be(s),l={documents:i.map(f=>sd(o.serializer,f))},u=await o.Ho("BatchGetDocuments",o.serializer.databaseId,Le.emptyPath(),l,i.length),d=new Map;u.forEach(f=>{const m=hN(o.serializer,f);d.set(m.key.toString(),m)});const h=[];return i.forEach(f=>{const m=d.get(f.toString());De(!!m,55234,{key:f}),h.push(m)}),h}(this.datastore,e);return n.forEach(r=>this.recordVersion(r)),n}set(e,n){this.write(n.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,n){try{this.write(n.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new og(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(n=>{e.delete(n.key.toString())}),e.forEach((n,r)=>{const s=ce.fromPath(r);this.mutations.push(new Lb(s,this.precondition(s)))}),await async function(r,s){const i=be(r),o={writes:s.map(l=>pN(i.serializer,l))};await i.Go("Commit",i.serializer.databaseId,Le.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let n;if(e.isFoundDocument())n=e.version;else{if(!e.isNoDocument())throw le(50498,{Gu:e.constructor.name});n=he.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!n.isEqual(r))throw new se(Y.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),n)}precondition(e){const n=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&n?n.isEqual(he.min())?Cn.exists(!1):Cn.updateTime(n):Cn.none()}preconditionForUpdate(e){const n=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&n){if(n.isEqual(he.min()))throw new se(Y.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return Cn.updateTime(n)}return Cn.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VA{constructor(e,n,r,s,i){this.asyncQueue=e,this.datastore=n,this.options=r,this.updateFunction=s,this.deferred=i,this.zu=r.maxAttempts,this.M_=new fg(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new OA(this.datastore),n=this.Hu(e);n&&n.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.Yu(s)}))}).catch(r=>{this.Yu(r)})})}Hu(e){try{const n=this.updateFunction(e);return!Kl(n)&&n.catch&&n.then?n:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(n){return this.deferred.reject(n),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if((e==null?void 0:e.name)==="FirebaseError"){const n=e.code;return n==="aborted"||n==="failed-precondition"||n==="already-exists"||!nN(n)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $s="FirestoreClient";class FA{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=Mt.UNAUTHENTICATED,this.clientId=Jm.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{ne($s,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(ne($s,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new vi;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Zb(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Jh(t,e){t.asyncQueue.verifyOperationInProgress(),ne($s,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await Kb(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function k0(t,e){t.asyncQueue.verifyOperationInProgress();const n=await zA(t);ne($s,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>b0(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>b0(e.remoteStore,s)),t._onlineComponents=e}async function zA(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){ne($s,"Using user provided OfflineComponentProvider");try{await Jh(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===Y.FAILED_PRECONDITION||s.code===Y.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;Ho("Error using user provided cache. Falling back to memory cache: "+n),await Jh(t,new od)}}else ne($s,"Using default OfflineComponentProvider"),await Jh(t,new LA(void 0));return t._offlineComponents}async function a_(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(ne($s,"Using user provided OnlineComponentProvider"),await k0(t,t._uninitializedComponentsProvider._online)):(ne($s,"Using default OnlineComponentProvider"),await k0(t,new Vp))),t._onlineComponents}function UA(t){return a_(t).then(e=>e.datastore)}async function C0(t){const e=await a_(t),n=e.eventManager;return n.onListen=IA.bind(null,e.syncEngine),n.onUnlisten=NA.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=kA.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=AA.bind(null,e.syncEngine),n}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function l_(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const N0=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const c_="firestore.googleapis.com",A0=!0;class P0{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new se(Y.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=c_,this.ssl=A0}else this.host=e.host,this.ssl=e.ssl??A0;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Wb;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<kN)throw new se(Y.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}hC("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=l_(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new se(Y.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new se(Y.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new se(Y.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Xd{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new P0({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new se(Y.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new se(Y.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new P0(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new nC;switch(r.type){case"firstParty":return new oC(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new se(Y.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=N0.get(n);r&&(ne("ComponentProvider","Removing Datastore"),N0.delete(n),r.terminate())}(this),Promise.resolve()}}function BA(t,e,n,r={}){var d;t=Za(t,Xd);const s=na(e),i=t._getSettings(),o={...i,emulatorOptions:t._getEmulatorOptions()},l=`${e}:${n}`;s&&(Wx(`https://${l}`),Gx("Firestore",!0)),i.host!==c_&&i.host!==l&&Ho("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const u={...i,host:l,ssl:s,emulatorOptions:r};if(!Si(u,o)&&(t._setSettings(u),r.mockUserToken)){let h,f;if(typeof r.mockUserToken=="string")h=r.mockUserToken,f=Mt.MOCK_USER;else{h=CI(r.mockUserToken,(d=t._app)==null?void 0:d.options.projectId);const m=r.mockUserToken.sub||r.mockUserToken.user_id;if(!m)throw new se(Y.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");f=new Mt(m)}t._authCredentials=new rC(new ob(h,f))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jd{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Jd(this.firestore,e,this._query)}}class ht{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new js(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ht(this.firestore,e,this._key)}toJSON(){return{type:ht._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Gl(n,ht._jsonSchema))return new ht(e,r||null,new ce(Le.fromString(n.referencePath)))}}ht._jsonSchemaVersion="firestore/documentReference/1.0",ht._jsonSchema={type:st("string",ht._jsonSchemaVersion),referencePath:st("string")};class js extends Jd{constructor(e,n,r){super(e,n,sg(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ht(this.firestore,null,new ce(e))}withConverter(e){return new js(this.firestore,e,this._path)}}function Zd(t,e,...n){if(t=it(t),ab("collection","path",e),t instanceof Xd){const r=Le.fromString(e,...n);return Bv(r),new js(t,null,r)}{if(!(t instanceof ht||t instanceof js))throw new se(Y.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Le.fromString(e,...n));return Bv(r),new js(t.firestore,null,r)}}function Ot(t,e,...n){if(t=it(t),arguments.length===1&&(e=Jm.newId()),ab("doc","path",e),t instanceof Xd){const r=Le.fromString(e,...n);return Uv(r),new ht(t,null,new ce(r))}{if(!(t instanceof ht||t instanceof js))throw new se(Y.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Le.fromString(e,...n));return Uv(r),new ht(t.firestore,t instanceof js?t.converter:null,new ce(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const j0="AsyncQueue";class R0{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new fg(this,"async_queue_retry"),this._c=()=>{const r=Xh();r&&ne(j0,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=Xh();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=Xh();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new vi;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!ia(e))throw e;ne(j0,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,zr("INTERNAL UNHANDLED ERROR: ",M0(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=vg.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&le(47125,{Pc:M0(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function M0(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function L0(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const s=n;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class ad extends Xd{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new R0,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new R0(e),this._firestoreClient=void 0,await e}}}function $A(t,e){const n=typeof t=="object"?t:Ym(),r=typeof t=="string"?t:e||Xu,s=Qm(n,"firestore").getImmediate({identifier:r});if(!s._initialized){const i=II("firestore");i&&BA(s,...i)}return s}function u_(t){if(t._terminated)throw new se(Y.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||HA(t),t._firestoreClient}function HA(t){var r,s,i;const e=t._freezeSettings(),n=function(l,u,d,h){return new SC(l,u,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,l_(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new FA(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(l){const u=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(u),_online:u}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new mn(kt.fromBase64String(e))}catch(n){throw new se(Y.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new mn(kt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:mn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Gl(e,mn._jsonSchema))return mn.fromBase64String(e.bytes)}}mn._jsonSchemaVersion="firestore/bytes/1.0",mn._jsonSchema={type:st("string",mn._jsonSchemaVersion),bytes:st("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eh{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new se(Y.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Dt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _g{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fr{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new se(Y.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new se(Y.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ee(this._lat,e._lat)||Ee(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:fr._jsonSchemaVersion}}static fromJSON(e){if(Gl(e,fr._jsonSchema))return new fr(e.latitude,e.longitude)}}fr._jsonSchemaVersion="firestore/geoPoint/1.0",fr._jsonSchema={type:st("string",fr._jsonSchemaVersion),latitude:st("number"),longitude:st("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pr{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:pr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Gl(e,pr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new pr(e.vectorValues);throw new se(Y.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}pr._jsonSchemaVersion="firestore/vectorValue/1.0",pr._jsonSchema={type:st("string",pr._jsonSchemaVersion),vectorValues:st("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qA=/^__.*__$/;class WA{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new Ri(e,this.data,this.fieldMask,n,this.fieldTransforms):new Ql(e,this.data,n,this.fieldTransforms)}}class d_{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new Ri(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function h_(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw le(40011,{Ac:t})}}class Eg{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new Eg({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return ld(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(h_(this.Ac)&&qA.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class GA{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||Qd(e)}Cc(e,n,r,s=!1){return new Eg({Ac:e,methodName:n,Dc:r,path:Dt.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function KA(t){const e=t._freezeSettings(),n=Qd(t._databaseId);return new GA(t._databaseId,!!e.ignoreUndefinedProperties,n)}function QA(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);Sg("Data must be an object, but it was:",o,r);const l=f_(r,o);let u,d;if(i.merge)u=new An(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const m=Fp(e,f,n);if(!o.contains(m))throw new se(Y.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);m_(h,m)||h.push(m)}u=new An(h),d=o.fieldTransforms.filter(f=>u.covers(f.field))}else u=null,d=o.fieldTransforms;return new WA(new en(l),u,d)}class th extends _g{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof th}}function YA(t,e,n,r){const s=t.Cc(1,e,n);Sg("Data must be an object, but it was:",s,r);const i=[],o=en.empty();Pi(r,(u,d)=>{const h=Tg(e,u,n);d=it(d);const f=s.yc(h);if(d instanceof th)i.push(h);else{const m=nh(d,f);m!=null&&(i.push(h),o.set(h,m))}});const l=new An(i);return new d_(o,l,s.fieldTransforms)}function XA(t,e,n,r,s,i){const o=t.Cc(1,e,n),l=[Fp(e,r,n)],u=[s];if(i.length%2!=0)throw new se(Y.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)l.push(Fp(e,i[m])),u.push(i[m+1]);const d=[],h=en.empty();for(let m=l.length-1;m>=0;--m)if(!m_(d,l[m])){const b=l[m];let E=u[m];E=it(E);const P=o.yc(b);if(E instanceof th)d.push(b);else{const j=nh(E,P);j!=null&&(d.push(b),h.set(b,j))}}const f=new An(d);return new d_(h,f,o.fieldTransforms)}function nh(t,e){if(p_(t=it(t)))return Sg("Unsupported field value:",e,t),f_(t,e);if(t instanceof _g)return function(r,s){if(!h_(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const l of r){let u=nh(l,s.wc(o));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=it(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return GC(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=$e.fromDate(r);return{timestampValue:rd(s.serializer,i)}}if(r instanceof $e){const i=new $e(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:rd(s.serializer,i)}}if(r instanceof fr)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof mn)return{bytesValue:Fb(s.serializer,r._byteString)};if(r instanceof ht){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:lg(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof pr)return function(o,l){return{mapValue:{fields:{[gb]:{stringValue:vb},[Ju]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw l.Sc("VectorValues must only contain numeric values.");return ig(l.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${Zm(r)}`)}(t,e)}function f_(t,e){const n={};return ub(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Pi(t,(r,s)=>{const i=nh(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function p_(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof $e||t instanceof fr||t instanceof mn||t instanceof ht||t instanceof _g||t instanceof pr)}function Sg(t,e,n){if(!p_(n)||!lb(n)){const r=Zm(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function Fp(t,e,n){if((e=it(e))instanceof eh)return e._internalPath;if(typeof e=="string")return Tg(t,e);throw ld("Field path arguments must be of type string or ",t,!1,void 0,n)}const JA=new RegExp("[~\\*/\\[\\]]");function Tg(t,e,n){if(e.search(JA)>=0)throw ld(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new eh(...e.split("."))._internalPath}catch{throw ld(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function ld(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let l=`Function ${e}() called with invalid data`;n&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${r}`),o&&(u+=` in document ${s}`),u+=")"),new se(Y.INVALID_ARGUMENT,l+t+u)}function m_(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cd{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ht(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new ZA(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(g_("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class ZA extends cd{data(){return super.data()}}function g_(t,e){return typeof e=="string"?Tg(t,e):e instanceof eh?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eP(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new se(Y.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class y_{convertValue(e,n="none"){switch(Us(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Je(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(zs(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw le(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Pi(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[Ju].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>Je(o.doubleValue));return new pr(n)}convertGeoPoint(e){return new fr(Je(e.latitude),Je(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=Bd(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(Nl(e));default:return null}}convertTimestamp(e){const n=Fs(e);return new $e(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Le.fromString(e);De(qb(r),9688,{name:e});const s=new Al(r.get(1),r.get(3)),i=new ce(r.popFirst(5));return s.isEqual(n)||zr(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tP(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class nP extends y_{constructor(e){super(),this.firestore=e}convertBytes(e){return new mn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new ht(this.firestore,null,n)}}class vo{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Rs extends cd{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new fu(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(g_("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new se(Y.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=Rs._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}Rs._jsonSchemaVersion="firestore/documentSnapshot/1.0",Rs._jsonSchema={type:st("string",Rs._jsonSchemaVersion),bundleSource:st("string","DocumentSnapshot"),bundleName:st("string"),bundle:st("string")};class fu extends Rs{data(e={}){return super.data(e)}}class No{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new vo(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new fu(this._firestore,this._userDataWriter,r.key,r,new vo(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new se(Y.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(l=>{const u=new fu(s._firestore,s._userDataWriter,l.doc.key,l.doc,new vo(s._snapshot.mutatedKeys.has(l.doc.key),s._snapshot.fromCache),s.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(l=>i||l.type!==3).map(l=>{const u=new fu(s._firestore,s._userDataWriter,l.doc.key,l.doc,new vo(s._snapshot.mutatedKeys.has(l.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,h=-1;return l.type!==0&&(d=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),h=o.indexOf(l.doc.key)),{type:rP(l.type),doc:u,oldIndex:d,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new se(Y.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=No._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Jm.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function rP(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return le(61501,{type:t})}}No._jsonSchemaVersion="firestore/querySnapshot/1.0",No._jsonSchema={type:st("string",No._jsonSchemaVersion),bundleSource:st("string","QuerySnapshot"),bundleName:st("string"),bundle:st("string")};class Ig extends y_{constructor(e){super(),this.firestore=e}convertBytes(e){return new mn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new ht(this.firestore,null,n)}}function Ms(t,...e){var u,d,h;t=it(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||L0(e[r])||(n=e[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(L0(e[r])){const f=e[r];e[r]=(u=f.next)==null?void 0:u.bind(f),e[r+1]=(d=f.error)==null?void 0:d.bind(f),e[r+2]=(h=f.complete)==null?void 0:h.bind(f)}let i,o,l;if(t instanceof ht)o=Za(t.firestore,ad),l=sg(t._key.path),i={next:f=>{e[r]&&e[r](sP(o,t,f))},error:e[r+1],complete:e[r+2]};else{const f=Za(t,Jd);o=Za(f.firestore,ad),l=f._query;const m=new Ig(o);i={next:b=>{e[r]&&e[r](new No(o,m,f,b))},error:e[r+1],complete:e[r+2]},eP(t._query)}return function(m,b,E,P){const j=new DA(P),_=new bA(b,j,E);return m.asyncQueue.enqueueAndForget(async()=>yA(await C0(m),_)),()=>{j.Nu(),m.asyncQueue.enqueueAndForget(async()=>vA(await C0(m),_))}}(u_(o),l,s,i)}function sP(t,e,n){const r=n.docs.get(e._key),s=new Ig(t);return new Rs(t,s,e._key,r,new vo(n.hasPendingWrites,n.fromCache),e.converter)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iP={maxAttempts:5};function za(t,e){if((t=it(t)).firestore!==e)throw new se(Y.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oP{constructor(e,n){this._firestore=e,this._transaction=n,this._dataReader=KA(e)}get(e){const n=za(e,this._firestore),r=new nP(this._firestore);return this._transaction.lookup([n._key]).then(s=>{if(!s||s.length!==1)return le(24041);const i=s[0];if(i.isFoundDocument())return new cd(this._firestore,r,i.key,i,n.converter);if(i.isNoDocument())return new cd(this._firestore,r,n._key,null,n.converter);throw le(18433,{doc:i})})}set(e,n,r){const s=za(e,this._firestore),i=tP(s.converter,n,r),o=QA(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,n,r,...s){const i=za(e,this._firestore);let o;return o=typeof(n=it(n))=="string"||n instanceof eh?XA(this._dataReader,"Transaction.update",i._key,n,r,s):YA(this._dataReader,"Transaction.update",i._key,n),this._transaction.update(i._key,o),this}delete(e){const n=za(e,this._firestore);return this._transaction.delete(n._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aP extends oP{constructor(e,n){super(e,n),this._firestore=e}get(e){const n=za(e,this._firestore),r=new Ig(this._firestore);return super.get(e).then(s=>new Rs(this._firestore,r,n._key,s._document,new vo(!1,!1),n.converter))}}function qt(t,e,n){t=Za(t,ad);const r={...iP,...n};return function(i){if(i.maxAttempts<1)throw new se(Y.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(i,o,l){const u=new vi;return i.asyncQueue.enqueueAndForget(async()=>{const d=await UA(i);new VA(i.asyncQueue,d,l,o,u).ju()}),u.promise}(u_(t),s=>e(new aP(t,s)),r)}(function(e,n=!0){(function(s){sa=s})(ra),$o(new Ti("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),l=new ad(new sC(r.getProvider("auth-internal")),new aC(o,r.getProvider("app-check-internal")),function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new se(Y.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Al(d.options.projectId,h)}(o,s),o);return i={useFetchStreams:n,...i},l._setSettings(i),l},"PUBLIC").setMultipleInstances(!0)),As(Ov,Vv,e),As(Ov,Vv,"esm2020")})();var lP="firebase",cP="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */As(lP,cP,"app");function v_(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const uP=v_,w_=new ql("auth","Firebase",v_());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ud=new Gm("@firebase/auth");function dP(t,...e){ud.logLevel<=xe.WARN&&ud.warn(`Auth (${ra}): ${t}`,...e)}function pu(t,...e){ud.logLevel<=xe.ERROR&&ud.error(`Auth (${ra}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qn(t,...e){throw kg(t,...e)}function mr(t,...e){return kg(t,...e)}function x_(t,e,n){const r={...uP(),[e]:n};return new ql("auth","Firebase",r).create(e,{appName:t.name})}function Ls(t){return x_(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function kg(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return w_.create(t,...e)}function de(t,e,...n){if(!t)throw kg(e,...n)}function Pr(t){const e="INTERNAL ASSERTION FAILED: "+t;throw pu(e),new Error(e)}function Ur(t,e){t||Pr(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zp(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function hP(){return D0()==="http:"||D0()==="https:"}function D0(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fP(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(hP()||MI()||"connection"in navigator)?navigator.onLine:!0}function pP(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zl{constructor(e,n){this.shortDelay=e,this.longDelay=n,Ur(n>e,"Short delay should be less than long delay!"),this.isMobile=PI()||LI()}get(){return fP()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cg(t,e){Ur(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b_{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Pr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Pr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Pr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mP={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gP=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],yP=new Zl(3e4,6e4);function Mi(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Gs(t,e,n,r,s={}){return __(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const l=Wl({key:t.config.apiKey,...o}).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:u,...i};return RI()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&na(t.emulatorConfig.host)&&(d.credentials="include"),b_.fetch()(await E_(t,t.config.apiHost,n,l),d)})}async function __(t,e,n){t._canInitEmulator=!1;const r={...mP,...e};try{const s=new wP(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Hc(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const l=i.ok?o.errorMessage:o.error.message,[u,d]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Hc(t,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw Hc(t,"email-already-in-use",o);if(u==="USER_DISABLED")throw Hc(t,"user-disabled",o);const h=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw x_(t,h,d);Qn(t,h)}}catch(s){if(s instanceof $r)throw s;Qn(t,"network-request-failed",{message:String(s)})}}async function rh(t,e,n,r,s={}){const i=await Gs(t,e,n,r,s);return"mfaPendingCredential"in i&&Qn(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function E_(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?Cg(t.config,s):`${t.config.apiScheme}://${s}`;return gP.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function vP(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class wP{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(mr(this.auth,"network-request-failed")),yP.get())})}}function Hc(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=mr(t,e,r);return s.customData._tokenResponse=n,s}function O0(t){return t!==void 0&&t.enterprise!==void 0}class xP{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return vP(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function bP(t,e){return Gs(t,"GET","/v2/recaptchaConfig",Mi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _P(t,e){return Gs(t,"POST","/v1/accounts:delete",e)}async function dd(t,e){return Gs(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function il(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function EP(t,e=!1){const n=it(t),r=await n.getIdToken(e),s=Ng(r);de(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:il(Zh(s.auth_time)),issuedAtTime:il(Zh(s.iat)),expirationTime:il(Zh(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Zh(t){return Number(t)*1e3}function Ng(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return pu("JWT malformed, contained fewer than 3 sections"),null;try{const s=Bx(n);return s?JSON.parse(s):(pu("Failed to decode base64 JWT payload"),null)}catch(s){return pu("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function V0(t){const e=Ng(t);return de(e,"internal-error"),de(typeof e.exp<"u","internal-error"),de(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ml(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof $r&&SP(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function SP({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class TP{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Up{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=il(this.lastLoginAt),this.creationTime=il(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hd(t){var f;const e=t.auth,n=await t.getIdToken(),r=await Ml(t,dd(e,{idToken:n}));de(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(f=s.providerUserInfo)!=null&&f.length?S_(s.providerUserInfo):[],o=kP(t.providerData,i),l=t.isAnonymous,u=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=l?u:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new Up(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function IP(t){const e=it(t);await hd(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function kP(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function S_(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function CP(t,e){const n=await __(t,{},async()=>{const r=Wl({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await E_(t,s,"/v1/token",`key=${i}`),l=await t._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:l,body:r};return t.emulatorConfig&&na(t.emulatorConfig.host)&&(u.credentials="include"),b_.fetch()(o,u)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function NP(t,e){return Gs(t,"POST","/v2/accounts:revokeToken",Mi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ao{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){de(e.idToken,"internal-error"),de(typeof e.idToken<"u","internal-error"),de(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):V0(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){de(e.length!==0,"internal-error");const n=V0(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(de(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await CP(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new Ao;return r&&(de(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(de(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(de(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ao,this.toJSON())}_performRefresh(){return Pr("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function es(t,e){de(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Hn{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new TP(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Up(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await Ml(this,this.stsTokenManager.getToken(this.auth,e));return de(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return EP(this,e)}reload(){return IP(this)}_assign(e){this!==e&&(de(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Hn({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){de(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await hd(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Bn(this.auth.app))return Promise.reject(Ls(this.auth));const e=await this.getIdToken();return await Ml(this,_P(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,l=n.tenantId??void 0,u=n._redirectEventId??void 0,d=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:b,providerData:E,stsTokenManager:P}=n;de(f&&P,e,"internal-error");const j=Ao.fromJSON(this.name,P);de(typeof f=="string",e,"internal-error"),es(r,e.name),es(s,e.name),de(typeof m=="boolean",e,"internal-error"),de(typeof b=="boolean",e,"internal-error"),es(i,e.name),es(o,e.name),es(l,e.name),es(u,e.name),es(d,e.name),es(h,e.name);const _=new Hn({uid:f,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:b,photoURL:o,phoneNumber:i,tenantId:l,stsTokenManager:j,createdAt:d,lastLoginAt:h});return E&&Array.isArray(E)&&(_.providerData=E.map(g=>({...g}))),u&&(_._redirectEventId=u),_}static async _fromIdTokenResponse(e,n,r=!1){const s=new Ao;s.updateFromServerResponse(n);const i=new Hn({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await hd(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];de(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?S_(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),l=new Ao;l.updateFromIdToken(r);const u=new Hn({uid:s.localId,auth:e,stsTokenManager:l,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Up(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(u,d),u}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const F0=new Map;function jr(t){Ur(t instanceof Function,"Expected a class definition");let e=F0.get(t);return e?(Ur(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,F0.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}T_.type="NONE";const z0=T_;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mu(t,e,n){return`firebase:${t}:${e}:${n}`}class Po{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=mu(this.userKey,s.apiKey,i),this.fullPersistenceKey=mu("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await dd(this.auth,{idToken:e}).catch(()=>{});return n?Hn._fromGetAccountInfoResponse(this.auth,n,e):null}return Hn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Po(jr(z0),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||jr(z0);const o=mu(r,e.config.apiKey,e.name);let l=null;for(const d of n)try{const h=await d._get(o);if(h){let f;if(typeof h=="string"){const m=await dd(e,{idToken:h}).catch(()=>{});if(!m)break;f=await Hn._fromGetAccountInfoResponse(e,m,h)}else f=Hn._fromJSON(e,h);d!==i&&(l=f),i=d;break}}catch{}const u=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new Po(i,e,r):(i=u[0],l&&await i._set(o,l.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Po(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U0(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(N_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(I_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(P_(e))return"Blackberry";if(j_(e))return"Webos";if(k_(e))return"Safari";if((e.includes("chrome/")||C_(e))&&!e.includes("edge/"))return"Chrome";if(A_(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function I_(t=Ft()){return/firefox\//i.test(t)}function k_(t=Ft()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function C_(t=Ft()){return/crios\//i.test(t)}function N_(t=Ft()){return/iemobile/i.test(t)}function A_(t=Ft()){return/android/i.test(t)}function P_(t=Ft()){return/blackberry/i.test(t)}function j_(t=Ft()){return/webos/i.test(t)}function Ag(t=Ft()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function AP(t=Ft()){var e;return Ag(t)&&!!((e=window.navigator)!=null&&e.standalone)}function PP(){return DI()&&document.documentMode===10}function R_(t=Ft()){return Ag(t)||A_(t)||j_(t)||P_(t)||/windows phone/i.test(t)||N_(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M_(t,e=[]){let n;switch(t){case"Browser":n=U0(Ft());break;case"Worker":n=`${U0(Ft())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${ra}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jP{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,l)=>{try{const u=e(i);o(u)}catch(u){l(u)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function RP(t,e={}){return Gs(t,"GET","/v2/passwordPolicy",Mi(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MP=6;class LP{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??MP,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DP{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new B0(this),this.idTokenSubscription=new B0(this),this.beforeStateQueue=new jP(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=w_,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=jr(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await Po.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await dd(this,{idToken:e}),r=await Hn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(Bn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,l=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===l)&&(u!=null&&u.user)&&(r=u.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return de(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await hd(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=pP()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Bn(this.app))return Promise.reject(Ls(this));const n=e?it(e):null;return n&&de(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&de(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Bn(this.app)?Promise.reject(Ls(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Bn(this.app)?Promise.reject(Ls(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(jr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await RP(this),n=new LP(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ql("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await NP(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&jr(e)||this._popupRedirectResolver;de(n,this,"argument-error"),this.redirectPersistenceManager=await Po.create(this,[jr(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(de(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const u=e.addObserver(n,r,s);return()=>{o=!0,u()}}else{const u=e.addObserver(n);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return de(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=M_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(Bn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&dP(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function aa(t){return it(t)}class B0{constructor(e){this.auth=e,this.observer=null,this.addObserver=HI(n=>this.observer=n)}get next(){return de(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let sh={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function OP(t){sh=t}function L_(t){return sh.loadJS(t)}function VP(){return sh.recaptchaEnterpriseScript}function FP(){return sh.gapiScript}function zP(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class UP{constructor(){this.enterprise=new BP}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class BP{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const $P="recaptcha-enterprise",D_="NO_RECAPTCHA";class HP{constructor(e){this.type=$P,this.auth=aa(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,l)=>{bP(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new xP(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(u=>{l(u)})})}function s(i,o,l){const u=window.grecaptcha;O0(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(D_)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new UP().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(l=>{if(!n&&O0(window.grecaptcha))s(l,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=VP();u.length!==0&&(u+=l),L_(u).then(()=>{s(l,i,o)}).catch(d=>{o(d)})}}).catch(l=>{o(l)})})}}async function ka(t,e,n,r=!1,s=!1){const i=new HP(t);let o;if(s)o=D_;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const l={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const u=l.phoneEnrollmentInfo.phoneNumber,d=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return r?Object.assign(l,{captchaResp:o}):Object.assign(l,{captchaResponse:o}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function $0(t,e,n,r,s){var i,o;if(s==="EMAIL_PASSWORD_PROVIDER")if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const l=await ka(t,e,n,n==="getOobCode");return r(t,l)}else return r(t,e).catch(async l=>{if(l.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const u=await ka(t,e,n,n==="getOobCode");return r(t,u)}else return Promise.reject(l)});else if(s==="PHONE_PROVIDER")if((o=t._getRecaptchaConfig())!=null&&o.isProviderEnabled("PHONE_PROVIDER")){const l=await ka(t,e,n);return r(t,l).catch(async u=>{var d;if(((d=t._getRecaptchaConfig())==null?void 0:d.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`);const h=await ka(t,e,n,!1,!0);return r(t,h)}return Promise.reject(u)})}else{const l=await ka(t,e,n,!1,!0);return r(t,l)}else return Promise.reject(s+" provider is not supported.")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qP(t,e){const n=Qm(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(Si(i,e??{}))return s;Qn(s,"already-initialized")}return n.initialize({options:e})}function WP(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(jr);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function GP(t,e,n){const r=aa(t);de(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!!(n!=null&&n.disableWarnings),i=O_(e),{host:o,port:l}=KP(e),u=l===null?"":`:${l}`,d={url:`${i}//${o}${u}/`},h=Object.freeze({host:o,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){de(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),de(Si(d,r.config.emulator)&&Si(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,na(o)?(Wx(`${i}//${o}${u}`),Gx("Auth",!0)):s||QP()}function O_(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function KP(t){const e=O_(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:H0(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:H0(o)}}}function H0(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function QP(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pg{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Pr("not implemented")}_getIdTokenResponse(e){return Pr("not implemented")}_linkToIdToken(e,n){return Pr("not implemented")}_getReauthenticationResolver(e){return Pr("not implemented")}}async function YP(t,e){return Gs(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function XP(t,e){return rh(t,"POST","/v1/accounts:signInWithPassword",Mi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JP(t,e){return rh(t,"POST","/v1/accounts:signInWithEmailLink",Mi(t,e))}async function ZP(t,e){return rh(t,"POST","/v1/accounts:signInWithEmailLink",Mi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ll extends Pg{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new Ll(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new Ll(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return $0(e,n,"signInWithPassword",XP,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return JP(e,{email:this._email,oobCode:this._password});default:Qn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return $0(e,r,"signUpPassword",YP,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return ZP(e,{idToken:n,email:this._email,oobCode:this._password});default:Qn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jo(t,e){return rh(t,"POST","/v1/accounts:signInWithIdp",Mi(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ej="http://localhost";class ki extends Pg{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new ki(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Qn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new ki(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return jo(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,jo(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,jo(e,n)}buildRequest(){const e={requestUri:ej,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Wl(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tj(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function nj(t){const e=La(Da(t)).link,n=e?La(Da(e)).deep_link_id:null,r=La(Da(t)).deep_link_id;return(r?La(Da(r)).link:null)||r||n||e||t}class jg{constructor(e){const n=La(Da(e)),r=n.apiKey??null,s=n.oobCode??null,i=tj(n.mode??null);de(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=nj(e);try{return new jg(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class la{constructor(){this.providerId=la.PROVIDER_ID}static credential(e,n){return Ll._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=jg.parseLink(n);return de(r,"argument-error"),Ll._fromEmailAndCode(e,r.code,r.tenantId)}}la.PROVIDER_ID="password";la.EMAIL_PASSWORD_SIGN_IN_METHOD="password";la.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ec extends V_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class us extends ec{constructor(){super("facebook.com")}static credential(e){return ki._fromParams({providerId:us.PROVIDER_ID,signInMethod:us.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return us.credentialFromTaggedObject(e)}static credentialFromError(e){return us.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return us.credential(e.oauthAccessToken)}catch{return null}}}us.FACEBOOK_SIGN_IN_METHOD="facebook.com";us.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ds extends ec{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return ki._fromParams({providerId:ds.PROVIDER_ID,signInMethod:ds.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return ds.credentialFromTaggedObject(e)}static credentialFromError(e){return ds.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return ds.credential(n,r)}catch{return null}}}ds.GOOGLE_SIGN_IN_METHOD="google.com";ds.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hs extends ec{constructor(){super("github.com")}static credential(e){return ki._fromParams({providerId:hs.PROVIDER_ID,signInMethod:hs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return hs.credentialFromTaggedObject(e)}static credentialFromError(e){return hs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return hs.credential(e.oauthAccessToken)}catch{return null}}}hs.GITHUB_SIGN_IN_METHOD="github.com";hs.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fs extends ec{constructor(){super("twitter.com")}static credential(e,n){return ki._fromParams({providerId:fs.PROVIDER_ID,signInMethod:fs.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return fs.credentialFromTaggedObject(e)}static credentialFromError(e){return fs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return fs.credential(n,r)}catch{return null}}}fs.TWITTER_SIGN_IN_METHOD="twitter.com";fs.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xo{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await Hn._fromIdTokenResponse(e,r,s),o=q0(r);return new Xo({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=q0(r);return new Xo({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function q0(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fd extends $r{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,fd.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new fd(e,n,r,s)}}function F_(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?fd._fromErrorAndOperation(t,i,e,r):i})}async function rj(t,e,n=!1){const r=await Ml(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Xo._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sj(t,e,n=!1){const{auth:r}=t;if(Bn(r.app))return Promise.reject(Ls(r));const s="reauthenticate";try{const i=await Ml(t,F_(r,s,e,t),n);de(i.idToken,r,"internal-error");const o=Ng(i.idToken);de(o,r,"internal-error");const{sub:l}=o;return de(t.uid===l,r,"user-mismatch"),Xo._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Qn(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function z_(t,e,n=!1){if(Bn(t.app))return Promise.reject(Ls(t));const r="signIn",s=await F_(t,r,e),i=await Xo._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function ij(t,e){return z_(aa(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oj(t){const e=aa(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function aj(t,e,n){return Bn(t.app)?Promise.reject(Ls(t)):ij(it(t),la.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&oj(t),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lj(t,e){return it(t).setPersistence(e)}function cj(t,e,n,r){return it(t).onIdTokenChanged(e,n,r)}function uj(t,e,n){return it(t).beforeAuthStateChanged(e,n)}function dj(t,e,n,r){return it(t).onAuthStateChanged(e,n,r)}function Ua(t){return it(t).signOut()}const pd="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U_{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(pd,"1"),this.storage.removeItem(pd),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hj=1e3,fj=10;class B_ extends U_{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=R_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);PP()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,fj):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},hj)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}B_.type="LOCAL";const $_=B_;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H_ extends U_{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}H_.type="SESSION";const Rg=H_;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pj(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ih{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new ih(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const l=Array.from(o).map(async d=>d(n.origin,i)),u=await pj(l);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:u})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ih.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mg(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mj{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((l,u)=>{const d=Mg("",20);s.port1.start();const h=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const m=f;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(m.data.response);break;default:clearTimeout(h),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gr(){return window}function gj(t){gr().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function q_(){return typeof gr().WorkerGlobalScope<"u"&&typeof gr().importScripts=="function"}async function yj(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function vj(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function wj(){return q_()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const W_="firebaseLocalStorageDb",xj=1,md="firebaseLocalStorage",G_="fbase_key";class tc{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function oh(t,e){return t.transaction([md],e?"readwrite":"readonly").objectStore(md)}function bj(){const t=indexedDB.deleteDatabase(W_);return new tc(t).toPromise()}function Bp(){const t=indexedDB.open(W_,xj);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(md,{keyPath:G_})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(md)?e(r):(r.close(),await bj(),e(await Bp()))})})}async function W0(t,e,n){const r=oh(t,!0).put({[G_]:e,value:n});return new tc(r).toPromise()}async function _j(t,e){const n=oh(t,!1).get(e),r=await new tc(n).toPromise();return r===void 0?null:r.value}function G0(t,e){const n=oh(t,!0).delete(e);return new tc(n).toPromise()}const Ej=800,Sj=3;class K_{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Bp(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>Sj)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return q_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ih._getInstance(wj()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await yj(),!this.activeServiceWorker)return;this.sender=new mj(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||vj()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Bp();return await W0(e,pd,"1"),await G0(e,pd),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>W0(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>_j(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>G0(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=oh(s,!1).getAll();return new tc(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Ej)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}K_.type="LOCAL";const Tj=K_;new Zl(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ij(t,e){return e?jr(e):(de(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lg extends Pg{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return jo(e,this._buildIdpRequest())}_linkToIdToken(e,n){return jo(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return jo(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function kj(t){return z_(t.auth,new Lg(t),t.bypassAuthState)}function Cj(t){const{auth:e,user:n}=t;return de(n,e,"internal-error"),sj(n,new Lg(t),t.bypassAuthState)}async function Nj(t){const{auth:e,user:n}=t;return de(n,e,"internal-error"),rj(n,new Lg(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q_{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return kj;case"linkViaPopup":case"linkViaRedirect":return Nj;case"reauthViaPopup":case"reauthViaRedirect":return Cj;default:Qn(this.auth,"internal-error")}}resolve(e){Ur(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ur(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Aj=new Zl(2e3,1e4);class wo extends Q_{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,wo.currentPopupAction&&wo.currentPopupAction.cancel(),wo.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return de(e,this.auth,"internal-error"),e}async onExecution(){Ur(this.filter.length===1,"Popup operations only handle one event");const e=Mg();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(mr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(mr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,wo.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(mr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Aj.get())};e()}}wo.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pj="pendingRedirect",gu=new Map;class jj extends Q_{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=gu.get(this.auth._key());if(!e){try{const r=await Rj(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}gu.set(this.auth._key(),e)}return this.bypassAuthState||gu.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Rj(t,e){const n=Dj(e),r=Lj(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function Mj(t,e){gu.set(t._key(),e)}function Lj(t){return jr(t._redirectPersistence)}function Dj(t){return mu(Pj,t.config.apiKey,t.name)}async function Oj(t,e,n=!1){if(Bn(t.app))return Promise.reject(Ls(t));const r=aa(t),s=Ij(r,e),o=await new jj(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vj=10*60*1e3;class Fj{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!zj(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!Y_(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(mr(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Vj&&this.cachedEventUids.clear(),this.cachedEventUids.has(K0(e))}saveEventToCache(e){this.cachedEventUids.add(K0(e)),this.lastProcessedEventTime=Date.now()}}function K0(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Y_({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function zj(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Y_(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Uj(t,e={}){return Gs(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bj=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,$j=/^https?/;async function Hj(t){if(t.config.emulator)return;const{authorizedDomains:e}=await Uj(t);for(const n of e)try{if(qj(n))return}catch{}Qn(t,"unauthorized-domain")}function qj(t){const e=zp(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!$j.test(n))return!1;if(Bj.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wj=new Zl(3e4,6e4);function Q0(){const t=gr().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Gj(t){return new Promise((e,n)=>{var s,i,o;function r(){Q0(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Q0(),n(mr(t,"network-request-failed"))},timeout:Wj.get()})}if((i=(s=gr().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=gr().gapi)!=null&&o.load)r();else{const l=zP("iframefcb");return gr()[l]=()=>{gapi.load?r():n(mr(t,"network-request-failed"))},L_(`${FP()}?onload=${l}`).catch(u=>n(u))}}).catch(e=>{throw yu=null,e})}let yu=null;function Kj(t){return yu=yu||Gj(t),yu}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qj=new Zl(5e3,15e3),Yj="__/auth/iframe",Xj="emulator/auth/iframe",Jj={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Zj=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function eR(t){const e=t.config;de(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Cg(e,Xj):`https://${t.config.authDomain}/${Yj}`,r={apiKey:e.apiKey,appName:t.name,v:ra},s=Zj.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${Wl(r).slice(1)}`}async function tR(t){const e=await Kj(t),n=gr().gapi;return de(n,t,"internal-error"),e.open({where:document.body,url:eR(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Jj,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=mr(t,"network-request-failed"),l=gr().setTimeout(()=>{i(o)},Qj.get());function u(){gr().clearTimeout(l),s(r)}r.ping(u).then(u,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nR={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},rR=500,sR=600,iR="_blank",oR="http://localhost";class Y0{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function aR(t,e,n,r=rR,s=sR){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const u={...nR,width:r.toString(),height:s.toString(),top:i,left:o},d=Ft().toLowerCase();n&&(l=C_(d)?iR:n),I_(d)&&(e=e||oR,u.scrollbars="yes");const h=Object.entries(u).reduce((m,[b,E])=>`${m}${b}=${E},`,"");if(AP(d)&&l!=="_self")return lR(e||"",l),new Y0(null);const f=window.open(e||"",l,h);de(f,t,"popup-blocked");try{f.focus()}catch{}return new Y0(f)}function lR(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cR="__/auth/handler",uR="emulator/auth/handler",dR=encodeURIComponent("fac");async function X0(t,e,n,r,s,i){de(t.config.authDomain,t,"auth-domain-config-required"),de(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:ra,eventId:s};if(e instanceof V_){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",$I(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries(i||{}))o[h]=f}if(e instanceof ec){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const l=o;for(const h of Object.keys(l))l[h]===void 0&&delete l[h];const u=await t._getAppCheckToken(),d=u?`#${dR}=${encodeURIComponent(u)}`:"";return`${hR(t)}?${Wl(l).slice(1)}${d}`}function hR({config:t}){return t.emulator?Cg(t,uR):`https://${t.authDomain}/${cR}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ef="webStorageSupport";class fR{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Rg,this._completeRedirectFn=Oj,this._overrideRedirectResult=Mj}async _openPopup(e,n,r,s){var o;Ur((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await X0(e,n,r,zp(),s);return aR(e,i,Mg())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await X0(e,n,r,zp(),s);return gj(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(Ur(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await tR(e),r=new Fj(e);return n.register("authEvent",s=>(de(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(ef,{type:ef},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[ef];i!==void 0&&n(!!i),Qn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Hj(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return R_()||k_()||Ag()}}const pR=fR;var J0="@firebase/auth",Z0="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mR{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){de(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gR(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function yR(t){$o(new Ti("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=r.options;de(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const u={apiKey:o,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:M_(t)},d=new DP(r,s,i,u);return WP(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),$o(new Ti("auth-internal",e=>{const n=aa(e.getProvider("auth").getImmediate());return(r=>new mR(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),As(J0,Z0,gR(t)),As(J0,Z0,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vR=5*60,wR=qx("authIdTokenMaxAge")||vR;let ew=null;const xR=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>wR)return;const s=n==null?void 0:n.token;ew!==s&&(ew=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function bR(t=Ym()){const e=Qm(t,"auth");if(e.isInitialized())return e.getImmediate();const n=qP(t,{popupRedirectResolver:pR,persistence:[Tj,$_,Rg]}),r=qx("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=xR(i.toString());uj(n,o,()=>o(n.currentUser)),cj(n,l=>o(l))}}const s=$x("auth");return s&&GP(n,`http://${s}`),n}function _R(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}OP({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=mr("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",_R().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});yR("Browser");const ER={apiKey:"AIzaSyAWV-Lv7ZYWCUhSN_xYQV71y4k6TF7oI_0",authDomain:"lumorabase.firebaseapp.com",projectId:"lumorabase",storageBucket:"lumorabase.appspot.com",messagingSenderId:"487602333259",appId:"1:487602333259:web:0069e6532efd3e7bd79ae",measurementId:"G-0TXG6KPPN5"},X_=qk().length>0?Ym():Yx(ER),Ce=$A(X_),$n=bR(X_),ro=["hero-sofa","hero-carpet"];function J_(){const[t,e]=R.useState({}),[n,r]=R.useState({});R.useEffect(()=>{let i=!0;const o=ro.map(l=>Ms(Ot(Ce,"lumora_service_images",l),{includeMetadataChanges:!0},u=>{if(!i)return;const d=u.exists()?u.data():null;e(h=>({...h,[l]:d&&(d.image===""||typeof d.image=="string"&&d.image.length<=2e5&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.image))?{image:d.image,rev:d.rev||0}:{image:"",rev:0}})),r(h=>({...h,[l]:u.metadata.fromCache?"offline":"ready"}))},u=>{i&&r(d=>({...d,[l]:u.code==="permission-denied"?"denied":"error"}))}));return()=>{i=!1,o.forEach(l=>l())}},[]);const s=ro.some(i=>n[i]==="denied")?"denied":ro.some(i=>n[i]==="error")?"error":ro.every(i=>n[i]==="ready")?"ready":ro.some(i=>n[i]==="offline")?"offline":"loading";return{records:t,status:s}}async function SR(t,e,n){if(!ro.includes(t))throw Error("INVALID_HERO");if(typeof e!="string"||e.length>2e5||e!==""&&!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(e))throw Error("INVALID_IMAGE");const r=Ot(Ce,"lumora_service_images",t);await qt(Ce,async s=>{const i=await s.get(r),o=i.exists()?i.data().rev:0;if(o!==n)throw Error("CONFLICT");s.set(r,{image:e,rev:o+1})})}const Dg="/assets/hero3-e98d4155.jpg",tf=[{id:"sofa",src:Wm,position:"center"},{id:"carpet",src:Dg,position:"center"}];function TR(){const{records:t}=J_(),[e,n]=R.useState(0),r=R.useMemo(()=>{var s;return typeof window>"u"?!1:(s=window.matchMedia)==null?void 0:s.call(window,"(prefers-reduced-motion: reduce)").matches},[]);return R.useEffect(()=>{if(r||tf.length<=1)return;const s=window.setInterval(()=>{n(i=>(i+1)%tf.length)},6e3);return()=>{window.clearInterval(s)}},[r]),a.jsx("div",{"aria-hidden":"true",className:`\r
        pointer-events-none\r
        absolute\r
        inset-0\r
        overflow-hidden\r
        bg-[var(--lumora-navy-950)]\r
      `,children:tf.map((s,i)=>{var l;const o=i===e;return a.jsx("img",{src:((l=t[s.id==="sofa"?"hero-sofa":"hero-carpet"])==null?void 0:l.image)||s.src,alt:"",draggable:!1,loading:i===0?"eager":"lazy",decoding:"async",fetchPriority:i===0?"high":"auto",className:["absolute inset-0 h-full w-full object-cover","transition-opacity duration-[1200ms] ease-in-out",o?"opacity-100":"opacity-0"].join(" "),style:{objectPosition:s.position,transform:"translateZ(0)"}},s.id)})})}function IR(){const{t}=zt(),e=R.useMemo(()=>[t.heroHighlight1||"الكنب",t.heroHighlight2||"السيارات",t.heroHighlight3||"السجاد"],[t.heroHighlight1,t.heroHighlight2,t.heroHighlight3]),[n,r]=R.useState(0),[s,i]=R.useState(""),[o,l]=R.useState(!1),u=120,d=80,h=1500;return R.useEffect(()=>{i(""),l(!1),r(0)},[e]),R.useEffect(()=>{let f;const m=e[n]||"";return!o&&s.length<m.length?f=setTimeout(()=>{i(m.slice(0,s.length+1))},u):!o&&s.length===m.length?f=setTimeout(()=>l(!0),h):o&&s.length>0?f=setTimeout(()=>{i(m.slice(0,s.length-1))},d):o&&s.length===0&&(l(!1),r(b=>(b+1)%e.length)),()=>clearTimeout(f)},[s,o,n,e]),a.jsxs("h1",{className:"text-3xl sm:text-5xl font-extrabold leading-tight mb-6 sm:mb-8 text-center animate-slide-up",style:{textShadow:"0 3px 6px rgba(0,0,0,0.7)"},children:[a.jsx("span",{className:"text-white",children:t.heroStatic||"تنظيف عميق ومرتب لـ"})," ",a.jsxs("span",{className:"text-blue-500",children:[s,a.jsx("span",{className:"animate-pulse",children:"|"})]})]})}function kR(){const{t}=zt();return a.jsx("p",{className:"text-base sm:text-lg lg:text-xl mb-10 sm:mb-12 max-w-2xl text-center px-2 text-white animate-slide-up",style:{textShadow:"0 2px 5px rgba(0,0,0,0.5)"},children:t.heroSubtitle||"نتائج نظافة بتبين من أول مرة — حجز سريع، التزام بالمواعيد، واهتمام بالتفاصيل حتى آخر زاوية."})}function CR({t={}}){const{lang:e}=zt(),n=e==="he"?{order:"בניית ההזמנה",services:"השירותים שלנו"}:e==="en"?{order:"Build your order",services:"Explore services"}:{order:"جهّز طلبك",services:"شاهد خدماتنا"},r=()=>{window.dispatchEvent(new Event("lumora:open-order"))};return a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"hidden sm:flex items-center gap-3 animate-slide-up",children:[a.jsxs("button",{type:"button",onClick:r,"aria-haspopup":"dialog",className:"btn-primary shadow-lg px-6 py-3 inline-flex items-center justify-center gap-2 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",children:[a.jsx(Uo,{className:"h-5 w-5","aria-hidden":"true"}),a.jsx("span",{className:"text-sm sm:text-base font-semibold",children:n.order})]}),a.jsx("a",{href:"#services",className:"inline-flex items-center justify-center rounded-full px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/25 text-white shadow-lg transition-all duration-200",children:a.jsx("span",{className:"text-sm sm:text-base font-semibold",children:n.services})}),t.showCallButton&&t.callLink?a.jsx("a",{href:t.callLink,className:"inline-flex items-center justify-center rounded-full px-5 py-3 bg-white/10 hover:bg-white/15 border border-white/25 text-white shadow-lg",children:t.callNow||(e==="en"?"Call":e==="he"?"שיחה":"اتصال")}):null]}),a.jsxs("button",{type:"button",onClick:r,"aria-haspopup":"dialog","aria-label":n.order,className:"sm:hidden fixed bottom-6 right-6 z-50 flex min-h-14 items-center justify-center gap-2 rounded-full px-5 bg-[var(--primary)] hover:bg-[var(--primary-600)] text-white shadow-xl transition-transform active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4",children:[a.jsx(Uo,{className:"h-5 w-5","aria-hidden":"true"}),a.jsx("span",{className:"text-sm font-bold",children:n.order})]})]})}function NR(){const{t}=zt(),e=[{icon:"⏱️",text:t.heroPill1||"التزام بالمواعيد"},{icon:"✨",text:t.heroPill2||"تفاصيل دقيقة ونتائج واضحة"},{icon:"🧼",text:t.heroPill3||"مواد آمنة وخيارات صديقة للبيئة"}];return a.jsx("div",{className:"mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 animate-fade-in",children:e.map((n,r)=>a.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-2 rounded-full bg-black/25 border border-white/15 text-white/90 text-xs sm:text-sm backdrop-blur-[2px]",children:[a.jsx("span",{className:"text-base",children:n.icon}),a.jsx("span",{className:"font-semibold tracking-wide",children:n.text})]},r))})}function AR(){const{lang:t}=zt(),e=R.useMemo(()=>t==="he"?"גלול":t==="en"?"Explore":"استكشف",[t]),[n,r]=R.useState(!0);return R.useEffect(()=>{const s=()=>r(window.scrollY<100);return window.addEventListener("scroll",s,{passive:!0}),()=>window.removeEventListener("scroll",s)},[]),n?a.jsxs("div",{className:"absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center",children:[a.jsx("div",{className:"w-8 h-12 border-2 border-white/70 rounded-full flex items-start justify-center p-2 relative",children:a.jsx("div",{className:"w-1 h-2 bg-white/80 rounded-full animate-scroll-dot"})}),a.jsx("div",{className:"w-[1px] h-8 bg-gradient-to-b from-white/60 to-transparent mt-2 animate-scroll-line"}),a.jsx("p",{className:"mt-3 text-xs tracking-widest uppercase text-white/70 animate-fade-in",children:e})]}):null}function PR(){const{t,lang:e}=zt(),n=e==="ar"||e==="he",r=R.useMemo(()=>e==="he"?"ניקוי מקצועי עם תוצאות ברורות":e==="en"?"Professional cleaning with visible results":"تنظيف احترافي بنتائج واضحة",[e]);return a.jsxs("section",{id:"hero",dir:n?"rtl":"ltr",className:`\r
        relative\r
        isolate\r
        min-h-[620px]\r
        w-full\r
        overflow-hidden\r
        bg-[var(--lumora-navy-950)]\r
        sm:min-h-[660px]\r
        lg:min-h-[690px]\r
      `,children:[a.jsx(TR,{}),a.jsx("div",{"aria-hidden":"true",className:`\r
          pointer-events-none\r
          absolute\r
          inset-0\r
          z-[2]\r
          bg-[rgba(8,12,29,0.66)]\r
        `}),a.jsx("div",{"aria-hidden":"true",className:["pointer-events-none absolute inset-y-0 z-[3] w-full","lg:w-[72%]",n?"right-0 bg-gradient-to-l from-[rgba(8,12,29,0.94)] via-[rgba(8,12,29,0.68)] to-transparent":"left-0 bg-gradient-to-r from-[rgba(8,12,29,0.94)] via-[rgba(8,12,29,0.68)] to-transparent"].join(" ")}),a.jsx("img",{src:"/lumora-icon.png",alt:"","aria-hidden":"true",draggable:!1,className:["pointer-events-none absolute z-[4]","top-1/2 -translate-y-1/2","h-[280px] w-[280px]","select-none object-contain opacity-[0.075]","sm:h-[360px] sm:w-[360px]","lg:h-[470px] lg:w-[470px]",n?"-left-24 sm:-left-20 lg:left-[4%]":"-right-24 sm:-right-20 lg:right-[4%]"].join(" ")}),a.jsx("div",{className:`\r
          relative\r
          z-20\r
          mx-auto\r
          flex\r
          min-h-[620px]\r
          w-full\r
          max-w-7xl\r
          items-center\r
          px-4\r
          pb-28\r
          pt-14\r
          sm:min-h-[660px]\r
          sm:px-6\r
          sm:pb-28\r
          sm:pt-16\r
          lg:min-h-[690px]\r
          lg:px-8\r
          lg:pb-24\r
          lg:pt-16\r
        `,children:a.jsxs("div",{className:["flex w-full flex-col","items-center text-center","lg:max-w-[720px]",n?"lg:items-start lg:text-right":"lg:items-start lg:text-left"].join(" "),children:[a.jsxs("div",{className:`\r
              mb-5\r
              inline-flex\r
              items-center\r
              gap-2\r
              rounded-full\r
              border\r
              border-white/15\r
              bg-black/15\r
              px-3\r
              py-1.5\r
              text-[11px]\r
              font-bold\r
              text-white/85\r
              backdrop-blur-sm\r
              sm:text-xs\r
            `,children:[a.jsx("span",{"aria-hidden":"true",className:`\r
                h-2\r
                w-2\r
                rounded-full\r
                bg-[var(--lumora-lime)]\r
              `}),a.jsx("span",{children:r})]}),a.jsx(IR,{}),a.jsx(kR,{}),a.jsx(CR,{t}),a.jsx(NR,{})]})}),a.jsx("div",{"aria-hidden":"true",className:`\r
          pointer-events-none\r
          absolute\r
          inset-x-0\r
          bottom-0\r
          z-[21]\r
          h-20\r
          bg-gradient-to-t\r
          from-[rgba(8,12,29,0.72)]\r
          to-transparent\r
        `}),a.jsx(AR,{})]})}const jR="/assets/hero2-a1c9e76a.jpg",RR="/assets/glasscleaning-1abb11f6.jpg",Z_=[{id:"sofa",titleKey:"sofaTitle",descriptionKey:"sofaDescription",detailsKey:"sofaDetails",icon:"couch",image:Wm,priority:"primary"},{id:"mattress",titleKey:"mattressTitle",descriptionKey:"mattressDescription",detailsKey:"mattressDetails",icon:"bed",image:jR,priority:"primary"},{id:"carpet",titleKey:"carpetTitle",descriptionKey:"carpetDescription",detailsKey:"carpetDetails",icon:"layer-group",image:Dg,priority:"primary"},{id:"glass",titleKey:"glassTitle",descriptionKey:"glassDescription",detailsKey:"glassDetails",icon:"sparkles",image:RR,priority:"secondary"}],MR=new Set(["sofa","mattress","carpet","glass"]),eE=Zd(Ce,"lumora_service_images");function tE(){const[t,e]=R.useState({}),[n,r]=R.useState("loading");return R.useEffect(()=>{const s=["sofa","mattress","carpet","glass"],i=new Map,o=new Map;let l=!0,u=null;r("loading");const d=s.map(h=>Ms(Ot(eE,h),{includeMetadataChanges:!0},f=>{if(!(!l||u)&&(i.set(h,!0),o.set(h,f.metadata.fromCache),e(m=>{const b={...m};if(!f.exists())return delete b[h],b;const E=f.data();return typeof E.image=="string"&&(E.image===""||/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(E.image))?b[h]={image:E.image,rev:Number.isInteger(E.rev)?E.rev:0}:delete b[h],b}),i.size===s.length)){const m=s.some(b=>o.get(b));r(m?"offline":"ready")}},f=>{l&&(u=f,r(f.code==="permission-denied"?"denied":"error"))}));return()=>{l=!1,d.forEach(h=>h())}},[]),{records:t,status:n}}async function LR(t,e,n){if(!MR.has(t))throw Error("خدمة غير معروفة.");if(typeof e!="string"||e.length>2e5||e&&!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(e))throw Error("صيغة الصورة غير مدعومة.");const r=Ot(eE,t);await qt(Ce,async s=>{const i=await s.get(r),o=i.exists()?i.data():null,l=(o==null?void 0:o.rev)||0;if(l!==n)throw Error("CONFLICT");s.set(r,{image:e,rev:l+1})})}const DR={couch:Tl,bed:Wu,"layer-group":Gu,sparkles:Bo},Yi=(t,e)=>t==="he"?e.he:t==="en"?e.en:e.ar;function OR({id:t,icon:e,titleKey:n,descriptionKey:r,image:s,priority:i="secondary",onClick:o,onBook:l}){const{t:u,lang:d,isRTL:h}=zt(),[f,m]=R.useState(!1),b=R.useRef(null),E=DR[e]||Bo,P=h?l2:Lx,j=t==="glass",_=i==="primary",g=(u==null?void 0:u[n])||n,w=(u==null?void 0:u[r])||r,I={addToOrder:Yi(d,{ar:"أضف للطلب",en:"Add to order",he:"הוספה להזמנה"}),available:Yi(d,{ar:"متاح للطلب",en:"Available",he:"זמין להזמנה"}),unavailable:Yi(d,{ar:"غير متاح حاليًا",en:"Currently unavailable",he:"לא זמין כרגע"}),unavailableDescription:Yi(d,{ar:"هذه الخدمة متوقفة مؤقتًا ولا يمكن إضافتها إلى الطلب.",en:"This service is temporarily paused and cannot be added to the order.",he:"השירות מושהה זמנית ולא ניתן להוסיף אותו להזמנה."}),flexibleOrder:Yi(d,{ar:"يمكن دمجها مع خدمات أخرى",en:"Can be combined with other services",he:"ניתן לשלב עם שירותים נוספים"}),primary:Yi(d,{ar:"خدمة أساسية",en:"Main service",he:"שירות מרכזי"})};R.useEffect(()=>{const v=b.current;if(!v)return;if(!("IntersectionObserver"in window)){m(!0);return}const x=new IntersectionObserver(([C])=>{C.isIntersecting&&(m(!0),x.unobserve(C.target))},{threshold:.12});return x.observe(v),()=>{x.disconnect()}},[]);const O=()=>{j||o==null||o()},L=v=>{j||(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),O())},S=v=>{v.stopPropagation(),!j&&(l==null||l())};return a.jsxs("article",{ref:b,id:t,dir:h?"rtl":"ltr",role:j?void 0:"button",tabIndex:j?-1:0,"aria-disabled":j,"aria-label":j?`${g} - ${I.unavailable}`:g,onClick:O,onKeyDown:L,className:["group relative flex h-full min-h-[390px]","flex-col overflow-hidden rounded-[26px]","border bg-white","transition-all duration-500 ease-out",f?"translate-y-0 opacity-100":"translate-y-4 opacity-0",j?["cursor-not-allowed","border-slate-200","shadow-[0_12px_34px_rgba(8,12,29,0.06)]"].join(" "):["cursor-pointer","border-[rgba(17,21,47,0.10)]","shadow-[0_14px_38px_rgba(8,12,29,0.08)]","hover:-translate-y-1.5","hover:border-[rgba(16,148,192,0.28)]","hover:shadow-[0_24px_58px_rgba(8,12,29,0.14)]","focus:outline-none","focus:ring-4","focus:ring-[rgba(174,221,57,0.18)]"].join(" ")].join(" "),children:[a.jsx("div",{"aria-hidden":"true",className:["absolute inset-x-0 top-0 z-20 h-1",j?"bg-slate-300":["bg-gradient-to-r","from-[var(--lumora-cyan)]","via-[var(--lumora-lime)]","to-[var(--lumora-cyan-light)]"].join(" ")].join(" ")}),a.jsxs("div",{className:`\r
          relative\r
          h-[185px]\r
          shrink-0\r
          overflow-hidden\r
          bg-[var(--lumora-navy-950)]\r
        `,children:[a.jsx("img",{src:s,alt:g,loading:"lazy",decoding:"async",draggable:!1,className:["h-full w-full object-cover","transition-transform duration-700 ease-out",j?"scale-[1.02] grayscale-[35%] opacity-65":"group-hover:scale-[1.055]"].join(" ")}),a.jsx("div",{"aria-hidden":"true",className:["absolute inset-0","bg-gradient-to-t","from-[rgba(8,12,29,0.88)]","via-[rgba(8,12,29,0.12)]","to-transparent"].join(" ")}),a.jsx("div",{className:["absolute bottom-4 start-4","flex h-12 w-12 items-center","justify-center rounded-2xl","border backdrop-blur-md",j?["border-white/15","bg-slate-700/75","text-white/70"].join(" "):["border-[rgba(174,221,57,0.30)]","bg-[rgba(8,12,29,0.78)]","text-[var(--lumora-lime-light)]","shadow-[0_10px_24px_rgba(0,0,0,0.18)]"].join(" ")].join(" "),children:a.jsx(E,{"aria-hidden":"true",className:"h-5 w-5",strokeWidth:2.2})}),a.jsxs("div",{className:["absolute end-3 top-3","inline-flex min-h-8 items-center","gap-1.5 rounded-full border","px-3 py-1","text-[11px] font-black","backdrop-blur-md",j?["border-white/15","bg-[rgba(15,23,42,0.82)]","text-white"].join(" "):["border-[rgba(174,221,57,0.30)]","bg-[rgba(8,12,29,0.80)]","text-[var(--lumora-lime-light)]"].join(" ")].join(" "),children:[j?a.jsx(yp,{"aria-hidden":"true",className:"h-3.5 w-3.5"}):a.jsx(ys,{"aria-hidden":"true",className:"h-3.5 w-3.5"}),a.jsx("span",{children:j?I.unavailable:I.available})]})]}),a.jsxs("div",{className:"flex flex-1 flex-col p-5 sm:p-6",children:[a.jsx("div",{className:"flex items-start gap-3",children:a.jsxs("div",{className:"min-w-0 flex-1",children:[a.jsx("h3",{className:["text-xl font-black leading-tight","tracking-tight",j?"text-slate-600":"text-[var(--lumora-navy-900)]"].join(" "),children:g}),_&&!j&&a.jsx("span",{className:`\r
                  mt-2\r
                  inline-flex\r
                  rounded-full\r
                  bg-[rgba(16,148,192,0.07)]\r
                  px-2.5\r
                  py-1\r
                  text-[10px]\r
                  font-black\r
                  text-[var(--lumora-cyan)]\r
                `,children:I.primary})]})}),a.jsx("p",{className:["mt-3 text-sm font-medium leading-6",j?"text-slate-500":"text-slate-600"].join(" "),children:w}),j&&a.jsx("div",{className:`\r
              mt-4\r
              rounded-xl\r
              border\r
              border-slate-200\r
              bg-slate-50\r
              px-3.5\r
              py-3\r
              text-xs\r
              font-bold\r
              leading-5\r
              text-slate-500\r
            `,children:I.unavailableDescription}),!j&&a.jsxs("div",{className:`\r
              mt-4\r
              flex\r
              items-center\r
              gap-2\r
              text-xs\r
              font-bold\r
              text-[var(--lumora-cyan)]\r
            `,children:[a.jsx(Bo,{"aria-hidden":"true",className:"h-3.5 w-3.5"}),a.jsx("span",{children:I.flexibleOrder})]}),a.jsx("div",{className:"mt-auto pt-5",children:a.jsxs("button",{type:"button",disabled:j,onClick:S,className:["flex h-12 w-full items-center","justify-center gap-2 rounded-xl","px-4 text-sm font-black","transition-all duration-200",j?["cursor-not-allowed","border border-slate-200","bg-slate-100","text-slate-400"].join(" "):["bg-[var(--lumora-lime)]","text-[var(--lumora-navy-950)]","shadow-[0_10px_24px_rgba(79,168,37,0.18)]","hover:brightness-105","active:scale-[0.985]"].join(" ")].join(" "),children:[j?a.jsx(yp,{"aria-hidden":"true",className:"h-4 w-4"}):a.jsx(Hl,{"aria-hidden":"true",className:"h-4 w-4"}),a.jsx("span",{children:j?I.unavailable:I.addToOrder}),!j&&a.jsx(P,{"aria-hidden":"true",className:`\r
                  h-4\r
                  w-4\r
                  transition-transform\r
                  group-hover:-translate-x-0.5\r
                  ltr:group-hover:translate-x-0.5\r
                `})]})})]}),j&&a.jsx("div",{"aria-hidden":"true",className:`\r
            pointer-events-none\r
            absolute\r
            inset-0\r
            rounded-[26px]\r
            bg-white/[0.06]\r
          `})]})}const nE="lumora-multi-service-order-v1",$p=[{value:"single",ar:"مفرد",en:"Single",he:"יחיד"},{value:"singleAndHalf",ar:"مفرد ونص",en:"Single and a half",he:"מיטה וחצי"},{value:"double",ar:"مزدوج",en:"Double",he:"זוגי"}],Hp=[{value:"one",ar:"وجه واحد",en:"One side",he:"צד אחד"},{value:"two",ar:"وجهين",en:"Two sides",he:"שני צדדים"}],Og=t=>`${t}-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,tw=()=>({id:Og("sofa"),seats:1}),nw=()=>({id:Og("carpet"),length:"",width:"",unknownMeasurements:!1}),rw=()=>({id:Og("mattress"),count:1,size:"single",sides:"one"}),vu=()=>({location:"",sofas:[],carpets:[],mattresses:[],notes:""}),ue=(t,e)=>t==="he"?e.he:t==="en"?e.en:e.ar,Vg=(t,e)=>ue(t,{ar:e.ar,en:e.en,he:e.he}),VR=(t,e)=>{const n=$p.find(r=>r.value===e);return n?Vg(t,n):e},FR=(t,e)=>{const n=Hp.find(r=>r.value===e);return n?Vg(t,n):e},Zt=(t,e=1)=>{const n=Number.parseInt(t,10);return!Number.isFinite(n)||n<1?e:n},ts=t=>{const e=Number.parseFloat(t);return!Number.isFinite(e)||e<=0?null:e},zR=()=>{if(typeof window>"u")return vu();try{const t=window.localStorage.getItem(nE);if(!t)return vu();const e=JSON.parse(t);return{location:typeof(e==null?void 0:e.location)=="string"?e.location:"",sofas:Array.isArray(e==null?void 0:e.sofas)?e.sofas:[],carpets:Array.isArray(e==null?void 0:e.carpets)?e.carpets:[],mattresses:Array.isArray(e==null?void 0:e.mattresses)?e.mattresses:[],notes:typeof(e==null?void 0:e.notes)=="string"?e.notes:""}}catch{return vu()}},sw=t=>{const e=t.sofas.reduce((i,o)=>i+Zt(o.seats),0),n=t.carpets.length,r=t.mattresses.reduce((i,o)=>i+Zt(o.count),0),s=[t.sofas.length>0,t.carpets.length>0,t.mattresses.length>0].filter(Boolean).length;return{sofaSeats:e,carpetCount:n,mattressCount:r,selectedServiceCount:s,totalItems:e+n+r,hasItems:e>0||n>0||r>0}},UR=(t,e="ar")=>{const n=[];return n.push(ue(e,{ar:"مرحبًا، أريد طلب خدمات تنظيف.",en:"Hello, I would like to request cleaning services.",he:"שלום, אני רוצה להזמין שירותי ניקיון."})),n.push(ue(e,{ar:`البلدة: ${t.location}`,en:`Town: ${t.location}`,he:`יישוב: ${t.location}`})),n.push(""),n.push(ue(e,{ar:"الخدمات المطلوبة:",en:"Requested services:",he:"השירותים המבוקשים:"})),t.sofas.length>0&&(n.push(""),n.push(ue(e,{ar:"الكنب:",en:"Sofas:",he:"ספות:"})),t.sofas.forEach((r,s)=>{n.push(ue(e,{ar:`${s+1}. عدد المقاعد: ${Zt(r.seats)}`,en:`${s+1}. Number of seats: ${Zt(r.seats)}`,he:`${s+1}. מספר מושבים: ${Zt(r.seats)}`}))})),t.carpets.length>0&&(n.push(""),n.push(ue(e,{ar:"السجاد:",en:"Carpets:",he:"שטיחים:"})),t.carpets.forEach((r,s)=>{if(r.unknownMeasurements){n.push(ue(e,{ar:`${s+1}. القياسات غير معروفة`,en:`${s+1}. Measurements are unknown`,he:`${s+1}. המידות אינן ידועות`}));return}n.push(ue(e,{ar:`${s+1}. الطول: ${r.length} متر × العرض: ${r.width} متر`,en:`${s+1}. Length: ${r.length} m × Width: ${r.width} m`,he:`${s+1}. אורך: ${r.length} מ׳ × רוחב: ${r.width} מ׳`}))})),t.mattresses.length>0&&(n.push(""),n.push(ue(e,{ar:"فرشات النوم:",en:"Mattresses:",he:"מזרנים:"})),t.mattresses.forEach((r,s)=>{const i=VR(e,r.size),o=FR(e,r.sides);n.push(ue(e,{ar:`${s+1}. العدد: ${Zt(r.count)} | الحجم: ${i} | التنظيف: ${o}`,en:`${s+1}. Quantity: ${Zt(r.count)} | Size: ${i} | Cleaning: ${o}`,he:`${s+1}. כמות: ${Zt(r.count)} | גודל: ${i} | ניקוי: ${o}`}))})),t.notes.trim()&&(n.push(""),n.push(ue(e,{ar:`ملاحظات: ${t.notes.trim()}`,en:`Notes: ${t.notes.trim()}`,he:`הערות: ${t.notes.trim()}`}))),n.push(""),n.push(ue(e,{ar:"سأرسل الصور اللازمة عبر واتساب.",en:"I will send the necessary photos through WhatsApp.",he:"אשלח את התמונות הדרושות דרך WhatsApp."})),n.join(`
`)};function BR({isOpen:t,onClose:e,initialServiceId:n=null,onSubmit:r,onSummaryChange:s}){const{lang:i}=zt(),o=i==="ar"||i==="he",[l,u]=R.useState(zR),[d,h]=R.useState(!1),[f,m]=R.useState(!1),b=R.useRef(null),E=R.useMemo(()=>({title:ue(i,{ar:"جهّز طلبك",en:"Build your order",he:"בניית ההזמנה"}),subtitle:ue(i,{ar:"أضف أي عدد من الخدمات والعناصر، ثم أرسلها برسالة واتساب واحدة.",en:"Add any number of services and items, then send one WhatsApp message.",he:"הוסיפו כל מספר של שירותים ופריטים ושלחו הודעת WhatsApp אחת."}),close:ue(i,{ar:"إغلاق",en:"Close",he:"סגירה"}),location:ue(i,{ar:"البلدة",en:"Town",he:"יישוב"}),locationPlaceholder:ue(i,{ar:"اكتب اسم البلدة",en:"Enter your town",he:"הקלידו את שם היישוב"}),locationError:ue(i,{ar:"اكتب اسم البلدة للمتابعة.",en:"Enter your town to continue.",he:"יש להזין את שם היישוב."}),addServices:ue(i,{ar:"أضف الخدمات المطلوبة",en:"Add requested services",he:"הוספת שירותים"}),sofa:ue(i,{ar:"كنب",en:"Sofa",he:"ספות"}),carpet:ue(i,{ar:"سجاد",en:"Carpet",he:"שטיחים"}),mattress:ue(i,{ar:"فرشات نوم",en:"Mattresses",he:"מזרנים"}),sofasTitle:ue(i,{ar:"الكنب",en:"Sofas",he:"ספות"}),sofaItem:ue(i,{ar:"كنب",en:"Sofa",he:"ספה"}),seats:ue(i,{ar:"عدد المقاعد",en:"Number of seats",he:"מספר מושבים"}),addSofa:ue(i,{ar:"إضافة كنب آخر",en:"Add another sofa",he:"הוספת ספה נוספת"}),carpetsTitle:ue(i,{ar:"السجاد",en:"Carpets",he:"שטיחים"}),carpetItem:ue(i,{ar:"سجادة",en:"Carpet",he:"שטיח"}),length:ue(i,{ar:"الطول بالمتر",en:"Length in meters",he:"אורך במטרים"}),width:ue(i,{ar:"العرض بالمتر",en:"Width in meters",he:"רוחב במטרים"}),unknownMeasurements:ue(i,{ar:"لا أعرف القياسات",en:"I do not know the measurements",he:"אני לא יודע/ת את המידות"}),carpetMeasurementError:ue(i,{ar:"أدخل الطول والعرض أو اختر أن القياسات غير معروفة.",en:"Enter the length and width, or mark the measurements as unknown.",he:"יש להזין אורך ורוחב או לסמן שהמידות אינן ידועות."}),addCarpet:ue(i,{ar:"إضافة سجادة أخرى",en:"Add another carpet",he:"הוספת שטיח נוסף"}),mattressesTitle:ue(i,{ar:"فرشات النوم",en:"Mattresses",he:"מזרנים"}),mattressGroup:ue(i,{ar:"مجموعة فرشات",en:"Mattress group",he:"קבוצת מזרנים"}),mattressCount:ue(i,{ar:"عدد الفرشات",en:"Number of mattresses",he:"מספר מזרנים"}),size:ue(i,{ar:"الحجم",en:"Size",he:"גודל"}),sides:ue(i,{ar:"عدد الأوجه",en:"Cleaning sides",he:"מספר צדדים"}),addMattressGroup:ue(i,{ar:"إضافة تركيبة فرشات أخرى",en:"Add another mattress combination",he:"הוספת שילוב מזרנים נוסף"}),notes:ue(i,{ar:"ملاحظات إضافية",en:"Additional notes",he:"הערות נוספות"}),notesPlaceholder:ue(i,{ar:"مثال: يوجد درج، طابق مرتفع، بقع معينة...",en:"Example: stairs, high floor, specific stains...",he:"לדוגמה: מדרגות, קומה גבוהה, כתמים מסוימים..."}),emptyTitle:ue(i,{ar:"لسه ما أضفت أي خدمة",en:"No services added yet",he:"עדיין לא נוספו שירותים"}),emptyText:ue(i,{ar:"اختر الكنب أو السجاد أو فرشات النوم من الأزرار فوق.",en:"Choose sofa, carpet, or mattresses from the buttons above.",he:"בחרו ספות, שטיחים או מזרנים מהכפתורים למעלה."}),atLeastOneError:ue(i,{ar:"أضف خدمة واحدة على الأقل.",en:"Add at least one service.",he:"יש להוסיף לפחות שירות אחד."}),clear:ue(i,{ar:"مسح الطلب",en:"Clear order",he:"ניקוי ההזמנה"}),send:ue(i,{ar:"مراجعة وإرسال عبر واتساب",en:"Review and send through WhatsApp",he:"בדיקה ושליחה דרך WhatsApp"}),items:ue(i,{ar:"عناصر",en:"items",he:"פריטים"}),delete:ue(i,{ar:"حذف",en:"Delete",he:"מחיקה"})}),[i]),P=R.useMemo(()=>sw(l),[l]);if(R.useEffect(()=>{try{window.localStorage.setItem(nE,JSON.stringify(l))}catch{}s==null||s(P)},[s,l,P]),R.useEffect(()=>{if(!t){m(!1);return}const U=window.requestAnimationFrame(()=>{m(!0)});return()=>{window.cancelAnimationFrame(U)}},[t]),R.useEffect(()=>{!t||!n||u(U=>n==="sofa"&&U.sofas.length===0?{...U,sofas:[tw()]}:n==="carpet"&&U.carpets.length===0?{...U,carpets:[nw()]}:n==="mattress"&&U.mattresses.length===0?{...U,mattresses:[rw()]}:U)},[n,t]),R.useEffect(()=>{if(!t)return;const U=document.body.style.overflow;document.body.style.overflow="hidden";const z=D=>{D.key==="Escape"&&(e==null||e())};return window.addEventListener("keydown",z),()=>{window.removeEventListener("keydown",z),document.body.style.overflow=U}},[t,e]),!t)return null;const j=()=>{u(U=>({...U,sofas:[...U.sofas,tw()]}))},_=()=>{u(U=>({...U,carpets:[...U.carpets,nw()]}))},g=()=>{u(U=>({...U,mattresses:[...U.mattresses,rw()]}))},w=(U,z)=>{u(D=>({...D,sofas:D.sofas.map(V=>V.id===U?{...V,...z}:V)}))},I=(U,z)=>{u(D=>({...D,carpets:D.carpets.map(V=>V.id===U?{...V,...z}:V)}))},O=(U,z)=>{u(D=>({...D,mattresses:D.mattresses.map(V=>V.id===U?{...V,...z}:V)}))},L=U=>{u(z=>({...z,sofas:z.sofas.filter(D=>D.id!==U)}))},S=U=>{u(z=>({...z,carpets:z.carpets.filter(D=>D.id!==U)}))},v=U=>{u(z=>({...z,mattresses:z.mattresses.filter(D=>D.id!==U)}))},x=l.location.trim().length>=2,C=l.sofas.every(U=>Zt(U.seats,0)>=1),N=l.carpets.every(U=>U.unknownMeasurements||ts(U.length)!==null&&ts(U.width)!==null),M=l.mattresses.every(U=>Zt(U.count,0)>=1&&$p.some(z=>z.value===U.size)&&Hp.some(z=>z.value===U.sides)),k=x&&P.hasItems&&C&&N&&M,K=()=>{var z;if(h(!0),!k){x||(z=b.current)==null||z.focus();return}const U={location:l.location.trim(),sofas:l.sofas.map(D=>({...D,seats:Zt(D.seats)})),carpets:l.carpets.map(D=>({...D,length:D.unknownMeasurements?"":String(ts(D.length)),width:D.unknownMeasurements?"":String(ts(D.width))})),mattresses:l.mattresses.map(D=>({...D,count:Zt(D.count)})),notes:l.notes.trim()};r==null||r({order:U,message:UR(U,i),summary:sw(U)})},Z=()=>{u(vu()),h(!1)};return a.jsxs("div",{dir:o?"rtl":"ltr",className:["fixed inset-0 z-[10030]","flex items-end justify-center","bg-[rgba(3,7,24,0.72)]","transition-opacity duration-200","sm:items-center sm:p-4",f?"opacity-100":"opacity-0"].join(" "),children:[a.jsx("button",{type:"button",onClick:e,"aria-label":E.close,className:"absolute inset-0 h-full w-full"}),a.jsxs("section",{role:"dialog","aria-modal":"true","aria-labelledby":"order-builder-title",className:["relative z-10 flex max-h-[96dvh]","w-full flex-col overflow-hidden","rounded-t-[28px] bg-[#f7f9f5]","shadow-[0_-24px_80px_rgba(0,0,0,0.32)]","transition-transform duration-200","sm:max-w-3xl sm:rounded-[28px]",f?"translate-y-0 scale-100":"translate-y-8 scale-[0.985]"].join(" "),children:[a.jsxs("header",{className:`\r
            relative\r
            shrink-0\r
            overflow-hidden\r
            bg-[var(--lumora-navy-950)]\r
            px-4\r
            py-5\r
            text-white\r
            sm:px-6\r
          `,children:[a.jsx("div",{"aria-hidden":"true",className:`\r
              absolute\r
              -end-14\r
              -top-14\r
              h-36\r
              w-36\r
              rounded-full\r
              bg-[rgba(174,221,57,0.10)]\r
              blur-2xl\r
            `}),a.jsxs("div",{className:"relative flex items-start gap-3",children:[a.jsx("div",{className:`\r
                flex\r
                h-11\r
                w-11\r
                shrink-0\r
                items-center\r
                justify-center\r
                rounded-2xl\r
                bg-[rgba(174,221,57,0.12)]\r
                text-[var(--lumora-lime-light)]\r
              `,children:a.jsx(Uo,{className:"h-5 w-5"})}),a.jsxs("div",{className:"min-w-0 flex-1",children:[a.jsx("h2",{id:"order-builder-title",className:`\r
                  text-xl\r
                  font-black\r
                  leading-tight\r
                  sm:text-2xl\r
                `,children:E.title}),a.jsx("p",{className:`\r
                  mt-1\r
                  max-w-xl\r
                  text-sm\r
                  font-medium\r
                  leading-6\r
                  text-white/70\r
                `,children:E.subtitle})]}),a.jsx("button",{type:"button",onClick:e,"aria-label":E.close,className:`\r
                flex\r
                h-10\r
                w-10\r
                shrink-0\r
                items-center\r
                justify-center\r
                rounded-full\r
                border\r
                border-white/10\r
                bg-white/[0.06]\r
                text-white\r
                transition\r
                hover:bg-white/10\r
                active:scale-95\r
              `,children:a.jsx(Vd,{className:"h-5 w-5"})})]})]}),a.jsx("div",{className:`\r
            min-h-0\r
            flex-1\r
            overflow-y-auto\r
            overscroll-contain\r
          `,children:a.jsxs("div",{className:"space-y-5 p-4 sm:p-6",children:[a.jsxs("div",{className:`\r
                rounded-2xl\r
                border\r
                border-slate-200\r
                bg-white\r
                p-4\r
              `,children:[a.jsxs("label",{htmlFor:"order-location",className:`\r
                  flex\r
                  items-center\r
                  gap-2\r
                  text-sm\r
                  font-black\r
                  text-[var(--lumora-navy-900)]\r
                `,children:[a.jsx(Ox,{className:`\r
                    h-4\r
                    w-4\r
                    text-[var(--lumora-cyan)]\r
                  `}),E.location]}),a.jsx("input",{ref:b,id:"order-location",type:"text",value:l.location,onChange:U=>{u(z=>({...z,location:U.target.value}))},placeholder:E.locationPlaceholder,autoComplete:"address-level2",className:["mt-2 h-12 w-full rounded-xl","border bg-white px-4","text-sm font-bold text-slate-900","outline-none transition","placeholder:text-slate-400",d&&!x?"border-rose-400 ring-2 ring-rose-100":["border-slate-200","focus:border-[var(--lumora-cyan)]","focus:ring-2","focus:ring-[rgba(16,148,192,0.12)]"].join(" ")].join(" ")}),d&&!x&&a.jsx("p",{className:`\r
                    mt-2\r
                    text-xs\r
                    font-bold\r
                    text-rose-600\r
                  `,children:E.locationError})]}),a.jsxs("div",{children:[a.jsx("p",{className:`\r
                  mb-3\r
                  text-sm\r
                  font-black\r
                  text-[var(--lumora-navy-900)]\r
                `,children:E.addServices}),a.jsxs("div",{className:"grid grid-cols-3 gap-2",children:[a.jsx(nf,{icon:Tl,label:E.sofa,active:l.sofas.length>0,onClick:j}),a.jsx(nf,{icon:Gu,label:E.carpet,active:l.carpets.length>0,onClick:_}),a.jsx(nf,{icon:Wu,label:E.mattress,active:l.mattresses.length>0,onClick:g})]})]}),!P.hasItems&&a.jsxs("div",{className:["rounded-2xl border-2 border-dashed","px-5 py-8 text-center",d?["border-rose-300","bg-rose-50"].join(" "):["border-slate-200","bg-white"].join(" ")].join(" "),children:[a.jsx(Uo,{className:`\r
                    mx-auto\r
                    h-8\r
                    w-8\r
                    text-slate-300\r
                  `}),a.jsx("p",{className:`\r
                    mt-3\r
                    font-black\r
                    text-[var(--lumora-navy-900)]\r
                  `,children:E.emptyTitle}),a.jsx("p",{className:`\r
                    mx-auto\r
                    mt-1\r
                    max-w-md\r
                    text-sm\r
                    leading-6\r
                    text-slate-500\r
                  `,children:d?E.atLeastOneError:E.emptyText})]}),l.sofas.length>0&&a.jsxs(rf,{icon:Tl,title:E.sofasTitle,children:[a.jsx("div",{className:"space-y-3",children:l.sofas.map((U,z)=>a.jsx(sf,{title:`${E.sofaItem} ${z+1}`,deleteLabel:E.delete,onDelete:()=>L(U.id),children:a.jsx(iw,{label:E.seats,value:U.seats,onChange:D=>w(U.id,{seats:D})})},U.id))}),a.jsx(of,{label:E.addSofa,onClick:j})]}),l.carpets.length>0&&a.jsxs(rf,{icon:Gu,title:E.carpetsTitle,children:[a.jsx("div",{className:"space-y-3",children:l.carpets.map((U,z)=>{const D=U.unknownMeasurements||ts(U.length)!==null&&ts(U.width)!==null;return a.jsxs(sf,{title:`${E.carpetItem} ${z+1}`,deleteLabel:E.delete,onDelete:()=>S(U.id),children:[a.jsxs("label",{className:`\r
                              flex\r
                              cursor-pointer\r
                              items-center\r
                              gap-2\r
                              rounded-xl\r
                              bg-slate-50\r
                              px-3\r
                              py-2.5\r
                              text-sm\r
                              font-bold\r
                              text-slate-700\r
                            `,children:[a.jsx("input",{type:"checkbox",checked:U.unknownMeasurements,onChange:V=>{I(U.id,{unknownMeasurements:V.target.checked,...V.target.checked?{length:"",width:""}:{}})},className:`\r
                                h-4\r
                                w-4\r
                                accent-[var(--lumora-green)]\r
                              `}),a.jsx("span",{children:E.unknownMeasurements})]}),!U.unknownMeasurements&&a.jsxs("div",{className:"mt-3 grid grid-cols-2 gap-3",children:[a.jsx(ow,{label:E.length,value:U.length,invalid:d&&ts(U.length)===null,onChange:V=>I(U.id,{length:V})}),a.jsx(ow,{label:E.width,value:U.width,invalid:d&&ts(U.width)===null,onChange:V=>I(U.id,{width:V})})]}),d&&!D&&a.jsx("p",{className:`\r
                                mt-2\r
                                text-xs\r
                                font-bold\r
                                text-rose-600\r
                              `,children:E.carpetMeasurementError})]},U.id)})}),a.jsx(of,{label:E.addCarpet,onClick:_})]}),l.mattresses.length>0&&a.jsxs(rf,{icon:Wu,title:E.mattressesTitle,children:[a.jsx("div",{className:"space-y-3",children:l.mattresses.map((U,z)=>a.jsxs(sf,{title:`${E.mattressGroup} ${z+1}`,deleteLabel:E.delete,onDelete:()=>v(U.id),children:[a.jsx(iw,{label:E.mattressCount,value:U.count,onChange:D=>O(U.id,{count:D})}),a.jsx(aw,{label:E.size,options:$p,lang:i,value:U.size,onChange:D=>O(U.id,{size:D})}),a.jsx(aw,{label:E.sides,options:Hp,lang:i,value:U.sides,columns:"grid-cols-2",onChange:D=>O(U.id,{sides:D})})]},U.id))}),a.jsx(of,{label:E.addMattressGroup,onClick:g})]}),P.hasItems&&a.jsxs("div",{className:`\r
                  rounded-2xl\r
                  border\r
                  border-slate-200\r
                  bg-white\r
                  p-4\r
                `,children:[a.jsx("label",{htmlFor:"order-notes",className:`\r
                    text-sm\r
                    font-black\r
                    text-[var(--lumora-navy-900)]\r
                  `,children:E.notes}),a.jsx("textarea",{id:"order-notes",value:l.notes,onChange:U=>{u(z=>({...z,notes:U.target.value}))},placeholder:E.notesPlaceholder,rows:3,className:`\r
                    mt-2\r
                    w-full\r
                    resize-none\r
                    rounded-xl\r
                    border\r
                    border-slate-200\r
                    bg-white\r
                    px-4\r
                    py-3\r
                    text-sm\r
                    font-medium\r
                    leading-6\r
                    text-slate-900\r
                    outline-none\r
                    transition\r
                    placeholder:text-slate-400\r
                    focus:border-[var(--lumora-cyan)]\r
                    focus:ring-2\r
                    focus:ring-[rgba(16,148,192,0.12)]\r
                  `})]})]})}),a.jsxs("footer",{className:`\r
            shrink-0\r
            border-t\r
            border-slate-200\r
            bg-white\r
            px-4\r
            pb-[max(14px,env(safe-area-inset-bottom))]\r
            pt-3\r
            sm:px-6\r
            sm:pb-5\r
          `,children:[a.jsxs("div",{className:"mb-3 flex items-center justify-between gap-3",children:[a.jsxs("div",{className:`\r
                flex\r
                items-center\r
                gap-2\r
                text-sm\r
                font-bold\r
                text-slate-600\r
              `,children:[a.jsx(w2,{className:`\r
                  h-4\r
                  w-4\r
                  text-[var(--lumora-green)]\r
                `}),a.jsxs("span",{children:[P.totalItems," ",E.items]})]}),P.hasItems&&a.jsx("button",{type:"button",onClick:Z,className:`\r
                  text-xs\r
                  font-black\r
                  text-rose-600\r
                  transition\r
                  hover:text-rose-700\r
                `,children:E.clear})]}),a.jsxs("button",{type:"button",onClick:K,className:`\r
              flex\r
              h-12\r
              w-full\r
              items-center\r
              justify-center\r
              gap-2\r
              rounded-xl\r
              bg-[var(--lumora-lime)]\r
              px-4\r
              text-sm\r
              font-black\r
              text-[var(--lumora-navy-950)]\r
              shadow-[0_10px_24px_rgba(79,168,37,0.20)]\r
              transition\r
              hover:brightness-105\r
              active:scale-[0.99]\r
            `,children:[a.jsx(ko,{className:"h-5 w-5"}),a.jsx("span",{children:E.send})]})]})]})]})}function nf({icon:t,label:e,active:n,onClick:r}){return a.jsxs("button",{type:"button",onClick:r,className:["flex min-h-[84px] flex-col","items-center justify-center gap-2","rounded-2xl border px-2 py-3","text-center text-xs font-black","transition active:scale-[0.98]",n?["border-[rgba(174,221,57,0.55)]","bg-[rgba(174,221,57,0.10)]","text-[var(--lumora-navy-900)]"].join(" "):["border-slate-200","bg-white","text-slate-700","hover:border-[rgba(16,148,192,0.30)]"].join(" ")].join(" "),children:[a.jsx(t,{className:["h-5 w-5",n?"text-[var(--lumora-green)]":"text-[var(--lumora-cyan)]"].join(" ")}),a.jsx("span",{children:e}),a.jsx(Hl,{className:"h-3.5 w-3.5"})]})}function rf({icon:t,title:e,children:n}){return a.jsxs("section",{className:`\r
        rounded-2xl\r
        border\r
        border-slate-200\r
        bg-white\r
        p-4\r
      `,children:[a.jsxs("div",{className:`\r
          mb-4\r
          flex\r
          items-center\r
          gap-2\r
          border-b\r
          border-slate-100\r
          pb-3\r
        `,children:[a.jsx("div",{className:`\r
            flex\r
            h-9\r
            w-9\r
            items-center\r
            justify-center\r
            rounded-xl\r
            bg-[rgba(16,148,192,0.08)]\r
            text-[var(--lumora-cyan)]\r
          `,children:a.jsx(t,{className:"h-4 w-4"})}),a.jsx("h3",{className:`\r
            text-base\r
            font-black\r
            text-[var(--lumora-navy-900)]\r
          `,children:e})]}),n]})}function sf({title:t,deleteLabel:e,onDelete:n,children:r}){return a.jsxs("div",{className:`\r
        rounded-2xl\r
        border\r
        border-slate-200\r
        bg-[#fbfcfa]\r
        p-3.5\r
      `,children:[a.jsxs("div",{className:"mb-3 flex items-center justify-between gap-3",children:[a.jsx("p",{className:`\r
            text-sm\r
            font-black\r
            text-[var(--lumora-navy-900)]\r
          `,children:t}),a.jsx("button",{type:"button",onClick:n,"aria-label":e,className:`\r
            flex\r
            h-8\r
            w-8\r
            items-center\r
            justify-center\r
            rounded-lg\r
            text-slate-400\r
            transition\r
            hover:bg-rose-50\r
            hover:text-rose-600\r
            active:scale-95\r
          `,children:a.jsx(nI,{className:"h-4 w-4"})})]}),a.jsx("div",{className:"space-y-4",children:r})]})}function of({label:t,onClick:e}){return a.jsxs("button",{type:"button",onClick:e,className:`\r
        mt-3\r
        flex\r
        min-h-11\r
        w-full\r
        items-center\r
        justify-center\r
        gap-2\r
        rounded-xl\r
        border\r
        border-dashed\r
        border-[rgba(16,148,192,0.35)]\r
        bg-[rgba(16,148,192,0.04)]\r
        px-3\r
        text-sm\r
        font-black\r
        text-[var(--lumora-cyan)]\r
        transition\r
        hover:bg-[rgba(16,148,192,0.08)]\r
        active:scale-[0.99]\r
      `,children:[a.jsx(Hl,{className:"h-4 w-4"}),a.jsx("span",{children:t})]})}function iw({label:t,value:e,onChange:n}){const r=Zt(e);return a.jsxs("div",{className:"flex items-center justify-between gap-3",children:[a.jsx("p",{className:`\r
          text-sm\r
          font-bold\r
          text-slate-700\r
        `,children:t}),a.jsxs("div",{className:`\r
          flex\r
          items-center\r
          gap-1.5\r
          rounded-xl\r
          border\r
          border-slate-200\r
          bg-white\r
          p-1\r
        `,children:[a.jsx("button",{type:"button",onClick:()=>n(Math.max(1,r-1)),disabled:r<=1,className:`\r
            flex\r
            h-9\r
            w-9\r
            items-center\r
            justify-center\r
            rounded-lg\r
            bg-slate-100\r
            text-slate-700\r
            transition\r
            disabled:opacity-35\r
            active:scale-95\r
          `,children:a.jsx(H2,{className:"h-4 w-4"})}),a.jsx("input",{type:"number",min:"1",inputMode:"numeric",value:e,onChange:s=>{const i=s.target.value;if(i===""){n("");return}n(Zt(i))},className:`\r
            h-9\r
            w-12\r
            bg-transparent\r
            text-center\r
            text-base\r
            font-black\r
            text-[var(--lumora-navy-900)]\r
            outline-none\r
          `}),a.jsx("button",{type:"button",onClick:()=>n(r+1),className:`\r
            flex\r
            h-9\r
            w-9\r
            items-center\r
            justify-center\r
            rounded-lg\r
            bg-[var(--lumora-navy-900)]\r
            text-white\r
            transition\r
            active:scale-95\r
          `,children:a.jsx(Hl,{className:"h-4 w-4"})})]})]})}function ow({label:t,value:e,invalid:n,onChange:r}){return a.jsxs("label",{className:"block",children:[a.jsxs("span",{className:`\r
          flex\r
          items-center\r
          gap-1.5\r
          text-xs\r
          font-bold\r
          text-slate-600\r
        `,children:[a.jsx(X2,{className:"h-3.5 w-3.5"}),t]}),a.jsx("input",{type:"number",min:"0.1",step:"0.1",inputMode:"decimal",value:e,onChange:s=>r(s.target.value),placeholder:"0.0",className:["mt-1.5 h-11 w-full rounded-xl","border bg-white px-3","text-sm font-black text-slate-900","outline-none transition",n?"border-rose-400 ring-2 ring-rose-100":["border-slate-200","focus:border-[var(--lumora-cyan)]","focus:ring-2","focus:ring-[rgba(16,148,192,0.12)]"].join(" ")].join(" ")})]})}function aw({label:t,options:e,lang:n,value:r,onChange:s,columns:i="grid-cols-3"}){return a.jsxs("div",{children:[a.jsx("p",{className:`\r
          mb-2\r
          text-xs\r
          font-bold\r
          text-slate-600\r
        `,children:t}),a.jsx("div",{className:`grid gap-2 ${i}`,children:e.map(o=>{const l=o.value===r;return a.jsx("button",{type:"button",onClick:()=>s(o.value),className:["min-h-11 rounded-xl border","px-2 py-2 text-xs font-black","transition",l?["border-[rgba(174,221,57,0.65)]","bg-[rgba(174,221,57,0.12)]","text-[var(--lumora-navy-900)]"].join(" "):["border-slate-200","bg-white","text-slate-600","hover:bg-slate-50"].join(" ")].join(" "),children:Vg(n,o)},o.value)})})]})}const af={upholstery:"972502727724",carpet:"972502727724",mixed:"972502727724"},$R={sofaSeats:0,carpetCount:0,mattressCount:0,selectedServiceCount:0,totalItems:0,hasItems:!1},HR=new Set(["glass"]),oi=(t,e)=>t==="he"?e.he:t==="en"?e.en:e.ar,qR=t=>{var r,s,i;const e=((r=t==null?void 0:t.carpets)==null?void 0:r.length)>0,n=((s=t==null?void 0:t.sofas)==null?void 0:s.length)>0||((i=t==null?void 0:t.mattresses)==null?void 0:i.length)>0;return e&&n?af.mixed:e?af.carpet:af.upholstery};function WR(){const{lang:t,isRTL:e}=zt(),{records:n}=tE(),[r,s]=R.useState(!1),[i,o]=R.useState(!1);R.useEffect(()=>{const S=()=>{u(null),o(!0)};return window.addEventListener("lumora:open-order",S),()=>{window.removeEventListener("lumora:open-order",S)}},[]);const[l,u]=R.useState(null),[d,h]=R.useState($R);R.useEffect(()=>{const S=document.getElementById("services-title");if(!S)return;if(!("IntersectionObserver"in window)){s(!0);return}const v=new IntersectionObserver(([x])=>{x.isIntersecting&&(s(!0),v.unobserve(x.target))},{threshold:.18});return v.observe(S),()=>{v.disconnect()}},[]);const f=R.useMemo(()=>Z_.filter(S=>S.id!=="car"&&S.id!=="cars"&&S.id!=="carSeats"),[]),m=S=>!!S&&!HR.has(S.id),b=(S=null)=>{u(S),o(!0)},E=()=>{o(!1),u(null)},P=({order:S,message:v})=>{const C=`https://wa.me/${qR(S)}?text=${encodeURIComponent(v)}`;window.open(C,"_blank","noopener,noreferrer"),E()},j=oi(t,{ar:"خدمات في بيت الزبون",he:"שירותים בבית הלקוח",en:"Services at your location"}),_=oi(t,{ar:"شو الخدمة اللي بتحتاجها؟",he:"איזה שירות אתם צריכים?",en:"Which service do you need?"}),g=oi(t,{ar:"اختار خدمة واحدة أو اجمع أكثر من خدمة بنفس الطلب. بتقدر تضيف كل سجادة وكل فرشة بتفاصيلها لحالها.",he:"בחרו שירות אחד או שלבו כמה שירותים באותה הזמנה. ניתן להוסיף כל שטיח וכל מזרן עם הפרטים שלו.",en:"Choose one service or combine several in the same order. Each carpet and mattress can have its own details."}),w=oi(t,{ar:"جهّز طلب متعدد الخدمات",he:"בניית הזמנה עם כמה שירותים",en:"Build a multi-service order"}),I=oi(t,{ar:"كنب، سجاد وفرشات نوم في رسالة واحدة",he:"ספות, שטיחים ומזרנים בהודעה אחת",en:"Sofas, carpets, and mattresses in one message"}),O=oi(t,{ar:"عرض الطلب",he:"צפייה בהזמנה",en:"View order"}),L=oi(t,{ar:d.totalItems===1?"عنصر":"عناصر",he:"פריטים",en:d.totalItems===1?"item":"items"});return a.jsxs(a.Fragment,{children:[a.jsxs("div",{dir:e?"rtl":"ltr",className:"mx-auto w-full max-w-5xl",children:[a.jsxs("header",{id:"services-title",className:["mx-auto mb-8 max-w-3xl text-center sm:mb-10","transition-all duration-500 ease-out",r?"translate-y-0 opacity-100":"translate-y-2 opacity-0"].join(" "),children:[a.jsxs("div",{className:`\r
              inline-flex\r
              items-center\r
              gap-2\r
              rounded-full\r
              border\r
              border-[rgba(17,21,47,0.10)]\r
              bg-[#f7f9f5]\r
              px-3.5\r
              py-1.5\r
              text-xs\r
              font-extrabold\r
              text-[var(--lumora-navy-900)]\r
            `,children:[a.jsx("span",{"aria-hidden":"true",className:`\r
                h-2\r
                w-2\r
                rounded-full\r
                bg-[var(--lumora-lime)]\r
              `}),a.jsx("span",{children:j})]}),a.jsx("h2",{className:`\r
              mt-4\r
              text-[clamp(26px,6vw,40px)]\r
              font-black\r
              leading-tight\r
              tracking-tight\r
              text-[var(--lumora-navy-900)]\r
            `,children:_}),a.jsx("p",{className:`\r
              mx-auto\r
              mt-3\r
              max-w-2xl\r
              text-[15px]\r
              font-medium\r
              leading-7\r
              text-slate-600\r
              sm:text-base\r
            `,children:g})]}),a.jsx("div",{className:`\r
            grid\r
            grid-cols-1\r
            gap-5\r
            sm:grid-cols-2\r
            sm:gap-6\r
          `,children:f.map(S=>{var x;const v=m(S);return a.jsx("div",{className:"h-full",children:a.jsx(OR,{id:S.id,icon:S.icon,titleKey:S.titleKey,descriptionKey:S.descriptionKey,image:((x=n[S.id])==null?void 0:x.image)||S.image,priority:S.priority,onClick:v?()=>b(S.id):void 0,onBook:v?()=>b(S.id):void 0})},S.id)})}),a.jsxs("button",{type:"button",onClick:()=>b(),className:`\r
            group\r
            mt-7\r
            flex\r
            w-full\r
            items-center\r
            gap-3\r
            rounded-2xl\r
            border\r
            border-[rgba(16,148,192,0.18)]\r
            bg-[var(--lumora-navy-950)]\r
            px-4\r
            py-4\r
            text-start\r
            shadow-[0_16px_40px_rgba(8,12,29,0.12)]\r
            transition\r
            hover:-translate-y-0.5\r
            hover:shadow-[0_20px_48px_rgba(8,12,29,0.17)]\r
            active:translate-y-0\r
            sm:px-5\r
          `,children:[a.jsx("span",{className:`\r
              flex\r
              h-12\r
              w-12\r
              shrink-0\r
              items-center\r
              justify-center\r
              rounded-2xl\r
              bg-[rgba(174,221,57,0.12)]\r
              text-[var(--lumora-lime-light)]\r
            `,children:a.jsx(Uo,{className:"h-5 w-5"})}),a.jsxs("span",{className:"min-w-0 flex-1",children:[a.jsx("span",{className:`\r
                block\r
                text-sm\r
                font-black\r
                text-white\r
                sm:text-base\r
              `,children:w}),a.jsx("span",{className:`\r
                mt-1\r
                block\r
                text-xs\r
                font-medium\r
                leading-5\r
                text-white/60\r
                sm:text-sm\r
              `,children:I})]}),a.jsx("span",{className:`\r
              flex\r
              h-9\r
              w-9\r
              shrink-0\r
              items-center\r
              justify-center\r
              rounded-xl\r
              bg-[var(--lumora-lime)]\r
              text-[var(--lumora-navy-950)]\r
              transition\r
              group-hover:scale-105\r
            `,children:a.jsx(Hl,{className:"h-4 w-4"})})]})]}),a.jsx(BR,{isOpen:i,onClose:E,initialServiceId:l,onSummaryChange:h,onSubmit:P}),d.hasItems&&a.jsxs("button",{type:"button",dir:e?"rtl":"ltr",onClick:()=>b(),className:["fixed bottom-4 z-[9996]","flex min-h-14 items-center gap-3","rounded-2xl","border border-white/15","bg-[var(--lumora-navy-950)]","px-3.5 py-2.5","text-white","shadow-[0_16px_45px_rgba(0,0,0,0.28)]","transition","hover:-translate-y-1","active:scale-[0.98]",e?"right-4":"left-4"].join(" "),children:[a.jsxs("span",{className:`\r
              relative\r
              flex\r
              h-10\r
              w-10\r
              shrink-0\r
              items-center\r
              justify-center\r
              rounded-xl\r
              bg-[rgba(174,221,57,0.13)]\r
              text-[var(--lumora-lime-light)]\r
            `,children:[a.jsx(Uo,{className:"h-5 w-5"}),a.jsx("span",{className:`\r
                absolute\r
                -end-1.5\r
                -top-1.5\r
                flex\r
                min-h-5\r
                min-w-5\r
                items-center\r
                justify-center\r
                rounded-full\r
                bg-[var(--lumora-lime)]\r
                px-1\r
                text-[10px]\r
                font-black\r
                leading-none\r
                text-[var(--lumora-navy-950)]\r
              `,children:d.totalItems})]}),a.jsxs("span",{className:"text-start",children:[a.jsx("span",{className:`\r
                block\r
                text-xs\r
                font-black\r
                leading-tight\r
              `,children:O}),a.jsxs("span",{className:`\r
                mt-0.5\r
                block\r
                text-[10px]\r
                font-bold\r
                text-white/60\r
              `,children:[d.totalItems," ",L]})]}),a.jsx(ko,{"aria-hidden":"true",className:`\r
              h-4\r
              w-4\r
              text-[var(--lumora-lime-light)]\r
            `})]})]})}const Fg=Zd(Ce,"lumora_gallery");function GR(t,e){var i;const n=new Map;t.forEach((o,l)=>{const u="original-"+(l+1);n.set(u,{...o,id:u,rev:0})});for(const o of[...e].sort((l,u)=>l.id.localeCompare(u.id))){const l=n.get(o.id),u=o.before||(l==null?void 0:l.before),d=o.after||(l==null?void 0:l.after);u&&d&&n.set(o.id,{id:o.id,before:u,after:d,rev:o.rev})}const r=(i=e.find(o=>o.id==="display-order"))==null?void 0:i.ids,s=[];for(const o of Array.isArray(r)?r:[])n.has(o)&&(s.push(n.get(o)),n.delete(o));return[...s,...n.values()]}function KR(t){var l;const[e,n]=R.useState([]),[r,s]=R.useState("loading"),[i,o]=R.useState(0);return R.useEffect(()=>(s("loading"),Ms(Fg,{includeMetadataChanges:!0},u=>{n(u.docs.map(d=>({...d.data(),id:d.id}))),s(u.metadata.fromCache?"offline":"ready")},u=>s(u.code==="permission-denied"?"denied":"error"))),[i]),{pairs:GR(t,e),orderVersion:((l=e.find(u=>u.id==="display-order"))==null?void 0:l.rev)||0,status:r,retry:()=>o(u=>u+1)}}async function QR(t,e){const n=Ot(Fg,"display-order");await qt(Ce,async r=>{const s=(await r.get(n)).data(),i=(s==null?void 0:s.rev)||0;if(i!==e)throw new Error("ORDER_CONFLICT");r.set(n,{ids:t,rev:i+1})})}async function YR(t,e){const n=Ot(Fg,t.id);await qt(Ce,async r=>{const s=(await r.get(n)).data();if(((s==null?void 0:s.rev)||0)!==t.rev)throw new Error("CONFLICT");r.set(n,{before:e.before||(s==null?void 0:s.before)||"",after:e.after||(s==null?void 0:s.after)||"",rev:t.rev+1})})}async function zg(t){if(t.size>25*1024*1024)throw new Error("الصورة أكبر من 25 ميغابايت. اختار نسخة أصغر.");const e=URL.createObjectURL(t);try{const n=new Image;n.src=e;try{await n.decode()}catch{throw new Error("تعذّر فتح الصورة. جرّب JPG أو PNG أو WebP.")}const r=document.createElement("canvas");for(const s of[1440,1200,960,720]){const i=Math.min(1,s/Math.max(n.width,n.height));r.width=Math.max(1,Math.round(n.width*i)),r.height=Math.max(1,Math.round(n.height*i));const o=r.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,r.width,r.height),o.drawImage(n,0,0,r.width,r.height);for(const l of[.84,.72,.6]){const u=r.toDataURL("image/jpeg",l);if(u.startsWith("data:image/jpeg;base64,")&&u.length<=2e5)return u}}throw new Error("تعذّر تصغير الصورة. جرّب نسخة أصغر.")}finally{URL.revokeObjectURL(e)}}function lw(t){return t!==null&&typeof t=="object"&&"constructor"in t&&t.constructor===Object}function Ug(t,e){t===void 0&&(t={}),e===void 0&&(e={});const n=["__proto__","constructor","prototype"];Object.keys(e).filter(r=>n.indexOf(r)<0).forEach(r=>{typeof t[r]>"u"?t[r]=e[r]:lw(e[r])&&lw(t[r])&&Object.keys(e[r]).length>0&&Ug(t[r],e[r])})}const rE={body:{},addEventListener(){},removeEventListener(){},activeElement:{blur(){},nodeName:""},querySelector(){return null},querySelectorAll(){return[]},getElementById(){return null},createEvent(){return{initEvent(){}}},createElement(){return{children:[],childNodes:[],style:{},setAttribute(){},getElementsByTagName(){return[]}}},createElementNS(){return{}},importNode(){return null},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""}};function Yn(){const t=typeof document<"u"?document:{};return Ug(t,rE),t}const XR={document:rE,navigator:{userAgent:""},location:{hash:"",host:"",hostname:"",href:"",origin:"",pathname:"",protocol:"",search:""},history:{replaceState(){},pushState(){},go(){},back(){}},CustomEvent:function(){return this},addEventListener(){},removeEventListener(){},getComputedStyle(){return{getPropertyValue(){return""}}},Image(){},Date(){},screen:{},setTimeout(){},clearTimeout(){},matchMedia(){return{}},requestAnimationFrame(t){return typeof setTimeout>"u"?(t(),null):setTimeout(t,0)},cancelAnimationFrame(t){typeof setTimeout>"u"||clearTimeout(t)}};function Ct(){const t=typeof window<"u"?window:{};return Ug(t,XR),t}function JR(t){return t===void 0&&(t=""),t.trim().split(" ").filter(e=>!!e.trim())}function ZR(t){const e=t;Object.keys(e).forEach(n=>{try{e[n]=null}catch{}try{delete e[n]}catch{}})}function sE(t,e){return e===void 0&&(e=0),setTimeout(t,e)}function gd(){return Date.now()}function e4(t){const e=Ct();let n;return e.getComputedStyle&&(n=e.getComputedStyle(t,null)),!n&&t.currentStyle&&(n=t.currentStyle),n||(n=t.style),n}function t4(t,e){e===void 0&&(e="x");const n=Ct();let r,s,i;const o=e4(t);return n.WebKitCSSMatrix?(s=o.transform||o.webkitTransform,s.split(",").length>6&&(s=s.split(", ").map(l=>l.replace(",",".")).join(", ")),i=new n.WebKitCSSMatrix(s==="none"?"":s)):(i=o.MozTransform||o.OTransform||o.MsTransform||o.msTransform||o.transform||o.getPropertyValue("transform").replace("translate(","matrix(1, 0, 0, 1,"),r=i.toString().split(",")),e==="x"&&(n.WebKitCSSMatrix?s=i.m41:r.length===16?s=parseFloat(r[12]):s=parseFloat(r[4])),e==="y"&&(n.WebKitCSSMatrix?s=i.m42:r.length===16?s=parseFloat(r[13]):s=parseFloat(r[5])),s||0}function qc(t){return typeof t=="object"&&t!==null&&t.constructor&&Object.prototype.toString.call(t).slice(8,-1)==="Object"}function n4(t){return typeof window<"u"&&typeof window.HTMLElement<"u"?t instanceof HTMLElement:t&&(t.nodeType===1||t.nodeType===11)}function pn(){const t=Object(arguments.length<=0?void 0:arguments[0]),e=["__proto__","constructor","prototype"];for(let n=1;n<arguments.length;n+=1){const r=n<0||arguments.length<=n?void 0:arguments[n];if(r!=null&&!n4(r)){const s=Object.keys(Object(r)).filter(i=>e.indexOf(i)<0);for(let i=0,o=s.length;i<o;i+=1){const l=s[i],u=Object.getOwnPropertyDescriptor(r,l);u!==void 0&&u.enumerable&&(qc(t[l])&&qc(r[l])?r[l].__swiper__?t[l]=r[l]:pn(t[l],r[l]):!qc(t[l])&&qc(r[l])?(t[l]={},r[l].__swiper__?t[l]=r[l]:pn(t[l],r[l])):t[l]=r[l])}}}return t}function Wc(t,e,n){t.style.setProperty(e,n)}function iE(t){let{swiper:e,targetPosition:n,side:r}=t;const s=Ct(),i=-e.translate;let o=null,l;const u=e.params.speed;e.wrapperEl.style.scrollSnapType="none",s.cancelAnimationFrame(e.cssModeFrameID);const d=n>i?"next":"prev",h=(m,b)=>d==="next"&&m>=b||d==="prev"&&m<=b,f=()=>{l=new Date().getTime(),o===null&&(o=l);const m=Math.max(Math.min((l-o)/u,1),0),b=.5-Math.cos(m*Math.PI)/2;let E=i+b*(n-i);if(h(E,n)&&(E=n),e.wrapperEl.scrollTo({[r]:E}),h(E,n)){e.wrapperEl.style.overflow="hidden",e.wrapperEl.style.scrollSnapType="",setTimeout(()=>{e.wrapperEl.style.overflow="",e.wrapperEl.scrollTo({[r]:E})}),s.cancelAnimationFrame(e.cssModeFrameID);return}e.cssModeFrameID=s.requestAnimationFrame(f)};f()}function cr(t,e){e===void 0&&(e="");const n=Ct(),r=[...t.children];return n.HTMLSlotElement&&t instanceof HTMLSlotElement&&r.push(...t.assignedElements()),e?r.filter(s=>s.matches(e)):r}function r4(t,e){const n=[e];for(;n.length>0;){const r=n.shift();if(t===r)return!0;n.push(...r.children,...r.shadowRoot?r.shadowRoot.children:[],...r.assignedElements?r.assignedElements():[])}}function s4(t,e){const n=Ct();let r=e.contains(t);return!r&&n.HTMLSlotElement&&e instanceof HTMLSlotElement&&(r=[...e.assignedElements()].includes(t),r||(r=r4(t,e))),r}function yd(t){try{console.warn(t);return}catch{}}function Dl(t,e){e===void 0&&(e=[]);const n=document.createElement(t);return n.classList.add(...Array.isArray(e)?e:JR(e)),n}function i4(t){const e=Ct(),n=Yn(),r=t.getBoundingClientRect(),s=n.body,i=t.clientTop||s.clientTop||0,o=t.clientLeft||s.clientLeft||0,l=t===e?e.scrollY:t.scrollTop,u=t===e?e.scrollX:t.scrollLeft;return{top:r.top+l-i,left:r.left+u-o}}function o4(t,e){const n=[];for(;t.previousElementSibling;){const r=t.previousElementSibling;e?r.matches(e)&&n.push(r):n.push(r),t=r}return n}function a4(t,e){const n=[];for(;t.nextElementSibling;){const r=t.nextElementSibling;e?r.matches(e)&&n.push(r):n.push(r),t=r}return n}function ws(t,e){return Ct().getComputedStyle(t,null).getPropertyValue(e)}function Ol(t){let e=t,n;if(e){for(n=0;(e=e.previousSibling)!==null;)e.nodeType===1&&(n+=1);return n}}function vd(t,e){const n=[];let r=t.parentElement;for(;r;)e?r.matches(e)&&n.push(r):n.push(r),r=r.parentElement;return n}function qp(t,e,n){const r=Ct();return n?t[e==="width"?"offsetWidth":"offsetHeight"]+parseFloat(r.getComputedStyle(t,null).getPropertyValue(e==="width"?"margin-right":"margin-top"))+parseFloat(r.getComputedStyle(t,null).getPropertyValue(e==="width"?"margin-left":"margin-bottom")):t.offsetWidth}function Me(t){return(Array.isArray(t)?t:[t]).filter(e=>!!e)}function Vl(t,e){e===void 0&&(e=""),typeof trustedTypes<"u"?t.innerHTML=trustedTypes.createPolicy("html",{createHTML:n=>n}).createHTML(e):t.innerHTML=e}let lf;function l4(){const t=Ct(),e=Yn();return{smoothScroll:e.documentElement&&e.documentElement.style&&"scrollBehavior"in e.documentElement.style,touch:!!("ontouchstart"in t||t.DocumentTouch&&e instanceof t.DocumentTouch)}}function oE(){return lf||(lf=l4()),lf}let cf;function c4(t){let{userAgent:e}=t===void 0?{}:t;const n=oE(),r=Ct(),s=r.navigator.platform,i=e||r.navigator.userAgent,o={ios:!1,android:!1},l=r.screen.width,u=r.screen.height,d=i.match(/(Android);?[\s\/]+([\d.]+)?/);let h=i.match(/(iPad).*OS\s([\d_]+)/);const f=i.match(/(iPod)(.*OS\s([\d_]+))?/),m=!h&&i.match(/(iPhone\sOS|iOS)\s([\d_]+)/),b=s==="Win32";let E=s==="MacIntel";const P=["1024x1366","1366x1024","834x1194","1194x834","834x1112","1112x834","768x1024","1024x768","820x1180","1180x820","810x1080","1080x810"];return!h&&E&&n.touch&&P.indexOf(`${l}x${u}`)>=0&&(h=i.match(/(Version)\/([\d.]+)/),h||(h=[0,1,"13_0_0"]),E=!1),d&&!b&&(o.os="android",o.android=!0),(h||m||f)&&(o.os="ios",o.ios=!0),o}function aE(t){return t===void 0&&(t={}),cf||(cf=c4(t)),cf}let uf;function u4(){const t=Ct(),e=aE();let n=!1;function r(){const l=t.navigator.userAgent.toLowerCase();return l.indexOf("safari")>=0&&l.indexOf("chrome")<0&&l.indexOf("android")<0}if(r()){const l=String(t.navigator.userAgent);if(l.includes("Version/")){const[u,d]=l.split("Version/")[1].split(" ")[0].split(".").map(h=>Number(h));n=u<16||u===16&&d<2}}const s=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(t.navigator.userAgent),i=r(),o=i||s&&e.ios;return{isSafari:n||i,needPerspectiveFix:n,need3dFix:o,isWebView:s}}function lE(){return uf||(uf=u4()),uf}function d4(t){let{swiper:e,on:n,emit:r}=t;const s=Ct();let i=null,o=null;const l=()=>{!e||e.destroyed||!e.initialized||(r("beforeResize"),r("resize"))},u=()=>{!e||e.destroyed||!e.initialized||(i=new ResizeObserver(f=>{o=s.requestAnimationFrame(()=>{const{width:m,height:b}=e;let E=m,P=b;f.forEach(j=>{let{contentBoxSize:_,contentRect:g,target:w}=j;w&&w!==e.el||(E=g?g.width:(_[0]||_).inlineSize,P=g?g.height:(_[0]||_).blockSize)}),(E!==m||P!==b)&&l()})}),i.observe(e.el))},d=()=>{o&&s.cancelAnimationFrame(o),i&&i.unobserve&&e.el&&(i.unobserve(e.el),i=null)},h=()=>{!e||e.destroyed||!e.initialized||r("orientationchange")};n("init",()=>{if(e.params.resizeObserver&&typeof s.ResizeObserver<"u"){u();return}s.addEventListener("resize",l),s.addEventListener("orientationchange",h)}),n("destroy",()=>{d(),s.removeEventListener("resize",l),s.removeEventListener("orientationchange",h)})}function h4(t){let{swiper:e,extendParams:n,on:r,emit:s}=t;const i=[],o=Ct(),l=function(h,f){f===void 0&&(f={});const m=o.MutationObserver||o.WebkitMutationObserver,b=new m(E=>{if(e.__preventObserver__)return;if(E.length===1){s("observerUpdate",E[0]);return}const P=function(){s("observerUpdate",E[0])};o.requestAnimationFrame?o.requestAnimationFrame(P):o.setTimeout(P,0)});b.observe(h,{attributes:typeof f.attributes>"u"?!0:f.attributes,childList:e.isElement||(typeof f.childList>"u"?!0:f).childList,characterData:typeof f.characterData>"u"?!0:f.characterData}),i.push(b)},u=()=>{if(e.params.observer){if(e.params.observeParents){const h=vd(e.hostEl);for(let f=0;f<h.length;f+=1)l(h[f])}l(e.hostEl,{childList:e.params.observeSlideChildren}),l(e.wrapperEl,{attributes:!1})}},d=()=>{i.forEach(h=>{h.disconnect()}),i.splice(0,i.length)};n({observer:!1,observeParents:!1,observeSlideChildren:!1}),r("init",u),r("destroy",d)}var f4={on(t,e,n){const r=this;if(!r.eventsListeners||r.destroyed||typeof e!="function")return r;const s=n?"unshift":"push";return t.split(" ").forEach(i=>{r.eventsListeners[i]||(r.eventsListeners[i]=[]),r.eventsListeners[i][s](e)}),r},once(t,e,n){const r=this;if(!r.eventsListeners||r.destroyed||typeof e!="function")return r;function s(){r.off(t,s),s.__emitterProxy&&delete s.__emitterProxy;for(var i=arguments.length,o=new Array(i),l=0;l<i;l++)o[l]=arguments[l];e.apply(r,o)}return s.__emitterProxy=e,r.on(t,s,n)},onAny(t,e){const n=this;if(!n.eventsListeners||n.destroyed||typeof t!="function")return n;const r=e?"unshift":"push";return n.eventsAnyListeners.indexOf(t)<0&&n.eventsAnyListeners[r](t),n},offAny(t){const e=this;if(!e.eventsListeners||e.destroyed||!e.eventsAnyListeners)return e;const n=e.eventsAnyListeners.indexOf(t);return n>=0&&e.eventsAnyListeners.splice(n,1),e},off(t,e){const n=this;return!n.eventsListeners||n.destroyed||!n.eventsListeners||t.split(" ").forEach(r=>{typeof e>"u"?n.eventsListeners[r]=[]:n.eventsListeners[r]&&n.eventsListeners[r].forEach((s,i)=>{(s===e||s.__emitterProxy&&s.__emitterProxy===e)&&n.eventsListeners[r].splice(i,1)})}),n},emit(){const t=this;if(!t.eventsListeners||t.destroyed||!t.eventsListeners)return t;let e,n,r;for(var s=arguments.length,i=new Array(s),o=0;o<s;o++)i[o]=arguments[o];return typeof i[0]=="string"||Array.isArray(i[0])?(e=i[0],n=i.slice(1,i.length),r=t):(e=i[0].events,n=i[0].data,r=i[0].context||t),n.unshift(r),(Array.isArray(e)?e:e.split(" ")).forEach(u=>{t.eventsAnyListeners&&t.eventsAnyListeners.length&&t.eventsAnyListeners.forEach(d=>{d.apply(r,[u,...n])}),t.eventsListeners&&t.eventsListeners[u]&&t.eventsListeners[u].forEach(d=>{d.apply(r,n)})}),t}};function p4(){const t=this;let e,n;const r=t.el;typeof t.params.width<"u"&&t.params.width!==null?e=t.params.width:e=r.clientWidth,typeof t.params.height<"u"&&t.params.height!==null?n=t.params.height:n=r.clientHeight,!(e===0&&t.isHorizontal()||n===0&&t.isVertical())&&(e=e-parseInt(ws(r,"padding-left")||0,10)-parseInt(ws(r,"padding-right")||0,10),n=n-parseInt(ws(r,"padding-top")||0,10)-parseInt(ws(r,"padding-bottom")||0,10),Number.isNaN(e)&&(e=0),Number.isNaN(n)&&(n=0),Object.assign(t,{width:e,height:n,size:t.isHorizontal()?e:n}))}function m4(){const t=this;function e(C,N){return parseFloat(C.getPropertyValue(t.getDirectionLabel(N))||0)}const n=t.params,{wrapperEl:r,slidesEl:s,size:i,rtlTranslate:o,wrongRTL:l}=t,u=t.virtual&&n.virtual.enabled,d=u?t.virtual.slides.length:t.slides.length,h=cr(s,`.${t.params.slideClass}, swiper-slide`),f=u?t.virtual.slides.length:h.length;let m=[];const b=[],E=[];let P=n.slidesOffsetBefore;typeof P=="function"&&(P=n.slidesOffsetBefore.call(t));let j=n.slidesOffsetAfter;typeof j=="function"&&(j=n.slidesOffsetAfter.call(t));const _=t.snapGrid.length,g=t.slidesGrid.length;let w=n.spaceBetween,I=-P,O=0,L=0;if(typeof i>"u")return;typeof w=="string"&&w.indexOf("%")>=0?w=parseFloat(w.replace("%",""))/100*i:typeof w=="string"&&(w=parseFloat(w)),t.virtualSize=-w,h.forEach(C=>{o?C.style.marginLeft="":C.style.marginRight="",C.style.marginBottom="",C.style.marginTop=""}),n.centeredSlides&&n.cssMode&&(Wc(r,"--swiper-centered-offset-before",""),Wc(r,"--swiper-centered-offset-after",""));const S=n.grid&&n.grid.rows>1&&t.grid;S?t.grid.initSlides(h):t.grid&&t.grid.unsetSlides();let v;const x=n.slidesPerView==="auto"&&n.breakpoints&&Object.keys(n.breakpoints).filter(C=>typeof n.breakpoints[C].slidesPerView<"u").length>0;for(let C=0;C<f;C+=1){v=0;let N;if(h[C]&&(N=h[C]),S&&t.grid.updateSlide(C,N,h),!(h[C]&&ws(N,"display")==="none")){if(n.slidesPerView==="auto"){x&&(h[C].style[t.getDirectionLabel("width")]="");const M=getComputedStyle(N),k=N.style.transform,K=N.style.webkitTransform;if(k&&(N.style.transform="none"),K&&(N.style.webkitTransform="none"),n.roundLengths)v=t.isHorizontal()?qp(N,"width",!0):qp(N,"height",!0);else{const Z=e(M,"width"),U=e(M,"padding-left"),z=e(M,"padding-right"),D=e(M,"margin-left"),V=e(M,"margin-right"),G=M.getPropertyValue("box-sizing");if(G&&G==="border-box")v=Z+D+V;else{const{clientWidth:W,offsetWidth:te}=N;v=Z+U+z+D+V+(te-W)}}k&&(N.style.transform=k),K&&(N.style.webkitTransform=K),n.roundLengths&&(v=Math.floor(v))}else v=(i-(n.slidesPerView-1)*w)/n.slidesPerView,n.roundLengths&&(v=Math.floor(v)),h[C]&&(h[C].style[t.getDirectionLabel("width")]=`${v}px`);h[C]&&(h[C].swiperSlideSize=v),E.push(v),n.centeredSlides?(I=I+v/2+O/2+w,O===0&&C!==0&&(I=I-i/2-w),C===0&&(I=I-i/2-w),Math.abs(I)<1/1e3&&(I=0),n.roundLengths&&(I=Math.floor(I)),L%n.slidesPerGroup===0&&m.push(I),b.push(I)):(n.roundLengths&&(I=Math.floor(I)),(L-Math.min(t.params.slidesPerGroupSkip,L))%t.params.slidesPerGroup===0&&m.push(I),b.push(I),I=I+v+w),t.virtualSize+=v+w,O=v,L+=1}}if(t.virtualSize=Math.max(t.virtualSize,i)+j,o&&l&&(n.effect==="slide"||n.effect==="coverflow")&&(r.style.width=`${t.virtualSize+w}px`),n.setWrapperSize&&(r.style[t.getDirectionLabel("width")]=`${t.virtualSize+w}px`),S&&t.grid.updateWrapperSize(v,m),!n.centeredSlides){const C=[];for(let N=0;N<m.length;N+=1){let M=m[N];n.roundLengths&&(M=Math.floor(M)),m[N]<=t.virtualSize-i&&C.push(M)}m=C,Math.floor(t.virtualSize-i)-Math.floor(m[m.length-1])>1&&m.push(t.virtualSize-i)}if(u&&n.loop){const C=E[0]+w;if(n.slidesPerGroup>1){const N=Math.ceil((t.virtual.slidesBefore+t.virtual.slidesAfter)/n.slidesPerGroup),M=C*n.slidesPerGroup;for(let k=0;k<N;k+=1)m.push(m[m.length-1]+M)}for(let N=0;N<t.virtual.slidesBefore+t.virtual.slidesAfter;N+=1)n.slidesPerGroup===1&&m.push(m[m.length-1]+C),b.push(b[b.length-1]+C),t.virtualSize+=C}if(m.length===0&&(m=[0]),w!==0){const C=t.isHorizontal()&&o?"marginLeft":t.getDirectionLabel("marginRight");h.filter((N,M)=>!n.cssMode||n.loop?!0:M!==h.length-1).forEach(N=>{N.style[C]=`${w}px`})}if(n.centeredSlides&&n.centeredSlidesBounds){let C=0;E.forEach(M=>{C+=M+(w||0)}),C-=w;const N=C>i?C-i:0;m=m.map(M=>M<=0?-P:M>N?N+j:M)}if(n.centerInsufficientSlides){let C=0;E.forEach(M=>{C+=M+(w||0)}),C-=w;const N=(n.slidesOffsetBefore||0)+(n.slidesOffsetAfter||0);if(C+N<i){const M=(i-C-N)/2;m.forEach((k,K)=>{m[K]=k-M}),b.forEach((k,K)=>{b[K]=k+M})}}if(Object.assign(t,{slides:h,snapGrid:m,slidesGrid:b,slidesSizesGrid:E}),n.centeredSlides&&n.cssMode&&!n.centeredSlidesBounds){Wc(r,"--swiper-centered-offset-before",`${-m[0]}px`),Wc(r,"--swiper-centered-offset-after",`${t.size/2-E[E.length-1]/2}px`);const C=-t.snapGrid[0],N=-t.slidesGrid[0];t.snapGrid=t.snapGrid.map(M=>M+C),t.slidesGrid=t.slidesGrid.map(M=>M+N)}if(f!==d&&t.emit("slidesLengthChange"),m.length!==_&&(t.params.watchOverflow&&t.checkOverflow(),t.emit("snapGridLengthChange")),b.length!==g&&t.emit("slidesGridLengthChange"),n.watchSlidesProgress&&t.updateSlidesOffset(),t.emit("slidesUpdated"),!u&&!n.cssMode&&(n.effect==="slide"||n.effect==="fade")){const C=`${n.containerModifierClass}backface-hidden`,N=t.el.classList.contains(C);f<=n.maxBackfaceHiddenSlides?N||t.el.classList.add(C):N&&t.el.classList.remove(C)}}function g4(t){const e=this,n=[],r=e.virtual&&e.params.virtual.enabled;let s=0,i;typeof t=="number"?e.setTransition(t):t===!0&&e.setTransition(e.params.speed);const o=l=>r?e.slides[e.getSlideIndexByData(l)]:e.slides[l];if(e.params.slidesPerView!=="auto"&&e.params.slidesPerView>1)if(e.params.centeredSlides)(e.visibleSlides||[]).forEach(l=>{n.push(l)});else for(i=0;i<Math.ceil(e.params.slidesPerView);i+=1){const l=e.activeIndex+i;if(l>e.slides.length&&!r)break;n.push(o(l))}else n.push(o(e.activeIndex));for(i=0;i<n.length;i+=1)if(typeof n[i]<"u"){const l=n[i].offsetHeight;s=l>s?l:s}(s||s===0)&&(e.wrapperEl.style.height=`${s}px`)}function y4(){const t=this,e=t.slides,n=t.isElement?t.isHorizontal()?t.wrapperEl.offsetLeft:t.wrapperEl.offsetTop:0;for(let r=0;r<e.length;r+=1)e[r].swiperSlideOffset=(t.isHorizontal()?e[r].offsetLeft:e[r].offsetTop)-n-t.cssOverflowAdjustment()}const cw=(t,e,n)=>{e&&!t.classList.contains(n)?t.classList.add(n):!e&&t.classList.contains(n)&&t.classList.remove(n)};function v4(t){t===void 0&&(t=this&&this.translate||0);const e=this,n=e.params,{slides:r,rtlTranslate:s,snapGrid:i}=e;if(r.length===0)return;typeof r[0].swiperSlideOffset>"u"&&e.updateSlidesOffset();let o=-t;s&&(o=t),e.visibleSlidesIndexes=[],e.visibleSlides=[];let l=n.spaceBetween;typeof l=="string"&&l.indexOf("%")>=0?l=parseFloat(l.replace("%",""))/100*e.size:typeof l=="string"&&(l=parseFloat(l));for(let u=0;u<r.length;u+=1){const d=r[u];let h=d.swiperSlideOffset;n.cssMode&&n.centeredSlides&&(h-=r[0].swiperSlideOffset);const f=(o+(n.centeredSlides?e.minTranslate():0)-h)/(d.swiperSlideSize+l),m=(o-i[0]+(n.centeredSlides?e.minTranslate():0)-h)/(d.swiperSlideSize+l),b=-(o-h),E=b+e.slidesSizesGrid[u],P=b>=0&&b<=e.size-e.slidesSizesGrid[u],j=b>=0&&b<e.size-1||E>1&&E<=e.size||b<=0&&E>=e.size;j&&(e.visibleSlides.push(d),e.visibleSlidesIndexes.push(u)),cw(d,j,n.slideVisibleClass),cw(d,P,n.slideFullyVisibleClass),d.progress=s?-f:f,d.originalProgress=s?-m:m}}function w4(t){const e=this;if(typeof t>"u"){const h=e.rtlTranslate?-1:1;t=e&&e.translate&&e.translate*h||0}const n=e.params,r=e.maxTranslate()-e.minTranslate();let{progress:s,isBeginning:i,isEnd:o,progressLoop:l}=e;const u=i,d=o;if(r===0)s=0,i=!0,o=!0;else{s=(t-e.minTranslate())/r;const h=Math.abs(t-e.minTranslate())<1,f=Math.abs(t-e.maxTranslate())<1;i=h||s<=0,o=f||s>=1,h&&(s=0),f&&(s=1)}if(n.loop){const h=e.getSlideIndexByData(0),f=e.getSlideIndexByData(e.slides.length-1),m=e.slidesGrid[h],b=e.slidesGrid[f],E=e.slidesGrid[e.slidesGrid.length-1],P=Math.abs(t);P>=m?l=(P-m)/E:l=(P+E-b)/E,l>1&&(l-=1)}Object.assign(e,{progress:s,progressLoop:l,isBeginning:i,isEnd:o}),(n.watchSlidesProgress||n.centeredSlides&&n.autoHeight)&&e.updateSlidesProgress(t),i&&!u&&e.emit("reachBeginning toEdge"),o&&!d&&e.emit("reachEnd toEdge"),(u&&!i||d&&!o)&&e.emit("fromEdge"),e.emit("progress",s)}const df=(t,e,n)=>{e&&!t.classList.contains(n)?t.classList.add(n):!e&&t.classList.contains(n)&&t.classList.remove(n)};function x4(){const t=this,{slides:e,params:n,slidesEl:r,activeIndex:s}=t,i=t.virtual&&n.virtual.enabled,o=t.grid&&n.grid&&n.grid.rows>1,l=f=>cr(r,`.${n.slideClass}${f}, swiper-slide${f}`)[0];let u,d,h;if(i)if(n.loop){let f=s-t.virtual.slidesBefore;f<0&&(f=t.virtual.slides.length+f),f>=t.virtual.slides.length&&(f-=t.virtual.slides.length),u=l(`[data-swiper-slide-index="${f}"]`)}else u=l(`[data-swiper-slide-index="${s}"]`);else o?(u=e.find(f=>f.column===s),h=e.find(f=>f.column===s+1),d=e.find(f=>f.column===s-1)):u=e[s];u&&(o||(h=a4(u,`.${n.slideClass}, swiper-slide`)[0],n.loop&&!h&&(h=e[0]),d=o4(u,`.${n.slideClass}, swiper-slide`)[0],n.loop&&!d===0&&(d=e[e.length-1]))),e.forEach(f=>{df(f,f===u,n.slideActiveClass),df(f,f===h,n.slideNextClass),df(f,f===d,n.slidePrevClass)}),t.emitSlidesClasses()}const wu=(t,e)=>{if(!t||t.destroyed||!t.params)return;const n=()=>t.isElement?"swiper-slide":`.${t.params.slideClass}`,r=e.closest(n());if(r){let s=r.querySelector(`.${t.params.lazyPreloaderClass}`);!s&&t.isElement&&(r.shadowRoot?s=r.shadowRoot.querySelector(`.${t.params.lazyPreloaderClass}`):requestAnimationFrame(()=>{r.shadowRoot&&(s=r.shadowRoot.querySelector(`.${t.params.lazyPreloaderClass}`),s&&s.remove())})),s&&s.remove()}},hf=(t,e)=>{if(!t.slides[e])return;const n=t.slides[e].querySelector('[loading="lazy"]');n&&n.removeAttribute("loading")},Wp=t=>{if(!t||t.destroyed||!t.params)return;let e=t.params.lazyPreloadPrevNext;const n=t.slides.length;if(!n||!e||e<0)return;e=Math.min(e,n);const r=t.params.slidesPerView==="auto"?t.slidesPerViewDynamic():Math.ceil(t.params.slidesPerView),s=t.activeIndex;if(t.params.grid&&t.params.grid.rows>1){const o=s,l=[o-e];l.push(...Array.from({length:e}).map((u,d)=>o+r+d)),t.slides.forEach((u,d)=>{l.includes(u.column)&&hf(t,d)});return}const i=s+r-1;if(t.params.rewind||t.params.loop)for(let o=s-e;o<=i+e;o+=1){const l=(o%n+n)%n;(l<s||l>i)&&hf(t,l)}else for(let o=Math.max(s-e,0);o<=Math.min(i+e,n-1);o+=1)o!==s&&(o>i||o<s)&&hf(t,o)};function b4(t){const{slidesGrid:e,params:n}=t,r=t.rtlTranslate?t.translate:-t.translate;let s;for(let i=0;i<e.length;i+=1)typeof e[i+1]<"u"?r>=e[i]&&r<e[i+1]-(e[i+1]-e[i])/2?s=i:r>=e[i]&&r<e[i+1]&&(s=i+1):r>=e[i]&&(s=i);return n.normalizeSlideIndex&&(s<0||typeof s>"u")&&(s=0),s}function _4(t){const e=this,n=e.rtlTranslate?e.translate:-e.translate,{snapGrid:r,params:s,activeIndex:i,realIndex:o,snapIndex:l}=e;let u=t,d;const h=b=>{let E=b-e.virtual.slidesBefore;return E<0&&(E=e.virtual.slides.length+E),E>=e.virtual.slides.length&&(E-=e.virtual.slides.length),E};if(typeof u>"u"&&(u=b4(e)),r.indexOf(n)>=0)d=r.indexOf(n);else{const b=Math.min(s.slidesPerGroupSkip,u);d=b+Math.floor((u-b)/s.slidesPerGroup)}if(d>=r.length&&(d=r.length-1),u===i&&!e.params.loop){d!==l&&(e.snapIndex=d,e.emit("snapIndexChange"));return}if(u===i&&e.params.loop&&e.virtual&&e.params.virtual.enabled){e.realIndex=h(u);return}const f=e.grid&&s.grid&&s.grid.rows>1;let m;if(e.virtual&&s.virtual.enabled&&s.loop)m=h(u);else if(f){const b=e.slides.find(P=>P.column===u);let E=parseInt(b.getAttribute("data-swiper-slide-index"),10);Number.isNaN(E)&&(E=Math.max(e.slides.indexOf(b),0)),m=Math.floor(E/s.grid.rows)}else if(e.slides[u]){const b=e.slides[u].getAttribute("data-swiper-slide-index");b?m=parseInt(b,10):m=u}else m=u;Object.assign(e,{previousSnapIndex:l,snapIndex:d,previousRealIndex:o,realIndex:m,previousIndex:i,activeIndex:u}),e.initialized&&Wp(e),e.emit("activeIndexChange"),e.emit("snapIndexChange"),(e.initialized||e.params.runCallbacksOnInit)&&(o!==m&&e.emit("realIndexChange"),e.emit("slideChange"))}function E4(t,e){const n=this,r=n.params;let s=t.closest(`.${r.slideClass}, swiper-slide`);!s&&n.isElement&&e&&e.length>1&&e.includes(t)&&[...e.slice(e.indexOf(t)+1,e.length)].forEach(l=>{!s&&l.matches&&l.matches(`.${r.slideClass}, swiper-slide`)&&(s=l)});let i=!1,o;if(s){for(let l=0;l<n.slides.length;l+=1)if(n.slides[l]===s){i=!0,o=l;break}}if(s&&i)n.clickedSlide=s,n.virtual&&n.params.virtual.enabled?n.clickedIndex=parseInt(s.getAttribute("data-swiper-slide-index"),10):n.clickedIndex=o;else{n.clickedSlide=void 0,n.clickedIndex=void 0;return}r.slideToClickedSlide&&n.clickedIndex!==void 0&&n.clickedIndex!==n.activeIndex&&n.slideToClickedSlide()}var S4={updateSize:p4,updateSlides:m4,updateAutoHeight:g4,updateSlidesOffset:y4,updateSlidesProgress:v4,updateProgress:w4,updateSlidesClasses:x4,updateActiveIndex:_4,updateClickedSlide:E4};function T4(t){t===void 0&&(t=this.isHorizontal()?"x":"y");const e=this,{params:n,rtlTranslate:r,translate:s,wrapperEl:i}=e;if(n.virtualTranslate)return r?-s:s;if(n.cssMode)return s;let o=t4(i,t);return o+=e.cssOverflowAdjustment(),r&&(o=-o),o||0}function I4(t,e){const n=this,{rtlTranslate:r,params:s,wrapperEl:i,progress:o}=n;let l=0,u=0;const d=0;n.isHorizontal()?l=r?-t:t:u=t,s.roundLengths&&(l=Math.floor(l),u=Math.floor(u)),n.previousTranslate=n.translate,n.translate=n.isHorizontal()?l:u,s.cssMode?i[n.isHorizontal()?"scrollLeft":"scrollTop"]=n.isHorizontal()?-l:-u:s.virtualTranslate||(n.isHorizontal()?l-=n.cssOverflowAdjustment():u-=n.cssOverflowAdjustment(),i.style.transform=`translate3d(${l}px, ${u}px, ${d}px)`);let h;const f=n.maxTranslate()-n.minTranslate();f===0?h=0:h=(t-n.minTranslate())/f,h!==o&&n.updateProgress(t),n.emit("setTranslate",n.translate,e)}function k4(){return-this.snapGrid[0]}function C4(){return-this.snapGrid[this.snapGrid.length-1]}function N4(t,e,n,r,s){t===void 0&&(t=0),e===void 0&&(e=this.params.speed),n===void 0&&(n=!0),r===void 0&&(r=!0);const i=this,{params:o,wrapperEl:l}=i;if(i.animating&&o.preventInteractionOnTransition)return!1;const u=i.minTranslate(),d=i.maxTranslate();let h;if(r&&t>u?h=u:r&&t<d?h=d:h=t,i.updateProgress(h),o.cssMode){const f=i.isHorizontal();if(e===0)l[f?"scrollLeft":"scrollTop"]=-h;else{if(!i.support.smoothScroll)return iE({swiper:i,targetPosition:-h,side:f?"left":"top"}),!0;l.scrollTo({[f?"left":"top"]:-h,behavior:"smooth"})}return!0}return e===0?(i.setTransition(0),i.setTranslate(h),n&&(i.emit("beforeTransitionStart",e,s),i.emit("transitionEnd"))):(i.setTransition(e),i.setTranslate(h),n&&(i.emit("beforeTransitionStart",e,s),i.emit("transitionStart")),i.animating||(i.animating=!0,i.onTranslateToWrapperTransitionEnd||(i.onTranslateToWrapperTransitionEnd=function(m){!i||i.destroyed||m.target===this&&(i.wrapperEl.removeEventListener("transitionend",i.onTranslateToWrapperTransitionEnd),i.onTranslateToWrapperTransitionEnd=null,delete i.onTranslateToWrapperTransitionEnd,i.animating=!1,n&&i.emit("transitionEnd"))}),i.wrapperEl.addEventListener("transitionend",i.onTranslateToWrapperTransitionEnd))),!0}var A4={getTranslate:T4,setTranslate:I4,minTranslate:k4,maxTranslate:C4,translateTo:N4};function P4(t,e){const n=this;n.params.cssMode||(n.wrapperEl.style.transitionDuration=`${t}ms`,n.wrapperEl.style.transitionDelay=t===0?"0ms":""),n.emit("setTransition",t,e)}function cE(t){let{swiper:e,runCallbacks:n,direction:r,step:s}=t;const{activeIndex:i,previousIndex:o}=e;let l=r;l||(i>o?l="next":i<o?l="prev":l="reset"),e.emit(`transition${s}`),n&&l==="reset"?e.emit(`slideResetTransition${s}`):n&&i!==o&&(e.emit(`slideChangeTransition${s}`),l==="next"?e.emit(`slideNextTransition${s}`):e.emit(`slidePrevTransition${s}`))}function j4(t,e){t===void 0&&(t=!0);const n=this,{params:r}=n;r.cssMode||(r.autoHeight&&n.updateAutoHeight(),cE({swiper:n,runCallbacks:t,direction:e,step:"Start"}))}function R4(t,e){t===void 0&&(t=!0);const n=this,{params:r}=n;n.animating=!1,!r.cssMode&&(n.setTransition(0),cE({swiper:n,runCallbacks:t,direction:e,step:"End"}))}var M4={setTransition:P4,transitionStart:j4,transitionEnd:R4};function L4(t,e,n,r,s){t===void 0&&(t=0),n===void 0&&(n=!0),typeof t=="string"&&(t=parseInt(t,10));const i=this;let o=t;o<0&&(o=0);const{params:l,snapGrid:u,slidesGrid:d,previousIndex:h,activeIndex:f,rtlTranslate:m,wrapperEl:b,enabled:E}=i;if(!E&&!r&&!s||i.destroyed||i.animating&&l.preventInteractionOnTransition)return!1;typeof e>"u"&&(e=i.params.speed);const P=Math.min(i.params.slidesPerGroupSkip,o);let j=P+Math.floor((o-P)/i.params.slidesPerGroup);j>=u.length&&(j=u.length-1);const _=-u[j];if(l.normalizeSlideIndex)for(let S=0;S<d.length;S+=1){const v=-Math.floor(_*100),x=Math.floor(d[S]*100),C=Math.floor(d[S+1]*100);typeof d[S+1]<"u"?v>=x&&v<C-(C-x)/2?o=S:v>=x&&v<C&&(o=S+1):v>=x&&(o=S)}if(i.initialized&&o!==f&&(!i.allowSlideNext&&(m?_>i.translate&&_>i.minTranslate():_<i.translate&&_<i.minTranslate())||!i.allowSlidePrev&&_>i.translate&&_>i.maxTranslate()&&(f||0)!==o))return!1;o!==(h||0)&&n&&i.emit("beforeSlideChangeStart"),i.updateProgress(_);let g;o>f?g="next":o<f?g="prev":g="reset";const w=i.virtual&&i.params.virtual.enabled;if(!(w&&s)&&(m&&-_===i.translate||!m&&_===i.translate))return i.updateActiveIndex(o),l.autoHeight&&i.updateAutoHeight(),i.updateSlidesClasses(),l.effect!=="slide"&&i.setTranslate(_),g!=="reset"&&(i.transitionStart(n,g),i.transitionEnd(n,g)),!1;if(l.cssMode){const S=i.isHorizontal(),v=m?_:-_;if(e===0)w&&(i.wrapperEl.style.scrollSnapType="none",i._immediateVirtual=!0),w&&!i._cssModeVirtualInitialSet&&i.params.initialSlide>0?(i._cssModeVirtualInitialSet=!0,requestAnimationFrame(()=>{b[S?"scrollLeft":"scrollTop"]=v})):b[S?"scrollLeft":"scrollTop"]=v,w&&requestAnimationFrame(()=>{i.wrapperEl.style.scrollSnapType="",i._immediateVirtual=!1});else{if(!i.support.smoothScroll)return iE({swiper:i,targetPosition:v,side:S?"left":"top"}),!0;b.scrollTo({[S?"left":"top"]:v,behavior:"smooth"})}return!0}const L=lE().isSafari;return w&&!s&&L&&i.isElement&&i.virtual.update(!1,!1,o),i.setTransition(e),i.setTranslate(_),i.updateActiveIndex(o),i.updateSlidesClasses(),i.emit("beforeTransitionStart",e,r),i.transitionStart(n,g),e===0?i.transitionEnd(n,g):i.animating||(i.animating=!0,i.onSlideToWrapperTransitionEnd||(i.onSlideToWrapperTransitionEnd=function(v){!i||i.destroyed||v.target===this&&(i.wrapperEl.removeEventListener("transitionend",i.onSlideToWrapperTransitionEnd),i.onSlideToWrapperTransitionEnd=null,delete i.onSlideToWrapperTransitionEnd,i.transitionEnd(n,g))}),i.wrapperEl.addEventListener("transitionend",i.onSlideToWrapperTransitionEnd)),!0}function D4(t,e,n,r){t===void 0&&(t=0),n===void 0&&(n=!0),typeof t=="string"&&(t=parseInt(t,10));const s=this;if(s.destroyed)return;typeof e>"u"&&(e=s.params.speed);const i=s.grid&&s.params.grid&&s.params.grid.rows>1;let o=t;if(s.params.loop)if(s.virtual&&s.params.virtual.enabled)o=o+s.virtual.slidesBefore;else{let l;if(i){const m=o*s.params.grid.rows;l=s.slides.find(b=>b.getAttribute("data-swiper-slide-index")*1===m).column}else l=s.getSlideIndexByData(o);const u=i?Math.ceil(s.slides.length/s.params.grid.rows):s.slides.length,{centeredSlides:d}=s.params;let h=s.params.slidesPerView;h==="auto"?h=s.slidesPerViewDynamic():(h=Math.ceil(parseFloat(s.params.slidesPerView,10)),d&&h%2===0&&(h=h+1));let f=u-l<h;if(d&&(f=f||l<Math.ceil(h/2)),r&&d&&s.params.slidesPerView!=="auto"&&!i&&(f=!1),f){const m=d?l<s.activeIndex?"prev":"next":l-s.activeIndex-1<s.params.slidesPerView?"next":"prev";s.loopFix({direction:m,slideTo:!0,activeSlideIndex:m==="next"?l+1:l-u+1,slideRealIndex:m==="next"?s.realIndex:void 0})}if(i){const m=o*s.params.grid.rows;o=s.slides.find(b=>b.getAttribute("data-swiper-slide-index")*1===m).column}else o=s.getSlideIndexByData(o)}return requestAnimationFrame(()=>{s.slideTo(o,e,n,r)}),s}function O4(t,e,n){e===void 0&&(e=!0);const r=this,{enabled:s,params:i,animating:o}=r;if(!s||r.destroyed)return r;typeof t>"u"&&(t=r.params.speed);let l=i.slidesPerGroup;i.slidesPerView==="auto"&&i.slidesPerGroup===1&&i.slidesPerGroupAuto&&(l=Math.max(r.slidesPerViewDynamic("current",!0),1));const u=r.activeIndex<i.slidesPerGroupSkip?1:l,d=r.virtual&&i.virtual.enabled;if(i.loop){if(o&&!d&&i.loopPreventsSliding)return!1;if(r.loopFix({direction:"next"}),r._clientLeft=r.wrapperEl.clientLeft,r.activeIndex===r.slides.length-1&&i.cssMode)return requestAnimationFrame(()=>{r.slideTo(r.activeIndex+u,t,e,n)}),!0}return i.rewind&&r.isEnd?r.slideTo(0,t,e,n):r.slideTo(r.activeIndex+u,t,e,n)}function V4(t,e,n){e===void 0&&(e=!0);const r=this,{params:s,snapGrid:i,slidesGrid:o,rtlTranslate:l,enabled:u,animating:d}=r;if(!u||r.destroyed)return r;typeof t>"u"&&(t=r.params.speed);const h=r.virtual&&s.virtual.enabled;if(s.loop){if(d&&!h&&s.loopPreventsSliding)return!1;r.loopFix({direction:"prev"}),r._clientLeft=r.wrapperEl.clientLeft}const f=l?r.translate:-r.translate;function m(g){return g<0?-Math.floor(Math.abs(g)):Math.floor(g)}const b=m(f),E=i.map(g=>m(g)),P=s.freeMode&&s.freeMode.enabled;let j=i[E.indexOf(b)-1];if(typeof j>"u"&&(s.cssMode||P)){let g;i.forEach((w,I)=>{b>=w&&(g=I)}),typeof g<"u"&&(j=P?i[g]:i[g>0?g-1:g])}let _=0;if(typeof j<"u"&&(_=o.indexOf(j),_<0&&(_=r.activeIndex-1),s.slidesPerView==="auto"&&s.slidesPerGroup===1&&s.slidesPerGroupAuto&&(_=_-r.slidesPerViewDynamic("previous",!0)+1,_=Math.max(_,0))),s.rewind&&r.isBeginning){const g=r.params.virtual&&r.params.virtual.enabled&&r.virtual?r.virtual.slides.length-1:r.slides.length-1;return r.slideTo(g,t,e,n)}else if(s.loop&&r.activeIndex===0&&s.cssMode)return requestAnimationFrame(()=>{r.slideTo(_,t,e,n)}),!0;return r.slideTo(_,t,e,n)}function F4(t,e,n){e===void 0&&(e=!0);const r=this;if(!r.destroyed)return typeof t>"u"&&(t=r.params.speed),r.slideTo(r.activeIndex,t,e,n)}function z4(t,e,n,r){e===void 0&&(e=!0),r===void 0&&(r=.5);const s=this;if(s.destroyed)return;typeof t>"u"&&(t=s.params.speed);let i=s.activeIndex;const o=Math.min(s.params.slidesPerGroupSkip,i),l=o+Math.floor((i-o)/s.params.slidesPerGroup),u=s.rtlTranslate?s.translate:-s.translate;if(u>=s.snapGrid[l]){const d=s.snapGrid[l],h=s.snapGrid[l+1];u-d>(h-d)*r&&(i+=s.params.slidesPerGroup)}else{const d=s.snapGrid[l-1],h=s.snapGrid[l];u-d<=(h-d)*r&&(i-=s.params.slidesPerGroup)}return i=Math.max(i,0),i=Math.min(i,s.slidesGrid.length-1),s.slideTo(i,t,e,n)}function U4(){const t=this;if(t.destroyed)return;const{params:e,slidesEl:n}=t,r=e.slidesPerView==="auto"?t.slidesPerViewDynamic():e.slidesPerView;let s=t.getSlideIndexWhenGrid(t.clickedIndex),i;const o=t.isElement?"swiper-slide":`.${e.slideClass}`,l=t.grid&&t.params.grid&&t.params.grid.rows>1;if(e.loop){if(t.animating)return;i=parseInt(t.clickedSlide.getAttribute("data-swiper-slide-index"),10),e.centeredSlides?t.slideToLoop(i):s>(l?(t.slides.length-r)/2-(t.params.grid.rows-1):t.slides.length-r)?(t.loopFix(),s=t.getSlideIndex(cr(n,`${o}[data-swiper-slide-index="${i}"]`)[0]),sE(()=>{t.slideTo(s)})):t.slideTo(s)}else t.slideTo(s)}var B4={slideTo:L4,slideToLoop:D4,slideNext:O4,slidePrev:V4,slideReset:F4,slideToClosest:z4,slideToClickedSlide:U4};function $4(t,e){const n=this,{params:r,slidesEl:s}=n;if(!r.loop||n.virtual&&n.params.virtual.enabled)return;const i=()=>{cr(s,`.${r.slideClass}, swiper-slide`).forEach((b,E)=>{b.setAttribute("data-swiper-slide-index",E)})},o=()=>{const m=cr(s,`.${r.slideBlankClass}`);m.forEach(b=>{b.remove()}),m.length>0&&(n.recalcSlides(),n.updateSlides())},l=n.grid&&r.grid&&r.grid.rows>1;r.loopAddBlankSlides&&(r.slidesPerGroup>1||l)&&o();const u=r.slidesPerGroup*(l?r.grid.rows:1),d=n.slides.length%u!==0,h=l&&n.slides.length%r.grid.rows!==0,f=m=>{for(let b=0;b<m;b+=1){const E=n.isElement?Dl("swiper-slide",[r.slideBlankClass]):Dl("div",[r.slideClass,r.slideBlankClass]);n.slidesEl.append(E)}};if(d){if(r.loopAddBlankSlides){const m=u-n.slides.length%u;f(m),n.recalcSlides(),n.updateSlides()}else yd("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");i()}else if(h){if(r.loopAddBlankSlides){const m=r.grid.rows-n.slides.length%r.grid.rows;f(m),n.recalcSlides(),n.updateSlides()}else yd("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");i()}else i();n.loopFix({slideRealIndex:t,direction:r.centeredSlides?void 0:"next",initial:e})}function H4(t){let{slideRealIndex:e,slideTo:n=!0,direction:r,setTranslate:s,activeSlideIndex:i,initial:o,byController:l,byMousewheel:u}=t===void 0?{}:t;const d=this;if(!d.params.loop)return;d.emit("beforeLoopFix");const{slides:h,allowSlidePrev:f,allowSlideNext:m,slidesEl:b,params:E}=d,{centeredSlides:P,initialSlide:j}=E;if(d.allowSlidePrev=!0,d.allowSlideNext=!0,d.virtual&&E.virtual.enabled){n&&(!E.centeredSlides&&d.snapIndex===0?d.slideTo(d.virtual.slides.length,0,!1,!0):E.centeredSlides&&d.snapIndex<E.slidesPerView?d.slideTo(d.virtual.slides.length+d.snapIndex,0,!1,!0):d.snapIndex===d.snapGrid.length-1&&d.slideTo(d.virtual.slidesBefore,0,!1,!0)),d.allowSlidePrev=f,d.allowSlideNext=m,d.emit("loopFix");return}let _=E.slidesPerView;_==="auto"?_=d.slidesPerViewDynamic():(_=Math.ceil(parseFloat(E.slidesPerView,10)),P&&_%2===0&&(_=_+1));const g=E.slidesPerGroupAuto?_:E.slidesPerGroup;let w=P?Math.max(g,Math.ceil(_/2)):g;w%g!==0&&(w+=g-w%g),w+=E.loopAdditionalSlides,d.loopedSlides=w;const I=d.grid&&E.grid&&E.grid.rows>1;h.length<_+w||d.params.effect==="cards"&&h.length<_+w*2?yd("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters"):I&&E.grid.fill==="row"&&yd("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");const O=[],L=[],S=I?Math.ceil(h.length/E.grid.rows):h.length,v=o&&S-j<_&&!P;let x=v?j:d.activeIndex;typeof i>"u"?i=d.getSlideIndex(h.find(U=>U.classList.contains(E.slideActiveClass))):x=i;const C=r==="next"||!r,N=r==="prev"||!r;let M=0,k=0;const Z=(I?h[i].column:i)+(P&&typeof s>"u"?-_/2+.5:0);if(Z<w){M=Math.max(w-Z,g);for(let U=0;U<w-Z;U+=1){const z=U-Math.floor(U/S)*S;if(I){const D=S-z-1;for(let V=h.length-1;V>=0;V-=1)h[V].column===D&&O.push(V)}else O.push(S-z-1)}}else if(Z+_>S-w){k=Math.max(Z-(S-w*2),g),v&&(k=Math.max(k,_-S+j+1));for(let U=0;U<k;U+=1){const z=U-Math.floor(U/S)*S;I?h.forEach((D,V)=>{D.column===z&&L.push(V)}):L.push(z)}}if(d.__preventObserver__=!0,requestAnimationFrame(()=>{d.__preventObserver__=!1}),d.params.effect==="cards"&&h.length<_+w*2&&(L.includes(i)&&L.splice(L.indexOf(i),1),O.includes(i)&&O.splice(O.indexOf(i),1)),N&&O.forEach(U=>{h[U].swiperLoopMoveDOM=!0,b.prepend(h[U]),h[U].swiperLoopMoveDOM=!1}),C&&L.forEach(U=>{h[U].swiperLoopMoveDOM=!0,b.append(h[U]),h[U].swiperLoopMoveDOM=!1}),d.recalcSlides(),E.slidesPerView==="auto"?d.updateSlides():I&&(O.length>0&&N||L.length>0&&C)&&d.slides.forEach((U,z)=>{d.grid.updateSlide(z,U,d.slides)}),E.watchSlidesProgress&&d.updateSlidesOffset(),n){if(O.length>0&&N){if(typeof e>"u"){const U=d.slidesGrid[x],D=d.slidesGrid[x+M]-U;u?d.setTranslate(d.translate-D):(d.slideTo(x+Math.ceil(M),0,!1,!0),s&&(d.touchEventsData.startTranslate=d.touchEventsData.startTranslate-D,d.touchEventsData.currentTranslate=d.touchEventsData.currentTranslate-D))}else if(s){const U=I?O.length/E.grid.rows:O.length;d.slideTo(d.activeIndex+U,0,!1,!0),d.touchEventsData.currentTranslate=d.translate}}else if(L.length>0&&C)if(typeof e>"u"){const U=d.slidesGrid[x],D=d.slidesGrid[x-k]-U;u?d.setTranslate(d.translate-D):(d.slideTo(x-k,0,!1,!0),s&&(d.touchEventsData.startTranslate=d.touchEventsData.startTranslate-D,d.touchEventsData.currentTranslate=d.touchEventsData.currentTranslate-D))}else{const U=I?L.length/E.grid.rows:L.length;d.slideTo(d.activeIndex-U,0,!1,!0)}}if(d.allowSlidePrev=f,d.allowSlideNext=m,d.controller&&d.controller.control&&!l){const U={slideRealIndex:e,direction:r,setTranslate:s,activeSlideIndex:i,byController:!0};Array.isArray(d.controller.control)?d.controller.control.forEach(z=>{!z.destroyed&&z.params.loop&&z.loopFix({...U,slideTo:z.params.slidesPerView===E.slidesPerView?n:!1})}):d.controller.control instanceof d.constructor&&d.controller.control.params.loop&&d.controller.control.loopFix({...U,slideTo:d.controller.control.params.slidesPerView===E.slidesPerView?n:!1})}d.emit("loopFix")}function q4(){const t=this,{params:e,slidesEl:n}=t;if(!e.loop||!n||t.virtual&&t.params.virtual.enabled)return;t.recalcSlides();const r=[];t.slides.forEach(s=>{const i=typeof s.swiperSlideIndex>"u"?s.getAttribute("data-swiper-slide-index")*1:s.swiperSlideIndex;r[i]=s}),t.slides.forEach(s=>{s.removeAttribute("data-swiper-slide-index")}),r.forEach(s=>{n.append(s)}),t.recalcSlides(),t.slideTo(t.realIndex,0)}var W4={loopCreate:$4,loopFix:H4,loopDestroy:q4};function G4(t){const e=this;if(!e.params.simulateTouch||e.params.watchOverflow&&e.isLocked||e.params.cssMode)return;const n=e.params.touchEventsTarget==="container"?e.el:e.wrapperEl;e.isElement&&(e.__preventObserver__=!0),n.style.cursor="move",n.style.cursor=t?"grabbing":"grab",e.isElement&&requestAnimationFrame(()=>{e.__preventObserver__=!1})}function K4(){const t=this;t.params.watchOverflow&&t.isLocked||t.params.cssMode||(t.isElement&&(t.__preventObserver__=!0),t[t.params.touchEventsTarget==="container"?"el":"wrapperEl"].style.cursor="",t.isElement&&requestAnimationFrame(()=>{t.__preventObserver__=!1}))}var Q4={setGrabCursor:G4,unsetGrabCursor:K4};function Y4(t,e){e===void 0&&(e=this);function n(r){if(!r||r===Yn()||r===Ct())return null;r.assignedSlot&&(r=r.assignedSlot);const s=r.closest(t);return!s&&!r.getRootNode?null:s||n(r.getRootNode().host)}return n(e)}function uw(t,e,n){const r=Ct(),{params:s}=t,i=s.edgeSwipeDetection,o=s.edgeSwipeThreshold;return i&&(n<=o||n>=r.innerWidth-o)?i==="prevent"?(e.preventDefault(),!0):!1:!0}function X4(t){const e=this,n=Yn();let r=t;r.originalEvent&&(r=r.originalEvent);const s=e.touchEventsData;if(r.type==="pointerdown"){if(s.pointerId!==null&&s.pointerId!==r.pointerId)return;s.pointerId=r.pointerId}else r.type==="touchstart"&&r.targetTouches.length===1&&(s.touchId=r.targetTouches[0].identifier);if(r.type==="touchstart"){uw(e,r,r.targetTouches[0].pageX);return}const{params:i,touches:o,enabled:l}=e;if(!l||!i.simulateTouch&&r.pointerType==="mouse"||e.animating&&i.preventInteractionOnTransition)return;!e.animating&&i.cssMode&&i.loop&&e.loopFix();let u=r.target;if(i.touchEventsTarget==="wrapper"&&!s4(u,e.wrapperEl)||"which"in r&&r.which===3||"button"in r&&r.button>0||s.isTouched&&s.isMoved)return;const d=!!i.noSwipingClass&&i.noSwipingClass!=="",h=r.composedPath?r.composedPath():r.path;d&&r.target&&r.target.shadowRoot&&h&&(u=h[0]);const f=i.noSwipingSelector?i.noSwipingSelector:`.${i.noSwipingClass}`,m=!!(r.target&&r.target.shadowRoot);if(i.noSwiping&&(m?Y4(f,u):u.closest(f))){e.allowClick=!0;return}if(i.swipeHandler&&!u.closest(i.swipeHandler))return;o.currentX=r.pageX,o.currentY=r.pageY;const b=o.currentX,E=o.currentY;if(!uw(e,r,b))return;Object.assign(s,{isTouched:!0,isMoved:!1,allowTouchCallbacks:!0,isScrolling:void 0,startMoving:void 0}),o.startX=b,o.startY=E,s.touchStartTime=gd(),e.allowClick=!0,e.updateSize(),e.swipeDirection=void 0,i.threshold>0&&(s.allowThresholdMove=!1);let P=!0;u.matches(s.focusableElements)&&(P=!1,u.nodeName==="SELECT"&&(s.isTouched=!1)),n.activeElement&&n.activeElement.matches(s.focusableElements)&&n.activeElement!==u&&(r.pointerType==="mouse"||r.pointerType!=="mouse"&&!u.matches(s.focusableElements))&&n.activeElement.blur();const j=P&&e.allowTouchMove&&i.touchStartPreventDefault;(i.touchStartForcePreventDefault||j)&&!u.isContentEditable&&r.preventDefault(),i.freeMode&&i.freeMode.enabled&&e.freeMode&&e.animating&&!i.cssMode&&e.freeMode.onTouchStart(),e.emit("touchStart",r)}function J4(t){const e=Yn(),n=this,r=n.touchEventsData,{params:s,touches:i,rtlTranslate:o,enabled:l}=n;if(!l||!s.simulateTouch&&t.pointerType==="mouse")return;let u=t;if(u.originalEvent&&(u=u.originalEvent),u.type==="pointermove"&&(r.touchId!==null||u.pointerId!==r.pointerId))return;let d;if(u.type==="touchmove"){if(d=[...u.changedTouches].find(L=>L.identifier===r.touchId),!d||d.identifier!==r.touchId)return}else d=u;if(!r.isTouched){r.startMoving&&r.isScrolling&&n.emit("touchMoveOpposite",u);return}const h=d.pageX,f=d.pageY;if(u.preventedByNestedSwiper){i.startX=h,i.startY=f;return}if(!n.allowTouchMove){u.target.matches(r.focusableElements)||(n.allowClick=!1),r.isTouched&&(Object.assign(i,{startX:h,startY:f,currentX:h,currentY:f}),r.touchStartTime=gd());return}if(s.touchReleaseOnEdges&&!s.loop)if(n.isVertical()){if(f<i.startY&&n.translate<=n.maxTranslate()||f>i.startY&&n.translate>=n.minTranslate()){r.isTouched=!1,r.isMoved=!1;return}}else{if(o&&(h>i.startX&&-n.translate<=n.maxTranslate()||h<i.startX&&-n.translate>=n.minTranslate()))return;if(!o&&(h<i.startX&&n.translate<=n.maxTranslate()||h>i.startX&&n.translate>=n.minTranslate()))return}if(e.activeElement&&e.activeElement.matches(r.focusableElements)&&e.activeElement!==u.target&&u.pointerType!=="mouse"&&e.activeElement.blur(),e.activeElement&&u.target===e.activeElement&&u.target.matches(r.focusableElements)){r.isMoved=!0,n.allowClick=!1;return}r.allowTouchCallbacks&&n.emit("touchMove",u),i.previousX=i.currentX,i.previousY=i.currentY,i.currentX=h,i.currentY=f;const m=i.currentX-i.startX,b=i.currentY-i.startY;if(n.params.threshold&&Math.sqrt(m**2+b**2)<n.params.threshold)return;if(typeof r.isScrolling>"u"){let L;n.isHorizontal()&&i.currentY===i.startY||n.isVertical()&&i.currentX===i.startX?r.isScrolling=!1:m*m+b*b>=25&&(L=Math.atan2(Math.abs(b),Math.abs(m))*180/Math.PI,r.isScrolling=n.isHorizontal()?L>s.touchAngle:90-L>s.touchAngle)}if(r.isScrolling&&n.emit("touchMoveOpposite",u),typeof r.startMoving>"u"&&(i.currentX!==i.startX||i.currentY!==i.startY)&&(r.startMoving=!0),r.isScrolling||u.type==="touchmove"&&r.preventTouchMoveFromPointerMove){r.isTouched=!1;return}if(!r.startMoving)return;n.allowClick=!1,!s.cssMode&&u.cancelable&&u.preventDefault(),s.touchMoveStopPropagation&&!s.nested&&u.stopPropagation();let E=n.isHorizontal()?m:b,P=n.isHorizontal()?i.currentX-i.previousX:i.currentY-i.previousY;s.oneWayMovement&&(E=Math.abs(E)*(o?1:-1),P=Math.abs(P)*(o?1:-1)),i.diff=E,E*=s.touchRatio,o&&(E=-E,P=-P);const j=n.touchesDirection;n.swipeDirection=E>0?"prev":"next",n.touchesDirection=P>0?"prev":"next";const _=n.params.loop&&!s.cssMode,g=n.touchesDirection==="next"&&n.allowSlideNext||n.touchesDirection==="prev"&&n.allowSlidePrev;if(!r.isMoved){if(_&&g&&n.loopFix({direction:n.swipeDirection}),r.startTranslate=n.getTranslate(),n.setTransition(0),n.animating){const L=new window.CustomEvent("transitionend",{bubbles:!0,cancelable:!0,detail:{bySwiperTouchMove:!0}});n.wrapperEl.dispatchEvent(L)}r.allowMomentumBounce=!1,s.grabCursor&&(n.allowSlideNext===!0||n.allowSlidePrev===!0)&&n.setGrabCursor(!0),n.emit("sliderFirstMove",u)}let w;if(new Date().getTime(),s._loopSwapReset!==!1&&r.isMoved&&r.allowThresholdMove&&j!==n.touchesDirection&&_&&g&&Math.abs(E)>=1){Object.assign(i,{startX:h,startY:f,currentX:h,currentY:f,startTranslate:r.currentTranslate}),r.loopSwapReset=!0,r.startTranslate=r.currentTranslate;return}n.emit("sliderMove",u),r.isMoved=!0,r.currentTranslate=E+r.startTranslate;let I=!0,O=s.resistanceRatio;if(s.touchReleaseOnEdges&&(O=0),E>0?(_&&g&&!w&&r.allowThresholdMove&&r.currentTranslate>(s.centeredSlides?n.minTranslate()-n.slidesSizesGrid[n.activeIndex+1]-(s.slidesPerView!=="auto"&&n.slides.length-s.slidesPerView>=2?n.slidesSizesGrid[n.activeIndex+1]+n.params.spaceBetween:0)-n.params.spaceBetween:n.minTranslate())&&n.loopFix({direction:"prev",setTranslate:!0,activeSlideIndex:0}),r.currentTranslate>n.minTranslate()&&(I=!1,s.resistance&&(r.currentTranslate=n.minTranslate()-1+(-n.minTranslate()+r.startTranslate+E)**O))):E<0&&(_&&g&&!w&&r.allowThresholdMove&&r.currentTranslate<(s.centeredSlides?n.maxTranslate()+n.slidesSizesGrid[n.slidesSizesGrid.length-1]+n.params.spaceBetween+(s.slidesPerView!=="auto"&&n.slides.length-s.slidesPerView>=2?n.slidesSizesGrid[n.slidesSizesGrid.length-1]+n.params.spaceBetween:0):n.maxTranslate())&&n.loopFix({direction:"next",setTranslate:!0,activeSlideIndex:n.slides.length-(s.slidesPerView==="auto"?n.slidesPerViewDynamic():Math.ceil(parseFloat(s.slidesPerView,10)))}),r.currentTranslate<n.maxTranslate()&&(I=!1,s.resistance&&(r.currentTranslate=n.maxTranslate()+1-(n.maxTranslate()-r.startTranslate-E)**O))),I&&(u.preventedByNestedSwiper=!0),!n.allowSlideNext&&n.swipeDirection==="next"&&r.currentTranslate<r.startTranslate&&(r.currentTranslate=r.startTranslate),!n.allowSlidePrev&&n.swipeDirection==="prev"&&r.currentTranslate>r.startTranslate&&(r.currentTranslate=r.startTranslate),!n.allowSlidePrev&&!n.allowSlideNext&&(r.currentTranslate=r.startTranslate),s.threshold>0)if(Math.abs(E)>s.threshold||r.allowThresholdMove){if(!r.allowThresholdMove){r.allowThresholdMove=!0,i.startX=i.currentX,i.startY=i.currentY,r.currentTranslate=r.startTranslate,i.diff=n.isHorizontal()?i.currentX-i.startX:i.currentY-i.startY;return}}else{r.currentTranslate=r.startTranslate;return}!s.followFinger||s.cssMode||((s.freeMode&&s.freeMode.enabled&&n.freeMode||s.watchSlidesProgress)&&(n.updateActiveIndex(),n.updateSlidesClasses()),s.freeMode&&s.freeMode.enabled&&n.freeMode&&n.freeMode.onTouchMove(),n.updateProgress(r.currentTranslate),n.setTranslate(r.currentTranslate))}function Z4(t){const e=this,n=e.touchEventsData;let r=t;r.originalEvent&&(r=r.originalEvent);let s;if(r.type==="touchend"||r.type==="touchcancel"){if(s=[...r.changedTouches].find(O=>O.identifier===n.touchId),!s||s.identifier!==n.touchId)return}else{if(n.touchId!==null||r.pointerId!==n.pointerId)return;s=r}if(["pointercancel","pointerout","pointerleave","contextmenu"].includes(r.type)&&!(["pointercancel","contextmenu"].includes(r.type)&&(e.browser.isSafari||e.browser.isWebView)))return;n.pointerId=null,n.touchId=null;const{params:o,touches:l,rtlTranslate:u,slidesGrid:d,enabled:h}=e;if(!h||!o.simulateTouch&&r.pointerType==="mouse")return;if(n.allowTouchCallbacks&&e.emit("touchEnd",r),n.allowTouchCallbacks=!1,!n.isTouched){n.isMoved&&o.grabCursor&&e.setGrabCursor(!1),n.isMoved=!1,n.startMoving=!1;return}o.grabCursor&&n.isMoved&&n.isTouched&&(e.allowSlideNext===!0||e.allowSlidePrev===!0)&&e.setGrabCursor(!1);const f=gd(),m=f-n.touchStartTime;if(e.allowClick){const O=r.path||r.composedPath&&r.composedPath();e.updateClickedSlide(O&&O[0]||r.target,O),e.emit("tap click",r),m<300&&f-n.lastClickTime<300&&e.emit("doubleTap doubleClick",r)}if(n.lastClickTime=gd(),sE(()=>{e.destroyed||(e.allowClick=!0)}),!n.isTouched||!n.isMoved||!e.swipeDirection||l.diff===0&&!n.loopSwapReset||n.currentTranslate===n.startTranslate&&!n.loopSwapReset){n.isTouched=!1,n.isMoved=!1,n.startMoving=!1;return}n.isTouched=!1,n.isMoved=!1,n.startMoving=!1;let b;if(o.followFinger?b=u?e.translate:-e.translate:b=-n.currentTranslate,o.cssMode)return;if(o.freeMode&&o.freeMode.enabled){e.freeMode.onTouchEnd({currentPos:b});return}const E=b>=-e.maxTranslate()&&!e.params.loop;let P=0,j=e.slidesSizesGrid[0];for(let O=0;O<d.length;O+=O<o.slidesPerGroupSkip?1:o.slidesPerGroup){const L=O<o.slidesPerGroupSkip-1?1:o.slidesPerGroup;typeof d[O+L]<"u"?(E||b>=d[O]&&b<d[O+L])&&(P=O,j=d[O+L]-d[O]):(E||b>=d[O])&&(P=O,j=d[d.length-1]-d[d.length-2])}let _=null,g=null;o.rewind&&(e.isBeginning?g=o.virtual&&o.virtual.enabled&&e.virtual?e.virtual.slides.length-1:e.slides.length-1:e.isEnd&&(_=0));const w=(b-d[P])/j,I=P<o.slidesPerGroupSkip-1?1:o.slidesPerGroup;if(m>o.longSwipesMs){if(!o.longSwipes){e.slideTo(e.activeIndex);return}e.swipeDirection==="next"&&(w>=o.longSwipesRatio?e.slideTo(o.rewind&&e.isEnd?_:P+I):e.slideTo(P)),e.swipeDirection==="prev"&&(w>1-o.longSwipesRatio?e.slideTo(P+I):g!==null&&w<0&&Math.abs(w)>o.longSwipesRatio?e.slideTo(g):e.slideTo(P))}else{if(!o.shortSwipes){e.slideTo(e.activeIndex);return}e.navigation&&(r.target===e.navigation.nextEl||r.target===e.navigation.prevEl)?r.target===e.navigation.nextEl?e.slideTo(P+I):e.slideTo(P):(e.swipeDirection==="next"&&e.slideTo(_!==null?_:P+I),e.swipeDirection==="prev"&&e.slideTo(g!==null?g:P))}}function dw(){const t=this,{params:e,el:n}=t;if(n&&n.offsetWidth===0)return;e.breakpoints&&t.setBreakpoint();const{allowSlideNext:r,allowSlidePrev:s,snapGrid:i}=t,o=t.virtual&&t.params.virtual.enabled;t.allowSlideNext=!0,t.allowSlidePrev=!0,t.updateSize(),t.updateSlides(),t.updateSlidesClasses();const l=o&&e.loop;(e.slidesPerView==="auto"||e.slidesPerView>1)&&t.isEnd&&!t.isBeginning&&!t.params.centeredSlides&&!l?t.slideTo(t.slides.length-1,0,!1,!0):t.params.loop&&!o?t.slideToLoop(t.realIndex,0,!1,!0):t.slideTo(t.activeIndex,0,!1,!0),t.autoplay&&t.autoplay.running&&t.autoplay.paused&&(clearTimeout(t.autoplay.resizeTimeout),t.autoplay.resizeTimeout=setTimeout(()=>{t.autoplay&&t.autoplay.running&&t.autoplay.paused&&t.autoplay.resume()},500)),t.allowSlidePrev=s,t.allowSlideNext=r,t.params.watchOverflow&&i!==t.snapGrid&&t.checkOverflow()}function eM(t){const e=this;e.enabled&&(e.allowClick||(e.params.preventClicks&&t.preventDefault(),e.params.preventClicksPropagation&&e.animating&&(t.stopPropagation(),t.stopImmediatePropagation())))}function tM(){const t=this,{wrapperEl:e,rtlTranslate:n,enabled:r}=t;if(!r)return;t.previousTranslate=t.translate,t.isHorizontal()?t.translate=-e.scrollLeft:t.translate=-e.scrollTop,t.translate===0&&(t.translate=0),t.updateActiveIndex(),t.updateSlidesClasses();let s;const i=t.maxTranslate()-t.minTranslate();i===0?s=0:s=(t.translate-t.minTranslate())/i,s!==t.progress&&t.updateProgress(n?-t.translate:t.translate),t.emit("setTranslate",t.translate,!1)}function nM(t){const e=this;wu(e,t.target),!(e.params.cssMode||e.params.slidesPerView!=="auto"&&!e.params.autoHeight)&&e.update()}function rM(){const t=this;t.documentTouchHandlerProceeded||(t.documentTouchHandlerProceeded=!0,t.params.touchReleaseOnEdges&&(t.el.style.touchAction="auto"))}const uE=(t,e)=>{const n=Yn(),{params:r,el:s,wrapperEl:i,device:o}=t,l=!!r.nested,u=e==="on"?"addEventListener":"removeEventListener",d=e;!s||typeof s=="string"||(n[u]("touchstart",t.onDocumentTouchStart,{passive:!1,capture:l}),s[u]("touchstart",t.onTouchStart,{passive:!1}),s[u]("pointerdown",t.onTouchStart,{passive:!1}),n[u]("touchmove",t.onTouchMove,{passive:!1,capture:l}),n[u]("pointermove",t.onTouchMove,{passive:!1,capture:l}),n[u]("touchend",t.onTouchEnd,{passive:!0}),n[u]("pointerup",t.onTouchEnd,{passive:!0}),n[u]("pointercancel",t.onTouchEnd,{passive:!0}),n[u]("touchcancel",t.onTouchEnd,{passive:!0}),n[u]("pointerout",t.onTouchEnd,{passive:!0}),n[u]("pointerleave",t.onTouchEnd,{passive:!0}),n[u]("contextmenu",t.onTouchEnd,{passive:!0}),(r.preventClicks||r.preventClicksPropagation)&&s[u]("click",t.onClick,!0),r.cssMode&&i[u]("scroll",t.onScroll),r.updateOnWindowResize?t[d](o.ios||o.android?"resize orientationchange observerUpdate":"resize observerUpdate",dw,!0):t[d]("observerUpdate",dw,!0),s[u]("load",t.onLoad,{capture:!0}))};function sM(){const t=this,{params:e}=t;t.onTouchStart=X4.bind(t),t.onTouchMove=J4.bind(t),t.onTouchEnd=Z4.bind(t),t.onDocumentTouchStart=rM.bind(t),e.cssMode&&(t.onScroll=tM.bind(t)),t.onClick=eM.bind(t),t.onLoad=nM.bind(t),uE(t,"on")}function iM(){uE(this,"off")}var oM={attachEvents:sM,detachEvents:iM};const hw=(t,e)=>t.grid&&e.grid&&e.grid.rows>1;function aM(){const t=this,{realIndex:e,initialized:n,params:r,el:s}=t,i=r.breakpoints;if(!i||i&&Object.keys(i).length===0)return;const o=Yn(),l=r.breakpointsBase==="window"||!r.breakpointsBase?r.breakpointsBase:"container",u=["window","container"].includes(r.breakpointsBase)||!r.breakpointsBase?t.el:o.querySelector(r.breakpointsBase),d=t.getBreakpoint(i,l,u);if(!d||t.currentBreakpoint===d)return;const f=(d in i?i[d]:void 0)||t.originalParams,m=hw(t,r),b=hw(t,f),E=t.params.grabCursor,P=f.grabCursor,j=r.enabled;m&&!b?(s.classList.remove(`${r.containerModifierClass}grid`,`${r.containerModifierClass}grid-column`),t.emitContainerClasses()):!m&&b&&(s.classList.add(`${r.containerModifierClass}grid`),(f.grid.fill&&f.grid.fill==="column"||!f.grid.fill&&r.grid.fill==="column")&&s.classList.add(`${r.containerModifierClass}grid-column`),t.emitContainerClasses()),E&&!P?t.unsetGrabCursor():!E&&P&&t.setGrabCursor(),["navigation","pagination","scrollbar"].forEach(L=>{if(typeof f[L]>"u")return;const S=r[L]&&r[L].enabled,v=f[L]&&f[L].enabled;S&&!v&&t[L].disable(),!S&&v&&t[L].enable()});const _=f.direction&&f.direction!==r.direction,g=r.loop&&(f.slidesPerView!==r.slidesPerView||_),w=r.loop;_&&n&&t.changeDirection(),pn(t.params,f);const I=t.params.enabled,O=t.params.loop;Object.assign(t,{allowTouchMove:t.params.allowTouchMove,allowSlideNext:t.params.allowSlideNext,allowSlidePrev:t.params.allowSlidePrev}),j&&!I?t.disable():!j&&I&&t.enable(),t.currentBreakpoint=d,t.emit("_beforeBreakpoint",f),n&&(g?(t.loopDestroy(),t.loopCreate(e),t.updateSlides()):!w&&O?(t.loopCreate(e),t.updateSlides()):w&&!O&&t.loopDestroy()),t.emit("breakpoint",f)}function lM(t,e,n){if(e===void 0&&(e="window"),!t||e==="container"&&!n)return;let r=!1;const s=Ct(),i=e==="window"?s.innerHeight:n.clientHeight,o=Object.keys(t).map(l=>{if(typeof l=="string"&&l.indexOf("@")===0){const u=parseFloat(l.substr(1));return{value:i*u,point:l}}return{value:l,point:l}});o.sort((l,u)=>parseInt(l.value,10)-parseInt(u.value,10));for(let l=0;l<o.length;l+=1){const{point:u,value:d}=o[l];e==="window"?s.matchMedia(`(min-width: ${d}px)`).matches&&(r=u):d<=n.clientWidth&&(r=u)}return r||"max"}var cM={setBreakpoint:aM,getBreakpoint:lM};function uM(t,e){const n=[];return t.forEach(r=>{typeof r=="object"?Object.keys(r).forEach(s=>{r[s]&&n.push(e+s)}):typeof r=="string"&&n.push(e+r)}),n}function dM(){const t=this,{classNames:e,params:n,rtl:r,el:s,device:i}=t,o=uM(["initialized",n.direction,{"free-mode":t.params.freeMode&&n.freeMode.enabled},{autoheight:n.autoHeight},{rtl:r},{grid:n.grid&&n.grid.rows>1},{"grid-column":n.grid&&n.grid.rows>1&&n.grid.fill==="column"},{android:i.android},{ios:i.ios},{"css-mode":n.cssMode},{centered:n.cssMode&&n.centeredSlides},{"watch-progress":n.watchSlidesProgress}],n.containerModifierClass);e.push(...o),s.classList.add(...e),t.emitContainerClasses()}function hM(){const t=this,{el:e,classNames:n}=t;!e||typeof e=="string"||(e.classList.remove(...n),t.emitContainerClasses())}var fM={addClasses:dM,removeClasses:hM};function pM(){const t=this,{isLocked:e,params:n}=t,{slidesOffsetBefore:r}=n;if(r){const s=t.slides.length-1,i=t.slidesGrid[s]+t.slidesSizesGrid[s]+r*2;t.isLocked=t.size>i}else t.isLocked=t.snapGrid.length===1;n.allowSlideNext===!0&&(t.allowSlideNext=!t.isLocked),n.allowSlidePrev===!0&&(t.allowSlidePrev=!t.isLocked),e&&e!==t.isLocked&&(t.isEnd=!1),e!==t.isLocked&&t.emit(t.isLocked?"lock":"unlock")}var mM={checkOverflow:pM},Gp={init:!0,direction:"horizontal",oneWayMovement:!1,swiperElementNodeName:"SWIPER-CONTAINER",touchEventsTarget:"wrapper",initialSlide:0,speed:300,cssMode:!1,updateOnWindowResize:!0,resizeObserver:!0,nested:!1,createElements:!1,eventsPrefix:"swiper",enabled:!0,focusableElements:"input, select, option, textarea, button, video, label",width:null,height:null,preventInteractionOnTransition:!1,userAgent:null,url:null,edgeSwipeDetection:!1,edgeSwipeThreshold:20,autoHeight:!1,setWrapperSize:!1,virtualTranslate:!1,effect:"slide",breakpoints:void 0,breakpointsBase:"window",spaceBetween:0,slidesPerView:1,slidesPerGroup:1,slidesPerGroupSkip:0,slidesPerGroupAuto:!1,centeredSlides:!1,centeredSlidesBounds:!1,slidesOffsetBefore:0,slidesOffsetAfter:0,normalizeSlideIndex:!0,centerInsufficientSlides:!1,watchOverflow:!0,roundLengths:!1,touchRatio:1,touchAngle:45,simulateTouch:!0,shortSwipes:!0,longSwipes:!0,longSwipesRatio:.5,longSwipesMs:300,followFinger:!0,allowTouchMove:!0,threshold:5,touchMoveStopPropagation:!1,touchStartPreventDefault:!0,touchStartForcePreventDefault:!1,touchReleaseOnEdges:!1,uniqueNavElements:!0,resistance:!0,resistanceRatio:.85,watchSlidesProgress:!1,grabCursor:!1,preventClicks:!0,preventClicksPropagation:!0,slideToClickedSlide:!1,loop:!1,loopAddBlankSlides:!0,loopAdditionalSlides:0,loopPreventsSliding:!0,rewind:!1,allowSlidePrev:!0,allowSlideNext:!0,swipeHandler:null,noSwiping:!0,noSwipingClass:"swiper-no-swiping",noSwipingSelector:null,passiveListeners:!0,maxBackfaceHiddenSlides:10,containerModifierClass:"swiper-",slideClass:"swiper-slide",slideBlankClass:"swiper-slide-blank",slideActiveClass:"swiper-slide-active",slideVisibleClass:"swiper-slide-visible",slideFullyVisibleClass:"swiper-slide-fully-visible",slideNextClass:"swiper-slide-next",slidePrevClass:"swiper-slide-prev",wrapperClass:"swiper-wrapper",lazyPreloaderClass:"swiper-lazy-preloader",lazyPreloadPrevNext:0,runCallbacksOnInit:!0,_emitClasses:!1};function gM(t,e){return function(r){r===void 0&&(r={});const s=Object.keys(r)[0],i=r[s];if(typeof i!="object"||i===null){pn(e,r);return}if(t[s]===!0&&(t[s]={enabled:!0}),s==="navigation"&&t[s]&&t[s].enabled&&!t[s].prevEl&&!t[s].nextEl&&(t[s].auto=!0),["pagination","scrollbar"].indexOf(s)>=0&&t[s]&&t[s].enabled&&!t[s].el&&(t[s].auto=!0),!(s in t&&"enabled"in i)){pn(e,r);return}typeof t[s]=="object"&&!("enabled"in t[s])&&(t[s].enabled=!0),t[s]||(t[s]={enabled:!1}),pn(e,r)}}const ff={eventsEmitter:f4,update:S4,translate:A4,transition:M4,slide:B4,loop:W4,grabCursor:Q4,events:oM,breakpoints:cM,checkOverflow:mM,classes:fM},pf={};let Bg=class Ir{constructor(){let e,n;for(var r=arguments.length,s=new Array(r),i=0;i<r;i++)s[i]=arguments[i];s.length===1&&s[0].constructor&&Object.prototype.toString.call(s[0]).slice(8,-1)==="Object"?n=s[0]:[e,n]=s,n||(n={}),n=pn({},n),e&&!n.el&&(n.el=e);const o=Yn();if(n.el&&typeof n.el=="string"&&o.querySelectorAll(n.el).length>1){const h=[];return o.querySelectorAll(n.el).forEach(f=>{const m=pn({},n,{el:f});h.push(new Ir(m))}),h}const l=this;l.__swiper__=!0,l.support=oE(),l.device=aE({userAgent:n.userAgent}),l.browser=lE(),l.eventsListeners={},l.eventsAnyListeners=[],l.modules=[...l.__modules__],n.modules&&Array.isArray(n.modules)&&l.modules.push(...n.modules);const u={};l.modules.forEach(h=>{h({params:n,swiper:l,extendParams:gM(n,u),on:l.on.bind(l),once:l.once.bind(l),off:l.off.bind(l),emit:l.emit.bind(l)})});const d=pn({},Gp,u);return l.params=pn({},d,pf,n),l.originalParams=pn({},l.params),l.passedParams=pn({},n),l.params&&l.params.on&&Object.keys(l.params.on).forEach(h=>{l.on(h,l.params.on[h])}),l.params&&l.params.onAny&&l.onAny(l.params.onAny),Object.assign(l,{enabled:l.params.enabled,el:e,classNames:[],slides:[],slidesGrid:[],snapGrid:[],slidesSizesGrid:[],isHorizontal(){return l.params.direction==="horizontal"},isVertical(){return l.params.direction==="vertical"},activeIndex:0,realIndex:0,isBeginning:!0,isEnd:!1,translate:0,previousTranslate:0,progress:0,velocity:0,animating:!1,cssOverflowAdjustment(){return Math.trunc(this.translate/2**23)*2**23},allowSlideNext:l.params.allowSlideNext,allowSlidePrev:l.params.allowSlidePrev,touchEventsData:{isTouched:void 0,isMoved:void 0,allowTouchCallbacks:void 0,touchStartTime:void 0,isScrolling:void 0,currentTranslate:void 0,startTranslate:void 0,allowThresholdMove:void 0,focusableElements:l.params.focusableElements,lastClickTime:0,clickTimeout:void 0,velocities:[],allowMomentumBounce:void 0,startMoving:void 0,pointerId:null,touchId:null},allowClick:!0,allowTouchMove:l.params.allowTouchMove,touches:{startX:0,startY:0,currentX:0,currentY:0,diff:0},imagesToLoad:[],imagesLoaded:0}),l.emit("_swiper"),l.params.init&&l.init(),l}getDirectionLabel(e){return this.isHorizontal()?e:{width:"height","margin-top":"margin-left","margin-bottom ":"margin-right","margin-left":"margin-top","margin-right":"margin-bottom","padding-left":"padding-top","padding-right":"padding-bottom",marginRight:"marginBottom"}[e]}getSlideIndex(e){const{slidesEl:n,params:r}=this,s=cr(n,`.${r.slideClass}, swiper-slide`),i=Ol(s[0]);return Ol(e)-i}getSlideIndexByData(e){return this.getSlideIndex(this.slides.find(n=>n.getAttribute("data-swiper-slide-index")*1===e))}getSlideIndexWhenGrid(e){return this.grid&&this.params.grid&&this.params.grid.rows>1&&(this.params.grid.fill==="column"?e=Math.floor(e/this.params.grid.rows):this.params.grid.fill==="row"&&(e=e%Math.ceil(this.slides.length/this.params.grid.rows))),e}recalcSlides(){const e=this,{slidesEl:n,params:r}=e;e.slides=cr(n,`.${r.slideClass}, swiper-slide`)}enable(){const e=this;e.enabled||(e.enabled=!0,e.params.grabCursor&&e.setGrabCursor(),e.emit("enable"))}disable(){const e=this;e.enabled&&(e.enabled=!1,e.params.grabCursor&&e.unsetGrabCursor(),e.emit("disable"))}setProgress(e,n){const r=this;e=Math.min(Math.max(e,0),1);const s=r.minTranslate(),o=(r.maxTranslate()-s)*e+s;r.translateTo(o,typeof n>"u"?0:n),r.updateActiveIndex(),r.updateSlidesClasses()}emitContainerClasses(){const e=this;if(!e.params._emitClasses||!e.el)return;const n=e.el.className.split(" ").filter(r=>r.indexOf("swiper")===0||r.indexOf(e.params.containerModifierClass)===0);e.emit("_containerClasses",n.join(" "))}getSlideClasses(e){const n=this;return n.destroyed?"":e.className.split(" ").filter(r=>r.indexOf("swiper-slide")===0||r.indexOf(n.params.slideClass)===0).join(" ")}emitSlidesClasses(){const e=this;if(!e.params._emitClasses||!e.el)return;const n=[];e.slides.forEach(r=>{const s=e.getSlideClasses(r);n.push({slideEl:r,classNames:s}),e.emit("_slideClass",r,s)}),e.emit("_slideClasses",n)}slidesPerViewDynamic(e,n){e===void 0&&(e="current"),n===void 0&&(n=!1);const r=this,{params:s,slides:i,slidesGrid:o,slidesSizesGrid:l,size:u,activeIndex:d}=r;let h=1;if(typeof s.slidesPerView=="number")return s.slidesPerView;if(s.centeredSlides){let f=i[d]?Math.ceil(i[d].swiperSlideSize):0,m;for(let b=d+1;b<i.length;b+=1)i[b]&&!m&&(f+=Math.ceil(i[b].swiperSlideSize),h+=1,f>u&&(m=!0));for(let b=d-1;b>=0;b-=1)i[b]&&!m&&(f+=i[b].swiperSlideSize,h+=1,f>u&&(m=!0))}else if(e==="current")for(let f=d+1;f<i.length;f+=1)(n?o[f]+l[f]-o[d]<u:o[f]-o[d]<u)&&(h+=1);else for(let f=d-1;f>=0;f-=1)o[d]-o[f]<u&&(h+=1);return h}update(){const e=this;if(!e||e.destroyed)return;const{snapGrid:n,params:r}=e;r.breakpoints&&e.setBreakpoint(),[...e.el.querySelectorAll('[loading="lazy"]')].forEach(o=>{o.complete&&wu(e,o)}),e.updateSize(),e.updateSlides(),e.updateProgress(),e.updateSlidesClasses();function s(){const o=e.rtlTranslate?e.translate*-1:e.translate,l=Math.min(Math.max(o,e.maxTranslate()),e.minTranslate());e.setTranslate(l),e.updateActiveIndex(),e.updateSlidesClasses()}let i;if(r.freeMode&&r.freeMode.enabled&&!r.cssMode)s(),r.autoHeight&&e.updateAutoHeight();else{if((r.slidesPerView==="auto"||r.slidesPerView>1)&&e.isEnd&&!r.centeredSlides){const o=e.virtual&&r.virtual.enabled?e.virtual.slides:e.slides;i=e.slideTo(o.length-1,0,!1,!0)}else i=e.slideTo(e.activeIndex,0,!1,!0);i||s()}r.watchOverflow&&n!==e.snapGrid&&e.checkOverflow(),e.emit("update")}changeDirection(e,n){n===void 0&&(n=!0);const r=this,s=r.params.direction;return e||(e=s==="horizontal"?"vertical":"horizontal"),e===s||e!=="horizontal"&&e!=="vertical"||(r.el.classList.remove(`${r.params.containerModifierClass}${s}`),r.el.classList.add(`${r.params.containerModifierClass}${e}`),r.emitContainerClasses(),r.params.direction=e,r.slides.forEach(i=>{e==="vertical"?i.style.width="":i.style.height=""}),r.emit("changeDirection"),n&&r.update()),r}changeLanguageDirection(e){const n=this;n.rtl&&e==="rtl"||!n.rtl&&e==="ltr"||(n.rtl=e==="rtl",n.rtlTranslate=n.params.direction==="horizontal"&&n.rtl,n.rtl?(n.el.classList.add(`${n.params.containerModifierClass}rtl`),n.el.dir="rtl"):(n.el.classList.remove(`${n.params.containerModifierClass}rtl`),n.el.dir="ltr"),n.update())}mount(e){const n=this;if(n.mounted)return!0;let r=e||n.params.el;if(typeof r=="string"&&(r=document.querySelector(r)),!r)return!1;r.swiper=n,r.parentNode&&r.parentNode.host&&r.parentNode.host.nodeName===n.params.swiperElementNodeName.toUpperCase()&&(n.isElement=!0);const s=()=>`.${(n.params.wrapperClass||"").trim().split(" ").join(".")}`;let o=(()=>r&&r.shadowRoot&&r.shadowRoot.querySelector?r.shadowRoot.querySelector(s()):cr(r,s())[0])();return!o&&n.params.createElements&&(o=Dl("div",n.params.wrapperClass),r.append(o),cr(r,`.${n.params.slideClass}`).forEach(l=>{o.append(l)})),Object.assign(n,{el:r,wrapperEl:o,slidesEl:n.isElement&&!r.parentNode.host.slideSlots?r.parentNode.host:o,hostEl:n.isElement?r.parentNode.host:r,mounted:!0,rtl:r.dir.toLowerCase()==="rtl"||ws(r,"direction")==="rtl",rtlTranslate:n.params.direction==="horizontal"&&(r.dir.toLowerCase()==="rtl"||ws(r,"direction")==="rtl"),wrongRTL:ws(o,"display")==="-webkit-box"}),!0}init(e){const n=this;if(n.initialized||n.mount(e)===!1)return n;n.emit("beforeInit"),n.params.breakpoints&&n.setBreakpoint(),n.addClasses(),n.updateSize(),n.updateSlides(),n.params.watchOverflow&&n.checkOverflow(),n.params.grabCursor&&n.enabled&&n.setGrabCursor(),n.params.loop&&n.virtual&&n.params.virtual.enabled?n.slideTo(n.params.initialSlide+n.virtual.slidesBefore,0,n.params.runCallbacksOnInit,!1,!0):n.slideTo(n.params.initialSlide,0,n.params.runCallbacksOnInit,!1,!0),n.params.loop&&n.loopCreate(void 0,!0),n.attachEvents();const s=[...n.el.querySelectorAll('[loading="lazy"]')];return n.isElement&&s.push(...n.hostEl.querySelectorAll('[loading="lazy"]')),s.forEach(i=>{i.complete?wu(n,i):i.addEventListener("load",o=>{wu(n,o.target)})}),Wp(n),n.initialized=!0,Wp(n),n.emit("init"),n.emit("afterInit"),n}destroy(e,n){e===void 0&&(e=!0),n===void 0&&(n=!0);const r=this,{params:s,el:i,wrapperEl:o,slides:l}=r;return typeof r.params>"u"||r.destroyed||(r.emit("beforeDestroy"),r.initialized=!1,r.detachEvents(),s.loop&&r.loopDestroy(),n&&(r.removeClasses(),i&&typeof i!="string"&&i.removeAttribute("style"),o&&o.removeAttribute("style"),l&&l.length&&l.forEach(u=>{u.classList.remove(s.slideVisibleClass,s.slideFullyVisibleClass,s.slideActiveClass,s.slideNextClass,s.slidePrevClass),u.removeAttribute("style"),u.removeAttribute("data-swiper-slide-index")})),r.emit("destroy"),Object.keys(r.eventsListeners).forEach(u=>{r.off(u)}),e!==!1&&(r.el&&typeof r.el!="string"&&(r.el.swiper=null),ZR(r)),r.destroyed=!0),null}static extendDefaults(e){pn(pf,e)}static get extendedDefaults(){return pf}static get defaults(){return Gp}static installModule(e){Ir.prototype.__modules__||(Ir.prototype.__modules__=[]);const n=Ir.prototype.__modules__;typeof e=="function"&&n.indexOf(e)<0&&n.push(e)}static use(e){return Array.isArray(e)?(e.forEach(n=>Ir.installModule(n)),Ir):(Ir.installModule(e),Ir)}};Object.keys(ff).forEach(t=>{Object.keys(ff[t]).forEach(e=>{Bg.prototype[e]=ff[t][e]})});Bg.use([d4,h4]);const dE=["eventsPrefix","injectStyles","injectStylesUrls","modules","init","_direction","oneWayMovement","swiperElementNodeName","touchEventsTarget","initialSlide","_speed","cssMode","updateOnWindowResize","resizeObserver","nested","focusableElements","_enabled","_width","_height","preventInteractionOnTransition","userAgent","url","_edgeSwipeDetection","_edgeSwipeThreshold","_freeMode","_autoHeight","setWrapperSize","virtualTranslate","_effect","breakpoints","breakpointsBase","_spaceBetween","_slidesPerView","maxBackfaceHiddenSlides","_grid","_slidesPerGroup","_slidesPerGroupSkip","_slidesPerGroupAuto","_centeredSlides","_centeredSlidesBounds","_slidesOffsetBefore","_slidesOffsetAfter","normalizeSlideIndex","_centerInsufficientSlides","_watchOverflow","roundLengths","touchRatio","touchAngle","simulateTouch","_shortSwipes","_longSwipes","longSwipesRatio","longSwipesMs","_followFinger","allowTouchMove","_threshold","touchMoveStopPropagation","touchStartPreventDefault","touchStartForcePreventDefault","touchReleaseOnEdges","uniqueNavElements","_resistance","_resistanceRatio","_watchSlidesProgress","_grabCursor","preventClicks","preventClicksPropagation","_slideToClickedSlide","_loop","loopAdditionalSlides","loopAddBlankSlides","loopPreventsSliding","_rewind","_allowSlidePrev","_allowSlideNext","_swipeHandler","_noSwiping","noSwipingClass","noSwipingSelector","passiveListeners","containerModifierClass","slideClass","slideActiveClass","slideVisibleClass","slideFullyVisibleClass","slideNextClass","slidePrevClass","slideBlankClass","wrapperClass","lazyPreloaderClass","lazyPreloadPrevNext","runCallbacksOnInit","observer","observeParents","observeSlideChildren","a11y","_autoplay","_controller","coverflowEffect","cubeEffect","fadeEffect","flipEffect","creativeEffect","cardsEffect","hashNavigation","history","keyboard","mousewheel","_navigation","_pagination","parallax","_scrollbar","_thumbs","virtual","zoom","control"];function Ci(t){return typeof t=="object"&&t!==null&&t.constructor&&Object.prototype.toString.call(t).slice(8,-1)==="Object"&&!t.__swiper__}function Ro(t,e){const n=["__proto__","constructor","prototype"];Object.keys(e).filter(r=>n.indexOf(r)<0).forEach(r=>{typeof t[r]>"u"?t[r]=e[r]:Ci(e[r])&&Ci(t[r])&&Object.keys(e[r]).length>0?e[r].__swiper__?t[r]=e[r]:Ro(t[r],e[r]):t[r]=e[r]})}function hE(t){return t===void 0&&(t={}),t.navigation&&typeof t.navigation.nextEl>"u"&&typeof t.navigation.prevEl>"u"}function fE(t){return t===void 0&&(t={}),t.pagination&&typeof t.pagination.el>"u"}function pE(t){return t===void 0&&(t={}),t.scrollbar&&typeof t.scrollbar.el>"u"}function mE(t){t===void 0&&(t="");const e=t.split(" ").map(r=>r.trim()).filter(r=>!!r),n=[];return e.forEach(r=>{n.indexOf(r)<0&&n.push(r)}),n.join(" ")}function yM(t){return t===void 0&&(t=""),t?t.includes("swiper-wrapper")?t:`swiper-wrapper ${t}`:"swiper-wrapper"}function vM(t){let{swiper:e,slides:n,passedParams:r,changedParams:s,nextEl:i,prevEl:o,scrollbarEl:l,paginationEl:u}=t;const d=s.filter(x=>x!=="children"&&x!=="direction"&&x!=="wrapperClass"),{params:h,pagination:f,navigation:m,scrollbar:b,virtual:E,thumbs:P}=e;let j,_,g,w,I,O,L,S;s.includes("thumbs")&&r.thumbs&&r.thumbs.swiper&&!r.thumbs.swiper.destroyed&&h.thumbs&&(!h.thumbs.swiper||h.thumbs.swiper.destroyed)&&(j=!0),s.includes("controller")&&r.controller&&r.controller.control&&h.controller&&!h.controller.control&&(_=!0),s.includes("pagination")&&r.pagination&&(r.pagination.el||u)&&(h.pagination||h.pagination===!1)&&f&&!f.el&&(g=!0),s.includes("scrollbar")&&r.scrollbar&&(r.scrollbar.el||l)&&(h.scrollbar||h.scrollbar===!1)&&b&&!b.el&&(w=!0),s.includes("navigation")&&r.navigation&&(r.navigation.prevEl||o)&&(r.navigation.nextEl||i)&&(h.navigation||h.navigation===!1)&&m&&!m.prevEl&&!m.nextEl&&(I=!0);const v=x=>{e[x]&&(e[x].destroy(),x==="navigation"?(e.isElement&&(e[x].prevEl.remove(),e[x].nextEl.remove()),h[x].prevEl=void 0,h[x].nextEl=void 0,e[x].prevEl=void 0,e[x].nextEl=void 0):(e.isElement&&e[x].el.remove(),h[x].el=void 0,e[x].el=void 0))};s.includes("loop")&&e.isElement&&(h.loop&&!r.loop?O=!0:!h.loop&&r.loop?L=!0:S=!0),d.forEach(x=>{if(Ci(h[x])&&Ci(r[x]))Object.assign(h[x],r[x]),(x==="navigation"||x==="pagination"||x==="scrollbar")&&"enabled"in r[x]&&!r[x].enabled&&v(x);else{const C=r[x];(C===!0||C===!1)&&(x==="navigation"||x==="pagination"||x==="scrollbar")?C===!1&&v(x):h[x]=r[x]}}),d.includes("controller")&&!_&&e.controller&&e.controller.control&&h.controller&&h.controller.control&&(e.controller.control=h.controller.control),s.includes("children")&&n&&E&&h.virtual.enabled?(E.slides=n,E.update(!0)):s.includes("virtual")&&E&&h.virtual.enabled&&(n&&(E.slides=n),E.update(!0)),s.includes("children")&&n&&h.loop&&(S=!0),j&&P.init()&&P.update(!0),_&&(e.controller.control=h.controller.control),g&&(e.isElement&&(!u||typeof u=="string")&&(u=document.createElement("div"),u.classList.add("swiper-pagination"),u.part.add("pagination"),e.el.appendChild(u)),u&&(h.pagination.el=u),f.init(),f.render(),f.update()),w&&(e.isElement&&(!l||typeof l=="string")&&(l=document.createElement("div"),l.classList.add("swiper-scrollbar"),l.part.add("scrollbar"),e.el.appendChild(l)),l&&(h.scrollbar.el=l),b.init(),b.updateSize(),b.setTranslate()),I&&(e.isElement&&((!i||typeof i=="string")&&(i=document.createElement("div"),i.classList.add("swiper-button-next"),Vl(i,e.hostEl.constructor.nextButtonSvg),i.part.add("button-next"),e.el.appendChild(i)),(!o||typeof o=="string")&&(o=document.createElement("div"),o.classList.add("swiper-button-prev"),Vl(o,e.hostEl.constructor.prevButtonSvg),o.part.add("button-prev"),e.el.appendChild(o))),i&&(h.navigation.nextEl=i),o&&(h.navigation.prevEl=o),m.init(),m.update()),s.includes("allowSlideNext")&&(e.allowSlideNext=r.allowSlideNext),s.includes("allowSlidePrev")&&(e.allowSlidePrev=r.allowSlidePrev),s.includes("direction")&&e.changeDirection(r.direction,!1),(O||S)&&e.loopDestroy(),(L||S)&&e.loopCreate(),e.update()}function wM(t,e){t===void 0&&(t={}),e===void 0&&(e=!0);const n={on:{}},r={},s={};Ro(n,Gp),n._emitClasses=!0,n.init=!1;const i={},o=dE.map(u=>u.replace(/_/,"")),l=Object.assign({},t);return Object.keys(l).forEach(u=>{typeof t[u]>"u"||(o.indexOf(u)>=0?Ci(t[u])?(n[u]={},s[u]={},Ro(n[u],t[u]),Ro(s[u],t[u])):(n[u]=t[u],s[u]=t[u]):u.search(/on[A-Z]/)===0&&typeof t[u]=="function"?e?r[`${u[2].toLowerCase()}${u.substr(3)}`]=t[u]:n.on[`${u[2].toLowerCase()}${u.substr(3)}`]=t[u]:i[u]=t[u])}),["navigation","pagination","scrollbar"].forEach(u=>{n[u]===!0&&(n[u]={}),n[u]===!1&&delete n[u]}),{params:n,passedParams:s,rest:i,events:r}}function xM(t,e){let{el:n,nextEl:r,prevEl:s,paginationEl:i,scrollbarEl:o,swiper:l}=t;hE(e)&&r&&s&&(l.params.navigation.nextEl=r,l.originalParams.navigation.nextEl=r,l.params.navigation.prevEl=s,l.originalParams.navigation.prevEl=s),fE(e)&&i&&(l.params.pagination.el=i,l.originalParams.pagination.el=i),pE(e)&&o&&(l.params.scrollbar.el=o,l.originalParams.scrollbar.el=o),l.init(n)}function bM(t,e,n,r,s){const i=[];if(!e)return i;const o=u=>{i.indexOf(u)<0&&i.push(u)};if(n&&r){const u=r.map(s),d=n.map(s);u.join("")!==d.join("")&&o("children"),r.length!==n.length&&o("children")}return dE.filter(u=>u[0]==="_").map(u=>u.replace(/_/,"")).forEach(u=>{if(u in t&&u in e)if(Ci(t[u])&&Ci(e[u])){const d=Object.keys(t[u]),h=Object.keys(e[u]);d.length!==h.length?o(u):(d.forEach(f=>{t[u][f]!==e[u][f]&&o(u)}),h.forEach(f=>{t[u][f]!==e[u][f]&&o(u)}))}else t[u]!==e[u]&&o(u)}),i}const _M=t=>{!t||t.destroyed||!t.params.virtual||t.params.virtual&&!t.params.virtual.enabled||(t.updateSlides(),t.updateProgress(),t.updateSlidesClasses(),t.emit("_virtualUpdated"),t.parallax&&t.params.parallax&&t.params.parallax.enabled&&t.parallax.setTranslate())};function wd(){return wd=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},wd.apply(this,arguments)}function gE(t){return t.type&&t.type.displayName&&t.type.displayName.includes("SwiperSlide")}function yE(t){const e=[];return ye.Children.toArray(t).forEach(n=>{gE(n)?e.push(n):n.props&&n.props.children&&yE(n.props.children).forEach(r=>e.push(r))}),e}function EM(t){const e=[],n={"container-start":[],"container-end":[],"wrapper-start":[],"wrapper-end":[]};return ye.Children.toArray(t).forEach(r=>{if(gE(r))e.push(r);else if(r.props&&r.props.slot&&n[r.props.slot])n[r.props.slot].push(r);else if(r.props&&r.props.children){const s=yE(r.props.children);s.length>0?s.forEach(i=>e.push(i)):n["container-end"].push(r)}else n["container-end"].push(r)}),{slides:e,slots:n}}function SM(t,e,n){if(!n)return null;const r=h=>{let f=h;return h<0?f=e.length+h:f>=e.length&&(f=f-e.length),f},s=t.isHorizontal()?{[t.rtlTranslate?"right":"left"]:`${n.offset}px`}:{top:`${n.offset}px`},{from:i,to:o}=n,l=t.params.loop?-e.length:0,u=t.params.loop?e.length*2:e.length,d=[];for(let h=l;h<u;h+=1)h>=i&&h<=o&&d.push(e[r(h)]);return d.map((h,f)=>ye.cloneElement(h,{swiper:t,style:s,key:h.props.virtualIndex||h.key||`slide-${f}`}))}function ol(t,e){return typeof window>"u"?R.useEffect(t,e):R.useLayoutEffect(t,e)}const fw=R.createContext(null),TM=R.createContext(null),vE=R.forwardRef(function(t,e){let{className:n,tag:r="div",wrapperTag:s="div",children:i,onSwiper:o,...l}=t===void 0?{}:t,u=!1;const[d,h]=R.useState("swiper"),[f,m]=R.useState(null),[b,E]=R.useState(!1),P=R.useRef(!1),j=R.useRef(null),_=R.useRef(null),g=R.useRef(null),w=R.useRef(null),I=R.useRef(null),O=R.useRef(null),L=R.useRef(null),S=R.useRef(null),{params:v,passedParams:x,rest:C,events:N}=wM(l),{slides:M,slots:k}=EM(i),K=()=>{E(!b)};Object.assign(v.on,{_containerClasses(V,G){h(G)}});const Z=()=>{Object.assign(v.on,N),u=!0;const V={...v};if(delete V.wrapperClass,_.current=new Bg(V),_.current.virtual&&_.current.params.virtual.enabled){_.current.virtual.slides=M;const G={cache:!1,slides:M,renderExternal:m,renderExternalUpdate:!1};Ro(_.current.params.virtual,G),Ro(_.current.originalParams.virtual,G)}};j.current||Z(),_.current&&_.current.on("_beforeBreakpoint",K);const U=()=>{u||!N||!_.current||Object.keys(N).forEach(V=>{_.current.on(V,N[V])})},z=()=>{!N||!_.current||Object.keys(N).forEach(V=>{_.current.off(V,N[V])})};R.useEffect(()=>()=>{_.current&&_.current.off("_beforeBreakpoint",K)}),R.useEffect(()=>{!P.current&&_.current&&(_.current.emitSlidesClasses(),P.current=!0)}),ol(()=>{if(e&&(e.current=j.current),!!j.current)return _.current.destroyed&&Z(),xM({el:j.current,nextEl:I.current,prevEl:O.current,paginationEl:L.current,scrollbarEl:S.current,swiper:_.current},v),o&&!_.current.destroyed&&o(_.current),()=>{_.current&&!_.current.destroyed&&_.current.destroy(!0,!1)}},[]),ol(()=>{U();const V=bM(x,g.current,M,w.current,G=>G.key);return g.current=x,w.current=M,V.length&&_.current&&!_.current.destroyed&&vM({swiper:_.current,slides:M,passedParams:x,changedParams:V,nextEl:I.current,prevEl:O.current,scrollbarEl:S.current,paginationEl:L.current}),()=>{z()}}),ol(()=>{_M(_.current)},[f]);function D(){return v.virtual?SM(_.current,M,f):M.map((V,G)=>ye.cloneElement(V,{swiper:_.current,swiperSlideIndex:G}))}return ye.createElement(r,wd({ref:j,className:mE(`${d}${n?` ${n}`:""}`)},C),ye.createElement(TM.Provider,{value:_.current},k["container-start"],ye.createElement(s,{className:yM(v.wrapperClass)},k["wrapper-start"],D(),k["wrapper-end"]),hE(v)&&ye.createElement(ye.Fragment,null,ye.createElement("div",{ref:O,className:"swiper-button-prev"}),ye.createElement("div",{ref:I,className:"swiper-button-next"})),pE(v)&&ye.createElement("div",{ref:S,className:"swiper-scrollbar"}),fE(v)&&ye.createElement("div",{ref:L,className:"swiper-pagination"}),k["container-end"]))});vE.displayName="Swiper";const wE=R.forwardRef(function(t,e){let{tag:n="div",children:r,className:s="",swiper:i,zoom:o,lazy:l,virtualIndex:u,swiperSlideIndex:d,...h}=t===void 0?{}:t;const f=R.useRef(null),[m,b]=R.useState("swiper-slide"),[E,P]=R.useState(!1);function j(I,O,L){O===f.current&&b(L)}ol(()=>{if(typeof d<"u"&&(f.current.swiperSlideIndex=d),e&&(e.current=f.current),!(!f.current||!i)){if(i.destroyed){m!=="swiper-slide"&&b("swiper-slide");return}return i.on("_slideClass",j),()=>{i&&i.off("_slideClass",j)}}}),ol(()=>{i&&f.current&&!i.destroyed&&b(i.getSlideClasses(f.current))},[i]);const _={isActive:m.indexOf("swiper-slide-active")>=0,isVisible:m.indexOf("swiper-slide-visible")>=0,isPrev:m.indexOf("swiper-slide-prev")>=0,isNext:m.indexOf("swiper-slide-next")>=0},g=()=>typeof r=="function"?r(_):r,w=()=>{P(!0)};return ye.createElement(n,wd({ref:f,className:mE(`${m}${s?` ${s}`:""}`),"data-swiper-slide-index":u,onLoad:w},h),o&&ye.createElement(fw.Provider,{value:_},ye.createElement("div",{className:"swiper-zoom-container","data-swiper-zoom":typeof o=="number"?o:void 0},g(),l&&!E&&ye.createElement("div",{className:"swiper-lazy-preloader"}))),!o&&ye.createElement(fw.Provider,{value:_},g(),l&&!E&&ye.createElement("div",{className:"swiper-lazy-preloader"})))});wE.displayName="SwiperSlide";function IM(t){let{swiper:e,extendParams:n,on:r,emit:s}=t;const i=Yn(),o=Ct();e.keyboard={enabled:!1},n({keyboard:{enabled:!1,onlyInViewport:!0,pageUpDown:!0}});function l(h){if(!e.enabled)return;const{rtlTranslate:f}=e;let m=h;m.originalEvent&&(m=m.originalEvent);const b=m.keyCode||m.charCode,E=e.params.keyboard.pageUpDown,P=E&&b===33,j=E&&b===34,_=b===37,g=b===39,w=b===38,I=b===40;if(!e.allowSlideNext&&(e.isHorizontal()&&g||e.isVertical()&&I||j)||!e.allowSlidePrev&&(e.isHorizontal()&&_||e.isVertical()&&w||P))return!1;if(!(m.shiftKey||m.altKey||m.ctrlKey||m.metaKey)&&!(i.activeElement&&(i.activeElement.isContentEditable||i.activeElement.nodeName&&(i.activeElement.nodeName.toLowerCase()==="input"||i.activeElement.nodeName.toLowerCase()==="textarea")))){if(e.params.keyboard.onlyInViewport&&(P||j||_||g||w||I)){let O=!1;if(vd(e.el,`.${e.params.slideClass}, swiper-slide`).length>0&&vd(e.el,`.${e.params.slideActiveClass}`).length===0)return;const L=e.el,S=L.clientWidth,v=L.clientHeight,x=o.innerWidth,C=o.innerHeight,N=i4(L);f&&(N.left-=L.scrollLeft);const M=[[N.left,N.top],[N.left+S,N.top],[N.left,N.top+v],[N.left+S,N.top+v]];for(let k=0;k<M.length;k+=1){const K=M[k];if(K[0]>=0&&K[0]<=x&&K[1]>=0&&K[1]<=C){if(K[0]===0&&K[1]===0)continue;O=!0}}if(!O)return}e.isHorizontal()?((P||j||_||g)&&(m.preventDefault?m.preventDefault():m.returnValue=!1),((j||g)&&!f||(P||_)&&f)&&e.slideNext(),((P||_)&&!f||(j||g)&&f)&&e.slidePrev()):((P||j||w||I)&&(m.preventDefault?m.preventDefault():m.returnValue=!1),(j||I)&&e.slideNext(),(P||w)&&e.slidePrev()),s("keyPress",b)}}function u(){e.keyboard.enabled||(i.addEventListener("keydown",l),e.keyboard.enabled=!0)}function d(){e.keyboard.enabled&&(i.removeEventListener("keydown",l),e.keyboard.enabled=!1)}r("init",()=>{e.params.keyboard.enabled&&u()}),r("destroy",()=>{e.keyboard.enabled&&d()}),Object.assign(e.keyboard,{enable:u,disable:d})}function kM(t,e,n,r){return t.params.createElements&&Object.keys(r).forEach(s=>{if(!n[s]&&n.auto===!0){let i=cr(t.el,`.${r[s]}`)[0];i||(i=Dl("div",r[s]),i.className=r[s],t.el.append(i)),n[s]=i,e[s]=i}}),n}function ps(t){return t===void 0&&(t=""),`.${t.trim().replace(/([\.:!+\/()[\]])/g,"\\$1").replace(/ /g,".")}`}function CM(t){let{swiper:e,extendParams:n,on:r,emit:s}=t;const i="swiper-pagination";n({pagination:{el:null,bulletElement:"span",clickable:!1,hideOnClick:!1,renderBullet:null,renderProgressbar:null,renderFraction:null,renderCustom:null,progressbarOpposite:!1,type:"bullets",dynamicBullets:!1,dynamicMainBullets:1,formatFractionCurrent:g=>g,formatFractionTotal:g=>g,bulletClass:`${i}-bullet`,bulletActiveClass:`${i}-bullet-active`,modifierClass:`${i}-`,currentClass:`${i}-current`,totalClass:`${i}-total`,hiddenClass:`${i}-hidden`,progressbarFillClass:`${i}-progressbar-fill`,progressbarOppositeClass:`${i}-progressbar-opposite`,clickableClass:`${i}-clickable`,lockClass:`${i}-lock`,horizontalClass:`${i}-horizontal`,verticalClass:`${i}-vertical`,paginationDisabledClass:`${i}-disabled`}}),e.pagination={el:null,bullets:[]};let o,l=0;function u(){return!e.params.pagination.el||!e.pagination.el||Array.isArray(e.pagination.el)&&e.pagination.el.length===0}function d(g,w){const{bulletActiveClass:I}=e.params.pagination;g&&(g=g[`${w==="prev"?"previous":"next"}ElementSibling`],g&&(g.classList.add(`${I}-${w}`),g=g[`${w==="prev"?"previous":"next"}ElementSibling`],g&&g.classList.add(`${I}-${w}-${w}`)))}function h(g,w,I){if(g=g%I,w=w%I,w===g+1)return"next";if(w===g-1)return"previous"}function f(g){const w=g.target.closest(ps(e.params.pagination.bulletClass));if(!w)return;g.preventDefault();const I=Ol(w)*e.params.slidesPerGroup;if(e.params.loop){if(e.realIndex===I)return;const O=h(e.realIndex,I,e.slides.length);O==="next"?e.slideNext():O==="previous"?e.slidePrev():e.slideToLoop(I)}else e.slideTo(I)}function m(){const g=e.rtl,w=e.params.pagination;if(u())return;let I=e.pagination.el;I=Me(I);let O,L;const S=e.virtual&&e.params.virtual.enabled?e.virtual.slides.length:e.slides.length,v=e.params.loop?Math.ceil(S/e.params.slidesPerGroup):e.snapGrid.length;if(e.params.loop?(L=e.previousRealIndex||0,O=e.params.slidesPerGroup>1?Math.floor(e.realIndex/e.params.slidesPerGroup):e.realIndex):typeof e.snapIndex<"u"?(O=e.snapIndex,L=e.previousSnapIndex):(L=e.previousIndex||0,O=e.activeIndex||0),w.type==="bullets"&&e.pagination.bullets&&e.pagination.bullets.length>0){const x=e.pagination.bullets;let C,N,M;if(w.dynamicBullets&&(o=qp(x[0],e.isHorizontal()?"width":"height",!0),I.forEach(k=>{k.style[e.isHorizontal()?"width":"height"]=`${o*(w.dynamicMainBullets+4)}px`}),w.dynamicMainBullets>1&&L!==void 0&&(l+=O-(L||0),l>w.dynamicMainBullets-1?l=w.dynamicMainBullets-1:l<0&&(l=0)),C=Math.max(O-l,0),N=C+(Math.min(x.length,w.dynamicMainBullets)-1),M=(N+C)/2),x.forEach(k=>{const K=[...["","-next","-next-next","-prev","-prev-prev","-main"].map(Z=>`${w.bulletActiveClass}${Z}`)].map(Z=>typeof Z=="string"&&Z.includes(" ")?Z.split(" "):Z).flat();k.classList.remove(...K)}),I.length>1)x.forEach(k=>{const K=Ol(k);K===O?k.classList.add(...w.bulletActiveClass.split(" ")):e.isElement&&k.setAttribute("part","bullet"),w.dynamicBullets&&(K>=C&&K<=N&&k.classList.add(...`${w.bulletActiveClass}-main`.split(" ")),K===C&&d(k,"prev"),K===N&&d(k,"next"))});else{const k=x[O];if(k&&k.classList.add(...w.bulletActiveClass.split(" ")),e.isElement&&x.forEach((K,Z)=>{K.setAttribute("part",Z===O?"bullet-active":"bullet")}),w.dynamicBullets){const K=x[C],Z=x[N];for(let U=C;U<=N;U+=1)x[U]&&x[U].classList.add(...`${w.bulletActiveClass}-main`.split(" "));d(K,"prev"),d(Z,"next")}}if(w.dynamicBullets){const k=Math.min(x.length,w.dynamicMainBullets+4),K=(o*k-o)/2-M*o,Z=g?"right":"left";x.forEach(U=>{U.style[e.isHorizontal()?Z:"top"]=`${K}px`})}}I.forEach((x,C)=>{if(w.type==="fraction"&&(x.querySelectorAll(ps(w.currentClass)).forEach(N=>{N.textContent=w.formatFractionCurrent(O+1)}),x.querySelectorAll(ps(w.totalClass)).forEach(N=>{N.textContent=w.formatFractionTotal(v)})),w.type==="progressbar"){let N;w.progressbarOpposite?N=e.isHorizontal()?"vertical":"horizontal":N=e.isHorizontal()?"horizontal":"vertical";const M=(O+1)/v;let k=1,K=1;N==="horizontal"?k=M:K=M,x.querySelectorAll(ps(w.progressbarFillClass)).forEach(Z=>{Z.style.transform=`translate3d(0,0,0) scaleX(${k}) scaleY(${K})`,Z.style.transitionDuration=`${e.params.speed}ms`})}w.type==="custom"&&w.renderCustom?(Vl(x,w.renderCustom(e,O+1,v)),C===0&&s("paginationRender",x)):(C===0&&s("paginationRender",x),s("paginationUpdate",x)),e.params.watchOverflow&&e.enabled&&x.classList[e.isLocked?"add":"remove"](w.lockClass)})}function b(){const g=e.params.pagination;if(u())return;const w=e.virtual&&e.params.virtual.enabled?e.virtual.slides.length:e.grid&&e.params.grid.rows>1?e.slides.length/Math.ceil(e.params.grid.rows):e.slides.length;let I=e.pagination.el;I=Me(I);let O="";if(g.type==="bullets"){let L=e.params.loop?Math.ceil(w/e.params.slidesPerGroup):e.snapGrid.length;e.params.freeMode&&e.params.freeMode.enabled&&L>w&&(L=w);for(let S=0;S<L;S+=1)g.renderBullet?O+=g.renderBullet.call(e,S,g.bulletClass):O+=`<${g.bulletElement} ${e.isElement?'part="bullet"':""} class="${g.bulletClass}"></${g.bulletElement}>`}g.type==="fraction"&&(g.renderFraction?O=g.renderFraction.call(e,g.currentClass,g.totalClass):O=`<span class="${g.currentClass}"></span> / <span class="${g.totalClass}"></span>`),g.type==="progressbar"&&(g.renderProgressbar?O=g.renderProgressbar.call(e,g.progressbarFillClass):O=`<span class="${g.progressbarFillClass}"></span>`),e.pagination.bullets=[],I.forEach(L=>{g.type!=="custom"&&Vl(L,O||""),g.type==="bullets"&&e.pagination.bullets.push(...L.querySelectorAll(ps(g.bulletClass)))}),g.type!=="custom"&&s("paginationRender",I[0])}function E(){e.params.pagination=kM(e,e.originalParams.pagination,e.params.pagination,{el:"swiper-pagination"});const g=e.params.pagination;if(!g.el)return;let w;typeof g.el=="string"&&e.isElement&&(w=e.el.querySelector(g.el)),!w&&typeof g.el=="string"&&(w=[...document.querySelectorAll(g.el)]),w||(w=g.el),!(!w||w.length===0)&&(e.params.uniqueNavElements&&typeof g.el=="string"&&Array.isArray(w)&&w.length>1&&(w=[...e.el.querySelectorAll(g.el)],w.length>1&&(w=w.find(I=>vd(I,".swiper")[0]===e.el))),Array.isArray(w)&&w.length===1&&(w=w[0]),Object.assign(e.pagination,{el:w}),w=Me(w),w.forEach(I=>{g.type==="bullets"&&g.clickable&&I.classList.add(...(g.clickableClass||"").split(" ")),I.classList.add(g.modifierClass+g.type),I.classList.add(e.isHorizontal()?g.horizontalClass:g.verticalClass),g.type==="bullets"&&g.dynamicBullets&&(I.classList.add(`${g.modifierClass}${g.type}-dynamic`),l=0,g.dynamicMainBullets<1&&(g.dynamicMainBullets=1)),g.type==="progressbar"&&g.progressbarOpposite&&I.classList.add(g.progressbarOppositeClass),g.clickable&&I.addEventListener("click",f),e.enabled||I.classList.add(g.lockClass)}))}function P(){const g=e.params.pagination;if(u())return;let w=e.pagination.el;w&&(w=Me(w),w.forEach(I=>{I.classList.remove(g.hiddenClass),I.classList.remove(g.modifierClass+g.type),I.classList.remove(e.isHorizontal()?g.horizontalClass:g.verticalClass),g.clickable&&(I.classList.remove(...(g.clickableClass||"").split(" ")),I.removeEventListener("click",f))})),e.pagination.bullets&&e.pagination.bullets.forEach(I=>I.classList.remove(...g.bulletActiveClass.split(" ")))}r("changeDirection",()=>{if(!e.pagination||!e.pagination.el)return;const g=e.params.pagination;let{el:w}=e.pagination;w=Me(w),w.forEach(I=>{I.classList.remove(g.horizontalClass,g.verticalClass),I.classList.add(e.isHorizontal()?g.horizontalClass:g.verticalClass)})}),r("init",()=>{e.params.pagination.enabled===!1?_():(E(),b(),m())}),r("activeIndexChange",()=>{typeof e.snapIndex>"u"&&m()}),r("snapIndexChange",()=>{m()}),r("snapGridLengthChange",()=>{b(),m()}),r("destroy",()=>{P()}),r("enable disable",()=>{let{el:g}=e.pagination;g&&(g=Me(g),g.forEach(w=>w.classList[e.enabled?"remove":"add"](e.params.pagination.lockClass)))}),r("lock unlock",()=>{m()}),r("click",(g,w)=>{const I=w.target,O=Me(e.pagination.el);if(e.params.pagination.el&&e.params.pagination.hideOnClick&&O&&O.length>0&&!I.classList.contains(e.params.pagination.bulletClass)){if(e.navigation&&(e.navigation.nextEl&&I===e.navigation.nextEl||e.navigation.prevEl&&I===e.navigation.prevEl))return;const L=O[0].classList.contains(e.params.pagination.hiddenClass);s(L===!0?"paginationShow":"paginationHide"),O.forEach(S=>S.classList.toggle(e.params.pagination.hiddenClass))}});const j=()=>{e.el.classList.remove(e.params.pagination.paginationDisabledClass);let{el:g}=e.pagination;g&&(g=Me(g),g.forEach(w=>w.classList.remove(e.params.pagination.paginationDisabledClass))),E(),b(),m()},_=()=>{e.el.classList.add(e.params.pagination.paginationDisabledClass);let{el:g}=e.pagination;g&&(g=Me(g),g.forEach(w=>w.classList.add(e.params.pagination.paginationDisabledClass))),P()};Object.assign(e.pagination,{enable:j,disable:_,render:b,update:m,init:E,destroy:P})}function NM(t){let{swiper:e,extendParams:n,on:r}=t;n({a11y:{enabled:!0,notificationClass:"swiper-notification",prevSlideMessage:"Previous slide",nextSlideMessage:"Next slide",firstSlideMessage:"This is the first slide",lastSlideMessage:"This is the last slide",paginationBulletMessage:"Go to slide {{index}}",slideLabelMessage:"{{index}} / {{slidesLength}}",containerMessage:null,containerRoleDescriptionMessage:null,containerRole:null,itemRoleDescriptionMessage:null,slideRole:"group",id:null,scrollOnFocus:!0}}),e.a11y={clicked:!1};let s=null,i,o,l=new Date().getTime();function u(z){const D=s;D.length!==0&&Vl(D,z)}function d(z){z===void 0&&(z=16);const D=()=>Math.round(16*Math.random()).toString(16);return"x".repeat(z).replace(/x/g,D)}function h(z){z=Me(z),z.forEach(D=>{D.setAttribute("tabIndex","0")})}function f(z){z=Me(z),z.forEach(D=>{D.setAttribute("tabIndex","-1")})}function m(z,D){z=Me(z),z.forEach(V=>{V.setAttribute("role",D)})}function b(z,D){z=Me(z),z.forEach(V=>{V.setAttribute("aria-roledescription",D)})}function E(z,D){z=Me(z),z.forEach(V=>{V.setAttribute("aria-controls",D)})}function P(z,D){z=Me(z),z.forEach(V=>{V.setAttribute("aria-label",D)})}function j(z,D){z=Me(z),z.forEach(V=>{V.setAttribute("id",D)})}function _(z,D){z=Me(z),z.forEach(V=>{V.setAttribute("aria-live",D)})}function g(z){z=Me(z),z.forEach(D=>{D.setAttribute("aria-disabled",!0)})}function w(z){z=Me(z),z.forEach(D=>{D.setAttribute("aria-disabled",!1)})}function I(z){if(z.keyCode!==13&&z.keyCode!==32)return;const D=e.params.a11y,V=z.target;if(!(e.pagination&&e.pagination.el&&(V===e.pagination.el||e.pagination.el.contains(z.target))&&!z.target.matches(ps(e.params.pagination.bulletClass)))){if(e.navigation&&e.navigation.prevEl&&e.navigation.nextEl){const G=Me(e.navigation.prevEl);Me(e.navigation.nextEl).includes(V)&&(e.isEnd&&!e.params.loop||e.slideNext(),e.isEnd?u(D.lastSlideMessage):u(D.nextSlideMessage)),G.includes(V)&&(e.isBeginning&&!e.params.loop||e.slidePrev(),e.isBeginning?u(D.firstSlideMessage):u(D.prevSlideMessage))}e.pagination&&V.matches(ps(e.params.pagination.bulletClass))&&V.click()}}function O(){if(e.params.loop||e.params.rewind||!e.navigation)return;const{nextEl:z,prevEl:D}=e.navigation;D&&(e.isBeginning?(g(D),f(D)):(w(D),h(D))),z&&(e.isEnd?(g(z),f(z)):(w(z),h(z)))}function L(){return e.pagination&&e.pagination.bullets&&e.pagination.bullets.length}function S(){return L()&&e.params.pagination.clickable}function v(){const z=e.params.a11y;L()&&e.pagination.bullets.forEach(D=>{e.params.pagination.clickable&&(h(D),e.params.pagination.renderBullet||(m(D,"button"),P(D,z.paginationBulletMessage.replace(/\{\{index\}\}/,Ol(D)+1)))),D.matches(ps(e.params.pagination.bulletActiveClass))?D.setAttribute("aria-current","true"):D.removeAttribute("aria-current")})}const x=(z,D,V)=>{h(z),z.tagName!=="BUTTON"&&(m(z,"button"),z.addEventListener("keydown",I)),P(z,V),E(z,D)},C=z=>{o&&o!==z.target&&!o.contains(z.target)&&(i=!0),e.a11y.clicked=!0},N=()=>{i=!1,requestAnimationFrame(()=>{requestAnimationFrame(()=>{e.destroyed||(e.a11y.clicked=!1)})})},M=z=>{l=new Date().getTime()},k=z=>{if(e.a11y.clicked||!e.params.a11y.scrollOnFocus||new Date().getTime()-l<100)return;const D=z.target.closest(`.${e.params.slideClass}, swiper-slide`);if(!D||!e.slides.includes(D))return;o=D;const V=e.slides.indexOf(D)===e.activeIndex,G=e.params.watchSlidesProgress&&e.visibleSlides&&e.visibleSlides.includes(D);V||G||z.sourceCapabilities&&z.sourceCapabilities.firesTouchEvents||(e.isHorizontal()?e.el.scrollLeft=0:e.el.scrollTop=0,requestAnimationFrame(()=>{i||(e.params.loop?e.slideToLoop(e.getSlideIndexWhenGrid(parseInt(D.getAttribute("data-swiper-slide-index"))),0):e.slideTo(e.getSlideIndexWhenGrid(e.slides.indexOf(D)),0),i=!1)}))},K=()=>{const z=e.params.a11y;z.itemRoleDescriptionMessage&&b(e.slides,z.itemRoleDescriptionMessage),z.slideRole&&m(e.slides,z.slideRole);const D=e.slides.length;z.slideLabelMessage&&e.slides.forEach((V,G)=>{const W=e.params.loop?parseInt(V.getAttribute("data-swiper-slide-index"),10):G,te=z.slideLabelMessage.replace(/\{\{index\}\}/,W+1).replace(/\{\{slidesLength\}\}/,D);P(V,te)})},Z=()=>{const z=e.params.a11y;e.el.append(s);const D=e.el;z.containerRoleDescriptionMessage&&b(D,z.containerRoleDescriptionMessage),z.containerMessage&&P(D,z.containerMessage),z.containerRole&&m(D,z.containerRole);const V=e.wrapperEl,G=z.id||V.getAttribute("id")||`swiper-wrapper-${d(16)}`,W=e.params.autoplay&&e.params.autoplay.enabled?"off":"polite";j(V,G),_(V,W),K();let{nextEl:te,prevEl:oe}=e.navigation?e.navigation:{};te=Me(te),oe=Me(oe),te&&te.forEach(pe=>x(pe,G,z.nextSlideMessage)),oe&&oe.forEach(pe=>x(pe,G,z.prevSlideMessage)),S()&&Me(e.pagination.el).forEach(Ne=>{Ne.addEventListener("keydown",I)}),Yn().addEventListener("visibilitychange",M),e.el.addEventListener("focus",k,!0),e.el.addEventListener("focus",k,!0),e.el.addEventListener("pointerdown",C,!0),e.el.addEventListener("pointerup",N,!0)};function U(){s&&s.remove();let{nextEl:z,prevEl:D}=e.navigation?e.navigation:{};z=Me(z),D=Me(D),z&&z.forEach(G=>G.removeEventListener("keydown",I)),D&&D.forEach(G=>G.removeEventListener("keydown",I)),S()&&Me(e.pagination.el).forEach(W=>{W.removeEventListener("keydown",I)}),Yn().removeEventListener("visibilitychange",M),e.el&&typeof e.el!="string"&&(e.el.removeEventListener("focus",k,!0),e.el.removeEventListener("pointerdown",C,!0),e.el.removeEventListener("pointerup",N,!0))}r("beforeInit",()=>{s=Dl("span",e.params.a11y.notificationClass),s.setAttribute("aria-live","assertive"),s.setAttribute("aria-atomic","true")}),r("afterInit",()=>{e.params.a11y.enabled&&Z()}),r("slidesLengthChange snapGridLengthChange slidesGridLengthChange",()=>{e.params.a11y.enabled&&K()}),r("fromEdge toEdge afterInit lock unlock",()=>{e.params.a11y.enabled&&O()}),r("paginationUpdate",()=>{e.params.a11y.enabled&&v()}),r("destroy",()=>{e.params.a11y.enabled&&U()})}const AM=({className:t=""})=>a.jsx("svg",{viewBox:"0 0 24 24",className:t,"aria-hidden":"true",children:a.jsx("path",{d:"M4 9V4h5M20 15v5h-5M15 4h5v5M4 15v5h5",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})});function Gc({text:t,align:e="start"}){return a.jsx("div",{className:["absolute top-3 z-20 select-none pointer-events-none",e==="start"?"start-3":"end-3","rounded-full px-3 py-1.5 text-xs sm:text-sm font-extrabold","bg-white/85 text-slate-900 border border-slate-200","shadow-sm backdrop-blur-md"].join(" "),children:t})}function PM(t){R.useEffect(()=>{if(!t)return;const e=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=e||""}},[t])}function jM({beforeImage:t,afterImage:e,aspectClass:n="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/9]",ariaLabel:r}){const{t:s,lang:i}=zt(),o=R.useMemo(()=>i==="ar"||i==="he",[i]),l=R.useCallback((L,S,v,x)=>{const C=s==null?void 0:s[L];return typeof C=="string"&&C.trim()?C:i==="he"?x??v??S:i==="en"?v??S??x:S??v??x},[s,i]),u=l("ba_before","قبل","Before","לפני"),d=l("ba_after","بعد","After","אחרי"),h=R.useRef(null),[f,m]=R.useState(!1),[b,E]=R.useState(!1);PM(f||b);const P=R.useCallback(()=>E(!1),[]),j=R.useCallback(()=>E(!0),[]),_=R.useCallback(async()=>{var S;const L=h.current;if(L){if(document.fullscreenElement){try{await((S=document.exitFullscreen)==null?void 0:S.call(document))}catch{}m(!1);return}try{if(L.requestFullscreen){await L.requestFullscreen(),m(!0);return}j()}catch{j()}}},[j]);R.useEffect(()=>{const L=()=>{document.fullscreenElement||m(!1)};return document.addEventListener("fullscreenchange",L),()=>document.removeEventListener("fullscreenchange",L)},[]),R.useEffect(()=>{const L=S=>{var v;S.key==="Escape"&&(b&&E(!1),document.fullscreenElement&&((v=document.exitFullscreen)==null||v.call(document)))};return document.addEventListener("keydown",L),()=>document.removeEventListener("keydown",L)},[b]);const g=R.useMemo(()=>r||l("ba_aria","قبل / بعد","Before / After","לפני / אחרי"),[r,l]),w=R.useMemo(()=>l("ba_zoom","تكبير","Zoom","הגדלה"),[l]),I=R.useMemo(()=>l("ba_close","إغلاق","Close","סגור"),[l]),O=L=>{L.stopPropagation(),_()};return a.jsxs(a.Fragment,{children:[a.jsxs("div",{ref:h,className:["relative w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm",n,f?"fixed inset-0 z-[9999] rounded-none border-0":""].join(" "),dir:o?"rtl":"ltr","aria-label":g,style:{WebkitTapHighlightColor:"transparent"},children:[a.jsx("button",{type:"button",onClick:O,className:"absolute top-2 end-2 z-30 h-10 w-10 rounded-full bg-black/45 text-white backdrop-blur-md flex items-center justify-center hover:bg-black/55 transition","aria-label":f||b?I:w,children:a.jsx(AM,{className:"w-5 h-5"})}),a.jsxs("div",{className:"absolute inset-0 grid grid-cols-2",children:[a.jsxs("button",{type:"button",onClick:O,className:"relative overflow-hidden text-start cursor-zoom-in","aria-label":`${u} - ${w}`,children:[a.jsx(Gc,{text:u,align:o?"end":"start"}),a.jsx("img",{src:t,alt:u,draggable:!1,loading:"lazy",decoding:"async",className:"w-full h-full object-cover",sizes:"(max-width: 640px) 50vw, 35vw"}),a.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 via-black/5 to-transparent","aria-hidden":"true"})]}),a.jsxs("button",{type:"button",onClick:O,className:"relative overflow-hidden text-start cursor-zoom-in","aria-label":`${d} - ${w}`,children:[a.jsx(Gc,{text:d,align:o?"start":"end"}),a.jsx("img",{src:e,alt:d,draggable:!1,loading:"lazy",decoding:"async",className:"w-full h-full object-cover",sizes:"(max-width: 640px) 50vw, 35vw"}),a.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 via-black/5 to-transparent","aria-hidden":"true"})]})]}),a.jsxs("div",{className:"pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-20",children:[a.jsx("div",{className:"absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-black/10 via-black/0 to-black/10"}),a.jsx("div",{className:"absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-white/80"})]})]}),b&&a.jsxs("div",{className:"fixed inset-0 z-[10000] flex items-center justify-center bg-black/80 backdrop-blur-md",onClick:P,role:"dialog","aria-modal":"true","aria-label":l("ba_previewAria","معاينة قبل وبعد","Before/After preview","תצוגה לפני/אחרי"),children:[a.jsx("button",{type:"button",onClick:L=>{L.stopPropagation(),P()},className:"absolute top-5 end-5 text-white hover:text-yellow-400 transition","aria-label":I,children:a.jsx(Vd,{className:"w-7 h-7"})}),a.jsx("div",{className:"w-[94vw] max-w-5xl bg-white/95 border border-white/20 rounded-3xl overflow-hidden shadow-2xl",onClick:L=>L.stopPropagation(),children:a.jsxs("div",{className:"relative w-full aspect-[4/5] sm:aspect-[16/9] grid grid-cols-2",children:[a.jsxs("div",{className:"relative overflow-hidden",children:[a.jsx(Gc,{text:u,align:o?"end":"start"}),a.jsx("img",{src:t,alt:u,className:"w-full h-full object-cover",draggable:!1,loading:"eager",decoding:"async"})]}),a.jsxs("div",{className:"relative overflow-hidden",children:[a.jsx(Gc,{text:d,align:o?"start":"end"}),a.jsx("img",{src:e,alt:d,className:"w-full h-full object-cover",draggable:!1,loading:"eager",decoding:"async"})]}),a.jsxs("div",{className:"pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 z-20",children:[a.jsx("div",{className:"absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-black/10 via-black/0 to-black/10"}),a.jsx("div",{className:"absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] bg-white/80"})]})]})})]})]})}function RM(t){return t==="he"?{title:"לפני / אחרי",subtitle:"השוואה ברורה בין התוצאה לפני ואחרי הניקוי.",previous:"התוצאה הקודמת",next:"התוצאה הבאה",counter:(e,n)=>`${e} מתוך ${n}`,swipeHint:"החליקו לצדדים כדי לראות תוצאות נוספות",carouselLabel:"גלריית תוצאות לפני ואחרי",resultLabel:e=>`תוצאת ניקוי מספר ${e}`}:t==="en"?{title:"Before / After",subtitle:"A clear comparison of the result before and after cleaning.",previous:"Previous result",next:"Next result",counter:(e,n)=>`${e} of ${n}`,swipeHint:"Swipe sideways to see more results",carouselLabel:"Before and after results gallery",resultLabel:e=>`Cleaning result ${e}`}:{title:"قبل / بعد",subtitle:"مقارنة واضحة للنتيجة قبل التنظيف وبعده.",previous:"النتيجة السابقة",next:"النتيجة التالية",counter:(e,n)=>`${e} من ${n}`,swipeHint:"اسحب لليمين أو اليسار لمشاهدة نتائج إضافية",carouselLabel:"معرض نتائج قبل وبعد التنظيف",resultLabel:e=>`نتيجة التنظيف رقم ${e}`}}function MM({items:t,pairs:e,hideDescription:n=!1}){const{lang:r,isRTL:s}=zt(),i=R.useRef(null),[o,l]=R.useState(0),u=R.useMemo(()=>RM(r),[r]),d=R.useMemo(()=>Array.isArray(t)?t.filter(j=>(j==null?void 0:j.before)&&(j==null?void 0:j.after)):Array.isArray(e)?e.filter(j=>(j==null?void 0:j.before)&&(j==null?void 0:j.after)):[],[t,e]),h=d.length,f=h>1,m=R.useCallback(()=>{const j=i.current;!j||!f||j.slidePrev()},[f]),b=R.useCallback(()=>{const j=i.current;!j||!f||j.slideNext()},[f]);if(!h)return null;const E=s?gp:mp,P=s?mp:gp;return a.jsxs("section",{className:"lumora-before-after-carousel mt-2",dir:s?"rtl":"ltr","aria-label":u.carouselLabel,children:[n?null:a.jsxs("header",{className:"mx-auto mb-5 max-w-2xl text-center",children:[a.jsx("h3",{className:"text-xl font-black text-slate-950 sm:text-2xl",children:u.title}),a.jsx("p",{className:"mt-2 text-sm font-medium leading-6 text-slate-600 sm:text-base",children:u.subtitle})]}),a.jsxs("div",{className:"relative",children:[f?a.jsx("div",{className:`\r
              absolute start-3 top-3 z-40\r
              inline-flex min-h-9 items-center justify-center\r
              rounded-full border border-white/20\r
              bg-slate-950/60 px-3\r
              text-xs font-extrabold text-white\r
              shadow-lg backdrop-blur-md\r
              sm:start-4 sm:top-4\r
            `,"aria-live":"polite","aria-atomic":"true",children:u.counter(o+1,h)}):null,a.jsx(vE,{modules:[CM,NM,IM],onSwiper:j=>{i.current=j,l(j.realIndex||0)},onSlideChange:j=>{l(j.realIndex)},spaceBetween:20,slidesPerView:1,loop:f,allowTouchMove:f,grabCursor:f,keyboard:{enabled:f,onlyInViewport:!0},pagination:f?{clickable:!0,dynamicBullets:h>7}:!1,speed:420,threshold:5,resistanceRatio:.7,watchOverflow:!0,observer:!0,observeParents:!0,className:"overflow-hidden rounded-3xl","aria-label":u.carouselLabel,style:{"--swiper-pagination-bullet-size":"9px","--swiper-pagination-bullet-horizontal-gap":"5px"},children:d.map((j,_)=>a.jsx(wE,{"aria-label":u.resultLabel(_+1),children:a.jsx(jM,{beforeImage:j.before,afterImage:j.after})},`${j.before}-${j.after}-${_}`))},r+":"+d.map(j=>j.id||"").join("|")),f?a.jsxs(a.Fragment,{children:[a.jsx("button",{type:"button",onClick:m,className:`\r
                absolute start-3 top-1/2 z-40\r
                hidden h-12 w-12 -translate-y-1/2\r
                items-center justify-center\r
                rounded-full border border-white/25\r
                bg-slate-950/60 text-white\r
                shadow-[0_10px_30px_rgba(15,23,42,0.30)]\r
                backdrop-blur-md transition\r
                hover:scale-105 hover:bg-slate-950/75\r
                active:scale-95\r
                focus-visible:outline-none\r
                focus-visible:ring-4 focus-visible:ring-white/40\r
                sm:flex\r
              `,"aria-label":u.previous,children:a.jsx(E,{className:"h-6 w-6",strokeWidth:2.5,"aria-hidden":"true"})}),a.jsx("button",{type:"button",onClick:b,className:`\r
                absolute end-3 top-1/2 z-40\r
                hidden h-12 w-12 -translate-y-1/2\r
                items-center justify-center\r
                rounded-full border border-white/25\r
                bg-slate-950/60 text-white\r
                shadow-[0_10px_30px_rgba(15,23,42,0.30)]\r
                backdrop-blur-md transition\r
                hover:scale-105 hover:bg-slate-950/75\r
                active:scale-95\r
                focus-visible:outline-none\r
                focus-visible:ring-4 focus-visible:ring-white/40\r
                sm:flex\r
              `,"aria-label":u.next,children:a.jsx(P,{className:"h-6 w-6",strokeWidth:2.5,"aria-hidden":"true"})})]}):null]}),f?a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:`\r
              mt-3 flex items-center justify-center gap-2\r
              text-center text-xs font-bold text-slate-500\r
              sm:hidden\r
            `,children:[a.jsx(W2,{className:"h-4 w-4 shrink-0 text-blue-600","aria-hidden":"true"}),a.jsx("span",{children:u.swipeHint})]}),a.jsxs("div",{className:"mt-3 grid grid-cols-2 gap-2 sm:hidden",children:[a.jsxs("button",{type:"button",onClick:m,className:`\r
                inline-flex min-h-11 items-center justify-center gap-2\r
                rounded-2xl border border-slate-200\r
                bg-white px-3 text-sm font-extrabold text-slate-700\r
                shadow-sm transition\r
                active:scale-[0.98] active:bg-slate-50\r
                focus-visible:outline-none\r
                focus-visible:ring-4 focus-visible:ring-blue-100\r
              `,children:[a.jsx(E,{className:"h-4 w-4","aria-hidden":"true"}),a.jsx("span",{children:u.previous})]}),a.jsxs("button",{type:"button",onClick:b,className:`\r
                inline-flex min-h-11 items-center justify-center gap-2\r
                rounded-2xl bg-blue-600\r
                px-3 text-sm font-extrabold text-white\r
                shadow-sm transition\r
                active:scale-[0.98] active:bg-blue-700\r
                focus-visible:outline-none\r
                focus-visible:ring-4 focus-visible:ring-blue-100\r
              `,children:[a.jsx("span",{children:u.next}),a.jsx(P,{className:"h-4 w-4","aria-hidden":"true"})]})]})]}):null,a.jsx("style",{children:`
        .lumora-before-after-carousel .swiper-pagination {
          position: relative !important;
          inset: auto !important;
          display: flex;
          min-height: 30px;
          align-items: center;
          justify-content: center;
          margin-top: 10px !important;
        }

        .lumora-before-after-carousel .swiper-pagination-bullet {
          opacity: 0.42;
          background: rgb(100 116 139);
          transition:
            width 180ms ease,
            opacity 180ms ease,
            background-color 180ms ease;
        }

        .lumora-before-after-carousel .swiper-pagination-bullet-active {
          width: 24px;
          border-radius: 999px;
          opacity: 1;
          background: rgb(37 99 235);
        }

        @media (prefers-reduced-motion: reduce) {
          .lumora-before-after-carousel *,
          .lumora-before-after-carousel *::before,
          .lumora-before-after-carousel *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `})]})}function LM({sofaPairs:t=[]}){const{lang:e}=zt(),n=e==="ar"||e==="he",r=R.useCallback((i,o,l)=>e==="he"?l:e==="en"?o:i,[e]);R.useEffect(()=>{t.slice(0,2).flatMap(o=>[o==null?void 0:o.before,o==null?void 0:o.after]).filter(Boolean).forEach(o=>{const l=new Image;l.decoding="async",l.src=o})},[t]);const s=t.length;return a.jsxs("section",{id:"cleaning-showcase",dir:n?"rtl":"ltr",className:`\r
        mx-auto\r
        w-full\r
        max-w-6xl\r
        px-4\r
        py-10\r
        sm:px-6\r
        sm:py-14\r
        lg:py-16\r
      `,children:[a.jsxs("header",{className:"mx-auto mb-7 max-w-3xl text-center sm:mb-9",children:[a.jsxs("div",{className:`\r
            inline-flex\r
            items-center\r
            gap-2\r
            rounded-full\r
            border\r
            border-[rgba(17,21,47,0.10)]\r
            bg-white\r
            px-3.5\r
            py-1.5\r
            text-xs\r
            font-extrabold\r
            text-[var(--lumora-navy-900)]\r
            shadow-sm\r
          `,children:[a.jsx("span",{"aria-hidden":"true",className:`\r
              h-2\r
              w-2\r
              rounded-full\r
              bg-[var(--lumora-lime)]\r
              shadow-[0_0_0_4px_rgba(174,221,57,0.12)]\r
            `}),a.jsx("span",{children:r("نتائج حقيقية","Real results","תוצאות אמיתיות")})]}),a.jsx("h2",{className:`\r
            mt-4\r
            text-[clamp(25px,5vw,39px)]\r
            font-black\r
            leading-tight\r
            tracking-tight\r
            text-[var(--lumora-navy-900)]\r
          `,children:r("الفرق واضح من أول نظرة","The difference is clear","רואים את ההבדל מיד")}),a.jsx("p",{className:`\r
            mx-auto\r
            mt-3\r
            max-w-2xl\r
            text-sm\r
            font-medium\r
            leading-7\r
            text-slate-600\r
            sm:text-base\r
          `,children:r("صور حقيقية قبل وبعد تنظيف الكنب، بدون مبالغة وبدون فلاتر.","Real before-and-after sofa cleaning results, without exaggeration or filters.","תמונות אמיתיות לפני ואחרי ניקוי ספות, ללא הגזמה וללא פילטרים.")}),s>0&&a.jsxs("div",{className:`\r
              mt-4\r
              inline-flex\r
              items-center\r
              gap-2\r
              rounded-xl\r
              bg-[rgba(16,148,192,0.07)]\r
              px-3\r
              py-2\r
              text-xs\r
              font-bold\r
              text-[var(--lumora-navy-900)]\r
            `,children:[a.jsx("span",{className:"text-[var(--lumora-cyan)]",children:s}),a.jsx("span",{children:r("نتائج موثقة","documented results","תוצאות מתועדות")})]})]}),a.jsx("div",{className:"mx-auto max-w-5xl",children:s>0?a.jsx(MM,{pairs:t,hideDescription:!0}):a.jsx(DM,{title:r("سيتم إضافة النتائج قريبًا","Results will be added soon","התוצאות יתווספו בקרוב"),description:r("صور قبل وبعد تنظيف الكنب ستظهر هنا.","Before-and-after sofa cleaning images will appear here.","תמונות לפני ואחרי ניקוי ספות יופיעו כאן.")})})]})}function DM({title:t,description:e}){return a.jsxs("div",{className:`\r
        rounded-3xl\r
        border\r
        border-slate-200\r
        bg-white\r
        px-5\r
        py-10\r
        text-center\r
        shadow-sm\r
        sm:px-8\r
        sm:py-14\r
      `,children:[a.jsx("div",{"aria-hidden":"true",className:`\r
          mx-auto\r
          flex\r
          h-14\r
          w-14\r
          items-center\r
          justify-center\r
          rounded-2xl\r
          bg-[rgba(174,221,57,0.12)]\r
        `,children:a.jsx("span",{className:`\r
            h-5\r
            w-5\r
            rounded-full\r
            bg-[var(--lumora-lime)]\r
          `})}),a.jsx("h3",{className:`\r
          mt-4\r
          text-lg\r
          font-black\r
          text-[var(--lumora-navy-900)]\r
        `,children:t}),a.jsx("p",{className:"mt-2 text-sm leading-6 text-slate-500",children:e})]})}const pw={ar:[{icon:"coverage",q:"بأي مناطق بتخدموا؟",short:"نقدّم خدماتنا في مناطق الشمال والمركز.",details:"اكتب اسم بلدتك داخل الطلب، وسنتأكد من توفر الخدمة في منطقتك قبل تثبيت الموعد."},{icon:"price",q:"كيف بيتحدد السعر؟",short:"السعر يتحدد حسب نوع الخدمة وتفاصيل كل عنصر.",details:"الكنب يُحسب حسب عدد المقاعد. فرشات النوم حسب العدد والحجم وتنظيف وجه واحد أو وجهين. السجاد حسب طول وعرض كل سجادة وحالتها. بعد إرسال الطلب والصور اللازمة يتم تأكيد السعر."},{icon:"schedule",q:"بقدر أطلب أكثر من خدمة بنفس الطلب؟",short:"نعم، بتقدر تجمع الكنب والسجاد وفرشات النوم برسالة واحدة.",details:"أضف أي عدد من الخدمات داخل نفس الطلب. مثلًا: كنب مع سجادتين وثلاث فرشات نوم، وبعدها يتم إرسال كل التفاصيل برسالة واتساب واحدة."},{icon:"fabric",q:"شو بصير إذا كل فرشة نوم مختلفة؟",short:"بتقدر تضيف كل تركيبة فرشات لحالها.",details:"مثلًا: فرشتان مفردتان وجه واحد، وفرشة مزدوجة وجهين. أضف كل مجموعة مختلفة بسطر مستقل وحدد العدد والحجم وعدد الأوجه."},{icon:"price",q:"شو بصير إذا كل سجادة إلها قياس مختلف؟",short:"كل سجادة بتنضاف مع طولها وعرضها بشكل مستقل.",details:"أضف سجادة أولى بطول وعرض معين، وبعدها أضف سجادة ثانية بقياس مختلف. وإذا ما بتعرف قياس سجادة معينة، اختَر خيار أن القياسات غير معروفة."},{icon:"results",q:"هل لازم أرسل صور؟",short:"الصور بتساعد على فهم الحالة وتأكيد السعر.",details:"بعد إرسال الطلب عبر واتساب، أرسل صورًا واضحة للكنب أو فرشات النوم أو السجاد المطلوب تنظيفه. الصور تساعد على تقييم الحالة والبقع وتحديد السعر بشكل أدق."},{icon:"dry",q:"كم بيستغرق التنظيف وكم بده لينشف؟",short:"المدة تختلف حسب الكمية ونوع القماش والتهوية.",details:"نعطيك تقديرًا تقريبيًا بعد مراجعة الطلب. وقت التجفيف يتأثر بنوع القماش والطقس والتهوية، وفتح الشبابيك أو تشغيل مروحة يساعد على تسريع التجفيف."},{icon:"results",q:"هل كل البقع بتروح؟",short:"نعمل على إزالة البقع قدر الإمكان، لكن النتيجة تختلف حسب نوعها وعمرها.",details:"بعض البقع القديمة أو المثبتة داخل القماش قد لا تختفي بالكامل. نوضح الحالة المتوقعة قبل بدء العمل ونتجنب أي معالجة قد تضر بالقماش."},{icon:"safety",q:"هل مواد التنظيف مناسبة للأقمشة؟",short:"نختار طريقة ومواد مناسبة حسب نوع السطح والقماش.",details:"يتم فحص نوع القماش والحالة قبل التنظيف واختيار الطريقة المناسبة. من المهم إبلاغنا عن أي حساسية أو تعليمات خاصة قبل الموعد."},{icon:"time",q:"هل خدمة تنظيف الزجاج متاحة؟",short:"خدمة الزجاج غير متاحة للحجز حاليًا.",details:"تظهر الخدمة داخل الموقع للتعريف بها، لكنها متوقفة مؤقتًا ولا يمكن إضافتها إلى الطلب حاليًا. الخدمات المتاحة الآن هي الكنب والسجاد وفرشات النوم."},{icon:"schedule",q:"شو لازم أجهز قبل ما توصلوا؟",short:"أبعد الأغراض الصغيرة وجهّز مصدر ماء وكهرباء قريب.",details:"يفضل إبعاد الأغراض الصغيرة عن منطقة العمل والتأكد من وجود ماء وكهرباء قريبين. أخبرنا مسبقًا عن الدرج أو الطابق المرتفع أو أي تعليمات خاصة للوصول."}],en:[{icon:"coverage",q:"Which areas do you serve?",short:"We provide services across northern and central areas.",details:"Enter your town inside the order, and we will confirm service availability before scheduling the appointment."},{icon:"price",q:"How is the price determined?",short:"The price depends on the service and the details of every item.",details:"Sofas are calculated by the number of seats. Mattresses depend on quantity, size, and whether one or both sides are cleaned. Carpets depend on the length, width, and condition of each carpet. The final price is confirmed after reviewing the order and photos."},{icon:"schedule",q:"Can I request several services in one order?",short:"Yes. Sofas, carpets, and mattresses can be combined in one order.",details:"Add any number of services to the same order. For example, you can request sofa cleaning, two carpets, and three mattresses, then send everything in one WhatsApp message."},{icon:"fabric",q:"What if my mattresses have different sizes or cleaning needs?",short:"Every different mattress combination can be added separately.",details:"For example, add two single mattresses cleaned on one side, then add one double mattress cleaned on both sides as a separate row."},{icon:"price",q:"What if every carpet has different measurements?",short:"Each carpet can be entered with its own length and width.",details:"Add the first carpet with its measurements, then add another carpet with different measurements. You can also mark an individual carpet as having unknown measurements."},{icon:"results",q:"Do I need to send photos?",short:"Photos help us understand the condition and confirm the price.",details:"After sending the order through WhatsApp, send clear photos of the sofas, mattresses, or carpets. Photos help us assess stains, condition, and the required work."},{icon:"dry",q:"How long does cleaning and drying take?",short:"Timing depends on quantity, fabric type, weather, and ventilation.",details:"We provide an approximate duration after reviewing the order. Opening windows or using a fan may help speed up the drying process."},{icon:"results",q:"Will every stain be removed?",short:"We remove stains whenever possible, but results depend on the stain.",details:"Some old or deeply set stains may not disappear completely. We explain the expected result and avoid treatments that could damage the fabric."},{icon:"safety",q:"Are the cleaning materials suitable for fabrics?",short:"The cleaning method and materials are selected according to the surface.",details:"We check the fabric type and condition before cleaning. Please inform us in advance about allergies or any special requirements."},{icon:"time",q:"Is glass cleaning currently available?",short:"Glass cleaning is currently unavailable for booking.",details:"The service remains visible on the website for information, but it is temporarily paused and cannot be added to an order. Sofa, carpet, and mattress cleaning are currently available."},{icon:"schedule",q:"What should I prepare before you arrive?",short:"Clear small items and prepare nearby water and electricity.",details:"Move small objects away from the work area and ensure that water and electricity are available nearby. Tell us about stairs, high floors, or special access instructions."}],he:[{icon:"coverage",q:"באילו אזורים אתם נותנים שירות?",short:"השירות ניתן באזורי הצפון והמרכז.",details:"הזינו את שם היישוב בהזמנה, ואנו נאשר שהשירות זמין באזור לפני קביעת המועד."},{icon:"price",q:"איך נקבע המחיר?",short:"המחיר נקבע לפי סוג השירות והפרטים של כל פריט.",details:"בספות החישוב הוא לפי מספר המושבים. במזרנים לפי הכמות, הגודל וניקוי צד אחד או שני צדדים. בשטיחים לפי האורך, הרוחב והמצב של כל שטיח. המחיר הסופי מאושר לאחר בדיקת ההזמנה והתמונות."},{icon:"schedule",q:"אפשר להזמין כמה שירותים באותה הזמנה?",short:"כן. ניתן לשלב ספות, שטיחים ומזרנים בהזמנה אחת.",details:"אפשר להוסיף כל מספר של שירותים לאותה הזמנה. לדוגמה: ספה, שני שטיחים ושלושה מזרנים, ולשלוח את כל הפרטים בהודעת WhatsApp אחת."},{icon:"fabric",q:"מה עושים אם כל מזרן שונה?",short:"ניתן להוסיף כל שילוב של מזרנים בנפרד.",details:"לדוגמה: שני מזרני יחיד לניקוי צד אחד ומזרן זוגי לניקוי שני צדדים. כל שילוב שונה מתווסף בשורה נפרדת."},{icon:"price",q:"מה עושים אם לכל שטיח יש מידות שונות?",short:"כל שטיח מתווסף עם האורך והרוחב שלו.",details:"הוסיפו את השטיח הראשון עם המידות שלו ולאחר מכן שטיח נוסף עם מידות שונות. אפשר גם לסמן שהמידות של שטיח מסוים אינן ידועות."},{icon:"results",q:"האם צריך לשלוח תמונות?",short:"תמונות עוזרות להבין את המצב ולאשר את המחיר.",details:"לאחר שליחת ההזמנה דרך WhatsApp, שלחו תמונות ברורות של הספות, המזרנים או השטיחים. התמונות עוזרות להעריך את הכתמים ואת העבודה הנדרשת."},{icon:"dry",q:"כמה זמן לוקח הניקוי והייבוש?",short:"הזמן משתנה לפי הכמות, סוג הבד, מזג האוויר והאוורור.",details:"לאחר בדיקת ההזמנה ניתן הערכת זמן. פתיחת חלונות או הפעלת מאוורר עשויה לזרז את הייבוש."},{icon:"results",q:"האם כל הכתמים יורדים?",short:"אנו מסירים כתמים ככל האפשר, אך התוצאה תלויה בסוג הכתם.",details:"כתמים ישנים או עמוקים לא תמיד נעלמים לחלוטין. נסביר מראש מהי התוצאה הצפויה ונימנע מטיפול שעלול לפגוע בבד."},{icon:"safety",q:"האם חומרי הניקוי מתאימים לבדים?",short:"השיטה והחומרים נבחרים לפי סוג המשטח והבד.",details:"לפני הניקוי בודקים את סוג הבד ואת מצבו. חשוב לעדכן מראש על רגישויות או דרישות מיוחדות."},{icon:"time",q:"האם שירות ניקוי הזכוכית זמין?",short:"ניקוי זכוכית אינו זמין כרגע להזמנה.",details:"השירות עדיין מוצג באתר לצורכי מידע, אך הוא מושהה זמנית ולא ניתן להוסיף אותו להזמנה. כרגע זמינים ניקוי ספות, שטיחים ומזרנים."},{icon:"schedule",q:"מה צריך להכין לפני שאתם מגיעים?",short:"יש לפנות חפצים קטנים ולהכין מים וחשמל בקרבת מקום.",details:"מומלץ להזיז חפצים קטנים מאזור העבודה ולוודא שיש מקור מים וחשמל קרוב. יש לעדכן מראש על מדרגות, קומה גבוהה או הוראות גישה מיוחדות."}]},OM={time:yp,schedule:h2,safety:qm,results:Bo,dry:T2,coverage:Ox,price:E2,fabric:Tl};function VM(t){return String(t??"item").replace(/[^a-zA-Z0-9_-]/g,"-")}function FM({id:t,icon:e,question:n,short:r,details:s,isOpen:i,onToggle:o,dir:l="ltr",variant:u="default"}){const d=R.useMemo(()=>OM[e]||Bo,[e]),h=l==="rtl",f=u==="compact",m=VM(t),b=`faq-button-${m}`,E=`faq-panel-${m}`,P=h?"إغلاق الإجابة":"Close answer",j=h?"فتح الإجابة":"Open answer",_=()=>{o==null||o(t)};return a.jsxs("article",{className:["overflow-hidden rounded-2xl border bg-white","transition-[border-color,box-shadow,transform] duration-300",i?"border-blue-200 shadow-[0_14px_38px_rgba(37,99,235,0.12)]":"border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md"].join(" "),dir:l,children:[a.jsx("h3",{children:a.jsxs("button",{id:b,type:"button",onClick:_,"aria-expanded":i,"aria-controls":E,"aria-label":`${i?P:j}: ${n}`,className:["flex w-full items-start justify-between gap-4","text-start transition-colors","focus-visible:outline-none","focus-visible:ring-4 focus-visible:ring-inset","focus-visible:ring-blue-100",f?"px-4 py-4":"px-5 py-5",i?"bg-blue-50/45":"bg-white hover:bg-slate-50/70"].join(" "),children:[a.jsxs("span",{className:"flex min-w-0 flex-1 items-start gap-3",children:[a.jsx("span",{className:["mt-0.5 inline-flex shrink-0 items-center justify-center","rounded-xl border border-blue-100 bg-blue-50","text-blue-700 transition",f?"h-9 w-9":"h-10 w-10",i?"border-blue-200 bg-blue-100":""].join(" "),"aria-hidden":"true",children:a.jsx(d,{className:f?"h-4 w-4":"h-[18px] w-[18px]",strokeWidth:2.3})}),a.jsxs("span",{className:"min-w-0 flex-1",children:[a.jsx("span",{className:["block font-extrabold leading-6 text-slate-950",f?"text-sm":"text-sm sm:text-base"].join(" "),children:n}),r?a.jsx("span",{className:["mt-1.5 block font-medium leading-6 text-slate-600",f?"text-[13px]":"text-sm"].join(" "),children:r}):null]})]}),a.jsx("span",{className:["mt-1 flex h-8 w-8 shrink-0 items-center justify-center","rounded-full border transition",i?"border-blue-200 bg-blue-100 text-blue-700":"border-slate-200 bg-white text-slate-500"].join(" "),"aria-hidden":"true",children:a.jsx(Xa,{className:["h-4 w-4 transition-transform duration-300",i?"rotate-180":""].join(" "),strokeWidth:2.5})})]})}),a.jsx("div",{id:E,role:"region","aria-labelledby":b,"aria-hidden":!i,className:["grid transition-[grid-template-rows,opacity] duration-300 ease-out",i?"grid-rows-[1fr] opacity-100":"grid-rows-[0fr] opacity-0"].join(" "),children:a.jsx("div",{className:"overflow-hidden",children:s?a.jsx("div",{className:["border-t border-slate-100","text-sm font-medium leading-7 text-slate-600","whitespace-pre-line",f?"px-4 pb-5 pt-4 sm:ps-16":"px-5 pb-6 pt-4 sm:ps-[76px]"].join(" "),children:s}):a.jsx("div",{className:["border-t border-slate-100 text-sm text-slate-500",f?"px-4 pb-5 pt-4 sm:ps-16":"px-5 pb-6 pt-4 sm:ps-[76px]"].join(" "),children:r})})})]})}function zM({items:t=[],dir:e="ltr",variant:n="default"}){const[r,s]=R.useState(null);R.useEffect(()=>{s(null)},[t]);const i=o=>{s(l=>l===o?null:o)};return!Array.isArray(t)||t.length===0?null:a.jsx("div",{className:n==="compact"?"space-y-2.5":"space-y-3",dir:e,children:t.map((o,l)=>{const u=(o==null?void 0:o.id)||`faq-${l}`;return a.jsx(FM,{id:u,icon:o==null?void 0:o.icon,question:(o==null?void 0:o.q)||"",short:(o==null?void 0:o.short)||"",details:(o==null?void 0:o.details)||"",isOpen:r===u,onToggle:i,dir:e,variant:n},`${u}-${(o==null?void 0:o.q)||l}`)})})}function UM(){const{lang:t}=zt(),n=t==="ar"||t==="he"?"rtl":"ltr",r=pw[t]||pw.en,s=R.useMemo(()=>t==="ar"?{title:"الأسئلة الشائعة",subtitle:"إجابات واضحة على أهم الأسئلة قبل طلب خدمة التنظيف.",showLess:"عرض أقل",showAll:"عرض كل الأسئلة",showMoreWithCount:i=>`عرض ${i} أسئلة إضافية`}:t==="he"?{title:"שאלות נפוצות",subtitle:"תשובות ברורות לשאלות החשובות לפני הזמנת שירות ניקיון.",showLess:"הצג פחות",showAll:"הצג את כל השאלות",showMoreWithCount:i=>`הצג עוד ${i}`}:{title:"Frequently Asked Questions",subtitle:"Clear answers to the most important questions before requesting a cleaning service.",showLess:"Show less",showAll:"Show all questions",showMoreWithCount:i=>`Show ${i} more`},[t]);return a.jsxs("section",{id:"faq",dir:n,className:"mx-auto max-w-5xl scroll-mt-[calc(var(--app-topbar-h,72px)+16px)] px-4 py-14 sm:px-6 sm:py-16",children:[a.jsxs("header",{className:"mb-7 text-center sm:mb-9",children:[a.jsx("div",{className:"inline-flex items-center justify-center rounded-[28px] border border-slate-200 bg-white px-6 py-3 shadow-sm sm:px-10 sm:py-4",children:a.jsx("h2",{className:"text-[clamp(20px,4vw,34px)] font-extrabold text-blue-600",children:s.title})}),a.jsx("div",{className:"mx-auto mt-3 h-[3px] w-24 rounded-full bg-blue-600"}),a.jsx("p",{className:"mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7",children:s.subtitle})]}),a.jsx(zM,{items:r,dir:n,variant:"compact",visibleMobile:r.length,visibleDesktop:r.length,showAll:!0,onToggleShowAll:()=>{},t:s})]})}const mf=("amir@lumora.example".trim()||"amir@lumora.example").trim().toLowerCase();function BM(t){switch((t==null?void 0:t.code)||""){case"auth/invalid-email":return"عنوان البريد الإلكتروني غير صحيح.";case"auth/missing-password":return"اكتب كلمة المرور.";case"auth/invalid-credential":case"auth/user-not-found":case"auth/wrong-password":return"اسم المستخدم أو كلمة المرور غير صحيحة.";case"auth/user-disabled":return"تم تعطيل هذا الحساب. راجع إعدادات Firebase.";case"auth/too-many-requests":return"تمت محاولات كثيرة. انتظر قليلًا ثم جرّب مرة ثانية.";case"auth/network-request-failed":return"تعذر الاتصال بالإنترنت. افحص الاتصال وحاول مرة ثانية.";case"auth/operation-not-allowed":return"تسجيل الدخول بالبريد غير مفعّل في Firebase.";default:return"تعذر تسجيل الدخول. حاول مرة ثانية."}}function $M({onAuthorized:t,onExit:e}){const[n,r]=R.useState(""),[s,i]=R.useState(""),[o,l]=R.useState(!0),[u,d]=R.useState(!1),[h,f]=R.useState(!1),[m,b]=R.useState(""),E=!mf,P=async j=>{var g;if(j.preventDefault(),h)return;const _=n.trim().toLowerCase();if(E){b("لازم تضيف بريد الأدمن داخل ملف .env.local أولًا.");return}if(_!=="amir"){b("تأكد من اسم المستخدم.");return}if(!s){b("اكتب كلمة المرور.");return}f(!0),b("");try{await lj($n,o?$_:Rg);const w=await aj($n,mf,s);if(String(((g=w.user)==null?void 0:g.email)||"").trim().toLowerCase()!==mf){await Ua($n),b("هذا الحساب غير مخوّل للدخول إلى لوحة الإدارة.");return}i(""),t==null||t(w.user)}catch(w){console.error("Admin sign-in failed:",w),b(BM(w))}finally{f(!1)}};return a.jsxs("main",{className:`\r
        relative flex min-h-screen items-center justify-center\r
        overflow-hidden bg-[#F6F8FC]\r
        px-4 py-8\r
      `,dir:"rtl",children:[a.jsx("div",{className:`\r
          pointer-events-none absolute start-[-130px] top-[-140px]\r
          h-[330px] w-[330px]\r
          rounded-full bg-blue-100/70 blur-3xl\r
        `,"aria-hidden":"true"}),a.jsx("div",{className:`\r
          pointer-events-none absolute bottom-[-160px] end-[-130px]\r
          h-[350px] w-[350px]\r
          rounded-full bg-slate-200/70 blur-3xl\r
        `,"aria-hidden":"true"}),a.jsxs("div",{className:"relative w-full max-w-md",children:[a.jsxs("section",{className:`\r
            overflow-hidden rounded-[30px]\r
            border border-slate-200 bg-white\r
            shadow-[0_24px_70px_rgba(15,23,42,0.12)]\r
          `,"aria-labelledby":"admin-login-title",children:[a.jsxs("header",{className:`\r
              border-b border-slate-100\r
              bg-slate-50/80 px-5 py-6\r
              text-center sm:px-7\r
            `,children:[a.jsx("div",{className:`\r
                mx-auto flex h-14 w-14\r
                items-center justify-center\r
                rounded-2xl bg-blue-600\r
                text-white\r
                shadow-[0_10px_28px_rgba(37,99,235,0.28)]\r
              `,"aria-hidden":"true",children:a.jsx(qm,{className:"h-7 w-7"})}),a.jsx("h1",{id:"admin-login-title",className:`\r
                mt-4 text-2xl font-black\r
                tracking-tight text-slate-950\r
              `,children:"لوحة إدارة Lumora"}),a.jsx("p",{className:`\r
                mx-auto mt-2 max-w-sm\r
                text-sm font-medium leading-6\r
                text-slate-500\r
              `,children:"سجّل الدخول بحساب الإدارة للوصول إلى البيانات وإدارة العمل."})]}),a.jsxs("form",{onSubmit:P,className:"px-5 py-6 sm:px-7",noValidate:!0,children:[a.jsxs("div",{children:[a.jsx("label",{htmlFor:"admin-email",className:`\r
                  block text-sm font-extrabold\r
                  text-slate-800\r
                `,children:"اسم المستخدم"}),a.jsxs("div",{className:"relative mt-2",children:[a.jsx(V2,{className:`\r
                    pointer-events-none absolute\r
                    start-4 top-1/2 h-5 w-5\r
                    -translate-y-1/2 text-slate-400\r
                  `,"aria-hidden":"true"}),a.jsx("input",{id:"admin-email",type:"text",value:n,onChange:j=>{r(j.target.value),b("")},autoComplete:"username",autoCapitalize:"none",placeholder:"amir",disabled:h,className:`\r
                    h-13 w-full rounded-2xl\r
                    border border-slate-200\r
                    bg-white py-3\r
                    pe-4 ps-12\r
                    text-sm font-bold text-slate-900\r
                    outline-none transition\r
                    placeholder:font-medium\r
                    placeholder:text-slate-400\r
                    focus:border-blue-500\r
                    focus:ring-4 focus:ring-blue-100\r
                    disabled:cursor-not-allowed\r
                    disabled:bg-slate-50\r
                    disabled:opacity-70\r
                  `})]})]}),a.jsxs("div",{className:"mt-5",children:[a.jsx("label",{htmlFor:"admin-password",className:`\r
                  block text-sm font-extrabold\r
                  text-slate-800\r
                `,children:"كلمة المرور"}),a.jsxs("div",{className:"relative mt-2",children:[a.jsx(D2,{className:`\r
                    pointer-events-none absolute\r
                    start-4 top-1/2 h-5 w-5\r
                    -translate-y-1/2 text-slate-400\r
                  `,"aria-hidden":"true"}),a.jsx("input",{id:"admin-password",type:u?"text":"password",value:s,onChange:j=>{i(j.target.value),b("")},autoComplete:"current-password",placeholder:"أدخل كلمة المرور",disabled:h,className:`\r
                    h-13 w-full rounded-2xl\r
                    border border-slate-200\r
                    bg-white py-3\r
                    pe-12 ps-12\r
                    text-sm font-bold text-slate-900\r
                    outline-none transition\r
                    placeholder:font-medium\r
                    placeholder:text-slate-400\r
                    focus:border-blue-500\r
                    focus:ring-4 focus:ring-blue-100\r
                    disabled:cursor-not-allowed\r
                    disabled:bg-slate-50\r
                    disabled:opacity-70\r
                  `}),a.jsx("button",{type:"button",onClick:()=>d(j=>!j),disabled:h,className:`\r
                    absolute end-2 top-1/2\r
                    flex h-10 w-10\r
                    -translate-y-1/2\r
                    items-center justify-center\r
                    rounded-xl text-slate-500\r
                    transition\r
                    hover:bg-slate-100\r
                    hover:text-slate-800\r
                    focus-visible:outline-none\r
                    focus-visible:ring-2\r
                    focus-visible:ring-blue-300\r
                    disabled:cursor-not-allowed\r
                    disabled:opacity-50\r
                  `,"aria-label":u?"إخفاء كلمة المرور":"إظهار كلمة المرور",children:u?a.jsx(N2,{className:"h-5 w-5","aria-hidden":"true"}):a.jsx(P2,{className:"h-5 w-5","aria-hidden":"true"})})]})]}),a.jsxs("label",{className:`\r
                mt-4 flex cursor-pointer\r
                items-start gap-3\r
                rounded-2xl border border-slate-200\r
                bg-slate-50/70 p-3.5\r
              `,children:[a.jsx("input",{type:"checkbox",checked:o,onChange:j=>l(j.target.checked),disabled:h,className:`\r
                  mt-0.5 h-4 w-4 shrink-0\r
                  rounded border-slate-300\r
                  text-blue-600\r
                  focus:ring-blue-500\r
                `}),a.jsxs("span",{children:[a.jsx("span",{className:`\r
                    block text-sm font-extrabold\r
                    text-slate-800\r
                  `,children:"تذكّر هذا الجهاز"}),a.jsx("span",{className:`\r
                    mt-0.5 block text-xs\r
                    font-medium leading-5\r
                    text-slate-500\r
                  `,children:"ألغِ الخيار إذا كان الجهاز مشتركًا مع أشخاص آخرين."})]})]}),m?a.jsx("div",{className:`\r
                  mt-4 rounded-2xl\r
                  border border-rose-200\r
                  bg-rose-50 px-4 py-3\r
                  text-sm font-bold leading-6\r
                  text-rose-700\r
                `,role:"alert",children:m}):null,a.jsx("button",{type:"submit",disabled:h||E,className:`\r
                mt-5 inline-flex min-h-12\r
                w-full items-center justify-center\r
                gap-2 rounded-2xl\r
                bg-blue-600 px-5\r
                text-sm font-extrabold text-white\r
                shadow-[0_10px_28px_rgba(37,99,235,0.25)]\r
                transition\r
                hover:bg-blue-700\r
                active:scale-[0.98]\r
                focus-visible:outline-none\r
                focus-visible:ring-4\r
                focus-visible:ring-blue-200\r
                disabled:cursor-not-allowed\r
                disabled:bg-slate-300\r
                disabled:shadow-none\r
              `,children:h?a.jsxs(a.Fragment,{children:[a.jsx(Dx,{className:"h-5 w-5 animate-spin","aria-hidden":"true"}),a.jsx("span",{children:"جارٍ تسجيل الدخول..."})]}):a.jsxs(a.Fragment,{children:[a.jsx("span",{children:"دخول إلى لوحة الإدارة"}),a.jsx(Lx,{className:"h-4 w-4 rotate-180","aria-hidden":"true"})]})}),e?a.jsx("button",{type:"button",onClick:e,disabled:h,className:`\r
                  mt-2 min-h-11 w-full\r
                  rounded-2xl border\r
                  border-slate-200 bg-white\r
                  px-4 text-sm font-extrabold\r
                  text-slate-600 transition\r
                  hover:bg-slate-50\r
                  hover:text-slate-900\r
                  focus-visible:outline-none\r
                  focus-visible:ring-4\r
                  focus-visible:ring-slate-200\r
                  disabled:cursor-not-allowed\r
                  disabled:opacity-50\r
                `,children:"العودة إلى الموقع"}):null]})]}),a.jsx("p",{className:`\r
            mt-4 text-center text-xs\r
            font-medium leading-5 text-slate-400\r
          `,children:"الوصول مخصص لحساب الإدارة المعتمد فقط."})]})]})}const HM=["كنب","فرشات","كراسي سفرة","موكيت","سجاد","برادي"],xd=["נצרת","חיפה","עכו","כפר קאסם","עין מאהל","נוף הגליל","מוקייבלה","סולם"],qM=new Intl.NumberFormat("he-IL",{maximumFractionDigits:2}),WM=t=>qM.format(t/100)+" ₪",Gn=t=>String(t).replace(/[٠-٩]/g,e=>e.charCodeAt(0)-1632).replace(/[۰-۹]/g,e=>e.charCodeAt(0)-1776),$g=t=>[t.getFullYear(),String(t.getMonth()+1).padStart(2,"0"),String(t.getDate()).padStart(2,"0")].join("-");function Yt(){const t=new Intl.DateTimeFormat("en",{timeZone:"Asia/Jerusalem",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date);return["year","month","day"].map(e=>t.find(n=>n.type===e).value).join("-")}const hn=t=>new Date(t+"T12:00:00");function Tr(t,e){const n=hn(t);return n.setDate(n.getDate()+e),$g(n)}function ns(t,e=0){const n=hn(t);return $g(new Date(n.getFullYear(),n.getMonth()+e,1,12))}const Xi=t=>hn(t).toLocaleDateString("ar",{weekday:"long",day:"numeric",month:"long"}),xu=t=>t.trim().replace(/\s+/g," "),tt=t=>t.town+" "+t.number,Ca=t=>t.start+(t.end?" – "+t.end:""),GM=t=>Gn(t).replace(/[\s()\-]/g,"").replace(/^00/,"+").replace(/^0(?=\d)/,"+972");function KM(t){if(!t.trim())return"";const e=t.match(/https:\/\/[^\s<>"']+/gi)||[];for(const n of e)try{const r=new URL(n);if(!r.username&&!r.password&&!r.port&&["waze.com","www.waze.com","ul.waze.com"].includes(r.hostname))return r.href}catch{}throw Error("الصق رابط المكان من Waze عبر Send ثم Copy link.")}function bu(t){const e=Gn(t).trim().replace(/[٫,]/g,".");if(!/^\d{1,8}(\.\d{1,2})?$/.test(e))throw Error("افحص المبلغ بالشيكل.");const[n,r=""]=e.split(".");return Number(n)*100+Number(r.padEnd(2,"0"))}function QM(t){return{id:crypto.randomUUID(),rev:0,date:t,town:"",number:"",start:"",end:"",duration:"",price:"",phone:"",location:"",note:"",items:{},status:"booked"}}function YM(t){const e=xu(t.town),n=Gn(t.number).trim();if(!e||!/^\d{1,8}$/.test(n))throw Error("اكتب البلد ورقم الزبون، حتى لو الرقم 0.");if(!t.date||!t.start||t.end&&t.end<=t.start)throw Error("افحص اليوم ووقت الوصول ونهاية الفترة.");const r=GM(t.phone);if(r&&!/^\+[1-9]\d{7,14}$/.test(r))throw Error("افحص رقم التلفون.");const s=Gn(t.duration).trim();if(s&&(!/^\d{1,4}$/.test(s)||Number(s)<1))throw Error("اكتب مدّة الشغل بالدقايق.");const i={};for(const[l,u]of Object.entries(t.items)){const d=Gn(u).trim();if(d&&(!/^\d{1,5}$/.test(d)||Number(d)<1))throw Error("افحص كمية "+l);i[l]=d}const o=t.price.trim()?String(bu(t.price)/100):"";return{...t,town:e,number:n,phone:r,price:o,duration:s,items:i,note:t.note.trim(),location:KM(t.location)}}function Na({title:t,children:e}){return a.jsxs("label",{className:"wc-field",children:[a.jsx("span",{children:t}),e]})}function Kp(t){return Gn(t||"").normalize("NFKC").trim().toLowerCase().replace(/\s+/g," ")}function mw(t,e,n=!1){if(!e)return!0;const r=[tt(t),n?t.note:"",n?Object.keys(t.items||{}).join(" "):""].join(" ");if(Kp(r).includes(e))return!0;if(!/^[+\d\s()-]+$/.test(e))return!1;const s=e.replace(/\D/g,"");if(!s)return!1;const i=Gn(t.phone||"").replace(/\D/g,""),o=i.startsWith("972")?"0"+i.slice(3):i;return i.includes(s)||o.includes(s)}function gw({kind:t}){return a.jsxs("span",{className:"wc-missing-icon wc-missing-"+t,"aria-hidden":"true",children:[a.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:t==="location"?a.jsxs(a.Fragment,{children:[a.jsx("path",{d:"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"}),a.jsx("circle",{cx:"12",cy:"10",r:"2.3"})]}):a.jsx("path",{d:"m7 3 3 4-2 2c1.4 2.9 3.1 4.6 6 6l2-2 4 3c.4.3.5.8.3 1.3l-1 2.3c-.3.7-1 1.1-1.8 1C10 19.7 4.3 14 3.4 6.5c-.1-.8.3-1.5 1-1.8l2-1c.2-.1.4-.1.6-.1Z"})}),a.jsx("span",{className:"wc-plus-mark",children:"+"})]})}const gf=Array.from({length:24},(t,e)=>String(e).padStart(2,"0")),yf=["00","30"],xo=40;function yw({label:t,values:e,wheelRef:n,index:r,onIndex:s}){function i(o){const l=Math.max(0,Math.min(e.length-1,o));n.current.scrollTop=l*xo,s(l)}return a.jsxs("div",{className:"wc-wheel-column",children:[a.jsx("span",{children:t}),a.jsx("div",{className:"wc-wheel-frame",children:a.jsx("div",{className:"wc-wheel-scroll",ref:n,role:"spinbutton",tabIndex:0,"aria-label":t,"aria-valuemin":Number(e[0]),"aria-valuemax":Number(e[e.length-1]),"aria-valuenow":Number(e[r]),"aria-valuetext":e[r],onKeyDown:o=>{["ArrowUp","ArrowDown","Home","End"].includes(o.key)&&(o.preventDefault(),i(o.key==="Home"?0:o.key==="End"?e.length-1:r+(o.key==="ArrowDown"?1:-1)))},onScroll:o=>s(Math.max(0,Math.min(e.length-1,Math.round(o.currentTarget.scrollTop/xo)))),children:e.map((o,l)=>a.jsx("div",{"aria-hidden":"true","data-selected":l===r,onClick:()=>i(l),children:o},o))})})]})}function vf({title:t,value:e,placeholder:n,onPick:r,buttonRef:s,optional:i=!1,after:o=""}){const l=R.useRef(null),u=R.useRef(null),d=R.useRef(null),[h,f]=R.useState(0),[m,b]=R.useState(0),[E,P]=R.useState("");function j(){const w=e||o||String(new Date().getHours()).padStart(2,"0")+":00";let I=Number(w.slice(0,2))*2+(Number(w.slice(3,5))>=30?1:0);!e&&o&&(I=Math.min(47,I+1));const O=Math.floor(I/2),L=I%2;f(O),b(L),P(""),l.current.showModal(),u.current.scrollTop=O*xo,d.current.scrollTop=L*xo}function _(){const g=Math.min(23,Math.max(0,Math.round(u.current.scrollTop/xo))),w=Math.min(1,Math.max(0,Math.round(d.current.scrollTop/xo))),I=gf[g]+":"+yf[w];if(o&&I<=o){P("وقت النهاية لازم يكون بعد وقت الوصول.");return}l.current.close(),r(I)}return a.jsxs("div",{className:"wc-book-picker wc-book-picker-time",children:[a.jsx("span",{className:"wc-picker-label",children:t}),a.jsxs("button",{type:"button",ref:s,className:"wc-picker-box wc-clock-trigger","data-filled":!!e,"aria-haspopup":"dialog","aria-label":t+"، "+(e||n),onClick:j,children:[a.jsx("span",{className:"wc-picker-value",children:e?a.jsx("bdi",{dir:"ltr",children:e}):n}),a.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round","aria-hidden":"true",children:[a.jsx("circle",{cx:"12",cy:"12",r:"9"}),a.jsx("path",{d:"M12 6v6l4 2"})]})]}),a.jsxs("dialog",{ref:l,className:"wc-hour-dialog","aria-label":t,onCancel:g=>{g.preventDefault(),g.stopPropagation(),l.current.close()},onClick:g=>{if(g.target!==g.currentTarget)return;const w=g.currentTarget.getBoundingClientRect();(g.clientX<w.left||g.clientX>w.right||g.clientY<w.top||g.clientY>w.bottom)&&l.current.close()},children:[a.jsxs("div",{className:"wc-wheel-title",children:[a.jsx("strong",{children:t}),a.jsxs("bdi",{dir:"ltr",className:"wc-wheel-preview",children:[gf[h],":",yf[m]]})]}),a.jsxs("div",{className:"wc-wheel-pair",dir:"rtl",children:[a.jsx(yw,{label:"الساعة",values:gf,wheelRef:u,index:h,onIndex:g=>{f(g),P("")}}),a.jsx(yw,{label:"الدقائق",values:yf,wheelRef:d,index:m,onIndex:g=>{b(g),P("")}})]}),E&&a.jsx("p",{role:"alert",children:E}),a.jsxs("div",{className:"wc-wheel-actions",children:[a.jsx("button",{type:"button",className:"wc-primary",onClick:_,children:"تم"}),a.jsx("button",{type:"button",onClick:()=>l.current.close(),children:"إلغاء"})]}),i&&e&&a.jsx("button",{type:"button",className:"wc-hour-clear",onClick:()=>{l.current.close(),r("")},children:"مسح وقت النهاية"})]})]})}function wf({kind:t}){if(t==="waze")return a.jsxs("svg",{viewBox:"0 0 32 32","aria-hidden":"true",focusable:"false",children:[a.jsx("rect",{width:"32",height:"32",rx:"8",fill:"#33CCFF"}),a.jsx("path",{d:"M5.5 19c3 .2 3.2-1.4 3.2-4.2a9.1 9.1 0 1 1 9.1 9.1h-3.6c-4.5 0-7.3-1.7-8.7-4.9Z",fill:"white",stroke:"#18212B",strokeWidth:"1.7",strokeLinejoin:"round"}),a.jsxs("g",{fill:"#18212B",children:[a.jsx("circle",{cx:"13",cy:"23.6",r:"2.4"}),a.jsx("circle",{cx:"22",cy:"23.6",r:"2.4"}),a.jsx("circle",{cx:"15",cy:"13",r:"1.1"}),a.jsx("circle",{cx:"21.7",cy:"13",r:"1.1"})]}),a.jsx("path",{d:"M15.3 16.2q2.9 3.2 5.9 0",fill:"none",stroke:"#18212B",strokeWidth:"1.5",strokeLinecap:"round"})]});const e=a.jsx("path",{fill:"currentColor",d:"M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02z"});return t==="whatsapp"?a.jsxs("svg",{viewBox:"0 0 32 32","aria-hidden":"true",focusable:"false",children:[a.jsx("rect",{width:"32",height:"32",rx:"8",fill:"#25D366"}),a.jsx("path",{d:"M6.1 26.2l1.5-5.1a10.1 10.1 0 1 1 3.7 3.7z",fill:"none",stroke:"white",strokeWidth:"1.9",strokeLinejoin:"round"}),a.jsx("g",{transform:"translate(8.7 8) scale(.61)",color:"white",children:e})]}):a.jsxs("svg",{viewBox:"0 0 32 32","aria-hidden":"true",focusable:"false",children:[a.jsx("rect",{width:"32",height:"32",rx:"8",fill:"#27883F"}),a.jsx("g",{transform:"translate(4 4)",color:"white",children:e})]})}function XM({value:t,names:e,onChange:n,uid:r,available:s}){const[i,o]=R.useState(!1),[l,u]=R.useState(!1),[d,h]=R.useState(0),[f,m]=R.useState(!1),[b,E]=R.useState(!1),[P,j]=R.useState(""),_=ye.useId(),g=x=>String(x||"").normalize("NFKC").trim().replace(/\s+/g," ").toLocaleLowerCase(),w=g(t),I=e.find(x=>g(x)===w),O=l?e:w?e.filter(x=>g(x).includes(w)).slice(0,7):e.slice(0,12);function L(x){n(x),o(!1),u(!1),m(!1),h(0),j("")}function S(x){n(x),u(!1),o(!0),m(!1),h(0),j("")}async function v(){const x=String(t||"").trim().replace(/\s+/g," ");if(!(!x||!r||!s||b)){E(!0),j("");try{const C=Ot(Ce,"lumora_calendar",r,"settings","towns");let N=x;await qt(Ce,async M=>{const k=await M.get(C),K=k.exists()?k.data().names:xd;if(!Array.isArray(K))throw Error("تعذّر قراءة قائمة البلاد.");const Z=K.find(U=>g(U)===g(x));if(Z){N=Z;return}M.set(C,{names:[...K,x]})}),n(N),m(!1),o(!1),j("انضافت البلد للقائمة.")}catch(C){j(C.code==="permission-denied"?"ما في صلاحية لحفظ البلد بالقائمة.":"تعذّر إضافة البلد للقائمة. بتقدر تكمل الموعد عادي.")}finally{E(!1)}}}return a.jsxs("div",{className:"wc-town-smart",onBlur:x=>{x.currentTarget.contains(x.relatedTarget)||(o(!1),u(!1),w&&!I&&m(!0))},children:[a.jsx("label",{htmlFor:_,className:"wc-town-smart-label",children:"البلد"}),a.jsxs("div",{className:"wc-town-smart-control",children:[a.jsx("input",{id:_,type:"text",required:!0,autoComplete:"off",autoCapitalize:"off",spellCheck:!1,dir:"auto",value:t,placeholder:"اكتب أو اختار البلد…",role:"combobox","aria-autocomplete":"list","aria-expanded":i,"aria-controls":_+"-list",onChange:x=>S(x.target.value),onKeyDown:x=>{x.nativeEvent.isComposing||(x.key==="ArrowDown"?(x.preventDefault(),u(!1),o(!0),h(C=>Math.min(C+1,Math.max(0,O.length-1)))):x.key==="ArrowUp"?(x.preventDefault(),u(!1),o(!0),h(C=>Math.max(0,C-1))):x.key==="Escape"?(o(!1),u(!1)):x.key==="Enter"&&i&&(O.length?(x.preventDefault(),L(O[Math.min(d,O.length-1)])):w&&(x.preventDefault(),o(!1),m(!0))))}}),a.jsx("button",{type:"button",className:"wc-town-smart-arrow","aria-label":i?"إغلاق قائمة البلاد":"فتح قائمة البلاد","aria-expanded":i,onClick:()=>{i&&l?(o(!1),u(!1)):(u(!0),o(!0)),h(0),m(!1)},children:a.jsx("svg",{viewBox:"0 0 24 24",width:"19",height:"19",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"m6 9 6 6 6-6"})})})]}),i&&a.jsxs("div",{id:_+"-list",className:"wc-town-smart-options",role:"listbox","aria-label":"اقتراحات البلاد",children:[O.map((x,C)=>a.jsxs("button",{type:"button",role:"option","aria-selected":C===d,className:"wc-town-smart-option",onMouseEnter:()=>h(C),onClick:()=>L(x),children:[a.jsx("bdi",{dir:"auto",children:x}),g(x)===w&&a.jsx("span",{"aria-hidden":"true",children:"✓"})]},x)),!O.length&&a.jsx("p",{className:"wc-town-smart-empty",children:"ما لقينا بلد مطابقة."}),w&&!I&&a.jsxs("button",{type:"button",className:"wc-town-smart-custom",onClick:()=>{o(!1),m(!0)},children:["استخدام «",a.jsx("bdi",{dir:"auto",children:t.trim()}),"»"]})]}),f&&w&&!I&&!i&&a.jsxs("div",{className:"wc-town-smart-prompt",children:[a.jsxs("span",{children:["بدك تضيف ",a.jsxs("bdi",{dir:"auto",children:["«",t.trim(),"»"]})," لقائمة البلاد؟"]}),a.jsxs("div",{className:"wc-town-smart-prompt-actions",children:[a.jsx("button",{type:"button",disabled:b||!s,onClick:v,children:b?"جارٍ الإضافة…":"أضف للقائمة"}),a.jsx("button",{type:"button",onClick:()=>{m(!1),j("")},children:"لهالموعد بس"})]}),!s&&a.jsx("small",{children:"الإضافة للقائمة متاحة عند الاتصال."})]}),P&&a.jsx("small",{className:"wc-town-smart-feedback",role:"status",children:P})]})}const al={start:1,end:99999999,reserved:"",perTown:{},rev:0};function Jo(t){return String(t||"").normalize("NFKC").trim().replace(/\s+/g," ").toLocaleLowerCase()}function xE(t){const e=Gn(String(t||"")).trim();if(!e)return[];if(e.length>1500)throw Error("قائمة الأرقام المحجوزة طويلة.");const n=e.split(",").map(r=>{const s=r.trim().match(/^(\d{1,8})(?:\s*-\s*(\d{1,8}))?$/);if(!s)throw Error("افحص صيغة الأرقام المحجوزة.");const i=Number(s[1]),o=Number(s[2]||s[1]);if(i>o)throw Error("مجال محجوز غير صحيح.");return[i,o]});return n.sort((r,s)=>r[0]-s[0]),n}function JM(t,e){const n=t||al,r=Object.entries(n.perTown||{}).find(([s])=>Jo(s)===Jo(e));return r?r[1]:n}function ZM(t,e,n){if(!t||!n)return"";const r=JM(n,t),s=Number(r.start),i=Number(r.end);if(!Number.isSafeInteger(s)||!Number.isSafeInteger(i)||s<0||i>99999999||s>i)return"";let o;try{o=xE(r.reserved)}catch{return""}const l=new Set;for(const h of e){if(Jo(h.town)!==Jo(t))continue;const f=Gn(String(h.number||""));/^\d{1,8}$/.test(f)&&l.add(Number(f))}let u=s,d=0;for(;u<=i;){for(;d<o.length&&o[d][1]<u;)d++;const h=o[d];if(h&&h[0]<=u){u=h[1]+1;continue}if(l.has(u)){u++;continue}return String(u)}return""}function eL({uid:t,names:e}){var S;const[n,r]=ye.useState(null),[s,i]=ye.useState(""),[o,l]=ye.useState("automatic"),[u,d]=ye.useState("1"),[h,f]=ye.useState("99999999"),[m,b]=ye.useState(""),[E,P]=ye.useState(!1),[j,_]=ye.useState(""),[g,w]=ye.useState(!1);ye.useEffect(()=>Ms(Ot(Ce,"lumora_calendar",t,"settings","customer-numbers"),{includeMetadataChanges:!0},v=>{if(v.metadata.fromCache){r(null);return}r(v.exists()?v.data():al)},()=>{r(null),w(!0),_("تعذّر قراءة إعدادات الأرقام من Firebase.")}),[t]);const I=!!(s&&(n!=null&&n.perTown)&&Object.prototype.hasOwnProperty.call(n.perTown,s));ye.useEffect(()=>{var N;if(!n)return;const v=s&&((N=n.perTown)==null?void 0:N[s])||n,x=Number(v.start??1),C=Number(v.end??99999999);d(String(x)),f(String(C)),b(v.reserved||""),l(x===1&&C===99999999?"automatic":"range"),_(""),w(!1)},[n,s]),n&&s&&(S=n.perTown)!=null&&S[s];async function O(v){if(v.preventDefault(),E||!n)return;const x=o==="automatic"?"1":Gn(u).trim(),C=o==="automatic"?"99999999":Gn(h).trim();if(!/^\d{1,8}$/.test(x)||!/^\d{1,8}$/.test(C)||Number(x)>Number(C)){w(!0),_("افحص بداية المجال ونهايته.");return}try{xE(m)}catch(N){w(!0),_(N.message);return}P(!0),w(!1),_("");try{const N=Ot(Ce,"lumora_calendar",t,"settings","customer-numbers");await qt(Ce,async M=>{const k=await M.get(N),K=k.exists()?k.data():al;if((K.rev||0)!==(n.rev||0))throw Error("الإعدادات تغيّرت من جهاز ثاني. راجعها واحفظ من جديد.");const Z={start:Number(x),end:Number(C),reserved:m.trim()},U={...K,rev:(K.rev||0)+1,perTown:{...K.perTown||{}}};s?U.perTown[s]=Z:Object.assign(U,Z),M.set(N,U)}),_("انحفظت إعدادات الأرقام بنجاح.")}catch(N){w(!0),_(N.code?"تعذّر الحفظ. افحص اتصال Firebase والصلاحيات.":N.message)}finally{P(!1)}}async function L(){if(!(!s||!I||E||!n)){P(!0),_(""),w(!1);try{const v=Ot(Ce,"lumora_calendar",t,"settings","customer-numbers");await qt(Ce,async x=>{const C=await x.get(v),N=C.exists()?C.data():al;if((N.rev||0)!==(n.rev||0))throw Error("الإعدادات تغيّرت من جهاز ثاني.");const M={...N.perTown||{}};delete M[s],x.set(v,{...N,perTown:M,rev:(N.rev||0)+1})}),_("رجعنا البلد للإعدادات الافتراضية.")}catch(v){w(!0),_(v.code?"تعذّر حفظ التغيير في Firebase.":v.message)}finally{P(!1)}}}return a.jsxs("details",{className:"wc-customer-number-settings wc-number-ux",children:[a.jsxs("summary",{children:[a.jsx("span",{className:"wc-number-title",children:"🔢 ترقيم الزباين"}),a.jsx("small",{children:"تلقائي وقابل للتخصيص"})]}),a.jsxs("form",{onSubmit:O,children:[a.jsxs("div",{className:"wc-number-intro",children:[a.jsx("strong",{children:"الترقيم بصير تلقائيًا"}),a.jsx("span",{children:"بمجرد اختيار البلد بالحجز، النظام بقترح أصغر رقم فاضي حسب الإعدادات المحفوظة."})]}),a.jsxs("fieldset",{className:"wc-number-choice",children:[a.jsx("legend",{children:"طريقة الترقيم"}),a.jsxs("label",{className:"wc-number-radio",children:[a.jsx("input",{type:"radio",name:"wc-number-mode",checked:o==="automatic",onChange:()=>l("automatic")}),a.jsxs("span",{children:[a.jsx("strong",{children:"تلقائي"}),a.jsx("small",{children:"من 1، مع استثناء الأرقام المستخدمة والمحجوزة"})]})]}),a.jsxs("label",{className:"wc-number-radio",children:[a.jsx("input",{type:"radio",name:"wc-number-mode",checked:o==="range",onChange:()=>l("range")}),a.jsxs("span",{children:[a.jsx("strong",{children:"مجال محدد"}),a.jsx("small",{children:"اختار من أي رقم يبدأ الترقيم وينتهي"})]})]})]}),o==="range"&&a.jsxs("div",{className:"wc-customer-number-range",children:[a.jsxs("label",{children:["من رقم",a.jsx("input",{type:"number",min:"0",max:"99999999",required:!0,value:u,onChange:v=>d(v.target.value)})]}),a.jsxs("label",{children:["إلى رقم",a.jsx("input",{type:"number",min:"0",max:"99999999",required:!0,value:h,onChange:v=>f(v.target.value)})]})]}),a.jsxs("details",{className:"wc-number-advanced",children:[a.jsx("summary",{children:"خيارات متقدمة — تخصيص البلاد والأرقام القديمة"}),a.jsxs("div",{className:"wc-number-advanced-content",children:[a.jsxs("label",{children:["الإعدادات لأي بلد؟",a.jsxs("select",{value:s,onChange:v=>i(v.target.value),children:[a.jsx("option",{value:"",children:"كل البلاد — الافتراضي"}),e.map(v=>a.jsx("option",{value:v,children:v},v))]})]}),a.jsx("small",{children:s?I?"هاي البلد إلها إعداداتها الخاصة.":"هاي البلد حاليًا بتستخدم إعدادات كل البلاد.":"هاي الإعدادات بتطبق على البلاد اللي ما إلها تخصيص."}),a.jsxs("label",{children:["الأرقام القديمة المحجوزة",a.jsx("textarea",{rows:"2",dir:"ltr",placeholder:"1-150, 205, 208-220",value:m,onChange:v=>b(v.target.value)})]}),a.jsx("small",{children:"مثال: 1-150 بحجز كل الأرقام من 1 لغاية 150. الأرقام المسجلة بالمواعيد ما بنعيد اقتراحها."}),s&&I&&a.jsx("button",{type:"button",className:"wc-number-reset",disabled:E,onClick:L,children:"استخدام إعدادات كل البلاد لهالبلد"})]})]}),a.jsxs("div",{className:"wc-number-footer",children:[a.jsxs("span",{className:"wc-number-summary",children:[s||"كل البلاد"," · ",o==="automatic"?"ترقيم تلقائي":"من "+u+" إلى "+h]}),a.jsx("button",{type:"submit",disabled:E||!n,children:E?"جارٍ الحفظ…":"حفظ الإعدادات"})]}),j&&a.jsx("p",{role:"status",className:"wc-number-feedback","data-error":g,children:j}),!n&&a.jsx("p",{role:"status",children:"بانتظار الاتصال بإعدادات Firebase."}),a.jsx("small",{className:"wc-number-safety-note",children:"الرقم المقترح مش حجز نهائي. منع التكرار بين جهازين لسه بحاجة لمرحلة حماية Firebase."})]})]})}function tL({uid:t,names:e,available:n,onClose:r}){const s=R.useRef(null),i=R.useRef(!1),o=R.useRef(null),[l,u]=R.useState(null),[d,h]=R.useState(""),[f,m]=R.useState(!1),[b,E]=R.useState(!1),[P,j]=R.useState(!1),_=R.useRef(null),g=R.useRef(new Map);R.useEffect(()=>{var k;if(b||l!==null){const K=o.current;if(!K)return;K.focus({preventScroll:!0}),K.select(),(k=K.closest("form"))==null||k.scrollIntoView({block:"nearest"})}},[b,l]);function w(k){requestAnimationFrame(()=>{var K;(K=g.current.get(k)||_.current)==null||K.focus({preventScroll:!0})})}const I=b||l!==null,O=R.useRef(!1);function L(){i.current||xu(d)!==(l??"")&&!window.confirm("ترجع لقائمة البلاد وتترك التغيير بدون حفظ؟")||(E(!1),u(null),h(""),v(""),j(!1),w(l))}const[S,v]=R.useState("");R.useEffect(()=>{const k=s.current,K=document.activeElement;return k.showModal(),()=>{k.close(),K instanceof HTMLElement&&K.isConnected&&K.focus({preventScroll:!0})}},[]);function x(){i.current||(I?L():r())}function C(k){if(k.target!==k.currentTarget)return!1;const K=k.currentTarget.getBoundingClientRect();return k.clientX<K.left||k.clientX>K.right||k.clientY<K.top||k.clientY>K.bottom}async function N(k,K){var U;if(i.current||!n)return;const Z=xu(d);if(k!=="remove"&&(!Z||Z==="__other__")){j(!0),v("اكتب اسم بلد صالح."),(U=o.current)==null||U.focus();return}if(!(k==="remove"&&!window.confirm("تشيل "+K+" من خيارات الحجز؟ المواعيد القديمة بتضل محفوظة."))){i.current=!0,m(!0),j(!1),v("");try{const z=Ot(Ce,"lumora_calendar",t,"settings","towns");await qt(Ce,async D=>{const V=await D.get(z),G=V.exists()?V.data().names:xd;if(!Array.isArray(G))throw Error("تعذّر قراءة قائمة البلاد.");if(K!==null&&!G.includes(K))throw Error("القائمة تغيّرت من جهاز ثاني. اختار البلد من جديد.");if(k!=="remove"&&G.some(te=>te!==K&&xu(te)===Z))throw Error("هالبلد موجودة بالقائمة.");const W=k==="remove"?G.filter(te=>te!==K):k==="rename"?G.map(te=>te===K?Z:te):[...G,Z];D.set(z,{names:W})}),E(!1),u(null),h(""),w(k==="remove"?null:Z),v(k==="remove"?"انشالت البلد من الخيارات.":k==="rename"?"تم تعديل اسم البلد.":"انضافت البلد للخيارات.")}catch(z){j(!0),v(z.code?"تعذّر حفظ إعدادات البلاد. افحص الاتصال وصلاحية الإعدادات.":z.message)}finally{i.current=!1,m(!1)}}}function M(k){const K=k===null;return a.jsxs("form",{className:"wc-town-editor",onSubmit:Z=>{Z.preventDefault(),N(K?"add":"rename",k)},children:[a.jsx("label",{htmlFor:"wc-town-edit-input",children:K?"اسم البلد الجديدة":"تعديل اسم البلد"}),a.jsx("input",{id:"wc-town-edit-input",ref:o,type:"text",dir:"auto",required:!0,value:d,disabled:f,onChange:Z=>h(Z.target.value),placeholder:"اكتب اسم البلد",enterKeyHint:"done"}),a.jsxs("div",{className:"wc-town-edit-actions",children:[a.jsx("button",{className:"wc-town-save",type:"submit",disabled:!n||f||!d.trim(),children:f?"جارٍ الحفظ…":K?"إضافة":"حفظ"}),a.jsx("button",{type:"button",disabled:f,onClick:L,children:"إلغاء"}),!K&&a.jsx("button",{type:"button",className:"wc-town-delete",disabled:!n||f,onClick:()=>N("remove",k),children:"إزالة من الخيارات"})]})]})}return a.jsxs("dialog",{ref:s,className:"wc-town-settings wc-town-sheet",dir:"rtl","aria-labelledby":"wc-settings-title",onCancel:k=>{k.preventDefault(),x()},onPointerDown:k=>{O.current=C(k)},onPointerCancel:()=>{O.current=!1},onClick:k=>{const K=O.current&&C(k);O.current=!1,K&&x()},children:[a.jsxs("header",{children:[a.jsx("h2",{id:"wc-settings-title",children:"إعدادات المواعيد"}),a.jsx("button",{type:"button",className:"wc-town-close",disabled:f,"aria-label":I?"رجوع لقائمة البلاد":"إغلاق إعدادات المواعيد",onClick:x,children:I?"رجوع":"إغلاق"})]}),a.jsxs("div",{className:"wc-town-list-heading",children:[a.jsxs("h3",{children:["بلاد الحجز ",a.jsx("small",{children:e.length})]}),!b&&l===null&&a.jsx("button",{type:"button",ref:_,className:"wc-town-add",disabled:!n,onClick:()=>{h(""),v(""),j(!1),E(!0)},children:"+ إضافة بلد"})]}),b&&M(null),!n&&a.jsx("p",{role:"status",children:"بانتظار الاتصال بإعدادات البلاد."}),a.jsx("p",{className:"wc-town-feedback",role:"status","data-error":P,children:S}),a.jsx("ul",{className:"wc-town-list",children:e.map(k=>a.jsx("li",{children:l===k?M(k):a.jsxs(a.Fragment,{children:[a.jsx("bdi",{dir:"auto",children:k}),a.jsx("button",{type:"button",className:"wc-town-pencil",ref:K=>{K?g.current.set(k,K):g.current.delete(k)},title:"تعديل "+k,"aria-label":"تعديل "+k,disabled:!n||f||b||l!==null,onClick:()=>{h(k),v(""),j(!1),u(k)},children:a.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinejoin:"round",children:a.jsx("path",{d:"m15 5 4 4M4 20l4-1 12-12a2.8 2.8 0 0 0-4-4L4 15z"})})})]})},k))}),l!==null&&!e.includes(l)&&a.jsxs("div",{role:"status",children:["تغيّرت هالبلد من جهاز ثاني.",a.jsx("button",{type:"button",disabled:f,onClick:L,children:"رجوع للقائمة"})]}),!e.length&&!b&&n&&a.jsx("p",{children:"القائمة فاضية. فيك تضيف أول بلد."}),a.jsx(eL,{uid:t,names:e})]})}function vw({uid:t,close:e,embedded:n=!1,leaveGuard:r,schedulePosition:s,actionHost:i}){var fa;const o=n?"section":"dialog",l=R.useRef(null),u=R.useRef(!1),[d,h]=R.useState(()=>{try{const T=JSON.parse(localStorage.getItem("lumora-calendar-fab-v1"));return Number.isFinite(T==null?void 0:T.x)&&Number.isFinite(T==null?void 0:T.y)?T:null}catch{return null}}),f=(T,B)=>({x:Math.max(10,Math.min(T,window.innerWidth-74)),y:Math.max(85,Math.min(B,window.innerHeight-154))});R.useEffect(()=>{if(!d)return;const T=()=>h(B=>{if(!B)return B;const q=f(B.x,B.y);return B.x===q.x&&B.y===q.y?B:q});return window.addEventListener("resize",T),T(),()=>window.removeEventListener("resize",T)},[]);function m(T){if(T.button!==0||At||!T.target.closest('[aria-haspopup="true"]'))return;const q=T.target.closest('[aria-haspopup="true"]').getBoundingClientRect();l.current={pointerId:T.pointerId,startX:T.clientX,startY:T.clientY,x:q.left,y:q.top,moved:!1},u.current=!1;try{T.currentTarget.setPointerCapture(T.pointerId)}catch{}}function b(T){const B=l.current;if(!B||B.pointerId!==T.pointerId)return;const q=T.clientX-B.startX,ie=T.clientY-B.startY;!B.moved&&Math.hypot(q,ie)<9||(B.moved=!0,u.current=!0,h(f(B.x+q,B.y+ie)))}function E(T){const B=l.current;if(!B||B.pointerId!==T.pointerId||(l.current=null,!B.moved))return;const q=f(B.x+T.clientX-B.startX,B.y+T.clientY-B.startY);h(q);try{localStorage.setItem("lumora-calendar-fab-v1",JSON.stringify(q))}catch{}Xn(!1)}const[P,j]=R.useState(null),_=R.useRef(null),g=R.useRef(null);R.useEffect(()=>Ms(Ot(Ce,"lumora_calendar",t,"settings","customer-numbers"),{includeMetadataChanges:!0},T=>j(T.metadata.fromCache?null:T.exists()?T.data():al),()=>j(null)),[t]);const[w,I]=R.useState(xd),[O,L]=R.useState(!1),[S,v]=R.useState(!1),[x,C]=R.useState([]),[N,M]=R.useState(!1),[k,K]=R.useState(""),[Z,U]=R.useState(0);R.useEffect(()=>(L(!1),Ms(Ot(Ce,"lumora_calendar",t,"settings","towns"),{includeMetadataChanges:!0},T=>{const B=T.exists()?T.data().names:xd,q=Array.isArray(B)&&B.every(ie=>typeof ie=="string"&&ie.trim());q&&I(B),L(q&&!T.metadata.fromCache)},()=>L(!1))),[t,Z]);const[z,D]=R.useState(()=>{var T;return((T=s==null?void 0:s.current)==null?void 0:T.date)||Yt()}),[V,G]=R.useState(()=>"الشهر");ye.useLayoutEffect(()=>{s&&(s.current={date:z,view:V,pickerOrigin:Oi.current})},[s,z,V]);const[W,te]=R.useState(null),[oe,Se]=R.useState(null),[pe,Ne]=R.useState(null),[Nt,on]=R.useState(null),[F,J]=R.useState(""),[ae,bn]=R.useState(!1),[Mn,Pe]=R.useState(""),[_n,ot]=R.useState(!1);R.useEffect(()=>{if((F==null?void 0:F.kind)!=="postponed"||!F.id||V!=="اليوم"||z!==F.date)return;const T=requestAnimationFrame(()=>{var pt;const B=(pt=En.current)==null?void 0:pt.querySelectorAll(".wc-card[data-postponed='true']"),q=B==null?void 0:B[0];if(!q)return;const ie=q.getBoundingClientRect(),me=130,fe=window.innerHeight-105;(ie.top>fe||ie.bottom<me)&&q.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"nearest"})});return()=>cancelAnimationFrame(T)},[F,z,V,x]);const[At,Xn]=R.useState(!1),[Li,Ge]=R.useState("appointments"),[Ke,Di]=R.useState("all"),we=Li==="history";function nc(T){T!==Li&&(Ge(T),ot(!1),Pe(""),J(""))}const Oi=R.useRef(((fa=s==null?void 0:s.current)==null?void 0:fa.pickerOrigin)||null),[an,Vi]=R.useState(null),Ks=R.useRef(null),Qs=R.useRef(!1),[rc,Fi]=R.useState(""),[zi,Ui]=R.useState(!1),[wr,Bi]=R.useState(!1),Ys=!1,[Jn,$i]=R.useState(()=>new Set);function Hi(T,B){$i(q=>{const ie=new Set(q);for(const me of T)B===Ys?ie.delete(me.id):ie.add(me.id);return ie})}function sc(T){$i(B=>{const q=new Set(B);return q.has(T)?q.delete(T):q.add(T),q})}const Ln=R.useRef(null);function ic(T){if(Ln.current=null,T.touches.length!==1||T.target.closest("button,a,input,select,textarea,summary,label"))return;const B=T.touches[0];Ln.current={x:B.clientX,y:B.clientY}}function xt(T){const B=Ln.current;if(Ln.current=null,!B||T.touches.length||!T.changedTouches.length)return;const q=T.changedTouches[0],ie=q.clientX-B.x,me=q.clientY-B.y;Math.abs(ie)<60||Math.abs(ie)<Math.abs(me)*1.7||D(fe=>Tr(fe,ie>0?1:-1))}const xr=R.useRef(""),Zn=R.useRef(null),Hr=R.useRef(null),oc=R.useRef(null),ac=R.useRef(null);ye.useLayoutEffect(()=>{if(!W||!Zn.current)return;const T=Zn.current==="phone"?ac.current:oc.current;Zn.current=null,T&&(T.focus({preventScroll:!0}),T.scrollIntoView({block:"center"}))},[W]);const ln=R.useRef(!1),En=R.useRef(null);R.useEffect(()=>{if(n)return;const T=En.current;return T.showModal(),()=>T.close()},[n]),R.useEffect(()=>(M(!1),K(""),Ms(Zd(Ce,"lumora_calendar",t,"appointments"),{includeMetadataChanges:!0},T=>{C(T.docs.map(B=>({...B.data(),id:B.id})).sort((B,q)=>(B.date+B.start).localeCompare(q.date+q.start)||tt(B).localeCompare(tt(q)))),M(!T.metadata.fromCache)},T=>{M(!1),K(T.code==="permission-denied"?"المواعيد بحاجة لصلاحية Firebase.":"تعذّر تحميل المواعيد.")})),[t,Z]),R.useEffect(()=>{var T,B;if(V==="الشهر"&&Ks.current){const q=Ks.current;Ks.current=null;const ie=(T=En.current)==null?void 0:T.querySelector('[data-calendar-date="'+q+'"]');ie&&(ie.focus({preventScroll:!0}),ie.scrollIntoView({block:"nearest"}))}else V==="اليوم"&&Qs.current&&(Qs.current=!1,En.current&&(En.current.scrollTop=0,(B=En.current.querySelector("header button"))==null||B.focus({preventScroll:!0})))},[V,z]);function ah(T){Vi(T),Qs.current=!0,er(T)}ye.useLayoutEffect(()=>{if(r)return r.current=()=>{if(ln.current)return!1;const T=W||oe||pe;return!T||JSON.stringify(T)===xr.current||window.confirm("تترك التغييرات وتنتقل من المواعيد؟")},()=>{r.current=null}},[r,W,oe]);function qr(){if(ln.current)return;const T=W||oe;T&&JSON.stringify(T)!==xr.current&&!window.confirm("ترجع للجدول وتترك التعديلات؟")||(W||oe?(te(null),Se(null),J("")):!we&&V==="اليوم"&&an?(Ks.current=an,D(an),G("الشهر"),Vi(null),ot(!1),Pe(""),J("")):e())}function lc(T){var B,q;!N||ae||T.status!=="booked"||(Ne({original:T,date:T.date,start:T.start}),on(ns(T.date)),ot(!1),J(""),(q=(B=En.current)==null?void 0:B.scrollTo)==null||q.call(B,{top:0}))}function cc(){!pe||ae||!N||Wr(async()=>{const T=pe,B=T.original;if(!/^\d{4}-\d{2}-\d{2}$/.test(T.date)||$g(hn(T.date))!==T.date)throw Error("اختار تاريخ صحيح.");if(!/^([01]\d|2[0-3]):(00|30)$/.test(T.start||""))throw Error("اختار ساعة صحيحة من العجلة.");if(T.date<Yt())throw Error("ما بنقدر نأجّل لتاريخ فات.");if(T.date===B.date&&T.start===B.start)throw Error("اختار موعد مختلف عن القديم.");const q=Ue=>{const[Ve,at]=Ue.split(":").map(Number);return Ve*60+at};if(T.date===Yt()){const Ue=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Jerusalem",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date),Ve=$t=>Number(Ue.find(Sr=>Sr.type===$t).value),at=Ve("hour")*60+Ve("minute");if(q(T.start)<=at)throw Error("اختار ساعة لسه ما مرقت.")}const ie=B.end?q(B.end)-q(B.start):0;if(ie<0)throw Error("وقت نهاية الموعد القديم غير صحيح.");const me=q(T.start)+ie;if(me>=1440)throw Error("نهاية الموعد بتتجاوز نهاية اليوم.");const fe=B.end?String(Math.floor(me/60)).padStart(2,"0")+":"+String(me%60).padStart(2,"0"):"",pt=fe?q(fe):q(T.start)+30;if(x.some(Ue=>{if(Ue.id===B.id||Ue.status!=="booked"||Ue.date!==T.date)return!1;const Ve=q(Ue.start),at=Ue.end?q(Ue.end):Ve+30;return q(T.start)<at&&Ve<pt}))throw Error("في دور ثاني بنفس الوقت. اختار وقت غيره.");return await qt(Ce,async Ue=>{const Ve=Ut(B.id),at=(await Ue.get(Ve)).data();Xs(at,B);const $t=Array.isArray(at.reschedules)?at.reschedules:[];Ue.update(Ve,{date:T.date,start:T.start,end:fe,reschedules:[...$t,{fromDate:at.date,fromStart:at.start,fromEnd:at.end||"",toDate:T.date,toStart:T.start,toEnd:fe,at:Date.now()}],rev:at.rev+1,updatedAt:Date.now()})}),$i(Ue=>{const Ve=new Set(Ue);return Ve.add(B.id),Ve}),Ne(null),on(null),D(T.date),G("اليوم"),Ge("appointments"),{kind:"postponed",id:B.id,name:tt(B),date:T.date,time:T.start}})}function br(T,B=null){Ui(!!(B||T.phone||T.location)),Bi(!!(T.note||Object.keys(T.items||{}).length)),Zn.current=B,Fi("");const q={...T,items:{...T.items}};xr.current=JSON.stringify(q),te(q),J(""),En.current.scrollTop=0}function cn(T,B){te(q=>q&&(T==="town"&&!q.rev&&Jo(B)!==Jo(q.town)?(_.current=null,g.current=null,{...q,town:B,number:""}):(T==="number"&&(_.current={id:q.id,manual:!0}),{...q,[T]:B}))),J("")}async function Wr(T,B){if(!(ln.current||!N)){ln.current=!0,bn(!0),J("");try{const q=await T();te(null),Se(null),J(q??B)}catch(q){J(q.code?"تعذّر الحفظ. افحص الاتصال والصلاحية وجرّب كمان مرة.":q.message)}finally{ln.current=!1,bn(!1)}}}const Ut=T=>Ot(Ce,"lumora_calendar",t,"appointments",T);function Xs(T,B){if(!T||T.rev!==B.rev||T.status!=="booked")throw Error("الموعد تغيّر من الجهاز الثاني. ارجع للجدول وافتحه من جديد.")}function uc(){Wr(async()=>{const T=YM(W),B=Ut(T.id);return await qt(Ce,async q=>{const ie=(await q.get(B)).data();if(T.rev)Xs(ie,T);else if(ie)throw Error("الموعد محفوظ. ارجع للجدول.");q.set(B,{...T,rev:T.rev+1,updatedAt:Date.now()})}),Ge("appointments"),D(T.date),G("اليوم"),Pe(""),ot(!1),{kind:"saved",edited:!!T.rev,name:tt(T),date:T.date,time:Ca(T)}})}function ca(T){const B=tt(T)+" · "+T.date.split("-").reverse().join("/")+" · "+Ca(T);window.confirm(`حذف الموعد نهائيًا؟
`+B+`
رح ينحذف من السجل وما بتقدر تسترجعه.`)&&Wr(async()=>{const q=Ut(T.id);await qt(Ce,async ie=>{const me=await ie.get(q);if(!me.exists())throw Error("الموعد انحذف من قبل.");const fe=me.data();if(fe.status!=="cancelled"||fe.rev!==T.rev)throw Error("حالة الموعد تغيّرت. راجع الموعد قبل الحذف.");ie.delete(q)})},"تم حذف موعد "+B+" نهائيًا.")}function ua(T){const B=tt(T)+" · "+T.date.split("-").reverse().join("/")+" · "+Ca(T),q=T.date<Yt()?"تاريخ الموعد فات. ترجّعه بنفس تاريخه الأصلي؟":"ترجّع الموعد للجدول بنفس التاريخ والساعة؟";window.confirm(q+`
`+B)&&Wr(async()=>{const ie=Ut(T.id);await qt(Ce,async me=>{const fe=(await me.get(ie)).data();if(!fe||fe.status!=="cancelled"||fe.rev!==T.rev)throw Error("الموعد تغيّر. راجع حالته بالجدول.");me.update(ie,{status:"booked",rev:fe.rev+1,updatedAt:Date.now()})}),er(T.date)},"تم استرجاع موعد "+B)}function dc(T){window.confirm("تأكيد إلغاء موعد "+tt(T)+"؟ رح يضل ظاهر بالسجل.")&&Wr(async()=>{const B=Ut(T.id);await qt(Ce,async q=>{Xs((await q.get(B)).data(),T),q.update(B,{status:"cancelled",rev:T.rev+1,updatedAt:Date.now()})})},{kind:"cancelled",name:tt(T),date:T.date,time:Ca(T)})}function lh(){Wr(async()=>{const{r:T,price:B,paid:q,method:ie,partial:me,payDate:fe}=oe,pt=bu(B),un=me?bu(q||"0"):pt;if(!pt||un>pt)throw Error("افحص السعر والمبلغ المقبوض.");if(T.date>Yt()||un&&(!fe||fe<T.date||fe>Yt()))throw Error("تاريخ القبض لازم يكون بين يوم الشغل واليوم.");const Ue=Ut(T.id),Ve="visit-"+T.id,at=Ot(Ce,"lumora_finance",t,"entries",Ve);await qt(Ce,async $t=>{const Sr=(await $t.get(Ue)).data(),pc=(await $t.get(at)).exists();if((Sr==null?void 0:Sr.status)==="done"&&Sr.entryId===Ve&&pc)return;if(Xs(Sr,T),pc)throw Error("في قيد مالي مرتبط بالموعد. راجع الدفتر.");const ch=Object.entries(T.items).map(([Qt,pa])=>[Qt,pa].filter(Boolean).join(" × ")).join("، ");$t.set(at,{kind:"job",date:T.date,total:pt,wallet:0,to:1,name:tt(T),note:[ch,un?"القبض: "+ie:"بانتظار القبض",T.note].filter(Boolean).join(" · "),category:"",lines:Object.entries(T.items).filter(([,Qt])=>Qt).map(([Qt,pa])=>({type:Qt,qty:Number(pa),unit:"قطعة"})),payments:un?[{id:Ve,date:fe,wallet:0,amount:un,method:ie}]:[],rev:1,cancelled:!1,lastOp:Ve,appointmentId:T.id}),$t.update(Ue,{status:"done",entryId:Ve,price:String(pt/100),rev:T.rev+1,updatedAt:Date.now()})})},"تم إنهاء الموعد وحفظ قيد الشغل والقبض في دفتر الحسابات.")}const{people:_r,byDate:da}=R.useMemo(()=>{const T=new Map,B=new Map;for(const q of x){const ie=tt(q),me=T.get(ie);(!me||(q.updatedAt||0)>=(me.updatedAt||0))&&T.set(ie,q),B.has(q.date)||B.set(q.date,[]),B.get(q.date).push(q)}return{people:T,byDate:B}},[x]);R.useEffect(()=>{var B;if(!W||W.rev||!N||!P||!W.town||W.number||((B=_.current)==null?void 0:B.id)===W.id&&_.current.manual)return;const T=ZM(W.town,x,P);T&&(_.current={id:W.id,manual:!1,number:T},te(q=>q&&q.id===W.id&&!q.rev&&!q.number&&q.town===W.town?{...q,number:T}:q))},[W==null?void 0:W.id,W==null?void 0:W.rev,W==null?void 0:W.town,W==null?void 0:W.number,N,x,P]);const Js=R.useMemo(()=>[..._r.keys()].sort(),[_r]),Zs=Kp(rc),ei=R.useMemo(()=>Zs?Js.filter(T=>mw(_r.get(T),Zs)):[],[Js,_r,Zs]),Gr=ns(z),Er=ns(z,1),ha=da.get(z)||[],Xe=Kp(Mn),hc=R.useMemo(()=>{if(!we&&!Xe)return[];const T=x.filter(B=>{if(we){if(B.status!=="done"&&B.status!=="cancelled"||Ke!=="all"&&B.status!==Ke)return!1}else if(B.status!=="booked")return!1;return!Xe||mw(B,Xe,!0)});return we?T.reverse():T},[x,Xe,we,Ke]),ti=W!=null&&W.rev?W:oe==null?void 0:oe.r,bt=ti?x.find(T=>T.id===ti.id):null,Kr=!!(N&&ti&&(!bt||bt.rev!==ti.rev||bt.status!=="booked"));function qi(){if(ln.current||!N)return;const T=W||oe;if(!(T&&JSON.stringify(T)!==xr.current&&!window.confirm("تحميل التحديث وترك التغييرات اللي كتبتها هون؟")))if(!bt||bt.status!=="booked")te(null),Se(null),J((bt==null?void 0:bt.status)==="done"?"الزيارة منتهية ومسجّلة بالدفتر.":(bt==null?void 0:bt.status)==="cancelled"?"الموعد انلغى.":"الموعد لم يعد متاحًا.");else if(W)br(bt);else{const B={r:bt,price:bt.price,paid:"",partial:!1,method:"كاش",payDate:Yt()};xr.current=JSON.stringify(B),Se(B),J("")}}const Bt=Yt(),Wi=(da.get(Bt)||[]).find(T=>T.status==="booked"),ni=ha.filter(T=>T.status==="booked"),Sn=we||Xe?hc:ni,Dn=Sn.length>0&&Sn.every(T=>Jn.has(T.id));function Tn(){const T=Sn.length;if(Xe)return"نتائج البحث ("+T+")";if(we)return"الزيارات ("+T+")";const B=T===1?"موعد":T===2?"موعدان":T+" "+(T>=3&&T<=10?"مواعيد":"موعد");return z<Bt?B+" بحاجة لمراجعة":z===Bt?T===2?"باقي موعدين":"باقي "+B:T===1?"موعد واحد مجدول":T===2?"موعدان مجدولان":B}function er(T){Ge("appointments"),D(T),G("اليوم"),Pe(""),ot(!1)}function Qr(){Oi.current=z,Vi(null),Pe(""),ot(!1),J(""),G("الشهر")}function Gi(){er(Oi.current||z),Oi.current=null}function je(T){const B=T.status==="booked",q=(Wi==null?void 0:Wi.id)===T.id,ie=Jn.has(T.id)?!Ys:Ys,me="wc-appointment-details-"+T.id;return a.jsxs("article",{className:"wc-card","data-next":q,"data-status":T.status,"data-postponed":(F==null?void 0:F.kind)==="postponed"&&F.id===T.id,children:[a.jsxs("div",{className:"wc-card-top",children:[a.jsxs("button",{type:"button",className:"wc-card-toggle","aria-expanded":ie,"aria-controls":me,onClick:()=>sc(T.id),children:[(q||!B||Xe)&&a.jsxs("span",{className:"wc-visit-meta",children:[q&&a.jsx("span",{className:"wc-visit-next",children:"الجاي"}),T.status==="done"&&a.jsx("span",{className:"wc-visit-done",children:"تمّ الشغل"}),T.status==="cancelled"&&a.jsx("span",{className:"wc-visit-cancelled",children:"ملغي"}),(we||Xe)&&a.jsx("time",{dateTime:T.date,children:hn(T.date).toLocaleDateString("ar",{day:"numeric",month:"short",year:"numeric"})})]}),a.jsxs("span",{className:"wc-visit-line",dir:"rtl",children:[a.jsx("bdi",{className:"wc-visit-time",dir:"ltr",children:Ca(T)}),a.jsx("strong",{className:"wc-visit-client",children:a.jsx("bdi",{dir:"auto",children:tt(T)})}),a.jsx("svg",{className:"wc-fold-chevron","aria-hidden":"true",viewBox:"0 0 20 20",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"2",children:a.jsx("path",{d:"m5 8 5 5 5-5",strokeLinecap:"round",strokeLinejoin:"round"})})]})]}),(B||ie&&T.status==="done"&&(T.location||T.phone))&&a.jsxs("div",{className:"wc-actions wc-contact wc-quick-contact",role:"group","aria-label":"تواصل وملاحة · "+tt(T),children:[T.location?a.jsx("a",{className:"wc-primary wc-icon-link","aria-label":"افتح موقع "+tt(T)+" بويز",title:"ويز",href:T.location,target:"_blank",rel:"noreferrer",children:a.jsx(wf,{kind:"waze"})}):B?a.jsx("button",{className:"wc-add-location",disabled:!N||ae,title:"أضف موقع ويز","aria-label":"أضف موقع ويز لـ "+tt(T),onClick:()=>br(T,"location"),children:a.jsx(gw,{kind:"location"})}):null,T.phone&&a.jsxs(a.Fragment,{children:[a.jsx("a",{className:"wc-icon-link","aria-label":"واتساب "+tt(T),title:"واتساب",href:"https://wa.me/"+T.phone.slice(1),target:"_blank",rel:"noreferrer",children:a.jsx(wf,{kind:"whatsapp"})}),a.jsx("a",{className:"wc-icon-link","aria-label":"اتصال بـ "+tt(T),title:"اتصال",href:"tel:"+T.phone,children:a.jsx(wf,{kind:"phone"})})]}),!T.phone&&B&&a.jsx("button",{type:"button",className:"wc-add-phone",disabled:!N||ae,"aria-label":"أضف تلفون لـ "+tt(T),title:"أضف تلفون",onClick:()=>br(T,"phone"),children:a.jsx(gw,{kind:"phone"})})]})]}),a.jsxs("div",{id:me,className:"wc-card-body",hidden:!ie,children:[Object.keys(T.items||{}).length>0&&a.jsx("ul",{className:"wc-job-items","aria-label":"الشغل المطلوب",children:Object.entries(T.items).map(([fe,pt])=>a.jsxs("li",{children:[fe,pt&&a.jsxs(a.Fragment,{children:[" × ",a.jsx("bdi",{children:pt})]})]},fe))}),T.price&&a.jsxs("div",{className:"wc-card-price",children:[a.jsx("span",{children:"السعر المتفق عليه"}),a.jsx("strong",{children:a.jsx("bdi",{dir:"ltr",children:WM(bu(T.price))})})]}),T.note&&a.jsx("p",{className:"wc-card-note",children:T.note}),T.status==="cancelled"&&a.jsxs("div",{className:"wc-cancelled-actions",dir:"rtl",children:[a.jsxs("button",{type:"button",className:"wc-restore-action",disabled:!N||ae,onClick:()=>ua(T),children:[a.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:a.jsx("path",{d:"m14 4 5 5-5 5M19 9h-8a6 6 0 0 0 0 12"})}),a.jsx("span",{children:"استرجاع الموعد"})]}),a.jsxs("button",{type:"button",className:"wc-delete-action",disabled:!N||ae,onClick:()=>ca(T),children:[a.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",children:a.jsx("path",{d:"M3 6h18M9 6V4h6v2M6 6l1 14h10l1-14M10 10v6m4-6v6"})}),a.jsx("span",{children:"حذف نهائي"})]})]}),B&&a.jsxs("div",{className:"wc-actions wc-work",children:[a.jsx("button",{disabled:!N||ae||T.date>Yt(),onClick:()=>{const fe={r:T,price:T.price,paid:"",partial:!1,method:"كاش",payDate:Yt()};xr.current=JSON.stringify(fe),Se(fe),J(""),En.current.scrollTop=0},children:"تم الشغل"}),a.jsxs("details",{className:"wc-manage",children:[a.jsx("summary",{children:"إدارة الموعد"}),a.jsxs("div",{className:"wc-manage-choice-grid",children:[a.jsxs("button",{type:"button",disabled:!N||ae,onClick:()=>lc(T),"data-action":"postpone",children:[a.jsx("span",{className:"wc-manage-choice-icon",children:a.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",width:"21",height:"21",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("rect",{x:"3",y:"5",width:"18",height:"16",rx:"3"}),a.jsx("path",{d:"M7 3v4m10-4v4M3 10h18"}),a.jsx("circle",{cx:"15.5",cy:"16",r:"3.5",fill:"currentColor",stroke:"none",opacity:".12"}),a.jsx("path",{d:"M15.5 13.5v2.5l1.5 1"})]})}),a.jsx("span",{className:"wc-manage-choice-label",children:"تأجيل الموعد"})]}),a.jsxs("button",{disabled:!N||ae,onClick:()=>br(T),"data-action":"edit",children:[a.jsx("span",{className:"wc-manage-choice-icon",children:a.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",width:"21",height:"21",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M12 20h9"}),a.jsx("path",{d:"M16 4a2.2 2.2 0 0 1 3.1 3.1L9 17.2 5 18l.8-4L16 4Z"}),a.jsx("path",{d:"m14.5 5.5 4 4"})]})}),a.jsx("span",{className:"wc-manage-choice-label",children:"تعديل الموعد"})]}),a.jsxs("button",{className:"wc-cancel",disabled:!N||ae,onClick:()=>dc(T),"data-action":"cancel",children:[a.jsx("span",{className:"wc-manage-choice-icon",children:a.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",width:"21",height:"21",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M4 7h16M10 3h4l1 4H9l1-4Z"}),a.jsx("path",{d:"m6 7 1 13h10l1-13M10 11v5m4-5v5"})]})}),a.jsx("span",{className:"wc-manage-choice-label",children:"إلغاء الموعد"})]})]})]})]})]})]},T.id)}const tr=(T,B,q="text",ie={})=>a.jsx(Na,{title:B,children:a.jsx("input",{type:q,value:W[T],onChange:me=>cn(T,me.target.value),...ie})});function ri(T,B,q,ie,me={}){const fe=W[T]||"",pt=q==="date"&&fe?hn(fe).toLocaleDateString("ar",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):fe;return a.jsxs("label",{className:"wc-book-picker wc-book-picker-"+q,children:[a.jsx("span",{className:"wc-picker-label",children:B}),a.jsxs("span",{className:"wc-picker-box","data-filled":!!fe,children:[a.jsx("span",{"aria-hidden":"true",className:"wc-picker-value",children:q==="time"&&fe?a.jsx("bdi",{dir:"ltr",children:fe}):pt||ie}),a.jsx("svg",{"aria-hidden":"true",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",children:q==="date"?a.jsxs(a.Fragment,{children:[a.jsx("rect",{x:"3",y:"5",width:"18",height:"16",rx:"3"}),a.jsx("path",{d:"M7 3v4m10-4v4M3 10h18"})]}):a.jsxs(a.Fragment,{children:[a.jsx("circle",{cx:"12",cy:"12",r:"9"}),a.jsx("path",{d:"M12 6v6l4 2"})]})}),a.jsx("input",{type:q,"aria-label":B,value:fe,onChange:un=>cn(T,un.target.value),onClick:un=>{var Ue,Ve;try{(Ve=(Ue=un.currentTarget).showPicker)==null||Ve.call(Ue)}catch{}},...me})]})]})}const On=(T,B)=>Se(q=>({...q,[T]:B})),fc=a.jsx("div",{className:"wc-top-actions",children:a.jsx("button",{type:"button",className:"wc-settings-launch",title:"إعدادات المواعيد","aria-label":"إعدادات المواعيد",onClick:()=>v(!0),children:a.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",width:"19",height:"19",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",children:[a.jsx("path",{d:"M4 7h7m4 0h5M4 17h2m4 0h10"}),a.jsx("circle",{cx:"13",cy:"7",r:"2"}),a.jsx("circle",{cx:"8",cy:"17",r:"2"})]})})});return a.jsxs(o,{ref:En,className:"wc","data-embedded":n,"data-form":!!(W||oe||pe),dir:"rtl","aria-label":"مواعيد الشغل",onCancel:T=>{T.preventDefault(),qr()},children:[(!n||W||oe||pe||!we&&V==="اليوم"&&an)&&a.jsxs("header",{"data-admin-step":"",className:"wc-row",children:[a.jsx("h2",{children:pe?"تأجيل موعد":W?W.rev?"تعديل الموعد":"موعد جديد":oe?"إنهاء الزيارة":n&&!we&&an?"مواعيد اليوم المختار":"مواعيد الشغل"}),(!n||W||oe||!we&&V==="اليوم"&&an)&&a.jsx("button",{disabled:ae,onClick:()=>{pe?(Ne(null),on(null),J("")):qr()},children:W||oe||pe?"رجوع":!we&&V==="اليوم"&&an?"رجوع للتقويم":"إغلاق"})]}),k?a.jsxs("p",{role:"alert",children:[k," ",a.jsx("button",{onClick:()=>U(T=>T+1),children:"إعادة المحاولة"})]}):!N&&a.jsx("p",{role:"status",children:"بانتظار الاتصال لعرض آخر التحديثات والحفظ."}),pe?a.jsxs("section",{className:"wc-postpone-v2",dir:"rtl",children:[a.jsxs("div",{className:"wc-postpone-info",children:[a.jsxs("strong",{children:["تأجيل موعد ",a.jsx("bdi",{dir:"auto",children:tt(pe.original)})]}),a.jsxs("span",{children:["الموعد القديم: ",Xi(pe.original.date),"، الساعة ",a.jsx("bdi",{dir:"ltr",children:pe.original.start})]})]}),a.jsx("h3",{children:"اختر اليوم الجديد"}),a.jsxs("div",{className:"wc-postpone-month-nav",children:[a.jsx("button",{type:"button",onClick:()=>on(T=>ns(T,-1)),children:"الشهر السابق"}),a.jsx("strong",{children:hn(Nt).toLocaleDateString("ar",{month:"long",year:"numeric"})}),a.jsx("button",{type:"button",onClick:()=>on(T=>ns(T,1)),children:"الشهر التالي"})]}),a.jsxs("div",{className:"wc-postpone-grid",children:[["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"].map(T=>a.jsx("span",{className:"wc-postpone-weekday",children:T},T)),Array.from({length:hn(Nt).getDay()},(T,B)=>a.jsx("span",{"aria-hidden":"true"},"gap"+B)),Array.from({length:hn(Tr(ns(Nt,1),-1)).getDate()},(T,B)=>{const q=Tr(Nt,B);return a.jsxs("button",{type:"button",className:"wc-postpone-day",disabled:q<Yt(),"data-selected":q===pe.date,"data-old":q===pe.original.date,"data-today":q===Yt(),"aria-pressed":q===pe.date,"aria-label":Xi(q),onClick:()=>{Ne(ie=>({...ie,date:q})),J("")},children:[a.jsx("strong",{children:B+1}),q===pe.original.date&&a.jsx("small",{children:"قديم"}),q===pe.date&&q!==pe.original.date&&a.jsx("small",{children:"جديد"})]},q)})]}),a.jsxs("div",{className:"wc-postpone-time",children:[a.jsx("h3",{children:"اختر الساعة الجديدة"}),a.jsx(vf,{title:"الساعة والدقائق",value:pe.start,placeholder:"اختار الوقت",onPick:T=>{Ne(B=>({...B,start:T})),J("")}})]}),a.jsxs("div",{className:"wc-postpone-result",children:[a.jsx("span",{children:"الموعد الجديد"}),a.jsxs("strong",{children:[Xi(pe.date),"، الساعة ",a.jsx("bdi",{dir:"ltr",children:pe.start})]})]}),a.jsxs("div",{className:"wc-postpone-buttons",children:[a.jsx("button",{type:"button",className:"wc-primary",disabled:!N||ae||pe.date===pe.original.date&&pe.start===pe.original.start,onClick:cc,children:ae?"جارٍ حفظ التأجيل…":"حفظ التأجيل"}),a.jsx("button",{type:"button",disabled:ae,onClick:()=>{Ne(null),on(null),J("")},children:"رجوع بدون حفظ"})]})]}):W?a.jsxs("form",{className:"wc-fast-booking",onSubmit:T=>{T.preventDefault(),uc()},children:[a.jsxs("fieldset",{className:"wc-form-scroll",disabled:ae,children:[a.jsxs("section",{className:"wc-booking-section","aria-label":"الزبون",children:[a.jsx("h3",{children:"الزبون"}),!W.rev&&_r.size>0&&a.jsxs("details",{className:"wc-returning-option",onToggle:T=>{var q;const B=T.currentTarget;B.open?(q=B.querySelector('input[type="search"]'))==null||q.focus():Fi("")},children:[a.jsx("summary",{children:"زبون راجع؟"}),a.jsxs("div",{className:"wc-customer-picker",children:[a.jsx(Na,{title:"ابحث عن زبون سابق",children:a.jsx("input",{type:"search",value:rc,placeholder:"ابحث بالبلد، رقم الزبون أو التلفون",onChange:T=>Fi(T.target.value)})}),Zs&&a.jsxs("div",{className:"wc-customer-results",children:[ei.slice(0,6).map(T=>{const B=_r.get(T);return a.jsxs("button",{type:"button",onClick:q=>{var me;const ie=q.currentTarget.closest("details");ie&&(ie.open=!1,(me=ie.querySelector("summary"))==null||me.focus()),te(fe=>({...fe,town:B.town,number:B.number,phone:B.phone||"",location:B.location||""})),Ui(!!(B.phone||B.location)),Fi(""),J("")},children:[a.jsx("bdi",{dir:"auto",children:T}),a.jsx("bdi",{dir:"ltr",children:B.phone})]},T)}),ei.length>6&&a.jsx("small",{children:"في نتائج إضافية. اكتب كمان حرف أو رقم."}),!ei.length&&a.jsx("small",{children:"ما لقينا زبون مطابق. فيك تسجّله بخانات البلد والرقم تحت."})]})]})]}),a.jsxs("div",{className:"wc-grid wc-customer-identifiers",children:[a.jsx(XM,{value:W.town,names:w,uid:t,available:O,onChange:T=>cn("town",T)},W.id),tr("number","رقم الزبون بالبلد","text",{inputMode:"numeric",placeholder:"0",required:!0,enterKeyHint:"next",onKeyDown:T=>{var B;T.key!=="Enter"||T.nativeEvent.isComposing||(T.preventDefault(),T.currentTarget.reportValidity()&&((B=Hr.current)==null||B.focus()))}})]})]}),a.jsxs("section",{className:"wc-booking-section","aria-label":"الموعد والسعر",children:[a.jsx("h3",{children:"الموعد والسعر"}),ri("date","يوم الزيارة","date","اختَر التاريخ",{required:!0}),a.jsxs("div",{className:"wc-book-time-pair",children:[a.jsx(vf,{title:"من الساعة",value:W.start,placeholder:"اختَر الوقت",buttonRef:Hr,onPick:T=>cn("start",T)}),a.jsx(vf,{title:"لغاية · اختياري",value:W.end,placeholder:"أضف وقت نهاية",optional:!0,after:W.start,onPick:T=>cn("end",T)})]}),a.jsx("div",{className:"wc-book-price-row",children:tr("price","السعر المتفق عليه ₪","text",{inputMode:"decimal",dir:"ltr",placeholder:"0.00"})})]}),a.jsxs("section",{className:"wc-booking-section wc-extra-section","aria-label":"الموقع والتواصل",children:[a.jsxs("button",{type:"button",className:"wc-extra-toggle","aria-expanded":zi,"aria-controls":"wc-book-contact",onClick:()=>Ui(T=>!T),children:[a.jsx("span",{children:W.location||W.phone?"الموقع والتلفون":"إضافة موقع أو تلفون"}),a.jsx("span",{"aria-hidden":"true",children:zi?"−":"+"})]}),a.jsxs("div",{id:"wc-book-contact",hidden:!zi,children:[tr("location","رابط ويز · اختياري","text",{dir:"ltr",ref:oc,placeholder:"https://www.waze.com/…"}),tr("phone","تلفون الزبون · اختياري","tel",{dir:"ltr",ref:ac,inputMode:"tel"})]})]}),a.jsxs("section",{className:"wc-booking-section wc-extra-section","aria-label":"تفاصيل الشغل",children:[a.jsxs("button",{type:"button",className:"wc-extra-toggle","aria-expanded":wr,"aria-controls":"wc-book-job",onClick:()=>Bi(T=>!T),children:[a.jsx("span",{children:"تفاصيل الشغل وملاحظة"}),a.jsx("span",{"aria-hidden":"true",children:wr?"−":"+"})]}),a.jsxs("div",{id:"wc-book-job",hidden:!wr,children:[HM.map(T=>a.jsxs("div",{className:"wc-service",children:[a.jsxs("label",{children:[a.jsx("input",{type:"checkbox",checked:T in W.items,onChange:B=>{const q={...W.items};B.target.checked?q[T]="":delete q[T],cn("items",q)}})," ",T]}),T in W.items&&a.jsx("input",{"aria-label":"كمية "+T,inputMode:"numeric",placeholder:"الكمية",value:W.items[T],onChange:B=>cn("items",{...W.items,[T]:B.target.value})})]},T)),tr("note","ملاحظة · اختياري")]})]})]}),a.jsxs("div",{className:"wc-submit",children:[Kr&&!ae&&a.jsxs("div",{className:"wc-stale",role:"status",children:[a.jsx("span",{children:"الموعد تغيّر من وقت ما فتحته."}),a.jsx("button",{type:"button",onClick:qi,children:"تحميل آخر نسخة"})]}),a.jsxs("div",{className:"wc-booking-actions",children:[a.jsx("button",{type:"submit",className:"wc-primary wc-wide",disabled:!N||ae||Kr,children:ae?"جارٍ الحفظ…":k?"تعذّر الاتصال بالسجل":N?"حفظ الموعد":"بانتظار الاتصال…"}),a.jsx("button",{type:"button",className:"wc-booking-back",disabled:ae,onClick:qr,children:"رجوع"})]})]})]}):oe?a.jsxs("form",{onSubmit:T=>{T.preventDefault(),lh()},children:[a.jsxs("fieldset",{className:"wc-form-scroll",disabled:ae,children:[a.jsx("h3",{dir:"auto",children:tt(oe.r)}),a.jsx(Na,{title:"سعر الشغلة النهائي ₪",children:a.jsx("input",{required:!0,inputMode:"decimal",value:oe.price,onChange:T=>On("price",T.target.value)})}),a.jsxs("div",{className:"wc-checkout-primary",children:[a.jsx("strong",{className:"wc-checkout-section-title",children:"كيف دفع الزبون؟"}),a.jsx("div",{className:"wc-checkout-methods",role:"group","aria-label":"طريقة القبض",children:["كاش","تحويل"].map(T=>a.jsxs("button",{type:"button",className:"wc-checkout-method","aria-pressed":oe.method===T,onClick:()=>On("method",T),children:[a.jsx("span",{"aria-hidden":"true",children:T==="كاش"?"💵":"🏦"}),a.jsx("strong",{children:T==="كاش"?"كاش":"تحويل بنكي"})]},T))}),a.jsxs("div",{className:"wc-checkout-receipt",role:"status",children:[a.jsx("span",{children:"القبض المعتمد"}),a.jsx("strong",{children:oe.partial?"دفع غير كامل":"المبلغ كامل"})]}),a.jsx("p",{className:"wc-checkout-wallet-note",children:"الكاش والتحويل البنكي الاثنين بينسجّلوا في الصندوق. طريقة القبض بتنحفظ مع الدفعة حتى تقدر تراجعها بالدفتر."})]}),a.jsxs("div",{className:"wc-finance-preview-v2",role:"note",children:[a.jsx("strong",{children:"شو رح يصير عند التأكيد؟"}),a.jsx("span",{children:"رح ينتهي الموعد، وينحفظ قيد الشغل بالدفتر، ورح يتسجّل القبض في الصندوق."}),a.jsxs("span",{children:["طريقة الدفع: ",a.jsx("b",{children:oe.method})," · ",oe.partial?"الدفع غير كامل":"المبلغ كامل"]}),a.jsx("small",{children:"التسجيل النهائي بصير مع إنهاء الموعد بنفس عملية الحفظ."})]}),a.jsxs("details",{className:"wc-checkout-extra",children:[a.jsx("summary",{children:"خيارات إضافية · دفع جزئي أو تغيير التاريخ"}),a.jsxs("div",{className:"wc-checkout-extra-body",children:[a.jsxs("label",{className:"wc-checkout-partial",children:[a.jsx("input",{type:"checkbox",checked:oe.partial,onChange:T=>On("partial",T.target.checked)}),a.jsx("span",{children:"الزبون ما دفع المبلغ كامل"})]}),oe.partial&&a.jsx(Na,{title:"المبلغ المقبوض فعليًا ₪",children:a.jsx("input",{inputMode:"decimal",placeholder:"0",value:oe.paid,onChange:T=>On("paid",T.target.value)})}),a.jsx(Na,{title:"تاريخ القبض",children:a.jsx("input",{type:"date",min:oe.r.date,max:Yt(),value:oe.payDate,onChange:T=>On("payDate",T.target.value)})})]})]})]}),a.jsxs("div",{className:"wc-submit",children:[Kr&&!ae&&a.jsxs("div",{className:"wc-stale",role:"status",children:[a.jsx("span",{children:"الموعد تغيّر من وقت ما فتحته."}),a.jsx("button",{type:"button",onClick:qi,children:"تحميل آخر نسخة"})]}),a.jsx("button",{className:"wc-primary wc-wide",disabled:!N||ae||Kr,children:ae?"جارٍ التسجيل…":k?"تعذّر الاتصال بالسجل":N?"إنهاء الشغل وتسجيل الحسابات":"بانتظار الاتصال…"})]})]}):a.jsxs(a.Fragment,{children:[n&&i?Od.createPortal(fc,i):fc,(F==null?void 0:F.kind)==="saved"&&a.jsxs("div",{className:"wc-saved-notice",children:[a.jsx("span",{className:"wc-saved-check","aria-hidden":"true",children:"✓"}),a.jsxs("div",{role:"status","aria-atomic":"true",children:[a.jsxs("strong",{children:[F.edited?"تم تعديل موعد":"انحفظ موعد"," ",a.jsx("bdi",{dir:"auto",children:F.name})]}),a.jsxs("small",{children:[hn(F.date).toLocaleDateString("ar",{weekday:"long",day:"numeric",month:"long"})," · ",a.jsx("bdi",{dir:"ltr",children:F.time})]})]}),a.jsx("button",{type:"button","aria-label":"إخفاء تأكيد الحفظ",onClick:()=>J(""),children:"×"})]}),S&&a.jsx(tL,{uid:t,names:w,available:O,onClose:()=>v(!1)}),a.jsxs("div",{className:"wc-section-heading",dir:"rtl",children:[a.jsx("h3",{children:we?"سجل الزيارات":"الأدوار"}),a.jsxs("button",{type:"button",className:"wc-section-shortcut",onClick:()=>nc(we?"appointments":"history"),children:[a.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",width:"17",height:"17",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:we?a.jsx("path",{d:"M4 12h15m-6-6 6 6-6 6"}):a.jsxs(a.Fragment,{children:[a.jsx("circle",{cx:"12",cy:"12",r:"9"}),a.jsx("path",{d:"M12 7v5l3 2"})]})}),a.jsx("span",{children:we?"رجوع للأدوار":"السجل"})]})]}),we&&a.jsx("div",{className:"wc-record-filters",role:"group","aria-label":"حالة الزيارة",children:[["all","الكل"],["done","تمّ الشغل"],["cancelled","ملغي"]].map(([T,B])=>a.jsx("button",{type:"button","aria-pressed":Ke===T,onClick:()=>Di(T),children:B},T))}),!we&&!Xe&&a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"wc-fixed-toolbar",dir:"rtl",children:[a.jsx("button",{type:"button",className:"wc-calendar-toggle","aria-pressed":V==="الشهر",title:V==="الشهر"?"رجوع للمواعيد":"فتح الرزنامة","aria-label":V==="الشهر"?"رجوع للمواعيد":"فتح الرزنامة",onClick:V==="الشهر"?Gi:Qr,children:a.jsxs("svg",{viewBox:"0 0 24 24",width:"21",height:"21",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round","aria-hidden":"true",children:[a.jsx("rect",{x:"3",y:"5",width:"18",height:"16",rx:"3"}),a.jsx("path",{d:"M7 3v4m10-4v4M3 10h18"}),a.jsx("path",{d:"M8 14h2m4 0h2"})]})}),V==="اليوم"?a.jsxs("div",{className:"wc-day-strip",children:[a.jsx("button",{type:"button",onClick:()=>D(T=>Tr(T,-1)),children:"اليوم السابق"}),a.jsxs("span",{className:"wc-selected-date","aria-live":"polite","aria-atomic":"true",children:[z===Bt?a.jsx("small",{children:"اليوم"}):z===Tr(Bt,1)?a.jsx("small",{children:"بكرا"}):z===Tr(Bt,2)?a.jsx("small",{children:"بعد بكرا"}):null,a.jsx("strong",{className:"wc-open-day-label",children:Xi(z)}),a.jsx("small",{className:"wc-open-day-count",children:ni.length===0?"ما في أدوار":ni.length===1?"موعد واحد":"عدد الأدوار: "+ni.length})]}),a.jsx("button",{type:"button",onClick:()=>D(T=>Tr(T,1)),children:"اليوم التالي"})]}):a.jsxs("div",{className:"wc-month-caption",children:[a.jsx("small",{children:"اختَر يومًا"}),a.jsx("strong",{"aria-live":"polite",children:hn(z).toLocaleDateString("ar",{month:"long",year:"numeric"})})]})]}),V==="اليوم"&&z!==Bt&&a.jsx("button",{type:"button",className:"wc-period-reset",onClick:()=>er(Bt),children:"ارجع لليوم"})]}),_n&&a.jsx("input",{autoFocus:!0,className:"wc-wide wc-search",type:"search",placeholder:we?"ابحث في السجل":"ابحث بالأدوار من كل التواريخ","aria-label":we?"بحث بالسجل":"بحث بالأدوار من كل التواريخ",value:Mn,onChange:T=>Pe(T.target.value)}),(F==null?void 0:F.kind)==="postponed"&&!we&&!Xe&&V==="اليوم"&&z===F.date&&a.jsxs("section",{className:"wc-postpone-confirm",dir:"rtl",role:"status","aria-live":"polite",children:[a.jsx("span",{className:"wc-postpone-confirm-check","aria-hidden":"true",children:"✓"}),a.jsxs("div",{className:"wc-postpone-confirm-content",children:[a.jsx("strong",{children:"تم تأجيل الموعد"}),a.jsx("span",{children:a.jsx("bdi",{dir:"auto",children:F.name})}),a.jsxs("small",{children:[Xi(F.date)," · ",a.jsx("bdi",{dir:"ltr",children:F.time})]}),a.jsx("span",{className:"wc-postpone-confirm-hint",children:"تفاصيل الموعد الجديد مفتوحة تحت"})]}),a.jsx("button",{type:"button",className:"wc-postpone-confirm-close","aria-label":"إغلاق تأكيد التأجيل",onClick:()=>J(""),children:"×"})]}),we||Xe||V==="اليوم"?a.jsx(a.Fragment,{children:a.jsxs("div",{className:!we&&!Xe?"wc-swipe-day":void 0,onTouchStart:!we&&!Xe?ic:void 0,onTouchEnd:!we&&!Xe?xt:void 0,onTouchCancel:()=>{Ln.current=null},children:[Sn.length>0&&a.jsxs("div",{className:"wc-list-bar",children:[a.jsx("h3",{className:z===Bt&&!Xe&&!we?"wc-remaining-title":void 0,children:z===Bt&&!Xe&&!we?a.jsxs(a.Fragment,{children:[a.jsx("span",{className:"wc-remaining-number","aria-hidden":"true",children:Sn.length}),a.jsxs("span",{className:"wc-remaining-copy",children:[a.jsx("strong",{children:Sn.length===1?"موعد متبقّي":"مواعيد متبقّية"}),a.jsx("small",{children:"اليوم"})]})]}):Tn()}),Sn.length>1&&a.jsx("button",{type:"button",onClick:()=>Hi(Sn,!Dn),children:Dn?"طيّ الكل":"فتح الكل"})]}),Sn.map(je),N&&!Sn.length&&a.jsxs("div",{className:"wc-empty","data-empty-day":!we&&!Xe,role:"status",children:[a.jsx("strong",{children:Xe?"ما لقينا موعد مطابق":we?Ke==="done"?"ما في زيارات منتهية":Ke==="cancelled"?"ما في مواعيد ملغية":"السجل فاضي":z===Bt?"ما في أدوار اليوم":"ما في أدوار بهالتاريخ"}),Xe?a.jsx("button",{type:"button",onClick:()=>Pe(""),children:"مسح البحث"}):!we&&null]})]})}):a.jsx(a.Fragment,{children:a.jsxs("section",{className:"wc-month-panel","aria-label":"تقويم الشهر",children:[a.jsxs("div",{className:"wc-month wc-month-readable",dir:"rtl",children:[["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"].map(T=>a.jsx("span",{className:"wc-weekday-name",children:T},T)),Array.from({length:hn(Gr).getDay()},(T,B)=>a.jsx("span",{"aria-hidden":"true"},"gap"+B)),Array.from({length:hn(Tr(Er,-1)).getDate()},(T,B)=>{const q=Tr(Gr,B),ie=(da.get(q)||[]).filter(fe=>fe.status==="booked").length,me=q===Bt;return a.jsxs("button",{type:"button",className:"wc-month-date","data-booked":ie>0,"data-today":me,"aria-current":me?"date":void 0,"aria-label":[me?"اليوم":"",Xi(q),ie?"عدد المواعيد "+ie:"ما في مواعيد"].filter(Boolean).join("، "),"data-selected":q===z,"data-today":q===Yt(),"data-calendar-date":q,onClick:()=>ah(q),children:[a.jsx("span",{className:"wc-date-number",children:B+1}),a.jsx("span",{className:"wc-date-count-slot","aria-hidden":"true",children:ie>0&&a.jsx("span",{className:"wc-date-count",children:ie})})]},q)})]}),a.jsxs("div",{className:"wc-month-paging",dir:"rtl",role:"group","aria-label":"التنقل بين الشهور",children:[a.jsx("button",{type:"button",onClick:()=>D(T=>ns(T,-1)),children:"الشهر السابق"}),a.jsx("button",{type:"button",onClick:()=>D(T=>ns(T,1)),children:"الشهر التالي"})]}),a.jsxs("div",{className:"wc-month-key","aria-hidden":"true",children:[a.jsxs("span",{children:[a.jsx("i",{className:"wc-key-today"}),"اليوم"]}),a.jsxs("span",{children:[a.jsx("i",{className:"wc-key-count",children:"٢"}),"عدد المواعيد"]})]})]})})]}),(F==null?void 0:F.kind)==="cancelled"?a.jsxs("div",{className:"wc-cancel-notice",children:[a.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"1.8",children:[a.jsx("circle",{cx:"12",cy:"12",r:"9"}),a.jsx("path",{d:"m8 12 2.5 2.5 5.5-5.5",strokeLinecap:"round",strokeLinejoin:"round"})]}),a.jsxs("div",{role:"status","aria-atomic":"true",children:[a.jsxs("strong",{children:["تم إلغاء موعد ",a.jsx("bdi",{dir:"auto",children:F.name})]}),a.jsxs("small",{children:[a.jsx("bdi",{dir:"ltr",children:F.date.split("-").reverse().join("/")}),a.jsx("span",{"aria-hidden":"true",children:" · "}),a.jsx("bdi",{dir:"ltr",children:F.time})]})]}),a.jsx("button",{type:"button","aria-label":"إخفاء رسالة الإلغاء",onClick:()=>J(""),children:"×"})]}):typeof F=="string"&&F&&a.jsx("p",{className:"wc-msg",role:"status",children:F}),!W&&!oe&&!pe&&!S&&a.jsxs("div",{className:"wc-unified-action-menu",dir:"rtl","data-draggable-position":!!d,style:d?{"--fab-x":f(d.x,d.y).x+"px","--fab-y":f(d.x,d.y).y+"px"}:void 0,onPointerDown:m,onPointerMove:b,onPointerUp:E,onPointerCancel:()=>{l.current=null},onClickCapture:T=>{u.current&&(u.current=!1,T.preventDefault(),T.stopPropagation())},children:[At&&a.jsxs(a.Fragment,{children:[a.jsx("button",{type:"button",className:"wc-menu-backdrop","aria-label":"إغلاق قائمة الإجراءات",onClick:()=>Xn(!1)}),a.jsxs("button",{type:"button",className:"wc-fab-calendar-switch",onClick:()=>{Xn(!1),V==="الشهر"&&!we?Gi():(Ge("appointments"),Qr())},"aria-label":V==="الشهر"&&!we?"الرجوع للأدوار":"فتح التقويم",children:[a.jsx("span",{"aria-hidden":"true",children:V==="الشهر"&&!we?"↩️":"📅"}),a.jsx("span",{children:V==="الشهر"&&!we?"الرجوع للأدوار":"فتح التقويم"})]}),a.jsxs("div",{className:"wc-menu-options",children:[a.jsxs("button",{type:"button",className:"wc-menu-option",disabled:!N||ae,onClick:()=>{Xn(!1),br(QM(z))},children:[a.jsx("span",{className:"wc-menu-label",children:"إضافة موعد"}),a.jsx("span",{className:"wc-menu-option-icon","aria-hidden":"true",children:"+"})]}),a.jsxs("button",{type:"button",className:"wc-menu-option",onClick:()=>{Xn(!1),ot(T=>!T),Pe("")},children:[a.jsx("span",{className:"wc-menu-label",children:_n?"إغلاق البحث":"بحث بالأدوار"}),a.jsx("span",{className:"wc-menu-option-icon","aria-hidden":"true",children:_n?"×":a.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:[a.jsx("circle",{cx:"10.5",cy:"10.5",r:"6.5"}),a.jsx("path",{d:"m16 16 5 5"})]})})]})]})]}),a.jsx("button",{type:"button",className:"wc-menu-main","aria-label":At?"إغلاق الإجراءات":"فتح إجراءات المواعيد","aria-expanded":At,"aria-haspopup":"true",onClick:()=>Xn(T=>!T),children:a.jsx("span",{"aria-hidden":"true",children:At?"×":"+"})})]})]})}function nL({embedded:t=!1,leaveGuard:e,onHome:n,schedulePosition:r,actionHost:s}={}){var u;const[i,o]=R.useState(!1),l=(u=$n.currentUser)==null?void 0:u.uid;return t?l?a.jsx(vw,{uid:l,close:n,actionHost:s,embedded:!0,leaveGuard:e,schedulePosition:r}):null:a.jsxs(a.Fragment,{children:[a.jsx("button",{type:"button",className:"wc-launch",onClick:()=>o(!0),children:"مواعيد الشغل"}),i&&l&&a.jsx(vw,{uid:l,close:()=>o(!1)},l)]})}const ss=["الصندوق","آدم","أمير"],Qp=["مواد تنظيف","بنزين","أكل","شرب","أدهم – تسويق","أجرة عامل","أخرى"],bE=["مقاعد","فرشات","موكيت","سجاد","أخرى"],Aa={job:"شغل زبون",cost:"مصروف",draw:"استلام حصة",move:"نقل مصاري"},sr=t=>(t/100).toLocaleString("he-IL",{maximumFractionDigits:2})+" ₪",rL=()=>Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-"),so=t=>t.kind==="job"||t.kind==="cost";function _E(t){return String(t).trim().replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)).replace(/[۰-۹]/g,e=>String(e.charCodeAt(0)-1776)).replace(/[٫,]/g,".")}function Yp(t){const e=_E(t);if(!/^\d{1,8}(\.\d{1,2})?$/.test(e))throw Error("اكتب مبلغ صحيح، بحد أقصى خانتين بعد الفاصلة.");const[n,r=""]=e.split(".");return Number(n)*100+Number(r.padEnd(2,"0"))}function ir(){const t=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jerusalem",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date),e=n=>t.find(r=>r.type===n).value;return[e("year"),e("month"),e("day")].join("-")}function EE(t,e="0001-01-01"){if(!/^\d{4}-\d{2}-\d{2}$/.test(t)||t<e||t>ir())throw Error("افحص تاريخ العملية. تاريخ الدفعة لازم يكون من تاريخ القيد لليوم.")}function rs(t){return t.total-t.payments.reduce((e,n)=>e+(n.cancelled?0:n.amount),0)}function ww(t,e){const n={receipts:0,costs:0,paidCosts:0,billed:0,draws:[0,0],shares:[0,0],cash:[0,0,0],categories:{},paidCategories:{}},r=new Map;function s(i,o){r.set(i,(r.get(i)||0)+o)}for(const i of t)if(!i.cancelled){e(i.date)&&(i.kind==="job"&&(n.billed+=i.total),i.kind==="cost"&&(n.costs+=i.total,n.categories[i.category]=(n.categories[i.category]||0)+i.total,s(i.date,-i.total)),(i.kind==="draw"||i.kind==="move")&&(n.cash[i.wallet]-=i.total,i.kind==="draw"?n.draws[i.to-1]+=i.total:n.cash[i.to]+=i.total));for(const o of i.payments)o.cancelled||!e(o.date)||(i.kind==="job"?(n.receipts+=o.amount,n.cash[o.wallet]+=o.amount,s(o.date,o.amount)):(n.paidCosts+=o.amount,n.paidCategories[i.category]=(n.paidCategories[i.category]||0)+o.amount,n.cash[o.wallet]-=o.amount))}for(const i of r.values()){const o=Math.trunc(i/2);n.shares[0]+=o,n.shares[1]+=i-o}return n}const di="mt-1 min-h-11 w-full rounded-xl border bg-white px-3 text-base",_t="min-h-11 rounded-xl border bg-white px-3 py-2 font-bold disabled:opacity-50",Ji=_t+" !bg-slate-900 text-white",SE=()=>({type:bE[0],qty:"",unit:"قطعة"});function Kc(t,e){return{kind:t,date:e,id:rL(),name:"",category:Qp[0],total:"",partial:!1,paid:"",wallet:"0",to:"1",note:"",lines:[SE()]}}function ai({title:t,children:e}){return a.jsxs("label",{className:"block text-sm font-bold",children:[t,e]})}function xw({value:t,onChange:e,partner:n=!1}){return a.jsx("select",{className:di,value:t,onChange:r=>e(r.target.value),children:ss.map((r,s)=>(!n||s>0)&&a.jsx("option",{value:s,children:r},r))})}function sL(t){EE(t.date);const e=Yp(t.total),n=Number(t.wallet),r=Number(t.to);if(!e)throw Error("المبلغ لازم يكون أكبر من صفر.");const s=t.kind==="job";if((s||t.kind==="cost"&&["أجرة عامل","أخرى"].includes(t.category))&&!t.name.trim())throw Error("اكتب اسم الزبون أو العامل أو وصف المصروف.");if(t.kind==="move"&&n===r)throw Error("اختار مكانين مختلفين للنقل.");const o=so(t)?t.partial?Yp(t.paid||"0"):e:0;if(o>e)throw Error("الدفعة أكبر من المبلغ.");const l=s?t.lines.map(u=>{const d=_E(u.qty);if(!/^\d{1,5}(\.\d{1,2})?$/.test(d)||Number(d)<=0||u.unit==="قطعة"&&!Number.isInteger(Number(d)))throw Error("افحص كمية كل خدمة. عدد القطع لازم يكون عدد صحيح.");return{...u,qty:Number(d)}}):[];return{kind:t.kind,date:t.date,total:e,wallet:n,to:r,name:t.name.trim(),note:t.note.trim(),category:t.kind==="cost"?t.category:"",lines:l,payments:o?[{id:t.id,date:t.date,wallet:n,amount:o}]:[],rev:1,cancelled:!1}}function iL({embedded:t=!1,leaveGuard:e,onHome:n}={}){var on;const r=t?"section":"dialog",s=R.useRef(null),i=R.useRef(!1),[o,l]=R.useState(t),[u,d]=R.useState([]),[h,f]=R.useState("loading"),[m,b]=R.useState(0),[E,P]=R.useState(ir),[j,_]=R.useState("اليوم"),[g,w]=R.useState(""),[I,O]=R.useState(null),[L,S]=R.useState(!1),[v,x]=R.useState(""),C=(on=$n.currentUser)==null?void 0:on.uid,[N,M]=R.useState("entries"),k=h==="ready";R.useEffect(()=>{if(!(!o||!C))return f("loading"),d([]),Ms(Zd(Ce,"lumora_finance",C,"entries"),{includeMetadataChanges:!0},F=>{d(F.docs.map(J=>({...J.data(),id:J.id}))),f(F.metadata.fromCache?"offline":"ready")},F=>f(F.code==="permission-denied"?"denied":"error"))},[o,C,m]),R.useEffect(()=>{if(!o||t)return;const F=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=F}},[o]),ye.useLayoutEffect(()=>{if(e)return e.current=()=>!i.current&&(!I||window.confirm("تترك النموذج وتنتقل من الدفتر؟")),()=>{e.current=null}},[e,I]);function K(){if(!(i.current||I&&!window.confirm("ترك النموذج بدون حفظ؟"))){if(O(null),x(""),t){I?s.current&&(s.current.scrollTop=0):n();return}l(!1),s.current.close()}}function Z(F,J){x(""),O(ae=>({...ae,[F]:J}))}function U(F){O(F),x(""),s.current.scrollTop=0}async function z(){if(!(i.current||!k||!C)){i.current=!0,S(!0),x("");try{const F=I,J=Ot(Ce,"lumora_finance",C,"entries",F.rowId||F.id),ae=!F.rowId,bn=ae?sL(F):null;await qt(Ce,async Mn=>{const Pe=(await Mn.get(J)).data();if((Pe==null?void 0:Pe.lastOp)===F.id)return;if(ae){if(Pe)throw Error("رقم العملية موجود. افتح نموذج جديد.");Mn.set(J,{...bn,lastOp:F.id});return}if(!Pe||Pe.rev!==F.rev||Pe.cancelled)throw Error("السجل تغيّر. ارجع وافتحه من جديد.");const _n={rev:Pe.rev+1,lastOp:F.id};if(F.kind==="pay"){EE(F.date,Pe.date);const ot=Yp(F.total);if(!ot||ot>rs(Pe))throw Error("الدفعة لازم تكون ضمن المبلغ الباقي.");_n.payments=[...Pe.payments,{id:F.id,date:F.date,amount:ot,wallet:Number(F.wallet)}]}else{if(!F.note.trim())throw Error("اكتب سبب التصحيح.");if(F.kind==="voidPay"){const ot=Pe.payments.find(At=>At.id===F.paymentId&&!At.cancelled);if(!ot)throw Error("الدفعة غير متاحة.");_n.payments=Pe.payments.map(At=>At.id===ot.id?{...At,cancelled:!0,reason:F.note.trim()}:At)}else{if(Pe.payments.some(ot=>!ot.cancelled&&ot.id!==F.rowId))throw Error("في دفعات لاحقة على القيد. راجعها وصحّحها أولاً.");_n.cancelled=!0,_n.reason=F.note.trim()}}Mn.update(J,_n)}),F.kind.startsWith("void")||(P(F.date),_("اليوم"),w("")),M("entries"),O(null),x("تم الحفظ."),s.current.scrollTop=0}catch(F){x(F.code==="permission-denied"?"ما في صلاحية للحفظ.":F.code?"تعذّر الحفظ. افحص الاتصال وحاول مجددًا.":F.message)}finally{i.current=!1,S(!1)}}}const D=F=>j==="الشهر"?F.slice(0,7)===E.slice(0,7):F===E,V=ww(u,D),G=ww(u,()=>!0),W=F=>F.name||F.category||(F.kind==="draw"?ss[F.to]:ss[F.wallet]+" ← "+ss[F.to]),te=F=>F.payments.reduce((J,ae)=>ae.date>J?ae.date:J,F.date),oe=u.filter(F=>(j==="المعلّق"?!F.cancelled&&so(F)&&rs(F)>0:D(F.date)||F.payments.some(ae=>D(ae.date)))&&[W(F),F.category,F.note,...F.lines.map(ae=>ae.type)].join(" ").includes(g.trim())).sort((F,J)=>te(J).localeCompare(te(F))||J.id.localeCompare(F.id));function Se(F,J,ae=""){U({...Kc(J,ir()),rowId:F.id,rev:F.rev,paymentId:ae,name:W(F),total:String(rs(F)/100)})}function pe(F,J,ae){Z("lines",I.lines.map((bn,Mn)=>Mn===F?{...bn,[J]:ae}:bn))}const Ne=(F,J)=>a.jsxs("div",{className:"fb-tile rounded-xl p-3",children:[a.jsx("small",{children:F}),a.jsx("bdi",{dir:"ltr",children:sr(J)})]},F),Nt=`match /lumora_finance/{owner}/entries/{entry} {
  allow read, create, update: if request.auth != null && request.auth.uid == owner && owner == "`+C+`";
}`;return a.jsxs(a.Fragment,{children:[!t&&a.jsx("button",{type:"button",className:Ji+" w-full",onClick:()=>{M("entries"),l(!0),s.current.showModal()},children:"دفتر آدم وأمير"}),a.jsxs(r,{"data-embedded":t,ref:s,dir:"rtl","aria-label":"دفتر آدم وأمير",onCancel:F=>{F.preventDefault(),K()},className:"finance-mobile-v2 fb-layout-3 fixed inset-0 m-0 h-[100dvh] max-h-[100dvh] w-full max-w-full overflow-y-auto overscroll-contain bg-white px-4 pb-6 pt-3 backdrop:bg-black/50 sm:m-auto sm:h-auto sm:max-h-[92dvh] sm:max-w-2xl sm:rounded-2xl sm:p-5",children:[(!t||I)&&a.jsxs("header",{"data-admin-step":"",className:"mb-3 flex items-center justify-between",children:[a.jsx("h2",{className:"text-lg font-bold",children:t&&I?Aa[I.kind]||{pay:"تسجيل دفعة",voidPay:"تصحيح دفعة",void:"تصحيح قيد"}[I.kind]||"تفاصيل العملية":"دفتر آدم وأمير"}),a.jsx("button",{className:_t,disabled:L,onClick:K,children:t&&I?"رجوع":"إغلاق"})]}),h!=="ready"&&a.jsxs("div",{role:"status",children:[h==="denied"?"يلزم تفعيل صلاحية الدفتر.":h==="loading"?"جارٍ تحميل الدفتر…":"تعذّر تأكيد الاتصال.",h!=="loading"&&a.jsx("button",{className:_t,onClick:()=>b(F=>F+1),children:"إعادة المحاولة"})]}),!I&&v&&a.jsx("p",{role:"status",className:"my-2 rounded-xl bg-slate-50 p-3 font-bold",children:v}),I?a.jsxs("fieldset",{disabled:L,className:"space-y-3",children:[a.jsxs("h3",{className:"fb-form-title",children:[Aa[I.kind]||(I.kind==="pay"?"تسجيل دفعة":"تصحيح السجل"),I.name&&!Aa[I.kind]?" · "+I.name:""]}),!I.kind.startsWith("void")&&a.jsxs(a.Fragment,{children:[I.kind==="cost"&&a.jsxs("fieldset",{children:[a.jsx("legend",{className:"mb-1 font-bold",children:"على شو صرفت؟"}),a.jsx("div",{className:"grid grid-cols-3 gap-1",children:Qp.map(F=>a.jsx("button",{type:"button","aria-pressed":I.category===F,className:I.category===F?Ji:_t,onClick:()=>Z("category",F),children:F},F))})]}),["job","cost"].includes(I.kind)&&a.jsx(ai,{title:I.kind==="job"?"اسم الزبون":"لِمين أو مقابل شو؟",children:a.jsx("input",{className:di,value:I.name,onChange:F=>Z("name",F.target.value)})}),I.kind==="job"&&a.jsxs("div",{children:[I.lines.map((F,J)=>a.jsxs("div",{className:"my-2 flex flex-wrap gap-1",children:[a.jsx("select",{"aria-label":"الخدمة",className:_t,value:F.type,onChange:ae=>pe(J,"type",ae.target.value),children:bE.map(ae=>a.jsx("option",{children:ae},ae))}),a.jsx("input",{"aria-label":"الكمية",placeholder:"الكمية",inputMode:"decimal",className:"w-20 rounded-xl border p-2",value:F.qty,onChange:ae=>pe(J,"qty",ae.target.value)}),a.jsxs("select",{"aria-label":"الوحدة",className:_t,value:F.unit,onChange:ae=>pe(J,"unit",ae.target.value),children:[a.jsx("option",{children:"قطعة"}),a.jsx("option",{children:"م²"})]}),I.lines.length>1&&a.jsx("button",{className:_t,onClick:()=>Z("lines",I.lines.filter((ae,bn)=>bn!==J)),children:"إزالة"})]},J)),a.jsx("button",{className:_t,onClick:()=>Z("lines",[...I.lines,SE()]),children:"+ خدمة لنفس الزبون"})]}),a.jsx(ai,{title:"المبلغ ₪",children:a.jsx("input",{className:di,inputMode:"decimal",value:I.total,onChange:F=>Z("total",F.target.value)})}),so(I)&&a.jsxs(a.Fragment,{children:[a.jsxs("label",{className:"flex min-h-11 items-center gap-2",children:[a.jsx("input",{type:"checkbox",checked:I.partial,onChange:F=>Z("partial",F.target.checked)}),"دفع جزئي أو لسه ما اندفع"]}),I.partial&&a.jsx(ai,{title:"المبلغ اللي اندفع فعليًا ₪",children:a.jsx("input",{className:di,inputMode:"decimal",placeholder:"0",value:I.paid,onChange:F=>Z("paid",F.target.value)})})]}),a.jsx(ai,{title:I.kind==="job"?"مين قبض؟":I.kind==="pay"?"من أي جيبة طلع المبلغ أو لأي جيبة دخل؟":"من أي جيبة؟",children:a.jsx(xw,{value:I.wallet,onChange:F=>Z("wallet",F)})}),["draw","move"].includes(I.kind)&&a.jsx(ai,{title:I.kind==="draw"?"مين استلم حصّته؟":"لوين انتقلت؟",children:a.jsx(xw,{partner:I.kind==="draw",value:I.to,onChange:F=>Z("to",F)})})]}),!I.kind.startsWith("void")&&a.jsx(a.Fragment,{children:a.jsx(ai,{title:"تاريخ العملية",children:a.jsx("input",{className:di,type:"date",value:I.date,max:ir(),onChange:F=>Z("date",F.target.value)})})}),I.kind!=="pay"&&a.jsx(ai,{title:I.kind.startsWith("void")?"سبب التصحيح":"ملاحظة اختيارية",children:a.jsx("input",{className:di,value:I.note,onChange:F=>Z("note",F.target.value)})}),a.jsxs("div",{className:"fb-save sticky bottom-0 z-10 border-t bg-white py-2 pb-[max(.5rem,env(safe-area-inset-bottom))]",children:[v&&a.jsx("p",{role:"alert",className:"mb-2 text-sm font-bold text-red-700",children:v}),a.jsxs("div",{className:"flex gap-2",children:[a.jsx("button",{disabled:!k||L,className:Ji+" flex-1",onClick:z,children:L?"جارٍ الحفظ…":"حفظ العملية"}),a.jsx("button",{className:_t,onClick:()=>{window.confirm("ترك النموذج؟")&&(O(null),x(""))},children:"رجوع"})]})]})]}):a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"fb-actions grid grid-cols-2 gap-2",children:[a.jsx("button",{className:Ji,disabled:!k,onClick:()=>U(Kc("job",ir())),children:"+ شغل زبون"}),a.jsx("button",{className:_t,disabled:!k,onClick:()=>U(Kc("cost",ir())),children:"+ مصروف"})]}),a.jsxs("details",{className:"my-2",children:[a.jsx("summary",{className:"cursor-pointer py-2",children:"استلام حصة أو نقل مصاري"}),a.jsx("div",{className:"grid grid-cols-2 gap-2",children:["draw","move"].map(F=>a.jsx("button",{className:_t,disabled:!k,onClick:()=>U(Kc(F,ir())),children:Aa[F]},F))})]}),a.jsx("nav",{"aria-label":"فترة العرض",className:"my-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1",children:["اليوم","الشهر","المعلّق"].map(F=>a.jsx("button",{"aria-pressed":j===F,className:j===F?Ji:_t,onClick:()=>{_(F),w(""),M("entries")},children:F},F))}),j!=="المعلّق"&&a.jsxs("div",{className:"mb-3 flex items-end gap-2",children:[a.jsxs("label",{className:"min-w-0 flex-1 text-sm font-bold",children:[j==="الشهر"?"شهر المراجعة":"تاريخ المراجعة",a.jsx("input",{className:di,type:j==="الشهر"?"month":"date",value:j==="الشهر"?E.slice(0,7):E,onChange:F=>{const J=F.target.value;J&&P(j==="الشهر"?J+"-01":J)}})]}),(j==="الشهر"?E.slice(0,7)!==ir().slice(0,7):E!==ir())&&a.jsx("button",{className:_t,onClick:()=>P(ir()),children:j==="الشهر"?"هالشهر":"اليوم"})]}),j!=="المعلّق"&&k&&a.jsx(a.Fragment,{children:a.jsxs("section",{"aria-label":"ملخص الفترة",className:"fb-statement","data-loss":V.receipts<V.costs,children:[a.jsxs("div",{className:"fb-total-line",children:[a.jsx("h3",{children:V.receipts<V.costs?"العجز بعد المصاريف":"الصافي للتقسيم"}),a.jsx("bdi",{dir:"ltr",children:sr(V.receipts-V.costs)})]}),a.jsx("dl",{className:"fb-shares",children:["آدم","أمير"].map((F,J)=>a.jsxs("div",{children:[a.jsxs("dt",{children:["حصة ",F]}),a.jsx("dd",{children:a.jsx("bdi",{dir:"ltr",children:sr(V.shares[J])})})]},F))}),a.jsxs("dl",{className:"fb-flow",children:[a.jsxs("div",{children:[a.jsx("dt",{children:"قبض من الزباين"}),a.jsx("dd",{children:a.jsx("bdi",{dir:"ltr",children:sr(V.receipts)})})]}),a.jsxs("div",{children:[a.jsx("dt",{children:"مصاريف مستحقّة"}),a.jsx("dd",{children:a.jsx("bdi",{dir:"ltr",children:sr(V.costs)})})]})]})]})}),k&&j==="المعلّق"&&a.jsxs("div",{className:"mb-3 grid grid-cols-2 gap-2",children:[Ne("باقي عند الزباين",u.filter(F=>!F.cancelled&&F.kind==="job").reduce((F,J)=>F+rs(J),0)),Ne("باقي علينا",u.filter(F=>!F.cancelled&&F.kind==="cost").reduce((F,J)=>F+rs(J),0))]}),a.jsxs("nav",{className:"fb-sections","aria-label":"محتوى الدفتر",children:[a.jsx("button",{type:"button","aria-pressed":N==="entries",onClick:()=>M("entries"),children:"العمليات"}),a.jsx("button",{type:"button","aria-pressed":N==="reports",onClick:()=>M("reports"),children:"التقارير والأرصدة"})]}),N==="entries"?a.jsxs("section",{"aria-label":"سجل العمليات",children:[a.jsx("input",{className:"fb-search",type:"search","aria-label":"بحث بالاسم أو الفئة أو الملاحظة",placeholder:"ابحث باسم الزبون، المصروف أو الملاحظة",value:g,onChange:F=>w(F.target.value)}),k&&!oe.length&&a.jsx("p",{className:"py-3",children:g?"ما في نتائج لهالبحث.":j==="المعلّق"?"كل الحسابات مسدّدة.":"ما في عمليات مسجّلة بهالفترة."}),oe.map(F=>a.jsxs("details",{className:"fb-record","data-kind":F.kind,children:[a.jsxs("summary",{children:[a.jsx("span",{className:"fb-kind",children:Aa[F.kind]}),a.jsx("span",{className:"fb-arrow","aria-hidden":"true",children:"⌄"}),a.jsx("strong",{className:"fb-title",children:W(F)}),a.jsx("bdi",{dir:"ltr",className:"fb-amount",children:sr(F.total)}),F.cancelled?a.jsx("span",{className:"fb-state void",children:"ملغاة"}):so(F)&&(rs(F)>0?a.jsxs("span",{className:"fb-state due",children:["باقي ",a.jsx("bdi",{dir:"ltr",children:sr(rs(F))})]}):a.jsx("span",{className:"fb-state paid",children:"مسدّد"}))]}),a.jsxs("p",{children:[F.date," · ",F.category," ",F.note]}),F.appointmentId&&a.jsxs("div",{className:"fb-appointment-link-v2",children:[a.jsx("strong",{children:"مرتبط بموعد شغل"}),a.jsx("span",{children:"هذا القيد ناتج عن إنهاء موعد من جدول الأدوار."}),a.jsxs("small",{dir:"ltr",children:["ID: ",F.appointmentId]}),a.jsx("span",{children:"القيد محفوظ في دفتر الحسابات، لكن المطابقة المستقلة مع الموعد لم تُفحص هنا."})]}),F.reason&&a.jsxs("p",{children:["سبب الإلغاء: ",F.reason]}),F.lines.map((J,ae)=>a.jsxs("p",{children:[J.type," · ",J.qty," ",J.unit]},ae)),!so(F)&&a.jsxs("p",{children:["من ",ss[F.wallet]," إلى ",ss[F.to]]}),F.payments.map(J=>a.jsxs("div",{className:"my-2",children:[J.date," · ",sr(J.amount)," · ",ss[J.wallet],J.method?" · "+(J.method==="تحويل"?"تحويل بنكي":J.method):""," ",J.cancelled?"· ملغاة: "+J.reason:"",!F.cancelled&&!J.cancelled&&a.jsx("button",{disabled:!k,className:_t,onClick:()=>Se(F,"voidPay",J.id),children:"تصحيح دفعة"})]},J.id)),!F.cancelled&&a.jsxs("div",{className:"flex flex-wrap gap-2",children:[so(F)&&rs(F)>0&&a.jsx("button",{className:Ji,disabled:!k,onClick:()=>Se(F,"pay"),children:F.kind==="job"?"قبض من الزبون":"دفع المصروف"}),a.jsx("button",{className:_t,disabled:!k,onClick:()=>Se(F,"void"),children:"إلغاء قيد خاطئ"})]})]},F.id))]}):a.jsxs("section",{"aria-label":"تقارير الدفتر",className:"fb-reports",children:[k&&j!=="المعلّق"&&a.jsxs(a.Fragment,{children:[a.jsxs("details",{className:"my-2",children:[a.jsx("summary",{className:"cursor-pointer py-2",children:"تفاصيل القبض والدفع والحصص"}),a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[Ne("قيمة الشغل",V.billed),Ne("المدفوع للمصاريف",V.paidCosts),Ne("استلم آدم",V.draws[0]),Ne("استلم أمير",V.draws[1])]})]}),a.jsxs("details",{className:"my-2",children:[a.jsx("summary",{className:"py-2",children:"المصاريف حسب الفئة"}),Qp.filter(F=>V.categories[F]||V.paidCategories[F]).map(F=>a.jsxs("button",{className:_t+" my-1 w-full text-start",onClick:()=>{w(F),M("entries")},children:[F," · مستحق ",sr(V.categories[F]||0)," · مدفوع ",sr(V.paidCategories[F]||0)]},F))]})]}),k&&a.jsxs("details",{className:"my-2",children:[a.jsx("summary",{className:"py-2",children:"الأرصدة من بداية الدفتر لليوم"}),ss.map((F,J)=>Ne("مصاري الشغل عند "+F,G.cash[J])),["آدم","أمير"].map((F,J)=>Ne("حصة "+F+" المتراكمة بعد الاستلام",G.shares[J]-G.draws[J])),a.jsx("small",{children:"الرصيد السالب بالجيبة يعني إنّ المدفوع منها أكبر من المقبوض المسجّل فيها."})]})]}),a.jsxs("details",{className:"fb-settings",children:[a.jsx("summary",{children:"إعداد صلاحية الدفتر"}),a.jsx("button",{className:_t,onClick:async()=>{try{await navigator.clipboard.writeText(Nt),x("تم نسخ قاعدة الدفتر.")}catch{window.prompt("انسخ قاعدة المدير",Nt)}},children:"نسخ قاعدة المدير"})]})]})]})]})}const xf={sofa:"تنظيف الكنب",mattress:"تنظيف الفرشات",carpet:"تنظيف السجاد",glass:"تنظيف الزجاج"};function oL({onDirtyChange:t}){const{records:e,status:n}=tE(),[r,s]=R.useState(null),[i,o]=R.useState(!1),[l,u]=R.useState(""),d=n==="ready";R.useEffect(()=>(t==null||t(!!r),()=>t==null?void 0:t(!1)),[r,t]);async function h(m,b){var P,j;const E=(P=m.target.files)==null?void 0:P[0];if(m.target.value="",!(!E||i)){u(""),o(!0);try{const _=await zg(E);s({serviceId:b,image:_,revision:((j=e[b])==null?void 0:j.rev)||0})}catch(_){u(_.message||"تعذّر تجهيز الصورة.")}finally{o(!1)}}}async function f(m,b,E){if(!(!d||i)){o(!0),u("");try{await LR(b,m,E),s(null),u(m?"تم حفظ صورة الخدمة.":"رجعت الخدمة لصورتها الأصلية.")}catch(P){u(P.message==="CONFLICT"?"الصورة تغيّرت من جهاز ثاني. أعد فتح القسم وجرّب.":P.code==="permission-denied"?"صلاحية تعديل صور الخدمات غير مفعّلة في Firebase.":P.code?"تعذّر الحفظ. افحص الاتصال وحاول مرة ثانية.":P.message||"تعذّر حفظ الصورة.")}finally{o(!1)}}}return a.jsxs("section",{dir:"rtl",className:"space-y-4 pb-24","aria-label":"صور الخدمات",children:[a.jsxs("div",{className:"rounded-2xl bg-[#f5f8f5] px-4 py-3",children:[a.jsx("h2",{className:"text-base font-extrabold text-[#182038]",children:"صور الخدمات"}),a.jsx("p",{className:"mt-1 text-sm leading-6 text-slate-600",children:"غيّر الصورة اللي بتظهر للزبون عند اختيار الخدمة."})]}),n!=="ready"&&a.jsx("p",{role:"status",className:"rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900",children:n==="loading"?"جارٍ تحميل الصور…":n==="offline"?"بانتظار الاتصال لتأكيد الصور…":n==="denied"?"قراءة صور الخدمات بحاجة لتفعيل الصلاحيات.":"تعذّر تحميل صور الخدمات."}),l&&a.jsx("p",{role:"status",className:"rounded-xl bg-slate-100 px-3 py-3 text-sm font-semibold text-[#182038]",children:l}),a.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:Z_.map(m=>{const b=e[m.id],E=(r==null?void 0:r.serviceId)===m.id,P=E?r.image:(b==null?void 0:b.image)||m.image;return a.jsxs("article",{className:"overflow-hidden rounded-2xl border border-[#e2e8e3] bg-white shadow-sm",children:[a.jsx("img",{src:P,alt:xf[m.id],className:"aspect-[16/9] w-full object-cover",loading:"lazy"}),a.jsxs("div",{className:"space-y-3 p-3",children:[a.jsxs("div",{className:"flex items-center justify-between gap-2",children:[a.jsx("strong",{className:"text-sm font-extrabold text-[#182038]",children:xf[m.id]}),a.jsx("span",{className:"text-xs text-slate-500",children:E?"معاينة":b!=null&&b.image?"صورة مخصّصة":"الصورة الأصلية"})]}),a.jsxs("label",{className:"relative flex min-h-12 cursor-pointer items-center justify-center rounded-xl border border-[#dce4e0] bg-[#f6f9f6] px-3 text-sm font-bold text-[#182038] focus-within:ring-2 focus-within:ring-green-700",children:[b!=null&&b.image||E?"تغيير الصورة":"اختيار صورة",a.jsx("input",{type:"file",accept:"image/jpeg,image/png,image/webp",className:"absolute inset-0 h-full w-full cursor-pointer opacity-0","aria-label":"اختيار صورة "+xf[m.id],disabled:i||!d,onChange:j=>h(j,m.id)})]}),E&&a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsx("button",{type:"button",disabled:i||!d,className:"min-h-12 rounded-xl bg-[#182038] px-3 text-sm font-bold text-white disabled:opacity-50",onClick:()=>f(r.image,m.id,r.revision),children:i?"جارٍ الحفظ…":"حفظ الصورة"}),a.jsx("button",{type:"button",disabled:i,className:"min-h-12 rounded-xl border px-3 text-sm font-bold",onClick:()=>s(null),children:"إلغاء التغيير"})]}),!E&&!!(b!=null&&b.image)&&a.jsx("button",{type:"button",disabled:i||!d,className:"min-h-11 w-full rounded-xl border px-3 text-sm font-semibold text-slate-600 disabled:opacity-50",onClick:()=>{window.confirm("ترجع للصورة الأصلية لهذه الخدمة؟")&&f("",m.id,b.rev)},children:"رجوع للصورة الأصلية"})]})]},m.id)})})]})}const aL=[{id:"hero-sofa",label:"الخلفية الأولى",original:Wm},{id:"hero-carpet",label:"الخلفية الثانية",original:Dg}];function lL({onDirtyChange:t}){const{records:e,status:n}=J_(),[r,s]=R.useState(null),[i,o]=R.useState(!1),[l,u]=R.useState("");R.useEffect(()=>(t==null||t(!!r),()=>t==null?void 0:t(!1)),[r,t]);async function d(f,m){var E,P;const b=(E=f.target.files)==null?void 0:E[0];if(f.target.value="",!(!b||i)){o(!0),u("");try{const j=await zg(b);s({id:m.id,image:j,rev:((P=e[m.id])==null?void 0:P.rev)||0})}catch(j){u(j.message||"تعذّر تجهيز الصورة.")}finally{o(!1)}}}async function h(f,m,b){if(!(i||n!=="ready")){o(!0),u("");try{await SR(f,m,b),s(null),u(m?"تم حفظ صورة الهيرو.":"تم الرجوع للصورة الأصلية.")}catch(E){u(E.message==="CONFLICT"?"الصورة تغيّرت من جهاز آخر. حدّث الصفحة وجرب.":E.code==="permission-denied"?"صلاحيات تعديل صور الهيرو غير مفعّلة.":"تعذّر حفظ الصورة. افحص الاتصال وحاول مرة ثانية.")}finally{o(!1)}}}return a.jsxs("section",{dir:"rtl",className:"space-y-4 pb-20",children:[a.jsxs("div",{className:"rounded-2xl bg-[#f4f7f3] p-4",children:[a.jsx("h2",{className:"font-extrabold text-[#182038]",children:"صور خلفية الهيرو"}),a.jsx("p",{className:"mt-1 text-sm leading-6 text-slate-600",children:"صورتان مستقلتان عن صور الخدمات. كل واحدة إلها حفظها الخاص."})]}),n!=="ready"&&a.jsx("p",{role:"status",className:"rounded-xl bg-amber-50 p-3 text-sm text-amber-900",children:n==="loading"?"جارٍ تحميل الصور…":n==="offline"?"بانتظار تأكيد الاتصال…":n==="denied"?"صلاحيات صور الهيرو غير مفعّلة.":"تعذّر تحميل الصور."}),l&&a.jsx("p",{role:"status",className:"rounded-xl bg-slate-100 p-3 text-sm",children:l}),aL.map(f=>{const m=e[f.id],b=(r==null?void 0:r.id)===f.id,E=b?r.image:(m==null?void 0:m.image)||f.original;return a.jsxs("article",{className:"overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm",children:[a.jsx("img",{src:E,alt:f.label,className:"aspect-[16/9] w-full object-cover"}),a.jsxs("div",{className:"space-y-3 p-4",children:[a.jsxs("div",{className:"flex items-center justify-between gap-2",children:[a.jsx("strong",{className:"text-sm font-extrabold text-[#182038]",children:f.label}),a.jsx("span",{className:"text-xs text-slate-500",children:b?"معاينة":m!=null&&m.image?"صورة مخصّصة":"الصورة الأصلية"})]}),a.jsxs("label",{className:"relative flex min-h-12 items-center justify-center rounded-xl bg-[#edf4ed] text-sm font-bold text-[#274833] focus-within:ring-2 focus-within:ring-green-700",children:["تغيير الصورة",a.jsx("input",{type:"file",accept:"image/jpeg,image/png,image/webp","aria-label":"تغيير "+f.label,disabled:i||n!=="ready",onChange:P=>d(P,f),className:"absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"})]}),b&&a.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[a.jsx("button",{type:"button",disabled:i||n!=="ready",onClick:()=>h(f.id,r.image,r.rev),className:"min-h-12 rounded-xl bg-[#182038] px-3 text-sm font-bold text-white disabled:opacity-50",children:i?"جارٍ الحفظ…":"حفظ الصورة"}),a.jsx("button",{type:"button",disabled:i,onClick:()=>s(null),className:"min-h-12 rounded-xl border px-3 text-sm font-bold",children:"إلغاء"})]}),!b&&!!(m!=null&&m.image)&&a.jsx("button",{type:"button",disabled:i||n!=="ready",onClick:()=>{window.confirm("ترجع للصورة الأصلية؟")&&h(f.id,"",m.rev)},className:"min-h-11 w-full rounded-xl border text-sm font-semibold text-slate-600",children:"الرجوع للصورة الأصلية"})]})]},f.id)})]})}const is="min-h-12 rounded-xl border px-4 py-2 font-bold disabled:opacity-50",Qc=is+" bg-slate-900 text-white",bf=[["before","قبل"],["after","بعد"]];function cL(t){return["match /lumora_gallery/{pairId} {",'  function manager() { return request.auth != null && request.auth.uid == "'+t+'"; }',"  function validSide(v) {",'    return v is string && v.size() <= 200000 && (v == "" || v.matches("data:image/jpeg;base64,[A-Za-z0-9+/=]+"));',"  }","  function validPair() {","    let d = request.resource.data;",'    return d.keys().hasAll(["before","after","rev"])','      && d.keys().hasOnly(["before","after","rev"])',"      && d.rev is int && validSide(d.before) && validSide(d.after)",'      && ((pairId.matches("original-([1-9]|10)") && (d.before != "" || d.after != ""))','        || (pairId.matches("new-[0-9]+-[0-9]+-[0-9]+") && d.before != "" && d.after != ""));',"  }","  allow read: if true;","  allow create: if manager() && validPair() && request.resource.data.rev == 1;","  allow update: if manager() && validPair() && request.resource.data.rev == resource.data.rev + 1;","}","match /lumora_gallery/display-order {",'  function canOrder() { return request.auth != null && request.auth.uid == "'+t+'"; }',"  function validOrder() {","    let d = request.resource.data;",'    return d.keys().hasAll(["ids", "rev"]) && d.keys().hasOnly(["ids", "rev"])',"      && d.rev is int && d.ids is list && d.ids.size() > 0","      && d.ids.size() == d.ids.toSet().size();","  }","  allow create: if canOrder() && validOrder() && request.resource.data.rev == 1;","  allow update: if canOrder() && validOrder() && request.resource.data.rev == resource.data.rev + 1;","}"].join(`
`)}function uL({gallery:t,embedded:e=!1,leaveGuard:n,onHome:r}){const s=e?"section":"dialog",[i,o]=R.useState("services"),[l,u]=R.useState(!1),[d,h]=R.useState(!1),f=R.useRef(null),m=R.useRef(!1),[b,E]=R.useState(null),[P,j]=R.useState({}),[_,g]=R.useState(""),[w,I]=R.useState(""),O=t.status==="ready",[L,S]=R.useState(null),v=!!L&&L.ids.some((V,G)=>V!==L.initial[G]),x=v||Object.keys(P).length>0||d||l;function C(){const V=t.pairs.map(G=>G.id);S({ids:V,initial:V,version:t.orderVersion}),I(""),f.current.scrollTop=0}function N(V,G){S(W=>{if(!W)return W;const te=[...W.ids],oe=te.indexOf(V),Se=oe+G;return oe<0||Se<0||Se>=te.length?W:([te[oe],te[Se]]=[te[Se],te[oe]],{...W,ids:te})})}function M(){Z("جارٍ حفظ الترتيب…",async()=>{await QR(L.ids,L.version),k(null),I("تم حفظ ترتيب الصور.")})}function k(V){S(null),E(V),j({}),I(""),f.current&&(f.current.scrollTop=0)}R.useLayoutEffect(()=>{if(n)return n.current=()=>!m.current&&(!x||window.confirm("تترك تغييرات الصور وتنتقل؟")),()=>{n.current=null}},[n,x]);function K(){m.current||x&&!window.confirm("ترك التغييرات بدون حفظ؟")||(b||L?k(null):e?r():f.current.close())}async function Z(V,G){if(!m.current){m.current=!0,g(V),I("");try{await G()}catch(W){W.message==="ORDER_CONFLICT"?I("انحفظ ترتيب أحدث من جهاز ثاني. ارجع للقائمة وافتح ترتيب الصور من جديد."):W.message==="CONFLICT"?I("تغيّرت المقارنة من جهاز آخر. ارجع للقائمة وافتحها من جديد."):W.code==="permission-denied"?I("حسابك ما معه صلاحية للحفظ. افحص قواعد المعرض."):W.code?I("تعذّر الحفظ. افحص الاتصال وجرّب مرة ثانية."):I(W.message)}finally{m.current=!1,g("")}}}function U(V,G){var te;const W=(te=V.target.files)==null?void 0:te[0];V.target.value="",W&&Z("جارٍ تجهيز الصورة…",async()=>{const oe=await zg(W);j(Se=>({...Se,[G]:oe}))})}function z(){Z("جارٍ حفظ المقارنة…",async()=>{await YR(b,P),k(null),I("تم حفظ المقارنة.")})}async function D(){var W;const V=(W=$n.currentUser)==null?void 0:W.uid;if(!V||!/^[a-zA-Z0-9_-]+$/.test(V)){I("تعذّر تحديد حساب المدير. سجّل الدخول من جديد.");return}const G=cL(V);try{await navigator.clipboard.writeText(G),I("تم نسخ قواعد المعرض.")}catch{window.prompt("انسخ قواعد المعرض",G)}}return a.jsxs(a.Fragment,{children:[!e&&a.jsx("button",{type:"button",className:Qc+" w-full",onClick:()=>{k(null),f.current.showModal()},children:"إدارة صور قبل وبعد"}),a.jsxs(s,{"data-embedded":e,ref:f,dir:"rtl","aria-label":"إدارة صور قبل وبعد",onCancel:V=>{V.preventDefault(),K()},className:"fixed inset-0 m-auto max-h-[92dvh] w-[96vw] max-w-2xl overflow-auto overscroll-contain rounded-2xl bg-white p-4 backdrop:bg-black/50",children:[(!e||b||L)&&a.jsxs("header",{"data-admin-step":"",className:"mb-4 flex items-center justify-between gap-2",children:[a.jsx("h2",{className:"text-lg font-bold",children:i==="services"?"صور الخدمات":L?"ترتيب الصور":b?"معاينة المقارنة":"صور قبل وبعد"}),a.jsx("button",{type:"button",disabled:!!_,className:is,onClick:K,children:b||L?"رجوع":"إغلاق"})]}),a.jsxs("nav",{className:"mb-4 grid grid-cols-3 gap-1 rounded-2xl bg-[#edf2ee] p-1","aria-label":"إدارة صور الموقع",children:[a.jsx("button",{type:"button","aria-pressed":i==="services",className:"min-h-12 rounded-xl px-2 text-sm font-bold "+(i==="services"?"bg-white text-[#182038] shadow-sm":"text-slate-600"),onClick:()=>{i!=="services"&&(x&&!window.confirm("تترك التغييرات بدون حفظ؟")||(k(null),o("services")))},children:"صور الخدمات"}),a.jsx("button",{type:"button","aria-pressed":i==="gallery",className:"min-h-12 rounded-xl px-2 text-sm font-bold "+(i==="gallery"?"bg-white text-[#182038] shadow-sm":"text-slate-600"),onClick:()=>{i!=="gallery"&&(x&&!window.confirm("تترك التغييرات بدون حفظ؟")||o("gallery"))},children:"قبل وبعد"}),a.jsx("button",{type:"button","aria-pressed":i==="hero",className:"min-h-12 rounded-xl px-2 text-sm font-bold "+(i==="hero"?"bg-white text-[#182038] shadow-sm":"text-slate-600"),onClick:()=>{i!=="hero"&&(x&&!window.confirm("تترك التغييرات بدون حفظ؟")||o("hero"))},children:"صور الهيرو"})]}),i==="services"?a.jsx(oL,{onDirtyChange:h}):i==="hero"?a.jsx(lL,{onDirtyChange:u}):a.jsxs(a.Fragment,{children:["      ",!O&&a.jsx("div",{role:"status",className:"mb-3 rounded-xl bg-amber-50 p-3",children:t.status==="loading"?"جارٍ تحميل المعرض…":a.jsxs(a.Fragment,{children:[a.jsx("p",{children:t.status==="denied"?"المعرض بحاجة لتفعيل الصلاحيات.":"تعذّر الاتصال بالمعرض."}),a.jsx("button",{type:"button",className:is+" mt-2",onClick:t.retry,children:"إعادة المحاولة"})]})}),!b&&!L&&a.jsxs("details",{className:"mb-3 text-sm",children:[a.jsx("summary",{className:"cursor-pointer py-2",children:"إعداد صلاحيات المعرض"}),a.jsx("button",{type:"button",className:is,onClick:D,children:"نسخ قواعد المعرض"})]}),a.jsx("p",{"aria-live":"polite",className:"mb-2 font-bold",children:_||w}),L?a.jsxs(a.Fragment,{children:[a.jsx("ol",{className:"space-y-2",children:L.ids.map((V,G)=>{const W=t.pairs.find(te=>te.id===V);return W?a.jsxs("li",{className:"flex items-center gap-2 rounded-xl border p-2",children:[a.jsx("span",{className:"w-6 shrink-0 text-center font-bold",children:G+1}),a.jsx("div",{className:"grid min-w-0 flex-1 grid-cols-2 gap-1",children:bf.map(([te,oe])=>a.jsxs("div",{children:[a.jsx("img",{src:W[te],alt:oe,loading:"lazy",className:"aspect-square max-h-20 w-full rounded-lg object-cover"}),a.jsx("span",{className:"text-xs",children:oe})]},te))}),a.jsxs("div",{className:"flex shrink-0 flex-col gap-1",children:[a.jsx("button",{type:"button",className:is,"aria-label":"تقديم المقارنة رقم "+(G+1),disabled:!!_||G===0,onClick:()=>N(V,-1),children:"↑"}),a.jsx("button",{type:"button",className:is,"aria-label":"تأخير المقارنة رقم "+(G+1),disabled:!!_||G===L.ids.length-1,onClick:()=>N(V,1),children:"↓"})]})]},V):null})}),a.jsx("div",{className:"sticky bottom-0 bg-white py-2",children:a.jsx("button",{type:"button",className:Qc+" w-full",disabled:!O||!!_||!v,onClick:M,children:"حفظ الترتيب"})})]}):b?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"grid grid-cols-2 gap-2",children:bf.map(([V,G])=>a.jsxs("div",{className:"min-w-0",children:[a.jsx("strong",{children:G}),P[V]||b[V]?a.jsx("img",{src:P[V]||b[V],alt:G,className:"my-2 aspect-square w-full rounded-xl bg-slate-100 object-contain"}):a.jsx("div",{className:"my-2 aspect-square rounded-xl bg-slate-100"}),a.jsxs("label",{className:is+" relative flex items-center justify-center text-center focus-within:ring-2",children:[P[V]||b[V]?"تبديل":"اختيار"," صورة ",G,a.jsx("input",{type:"file",accept:"image/*",disabled:!!_,"aria-label":"اختيار صورة "+G,className:"absolute inset-0 h-full w-full cursor-pointer opacity-0",onChange:W=>U(W,V)})]})]},V))}),a.jsx("button",{type:"button",className:Qc+" mt-5 w-full",disabled:!O||!!_||!x||!(b.before||P.before)||!(b.after||P.after),onClick:z,children:"حفظ المقارنة"})]}):a.jsxs(a.Fragment,{children:[a.jsx("button",{type:"button",className:Qc+" mb-3 w-full",disabled:!O,onClick:()=>k({id:"new-"+Date.now()+"-"+crypto.getRandomValues(new Uint32Array(2)).join("-"),rev:0}),children:"إضافة مقارنة"}),a.jsx("button",{type:"button",className:is+" mb-3 w-full",disabled:!O||t.pairs.length<2,onClick:C,children:"ترتيب الصور"}),a.jsx("div",{className:"grid gap-3 sm:grid-cols-2",children:t.pairs.map((V,G)=>a.jsxs("button",{type:"button",disabled:!O,onClick:()=>k(V),className:"rounded-xl border p-2 text-start",children:[a.jsxs("strong",{children:["تعديل المقارنة ",G+1]}),a.jsx("span",{className:"mt-2 grid grid-cols-2 gap-2",children:bf.map(([W,te])=>a.jsxs("span",{children:[a.jsx("img",{src:V[W],alt:"",loading:"lazy",className:"aspect-video w-full rounded-lg object-cover"}),te]},W))})]},V.id))})]})]})]})]})}const TE=R.createContext(null);function dL({children:t}){const[e,n]=R.useState([]),r=R.useCallback(o=>{n(l=>l.filter(u=>u.id!==o))},[]),s=R.useCallback(o=>{const l=o.id||`${Date.now()}-${Math.random().toString(16).slice(2)}`,u=o.type||"info",d=o.title||"",h=o.message||"",f=Number.isFinite(Number(o.durationMs))?Number(o.durationMs):2800,m={id:l,type:u,title:d,message:h,durationMs:f};return n(b=>[...b,m]),f>0&&window.setTimeout(()=>r(l),f),l},[r]),i=R.useMemo(()=>({push:s,remove:r,success:(o,l={})=>s({type:"success",message:o,...l}),error:(o,l={})=>s({type:"error",message:o,...l}),info:(o,l={})=>s({type:"info",message:o,...l})}),[s]);return a.jsxs(TE.Provider,{value:i,children:[t,a.jsx("div",{className:"fixed top-3 left-3 right-3 z-[9999] flex justify-center pointer-events-none",children:a.jsx("div",{className:"w-full max-w-xl space-y-2",children:e.map(o=>a.jsx(fL,{toast:o,onClose:()=>r(o.id)},o.id))})})]})}function hL(){const t=R.useContext(TE);return t||{push:()=>{},remove:()=>{},success:()=>{},error:()=>{},info:()=>{}}}function fL({toast:t,onClose:e}){const n="pointer-events-auto w-full rounded-2xl border px-3 py-2 shadow-lg bg-white flex items-start justify-between gap-3",r=t.type==="success"?"border-emerald-200":t.type==="error"?"border-rose-200":"border-slate-200",s=t.type==="success"?"✅":t.type==="error"?"⚠️":"ℹ️";return a.jsxs("div",{className:`${n} ${r}`,dir:"rtl",children:[a.jsxs("div",{className:"min-w-0",children:[a.jsxs("div",{className:"flex items-center gap-2",children:[a.jsx("span",{className:"text-sm",children:s}),t.title?a.jsx("div",{className:"text-xs font-extrabold text-slate-900",children:t.title}):null]}),t.message?a.jsx("div",{className:"mt-1 text-[12px] text-slate-700 whitespace-pre-wrap break-words",children:t.message}):null]}),a.jsx("button",{type:"button",onClick:e,className:"h-8 px-3 rounded-2xl border border-slate-200 bg-white text-[11px] text-slate-700 hover:bg-slate-50","aria-label":"إغلاق التنبيه",children:"إغلاق"})]})}const Yc=("amir@lumora.example".trim()||"amir@lumora.example").trim().toLowerCase();function bw(t){return String(t||"").trim().toLowerCase()}function pL(){return a.jsxs("main",{className:`\r
        relative flex min-h-screen\r
        items-center justify-center\r
        overflow-hidden bg-[#F6F8FC]\r
        px-4\r
      `,dir:"rtl",children:[a.jsx("div",{className:`\r
          pointer-events-none absolute\r
          start-[-120px] top-[-140px]\r
          h-[320px] w-[320px]\r
          rounded-full bg-blue-100/70\r
          blur-3xl\r
        `,"aria-hidden":"true"}),a.jsxs("div",{className:`\r
          relative w-full max-w-sm\r
          rounded-[28px] border border-slate-200\r
          bg-white px-6 py-8 text-center\r
          shadow-[0_22px_65px_rgba(15,23,42,0.10)]\r
        `,children:[a.jsx("div",{className:`\r
            mx-auto flex h-14 w-14\r
            items-center justify-center\r
            rounded-2xl bg-blue-600\r
            text-white\r
            shadow-[0_10px_28px_rgba(37,99,235,0.24)]\r
          `,"aria-hidden":"true",children:a.jsx(qm,{className:"h-7 w-7"})}),a.jsx(Dx,{className:`\r
            mx-auto mt-5 h-6 w-6\r
            animate-spin text-blue-600\r
          `,"aria-hidden":"true"}),a.jsx("h1",{className:"mt-3 text-lg font-black text-slate-950",children:"جارٍ التحقق من جلسة الإدارة"}),a.jsx("p",{className:"mt-2 text-sm font-medium leading-6 text-slate-500",children:"لحظة واحدة، يتم التأكد من حالة تسجيل الدخول."})]})]})}function mL({message:t}){return t?a.jsx("div",{className:`\r
        pointer-events-none fixed\r
        left-1/2 top-4 z-[10200]\r
        w-[calc(100%-28px)] max-w-md\r
        -translate-x-1/2\r
      `,dir:"rtl",role:"alert",children:a.jsx("div",{className:`\r
          rounded-2xl border border-rose-200\r
          bg-white px-4 py-3\r
          text-center text-sm font-extrabold\r
          leading-6 text-rose-700\r
          shadow-[0_16px_45px_rgba(15,23,42,0.16)]\r
        `,children:t})}):null}function gL({onExit:t,gallery:e}){const[n,r]=R.useState("calendar"),[s,i]=R.useState(null),o=ye.useRef(null),l=ye.useRef(null),u=()=>r("calendar");function d(v){v===n||o.current&&!o.current()||r(v)}const h=hL(),[f,m]=R.useState(!1),[b,E]=R.useState(null),[P,j]=R.useState(""),[_,g]=R.useState(!1),w=!!(f&&b);R.useEffect(()=>{let v=!0;const x=dj($n,async C=>{if(!v)return;if(!C){E(null),m(!0);return}const N=bw(C.email);if(!Yc){E(null),j("بريد الأدمن غير موجود داخل ملف .env.local.");try{await Ua($n)}catch(M){console.error("Failed to sign out unconfigured admin:",M)}finally{v&&m(!0)}return}if(N!==Yc){E(null),j("الحساب المسجل غير مخوّل للدخول إلى لوحة الإدارة.");try{await Ua($n)}catch(M){console.error("Failed to sign out unauthorized user:",M)}finally{v&&m(!0)}return}j(""),E(C),m(!0)},C=>{console.error("Firebase auth state error:",C),v&&(E(null),m(!0),j("تعذر التحقق من جلسة الإدارة. افحص الاتصال وحاول مرة ثانية."))});return()=>{v=!1,x()}},[]);const I=R.useCallback(v=>{const x=bw(v==null?void 0:v.email);if(!Yc||x!==Yc){j("هذا الحساب غير مخوّل للدخول إلى لوحة الإدارة."),Ua($n);return}E(v),m(!0),j(""),h.success("تم الدخول إلى لوحة الإدارة")},[h]);async function O(){if(!(_||o.current&&!o.current())){g(!0);try{await Ua($n)}catch{g(!1),h.error("تعذّر تسجيل الخروج. حاول مرة ثانية.");return}g(!1),t==null||t()}}if(!f)return a.jsx(pL,{});if(!w)return a.jsxs(a.Fragment,{children:[a.jsx(mL,{message:P}),a.jsx($M,{onAuthorized:I,onExit:t})]});const[L,S]=n==="finance"?[_v,"الحسابات"]:n==="gallery"?[bv,"الصور"]:[xv,"المواعيد"];return a.jsxs("main",{className:"la-app",dir:"rtl","data-section":n,children:[a.jsx("style",{children:`
      /* lumora-three-tabs-v1 */
      .la-app {
        block-size:100vh;block-size:100dvh;box-sizing:border-box;overflow:hidden;
        display:flex;flex-direction:column;align-items:center;
        background:var(--lumora-surface,#f5f7f2);color:var(--lumora-navy-900,#11152f);
        padding-top:env(safe-area-inset-top);
      }
      .la-brand,.la-page,.la-tabs {width:100%;max-width:720px;box-sizing:border-box}
      .la-brand {
        flex:none;display:flex;align-items:center;justify-content:space-between;
        padding:5px 16px;border-bottom:1px solid var(--lumora-border,#dfe5dc);
      }
      .la-brand h1 {margin:0;font-size:17px;font-weight:750}
      .la-brand button {
        min-height:44px;padding-inline:6px;font:inherit;font-size:13px;
        color:var(--lumora-text-soft,#5f6878);background:transparent;border:0;
      }
      .la-page {flex:1;min-height:0;overflow:hidden}
      .la-page > section[data-embedded=true] {
        display:block;position:relative;inset:auto;margin:0;box-sizing:border-box;
        width:100%;max-width:none;height:100%;min-height:0;max-height:none;
        overflow:auto;overscroll-behavior:contain;border:0;border-radius:0;
        padding-top:0;padding-bottom:12px;box-shadow:none;
      }
      .la-page > .wc[data-form=true] {display:flex;flex-direction:column;overflow:hidden}
      .la-page > .wc[data-embedded=true] {padding-top:0}
      .la-tabs {
        flex:none;background:white;border-top:1px solid var(--lumora-border,#dfe5dc);
        display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
        padding:4px 8px max(5px,env(safe-area-inset-bottom));gap:4px;
      }
      .la-tabs button {
        min-height:52px;display:grid;justify-items:center;align-content:center;
        gap:3px;background:transparent;border:0;border-radius:12px;
        font-size:12px;font-weight:650;color:var(--lumora-text-soft,#5f6878);
      }
      .la-tabs button[aria-current=page] {
        background:#eff6dd;color:var(--lumora-navy-900,#11152f);
        box-shadow:inset 0 -3px var(--lumora-lime,#aedd39);
      }
      .la-tabs button:focus-visible,.la-brand button:focus-visible {
        outline:2px solid var(--lumora-cyan,#1094c0);outline-offset:-2px;
      }

      /* admin-unified-header-v1 */
      .la-app {
        --la-ink:var(--lumora-navy-900,#11152f);
        --la-muted:var(--lumora-text-soft,#5f6878);
        --la-line:var(--lumora-border,#dfe5dc);
        --la-surface:var(--lumora-surface,#f5f7f2);
      }
      .la-brand {
        min-height:60px;padding:6px clamp(12px,3vw,20px);
        background:var(--la-surface);border-bottom:1px solid var(--la-line);
      }
      .la-brand h1 {
        display:flex;align-items:baseline;flex-wrap:wrap;gap:8px;
        color:var(--la-ink);font-size:20px;line-height:1.4;font-weight:750;
      }
      .la-brand-name {font-size:14px;color:var(--la-muted)}
      .la-brand-divider {font-size:14px;color:var(--la-muted);font-weight:400}
      .la-brand button {flex-shrink:0;min-height:44px;padding-inline:8px}
      .la-page > section[data-embedded=true] {
        padding-inline:clamp(10px,3vw,18px);
        padding-top:10px;background:var(--la-surface);color:var(--la-ink);
      }
      .la-page > section[data-embedded=true] > header[data-admin-step] {
        position:sticky;top:0;z-index:2;
        display:flex;align-items:center;justify-content:space-between;
        gap:10px;min-height:52px;margin:0 0 10px;padding:4px 0 8px;
        background:var(--la-surface);color:var(--la-ink);
        border-bottom:1px solid var(--la-line);
      }
      .la-page > section[data-embedded=true] > header[data-admin-step] h2 {
        margin:0;color:var(--la-ink);font-size:17px;font-weight:700;line-height:1.4;
      }
      .la-page > section[data-embedded=true] > header[data-admin-step] button {
        flex-shrink:0;min-height:44px;padding:6px 12px;
        border:1px solid var(--la-line);border-radius:10px;background:white;
        color:var(--la-ink);font-size:14px;font-weight:650;
      }

      /* admin-section-hierarchy-v1 */
      .la-app {
        --la-ink:var(--lumora-navy-900,#11152f);
        --la-muted:var(--lumora-text-soft,#5f6878);
        --la-line:var(--lumora-border,#dfe5dc);
        --la-bg:var(--lumora-surface,#f5f7f2);
        --la-tint:#eaf4d4;
        --la-accent:#405713;
        background:var(--la-bg);color:var(--la-ink);
      }
      .la-app[data-section="finance"] {--la-tint:#e0f2f8;--la-accent:#18536b}
      .la-app[data-section="gallery"] {--la-tint:#eeeafa;--la-accent:#544582}

      .la-app .la-brand {
        flex:none;display:flex;align-items:center;justify-content:space-between;
        min-height:65px;padding:7px clamp(12px,3.5vw,22px);
        gap:12px;border-bottom:1px solid var(--la-line);background:var(--la-bg);
      }
      .la-app .la-brand h1 {
        display:flex;align-items:center;gap:10px;min-width:0;margin:0;
      }
      .la-section-icon {
        display:grid;place-items:center;flex:0 0 40px;height:40px;
        border-radius:13px;color:var(--la-accent);background:var(--la-tint);
      }
      .la-heading-copy {display:grid;justify-items:start;gap:0}
      .la-wordmark {
        font-size:12px;line-height:1.3;font-weight:650;color:var(--la-muted);
      }
      .la-section-name {
        font-size:clamp(20px,4.8vw,25px);font-weight:800;line-height:1.35;
        color:var(--la-ink);
      }
      .la-app .la-brand button {
        flex-shrink:0;min-height:44px;padding:6px 10px;
        color:var(--la-muted);background:transparent;
        border:1px solid transparent;border-radius:10px;
        font-size:13px;font-weight:600;
      }

      .la-page > section[data-embedded=true] {
        padding-inline:clamp(10px,3.5vw,22px);
        background:var(--la-bg);color:var(--la-ink);
      }
      .la-page > section[data-embedded=true] > header[data-admin-step] {
        gap:8px;min-height:50px;background:var(--la-bg);
        border-bottom:1px solid var(--la-line);
      }
      .la-page > section[data-embedded=true] > header[data-admin-step] h2 {
        color:var(--la-ink);font-size:17px;line-height:1.45;font-weight:700;
      }
      .la-page > section[data-embedded=true] > header[data-admin-step] button {
        min-height:44px;padding-inline:12px;border-radius:10px;
        color:var(--la-ink);border:1px solid var(--la-line);background:white;
      }

      .la-app .la-tabs {
        flex:none;position:relative;z-index:1;
        display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
        gap:4px;padding:4px 8px max(5px,env(safe-area-inset-bottom));
        background:white;border-top:1px solid var(--la-line);
        box-shadow:0 -3px 12px rgb(17 21 47 / 4%);
      }
      .la-app .la-tabs button {
        display:grid;align-content:center;justify-items:center;gap:2px;
        min-width:0;min-height:54px;padding:2px 4px;border:0;
        background:transparent;color:var(--la-muted);box-shadow:none;
      }
      .la-tab-icon {
        display:grid;place-items:center;width:46px;height:28px;
        border-radius:12px;
      }
      .la-tab-label {font-size:12px;font-weight:600;line-height:1.4}
      .la-app .la-tabs button[aria-current=page] {
        color:var(--la-ink);background:transparent;box-shadow:none;
      }
      .la-tabs button[aria-current=page] .la-tab-icon {
        background:var(--la-tint);color:var(--la-accent);
      }
      .la-tabs button[aria-current=page] .la-tab-icon svg {stroke-width:2.5}
      .la-tabs button[aria-current=page] .la-tab-label {font-weight:800}
      .la-app .la-tabs button:focus-visible,
      .la-app .la-brand button:focus-visible {
        outline:2px solid var(--lumora-cyan,#1094c0);outline-offset:-2px;
      }
      @media(hover:hover) {
        .la-brand button:hover,.la-tabs button:not([aria-current]):hover {
          background:var(--la-bg);color:var(--la-ink);
        }
      }
      @media(max-height:540px) {
        .la-app .la-brand {min-height:46px;padding-block:1px}
        .la-app .la-wordmark {display:none}
        .la-app .la-tabs button {min-height:44px;display:flex;justify-content:center;gap:4px}
        .la-app .la-tab-icon {width:30px;height:26px}
      }
    `}),a.jsxs("header",{className:"la-brand",children:[a.jsxs("h1",{children:[a.jsx("span",{className:"la-section-icon","aria-hidden":"true",children:a.jsx(L,{size:22})}),a.jsxs("span",{className:"la-heading-copy",children:[a.jsx("span",{className:"sr-only",children:"Lumora "}),a.jsx("span",{className:"la-section-name",children:S})]})]}),n==="calendar"&&a.jsx("div",{className:"la-calendar-actions",ref:i}),a.jsx("button",{type:"button",className:"la-signout",disabled:_,"aria-label":"تسجيل الخروج",title:"تسجيل الخروج",onClick:()=>{window.confirm("تسجيل الخروج من إدارة Lumora؟")&&O()},children:a.jsx("svg",{className:"la-exit-icon",viewBox:"0 0 24 24",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:a.jsx("path",{d:"M10 4H5v16h5M10 12h11m-4-4 4 4-4 4"})})})]}),a.jsxs("div",{className:"la-page",children:[n==="calendar"&&a.jsx(nL,{actionHost:s,embedded:!0,leaveGuard:o,onHome:u,schedulePosition:l}),n==="finance"&&a.jsx(iL,{embedded:!0,leaveGuard:o,onHome:u}),n==="gallery"&&a.jsx(uL,{gallery:e,embedded:!0,leaveGuard:o,onHome:u})]},b.uid+n),a.jsx("nav",{"aria-label":"أقسام الإدارة",className:"la-tabs",children:[[xv,"calendar","المواعيد"],[_v,"finance","الحسابات"],[bv,"gallery","الصور"]].map(([v,x,C])=>a.jsxs("button",{type:"button","aria-current":n===x?"page":void 0,onClick:()=>d(x),children:[a.jsx("span",{className:"la-tab-icon","aria-hidden":"true",children:a.jsx(v,{size:21})}),a.jsx("span",{className:"la-tab-label",children:C})]},x))})]})}function yL(t){return a.jsx(dL,{children:a.jsx(gL,{...t})})}const vL="/assets/before1-9df4dbe3.jpg",wL="/assets/after1-db837d4f.jpg",xL="/assets/before2-8edafd0a.jpg",bL="/assets/after2-d933f9fb.jpg",_L="/assets/before3-7f549e50.jpg",EL="/assets/after3-87bb129a.jpg",SL="/assets/before4-978c4ff4.jpg",TL="/assets/after4-5ed2a1b5.jpg",IL="/assets/before5-11742a12.jpg",kL="/assets/after5-48d7bd8b.jpg",CL="/assets/before6-4d4558a0.jpg",NL="/assets/after6-5d449552.jpg",AL="/assets/before7-56007332.jpg",PL="/assets/after7-da37ae48.jpg",jL="/assets/before8-a0f9a9a1.jpg",RL="/assets/after8-bdf1dbea.jpg",ML="/assets/before9-74df05f4.jpg",LL="/assets/after9-4eeee850.jpg",DL="/assets/before10-f23d751e.jpg",OL="/assets/after10-016a20a5.jpg";function VL(){const[t,e]=R.useState(!1),n=i=>{const o=document.getElementById(i);o&&o.scrollIntoView({behavior:"smooth",block:"start"})};R.useEffect(()=>{const i=()=>{const o=document.getElementById("site-header"),l=(o==null?void 0:o.offsetHeight)||64;document.documentElement.style.setProperty("--app-topbar-h",`${l}px`)};return i(),window.addEventListener("resize",i),()=>{window.removeEventListener("resize",i)}},[]);const s=KR([{before:vL,after:wL},{before:xL,after:bL},{before:_L,after:EL},{before:SL,after:TL},{before:IL,after:kL},{before:CL,after:NL},{before:AL,after:PL},{before:jL,after:RL},{before:ML,after:LL},{before:DL,after:OL}]);return t?a.jsx(yL,{gallery:s,onExit:()=>e(!1)}):a.jsxs("div",{className:"relative min-h-screen overflow-x-hidden bg-[#f7f9f5] font-sans",children:[a.jsx("div",{id:"site-header",className:"relative z-50",children:a.jsx(yI,{scrollToSection:n})}),a.jsxs("main",{children:[a.jsx(PR,{}),a.jsxs("section",{id:"beforeafter",className:`
            relative
            scroll-mt-20
            overflow-hidden
            border-b
            border-slate-200/70
            bg-[#fbfcf9]
          `,children:[a.jsx("div",{"aria-hidden":"true",className:`
              pointer-events-none
              absolute
              inset-x-0
              top-0
              h-px
              bg-gradient-to-r
              from-transparent
              via-[rgba(16,148,192,0.28)]
              to-transparent
            `}),a.jsx("div",{className:"relative z-10",children:a.jsx(LM,{sofaPairs:s.pairs})})]}),a.jsx("section",{id:"services",className:`
            relative
            scroll-mt-20
            bg-white
            px-4
            py-12
            sm:px-6
            sm:py-16
            lg:py-20
          `,children:a.jsx("div",{className:"mx-auto max-w-7xl",children:a.jsx(WR,{})})}),a.jsx("section",{id:"faq",className:`
            relative
            scroll-mt-20
            border-t
            border-slate-200/70
            bg-[#f5f7f2]
            px-4
            py-12
            sm:px-6
            sm:py-16
            lg:py-20
          `,children:a.jsx("div",{className:"mx-auto max-w-6xl",children:a.jsx(UM,{})})})]}),a.jsx("button",{type:"button",onClick:()=>e(!0),"aria-label":"لوحة الأدمن",className:`
          fixed
          bottom-3
          right-3
          z-[9999]
          select-none
          text-[15px]
          font-semibold
          tracking-wide
          text-slate-500
          opacity-0
          transition-opacity
          duration-500
          hover:opacity-30
        `,style:{fontFamily:"'Cinzel', serif",textShadow:"0 0 6px rgba(255, 255, 255, 0.8)"},children:"Lumora ✦"})]})}_f.createRoot(document.getElementById("root")).render(a.jsx(hI,{children:a.jsx(VL,{})}));
