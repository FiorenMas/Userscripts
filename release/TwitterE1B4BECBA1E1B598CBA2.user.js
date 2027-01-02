// ==UserScript==
// @name        Twitterᴾˡᵘˢ
// @namespace   https://github.com/Pixmi/twitter-plus
// @version     0.5.1
// @author      Pixmi
// @homepage    https://github.com/Pixmi/twitter-plus
// @supportURL  https://github.com/Pixmi/twitter-plus/issues
// @icon        https://www.google.com/s2/favicons?sz=64&domain=twitter.com
// @match       https://x.com/*
// @match       https://twitter.com/*
// @match       https://mobile.twitter.com/*
// @match       https://pbs.twimg.com/media/*
// @require     https://openuserjs.org/src/libs/sizzle/GM_config.js
// @grant       GM_setValue
// @grant       GM_getValue
// @grant       GM_addStyle
// @grant       GM_registerMenuCommand
// @license     MPL-2.0
// @noframes
// @compatible  Chrome
// @compatible  Firefox
// @downloadURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/TwitterE1B4BECBA1E1B598CBA2.user.js
// @updateURL https://raw.githubusercontent.com/FiorenMas/Userscripts/release/release/TwitterE1B4BECBA1E1B598CBA2.meta.js
// ==/UserScript==
GM_addStyle(`
iframe#twitter_plus_setting {
    max-width: 300px !important;
    max-height: 350px !important;
}
/* collapse instead of display: none, X's virtual list ignores rows without height and leaves a blank space. */
[data-twitter-plus-hidden] {
    height: 1px !important;
    min-height: 0 !important;
    padding: 0 !important;
    border: 0 !important;
    overflow: hidden !important;
    visibility: hidden !important;
}
/* legacy layout */
[data-testid="cellInnerDiv"][data-twitter-plus-hidden] {
    display: none !important;
}`),(function(){"use strict";const l=s=>{const a=s.match(/^https:\/\/pbs\.twimg\.com\/media\/([\w-]+)(?:\.(\w+))?/);if(!a)return!1;let i=a[2]||s.match(/[?&]format=(\w+)/)?.[1];return/^(jpg|jpeg|png|webp)$/.test(i)?(i=="webp"&&(i="jpg"),`https://pbs.twimg.com/media/${a[1]}.${i}?name=orig`):!1};if(location.hostname=="pbs.twimg.com"){const s=l(location.href);s&&s!=location.href&&location.replace(s)}else{const s=Number(GM_getValue("MAX_HASHTAGS",20)),a=GM_getValue("OUT_HASHTAGS","#tag1,#tag2").split(",").map(t=>t.trim()).filter(Boolean),i=GM_getValue("HIDE_ADS",!1),d=new WeakMap,p=new Set,u=t=>{const r=l(t.src);if(!r||p.has(r))return;const e=t.src,n=t.getAttribute("srcset");e==r&&(n===null||n==r)||(d.set(t,{src:e,srcset:n}),t.src=r,n!==null&&(t.srcset=r))},h=t=>{const r=d.get(t),e=l(t.src);!r||t.src!=e||(p.add(e),d.delete(t),t.src=r.src,r.srcset!==null&&(t.srcset=r.srcset))},A=i||s>0||a.length>0,S=t=>{const r=t.matches("article")?t:t.querySelector("article"),e=r?.wrappedJSObject||r,n=e&&Object.keys(e).find(c=>c.startsWith("__reactFiber$"));let o=n&&e[n];for(let c=0;o&&o.type!="li"&&c<12;c++){if(o.memoizedProps?.promotion)return!0;o=o.return}return!1},w=t=>{const r=Array.from(t.querySelectorAll('a[href^="/hashtag/"]'),e=>e.textContent.trim());return s>0&&r.length>=s?!0:r.some(e=>a.includes(e))},g=t=>t.closest('[data-testid="cellInnerDiv"]')||t.closest("[data-navigation-stop]")||t,f=t=>{t.toggleAttribute("data-twitter-plus-hidden",i&&S(t)||w(t))},m=(t,r)=>{if(t.nodeName=="IMG")return u(t);if(t.querySelectorAll("img").forEach(u),!!A){for(let e=t.closest("article");e;e=e.parentElement?.closest("article"))r.add(g(e));t.querySelectorAll("article").forEach(e=>r.add(g(e)))}},H=t=>{const r=new Set;for(const e of t){if(e.type=="attributes"){e.target.nodeName=="IMG"&&u(e.target);continue}for(const n of e.addedNodes)n.nodeType==Node.ELEMENT_NODE&&m(n,r)}r.forEach(f)};window.addEventListener("error",t=>{t.target.nodeName=="IMG"&&h(t.target)},!0),new MutationObserver(H).observe(document.body,{attributes:!0,attributeFilter:["src","srcset"],childList:!0,subtree:!0});const _=new Set;m(document.body,_),_.forEach(f),window.addEventListener("contextmenu",t=>{t.target.nodeName=="IMG"&&l(t.target.src)&&t.stopImmediatePropagation()},!0)}})();const loadSettings=()=>{config.set("MAX_HASHTAGS",GM_getValue("MAX_HASHTAGS",20)),config.set("OUT_HASHTAGS",GM_getValue("OUT_HASHTAGS","#tag1,#tag2")),config.set("HIDE_ADS",GM_getValue("HIDE_ADS",!1))};GM_registerMenuCommand("Setting",()=>{config.isOpen||(loadSettings(),config.open())});const config=new GM_config({id:"twitter_plus_setting",css:`
        #twitter_plus_setting_wrapper {
            height: 100%;
            display: flex;
            flex-direction: column;
        }
        #twitter_plus_setting_section_0 {
            flex: 1;
        }
        #twitter_plus_setting_buttons_holder {
            text-align: center;
        }
        .config_var {
            display: flex;
            flex-direction: column;
            margin-bottom: 1rem !important;
        }
        #twitter_plus_setting_HIDE_ADS_var {
            flex-direction: row;
            align-items: center;
        }
    `,title:"Remove Spam",fields:{MAX_HASHTAGS:{label:"When exceeding how many hashtags?",type:"number",title:"input 0 to disable",min:0,max:100,default:20},OUT_HASHTAGS:{label:"When containing which hashtags?",type:"textarea",title:"Must include # and separated by commas.",default:"#tag1,#tag2"},HIDE_ADS:{label:"[Experimental] Hide promoted tweets",type:"checkbox",title:"Reload the page after saving.",default:!1}},events:{init:()=>loadSettings(),save:()=>{GM_setValue("OUT_HASHTAGS",config.get("OUT_HASHTAGS")),GM_setValue("MAX_HASHTAGS",config.get("MAX_HASHTAGS")),GM_setValue("HIDE_ADS",config.get("HIDE_ADS")),config.close()}}});
