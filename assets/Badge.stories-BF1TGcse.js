import{e as t,B as c,S as te,r as ce}from"./iframe-BSHJ0V8d.js";import{B as de}from"./Button-MYhRsuBU.js";import{T as ae}from"./Text-BZ9Z7TR4.js";import{B as d}from"./Badge-j1rsPhDM.js";import{I as k}from"./WarningCircleIcon-B2XafQWf.js";import{I as j}from"./AlertCircleIcon-E5M03C8t.js";import{I as ee}from"./CheckCircleIcon-C3hBZG7P.js";import{I as N}from"./InfoIcon-DPwIiCOg.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cre7N5O2.js";import"./resolveResponsiveProps-Dm4nKuEK.js";/* empty css                            */import"./ProgressSpinner-DWna5g_e.js";import"./ProgressSpinner.css-Fybo4h7V.js";import"./Button.css-DWKVdRzW.js";/* empty css                              */import"./Badge.css-DeyhbDZv.js";const{expect:s,userEvent:K,within:B}=__STORYBOOK_MODULE_TEST__,u=["blue","red","green","yellow","neutral"],oe={WarningCircleIcon:k,InfoIcon:N,CheckCircleIcon:ee,AlertCircleIcon:j},Me={title:"Content/Badge",component:d,argTypes:{icon:{control:"select",options:Object.keys(oe),mapping:oe},iconPosition:{control:"inline-radio",options:["start","end"]}}},F={decorators:[],args:{label:"TITANIUM"}},y={decorators:[e=>t.createElement("div",{style:{display:"grid",gridAutoFlow:"row dense",gridGap:"10px"}},t.createElement("div",{style:{display:"grid",gap:"10px",gridTemplateColumns:"repeat(auto-fit, minmax(10px, max-content))"}},e()))],args:{label:"TITANIUM"},render:e=>t.createElement(t.Fragment,null,u.map(a=>t.createElement(d,{key:a,...e,colour:a})))},_={decorators:y.decorators,args:{label:"TITANIUM",size:"large"},render:e=>t.createElement(t.Fragment,null,u.map(a=>t.createElement(d,{key:a,...e,colour:a})))},q={decorators:y.decorators,args:{label:"TITANIUM",size:"small"},render:e=>t.createElement(t.Fragment,null,u.map(a=>t.createElement(d,{key:a,...e,colour:a})))},X={decorators:y.decorators,args:{label:"TITANIUM",look:"inverted"}},Q={decorators:y.decorators,args:{label:"TITANIUM",look:"inverted"},render:e=>t.createElement(t.Fragment,null,u.map(a=>t.createElement(d,{key:a,...e,colour:a})))},m=["small","standard","large"],D=["standard","inverted","outlined"],pe=[...D,"ghost"],J=["standard","inverted"],ne={small:20,standard:22,large:32},T={tags:["test"],args:{uppercase:!1,label:"Titanium"},render:e=>t.createElement(c,{display:"flex",flexDirection:"column",gap:"5"},J.map(a=>t.createElement(c,{key:a,display:"flex",flexDirection:"column",gap:"3"},m.map(o=>t.createElement(c,{key:o,alignItems:"center",display:"flex",flexWrap:"wrap",gap:"2"},u.map(r=>t.createElement(d,{key:r,...e,colour:r,look:a,size:o,testId:`badge-${a}-${o}-${r}`}))))))),play:async({args:e,canvasElement:a,step:o})=>{const r=B(a);await o("the label keeps the case it was given",async()=>{const n=r.getAllByTestId("badge-standard-standard-neutral")[0],{letterSpacing:l,textTransform:i}=getComputedStyle(n);await s(n).toHaveTextContent(e.label),await s(i).toBe("none"),await s(l).toBe("normal")});for(const n of m)await o(`a ${n} badge is ${ne[n]}px tall`,async()=>{for(const l of J){const i=r.getAllByTestId(`badge-${l}-${n}-neutral`)[0];await s(i.getBoundingClientRect().height).toBe(ne[n])}});await o("each look gives every colour its own fill",async()=>{for(const n of J){const l=u.map(i=>getComputedStyle(r.getAllByTestId(`badge-${n}-standard-${i}`)[0]).backgroundColor);await s(new Set(l).size).toBe(u.length)}})}},S={args:{label:"XQR482",look:"outlined"}},I={args:{label:"TITANIUM",look:"outlined"},render:e=>t.createElement(c,{display:"flex",flexDirection:"column",gap:"5"},m.map(a=>t.createElement(c,{key:a,display:"flex",alignItems:"center",flexWrap:"wrap",gap:"2"},u.map(o=>t.createElement(d,{key:o,...e,colour:o,size:a})))))},ge=[{name:"Toyota HiAce LWB",detail:"Van · Brisbane depot",plate:"XQR482",status:"On the road",colour:"neutral"},{name:"Ford Ranger XLT",detail:"Ute · Gold Coast depot",plate:"1FT9KQ",status:"In workshop",colour:"blue"},{name:"Isuzu NPR 45-155",detail:"Truck · Brisbane depot",plate:"YKB07M",status:"Off road",colour:"red"},{name:"Mercedes-Benz Sprinter 419 CDI LWB High Roof",detail:"Refrigerated van · Sunshine Coast depot",plate:"883ZTW",status:"On the road",colour:"neutral"}],v={args:{label:"XQR482"},render:e=>t.createElement(c,{display:"flex",flexDirection:"column",gap:"4"},m.map(a=>t.createElement(c,{key:a,alignItems:"center",display:"flex",flexWrap:"wrap",gap:"2"},D.map(o=>t.createElement(d,{key:o,...e,look:o,size:a})))))},C={args:{look:"outlined"},render:e=>t.createElement(c,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",maxWidth:"small"},t.createElement(te,{dividers:!0,space:"none"},ge.map(({name:a,detail:o,plate:r,status:n,colour:l})=>t.createElement(c,{key:r,paddingX:"4",paddingY:"3"},t.createElement(te,{space:"2"},t.createElement(c,{alignItems:"center",display:"flex",gap:"3",justifyContent:"spaceBetween"},t.createElement(ae,{color:"primary",size:"3",weight:"semiBold"},a),t.createElement(c,{flexShrink:"0"},t.createElement(d,{colour:l,label:n,look:"inverted"}))),t.createElement(c,{alignItems:"center",display:"flex",gap:"2"},t.createElement(c,{flexShrink:"0"},t.createElement(d,{...e,label:r})),t.createElement(ae,{color:"secondary",size:"2"},o)))))))},E={args:{label:"XQR482",look:"outlined"},render:e=>t.createElement(c,{alignItems:"center",backgroundColor:"emphasisInactive",borderRadius:"md",display:"flex",flexWrap:"wrap",gap:"3",padding:"4"},u.map(a=>t.createElement(d,{key:a,...e,colour:a})))},A={args:{label:"P",look:"outlined"},render:e=>t.createElement(c,{alignItems:"center",display:"flex",gap:"3"},m.map(a=>t.createElement(d,{key:a,...e,size:a})))},le=e=>t.createElement(c,{display:"flex",flexDirection:"column",alignItems:"start",gap:"3"},t.createElement(d,{...e}),t.createElement(c,{display:"flex",width:"12"},t.createElement(d,{...e}))),ue=async({args:e,canvasElement:a,step:o})=>{await document.fonts.ready;const[r,n]=B(a).getAllByText(e.label);await o("a long label stays on one line",async()=>{await s(n.getBoundingClientRect().height).toBe(r.getBoundingClientRect().height)}),await o("a narrow column truncates it rather than overflowing",async()=>{await s(n.getBoundingClientRect().width).toBe(n.parentElement.getBoundingClientRect().width),await s(n.scrollWidth).toBeGreaterThan(n.clientWidth),await s(getComputedStyle(n).textOverflow).toBe("ellipsis")})},f={tags:["test"],args:{label:"Hauptuntersuchung überfällig",look:"outlined"},render:e=>t.createElement(le,{...e}),play:ue},L={...f,args:{label:"自動車検査証の有効期間の満了する日",look:"outlined"}},x={...f,args:{label:"اعتبار ثبت خودرو منقضی شده",look:"outlined"},decorators:[e=>t.createElement("div",{dir:"rtl"},t.createElement(e,null))]},ie=({nextLookLabel:e,...a})=>{const[o,r]=ce.useState(0);return t.createElement(c,{display:"flex",alignItems:"center",gap:"3"},t.createElement(d,{...a,look:D[o]}),t.createElement(de,{size:"small",withDoubleClicks:!0,onClick:()=>r(n=>(n+1)%D.length)},e))},me=["x","y","height"],re=e=>{const{x:a,y:o,width:r,height:n}=e.getBoundingClientRect();return{x:a,y:o,width:r,height:n}},G={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{viewports:[1024]}},args:{label:"XQR482",nextLookLabel:"Next look"},render:e=>t.createElement(ie,{...e}),play:async({args:e,canvasElement:a,step:o})=>{const r=B(a),n=r.getAllByText(e.label)[0],l=r.getAllByRole("button",{name:e.nextLookLabel})[0],i=()=>{const p=getComputedStyle(n);return{styles:[p.borderTopStyle,p.borderRightStyle,p.borderBottomStyle,p.borderLeftStyle],widths:[p.borderTopWidth,p.borderRightWidth,p.borderBottomWidth,p.borderLeftWidth].map(b=>Number.parseFloat(b))}},g={styles:["none","none","none","none"],widths:[0,0,0,0]},w=()=>getComputedStyle(n).backgroundColor,U=w();await o("the standard look shows the label with no border",async()=>{await s(n).toBeVisible(),await s(n).toHaveTextContent(e.label),await s(i()).toEqual(g)}),await o("the inverted look keeps the label with no border",async()=>{await K.click(l),await s(w()).not.toBe(U),await s(n).toHaveTextContent(e.label),await s(i()).toEqual(g)}),await o("the outlined look keeps the label inside a border",async()=>{await K.click(l);const{styles:p,widths:b}=i();await s(n).toHaveTextContent(e.label),await s(p).toEqual(["solid","solid","solid","solid"]),await s(b[0]).toBeGreaterThan(0),await s(new Set(b).size).toBe(1)})}},P={...G,render:e=>t.createElement(c,{display:"flex",flexDirection:"column",alignItems:"start",gap:"3"},m.map(a=>t.createElement(ie,{key:a,...e,size:a}))),play:async({args:e,canvasElement:a,step:o})=>{await document.fonts.ready;const r=B(a),n=r.getAllByText(e.label),l=r.getAllByRole("button",{name:e.nextLookLabel});for(const[i,g]of m.entries())await o(`the ${g} badge keeps its place and height in every look`,async()=>{const w=re(n[i]);for(let U=0;U<D.length;U++){await K.click(l[i]);const p=re(n[i]);for(const b of me)await s(Math.abs(p[b]-w[b])).toBeLessThan(1)}})}},z={args:{label:"Overdue",look:"ghost",colour:"yellow",icon:k}},O={args:{label:"Badge",look:"ghost"},render:e=>t.createElement(c,{display:"flex",flexDirection:"column",gap:"5"},m.flatMap(a=>["start","end"].map(o=>t.createElement(c,{key:`${a}-${o}`,display:"flex",alignItems:"center",flexWrap:"wrap",gap:"4"},u.map((r="neutral")=>t.createElement(d,{key:r,...e,colour:r,icon:Z[r],iconPosition:o,size:a}))))))},R={args:{label:"Overdue",colour:"yellow",icon:k}},he=[void 0,"start","end"],Z={neutral:N,blue:N,green:ee,yellow:k,red:j},ye=({look:e,...a})=>t.createElement(c,{alignItems:"center",display:"flex",flexWrap:"wrap",gap:"2"},he.filter(o=>e!=="ghost"||o).flatMap(o=>u.map((r="neutral")=>e==="ghost"?t.createElement(d,{key:`${o}-${r}`,...a,colour:r,icon:Z[r],iconPosition:o,look:e}):t.createElement(d,{key:`${o}-${r}`,...a,colour:r,icon:o?Z[r]:void 0,iconPosition:o,look:e})))),W={args:{label:"TITANIUM"},render:e=>t.createElement(c,{display:"flex",flexDirection:"column",gap:"5"},pe.flatMap(a=>m.map(o=>t.createElement(ye,{key:`${a}-${o}`,...e,look:a,size:o}))))},Y='[data-od-component="badge"]',se=e=>e.closest(Y).querySelector('[data-od-component="icon"]'),be=async({args:e,canvasElement:a,step:o})=>{await document.fonts.ready;const[r,n]=B(a).getAllByText(e.label);await o("a narrow column truncates the label",async()=>{await s(n.scrollWidth).toBeGreaterThan(n.clientWidth),await s(getComputedStyle(n).textOverflow).toBe("ellipsis")}),await o("the icon keeps its full size inside the badge",async()=>{const l=n.closest(Y).getBoundingClientRect(),i=se(n).getBoundingClientRect();await s(i.width).toBe(se(r).getBoundingClientRect().width),await s(i.left).toBeGreaterThanOrEqual(l.left),await s(i.right).toBeLessThanOrEqual(l.right)})},h={tags:["test"],args:{label:"Hauptuntersuchung überfällig",colour:"red",icon:j},render:e=>t.createElement(le,{...e}),play:be},$={...h,args:{...h.args,iconPosition:"end"}},M={...h,args:{label:"اعتبار ثبت خودرو منقضی شده",colour:"yellow",icon:k},decorators:x.decorators},H=[{colour:"yellow",icon:k,label:"Service due"},{colour:"neutral",icon:N,label:"Not booked"},{colour:"blue",icon:N,label:"Quote sent"},{colour:"green",icon:ee,label:"Roadworthy"},{colour:"red",icon:j,label:"Off road"}],fe=({size:e})=>t.createElement(c,{alignItems:"center",display:"flex",flexWrap:"wrap",gap:"2"},t.createElement("div",{"aria-hidden":!0,style:{position:"absolute",visibility:"hidden"}},t.createElement(d,{label:"Filled",size:e})),H.map(({colour:a,icon:o,label:r})=>t.createElement(d,{key:a,colour:a,icon:o,label:r,look:"ghost",size:e}))),V={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{viewports:[1024]}},render:()=>t.createElement(c,{display:"flex",flexDirection:"column",alignItems:"start",gap:"3"},m.map(e=>t.createElement(fe,{key:e,size:e}))),play:async({canvasElement:e,step:a})=>{await document.fonts.ready;const o=B(e),r=l=>o.getAllByText(l)[0].closest(Y),n=H.map(({label:l})=>r(l));await a("the label is the text, and the icon is hidden",async()=>{for(const[l,{label:i}]of H.entries())await s(n[l]).toHaveTextContent(i),await s(n[l].querySelector("svg")).toHaveAttribute("aria-hidden","true")}),await a("it has no surface and no inline padding",async()=>{for(const l of n){const i=getComputedStyle(l);await s(i.backgroundColor).toBe("rgba(0, 0, 0, 0)"),await s(i.paddingLeft).toBe("0px"),await s(i.paddingRight).toBe("0px")}}),await a("the label is one colour, and the icon carries the colour",async()=>{const l=new Set(n.map(g=>getComputedStyle(g).color)),i=new Set(n.map(g=>getComputedStyle(g.querySelector("svg")).color));await s(l.size).toBe(1),await s(i.size).toBe(H.length)}),await a("it is as tall as a filled badge at each size",async()=>{const l=o.getAllByText("Filled"),i=o.getAllByText(H[0].label);for(const[g]of m.entries()){const w=i[g].closest(Y);await s(Math.abs(w.getBoundingClientRect().height-l[g].getBoundingClientRect().height)).toBeLessThan(1)}})}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  decorators: [],
  args: {
    label: 'TITANIUM'
  }
}`,...F.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [story => <div style={{
    display: 'grid',
    gridAutoFlow: 'row dense',
    gridGap: '10px'
  }}>
                <div style={{
      display: 'grid',
      gap: '10px',
      gridTemplateColumns: 'repeat(auto-fit, minmax(10px, max-content))'
    }}>
                    {story()}
                </div>
            </div>],
  args: {
    label: 'TITANIUM'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,...y.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    size: 'large'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,..._.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    size: 'small'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,...q.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    look: 'inverted'
  }
}`,...X.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    look: 'inverted'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,...Q.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  args: {
    uppercase: false,
    label: 'Titanium'
  },
  render: args => <Box display="flex" flexDirection="column" gap="5">
            {filledLooks.map(look => <Box key={look} display="flex" flexDirection="column" gap="3">
                    {sizes.map(size => <Box key={size} alignItems="center" display="flex" flexWrap="wrap" gap="2">
                            {colours.map(colour => <Badge key={colour} {...args} colour={colour} look={look} size={size} testId={\`badge-\${look}-\${size}-\${colour}\`} />)}
                        </Box>)}
                </Box>)}
        </Box>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('the label keeps the case it was given', async () => {
      const badge = canvas.getAllByTestId('badge-standard-standard-neutral')[0];
      const {
        letterSpacing,
        textTransform
      } = getComputedStyle(badge);
      await expect(badge).toHaveTextContent(args.label);
      await expect(textTransform).toBe('none');
      await expect(letterSpacing).toBe('normal');
    });
    for (const size of sizes) {
      await step(\`a \${size} badge is \${heights[size]}px tall\`, async () => {
        for (const look of filledLooks) {
          const badge = canvas.getAllByTestId(\`badge-\${look}-\${size}-neutral\`)[0];
          await expect(badge.getBoundingClientRect().height).toBe(heights[size]);
        }
      });
    }
    await step('each look gives every colour its own fill', async () => {
      for (const look of filledLooks) {
        const fills = colours.map(colour => getComputedStyle(canvas.getAllByTestId(\`badge-\${look}-standard-\${colour}\`)[0]).backgroundColor);
        await expect(new Set(fills).size).toBe(colours.length);
      }
    });
  }
}`,...T.parameters?.docs?.source},description:{story:"`uppercase={false}`: every colour of the standard and inverted looks at\nevery size, one size to a row. Labels show exactly as passed in, with no\nadded letter-spacing. Without it a badge keeps its uppercase look.",...T.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'XQR482',
    look: 'outlined'
  }
}`,...S.parameters?.docs?.source},description:{story:`The outlined look: a bordered badge on the default surface, with its label
in body ink. It is the quiet one of the bordered looks, for a label that
identifies a thing rather than reports on it, such as a registration plate.`,...S.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'TITANIUM',
    look: 'outlined'
  },
  render: args => <Box display="flex" flexDirection="column" gap="5">
            {sizes.map(size => <Box key={size} display="flex" alignItems="center" flexWrap="wrap" gap="2">
                    {colours.map(colour => <Badge key={colour} {...args} colour={colour} size={size} />)}
                </Box>)}
        </Box>
}`,...I.parameters?.docs?.source},description:{story:`Every colour at every size, one size to a row. \`colour\` sets the border
only: the label stays in body ink, which holds its contrast in every colour.
Neutral is the default and suits an identifier. A colour ties the badge to a
group drawn in that colour elsewhere; to report a status, use a filled look.`,...I.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'XQR482'
  },
  render: args => <Box display="flex" flexDirection="column" gap="4">
            {sizes.map(size => <Box key={size} alignItems="center" display="flex" flexWrap="wrap" gap="2">
                    {surfaceLooks.map(look => <Badge key={look} {...args} look={look} size={size} />)}
                </Box>)}
        </Box>
}`,...v.parameters?.docs?.source},description:{story:`The same label in each look, at each size. An outlined badge is as tall as a
filled one, so the looks sit on one line. It is wider by its border: the
label keeps the full padding inside the line.`,...v.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    look: 'outlined'
  },
  render: args => <Box backgroundColor="default" borderColor="default" borderRadius="md" borderStyle="solid" borderWidth="1" maxWidth="small">
            <Stack dividers space="none">
                {VEHICLES.map(({
        name,
        detail,
        plate,
        status,
        colour
      }) => <Box key={plate} paddingX="4" paddingY="3">
                        <Stack space="2">
                            <Box alignItems="center" display="flex" gap="3" justifyContent="spaceBetween">
                                <Text color="primary" size="3" weight="semiBold">
                                    {name}
                                </Text>
                                {/* Holds its width, so the status shows in full. */}
                                <Box flexShrink="0">
                                    <Badge colour={colour} label={status} look="inverted" />
                                </Box>
                            </Box>
                            <Box alignItems="center" display="flex" gap="2">
                                {/* A plate never gives up width: the detail wraps. */}
                                <Box flexShrink="0">
                                    <Badge {...args} label={plate} />
                                </Box>
                                <Text color="secondary" size="2">
                                    {detail}
                                </Text>
                            </Box>
                        </Stack>
                    </Box>)}
            </Stack>
        </Box>
}`,...C.parameters?.docs?.source},description:{story:`Where it is met: a list of vehicles. The status sits in a filled badge at
the end of each name's row, and the plate is outlined on the row below,
beside the depot. The plate identifies and the status reports, so the two
looks do not compete. Neither badge gives up width: a long name or detail
wraps beside it, as in the last row.`,...C.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'XQR482',
    look: 'outlined'
  },
  render: args => <Box alignItems="center" backgroundColor="emphasisInactive" borderRadius="md" display="flex" flexWrap="wrap" gap="3" padding="4">
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </Box>
}`,...E.parameters?.docs?.source},description:{story:`An outlined badge carries its own surface, so it reads the same on a tinted
panel as on a white one.`,...E.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'P',
    look: 'outlined'
  },
  render: args => <Box alignItems="center" display="flex" gap="3">
            {sizes.map(size => <Badge key={size} {...args} size={size} />)}
        </Box>
}`,...A.parameters?.docs?.source},description:{story:`The least a badge holds: one character, at every size. The badge is never
narrower than it is tall, so one character makes a square.`,...A.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  args: {
    label: 'Hauptuntersuchung überfällig',
    look: 'outlined'
  },
  render: args => <FreeAndNarrow {...args} />,
  play: staysOnOneLine
}`,...f.parameters?.docs?.source},description:{story:`A long German label, free and then held to a narrow column. It stays on one
line, and in the narrow column it ends in an ellipsis.`,...f.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...OutlinedLongCopyInGerman,
  args: {
    label: '自動車検査証の有効期間の満了する日',
    look: 'outlined'
  }
}`,...L.parameters?.docs?.source},description:{story:"A long Japanese label, free and then held to a narrow column.",...L.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...OutlinedLongCopyInGerman,
  args: {
    label: 'اعتبار ثبت خودرو منقضی شده',
    look: 'outlined'
  },
  decorators: [Story => <div dir="rtl">
                <Story />
            </div>]
}`,...x.parameters?.docs?.source},description:{story:`Persian, set right to left: the label starts from the right, and in the
narrow column the ellipsis falls at its left end.`,...x.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  // One viewport is enough: the snapshot is there so CI runs the play function.
  parameters: {
    chromatic: {
      viewports: [1024]
    }
  },
  args: {
    label: 'XQR482',
    nextLookLabel: 'Next look'
  },
  render: args => <LookSwitcher {...args} />,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const badge = canvas.getAllByText(args.label)[0];
    const nextLook = canvas.getAllByRole('button', {
      name: args.nextLookLabel
    })[0];
    const border = () => {
      const computed = getComputedStyle(badge);
      return {
        styles: [computed.borderTopStyle, computed.borderRightStyle, computed.borderBottomStyle, computed.borderLeftStyle],
        widths: [computed.borderTopWidth, computed.borderRightWidth, computed.borderBottomWidth, computed.borderLeftWidth].map(width => Number.parseFloat(width))
      };
    };
    const noBorder = {
      styles: ['none', 'none', 'none', 'none'],
      widths: [0, 0, 0, 0]
    };
    const fill = () => getComputedStyle(badge).backgroundColor;
    const standardFill = fill();
    await step('the standard look shows the label with no border', async () => {
      await expect(badge).toBeVisible();
      await expect(badge).toHaveTextContent(args.label);
      await expect(border()).toEqual(noBorder);
    });
    await step('the inverted look keeps the label with no border', async () => {
      await userEvent.click(nextLook);
      await expect(fill()).not.toBe(standardFill);
      await expect(badge).toHaveTextContent(args.label);
      await expect(border()).toEqual(noBorder);
    });
    await step('the outlined look keeps the label inside a border', async () => {
      await userEvent.click(nextLook);
      const {
        styles,
        widths
      } = border();
      await expect(badge).toHaveTextContent(args.label);
      await expect(styles).toEqual(['solid', 'solid', 'solid', 'solid']);
      await expect(widths[0]).toBeGreaterThan(0);
      await expect(new Set(widths).size).toBe(1);
    });
  }
}`,...G.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...InteractionTest,
  render: args => <Box display="flex" flexDirection="column" alignItems="start" gap="3">
            {sizes.map(size => <LookSwitcher key={size} {...args} size={size} />)}
        </Box>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    // A font arriving mid-test would change the boxes compared below.
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const badges = canvas.getAllByText(args.label);
    const nextLooks = canvas.getAllByRole('button', {
      name: args.nextLookLabel
    });
    for (const [index, size] of sizes.entries()) {
      await step(\`the \${size} badge keeps its place and height in every look\`, async () => {
        const before = boxOf(badges[index]);
        for (let look = 0; look < surfaceLooks.length; look++) {
          await userEvent.click(nextLooks[index]);
          const after = boxOf(badges[index]);

          // A border snaps to whole device pixels and padding does
          // not, so allow less than a pixel between the two.
          for (const edge of edges) {
            await expect(Math.abs(after[edge] - before[edge])).toBeLessThan(1);
          }
        }
      });
    }
  }
}`,...P.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Overdue',
    look: 'ghost',
    colour: 'yellow',
    icon: WarningCircleIcon
  }
}`,...z.parameters?.docs?.source},description:{story:`The ghost look: no fill and no border. The label stays in secondary ink and
\`colour\` tints the icon only, so the icon carries the status and the label
names it. It is as tall as the other looks, and its label lines up with the
text around it.`,...z.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Badge',
    look: 'ghost'
  },
  render: args => <Box display="flex" flexDirection="column" gap="5">
            {sizes.flatMap(size => (['start', 'end'] as const).map(iconPosition => <Box key={\`\${size}-\${iconPosition}\`} display="flex" alignItems="center" flexWrap="wrap" gap="4">
                        {colours.map((colour = 'neutral') => <Badge key={colour} {...args} colour={colour} icon={glyphs[colour]} iconPosition={iconPosition} size={size} />)}
                    </Box>))}
        </Box>
}`,...O.parameters?.docs?.source},description:{story:"Every colour at every size, with the icon at the start and at the end.",...O.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Overdue',
    colour: 'yellow',
    icon: WarningCircleIcon
  }
}`,...R.parameters?.docs?.source},description:{story:"An icon before the label. Pick another glyph or side in the controls.",...R.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'TITANIUM'
  },
  render: args => <Box display="flex" flexDirection="column" gap="5">
            {looks.flatMap(look => sizes.map(size => <IconRow key={\`\${look}-\${size}\`} {...args} look={look} size={size} />))}
        </Box>
}`,...W.parameters?.docs?.source},description:{story:`No icon, an icon at the start and an icon at the end, in every look and
size. The icon is as tall as one line of the label, so a badge with an icon
is as tall as one without, and it takes the label's colour.`,...W.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  args: {
    label: 'Hauptuntersuchung überfällig',
    colour: 'red',
    icon: AlertCircleIcon
  },
  render: args => <FreeAndNarrow {...args} />,
  play: iconStaysWhole
}`,...h.parameters?.docs?.source},description:{story:`A long label with an icon, free and then held to a narrow column. The label
gives up its width to the ellipsis and the icon stays whole.`,...h.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  ...IconWithLongCopy,
  args: {
    ...IconWithLongCopy.args,
    iconPosition: 'end'
  }
}`,...$.parameters?.docs?.source},description:{story:"The same, with the icon at the end.",...$.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...IconWithLongCopy,
  args: {
    label: 'اعتبار ثبت خودرو منقضی شده',
    colour: 'yellow',
    icon: WarningCircleIcon
  },
  decorators: OutlinedRightToLeft.decorators
}`,...M.parameters?.docs?.source},description:{story:"Persian, set right to left. `start` and `end` follow the reading direction,\nso the icon at the start sits to the right of the label.",...M.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  // One viewport is enough: the snapshot is there so CI runs the play function.
  parameters: {
    chromatic: {
      viewports: [1024]
    }
  },
  render: () => <Box display="flex" flexDirection="column" alignItems="start" gap="3">
            {sizes.map(size => <GhostRow key={size} size={size} />)}
        </Box>,
  play: async ({
    canvasElement,
    step
  }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const badgeOf = (label: string) => canvas.getAllByText(label)[0].closest<HTMLElement>(BADGE_SELECTOR)!;
    const ghosts = GHOST_STATUSES.map(({
      label
    }) => badgeOf(label));
    await step('the label is the text, and the icon is hidden', async () => {
      for (const [index, {
        label
      }] of GHOST_STATUSES.entries()) {
        await expect(ghosts[index]).toHaveTextContent(label);
        await expect(ghosts[index].querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
      }
    });
    await step('it has no surface and no inline padding', async () => {
      for (const ghost of ghosts) {
        const computed = getComputedStyle(ghost);
        await expect(computed.backgroundColor).toBe('rgba(0, 0, 0, 0)');
        await expect(computed.paddingLeft).toBe('0px');
        await expect(computed.paddingRight).toBe('0px');
      }
    });
    await step('the label is one colour, and the icon carries the colour', async () => {
      const labelColours = new Set(ghosts.map(ghost => getComputedStyle(ghost).color));
      const iconColours = new Set(ghosts.map(ghost => getComputedStyle(ghost.querySelector('svg')!).color));
      await expect(labelColours.size).toBe(1);
      await expect(iconColours.size).toBe(GHOST_STATUSES.length);
    });
    await step('it is as tall as a filled badge at each size', async () => {
      const filled = canvas.getAllByText('Filled');
      const ghostRows = canvas.getAllByText(GHOST_STATUSES[0].label);
      for (const [index] of sizes.entries()) {
        const ghost = ghostRows[index].closest<HTMLElement>(BADGE_SELECTOR)!;
        await expect(Math.abs(ghost.getBoundingClientRect().height - filled[index].getBoundingClientRect().height)).toBeLessThan(1);
      }
    });
  }
}`,...V.parameters?.docs?.source}}};const Ge=["Standard","StandardAllColours","LargeAllColours","SmallAllColours","Inverted","InvertedAllColours","SentenceCaseAllCombinations","Outlined","OutlinedAllColours","OutlinedBesideTheOtherLooks","OutlinedInAVehicleList","OutlinedOnATintedSurface","OutlinedMinimalContent","OutlinedLongCopyInGerman","OutlinedLongCopyInJapanese","OutlinedRightToLeft","InteractionTest","ZeroLayoutShift","Ghost","GhostAllColours","WithIcon","IconInEveryLookAndSize","IconWithLongCopy","IconAtTheEndWithLongCopy","IconRightToLeft","GhostInteractionTest"];export{z as Ghost,O as GhostAllColours,V as GhostInteractionTest,$ as IconAtTheEndWithLongCopy,W as IconInEveryLookAndSize,M as IconRightToLeft,h as IconWithLongCopy,G as InteractionTest,X as Inverted,Q as InvertedAllColours,_ as LargeAllColours,S as Outlined,I as OutlinedAllColours,v as OutlinedBesideTheOtherLooks,C as OutlinedInAVehicleList,f as OutlinedLongCopyInGerman,L as OutlinedLongCopyInJapanese,A as OutlinedMinimalContent,E as OutlinedOnATintedSurface,x as OutlinedRightToLeft,T as SentenceCaseAllCombinations,q as SmallAllColours,F as Standard,y as StandardAllColours,R as WithIcon,P as ZeroLayoutShift,Ge as __namedExportsOrder,Me as default};
