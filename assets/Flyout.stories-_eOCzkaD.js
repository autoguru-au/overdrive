import{r as e,B as p}from"./iframe-CUFOCTfl.js";import{B as o}from"./Button-Hc_wV5o3.js";import{E as a}from"./Positioner-CQgMVlCS.js";import{T as l}from"./TextInput-DoShHhT2.js";import{F as i}from"./Flyout-DRr_qSuD.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              *//* empty css                                  */import"./Portal-BO-NitSQ.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";import"./withEnhancedInput-D8MdJSZG.js";import"./Text-BI7wbXGG.js";/* empty css                                   */import"./withEnhancedInput.css-D-1x0f2l.js";/* empty css                                         */const j={title:"Components/Flyout",component:i,argTypes:{alignment:{options:Object.values(a),defaultValue:a.BOTTOM_LEFT,control:{type:"select"}},triggerOffset:{control:{type:"range",min:0,max:400}}},parameters:{chromatic:{}}},m=({args:t})=>{const s=e.useRef(null);return e.createElement(p,{style:{height:"100vh",width:"100vw",maxHeight:"350px"},display:"flex",alignItems:"center",justifyContent:"center"},e.createElement(o,{ref:s},"some trigger"),e.createElement(i,{...t,triggerRef:s},e.createElement("div",{style:{display:"grid",gridTemplateRows:"repeat(2, auto)",gridGap:"16px",padding:"16px"}},e.createElement(l,{name:"example",placeholder:"example"}),e.createElement("div",null,e.createElement(o,{size:"small",variant:"primary"},"Save")))))},r={render:t=>e.createElement(m,{args:{...t,isOpen:!0}}),args:{alignment:a.BOTTOM_LEFT,isOpen:!0,triggerOffset:12}},n={render:t=>e.createElement(m,{args:{...t,isOpen:!1}}),args:{alignment:a.BOTTOM_LEFT,isOpen:!1,triggerOffset:12}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: args => <FlyoutContent args={{
    ...args,
    isOpen: true
  }} />,
  args: {
    alignment: EAlignment.BOTTOM_LEFT,
    isOpen: true,
    triggerOffset: 12
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: args => <FlyoutContent args={{
    ...args,
    isOpen: false
  }} />,
  args: {
    alignment: EAlignment.BOTTOM_LEFT,
    isOpen: false,
    triggerOffset: 12
  }
}`,...n.parameters?.docs?.source}}};const I=["Open","Closed"];export{n as Closed,r as Open,I as __namedExportsOrder,j as default};
