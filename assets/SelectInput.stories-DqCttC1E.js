import{e as n}from"./iframe-VLuEmVV3.js";import{a as u}from"./argTypes-B7a3Hth9.js";import{S as m}from"./SelectInput-CNgUmTly.js";import{I as h}from"./CarIcon-VlOfm5Ss.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-mngERwbF.js";import"./StarIcon-0k_PjCBd.js";import"./PlusIcon-Dola2YDh.js";import"./CurrencyDollarIcon-CcWUdkq4.js";import"./AlertCircleIcon-CXlrqkZZ.js";import"./NotePencilIcon-Dkl7_V7k.js";import"./CarMultipleIcon-BB7ZlM8e.js";import"./PhoneIcon-CX84SkLy.js";import"./MagnifyingGlassIcon-DSCdVuTd.js";import"./withEnhancedInput-DhJkKW73.js";import"./Icon-DqRmO4ul.js";import"./resolveResponsiveProps-Dg-__JCg.js";import"./ProgressSpinner-CBFs4HTD.js";import"./Text-DgW6P3tK.js";import"./withEnhancedInput.css-EfhQ3VFc.js";import"./CaretDownIcon-B87Sdl5x.js";const{action:l}=__STORYBOOK_MODULE_ACTIONS__,d=["Kia","Toyota","BMW","Mitsubishi","Hyundai"],f=d.map(c=>n.createElement("option",{key:c,value:c},c)),p=d[4],i="What is the make of your car?",g={NONE:"NONE",TOP:"TOP",RIGHT:"RIGHT",LEFT:"LEFT",BOTTOM:"BOTTOM",ALL:"ALL"},C={title:"Forms & Input Fields/Select",component:m,args:{value:null,disabled:!1,name:"text",placeholder:i,isValid:!1,isTouched:!1,isLoading:!1,isFocused:!1,reserveHintSpace:!1,hintText:"",notch:!0,attach:"NONE",prefixIcon:h,onChange:l("onChange"),onFocus:l("onFocus"),onBlur:l("onBlur"),children:n.createElement(n.Fragment,null,n.createElement("option",{disabled:!0},"Select an option"),f)},argTypes:{children:{control:!1},value:{options:d,control:{type:"select"}},attach:{description:"Input attach",options:Object.keys(g),control:{type:"select"}},prefixIcon:{...u,description:"Input prefix Icon"}}},e={args:{hintText:"Hint Text"}},a={args:{value:p,placeholder:i,isTouched:!0,isValid:!0}},r={args:{placeholder:i,isTouched:!0,isValid:!1,hintText:"Vehicle make is mandatory"}},t={args:{value:p,placeholder:i,disabled:!0}},s={args:{prefixIcon:void 0,size:"large"}},o={args:{size:"small"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    hintText: 'Hint Text'
  }
}`,...e.parameters?.docs?.source},description:{story:`Additional examples of shared input field states and variants can be seen in
[Text Input](/docs/forms-input-fields-text-input--docs)`,...e.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: defaultValue,
    placeholder: defaultPlaceholder,
    isTouched: true,
    isValid: true
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: defaultPlaceholder,
    isTouched: true,
    isValid: false,
    hintText: 'Vehicle make is mandatory'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    value: defaultValue,
    placeholder: defaultPlaceholder,
    disabled: true
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    prefixIcon: undefined,
    size: 'large'
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small'
  }
}`,...o.parameters?.docs?.source}}};const D=["Standard","Valid","Invalid","Disabled","LargeSize","SmallSize"];export{t as Disabled,r as Invalid,s as LargeSize,o as SmallSize,e as Standard,a as Valid,D as __namedExportsOrder,C as default};
