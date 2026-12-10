"use strict";(globalThis.webpackChunkvivotech_crm_client||=[]).push([[1516],{4873(r,o,e){e.d(o,{A:()=>f});var a=e(9950),i=e(3464),l=e(33),n=e(8170),t=e(3230),d=e(5429),s=e(8145),c=e(3266),m=e(9739),p=e(226),u=e(9348),g=e(8965),v=e(3321),h=e(9827),x=e(9459),b=e(4414);function f(r){var o,e,f;let{user:A,onClose:w}=r;const{t:y}=(0,v.Bd)(),[j,C]=(0,a.useState)({name:A.name,login:null!==(o=A.login)&&void 0!==o?o:"",email:A.email,homeFirmId:null!==(e=A.defaultFirmId)&&void 0!==e?e:null}),[k,I]=(0,a.useState)(""),[M,{isLoading:S}]=(0,x.zi)(),{data:H=[],isLoading:W}=(0,h.PC)(),z=null!==j.homeFirmId&&!H.some(r=>r.id===j.homeFirmId);return(0,b.jsxs)(i.A,{open:!0,fullWidth:!0,maxWidth:"sm",onClose:()=>{S||w()},"aria-labelledby":"project-administrator-card-title",children:[(0,b.jsx)(l.A,{id:"project-administrator-card-title",children:"\u041a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f"}),(0,b.jsxs)("form",{onSubmit:async r=>{if(r.preventDefault(),!S){I("");try{await M({id:A.id,body:j}).unwrap(),u.oR.success("\u041a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0430"),w()}catch(o){I((0,g.S)(o,"\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043a\u0430\u0440\u0442\u043e\u0447\u043a\u0443 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f"))}}},children:[(0,b.jsx)(n.A,{children:(0,b.jsxs)(t.A,{spacing:2,sx:{pt:1},children:[k&&(0,b.jsx)(d.A,{severity:"error",children:k}),(0,b.jsx)(s.A,{required:!0,label:"\u0418\u043c\u044f",value:j.name,inputProps:{maxLength:120},disabled:S,onChange:r=>C({...j,name:r.target.value})}),(0,b.jsx)(s.A,{required:!j.email.trim(),label:y("Login"),value:j.login,inputProps:{maxLength:128},disabled:S,autoComplete:"off",onChange:r=>C({...j,login:r.target.value})}),(0,b.jsx)(s.A,{type:"email",label:"Email",value:j.email,inputProps:{maxLength:254},disabled:S,onChange:r=>C({...j,email:r.target.value})}),(0,b.jsx)(s.A,{label:y("Role"),value:y("Project administrator"),InputProps:{readOnly:!0}}),(0,b.jsxs)(s.A,{select:!0,label:"\u041e\u0441\u043d\u043e\u0432\u043d\u0430\u044f \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u044f",value:null!==(f=j.homeFirmId)&&void 0!==f?f:"",disabled:S||W,onChange:r=>C({...j,homeFirmId:r.target.value?Number(r.target.value):null}),children:[(0,b.jsx)(c.A,{value:"",children:"\u0411\u0435\u0437 \u043e\u0441\u043d\u043e\u0432\u043d\u043e\u0439 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438"}),z&&(0,b.jsx)(c.A,{value:j.homeFirmId,disabled:!0,children:A.firmName||"\u0422\u0435\u043a\u0443\u0449\u0430\u044f \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u044f"}),H.filter(r=>!r.isBlocked||r.id===j.homeFirmId).map(r=>(0,b.jsx)(c.A,{value:r.id,disabled:r.isBlocked,children:r.name},r.id))]})]})}),(0,b.jsxs)(m.A,{children:[(0,b.jsx)(p.A,{disabled:S,onClick:w,children:"\u041e\u0442\u043c\u0435\u043d\u0430"}),(0,b.jsx)(p.A,{type:"submit",variant:"contained",disabled:S||!j.name.trim()||!j.login.trim()&&!j.email.trim(),children:"\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c"})]})]})]})}},1516(r,o,e){e.r(o);var a=e(9950),i=e(3464),l=e(33),n=e(8170),t=e(8145),d=e(5979),s=e(3788),c=e(6),m=e(3266),p=e(4516),u=e(9739),g=e(226),v=e(9532),h=e(6592),x=e(6089),b=e(7489),f=e(9348),A=e(475),w=e(8977),y=e(7961),j=e(8965),C=e(9459),k=e(5353),I=e(3321),M=e(4873),S=e(4414);const H={employee:"Employee",company_admin:"Company admin",super_admin:"Project administrator"},W={employee:"\u0420\u0430\u0431\u043e\u0442\u0430 \u0441 \u0437\u0430\u043a\u0430\u0437\u0430\u043c\u0438 \u0438 \u0434\u0430\u043d\u043d\u044b\u043c\u0438 \u0441\u0432\u043e\u0435\u0439 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438.",company_admin:"\u041f\u043e\u043b\u043d\u043e\u0435 \u0443\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435 \u0441\u0432\u043e\u0435\u0439 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0435\u0439, \u0441\u043e\u0442\u0440\u0443\u0434\u043d\u0438\u043a\u0430\u043c\u0438 \u0438 \u0437\u0430\u043a\u0430\u0437\u0430\u043c\u0438. \u041f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u0435 \u0431\u043e\u0442\u0430 \u0438 \u0441\u0438\u0441\u0442\u0435\u043c\u043d\u044b\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u0432\u044b\u043f\u043e\u043b\u043d\u044f\u0435\u0442 \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440 \u043f\u0440\u043e\u0435\u043a\u0442\u0430.",super_admin:"\u041f\u043e\u043b\u043d\u044b\u0439 \u0434\u043e\u0441\u0442\u0443\u043f \u043a\u043e \u0432\u0441\u0435\u043c \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u044f\u043c \u0438 \u0441\u0438\u0441\u0442\u0435\u043c\u043d\u044b\u043c \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430\u043c CRM."},z={name:"",login:"",email:"",role:"employee",password:"",passwordConfirmation:""},R=()=>{var r,o,e;const{user:R}=(0,k.A)(),{t:T}=(0,I.Bd)(),{data:L=[],isLoading:_}=(0,C.gr)(),{data:F=["employee","company_admin"]}=(0,C.NX)(),[N,{isLoading:P}]=(0,C.i0)(),[B,{isLoading:D}]=(0,C.H7)(),[E]=(0,C.HC)(),[q,$]=(0,a.useState)(null),[O,V]=(0,a.useState)(null),[Z,G]=(0,a.useState)(z),[Y,X]=(0,a.useState)(!1),J="super_admin"===(null===R||void 0===R?void 0:R.role)&&F.includes("super_admin"),K=F.filter(r=>"super_admin"!==r||J&&!q),Q=[{field:"name",headerName:"\u0418\u043c\u044f",minWidth:180,flex:1},{field:"login",headerName:T("Login"),minWidth:150,flex:1},{field:"email",headerName:"Email",minWidth:230,flex:1},{field:"role",headerName:T("Role"),minWidth:210,valueFormatter:r=>H[r.value]?T(H[r.value]):r.value},{field:"actions",type:"actions",width:110,getActions:r=>"super_admin"===r.row.role?"super_admin"===(null===R||void 0===R?void 0:R.role)?[(0,S.jsx)(b.Z,{icon:(0,S.jsx)(x.A,{}),label:"\u041a\u0430\u0440\u0442\u043e\u0447\u043a\u0430 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f",onClick:()=>V(r.row)},"profile")]:[]:[(0,S.jsx)(b.Z,{icon:(0,S.jsx)(x.A,{}),label:"\u0420\u0435\u0434\u0430\u043a\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c",onClick:()=>(r=>{var o;$(r),G({name:r.name,login:null!==(o=r.login)&&void 0!==o?o:"",email:r.email,role:r.role,password:"",passwordConfirmation:""}),X(!0)})(r.row)},"edit"),(0,S.jsx)(b.Z,{icon:(0,S.jsx)(h.A,{}),label:"\u0423\u0434\u0430\u043b\u0438\u0442\u044c",disabled:r.row.id===(null===R||void 0===R?void 0:R.id),onClick:()=>(async r=>{if(window.confirm(`\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f ${r.name}?`))try{await E(r.id).unwrap(),f.oR.success("\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u0443\u0434\u0430\u043b\u0451\u043d")}catch(o){f.oR.error((0,j.S)(o,"\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0443\u0434\u0430\u043b\u0438\u0442\u044c \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f"))}})(r.row)},"delete")]}];return _?(0,S.jsx)(y.A,{}):(0,S.jsxs)(A.Dk,{children:[(0,S.jsxs)(A.zY,{children:[(0,S.jsxs)(A.Fp,{children:[(0,S.jsx)(A.sT,{children:"\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0438 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438"}),(0,S.jsx)(A.I_,{children:J?"\u0423\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f\u043c\u0438 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438 \u0438 \u0441\u043e\u0437\u0434\u0430\u043d\u0438\u0435 \u0433\u043b\u0430\u0432\u043d\u044b\u0445 \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u043e\u0432 CRM.":"\u0423\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435 \u0441\u043e\u0442\u0440\u0443\u0434\u043d\u0438\u043a\u0430\u043c\u0438, \u0430\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440\u0430\u043c\u0438 \u0438 \u043f\u0430\u0440\u043e\u043b\u044f\u043c\u0438 \u0432 \u0440\u0430\u043c\u043a\u0430\u0445 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0439 \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438."})]}),(0,S.jsx)(w.A,{muiType:"success",text:"\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f",leftIcon:(0,S.jsx)(v.A,{}),onClick:()=>{$(null),G(z),X(!0)}})]}),(0,S.jsx)(A.ui,{children:(0,S.jsx)(A.aN,{autoHeight:!0,rows:L,columns:Q,pageSizeOptions:[25,50],disableRowSelectionOnClick:!0})}),O&&(0,S.jsx)(M.A,{user:O,onClose:()=>V(null)}),(0,S.jsxs)(i.A,{open:Y,onClose:()=>X(!1),fullWidth:!0,maxWidth:"sm",children:[(0,S.jsx)(l.A,{children:q?"\u0420\u0435\u0434\u0430\u043a\u0442\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f":"\u041d\u043e\u0432\u044b\u0439 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c"}),(0,S.jsxs)(n.A,{sx:{display:"grid",gap:2,paddingTop:"12px !important"},children:[(0,S.jsx)(t.A,{required:!!q&&!(null!==(r=Z.login)&&void 0!==r&&r.trim()),label:"\u0418\u043c\u044f",value:Z.name,onChange:r=>G({...Z,name:r.target.value})}),(0,S.jsx)(t.A,{required:!q||!(null!==(o=Z.email)&&void 0!==o&&o.trim()),label:T("Login"),value:Z.login,autoComplete:"off",inputProps:{maxLength:128},onChange:r=>G({...Z,login:r.target.value})}),(0,S.jsx)(t.A,{type:"email",label:"Email",value:Z.email,onChange:r=>G({...Z,email:r.target.value})}),(0,S.jsxs)(d.A,{children:[(0,S.jsx)(s.A,{id:"user-role-label",children:T("Role")}),(0,S.jsx)(c.A,{labelId:"user-role-label",label:T("Role"),value:Z.role,onChange:r=>G({...Z,role:r.target.value}),children:K.map(r=>(0,S.jsx)(m.A,{value:r,children:T(H[r])},r))}),(0,S.jsx)(p.A,{children:W[Z.role]})]}),(0,S.jsx)(t.A,{required:!q,type:"password",label:q?"\u041d\u043e\u0432\u044b\u0439 \u043f\u0430\u0440\u043e\u043b\u044c (\u043d\u0435\u043e\u0431\u044f\u0437\u0430\u0442\u0435\u043b\u044c\u043d\u043e)":"\u041f\u0430\u0440\u043e\u043b\u044c",value:Z.password,autoComplete:"new-password",onChange:r=>G({...Z,password:r.target.value}),helperText:"\u041d\u0435 \u043c\u0435\u043d\u0435\u0435 8 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432"}),(!!Z.password||!q)&&(0,S.jsx)(t.A,{required:!0,type:"password",label:T("Confirm password"),value:Z.passwordConfirmation,autoComplete:"new-password",error:!!Z.passwordConfirmation&&Z.password!==Z.passwordConfirmation,helperText:Z.passwordConfirmation&&Z.password!==Z.passwordConfirmation?T("Passwords do not match."):void 0,onChange:r=>G({...Z,passwordConfirmation:r.target.value})})]}),(0,S.jsxs)(u.A,{children:[(0,S.jsx)(g.A,{onClick:()=>X(!1),children:"\u041e\u0442\u043c\u0435\u043d\u0430"}),(0,S.jsx)(g.A,{variant:"contained",onClick:async()=>{if(Z.password===Z.passwordConfirmation)try{q?await B({id:q.id,body:Z}).unwrap():await N(Z).unwrap(),f.oR.success(q?"\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u043e\u0431\u043d\u043e\u0432\u043b\u0451\u043d":"\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u0441\u043e\u0437\u0434\u0430\u043d"),X(!1)}catch(r){f.oR.error((0,j.S)(r,"\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f"))}else f.oR.error(T("Passwords do not match."))},disabled:P||D||!K.includes(Z.role)||!(null!==(e=Z.login)&&void 0!==e&&e.trim())&&(!q||!Z.email.trim()||!Z.name.trim())||!q&&!Z.password||Z.password!==Z.passwordConfirmation,children:"\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c"})]})]})]})};e.d(o,["default",0,R])},8977(r,o,e){e.d(o,{A:()=>d});e(9950);var a=e(1866),i=e(9254),l=e(226);const n=(0,i.Ay)(l.A,{shouldForwardProp:r=>"muiType"!==r&&"horizontalMargin"!==r&&"verticalMargin"!==r&&"bottomMargin"!==r})`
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

  ${r=>{let{muiType:o}=r;switch(o){case"primary":return a.AH`
          border-color: var(--color-primary-border);
          background: var(--color-primary);
          color: var(--color-on-primary);

          &:hover {
            background: var(--color-primary-hover);
            color: var(--color-on-primary);
          }
        `;case"secondary":return a.AH`
          border-color: var(--color-border-strong);
          background: var(--color-surface);
          color: var(--color-text);

          &:hover {
            border-color: var(--color-primary);
            background: var(--color-primary-soft);
            color: var(--color-primary);
          }
        `;case"success":return a.AH`
          border-color: var(--color-primary);
          background: var(--color-primary);
          color: var(--color-on-primary);

          &:hover {
            background: var(--color-primary-hover);
            color: var(--color-on-primary);
          }
        `;case"error":return a.AH`
          border-color: var(--color-danger-border);
          background: var(--color-danger-soft);
          color: var(--color-danger-text);

          &:hover {
            background: var(--color-danger-soft);
            border-color: var(--color-danger);
            color: var(--color-danger-text);
          }
        `;case"edit":return a.AH`
          border-color: var(--color-warning-border);
          background: var(--color-warning-soft);
          color: var(--color-warning-text);

          &:hover {
            background: var(--color-warning-soft);
            border-color: var(--color-warning);
            color: var(--color-warning-text);
          }
        `;case"info":return a.AH`
          border-color: var(--color-primary-border);
          background: var(--color-primary-soft);
          color: var(--color-primary);

          &:hover {
            background: var(--color-primary-soft-hover);
            color: var(--color-primary-hover);
          }
        `;default:return a.AH`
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

  ${r=>a.AH`
  ${!0===r.horizontalMargin&&a.AH`
    margin-left: 8px;
    margin-right: 8px;
  `}

  ${!0===r.verticalMargin&&a.AH`
    margin-top: 8px;
    margin-bottom: 8px;
  `}

  ${!0===r.bottomMargin&&a.AH`
    margin-top: 8px;
    margin-bottom: 24px;
  `}
`}
`;var t=e(4414);const d=r=>{let{fullWidth:o,type:e,onClick:a,leftIcon:i,rightIcon:l,text:d,muiType:s,horizontalMargin:c,verticalMargin:m,bottomMargin:p,disabled:u,ariaLabel:g}=r;return(0,t.jsx)(n,{fullWidth:o,type:e,muiType:s,startIcon:i,endIcon:l,onClick:a,verticalMargin:m||!1,horizontalMargin:c||!1,bottomMargin:p||!1,disabled:u,"aria-label":g,children:d})}},475(r,o,e){var a=e(9950),i=e(132),l=e(9254),n=e(4951),t=e(3321);const d=i.Ay.div({width:"100%",maxWidth:"var(--app-content-width, 1440px)",minWidth:0,margin:"0 auto",textAlign:"left"}),s=i.Ay.div({display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:"16px 24px",marginBottom:"24px","@media (max-width: 760px)":{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",marginBottom:"18px"}}),c=i.Ay.div({display:"grid",gap:"6px",minWidth:0}),m=i.Ay.h1({margin:0,color:"var(--color-text)",fontSize:"clamp(24px, 2.35vw, 34px)",fontWeight:800,letterSpacing:"-.04em",lineHeight:1.2,overflowWrap:"anywhere"}),p=i.Ay.p({maxWidth:"720px",margin:0,color:"var(--color-muted)",fontSize:"14px",fontWeight:450,lineHeight:1.6}),u=i.Ay.section({width:"100%",minWidth:0,padding:"var(--panel-padding)",background:"var(--color-surface)",border:"1px solid var(--color-border)",borderRadius:"var(--radius-xl)",boxShadow:"var(--shadow-soft)"}),g=i.Ay.div({display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"space-between",gap:"12px",width:"100%",marginBottom:"14px","@media (max-width: 760px)":{display:"grid",gridTemplateColumns:"minmax(0, 1fr)"}}),v=i.Ay.div({display:"flex",alignItems:"center",gap:"10px",flexWrap:"wrap"}),h=i.Ay.div({display:"grid",alignItems:"start",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:"12px","@media (max-width: 760px)":{gridTemplateColumns:"minmax(0, 1fr)"}}),x=i.Ay.form({display:"grid",gridTemplateColumns:"minmax(0, 1fr)",alignItems:"start",gap:"14px",width:"min(720px, 100%)",minWidth:0,padding:"var(--panel-padding)",background:"var(--color-surface)",border:"1px solid var(--color-border)",borderRadius:"16px",boxShadow:"var(--shadow-soft)","@media (max-width: 560px)":{gap:"12px",padding:"14px"}}),b=i.Ay.div({display:"grid",placeItems:"center",gap:"8px",minHeight:"220px",padding:"28px",color:"var(--color-muted)",textAlign:"center",background:"var(--color-surface)",border:"1px dashed var(--color-border-strong)",borderRadius:"16px"}),f=(i.Ay.div({marginBottom:"8px",color:"var(--color-danger)",fontSize:"13px",fontWeight:650}),(0,l.Ay)(n.zh)({width:"100%",minWidth:0,"&.MuiDataGrid-autoHeight":{overflow:"visible","& .MuiDataGrid-main":{overflow:"visible"},"& .MuiDataGrid-columnHeaders":{position:"sticky",top:"var(--app-header-height)",zIndex:2,backgroundColor:"var(--color-surface-soft)",boxShadow:"0 1px 0 var(--color-border)"}}}));e.d(o,["Dk",0,d,"Fp",0,c,"I_",0,p,"M7",0,g,"aN",0,r=>{const{language:o}=(0,t.Bd)(),e=(0,a.useMemo)(()=>({...(0,t.it)(o),...r.localeText}),[o,r.localeText]);return a.createElement(f,{...r,localeText:e})},"kA",0,x,"pp",0,b,"sT",0,m,"ui",0,u,"vY",0,h,"v_",0,v,"zY",0,s])},9532(r,o,e){var a=e(4994);o.A=void 0;var i=a(e(9526)),l=e(4414);o.A=(0,i.default)((0,l.jsx)("path",{d:"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"}),"Add")},6592(r,o,e){var a=e(4994);o.A=void 0;var i=a(e(9526)),l=e(4414);o.A=(0,i.default)((0,l.jsx)("path",{d:"M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM8 9h8v10H8zm7.5-5-1-1h-5l-1 1H5v2h14V4z"}),"DeleteOutline")},6089(r,o,e){var a=e(4994);o.A=void 0;var i=a(e(9526)),l=e(4414);o.A=(0,i.default)((0,l.jsx)("path",{d:"m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"}),"EditOutlined")},9739(r,o,e){e.d(o,{A:()=>h});var a=e(8587),i=e(8168),l=e(9950),n=e(533),t=e(8465),d=e(9254),s=e(8283),c=e(1763),m=e(423);function p(r){return(0,m.Ay)("MuiDialogActions",r)}(0,c.A)("MuiDialogActions",["root","spacing"]);var u=e(4414);const g=["className","disableSpacing"],v=(0,d.Ay)("div",{name:"MuiDialogActions",slot:"Root",overridesResolver:(r,o)=>{const{ownerState:e}=r;return[o.root,!e.disableSpacing&&o.spacing]}})(r=>{let{ownerState:o}=r;return(0,i.A)({display:"flex",alignItems:"center",padding:8,justifyContent:"flex-end",flex:"0 0 auto"},!o.disableSpacing&&{"& > :not(style) ~ :not(style)":{marginLeft:8}})}),h=l.forwardRef(function(r,o){const e=(0,s.A)({props:r,name:"MuiDialogActions"}),{className:l,disableSpacing:d=!1}=e,c=(0,a.A)(e,g),m=(0,i.A)({},e,{disableSpacing:d}),h=(r=>{const{classes:o,disableSpacing:e}=r,a={root:["root",!e&&"spacing"]};return(0,t.A)(a,p,o)})(m);return(0,u.jsx)(v,(0,i.A)({className:(0,n.A)(h.root,l),ownerState:m,ref:o},c))})},7489(r,o,e){var a=e(8168),i=e(8587),l=e(9950),n=e(3266),t=e(4195),d=e(539),s=e(4414);const c=["label","icon","showInMenu","onClick"],m=l.forwardRef((r,o)=>{const{label:e,icon:m,showInMenu:p,onClick:u}=r,g=(0,i.A)(r,c),v=(0,d.A)(),h=r=>{u&&u(r)};var x;return p?(0,s.jsxs)(n.A,(0,a.A)({ref:o},g,{onClick:u,children:[m&&(0,s.jsx)(t.A,{children:m}),e]})):(0,s.jsx)(v.slots.baseIconButton,(0,a.A)({ref:o,size:"small",role:"menuitem","aria-label":e},g,{onClick:h},null==(x=v.slotProps)?void 0:x.baseIconButton,{children:l.cloneElement(m,{fontSize:"small"})}))});e.d(o,["Z",0,m])}}]);