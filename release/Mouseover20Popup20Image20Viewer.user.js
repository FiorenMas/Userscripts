// ==UserScript==
// @name        Mouseover Popup Image Viewer
// @namespace   https://github.com/tophf
//
// @match       *://*/*
// @run-at      document-start
//
// @grant       GM_addElement
// @grant       GM_addStyle
// @grant       GM_download
// @grant       GM_getValue
// @grant       GM_getValues
// @grant       GM_openInTab
// @grant       GM_registerMenuCommand
// @grant       GM_unregisterMenuCommand
// @grant       GM_setClipboard
// @grant       GM_setValue
// @grant       GM_xmlhttpRequest
//
// @grant       GM.getValue
// @grant       GM.openInTab
// @grant       GM.registerMenuCommand
// @grant       GM.unregisterMenuCommand
// @grant       GM.setClipboard
// @grant       GM.setValue
// @grant       GM.xmlHttpRequest
//
// @version     1.4.23
// @author      tophf and others
//
// @original-version 2017.9.29
// @original-author  kuehlschrank
//
// @connect     *
// CSP check:
// @connect     self
// rule installer in config dialog:
// @connect     github.com
// big/trusted hostings for the built-in rules with "q":
// @connect     deviantart.com
// @connect     facebook.com
// @connect     fbcdn.com
// @connect     flickr.com
// @connect     gfycat.com
// @connect     googleusercontent.com
// @connect     gyazo.com
// @connect     imgur.com
// @connect     instagr.am
// @connect     instagram.com
// @connect     prnt.sc
// @connect     prntscr.com
// @connect     user-images.githubusercontent.com
//
// @supportURL  https://github.com/tophf/mpiv/issues
// @icon        https://raw.githubusercontent.com/tophf/mpiv/master/icon.png
// @downloadURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/Mouseover20Popup20Image20Viewer.user.js
// @updateURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/Mouseover20Popup20Image20Viewer.meta.js
// ==/UserScript==
"use strict";var hostname=location.hostname,dotDomain="."+hostname,isFF=CSS.supports("-moz-appearance","none"),RX_HAS_CODE=/(^|[^-\w])return[\W\s]/,RX_EVAL_BLOCKED=/'Trusted(Script| Type)'|unsafe-eval/,RX_MEDIA_URL=/^(?!data:)[^?#]+?\.(avif|bmp|jpe?g?|gif|mp4|png|svgz?|web[mp])($|[?#])/i,TT=window.trustedTypes,setNOP=e=>NOP=e,{isArray}=Array,clamp=(e,t,o)=>e<t?t:e>o?o:e,compareNumbers=(e,t)=>e-t,describeKey=e=>eventModifiers(e)+(e.key&&e.key.length>1?e.key:e.code),dropEvent=e=>(e.preventDefault(),e.stopPropagation()),ensureArray=e=>isArray(e)?e:[e],eventModifiers=e=>(e.altKey?"!":"")+(e.ctrlKey?"^":"")+(e.metaKey?"#":"")+(e.shiftKey?"+":""),extractFileExt=e=>(e=RX_MEDIA_URL.exec(e))&&e[1],flattenHtml=e=>e.trim().replace(/\n\s*/g,""),getUiColor=(e,t=cfg[`ui${e}Opacity`])=>(e.startsWith("#")?e:cfg[`ui${e}Color`])+(256+Math.round(t/100*255)).toString(16).slice(1),isFunction=e=>typeof e=="function",isVideo=e=>e&&e.tagName==="VIDEO",isVideoUrl=e=>e.startsWith("data:video")||isVideoUrlExt(e),isVideoUrlExt=e=>/^(webm|mp4)$/i.test(extractFileExt(e)),now=performance.now.bind(performance),pick=(e,t,o)=>{if(e&&t)for(const i of t.split("."))if(e)e=e[i];else break;return o&&e!==void 0?o(e):e},sumProps=(...e)=>{let t=0;for(const o of e)t+=parseFloat(o)||0;return t},tryCatch=(e,...t)=>{try{return e(...t)}catch{}},tryJSON=e=>tryCatch(JSON.parse,e),NOP=/\.(facebook|instagram|chrome|google)\.com$/.test(dotDomain)&&(()=>{}),trustedHTML,trustedScript;function decodeHtmlEntities(e){return e.replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&")}function decodeUrl(e){if(!e||typeof e!="string")return e;const t=e.indexOf("%"),o=e.indexOf(":");return t>=0&&(t<o||o<0)?decodeURIComponent(e):e}function deepEqual(e,t){if(!e||!t||typeof e!="object"||typeof e!=typeof t)return e===t;if(isArray(e))return isArray(t)&&e.length===t.length&&e.every((i,n)=>deepEqual(i,t[n]));const o=Object.keys(e);return o.length===Object.keys(t).length&&o.every(i=>deepEqual(e[i],t[i]))}function forceLayout(e){e.clientHeight}function formatError(e,t){const o=isArray(e),i=o?e[0]:e.message,{url:n,imageUrl:r}=ai;e=i?e:e.readyState&&"Request failed."||e.type==="error"&&`File can't be displayed.${$('div[bgactive*="flashblock"]',doc)?" Check Flashblock settings.":""}`||e;let a;const l=[a="%c%s%c","font-weight:bold",o?i:e,"font-weight:normal",(a+=`
Node: %o`,ai.node),(a+=`
Rule: %o`,t),n&&(a+=`
URL: %s`,n),r&&r!==n&&(a+=`
File: %s`,r),...o?(a+=e[1],e.slice(2)):[],e.stack].filter(Boolean);return l[0]=a,l.message=i||e,l}function getReactChildren(e,t){isFF&&(e=e.wrappedJSObject||e);for(const o of Object.keys(e))if(typeof o=="string"&&o.startsWith("__reactProps"))return(e=e[o].children)&&(t?pick(e,t):e)}function newFunction(...e){try{return NOP||(trustedScript?window.eval(trustedScript(`(function anonymous(${e.slice(0,-1).join(",")}){${e.slice(-1)[0]}})`)):new Function(...e))}catch(t){if(!RX_EVAL_BLOCKED.test(t.message))throw t;return NOP=()=>{},NOP}}function rel2abs(e,t=location.href){try{return/^(data:|blob:|[-\w]+:\/\/)/.test(e)?e:new URL(e,t).href}catch{return e}}function stringify(...e){const t=Array.prototype,{toJSON:o}=t;o&&(t.toJSON=null);const i=JSON.stringify(...e);return o&&(t.toJSON=o),i}function tabFixUrl(){const{tabfix:e=/\.(dumpoir|greatfon|picuki)\.com$/.test(dotDomain)}=ai.rule;return e&&ai.popup.tagName==="IMG"&&!ai.xhr&&flattenHtml(`data:text/html;charset=utf8,
    <style>
      body {
        margin: 0;
        padding: 0;
        background: #222;
      }
      .fit {
        overflow: hidden
      }
      .fit > img {
        max-width: 100vw;
        max-height: 100vh;
      }
      body > img {
        margin: auto;
        position: absolute;
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
      }
    </style>
    <body class=fit>
      <img onclick="document.body.classList.toggle('fit')" src="${ai.popup.src}">
    </body>
  `).replace(/\x20?([:>])\x20/g,"$1").replace(/#/g,"%23")}if(TT){const e="createPolicy",t=TT[e];TT[e]=function o(i,n){let r;const a=t.call(TT,i,n);return(trustedHTML||n[r="createHTML"]&&(trustedHTML=a[r].bind(a)))&&(trustedScript||n[r="createScript"]&&(trustedScript=a[r].bind(a)))&&TT[e]===o&&delete TT[e],a}}var doc=document,$=(e,t=doc)=>t.querySelector(e)||!1,$$=(e,t=doc)=>t.querySelectorAll(e),$css=(e,t)=>Object.entries(t).forEach(([o,i])=>e.style.setProperty(o,i,"important")),$dataset=({dataset:e},t,o)=>o==null?delete e[t]:e[t]=o,$many=(e,t)=>{for(const o of ensureArray(e)){const i=o&&$(o,t);if(i)return i}},$new=(e,t,o)=>{typeof e!="string"&&(o=t,t=e,e=""),!o&&t!=null&&{}.toString.call(t)!=="[object Object]"&&(o=t,t=null);const i=e==="fragment",[,n,r,a]=e.match(/^(\w*)(?:#([^.]+))?(?:\.(.+))?$/),l=i?doc.createDocumentFragment():doc.createElement(n||"div");if(r&&(l.id=r),a&&(l.className=a.replace(/\./g," ")),t)for(const[s,c]of Object.entries(t))s.startsWith("data-")?c!=null&&l.setAttribute(s,c):l[s]=c;return o!=null&&(isArray(o)?l.append(...o.filter(Boolean)):o instanceof Node?l.appendChild(o):l.textContent=o),l},$parseHtml=e=>new DOMParser().parseFromString(e,"text/html"),$prop=(e,t,o=doc)=>(o=$(e,o))&&o[t]||"",$propUp=(e,t)=>(e=e.closest(`[${t}]`))&&(t.startsWith("data-")?e.getAttribute(t):e[t])||"",$remove=e=>e&&e.remove(),getViewSize="mpiv-getViewSize",instaEmbed="mpiv-instaEmbed",viewSize="mpiv-viewSize",{info=GM_info,getValue=GM_getValue,setValue=GM_setValue,openInTab=typeof GM_openInTab=="function"&&GM_openInTab,setClipboard=typeof GM_setClipboard=="function"&&GM_setClipboard,xmlHttpRequest=typeof GM_xmlhttpRequest=="function"&&GM_xmlhttpRequest,registerMenuCommand=typeof GM_registerMenuCommand=="function"&&GM_registerMenuCommand,unregisterMenuCommand=typeof GM_unregisterMenuCommand=="function"&&GM_unregisterMenuCommand}=typeof GM<"u"&&GM.info?GM:{__proto__:null};function create({data:e,save:t}){if(typeof e=="string"&&(e=tryJSON(e)),(typeof e!="object"||!e)&&(e={}),e.fit=["all","large","no",""].includes(e.fit)?e.fit:!(e.scales||0).length||`${e.scales}`==`${DEFAULTS.scales}`?"large":"",e.version!==DEFAULTS.version){typeof e.hosts=="string"&&(e.hosts=e.hosts.split(`
`).map(o=>tryJSON(o)||o).filter(Boolean)),(e.close===!0||e.close===!1)&&(e.zoomOut=e.close?"auto":"stay");for(const o in DEFAULTS)typeof e[o]!=typeof DEFAULTS[o]&&(e[o]=DEFAULTS[o]);e.version===3&&e.scales[0]===0&&(e.scales[0]="0!");for(const o in e)o in DEFAULTS||delete e[o];e.version=DEFAULTS.version,t&&setValue("cfg",e)}return Object.keys(cfg||{}).some(o=>/^ui|^(css|globalStatus)$/.test(o)&&cfg[o]!==e[o])&&setGlobalStyle(""),isArray(e.scales)||(e.scales=[]),e.scales=[...new Set(e.scales)].sort((o,i)=>parseFloat(o)-parseFloat(i)),Object.assign({},DEFAULTS,e)}async function load(e){return e.data=await getValue("cfg"),create(e)}function getCss({css:e}){return e.includes("{")?e:`#mpiv--popup {${e}}`}var DEFAULTS={__proto__:null,center:!1,css:"",delay:500,fit:"",globalStatus:!1,hosts:[{name:"No popup for YouTube thumbnails",d:"www.youtube.com",e:"ytd-rich-item-renderer *, ytd-thumbnail *",s:""},{name:"No popup for SVG/PNG icons",d:"",e:"img[src*='icon']",r:"//[^/]+/.*\\bicons?\\b.*\\.(?:png|svg)",s:""}],imgtab:!1,keepOnBlur:!1,keepVids:!1,mute:!1,night:!1,preload:!1,scale:1.05,scales:["0!",.125,.25,.5,.75,1,1.5,2,2.5,3,4,5,8,16],start:"auto",startAlt:"context",startAltShown:!1,uiBackgroundColor:"#ffffff",uiBackgroundOpacity:100,uiBorderColor:"#000000",uiBorderOpacity:100,uiBorder:0,uiFadein:!0,uiFadeinGallery:!0,uiInfo:!0,uiInfoCaption:!0,uiInfoHide:3,uiInfoOnce:!0,uiShadowColor:"#000000",uiShadowOpacity:80,uiShadow:20,uiShadowOnLoad:!0,uiPadding:0,uiMargin:0,version:6,videoCtrl:!0,waitLoad:!1,xhr:!0,zoom:"context",zoomOut:"auto",zoomStep:133},globalStyle="",popupStyleBase="",NOAA_ATTR="data-no-aa",STATUS_ATTR="mpiv-status",setGlobalStyle=e=>globalStyle=e,styles={__proto__:null};function createGlobalStyle(){globalStyle=(String.raw`
#mpiv-bar {
  position: fixed;
  z-index: 2147483647;
  top: 0;
  left: 0;
  right: 0;
  text-align: center;
  font-family: sans-serif;
  font-size: 15px;
  font-weight: bold;
  background: #0005;
  color: white;
  padding: 4px 10px;
  text-shadow: .5px .5px 2px #000;
  transition: opacity 1s ease .25s;
  opacity: 0;
}
#mpiv-bar[data-force] {
  transition: none;
}
#mpiv-bar.mpiv-show {
  opacity: 1;
}
#mpiv-bar[data-zoom][data-prefix]::before {
  content: "[" attr(data-prefix) "] ";
  color: gold;
}
#mpiv-bar[data-zoom]:not(:empty)::after {
  content: " (" attr(data-zoom) ")";
  opacity: .8;
}
#mpiv-bar[data-zoom]:empty::after {
  content: attr(data-zoom);
}
#mpiv-popup.mpiv-show {
  display: inline;
}
#mpiv-popup {
  display: none;
  cursor: none;
  box-shadow: none;
${cfg.uiFadein?String.raw`
  animation: .2s mpiv-fadein both;
  transition: box-shadow .25s, background-color .25s;
  `:""}
${popupStyleBase=`
  border: none;
  box-sizing: border-box;
  background-size: cover;
  position: fixed;
  z-index: 2147483647;
  padding: 0;
  margin: 0;
  top: 0;
  left: 0;
  width: auto;
  height: auto;
  transform-origin: center;
  max-width: none;
  max-height: none;
`}
}
#mpiv-popup.mpiv-show {
  ${cfg.uiBorder?`border: ${cfg.uiBorder}px solid ${getUiColor("Border")};`:""}
  ${cfg.uiPadding?`padding: ${cfg.uiPadding}px;`:""}
  ${cfg.uiMargin?`margin: ${cfg.uiMargin}px;`:""}
}
#mpiv-popup.mpiv-show${cfg.uiShadowOnLoad?"[loaded]":""} {
  background-color: ${getUiColor("Background")};
  ${cfg.uiShadow?`box-shadow: 2px 4px ${cfg.uiShadow}px 4px ${getUiColor("Shadow")};`:""}
}
#mpiv-popup[data-gallery-flip] {
  animation: none;
  transition: none;
}
#mpiv-popup[${NOAA_ATTR}],
#mpiv-popup.mpiv-zoom-max {
  image-rendering: pixelated;
}
#mpiv-popup.mpiv-night:not(#\\0) {
  box-shadow: 0 0 0 ${Math.max(screen.width,screen.height)}px #000;
}
body:has(#mpiv-popup.mpiv-night)::-webkit-scrollbar {
  background: #000;
}
#mpiv-setup {
}
@keyframes mpiv-fadein {
  from {
    opacity: 0;
    border-color: transparent;
  }
  to {
    opacity: 1;
  }
}
`+(cfg.globalStatus?String.raw`
:root.mpiv-loading:not(.mpiv-preloading) *:hover {
  cursor: progress !important;
}
:root.mpiv-edge #mpiv-popup {
  cursor: default;
}
:root.mpiv-error *:hover {
  cursor: not-allowed !important;
}
:root.mpiv-ready *:hover,
:root.mpiv-large *:hover {
  cursor: zoom-in !important;
}
:root.mpiv-shift *:hover {
  cursor: default !important;
}
`:String.raw`
[mpiv-status~="loading"]:not([mpiv-status~="preloading"]):hover {
  cursor: progress;
}
[mpiv-status~="edge"]:hover {
  cursor: default;
}
[mpiv-status~="error"]:hover {
  cursor: not-allowed;
}
[mpiv-status~="ready"]:hover,
[mpiv-status~="large"]:hover {
  cursor: zoom-in;
}
[mpiv-status~="shift"]:hover {
  cursor: default;
}
`)).replace(/mpiv-status/g,STATUS_ATTR),popupStyleBase=popupStyleBase.replace(/;/g,"!important;")}function updateStyle(e,t){const o=styles[e]||t&&(styles[e]=typeof GM_addStyle=="function"?GM_addStyle(t):doc.head.appendChild($new("style",t)));if(o)return o.textContent!==t&&(o.textContent=t),o}function updateStyles(){globalStyle||createGlobalStyle(),updateStyle("global",globalStyle+getCss(cfg)),updateStyle("rule",ai.rule.css||"")}var ZOOM_MAX=16;function aspectRatio(e,t){for(let o=e/t,i,n=0;;){if(n++,i=Math.round(e*n/t),i>10&&n>10||i>100||n>100)return o.toFixed(2);if(Math.abs(i/n-o)<.01)return`${i}:${n}`}}function frameSize(e,t){if(!e)return;const o=e.getBoundingClientRect(),i=Math.min(o.right,t.innerWidth)-Math.max(o.left,0),n=Math.min(o.bottom,t.innerHeight)-Math.max(o.top,0),r=o.left<0?-o.left:0,a=o.top<0?-o.top:0;return[i,n,r,a]}function generateScales(e){let[t,o]=e<1?[e,1]:[1,e];const i=cfg.zoomStep/100,n=[t];if(e!==1){const r=o/t,a=Math.log(r)/Math.log(i)|0,l=a&&Math.pow(r,1/a);for(let s=a;--s>0;)n.push(t*=l);n.push(t=o)}for(;(t*=i)<=ZOOM_MAX;)n.push(t);return n}function measurePopup(){let{popup:e,nwidth:t,nheight:o}=ai;if(e.setAttribute("style","display:inline !important;"+popupStyleBase),e.clientWidth>t){const v=clamp(e.clientWidth,t,innerWidth/2)|0;o=ai.nheight=v/t*o|0,t=ai.nwidth=v,e.style.cssText=`width: ${t}px !important; height: ${o}px !important;`}else e.style.cssText="";e.classList.add("mpiv-show");const i=getComputedStyle(e),n=sumProps(i.outlineOffset,i.outlineWidth)*2,r=sumProps(i.paddingLeft,i.paddingRight,i.borderLeftWidth,i.borderRightWidth),a=sumProps(i.paddingTop,i.paddingBottom,i.borderTopWidth,i.borderBottomWidth),l=n+sumProps(i.marginLeft,i.marginRight),s=n+sumProps(i.marginTop,i.marginBottom);ai.extras={inw:r,inh:a,outw:l,outh:s,o:n/2,w:r+l,h:a+s};const c=Math.min((ai.view.w-ai.extras.w)/ai.nwidth,(ai.view.h-ai.extras.h)/ai.nheight)||1,u=!cfg.fit&&cfg.scales.length;let d=Math.min(1,c),f=cfg.fit==="all"&&c||cfg.fit==="no"&&1||d;if(u){const v=[];for(const b of cfg.scales){const x=parseFloat(b)||c;v.push(x),u&&typeof b=="string"&&(b.includes("!")&&(d=x),b.includes("*")&&(f=x))}ai.scales=v.sort(compareNumbers).filter(scaleBiggerThan,d)}else ai.scales=generateScales(c);ai.scale=cfg.zoom==="auto"?f:Math.min(1,c),ai.scaleFit=c,ai.scaleZoom=f}function rect(){const{node:e,rule:t}=ai;let o=t.rect&&e.closest(t.rect);if(o)return o.getBoundingClientRect();const i=(o=e).firstElementChild?document.elementsFromPoint(ai.cx,ai.cy):[];let n=0,r,a=0;do{const l=o.getBoundingClientRect(),s=l.width*l.height;s>n&&(n=s,r=l)}while((o=i[a++])&&e.contains(o));return r}function scaleBiggerThan(e,t,o){return e>=this&&(!t||Math.abs(e-o[t-1])>.01)}function scaleIndex(e){const t=ai.scales.indexOf(ai.scale);if(t>=0)return t+e;for(let o=ai.scales.length,i=e>0?0:o-1;i>=0&&i<o;i+=e)if(Math.sign(ai.scales[i]-ai.scale)===e)return i;return-1}function scaleForFirstZoom(e){const t=ai.scaleZoom;return e||t!==ai.scale?t:ai.scales.find(o=>o>t)}function updateViewSize(){const e=doc.compatMode==="BackCompat"?doc.body:doc.documentElement;if(ai.view={w:e.clientWidth,h:e.clientHeight,x:0,y:0},window===top)return;const[t,o]=frameSize(frameElement,parent)||[];t&&o?ai.view={w:t,h:o,x:0,y:0}:(addEventListener("message",onMessageChild,!0),parent.postMessage(getViewSize,"*"))}function set(e,t,o){let i=ai.bar;if(typeof e!="string"){$remove(i),ai.bar=null;return}const n=!i&&0;i||(i=ai.bar=$new("div",{id:"mpiv-bar",className:"mpiv-"+t})),ai.barText=e,updateStyles(),updateDetails(),setText(cfg.uiInfoCaption||t==="error"||t==="xhr"?e:""),$dataset(i,"prefix",o),setTimeout(show,0,n),i.parentNode||(doc.body.appendChild(i),forceLayout(i))}function setText(e){/<([a-z][-a-z]*)[^<>]*>[^<>]*<\/\1\s*>/i.test(e)?ai.bar.innerHTML=trustedHTML?trustedHTML(e):e:ai.bar.textContent=e}function show(e){const t=ai.bar;!e&&(!cfg.uiInfo||e!==0&&cfg.uiInfoOnce)||ai.barShown||(clearTimeout(ai.timerBar),t.classList.add("mpiv-show"),$dataset(t,"force",e===2?"":null),ai.timerBar=!e&&setTimeout(hide,cfg.uiInfoHide*1e3),ai.barShown=!0)}function hide(e){const t=ai.bar;!t||!e&&(!cfg.uiInfo||t.dataset.force)||!ai.barShown||($dataset(t,"force",e===2?"":null),t.classList.remove("mpiv-show"),ai.barShown=!1)}function updateName(){const{gItems:e,gIndex:t,gNum:o}=ai;if(e){const i=e[t],n=!e.some(a=>a.desc),r=[e.title&&(!t||n)&&!`${i.desc||""}`.includes(e.title)&&e.title||"",i.desc].filter(Boolean).join(" - ");set(r.trim()||" ","gallery",o>1?`${t+1}/${o}`:null)}else"caption"in ai?set(ai.caption,"caption"):ai.tooltip?set(ai.tooltip.text,"tooltip"):set(" ","info")}function updateDetails(){if(!ai.bar)return;const e=ai.rotate,t=ai.nwidth&&`${Math.round(ai.scale*100)}%${ai.flipX||ai.flipY?`, ${ai.flipX?"\u21C6":""}${ai.flipY?"\u21C5":""}`:""}${e?", "+(e>180?e-360:e)+"\xB0":""}, ${ai.nwidth} x ${ai.nheight} px, ${Math.round(100*(ai.nwidth*ai.nheight/1e6))/100} MP, ${aspectRatio(ai.nwidth,ai.nheight)}`.replace(/\x20/g,"\xA0");(ai.bar.dataset.zoom!==t||!ai.nwidth)&&($dataset(ai.bar,"zoom",t||null),show())}var busy,csp=null,nonce,init=function(){busy=new Promise(e=>{const t=new XMLHttpRequest;t.open("GET",location),t.timeout=Math.max(2e3,(performance.timing.responseEnd-performance.timeOrigin)*2),t.onreadystatechange=()=>{t.readyState>=t.HEADERS_RECEIVED&&(csp=_parse([t.getResponseHeader("content-security-policy"),$prop('meta[http-equiv="Content-Security-Policy"]',"content")].filter(Boolean).join(",")),init=busy=t.onreadystatechange=null,t.abort(),e())},t.send()})},setNonce=e=>nonce=e;async function check(e,t){t&&init&&init(),busy&&await busy;const o=isVideoUrl(e);let i;if(csp){const n=csp[o?"media":"img"]||csp.default;n.some(_srcMatches,e)||(i=[i,"blob","data"].find(r=>n.includes(`${r}:`)))}return[i||ai.xhr,o]}function _parse(e){if(!e)return;const t={},o=/(?:^|[;,])\s*(?:(default|img|media|script)-src|require-(trusted)-types-for) ([^;,]+)/g;for(let i;i=o.exec(e);)t[i[1]||i[2]]=i[3].trim().split(/\s+/);(t.script||[]).find(i=>/^'nonce-(.+)'$/.test(i))&&(nonce=RegExp.$1),(t.trusted||[]).includes("'script'")&&setNOP(()=>{});for(const i of new Set([t.img||t.default,t.media||t.default]))i.forEach((n,r)=>{n!=="*"&&n.includes("*")&&(i[r]=new RegExp((/^\w+:/.test(n)?"^":"^\\w+://")+n.replace(/[.+?^$|()[\]{}]/g,"\\$&").replace(/(\\\.)?(\*)(\\\.)?/g,(a,l,s,c)=>`${l?"\\.?":""}[^:/]*${c?"\\.?":""}`).replace(/[^/]$/,"$&/")))});return t}function _srcMatches(e){return e instanceof RegExp?e.test(this):e==="*"||e&&this.startsWith(e)&&(e.endsWith("/")||this[e.length]==="/")||e==="'self'"&&this.startsWith(location.origin+"/")}var inEmbed=!1,embedHovered=!1,links='a[href*="/p/"], a[href*="/tv/"], a[href*="/reel/"], a[href*="/reels/"]',askParent=e=>parent.postMessage(instaEmbed+stringify(e),"*"),S9E="s9e.github.io";function embedUrl(e,t){let o;if(!t)try{t=new URL(e)}catch{return""}return/^https?:$/.test(t.protocol)?(t.hostname===S9E&&/^\/iframe\/(?:\d+\/)?instagram(?:\.min)?\.html$/.test(t.pathname)?o=t.hash.slice(1).split("#")[0]:/(^|\.)instagram\.com$/.test(t.hostname)&&(o=(t.pathname.match(/^\/(?:p|tv|reels?)\/([\w-]+)\/embed(?:\/|$)/)||[])[1]),o&&/^[\w-]+$/.test(o)?`https://www.instagram.com/p/${o}/embed/captioned/`:""):""}function initEmbed(){if(!(hostname===S9E||!embedUrl("",location))){inEmbed=!0;for(const e of["mousemove","mouseout","mousedown"])addEventListener(e,relayEmbedEvent,{capture:!0,passive:!0})}}function relayEmbedEvent(e){const t=e.target.closest&&e.target.closest(".EmbeddedMedia, .EmbedFrame");if(e.type==="mouseout"&&t&&t.contains(e.relatedTarget))return!0;const o=!!t&&e.type!=="mouseout";return(o||embedHovered)&&askParent({action:o?e.type:"mouseout",clientX:e.clientX,clientY:e.clientY,width:innerWidth,height:innerHeight,shiftKey:e.shiftKey,ctrlKey:e.ctrlKey,button:e.button}),embedHovered=o,!0}function onEmbedMessage(e,t){const o=[...$$("iframe")].find(s=>s.contentWindow===e.source),i=o&&embedUrl(o.src);if(!i||new URL(o.src).origin!==e.origin)return;const n=o.getBoundingClientRect(),r=n.left+clamp(t.clientX/t.width,0,1)*n.width,a=n.top+clamp(t.clientY/t.height,0,1)*n.height;if(window!==top&&hostname===S9E&&embedUrl("",location)===i){askParent(Object.assign(t,{clientX:r,clientY:a,width:innerWidth,height:innerHeight}));return}const{action:l}=t;t.target=o,t.clientX=r,t.clientY=a,l==="mouseover"?(setCtrl(t.ctrlKey),onMouseOver(t)):l==="mousemove"?ai.node===o&&onMouseMove(t):(hoverNode===o&&onMouseOutThrottled.call(o),ai.node===o&&!t.shiftKey&&(l==="mousedown"||!ai.zoomed&&canClose())&&deactivate())}function embedSource(e,t,o,i){const n=i&&i._postUrl||o&&o.src||"",r=(embedUrl(n).match(/\/p\/([\w-]+)/)||[])[1],a=mediaData(e,t,r),l=videoSource(a);if(l)return l;const s=$many([".EmbeddedMedia video",".EmbedFrame video"],t),c=s&&source(s)||$prop('meta[property="og:video:secure_url"]',"content",t)||$prop('meta[property="og:video"]',"content",t);if(/^https?:\/\//i.test(c||""))return c;if(s||isVideoData(a))throw"Instagram did not provide a playable video for this post.";const u=$(".EmbeddedMediaImage",t);return u&&source(u)||a&&a.display_url||void 0}function preview(e,t,o){o.follow=!1,o.q=null,o._postUrl=null,o._img=null;let i=t.matches("img, video")&&t;const n=t.closest(links);if(!i&&n&&(i=$many(["video","img"],n)),!i&&t.tagName==="DIV"){const a=t.getBoundingClientRect(),l=(a.left+a.right)/2,s=(a.top+a.bottom)/2;for(let c=t,u=0;c&&u<4&&(i=[...$$("video",c),...$$("img",c)].find(d=>{const f=d.getBoundingClientRect();return f.width>0&&f.height>0&&l>=f.left&&l<f.right&&s>=f.top&&s<f.bottom}),!(i||c.matches('article, main, [role="dialog"]')));c=c.parentElement,u++);}o._img=i;const r=i&&source(i);if(isVideo(i)&&!r||n&&/\/reels?\//.test(n.pathname||n.href)){const a=t.closest("article"),l=n||a&&$(links,a),s=(l?l.href:location.href).match(/\/(?:p|tv|reels?)\/([\w-]+)/);if(s)return o.q=embedSource,o._postUrl=`https://www.instagram.com/p/${s[1]}/embed/captioned/`}return r||(n?(o.follow=!0,n.href):!1)}function source(e){const t=i=>/^https?:\/\//i.test(i||"");if(isVideo(e))return[e.currentSrc,e.src,...Array.from($$("source",e),i=>i.src)].find(i=>t(i)&&isVideoUrlExt(i));const o=(e.srcset||"").split(",").map(i=>{const[n,r]=i.trim().split(/\s+/);return{url:n,size:parseFloat(r)||1}}).filter(i=>t(i.url));return o.sort((i,n)=>n.size-i.size),o.length?o[0].url:[e.currentSrc,e.src].find(t)}function best(e){return(isArray(e)?e:[]).filter(t=>t&&/^https?:\/\//i.test(t.url)).reduce((t,o)=>!t||o.width*o.height>t.width*t.height?o:t,null)}var isVideoData=e=>e&&(e.is_video||e.media_type===2||e.__typename==="GraphVideo"||e.__typename==="XDTGraphVideo"),videoSource=e=>e&&(/^https?:\/\//i.test(e.video_url||"")&&e.video_url||(best(e.video_versions)||{}).url);function mediaData(e,t,o){if(!o)return;const i=[tryJSON(e),...Array.from($$('script[type="application/json"]',t),a=>tryJSON(a.textContent))],n=/"contextJSON"\s*:\s*("(?:\\.|[^"\\])*")/g;for(let a;a=n.exec(e||"");)i.push(tryJSON(tryJSON(a[1])));const r=i.filter(Boolean);for(let a=0;a<r.length&&a<1e4;a++){const l=r[a];if(!(!l||typeof l!="object")){if((l.shortcode===o||l.code===o)&&(l.display_url||l.video_url||l.video_versions||l.image_versions2||l.carousel_media||l.edge_sidecar_to_children))return l;for(const s of Object.values(l))s&&typeof s=="object"&&r.push(s)}}}function gallery(e,t,o,i){const n=mediaData(e,t,i[2]),a=(n&&(n.carousel_media||pick(n,"edge_sidecar_to_children.edges",l=>l.map(s=>s.node))||[n])||[]).filter(Boolean).map(l=>({url:videoSource(l)||!isVideoData(l)&&(l.display_url||(best(pick(l,"image_versions2.candidates"))||{}).url),desc:pick(l,"caption.text")||pick(l,"edge_media_to_caption.edges.0.node.text")||""})).filter(l=>/^https?:\/\//i.test(l.url||""));if(a.title=pick(n,"caption.text")||pick(n,"edge_media_to_caption.edges.0.node.text")||$prop('meta[property="og:description"]',"content",t)||"",!a.length){if(isVideoData(n))throw"Instagram did not provide a playable video for this post.";const l=$many(['meta[property="og:video:secure_url"]','meta[property="og:video"]','meta[property="og:image"]'],t),s=l&&l.content;/^https?:\/\//i.test(s||"")&&a.push({url:s})}return a}var addBuiltinRules=e=>e.push({r:/[/?=](https?%3A%2F%2F[^&]+)/i,s:"$1",follow:!0,onerror:"skip"},{u:["||500px.com/photo/","||cl.ly/","||cweb-pix.com/","//ibb.co/","||imgcredit.xyz/image/"],r:/\.\w+\/.+/,q:'meta[property="og:image"]'},{u:"attachment.php",r:/attachment\.php.+attachmentid/},{u:"||abload.de/image",q:"#image"},{u:"||deviantart.com/art/",s:(t,o)=>/\b(film|lit)/.test(o.className)||/in Flash/.test(o.title)?"":t.input,q:['#download-button[href*=".jpg"]','#download-button[href*=".jpeg"]','#download-button[href*=".gif"]','#download-button[href*=".png"]',"#gmi-ResViewSizer_fullimg","img.dev-content-full"]},{u:"||dropbox.com/s",r:/com\/sh?\/.+\.(jpe?g|gif|png)/i,q:(t,o)=>$prop("img.absolute-center","src",o).replace(/(size_mode)=\d+/,"$1=5")||!1},{r:/[./]ebay\.[^/]+\/itm\//,q:t=>t.match(/https?:\/\/i\.ebayimg\.com\/[^.]+\.JPG/i)[0].replace(/~~60_\d+/,"~~60_57")},{u:"||i.ebayimg.com/",s:(t,o)=>$(".zoom_trigger_mask",o.parentNode)?"":t.input.replace(/~~60_\d+/,"~~60_57")},{u:"||fastpic.",s:(t,o,i)=>{const n=o.closest("a"),r=decodeURIComponent(findImageUrl(n||o)).replace(/\/i(\d+)\.(\w+\.\w+\/)\w+/,"/$2$1").replace(/^\w+:\/\/fastpic[^/]+((?:\/\d+){3})\/\w+(\/\w+\.\w+).*/,"https://fastpic.org/view$1$2.html");return toggle(i,"q",r.includes(".html")),n||r.includes(".png")?r:[r,r.replace(/\.jpe?g/,".png")]},_q:(t,o,i)=>(i=$('input[value*="/big/"]',o))&&i.value||$prop('a[href*="/big/"]',"href",o)},{u:"||flickr.com/photos/",r:/photos\/([0-9]+@N[0-9]+|[a-z0-9_-]+)\/([0-9]+)/,s:"https://www.flickr.com/photos/$1/$2/",q:'meta[property="og:image"]'},{u:"||staticflickr.com/",r:/\/\d+_[a-z0-9]+(?:_[a-z0-9]+)?\.(?:jpe?g|png|gif)(?:[?#]|$)/i,s:t=>flickrLargerUrls(t.input)},{u:"||gfycat.com/",r:/(gfycat\.com\/)(gifs\/detail\/|iframe\/)?([a-z]+)/i,s:"https://$1$3",q:'meta[content$=".webm"], #webmsource, source[src$=".webm"], .actual-gif-image'},{u:["||googleusercontent.com/proxy","||googleusercontent.com/gadgets/proxy"],r:/\.com\/(proxy|gadgets\/proxy.+?(http.+?)&)/,s:t=>t[2]?decodeURIComponent(t[2]):t.input.replace(/w\d+-h\d+($|-p)/,"w0-h0")},{u:["||googleusercontent.com/","||ggpht.com/"],s:t=>t.input.includes("webcache.")?"":t.input.replace(/\/s\d{2,}-[^/]+|\/w\d+-h\d+/,"/s0").replace(/([&?]sz)?=[-\w]+([&#].*)?/,"")},{u:"||gravatar.com/",r:/([a-z0-9]{32})/,s:"https://gravatar.com/avatar/$1?s=200"},{u:"//gyazo.com/",r:/\bgyazo\.com\/\w{32,}(\.\w+)?/,s:(t,o,i)=>toggle(i,"q",!t[1])?t.input:`https://i.${t[0]}`,_q:'link[rel="image_src"]'},{u:"||hostingkartinok.com/show-image.php",q:".image img"},{u:["||imagecurl.com/images/","||imagecurl.com/viewer.php"],r:/(?:images\/(\d+)_thumb|file=(\d+))(\.\w+)/,s:"https://imagecurl.com/images/$1$2$3"},{u:"||imagebam.com/",r:/^(https:\/\/)thumbs\d+(\.imagebam\.com\/).*?([^/]+)_t\./,s:"$1www$2view/$3",q:"img.main-image"},{u:"||www.imagebam.com/view/",q:"img.main-image"},{u:"||imageban.ru/thumbs",r:/(.+?\/)thumbs(\/\d+)\.(\d+)\.(\d+\/.*)/,s:"$1out$2/$3/$4"},{u:["||imageban.ru/show","||imageban.net/show","||ibn.im/"],q:"#img_main"},{u:"||imageshack.us/img",r:/img(\d+)\.(imageshack\.us)\/img\\1\/\d+\/(.+?)\.th(.+)$/,s:"https://$2/download/$1/$3$4"},{u:"||imageshack.us/i/",q:"#share-dl"},{u:"||imageteam.org/img",q:'img[alt="image"]'},{u:["||imagetwist.com/","||imageshimage.com/"],r:/(\/\/|^)[^/]+\/[a-z0-9]{8,}/,q:"img.pic",xhr:!0},{u:"||imageupper.com/i/",q:"#img",xhr:!0},{u:"||imagevenue.com/",q:'a[data-toggle="full"] img'},{u:"||imagezilla.net/show/",q:"#photo",xhr:!0},{u:["||images-na.ssl-images-amazon.com/images/","||media-imdb.com/images/"],r:/images\/.+?\.jpg/,s:"/V1\\.?_.+?\\.//g"},{u:"||imgbox.com/",r:/\.com\/([a-z0-9]+)$/i,q:"#img",xhr:hostname!=="imgbox.com"},{u:"||imgclick.net/",r:/\.net\/(\w+)/,q:"img.pic",xhr:!0,post:t=>`op=view&id=${t[1]}&pre=1&submit=Continue%20to%20image...`},{u:".imgcredit.xyz/",r:/^https?(:.*\.xyz\/\d[\w/]+)\.md(.+)/,s:["https$1$2","https$1.png"]},{u:["||imgflip.com/i/","||imgflip.com/gif/"],r:/\/(i|gif)\/([^/?#]+)/,s:t=>`https://i.imgflip.com/${t[2]}${t[1]==="i"?".jpg":".mp4"}`},{u:["||imgur.com/a/","||imgur.com/gallery/"],s:"gallery",async g(){let t=`https://imgur.com/ajaxalbums/getimages/${ai.url.split(/[/?#]/)[4]}/hit.json?all=true`,o=tryJSON((await gmXhr(t)).responseText)||0,i=(o.data||0).images||[];i[0]||(o=(await gmXhr(ai.url)).responseText.match(/postDataJSON=(".*?")<|$/)[1],o=tryJSON(tryJSON(o))||0,i=o.media);const n=[];for(const r of i){const a=r.metadata||r;n.push({url:r.url||(t=`https://i.imgur.com/${r.hash}`)&&(r.ext===".gif"&&r.animated!==!1?[`${t}.webm`,`${t}.mp4`,t]:t+r.ext),desc:[a.title,a.description].filter(Boolean).join(" - ")})}return n[0]&&o.title&&!`${n[0].desc||""}`.includes(o.title)&&(n.title=o.title),n}},{u:"||imgur.com/",r:/((?:[a-z]{2,}\.)?imgur\.com\/)((?:\w+,)+\w*)/,s:"gallery",g:(t,o,i,n)=>n[2].split(",").map(r=>({url:`https://i.${n[1]}${r}.jpg`}))},{u:"||imgur.com/",r:/([a-z]{2,}\.)?imgur\.com\/(r\/[a-z]+\/|[a-z0-9]+#)?([a-z0-9]{5,})($|\?|\.(mp4|[a-z]+))/i,s:(t,o)=>{if(/memegen|random|register|search|signin/.test(t.input))return"";const i=o.closest("a");if(i&&i!==o&&/(i\.([a-z]+\.)?)?imgur\.com\/(a\/|gallery\/)?/.test(i.href))return!1;const n=t[3].replace(/(.{7})[hlmtbs]$/,"$1"),r=t[5]?t[5].replace(/gifv?/,"webm"):"jpg",a=`https://i.${(t[1]||"").replace("www.","")}imgur.com/${n}.`;return r==="webm"?[`${a}webm`,`${a}mp4`,`${a}gif`]:a+r}},{u:["||instagr.am/","||instagram.com/"],r:/^https?:\/\/[^/]+\/(?:[^/?#]+\/)?((?:p|tv|reels?)\/((?!audio(?:[/?#]|$))[\w-]+))(?=[/?#]|$)/,s:t=>`https://www.instagram.com/p/${t[2]}/embed/captioned/`,g:gallery},{e:'iframe[src*="instagram"]',s:(t,o)=>embedUrl(o.src)||!1,q:embedSource,c:(t,o)=>$prop(".EmbeddedMediaImage","alt",o)},{u:["||livememe.com/","||lvme.me/"],r:/\.\w+\/([^.]+)$/,s:"http://i.lvme.me/$1.jpg"},{u:"||lostpic.net/image",q:".image-viewer-image img"},{u:"||makeameme.org/meme/",r:/\/meme\/([^/?#]+)/,s:"https://media.makeameme.org/created/$1.jpg"},{u:"||photobucket.com/",r:/(\d+\.photobucket\.com\/.+\/)(\?[a-z=&]+=)?(.+\.(jpe?g|png|gif))/,s:"https://i$1$3",xhr:!dotDomain.endsWith(".photobucket.com")},{u:"||piccy.info/view3/",r:/(.+?\/view3)\/(.*)\//,s:"$1/$2/orig/",q:"#mainim"},{u:"||pimpandhost.com/image/",r:/(.+?\/image\/[0-9]+)/,s:"$1?size=original",q:"img.original"},{u:["||pixroute.com/","||imgspice.com/"],r:/\.html$/,q:"img[id]",xhr:!0},{u:"||postima",r:/postima?ge?\.org\/image\/\w+/,q:['a[href*="dl="]',"#main-image"]},{u:["||prntscr.com/","||prnt.sc/"],r:/\.\w+\/.+/,q:'meta[property="og:image"]',xhr:!0},{u:"||radikal.ru/",r:/\.ru\/(fp|.+?\.html)|^(.+?)t\.jpg/,s:(t,o,i)=>t[2]&&/radikal\.ru[\w%/]+?(\.\w+)/.test($propUp(o,"href"))?t[2]+RegExp.$1:toggle(i,"q",t[1])?t.input:[t[2]+".jpg",t[2]+".png"],_q:t=>t.match(/https?:\/\/\w+\.radikal\.ru[\w/]+\.(jpg|gif|png)/i)[0]},{u:"||tumblr.com",r:/_500\.jpg/,s:["/_500/_1280/",""]},{u:"||twimg.com/media/",r:/.+?format=(jpe?g|png|gif)/i,s:"$0&name=orig"},{u:"||twimg.com/media/",r:/.+?\.(jpe?g|png|gif)/i,s:"$0:orig"},{u:"||twimg.com/1/proxy",r:/t=([^&_]+)/i,s:t=>atob(t[1]).match(/http.+/)},{u:"||twimg.com/",r:/\/profile_images/i,s:"/_(reasonably_small|normal|bigger|\\d+x\\d+)\\././g"},{u:"||pic.twitter.com/",r:/\.com\/[a-z0-9]+/i,q:t=>t.match(/https?:\/\/twitter\.com\/[^/]+\/status\/\d+\/photo\/\d+/i)[0],follow:!0},{u:"||twitpic.com/",r:/\.com(\/show\/[a-z]+)?\/([a-z0-9]+)($|#)/i,s:"https://twitpic.com/show/large/$2"},{u:"||wiki",r:/\/(?:thumb|images)\/.+\.(?:jpe?g|gif|png|svg)/i,s:t=>t.input.replace(/\/(thumb(?=\/)|\d+px[^/]+(?=$|\?))/g,"").replace("//thumb.wikimedia.org/","//upload.wikimedia.org/").replace(/\/(scale-to-width(-[a-z]+)?\/\d+|(zoom-crop|smart)(\/(width|height)\/\d+)+)/g,"/"),xhr:!hostname.includes("wiki")},{u:"||ytimg.com/vi/",r:/(.+?\/vi\/[^/]+)/,s:"$1/0.jpg",rect:".video-list-item"},{u:"/viewer.php?file=",r:/(.+?)\/viewer\.php\?file=(.+)/,s:"$1/images/$2",xhr:!0},{u:"/thumb_",r:/\/albums.+\/thumb_[^/]/,s:"/thumb_//"},{u:[".th.jp",".th.gif",".th.png"],r:/(.+?\.)th\.(jpe?g?|gif|png|svg|webm)$/i,s:"$1$2",follow:!0},{r:RX_MEDIA_URL});function flickrLargerUrls(e){const t=/^(.*\/\d+_[a-z0-9]+)(?:_([a-z0-9]+))?(\.(?:jpe?g|png|gif))$/i.exec(typeof e=="string"&&e.split(/[?#]/,1)[0]);return!t||/^(b|f|h|k|o|\d+k)$/i.test(t[2]||"")?!1:[`${t[1]}_b${t[3]}`,`${t[1]}_c${t[3]}`,e]}function toggle(e,t,o){return e[t]=o?e[`_${t}`]:null,o}var RX_ESCAPE=/[.+*?(){}[\]^$|]/g,RX_SEP=/[^\w%._-]/y,RXS_SEP=RX_SEP.source;function UrlMatcher(e){const t=[];for(const o of ensureArray(e)){const i=o.startsWith("||"),n=!i&&o.startsWith("|"),r=o.endsWith("^");let a,l=o.slice(i*2+n,-r||void 0);if(l.includes("^")){let s="";for(const u of l.split("^"))u.length>s.length&&(s=u);const c=new RegExp((n?"^":"")+(i?"^(([^/:]+:)?//)?([^./]*\\.)*?":"")+l.replace(RX_ESCAPE,"\\$&").replace(/\\\^/g,RXS_SEP)+(r?`(?:${RXS_SEP}|$)`:""),"i");l=[s,c],a=regexp}else if(n)a=r?equals:starts;else if(i){const s=l.indexOf("/"),c=s>0?l.slice(0,s):l;l=[l,c,s>0,r],a=startsDomainPrescreen}else r?a=ends:a=has;t.push({fn:a,data:l})}return t.length>1?{fn:checkArray,data:t}:t[0]}function checkArray(e){return this.some(checkArrayItem,e)}function checkArrayItem(e){return e.fn.call(e.data,this)}function ends(e){return e.endsWith(this)||e.length>this.length&&e.indexOf(this,e.length-this.length-1)>=0&&endsWithSep(e)}function endsWithSep(e,t=e.length-1){return RX_SEP.lastIndex=t,RX_SEP.test(e)}function equals(e){return e.startsWith(this)&&(e.length===this.length||e.length===this.length+1&&endsWithSep(e))}function has(e){return e.includes(this)}function regexp(e){return e.includes(this[0])&&this[1].test(e)}function starts(e){return e.startsWith(this)}function startsDomainPrescreen(e){return e.includes(this[0])&&startsDomain.call(this,e)}function startsDomain(e){let t=e.indexOf("//");if(t&&e[t-1]!==":")return;t=t<0?0:t+2;const o=e.slice(t,(e.indexOf("/",t)+1||e.length+1)-1),[i,n,r,a]=this;let l=r?o.length-n.length:0;for(;;l++){if(l=o.indexOf(n,l),l<0)return;if(!l||o[l-1]===".")break}if(l+=t,e.lastIndexOf(i,l)!==l)return;const s=l+i.length;return!a||s===o.length||s===e.length||endsWithSep(e,s)}var rules,FN_ARGS={s:["m","node","rule"],c:["text","doc","node","rule"],q:["text","doc","node","rule"],g:["text","doc","url","m","rule","node","cb"]},SYM_U=Symbol("u");function init2(){const e=new Map,t=cfg.hosts||[],o=t.filter((s,c,u)=>!c||!deepEqual(s,u[c-1]));o.length<t.length&&setValue("cfg",cfg),rules=o.map(parse,e).filter(Boolean);const i=typeof GM_addElement=="function",n=nonce||setNonce(($("script[nonce]")||{}).nonce||"")||i,r=n&&`${info.script.name}${Math.random()}`,a=[],l=[`window[${JSON.stringify(r)}]=[`];for(const[s,c]of e.entries()){if(!RX_EVAL_BLOCKED.test(c)){handleError("Invalid custom host rule:",s);continue}n&&l.push(a.length?",":"","[",rules.indexOf(s),",{",...Object.keys(FN_ARGS).map(u=>RX_HAS_CODE.test(s[u])&&`${u}(${FN_ARGS[u]}){${s[u]}},`).filter(Boolean),"}]"),a.push(s)}if(a.length){let s,c;if(n){const u=i?GM_addElement:(d,{textContent:f})=>document.head.appendChild(Object.assign(document.createElement(d),{textContent:trustedScript?trustedScript(f):f,nonce}));l.push("]; document.currentScript.remove();"),u("script",{textContent:l.join("")}),s=(c=unsafeWindow)[r]||isFF&&(c=c.wrappedJSObject)[r]}if(s){for(const[u,d]of s)Object.assign(rules[u],d);delete c[r]}else console.warn("Site forbids compiling JS code in these custom rules",a)}switch(dotDomain.match(/[^.]+(?=\.com?(?:\.[^.]+)?$)|[^.]+\.[^.]+$|$/)[0]){case"4chan.org":rules.push({e:'.is_catalog .thread a[href*="/thread/"], .catalog-thread a[href*="/thread/"]',q:".op .fileText a",css:"#post-preview{display:none}"});break;case"amazon":rules.push({r:/.+?images\/I\/.+?\./,s:s=>doc.getElementById("universal-hover")?"":s[0]+"jpg",css:"#zoomWindow{display:none!important;}"});break;case"bing":rules.push({e:'a[m*="murl"]',r:/murl&quot;:&quot;(.+?)&quot;/,s:"$1",html:!0});break;case"deviantart":rules.push({e:'a[href*="/art/"] img[src*="/v1/"]',r:/^(.+)\/v1\/\w+\/[^/]+\/(.+)-\d+.(\.\w+)(\?.+)/,s:([,s,c,u,d],f)=>{let v=getReactChildren(f.closest("a"),"props.deviation.media.types");return v&&(v=v.find(b=>b.t==="fullview"))&&`${s}${v.c?v.c.replace("<prettyName>",c):`/v1/fill/w_${v.w},h_${v.h}/${c}-fullview${u}`}${d}`}},{e:".dev-view-deviation img",s:()=>[$(".dev-page-download").href,$(".dev-content-full").src].filter(Boolean)},{e:"a[data-hook=deviation_link]",q:"link[as=image]"});break;case"discord":rules.push({u:"||discordapp.net/external/",r:/\/https?\/(.+)/,s:"//$1",follow:!0});break;case"dropbox":rules.push({r:/(.+?&size_mode)=\d+(.*)/,s:"$1=5$2"});break;case"facebook":rules.push({e:'a[href^="/photo/?"], a[href^="https://www.facebook.com/photo"]',s:(s,c)=>(s=getReactChildren(c.parentNode))&&pick(s,(s[0]?"0.props.linkProps":"props")+".passthroughProps.origSrc")});break;case"flickr":rules.push({e:{".photo-well-media-scrappy-view":"img.main-photo",".photo-list-photo-container":"img"},s:(s,c)=>{const u=c.currentSrc||c.src||s.input||"";return/^(data|blob):/.test(u)?!1:flickrLargerUrls(u)||[u]}});break;case"github":rules.push({r:new RegExp([/(avatars.+?&s=)\d+/,/(raw\.github)(\.com\/.+?\/img\/.+)$/,/\/(github)(\.com\/.+?\/)blob\/([^/]+\/.+?\.(?:avif|webp|png|jpe?g|bmp|gif|cur|ico|svg))$/].map(s=>s.source).join("|")),s:s=>`https://${s[1]?`${s[1]}460`:s[2]?`${s[2]}usercontent${s[3]}`:$(".AppHeader-context-item > .octicon-lock")?`${s[4]}${s[5]}raw/${s[6]}`:`raw.${s[4]}usercontent${s[5]}${s[6]}`}`});break;case"google":location.pathname==="/search"&&rules.push({e:/[&?](sclient=img|udm=2)(&|$)/.test(location.search)?"[data-docid] img":"[jsdata][id] img",s:(s,c,u)=>{c=c.closest(u.e.split(" ")[0]);const d=c.dataset.docid||c.id;if(isFF&&(c=c.wrappedJSObject||c),(c=c.__jscontroller)&&(c=c.pending)&&(c=c.value)){for(let f in c)if({}.toString.call(f=c[f])==="[object Object]"){for(const v in f)if(Array.isArray(s=f[v])&&s.includes(d)&&(s[1]===d||(s=s[1])&&Array.isArray(s=s[v])&&s[1]===d)&&Array.isArray(s=s[3]))return s[0]}}}});break;case"instagram":rules.push({e:'img, video, main div, article div, [role="dialog"] div, '+links,s:preview,c:(s,c,u,d)=>(d._img||{}).alt||""});break;case"reddit":rules.push({u:"||i.reddituploads.com/"},{e:'[data-url*="i.redd.it"] img[src*="thumb"]',s:(s,c)=>$propUp(c,"data-url")},{r:/preview(\.redd\.it\/\w+\.(jpe?g|png|gif))/,s:"https://i$1"});break;case"stackoverflow":rules.push({e:".post-tag, .post-tag img",s:""});break;case"startpage":rules.push({r:/[&?]piurl=([^&]+)/,s:"$1",follow:!0});break;case"tumblr":rules.push({e:"div.photo_stage_img, div.photo_stage > canvas",s:(s,c)=>/http[^"]+/.exec(c.style.cssText+c.getAttribute("data-img-src"))[0],follow:!0});break;case"twitter":rules.push({e:".grid-tweet > .media-overlay",s:(s,c)=>c.previousElementSibling.src,follow:!0});break}addBuiltinRules(rules)}function format(e,{expand:t}={}){const o=stringify(e,null," ");return t?o.replace(/^{\s+/g,"{"):o.replace(/\n\s*/g," ").replace(/^({)\s|\s+(})$/g,"$1$2")}function fromElement(e){const t=e.textContent.trim();if(t.startsWith("{")&&t.endsWith("}")&&/[{,]\s*"[degqrsu]"\s*:\s*"/.test(t)){const o=tryJSON(t);return o&&Object.keys(o).some(i=>/^[degqrsu]$/.test(i))&&o}}var isValidE2=([e,t])=>e.trim()&&typeof t=="string"&&t.trim();function parse(e){const t=this instanceof Map;try{if(typeof e=="string"&&(e=JSON.parse(e)),"d"in e&&typeof e.d!="string")e.d=void 0;else if(t&&e.d&&!hostname.includes(e.d))return!1;let{e:o}=e;if(o!=null){if(o=typeof o=="string"?o.trim():isArray(o)?o.join(",").trim():Object.entries(o).every(isValidE2)&&o,!o)throw new Error('Invalid syntax for "e". Examples: "e": ".image" or "e": [".image1", ".image2"] or "e": {".parent": ".image"} or "e": {".parent1": ".image1", ".parent2": ".image2"}');t&&(e.e=o||void 0)}let i=t?e:{};e.r&&(i.r=new RegExp(e.r,"i")),NOP&&(i={});for(const n of Object.keys(FN_ARGS))if(RX_HAS_CODE.test(e[n])){const r=newFunction(...FN_ARGS[n],e[n]);r!==NOP||!t?i[n]=r:t&&this.set(e,"unsafe-eval")}return e}catch(o){return t?(this.set(e,o),e):o}}function runC(e,t=document){const o=runCHandler[typeof ai.rule.c]||runCHandler.default;ai.caption=o(e,t)}var runCHandler={function:(e,t)=>ai.rule.c(e||t.documentElement.outerHTML,t,ai.node,ai.rule),string:(e,t)=>{const o=$many(ai.rule.c,t);return o?o.getAttribute("content")||o.getAttribute("title")||o.textContent:""},default:(e,t,o=ai.node)=>(ai.tooltip||0).text||o.alt||$propUp(o,"title")||getFileName(o.tagName===(ai.popup||0).tagName?ai.url:o.src||$propUp(o,"href"))};function runQ(e,t,o){let i;if(isFunction(ai.rule.q))i=ai.rule.q(e,t,ai.node,ai.rule),isArray(i)&&(ai.urls=i.slice(1),i=i[0]);else{const n=$many(ai.rule.q,t);i=findImageUrl(n,o)}return i}function runE(e,t,o){let i,n,r,a;for(const l in t)if((i=o.closest(l))&&(n=$(t[l],i))){if(n===o)r=!0;else if(a=adaptiveFind(n,{rules:[e]}))return a}return r}function runS(e,t,o){let i=[],n;for(const r of ensureArray(t.s))i.push(typeof r=="string"?decodeUrl(substituteSingle(r,o)):isFunction(r)?r(o,e,t):r);if(t.q&&i.length>1){console.warn(`Rule discarded: "s" array is not allowed with "q"
%o`,t);return}return isArray(n=i[0])&&(n=[i=n][0]),n===""?i:n&&Array.from(new Set(i),decodeUrl)}function runU(e,t){const o=e[SYM_U]||(e[SYM_U]=UrlMatcher(e.u));return o.fn.call(o.data,t)}function substituteSingle(e,t){if(!t||t.input==null)return e;if(e.startsWith("/")&&!e.startsWith("//")){const o=e.search(/[^\\]\//)+1,i=e.lastIndexOf("/"),n=new RegExp(e.slice(1,o),e.slice(i+1));return t.input.replace(n,e.slice(o+1,i))}if(t.length&&e.includes("$")){const o=Math.floor(Math.log10(t.length))+1;e=e.replace(/\$(\d{1,3})/g,(i,n)=>{for(let r=o;r>=0;r--){const a=n.slice(0,r)|0;if(a<t.length)return(t[a]||"")+n.slice(r)}return i})}return e}function adaptiveFind(e,t){const o=e.tagName,i=e.currentSrc||e.src||"",n=o==="IMG"||o==="VIDEO"&&isVideoUrlExt(i);let r,a,l;if(o!=="A"&&(l=n&&!i.startsWith("data:")&&rel2abs(i),a=find(l,e,t)),!a&&(r=e.closest("A"))){const s=r.dataset;l=s.expandedUrl||s.fullUrl||s.url||r.href||"",l=l.includes("//t.co/")?"https://"+r.textContent:l,l=!l.startsWith("data:")&&l,a=find(l,r,t)}return!a&&n&&(a={node:e,rule:{},url:i}),a}function find(e,t,{noHtml:o,rules:i,skipRules:n}={}){let r,a,l,s;for(const c of i||rules){let u,d;if(n&&n.includes(c)||c.u&&(!e||!runU(c,e))||!i&&(u=c.e)&&!(d=typeof u=="string"?t.matches(u):runE(c,u,t)))continue;if(d&&d.url)return d;const{r:f,s:v}=c;let b=v!=null;if(s=!(o&&c===ai.rule)&&(f||b)&&c.html&&(l||(l=t.outerHTML)),f?d=s?f.exec(s):e&&f.exec(e):(d=[""],d[0]=d.input=s||e||c.g&&location.href||"",d.index=0),!d)continue;if(v==="")return{};if(!b&&!n&&(r?a:a=(r=t.tagName)==="IMG"||r==="VIDEO"))continue;b&=v!=="gallery";const x=b?runS(t,c,d):[d.input];if(x)return makeInfo(b,c,d,t,n,x)}}function makeInfo(e,t,o,i,n,r){let a,l=`${r[0]}`;const s=l&&e&&!t.q&&isFollowableUrl(l,t);if(l?l=rel2abs(l):a={},s&&(a=find(l,i,{skipRules:[...n||[],t]})),!a&&(!s||RX_MEDIA_URL.test(l))){const c=cfg.xhr&&t.xhr;a={match:o,node:i,rule:t,url:l,urls:r.length>1?r.slice(1):null,gallery:t.g&&makeParser(t.g),post:isFunction(t.post)?t.post(o):t.post,xhr:c??(isSecureContext&&!l.startsWith(location.protocol))}}return a}function isFollowableUrl(e,t){const o=t.follow;return isFunction(o)?o(e):o}function set2(e){if(!e&&!cfg.globalStatus){ai.node&&ai.node.removeAttribute(STATUS_ATTR);return}const t=cfg.globalStatus?"mpiv-":"",o=e&&/^[+-]/.test(e)&&e[0],i=e&&`${t}${o?e.slice(1):e}`,n=cfg.globalStatus?doc.documentElement:i==="edge"?ai.popup:ai.node;if(!n)return;const r=cfg.globalStatus?"class":STATUS_ATTR,a=(n.getAttribute(r)||"").trim(),l=new Set(a?a.split(/\s+/):[]);switch(o){case"-":l.delete(i);break;case!1:for(const c of l)c.startsWith(t)&&c!==i&&l.delete(c);case"+":i&&l.add(i);break}const s=[...l].join(" ");s!==a&&n.setAttribute(r,s)}function loading(e){e?ai.popupLoaded||set2("+loading"):(clearTimeout(ai.timerStatus),ai.timerStatus=setTimeout(loading,SETTLE_TIME,!0))}var RX_IMAGE_URL;function gmXhr(e,t={}){return ai.req&&tryCatch(ai.req.abort),new Promise((o,i)=>{const{anonymous:n}=ai.rule||{};ai.req=xmlHttpRequest(Object.assign({url:e,anonymous:n,withCredentials:!n,method:"GET",timeout:3e4},t,{onload:r,onerror:r,ontimeout(){ai.req=null,i(`Timeout fetching ${e}`)}}));function r(a){ai.req=null,a.status<400&&!a.error?o(a):i(`Server error ${a.status} ${a.error}
URL: ${e}`)}})}async function getDoc(e){if(!e)return{doc,finalUrl:location.href,responseText:doc.documentElement.outerHTML};const t=await(ai.post?gmXhr(e,{method:"POST",data:ai.post,headers:{"Content-Type":"application/x-www-form-urlencoded",Referer:e}}):gmXhr(e));return t.doc=$parseHtml(t.responseText),t}async function getImage(e,t,o=ai.xhr){ai.bufBar=!1,ai.bufStart=now();const i=await gmXhr(e,{responseType:"blob",headers:{Accept:"image/png,image/*;q=0.8,*/*;q=0.5",Referer:t||(isFunction(o)?o():e)},onprogress:getImageProgress});set(!1);const n=guessMimeType(i);let r=i.response;if(!r)throw"Empty response";return r.type!==n&&(r=r.slice(0,r.size,n)),[o==="blob"?ai.blobUrl=URL.createObjectURL(r):await blobToDataUrl(r),n.startsWith("video")]}function getImageProgress(e){if(!ai.bufBar&&now()-ai.bufStart>3e3&&e.loaded/e.total<.5&&(ai.bufBar=!0),ai.bufBar){const t=e.loaded/e.total*100|0,o=e.total/1024|0;set(`${t}% of ${o} kiB`,"xhr")}}async function findRedirect(){try{const{finalUrl:e}=await gmXhr(ai.url,{method:"HEAD",headers:{Referer:location.href.split("#",1)[0]}}),t=find(e,ai.node,{noHtml:!0});if(!t||!t.url)throw`Couldn't follow redirection target: ${e}`;Object.assign(ai,t),startSingle()}catch(e){handleError(e)}}async function saveFile(){const e=ai.popup.src||ai.popup.currentSrc;let t=getFileName(ai.imageUrl||e);if(t.includes(".")||(t+=".jpg"),e.startsWith("blob:")||e.startsWith("data:"))$new("a",{href:e,download:t}).dispatchEvent(new MouseEvent("click"));else{set2("+loading");const o=()=>set2("-loading"),i=typeof GM_download=="function";(i?GM_download:xmlHttpRequest)({url:e,name:t,headers:{Referer:e},method:"GET",responseType:"blob",overrideMimeType:"application/octet-stream",onerror:n=>{set(`Could not download ${t}: ${n.error||n.message||n}.`,"error"),o()},onprogress:getImageProgress,onload({response:n}){if(o(),!i){const r=Object.assign(document.createElement("a"),{href:URL.createObjectURL(n),download:t});r.dispatchEvent(new MouseEvent("click")),setTimeout(URL.revokeObjectURL,1e4,r.href)}}})}}function getFileName(e){return decodeURIComponent(e).split(/[#?&]/,1)[0].split("/").pop()}function blobToDataUrl(e){return new Promise((t,o)=>{const i=new FileReader;i.onload=()=>t(i.result),i.onerror=o,i.readAsDataURL(e)})}function guessMimeType({responseHeaders:e,finalUrl:t}){if(/Content-Type:\s*(\S+)/i.test(e)&&!RegExp.$1.includes("text/plain"))return RegExp.$1;switch((extractFileExt(t)||"jpg").toLowerCase()){case"bmp":return"image/bmp";case"gif":return"image/gif";case"jpe":return"image/jpeg";case"jpeg":return"image/jpeg";case"jpg":return"image/jpeg";case"mp4":return"video/mp4";case"png":return"image/png";case"svg":return"image/svg+xml";case"tif":return"image/tiff";case"tiff":return"image/tiff";case"webm":return"video/webm";default:return"application/octet-stream"}}function findImageUrl(e,t){if(!e)return;RX_IMAGE_URL||(RX_IMAGE_URL=/https?:\/\/[^\s"<>]+?\.(jpe?g|gif|png|svg|web[mp]|mp4)[^\s"<>]*|$/i);let o;const i=Object.values(e.dataset).some(n=>o=n.match(RX_IMAGE_URL)[0])&&o||e.getAttribute("src")||e.getAttribute("href")||e.getAttribute("content")||(o=e.outerHTML).includes("http")&&o.match(RX_IMAGE_URL)[0];return!!i&&rel2abs(decodeHtmlEntities(i),$prop("base[href]","href",e.ownerDocument)||t)}function makeParser(e){return isFunction(e)?e:defaultParser}function findIndex(e){return Math.max(0,ai.gItems.findIndex(({url:t})=>isArray(t)?t.includes(e):t===e))}function next(e){e&&(ai.gIndex=nextIndex(e));const t=ai.gItem=ai.gItems[ai.gIndex];isArray(t.url)?(ai.urls=t.url.slice(1),ai.url=t.url[0]):(ai.urls=null,ai.url=t.url),ai.gItemNext=ai.gItems[nextIndex(e||1)],ai.committed=!1,startSingle(),updateName(),e&&show(0)}function nextIndex(e){return(ai.gIndex+e+ai.gNum)%ai.gNum}function defaultParser(e,t,o,i,n){const{g:r}=n,a=r.index,l=r.entry,s=ensureArray(r.caption),c=r.image||"img",u=r.title,d=(typeof r.fix=="string"?newFunction("s","isURL",r.fix):r.fix)||(y=>y.trim()),f=[...$$(l||c,t)],v=f.map(b).filter(Boolean);return v.title=_(),v.index=RX_HAS_CODE.test(a)?newFunction("items","node",a)(v,ai.node):typeof a=="string"?findImageUrl(tryCatch($,a,t),o):a??Math.max(0,f.indexOf(ai.node)),v;function b(y){const p={};try{const m=l?$(c,y):y;p.url=d(findImageUrl(m,o),!0),p.desc=s.map(x,y).filter(Boolean).join(" - ")}catch{}return p.url&&p}function x(y){const p=y?$(y,this)||C(y,this.previousElementSibling)||C(y,this.nextElementSibling):this;return p&&d(runCHandler.default(p)||p.textContent)}function _(){const y=$(u,t);return y&&d(y.getAttribute("content")||y.textContent)||""}function C(y,p){if(p&&!p.matches(l))return p.matches(y)?p:$(y,p)}}var ACtx;function create2(e){return ai.bufBar=!1,ai.bufStart=now(),$new("video",{autoplay:ai.preloadStart!==-1,controls:!0,muted:cfg.mute||new(ACtx||(ACtx=window.AudioContext||create2))().state==="suspended",loop:!0,volume:clamp(+e||.5,0,1),onprogress:progress,oncanplaythrough:progressDone,onvolumechange:rememberVolume})}function progress(){const{duration:e}=this;if(e&&this.buffered.length&&now()-ai.bufStart>2e3){const t=Math.round(this.buffered.end(0)/e*100);ai.bar&&(ai.bufBar|=t>0&&t<50)&&set(`${t}% of ${Math.round(e)}s`,"xhr")}}function progressDone(){this.onprogress=this.oncanplaythrough=null,ai.bar&&ai.bar.classList.contains("mpiv-xhr")&&set(!1),onLoad.call(this)}function rememberVolume(){setValue("volume",this.volume)}async function create3(e,t,o){let i=ai.popup,n;const r=i&&!cfg.uiFadeinGallery&&ai.gItems&&!ai.zooming;if(r&&i===document.fullscreenElement?destroyBlob():i&&(destroy(),i=null),ai.imageUrl=e,!e)return;const a=ai;let[l,s]=await check(e,o);if(ai!==a)return;if(!l&&o){handleError(o);return}Object.assign(ai,{pageUrl:t,xhr:l}),l&&([e,s]=await getImage(e,t,l).catch(handleError)||[]);let c;if(ai!==a||!e||s&&(c=await getValue("volume"),ai!==a))return;i?(i.src=n="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",i.classList.remove("mpiv-show"),i.removeAttribute("style"),ai.popupShown=null,ai.popupLoaded=!1):i=ai.popup=s?create2(c):$new("img"),i.id="mpiv-popup",i.src=e,i.addEventListener("error",handleError),(ai.night=ai.night!=null?ai.night:cfg.night)&&i.classList.add("mpiv-night"),ai.zooming&&i.addEventListener("transitionend",onZoom),$dataset(i,"galleryFlip",r?"":null),i.toggleAttribute("loaded",!!r);const u=ai.popover||typeof i.showPopover=="function"&&$("[popover]:popover-open");ai.popover=u&&u.getBoundingClientRect().width&&($css(u,{opacity:0}),u)||null,i.parentElement!==doc.body&&doc.body.insertBefore(i,ai.bar&&ai.bar.parentElement===doc.body&&ai.bar||null),await 0,!(ai.popup!==i||checkProgress({start:!0})===!1)&&(!n&&i.complete?onLoad.call(i):s||i.addEventListener("load",onLoad,{once:!0}))}function destroy(){const e=ai.popup;e&&(e.removeEventListener("load",onLoad),e.removeEventListener("error",handleError),ai.popover&&(ai.popover.style.removeProperty("opacity"),ai.popover=null),isFunction(e.pause)&&e.pause(),e.remove(),destroyBlob(),ai.zoomed=ai.popup=ai.popupLoaded=null)}function destroyBlob(){ai.blobUrl&&(setTimeout(URL.revokeObjectURL,SETTLE_TIME,ai.blobUrl),ai.blobUrl=null)}function move(){let e,t;const{cx:o,cy:i,extras:n,view:r}=ai,a=r.w-n.outw,l=r.h-n.outh,s=ai.scale*ai.nwidth+n.inw,c=ai.scale*ai.nheight+n.inh,u=ai.rotate%180,d=u?c:s,f=u?s:c;if(!ai.zoomed&&ai.gNum<2&&!cfg.center){const b=ai.rect,x=(b.left+b.right)/2,_=(b.top+b.bottom)/2;a-b.right-40>d||d<b.left-40?(f<l-60&&(t=clamp(_-f/2,30,l-f-30)),e=x>a/2?b.left-40-d:b.right+40):(l-b.bottom-40>f||f<b.top-40)&&(d<a-60&&(e=clamp(x-d/2,30,a-d-30)),t=_>l/2?b.top-40-f:b.bottom+40)}e==null&&(e=a>d?(a-d)/2+r.x:(a-d)*clamp(5/3*((o-r.x)/a-.2),-1,1)),t==null&&(t=l>f?(l-f)/2+r.y:(l-f)*clamp(5/3*((i-r.y)/l-.2),-1,1));const v=u?(s-c)/2:0;e+=n.o-v,t+=n.o+v,$css(ai.popup,{transform:`translate(${Math.round(e)}px, ${Math.round(t)}px) rotate(${ai.rotate||0}deg) scale(${ai.flipX?-1:1},${ai.flipY?-1:1})`,width:`${Math.round(s)}px`,height:`${Math.round(c)}px`})}function onLoad(){if(this===ai.popup){this.setAttribute("loaded",""),ai.popupLoaded=!0,set2("-loading"),checkProgress();let e=ai.gItem;e&&(e.url=this.src),(e=ai.gItemNext)&&preload(this,e)}}function onZoom(){this.classList.remove("mpiv-zooming")}async function preload(e,t,o=t.url,i=$new("img")){if(ai.gItemNext=null,!isArray(o)){i.src=o;return}for(const n=o;e===ai.popup&&t.url===n&&(o=n[0]);){const{type:r}=await new Promise(a=>{i.src=o,i.onload=i.onerror=a});if(n[0]===o&&n.shift(),r==="load"){t.url=o;break}}}function toggleZoom({keepScale:e}={}){const t=ai.popup;if(!(!t||!ai.scales||ai.scales.length<2))return ai.zoomed=!ai.zoomed,ai.scale=ai.zoomed&&scaleForFirstZoom(e)||ai.scales[0],ai.zooming&&t.classList.add("mpiv-zooming"),move(),updateDetails(),set2(ai.zoomed?"zoom":!1),ai.zoomed}function zoomInOut(e){const t=scaleIndex(e),o=ai.scales.length;t>=0&&t<o&&(ai.scale=ai.scales[t]);const i=cfg.zoomOut;if(t<=0&&i!=="stay"){if(ai.scaleFit<ai.scale*.99)ai.scales.unshift(ai.scale=ai.scaleFit);else if((t<=0&&i==="close"||t<0&&!ai.rectHovered)&&ai.gNum<2){deactivate({wait:!0});return}ai.zoomed=i!=="unzoom"}else ai.popup.classList.toggle("mpiv-zoom-max",ai.scale>=4&&t>=o-1);ai.zooming&&ai.popup.classList.add("mpiv-zooming"),move(),updateDetails()}var curAltName="",unreg=unregisterMenuCommand,makeAltName=()=>unreg?`MPIV: auto-start is ${cfg.start==="auto"?"ON":"OFF"}`:"MPIV: toggle auto-start";function registerAlt(){cfg.startAltShown&&(curAltName=makeAltName(),registerMenuCommand(curAltName,onAltToggled))}function reRegisterAlt(){const e=curAltName;e&&unreg&&unreg(e),(!e||unreg)&&registerAlt()}function onAltToggled(){var e;cfg.start==="auto"?cfg.start=(e=cfg).startAlt||(e.startAlt="context"):(cfg.startAlt=cfg.start,cfg.start="auto"),reRegisterAlt()}var CSS_SETUP_X=20,CSS_SETUP_MAX_Y=200,CSS_SETUP=`
  :host {
    all: initial !important;
    position: fixed !important;
    z-index: 2147483647 !important;
    top: ${CSS_SETUP_X}px !important;
    right: 20px !important;
    padding: 1.5em !important;
    color: #000 !important;
    --bg: #eee;
    background: var(--bg) !important;
    box-shadow: 5px 5px 25px 2px #000 !important;
    width: 33em !important;
    border: 1px solid black !important;
    display: flex !important;
    flex-direction: column !important;
  }
  main {
    font: 12px/15px sans-serif;
  }
  main:not([data-start=auto]) [data-start-auto] {
    opacity: .5;
  }
  table {
    text-align:left;
  }
  ul {
    min-height: 430px;
    max-height: calc(100vh - ${CSS_SETUP_MAX_Y}px);
    margin: 0 0 15px 0;
    padding: 0;
    list-style: none;
  }
  li {
    margin: 0;
    padding: .25em 0;
  }
  li.options {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  li.row {
    align-items: start;
    flex-wrap: wrap;
  }
  li.row label {
    display: flex;
    flex-direction: row;
    align-items: center;
  }
  li.row input {
    margin-right: .25em;
  }
  li.stretch label {
    flex: 1;
    white-space: nowrap;
  }
  li.stretch label > span {
    display: flex;
    flex-direction: row;
    flex: 1;
  }
  label {
    display: inline-flex;
    flex-direction: column;
  }
  label:not(:last-child) {
    margin-right: 1em;
  }
  input, select {
    min-height: 1.3em;
    box-sizing: border-box;
  }
  input[type=checkbox] {
    margin-left: 0;
  }
  input[type=number] {
    width: 4em;
  }
  input:not([type=checkbox])  {
    padding: 0 .25em;
  }
  input[type=range] {
    flex: 1;
    width: 100%;
    margin: 0 .25em;
    padding: 0;
    filter: saturate(0);
    opacity: .5;
  }
  u + input[type=range] {
    max-width: 3em;
  }
  input[type=range]:hover {
    filter: none;
    opacity: 1;
  }
  input[type=color] {
    position: absolute;
    width: calc(1.5em + 2px);
    opacity: 0;
    cursor: pointer;
  }
  u {
    position: relative;
    flex: 0 0 1.5em;
    height: 1.5em;
    border: 1px solid #888;
    pointer-events: none;
    color: #888;
    background-image:
      linear-gradient(45deg, currentColor 25%, transparent 25%, transparent 75%, currentColor 75%),
      linear-gradient(45deg, currentColor 25%, transparent 25%, transparent 75%, currentColor 75%);
    background-size: .5em .5em;
    background-position: 0 0, .25em .25em;
  }
  u::after {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    content: "";
    background-color: var(--color);
  }
  .range-edit {
    position: absolute;
    box-shadow: 0 0.25em 1em #000;
    z-index: 99;
  }
  textarea {
    resize: vertical;
    margin: 1px 0;
    font: 11px/1.25 Consolas, monospace;
  }
  :invalid {
    background-color: #f002;
    border-color: #800;
  }
  code {
    font-weight: bold;
  }
  a {
    text-decoration: none;
    color: LinkText;
    cursor: pointer;
  }
  a:hover {
    text-decoration: underline;
  }
  button {
    padding: .2em .5em;
    margin-right: 1em;
  }
  kbd {
    padding: 1px 6px;
    font-weight: bold;
    font-family: Consolas, monospace;
    border: 1px solid #888;
    border-radius: 3px;
    box-shadow: inset 1px 1px 5px #8888, .25px .5px 2px #0008;
  }
  .column {
    display: flex;
    flex-direction: column;
  }
  .flex {
    display: flex;
  }
  .highlight {
    animation: 2s fade-in cubic-bezier(0, .75, .25, 1);
    animation-fill-mode: both;
  }
  #_rules > * {
    word-break: break-all;
  }
  #_rules > :not(:focus) {
    overflow: hidden; /* prevents wrapping in FF */
  }
  .invalid-domain {
    opacity: .5;
  }
  .matching-domain {
    border-color: #56b8ff;
    background: #d7eaff;
  }
  #_mover {
    cursor: move;
    user-select: none;
    position: absolute;
    top: 0;
    left: 8px;
    right: 24px;
    height: 24px;
    text-align: center;
    background: linear-gradient(transparent 10px, currentColor 10px, currentColor 11px, transparent 11px,
      transparent 13px, currentColor 13px, currentColor 14px, transparent 14px);
  }
  #_mover::after {
    content: 'MPIV ${info.script.version}';
    font: bold 20px/1.3 sans;
    background: var(--bg);
    padding: 0 1ex;
  }
  #_x {
    position: absolute;
    top: 0;
    right: 0;
    padding: 4px 8px;
    cursor: pointer;
    user-select: none;
  }
  #_x:hover {
    background-color: #8884;
  }
  #_cssApp {
    color: seagreen;
  }
  #_exportNotification {
    color: green;
    font-weight: bold;
    position: absolute;
    bottom: 4px;
    right: 26px;
  }
  #_installHint {
    color: green;
  }
  #_usage {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 1em;
  }
  #_usage th {
    font-weight: normal;
    padding-right: .5em;
  }
  #_usage tr:nth-last-child(n + 2) > :not(br) {
    white-space: pre-line;
    border-bottom: 1px dotted #8888;
  }
  #_usage kbd {
    font-family: monospace;
    font-weight: bold;
  }
  @keyframes fade-in {
    from { background-color: deepskyblue }
    to {}
  }
  @media (prefers-color-scheme: dark) {
    :host {
      color: #aaa !important;
      --bg: #333 !important;
    }
    a {
      color: deepskyblue;
    }
    button {
      background: linear-gradient(-5deg, #333, #555);
      border: 1px solid #000;
      box-shadow: 0 2px 6px #181818;
      border-radius: 3px;
      cursor: pointer;
    }
    button:hover {
      background: linear-gradient(-5deg, #333, #666);
    }
    textarea, input, select {
      background: #111;
      color: #BBB;
      border: 1px solid #555;
    }
    input[type=checkbox] {
      filter: invert(1);
    }
    input[type=range] {
      filter: invert(1) saturate(0);
    }
    input[type=range]:hover {
      filter: invert(1);
    }
    kbd {
      border-color: #666;
    }
    @supports (-moz-appearance: none) {
      input[type=checkbox],
      input[type=range],
      input[type=range]:hover {
        filter: none;
      }
    }
    .range-edit {
      box-shadow: 0 .5em 1em .5em #000;
    }
    .matching-domain {
      border-color: #0065af;
      background: #032b58;
      color: #ddd;
    }
    #_cssApp {
      color: darkseagreen;
    }
    #_installHint {
      color: greenyellow;
    }
    ::-webkit-scrollbar {
      width: 14px;
      height: 14px;
      background: #333;
    }
    ::-webkit-scrollbar-button:single-button {
      background: radial-gradient(circle at center, #555 40%, #333 40%)
    }
    ::-webkit-scrollbar-track-piece {
      background: #444;
      border: 4px solid #333;
      border-radius: 8px;
    }
    ::-webkit-scrollbar-thumb {
      border: 3px solid #333;
      border-radius: 8px;
      background: #666;
    }
    ::-webkit-resizer {
      background: #111 linear-gradient(-45deg, transparent 3px, #888 3px, #888 4px, transparent 4px, transparent 6px, #888 6px, #888 7px, transparent 7px) no-repeat;
      border: 2px solid transparent;
    }
  }
`;function createSetupElement(){const e="https://github.com/tophf/mpiv/wiki/",t="Leave it empty and click Apply or OK to restore the default values.",o=(u,d,f)=>$new("a",Object.assign({target:"_blank"},d&&{href:d},f),u),i=(u,d,f="",v)=>$new("label",Object.assign({title:f},v),[$new("input",{id:d,type:"checkbox"}),u]),n=u=>u[0]==="{"?$new("kbd",u.slice(1,-1)):u,r=(u,d="",f=0,v=100,b=1,x="range")=>$new("input",{id:u,min:f,max:v,step:b,type:x,"data-title":d}),a=(u,d,f)=>$new("label",[u,$new("select",{id:d},Object.entries(f).map(([v,b])=>$new("option",Object.assign({value:v},typeof b=="object"?b:{textContent:b}))))]),l=([u,d])=>$new("tr",u?[$new("th",((u=u.split(/(\n)/))[0]=$new("b",u[0]))&&u),$new("td",d.split(/({.+?})/).map(n))]:$new("br")),s='...when the "popup shows" option is "automatically"',c={"data-start-auto":""};return[$new("style#_cssSetup",CSS_SETUP),$new("style#_css"),$new("main#mpiv-setup",[$new("#_mover"),$new("#_x","x"),$new("ul#_ul.column",[$new("details",{style:"order:1; padding-top: .5em;"},[$new("summary",{style:"cursor: pointer"},$new("b","Help & hotkeys...")),$new("#_usage",[$new("table",[["Activate","hover the target"],["Deactivate","move cursor off target, or click, or zoom out fully"],["Ignore target","hold {Shift} \u23F5 hover the target \u23F5 release the key"],["Freeze popup","hold {Shift} \u23F5 leave the target \u23F5 release the key"],[`Force-activate
(videos or small pics)`,"hold {Ctrl} \u23F5 hover the target \u23F5 release the key"]].map(l)),$new("table",[["Start zooming",`configurable (automatic or via right-click)
or tap {Shift} while popup is visible`],["Zoom","mouse wheel"],[],["Rotate",'{L} {r} for "left" or "right"'],["Flip/mirror",'{h} {v} for "horizontal" or "vertical"'],[`Previous/next
(in album)`,"mouse wheel, {j} {k} or {\u2190} {\u2192} keys"]].map(l)),$new("table",[["Antialiasing","{a}"],["Caption in info","{c}"],["Download","{d}"],["Fullscreen","{f}"],["Info","{i}"],["Mute","{m}"],["Night mode","{n}"],["Open in tab","{t}"]].map(l))])]),$new("li.options.stretch",[a("Popup shows on","start",{context:"Right-click / \u2261 / Ctrl",contextMK:"Right-click / \u2261",contextM:"Right-click",contextK:{textContent:"\u2261 key",title:"\u2261 is the Menu key (near the right Ctrl)"},ctrl:"Ctrl",auto:"automatically"}),$new("label",{title:s,...c},["after, sec",r("delay","seconds",.05,10,.05,"number")]),$new("label",{title:"(if the full version of the hovered image is ...% larger)"},["if larger, %",r("scale",null,0,100,1,"number")]),a("Zoom activates on","zoom",{context:"Right click / Shift",wheel:"Wheel up / Shift",shift:"Shift",auto:"automatically"}),a("...and zooms to","fit",{all:"fit to window",large:"fit if larger",no:"100%","":{textContent:"custom",title:"Use custom scale factors"}})]),$new("li.options",[$new("label",["Zoom step, %",r("zoomStep",null,100,400,1,"number")]),a("When fully zoomed out:","zoomOut",{stay:"stay in zoom mode",auto:"stay if still hovered",unzoom:"undo zoom mode",close:"close popup"}),$new("label",{style:"flex: 1",title:`
              Scale factors to use when \u201Czooms to\u201D selector is set to \u201Ccustom\u201D.
              0 = fit to window,
              0! = same as 0 but also removes smaller values,
              * after a value marks the default zoom factor, for example: 1*
              The popup won't shrink below the image's natural size or window size for bigger mages.
              ${t}
            `.trim().replace(/\n\s+/g,"\r")},["Custom scale factors:",$new("input#scales",{placeholder:t})])]),$new("li.options.row",[$new([i("Centered*","center","...or try to keep the original link/thumbnail unobscured by the popup"),i("Preload on hover*","preload","Provides smoother experience but increases network traffic"),i("Require Ctrl key for video*","videoCtrl",s,c),i("Mute videos*","mute",'Hotkey: "m" in the popup'),i("Keep playing video*","keepVids","...until you press Esc key or click elsewhere"),i("Keep preview on blur*","keepOnBlur","i.e. when mouse pointer moves outside the page")]),$new([i("Show complete image*","waitLoad","...or immediately show a partial image while still loading"),i("Shadow only when complete*","uiShadowOnLoad","...to avoid showing the semi-transparent background while still loading from a slow site"),$new("div.flex",{style:"align-items:center"},[i("Info: show for","uiInfo",'Hotkey: "i" (or hold "Shift") in the popup'),$new("input#uiInfoHide",{min:1,step:"any",type:"number"}),"sec"]),i("Info: only once*","uiInfoOnce","...or every time the info changes"),i("Info: caption*","uiInfoCaption",'Hotkey: "c" in the popup'),i("Fade-in transition","uiFadein"),i("Fade-in transition in gallery","uiFadeinGallery")]),$new([i("Night mode*","night",'Hotkey: "n" in the popup'),i("Run in image tabs","imgtab"),i("Spoof hotlinking*","xhr","Disable only if you spoof the HTTP headers yourself"),i("Set status on <html>*","globalStatus","Causes slowdowns so don't enable unless you explicitly use it in your custom CSS"),i("Auto-start switch in menu*","startAltShown","Show a switch for 'auto-start' mode in userscript manager menu")])]),$new("li.options.stretch",[$new("label",["Background",$new("span",[$new("input#uiBackgroundColor",{type:"color"}),$new("u"),r("uiBackgroundOpacity","Opacity: $%")])]),$new("label",["Border color, opacity, size",$new("span",[$new("input#uiBorderColor",{type:"color"}),$new("u"),r("uiBorderOpacity","Opacity: $%"),r("uiBorder","Border size: $px",0,20)])]),$new("label",["Shadow color, opacity, size",$new("span",[$new("input#uiShadowColor",{type:"color"}),$new("u"),r("uiShadowOpacity","Opacity: $%"),r("uiShadow",`Shadow blur radius: $px
"0" disables the shadow.`,0,20)])]),$new("label",["Padding",$new("span",r("uiPadding","Padding: $px"))]),$new("label",["Margin",$new("span",r("uiMargin","Margin: $px"))])]),$new("li",[o("Custom CSS:",`${e}Custom-CSS`)," e.g. ",$new("b","#mpiv-popup { animation: none !important }"),o("View the built-in CSS","",{id:"_reveal",tabIndex:0,style:"float: right",title:"You can copy parts of it to override them in your custom CSS"}),$new(".column",[$new("textarea#css",{spellcheck:!1}),$new("textarea#_cssApp",{spellcheck:!1,hidden:!0,readOnly:!0,rows:30})])]),$new("li.flex",{style:"justify-content: space-between;"},[$new("div",o("Custom host rules:",`${e}Custom-host-rules`)),$new("div",{style:"white-space: pre-line"},["To disable, put any symbol except ",$new("code","a..z 0..9 - ."),`
in "d" value, for example `,$new("code",'"d": "!foo.com"')]),$new("div",$new("input#_search",{type:"search",placeholder:"Search",style:"width: 10em; margin-left: 1em"}))]),$new("li",{style:"margin-left: -3px; margin-right: -3px; overflow-y: auto; padding-left: 3px; padding-right: 3px;"},[$new("div#_rules.column",$new("textarea",{spellcheck:!1,rows:1}))]),$new("li#_rules2")]),$new("div.flex",[$new("button#_ok",{accessKey:"o"},"OK"),$new("button#_apply",{accessKey:"a"},"Apply"),$new("button#_cancel","Cancel"),$new("a",{href:`${e}Rules`,style:"margin: 0 auto"},$new("button#_install",{style:"color: inherit"},"Find rule...")),$new("button#_import","Import"),$new("button#_export",{style:"margin: 0"},"Export"),$new("div#_exportNotification",{hidden:!0},"Copied to clipboard")])])]}var elSetup,RULE,UI,blankRuleElement,root,searchValue;async function setup({rule:e}={}){if(!isFunction(doc.body.attachShadow)){alert(`Cannot show MPIV config dialog: the browser is probably too old.
You can edit the script's storage directly in your userscript manager.`);return}RULE||(RULE=Symbol("rule"));let t,o,i=0,n=0,r=0,a=0;UI||(UI=new Proxy({},{get:(p,m)=>root.getElementById(m)})),elSetup||l(),elSetup.parentElement!==doc.body&&(s(await load({save:!0})),doc.body.append(elSetup)),e&&x(e);function l(){elSetup=$new("div",{contentEditable:!0}),root=elSetup.attachShadow({mode:"open"}),root.append(...createSetupElement()),c()}function s(p){t=p,y(),C(),_(),requestAnimationFrame(()=>{UI.css.style.minHeight=clamp(UI.css.scrollHeight,40,elSetup.clientHeight/4)+"px"})}function c(){UI._mover.onmousedown=g=>{g.button||eventModifiers(g)||(o||(o=UI._cssSetup.sheet,o.insertRule(":host {}"),o=o.cssRules[1]),addEventListener("mousemove",m,!0),addEventListener("mouseup",h,!0),addEventListener("keydown",w,!0),i=g.x-r,n=g.y-a,$css(o,{opacity:.75}))},UI._apply.onclick=UI._cancel.onclick=UI._ok.onclick=UI._x.onclick=u,UI._export.onclick=g=>{dropEvent(g),setClipboard(stringify(d(),null,"  ")),UI._exportNotification.hidden=!1,setTimeout(()=>UI._exportNotification.hidden=!0,1e3)},UI._import.onclick=g=>{dropEvent(g);const S=prompt("Paste settings:");S&&s(create({data:S}))},UI._install.onclick=setupRuleInstaller;const p=UI._cssApp;UI._reveal.onclick=g=>{g.preventDefault(),p.hidden=!p.hidden,p.hidden||(p.value||(updateStyles(),p.value=globalStyle.trim(),p.setSelectionRange(0,0)),p.focus())},UI.start.onchange=function(){UI["mpiv-setup"].dataset.start=this.value},UI.xhr.onclick=({target:g})=>g.checked||confirm($propUp(g,"title"));for(const g of $$('[type="color"]',root))g.oninput=k,g.elSwatch=g.nextElementSibling,g.elOpacity=UI[g.id.replace("Color","Opacity")],g.elOpacity.elColor=g;function m({x:g,y:S}){g=r=clamp(g-i,-innerWidth+CSS_SETUP_X*4,elSetup.clientWidth-CSS_SETUP_X),S=a=clamp(S-n,0,innerHeight-CSS_SETUP_X*3),$css(o,{transform:`translate(${g}px, ${S}px)`}),UI._ul.style.maxHeight=`calc(100vh - ${CSS_SETUP_MAX_Y+S-CSS_SETUP_X}px)`}function h(){removeEventListener("mousemove",m,!0),removeEventListener("mouseup",h,!0),removeEventListener("keydown",w,!0),$css(o,{opacity:""})}function w(g){g.key==="Escape"&&!eventModifiers(g)&&(g.stopPropagation(),m({x:i,y:n}),h())}function k(){this.elSwatch.style.setProperty("--color",getUiColor(this.value,this.elOpacity.valueAsNumber))}for(const g of $$('[type="range"]',root))g.oninput=M,g.onblur=E,g.addEventListener("focusin",z);function E(g){this.elEdit&&g.relatedTarget!==this.elEdit&&this.elEdit.onblur(g)}function z(){if(this.elEdit)return;const{min:g,max:S,step:O,value:R}=this;this.elEdit=$new("input",{value:R,min:g,max:S,step:O,className:"range-edit",style:`left: ${this.offsetLeft}px; margin-top: ${this.offsetHeight+1}px`,type:"number",elRange:this,onblur:A,oninput:L}),this.insertAdjacentElement("afterend",this.elEdit)}function M(){this.title=(this.dataset.title||"").replace("$",this.value),this.elColor&&this.elColor.oninput(),this.elEdit&&(this.elEdit.valueAsNumber=this.valueAsNumber)}function A(g){g.relatedTarget!==this.elRange&&(this.remove(),this.elRange.elEdit=null)}function L(){this.elRange.valueAsNumber=this.valueAsNumber,this.elRange.oninput()}root.addEventListener("keydown",g=>!g.altKey&&!g.metaKey&&g.stopPropagation(),!0)}function u(p){const m=this.id==="_apply";if(p&&(this.id==="_ok"||m)&&(setCfg(t=d({save:!0,clone:m})),init2(),reRegisterAlt(),m))return C();$remove(elSetup),elSetup=null}function d({save:p,clone:m}={}){let h={};for(const w of $$("input[id], select[id]",root))h[w.id]=w.type==="checkbox"?w.checked:w.type==="number"||w.type==="range"?w.valueAsNumber:w.value||"";return Object.assign(h,{css:UI.css.value.trim(),delay:UI.delay.valueAsNumber*1e3,hosts:f(),scale:clamp(UI.scale.valueAsNumber/100,0,1)+1,scales:UI.scales.value.trim().split(/[,;]*\s+/).map(w=>w.replace(",",".")).filter(w=>!isNaN(parseFloat(w)))}),m&&(h=JSON.parse(stringify(h))),create({data:h,save:p})}function f(){return[...UI._rules.children].map(p=>[p.value.trim(),p[RULE]]).sort((p,m)=>p[0]<m[0]?-1:p[0]>m[0]?1:0).map(([p,m])=>m||p).filter(Boolean)}function v({target:p}){let m,h,w;const k=p.previousElementSibling;if(p.value){m=parse(p.value),h=m instanceof Error&&(m.message||String(m));const E=!h&&m&&typeof m.d=="string"&&!/^[-.a-z0-9]*$/i.test(m.d);w=[E&&'Disabled due to invalid characters in "d"',h].filter(Boolean).join(`
`),p.classList.toggle("invalid-domain",E),p.classList.toggle("matching-domain",!!m.d&&hostname.includes(m.d)),k||p.insertAdjacentElement("beforebegin",blankRuleElement.cloneNode())}else k&&(k.focus(),p.remove());p[RULE]=!h&&m,p.title=w,p.setCustomValidity(h||"")}async function b({target:p,relatedTarget:m}){if(p!==this){if(await new Promise(setTimeout),p[RULE]&&p.rows<2){let h=p.selectionStart;const w=p.value=format(p[RULE],{expand:!0});h+=w.slice(0,h).match(/^\s*/gm).reduce((k,E)=>k+E.length,0),p.setSelectionRange(h,h),p.rows=w.match(/^/gm).length}this.contains(m)||(m=[...$$('[style*="height"]',this)].find(h=>h!==p))}}function x(p){const m=UI._rules.children;let h=[...m].find(k=>deepEqual(k[RULE],p));if(!h){h=m[0],h[RULE]=p,h.value=format(p),h.hidden=!1;const k=Math.max(0,f().indexOf(p));m[k].insertAdjacentElement("afterend",h),m[0].insertAdjacentElement("beforebegin",blankRuleElement.cloneNode())}const w=h.getBoundingClientRect();(w.bottom<0||w.bottom>h.parentNode.offsetHeight)&&h.scrollIntoView(),h.classList.add("highlight"),h.addEventListener("animationend",()=>h.classList.remove("highlight"),{once:!0}),h.focus()}function _(){const p=UI._rules;p.addEventListener("input",v),p.addEventListener("focusin",b),p.addEventListener("paste",b),blankRuleElement||(blankRuleElement=p.firstElementChild.cloneNode()),blankRuleElement.nextElementSibling&&(p.textContent="",p.appendChild(blankRuleElement.cloneNode()));for(const h of t.hosts||[]){const w=blankRuleElement.cloneNode();w.value=typeof h=="string"?h:format(h),p.appendChild(w),v({target:w})}const m=UI._search;m.oninput=()=>{searchValue=m.value;const h=m.value.toLowerCase();for(const w of p.children)w.hidden=h&&!w.value.toLowerCase().includes(h)},(m.value=searchValue||"")&&m.oninput()}function C(){UI.scales.value=t.scales.join(" ").trim()||DEFAULTS.scales.join(" "),UI._css.textContent=getCss(cfg)}function y(){for(const p of $$("input[id], select[id], textarea[id]",root))p.id in t&&(p[p.type==="checkbox"?"checked":"value"]=t[p.id]);for(const p of $$('input[type="range"]',root))p.oninput();for(const p of $$('a[href^="http"]',root))Object.assign(p,{target:"_blank",rel:"noreferrer noopener external"});UI.delay.valueAsNumber=t.delay/1e3,UI.scale.valueAsNumber=Math.round(clamp(t.scale-1,0,1)*100),UI.start.onchange()}}function setupClickedRule(e){let t;const o=e.target.closest("blockquote, code, pre");o&&!e.button&&!eventModifiers(e)&&(t=fromElement(o))&&(dropEvent(e),setup({rule:t}))}async function setupRuleInstaller(e){dropEvent(e);const t=UI._rules2;this.disabled=!0,this.textContent="Loading...";let o;try{o=i(await getDoc(this.parentElement.href)),this.textContent="Rules loaded.";const s=$new("select",{size:8,style:"width: 100%",ondblclick:u=>u.target!==s&&l(u),onkeyup:u=>u.key==="Enter"&&l(u)},o.map(r)),c=s.selectedIndex=n();t.append($new("div#_installHint",["Double-click the rule (or select and press Enter) to add it. ","Click ",$new("code","Apply")," or ",$new("code","OK")," to confirm."]),s),c&&requestAnimationFrame(()=>{const u=s.selectedOptions[0].offsetTop-s.offsetTop;s.scrollTo(0,u-s.offsetHeight/2)}),s.focus()}catch(s){t.textContent="Error loading rules: "+(s.message||s)}function i({doc:s}){return[...$$("#wiki-body tr",s)].map(c=>[c.cells[0].textContent.trim(),fromElement(c.cells[1])]).filter(([c,u])=>c&&u&&(!u.d||hostname.includes(u.d))).sort(([c],[u])=>(c=c.toLowerCase())<(u=u.toLowerCase())?-1:c>u?1:0)}function n(){const s=`.${hostname}.`;let c=0,u=0,d=0;for(const[f,{d:v}]of o){let b=!!(v&&hostname.includes(v))*10;for(const x of f.toLowerCase().split(/[^a-z\d.-]+/i))b+=s.includes(`.${x}.`)&&x.length;b>c&&(c=b,u=d),d++}return u}function r([s,c]){return $new("option",{textContent:s,title:format(c,{expand:!0}).replace(/^{|\s*}$/g,"").split(`
`).slice(0,12).map(a).filter(Boolean).join(`
`)})}function a(s,c,u){return c===9&&u.length>10?"...":c>10?"":(s.length>100?s.slice(0,100)+"...":s).replace(/^\s/,"")}function l(s){eventModifiers(s)||setup({rule:o[s.currentTarget.selectedIndex][1]})}}var ctrl,hoverNode,hoverEvent,hoverNodeOut,hoverStart,hoverTimer,ignoreKeyHeld;function clearHoverData(){hoverNode=hoverNodeOut=hoverEvent=null}var setCtrl=e=>ctrl=e,SETTLE_TIME=50,WHEEL_EVENT="onwheel"in doc?"wheel":"mousewheel";function onMouseOver(e){let t=e.target;ignoreKeyHeld=e.shiftKey,!(inEmbed&&relayEmbedEvent(e)||!isEnabled||e.shiftKey||ai.zoomed||t===ai.popup||t===doc.body||t===doc.documentElement||t===elSetup||ai.gallery&&ai.rectHovered||!canClose())&&(t.shadowRoot&&(t=pierceShadow(t,e.clientX,e.clientY)),hoverEvent=e,hoverNode=t,hoverNodeOut=null,hoverStart=now(),hoverTimer||(hoverTimer=setTimeout(onMouseOverThrottled,SETTLE_TIME)),t.addEventListener("mouseout",onMouseOutThrottled))}function onMouseOverThrottled(e){if(!hoverNode)return;if(hoverNode===hoverNodeOut)return clearHoverData();const t=e?0:hoverStart+SETTLE_TIME-now();if(hoverTimer=t>10&&setTimeout(onMouseOverThrottled,t))return;rules||init2();const i=adaptiveFind(hoverNode);i&&i.url&&i.node!==ai.node&&activate(i,hoverEvent),clearHoverData()}function onMouseOut(e){!e.relatedTarget&&!cfg.keepOnBlur&&!e.shiftKey&&canClose()&&deactivate()}function onMouseOutThrottled(){hoverNode&&(hoverNodeOut=this),this.removeEventListener("mouseout",onMouseOutThrottled),hoverTimer=0}function onMouseOutShadow(e){const t=e.target.shadowRoot;t&&(t.removeEventListener("mouseover",onMouseOver),t.removeEventListener("mouseout",onMouseOutShadow))}function onMouseMove(e){if(trackMouse(e),!e.shiftKey){if(!ai.zoomed&&!ai.rectHovered&&canClose())deactivate();else if(ai.zoomed){move();const{cx:t,cy:o,view:{w:i,h:n}}=ai,r=i/6,a=n/6,l=t<r||t>i-r||o<a||o>n-a;set2(`${l?"+":"-"}edge`)}}}function onMouseDown({shiftKey:e,button:t,target:o}){!t&&o===ai.popup&&ai.popup.controls&&(e||!canClose())?ai.controlled=ai.zoomed=!0:t===2||e||(deactivate({wait:!0}),doc.addEventListener("mouseup",enable,{once:!0}))}function onMouseScroll(e){const t=(e.deltaY||-e.wheelDelta)<0?1:-1;if(ai.zoomed)zoomInOut(t);else if(ai.gNum>1&&ai.popup)next(-t);else if(cfg.zoom==="wheel"&&t>0&&ai.popup)toggleZoom();else if(canClose()){deactivate();return}dropEvent(e)}function onKeyDown(e){const t=describeKey(e),o=ai.popupShown;if(!o&&t==="^Control"&&(addEventListener("keyup",onKeyUp,!0),ctrl=!0),!o&&t==="^ContextMenu")return onContext.call(this,e);if(!(!o||e.repeat)){switch(t){case"+Shift":if(ai.shiftKeyTime)return;ai.shiftKeyTime=now(),set2("+shift"),cfg.uiInfo&&show(1),isVideo(o)&&(o.controls=!0);return;case"KeyA":o.toggleAttribute(NOAA_ATTR);break;case"ArrowRight":case"KeyJ":next(1);break;case"ArrowLeft":case"KeyK":next(-1);break;case"KeyC":ai.bar.firstChild?(setText(""),hide(0)):(setText(ai.barText),show(2));break;case"KeyD":saveFile();break;case"KeyF":o!==document.fullscreenElement?o.requestFullscreen():document.exitFullscreen();break;case"KeyH":case"KeyV":case"KeyL":case"KeyR":if(!o)return;if(t==="KeyH"||t==="KeyV"){const i=!!(ai.rotate%180)^t==="KeyH"?"flipX":"flipY";ai[i]=!ai[i]}else ai.rotate=((ai.rotate||0)+90*(t==="KeyL"?-1:1)+360)%360;updateDetails(),move();break;case"KeyI":(ai.barShown?hide:show)(2);break;case"KeyM":isVideo(o)&&(o.muted=!o.muted);break;case"KeyN":ai.night=o.classList.toggle("mpiv-night");break;case"KeyT":openInTab(tabFixUrl()||o.src),deactivate();break;case"Minus":case"NumpadSubtract":ai.zoomed?zoomInOut(-1):toggleZoom();break;case"Equal":case"NumpadAdd":ai.zoomed?zoomInOut(1):toggleZoom();break;case"Escape":deactivate({wait:!0});break;case"!Alt":return;default:deactivate({wait:!0});return}dropEvent(e)}}function onKeyUp(e){const t=ai.popupShown||!1;e.key==="Control"&&(t||removeEventListener("keyup",onKeyUp,!0),setTimeout(()=>ctrl=!1)),t&&e.key==="Shift"&&ai.shiftKeyTime?(set2("-shift"),cfg.uiInfo&&hide(1),t.controls&&(t.controls=!1),ai.controlled||!isFF&&now()-ai.shiftKeyTime>500?ai.controlled=!1:t&&(ai.zoomed||ai.rectHovered!==!1)?toggleZoom():deactivate({wait:!0}),ai.shiftKeyTime=0):describeKey(e)==="Control"&&!t&&!ignoreKeyHeld&&(cfg.start==="ctrl"||cfg.start==="context"||ai.rule.manual)&&(dropEvent(e),hoverEvent&&(hoverEvent=e,onMouseOverThrottled(!0)),ai.node&&(ai.force=!0,start()))}function onContext(e){if(ignoreKeyHeld)return;const t=ai.popupShown;cfg.zoom==="context"&&t&&toggleZoom()?dropEvent(e):!t&&(!cfg.videoCtrl||!isVideo(ai.node)||ctrl)&&(cfg.start==="context"||cfg.start==="contextMK"||cfg.start==="contextM"&&e.button===2||cfg.start==="contextK"&&e.button!==2||cfg.start==="auto"&&ai.rule.manual)?(ai.node||(hoverEvent||onMouseOver(e),onMouseOverThrottled(!0)),ai.node&&(ai.force=!0,start(),dropEvent(e))):t&&setTimeout(deactivate,SETTLE_TIME,{wait:!0})}function onVisibility(){ctrl=!1}function pierceShadow(e,t,o){for(let i;i=e.shadowRoot;){i.addEventListener("mouseover",onMouseOver,{passive:!0}),i.addEventListener("mouseout",onMouseOutShadow);const n=i.elementFromPoint(t,o);if(!n||n===e)break;e=n}return e}function toggle2(e){const t=e?"addEventListener":"removeEventListener",o={passive:!0,capture:!0};window[t]("mousemove",onMouseMove,o),window[t]("mouseout",onMouseOut,o),window[t]("mousedown",onMouseDown,o),window[t]("keyup",onKeyUp,!0),window[t](WHEEL_EVENT,onMouseScroll,{passive:!1,capture:!0}),ai.node.removeEventListener("mouseout",onMouseOutThrottled)}function trackMouse(e){var t;const o=ai.cx=e.clientX,i=ai.cy=e.clientY,n=(t=ai).rect||(t.rect=rect());ai.rectHovered=n?o>n.left-2&&o<n.right+2&&i>n.top-2&&i<n.bottom+2:!1}var ai={rule:{}},cfg,isEnabled=!0,isImageTab=!1,timerProgress,setCfg=e=>cfg=e;function activate(e,t){const{match:o,node:i,rule:n,url:r}=e,a=cfg.start==="auto",l=cfg.videoCtrl&&isVideo(i);elSetup&&console.info({node:i,rule:n,url:r,match:o}),!(a&&l&&!ctrl)&&(ai.node&&deactivate(),ai=e,ai.force=ctrl,ai.gNum=0,ai.zooming=cfg.css.includes("mpiv-zooming"),a&&suppressTooltip(),updateViewSize(),setCtrl(!1),toggle2(!0),trackMouse(t),ai.force&&(a||cfg.start==="ctrl"||cfg.start==="context")?start():(a||cfg.preload)&&!l&&!n.manual?belate(a):set2("ready"))}function belate(e){cfg.preload?(ai.preloadStart=e?now():-1,start(),set2("+preloading")):ai.timer=setTimeout(start,cfg.delay)}function checkProgress({start:e}={}){const t=ai.popup;if(!t||ai.committed)return;const o=ai.nwidth=t.naturalWidth||t.videoWidth||ai.popupLoaded&&innerWidth/2,i=ai.nheight=t.naturalHeight||t.videoHeight||ai.popupLoaded&&innerHeight/2;if(i)return canCommit(o,i);e&&(clearInterval(timerProgress),timerProgress=setInterval(checkProgress,150))}var canClose=(e=ai.popup)=>!e||(isVideo(e)?!cfg.keepVids:document.fullscreenElement!==e);function canCommit(e,t){if(!ai.force&&ai.rect&&!ai.gItems&&Math.max(e/(ai.rect.width||1),t/(ai.rect.height||1))<cfg.scale)return deactivate(),!1;stopTimers();let o=ai.preloadStart;if(!(o<0&&!ai.force||!ai.popup))return o>0&&(o+=cfg.delay-now())>0?ai.timer=setTimeout(checkProgress,o):(!e||!t)&&(ai.urls||[]).length?handleError({type:"error"}):(commit(),ai.committed=!0),!0}async function commit(){const e=ai.popupShown=ai.popup,t=cfg.waitLoad&&isFunction(e.decode);if(t&&(await e.decode(),e!==ai.popup))return;set2("-preloading"),updateStyles(),measurePopup(),(!(cfg.zoom==="auto"||isImageTab&&cfg.imgtab)||toggleZoom({keepScale:!0})===void 0)&&move(),updateName(),updateDetails(),set2(!ai.popupLoaded&&"loading"),ai.large=ai.nwidth>e.clientWidth+ai.extras.w||ai.nheight>e.clientHeight+ai.extras.h,ai.large&&(set2("+large"),isFF&&e.complete&&!t&&(e.style.backgroundImage=`url('${e.src}')`)),ai.preloadStart<0&&isFunction(e.play)&&e.play().catch(now)}function deactivate({wait:e}={}){stopTimers(!0),ai.req&&tryCatch(ai.req.abort),ai.tooltip&&(ai.tooltip.node.title=ai.tooltip.text),set2(!1),set(!1),toggle2(!1),destroy(),e&&(isEnabled=!1,setTimeout(enable,200)),ai={rule:{}}}function enable(){isEnabled=!0}function handleError(e,t=ai.rule){if(t&&t.onerror==="skip")return;if(ai.imageUrl&&!ai.xhr&&!ai.imageUrl.startsWith(location.origin+"/")&&location.protocol==="https:"&&init){create3(ai.imageUrl,ai.pageUrl,e);return}const o=formatError(e,t);(!t||!ai.urls||!ai.urls.length)&&console.warn(...o),ai.urls&&ai.urls.length?(ai.url=ai.urls.shift(),ai.url?(ai.committed=!1,stopTimers(),startSingle()):deactivate()):ai.node&&(set2("error"),set(o.message,"error"))}async function init3(){cfg=await load({save:!0});let{body:e}=doc;e||await new Promise(o=>new MutationObserver((i,n)=>(e=doc.body)&&o(n.disconnect())).observe(document,{subtree:!0,childList:!0}));const t=e.firstElementChild;t&&(isImageTab=t===e.lastElementChild&&t.matches("img, video"),isEnabled=cfg.imgtab||!isImageTab),window!==top?initEmbed():registerMenuCommand&&(registerMenuCommand("MPIV: configure",setup),registerAlt()),addEventListener("mouseover",onMouseOver,!0),addEventListener("contextmenu",onContext,!0),addEventListener("keydown",onKeyDown,!0),addEventListener("visibilitychange",onVisibility,!0),addEventListener("blur",onVisibility,!0),["greasyfork.org","github.com"].includes(hostname)&&addEventListener("click",setupClickedRule,!0),addEventListener("message",onMessage,!0)}function onMessage(e){let{data:t}=e;if(typeof t=="string")if(t===getViewSize){e.stopImmediatePropagation();for(const o of doc.getElementsByTagName("iframe"))if(o.contentWindow===e.source){const i=frameSize(o,window).join(":");e.source.postMessage(`${viewSize}:${i}`,"*");return}}else t.startsWith(instaEmbed)&&(t=tryJSON(t.slice(instaEmbed.length)))&&t.width>0&&t.height>0&&onEmbedMessage(e,t)}function onMessageChild(e){if(e.source===parent&&typeof e.data=="string"&&e.data.startsWith(viewSize)){e.stopImmediatePropagation(),removeEventListener("message",onMessageChild,!0);const[t,o,i,n]=e.data.split(":").slice(1).map(parseFloat);t&&o&&(ai.view={w:t,h:o,x:i,y:n})}}function start(){updateStyles(),ai.gallery?startGallery():startSingle()}function startSingle(){if(loading(),ai.force&&ai.preloadStart<0){commit();return}ai.imageUrl=null,ai.rule.follow&&!ai.rule.q&&!ai.rule.s?findRedirect():ai.rule.q&&!isArray(ai.urls)?startFromQ():(create3(ai.url),runC())}async function startFromQ(){try{const{responseText:e,doc:t,finalUrl:o}=await getDoc(ai.url),i=runQ(e,t,o);if(!i){handleError(['The "q" rule did not produce any URL.',`
Remote doc: %o`,t]);return}if(isFollowableUrl(i,ai.rule)){const n=find(i,ai.node,{noHtml:!0});if(!n||!n.url)throw`Couldn't follow URL: ${i}`;Object.assign(ai,n),startSingle()}else create3(i,o),runC(e,t)}catch(e){handleError(e)}}async function startGallery(){loading();try{const e=ai.url,t=await getDoc(ai.rule.s!=="gallery"&&e),o=await new Promise(i=>{const n=ai.gallery(t.responseText,t.doc,t.finalUrl,ai.match,ai.rule,ai.node,i);n!==void 0&&i(n)});if(ai.url!==e)return;if(ai.gNum=o.length,ai.gItems=o.length&&o,ai.gItems){const i=o.index;ai.gIndex=i>=0&&o[i]?+i:findIndex(typeof i=="string"?i:ai.url),setTimeout(next)}else throw"Empty gallery"}catch(e){handleError(e)}}function stopTimers(e){for(const t of["timer","timerStatus",e&&"timerBar"])clearTimeout(ai[t]);clearInterval(timerProgress)}function suppressTooltip(){for(const e of[ai.node.parentNode,ai.node,ai.node.firstElementChild]){const t=(e||0).title;if(t&&t!==e.textContent&&!doc.title.includes(t)&&!/^https?:\S+$/.test(t)){ai.tooltip={node:e,text:t},e.title="";break}}}init3();
