import{e}from"./iframe-BSHJ0V8d.js";import{B as r}from"./Button-MYhRsuBU.js";import{O as i}from"./OutsideClick-lel3Ol2b.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cre7N5O2.js";import"./resolveResponsiveProps-Dm4nKuEK.js";/* empty css                            */import"./ProgressSpinner-DWna5g_e.js";import"./ProgressSpinner.css-Fybo4h7V.js";import"./Button.css-DWKVdRzW.js";/* empty css                              */const{action:o}=__STORYBOOK_MODULE_ACTIONS__,C={title:"Utility/OutsideClick",component:i,parameters:{chromatic:{disable:!0}},argTypes:{children:{control:{disable:!0}}}},t={args:{onOutsideClick(){o("onOutsideClick"),alert("clicking outside")},children:e.createElement(r,null,"Click anywhere but here")}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    onOutsideClick() {
      action('onOutsideClick');
      alert('clicking outside');
    },
    children: <Button>Click anywhere but here</Button>
  }
}`,...t.parameters?.docs?.source}}};const _=["Standard"];export{t as Standard,_ as __namedExportsOrder,C as default};
