import{c,r as d,j as e}from"./index-HJLEWv2M.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=c("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=c("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r=c("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);function i({title:n,children:o,onClose:a,wide:t=!1}){return d.useEffect(()=>{const s=l=>l.key==="Escape"&&a();return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[a]),e.jsx("div",{className:"modal-backdrop",role:"presentation",onMouseDown:a,children:e.jsxs("section",{className:`modal ${t?"modal-wide":""}`,role:"dialog","aria-modal":"true","aria-label":n,onMouseDown:s=>s.stopPropagation(),children:[e.jsxs("div",{className:"modal-heading",children:[e.jsx("h2",{children:n}),e.jsx("button",{className:"icon-button",onClick:a,"aria-label":"Close dialog",children:e.jsx(r,{size:20})})]}),o]})})}function x({title:n="Are you sure?",description:o,onCancel:a,onConfirm:t,busy:s}){return e.jsxs(i,{title:n,onClose:a,children:[e.jsx("p",{className:"modal-copy",children:o}),e.jsxs("div",{className:"form-actions",children:[e.jsx("button",{className:"button button-secondary",onClick:a,children:"Cancel"}),e.jsx("button",{className:"button button-danger",onClick:t,disabled:s,children:s?"Deleting…":"Delete"})]})]})}export{x as C,i as M,u as P,h as T,r as X};
