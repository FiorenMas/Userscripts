// ==UserScript==
// @name Youtube Tools All in one local download mp3 mp4 HIGT QUALITY return dislikes and more
// @name:en Youtube Tools All in one local download mp3 mp4.
// @homepage     https://github.com/DeveloperMDCM/
// @version      2.5.10
// @author       DeveloperMDCM
// @match        *://www.youtube.com/*
// @exclude      *://music.youtube.com/*
// @exclude      *://*.music.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @grant        GM_info
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @run-at       document-end
// @grant        GM_registerMenuCommand
// @connect      en.loader.to
// @connect      loader.to
// @connect      p.savenow.to
// @connect      savenow.to
// @connect      p.lbserver.xyz
// @connect      lbserver.xyz
// @connect      dubs.io
// @connect      *
// @require      https://cdn.jsdelivr.net/npm/izitoast@1.4.0/dist/js/iziToast.min.js
// @compatible chrome
// @compatible firefox
// @compatible opera
// @compatible safari
// @compatible edge
// @license MIT
// @namespace https://github.com/DeveloperMDCM/
// @keywords youtube, tools, download, mp3, mp4, hi-quality, return, dislikes, audio free, download mp3, download mp4, audio mp3, audio mp4, audio download, audio, free download, free audio, download audio, download free, hi quality, high quality, best quality, best audio quality, best free audio quality, best free quality, best audio free quality, best audio free, best free audio, best free
// @downloadURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/Youtube20Tools20All20in20one20local20download20mp320mp420HIGT20QUALITY20return20dislikes20and20more.user.js
// @updateURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/Youtube20Tools20All20in20one20local20download20mp320mp420HIGT20QUALITY20return20dislikes20and20more.meta.js
// ==/UserScript==
(function(){"use strict";let de=document.location.href;const ze=!!globalThis.__YT_TOOLS_EXTENSION__,f=e=>document.querySelector(e),s=e=>document.getElementById(e),J=e=>document.querySelectorAll(e),ve=(e,t)=>document.createElement(e),P=(e,t)=>document.documentElement.style.setProperty(e,t),Ao=e=>document.body.appendChild(e),wt="https://returnyoutubedislikeapi.com/Votes?videoId=",Io="https://translate.googleapis.com/translate_a/t";let xe="#0c0c0c",we="#ffffff",ke="#ff0000";const lt="https://greasyfork.org/es/scripts/460680-youtube-tools-all-in-one-local-download-mp3-mp4-higt-quality-return-dislikes-and-more",Xn="https://p.savenow.to/ajax/download.php?copyright=0&allow_extended_duration=1&",Kt="dfcb6d76f2f6a9894gjkege8a4ab232222",Jt=["https://p.savenow.to","https://p.lbserver.xyz"],No="https://dubs.io/wp-json/tools/v1/download-video",zo="https://dubs.io/wp-json/tools/v1/status-video",Je={af:"Afrikaans",sq:"Albanian",am:"Amharic",ar:"Arabic",hy:"Armenian",az:"Azerbaijani",eu:"Basque",be:"Belarusian",bn:"Bengali",bs:"Bosnian",bg:"Bulgarian",ca:"Catalan",ceb:"Cebuano","zh-CN":"Chinese (Simplified)","zh-TW":"Chinese (Traditional)",co:"Corsican",hr:"Croatian",cs:"Czech",da:"Danish",nl:"Dutch",en:"English",eo:"Esperanto",et:"Estonian",fi:"Finnish",fr:"French",fy:"Frisian",gl:"Galician",ka:"Georgian",de:"German",el:"Greek",gu:"Gujarati",ht:"Haitian Creole",ha:"Hausa",haw:"Hawaiian",iw:"Hebrew",hi:"Hindi",hmn:"Hmong",hu:"Hungarian",is:"Icelandic",ig:"Igbo",id:"Indonesian",ga:"Irish",it:"Italian",ja:"Japanese",jw:"Javanese",kn:"Kannada",kk:"Kazakh",km:"Khmer",ko:"Korean",ku:"Kurdish",ky:"Kyrgyz",lo:"Lao",la:"Latin",lv:"Latvian",lt:"Lithuanian",lb:"Luxembourgish",mk:"Macedonian",mg:"Malagasy",ms:"Malay",ml:"Malayalam",mt:"Maltese",mi:"Maori",mr:"Marathi",mn:"Mongolian",my:"Myanmar (Burmese)",ne:"Nepali",no:"Norwegian",ny:"Nyanja (Chichewa)",ps:"Pashto",fa:"Persian",pl:"Polish",pt:"Portuguese",pa:"Punjabi",ro:"Romanian",ru:"Russian",sm:"Samoan",gd:"Scots Gaelic",sr:"Serbian",st:"Sesotho",sn:"Shona",sd:"Sindhi",si:"Sinhala",sk:"Slovak",sl:"Slovenian",so:"Somali",es:"Spanish",su:"Sundanese",sw:"Swahili",sv:"Swedish",tl:"Tagalog (Filipino)",tg:"Tajik",ta:"Tamil",te:"Telugu",th:"Thai",tr:"Turkish",uk:"Ukrainian",ur:"Urdu",uz:"Uzbek",vi:"Vietnamese",cy:"Welsh",xh:"Xhosa",yi:"Yiddish",yo:"Yoruba",zu:"Zulu"};let Te=null,Ue="dinamica",me=null,Be=null,Qe=null,ct=null,$=null,D=null,se=null,be=0,kt=null,ye=[],Ct=!1;const $o=.05,St=240,Le=St/90,dt="wave_visualizer_processed",g={dynamicStyleEl:null,dynamicCssLast:"",settingsLoaded:!1,bookmarkClickHandlerInitialized:!1,bookmarksPanelOpen:!1,continueWatching:{enabled:!1,map:null,flushT:null,boundVideo:null,boundVideoId:null,lastSaveAt:0,lastSavedTime:-1,lastKnownVideoId:null,navHandlerInitialized:!1,panelOpen:!1,clickHandlerInitialized:!1,pagehideHandlerInitialized:!1,handlers:null},shortsChannelName:{enabled:!1,observer:null,io:null,scanT:null,cache:new Map,inflight:new Map,fetchChain:Promise.resolve()},dislikesCache:{videoId:null,dislikes:null,ts:0},downloadClickHandlerInitialized:!1,transcriptClickHandlerInitialized:!1,transcriptPanelOpen:!1,shortsObserver:null,statsObserver:null,statsIntervalId:null,lockupCachedStatsObserver:null,lockupCachedStatsObserveTarget:null,lockupCachedStatsIntervalId:null,updateShortsViewsButton:function(){},updateShortsRatingButton:function(){},updateShortsDislikeButton:function(){},saveNowPow:{token:"",expiresAt:0}};function Bo(e){const t=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],o=[];for(let M=0;M<e.length;M++){const T=e.charCodeAt(M);if(T<128)o.push(T);else if(T<2048)o.push(192|T>>6,128|T&63);else if(T<55296||T>=57344)o.push(224|T>>12,128|T>>6&63,128|T&63);else{M++;const A=65536+((T&1023)<<10|e.charCodeAt(M)&1023);o.push(240|A>>18,128|A>>12&63,128|A>>6&63,128|A&63)}}const n=o.slice();for(n.push(128);n.length%64!==56;)n.push(0);const a=o.length*8;n.push(0,0,0,0,a>>>24&255,a>>>16&255,a>>>8&255,a&255);let l=1779033703,i=3144134277,c=1013904242,u=2773480762,v=1359893119,m=2600822924,C=528734635,p=1541459225;const w=new Array(64);for(let M=0;M<n.length;M+=64){for(let I=0;I<16;I++){const oe=M+I*4;w[I]=n[oe]<<24|n[oe+1]<<16|n[oe+2]<<8|n[oe+3]}for(let I=16;I<64;I++){const oe=(w[I-15]>>>7|w[I-15]<<25)^(w[I-15]>>>18|w[I-15]<<14)^w[I-15]>>>3,ge=(w[I-2]>>>17|w[I-2]<<15)^(w[I-2]>>>19|w[I-2]<<13)^w[I-2]>>>10;w[I]=w[I-16]+oe+w[I-7]+ge|0}let T=l,A=i,G=c,R=u,F=v,te=m,W=C,j=p;for(let I=0;I<64;I++){const oe=(F>>>6|F<<26)^(F>>>11|F<<21)^(F>>>25|F<<7),ge=F&te^~F&W,k=j+oe+ge+t[I]+w[I]|0,y=(T>>>2|T<<30)^(T>>>13|T<<19)^(T>>>22|T<<10),N=T&A^T&G^A&G,b=y+N|0;j=W,W=te,te=F,F=R+k|0,R=G,G=A,A=T,T=k+b|0}l=l+T|0,i=i+A|0,c=c+G|0,u=u+R|0,v=v+F|0,m=m+te|0,C=C+W|0,p=p+j|0}return[l,i,c,u,v,m,C,p].map(M=>("00000000"+(M>>>0).toString(16)).slice(-8)).join("")}function Qt({method:e="GET",url:t,headers:o={},data:n,timeout:a=1e4}){const l=typeof GM_xmlhttpRequest=="function"?GM_xmlhttpRequest:typeof GM<"u"&&typeof GM.xmlHttpRequest=="function"?GM.xmlHttpRequest.bind(GM):typeof globalThis.GM_xmlhttpRequest=="function"?globalThis.GM_xmlhttpRequest.bind(globalThis):null;return l?new Promise((i,c)=>{l({method:e,url:String(t),headers:o,data:n,timeout:a,anonymous:!0,onload:u=>i({status:Number(u.status)||0,responseText:u.responseText??"",finalUrl:u.finalUrl||u.final_url||String(t)}),onerror:()=>c(new Error("Network error")),ontimeout:()=>c(new Error("Request timeout"))})}):fetch(String(t),{method:e,headers:o,body:n}).then(async i=>({status:i.status,responseText:await i.text(),finalUrl:i.url||String(t)}))}async function Xe(e="https://p.savenow.to"){const t=g.saveNowPow||{token:"",expiresAt:0};if(g.saveNowPow=t,t.token&&t.expiresAt-3e4>Date.now())return t.token;try{const o=await Qt({method:"GET",url:`${e}/api/pow/challenge`,headers:{Accept:"application/json"},timeout:8e3});if(o.status<200||o.status>=300)return"";const n=JSON.parse(o.responseText||"{}"),a=String(n.salt||""),l=Number(n.difficulty)||0;if(!a||!l)return"";const i="0".repeat(l),c=4e3,u=Date.now();let v=null;for(let p=0;p<2e6;p++){if(Bo(`${a}:${p}`).startsWith(i)){v=String(p);break}if((p&1023)===0&&Date.now()-u>c)break}if(v==null)return"";const m=await Qt({method:"POST",url:`${e}/api/pow/verify`,headers:{Accept:"application/json","Content-Type":"application/json"},data:JSON.stringify({salt:n.salt,difficulty:n.difficulty,expires_at:n.expires_at,signature:n.signature,nonce:v}),timeout:8e3});if(m.status<200||m.status>=300)return"";const C=JSON.parse(m.responseText||"{}");return!C?.success||typeof C.token!="string"?"":(t.token=C.token,t.expiresAt=Number(C.expires_at)*1e3||Date.now()+300*1e3,t.token)}catch(o){return console.warn("SaveNow POW token failed",o),""}}g.ensureSaveNowPowToken=Xe;function Oo(e=""){if(!g.dynamicStyleEl){const t=document.createElement("style");t.id="yt-tools-mdcm-dynamic-style",document.head.appendChild(t),g.dynamicStyleEl=t}g.dynamicCssLast!==e&&(g.dynamicCssLast=e,g.dynamicStyleEl.textContent=e)}const ut=(()=>{let e=null;return()=>{g.settingsLoaded&&(clearTimeout(e),e=setTimeout(()=>{try{Vt()}catch(t){console.error("applySettings error:",t)}},120))}})();function _e(){const e=s("wave-visualizer-canvas");e&&(e.style.opacity="0",se&&(se.style.opacity="0"))}function Ze(){const e=s("wave-visualizer-canvas");me&&me.state==="suspended"&&me.resume(),e&&(e.style.opacity="1",se&&(se.style.opacity="1"))}function Y(e="info",t="",o=""){const n={success:"Success",error:"Error",info:"Information",warning:"Warning"};iziToast[e]({title:o||n[e]||"Notification",message:t,position:"bottomLeft"})}const Tt="YT_DOWNLOAD_HISTORY",Vo=12,pt="YT_DOWNLOAD_TOUR_SEEN";function Xt(){try{const e=GM_getValue(Tt,[]);if(Array.isArray(e))return e;if(typeof e=="string"){const t=JSON.parse(e||"[]");return Array.isArray(t)?t:[]}}catch{}return[]}function Zt(e){if(!e?.downloadUrl)return;const t=[e,...Xt().filter(o=>o.downloadUrl!==e.downloadUrl)].slice(0,Vo);GM_setValue(Tt,t);try{ft()}catch{}}function Ro(){GM_setValue(Tt,[]);try{ft()}catch{}}function Ho(e){try{return new Date(e).toLocaleString()}catch{return""}}function ft(){const e=document.getElementById("yt-download-history-panel");if(!e)return;const t=Xt();if(!t.length){e.innerHTML=`
        <div class="yt-dl-history-head">
          <strong>Download history</strong>
          <button type="button" class="yt-dl-history-clear" disabled>Clear</button>
        </div>
        <div class="yt-dl-history-empty">No downloads yet. Convert a video or audio file to see it here.</div>
      `;return}e.innerHTML=`
      <div class="yt-dl-history-head">
        <strong>Download history</strong>
        <button type="button" class="yt-dl-history-clear">Clear</button>
      </div>
      <div class="yt-dl-history-list">
        ${t.map((o,n)=>{const a=o.thumbnail?`<img class="yt-dl-history-thumb" src="${String(o.thumbnail).replace(/"/g,"&quot;")}" alt="" loading="lazy" />`:'<div class="yt-dl-history-thumb yt-dl-history-thumb--empty"></div>',l=String(o.title||"Untitled").replace(/</g,"&lt;"),i=[o.format,Ho(o.at)].filter(Boolean).join(" \xB7 ");return`
              <div class="yt-dl-history-item" data-index="${n}">
                ${a}
                <div class="yt-dl-history-meta">
                  <div class="yt-dl-history-title" title="${l}">${l}</div>
                  <div class="yt-dl-history-sub">${i.replace(/</g,"&lt;")}</div>
                </div>
                <button type="button" class="yt-dl-history-open" data-url="${String(o.downloadUrl||"").replace(/"/g,"&quot;")}" title="Open last link">
                  <i class="fa-solid fa-download"></i>
                </button>
              </div>
            `}).join("")}
      </div>
    `}function qo(e){const t=document.getElementById("yt-download-history-panel");t&&(ft(),e===!0?t.style.display="block":e===!1?t.style.display="none":t.style.display=t.style.display==="none"?"block":"none")}function mt(){const e=document.getElementById("yt-dl-tour");if(e){try{typeof e.__cleanup=="function"&&e.__cleanup()}catch{}e.remove()}}function eo(){mt();const e=[{selector:".containerButtons .btn1",title:"Download video",text:"Open the MP4 quality menu for the current video."},{selector:".containerButtons .btn2",title:"Download audio",text:"Open the audio format menu (MP3, M4A, FLAC, and more)."},{prepare:()=>{try{document.querySelector(".containerButtons .btn1")?.click()}catch{}},selector:".formulariodescarga:not(.ocultarframe) .selectcalidades",fallback:".formulariodescarga .selectcalidades",title:"Pick a quality",text:"Choose the quality or audio format, then the download card appears."},{prepare:()=>{const p=document.querySelector(".formulariodescarga .selectcalidades"),w=p?.querySelector('option[value="720"]')||p?.querySelector("option[value]");p&&w&&(p.value=w.value,p.dispatchEvent(new Event("change",{bubbles:!0})))},selector:"#descargando:not(.ocultarframe) .download-btn, #descargando.video .download-btn",fallback:"#descargando .download-btn",title:"Start the download",text:"Press Download and wait for the progress bar. Allow pop-ups so the file can open."},{selector:"#yt-dl-history-toggle",title:"Download history",text:"Reopen the last file link and see covers and titles from recent downloads."}];let t=0;const o=document.createElement("div");o.id="yt-dl-tour",o.innerHTML=`
      <div class="yt-dl-tour-backdrop"></div>
      <div class="yt-dl-tour-card">
        <div class="yt-dl-tour-step"></div>
        <strong class="yt-dl-tour-title"></strong>
        <p class="yt-dl-tour-text"></p>
        <div class="yt-dl-tour-actions">
          <button type="button" class="yt-dl-tour-skip">Skip</button>
          <button type="button" class="yt-dl-tour-next">Next</button>
        </div>
      </div>
      <div class="yt-dl-tour-highlight"></div>
    `,document.body.appendChild(o);const n=o.querySelector(".yt-dl-tour-highlight"),a=o.querySelector(".yt-dl-tour-title"),l=o.querySelector(".yt-dl-tour-text"),i=o.querySelector(".yt-dl-tour-step"),c=o.querySelector(".yt-dl-tour-next"),u=p=>Array.from(document.querySelectorAll(p)).find(M=>{const T=M.getBoundingClientRect(),A=window.getComputedStyle(M);return T.width>2&&T.height>2&&A.display!=="none"&&A.visibility!=="hidden"&&A.opacity!=="0"})||null,v=p=>{if(!p){n.style.display="none";return}const w=p.getBoundingClientRect();n.style.display="block",n.style.top=`${Math.max(0,w.top-8)}px`,n.style.left=`${Math.max(0,w.left-8)}px`,n.style.width=`${Math.max(36,w.width+16)}px`,n.style.height=`${Math.max(36,w.height+16)}px`},m=()=>{const p=e[t];try{typeof p.prepare=="function"&&p.prepare()}catch{}i.textContent=`Step ${t+1} of ${e.length}`,a.textContent=p.title,l.textContent=p.text,c.textContent=t===e.length-1?"Done":"Next";const w=()=>u(p.selector)||(p.fallback?u(p.fallback):null)||document.querySelector(p.selector)||(p.fallback?document.querySelector(p.fallback):null);let M=w();if(v(M),!!M){try{M.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"})}catch{}requestAnimationFrame(()=>{M=w(),v(M),setTimeout(()=>v(w()),180)})}};o.querySelector(".yt-dl-tour-skip").addEventListener("click",()=>{GM_setValue(pt,!0),mt()}),o.querySelector(".yt-dl-tour-backdrop").addEventListener("click",()=>{GM_setValue(pt,!0),mt()}),c.addEventListener("click",()=>{if(t>=e.length-1){GM_setValue(pt,!0),mt();return}t+=1,m()});const C=()=>v(u(e[t].selector)||(e[t].fallback?u(e[t].fallback):null)||document.querySelector(e[t].selector));m(),window.addEventListener("resize",C),window.addEventListener("scroll",C,!0),o.__cleanup=()=>{window.removeEventListener("resize",C),window.removeEventListener("scroll",C,!0)}}function Uo(){GM_getValue(pt,!1)||setTimeout(()=>{!document.querySelector(".btn1")||!document.querySelector(".btn2")||eo()},1200)}async function jo(e,t){const o=window.location.href;if(t.dataset.downloading==="true")return;try{t.__ytDownloadPoll&&(clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null)}catch{}const n=t.querySelector(".download-btn"),a=t.querySelector(".retry-btn"),l=t.querySelector(".progress-retry-btn"),i=t.querySelector(".download-again-btn"),c=t.querySelector(".progress-container"),u=t.querySelector(".progress-fill"),v=t.querySelector(".progress-text"),m=t.querySelector(".download-text"),C=t.querySelector(".download-quality");t.dataset.downloading="true",t.dataset.urlOpened="false",t.dataset.lastDownloadUrl="",t.__ytDownloadMeta={title:document.title.replace(/ - YouTube$/i,"").trim()||"YouTube video",thumbnail:"",format:String(e),videoUrl:o,videoId:nt()||""},n.style.display="none",a.style.display="none",l.style.display="block",l.title="Retry",i&&(i.style.display="none"),c.style.display="flex",u.style.width="0%",v.textContent="0%",t.classList.remove("completed");const p=(b,h)=>{const S=h||String(e);m&&(m.textContent=b),C&&(C.textContent=S)};p("Preparing download...",String(e));let w="";const M=b=>{const h={Accept:"application/json, text/plain, */*"};try{const S=new URL(String(b)).hostname;/(^|\.)(savenow\.to|lbserver\.xyz)$/i.test(S)&&(h.Referer="https://en.loader.to/",h.Origin="https://en.loader.to",h["X-Yt-Referer"]="https://en.loader.to/",h["X-Yt-Origin"]="https://en.loader.to",w&&(h.Authorization=`Bearer ${w}`))}catch{}return h},T=b=>{try{const h=new URL(String(b).trim());return h.protocol==="http:"&&(h.protocol="https:"),h.toString()}catch{return""}},A=b=>{try{const h=new URL(String(b));return/^(p|www)\.(savenow\.to|lbserver\.xyz)$/i.test(h.hostname)}catch{return!1}},G=b=>{try{const h=new URL(String(b));return!(!/^https?:$/i.test(h.protocol)||/\/api\/progress/i.test(h.pathname)||A(h.toString()))}catch{return!1}},R=b=>{const h=[b?.download_url,...Array.isArray(b?.alternative_download_urls)?b.alternative_download_urls:[],b?.url],S=[];for(const L of h){const z=T(L);z&&!S.includes(z)&&S.push(z)}return S},F=()=>typeof GM_xmlhttpRequest=="function"?GM_xmlhttpRequest:typeof globalThis.GM_xmlhttpRequest=="function"?globalThis.GM_xmlhttpRequest.bind(globalThis):typeof GM<"u"&&typeof GM.xmlHttpRequest=="function"?GM.xmlHttpRequest.bind(GM):typeof globalThis.GM?.xmlHttpRequest=="function"?globalThis.GM.xmlHttpRequest.bind(globalThis.GM):null,te=(b,h=2e4)=>{const S=F();if(S)return new Promise((ne,ie)=>{let pe=!1;const Ce=(Me,Ft)=>{pe||(pe=!0,Me(Ft))};S({method:"GET",url:String(b),timeout:h,anonymous:!0,headers:M(b),onload:Me=>{Ce(ne,{status:Number(Me.status)||0,responseText:Me.responseText??"",finalUrl:Me.finalUrl||Me.final_url||String(b)})},onerror:()=>Ce(ie,new Error("Network error")),ontimeout:()=>Ce(ie,new Error("Request timeout")),onabort:()=>Ce(ie,new Error("Request aborted"))})});const L=new AbortController,z=setTimeout(()=>L.abort(),h);return fetch(b,{signal:L.signal,redirect:"follow"}).then(async ne=>({status:ne.status,responseText:await ne.text(),finalUrl:ne.url||String(b)})).finally(()=>clearTimeout(z))},W=async(b,h=2e4)=>{const S=await te(b,h);if(S.status<200||S.status>=300)throw new Error(`HTTP ${S.status}`);try{return S.responseText?JSON.parse(S.responseText):{}}catch(L){throw L instanceof Error?L:new Error(String(L))}},j=async b=>{const h=R(b),S=h.find(L=>G(L));if(S)return S;for(const L of h){if(!A(L)){if(G(L))return L;continue}try{const z=await te(L,2e4),ne=T(z.finalUrl||L);if(ne&&G(ne))return ne;const ie=String(z.responseText||"").trim();if(ie.startsWith("{"))try{const pe=JSON.parse(ie),Ce=R(pe).find(Me=>G(Me))||"";if(Ce)return Ce}catch{}if(/^https?:\/\//i.test(ie)){const pe=T(ie);if(pe&&G(pe))return pe}}catch(z){console.warn("Could not resolve gateway download URL",L,z)}}return h[0]||""},I=()=>{a.style.display="block",c.style.display="none",l.style.display="none",i&&(i.style.display="none"),t.dataset.downloading="false",t.dataset.urlOpened="false",t.dataset.lastDownloadUrl="",p("Download failed. Retry?",String(e))},oe=b=>{const h=t.__ytDownloadMeta||{},S=b?.info||{};return h.title=b?.title||S.title||h.title,h.thumbnail=b?.thumbnail_url||S.image||S.thumbnail||h.thumbnail||"",h.format=b?.full_format||b?.format||h.format||String(e),t.__ytDownloadMeta=h,h},ge=b=>{if(!b){I();return}if(t.dataset.lastDownloadUrl=String(b),t.dataset.urlOpened==="true")return;t.dataset.urlOpened="true",t.classList.add("completed"),t.classList.remove("video","audio");const h=t.__ytDownloadMeta||{};p("Download Complete!",h.format||String(e)),u.style.width="100%",v.textContent="100%",l.style.display="block",l.title="Retry conversion",i&&(i.style.display="flex",i.title="Open last download link"),t.dataset.downloading="false",Zt({title:h.title||"YouTube download",thumbnail:h.thumbnail||"",format:h.format||String(e),downloadUrl:String(b),videoUrl:h.videoUrl||o,videoId:h.videoId||nt()||"",at:Date.now()});try{window.open(b)}catch(S){console.warn("Could not open download URL:",S)}},k=b=>{p("Converting...",String(e));let h=0,S=!1;t.__ytDownloadPoll=setInterval(async()=>{if(!S){S=!0;try{const L=await W(b,15e3),z=Number(L.progress)||0,ne=Math.min(z/10,100);u.style.width=`${ne}%`,v.textContent=`${Math.round(ne)}%`;const ie=oe(L);if(p(ne>=100?"Finishing...":"Converting...",ie.format||String(e)),z<1e3)return;const pe=await j(L);if(pe){clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null,ge(pe);return}const Ce=L.success===0||L.success===!1||L.success==="0";h+=1,(Ce||h>=10)&&(clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null,I(),console.warn("SaveNow finished without download_url",L))}catch(L){console.error("Error in progress:",L),clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null,I()}finally{S=!1}}},3e3)},y=async b=>{p("Preparing download...",String(e));const h=new URL("/api/v2/download",b);h.searchParams.set("format",String(e)),h.searchParams.set("url",o),h.searchParams.set("apikey",Kt),h.searchParams.set("allow_extended_duration","1");const S=await W(h.toString(),25e3),L=S?.progress_url||(S?.id?new URL(`/api/progress?id=${encodeURIComponent(S.id)}`,b).toString():"");if(!S?.success||!L)throw new Error(S?.message||S?.error_code||"SaveNow provider did not return success/progress_url");return oe(S),{...S,progress_url:L}},N=async()=>{const b=nt();if(!b)throw new Error("Missing videoId");const h=new URL(No);h.searchParams.set("id",b),h.searchParams.set("format",String(e)),p("Preparing download...",String(e));const S=await W(h.toString(),25e3);if(!S?.success||!S?.progressId)throw new Error("Dubs provider did not return success/progressId");const L=new URL(zo);L.searchParams.set("id",S.progressId),t.__ytDownloadPoll=setInterval(async()=>{try{const z=await W(L.toString(),2e4),ne=Number(z?.progress)||0,ie=Math.min(ne/10,100);u.style.width=`${ie}%`,v.textContent=`${Math.round(ie)}%`,p(ie>=100?"Finishing...":"Converting...",String(e)),z?.finished&&z?.downloadUrl&&(clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null,ge(z.downloadUrl))}catch(z){console.error("\u274C Error polling dubs status:",z),clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null,I()}},3e3)};try{p("Preparing download...",String(e));try{w=await(typeof Xe=="function"?Xe("https://p.savenow.to"):g.ensureSaveNowPowToken?.("https://p.savenow.to"))||""}catch{w=""}let b=null,h=null;for(const S of Jt)try{b=await y(S);break}catch(L){h=L}if(b?.success&&b?.progress_url){k(b.progress_url);return}console.warn("SaveNow providers failed, falling back to dubs.io",h),await N()}catch(b){I(),console.error("\u274C Error starting download:",b)}}const Go=1e3,Ee={USAGE:"YT_TOTAL_USAGE",VIDEO:"YT_VIDEO_TIME",SHORTS:"YT_SHORTS_TIME"};let et=GM_getValue(Ee.USAGE,0),tt=GM_getValue(Ee.VIDEO,0),ot=GM_getValue(Ee.SHORTS,0),to=Date.now(),je=null,Mt=null;GM_setValue(Ee.USAGE,et),GM_setValue(Ee.VIDEO,tt),GM_setValue(Ee.SHORTS,ot);function $e(e,t){const o=[{value:1,symbol:""},{value:1e3,symbol:" K"},{value:1e6,symbol:" M"}],n=/\.0+$|(\.[0-9]*[1-9])0+$/,a=o.slice().reverse().find(l=>e>=l.value);return a?(e/a.value).toFixed(t).replace(n,"$1")+a.symbol:"0"}function nt(){return new URLSearchParams(window.location.search).get("v")}const le={BOOKMARKS:"ytBookmarksMDCM",CONTINUE_WATCHING:"ytContinueWatchingMDCM",SHORTS_CHANNEL_CACHE:"ytShortsChannelCacheMDCM",LIKES_DISLIKES_CACHE:"ytLikesDislikesCacheMDCM",VERSION_CHECK_LAST:"ytVersionCheckLastMDCM"},Fo="https://update.greasyfork.org/scripts/460680/Youtube%20Tools%20All%20in%20one%20local%20download%20mp3%20mp4%20HIGT%20QUALITY%20return%20dislikes%20and%20more.meta.js",Wo=1440*60*1e3,Yo=576*60*60*1e3,Ko=10080*60*1e3,oo=500;function Jo(e){try{const o=Ge(le.SHORTS_CHANNEL_CACHE,{})?.[e];return!o||typeof o.channelName!="string"||Date.now()-(Number(o.ts)||0)>Yo?null:o.channelName}catch{return null}}function no(e,t){if(!(!e||typeof t!="string"))try{const o=Ge(le.SHORTS_CHANNEL_CACHE,{});o[e]={channelName:t,ts:Date.now()};const n=Object.entries(o).sort((l,i)=>(Number(i[1]?.ts)||0)-(Number(l[1]?.ts)||0)),a=Object.fromEntries(n.slice(0,oo));Ve(le.SHORTS_CHANNEL_CACHE,a)}catch{}}function Oe(e){try{const o=Ge(le.LIKES_DISLIKES_CACHE,{})?.[e];if(!o||Date.now()-(Number(o.ts)||0)>Ko)return null;const a=Number(o.dislikes),l=Number(o.likes),i=Number(o.viewCount),c=Number(o.rating);return{likes:Number.isFinite(l)?l:null,dislikes:Number.isFinite(a)?a:null,viewCount:Number.isFinite(i)?i:null,rating:Number.isFinite(c)&&c>=0&&c<=5?c:null}}catch{return null}}function Lt(e,t,o,n,a){if(e)try{const l=Ge(le.LIKES_DISLIKES_CACHE,{});l[e]={likes:t??null,dislikes:o??null,viewCount:n??null,rating:a??null,ts:Date.now()};const i=Object.entries(l).sort((u,v)=>(Number(v[1]?.ts)||0)-(Number(u[1]?.ts)||0)),c=Object.fromEntries(i.slice(0,Math.min(oo,300)));Ve(le.LIKES_DISLIKES_CACHE,c)}catch{}}function ee(){try{return location.pathname.startsWith("/shorts/")?location.pathname.split("/").filter(Boolean)[1]||null:location.href.includes("youtube.com/watch")?nt():null}catch{return null}}function Ge(e,t){try{const o=GM_getValue(e,"");return o?JSON.parse(o):t}catch{return t}}function Ve(e,t){try{GM_setValue(e,JSON.stringify(t))}catch(o){console.error("writeJsonGM error:",o)}}function Qo(e,t){if(!e||!t)return!1;const o=i=>String(i).trim().split(".").map(c=>parseInt(c,10)||0),n=o(e),a=o(t),l=Math.max(n.length,a.length);for(let i=0;i<l;i++){const c=n[i]||0,u=a[i]||0;if(c>u)return!0;if(c<u)return!1}return!1}async function Xo(){try{const e=GM_getValue(le.VERSION_CHECK_LAST,0);if(Date.now()-e<Wo)return;GM_setValue(le.VERSION_CHECK_LAST,Date.now());const t=await fetch(Fo,{cache:"no-store"});if(!t.ok)return;const n=(await t.text()).match(/@version\s+([\d.]+)/);if(!n)return;const a=n[1].trim(),l=typeof GM_info<"u"&&GM_info.script&&GM_info.script.version?String(GM_info.script.version).trim():"";if(!l||!Qo(a,l))return;const i="https://update.greasyfork.org/scripts/460680/Youtube%20Tools%20All%20in%20one%20local%20download%20mp3%20mp4%20HIGT%20QUALITY%20return%20dislikes%20and%20more.user.js";iziToast.info({title:"Nueva versi\xF3n disponible",message:"YouTube Tools v"+a+" est\xE1 disponible. Haz clic para actualizar.",position:"bottomLeft",timeout:12e3,progressBar:!0,closeOnClick:!0,onclick:function(){window.open(i,"_blank")}})}catch{}}function Fe(e){const t=Math.max(0,Math.floor(Number(e)||0)),o=Math.floor(t/3600),n=Math.floor(t%3600/60),a=t%60;return o>0?`${o}:${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`:`${n}:${String(a).padStart(2,"0")}`}function ht(){return document.querySelector("#movie_player video.video-stream.html5-main-video")||document.querySelector("ytd-player video.video-stream.html5-main-video")||document.querySelector("video.video-stream.html5-main-video")||document.querySelector("video")}function Zo(){try{const e=f("ytd-watch-metadata h1 yt-formatted-string")?.textContent?.trim()||f("h1.ytd-watch-metadata yt-formatted-string")?.textContent?.trim()||"",t=f("#owner ytd-channel-name a, ytd-video-owner-renderer ytd-channel-name a, #text-container.ytd-channel-name a")?.textContent?.trim()||f('#owner a[href^="/@"], #owner a[href^="/channel/"]')?.textContent?.trim()||"",o=(e||document.title||"").replace(/\s*-\s*YouTube\s*$/i,"").trim(),n=(t||"").trim(),i=((typeof unsafeWindow<"u"&&unsafeWindow?unsafeWindow:window)?.ytInitialPlayerResponse||window.ytInitialPlayerResponse)?.videoDetails||null,c=(o||i?.title||document.title||"").replace(/\s*-\s*YouTube\s*$/i,"").trim(),u=(n||i?.author||"").trim(),v=i?.thumbnail?.thumbnails,m=Array.isArray(v)&&v[v.length-1]?.url||"";return{title:c,author:u,thumb:m}}catch{return{title:"",author:"",thumb:""}}}function at(){const e=g.continueWatching;return e.map||(e.map=Ge(le.CONTINUE_WATCHING,{})),(typeof e.map!="object"||!e.map)&&(e.map={}),e.map}function _t(e,t=200){try{const o=Object.entries(e||{}).filter(([,l])=>l&&typeof l=="object");o.sort((l,i)=>(Number(i[1].updatedAt)||0)-(Number(l[1].updatedAt)||0));const n=o.slice(0,t),a={};for(const[l,i]of n)a[l]=i;return a}catch{return e||{}}}function ao(){const e=g.continueWatching;clearTimeout(e.flushT),e.flushT=setTimeout(()=>{try{if(!e.map)return;e.map=_t(e.map,200),Ve(le.CONTINUE_WATCHING,e.map)}catch{}},800)}function gt(e){if(!e)return;const t=g.continueWatching,o=at();o&&Object.prototype.hasOwnProperty.call(o,e)&&(delete o[e],t.map=o,ao())}function Et(e,t,o){if(!e)return;const n=g.continueWatching,a=at(),l=Math.max(0,Math.floor(Number(t)||0)),i=Math.max(0,Math.floor(Number(o)||0)),c=a[e]&&typeof a[e]=="object"?a[e]:{},u=Zo();a[e]={t:l,d:i,updatedAt:Date.now(),title:u.title||c.title||"",author:u.author||c.author||"",thumb:u.thumb||c.thumb||""},n.map=a,ao()}function en(e){if(!e)return null;const o=at()?.[e],n=Number(o?.t);return Number.isFinite(n)?n:null}function he(){if(!!!g.continueWatching.enabled||!He())return;const o=ee();if(!o)return;const n=ht(),a=en(o),l=Number(n?.duration),i=Number.isFinite(l)&&l>0;if(!(!a||a<5)&&i&&a>=l-5){gt(o);return}}function We(){const e=g.continueWatching,t=s("yt-cw-history-toggle"),o=s("yt-continue-watching-panel");if(!t||!o)return;let n=!0;try{n=JSON.parse(GM_getValue("ytSettingsMDCM","{}")||"{}").btnContinueWatching!==!1}catch{}if(!(!!e.enabled&&n)||!He()){t.style.display="none",o.style.display="none";return}t.style.display="inline-flex",o.style.display=e.panelOpen?"block":"none"}function tn(e){const t=String(e||"");return typeof CSS<"u"&&CSS.escape?CSS.escape(t):t.replace(/["\\]/g,"\\$&")}function Pt(e){try{const t=g.continueWatching;if(!t.enabled||!t.panelOpen||!He())return!1;const o=s("yt-continue-watching-panel");if(!o)return!1;const n=tn(e),a=o.querySelector(`.yt-cw-item[data-video-id="${n}"]`);if(!a)return!1;const l=at()?.[e],i=Number(l?.t);if(!Number.isFinite(i))return!1;const c=a.querySelector(".yt-cw-meta");if(!c)return!1;const u=String(l?.author||"").trim();return c.textContent=`${Fe(i)}${u?` \u2022 ${u}`:""}`,!0}catch{return!1}}function Zn(e,t){const o=Number(t),n=`/watch?v=${encodeURIComponent(e)}${Number.isFinite(o)?`&t=${Math.max(0,Math.floor(o))}s`:""}`;try{const a=document.createElement("a");a.href=n,a.target="_self",a.rel="noopener",a.style.display="none",document.body.appendChild(a),a.click(),a.remove();return}catch{}location.href=n}function Pe(){const e=s("yt-continue-watching-panel");if(!e)return;const t=g.continueWatching;if(!t.enabled||!t.panelOpen||!He()){e.style.display="none";return}const o=_t(at(),200);t.map=o;const n=ee(),a=Object.entries(o).map(([u,v])=>({videoId:u,...v})).filter(u=>u.videoId&&Number.isFinite(Number(u.t))&&Number(u.t)>=5).sort((u,v)=>(Number(v.updatedAt)||0)-(Number(u.updatedAt)||0)).slice(0,25);e.replaceChildren();const l=document.createElement("div");l.className="yt-cw-header";const i=document.createElement("div");i.className="yt-cw-header-title",i.textContent="Continue watching";const c=document.createElement("button");if(c.type="button",c.className="yt-cw-clear",c.textContent="Clear",c.dataset.cwAction="clearAll",l.appendChild(i),l.appendChild(c),e.appendChild(l),!a.length){const u=document.createElement("div");u.className="yt-cw-empty",u.textContent="No history yet. Watch a bit, then reopen any video.",e.appendChild(u);return}for(const u of a){const v=document.createElement("div");v.className="yt-cw-item",v.dataset.videoId=u.videoId;const m=document.createElement("div");m.className="yt-cw-thumb-wrap";const C=document.createElement("img");C.className="yt-cw-thumb",C.loading="lazy",C.decoding="async",C.alt="";const p=(u.thumb||"").trim()||`https://i.ytimg.com/vi/${encodeURIComponent(u.videoId)}/hqdefault.jpg`;C.src=p,m.appendChild(C);const w=document.createElement("div");w.className="yt-cw-info";const M=document.createElement("div");M.className="yt-cw-title";const T=(u.title||"").trim();M.textContent=T||u.videoId;const A=document.createElement("div");A.className="yt-cw-meta";const G=(u.author||"").trim();A.textContent=`${Fe(u.t)}${G?` \u2022 ${G}`:""}`,w.appendChild(M),w.appendChild(A);const R=document.createElement("div");R.className="yt-cw-actions";const F=Math.max(0,Math.floor(Number(u.t)||0));let te=null;if(n&&n===u.videoId){const j=document.createElement("button");j.type="button",j.className="yt-cw-go",j.textContent="Resume",j.dataset.cwAction="seek",j.dataset.t=String(F),te=j}else{const j=document.createElement("a");j.className="yt-simple-endpoint yt-cw-go",j.textContent="Resume",j.href=`/watch?v=${encodeURIComponent(u.videoId)}&t=${F}s`,j.target="_self",j.rel="noopener",te=j}const W=document.createElement("button");W.type="button",W.className="yt-cw-del",W.textContent="\u2715",W.title="Delete",W.dataset.cwAction="del",W.dataset.videoId=u.videoId,R.appendChild(te),R.appendChild(W),v.appendChild(m),v.appendChild(w),v.appendChild(R),e.appendChild(v)}}function on(e){const t=g.continueWatching;if(t.enabled=!!e,!t.navHandlerInitialized){t.navHandlerInitialized=!0;const i=()=>{try{const c=ee();t.lastKnownVideoId!==c?(t.lastKnownVideoId=c,t.lastSaveAt=0,t.lastSavedTime=-1,t.boundVideoId=c,he(),We(),t.panelOpen&&Pe()):(he(),We(),t.panelOpen&&Pe())}catch{}};window.addEventListener("yt-navigate-finish",i,!0),window.addEventListener("popstate",i,!0),window.addEventListener("hashchange",i,!0)}t.clickHandlerInitialized||(t.clickHandlerInitialized=!0,document.addEventListener("click",i=>{const c=i.target;if(!(c instanceof Element))return;const u=c.closest("#yt-cw-history-toggle"),v=c.closest("[data-cw-action]");if(u){i.preventDefault(),i.stopPropagation(),t.panelOpen=!t.panelOpen,We(),t.panelOpen&&Pe();return}if(v){const m=v.getAttribute("data-cw-action");if(!m)return;if(i.preventDefault(),i.stopPropagation(),m==="clearAll"){t.map={},Ve(le.CONTINUE_WATCHING,{}),Pe(),he();try{Y("success","History cleared")}catch{}return}if(m==="del"){const C=v.getAttribute("data-video-id")||"";C&&gt(C),Pe(),he();return}if(m==="seek"){const C=Number(v.getAttribute("data-t")),p=ht();if(!p||!Number.isFinite(C))return;p.currentTime=Math.max(0,C),p.play?.().catch(()=>{});try{Y("success",`Resume: ${Fe(C)}`)}catch{}he();return}}},!0)),t.pagehideHandlerInitialized||(t.pagehideHandlerInitialized=!0,window.addEventListener("pagehide",()=>{try{if(!t.enabled||!He())return;const i=ee(),c=ht();if(!i||!c)return;const u=Number(c.currentTime),v=Number(c.duration);Number.isFinite(u)&&u>=5&&Et(i,u,v),t.flushT&&(clearTimeout(t.flushT),t.flushT=null),t.map&&Ve(le.CONTINUE_WATCHING,_t(t.map,200))}catch{}},{capture:!0}));const o=s("yt-cw-history-toggle"),n=s("yt-continue-watching-panel");if(o&&!t.enabled&&(o.style.display="none"),n&&!t.enabled&&(n.style.display="none"),!t.enabled||!He()){try{t.boundVideo&&t.handlers&&(t.boundVideo.removeEventListener("timeupdate",t.handlers.timeupdate),t.boundVideo.removeEventListener("pause",t.handlers.pause),t.boundVideo.removeEventListener("ended",t.handlers.ended),t.boundVideo.removeEventListener("loadedmetadata",t.handlers.loadedmetadata),t.boundVideo.removeEventListener("seeked",t.handlers.seeked))}catch{}t.boundVideo=null,t.boundVideoId=null,t.handlers=null,he(),We();return}const a=ht(),l=ee();if(!a||!l){he(),We();return}if(t.boundVideoId!==l&&(t.boundVideoId=l,t.lastSaveAt=0,t.lastSavedTime=-1),t.boundVideo&&t.boundVideo!==a&&t.handlers){try{t.boundVideo.removeEventListener("timeupdate",t.handlers.timeupdate),t.boundVideo.removeEventListener("pause",t.handlers.pause),t.boundVideo.removeEventListener("ended",t.handlers.ended),t.boundVideo.removeEventListener("loadedmetadata",t.handlers.loadedmetadata),t.boundVideo.removeEventListener("seeked",t.handlers.seeked)}catch{}t.boundVideo=null,t.boundVideoId=null,t.handlers=null}t.boundVideo=a,t.boundVideoId=l,t.handlers||(t.handlers={timeupdate:()=>{try{if(!t.enabled)return;const i=ee();if(!i)return;const c=Date.now();if(c-t.lastSaveAt<5e3||a.paused)return;const u=Number(a.currentTime),v=Number(a.duration);if(!Number.isFinite(u)||Math.abs(u-t.lastSavedTime)<2||(t.lastSaveAt=c,t.lastSavedTime=u,u<5))return;Et(i,u,v),he(),t.panelOpen&&(Pt(i)||Pe())}catch{}},pause:()=>{try{if(!t.enabled)return;const i=ee();if(!i)return;const c=Number(a.currentTime),u=Number(a.duration);if(!Number.isFinite(c))return;c<5?gt(i):Et(i,c,u),he(),t.panelOpen&&(Pt(i)||Pe())}catch{}},ended:()=>{try{const i=ee();i&&gt(i),he(),t.panelOpen&&Pe()}catch{}},loadedmetadata:()=>{he(),t.panelOpen&&Pe()},seeked:()=>{he();const i=ee();t.panelOpen&&i&&Pt(i)}},a.addEventListener("timeupdate",t.handlers.timeupdate,{passive:!0}),a.addEventListener("pause",t.handlers.pause,{passive:!0}),a.addEventListener("ended",t.handlers.ended,{passive:!0}),a.addEventListener("loadedmetadata",t.handlers.loadedmetadata,{passive:!0}),a.addEventListener("seeked",t.handlers.seeked,{passive:!0})),he(),We()}function nn(e){if(g.shortsChannelName.enabled=!!e,document.documentElement.dataset.mdcmShortsChannelName=e?"1":"0",!e){try{g.shortsChannelName.observer?.disconnect?.()}catch{}try{g.shortsChannelName.io?.disconnect?.()}catch{}g.shortsChannelName.observer=null,g.shortsChannelName.io=null,clearTimeout(g.shortsChannelName.scanT),g.shortsChannelName.scanT=null;return}const t=g.shortsChannelName,o=m=>(m.querySelector('a[href^="/shorts/"]')?.getAttribute("href")||"").match(/\/shorts\/([^/?]+)/)?.[1]||null,n=m=>m.querySelector(".ShortsLockupViewModelHostOutsideMetadataSubhead, .shortsLockupViewModelHostOutsideMetadataSubhead, .ShortsLockupViewModelHostMetadataSubhead, .shortsLockupViewModelHostMetadataSubhead"),a=m=>{const C=m?.parentElement;if(!C)return null;let p=C.querySelector(".yt-tools-shorts-channel-name");return p||(p=document.createElement("div"),p.className="yt-tools-shorts-channel-name",p.textContent="",C.insertBefore(p,m)),p},l=m=>{const C=m.querySelector('a[href^="/@"], a[href^="/channel/"]');return(C?.textContent||C?.getAttribute("title")||"").trim()||null},i=m=>(t.fetchChain=t.fetchChain.then(async()=>{if(t.cache.has(m))return t.cache.get(m);let C=null;try{C=await fetch(`/watch?v=${m}`,{method:"GET",credentials:"same-origin",cache:"force-cache"})}catch{return""}if(!C?.ok)return"";const p=await C.text(),w=p.indexOf('itemprop="author"');if(w<0)return"";const M=p.lastIndexOf("<span",w),T=p.indexOf("</span>",w);if(M<0||T<0)return"";const A=p.slice(M,T+7);return(new DOMParser().parseFromString(A,"text/html").querySelector('link[itemprop="name"]')?.getAttribute("content")||"").trim()}),t.fetchChain),c=(m,C)=>{const p=t.cache.get(m);if(p)return Promise.resolve(p);const w=Jo(m);if(w)return t.cache.set(m,w),Promise.resolve(w);const M=l(C);if(M)return t.cache.set(m,M),no(m,M),Promise.resolve(M);const T=t.inflight.get(m);if(T)return T;const A=i(m).then(G=>{const R=(G||"").trim();return R&&(t.cache.set(m,R),no(m,R)),R}).finally(()=>{t.inflight.delete(m)});return t.inflight.set(m,A),A},u=m=>{if(!(m instanceof Element)||m.dataset.ytToolsShortsChannelProcessed==="1")return;const C=n(m);if(!C)return;const p=o(m);if(!p)return;m.dataset.ytToolsShortsChannelProcessed="1",m.dataset.ytToolsShortsVideoId=p;const w=a(C);w&&(w.textContent="",t.io?.observe(m))};t.io||(t.io=new IntersectionObserver(m=>{for(const C of m){if(!C.isIntersecting)continue;const p=C.target,w=p?.dataset?.ytToolsShortsVideoId,T=n(p)?.parentElement?.querySelector?.(".yt-tools-shorts-channel-name");if(!w||!T){t.io.unobserve(p);continue}c(w,p).then(A=>{A&&(T.textContent=A)}).finally(()=>{t.io.unobserve(p)})}},{threshold:.15}));const v=()=>{clearTimeout(t.scanT),t.scanT=setTimeout(()=>{document.querySelectorAll("ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2").forEach(u)},120)};t.observer||(t.observer=new MutationObserver(v),t.observer.observe(document.body,{childList:!0,subtree:!0})),v()}function an(e){const t=e.querySelector('a[href*="watch?v="]');if(t){const n=(t.getAttribute("href")||"").match(/[?&]v=([^&]+)/);if(n)return n[1]}const o=e.querySelector('[class*="content-id-"]');if(o){const n=o.className.match(/content-id-([A-Za-z0-9_-]+)/);if(n)return n[1]}return null}function rt(e,t){const o=document.createElement("div");o.innerHTML=e.trim();const n=o.firstElementChild;return n?(n.setAttribute("width",String(t||14)),n.setAttribute("height",String(t||14)),n.style.display="inline-block",n.style.verticalAlign="middle",n.style.marginRight="2px",n):null}const rn='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-star"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245" /></svg>',ro='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-thumb-up"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" /></svg>',io='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-thumb-down"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 13v-8a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v7a1 1 0 0 0 1 1h3a4 4 0 0 1 4 4v1a2 2 0 0 0 4 0v-5h3a2 2 0 0 0 2 -2l-1 -5a2 3 0 0 0 -2 -2h-7a3 3 0 0 0 -3 3" /></svg>';function Ye(){window.location.href.includes("youtube.com")&&document.querySelectorAll("yt-lockup-view-model").forEach(e=>{if(e.hasAttribute("data-yt-tools-lockup-stats"))return;const t=an(e);if(!t)return;const o=Oe(t);if(!o)return;const n=o.rating!=null,a=o.likes!=null,l=o.dislikes!=null;if(!n&&!a&&!l)return;const i=e.querySelector("yt-content-metadata-view-model");if(!i)return;const c=document.createElement("div");c.className="yt-content-metadata-view-model__metadata-row",c.setAttribute("data-yt-tools-lockup-stats-row","1");const u=document.createElement("span");u.className="yt-core-attributed-string yt-content-metadata-view-model__metadata-text yt-core-attributed-string--white-space-pre-wrap yt-core-attributed-string--link-inherit-color",u.setAttribute("dir","auto"),u.setAttribute("role","text");const v=()=>document.createTextNode(" \xB7 ");if(n){const m=rt(rn,14);m&&u.appendChild(m),u.appendChild(document.createTextNode(" "+o.rating.toFixed(1))),(a||l)&&u.appendChild(v())}if(a){const m=rt(ro,14);m&&u.appendChild(m),u.appendChild(document.createTextNode(" "+$e(o.likes,0))),l&&u.appendChild(v())}if(l){const m=rt(io,14);m&&u.appendChild(m),u.appendChild(document.createTextNode(" "+$e(o.dislikes,0)))}c.appendChild(u),i.appendChild(c),e.setAttribute("data-yt-tools-lockup-stats",t)})}function sn(e){if(e.dataset.ytToolsShortsVideoId)return e.dataset.ytToolsShortsVideoId;var t=e.querySelector('a[href^="/shorts/"]');if(!t)return null;var o=(t.getAttribute("href")||"").match(/\/shorts\/([^/?]+)/);return o?o[1]:null}function Ke(){window.location.href.includes("youtube.com")&&document.querySelectorAll("ytm-shorts-lockup-view-model").forEach(function(e){if(!e.hasAttribute("data-yt-tools-shorts-stats")){var t=sn(e);if(t){var o=Oe(t);if(o){var n=o.likes!=null,a=o.dislikes!=null;if(!(!n&&!a)){var l=e.querySelector(".ShortsLockupViewModelHostOutsideMetadataSubhead,.shortsLockupViewModelHostOutsideMetadataSubhead,.ShortsLockupViewModelHostMetadataSubhead,.shortsLockupViewModelHostMetadataSubhead");if(!(!l||!l.parentElement)){var i=document.createElement("span");i.className="yt-core-attributed-string yt-content-metadata-view-model__metadata-text yt-core-attributed-string--white-space-pre-wrap yt-core-attributed-string--link-inherit-color yt-tools-shorts-stats-row",i.setAttribute("dir","auto"),i.setAttribute("role","text"),i.setAttribute("style","color: #aaa !important;");var c=function(){return document.createTextNode(" \xB7 ")};if(n){var u=rt(ro,12);u&&(u.style.setProperty("color","#aaa","important"),i.appendChild(u)),i.appendChild(document.createTextNode(" "+$e(o.likes,0))),a&&i.appendChild(c())}if(a){var v=rt(io,12);v&&(v.style.setProperty("color","#aaa","important"),i.appendChild(v)),i.appendChild(document.createTextNode(" "+$e(o.dislikes,0)))}var m=document.createElement("div");m.className="yt-tools-shorts-stats-wrap",m.setAttribute("style","color: #aaa !important;"),m.appendChild(i),l.parentElement.appendChild(m),e.setAttribute("data-yt-tools-shorts-stats",t)}}}}}})}function Dt(e){var t=null,o=!1,n=new MutationObserver(function(){o||(o=!0,clearTimeout(t),t=setTimeout(function(){o=!1,window.location.href.includes("youtube.com")&&(Ye(),Ke(),[500,1100,2e3].forEach(function(a){setTimeout(function(){window.location.href.includes("youtube.com")&&(Ye(),Ke())},a)}))},280))});return n.observe(e,{childList:!0,subtree:!0}),n}function ln(){if(window.location.href.includes("youtube.com/watch")){var e=document.getElementById("secondary")||document.querySelector("ytd-watch-next-secondary-results-renderer");if(!(!e||!e.parentNode)&&g.lockupCachedStatsObserveTarget!==e){var t=g.lockupCachedStatsObserver;t&&(t.disconnect(),g.lockupCachedStatsObserver=Dt(e),g.lockupCachedStatsObserveTarget=e)}}}function cn(){var e=document.querySelectorAll("yt-lockup-view-model:not([data-yt-tools-lockup-stats])").length>0,t=document.querySelectorAll("ytm-shorts-lockup-view-model:not([data-yt-tools-shorts-stats])").length>0;return e||t}function dn(){window.location.href.includes("youtube.com")&&document.visibilityState==="visible"&&cn()&&(Ye(),Ke())}function un(){if(window.location.href.includes("youtube.com")){Ye(),Ke();var e=document.getElementById("secondary")||document.querySelector("ytd-watch-next-secondary-results-renderer"),t=e&&e.parentNode?e:document.body;if(g.lockupCachedStatsObserver){t!==g.lockupCachedStatsObserveTarget&&(g.lockupCachedStatsObserver.disconnect(),g.lockupCachedStatsObserver=Dt(t),g.lockupCachedStatsObserveTarget=t);return}g.lockupCachedStatsObserver=Dt(t),g.lockupCachedStatsObserveTarget=t,g.lockupCachedStatsIntervalId||(g.lockupCachedStatsIntervalId=setInterval(dn,1800))}}function At(e){const t=Ge(le.BOOKMARKS,{}),o=Array.isArray(t[e])?t[e]:[];return{all:t,list:o}}function pn(e,t,o){const{all:n,list:a}=At(e),l=Math.max(0,Math.floor(Number(t)||0)),i=a.some(v=>v&&v.t===l),c={t:l,label:(o||Fe(l)).trim(),createdAt:Date.now()},u=i?a.map(v=>v.t===l?c:v):[...a,c];u.sort((v,m)=>v.t-m.t),n[e]=u,Ve(le.BOOKMARKS,n)}function fn(e,t){const{all:o,list:n}=At(e),a=Math.max(0,Math.floor(Number(t)||0));o[e]=n.filter(l=>l&&l.t!==a),Ve(le.BOOKMARKS,o)}function bt(e){const t=s("yt-bookmarks-panel");if(!t)return;const{list:o}=At(e);if(!o.length){t.innerHTML='<div class="yt-bm-empty">No bookmarks yet. Click \u2605 to save one.</div>';return}t.innerHTML=o.map(n=>{const a=Fe(n.t),l=(n.label||a).replace(/</g,"&lt;").replace(/>/g,"&gt;");return`
          <div class="yt-bm-item">
            <button type="button" class="yt-bm-go" data-action="go" data-t="${n.t}" title="Go to ${a}">${a}</button>
            <div class="yt-bm-label" title="${l}">${l}</div>
            <button type="button" class="yt-bm-del" data-action="del" data-t="${n.t}" title="Delete">\u2715</button>
          </div>
        `}).join("")}function mn(e){const t=s("yt-bookmark-add"),o=s("yt-bookmark-toggle"),n=s("yt-bookmarks-panel");if(!t||!o||!n)return;const a=!!e?.bookmarks&&e?.btnBookmark!==!1;if(t.style.display=a?"inline-flex":"none",o.style.display=a?"inline-flex":"none",n.style.display=a&&g.bookmarksPanelOpen?"block":"none",!a)return;const l=ee();l&&(bt(l),!g.bookmarkClickHandlerInitialized&&(g.bookmarkClickHandlerInitialized=!0,document.addEventListener("click",i=>{const c=i.target;if(!(c instanceof Element))return;const u=c.closest("#yt-bookmark-add"),v=c.closest("#yt-bookmark-toggle"),m=c.closest("[data-action][data-t]");if(u){i.preventDefault(),i.stopPropagation();const C=f("video"),p=ee();if(!C||!p)return;const w=Math.floor(C.currentTime||0),M=Fe(w),T=prompt("Bookmark name (optional):",M)||M;pn(p,w,T),g.bookmarksPanelOpen=!0,n.style.display="block",bt(p),Y("success",`Bookmark saved at ${M}`);return}if(v){i.preventDefault(),i.stopPropagation(),g.bookmarksPanelOpen=!g.bookmarksPanelOpen,n.style.display=g.bookmarksPanelOpen?"block":"none";const C=ee();C&&g.bookmarksPanelOpen&&bt(C);return}if(m){i.preventDefault(),i.stopPropagation();const C=m.getAttribute("data-action"),p=Number(m.getAttribute("data-t")),w=f("video"),M=ee();if(!w||!M)return;C==="go"?(w.currentTime=Math.max(0,p||0),w.play?.().catch(()=>{})):C==="del"&&(fn(M,p),bt(M))}})))}function hn(e){if(!e)return null;const t=String(e).trim().toLowerCase();if(!t)return null;let o=1,n=t.replace(/\s+/g,"");if(n.includes("mil")?(o=1e3,n=n.replace("mil","")):n.includes("k")?(o=1e3,n=n.replace("k","")):n.includes("m")&&(o=1e6,n=n.replace("m","")),n=n.replace(/[^\d.,]/g,""),!n)return null;const a=n.lastIndexOf("."),l=n.lastIndexOf(",");let i=n;if(a!==-1&&l!==-1){const u=Math.max(a,l),v=n.slice(0,u).replace(/[.,]/g,""),m=n.slice(u+1);i=`${v}.${m}`}else i=n.replace(",",".");const c=Number.parseFloat(i);return Number.isFinite(c)?Math.round(c*o):null}async function gn(){const e=ee();if(!e)return null;const t=Date.now();if(g.dislikesCache.videoId===e&&g.dislikesCache.dislikes!=null&&t-g.dislikesCache.ts<600*1e3)return g.dislikesCache.dislikes;const o=Oe(e);if(o&&o.dislikes!=null)return g.dislikesCache={videoId:e,dislikes:o.dislikes,ts:t},o.dislikes;try{const a=await(await fetch(`${wt}${e}`)).json(),l=Number(a?.dislikes),i=Number(a?.viewCount),c=Number(a?.rating);if(Number.isFinite(l)){g.dislikesCache={videoId:e,dislikes:l,ts:t};const u=It();return Lt(e,u??void 0,l,Number.isFinite(i)?i:void 0,Number.isFinite(c)&&c>=0&&c<=5?c:void 0),l}}catch{}return null}function It(){const e=f("#top-level-buttons-computed like-button-view-model button")||f("segmented-like-dislike-button-view-model like-button-view-model button")||f("like-button-view-model button.ytSpecButtonShapeNextHost")||f("#top-level-buttons-computed ytd-toggle-button-renderer:nth-child(1)");if(!e)return null;const t=[e.querySelector?.(".ytSpecButtonShapeNextButtonTextContent")?.textContent,e.querySelector?.(".yt-spec-button-shape-next__button-text-content")?.textContent,e.textContent,e.getAttribute?.("aria-label")].filter(Boolean);for(const o of t){const n=hn(o);if(n!=null)return n}return null}function bn(){return f("#top-level-buttons-computed dislike-button-view-model button")||f("segmented-like-dislike-button-view-model dislike-button-view-model button")||f(".ytSegmentedLikeDislikeButtonViewModelSegmentedButtonsWrapper dislike-button-view-model button")||f("dislike-button-view-model button.ytSpecButtonShapeNextHost")||f("dislike-button-view-model button")}function yn(e){const t=bn();if(!t)return!1;t.classList.remove("ytSpecButtonShapeNextIconButton","yt-spec-button-shape-next--icon-button"),!t.classList.contains("ytSpecButtonShapeNextIconLeading")&&!t.classList.contains("yt-spec-button-shape-next--icon-leading")&&t.classList.add("ytSpecButtonShapeNextIconLeading");let o=t.querySelector("[data-yt-tools-dislike-count]")||t.querySelector(".ytSpecButtonShapeNextButtonTextContent")||t.querySelector(".yt-spec-button-shape-next__button-text-content");if(o)o.setAttribute("data-yt-tools-dislike-count","1");else{o=document.createElement("div"),o.className="ytSpecButtonShapeNextButtonTextContent ytSpecButtonShapeNextElevatedContent",o.setAttribute("data-yt-tools-dislike-count","1");const n=t.querySelector(".ytSpecButtonShapeNextIcon")||t.querySelector(".yt-spec-button-shape-next__icon"),a=t.querySelector("yt-light-shape");n?n.after(o):a?a.before(o):t.appendChild(o)}return o.textContent=$e(e,0),!0}function vn(e,t){const o=s("button_copy_description"),n=f("#top-level-buttons-computed")||f("ytd-watch-metadata #top-level-buttons-computed");if(!n&&!o)return;let a=s("yt-like-dislike-bar-mdcm");if(!a)a=document.createElement("div"),a.id="yt-like-dislike-bar-mdcm",a.innerHTML='<div class="like"></div><div class="dislike"></div>',o?o.insertAdjacentElement("beforebegin",a):n.appendChild(a);else if(o&&a.previousElementSibling!==o)try{o.insertAdjacentElement("beforebegin",a)}catch{}if(!Number.isFinite(e)||!Number.isFinite(t)||e+t<=0){a.style.display="none";return}const l=e+t,i=Math.max(0,Math.min(100,e/l*100)),c=100-i;a.style.display="block";const u=a.querySelector(".like"),v=a.querySelector(".dislike");u.style.width=`${i}%`,v.style.width=`${c}%`,a.title=`Likes: ${e.toLocaleString()} | Dislikes: ${t.toLocaleString()}`}async function xn(e){if(!e?.likeDislikeBar){const a=s("yt-like-dislike-bar-mdcm");a&&(a.style.display="none");return}if(!window.location.href.includes("youtube.com/watch"))return;const t=ee();if(!t)return;const o=await gn();let n=It();if(n==null){const a=Oe(t);a?.likes!=null&&(n=a.likes)}o==null||n==null||vn(n,o)}function so(e,t=4){if(!e?.likeDislikeBar)return;let o=0;const n=async()=>{o+=1,await xn(e);const a=s("yt-like-dislike-bar-mdcm");a&&a.style.display!=="none"||o<t&&setTimeout(n,800)};setTimeout(n,300)}async function lo(){if(!document.location.href.includes("youtube.com/watch")||(de=nt(),!de))return;let e=null;const t=Oe(de);if(t&&t.dislikes!=null)e=t.dislikes;else try{const a=await(await fetch(`${wt}${de}`)).json();if(e=Number(a?.dislikes),Number.isFinite(e)){const l=It(),i=Number(a?.viewCount),c=Number(a?.rating);Lt(de,l??void 0,e,Number.isFinite(i)?i:void 0,Number.isFinite(c)&&c>=0&&c<=5?c:void 0)}else e=null}catch(n){console.log(n),e=null}if(e==null||!Number.isFinite(e))return;const o=(n=0)=>{if(yn(e)){g.dislikesCache={videoId:de,dislikes:e,ts:Date.now()};try{const a=JSON.parse(GM_getValue("ytSettingsMDCM","{}"));so(a,5)}catch{}return}n<6&&setTimeout(()=>o(n+1),400)};o(0)}async function yt(){if(document.location.href.split("/")[3]!=="shorts"||(de=document.location.href.split("/")[4],!de))return;const e=J("#button-bar > reel-action-bar-view-model > dislike-button-view-model > toggle-button-view-model > button-view-model > label > div > span");let t=null,o=null,n=null;const a=Oe(de);if(a&&a.dislikes!=null)t=a.dislikes,o=a.viewCount??null,n=a.rating??null;else{const l=`${wt}${de}`;try{const c=await(await fetch(l)).json();t=Number(c?.dislikes),o=Number(c?.viewCount),n=Number(c?.rating),Number.isFinite(t)&&Lt(de,void 0,t,Number.isFinite(o)?o:void 0,Number.isFinite(n)&&n>=0&&n<=5?n:void 0)}catch(i){console.log(i)}}if(t!=null&&e)for(let l=0;l<e.length;l++)e[l].textContent=`${$e(t,0)}`;g.updateShortsViewsButton&&g.updateShortsViewsButton(de,o),g.updateShortsRatingButton&&g.updateShortsRatingButton(de,n),g.updateShortsDislikeButton&&g.updateShortsDislikeButton(de,t)}let Nt,co=!1;setInterval(()=>{const e=window.location.href;Nt!==void 0&&e!==Nt&&co&&setTimeout(async()=>{await lo(),await yt()},1200),Nt=e},1e3);let Re=null;try{const e=typeof unsafeWindow<"u"?unsafeWindow.trustedTypes:window.trustedTypes;if(e&&(Re=e.defaultPolicy,!Re))try{Re=e.createPolicy("default",{createHTML:t=>t})}catch{Re=e.defaultPolicy||null}}catch{Re=null}GM_addStyle(`@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css");
@import url("https://cdn.jsdelivr.net/npm/izitoast@1.4.0/dist/css/iziToast.min.css");

:root {
  --primary-custom: #ff0000;
  --popup-bg: #0c0c0c;
  --popup-text: #ffffff;
  --popup-accent: #ff0000;
  --popup-width: 380px;
  --popup-height: 560px;
  --check-off: color-mix(in srgb, var(--popup-text) 18%, var(--popup-bg));
  --check-border: color-mix(in srgb, var(--popup-text) 55%, transparent);
  --yt-enhance-menu-bg: var(--popup-bg);
  --yt-enhance-menu-text: var(--popup-text);
  --yt-enhance-menu-accent: var(--popup-accent);
}

#yt-enhancement-panel {
  position: fixed;
  top: 56px;
  right: 16px;
  z-index: 9999;
  width: var(--popup-width);
  height: var(--popup-height);
  max-height: min(560px, calc(100vh - 72px));
  display: none;
  flex-direction: column;
  overflow: hidden;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.55);
  background: var(--popup-bg, #0c0c0c);
  color: var(--popup-text, #fff);
  font-family: "Segoe UI", system-ui, sans-serif;
  font-size: 13px;
  line-height: 1.4;
}

#yt-enhancement-panel.is-open {
  display: flex !important;
}

#toggle-button:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  opacity: 1 !important;
}

.container-mdcm {
  width: 100%;
  height: 100%;
  max-height: 100%;
  background: var(--popup-bg, #0c0c0c);
  color: var(--popup-text, #fff);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 18px;
  animation: ytPanelFadeIn 0.25s ease-out;
}

@keyframes ytPanelFadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.popup-header,
.header-mdcm {
  flex-shrink: 0;
  position: relative;
  z-index: 20;
  padding: 12px 12px 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.05), transparent), var(--popup-bg, #0c0c0c);
}

.popup-header-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
}

.popup-brand {
  min-width: 0;
}

.popup-brand-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}

.popup-brand-icon {
  display: flex;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--popup-accent, #ff0000);
  color: #fff;
  font-size: 12px;
}

.popup-brand h1 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--popup-text, #fff);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.popup-brand p {
  margin: 0;
  font-size: 11px;
  opacity: 0.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.icons-mdcm {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 2px;
}

.icon-btn-mdcm {
  background: transparent;
  border: none;
  color: var(--popup-text, #fff);
  width: 30px;
  height: 30px;
  border-radius: 8px;
  cursor: pointer;
  opacity: 0.6;
  transition: background 0.15s, opacity 0.15s;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  text-decoration: none;
}

a.icon-btn-mdcm {
  text-decoration: none;
}

.icon-btn-mdcm:hover,
.icon-btn-mdcm.active {
  background: rgba(255, 255, 255, 0.1);
  opacity: 1;
}

.icon-btn-mdcm.active {
  background: rgba(255, 255, 255, 0.15);
}

.tabs-mdcm {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
}

.tab-mdcm {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 4px;
  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  color: var(--popup-text, #fff);
  cursor: pointer;
  opacity: 0.7;
  transition: background 0.15s, opacity 0.15s, box-shadow 0.15s;
  font-size: 9px;
  font-weight: 600;
  line-height: 1.15;
  text-align: center;
}

.tab-mdcm i {
  font-size: 12px;
}

.tab-mdcm:hover:not(.active) {
  background: rgba(255, 255, 255, 0.1);
  opacity: 1;
}

.tab-mdcm.active {
  background: var(--popup-accent, #ff0000) !important;
  color: #fff;
  opacity: 1;
  box-shadow: 0 8px 18px color-mix(in srgb, var(--popup-accent, #ff0000) 35%, transparent);
}

.popup-main {
  flex: 1 1 auto;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 12px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: var(--popup-accent, #e11d1d) transparent;
}

.popup-main::-webkit-scrollbar {
  width: 5px;
}
.popup-main::-webkit-scrollbar-thumb {
  background: var(--popup-accent, #e11d1d);
  border-radius: 99px;
}

.tab-content {
  display: none;
}
.tab-content.active {
  display: block;
}

.yt-page-title {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 700;
}
.yt-page-desc {
  margin: 0 0 12px;
  font-size: 12px;
  opacity: 0.45;
}

.options-mdcm,
.yt-toggle-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.yt-toggle-grid.cols-1 {
  grid-template-columns: 1fr;
}

.yt-toggle-row {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  padding: 10px;
  margin: 0;
  cursor: pointer;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  color: var(--popup-text, #fff);
  text-align: left;
  box-sizing: border-box;
  transition: background 0.15s;
}
.yt-toggle-row:hover {
  background: rgba(255, 255, 255, 0.1);
}

.yt-check {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}

.checkmark {
  display: block;
  width: 20px;
  height: 20px;
  background-color: var(--check-off, #3a3a3a);
  border: 1.5px solid var(--check-border, rgba(255, 255, 255, 0.45));
  border-radius: 6px;
  position: relative;
  flex-shrink: 0;
  transition: background-color 0.2s, border-color 0.2s, box-shadow 0.2s;
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

.yt-check:checked + .checkmark {
  background-color: var(--popup-accent, #ff0000);
  border-color: color-mix(in srgb, var(--popup-accent, #ff0000) 70%, #fff);
  box-shadow:
    0 2px 10px color-mix(in srgb, var(--popup-accent, #ff0000) 45%, transparent),
    0 0 0 1px color-mix(in srgb, var(--popup-accent, #ff0000) 50%, #fff),
    inset 0 1px 0 rgba(255, 255, 255, 0.25);
}

.checkmark::after {
  content: "";
  position: absolute;
  width: 5px;
  height: 9px;
  border-right: 2px solid #fff;
  border-bottom: 2px solid #fff;
  top: 45%;
  left: 50%;
  transform: translate(-50%, -50%) rotateZ(40deg) scale(0);
  opacity: 0;
  transition: all 0.2s;
}

.yt-check:checked + .checkmark::after {
  opacity: 1;
  transform: translate(-50%, -50%) rotateZ(40deg) scale(1);
}

.yt-toggle-label {
  font-size: 11px;
  font-weight: 600;
  line-height: 1.3;
  opacity: 0.95;
}

.yt-field {
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  padding: 12px;
  margin-bottom: 8px;
}
.yt-field > label,
.yt-field-label {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
}

.yt-select,
.quality-selector-mdcm select,
.select-wrapper-mdcm select {
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(0, 0, 0, 0.4);
  color: var(--popup-text, #fff);
  font-size: 13px;
  outline: none;
  cursor: pointer;
  appearance: auto;
}
.yt-select:focus,
.quality-selector-mdcm select:focus {
  border-color: var(--popup-accent, #ff0000);
}

.slider-container-mdcm {
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  padding: 12px;
}
.slider-mdcm,
.yt-range {
  width: 100%;
  accent-color: var(--popup-accent, #ff0000);
  height: 6px;
  cursor: pointer;
  margin: 10px 0;
}
.reset-btn-mdcm,
.yt-btn {
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.08);
  color: var(--popup-text, #fff);
  border-radius: 8px;
  cursor: pointer;
  font-size: 11px;
  font-weight: 600;
}
.reset-btn-mdcm:hover,
.yt-btn:hover {
  background: rgba(255, 255, 255, 0.12);
}
.yt-btn-accent {
  background: var(--popup-accent, #ff0000);
  border-color: transparent;
  color: #fff;
}

.color-picker-mdcm {
  width: 50px;
  height: 28px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  cursor: pointer;
}
.card-items-end {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  width: 100%;
}
.option-mdcm {
  display: flex;
  align-items: center;
  padding: 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  gap: 6px;
  color: var(--popup-text, #fff);
}
.radio-mdcm {
  width: 14px;
  height: 14px;
  accent-color: var(--popup-accent, #ff0000);
}
.checkbox-mdcm {
  accent-color: var(--popup-accent, #ff0000);
}

.popup-footer,
.actions-mdcm {
  flex-shrink: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 10px 12px;
  background: var(--popup-bg, #0c0c0c);
  text-align: center;
}
.popup-footer-versions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 10px;
  opacity: 0.45;
  margin-bottom: 6px;
}
.popup-footer a,
.developer-mdcm a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 11px;
  opacity: 0.55;
  color: var(--popup-text, #fff);
  text-decoration: none;
  transition: opacity 0.15s;
}
.popup-footer a:hover,
.developer-mdcm a:hover {
  opacity: 1;
}
.developer-mdcm {
  font-size: 11px;
  color: inherit;
}

.yt-home-hero {
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), transparent);
  padding: 20px;
  margin-bottom: 12px;
}
.yt-home-hero h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.yt-home-hero p {
  margin: 8px 0 0;
  font-size: 13px;
  line-height: 1.5;
  opacity: 0.7;
}
.yt-home-hero .yt-home-hint {
  font-size: 12px;
  opacity: 0.5;
}
.yt-version-grid,
.yt-action-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 12px;
}
.yt-version-chip {
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  padding: 12px;
}
.yt-version-chip .label {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  opacity: 0.45;
}
.yt-version-chip .value {
  margin-top: 4px;
  font-size: 18px;
  font-weight: 700;
  color: var(--popup-accent, #ff0000);
}
.yt-action-grid button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  color: var(--popup-text, #fff);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.yt-action-grid button:hover {
  background: rgba(255, 255, 255, 0.1);
}
.yt-action-grid button i {
  color: var(--popup-accent, #ff0000);
}

#shareDropdown {
  display: none;
  margin-bottom: 12px;
  padding: 16px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
}
#shareDropdown.is-open {
  display: block;
}
#shareDropdown a {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--popup-text, #fff);
  text-decoration: none;
  font-size: 12px;
  font-weight: 600;
  padding: 10px 12px;
  margin-bottom: 6px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(0, 0, 0, 0.25);
}
#shareDropdown a:hover {
  background: rgba(255, 255, 255, 0.1);
}

#importExportArea {
  display: none;
  padding: 16px;
  margin-bottom: 12px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
}
#importExportArea.active {
  display: block;
}
#importExportArea h3 {
  margin: 0;
  font-size: 14px;
}
#importExportArea textarea {
  width: 100%;
  min-height: 80px;
  margin: 10px 0;
  padding: 8px;
  box-sizing: border-box;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.4);
  color: var(--popup-text, #fff);
  font-size: 11px;
  font-family: ui-monospace, monospace;
  resize: vertical;
}
.action-buttons-mdcm {
  display: flex;
  gap: 8px;
}
.action-btn-mdcm {
  flex: 1;
  padding: 10px;
  border: none;
  border-radius: 12px;
  background: var(--popup-accent, #ff0000);
  color: #fff;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
}

.options-settings-mdcm {
  display: grid;
  gap: 10px;
}
.option-settings-mdcm {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
}
.color-boxes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.color-box {
  width: 22px;
  height: 22px;
  border: 1px solid rgba(221, 221, 221, 0.6);
  border-radius: 6px;
  cursor: pointer;
}
.color-box.selected {
  border: 2px solid var(--popup-accent, #ff0000);
  filter: drop-shadow(0 1px 6px color-mix(in srgb, var(--popup-accent) 60%, transparent));
}

#yt-stats-toggle {
  font-size: 12px;
  color: var(--popup-text, #fff);
  padding: 4px 0;
}
.stat-row {
  margin: 0 0 14px;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
}
.progress {
  height: 6px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 99px;
  margin: 8px 0;
}
.progress-bar {
  height: 100%;
  transition: width 0.3s;
}
.total-bar { background: #44aaff !important; }
.video-bar { background: #00ff88 !important; }
.shorts-bar { background: #ff4444 !important; }

.background-image-container {
  margin-bottom: 12px;
}
.themes-options .options-mdcm {
  max-height: none;
}

#icon-menu-settings {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 7px;
  font-size: 20px;
  color: var(--yt-spec-icon-inactive);
  cursor: pointer;
  user-select: none;
  filter: drop-shadow(2px 4px 6px black);
}

      #yt-stats {
      position: fixed;
      top: 60px;
      right: 20px;
      background: #1a1a1a;
      color: white;
      padding: 15px;
      border-radius: 10px;
      width: 320px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.4);
      font-family: Arial, sans-serif;
      display: none;
      }
  #yt-stats-toggle {
      font-size: 12px;
      color: #fff;
      padding: 12px 20px;
      border-radius: 5px;
      cursor: pointer;
  }
  .stat-row {
      margin: 15px 0;
  }
  .progress {
      height: 6px;
      overflow: hidden;
      background: #333;
      border-radius: 3px;
      margin: 8px 0;
  }
  .progress-bar {
      height: 100%;
      transition: width 0.3s;
  }
  .total-bar { background: #44aaff !important; }
  .video-bar { background: #00ff88 !important; }
  .shorts-bar { background: #ff4444 !important; }
  #cinematics {
    position: absolute !important;
    width: 90vw !important;
    height: 100vh ;
  }
    #cinematics div {
        position: fixed;
      inset: 0px;
      pointer-events: none;
      transform: scale(1.5, 2);
  }
      #cinematics > div > div > canvas:nth-child(1), #cinematics > div > div > canvas:nth-child(2) {
   position: absolute !important;
    width: 90vw !important;
    height: 100vh ;
      }

    // .html5-video-player.unstarted-mode {
    //  background-image: url('https://avatars.githubusercontent.com/u/54366580?v=4');
    // background-repeat: no-repeat;
    // background-position: 50% 50%;
    // display: flex;
    // justify-content: center;
    // align-items: center;
    // }

        .color-picker {
            width: 100%;
            margin: 0;
            padding: 0;
            border: none;
            background: none;
        }
        .slider {
            width: 100%;
        }
         #toggle-panel {
            z-index: 10000;
            color: white;
            padding: 5px;
            border: none;
            cursor: pointer;
            display: flex;
            justify-content: center;
            transition: all 0.5s ease;
            width: 43px;
            border-radius: 100px;
        }

        #icon-menu-settings {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        padding: 7px;
        font-size: 20px;
        color: var(--yt-spec-icon-inactive);
        cursor: pointer;
        user-select: none;
        filter: drop-shadow(2px 4px 6px black);
        }

        .theme-option {
            margin-bottom: 15px;
        }
        .theme-option label {
            display: flex;
            align-items: center;
        }
       .theme-option {
    position: relative;
    width: auto;
    margin-bottom: 10px;
    padding: 10px;
    border-radius: 4px;
    cursor: pointer;
}

.theme-preview {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 10px;
    border: 1px solid #000;
    z-index: 1;
}

.theme-option input[type="radio"] {
    position: relative;
    z-index: 2;
    margin-right: 10px;
    cursor: pointer;
}

.theme-name {
    position: relative;
    z-index: 2;
    font-size: 15px;
    color: #fff;
}

.theme-option label {
    display: flex;
    align-items: center;
    width: 100%;
    position: relative;
    z-index: 2;
}

  .buttons-tranlate, .select-traductor {
        background: #000;
        font-size: 10px;
        border: none;
        color: #fbf4f4 !important;
        padding: 3px 0;
        margin-left: 10px;
        width: 70px;
        border-radius: 10px;
        }
        .buttons-tranlate:hover {
        cursor: pointer;
        background-color: #6b6b6b;
        }
         button.botones_div {
         margin: 0;
         padding: 0;
         }
         button.botones_div:hover {
         cursor: pointer;
         color: #6b6b6b !important;
         }

        .tab-button:hover {
          background-color: #ec3203 !important;
          color: #ffffff !important;
          cursor: pointer;
        }

        .traductor-container {
            display: inline-block;
            align-items: center;
            gap: 8px;
            margin-top: 4px;
          }

        #eyes {
      opacity: 0;
      position: absolute;
      height: 24px;
      left: 0;
      width: 24px;
    }

    /* width */
    ::-webkit-scrollbar {
      width: 4px;
      height: 10px;
    }

    /* Track */
    ::-webkit-scrollbar-track {
      background: ##d5d5d5;

    }

    /* Handle */
    ::-webkit-scrollbar-thumb {
      background: #000;

    }

    .color-boxes {
      display: flex;
      gap: 8px;
    }
    .color-box {
      width: 20px;
      height: 20px;
      border: 1px solid rgb(221 221 221 / 60%);
      border-radius: 4px;
      cursor: pointer;
    }
    .color-box.selected {
      border: 2px solid var(--primary-custom);
      filter: drop-shadow(0px 1px 6px red);
    }

    .containerButtons {
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }
    .containerButtons > button:hover {
      cursor: pointer;
    }

        /* Download Container Styles */
        .download-container {
          width: 50%;
          padding: 12px;
          border-radius: 8px;
          margin-top: 8px;
          transition: all 0.3s ease;
        }

        .download-container.video {
          background: linear-gradient(135deg, #ff4444, #cc0000);
          color: white;
        }

        .download-container.audio {
          background: linear-gradient(135deg, #00cc44, #009933);
          color: white;
        }

        .download-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .download-text {
          font-weight: 600;
          font-size: 14px;
        }

        .download-quality {
          font-size: 12px;
          opacity: 0.9;
        }

        .progress-container {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 6px;
        }

        .progress-bar {
          flex: 1;
          height: 6px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: rgba(255, 255, 255, 0.8);
          border-radius: 3px;
          width: 0%;
          transition: width 0.3s ease;
        }

        .progress-text {
          font-size: 12px;
          font-weight: 500;
          min-width: 30px;
        }

        .download-footer {
          font-size: 10px;
          opacity: 0.7;
          text-align: center;
        }
        .download-footer a {
          text-decoration: none;
          color: #fff;
        }

        .download-container.completed {
          color: #fff;
          background: linear-gradient(135deg, #00cc44, #009933) !important;
        }

        .download-container.completed .download-text {
          font-weight: 700;
        }

      /* Bookmarks panel (under video buttons) */
      .yt-bookmarks-panel {
        margin-top: 10px;
        background: rgba(255,255,255,0.06);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 10px;
        padding: 8px;
      }
      .yt-bm-empty {
        font-size: 12px;
        color: var(--text-custom-secondary);
      }
      .yt-bm-item {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: 8px;
        align-items: center;
        padding: 6px;
        border-radius: 8px;
      }
      .yt-bm-item:hover {
        background: rgba(255,255,255,0.06);
      }
      .yt-bm-go {
        border: none;
        border-radius: 6px;
        padding: 4px 8px;
        background: rgba(34,197,94,0.2);
        color: #fff;
        cursor: pointer;
        font-size: 12px;
        white-space: nowrap;
      }
      .yt-bm-label {
        font-size: 12px;
        color: var(--text-custom);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .yt-bm-del {
        border: none;
        border-radius: 6px;
        padding: 4px 8px;
        background: rgba(239,68,68,0.2);
        color: #fff;
        cursor: pointer;
        font-size: 12px;
      }

      /* Continue watching panel (under video buttons) */
      .yt-continue-watching-panel {
        margin-top: 10px;
        background: rgba(255,255,255,0.06);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 10px;
        padding: 8px;
      }
      .yt-cw-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 8px;
      }
      .yt-cw-header-title {
        font-size: 12px;
        font-weight: 600;
        color: var(--text-custom, #fff);
      }
      .yt-cw-clear {
        border: none;
        border-radius: 6px;
        padding: 4px 8px;
        background: rgba(239,68,68,0.18);
        color: #fff;
        cursor: pointer;
        font-size: 12px;
      }
      .yt-cw-empty {
        font-size: 12px;
        color: var(--text-custom-secondary, #aaa);
      }
      .yt-cw-item {
        display: grid;
        grid-template-columns: auto 1fr auto;
        gap: 10px;
        align-items: center;
        padding: 8px;
        border-radius: 10px;
      }
      .yt-cw-item:hover {
        background: rgba(255,255,255,0.06);
      }
      .yt-cw-thumb-wrap {
        width: 72px;
        height: 40px;
        border-radius: 8px;
        overflow: hidden;
        background: rgba(255,255,255,0.08);
        flex: none;
      }
      .yt-cw-thumb {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .yt-cw-title {
        font-size: 12px;
        font-weight: 600;
        color: var(--text-custom, #fff);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 520px;
      }
      .yt-cw-meta {
        font-size: 12px;
        color: var(--text-custom-secondary, #aaa);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .yt-cw-actions {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .yt-cw-go {
        border: none;
        border-radius: 6px;
        padding: 4px 8px;
        background: rgba(34,197,94,0.2);
        color: #fff;
        cursor: pointer;
        font-size: 12px;
        white-space: nowrap;
      }
      .yt-cw-del {
        border: none;
        border-radius: 6px;
        padding: 4px 8px;
        background: rgba(239,68,68,0.2);
        color: #fff;
        cursor: pointer;
        font-size: 12px;
      }

      /* Transcript panel (copy / download .txt) */
      .yt-transcript-panel {
        margin-top: 10px;
        background: rgba(255,255,255,0.06);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 10px;
        padding: 10px;
        text-align: left;
      }
      .yt-tr-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 8px;
      }
      .yt-tr-title {
        font-size: 13px;
        font-weight: 600;
        color: var(--text-custom, #fff);
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .yt-tr-close {
        border: none;
        background: transparent;
        color: var(--text-custom-secondary, #aaa);
        cursor: pointer;
        font-size: 13px;
        line-height: 1;
        padding: 4px 6px;
        border-radius: 6px;
      }
      .yt-tr-close:hover {
        background: rgba(255,255,255,0.1);
        color: #fff;
      }
      .yt-tr-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 10px;
        margin-bottom: 8px;
      }
      .yt-tr-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 11px;
        color: var(--text-custom-secondary, #aaa);
      }
      .yt-tr-field select {
        background: rgba(0,0,0,0.35);
        color: var(--text-custom, #fff);
        border: 1px solid rgba(255,255,255,0.2);
        border-radius: 6px;
        padding: 5px 8px;
        font-size: 12px;
        max-width: 220px;
      }
      .yt-tr-check {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: var(--text-custom, #fff);
        padding-bottom: 5px;
        cursor: pointer;
      }
      .yt-tr-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 8px;
      }
      .yt-tr-btn {
        border: none;
        border-radius: 6px;
        padding: 6px 12px;
        background: rgba(255,255,255,0.14);
        color: #fff;
        cursor: pointer;
        font-size: 12px;
        font-weight: 600;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .yt-tr-btn:hover:not(:disabled) {
        background: rgba(255,255,255,0.22);
      }
      .yt-tr-btn.primary {
        background: rgba(239,68,68,0.85);
      }
      .yt-tr-btn.primary:hover:not(:disabled) {
        background: rgba(239,68,68,1);
      }
      .yt-tr-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .yt-tr-status {
        font-size: 11px;
        color: var(--text-custom-secondary, #aaa);
        margin-bottom: 6px;
        min-height: 14px;
      }
      .yt-tr-status[data-kind="error"] {
        color: #f87171;
      }
      .yt-tr-empty {
        font-size: 12px;
        color: var(--text-custom-secondary, #aaa);
      }
      .yt-tr-preview {
        margin: 0;
        max-height: 240px;
        overflow: auto;
        padding: 8px;
        background: rgba(0,0,0,0.3);
        border-radius: 8px;
        font-size: 12px;
        line-height: 1.5;
        color: var(--text-custom, #fff);
        white-space: pre-wrap;
        word-break: break-word;
        font-family: inherit;
      }
      .yt-tr-preview:empty {
        display: none;
      }

      /* Shorts channel name label (Home/feed Shorts lockups) */
      html:not([data-mdcm-shorts-channel-name="1"]) .yt-tools-shorts-channel-name {
        display: none !important;
      }
      .yt-tools-shorts-channel-name {
        font-size: 12px;
        line-height: 1.2;
        color: var(--yt-spec-text-secondary, #aaa);
        margin-bottom: 2px;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .yt-tools-shorts-stats-wrap {
        margin-top: 4px;
        font-size: 11px;
        line-height: 1.2;
        color: var(--yt-spec-text-secondary, #aaa);
      }
      .yt-tools-shorts-stats-wrap .yt-tools-shorts-stats-row {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 2px;
      }

      /* Shorts action bar: compact so all buttons fit in the reel frame */
      reel-action-bar-view-model .yt-tools-shorts-action,
      .ytReelPlayerOverlayViewModelActionsContainer .yt-tools-shorts-action {
        display: flex !important;
        flex-direction: column;
        align-items: center;
        margin: 0 0 6px;
        pointer-events: auto;
        z-index: 2;
      }
      reel-action-bar-view-model .yt-tools-shorts-action__btn,
      .ytReelPlayerOverlayViewModelActionsContainer .yt-tools-shorts-action__btn {
        border-radius: 50% !important;
        width: 36px !important;
        height: 36px !important;
        min-width: 36px !important;
        padding: 0 !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
        background: rgba(255, 255, 255, 0.1) !important;
        color: #fff !important;
        border: none !important;
        cursor: pointer;
        backdrop-filter: blur(8px);
      }
      reel-action-bar-view-model .yt-tools-shorts-action__icon,
      .ytReelPlayerOverlayViewModelActionsContainer .yt-tools-shorts-action__icon {
        display: inline-flex;
        width: 18px;
        height: 18px;
      }
      reel-action-bar-view-model .yt-tools-shorts-action__icon svg,
      .ytReelPlayerOverlayViewModelActionsContainer .yt-tools-shorts-action__icon svg {
        width: 18px;
        height: 18px;
        color: currentColor;
      }
      reel-action-bar-view-model .yt-tools-shorts-action__icon svg[fill="none"],
      .ytReelPlayerOverlayViewModelActionsContainer .yt-tools-shorts-action__icon svg[fill="none"] {
        fill: none !important;
        stroke: currentColor;
      }
      reel-action-bar-view-model .yt-tools-shorts-action__label,
      reel-action-bar-view-model .yt-tools-shorts-action__label [role="text"],
      .ytReelPlayerOverlayViewModelActionsContainer .yt-tools-shorts-action__label,
      .ytReelPlayerOverlayViewModelActionsContainer .yt-tools-shorts-action__label [role="text"] {
        color: #fff !important;
        opacity: 1 !important;
        font-size: 11px !important;
        line-height: 1.15 !important;
        text-align: center !important;
        margin-top: 3px !important;
        max-width: 48px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* Like vs dislike bar (under likes/dislikes) */
      #yt-like-dislike-bar-mdcm {
        height: 6px;
        border-radius: 999px;
        overflow: hidden;
        margin-top: 6px;
        background: rgba(255,255,255,0.12);
        max-width: 305px;
      }
      #yt-like-dislike-bar-mdcm .like {
        height: 100%;
        background: #22c55e;
        float: left;
      }
      #yt-like-dislike-bar-mdcm .dislike {
        height: 100%;
        background: #ef4444;
        float: left;
      }

        .progress-retry-btn {
          position: absolute;
          top: 116px;
          right: 50%;
          width: 24px;
          height: 24px;
          border: none;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          transition: all 0.3s ease;
        }

        .progress-retry-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }

        .download-again-btn {
          position: absolute;
          top: 116px;
          left: 50%;
          width: 24px;
          height: 24px;
          border: none;
          border-radius: 50%;
          background: rgba(34, 197, 94, 0.35);
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          transition: all 0.3s ease;
        }

        .download-again-btn:hover {
          background: rgba(34, 197, 94, 0.5);
          transform: scale(1.1);
        }

        .download-container.completed .progress-retry-btn {
          right: calc(50% + 18px);
        }

        .download-container.completed .download-again-btn {
          left: calc(50% + 18px);
        }

        .download-container {
          position: relative;
        }

        .yt-download-history-panel {
          margin-top: 10px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 10px;
          padding: 8px;
          color: var(--text-custom-secondary, #ddd);
        }
        .yt-dl-history-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 8px;
        }
        .yt-dl-history-head strong {
          color: var(--text-custom-primary, #fff);
          font-size: 13px;
        }
        .yt-dl-history-clear {
          border: 1px solid rgba(255,255,255,0.18);
          background: transparent;
          color: inherit;
          border-radius: 999px;
          padding: 2px 10px;
          font-size: 11px;
          cursor: pointer;
        }
        .yt-dl-history-clear:disabled {
          opacity: 0.45;
          cursor: default;
        }
        .yt-dl-history-empty {
          font-size: 12px;
          opacity: 0.8;
          padding: 4px 2px 2px;
        }
        .yt-dl-history-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-height: 220px;
          overflow: auto;
        }
        .yt-dl-history-item {
          display: grid;
          grid-template-columns: 42px 1fr auto;
          gap: 8px;
          align-items: center;
          padding: 6px;
          border-radius: 8px;
          background: rgba(0,0,0,0.18);
        }
        .yt-dl-history-thumb {
          width: 42px;
          height: 42px;
          border-radius: 6px;
          object-fit: cover;
          background: rgba(255,255,255,0.08);
        }
        .yt-dl-history-thumb--empty {
          background: linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04));
        }
        .yt-dl-history-title {
          font-size: 12px;
          color: var(--text-custom-primary, #fff);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 180px;
        }
        .yt-dl-history-sub {
          font-size: 10px;
          opacity: 0.75;
          margin-top: 2px;
        }
        .yt-dl-history-open {
          width: 28px;
          height: 28px;
          border: none;
          border-radius: 50%;
          background: rgba(34, 197, 94, 0.28);
          color: #fff;
          cursor: pointer;
        }
        .yt-dl-history-open:hover {
          background: rgba(34, 197, 94, 0.45);
        }

        #yt-dl-tour {
          position: fixed;
          inset: 0;
          z-index: 2147483000;
          pointer-events: none;
        }
        .yt-dl-tour-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.45);
          pointer-events: auto;
        }
        .yt-dl-tour-highlight {
          position: fixed;
          border: 2px solid #22c55e;
          border-radius: 12px;
          box-shadow: 0 0 0 9999px rgba(0,0,0,0.45);
          pointer-events: none;
          transition: top 0.15s ease, left 0.15s ease, width 0.15s ease, height 0.15s ease;
          z-index: 1;
        }
        .yt-dl-tour-card {
          position: fixed;
          left: 50%;
          bottom: 28px;
          transform: translateX(-50%);
          width: min(360px, calc(100vw - 24px));
          background: #121212;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 14px;
          padding: 14px 16px;
          pointer-events: auto;
          box-shadow: 0 16px 40px rgba(0,0,0,0.45);
          z-index: 2;
        }
        .yt-dl-tour-step {
          font-size: 11px;
          opacity: 0.7;
          margin-bottom: 4px;
        }
        .yt-dl-tour-title {
          display: block;
          font-size: 15px;
          margin-bottom: 6px;
        }
        .yt-dl-tour-text {
          margin: 0 0 12px;
          font-size: 13px;
          line-height: 1.4;
          opacity: 0.9;
        }
        .yt-dl-tour-actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
        }
        .yt-dl-tour-skip,
        .yt-dl-tour-next {
          border: none;
          border-radius: 999px;
          padding: 7px 14px;
          cursor: pointer;
          font-size: 12px;
        }
        .yt-dl-tour-skip {
          background: transparent;
          color: #ddd;
          border: 1px solid rgba(255,255,255,0.18);
        }
        .yt-dl-tour-next {
          background: #22c55e;
          color: #04140a;
          font-weight: 700;
        }

        .download-actions {
          display: flex;
          gap: 8px;
          margin-bottom: 8px;
        }

        .download-btn {
          flex: 1;
          padding: 8px 16px;
          border: none;
          border-radius: 4px;
          font-weight: 600;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          color: white;
        }

        .download-btn.video-btn {
          background: linear-gradient(135deg, #ff6666, #ff4444);
        }

        .download-btn.audio-btn {
          background: linear-gradient(135deg, #00dd55, #00cc44);
        }

        .download-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        }

        .download-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .retry-btn {
          padding: 8px 16px;
          border: none;
          border-radius: 4px;
          font-weight: 600;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          background: linear-gradient(135deg, #ffaa00, #ff8800);
          color: white;
        }

        .retry-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }

      body {
      padding: 0;
      margin: 0;
      overflow-y: scroll;
      overflow-x: hidden;
      }
      .style-scope.ytd-comments {
      overflow-y: auto;
      overflow-x: hidden;
      height: auto;
      }
      ytd-comment-view-model[is-reply] #author-thumbnail.ytd-comment-view-model yt-img-shadow.ytd-comment-view-model, ytd-comment-view-model[is-creator-reply] #author-thumbnail.ytd-comment-view-model yt-img-shadow.ytd-comment-view-model {
        width: 40px;
        height: 40px;
        border-radius: 50%;
      }
        img.yt-img-shadow {
        border-radius: 50% !important;
        }
        #author-thumbnail.ytd-comment-view-model yt-img-shadow.ytd-comment-view-model {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          overflow: visible;
        }
      ytd-item-section-renderer.ytd-watch-next-secondary-results-renderer {
        --ytd-item-section-item-margin: 8px;
        overflow-y: auto;
        overflow-x: hidden;
        height: auto;
      }
      .right-section.ytcp-header {
      display: flex;
      flex: 1;
      align-items: center;
      gap: 45px;
      justify-content: end;
    }
      #meta.ytd-playlist-panel-video-renderer {
    min-width: 0;
    padding: 0 8px;
    display: flexbox;
    display: flex;
    flex-direction: column-reverse;
    flex: 1;
    flex-basis: 0.000000001px;
}

    .containerall {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      padding-bottom: 30px;
      max-width: 800px;
      margin: auto;
    }
    }
    .container .botoncalidades {
      margin: 3px 2px;
      width: 24.6%;
    }

    .botoncalidades:first-child {
      background-color: #0af;
    }

    .botoncalidades:last-child {
      background-color: red;
      width: 100px;
    }

    .selectcalidades,
    .botoncalidades,
    .selectcalidadesaudio {
      width: 50%;
      height: 27.8px;
      background-color: #fff;
      color: #000;
      font-size: 25px;
      text-align: center;
      border: 1px solid black;
      border-radius: 10px;
      border: none;
      font-size: 20px;
      margin: 2px 2px;
    }

    .botoncalidades {
      width: 70px;
      height: 30px;
      background-color: rgb(4, 156, 22);
      border: 0px solid #000;
      color: #fff;
      font-size: 20px;
      border-radius: 10px;
      margin: 2px 2px;
    }

    .botoncalidades:hover,
    .bntcontainer:hover {
      cursor: pointer;
    }

   .ocultarframe,
    .ocultarframeaudio {
      display: none;
    }
      .checked_updates {
      cursor: pointer;
      }

      #export-config, #import-config {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        background-color: var(--yt-enhance-menu-accent, --primary-custom) !important;;
        color: #ffffff;
        border: none;
        padding: 5px;
      }
        #export-config:hover, #import-config:hover {
          background-color: #ff0000;
          color: #ffffff;
          cursor: pointer;
        }

        .yt-image-avatar-download {
          position: absolute;
          bottom: -10px;
          right: -14px;
          border: none;
          z-index: 1000;
          background: transparent;
          filter: drop-shadow(1px 0 6px red);
          color: var(--ytcp-text-primary);
          cursor: pointer;
        }

        .custom-classic-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: rgba(255,255,255,0.1);
          border-radius: 50%;
          border: none;
          width: 48px;
          height: 48px;
          color: var(--yt-spec-icon-inactive);
          font-size: 24px;
          margin: 0px 8px;
          cursor: pointer;
        }
        .custom-classic-btn:hover {
          background-color: rgba(255,255,255,0.2);
        }
        .background-image-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        margin: 10px 0;
      }

      .background-image-preview {
        width: 160px;
        height: 90px;
        border-radius: 10px;
        background-size: cover;
        background-position: center;
        border: 2px solid #444;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: box-shadow 0.2s;
        box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        overflow: hidden;
      }

      .background-image-preview:hover .background-image-overlay {
        opacity: 1;
      }

      .background-image-overlay {
        position: absolute;
        top: 0; left: 0; right: 0; bottom: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #fff;
        background: rgba(0,0,0,0.35);
        font-size: 18px;
        opacity: 0;
        transition: opacity 0.2s;
        pointer-events: none;
      }

      .background-image-preview:hover .background-image-overlay,
      .background-image-preview:focus .background-image-overlay {
        opacity: 1;
      }

      .background-image-overlay i {
        font-size: 28px;
        margin-bottom: 4px;
      }

      .background-image-text {
        font-size: 13px;
        font-weight: 500;
        text-shadow: 0 1px 4px #000;
      }

      .remove-background-image {
        position: absolute;
        top: 6px;
        right: 6px;
        background: #e74c3c;
        color: #fff;
        border: none;
        border-radius: 50%;
        width: 26px;
        height: 26px;
        font-size: 18px;
        cursor: pointer;
        z-index: 2;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 0;
        line-height: 1;
        box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        transition: background 0.2s;
      }
      .remove-background-image:hover {
        background: #c0392b;
      }
      .background-image-preview.has-image .remove-background-image {
        display: flex;
      }

      ytd-feed-filter-chip-bar-renderer[not-sticky] #chips-wrapper.ytd-feed-filter-chip-bar-renderer {
        padding: 10px;
      }
      .text-description-download {
        font-size: 12px;
        text-align: center;
        margin-top: 10px;
        }
`);const uo=`
    <main>
    <div class="container">
    <form>
      <div class="containerButtons">
      
  <button title="Image video" class="botones_div" type="button" id="imagen">

  <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-photo-down" width="24"
    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
    stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M15 8h.01"></path>
    <path d="M12.5 21h-6.5a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v6.5"></path>
    <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l4 4"></path>
    <path d="M14 14l1 -1c.653 -.629 1.413 -.815 2.13 -.559"></path>
    <path d="M19 16v6"></path>
    <path d="M22 19l-3 3l-3 -3"></path>
  </svg>
</button>
  
      
  <button title="Buffer video" type="button" class="buffer_video botones_div">
 <svg width="24"  height="24"  viewBox="0 0 24 24"  fill="none"  stroke="currentColor"  stroke-width="2"  stroke-linecap="round"  stroke-linejoin="round"  class="icon icon-tabler icons-tabler-outline icon-tabler-align-box-right-stretch"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 17h2" /><path d="M3 5a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14z" /><path d="M11 12h6" /><path d="M13 7h4" /></svg>
</button>
  
      
  <div style="position:relative; ">
  <button title="Filter eyes" class="botones_div" type="button">
    <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-brightness-half"
      width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
      fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
      <path d="M12 9a3 3 0 0 0 0 6v-6z"></path>
      <path
        d="M6 6h3.5l2.5 -2.5l2.5 2.5h3.5v3.5l2.5 2.5l-2.5 2.5v3.5h-3.5l-2.5 2.5l-2.5 -2.5h-3.5v-3.5l-2.5 -2.5l2.5 -2.5z">
      </path>
    </svg>
    <input id="eyes" list="presetColors" type="color" value="#ffffff">
  <datalist id="presetColors">
    <option value="#000000" />
    <option value="#fbff00" />
    <option value="#ff0000" />
    <option value="#00ff00" />
    <option value="#0000ff" />
  </datalist>
  <div id="ojosprotect"
  style="position: fixed; pointer-events: none; width: 100%; height: 100%; left: 0px; top: 0px; opacity: 0.2; z-index: 10; display: block;">
  </div>
</div>
</button>
  
      
  <button title="reset" class="botones_div" type="button" id="reset_button">
  <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-power" width="24"
    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
    stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M7 6a7.75 7.75 0 1 0 10 0"></path>
    <path d="M12 4l0 8"></path>
  </svg>
</button>
  
      
  <button title="Repeat video" class="botones_div" type="button" id="repeatvideo">

  <svg  xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-repeat" width="24"
    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
    stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3"></path>
    <path d="M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3"></path>
  </svg>
</button>
  
      
  <button title="Add bookmark" type="button" id="yt-bookmark-add" class="botones_div">
    <svg width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
      <path d="M7 4h10a2 2 0 0 1 2 2v14l-7 -4l-7 4v-14a2 2 0 0 1 2 -2z" />
      <path d="M12 7v6" />
      <path d="M9 10h6" />
    </svg>
  </button>
  
      
  <button title="Show bookmarks" type="button" id="yt-bookmark-toggle" class="botones_div">
    <svg width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
      <path d="M9 6h11" />
      <path d="M9 12h11" />
      <path d="M9 18h11" />
      <path d="M5 6h.01" />
      <path d="M5 12h.01" />
      <path d="M5 18h.01" />
    </svg>
  </button>
  
      
  <button title="History" type="button" id="yt-cw-history-toggle" class="botones_div" style="display:none;">
    <svg width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
      <path d="M12 8v4l3 3" />
      <path d="M3 12a9 9 0 1 0 3 -6.7" />
      <path d="M3 4v4h4" />
    </svg>
  </button>
  
      
  <button title="Transcript (copy / download .txt)" type="button" id="yt-transcript-btn" class="botones_div">
  <svg width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 3v4a1 1 0 0 0 1 1h4" /><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" /><path d="M9 9h1" /><path d="M9 13h6" /><path d="M9 17h6" /></svg>
</button>
  
      
  <button title="MP4" type="button" class="btn1 botones_div">
  <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-file-download"
    width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
    stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M14 3v4a1 1 0 0 0 1 1h4"></path>
    <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"></path>
    <path d="M12 17v-6"></path>
    <path d="M9.5 14.5l2.5 2.5l2.5 -2.5"></path>
  </svg>
</button>
<button title="MP3" type="button" class="btn2 botones_div">

  <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-file-music" width="24"
    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
    stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M14 3v4a1 1 0 0 0 1 1h4"></path>
    <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"></path>
    <path d="M11 16m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
    <path d="M12 16l0 -5l2 1"></path>
  </svg>
</button>
<button title="Close" type="button" class="btn3 botones_div">
<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-circle-x" width="24"
  height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
  stroke-linecap="round" stroke-linejoin="round">
  <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
  <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
  <path d="M10 10l4 4m0 -4l-4 4"></path>
</svg>
</button>
<button title="Download history" type="button" id="yt-dl-history-toggle" class="botones_div">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M12 8l0 4l2 2" />
    <path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5" />
  </svg>
</button>
<button title="Download help" type="button" id="yt-dl-tour-toggle" class="botones_div">
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
    <path d="M12 17l0 .01" />
    <path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4" />
  </svg>
</button>
  
      

  <button title="External Download" type="button" class="external_link botones_div">

  <svg class="icon icon-tabler icon-tabler-external-link" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
      <path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"></path>
      <path d="M11 13l9 -9"></path>
      <path d="M15 4h5v5"></path>
   </svg>
</button>

  
      

  <button title="view External no cookie" type="button" class="view_external_link botones_div">

  <svg width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 16m0 1a1 1 0 0 1 1 -1h3a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-3a1 1 0 0 1 -1 -1z" /><path d="M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-6" /><path d="M12 8h4v4" /><path d="M16 8l-5 5" /></svg>
</button>

  
      
  <button title="Picture to picture" type="button" class="video_picture_to_picture botones_div">

  <svg width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M11 19h-6a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v4" /><path d="M14 14m0 1a1 1 0 0 1 1 -1h5a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-5a1 1 0 0 1 -1 -1z" /></svg>
</button>

  
      
  <button title="Screenshot video" type="button" class="screenshot_video botones_div">
  <svg width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 8h.01" /><path d="M6 13l2.644 -2.644a1.21 1.21 0 0 1 1.712 0l3.644 3.644" /><path d="M13 13l1.644 -1.644a1.21 1.21 0 0 1 1.712 0l1.644 1.644" /><path d="M4 8v-2a2 2 0 0 1 2 -2h2" /><path d="M4 16v2a2 2 0 0 0 2 2h2" /><path d="M16 4h2a2 2 0 0 1 2 2v2" /><path d="M16 20h2a2 2 0 0 0 2 -2v-2" /></svg>
</button>

  
      
  <button title="Check new updates" type="button" class="checked_updates botones_div">
  <svg width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4" /><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4" /></svg>
</button>
  
      </div>
      <div id="yt-bookmarks-panel" class="yt-bookmarks-panel" style="display:none;"></div>
      <div id="yt-continue-watching-panel" class="yt-continue-watching-panel" style="display:none;"></div>
      <div id="yt-transcript-panel" class="yt-transcript-panel" style="display:none;"></div>
      <div id="yt-download-history-panel" class="yt-download-history-panel" style="display:none;"></div>
      <div>
      </div>
    </form>

    </div>
    <div class="content_collapsible_colors" style="margin-top: 10px">

    <form class="formulariodescarga ocultarframe" action="">
    <div class="containerall">
    <select class="selectcalidades ocultarframe" required>
      <option selected disabled>Calidad del video / Quality video</option>
      <option value="144">144p Mp4</option>
      <option value="240">240p Mp4</option>
      <option value="360">360p Mp4</option>
      <option value="480">480p Mp4</option>
      <option value="720">720p HD Mp4 Default</option>
      <option value="1080">1080p FULL HD Mp4</option>
      <option value="4k">2160p 4K WEBM</option>
      <option value="8k">4320p 8K WEBM</option>
      </select>
      <div id="descargando" class="download-container ocultarframe">
        <button class="progress-retry-btn" title="Retry" style="display: none;">
        <i class="fa-solid fa-rotate-right"></i>
        </button>
        <button class="download-again-btn" title="Download again" style="display: none;">
        <i class="fa-solid fa-download"></i>
        </button>
        <div class="download-info">
          <span class="download-text">Download Video And Please Wait...</span>
          <span class="download-quality"></span>
        </div>
        <div class="download-actions">
          <button class="download-btn video-btn">Download</button>
          <button class="retry-btn" style="display: none;">Retry</button>
        </div>
        <div class="progress-container" style="display: none;">
          <div class="progress-bar">
            <div class="progress-fill"></div>
          </div>
          <span class="progress-text">0%</span>
        </div>
        <div class="download-footer">
          <a href="https://github.com/DeveloperMDCM/" target="_blank"> <i class="fa-brands fa-github"></i> by: DeveloperMDCM</a>
        </div>
        <h1 class="text-description-download">
          <span >Enable pop-ups on YouTube to download audio or video</span>
        </h1>
      </div>
    </div>
    </form>
    <form class="formulariodescargaaudio ocultarframe" action="">
    <div class="containerall">
    <select class="selectcalidadesaudio ocultarframeaudio" required>
      <option selected disabled>Calidad del Audio / Quality Audio</option>
      <option value="flac">Audio FLAC UHQ</option>
      <option value="wav">Audio WAV UHQ</option>
      <option value="webm">Audio WEBM UHQ</option>
      <option value="mp3">Audio MP3 Default</option>
      <option value="m4a">Audio M4A</option>
      <option value="aac">Audio AAC</option>
      <option value="opus">Audio OPUS</option>
      <option value="ogg">Audio OGG</option>
      </select>
      <div id="descargandomp3" class="download-container ocultarframeaudio">
        <button class="progress-retry-btn" title="Retry" style="display: none;">
        <i class="fa-solid fa-rotate-right"></i>
        </button>
        <button class="download-again-btn" title="Download again" style="display: none;">
        <i class="fa-solid fa-download"></i>
        </button>
        <div class="download-info">
          <span class="download-text">Download Audio And Please Wait...</span>
          <span class="download-quality"></span>
        </div>
        <div class="download-actions">
          <button class="download-btn audio-btn">Download</button>
          <button class="retry-btn" style="display: none;">Retry</button>
        </div>
        <div class="progress-container" style="display: none;">
          <div class="progress-bar">
            <div class="progress-fill"></div>
          </div>
          <span class="progress-text">0%</span>
        </div>
         <div class="download-footer">
          <a href="https://github.com/DeveloperMDCM/" target="_blank"><i class="fa-brands fa-github"></i> by: DeveloperMDCM</a>
        </div>
         <h1 class="text-description-download">
          <span >Enable pop-ups on YouTube to download audio or video</span>
        </h1>
      </div>
    </div>
    </form>
      </main>
  `,zt=[{name:"Default / Reload",gradient:"",textColor:"",raised:"",btnTranslate:"",CurrentProgressVideo:"",videoDuration:"",colorIcons:"",textLogo:"",primaryColor:"",secondaryColor:""},{name:"Midnight Blue",gradient:"linear-gradient(135deg, #1e3a8a, #3b82f6)",textColor:"#ffffff",raised:"#f00",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Forest Green",gradient:"linear-gradient(135deg, #14532d, #22c55e)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Sunset Orange",gradient:"linear-gradient(135deg, #7c2d12, #f97316)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Royal Purple",gradient:"linear-gradient(135deg, #4c1d95, #8b5cf6)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Cherry Blossom",gradient:"linear-gradient(135deg, #a9005c, #fc008f)",textColor:"#ffffff",raised:"#fc008f",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Red Dark",gradient:"linear-gradient(135deg, #790909, #f70131)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Raind",gradient:"linear-gradient(90deg, #3f5efb 0%, #fc466b 100%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Neon",gradient:"linear-gradient(273deg, #ee49fd 0%, #6175ff 100%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Azure",gradient:"linear-gradient(273deg, #0172af 0%, #74febd 100%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Butterfly",gradient:"linear-gradient(273deg, #ff4060 0%, #fff16a 100%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Colombia",gradient:"linear-gradient(174deg, #fbf63f 0%, #0000bb 45%, #ff0000 99%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Mexico",gradient:"linear-gradient(180deg, #006847 0%, #ffffff 48%, #ce1126 100%)",textColor:"#1a1a1a",raised:"#006847",btnTranslate:"#000",CurrentProgressVideo:"#ce1126",videoDuration:"#1a1a1a",colorIcons:"#1a1a1a",textLogo:"#ce1126"},{name:"Brazil",gradient:"linear-gradient(135deg, #009c3b 0%, #ffdf00 50%, #002776 100%)",textColor:"#ffffff",raised:"#002776",btnTranslate:"#000",CurrentProgressVideo:"#ffdf00",videoDuration:"#fff",colorIcons:"#002776",textLogo:"#ffdf00"},{name:"Argentina",gradient:"linear-gradient(180deg, #74acdf 0%, #ffffff 45%, #74acdf 100%)",textColor:"#0a2540",raised:"#74acdf",btnTranslate:"#000",CurrentProgressVideo:"#fcbf49",videoDuration:"#0a2540",colorIcons:"#c58b00",textLogo:"#0a2540"},{name:"Spain",gradient:"linear-gradient(180deg, #aa151b 0%, #f1bf00 45%, #aa151b 100%)",textColor:"#ffffff",raised:"#aa151b",btnTranslate:"#000",CurrentProgressVideo:"#f1bf00",videoDuration:"#fff",colorIcons:"#aa151b",textLogo:"#f1bf00"},{name:"France",gradient:"linear-gradient(90deg, #002395 0%, #ffffff 50%, #ed2939 100%)",textColor:"#0b1b3a",raised:"#002395",btnTranslate:"#000",CurrentProgressVideo:"#ed2939",videoDuration:"#0b1b3a",colorIcons:"#002395",textLogo:"#ed2939"},{name:"Germany",gradient:"linear-gradient(180deg, #000000 0%, #dd0000 50%, #ffce00 100%)",textColor:"#ffffff",raised:"#111111",btnTranslate:"#000",CurrentProgressVideo:"#ffce00",videoDuration:"#fff",colorIcons:"#ffce00",textLogo:"#dd0000"},{name:"Italy",gradient:"linear-gradient(90deg, #009246 0%, #ffffff 50%, #ce2b37 100%)",textColor:"#0f2a1a",raised:"#009246",btnTranslate:"#000",CurrentProgressVideo:"#ce2b37",videoDuration:"#0f2a1a",colorIcons:"#009246",textLogo:"#ce2b37"},{name:"Japan",gradient:"linear-gradient(135deg, #ffffff 0%, #bc002d 55%, #111111 100%)",textColor:"#ffffff",raised:"#bc002d",btnTranslate:"#000",CurrentProgressVideo:"#bc002d",videoDuration:"#fff",colorIcons:"#bc002d",textLogo:"#bc002d"},{name:"South Korea",gradient:"linear-gradient(135deg, #003478 0%, #ffffff 45%, #c60c30 100%)",textColor:"#ffffff",raised:"#003478",btnTranslate:"#000",CurrentProgressVideo:"#c60c30",videoDuration:"#fff",colorIcons:"#003478",textLogo:"#c60c30"},{name:"USA",gradient:"linear-gradient(135deg, #3c3b6e 0%, #ffffff 45%, #b22234 100%)",textColor:"#ffffff",raised:"#3c3b6e",btnTranslate:"#000",CurrentProgressVideo:"#b22234",videoDuration:"#fff",colorIcons:"#3c3b6e",textLogo:"#b22234"},{name:"United Kingdom",gradient:"linear-gradient(135deg, #012169 0%, #ffffff 40%, #c8102e 100%)",textColor:"#ffffff",raised:"#012169",btnTranslate:"#000",CurrentProgressVideo:"#c8102e",videoDuration:"#fff",colorIcons:"#012169",textLogo:"#c8102e"},{name:"India",gradient:"linear-gradient(180deg, #ff9933 0%, #ffffff 48%, #138808 100%)",textColor:"#0b2a12",raised:"#138808",btnTranslate:"#000",CurrentProgressVideo:"#000080",videoDuration:"#0b2a12",colorIcons:"#000080",textLogo:"#ff9933"},{name:"Canada",gradient:"linear-gradient(90deg, #ff0000 0%, #ffffff 50%, #ff0000 100%)",textColor:"#1a1a1a",raised:"#ff0000",btnTranslate:"#000",CurrentProgressVideo:"#ff0000",videoDuration:"#1a1a1a",colorIcons:"#ff0000",textLogo:"#ff0000"},{name:"Chile",gradient:"linear-gradient(180deg, #d52b1e 0%, #ffffff 50%, #0039a6 100%)",textColor:"#ffffff",raised:"#0039a6",btnTranslate:"#000",CurrentProgressVideo:"#d52b1e",videoDuration:"#fff",colorIcons:"#d52b1e",textLogo:"#0039a6"}],ue=ve("div");ue.id="yt-enhancement-panel";const wn=zt.map((e,t)=>`
        <label >
          <div class="theme-option">
          <div class="theme-preview" style="background: ${e.gradient};"></div>
          <input type="radio" name="theme" value="${t}" ${t===0?"checked":""}>
              <span style="${e.name==="Default / Reload Page"?"color: red; ":""}" class="theme-name">${e.name}</span>
              </div>
        </label>
    `).join(""),kn=Object.entries(Je).map(([e,t])=>`<option value="${e}" ${e===Je?"selected":""}>${t}</option>`).join("");function Cn(){const e=document.cookie.split("; ").find(l=>l.startsWith("PREF="));if(!e)return"light";const t=e.substring(5),n=new URLSearchParams(t).get("f6");return["400","4000000","40000400","40000000"].includes(n)?"dark":"light"}let $t=Cn();const re=(e,t,o=!1)=>`
    <label class="yt-toggle-row">
      <input type="checkbox" class="checkbox-mdcm yt-check" id="${e}"${o?" checked":""}>
      <span class="checkmark" aria-hidden="true"></span>
      <span class="yt-toggle-label">${t}</span>
    </label>`,po=`
  <div class="container-mdcm">
    <header class="popup-header header-mdcm">
      <div class="popup-header-top">
        <div class="popup-brand">
          <div class="popup-brand-row">
            <span class="popup-brand-icon"><i class="fa-brands fa-youtube"></i></span>
            <h1>Youtube Tools</h1>
          </div>
          <p>Themes, downloads, dislikes and more for YouTube</p>
        </div>
        <div class="icons-mdcm">
          <button type="button" class="icon-btn-mdcm active" id="home-nav-btn" title="Home">
            <i class="fa-solid fa-house"></i>
          </button>
          <a class="icon-btn-mdcm" href="https://update.greasyfork.org/scripts/460680/Youtube%20Tools%20All%20in%20one%20local%20download%20mp3%20mp4%20HIGT%20QUALITY%20return%20dislikes%20and%20more.user.js" target="_blank" title="Update">
            <i class="fa-solid fa-arrows-rotate"></i>
          </a>
          <button type="button" class="icon-btn-mdcm close_menu_settings" title="Close">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>
      <nav class="tabs-mdcm">
        <button type="button" class="tab-mdcm" data-tab="general">
          <i class="fa-solid fa-sliders"></i>
          <span>General</span>
        </button>
        <button type="button" class="tab-mdcm" data-tab="themes">
          <i class="fa-solid fa-palette"></i>
          <span>Themes</span>
        </button>
        <button type="button" class="tab-mdcm" data-tab="stats">
          <i class="fa-solid fa-chart-simple"></i>
          <span>Stats</span>
        </button>
        <button type="button" class="tab-mdcm" data-tab="menu-settings">
          <i class="fa-solid fa-swatchbook"></i>
          <span>Menu</span>
        </button>
      </nav>
    </header>

    <main class="popup-main">
      <div id="yt-tools-home" class="tab-content active">
        <div class="yt-home-hero">
          <h2>Youtube Tools</h2>
          <p>Userscript that enhances YouTube: themes, MP3/MP4 download, dislikes, bookmarks, continue watching, wave visualizer and more.</p>
          <p class="yt-home-hint">Open General to toggle features, Themes for looks, Menu to style this panel.</p>
        </div>
        <div class="yt-version-grid">
          <div class="yt-version-chip">
            <div class="label">Extension</div>
            <div class="value">v2.0.0</div>
          </div>
          <div class="yt-version-chip">
            <div class="label">Script</div>
            <div class="value">v2.5.7</div>
          </div>
        </div>
        <div class="yt-action-grid">
          <button type="button" id="shareBtn-mdcm"><i class="fa-solid fa-share-nodes"></i> Share</button>
          <button type="button" id="importExportBtn"><i class="fa-solid fa-file-import"></i> Import / Export</button>
        </div>
        <div id="shareDropdown">
          <p class="yt-page-desc" style="margin-top:0">Share Youtube Tools with others</p>
          <a href="https://www.facebook.com/sharer/sharer.php?u=${lt}" target="_blank" data-network="facebook" class="share-link"><i class="fa-brands fa-facebook"></i> Facebook</a>
          <a href="https://twitter.com/intent/tweet?url=${lt}" target="_blank" data-network="twitter" class="share-link"><i class="fa-brands fa-twitter"></i> X / Twitter</a>
          <a href="https://api.whatsapp.com/send?text=${lt}" target="_blank" data-network="whatsapp" class="share-link"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${lt}" target="_blank" data-network="linkedin" class="share-link"><i class="fa-brands fa-linkedin"></i> LinkedIn</a>
        </div>
        <div id="importExportArea">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h3>Import / Export</h3>
            <button type="button" class="icon-btn-mdcm" id="closeImportExportBtn" title="Close"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <p class="yt-page-desc">Back up or restore settings</p>
          <textarea id="config-data" placeholder="Paste configuration here to import"></textarea>
          <div class="action-buttons-mdcm">
            <button type="button" id="export-config" class="action-btn-mdcm">Export</button>
            <button type="button" id="import-config" class="action-btn-mdcm">Import</button>
          </div>
        </div>
        <p class="yt-page-desc" style="text-align:center;margin:0">Userscript \xB7 Tampermonkey</p>
      </div>

      <div id="general" class="tab-content">
        <h2 class="yt-page-title">Features</h2>
        <p class="yt-page-desc">Toggle YouTube enhancements</p>
        <div class="yt-toggle-grid">
          ${re("hide-comments-toggle","Hide Comments")}
          ${re("hide-sidebar-toggle","Hide Sidebar")}
          ${re("autoplay-toggle","Disable Autoplay")}
          ${re("subtitles-toggle","Disable Subtitles")}
          ${re("dislikes-toggle","Show Dislikes",!0)}
          ${re("like-dislike-bar-toggle","Like vs Dislike bar")}
          ${re("bookmarks-toggle","Bookmarks (timestamps)")}
          ${re("continue-watching-toggle","Continue watching")}
          ${re("shorts-channel-name-toggle","Shorts: show channel name")}
          ${re("themes-toggle","Active Themes")}
          ${re("translation-toggle","Translate comments")}
          ${re("avatars-toggle","Download avatars")}
          ${re("reverse-mode-toggle","Reverse mode")}
          ${re("cinematic-lighting-toggle","Cinematic Mode")}
          ${re("wave-visualizer-toggle","Wave visualizer Beta",!0)}
          ${re("sync-cinematic-toggle","Sync Ambient Mode YT")}
        </div>
        <div style="margin-top:12px;display:grid;gap:8px;">
          <div class="yt-field">
            <label class="yt-field-label" for="select-wave-visualizer-select">Effect wave visualizer</label>
            <select class="yt-select" id="select-wave-visualizer-select">
              <option value="linea">Line smooth</option>
              <option value="barras">Vertical bars</option>
              <option value="curva">Curved</option>
              <option value="picos">Smooth peaks</option>
              <option value="solida">Solid wave</option>
              <option value="dinamica">Dynamic wave</option>
              <option value="montana">Smooth mountain</option>
            </select>
          </div>
          <div class="yt-field">
            <label class="yt-field-label" for="select-video-qualitys-select">Default video player quality</label>
            <select class="yt-select" id="select-video-qualitys-select">
              <option value="user">User Default</option>
              <option value="">Auto</option>
              <option value="144">144</option>
              <option value="240">240</option>
              <option value="360">360</option>
              <option value="480">480</option>
              <option value="720">720</option>
              <option value="1080">1080</option>
              <option value="1440">1440</option>
              <option value="2160">2160</option>
            </select>
          </div>
          <div class="yt-field">
            <label class="yt-field-label" for="select-languages-comments-select">Language for translate comments</label>
            <select class="yt-select" id="select-languages-comments-select">${kn}</select>
          </div>
          <div class="slider-container-mdcm">
            <label>Video Player Size: <span id="player-size-value">100</span>%</label>
            <input type="range" id="player-size-slider" class="slider-mdcm yt-range" min="50" max="150" value="100">
            <button type="button" class="reset-btn-mdcm" id="reset-player-size">Reset video size</button>
          </div>
        </div>
      </div>

      <div id="themes" class="tab-content">
        <h2 class="yt-page-title">Themes</h2>
        <p class="yt-page-desc">Customize YouTube colors and presets</p>
        <div id="background-image-container" class="background-image-container">
          <h4>Background Image</h4>
          <input type="file" id="background_image" accept="image/png, image/jpeg" style="display:none;" />
          <div id="background-image-preview" class="background-image-preview">
            <span class="background-image-overlay">
              <i class="fa fa-camera"></i>
              <span class="background-image-text">Select image</span>
            </span>
            <button type="button" id="remove-background-image" class="remove-background-image" title="Quitar fondo">&times;</button>
          </div>
        </div>
        <div class="themes-hidden">
          <p class="yt-page-desc">Disable Cinematic Mode on General for best results.${$t==="dark"?"":' <span style="color:#f66;">Activate dark mode to use themes.</span>'}</p>
          <div class="yt-toggle-grid" style="margin-bottom:10px;">
            <label class="yt-toggle-row">
              <input type="radio" class="radio-mdcm" name="theme" value="custom" checked>
              <span class="yt-toggle-label">Custom</span>
            </label>
            <label class="yt-toggle-row theme-selected-normal">
              <input type="radio" class="radio-mdcm" name="theme" value="normal">
              <span class="yt-toggle-label">Selected Themes</span>
            </label>
          </div>
          <div class="themes-options">
            <div class="options-mdcm">${wn}</div>
          </div>
          <div class="theme-custom-options">
            <div class="options-mdcm">
              <div class="option-mdcm"><div class="card-items-end"><label>Progressbar Video:</label><input type="color" id="progressbar-color-picker" class="color-picker-mdcm" value="#ff0000"></div></div>
              <div class="option-mdcm"><div class="card-items-end"><label>Background Color:</label><input type="color" id="bg-color-picker" class="color-picker-mdcm" value="#000000"></div></div>
              <div class="option-mdcm"><div class="card-items-end"><label>Primary Color:</label><input type="color" id="primary-color-picker" class="color-picker-mdcm" value="#ffffff"></div></div>
              <div class="option-mdcm"><div class="card-items-end"><label>Secondary Color:</label><input type="color" id="secondary-color-picker" class="color-picker-mdcm" value="#ffffff"></div></div>
              <div class="option-mdcm"><div class="card-items-end"><label>Header Color:</label><input type="color" id="header-color-picker" class="color-picker-mdcm" value="#000000"></div></div>
              <div class="option-mdcm"><div class="card-items-end"><label>Icons Color:</label><input type="color" id="icons-color-picker" class="color-picker-mdcm" value="#ffffff"></div></div>
              <div class="option-mdcm"><div class="card-items-end"><label>Menu Color:</label><input type="color" id="menu-color-picker" class="color-picker-mdcm" value="#000000"></div></div>
              <div class="option-mdcm"><div class="card-items-end"><label>Line Color Preview:</label><input type="color" id="line-color-picker" class="color-picker-mdcm" value="#ff0000"></div></div>
              <div class="option-mdcm"><div class="card-items-end"><label>Time Color Preview:</label><input type="color" id="time-color-picker" class="color-picker-mdcm" value="#ffffff"></div></div>
            </div>
          </div>
        </div>
      </div>

      <div id="stats" class="tab-content">
        <h2 class="yt-page-title">Statistics</h2>
        <p class="yt-page-desc">Time spent on YouTube</p>
        <div id="yt-stats-toggle">
          <div class="stat-row">
            <div>Foreground Time</div>
            <div class="progress"><div class="progress-bar total-bar" id="usage-bar"></div></div>
            <div id="total-time">0h 0m 0s</div>
          </div>
          <div class="stat-row">
            <div>Video Time</div>
            <div class="progress"><div class="progress-bar video-bar" id="video-bar"></div></div>
            <div id="video-time">0h 0m 0s</div>
          </div>
          <div class="stat-row">
            <div>Shorts Time</div>
            <div class="progress"><div class="progress-bar shorts-bar" id="shorts-bar"></div></div>
            <div id="shorts-time">0h 0m 0s</div>
          </div>
        </div>
      </div>

      <div id="menu-settings" class="tab-content">
        <h2 class="yt-page-title">Menu appearance</h2>
        <p class="yt-page-desc">Colors for this settings panel</p>
        <div class="options-settings-mdcm">
          <div class="option-settings-mdcm">
            <label>Backgrounds</label>
            <div class="color-boxes" id="bg-color-options">
              <div class="color-box" data-type="bg" data-value="#0c0c0c" style="background-color:#0c0c0c;"></div>
              <div class="color-box" data-type="bg" data-value="#252525" style="background-color:#252525;"></div>
              <div class="color-box" data-type="bg" data-value="#1e1e1e" style="background-color:#1e1e1e;"></div>
              <div class="color-box" data-type="bg" data-value="#3a3a3a" style="background-color:#3a3a3a;"></div>
              <div class="color-box" data-type="bg" data-value="#000000" style="background-color:#000000;"></div>
              <div class="color-box" data-type="bg" data-value="#2d2d2d" style="background-color:#2d2d2d;"></div>
              <div class="color-box" data-type="bg" data-value="#444444" style="background-color:#444;"></div>
            </div>
          </div>
          <div class="option-settings-mdcm">
            <label>Accent</label>
            <div class="color-boxes" id="bg-accent-color-options">
              <div class="color-box" data-type="accent" data-value="#ff0000" style="background-color:#ff0000;"></div>
              <div class="color-box" data-type="accent" data-value="#e11d1d" style="background-color:#e11d1d;"></div>
              <div class="color-box" data-type="accent" data-value="#009c37" style="background-color:#009c37;"></div>
              <div class="color-box" data-type="accent" data-value="#0c02a0" style="background-color:#0c02a0;"></div>
              <div class="color-box" data-type="accent" data-value="#000000" style="background-color:#000000;"></div>
            </div>
          </div>
          <div class="option-settings-mdcm">
            <label>Text</label>
            <div class="color-boxes" id="text-color-options">
              <div class="color-box" data-type="color" data-value="#ffffff" style="background-color:#ffffff;"></div>
              <div class="color-box" data-type="color" data-value="#cccccc" style="background-color:#cccccc;"></div>
              <div class="color-box" data-type="color" data-value="#b3b3b3" style="background-color:#b3b3b3;"></div>
              <div class="color-box" data-type="color" data-value="#00ffff" style="background-color:#00ffff;"></div>
              <div class="color-box" data-type="color" data-value="#00ff00" style="background-color:#00ff00;"></div>
              <div class="color-box" data-type="color" data-value="#ffff00" style="background-color:#ffff00;"></div>
              <div class="color-box" data-type="color" data-value="#ffcc00" style="background-color:#ffcc00;"></div>
              <div class="color-box" data-type="color" data-value="#ff66cc" style="background-color:#ff66cc;"></div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <footer class="popup-footer actions-mdcm">
      <div class="popup-footer-versions">
        <span>Ext v2.0.0</span>
        <span>\xB7</span>
        <span>Script v2.5.7</span>
      </div>
      <a href="https://github.com/DeveloperMDCM" target="_blank" rel="noreferrer">
        <i class="fa-brands fa-github"></i> DeveloperMDCM
      </a>
    </footer>
  </div>
  `,Sn=Re?.createHTML?Re.createHTML(`${po}`):`${po}`;ue.innerHTML=Sn,Ao(ue),ze&&(document.documentElement.dataset.ytToolsExtension="1",ue.style.cssText="display:none!important;visibility:hidden!important;pointer-events:none!important;position:fixed!important;left:-99999px!important;opacity:0!important;",GM_addStyle(`
      html[data-yt-tools-extension="1"] #yt-enhancement-panel,
      html[data-yt-tools-extension="1"] #toggle-button,
      html[data-yt-tools-extension="1"] #icon-menu-settings {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
    `));function fo(){const e=f("ytd-topbar-menu-button-renderer");if(!e||s("icon-menu-settings"))return;const t=ve("div");t.id="toggle-button";const o=ve("i");o.id="icon-menu-settings",o.classList.add("fa-solid","fa-gear"),t.appendChild(o),e.parentElement.insertBefore(t,e);let n=!1;t.addEventListener("click",()=>{n=!n,ue.classList.toggle("is-open",n),ue.style.display=n?"flex":"none"})}ze||fo();let Tn=!1;const mo=f(".close_menu_settings");mo&&!ze&&mo.addEventListener("click",()=>{Tn=!1,ue.classList.remove("is-open"),ue.style.display="none"});const ho=ue.querySelectorAll(".tab-mdcm"),Mn=ue.querySelectorAll(".tab-content"),Bt=ue.querySelector("#home-nav-btn");function go(e){ho.forEach(a=>a.classList.remove("active")),Mn.forEach(a=>a.classList.remove("active"));const t=e==="yt-tools-home"||e==="home";Bt?.classList.toggle("active",t);const o=t?"yt-tools-home":e,n=ue.querySelector(`#${o}`);if(n&&n.classList.add("active"),!t){const a=ue.querySelector(`.tab-mdcm[data-tab="${e}"]`);a&&a.classList.add("active")}}ho.forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-tab");t&&go(t)})}),Bt&&Bt.addEventListener("click",()=>go("yt-tools-home"));function O(e){const t=s(e);return t?t.checked:!0}function it(){if(ze)return;const e={theme:f('input[name="theme"]:checked').value,bgColorPicker:s("bg-color-picker").value,progressbarColorPicker:s("progressbar-color-picker").value,primaryColorPicker:s("primary-color-picker").value,secondaryColorPicker:s("secondary-color-picker").value,headerColorPicker:s("header-color-picker").value,iconsColorPicker:s("icons-color-picker").value,menuColorPicker:s("menu-color-picker").value,lineColorPicker:s("line-color-picker").value,timeColorPicker:s("time-color-picker").value,dislikes:s("dislikes-toggle").checked,likeDislikeBar:s("like-dislike-bar-toggle").checked,bookmarks:s("bookmarks-toggle").checked,continueWatching:s("continue-watching-toggle").checked,shortsChannelName:s("shorts-channel-name-toggle").checked,themes:s("themes-toggle").checked,translation:s("translation-toggle").checked,avatars:s("avatars-toggle").checked,reverseMode:s("reverse-mode-toggle").checked,waveVisualizer:s("wave-visualizer-toggle").checked,waveVisualizerSelected:s("select-wave-visualizer-select").value,hideComments:s("hide-comments-toggle").checked,hideSidebar:s("hide-sidebar-toggle").checked,disableAutoplay:s("autoplay-toggle").checked,cinematicLighting:s("cinematic-lighting-toggle").checked,syncCinematic:s("sync-cinematic-toggle").checked,disableSubtitles:s("subtitles-toggle").checked,playerSize:s("player-size-slider").value,selectVideoQuality:s("select-video-qualitys-select").value,languagesComments:s("select-languages-comments-select").value,btnThumbnail:O("btn-thumbnail-toggle"),btnBuffer:O("btn-buffer-toggle"),btnFilterEyes:O("btn-filter-eyes-toggle"),btnReset:O("btn-reset-toggle"),btnRepeat:O("btn-repeat-toggle"),btnBookmark:O("btn-bookmark-toggle"),btnContinueWatching:O("btn-continue-toggle"),btnTranscript:O("btn-transcript-toggle"),btnDownloadMp4:O("btn-mp4-toggle"),btnDownloadMp3:O("btn-mp3-toggle"),btnExternalDownload:O("btn-external-toggle"),btnViewExternal:O("btn-view-external-toggle"),btnPip:O("btn-pip-toggle"),btnScreenshot:O("btn-screenshot-toggle"),btnCheckUpdates:O("btn-updates-toggle"),menu_developermdcm:{bg:xe,color:we,accent:ke}};GM_setValue("ytSettingsMDCM",JSON.stringify(e))}function Ln(){const e=JSON.parse(GM_getValue("ytSettingsMDCM","{}"));g.settingsLoaded=!0,e.theme&&(f(`input[name="theme"][value="${e.theme}"]`).checked=!0),e.menu_developermdcm=e.menu_developermdcm||{bg:"#0c0c0c",color:"#ffffff",accent:"#ff0000"},s("bg-color-picker").value=e.bgColorPicker||"#000000",s("progressbar-color-picker").value=e.progressbarColorPicker||"#ff0000",s("primary-color-picker").value=e.primaryColorPicker||"#ffffff",s("secondary-color-picker").value=e.secondaryColorPicker||"#ffffff",s("header-color-picker").value=e.headerColorPicker||"#000",s("icons-color-picker").value=e.iconsColorPicker||"#ffffff",s("menu-color-picker").value=e.menuColorPicker||"#000",s("line-color-picker").value=e.lineColorPicker||"#ff0000",s("time-color-picker").value=e.timeColorPicker||"#ffffff",s("dislikes-toggle").checked=e.dislikes||!1,s("like-dislike-bar-toggle").checked=e.likeDislikeBar||!1,s("bookmarks-toggle").checked=e.bookmarks||!1,s("continue-watching-toggle").checked=e.continueWatching||!1,s("shorts-channel-name-toggle").checked=e.shortsChannelName||!1,s("themes-toggle").checked=e.themes||!1,s("translation-toggle").checked=e.translation||!1,s("avatars-toggle").checked=e.avatars||!1,s("reverse-mode-toggle").checked=e.reverseMode||!1,s("wave-visualizer-toggle").checked=e.waveVisualizer||!1,s("select-wave-visualizer-select").value=e.waveVisualizerSelected||"dinamica",s("hide-comments-toggle").checked=e.hideComments||!1,s("hide-sidebar-toggle").checked=e.hideSidebar||!1,s("autoplay-toggle").checked=e.disableAutoplay||!1,s("cinematic-lighting-toggle").checked=e.cinematicLighting||!1,s("sync-cinematic-toggle").checked=e.syncCinematic||!1,s("subtitles-toggle").checked=e.disableSubtitles||!1,s("player-size-slider").value=e.playerSize||100,s("select-video-qualitys-select").value=e.selectVideoQuality||"user",s("select-languages-comments-select").value=e.languagesComments||"en";const t=(o,n)=>{const a=s(o);a&&(a.checked=n!==!1)};t("btn-thumbnail-toggle",e.btnThumbnail),t("btn-buffer-toggle",e.btnBuffer),t("btn-filter-eyes-toggle",e.btnFilterEyes),t("btn-reset-toggle",e.btnReset),t("btn-repeat-toggle",e.btnRepeat),t("btn-bookmark-toggle",e.btnBookmark),t("btn-continue-toggle",e.btnContinueWatching),t("btn-transcript-toggle",e.btnTranscript),t("btn-mp4-toggle",e.btnDownloadMp4),t("btn-mp3-toggle",e.btnDownloadMp3),t("btn-external-toggle",e.btnExternalDownload),t("btn-view-external-toggle",e.btnViewExternal),t("btn-pip-toggle",e.btnPip),t("btn-screenshot-toggle",e.btnScreenshot),t("btn-updates-toggle",e.btnCheckUpdates),xe=e.menu_developermdcm.bg,we=e.menu_developermdcm.color,ke=e.menu_developermdcm.accent,J("#bg-color-options .color-box").forEach(o=>{o.classList.toggle("selected",o.dataset.value===xe)}),J("#text-color-options .color-box").forEach(o=>{o.classList.toggle("selected",o.dataset.value===we)}),J("#bg-accent-color-options .color-box").forEach(o=>{o.classList.toggle("selected",o.dataset.value===ke)}),P("--popup-bg",xe),P("--popup-text",we),P("--popup-accent",ke),P("--yt-enhance-menu-bg",xe),P("--yt-enhance-menu-text",we),P("--yt-enhance-menu-accent",ke),Ot(),setTimeout(()=>{Vt(),e.dislikes&&(lo(),yt(),co=!0),window.location.href.includes("youtube.com/watch?v=")&&_n()},500)}async function _n(){return new Promise(e=>{const t=()=>{const o=f("video"),n=s("cinematics");if(!o||!n||isNaN(o.duration)||o.duration===0){setTimeout(t,500);return}if(!JSON.parse(GM_getValue("ytSettingsMDCM","{}")).syncCinematic){const c=s("cinematic-lighting-toggle");c&&n&&(n.style.display=c.checked?"block":"none"),e(!1);return}const l=o.currentTime,i=()=>{if(o.currentTime>=l+1){const c=yo(),u=s("cinematic-lighting-toggle");u&&u.checked!==c&&(u.checked=c,it()),e(c)}else setTimeout(i,300)};i()};t()})}J(".color-box").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.type,o=e.dataset.value;t==="bg"?(xe=o,P("--popup-bg",o),P("--yt-enhance-menu-bg",o),J("#bg-color-options .color-box").forEach(n=>{n.classList.remove("selected")}),e.classList.add("selected")):t==="color"?(we=o,P("--popup-text",o),P("--yt-enhance-menu-text",o),J("#text-color-options .color-box").forEach(n=>{n.classList.remove("selected")}),e.classList.add("selected")):t==="accent"&&(ke=o,P("--popup-accent",o),P("--yt-enhance-menu-accent",o),J("#bg-accent-color-options .color-box").forEach(n=>{n.classList.remove("selected")}),e.classList.add("selected")),it()})});function Ot(){s("player-size-value").textContent=s("player-size-slider").value}s("reset-player-size").addEventListener("click",()=>{s("player-size-slider").value=100,Ot(),Vt()});function bo(){const e=s("shareBtn-mdcm"),t=s("importExportBtn"),o=s("closeImportExportBtn");e&&!e.dataset.initialized&&(e.dataset.initialized="true",e.addEventListener("click",function(n){n.stopPropagation();const a=s("shareDropdown"),l=s("importExportArea");if(l&&l.classList.remove("active"),a){const i=!a.classList.contains("is-open");a.classList.toggle("is-open",i),a.style.display=i?"block":"none"}})),t&&!t.dataset.initialized&&(t.dataset.initialized="true",t.addEventListener("click",function(){const n=s("importExportArea"),a=s("shareDropdown");a&&(a.classList.remove("is-open"),a.style.display="none"),n&&n.classList.toggle("active")})),o&&!o.dataset.initialized&&(o.dataset.initialized="true",o.addEventListener("click",function(){const n=s("importExportArea");n&&n.classList.remove("active")}))}function He(){return window.location.href.includes("youtube.com/watch?v=")}function yo(){const e=document.getElementById("cinematics");if(!e)return!1;const t=e.innerHTML.trim()!=="",o=e.querySelector("canvas")!==null,n=e.children.length>0,a=e.querySelector('div[style*="position: fixed"]')!==null;return t||o||n||a}function vt(){const e=f(".ytp-button.ytp-settings-button");if(!e){console.log("Settings button not found");return}e.click();const t=new MutationObserver(o=>{const n=J(".ytp-menuitem");for(let a of n){const l=a.textContent?.toLowerCase(),i=a.querySelector(".ytp-menuitem-icon svg path");if(l&&(l.includes("cinematic")||l.includes("lighting")||l.includes("cinema"))){console.log("Found cinematic lighting option:",l),a.click(),setTimeout(()=>{f(".ytp-settings-menu")&&document.body.click()},100),t.disconnect();return}if(i&&(i.getAttribute("d")?.includes("M21 7v10H3V7")||i.getAttribute("d")?.includes("M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"))){console.log("Found cinematic lighting option by SVG path"),a.click(),setTimeout(()=>{f(".ytp-settings-menu")&&document.body.click()},100),t.disconnect();return}}});t.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class"]}),setTimeout(()=>{t.disconnect(),f(".ytp-settings-menu")&&document.body.click()},5e3)}function En(e){const t=f(".containerButtons");if(!t)return;const o=(l,i)=>{t.querySelectorAll(l).forEach(c=>{c.style.display=i?"":"none"})};o("#imagen",e.btnThumbnail!==!1),o(".buffer_video",e.btnBuffer!==!1),t.querySelectorAll("div").forEach(l=>{l.querySelector&&l.querySelector("#eyes")&&(l.style.display=e.btnFilterEyes!==!1?"":"none")}),o("#reset_button",e.btnReset!==!1),o("#repeatvideo",e.btnRepeat!==!1);const n=!!e.bookmarks&&e.btnBookmark!==!1;o("#yt-bookmark-add",n),o("#yt-bookmark-toggle",n);const a=!!e.continueWatching&&e.btnContinueWatching!==!1;o("#yt-cw-history-toggle",a),o("#yt-transcript-btn",e.btnTranscript!==!1),o(".btn1",e.btnDownloadMp4!==!1),o(".btn2",e.btnDownloadMp3!==!1),o(".btn3",e.btnDownloadMp4!==!1||e.btnDownloadMp3!==!1),o(".external_link",e.btnExternalDownload!==!1),o(".view_external_link",e.btnViewExternal!==!1),o(".video_picture_to_picture",e.btnPip!==!1),o(".screenshot_video",e.btnScreenshot!==!1),o(".checked_updates",e.btnCheckUpdates!==!1)}function Pn(e){if(s("dislikes-toggle"))try{const t=String(e.theme??"custom"),o=f(`input[name="theme"][value="${t}"]`);if(o)o.checked=!0;else if(t!=="custom"&&t!=="normal"){const i=f('input[name="theme"][value="normal"]');i&&(i.checked=!0)}const n=(i,c)=>{const u=s(i);u&&c!=null&&(u.value=c)},a=(i,c)=>{const u=s(i);u&&(u.checked=!!c)};n("bg-color-picker",e.bgColorPicker||"#000000"),n("progressbar-color-picker",e.progressbarColorPicker||"#ff0000"),n("primary-color-picker",e.primaryColorPicker||"#ffffff"),n("secondary-color-picker",e.secondaryColorPicker||"#ffffff"),n("header-color-picker",e.headerColorPicker||"#000000"),n("icons-color-picker",e.iconsColorPicker||"#ffffff"),n("menu-color-picker",e.menuColorPicker||"#000000"),n("line-color-picker",e.lineColorPicker||"#ff0000"),n("time-color-picker",e.timeColorPicker||"#ffffff"),a("dislikes-toggle",e.dislikes),a("like-dislike-bar-toggle",e.likeDislikeBar),a("bookmarks-toggle",e.bookmarks),a("continue-watching-toggle",e.continueWatching),a("shorts-channel-name-toggle",e.shortsChannelName),a("themes-toggle",e.themes),a("translation-toggle",e.translation),a("avatars-toggle",e.avatars),a("reverse-mode-toggle",e.reverseMode),a("wave-visualizer-toggle",e.waveVisualizer),n("select-wave-visualizer-select",e.waveVisualizerSelected||"dinamica"),a("hide-comments-toggle",e.hideComments),a("hide-sidebar-toggle",e.hideSidebar),a("autoplay-toggle",e.disableAutoplay),a("cinematic-lighting-toggle",e.cinematicLighting),a("sync-cinematic-toggle",e.syncCinematic),a("subtitles-toggle",e.disableSubtitles),n("player-size-slider",e.playerSize??100),n("select-video-qualitys-select",e.selectVideoQuality||"user"),n("select-languages-comments-select",e.languagesComments||"en"),a("btn-thumbnail-toggle",e.btnThumbnail!==!1),a("btn-buffer-toggle",e.btnBuffer!==!1),a("btn-filter-eyes-toggle",e.btnFilterEyes!==!1),a("btn-reset-toggle",e.btnReset!==!1),a("btn-repeat-toggle",e.btnRepeat!==!1),a("btn-bookmark-toggle",e.btnBookmark!==!1),a("btn-continue-toggle",e.btnContinueWatching!==!1),a("btn-transcript-toggle",e.btnTranscript!==!1),a("btn-mp4-toggle",e.btnDownloadMp4!==!1),a("btn-mp3-toggle",e.btnDownloadMp3!==!1),a("btn-external-toggle",e.btnExternalDownload!==!1),a("btn-view-external-toggle",e.btnViewExternal!==!1),a("btn-pip-toggle",e.btnPip!==!1),a("btn-screenshot-toggle",e.btnScreenshot!==!1),a("btn-updates-toggle",e.btnCheckUpdates!==!1);const l=e.menu_developermdcm||{};xe=l.bg||xe,we=l.color||we,ke=l.accent||ke}catch(t){console.warn("[Youtube Tools] syncHiddenPanelFromSettings",t)}}function Vt(){const e=f(".formulariodescarga"),t=f(".formulariodescargaaudio");e!=null&&(e.classList.add("ocultarframe"),t.classList.add("ocultarframe"));let o;try{const r=JSON.parse(GM_getValue("ytSettingsMDCM","{}")||"{}");(ze||!s("dislikes-toggle"))&&(o={theme:r.theme||"custom",bgColorPicker:r.bgColorPicker||"#000000",progressbarColorPicker:r.progressbarColorPicker||"#ff0000",primaryColorPicker:r.primaryColorPicker||"#ffffff",secondaryColorPicker:r.secondaryColorPicker||"#ffffff",headerColorPicker:r.headerColorPicker||"#000000",iconsColorPicker:r.iconsColorPicker||"#ffffff",menuColorPicker:r.menuColorPicker||"#000000",lineColorPicker:r.lineColorPicker||"#ff0000",timeColorPicker:r.timeColorPicker||"#ffffff",dislikes:!!r.dislikes,likeDislikeBar:!!r.likeDislikeBar,bookmarks:!!r.bookmarks,continueWatching:!!r.continueWatching,shortsChannelName:!!r.shortsChannelName,themes:!!r.themes,translation:!!r.translation,avatars:!!r.avatars,reverseMode:!!r.reverseMode,waveVisualizer:!!r.waveVisualizer,waveVisualizerSelected:r.waveVisualizerSelected||"dinamica",hideComments:!!r.hideComments,hideSidebar:!!r.hideSidebar,disableAutoplay:!!r.disableAutoplay,cinematicLighting:!!r.cinematicLighting,syncCinematic:!!r.syncCinematic,disableSubtitles:!!r.disableSubtitles,playerSize:r.playerSize??100,selectVideoQuality:r.selectVideoQuality||"user",languagesComments:r.languagesComments||"en",btnThumbnail:r.btnThumbnail!==!1,btnBuffer:r.btnBuffer!==!1,btnFilterEyes:r.btnFilterEyes!==!1,btnReset:r.btnReset!==!1,btnRepeat:r.btnRepeat!==!1,btnBookmark:r.btnBookmark!==!1,btnContinueWatching:r.btnContinueWatching!==!1,btnTranscript:r.btnTranscript!==!1,btnDownloadMp4:r.btnDownloadMp4!==!1,btnDownloadMp3:r.btnDownloadMp3!==!1,btnExternalDownload:r.btnExternalDownload!==!1,btnViewExternal:r.btnViewExternal!==!1,btnPip:r.btnPip!==!1,btnScreenshot:r.btnScreenshot!==!1,btnCheckUpdates:r.btnCheckUpdates!==!1,menu_developermdcm:r.menu_developermdcm||{bg:xe,color:we,accent:ke}},xe=o.menu_developermdcm.bg,we=o.menu_developermdcm.color,ke=o.menu_developermdcm.accent,ze&&Pn(o))}catch{o=null}o||(o={theme:f('input[name="theme"]:checked')?.value,bgColorPicker:s("bg-color-picker")?.value,progressbarColorPicker:s("progressbar-color-picker")?.value,primaryColorPicker:s("primary-color-picker")?.value,secondaryColorPicker:s("secondary-color-picker")?.value,headerColorPicker:s("header-color-picker")?.value,iconsColorPicker:s("icons-color-picker")?.value,menuColorPicker:s("menu-color-picker")?.value,lineColorPicker:s("line-color-picker")?.value,timeColorPicker:s("time-color-picker")?.value,dislikes:s("dislikes-toggle")?.checked,likeDislikeBar:s("like-dislike-bar-toggle")?.checked,bookmarks:s("bookmarks-toggle")?.checked,continueWatching:s("continue-watching-toggle")?.checked,shortsChannelName:s("shorts-channel-name-toggle")?.checked,themes:s("themes-toggle")?.checked,translation:s("translation-toggle")?.checked,avatars:s("avatars-toggle")?.checked,reverseMode:s("reverse-mode-toggle")?.checked,waveVisualizer:s("wave-visualizer-toggle")?.checked,waveVisualizerSelected:s("select-wave-visualizer-select")?.value,hideComments:s("hide-comments-toggle")?.checked,hideSidebar:s("hide-sidebar-toggle")?.checked,disableAutoplay:s("autoplay-toggle")?.checked,cinematicLighting:s("cinematic-lighting-toggle")?.checked,syncCinematic:s("sync-cinematic-toggle")?.checked,disableSubtitles:s("subtitles-toggle")?.checked,playerSize:s("player-size-slider")?.value,selectVideoQuality:s("select-video-qualitys-select")?.value,languagesComments:s("select-languages-comments-select")?.value,btnThumbnail:O("btn-thumbnail-toggle"),btnBuffer:O("btn-buffer-toggle"),btnFilterEyes:O("btn-filter-eyes-toggle"),btnReset:O("btn-reset-toggle"),btnRepeat:O("btn-repeat-toggle"),btnBookmark:O("btn-bookmark-toggle"),btnContinueWatching:O("btn-continue-toggle"),btnTranscript:O("btn-transcript-toggle"),btnDownloadMp4:O("btn-mp4-toggle"),btnDownloadMp3:O("btn-mp3-toggle"),btnExternalDownload:O("btn-external-toggle"),btnViewExternal:O("btn-view-external-toggle"),btnPip:O("btn-pip-toggle"),btnScreenshot:O("btn-screenshot-toggle"),btnCheckUpdates:O("btn-updates-toggle"),menu_developermdcm:{bg:xe,color:we,accent:ke}}),P("--popup-bg",o.menu_developermdcm.bg),P("--popup-text",o.menu_developermdcm.color),P("--popup-accent",o.menu_developermdcm.accent),P("--yt-enhance-menu-bg",o.menu_developermdcm.bg),P("--yt-enhance-menu-text",o.menu_developermdcm.color),P("--yt-enhance-menu-accent",o.menu_developermdcm.accent),Rt(),ze||bo();const n=s("comments");n&&(n.style.display=o.hideComments?"none":"block");const a=f(".themes-hidden");a&&(a.style.display=o.themes?"block":"none");const l=f("#secondary > #secondary-inner");if(l){l.classList.add("side-moi");const r=f(".side-moi");r.style.display=o.hideSidebar?"none":"block"}const i=f(".ytp-autonav-toggle-button");if(i){const r=i.getAttribute("aria-checked")==="true";(o.disableAutoplay&&r||!o.disableAutoplay&&!r)&&i.click()}const c=f(".ytp-subtitles-button");if(c){const r=c.getAttribute("aria-pressed")==="true";(o.disableSubtitles&&r||!o.disableSubtitles&&!r)&&c.click()}He()&&setTimeout(()=>{const r=yo();if(o.syncCinematic)(o.cinematicLighting&&!r||!o.cinematicLighting&&r)&&vt();else{const d=s("cinematics");d&&(d.style.display=o.cinematicLighting?"block":"none")}},1e3);const u=f("video");u&&(u.style.transform=`scale(${o.playerSize/100})`);const v=f("div#movie_player");let m=localStorage.getItem("yt-player-quality");if(v!=null&&o.selectVideoQuality!=="user")if(m){let r=JSON.parse(m);r.data=JSON.stringify({quality:o.selectVideoQuality,previousQuality:240}),localStorage.setItem("yt-player-quality",JSON.stringify(r))}else{let r={data:JSON.stringify({quality:720,previousQuality:240}),expiration:Date.now()+31536e6,creation:Date.now()};localStorage.setItem("yt-player-quality",JSON.stringify(r))}const C=String(o.theme??"custom"),p=zt[C]||zt[0],w=C==="custom",M=C==="normal",T=f(".theme-custom-options"),A=f(".theme-selected-normal");let G="";const R=r=>{r&&(G+=`
${r}
`)};if(A&&T)if(w){A.style.display="flex",T.style.display="flex";const r=f(".themes-options");r&&(r.style.display="none")}else if(M){const r=f('input[name="theme"][value="custom"]');r&&(r.checked=!1),A.style.display="flex",T.style.display="none";const d=f(".themes-options");d&&(d.style.display="block")}else{A.style.display="none",T.style.display="none";const r=f(".themes-options");r&&(r.style.display="block")}function F(){if(o.themes)if($t==="dark"&&!w){if(f(".themes-options").style.display="block",A.style.display="none",T.style.display="none",o.theme==="0"){R(`
              .botones_div {
               background-color: transparent;
               border: none;
               color: #ccc !important;
               user-select: none;
             }
               `);return}P("--yt-spec-base-background",p.gradient),P("--yt-spec-text-primary",p.textColor),P("--yt-spec-text-secondary",p.textColor),P("--yt-spec-menu-background",p.gradient);const r=p.colorIcons||p.textLogo||"#ffffff",d=p.textLogo||r;P("--yt-spec-icon-inactive",r),P("--yt-spec-brand-icon-inactive",r),P("--yt-spec-brand-icon-active",p.gradient),P("--yt-spec-static-brand-red",p.gradient),P("--yt-spec-raised-background",p.raised),P("--yt-spec-static-brand-red",p.CurrentProgressVideo),P("--yt-spec-static-brand-white",p.textColor),P("--ytd-searchbox-background",p.gradient),P("--ytd-searchbox-text-color",p.textColor),P("--ytcp-text-primary",p.textColor),R(`
              .ytp-menuitem[aria-checked=true] .ytp-menuitem-toggle-checkbox {
              background:  ${p.gradient} !important;
              }
            #background.ytd-masthead { background: ${p.gradient}  !important; }
            .ytp-swatch-background-color {
            background: ${p.gradient} !important;
          }
          #shorts-container, #page-manager.ytd-app {
            background: ${p.gradient.replace(/(#[0-9a-fA-F]{6})/g,"$136")};
          }
            ytd-engagement-panel-title-header-renderer[shorts-panel] #header.ytd-engagement-panel-title-header-renderer {
            background: ${p.gradient}  !important;}
            .buttons-tranlate {
            background: ${p.btnTranslate} !important;
            }
            .badge-shape-wiz--thumbnail-default {
            color: ${p.videoDuration} !important;
            background: ${p.gradient} !important;
            }

          /* === iconsColorPicker-equivalent rules (preset colorIcons) === */
          .ytp-menuitem .ytp-menuitem-icon svg path {
            fill: ${r} !important;
          }
          a svg > path,
          .ytp-button svg path {
            fill: ${r} !important;
          }
          svg.path {
            fill: ${r} !important;
          }
          svg {
            color: ${r} !important;
          }
          .ytp-volume-slider-handle:before,
          .ytp-volume-slider-handle,
          .ytp-tooltip.ytp-preview:not(.ytp-text-detail) {
            background-color: ${r} !important;
          }
          .ytp-autonav-toggle-button[aria-checked=true] {
            background-color: ${r} !important;
          }
          .tp-yt-iron-icon {
            fill: ${r} !important;
          }
          .botones_div {
            background-color: transparent !important;
            background: transparent !important;
            border: none !important;
            outline: none !important;
            box-shadow: none !important;
            color: ${r} !important;
            user-select: none;
          }
          /* Color via currentColor only \u2014 do not force stroke on all paths
             (Tabler has a full-box path with stroke="none"; forcing stroke draws a square) */
          .botones_div svg,
          .containerButtons .botones_div svg {
            color: ${r} !important;
            fill: none !important;
          }
          .yt-spec-icon-shape {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            height: 100%;
            color: ${r} !important;
          }
          .ytp-time-current, .ytp-time-separator, .ytp-time-duration {
            color: ${r} !important;
          }
          #logo-icon,
          ytd-logo #logo-icon,
          #logo #logo-icon,
          ytd-masthead ytd-logo #logo-icon {
            color: ${d} !important;
          }
          #buttons.ytd-masthead yt-icon,
          #buttons.ytd-masthead .yt-spec-icon-shape,
          #buttons.ytd-masthead .yt-spec-button-shape-next--overlay.yt-spec-button-shape-next--text,
          .yt-spec-button-shape-next--overlay.yt-spec-button-shape-next--text {
            color: ${r} !important;
          }
          .ytd-topbar-menu-button-renderer #button.ytd-topbar-menu-button-renderer {
            color: ${r} !important;
          }
          .yt-spec-icon-badge-shape--style-overlay .yt-spec-icon-badge-shape__icon {
            color: ${r} !important;
          }
          ytd-masthead #guide-button yt-icon,
          ytd-masthead #guide-button .yt-spec-icon-shape,
          ytd-masthead #start yt-icon,
          ytd-masthead #end yt-icon,
          ytd-masthead ytd-button-renderer yt-icon,
          ytd-masthead ytd-notification-topbar-button-renderer yt-icon {
            color: ${r} !important;
          }
          .ytp-svg-fill {
            fill: ${r} !important;
          }
          #ytp-id-30,#ytp-id-17,#ytp-id-19,#ytp-id-20 {
            fill: ${r} !important;
          }

            `)}else $t==="dark"&&w?(P("--yt-spec-base-background",o.bgColorPicker),P("--yt-spec-text-primary",o.primaryColorPicker),P("--yt-spec-text-secondary",o.secondaryColorPicker),P("--yt-spec-menu-background",o.menuColorPicker),P("--yt-spec-icon-inactive",o.iconsColorPicker),P("--yt-spec-brand-icon-inactive",o.primaryColorPicker),P("--yt-spec-brand-icon-active",o.primaryColorPicker),P("--yt-spec-raised-background",o.headerColorPicker),P("--yt-spec-static-brand-red",o.lineColorPicker),P("--yt-spec-static-brand-white",o.timeColorPicker),P("--ytd-searchbox-background",o.primaryColorPicker),P("--ytd-searchbox-text-color",o.secondaryColorPicker),P("--ytcp-text-primary",o.primaryColorPicker),R(`
            .html5-video-player {
                color: ${o.primaryColorPicker} !important;
              }
                .ytProgressBarLineProgressBarPlayed {
                background: linear-gradient(to right, ${o.progressbarColorPicker} 80%, ${o.progressbarColorPicker} 100%);

                }
              .ytp-menuitem .ytp-menuitem-icon svg path{
                fill: ${o.iconsColorPicker} !important;
                }
                .ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment {
                  background: linear-gradient(to right, ${o.lineColorPicker} 80%, ${o.lineColorPicker} 100%) !important;
                }
                .yt-badge-shape--thumbnail-default {
                  color: ${o.timeColorPicker} !important;
                }
                a svg > path, .ytp-button svg path  {
                  fill: ${o.iconsColorPicker} !important;
              }
                svg.path{ 
                 fill: ${o.iconsColorPicker} !important;
                }

              svg {
                color: ${o.iconsColorPicker} !important;
                } 
              .ytp-volume-slider-handle:before, .ytp-volume-slider-handle, .ytp-tooltip.ytp-preview:not(.ytp-text-detail) {
                background-color: ${o.iconsColorPicker} !important;
              }
                .ytp-autonav-toggle-button[aria-checked=true] {
                  background-color: ${o.iconsColorPicker} !important;
                }
                  .tp-yt-iron-icon {
                   fill: ${o.iconsColorPicker} !important;
                  }

             .botones_div {
            background-color: transparent;
            border: none !important;
            outline: none !important;
            box-shadow: none !important;
            color: ${o.iconsColorPicker} !important;
            user-select: none;
          }
          .botones_div svg,
          .containerButtons .botones_div svg {
            color: ${o.iconsColorPicker} !important;
            fill: none !important;
          }
              #container.ytd-searchbox {
              color: red !important;
              }
            .ytp-menuitem[aria-checked=true] .ytp-menuitem-toggle-checkbox {
            background:  ${o.primaryColorPicker} !important;
            }
            .yt-spec-icon-shape {
              display: flex;
              align-items: center;
              justify-content: center;
              width: 100%;
              height: 100%;
              color: ${o.iconsColorPicker} !important;
          }
            .ytp-time-current, .ytp-time-separator, .ytp-time-duration {
              color: ${o.iconsColorPicker} !important;
            }
            #background.ytd-masthead { background: ${o.headerColorPicker}  !important; }
            .ytp-swatch-background-color {
            background: ${o.progressbarColorPicker} !important;
          }
        #shorts-container, #page-manager.ytd-app {
            background: ${o.bgColorPicker}36;
            }
            ytd-engagement-panel-title-header-renderer[shorts-panel] #header.ytd-engagement-panel-title-header-renderer {
            background: ${o.bgColorPicker}  !important;}

            .badge-shape-wiz--thumbnail-default {
            color: ${o.timeColorPicker} !important;
             background: ${o.secondaryColor} !important;
            }
             #logo-icon,
             ytd-logo #logo-icon,
             #logo #logo-icon,
             ytd-masthead ytd-logo yt-icon {
             color: unset !important;
             fill: unset !important;
          }
          #buttons.ytd-masthead yt-icon,
          #buttons.ytd-masthead .yt-spec-icon-shape,
          #buttons.ytd-masthead .yt-spec-button-shape-next--overlay.yt-spec-button-shape-next--text,
          .yt-spec-button-shape-next--overlay.yt-spec-button-shape-next--text {
            color:  ${o.iconsColorPicker} !important;
          }
          .ytd-topbar-menu-button-renderer #button.ytd-topbar-menu-button-renderer {
            color:  ${o.iconsColorPicker} !important;
          }
          .yt-spec-icon-badge-shape--style-overlay .yt-spec-icon-badge-shape__icon {
            color:  ${o.iconsColorPicker} !important;
          }
          .ytp-svg-fill {
            fill:  ${o.iconsColorPicker} !important;
          }
          #ytp-id-30,#ytp-id-17,#ytp-id-19,#ytp-id-20{
            fill:  ${o.iconsColorPicker} !important;
          }
            `)):R(`
            .botones_div {
             background-color: transparent;
             border: none;
             color: #000 !important;
             user-select: none;
           }
             `);else R(`
          .botones_div {
           background-color: transparent;
           border: none;
           color: #ccc !important;
           user-select: none;
         }
           `)}R(`
      #columns.style-scope.ytd-watch-flexy {
        flex-direction: ${o.reverseMode?"row-reverse":"row"} !important;
        padding-left: ${o.reverseMode?"20px":"0"} !important;
        }
        #secondary.style-scope.ytd-watch-flexy {display: ${o.hideSidebar?"none":"block"} !important;}


        #icon-menu-settings {
         color: ${o.iconsColorPicker} !important;
        }


      `),F(),Oo(G),mn(o),on(o.continueWatching),En(o),so(o,5),nn(o.shortsChannelName),un();function te(){if(Ue=o.waveVisualizerSelected||Ue||"dinamica",!o.waveVisualizer){xt(!0);return}const r=f("video"),d=f(".ytp-miniplayer-ui");(r&&document.location.href.includes("watch")||d)&&(r!==Te||!Ct?(xt(!0),Qn(r)):se&&r.paused===!1&&Ze())}te();function W(){if(!window.location.href.includes("youtube.com/watch")||f("#button_copy_description"))return;const r=f("#bottom-row.style-scope.ytd-watch-metadata");if(!r)return;r.insertAdjacentHTML("beforebegin",`
        <div id="button_copy_description" style="display: flex; justify-content: end; align-items: center;margin-top: 10px;" >
          <button id="copy-description" title="Copy description" class="botones_div" type="button" style="cursor: pointer;">
            <i style="font-size: 20px;" class="fa-solid fa-copy"></i>
          </button>
        </div>
      `),s("copy-description").addEventListener("click",()=>{const x=[...J('script[type="application/ld+json"]')];for(let _ of x)try{const B=JSON.parse(_.innerText);if(B["@type"]==="VideoObject"){const H=`\u{1F4C5} Date published: ${B.uploadDate||"No disponible"}
Author: ${B.author||"No disponible"}
\u{1F3AC} Name video: ${B.name||"No disponible"}
\u{1F5BC}\uFE0F Thumbnail: ${Array.isArray(B.thumbnailUrl)?B.thumbnailUrl.join(", "):B.thumbnailUrl||"No disponible"}
\u{1F4DD} Description: ${B.description||"No disponible"}


\u{1F3AD} Category: ${B.genre||"No disponible"}
`;navigator.clipboard.writeText(H)}}catch{Y("error","Error parsing JSON-LD")}finally{Y("success","Description copied")}})}W();async function j(){const r=J("#content-text");if(f(".buttons-tranlate"))return;const d=Je,x=s("select-languages-comments-select").value;for(let H=0;H<r.length;H++){const Q=Object.entries(d).map(([X,q])=>`<option value="${X}" ${X===x?"selected":""}>${q}</option>`).join(""),fe=`
          <div class="traductor-container" data-index="${H}">
          <button class="buttons-tranlate" id="btn${H}"> Translate <i class="fa-solid fa-language"></i></button>
          <select class="select-traductor" id="select${H}">
           ${Q}
          </select>
          </div>
        `;r[H].insertAdjacentHTML("afterend",fe)}const _=J(".buttons-tranlate"),B=J(".select-traductor");_.forEach((H,Q)=>{H.addEventListener("click",()=>{const X=`?client=dict-chrome-ex&sl=auto&tl=${B[Q].value}&q=`+r[Q].textContent;fetch(Io+X).then(q=>q.json()).then(q=>{r[Q].textContent=q[0][0],_[Q].textContent="Translated"}).catch(q=>{console.error("Error en la traducci\xF3n:",q)})})})}function I(r){J(r).forEach(d=>d.remove())}function oe(){J("#author-thumbnail-button #img.style-scope.yt-img-shadow").length>0&&o.avatars&&(I(".yt-image-avatar-download"),k());const d=f("#content-text"),x=f("ytd-item-section-renderer[static-comments-header] #contents");o.translation&&(d!==void 0||x!==void 0)&&(I(".buttons-tranlate"),I(".select-traductor"),j())}window.onscroll=()=>{oe()};const ge=f(".anchored-panel.style-scope.ytd-shorts #contents.style-scope.ytd-item-section-renderer.style-scope.ytd-item-section-renderer");ge&&new IntersectionObserver(d=>{d.forEach(x=>{x.isIntersecting&&ge.addEventListener("scroll",()=>{oe()})})},{threshold:.1}).observe(ge);function k(){J("#author-thumbnail-button #img.style-scope.yt-img-shadow").forEach(d=>{if(d.parentElement.querySelector(".yt-image-avatar-download"))return;const x=ve("button");x.innerHTML='<i class="fa fa-download"></i>',x.classList.add("yt-image-avatar-download"),x.onclick=async function(){try{const _=d.src.split("=")[0],H=await(await fetch(_)).blob(),Q=URL.createObjectURL(H),X=d.closest("ytd-comment-thread-renderer, ytd-comment-renderer")?.querySelector("#author-text");let q=X?X.textContent.trim():"avatar";q=q.replace(/[\/\\:*?"<>|]/g,"");const Se=ve("a");Se.href=Q,Se.download=`${q}_avatar.jpg`||"avatar.jpg",document.body.appendChild(Se),Se.click(),document.body.removeChild(Se),URL.revokeObjectURL(Q)}catch(_){console.error("Error al descargar la imagen:",_)}},d.parentElement.style.position="relative",d.parentElement.appendChild(x)})}const y=()=>{const d=`https://www.youtube.com/watch?v=${window.location.pathname.split("/").pop()}`;window.open(d,"_blank"),f("video.video-stream.html5-main-video").pause()};function N(){return'.ytSpecButtonShapeWithLabelLabel [role="text"], .yt-spec-button-shape-with-label__label [role="text"], [role="text"]'}function b(r,d){if(!r)return;const x=r.querySelector(N());x&&(x.textContent=d)}function h(r,d){const x=f("reel-action-bar-view-model");x&&b(x.querySelector("[data-yt-tools-shorts-views]"),Number.isFinite(d)&&d>=0?$e(d,0):"\u2014")}function S(r,d){const x=f("reel-action-bar-view-model");x&&b(x.querySelector("[data-yt-tools-shorts-rating]"),Number.isFinite(d)&&d>=0&&d<=5?d.toFixed(1):"\u2014")}function L(r,d){const x=f("reel-action-bar-view-model");x&&b(x.querySelector("[data-yt-tools-shorts-dislike]"),Number.isFinite(d)&&d>=0?$e(d,0):"\u2014")}function z(r){const d=document.createElement("div");d.className="yt-tools-shorts-action",r.dataAttr&&d.setAttribute(r.dataAttr,"1"),d.innerHTML=`
        <button type="button" class="yt-tools-shorts-action__btn" title="${r.title||""}" aria-label="${r.ariaLabel||r.title||""}">
          <span class="yt-tools-shorts-action__icon" aria-hidden="true">${r.iconSvg||""}</span>
        </button>
        <div class="yt-tools-shorts-action__label" aria-hidden="false">
          <span role="text">${r.labelText||""}</span>
        </div>
      `;const x=d.querySelector("button");return x&&r.onclick&&x.addEventListener("click",_=>{_.preventDefault(),_.stopPropagation(),r.onclick(_)}),d}const ne='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" /></svg>',ie='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9" /><path d="M16 3l-4 4l-4 -4" /></svg>',pe='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',Ce='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true"><path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z"></path></svg>',Me='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /><path d="M7 11l5 5l5 -5" /><path d="M12 4l0 12" /></svg>';async function Ft(r){if(r?.dataset.downloading==="true")return;const d=document.location.pathname.split("/").filter(Boolean)[1];if(!d)return;const x=`https://www.youtube.com/watch?v=${d}`,_="720";r.dataset.downloading="true",b(r,"0%");let B="";try{B=await(typeof Xe=="function"?Xe("https://p.savenow.to"):g.ensureSaveNowPowToken?.("https://p.savenow.to"))||""}catch{B=""}const H=()=>{const U={Accept:"application/json, text/plain, */*",Referer:"https://en.loader.to/",Origin:"https://en.loader.to","X-Yt-Referer":"https://en.loader.to/","X-Yt-Origin":"https://en.loader.to"};return B&&(U.Authorization=`Bearer ${B}`),U},Q=(U,K=25e3)=>new Promise((Z,V)=>{const ae=typeof GM_xmlhttpRequest=="function"?GM_xmlhttpRequest:typeof GM<"u"&&typeof GM.xmlHttpRequest=="function"?GM.xmlHttpRequest.bind(GM):null;if(!ae){V(new Error("GM_xmlhttpRequest unavailable"));return}ae({method:"GET",url:U,timeout:K,anonymous:!0,headers:H(),onload:ce=>{Z({status:Number(ce.status)||0,responseText:ce.responseText??"",finalUrl:ce.finalUrl||ce.final_url||String(U)})},onerror:()=>V(new Error("Network error")),ontimeout:()=>V(new Error("Request timeout"))})}),fe=async(U,K=25e3)=>{const Z=await Q(U,K);if(Z.status<200||Z.status>=300)throw new Error(`HTTP ${Z.status}`);return Z.responseText?JSON.parse(Z.responseText):{}},X=U=>{try{const K=new URL(String(U).trim());return K.protocol==="http:"&&(K.protocol="https:"),K.toString()}catch{return""}},q=U=>{try{return/^(p|www)\.(savenow\.to|lbserver\.xyz)$/i.test(new URL(String(U)).hostname)}catch{return!1}},Se=async U=>{const K=[U?.download_url,...Array.isArray(U?.alternative_download_urls)?U.alternative_download_urls:[],U?.url].map(X).filter(Boolean),Z=K.find(V=>!q(V)&&!/\/api\/progress/i.test(V));if(Z)return Z;for(const V of K)if(q(V))try{const ae=await Q(V,2e4),ce=X(ae.finalUrl||V);if(ce&&!q(ce))return ce;const Ne=String(ae.responseText||"").trim();if(Ne.startsWith("{")){const qe=JSON.parse(Ne),Yt=X(qe.download_url||qe.alternative_download_urls?.[0]||qe.url||"");if(Yt&&!q(Yt))return Yt}if(/^https?:\/\//i.test(Ne)){const qe=X(Ne);if(qe&&!q(qe))return qe}}catch{}return K[0]||""};try{let U=null,K=null;for(const Z of Jt)try{const V=new URL("/api/v2/download",Z);V.searchParams.set("format",_),V.searchParams.set("url",x),V.searchParams.set("apikey",Kt),V.searchParams.set("allow_extended_duration","1");const ae=await fe(V.toString()),ce=ae?.progress_url||(ae?.id?new URL(`/api/progress?id=${encodeURIComponent(ae.id)}`,Z).toString():"");if(ae?.success&&ce){U={...ae,progress_url:ce};break}K=new Error(ae?.message||ae?.error_code||"start failed")}catch(V){K=V}if(!U?.progress_url)throw K||new Error("Could not start short download");for(let Z=0;Z<48;Z++){const V=await fe(U.progress_url,15e3),ae=Number(V.progress)||0;if(b(r,`${Math.min(100,Math.round(ae/10))}%`),ae<1e3){await new Promise(Ne=>setTimeout(Ne,2e3));continue}const ce=await Se(V);if(ce){window.open(ce),b(r,"Listo");try{Zt({title:V.title||V.info?.title||document.title,thumbnail:V.thumbnail_url||V.info?.image||"",format:V.full_format||_,downloadUrl:String(ce),videoUrl:x,videoId:d,at:Date.now()})}catch{}setTimeout(()=>b(r,"MP4"),1800);return}await new Promise(Ne=>setTimeout(Ne,2e3))}throw new Error("timeout")}catch(U){console.warn("Short download failed",U),b(r,"Error"),setTimeout(()=>b(r,"MP4"),1800)}finally{r.dataset.downloading="false"}}function _o(){const r=document.location.pathname.split("/").filter(Boolean)[1];if(!r||g.__shortsStatsVideoId===r)return;g.__shortsStatsVideoId=r;const d=Oe(r);d&&d.viewCount!=null&&h(r,d.viewCount),d&&d.rating!=null&&S(r,d.rating),d&&d.dislikes!=null?L(r,d.dislikes):typeof yt=="function"&&yt().catch(()=>{})}function Gn(){const r=document.location.pathname.startsWith("/shorts"),d=f("reel-action-bar-view-model");if(!r||!d){document.querySelectorAll("[data-yt-tools-shorts-classic], [data-yt-tools-shorts-views], [data-yt-tools-shorts-rating], [data-yt-tools-shorts-dislike], [data-yt-tools-shorts-download]").forEach(q=>q.remove()),g.__shortsStatsVideoId=null;return}if(g.updateShortsViewsButton=h,g.updateShortsRatingButton=S,g.updateShortsDislikeButton=L,d.querySelector("[data-yt-tools-shorts-classic]")&&d.querySelector("[data-yt-tools-shorts-views]")&&d.querySelector("[data-yt-tools-shorts-rating]")&&d.querySelector("[data-yt-tools-shorts-dislike]")&&d.querySelector("[data-yt-tools-shorts-download]")){_o();return}const x=(q,Se,U,K,Z)=>{const V=d.querySelector(`[${q}]`);return V||z({dataAttr:q,title:Se,ariaLabel:Se,iconSvg:U,labelText:K,onclick:Z||function(){}})},_=x("data-yt-tools-shorts-classic","Classic mode",ie,"Cl\xE1sico",y),B=x("data-yt-tools-shorts-views","Vistas",ne,"\u2014"),H=x("data-yt-tools-shorts-rating","Rating (likes/dislikes)",pe,"\u2014"),Q=x("data-yt-tools-shorts-dislike","Dislikes",Ce,"\u2014");let fe=d.querySelector("[data-yt-tools-shorts-download]");fe||(fe=z({dataAttr:"data-yt-tools-shorts-download",title:"Download Short",ariaLabel:"Download Short",iconSvg:Me,labelText:"MP4",onclick:function(){Ft(fe)}})),_.isConnected||d.insertBefore(_,d.firstChild),B.isConnected||_.after(B),H.isConnected||B.after(H);const X=d.querySelector("like-button-view-model")||d.querySelector(".ytLikeButtonViewModelHost");Q.isConnected||(X?X.after(Q):H.after(Q)),fe.isConnected||(d.querySelector("[data-yt-tools-shorts-dislike]")||X||H).after(fe),_o()}const Eo=()=>{g.__shortsInsertScheduled||(g.__shortsInsertScheduled=!0,requestAnimationFrame(()=>{g.__shortsInsertScheduled=!1;try{Gn()}catch(r){console.warn("insertReelBarButtons",r)}try{fo()}catch{}}))},Fn=()=>{if(g.shortsObserver)return;const r=new MutationObserver(d=>{d.some(_=>{const B=[..._.addedNodes,..._.removedNodes];return B.length?B.some(H=>!(!(H instanceof Element)||H.classList?.contains("yt-tools-shorts-action")||H.closest?.(".yt-tools-shorts-action"))):!0})&&Eo()});r.observe(document.body,{childList:!0,subtree:!0}),g.shortsObserver=r};if(g.shortsObserver||(Eo(),Fn()),f("body")!=null){const r=f("ytd-item-section-renderer[static-comments-header] #contents");r!=null&&o.theme!=="custom"&&(x=>new IntersectionObserver(B=>{if(B[0].isIntersecting)r.style.background=`${p.gradient??""}`;else return}).observe(f(`${x}`)))("ytd-item-section-renderer[static-comments-header] #contents")}function Wt(r){if(isNaN(r))return"0h 0m 0s";r=Math.floor(r);const d=Math.floor(r/3600),x=Math.floor(r%3600/60),_=r%60;return`${d}h ${x}m ${_}s`}function Po(){s("total-time").textContent=Wt(et),s("video-time").textContent=Wt(tt),s("shorts-time").textContent=Wt(ot);const r=86400;s("usage-bar").style.width=`${et/r*100}%`,s("video-bar").style.width=`${tt/r*100}%`,s("shorts-bar").style.width=`${ot/r*100}%`}function Wn(r){if(/\/shorts\//.test(window.location.pathname))return"shorts";let d=r;for(;(d=d.parentElement)!==null;)if(d.classList.contains("shorts-container")||d.classList.contains("reel-video")||d.tagName==="YTD-REEL-VIDEO-RENDERER")return"shorts";return r.closest("ytd-watch-flexy")||r.closest("#primary-inner")||r.closest("ytd-thumbnail")||r.closest("ytd-rich-item-renderer")?"video":null}function Yn(){const r=J("video");for(const d of r)if(!d.paused&&!d.ended&&d.readyState>2)return d;return null}function xt(r=!1){if(r&&ct&&(cancelAnimationFrame(ct),ct=null),Te&&(Te.removeEventListener("play",Ze),Te.removeEventListener("pause",_e),Te.removeEventListener("ended",_e)),r){if($&&$.parentNode&&($.parentNode.removeChild($),$=null,D=null),se&&se.parentNode&&(se.parentNode.removeChild(se),se=null),Qe){try{Qe.disconnect()}catch{}Qe=null}if(me){try{me.close()}catch{}me=null}Te&&Te[dt]&&delete Te[dt],Te=null,Ct=!1}else $&&($.style.opacity="0"),se&&(se.style.opacity="0")}function Kn(){if($)return;const r=document.body;$=document.createElement("canvas"),$.id="wave-visualizer-canvas",$.width=window.innerWidth,$.height=St,$.style.position="fixed",$.style.left="0",$.style.top="0",$.style.width="100%",$.style.pointerEvents="none",$.style.backgroundColor="transparent",$.style.zIndex="10000",$.style.opacity="0",$.style.transition="opacity 0.3s",r.appendChild($),D=$.getContext("2d")}function Jn(){if(Ue=o.waveVisualizerSelected||Ue||"dinamica",se)return;se=ve("div"),se.id="wave-visualizer-control";const r=s("select-wave-visualizer-select");r&&r.dataset.ytWaveBound!=="1"&&(r.dataset.ytWaveBound="1",r.addEventListener("change",d=>{Ue=d.target.value,r.value=d.target.value,it()}))}function Qn(r){if(!r||r[dt])return;if(r[dt]=!0,xt(!1),Te=r,Kn(),Jn(),me){try{me.close()}catch{}me=null}const d=window.AudioContext||window.webkitAudioContext;me=new d,Be=me.createAnalyser(),Be.fftSize=2048,Be.smoothingTimeConstant=.85,be=Be.fftSize,kt=new Uint8Array(be),ye=new Array(be).fill(128);try{Qe=me.createMediaElementSource(r),Qe.connect(Be),Be.connect(me.destination)}catch(_){Y("error","MediaElementSource or error:",_),xt(!0);return}r.removeEventListener("play",Ze),r.removeEventListener("pause",_e),r.removeEventListener("ended",_e),r.addEventListener("play",Ze),r.addEventListener("pause",_e),r.addEventListener("ended",_e);const x=()=>{$&&($.width=window.innerWidth,$.height=St)};window.removeEventListener("resize",x),window.addEventListener("resize",x),Do(),Ct=!0}function Do(){if(ct=requestAnimationFrame(Do),parseFloat($.style.opacity)<=0)return;Be.getByteTimeDomainData(kt);for(let d=0;d<be;d++)ye[d]+=$o*(kt[d]-ye[d]);D.clearRect(0,0,$.width,$.height);let r=$.width/be;switch(Ue){case"linea":{D.lineWidth=2,D.strokeStyle="lime",D.beginPath();let d=0;for(let x=0;x<be;x++){let _=Math.max(0,ye[x]-128)*Le;x===0?D.moveTo(d,_):D.lineTo(d,_),d+=r}D.stroke();break}case"barras":{let d=0;for(let x=0;x<be;x+=5){let _=Math.max(0,ye[x]-128)*Le;D.fillStyle="cyan",D.fillRect(d,0,r*4,_),d+=r*5}break}case"curva":{D.lineWidth=2,D.strokeStyle="yellow",D.beginPath(),D.moveTo(0,Math.max(0,ye[0]-128)*Le);for(let d=0;d<be-1;d++){let x=d*r,_=(d+1)*r,B=Math.max(0,ye[d]-128)*Le,H=Math.max(0,ye[d+1]-128)*Le,Q=x+r/3,fe=B,X=_-r/3,q=H;D.bezierCurveTo(Q,fe,X,q,_,H)}D.stroke();break}case"picos":{D.fillStyle="magenta";let d=0;for(let x=0;x<be;x+=5){let _=Math.max(0,ye[x]-128)*Le;D.beginPath(),D.arc(d,_,2,0,Math.PI*2),D.fill(),d+=r*5}break}case"solida":{D.beginPath();let d=0;D.moveTo(0,0);for(let x=0;x<be;x++){let _=Math.max(0,ye[x]-128)*Le;D.lineTo(d,_),d+=r}D.lineTo($.width,0),D.closePath(),D.fillStyle="rgba(0,255,0,0.3)",D.fill();break}case"dinamica":{let d=D.createLinearGradient(0,0,$.width,0);d.addColorStop(0,"red"),d.addColorStop(.5,"purple"),d.addColorStop(1,"blue"),D.lineWidth=3,D.strokeStyle=d,D.beginPath();let x=0;for(let _=0;_<be;_++){let B=Math.max(0,ye[_]-128)*Le;_===0?D.moveTo(x,B):D.lineTo(x,B),x+=r}D.stroke();break}case"montana":{D.beginPath();let d=0;D.moveTo(0,0);for(let x=0;x<be;x++){let _=(ye[x]-128)*Le*.8;D.lineTo(d,_),d+=r}D.lineTo($.width,0),D.closePath(),D.fillStyle="rgba(128,128,255,0.4)",D.fill();break}default:break}}if(!g.statsObserver){const r=new MutationObserver(()=>{const d=Yn();d!==je&&(je=d,je&&(Mt=Wn(je)))});r.observe(document.body,{childList:!0,subtree:!0,attributes:!0}),g.statsObserver=r}te(),g.statsIntervalId||(g.statsIntervalId=setInterval(()=>{const r=Date.now(),d=(r-to)/1e3;document.visibilityState==="visible"&&(et+=d),je&&!je.paused&&(Mt==="video"?tt+=d:Mt==="shorts"&&(ot+=d)),to=r,GM_setValue(Ee.USAGE,et),GM_setValue(Ee.VIDEO,tt),GM_setValue(Ee.SHORTS,ot),Po()},Go)),Po(),g.settingsLoaded&&!ze&&it()}let vo=!0;function Rt(){const e=f(".style-scope .ytd-watch-metadata"),t=f("#contents");e!=null&&vo&&(vo=!1,(e.offsetWidth||e.offsetHeight||e.getClientRects().length||t!=null)&&e.insertAdjacentHTML("beforebegin",uo));const o=f(".formulariodescarga"),n=f(".formulariodescargaaudio"),a=f(".btn1"),l=f(".btn2"),i=f(".btn3"),c=f(".selectcalidades"),u=f(".selectcalidadesaudio");[o,n].forEach(k=>{k&&k.dataset.ytToolsPreventDefault!=="1"&&(k.addEventListener("click",y=>y.preventDefault()),k.dataset.ytToolsPreventDefault="1")}),c&&c.dataset.ytToolsBound!=="1"&&(c.dataset.ytToolsBound="1",c.addEventListener("change",k=>{const y=k.target.value;if(!y)return;const N=s("descargando"),b=N.querySelector(".download-text"),h=N.querySelector(".download-quality"),S=N.querySelector(".download-btn"),L=N.querySelector(".retry-btn"),z=N.querySelector(".progress-container");N.classList.add("video"),N.classList.remove("ocultarframe"),b.textContent=`Download ${y.toUpperCase()} And Please Wait...`,h.textContent=`${y}p`,S.style.display="block",L.style.display="none",z.style.display="none",N.dataset.quality=y,N.dataset.type="video"})),u&&u.dataset.ytToolsBound!=="1"&&(u.dataset.ytToolsBound="1",u.addEventListener("change",k=>{const y=k.target.value;if(!y)return;const N=s("descargandomp3"),b=N.querySelector(".download-text"),h=N.querySelector(".download-quality"),S=N.querySelector(".download-btn"),L=N.querySelector(".retry-btn"),z=N.querySelector(".progress-container");N.classList.add("audio"),N.classList.remove("ocultarframeaudio"),b.textContent=`Download ${y.toUpperCase()} And Please Wait...`,h.textContent=y.toUpperCase(),S.style.display="block",L.style.display="none",z.style.display="none",N.dataset.quality=y,N.dataset.type="audio"})),i&&i.dataset.ytToolsBound!=="1"&&(i.dataset.ytToolsBound="1",i.addEventListener("click",()=>{c?.classList.add("ocultarframe"),u?.classList.add("ocultarframeaudio");const k=s("descargando"),y=s("descargandomp3");k&&(k.classList.add("ocultarframe"),k.classList.remove("video","audio","completed"),k.removeAttribute("data-quality"),k.removeAttribute("data-type"),k.removeAttribute("data-downloading"),k.removeAttribute("data-url-opened"),k.removeAttribute("data-last-download-url"),k.querySelector?.(".download-again-btn")?.style&&(k.querySelector(".download-again-btn").style.display="none")),y&&(y.classList.add("ocultarframeaudio"),y.classList.remove("video","audio","completed"),y.removeAttribute("data-quality"),y.removeAttribute("data-type"),y.removeAttribute("data-downloading"),y.removeAttribute("data-url-opened"),y.removeAttribute("data-last-download-url"),y.querySelector?.(".download-again-btn")?.style&&(y.querySelector(".download-again-btn").style.display="none")),o?.classList.add("ocultarframe"),n?.classList.add("ocultarframe"),o?.reset(),n?.reset()})),g.downloadClickHandlerInitialized||(g.downloadClickHandlerInitialized=!0,document.addEventListener("click",k=>{const y=k.target;if(!(y instanceof Element))return;if(y.closest("#yt-dl-history-toggle")){qo();return}if(y.closest("#yt-dl-tour-toggle")){eo();return}if(y.closest(".yt-dl-history-clear")){Ro();return}const N=y.closest(".yt-dl-history-open");if(N){const z=N.getAttribute("data-url");z&&window.open(z);return}const b=y.closest(".download-btn")||y.closest(".retry-btn")||y.closest(".progress-retry-btn")||y.closest(".download-again-btn");if(!b)return;const h=b.closest(".download-container");if(!h)return;const S=h.dataset.quality,L=h.dataset.type;if(b.classList.contains("download-again-btn")){const z=h.dataset.lastDownloadUrl;z&&window.open(z);return}!S||!L||(b.classList.contains("progress-retry-btn")&&(h.dataset.downloading="false",h.dataset.urlOpened="false",h.dataset.lastDownloadUrl="",h.classList.remove("completed"),h.querySelector?.(".download-again-btn")?.style&&(h.querySelector(".download-again-btn").style.display="none")),jo(S,h))}));try{ft(),Uo()}catch{}a&&a.dataset.ytToolsBound!=="1"&&(a.dataset.ytToolsBound="1",a.addEventListener("click",()=>{c?.classList.remove("ocultarframe"),u?.classList.add("ocultarframeaudio");const k=s("descargando"),y=s("descargandomp3");k&&(k.classList.add("ocultarframe"),k.classList.remove("video","audio","completed"),k.removeAttribute("data-quality"),k.removeAttribute("data-type"),k.removeAttribute("data-downloading"),k.removeAttribute("data-url-opened")),y&&(y.classList.add("ocultarframeaudio"),y.classList.remove("video","audio","completed"),y.removeAttribute("data-quality"),y.removeAttribute("data-type"),y.removeAttribute("data-downloading"),y.removeAttribute("data-url-opened")),o?.classList.remove("ocultarframe"),o.style.display="",n?.classList.add("ocultarframe"),o?.reset(),n?.reset()})),l&&l.dataset.ytToolsBound!=="1"&&(l.dataset.ytToolsBound="1",l.addEventListener("click",()=>{u?.classList.remove("ocultarframeaudio"),c?.classList.add("ocultarframe");const k=s("descargando"),y=s("descargandomp3");k&&(k.classList.add("ocultarframe"),k.classList.remove("video","audio","completed"),k.removeAttribute("data-quality"),k.removeAttribute("data-type"),k.removeAttribute("data-downloading"),k.removeAttribute("data-url-opened")),y&&(y.classList.add("ocultarframeaudio"),y.classList.remove("video","audio","completed"),y.removeAttribute("data-quality"),y.removeAttribute("data-type"),y.removeAttribute("data-downloading"),y.removeAttribute("data-url-opened")),n?.classList.remove("ocultarframe"),n.style.display="",o?.classList.add("ocultarframe"),n?.reset(),o?.reset()}));const v=f("#imagen"),m=f("#eyes");function C(){const k=f(".buffer_video");k&&(k.dataset.listenerAdded||(k.addEventListener("click",()=>{const y=f("video.video-stream.html5-main-video");if(!y){console.log("No se encontr\xF3 el video en la p\xE1gina.");return}const N=new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0});y.dispatchEvent(N),setTimeout(()=>{const b=f("body > div.ytp-popup.ytp-contextmenu > div > div > div:nth-child(7)");b?b.click():console.log("Opci\xF3n no encontrada, intenta aumentar el tiempo de espera.")},1e3)}),k.dataset.listenerAdded="true"))}C();let p=0;const w=f("#repeatvideo"),M=f(".icon-tabler-repeat"),T=f("#movie_player > div.html5-video-container > video");w!=null&&(w.onclick=()=>{if(f("#cinematics > div")!=null||T!=null)switch(p+=1,p){case 1:document.querySelector("#movie_player > div.html5-video-container > video")?.setAttribute("loop","true"),M.innerHTML=`  <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-repeat-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                    <path d="M4 12v-3c0 -1.336 .873 -2.468 2.08 -2.856m3.92 -.144h10m-3 -3l3 3l-3 3"></path>
                    <path d="M20 12v3a3 3 0 0 1 -.133 .886m-1.99 1.984a3 3 0 0 1 -.877 .13h-13m3 3l-3 -3l3 -3"></path>
                    <path d="M3 3l18 18"></path>
                 </svg> `;break;case 2:p=0,document.querySelector("#movie_player > div.html5-video-container > video")?.removeAttribute("loop"),M.innerHTML=` <svg  xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-repeat" width="24"
                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                    stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                    <path d="M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3"></path>
                    <path d="M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3"></path>
                  </svg>`;break}});const A=f("#cinematics > div");A!=null&&(A.style="position: fixed; inset: 0px; pointer-events: none; transform: scale(1.5, 2)");const G=f("#reset_button");G?.addEventListener("click",function(){localStorage.getItem("colores")!=null&&(localStorage.removeItem("colores"),f("#ojosprotect").style.backgroundColor="transparent",setTimeout(()=>{location.reload()},400))}),v!=null&&(v.onclick=()=>{if(f("#cinematics > div")!=null||T!=null){let y=new URLSearchParams(window.location.search).get("v");const N=`https://i.ytimg.com/vi/${y}/maxresdefault.jpg`;fetch(N).then(b=>{if(!b.ok)throw new Error(`HTTP error! Status: ${b.status}`);return b.blob()}).then(b=>{if(b.size/1024>=20){window.open(`https://i.ytimg.com/vi/${y}/maxresdefault.jpg`,"popUpWindow","height=500,width=400,left=100,top=100,resizable=yes,scrollbars=yes,toolbar=yes,menubar=no,location=no,directories=no, status=yes");const S=URL.createObjectURL(b),L=ve("a");L.href=S;const z=f("h1.style-scope.ytd-watch-metadata").innerText;L.download=`${z}_maxresdefault.jpg`,L.click(),URL.revokeObjectURL(S)}else console.log("La imagen no excede los 20 KB. No se descargar\xE1.")}).catch(b=>{alert("No found image"),console.error("Error al obtener la imagen:",b)})}});const R=s("background_image"),F=f("ytd-app"),te=localStorage.getItem("backgroundImage");te&&(F.style=`
        background-size: cover;
        background-position: center;
        background-attachment: fixed;
 
        background-image: url(${te}) !important`),R.addEventListener("change",k=>{const y=k.target.files[0];if(y){const N=new FileReader;N.onload=function(b){const h=b.target.result;localStorage.setItem("backgroundImage",h),F.style.backgroundImage=`url(${h})`},N.readAsDataURL(y)}});const W=f(".external_link");W!=null&&(W.onclick=()=>{const k=new URLSearchParams(window.location.search);let y;y=k.get("v"),window.open(`https://ssyoutube.com/watch?v=${y}&t=2s`,"popUpWindow","height=800,width=1000,left=50%,top=100,resizable=no,scrollbars=yes,toolbar=no,menubar=yes,location=no,directories=yes, status=no")});const j=f(".view_external_link");j!=null&&(j.onclick=()=>{f("video").click();const k=new URLSearchParams(window.location.search);let y;y=k.get("v"),window.open(`https://www.youtube.com/embed/${y}?rel=0&controls=2&color=white&iv_load_policy=3&showinfo=0&modestbranding=1&autoplay=1`)});const I=f(".video_picture_to_picture");I!=null&&(I.onclick=()=>{const k=f("video");"pictureInPictureEnabled"in document?document.pictureInPictureElement||k.requestPictureInPicture().then(()=>{}).catch(y=>{console.error("Error al activar el modo Picture-in-Picture:",y)}):alert("Picture-in-Picture not supported")},m?.addEventListener("input",function(){(f("#cinematics > div")!=null||T!=null)&&(f("#ojosprotect").style.backgroundColor=m.value)}),clearInterval(Rt));const oe=f(".checked_updates");oe!=null&&(oe.onclick=()=>{window.open("https://update.greasyfork.org/scripts/460680/Youtube%20Tools%20All%20in%20one%20local%20download%20mp3%20mp4%20HIGT%20QUALITY%20return%20dislikes%20and%20more.user.js")});const ge=f(".screenshot_video");if(ge!=null)ge.onclick=()=>{const k=f("video"),y=ve("canvas");y.width=k.videoWidth,y.height=k.videoHeight,y.getContext("2d").drawImage(k,0,0,y.width,y.height);const b=y.toDataURL("image/png"),h=ve("a");h.href=b;const S=f("h1.style-scope.ytd-watch-metadata").innerText;h.download=`${k.currentTime.toFixed(0)}s_${S}.png`,h.click()};else{const k=f(".containerButtons");k!=null&&(k.innerHTML="")}clearInterval(Rt)}console.log("Script en ejecuci\xF3n by: DeveloperMDCM"),console.log(`%cYoutube Tools Extension NEW UI
%cRun %c(v2.5.7)
By: DeveloperMDCM.`,"color: #F00; font-size: 24px; font-family: sans-serif;","font-size: 14px; font-family: monospace;","color: #00aaff; font-size: 16px; font-family: sans-serif;"),localStorage.getItem("notification-developerMDCM")||(Y("info","Youtube Tools by: DeveloperMDCM :)"),localStorage.setItem("notification-developerMDCM",!0)),J("input").forEach(e=>{e.addEventListener("change",ut),e.type==="range"&&e.addEventListener("change",()=>{Ot(),ut()})});function Ht(e){const t=s(e);t&&t.dataset.ytToolsBound!=="1"&&(t.dataset.ytToolsBound="1",t.addEventListener("change",()=>{try{it()}catch(o){console.error("saveSettings error:",o)}ut()}))}Ht("select-video-qualitys-select"),Ht("select-languages-comments-select"),Ht("select-wave-visualizer-select"),s("export-config").addEventListener("click",()=>{const e=GM_getValue("ytSettingsMDCM","{}");s("config-data").value=e;const t=e;try{JSON.parse(t),GM_setValue("ytSettingsMDCM",t),setTimeout(()=>{Y("success","Configuration export successfully!")},1e3)}catch{Y("error","Invalid configuration data. Please check and try again.")}}),s("import-config").addEventListener("click",()=>{const e=s("config-data").value;try{JSON.parse(e),GM_setValue("ytSettingsMDCM",e),setTimeout(()=>{Y("success","Configuration imported successfully!"),window.location.reload()},1e3),window.location.reload()}catch{Y("error","Invalid configuration data. Please check and try again.")}}),ue.style.display="none";function Dn(e,t){const o=setInterval(()=>{f(e)&&(clearInterval(o),t())},100)}s("wave-visualizer-toggle").addEventListener("change",()=>{f("#wave-visualizer-toggle").checked?Y("success","Wave visualizer enabled"):(_e(),Y("success","Wave visualizer disabled realod page"),setTimeout(()=>{window.location.reload()},1e3))});const xo=s("cinematic-lighting-toggle");xo&&xo.addEventListener("change",()=>{const e=f("#cinematic-lighting-toggle"),t=f("#sync-cinematic-toggle"),o=s("cinematics");e.checked?Y("success","Cinematic mode enabled"):Y("success","Cinematic mode disabled"),t.checked?setTimeout(()=>{vt()},300):o&&(o.style.display=e.checked?"block":"none")});const wo=s("sync-cinematic-toggle");wo&&wo.addEventListener("change",()=>{const e=f("#sync-cinematic-toggle"),t=f("#cinematic-lighting-toggle"),o=s("cinematics");e.checked?(Y("success","Sync with YouTube enabled"),t.checked&&setTimeout(()=>{vt()},500)):(Y("success","Sync with YouTube disabled"),o&&(o.style.display=t.checked?"block":"none"))}),Dn("ytd-topbar-menu-button-renderer",()=>{Ln(),bo(),setTimeout(Xo,3e3)}),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement!==null?_e():Ze()}),document.addEventListener("yt-navigate-finish",()=>{document.location.href.includes("watch")||_e(),ut(),document.location.href.includes("youtube.com")&&(document.location.href.includes("youtube.com/watch")?[300,600,1200,2200,3500].forEach(e=>setTimeout(()=>{Ye(),Ke(),ln()},e)):[300,700,1500,2800].forEach(e=>setTimeout(()=>{Ye(),Ke()},e)))}),GM_registerMenuCommand("Update Script by: DeveloperMDCM",function(){window.open("https://update.greasyfork.org/scripts/460680/Youtube%20Tools%20All%20in%20one%20local%20download%20mp3%20mp4%20HIGT%20QUALITY%20return%20dislikes%20and%20more.user.js","_blank")});const ko=s("background_image"),De=s("background-image-preview"),Ae=s("remove-background-image"),Co=localStorage.getItem("backgroundImage");Co?(De.style.backgroundImage=`url(${Co})`,De.classList.add("has-image"),Ae.style.display="flex"):(De.style.backgroundImage="",De.classList.remove("has-image"),Ae.style.display="none"),De.addEventListener("click",e=>{e.target!==Ae&&ko.click()}),ko.addEventListener("change",e=>{const t=e.target.files[0];if(!t)return;const o=new FileReader;o.onload=function(n){const a=n.target.result;De.style.backgroundImage=`url(${a})`,De.classList.add("has-image"),localStorage.setItem("backgroundImage",a),Ae.style.display="flex"},o.readAsDataURL(t)}),Ae&&Ae.dataset.ytToolsBound!=="1"&&(Ae.dataset.ytToolsBound="1",Ae.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),e.isTrusted!==!1&&(De.style.backgroundImage="",De.classList.remove("has-image"),localStorage.removeItem("backgroundImage"),Ae.style.display="none")}));const E={panelOpen:!1,tracks:[],cues:[],text:"",videoId:null,langIndex:0,translate:"",withTimestamps:!0,loading:!1,resolved:!1,fetchToken:0};function So(){try{if(typeof unsafeWindow<"u"&&unsafeWindow)return unsafeWindow}catch{}return typeof window<"u"?window:null}function To(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function An(e){const t=e?.name;return t?.simpleText?t.simpleText:Array.isArray(t?.runs)?t.runs.map(o=>o.text||"").join("").trim():e?.languageCode||"Unknown"}function In(e,t){const o=e.indexOf(t);if(o===-1)return null;const n=e.indexOf("{",o);if(n===-1)return null;let a=0,l=!1,i=!1;for(let c=n;c<e.length;c++){const u=e[c];if(l){i?i=!1:u==="\\"?i=!0:u==='"'&&(l=!1);continue}if(u==='"')l=!0;else if(u==="{")a++;else if(u==="}"&&(a--,a===0))return e.slice(n,c+1)}return null}async function Mo(){const e=So();try{if(e&&e.ytInitialPlayerResponse)return e.ytInitialPlayerResponse}catch{}const t=await fetch(window.location.href,{credentials:"include"});if(!t.ok)throw new Error(`HTTP ${t.status}`);const o=await t.text(),n=In(o,"ytInitialPlayerResponse");if(!n)throw new Error("Player response not found");return JSON.parse(n)}async function Nn(e){const t={clientName:"ANDROID",clientVersion:"20.10.38",androidSdkVersion:30,hl:"en",gl:"US"};try{const n=So()?.ytcfg,a=n?.get?.("HL"),l=n?.get?.("GL");a&&(t.hl=a),l&&(t.gl=l)}catch{}const o=await fetch("https://www.youtube.com/youtubei/v1/player?prettyPrint=false",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({context:{client:t},videoId:e,contentCheckOk:!0,racyCheckOk:!0})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}async function zn(e){try{const t=await Nn(e);if(qt(t).length)return t;const o=await Mo();return qt(o).length?o:t}catch(t){return console.warn("[Youtube Tools] innertube player failed, using page response",t),Mo()}}function qt(e){const t=e?.captions?.playerCaptionsTracklistRenderer?.captionTracks;return Array.isArray(t)?t.filter(o=>o&&o.baseUrl):[]}function $n(e){const t=Math.max(0,Math.floor(Number(e)||0)),o=Math.floor(t/3600),n=Math.floor(t%3600/60),a=t%60,l=o>0?String(n).padStart(2,"0"):String(n);return`${o>0?`${o}:`:""}${l}:${String(a).padStart(2,"0")}`}function Bn(e){const t=Array.isArray(e?.events)?e.events:[],o=[];for(const n of t){if(!Array.isArray(n?.segs))continue;const a=n.segs.map(l=>l.utf8||"").join("").replace(/\s+/g," ").trim();a&&o.push({start:(Number(n.tStartMs)||0)/1e3,text:a})}return o}function Lo(e){const t=new DOMParser().parseFromString(e,"text/xml");return Array.from(t.querySelectorAll("text")).map(o=>({start:parseFloat(o.getAttribute("start"))||0,text:(o.textContent||"").replace(/\s+/g," ").trim()})).filter(o=>o.text)}async function On(e,t){const o=new URL(e.baseUrl);o.searchParams.set("fmt","json3"),t&&o.searchParams.set("tlang",t);const n=await fetch(o.toString(),{credentials:"include"});if(!n.ok)throw new Error(`HTTP ${n.status}`);const a=n.headers.get("content-type")||"",l=await n.text();if(l.trim().startsWith("<"))return Lo(l);try{const i=Bn(JSON.parse(l));if(i.length)return i}catch{}return a.includes("json")?[]:Lo(l)}function Vn(e,t){if(!e||!e.length)return"";if(t)return e.map(n=>`[${$n(n.start)}] ${n.text}`).join(`
`);let o="";for(const n of e)o+=`${n.text} `,/[.!?。！？…]["')\]]?$/.test(n.text)&&(o+=`
`);return o=o.replace(/[ \t]+\n/g,`
`).replace(/\n{3,}/g,`

`).trim(),!o.includes(`
`)&&e.length>1&&(o=e.map(n=>n.text).join(" ")),o}function Rn(){const e=ee()||"video";let t="";try{t=f("h1.style-scope.ytd-watch-metadata")?.innerText||"",t||(t=(document.title||"").replace(/\s*-\s*YouTube\s*$/,""))}catch{}return t=String(t).replace(/[\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim().slice(0,80),`${t||e} - transcript.txt`}function Hn(e){const t=new Blob([`\uFEFF${e}`],{type:"text/plain;charset=utf-8"}),o=URL.createObjectURL(t),n=ve("a");n.href=o,n.download=Rn(),document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(o),1500)}async function qn(e){try{return await navigator.clipboard.writeText(e),!0}catch{const o=ve("textarea");o.value=e,o.setAttribute("readonly",""),o.style.cssText="position:fixed;left:-9999px;top:0;",document.body.appendChild(o),o.select();let n=!1;try{n=document.execCommand("copy")}catch{n=!1}return o.remove(),n}}function Ie(e,t){const o=s("yt-tr-status");o&&(o.textContent=e||"",o.dataset.kind=t||"")}function Ut(){const e=s("yt-tr-preview"),t=s("yt-tr-copy"),o=s("yt-tr-download"),n=Vn(E.cues,E.withTimestamps);E.text=n,e&&(e.textContent=n.length>8e3?`${n.slice(0,8e3)}
\u2026`:n);const a=!!n;t&&(t.disabled=!a),o&&(o.disabled=!a)}function jt(){const e=s("yt-transcript-panel");if(!e)return;const t=E.tracks;if(!E.resolved){e.innerHTML=`
        <div class="yt-tr-header">
          <span class="yt-tr-title"><i class="fa-solid fa-align-left"></i> Transcript</span>
          <button type="button" class="yt-tr-close" id="yt-tr-close" title="Close">\u2715</button>
        </div>
        <div class="yt-tr-empty">Reading available captions\u2026</div>
      `,s("yt-tr-close")?.addEventListener("click",()=>st(!1));return}if(!t.length){e.innerHTML=`
        <div class="yt-tr-header">
          <span class="yt-tr-title"><i class="fa-solid fa-align-left"></i> Transcript</span>
          <button type="button" class="yt-tr-close" id="yt-tr-close" title="Close">\u2715</button>
        </div>
        <div class="yt-tr-empty">No captions / transcript available for this video.</div>
      `,s("yt-tr-close")?.addEventListener("click",()=>st(!1));return}const o=t.map((c,u)=>{const v=c.kind==="asr"?" (auto)":"";return`<option value="${u}">${To(An(c)+v)}</option>`}).join(""),n=Object.entries(Je).map(([c,u])=>`<option value="${c}">${To(u)}</option>`).join("");e.innerHTML=`
      <div class="yt-tr-header">
        <span class="yt-tr-title"><i class="fa-solid fa-align-left"></i> Transcript</span>
        <button type="button" class="yt-tr-close" id="yt-tr-close" title="Close">\u2715</button>
      </div>
      <div class="yt-tr-controls">
        <label class="yt-tr-field">
          <span>Language</span>
          <select id="yt-tr-lang">${o}</select>
        </label>
        <label class="yt-tr-field">
          <span>Translate to</span>
          <select id="yt-tr-translate">
            <option value="">Original (no translation)</option>
            ${n}
          </select>
        </label>
        <label class="yt-tr-check">
          <input type="checkbox" id="yt-tr-timestamps"${E.withTimestamps?" checked":""}>
          <span>Include timestamps</span>
        </label>
      </div>
      <div class="yt-tr-actions">
        <button type="button" class="yt-tr-btn" id="yt-tr-copy" disabled><i class="fa-solid fa-copy"></i> Copy</button>
        <button type="button" class="yt-tr-btn primary" id="yt-tr-download" disabled><i class="fa-solid fa-download"></i> Download .txt</button>
      </div>
      <div class="yt-tr-status" id="yt-tr-status"></div>
      <pre class="yt-tr-preview" id="yt-tr-preview"></pre>
    `,s("yt-tr-close")?.addEventListener("click",()=>st(!1));const a=s("yt-tr-lang"),l=s("yt-tr-translate"),i=s("yt-tr-timestamps");a&&(a.value=String(E.langIndex||0)),l&&(l.value=E.translate||""),a?.addEventListener("change",()=>{E.langIndex=Number(a.value)||0,Gt()}),l?.addEventListener("change",()=>{E.translate=l.value||"",Gt()}),i?.addEventListener("change",()=>{E.withTimestamps=!!i.checked,Ut()}),s("yt-tr-copy")?.addEventListener("click",async()=>{if(!E.text)return;const c=await qn(E.text);Ie(c?"Transcript copied to clipboard":"Could not copy transcript",c?"ok":"error"),c&&Y("success","Transcript copied")}),s("yt-tr-download")?.addEventListener("click",()=>{E.text&&(Hn(E.text),Ie("Transcript downloaded as .txt","ok"),Y("success","Transcript downloaded"))})}async function Gt(){const e=E.tracks;if(!e.length)return;const t=++E.fetchToken,o=e[E.langIndex]||e[0],n=E.translate;E.loading=!0,Ie("Loading transcript\u2026","loading");try{const a=await On(o,n);if(t!==E.fetchToken)return;if(E.cues=a,E.loading=!1,!a.length)Ie("No transcript content for this language.","error");else{const l=`${a.length} segments${n?` \xB7 translated to ${Je[n]||n}`:""}`;Ie(l,"ok")}Ut()}catch(a){if(t!==E.fetchToken)return;E.loading=!1,E.cues=[],Ut(),Ie("Could not load transcript. Try another language.","error"),console.warn("[Youtube Tools] transcript error",a)}}async function Un(e){if(!(E.videoId===e&&E.tracks.length)){E.videoId=e,E.tracks=[],E.cues=[],E.langIndex=0,E.translate="",E.text="",E.resolved=!1,jt(),Ie("Reading available captions\u2026","loading");try{const t=await zn(e);if(E.videoId!==e)return;E.tracks=qt(t),E.resolved=!0,jt(),E.tracks.length?await Gt():Ie("No captions / transcript available for this video.","error")}catch(t){if(E.videoId!==e)return;E.resolved=!0,jt(),Ie("Could not read captions for this video.","error"),console.warn("[Youtube Tools] transcript error",t)}}}function st(e){const t=s("yt-transcript-panel");if(t&&(g.transcriptPanelOpen=e==null?!g.transcriptPanelOpen:!!e,t.style.display=g.transcriptPanelOpen?"block":"none",g.transcriptPanelOpen)){const o=ee();if(!o)return;Un(o),setTimeout(()=>t.scrollIntoView({behavior:"smooth",block:"nearest"}),50)}}function jn(){if(!window.location.href.includes("youtube.com/watch")){Y("info","Open a video to use the transcript tool");return}st()}(function(){g.transcriptClickHandlerInitialized||(g.transcriptClickHandlerInitialized=!0,document.addEventListener("click",t=>{const o=t.target;o instanceof Element&&o.closest("#yt-transcript-btn")&&(t.preventDefault(),t.stopPropagation(),jn())}),document.addEventListener("yt-navigate-finish",()=>{const t=g.transcriptPanelOpen;E.videoId=null,E.tracks=[],E.cues=[],E.text="",E.resolved=!1;const o=s("yt-transcript-panel");if(!o)return;const n=window.location.href.includes("youtube.com/watch");t&&n?st(!0):(o.innerHTML="",o.style.display="none",g.transcriptPanelOpen=!1)}))})()})();
