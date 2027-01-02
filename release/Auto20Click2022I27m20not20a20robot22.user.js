// ==UserScript==
// @name         Auto Click "I'm not a robot"
// @namespace    http://tampermonkey.net/
// @version      0.9.1
// @author       JJJ
// @match        *://*/*
// @icon         https://pngimg.com/uploads/robot/robot_PNG96.png
// @grant        none
// @license      MIT
// @downloadURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/Auto20Click2022I27m20not20a20robot22.user.js
// @updateURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/Auto20Click2022I27m20not20a20robot22.meta.js
// ==/UserScript==
(function(){"use strict";const n="aria-checked";function o(e){return e.offsetParent===null}const i={findCheckboxElement(){return document.querySelector(".recaptcha-checkbox-border")||document.querySelector('[role="checkbox"][aria-labelledby="recaptcha-anchor-label"]')},solve(){const e=this.findCheckboxElement();e&&!o(e)&&e.getAttribute(n)!=="true"&&e.click()}},s={findCallbackFunction(){if(typeof ___grecaptcha_cfg<"u"){const e=Object.keys(___grecaptcha_cfg.clients).filter(c=>c!=="load");for(const c of e){const t=___grecaptcha_cfg.clients[c];if(t&&typeof t.hl?.l?.callback=="function")return t.hl.l.callback}}return null},solve(){const e=this.findCallbackFunction();typeof e=="function"&&e()}},u={findEnterpriseCheckboxElement(){return document.querySelector(".enterprise-checkbox")||document.querySelector('[aria-labelledby="recaptcha-accessible-status"]')},solve(){const e=this.findEnterpriseCheckboxElement();e&&!o(e)&&e.getAttribute(n)!=="true"&&e.click()}},d={findCheckboxElement(){return document.querySelector(".hcaptcha-checkbox")||document.querySelector('[aria-labelledby="hcaptcha-anchor-label"]')},solve(){const e=this.findCheckboxElement();e&&!o(e)&&e.getAttribute(n)!=="true"&&e.click()}},r={solve(){i.solve(),s.solve(),u.solve(),d.solve()}};function l(){new MutationObserver(c=>{for(const t of c)t.type==="childList"&&t.addedNodes.length>0&&r.solve()}).observe(document.body,{childList:!0,subtree:!0})}function a(){r.solve(),setInterval(()=>{r.solve()},1e3)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{l(),a()}):(l(),a());const b=navigator.userAgent.toLowerCase(),h=["chrome","edg","brave","firefox"].some(e=>b.includes(e));console.log(h?"Running on a compatible browser":"Running on an unsupported browser")})();
