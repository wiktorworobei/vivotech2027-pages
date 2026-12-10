"use strict";(globalThis.webpackChunkvivotech_crm_client||=[]).push([[2432],{3709(r,e,t){var a=t(4994);e.A=void 0;var n=a(t(9526)),o=t(4414);e.A=(0,n.default)((0,o.jsx)("path",{d:"M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9m-1 5v5l4.25 2.52.77-1.28-3.52-2.09V8z"}),"HistoryOutlined")},7514(r,e,t){var a=t(4994);e.A=void 0;var n=a(t(9526)),o=t(4414);e.A=(0,n.default)((0,o.jsx)("path",{d:"M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8zm4 18H6V4h7v5h5zM8 15.01l1.41 1.41L11 14.84V19h2v-4.16l1.59 1.59L16 15.01 12.01 11z"}),"UploadFileOutlined")},9739(r,e,t){t.d(e,{A:()=>p});var a=t(8587),n=t(8168),o=t(9950),i=t(533),s=t(8465),l=t(9254),c=t(8283),u=t(1763),d=t(423);function f(r){return(0,d.Ay)("MuiDialogActions",r)}(0,u.A)("MuiDialogActions",["root","spacing"]);var m=t(4414);const b=["className","disableSpacing"],v=(0,l.Ay)("div",{name:"MuiDialogActions",slot:"Root",overridesResolver:(r,e)=>{const{ownerState:t}=r;return[e.root,!t.disableSpacing&&e.spacing]}})(r=>{let{ownerState:e}=r;return(0,n.A)({display:"flex",alignItems:"center",padding:8,justifyContent:"flex-end",flex:"0 0 auto"},!e.disableSpacing&&{"& > :not(style) ~ :not(style)":{marginLeft:8}})}),p=o.forwardRef(function(r,e){const t=(0,c.A)({props:r,name:"MuiDialogActions"}),{className:o,disableSpacing:l=!1}=t,u=(0,a.A)(t,b),d=(0,n.A)({},t,{disableSpacing:l}),p=(r=>{const{classes:e,disableSpacing:t}=r,a={root:["root",!t&&"spacing"]};return(0,s.A)(a,f,e)})(d);return(0,m.jsx)(v,(0,n.A)({className:(0,i.A)(p.root,o),ownerState:d,ref:e},u))})},6699(r,e,t){t.d(e,{A:()=>H});var a=t(8587),n=t(8168),o=t(9950),i=t(533),s=t(8465),l=t(1866),c=t(7083),u=t(1676),d=t(4857),f=t(9254),m=t(8283),b=t(1763),v=t(423);function p(r){return(0,v.Ay)("MuiLinearProgress",r)}(0,b.A)("MuiLinearProgress",["root","colorPrimary","colorSecondary","determinate","indeterminate","buffer","query","dashed","dashedColorPrimary","dashedColorSecondary","bar","barColorPrimary","barColorSecondary","bar1Indeterminate","bar1Determinate","bar1Buffer","bar2Indeterminate","bar2Buffer"]);var h=t(4414);const g=["className","color","value","valueBuffer","variant"];let A,y,w,S,C,M,x=r=>r;const $=(0,l.i7)(A||(A=x`
  0% {
    left: -35%;
    right: 100%;
  }

  60% {
    left: 100%;
    right: -90%;
  }

  100% {
    left: 100%;
    right: -90%;
  }
`)),k=(0,l.i7)(y||(y=x`
  0% {
    left: -200%;
    right: 100%;
  }

  60% {
    left: 107%;
    right: -8%;
  }

  100% {
    left: 107%;
    right: -8%;
  }
`)),L=(0,l.i7)(w||(w=x`
  0% {
    opacity: 1;
    background-position: 0 -23px;
  }

  60% {
    opacity: 0;
    background-position: 0 -23px;
  }

  100% {
    opacity: 1;
    background-position: -200px -23px;
  }
`)),P=(r,e)=>"inherit"===e?"currentColor":r.vars?r.vars.palette.LinearProgress[`${e}Bg`]:"light"===r.palette.mode?(0,c.a)(r.palette[e].main,.62):(0,c.e$)(r.palette[e].main,.5),B=(0,f.Ay)("span",{name:"MuiLinearProgress",slot:"Root",overridesResolver:(r,e)=>{const{ownerState:t}=r;return[e.root,e[`color${(0,u.A)(t.color)}`],e[t.variant]]}})(r=>{let{ownerState:e,theme:t}=r;return(0,n.A)({position:"relative",overflow:"hidden",display:"block",height:4,zIndex:0,"@media print":{colorAdjust:"exact"},backgroundColor:P(t,e.color)},"inherit"===e.color&&"buffer"!==e.variant&&{backgroundColor:"none","&::before":{content:'""',position:"absolute",left:0,top:0,right:0,bottom:0,backgroundColor:"currentColor",opacity:.3}},"buffer"===e.variant&&{backgroundColor:"transparent"},"query"===e.variant&&{transform:"rotate(180deg)"})}),I=(0,f.Ay)("span",{name:"MuiLinearProgress",slot:"Dashed",overridesResolver:(r,e)=>{const{ownerState:t}=r;return[e.dashed,e[`dashedColor${(0,u.A)(t.color)}`]]}})(r=>{let{ownerState:e,theme:t}=r;const a=P(t,e.color);return(0,n.A)({position:"absolute",marginTop:0,height:"100%",width:"100%"},"inherit"===e.color&&{opacity:.3},{backgroundImage:`radial-gradient(${a} 0%, ${a} 16%, transparent 42%)`,backgroundSize:"10px 10px",backgroundPosition:"0 -23px"})},(0,l.AH)(S||(S=x`
    animation: ${0} 3s infinite linear;
  `),L)),j=(0,f.Ay)("span",{name:"MuiLinearProgress",slot:"Bar1",overridesResolver:(r,e)=>{const{ownerState:t}=r;return[e.bar,e[`barColor${(0,u.A)(t.color)}`],("indeterminate"===t.variant||"query"===t.variant)&&e.bar1Indeterminate,"determinate"===t.variant&&e.bar1Determinate,"buffer"===t.variant&&e.bar1Buffer]}})(r=>{let{ownerState:e,theme:t}=r;return(0,n.A)({width:"100%",position:"absolute",left:0,bottom:0,top:0,transition:"transform 0.2s linear",transformOrigin:"left",backgroundColor:"inherit"===e.color?"currentColor":(t.vars||t).palette[e.color].main},"determinate"===e.variant&&{transition:"transform .4s linear"},"buffer"===e.variant&&{zIndex:1,transition:"transform .4s linear"})},r=>{let{ownerState:e}=r;return("indeterminate"===e.variant||"query"===e.variant)&&(0,l.AH)(C||(C=x`
      width: auto;
      animation: ${0} 2.1s cubic-bezier(0.65, 0.815, 0.735, 0.395) infinite;
    `),$)}),z=(0,f.Ay)("span",{name:"MuiLinearProgress",slot:"Bar2",overridesResolver:(r,e)=>{const{ownerState:t}=r;return[e.bar,e[`barColor${(0,u.A)(t.color)}`],("indeterminate"===t.variant||"query"===t.variant)&&e.bar2Indeterminate,"buffer"===t.variant&&e.bar2Buffer]}})(r=>{let{ownerState:e,theme:t}=r;return(0,n.A)({width:"100%",position:"absolute",left:0,bottom:0,top:0,transition:"transform 0.2s linear",transformOrigin:"left"},"buffer"!==e.variant&&{backgroundColor:"inherit"===e.color?"currentColor":(t.vars||t).palette[e.color].main},"inherit"===e.color&&{opacity:.3},"buffer"===e.variant&&{backgroundColor:P(t,e.color),transition:"transform .4s linear"})},r=>{let{ownerState:e}=r;return("indeterminate"===e.variant||"query"===e.variant)&&(0,l.AH)(M||(M=x`
      width: auto;
      animation: ${0} 2.1s cubic-bezier(0.165, 0.84, 0.44, 1) 1.15s infinite;
    `),k)}),H=o.forwardRef(function(r,e){const t=(0,m.A)({props:r,name:"MuiLinearProgress"}),{className:o,color:l="primary",value:c,valueBuffer:f,variant:b="indeterminate"}=t,v=(0,a.A)(t,g),A=(0,n.A)({},t,{color:l,variant:b}),y=(r=>{const{classes:e,variant:t,color:a}=r,n={root:["root",`color${(0,u.A)(a)}`,t],dashed:["dashed",`dashedColor${(0,u.A)(a)}`],bar1:["bar",`barColor${(0,u.A)(a)}`,("indeterminate"===t||"query"===t)&&"bar1Indeterminate","determinate"===t&&"bar1Determinate","buffer"===t&&"bar1Buffer"],bar2:["bar","buffer"!==t&&`barColor${(0,u.A)(a)}`,"buffer"===t&&`color${(0,u.A)(a)}`,("indeterminate"===t||"query"===t)&&"bar2Indeterminate","buffer"===t&&"bar2Buffer"]};return(0,s.A)(n,p,e)})(A),w=(0,d.A)(),S={},C={bar1:{},bar2:{}};if("determinate"===b||"buffer"===b)if(void 0!==c){S["aria-valuenow"]=Math.round(c),S["aria-valuemin"]=0,S["aria-valuemax"]=100;let r=c-100;"rtl"===w.direction&&(r=-r),C.bar1.transform=`translateX(${r}%)`}else 0;if("buffer"===b)if(void 0!==f){let r=(f||0)-100;"rtl"===w.direction&&(r=-r),C.bar2.transform=`translateX(${r}%)`}else 0;return(0,h.jsxs)(B,(0,n.A)({className:(0,i.A)(y.root,o),ownerState:A,role:"progressbar"},S,{ref:e},v,{children:["buffer"===b?(0,h.jsx)(I,{className:y.dashed,ownerState:A}):null,(0,h.jsx)(j,{className:y.bar1,ownerState:A,style:C.bar1}),"determinate"===b?null:(0,h.jsx)(z,{className:y.bar2,ownerState:A,style:C.bar2})]}))})},2433(r,e,t){let a;t.d(e,{A:()=>d});var n=t(9950),o=t(1522),i=t(357),s=t(9044);function l(r,e,t,a,o){const[i,l]=n.useState(()=>o&&t?t(r).matches:a?a(r).matches:e);return(0,s.A)(()=>{let e=!0;if(!t)return;const a=t(r),n=()=>{e&&l(a.matches)};return n(),a.addListener(n),()=>{e=!1,a.removeListener(n)}},[r,t]),i}const c=(a||(a=t.t(n,2))).useSyncExternalStore;function u(r,e,t,a,o){const i=n.useCallback(()=>e,[e]),s=n.useMemo(()=>{if(o&&t)return()=>t(r).matches;if(null!==a){const{matches:e}=a(r);return()=>e}return i},[i,r,a,o,t]),[l,u]=n.useMemo(()=>{if(null===t)return[i,()=>()=>{}];const e=t(r);return[()=>e.matches,r=>(e.addListener(r),()=>{e.removeListener(r)})]},[i,t,r]);return c(u,l,s)}function d(r){let e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};const t=(0,i.A)(),a="undefined"!==typeof window&&"undefined"!==typeof window.matchMedia,{defaultMatches:n=!1,matchMedia:s=(a?window.matchMedia:null),ssrMatchMedia:d=null,noSsr:f=!1}=(0,o.A)({name:"MuiUseMediaQuery",props:e,theme:t});let m="function"===typeof r?r(t):r;m=m.replace(/^@media( ?)/m,"");return(void 0!==c?u:l)(m,n,s,d,f)}}}]);