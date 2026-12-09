import{r as p,u as ge,n as Ce,e as l,c as yt,B as C,q as U,H as $e}from"./iframe-CUFOCTfl.js";import{B as Xe}from"./Button-Hc_wV5o3.js";import{r as vt,l as Et,a as St,i as We,b as xt,m as It,c as Bt,d as je,t as Tt,e as Ye,p as kt,f as At,g as Ot,h as Ct,s as Nt,j as Rt,k as Ht,n as Lt}from"./SideNav.css-D7Ev8BTo.js";import{I as Je}from"./Icon-mZE1044T.js";import{E as qt}from"./Positioner-CQgMVlCS.js";import{T as Ie}from"./Text-BI7wbXGG.js";import{u as Pt}from"./useTooltip-EmwIvKTY.js";import{V as Ze}from"./VisuallyHidden-CHZLZZkB.js";import{I as Ft}from"./CaretRightIcon-C3twNeuU.js";import{I as L,a as Qe,b as et,c as tt,d as Ne,e as Re,f as Dt}from"./UserCircleIcon-BU7qrnSi.js";import{I as q,a as Be}from"./ReceiptIcon-BjtfBVSz.js";import{a as G,I as W}from"./UsersIcon-CVUDhWPI.js";import{I as P}from"./GearIcon-BEFYs0g6.js";import{I as F}from"./CarIcon-B67wVz3_.js";import{I as Se}from"./WrenchIcon-96ipQyfa.js";import{I as He}from"./StorefrontIcon-BYhr1l3t.js";import{I as Mt}from"./CheckCircleIcon-BhZyobtc.js";import{I as Gt}from"./CurrencyDollarIcon-4p5P4m33.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            *//* empty css                                  */import"./Portal-BO-NitSQ.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";/* empty css                                      */const nt=p.createContext("textIcon"),at=()=>p.useContext(nt),ot=p.createContext(!1),it=()=>p.useContext(ot),st=p.createContext(!0),lt=()=>p.useContext(st),rt=p.createContext(!1),Vt=()=>p.useContext(rt),M=({type:e="textIcon",children:t,"aria-label":a="Main",className:i,testId:s})=>{const[o]=p.useState(e),[r,c]=p.useState(!1);!r&&e!==o&&c(!0);const{Component:d,componentProps:h}=ge({as:"nav",className:[vt({type:e}),i],odComponent:"side-nav",testId:s,"aria-label":a,...Ce({type:e})}),{Component:m,componentProps:f}=ge({as:"ul",className:Et({type:e})});return l.createElement(nt.Provider,{value:e},l.createElement(ot.Provider,{value:r},l.createElement(d,{...h},l.createElement(m,{...f},t))))};M.displayName="SideNav";try{M.displayName="SideNav",M.__docgenInfo={description:`SideNav is the vertical navigation rail of an application shell. It holds
\`SideNavItem\` links and collapsible \`SideNavSection\` groups, and draws
either icons with labels or icons alone.

Place it in a sized column of a flex or grid shell: the shell's track
stretches the rail to full height. Placed straight in a flex row with no
sized column, the expanded rail takes the whole row. Give that shell a
definite height, the viewport's say, and the rail scrolls when its items
outgrow it. The rail draws a border on its trailing edge, so it reads as a
rail on a page of any colour.

The shell also owns the width. The expanded (\`textIcon\`) rail fills the
inline size of the column it is placed in, a grid track or a wrapper the
shell sizes. It has a floor, four icon-only rails wide, because under that
a label has no room. The icon-only rail sizes itself, so let the column
follow it.

The current page is tinted, carries a bar on its leading edge and has a
heavier label. A section's items hang from a rule under its icon and start
where its label starts.

The rail is a \`nav\` landmark holding a list. Items stay in the Tab order and
are activated natively; no arrow-key handling is added.`,displayName:"SideNav",props:{type:{defaultValue:{value:"textIcon"},description:`Layout of the rail: icons with labels, or icons alone. The expanded rail
fills the column its shell gives it, and is never narrower than four
icon-only rails; the icon-only rail is one icon and its padding wide. Set it from a stored preference on the server so the
first paint is already the right width; SideNav stores nothing itself.`,name:"type",required:!1,type:{name:"enum",value:[{value:'"iconOnly"'},{value:'"textIcon"'}]}},children:{defaultValue:null,description:"`SideNavItem` and `SideNavSection` elements",name:"children",required:!0,type:{name:"ReactNode"}},"aria-label":{defaultValue:{value:"Main"},description:"Accessible name of the navigation landmark. Pass a translated string.",name:"aria-label",required:!1,type:{name:"string"}},className:{defaultValue:null,description:"Additional class name for the rail",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const _t=500;let xe;const Wt=e=>Array.from(e.trim()).slice(0,2).join(""),ye=({as:e,label:t,icon:a,trailing:i,disabled:s=!1,selected:o,rowProps:r})=>{const c=at()==="iconOnly",d=it(),h=lt(),m=Vt(),f=p.useRef(null),y=p.useRef(!1),E=p.useRef(!1),B=p.useRef(void 0),[T,w]=p.useState(!1),{PositionedTooltip:K,triggerRef:x}=Pt({isOpen:T}),g=p.useCallback(()=>{clearTimeout(B.current),xe?.owner===B&&(xe=void 0)},[]),N=p.useCallback(()=>{const D=f.current,Te=D!==null&&D.scrollWidth>D.clientWidth;w((y.current||E.current)&&(c||Te))},[c]),V=p.useCallback(()=>{g(),y.current=!1,E.current=!1,w(!1)},[g]),Me=()=>{g(),y.current=!1,N()},Ge=()=>{g(),xe?.close(),y.current=!0,N()},Ve=()=>{g(),B.current=setTimeout(Me,_t),xe={owner:B,close:Me}},ft=()=>{E.current=!0,N()},bt=()=>{E.current=!1,N()},wt=D=>{V(),r?.onClick?.(D)};p.useEffect(N,[c,N]),p.useEffect(()=>{h||V()},[V,h]),p.useEffect(()=>g,[g]),p.useEffect(()=>{if(!T)return;const D=Te=>{Te.key==="Escape"&&V()};return document.addEventListener("keydown",D),()=>document.removeEventListener("keydown",D)},[V,T]);const gt=e,_e=s?"tertiary":"primary";return l.createElement(l.Fragment,null,l.createElement(gt,{...r,ref:x,className:St({disabled:s,hanging:m&&!c,selected:o}),onBlur:bt,onClick:wt,onFocus:ft,onMouseEnter:Ge,onMouseLeave:Ve},a?l.createElement("span",{"aria-hidden":!0,className:We},l.createElement(Je,{icon:a,size:"100%",className:xt})):null,c&&!a?l.createElement("span",{"aria-hidden":!0,className:We},l.createElement(Ie,{as:"span",size:"2",weight:"semiBold",color:_e,className:It},Wt(t))):null,c?l.createElement(Ze,{as:"span"},t):l.createElement(Ie,{as:"span",ref:f,size:m?"p2":"p1",weight:o?"semiBold":"normal",color:_e,className:yt(Bt({leading:!!a}),d&&je)},t),i),T?l.createElement(K,{alignment:qt.RIGHT,content:l.createElement(C,{className:Tt,backgroundColor:"reverse",borderRadius:"1",boxShadow:"4",paddingX:"3",paddingY:"2",onMouseEnter:Ge,onMouseLeave:Ve},l.createElement(Ie,{size:"2",color:"reverse"},t))}):null)};ye.displayName="SideNavRow";try{ye.displayName="SideNavRow",ye.__docgenInfo={description:"The row shared by `SideNavItem` and the `SideNavSection` header. Internal\nto SideNav: it draws the icon and label for the current layout, and shows\nthe label in a tooltip whenever the row itself cannot show it in full.",displayName:"SideNavRow",props:{as:{defaultValue:null,description:"The element the row renders as",name:"as",required:!0,type:{name:"enum",value:[{value:'"button"'},{value:'"a"'}]}},label:{defaultValue:null,description:"Text for the row, also its accessible name",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:"Leading icon",name:"icon",required:!1,type:{name:"IconType"}},trailing:{defaultValue:null,description:"Content pinned to the end of the row: a section's caret",name:"trailing",required:!1,type:{name:"ReactNode"}},disabled:{defaultValue:{value:"false"},description:"Draws the row in its disabled state",name:"disabled",required:!1,type:{name:"boolean"}},selected:{defaultValue:null,description:"Draws the row as the current page",name:"selected",required:!1,type:{name:"boolean"}},rowProps:{defaultValue:null,description:"Attributes and handlers for the row element",name:"rowProps",required:!1,type:{name:"RowElementProps"}}}}}catch{}const ve=({label:e,icon:t,selected:a=!1,href:i,onClick:s,disabled:o=!1,className:r,testId:c})=>{const{Component:d,componentProps:h}=ge({as:"li",className:[Ye,r],odComponent:"side-nav-item",testId:c,...Ce({disabled:o,selected:a})}),m=i!==void 0,E={"aria-current":a?"page":void 0,...m?o?{role:"link"}:{href:i}:{type:"button"},...o?{"aria-disabled":!0,tabIndex:-1}:{onClick:s}};return l.createElement(d,{...h},l.createElement(ye,{as:m?"a":"button",label:e,icon:t,disabled:o,selected:a,rowProps:E}))};ve.displayName="SideNavItem";try{ve.displayName="SideNavItem",ve.__docgenInfo={description:"One destination in a `SideNav`, placed directly in the rail or inside a\n`SideNavSection`. In the icon-only rail the label stays the accessible name\nand is shown in a tooltip on hover and focus.",displayName:"SideNavItem",props:{label:{defaultValue:null,description:"Text for the item, also its accessible name. Pass a translated string.",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:"Leading icon. Give every item an icon if the rail can be shown as\n`iconOnly`: without one the item shows the first two characters of its\nlabel there.",name:"icon",required:!1,type:{name:"IconType"}},selected:{defaultValue:{value:"false"},description:'Marks the item as the current page (`aria-current="page"`).',name:"selected",required:!1,type:{name:"boolean"}},href:{defaultValue:null,description:"Destination. With it the item is a link, without it a button.",name:"href",required:!1,type:{name:"string"}},onClick:{defaultValue:null,description:"Called when the item is activated. Not called while disabled.",name:"onClick",required:!1,type:{name:"MouseEventHandler<HTMLElement>"}},disabled:{defaultValue:{value:"false"},description:"Disables the item and takes it out of the Tab order.",name:"disabled",required:!1,type:{name:"boolean"}},className:{defaultValue:null,description:"Additional class name for the list item",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const $=({label:e,icon:t,open:a,onOpenChange:i,collapsible:s=!0,children:o,className:r,testId:c})=>{const d=p.useId(),h=p.useId(),m=lt(),f=at(),y=it(),[E,B]=p.useState(!0),T=a!==void 0,w=!s||(T?a:E),K=()=>{T||B(!w),i?.(!w)},{Component:x,componentProps:g}=ge({as:"li",className:[Ye,Nt,Rt,!s&&Ht,s&&f==="iconOnly"&&Lt,r],odComponent:"side-nav-section",testId:c,...Ce({open:w})}),{Component:N,componentProps:V}=ge({as:"ul",className:kt({indented:s&&f==="textIcon"}),id:h,"aria-labelledby":d});return l.createElement(x,{...g},s?l.createElement(ye,{as:"button",label:e,icon:t,trailing:l.createElement(Je,{icon:Ft,size:"100%",className:At({compact:f==="iconOnly",open:w})}),rowProps:{"aria-controls":h,"aria-expanded":w,id:d,onClick:K,type:"button"}}):l.createElement("span",{id:d,className:Ot({type:f})},f==="iconOnly"?l.createElement(Ze,{as:"span"},e):l.createElement(Ie,{as:"span",size:"2",weight:"semiBold",color:"secondary",className:y?je:void 0},e)),l.createElement("div",{className:Ct({open:w}),inert:!w},l.createElement(N,{...V},l.createElement(st.Provider,{value:m&&w},l.createElement(rt.Provider,{value:s},o)))))};$.displayName="SideNavSection";try{$.displayName="SideNavSection",$.__docgenInfo={description:"A labelled group of `SideNavItem`s inside a `SideNav`. A collapsible section\nfollows the disclosure pattern: its header is a button carrying\n`aria-expanded` and `aria-controls`, directly followed by the list it shows\nand hides. A closed section that holds the current page carries that page's\nmark on its header.",displayName:"SideNavSection",props:{label:{defaultValue:null,description:"Text for the section header, also its accessible name. Pass a translated string.",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:`Leading icon for the header of a collapsible section. Give every such
section an icon if the rail can be shown as \`iconOnly\`. A section that
is not collapsible has a small group label for a header, which draws
no icon.`,name:"icon",required:!1,type:{name:"IconType"}},open:{defaultValue:{value:"true"},description:"Whether the section's items are shown. Pass it together with\n`onOpenChange` to control the section; leave it out and the section\nkeeps its own state, starting open.",name:"open",required:!1,type:{name:"boolean"}},onOpenChange:{defaultValue:null,description:"Called with the next state when the header is activated",name:"onOpenChange",required:!1,type:{name:"((open: boolean) => void)"}},collapsible:{defaultValue:{value:"true"},description:`Whether the header toggles the section. When false the header is a
small group label and the items are always shown.`,name:"collapsible",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"`SideNavItem` elements",name:"children",required:!0,type:{name:"ReactNode"}},className:{defaultValue:null,description:"Additional class name for the list item",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:n,fn:Kt,waitFor:k,within:S}=__STORYBOOK_MODULE_TEST__,zt=`
\`SideNav\` is the vertical navigation rail of an application shell. Compose it
from \`SideNavItem\` (one destination) and \`SideNavSection\` (a labelled
group of items, collapsible unless you say otherwise).

**The current page stands out.** It is tinted, carries a bar on its leading
edge and has a heavier label, so it is never marked by colour alone. An open
section is not tinted: only its caret turns, so the rail has one current row.
A closed section that holds the current page carries the bar and the heavier
label on its header, so the rail always shows where you are.

**Nesting reads as nesting.** In the expanded rail the items of a collapsible
section run beside a rule dropped from the section's icon, start where its
label starts, and are set a step smaller than the rows around them. An item
never sits to the left of the section that holds it. Its row still runs the
width of the rail, so the current page is marked the same way at every level. A section that cannot be closed has
a small group label for a header, over items drawn like any other.

**The shell owns the width.** \`type="textIcon"\` draws icons with labels and
fills the column it is placed in: give it a grid track or a wrapper of the
width you want. It is never narrower than four icon-only rails, 240 px in the
base theme, because under that a label has no room. \`type="iconOnly"\` draws
icons alone and sizes itself, so let the column follow it. Place the rail in a
flex or grid shell, which stretches it to full height. The rail stores nothing:
read the preference (a cookie, say) on the server and pass \`type\`, so the
first paint is already the right width. Every row keeps its height and its
place when the layout changes.

**Changing layout.** When \`type\` changes after the first paint, the labels
fade in rather than appear in one frame; the rail's width doesn't move,
because it is the shell's. To move it, the shell animates its own column:
measure the column before and after the change and animate
\`grid-template-columns\` between the two, unless the reader has asked for
less motion. *Animated shell* shows the recipe.

**No half labels.** A label is shown in full or not at all. From the tablet
breakpoint up the rail is a column: a label too long for it is cut with an
ellipsis, with most of it still showing, and is shown in full in a tooltip
beside the row on hover and focus. Below that breakpoint the expanded rail is
a menu on a touch screen, where nothing hovers, so a long label wraps instead.

**Icon-only.** The icon-only rail draws no label: the label is the accessible
name and the tooltip. There a collapsible section is set off by a hairline
above and below, its header keeps a small caret in its corner that points the
way the section opens, and a group label becomes a hairline. Give every item
an icon if the rail can be shown icon-only. One without shows the first two
characters of its label in a small tile, which two items can share.

**It is navigation, not a menu.** Every item stays in the Tab order and is
activated with Enter (links) or Enter and Space (buttons). A section header is a
disclosure button with \`aria-expanded\`. The current page carries
\`aria-current="page"\`.

**Motion.** The tint fades and the caret turns: opacity and transform only.
Nothing moves or resizes, and both are off under \`prefers-reduced-motion\`. A rail that has scrolled shows a
hairline on the edge its rows run under.

**Colour.** One neutral tint does all the work. Hover shows part of it. A
pressed row and the current page show it in full, and the current page adds
the bar and the heavier label.

**Icons.** Give every row at the top level an icon, or none. A row without
one starts where the icons do, so a mix leaves the labels in two columns.

**Every string is yours.** Labels and the landmark's \`aria-label\` are props,
so pass translated text. \`aria-label\` defaults to "Main".
`,Y=({entries:e,onItemClick:t})=>e.map(a=>l.createElement($t,{key:a.label,entry:a,onItemClick:t})),Ut=({entry:e,onItemClick:t})=>{const[a,i]=p.useState(e.open);return l.createElement($,{label:e.label,icon:e.icon,collapsible:e.collapsible,open:a,onOpenChange:i},l.createElement(Y,{entries:e.items??[],onItemClick:t}))},$t=({entry:e,onItemClick:t})=>{const{items:a,open:i,collapsible:s,...o}=e;return a?i!==void 0?l.createElement(Ut,{entry:e,onItemClick:t}):l.createElement($,{label:o.label,icon:o.icon,collapsible:s},l.createElement(Y,{entries:a,onItemClick:t})):l.createElement(ve,{...o,onClick:o.href===void 0?t:void 0})},Le=e=>e==="iconOnly"?void 0:{inlineSize:"max(17.5rem, min(100%, (48rem - 100vw) * 9999))"},qe=e=>{for(const t of e){if(t.selected)return t.label;const a=t.items?qe(t.items):void 0;if(a)return a}},ct=({nav:e,type:t,title:a})=>l.createElement(C,{display:"flex",style:{minBlockSize:"30rem"}},l.createElement(C,{display:"flex",flexShrink:"0",style:Le(t)},e),l.createElement(C,{flexGrow:"1",backgroundColor:"emphasisLight",display:t==="iconOnly"?"block":["none","block"],padding:"6",style:{minInlineSize:0}},a?l.createElement($e,{as:"h2",size:"h3"},a):null,l.createElement(C,{marginTop:"5",style:{backgroundColor:U.color.background.default,blockSize:"12rem",border:`${U.border.width[1]} solid ${U.color.border.default}`,borderRadius:U.border.radius.md}}))),A="Home",I="Bookings",H="Reports",X="tooltip",b="link",R="aria-expanded",Pe="(prefers-reduced-motion: reduce)",Fe="Toggle navigation width",De=[{label:A,icon:L,href:"#home",selected:!0},{label:I,icon:q,href:"#bookings"},{label:"Vehicles",icon:F,href:"#vehicles"},{label:H,icon:G,items:[{label:"Spend",href:"#spend"},{label:"Invoices",href:"#invoices"}]},{label:"Settings",icon:P,open:!1,items:[{label:"Profile",href:"#profile"},{label:"Team",href:"#team"}]}],On={title:"Components/Side Nav",component:M,subcomponents:{SideNavSection:$,SideNavItem:ve},tags:["new"],parameters:{layout:"fullscreen",docs:{description:{component:zt}}},args:{type:"textIcon","aria-label":"Main",entries:De,onItemClick:Kt()},argTypes:{type:{control:"inline-radio",options:["textIcon","iconOnly"]},children:{table:{disable:!0}},className:{table:{disable:!0}},testId:{table:{disable:!0}}},render:({entries:e,onItemClick:t,...a})=>l.createElement(ct,{type:a.type,title:qe(e),nav:l.createElement(M,{...a},l.createElement(Y,{entries:e,onItemClick:t}))})},j=e=>S(e.ownerDocument.body),Xt=200,Ee=e=>j(e).queryAllByRole(X),dt=e=>e.ownerDocument.defaultView.matchMedia("(min-width: 48rem)").matches,ht=async(e,t,a)=>{await n(t.getBoundingClientRect().height).toBeGreaterThan(a.getBoundingClientRect().height),t.focus(),await new Promise(i=>setTimeout(i,Xt)),await n(Ee(e)).toHaveLength(0)},ke=e=>getComputedStyle(e,"::after").opacity,O=(e,t)=>S(e).getAllByRole("navigation",{name:t})[0],J={},Z={args:{entries:[{label:"Open by default",icon:G,items:[{label:"Spend",href:"#spend",selected:!0},{label:"Invoices",href:"#invoices"}]},{label:"Closed to start",icon:P,open:!1,items:[{label:"Profile",href:"#profile"}]},{label:"Always shown",collapsible:!1,items:[{label:"Servicing",icon:Se,href:"#servicing"},{label:"Vehicles",icon:F,href:"#vehicles"}]}]}},Q={args:{entries:[{label:A,icon:L,href:"#home"},{label:I,icon:q,href:"#bookings"},{label:H,icon:G,open:!1,items:[{label:"Spend",href:"#spend",selected:!0},{label:"Invoices",href:"#invoices"}]},{label:"Settings",icon:P,open:!1,items:[{label:"Profile",href:"#profile"}]}]},play:async({args:e,canvasElement:t,step:a})=>{const i=S(O(t,e["aria-label"])),s=o=>getComputedStyle(i.getAllByRole("button",{name:o})[0],"::before").content;await a("only the section holding the page is marked",async()=>{await n(s(H)).not.toBe("none"),await n(s("Settings")).toBe("none")})}},v={hovered:"Hovered",focused:"Focused",currentHovered:"Current page, hovered",headerHovered:"Section, hovered",headerFocused:"Section, focused",nestedHovered:"Nested, hovered",nestedFocused:"Nested, focused",nestedCurrent:"Nested, current page"},_={args:{entries:[{label:"Default",icon:L,href:"#default"},{label:v.hovered,icon:q,href:"#hover"},{label:v.focused,icon:F,href:"#focus"},{label:"Current page",icon:Qe,href:"#current",selected:!0},{label:v.currentHovered,icon:Ne,href:"#current-hover",selected:!0},{label:"Button",icon:Se},{label:"Disabled",icon:Be,href:"#disabled",disabled:!0},{label:v.headerHovered,icon:G,items:[{label:"Nested",href:"#nested"},{label:v.nestedHovered,href:"#nested-hover"},{label:v.nestedFocused,href:"#nested-focus"},{label:v.nestedCurrent,href:"#nested-current",selected:!0},{label:"Nested, disabled",href:"#nested-disabled",disabled:!0},{label:"Nested, with an icon",icon:Re,href:"#nested-icon"}]},{label:v.headerFocused,icon:He,open:!1,items:[{label:"Directory",href:"#directory"}]}]},play:async({args:e,canvasElement:t})=>{const a=S(t),i=async s=>{const o=[...a.queryAllByRole(b,{name:s}),...a.queryAllByRole("button",{name:s})];return await n(o.length).toBeGreaterThan(0),o};for(const s of[v.hovered,v.currentHovered,v.headerHovered,v.nestedHovered])for(const o of await i(s))o.dataset.hover="";for(const s of[v.focused,v.headerFocused,v.nestedFocused])for(const o of await i(s))o.dataset.focusVisible="";if(e.type!=="iconOnly")for(const s of[v.nestedHovered,v.nestedFocused,v.nestedCurrent])for(const o of await i(s)){const r=o.closest("ul"),c=getComputedStyle(r,"::before"),d=r.getBoundingClientRect().left+Number.parseFloat(c.left)+Number.parseFloat(c.width);await n(o.getBoundingClientRect().left).toBeGreaterThan(d)}}},z={args:{type:"iconOnly",entries:[{label:A,icon:L,href:"#home",selected:!0},{label:I,icon:q,href:"#bookings"},{label:"Vehicles",icon:F,href:"#vehicles"},{label:H,icon:G,items:[{label:"Spend",icon:Be,href:"#spend"},{label:"Team",icon:W,href:"#team"}]}]},play:async({args:e,canvasElement:t,step:a,userEvent:i})=>{const s=S(O(t,e["aria-label"])),o=s.getAllByRole(b,{name:A})[0],r=s.getAllByRole(b,{name:I})[0],c=()=>Ee(t).map(d=>d.textContent);await a("keeps every label as the accessible name",async()=>{for(const d of[A,I,"Vehicles","Spend","Team"])await n(s.getAllByRole(b,{name:d})[0]).toBeVisible();await n(s.getAllByRole("button",{name:H})[0]).toHaveAttribute(R,"true")}),await a("shows the label in a tooltip on keyboard focus",async()=>{r.focus(),await k(()=>n(c()).toEqual([I])),await n(r).not.toHaveAttribute("aria-describedby")}),await a("dismisses the tooltip with Escape, keeping focus",async()=>{await i.keyboard("{Escape}"),await n(c()).toEqual([]),await n(r).toHaveFocus(),r.blur()}),await a("does not let tooltips trail behind the pointer",async()=>{await i.hover(o),await k(()=>n(c()).toEqual([A])),await i.hover(r),await k(()=>n(c()).toEqual([I]),{timeout:300})}),await a("keeps the tooltip while the pointer rests on it",async()=>{const d=Ee(t)[0].firstElementChild;await i.hover(d),await new Promise(h=>setTimeout(h,700)),await n(c()).toEqual([I]),await i.unhover(d),await k(()=>n(c()).toEqual([]))})}},ee={args:{type:"iconOnly",entries:[{label:A,icon:L,href:"#home"},{label:I,icon:q,href:"#bookings"},{label:H,icon:G,items:[{label:"Spend",icon:Be,href:"#spend",selected:!0},{label:"Fuel",icon:Qe,href:"#fuel"}]},{label:"Servicing",icon:Se,open:!1,items:[{label:"Vehicles",icon:F,href:"#vehicles"}]},{label:"Settings",collapsible:!1,items:[{label:"Profile",icon:et,href:"#profile"},{label:"Team",icon:W,href:"#team"},{label:"Billing",icon:tt,href:"#billing",disabled:!0}]}]}},te={args:{entries:[{label:"Overview",href:"#overview",selected:!0},{label:"Activity",href:"#activity"},{label:"Members",href:"#members"},{label:"Settings",href:"#settings"}]}},ne={args:{entries:[{label:A,icon:L,href:"#home"},{label:I,icon:q,href:"#bookings"},{label:"Vehicles",icon:F,href:"#vehicles"},{label:"Drivers",icon:Ne,href:"#drivers"},{label:"Servicing",icon:Se,items:[{label:"Schedule",href:"#schedule"},{label:"History",href:"#history"},{label:"Recalls",href:"#recalls"}]},{label:H,icon:G,items:[{label:"Spend",href:"#spend",selected:!0},{label:"Invoices",href:"#invoices"},{label:"Fuel",href:"#fuel"},{label:"Utilisation",href:"#utilisation"}]},{label:"Suppliers",icon:He,open:!1,items:[{label:"Directory",href:"#directory"}]},{label:"Settings",icon:P,collapsible:!1,items:[{label:"Profile",icon:et,href:"#profile"},{label:"Team",icon:W,href:"#team"},{label:"Billing",icon:tt,href:"#billing",disabled:!0}]}]}},ae={args:{"aria-label":"Hauptnavigation",entries:[{label:"Fahrzeugflottenverwaltungsübersicht und Wartungsplanung",icon:F,href:"#flotte",selected:!0},{label:"Wartungstermine und Rechnungsprüfung",icon:q,href:"#wartung"},{label:"Start",icon:L,href:"#start"},{label:"Benutzer- und Berechtigungsverwaltung",icon:W,items:[{label:"Abrechnungseinstellungen für Unternehmenskunden",href:"#abrechnung"},{label:"Rollen",href:"#rollen"}]},{label:"Abrechnungs- und Unternehmenseinstellungen verwalten",collapsible:!1,items:[{label:"Einstellungen",icon:P,href:"#einstellungen"}]}]},play:async({args:e,canvasElement:t,step:a,userEvent:i})=>{await t.ownerDocument.fonts.ready;const s=O(t,e["aria-label"]),o=S(s),r=e.entries[0].label,c=o.getAllByRole(b,{name:r})[0],d=o.getAllByRole(b,{name:e.entries[2].label})[0];if(!dt(t)){await a("a long label wraps and has no tooltip",()=>ht(t,c,d));return}await a("long labels do not widen the rail or wrap",async()=>{await n(u(s)[2]).toBe(ut(s)),await n(s.scrollWidth).toBe(s.clientWidth),await n(u(c)[3]).toBe(u(d)[3])}),await a("a cut label is shown in full in a tooltip on hover",async()=>{await i.hover(c);const[h]=await j(t).findAllByRole(X);await n(h).toHaveTextContent(r),await i.unhover(c),await i.keyboard("{Escape}"),await n(Ee(t)).toHaveLength(0)}),await a("a label that fits gets no tooltip",async()=>{d.focus(),await new Promise(requestAnimationFrame),await n(Ee(t)).toHaveLength(0)}),await a("a cut label is shown in full on keyboard focus too",async()=>{c.focus();const[h]=await j(t).findAllByRole(X);await n(h).toHaveTextContent(r),c.blur()})}},oe={args:{"aria-label":"メインナビゲーション",entries:[{label:"ホーム",icon:L,href:"#home",selected:!0},{label:"車両メンテナンスのスケジュール管理と請求書の確認",icon:q,href:"#maintenance"},{label:"設定",icon:P,href:"#settei"},{label:"ユーザーと権限の管理",icon:W,items:[{label:"法人のお客様向けの請求設定と支払い方法",href:"#seikyuu-settei"},{label:"請求書",href:"#seikyuusho"}]}]}},ie={decorators:[e=>l.createElement("div",{dir:"rtl"},l.createElement(e,null))],args:{"aria-label":"ناوبری اصلی",entries:[{label:"خانه",icon:L,href:"#home",selected:!0},{label:"نوبت‌ها",icon:q,href:"#bookings"},{label:"خودروها",icon:F,href:"#vehicles"},{label:"گزارش‌ها",icon:G,items:[{label:"هزینه‌ها",href:"#spend"},{label:"فاکتورها",href:"#invoices"}]},{label:"تنظیمات",icon:P,open:!1,items:[{label:"پروفایل",href:"#profile"}]}]}},se={tags:["!autodocs"],args:{type:"iconOnly",entries:[{label:"Overview",href:"#overview",selected:!0},{label:"Activity",href:"#activity"},{label:"Members",href:"#members"},{label:"Settings",href:"#settings"},{label:"Servicing",href:"#servicing"}]}},Ke=[Be,Re,F,W],le={tags:["!autodocs"],args:{type:"iconOnly",entries:_.args.entries.map(e=>({...e,items:e.items?.map((t,a)=>({...t,icon:t.icon??Ke[a%Ke.length]}))}))},play:_.play},re={tags:["!autodocs"],args:z.args,play:async({args:e,canvasElement:t})=>{S(O(t,e["aria-label"])).getAllByRole(b,{name:I})[0].focus();const[i]=await j(t).findAllByRole(X);await n(i).toHaveTextContent(I)}},ce={tags:["!autodocs"],args:{entries:[{label:"Start",icon:L,href:"#start"},{label:"Wartungstermine und Rechnungsprüfung für alle Fahrzeuge",icon:q,href:"#wartung"},{label:"Einstellungen",icon:P,href:"#einstellungen"}]},play:async({args:e,canvasElement:t})=>{const a=S(O(t,e["aria-label"])),[i,s]=a.getAllByRole(b);if(!dt(t)){await ht(t,s,i);return}s.focus();const[o]=await j(t).findAllByRole(X);await n(o).toHaveTextContent("Wartungstermine")}},de={tags:["!autodocs"],play:async({args:e,canvasElement:t,userEvent:a})=>{const i=S(O(t,e["aria-label"]));await a.tab(),await n(i.getAllByRole(b,{name:A})[0]).toHaveFocus()}},he={tags:["!autodocs","skip-themes"],args:{entries:[...De.slice(0,4),{label:"Drivers",icon:Ne,href:"#drivers"},{label:"Suppliers",icon:He,href:"#suppliers"},{label:"Approvals",icon:Mt,href:"#approvals"},{label:"Fuel",icon:Re,href:"#fuel"},{label:"Costs",icon:Gt,href:"#costs"},{label:"Preferences",icon:P,href:"#preferences"},{label:"Sign out",icon:Dt}]},render:({entries:e,onItemClick:t,...a})=>l.createElement(C,{display:"flex",style:{blockSize:"24rem"}},l.createElement(C,{display:"flex",flexShrink:"0",style:Le(a.type)},l.createElement(M,{...a},l.createElement(Y,{entries:e,onItemClick:t})))),play:async({args:e,canvasElement:t,step:a})=>{const i=O(t,e["aria-label"]),s=S(i);await a("the rail scrolls and every row ends at the same edge inside it",async()=>{await n(i.scrollHeight).toBeGreaterThan(i.clientHeight),await n(i.scrollWidth).toBe(i.clientWidth);const o=we(i).map(([r,,c])=>r+c);await n(new Set(o).size).toBe(1),await n(o[0]).toBeLessThan(u(i)[0]+i.clientWidth)}),await a("focus scrolls a row into view, never sideways",async()=>{const o=s.getAllByRole("button",{name:"Sign out"})[0];o.focus(),await n(i.scrollTop).toBeGreaterThan(0),await n(i.scrollLeft).toBe(0);const[,r,,c]=u(i),[,d,,h]=u(o);await n(d+h).toBeLessThanOrEqual(r+c),o.blur()})}},ue={tags:["!autodocs","skip-themes"],args:{entries:[...De,{label:"Help",icon:Se,href:"#help",disabled:!0},{label:"Sign out",icon:W}]},play:async({args:e,canvasElement:t,step:a,userEvent:i})=>{const s=S(O(t,e["aria-label"])),o=s.getAllByRole("button",{name:H})[0],r=s.getAllByRole("button",{name:"Settings"})[0],c=s.getAllByRole("button",{name:"Sign out"})[0];await a("marks only the selected item as the current page",async()=>{await n(s.getAllByRole(b,{name:A})[0]).toHaveAttribute("aria-current","page"),await n(s.getAllByRole(b,{name:I})[0]).not.toHaveAttribute("aria-current")}),await a("closes and reopens a section from the keyboard",async()=>{o.focus(),await n(o).toHaveAttribute(R,"true"),await i.keyboard("{Enter}"),await n(o).toHaveAttribute(R,"false"),await k(()=>n(s.queryByRole(b,{name:"Spend"})).toBeNull()),await i.keyboard(" "),await n(o).toHaveAttribute(R,"true"),await k(()=>n(s.getAllByRole(b,{name:"Spend"})[0]).toBeVisible()),await n(o).toHaveFocus()}),await a("opens a controlled section that starts closed",async()=>{await n(r).toHaveAttribute("aria-expanded","false"),await n(s.queryByRole(b,{name:"Profile"})).toBeNull(),await i.click(r),await n(r).toHaveAttribute(R,"true"),await k(()=>n(s.getAllByRole(b,{name:"Profile"})[0]).toBeVisible()),await i.click(r),await n(r).toHaveAttribute("aria-expanded","false"),await k(()=>n(s.queryByRole(b,{name:"Profile"})).toBeNull())}),await a("moves through items with Tab, skipping closed sections and disabled items",async()=>{o.focus(),await i.tab(),await n(s.getAllByRole(b,{name:"Spend"})[0]).toHaveFocus(),await i.tab(),await n(s.getAllByRole(b,{name:"Invoices"})[0]).toHaveFocus(),await i.tab(),await n(r).toHaveFocus(),await i.tab(),await n(c).toHaveFocus()}),await a("leaves the arrow keys alone: it is navigation, not a menu",async()=>{await i.keyboard("{ArrowUp}{ArrowDown}"),await n(c).toHaveFocus()}),await a("activates a button item from the keyboard",async()=>{await i.keyboard("{Enter}"),await n(e.onItemClick).toHaveBeenCalledTimes(1)}),await a("tints an item on hover, but never a disabled one",async()=>{const d=s.getAllByRole(b,{name:I})[0],h=s.getAllByRole(b,{name:"Help"})[0],m=ke(d);d.dataset.hover="",h.dataset.hover="",await k(()=>n(ke(d)).not.toBe(m)),await n(ke(h)).toBe(m),delete d.dataset.hover,delete h.dataset.hover}),await a("mirrors a closed caret in a right-to-left rail",async()=>{const d=O(t,e["aria-label"]),h=r.lastElementChild;await n(r).toHaveAttribute(R,"false"),d.dir="rtl",await k(()=>n(getComputedStyle(h).transform).toBe("matrix(-1, 0, 0, 1, 0, 0)")),d.removeAttribute("dir")})}},Ae=e=>Promise.all(e.getAnimations({subtree:!0}).map(({finished:t})=>t)),u=e=>{const{x:t,y:a,width:i,height:s}=e.getBoundingClientRect();return[t,a,i,s].map(o=>Math.round(o))},we=e=>Array.from(e.querySelectorAll("a, button"),t=>u(t)),ut=e=>u(e.parentElement)[2],ze=(e,t)=>getComputedStyle(e).getPropertyValue(t.slice(4,-1)).trim(),pt=({entries:e,onItemClick:t,toggleLabel:a,type:i,...s})=>{const[o,r]=p.useState(i),c=p.useRef(null),d=p.useRef(null),h=p.useRef(void 0),m=p.useRef(void 0);p.useLayoutEffect(()=>{const y=h.current;if(h.current=void 0,m.current?.cancel(),y===void 0||!c.current||!d.current||globalThis.matchMedia(Pe).matches)return;const E=d.current.getBoundingClientRect().width;m.current=c.current.animate({gridTemplateColumns:[`${y}px 1fr`,`${E}px 1fr`]},{duration:Number.parseFloat(ze(c.current,U.animation.duration.medium)),easing:ze(c.current,U.animation.easing.standard)})},[o]);const f=()=>{h.current=d.current?.getBoundingClientRect().width,r(o==="iconOnly"?"textIcon":"iconOnly")};return l.createElement(l.Fragment,null,l.createElement(C,{padding:"2"},l.createElement(Xe,{size:"small",variant:"secondary",withDoubleClicks:!0,onClick:f},a)),l.createElement("div",{ref:c,style:{display:"grid",gridTemplateColumns:`${Le(o)?.inlineSize??"auto"} 1fr`,minBlockSize:"30rem"}},l.createElement(C,{ref:d,display:"flex",overflow:"hidden",style:{minInlineSize:0}},l.createElement(M,{...s,type:o},l.createElement(Y,{entries:e,onItemClick:t}))),l.createElement(C,{backgroundColor:"emphasisLight",padding:"6"},l.createElement($e,{as:"h2",size:"h3"},qe(e)))))},pe={args:{toggleLabel:Fe},render:e=>l.createElement(pt,{...e})},mt=e=>e.flatMap(t=>[t.label,...t.items?mt(t.items):[]]),me={name:"Interaction Test: layout switch",tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{toggleLabel:Fe},render:e=>l.createElement(pt,{...e}),play:async({args:e,canvasElement:t,step:a,userEvent:i})=>{const s=globalThis.matchMedia(Pe).matches,o=S(t).getAllByRole("button",{name:e.toggleLabel})[0],r=O(t,e["aria-label"]),c=()=>r.getAnimations({subtree:!0}).filter(h=>h instanceof CSSAnimation),d=()=>r.parentElement.parentElement.getAnimations();await a("the first paint shows its labels at once",async()=>{await n(c()).toHaveLength(0),await t.ownerDocument.fonts.ready}),await a("the icon-only rail fades nothing in",async()=>{await i.click(o),await n(r).toHaveAttribute("data-type","iconOnly"),await n(c()).toHaveLength(0),await n(d()).toHaveLength(s?0:1),await Promise.all(d().map(({finished:h})=>h))}),await a("expanded again, every label fades in",async()=>{await i.click(o),await n(r).toHaveAttribute("data-type","textIcon");const h=c();await n(h.map(({effect:m})=>m.target?.textContent).toSorted()).toEqual(s?[]:mt(e.entries).toSorted());for(const m of h)await n(m.effect.getKeyframes().flatMap(f=>Object.keys(f)).filter(f=>!["composite","computedOffset","easing","offset"].includes(f))).toEqual(["opacity"]);await n(d()).toHaveLength(s?0:1),await Promise.all([...h,...d()].map(({finished:m})=>m)),await n(c()).toHaveLength(0)})}},jt=61,fe={tags:["!autodocs","skip-themes"],args:{toggleLabel:Fe},render:function({entries:t,onItemClick:a,toggleLabel:i,type:s,...o}){const[r,c]=p.useState(s);return l.createElement(l.Fragment,null,l.createElement(C,{padding:"2"},l.createElement(Xe,{size:"small",variant:"secondary",withDoubleClicks:!0,onClick:()=>c(r==="iconOnly"?"textIcon":"iconOnly")},i)),l.createElement(ct,{type:r,nav:l.createElement(M,{...o,type:r},l.createElement(Y,{entries:t,onItemClick:a}))}))},play:async({args:e,canvasElement:t,step:a,userEvent:i})=>{await t.ownerDocument.fonts.ready;const s=S(t),o=O(t,e["aria-label"]),r=S(o),c=r.getAllByRole(b,{name:A})[0],d=r.getAllByRole("button",{name:H})[0],h=s.getAllByRole("button",{name:e.toggleLabel})[0],m=async(x,g)=>{await n(u(o)).toEqual(x),await n(we(o)).toEqual(g)},f=async()=>{const x=u(o),g=we(o);await i.hover(c),await m(x,g),c.focus(),await i.tab(),await i.tab(),await m(x,g),await i.click(d),await n(d).toHaveAttribute(R,"false"),await n(u(o)).toEqual(x),await n(u(c)).toEqual(g[0]),await i.click(d),await n(d).toHaveAttribute(R,"true"),await Ae(o),await m(x,g),await i.unhover(d),await i.keyboard("{Escape}")},y=()=>we(o).map(([,x,,g])=>[x,g]);await a("the expanded rail fills its column and nothing in it moves",async()=>{await n(u(o)[2]).toBe(ut(o)),await f()});const[E,B,T,w]=u(o),K=y();await a("switching to icon-only changes inline sizes alone",async()=>{await i.click(h),await k(()=>n(u(o)).toEqual([E,B,jt,w])),await n(y()).toEqual(K)}),await a("nothing in the icon-only rail moves, tooltips included",async()=>{await f();const x=u(o),g=we(o);c.focus();const[N]=await j(t).findAllByRole(X);await n(N).toHaveTextContent(A),await m(x,g),c.blur()}),await a("switching back restores the expanded width",async()=>{await i.click(h),await k(()=>n(u(o)).toEqual([E,B,T,w])),await n(y()).toEqual(K)})}},Yt=e=>e.ownerDocument.querySelector(`#${CSS.escape(e.getAttribute("aria-controls"))}`).parentElement,Ue=e=>e.getAnimations().filter(t=>t instanceof CSSTransition).map(t=>t.transitionProperty),Oe=e=>Array.from(e),Jt=e=>{const t=[],a=(i,s)=>{for(const o of Oe(i))o instanceof CSSStyleRule?o.selectorText.includes(`.${e}`)&&t.push({rule:o,media:s}):o instanceof CSSGroupingRule&&a(o.cssRules,o instanceof CSSMediaRule?[...s,o.conditionText]:s)};for(const i of Oe(document.styleSheets))a(i.cssRules,[]);return t},be={name:"Interaction Test: section motion",tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},play:async({args:e,canvasElement:t,step:a,userEvent:i})=>{await t.ownerDocument.fonts.ready;const s=O(t,e["aria-label"]),o=S(s),r=o.getAllByRole("button",{name:H})[0],c=o.getAllByRole("button",{name:"Settings"})[0],d=o.getAllByRole(b,{name:"Vehicles"})[0],h=Yt(r),m=globalThis.matchMedia(Pe).matches;await a("moves only where motion is welcome",async()=>{const T=Oe(h.classList).flatMap(w=>Jt(w)).filter(({rule:w})=>w.style.getPropertyValue("transition").includes("grid-template-rows"));await n(T.length).toBeGreaterThan(0);for(const{media:w}of T)await n(w.join(" ")).toContain("prefers-reduced-motion: no-preference")});const f=u(r),y=u(d),E=u(c),B=u(h);await a("closing slides the list shut",async()=>{await i.click(r),await n(r).toHaveAttribute(R,"false"),await n(h).toHaveAttribute("inert"),await n(getComputedStyle(h).visibility).toBe(m?"hidden":"visible"),await n(Ue(h)).toEqual(m?[]:n.arrayContaining(["grid-template-rows"])),await n(u(r)).toEqual(f),await n(u(d)).toEqual(y),await Ae(h),await n(u(h)[3]).toBe(0),await n(getComputedStyle(h).visibility).toBe("hidden"),await n(o.queryByRole(b,{name:"Spend"})).toBeNull(),await n(u(r)).toEqual(f),await n(u(d)).toEqual(y),await n(u(c)[1]).toBe(E[1]-B[3])}),await a("opening slides it back to where it was",async()=>{await i.click(r),await n(r).toHaveAttribute(R,"true"),await n(h).not.toHaveAttribute("inert"),await n(getComputedStyle(h).visibility).toBe("visible"),await n(Ue(h)).toEqual(m?[]:n.arrayContaining(["grid-template-rows"])),await n(u(r)).toEqual(f),await n(u(d)).toEqual(y),await Ae(h),await n(u(r)).toEqual(f),await n(u(d)).toEqual(y),await n(u(h)).toEqual(B),await n(u(c)).toEqual(E),await n(o.getAllByRole(b,{name:"Spend"})[0]).toBeVisible()})}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:"{}",...J.parameters?.docs?.source},description:{story:`Icons with labels, filling the column the shell gives the rail. Items sit
directly in the rail or inside a section, whose items start under its
label. The current page is tinted, carries a bar on its leading edge and
has a heavier label.`,...J.parameters?.docs?.description}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [{
      label: 'Open by default',
      icon: ChartBarIcon,
      items: [{
        label: 'Spend',
        href: '#spend',
        selected: true
      }, {
        label: 'Invoices',
        href: '#invoices'
      }]
    }, {
      label: 'Closed to start',
      icon: GearIcon,
      open: false,
      items: [{
        label: 'Profile',
        href: '#profile'
      }]
    }, {
      label: 'Always shown',
      collapsible: false,
      items: [{
        label: 'Servicing',
        icon: WrenchIcon,
        href: '#servicing'
      }, {
        label: 'Vehicles',
        icon: CarIcon,
        href: '#vehicles'
      }]
    }]
  }
}`,...Z.parameters?.docs?.source},description:{story:`A section is a disclosure: its header button shows and hides the list below
it. Left alone it keeps its own state and starts open. Pass \`open\` with
\`onOpenChange\` to control it, which is how "Closed to start" begins closed
here. \`collapsible={false}\` turns the header into a small group label over
items that are always shown, drawn like any other item. The current page
here is inside a section. It is marked as a top-level page is, with its tint
and bar inside the section, clear of the section's rule.`,...Z.parameters?.docs?.description}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [{
      label: HOME,
      icon: HouseLineIcon,
      href: '#home'
    }, {
      label: BOOKINGS,
      icon: ClipboardCheckIcon,
      href: '#bookings'
    }, {
      label: REPORTS,
      icon: ChartBarIcon,
      open: false,
      items: [{
        label: 'Spend',
        href: '#spend',
        selected: true
      }, {
        label: 'Invoices',
        href: '#invoices'
      }]
    }, {
      label: 'Settings',
      icon: GearIcon,
      open: false,
      items: [{
        label: 'Profile',
        href: '#profile'
      }]
    }]
  },
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const rail = within(firstRail(canvasElement, args['aria-label']!));
    const markOf = (name: string) => getComputedStyle(rail.getAllByRole('button', {
      name
    })[0], '::before').content;
    await step('only the section holding the page is marked', async () => {
      await expect(markOf(REPORTS)).not.toBe('none');
      await expect(markOf('Settings')).toBe('none');
    });
  }
}`,...Q.parameters?.docs?.source},description:{story:`A closed section that holds the current page carries the bar and the
heavier label on its header, so the rail always shows where you are. Open
the section and the mark moves back to the page itself.`,...Q.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [{
      label: 'Default',
      icon: HouseLineIcon,
      href: '#default'
    }, {
      label: STATE.hovered,
      icon: ClipboardCheckIcon,
      href: '#hover'
    }, {
      label: STATE.focused,
      icon: CarIcon,
      href: '#focus'
    }, {
      label: 'Current page',
      icon: GaugeIcon,
      href: '#current',
      selected: true
    }, {
      label: STATE.currentHovered,
      icon: SteeringWheelIcon,
      href: '#current-hover',
      selected: true
    }, {
      label: 'Button',
      icon: WrenchIcon
    }, {
      label: 'Disabled',
      icon: ReceiptIcon,
      href: '#disabled',
      disabled: true
    }, {
      label: STATE.headerHovered,
      icon: ChartBarIcon,
      items: [{
        label: 'Nested',
        href: '#nested'
      }, {
        label: STATE.nestedHovered,
        href: '#nested-hover'
      }, {
        label: STATE.nestedFocused,
        href: '#nested-focus'
      }, {
        label: STATE.nestedCurrent,
        href: '#nested-current',
        selected: true
      }, {
        label: 'Nested, disabled',
        href: '#nested-disabled',
        disabled: true
      }, {
        label: 'Nested, with an icon',
        icon: GasPumpIcon,
        href: '#nested-icon'
      }]
    }, {
      label: STATE.headerFocused,
      icon: StorefrontIcon,
      open: false,
      items: [{
        label: 'Directory',
        href: '#directory'
      }]
    }]
  },
  play: async ({
    args,
    canvasElement
  }) => {
    // Every rail: a decorator may draw the story once per theme.
    const canvas = within(canvasElement);
    // A name that matches nothing would leave its state undrawn, and
    // the story would still pass.
    const rowsNamed = async (name: string) => {
      const rows = [...canvas.queryAllByRole(LINK, {
        name
      }), ...canvas.queryAllByRole('button', {
        name
      })];
      await expect(rows.length).toBeGreaterThan(0);
      return rows;
    };
    for (const name of [STATE.hovered, STATE.currentHovered, STATE.headerHovered, STATE.nestedHovered]) {
      for (const row of await rowsNamed(name)) row.dataset.hover = '';
    }
    for (const name of [STATE.focused, STATE.headerFocused, STATE.nestedFocused]) {
      for (const row of await rowsNamed(name)) {
        row.dataset.focusVisible = '';
      }
    }

    // A nested row, and with it its tint, bar and focus ring, starts
    // clear of the rule its section drops beside its rows. The icon-only
    // rail draws no rule.
    if (args.type === 'iconOnly') return;
    for (const name of [STATE.nestedHovered, STATE.nestedFocused, STATE.nestedCurrent]) {
      for (const row of await rowsNamed(name)) {
        const list = row.closest('ul')!;
        const rule = getComputedStyle(list, '::before');
        const ruleEnd = list.getBoundingClientRect().left + Number.parseFloat(rule.left) + Number.parseFloat(rule.width);
        await expect(row.getBoundingClientRect().left).toBeGreaterThan(ruleEnd);
      }
    }
  }
}`,..._.parameters?.docs?.source},description:{story:`Every state of a row, a section header and a nested row. An item with an
\`href\` is a link; without one it is a button. Disabled items leave the Tab
order. A pressed row takes the full tint for as long as it is held, and
hovering the current page changes nothing. A nested item may carry an icon
of its own, which starts where the section's label does.

Hover and keyboard focus cannot be held for a snapshot, so the story sets
\`data-hover\` and \`data-focus-visible\`, which the shared selectors also
answer to.`,..._.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'iconOnly',
    entries: [{
      label: HOME,
      icon: HouseLineIcon,
      href: '#home',
      selected: true
    }, {
      label: BOOKINGS,
      icon: ClipboardCheckIcon,
      href: '#bookings'
    }, {
      label: 'Vehicles',
      icon: CarIcon,
      href: '#vehicles'
    }, {
      label: REPORTS,
      icon: ChartBarIcon,
      items: [{
        label: 'Spend',
        icon: ReceiptIcon,
        href: '#spend'
      }, {
        label: 'Team',
        icon: UsersIcon,
        href: '#team'
      }]
    }]
  },
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    const rail = within(firstRail(canvasElement, args['aria-label']!));
    const home = rail.getAllByRole(LINK, {
      name: HOME
    })[0];
    const bookings = rail.getAllByRole(LINK, {
      name: BOOKINGS
    })[0];
    const tooltipLabels = () => openTooltips(canvasElement).map(tooltip => tooltip.textContent);
    await step('keeps every label as the accessible name', async () => {
      for (const name of [HOME, BOOKINGS, 'Vehicles', 'Spend', 'Team']) {
        await expect(rail.getAllByRole(LINK, {
          name
        })[0]).toBeVisible();
      }
      await expect(rail.getAllByRole('button', {
        name: REPORTS
      })[0]).toHaveAttribute(EXPANDED, 'true');
    });
    await step('shows the label in a tooltip on keyboard focus', async () => {
      bookings.focus();
      await waitFor(() => expect(tooltipLabels()).toEqual([BOOKINGS]));
      // The tooltip repeats the name, so it must not also describe the link.
      await expect(bookings).not.toHaveAttribute('aria-describedby');
    });
    await step('dismisses the tooltip with Escape, keeping focus', async () => {
      await userEvent.keyboard('{Escape}');
      await expect(tooltipLabels()).toEqual([]);
      await expect(bookings).toHaveFocus();
      bookings.blur();
    });
    await step('does not let tooltips trail behind the pointer', async () => {
      await userEvent.hover(home);
      await waitFor(() => expect(tooltipLabels()).toEqual([HOME]));
      await userEvent.hover(bookings);
      // Well inside the pause a hover outlives the pointer by.
      await waitFor(() => expect(tooltipLabels()).toEqual([BOOKINGS]), {
        timeout: 300
      });
    });
    await step('keeps the tooltip while the pointer rests on it', async () => {
      const surface = openTooltips(canvasElement)[0].firstElementChild!;
      // Straight from the row onto its tooltip.
      await userEvent.hover(surface);
      // Longer than that pause.
      await new Promise(resolve => setTimeout(resolve, 700));
      await expect(tooltipLabels()).toEqual([BOOKINGS]);
      await userEvent.unhover(surface);
      await waitFor(() => expect(tooltipLabels()).toEqual([]));
    });
  }
}`,...z.parameters?.docs?.source},description:{story:`Icons alone, one icon and its padding wide. Each label is still the item's
accessible name and appears in a tooltip on hover and on keyboard focus;
Escape dismisses it.
A collapsible section is set off by a hairline above and below. Its header
keeps a small caret, still toggles and still reports \`aria-expanded\`.`,...z.parameters?.docs?.description}}};ee.parameters={...ee.parameters,docs:{...ee.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'iconOnly',
    entries: [{
      label: HOME,
      icon: HouseLineIcon,
      href: '#home'
    }, {
      label: BOOKINGS,
      icon: ClipboardCheckIcon,
      href: '#bookings'
    }, {
      label: REPORTS,
      icon: ChartBarIcon,
      items: [{
        label: 'Spend',
        icon: ReceiptIcon,
        href: '#spend',
        selected: true
      }, {
        label: 'Fuel',
        icon: GaugeIcon,
        href: '#fuel'
      }]
    }, {
      label: 'Servicing',
      icon: WrenchIcon,
      open: false,
      items: [{
        label: 'Vehicles',
        icon: CarIcon,
        href: '#vehicles'
      }]
    }, {
      label: 'Settings',
      collapsible: false,
      items: [{
        label: 'Profile',
        icon: UserCircleIcon,
        href: '#profile'
      }, {
        label: 'Team',
        icon: UsersIcon,
        href: '#team'
      }, {
        label: 'Billing',
        icon: CreditCardIcon,
        href: '#billing',
        disabled: true
      }]
    }]
  }
}`,...ee.parameters?.docs?.source},description:{story:`Sections in the icon-only rail: an open section holding the current page, a
closed one, and a group whose label has become a hairline. One item is
disabled.`,...ee.parameters?.docs?.description}}};te.parameters={...te.parameters,docs:{...te.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [{
      label: 'Overview',
      href: '#overview',
      selected: true
    }, {
      label: 'Activity',
      href: '#activity'
    }, {
      label: 'Members',
      href: '#members'
    }, {
      label: 'Settings',
      href: '#settings'
    }]
  }
}`,...te.parameters?.docs?.source},description:{story:"The least a rail can hold: items with a label and nothing else.",...te.parameters?.docs?.description}}};ne.parameters={...ne.parameters,docs:{...ne.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [{
      label: HOME,
      icon: HouseLineIcon,
      href: '#home'
    }, {
      label: BOOKINGS,
      icon: ClipboardCheckIcon,
      href: '#bookings'
    }, {
      label: 'Vehicles',
      icon: CarIcon,
      href: '#vehicles'
    }, {
      label: 'Drivers',
      icon: SteeringWheelIcon,
      href: '#drivers'
    }, {
      label: 'Servicing',
      icon: WrenchIcon,
      items: [{
        label: 'Schedule',
        href: '#schedule'
      }, {
        label: 'History',
        href: '#history'
      }, {
        label: 'Recalls',
        href: '#recalls'
      }]
    }, {
      label: REPORTS,
      icon: ChartBarIcon,
      items: [{
        label: 'Spend',
        href: '#spend',
        selected: true
      }, {
        label: 'Invoices',
        href: '#invoices'
      }, {
        label: 'Fuel',
        href: '#fuel'
      }, {
        label: 'Utilisation',
        href: '#utilisation'
      }]
    }, {
      label: 'Suppliers',
      icon: StorefrontIcon,
      open: false,
      items: [{
        label: 'Directory',
        href: '#directory'
      }]
    }, {
      label: 'Settings',
      icon: GearIcon,
      collapsible: false,
      items: [{
        label: 'Profile',
        icon: UserCircleIcon,
        href: '#profile'
      }, {
        label: 'Team',
        icon: UsersIcon,
        href: '#team'
      }, {
        label: 'Billing',
        icon: CreditCardIcon,
        href: '#billing',
        disabled: true
      }]
    }]
  }
}`,...ne.parameters?.docs?.source},description:{story:`The densest realistic rail: a whole application's navigation, with open and
closed sections, a plain group, and the current page two levels in.`,...ne.parameters?.docs?.description}}};ae.parameters={...ae.parameters,docs:{...ae.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Hauptnavigation',
    entries: [{
      label: 'Fahrzeugflottenverwaltungsübersicht und Wartungsplanung',
      icon: CarIcon,
      href: '#flotte',
      selected: true
    }, {
      label: 'Wartungstermine und Rechnungsprüfung',
      icon: ClipboardCheckIcon,
      href: '#wartung'
    }, {
      label: 'Start',
      icon: HouseLineIcon,
      href: '#start'
    }, {
      label: 'Benutzer- und Berechtigungsverwaltung',
      icon: UsersIcon,
      items: [{
        label: 'Abrechnungseinstellungen für Unternehmenskunden',
        href: '#abrechnung'
      }, {
        label: 'Rollen',
        href: '#rollen'
      }]
    }, {
      label: 'Abrechnungs- und Unternehmenseinstellungen verwalten',
      collapsible: false,
      items: [{
        label: 'Einstellungen',
        icon: GearIcon,
        href: '#einstellungen'
      }]
    }]
  },
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    await canvasElement.ownerDocument.fonts.ready;
    const railElement = firstRail(canvasElement, args['aria-label']!);
    const rail = within(railElement);
    const longLabel = args.entries[0].label;
    const long = rail.getAllByRole(LINK, {
      name: longLabel
    })[0];
    const short = rail.getAllByRole(LINK, {
      name: args.entries[2].label
    })[0];
    if (!isColumnWide(canvasElement)) {
      await step('a long label wraps and has no tooltip', () => expectWrappedWithoutTooltip(canvasElement, long, short));
      return;
    }
    await step('long labels do not widen the rail or wrap', async () => {
      await expect(boxOf(railElement)[2]).toBe(columnWidthOf(railElement));
      await expect(railElement.scrollWidth).toBe(railElement.clientWidth);
      await expect(boxOf(long)[3]).toBe(boxOf(short)[3]);
    });
    await step('a cut label is shown in full in a tooltip on hover', async () => {
      await userEvent.hover(long);
      const [tooltip] = await page(canvasElement).findAllByRole(TOOLTIP);
      await expect(tooltip).toHaveTextContent(longLabel);
      await userEvent.unhover(long);
      await userEvent.keyboard('{Escape}');
      await expect(openTooltips(canvasElement)).toHaveLength(0);
    });
    await step('a label that fits gets no tooltip', async () => {
      short.focus();
      // let the focus update render before checking nothing opened
      await new Promise(requestAnimationFrame);
      await expect(openTooltips(canvasElement)).toHaveLength(0);
    });
    await step('a cut label is shown in full on keyboard focus too', async () => {
      long.focus();
      const [tooltip] = await page(canvasElement).findAllByRole(TOOLTIP);
      await expect(tooltip).toHaveTextContent(longLabel);
      long.blur();
    });
  }
}`,...ae.parameters?.docs?.source},description:{story:`German. From the tablet breakpoint up a label keeps to one line and never
widens the rail: one too long for the row is cut with an ellipsis, stays
whole for assistive technology, and is shown in full in a tooltip on hover
and focus. On a narrower screen, where the rail is a menu, it wraps. A
group label always wraps, so it is never cut.`,...ae.parameters?.docs?.description}}};oe.parameters={...oe.parameters,docs:{...oe.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'メインナビゲーション',
    entries: [{
      label: 'ホーム',
      icon: HouseLineIcon,
      href: '#home',
      selected: true
    }, {
      label: '車両メンテナンスのスケジュール管理と請求書の確認',
      icon: ClipboardCheckIcon,
      href: '#maintenance'
    }, {
      label: '設定',
      icon: GearIcon,
      href: '#settei'
    }, {
      label: 'ユーザーと権限の管理',
      icon: UsersIcon,
      items: [{
        label: '法人のお客様向けの請求設定と支払い方法',
        href: '#seikyuu-settei'
      }, {
        label: '請求書',
        href: '#seikyuusho'
      }]
    }]
  }
}`,...oe.parameters?.docs?.source},description:{story:`Japanese. From the tablet breakpoint up a label too long for its row is cut
with an ellipsis and shown in full in a tooltip. On a narrower screen it
wraps.`,...oe.parameters?.docs?.description}}};ie.parameters={...ie.parameters,docs:{...ie.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div dir="rtl">
                <Story />
            </div>],
  args: {
    'aria-label': 'ناوبری اصلی',
    entries: [{
      label: 'خانه',
      icon: HouseLineIcon,
      href: '#home',
      selected: true
    }, {
      label: 'نوبت‌ها',
      icon: ClipboardCheckIcon,
      href: '#bookings'
    }, {
      label: 'خودروها',
      icon: CarIcon,
      href: '#vehicles'
    }, {
      label: 'گزارش‌ها',
      icon: ChartBarIcon,
      items: [{
        label: 'هزینه‌ها',
        href: '#spend'
      }, {
        label: 'فاکتورها',
        href: '#invoices'
      }]
    }, {
      label: 'تنظیمات',
      icon: GearIcon,
      open: false,
      items: [{
        label: 'پروفایل',
        href: '#profile'
      }]
    }]
  }
}`,...ie.parameters?.docs?.source},description:{story:`Persian, set right to left. The rail mirrors: icons lead from the right, the
current page's bar is on the right, and a closed caret points left.`,...ie.parameters?.docs?.description}}};se.parameters={...se.parameters,docs:{...se.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    type: 'iconOnly',
    entries: [{
      label: 'Overview',
      href: '#overview',
      selected: true
    }, {
      label: 'Activity',
      href: '#activity'
    }, {
      label: 'Members',
      href: '#members'
    }, {
      label: 'Settings',
      href: '#settings'
    }, {
      label: 'Servicing',
      href: '#servicing'
    }]
  }
}`,...se.parameters?.docs?.source},description:{story:`Items with no icon, in the icon-only rail. Each shows the first two
characters of its label where the icon would be, never a label cut short.
Two labels can start alike, as the last two here do, which is why every
item should have an icon if the rail can be shown this way.`,...se.parameters?.docs?.description}}};le.parameters={...le.parameters,docs:{...le.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    type: 'iconOnly',
    entries: ItemStates.args!.entries!.map(entry => ({
      ...entry,
      items: entry.items?.map((item, index) => ({
        ...item,
        icon: item.icon ?? NESTED_ICONS[index % NESTED_ICONS.length]
      }))
    }))
  },
  play: ItemStates.play
}`,...le.parameters?.docs?.source},description:{story:"The states of `Item States` in the icon-only rail, where a row's tint is\na square tile and a section header carries its caret in the corner.",...le.parameters?.docs?.description}}};re.parameters={...re.parameters,docs:{...re.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: IconOnly.args,
  play: async ({
    args,
    canvasElement
  }) => {
    const rail = within(firstRail(canvasElement, args['aria-label']!));
    rail.getAllByRole(LINK, {
      name: BOOKINGS
    })[0].focus();
    const [tooltip] = await page(canvasElement).findAllByRole(TOOLTIP);
    await expect(tooltip).toHaveTextContent(BOOKINGS);
  }
}`,...re.parameters?.docs?.source},description:{story:"The icon-only tooltip, held open by keyboard focus for the snapshot.",...re.parameters?.docs?.description}}};ce.parameters={...ce.parameters,docs:{...ce.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    entries: [{
      label: 'Start',
      icon: HouseLineIcon,
      href: '#start'
    }, {
      label: 'Wartungstermine und Rechnungsprüfung für alle Fahrzeuge',
      icon: ClipboardCheckIcon,
      href: '#wartung'
    }, {
      label: 'Einstellungen',
      icon: GearIcon,
      href: '#einstellungen'
    }]
  },
  play: async ({
    args,
    canvasElement
  }) => {
    const rail = within(firstRail(canvasElement, args['aria-label']!));
    const [short, long] = rail.getAllByRole(LINK);
    if (!isColumnWide(canvasElement)) {
      await expectWrappedWithoutTooltip(canvasElement, long, short);
      return;
    }
    long.focus();
    const [tooltip] = await page(canvasElement).findAllByRole(TOOLTIP);
    await expect(tooltip).toHaveTextContent('Wartungstermine');
  }
}`,...ce.parameters?.docs?.source},description:{story:`A label cut by the expanded rail, with its tooltip held open by keyboard
focus for the snapshot. The tooltip opens beside the row, so the rows above
and below stay in view. On a narrow screen the label wraps and needs none.`,...ce.parameters?.docs?.description}}};de.parameters={...de.parameters,docs:{...de.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  play: async ({
    args,
    canvasElement,
    userEvent
  }) => {
    const rail = within(firstRail(canvasElement, args['aria-label']!));
    await userEvent.tab();
    await expect(rail.getAllByRole(LINK, {
      name: HOME
    })[0]).toHaveFocus();
  }
}`,...de.parameters?.docs?.source},description:{story:`Real keyboard focus on the current page: the ring is drawn inside the row,
over the tint and around the bar, so the rail never clips it.`,...de.parameters?.docs?.description}}};he.parameters={...he.parameters,docs:{...he.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', 'skip-themes'],
  args: {
    entries: [...ENTRIES.slice(0, 4), {
      label: 'Drivers',
      icon: SteeringWheelIcon,
      href: '#drivers'
    }, {
      label: 'Suppliers',
      icon: StorefrontIcon,
      href: '#suppliers'
    }, {
      label: 'Approvals',
      icon: CheckCircleIcon,
      href: '#approvals'
    }, {
      label: 'Fuel',
      icon: GasPumpIcon,
      href: '#fuel'
    }, {
      label: 'Costs',
      icon: CurrencyDollarIcon,
      href: '#costs'
    }, {
      label: 'Preferences',
      icon: GearIcon,
      href: '#preferences'
    }, {
      label: 'Sign out',
      icon: SignOutIcon
    }]
  },
  render: ({
    entries,
    onItemClick,
    ...args
  }) => <Box display="flex" style={{
    blockSize: '24rem'
  }}>
            <Box display="flex" flexShrink="0" style={columnStyle(args.type)}>
                <SideNav {...args}>
                    <Entries entries={entries} onItemClick={onItemClick} />
                </SideNav>
            </Box>
        </Box>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const railElement = firstRail(canvasElement, args['aria-label']!);
    const rail = within(railElement);
    await step('the rail scrolls and every row ends at the same edge inside it', async () => {
      await expect(railElement.scrollHeight).toBeGreaterThan(railElement.clientHeight);
      await expect(railElement.scrollWidth).toBe(railElement.clientWidth);
      const ends = rowBoxesOf(railElement).map(([x,, width]) => x + width);
      await expect(new Set(ends).size).toBe(1);
      await expect(ends[0]).toBeLessThan(boxOf(railElement)[0] + railElement.clientWidth);
    });
    await step('focus scrolls a row into view, never sideways', async () => {
      const last = rail.getAllByRole('button', {
        name: 'Sign out'
      })[0];
      last.focus();
      await expect(railElement.scrollTop).toBeGreaterThan(0);
      await expect(railElement.scrollLeft).toBe(0);
      const [, railTop,, railHeight] = boxOf(railElement);
      const [, top,, height] = boxOf(last);
      await expect(top + height).toBeLessThanOrEqual(railTop + railHeight);
      last.blur();
    });
  }
}`,...he.parameters?.docs?.source},description:{story:`More items than the shell is tall. The shell has a definite height here, so
the rail scrolls. The rows keep to the rail beside any scrollbar, and focus
brings a row into view without moving the rail sideways.`,...he.parameters?.docs?.description}}};ue.parameters={...ue.parameters,docs:{...ue.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', 'skip-themes'],
  args: {
    entries: [...ENTRIES, {
      label: 'Help',
      icon: WrenchIcon,
      href: '#help',
      disabled: true
    }, {
      label: 'Sign out',
      icon: UsersIcon
    }]
  },
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    const rail = within(firstRail(canvasElement, args['aria-label']!));
    const reports = rail.getAllByRole('button', {
      name: REPORTS
    })[0];
    const settings = rail.getAllByRole('button', {
      name: 'Settings'
    })[0];
    const signOut = rail.getAllByRole('button', {
      name: 'Sign out'
    })[0];
    await step('marks only the selected item as the current page', async () => {
      await expect(rail.getAllByRole(LINK, {
        name: HOME
      })[0]).toHaveAttribute('aria-current', 'page');
      await expect(rail.getAllByRole(LINK, {
        name: BOOKINGS
      })[0]).not.toHaveAttribute('aria-current');
    });
    await step('closes and reopens a section from the keyboard', async () => {
      reports.focus();
      await expect(reports).toHaveAttribute(EXPANDED, 'true');
      await userEvent.keyboard('{Enter}');
      await expect(reports).toHaveAttribute(EXPANDED, 'false');
      // The list slides shut before it leaves the page.
      await waitFor(() => expect(rail.queryByRole(LINK, {
        name: 'Spend'
      })).toBeNull());
      await userEvent.keyboard(' ');
      await expect(reports).toHaveAttribute(EXPANDED, 'true');
      await waitFor(() => expect(rail.getAllByRole(LINK, {
        name: 'Spend'
      })[0]).toBeVisible());
      await expect(reports).toHaveFocus();
    });
    await step('opens a controlled section that starts closed', async () => {
      await expect(settings).toHaveAttribute('aria-expanded', 'false');
      await expect(rail.queryByRole(LINK, {
        name: 'Profile'
      })).toBeNull();
      await userEvent.click(settings);
      await expect(settings).toHaveAttribute(EXPANDED, 'true');
      await waitFor(() => expect(rail.getAllByRole(LINK, {
        name: 'Profile'
      })[0]).toBeVisible());
      await userEvent.click(settings);
      await expect(settings).toHaveAttribute('aria-expanded', 'false');
      // A browser skips the closing list at once, as it is inert;
      // the simulated Tab knows only \`visibility\`, which follows
      // once the list has slid shut.
      await waitFor(() => expect(rail.queryByRole(LINK, {
        name: 'Profile'
      })).toBeNull());
    });
    await step('moves through items with Tab, skipping closed sections and disabled items', async () => {
      reports.focus();
      await userEvent.tab();
      await expect(rail.getAllByRole(LINK, {
        name: 'Spend'
      })[0]).toHaveFocus();
      await userEvent.tab();
      await expect(rail.getAllByRole(LINK, {
        name: 'Invoices'
      })[0]).toHaveFocus();
      await userEvent.tab();
      await expect(settings).toHaveFocus();
      await userEvent.tab();
      await expect(signOut).toHaveFocus();
    });
    await step('leaves the arrow keys alone: it is navigation, not a menu', async () => {
      await userEvent.keyboard('{ArrowUp}{ArrowDown}');
      await expect(signOut).toHaveFocus();
    });
    await step('activates a button item from the keyboard', async () => {
      await userEvent.keyboard('{Enter}');
      await expect(args.onItemClick).toHaveBeenCalledTimes(1);
    });
    await step('tints an item on hover, but never a disabled one', async () => {
      const bookings = rail.getAllByRole(LINK, {
        name: BOOKINGS
      })[0];
      const help = rail.getAllByRole(LINK, {
        name: 'Help'
      })[0];
      const atRest = tintOf(bookings);

      // \`data-hover\` stands in for the pointer; see Item States.
      bookings.dataset.hover = '';
      help.dataset.hover = '';
      await waitFor(() => expect(tintOf(bookings)).not.toBe(atRest));
      await expect(tintOf(help)).toBe(atRest);
      delete bookings.dataset.hover;
      delete help.dataset.hover;
    });
    await step('mirrors a closed caret in a right-to-left rail', async () => {
      const railElement = firstRail(canvasElement, args['aria-label']!);
      const caret = settings.lastElementChild!;
      await expect(settings).toHaveAttribute(EXPANDED, 'false');
      railElement.dir = 'rtl';
      await waitFor(() => expect(getComputedStyle(caret).transform).toBe('matrix(-1, 0, 0, 1, 0, 0)'));
      railElement.removeAttribute('dir');
    });
  }
}`,...ue.parameters?.docs?.source},description:{story:`Behaviour coverage. Kept off the docs page but left in the sidebar, so you can
watch the steps run in the Interactions panel.`,...ue.parameters?.docs?.description}}};pe.parameters={...pe.parameters,docs:{...pe.parameters?.docs,source:{originalSource:`{
  args: {
    toggleLabel: TOGGLE_LABEL
  },
  render: args => <ColumnAnimatingShell {...args} />
}`,...pe.parameters?.docs?.source},description:{story:`The shell's recipe for moving the rail's width when the layout changes. The
rail's labels fade in by themselves; the column is the shell's to animate.`,...pe.parameters?.docs?.description}}};me.parameters={...me.parameters,docs:{...me.parameters?.docs,source:{originalSource:`{
  name: 'Interaction Test: layout switch',
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    toggleLabel: TOGGLE_LABEL
  },
  render: args => <ColumnAnimatingShell {...args} />,
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
    const toggle = within(canvasElement).getAllByRole('button', {
      name: args.toggleLabel
    })[0];
    const railElement = firstRail(canvasElement, args['aria-label']!);
    const labelFades = () => railElement.getAnimations({
      subtree: true
    }).filter(animation => animation instanceof CSSAnimation);
    const shellMoves = () => railElement.parentElement!.parentElement!.getAnimations();
    await step('the first paint shows its labels at once', async () => {
      await expect(labelFades()).toHaveLength(0);
      await canvasElement.ownerDocument.fonts.ready;
    });
    await step('the icon-only rail fades nothing in', async () => {
      await userEvent.click(toggle);
      await expect(railElement).toHaveAttribute('data-type', 'iconOnly');
      await expect(labelFades()).toHaveLength(0);
      await expect(shellMoves()).toHaveLength(reduced ? 0 : 1);
      await Promise.all(shellMoves().map(({
        finished
      }) => finished));
    });
    await step('expanded again, every label fades in', async () => {
      await userEvent.click(toggle);
      await expect(railElement).toHaveAttribute('data-type', 'textIcon');
      const fades = labelFades();
      await expect(fades.map(({
        effect
      }) => (effect as KeyframeEffect).target?.textContent).toSorted()).toEqual(reduced ? [] : labelsOf(args.entries).toSorted());
      // Opacity alone, so no label moves.
      for (const fade of fades) await expect((fade.effect as KeyframeEffect).getKeyframes().flatMap(frame => Object.keys(frame)).filter(key => !['composite', 'computedOffset', 'easing', 'offset'].includes(key))).toEqual(['opacity']);
      await expect(shellMoves()).toHaveLength(reduced ? 0 : 1);
      await Promise.all([...fades, ...shellMoves()].map(({
        finished
      }) => finished));
      await expect(labelFades()).toHaveLength(0);
    });
  }
}`,...me.parameters?.docs?.source},description:{story:`The labels first drawn are simply there. After the layout changes they fade
in, and only they do; the shell animates its column. Under reduced motion
nothing moves.`,...me.parameters?.docs?.description}}};fe.parameters={...fe.parameters,docs:{...fe.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', 'skip-themes'],
  args: {
    toggleLabel: TOGGLE_LABEL
  },
  render: function Render({
    entries,
    onItemClick,
    toggleLabel,
    type,
    ...args
  }) {
    const [current, setCurrent] = useState(type);
    return <>
                {/*
                 * The toggle sits above the shell, so the rail's width never
                 * changes the height of what holds it.
                 */}
                <Box padding="2">
                    <Button size="small" variant="secondary" withDoubleClicks onClick={() => setCurrent(current === 'iconOnly' ? 'textIcon' : 'iconOnly')}>
                        {toggleLabel}
                    </Button>
                </Box>
                <Shell type={current} nav={<SideNav {...args} type={current}>
                            <Entries entries={entries} onItemClick={onItemClick} />
                        </SideNav>} />
            </>;
  },
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    await canvasElement.ownerDocument.fonts.ready;
    const canvas = within(canvasElement);
    const railElement = firstRail(canvasElement, args['aria-label']!);
    const rail = within(railElement);
    const home = rail.getAllByRole(LINK, {
      name: HOME
    })[0];
    const reports = rail.getAllByRole('button', {
      name: REPORTS
    })[0];
    const toggle = canvas.getAllByRole('button', {
      name: args.toggleLabel
    })[0];
    const expectNothingMoved = async (railBox: number[], rowBoxes: number[][]) => {
      await expect(boxOf(railElement)).toEqual(railBox);
      await expect(rowBoxesOf(railElement)).toEqual(rowBoxes);
    };
    const driveStates = async () => {
      const railBox = boxOf(railElement);
      const rowBoxes = rowBoxesOf(railElement);

      // Hover, which also opens a tooltip in the icon-only rail.
      await userEvent.hover(home);
      await expectNothingMoved(railBox, rowBoxes);

      // Keyboard focus, two rows down.
      home.focus();
      await userEvent.tab();
      await userEvent.tab();
      await expectNothingMoved(railBox, rowBoxes);

      // Closing a section moves only what sits below it.
      await userEvent.click(reports);
      await expect(reports).toHaveAttribute(EXPANDED, 'false');
      await expect(boxOf(railElement)).toEqual(railBox);
      await expect(boxOf(home)).toEqual(rowBoxes[0]);

      // Opening it again puts every row back where it was, once it
      // has slid open.
      await userEvent.click(reports);
      await expect(reports).toHaveAttribute(EXPANDED, 'true');
      await settled(railElement);
      await expectNothingMoved(railBox, rowBoxes);
      await userEvent.unhover(reports);
      await userEvent.keyboard('{Escape}');
    };

    /** Block position and size only: what a change of width must leave alone. */
    const blockBoxes = () => rowBoxesOf(railElement).map(([, y,, height]) => [y, height]);
    await step('the expanded rail fills its column and nothing in it moves', async () => {
      await expect(boxOf(railElement)[2]).toBe(columnWidthOf(railElement));
      await driveStates();
    });
    const [x, y, width, height] = boxOf(railElement);
    const expandedBlockBoxes = blockBoxes();
    await step('switching to icon-only changes inline sizes alone', async () => {
      await userEvent.click(toggle);
      await waitFor(() => expect(boxOf(railElement)).toEqual([x, y, WIDTH_ICON_ONLY, height]));
      await expect(blockBoxes()).toEqual(expandedBlockBoxes);
    });
    await step('nothing in the icon-only rail moves, tooltips included', async () => {
      await driveStates();
      const railBox = boxOf(railElement);
      const rowBoxes = rowBoxesOf(railElement);
      home.focus();
      const [tooltip] = await page(canvasElement).findAllByRole(TOOLTIP);
      await expect(tooltip).toHaveTextContent(HOME);
      await expectNothingMoved(railBox, rowBoxes);
      home.blur();
    });
    await step('switching back restores the expanded width', async () => {
      await userEvent.click(toggle);
      await waitFor(() => expect(boxOf(railElement)).toEqual([x, y, width, height]));
      await expect(blockBoxes()).toEqual(expandedBlockBoxes);
    });
  }
}`,...fe.parameters?.docs?.source},description:{story:`Zero layout shift, as a test. Hovering, focusing, opening tooltips and
toggling sections never move the rail or any row in it. The expanded rail
fills its column and the icon-only rail keeps its own width. Switching
\`type\` changes inline sizes only: every row keeps its block position and
size.`,...fe.parameters?.docs?.description}}};be.parameters={...be.parameters,docs:{...be.parameters?.docs,source:{originalSource:`{
  name: 'Interaction Test: section motion',
  // Test fixture: drives the motion, shows nothing Standard does not
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    await canvasElement.ownerDocument.fonts.ready;
    const railElement = firstRail(canvasElement, args['aria-label']!);
    const rail = within(railElement);
    const reports = rail.getAllByRole('button', {
      name: REPORTS
    })[0];
    const settings = rail.getAllByRole('button', {
      name: 'Settings'
    })[0];
    const vehicles = rail.getAllByRole(LINK, {
      name: 'Vehicles'
    })[0];
    const clip = clipOf(reports);
    const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
    await step('moves only where motion is welcome', async () => {
      // Both the closed and the open rules: the clip carries the
      // classes of both while open.
      const moving = listOf(clip.classList).flatMap(className => rulesFor(className)).filter(({
        rule
      }) => rule.style
      // The shorthand: its longhands read empty while it
      // holds a var().
      .getPropertyValue('transition').includes('grid-template-rows'));
      await expect(moving.length).toBeGreaterThan(0);
      for (const {
        media
      } of moving) await expect(media.join(' ')).toContain('prefers-reduced-motion: no-preference');
    });
    const header = boxOf(reports);
    const above = boxOf(vehicles);
    const below = boxOf(settings);
    const open = boxOf(clip);
    await step('closing slides the list shut', async () => {
      await userEvent.click(reports);
      await expect(reports).toHaveAttribute(EXPANDED, 'false');
      // Out of the Tab order and the accessibility tree at once, but
      // still drawn while it slides shut.
      await expect(clip).toHaveAttribute('inert');
      await expect(getComputedStyle(clip).visibility).toBe(reduced ? 'hidden' : 'visible');
      await expect(transitioning(clip)).toEqual(reduced ? [] : expect.arrayContaining(['grid-template-rows']));
      // Mid-way, nothing above the section has moved.
      await expect(boxOf(reports)).toEqual(header);
      await expect(boxOf(vehicles)).toEqual(above);
      await settled(clip);
      await expect(boxOf(clip)[3]).toBe(0);
      await expect(getComputedStyle(clip).visibility).toBe('hidden');
      await expect(rail.queryByRole(LINK, {
        name: 'Spend'
      })).toBeNull();
      await expect(boxOf(reports)).toEqual(header);
      await expect(boxOf(vehicles)).toEqual(above);
      await expect(boxOf(settings)[1]).toBe(below[1] - open[3]);
    });
    await step('opening slides it back to where it was', async () => {
      await userEvent.click(reports);
      await expect(reports).toHaveAttribute(EXPANDED, 'true');
      await expect(clip).not.toHaveAttribute('inert');
      // Visible from the start, so the rows are seen arriving.
      await expect(getComputedStyle(clip).visibility).toBe('visible');
      await expect(transitioning(clip)).toEqual(reduced ? [] : expect.arrayContaining(['grid-template-rows']));
      await expect(boxOf(reports)).toEqual(header);
      await expect(boxOf(vehicles)).toEqual(above);
      await settled(clip);
      await expect(boxOf(reports)).toEqual(header);
      await expect(boxOf(vehicles)).toEqual(above);
      await expect(boxOf(clip)).toEqual(open);
      await expect(boxOf(settings)).toEqual(below);
      await expect(rail.getAllByRole(LINK, {
        name: 'Spend'
      })[0]).toBeVisible();
    });
  }
}`,...be.parameters?.docs?.source},description:{story:`A section slides open and shut: the rows below it move with the caret
instead of jumping, and nothing above it moves. A closed list leaves the Tab
order and the accessibility tree at once, and takes no room once shut.
Under reduced motion it opens and closes instantly.`,...be.parameters?.docs?.description}}};const Cn=["Standard","Sections","CurrentPageInAClosedSection","ItemStates","IconOnly","IconOnlySections","WithoutIcons","ManyItems","LongCopyInGerman","LongCopyInJapanese","RightToLeft","IconOnlyFallback","IconOnlyItemStates","IconOnlyTooltip","TruncatedLabelTooltip","Focused","Overflowing","InteractionTest","AnimatedShell","LayoutSwitchInteractionTest","ZeroLayoutShift","SectionMotionInteractionTest"];export{pe as AnimatedShell,Q as CurrentPageInAClosedSection,de as Focused,z as IconOnly,se as IconOnlyFallback,le as IconOnlyItemStates,ee as IconOnlySections,re as IconOnlyTooltip,ue as InteractionTest,_ as ItemStates,me as LayoutSwitchInteractionTest,ae as LongCopyInGerman,oe as LongCopyInJapanese,ne as ManyItems,he as Overflowing,ie as RightToLeft,be as SectionMotionInteractionTest,Z as Sections,J as Standard,ce as TruncatedLabelTooltip,te as WithoutIcons,fe as ZeroLayoutShift,Cn as __namedExportsOrder,On as default};
