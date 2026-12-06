import{F as P,u as re,e,H as ae,r as ne,B as l,S as Z}from"./iframe-VLuEmVV3.js";import{B as c}from"./Button-Buk2dZAu.js";import{F as ce}from"./FlexInline-CDVvGY8B.js";import{I as se}from"./Icon-DqRmO4ul.js";import{T as J}from"./Text-DgW6P3tK.js";import{I as le}from"./MagnifyingGlassIcon-DSCdVuTd.js";import{I as j}from"./CarIcon-VlOfm5Ss.js";import{I as de,a as he}from"./ReceiptIcon-C2CF7F4r.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-CBFs4HTD.js";import"./flex-Lc4JCFEW.js";import"./resolveResponsiveProps-Dg-__JCg.js";var me=P({defaultClassName:"_1uzzbmi0",variantClassNames:{size:{standard:"_1uzzbmi1",compact:"_1uzzbmi2"}},defaultVariants:{size:"standard"},compoundVariants:[]}),pe=P({defaultClassName:"_1uzzbmi3",variantClassNames:{size:{standard:"_1uzzbmi4",compact:"_1uzzbmi5"}},defaultVariants:{size:"standard"},compoundVariants:[]}),ue=P({defaultClassName:"_1uzzbmi7 _1uzzbmi6",variantClassNames:{size:{standard:"_1uzzbmi8",compact:"_1uzzbmi9"}},defaultVariants:{size:"standard"},compoundVariants:[]}),ge=P({defaultClassName:"_1uzzbmia",variantClassNames:{size:{standard:"_1uzzbmib",compact:"_1uzzbmic"}},defaultVariants:{size:"standard"},compoundVariants:[]}),ye=P({defaultClassName:"_1uzzbmie _1uzzbmid",variantClassNames:{size:{standard:"_1uzzbmif",compact:"_1uzzbmig"}},defaultVariants:{size:"standard"},compoundVariants:[]});const we={standard:{heading:"h4",weight:"bold",description:"p1",icon:"large"},compact:{heading:"4",weight:"semiBold",description:"p2",icon:"medium"}},fe=t=>typeof t=="string"&&t.trim()!=="",ve=t=>{if(!ne.isValidElement(t))return!1;const{alt:a,"aria-label":o,"aria-labelledby":n}=t.props;return[a,o,n].some(r=>fe(r))},d=({heading:t,description:a,icon:o,media:n,actions:r,headingLevel:i="h2",size:y="standard",className:p,testId:D})=>{const{Component:u,componentProps:g}=re({as:"div",className:[me({size:y}),p],odComponent:"empty-state",testId:D}),h=we[y];return e.createElement(u,{...g},n?e.createElement("div",{"aria-hidden":ve(n)?void 0:!0,className:ue({size:y})},n):null,o&&!n?e.createElement("div",{"aria-hidden":!0,className:pe({size:y})},e.createElement(se,{icon:o,size:h.icon})):null,e.createElement("div",{className:ge({size:y})},e.createElement(ae,{as:i,color:"primary",size:h.heading,weight:h.weight,wrap:"balance"},t),a?e.createElement(J,{as:"p",color:"secondary",size:h.description,wrap:"balance"},a):null),r?e.createElement("div",{className:ye({size:y})},r):null)};d.displayName="EmptyState";try{d.displayName="EmptyState",d.__docgenInfo={description:`Stands in for content that is not there: a list with no items yet, a search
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
on the page; it does not change how the heading looks.`,name:"headingLevel",required:!1,type:{name:"enum",value:[{value:'"h2"'},{value:'"h3"'},{value:'"h4"'}]}},size:{defaultValue:{value:"standard"},description:"`standard` suits a page or a large panel; `compact` suits a card, a\ntable body or a side panel.",name:"size",required:!1,type:{name:"enum",value:[{value:'"compact"'},{value:'"standard"'}]}},className:{defaultValue:null,description:`Additional class names for the root. A Vanilla Extract class that sets
\`min-block-size\` is how to reserve the block size of the content the
empty state stands in for. Sprinkles classes sit in a lower cascade
layer, so they cannot override what the component sets.`,name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:s,fn:Ee,userEvent:K,waitFor:be,within:W}=__STORYBOOK_MODULE_TEST__,xe=`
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
`,ee="inline-radio",M='[data-od-component="empty-state"]',X=["h2","h3","h4"],E="Add a vehicle",Be="Import from a file",te="An empty in-tray",Y=Ee(),Le="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='300' viewBox='0 0 600 300'%3E%3Crect width='600' height='300' rx='24' fill='lightgray'/%3E%3Ccircle cx='300' cy='150' r='90' fill='gray'/%3E%3C/svg%3E",Te="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='600' viewBox='0 0 300 600'%3E%3Crect width='300' height='600' rx='24' fill='lightgray'/%3E%3Ccircle cx='150' cy='300' r='90' fill='gray'/%3E%3C/svg%3E",$=t=>e.createElement("svg",{fill:"none",viewBox:"8 4 80 80",...t},e.createElement("path",{d:"M20 36h56l8 24v16a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V60l8-24Z",fill:"currentColor",opacity:"0.12"}),e.createElement("path",{d:"M12 60h20a4 4 0 0 1 4 4 12 12 0 0 0 24 0 4 4 0 0 1 4-4h20M20 36h56l8 24v16a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V60l8-24ZM36 22v-6M48 24V12M60 22v-6",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"2"})),De={title:"Components/Empty State",component:d,tags:["new"],parameters:{a11y:{config:{rules:[{id:"color-contrast",selector:":not(button, button *)"}]},test:"error"},docs:{description:{component:xe}}},args:{heading:"No vehicles yet",description:"Vehicles you add to your fleet appear here, with their service history and costs.",icon:j,actions:e.createElement(c,{variant:"primary"},E)},argTypes:{headingLevel:{control:ee,options:X},size:{control:ee,options:["standard","compact"]},icon:{control:!1},media:{control:!1},actions:{control:!1},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},U=(t,a)=>o=>e.createElement("div",{dir:a,lang:t,style:{hyphens:"auto"}},e.createElement(o,null)),B={},f={args:{size:"compact",actions:e.createElement(c,{size:"small",variant:"primary"},E)}},L={args:{heading:"No results for “hilux”",description:"Try a different registration, driver or supplier.",icon:le,actions:e.createElement(c,{variant:"secondary"},"Clear search")}},T={args:{icon:void 0,media:e.createElement($,null)}},C={args:{...f.args,icon:void 0,media:e.createElement($,null)}},k={args:{actions:e.createElement(e.Fragment,null,e.createElement(c,{variant:"primary"},E),e.createElement(c,{variant:"secondary"},Be))}},S={args:{description:void 0,icon:void 0,actions:void 0}},A={render:t=>e.createElement(l,{backgroundColor:"emphasisLight",borderRadius:"md"},e.createElement(d,{...t}))},z={render:t=>e.createElement(l,{borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",display:"flex",style:{blockSize:"32rem"}},e.createElement(d,{...t}))},Ce=["Vehicle","Driver","Next service","Cost to date"],G=({title:t,children:a})=>e.createElement(l,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",display:"flex",flexDirection:"column",overflow:"hidden"},e.createElement(l,{alignItems:"center",borderBottomColor:"default",borderBottomStyle:"solid",borderBottomWidth:"1",display:"flex",gap:"3",justifyContent:"space-between",paddingX:"4",paddingY:"3"},e.createElement(ae,{as:"h2",size:"4"},t)),a),I={args:{size:"compact",headingLevel:"h3",actions:e.createElement(c,{size:"small",variant:"primary"},E)},render:t=>e.createElement(Z,{space:"4"},e.createElement(G,{title:"Vehicles"},e.createElement(l,{backgroundColor:"emphasisLight",borderBottomColor:"default",borderBottomStyle:"solid",borderBottomWidth:"1",display:"flex",paddingX:"4",paddingY:"2"},Ce.map((a,o)=>e.createElement(l,{display:o<2?"block":["none","block"],flexGrow:"1",key:a,style:{flexBasis:0}},e.createElement(J,{color:"secondary",size:"2",weight:"semiBold"},a)))),e.createElement(d,{...t})),e.createElement(l,{gap:"4",style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 15rem), 1fr))"}},e.createElement(G,{title:"Upcoming services"},e.createElement(d,{...t,actions:void 0,description:"Services due in the next 30 days appear here.",heading:"Nothing due",icon:de})),e.createElement(G,{title:"Recent invoices"},e.createElement(d,{...t,actions:void 0,description:"Invoices from your suppliers appear here.",heading:"No invoices yet",icon:he}))))},Q=async t=>{const a=t.querySelector(M);await s(a).not.toBeNull();const{left:o,right:n}=a.getBoundingClientRect();for(const r of Array.from(a.querySelectorAll("*"))){const i=r.getBoundingClientRect();i.width===0&&i.height===0||(await s(i.left).toBeGreaterThanOrEqual(o-1),await s(i.right).toBeLessThanOrEqual(n+1),await s(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth+1))}},v={decorators:[U("de")],args:{heading:"Noch keine Fahrzeugwartungsverlaufsaufzeichnungen vorhanden",description:"Sobald Sie Wartungsrechnungen, Kraftstoffabrechnungen oder Telematikdaten hochladen, erscheinen die Kostenstellenzuordnungen und Fahrzeugverfügbarkeitsübersichten hier.",actions:e.createElement(e.Fragment,null,e.createElement(c,{variant:"primary"},"Wartungsrechnungen hochladen"),e.createElement(c,{variant:"secondary"},"Telematikdaten verbinden"))},play:async({canvasElement:t,step:a})=>{await a("long words wrap inside the empty state",async()=>{await Q(t)})}},R={decorators:[U("ja")],args:{heading:"車両の整備履歴はまだ登録されていません",description:"整備請求書、燃料明細、テレマティクスのデータをアップロードすると、車両ごとの費用と稼働状況がここに表示されます。",actions:e.createElement(c,{variant:"primary"},"アップロード")},play:async({canvasElement:t,step:a})=>{await a("lines break inside the empty state",async()=>{await Q(t)})}},O={decorators:[U("de")],args:{...v.args,size:"compact",headingLevel:"h3",actions:e.createElement(e.Fragment,null,e.createElement(c,{size:"small",variant:"primary"},"Wartungsrechnungen hochladen"),e.createElement(c,{size:"small",variant:"secondary"},"Telematikdaten verbinden"))},render:t=>e.createElement(l,{style:{maxInlineSize:"16rem"}},e.createElement(G,{title:"Wartungsverlauf"},e.createElement(d,{...t}))),play:async({canvasElement:t,step:a})=>{await a("long words wrap inside the empty state",async()=>{await Q(t)})}},N={decorators:[U("fa","rtl")],args:{heading:"هنوز خودرویی ندارید",description:"خودروهایی که به ناوگانتان اضافه می‌کنید، همراه با سوابق سرویس و هزینه‌ها اینجا نمایش داده می‌شوند.",actions:e.createElement(e.Fragment,null,e.createElement(c,{variant:"primary"},"افزودن خودرو"),e.createElement(c,{variant:"secondary"},"وارد کردن از فایل"))}},_={tags:["test","!autodocs"],args:{media:e.createElement($,{"aria-label":te,role:"img"})},play:async({canvasElement:t,step:a})=>{const o=W(t);await a("the named media is exposed as an image",async()=>{const n=o.getAllByRole("img",{name:te})[0];await s(n).toBeVisible(),await s(n.parentElement).not.toHaveAttribute("aria-hidden")}),await a("the media takes the place of the icon",async()=>{const n=t.querySelector(M);await s(n?.children).toHaveLength(3)})}},q={tags:["test","!autodocs"],args:{size:"compact",icon:void 0,actions:void 0},render:t=>e.createElement(Z,{dividers:!0,space:"2"},X.map(a=>e.createElement(d,{...t,headingLevel:a,key:a}))),play:async({args:t,canvasElement:a,step:o})=>{const n=W(a);await o("each level renders its own heading element",async()=>{for(const r of X){const i=n.getAllByRole("heading",{level:Number(r.charAt(1))})[0];await s(i).toHaveTextContent(t.heading)}})}},V={tags:["test","!autodocs"],args:{headingLevel:"h3",actions:e.createElement(c,{onClick:Y,variant:"primary"},E)},play:async({args:t,canvasElement:a,step:o})=>{const n=W(a),r=a.querySelector(M);Y.mockClear(),await o("renders a real heading at the given level",async()=>{const i=n.getAllByRole("heading",{level:3})[0];await s(i).toHaveTextContent(t.heading),await s(i.tagName).toBe("H3")}),await o("renders the description as a paragraph",async()=>{const i=n.getAllByText(t.description)[0];await s(i.tagName).toBe("P")}),await o("hides the decorative icon from assistive technology",async()=>{const i=r?.firstElementChild;await s(i).toHaveAttribute("aria-hidden","true"),await s(i?.querySelector("svg")).not.toBeNull()}),await o("the action is reached and fired by keyboard",async()=>{const i=n.getAllByRole("button",{name:E})[0];await K.tab(),await s(i).toHaveFocus(),await K.keyboard("{Enter}"),await s(Y).toHaveBeenCalledOnce()})}},oe="Vehicles",ke="Loading vehicles",F={loading:"Show loading",icon:"Empty, with a centred icon",filling:"Empty, with an icon that fills the box",imagePending:"Empty, image not loaded",imageWide:"Empty, wide image loaded",imageTall:"Empty, tall image loaded"},ie=Object.keys(F),Se={icon:e.createElement(se,{icon:j,size:"large"}),filling:j,imagePending:e.createElement("img",{alt:""}),imageWide:e.createElement("img",{alt:"",src:Le}),imageTall:e.createElement("img",{alt:"",src:Te})},Ae=t=>{const[a,o]=ne.useState("loading");return e.createElement(Z,{space:"4"},e.createElement(l,{"aria-label":oe,borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",display:"flex",role:"region"},e.createElement(l,{"aria-hidden":!0,paddingY:"12"},e.createElement(l,{paddingY:"12"})),a==="loading"?e.createElement(l,{alignItems:"center",display:"flex",flexGrow:"1",justifyContent:"center"},e.createElement(J,{color:"secondary"},ke)):e.createElement(d,{...t,media:Se[a]})),e.createElement(ce,{gap:"2"},ie.map(n=>e.createElement(c,{key:n,onClick:()=>o(n),size:"small",withDoubleClicks:!0,variant:n===a?"primary":"secondary"},F[n]))))},m=t=>{const{x:a,y:o,width:n,height:r}=t.getBoundingClientRect();return{x:a,y:o,width:n,height:r}},H={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{viewports:[1024]}},render:t=>e.createElement(Ae,{...t}),play:async({canvasElement:t,step:a})=>{await document.fonts.ready;const o=W(t),n=o.getAllByRole("region",{name:oe})[0],r=async u=>{await K.click(o.getAllByRole("button",{name:F[u]})[0])},i=m(n);let y,p,D;await a("the empty state fills the reserved space",async()=>{await r("icon"),await document.fonts.ready;const u=n.querySelector(M),g=u.firstElementChild.getBoundingClientRect(),h=u.lastElementChild.getBoundingClientRect(),{top:b,bottom:x}=u.getBoundingClientRect();await s(m(n)).toEqual(i),await s(Math.abs(x-b-(i.height-2))).toBeLessThan(1),await s(Math.abs(g.top-b-(x-h.bottom))).toBeLessThan(1)});for(const u of ie.filter(g=>g!=="loading"))await a(`nothing moves: ${F[u]}`,async()=>{await r(u);const g=n.querySelector(M),h=g.firstElementChild,b=W(g).getAllByRole("heading")[0],x=h.querySelector("img");x?.getAttribute("src")&&await be(()=>s(x.naturalWidth).toBeGreaterThan(0)),y??=m(g),p??=m(h),D??=m(b),await s(m(n)).toEqual(i),await s(m(g)).toEqual(y),await s(m(h)).toEqual(p),await s(m(b)).toEqual(D);const w=m(h.firstElementChild);await s(w.x).toBeGreaterThanOrEqual(p.x),await s(w.y).toBeGreaterThanOrEqual(p.y),await s(w.x+w.width).toBeLessThanOrEqual(p.x+p.width),await s(w.y+w.height).toBeLessThanOrEqual(p.y+p.height)});await a("going back to loading keeps the panel still",async()=>{await r("loading"),await s(m(n)).toEqual(i)})}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:"{}",...B.parameters?.docs?.source},description:{story:`The full set: an icon in its tile, the heading, a description and one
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
}`,...T.parameters?.docs?.source},description:{story:"An illustration goes in `media` and takes the icon's place. An `<img>` or\n`<svg>` is fitted to the media box and keeps its proportions. With no\naccessible name it is decorative, so assistive technology skips it.",...T.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...Compact.args,
    icon: undefined,
    media: <Illustration />
  }
}`,...C.parameters?.docs?.source},description:{story:"`compact` with an illustration: the media box is a step smaller, and the\nrest follows the compact scale.",...C.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    actions: <>
                <Button variant="primary">{ADD_VEHICLE_LABEL}</Button>
                <Button variant="secondary">{IMPORT_LABEL}</Button>
            </>
  }
}`,...k.parameters?.docs?.source},description:{story:`Two actions, the primary one first. They sit side by side while they fit
and stack at one shared width on a narrow screen.`,...k.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    description: undefined,
    icon: undefined,
    actions: undefined
  }
}`,...S.parameters?.docs?.source},description:{story:"Only `heading` is required. Everything else is left out, not left blank.\nOn its own the heading reads as a title, so give it an icon or a\ndescription wherever there is room.",...S.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <Box backgroundColor="emphasisLight" borderRadius="md">
            <EmptyState {...args} />
        </Box>
}`,...A.parameters?.docs?.source},description:{story:`On a tinted surface the icon's tile stays a step darker than what it sits
on, so it still reads as a tile.`,...A.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: args => <Box borderColor="default" borderRadius="md" borderStyle="solid" borderWidth="1" display="flex" style={{
    blockSize: '32rem'
  }}>
            <EmptyState {...args} />
        </Box>
}`,...z.parameters?.docs?.source},description:{story:`In a container that already has a block size, the empty state fills it and
centres itself, so the page does not move when content gives way to it. A
flex or grid container stretches it by default.`,...z.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source},description:{story:"Where it is most often met: the body of a table with nothing to list, and\nthe cards of a dashboard under it. Cards in a row share one anatomy, so\ntheir icons and headings line up. `compact` is used throughout, and\n`headingLevel` follows each panel's own heading.",...I.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
side.`,...v.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source},description:{story:`Japanese has no spaces to break on. Lines still break between characters
and stay inside the empty state.`,...R.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source},description:{story:"The hardest case: `compact`, long German copy and two actions in a card a\nside panel wide. The copy breaks inside the card and the actions stack.",...O.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  decorators: [inLanguage('fa', 'rtl')],
  args: {
    heading: 'هنوز خودرویی ندارید',
    description: 'خودروهایی که به ناوگانتان اضافه می‌کنید، همراه با سوابق سرویس و هزینه‌ها اینجا نمایش داده می‌شوند.',
    actions: <>
                <Button variant="primary">افزودن خودرو</Button>
                <Button variant="secondary">وارد کردن از فایل</Button>
            </>
  }
}`,...N.parameters?.docs?.source},description:{story:`Right to left. The copy is centred either way, and the primary action
leads from the right.`,...N.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
passed.`,..._.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:"`headingLevel` sets the element so the empty state fits the page's outline.\nAll three look the same.",...q.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
wraps it over more lines.`,...H.parameters?.docs?.description}}};const Ge=["Standard","Compact","NoResults","WithIllustration","CompactWithIllustration","MultipleActions","RequiredPropsOnly","OnATintedSurface","FillsItsContainer","InAPanel","LongCopyInGerman","LongCopyInJapanese","LongCopyInANarrowPanel","RightToLeft","LabelledMedia","HeadingLevels","InteractionTest","ZeroLayoutShift"];export{f as Compact,C as CompactWithIllustration,z as FillsItsContainer,q as HeadingLevels,I as InAPanel,V as InteractionTest,_ as LabelledMedia,O as LongCopyInANarrowPanel,v as LongCopyInGerman,R as LongCopyInJapanese,k as MultipleActions,L as NoResults,A as OnATintedSurface,S as RequiredPropsOnly,N as RightToLeft,B as Standard,T as WithIllustration,H as ZeroLayoutShift,Ge as __namedExportsOrder,De as default};
