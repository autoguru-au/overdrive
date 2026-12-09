import{e as r,B as i}from"./iframe-CUFOCTfl.js";import{T as l}from"./Text-BI7wbXGG.js";import{F as a}from"./FillHeightBox-B5D0GuyZ.js";import"./preload-helper-PPVm8Dsz.js";import"./useResponsiveValue-959K__XP.js";import"./useMedia-SsQHvfLk.js";import"./resolveResponsiveProps-DkWOd-cN.js";import"./ScrollPane-DdkhGnyz.js";/* empty css                                  */const b={title:"Layout/Fill Height Box",component:a,argTypes:{children:{control:!1}}},e={args:{includeMobile:!0,bottomGap:"5",width:"full",backgroundColour:"white",borderColour:"gray",borderWidth:"1",boxShadow:"1",height:"full",borderRadius:"1",children:r.createElement(i,{padding:"5",width:"full",style:{minHeight:"300vh"}},Array.from({length:100}).map((o,t)=>r.createElement(l,{key:t,as:"p"},"I am page content ",t+1)))},render:o=>r.createElement(a,{...o})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    includeMobile: true,
    bottomGap: '5',
    width: 'full',
    backgroundColour: 'white',
    borderColour: 'gray',
    borderWidth: '1',
    boxShadow: '1',
    height: 'full',
    borderRadius: '1',
    children: <Box padding="5" width="full" style={{
      minHeight: '300vh'
    }}>
                {Array.from({
        length: 100
      }).map((_, i) => <Text key={i} as="p">
                        I am page content {i + 1}
                    </Text>)}
            </Box>
  },
  render: args => <FillHeightBox {...args} />
}`,...e.parameters?.docs?.source}}};const x=["Standard"];export{e as Standard,x as __namedExportsOrder,b as default};
