import{i as g,e as d}from"./iframe-D5kSnteo.js";import{a as p}from"./argTypes-BfsIx2eY.js";import{N as l}from"./NumberInput-nYSQt78t.js";import{I as h}from"./NotePencilIcon-BRRNWcDr.js";import{I}from"./CarMultipleIcon-ByppMW-s.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-D69xTMoh.js";import"./StarIcon-DvC1K6rw.js";import"./PlusIcon-lNL_sYDF.js";import"./CurrencyDollarIcon-DtDo3h4-.js";import"./AlertCircleIcon-xKXdTFfb.js";import"./PhoneIcon-M2liBIAV.js";import"./CarIcon-C9Zqwa5i.js";import"./MagnifyingGlassIcon-BIgd9w8g.js";import"./withEnhancedInput-BaD1Sxdo.js";import"./Icon-BF0MFoD2.js";import"./resolveResponsiveProps-DrMIjYNp.js";import"./ProgressSpinner-DiIsEn_k.js";import"./Text-BmrJfQe0.js";import"./withEnhancedInput.css-BAMtazl_.js";const{fn:c}=__STORYBOOK_MODULE_TEST__,T=g()?"42":Math.round(Math.random()*100).toString(),x="How many?",S={NONE:"NONE",TOP:"TOP",RIGHT:"RIGHT",LEFT:"LEFT",BOTTOM:"BOTTOM",ALL:"ALL"},v=i=>{const[m,f]=d.useState(i.value);return d.createElement(l,{...i,value:m,onChange:u=>{f(u.currentTarget.value),i.onChange?.(u)}})},w={title:"Forms & Input Fields/Number Input",component:l,render:v,args:{value:T,placeholder:x,disabled:!1,name:"number",isValid:!1,isTouched:!1,isLoading:!1,isFocused:!1,reserveHintSpace:!1,hintText:"",notch:!0,max:void 0,maxLength:void 0,min:void 0,preventMouseWheel:!0,prefixIcon:void 0,onChange:c(),onFocus:c(),onBlur:c()},argTypes:{prefixIcon:{...p,defaultValue:null,description:"Input prefix Icon"},attach:{defaultValue:"NONE",description:"Input attach",options:Object.values(S),control:{type:"select"}},suffixIcon:{...p,defaultValue:null,description:"Input suffix Icon"},maxLength:{defaultValue:null,description:"Set the max length of the number",control:{type:"number"}}}},e={args:{value:""}},a={args:{isTouched:!0,isValid:!0}},s={args:{value:"545156543",isTouched:!0,isValid:!1,hintText:"Please enter a valid number"}},o={args:{size:"large"}},t={args:{size:"small"}},r={args:{prefixIcon:I,suffixIcon:h}},n={args:{isLoading:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};const D=["Standard","Valid","Invalid","LargeSize","SmallSize","WithIcons","Loading"];export{s as Invalid,o as LargeSize,n as Loading,t as SmallSize,e as Standard,a as Valid,r as WithIcons,D as __namedExportsOrder,w as default};
