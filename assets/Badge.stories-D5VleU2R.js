import{e as t,B as i,S as Z,r as se}from"./iframe-DuyH2foq.js";import{B as le}from"./Button-q8prmgAE.js";import{T as ee}from"./Text-D1Ys8QTd.js";import{B as d}from"./Badge-BFT9yz3l.js";import{I as k}from"./WarningCircleIcon-BGdgyOMf.js";import{I as Y}from"./AlertCircleIcon-D0yML0DJ.js";import{I as K}from"./CheckCircleIcon-1V1i8KKx.js";import{I as N}from"./InfoIcon-DpxdmVJ9.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-DSyMKCDk.js";import"./resolveResponsiveProps-C7s117NW.js";/* empty css                            */import"./ProgressSpinner-DNMM6Bsd.js";import"./ProgressSpinner.css-DodHd4Sg.js";import"./Button.css-Db7oCTy3.js";/* empty css                              */import"./Badge.css-YICozRIJ.js";const{expect:s,userEvent:j,within:U}=__STORYBOOK_MODULE_TEST__,y=["blue","red","green","yellow","neutral"],te={WarningCircleIcon:k,InfoIcon:N,CheckCircleIcon:K,AlertCircleIcon:Y},Re={title:"Content/Badge",component:d,argTypes:{icon:{control:"select",options:Object.keys(te),mapping:te},iconPosition:{control:"inline-radio",options:["start","end"]}}},F={decorators:[],args:{label:"TITANIUM"}},h={decorators:[e=>t.createElement("div",{style:{display:"grid",gridAutoFlow:"row dense",gridGap:"10px"}},t.createElement("div",{style:{display:"grid",gap:"10px",gridTemplateColumns:"repeat(auto-fit, minmax(10px, max-content))"}},e()))],args:{label:"TITANIUM"},render:e=>t.createElement(t.Fragment,null,y.map(o=>t.createElement(d,{key:o,...e,colour:o})))},_={decorators:h.decorators,args:{label:"TITANIUM",size:"large"},render:e=>t.createElement(t.Fragment,null,y.map(o=>t.createElement(d,{key:o,...e,colour:o})))},$={decorators:h.decorators,args:{label:"TITANIUM",size:"small"},render:e=>t.createElement(t.Fragment,null,y.map(o=>t.createElement(d,{key:o,...e,colour:o})))},q={decorators:h.decorators,args:{label:"TITANIUM",look:"inverted"}},X={decorators:h.decorators,args:{label:"TITANIUM",look:"inverted"},render:e=>t.createElement(t.Fragment,null,y.map(o=>t.createElement(d,{key:o,...e,colour:o})))},u=["small","standard","large"],H=["standard","inverted","outlined"],ie=[...H,"ghost"],B={args:{label:"XQR482",look:"outlined"}},T={args:{label:"TITANIUM",look:"outlined"},render:e=>t.createElement(i,{display:"flex",flexDirection:"column",gap:"5"},u.map(o=>t.createElement(i,{key:o,display:"flex",alignItems:"center",flexWrap:"wrap",gap:"2"},y.map(a=>t.createElement(d,{key:a,...e,colour:a,size:o})))))},ce=[{name:"Toyota HiAce LWB",detail:"Van · Brisbane depot",plate:"XQR482",status:"On the road",colour:"neutral"},{name:"Ford Ranger XLT",detail:"Ute · Gold Coast depot",plate:"1FT9KQ",status:"In workshop",colour:"blue"},{name:"Isuzu NPR 45-155",detail:"Truck · Brisbane depot",plate:"YKB07M",status:"Off road",colour:"red"},{name:"Mercedes-Benz Sprinter 419 CDI LWB High Roof",detail:"Refrigerated van · Sunshine Coast depot",plate:"883ZTW",status:"On the road",colour:"neutral"}],S={args:{label:"XQR482"},render:e=>t.createElement(i,{display:"flex",flexDirection:"column",gap:"4"},u.map(o=>t.createElement(i,{key:o,alignItems:"center",display:"flex",flexWrap:"wrap",gap:"2"},H.map(a=>t.createElement(d,{key:a,...e,look:a,size:o})))))},I={args:{look:"outlined"},render:e=>t.createElement(i,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",maxWidth:"small"},t.createElement(Z,{dividers:!0,space:"none"},ce.map(({name:o,detail:a,plate:n,status:r,colour:l})=>t.createElement(i,{key:n,paddingX:"4",paddingY:"3"},t.createElement(Z,{space:"2"},t.createElement(i,{alignItems:"center",display:"flex",gap:"3",justifyContent:"spaceBetween"},t.createElement(ee,{color:"primary",size:"3",weight:"semiBold"},o),t.createElement(i,{flexShrink:"0"},t.createElement(d,{colour:l,label:r,look:"inverted"}))),t.createElement(i,{alignItems:"center",display:"flex",gap:"2"},t.createElement(i,{flexShrink:"0"},t.createElement(d,{...e,label:n})),t.createElement(ee,{color:"secondary",size:"2"},a)))))))},E={args:{label:"XQR482",look:"outlined"},render:e=>t.createElement(i,{alignItems:"center",backgroundColor:"emphasisInactive",borderRadius:"md",display:"flex",flexWrap:"wrap",gap:"3",padding:"4"},y.map(o=>t.createElement(d,{key:o,...e,colour:o})))},C={args:{label:"P",look:"outlined"},render:e=>t.createElement(i,{alignItems:"center",display:"flex",gap:"3"},u.map(o=>t.createElement(d,{key:o,...e,size:o})))},re=e=>t.createElement(i,{display:"flex",flexDirection:"column",alignItems:"start",gap:"3"},t.createElement(d,{...e}),t.createElement(i,{display:"flex",width:"12"},t.createElement(d,{...e}))),de=async({args:e,canvasElement:o,step:a})=>{await document.fonts.ready;const[n,r]=U(o).getAllByText(e.label);await a("a long label stays on one line",async()=>{await s(r.getBoundingClientRect().height).toBe(n.getBoundingClientRect().height)}),await a("a narrow column truncates it rather than overflowing",async()=>{await s(r.getBoundingClientRect().width).toBe(r.parentElement.getBoundingClientRect().width),await s(r.scrollWidth).toBeGreaterThan(r.clientWidth),await s(getComputedStyle(r).textOverflow).toBe("ellipsis")})},w={tags:["test"],args:{label:"Hauptuntersuchung überfällig",look:"outlined"},render:e=>t.createElement(re,{...e}),play:de},v={...w,args:{label:"自動車検査証の有効期間の満了する日",look:"outlined"}},x={...w,args:{label:"اعتبار ثبت خودرو منقضی شده",look:"outlined"},decorators:[e=>t.createElement("div",{dir:"rtl"},t.createElement(e,null))]},ne=({nextLookLabel:e,...o})=>{const[a,n]=se.useState(0);return t.createElement(i,{display:"flex",alignItems:"center",gap:"3"},t.createElement(d,{...o,look:H[a]}),t.createElement(le,{size:"small",withDoubleClicks:!0,onClick:()=>n(r=>(r+1)%H.length)},e))},pe=["x","y","height"],oe=e=>{const{x:o,y:a,width:n,height:r}=e.getBoundingClientRect();return{x:o,y:a,width:n,height:r}},M={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{viewports:[1024]}},args:{label:"XQR482",nextLookLabel:"Next look"},render:e=>t.createElement(ne,{...e}),play:async({args:e,canvasElement:o,step:a})=>{const n=U(o),r=n.getAllByText(e.label)[0],l=n.getAllByRole("button",{name:e.nextLookLabel})[0],c=()=>{const p=getComputedStyle(r);return{styles:[p.borderTopStyle,p.borderRightStyle,p.borderBottomStyle,p.borderLeftStyle],widths:[p.borderTopWidth,p.borderRightWidth,p.borderBottomWidth,p.borderLeftWidth].map(b=>Number.parseFloat(b))}},g={styles:["none","none","none","none"],widths:[0,0,0,0]},f=()=>getComputedStyle(r).backgroundColor,D=f();await a("the standard look shows the label with no border",async()=>{await s(r).toBeVisible(),await s(r).toHaveTextContent(e.label),await s(c()).toEqual(g)}),await a("the inverted look keeps the label with no border",async()=>{await j.click(l),await s(f()).not.toBe(D),await s(r).toHaveTextContent(e.label),await s(c()).toEqual(g)}),await a("the outlined look keeps the label inside a border",async()=>{await j.click(l);const{styles:p,widths:b}=c();await s(r).toHaveTextContent(e.label),await s(p).toEqual(["solid","solid","solid","solid"]),await s(b[0]).toBeGreaterThan(0),await s(new Set(b).size).toBe(1)})}},Q={...M,render:e=>t.createElement(i,{display:"flex",flexDirection:"column",alignItems:"start",gap:"3"},u.map(o=>t.createElement(ne,{key:o,...e,size:o}))),play:async({args:e,canvasElement:o,step:a})=>{await document.fonts.ready;const n=U(o),r=n.getAllByText(e.label),l=n.getAllByRole("button",{name:e.nextLookLabel});for(const[c,g]of u.entries())await a(`the ${g} badge keeps its place and height in every look`,async()=>{const f=oe(r[c]);for(let D=0;D<H.length;D++){await j.click(l[c]);const p=oe(r[c]);for(const b of pe)await s(Math.abs(p[b]-f[b])).toBeLessThan(1)}})}},A={args:{label:"Overdue",look:"ghost",colour:"yellow",icon:k}},L={args:{label:"Badge",look:"ghost"},render:e=>t.createElement(i,{display:"flex",flexDirection:"column",gap:"5"},u.flatMap(o=>["start","end"].map(a=>t.createElement(i,{key:`${o}-${a}`,display:"flex",alignItems:"center",flexWrap:"wrap",gap:"4"},y.map((n="neutral")=>t.createElement(d,{key:n,...e,colour:n,icon:J[n],iconPosition:a,size:o}))))))},O={args:{label:"Overdue",colour:"yellow",icon:k}},ge=[void 0,"start","end"],J={neutral:N,blue:N,green:K,yellow:k,red:Y},ue=({look:e,...o})=>t.createElement(i,{alignItems:"center",display:"flex",flexWrap:"wrap",gap:"2"},ge.filter(a=>e!=="ghost"||a).flatMap(a=>y.map((n="neutral")=>e==="ghost"?t.createElement(d,{key:`${a}-${n}`,...o,colour:n,icon:J[n],iconPosition:a,look:e}):t.createElement(d,{key:`${a}-${n}`,...o,colour:n,icon:a?J[n]:void 0,iconPosition:a,look:e})))),z={args:{label:"TITANIUM"},render:e=>t.createElement(i,{display:"flex",flexDirection:"column",gap:"5"},ie.flatMap(o=>u.map(a=>t.createElement(ue,{key:`${o}-${a}`,...e,look:o,size:a}))))},V='[data-od-component="badge"]',ae=e=>e.closest(V).querySelector('[data-od-component="icon"]'),me=async({args:e,canvasElement:o,step:a})=>{await document.fonts.ready;const[n,r]=U(o).getAllByText(e.label);await a("a narrow column truncates the label",async()=>{await s(r.scrollWidth).toBeGreaterThan(r.clientWidth),await s(getComputedStyle(r).textOverflow).toBe("ellipsis")}),await a("the icon keeps its full size inside the badge",async()=>{const l=r.closest(V).getBoundingClientRect(),c=ae(r).getBoundingClientRect();await s(c.width).toBe(ae(n).getBoundingClientRect().width),await s(c.left).toBeGreaterThanOrEqual(l.left),await s(c.right).toBeLessThanOrEqual(l.right)})},m={tags:["test"],args:{label:"Hauptuntersuchung überfällig",colour:"red",icon:Y},render:e=>t.createElement(re,{...e}),play:me},R={...m,args:{...m.args,iconPosition:"end"}},W={...m,args:{label:"اعتبار ثبت خودرو منقضی شده",colour:"yellow",icon:k},decorators:x.decorators},G=[{colour:"yellow",icon:k,label:"Service due"},{colour:"neutral",icon:N,label:"Not booked"},{colour:"blue",icon:N,label:"Quote sent"},{colour:"green",icon:K,label:"Roadworthy"},{colour:"red",icon:Y,label:"Off road"}],he=({size:e})=>t.createElement(i,{alignItems:"center",display:"flex",flexWrap:"wrap",gap:"2"},t.createElement("div",{"aria-hidden":!0,style:{position:"absolute",visibility:"hidden"}},t.createElement(d,{label:"Filled",size:e})),G.map(({colour:o,icon:a,label:n})=>t.createElement(d,{key:o,colour:o,icon:a,label:n,look:"ghost",size:e}))),P={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{viewports:[1024]}},render:()=>t.createElement(i,{display:"flex",flexDirection:"column",alignItems:"start",gap:"3"},u.map(e=>t.createElement(he,{key:e,size:e}))),play:async({canvasElement:e,step:o})=>{await document.fonts.ready;const a=U(e),n=l=>a.getAllByText(l)[0].closest(V),r=G.map(({label:l})=>n(l));await o("the label is the text, and the icon is hidden",async()=>{for(const[l,{label:c}]of G.entries())await s(r[l]).toHaveTextContent(c),await s(r[l].querySelector("svg")).toHaveAttribute("aria-hidden","true")}),await o("it has no surface and no inline padding",async()=>{for(const l of r){const c=getComputedStyle(l);await s(c.backgroundColor).toBe("rgba(0, 0, 0, 0)"),await s(c.paddingLeft).toBe("0px"),await s(c.paddingRight).toBe("0px")}}),await o("the label is one colour, and the icon carries the colour",async()=>{const l=new Set(r.map(g=>getComputedStyle(g).color)),c=new Set(r.map(g=>getComputedStyle(g.querySelector("svg")).color));await s(l.size).toBe(1),await s(c.size).toBe(G.length)}),await o("it is as tall as a filled badge at each size",async()=>{const l=a.getAllByText("Filled"),c=a.getAllByText(G[0].label);for(const[g]of u.entries()){const f=c[g].closest(V);await s(Math.abs(f.getBoundingClientRect().height-l[g].getBoundingClientRect().height)).toBeLessThan(1)}})}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  decorators: [],
  args: {
    label: 'TITANIUM'
  }
}`,...F.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    size: 'large'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,..._.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    size: 'small'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,...$.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    look: 'inverted'
  }
}`,...q.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    look: 'inverted'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,...X.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'XQR482',
    look: 'outlined'
  }
}`,...B.parameters?.docs?.source},description:{story:`The outlined look: a bordered badge on the default surface, with its label
in body ink. It is the quiet one of the bordered looks, for a label that
identifies a thing rather than reports on it, such as a registration plate.`,...B.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'TITANIUM',
    look: 'outlined'
  },
  render: args => <Box display="flex" flexDirection="column" gap="5">
            {sizes.map(size => <Box key={size} display="flex" alignItems="center" flexWrap="wrap" gap="2">
                    {colours.map(colour => <Badge key={colour} {...args} colour={colour} size={size} />)}
                </Box>)}
        </Box>
}`,...T.parameters?.docs?.source},description:{story:`Every colour at every size, one size to a row. \`colour\` sets the border
only: the label stays in body ink, which holds its contrast in every colour.
Neutral is the default and suits an identifier. A colour ties the badge to a
group drawn in that colour elsewhere; to report a status, use a filled look.`,...T.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'XQR482'
  },
  render: args => <Box display="flex" flexDirection="column" gap="4">
            {sizes.map(size => <Box key={size} alignItems="center" display="flex" flexWrap="wrap" gap="2">
                    {surfaceLooks.map(look => <Badge key={look} {...args} look={look} size={size} />)}
                </Box>)}
        </Box>
}`,...S.parameters?.docs?.source},description:{story:`The same label in each look, at each size. An outlined badge is as tall as a
filled one, so the looks sit on one line. It is wider by its border: the
label keeps the full padding inside the line.`,...S.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source},description:{story:`Where it is met: a list of vehicles. The status sits in a filled badge at
the end of each name's row, and the plate is outlined on the row below,
beside the depot. The plate identifies and the status reports, so the two
looks do not compete. Neither badge gives up width: a long name or detail
wraps beside it, as in the last row.`,...I.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'XQR482',
    look: 'outlined'
  },
  render: args => <Box alignItems="center" backgroundColor="emphasisInactive" borderRadius="md" display="flex" flexWrap="wrap" gap="3" padding="4">
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </Box>
}`,...E.parameters?.docs?.source},description:{story:`An outlined badge carries its own surface, so it reads the same on a tinted
panel as on a white one.`,...E.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'P',
    look: 'outlined'
  },
  render: args => <Box alignItems="center" display="flex" gap="3">
            {sizes.map(size => <Badge key={size} {...args} size={size} />)}
        </Box>
}`,...C.parameters?.docs?.source},description:{story:`The least a badge holds: one character, at every size. The badge is never
narrower than it is tall, so one character makes a square.`,...C.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  args: {
    label: 'Hauptuntersuchung überfällig',
    look: 'outlined'
  },
  render: args => <FreeAndNarrow {...args} />,
  play: staysOnOneLine
}`,...w.parameters?.docs?.source},description:{story:`A long German label, free and then held to a narrow column. It stays on one
line, and in the narrow column it ends in an ellipsis.`,...w.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...OutlinedLongCopyInGerman,
  args: {
    label: '自動車検査証の有効期間の満了する日',
    look: 'outlined'
  }
}`,...v.parameters?.docs?.source},description:{story:"A long Japanese label, free and then held to a narrow column.",...v.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...OutlinedLongCopyInGerman,
  args: {
    label: 'اعتبار ثبت خودرو منقضی شده',
    look: 'outlined'
  },
  decorators: [Story => <div dir="rtl">
                <Story />
            </div>]
}`,...x.parameters?.docs?.source},description:{story:`Persian, set right to left: the label starts from the right, and in the
narrow column the ellipsis falls at its left end.`,...x.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Overdue',
    look: 'ghost',
    colour: 'yellow',
    icon: WarningCircleIcon
  }
}`,...A.parameters?.docs?.source},description:{story:`The ghost look: no fill and no border. The label stays in secondary ink and
\`colour\` tints the icon only, so the icon carries the status and the label
names it. It is as tall as the other looks, and its label lines up with the
text around it.`,...A.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Badge',
    look: 'ghost'
  },
  render: args => <Box display="flex" flexDirection="column" gap="5">
            {sizes.flatMap(size => (['start', 'end'] as const).map(iconPosition => <Box key={\`\${size}-\${iconPosition}\`} display="flex" alignItems="center" flexWrap="wrap" gap="4">
                        {colours.map((colour = 'neutral') => <Badge key={colour} {...args} colour={colour} icon={glyphs[colour]} iconPosition={iconPosition} size={size} />)}
                    </Box>))}
        </Box>
}`,...L.parameters?.docs?.source},description:{story:"Every colour at every size, with the icon at the start and at the end.",...L.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Overdue',
    colour: 'yellow',
    icon: WarningCircleIcon
  }
}`,...O.parameters?.docs?.source},description:{story:"An icon before the label. Pick another glyph or side in the controls.",...O.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'TITANIUM'
  },
  render: args => <Box display="flex" flexDirection="column" gap="5">
            {looks.flatMap(look => sizes.map(size => <IconRow key={\`\${look}-\${size}\`} {...args} look={look} size={size} />))}
        </Box>
}`,...z.parameters?.docs?.source},description:{story:`No icon, an icon at the start and an icon at the end, in every look and
size. The icon is as tall as one line of the label, so a badge with an icon
is as tall as one without, and it takes the label's colour.`,...z.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  args: {
    label: 'Hauptuntersuchung überfällig',
    colour: 'red',
    icon: AlertCircleIcon
  },
  render: args => <FreeAndNarrow {...args} />,
  play: iconStaysWhole
}`,...m.parameters?.docs?.source},description:{story:`A long label with an icon, free and then held to a narrow column. The label
gives up its width to the ellipsis and the icon stays whole.`,...m.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...IconWithLongCopy,
  args: {
    ...IconWithLongCopy.args,
    iconPosition: 'end'
  }
}`,...R.parameters?.docs?.source},description:{story:"The same, with the icon at the end.",...R.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...IconWithLongCopy,
  args: {
    label: 'اعتبار ثبت خودرو منقضی شده',
    colour: 'yellow',
    icon: WarningCircleIcon
  },
  decorators: OutlinedRightToLeft.decorators
}`,...W.parameters?.docs?.source},description:{story:"Persian, set right to left. `start` and `end` follow the reading direction,\nso the icon at the start sits to the right of the label.",...W.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}};const We=["Standard","StandardAllColours","LargeAllColours","SmallAllColours","Inverted","InvertedAllColours","Outlined","OutlinedAllColours","OutlinedBesideTheOtherLooks","OutlinedInAVehicleList","OutlinedOnATintedSurface","OutlinedMinimalContent","OutlinedLongCopyInGerman","OutlinedLongCopyInJapanese","OutlinedRightToLeft","InteractionTest","ZeroLayoutShift","Ghost","GhostAllColours","WithIcon","IconInEveryLookAndSize","IconWithLongCopy","IconAtTheEndWithLongCopy","IconRightToLeft","GhostInteractionTest"];export{A as Ghost,L as GhostAllColours,P as GhostInteractionTest,R as IconAtTheEndWithLongCopy,z as IconInEveryLookAndSize,W as IconRightToLeft,m as IconWithLongCopy,M as InteractionTest,q as Inverted,X as InvertedAllColours,_ as LargeAllColours,B as Outlined,T as OutlinedAllColours,S as OutlinedBesideTheOtherLooks,I as OutlinedInAVehicleList,w as OutlinedLongCopyInGerman,v as OutlinedLongCopyInJapanese,C as OutlinedMinimalContent,E as OutlinedOnATintedSurface,x as OutlinedRightToLeft,$ as SmallAllColours,F as Standard,h as StandardAllColours,O as WithIcon,Q as ZeroLayoutShift,We as __namedExportsOrder,Re as default};
