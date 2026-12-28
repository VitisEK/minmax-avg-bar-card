/*! Project source is available under GPL-3.0-only at https://github.com/VitisEK/minmax-avg-bar-card/tree/1.3.7

Bundled packages: lit, lit-html, lit-element, @lit/reactive-element

BSD 3-Clause License

Copyright (c) 2017 Google LLC. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
var t=globalThis,e=t=>t,s=t.trustedTypes,i=s?s.createPolicy("lit-html",{createHTML:t=>t}):void 0,r="$lit$",o=`lit$${Math.random().toFixed(9).slice(2)}$`,n="?"+o,a=`<${n}>`,l=document,h=()=>l.createComment(""),c=t=>null===t||"object"!=typeof t&&"function"!=typeof t,d=Array.isArray,u="[ \t\n\f\r]",p=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,g=RegExp(`>|${u}(?:([^\\s"'>=/]+)(${u}*=${u}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),f=/'/g,b=/"/g,y=/^(?:script|style|textarea|title)$/i,v=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),$=v(1),x=v(2),w=(v(3),Symbol.for("lit-noChange")),S=Symbol.for("lit-nothing"),A=new WeakMap,k=l.createTreeWalker(l,129);function E(t,e){if(!d(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==i?i.createHTML(e):e}var C=class t{constructor({strings:e,_$litType$:i},l){let c;this.parts=[];let d=0,u=0;const v=e.length-1,$=this.parts,[x,w]=((t,e)=>{const s=t.length-1,i=[];let n,l=2===e?"<svg>":3===e?"<math>":"",h=p;for(let e=0;e<s;e++){const s=t[e];let c,d,u=-1,v=0;for(;v<s.length&&(h.lastIndex=v,d=h.exec(s),null!==d);)v=h.lastIndex,h===p?"!--"===d[1]?h=_:void 0!==d[1]?h=m:void 0!==d[2]?(y.test(d[2])&&(n=RegExp("</"+d[2],"g")),h=g):void 0!==d[3]&&(h=g):h===g?">"===d[0]?(h=n??p,u=-1):void 0===d[1]?u=-2:(u=h.lastIndex-d[2].length,c=d[1],h=void 0===d[3]?g:'"'===d[3]?b:f):h===b||h===f?h=g:h===_||h===m?h=p:(h=g,n=void 0);const $=h===g&&t[e+1].startsWith("/>")?" ":"";l+=h===p?s+a:u>=0?(i.push(c),s.slice(0,u)+r+s.slice(u)+o+$):s+o+(-2===u?e:$)}return[E(t,l+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]})(e,i);if(this.el=t.createElement(x,l),k.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(c=k.nextNode())&&$.length<v;){if(1===c.nodeType){if(c.hasAttributes())for(const t of c.getAttributeNames())if(t.endsWith(r)){const e=w[u++],s=c.getAttribute(t).split(o),i=/([.?@])?(.*)/.exec(e);$.push({type:1,index:d,name:i[2],strings:s,ctor:"."===i[1]?N:"?"===i[1]?D:"@"===i[1]?O:T}),c.removeAttribute(t)}else t.startsWith(o)&&($.push({type:6,index:d}),c.removeAttribute(t));if(y.test(c.tagName)){const t=c.textContent.split(o),e=t.length-1;if(e>0){c.textContent=s?s.emptyScript:"";for(let s=0;s<e;s++)c.append(t[s],h()),k.nextNode(),$.push({type:2,index:++d});c.append(t[e],h())}}}else if(8===c.nodeType)if(c.data===n)$.push({type:2,index:d});else{let t=-1;for(;-1!==(t=c.data.indexOf(o,t+1));)$.push({type:7,index:d}),t+=o.length-1}d++}}static createElement(t,e){const s=l.createElement("template");return s.innerHTML=t,s}};function M(t,e,s=t,i){if(e===w)return e;let r=void 0!==i?s._$Co?.[i]:s._$Cl;const o=c(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=r:s._$Cl=r),void 0!==r&&(e=M(t,r._$AS(t,e.values),r,i)),e}var P=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??l).importNode(e,!0);k.currentNode=i;let r=k.nextNode(),o=0,n=0,a=s[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new I(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new U(r,this,t)),this._$AV.push(e),a=s[++n]}o!==a?.index&&(r=k.nextNode(),o++)}return k.currentNode=l,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},I=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=M(this,t,e),c(t)?t===S||null==t||""===t?(this._$AH!==S&&this._$AR(),this._$AH=S):t!==this._$AH&&t!==w&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>d(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==S&&c(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=C.createElement(E(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new P(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=A.get(t.strings);return void 0===e&&A.set(t.strings,e=new C(t)),e}k(e){d(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let i,r=0;for(const o of e)r===s.length?s.push(i=new t(this.O(h()),this.O(h()),this,this.options)):i=s[r],i._$AI(o),r++;r<s.length&&(this._$AR(i&&i._$AB.nextSibling,r),s.length=r)}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);t!==this._$AB;){const s=e(t).nextSibling;e(t).remove(),t=s}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}},T=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,r){this.type=1,this._$AH=S,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=r,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=S}_$AI(t,e=this,s,i){const r=this.strings;let o=!1;if(void 0===r)t=M(this,t,e,0),o=!c(t)||t!==this._$AH&&t!==w,o&&(this._$AH=t);else{const i=t;let n,a;for(t=r[0],n=0;n<r.length-1;n++)a=M(this,i[s+n],e,n),a===w&&(a=this._$AH[n]),o||=!c(a)||a!==this._$AH[n],a===S?t=S:t!==S&&(t+=(a??"")+r[n+1]),this._$AH[n]=a}o&&!i&&this.j(t)}j(t){t===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},N=class extends T{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===S?void 0:t}},D=class extends T{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==S)}},O=class extends T{constructor(t,e,s,i,r){super(t,e,s,i,r),this.type=5}_$AI(t,e=this){if((t=M(this,t,e,0)??S)===w)return;const s=this._$AH,i=t===S&&s!==S||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,r=t!==S&&(s===S||i);i&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},U=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t)}},H=t.litHtmlPolyfillSupport;H?.(C,I),(t.litHtmlVersions??=[]).push("3.3.3");var F=1,R=t=>(...e)=>({_$litDirective$:t,values:e}),z=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,s){this._$Ct=t,this._$AM=e,this._$Ci=s}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}},L={},B=R(class extends z{constructor(){super(...arguments),this.ot=L}render(t,e){return e()}update(t,[e,s]){if(Array.isArray(e)){if(Array.isArray(this.ot)&&this.ot.length===e.length&&e.every((t,e)=>t===this.ot[e]))return w}else if(this.ot===e)return w;return this.ot=Array.isArray(e)?Array.from(e):e,this.render(e,s)}}),j="important",V=" !"+j,W=R(class extends z{constructor(t){if(super(t),t.type!==F||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,s)=>{const i=t[s];return null==i?e:e+`${s=s.includes("-")?s:s.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(t,[e]){const{style:s}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?s.removeProperty(t):s[t]=null);for(const t in e){const i=e[t];if(null!=i){this.ft.add(t);const e="string"==typeof i&&i.endsWith(V);t.includes("-")||e?s.setProperty(t,e?i.slice(0,-11):i,e?j:""):s[t]=i}}return w}}),q=globalThis,K=q.ShadowRoot&&(void 0===q.ShadyCSS||q.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Y=Symbol(),J=new WeakMap,G=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==Y)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(K&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=J.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&J.set(e,t))}return t}toString(){return this.cssText}},X=(t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new G(s,t,Y)},Z=K?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new G("string"==typeof t?t:t+"",void 0,Y))(e)})(t):t,{is:Q,defineProperty:tt,getOwnPropertyDescriptor:et,getOwnPropertyNames:st,getOwnPropertySymbols:it,getPrototypeOf:rt}=Object,ot=globalThis,nt=ot.trustedTypes,at=nt?nt.emptyScript:"",lt=ot.reactiveElementPolyfillSupport,ht=(t,e)=>t,ct={toAttribute(t,e){switch(e){case Boolean:t=t?at:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},dt=(t,e)=>!Q(t,e),ut={attribute:!0,type:String,converter:ct,reflect:!1,useDefault:!1,hasChanged:dt};Symbol.metadata??=Symbol("metadata"),ot.litPropertyMetadata??=new WeakMap;var pt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=ut){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&tt(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:r}=et(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);r?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??ut}static _$Ei(){if(this.hasOwnProperty(ht("elementProperties")))return;const t=rt(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ht("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ht("properties"))){const t=this.properties,e=[...st(t),...it(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(Z(t))}else void 0!==t&&e.push(Z(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,e)=>{if(K)t.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of e){const e=document.createElement("style"),i=q.litNonce;void 0!==i&&e.setAttribute("nonce",i),e.textContent=s.cssText,t.appendChild(e)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const r=(void 0!==s.converter?.toAttribute?s.converter:ct).toAttribute(e,s.type);this._$Em=t,null==r?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:ct;this._$Em=i;const o=r.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,r){if(void 0!==t){const o=this.constructor;if(!1===i&&(r=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??dt)(r,e)||s.useDefault&&s.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:r},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};pt.elementStyles=[],pt.shadowRootOptions={mode:"open"},pt[ht("elementProperties")]=new Map,pt[ht("finalized")]=new Map,lt?.({ReactiveElement:pt}),(ot.reactiveElementVersions??=[]).push("2.1.2");var _t=globalThis,mt=class extends pt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(void 0===r){const t=s?.renderBefore??null;i._$litPart$=r=new I(e.insertBefore(h(),t),t,void 0,s??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};mt._$litElement$=!0,mt.finalized=!0,_t.litElementHydrateSupport?.({LitElement:mt});var gt=_t.litElementPolyfillSupport;gt?.({LitElement:mt}),(_t.litElementVersions??=[]).push("4.2.2");var ft=[5,32,68,77,86,999],bt={hour:24,day:7,week:4,month:12},yt=new Intl.DateTimeFormat("en-US",{month:"short"});function vt(t){return"min"===t||"average"===t?t:"max"}function $t(t,e){const s=function(t){const e=vt(t);return"average"===e?"mean":e}(e),i=t?.[s];return Number.isFinite(i)?i:"mean"===s&&Number.isFinite(t?.max)?t.max:void 0}function xt(t,e){const s="object"==typeof t?t?.[e]:t,i="string"==typeof s?Number(s):s;return Number.isInteger(i)&&i>0?i:bt[e]}function wt(t,e){const s=new Date(t);if("hour"===e)return s.setMinutes(0,0,0),s;if("week"===e){const t=(s.getDay()+6)%7;s.setDate(s.getDate()-t)}else"month"===e&&s.setDate(1);return s.setHours(0,0,0,0),s}function St(t,e,s){if("hour"===e)return new Date(t.getTime()-36e5*s);const i=new Date(t);if("month"===e)i.setMonth(i.getMonth()-s);else{const t="week"===e?7*s:s;i.setDate(i.getDate()-t)}return i.setHours(0,0,0,0),i}function At(t,e,s=!1){const i=t.getDate(),r=t.getFullYear();if("intl"===e){const e=yt.format(t);return s?`${i}-${e}-${r}`:`${i}-${e}`}const o=t.getMonth()+1;return s?`${i}. ${o}. ${r}`:`${i}. ${o}.`}function kt(t,e,s){const i={month:"long"};return s&&(i.year="numeric"),new Intl.DateTimeFormat(e,i).format(t)}function Et(t,e=t.getMinutes()){return`${String(t.getHours()).padStart(2,"0")}:${String(e).padStart(2,"0")}`}function Ct(t,e){return t.getFullYear()===e.getFullYear()&&t.getMonth()===e.getMonth()&&t.getDate()===e.getDate()}function Mt(t,e,s,i,r){if(null==t)return"";if(null==e)return At(t,i,!0);if("month"===s)return kt(t,r,!0);if("day"===s)return At(t,i,!0);if("week"===s)return Ct(t,e)?At(t,i,!0):`${At(t,i)}–${At(e,i)}`;const o=Et(t),n=Et(e);if(Ct(t,e))return`${At(t,i)} ${o}–${n}`;return`${At(t,i,!0)} ${o} – ${At(e,i,!0)} ${n}`}function Pt(t,e,s){return{number:{min:t,max:e,step:s,mode:"box"}}}function It(t,e,s=""){return{select:{mode:"dropdown",options:e.map(e=>({value:e,label:t[`${s}${e}`]}))}}}function Tt(t,e,s,i){return[{label:t.max,key:"max"},{label:t.avg,key:"mean"},{label:t.min,key:"min"}].map(({label:t,key:r})=>({label:t,value:i(e?.[r]),comparisonValue:i(s?.[r])}))}console.info("[MMAB] v1.3.7 loaded");var Nt=(t,e)=>{if(!t?.connection)return null;for(const s of((t,e)=>{const s=[];e&&s.push(`_${e}`),t?.panelUrl&&s.push(`_energy_${t.panelUrl}`),s.push("_energy");for(const e of Object.keys(t?.connection||{}))e.startsWith("_energy")&&!s.includes(e)&&s.push(e);return s})(t,e)){const e=t.connection[s];if(e?.start&&e?.end)return e;if(e&&"function"==typeof e.subscribe)return e}return null},Dt={cs:{missing:"Chybí konfigurace – zadej entitu.",loading:"Načítání statistik…",empty:"Pro toto období nejsou dostupné statistiky.",fetch_error:"Statistiky se nepodařilo načíst.",chart:"Graf minima, maxima a průměru",chart_help:"Šipkami doleva a doprava vyber období. Klávesou Escape skryj podrobnosti.",current:"Zvolené období",comparison:"Srovnávací období",missing_bin:"Bez hodnot",min:"Min",max:"Max",avg:"Průměr",thresholds:"Prahy barev",add:"Přidat",remove:"Odebrat rozsah",lt:"méně než",color:"barva",choose_color:"Vybrat barvu",days:"Dny",months:"Měsíce",weeks:"Týdny",name:"Název",entity:"Entita",height:"Výška grafu",preset:"Přednastavený styl",temperature:"Teplota (°C)",temperature_f:"Teplota (°F)",beaufort:"Vítr (Beaufort)",color_by:"Hodnota pro zabarvení",color_by_max:"Nejvyšší hodnota",color_by_average:"Průměrná hodnota",color_by_min:"Nejnižší hodnota",bar_color_mode:"Výplň baru",color_mode_solid:"Jedna barva",color_mode_gradient:"Plynulý přechod",decimals:"Desetinná místa",y_padding_ratio:"Odstup hodnot od okraje grafu",date_format:"Formát data",eu:"Evropský (26. 1.)",intl:"Mezinárodní (26-Jan)",show_x_labels:"Popisky osy X",show_y_labels:"Popisky osy Y",show_y_unit:"Jednotka osy Y",listen_energy_date_selection:"Přebírat období z panelu Energie",collection_key:"Klíč kolekce",shared_period_mode:"Sdílet zobrazení období",default_ws_period:"Výchozí interval",hour:"Po hodinách",day:"Po dnech",week:"Po týdnech",month:"Po měsících",use_trailing:"Klouzavá historie",trailing_periods:"Délka historie v intervalech",debug:"Ladění"},en:{missing:"Missing config – provide an entity.",loading:"Loading statistics…",empty:"No statistics for this period.",fetch_error:"Could not load statistics.",chart:"Minimum, maximum and average chart",chart_help:"Use the left and right arrow keys to select a period. Press Escape to hide the details.",current:"Selected period",comparison:"Comparison period",missing_bin:"No values",min:"Min",max:"Max",avg:"Avg",thresholds:"Color thresholds",add:"Add",remove:"Remove range",lt:"less than",color:"color",choose_color:"Choose color",days:"Days",months:"Months",weeks:"Weeks",name:"Name",entity:"Entity",height:"Chart height",preset:"Style preset",temperature:"Temperature (°C)",temperature_f:"Temperature (°F)",beaufort:"Wind (Beaufort)",color_by:"Statistic for color",color_by_max:"Highest value",color_by_average:"Mean value",color_by_min:"Lowest value",bar_color_mode:"Bar fill",color_mode_solid:"Single color",color_mode_gradient:"Smooth gradient",decimals:"Decimal places",y_padding_ratio:"Chart value padding",date_format:"Date format",eu:"European (26. 1.)",intl:"International (26-Jan)",show_x_labels:"Show X-axis labels",show_y_labels:"Show Y-axis labels",show_y_unit:"Show Y-axis unit",listen_energy_date_selection:"Use the Energy dashboard period",collection_key:"Collection key",shared_period_mode:"Share period display",default_ws_period:"Default interval",hour:"Hourly",day:"Daily",week:"Weekly",month:"Monthly",use_trailing:"Rolling history",trailing_periods:"History length in intervals",debug:"Debugging"}},Ot=Object.freeze([]);function Ut(t,e=""){return globalThis.CSS?.supports("color",t)?t:e}var Ht,Ft=["#b968f4","#039be5","#43a047","#fdd835","#fb8c00","#e53935"],Rt={temperature:[-15,0,20,25,30,999].map((t,e)=>({lt:t,color:Ft[e]})),temperature_f:(Ht=Ft,ft.map((t,e)=>({lt:t,color:Ht[e]}))),beaufort:[{lt:1,color:"#2196F3"},{lt:5,color:"#64B5F6"},{lt:11,color:"#4DD0E1"},{lt:19,color:"#4CAF50"},{lt:28,color:"#8BC34A"},{lt:38,color:"#CDDC39"},{lt:49,color:"#FFEB3B"},{lt:61,color:"#FFC107"},{lt:74,color:"#FF9800"},{lt:88,color:"#FF5722"},{lt:102,color:"#F44336"},{lt:117,color:"#D32F2F"},{lt:999,color:"#B71C1C"}]},zt=(t,e,s)=>Math.min(s,Math.max(e,t)),Lt=(t,e)=>{const s=new Date(t);return s.setTime(s.getTime()+3600*e*1e3),s},Bt=(t,e)=>{const s=new Date(t);return s.setDate(s.getDate()+e),s},jt=(t,e)=>{const s=new Date(t);return s.setMonth(s.getMonth()+e),s};function Vt(t){return Object.hasOwn(Rt,t)?Rt[t]:Rt.temperature}function Wt(t){if("number"!=typeof t&&("string"!=typeof t||!t.trim()))return null;const e=Number(t);return Number.isFinite(e)?e:null}function qt(t){const e=String(t||"day").toLowerCase();return["hour","day","week","month"].includes(e)?e:"day"}function Kt(t,e){const s=qt(t);return"week"!==e||"day"!==s&&"month"!==s?s:"week"}function Yt(t,e){if(!Number.isFinite(t))return"var(--disabled-text-color)";const s=e.find(({lt:e})=>t<e);return(s??e.at(-1))?.color??"var(--primary-color)"}function Jt(t){if(null==t||""===t)return"";if(t instanceof Date)return t.toISOString();if("function"==typeof t?.toJSDate)try{const e=t.toJSDate();if(e instanceof Date&&!isNaN(e))return e.toISOString()}catch{}if("function"==typeof t?.toISOString)try{return t.toISOString()}catch{}if("number"==typeof t){const e=new Date(t);return isNaN(e)?"":e.toISOString()}if("function"==typeof t?.valueOf){const e=t.valueOf();if("number"==typeof e&&isFinite(e)){const t=new Date(e);if(!isNaN(t))return t.toISOString()}}return String(t)}function Gt(t,e){const s=Jt(t),i=Jt(e);if(!s||!i)return null;const r=new Date(s),o=new Date(i);return isNaN(r)||isNaN(o)?null:{startIso:s,endIso:i,start:r,end:o}}function Xt(t,e,s){const i=t[e];if(!i?.start)return null;if(e<t.length-1&&t[e+1]?.start)return t[e+1].start;const r=i.start;return"hour"===s?Lt(r,1):"day"===s?Bt(r,1):"week"===s?Bt(r,7):"month"===s?jt(r,1):Bt(r,1)}function Zt(t,e,s,i,r){if(!t)return{top:"",bottom:""};if("week"===s){const n=function(t){const e=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())),s=e.getUTCDay()||7;e.setUTCDate(e.getUTCDate()+4-s);const i=new Date(Date.UTC(e.getUTCFullYear(),0,1)),r=Math.ceil(((e-i)/864e5+1)/7);return{year:e.getUTCFullYear(),week:r}}(t);return{top:`${n.year} / W${o=n.week,String(o).padStart(2,"0")}`,bottom:Mt(t,e,s,i,r)}}var o;return"month"===s?{top:String(t.getFullYear()),bottom:Mt(t,e,s,i,r)}:{top:Mt(t,e,s,i,r),bottom:""}}customElements.define("minmax-avg-bar-card-editor",class extends mt{static get properties(){return{hass:{},_config:{}}}setConfig(t){this._config={...t},Array.isArray(this._config.thresholds)||(this._config.thresholds=Vt(this._config.preset)),void 0===this._config.listen_energy_date_selection&&(this._config.listen_energy_date_selection=!0)}get _labels(){return"en"===String(this._config?.language||"").toLowerCase()?Dt.en:Dt.cs}_computeLabel=t=>this._labels[t.name]||t.name;_valueChanged(t){t.stopPropagation();let e=t.detail?.value;if(!e||"object"!=typeof e)return;const s=this._config?.preset,i=e.preset;if(i&&i!==s){const t=Vt(i);e={...e,thresholds:t.map(t=>({...t}))}}this._config=e,Qt(this,"config-changed",{config:e})}_setThresholds(t){const e=t.map(t=>({lt:Number(t?.lt),color:String(t?.color??"")})).filter(t=>Number.isFinite(t.lt)&&t.color).sort((t,e)=>t.lt-e.lt),s={...this._config,thresholds:e.length?e:Vt(this._config?.preset)};this._config=s,Qt(this,"config-changed",{config:s})}_updateThreshold(t,e){const s=(this._config.thresholds||[]).map(t=>({...t}));s[t]={...s[t]||{},...e||{}},this._setThresholds(s)}_addThreshold(){const t=(this._config.thresholds||[]).map(t=>({...t}));t.push({lt:(Number(t[t.length-1]?.lt)||0)+10,color:"#ffffff"}),this._setThresholds(t)}_removeThreshold(t){const e=(this._config.thresholds||[]).map(t=>({...t}));e.splice(t,1),this._setThresholds(e)}static get styles(){return X`
      :host { display: block; padding: 8px 0; container-type: inline-size; }
      .section { margin-top: 10px; border-top: 1px solid var(--divider-color, rgba(255,255,255,0.08)); padding-top: 10px; }
      .th-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
      .th-title { font-weight: 600; }
      .rows { display: flex; flex-direction: column; gap: 10px; }
      .row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto; gap: 10px; align-items: center; }
      .row ha-textfield { min-width: 0; width: 100%; }
      .colorwrap { display: flex; align-items: center; gap: 10px; min-width: 0; }
      .colorbox { flex: 0 0 28px; height: 28px; border-radius: 8px; border: 1px solid var(--divider-color, rgba(255,255,255,0.16)); }
      input[type="color"] { flex: 0 0 46px; height: 34px; padding: 0; border: none; background: transparent; }
      @container (max-width: 430px) {
        .row { grid-template-columns: minmax(0, 1fr) auto; }
        .colorwrap { grid-column: 1; grid-row: 2; }
        .row > ha-icon-button { grid-column: 2; grid-row: 1; }
      }
    `}get _formSchema(){const t=this._labels;return this.__schemaLabels!==t&&(this.__schema=function(t){return[{name:"name",selector:{text:{}}},{name:"entity",selector:{entity:{domain:"sensor"}}},{name:"height",selector:Pt(240,600,10)},{name:"preset",selector:It(t,["temperature","temperature_f","beaufort"])},{name:"color_by",selector:It(t,["max","average","min"],"color_by_")},{name:"bar_color_mode",selector:It(t,["solid","gradient"],"color_mode_")},{name:"decimals",selector:Pt(0,3,1)},{name:"y_padding_ratio",selector:Pt(0,.25,.01)},{name:"date_format",selector:It(t,["eu","intl"])},{name:"show_x_labels",selector:{boolean:{}}},{name:"show_y_labels",selector:{boolean:{}}},{name:"show_y_unit",selector:{boolean:{}}},{name:"listen_energy_date_selection",selector:{boolean:{}}},{name:"collection_key",selector:{text:{}}},{name:"shared_period_mode",selector:{boolean:{}}},{name:"default_ws_period",selector:It(t,["hour","day","week","month"])},{name:"use_trailing",selector:{boolean:{}}},{name:"trailing_periods",selector:Pt(1,365,1)},{name:"debug",selector:{boolean:{}}}]}(t),this.__schemaLabels=t),this.__schema}render(){const t=this._config;if(!t||!this.hass)return S;const e=this._labels,s=t.thresholds??Vt(t.preset),i=!customElements.get("ha-color-picker"),r=e[`color_by_${vt(t.color_by)}`];return $`
        <ha-form .hass=${this.hass} .data=${t} .schema=${this._formSchema} .computeLabel=${this._computeLabel}
                 @value-changed=${this._valueChanged}></ha-form>
        <div class="section">
            <div class="th-head">
              <div class="th-title">${e.thresholds} (${r})</div>
              <mwc-button @click=${this._addThreshold}>${e.add}</mwc-button>
            </div>
            <div class="rows">
                ${s.map((t,s)=>{const r=String(t?.color??""),o=Ut(r),n=function(t,e){if(/^#[0-9a-f]{6}(?:[0-9a-f]{2})?$/i.test(t))return t.slice(0,7);if(/^#[0-9a-f]{3,4}$/i.test(t))return`#${[...t.slice(1,4)].map(t=>t+t).join("")}`;const s=t.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,[^)]+)?\s*\)$/i);if(s&&s.slice(1).every(t=>Number(t)<=255))return`#${s.slice(1).map(t=>Number(t).toString(16).padStart(2,"0")).join("")}`;if(!t||!e)return"";const i=document.createElement("span");i.hidden=!0,i.style.color=t,e.appendChild(i);try{const t=getComputedStyle(i).color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/i);return t?`#${t.slice(1).map(t=>Number(t).toString(16).padStart(2,"0")).join("")}`:""}finally{i.remove()}}(o,this.renderRoot)||"#3f51b5",a=`${e.choose_color}: ${t?.lt??""}`,l=`${e.remove}: ${t?.lt??""}`;return $`
                        <div class="row">
                            <ha-textfield label="${e.lt}" type="number" .value=${String(t?.lt??"")} @change=${t=>this._updateThreshold(s,{lt:Number(t.target.value)})}></ha-textfield>
                            <div class="colorwrap">
                                <div class="colorbox" aria-hidden="true" style=${W({backgroundColor:o})}></div>
                                ${i?$`<input type="color" aria-label=${a} .value=${n} @input=${t=>this._updateThreshold(s,{color:t.target.value})} />`:$`<ha-color-picker label=${a} aria-label=${a} .value=${n} @value-changed=${t=>this._updateThreshold(s,{color:t.detail?.value||n})}></ha-color-picker>`}
                                <ha-textfield label="${e.color}" .value=${r} @change=${t=>this._updateThreshold(s,{color:t.target.value})}></ha-textfield>
                            </div>
                            <ha-icon-button icon="mdi:delete" label=${l} aria-label=${l} @click=${()=>this._removeThreshold(s)}></ha-icon-button>
                        </div>`})}
            </div>
        </div>`}});var Qt=(t,e,s={},i={})=>{const r=new Event(e,{bubbles:i?.bubbles??!0,cancelable:i?.cancelable??!1,composed:i?.composed??!0});return r.detail=s,t.dispatchEvent(r),r};window.customCards=window.customCards||[],window.customCards.push({type:"minmax-avg-bar-card",name:"Min/Max/Avg Bar Card (Energy-style)",preview:!0,description:"Matches HA Energy Dashboard look."}),customElements.get("minmax-avg-bar-card")||customElements.define("minmax-avg-bar-card",class t extends mt{static get properties(){return{hass:{},_config:{},_data:{state:!0},_err:{state:!0},_loading:{state:!0},_hover:{state:!0},_size:{state:!0},_selection:{state:!0},_compareSelection:{state:!0},_compareData:{state:!0},_periodMode:{state:!0}}}constructor(){super(),this._size={w:900,h:320},this._selection={startIso:"",endIso:"",wsPeriod:""},this._compareSelection={startIso:"",endIso:"",wsPeriod:""},this._compareData=null,this._periodMode="month",this.__ro=null,this._energySubscription=null,this._energyLookupTimer=null,this._energyLookupExhausted=!1,this.__lastFetchKey="",this.__lastCompareFetchKey="",this.__pendingStats=new Map,this.__statsRequest=null,this.__sharedPeriodHandler=null,this.__activeThresholds=Rt.temperature,this.__intersectionObserver=null,this.__isVisible="undefined"==typeof IntersectionObserver,this.__visibilityUpdate=!1}static get styles(){return X`
      :host {
        display: block;
        content-visibility: auto;
        contain-intrinsic-size: auto 400px;
        color: var(--primary-text-color);
        --mmab-padding: 16px;
        --mmab-height: 320px;
        --mmab-grid: rgba(255, 255, 255, 0.1);
        --mmab-grid-strong: rgba(255, 255, 255, 0.2);
        --mmab-axis: var(--secondary-text-color);
        --mmab-fill-opacity: 0.3;
        --mmab-stroke-opacity: 1;
        --mmab-stroke-width: 2;
        --mmab-avg-stroke: #ffffff;
        --mmab-bar-radius: 4;
        --mmab-compare-fill-opacity: 0.18;
        --mmab-compare-stroke: rgba(200, 200, 200, 0.7);
        --mmab-compare-stroke-opacity: 0.4;
        --mmab-compare-stroke-width: 1;
        --mmab-compare-stroke-dash: 3 3;
        --mmab-font-tick: 11px;
        --mmab-font-x: 11px;
        --mmab-font-unit: 11px;
        --mmab-tooltip-bg: var(--card-background-color);
        --mmab-tooltip-border: var(--divider-color);
        --mmab-hover-line: var(--primary-color, #039be5);
        --mdc-typography-font-family: var(--font-family, Roboto, sans-serif);
      }
      ha-card { height: 100%; display: flex; flex-direction: column; }
      .wrap { padding: var(--mmab-padding); flex: 1; box-sizing: border-box; }

      .head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 20px; }
      .title { font-weight: 500; font-size: 16px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .head-actions { display: flex; align-items: center; justify-content: flex-end; flex-wrap: wrap; gap: 8px; }

      .toggles { display: flex; background: rgba(120,120,120,0.2); border-radius: 16px; padding: 2px; }
      .toggle-btn {
        appearance: none;
        background: none;
        border: 0;
        padding: 4px 12px;
        font: inherit;
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        border-radius: 14px;
        color: var(--secondary-text-color);
        transition: all 0.2s ease;
      }
      .toggle-btn.active {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        box-shadow: 0 1px 3px rgba(0,0,0,0.2);
      }
      .toggle-btn:focus-visible, .chart:focus-visible {
        outline: 2px solid var(--primary-color, #039be5);
        outline-offset: 2px;
      }
      @media (max-width: 520px) {
        .head { align-items: flex-start; }
        .head-actions { max-width: 100%; }
        .toggle-btn { padding: 4px 9px; }
      }

      .chart { position: relative; height: var(--mmab-height); width: 100%; }
      .chart-status {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        padding: 16px;
        color: var(--secondary-text-color);
        text-align: center;
        pointer-events: none;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }

      svg { width: 100%; height: 100%; display: block; overflow: visible; }
      svg text, svg line, svg rect { pointer-events: none; }

      .tickText { fill: var(--mmab-axis); font-size: var(--mmab-font-tick); font-family: var(--mdc-typography-font-family); }
      .xText { fill: var(--mmab-axis); font-size: var(--mmab-font-x); font-family: var(--mdc-typography-font-family); }

      .gridH { stroke: var(--mmab-grid); stroke-width: 1px; shape-rendering: crispEdges; }
      .gridHStrong { stroke: var(--mmab-grid-strong); stroke-width: 1px; shape-rendering: crispEdges; }
      .gridV { stroke: var(--mmab-grid); stroke-width: 1px; shape-rendering: crispEdges; stroke-dasharray: 2 2; }

      .hoverLine {
        stroke: var(--mmab-hover-line);
        stroke-width: 1px;
        stroke-dasharray: 4 3;
        shape-rendering: crispEdges;
        opacity: 0.9;
      }

      .bar {
        fill-opacity: var(--mmab-fill-opacity);
        stroke-opacity: var(--mmab-stroke-opacity);
        stroke-width: var(--mmab-stroke-width);
      }
      .bar.active { fill-opacity: 0.5; }

      .compareBar {
        fill-opacity: var(--mmab-compare-fill-opacity);
        stroke-opacity: var(--mmab-compare-stroke-opacity);
        stroke-width: var(--mmab-compare-stroke-width);
        stroke-dasharray: var(--mmab-compare-stroke-dash);
      }

      .avgLine { stroke: var(--mmab-avg-stroke); stroke-width: 1.5; }
      .avgLineCompare { stroke: var(--mmab-avg-stroke); stroke-width: 1.5; opacity: 0.5; }

      .overlay { fill: transparent; cursor: crosshair; }

      .yUnit { fill: var(--mmab-axis); font-size: var(--mmab-font-unit); font-weight: 500; }

      .tooltip {
        position: absolute;
        pointer-events: none;
        background: rgba(45, 45, 45, 0.95);
        border: 1px solid rgba(255,255,255,0.1);
        color: #fff;
        border-radius: 4px;
        padding: 8px;
        box-sizing: border-box;
        min-width: min(168px, 100%);
        max-width: 100%;
        transform: translate(-50%, -115%);
        box-shadow: 0 2px 10px rgba(0,0,0,0.3);
        font-size: 12px;
        z-index: 10;
      }
      .tooltip.below { transform: translate(-50%, 8px); }
      .tt-grid {
        display: grid;
        grid-template-columns: auto auto auto;
        column-gap: 12px;
        row-gap: 4px;
        align-items: baseline;
      }
      .tt-head {
        font-weight: 600;
        opacity: 0.95;
      }
      .tt-sub {
        opacity: 0.8;
        font-size: 11px;
      }
      .tt-label { opacity: 0.9; }
      .tt-val { font-weight: 700; text-align: right; overflow-wrap: anywhere; }
      .tt-title { font-weight: 500; margin-bottom: 4px; font-size: 13px; opacity: 0.9; }
      .tt-row { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 2px; }
      .tt-row .v { font-weight: 700; }
      .err { color: var(--error-color, #db4437); font-size: 14px; }
    `}static getStubConfig(){return{name:"Min/Max/Avg",entity:"sensor.temperature",height:320,decimals:1,y_padding_ratio:.08,show_x_labels:!0,show_y_labels:!0,show_y_unit:!0,thresholds:Rt.temperature,preset:"temperature",color_by:vt(),bar_color_mode:"solid",listen_energy_date_selection:!0,collection_key:void 0,default_ws_period:"day",shared_period_mode:!1,debug:!1}}setConfig(e){if(!e||!e.entity)throw new Error("entity is required");const s=this._config,i=Kt(this._selection.wsPeriod,this._periodMode),r={...t.getStubConfig(),...e};var o,n;r.thresholds=Array.isArray(e.thresholds)&&e.thresholds.length?e.thresholds:Vt(r.preset),this._config=r,this.__activeThresholds=(o=r.thresholds,n=r.preset,(Array.isArray(o)&&o.length?o:Vt(n)).map(t=>{const e=String(t?.color??"").trim();return{lt:Number(t?.lt),color:e&&Ut(e,"var(--primary-color)")}}).filter(t=>Number.isFinite(t.lt)&&t.color).sort((t,e)=>t.lt-e.lt));const a=s&&(Boolean(s.listen_energy_date_selection)!==Boolean(r.listen_energy_date_selection)||r.listen_energy_date_selection&&s.collection_key!==r.collection_key);if(a&&(this._clearEnergySubscription(),this._selection={startIso:"",endIso:"",wsPeriod:""},this._compareSelection={startIso:"",endIso:"",wsPeriod:""}),!this._selection.startIso||!this._selection.endIso){const t=qt(r.default_ws_period);this._selection.wsPeriod!==t&&(this._selection={...this._selection,wsPeriod:t})}const l=Kt(this._selection.wsPeriod,this._periodMode),h=!0===r.use_trailing,c=!s||a||s.entity!==r.entity||i!==l||!0===s.use_trailing!==h||h&&xt(s.trailing_periods,i)!==xt(r.trailing_periods,l);c&&(this._data=null,this._err=null),s&&!a||!this.hass||this._subscribeToEnergy(),r.shared_period_mode?this._setupSharedPeriodMode():this._teardownSharedPeriodMode(),c&&this._fetchStatsIfNeeded()}getCardSize(){return 4}_stateObj(t){return t?this.hass?.states?.[t]:null}_unit(t){return this._stateObj(t)?.attributes?.unit_of_measurement||""}shouldUpdate(t){if(this.__visibilityUpdate)return this.__visibilityUpdate=!1,!0;if(!this.__isVisible&&this.hasUpdated)return!1;if(1!==t.size||!t.has("hass"))return!0;const e=t.get("hass");if(!e)return!0;if(!this._data&&!this._loading)return!0;const s=this._config?.entity,i=e.states?.[s],r=this.hass?.states?.[s];return i&&r?i.attributes?.unit_of_measurement!==r.attributes?.unit_of_measurement||i.attributes?.friendly_name!==r.attributes?.friendly_name:i!==r}_setupResizeObserver(){this.__ro||this.updateComplete.then(()=>{const t=this.renderRoot?.querySelector(".chart");t&&!this.__ro&&this.isConnected&&(this.__ro=new ResizeObserver(t=>{const e=t?.[0]?.contentRect;if(!e)return;const s=Math.max(60,Math.round(e.width)),i=Math.max(240,Math.round(e.height));s===this._size.w&&i===this._size.h||(this._size={w:s,h:i})}),this.__ro.observe(t))})}connectedCallback(){super.connectedCallback(),"undefined"==typeof IntersectionObserver||this.__intersectionObserver||(this.__intersectionObserver=new IntersectionObserver(t=>{const e=t.some(t=>t.isIntersecting);if(e!==this.__isVisible)if(this.__isVisible=e,this.__visibilityUpdate=!0,e)this._subscribeToEnergy(),this._fetchStatsIfNeeded(),this.requestUpdate(),this._setupResizeObserver();else{try{this.__ro?.disconnect()}catch{}this.__ro=null,this._clearEnergySubscription(),this._cancelStatsUpdate(),this._hover=null,this.requestUpdate()}},{rootMargin:"200px 0px"}),this.__intersectionObserver.observe(this)),this._setupResizeObserver(),this.hass&&(this._subscribeToEnergy(),this._data||this._loading||this._fetchStatsIfNeeded()),this._setupSharedPeriodMode()}disconnectedCallback(){try{this.__ro?.disconnect()}catch{}this.__ro=null;try{this.__intersectionObserver?.disconnect()}catch{}this.__intersectionObserver=null,"undefined"!=typeof IntersectionObserver&&(this.__isVisible=null),this._clearEnergySubscription(),this._cancelStatsUpdate(),this.__pendingStats.clear(),this._teardownSharedPeriodMode(),super.disconnectedCallback()}_clearEnergySubscription(){const t=this._energySubscription;this._energySubscription=null,this._stopEnergyLookup(),this._energyLookupExhausted=!1,t&&this._unsubscribeEnergy(t.unsubscribe)}_stopEnergyLookup(){null!==this._energyLookupTimer&&(clearInterval(this._energyLookupTimer),this._energyLookupTimer=null)}async _unsubscribeEnergy(t){try{const e=await t;"function"==typeof e&&await e()}catch(t){console.warn("[MMAB] Failed to unsubscribe Energy collection:",t)}}updated(t){super.updated(t),this._syncChartDetails(),t.has("hass")&&(this._subscribeToEnergy(),this._data||this._loading||this._fetchStatsIfNeeded())}_subscribeToEnergy(){if(!this.__isVisible||!this.hass||!this._config?.listen_energy_date_selection||this._energySubscription)return;const t=Nt(this.hass,this._config.collection_key);if("function"!=typeof t?.subscribe){if(null===this._energyLookupTimer&&!this._energyLookupExhausted){let t=0;this._energyLookupTimer=setInterval(()=>{++t>=30&&(this._stopEnergyLookup(),this._energyLookupExhausted=!0),this._subscribeToEnergy()},1e3)}return}this._stopEnergyLookup();const e={};this._energySubscription=e;try{this._config.debug&&console.info("[MMAB] Subscribing to Energy Collection..."),e.unsubscribe=t.subscribe(t=>{this._energySubscription===e&&this._handleEnergyChange(t)}),this._energySubscription===e?this._handleEnergyChange(t):this._unsubscribeEnergy(e.unsubscribe)}catch(t){this._energySubscription===e&&this._clearEnergySubscription(),console.warn("[MMAB] Failed to subscribe:",t)}}_handleEnergyChange(t){if(!t)return;this._config.debug&&console.info("[MMAB] Energy Collection changed:",t);const e=function(t){const e=t?.period??t?.range??t?.date_selection??t?.dateSelection??t?.energy_date_selection??t?.energyDateSelection??t,s=Gt(e?.start??e?.start_time??e?.startTime??e?.start_date??e?.startDate??e?.from??t?.start??t?.start_time??t?.startTime??t?.start_date??t?.startDate??t?.from,e?.end??e?.end_time??e?.endTime??e?.end_date??e?.endDate??e?.to??t?.end??t?.end_time??t?.endTime??t?.end_date??t?.endDate??t?.to);return s?{startIso:s.startIso,endIso:s.endIso,start:s.start,end:s.end}:null}(t);if(!e)return;const s=function(t){if(!t?.start||!t?.end)return"day";const e=(t.end-t.start)/36e5;return e<=48?"hour":e<=840?"day":"month"}(e),i={startIso:e.startIso,endIso:e.endIso,wsPeriod:s},r=i.startIso===(this._selection?.startIso||"")&&i.endIso===(this._selection?.endIso||"")&&i.wsPeriod===(this._selection?.wsPeriod||""),o=function(t){const e=t?.compare||t?.compare_range||t?.compareRange||t?.compare_period||t?.comparePeriod,s=Gt(e?.start??e?.start_time??e?.startTime??t?.compare_start??t?.compareStart??t?.startCompare??t?.compare_from??t?.compareFrom,e?.end??e?.end_time??e?.endTime??t?.compare_end??t?.compareEnd??t?.endCompare??t?.compare_to??t?.compareTo);return s?{startIso:s.startIso,endIso:s.endIso}:null}(t),n=o?{startIso:o.startIso,endIso:o.endIso,wsPeriod:s}:{startIso:"",endIso:"",wsPeriod:""},a=n.startIso===(this._compareSelection?.startIso||"")&&n.endIso===(this._compareSelection?.endIso||"")&&n.wsPeriod===(this._compareSelection?.wsPeriod||"");r||(this._selection=i),a||(this._compareSelection=n),r&&a||this._fetchStatsIfNeeded()}_setPeriodMode(t){this._periodMode!==t&&(this._periodMode=t,this._broadcastSharedPeriodMode(t),this._fetchStatsIfNeeded(),this.requestUpdate())}_setColorBy(t){if(!["min","average","max"].includes(t))return;if(vt(this._config?.color_by)===t)return;const e={...this._config||{},color_by:t};this._config=e,Qt(this,"config-changed",{config:e}),this.requestUpdate()}_setupSharedPeriodMode(){if(!this._config?.shared_period_mode)return;if(this.__sharedPeriodHandler)return;const t=t=>{const e=t?.detail?.mode;"day"!==e&&"month"!==e&&"week"!==e||this._periodMode!==e&&(this._periodMode=e,this._fetchStatsIfNeeded(),this.requestUpdate())};this.__sharedPeriodHandler=t,window.addEventListener("mmab:period-mode",t);try{const t=localStorage.getItem("mmab_shared_period_mode");"day"!==t&&"month"!==t&&"week"!==t||this._periodMode!==t&&(this._periodMode=t,this._fetchStatsIfNeeded(),this.requestUpdate())}catch{}}_teardownSharedPeriodMode(){this.__sharedPeriodHandler&&(window.removeEventListener("mmab:period-mode",this.__sharedPeriodHandler),this.__sharedPeriodHandler=null)}_broadcastSharedPeriodMode(t){if(this._config?.shared_period_mode){try{localStorage.setItem("mmab_shared_period_mode",t)}catch{}window.dispatchEvent(new CustomEvent("mmab:period-mode",{detail:{mode:t}}))}}_generateTimeline(t,e,s,i){const r=[];let o=new Date(t);const n=new Date(e),a=[...i].sort((t,e)=>t.start-e.start);let l=0,h=0;for(;o<n&&h<1e3;){let t;h++,t="hour"===s?Lt(o,1):"month"===s?jt(o,1):Bt(o,"week"===s?7:1);let e=null;for(;l<a.length&&a[l].start<o;)l++;if(l<a.length){const s=a[l];s.start<t&&(e=s,l++)}e?r.push({...e,start:new Date(o)}):r.push({start:new Date(o),min:null,max:null,mean:null,isEmpty:!0}),o=t}return r}async _fetchStatsForRange(t,e,s,i,r){r?.debug&&console.info(`[MMAB] Fetching ${i} for ${e} -> ${s}`);const o=await this.hass.callWS({type:"recorder/statistics_during_period",start_time:e,end_time:s,statistic_ids:[t],period:i,types:["mean","min","max"]}),n=(Array.isArray(o?.[t])?o[t]:[]).filter(t=>null!=t?.start).map(t=>{const e=Wt(t.min),s=Wt(t.max),i=Wt(t.mean);return{start:new Date(t.start),min:e,max:s,mean:i,isEmpty:null===e&&null===s&&null===i}}).filter(t=>Number.isFinite(t.start.getTime())),a=new Date(e);return this._generateTimeline(a,s,i,n)}_cancelStatsUpdate(){this.__statsRequest=null,this._loading=!1}_loadStats(t,e,s,i,r,o){let n=this.__pendingStats.get(t);return n||(n=this._fetchStatsForRange(e,s,i,r,o).finally(()=>{this.__pendingStats.get(t)===n&&this.__pendingStats.delete(t)}),this.__pendingStats.set(t,n)),n}async _fetchStatsIfNeeded(){if(!this.__isVisible)return;const t=this._config||{},e=t.entity;if(!this.hass||!e)return;const s=Kt(this._selection?.wsPeriod||t.default_ws_period,this._periodMode),{startIso:i,endIso:r,refreshWindow:o}=function(t,e,s,i=new Date){if(!0!==s?.use_trailing){if(t?.startIso&&t?.endIso)return{startIso:t.startIso,endIso:t.endIso,refreshWindow:null};const e=wt(i,"month"),s=St(e,"month",-1);return{startIso:e.toISOString(),endIso:s.toISOString(),refreshWindow:null}}const r=new Date(i),o=wt(r,e);let n=St(o,e,xt(s.trailing_periods,e));return Number.isFinite(n.getTime())||(n=St(o,e,bt[e])),{startIso:n.toISOString(),endIso:r.toISOString(),refreshWindow:Math.floor(r.getTime()/6e4)}}(this._selection,s,t,new Date),n=JSON.stringify([e,s,i,o??r]);let a=this._compareSelection?.startIso&&this._compareSelection?.endIso?{startIso:this._compareSelection.startIso,endIso:this._compareSelection.endIso}:null;a&&a.startIso===i&&a.endIso===r&&(a=null);const l=a?JSON.stringify([e,s,a.startIso,a.endIso]):"",h=JSON.stringify([n,l]);if(this.__statsRequest?.key===h)return;const c=this.__lastFetchKey!==n||!Array.isArray(this._data);this.__lastCompareFetchKey!==l&&(this._compareData=null,this.__lastCompareFetchKey="");const d=""!==l&&!Array.isArray(this._compareData);if(!c&&!d)return this._cancelStatsUpdate(),void(this._err=null);const u={key:h};this.__statsRequest=u,this._loading=!0,this._err=null;const p=c?this._loadStats(n,e,i,r,s,t).then(t=>{this.__statsRequest===u&&(this._data=t,this.__lastFetchKey=n)}).catch(t=>{this.__statsRequest===u&&(this._err=String(t?.message||t),console.warn("[MMAB] fetch error",t))}):null,_=d?this._loadStats(l,e,a.startIso,a.endIso,s,t).then(t=>{this.__statsRequest===u&&(this._compareData=t,this.__lastCompareFetchKey=l)}).catch(t=>{this.__statsRequest===u&&console.warn("[MMAB] compare fetch error",t)}):null;await Promise.all([p,_]),this.__statsRequest===u&&this._cancelStatsUpdate()}_computePlotGeometry(t,e){const s=Math.max(10,t-40-10),i=Math.max(10,e-10-30),r=Math.max(1,(this._data||[]).length),o=s/r;let n=.65;r>40&&(n=.8);const a=Math.max(1,o*n);return{x0:40,y0:10,plotW:s,plotH:i,n:r,barStep:o,barW:a,barXPad:(o-a)/2}}_chartStatistics(t,e){const s=this.__chartStatistics;if(s?.data===t&&s.compareData===e)return s;let i=1/0,r=-1/0;for(const s of[t,e])for(const t of s)if(!t.isEmpty)for(const e of[t.min,t.max,t.mean])Number.isFinite(e)&&(i=Math.min(i,e),r=Math.max(r,e));const o=Number.isFinite(i);return this.__chartStatistics={data:t,compareData:e,min:o?i:0,max:o?r:1,hasValid:o,hasCompare:e.some(t=>!t.isEmpty)},this.__chartStatistics}_chartHover(){return this._hover?.timeline===this._data?this._hover:null}_setChartHover(t,e,s,i){const r=this._chartHover();if(r?.idx===t&&r.input===i)return r.px=e,r.py=s,void this._positionChartTooltip(r);this._hover={idx:t,px:e,py:s,input:i,timeline:this._data}}_positionChartTooltip(t){const e=this.__tooltipBounds;if(!e)return;const{element:s,chartWidth:i,chartHeight:r,width:o,height:n}=e,a=Math.min(o,i)/2,l=t.py<1.15*n&&t.py+n+8<=r;s.style.left=`${zt(t.px,a,i-a)}px`,s.style.top=`${l?t.py:Math.max(t.py,1.15*n)}px`,s.classList.toggle("below",l)}_syncChartDetails(){const t=this._chartHover(),e=t?this.renderRoot.querySelector(`.bar[data-bin="${t.idx}"]`):null;e!==this.__activeBar&&(this.__activeBar?.classList.remove("active"),e?.classList.add("active"),this.__activeBar=e);const s=t?this.renderRoot.querySelector(".tooltip"):null;this.__tooltipBounds=s?{element:s,chartWidth:s.parentElement.clientWidth,chartHeight:s.parentElement.clientHeight,width:s.offsetWidth,height:s.offsetHeight}:null,t&&this._positionChartTooltip(t)}_onChartPointer(t){const e="touch"===t.pointerType;if(e!==("pointerup"===t.type)||!this._data?.length)return;const s=t.currentTarget,i=s.getBoundingClientRect(),{width:r,height:o}=s.querySelector("svg").viewBox.baseVal,n=Math.min(i.width/r,i.height/o);if(!n)return;const a=t.clientX-i.left,l=t.clientY-i.top,h=(a-(i.width-r*n)/2)/n,c=(l-(i.height-o*n)/2)/n,{x0:d,y0:u,plotW:p,plotH:_,n:m,barStep:g}=this._computePlotGeometry(r,o);if(h<d||h>d+p||c<u||c>u+_)return void((e||"pointer"===this._chartHover()?.input)&&(this._hover=null));const f=zt(Math.floor((h-d)/g),0,m-1);e&&this._chartHover()?.idx===f&&"touch"===this._hover.input?this._hover=null:this._setChartHover(f,a,l,e?"touch":"pointer")}_selectChartBin(t,e){const s=t.querySelector("svg"),{width:i,height:r}=s.viewBox.baseVal,{x0:o,y0:n,barStep:a}=this._computePlotGeometry(i,r),l=s.getBoundingClientRect(),h=Math.min(l.width/i,l.height/r),c=(l.width-i*h)/2+(o+(e+.5)*a)*h,d=(l.height-r*h)/2+n*h;this._setChartHover(e,c,d,"keyboard")}_onChartFocus(t){this._data?.length&&t.currentTarget.matches(":focus-visible")&&this._selectChartBin(t.currentTarget,0)}_onChartKey(t){const e=this._data?.length;if(!e)return;const s=this._chartHover()?.idx;let i;switch(t.key){case"ArrowLeft":i=(s??1)-1;break;case"ArrowRight":i=(s??-1)+1;break;case"Home":i=0;break;case"End":i=e-1;break;case"Escape":return void(this._chartHover()&&(t.preventDefault(),t.stopPropagation(),this._hover=null));default:return}t.preventDefault(),this._selectChartBin(t.currentTarget,zt(i,0,e-1))}render(){const t=this._config||{},e="en"===String(t.language||"cs").toLowerCase()?"en":"cs",s=String(t.date_format||"eu").toLowerCase(),i=Dt[e]||Dt.cs;if(!t.entity)return $`<ha-card><div class="wrap"><div class="err">${i.missing}</div></div></ha-card>`;const r=Number(t.height),o=Number.isFinite(r)&&r>0?r:320;if(!this.__isVisible)return $`<ha-card aria-hidden="true"><div style="height:${o+68}px"></div></ha-card>`;const n=this._stateObj(t.entity),a=this._unit(t.entity),l=t.name||(n?.attributes?.friendly_name??t.entity),h=Number.isFinite(Number(t.decimals))?zt(Math.trunc(Number(t.decimals)),0,100):1,c=Array.isArray(this._data)?this._data:Ot,d=Array.isArray(this._compareData)?this._compareData:Ot,{min:u,max:p,hasValid:_,hasCompare:m}=this._chartStatistics(c,d),g=qt(this._selection?.wsPeriod||t.default_ws_period),f=Kt(g,this._periodMode),b="day"===g||"month"===g,y="day"===g?"day":"month",v="day"===g?i.days:i.months,w=Number(t.y_padding_ratio??.08),A=p-u||1,k=u-A*w,E=p+A*w,C=Math.max(60,this._size?.w||900),M=Math.max(240,this._size?.h||320),P=this._computePlotGeometry(C,M),{x0:I,y0:T,plotW:N,plotH:D,n:O,barStep:U,barW:H,barXPad:F}=P,R=m?Math.max(1,Math.round(.08*H)):0,z=m?Math.max(1,Math.floor((H-R)/2)):H,L=function(t,e,s=6){if(!isFinite(t)||!isFinite(e)||t===e){const e=isFinite(t)?t:0;return{min:e-1,max:e+1,step:1,ticks:[e-1,e,e+1]}}const i=(e-t)/Math.max(1,s-1),r=Math.pow(10,Math.floor(Math.log10(i))),o=i/r;let n;n=o>=7.5?10*r:o>=3.5?5*r:o>=1.5?2*r:1*r;const a=Math.floor(t/n)*n,l=Math.ceil(e/n)*n,h=[];for(let t=a;t<=l+.5*n;t+=n)h.push(t);return{min:a,max:l,step:n,ticks:h}}(k,E,zt(Math.round(D/50)+1,4,8)),j=t=>T+(L.max-t)*(D/(L.max-L.min)),V=(()=>{const t=L.step;return isFinite(t)?Math.abs(t-Math.round(t))<1e-9?0:t>=.5?1:Math.min(3,h):h})(),q=!1!==t.show_x_labels,K=!1!==t.show_y_labels,Y=!1!==t.show_y_unit,J="hour"===f||"day"===f?4:"month"===f?1:"week"===f?O>20?4:1:4,G="month"===f?85:38,X=C<500?Math.max(J,Math.ceil(G/U)):J,Z=this._chartHover(),Q=Z&&c[Z.idx]?c[Z.idx]:null,tt=Z&&d[Z.idx]?d[Z.idx]:null,et=Q&&!Q.isEmpty,st=tt&&!tt.isEmpty,it=et?Xt(c,Z.idx,f):null,rt=st?Xt(d,Z.idx,f):null,ot=et?Zt(Q.start,it,f,s,e):{top:"",bottom:""},nt=st?Zt(tt.start,rt,f,s,e):{top:"",bottom:""},at=t=>Number.isFinite(t)?`${t.toFixed(h)}${a?` ${a}`:""}`:"–",lt=et||st?Tt(i,Q,tt,at):[],ht=(t,e,{top:s,bottom:r})=>!e||e.isEmpty?`${t}: ${i.missing_bin}.`:[`${t}: ${s} ${r}.`,...Tt(i,e,null,at).map(({label:t,value:e})=>`${t}: ${e}.`)].join(" "),ct="keyboard"===Z?.input?[ht(i.current,Q,ot),m?ht(i.comparison,tt,nt):""].join(" "):"",dt=this._loading?i.loading:_||this._err?"":i.empty,ut=this.__activeThresholds,pt=vt(t.color_by),_t="gradient"===t.bar_color_mode?function(t,e,s){if(!isFinite(t)||!isFinite(e))return[];const i=Math.min(t,e),r=Math.max(t,e),o=r-i;if(o<=0)return[];const n=[{offset:0,color:Yt(i,s)}];for(const t of s)t.lt>i&&t.lt<r&&n.push({offset:(t.lt-i)/o*100,color:t.color});return n.push({offset:100,color:Yt(r,s)}),n}(L.min,L.max,ut):[],mt=_t.length?"url(#mmab-chart-gradient)":null;return $`
      <ha-card>
        <div class="wrap" style="--mmab-height:${o}px;">
          <div class="head">
            <div class="title" title="${l}">${l}</div>

            <div class="head-actions">
              <div class="toggles" role="group" aria-label=${i.color_by}>
                <button type="button" class="toggle-btn ${"min"===pt?"active":""}"
                        aria-pressed=${"min"===pt} @click=${()=>this._setColorBy("min")}>${i.min}</button>
                <button type="button" class="toggle-btn ${"average"===pt?"active":""}"
                        aria-pressed=${"average"===pt} @click=${()=>this._setColorBy("average")}>${i.avg}</button>
                <button type="button" class="toggle-btn ${"max"===pt?"active":""}"
                        aria-pressed=${"max"===pt} @click=${()=>this._setColorBy("max")}>${i.max}</button>
              </div>
              ${b?$`
                <div class="toggles" role="group" aria-label=${i.default_ws_period}>
                  <button type="button" class="toggle-btn ${f===y?"active":""}"
                          aria-pressed=${f===y} @click=${()=>this._setPeriodMode(y)}>${v}</button>
                  <button type="button" class="toggle-btn ${"week"===f?"active":""}"
                          aria-pressed=${"week"===f} @click=${()=>this._setPeriodMode("week")}>${i.weeks}</button>
                </div>
              `:S}
            </div>
          </div>

          ${this._err?$`<div class="err" role="status">${i.fetch_error}</div>`:S}

          <div class="chart"
               role="group"
               aria-label=${`${i.chart}: ${l}`}
               aria-describedby=${_?"chart-help":S}
               tabindex=${_?"0":S}
               @pointermove=${this._onChartPointer}
               @pointerup=${this._onChartPointer}
               @pointerleave=${()=>{"pointer"===this._chartHover()?.input&&(this._hover=null)}}
               @focus=${this._onChartFocus}
               @blur=${()=>{"keyboard"===this._chartHover()?.input&&(this._hover=null)}}
               @keydown=${this._onChartKey}>
            <svg viewBox="0 0 ${C} ${M}" aria-hidden="true">
              ${B([c,d,C,M,t,ut,f,a],()=>x`
              ${mt?x`
                <defs>
                  <linearGradient id="mmab-chart-gradient" gradientUnits="userSpaceOnUse"
                                  x1="0" y1="${j(L.min)}" x2="0" y2="${j(L.max)}">
                    ${_t.map(t=>x`<stop offset="${t.offset}%" style=${W({color:t.color})} stop-color="currentColor"></stop>`)}
                  </linearGradient>
                </defs>
              `:S}
              ${Y&&a?x`<text class="yUnit" x="${I-5}" y="${T-6}" text-anchor="end">${a}</text>`:S}

              ${L.ticks.map((t,e)=>{const s=j(t),i=0===e||e===L.ticks.length-1;return x`
                  <line class="${i?"gridHStrong":"gridH"}" x1="${I}" y1="${s}" x2="${I+N}" y2="${s}"></line>
                  ${K?x`<text class="tickText" x="${I-8}" y="${s+4}" text-anchor="end">${Number(t).toFixed(V)}</text>`:S}
                `})}
              ${(()=>{const t=[];for(let e=0;e<=O;e++)if(e%X===0){const s=I+e*U+U/2;t.push(x`<line class="gridV" x1="${s}" y1="${T}" x2="${s}" y2="${T+D}"></line>`)}return t})()}

              ${m?c.map((e,s)=>{const i=d[s];if(!i||i.isEmpty)return S;const r=Number.isFinite(i.min)?i.min:null,o=Number.isFinite(i.max)?i.max:null,n=Number.isFinite(i.mean)?i.mean:null;if(null==r||null==o)return S;const a=(t=>I+t*U+F)(s),l=Yt($t(i,pt),ut),h=j(o),c=j(r),u=Math.max(2,c-h),p=Number(t.bar_radius??4),_=null==n?null:j(n),m=mt||"currentColor";return x`
                  <rect class="compareBar" x="${a}" y="${h}" width="${z}" height="${u}"
                        style=${W({color:l})} fill="${m}" stroke="currentColor" rx="${p}" ry="${p}"></rect>
                  ${null==_?S:x`
                    <line class="avgLineCompare" x1="${a+2}" y1="${_}" x2="${a+z-2}" y2="${_}"></line>
                  `}
                `}):S}

              ${c.map((e,s)=>{if(e.isEmpty)return S;const i=Number.isFinite(e.min)?e.min:null,r=Number.isFinite(e.max)?e.max:null,o=Number.isFinite(e.mean)?e.mean:null;if(null==i||null==r)return S;const n=(t=>I+t*U+F+(m?z+R:0))(s),a=Yt($t(e,pt),ut),l=j(r),h=j(i),c=Math.max(2,h-l),d=Number(t.bar_radius??4),u=null==o?null:j(o),p=mt||"currentColor";return x`
                  <rect class="bar" data-bin=${s} x="${n}" y="${l}" width="${z}" height="${c}"
                        style=${W({color:a})} fill="${p}" stroke="currentColor" rx="${d}" ry="${d}"></rect>
                  ${null==u?S:x`
                    <line class="avgLine" x1="${n+2}" y1="${u}" x2="${n+z-2}" y2="${u}"></line>
                  `}
                `})}

              ${q?c.map((t,i)=>{return i%X!==0?S:x`<text class="xText" x="${I+i*U+U/2}" y="${T+D+16}" text-anchor="middle">${r=t.start,o=f,n=i,a=e,l=s,null==r?"":"hour"===o?Et(r,0):"month"===o?kt(r,a,0===n||0===r.getMonth()):At(r,l)}</text>`;var r,o,n,a,l}):S}
              `)}

              ${Z?(()=>{const t=I+Z.idx*U+U/2;return x`<line class="hoverLine" x1="${t}" y1="${T}" x2="${t}" y2="${T+D}"></line>`})():S}

              <rect class="overlay" x="${I}" y="${T}" width="${N}" height="${D}"></rect>
            </svg>
            <span id="chart-help" class="sr-only">${i.chart_help}</span>
            <span class="sr-only" aria-live="polite">${ct}</span>
            <div class=${dt?"chart-status":"sr-only"} role="status">${dt}</div>

            ${et||m&&st?$`
              <div class="tooltip" aria-hidden="true">
                ${m&&st?$`
                  <div class="tt-grid">
                    <div></div>
                    <div class="tt-head">${ot.top||""}</div>
                    <div class="tt-head">${nt.top||""}</div>
                    ${ot.bottom||nt.bottom?$`
                      <div></div>
                      <div class="tt-sub">${ot.bottom||""}</div>
                      <div class="tt-sub">${nt.bottom||""}</div>
                    `:S}
                    ${lt.map(({label:t,value:e,comparisonValue:s})=>$`
                      <div class="tt-label">${t}</div>
                      <div class="tt-val">${e}</div>
                      <div class="tt-val">${s}</div>
                    `)}
                  </div>
                `:$`
                  <div class="tt-title">${ot.top||""}</div>
                  ${ot.bottom?$`<div class="tt-row"><span class="k">${ot.bottom}</span></div>`:S}
                  ${lt.map(({label:t,value:e})=>$`
                    <div class="tt-row"><span class="k">${t}</span><span class="v">${e}</span></div>
                  `)}
                `}
              </div>
            `:S}
          </div>
        </div>
      </ha-card>
    `}static getConfigElement(){return document.createElement("minmax-avg-bar-card-editor")}})
/*! Bundled license information:

lit-html/lit-html.js:
lit-html/directive.js:
@lit/reactive-element/reactive-element.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/guard.js:
lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/;