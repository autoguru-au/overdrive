import{F as W,r as u,u as pe,m as ke,e as l,B as F,H as nt,p as ye}from"./iframe-4ySu__hK.js";import{B as ot}from"./Button-BIWkgtyo.js";import{I as qe}from"./Icon-BMneHP-C.js";import{E as it}from"./Positioner-f2oLPXnk.js";import{T as Ee}from"./Text-FkWMH2G_.js";import{u as st}from"./useTooltip-CzDbM_bR.js";import{V as Fe}from"./VisuallyHidden-BUyVHwur.js";import{I as lt}from"./CaretRightIcon-A6rhO2By.js";import{I as N,a as Ve,b as De,c as _e,d as Be,e as Te,f as rt}from"./UserCircleIcon-BOTrZP4J.js";import{I as A,a as Ie}from"./ReceiptIcon-DCK3cC9G.js";import{a as V,I as G}from"./UsersIcon-qU9AMrul.js";import{I as H}from"./GearIcon-BYxaIVra.js";import{I as L}from"./CarIcon-4d1ebi26.js";import{I as we}from"./WrenchIcon-nDFF0lBE.js";import{I as Oe}from"./StorefrontIcon-O1VJRqUH.js";import{I as ct}from"./CheckCircleIcon-BSozH64A.js";import{I as dt}from"./CurrencyDollarIcon-CKDV3wnW.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-BdjAlIIv.js";import"./resolveResponsiveProps-CxhLSyfB.js";import"./Portal-JX_chZ7l.js";import"./index-B8WHU9Wr.js";import"./index-Bp5iCRkX.js";var ht=W({defaultClassName:"kfxy7e1",variantClassNames:{type:{iconOnly:"kfxy7e2",textIcon:"kfxy7e3"}},defaultVariants:{type:"textIcon"},compoundVariants:[]}),ut=W({defaultClassName:"kfxy7e4",variantClassNames:{type:{iconOnly:"kfxy7e5",textIcon:"kfxy7e6"}},defaultVariants:{type:"textIcon"},compoundVariants:[]}),pt="kfxy7e7",We="kfxy7e8",mt="kfxy7e9",ft="kfxy7ea",bt="kfxy7eb",wt=W({defaultClassName:"kfxy7ec",variantClassNames:{disabled:{true:"kfxy7ed"},hanging:{true:"kfxy7ee"},selected:{true:"kfxy7ef"}},defaultVariants:{},compoundVariants:[]}),Le="kfxy7eg",gt="kfxy7eh",yt="kfxy7ei",vt=W({defaultClassName:"kfxy7ek kfxy7ej",variantClassNames:{leading:{false:"kfxy7el",true:"kfxy7em"}},defaultVariants:{},compoundVariants:[]}),Et=W({defaultClassName:"kfxy7en",variantClassNames:{compact:{true:"kfxy7eo"},open:{true:"kfxy7ep"}},defaultVariants:{},compoundVariants:[[{compact:!0,open:!0},"kfxy7eq"]]}),It=W({defaultClassName:"kfxy7er",variantClassNames:{type:{iconOnly:"kfxy7es",textIcon:"kfxy7et"}},defaultVariants:{type:"textIcon"},compoundVariants:[]}),xt=W({defaultClassName:"kfxy7eu",variantClassNames:{indented:{false:"kfxy7ev",true:"kfxy7ew"}},defaultVariants:{indented:!1},compoundVariants:[]}),St="kfxy7ex";const Ge=u.createContext("textIcon"),Me=()=>u.useContext(Ge),Ke=u.createContext(!0),ze=()=>u.useContext(Ke),Ue=u.createContext(!1),kt=()=>u.useContext(Ue),_=({type:e="textIcon",children:t,"aria-label":a="Main",className:n,testId:i})=>{const{Component:s,componentProps:c}=pe({as:"nav",className:[ht({type:e}),n],odComponent:"side-nav",testId:i,"aria-label":a,...ke({type:e})}),{Component:r,componentProps:d}=pe({as:"ul",className:ut({type:e})});return l.createElement(Ge.Provider,{value:e},l.createElement(s,{...c},l.createElement(r,{...d},t)))};_.displayName="SideNav";try{_.displayName="SideNav",_.__docgenInfo={description:`SideNav is the vertical navigation rail of an application shell. It holds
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
first paint is already the right width; SideNav stores nothing itself.`,name:"type",required:!1,type:{name:"enum",value:[{value:'"iconOnly"'},{value:'"textIcon"'}]}},children:{defaultValue:null,description:"`SideNavItem` and `SideNavSection` elements",name:"children",required:!0,type:{name:"ReactNode"}},"aria-label":{defaultValue:{value:"Main"},description:"Accessible name of the navigation landmark. Pass a translated string.",name:"aria-label",required:!1,type:{name:"string"}},className:{defaultValue:null,description:"Additional class name for the rail",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const Bt=500;let ve;const Tt=e=>Array.from(e.trim()).slice(0,2).join(""),me=({as:e,label:t,icon:a,trailing:n,disabled:i=!1,selected:s,rowProps:c})=>{const r=Me()==="iconOnly",d=ze(),h=kt(),w=u.useRef(null),g=u.useRef(!1),S=u.useRef(!1),k=u.useRef(void 0),[B,I]=u.useState(!1),{PositionedTooltip:M,triggerRef:K}=st({isOpen:B}),p=u.useCallback(()=>{clearTimeout(k.current),ve?.owner===k&&(ve=void 0)},[]),f=u.useCallback(()=>{const P=w.current,xe=P!==null&&P.scrollWidth>P.clientWidth;I((g.current||S.current)&&(r||xe))},[r]),C=u.useCallback(()=>{p(),g.current=!1,S.current=!1,I(!1)},[p]),Ae=()=>{p(),g.current=!1,f()},Ce=()=>{p(),ve?.close(),g.current=!0,f()},Re=()=>{p(),k.current=setTimeout(Ae,Bt),ve={owner:k,close:Ae}},Qe=()=>{S.current=!0,f()},et=()=>{S.current=!1,f()},tt=P=>{C(),c?.onClick?.(P)};u.useEffect(f,[r,f]),u.useEffect(()=>{d||C()},[C,d]),u.useEffect(()=>p,[p]),u.useEffect(()=>{if(!B)return;const P=xe=>{xe.key==="Escape"&&C()};return document.addEventListener("keydown",P),()=>document.removeEventListener("keydown",P)},[C,B]);const at=e,He=i?"tertiary":"primary";return l.createElement(l.Fragment,null,l.createElement(at,{...c,ref:K,className:wt({disabled:i,hanging:h&&!r,selected:s}),onBlur:et,onClick:tt,onFocus:Qe,onMouseEnter:Ce,onMouseLeave:Re},a?l.createElement("span",{"aria-hidden":!0,className:Le},l.createElement(qe,{icon:a,size:"100%",className:gt})):null,r&&!a?l.createElement("span",{"aria-hidden":!0,className:Le},l.createElement(Ee,{as:"span",size:"2",weight:"semiBold",color:He,className:yt},Tt(t))):null,r?l.createElement(Fe,{as:"span"},t):l.createElement(Ee,{as:"span",ref:w,size:h?"p2":"p1",weight:s?"semiBold":"normal",color:He,className:vt({leading:!!a})},t),n),B?l.createElement(M,{alignment:it.RIGHT,content:l.createElement(F,{className:St,backgroundColor:"reverse",borderRadius:"1",boxShadow:"4",paddingX:"3",paddingY:"2",onMouseEnter:Ce,onMouseLeave:Re},l.createElement(Ee,{size:"2",color:"reverse"},t))}):null)};me.displayName="SideNavRow";try{me.displayName="SideNavRow",me.__docgenInfo={description:"The row shared by `SideNavItem` and the `SideNavSection` header. Internal\nto SideNav: it draws the icon and label for the current layout, and shows\nthe label in a tooltip whenever the row itself cannot show it in full.",displayName:"SideNavRow",props:{as:{defaultValue:null,description:"The element the row renders as",name:"as",required:!0,type:{name:"enum",value:[{value:'"a"'},{value:'"button"'}]}},label:{defaultValue:null,description:"Text for the row, also its accessible name",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:"Leading icon",name:"icon",required:!1,type:{name:"IconType"}},trailing:{defaultValue:null,description:"Content pinned to the end of the row: a section's caret",name:"trailing",required:!1,type:{name:"ReactNode"}},disabled:{defaultValue:{value:"false"},description:"Draws the row in its disabled state",name:"disabled",required:!1,type:{name:"boolean"}},selected:{defaultValue:null,description:"Draws the row as the current page",name:"selected",required:!1,type:{name:"boolean"}},rowProps:{defaultValue:null,description:"Attributes and handlers for the row element",name:"rowProps",required:!1,type:{name:"RowElementProps"}}}}}catch{}const fe=({label:e,icon:t,selected:a=!1,href:n,onClick:i,disabled:s=!1,className:c,testId:r})=>{const{Component:d,componentProps:h}=pe({as:"li",className:[We,c],odComponent:"side-nav-item",testId:r,...ke({disabled:s,selected:a})}),w=n!==void 0,k={"aria-current":a?"page":void 0,...w?s?{role:"link"}:{href:n}:{type:"button"},...s?{"aria-disabled":!0,tabIndex:-1}:{onClick:i}};return l.createElement(d,{...h},l.createElement(me,{as:w?"a":"button",label:e,icon:t,disabled:s,selected:a,rowProps:k}))};fe.displayName="SideNavItem";try{fe.displayName="SideNavItem",fe.__docgenInfo={description:"One destination in a `SideNav`, placed directly in the rail or inside a\n`SideNavSection`. In the icon-only rail the label stays the accessible name\nand is shown in a tooltip on hover and focus.",displayName:"SideNavItem",props:{label:{defaultValue:null,description:"Text for the item, also its accessible name. Pass a translated string.",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:"Leading icon. Give every item an icon if the rail can be shown as\n`iconOnly`: without one the item shows the first two characters of its\nlabel there.",name:"icon",required:!1,type:{name:"IconType"}},selected:{defaultValue:{value:"false"},description:'Marks the item as the current page (`aria-current="page"`).',name:"selected",required:!1,type:{name:"boolean"}},href:{defaultValue:null,description:"Destination. With it the item is a link, without it a button.",name:"href",required:!1,type:{name:"string"}},onClick:{defaultValue:null,description:"Called when the item is activated. Not called while disabled.",name:"onClick",required:!1,type:{name:"MouseEventHandler<HTMLElement>"}},disabled:{defaultValue:{value:"false"},description:"Disables the item and takes it out of the Tab order.",name:"disabled",required:!1,type:{name:"boolean"}},className:{defaultValue:null,description:"Additional class name for the list item",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const U=({label:e,icon:t,open:a,onOpenChange:n,collapsible:i=!0,children:s,className:c,testId:r})=>{const d=u.useId(),h=u.useId(),w=ze(),g=Me(),[S,k]=u.useState(!0),B=a!==void 0,I=!i||(B?a:S),M=()=>{B||k(!I),n?.(!I)},{Component:K,componentProps:p}=pe({as:"li",className:[We,pt,mt,!i&&ft,i&&g==="iconOnly"&&bt,c],odComponent:"side-nav-section",testId:r,...ke({open:I})}),{Component:f,componentProps:C}=pe({as:"ul",className:xt({indented:i&&g==="textIcon"}),id:h,"aria-labelledby":d,hidden:!I});return l.createElement(K,{...p},i?l.createElement(me,{as:"button",label:e,icon:t,trailing:l.createElement(qe,{icon:lt,size:"100%",className:Et({compact:g==="iconOnly",open:I})}),rowProps:{"aria-controls":h,"aria-expanded":I,id:d,onClick:M,type:"button"}}):l.createElement("span",{id:d,className:It({type:g})},g==="iconOnly"?l.createElement(Fe,{as:"span"},e):l.createElement(Ee,{as:"span",size:"2",weight:"semiBold",color:"secondary"},e)),l.createElement(f,{...C},l.createElement(Ke.Provider,{value:w&&I},l.createElement(Ue.Provider,{value:i},s))))};U.displayName="SideNavSection";try{U.displayName="SideNavSection",U.__docgenInfo={description:"A labelled group of `SideNavItem`s inside a `SideNav`. A collapsible section\nfollows the disclosure pattern: its header is a button carrying\n`aria-expanded` and `aria-controls`, directly followed by the list it shows\nand hides. A closed section that holds the current page carries that page's\nmark on its header.",displayName:"SideNavSection",props:{label:{defaultValue:null,description:"Text for the section header, also its accessible name. Pass a translated string.",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:`Leading icon for the header of a collapsible section. Give every such
section an icon if the rail can be shown as \`iconOnly\`. A section that
is not collapsible has a small group label for a header, which draws
no icon.`,name:"icon",required:!1,type:{name:"IconType"}},open:{defaultValue:{value:"true"},description:"Whether the section's items are shown. Pass it together with\n`onOpenChange` to control the section; leave it out and the section\nkeeps its own state, starting open.",name:"open",required:!1,type:{name:"boolean"}},onOpenChange:{defaultValue:null,description:"Called with the next state when the header is activated",name:"onOpenChange",required:!1,type:{name:"((open: boolean) => void)"}},collapsible:{defaultValue:{value:"true"},description:`Whether the header toggles the section. When false the header is a
small group label and the items are always shown.`,name:"collapsible",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"`SideNavItem` elements",name:"children",required:!0,type:{name:"ReactNode"}},className:{defaultValue:null,description:"Additional class name for the list item",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:o,fn:Ot,waitFor:T,within:E}=__STORYBOOK_MODULE_TEST__,Nt=`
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
`,ge=({entries:e,onItemClick:t})=>e.map(a=>l.createElement(Ct,{key:a.label,entry:a,onItemClick:t})),At=({entry:e,onItemClick:t})=>{const[a,n]=u.useState(e.open);return l.createElement(U,{label:e.label,icon:e.icon,collapsible:e.collapsible,open:a,onOpenChange:n},l.createElement(ge,{entries:e.items??[],onItemClick:t}))},Ct=({entry:e,onItemClick:t})=>{const{items:a,open:n,collapsible:i,...s}=e;return a?n!==void 0?l.createElement(At,{entry:e,onItemClick:t}):l.createElement(U,{label:s.label,icon:s.icon,collapsible:i},l.createElement(ge,{entries:a,onItemClick:t})):l.createElement(fe,{...s,onClick:s.href===void 0?t:void 0})},$e=e=>e==="iconOnly"?void 0:{inlineSize:"max(17.5rem, min(100%, (48rem - 100vw) * 9999))"},Xe=e=>{for(const t of e){if(t.selected)return t.label;const a=t.items?Xe(t.items):void 0;if(a)return a}},Ye=({nav:e,type:t,title:a})=>l.createElement(F,{display:"flex",style:{minBlockSize:"30rem"}},l.createElement(F,{display:"flex",flexShrink:"0",style:$e(t)},e),l.createElement(F,{flexGrow:"1",backgroundColor:"emphasisLight",display:t==="iconOnly"?"block":["none","block"],padding:"6",style:{minInlineSize:0}},a?l.createElement(nt,{as:"h2",size:"h3"},a):null,l.createElement(F,{marginTop:"5",style:{backgroundColor:ye.color.background.default,blockSize:"12rem",border:`${ye.border.width[1]} solid ${ye.color.border.default}`,borderRadius:ye.border.radius.md}}))),x="Home",v="Bookings",R="Reports",$="tooltip",m="link",q="aria-expanded",Ne=[{label:x,icon:N,href:"#home",selected:!0},{label:v,icon:A,href:"#bookings"},{label:"Vehicles",icon:L,href:"#vehicles"},{label:R,icon:V,items:[{label:"Spend",href:"#spend"},{label:"Invoices",href:"#invoices"}]},{label:"Settings",icon:H,open:!1,items:[{label:"Profile",href:"#profile"},{label:"Team",href:"#team"}]}],na={title:"Components/Side Nav",component:_,subcomponents:{SideNavSection:U,SideNavItem:fe},tags:["new"],parameters:{layout:"fullscreen",docs:{description:{component:Nt}}},args:{type:"textIcon","aria-label":"Main",entries:Ne,onItemClick:Ot()},argTypes:{type:{control:"inline-radio",options:["textIcon","iconOnly"]},children:{table:{disable:!0}},className:{table:{disable:!0}},testId:{table:{disable:!0}}},render:({entries:e,onItemClick:t,...a})=>l.createElement(Ye,{type:a.type,title:Xe(e),nav:l.createElement(_,{...a},l.createElement(ge,{entries:e,onItemClick:t}))})},X=e=>E(e.ownerDocument.body),Rt=200,be=e=>X(e).queryAllByRole($),Je=e=>e.ownerDocument.defaultView.matchMedia("(min-width: 48rem)").matches,Ze=async(e,t,a)=>{await o(t.getBoundingClientRect().height).toBeGreaterThan(a.getBoundingClientRect().height),t.focus(),await new Promise(n=>setTimeout(n,Rt)),await o(be(e)).toHaveLength(0)},Se=e=>getComputedStyle(e,"::after").opacity,O=(e,t)=>E(e).getAllByRole("navigation",{name:t})[0],Y={},J={args:{entries:[{label:"Open by default",icon:V,items:[{label:"Spend",href:"#spend",selected:!0},{label:"Invoices",href:"#invoices"}]},{label:"Closed to start",icon:H,open:!1,items:[{label:"Profile",href:"#profile"}]},{label:"Always shown",collapsible:!1,items:[{label:"Servicing",icon:we,href:"#servicing"},{label:"Vehicles",icon:L,href:"#vehicles"}]}]}},Z={args:{entries:[{label:x,icon:N,href:"#home"},{label:v,icon:A,href:"#bookings"},{label:R,icon:V,open:!1,items:[{label:"Spend",href:"#spend",selected:!0},{label:"Invoices",href:"#invoices"}]},{label:"Settings",icon:H,open:!1,items:[{label:"Profile",href:"#profile"}]}]},play:async({args:e,canvasElement:t,step:a})=>{const n=E(O(t,e["aria-label"])),i=s=>getComputedStyle(n.getAllByRole("button",{name:s})[0],"::before").content;await a("only the section holding the page is marked",async()=>{await o(i(R)).not.toBe("none"),await o(i("Settings")).toBe("none")})}},y={hovered:"Hovered",focused:"Focused",currentHovered:"Current page, hovered",headerHovered:"Section, hovered",headerFocused:"Section, focused",nestedHovered:"Nested, hovered",nestedFocused:"Nested, focused"},D={args:{entries:[{label:"Default",icon:N,href:"#default"},{label:y.hovered,icon:A,href:"#hover"},{label:y.focused,icon:L,href:"#focus"},{label:"Current page",icon:Ve,href:"#current",selected:!0},{label:y.currentHovered,icon:Be,href:"#current-hover",selected:!0},{label:"Button",icon:we},{label:"Disabled",icon:Ie,href:"#disabled",disabled:!0},{label:y.headerHovered,icon:V,items:[{label:"Nested",href:"#nested"},{label:y.nestedHovered,href:"#nested-hover"},{label:y.nestedFocused,href:"#nested-focus"},{label:"Nested, disabled",href:"#nested-disabled",disabled:!0},{label:"Nested, with an icon",icon:Te,href:"#nested-icon"}]},{label:y.headerFocused,icon:Oe,open:!1,items:[{label:"Directory",href:"#directory"}]}]},play:async({canvasElement:e})=>{const t=E(e),a=async n=>{const i=[...t.queryAllByRole(m,{name:n}),...t.queryAllByRole("button",{name:n})];return await o(i.length).toBeGreaterThan(0),i};for(const n of[y.hovered,y.currentHovered,y.headerHovered,y.nestedHovered])for(const i of await a(n))i.dataset.hover="";for(const n of[y.focused,y.headerFocused,y.nestedFocused])for(const i of await a(n))i.dataset.focusVisible=""}},z={args:{type:"iconOnly",entries:[{label:x,icon:N,href:"#home",selected:!0},{label:v,icon:A,href:"#bookings"},{label:"Vehicles",icon:L,href:"#vehicles"},{label:R,icon:V,items:[{label:"Spend",icon:Ie,href:"#spend"},{label:"Team",icon:G,href:"#team"}]}]},play:async({args:e,canvasElement:t,step:a,userEvent:n})=>{const i=E(O(t,e["aria-label"])),s=i.getAllByRole(m,{name:x})[0],c=i.getAllByRole(m,{name:v})[0],r=()=>be(t).map(d=>d.textContent);await a("keeps every label as the accessible name",async()=>{for(const d of[x,v,"Vehicles","Spend","Team"])await o(i.getAllByRole(m,{name:d})[0]).toBeVisible();await o(i.getAllByRole("button",{name:R})[0]).toHaveAttribute(q,"true")}),await a("shows the label in a tooltip on keyboard focus",async()=>{c.focus(),await T(()=>o(r()).toEqual([v])),await o(c).not.toHaveAttribute("aria-describedby")}),await a("dismisses the tooltip with Escape, keeping focus",async()=>{await n.keyboard("{Escape}"),await o(r()).toEqual([]),await o(c).toHaveFocus(),c.blur()}),await a("does not let tooltips trail behind the pointer",async()=>{await n.hover(s),await T(()=>o(r()).toEqual([x])),await n.hover(c),await T(()=>o(r()).toEqual([v]),{timeout:300})}),await a("keeps the tooltip while the pointer rests on it",async()=>{const d=be(t)[0].firstElementChild;await n.hover(d),await new Promise(h=>setTimeout(h,700)),await o(r()).toEqual([v]),await n.unhover(d),await T(()=>o(r()).toEqual([]))})}},j={args:{type:"iconOnly",entries:[{label:x,icon:N,href:"#home"},{label:v,icon:A,href:"#bookings"},{label:R,icon:V,items:[{label:"Spend",icon:Ie,href:"#spend",selected:!0},{label:"Fuel",icon:Ve,href:"#fuel"}]},{label:"Servicing",icon:we,open:!1,items:[{label:"Vehicles",icon:L,href:"#vehicles"}]},{label:"Settings",collapsible:!1,items:[{label:"Profile",icon:De,href:"#profile"},{label:"Team",icon:G,href:"#team"},{label:"Billing",icon:_e,href:"#billing",disabled:!0}]}]}},Q={args:{entries:[{label:"Overview",href:"#overview",selected:!0},{label:"Activity",href:"#activity"},{label:"Members",href:"#members"},{label:"Settings",href:"#settings"}]}},ee={args:{entries:[{label:x,icon:N,href:"#home"},{label:v,icon:A,href:"#bookings"},{label:"Vehicles",icon:L,href:"#vehicles"},{label:"Drivers",icon:Be,href:"#drivers"},{label:"Servicing",icon:we,items:[{label:"Schedule",href:"#schedule"},{label:"History",href:"#history"},{label:"Recalls",href:"#recalls"}]},{label:R,icon:V,items:[{label:"Spend",href:"#spend",selected:!0},{label:"Invoices",href:"#invoices"},{label:"Fuel",href:"#fuel"},{label:"Utilisation",href:"#utilisation"}]},{label:"Suppliers",icon:Oe,open:!1,items:[{label:"Directory",href:"#directory"}]},{label:"Settings",icon:H,collapsible:!1,items:[{label:"Profile",icon:De,href:"#profile"},{label:"Team",icon:G,href:"#team"},{label:"Billing",icon:_e,href:"#billing",disabled:!0}]}]}},te={args:{"aria-label":"Hauptnavigation",entries:[{label:"Fahrzeugflottenverwaltungsübersicht und Wartungsplanung",icon:L,href:"#flotte",selected:!0},{label:"Wartungstermine und Rechnungsprüfung",icon:A,href:"#wartung"},{label:"Start",icon:N,href:"#start"},{label:"Benutzer- und Berechtigungsverwaltung",icon:G,items:[{label:"Abrechnungseinstellungen für Unternehmenskunden",href:"#abrechnung"},{label:"Rollen",href:"#rollen"}]},{label:"Abrechnungs- und Unternehmenseinstellungen verwalten",collapsible:!1,items:[{label:"Einstellungen",icon:H,href:"#einstellungen"}]}]},play:async({args:e,canvasElement:t,step:a,userEvent:n})=>{await t.ownerDocument.fonts.ready;const i=O(t,e["aria-label"]),s=E(i),c=e.entries[0].label,r=s.getAllByRole(m,{name:c})[0],d=s.getAllByRole(m,{name:e.entries[2].label})[0];if(!Je(t)){await a("a long label wraps and has no tooltip",()=>Ze(t,r,d));return}await a("long labels do not widen the rail or wrap",async()=>{await o(b(i)[2]).toBe(je(i)),await o(i.scrollWidth).toBe(i.clientWidth),await o(b(r)[3]).toBe(b(d)[3])}),await a("a cut label is shown in full in a tooltip on hover",async()=>{await n.hover(r);const[h]=await X(t).findAllByRole($);await o(h).toHaveTextContent(c),await n.unhover(r),await n.keyboard("{Escape}"),await o(be(t)).toHaveLength(0)}),await a("a label that fits gets no tooltip",async()=>{d.focus(),await new Promise(requestAnimationFrame),await o(be(t)).toHaveLength(0)}),await a("a cut label is shown in full on keyboard focus too",async()=>{r.focus();const[h]=await X(t).findAllByRole($);await o(h).toHaveTextContent(c),r.blur()})}},ae={args:{"aria-label":"メインナビゲーション",entries:[{label:"ホーム",icon:N,href:"#home",selected:!0},{label:"車両メンテナンスのスケジュール管理と請求書の確認",icon:A,href:"#maintenance"},{label:"設定",icon:H,href:"#settei"},{label:"ユーザーと権限の管理",icon:G,items:[{label:"法人のお客様向けの請求設定と支払い方法",href:"#seikyuu-settei"},{label:"請求書",href:"#seikyuusho"}]}]}},ne={decorators:[e=>l.createElement("div",{dir:"rtl"},l.createElement(e,null))],args:{"aria-label":"ناوبری اصلی",entries:[{label:"خانه",icon:N,href:"#home",selected:!0},{label:"نوبت‌ها",icon:A,href:"#bookings"},{label:"خودروها",icon:L,href:"#vehicles"},{label:"گزارش‌ها",icon:V,items:[{label:"هزینه‌ها",href:"#spend"},{label:"فاکتورها",href:"#invoices"}]},{label:"تنظیمات",icon:H,open:!1,items:[{label:"پروفایل",href:"#profile"}]}]}},oe={tags:["!autodocs"],args:{type:"iconOnly",entries:[{label:"Overview",href:"#overview",selected:!0},{label:"Activity",href:"#activity"},{label:"Members",href:"#members"},{label:"Settings",href:"#settings"},{label:"Servicing",href:"#servicing"}]}},Pe=[Ie,Te,L,G],ie={tags:["!autodocs"],args:{type:"iconOnly",entries:D.args.entries.map(e=>({...e,items:e.items?.map((t,a)=>({...t,icon:t.icon??Pe[a%Pe.length]}))}))},play:D.play},se={tags:["!autodocs"],args:z.args,play:async({args:e,canvasElement:t})=>{E(O(t,e["aria-label"])).getAllByRole(m,{name:v})[0].focus();const[n]=await X(t).findAllByRole($);await o(n).toHaveTextContent(v)}},le={tags:["!autodocs"],args:{entries:[{label:"Start",icon:N,href:"#start"},{label:"Wartungstermine und Rechnungsprüfung für alle Fahrzeuge",icon:A,href:"#wartung"},{label:"Einstellungen",icon:H,href:"#einstellungen"}]},play:async({args:e,canvasElement:t})=>{const a=E(O(t,e["aria-label"])),[n,i]=a.getAllByRole(m);if(!Je(t)){await Ze(t,i,n);return}i.focus();const[s]=await X(t).findAllByRole($);await o(s).toHaveTextContent("Wartungstermine")}},re={tags:["!autodocs"],play:async({args:e,canvasElement:t,userEvent:a})=>{const n=E(O(t,e["aria-label"]));await a.tab(),await o(n.getAllByRole(m,{name:x})[0]).toHaveFocus()}},ce={tags:["!autodocs","skip-themes"],args:{entries:[...Ne.slice(0,4),{label:"Drivers",icon:Be,href:"#drivers"},{label:"Suppliers",icon:Oe,href:"#suppliers"},{label:"Approvals",icon:ct,href:"#approvals"},{label:"Fuel",icon:Te,href:"#fuel"},{label:"Costs",icon:dt,href:"#costs"},{label:"Preferences",icon:H,href:"#preferences"},{label:"Sign out",icon:rt}]},render:({entries:e,onItemClick:t,...a})=>l.createElement(F,{display:"flex",style:{blockSize:"24rem"}},l.createElement(F,{display:"flex",flexShrink:"0",style:$e(a.type)},l.createElement(_,{...a},l.createElement(ge,{entries:e,onItemClick:t})))),play:async({args:e,canvasElement:t,step:a})=>{const n=O(t,e["aria-label"]),i=E(n);await a("the rail scrolls and every row ends at the same edge inside it",async()=>{await o(n.scrollHeight).toBeGreaterThan(n.clientHeight),await o(n.scrollWidth).toBe(n.clientWidth);const s=ue(n).map(([c,,r])=>c+r);await o(new Set(s).size).toBe(1),await o(s[0]).toBeLessThan(b(n)[0]+n.clientWidth)}),await a("focus scrolls a row into view, never sideways",async()=>{const s=i.getAllByRole("button",{name:"Sign out"})[0];s.focus(),await o(n.scrollTop).toBeGreaterThan(0),await o(n.scrollLeft).toBe(0);const[,c,,r]=b(n),[,d,,h]=b(s);await o(d+h).toBeLessThanOrEqual(c+r),s.blur()})}},de={tags:["!autodocs","skip-themes"],args:{entries:[...Ne,{label:"Help",icon:we,href:"#help",disabled:!0},{label:"Sign out",icon:G}]},play:async({args:e,canvasElement:t,step:a,userEvent:n})=>{const i=E(O(t,e["aria-label"])),s=i.getAllByRole("button",{name:R})[0],c=i.getAllByRole("button",{name:"Settings"})[0],r=i.getAllByRole("button",{name:"Sign out"})[0];await a("marks only the selected item as the current page",async()=>{await o(i.getAllByRole(m,{name:x})[0]).toHaveAttribute("aria-current","page"),await o(i.getAllByRole(m,{name:v})[0]).not.toHaveAttribute("aria-current")}),await a("closes and reopens a section from the keyboard",async()=>{s.focus(),await o(s).toHaveAttribute(q,"true"),await n.keyboard("{Enter}"),await o(s).toHaveAttribute(q,"false"),await o(i.queryByRole(m,{name:"Spend"})).toBeNull(),await n.keyboard(" "),await o(s).toHaveAttribute(q,"true"),await T(()=>o(i.getAllByRole(m,{name:"Spend"})[0]).toBeVisible()),await o(s).toHaveFocus()}),await a("opens a controlled section that starts closed",async()=>{await o(c).toHaveAttribute("aria-expanded","false"),await o(i.queryByRole(m,{name:"Profile"})).toBeNull(),await n.click(c),await o(c).toHaveAttribute(q,"true"),await T(()=>o(i.getAllByRole(m,{name:"Profile"})[0]).toBeVisible()),await n.click(c),await o(c).toHaveAttribute("aria-expanded","false")}),await a("moves through items with Tab, skipping closed sections and disabled items",async()=>{s.focus(),await n.tab(),await o(i.getAllByRole(m,{name:"Spend"})[0]).toHaveFocus(),await n.tab(),await o(i.getAllByRole(m,{name:"Invoices"})[0]).toHaveFocus(),await n.tab(),await o(c).toHaveFocus(),await n.tab(),await o(r).toHaveFocus()}),await a("leaves the arrow keys alone: it is navigation, not a menu",async()=>{await n.keyboard("{ArrowUp}{ArrowDown}"),await o(r).toHaveFocus()}),await a("activates a button item from the keyboard",async()=>{await n.keyboard("{Enter}"),await o(e.onItemClick).toHaveBeenCalledTimes(1)}),await a("tints an item on hover, but never a disabled one",async()=>{const d=i.getAllByRole(m,{name:v})[0],h=i.getAllByRole(m,{name:"Help"})[0],w=Se(d);d.dataset.hover="",h.dataset.hover="",await T(()=>o(Se(d)).not.toBe(w)),await o(Se(h)).toBe(w),delete d.dataset.hover,delete h.dataset.hover}),await a("mirrors a closed caret in a right-to-left rail",async()=>{const d=O(t,e["aria-label"]),h=c.lastElementChild;await o(c).toHaveAttribute(q,"false"),d.dir="rtl",await T(()=>o(getComputedStyle(h).transform).toBe("matrix(-1, 0, 0, 1, 0, 0)")),d.removeAttribute("dir")})}},b=e=>{const{x:t,y:a,width:n,height:i}=e.getBoundingClientRect();return[t,a,n,i].map(s=>Math.round(s))},ue=e=>Array.from(e.querySelectorAll("a, button"),t=>b(t)),je=e=>b(e.parentElement)[2],Ht=61,he={tags:["!autodocs","skip-themes"],args:{toggleLabel:"Toggle navigation width"},render:function({entries:t,onItemClick:a,toggleLabel:n,type:i,...s}){const[c,r]=u.useState(i);return l.createElement(l.Fragment,null,l.createElement(F,{padding:"2"},l.createElement(ot,{size:"small",variant:"secondary",withDoubleClicks:!0,onClick:()=>r(c==="iconOnly"?"textIcon":"iconOnly")},n)),l.createElement(Ye,{type:c,nav:l.createElement(_,{...s,type:c},l.createElement(ge,{entries:t,onItemClick:a}))}))},play:async({args:e,canvasElement:t,step:a,userEvent:n})=>{await t.ownerDocument.fonts.ready;const i=E(t),s=O(t,e["aria-label"]),c=E(s),r=c.getAllByRole(m,{name:x})[0],d=c.getAllByRole("button",{name:R})[0],h=i.getAllByRole("button",{name:e.toggleLabel})[0],w=async(p,f)=>{await o(b(s)).toEqual(p),await o(ue(s)).toEqual(f)},g=async()=>{const p=b(s),f=ue(s);await n.hover(r),await w(p,f),r.focus(),await n.tab(),await n.tab(),await w(p,f),await n.click(d),await o(d).toHaveAttribute(q,"false"),await o(b(s)).toEqual(p),await o(b(r)).toEqual(f[0]),await n.click(d),await o(d).toHaveAttribute(q,"true"),await w(p,f),await n.unhover(d),await n.keyboard("{Escape}")},S=()=>ue(s).map(([,p,,f])=>[p,f]);await a("the expanded rail fills its column and nothing in it moves",async()=>{await o(b(s)[2]).toBe(je(s)),await g()});const[k,B,I,M]=b(s),K=S();await a("switching to icon-only changes inline sizes alone",async()=>{await n.click(h),await T(()=>o(b(s)).toEqual([k,B,Ht,M])),await o(S()).toEqual(K)}),await a("nothing in the icon-only rail moves, tooltips included",async()=>{await g();const p=b(s),f=ue(s);r.focus();const[C]=await X(t).findAllByRole($);await o(C).toHaveTextContent(x),await w(p,f),r.blur()}),await a("switching back restores the expanded width",async()=>{await n.click(h),await T(()=>o(b(s)).toEqual([k,B,I,M])),await o(S()).toEqual(K)})}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:"{}",...Y.parameters?.docs?.source},description:{story:`Icons with labels, filling the column the shell gives the rail. Items sit
directly in the rail or inside a section, whose items start under its
label. The current page is tinted, carries a bar on its leading edge and
has a heavier label.`,...Y.parameters?.docs?.description}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:`A section is a disclosure: its header button shows and hides the list below
it. Left alone it keeps its own state and starts open. Pass \`open\` with
\`onOpenChange\` to control it, which is how "Closed to start" begins closed
here. \`collapsible={false}\` turns the header into a small group label over
items that are always shown, drawn like any other item. The current page
here is inside a section. It is marked exactly as a top-level page is, and
its tint covers its stretch of the section's rule.`,...J.parameters?.docs?.description}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:`A closed section that holds the current page carries the bar and the
heavier label on its header, so the rail always shows where you are. Open
the section and the mark moves back to the page itself.`,...Z.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
  }
}`,...D.parameters?.docs?.source},description:{story:`Every state of a row, a section header and a nested row. An item with an
\`href\` is a link; without one it is a button. Disabled items leave the Tab
order. A pressed row takes the full tint for as long as it is held, and
hovering the current page changes nothing. A nested item may carry an icon
of its own, which starts where the section's label does.

Hover and keyboard focus cannot be held for a snapshot, so the story sets
\`data-hover\` and \`data-focus-visible\`, which the shared selectors also
answer to.`,...D.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
keeps a small caret, still toggles and still reports \`aria-expanded\`.`,...z.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:`Sections in the icon-only rail: an open section holding the current page, a
closed one, and a group whose label has become a hairline. One item is
disabled.`,...j.parameters?.docs?.description}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:"The least a rail can hold: items with a label and nothing else.",...Q.parameters?.docs?.description}}};ee.parameters={...ee.parameters,docs:{...ee.parameters?.docs,source:{originalSource:`{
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
}`,...ee.parameters?.docs?.source},description:{story:`The densest realistic rail: a whole application's navigation, with open and
closed sections, a plain group, and the current page two levels in.`,...ee.parameters?.docs?.description}}};te.parameters={...te.parameters,docs:{...te.parameters?.docs,source:{originalSource:`{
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
}`,...te.parameters?.docs?.source},description:{story:`German. From the tablet breakpoint up a label keeps to one line and never
widens the rail: one too long for the row is cut with an ellipsis, stays
whole for assistive technology, and is shown in full in a tooltip on hover
and focus. On a narrower screen, where the rail is a menu, it wraps. A
group label always wraps, so it is never cut.`,...te.parameters?.docs?.description}}};ae.parameters={...ae.parameters,docs:{...ae.parameters?.docs,source:{originalSource:`{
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
}`,...ae.parameters?.docs?.source},description:{story:`Japanese. From the tablet breakpoint up a label too long for its row is cut
with an ellipsis and shown in full in a tooltip. On a narrower screen it
wraps.`,...ae.parameters?.docs?.description}}};ne.parameters={...ne.parameters,docs:{...ne.parameters?.docs,source:{originalSource:`{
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
}`,...ne.parameters?.docs?.source},description:{story:`Persian, set right to left. The rail mirrors: icons lead from the right, the
current page's bar is on the right, and a closed caret points left.`,...ne.parameters?.docs?.description}}};oe.parameters={...oe.parameters,docs:{...oe.parameters?.docs,source:{originalSource:`{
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
}`,...oe.parameters?.docs?.source},description:{story:`Items with no icon, in the icon-only rail. Each shows the first two
characters of its label where the icon would be, never a label cut short.
Two labels can start alike, as the last two here do, which is why every
item should have an icon if the rail can be shown this way.`,...oe.parameters?.docs?.description}}};ie.parameters={...ie.parameters,docs:{...ie.parameters?.docs,source:{originalSource:`{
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
}`,...ie.parameters?.docs?.source},description:{story:"The states of `Item States` in the icon-only rail, where a row's tint is\na square tile and a section header carries its caret in the corner.",...ie.parameters?.docs?.description}}};se.parameters={...se.parameters,docs:{...se.parameters?.docs,source:{originalSource:`{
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
}`,...se.parameters?.docs?.source},description:{story:"The icon-only tooltip, held open by keyboard focus for the snapshot.",...se.parameters?.docs?.description}}};le.parameters={...le.parameters,docs:{...le.parameters?.docs,source:{originalSource:`{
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
}`,...le.parameters?.docs?.source},description:{story:`A label cut by the expanded rail, with its tooltip held open by keyboard
focus for the snapshot. The tooltip opens beside the row, so the rows above
and below stay in view. On a narrow screen the label wraps and needs none.`,...le.parameters?.docs?.description}}};re.parameters={...re.parameters,docs:{...re.parameters?.docs,source:{originalSource:`{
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
}`,...re.parameters?.docs?.source},description:{story:`Real keyboard focus on the current page: the ring is drawn inside the row,
over the tint and around the bar, so the rail never clips it.`,...re.parameters?.docs?.description}}};ce.parameters={...ce.parameters,docs:{...ce.parameters?.docs,source:{originalSource:`{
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
}`,...ce.parameters?.docs?.source},description:{story:`More items than the shell is tall. The shell has a definite height here, so
the rail scrolls. The rows keep to the rail beside any scrollbar, and focus
brings a row into view without moving the rail sideways.`,...ce.parameters?.docs?.description}}};de.parameters={...de.parameters,docs:{...de.parameters?.docs,source:{originalSource:`{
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
      await expect(rail.queryByRole(LINK, {
        name: 'Spend'
      })).toBeNull();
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
}`,...de.parameters?.docs?.source},description:{story:`Behaviour coverage. Kept off the docs page but left in the sidebar, so you can
watch the steps run in the Interactions panel.`,...de.parameters?.docs?.description}}};he.parameters={...he.parameters,docs:{...he.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', 'skip-themes'],
  args: {
    toggleLabel: 'Toggle navigation width'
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

      // Opening it again puts every row back where it was.
      await userEvent.click(reports);
      await expect(reports).toHaveAttribute(EXPANDED, 'true');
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
}`,...he.parameters?.docs?.source},description:{story:`Zero layout shift, as a test. Hovering, focusing, opening tooltips and
toggling sections never move the rail or any row in it. The expanded rail
fills its column and the icon-only rail keeps its own width. Switching
\`type\` changes inline sizes only: every row keeps its block position and
size.`,...he.parameters?.docs?.description}}};const oa=["Standard","Sections","CurrentPageInAClosedSection","ItemStates","IconOnly","IconOnlySections","WithoutIcons","ManyItems","LongCopyInGerman","LongCopyInJapanese","RightToLeft","IconOnlyFallback","IconOnlyItemStates","IconOnlyTooltip","TruncatedLabelTooltip","Focused","Overflowing","InteractionTest","ZeroLayoutShift"];export{Z as CurrentPageInAClosedSection,re as Focused,z as IconOnly,oe as IconOnlyFallback,ie as IconOnlyItemStates,j as IconOnlySections,se as IconOnlyTooltip,de as InteractionTest,D as ItemStates,te as LongCopyInGerman,ae as LongCopyInJapanese,ee as ManyItems,ce as Overflowing,ne as RightToLeft,J as Sections,Y as Standard,le as TruncatedLabelTooltip,Q as WithoutIcons,he as ZeroLayoutShift,oa as __namedExportsOrder,na as default};
