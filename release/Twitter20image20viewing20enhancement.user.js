// ==UserScript==
// @name         Twitter image viewing enhancement
// @icon         https://twitter.com/favicon.ico
// @namespace    https://moe.best/
// @version      2.2.1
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
(()=>{"use strict";const i="twitter-image-viewing-enhance-settings",z=`
    #${i} {
      --twitter-settings-background: #ffffff;
      --twitter-settings-text: #0f1419;
      --twitter-settings-secondary-text: #536471;
      --twitter-settings-border: #eff3f4;
      --twitter-settings-hover: rgba(15, 20, 25, 0.1);
      --twitter-settings-accent: #1d9bf0;
      --twitter-settings-accent-hover: #1a8cd8;
      box-sizing: border-box;
      position: fixed;
      inset: 0;
      margin: auto;
      width: min(600px, calc(100vw - 32px));
      max-height: calc(100dvh - 32px);
      padding: 0;
      overflow: hidden;
      outline: none;
      user-select: none;
      color: var(--twitter-settings-text);
      background: var(--twitter-settings-background);
      border: 0;
      border-radius: 16px;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.2);
      font-family:
        -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color-scheme: light;
    }

    #${i}::backdrop {
      background: rgba(0, 0, 0, 0.4);
    }

    #${i}[data-theme='dark'] {
      --twitter-settings-background: #000000;
      --twitter-settings-text: #f7f9f9;
      --twitter-settings-secondary-text: #71767b;
      --twitter-settings-border: #2f3336;
      --twitter-settings-hover: rgba(247, 249, 249, 0.1);
      color-scheme: dark;
    }

    #${i} .twitter-settings__shell {
      display: flex;
      flex-direction: column;
      max-height: inherit;
    }

    #${i} .twitter-settings__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 64px;
      padding: 0 16px 0 24px;
      border-bottom: 1px solid var(--twitter-settings-border);
    }

    #${i} .twitter-settings__title {
      margin: 0;
      font-size: 20px;
      font-weight: 700;
      line-height: 24px;
    }

    #${i} .twitter-settings__icon-button {
      display: inline-grid;
      width: 36px;
      height: 36px;
      padding: 0;
      place-items: center;
      color: var(--twitter-settings-text);
      background: transparent;
      border: 0;
      border-radius: 9999px;
      cursor: pointer;
      font-size: 24px;
      font-family: TwitterChirp, monospace, math;
      line-height: 1;
    }

    #${i} .twitter-settings__icon-button:hover {
      background: var(--twitter-settings-hover);
    }

    #${i} .twitter-settings__icon-button:focus-visible {
      outline: 2px solid var(--twitter-settings-accent);
      outline-offset: 2px;
    }

    #${i} .twitter-settings__content {
      overflow-y: auto;
    }

    #${i} .twitter-settings__item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
      padding: 20px 24px;
      border-bottom: 1px solid var(--twitter-settings-border);
    }

    #${i} .twitter-settings__item:last-child {
      border-bottom: 0;
    }

    #${i} .twitter-settings__copy {
      min-width: 0;
    }

    #${i} .twitter-settings__item-title {
      margin: 0;
      color: var(--twitter-settings-text);
      font-size: 15px;
      font-weight: 700;
      line-height: 20px;
    }

    #${i} .twitter-settings__item-description {
      max-width: 460px;
      margin: 4px 0 0;
      color: var(--twitter-settings-secondary-text);
      font-size: 14px;
      line-height: 20px;
    }

    @media (max-width: 480px) {
      #${i} {
        width: calc(100vw - 16px);
        max-height: calc(100dvh - 16px);
        border-radius: 16px;
      }

      #${i} .twitter-settings__item {
        gap: 16px;
        padding: 18px 20px;
      }

      #${i} .twitter-settings__header {
        padding-left: 20px;
      }

    }

    twitter-image-switch {
      display: inline-flex;
      flex: 0 0 auto;
    }

    twitter-image-switch::part(button) {
      font-family: inherit;
    }
  `;let r=GM_getValue("enableDragToSwitch",!1),a=GM_getValue("closeZoomableImagesOnClick",!1),g=()=>{},c,l,d;class A extends HTMLElement{static get observedAttributes(){return["checked"]}connectedCallback(){this.shadowRoot||this.attachShadow({mode:"open"}),this.shadowRoot.querySelector("button")||(this.shadowRoot.innerHTML=`
          <style>
            :host {
              display: inline-flex;
            }

            button {
              position: relative;
              width: 44px;
              height: 24px;
              padding: 0;
              background: #71767b;
              border: 2px solid transparent;
              border-radius: 9999px;
              cursor: pointer;
              transition: background-color 120ms ease;
            }

            button::after {
              position: absolute;
              top: 2px;
              left: 2px;
              width: 16px;
              height: 16px;
              background: #ffffff;
              border-radius: 50%;
              content: '';
              transition: transform 120ms ease;
            }

            button:hover {
              background: #5c6368;
            }

            :host([checked]) button {
              background: #1d9bf0;
            }

            :host([checked]) button:hover {
              background: #1a8cd8;
            }

            :host([checked]) button::after {
              transform: translateX(20px);
            }

            button:focus-visible {
              outline: 2px solid #1d9bf0;
              outline-offset: 2px;
            }

            @media (prefers-reduced-motion: reduce) {
              button,
              button::after {
                transition: none;
              }
            }
          </style>
          <button type="button" role="switch" part="button"></button>
        `,this.shadowRoot.querySelector("button").addEventListener("click",()=>{this.checked=!this.checked,this.dispatchEvent(new Event("change",{bubbles:!0}))})),this.updateButton()}attributeChangedCallback(){this.updateButton()}get checked(){return this.hasAttribute("checked")}set checked(e){this.toggleAttribute("checked",!!e)}updateButton(){const e=this.shadowRoot?.querySelector("button");e&&(e.setAttribute("aria-checked",String(this.checked)),e.setAttribute("aria-label",this.getAttribute("aria-label")||"Toggle setting"))}}customElements.define("twitter-image-switch",A);const u=({icon:t,selector:e})=>t&&document.querySelector(`button[aria-label] > svg[data-icon="${t}"]`)?.parentElement||e&&document.querySelector(e)||null,w=()=>u({icon:"icon-close-md",selector:'div[role="presentation"] > button'})?.click(),f=()=>u({icon:"icon-arrow-left",selector:'data-testid="Carousel-NavLeft" > button'})?.click(),x=()=>u({icon:"icon-arrow-right",selector:'div[data-testid="Carousel-NavRight"] > button'})?.click(),h=()=>location.pathname.includes("/photo/")||location.pathname.includes("/video/"),v='img[src^="https://pbs.twimg.com/"]',_='video[poster^="https://pbs.twimg.com/"]',m=t=>t instanceof HTMLElement&&t.matches(v),k=t=>t instanceof HTMLElement&&t.matches(`${_}+div>button`),R=t=>t instanceof HTMLElement&&!!t.querySelector(`${v},${_}`),q=t=>t.classList.contains("cursor-zoom-in"),y=t=>a||!q(t),V=({deltaY:t,target:e})=>{!e||!h()||(m(e)||k(e)||R(e))&&(t<0?f():t>0&&x())},S=t=>{const{target:e}=t;!e||!h()||!m(e)||y(e)&&(w(),t.preventDefault(),t.stopPropagation())};let p=0,I=0;const C=({button:t,clientX:e,clientY:s})=>{t===0&&(p=e,I=s)},E=t=>{const{button:e,clientX:s,clientY:o,target:n}=t;if(e!==0||!n||!h())return;const M=k(n);if(!(M||m(n)))return;const[D,G]=[s-p,o-I].map(Math.abs),O=s-p;if(D<=10&&G<=10){if(M||!y(n))return;w(),t.preventDefault(),t.stopPropagation();return}G<=D&&(O>0?f():O<0&&x())},L=t=>{t&&!c&&(c=GM_addStyle("img{-webkit-user-drag:none}")),c&&(c.sheet?c.sheet.disabled=!t:c.disabled=!t)},$=t=>{t&&!l&&(l=GM_addStyle("img.cursor-zoom-in{cursor: default}")),l&&(l.sheet?l.sheet.disabled=!t:l.disabled=!t)},b=()=>{if(g(),r){window.addEventListener("mousedown",C,{capture:!0,passive:!0}),window.addEventListener("mouseup",E,{capture:!0,passive:!1}),g=()=>{window.removeEventListener("mousedown",C,!0),window.removeEventListener("mouseup",E,!0)};return}document.addEventListener("click",S,{capture:!0,passive:!1}),g=()=>{document.removeEventListener("click",S,!0)}},T=t=>{const e=t.match(/\d+/g)?.slice(0,3).map(Number);if(!e||e.length!==3)return!1;const[s,o,n]=e;return s*.299+o*.587+n*.114<128},Z=()=>{if(getComputedStyle(document.documentElement).colorScheme==="dark")return!0;const e=getComputedStyle(document.body).backgroundColor;return T(e!=="rgba(0, 0, 0, 0)"?e:getComputedStyle(document.documentElement).backgroundColor)},B=()=>{GM_addStyle(z);const t=document.createElement("dialog");t.id=i,t.tabIndex=-1,Z()&&(t.dataset.theme="dark"),t.setAttribute("aria-labelledby",`${i}-title`),t.innerHTML=`
      <div class="twitter-settings__shell">
        <header class="twitter-settings__header">
          <h2 class="twitter-settings__title" id="${i}-title">Settings</h2>
          <button
            aria-label="Close settings"
            class="twitter-settings__icon-button"
            data-close-settings
            type="button"
          >
            <span aria-hidden="true">\xD7</span>
          </button>
        </header>
        <div class="twitter-settings__content">
          <div class="twitter-settings__item">
            <div class="twitter-settings__copy">
              <h3 class="twitter-settings__item-title">Drag to switch images</h3>
              <p class="twitter-settings__item-description">
                Drag an image to switch between photos.
              </p>
            </div>
            <twitter-image-switch
              aria-label="Drag to switch images"
              data-setting="enableDragToSwitch"
            ></twitter-image-switch>
          </div>
          <div class="twitter-settings__item">
            <div class="twitter-settings__copy">
              <h3 class="twitter-settings__item-title">Close zoomable images on click</h3>
              <p class="twitter-settings__item-description">
                Overrides the default click-to-zoom behavior.
              </p>
            </div>
            <twitter-image-switch
              aria-label="Close zoomable images on click"
              data-setting="closeZoomableImagesOnClick"
            ></twitter-image-switch>
          </div>
        </div>
      </div>
    `,document.body.append(t);const e=()=>t.close();return t.querySelectorAll("[data-close-settings]").forEach(s=>{s.addEventListener("click",e)}),t.addEventListener("click",s=>{s.target===t&&e()}),t.addEventListener("change",s=>{const o=s.target,n=o?.dataset?.setting;n==="enableDragToSwitch"&&(r=o.checked,GM_setValue("enableDragToSwitch",r),L(r),b()),n==="closeZoomableImagesOnClick"&&(a=o.checked,GM_setValue("closeZoomableImagesOnClick",a),$(a),b())}),{dialog:t,sync(){t.querySelector('[data-setting="enableDragToSwitch"]').checked=r,t.querySelector('[data-setting="closeZoomableImagesOnClick"]').checked=a}}},H=()=>{d||(d=B()),d.sync(),d.dialog.open||(d.dialog.showModal(),d.dialog.focus({preventScroll:!0}))};L(r),$(a),b(),window.addEventListener("wheel",V,{capture:!0,passive:!0}),GM_registerMenuCommand("Settings",H)})();
