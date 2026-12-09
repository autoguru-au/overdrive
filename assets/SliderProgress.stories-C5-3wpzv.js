import{e as o,B as s}from"./iframe-CUFOCTfl.js";import{b as n}from"./argTypes-box-x_wRw1KT.js";import{S as d}from"./SliderProgress-DTUu5084.js";import"./preload-helper-PPVm8Dsz.js";import"./SliderProgress.css.ts.vanilla-DPuTKBpm.js";const{action:c}=__STORYBOOK_MODULE_ACTIONS__,p={title:"Primitives/Indicators/Slider Progress",component:d,argTypes:{backgroundColour:n.backgroundColour},decorators:[t=>o.createElement(s,{paddingY:"9",paddingX:"3",backgroundColor:"gray800"},o.createElement(t,null))]},r={args:{paused:!1,totalCount:3,activeIndex:1,duration:"1s",onRequestNext:()=>c("onRequestNext")}},a={args:{...r.args,backgroundColour:"yellow500"}},e={args:{...r.args,activeIndex:5,totalCount:20}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    paused: false,
    totalCount: 3,
    activeIndex: 1,
    duration: '1s',
    onRequestNext: () => action('onRequestNext')
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    backgroundColour: 'yellow500'
  }
}`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    activeIndex: 5,
    totalCount: 20
  }
}`,...e.parameters?.docs?.source}}};const S=["Standard","WithBackgroundColour","WithManySlides"];export{r as Standard,a as WithBackgroundColour,e as WithManySlides,S as __namedExportsOrder,p as default};
