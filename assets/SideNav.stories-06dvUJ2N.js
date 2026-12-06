import{F as M,r as p,u as ye,m as Ne,e as l,c as vt,B as C,p as $,H as Xe}from"./iframe-VLuEmVV3.js";import{B as je}from"./Button-Buk2dZAu.js";/* empty css                              */import{I as Ye}from"./Icon-DqRmO4ul.js";import{E as Et}from"./Positioner-BpMEzzSl.js";import{T as ke}from"./Text-DgW6P3tK.js";import{u as xt}from"./useTooltip-h7jL05lf.js";import{V as Je}from"./VisuallyHidden-Dz5_uvZc.js";import{I as St}from"./CaretRightIcon-CZdIVsI7.js";import{I as L,a as Ze,b as Qe,c as et,d as Re,e as He,f as It}from"./UserCircleIcon-DhB3yTRi.js";import{I as q,a as Be}from"./ReceiptIcon-C2CF7F4r.js";import{a as G,I as K}from"./UsersIcon-Dq7NK2oi.js";import{I as P}from"./GearIcon-D31MCQBV.js";import{I as F}from"./CarIcon-VlOfm5Ss.js";import{I as Se}from"./WrenchIcon-CcuJMxba.js";import{I as Le}from"./StorefrontIcon-DUg4s9US.js";import{I as kt}from"./CheckCircleIcon-CY52Rx2j.js";import{I as Bt}from"./CurrencyDollarIcon-CcWUdkq4.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-CBFs4HTD.js";import"./resolveResponsiveProps-Dg-__JCg.js";import"./Portal-DH3SdGg9.js";import"./index-BUdZdFnn.js";import"./index-CDvSFNuL.js";var Tt=M({defaultClassName:"kfxy7e1",variantClassNames:{type:{iconOnly:"kfxy7e2",textIcon:"kfxy7e3"}},defaultVariants:{type:"textIcon"},compoundVariants:[]}),Ot=M({defaultClassName:"kfxy7e4",variantClassNames:{type:{iconOnly:"kfxy7e5",textIcon:"kfxy7e6"}},defaultVariants:{type:"textIcon"},compoundVariants:[]}),At="kfxy7e7",tt="kfxy7e8",Ct="kfxy7e9",Nt="kfxy7ea",Rt="kfxy7eb",Ht=M({defaultClassName:"kfxy7ec",variantClassNames:{disabled:{true:"kfxy7ed"},hanging:{true:"kfxy7ee"},selected:{true:"kfxy7ef"}},defaultVariants:{},compoundVariants:[]}),Ke="kfxy7eg",Lt="kfxy7eh",qt="kfxy7ei",at="kfxy7ek",Pt=M({defaultClassName:"kfxy7el kfxy7ej",variantClassNames:{leading:{false:"kfxy7em",true:"kfxy7en"}},defaultVariants:{},compoundVariants:[]}),Ft=M({defaultClassName:"kfxy7eo",variantClassNames:{compact:{true:"kfxy7ep"},open:{true:"kfxy7eq"}},defaultVariants:{},compoundVariants:[[{compact:!0,open:!0},"kfxy7er"]]}),Vt=M({defaultClassName:"kfxy7es",variantClassNames:{type:{iconOnly:"kfxy7et",textIcon:"kfxy7eu"}},defaultVariants:{type:"textIcon"},compoundVariants:[]}),Dt=M({defaultClassName:"kfxy7ev",variantClassNames:{open:{false:"kfxy7ew",true:"kfxy7ex"}},defaultVariants:{},compoundVariants:[]}),Mt=M({defaultClassName:"kfxy7ey",variantClassNames:{indented:{false:"kfxy7ez",true:"kfxy7e10"}},defaultVariants:{indented:!1},compoundVariants:[]}),Gt="kfxy7e11";const nt=p.createContext("textIcon"),ot=()=>p.useContext(nt),it=p.createContext(!1),st=()=>p.useContext(it),lt=p.createContext(!0),rt=()=>p.useContext(lt),ct=p.createContext(!1),_t=()=>p.useContext(ct),D=({type:e="textIcon",children:t,"aria-label":n="Main",className:i,testId:s})=>{const[o]=p.useState(e),[r,c]=p.useState(!1);!r&&e!==o&&c(!0);const{Component:d,componentProps:h}=ye({as:"nav",className:[Tt({type:e}),i],odComponent:"side-nav",testId:s,"aria-label":n,...Ne({type:e})}),{Component:m,componentProps:f}=ye({as:"ul",className:Ot({type:e})});return l.createElement(nt.Provider,{value:e},l.createElement(it.Provider,{value:r},l.createElement(d,{...h},l.createElement(m,{...f},t))))};D.displayName="SideNav";try{D.displayName="SideNav",D.__docgenInfo={description:`SideNav is the vertical navigation rail of an application shell. It holds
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
first paint is already the right width; SideNav stores nothing itself.`,name:"type",required:!1,type:{name:"enum",value:[{value:'"iconOnly"'},{value:'"textIcon"'}]}},children:{defaultValue:null,description:"`SideNavItem` and `SideNavSection` elements",name:"children",required:!0,type:{name:"ReactNode"}},"aria-label":{defaultValue:{value:"Main"},description:"Accessible name of the navigation landmark. Pass a translated string.",name:"aria-label",required:!1,type:{name:"string"}},className:{defaultValue:null,description:"Additional class name for the rail",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const Wt=500;let Ie;const Kt=e=>Array.from(e.trim()).slice(0,2).join(""),ve=({as:e,label:t,icon:n,trailing:i,disabled:s=!1,selected:o,rowProps:r})=>{const c=ot()==="iconOnly",d=st(),h=rt(),m=_t(),f=p.useRef(null),y=p.useRef(!1),E=p.useRef(!1),k=p.useRef(void 0),[B,w]=p.useState(!1),{PositionedTooltip:z,triggerRef:S}=xt({isOpen:B}),g=p.useCallback(()=>{clearTimeout(k.current),Ie?.owner===k&&(Ie=void 0)},[]),N=p.useCallback(()=>{const V=f.current,Te=V!==null&&V.scrollWidth>V.clientWidth;w((y.current||E.current)&&(c||Te))},[c]),_=p.useCallback(()=>{g(),y.current=!1,E.current=!1,w(!1)},[g]),Me=()=>{g(),y.current=!1,N()},Ge=()=>{g(),Ie?.close(),y.current=!0,N()},_e=()=>{g(),k.current=setTimeout(Me,Wt),Ie={owner:k,close:Me}},bt=()=>{E.current=!0,N()},wt=()=>{E.current=!1,N()},gt=V=>{_(),r?.onClick?.(V)};p.useEffect(N,[c,N]),p.useEffect(()=>{h||_()},[_,h]),p.useEffect(()=>g,[g]),p.useEffect(()=>{if(!B)return;const V=Te=>{Te.key==="Escape"&&_()};return document.addEventListener("keydown",V),()=>document.removeEventListener("keydown",V)},[_,B]);const yt=e,We=s?"tertiary":"primary";return l.createElement(l.Fragment,null,l.createElement(yt,{...r,ref:S,className:Ht({disabled:s,hanging:m&&!c,selected:o}),onBlur:wt,onClick:gt,onFocus:bt,onMouseEnter:Ge,onMouseLeave:_e},n?l.createElement("span",{"aria-hidden":!0,className:Ke},l.createElement(Ye,{icon:n,size:"100%",className:Lt})):null,c&&!n?l.createElement("span",{"aria-hidden":!0,className:Ke},l.createElement(ke,{as:"span",size:"2",weight:"semiBold",color:We,className:qt},Kt(t))):null,c?l.createElement(Je,{as:"span"},t):l.createElement(ke,{as:"span",ref:f,size:m?"p2":"p1",weight:o?"semiBold":"normal",color:We,className:vt(Pt({leading:!!n}),d&&at)},t),i),B?l.createElement(z,{alignment:Et.RIGHT,content:l.createElement(C,{className:Gt,backgroundColor:"reverse",borderRadius:"1",boxShadow:"4",paddingX:"3",paddingY:"2",onMouseEnter:Ge,onMouseLeave:_e},l.createElement(ke,{size:"2",color:"reverse"},t))}):null)};ve.displayName="SideNavRow";try{ve.displayName="SideNavRow",ve.__docgenInfo={description:"The row shared by `SideNavItem` and the `SideNavSection` header. Internal\nto SideNav: it draws the icon and label for the current layout, and shows\nthe label in a tooltip whenever the row itself cannot show it in full.",displayName:"SideNavRow",props:{as:{defaultValue:null,description:"The element the row renders as",name:"as",required:!0,type:{name:"enum",value:[{value:'"a"'},{value:'"button"'}]}},label:{defaultValue:null,description:"Text for the row, also its accessible name",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:"Leading icon",name:"icon",required:!1,type:{name:"IconType"}},trailing:{defaultValue:null,description:"Content pinned to the end of the row: a section's caret",name:"trailing",required:!1,type:{name:"ReactNode"}},disabled:{defaultValue:{value:"false"},description:"Draws the row in its disabled state",name:"disabled",required:!1,type:{name:"boolean"}},selected:{defaultValue:null,description:"Draws the row as the current page",name:"selected",required:!1,type:{name:"boolean"}},rowProps:{defaultValue:null,description:"Attributes and handlers for the row element",name:"rowProps",required:!1,type:{name:"RowElementProps"}}}}}catch{}const Ee=({label:e,icon:t,selected:n=!1,href:i,onClick:s,disabled:o=!1,className:r,testId:c})=>{const{Component:d,componentProps:h}=ye({as:"li",className:[tt,r],odComponent:"side-nav-item",testId:c,...Ne({disabled:o,selected:n})}),m=i!==void 0,E={"aria-current":n?"page":void 0,...m?o?{role:"link"}:{href:i}:{type:"button"},...o?{"aria-disabled":!0,tabIndex:-1}:{onClick:s}};return l.createElement(d,{...h},l.createElement(ve,{as:m?"a":"button",label:e,icon:t,disabled:o,selected:n,rowProps:E}))};Ee.displayName="SideNavItem";try{Ee.displayName="SideNavItem",Ee.__docgenInfo={description:"One destination in a `SideNav`, placed directly in the rail or inside a\n`SideNavSection`. In the icon-only rail the label stays the accessible name\nand is shown in a tooltip on hover and focus.",displayName:"SideNavItem",props:{label:{defaultValue:null,description:"Text for the item, also its accessible name. Pass a translated string.",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:"Leading icon. Give every item an icon if the rail can be shown as\n`iconOnly`: without one the item shows the first two characters of its\nlabel there.",name:"icon",required:!1,type:{name:"IconType"}},selected:{defaultValue:{value:"false"},description:'Marks the item as the current page (`aria-current="page"`).',name:"selected",required:!1,type:{name:"boolean"}},href:{defaultValue:null,description:"Destination. With it the item is a link, without it a button.",name:"href",required:!1,type:{name:"string"}},onClick:{defaultValue:null,description:"Called when the item is activated. Not called while disabled.",name:"onClick",required:!1,type:{name:"MouseEventHandler<HTMLElement>"}},disabled:{defaultValue:{value:"false"},description:"Disables the item and takes it out of the Tab order.",name:"disabled",required:!1,type:{name:"boolean"}},className:{defaultValue:null,description:"Additional class name for the list item",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const X=({label:e,icon:t,open:n,onOpenChange:i,collapsible:s=!0,children:o,className:r,testId:c})=>{const d=p.useId(),h=p.useId(),m=rt(),f=ot(),y=st(),[E,k]=p.useState(!0),B=n!==void 0,w=!s||(B?n:E),z=()=>{B||k(!w),i?.(!w)},{Component:S,componentProps:g}=ye({as:"li",className:[tt,At,Ct,!s&&Nt,s&&f==="iconOnly"&&Rt,r],odComponent:"side-nav-section",testId:c,...Ne({open:w})}),{Component:N,componentProps:_}=ye({as:"ul",className:Mt({indented:s&&f==="textIcon"}),id:h,"aria-labelledby":d});return l.createElement(S,{...g},s?l.createElement(ve,{as:"button",label:e,icon:t,trailing:l.createElement(Ye,{icon:St,size:"100%",className:Ft({compact:f==="iconOnly",open:w})}),rowProps:{"aria-controls":h,"aria-expanded":w,id:d,onClick:z,type:"button"}}):l.createElement("span",{id:d,className:Vt({type:f})},f==="iconOnly"?l.createElement(Je,{as:"span"},e):l.createElement(ke,{as:"span",size:"2",weight:"semiBold",color:"secondary",className:y?at:void 0},e)),l.createElement("div",{className:Dt({open:w}),inert:!w},l.createElement(N,{..._},l.createElement(lt.Provider,{value:m&&w},l.createElement(ct.Provider,{value:s},o)))))};X.displayName="SideNavSection";try{X.displayName="SideNavSection",X.__docgenInfo={description:"A labelled group of `SideNavItem`s inside a `SideNav`. A collapsible section\nfollows the disclosure pattern: its header is a button carrying\n`aria-expanded` and `aria-controls`, directly followed by the list it shows\nand hides. A closed section that holds the current page carries that page's\nmark on its header.",displayName:"SideNavSection",props:{label:{defaultValue:null,description:"Text for the section header, also its accessible name. Pass a translated string.",name:"label",required:!0,type:{name:"string"}},icon:{defaultValue:null,description:`Leading icon for the header of a collapsible section. Give every such
section an icon if the rail can be shown as \`iconOnly\`. A section that
is not collapsible has a small group label for a header, which draws
no icon.`,name:"icon",required:!1,type:{name:"IconType"}},open:{defaultValue:{value:"true"},description:"Whether the section's items are shown. Pass it together with\n`onOpenChange` to control the section; leave it out and the section\nkeeps its own state, starting open.",name:"open",required:!1,type:{name:"boolean"}},onOpenChange:{defaultValue:null,description:"Called with the next state when the header is activated",name:"onOpenChange",required:!1,type:{name:"((open: boolean) => void)"}},collapsible:{defaultValue:{value:"true"},description:`Whether the header toggles the section. When false the header is a
small group label and the items are always shown.`,name:"collapsible",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"`SideNavItem` elements",name:"children",required:!0,type:{name:"ReactNode"}},className:{defaultValue:null,description:"Additional class name for the list item",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:a,fn:zt,waitFor:T,within:x}=__STORYBOOK_MODULE_TEST__,Ut=`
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
`,J=({entries:e,onItemClick:t})=>e.map(n=>l.createElement(Xt,{key:n.label,entry:n,onItemClick:t})),$t=({entry:e,onItemClick:t})=>{const[n,i]=p.useState(e.open);return l.createElement(X,{label:e.label,icon:e.icon,collapsible:e.collapsible,open:n,onOpenChange:i},l.createElement(J,{entries:e.items??[],onItemClick:t}))},Xt=({entry:e,onItemClick:t})=>{const{items:n,open:i,collapsible:s,...o}=e;return n?i!==void 0?l.createElement($t,{entry:e,onItemClick:t}):l.createElement(X,{label:o.label,icon:o.icon,collapsible:s},l.createElement(J,{entries:n,onItemClick:t})):l.createElement(Ee,{...o,onClick:o.href===void 0?t:void 0})},qe=e=>e==="iconOnly"?void 0:{inlineSize:"max(17.5rem, min(100%, (48rem - 100vw) * 9999))"},Pe=e=>{for(const t of e){if(t.selected)return t.label;const n=t.items?Pe(t.items):void 0;if(n)return n}},dt=({nav:e,type:t,title:n})=>l.createElement(C,{display:"flex",style:{minBlockSize:"30rem"}},l.createElement(C,{display:"flex",flexShrink:"0",style:qe(t)},e),l.createElement(C,{flexGrow:"1",backgroundColor:"emphasisLight",display:t==="iconOnly"?"block":["none","block"],padding:"6",style:{minInlineSize:0}},n?l.createElement(Xe,{as:"h2",size:"h3"},n):null,l.createElement(C,{marginTop:"5",style:{backgroundColor:$.color.background.default,blockSize:"12rem",border:`${$.border.width[1]} solid ${$.color.border.default}`,borderRadius:$.border.radius.md}}))),O="Home",I="Bookings",H="Reports",j="tooltip",b="link",R="aria-expanded",Fe="(prefers-reduced-motion: reduce)",Ve="Toggle navigation width",De=[{label:O,icon:L,href:"#home",selected:!0},{label:I,icon:q,href:"#bookings"},{label:"Vehicles",icon:F,href:"#vehicles"},{label:H,icon:G,items:[{label:"Spend",href:"#spend"},{label:"Invoices",href:"#invoices"}]},{label:"Settings",icon:P,open:!1,items:[{label:"Profile",href:"#profile"},{label:"Team",href:"#team"}]}],Sa={title:"Components/Side Nav",component:D,subcomponents:{SideNavSection:X,SideNavItem:Ee},tags:["new"],parameters:{layout:"fullscreen",docs:{description:{component:Ut}}},args:{type:"textIcon","aria-label":"Main",entries:De,onItemClick:zt()},argTypes:{type:{control:"inline-radio",options:["textIcon","iconOnly"]},children:{table:{disable:!0}},className:{table:{disable:!0}},testId:{table:{disable:!0}}},render:({entries:e,onItemClick:t,...n})=>l.createElement(dt,{type:n.type,title:Pe(e),nav:l.createElement(D,{...n},l.createElement(J,{entries:e,onItemClick:t}))})},Y=e=>x(e.ownerDocument.body),jt=200,xe=e=>Y(e).queryAllByRole(j),ht=e=>e.ownerDocument.defaultView.matchMedia("(min-width: 48rem)").matches,ut=async(e,t,n)=>{await a(t.getBoundingClientRect().height).toBeGreaterThan(n.getBoundingClientRect().height),t.focus(),await new Promise(i=>setTimeout(i,jt)),await a(xe(e)).toHaveLength(0)},Oe=e=>getComputedStyle(e,"::after").opacity,A=(e,t)=>x(e).getAllByRole("navigation",{name:t})[0],Z={},Q={args:{entries:[{label:"Open by default",icon:G,items:[{label:"Spend",href:"#spend",selected:!0},{label:"Invoices",href:"#invoices"}]},{label:"Closed to start",icon:P,open:!1,items:[{label:"Profile",href:"#profile"}]},{label:"Always shown",collapsible:!1,items:[{label:"Servicing",icon:Se,href:"#servicing"},{label:"Vehicles",icon:F,href:"#vehicles"}]}]}},ee={args:{entries:[{label:O,icon:L,href:"#home"},{label:I,icon:q,href:"#bookings"},{label:H,icon:G,open:!1,items:[{label:"Spend",href:"#spend",selected:!0},{label:"Invoices",href:"#invoices"}]},{label:"Settings",icon:P,open:!1,items:[{label:"Profile",href:"#profile"}]}]},play:async({args:e,canvasElement:t,step:n})=>{const i=x(A(t,e["aria-label"])),s=o=>getComputedStyle(i.getAllByRole("button",{name:o})[0],"::before").content;await n("only the section holding the page is marked",async()=>{await a(s(H)).not.toBe("none"),await a(s("Settings")).toBe("none")})}},v={hovered:"Hovered",focused:"Focused",currentHovered:"Current page, hovered",headerHovered:"Section, hovered",headerFocused:"Section, focused",nestedHovered:"Nested, hovered",nestedFocused:"Nested, focused",nestedCurrent:"Nested, current page"},W={args:{entries:[{label:"Default",icon:L,href:"#default"},{label:v.hovered,icon:q,href:"#hover"},{label:v.focused,icon:F,href:"#focus"},{label:"Current page",icon:Ze,href:"#current",selected:!0},{label:v.currentHovered,icon:Re,href:"#current-hover",selected:!0},{label:"Button",icon:Se},{label:"Disabled",icon:Be,href:"#disabled",disabled:!0},{label:v.headerHovered,icon:G,items:[{label:"Nested",href:"#nested"},{label:v.nestedHovered,href:"#nested-hover"},{label:v.nestedFocused,href:"#nested-focus"},{label:v.nestedCurrent,href:"#nested-current",selected:!0},{label:"Nested, disabled",href:"#nested-disabled",disabled:!0},{label:"Nested, with an icon",icon:He,href:"#nested-icon"}]},{label:v.headerFocused,icon:Le,open:!1,items:[{label:"Directory",href:"#directory"}]}]},play:async({args:e,canvasElement:t})=>{const n=x(t),i=async s=>{const o=[...n.queryAllByRole(b,{name:s}),...n.queryAllByRole("button",{name:s})];return await a(o.length).toBeGreaterThan(0),o};for(const s of[v.hovered,v.currentHovered,v.headerHovered,v.nestedHovered])for(const o of await i(s))o.dataset.hover="";for(const s of[v.focused,v.headerFocused,v.nestedFocused])for(const o of await i(s))o.dataset.focusVisible="";if(e.type!=="iconOnly")for(const s of[v.nestedHovered,v.nestedFocused,v.nestedCurrent])for(const o of await i(s)){const r=o.closest("ul"),c=getComputedStyle(r,"::before"),d=r.getBoundingClientRect().left+Number.parseFloat(c.left)+Number.parseFloat(c.width);await a(o.getBoundingClientRect().left).toBeGreaterThan(d)}}},U={args:{type:"iconOnly",entries:[{label:O,icon:L,href:"#home",selected:!0},{label:I,icon:q,href:"#bookings"},{label:"Vehicles",icon:F,href:"#vehicles"},{label:H,icon:G,items:[{label:"Spend",icon:Be,href:"#spend"},{label:"Team",icon:K,href:"#team"}]}]},play:async({args:e,canvasElement:t,step:n,userEvent:i})=>{const s=x(A(t,e["aria-label"])),o=s.getAllByRole(b,{name:O})[0],r=s.getAllByRole(b,{name:I})[0],c=()=>xe(t).map(d=>d.textContent);await n("keeps every label as the accessible name",async()=>{for(const d of[O,I,"Vehicles","Spend","Team"])await a(s.getAllByRole(b,{name:d})[0]).toBeVisible();await a(s.getAllByRole("button",{name:H})[0]).toHaveAttribute(R,"true")}),await n("shows the label in a tooltip on keyboard focus",async()=>{r.focus(),await T(()=>a(c()).toEqual([I])),await a(r).not.toHaveAttribute("aria-describedby")}),await n("dismisses the tooltip with Escape, keeping focus",async()=>{await i.keyboard("{Escape}"),await a(c()).toEqual([]),await a(r).toHaveFocus(),r.blur()}),await n("does not let tooltips trail behind the pointer",async()=>{await i.hover(o),await T(()=>a(c()).toEqual([O])),await i.hover(r),await T(()=>a(c()).toEqual([I]),{timeout:300})}),await n("keeps the tooltip while the pointer rests on it",async()=>{const d=xe(t)[0].firstElementChild;await i.hover(d),await new Promise(h=>setTimeout(h,700)),await a(c()).toEqual([I]),await i.unhover(d),await T(()=>a(c()).toEqual([]))})}},te={args:{type:"iconOnly",entries:[{label:O,icon:L,href:"#home"},{label:I,icon:q,href:"#bookings"},{label:H,icon:G,items:[{label:"Spend",icon:Be,href:"#spend",selected:!0},{label:"Fuel",icon:Ze,href:"#fuel"}]},{label:"Servicing",icon:Se,open:!1,items:[{label:"Vehicles",icon:F,href:"#vehicles"}]},{label:"Settings",collapsible:!1,items:[{label:"Profile",icon:Qe,href:"#profile"},{label:"Team",icon:K,href:"#team"},{label:"Billing",icon:et,href:"#billing",disabled:!0}]}]}},ae={args:{entries:[{label:"Overview",href:"#overview",selected:!0},{label:"Activity",href:"#activity"},{label:"Members",href:"#members"},{label:"Settings",href:"#settings"}]}},ne={args:{entries:[{label:O,icon:L,href:"#home"},{label:I,icon:q,href:"#bookings"},{label:"Vehicles",icon:F,href:"#vehicles"},{label:"Drivers",icon:Re,href:"#drivers"},{label:"Servicing",icon:Se,items:[{label:"Schedule",href:"#schedule"},{label:"History",href:"#history"},{label:"Recalls",href:"#recalls"}]},{label:H,icon:G,items:[{label:"Spend",href:"#spend",selected:!0},{label:"Invoices",href:"#invoices"},{label:"Fuel",href:"#fuel"},{label:"Utilisation",href:"#utilisation"}]},{label:"Suppliers",icon:Le,open:!1,items:[{label:"Directory",href:"#directory"}]},{label:"Settings",icon:P,collapsible:!1,items:[{label:"Profile",icon:Qe,href:"#profile"},{label:"Team",icon:K,href:"#team"},{label:"Billing",icon:et,href:"#billing",disabled:!0}]}]}},oe={args:{"aria-label":"Hauptnavigation",entries:[{label:"Fahrzeugflottenverwaltungsübersicht und Wartungsplanung",icon:F,href:"#flotte",selected:!0},{label:"Wartungstermine und Rechnungsprüfung",icon:q,href:"#wartung"},{label:"Start",icon:L,href:"#start"},{label:"Benutzer- und Berechtigungsverwaltung",icon:K,items:[{label:"Abrechnungseinstellungen für Unternehmenskunden",href:"#abrechnung"},{label:"Rollen",href:"#rollen"}]},{label:"Abrechnungs- und Unternehmenseinstellungen verwalten",collapsible:!1,items:[{label:"Einstellungen",icon:P,href:"#einstellungen"}]}]},play:async({args:e,canvasElement:t,step:n,userEvent:i})=>{await t.ownerDocument.fonts.ready;const s=A(t,e["aria-label"]),o=x(s),r=e.entries[0].label,c=o.getAllByRole(b,{name:r})[0],d=o.getAllByRole(b,{name:e.entries[2].label})[0];if(!ht(t)){await n("a long label wraps and has no tooltip",()=>ut(t,c,d));return}await n("long labels do not widen the rail or wrap",async()=>{await a(u(s)[2]).toBe(pt(s)),await a(s.scrollWidth).toBe(s.clientWidth),await a(u(c)[3]).toBe(u(d)[3])}),await n("a cut label is shown in full in a tooltip on hover",async()=>{await i.hover(c);const[h]=await Y(t).findAllByRole(j);await a(h).toHaveTextContent(r),await i.unhover(c),await i.keyboard("{Escape}"),await a(xe(t)).toHaveLength(0)}),await n("a label that fits gets no tooltip",async()=>{d.focus(),await new Promise(requestAnimationFrame),await a(xe(t)).toHaveLength(0)}),await n("a cut label is shown in full on keyboard focus too",async()=>{c.focus();const[h]=await Y(t).findAllByRole(j);await a(h).toHaveTextContent(r),c.blur()})}},ie={args:{"aria-label":"メインナビゲーション",entries:[{label:"ホーム",icon:L,href:"#home",selected:!0},{label:"車両メンテナンスのスケジュール管理と請求書の確認",icon:q,href:"#maintenance"},{label:"設定",icon:P,href:"#settei"},{label:"ユーザーと権限の管理",icon:K,items:[{label:"法人のお客様向けの請求設定と支払い方法",href:"#seikyuu-settei"},{label:"請求書",href:"#seikyuusho"}]}]}},se={decorators:[e=>l.createElement("div",{dir:"rtl"},l.createElement(e,null))],args:{"aria-label":"ناوبری اصلی",entries:[{label:"خانه",icon:L,href:"#home",selected:!0},{label:"نوبت‌ها",icon:q,href:"#bookings"},{label:"خودروها",icon:F,href:"#vehicles"},{label:"گزارش‌ها",icon:G,items:[{label:"هزینه‌ها",href:"#spend"},{label:"فاکتورها",href:"#invoices"}]},{label:"تنظیمات",icon:P,open:!1,items:[{label:"پروفایل",href:"#profile"}]}]}},le={tags:["!autodocs"],args:{type:"iconOnly",entries:[{label:"Overview",href:"#overview",selected:!0},{label:"Activity",href:"#activity"},{label:"Members",href:"#members"},{label:"Settings",href:"#settings"},{label:"Servicing",href:"#servicing"}]}},ze=[Be,He,F,K],re={tags:["!autodocs"],args:{type:"iconOnly",entries:W.args.entries.map(e=>({...e,items:e.items?.map((t,n)=>({...t,icon:t.icon??ze[n%ze.length]}))}))},play:W.play},ce={tags:["!autodocs"],args:U.args,play:async({args:e,canvasElement:t})=>{x(A(t,e["aria-label"])).getAllByRole(b,{name:I})[0].focus();const[i]=await Y(t).findAllByRole(j);await a(i).toHaveTextContent(I)}},de={tags:["!autodocs"],args:{entries:[{label:"Start",icon:L,href:"#start"},{label:"Wartungstermine und Rechnungsprüfung für alle Fahrzeuge",icon:q,href:"#wartung"},{label:"Einstellungen",icon:P,href:"#einstellungen"}]},play:async({args:e,canvasElement:t})=>{const n=x(A(t,e["aria-label"])),[i,s]=n.getAllByRole(b);if(!ht(t)){await ut(t,s,i);return}s.focus();const[o]=await Y(t).findAllByRole(j);await a(o).toHaveTextContent("Wartungstermine")}},he={tags:["!autodocs"],play:async({args:e,canvasElement:t,userEvent:n})=>{const i=x(A(t,e["aria-label"]));await n.tab(),await a(i.getAllByRole(b,{name:O})[0]).toHaveFocus()}},ue={tags:["!autodocs","skip-themes"],args:{entries:[...De.slice(0,4),{label:"Drivers",icon:Re,href:"#drivers"},{label:"Suppliers",icon:Le,href:"#suppliers"},{label:"Approvals",icon:kt,href:"#approvals"},{label:"Fuel",icon:He,href:"#fuel"},{label:"Costs",icon:Bt,href:"#costs"},{label:"Preferences",icon:P,href:"#preferences"},{label:"Sign out",icon:It}]},render:({entries:e,onItemClick:t,...n})=>l.createElement(C,{display:"flex",style:{blockSize:"24rem"}},l.createElement(C,{display:"flex",flexShrink:"0",style:qe(n.type)},l.createElement(D,{...n},l.createElement(J,{entries:e,onItemClick:t})))),play:async({args:e,canvasElement:t,step:n})=>{const i=A(t,e["aria-label"]),s=x(i);await n("the rail scrolls and every row ends at the same edge inside it",async()=>{await a(i.scrollHeight).toBeGreaterThan(i.clientHeight),await a(i.scrollWidth).toBe(i.clientWidth);const o=ge(i).map(([r,,c])=>r+c);await a(new Set(o).size).toBe(1),await a(o[0]).toBeLessThan(u(i)[0]+i.clientWidth)}),await n("focus scrolls a row into view, never sideways",async()=>{const o=s.getAllByRole("button",{name:"Sign out"})[0];o.focus(),await a(i.scrollTop).toBeGreaterThan(0),await a(i.scrollLeft).toBe(0);const[,r,,c]=u(i),[,d,,h]=u(o);await a(d+h).toBeLessThanOrEqual(r+c),o.blur()})}},pe={tags:["!autodocs","skip-themes"],args:{entries:[...De,{label:"Help",icon:Se,href:"#help",disabled:!0},{label:"Sign out",icon:K}]},play:async({args:e,canvasElement:t,step:n,userEvent:i})=>{const s=x(A(t,e["aria-label"])),o=s.getAllByRole("button",{name:H})[0],r=s.getAllByRole("button",{name:"Settings"})[0],c=s.getAllByRole("button",{name:"Sign out"})[0];await n("marks only the selected item as the current page",async()=>{await a(s.getAllByRole(b,{name:O})[0]).toHaveAttribute("aria-current","page"),await a(s.getAllByRole(b,{name:I})[0]).not.toHaveAttribute("aria-current")}),await n("closes and reopens a section from the keyboard",async()=>{o.focus(),await a(o).toHaveAttribute(R,"true"),await i.keyboard("{Enter}"),await a(o).toHaveAttribute(R,"false"),await T(()=>a(s.queryByRole(b,{name:"Spend"})).toBeNull()),await i.keyboard(" "),await a(o).toHaveAttribute(R,"true"),await T(()=>a(s.getAllByRole(b,{name:"Spend"})[0]).toBeVisible()),await a(o).toHaveFocus()}),await n("opens a controlled section that starts closed",async()=>{await a(r).toHaveAttribute("aria-expanded","false"),await a(s.queryByRole(b,{name:"Profile"})).toBeNull(),await i.click(r),await a(r).toHaveAttribute(R,"true"),await T(()=>a(s.getAllByRole(b,{name:"Profile"})[0]).toBeVisible()),await i.click(r),await a(r).toHaveAttribute("aria-expanded","false"),await T(()=>a(s.queryByRole(b,{name:"Profile"})).toBeNull())}),await n("moves through items with Tab, skipping closed sections and disabled items",async()=>{o.focus(),await i.tab(),await a(s.getAllByRole(b,{name:"Spend"})[0]).toHaveFocus(),await i.tab(),await a(s.getAllByRole(b,{name:"Invoices"})[0]).toHaveFocus(),await i.tab(),await a(r).toHaveFocus(),await i.tab(),await a(c).toHaveFocus()}),await n("leaves the arrow keys alone: it is navigation, not a menu",async()=>{await i.keyboard("{ArrowUp}{ArrowDown}"),await a(c).toHaveFocus()}),await n("activates a button item from the keyboard",async()=>{await i.keyboard("{Enter}"),await a(e.onItemClick).toHaveBeenCalledTimes(1)}),await n("tints an item on hover, but never a disabled one",async()=>{const d=s.getAllByRole(b,{name:I})[0],h=s.getAllByRole(b,{name:"Help"})[0],m=Oe(d);d.dataset.hover="",h.dataset.hover="",await T(()=>a(Oe(d)).not.toBe(m)),await a(Oe(h)).toBe(m),delete d.dataset.hover,delete h.dataset.hover}),await n("mirrors a closed caret in a right-to-left rail",async()=>{const d=A(t,e["aria-label"]),h=r.lastElementChild;await a(r).toHaveAttribute(R,"false"),d.dir="rtl",await T(()=>a(getComputedStyle(h).transform).toBe("matrix(-1, 0, 0, 1, 0, 0)")),d.removeAttribute("dir")})}},Ae=e=>Promise.all(e.getAnimations({subtree:!0}).map(({finished:t})=>t)),u=e=>{const{x:t,y:n,width:i,height:s}=e.getBoundingClientRect();return[t,n,i,s].map(o=>Math.round(o))},ge=e=>Array.from(e.querySelectorAll("a, button"),t=>u(t)),pt=e=>u(e.parentElement)[2],Ue=(e,t)=>getComputedStyle(e).getPropertyValue(t.slice(4,-1)).trim(),mt=({entries:e,onItemClick:t,toggleLabel:n,type:i,...s})=>{const[o,r]=p.useState(i),c=p.useRef(null),d=p.useRef(null),h=p.useRef(void 0),m=p.useRef(void 0);p.useLayoutEffect(()=>{const y=h.current;if(h.current=void 0,m.current?.cancel(),y===void 0||!c.current||!d.current||globalThis.matchMedia(Fe).matches)return;const E=d.current.getBoundingClientRect().width;m.current=c.current.animate({gridTemplateColumns:[`${y}px 1fr`,`${E}px 1fr`]},{duration:Number.parseFloat(Ue(c.current,$.animation.duration.medium)),easing:Ue(c.current,$.animation.easing.standard)})},[o]);const f=()=>{h.current=d.current?.getBoundingClientRect().width,r(o==="iconOnly"?"textIcon":"iconOnly")};return l.createElement(l.Fragment,null,l.createElement(C,{padding:"2"},l.createElement(je,{size:"small",variant:"secondary",withDoubleClicks:!0,onClick:f},n)),l.createElement("div",{ref:c,style:{display:"grid",gridTemplateColumns:`${qe(o)?.inlineSize??"auto"} 1fr`,minBlockSize:"30rem"}},l.createElement(C,{ref:d,display:"flex",overflow:"hidden",style:{minInlineSize:0}},l.createElement(D,{...s,type:o},l.createElement(J,{entries:e,onItemClick:t}))),l.createElement(C,{backgroundColor:"emphasisLight",padding:"6"},l.createElement(Xe,{as:"h2",size:"h3"},Pe(e)))))},me={args:{toggleLabel:Ve},render:e=>l.createElement(mt,{...e})},ft=e=>e.flatMap(t=>[t.label,...t.items?ft(t.items):[]]),fe={name:"Interaction Test: layout switch",tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{toggleLabel:Ve},render:e=>l.createElement(mt,{...e}),play:async({args:e,canvasElement:t,step:n,userEvent:i})=>{const s=globalThis.matchMedia(Fe).matches,o=x(t).getAllByRole("button",{name:e.toggleLabel})[0],r=A(t,e["aria-label"]),c=()=>r.getAnimations({subtree:!0}).filter(h=>h instanceof CSSAnimation),d=()=>r.parentElement.parentElement.getAnimations();await n("the first paint shows its labels at once",async()=>{await a(c()).toHaveLength(0),await t.ownerDocument.fonts.ready}),await n("the icon-only rail fades nothing in",async()=>{await i.click(o),await a(r).toHaveAttribute("data-type","iconOnly"),await a(c()).toHaveLength(0),await a(d()).toHaveLength(s?0:1),await Promise.all(d().map(({finished:h})=>h))}),await n("expanded again, every label fades in",async()=>{await i.click(o),await a(r).toHaveAttribute("data-type","textIcon");const h=c();await a(h.map(({effect:m})=>m.target?.textContent).toSorted()).toEqual(s?[]:ft(e.entries).toSorted());for(const m of h)await a(m.effect.getKeyframes().flatMap(f=>Object.keys(f)).filter(f=>!["composite","computedOffset","easing","offset"].includes(f))).toEqual(["opacity"]);await a(d()).toHaveLength(s?0:1),await Promise.all([...h,...d()].map(({finished:m})=>m)),await a(c()).toHaveLength(0)})}},Yt=61,be={tags:["!autodocs","skip-themes"],args:{toggleLabel:Ve},render:function({entries:t,onItemClick:n,toggleLabel:i,type:s,...o}){const[r,c]=p.useState(s);return l.createElement(l.Fragment,null,l.createElement(C,{padding:"2"},l.createElement(je,{size:"small",variant:"secondary",withDoubleClicks:!0,onClick:()=>c(r==="iconOnly"?"textIcon":"iconOnly")},i)),l.createElement(dt,{type:r,nav:l.createElement(D,{...o,type:r},l.createElement(J,{entries:t,onItemClick:n}))}))},play:async({args:e,canvasElement:t,step:n,userEvent:i})=>{await t.ownerDocument.fonts.ready;const s=x(t),o=A(t,e["aria-label"]),r=x(o),c=r.getAllByRole(b,{name:O})[0],d=r.getAllByRole("button",{name:H})[0],h=s.getAllByRole("button",{name:e.toggleLabel})[0],m=async(S,g)=>{await a(u(o)).toEqual(S),await a(ge(o)).toEqual(g)},f=async()=>{const S=u(o),g=ge(o);await i.hover(c),await m(S,g),c.focus(),await i.tab(),await i.tab(),await m(S,g),await i.click(d),await a(d).toHaveAttribute(R,"false"),await a(u(o)).toEqual(S),await a(u(c)).toEqual(g[0]),await i.click(d),await a(d).toHaveAttribute(R,"true"),await Ae(o),await m(S,g),await i.unhover(d),await i.keyboard("{Escape}")},y=()=>ge(o).map(([,S,,g])=>[S,g]);await n("the expanded rail fills its column and nothing in it moves",async()=>{await a(u(o)[2]).toBe(pt(o)),await f()});const[E,k,B,w]=u(o),z=y();await n("switching to icon-only changes inline sizes alone",async()=>{await i.click(h),await T(()=>a(u(o)).toEqual([E,k,Yt,w])),await a(y()).toEqual(z)}),await n("nothing in the icon-only rail moves, tooltips included",async()=>{await f();const S=u(o),g=ge(o);c.focus();const[N]=await Y(t).findAllByRole(j);await a(N).toHaveTextContent(O),await m(S,g),c.blur()}),await n("switching back restores the expanded width",async()=>{await i.click(h),await T(()=>a(u(o)).toEqual([E,k,B,w])),await a(y()).toEqual(z)})}},Jt=e=>e.ownerDocument.querySelector(`#${CSS.escape(e.getAttribute("aria-controls"))}`).parentElement,$e=e=>e.getAnimations().filter(t=>t instanceof CSSTransition).map(t=>t.transitionProperty),Ce=e=>Array.from(e),Zt=e=>{const t=[],n=(i,s)=>{for(const o of Ce(i))o instanceof CSSStyleRule?o.selectorText.includes(`.${e}`)&&t.push({rule:o,media:s}):o instanceof CSSGroupingRule&&n(o.cssRules,o instanceof CSSMediaRule?[...s,o.conditionText]:s)};for(const i of Ce(document.styleSheets))n(i.cssRules,[]);return t},we={name:"Interaction Test: section motion",tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},play:async({args:e,canvasElement:t,step:n,userEvent:i})=>{await t.ownerDocument.fonts.ready;const s=A(t,e["aria-label"]),o=x(s),r=o.getAllByRole("button",{name:H})[0],c=o.getAllByRole("button",{name:"Settings"})[0],d=o.getAllByRole(b,{name:"Vehicles"})[0],h=Jt(r),m=globalThis.matchMedia(Fe).matches;await n("moves only where motion is welcome",async()=>{const B=Ce(h.classList).flatMap(w=>Zt(w)).filter(({rule:w})=>w.style.getPropertyValue("transition").includes("grid-template-rows"));await a(B.length).toBeGreaterThan(0);for(const{media:w}of B)await a(w.join(" ")).toContain("prefers-reduced-motion: no-preference")});const f=u(r),y=u(d),E=u(c),k=u(h);await n("closing slides the list shut",async()=>{await i.click(r),await a(r).toHaveAttribute(R,"false"),await a(h).toHaveAttribute("inert"),await a(getComputedStyle(h).visibility).toBe(m?"hidden":"visible"),await a($e(h)).toEqual(m?[]:a.arrayContaining(["grid-template-rows"])),await a(u(r)).toEqual(f),await a(u(d)).toEqual(y),await Ae(h),await a(u(h)[3]).toBe(0),await a(getComputedStyle(h).visibility).toBe("hidden"),await a(o.queryByRole(b,{name:"Spend"})).toBeNull(),await a(u(r)).toEqual(f),await a(u(d)).toEqual(y),await a(u(c)[1]).toBe(E[1]-k[3])}),await n("opening slides it back to where it was",async()=>{await i.click(r),await a(r).toHaveAttribute(R,"true"),await a(h).not.toHaveAttribute("inert"),await a(getComputedStyle(h).visibility).toBe("visible"),await a($e(h)).toEqual(m?[]:a.arrayContaining(["grid-template-rows"])),await a(u(r)).toEqual(f),await a(u(d)).toEqual(y),await Ae(h),await a(u(r)).toEqual(f),await a(u(d)).toEqual(y),await a(u(h)).toEqual(k),await a(u(c)).toEqual(E),await a(o.getAllByRole(b,{name:"Spend"})[0]).toBeVisible()})}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:"{}",...Z.parameters?.docs?.source},description:{story:`Icons with labels, filling the column the shell gives the rail. Items sit
directly in the rail or inside a section, whose items start under its
label. The current page is tinted, carries a bar on its leading edge and
has a heavier label.`,...Z.parameters?.docs?.description}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:`A section is a disclosure: its header button shows and hides the list below
it. Left alone it keeps its own state and starts open. Pass \`open\` with
\`onOpenChange\` to control it, which is how "Closed to start" begins closed
here. \`collapsible={false}\` turns the header into a small group label over
items that are always shown, drawn like any other item. The current page
here is inside a section. It is marked as a top-level page is, with its tint
and bar inside the section, clear of the section's rule.`,...Q.parameters?.docs?.description}}};ee.parameters={...ee.parameters,docs:{...ee.parameters?.docs,source:{originalSource:`{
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
}`,...ee.parameters?.docs?.source},description:{story:`A closed section that holds the current page carries the bar and the
heavier label on its header, so the rail always shows where you are. Open
the section and the mark moves back to the page itself.`,...ee.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`Every state of a row, a section header and a nested row. An item with an
\`href\` is a link; without one it is a button. Disabled items leave the Tab
order. A pressed row takes the full tint for as long as it is held, and
hovering the current page changes nothing. A nested item may carry an icon
of its own, which starts where the section's label does.

Hover and keyboard focus cannot be held for a snapshot, so the story sets
\`data-hover\` and \`data-focus-visible\`, which the shared selectors also
answer to.`,...W.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`Icons alone, one icon and its padding wide. Each label is still the item's
accessible name and appears in a tooltip on hover and on keyboard focus;
Escape dismisses it.
A collapsible section is set off by a hairline above and below. Its header
keeps a small caret, still toggles and still reports \`aria-expanded\`.`,...U.parameters?.docs?.description}}};te.parameters={...te.parameters,docs:{...te.parameters?.docs,source:{originalSource:`{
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
}`,...te.parameters?.docs?.source},description:{story:`Sections in the icon-only rail: an open section holding the current page, a
closed one, and a group whose label has become a hairline. One item is
disabled.`,...te.parameters?.docs?.description}}};ae.parameters={...ae.parameters,docs:{...ae.parameters?.docs,source:{originalSource:`{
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
}`,...ae.parameters?.docs?.source},description:{story:"The least a rail can hold: items with a label and nothing else.",...ae.parameters?.docs?.description}}};ne.parameters={...ne.parameters,docs:{...ne.parameters?.docs,source:{originalSource:`{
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
closed sections, a plain group, and the current page two levels in.`,...ne.parameters?.docs?.description}}};oe.parameters={...oe.parameters,docs:{...oe.parameters?.docs,source:{originalSource:`{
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
}`,...oe.parameters?.docs?.source},description:{story:`German. From the tablet breakpoint up a label keeps to one line and never
widens the rail: one too long for the row is cut with an ellipsis, stays
whole for assistive technology, and is shown in full in a tooltip on hover
and focus. On a narrower screen, where the rail is a menu, it wraps. A
group label always wraps, so it is never cut.`,...oe.parameters?.docs?.description}}};ie.parameters={...ie.parameters,docs:{...ie.parameters?.docs,source:{originalSource:`{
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
}`,...ie.parameters?.docs?.source},description:{story:`Japanese. From the tablet breakpoint up a label too long for its row is cut
with an ellipsis and shown in full in a tooltip. On a narrower screen it
wraps.`,...ie.parameters?.docs?.description}}};se.parameters={...se.parameters,docs:{...se.parameters?.docs,source:{originalSource:`{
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
}`,...se.parameters?.docs?.source},description:{story:`Persian, set right to left. The rail mirrors: icons lead from the right, the
current page's bar is on the right, and a closed caret points left.`,...se.parameters?.docs?.description}}};le.parameters={...le.parameters,docs:{...le.parameters?.docs,source:{originalSource:`{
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
}`,...le.parameters?.docs?.source},description:{story:`Items with no icon, in the icon-only rail. Each shows the first two
characters of its label where the icon would be, never a label cut short.
Two labels can start alike, as the last two here do, which is why every
item should have an icon if the rail can be shown this way.`,...le.parameters?.docs?.description}}};re.parameters={...re.parameters,docs:{...re.parameters?.docs,source:{originalSource:`{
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
}`,...re.parameters?.docs?.source},description:{story:"The states of `Item States` in the icon-only rail, where a row's tint is\na square tile and a section header carries its caret in the corner.",...re.parameters?.docs?.description}}};ce.parameters={...ce.parameters,docs:{...ce.parameters?.docs,source:{originalSource:`{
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
}`,...ce.parameters?.docs?.source},description:{story:"The icon-only tooltip, held open by keyboard focus for the snapshot.",...ce.parameters?.docs?.description}}};de.parameters={...de.parameters,docs:{...de.parameters?.docs,source:{originalSource:`{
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
}`,...de.parameters?.docs?.source},description:{story:`A label cut by the expanded rail, with its tooltip held open by keyboard
focus for the snapshot. The tooltip opens beside the row, so the rows above
and below stay in view. On a narrow screen the label wraps and needs none.`,...de.parameters?.docs?.description}}};he.parameters={...he.parameters,docs:{...he.parameters?.docs,source:{originalSource:`{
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
}`,...he.parameters?.docs?.source},description:{story:`Real keyboard focus on the current page: the ring is drawn inside the row,
over the tint and around the bar, so the rail never clips it.`,...he.parameters?.docs?.description}}};ue.parameters={...ue.parameters,docs:{...ue.parameters?.docs,source:{originalSource:`{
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
}`,...ue.parameters?.docs?.source},description:{story:`More items than the shell is tall. The shell has a definite height here, so
the rail scrolls. The rows keep to the rail beside any scrollbar, and focus
brings a row into view without moving the rail sideways.`,...ue.parameters?.docs?.description}}};pe.parameters={...pe.parameters,docs:{...pe.parameters?.docs,source:{originalSource:`{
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
}`,...pe.parameters?.docs?.source},description:{story:`Behaviour coverage. Kept off the docs page but left in the sidebar, so you can
watch the steps run in the Interactions panel.`,...pe.parameters?.docs?.description}}};me.parameters={...me.parameters,docs:{...me.parameters?.docs,source:{originalSource:`{
  args: {
    toggleLabel: TOGGLE_LABEL
  },
  render: args => <ColumnAnimatingShell {...args} />
}`,...me.parameters?.docs?.source},description:{story:`The shell's recipe for moving the rail's width when the layout changes. The
rail's labels fade in by themselves; the column is the shell's to animate.`,...me.parameters?.docs?.description}}};fe.parameters={...fe.parameters,docs:{...fe.parameters?.docs,source:{originalSource:`{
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
}`,...fe.parameters?.docs?.source},description:{story:`The labels first drawn are simply there. After the layout changes they fade
in, and only they do; the shell animates its column. Under reduced motion
nothing moves.`,...fe.parameters?.docs?.description}}};be.parameters={...be.parameters,docs:{...be.parameters?.docs,source:{originalSource:`{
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
}`,...be.parameters?.docs?.source},description:{story:`Zero layout shift, as a test. Hovering, focusing, opening tooltips and
toggling sections never move the rail or any row in it. The expanded rail
fills its column and the icon-only rail keeps its own width. Switching
\`type\` changes inline sizes only: every row keeps its block position and
size.`,...be.parameters?.docs?.description}}};we.parameters={...we.parameters,docs:{...we.parameters?.docs,source:{originalSource:`{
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
}`,...we.parameters?.docs?.source},description:{story:`A section slides open and shut: the rows below it move with the caret
instead of jumping, and nothing above it moves. A closed list leaves the Tab
order and the accessibility tree at once, and takes no room once shut.
Under reduced motion it opens and closes instantly.`,...we.parameters?.docs?.description}}};const Ia=["Standard","Sections","CurrentPageInAClosedSection","ItemStates","IconOnly","IconOnlySections","WithoutIcons","ManyItems","LongCopyInGerman","LongCopyInJapanese","RightToLeft","IconOnlyFallback","IconOnlyItemStates","IconOnlyTooltip","TruncatedLabelTooltip","Focused","Overflowing","InteractionTest","AnimatedShell","LayoutSwitchInteractionTest","ZeroLayoutShift","SectionMotionInteractionTest"];export{me as AnimatedShell,ee as CurrentPageInAClosedSection,he as Focused,U as IconOnly,le as IconOnlyFallback,re as IconOnlyItemStates,te as IconOnlySections,ce as IconOnlyTooltip,pe as InteractionTest,W as ItemStates,fe as LayoutSwitchInteractionTest,oe as LongCopyInGerman,ie as LongCopyInJapanese,ne as ManyItems,ue as Overflowing,se as RightToLeft,we as SectionMotionInteractionTest,Q as Sections,Z as Standard,de as TruncatedLabelTooltip,ae as WithoutIcons,be as ZeroLayoutShift,Ia as __namedExportsOrder,Sa as default};
