import{e,B as a,H as o}from"./iframe-CUFOCTfl.js";import{S as l}from"./StickyBox-BaRR2HBB.js";import{T as i}from"./Text-BI7wbXGG.js";import{S as n}from"./ScrollPane-DdkhGnyz.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                              *//* empty css                                 *//* empty css                                  */const y={title:"Layout/Scroll Pane",component:n,argTypes:{children:{control:!1}}},t={args:{style:{maxHeight:"300px"},children:e.createElement(e.Fragment,null,e.createElement(l,{width:"full"},e.createElement(a,{textAlign:"center",marginTop:"9",padding:"3",width:"full",backgroundColour:"yellow700",borderRadius:"1",overflow:"hidden"},e.createElement(o,{as:"h2",colour:"white"},"I'm a sticky header"))),e.createElement(a,{padding:"5",width:"full",style:{minHeight:"300vh"}},Array.from({length:100}).map((d,r)=>e.createElement(i,{key:r,as:"p"},"I am page content ",r+1))))}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    style: {
      maxHeight: '300px'
    },
    children: <>
                <StickyBox width="full">
                    <Box textAlign="center" marginTop="9" padding="3" width="full" backgroundColour="yellow700" borderRadius="1" overflow="hidden">
                        <Heading as="h2" colour="white">
                            I&apos;m a sticky header
                        </Heading>
                    </Box>
                </StickyBox>
                <Box padding="5" width="full" style={{
        minHeight: '300vh'
      }}>
                    {Array.from({
          length: 100
        }).map((_, i) => <Text key={i} as="p">
                            I am page content {i + 1}
                        </Text>)}
                </Box>
            </>
  }
}`,...t.parameters?.docs?.source}}};const f=["Standard"];export{t as Standard,f as __namedExportsOrder,y as default};
