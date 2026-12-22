import{e}from"./iframe-DfdXKZAF.js";import{B as r}from"./Button-CRaUnQOg.js";import{O as i}from"./OutsideClick-DLoB98bB.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-1_SSfLu2.js";import"./resolveResponsiveProps-DgdjiNNH.js";/* empty css                            */import"./ProgressSpinner-zWNcpNj5.js";import"./ProgressSpinner.css-Djq2xolo.js";import"./Button.css-B_Ja1lhY.js";/* empty css                              */const{action:o}=__STORYBOOK_MODULE_ACTIONS__,C={title:"Utility/OutsideClick",component:i,parameters:{chromatic:{disable:!0}},argTypes:{children:{control:{disable:!0}}}},t={args:{onOutsideClick(){o("onOutsideClick"),alert("clicking outside")},children:e.createElement(r,null,"Click anywhere but here")}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    onOutsideClick() {
      action('onOutsideClick');
      alert('clicking outside');
    },
    children: <Button>Click anywhere but here</Button>
  }
}`,...t.parameters?.docs?.source}}};const _=["Standard"];export{t as Standard,_ as __namedExportsOrder,C as default};
