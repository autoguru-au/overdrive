import{i as g,e as u}from"./iframe-DuyH2foq.js";import{a as d}from"./argTypes-CX7LiGcd.js";import{N as m}from"./NumberInput-DqLwFk7X.js";import{I as h}from"./NotePencilIcon-BCagjc8j.js";import{I}from"./CarMultipleIcon-BnrLKwRF.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-E--A7aCr.js";import"./StarIcon-C6GUSH-1.js";import"./PlusIcon-5ZePfOzD.js";import"./CurrencyDollarIcon-DWaJIO-Q.js";import"./AlertCircleIcon-D0yML0DJ.js";import"./PhoneIcon-CGaBr0_6.js";import"./CarIcon-Py8CZ35w.js";import"./MagnifyingGlassIcon-D8OO-2Ix.js";import"./withEnhancedInput-C1xGadcv.js";import"./Icon-DSyMKCDk.js";import"./resolveResponsiveProps-C7s117NW.js";/* empty css                            */import"./ProgressSpinner-DNMM6Bsd.js";import"./ProgressSpinner.css-DodHd4Sg.js";import"./Text-D1Ys8QTd.js";/* empty css                                   *//* empty css                              */import"./withEnhancedInput.css-B8u5yeGm.js";/* empty css                                         */const{fn:c}=__STORYBOOK_MODULE_TEST__,T=g()?"42":Math.round(Math.random()*100).toString(),x="How many?",S={NONE:"NONE",TOP:"TOP",RIGHT:"RIGHT",LEFT:"LEFT",BOTTOM:"BOTTOM",ALL:"ALL"},v=i=>{const[l,f]=u.useState(i.value);return u.createElement(m,{...i,value:l,onChange:p=>{f(p.currentTarget.value),i.onChange?.(p)}})},$={title:"Forms & Input Fields/Number Input",component:m,render:v,args:{value:T,placeholder:x,disabled:!1,name:"number",isValid:!1,isTouched:!1,isLoading:!1,isFocused:!1,reserveHintSpace:!1,hintText:"",notch:!0,max:void 0,maxLength:void 0,min:void 0,preventMouseWheel:!0,prefixIcon:void 0,onChange:c(),onFocus:c(),onBlur:c()},argTypes:{prefixIcon:{...d,defaultValue:null,description:"Input prefix Icon"},attach:{defaultValue:"NONE",description:"Input attach",options:Object.values(S),control:{type:"select"}},suffixIcon:{...d,defaultValue:null,description:"Input suffix Icon"},maxLength:{defaultValue:null,description:"Set the max length of the number",control:{type:"number"}}}},e={args:{value:""}},a={args:{isTouched:!0,isValid:!0}},s={args:{value:"545156543",isTouched:!0,isValid:!1,hintText:"Please enter a valid number"}},o={args:{size:"large"}},t={args:{size:"small"}},r={args:{prefixIcon:I,suffixIcon:h}},n={args:{isLoading:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    value: ''
  }
}`,...e.parameters?.docs?.source},description:{story:`Additional examples of shared input field states and variants can be seen in
[Text Input](/docs/forms-input-fields-text-input--docs)`,...e.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    isTouched: true,
    isValid: true
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: '545156543',
    isTouched: true,
    isValid: false,
    hintText: 'Please enter a valid number'
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'large'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small'
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    prefixIcon: CalendarIcon,
    suffixIcon: NotePencilIcon
  }
}`,...r.parameters?.docs?.source},description:{story:"Both prefix and suffix icons",...r.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true
  }
}`,...n.parameters?.docs?.source}}};const k=["Standard","Valid","Invalid","LargeSize","SmallSize","WithIcons","Loading"];export{s as Invalid,o as LargeSize,n as Loading,t as SmallSize,e as Standard,a as Valid,r as WithIcons,k as __namedExportsOrder,$ as default};
