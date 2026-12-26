// ==UserScript==
// @name         Twitter image viewing enhancement
// @icon         https://twitter.com/favicon.ico
// @namespace    https://moe.best/
// @version      2.1.0
// @author       Jindai Kirin
// @include      https://x.com/*
// @include      https://twitter.com/*
// @license      MIT
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-end
// @downloadURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/Twitter20image20viewing20enhancement.user.js
// @updateURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/Twitter20image20viewing20enhancement.meta.js
// ==/UserScript==
(()=>{"use strict";let i=GM_getValue("enableDragToSwitch",!1);GM_registerMenuCommand("Drag to switch images",()=>{i=confirm(`Do you want to enable drag to switch images?
Current: ${i?"Enabled":"Disabled"}

Please refresh to take effect after modification.`),GM_setValue("enableDragToSwitch",i)}),i&&GM_addStyle("img{-webkit-user-drag:none}");const p=e=>document.querySelector(`button[aria-label] > svg[data-icon="${e}"]`)?.parentElement,s=e=>{const t=p(e);return t&&t.click(),!!t},n=e=>document.querySelector(e)?.click(),c=()=>s("icon-close-md")||n('div[role="presentation"] > button'),u=()=>s("icon-arrow-left")||n('data-testid="Carousel-NavLeft" > button'),d=()=>s("icon-arrow-right")||n('div[data-testid="Carousel-NavRight"] > button'),a=e=>e.tagName=="IMG"&&e.baseURI.includes("/photo/"),l=e=>e.classList.contains("cursor-zoom-in");if(window.addEventListener("wheel",({deltaY:e,target:t})=>{(a(t)||t.dataset.testid==="swipe-to-dismiss")&&(e<0?u():e>0&&d())},{capture:!0,passive:!0}),i){let e=0,t=0;window.addEventListener("mousedown",({clientX:r,clientY:o})=>{e=r,t=o},{capture:!0,passive:!0}),window.addEventListener("mouseup",({button:r,clientX:o,clientY:b,target:m})=>{if(r!==0||!a(m)||l(m))return;const[g,f]=[o-e,b-t].map(Math.abs),w=o-e;g<=10&&f<=10&&c(),f<=g&&(w>0?u():w<0&&d())},{capture:!0,passive:!0})}else document.addEventListener("click",e=>{!a(e.target)||l(e.target)||(c(),e.stopPropagation())},{capture:!0,passive:!0})})();
