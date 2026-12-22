import{e}from"./iframe-CsIbpVR9.js";import{B as r}from"./Button-CQzc1tnn.js";import{O as i}from"./OutsideClick-Cz7FV0E-.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-BEhcLX5f.js";import"./resolveResponsiveProps-CP_q2s1w.js";/* empty css                            */import"./ProgressSpinner-CXJIb-nJ.js";import"./ProgressSpinner.css-4v1G0w3L.js";import"./Button.css-DubgH8LO.js";/* empty css                              */const{action:o}=__STORYBOOK_MODULE_ACTIONS__,C={title:"Utility/OutsideClick",component:i,parameters:{chromatic:{disable:!0}},argTypes:{children:{control:{disable:!0}}}},t={args:{onOutsideClick(){o("onOutsideClick"),alert("clicking outside")},children:e.createElement(r,null,"Click anywhere but here")}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    onOutsideClick() {
      action('onOutsideClick');
      alert('clicking outside');
    },
    children: <Button>Click anywhere but here</Button>
  }
}`,...t.parameters?.docs?.source}}};const _=["Standard"];export{t as Standard,_ as __namedExportsOrder,C as default};
