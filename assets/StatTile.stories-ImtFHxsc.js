import{r as ne,u as ye,e as t,c as be,B as m,q as oe,S as re}from"./iframe-CUFOCTfl.js";import{B as Ee}from"./Button-Hc_wV5o3.js";import{F as Ae}from"./FlexInline-BIbhdCPS.js";import{L as se}from"./LoadingBox-DB2wPakp.js";import{T as c}from"./Text-BI7wbXGG.js";import{V as le}from"./VisuallyHidden-CHZLZZkB.js";import{I as Te}from"./Icon-mZE1044T.js";/* empty css                                */import{I as xe}from"./ArrowRightIcon-C2mcuh_F.js";import{I as Le,a as ke}from"./ArrowUpIcon-BtHpi3D6.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              *//* empty css                            */import"./flex-CRfLlfDS.js";/* empty css                                  *//* empty css                                      */import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */var _e="dyshz80",Se="dyshz81",Oe="dyshz82",De="dyshz83",Ne="dyshz84",Be="dyshz85",Ie="dyshz86",Ce="dyshz87",Re="dyshz88",Ue="dyshz89",Ve="dyshz8a",ze="dyshz8b";const Fe={up:ke,down:Le,flat:xe},Pe={positive:"successText",negative:"alertText",neutral:"secondary"},q=e=>e!=null&&typeof e!="boolean"&&e!=="",i=({label:e,value:a,unit:n,delta:o,caption:s,as:r="div",className:h,testId:z})=>{const X=ne.useId(),F=o!==void 0&&q(o.text),P=q(s),{Component:fe,componentProps:ve}=ye({as:r,backgroundColor:"default",className:[_e,h],odComponent:"stat-tile",testId:z,...r==="div"?{role:"group","aria-labelledby":X}:{}});return t.createElement(fe,{...ve},t.createElement(c,{className:Se,color:"secondary",id:X,size:"3"},e),t.createElement(c,{className:[Oe,!F&&!P&&De],color:"primary",size:"7",weight:"bold"},a,q(n)?t.createElement(t.Fragment,null," ",t.createElement(c,{className:Ne,color:"secondary",size:"3",weight:"normal"},n)):null),F?t.createElement(c,{className:[Be,!P&&Ie],color:Pe[o.tone??"neutral"],size:"3",weight:"medium"},o.trend?t.createElement("span",{className:be(Re,o.trend==="flat"&&Ue)},t.createElement(Te,{icon:Fe[o.trend],size:"small"})):null,t.createElement("span",{className:Ce},o.text)):null,P?t.createElement(c,{className:[Ve,!F&&ze],color:"secondary",size:"2"},s):null)};i.displayName="StatTile";try{i.displayName="StatTile",i.__docgenInfo={description:`One figure with its name: a count, a total, an average. An optional unit,
a delta against an earlier figure and a caption sit around it.

Every word and every figure arrives through props, so the consumer formats
and translates them. The component holds no state and renders the same
markup on the server and the client.

The figure is the loudest thing in the tile, its name sits quietly above
it, and the delta and caption follow in smaller type. Only the lines that
are passed take up room. In a grid that holds only tiles, the lines of a
row of tiles share one set of rows, so the figures line up across the row
even when a label wraps, and so do the lines under them. Copy that wraps makes the tile
taller rather than be cut off. There is no loading prop: pass a placeholder
as \`value\` and the tile stays still when the figure arrives.

Each slot is rendered in a \`span\`, so pass text and inline content. Marked-up
text, such as a figure with its cents set smaller, stays one run of text.`,displayName:"StatTile",props:{label:{defaultValue:null,description:`Names the figure, in the consumer's own translated copy. It is the
accessible name of the tile.`,name:"label",required:!0,type:{name:"ReactNode"}},value:{defaultValue:null,description:`The figure, already formatted for the user's locale, for example with
\`Intl.NumberFormat\`. It asks the font for tabular figures, so digits
share one width wherever the font has them. The default theme's font,
Averta, has none, so for now its digits stay proportional and a figure
that changes in place can change width.

While the figure loads, pass a placeholder here, such as a \`LoadingBox\`
in an inline-block wrapper, with a text alternative of its own: the tile
has no other way to say that a figure is on its way. The line keeps its
height, so the tile stays where it is when the figure arrives, as long as
the placeholder does not make the line taller. A block placeholder may be
as tall as one line of the value. An inline one sits on the text
baseline, so keep it no taller than the digits, or align it to the top of
the line. Beside a \`unit\`, make the placeholder inline: a block pushes
the unit onto a line of its own.

Give the tile room for the longest figure it will show. A figure wider
than the tile breaks onto a second line rather than spill out of it.`,name:"value",required:!0,type:{name:"ReactNode"}},unit:{defaultValue:null,description:"A unit set after the value, a space apart, in smaller, quieter type.\nWhere the locale\nplaces the unit before the figure, or joins the two differently, format\nboth into `value` with `Intl.NumberFormat` and leave this out.",name:"unit",required:!1,type:{name:"ReactNode"}},delta:{defaultValue:null,description:"How the figure changed: a trend arrow and a line of text. Nothing is\ndrawn, arrow included, while `text` is `null`, `undefined`, a boolean\nor `''`. While the change loads, pass a placeholder as `text` and leave\n`trend` out: the line keeps its place with no arrow to mislead.",name:"delta",required:!1,type:{name:"StatTileDelta"}},caption:{defaultValue:null,description:`A line of supporting copy under the figure, such as the period it
covers. It is the quietest line of the tile.`,name:"caption",required:!1,type:{name:"ReactNode"}},as:{defaultValue:{value:"div"},description:'The element rendered. A `div` is a labelled group. Use `li` for a tile\nthat is one of a list of figures, inside a `ul` or an `ol`: it stays a\nplain list item, so the list keeps its semantics and its item count.\nGive that list `role="list"`: Safari stops announcing a list that has\nno markers, which Overdrive\'s reset removes, unless it has the role.',name:"as",required:!1,type:{name:"enum",value:[{value:'"div"'},{value:'"li"'}]}},className:{defaultValue:null,description:`Additional class names for the root. Sprinkles classes sit in a lower
cascade layer, so they cannot override what the component sets.`,name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:l,userEvent:M,within:u}=__STORYBOOK_MODULE_TEST__,qe=`
\`StatTile\` shows one figure with its name: a count, a total, an average. An
optional unit, a delta against an earlier figure and a caption sit around it.

**Every word and every figure is yours.** The component holds no copy and
formats nothing. Format \`value\` for the user's locale, for example with
\`Intl.NumberFormat\`, and pass translated copy for the rest. The value asks the
font for tabular figures, so its digits share a width wherever the font has
them.

**Direction and meaning are separate.** \`delta.trend\` points the arrow and
\`delta.tone\` picks the colour, because a falling cost is good news. The arrow
is decorative and hidden from assistive technology, so \`delta.text\` must say
which way the figure moved.

**The figure leads.** The value is the largest, heaviest line. Its name sits
quietly above it, the delta follows in colour, and the caption is the smallest
line of all.

**Only what you pass takes room.** A tile with a label and a value alone is a
compact one. Copy too long for its line wraps and the tile grows, rather than
be cut off.

**Tiles in a grid line up.** Put tiles straight into a CSS grid, with nothing
else in it, and each row of tiles shares its four lines. A label that wraps in
one tile lowers the figure in all of them, so the figures stay on one line,
and so do the lines under them where the tiles carry the same lines. Anywhere
else a tile keeps to itself.

**Give the figure room.** A tile half a phone wide fits a figure of about
eight characters, such as \`$186,420\`. Past that, use compact notation
(\`$1.28M\`) or one column. A figure wider than its tile breaks onto a second
line as a last resort.

**Loading moves nothing.** There is no loading prop. Pass a placeholder as
\`value\`, such as a \`LoadingBox\` in an inline-block wrapper, with a text
alternative of its own. Do the same for \`delta.text\` and leave
\`delta.trend\` out, so no arrow claims a direction before it is known. Each
line keeps its height, so the tile stays still when the figures arrive.

**Keep the delta short.** A few words, such as \`Down 4.2%\`, keep it one
line and second to the figure. A delta that wraps to three lines outweighs
the figure it describes.

**Long words.** A word too long for the tile breaks where it has to. For a
long compound, put soft hyphens (\`&shy;\`) at its joins and it breaks there,
with a hyphen.

**A group, or a list item.** By default the tile is a \`div\` exposed as a group
named by its label. For a set of figures, render the tiles as \`li\` inside a
\`ul\` so assistive technology announces how many there are, and give that
\`ul\` \`role="list"\`: Safari stops announcing a list that has no markers.

**Unit placement is a locale matter.** \`unit\` is set after the value, a space
apart. Where a
locale puts it first, or joins the two another way, format both into \`value\`
and leave \`unit\` out.
`,Ge="inline-radio",K='[data-od-component="stat-tile"]',$="en-AU",I=new Intl.NumberFormat($,{style:"currency",currency:"AUD",maximumFractionDigits:0}),Me=new Intl.NumberFormat($,{style:"currency",currency:"AUD"}),d=new Intl.NumberFormat($),C="Total spend",R=I.format(186420),W="Last 12 months",ie="Fleet figures",U="Jobs",V=d.format(412),de="Average cost per job",ce=Me.format(149.4),We={text:"Down 4.2% on last year",trend:"down",tone:"positive"},He={text:"Up 6.8% on last year",trend:"up",tone:"negative"},Je={text:"No change on last year",trend:"flat"},Y=({alignItems:e="stretch",children:a})=>t.createElement(m,{alignItems:e,display:"grid",gap:"3",gridAutoColumns:"1fr",gridAutoFlow:["row","row","column"]},a),ue={maxInlineSize:"20rem"},je={maxInlineSize:"16rem"},B=e=>t.createElement("div",{style:ue},t.createElement(e,null)),Z=e=>t.createElement("div",{style:je},t.createElement(e,null)),Ke={display:"grid",gap:oe.space[3],gridTemplateColumns:"repeat(auto-fit, minmax(8.5rem, 1fr))"},H="Loading",J=({label:e})=>t.createElement(t.Fragment,null,t.createElement(m,{"aria-hidden":!0,as:"span",display:"inline-block",width:"12"},t.createElement(se,{height:"5"})),t.createElement(le,{as:"span"},e)),j={text:t.createElement(m,{"aria-hidden":!0,as:"span",display:"inline-block",width:"11"},t.createElement(se,null))},Et={title:"Content/Stat Tile",component:i,tags:["new"],parameters:{a11y:{test:"error"},docs:{description:{component:qe}}},args:{label:C,value:R,delta:We,caption:W},argTypes:{as:{control:Ge,options:["div","li"]},delta:{control:"object"},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},g={decorators:[B]},w={decorators:[B],args:{delta:void 0,caption:void 0}},f={decorators:[B],args:{label:"Distance travelled",value:d.format(48210),unit:"km",delta:void 0}},v={render:e=>t.createElement(Y,null,t.createElement(i,{...e,caption:void 0,delta:void 0}),t.createElement(i,{...e,caption:void 0}),t.createElement(i,{...e,delta:void 0}),t.createElement(i,{...e}))},y={args:{delta:void 0,caption:"Year on year",tiles:[{label:"Vehicles available",value:d.format(1248),delta:{text:"Up 3.1%",trend:"up",tone:"positive"}},{label:"Breakdowns",value:d.format(47),delta:{text:"Up 6.8%",trend:"up",tone:"negative"}},{label:C,value:R,delta:{text:"Down 4.2%",trend:"down",tone:"positive"}},{label:"On-time services",value:d.format(412),delta:{text:"Down 2.4%",trend:"down",tone:"negative"}},{label:U,value:V,delta:{text:"Up 1.2%",trend:"up"}},{label:"Cost per job",value:ce,delta:{text:"No change",trend:"flat"}}]},render:({tiles:e,...a})=>t.createElement(Y,null,e.map(n=>t.createElement(i,{key:n.label,...a,...n})))},b={decorators:[B],args:{value:t.createElement(J,{label:H}),delta:j},argTypes:{value:{control:!1},delta:{control:!1}}},$e="Not available",ee="Could not load",te=e=>t.createElement(t.Fragment,null,t.createElement(c,{"aria-hidden":!0,color:"secondary",size:"7",weight:"normal"},"–"),t.createElement(le,{as:"span"},e)),E={args:{delta:void 0,tiles:[{label:"Breakdowns",value:d.format(0),delta:{text:"No change",trend:"flat"},caption:W},{label:"Budget remaining",value:I.format(-4210).replace("-","−"),delta:{text:"Down 12.5%",trend:"down",tone:"negative"},caption:W},{label:de,value:te($e),caption:"No jobs in this period"},{label:"On-time services",value:te(ee),caption:t.createElement(c,{color:"alertText",size:"2"},ee)}]},argTypes:{value:{control:!1}},render:({tiles:e,...a})=>t.createElement(Y,null,e.map(n=>t.createElement(i,{key:n.label,...a,...n})))},A={args:{caption:void 0,delta:void 0,tiles:[{label:"Vehicles",value:d.format(1248),delta:{text:"Up 3.1%",trend:"up",tone:"positive"}},{label:"On the road",value:d.format(1173),delta:{text:"Up 1.4%",trend:"up",tone:"positive"}},{label:"In the workshop",value:d.format(58),delta:{text:"Up 6.8%",trend:"up",tone:"negative"}},{label:"Overdue services",value:d.format(17),delta:{text:"Down 2.4%",trend:"down",tone:"positive"}},{label:U,value:V,delta:{text:"No change",trend:"flat"}},{label:"Spend",value:R,delta:{text:"Down 4.2%",trend:"down",tone:"positive"}}]},render:({tiles:e,...a})=>t.createElement("div",{style:Ke},e.map(n=>t.createElement(i,{key:n.label,...a,...n})))},Ye={display:"grid",gap:oe.space[3],gridTemplateColumns:"repeat(2, 8.5rem)"},T={args:{tiles:[{label:"Distance travelled",value:d.format(48210),unit:"km",delta:{text:"Up 3.1%",trend:"up"}},{label:"Fleet value",value:I.format(1284650),delta:{text:"Down 4.2%",trend:"down",tone:"negative"}},{label:"Fleet value",value:"$1.28M",delta:{text:"Down 4.2%",trend:"down",tone:"negative"}},{label:"Fleet value",value:"$1,285k",delta:{text:"Down 4.2%",trend:"down",tone:"negative"}}]},render:({tiles:e,...a})=>t.createElement("div",{style:Ye},e.map((n,o)=>t.createElement(i,{key:o,...a,...n})))},x={args:{as:"li",delta:void 0,listLabel:ie,tiles:[{label:C,value:R},{label:U,value:V},{label:de,value:ce}]},render:({tiles:e,listLabel:a,...n})=>t.createElement(m,{"aria-label":a,as:"ul",display:"grid",gap:"3",gridAutoColumns:"1fr",gridAutoFlow:["row","row","column"],role:"list"},e.map(o=>t.createElement(i,{key:o.label,...n,...o})))},Q=async e=>{const a=e.querySelector(K);await l(a).not.toBeNull();const{left:n,right:o}=a.getBoundingClientRect();for(const s of[a,...Array.from(a.querySelectorAll("*"))]){await l(s.scrollWidth).toBeLessThanOrEqual(s.clientWidth);const r=s.getBoundingClientRect();r.width===0&&r.height===0||(await l(r.left).toBeGreaterThanOrEqual(n-1),await l(r.right).toBeLessThanOrEqual(o+1))}},L={decorators:[Z],args:{label:"Kraftfahrzeug­haftpflicht­versicherungs­beitrag",value:new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}).format(1284650),delta:{text:"Rückgang um 4,2 % gegenüber dem Vorjahreszeitraum",trend:"down",tone:"positive"},caption:"Abrechnungszeitraum: die letzten zwölf Monate"},play:async({canvasElement:e,step:a})=>{await document.fonts.ready,await a("long words wrap inside the tile",async()=>{await Q(e)})}},k={decorators:[Z],args:{label:"車両1台あたりの平均整備費用",value:new Intl.NumberFormat("ja-JP",{style:"currency",currency:"JPY"}).format(128465e3).replace("￥","¥"),delta:{text:"前年同期と比べて4.2%減少しました",trend:"down",tone:"positive"},caption:"集計期間：直近12か月（消費税を除く）"},play:async({canvasElement:e,step:a})=>{await document.fonts.ready,await a("lines break inside the tile",async()=>{await Q(e)})}},_={decorators:[e=>t.createElement("div",{dir:"rtl",lang:"fa",style:ue},t.createElement(e,null))],args:{label:"مجموع هزینه‌ها",value:d.format(186420),unit:"تومان",delta:{text:"کاهش 4.2% نسبت به سال گذشته",trend:"down",tone:"positive"},caption:"12 ماه گذشته"}},he=".40",Ze="Down",pe="4.2%",Qe="on last year",me=t.createElement(t.Fragment,null,I.format(186420),t.createElement(c,{color:"secondary",size:"4",weight:"semiBold"},he)),ge={text:t.createElement(t.Fragment,null,Ze," ",t.createElement("strong",null,pe)," ",Qe),trend:"down",tone:"positive"},ae=e=>Number.parseFloat(getComputedStyle(e).lineHeight),S={tags:["test","!autodocs"],decorators:[Z],args:{label:"Kraftfahrzeughaftpflichtversicherungsbeitrag",value:"1284650000000000000000",unit:"Kilometerpauschalbeträge",delta:{text:"Vorjahresvergleichszeitraumsveränderung",trend:"down",tone:"negative"},caption:"Abrechnungszeitraumsübersichtszusammenfassung"},play:async({canvasElement:e,step:a})=>{await document.fonts.ready,await a("a token with no break point wraps inside the tile",async()=>{await Q(e)})}},O={tags:["test","!autodocs"],decorators:[B],args:{value:me,delta:ge},argTypes:{value:{control:!1},delta:{control:!1}},play:async({canvasElement:e,step:a})=>{await document.fonts.ready;const n=e.querySelector(K),o=n.children[1],s=n.children[2];await a("the marked-up part of the value stays in its line",async()=>{const r=u(n).getAllByText(he)[0];await l(getComputedStyle(r).display).toBe("inline"),await l(o.getBoundingClientRect().height).toBe(ae(o))}),await a("the marked-up part of the delta stays in its line",async()=>{const r=u(n).getAllByText(pe)[0];await l(getComputedStyle(r).display).toBe("inline"),await l(s.getBoundingClientRect().height).toBe(ae(s))})}},D={tags:["test","!autodocs"],args:{unit:"AUD",listLabel:ie,tiles:[{label:C},{label:U,value:V,unit:void 0}]},render:({tiles:e,listLabel:a,...n})=>t.createElement(re,{space:"5"},t.createElement(i,{...n}),t.createElement(m,{"aria-label":a,as:"ul",display:"grid",gap:"3",role:"list"},e.map(o=>t.createElement(i,{key:o.label,...n,...o,as:"li"})))),play:async({args:e,canvasElement:a,step:n})=>{const o=u(a),s=o.getAllByRole("group",{name:e.label})[0];await n("the tile is a group named by its label",async()=>{await l(s).toHaveAttribute("data-od-component","stat-tile"),await l(s.tagName).toBe("DIV")}),await n("label, value, delta and caption read in that order",async()=>{const r=Array.from(s.children,h=>h.textContent);await l(r).toEqual([e.label,`${e.value} ${e.unit}`,e.delta?.text,e.caption])}),await n("the trend arrow is hidden from assistive technology",async()=>{const r=s.querySelector("svg");await l(r).toHaveAttribute("aria-hidden","true")}),await n("the value asks for tabular figures",async()=>{const r=u(s).getAllByText(e.value)[0];await l(getComputedStyle(r).fontVariantNumeric).toContain("tabular-nums")}),await n("a list item tile stays a list item",async()=>{const r=o.getAllByRole("list",{name:e.listLabel})[0];await l(u(r).getAllByRole("listitem")).toHaveLength(e.tiles.length),await l(u(r).queryAllByRole("group")).toHaveLength(0)}),await n("no tile takes keyboard focus",async()=>{await M.tab(),await l(a.contains(document.activeElement)).toBe(!1)})}},p={bare:{control:"Loaded",props:{}},unit:{control:"With a unit",props:{unit:"AUD"}},negative:{control:"With bad news",props:{delta:He}},flat:{control:"With a flat delta",props:{delta:Je}},loading:{control:"Loading",props:{value:t.createElement(J,{label:H}),delta:j}},loadingUnit:{control:"Loading with a unit",props:{value:t.createElement(J,{label:H}),unit:"AUD",delta:j}},marked:{control:"With marked-up copy",props:{value:me,delta:ge}}},we=Object.keys(p),Xe=e=>{const[a,n]=ne.useState("bare");return t.createElement(re,{space:"4"},t.createElement(m,{maxWidth:"small"},t.createElement(i,{...e,...p[a].props})),t.createElement(Ae,{gap:"2"},we.map(o=>t.createElement(Ee,{key:o,onClick:()=>n(o),size:"small",withDoubleClicks:!0,variant:o===a?"primary":"secondary"},p[o].control))))},G=e=>{const{x:a,y:n,width:o,height:s}=e.getBoundingClientRect();return{x:a,y:n,width:o,height:s}},N={tags:["test","!autodocs","skip-themes"],parameters:{a11y:{config:{rules:[{id:"color-contrast",selector:":not(button, button *)"}]}},chromatic:{viewports:[1024]}},render:e=>t.createElement(Xe,{...e}),play:async({canvasElement:e,step:a})=>{await document.fonts.ready;const n=u(e),o=e.querySelector(K),s=()=>({tile:G(o),label:G(o.children[0]),value:G(o.children[1])}),r=s();for(const h of we.filter(z=>z!=="bare"))await a(`nothing moves: ${p[h].control}`,async()=>{await M.click(n.getAllByRole("button",{name:p[h].control})[0]),await document.fonts.ready,await l(o.isConnected).toBe(!0),await l(s()).toEqual(r)});await a("going back to the loaded tile moves nothing",async()=>{await M.click(n.getAllByRole("button",{name:p.bare.control})[0]),await l(s()).toEqual(r)})}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  decorators: [inColumn]
}`,...g.parameters?.docs?.source},description:{story:`The full set: label, value, delta and caption. Spend fell, which is good
news, so the arrow points down and the tone is positive.`,...g.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  decorators: [inColumn],
  args: {
    delta: undefined,
    caption: undefined
  }
}`,...w.parameters?.docs?.source},description:{story:"The least a tile holds: only `label` and `value` are required. The tile is\nas tall as those two lines, with nothing held open under the figure.",...w.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  decorators: [inColumn],
  args: {
    label: 'Distance travelled',
    value: wholeNumber.format(48_210),
    unit: 'km',
    delta: undefined
  }
}`,...f.parameters?.docs?.source},description:{story:"`unit` sits after the value on the same baseline, in smaller and quieter\ntype.",...f.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => <TileRow>
            <StatTile {...args} caption={undefined} delta={undefined} />
            <StatTile {...args} caption={undefined} />
            <StatTile {...args} delta={undefined} />
            <StatTile {...args} />
        </TileRow>
}`,...v.parameters?.docs?.source},description:{story:`Neither line, the delta alone, the caption alone, and both. Each tile holds
only its own lines, and a caption with no delta moves up to sit under the
figure. Side by side, the row stretches them to one height and the spare
room goes under the last line.`,...v.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    delta: undefined,
    caption: 'Year on year',
    tiles: [{
      label: 'Vehicles available',
      value: wholeNumber.format(1248),
      delta: {
        text: 'Up 3.1%',
        trend: 'up',
        tone: 'positive'
      }
    }, {
      label: 'Breakdowns',
      value: wholeNumber.format(47),
      delta: {
        text: 'Up 6.8%',
        trend: 'up',
        tone: 'negative'
      }
    }, {
      label: TOTAL_SPEND_LABEL,
      value: TOTAL_SPEND_VALUE,
      delta: {
        text: 'Down 4.2%',
        trend: 'down',
        tone: 'positive'
      }
    }, {
      label: 'On-time services',
      value: wholeNumber.format(412),
      delta: {
        text: 'Down 2.4%',
        trend: 'down',
        tone: 'negative'
      }
    }, {
      label: JOBS_LABEL,
      value: JOBS_VALUE,
      delta: {
        text: 'Up 1.2%',
        trend: 'up'
      }
    }, {
      label: 'Cost per job',
      value: AVERAGE_COST_VALUE,
      delta: {
        text: 'No change',
        trend: 'flat'
      }
    }]
  },
  render: ({
    tiles,
    ...args
  }) => <TileRow>
            {tiles.map(tile => <StatTile key={tile.label} {...args} {...tile} />)}
        </TileRow>
}`,...y.parameters?.docs?.source},description:{story:"`trend` points the arrow and `tone` picks the colour. They are separate\nbecause the direction does not say whether a change is welcome: spend that\nfalls is `down` and `positive`, breakdowns that rise are `up` and\n`negative`. `tone` defaults to `neutral`.",...y.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [inColumn],
  args: {
    value: <ValuePlaceholder label={LOADING_LABEL} />,
    delta: DELTA_PLACEHOLDER
  },
  argTypes: {
    value: {
      control: false
    },
    delta: {
      control: false
    }
  }
}`,...b.parameters?.docs?.source},description:{story:`While the figures load, placeholders hold the value line and the delta
line, and the delta draws no arrow. The label and caption are known up
front, so they show. The tile is the same size as the loaded one.`,...b.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    delta: undefined,
    tiles: [{
      label: 'Breakdowns',
      value: wholeNumber.format(0),
      delta: {
        text: 'No change',
        trend: 'flat'
      },
      caption: PERIOD_CAPTION
    }, {
      label: 'Budget remaining',
      value: wholeDollars.format(-4210).replace('-', '−'),
      delta: {
        text: 'Down 12.5%',
        trend: 'down',
        tone: 'negative'
      },
      caption: PERIOD_CAPTION
    }, {
      label: AVERAGE_COST_LABEL,
      value: missingValue(NOT_AVAILABLE),
      caption: 'No jobs in this period'
    }, {
      label: 'On-time services',
      value: missingValue(COULD_NOT_LOAD),
      caption: <Text color="alertText" size="2">
                        {COULD_NOT_LOAD}
                    </Text>
    }]
  },
  argTypes: {
    value: {
      control: false
    }
  },
  render: ({
    tiles,
    ...args
  }) => <TileRow>
            {tiles.map(tile => <StatTile key={tile.label} {...args} {...tile} />)}
        </TileRow>
}`,...E.parameters?.docs?.source},description:{story:`The values at the edges: a zero, a figure below zero, set with a true minus
sign, a figure there is no data for, and one that failed to load. The last
two show a dash, with a text alternative for it and the reason in the
caption. The failure says so in the alert colour, and in words.`,...E.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    caption: undefined,
    delta: undefined,
    tiles: [{
      label: 'Vehicles',
      value: wholeNumber.format(1248),
      delta: {
        text: 'Up 3.1%',
        trend: 'up',
        tone: 'positive'
      }
    }, {
      label: 'On the road',
      value: wholeNumber.format(1173),
      delta: {
        text: 'Up 1.4%',
        trend: 'up',
        tone: 'positive'
      }
    }, {
      label: 'In the workshop',
      value: wholeNumber.format(58),
      delta: {
        text: 'Up 6.8%',
        trend: 'up',
        tone: 'negative'
      }
    }, {
      label: 'Overdue services',
      value: wholeNumber.format(17),
      delta: {
        text: 'Down 2.4%',
        trend: 'down',
        tone: 'positive'
      }
    }, {
      label: JOBS_LABEL,
      value: JOBS_VALUE,
      delta: {
        text: 'No change',
        trend: 'flat'
      }
    }, {
      label: 'Spend',
      value: TOTAL_SPEND_VALUE,
      delta: {
        text: 'Down 4.2%',
        trend: 'down',
        tone: 'positive'
      }
    }]
  },
  render: ({
    tiles,
    ...args
  }) => <div style={DASHBOARD_GRID}>
            {tiles.map(tile => <StatTile key={tile.label} {...args} {...tile} />)}
        </div>
}`,...A.parameters?.docs?.source},description:{story:`The densest use: a dashboard grid, two columns on a phone. Short deltas and
no captions keep each tile to three lines. The tiles sit straight in the
grid, so each row shares its lines: where one label wraps, the figures
beside it still line up. The longest figure here, eight characters, is
about what a tile half a phone wide holds.`,...A.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    tiles: [{
      label: 'Distance travelled',
      value: wholeNumber.format(48_210),
      unit: 'km',
      delta: {
        text: 'Up 3.1%',
        trend: 'up'
      }
    }, {
      label: 'Fleet value',
      value: wholeDollars.format(1_284_650),
      delta: {
        text: 'Down 4.2%',
        trend: 'down',
        tone: 'negative'
      }
    }, {
      label: 'Fleet value',
      value: '$1.28M',
      delta: {
        text: 'Down 4.2%',
        trend: 'down',
        tone: 'negative'
      }
    }, {
      label: 'Fleet value',
      value: '$1,285k',
      delta: {
        text: 'Down 4.2%',
        trend: 'down',
        tone: 'negative'
      }
    }]
  },
  render: ({
    tiles,
    ...args
  }) => <div style={HALF_PHONE_GRID}>
            {tiles.map((tile, index) =>
    // eslint-disable-next-line react/no-array-index-key -- a fixed fixture whose labels repeat on purpose.
    <StatTile key={index} {...args} {...tile} />)}
        </div>
}`,...T.parameters?.docs?.source},description:{story:`Tiles half a phone wide, at their fullest. The first holds every line and
a unit. The second holds a figure too long for it: ten characters break
onto a second line, as a last resort, where about eight fit. The third and
fourth are the remedies: compact notation, in millions or in thousands.`,...T.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'li',
    delta: undefined,
    listLabel: FIGURES_LABEL,
    tiles: [{
      label: TOTAL_SPEND_LABEL,
      value: TOTAL_SPEND_VALUE
    }, {
      label: JOBS_LABEL,
      value: JOBS_VALUE
    }, {
      label: AVERAGE_COST_LABEL,
      value: AVERAGE_COST_VALUE
    }]
  },
  render: ({
    tiles,
    listLabel,
    ...args
  }) => <Box aria-label={listLabel} as="ul" display="grid" gap="3" gridAutoColumns="1fr" gridAutoFlow={['row', 'row', 'column']} role="list">
            {tiles.map(tile => <StatTile key={tile.label} {...args} {...tile} />)}
        </Box>
}`,...x.parameters?.docs?.source},description:{story:`A set of figures is a list. With \`as="li"\` each tile is a plain list item
inside the consumer's \`ul\`, so assistive technology announces the list and
how many figures it holds.

The list carries \`role="list"\`. Overdrive's reset removes the markers, and
Safari stops announcing a list without markers unless it has the role.`,...x.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  decorators: [inNarrowColumn],
  args: {
    // Soft hyphens at the joins of the compound: it breaks there, with a
    // hyphen, rather than wherever the line runs out.
    label: 'Kraftfahrzeug\\u00ADhaftpflicht\\u00ADversicherungs\\u00ADbeitrag',
    value: new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR'
    }).format(1_284_650),
    delta: {
      text: 'Rückgang um 4,2 % gegenüber dem Vorjahreszeitraum',
      trend: 'down',
      tone: 'positive'
    },
    caption: 'Abrechnungszeitraum: die letzten zwölf Monate'
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await document.fonts.ready;
    await step('long words wrap inside the tile', async () => {
      await expectNoInlineOverflow(canvasElement);
    });
  }
}`,...L.parameters?.docs?.source},description:{story:`German sets long compound words. The label here is one word, wider than
the tile, and it breaks inside the tile rather than spill out of it.`,...L.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  decorators: [inNarrowColumn],
  args: {
    label: '車両1台あたりの平均整備費用',
    // \`ja-JP\` formats yen with the full-width sign, which carries blank
    // space on its left: the half-width sign starts on the label's edge.
    value: new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: 'JPY'
    }).format(128_465_000).replace('￥', '¥'),
    delta: {
      text: '前年同期と比べて4.2%減少しました',
      trend: 'down',
      tone: 'positive'
    },
    caption: '集計期間：直近12か月（消費税を除く）'
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await document.fonts.ready;
    await step('lines break inside the tile', async () => {
      await expectNoInlineOverflow(canvasElement);
    });
  }
}`,...k.parameters?.docs?.source},description:{story:`Japanese has no spaces to break on. Lines still break between characters
and stay inside the tile.`,...k.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div dir="rtl" lang="fa" style={COLUMN}>
                <Story />
            </div>],
  args: {
    label: 'مجموع هزینه‌ها',
    value: wholeNumber.format(186_420),
    unit: 'تومان',
    delta: {
      text: 'کاهش 4.2% نسبت به سال گذشته',
      trend: 'down',
      tone: 'positive'
    },
    caption: '12 ماه گذشته'
  }
}`,..._.parameters?.docs?.source},description:{story:`In a right-to-left language the tile mirrors: every line starts on the
right, the arrow leads the delta from the right, and the unit follows the
figure on its left.`,..._.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs'],
  decorators: [inNarrowColumn],
  args: {
    label: 'Kraftfahrzeughaftpflichtversicherungsbeitrag',
    value: '1284650000000000000000',
    unit: 'Kilometerpauschalbeträge',
    delta: {
      text: 'Vorjahresvergleichszeitraumsveränderung',
      trend: 'down',
      tone: 'negative'
    },
    caption: 'Abrechnungszeitraumsübersichtszusammenfassung'
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await document.fonts.ready;
    await step('a token with no break point wraps inside the tile', async () => {
      await expectNoInlineOverflow(canvasElement);
    });
  }
}`,...S.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. Every line here is one token with
nowhere to break, wider than the column: a compound with no soft hyphens
and a figure with no separators. Only the tile's own wrapping keeps them
inside it.`,...S.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // A fixture for the play function rather than a usage example.
  tags: ['test', '!autodocs'],
  decorators: [inColumn],
  args: {
    value: MARKED_UP_VALUE,
    delta: MARKED_UP_DELTA
  },
  argTypes: {
    value: {
      control: false
    },
    delta: {
      control: false
    }
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await document.fonts.ready;
    const tile = canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR)!;
    const value = tile.children[1];
    const delta = tile.children[2];
    await step('the marked-up part of the value stays in its line', async () => {
      const cents = within(tile).getAllByText(MARKED_UP_CENTS)[0];
      await expect(getComputedStyle(cents).display).toBe('inline');
      await expect(value.getBoundingClientRect().height).toBe(oneLineOf(value));
    });
    await step('the marked-up part of the delta stays in its line', async () => {
      const figure = within(tile).getAllByText(MARKED_UP_FIGURE)[0];
      await expect(getComputedStyle(figure).display).toBe('inline');
      await expect(delta.getBoundingClientRect().height).toBe(oneLineOf(delta));
    });
  }
}`,...O.parameters?.docs?.source},description:{story:`The slots take marked-up text as well as plain strings. The pieces stay one
run of text: nothing is pulled apart, spaced out or wrapped on its own.`,...O.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs'],
  args: {
    unit: 'AUD',
    listLabel: FIGURES_LABEL,
    tiles: [{
      label: TOTAL_SPEND_LABEL
    }, {
      label: JOBS_LABEL,
      value: JOBS_VALUE,
      unit: undefined
    }]
  },
  render: ({
    tiles,
    listLabel,
    ...args
  }) => <Stack space="5">
            <StatTile {...args} />
            <Box aria-label={listLabel} as="ul" display="grid" gap="3" role="list">
                {tiles.map(tile => <StatTile key={tile.label} {...args} {...tile} as="li" />)}
            </Box>
        </Stack>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getAllByRole('group', {
      name: args.label as string
    })[0];
    await step('the tile is a group named by its label', async () => {
      await expect(group).toHaveAttribute('data-od-component', 'stat-tile');
      await expect(group.tagName).toBe('DIV');
    });
    await step('label, value, delta and caption read in that order', async () => {
      const lines = Array.from(group.children, line => line.textContent);
      await expect(lines).toEqual([args.label, \`\${args.value as string} \${args.unit as string}\`, args.delta?.text, args.caption]);
    });
    await step('the trend arrow is hidden from assistive technology', async () => {
      const arrow = group.querySelector('svg');
      await expect(arrow).toHaveAttribute('aria-hidden', 'true');
    });
    await step('the value asks for tabular figures', async () => {
      const value = within(group).getAllByText(args.value as string)[0];
      await expect(getComputedStyle(value).fontVariantNumeric).toContain('tabular-nums');
    });
    await step('a list item tile stays a list item', async () => {
      const list = canvas.getAllByRole('list', {
        name: args.listLabel
      })[0];
      await expect(within(list).getAllByRole('listitem')).toHaveLength(args.tiles.length);
      await expect(within(list).queryAllByRole('group')).toHaveLength(0);
    });
    await step('no tile takes keyboard focus', async () => {
      await userEvent.tab();

      // The canvas holds nothing but tiles and the list around them.
      await expect(canvasElement.contains(document.activeElement)).toBe(false);
    });
  }
}`,...D.parameters?.docs?.source},description:{story:`The component's contract, checked in a real browser: a group named by its
label, the lines in reading order, a decorative arrow, tabular figures, and
a list item that stays a list item. The tile is not interactive, so the
keyboard has nothing to stop on.

The tabular figures step checks what the component asks of the font. Whether
digits then share a width depends on the font having the feature.`,...D.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    // Colour contrast inside the controls belongs to \`Button\` and the
    // theme, not to this component. Every other rule still applies to
    // them, and every rule applies to the tile.
    a11y: {
      config: {
        rules: [{
          id: 'color-contrast',
          selector: ':not(button, button *)'
        }]
      }
    },
    chromatic: {
      viewports: [1024]
    }
  },
  render: args => <SwitchableTile {...args} />,
  play: async ({
    canvasElement,
    step
  }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const tile = canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR)!;
    const boxes = () => ({
      tile: boxOf(tile),
      label: boxOf(tile.children[0]),
      value: boxOf(tile.children[1])
    });
    const resting = boxes();
    for (const view of VIEW_ORDER.filter(name => name !== 'bare')) {
      await step(\`nothing moves: \${VIEWS[view].control}\`, async () => {
        await userEvent.click(canvas.getAllByRole('button', {
          name: VIEWS[view].control
        })[0]);
        // A weight used for the first time is asked for now.
        await document.fonts.ready;
        await expect(tile.isConnected).toBe(true);
        await expect(boxes()).toEqual(resting);
      });
    }
    await step('going back to the loaded tile moves nothing', async () => {
      await userEvent.click(canvas.getAllByRole('button', {
        name: VIEWS.bare.control
      })[0]);
      await expect(boxes()).toEqual(resting);
    });
  }
}`,...N.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. It records the box of the tile, of
its label and of its value line, then drives a tile that keeps all four
lines through its states: a unit, another delta, a flat delta, a loading
value with and without a unit, and marked-up copy. It asserts that none of
the three boxes ever changes.

It renders once rather than once per theme, because the geometry is read
off a single tile, and at the wide Chromatic viewport only: the claim holds
while each line of copy fits on one line, which a narrow viewport does not
promise.`,...N.parameters?.docs?.description}}};const At=["Standard","LabelAndValue","WithUnit","OptionalLines","TrendAndTone","Loading","EdgeValues","InADashboard","NarrowTiles","AsListItems","LongCopyInGerman","LongCopyInJapanese","RightToLeft","UnbrokenCopy","MarkedUpCopy","InteractionTest","ZeroLayoutShift"];export{x as AsListItems,E as EdgeValues,A as InADashboard,D as InteractionTest,w as LabelAndValue,b as Loading,L as LongCopyInGerman,k as LongCopyInJapanese,O as MarkedUpCopy,T as NarrowTiles,v as OptionalLines,_ as RightToLeft,g as Standard,y as TrendAndTone,S as UnbrokenCopy,f as WithUnit,N as ZeroLayoutShift,At as __namedExportsOrder,Et as default};
