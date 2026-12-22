import{r as ee,u as me,e as a,c as ie,a1 as re,B,S as f,H as X}from"./iframe-CsIbpVR9.js";import{B as ye}from"./Button-CQzc1tnn.js";import{F as fe}from"./FlexInline-CCmkKRLX.js";import{L as ue}from"./LoadingBox-Bp4Hubm0.js";import{T as j}from"./Text-BXY7t-Il.js";import{T as xe}from"./TextLink-B5K7uEqY.js";import{r as Ee,t as Se,d as Be,i as Te}from"./DescriptionList.css-JznOnB89.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-BEhcLX5f.js";import"./resolveResponsiveProps-CP_q2s1w.js";/* empty css                            */import"./ProgressSpinner-CXJIb-nJ.js";import"./ProgressSpinner.css-4v1G0w3L.js";import"./Button.css-DubgH8LO.js";/* empty css                              *//* empty css                            */import"./flex-DsTdfUO9.js";import"./VisuallyHidden-BLA_Y-GA.js";/* empty css                                      *//* empty css                                  */import"./TextLink.css-DF-oArhL.js";const he=ee.createContext("standard"),h=({layout:e="stacked",columns:t=1,size:n="standard",children:i,className:r,testId:l})=>{const{Component:o,componentProps:c}=me({as:"dl",className:[Ee({layout:e,columns:t,size:n}),r],odComponent:"description-list",testId:l});return a.createElement(he.Provider,{value:n},a.createElement(o,{...c},i))};h.displayName="DescriptionList";try{h.displayName="DescriptionList",h.__docgenInfo={description:"A list of terms and their values — the details of a vehicle, a booking, an\naccount — as a native description list.\n\nIt renders a `dl`, and each `DescriptionListItem` renders a `div` holding\none `dt` and one `dd`, so assistive technology announces every value with\nits term. It is not interactive and holds no state.\n\nAll copy arrives through `DescriptionListItem`: pass terms already\ntranslated, and values already formatted with `Intl`.",displayName:"DescriptionList",props:{layout:{defaultValue:{value:"stacked"},description:`\`stacked\` puts each value beneath its term. \`inline\` puts the value
beside its term, on the same baseline, in a term column of fixed
width. The column holds an everyday term of two or three words on one
line, and a longer or translated term wraps inside it, so every value
starts at the same place whatever the terms say. Where an item is too
narrow to give the value room for a date or an identifier on one line,
as on a narrow phone, the value drops beneath its term instead.`,name:"layout",required:!1,type:{name:"enum",value:[{value:'"inline"'},{value:'"stacked"'}]}},columns:{defaultValue:{value:"1"},description:`The most columns of items, filled row by row in source order. The list
drops to fewer columns on its own when its container is too narrow to
keep each one readable — it follows the container, not the viewport.
It needs a width to follow: where the parent shrinks the list to its
content, as a flex row does, the count follows the copy instead, so let
the list grow.`,name:"columns",required:!1,type:{name:"enum",value:[{value:"1"},{value:"2"},{value:"3"}]}},size:{defaultValue:{value:"standard"},description:"The type scale and spacing, from the theme's text sizes: terms at size\n`3` and values at `4`, or `2` and `3` when `small`. `small` is for\ndense panels and side sheets, and narrows the `inline` term column to\nsuit its smaller type.",name:"size",required:!1,type:{name:"enum",value:[{value:'"standard"'},{value:'"small"'}]}},children:{defaultValue:null,description:"The pairs, as `DescriptionListItem` elements. Anything else is not\nvalid content for a `dl`.",name:"children",required:!0,type:{name:"ReactNode"}},className:{defaultValue:null,description:"Additional class names for the `dl`, such as a margin utility.\nOverriding the list's own layout is not supported.",name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const oe={standard:{term:"3",value:"4"},small:{term:"2",value:"3"}},A=({term:e,children:t,testId:n})=>{const i=ee.useContext(he),{Component:r,componentProps:l}=me({as:"div",className:Te,odComponent:"description-list-item",testId:n});return a.createElement(r,{...l},a.createElement("dt",{className:ie(Se,re({color:"secondary",size:oe[i].term}))},e),a.createElement("dd",{className:ie(Be,re({color:"primary",size:oe[i].value}))},t))};A.displayName="DescriptionListItem";try{A.displayName="DescriptionListItem",A.__docgenInfo={description:"One term and its value, for use inside `DescriptionList`.\n\nIt renders the `div` that HTML allows around a `dt` and `dd` pair, and\ntakes its layout and size from the list around it — there is nothing to\nrepeat on each item. Terms are secondary and values primary text, set\nwith the same `typography()` utility as `Text`. Outside a\n`DescriptionList` it is not laid out as a term and value pair.",displayName:"DescriptionListItem",props:{term:{defaultValue:null,description:`What the value is — its label. Pass it already translated. A term
longer than its cell wraps inside the cell.`,name:"term",required:!0,type:{name:"ReactNode"}},children:{defaultValue:null,description:`The value. Pass numbers, dates and currency already formatted with
\`Intl\`. Any content works — text, a link, several lines. One line at
the list's size is always reserved, so a one-line value that loads late
does not change the height of the list.`,name:"children",required:!0,type:{name:"ReactNode"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:s}=__STORYBOOK_MODULE_TEST__,ke="\n`DescriptionList` shows the details of one thing — a vehicle, a booking, an\naccount — as terms and their values. It renders a native `dl`, and each\n`DescriptionListItem` a `div` holding one `dt` and one `dd`, so assistive\ntechnology announces every value with its term.\n\n- **`layout`** — `stacked` puts the value beneath its term; `inline` puts it\n  beside, on the same baseline, in a term column of fixed width. The column\n  holds a term of two or three words on one line. An item too narrow for both\n  puts the value beneath. Where most terms are longer than the column, as in\n  some languages, use `stacked`.\n- **`columns`** — the most columns of items. The list drops to fewer when its\n  container is too narrow, following the container rather than the viewport.\n  It needs a width to follow: in a flex row, let the list grow. Give the list\n  a container no wider than a card or a reading column, so the columns stay\n  close and a long value does not run the width of the page.\n- **`size`** — `small` for dense panels and side sheets. It narrows the term\n  column with the type.\n\n**Copy.** The component holds no text. Pass terms already translated and\nvalues already formatted with `Intl` — the stories below format their numbers\nand dates that way.\n\n**Nothing moves.** In the `inline` layout a long or translated term wraps\ninside its own column instead of pushing the values along. Every value\nreserves one line at the list's size, so a one-line value that loads late\nmoves nothing around it. While a value loads, give it a `LoadingBox` with\n`textLine`, in a box about as wide as a value, and give one of them a\n`statusLabel` so the loading state is announced. Give a value with nothing\nto show a translated placeholder, such as \"Not recorded\", in secondary text,\nso it does not read as data.\n\n**Rich values.** A plain string takes the list's type size and colour. A\n`Text` or `TextLink` inside a value sets its own, so give it the size that\nmatches the list.\n\nReach for a table instead when several things share the same set of terms.\n",v=e=>e.map(({term:t,value:n})=>a.createElement(A,{key:t,term:t},n)),T=new Date(Date.UTC(2027,1,14)),te=new Date(Date.UTC(2027,11,31)),be=new Date(Date.UTC(2026,7,14)),k=48210,u=(e,t)=>new Intl.DateTimeFormat(e,{dateStyle:"long",timeZone:"UTC"}).format(t),x=(e,t)=>new Intl.NumberFormat(e,{style:"unit",unit:"kilometer"}).format(t),g="en-AU",E="de-DE",$="ja-JP",pe=[{term:"Registration",value:"1ABC 234"},{term:"Make and model",value:"Toyota HiLux SR5"},{term:"Odometer",value:x(g,k)},{term:"Next service due",value:u(g,T)},{term:"Fuel type",value:"Diesel"},{term:"Assigned driver",value:"Priya Natarajan"}],we=[{term:"Fahrzeug­identifikations­nummer",value:"WVWZZZ1JZXW000001"},{term:"Kraftfahrzeughaftpflichtversicherung",value:u(E,te)},{term:"Kilometerstand bei der letzten Inspektion",value:x(E,k)},{term:"Nächste Hauptuntersuchung",value:u(E,T)},{term:"Zugewiesene Fahrerin",value:"Annegret Schwarzenberger-Hohenstein"}],Ce=[{term:"自動車登録番号",value:"品川 300 あ 12-34"},{term:"自動車損害賠償責任保険の有効期限",value:u($,te)},{term:"前回の定期点検時の走行距離",value:x($,k)},{term:"次回の定期点検予定日",value:u($,T)},{term:"担当ドライバー",value:"佐藤 花子(東京営業所 車両管理グループ)"}],Q="inline-radio",Le=e=>a.createElement(B,{maxWidth:"small"},e()),ge=e=>a.createElement(B,{maxWidth:"medium"},e()),ae=["test","!autodocs","skip-themes"],nt={title:"Content/Description List",component:h,subcomponents:{DescriptionListItem:A},tags:["new"],parameters:{docs:{description:{component:ke}}},args:{layout:"stacked",columns:1,size:"standard",children:v(pe)},argTypes:{layout:{control:Q,options:["stacked","inline"]},columns:{control:Q,options:[1,2,3]},size:{control:Q,options:["standard","small"]},children:{control:!1},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},R={},D={args:{layout:"inline"}},z={args:{columns:2},decorators:[Le]},N={args:{columns:3},decorators:[ge]},_={args:{layout:"inline",columns:2},decorators:[ge]},W={args:{size:"small"}},H={args:{layout:"inline",size:"small"}},C={args:{layout:"inline",children:v([{term:"Registration",value:"1ABC 234"},{term:"Status",value:a.createElement(j,{color:"primary",size:"4",weight:"semiBold"},"Active")},{term:"Assigned driver",value:a.createElement(xe,{href:"#driver",size:"4",variant:"primary",weight:"normal"},"Priya Natarajan")},{term:"Garaged at",value:a.createElement(f,{space:"none"},a.createElement(j,{color:"primary",size:"4"},"12 Depot Road"),a.createElement(j,{color:"primary",size:"4"},"Eagle Farm QLD 4009"))},{term:"Fleet number",value:a.createElement(j,{color:"secondary",size:"4"},"Not recorded")}])}},G={args:{layout:"inline",children:v(pe.map(({term:e},t)=>({term:e,value:a.createElement(B,{width:"12"},a.createElement(ue,{textLine:!0,statusLabel:t===0?"Loading vehicle details":void 0}))})))},decorators:[e=>a.createElement(B,{maxWidth:"small"},a.createElement(e,null))],play:async({canvasElement:e,step:t})=>{await Z(e),await t("a loading value is one line tall",async()=>{for(const n of p(ne(e)))await s(Math.round(n.getBoundingClientRect().height)).toBe(Math.round(Number.parseFloat(getComputedStyle(n).lineHeight)))})}},O={args:{children:v([{term:"Registration",value:"1ABC 234"}])}},V={args:{columns:2},render:e=>a.createElement(B,{maxWidth:"small",padding:"5",borderColor:"default",borderWidth:"1",borderRadius:"md",backgroundColor:"default"},a.createElement(f,{space:"5"},a.createElement(X,{as:"h3",size:"5"},"Vehicle details"),a.createElement(h,{...e})))},Ae=[{term:"Registration",value:"1ABC 234"},{term:"VIN",value:"MR0HA3CD500123456"},{term:"Make and model",value:"Toyota HiLux SR5"},{term:"Year",value:"2024"},{term:"Body type",value:"Dual cab utility"},{term:"Fuel type",value:"Diesel"}],Ie=[{term:"Odometer",value:x(g,k)},{term:"Last serviced",value:u(g,be)},{term:"Next service due",value:u(g,T)},{term:"Service interval",value:x(g,1e4)},{term:"Insured until",value:u(g,te)},{term:"Preferred workshop",value:a.createElement(j,{color:"secondary",size:"3"},"Not recorded")}],q={args:{size:"small",columns:3},render:e=>a.createElement(B,{maxWidth:"small"},a.createElement(f,{space:"6"},a.createElement(f,{space:"2"},a.createElement(X,{as:"h3",size:"4"},"Vehicle"),a.createElement(h,{...e},v(Ae))),a.createElement(f,{space:"2"},a.createElement(X,{as:"h3",size:"4"},"Servicing and cover"),a.createElement(h,{...e},v(Ie)))))},ne=e=>{const t=e.querySelector("dl");if(!t)throw new Error("no description list in the canvas");return t},L=e=>Array.from(e.querySelectorAll("dt")),p=e=>Array.from(e.querySelectorAll("dd")),Z=e=>e.ownerDocument.fonts.ready,S=e=>e.map(t=>Math.round(t.getBoundingClientRect().left)),se=async e=>{const t=L(e),n=p(e);for(const[i,r]of t.entries()){await s(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth),await s(n[i].scrollWidth).toBeLessThanOrEqual(n[i].clientWidth);const l=r.getBoundingClientRect(),o=n[i].getBoundingClientRect(),c=Math.round(o.left)>=Math.round(l.right),d=Math.round(o.top)>=Math.round(l.bottom);await s(c||d).toBe(!0)}await s(new Set(S(n)).size).toBe(1),await s(e.scrollWidth).toBeLessThanOrEqual(e.clientWidth)},M={args:{layout:"inline",children:v(we)},decorators:[e=>a.createElement("div",{lang:"de"},a.createElement(e,null))],play:async({canvasElement:e,step:t})=>{await Z(e),await t("long terms wrap in their own column",async()=>{await se(ne(e))})}},F={args:{layout:"inline",children:v(Ce)},decorators:[e=>a.createElement("div",{lang:"ja"},a.createElement(e,null))],play:async({canvasElement:e,step:t})=>{await Z(e),await t("long terms wrap in their own column",async()=>{await se(ne(e))})}},Re=e=>new Set(S(Array.from(e.children))).size,ve=(e,t)=>{let n=e.parentElement;for(;!n.contains(t);)n=n.parentElement;return n},P={tags:ae,args:{columns:3,children:v(we)},parameters:{chromatic:{viewports:[1024]}},render:e=>a.createElement("div",{lang:"de"},a.createElement(f,{space:"6"},a.createElement(h,{...e,layout:"stacked"}),a.createElement(h,{...e,layout:"inline"}))),play:async({canvasElement:e,step:t})=>{await Z(e);const[n,i]=Array.from(e.querySelectorAll("dl")),r=ve(n,i),l=r.style.inlineSize,o=async(m,b,I)=>{r.style.inlineSize=`${b}px`,await s(Re(m)).toBe(I),await s(m.scrollWidth).toBeLessThanOrEqual(m.clientWidth)},c=()=>Math.round(L(i)[0].getBoundingClientRect().width),d=()=>Math.round(p(i)[0].getBoundingClientRect().right)===Math.round(i.children[0].getBoundingClientRect().right),w=()=>Math.round(p(i)[0].getBoundingClientRect().left)>=Math.round(L(i)[0].getBoundingClientRect().right);try{await t("three columns while each keeps its width",async()=>{await o(n,1e3,3),await o(n,1001,3),await o(n,777,3),await o(n,624,3)}),await t("two, then one, as the container narrows",async()=>{await o(n,623,2),await o(n,408,2),await o(n,407,1),await o(n,160,1)}),await t("one column in a container narrower than a term",async()=>{await o(n,80,1),await o(i,80,1)}),await t("the inline term column is the same width throughout",async()=>{await o(i,1056,3);const m=c();for(const[b,I]of[[1055,2],[696,2],[695,1],[336,1]])await o(i,b,I),await s(c()).toBe(m),await s(w()).toBe(!0),await s(d()).toBe(!0)}),await t("an inline value drops beneath its term in a narrow item",async()=>{await o(i,335,1),await s(w()).toBe(!1),await s(d()).toBe(!0),await s(S(p(i))).toEqual(S(L(i)))}),await t("a list as wide as its content has room for both",async()=>{r.style.inlineSize="max-content",await s(w()).toBe(!0)})}finally{r.style.inlineSize=l}}},Y={loading:"Loading",loaded:"Loaded",translated:"Translated",longTerms:"Long terms"},De=Object.keys(Y),ze=new Set(["translated","longTerms"]),le=[{term:"Registration",value:"1ABC 234"},{term:"Odometer",value:x(g,k)},{term:"Service due",value:u(g,T)},{term:"Fuel type",value:"Diesel"}],Ne={loading:le.map(({term:e})=>({term:e,value:a.createElement(B,{width:"12"},a.createElement(ue,{textLine:!0}))})),loaded:le,translated:[{term:"Kennzeichen",value:"B AG 1234"},{term:"Laufleistung",value:x(E,k)},{term:"Inspektion",value:u(E,T)},{term:"Kraftstoff",value:"Diesel"}],longTerms:[{term:"Amtliches Fahrzeugkennzeichen",value:"B AG 1234, zugelassen in Berlin-Mitte, Stellplatz 4 im Betriebshof Nord, Halle 2, Reihe C, neben der Waschanlage"},{term:"Kilometerstand bei der letzten Inspektion",value:x(E,k)},{term:"Nächste Hauptuntersuchung",value:u(E,T)},{term:"Kraftstoffart",value:"Diesel"}]},ce=e=>Ne[e].map(({term:t,value:n},i)=>a.createElement(A,{key:i,term:t},n)),_e=640,y=e=>{const{x:t,y:n,width:i,height:r}=e.getBoundingClientRect();return{x:t,y:n,width:i,height:r}},de=e=>{const t=p(e);return L(e).map((n,i)=>Math.round(t[i].getBoundingClientRect().top-n.getBoundingClientRect().bottom))},U={tags:ae,parameters:{chromatic:{viewports:[1024]}},render:e=>{const[t,n]=ee.useState("loading");return a.createElement(f,{space:"6"},a.createElement(fe,{gap:"2"},De.map(i=>a.createElement(ye,{key:i,size:"small",onClick:()=>n(i)},Y[i]))),a.createElement("div",{lang:ze.has(t)?"de":void 0},a.createElement(f,{space:"6"},a.createElement(h,{...e,layout:"inline"},ce(t)),a.createElement(h,{...e,columns:2,layout:"stacked"},ce(t)))))},play:async({canvas:e,canvasElement:t,step:n,userEvent:i})=>{await Z(t);const[r,l]=Array.from(t.querySelectorAll("dl")),o=ve(r,l),c=o.style.inlineSize;o.style.inlineSize=`${_e}px`;const d=w=>i.click(e.getAllByRole("button",{name:Y[w]})[0]);try{const w=y(l),m=y(r),b=S(p(r)),I=de(l);await n("values load into the lines reserved for them",async()=>{await d("loaded"),await s(p(r)[0]).toHaveTextContent("1ABC 234"),await s(y(l)).toEqual(w),await s(y(r)).toEqual(m)}),await n("translated terms move nothing",async()=>{await d("translated"),await s(L(r)[0]).toHaveTextContent("Kennzeichen"),await s(y(l)).toEqual(w),await s(y(r)).toEqual(m),await s(S(p(r))).toEqual(b)}),await n("a long term wraps in its own cell",async()=>{await d("longTerms"),await se(r);const J=y(r);await s(J.x).toBe(m.x),await s(J.y).toBe(m.y),await s(J.width).toBe(m.width),await s(J.height).toBeGreaterThan(m.height),await s(S(p(r))).toEqual(b)}),await n("a value stays under its term beside a taller item",async()=>{await s(y(l).height).toBeGreaterThan(w.height),await s(de(l)).toEqual(I)})}finally{o.style.inlineSize=c}}},K={...C,tags:ae,parameters:{chromatic:{viewports:[1024]}},play:async({canvas:e,step:t,userEvent:n})=>{const i=e.getAllByRole("term"),r=e.getAllByRole("definition");await t("announces every value with its term",async()=>{await s(i).toHaveLength(5),await s(r).toHaveLength(5),await s(i[0]).toHaveTextContent("Registration"),await s(r[0]).toHaveTextContent("1ABC 234")}),await t("renders valid description list markup",async()=>{const l=i[0].closest("dl");await s(l).not.toBeNull();for(const[o,c]of i.entries()){const d=c.parentElement;await s(c.tagName).toBe("DT"),await s(d.tagName).toBe("DIV"),await s(d.parentElement).toBe(l),await s(d.children).toHaveLength(2),await s(c.nextElementSibling).toBe(r[o]),await s(r[o].tagName).toBe("DD")}}),await t("adds nothing to the tab order of its own",async()=>{const l=e.getAllByRole("link",{name:"Priya Natarajan"})[0];await n.tab(),await s(l).toHaveFocus()})}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:"{}",...R.parameters?.docs?.source},description:{story:"The default: each value beneath its term, in one column.",...R.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'inline'
  }
}`,...D.parameters?.docs?.source},description:{story:`Each value beside its term. The term column has a fixed width, so the
values line up down the list and stay put whatever the terms say. Where an
item has no room for the term and a value wide enough for a date or an
identifier, as on a narrow phone, each value drops beneath its term.`,...D.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    columns: 2
  },
  decorators: [inACardWidth]
}`,...z.parameters?.docs?.source},description:{story:`Up to two columns, filled row by row. Narrow the canvas and the list drops
to one column on its own, before a column gets too narrow to hold a date
or a name on one line. On a phone it is one column.`,...z.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    columns: 3
  },
  decorators: [inAPageColumn]
}`,...N.parameters?.docs?.source},description:{story:"Up to three columns — two, then one, as the container narrows.",...N.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'inline',
    columns: 2
  },
  decorators: [inAPageColumn]
}`,..._.parameters?.docs?.source},description:{story:"Columns work in the `inline` layout too. Each column keeps its own fixed\nterm column, and the list needs more room before it adds a column.",..._.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small'
  }
}`,...W.parameters?.docs?.source},description:{story:"A smaller type scale and tighter rows, for dense panels and side sheets.",...W.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'inline',
    size: 'small'
  }
}`,...H.parameters?.docs?.source},description:{story:"`small` in the `inline` layout. The term column narrows with the type, and\nstill holds the same terms on one line.",...H.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'inline',
    children: items([{
      term: 'Registration',
      value: '1ABC 234'
    }, {
      term: 'Status',
      value: <Text color="primary" size="4" weight="semiBold">
                        Active
                    </Text>
    }, {
      term: 'Assigned driver',
      value: <TextLink href="#driver" size="4" variant="primary" weight="normal">
                        Priya Natarajan
                    </TextLink>
    }, {
      term: 'Garaged at',
      value: <Stack space="none">
                        <Text color="primary" size="4">
                            12 Depot Road
                        </Text>
                        <Text color="primary" size="4">
                            Eagle Farm QLD 4009
                        </Text>
                    </Stack>
    }, {
      term: 'Fleet number',
      value: <Text color="secondary" size="4">
                        Not recorded
                    </Text>
    }])
  }
}`,...C.parameters?.docs?.source},description:{story:"A value is any content: emphasised text, a link, several lines. A value\nwith nothing to show gets a translated placeholder in secondary text\nrather than an empty cell, so it is not mistaken for data. Each `Text` and\n`TextLink` is given the list's value size, `4` here and `3` in a `small`\nlist, as it does not take it from the list.",...C.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'inline',
    children: items(VEHICLE.map(({
      term
    }, index) => ({
      term,
      value: <Box width="12">
                        <LoadingBox textLine statusLabel={index === 0 ? 'Loading vehicle details' : undefined} />
                    </Box>
    })))
  },
  decorators: [Story => <Box maxWidth="small">
                <Story />
            </Box>],
  play: async ({
    canvasElement,
    step
  }) => {
    await fontsReady(canvasElement);
    await step('a loading value is one line tall', async () => {
      for (const value of valuesOf(firstList(canvasElement))) {
        await expect(Math.round(value.getBoundingClientRect().height)).toBe(Math.round(Number.parseFloat(getComputedStyle(value).lineHeight)));
      }
    });
  }
}`,...G.parameters?.docs?.source},description:{story:"While values load, each holds a `LoadingBox` one line of the list's type\ntall and about as wide as a value. Every term is already where it will be\nand the list is already the height it will be, so nothing moves when the\nvalues arrive. One placeholder carries the `statusLabel` that announces\nthe loading state.",...G.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    children: items([{
      term: 'Registration',
      value: '1ABC 234'
    }])
  }
}`,...O.parameters?.docs?.source},description:{story:`The least a list can hold: one pair. It needs no heading, divider or frame
of its own to read as a term and its value.`,...O.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    columns: 2
  },
  render: args => <Box maxWidth="small" padding="5" borderColor="default" borderWidth="1" borderRadius="md" backgroundColor="default">
            <Stack space="5">
                <Heading as="h3" size="5">
                    Vehicle details
                </Heading>
                <DescriptionList {...args} />
            </Stack>
        </Box>
}`,...V.parameters?.docs?.source},description:{story:`A details card, the most common home for the list: a heading, then the
pairs in up to two columns. The card supplies the frame and the heading;
the list supplies only the pairs.`,...V.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small',
    columns: 3
  },
  render: args => <Box maxWidth="small">
            <Stack space="6">
                <Stack space="2">
                    <Heading as="h3" size="4">
                        Vehicle
                    </Heading>
                    <DescriptionList {...args}>
                        {items(RECORD_VEHICLE)}
                    </DescriptionList>
                </Stack>
                <Stack space="2">
                    <Heading as="h3" size="4">
                        Servicing and cover
                    </Heading>
                    <DescriptionList {...args}>
                        {items(RECORD_SERVICE)}
                    </DescriptionList>
                </Stack>
            </Stack>
        </Box>
}`,...q.parameters?.docs?.source},description:{story:`The densest realistic use: a full vehicle record at \`small\`, in up to
three columns, as two lists under their own headings. Each list is one
group of related pairs. Group with headings and separate lists rather
than with one long list.`,...q.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'inline',
    children: items(VEHICLE_DE)
  },
  decorators: [Story => <div lang="de">
                <Story />
            </div>],
  play: async ({
    canvasElement,
    step
  }) => {
    await fontsReady(canvasElement);
    await step('long terms wrap in their own column', async () => {
      await expectTermsWrapInTheirColumn(firstList(canvasElement));
    });
  }
}`,...M.parameters?.docs?.source},description:{story:`German builds long compound words, and these terms are longer than the term
column. Each wraps inside its own cell and the values stay in line.

A word wider than the cell has to break somewhere. The story marks its
copy as German (\`lang="de"\`), as a page in that language is, so a browser
with a German dictionary breaks each long term at a syllable, with a
hyphen. The first term also carries soft hyphens (\`&shy;\`, U+00AD) in its
translation, which do the same where the browser has no dictionary.
Without either, a long word breaks wherever the line runs out: still
inside its cell, but less kind to read.`,...M.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'inline',
    children: items(VEHICLE_JA)
  },
  decorators: [Story => <div lang="ja">
                <Story />
            </div>],
  play: async ({
    canvasElement,
    step
  }) => {
    await fontsReady(canvasElement);
    await step('long terms wrap in their own column', async () => {
      await expectTermsWrapInTheirColumn(firstList(canvasElement));
    });
  }
}`,...F.parameters?.docs?.source},description:{story:`Japanese has no spaces to break at, so a long term wraps between
characters — again inside its own cell.`,...F.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: TEST_TAGS,
  args: {
    columns: 3,
    children: items(VEHICLE_DE)
  },
  parameters: {
    chromatic: {
      viewports: [1024]
    }
  },
  render: args => <div lang="de">
            <Stack space="6">
                <DescriptionList {...args} layout="stacked" />
                <DescriptionList {...args} layout="inline" />
            </Stack>
        </div>,
  play: async ({
    canvasElement,
    step
  }) => {
    await fontsReady(canvasElement);

    // eslint-disable-next-line unicorn/prefer-spread -- as above
    const [stacked, inline] = Array.from(canvasElement.querySelectorAll('dl'));
    const container = sharedContainer(stacked, inline);
    const restore = container.style.inlineSize;
    const at = async (list: Element, width: number, columns: number) => {
      container.style.inlineSize = \`\${width}px\`;
      await expect(columnCount(list)).toBe(columns);
      await expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
    };
    const termWidth = () => Math.round(termsOf(inline)[0].getBoundingClientRect().width);
    /** Whether the first inline value ends where its item ends. */
    const valueFillsItem = () => Math.round(valuesOf(inline)[0].getBoundingClientRect().right) === Math.round(inline.children[0].getBoundingClientRect().right);
    /** Whether the first inline value starts after the end of its term. */
    const valueIsBeside = () => Math.round(valuesOf(inline)[0].getBoundingClientRect().left) >= Math.round(termsOf(inline)[0].getBoundingClientRect().right);
    try {
      await step('three columns while each keeps its width', async () => {
        await at(stacked, 1000, 3);
        await at(stacked, 1001, 3);
        await at(stacked, 777, 3);
        await at(stacked, 624, 3);
      });
      await step('two, then one, as the container narrows', async () => {
        await at(stacked, 623, 2);
        await at(stacked, 408, 2);
        await at(stacked, 407, 1);
        await at(stacked, 160, 1);
      });
      await step('one column in a container narrower than a term', async () => {
        await at(stacked, 80, 1);
        await at(inline, 80, 1);
      });
      await step('the inline term column is the same width throughout', async () => {
        await at(inline, 1056, 3);
        const fullWidth = termWidth();
        for (const [width, columns] of [[1055, 2], [696, 2], [695, 1], [336, 1]]) {
          await at(inline, width, columns);
          await expect(termWidth()).toBe(fullWidth);
          await expect(valueIsBeside()).toBe(true);
          await expect(valueFillsItem()).toBe(true);
        }
      });
      await step('an inline value drops beneath its term in a narrow item', async () => {
        await at(inline, 335, 1);
        await expect(valueIsBeside()).toBe(false);
        await expect(valueFillsItem()).toBe(true);
        await expect(inlineStarts(valuesOf(inline))).toEqual(inlineStarts(termsOf(inline)));
      });
      await step('a list as wide as its content has room for both', async () => {
        container.style.inlineSize = 'max-content';
        await expect(valueIsBeside()).toBe(true);
      });
    } finally {
      container.style.inlineSize = restore;
    }
  }
}`,...P.parameters?.docs?.source},description:{story:`A regression guard for \`columns\`, not a usage example. It narrows the
lists' container and counts the columns: never more than asked for, fewer
as the room runs out, one in a container too narrow for two, and never a
sideways scroll.

The widths come from the base theme's space scale. At \`standard\` the term
width is space steps 12 and 7 together (96 + 32 = 128), the narrowest
value two of step 12 (192), the gap beside a term step 4 (16) and the
column gap step 6 (24). A stacked item is at least a value wide, so three
columns need 3 × 192 + 2 × 24 = 624 and two need 2 × 192 + 24 = 408. An
inline item is at least 128 + 16 + 192 = 336 wide, so three columns need
3 × 336 + 2 × 24 = 1056 and two need 2 × 336 + 24 = 696. Below 336 an
inline item has no room for the narrowest value beside its term, and the
value drops beneath. A theme that changes those steps changes these numbers.

The copy is the long German set, so every width is also tried with words
wider than their cells. The story sets its own widths, so one Chromatic
viewport is enough.`,...P.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  tags: TEST_TAGS,
  // The story measures at its own width, so one viewport is enough.
  parameters: {
    chromatic: {
      viewports: [1024]
    }
  },
  render: args => {
    const [stage, setStage] = useState<Stage>('loading');
    return <Stack space="6">
                <FlexInline gap="2">
                    {STAGES.map(name => <Button key={name} size="small" onClick={() => setStage(name)}>
                            {STAGE_LABELS[name]}
                        </Button>)}
                </FlexInline>
                {/* The last two stages are German copy, marked as German. */}
                <div lang={GERMAN_STAGES.has(stage) ? 'de' : undefined}>
                    <Stack space="6">
                        <DescriptionList {...args} layout="inline">
                            {stageItems(stage)}
                        </DescriptionList>
                        <DescriptionList {...args} columns={2} layout="stacked">
                            {stageItems(stage)}
                        </DescriptionList>
                    </Stack>
                </div>
            </Stack>;
  },
  play: async ({
    canvas,
    canvasElement,
    step,
    userEvent
  }) => {
    await fontsReady(canvasElement);

    // eslint-disable-next-line unicorn/prefer-spread -- as above
    const [inline, stacked] = Array.from(canvasElement.querySelectorAll('dl'));

    // Measure at one known width, whatever viewport the story is opened
    // at: in a phone-width canvas the translated terms would wrap, and a
    // term that wraps is content growing, not the layout shifting.
    const container = sharedContainer(inline, stacked);
    const restore = container.style.inlineSize;
    container.style.inlineSize = \`\${MEASURING_WIDTH}px\`;
    const show = (name: Stage) => userEvent.click(canvas.getAllByRole('button', {
      name: STAGE_LABELS[name]
    })[0]);
    try {
      const stackedBox = box(stacked);
      const inlineBox = box(inline);
      const valueStarts = inlineStarts(valuesOf(inline));
      const stackedGaps = termValueGaps(stacked);
      await step('values load into the lines reserved for them', async () => {
        await show('loaded');
        await expect(valuesOf(inline)[0]).toHaveTextContent('1ABC 234');
        await expect(box(stacked)).toEqual(stackedBox);
        await expect(box(inline)).toEqual(inlineBox);
      });
      await step('translated terms move nothing', async () => {
        await show('translated');
        await expect(termsOf(inline)[0]).toHaveTextContent('Kennzeichen');
        await expect(box(stacked)).toEqual(stackedBox);
        await expect(box(inline)).toEqual(inlineBox);
        await expect(inlineStarts(valuesOf(inline))).toEqual(valueStarts);
      });
      await step('a long term wraps in its own cell', async () => {
        await show('longTerms');
        await expectTermsWrapInTheirColumn(inline);
        const grown = box(inline);
        await expect(grown.x).toBe(inlineBox.x);
        await expect(grown.y).toBe(inlineBox.y);
        await expect(grown.width).toBe(inlineBox.width);
        await expect(grown.height).toBeGreaterThan(inlineBox.height);
        await expect(inlineStarts(valuesOf(inline))).toEqual(valueStarts);
      });
      await step('a value stays under its term beside a taller item', async () => {
        await expect(box(stacked).height).toBeGreaterThan(stackedBox.height);
        await expect(termValueGaps(stacked)).toEqual(stackedGaps);
      });
    } finally {
      container.style.inlineSize = restore;
    }
  }
}`,...U.parameters?.docs?.source},description:{story:`The zero-layout-shift guard. It drives one inline and one stacked list
through the states a details panel really passes through, and measures.

- **Loading to loaded** — each value holds a \`LoadingBox\`, then the values
  arrive. Each \`dd\` reserved its line and gave its term a baseline, so both
  lists keep exactly the same box.
- **Translated** — the terms change language and still fit one line. Both
  lists keep the same box, and in the inline list every value starts where
  it did.
- **Long terms** — terms longer than the term column, and one value long
  enough to wrap. The terms wrap inside their own cells: the inline list
  grows taller, as any text that wraps must, but it is no wider and no
  value has moved sideways. In the stacked list the item beside the
  wrapped value is stretched to its height, and its value still sits
  directly under its term.`,...U.parameters?.docs?.description}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...RichValues,
  tags: TEST_TAGS,
  // The same picture as \`RichValues\`, so one viewport is enough.
  parameters: {
    chromatic: {
      viewports: [1024]
    }
  },
  play: async ({
    canvas,
    step,
    userEvent
  }) => {
    const terms = canvas.getAllByRole('term');
    const definitions = canvas.getAllByRole('definition');
    await step('announces every value with its term', async () => {
      await expect(terms).toHaveLength(5);
      await expect(definitions).toHaveLength(5);
      await expect(terms[0]).toHaveTextContent('Registration');
      await expect(definitions[0]).toHaveTextContent('1ABC 234');
    });
    await step('renders valid description list markup', async () => {
      const list = terms[0].closest('dl');
      await expect(list).not.toBeNull();
      for (const [index, term] of terms.entries()) {
        const group = term.parentElement!;
        await expect(term.tagName).toBe('DT');
        await expect(group.tagName).toBe('DIV');
        await expect(group.parentElement).toBe(list);
        await expect(group.children).toHaveLength(2);
        await expect(term.nextElementSibling).toBe(definitions[index]);
        await expect(definitions[index].tagName).toBe('DD');
      }
    });
    await step('adds nothing to the tab order of its own', async () => {
      const link = canvas.getAllByRole('link', {
        name: 'Priya Natarajan'
      })[0];
      await userEvent.tab();
      await expect(link).toHaveFocus();
    });
  }
}`,...K.parameters?.docs?.source},description:{story:`Behaviour coverage. Kept off the docs page but left in the sidebar, so you
can watch the steps run in the Interactions panel.`,...K.parameters?.docs?.description}}};const st=["Standard","Inline","TwoColumns","ThreeColumns","InlineTwoColumns","Small","InlineSmall","RichValues","Loading","MinimalContent","InACard","DenseRecord","LongCopyGerman","LongCopyJapanese","ResponsiveColumnsTest","ZeroLayoutShift","InteractionTest"];export{q as DenseRecord,V as InACard,D as Inline,H as InlineSmall,_ as InlineTwoColumns,K as InteractionTest,G as Loading,M as LongCopyGerman,F as LongCopyJapanese,O as MinimalContent,P as ResponsiveColumnsTest,C as RichValues,W as Small,R as Standard,N as ThreeColumns,z as TwoColumns,U as ZeroLayoutShift,st as __namedExportsOrder,nt as default};
