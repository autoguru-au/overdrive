import{e,q as J,B as m,S as d,r as me}from"./iframe-DfdXKZAF.js";import{B as pe}from"./Button-CRaUnQOg.js";import{C as ue,a as ge}from"./Column-JsF_DSMn.js";import{d as ee,T as q,a as R,b,c as h}from"./TableRowGroup-BKAx8AQK.js";import{V as Z}from"./VisuallyHidden-BuOwMA5i.js";import{T as r}from"./Text-5yjjoKAW.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-1_SSfLu2.js";import"./resolveResponsiveProps-DgdjiNNH.js";/* empty css                            */import"./ProgressSpinner-zWNcpNj5.js";import"./ProgressSpinner.css-Djq2xolo.js";import"./Button.css-B_Ja1lhY.js";/* empty css                              */import"./Column.css-DvBTLsrc.js";/* empty css                                            *//* empty css                                     */import"./flex-mCJTcNCf.js";import"./ArrowsDownUpIcon-qtf_JDBD.js";import"./IntentStripe-B-HmiU4X.js";/* empty css                                    */import"./CaretDownIcon-DuIBK_TQ.js";/* empty css                                      */const{expect:o,userEvent:he,within:f}=__STORYBOOK_MODULE_TEST__,ye=["p","label","span"],fe=({children:t})=>e.createElement("div",{style:{maxWidth:"350px",width:"100%"}},t),Je={title:"Primitives/Text",tags:[],component:r,decorators:[(t,{parameters:a})=>a.wide?t():e.createElement(fe,null,t())],args:{as:"p",size:"4",strong:!1,display:"inline",weight:"normal",color:void 0,noWrap:void 0,breakWord:void 0,transform:void 0}},V={args:{children:"Help people better care for their cars",id:"story-text",testId:"test-text"},play:async({args:t,canvasElement:a,step:n})=>{const s=f(a).getAllByRole("paragraph")[0];await n("<Text /> renders content and id attributes",async()=>{await o(s).toHaveTextContent(t.children),await o(s).toHaveAttribute("id",t.id),await o(s).toHaveAttribute("data-testid",t.testId)})}},Y="To avoid you coming to a halt in the middle of the road, because of a banging, crash of pistons and valves fighting with each other, let investigate what the timing belt is, what it does, and why it costs so much to replace or repair.",M={args:{children:Y,display:"block",size:void 0,weight:void 0,my:"2"},render:t=>e.createElement(e.Fragment,null,ye.map(a=>e.createElement(r,{...t,as:a,key:a})))},G={args:{children:Y},render:t=>e.createElement(e.Fragment,null,Object.keys(J.typography.size).map(a=>e.createElement(r,{key:a,...t,size:a})))},_={args:{children:Y},render:({children:t,...a})=>e.createElement(e.Fragment,null,Object.keys(J.typography.colour).map(n=>e.createElement("div",{key:n,style:{marginBottom:8}},e.createElement(r,{as:"p",size:"3",strong:!0},n),e.createElement(r,{...a,as:"p",colour:n},t))))},P={args:{as:"label",breakWord:!0,children:"Toavoidyoucomingtoahaltinthemiddleoftheroad,becauseofabanging,crashofpistonsandvalvesfightingwitheachother,letinvestigatewhatthetiming belt is, what it does, and why it costs so much to replace or repair."}},be=["sans","mono"],we="ABC-123 1FTFW1ET5DFC10312",O="1FTFW1ET5DFC10312",te="XQR482",ae=t=>t.split(",").map(a=>a.trim().replaceAll(/["']/g,"")).join(", "),g=t=>ae(getComputedStyle(t).fontFamily),X=(t,a)=>ae(getComputedStyle(t).getPropertyValue(a.replace(/^var\((.+)\)$/,"$1"))),D=t=>getComputedStyle(t).fontVariantNumeric,N=t=>t.getBoundingClientRect().height,xe=new Intl.NumberFormat("en-AU",{currency:"AUD",style:"currency"}),W=t=>xe.format(t).replace("-","−"),ne=[1111.11,8888.88,4070.19,9741.5].map(t=>W(t)),x={args:{children:we,display:"block"},render:t=>e.createElement(d,{space:"4"},be.map(a=>e.createElement(d,{key:a,space:"1"},e.createElement(r,{as:"span",color:"secondary",size:"2"},a),e.createElement(r,{...t,family:a}))))},Te=["2","3","4","5","6","7"],ke=["normal","bold"],T={args:{children:te,display:"block",family:"mono"},render:t=>e.createElement(d,{space:"3"},Te.map(a=>e.createElement(m,{key:a,display:"flex",gap:"4"},ke.map(n=>e.createElement(m,{key:n,flexShrink:"0",width:"12"},e.createElement(d,{space:"none"},e.createElement(r,{as:"span",color:"secondary",size:"2"},"size ",a,", ",n),e.createElement(r,{...t,size:a,weight:n})))))))},re=[{name:"Toyota HiAce LWB",registration:"XQR482",vin:"JTFHT02P500012345",spend:1284.6},{name:"Ford Ranger XLT",registration:"S482BKQ",vin:O,spend:389},{name:"Isuzu NPR 45-155",registration:"AG01",vin:"JALFRR90KM7000421",spend:4070.19},{name:"Mercedes-Benz Sprinter 419 CDI LWB High Roof",registration:"883ZTW",vin:"W1V9076352P190846",spend:11208.45},{name:"Hyundai iLoad",registration:"204LMN",vin:"KMFWBX7KLJU912345",spend:0},{name:"Mitsubishi Triton GLX",registration:"6ZP1TR",vin:void 0,spend:237.45},{name:"Volkswagen Crafter 35",registration:"911VWC",vin:"WV1ZZZSYZK9012345",spend:918.9},{name:"Toyota HiLux SR5",registration:"3HX77Q",vin:"MR0HA3CD500712345",spend:1111.11}],se={as:"span",color:"primary",family:"mono",registrationLabel:"Registration",vinLabel:"VIN"},k={args:{...se,size:"3"},parameters:{wide:!0},render:({registrationLabel:t,vinLabel:a,...n})=>e.createElement(m,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",maxWidth:"small"},e.createElement(d,{dividers:!0,space:"none"},re.slice(0,4).map(({name:i,registration:s,vin:l})=>e.createElement(m,{key:s,paddingX:"4",paddingY:"3"},e.createElement(d,{space:"none"},e.createElement(m,{alignItems:"baseline",display:"flex",gap:"3",justifyContent:"spaceBetween"},e.createElement(r,{color:"primary",size:"3",weight:"semiBold"},i),e.createElement(m,{flexShrink:"0"},e.createElement(r,{...n,weight:"bold"},e.createElement(Z,{as:"span"},t," "),s))),e.createElement(r,{...n},e.createElement(Z,{as:"span"},a," "),l))))))},E={args:{...se,size:"2",vehicleHeading:"Vehicle",registrationHeading:"Rego",spendHeading:"Spend",missingVinLabel:"No VIN"},parameters:{wide:!0},render:({missingVinLabel:t,registrationHeading:a,registrationLabel:n,spendHeading:i,vehicleHeading:s,vinLabel:l,...c})=>e.createElement(m,{maxWidth:"small"},e.createElement(ee,{columnTemplate:"1fr auto auto",padding:"2"},e.createElement(q,null,e.createElement(R,null,e.createElement(b,null,s),e.createElement(b,null,a),e.createElement(b,{align:"right"},i))),e.createElement(q,null,re.map(({name:u,registration:p,spend:w,vin:y})=>e.createElement(R,{key:p},e.createElement(h,null,e.createElement(d,{space:"none"},e.createElement(r,{color:"primary",display:"block",size:"2",weight:"semiBold"},u),y?e.createElement(r,{...c,display:"block"},e.createElement(Z,{as:"span"},l," "),y):e.createElement(r,{as:"span",color:"secondary",display:"block",size:"2"},t))),e.createElement(h,null,e.createElement(r,{...c,weight:"bold"},e.createElement(Z,{as:"span"},n," "),p)),e.createElement(h,{align:"right"},e.createElement(r,{as:"span",color:"primary",size:"2",tabularNums:!0},W(w))))))))},j=({breakWord:t,copy:a,identifiers:n,lang:i,...s})=>e.createElement(r,{as:"p",breakWord:t,display:"block",lang:i,size:"4"},a[0],e.createElement(r,{...s},n[0]),a[1],e.createElement(r,{...s},n[1]),a[2]),K={as:"span",dir:"ltr",family:"mono",wrap:"nowrap",size:void 0,weight:void 0,identifiers:[O,te]},v={args:{...K,copy:["Check that the VIN "," on the registration papers matches the one stamped on the vehicle, and that the plate "," is fitted front and back, before you hand over the keys."]},render:t=>e.createElement(j,{...t})},ie=async t=>{await o(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)},Q=async({canvasElement:t,step:a})=>{const n=f(t).getAllByRole("paragraph")[0];await a("wraps inside its container",async()=>{await ie(n)})},S={args:{...K,breakWord:!0,copy:["Prüfen Sie, ob die Fahrzeugidentifizierungsnummer "," in der Zulassungsbescheinigung mit der am Fahrzeug eingeschlagenen Nummer übereinstimmt und das Kennzeichen "," vorn und hinten angebracht ist, bevor Sie die Schlüssel übergeben."],lang:"de"},render:t=>e.createElement(j,{...t}),play:Q},B={args:{...K,copy:["鍵をお渡しする前に、車検証に記載された車台番号 "," が車体に打刻された番号と一致していること、およびナンバープレート "," が前後に取り付けられていることを確認してください。"],lang:"ja"},render:t=>e.createElement(j,{...t}),play:Q},C={args:{...K,copy:["بررسی کنید شماره شاسی "," در کارت خودرو با شماره حک‌شده روی بدنه یکی باشد و پلاک "," پیش از تحویل سوئیچ، جلو و عقب خودرو نصب شده باشد."],identifiers:[O,"482-917"],lang:"fa"},decorators:[t=>e.createElement("div",{dir:"rtl"},t())],render:t=>e.createElement(j,{...t}),play:async({args:t,canvasElement:a,step:n})=>{await Q({canvasElement:a,step:n}),await n("each identifier is isolated, left to right",async()=>{for(const i of t.identifiers){const s=f(a).getAllByText(i)[0];await o(getComputedStyle(s).direction).toBe("ltr"),await o(getComputedStyle(s).unicodeBidi).toBe("isolate")}})}},I={args:{as:"span",breakWord:!0,children:O,color:"primary",display:"block",family:"mono",label:"VIN",size:"3"},render:({label:t,...a})=>e.createElement(m,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",padding:"2",width:"12"},e.createElement(d,{space:"none"},e.createElement(r,{as:"span",color:"secondary",display:"block",size:"2"},t),e.createElement(r,{...a}))),play:async({args:t,canvasElement:a,step:n})=>{const i=f(a).getAllByText(String(t.children))[0];await n("runs onto a second line inside its column",async()=>{await document.fonts.ready,await ie(i),await o(N(i)).toBeGreaterThan(Number.parseFloat(getComputedStyle(i).lineHeight))}),await n("is not cut short",async()=>{await o(getComputedStyle(i).textOverflow).not.toBe("ellipsis")})}},Ee=[{label:"sans",family:"sans",tabularNums:!1},{label:"tabularNums",family:"sans",tabularNums:!0},{label:"mono",family:"mono",tabularNums:!1}],A={args:{align:"right",display:"block",figures:ne},render:({figures:t,...a})=>e.createElement(m,{display:"flex",flexWrap:"wrap",gap:"4"},Ee.map(({family:n,label:i,tabularNums:s})=>e.createElement(d,{key:i,space:"1"},e.createElement(r,{align:"right",as:"span",color:"secondary",display:"block",size:"2"},i),t.map(l=>e.createElement(r,{key:l,...a,family:n,tabularNums:s},l)))))},oe=[{item:"Logbook service",quantity:1,amount:389},{item:"Tyres, 205/65 R16",quantity:4,amount:1111.6},{item:"Brake pads, front",quantity:2,amount:237.45},{item:"Wiper blades",quantity:2,amount:18.9},{item:"Fleet discount",quantity:1,amount:-50}],ve=oe.reduce((t,{amount:a})=>t+a,0),le=({amountHeading:t,itemHeading:a,quantityHeading:n,totalLabel:i,...s})=>e.createElement(m,{maxWidth:"small"},e.createElement(ee,{columnTemplate:"1fr auto auto"},e.createElement(q,null,e.createElement(R,null,e.createElement(b,null,a),e.createElement(b,{align:"right"},n),e.createElement(b,{align:"right"},t))),e.createElement(q,null,oe.map(({amount:l,item:c,quantity:u})=>e.createElement(R,{key:c},e.createElement(h,null,c),e.createElement(h,{align:"right"},u),e.createElement(h,{align:"right"},e.createElement(r,{...s},W(l))))),e.createElement(R,null,e.createElement(h,null,e.createElement(r,{color:"primary",size:"3",weight:"bold"},i)),e.createElement(h,null),e.createElement(h,{align:"right"},e.createElement(r,{...s,weight:"bold"},W(ve))))))),ce={as:"span",color:"primary",size:"3",itemHeading:"Item",quantityHeading:"Qty",amountHeading:"Amount",totalLabel:"Total"},z={args:{...ce,tabularNums:!0},parameters:{wide:!0},render:t=>e.createElement(le,{...t})},F={args:{...ce,family:"mono"},parameters:{wide:!0},render:t=>e.createElement(le,{...t})},$=new Intl.NumberFormat("en-AU"),Se=[{label:"Vehicles on the road",value:$.format(1284)},{label:"Services due this month",value:$.format(71)},{label:"Spend this month",value:W(48190.5)}],H={args:{as:"span",color:"primary",display:"block",size:"7",tabularNums:!0,weight:"bold"},parameters:{wide:!0},render:t=>e.createElement(ue,{space:"3"},Se.map(({label:a,value:n})=>e.createElement(ge,{key:a,width:["full","1/3"]},e.createElement(m,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",height:"full",padding:"4",width:"full"},e.createElement(d,{space:"1"},e.createElement(r,{as:"span",color:"secondary",size:"3"},a),e.createElement(r,{...t},n))))))},U={tags:["test","!autodocs","skip-themes"],args:{children:O,display:"block"},render:({children:t,...a})=>e.createElement(d,{space:"2"},e.createElement(r,{...a},t),e.createElement(r,{...a,family:"mono"},t),e.createElement(r,{...a,tabularNums:!0},t),e.createElement(r,{...a,family:"mono"},e.createElement(r,{family:"sans"},t))),play:async({args:t,canvasElement:a,step:n})=>{const i=f(a),[s,l,c,u]=i.getAllByRole("paragraph"),p=f(u).getAllByText(t.children)[0],{fontFamily:w,fontFamilyMono:y}=J.typography;await document.fonts.ready,await n("unset props inherit the font and figures",async()=>{await o(g(s)).toBe(g(s.parentElement)),await o(D(s)).toBe("normal")}),await n("family mono sets the mono font token",async()=>{await o(g(l)).toBe(X(l,y)),await o(g(l)).not.toBe(g(s)),await o(D(l)).toBe("normal")}),await n("family sans returns to the sans font token",async()=>{await o(g(u)).toBe(X(u,y)),await o(g(p)).toBe(X(p,w))}),await n("tabularNums sets tabular figures only",async()=>{await o(D(c)).toBe("tabular-nums"),await o(g(c)).toBe(g(s))}),await n("a block keeps its line box in either family",async()=>{await o(N(l)).toBe(N(s)),await o(N(c)).toBe(N(s))})}},Be=({figures:t,nextLabel:a,...n})=>{const[i,s]=me.useState(0);return e.createElement(d,{space:"3"},e.createElement(r,{...n},t[i%t.length]),e.createElement(pe,{withDoubleClicks:!0,onClick:()=>s(l=>l+1)},a))},L={tags:["test","!autodocs","skip-themes"],args:{display:"inline-block",family:"mono",figures:ne,nextLabel:"Next figure"},render:t=>e.createElement(Be,{...t}),play:async({args:t,canvasElement:a,step:n})=>{const i=f(a),s=i.getAllByRole("paragraph")[0],l=i.getAllByRole("button",{name:t.nextLabel})[0],c=()=>{const{height:p,width:w,x:y,y:de}=s.getBoundingClientRect();return{height:p,width:w,x:y,y:de}};await document.fonts.ready;const u=c();await n("renders the first figure",async()=>{await o(s).toHaveTextContent(t.figures[0])});for(const p of t.figures.slice(1))await n(`keeps its box showing ${p}`,async()=>{await he.click(l),await o(s).toHaveTextContent(p),await o(c()).toEqual(u)})}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Help people better care for their cars',
    id: 'story-text',
    testId: 'test-text'
  },
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const para = canvas.getAllByRole('paragraph')[0];
    await step('<Text /> renders content and id attributes', async () => {
      await expect(para).toHaveTextContent(args.children as string);
      await expect(para).toHaveAttribute('id', args.id);
      await expect(para).toHaveAttribute('data-testid', args.testId);
    });
  }
}`,...V.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    children: longText,
    display: 'block',
    size: undefined,
    weight: undefined,
    my: '2'
  },
  render: args => <>
            {elements.map(as => <Text {...args} as={as} key={as} />)}
        </>
}`,...M.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    children: longText
  },
  render: args => <>
            {Object.keys(overdriveTokens.typography.size).map(size => <Text key={size} {...args} size={size as TextProps['size']} />)}
        </>
}`,...G.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    children: longText
  },
  render: ({
    children,
    ...args
  }) => <>
            {Object.keys(overdriveTokens.typography.colour).map(colour => <div key={colour} style={{
      marginBottom: 8
    }}>
                    <Text as="p" size="3" strong>
                        {colour}
                    </Text>
                    {/*@ts-expect-error wrong ref type */}
                    <Text {...args} as="p" colour={colour}>
                        {children}
                    </Text>
                </div>)}
        </>
}`,..._.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'label',
    breakWord: true,
    children: 'Toavoidyoucomingtoahaltinthemiddleoftheroad,becauseofabanging,crashofpistonsandvalvesfightingwitheachother,letinvestigatewhatthetiming belt is, what it does, and why it costs so much to replace or repair.'
  }
}`,...P.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: sampleIdentifiers,
    display: 'block'
  },
  render: args => <Stack space="4">
            {families.map(family => <Stack key={family} space="1">
                    <Text as="span" color="secondary" size="2">
                        {family}
                    </Text>
                    <Text {...args} family={family} />
                </Stack>)}
        </Stack>
}`,...x.parameters?.docs?.source},description:{story:"Both font families. `sans` is the theme's default family: set it to return\nto the default inside monospace content. Unset, the family is inherited.",...x.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    children: sampleRegistration,
    display: 'block',
    family: 'mono'
  },
  render: args => <Stack space="3">
            {monoSizes.map(size => <Box key={size} display="flex" gap="4">
                    {monoWeights.map(weight => <Box key={weight} flexShrink="0" width="12">
                            <Stack space="none">
                                <Text as="span" color="secondary" size="2">
                                    size {size}, {weight}
                                </Text>
                                <Text {...args} size={size} weight={weight} />
                            </Stack>
                        </Box>)}
                </Box>)}
        </Stack>
}`,...T.parameters?.docs?.source},description:{story:"The monospace family at the sizes an identifier is set in. It takes\n`size`, `weight` and `color` as the default family does. The theme's\nmonospace face has two weights only: `medium` draws as `normal`, and\n`semiBold` as `bold`.",...T.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...identifiersArgs,
    size: '3'
  },
  parameters: {
    wide: true
  },
  render: ({
    registrationLabel,
    vinLabel,
    ...args
  }) => <Box backgroundColor="default" borderColor="default" borderRadius="md" borderStyle="solid" borderWidth="1" maxWidth="small">
            <Stack dividers space="none">
                {FLEET.slice(0, 4).map(({
        name,
        registration,
        vin
      }) => <Box key={registration} paddingX="4" paddingY="3">
                        <Stack space="none">
                            <Box alignItems="baseline" display="flex" gap="3" justifyContent="spaceBetween">
                                <Text color="primary" size="3" weight="semiBold">
                                    {name}
                                </Text>
                                {/* Holds its width: a long name wraps beside it. */}
                                <Box flexShrink="0">
                                    <Text {...args} weight="bold">
                                        <VisuallyHidden as="span">
                                            {registrationLabel}{' '}
                                        </VisuallyHidden>
                                        {registration}
                                    </Text>
                                </Box>
                            </Box>
                            <Text {...args}>
                                <VisuallyHidden as="span">
                                    {vinLabel}{' '}
                                </VisuallyHidden>
                                {vin}
                            </Text>
                        </Stack>
                    </Box>)}
            </Stack>
        </Box>
}`,...k.parameters?.docs?.source},description:{story:`Where the monospace family earns its place: identifiers that are read
character by character and compared with one another. A registration and a
VIN keep the same width from row to row, so the eye can run down them. They
are set in the colour of the name, not as secondary copy: they are what the
row is read for. Each has a visually hidden label, so it is not read out as
a bare string.`,...k.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    ...identifiersArgs,
    size: '2',
    vehicleHeading: 'Vehicle',
    registrationHeading: 'Rego',
    spendHeading: 'Spend',
    missingVinLabel: 'No VIN'
  },
  parameters: {
    wide: true
  },
  render: ({
    missingVinLabel,
    registrationHeading,
    registrationLabel,
    spendHeading,
    vehicleHeading,
    vinLabel,
    ...args
  }) => <Box maxWidth="small">
            <Table columnTemplate="1fr auto auto" padding="2">
                <TableRowGroup>
                    <TableRow>
                        <TableHeadCell>{vehicleHeading}</TableHeadCell>
                        <TableHeadCell>{registrationHeading}</TableHeadCell>
                        <TableHeadCell align="right">
                            {spendHeading}
                        </TableHeadCell>
                    </TableRow>
                </TableRowGroup>
                <TableRowGroup>
                    {FLEET.map(({
          name,
          registration,
          spend,
          vin
        }) => <TableRow key={registration}>
                            <TableCell>
                                <Stack space="none">
                                    <Text color="primary" display="block" size="2" weight="semiBold">
                                        {name}
                                    </Text>
                                    {vin ? <Text {...args} display="block">
                                            <VisuallyHidden as="span">
                                                {vinLabel}{' '}
                                            </VisuallyHidden>
                                            {vin}
                                        </Text> : <Text as="span" color="secondary" display="block" size="2">
                                            {missingVinLabel}
                                        </Text>}
                                </Stack>
                            </TableCell>
                            <TableCell>
                                <Text {...args} weight="bold">
                                    <VisuallyHidden as="span">
                                        {registrationLabel}{' '}
                                    </VisuallyHidden>
                                    {registration}
                                </Text>
                            </TableCell>
                            <TableCell align="right">
                                <Text as="span" color="primary" size="2" tabularNums>
                                    {formatAud(spend)}
                                </Text>
                            </TableCell>
                        </TableRow>)}
                </TableRowGroup>
            </Table>
        </Box>
}`,...E.parameters?.docs?.source},description:{story:`The densest use: a fleet table at the smallest size a table is set in. The
registration and the VIN are in the monospace family, so each keeps its
width from row to row. The spend follows the rule for figures: the default
family with \`tabularNums\`, right-aligned. A vehicle with no VIN on record
says so in the default family.`,...E.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...sentenceArgs,
    copy: ['Check that the VIN ', ' on the registration papers matches the one stamped on the vehicle, and that the plate ', ' is fitted front and back, before you hand over the keys.']
  },
  render: args => <Sentence {...args} />
}`,...v.parameters?.docs?.source},description:{story:'An identifier set inline in a sentence. It takes the size and colour of\nthe copy around it. `wrap="nowrap"` keeps it on one line, and `dir="ltr"` keeps\nits characters in order whatever the direction of the sentence. The two\nfamilies have different metrics, so a line that holds both can stand a\nlittle taller than its neighbours.',...v.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...sentenceArgs,
    breakWord: true,
    copy: ['Prüfen Sie, ob die Fahrzeugidentifizierungsnummer ', ' in der Zulassungsbescheinigung mit der am Fahrzeug eingeschlagenen Nummer übereinstimmt und das Kennzeichen ', ' vorn und hinten angebracht ist, bevor Sie die Schlüssel übergeben.'],
    lang: 'de'
  },
  render: args => <Sentence {...args} />,
  play: wrapsInsideItsContainer
}`,...S.parameters?.docs?.source},description:{story:"Long German copy around the identifiers. The compound words wrap as words,\nand `breakWord` lets one wider than the column break rather than overflow.\nThe identifiers are not broken.",...S.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...sentenceArgs,
    copy: ['鍵をお渡しする前に、車検証に記載された車台番号 ', ' が車体に打刻された番号と一致していること、およびナンバープレート ', ' が前後に取り付けられていることを確認してください。'],
    lang: 'ja'
  },
  render: args => <Sentence {...args} />,
  play: wrapsInsideItsContainer
}`,...B.parameters?.docs?.source},description:{story:`Long Japanese copy around the identifiers. The copy is set in the default
family and only the identifiers in the monospace one.`,...B.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...sentenceArgs,
    copy: ['بررسی کنید شماره شاسی ', ' در کارت خودرو با شماره حک‌شده روی بدنه یکی باشد و پلاک ', ' پیش از تحویل سوئیچ، جلو و عقب خودرو نصب شده باشد.'],
    identifiers: [sampleVin, '482-917'],
    lang: 'fa'
  },
  decorators: [Story => <div dir="rtl">{Story()}</div>],
  render: args => <Sentence {...args} />,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    await wrapsInsideItsContainer({
      canvasElement,
      step
    });
    await step('each identifier is isolated, left to right', async () => {
      for (const identifier of args.identifiers) {
        const element = within(canvasElement).getAllByText(identifier)[0];
        await expect(getComputedStyle(element).direction).toBe('ltr');
        await expect(getComputedStyle(element).unicodeBidi).toBe('isolate');
      }
    });
  }
}`,...C.parameters?.docs?.source},description:{story:'Right-to-left copy with two identifiers inline. `dir="ltr"` on each\nisolates it from the sentence. Without it, the digits either side of the\nhyphen in the second one would swap places.',...C.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'span',
    breakWord: true,
    children: sampleVin,
    color: 'primary',
    display: 'block',
    family: 'mono',
    label: 'VIN',
    size: '3'
  },
  render: ({
    label,
    ...args
  }) => <Box backgroundColor="default" borderColor="default" borderRadius="md" borderStyle="solid" borderWidth="1" padding="2" width="12">
            <Stack space="none">
                <Text as="span" color="secondary" display="block" size="2">
                    {label}
                </Text>
                <Text {...args} />
            </Stack>
        </Box>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const identifier = within(canvasElement).getAllByText(String(args.children))[0];
    await step('runs onto a second line inside its column', async () => {
      await document.fonts.ready;
      await expectNoInlineOverflow(identifier);
      await expect(heightOf(identifier)).toBeGreaterThan(Number.parseFloat(getComputedStyle(identifier).lineHeight));
    });
    await step('is not cut short', async () => {
      await expect(getComputedStyle(identifier).textOverflow).not.toBe('ellipsis');
    });
  }
}`,...I.parameters?.docs?.source},description:{story:'An identifier is shown in full. It is never cut short with an ellipsis. In\na column that can be narrower than the identifier, set `breakWord` in place\nof `wrap="nowrap"`, and it runs onto a second line.',...I.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    align: 'right',
    display: 'block',
    figures: sampleFigures
  },
  render: ({
    figures,
    ...args
  }) => <Box display="flex" flexWrap="wrap" gap="4">
            {figureColumns.map(({
      family,
      label,
      tabularNums
    }) => <Stack key={label} space="1">
                    <Text align="right" as="span" color="secondary" display="block" size="2">
                        {label}
                    </Text>
                    {figures.map(figure => <Text key={figure} {...args} family={family} tabularNums={tabularNums}>
                            {figure}
                        </Text>)}
                </Stack>)}
        </Box>
}`,...A.parameters?.docs?.source},description:{story:'`tabularNums` asks the font for tabular figures, so every digit takes the\nsame width and figures line up in a column. It needs a font that has them\n(OpenType `tnum`). AvertaStandard, the font of the themes shipped today,\nhas none, so the first two columns are the same: the prop has no visible\neffect there yet.\n\nThe rule for figures: the default family with `tabularNums`, today and\nonce the font has tabular figures. `family="mono"` lines figures up in\nevery theme, and is kept for figures that are compared digit by digit.',...A.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...figuresTableArgs,
    tabularNums: true
  },
  parameters: {
    wide: true
  },
  render: args => <FiguresTable {...args} />
}`,...z.parameters?.docs?.source},description:{story:"The rule for figures, in a `Table`: amounts right-aligned in the default\nfamily with `tabularNums`. Once the theme's font has tabular figures, every\ndecimal point falls in one line. With the font of today's themes the digits\nkeep their own widths, so the points wander by a few pixels: compare the\nrow of ones with the rows around it.",...z.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ...figuresTableArgs,
    family: 'mono'
  },
  parameters: {
    wide: true
  },
  render: args => <FiguresTable {...args} />
}`,...F.parameters?.docs?.source},description:{story:`The exception to the rule for figures: amounts in the monospace family, for
figures that are compared digit by digit. They line up in every theme, at a
cost: the column is wider and the figures are lighter than the copy beside
them. Everywhere else, keep the default family with \`tabularNums\`.`,...F.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'span',
    color: 'primary',
    display: 'block',
    size: '7',
    tabularNums: true,
    weight: 'bold'
  },
  parameters: {
    wide: true
  },
  render: args => <Columns space="3">
            {SUMMARY_FIGURES.map(({
      label,
      value
    }) => <Column key={label} width={['full', '1/3']}>
                    <Box backgroundColor="default" borderColor="default" borderRadius="md" borderStyle="solid" borderWidth="1" height="full" padding="4" width="full">
                        <Stack space="1">
                            <Text as="span" color="secondary" size="3">
                                {label}
                            </Text>
                            <Text {...args}>{value}</Text>
                        </Stack>
                    </Box>
                </Column>)}
        </Columns>
}`,...H.parameters?.docs?.source},description:{story:"Figures at display size, set the way a summary tile sets them. The rule\nfor figures holds: the default family with `tabularNums`. At this size the\nmonospace face reads as typed text, not as a figure.",...H.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  args: {
    children: sampleVin,
    display: 'block'
  },
  render: ({
    children,
    ...args
  }) => <Stack space="2">
            <Text {...args}>{children}</Text>
            <Text {...args} family="mono">
                {children}
            </Text>
            <Text {...args} tabularNums>
                {children}
            </Text>
            <Text {...args} family="mono">
                <Text family="sans">{children}</Text>
            </Text>
        </Stack>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const [unset, mono, tabular, monoParent] = canvas.getAllByRole('paragraph');
    const nestedSans = within(monoParent).getAllByText(args.children as string)[0];
    const {
      fontFamily,
      fontFamilyMono
    } = overdriveTokens.typography;
    await document.fonts.ready;
    await step('unset props inherit the font and figures', async () => {
      await expect(fontOf(unset)).toBe(fontOf(unset.parentElement as HTMLElement));
      await expect(figuresOf(unset)).toBe('normal');
    });
    await step('family mono sets the mono font token', async () => {
      await expect(fontOf(mono)).toBe(tokenFontOf(mono, fontFamilyMono));
      await expect(fontOf(mono)).not.toBe(fontOf(unset));
      await expect(figuresOf(mono)).toBe('normal');
    });
    await step('family sans returns to the sans font token', async () => {
      await expect(fontOf(monoParent)).toBe(tokenFontOf(monoParent, fontFamilyMono));
      await expect(fontOf(nestedSans)).toBe(tokenFontOf(nestedSans, fontFamily));
    });
    await step('tabularNums sets tabular figures only', async () => {
      await expect(figuresOf(tabular)).toBe('tabular-nums');
      await expect(fontOf(tabular)).toBe(fontOf(unset));
    });
    await step('a block keeps its line box in either family', async () => {
      await expect(heightOf(mono)).toBe(heightOf(unset));
      await expect(heightOf(tabular)).toBe(heightOf(unset));
    });
  }
}`,...U.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  args: {
    display: 'inline-block',
    family: 'mono',
    figures: sampleFigures,
    nextLabel: 'Next figure'
  },
  render: args => <FigureStepper {...args} />,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const figure = canvas.getAllByRole('paragraph')[0];
    const next = canvas.getAllByRole('button', {
      name: args.nextLabel
    })[0];
    const box = () => {
      const {
        height,
        width,
        x,
        y
      } = figure.getBoundingClientRect();
      return {
        height,
        width,
        x,
        y
      };
    };
    await document.fonts.ready;
    const initialBox = box();
    await step('renders the first figure', async () => {
      await expect(figure).toHaveTextContent(args.figures[0]);
    });
    for (const nextFigure of args.figures.slice(1)) {
      await step(\`keeps its box showing \${nextFigure}\`, async () => {
        await userEvent.click(next);
        await expect(figure).toHaveTextContent(nextFigure);
        await expect(box()).toEqual(initialBox);
      });
    }
  }
}`,...L.parameters?.docs?.source},description:{story:`A monospace figure keeps its width as its digits change, so nothing beside
it moves. The figures here have the same number of characters. The play
function steps through them and asserts the box of the text is unchanged.`,...L.parameters?.docs?.description}}};const Ye=["Standard","AllTypes","AllSizes","AllColours","WithLongUnspacedText","FontFamilies","MonospaceSizesAndWeights","IdentifiersInAList","IdentifiersInATable","InlineInASentence","InlineLongCopyGerman","InlineLongCopyJapanese","InlineRightToLeft","IdentifierInANarrowColumn","TabularFigures","FiguresInATable","MonospaceFiguresInATable","FiguresInASummary","InteractionTest","ZeroLayoutShift"];export{_ as AllColours,G as AllSizes,M as AllTypes,H as FiguresInASummary,z as FiguresInATable,x as FontFamilies,I as IdentifierInANarrowColumn,k as IdentifiersInAList,E as IdentifiersInATable,v as InlineInASentence,S as InlineLongCopyGerman,B as InlineLongCopyJapanese,C as InlineRightToLeft,U as InteractionTest,F as MonospaceFiguresInATable,T as MonospaceSizesAndWeights,V as Standard,A as TabularFigures,P as WithLongUnspacedText,L as ZeroLayoutShift,Ye as __namedExportsOrder,Je as default};
