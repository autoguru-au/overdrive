import{e as n}from"./iframe-DfdXKZAF.js";import{a as m}from"./argTypes-ByY-EPeP.js";import{S as u}from"./SelectInput-CPyYD113.js";import{I as h}from"./CarIcon-COqDySHZ.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-CYJP9MI-.js";import"./StarIcon-5LuoirO4.js";import"./PlusIcon-aOp5Qz5L.js";import"./CurrencyDollarIcon-DGpQwuAW.js";import"./AlertCircleIcon-BdnDoVzv.js";import"./NotePencilIcon-8HladLNf.js";import"./CarMultipleIcon-DNmU7hNe.js";import"./PhoneIcon-CZVJmbHp.js";import"./MagnifyingGlassIcon-BxOJJtdk.js";/* empty css                                   */import"./withEnhancedInput-ByWZsTIn.js";import"./Icon-1_SSfLu2.js";import"./resolveResponsiveProps-DgdjiNNH.js";/* empty css                            */import"./ProgressSpinner-zWNcpNj5.js";import"./ProgressSpinner.css-Djq2xolo.js";import"./Text-5yjjoKAW.js";/* empty css                                   *//* empty css                              */import"./withEnhancedInput.css-DU0EgJg1.js";/* empty css                                         */import"./CaretDownIcon-DuIBK_TQ.js";const{action:l}=__STORYBOOK_MODULE_ACTIONS__,p=["Kia","Toyota","BMW","Mitsubishi","Hyundai"],f=p.map(c=>n.createElement("option",{key:c,value:c},c)),d=p[4],i="What is the make of your car?",g={NONE:"NONE",TOP:"TOP",RIGHT:"RIGHT",LEFT:"LEFT",BOTTOM:"BOTTOM",ALL:"ALL"},j={title:"Forms & Input Fields/Select",component:u,args:{value:null,disabled:!1,name:"text",placeholder:i,isValid:!1,isTouched:!1,isLoading:!1,isFocused:!1,reserveHintSpace:!1,hintText:"",notch:!0,attach:"NONE",prefixIcon:h,onChange:l("onChange"),onFocus:l("onFocus"),onBlur:l("onBlur"),children:n.createElement(n.Fragment,null,n.createElement("option",{disabled:!0},"Select an option"),f)},argTypes:{children:{control:!1},value:{options:p,control:{type:"select"}},attach:{description:"Input attach",options:Object.keys(g),control:{type:"select"}},prefixIcon:{...m,description:"Input prefix Icon"}}},e={args:{hintText:"Hint Text"}},a={args:{value:d,placeholder:i,isTouched:!0,isValid:!0}},r={args:{placeholder:i,isTouched:!0,isValid:!1,hintText:"Vehicle make is mandatory"}},t={args:{value:d,placeholder:i,disabled:!0}},o={args:{prefixIcon:void 0,size:"large"}},s={args:{size:"small"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    prefixIcon: undefined,
    size: 'large'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small'
  }
}`,...s.parameters?.docs?.source}}};const U=["Standard","Valid","Invalid","Disabled","LargeSize","SmallSize"];export{t as Disabled,r as Invalid,o as LargeSize,s as SmallSize,e as Standard,a as Valid,U as __namedExportsOrder,j as default};
