import{u as ie,e,H as te,r as ae,B as l,S as X}from"./iframe-CUFOCTfl.js";import{B as c}from"./Button-Hc_wV5o3.js";import{F as re}from"./FlexInline-BIbhdCPS.js";import{I as ne}from"./Icon-mZE1044T.js";import{T as Z}from"./Text-BI7wbXGG.js";import{r as ce,m as le,i as de,b as he,a as pe}from"./EmptyState.css-DYZHWGFG.js";import{I as me}from"./MagnifyingGlassIcon-2QHOvB6X.js";import{I as Y}from"./CarIcon-B67wVz3_.js";import{I as ge,a as ue}from"./ReceiptIcon-BjtfBVSz.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              *//* empty css                            */import"./flex-CRfLlfDS.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */const ye={standard:{heading:"h4",weight:"bold",description:"p1",icon:"large"},compact:{heading:"4",weight:"semiBold",description:"p2",icon:"medium"}},we=t=>typeof t=="string"&&t.trim()!=="",fe=t=>{if(!ae.isValidElement(t))return!1;const{alt:a,"aria-label":s,"aria-labelledby":n}=t.props;return[a,s,n].some(r=>we(r))},d=({heading:t,description:a,icon:s,media:n,actions:r,headingLevel:i="h2",size:y="standard",className:m,testId:P})=>{const{Component:g,componentProps:u}=ie({as:"div",className:[ce({size:y}),m],odComponent:"empty-state",testId:P}),h=ye[y];return e.createElement(g,{...u},n?e.createElement("div",{"aria-hidden":fe(n)?void 0:!0,className:le({size:y})},n):null,s&&!n?e.createElement("div",{"aria-hidden":!0,className:de({size:y})},e.createElement(ne,{icon:s,size:h.icon})):null,e.createElement("div",{className:he({size:y})},e.createElement(te,{as:i,color:"primary",size:h.heading,weight:h.weight,wrap:"balance"},t),a?e.createElement(Z,{as:"p",color:"secondary",size:h.description,wrap:"balance"},a):null),r?e.createElement("div",{className:pe({size:y})},r):null)};d.displayName="EmptyState";try{d.displayName="EmptyState",d.__docgenInfo={description:`Stands in for content that is not there: a list with no items yet, a search
with no results, a panel waiting on its first upload. It says what is empty,
why, and what to do about it.

Every word arrives through props, so the consumer translates it. The
component holds no state and renders the same markup on the server and the
client.

To keep the page still when content gives way to an empty state, reserve the
content's block size: either pass a \`className\` that sets \`min-block-size\`,
or place the empty state in a flex or grid container that already has that
size and stretches its items, as both do by default. It fills the space and
centres itself inside it.`,displayName:"EmptyState",props:{heading:{defaultValue:null,description:"Says what is empty, in the consumer's own translated copy. Rendered as a\nreal heading at `headingLevel`.",name:"heading",required:!0,type:{name:"ReactNode"}},description:{defaultValue:null,description:`Says why it is empty or what to do next. Rendered as a paragraph, so
keep it to text and inline content such as a link.`,name:"description",required:!1,type:{name:"ReactNode"}},icon:{defaultValue:null,description:"An icon shown above the heading, drawn in a soft tile sized to\n`size`. It is decorative and hidden from assistive technology: the\nheading says what the icon pictures. This is the usual way to lead an\nempty state; reach for `media` only when you have an illustration.",name:"icon",required:!1,type:{name:"IconType"}},media:{defaultValue:null,description:"An illustration shown above the heading in place of `icon`, in a fixed\nsquare that does not change with what it holds. An `<img>`, or an\n`<svg>` with a `viewBox`, passed directly is fitted to the square;\nanything else is centred at its own size and cropped to the square.\n\nIt is decorative by default and hidden from assistive technology, so\nkeep it free of links and controls. To expose it, pass an element that\nitself carries `aria-label`, `aria-labelledby` or a non-empty `alt`;\na name set deeper in its tree is not seen.",name:"media",required:!1,type:{name:"ReactNode"}},actions:{defaultValue:null,description:"The way out of the empty state: one or more `Button`s, the primary\none first. They sit side by side while they fit, and stack at one\nshared width when they do not.",name:"actions",required:!1,type:{name:"ReactNode"}},headingLevel:{defaultValue:{value:"h2"},description:`The heading element. Pick the level that follows the heading above it
on the page; it does not change how the heading looks.`,name:"headingLevel",required:!1,type:{name:"enum",value:[{value:'"h2"'},{value:'"h3"'},{value:'"h4"'}]}},size:{defaultValue:{value:"standard"},description:"`standard` suits a page or a large panel; `compact` suits a card, a\ntable body or a side panel.",name:"size",required:!1,type:{name:"enum",value:[{value:'"standard"'},{value:'"compact"'}]}},className:{defaultValue:null,description:`Additional class names for the root. A Vanilla Extract class that sets
\`min-block-size\` is how to reserve the block size of the content the
empty state stands in for. Sprinkles classes sit in a lower cascade
layer, so they cannot override what the component sets.`,name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:o,fn:ve,userEvent:j,waitFor:Ee,within:W}=__STORYBOOK_MODULE_TEST__,be=`
\`EmptyState\` stands in for content that is not there: a list with no items
yet, a search with no results, a panel waiting on its first upload. It says what
is empty, why, and what to do about it.

**One statement, then the way out.** The icon, the heading and the description
sit close together and read as one thing. The actions stand a step apart. The
copy keeps to a short, centred measure however wide the space is, so it never
runs out into one flat line.

**Lead with an icon.** Pass \`icon\` and it is drawn in a soft tile sized to
\`size\`. Use \`media\` only when you have an illustration: it takes the
icon's place, in a fixed square per \`size\`. An \`<img>\` or \`<svg>\` passed
directly is fitted to the square. Both are decorative and hidden from assistive
technology, so keep links and controls out of them. Media that carries meaning
is exposed when the element passed carries \`aria-label\`,
\`aria-labelledby\` or a non-empty \`alt\`.

**Actions.** Put the primary action first. Actions sit side by side while they
fit and stack at one shared width when they do not, so a narrow screen never
shows a ragged wrap. One primary action is usual. A search with no results
often needs only a quiet way to clear it.

**Every word is yours.** The component holds no copy: \`heading\`,
\`description\` and the labels of the \`actions\` all arrive through props, so
they can be translated. Long words break inside the empty state. Hyphenation
is the page's choice and is inherited: a page that sets \`lang\` and
\`hyphens: auto\` gets long compounds broken at syllables.

**Reserve the space.** An empty state usually replaces content of a known size.
Give it that size and the page does not move when one gives way to the other:
pass a \`className\` that sets \`min-block-size\`, or place it in a flex or grid
container that already has that size and stretches its items, as both do by
default. It fills the space and centres itself. A plain block container, or one
that aligns its items to the start or the centre, does not stretch it: use
\`className\` there.

**The heading is a real heading.** Set \`headingLevel\` to the level that
follows the heading above it on the page. It changes the element, not the look.

**Not for failures.** Content that failed to load is an error, not an empty
state. Use \`Alert\`, which carries the tone and the role for it.

**Announce it when it arrives.** An empty state that appears in answer to
something the user did, such as a search, is a status message. Render it inside
a live region that is already on the page so assistive technology reads it out.

**Motion.** None. The surface that swaps content for an empty state owns that
transition.
`,Q="inline-radio",M='[data-od-component="empty-state"]',K=["h2","h3","h4"],E="Add a vehicle",xe="Import from a file",ee="An empty in-tray",U=ve(),Be="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='300' viewBox='0 0 600 300'%3E%3Crect width='600' height='300' rx='24' fill='lightgray'/%3E%3Ccircle cx='300' cy='150' r='90' fill='gray'/%3E%3C/svg%3E",Le="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='600' viewBox='0 0 300 600'%3E%3Crect width='300' height='600' rx='24' fill='lightgray'/%3E%3Ccircle cx='150' cy='300' r='90' fill='gray'/%3E%3C/svg%3E",J=t=>e.createElement("svg",{fill:"none",viewBox:"8 4 80 80",...t},e.createElement("path",{d:"M20 36h56l8 24v16a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V60l8-24Z",fill:"currentColor",opacity:"0.12"}),e.createElement("path",{d:"M12 60h20a4 4 0 0 1 4 4 12 12 0 0 0 24 0 4 4 0 0 1 4-4h20M20 36h56l8 24v16a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V60l8-24ZM36 22v-6M48 24V12M60 22v-6",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2"})),je={title:"Components/Empty State",component:d,tags:["new"],parameters:{a11y:{config:{rules:[{id:"color-contrast",selector:":not(button, button *)"}]},test:"error"},docs:{description:{component:be}}},args:{heading:"No vehicles yet",description:"Vehicles you add to your fleet appear here, with their service history and costs.",icon:Y,actions:e.createElement(c,{variant:"primary"},E)},argTypes:{headingLevel:{control:Q,options:K},size:{control:Q,options:["standard","compact"]},icon:{control:!1},media:{control:!1},actions:{control:!1},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},F=(t,a)=>s=>e.createElement("div",{dir:a,lang:t,style:{hyphens:"auto"}},e.createElement(s,null)),B={},f={args:{size:"compact",actions:e.createElement(c,{size:"small",variant:"primary"},E)}},L={args:{heading:"No results for “hilux”",description:"Try a different registration, driver or supplier.",icon:me,actions:e.createElement(c,{variant:"secondary"},"Clear search")}},T={args:{icon:void 0,media:e.createElement(J,null)}},k={args:{...f.args,icon:void 0,media:e.createElement(J,null)}},S={args:{actions:e.createElement(e.Fragment,null,e.createElement(c,{variant:"primary"},E),e.createElement(c,{variant:"secondary"},xe))}},A={args:{description:void 0,icon:void 0,actions:void 0}},C={render:t=>e.createElement(l,{backgroundColor:"emphasisLight",borderRadius:"md"},e.createElement(d,{...t}))},I={render:t=>e.createElement(l,{borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",display:"flex",style:{blockSize:"32rem"}},e.createElement(d,{...t}))},Te=["Vehicle","Driver","Next service","Cost to date"],D=({title:t,children:a})=>e.createElement(l,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",display:"flex",flexDirection:"column",overflow:"hidden"},e.createElement(l,{alignItems:"center",borderBottomColor:"default",borderBottomStyle:"solid",borderBottomWidth:"1",display:"flex",gap:"3",justifyContent:"space-between",paddingX:"4",paddingY:"3"},e.createElement(te,{as:"h2",size:"4"},t)),a),R={args:{size:"compact",headingLevel:"h3",actions:e.createElement(c,{size:"small",variant:"primary"},E)},render:t=>e.createElement(X,{space:"4"},e.createElement(D,{title:"Vehicles"},e.createElement(l,{backgroundColor:"emphasisLight",borderBottomColor:"default",borderBottomStyle:"solid",borderBottomWidth:"1",display:"flex",paddingX:"4",paddingY:"2"},Te.map((a,s)=>e.createElement(l,{display:s<2?"block":["none","block"],flexGrow:"1",key:a,style:{flexBasis:0}},e.createElement(Z,{color:"secondary",size:"2",weight:"semiBold"},a)))),e.createElement(d,{...t})),e.createElement(l,{gap:"4",style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 15rem), 1fr))"}},e.createElement(D,{title:"Upcoming services"},e.createElement(d,{...t,actions:void 0,description:"Services due in the next 30 days appear here.",heading:"Nothing due",icon:ge})),e.createElement(D,{title:"Recent invoices"},e.createElement(d,{...t,actions:void 0,description:"Invoices from your suppliers appear here.",heading:"No invoices yet",icon:ue}))))},$=async t=>{const a=t.querySelector(M);await o(a).not.toBeNull();const{left:s,right:n}=a.getBoundingClientRect();for(const r of Array.from(a.querySelectorAll("*"))){const i=r.getBoundingClientRect();i.width===0&&i.height===0||(await o(i.left).toBeGreaterThanOrEqual(s-1),await o(i.right).toBeLessThanOrEqual(n+1),await o(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth+1))}},v={decorators:[F("de")],args:{heading:"Noch keine Fahrzeugwartungsverlaufsaufzeichnungen vorhanden",description:"Sobald Sie Wartungsrechnungen, Kraftstoffabrechnungen oder Telematikdaten hochladen, erscheinen die Kostenstellenzuordnungen und Fahrzeugverfügbarkeitsübersichten hier.",actions:e.createElement(e.Fragment,null,e.createElement(c,{variant:"primary"},"Wartungsrechnungen hochladen"),e.createElement(c,{variant:"secondary"},"Telematikdaten verbinden"))},play:async({canvasElement:t,step:a})=>{await a("long words wrap inside the empty state",async()=>{await $(t)})}},O={decorators:[F("ja")],args:{heading:"車両の整備履歴はまだ登録されていません",description:"整備請求書、燃料明細、テレマティクスのデータをアップロードすると、車両ごとの費用と稼働状況がここに表示されます。",actions:e.createElement(c,{variant:"primary"},"アップロード")},play:async({canvasElement:t,step:a})=>{await a("lines break inside the empty state",async()=>{await $(t)})}},N={decorators:[F("de")],args:{...v.args,size:"compact",headingLevel:"h3",actions:e.createElement(e.Fragment,null,e.createElement(c,{size:"small",variant:"primary"},"Wartungsrechnungen hochladen"),e.createElement(c,{size:"small",variant:"secondary"},"Telematikdaten verbinden"))},render:t=>e.createElement(l,{style:{maxInlineSize:"16rem"}},e.createElement(D,{title:"Wartungsverlauf"},e.createElement(d,{...t}))),play:async({canvasElement:t,step:a})=>{await a("long words wrap inside the empty state",async()=>{await $(t)})}},q={decorators:[F("fa","rtl")],args:{heading:"هنوز خودرویی ندارید",description:"خودروهایی که به ناوگانتان اضافه می‌کنید، همراه با سوابق سرویس و هزینه‌ها اینجا نمایش داده می‌شوند.",actions:e.createElement(e.Fragment,null,e.createElement(c,{variant:"primary"},"افزودن خودرو"),e.createElement(c,{variant:"secondary"},"وارد کردن از فایل"))}},_={tags:["test","!autodocs"],args:{media:e.createElement(J,{"aria-label":ee,role:"img"})},play:async({canvasElement:t,step:a})=>{const s=W(t);await a("the named media is exposed as an image",async()=>{const n=s.getAllByRole("img",{name:ee})[0];await o(n).toBeVisible(),await o(n.parentElement).not.toHaveAttribute("aria-hidden")}),await a("the media takes the place of the icon",async()=>{const n=t.querySelector(M);await o(n?.children).toHaveLength(3)})}},z={tags:["test","!autodocs"],args:{size:"compact",icon:void 0,actions:void 0},render:t=>e.createElement(X,{dividers:!0,space:"2"},K.map(a=>e.createElement(d,{...t,headingLevel:a,key:a}))),play:async({args:t,canvasElement:a,step:s})=>{const n=W(a);await s("each level renders its own heading element",async()=>{for(const r of K){const i=n.getAllByRole("heading",{level:Number(r.charAt(1))})[0];await o(i).toHaveTextContent(t.heading)}})}},V={tags:["test","!autodocs"],args:{headingLevel:"h3",actions:e.createElement(c,{onClick:U,variant:"primary"},E)},play:async({args:t,canvasElement:a,step:s})=>{const n=W(a),r=a.querySelector(M);U.mockClear(),await s("renders a real heading at the given level",async()=>{const i=n.getAllByRole("heading",{level:3})[0];await o(i).toHaveTextContent(t.heading),await o(i.tagName).toBe("H3")}),await s("renders the description as a paragraph",async()=>{const i=n.getAllByText(t.description)[0];await o(i.tagName).toBe("P")}),await s("hides the decorative icon from assistive technology",async()=>{const i=r?.firstElementChild;await o(i).toHaveAttribute("aria-hidden","true"),await o(i?.querySelector("svg")).not.toBeNull()}),await s("the action is reached and fired by keyboard",async()=>{const i=n.getAllByRole("button",{name:E})[0];await j.tab(),await o(i).toHaveFocus(),await j.keyboard("{Enter}"),await o(U).toHaveBeenCalledOnce()})}},oe="Vehicles",ke="Loading vehicles",G={loading:"Show loading",icon:"Empty, with a centred icon",filling:"Empty, with an icon that fills the box",imagePending:"Empty, image not loaded",imageWide:"Empty, wide image loaded",imageTall:"Empty, tall image loaded"},se=Object.keys(G),Se={icon:e.createElement(ne,{icon:Y,size:"large"}),filling:Y,imagePending:e.createElement("img",{alt:""}),imageWide:e.createElement("img",{alt:"",src:Be}),imageTall:e.createElement("img",{alt:"",src:Le})},Ae=t=>{const[a,s]=ae.useState("loading");return e.createElement(X,{space:"4"},e.createElement(l,{"aria-label":oe,borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",display:"flex",role:"region"},e.createElement(l,{"aria-hidden":!0,paddingY:"12"},e.createElement(l,{paddingY:"12"})),a==="loading"?e.createElement(l,{alignItems:"center",display:"flex",flexGrow:"1",justifyContent:"center"},e.createElement(Z,{color:"secondary"},ke)):e.createElement(d,{...t,media:Se[a]})),e.createElement(re,{gap:"2"},se.map(n=>e.createElement(c,{key:n,onClick:()=>s(n),size:"small",withDoubleClicks:!0,variant:n===a?"primary":"secondary"},G[n]))))},p=t=>{const{x:a,y:s,width:n,height:r}=t.getBoundingClientRect();return{x:a,y:s,width:n,height:r}},H={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{viewports:[1024]}},render:t=>e.createElement(Ae,{...t}),play:async({canvasElement:t,step:a})=>{await document.fonts.ready;const s=W(t),n=s.getAllByRole("region",{name:oe})[0],r=async g=>{await j.click(s.getAllByRole("button",{name:G[g]})[0])},i=p(n);let y,m,P;await a("the empty state fills the reserved space",async()=>{await r("icon"),await document.fonts.ready;const g=n.querySelector(M),u=g.firstElementChild.getBoundingClientRect(),h=g.lastElementChild.getBoundingClientRect(),{top:b,bottom:x}=g.getBoundingClientRect();await o(p(n)).toEqual(i),await o(Math.abs(x-b-(i.height-2))).toBeLessThan(1),await o(Math.abs(u.top-b-(x-h.bottom))).toBeLessThan(1)});for(const g of se.filter(u=>u!=="loading"))await a(`nothing moves: ${G[g]}`,async()=>{await r(g);const u=n.querySelector(M),h=u.firstElementChild,b=W(u).getAllByRole("heading")[0],x=h.querySelector("img");x?.getAttribute("src")&&await Ee(()=>o(x.naturalWidth).toBeGreaterThan(0)),y??=p(u),m??=p(h),P??=p(b),await o(p(n)).toEqual(i),await o(p(u)).toEqual(y),await o(p(h)).toEqual(m),await o(p(b)).toEqual(P);const w=p(h.firstElementChild);await o(w.x).toBeGreaterThanOrEqual(m.x),await o(w.y).toBeGreaterThanOrEqual(m.y),await o(w.x+w.width).toBeLessThanOrEqual(m.x+m.width),await o(w.y+w.height).toBeLessThanOrEqual(m.y+m.height)});await a("going back to loading keeps the panel still",async()=>{await r("loading"),await o(p(n)).toEqual(i)})}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:"{}",...B.parameters?.docs?.source},description:{story:`The full set: an icon in its tile, the heading, a description and one
primary action.`,...B.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'compact',
    actions: <Button size="small" variant="primary">
                {ADD_VEHICLE_LABEL}
            </Button>
  }
}`,...f.parameters?.docs?.source},description:{story:"`compact` steps the type, the icon and the spacing down for a card, a\ntable body or a side panel. The action steps down with it: that is the\nconsumer's choice, made on the `Button`.",...f.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    heading: 'No results for “hilux”',
    description: 'Try a different registration, driver or supplier.',
    icon: MagnifyingGlassIcon,
    actions: <Button variant="secondary">Clear search</Button>
  }
}`,...L.parameters?.docs?.source},description:{story:`A search that found nothing. The heading repeats what was searched for, and
the way out is a quiet action that clears it.`,...L.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    icon: undefined,
    media: <Illustration />
  }
}`,...T.parameters?.docs?.source},description:{story:"An illustration goes in `media` and takes the icon's place. An `<img>` or\n`<svg>` is fitted to the media box and keeps its proportions. With no\naccessible name it is decorative, so assistive technology skips it.",...T.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...Compact.args,
    icon: undefined,
    media: <Illustration />
  }
}`,...k.parameters?.docs?.source},description:{story:"`compact` with an illustration: the media box is a step smaller, and the\nrest follows the compact scale.",...k.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    actions: <>
                <Button variant="primary">{ADD_VEHICLE_LABEL}</Button>
                <Button variant="secondary">{IMPORT_LABEL}</Button>
            </>
  }
}`,...S.parameters?.docs?.source},description:{story:`Two actions, the primary one first. They sit side by side while they fit
and stack at one shared width on a narrow screen.`,...S.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    description: undefined,
    icon: undefined,
    actions: undefined
  }
}`,...A.parameters?.docs?.source},description:{story:"Only `heading` is required. Everything else is left out, not left blank.\nOn its own the heading reads as a title, so give it an icon or a\ndescription wherever there is room.",...A.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Box backgroundColor="emphasisLight" borderRadius="md">
            <EmptyState {...args} />
        </Box>
}`,...C.parameters?.docs?.source},description:{story:`On a tinted surface the icon's tile stays a step darker than what it sits
on, so it still reads as a tile.`,...C.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => <Box borderColor="default" borderRadius="md" borderStyle="solid" borderWidth="1" display="flex" style={{
    blockSize: '32rem'
  }}>
            <EmptyState {...args} />
        </Box>
}`,...I.parameters?.docs?.source},description:{story:`In a container that already has a block size, the empty state fills it and
centres itself, so the page does not move when content gives way to it. A
flex or grid container stretches it by default.`,...I.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'compact',
    headingLevel: 'h3',
    actions: <Button size="small" variant="primary">
                {ADD_VEHICLE_LABEL}
            </Button>
  },
  render: args => <Stack space="4">
            <Panel title="Vehicles">
                <Box backgroundColor="emphasisLight" borderBottomColor="default" borderBottomStyle="solid" borderBottomWidth="1" display="flex" paddingX="4" paddingY="2">
                    {TABLE_COLUMNS.map((column, index) => <Box
        // A narrow screen shows the first two columns.
        display={index < 2 ? 'block' : ['none', 'block']} flexGrow="1" key={column} style={{
          flexBasis: 0
        }}>
                            <Text color="secondary" size="2" weight="semiBold">
                                {column}
                            </Text>
                        </Box>)}
                </Box>
                <EmptyState {...args} />
            </Panel>
            <Box gap="4" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 15rem), 1fr))'
    }}>
                <Panel title="Upcoming services">
                    <EmptyState {...args} actions={undefined} description="Services due in the next 30 days appear here." heading="Nothing due" icon={ClipboardCheckIcon} />
                </Panel>
                <Panel title="Recent invoices">
                    <EmptyState {...args} actions={undefined} description="Invoices from your suppliers appear here." heading="No invoices yet" icon={ReceiptIcon} />
                </Panel>
            </Box>
        </Stack>
}`,...R.parameters?.docs?.source},description:{story:"Where it is most often met: the body of a table with nothing to list, and\nthe cards of a dashboard under it. Cards in a row share one anatomy, so\ntheir icons and headings line up. `compact` is used throughout, and\n`headingLevel` follows each panel's own heading.",...R.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [inLanguage('de')],
  args: {
    heading: 'Noch keine Fahrzeugwartungsverlaufsaufzeichnungen vorhanden',
    description: 'Sobald Sie Wartungsrechnungen, Kraftstoffabrechnungen oder Telematikdaten hochladen, erscheinen die Kostenstellenzuordnungen und Fahrzeugverfügbarkeitsübersichten hier.',
    actions: <>
                <Button variant="primary">Wartungsrechnungen hochladen</Button>
                <Button variant="secondary">Telematikdaten verbinden</Button>
            </>
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await step('long words wrap inside the empty state', async () => {
      await expectNoInlineOverflow(canvasElement);
    });
  }
}`,...v.parameters?.docs?.source},description:{story:`German sets long compound words. They break inside the empty state rather
than widen it, and long action labels stack once they no longer fit side by
side.`,...v.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  decorators: [inLanguage('ja')],
  args: {
    heading: '車両の整備履歴はまだ登録されていません',
    description: '整備請求書、燃料明細、テレマティクスのデータをアップロードすると、車両ごとの費用と稼働状況がここに表示されます。',
    actions: <Button variant="primary">アップロード</Button>
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await step('lines break inside the empty state', async () => {
      await expectNoInlineOverflow(canvasElement);
    });
  }
}`,...O.parameters?.docs?.source},description:{story:`Japanese has no spaces to break on. Lines still break between characters
and stay inside the empty state.`,...O.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  decorators: [inLanguage('de')],
  args: {
    ...LongCopyInGerman.args,
    size: 'compact',
    headingLevel: 'h3',
    actions: <>
                <Button size="small" variant="primary">
                    Wartungsrechnungen hochladen
                </Button>
                <Button size="small" variant="secondary">
                    Telematikdaten verbinden
                </Button>
            </>
  },
  render: args => <Box style={{
    maxInlineSize: '16rem'
  }}>
            <Panel title="Wartungsverlauf">
                <EmptyState {...args} />
            </Panel>
        </Box>,
  play: async ({
    canvasElement,
    step
  }) => {
    await step('long words wrap inside the empty state', async () => {
      await expectNoInlineOverflow(canvasElement);
    });
  }
}`,...N.parameters?.docs?.source},description:{story:"The hardest case: `compact`, long German copy and two actions in a card a\nside panel wide. The copy breaks inside the card and the actions stack.",...N.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  decorators: [inLanguage('fa', 'rtl')],
  args: {
    heading: 'هنوز خودرویی ندارید',
    description: 'خودروهایی که به ناوگانتان اضافه می‌کنید، همراه با سوابق سرویس و هزینه‌ها اینجا نمایش داده می‌شوند.',
    actions: <>
                <Button variant="primary">افزودن خودرو</Button>
                <Button variant="secondary">وارد کردن از فایل</Button>
            </>
  }
}`,...q.parameters?.docs?.source},description:{story:`Right to left. The copy is centred either way, and the primary action
leads from the right.`,...q.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs'],
  args: {
    media: <Illustration aria-label={ILLUSTRATION_LABEL} role="img" />
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('the named media is exposed as an image', async () => {
      const image = canvas.getAllByRole('img', {
        name: ILLUSTRATION_LABEL
      })[0];
      await expect(image).toBeVisible();
      await expect(image.parentElement).not.toHaveAttribute('aria-hidden');
    });
    await step('the media takes the place of the icon', async () => {
      const root = canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR);

      // The media, the copy and the actions: no icon tile beside them.
      await expect(root?.children).toHaveLength(3);
    });
  }
}`,..._.parameters?.docs?.source},description:{story:`Media that carries meaning takes a name from the consumer. The slot is then
left in the accessibility tree. Media takes the icon's place when both are
passed.`,..._.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs'],
  args: {
    size: 'compact',
    icon: undefined,
    actions: undefined
  },
  render: args => <Stack dividers space="2">
            {HEADING_LEVELS.map(headingLevel => <EmptyState {...args} headingLevel={headingLevel} key={headingLevel} />)}
        </Stack>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('each level renders its own heading element', async () => {
      for (const headingLevel of HEADING_LEVELS) {
        const heading = canvas.getAllByRole('heading', {
          level: Number(headingLevel.charAt(1))
        })[0];
        await expect(heading).toHaveTextContent(args.heading as string);
      }
    });
  }
}`,...z.parameters?.docs?.source},description:{story:"`headingLevel` sets the element so the empty state fits the page's outline.\nAll three look the same.",...z.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs'],
  args: {
    headingLevel: 'h3',
    actions: <Button onClick={onAction} variant="primary">
                {ADD_VEHICLE_LABEL}
            </Button>
  },
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.querySelector<HTMLElement>(ROOT_SELECTOR);
    onAction.mockClear();
    await step('renders a real heading at the given level', async () => {
      const heading = canvas.getAllByRole('heading', {
        level: 3
      })[0];
      await expect(heading).toHaveTextContent(args.heading as string);
      await expect(heading.tagName).toBe('H3');
    });
    await step('renders the description as a paragraph', async () => {
      const description = canvas.getAllByText(args.description as string)[0];
      await expect(description.tagName).toBe('P');
    });
    await step('hides the decorative icon from assistive technology', async () => {
      const tile = root?.firstElementChild;
      await expect(tile).toHaveAttribute('aria-hidden', 'true');
      await expect(tile?.querySelector('svg')).not.toBeNull();
    });
    await step('the action is reached and fired by keyboard', async () => {
      const action = canvas.getAllByRole('button', {
        name: ADD_VEHICLE_LABEL
      })[0];
      await userEvent.tab();
      await expect(action).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(onAction).toHaveBeenCalledOnce();
    });
  }
}`,...V.parameters?.docs?.source},description:{story:`The component's contract, checked in a real browser: a real heading at the
given level, a decorative icon kept out of the accessibility tree, and an
action the keyboard can reach and fire.`,...V.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      viewports: [1024]
    }
  },
  render: args => <ReservedPanel {...args} />,
  play: async ({
    canvasElement,
    step
  }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const panel = canvas.getAllByRole('region', {
      name: PANEL_LABEL
    })[0];
    const show = async (view: View) => {
      await userEvent.click(canvas.getAllByRole('button', {
        name: VIEWS[view]
      })[0]);
    };
    const reserved = boxOf(panel);
    let rootBox: ReturnType<typeof boxOf> | undefined;
    let mediaBox: ReturnType<typeof boxOf> | undefined;
    let headingBox: ReturnType<typeof boxOf> | undefined;
    await step('the empty state fills the reserved space', async () => {
      await show('icon');
      // The heading's weight is first asked for now.
      await document.fonts.ready;
      const root = panel.querySelector<HTMLElement>(ROOT_SELECTOR)!;
      const first = root.firstElementChild!.getBoundingClientRect();
      const last = root.lastElementChild!.getBoundingClientRect();
      const {
        top,
        bottom
      } = root.getBoundingClientRect();
      await expect(boxOf(panel)).toEqual(reserved);
      // The root stretches to the panel, less its one-pixel borders.
      await expect(Math.abs(bottom - top - (reserved.height - 2))).toBeLessThan(1);
      // And centres its content: equal space above and below, to
      // within the pixel sub-pixel layout can cost.
      await expect(Math.abs(first.top - top - (bottom - last.bottom))).toBeLessThan(1);
    });
    for (const view of VIEW_ORDER.filter(name => name !== 'loading')) {
      await step(\`nothing moves: \${VIEWS[view]}\`, async () => {
        await show(view);
        const root = panel.querySelector<HTMLElement>(ROOT_SELECTOR)!;
        const media = root.firstElementChild!;
        const heading = within(root).getAllByRole('heading')[0];
        const image = media.querySelector('img');
        if (image?.getAttribute('src')) {
          await waitFor(() => expect(image.naturalWidth).toBeGreaterThan(0));
        }
        rootBox ??= boxOf(root);
        mediaBox ??= boxOf(media);
        headingBox ??= boxOf(heading);
        await expect(boxOf(panel)).toEqual(reserved);
        await expect(boxOf(root)).toEqual(rootBox);
        await expect(boxOf(media)).toEqual(mediaBox);
        await expect(boxOf(heading)).toEqual(headingBox);

        // What the slot holds stays inside it, so it cannot paint
        // over the heading.
        const held = boxOf(media.firstElementChild!);
        await expect(held.x).toBeGreaterThanOrEqual(mediaBox.x);
        await expect(held.y).toBeGreaterThanOrEqual(mediaBox.y);
        await expect(held.x + held.width).toBeLessThanOrEqual(mediaBox.x + mediaBox.width);
        await expect(held.y + held.height).toBeLessThanOrEqual(mediaBox.y + mediaBox.height);
      });
    }
    await step('going back to loading keeps the panel still', async () => {
      await show('loading');
      await expect(boxOf(panel)).toEqual(reserved);
    });
  }
}`,...H.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. The panel reserves the block size
of its content; the test swaps a loading line for an empty state, then swaps
what the media slot holds — an \`Icon\` at its own size, an icon that fills the
box, an image that has not loaded, then a wide one and a tall one that have —
and asserts that the panel, the empty state, its media box and its heading
never move, and that the media stays inside its box.

It renders once rather than once per theme, because the geometry is read
off a single panel, and at the wide Chromatic viewport only: the strut
reserves a fixed height, which the copy outgrows once a narrow viewport
wraps it over more lines.`,...H.parameters?.docs?.description}}};const Ke=["Standard","Compact","NoResults","WithIllustration","CompactWithIllustration","MultipleActions","RequiredPropsOnly","OnATintedSurface","FillsItsContainer","InAPanel","LongCopyInGerman","LongCopyInJapanese","LongCopyInANarrowPanel","RightToLeft","LabelledMedia","HeadingLevels","InteractionTest","ZeroLayoutShift"];export{f as Compact,k as CompactWithIllustration,I as FillsItsContainer,z as HeadingLevels,R as InAPanel,V as InteractionTest,_ as LabelledMedia,N as LongCopyInANarrowPanel,v as LongCopyInGerman,O as LongCopyInJapanese,S as MultipleActions,L as NoResults,C as OnATintedSurface,A as RequiredPropsOnly,q as RightToLeft,B as Standard,T as WithIllustration,H as ZeroLayoutShift,Ke as __namedExportsOrder,je as default};
