import{v as d,e,s as E}from"./iframe-CUFOCTfl.js";import{F as t}from"./FlexInline-BIbhdCPS.js";import{B as p}from"./Button-Hc_wV5o3.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                            */import"./flex-CRfLlfDS.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */const g={paddingX:"4",borderStyle:"solid",borderWidth:"1",borderColor:"hard",display:"flex",alignItems:"center",justifyContent:"center"},c=n=>({className:E({height:n,...g}),style:{minWidth:"150px"}}),r=()=>e.createElement("div",{...c("9")},"1"),a=()=>e.createElement("div",{...c("12")},"2"),l=()=>e.createElement("div",{...c("7")},"3"),A={title:"Layout/Flex/Flex Inline",tags:["new","skip-themes"],component:t,args:{as:void 0,gap:"6",start:!1,center:!1,end:!1,expand:!1,noWrap:!1,reverse:!1,spaceBetween:!1,align:void 0,justify:void 0},argTypes:{as:{options:["div","span","ul","section","p"]},align:{options:d.justifyContent},justify:{options:d.alignItems},gap:{options:d.spaceWithNone}}},m={render:n=>e.createElement(t,{...n,"data-custom-attr":"flex-inline-story"},e.createElement(r,null),e.createElement(a,null),e.createElement(l,null))},i={...m,args:{align:["start","center","end"],gap:["2","4","6"]}},s={args:{center:!0,gap:"4"},render:n=>e.createElement(t,{...n,role:"group"},e.createElement(p,{variant:"primary"},"Primary Action"),e.createElement(p,{variant:"secondary"},"Secondary"),e.createElement(p,{variant:"secondary"},"Cancel"))},v={width:"300px",border:"2px dashed #ccc",padding:"10px"},o={render:()=>e.createElement("div",{style:{display:"flex",flexDirection:"column",gap:"24px"}},e.createElement("div",null,e.createElement("h4",null,"Center"),e.createElement(t,{center:!0,gap:"4"},e.createElement(r,null),e.createElement(a,null),e.createElement(l,null))),e.createElement("div",null,e.createElement("h4",null,"Space Between"),e.createElement(t,{spaceBetween:!0,gap:"4"},e.createElement(r,null),e.createElement(a,null),e.createElement(l,null))),e.createElement("div",null,e.createElement("h4",null,"Expanded Children"),e.createElement(t,{expand:!0,gap:"4"},e.createElement(r,null),e.createElement(a,null),e.createElement(l,null))),e.createElement("div",null,e.createElement("h4",null,"Reversed Order"),e.createElement(t,{reverse:!0,gap:"4"},e.createElement(r,null),e.createElement(a,null),e.createElement(l,null))),e.createElement("div",null,e.createElement("h4",null,"No Wrap"),e.createElement("div",{style:v},e.createElement(t,{noWrap:!0,gap:"2"},e.createElement(r,null),e.createElement(a,null),e.createElement(l,null),e.createElement("div",{...c("9")},"4")))),e.createElement("div",null,e.createElement("h4",null,"Wrapping"),e.createElement("div",{style:v},e.createElement(t,{gap:"2"},Array.from({length:8},(n,u)=>e.createElement("div",{key:u,...c("6"),style:{minWidth:"60px"}},u+1))))))};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <FlexInline {...args} data-custom-attr="flex-inline-story">
            <Item1 />
            <Item2 />
            <Item3 />
        </FlexInline>
}`,...m.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  ...Standard,
  args: {
    align: ['start', 'center', 'end'],
    gap: ['2', '4', '6']
  }
}`,...i.parameters?.docs?.source},description:{story:"Responsive properties that change based on viewport size",...i.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    center: true,
    gap: '4'
  },
  render: args => <FlexInline {...args} role="group">
            <Button variant="primary">Primary Action</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="secondary">Cancel</Button>
        </FlexInline>
}`,...s.parameters?.docs?.source},description:{story:"FlexInline with interactive button elements, demonstrating keyboard navigation and focus management.",...s.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  }}>
            <div>
                <h4>Center</h4>
                <FlexInline center gap="4">
                    <Item1 />
                    <Item2 />
                    <Item3 />
                </FlexInline>
            </div>
            <div>
                <h4>Space Between</h4>
                <FlexInline spaceBetween gap="4">
                    <Item1 />
                    <Item2 />
                    <Item3 />
                </FlexInline>
            </div>
            <div>
                <h4>Expanded Children</h4>
                <FlexInline expand gap="4">
                    <Item1 />
                    <Item2 />
                    <Item3 />
                </FlexInline>
            </div>
            <div>
                <h4>Reversed Order</h4>
                <FlexInline reverse gap="4">
                    <Item1 />
                    <Item2 />
                    <Item3 />
                </FlexInline>
            </div>
            <div>
                <h4>No Wrap</h4>
                <div style={styleContainer}>
                    <FlexInline noWrap gap="2">
                        <Item1 />
                        <Item2 />
                        <Item3 />
                        <div {...itemProps('9')}>4</div>
                    </FlexInline>
                </div>
            </div>
            <div>
                <h4>Wrapping</h4>
                <div style={styleContainer}>
                    <FlexInline gap="2">
                        {Array.from({
            length: 8
          }, (_, i) => <div key={i} {...itemProps('6')} style={{
            minWidth: '60px'
          }}>
                                {i + 1}
                            </div>)}
                    </FlexInline>
                </div>
            </div>
        </div>
}`,...o.parameters?.docs?.source},description:{story:"Layout variants to demonstrate alignment, expanded children, reverse order, and wrapping behavior.",...o.parameters?.docs?.description}}};const P=["Standard","Responsive","InteractiveElements","MoreExamples"];export{s as InteractiveElements,o as MoreExamples,i as Responsive,m as Standard,P as __namedExportsOrder,A as default};
