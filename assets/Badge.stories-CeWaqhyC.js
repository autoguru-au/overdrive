import{e,B as n,S as F,r as D}from"./iframe-CUFOCTfl.js";import{B as Q}from"./Button-Hc_wV5o3.js";import{T as H}from"./Text-BI7wbXGG.js";import{B as i}from"./Badge-CZj84xsK.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./Badge.css-DSePJbtQ.js";const{expect:s,userEvent:M,within:U}=__STORYBOOK_MODULE_TEST__,h=["blue","red","green","yellow","neutral"],le={title:"Content/Badge",component:i},A={decorators:[],args:{label:"TITANIUM"}},c={decorators:[t=>e.createElement("div",{style:{display:"grid",gridAutoFlow:"row dense",gridGap:"10px"}},e.createElement("div",{style:{display:"grid",gap:"10px",gridTemplateColumns:"repeat(auto-fit, minmax(10px, max-content))"}},t()))],args:{label:"TITANIUM"},render:t=>e.createElement(e.Fragment,null,h.map(a=>e.createElement(i,{key:a,...t,colour:a})))},L={decorators:c.decorators,args:{label:"TITANIUM",size:"large"},render:t=>e.createElement(e.Fragment,null,h.map(a=>e.createElement(i,{key:a,...t,colour:a})))},O={decorators:c.decorators,args:{label:"TITANIUM",size:"small"},render:t=>e.createElement(e.Fragment,null,h.map(a=>e.createElement(i,{key:a,...t,colour:a})))},z={decorators:c.decorators,args:{label:"TITANIUM",look:"inverted"}},R={decorators:c.decorators,args:{label:"TITANIUM",look:"inverted"},render:t=>e.createElement(e.Fragment,null,h.map(a=>e.createElement(i,{key:a,...t,colour:a})))},S=["small","standard","large"],N=["standard","inverted","outlined"],b={args:{label:"XQR482",look:"outlined"}},y={args:{label:"TITANIUM",look:"outlined"},render:t=>e.createElement(n,{display:"flex",flexDirection:"column",gap:"5"},S.map(a=>e.createElement(n,{key:a,display:"flex",alignItems:"center",flexWrap:"wrap",gap:"2"},h.map(r=>e.createElement(i,{key:r,...t,colour:r,size:a})))))},_=[{name:"Toyota HiAce LWB",detail:"Van · Brisbane depot",plate:"XQR482",status:"On the road",colour:"neutral"},{name:"Ford Ranger XLT",detail:"Ute · Gold Coast depot",plate:"1FT9KQ",status:"In workshop",colour:"blue"},{name:"Isuzu NPR 45-155",detail:"Truck · Brisbane depot",plate:"YKB07M",status:"Off road",colour:"red"},{name:"Mercedes-Benz Sprinter 419 CDI LWB High Roof",detail:"Refrigerated van · Sunshine Coast depot",plate:"883ZTW",status:"On the road",colour:"neutral"}],x={args:{label:"XQR482"},render:t=>e.createElement(n,{display:"flex",flexDirection:"column",gap:"4"},S.map(a=>e.createElement(n,{key:a,alignItems:"center",display:"flex",flexWrap:"wrap",gap:"2"},N.map(r=>e.createElement(i,{key:r,...t,look:r,size:a})))))},w={args:{look:"outlined"},render:t=>e.createElement(n,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",maxWidth:"small"},e.createElement(F,{dividers:!0,space:"none"},_.map(({name:a,detail:r,plate:l,status:o,colour:g})=>e.createElement(n,{key:l,paddingX:"4",paddingY:"3"},e.createElement(F,{space:"2"},e.createElement(n,{alignItems:"center",display:"flex",gap:"3",justifyContent:"spaceBetween"},e.createElement(H,{color:"primary",size:"3",weight:"semiBold"},a),e.createElement(n,{flexShrink:"0"},e.createElement(i,{colour:g,label:o,look:"inverted"}))),e.createElement(n,{alignItems:"center",display:"flex",gap:"2"},e.createElement(n,{flexShrink:"0"},e.createElement(i,{...t,label:l})),e.createElement(H,{color:"secondary",size:"2"},r)))))))},k={args:{label:"XQR482",look:"outlined"},render:t=>e.createElement(n,{alignItems:"center",backgroundColor:"emphasisInactive",borderRadius:"md",display:"flex",flexWrap:"wrap",gap:"3",padding:"4"},h.map(a=>e.createElement(i,{key:a,...t,colour:a})))},f={args:{label:"P",look:"outlined"},render:t=>e.createElement(n,{alignItems:"center",display:"flex",gap:"3"},S.map(a=>e.createElement(i,{key:a,...t,size:a})))},q=t=>e.createElement(n,{display:"flex",flexDirection:"column",alignItems:"start",gap:"3"},e.createElement(i,{...t}),e.createElement(n,{display:"flex",width:"12"},e.createElement(i,{...t}))),V=async({args:t,canvasElement:a,step:r})=>{await document.fonts.ready;const[l,o]=U(a).getAllByText(t.label);await r("a long label stays on one line",async()=>{await s(o.getBoundingClientRect().height).toBe(l.getBoundingClientRect().height)}),await r("a narrow column truncates it rather than overflowing",async()=>{await s(o.getBoundingClientRect().width).toBe(o.parentElement.getBoundingClientRect().width),await s(o.scrollWidth).toBeGreaterThan(o.clientWidth),await s(getComputedStyle(o).textOverflow).toBe("ellipsis")})},u={tags:["test"],args:{label:"Hauptuntersuchung überfällig",look:"outlined"},render:t=>e.createElement(q,{...t}),play:V},B={...u,args:{label:"自動車検査証の有効期間の満了する日",look:"outlined"}},T={...u,args:{label:"اعتبار ثبت خودرو منقضی شده",look:"outlined"},decorators:[t=>e.createElement("div",{dir:"rtl"},e.createElement(t,null))]},G=({nextLookLabel:t,...a})=>{const[r,l]=D.useState(0);return e.createElement(n,{display:"flex",alignItems:"center",gap:"3"},e.createElement(i,{...a,look:N[r]}),e.createElement(Q,{size:"small",withDoubleClicks:!0,onClick:()=>l(o=>(o+1)%N.length)},t))},P=["x","y","height"],X=t=>{const{x:a,y:r,width:l,height:o}=t.getBoundingClientRect();return{x:a,y:r,width:l,height:o}},I={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{viewports:[1024]}},args:{label:"XQR482",nextLookLabel:"Next look"},render:t=>e.createElement(G,{...t}),play:async({args:t,canvasElement:a,step:r})=>{const l=U(a),o=l.getAllByText(t.label)[0],g=l.getAllByRole("button",{name:t.nextLookLabel})[0],p=()=>{const d=getComputedStyle(o);return{styles:[d.borderTopStyle,d.borderRightStyle,d.borderBottomStyle,d.borderLeftStyle],widths:[d.borderTopWidth,d.borderRightWidth,d.borderBottomWidth,d.borderLeftWidth].map(m=>Number.parseFloat(m))}},E={styles:["none","none","none","none"],widths:[0,0,0,0]},v=()=>getComputedStyle(o).backgroundColor,C=v();await r("the standard look shows the label with no border",async()=>{await s(o).toBeVisible(),await s(o).toHaveTextContent(t.label),await s(p()).toEqual(E)}),await r("the inverted look keeps the label with no border",async()=>{await M.click(g),await s(v()).not.toBe(C),await s(o).toHaveTextContent(t.label),await s(p()).toEqual(E)}),await r("the outlined look keeps the label inside a border",async()=>{await M.click(g);const{styles:d,widths:m}=p();await s(o).toHaveTextContent(t.label),await s(d).toEqual(["solid","solid","solid","solid"]),await s(m[0]).toBeGreaterThan(0),await s(new Set(m).size).toBe(1)})}},W={...I,render:t=>e.createElement(n,{display:"flex",flexDirection:"column",alignItems:"start",gap:"3"},S.map(a=>e.createElement(G,{key:a,...t,size:a}))),play:async({args:t,canvasElement:a,step:r})=>{await document.fonts.ready;const l=U(a),o=l.getAllByText(t.label),g=l.getAllByRole("button",{name:t.nextLookLabel});for(const[p,E]of S.entries())await r(`the ${E} badge keeps its place and height in every look`,async()=>{const v=X(o[p]);for(let C=0;C<N.length;C++){await M.click(g[p]);const d=X(o[p]);for(const m of P)await s(Math.abs(d[m]-v[m])).toBeLessThan(1)}})}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  decorators: [],
  args: {
    label: 'TITANIUM'
  }
}`,...A.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    size: 'large'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,...L.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    size: 'small'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,...O.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    look: 'inverted'
  }
}`,...z.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  decorators: StandardAllColours.decorators,
  args: {
    label: 'TITANIUM',
    look: 'inverted'
  },
  render: args => <>
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </>
}`,...R.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'XQR482',
    look: 'outlined'
  }
}`,...b.parameters?.docs?.source},description:{story:`The outlined look: a bordered badge on the default surface, with its label
in body ink. It is the quiet one of the three looks, for a label that
identifies a thing rather than reports on it, such as a registration plate.`,...b.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'TITANIUM',
    look: 'outlined'
  },
  render: args => <Box display="flex" flexDirection="column" gap="5">
            {sizes.map(size => <Box key={size} display="flex" alignItems="center" flexWrap="wrap" gap="2">
                    {colours.map(colour => <Badge key={colour} {...args} colour={colour} size={size} />)}
                </Box>)}
        </Box>
}`,...y.parameters?.docs?.source},description:{story:`Every colour at every size, one size to a row. \`colour\` sets the border
only: the label stays in body ink, which holds its contrast in every colour.
Neutral is the default and suits an identifier. A colour ties the badge to a
group drawn in that colour elsewhere; to report a status, use a filled look.`,...y.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'XQR482'
  },
  render: args => <Box display="flex" flexDirection="column" gap="4">
            {sizes.map(size => <Box key={size} alignItems="center" display="flex" flexWrap="wrap" gap="2">
                    {looks.map(look => <Badge key={look} {...args} look={look} size={size} />)}
                </Box>)}
        </Box>
}`,...x.parameters?.docs?.source},description:{story:`The same label in each look, at each size. An outlined badge is as tall as a
filled one, so the looks sit on one line. It is wider by its border: the
label keeps the full padding inside the line.`,...x.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:`Where it is met: a list of vehicles. The status sits in a filled badge at
the end of each name's row, and the plate is outlined on the row below,
beside the depot. The plate identifies and the status reports, so the two
looks do not compete. Neither badge gives up width: a long name or detail
wraps beside it, as in the last row.`,...w.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'XQR482',
    look: 'outlined'
  },
  render: args => <Box alignItems="center" backgroundColor="emphasisInactive" borderRadius="md" display="flex" flexWrap="wrap" gap="3" padding="4">
            {colours.map(colour => <Badge key={colour} {...args} colour={colour} />)}
        </Box>
}`,...k.parameters?.docs?.source},description:{story:`An outlined badge carries its own surface, so it reads the same on a tinted
panel as on a white one.`,...k.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'P',
    look: 'outlined'
  },
  render: args => <Box alignItems="center" display="flex" gap="3">
            {sizes.map(size => <Badge key={size} {...args} size={size} />)}
        </Box>
}`,...f.parameters?.docs?.source},description:{story:`The least a badge holds: one character, at every size. The badge is never
narrower than it is tall, so one character makes a square.`,...f.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  args: {
    label: 'Hauptuntersuchung überfällig',
    look: 'outlined'
  },
  render: args => <FreeAndNarrow {...args} />,
  play: staysOnOneLine
}`,...u.parameters?.docs?.source},description:{story:`A long German label, free and then held to a narrow column. It stays on one
line, and in the narrow column it ends in an ellipsis.`,...u.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...OutlinedLongCopyInGerman,
  args: {
    label: '自動車検査証の有効期間の満了する日',
    look: 'outlined'
  }
}`,...B.parameters?.docs?.source},description:{story:"A long Japanese label, free and then held to a narrow column.",...B.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...OutlinedLongCopyInGerman,
  args: {
    label: 'اعتبار ثبت خودرو منقضی شده',
    look: 'outlined'
  },
  decorators: [Story => <div dir="rtl">
                <Story />
            </div>]
}`,...T.parameters?.docs?.source},description:{story:`Persian, set right to left: the label starts from the right, and in the
narrow column the ellipsis falls at its left end.`,...T.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
        for (let look = 0; look < looks.length; look++) {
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
}`,...W.parameters?.docs?.source}}};const ie=["Standard","StandardAllColours","LargeAllColours","SmallAllColours","Inverted","InvertedAllColours","Outlined","OutlinedAllColours","OutlinedBesideTheOtherLooks","OutlinedInAVehicleList","OutlinedOnATintedSurface","OutlinedMinimalContent","OutlinedLongCopyInGerman","OutlinedLongCopyInJapanese","OutlinedRightToLeft","InteractionTest","ZeroLayoutShift"];export{I as InteractionTest,z as Inverted,R as InvertedAllColours,L as LargeAllColours,b as Outlined,y as OutlinedAllColours,x as OutlinedBesideTheOtherLooks,w as OutlinedInAVehicleList,u as OutlinedLongCopyInGerman,B as OutlinedLongCopyInJapanese,f as OutlinedMinimalContent,k as OutlinedOnATintedSurface,T as OutlinedRightToLeft,O as SmallAllColours,A as Standard,c as StandardAllColours,W as ZeroLayoutShift,ie as __namedExportsOrder,le as default};
