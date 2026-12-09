import{r as e}from"./iframe-CUFOCTfl.js";import{T as r}from"./Text-BI7wbXGG.js";import{V as s}from"./VisuallyHidden-CHZLZZkB.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                                      */const p={title:"Layout/Visually Hidden",tags:[],component:s,args:{as:"div"},argTypes:{as:{options:["div","span","a"],control:{type:"select"}}}},t={render:a=>e.createElement(e.Fragment,null,e.createElement(r,null,"Bellow text is invisible"),e.createElement(s,{...a},e.createElement(r,null,"I'm not visually present on the screens")))};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <>
            <Text>Bellow text is invisible</Text>
            <VisuallyHidden {...args}>
                <Text>I&apos;m not visually present on the screens</Text>
            </VisuallyHidden>
        </>
}`,...t.parameters?.docs?.source}}};const c=["Example"];export{t as Example,c as __namedExportsOrder,p as default};
