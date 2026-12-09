import{m as S,r as e,B as d,c as E,t as W,e as x}from"./iframe-CUFOCTfl.js";import{a as T}from"./number-BbbOPvnN.js";import{i as k}from"./flex-CRfLlfDS.js";import{I as A}from"./Icon-mZE1044T.js";import{T as D}from"./Text-BI7wbXGG.js";/* empty css                               */import{I as q}from"./MinusIcon-DDwM5DgM.js";import{I as V}from"./PlusIcon-wHPNz_O-.js";import"./preload-helper-PPVm8Dsz.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */var R="_10wm9ba0",O="_10wm9ba1",y={default:"_10wm9ba2",disabled:"_10wm9ba3"},M=["_10wm9ba4 onxwjulm onxwjut6","_10wm9ba5"];const h=({min:r,max:s,value:o,step:n,direction:t})=>{const a=(t==="DOWN"?-1:1)*n;return S.clamp(T(o,a),r,s)},N=({disabled:r,icon:s,label:o,onClick:n})=>e.createElement(d,{as:"button",className:[y.default,{[y.disabled]:r},W({color:"white"})],backgroundColour:r?"neutral":"primary","aria-label":o,padding:"none",borderRadius:"full",display:"flex",alignItems:"center",justifyContent:"center",disabled:r,tabIndex:-1,onClick:n},e.createElement(A,{icon:s,size:"small"})),b=({className:r="",disabled:s=!1,isFullWidth:o=!1,step:n=1,min:t=Number.MIN_SAFE_INTEGER,max:a=Number.MAX_SAFE_INTEGER,value:w=0,format:C=l=>l.toString(),onChange:i=()=>{}})=>{const l=S.clamp(w,t,a),m=s||l===void 0||l===null,g=e.useCallback(()=>i(h({direction:"DOWN",step:n,min:t,max:a,value:l})),[n,t,a,l,i]),v=e.useCallback(()=>i(h({direction:"UP",step:n,min:t,max:a,value:l})),[n,t,a,l,i]),F=e.useCallback(c=>{switch(c.key){case"ArrowLeft":return g();case"ArrowRight":return v();case"Home":return c.preventDefault(),i(t);case"End":return c.preventDefault(),i(a);case"Escape":{c.currentTarget.blur();break}}},[t,a,g,v,i]);return e.createElement(d,{className:E(r,O,m&&R),userSelect:"none","aria-disabled":m,tabIndex:0,borderWidth:"1",borderColor:"default",padding:"3",borderRadius:"1",width:o?"full":"fit-content",minWidth:"fit-content",onKeyDown:F,odComponent:"stepper"},e.createElement("div",{className:k({gap:"2",align:"space-between",justify:"center",noWrap:!0})},e.createElement(d,null,e.createElement(N,{icon:q,label:"step down",disabled:m,onClick:g})),e.createElement(d,null,e.createElement(D,{as:"span",color:"primary",display:"block",className:E(M),size:"4"},Number.isFinite(l)?C(l):"")),e.createElement(d,null,e.createElement(N,{icon:V,label:"step up",disabled:m,onClick:v}))))};try{b.displayName="Stepper",b.__docgenInfo={description:"",displayName:"Stepper",props:{className:{defaultValue:{value:""},description:"",name:"className",required:!1,type:{name:"string"}},disabled:{defaultValue:{value:"false"},description:"",name:"disabled",required:!1,type:{name:"boolean"}},value:{defaultValue:{value:"0"},description:"",name:"value",required:!1,type:{name:"number"}},min:{defaultValue:{value:"Number.MIN_SAFE_INTEGER"},description:"",name:"min",required:!1,type:{name:"number"}},max:{defaultValue:{value:"Number.MAX_SAFE_INTEGER"},description:"",name:"max",required:!1,type:{name:"number"}},step:{defaultValue:{value:"1"},description:"",name:"step",required:!1,type:{name:"number"}},isFullWidth:{defaultValue:{value:"false"},description:"",name:"isFullWidth",required:!1,type:{name:"boolean"}},format:{defaultValue:{value:"(value) => value.toString()"},description:"",name:"format",required:!1,type:{name:"((value: number) => string)"}},onChange:{defaultValue:{value:"() => void 0"},description:"",name:"onChange",required:!1,type:{name:"((value: number) => void)"}}}}}catch{}const{action:I}=__STORYBOOK_MODULE_ACTIONS__,J={title:"Forms & Input Fields/Stepper",tags:["review"],component:b},_={render:({onChange:r,value:s,...o})=>{const[n,t]=e.useState(s);return x.createElement(b,{onChange:a=>{t(a),r&&r(a)},value:n,...o})}},u={..._,args:{value:2.5,min:0,max:10,step:.5,disabled:!1,onChange:I("onChange")}},p={..._,args:{...u.args,isFullWidth:!0}},j=new Intl.NumberFormat("en-AU",{style:"currency",currency:"AUD"}),f={..._,args:{value:32,min:0,max:99,step:.05,disabled:!1,format:j.format,onChange:I("onChange")}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    value: 2.5,
    min: 0,
    max: 10,
    step: 0.5,
    disabled: false,
    onChange: action('onChange')
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    ...Standard.args,
    isFullWidth: true
  }
}`,...p.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Template,
  args: {
    value: 32,
    min: 0,
    max: 99,
    step: 0.05,
    disabled: false,
    format: formatter.format,
    onChange: action('onChange')
  }
}`,...f.parameters?.docs?.source}}};const Q=["Standard","FullWidth","WithFormatting"];export{p as FullWidth,u as Standard,f as WithFormatting,Q as __namedExportsOrder,J as default};
