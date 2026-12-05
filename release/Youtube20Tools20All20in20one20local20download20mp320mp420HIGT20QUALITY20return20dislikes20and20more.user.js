// ==UserScript==
// @name Youtube Tools All in one local download mp3 mp4 HIGT QUALITY return dislikes and more
// @name:en Youtube Tools All in one local download mp3 mp4.
// @homepage     https://github.com/DeveloperMDCM/
// @version      2.5.7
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
(function(){"use strict";let te=document.location.href;const Se=!!globalThis.__YT_TOOLS_EXTENSION__,p=e=>document.querySelector(e),i=e=>document.getElementById(e),W=e=>document.querySelectorAll(e),ce=(e,t)=>document.createElement(e),M=(e,t)=>document.documentElement.style.setProperty(e,t),vo=e=>document.body.appendChild(e),ct="https://returnyoutubedislikeapi.com/Votes?videoId=",ko="https://translate.googleapis.com/translate_a/t";let de="#0c0c0c",ue="#ffffff",pe="#ff0000";const Je="https://greasyfork.org/es/scripts/460680-youtube-tools-all-in-one-local-download-mp3-mp4-higt-quality-return-dislikes-and-more",jn="https://p.savenow.to/ajax/download.php?copyright=0&allow_extended_duration=1&",$t="dfcb6d76f2f6a9894gjkege8a4ab232222",Bt=["https://p.savenow.to","https://p.lbserver.xyz"],wo="https://dubs.io/wp-json/tools/v1/download-video",xo="https://dubs.io/wp-json/tools/v1/status-video",Oe={af:"Afrikaans",sq:"Albanian",am:"Amharic",ar:"Arabic",hy:"Armenian",az:"Azerbaijani",eu:"Basque",be:"Belarusian",bn:"Bengali",bs:"Bosnian",bg:"Bulgarian",ca:"Catalan",ceb:"Cebuano","zh-CN":"Chinese (Simplified)","zh-TW":"Chinese (Traditional)",co:"Corsican",hr:"Croatian",cs:"Czech",da:"Danish",nl:"Dutch",en:"English",eo:"Esperanto",et:"Estonian",fi:"Finnish",fr:"French",fy:"Frisian",gl:"Galician",ka:"Georgian",de:"German",el:"Greek",gu:"Gujarati",ht:"Haitian Creole",ha:"Hausa",haw:"Hawaiian",iw:"Hebrew",hi:"Hindi",hmn:"Hmong",hu:"Hungarian",is:"Icelandic",ig:"Igbo",id:"Indonesian",ga:"Irish",it:"Italian",ja:"Japanese",jw:"Javanese",kn:"Kannada",kk:"Kazakh",km:"Khmer",ko:"Korean",ku:"Kurdish",ky:"Kyrgyz",lo:"Lao",la:"Latin",lv:"Latvian",lt:"Lithuanian",lb:"Luxembourgish",mk:"Macedonian",mg:"Malagasy",ms:"Malay",ml:"Malayalam",mt:"Maltese",mi:"Maori",mr:"Marathi",mn:"Mongolian",my:"Myanmar (Burmese)",ne:"Nepali",no:"Norwegian",ny:"Nyanja (Chichewa)",ps:"Pashto",fa:"Persian",pl:"Polish",pt:"Portuguese",pa:"Punjabi",ro:"Romanian",ru:"Russian",sm:"Samoan",gd:"Scots Gaelic",sr:"Serbian",st:"Sesotho",sn:"Shona",sd:"Sindhi",si:"Sinhala",sk:"Slovak",sl:"Slovenian",so:"Somali",es:"Spanish",su:"Sundanese",sw:"Swahili",sv:"Swedish",tl:"Tagalog (Filipino)",tg:"Tajik",ta:"Tamil",te:"Telugu",th:"Thai",tr:"Turkish",uk:"Ukrainian",ur:"Urdu",uz:"Uzbek",vi:"Vietnamese",cy:"Welsh",xh:"Xhosa",yi:"Yiddish",yo:"Yoruba",zu:"Zulu"};let he=null,De="dinamica",re=null,Me=null,Ve=null,Qe=null,I=null,E=null,X=null,se=0,dt=null,le=[],ut=!1;const Co=.05,pt=240,be=pt/90,Xe="wave_visualizer_processed",m={dynamicStyleEl:null,dynamicCssLast:"",settingsLoaded:!1,bookmarkClickHandlerInitialized:!1,bookmarksPanelOpen:!1,continueWatching:{enabled:!1,map:null,flushT:null,boundVideo:null,boundVideoId:null,lastSaveAt:0,lastSavedTime:-1,lastKnownVideoId:null,navHandlerInitialized:!1,panelOpen:!1,clickHandlerInitialized:!1,pagehideHandlerInitialized:!1,handlers:null},shortsChannelName:{enabled:!1,observer:null,io:null,scanT:null,cache:new Map,inflight:new Map,fetchChain:Promise.resolve()},dislikesCache:{videoId:null,dislikes:null,ts:0},downloadClickHandlerInitialized:!1,transcriptClickHandlerInitialized:!1,transcriptPanelOpen:!1,shortsObserver:null,statsObserver:null,statsIntervalId:null,lockupCachedStatsObserver:null,lockupCachedStatsObserveTarget:null,lockupCachedStatsIntervalId:null,updateShortsViewsButton:function(){},updateShortsRatingButton:function(){}};function So(e=""){if(!m.dynamicStyleEl){const t=document.createElement("style");t.id="yt-tools-mdcm-dynamic-style",document.head.appendChild(t),m.dynamicStyleEl=t}m.dynamicCssLast!==e&&(m.dynamicCssLast=e,m.dynamicStyleEl.textContent=e)}const Ze=(()=>{let e=null;return()=>{m.settingsLoaded&&(clearTimeout(e),e=setTimeout(()=>{try{Lt()}catch(t){console.error("applySettings error:",t)}},120))}})();function ye(){const e=i("wave-visualizer-canvas");e&&(e.style.opacity="0",X&&(X.style.opacity="0"))}function He(){const e=i("wave-visualizer-canvas");re&&re.state==="suspended"&&re.resume(),e&&(e.style.opacity="1",X&&(X.style.opacity="1"))}function j(e="info",t="",o=""){const n={success:"Success",error:"Error",info:"Information",warning:"Warning"};iziToast[e]({title:o||n[e]||"Notification",message:t,position:"bottomLeft"})}const ft="YT_DOWNLOAD_HISTORY",To=12,et="YT_DOWNLOAD_TOUR_SEEN";function Ot(){try{const e=GM_getValue(ft,[]);if(Array.isArray(e))return e;if(typeof e=="string"){const t=JSON.parse(e||"[]");return Array.isArray(t)?t:[]}}catch{}return[]}function Vt(e){if(!e?.downloadUrl)return;const t=[e,...Ot().filter(o=>o.downloadUrl!==e.downloadUrl)].slice(0,To);GM_setValue(ft,t);try{tt()}catch{}}function Mo(){GM_setValue(ft,[]);try{tt()}catch{}}function Lo(e){try{return new Date(e).toLocaleString()}catch{return""}}function tt(){const e=document.getElementById("yt-download-history-panel");if(!e)return;const t=Ot();if(!t.length){e.innerHTML=`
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
        ${t.map((o,n)=>{const a=o.thumbnail?`<img class="yt-dl-history-thumb" src="${String(o.thumbnail).replace(/"/g,"&quot;")}" alt="" loading="lazy" />`:'<div class="yt-dl-history-thumb yt-dl-history-thumb--empty"></div>',l=String(o.title||"Untitled").replace(/</g,"&lt;"),s=[o.format,Lo(o.at)].filter(Boolean).join(" \xB7 ");return`
              <div class="yt-dl-history-item" data-index="${n}">
                ${a}
                <div class="yt-dl-history-meta">
                  <div class="yt-dl-history-title" title="${l}">${l}</div>
                  <div class="yt-dl-history-sub">${s.replace(/</g,"&lt;")}</div>
                </div>
                <button type="button" class="yt-dl-history-open" data-url="${String(o.downloadUrl||"").replace(/"/g,"&quot;")}" title="Open last link">
                  <i class="fa-solid fa-download"></i>
                </button>
              </div>
            `}).join("")}
      </div>
    `}function Eo(e){const t=document.getElementById("yt-download-history-panel");t&&(tt(),e===!0?t.style.display="block":e===!1?t.style.display="none":t.style.display=t.style.display==="none"?"block":"none")}function ot(){const e=document.getElementById("yt-dl-tour");if(e){try{typeof e.__cleanup=="function"&&e.__cleanup()}catch{}e.remove()}}function Ht(){ot();const e=[{selector:".containerButtons .btn1",title:"Download video",text:"Open the MP4 quality menu for the current video."},{selector:".containerButtons .btn2",title:"Download audio",text:"Open the audio format menu (MP3, M4A, FLAC, and more)."},{prepare:()=>{try{document.querySelector(".containerButtons .btn1")?.click()}catch{}},selector:".formulariodescarga:not(.ocultarframe) .selectcalidades",fallback:".formulariodescarga .selectcalidades",title:"Pick a quality",text:"Choose the quality or audio format, then the download card appears."},{prepare:()=>{const f=document.querySelector(".formulariodescarga .selectcalidades"),x=f?.querySelector('option[value="720"]')||f?.querySelector("option[value]");f&&x&&(f.value=x.value,f.dispatchEvent(new Event("change",{bubbles:!0})))},selector:"#descargando:not(.ocultarframe) .download-btn, #descargando.video .download-btn",fallback:"#descargando .download-btn",title:"Start the download",text:"Press Download and wait for the progress bar. Allow pop-ups so the file can open."},{selector:"#yt-dl-history-toggle",title:"Download history",text:"Reopen the last file link and see covers and titles from recent downloads."}];let t=0;const o=document.createElement("div");o.id="yt-dl-tour",o.innerHTML=`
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
    `,document.body.appendChild(o);const n=o.querySelector(".yt-dl-tour-highlight"),a=o.querySelector(".yt-dl-tour-title"),l=o.querySelector(".yt-dl-tour-text"),s=o.querySelector(".yt-dl-tour-step"),d=o.querySelector(".yt-dl-tour-next"),u=f=>Array.from(document.querySelectorAll(f)).find(P=>{const N=P.getBoundingClientRect(),O=window.getComputedStyle(P);return N.width>2&&N.height>2&&O.display!=="none"&&O.visibility!=="hidden"&&O.opacity!=="0"})||null,v=f=>{if(!f){n.style.display="none";return}const x=f.getBoundingClientRect();n.style.display="block",n.style.top=`${Math.max(0,x.top-8)}px`,n.style.left=`${Math.max(0,x.left-8)}px`,n.style.width=`${Math.max(36,x.width+16)}px`,n.style.height=`${Math.max(36,x.height+16)}px`},h=()=>{const f=e[t];try{typeof f.prepare=="function"&&f.prepare()}catch{}s.textContent=`Step ${t+1} of ${e.length}`,a.textContent=f.title,l.textContent=f.text,d.textContent=t===e.length-1?"Done":"Next";const x=()=>u(f.selector)||(f.fallback?u(f.fallback):null)||document.querySelector(f.selector)||(f.fallback?document.querySelector(f.fallback):null);let P=x();if(v(P),!!P){try{P.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"})}catch{}requestAnimationFrame(()=>{P=x(),v(P),setTimeout(()=>v(x()),180)})}};o.querySelector(".yt-dl-tour-skip").addEventListener("click",()=>{GM_setValue(et,!0),ot()}),o.querySelector(".yt-dl-tour-backdrop").addEventListener("click",()=>{GM_setValue(et,!0),ot()}),d.addEventListener("click",()=>{if(t>=e.length-1){GM_setValue(et,!0),ot();return}t+=1,h()});const w=()=>v(u(e[t].selector)||(e[t].fallback?u(e[t].fallback):null)||document.querySelector(e[t].selector));h(),window.addEventListener("resize",w),window.addEventListener("scroll",w,!0),o.__cleanup=()=>{window.removeEventListener("resize",w),window.removeEventListener("scroll",w,!0)}}function _o(){GM_getValue(et,!1)||setTimeout(()=>{!document.querySelector(".btn1")||!document.querySelector(".btn2")||Ht()},1200)}async function Po(e,t){const o=window.location.href;if(t.dataset.downloading==="true")return;try{t.__ytDownloadPoll&&(clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null)}catch{}const n=t.querySelector(".download-btn"),a=t.querySelector(".retry-btn"),l=t.querySelector(".progress-retry-btn"),s=t.querySelector(".download-again-btn"),d=t.querySelector(".progress-container"),u=t.querySelector(".progress-fill"),v=t.querySelector(".progress-text"),h=t.querySelector(".download-text"),w=t.querySelector(".download-quality");t.dataset.downloading="true",t.dataset.urlOpened="false",t.dataset.lastDownloadUrl="",t.__ytDownloadMeta={title:document.title.replace(/ - YouTube$/i,"").trim()||"YouTube video",thumbnail:"",format:String(e),videoUrl:o,videoId:je()||""},n.style.display="none",a.style.display="none",l.style.display="block",l.title="Retry",s&&(s.style.display="none"),d.style.display="flex",u.style.width="0%",v.textContent="0%",t.classList.remove("completed");const f=(C,k)=>{const D=k||String(e);h&&(h.textContent=C),w&&(w.textContent=D)};f("Preparing download...",String(e));const x=C=>{const k={Accept:"application/json, text/plain, */*"};try{const D=new URL(String(C)).hostname;/(^|\.)(savenow\.to|lbserver\.xyz)$/i.test(D)&&(k.Referer="https://en.loader.to/",k.Origin="https://en.loader.to",k["X-Yt-Referer"]="https://en.loader.to/",k["X-Yt-Origin"]="https://en.loader.to")}catch{}return k},P=(C,k=2e4)=>{const D=typeof GM_xmlhttpRequest=="function"?GM_xmlhttpRequest:typeof globalThis.GM_xmlhttpRequest=="function"?globalThis.GM_xmlhttpRequest.bind(globalThis):typeof GM<"u"&&typeof GM.xmlHttpRequest=="function"?GM.xmlHttpRequest.bind(GM):typeof globalThis.GM?.xmlHttpRequest=="function"?globalThis.GM.xmlHttpRequest.bind(globalThis.GM):null;if(D)return new Promise((b,g)=>{let A=!1;const _=(z,F)=>{A||(A=!0,z(F))};D({method:"GET",url:String(C),timeout:k,anonymous:!0,headers:x(C),onload:z=>{const F=Number(z.status)||0;if(F<200||F>=300){_(g,new Error(`HTTP ${F}`));return}try{const G=z.responseText??"";_(b,G?JSON.parse(G):{})}catch(G){_(g,G instanceof Error?G:new Error(String(G)))}},onerror:()=>_(g,new Error("Network error")),ontimeout:()=>_(g,new Error("Request timeout")),onabort:()=>_(g,new Error("Request aborted"))})});const Y=new AbortController,ee=setTimeout(()=>Y.abort(),k);return fetch(C,{signal:Y.signal}).then(async b=>{if(!b.ok)throw new Error(`HTTP ${b.status}`);return b.json()}).finally(()=>clearTimeout(ee))},N=()=>{a.style.display="block",d.style.display="none",l.style.display="none",s&&(s.style.display="none"),t.dataset.downloading="false",t.dataset.urlOpened="false",t.dataset.lastDownloadUrl="",f("Download failed. Retry?",String(e))},O=C=>{const k=t.__ytDownloadMeta||{},D=C?.info||{};return k.title=C?.title||D.title||k.title,k.thumbnail=C?.thumbnail_url||D.image||D.thumbnail||k.thumbnail||"",k.format=C?.full_format||C?.format||k.format||String(e),t.__ytDownloadMeta=k,k},ne=C=>{if(!C){N();return}if(t.dataset.lastDownloadUrl=String(C),t.dataset.urlOpened==="true")return;t.dataset.urlOpened="true",t.classList.add("completed"),t.classList.remove("video","audio");const k=t.__ytDownloadMeta||{};f("Download Complete!",k.format||String(e)),u.style.width="100%",v.textContent="100%",l.style.display="block",l.title="Retry conversion",s&&(s.style.display="flex",s.title="Open last download link"),t.dataset.downloading="false",Vt({title:k.title||"YouTube download",thumbnail:k.thumbnail||"",format:k.format||String(e),downloadUrl:String(C),videoUrl:k.videoUrl||o,videoId:k.videoId||je()||"",at:Date.now()});try{window.open(C)}catch(D){console.warn("Could not open download URL:",D)}},q=C=>{f("Converting...",String(e)),t.__ytDownloadPoll=setInterval(async()=>{try{const k=await P(C,15e3),D=Math.min((Number(k.progress)||0)/10,100);u.style.width=`${D}%`,v.textContent=`${Math.round(D)}%`;const Y=O(k);f(D>=100?"Finishing...":"Converting...",Y.format||String(e)),Number(k.progress)>=1e3&&k.download_url&&(clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null,ne(k.download_url))}catch(k){console.error("Error in progress:",k),clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null,N()}},3e3)},ge=async C=>{f("Preparing download...",String(e));const k=new URL("/api/v2/download",C);k.searchParams.set("format",String(e)),k.searchParams.set("url",o),k.searchParams.set("apikey",$t),k.searchParams.set("allow_extended_duration","1");const D=await P(k.toString(),25e3),Y=D?.progress_url||(D?.id?new URL(`/api/progress?id=${encodeURIComponent(D.id)}`,C).toString():"");if(!D?.success||!Y)throw new Error(D?.message||D?.error_code||"SaveNow provider did not return success/progress_url");return O(D),{...D,progress_url:Y}},fe=async()=>{const C=je();if(!C)throw new Error("Missing videoId");const k=new URL(wo);k.searchParams.set("id",C),k.searchParams.set("format",String(e)),f("Preparing download...",String(e));const D=await P(k.toString(),25e3);if(!D?.success||!D?.progressId)throw new Error("Dubs provider did not return success/progressId");const Y=new URL(xo);Y.searchParams.set("id",D.progressId),t.__ytDownloadPoll=setInterval(async()=>{try{const ee=await P(Y.toString(),2e4),b=Number(ee?.progress)||0,g=Math.min(b/10,100);u.style.width=`${g}%`,v.textContent=`${Math.round(g)}%`,f(g>=100?"Finishing...":"Converting...",String(e)),ee?.finished&&ee?.downloadUrl&&(clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null,ne(ee.downloadUrl))}catch(ee){console.error("\u274C Error polling dubs status:",ee),clearInterval(t.__ytDownloadPoll),t.__ytDownloadPoll=null,N()}},3e3)};try{let C=null,k=null;for(const D of Bt)try{C=await ge(D);break}catch(Y){k=Y}if(C?.success&&C?.progress_url){q(C.progress_url);return}console.warn("SaveNow providers failed, falling back to dubs.io",k),await fe()}catch(C){N(),console.error("\u274C Error starting download:",C)}}const Do=1e3,ve={USAGE:"YT_TOTAL_USAGE",VIDEO:"YT_VIDEO_TIME",SHORTS:"YT_SHORTS_TIME"};let Re=GM_getValue(ve.USAGE,0),qe=GM_getValue(ve.VIDEO,0),Ue=GM_getValue(ve.SHORTS,0),Rt=Date.now(),Ae=null,mt=null;GM_setValue(ve.USAGE,Re),GM_setValue(ve.VIDEO,qe),GM_setValue(ve.SHORTS,Ue);function Te(e,t){const o=[{value:1,symbol:""},{value:1e3,symbol:" K"},{value:1e6,symbol:" M"}],n=/\.0+$|(\.[0-9]*[1-9])0+$/,a=o.slice().reverse().find(l=>e>=l.value);return a?(e/a.value).toFixed(t).replace(n,"$1")+a.symbol:"0"}function je(){return new URLSearchParams(window.location.search).get("v")}const Z={BOOKMARKS:"ytBookmarksMDCM",CONTINUE_WATCHING:"ytContinueWatchingMDCM",SHORTS_CHANNEL_CACHE:"ytShortsChannelCacheMDCM",LIKES_DISLIKES_CACHE:"ytLikesDislikesCacheMDCM",VERSION_CHECK_LAST:"ytVersionCheckLastMDCM"},Ao="https://update.greasyfork.org/scripts/460680/Youtube%20Tools%20All%20in%20one%20local%20download%20mp3%20mp4%20HIGT%20QUALITY%20return%20dislikes%20and%20more.meta.js",Io=1440*60*1e3,No=576*60*60*1e3,zo=10080*60*1e3,qt=500;function $o(e){try{const o=Ie(Z.SHORTS_CHANNEL_CACHE,{})?.[e];return!o||typeof o.channelName!="string"||Date.now()-(Number(o.ts)||0)>No?null:o.channelName}catch{return null}}function Ut(e,t){if(!(!e||typeof t!="string"))try{const o=Ie(Z.SHORTS_CHANNEL_CACHE,{});o[e]={channelName:t,ts:Date.now()};const n=Object.entries(o).sort((l,s)=>(Number(s[1]?.ts)||0)-(Number(l[1]?.ts)||0)),a=Object.fromEntries(n.slice(0,qt));Ee(Z.SHORTS_CHANNEL_CACHE,a)}catch{}}function Le(e){try{const o=Ie(Z.LIKES_DISLIKES_CACHE,{})?.[e];if(!o||Date.now()-(Number(o.ts)||0)>zo)return null;const a=Number(o.dislikes),l=Number(o.likes),s=Number(o.viewCount),d=Number(o.rating);return{likes:Number.isFinite(l)?l:null,dislikes:Number.isFinite(a)?a:null,viewCount:Number.isFinite(s)?s:null,rating:Number.isFinite(d)&&d>=0&&d<=5?d:null}}catch{return null}}function ht(e,t,o,n,a){if(e)try{const l=Ie(Z.LIKES_DISLIKES_CACHE,{});l[e]={likes:t??null,dislikes:o??null,viewCount:n??null,rating:a??null,ts:Date.now()};const s=Object.entries(l).sort((u,v)=>(Number(v[1]?.ts)||0)-(Number(u[1]?.ts)||0)),d=Object.fromEntries(s.slice(0,Math.min(qt,300)));Ee(Z.LIKES_DISLIKES_CACHE,d)}catch{}}function K(){try{return location.pathname.startsWith("/shorts/")?location.pathname.split("/").filter(Boolean)[1]||null:location.href.includes("youtube.com/watch")?je():null}catch{return null}}function Ie(e,t){try{const o=GM_getValue(e,"");return o?JSON.parse(o):t}catch{return t}}function Ee(e,t){try{GM_setValue(e,JSON.stringify(t))}catch(o){console.error("writeJsonGM error:",o)}}function Bo(e,t){if(!e||!t)return!1;const o=s=>String(s).trim().split(".").map(d=>parseInt(d,10)||0),n=o(e),a=o(t),l=Math.max(n.length,a.length);for(let s=0;s<l;s++){const d=n[s]||0,u=a[s]||0;if(d>u)return!0;if(d<u)return!1}return!1}async function Oo(){try{const e=GM_getValue(Z.VERSION_CHECK_LAST,0);if(Date.now()-e<Io)return;GM_setValue(Z.VERSION_CHECK_LAST,Date.now());const t=await fetch(Ao,{cache:"no-store"});if(!t.ok)return;const n=(await t.text()).match(/@version\s+([\d.]+)/);if(!n)return;const a=n[1].trim(),l=typeof GM_info<"u"&&GM_info.script&&GM_info.script.version?String(GM_info.script.version).trim():"";if(!l||!Bo(a,l))return;const s="https://update.greasyfork.org/scripts/460680/Youtube%20Tools%20All%20in%20one%20local%20download%20mp3%20mp4%20HIGT%20QUALITY%20return%20dislikes%20and%20more.user.js";iziToast.info({title:"Nueva versi\xF3n disponible",message:"YouTube Tools v"+a+" est\xE1 disponible. Haz clic para actualizar.",position:"bottomLeft",timeout:12e3,progressBar:!0,closeOnClick:!0,onclick:function(){window.open(s,"_blank")}})}catch{}}function Ne(e){const t=Math.max(0,Math.floor(Number(e)||0)),o=Math.floor(t/3600),n=Math.floor(t%3600/60),a=t%60;return o>0?`${o}:${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`:`${n}:${String(a).padStart(2,"0")}`}function nt(){return document.querySelector("#movie_player video.video-stream.html5-main-video")||document.querySelector("ytd-player video.video-stream.html5-main-video")||document.querySelector("video.video-stream.html5-main-video")||document.querySelector("video")}function Vo(){try{const e=p("ytd-watch-metadata h1 yt-formatted-string")?.textContent?.trim()||p("h1.ytd-watch-metadata yt-formatted-string")?.textContent?.trim()||"",t=p("#owner ytd-channel-name a, ytd-video-owner-renderer ytd-channel-name a, #text-container.ytd-channel-name a")?.textContent?.trim()||p('#owner a[href^="/@"], #owner a[href^="/channel/"]')?.textContent?.trim()||"",o=(e||document.title||"").replace(/\s*-\s*YouTube\s*$/i,"").trim(),n=(t||"").trim(),s=((typeof unsafeWindow<"u"&&unsafeWindow?unsafeWindow:window)?.ytInitialPlayerResponse||window.ytInitialPlayerResponse)?.videoDetails||null,d=(o||s?.title||document.title||"").replace(/\s*-\s*YouTube\s*$/i,"").trim(),u=(n||s?.author||"").trim(),v=s?.thumbnail?.thumbnails,h=Array.isArray(v)&&v[v.length-1]?.url||"";return{title:d,author:u,thumb:h}}catch{return{title:"",author:"",thumb:""}}}function Fe(){const e=m.continueWatching;return e.map||(e.map=Ie(Z.CONTINUE_WATCHING,{})),(typeof e.map!="object"||!e.map)&&(e.map={}),e.map}function gt(e,t=200){try{const o=Object.entries(e||{}).filter(([,l])=>l&&typeof l=="object");o.sort((l,s)=>(Number(s[1].updatedAt)||0)-(Number(l[1].updatedAt)||0));const n=o.slice(0,t),a={};for(const[l,s]of n)a[l]=s;return a}catch{return e||{}}}function jt(){const e=m.continueWatching;clearTimeout(e.flushT),e.flushT=setTimeout(()=>{try{if(!e.map)return;e.map=gt(e.map,200),Ee(Z.CONTINUE_WATCHING,e.map)}catch{}},800)}function at(e){if(!e)return;const t=m.continueWatching,o=Fe();o&&Object.prototype.hasOwnProperty.call(o,e)&&(delete o[e],t.map=o,jt())}function bt(e,t,o){if(!e)return;const n=m.continueWatching,a=Fe(),l=Math.max(0,Math.floor(Number(t)||0)),s=Math.max(0,Math.floor(Number(o)||0)),d=a[e]&&typeof a[e]=="object"?a[e]:{},u=Vo();a[e]={t:l,d:s,updatedAt:Date.now(),title:u.title||d.title||"",author:u.author||d.author||"",thumb:u.thumb||d.thumb||""},n.map=a,jt()}function Ho(e){if(!e)return null;const o=Fe()?.[e],n=Number(o?.t);return Number.isFinite(n)?n:null}function ie(){if(!!!m.continueWatching.enabled||!Pe())return;const o=K();if(!o)return;const n=nt(),a=Ho(o),l=Number(n?.duration),s=Number.isFinite(l)&&l>0;if(!(!a||a<5)&&s&&a>=l-5){at(o);return}}function ze(){const e=m.continueWatching,t=i("yt-cw-history-toggle"),o=i("yt-continue-watching-panel");if(!t||!o)return;let n=!0;try{n=JSON.parse(GM_getValue("ytSettingsMDCM","{}")||"{}").btnContinueWatching!==!1}catch{}if(!(!!e.enabled&&n)||!Pe()){t.style.display="none",o.style.display="none";return}t.style.display="inline-flex",o.style.display=e.panelOpen?"block":"none"}function Ro(e){const t=String(e||"");return typeof CSS<"u"&&CSS.escape?CSS.escape(t):t.replace(/["\\]/g,"\\$&")}function yt(e){try{const t=m.continueWatching;if(!t.enabled||!t.panelOpen||!Pe())return!1;const o=i("yt-continue-watching-panel");if(!o)return!1;const n=Ro(e),a=o.querySelector(`.yt-cw-item[data-video-id="${n}"]`);if(!a)return!1;const l=Fe()?.[e],s=Number(l?.t);if(!Number.isFinite(s))return!1;const d=a.querySelector(".yt-cw-meta");if(!d)return!1;const u=String(l?.author||"").trim();return d.textContent=`${Ne(s)}${u?` \u2022 ${u}`:""}`,!0}catch{return!1}}function Fn(e,t){const o=Number(t),n=`/watch?v=${encodeURIComponent(e)}${Number.isFinite(o)?`&t=${Math.max(0,Math.floor(o))}s`:""}`;try{const a=document.createElement("a");a.href=n,a.target="_self",a.rel="noopener",a.style.display="none",document.body.appendChild(a),a.click(),a.remove();return}catch{}location.href=n}function ke(){const e=i("yt-continue-watching-panel");if(!e)return;const t=m.continueWatching;if(!t.enabled||!t.panelOpen||!Pe()){e.style.display="none";return}const o=gt(Fe(),200);t.map=o;const n=K(),a=Object.entries(o).map(([u,v])=>({videoId:u,...v})).filter(u=>u.videoId&&Number.isFinite(Number(u.t))&&Number(u.t)>=5).sort((u,v)=>(Number(v.updatedAt)||0)-(Number(u.updatedAt)||0)).slice(0,25);e.replaceChildren();const l=document.createElement("div");l.className="yt-cw-header";const s=document.createElement("div");s.className="yt-cw-header-title",s.textContent="Continue watching";const d=document.createElement("button");if(d.type="button",d.className="yt-cw-clear",d.textContent="Clear",d.dataset.cwAction="clearAll",l.appendChild(s),l.appendChild(d),e.appendChild(l),!a.length){const u=document.createElement("div");u.className="yt-cw-empty",u.textContent="No history yet. Watch a bit, then reopen any video.",e.appendChild(u);return}for(const u of a){const v=document.createElement("div");v.className="yt-cw-item",v.dataset.videoId=u.videoId;const h=document.createElement("div");h.className="yt-cw-thumb-wrap";const w=document.createElement("img");w.className="yt-cw-thumb",w.loading="lazy",w.decoding="async",w.alt="";const f=(u.thumb||"").trim()||`https://i.ytimg.com/vi/${encodeURIComponent(u.videoId)}/hqdefault.jpg`;w.src=f,h.appendChild(w);const x=document.createElement("div");x.className="yt-cw-info";const P=document.createElement("div");P.className="yt-cw-title";const N=(u.title||"").trim();P.textContent=N||u.videoId;const O=document.createElement("div");O.className="yt-cw-meta";const ne=(u.author||"").trim();O.textContent=`${Ne(u.t)}${ne?` \u2022 ${ne}`:""}`,x.appendChild(P),x.appendChild(O);const q=document.createElement("div");q.className="yt-cw-actions";const ge=Math.max(0,Math.floor(Number(u.t)||0));let fe=null;if(n&&n===u.videoId){const k=document.createElement("button");k.type="button",k.className="yt-cw-go",k.textContent="Resume",k.dataset.cwAction="seek",k.dataset.t=String(ge),fe=k}else{const k=document.createElement("a");k.className="yt-simple-endpoint yt-cw-go",k.textContent="Resume",k.href=`/watch?v=${encodeURIComponent(u.videoId)}&t=${ge}s`,k.target="_self",k.rel="noopener",fe=k}const C=document.createElement("button");C.type="button",C.className="yt-cw-del",C.textContent="\u2715",C.title="Delete",C.dataset.cwAction="del",C.dataset.videoId=u.videoId,q.appendChild(fe),q.appendChild(C),v.appendChild(h),v.appendChild(x),v.appendChild(q),e.appendChild(v)}}function qo(e){const t=m.continueWatching;if(t.enabled=!!e,!t.navHandlerInitialized){t.navHandlerInitialized=!0;const s=()=>{try{const d=K();t.lastKnownVideoId!==d?(t.lastKnownVideoId=d,t.lastSaveAt=0,t.lastSavedTime=-1,t.boundVideoId=d,ie(),ze(),t.panelOpen&&ke()):(ie(),ze(),t.panelOpen&&ke())}catch{}};window.addEventListener("yt-navigate-finish",s,!0),window.addEventListener("popstate",s,!0),window.addEventListener("hashchange",s,!0)}t.clickHandlerInitialized||(t.clickHandlerInitialized=!0,document.addEventListener("click",s=>{const d=s.target;if(!(d instanceof Element))return;const u=d.closest("#yt-cw-history-toggle"),v=d.closest("[data-cw-action]");if(u){s.preventDefault(),s.stopPropagation(),t.panelOpen=!t.panelOpen,ze(),t.panelOpen&&ke();return}if(v){const h=v.getAttribute("data-cw-action");if(!h)return;if(s.preventDefault(),s.stopPropagation(),h==="clearAll"){t.map={},Ee(Z.CONTINUE_WATCHING,{}),ke(),ie();try{j("success","History cleared")}catch{}return}if(h==="del"){const w=v.getAttribute("data-video-id")||"";w&&at(w),ke(),ie();return}if(h==="seek"){const w=Number(v.getAttribute("data-t")),f=nt();if(!f||!Number.isFinite(w))return;f.currentTime=Math.max(0,w),f.play?.().catch(()=>{});try{j("success",`Resume: ${Ne(w)}`)}catch{}ie();return}}},!0)),t.pagehideHandlerInitialized||(t.pagehideHandlerInitialized=!0,window.addEventListener("pagehide",()=>{try{if(!t.enabled||!Pe())return;const s=K(),d=nt();if(!s||!d)return;const u=Number(d.currentTime),v=Number(d.duration);Number.isFinite(u)&&u>=5&&bt(s,u,v),t.flushT&&(clearTimeout(t.flushT),t.flushT=null),t.map&&Ee(Z.CONTINUE_WATCHING,gt(t.map,200))}catch{}},{capture:!0}));const o=i("yt-cw-history-toggle"),n=i("yt-continue-watching-panel");if(o&&!t.enabled&&(o.style.display="none"),n&&!t.enabled&&(n.style.display="none"),!t.enabled||!Pe()){try{t.boundVideo&&t.handlers&&(t.boundVideo.removeEventListener("timeupdate",t.handlers.timeupdate),t.boundVideo.removeEventListener("pause",t.handlers.pause),t.boundVideo.removeEventListener("ended",t.handlers.ended),t.boundVideo.removeEventListener("loadedmetadata",t.handlers.loadedmetadata),t.boundVideo.removeEventListener("seeked",t.handlers.seeked))}catch{}t.boundVideo=null,t.boundVideoId=null,t.handlers=null,ie(),ze();return}const a=nt(),l=K();if(!a||!l){ie(),ze();return}if(t.boundVideoId!==l&&(t.boundVideoId=l,t.lastSaveAt=0,t.lastSavedTime=-1),t.boundVideo&&t.boundVideo!==a&&t.handlers){try{t.boundVideo.removeEventListener("timeupdate",t.handlers.timeupdate),t.boundVideo.removeEventListener("pause",t.handlers.pause),t.boundVideo.removeEventListener("ended",t.handlers.ended),t.boundVideo.removeEventListener("loadedmetadata",t.handlers.loadedmetadata),t.boundVideo.removeEventListener("seeked",t.handlers.seeked)}catch{}t.boundVideo=null,t.boundVideoId=null,t.handlers=null}t.boundVideo=a,t.boundVideoId=l,t.handlers||(t.handlers={timeupdate:()=>{try{if(!t.enabled)return;const s=K();if(!s)return;const d=Date.now();if(d-t.lastSaveAt<5e3||a.paused)return;const u=Number(a.currentTime),v=Number(a.duration);if(!Number.isFinite(u)||Math.abs(u-t.lastSavedTime)<2||(t.lastSaveAt=d,t.lastSavedTime=u,u<5))return;bt(s,u,v),ie(),t.panelOpen&&(yt(s)||ke())}catch{}},pause:()=>{try{if(!t.enabled)return;const s=K();if(!s)return;const d=Number(a.currentTime),u=Number(a.duration);if(!Number.isFinite(d))return;d<5?at(s):bt(s,d,u),ie(),t.panelOpen&&(yt(s)||ke())}catch{}},ended:()=>{try{const s=K();s&&at(s),ie(),t.panelOpen&&ke()}catch{}},loadedmetadata:()=>{ie(),t.panelOpen&&ke()},seeked:()=>{ie();const s=K();t.panelOpen&&s&&yt(s)}},a.addEventListener("timeupdate",t.handlers.timeupdate,{passive:!0}),a.addEventListener("pause",t.handlers.pause,{passive:!0}),a.addEventListener("ended",t.handlers.ended,{passive:!0}),a.addEventListener("loadedmetadata",t.handlers.loadedmetadata,{passive:!0}),a.addEventListener("seeked",t.handlers.seeked,{passive:!0})),ie(),ze()}function Uo(e){if(m.shortsChannelName.enabled=!!e,document.documentElement.dataset.mdcmShortsChannelName=e?"1":"0",!e){try{m.shortsChannelName.observer?.disconnect?.()}catch{}try{m.shortsChannelName.io?.disconnect?.()}catch{}m.shortsChannelName.observer=null,m.shortsChannelName.io=null,clearTimeout(m.shortsChannelName.scanT),m.shortsChannelName.scanT=null;return}const t=m.shortsChannelName,o=h=>(h.querySelector('a[href^="/shorts/"]')?.getAttribute("href")||"").match(/\/shorts\/([^/?]+)/)?.[1]||null,n=h=>h.querySelector(".ShortsLockupViewModelHostOutsideMetadataSubhead, .shortsLockupViewModelHostOutsideMetadataSubhead, .ShortsLockupViewModelHostMetadataSubhead, .shortsLockupViewModelHostMetadataSubhead"),a=h=>{const w=h?.parentElement;if(!w)return null;let f=w.querySelector(".yt-tools-shorts-channel-name");return f||(f=document.createElement("div"),f.className="yt-tools-shorts-channel-name",f.textContent="",w.insertBefore(f,h)),f},l=h=>{const w=h.querySelector('a[href^="/@"], a[href^="/channel/"]');return(w?.textContent||w?.getAttribute("title")||"").trim()||null},s=h=>(t.fetchChain=t.fetchChain.then(async()=>{if(t.cache.has(h))return t.cache.get(h);let w=null;try{w=await fetch(`/watch?v=${h}`,{method:"GET",credentials:"same-origin",cache:"force-cache"})}catch{return""}if(!w?.ok)return"";const f=await w.text(),x=f.indexOf('itemprop="author"');if(x<0)return"";const P=f.lastIndexOf("<span",x),N=f.indexOf("</span>",x);if(P<0||N<0)return"";const O=f.slice(P,N+7);return(new DOMParser().parseFromString(O,"text/html").querySelector('link[itemprop="name"]')?.getAttribute("content")||"").trim()}),t.fetchChain),d=(h,w)=>{const f=t.cache.get(h);if(f)return Promise.resolve(f);const x=$o(h);if(x)return t.cache.set(h,x),Promise.resolve(x);const P=l(w);if(P)return t.cache.set(h,P),Ut(h,P),Promise.resolve(P);const N=t.inflight.get(h);if(N)return N;const O=s(h).then(ne=>{const q=(ne||"").trim();return q&&(t.cache.set(h,q),Ut(h,q)),q}).finally(()=>{t.inflight.delete(h)});return t.inflight.set(h,O),O},u=h=>{if(!(h instanceof Element)||h.dataset.ytToolsShortsChannelProcessed==="1")return;const w=n(h);if(!w)return;const f=o(h);if(!f)return;h.dataset.ytToolsShortsChannelProcessed="1",h.dataset.ytToolsShortsVideoId=f;const x=a(w);x&&(x.textContent="",t.io?.observe(h))};t.io||(t.io=new IntersectionObserver(h=>{for(const w of h){if(!w.isIntersecting)continue;const f=w.target,x=f?.dataset?.ytToolsShortsVideoId,N=n(f)?.parentElement?.querySelector?.(".yt-tools-shorts-channel-name");if(!x||!N){t.io.unobserve(f);continue}d(x,f).then(O=>{O&&(N.textContent=O)}).finally(()=>{t.io.unobserve(f)})}},{threshold:.15}));const v=()=>{clearTimeout(t.scanT),t.scanT=setTimeout(()=>{document.querySelectorAll("ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2").forEach(u)},120)};t.observer||(t.observer=new MutationObserver(v),t.observer.observe(document.body,{childList:!0,subtree:!0})),v()}function jo(e){const t=e.querySelector('a[href*="watch?v="]');if(t){const n=(t.getAttribute("href")||"").match(/[?&]v=([^&]+)/);if(n)return n[1]}const o=e.querySelector('[class*="content-id-"]');if(o){const n=o.className.match(/content-id-([A-Za-z0-9_-]+)/);if(n)return n[1]}return null}function Ge(e,t){const o=document.createElement("div");o.innerHTML=e.trim();const n=o.firstElementChild;return n?(n.setAttribute("width",String(t||14)),n.setAttribute("height",String(t||14)),n.style.display="inline-block",n.style.verticalAlign="middle",n.style.marginRight="2px",n):null}const Fo='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-star"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245" /></svg>',Ft='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-thumb-up"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" /></svg>',Gt='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-thumb-down"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 13v-8a1 1 0 0 0 -1 -1h-2a1 1 0 0 0 -1 1v7a1 1 0 0 0 1 1h3a4 4 0 0 1 4 4v1a2 2 0 0 0 4 0v-5h3a2 2 0 0 0 2 -2l-1 -5a2 3 0 0 0 -2 -2h-7a3 3 0 0 0 -3 3" /></svg>';function $e(){window.location.href.includes("youtube.com")&&document.querySelectorAll("yt-lockup-view-model").forEach(e=>{if(e.hasAttribute("data-yt-tools-lockup-stats"))return;const t=jo(e);if(!t)return;const o=Le(t);if(!o)return;const n=o.rating!=null,a=o.likes!=null,l=o.dislikes!=null;if(!n&&!a&&!l)return;const s=e.querySelector("yt-content-metadata-view-model");if(!s)return;const d=document.createElement("div");d.className="yt-content-metadata-view-model__metadata-row",d.setAttribute("data-yt-tools-lockup-stats-row","1");const u=document.createElement("span");u.className="yt-core-attributed-string yt-content-metadata-view-model__metadata-text yt-core-attributed-string--white-space-pre-wrap yt-core-attributed-string--link-inherit-color",u.setAttribute("dir","auto"),u.setAttribute("role","text");const v=()=>document.createTextNode(" \xB7 ");if(n){const h=Ge(Fo,14);h&&u.appendChild(h),u.appendChild(document.createTextNode(" "+o.rating.toFixed(1))),(a||l)&&u.appendChild(v())}if(a){const h=Ge(Ft,14);h&&u.appendChild(h),u.appendChild(document.createTextNode(" "+Te(o.likes,0))),l&&u.appendChild(v())}if(l){const h=Ge(Gt,14);h&&u.appendChild(h),u.appendChild(document.createTextNode(" "+Te(o.dislikes,0)))}d.appendChild(u),s.appendChild(d),e.setAttribute("data-yt-tools-lockup-stats",t)})}function Go(e){if(e.dataset.ytToolsShortsVideoId)return e.dataset.ytToolsShortsVideoId;var t=e.querySelector('a[href^="/shorts/"]');if(!t)return null;var o=(t.getAttribute("href")||"").match(/\/shorts\/([^/?]+)/);return o?o[1]:null}function Be(){window.location.href.includes("youtube.com")&&document.querySelectorAll("ytm-shorts-lockup-view-model").forEach(function(e){if(!e.hasAttribute("data-yt-tools-shorts-stats")){var t=Go(e);if(t){var o=Le(t);if(o){var n=o.likes!=null,a=o.dislikes!=null;if(!(!n&&!a)){var l=e.querySelector(".ShortsLockupViewModelHostOutsideMetadataSubhead,.shortsLockupViewModelHostOutsideMetadataSubhead,.ShortsLockupViewModelHostMetadataSubhead,.shortsLockupViewModelHostMetadataSubhead");if(!(!l||!l.parentElement)){var s=document.createElement("span");s.className="yt-core-attributed-string yt-content-metadata-view-model__metadata-text yt-core-attributed-string--white-space-pre-wrap yt-core-attributed-string--link-inherit-color yt-tools-shorts-stats-row",s.setAttribute("dir","auto"),s.setAttribute("role","text"),s.setAttribute("style","color: #aaa !important;");var d=function(){return document.createTextNode(" \xB7 ")};if(n){var u=Ge(Ft,12);u&&(u.style.setProperty("color","#aaa","important"),s.appendChild(u)),s.appendChild(document.createTextNode(" "+Te(o.likes,0))),a&&s.appendChild(d())}if(a){var v=Ge(Gt,12);v&&(v.style.setProperty("color","#aaa","important"),s.appendChild(v)),s.appendChild(document.createTextNode(" "+Te(o.dislikes,0)))}var h=document.createElement("div");h.className="yt-tools-shorts-stats-wrap",h.setAttribute("style","color: #aaa !important;"),h.appendChild(s),l.parentElement.appendChild(h),e.setAttribute("data-yt-tools-shorts-stats",t)}}}}}})}function vt(e){var t=null,o=!1,n=new MutationObserver(function(){o||(o=!0,clearTimeout(t),t=setTimeout(function(){o=!1,window.location.href.includes("youtube.com")&&($e(),Be(),[500,1100,2e3].forEach(function(a){setTimeout(function(){window.location.href.includes("youtube.com")&&($e(),Be())},a)}))},280))});return n.observe(e,{childList:!0,subtree:!0}),n}function Wo(){if(window.location.href.includes("youtube.com/watch")){var e=document.getElementById("secondary")||document.querySelector("ytd-watch-next-secondary-results-renderer");if(!(!e||!e.parentNode)&&m.lockupCachedStatsObserveTarget!==e){var t=m.lockupCachedStatsObserver;t&&(t.disconnect(),m.lockupCachedStatsObserver=vt(e),m.lockupCachedStatsObserveTarget=e)}}}function Yo(){var e=document.querySelectorAll("yt-lockup-view-model:not([data-yt-tools-lockup-stats])").length>0,t=document.querySelectorAll("ytm-shorts-lockup-view-model:not([data-yt-tools-shorts-stats])").length>0;return e||t}function Ko(){window.location.href.includes("youtube.com")&&document.visibilityState==="visible"&&Yo()&&($e(),Be())}function Jo(){if(window.location.href.includes("youtube.com")){$e(),Be();var e=document.getElementById("secondary")||document.querySelector("ytd-watch-next-secondary-results-renderer"),t=e&&e.parentNode?e:document.body;if(m.lockupCachedStatsObserver){t!==m.lockupCachedStatsObserveTarget&&(m.lockupCachedStatsObserver.disconnect(),m.lockupCachedStatsObserver=vt(t),m.lockupCachedStatsObserveTarget=t);return}m.lockupCachedStatsObserver=vt(t),m.lockupCachedStatsObserveTarget=t,m.lockupCachedStatsIntervalId||(m.lockupCachedStatsIntervalId=setInterval(Ko,1800))}}function kt(e){const t=Ie(Z.BOOKMARKS,{}),o=Array.isArray(t[e])?t[e]:[];return{all:t,list:o}}function Qo(e,t,o){const{all:n,list:a}=kt(e),l=Math.max(0,Math.floor(Number(t)||0)),s=a.some(v=>v&&v.t===l),d={t:l,label:(o||Ne(l)).trim(),createdAt:Date.now()},u=s?a.map(v=>v.t===l?d:v):[...a,d];u.sort((v,h)=>v.t-h.t),n[e]=u,Ee(Z.BOOKMARKS,n)}function Xo(e,t){const{all:o,list:n}=kt(e),a=Math.max(0,Math.floor(Number(t)||0));o[e]=n.filter(l=>l&&l.t!==a),Ee(Z.BOOKMARKS,o)}function rt(e){const t=i("yt-bookmarks-panel");if(!t)return;const{list:o}=kt(e);if(!o.length){t.innerHTML='<div class="yt-bm-empty">No bookmarks yet. Click \u2605 to save one.</div>';return}t.innerHTML=o.map(n=>{const a=Ne(n.t),l=(n.label||a).replace(/</g,"&lt;").replace(/>/g,"&gt;");return`
          <div class="yt-bm-item">
            <button type="button" class="yt-bm-go" data-action="go" data-t="${n.t}" title="Go to ${a}">${a}</button>
            <div class="yt-bm-label" title="${l}">${l}</div>
            <button type="button" class="yt-bm-del" data-action="del" data-t="${n.t}" title="Delete">\u2715</button>
          </div>
        `}).join("")}function Zo(e){const t=i("yt-bookmark-add"),o=i("yt-bookmark-toggle"),n=i("yt-bookmarks-panel");if(!t||!o||!n)return;const a=!!e?.bookmarks&&e?.btnBookmark!==!1;if(t.style.display=a?"inline-flex":"none",o.style.display=a?"inline-flex":"none",n.style.display=a&&m.bookmarksPanelOpen?"block":"none",!a)return;const l=K();l&&(rt(l),!m.bookmarkClickHandlerInitialized&&(m.bookmarkClickHandlerInitialized=!0,document.addEventListener("click",s=>{const d=s.target;if(!(d instanceof Element))return;const u=d.closest("#yt-bookmark-add"),v=d.closest("#yt-bookmark-toggle"),h=d.closest("[data-action][data-t]");if(u){s.preventDefault(),s.stopPropagation();const w=p("video"),f=K();if(!w||!f)return;const x=Math.floor(w.currentTime||0),P=Ne(x),N=prompt("Bookmark name (optional):",P)||P;Qo(f,x,N),m.bookmarksPanelOpen=!0,n.style.display="block",rt(f),j("success",`Bookmark saved at ${P}`);return}if(v){s.preventDefault(),s.stopPropagation(),m.bookmarksPanelOpen=!m.bookmarksPanelOpen,n.style.display=m.bookmarksPanelOpen?"block":"none";const w=K();w&&m.bookmarksPanelOpen&&rt(w);return}if(h){s.preventDefault(),s.stopPropagation();const w=h.getAttribute("data-action"),f=Number(h.getAttribute("data-t")),x=p("video"),P=K();if(!x||!P)return;w==="go"?(x.currentTime=Math.max(0,f||0),x.play?.().catch(()=>{})):w==="del"&&(Xo(P,f),rt(P))}})))}function en(e){if(!e)return null;const t=String(e).trim().toLowerCase();if(!t)return null;let o=1,n=t.replace(/\s+/g,"");if(n.includes("mil")?(o=1e3,n=n.replace("mil","")):n.includes("k")?(o=1e3,n=n.replace("k","")):n.includes("m")&&(o=1e6,n=n.replace("m","")),n=n.replace(/[^\d.,]/g,""),!n)return null;const a=n.lastIndexOf("."),l=n.lastIndexOf(",");let s=n;if(a!==-1&&l!==-1){const u=Math.max(a,l),v=n.slice(0,u).replace(/[.,]/g,""),h=n.slice(u+1);s=`${v}.${h}`}else s=n.replace(",",".");const d=Number.parseFloat(s);return Number.isFinite(d)?Math.round(d*o):null}async function tn(){const e=K();if(!e)return null;const t=Date.now();if(m.dislikesCache.videoId===e&&m.dislikesCache.dislikes!=null&&t-m.dislikesCache.ts<600*1e3)return m.dislikesCache.dislikes;const o=Le(e);if(o&&o.dislikes!=null)return m.dislikesCache={videoId:e,dislikes:o.dislikes,ts:t},o.dislikes;try{const a=await(await fetch(`${ct}${e}`)).json(),l=Number(a?.dislikes),s=Number(a?.viewCount),d=Number(a?.rating);if(Number.isFinite(l)){m.dislikesCache={videoId:e,dislikes:l,ts:t};const u=wt();return ht(e,u??void 0,l,Number.isFinite(s)?s:void 0,Number.isFinite(d)&&d>=0&&d<=5?d:void 0),l}}catch{}return null}function wt(){const e=p("#top-level-buttons-computed like-button-view-model button")||p("segmented-like-dislike-button-view-model like-button-view-model button")||p("like-button-view-model button.ytSpecButtonShapeNextHost")||p("#top-level-buttons-computed ytd-toggle-button-renderer:nth-child(1)");if(!e)return null;const t=[e.querySelector?.(".ytSpecButtonShapeNextButtonTextContent")?.textContent,e.querySelector?.(".yt-spec-button-shape-next__button-text-content")?.textContent,e.textContent,e.getAttribute?.("aria-label")].filter(Boolean);for(const o of t){const n=en(o);if(n!=null)return n}return null}function on(){return p("#top-level-buttons-computed dislike-button-view-model button")||p("segmented-like-dislike-button-view-model dislike-button-view-model button")||p(".ytSegmentedLikeDislikeButtonViewModelSegmentedButtonsWrapper dislike-button-view-model button")||p("dislike-button-view-model button.ytSpecButtonShapeNextHost")||p("dislike-button-view-model button")}function nn(e){const t=on();if(!t)return!1;t.classList.remove("ytSpecButtonShapeNextIconButton","yt-spec-button-shape-next--icon-button"),!t.classList.contains("ytSpecButtonShapeNextIconLeading")&&!t.classList.contains("yt-spec-button-shape-next--icon-leading")&&t.classList.add("ytSpecButtonShapeNextIconLeading");let o=t.querySelector("[data-yt-tools-dislike-count]")||t.querySelector(".ytSpecButtonShapeNextButtonTextContent")||t.querySelector(".yt-spec-button-shape-next__button-text-content");if(o)o.setAttribute("data-yt-tools-dislike-count","1");else{o=document.createElement("div"),o.className="ytSpecButtonShapeNextButtonTextContent ytSpecButtonShapeNextElevatedContent",o.setAttribute("data-yt-tools-dislike-count","1");const n=t.querySelector(".ytSpecButtonShapeNextIcon")||t.querySelector(".yt-spec-button-shape-next__icon"),a=t.querySelector("yt-light-shape");n?n.after(o):a?a.before(o):t.appendChild(o)}return o.textContent=Te(e,0),!0}function an(e,t){const o=i("button_copy_description"),n=p("#top-level-buttons-computed")||p("ytd-watch-metadata #top-level-buttons-computed");if(!n&&!o)return;let a=i("yt-like-dislike-bar-mdcm");if(!a)a=document.createElement("div"),a.id="yt-like-dislike-bar-mdcm",a.innerHTML='<div class="like"></div><div class="dislike"></div>',o?o.insertAdjacentElement("beforebegin",a):n.appendChild(a);else if(o&&a.previousElementSibling!==o)try{o.insertAdjacentElement("beforebegin",a)}catch{}if(!Number.isFinite(e)||!Number.isFinite(t)||e+t<=0){a.style.display="none";return}const l=e+t,s=Math.max(0,Math.min(100,e/l*100)),d=100-s;a.style.display="block";const u=a.querySelector(".like"),v=a.querySelector(".dislike");u.style.width=`${s}%`,v.style.width=`${d}%`,a.title=`Likes: ${e.toLocaleString()} | Dislikes: ${t.toLocaleString()}`}async function rn(e){if(!e?.likeDislikeBar){const a=i("yt-like-dislike-bar-mdcm");a&&(a.style.display="none");return}if(!window.location.href.includes("youtube.com/watch"))return;const t=K();if(!t)return;const o=await tn();let n=wt();if(n==null){const a=Le(t);a?.likes!=null&&(n=a.likes)}o==null||n==null||an(n,o)}function Wt(e,t=4){if(!e?.likeDislikeBar)return;let o=0;const n=async()=>{o+=1,await rn(e);const a=i("yt-like-dislike-bar-mdcm");a&&a.style.display!=="none"||o<t&&setTimeout(n,800)};setTimeout(n,300)}async function Yt(){if(!document.location.href.includes("youtube.com/watch")||(te=je(),!te))return;let e=null;const t=Le(te);if(t&&t.dislikes!=null)e=t.dislikes;else try{const a=await(await fetch(`${ct}${te}`)).json();if(e=Number(a?.dislikes),Number.isFinite(e)){const l=wt(),s=Number(a?.viewCount),d=Number(a?.rating);ht(te,l??void 0,e,Number.isFinite(s)?s:void 0,Number.isFinite(d)&&d>=0&&d<=5?d:void 0)}else e=null}catch(n){console.log(n),e=null}if(e==null||!Number.isFinite(e))return;const o=(n=0)=>{if(nn(e)){m.dislikesCache={videoId:te,dislikes:e,ts:Date.now()};try{const a=JSON.parse(GM_getValue("ytSettingsMDCM","{}"));Wt(a,5)}catch{}return}n<6&&setTimeout(()=>o(n+1),400)};o(0)}async function it(){if(document.location.href.split("/")[3]!=="shorts"||(te=document.location.href.split("/")[4],!te))return;const e=W("#button-bar > reel-action-bar-view-model > dislike-button-view-model > toggle-button-view-model > button-view-model > label > div > span");let t=null,o=null,n=null;const a=Le(te);if(a&&a.dislikes!=null)t=a.dislikes,o=a.viewCount??null,n=a.rating??null;else{const l=`${ct}${te}`;try{const d=await(await fetch(l)).json();t=Number(d?.dislikes),o=Number(d?.viewCount),n=Number(d?.rating),Number.isFinite(t)&&ht(te,void 0,t,Number.isFinite(o)?o:void 0,Number.isFinite(n)&&n>=0&&n<=5?n:void 0)}catch(s){console.log(s)}}if(t!=null&&e)for(let l=0;l<e.length;l++)e[l].textContent=`${Te(t,0)}`;m.updateShortsViewsButton&&m.updateShortsViewsButton(te,o),m.updateShortsRatingButton&&m.updateShortsRatingButton(te,n),m.updateShortsDislikeButton&&m.updateShortsDislikeButton(te,t)}let xt,Kt=!1;setInterval(()=>{const e=window.location.href;xt!==void 0&&e!==xt&&Kt&&setTimeout(async()=>{await Yt(),await it()},1200),xt=e},1e3);let _e=null;try{const e=typeof unsafeWindow<"u"?unsafeWindow.trustedTypes:window.trustedTypes;if(e&&(_e=e.defaultPolicy,!_e))try{_e=e.createPolicy("default",{createHTML:t=>t})}catch{_e=e.defaultPolicy||null}}catch{_e=null}GM_addStyle(`@import url("https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css");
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
`);const Jt=`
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
  `,Ct=[{name:"Default / Reload",gradient:"",textColor:"",raised:"",btnTranslate:"",CurrentProgressVideo:"",videoDuration:"",colorIcons:"",textLogo:"",primaryColor:"",secondaryColor:""},{name:"Midnight Blue",gradient:"linear-gradient(135deg, #1e3a8a, #3b82f6)",textColor:"#ffffff",raised:"#f00",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Forest Green",gradient:"linear-gradient(135deg, #14532d, #22c55e)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Sunset Orange",gradient:"linear-gradient(135deg, #7c2d12, #f97316)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Royal Purple",gradient:"linear-gradient(135deg, #4c1d95, #8b5cf6)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Cherry Blossom",gradient:"linear-gradient(135deg, #a9005c, #fc008f)",textColor:"#ffffff",raised:"#fc008f",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Red Dark",gradient:"linear-gradient(135deg, #790909, #f70131)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Raind",gradient:"linear-gradient(90deg, #3f5efb 0%, #fc466b 100%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Neon",gradient:"linear-gradient(273deg, #ee49fd 0%, #6175ff 100%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Azure",gradient:"linear-gradient(273deg, #0172af 0%, #74febd 100%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Butterfly",gradient:"linear-gradient(273deg, #ff4060 0%, #fff16a 100%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Colombia",gradient:"linear-gradient(174deg, #fbf63f 0%, #0000bb 45%, #ff0000 99%)",textColor:"#ffffff",raised:"#303131",btnTranslate:"#000",CurrentProgressVideo:"#0f0",videoDuration:"#fff",colorIcons:"#fff",textLogo:"#f00"},{name:"Mexico",gradient:"linear-gradient(180deg, #006847 0%, #ffffff 48%, #ce1126 100%)",textColor:"#1a1a1a",raised:"#006847",btnTranslate:"#000",CurrentProgressVideo:"#ce1126",videoDuration:"#1a1a1a",colorIcons:"#1a1a1a",textLogo:"#ce1126"},{name:"Brazil",gradient:"linear-gradient(135deg, #009c3b 0%, #ffdf00 50%, #002776 100%)",textColor:"#ffffff",raised:"#002776",btnTranslate:"#000",CurrentProgressVideo:"#ffdf00",videoDuration:"#fff",colorIcons:"#002776",textLogo:"#ffdf00"},{name:"Argentina",gradient:"linear-gradient(180deg, #74acdf 0%, #ffffff 45%, #74acdf 100%)",textColor:"#0a2540",raised:"#74acdf",btnTranslate:"#000",CurrentProgressVideo:"#fcbf49",videoDuration:"#0a2540",colorIcons:"#c58b00",textLogo:"#0a2540"},{name:"Spain",gradient:"linear-gradient(180deg, #aa151b 0%, #f1bf00 45%, #aa151b 100%)",textColor:"#ffffff",raised:"#aa151b",btnTranslate:"#000",CurrentProgressVideo:"#f1bf00",videoDuration:"#fff",colorIcons:"#aa151b",textLogo:"#f1bf00"},{name:"France",gradient:"linear-gradient(90deg, #002395 0%, #ffffff 50%, #ed2939 100%)",textColor:"#0b1b3a",raised:"#002395",btnTranslate:"#000",CurrentProgressVideo:"#ed2939",videoDuration:"#0b1b3a",colorIcons:"#002395",textLogo:"#ed2939"},{name:"Germany",gradient:"linear-gradient(180deg, #000000 0%, #dd0000 50%, #ffce00 100%)",textColor:"#ffffff",raised:"#111111",btnTranslate:"#000",CurrentProgressVideo:"#ffce00",videoDuration:"#fff",colorIcons:"#ffce00",textLogo:"#dd0000"},{name:"Italy",gradient:"linear-gradient(90deg, #009246 0%, #ffffff 50%, #ce2b37 100%)",textColor:"#0f2a1a",raised:"#009246",btnTranslate:"#000",CurrentProgressVideo:"#ce2b37",videoDuration:"#0f2a1a",colorIcons:"#009246",textLogo:"#ce2b37"},{name:"Japan",gradient:"linear-gradient(135deg, #ffffff 0%, #bc002d 55%, #111111 100%)",textColor:"#ffffff",raised:"#bc002d",btnTranslate:"#000",CurrentProgressVideo:"#bc002d",videoDuration:"#fff",colorIcons:"#bc002d",textLogo:"#bc002d"},{name:"South Korea",gradient:"linear-gradient(135deg, #003478 0%, #ffffff 45%, #c60c30 100%)",textColor:"#ffffff",raised:"#003478",btnTranslate:"#000",CurrentProgressVideo:"#c60c30",videoDuration:"#fff",colorIcons:"#003478",textLogo:"#c60c30"},{name:"USA",gradient:"linear-gradient(135deg, #3c3b6e 0%, #ffffff 45%, #b22234 100%)",textColor:"#ffffff",raised:"#3c3b6e",btnTranslate:"#000",CurrentProgressVideo:"#b22234",videoDuration:"#fff",colorIcons:"#3c3b6e",textLogo:"#b22234"},{name:"United Kingdom",gradient:"linear-gradient(135deg, #012169 0%, #ffffff 40%, #c8102e 100%)",textColor:"#ffffff",raised:"#012169",btnTranslate:"#000",CurrentProgressVideo:"#c8102e",videoDuration:"#fff",colorIcons:"#012169",textLogo:"#c8102e"},{name:"India",gradient:"linear-gradient(180deg, #ff9933 0%, #ffffff 48%, #138808 100%)",textColor:"#0b2a12",raised:"#138808",btnTranslate:"#000",CurrentProgressVideo:"#000080",videoDuration:"#0b2a12",colorIcons:"#000080",textLogo:"#ff9933"},{name:"Canada",gradient:"linear-gradient(90deg, #ff0000 0%, #ffffff 50%, #ff0000 100%)",textColor:"#1a1a1a",raised:"#ff0000",btnTranslate:"#000",CurrentProgressVideo:"#ff0000",videoDuration:"#1a1a1a",colorIcons:"#ff0000",textLogo:"#ff0000"},{name:"Chile",gradient:"linear-gradient(180deg, #d52b1e 0%, #ffffff 50%, #0039a6 100%)",textColor:"#ffffff",raised:"#0039a6",btnTranslate:"#000",CurrentProgressVideo:"#d52b1e",videoDuration:"#fff",colorIcons:"#d52b1e",textLogo:"#0039a6"}],oe=ce("div");oe.id="yt-enhancement-panel";const sn=Ct.map((e,t)=>`
        <label >
          <div class="theme-option">
          <div class="theme-preview" style="background: ${e.gradient};"></div>
          <input type="radio" name="theme" value="${t}" ${t===0?"checked":""}>
              <span style="${e.name==="Default / Reload Page"?"color: red; ":""}" class="theme-name">${e.name}</span>
              </div>
        </label>
    `).join(""),ln=Object.entries(Oe).map(([e,t])=>`<option value="${e}" ${e===Oe?"selected":""}>${t}</option>`).join("");function cn(){const e=document.cookie.split("; ").find(l=>l.startsWith("PREF="));if(!e)return"light";const t=e.substring(5),n=new URLSearchParams(t).get("f6");return["400","4000000","40000400","40000000"].includes(n)?"dark":"light"}let St=cn();const Q=(e,t,o=!1)=>`
    <label class="yt-toggle-row">
      <input type="checkbox" class="checkbox-mdcm yt-check" id="${e}"${o?" checked":""}>
      <span class="checkmark" aria-hidden="true"></span>
      <span class="yt-toggle-label">${t}</span>
    </label>`,Qt=`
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
          <a href="https://www.facebook.com/sharer/sharer.php?u=${Je}" target="_blank" data-network="facebook" class="share-link"><i class="fa-brands fa-facebook"></i> Facebook</a>
          <a href="https://twitter.com/intent/tweet?url=${Je}" target="_blank" data-network="twitter" class="share-link"><i class="fa-brands fa-twitter"></i> X / Twitter</a>
          <a href="https://api.whatsapp.com/send?text=${Je}" target="_blank" data-network="whatsapp" class="share-link"><i class="fa-brands fa-whatsapp"></i> WhatsApp</a>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${Je}" target="_blank" data-network="linkedin" class="share-link"><i class="fa-brands fa-linkedin"></i> LinkedIn</a>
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
          ${Q("hide-comments-toggle","Hide Comments")}
          ${Q("hide-sidebar-toggle","Hide Sidebar")}
          ${Q("autoplay-toggle","Disable Autoplay")}
          ${Q("subtitles-toggle","Disable Subtitles")}
          ${Q("dislikes-toggle","Show Dislikes",!0)}
          ${Q("like-dislike-bar-toggle","Like vs Dislike bar")}
          ${Q("bookmarks-toggle","Bookmarks (timestamps)")}
          ${Q("continue-watching-toggle","Continue watching")}
          ${Q("shorts-channel-name-toggle","Shorts: show channel name")}
          ${Q("themes-toggle","Active Themes")}
          ${Q("translation-toggle","Translate comments")}
          ${Q("avatars-toggle","Download avatars")}
          ${Q("reverse-mode-toggle","Reverse mode")}
          ${Q("cinematic-lighting-toggle","Cinematic Mode")}
          ${Q("wave-visualizer-toggle","Wave visualizer Beta",!0)}
          ${Q("sync-cinematic-toggle","Sync Ambient Mode YT")}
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
            <select class="yt-select" id="select-languages-comments-select">${ln}</select>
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
          <p class="yt-page-desc">Disable Cinematic Mode on General for best results.${St==="dark"?"":' <span style="color:#f66;">Activate dark mode to use themes.</span>'}</p>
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
            <div class="options-mdcm">${sn}</div>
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
  `,dn=_e?.createHTML?_e.createHTML(`${Qt}`):`${Qt}`;oe.innerHTML=dn,vo(oe),Se&&(document.documentElement.dataset.ytToolsExtension="1",oe.style.cssText="display:none!important;visibility:hidden!important;pointer-events:none!important;position:fixed!important;left:-99999px!important;opacity:0!important;",GM_addStyle(`
      html[data-yt-tools-extension="1"] #yt-enhancement-panel,
      html[data-yt-tools-extension="1"] #toggle-button,
      html[data-yt-tools-extension="1"] #icon-menu-settings {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }
    `));function Xt(){const e=p("ytd-topbar-menu-button-renderer");if(!e||i("icon-menu-settings"))return;const t=ce("div");t.id="toggle-button";const o=ce("i");o.id="icon-menu-settings",o.classList.add("fa-solid","fa-gear"),t.appendChild(o),e.parentElement.insertBefore(t,e);let n=!1;t.addEventListener("click",()=>{n=!n,oe.classList.toggle("is-open",n),oe.style.display=n?"flex":"none"})}Se||Xt();let un=!1;const Zt=p(".close_menu_settings");Zt&&!Se&&Zt.addEventListener("click",()=>{un=!1,oe.classList.remove("is-open"),oe.style.display="none"});const eo=oe.querySelectorAll(".tab-mdcm"),pn=oe.querySelectorAll(".tab-content"),Tt=oe.querySelector("#home-nav-btn");function to(e){eo.forEach(a=>a.classList.remove("active")),pn.forEach(a=>a.classList.remove("active"));const t=e==="yt-tools-home"||e==="home";Tt?.classList.toggle("active",t);const o=t?"yt-tools-home":e,n=oe.querySelector(`#${o}`);if(n&&n.classList.add("active"),!t){const a=oe.querySelector(`.tab-mdcm[data-tab="${e}"]`);a&&a.classList.add("active")}}eo.forEach(e=>{e.addEventListener("click",()=>{const t=e.getAttribute("data-tab");t&&to(t)})}),Tt&&Tt.addEventListener("click",()=>to("yt-tools-home"));function $(e){const t=i(e);return t?t.checked:!0}function We(){if(Se)return;const e={theme:p('input[name="theme"]:checked').value,bgColorPicker:i("bg-color-picker").value,progressbarColorPicker:i("progressbar-color-picker").value,primaryColorPicker:i("primary-color-picker").value,secondaryColorPicker:i("secondary-color-picker").value,headerColorPicker:i("header-color-picker").value,iconsColorPicker:i("icons-color-picker").value,menuColorPicker:i("menu-color-picker").value,lineColorPicker:i("line-color-picker").value,timeColorPicker:i("time-color-picker").value,dislikes:i("dislikes-toggle").checked,likeDislikeBar:i("like-dislike-bar-toggle").checked,bookmarks:i("bookmarks-toggle").checked,continueWatching:i("continue-watching-toggle").checked,shortsChannelName:i("shorts-channel-name-toggle").checked,themes:i("themes-toggle").checked,translation:i("translation-toggle").checked,avatars:i("avatars-toggle").checked,reverseMode:i("reverse-mode-toggle").checked,waveVisualizer:i("wave-visualizer-toggle").checked,waveVisualizerSelected:i("select-wave-visualizer-select").value,hideComments:i("hide-comments-toggle").checked,hideSidebar:i("hide-sidebar-toggle").checked,disableAutoplay:i("autoplay-toggle").checked,cinematicLighting:i("cinematic-lighting-toggle").checked,syncCinematic:i("sync-cinematic-toggle").checked,disableSubtitles:i("subtitles-toggle").checked,playerSize:i("player-size-slider").value,selectVideoQuality:i("select-video-qualitys-select").value,languagesComments:i("select-languages-comments-select").value,btnThumbnail:$("btn-thumbnail-toggle"),btnBuffer:$("btn-buffer-toggle"),btnFilterEyes:$("btn-filter-eyes-toggle"),btnReset:$("btn-reset-toggle"),btnRepeat:$("btn-repeat-toggle"),btnBookmark:$("btn-bookmark-toggle"),btnContinueWatching:$("btn-continue-toggle"),btnTranscript:$("btn-transcript-toggle"),btnDownloadMp4:$("btn-mp4-toggle"),btnDownloadMp3:$("btn-mp3-toggle"),btnExternalDownload:$("btn-external-toggle"),btnViewExternal:$("btn-view-external-toggle"),btnPip:$("btn-pip-toggle"),btnScreenshot:$("btn-screenshot-toggle"),btnCheckUpdates:$("btn-updates-toggle"),menu_developermdcm:{bg:de,color:ue,accent:pe}};GM_setValue("ytSettingsMDCM",JSON.stringify(e))}function fn(){const e=JSON.parse(GM_getValue("ytSettingsMDCM","{}"));m.settingsLoaded=!0,e.theme&&(p(`input[name="theme"][value="${e.theme}"]`).checked=!0),e.menu_developermdcm=e.menu_developermdcm||{bg:"#0c0c0c",color:"#ffffff",accent:"#ff0000"},i("bg-color-picker").value=e.bgColorPicker||"#000000",i("progressbar-color-picker").value=e.progressbarColorPicker||"#ff0000",i("primary-color-picker").value=e.primaryColorPicker||"#ffffff",i("secondary-color-picker").value=e.secondaryColorPicker||"#ffffff",i("header-color-picker").value=e.headerColorPicker||"#000",i("icons-color-picker").value=e.iconsColorPicker||"#ffffff",i("menu-color-picker").value=e.menuColorPicker||"#000",i("line-color-picker").value=e.lineColorPicker||"#ff0000",i("time-color-picker").value=e.timeColorPicker||"#ffffff",i("dislikes-toggle").checked=e.dislikes||!1,i("like-dislike-bar-toggle").checked=e.likeDislikeBar||!1,i("bookmarks-toggle").checked=e.bookmarks||!1,i("continue-watching-toggle").checked=e.continueWatching||!1,i("shorts-channel-name-toggle").checked=e.shortsChannelName||!1,i("themes-toggle").checked=e.themes||!1,i("translation-toggle").checked=e.translation||!1,i("avatars-toggle").checked=e.avatars||!1,i("reverse-mode-toggle").checked=e.reverseMode||!1,i("wave-visualizer-toggle").checked=e.waveVisualizer||!1,i("select-wave-visualizer-select").value=e.waveVisualizerSelected||"dinamica",i("hide-comments-toggle").checked=e.hideComments||!1,i("hide-sidebar-toggle").checked=e.hideSidebar||!1,i("autoplay-toggle").checked=e.disableAutoplay||!1,i("cinematic-lighting-toggle").checked=e.cinematicLighting||!1,i("sync-cinematic-toggle").checked=e.syncCinematic||!1,i("subtitles-toggle").checked=e.disableSubtitles||!1,i("player-size-slider").value=e.playerSize||100,i("select-video-qualitys-select").value=e.selectVideoQuality||"user",i("select-languages-comments-select").value=e.languagesComments||"en";const t=(o,n)=>{const a=i(o);a&&(a.checked=n!==!1)};t("btn-thumbnail-toggle",e.btnThumbnail),t("btn-buffer-toggle",e.btnBuffer),t("btn-filter-eyes-toggle",e.btnFilterEyes),t("btn-reset-toggle",e.btnReset),t("btn-repeat-toggle",e.btnRepeat),t("btn-bookmark-toggle",e.btnBookmark),t("btn-continue-toggle",e.btnContinueWatching),t("btn-transcript-toggle",e.btnTranscript),t("btn-mp4-toggle",e.btnDownloadMp4),t("btn-mp3-toggle",e.btnDownloadMp3),t("btn-external-toggle",e.btnExternalDownload),t("btn-view-external-toggle",e.btnViewExternal),t("btn-pip-toggle",e.btnPip),t("btn-screenshot-toggle",e.btnScreenshot),t("btn-updates-toggle",e.btnCheckUpdates),de=e.menu_developermdcm.bg,ue=e.menu_developermdcm.color,pe=e.menu_developermdcm.accent,W("#bg-color-options .color-box").forEach(o=>{o.classList.toggle("selected",o.dataset.value===de)}),W("#text-color-options .color-box").forEach(o=>{o.classList.toggle("selected",o.dataset.value===ue)}),W("#bg-accent-color-options .color-box").forEach(o=>{o.classList.toggle("selected",o.dataset.value===pe)}),M("--popup-bg",de),M("--popup-text",ue),M("--popup-accent",pe),M("--yt-enhance-menu-bg",de),M("--yt-enhance-menu-text",ue),M("--yt-enhance-menu-accent",pe),Mt(),setTimeout(()=>{Lt(),e.dislikes&&(Yt(),it(),Kt=!0),window.location.href.includes("youtube.com/watch?v=")&&mn()},500)}async function mn(){return new Promise(e=>{const t=()=>{const o=p("video"),n=i("cinematics");if(!o||!n||isNaN(o.duration)||o.duration===0){setTimeout(t,500);return}if(!JSON.parse(GM_getValue("ytSettingsMDCM","{}")).syncCinematic){const d=i("cinematic-lighting-toggle");d&&n&&(n.style.display=d.checked?"block":"none"),e(!1);return}const l=o.currentTime,s=()=>{if(o.currentTime>=l+1){const d=no(),u=i("cinematic-lighting-toggle");u&&u.checked!==d&&(u.checked=d,We()),e(d)}else setTimeout(s,300)};s()};t()})}W(".color-box").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.type,o=e.dataset.value;t==="bg"?(de=o,M("--popup-bg",o),M("--yt-enhance-menu-bg",o),W("#bg-color-options .color-box").forEach(n=>{n.classList.remove("selected")}),e.classList.add("selected")):t==="color"?(ue=o,M("--popup-text",o),M("--yt-enhance-menu-text",o),W("#text-color-options .color-box").forEach(n=>{n.classList.remove("selected")}),e.classList.add("selected")):t==="accent"&&(pe=o,M("--popup-accent",o),M("--yt-enhance-menu-accent",o),W("#bg-accent-color-options .color-box").forEach(n=>{n.classList.remove("selected")}),e.classList.add("selected")),We()})});function Mt(){i("player-size-value").textContent=i("player-size-slider").value}i("reset-player-size").addEventListener("click",()=>{i("player-size-slider").value=100,Mt(),Lt()});function oo(){const e=i("shareBtn-mdcm"),t=i("importExportBtn"),o=i("closeImportExportBtn");e&&!e.dataset.initialized&&(e.dataset.initialized="true",e.addEventListener("click",function(n){n.stopPropagation();const a=i("shareDropdown"),l=i("importExportArea");if(l&&l.classList.remove("active"),a){const s=!a.classList.contains("is-open");a.classList.toggle("is-open",s),a.style.display=s?"block":"none"}})),t&&!t.dataset.initialized&&(t.dataset.initialized="true",t.addEventListener("click",function(){const n=i("importExportArea"),a=i("shareDropdown");a&&(a.classList.remove("is-open"),a.style.display="none"),n&&n.classList.toggle("active")})),o&&!o.dataset.initialized&&(o.dataset.initialized="true",o.addEventListener("click",function(){const n=i("importExportArea");n&&n.classList.remove("active")}))}function Pe(){return window.location.href.includes("youtube.com/watch?v=")}function no(){const e=document.getElementById("cinematics");if(!e)return!1;const t=e.innerHTML.trim()!=="",o=e.querySelector("canvas")!==null,n=e.children.length>0,a=e.querySelector('div[style*="position: fixed"]')!==null;return t||o||n||a}function st(){const e=p(".ytp-button.ytp-settings-button");if(!e){console.log("Settings button not found");return}e.click();const t=new MutationObserver(o=>{const n=W(".ytp-menuitem");for(let a of n){const l=a.textContent?.toLowerCase(),s=a.querySelector(".ytp-menuitem-icon svg path");if(l&&(l.includes("cinematic")||l.includes("lighting")||l.includes("cinema"))){console.log("Found cinematic lighting option:",l),a.click(),setTimeout(()=>{p(".ytp-settings-menu")&&document.body.click()},100),t.disconnect();return}if(s&&(s.getAttribute("d")?.includes("M21 7v10H3V7")||s.getAttribute("d")?.includes("M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"))){console.log("Found cinematic lighting option by SVG path"),a.click(),setTimeout(()=>{p(".ytp-settings-menu")&&document.body.click()},100),t.disconnect();return}}});t.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["class"]}),setTimeout(()=>{t.disconnect(),p(".ytp-settings-menu")&&document.body.click()},5e3)}function hn(e){const t=p(".containerButtons");if(!t)return;const o=(l,s)=>{t.querySelectorAll(l).forEach(d=>{d.style.display=s?"":"none"})};o("#imagen",e.btnThumbnail!==!1),o(".buffer_video",e.btnBuffer!==!1),t.querySelectorAll("div").forEach(l=>{l.querySelector&&l.querySelector("#eyes")&&(l.style.display=e.btnFilterEyes!==!1?"":"none")}),o("#reset_button",e.btnReset!==!1),o("#repeatvideo",e.btnRepeat!==!1);const n=!!e.bookmarks&&e.btnBookmark!==!1;o("#yt-bookmark-add",n),o("#yt-bookmark-toggle",n);const a=!!e.continueWatching&&e.btnContinueWatching!==!1;o("#yt-cw-history-toggle",a),o("#yt-transcript-btn",e.btnTranscript!==!1),o(".btn1",e.btnDownloadMp4!==!1),o(".btn2",e.btnDownloadMp3!==!1),o(".btn3",e.btnDownloadMp4!==!1||e.btnDownloadMp3!==!1),o(".external_link",e.btnExternalDownload!==!1),o(".view_external_link",e.btnViewExternal!==!1),o(".video_picture_to_picture",e.btnPip!==!1),o(".screenshot_video",e.btnScreenshot!==!1),o(".checked_updates",e.btnCheckUpdates!==!1)}function gn(e){if(i("dislikes-toggle"))try{const t=String(e.theme??"custom"),o=p(`input[name="theme"][value="${t}"]`);if(o)o.checked=!0;else if(t!=="custom"&&t!=="normal"){const s=p('input[name="theme"][value="normal"]');s&&(s.checked=!0)}const n=(s,d)=>{const u=i(s);u&&d!=null&&(u.value=d)},a=(s,d)=>{const u=i(s);u&&(u.checked=!!d)};n("bg-color-picker",e.bgColorPicker||"#000000"),n("progressbar-color-picker",e.progressbarColorPicker||"#ff0000"),n("primary-color-picker",e.primaryColorPicker||"#ffffff"),n("secondary-color-picker",e.secondaryColorPicker||"#ffffff"),n("header-color-picker",e.headerColorPicker||"#000000"),n("icons-color-picker",e.iconsColorPicker||"#ffffff"),n("menu-color-picker",e.menuColorPicker||"#000000"),n("line-color-picker",e.lineColorPicker||"#ff0000"),n("time-color-picker",e.timeColorPicker||"#ffffff"),a("dislikes-toggle",e.dislikes),a("like-dislike-bar-toggle",e.likeDislikeBar),a("bookmarks-toggle",e.bookmarks),a("continue-watching-toggle",e.continueWatching),a("shorts-channel-name-toggle",e.shortsChannelName),a("themes-toggle",e.themes),a("translation-toggle",e.translation),a("avatars-toggle",e.avatars),a("reverse-mode-toggle",e.reverseMode),a("wave-visualizer-toggle",e.waveVisualizer),n("select-wave-visualizer-select",e.waveVisualizerSelected||"dinamica"),a("hide-comments-toggle",e.hideComments),a("hide-sidebar-toggle",e.hideSidebar),a("autoplay-toggle",e.disableAutoplay),a("cinematic-lighting-toggle",e.cinematicLighting),a("sync-cinematic-toggle",e.syncCinematic),a("subtitles-toggle",e.disableSubtitles),n("player-size-slider",e.playerSize??100),n("select-video-qualitys-select",e.selectVideoQuality||"user"),n("select-languages-comments-select",e.languagesComments||"en"),a("btn-thumbnail-toggle",e.btnThumbnail!==!1),a("btn-buffer-toggle",e.btnBuffer!==!1),a("btn-filter-eyes-toggle",e.btnFilterEyes!==!1),a("btn-reset-toggle",e.btnReset!==!1),a("btn-repeat-toggle",e.btnRepeat!==!1),a("btn-bookmark-toggle",e.btnBookmark!==!1),a("btn-continue-toggle",e.btnContinueWatching!==!1),a("btn-transcript-toggle",e.btnTranscript!==!1),a("btn-mp4-toggle",e.btnDownloadMp4!==!1),a("btn-mp3-toggle",e.btnDownloadMp3!==!1),a("btn-external-toggle",e.btnExternalDownload!==!1),a("btn-view-external-toggle",e.btnViewExternal!==!1),a("btn-pip-toggle",e.btnPip!==!1),a("btn-screenshot-toggle",e.btnScreenshot!==!1),a("btn-updates-toggle",e.btnCheckUpdates!==!1);const l=e.menu_developermdcm||{};de=l.bg||de,ue=l.color||ue,pe=l.accent||pe}catch(t){console.warn("[Youtube Tools] syncHiddenPanelFromSettings",t)}}function Lt(){const e=p(".formulariodescarga"),t=p(".formulariodescargaaudio");e!=null&&(e.classList.add("ocultarframe"),t.classList.add("ocultarframe"));let o;try{const r=JSON.parse(GM_getValue("ytSettingsMDCM","{}")||"{}");(Se||!i("dislikes-toggle"))&&(o={theme:r.theme||"custom",bgColorPicker:r.bgColorPicker||"#000000",progressbarColorPicker:r.progressbarColorPicker||"#ff0000",primaryColorPicker:r.primaryColorPicker||"#ffffff",secondaryColorPicker:r.secondaryColorPicker||"#ffffff",headerColorPicker:r.headerColorPicker||"#000000",iconsColorPicker:r.iconsColorPicker||"#ffffff",menuColorPicker:r.menuColorPicker||"#000000",lineColorPicker:r.lineColorPicker||"#ff0000",timeColorPicker:r.timeColorPicker||"#ffffff",dislikes:!!r.dislikes,likeDislikeBar:!!r.likeDislikeBar,bookmarks:!!r.bookmarks,continueWatching:!!r.continueWatching,shortsChannelName:!!r.shortsChannelName,themes:!!r.themes,translation:!!r.translation,avatars:!!r.avatars,reverseMode:!!r.reverseMode,waveVisualizer:!!r.waveVisualizer,waveVisualizerSelected:r.waveVisualizerSelected||"dinamica",hideComments:!!r.hideComments,hideSidebar:!!r.hideSidebar,disableAutoplay:!!r.disableAutoplay,cinematicLighting:!!r.cinematicLighting,syncCinematic:!!r.syncCinematic,disableSubtitles:!!r.disableSubtitles,playerSize:r.playerSize??100,selectVideoQuality:r.selectVideoQuality||"user",languagesComments:r.languagesComments||"en",btnThumbnail:r.btnThumbnail!==!1,btnBuffer:r.btnBuffer!==!1,btnFilterEyes:r.btnFilterEyes!==!1,btnReset:r.btnReset!==!1,btnRepeat:r.btnRepeat!==!1,btnBookmark:r.btnBookmark!==!1,btnContinueWatching:r.btnContinueWatching!==!1,btnTranscript:r.btnTranscript!==!1,btnDownloadMp4:r.btnDownloadMp4!==!1,btnDownloadMp3:r.btnDownloadMp3!==!1,btnExternalDownload:r.btnExternalDownload!==!1,btnViewExternal:r.btnViewExternal!==!1,btnPip:r.btnPip!==!1,btnScreenshot:r.btnScreenshot!==!1,btnCheckUpdates:r.btnCheckUpdates!==!1,menu_developermdcm:r.menu_developermdcm||{bg:de,color:ue,accent:pe}},de=o.menu_developermdcm.bg,ue=o.menu_developermdcm.color,pe=o.menu_developermdcm.accent,Se&&gn(o))}catch{o=null}o||(o={theme:p('input[name="theme"]:checked')?.value,bgColorPicker:i("bg-color-picker")?.value,progressbarColorPicker:i("progressbar-color-picker")?.value,primaryColorPicker:i("primary-color-picker")?.value,secondaryColorPicker:i("secondary-color-picker")?.value,headerColorPicker:i("header-color-picker")?.value,iconsColorPicker:i("icons-color-picker")?.value,menuColorPicker:i("menu-color-picker")?.value,lineColorPicker:i("line-color-picker")?.value,timeColorPicker:i("time-color-picker")?.value,dislikes:i("dislikes-toggle")?.checked,likeDislikeBar:i("like-dislike-bar-toggle")?.checked,bookmarks:i("bookmarks-toggle")?.checked,continueWatching:i("continue-watching-toggle")?.checked,shortsChannelName:i("shorts-channel-name-toggle")?.checked,themes:i("themes-toggle")?.checked,translation:i("translation-toggle")?.checked,avatars:i("avatars-toggle")?.checked,reverseMode:i("reverse-mode-toggle")?.checked,waveVisualizer:i("wave-visualizer-toggle")?.checked,waveVisualizerSelected:i("select-wave-visualizer-select")?.value,hideComments:i("hide-comments-toggle")?.checked,hideSidebar:i("hide-sidebar-toggle")?.checked,disableAutoplay:i("autoplay-toggle")?.checked,cinematicLighting:i("cinematic-lighting-toggle")?.checked,syncCinematic:i("sync-cinematic-toggle")?.checked,disableSubtitles:i("subtitles-toggle")?.checked,playerSize:i("player-size-slider")?.value,selectVideoQuality:i("select-video-qualitys-select")?.value,languagesComments:i("select-languages-comments-select")?.value,btnThumbnail:$("btn-thumbnail-toggle"),btnBuffer:$("btn-buffer-toggle"),btnFilterEyes:$("btn-filter-eyes-toggle"),btnReset:$("btn-reset-toggle"),btnRepeat:$("btn-repeat-toggle"),btnBookmark:$("btn-bookmark-toggle"),btnContinueWatching:$("btn-continue-toggle"),btnTranscript:$("btn-transcript-toggle"),btnDownloadMp4:$("btn-mp4-toggle"),btnDownloadMp3:$("btn-mp3-toggle"),btnExternalDownload:$("btn-external-toggle"),btnViewExternal:$("btn-view-external-toggle"),btnPip:$("btn-pip-toggle"),btnScreenshot:$("btn-screenshot-toggle"),btnCheckUpdates:$("btn-updates-toggle"),menu_developermdcm:{bg:de,color:ue,accent:pe}}),M("--popup-bg",o.menu_developermdcm.bg),M("--popup-text",o.menu_developermdcm.color),M("--popup-accent",o.menu_developermdcm.accent),M("--yt-enhance-menu-bg",o.menu_developermdcm.bg),M("--yt-enhance-menu-text",o.menu_developermdcm.color),M("--yt-enhance-menu-accent",o.menu_developermdcm.accent),Et(),Se||oo();const n=i("comments");n&&(n.style.display=o.hideComments?"none":"block");const a=p(".themes-hidden");a&&(a.style.display=o.themes?"block":"none");const l=p("#secondary > #secondary-inner");if(l){l.classList.add("side-moi");const r=p(".side-moi");r.style.display=o.hideSidebar?"none":"block"}const s=p(".ytp-autonav-toggle-button");if(s){const r=s.getAttribute("aria-checked")==="true";(o.disableAutoplay&&r||!o.disableAutoplay&&!r)&&s.click()}const d=p(".ytp-subtitles-button");if(d){const r=d.getAttribute("aria-pressed")==="true";(o.disableSubtitles&&r||!o.disableSubtitles&&!r)&&d.click()}Pe()&&setTimeout(()=>{const r=no();if(o.syncCinematic)(o.cinematicLighting&&!r||!o.cinematicLighting&&r)&&st();else{const c=i("cinematics");c&&(c.style.display=o.cinematicLighting?"block":"none")}},1e3);const u=p("video");u&&(u.style.transform=`scale(${o.playerSize/100})`);const v=p("div#movie_player");let h=localStorage.getItem("yt-player-quality");if(v!=null&&o.selectVideoQuality!=="user")if(h){let r=JSON.parse(h);r.data=JSON.stringify({quality:o.selectVideoQuality,previousQuality:240}),localStorage.setItem("yt-player-quality",JSON.stringify(r))}else{let r={data:JSON.stringify({quality:720,previousQuality:240}),expiration:Date.now()+31536e6,creation:Date.now()};localStorage.setItem("yt-player-quality",JSON.stringify(r))}const w=String(o.theme??"custom"),f=Ct[w]||Ct[0],x=w==="custom",P=w==="normal",N=p(".theme-custom-options"),O=p(".theme-selected-normal");let ne="";const q=r=>{r&&(ne+=`
${r}
`)};if(O&&N)if(x){O.style.display="flex",N.style.display="flex";const r=p(".themes-options");r&&(r.style.display="none")}else if(P){const r=p('input[name="theme"][value="custom"]');r&&(r.checked=!1),O.style.display="flex",N.style.display="none";const c=p(".themes-options");c&&(c.style.display="block")}else{O.style.display="none",N.style.display="none";const r=p(".themes-options");r&&(r.style.display="block")}function ge(){if(o.themes)if(St==="dark"&&!x){if(p(".themes-options").style.display="block",O.style.display="none",N.style.display="none",o.theme==="0"){q(`
              .botones_div {
               background-color: transparent;
               border: none;
               color: #ccc !important;
               user-select: none;
             }
               `);return}M("--yt-spec-base-background",f.gradient),M("--yt-spec-text-primary",f.textColor),M("--yt-spec-text-secondary",f.textColor),M("--yt-spec-menu-background",f.gradient);const r=f.colorIcons||f.textLogo||"#ffffff",c=f.textLogo||r;M("--yt-spec-icon-inactive",r),M("--yt-spec-brand-icon-inactive",r),M("--yt-spec-brand-icon-active",f.gradient),M("--yt-spec-static-brand-red",f.gradient),M("--yt-spec-raised-background",f.raised),M("--yt-spec-static-brand-red",f.CurrentProgressVideo),M("--yt-spec-static-brand-white",f.textColor),M("--ytd-searchbox-background",f.gradient),M("--ytd-searchbox-text-color",f.textColor),M("--ytcp-text-primary",f.textColor),q(`
              .ytp-menuitem[aria-checked=true] .ytp-menuitem-toggle-checkbox {
              background:  ${f.gradient} !important;
              }
            #background.ytd-masthead { background: ${f.gradient}  !important; }
            .ytp-swatch-background-color {
            background: ${f.gradient} !important;
          }
          #shorts-container, #page-manager.ytd-app {
            background: ${f.gradient.replace(/(#[0-9a-fA-F]{6})/g,"$136")};
          }
            ytd-engagement-panel-title-header-renderer[shorts-panel] #header.ytd-engagement-panel-title-header-renderer {
            background: ${f.gradient}  !important;}
            .buttons-tranlate {
            background: ${f.btnTranslate} !important;
            }
            .badge-shape-wiz--thumbnail-default {
            color: ${f.videoDuration} !important;
            background: ${f.gradient} !important;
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
            color: ${c} !important;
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

            `)}else St==="dark"&&x?(M("--yt-spec-base-background",o.bgColorPicker),M("--yt-spec-text-primary",o.primaryColorPicker),M("--yt-spec-text-secondary",o.secondaryColorPicker),M("--yt-spec-menu-background",o.menuColorPicker),M("--yt-spec-icon-inactive",o.iconsColorPicker),M("--yt-spec-brand-icon-inactive",o.primaryColorPicker),M("--yt-spec-brand-icon-active",o.primaryColorPicker),M("--yt-spec-raised-background",o.headerColorPicker),M("--yt-spec-static-brand-red",o.lineColorPicker),M("--yt-spec-static-brand-white",o.timeColorPicker),M("--ytd-searchbox-background",o.primaryColorPicker),M("--ytd-searchbox-text-color",o.secondaryColorPicker),M("--ytcp-text-primary",o.primaryColorPicker),q(`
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
            `)):q(`
            .botones_div {
             background-color: transparent;
             border: none;
             color: #000 !important;
             user-select: none;
           }
             `);else q(`
          .botones_div {
           background-color: transparent;
           border: none;
           color: #ccc !important;
           user-select: none;
         }
           `)}q(`
      #columns.style-scope.ytd-watch-flexy {
        flex-direction: ${o.reverseMode?"row-reverse":"row"} !important;
        padding-left: ${o.reverseMode?"20px":"0"} !important;
        }
        #secondary.style-scope.ytd-watch-flexy {display: ${o.hideSidebar?"none":"block"} !important;}


        #icon-menu-settings {
         color: ${o.iconsColorPicker} !important;
        }


      `),ge(),So(ne),Zo(o),qo(o.continueWatching),hn(o),Wt(o,5),Uo(o.shortsChannelName),Jo();function fe(){if(De=o.waveVisualizerSelected||De||"dinamica",!o.waveVisualizer){lt(!0);return}const r=p("video"),c=p(".ytp-miniplayer-ui");(r&&document.location.href.includes("watch")||c)&&(r!==he||!ut?(lt(!0),Un(r)):X&&r.paused===!1&&He())}fe();function C(){if(!window.location.href.includes("youtube.com/watch")||p("#button_copy_description"))return;const r=p("#bottom-row.style-scope.ytd-watch-metadata");if(!r)return;r.insertAdjacentHTML("beforebegin",`
        <div id="button_copy_description" style="display: flex; justify-content: end; align-items: center;margin-top: 10px;" >
          <button id="copy-description" title="Copy description" class="botones_div" type="button" style="cursor: pointer;">
            <i style="font-size: 20px;" class="fa-solid fa-copy"></i>
          </button>
        </div>
      `),i("copy-description").addEventListener("click",()=>{const y=[...W('script[type="application/ld+json"]')];for(let S of y)try{const B=JSON.parse(S.innerText);if(B["@type"]==="VideoObject"){const V=`\u{1F4C5} Date published: ${B.uploadDate||"No disponible"}
Author: ${B.author||"No disponible"}
\u{1F3AC} Name video: ${B.name||"No disponible"}
\u{1F5BC}\uFE0F Thumbnail: ${Array.isArray(B.thumbnailUrl)?B.thumbnailUrl.join(", "):B.thumbnailUrl||"No disponible"}
\u{1F4DD} Description: ${B.description||"No disponible"}


\u{1F3AD} Category: ${B.genre||"No disponible"}
`;navigator.clipboard.writeText(V)}}catch{j("error","Error parsing JSON-LD")}finally{j("success","Description copied")}})}C();async function k(){const r=W("#content-text");if(p(".buttons-tranlate"))return;const c=Oe,y=i("select-languages-comments-select").value;for(let V=0;V<r.length;V++){const H=Object.entries(c).map(([U,L])=>`<option value="${U}" ${U===y?"selected":""}>${L}</option>`).join(""),J=`
          <div class="traductor-container" data-index="${V}">
          <button class="buttons-tranlate" id="btn${V}"> Translate <i class="fa-solid fa-language"></i></button>
          <select class="select-traductor" id="select${V}">
           ${H}
          </select>
          </div>
        `;r[V].insertAdjacentHTML("afterend",J)}const S=W(".buttons-tranlate"),B=W(".select-traductor");S.forEach((V,H)=>{V.addEventListener("click",()=>{const U=`?client=dict-chrome-ex&sl=auto&tl=${B[H].value}&q=`+r[H].textContent;fetch(ko+U).then(L=>L.json()).then(L=>{r[H].textContent=L[0][0],S[H].textContent="Translated"}).catch(L=>{console.error("Error en la traducci\xF3n:",L)})})})}function D(r){W(r).forEach(c=>c.remove())}function Y(){W("#author-thumbnail-button #img.style-scope.yt-img-shadow").length>0&&o.avatars&&(D(".yt-image-avatar-download"),b());const c=p("#content-text"),y=p("ytd-item-section-renderer[static-comments-header] #contents");o.translation&&(c!==void 0||y!==void 0)&&(D(".buttons-tranlate"),D(".select-traductor"),k())}window.onscroll=()=>{Y()};const ee=p(".anchored-panel.style-scope.ytd-shorts #contents.style-scope.ytd-item-section-renderer.style-scope.ytd-item-section-renderer");ee&&new IntersectionObserver(c=>{c.forEach(y=>{y.isIntersecting&&ee.addEventListener("scroll",()=>{Y()})})},{threshold:.1}).observe(ee);function b(){W("#author-thumbnail-button #img.style-scope.yt-img-shadow").forEach(c=>{if(c.parentElement.querySelector(".yt-image-avatar-download"))return;const y=ce("button");y.innerHTML='<i class="fa fa-download"></i>',y.classList.add("yt-image-avatar-download"),y.onclick=async function(){try{const S=c.src.split("=")[0],V=await(await fetch(S)).blob(),H=URL.createObjectURL(V),U=c.closest("ytd-comment-thread-renderer, ytd-comment-renderer")?.querySelector("#author-text");let L=U?U.textContent.trim():"avatar";L=L.replace(/[\/\\:*?"<>|]/g,"");const R=ce("a");R.href=H,R.download=`${L}_avatar.jpg`||"avatar.jpg",document.body.appendChild(R),R.click(),document.body.removeChild(R),URL.revokeObjectURL(H)}catch(S){console.error("Error al descargar la imagen:",S)}},c.parentElement.style.position="relative",c.parentElement.appendChild(y)})}const g=()=>{const c=`https://www.youtube.com/watch?v=${window.location.pathname.split("/").pop()}`;window.open(c,"_blank"),p("video.video-stream.html5-main-video").pause()};function A(){return'.ytSpecButtonShapeWithLabelLabel [role="text"], .yt-spec-button-shape-with-label__label [role="text"], [role="text"]'}function _(r,c){if(!r)return;const y=r.querySelector(A());y&&(y.textContent=c)}function z(r,c){const y=p("reel-action-bar-view-model");y&&_(y.querySelector("[data-yt-tools-shorts-views]"),Number.isFinite(c)&&c>=0?Te(c,0):"\u2014")}function F(r,c){const y=p("reel-action-bar-view-model");y&&_(y.querySelector("[data-yt-tools-shorts-rating]"),Number.isFinite(c)&&c>=0&&c<=5?c.toFixed(1):"\u2014")}function G(r,c){const y=p("reel-action-bar-view-model");y&&_(y.querySelector("[data-yt-tools-shorts-dislike]"),Number.isFinite(c)&&c>=0?Te(c,0):"\u2014")}function ae(r){const c=document.createElement("div");c.className="yt-tools-shorts-action",r.dataAttr&&c.setAttribute(r.dataAttr,"1"),c.innerHTML=`
        <button type="button" class="yt-tools-shorts-action__btn" title="${r.title||""}" aria-label="${r.ariaLabel||r.title||""}">
          <span class="yt-tools-shorts-action__icon" aria-hidden="true">${r.iconSvg||""}</span>
        </button>
        <div class="yt-tools-shorts-action__label" aria-hidden="false">
          <span role="text">${r.labelText||""}</span>
        </div>
      `;const y=c.querySelector("button");return y&&r.onclick&&y.addEventListener("click",S=>{S.preventDefault(),S.stopPropagation(),r.onclick(S)}),c}const Dn='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" /></svg>',An='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9" /><path d="M16 3l-4 4l-4 -4" /></svg>',In='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',Nn='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" focusable="false" aria-hidden="true"><path d="M15 3H6c-.83 0-1.54.5-1.84 1.22l-3.02 7.05c-.09.23-.14.47-.14.73v2c0 1.1.9 2 2 2h6.31l-.95 4.57-.03.32c0 .41.17.79.44 1.06L9.83 23l6.59-6.59c.36-.36.58-.86.58-1.41V5c0-1.1-.9-2-2-2zm4 0v12h4V3h-4z"></path></svg>',zn='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /><path d="M7 11l5 5l5 -5" /><path d="M12 4l0 12" /></svg>';async function $n(r){if(r?.dataset.downloading==="true")return;const c=document.location.pathname.split("/").filter(Boolean)[1];if(!c)return;const y=`https://www.youtube.com/watch?v=${c}`,S="720";r.dataset.downloading="true",_(r,"0%");const B={Accept:"application/json, text/plain, */*",Referer:"https://en.loader.to/",Origin:"https://en.loader.to","X-Yt-Referer":"https://en.loader.to/","X-Yt-Origin":"https://en.loader.to"},V=(H,J=25e3)=>new Promise((U,L)=>{const R=typeof GM_xmlhttpRequest=="function"?GM_xmlhttpRequest:typeof GM<"u"&&typeof GM.xmlHttpRequest=="function"?GM.xmlHttpRequest.bind(GM):null;if(!R){L(new Error("GM_xmlhttpRequest unavailable"));return}R({method:"GET",url:H,timeout:J,anonymous:!0,headers:B,onload:me=>{const Ke=Number(me.status)||0;if(Ke<200||Ke>=300){L(new Error(`HTTP ${Ke}`));return}try{U(me.responseText?JSON.parse(me.responseText):{})}catch(zt){L(zt)}},onerror:()=>L(new Error("Network error")),ontimeout:()=>L(new Error("Request timeout"))})});try{let H=null,J=null;for(const U of Bt)try{const L=new URL("/api/v2/download",U);L.searchParams.set("format",S),L.searchParams.set("url",y),L.searchParams.set("apikey",$t),L.searchParams.set("allow_extended_duration","1");const R=await V(L.toString()),me=R?.progress_url||(R?.id?new URL(`/api/progress?id=${encodeURIComponent(R.id)}`,U).toString():"");if(R?.success&&me){H={...R,progress_url:me};break}J=new Error(R?.message||R?.error_code||"start failed")}catch(L){J=L}if(!H?.progress_url)throw J||new Error("Could not start short download");for(let U=0;U<40;U++){const L=await V(H.progress_url,15e3),R=Number(L.progress)||0;if(_(r,`${Math.min(100,Math.round(R/10))}%`),R>=1e3&&L.download_url){window.open(L.download_url),_(r,"Listo");try{Vt({title:L.title||L.info?.title||document.title,thumbnail:L.thumbnail_url||L.info?.image||"",format:L.full_format||S,downloadUrl:String(L.download_url),videoUrl:y,videoId:c,at:Date.now()})}catch{}setTimeout(()=>_(r,"MP4"),1800);return}await new Promise(me=>setTimeout(me,2e3))}throw new Error("timeout")}catch(H){console.warn("Short download failed",H),_(r,"Error"),setTimeout(()=>_(r,"MP4"),1800)}finally{r.dataset.downloading="false"}}function mo(){const r=document.location.pathname.split("/").filter(Boolean)[1];if(!r||m.__shortsStatsVideoId===r)return;m.__shortsStatsVideoId=r;const c=Le(r);c&&c.viewCount!=null&&z(r,c.viewCount),c&&c.rating!=null&&F(r,c.rating),c&&c.dislikes!=null?G(r,c.dislikes):typeof it=="function"&&it().catch(()=>{})}function Bn(){const r=document.location.pathname.startsWith("/shorts"),c=p("reel-action-bar-view-model");if(!r||!c){document.querySelectorAll("[data-yt-tools-shorts-classic], [data-yt-tools-shorts-views], [data-yt-tools-shorts-rating], [data-yt-tools-shorts-dislike], [data-yt-tools-shorts-download]").forEach(L=>L.remove()),m.__shortsStatsVideoId=null;return}if(m.updateShortsViewsButton=z,m.updateShortsRatingButton=F,m.updateShortsDislikeButton=G,c.querySelector("[data-yt-tools-shorts-classic]")&&c.querySelector("[data-yt-tools-shorts-views]")&&c.querySelector("[data-yt-tools-shorts-rating]")&&c.querySelector("[data-yt-tools-shorts-dislike]")&&c.querySelector("[data-yt-tools-shorts-download]")){mo();return}const y=(L,R,me,Ke,zt)=>{const yo=c.querySelector(`[${L}]`);return yo||ae({dataAttr:L,title:R,ariaLabel:R,iconSvg:me,labelText:Ke,onclick:zt||function(){}})},S=y("data-yt-tools-shorts-classic","Classic mode",An,"Cl\xE1sico",g),B=y("data-yt-tools-shorts-views","Vistas",Dn,"\u2014"),V=y("data-yt-tools-shorts-rating","Rating (likes/dislikes)",In,"\u2014"),H=y("data-yt-tools-shorts-dislike","Dislikes",Nn,"\u2014");let J=c.querySelector("[data-yt-tools-shorts-download]");J||(J=ae({dataAttr:"data-yt-tools-shorts-download",title:"Download Short",ariaLabel:"Download Short",iconSvg:zn,labelText:"MP4",onclick:function(){$n(J)}})),S.isConnected||c.insertBefore(S,c.firstChild),B.isConnected||S.after(B),V.isConnected||B.after(V);const U=c.querySelector("like-button-view-model")||c.querySelector(".ytLikeButtonViewModelHost");H.isConnected||(U?U.after(H):V.after(H)),J.isConnected||(c.querySelector("[data-yt-tools-shorts-dislike]")||U||V).after(J),mo()}const ho=()=>{m.__shortsInsertScheduled||(m.__shortsInsertScheduled=!0,requestAnimationFrame(()=>{m.__shortsInsertScheduled=!1;try{Bn()}catch(r){console.warn("insertReelBarButtons",r)}try{Xt()}catch{}}))},On=()=>{if(m.shortsObserver)return;const r=new MutationObserver(c=>{c.some(S=>{const B=[...S.addedNodes,...S.removedNodes];return B.length?B.some(V=>!(!(V instanceof Element)||V.classList?.contains("yt-tools-shorts-action")||V.closest?.(".yt-tools-shorts-action"))):!0})&&ho()});r.observe(document.body,{childList:!0,subtree:!0}),m.shortsObserver=r};if(m.shortsObserver||(ho(),On()),p("body")!=null){const r=p("ytd-item-section-renderer[static-comments-header] #contents");r!=null&&o.theme!=="custom"&&(y=>new IntersectionObserver(B=>{if(B[0].isIntersecting)r.style.background=`${f.gradient??""}`;else return}).observe(p(`${y}`)))("ytd-item-section-renderer[static-comments-header] #contents")}function Nt(r){if(isNaN(r))return"0h 0m 0s";r=Math.floor(r);const c=Math.floor(r/3600),y=Math.floor(r%3600/60),S=r%60;return`${c}h ${y}m ${S}s`}function go(){i("total-time").textContent=Nt(Re),i("video-time").textContent=Nt(qe),i("shorts-time").textContent=Nt(Ue);const r=86400;i("usage-bar").style.width=`${Re/r*100}%`,i("video-bar").style.width=`${qe/r*100}%`,i("shorts-bar").style.width=`${Ue/r*100}%`}function Vn(r){if(/\/shorts\//.test(window.location.pathname))return"shorts";let c=r;for(;(c=c.parentElement)!==null;)if(c.classList.contains("shorts-container")||c.classList.contains("reel-video")||c.tagName==="YTD-REEL-VIDEO-RENDERER")return"shorts";return r.closest("ytd-watch-flexy")||r.closest("#primary-inner")||r.closest("ytd-thumbnail")||r.closest("ytd-rich-item-renderer")?"video":null}function Hn(){const r=W("video");for(const c of r)if(!c.paused&&!c.ended&&c.readyState>2)return c;return null}function lt(r=!1){if(r&&Qe&&(cancelAnimationFrame(Qe),Qe=null),he&&(he.removeEventListener("play",He),he.removeEventListener("pause",ye),he.removeEventListener("ended",ye)),r){if(I&&I.parentNode&&(I.parentNode.removeChild(I),I=null,E=null),X&&X.parentNode&&(X.parentNode.removeChild(X),X=null),Ve){try{Ve.disconnect()}catch{}Ve=null}if(re){try{re.close()}catch{}re=null}he&&he[Xe]&&delete he[Xe],he=null,ut=!1}else I&&(I.style.opacity="0"),X&&(X.style.opacity="0")}function Rn(){if(I)return;const r=document.body;I=document.createElement("canvas"),I.id="wave-visualizer-canvas",I.width=window.innerWidth,I.height=pt,I.style.position="fixed",I.style.left="0",I.style.top="0",I.style.width="100%",I.style.pointerEvents="none",I.style.backgroundColor="transparent",I.style.zIndex="10000",I.style.opacity="0",I.style.transition="opacity 0.3s",r.appendChild(I),E=I.getContext("2d")}function qn(){if(De=o.waveVisualizerSelected||De||"dinamica",X)return;X=ce("div"),X.id="wave-visualizer-control";const r=i("select-wave-visualizer-select");r&&r.dataset.ytWaveBound!=="1"&&(r.dataset.ytWaveBound="1",r.addEventListener("change",c=>{De=c.target.value,r.value=c.target.value,We()}))}function Un(r){if(!r||r[Xe])return;if(r[Xe]=!0,lt(!1),he=r,Rn(),qn(),re){try{re.close()}catch{}re=null}const c=window.AudioContext||window.webkitAudioContext;re=new c,Me=re.createAnalyser(),Me.fftSize=2048,Me.smoothingTimeConstant=.85,se=Me.fftSize,dt=new Uint8Array(se),le=new Array(se).fill(128);try{Ve=re.createMediaElementSource(r),Ve.connect(Me),Me.connect(re.destination)}catch(S){j("error","MediaElementSource or error:",S),lt(!0);return}r.removeEventListener("play",He),r.removeEventListener("pause",ye),r.removeEventListener("ended",ye),r.addEventListener("play",He),r.addEventListener("pause",ye),r.addEventListener("ended",ye);const y=()=>{I&&(I.width=window.innerWidth,I.height=pt)};window.removeEventListener("resize",y),window.addEventListener("resize",y),bo(),ut=!0}function bo(){if(Qe=requestAnimationFrame(bo),parseFloat(I.style.opacity)<=0)return;Me.getByteTimeDomainData(dt);for(let c=0;c<se;c++)le[c]+=Co*(dt[c]-le[c]);E.clearRect(0,0,I.width,I.height);let r=I.width/se;switch(De){case"linea":{E.lineWidth=2,E.strokeStyle="lime",E.beginPath();let c=0;for(let y=0;y<se;y++){let S=Math.max(0,le[y]-128)*be;y===0?E.moveTo(c,S):E.lineTo(c,S),c+=r}E.stroke();break}case"barras":{let c=0;for(let y=0;y<se;y+=5){let S=Math.max(0,le[y]-128)*be;E.fillStyle="cyan",E.fillRect(c,0,r*4,S),c+=r*5}break}case"curva":{E.lineWidth=2,E.strokeStyle="yellow",E.beginPath(),E.moveTo(0,Math.max(0,le[0]-128)*be);for(let c=0;c<se-1;c++){let y=c*r,S=(c+1)*r,B=Math.max(0,le[c]-128)*be,V=Math.max(0,le[c+1]-128)*be,H=y+r/3,J=B,U=S-r/3,L=V;E.bezierCurveTo(H,J,U,L,S,V)}E.stroke();break}case"picos":{E.fillStyle="magenta";let c=0;for(let y=0;y<se;y+=5){let S=Math.max(0,le[y]-128)*be;E.beginPath(),E.arc(c,S,2,0,Math.PI*2),E.fill(),c+=r*5}break}case"solida":{E.beginPath();let c=0;E.moveTo(0,0);for(let y=0;y<se;y++){let S=Math.max(0,le[y]-128)*be;E.lineTo(c,S),c+=r}E.lineTo(I.width,0),E.closePath(),E.fillStyle="rgba(0,255,0,0.3)",E.fill();break}case"dinamica":{let c=E.createLinearGradient(0,0,I.width,0);c.addColorStop(0,"red"),c.addColorStop(.5,"purple"),c.addColorStop(1,"blue"),E.lineWidth=3,E.strokeStyle=c,E.beginPath();let y=0;for(let S=0;S<se;S++){let B=Math.max(0,le[S]-128)*be;S===0?E.moveTo(y,B):E.lineTo(y,B),y+=r}E.stroke();break}case"montana":{E.beginPath();let c=0;E.moveTo(0,0);for(let y=0;y<se;y++){let S=(le[y]-128)*be*.8;E.lineTo(c,S),c+=r}E.lineTo(I.width,0),E.closePath(),E.fillStyle="rgba(128,128,255,0.4)",E.fill();break}default:break}}if(!m.statsObserver){const r=new MutationObserver(()=>{const c=Hn();c!==Ae&&(Ae=c,Ae&&(mt=Vn(Ae)))});r.observe(document.body,{childList:!0,subtree:!0,attributes:!0}),m.statsObserver=r}fe(),m.statsIntervalId||(m.statsIntervalId=setInterval(()=>{const r=Date.now(),c=(r-Rt)/1e3;document.visibilityState==="visible"&&(Re+=c),Ae&&!Ae.paused&&(mt==="video"?qe+=c:mt==="shorts"&&(Ue+=c)),Rt=r,GM_setValue(ve.USAGE,Re),GM_setValue(ve.VIDEO,qe),GM_setValue(ve.SHORTS,Ue),go()},Do)),go(),m.settingsLoaded&&!Se&&We()}let ao=!0;function Et(){const e=p(".style-scope .ytd-watch-metadata"),t=p("#contents");e!=null&&ao&&(ao=!1,(e.offsetWidth||e.offsetHeight||e.getClientRects().length||t!=null)&&e.insertAdjacentHTML("beforebegin",Jt));const o=p(".formulariodescarga"),n=p(".formulariodescargaaudio"),a=p(".btn1"),l=p(".btn2"),s=p(".btn3"),d=p(".selectcalidades"),u=p(".selectcalidadesaudio");[o,n].forEach(b=>{b&&b.dataset.ytToolsPreventDefault!=="1"&&(b.addEventListener("click",g=>g.preventDefault()),b.dataset.ytToolsPreventDefault="1")}),d&&d.dataset.ytToolsBound!=="1"&&(d.dataset.ytToolsBound="1",d.addEventListener("change",b=>{const g=b.target.value;if(!g)return;const A=i("descargando"),_=A.querySelector(".download-text"),z=A.querySelector(".download-quality"),F=A.querySelector(".download-btn"),G=A.querySelector(".retry-btn"),ae=A.querySelector(".progress-container");A.classList.add("video"),A.classList.remove("ocultarframe"),_.textContent=`Download ${g.toUpperCase()} And Please Wait...`,z.textContent=`${g}p`,F.style.display="block",G.style.display="none",ae.style.display="none",A.dataset.quality=g,A.dataset.type="video"})),u&&u.dataset.ytToolsBound!=="1"&&(u.dataset.ytToolsBound="1",u.addEventListener("change",b=>{const g=b.target.value;if(!g)return;const A=i("descargandomp3"),_=A.querySelector(".download-text"),z=A.querySelector(".download-quality"),F=A.querySelector(".download-btn"),G=A.querySelector(".retry-btn"),ae=A.querySelector(".progress-container");A.classList.add("audio"),A.classList.remove("ocultarframeaudio"),_.textContent=`Download ${g.toUpperCase()} And Please Wait...`,z.textContent=g.toUpperCase(),F.style.display="block",G.style.display="none",ae.style.display="none",A.dataset.quality=g,A.dataset.type="audio"})),s&&s.dataset.ytToolsBound!=="1"&&(s.dataset.ytToolsBound="1",s.addEventListener("click",()=>{d?.classList.add("ocultarframe"),u?.classList.add("ocultarframeaudio");const b=i("descargando"),g=i("descargandomp3");b&&(b.classList.add("ocultarframe"),b.classList.remove("video","audio","completed"),b.removeAttribute("data-quality"),b.removeAttribute("data-type"),b.removeAttribute("data-downloading"),b.removeAttribute("data-url-opened"),b.removeAttribute("data-last-download-url"),b.querySelector?.(".download-again-btn")?.style&&(b.querySelector(".download-again-btn").style.display="none")),g&&(g.classList.add("ocultarframeaudio"),g.classList.remove("video","audio","completed"),g.removeAttribute("data-quality"),g.removeAttribute("data-type"),g.removeAttribute("data-downloading"),g.removeAttribute("data-url-opened"),g.removeAttribute("data-last-download-url"),g.querySelector?.(".download-again-btn")?.style&&(g.querySelector(".download-again-btn").style.display="none")),o?.classList.add("ocultarframe"),n?.classList.add("ocultarframe"),o?.reset(),n?.reset()})),m.downloadClickHandlerInitialized||(m.downloadClickHandlerInitialized=!0,document.addEventListener("click",b=>{const g=b.target;if(!(g instanceof Element))return;if(g.closest("#yt-dl-history-toggle")){Eo();return}if(g.closest("#yt-dl-tour-toggle")){Ht();return}if(g.closest(".yt-dl-history-clear")){Mo();return}const A=g.closest(".yt-dl-history-open");if(A){const ae=A.getAttribute("data-url");ae&&window.open(ae);return}const _=g.closest(".download-btn")||g.closest(".retry-btn")||g.closest(".progress-retry-btn")||g.closest(".download-again-btn");if(!_)return;const z=_.closest(".download-container");if(!z)return;const F=z.dataset.quality,G=z.dataset.type;if(_.classList.contains("download-again-btn")){const ae=z.dataset.lastDownloadUrl;ae&&window.open(ae);return}!F||!G||(_.classList.contains("progress-retry-btn")&&(z.dataset.downloading="false",z.dataset.urlOpened="false",z.dataset.lastDownloadUrl="",z.classList.remove("completed"),z.querySelector?.(".download-again-btn")?.style&&(z.querySelector(".download-again-btn").style.display="none")),Po(F,z))}));try{tt(),_o()}catch{}a&&a.dataset.ytToolsBound!=="1"&&(a.dataset.ytToolsBound="1",a.addEventListener("click",()=>{d?.classList.remove("ocultarframe"),u?.classList.add("ocultarframeaudio");const b=i("descargando"),g=i("descargandomp3");b&&(b.classList.add("ocultarframe"),b.classList.remove("video","audio","completed"),b.removeAttribute("data-quality"),b.removeAttribute("data-type"),b.removeAttribute("data-downloading"),b.removeAttribute("data-url-opened")),g&&(g.classList.add("ocultarframeaudio"),g.classList.remove("video","audio","completed"),g.removeAttribute("data-quality"),g.removeAttribute("data-type"),g.removeAttribute("data-downloading"),g.removeAttribute("data-url-opened")),o?.classList.remove("ocultarframe"),o.style.display="",n?.classList.add("ocultarframe"),o?.reset(),n?.reset()})),l&&l.dataset.ytToolsBound!=="1"&&(l.dataset.ytToolsBound="1",l.addEventListener("click",()=>{u?.classList.remove("ocultarframeaudio"),d?.classList.add("ocultarframe");const b=i("descargando"),g=i("descargandomp3");b&&(b.classList.add("ocultarframe"),b.classList.remove("video","audio","completed"),b.removeAttribute("data-quality"),b.removeAttribute("data-type"),b.removeAttribute("data-downloading"),b.removeAttribute("data-url-opened")),g&&(g.classList.add("ocultarframeaudio"),g.classList.remove("video","audio","completed"),g.removeAttribute("data-quality"),g.removeAttribute("data-type"),g.removeAttribute("data-downloading"),g.removeAttribute("data-url-opened")),n?.classList.remove("ocultarframe"),n.style.display="",o?.classList.add("ocultarframe"),n?.reset(),o?.reset()}));const v=p("#imagen"),h=p("#eyes");function w(){const b=p(".buffer_video");b&&(b.dataset.listenerAdded||(b.addEventListener("click",()=>{const g=p("video.video-stream.html5-main-video");if(!g){console.log("No se encontr\xF3 el video en la p\xE1gina.");return}const A=new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0});g.dispatchEvent(A),setTimeout(()=>{const _=p("body > div.ytp-popup.ytp-contextmenu > div > div > div:nth-child(7)");_?_.click():console.log("Opci\xF3n no encontrada, intenta aumentar el tiempo de espera.")},1e3)}),b.dataset.listenerAdded="true"))}w();let f=0;const x=p("#repeatvideo"),P=p(".icon-tabler-repeat"),N=p("#movie_player > div.html5-video-container > video");x!=null&&(x.onclick=()=>{if(p("#cinematics > div")!=null||N!=null)switch(f+=1,f){case 1:document.querySelector("#movie_player > div.html5-video-container > video")?.setAttribute("loop","true"),P.innerHTML=`  <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-repeat-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                    <path d="M4 12v-3c0 -1.336 .873 -2.468 2.08 -2.856m3.92 -.144h10m-3 -3l3 3l-3 3"></path>
                    <path d="M20 12v3a3 3 0 0 1 -.133 .886m-1.99 1.984a3 3 0 0 1 -.877 .13h-13m3 3l-3 -3l3 -3"></path>
                    <path d="M3 3l18 18"></path>
                 </svg> `;break;case 2:f=0,document.querySelector("#movie_player > div.html5-video-container > video")?.removeAttribute("loop"),P.innerHTML=` <svg  xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-repeat" width="24"
                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                    stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                    <path d="M4 12v-3a3 3 0 0 1 3 -3h13m-3 -3l3 3l-3 3"></path>
                    <path d="M20 12v3a3 3 0 0 1 -3 3h-13m3 3l-3 -3l3 -3"></path>
                  </svg>`;break}});const O=p("#cinematics > div");O!=null&&(O.style="position: fixed; inset: 0px; pointer-events: none; transform: scale(1.5, 2)");const ne=p("#reset_button");ne?.addEventListener("click",function(){localStorage.getItem("colores")!=null&&(localStorage.removeItem("colores"),p("#ojosprotect").style.backgroundColor="transparent",setTimeout(()=>{location.reload()},400))}),v!=null&&(v.onclick=()=>{if(p("#cinematics > div")!=null||N!=null){let g=new URLSearchParams(window.location.search).get("v");const A=`https://i.ytimg.com/vi/${g}/maxresdefault.jpg`;fetch(A).then(_=>{if(!_.ok)throw new Error(`HTTP error! Status: ${_.status}`);return _.blob()}).then(_=>{if(_.size/1024>=20){window.open(`https://i.ytimg.com/vi/${g}/maxresdefault.jpg`,"popUpWindow","height=500,width=400,left=100,top=100,resizable=yes,scrollbars=yes,toolbar=yes,menubar=no,location=no,directories=no, status=yes");const F=URL.createObjectURL(_),G=ce("a");G.href=F;const ae=p("h1.style-scope.ytd-watch-metadata").innerText;G.download=`${ae}_maxresdefault.jpg`,G.click(),URL.revokeObjectURL(F)}else console.log("La imagen no excede los 20 KB. No se descargar\xE1.")}).catch(_=>{alert("No found image"),console.error("Error al obtener la imagen:",_)})}});const q=i("background_image"),ge=p("ytd-app"),fe=localStorage.getItem("backgroundImage");fe&&(ge.style=`
        background-size: cover;
        background-position: center;
        background-attachment: fixed;
 
        background-image: url(${fe}) !important`),q.addEventListener("change",b=>{const g=b.target.files[0];if(g){const A=new FileReader;A.onload=function(_){const z=_.target.result;localStorage.setItem("backgroundImage",z),ge.style.backgroundImage=`url(${z})`},A.readAsDataURL(g)}});const C=p(".external_link");C!=null&&(C.onclick=()=>{const b=new URLSearchParams(window.location.search);let g;g=b.get("v"),window.open(`https://ssyoutube.com/watch?v=${g}&t=2s`,"popUpWindow","height=800,width=1000,left=50%,top=100,resizable=no,scrollbars=yes,toolbar=no,menubar=yes,location=no,directories=yes, status=no")});const k=p(".view_external_link");k!=null&&(k.onclick=()=>{p("video").click();const b=new URLSearchParams(window.location.search);let g;g=b.get("v"),window.open(`https://www.youtube.com/embed/${g}?rel=0&controls=2&color=white&iv_load_policy=3&showinfo=0&modestbranding=1&autoplay=1`)});const D=p(".video_picture_to_picture");D!=null&&(D.onclick=()=>{const b=p("video");"pictureInPictureEnabled"in document?document.pictureInPictureElement||b.requestPictureInPicture().then(()=>{}).catch(g=>{console.error("Error al activar el modo Picture-in-Picture:",g)}):alert("Picture-in-Picture not supported")},h?.addEventListener("input",function(){(p("#cinematics > div")!=null||N!=null)&&(p("#ojosprotect").style.backgroundColor=h.value)}),clearInterval(Et));const Y=p(".checked_updates");Y!=null&&(Y.onclick=()=>{window.open("https://update.greasyfork.org/scripts/460680/Youtube%20Tools%20All%20in%20one%20local%20download%20mp3%20mp4%20HIGT%20QUALITY%20return%20dislikes%20and%20more.user.js")});const ee=p(".screenshot_video");if(ee!=null)ee.onclick=()=>{const b=p("video"),g=ce("canvas");g.width=b.videoWidth,g.height=b.videoHeight,g.getContext("2d").drawImage(b,0,0,g.width,g.height);const _=g.toDataURL("image/png"),z=ce("a");z.href=_;const F=p("h1.style-scope.ytd-watch-metadata").innerText;z.download=`${b.currentTime.toFixed(0)}s_${F}.png`,z.click()};else{const b=p(".containerButtons");b!=null&&(b.innerHTML="")}clearInterval(Et)}console.log("Script en ejecuci\xF3n by: DeveloperMDCM"),console.log(`%cYoutube Tools Extension NEW UI
%cRun %c(v2.5.7)
By: DeveloperMDCM.`,"color: #F00; font-size: 24px; font-family: sans-serif;","font-size: 14px; font-family: monospace;","color: #00aaff; font-size: 16px; font-family: sans-serif;"),localStorage.getItem("notification-developerMDCM")||(j("info","Youtube Tools by: DeveloperMDCM :)"),localStorage.setItem("notification-developerMDCM",!0)),W("input").forEach(e=>{e.addEventListener("change",Ze),e.type==="range"&&e.addEventListener("change",()=>{Mt(),Ze()})});function _t(e){const t=i(e);t&&t.dataset.ytToolsBound!=="1"&&(t.dataset.ytToolsBound="1",t.addEventListener("change",()=>{try{We()}catch(o){console.error("saveSettings error:",o)}Ze()}))}_t("select-video-qualitys-select"),_t("select-languages-comments-select"),_t("select-wave-visualizer-select"),i("export-config").addEventListener("click",()=>{const e=GM_getValue("ytSettingsMDCM","{}");i("config-data").value=e;const t=e;try{JSON.parse(t),GM_setValue("ytSettingsMDCM",t),setTimeout(()=>{j("success","Configuration export successfully!")},1e3)}catch{j("error","Invalid configuration data. Please check and try again.")}}),i("import-config").addEventListener("click",()=>{const e=i("config-data").value;try{JSON.parse(e),GM_setValue("ytSettingsMDCM",e),setTimeout(()=>{j("success","Configuration imported successfully!"),window.location.reload()},1e3),window.location.reload()}catch{j("error","Invalid configuration data. Please check and try again.")}}),oe.style.display="none";function bn(e,t){const o=setInterval(()=>{p(e)&&(clearInterval(o),t())},100)}i("wave-visualizer-toggle").addEventListener("change",()=>{p("#wave-visualizer-toggle").checked?j("success","Wave visualizer enabled"):(ye(),j("success","Wave visualizer disabled realod page"),setTimeout(()=>{window.location.reload()},1e3))});const ro=i("cinematic-lighting-toggle");ro&&ro.addEventListener("change",()=>{const e=p("#cinematic-lighting-toggle"),t=p("#sync-cinematic-toggle"),o=i("cinematics");e.checked?j("success","Cinematic mode enabled"):j("success","Cinematic mode disabled"),t.checked?setTimeout(()=>{st()},300):o&&(o.style.display=e.checked?"block":"none")});const io=i("sync-cinematic-toggle");io&&io.addEventListener("change",()=>{const e=p("#sync-cinematic-toggle"),t=p("#cinematic-lighting-toggle"),o=i("cinematics");e.checked?(j("success","Sync with YouTube enabled"),t.checked&&setTimeout(()=>{st()},500)):(j("success","Sync with YouTube disabled"),o&&(o.style.display=t.checked?"block":"none"))}),bn("ytd-topbar-menu-button-renderer",()=>{fn(),oo(),setTimeout(Oo,3e3)}),document.addEventListener("fullscreenchange",()=>{document.fullscreenElement!==null?ye():He()}),document.addEventListener("yt-navigate-finish",()=>{document.location.href.includes("watch")||ye(),Ze(),document.location.href.includes("youtube.com")&&(document.location.href.includes("youtube.com/watch")?[300,600,1200,2200,3500].forEach(e=>setTimeout(()=>{$e(),Be(),Wo()},e)):[300,700,1500,2800].forEach(e=>setTimeout(()=>{$e(),Be()},e)))}),GM_registerMenuCommand("Update Script by: DeveloperMDCM",function(){window.open("https://update.greasyfork.org/scripts/460680/Youtube%20Tools%20All%20in%20one%20local%20download%20mp3%20mp4%20HIGT%20QUALITY%20return%20dislikes%20and%20more.user.js","_blank")});const so=i("background_image"),we=i("background-image-preview"),xe=i("remove-background-image"),lo=localStorage.getItem("backgroundImage");lo?(we.style.backgroundImage=`url(${lo})`,we.classList.add("has-image"),xe.style.display="flex"):(we.style.backgroundImage="",we.classList.remove("has-image"),xe.style.display="none"),we.addEventListener("click",e=>{e.target!==xe&&so.click()}),so.addEventListener("change",e=>{const t=e.target.files[0];if(!t)return;const o=new FileReader;o.onload=function(n){const a=n.target.result;we.style.backgroundImage=`url(${a})`,we.classList.add("has-image"),localStorage.setItem("backgroundImage",a),xe.style.display="flex"},o.readAsDataURL(t)}),xe&&xe.dataset.ytToolsBound!=="1"&&(xe.dataset.ytToolsBound="1",xe.addEventListener("click",e=>{e.preventDefault(),e.stopPropagation(),e.isTrusted!==!1&&(we.style.backgroundImage="",we.classList.remove("has-image"),localStorage.removeItem("backgroundImage"),xe.style.display="none")}));const T={panelOpen:!1,tracks:[],cues:[],text:"",videoId:null,langIndex:0,translate:"",withTimestamps:!0,loading:!1,resolved:!1,fetchToken:0};function co(){try{if(typeof unsafeWindow<"u"&&unsafeWindow)return unsafeWindow}catch{}return typeof window<"u"?window:null}function uo(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function yn(e){const t=e?.name;return t?.simpleText?t.simpleText:Array.isArray(t?.runs)?t.runs.map(o=>o.text||"").join("").trim():e?.languageCode||"Unknown"}function vn(e,t){const o=e.indexOf(t);if(o===-1)return null;const n=e.indexOf("{",o);if(n===-1)return null;let a=0,l=!1,s=!1;for(let d=n;d<e.length;d++){const u=e[d];if(l){s?s=!1:u==="\\"?s=!0:u==='"'&&(l=!1);continue}if(u==='"')l=!0;else if(u==="{")a++;else if(u==="}"&&(a--,a===0))return e.slice(n,d+1)}return null}async function po(){const e=co();try{if(e&&e.ytInitialPlayerResponse)return e.ytInitialPlayerResponse}catch{}const t=await fetch(window.location.href,{credentials:"include"});if(!t.ok)throw new Error(`HTTP ${t.status}`);const o=await t.text(),n=vn(o,"ytInitialPlayerResponse");if(!n)throw new Error("Player response not found");return JSON.parse(n)}async function kn(e){const t={clientName:"ANDROID",clientVersion:"20.10.38",androidSdkVersion:30,hl:"en",gl:"US"};try{const n=co()?.ytcfg,a=n?.get?.("HL"),l=n?.get?.("GL");a&&(t.hl=a),l&&(t.gl=l)}catch{}const o=await fetch("https://www.youtube.com/youtubei/v1/player?prettyPrint=false",{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify({context:{client:t},videoId:e,contentCheckOk:!0,racyCheckOk:!0})});if(!o.ok)throw new Error(`HTTP ${o.status}`);return o.json()}async function wn(e){try{const t=await kn(e);if(Pt(t).length)return t;const o=await po();return Pt(o).length?o:t}catch(t){return console.warn("[Youtube Tools] innertube player failed, using page response",t),po()}}function Pt(e){const t=e?.captions?.playerCaptionsTracklistRenderer?.captionTracks;return Array.isArray(t)?t.filter(o=>o&&o.baseUrl):[]}function xn(e){const t=Math.max(0,Math.floor(Number(e)||0)),o=Math.floor(t/3600),n=Math.floor(t%3600/60),a=t%60,l=o>0?String(n).padStart(2,"0"):String(n);return`${o>0?`${o}:`:""}${l}:${String(a).padStart(2,"0")}`}function Cn(e){const t=Array.isArray(e?.events)?e.events:[],o=[];for(const n of t){if(!Array.isArray(n?.segs))continue;const a=n.segs.map(l=>l.utf8||"").join("").replace(/\s+/g," ").trim();a&&o.push({start:(Number(n.tStartMs)||0)/1e3,text:a})}return o}function fo(e){const t=new DOMParser().parseFromString(e,"text/xml");return Array.from(t.querySelectorAll("text")).map(o=>({start:parseFloat(o.getAttribute("start"))||0,text:(o.textContent||"").replace(/\s+/g," ").trim()})).filter(o=>o.text)}async function Sn(e,t){const o=new URL(e.baseUrl);o.searchParams.set("fmt","json3"),t&&o.searchParams.set("tlang",t);const n=await fetch(o.toString(),{credentials:"include"});if(!n.ok)throw new Error(`HTTP ${n.status}`);const a=n.headers.get("content-type")||"",l=await n.text();if(l.trim().startsWith("<"))return fo(l);try{const s=Cn(JSON.parse(l));if(s.length)return s}catch{}return a.includes("json")?[]:fo(l)}function Tn(e,t){if(!e||!e.length)return"";if(t)return e.map(n=>`[${xn(n.start)}] ${n.text}`).join(`
`);let o="";for(const n of e)o+=`${n.text} `,/[.!?。！？…]["')\]]?$/.test(n.text)&&(o+=`
`);return o=o.replace(/[ \t]+\n/g,`
`).replace(/\n{3,}/g,`

`).trim(),!o.includes(`
`)&&e.length>1&&(o=e.map(n=>n.text).join(" ")),o}function Mn(){const e=K()||"video";let t="";try{t=p("h1.style-scope.ytd-watch-metadata")?.innerText||"",t||(t=(document.title||"").replace(/\s*-\s*YouTube\s*$/,""))}catch{}return t=String(t).replace(/[\\/:*?"<>|]+/g," ").replace(/\s+/g," ").trim().slice(0,80),`${t||e} - transcript.txt`}function Ln(e){const t=new Blob([`\uFEFF${e}`],{type:"text/plain;charset=utf-8"}),o=URL.createObjectURL(t),n=ce("a");n.href=o,n.download=Mn(),document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(o),1500)}async function En(e){try{return await navigator.clipboard.writeText(e),!0}catch{const o=ce("textarea");o.value=e,o.setAttribute("readonly",""),o.style.cssText="position:fixed;left:-9999px;top:0;",document.body.appendChild(o),o.select();let n=!1;try{n=document.execCommand("copy")}catch{n=!1}return o.remove(),n}}function Ce(e,t){const o=i("yt-tr-status");o&&(o.textContent=e||"",o.dataset.kind=t||"")}function Dt(){const e=i("yt-tr-preview"),t=i("yt-tr-copy"),o=i("yt-tr-download"),n=Tn(T.cues,T.withTimestamps);T.text=n,e&&(e.textContent=n.length>8e3?`${n.slice(0,8e3)}
\u2026`:n);const a=!!n;t&&(t.disabled=!a),o&&(o.disabled=!a)}function At(){const e=i("yt-transcript-panel");if(!e)return;const t=T.tracks;if(!T.resolved){e.innerHTML=`
        <div class="yt-tr-header">
          <span class="yt-tr-title"><i class="fa-solid fa-align-left"></i> Transcript</span>
          <button type="button" class="yt-tr-close" id="yt-tr-close" title="Close">\u2715</button>
        </div>
        <div class="yt-tr-empty">Reading available captions\u2026</div>
      `,i("yt-tr-close")?.addEventListener("click",()=>Ye(!1));return}if(!t.length){e.innerHTML=`
        <div class="yt-tr-header">
          <span class="yt-tr-title"><i class="fa-solid fa-align-left"></i> Transcript</span>
          <button type="button" class="yt-tr-close" id="yt-tr-close" title="Close">\u2715</button>
        </div>
        <div class="yt-tr-empty">No captions / transcript available for this video.</div>
      `,i("yt-tr-close")?.addEventListener("click",()=>Ye(!1));return}const o=t.map((d,u)=>{const v=d.kind==="asr"?" (auto)":"";return`<option value="${u}">${uo(yn(d)+v)}</option>`}).join(""),n=Object.entries(Oe).map(([d,u])=>`<option value="${d}">${uo(u)}</option>`).join("");e.innerHTML=`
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
          <input type="checkbox" id="yt-tr-timestamps"${T.withTimestamps?" checked":""}>
          <span>Include timestamps</span>
        </label>
      </div>
      <div class="yt-tr-actions">
        <button type="button" class="yt-tr-btn" id="yt-tr-copy" disabled><i class="fa-solid fa-copy"></i> Copy</button>
        <button type="button" class="yt-tr-btn primary" id="yt-tr-download" disabled><i class="fa-solid fa-download"></i> Download .txt</button>
      </div>
      <div class="yt-tr-status" id="yt-tr-status"></div>
      <pre class="yt-tr-preview" id="yt-tr-preview"></pre>
    `,i("yt-tr-close")?.addEventListener("click",()=>Ye(!1));const a=i("yt-tr-lang"),l=i("yt-tr-translate"),s=i("yt-tr-timestamps");a&&(a.value=String(T.langIndex||0)),l&&(l.value=T.translate||""),a?.addEventListener("change",()=>{T.langIndex=Number(a.value)||0,It()}),l?.addEventListener("change",()=>{T.translate=l.value||"",It()}),s?.addEventListener("change",()=>{T.withTimestamps=!!s.checked,Dt()}),i("yt-tr-copy")?.addEventListener("click",async()=>{if(!T.text)return;const d=await En(T.text);Ce(d?"Transcript copied to clipboard":"Could not copy transcript",d?"ok":"error"),d&&j("success","Transcript copied")}),i("yt-tr-download")?.addEventListener("click",()=>{T.text&&(Ln(T.text),Ce("Transcript downloaded as .txt","ok"),j("success","Transcript downloaded"))})}async function It(){const e=T.tracks;if(!e.length)return;const t=++T.fetchToken,o=e[T.langIndex]||e[0],n=T.translate;T.loading=!0,Ce("Loading transcript\u2026","loading");try{const a=await Sn(o,n);if(t!==T.fetchToken)return;if(T.cues=a,T.loading=!1,!a.length)Ce("No transcript content for this language.","error");else{const l=`${a.length} segments${n?` \xB7 translated to ${Oe[n]||n}`:""}`;Ce(l,"ok")}Dt()}catch(a){if(t!==T.fetchToken)return;T.loading=!1,T.cues=[],Dt(),Ce("Could not load transcript. Try another language.","error"),console.warn("[Youtube Tools] transcript error",a)}}async function _n(e){if(!(T.videoId===e&&T.tracks.length)){T.videoId=e,T.tracks=[],T.cues=[],T.langIndex=0,T.translate="",T.text="",T.resolved=!1,At(),Ce("Reading available captions\u2026","loading");try{const t=await wn(e);if(T.videoId!==e)return;T.tracks=Pt(t),T.resolved=!0,At(),T.tracks.length?await It():Ce("No captions / transcript available for this video.","error")}catch(t){if(T.videoId!==e)return;T.resolved=!0,At(),Ce("Could not read captions for this video.","error"),console.warn("[Youtube Tools] transcript error",t)}}}function Ye(e){const t=i("yt-transcript-panel");if(t&&(m.transcriptPanelOpen=e==null?!m.transcriptPanelOpen:!!e,t.style.display=m.transcriptPanelOpen?"block":"none",m.transcriptPanelOpen)){const o=K();if(!o)return;_n(o),setTimeout(()=>t.scrollIntoView({behavior:"smooth",block:"nearest"}),50)}}function Pn(){if(!window.location.href.includes("youtube.com/watch")){j("info","Open a video to use the transcript tool");return}Ye()}(function(){m.transcriptClickHandlerInitialized||(m.transcriptClickHandlerInitialized=!0,document.addEventListener("click",t=>{const o=t.target;o instanceof Element&&o.closest("#yt-transcript-btn")&&(t.preventDefault(),t.stopPropagation(),Pn())}),document.addEventListener("yt-navigate-finish",()=>{const t=m.transcriptPanelOpen;T.videoId=null,T.tracks=[],T.cues=[],T.text="",T.resolved=!1;const o=i("yt-transcript-panel");if(!o)return;const n=window.location.href.includes("youtube.com/watch");t&&n?Ye(!0):(o.innerHTML="",o.style.display="none",m.transcriptPanelOpen=!1)}))})()})();
