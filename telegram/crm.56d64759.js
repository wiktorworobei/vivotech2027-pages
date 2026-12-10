"use strict";(globalThis.webpackChunkvivotech_crm_client||=[]).push([[802],{16718(r,o,a){var e=a(24994);o.A=void 0;var i=e(a(42032)),l=a(74848);o.A=(0,i.default)((0,l.jsx)("path",{d:"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"}),"Add")},81730(r,o,a){var e=a(24994);o.A=void 0;var i=e(a(42032)),l=a(74848);o.A=(0,i.default)((0,l.jsx)("path",{d:"M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM8 9h8v10H8zm7.5-5-1-1h-5l-1 1H5v2h14V4z"}),"DeleteOutline")},39535(r,o,a){var e=a(24994);o.A=void 0;var i=e(a(42032)),l=a(74848);o.A=(0,i.default)((0,l.jsx)("path",{d:"m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"}),"EditOutlined")},58763(r,o,a){a.d(o,{A:()=>x});var e=a(98587),i=a(58168),l=a(96540),n=a(54533),t=a(75659),d=a(11848),s=a(3541),c=a(38413),p=a(31609);function m(r){return(0,p.Ay)("MuiDialogActions",r)}(0,c.A)("MuiDialogActions",["root","spacing"]);var g=a(74848);const u=["className","disableSpacing"],v=(0,d.Ay)("div",{name:"MuiDialogActions",slot:"Root",overridesResolver:(r,o)=>{const{ownerState:a}=r;return[o.root,!a.disableSpacing&&o.spacing]}})(({ownerState:r})=>(0,i.A)({display:"flex",alignItems:"center",padding:8,justifyContent:"flex-end",flex:"0 0 auto"},!r.disableSpacing&&{"& > :not(style) ~ :not(style)":{marginLeft:8}})),x=l.forwardRef(function(r,o){const a=(0,s.A)({props:r,name:"MuiDialogActions"}),{className:l,disableSpacing:d=!1}=a,c=(0,e.A)(a,u),p=(0,i.A)({},a,{disableSpacing:d}),x=(r=>{const{classes:o,disableSpacing:a}=r,e={root:["root",!a&&"spacing"]};return(0,t.A)(e,m,o)})(p);return(0,g.jsx)(v,(0,i.A)({className:(0,n.A)(x.root,l),ownerState:p,ref:o},c))})},87331(r,o,a){var e=a(58168),i=a(98587),l=a(96540),n=a(73896),t=a(57873),d=a(90441),s=a(74848);const c=["label","icon","showInMenu","onClick"],p=l.forwardRef((r,o)=>{const{label:a,icon:p,showInMenu:m,onClick:g}=r,u=(0,i.A)(r,c),v=(0,d.A)();var x;return m?(0,s.jsxs)(n.A,(0,e.A)({ref:o},u,{onClick:g,children:[p&&(0,s.jsx)(t.A,{children:p}),a]})):(0,s.jsx)(v.slots.baseIconButton,(0,e.A)({ref:o,size:"small",role:"menuitem","aria-label":a},u,{onClick:r=>{g&&g(r)}},null==(x=v.slotProps)?void 0:x.baseIconButton,{children:l.cloneElement(p,{fontSize:"small"})}))});a.d(o,["Z",0,p])},90802(r,o,a){a.r(o);var e=a(96540),i=a(58031),l=a(46831),n=a(22477),t=a(69890),d=a(50779),s=a(54433),c=a(2071),p=a(73896),m=a(6347),g=a(58763),u=a(86990),v=a(16718),x=a(81730),h=a(39535),b=a(87331),f=a(9072),w=a(55137),A=a(71879),y=a(72201),C=a(44155),j=a(50917),k=a(20843),M=a(21350),H=a(74848);const S={employee:"Employee",company_admin:"Company admin",super_admin:"Project administrator"},W={employee:"Работа с заказами и данными своей компании.",company_admin:"Полное управление своей компанией, сотрудниками и заказами. Подключение бота и системные настройки выполняет администратор проекта.",super_admin:"Полный доступ ко всем компаниям и системным настройкам CRM."},z={name:"",login:"",email:"",role:"employee",password:"",passwordConfirmation:""};a.d(o,["default",0,()=>{var r,o,a;const{user:I}=(0,k.A)(),{t:T}=(0,M.Bd)(),{data:R=[],isLoading:_}=(0,j.gr)(),{data:L=["employee","company_admin"]}=(0,j.NX)(),[D,{isLoading:N}]=(0,j.i0)(),[B,{isLoading:E}]=(0,j.H7)(),[P]=(0,j.HC)(),[$,q]=(0,e.useState)(null),[F,O]=(0,e.useState)(z),[V,G]=(0,e.useState)(!1),Y="super_admin"===(null==I?void 0:I.role)&&L.includes("super_admin"),Z=L.filter(r=>"super_admin"!==r||Y&&!$),X=[{field:"name",headerName:"Имя",minWidth:180,flex:1},{field:"login",headerName:T("Login"),minWidth:150,flex:1},{field:"email",headerName:"Email",minWidth:230,flex:1},{field:"role",headerName:T("Role"),minWidth:210,valueFormatter:r=>S[r.value]?T(S[r.value]):r.value},{field:"actions",type:"actions",width:110,getActions:r=>"super_admin"===r.row.role?[]:[(0,H.jsx)(b.Z,{icon:(0,H.jsx)(h.A,{}),label:"Редактировать",onClick:()=>{return o=r.row,q(o),O({name:o.name,login:null!==(a=o.login)&&void 0!==a?a:"",email:o.email,role:o.role,password:"",passwordConfirmation:""}),void G(!0);var o,a}},"edit"),(0,H.jsx)(b.Z,{icon:(0,H.jsx)(x.A,{}),label:"Удалить",disabled:r.row.id===(null==I?void 0:I.id),onClick:()=>(async r=>{if(window.confirm(`Удалить пользователя ${r.name}?`))try{await P(r.id).unwrap(),f.oR.success("Пользователь удалён")}catch(r){f.oR.error((0,C.S)(r,"Не удалось удалить пользователя"))}})(r.row)},"delete")]}];return _?(0,H.jsx)(y.A,{}):(0,H.jsxs)(w.Dk,{children:[(0,H.jsxs)(w.zY,{children:[(0,H.jsxs)(w.Fp,{children:[(0,H.jsx)(w.sT,{children:"Пользователи компании"}),(0,H.jsx)(w.I_,{children:Y?"Управление пользователями компании и создание главных администраторов CRM.":"Управление сотрудниками, администраторами и паролями в рамках активной компании."})]}),(0,H.jsx)(A.A,{muiType:"success",text:"Добавить пользователя",leftIcon:(0,H.jsx)(v.A,{}),onClick:()=>{q(null),O(z),G(!0)}})]}),(0,H.jsx)(w.ui,{children:(0,H.jsx)(w.aN,{autoHeight:!0,rows:R,columns:X,pageSizeOptions:[25,50],disableRowSelectionOnClick:!0})}),(0,H.jsxs)(i.A,{open:V,onClose:()=>G(!1),fullWidth:!0,maxWidth:"sm",children:[(0,H.jsx)(l.A,{children:$?"Редактирование пользователя":"Новый пользователь"}),(0,H.jsxs)(n.A,{sx:{display:"grid",gap:2,paddingTop:"12px !important"},children:[(0,H.jsx)(t.A,{required:!(!$||null!==(r=F.login)&&void 0!==r&&r.trim()),label:"Имя",value:F.name,onChange:r=>O({...F,name:r.target.value})}),(0,H.jsx)(t.A,{required:!$||!(null!==(o=F.email)&&void 0!==o&&o.trim()),label:T("Login"),value:F.login,autoComplete:"off",inputProps:{maxLength:128},onChange:r=>O({...F,login:r.target.value})}),(0,H.jsx)(t.A,{type:"email",label:"Email",value:F.email,onChange:r=>O({...F,email:r.target.value})}),(0,H.jsxs)(d.A,{children:[(0,H.jsx)(s.A,{id:"user-role-label",children:T("Role")}),(0,H.jsx)(c.A,{labelId:"user-role-label",label:T("Role"),value:F.role,onChange:r=>O({...F,role:r.target.value}),children:Z.map(r=>(0,H.jsx)(p.A,{value:r,children:T(S[r])},r))}),(0,H.jsx)(m.A,{children:W[F.role]})]}),(0,H.jsx)(t.A,{required:!$,type:"password",label:$?"Новый пароль (необязательно)":"Пароль",value:F.password,autoComplete:"new-password",onChange:r=>O({...F,password:r.target.value}),helperText:"Не менее 8 символов"}),(!!F.password||!$)&&(0,H.jsx)(t.A,{required:!0,type:"password",label:T("Confirm password"),value:F.passwordConfirmation,autoComplete:"new-password",error:!!F.passwordConfirmation&&F.password!==F.passwordConfirmation,helperText:F.passwordConfirmation&&F.password!==F.passwordConfirmation?T("Passwords do not match."):void 0,onChange:r=>O({...F,passwordConfirmation:r.target.value})})]}),(0,H.jsxs)(g.A,{children:[(0,H.jsx)(u.A,{onClick:()=>G(!1),children:"Отмена"}),(0,H.jsx)(u.A,{variant:"contained",onClick:async()=>{if(F.password===F.passwordConfirmation)try{$?await B({id:$.id,body:F}).unwrap():await D(F).unwrap(),f.oR.success($?"Пользователь обновлён":"Пользователь создан"),G(!1)}catch(r){f.oR.error((0,C.S)(r,"Не удалось сохранить пользователя"))}else f.oR.error(T("Passwords do not match."))},disabled:N||E||!Z.includes(F.role)||!(null!==(a=F.login)&&void 0!==a&&a.trim())&&(!$||!F.email.trim()||!F.name.trim())||!$&&!F.password||F.password!==F.passwordConfirmation,children:"Сохранить"})]})]})]})}])},71879(r,o,a){a.d(o,{A:()=>d}),a(96540);var e=a(10382),i=a(11848),l=a(86990);const n=(0,i.Ay)(l.A,{shouldForwardProp:r=>"muiType"!==r&&"horizontalMargin"!==r&&"verticalMargin"!==r&&"bottomMargin"!==r})`
  min-height: var(--control-height);
  padding: 10px 16px;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: var(--shadow-control);
  text-transform: none;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.3;
  text-align: center;
  white-space: normal;

  ${r=>{let{muiType:o}=r;switch(o){case"primary":return e.AH`
          border-color: var(--color-primary-border);
          background: var(--color-primary);
          color: var(--color-on-primary);

          &:hover {
            background: var(--color-primary-hover);
            color: var(--color-on-primary);
          }
        `;case"secondary":return e.AH`
          border-color: var(--color-border-strong);
          background: var(--color-surface);
          color: var(--color-text);

          &:hover {
            border-color: var(--color-primary);
            background: var(--color-primary-soft);
            color: var(--color-primary);
          }
        `;case"success":return e.AH`
          border-color: var(--color-primary);
          background: var(--color-primary);
          color: var(--color-on-primary);

          &:hover {
            background: var(--color-primary-hover);
            color: var(--color-on-primary);
          }
        `;case"error":return e.AH`
          border-color: var(--color-danger-border);
          background: var(--color-danger-soft);
          color: var(--color-danger-text);

          &:hover {
            background: var(--color-danger-soft);
            border-color: var(--color-danger);
            color: var(--color-danger-text);
          }
        `;case"edit":return e.AH`
          border-color: var(--color-warning-border);
          background: var(--color-warning-soft);
          color: var(--color-warning-text);

          &:hover {
            background: var(--color-warning-soft);
            border-color: var(--color-warning);
            color: var(--color-warning-text);
          }
        `;case"info":return e.AH`
          border-color: var(--color-primary-border);
          background: var(--color-primary-soft);
          color: var(--color-primary);

          &:hover {
            background: var(--color-primary-soft-hover);
            color: var(--color-primary-hover);
          }
        `;default:return e.AH`
          &:hover {
            border-color: var(--color-border-strong);
            background: var(--color-surface-soft);
            color: var(--color-text);
          }
        `}}}

  &:disabled {
    border-color: var(--color-border);
    background: var(--color-disabled);
    color: var(--color-disabled-text);
    box-shadow: none;
  }

  ${r=>e.AH`
  ${!0===r.horizontalMargin&&e.AH`
    margin-left: 8px;
    margin-right: 8px;
  `}

  ${!0===r.verticalMargin&&e.AH`
    margin-top: 8px;
    margin-bottom: 8px;
  `}

  ${!0===r.bottomMargin&&e.AH`
    margin-top: 8px;
    margin-bottom: 24px;
  `}
`}
`;var t=a(74848);const d=r=>{let{fullWidth:o,type:a,onClick:e,leftIcon:i,rightIcon:l,text:d,muiType:s,horizontalMargin:c,verticalMargin:p,bottomMargin:m,disabled:g,ariaLabel:u}=r;return(0,t.jsx)(n,{fullWidth:o,type:a,muiType:s,startIcon:i,endIcon:l,onClick:e,verticalMargin:p||!1,horizontalMargin:c||!1,bottomMargin:m||!1,disabled:g,"aria-label":u,children:d})}},55137(r,o,a){var e=a(96540),i=a(882),l=a(11848),n=a(29795),t=a(21350);const d=i.Ay.div({width:"100%",maxWidth:"var(--app-content-width, 1440px)",minWidth:0,margin:"0 auto",textAlign:"left"}),s=i.Ay.div({display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:"16px 24px",marginBottom:"24px","@media (max-width: 760px)":{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",marginBottom:"18px"}}),c=i.Ay.div({display:"grid",gap:"6px",minWidth:0}),p=i.Ay.h1({margin:0,color:"var(--color-text)",fontSize:"clamp(24px, 2.35vw, 34px)",fontWeight:800,letterSpacing:"-.04em",lineHeight:1.2,overflowWrap:"anywhere"}),m=i.Ay.p({maxWidth:"720px",margin:0,color:"var(--color-muted)",fontSize:"14px",fontWeight:450,lineHeight:1.6}),g=i.Ay.section({width:"100%",minWidth:0,padding:"var(--panel-padding)",background:"var(--color-surface)",border:"1px solid var(--color-border)",borderRadius:"var(--radius-xl)",boxShadow:"var(--shadow-soft)"}),u=i.Ay.div({display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:"12px",width:"100%",marginBottom:"14px","@media (max-width: 760px)":{display:"grid",gridTemplateColumns:"minmax(0, 1fr)"}}),v=i.Ay.div({display:"flex",alignItems:"center",gap:"10px",flexWrap:"wrap"}),x=i.Ay.div({display:"grid",alignItems:"start",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:"12px","@media (max-width: 760px)":{gridTemplateColumns:"minmax(0, 1fr)"}}),h=i.Ay.form({display:"grid",gridTemplateColumns:"minmax(0, 1fr)",alignItems:"start",gap:"14px",width:"min(720px, 100%)",minWidth:0,padding:"var(--panel-padding)",background:"var(--color-surface)",border:"1px solid var(--color-border)",borderRadius:"16px",boxShadow:"var(--shadow-soft)","@media (max-width: 560px)":{gap:"12px",padding:"14px"}}),b=i.Ay.div({display:"grid",placeItems:"center",gap:"8px",minHeight:"220px",padding:"28px",color:"var(--color-muted)",textAlign:"center",background:"var(--color-surface)",border:"1px dashed var(--color-border-strong)",borderRadius:"16px"}),f=(i.Ay.div({marginBottom:"8px",color:"var(--color-danger)",fontSize:"13px",fontWeight:650}),(0,l.Ay)(n.zh)({width:"100%",minWidth:0,"&.MuiDataGrid-autoHeight":{overflow:"visible","& .MuiDataGrid-main":{overflow:"visible"},"& .MuiDataGrid-columnHeaders":{position:"sticky",top:"var(--app-header-height)",zIndex:2,backgroundColor:"var(--color-surface-soft)",boxShadow:"0 1px 0 var(--color-border)"}}}));a.d(o,["Dk",0,d,"Fp",0,c,"I_",0,m,"M7",0,u,"aN",0,r=>{const{language:o}=(0,t.Bd)(),a=(0,e.useMemo)(()=>({...(0,t.it)(o),...r.localeText}),[o,r.localeText]);return e.createElement(f,{...r,localeText:a})},"kA",0,h,"pp",0,b,"sT",0,p,"ui",0,g,"vY",0,x,"v_",0,v,"zY",0,s])}}]);