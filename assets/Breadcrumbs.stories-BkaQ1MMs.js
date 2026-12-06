import{F as M,r as V,u as P,e,m as Y,S as _,H as ce}from"./iframe-VLuEmVV3.js";import{B as j}from"./Button-Buk2dZAu.js";import{I as Q}from"./Icon-DqRmO4ul.js";import{T as de}from"./Text-DgW6P3tK.js";import{E as me}from"./Positioner-BpMEzzSl.js";import{f as J}from"./TextLink.css-C8LqJEON.js";import{r as ue}from"./Tooltip.css-Q7SatDyY.js";import{u as he}from"./useTooltip-h7jL05lf.js";import{I as X}from"./CaretRightIcon-CZdIVsI7.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-CBFs4HTD.js";import"./resolveResponsiveProps-Dg-__JCg.js";import"./Portal-DH3SdGg9.js";import"./index-BUdZdFnn.js";import"./index-CDvSFNuL.js";var pe=M({defaultClassName:"kh69qf0",variantClassNames:{size:{large:"kh69qf1",small:"kh69qf2"}},defaultVariants:{size:"large"},compoundVariants:[]}),be=M({defaultClassName:"kh69qf3",variantClassNames:{size:{large:"kh69qf4",small:"kh69qf5"}},defaultVariants:{size:"large"},compoundVariants:[]}),ge="kh69qf6",we="kh69qf7",Z=M({defaultClassName:"kh69qf8",variantClassNames:{kind:{link:"kh69qf9",text:"kh69qfa"}},defaultVariants:{kind:"text"},compoundVariants:[]}),fe="_5ax1bk6 _5ax1bkb _5ax1bk8";const ee="/",te=V.createContext(ee),u=({size:t="large",children:o,separator:i=ee,"aria-label":l="Breadcrumb",className:n,testId:s})=>{const{Component:c,componentProps:d}=P({as:"nav","aria-label":l,className:[pe({size:t}),n],odComponent:"breadcrumbs",testId:s});return e.createElement(c,{...d},e.createElement("ol",{className:be({size:t})},e.createElement(te.Provider,{value:i},o)))};u.displayName="Breadcrumbs";const ye=(t,o)=>{const[i,l]=V.useState(null);return V.useEffect(()=>{const n=t.current;if(!n||typeof ResizeObserver>"u")return;const s=()=>{n!==n.ownerDocument.activeElement&&l(n.scrollWidth>n.clientWidth?n.textContent:null)},c=new ResizeObserver(s);c.observe(n);const d=new MutationObserver(s);d.observe(n,{characterData:!0,childList:!0,subtree:!0});const m=n.ownerDocument.fonts;return m?.addEventListener("loadingdone",s),n.addEventListener("blur",s),()=>{c.disconnect(),d.disconnect(),m?.removeEventListener("loadingdone",s),n.removeEventListener("blur",s)}},[t,o]),i},ve=t=>{t.key==="Enter"&&(t.preventDefault(),t.currentTarget.click())},a=({href:t,current:o=!1,children:i,onClick:l,className:n,testId:s})=>{const c=V.useContext(te),d=!o&&(t!==void 0||l!==void 0),m=d&&t===void 0,{PositionedTooltip:w,triggerRef:G,triggerProps:ne}=he({}),U=ye(G,d),O=U!==null,{Component:se,componentProps:oe}=P({as:"li",className:[ge,n],odComponent:"breadcrumb-item",testId:s}),{Component:ie,componentProps:le}=P(d?{as:"a",className:[Z({kind:"link"}),J],href:t,onClick:l,...m&&{onKeyDown:ve,role:"link",tabIndex:0}}:{as:"span","aria-current":o?"page":void 0,className:[Z({kind:"text"}),J],tabIndex:O?0:void 0});return e.createElement(se,{...oe,...Y({current:o})},e.createElement(ie,{...le,...O&&ne,...Y({truncated:O}),ref:G},d?e.createElement("span",{className:fe},i):i),e.createElement("span",{"aria-hidden":"true",className:we},c),O?e.createElement(w,{alignment:me.BOTTOM_LEFT,className:ue,label:U}):null)};a.displayName="BreadcrumbItem";try{u.displayName="Breadcrumbs",u.__docgenInfo={description:`Breadcrumbs show where a page sits in a hierarchy and link back to each of
its ancestors.

The current page is the emphasis: body ink and a heavier weight. Link
crumbs take TextLink's quieter linked-text appearance
(\`variant="secondary"\`), underlined in every state, so they read as links
without relying on colour and without outweighing the current page.

Every label shows in full. A trail that does not fit wraps onto another
row; it never squeezes its crumbs. Only a crumb longer than a whole row
truncates, with an ellipsis at the end of that row, and then a tooltip
gives the full label on hover, on keyboard focus and on tap. A plain-text
crumb, the current page included, takes focus only while it is truncated,
so it adds no tab stop when it fits.

An icon separator is mirrored in a right-to-left trail.`,displayName:"Breadcrumbs",props:{size:{defaultValue:{value:"large"},description:"Breadcrumb size.",name:"size",required:!1,type:{name:"enum",value:[{value:'"small"'},{value:'"large"'}]}},children:{defaultValue:null,description:"Breadcrumb items (`BreadcrumbItem` elements).",name:"children",required:!0,type:{name:"ReactNode"}},separator:{defaultValue:{value:"/"},description:`Custom separator between crumbs. Decorative: it is hidden from assistive
technology.`,name:"separator",required:!1,type:{name:"ReactNode"}},"aria-label":{defaultValue:{value:"Breadcrumb"},description:`Accessible label for the nav landmark. Pass a translated label in a
localised product.`,name:"aria-label",required:!1,type:{name:"string"}},className:{defaultValue:null,description:"Additional class names merged after the component's own styles.",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}try{a.displayName="BreadcrumbItem",a.__docgenInfo={description:`One crumb in a \`Breadcrumbs\` trail: a link to an ancestor page, or the
current page as plain text. A crumb longer than a whole row truncates and
gives its full label in a tooltip; a plain-text crumb is focusable only
while it is truncated, so a keyboard user can reach that tooltip.`,displayName:"BreadcrumbItem",props:{href:{defaultValue:null,description:"Link target. Leave it out, and set `current`, for the current page.",name:"href",required:!1,type:{name:"string"}},current:{defaultValue:{value:"false"},description:'Marks this crumb as the current page (rendered as text,\n`aria-current="page"`). Nothing infers it from position: set it on the\nlast crumb.',name:"current",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"Crumb label: text, or other inline content that is not interactive.",name:"children",required:!0,type:{name:"ReactNode"}},onClick:{defaultValue:null,description:"Click handler (for router integration instead of `href`). Pass `href`\nas well where you can, so the crumb stays a real link that opens in a new\ntab and can be copied; with `onClick` alone it is still exposed as a\nlink and activates on Enter.",name:"onClick",required:!1,type:{name:"MouseEventHandler<HTMLAnchorElement>"}},className:{defaultValue:null,description:"Additional class names merged after the component's own styles.",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:r,fn:ke,userEvent:p,waitFor:b}=__STORYBOOK_MODULE_TEST__,Be=`
Breadcrumbs show where a page sits in a hierarchy and link back to each of its
ancestors. Put the trail above the page heading.

## Anatomy

A \`nav\` landmark holding an ordered list. Each \`BreadcrumbItem\` is a link to an
ancestor, except the one marked \`current\`: that is plain text carrying
\`aria-current="page"\`. A crumb with neither \`href\` nor \`onClick\` is plain text
too, for a level that has no page of its own.

Separators are decorative and hidden from assistive technology. The default is
a slash; pass \`separator\` for anything else.

## Hierarchy

The current page is where the eye lands: body ink and a heavier weight. Links
take TextLink's quieter linked-text appearance (\`variant="secondary"\`): body
ink at regular weight, underlined in every state, so they do not rely on
colour to stand apart from plain text, and the underline takes the link
colour on hover. A level with no page of its own is plain and quieter still.
Separators are the quietest of all.

Above a page heading, use the small size and let the heading name the page in
its own words, so the heading and the current crumb do not say the same thing
twice.

## Every label in full

A trail that does not fit wraps onto another row. It never squeezes its
crumbs, so no label is cut down to a letter or two. A row that wraps starts
on a label, and its separator stays at the end of the row above.

Only a crumb longer than a whole row truncates, with an ellipsis at the end
of that row. A tooltip then gives the full label on hover, on keyboard focus
and on tap. A crumb that is plain text, the current page included, takes
focus only while it is truncated: it is a tab stop when there is more to read
and none when it fits.

Every crumb reserves 24px of height, so a link stays a usable target and
wrapped rows keep an even rhythm. A deep trail takes several rows on a narrow
screen: pass the levels that help the reader, not every level there is.

A label that truncates keeps a whole row, so lead it with the words that tell
it apart.

In a right-to-left trail an icon separator is mirrored, so a chevron points
the way the trail reads.

## Routing

Pass \`href\` so the crumb is a real link, and add \`onClick\` to hand the
navigation to your router. With \`onClick\` alone the crumb is still exposed as a
link and activates on Enter, but it cannot be opened in a new tab.

## Localisation

The component holds no copy of its own. Crumb text is children, and
\`aria-label\` names the landmark: it defaults to "Breadcrumb", so pass a
translated label in a localised product.
`,ae={inlineSize:"320px",maxInlineSize:"100%"},h=ke(),$=t=>{t.preventDefault(),h(t)},Ee=e.createElement(e.Fragment,null,e.createElement(a,{href:"#home"},"Home"),e.createElement(a,{href:"#fleet"},"Fleet"),e.createElement(a,{href:"#vehicles"},"Vehicles"),e.createElement(a,{current:!0},"ABC-123")),F=e.createElement(e.Fragment,null,e.createElement(a,{href:"#home"},"Home"),e.createElement(a,{href:"#fleet"},"Fleet management"),e.createElement(a,{href:"#vehicles"},"Vehicles"),e.createElement(a,{href:"#abc-123"},"ABC-123"),e.createElement(a,{href:"#history"},"Service and repair history"),e.createElement(a,{current:!0},"Invoice 522698")),We={title:"Components/Breadcrumbs",component:u,subcomponents:{BreadcrumbItem:a},tags:["new"],parameters:{a11y:{test:"error"},docs:{description:{component:Be}}},args:{"aria-label":"Breadcrumb",children:Ee,size:"large"},argTypes:{children:{control:!1},separator:{control:!1},size:{control:"inline-radio",options:["large","small"]},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},z=t=>t.scrollWidth>t.clientWidth,K=()=>new Promise(t=>{requestAnimationFrame(()=>requestAnimationFrame(()=>t()))}),W=t=>e.createElement("div",{style:ae},e.createElement(u,{...t})),q={},f={args:{size:"small"}},y={args:{children:e.createElement(e.Fragment,null,e.createElement(a,{href:"#home"},"Home"),e.createElement(a,null,"Reports"),e.createElement(a,{current:!0},"Fuel spend"))}},v={args:{children:e.createElement(e.Fragment,null,e.createElement(a,{href:"#vehicles"},"Vehicles"),e.createElement(a,{current:!0},"ABC-123"))}},k={args:{separator:e.createElement(Q,{icon:X,size:"small"})},render:t=>e.createElement(_,{space:"3"},e.createElement(u,{...t}),e.createElement(u,{...t,"aria-label":"Breadcrumb, small",size:"small"}))},B={play:async({canvas:t})=>{for(const o of t.getAllByRole("link",{name:"Fleet"}))o.firstElementChild?.setAttribute("data-hover","")}},Ce=async({canvas:t,step:o})=>{const i=t.getAllByRole("link",{name:"Vehicles"})[0],l=t.getAllByRole("link",{name:"ABC-123"})[0];await o("moves focus along the trail with Tab",async()=>{i.focus(),await p.tab(),await r(l).toHaveFocus(),await r(getComputedStyle(l).outlineStyle).toBe("solid")})},g={args:{children:F},render:W,tags:["skip-themes"],play:Ce},E={...g,args:{children:F,size:"small"}},C={args:{children:F}},A={args:{"aria-label":"Brotkrumennavigation",children:e.createElement(e.Fragment,null,e.createElement(a,{href:"#start"},"Startseite"),e.createElement(a,{href:"#verwaltung"},"Fahrzeugverwaltung"),e.createElement(a,{href:"#historie"},"Wartungs- und Reparaturhistorie"),e.createElement(a,{current:!0},"Kraftfahrzeughaftpflichtversicherung"))}},x={args:{"aria-label":"パンくずリスト",children:e.createElement(e.Fragment,null,e.createElement(a,{href:"#home"},"ホーム"),e.createElement(a,{href:"#vehicles"},"車両管理とメンテナンス"),e.createElement(a,{href:"#history"},"整備・修理履歴の一覧"),e.createElement(a,{current:!0},"請求書の詳細情報を表示しています")),size:"small"}},N="ABC-123 service and repair history, with the trailer it tows",Ae='[role="tooltip"]',T={args:{children:e.createElement(e.Fragment,null,e.createElement(a,{href:"#home"},"Home"),e.createElement(a,{href:"#vehicles"},"Vehicles"),e.createElement(a,{current:!0},N))},render:W,tags:["skip-themes"],play:async({canvas:t,canvasElement:o,step:i})=>{await o.ownerDocument.fonts.ready,await K();const l=t.getAllByRole("link",{name:"Home"})[0],n=t.getAllByRole("link",{name:"Vehicles"})[0],s=t.getAllByText(N)[0],c=()=>o.ownerDocument.querySelector(Ae),d=async()=>{n.focus(),await p.tab(),await r(s).toHaveFocus()};await i("truncates only the crumb longer than a row",async()=>{await r(z(s)).toBe(!0),await r(getComputedStyle(s).textOverflow).toBe("ellipsis"),await r(z(l)).toBe(!1),await r(z(n)).toBe(!1),await r(l).not.toHaveAttribute("data-truncated")}),await i("gives the truncated crumb the whole row",async()=>{const m=t.getAllByRole("list")[0];await r(s.getBoundingClientRect().width).toBeCloseTo(m.getBoundingClientRect().width,0)}),await i("makes the truncated plain crumb a tab stop",async()=>{await b(()=>r(s).toHaveAttribute("tabindex","0")),await r(s).toHaveAttribute("data-truncated"),await r(s).toHaveAttribute("aria-current","page")}),await i("gives the full label in a tooltip on focus",async()=>{await d(),await r(getComputedStyle(s).outlineStyle).toBe("solid");const m=await b(()=>{const w=c();if(!w)throw new Error("no tooltip yet");return w});await r(m).toHaveTextContent(N),await b(()=>r(s).toHaveAttribute("aria-describedby",m.id))}),await i("closes the tooltip when focus leaves",async()=>{s.blur(),await b(()=>r(s).not.toHaveAttribute("aria-describedby")),await r(s).toHaveAttribute("tabindex","0")}),await i("ends focused, with the tooltip open",async()=>{await d(),await b(()=>r(s).toHaveAttribute("aria-describedby"))})}},xe=e.createElement(e.Fragment,null,e.createElement(a,{href:"#home"},"خانه"),e.createElement(a,{href:"#fleet"},"ناوگان"),e.createElement(a,{href:"#vehicles"},"خودروها"),e.createElement(a,{current:!0},"ABC-123")),I={args:{"aria-label":"مسیر ناوبری",children:xe},render:t=>e.createElement("div",{dir:"rtl",lang:"fa"},e.createElement(_,{space:"6"},e.createElement(u,{...t}),e.createElement(u,{...t,"aria-label":"مسیر ناوبری با پیکان",separator:e.createElement(Q,{icon:X,size:"small"})})))},R={args:{children:F,size:"small"},render:t=>e.createElement(_,{space:"3"},e.createElement(u,{...t}),e.createElement(_,{space:"1"},e.createElement(ce,{as:"h1",size:"7"},"Brake service and front tyres"),e.createElement(de,{as:"p",color:"secondary",size:"3"},"Issued 14 March 2026 · Paid")),e.createElement("div",null,e.createElement(j,{size:"small"},"Download invoice")))},H={args:{children:e.createElement(e.Fragment,null,e.createElement(a,{href:"#home",onClick:t=>{t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||(t.preventDefault(),h(t))}},"Home"),e.createElement(a,{onClick:h},"Vehicles"),e.createElement(a,{current:!0},"ABC-123"))}},D={args:{children:e.createElement(e.Fragment,null,e.createElement(a,{href:"#home",onClick:$},"Home"),e.createElement(a,{onClick:h},"Vehicles"),e.createElement(a,{current:!0,href:"#abc-123",onClick:$},"ABC-123"))},tags:["test","!autodocs","skip-themes"],play:async({canvas:t,step:o})=>{h.mockClear();const i=t.getAllByRole("navigation",{name:"Breadcrumb"})[0],l=t.getAllByRole("listitem");await o("exposes a labelled landmark and an ordered list",async()=>{await r(i).toBeVisible(),await r(t.getAllByRole("list")[0].tagName).toBe("OL"),await r(l).toHaveLength(3)}),await o("renders the current page as text, not a link",async()=>{const n=t.getAllByText("ABC-123")[0];await r(n).toHaveAttribute("aria-current","page"),await r(n.closest("a")).toBeNull(),await r(t.getAllByRole("link")).toHaveLength(2),await K(),await r(n).not.toHaveAttribute("tabindex"),await r(n).not.toHaveAttribute("data-truncated"),await p.click(n),await r(h).not.toHaveBeenCalled()}),await o("hides every separator from assistive technology",async()=>{for(const n of l)await r(n.lastElementChild).toHaveAttribute("aria-hidden","true");await r(l[0].lastElementChild).toBeVisible(),await r(l[2].lastElementChild).not.toBeVisible()}),await o("calls onClick when a crumb is clicked",async()=>{await p.click(t.getAllByRole("link",{name:"Home"})[0]),await r(h).toHaveBeenCalledTimes(1)}),await o("reaches an onClick-only crumb by keyboard",async()=>{const n=t.getAllByRole("link",{name:"Home"})[0],s=t.getAllByRole("link",{name:"Vehicles"})[0];n.focus(),await p.tab(),await r(s).toHaveFocus(),await p.keyboard("{Enter}"),await r(h).toHaveBeenCalledTimes(2)})}},Te=24,S={args:{children:F},render:W,tags:["test","!autodocs","skip-themes"],play:async({canvas:t,canvasElement:o,step:i})=>{await o.ownerDocument.fonts.ready,await K();const l=t.getAllByRole("navigation")[0],n=t.getAllByRole("listitem"),s=n.map(c=>c.firstElementChild);await i("wraps onto more than one row",async()=>{const c=n.map(d=>d.getBoundingClientRect().top);await r(new Set(c).size).toBeGreaterThan(1)}),await i("shows every label in full",async()=>{for(const c of s)await r(z(c)).toBe(!1),await r(c).not.toHaveAttribute("data-truncated")}),await i("stays inside its column",async()=>{await r(l.scrollWidth).toBeLessThanOrEqual(l.clientWidth)}),await i("starts every row on a label",async()=>{const{left:c}=l.getBoundingClientRect();for(const[d,m]of n.entries())(d===0||m.getBoundingClientRect().top>n[d-1].getBoundingClientRect().top)&&await r(s[d].getBoundingClientRect().left).toBeCloseTo(c,0)}),await i("keeps every link a full-size target",async()=>{for(const c of t.getAllByRole("link"))await r(c.getBoundingClientRect().height).toBeGreaterThanOrEqual(Te)})}},re="Open the invoice",Ie=()=>{const[t,o]=V.useState(!1);return e.createElement(_,{space:"4"},e.createElement("div",{style:ae},e.createElement(u,null,e.createElement(a,{href:"#home"},"Home"),t?e.createElement(a,{href:"#history"},N):e.createElement(a,{current:!0},"Vehicles"),t?e.createElement(a,{current:!0},"Invoice"):null)),e.createElement("div",null,e.createElement(j,{onClick:()=>o(!0),size:"small"},re)))},L={render:()=>e.createElement(Ie,null),tags:["test","!autodocs","skip-themes"],play:async({canvas:t,canvasElement:o,step:i})=>{await o.ownerDocument.fonts.ready,await K(),await i("a crumb that fits is not marked truncated",async()=>{await r(t.getAllByText("Vehicles")[0]).not.toHaveAttribute("data-truncated")}),await i("the link that replaces it is measured and marked truncated",async()=>{await p.click(t.getAllByRole("button",{name:re})[0]);const l=t.getAllByRole("link",{name:N})[0];await r(z(l)).toBe(!0),await b(()=>r(l).toHaveAttribute("data-truncated"))})}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:"{}",...q.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small'
  }
}`,...f.parameters?.docs?.source},description:{story:"The smaller size, for dense screens. Both sizes reserve the same height.",...f.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <BreadcrumbItem href="#home">Home</BreadcrumbItem>
                <BreadcrumbItem>Reports</BreadcrumbItem>
                <BreadcrumbItem current>Fuel spend</BreadcrumbItem>
            </>
  }
}`,...y.parameters?.docs?.source},description:{story:`The three things a crumb can be: a link to an ancestor, plain text for a
level with no page of its own, and the current page.`,...y.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <BreadcrumbItem href="#vehicles">Vehicles</BreadcrumbItem>
                <BreadcrumbItem current>ABC-123</BreadcrumbItem>
            </>
  }
}`,...v.parameters?.docs?.source},description:{story:"The least a trail holds: one ancestor and the current page.",...v.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    separator: <Icon icon={CaretRightIcon} size="small" />
  },
  render: args => <Stack space="3">
            <Breadcrumbs {...args} />
            {/* Two landmarks on one page need a name each. */}
            <Breadcrumbs {...args} aria-label="Breadcrumb, small" size="small" />
        </Stack>
}`,...k.parameters?.docs?.source},description:{story:`Any node can stand in for the slash, here an icon at both sizes. It stays
hidden from screen readers, and the trail keeps the same rhythm.`,...k.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    for (const link of canvas.getAllByRole('link', {
      name: 'Fleet'
    })) {
      link.firstElementChild?.setAttribute('data-hover', '');
    }
  }
}`,...B.parameters?.docs?.source},description:{story:"A link under the pointer: its underline takes the link colour. `:hover`\ncannot be set from an arg, so the story sets `data-hover`, the attribute\nOverdrive's shared hover selector already matches.",...B.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: longTrail
  },
  render: renderInNarrowColumn,
  // Drives focus in the canvas, so it opts out of the Chromatic decorator
  // that renders a story once per theme.
  tags: ['skip-themes'],
  play: playKeyboardFocus
}`,...g.parameters?.docs?.source},description:{story:`Keyboard focus in a trail that wraps, here in a 320px column. The ring
belongs to one crumb: it stays clear of the separators beside it and of the
rows above and below. The story ends with a link focused.`,...g.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  ...KeyboardFocus,
  args: {
    children: longTrail,
    size: 'small'
  }
}`,...E.parameters?.docs?.source},description:{story:"The same at the small size, where the rows sit closer.",...E.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    children: longTrail
  }
}`,...C.parameters?.docs?.source},description:{story:`Six levels: the densest a trail gets. Where it fits it is one row. On a
narrow screen it wraps onto more rows and every label shows in full. A row
starts on a label; its separator stays at the end of the row above.`,...C.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Brotkrumennavigation',
    children: <>
                <BreadcrumbItem href="#start">Startseite</BreadcrumbItem>
                <BreadcrumbItem href="#verwaltung">
                    Fahrzeugverwaltung
                </BreadcrumbItem>
                <BreadcrumbItem href="#historie">
                    Wartungs- und Reparaturhistorie
                </BreadcrumbItem>
                <BreadcrumbItem current>
                    Kraftfahrzeughaftpflichtversicherung
                </BreadcrumbItem>
            </>
  }
}`,...A.parameters?.docs?.source},description:{story:"German compounds: on a narrow screen they wrap as whole labels.",...A.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'パンくずリスト',
    children: <>
                <BreadcrumbItem href="#home">ホーム</BreadcrumbItem>
                <BreadcrumbItem href="#vehicles">
                    車両管理とメンテナンス
                </BreadcrumbItem>
                <BreadcrumbItem href="#history">
                    整備・修理履歴の一覧
                </BreadcrumbItem>
                <BreadcrumbItem current>
                    請求書の詳細情報を表示しています
                </BreadcrumbItem>
            </>,
    size: 'small'
  }
}`,...x.parameters?.docs?.source},description:{story:`Japanese has no spaces to break on. The small size wraps between crumbs
and keeps every label whole.`,...x.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <BreadcrumbItem href="#home">Home</BreadcrumbItem>
                <BreadcrumbItem href="#vehicles">Vehicles</BreadcrumbItem>
                <BreadcrumbItem current>{VERY_LONG_LABEL}</BreadcrumbItem>
            </>
  },
  render: renderInNarrowColumn,
  // Measures crumbs in the canvas, so it opts out of the Chromatic
  // decorator that renders a story once per theme. Storybook reads tags
  // from the source, so they stay literal.
  // eslint-disable-next-line sonarjs/no-duplicate-string
  tags: ['skip-themes'],
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    // Widths are measured, so the web font has to be in.
    await canvasElement.ownerDocument.fonts.ready;
    // And every crumb has been measured before its flag is read.
    await crumbsMeasured();
    const home = canvas.getAllByRole('link', {
      name: 'Home'
    })[0];
    const vehicles = canvas.getAllByRole('link', {
      name: 'Vehicles'
    })[0];
    const current = canvas.getAllByText(VERY_LONG_LABEL)[0];
    const tooltipIn = () => canvasElement.ownerDocument.querySelector(TOOLTIP);
    const focusTheTruncatedCrumb = async () => {
      vehicles.focus();
      await userEvent.tab();
      await expect(current).toHaveFocus();
    };
    await step('truncates only the crumb longer than a row', async () => {
      await expect(isTruncated(current)).toBe(true);
      await expect(getComputedStyle(current).textOverflow).toBe('ellipsis');
      await expect(isTruncated(home)).toBe(false);
      await expect(isTruncated(vehicles)).toBe(false);
      await expect(home).not.toHaveAttribute('data-truncated');
    });
    await step('gives the truncated crumb the whole row', async () => {
      const list = canvas.getAllByRole('list')[0];
      await expect(current.getBoundingClientRect().width).toBeCloseTo(list.getBoundingClientRect().width, 0);
    });
    await step('makes the truncated plain crumb a tab stop', async () => {
      await waitFor(() => expect(current).toHaveAttribute('tabindex', '0'));
      await expect(current).toHaveAttribute('data-truncated');
      await expect(current).toHaveAttribute('aria-current', 'page');
    });
    await step('gives the full label in a tooltip on focus', async () => {
      await focusTheTruncatedCrumb();
      await expect(getComputedStyle(current).outlineStyle).toBe('solid');
      const tooltip = await waitFor(() => {
        const found = tooltipIn();
        if (!found) throw new Error('no tooltip yet');
        return found;
      });
      await expect(tooltip).toHaveTextContent(VERY_LONG_LABEL);
      await waitFor(() => expect(current).toHaveAttribute('aria-describedby', tooltip.id));
    });
    await step('closes the tooltip when focus leaves', async () => {
      current.blur();
      await waitFor(() => expect(current).not.toHaveAttribute('aria-describedby'));
      // Still truncated, so still a tab stop.
      await expect(current).toHaveAttribute('tabindex', '0');
    });
    await step('ends focused, with the tooltip open', async () => {
      await focusTheTruncatedCrumb();
      await waitFor(() => expect(current).toHaveAttribute('aria-describedby'));
    });
  }
}`,...T.parameters?.docs?.source},description:{story:`The one case that truncates: a label longer than a whole row, here in a
320px column. It keeps the full row, ends in an ellipsis, and gives its
full label in a tooltip on hover, on keyboard focus and on tap. A
plain-text crumb becomes a tab stop while it is truncated, so the keyboard
can reach that tooltip. The story ends with the crumb focused and the
tooltip open.`,...T.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'مسیر ناوبری',
    children: PERSIAN_TRAIL
  },
  render: args => <div dir="rtl" lang="fa">
            <Stack space="6">
                <Breadcrumbs {...args} />
                {/* Two landmarks on one page need a name each. */}
                <Breadcrumbs {...args} aria-label="مسیر ناوبری با پیکان" separator={<Icon icon={CaretRightIcon} size="small" />} />
            </Stack>
        </div>
}`,...I.parameters?.docs?.source},description:{story:`Right to left. The trail is laid out with logical properties only, so it
starts on the right and each separator still trails its crumb. An icon
separator is mirrored, so a chevron points the way the trail reads. A slash
is left as the font draws it.`,...I.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    children: longTrail,
    size: 'small'
  },
  render: args => <Stack space="3">
            <Breadcrumbs {...args} />
            <Stack space="1">
                <Heading as="h1" size="7">
                    Brake service and front tyres
                </Heading>
                <Text as="p" color="secondary" size="3">
                    Issued 14 March 2026 · Paid
                </Text>
            </Stack>
            <div>
                <Button size="small">Download invoice</Button>
            </div>
        </Stack>
}`,...R.parameters?.docs?.source},description:{story:`Where a trail lives, at its densest: six levels above a page heading, a
clear step away from it. The small size keeps the trail a navigation layer
and leaves the heading in charge. The heading names the page in its own
words, so it does not repeat the current crumb.`,...R.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <BreadcrumbItem href="#home" onClick={event => {
        // Leave modified clicks to the browser, so the crumb
        // still opens in a new tab or window.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
          return;
        }
        event.preventDefault();
        onCrumbClick(event);
      }}>
                    Home
                </BreadcrumbItem>
                <BreadcrumbItem onClick={onCrumbClick}>Vehicles</BreadcrumbItem>
                <BreadcrumbItem current>ABC-123</BreadcrumbItem>
            </>
  }
}`,...H.parameters?.docs?.source},description:{story:"Router integration. The first crumb keeps its `href` and lets `onClick` take\nover plain clicks, leaving modified ones to the browser; the second has\n`onClick` alone, so it is given the link role and a tab stop.",...H.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <BreadcrumbItem href="#home" onClick={navigate}>
                    Home
                </BreadcrumbItem>
                <BreadcrumbItem onClick={onCrumbClick}>Vehicles</BreadcrumbItem>
                {/* \`current\` wins over a link target left on the crumb. */}
                <BreadcrumbItem current href="#abc-123" onClick={navigate}>
                    ABC-123
                </BreadcrumbItem>
            </>
  },
  // A fixture for the play function, not a usage example, so it stays out
  // of the docs. It counts every crumb in the canvas, so it also opts out
  // of the Chromatic decorator that renders a story once per theme.
  tags: ['test', '!autodocs', 'skip-themes'],
  play: async ({
    canvas,
    step
  }) => {
    onCrumbClick.mockClear();
    const nav = canvas.getAllByRole('navigation', {
      name: 'Breadcrumb'
    })[0];
    const items = canvas.getAllByRole('listitem');
    await step('exposes a labelled landmark and an ordered list', async () => {
      await expect(nav).toBeVisible();
      await expect(canvas.getAllByRole('list')[0].tagName).toBe('OL');
      await expect(items).toHaveLength(3);
    });
    await step('renders the current page as text, not a link', async () => {
      const current = canvas.getAllByText('ABC-123')[0];
      await expect(current).toHaveAttribute('aria-current', 'page');
      await expect(current.closest('a')).toBeNull();
      await expect(canvas.getAllByRole('link')).toHaveLength(2);
      // It fits, so once it has been measured it is still no tab stop.
      await crumbsMeasured();
      await expect(current).not.toHaveAttribute('tabindex');
      await expect(current).not.toHaveAttribute('data-truncated');
      await userEvent.click(current);
      await expect(onCrumbClick).not.toHaveBeenCalled();
    });
    await step('hides every separator from assistive technology', async () => {
      for (const item of items) {
        await expect(item.lastElementChild).toHaveAttribute('aria-hidden', 'true');
      }
      // A separator trails its crumb; the last is not drawn at all.
      await expect(items[0].lastElementChild).toBeVisible();
      await expect(items[2].lastElementChild).not.toBeVisible();
    });
    await step('calls onClick when a crumb is clicked', async () => {
      await userEvent.click(canvas.getAllByRole('link', {
        name: 'Home'
      })[0]);
      await expect(onCrumbClick).toHaveBeenCalledTimes(1);
    });
    await step('reaches an onClick-only crumb by keyboard', async () => {
      const home = canvas.getAllByRole('link', {
        name: 'Home'
      })[0];
      const vehicles = canvas.getAllByRole('link', {
        name: 'Vehicles'
      })[0];
      home.focus();
      await userEvent.tab();
      await expect(vehicles).toHaveFocus();
      await userEvent.keyboard('{Enter}');
      await expect(onCrumbClick).toHaveBeenCalledTimes(2);
    });
  }
}`,...D.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    children: longTrail
  },
  render: renderInNarrowColumn,
  // Measures every crumb in the canvas, so it opts out of the Chromatic
  // decorator that renders a story once per theme. Test-only: it shows
  // nothing the Long Trail story does not.
  tags: ['test', '!autodocs', 'skip-themes'],
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    // Widths are measured, so the web font has to be in.
    await canvasElement.ownerDocument.fonts.ready;
    // And every crumb has been measured before its flag is read.
    await crumbsMeasured();
    const nav = canvas.getAllByRole('navigation')[0];
    const items = canvas.getAllByRole('listitem');
    const crumbs = items.map(item => item.firstElementChild as Element);
    await step('wraps onto more than one row', async () => {
      const tops = items.map(item => item.getBoundingClientRect().top);
      await expect(new Set(tops).size).toBeGreaterThan(1);
    });
    await step('shows every label in full', async () => {
      for (const crumb of crumbs) {
        await expect(isTruncated(crumb)).toBe(false);
        await expect(crumb).not.toHaveAttribute('data-truncated');
      }
    });
    await step('stays inside its column', async () => {
      await expect(nav.scrollWidth).toBeLessThanOrEqual(nav.clientWidth);
    });
    await step('starts every row on a label', async () => {
      const {
        left
      } = nav.getBoundingClientRect();
      for (const [index, item] of items.entries()) {
        const startsRow = index === 0 || item.getBoundingClientRect().top > items[index - 1].getBoundingClientRect().top;
        if (startsRow) {
          await expect(crumbs[index].getBoundingClientRect().left).toBeCloseTo(left, 0);
        }
      }
    });
    await step('keeps every link a full-size target', async () => {
      for (const link of canvas.getAllByRole('link')) {
        await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(MINIMUM_TARGET_SIZE);
      }
    });
  }
}`,...S.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. In a 320px column the long trail
wraps and no crumb truncates: every label shows in full, the trail stays
inside its column, a row never starts on a separator, and every link is
still a full-size target.`,...S.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <DeepeningTrail />,
  // Test-only, and it measures the crumbs in the canvas, so it renders once
  // rather than once per theme.
  tags: ['test', '!autodocs', 'skip-themes'],
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    // Widths are measured, so the web font has to be in.
    await canvasElement.ownerDocument.fonts.ready;
    // And every crumb has been measured before its flag is read.
    await crumbsMeasured();
    await step('a crumb that fits is not marked truncated', async () => {
      await expect(canvas.getAllByText('Vehicles')[0]).not.toHaveAttribute('data-truncated');
    });
    await step('the link that replaces it is measured and marked truncated', async () => {
      await userEvent.click(canvas.getAllByRole('button', {
        name: OPEN_INVOICE
      })[0]);
      const link = canvas.getAllByRole('link', {
        name: VERY_LONG_LABEL
      })[0];
      await expect(isTruncated(link)).toBe(true);
      await waitFor(() => expect(link).toHaveAttribute('data-truncated'));
    });
  }
}`,...L.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. A crumb that changes in place from
plain text to a link is a new element, and it is measured like any other:
when its label is longer than a row it truncates and offers its tooltip.`,...L.parameters?.docs?.description}}};const Ge=["Standard","SmallSize","CrumbKinds","TwoLevels","CustomSeparator","Hover","KeyboardFocus","KeyboardFocusSmallSize","LongTrail","LongLabelsInGerman","LongLabelsInJapanese","TruncatedLabel","RightToLeft","InAPageHeader","RouterNavigation","InteractionTest","WrapsWithoutTruncating","CrumbChangesKind"];export{L as CrumbChangesKind,y as CrumbKinds,k as CustomSeparator,B as Hover,R as InAPageHeader,D as InteractionTest,g as KeyboardFocus,E as KeyboardFocusSmallSize,A as LongLabelsInGerman,x as LongLabelsInJapanese,C as LongTrail,I as RightToLeft,H as RouterNavigation,f as SmallSize,q as Standard,T as TruncatedLabel,v as TwoLevels,S as WrapsWithoutTruncating,Ge as __namedExportsOrder,We as default};
