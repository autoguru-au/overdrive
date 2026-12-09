import{e as n}from"./iframe-CUFOCTfl.js";import{a as m}from"./argTypes-3FLP4ARv.js";import{S as u}from"./SelectInput-DK9terjT.js";import{I as h}from"./CarIcon-B67wVz3_.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-GUoxzv1O.js";import"./StarIcon-Crfg-1KN.js";import"./PlusIcon-wHPNz_O-.js";import"./CurrencyDollarIcon-4p5P4m33.js";import"./AlertCircleIcon-BkJxVmMx.js";import"./NotePencilIcon-CgDqh93Q.js";import"./CarMultipleIcon-AXhcsy8Z.js";import"./PhoneIcon-_oWNdBHy.js";import"./MagnifyingGlassIcon-2QHOvB6X.js";/* empty css                                   */import"./withEnhancedInput-D8MdJSZG.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Text-BI7wbXGG.js";/* empty css                                   *//* empty css                              */import"./withEnhancedInput.css-D-1x0f2l.js";/* empty css                                         */import"./CaretDownIcon-B1Cvz7ez.js";const{action:l}=__STORYBOOK_MODULE_ACTIONS__,p=["Kia","Toyota","BMW","Mitsubishi","Hyundai"],f=p.map(c=>n.createElement("option",{key:c,value:c},c)),d=p[4],i="What is the make of your car?",g={NONE:"NONE",TOP:"TOP",RIGHT:"RIGHT",LEFT:"LEFT",BOTTOM:"BOTTOM",ALL:"ALL"},j={title:"Forms & Input Fields/Select",component:u,args:{value:null,disabled:!1,name:"text",placeholder:i,isValid:!1,isTouched:!1,isLoading:!1,isFocused:!1,reserveHintSpace:!1,hintText:"",notch:!0,attach:"NONE",prefixIcon:h,onChange:l("onChange"),onFocus:l("onFocus"),onBlur:l("onBlur"),children:n.createElement(n.Fragment,null,n.createElement("option",{disabled:!0},"Select an option"),f)},argTypes:{children:{control:!1},value:{options:p,control:{type:"select"}},attach:{description:"Input attach",options:Object.keys(g),control:{type:"select"}},prefixIcon:{...m,description:"Input prefix Icon"}}},e={args:{hintText:"Hint Text"}},a={args:{value:d,placeholder:i,isTouched:!0,isValid:!0}},r={args:{placeholder:i,isTouched:!0,isValid:!1,hintText:"Vehicle make is mandatory"}},t={args:{value:d,placeholder:i,disabled:!0}},o={args:{prefixIcon:void 0,size:"large"}},s={args:{size:"small"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
