import{u as Ie,n as Te,e as i,c as ke,r as J,S as le,B as Oe}from"./iframe-CUFOCTfl.js";import{B as Re}from"./Button-Hc_wV5o3.js";import{I as g}from"./Icon-mZE1044T.js";import{T as te}from"./Text-BI7wbXGG.js";/* empty css                                  */import{I as Se}from"./CaretRightIcon-C3twNeuU.js";import{I as Ne,a as He}from"./InvoiceIcon-eJYkEzib.js";import{I as oe}from"./WrenchIcon-96ipQyfa.js";import{I as C}from"./CarIcon-B67wVz3_.js";import{I as Le,a as _e}from"./UsersIcon-CVUDhWPI.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */var De="cbz64f0 tq83zq0",Pe="cbz64f1",qe="cbz64f2",We="cbz64f3",ze="cbz64f4",Fe="cbz64f5",Ye="cbz64f6";const ie=e=>e!=null&&e!==""&&typeof e!="boolean",Ve=e=>J.isValidElement(e)?e.props.className:void 0,Ge=(e,o,a)=>{if(!J.isValidElement(e))return J.createElement(e,o,a);const n=e;return J.cloneElement(n,{...o,className:ke(n.props.className,o.className)},a)},Me=e=>e?"unset":"secondary",Ue=i.createElement(g,{icon:Se,size:"medium"}),m=({heading:e,description:o,media:a,trailing:n,href:s,as:r,onClick:c,isDisabled:l=!1,className:p,testId:E})=>{const A=s!==void 0,Ee=ie(o),Q=n===void 0,ge=!Q&&ie(n),Ae=Q||ge,we=Me(l),Be=l?{role:"link","aria-disabled":!0}:{href:s},{Component:xe,componentProps:ye}=Ie({as:A?"a":"button",className:[De,p,l&&Ve(r)],odComponent:"action-card",testId:E,...Te({disabled:l}),...A?Be:{type:"button",disabled:l,onClick:c}}),be=i.createElement(i.Fragment,null,ie(a)?i.createElement("span",{"aria-hidden":!0,className:We},a):null,i.createElement("span",{className:ke(Pe,ge&&qe)},i.createElement("span",{className:ze},i.createElement(te,{color:"unset",display:"block",size:"4",weight:"semiBold"},e),Ee?i.createElement(te,{color:we,display:"block",size:"3"},o):null),Ae?i.createElement(te,{className:[Fe,Q&&Ye],color:we,size:"3"},Q?Ue:n):null));return A&&!l&&r!==void 0?Ge(r,{...ye,href:s},be):i.createElement(xe,{...ye},be)};m.displayName="ActionCard";try{m.displayName="ActionCard",m.__docgenInfo={description:`A card that is one link or one button: a heading, with optional supporting
copy, media before it and a chevron after it. Use it for a list of places to
go or things to do, where the whole row is the target.

Pass \`href\` for navigation or \`onClick\` for an action, never both. The
card holds no other interactive content — for a card with several actions,
compose one from \`Box\` and separate links and buttons instead.

The card's accessible name is its content: the heading, then the
description, then any custom trailing content. So the name holds every word
the card shows (WCAG 2.5.3, Label in Name), and someone using speech input
can activate the card by saying any of them.

All copy arrives through props, so the component carries no text of its own.`,displayName:"ActionCard",props:{href:{defaultValue:null,description:`Where the card navigates to. Passing it renders the card as a link.
Not available on a button card: a card is a link or a button, never both.`,name:"href",required:!1,type:{name:"string"}},as:{defaultValue:null,description:`Render the link through a router's link component rather than a plain
anchor. It receives \`ActionCardAnchorProps\` and must render an anchor
that carries all of them.

Pass the component (\`as={Link}\`) when it reads its destination from
\`href\`. When it reads it from another prop, pass an element that
carries that prop (\`as={<Link to="/vehicles" />}\`); the element keeps
its own props, and a class name string on it is merged with the card's.
A function class name on the element is not supported: the card's class
names replace it.

A disabled card renders a plain anchor and sets \`as\` aside. Of an
element's props it keeps only the class name, so a layout class on the
element holds the card's box in every state.
Not available on a button card: \`as\` swaps the anchor a link card renders.`,name:"as",required:!1,type:{name:"ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentType<ActionCardAnchorProps>"}},onClick:{defaultValue:null,description:`Not available on a link card: a card is a link or a button, never both.
Runs when the card is activated. Passing it renders the card as a button.`,name:"onClick",required:!1,type:{name:"MouseEventHandler<HTMLButtonElement>"}},heading:{defaultValue:null,description:`The card's title. The accessible name of the link or button starts
with it, so keep it short and make it say where the card leads or what
it does.`,name:"heading",required:!0,type:{name:"ReactNode"}},description:{defaultValue:null,description:`Supporting copy under the heading. It follows the heading in the
card's accessible name, so the name holds everything the card shows.`,name:"description",required:!1,type:{name:"ReactNode"}},media:{defaultValue:null,description:`An icon or image shown before the copy, in a fixed square with a tinted
tile behind it. An \`<img>\` is scaled to fill the square and cropped to
fit, the tile holds its place until it loads or if it fails, and a
disabled card mutes it;
anything else is centred on the tile, and clipped if it is larger. An
\`Icon\` at \`medium\` suits the tile. It is decorative and hidden from assistive
technology: the copy names the card. Must not contain a link, button
or other interactive element.`,name:"media",required:!1,type:{name:"ReactNode"}},trailing:{defaultValue:null,description:`Content shown after the copy, such as a count or a short status. Leave
it unset for the default chevron, which flips in right-to-left layouts;
pass \`null\` for nothing. The chevron says the card leads somewhere, so
a button card that acts in place reads better with an icon for its
action here. Bare text is set in the description's size;
give a \`Text\` inside it \`size="3"\` to match. It sits beside the copy
while the copy keeps at least half the room, and moves beneath the
copy, on the copy's leading edge, when there is not room for both, so
it is shown in full at any width. Content that cannot wrap and is wider than the whole card ends
in an ellipsis, so keep it short. Anything passed here ends the card's
accessible name, in full. Must not contain a link, button or other
interactive element.`,name:"trailing",required:!1,type:{name:"ReactNode"}},isDisabled:{defaultValue:{value:"false"},description:"Presents the card as unavailable. It cannot be focused or activated: a\nbutton card is natively disabled, and a link card drops its `href` and\nis announced as a disabled link. The state is mirrored in\n`data-disabled` for styling.",name:"isDisabled",required:!1,type:{name:"boolean"}},className:{defaultValue:null,description:"Additional class names merged with the component's own styles.",name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:t,fn:de,waitFor:T,within:fe}=__STORYBOOK_MODULE_TEST__,$e=`
\`ActionCard\` is a card that is **one link or one button**: a heading, with
optional supporting copy, media before it and a chevron after it. Use it for a
list of places to go or things to do, where the whole row is the target.

- Pass \`href\` to navigate — the card renders an anchor, or your router's link
  through \`as\`. Pass \`onClick\` to act — the card renders a button. Never
  both.
- The card's accessible name is everything it shows: the heading, then the
  description, then any custom \`trailing\` content. The name holds the visible
  label (WCAG 2.5.3), so someone using speech input can say any of it. Put
  what matters most in the heading, as it is heard first.
- The card holds no other interactive content. \`media\` and \`trailing\` are
  for icons, images, badges and text — never a link, button or input.
- Every state occupies the same box: hover, pressed, focus and disabled change
  colour, outline and cursor only, and the media slot is a fixed square. On
  hover and focus the chevron moves a step the way it points, unless the user
  asks for less motion.
- \`trailing\` is for something short: a count, a status. It sits beside the
  copy while the copy keeps half the room, and moves beneath it, on the copy's
  leading edge, when there is not room for both, so it is always shown in full.
- The default chevron says the card leads somewhere. A button card that acts
  in place reads better with an icon for its action in \`trailing\`.
- The component carries no copy of its own. Everything a user reads is passed
  in, already translated.
`,Ke='[data-od-component="action-card"]',w={heading:"Vehicles",description:"View and manage the vehicles in your fleet",href:"#vehicles"},ae={heading:"Export report",description:"Download this month’s servicing costs as a spreadsheet"},I={heading:"Servicing",description:"Bookings that need your approval",trailing:"3 due",href:"#servicing"},j="aria-disabled",b=({heading:e,description:o,trailing:a})=>[e,o,a].filter(Boolean).join(" "),Ze="data:image/png;base64,",Ce="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'%3E%3Crect width='4' height='3' fill='teal'/%3E%3Ccircle cx='2' cy='1.5' r='1' fill='white'/%3E%3C/svg%3E",Xe=e=>i.createElement(Oe,{maxWidth:"small"},e()),se={viewport:{value:"mobile1"}},k=e=>e.lastElementChild.lastElementChild,h=e=>Array.from(e.querySelectorAll(Ke)),ee=e=>Math.round(e*100)/100,u=e=>{const{x:o,y:a,width:n,height:s}=e.getBoundingClientRect();return{x:ee(o),y:ee(a),width:ee(n),height:ee(s)}},gt={title:"Components/Action Card",component:m,tags:["new"],parameters:{docs:{description:{component:$e}}},decorators:[Xe],args:{...w},argTypes:{as:{control:!1},media:{control:!1},trailing:{control:!1},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},O={play:async({canvas:e,canvasElement:o,step:a})=>{await a("renders one link named by its copy",async()=>{const n=e.getAllByRole("link",{name:b(w)})[0];await t(n).toHaveAttribute("href",w.href),await t(n).not.toHaveAttribute("aria-labelledby"),await t(n).not.toHaveAttribute("aria-describedby")}),await a("leaves the chevron unmirrored left-to-right",async()=>{const n=k(h(o)[0]);await t(getComputedStyle(n).transform).toBe("none")})}},f={args:{...ae,href:void 0,onClick:de(),trailing:i.createElement(g,{icon:Ne,size:"medium"})},play:async({args:e,canvas:o,userEvent:a,step:n})=>{await n("renders one button and runs its action",async()=>{const s=o.getAllByRole("button",{name:b(ae)})[0];await a.click(s),await t(e.onClick).toHaveBeenCalledTimes(1),s.blur()})}},y={args:{media:i.createElement(g,{icon:C,size:"medium"})}},R={args:{media:i.createElement("img",{alt:"",src:Ce})},play:async({canvasElement:e,step:o})=>{await o("the image fills the fixed square",async()=>{const a=h(e)[0].querySelector("img"),n=u(a.parentElement);await t(u(a)).toEqual(n),await t(n.width).toBe(n.height)})}},S={args:{media:i.createElement("img",{alt:"",src:Ze})},play:async({canvasElement:e,step:o})=>{await o("the tile holds the square",async()=>{const a=h(e)[0],n=a.querySelector("img").parentElement,s=u(n);await t(s.width).toBe(s.height),await t(s.width).toBeGreaterThan(0),await t(getComputedStyle(n).backgroundColor).not.toBe(getComputedStyle(a).backgroundColor)})}},N={args:{description:void 0}},H={args:{...I,media:i.createElement(g,{icon:oe,size:"medium"})},play:async({canvas:e,step:o})=>{await o("adds the trailing content to the name",async()=>{const a=e.getAllByRole("link")[0];await t(a).toHaveAccessibleName(`${I.heading} ${I.description} ${I.trailing}`)})}},L={args:{trailing:null}},re=[{...w,icon:C},{...I,icon:oe},{heading:"Drivers",description:"Licences, contact details and assigned vehicles",href:"#drivers",icon:Le},{heading:"Invoices",description:"Download statements and pay what is owing",href:"#invoices",icon:He},{heading:"Reports",description:"Servicing costs and downtime by vehicle",href:"#reports",icon:_e}],_={render:()=>i.createElement(le,{as:"ul",space:"2"},re.map(({icon:e,...o})=>i.createElement(m,{key:o.href,...o,media:i.createElement(g,{icon:e,size:"medium"})}))),play:async({canvas:e,canvasElement:o,step:a})=>{await o.ownerDocument.fonts.ready;const n=e.getAllByRole("list")[0];await a("is a list of one link per row",async()=>{await t(fe(n).getAllByRole("listitem")).toHaveLength(re.length),await t(fe(n).getAllByRole("link")).toHaveLength(re.length)}),await a("every row shares one height",async()=>{const[s,...r]=h(n).map(c=>u(c).height);for(const c of r)await t(c).toBe(s)})}},he=({children:e,...o})=>i.createElement("a",{"data-router-link":!0,...o},e),D={tags:["!autodocs"],args:{as:he},play:async({canvas:e,step:o})=>{await o("renders through the router link, fully wired",async()=>{const a=e.getAllByRole("link",{name:b(w)})[0];await t(a).toHaveAttribute("data-router-link"),await t(a).toHaveAttribute("href",w.href),await t(a).toHaveAttribute("data-od-component","action-card")})}},ne="router-link",P={tags:["!autodocs"],args:{as:i.createElement(he,{className:ne,hrefLang:"en-AU"})},play:async({canvas:e,canvasElement:o,step:a})=>{await a("keeps the element’s own props and class",async()=>{const n=e.getAllByRole("link",{name:b(w)})[0];await t(n).toHaveAttribute("hreflang","en-AU"),await t(n).toHaveAttribute("href",w.href),await t(n).toHaveClass(ne),await t(n).toBe(h(o)[0]),await t(getComputedStyle(n).display).toBe("flex")})}},q={args:{isDisabled:!0,media:i.createElement(g,{icon:C,size:"medium"})},play:async({canvas:e,canvasElement:o,step:a})=>{await a("is an unavailable link with nowhere to go",async()=>{const n=e.getAllByRole("link",{name:b(w)})[0];await t(n).toHaveAttribute(j,"true"),await t(n).toHaveAttribute("data-disabled"),await t(n).not.toHaveAttribute("href"),n.focus(),await t(n).not.toHaveFocus()}),await a("does not answer to hover",async()=>{const n=h(o)[0],s=()=>{const{backgroundColor:c,borderTopColor:l}=getComputedStyle(n);return{backgroundColor:c,borderTopColor:l}},r=s();n.style.transition="none",n.dataset.hover="",await t(s()).toEqual(r),delete n.dataset.hover,n.style.transition=""})}},W={args:{isDisabled:!0,media:i.createElement("img",{alt:"",src:Ce})},play:async({canvasElement:e,step:o})=>{await o("the image loses its colour",async()=>{const a=h(e)[0].querySelector("img");await t(getComputedStyle(a).filter).toBe("grayscale(1)")})}},z={tags:["!autodocs"],args:{as:i.createElement(he,{className:ne}),isDisabled:!0},play:async({canvas:e,step:o})=>{await o("renders a plain, unavailable anchor",async()=>{const a=e.getAllByRole("link",{name:b(w)})[0];await t(a).not.toHaveAttribute("data-router-link"),await t(a).not.toHaveAttribute("href"),await t(a).toHaveAttribute(j,"true"),await t(a).toHaveClass(ne)})}},F={args:{...f.args,isDisabled:!0},play:async({args:e,canvas:o,userEvent:a,step:n})=>{await n("cannot be activated",async()=>{const s=o.getAllByRole("button",{name:b(ae)})[0];await t(s).toBeDisabled(),await t(s).toHaveAttribute("data-disabled"),await a.click(s),await t(e.onClick).not.toHaveBeenCalled()})}},Y={tags:["!autodocs"],args:{media:y.args?.media},play:async({canvasElement:e,step:o})=>{const a=h(e),{backgroundColor:n,borderTopColor:s}=getComputedStyle(a[0]);for(const r of a)r.dataset.hover="";await o("tints the background and darkens the border",async()=>{await T(()=>t(getComputedStyle(a[0]).backgroundColor).not.toBe(n)),await T(()=>t(getComputedStyle(a[0]).borderTopColor).not.toBe(s))}),await o("nudges the chevron, where motion is welcome",async()=>{const r=k(a[0]),c=e.ownerDocument.defaultView.matchMedia("(prefers-reduced-motion: no-preference)").matches;await T(()=>t(getComputedStyle(r).transform).toBe(c?"matrix(1, 0, 0, 1, 4, 0)":"none"))})}},V={tags:["!autodocs"],args:{media:y.args?.media},play:async({canvasElement:e,step:o})=>{const a=h(e)[0],n=u(a),s=getComputedStyle(a).backgroundColor;a.dataset.pressed="",await o("darkens the card and keeps its box",async()=>{await T(()=>t(getComputedStyle(a).backgroundColor).not.toBe(s)),await t(u(a)).toEqual(n)})}},G={tags:["!autodocs"],args:{...f.args,media:y.args?.media},play:async({canvasElement:e,step:o})=>{const a=h(e);await o("has no outline at rest",async()=>{await t(getComputedStyle(a[0]).outlineStyle).toBe("none")});for(const n of a)n.dataset.focusVisible="";await o("draws a solid outline when focused",async()=>{await t(getComputedStyle(a[0]).outlineStyle).toBe("solid")})}},ue="wraps inside the card",ve="Genehmigung durch die Flottenleitung und die Buchhaltung bis zum Monatsende erforderlich",pe=async e=>{const o=h(e)[0],a=o.parentElement,n=k(o),s=n.previousElementSibling;for(const p of[s,s.firstElementChild,s.lastElementChild,n])await t(p.scrollWidth).toBeLessThanOrEqual(p.clientWidth);const r=o.getBoundingClientRect(),c=a.getBoundingClientRect(),l=n.getBoundingClientRect();await t(r.left).toBeGreaterThanOrEqual(c.left),await t(r.right).toBeLessThanOrEqual(c.right),await t(l.left).toBeGreaterThanOrEqual(r.left),await t(l.right).toBeLessThanOrEqual(r.right)},me=e=>i.createElement("div",{lang:"de"},e()),M={globals:se,decorators:[me],args:{heading:"Fahrzeugwartungsverlaufsübersicht und Kraftstoffverbrauchsauswertung",description:"Kraftfahrzeughaftpflichtversicherungen und Hauptuntersuchungstermine für den gesamten Fuhrpark anzeigen und verwalten",media:i.createElement(g,{icon:C,size:"medium"})},play:async({canvasElement:e,step:o})=>{await e.ownerDocument.fonts.ready,await o(ue,async()=>{await pe(e)})}},U={globals:se,args:{heading:"車両メンテナンス履歴と燃料消費量の概要を確認する",description:"フリート全体の整備記録、点検スケジュール、修理費用の内訳を表示して管理します。車両ごとの詳細なレポートもダウンロードできます。",media:i.createElement(g,{icon:C,size:"medium"})},play:async({canvasElement:e,step:o})=>{await e.ownerDocument.fonts.ready,await o(ue,async()=>{await pe(e)})}},B={globals:se,decorators:[me],args:{heading:"Wartung",description:"Buchungen, die auf Ihre Freigabe warten",media:i.createElement(g,{icon:oe,size:"medium"}),trailing:"Noch 3 Tage bis zur Frist"},play:async({canvasElement:e,step:o})=>{await e.ownerDocument.fonts.ready,await o(ue,async()=>{await pe(e)}),await o("shows the trailing content in full",async()=>{const a=k(h(e)[0]);await t(a.scrollWidth).toBeLessThanOrEqual(a.clientWidth)}),await o("is beside the copy or beneath it, never over it",async()=>{const a=k(h(e)[0]),n=a.previousElementSibling,s=a.getBoundingClientRect(),r=n.getBoundingClientRect(),c=s.top>=r.bottom-1;await t(s.left>=r.right-1||c).toBe(!0),await t(!c||Math.abs(s.left-r.left)<=1).toBe(!0)})}},$={tags:["!autodocs"],globals:se,decorators:[me],args:{...B.args,trailing:i.createElement(te,{size:"3",wrap:"nowrap"},ve)},play:async({canvas:e,canvasElement:o,step:a})=>{await o.ownerDocument.fonts.ready,await a("ends in an ellipsis inside the card",async()=>{const n=h(o)[0],s=k(n),r=n.getBoundingClientRect(),c=s.getBoundingClientRect();await t(s.scrollWidth).toBeGreaterThan(s.clientWidth),await t(getComputedStyle(s).textOverflow).toBe("ellipsis"),await t(o.ownerDocument.elementFromPoint((c.right+r.right)/2,(c.top+c.bottom)/2)).toBe(n)}),await a("keeps the whole of it in the name",async()=>{await t(e.getAllByRole("link")[0]).toHaveAccessibleName(`Wartung Buchungen, die auf Ihre Freigabe warten ${ve}`)})}},K={tags:["!autodocs"],args:{media:y.args?.media},decorators:[e=>i.createElement("div",{dir:"rtl"},i.createElement(e,null))],play:async({canvasElement:e,step:o})=>{await o("mirrors the default chevron",async()=>{const a=k(h(e)[0]);await t(getComputedStyle(a).transform).toBe("matrix(-1, 0, 0, 1, 0, 0)")})}},d={link:I,button:ae,disabledLink:{heading:"Invoices",href:"#invoices"},disabledButton:{heading:"Archive fleet"}},x=de(),ce=de(),Z={tags:["!autodocs","skip-themes"],render:()=>i.createElement(le,{space:"3"},i.createElement(m,{heading:d.link.heading,description:d.link.description,media:i.createElement(g,{icon:oe,size:"medium"}),trailing:d.link.trailing,href:d.link.href}),i.createElement(m,{heading:d.button.heading,description:d.button.description,media:i.createElement(g,{icon:C,size:"medium"}),onClick:x}),i.createElement(m,{heading:d.disabledLink.heading,href:d.disabledLink.href,isDisabled:!0}),i.createElement(m,{heading:d.disabledButton.heading,onClick:ce,isDisabled:!0})),play:async({canvas:e,canvasElement:o,userEvent:a,step:n})=>{x.mockClear(),ce.mockClear();const s=e.getAllByRole("link",{name:b(d.link)})[0],r=e.getAllByRole("button",{name:b(d.button)})[0],c=e.getAllByRole("link",{name:d.disabledLink.heading})[0],l=e.getAllByRole("button",{name:d.disabledButton.heading})[0];await n("each card is exactly one link or button",async()=>{const p=h(o);await t(p).toHaveLength(4);for(const E of p)await t(E.matches("a, button")).toBe(!0),await t(E.querySelectorAll('a, button, input, select, textarea, summary, [tabindex], [role="button"], [role="link"]')).toHaveLength(0)}),await n("its name is all the copy it shows",async()=>{await t(s).toHaveAccessibleName(`${d.link.heading} ${d.link.description} ${d.link.trailing}`),await t(r).toHaveAccessibleName(`${d.button.heading} ${d.button.description}`);for(const p of[s,r])await t(p).not.toHaveAttribute("aria-labelledby"),await t(p).not.toHaveAttribute("aria-describedby"),await t(p).toHaveAccessibleDescription("")}),await n("media and the chevron are decorative",async()=>{await t(r.firstElementChild).toHaveAttribute("aria-hidden","true"),await t(r.lastElementChild.querySelector("svg")).toHaveAttribute("aria-hidden","true")}),await n("the link card carries its destination",async()=>{await t(s).toHaveAttribute("href",d.link.href)}),await n("both are reached by keyboard, in order",async()=>{s.focus(),await t(s).toHaveFocus(),await a.tab(),await t(r).toHaveFocus()}),await n("the button card runs on Enter, Space and click",async()=>{await a.keyboard("{Enter}"),await t(x).toHaveBeenCalledTimes(1),await a.keyboard(" "),await t(x).toHaveBeenCalledTimes(2),await a.click(r),await t(x).toHaveBeenCalledTimes(3)}),await n("disabled cards are skipped and inert",async()=>{await t(c).toHaveAttribute(j,"true"),await t(c).not.toHaveAttribute("href"),await t(l).toBeDisabled(),r.focus(),await a.tab(),await t(c).not.toHaveFocus(),await t(l).not.toHaveFocus(),await a.click(l),await t(ce).not.toHaveBeenCalled(),r.blur()})}},v={toggle:"Toggle disabled",description:"Cars, utes and vans",headingOnly:"Drivers",action:"Export",actionDescription:"As a spreadsheet"},Je=e=>{const[o,a]=J.useState(!1);return i.createElement(le,{space:"3"},i.createElement(m,{...e,isDisabled:o}),i.createElement(m,{heading:v.headingOnly,href:"#drivers"}),i.createElement(m,{heading:v.headingOnly,href:"#drivers",trailing:null}),i.createElement(m,{heading:v.action,description:v.actionDescription,onClick:x,isDisabled:o}),i.createElement(Re,{withDoubleClicks:!0,onClick:()=>a(n=>!n)},v.toggle))},X={tags:["!autodocs","skip-themes"],args:{description:v.description,media:i.createElement(g,{icon:C,size:"medium"})},render:e=>i.createElement(Je,{...e}),play:async({canvas:e,canvasElement:o,userEvent:a,step:n})=>{await o.ownerDocument.fonts.ready;const s=()=>h(o)[0],r=e.getAllByRole("button",{name:v.toggle})[0],c=()=>h(o)[3],l=u(s()),p=u(c());await n("hover keeps the box",async()=>{await a.hover(s()),s().dataset.hover="",await t(u(s())).toEqual(l),delete s().dataset.hover,await a.unhover(s())}),await n("focus keeps the box",async()=>{s().focus(),s().dataset.focusVisible="",await t(s()).toHaveFocus(),await t(u(s())).toEqual(l),delete s().dataset.focusVisible}),await n("disabled keeps the box, and so does re-enabling",async()=>{await a.click(r),await T(()=>t(s()).toHaveAttribute(j,"true")),await t(c()).toBeDisabled(),await t(u(s())).toEqual(l),await t(u(c())).toEqual(p),await a.click(r),await T(()=>t(s()).not.toHaveAttribute(j)),await t(u(s())).toEqual(l),await t(u(c())).toEqual(p),r.blur()}),await n("every slot combination shares one size",async()=>{for(const E of h(o).slice(1)){const A=u(E);await t(A.width).toBe(l.width),await t(A.height).toBe(l.height)}})}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    await step('renders one link named by its copy', async () => {
      const link = canvas.getAllByRole('link', {
        name: nameOf(COPY)
      })[0];
      await expect(link).toHaveAttribute('href', COPY.href);
      await expect(link).not.toHaveAttribute('aria-labelledby');
      await expect(link).not.toHaveAttribute('aria-describedby');
    });
    await step('leaves the chevron unmirrored left-to-right', async () => {
      const chevron = trailingOf(cardsIn(canvasElement)[0]);
      await expect(getComputedStyle(chevron).transform).toBe('none');
    });
  }
}`,...O.parameters?.docs?.source},description:{story:"With `href` the card is a link. Its copy names it, heading first, and the\ndefault chevron signals that it leads somewhere.",...O.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...EXPORT_COPY,
    href: undefined,
    onClick: fn(),
    trailing: <Icon icon={DownloadSimpleIcon} size="medium" />
  },
  play: async ({
    args,
    canvas,
    userEvent,
    step
  }) => {
    await step('renders one button and runs its action', async () => {
      const button = canvas.getAllByRole('button', {
        name: nameOf(EXPORT_COPY)
      })[0];
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledTimes(1);

      // Leave the story at rest, so its snapshot is not the focus state.
      button.blur();
    });
  }
}`,...f.parameters?.docs?.source},description:{story:"With `onClick` the card is a button — for an action that does not navigate.\nThe chevron says a card leads somewhere, so this one passes an icon for its\naction as `trailing` instead.",...f.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    media: <Icon icon={CarIcon} size="medium" />
  }
}`,...y.parameters?.docs?.source},description:{story:`\`media\` sits in a fixed square before the copy, so an icon and an
image that is still loading take up the same room. An icon sits on a
tinted tile, which gives it the same box and the same leading edge as an
image. It is decorative: the copy already names the card.`,...y.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    media: <img alt="" src={THUMBNAIL} />
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await step('the image fills the fixed square', async () => {
      const image = cardsIn(canvasElement)[0].querySelector('img')!;
      const square = boxOf(image.parentElement!);
      await expect(boxOf(image)).toEqual(square);
      await expect(square.width).toBe(square.height);
    });
  }
}`,...R.parameters?.docs?.source},description:{story:`An image fills the media square and is cropped to it, whatever size it
arrives at. The tinted tile sits behind it, so the card shows the same
square before the image loads.`,...R.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    media: <img alt="" src={BROKEN_IMAGE} />
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await step('the tile holds the square', async () => {
      const card = cardsIn(canvasElement)[0];
      const tile = card.querySelector('img')!.parentElement!;
      const square = boxOf(tile);
      await expect(square.width).toBe(square.height);
      await expect(square.width).toBeGreaterThan(0);
      await expect(getComputedStyle(tile).backgroundColor).not.toBe(getComputedStyle(card).backgroundColor);
    });
  }
}`,...S.parameters?.docs?.source},description:{story:`An image that has not arrived, or never will, leaves the tinted tile in its
place: the square keeps its size and the copy keeps its leading edge.`,...S.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    description: undefined
  }
}`,...N.parameters?.docs?.source},description:{story:`The least a card can hold: a heading. The description is optional, and the
card keeps its height without one.`,...N.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    ...SERVICING_COPY,
    media: <Icon icon={WrenchIcon} size="medium" />
  },
  play: async ({
    canvas,
    step
  }) => {
    await step('adds the trailing content to the name', async () => {
      const link = canvas.getAllByRole('link')[0];
      await expect(link).toHaveAccessibleName(\`\${SERVICING_COPY.heading} \${SERVICING_COPY.description} \${SERVICING_COPY.trailing}\`);
    });
  }
}`,...H.parameters?.docs?.source},description:{story:"Anything passed as `trailing` replaces the chevron and ends the card's\naccessible name — here a count the caller has already formatted.",...H.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    trailing: null
  }
}`,...L.parameters?.docs?.source},description:{story:"`trailing={null}` removes the chevron and puts nothing in its place.",...L.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Stack as="ul" space="2">
            {SECTIONS.map(({
      icon,
      ...section
    }) => <ActionCard key={section.href} {...section} media={<Icon icon={icon} size="medium" />} />)}
        </Stack>,
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    await canvasElement.ownerDocument.fonts.ready;

    // The first copy: the visual runs render the story once per theme
    const list = canvas.getAllByRole('list')[0];
    await step('is a list of one link per row', async () => {
      await expect(within(list).getAllByRole('listitem')).toHaveLength(SECTIONS.length);
      await expect(within(list).getAllByRole('link')).toHaveLength(SECTIONS.length);
    });
    await step('every row shares one height', async () => {
      const [first, ...rest] = cardsIn(list).map(card => boxOf(card).height);
      for (const height of rest) await expect(height).toBe(first);
    });
  }
}`,..._.parameters?.docs?.source},description:{story:`The card's usual home, and its densest: a list of places to go. Each row is
one target. The media tiles share a leading edge, the headings a second,
and a count takes the chevron's place on the row that has one. Rows whose
copy takes the same number of lines share one height.`,..._.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    as: RouterLink
  },
  play: async ({
    canvas,
    step
  }) => {
    await step('renders through the router link, fully wired', async () => {
      const link = canvas.getAllByRole('link', {
        name: nameOf(COPY)
      })[0];
      await expect(link).toHaveAttribute('data-router-link');
      await expect(link).toHaveAttribute('href', COPY.href);
      await expect(link).toHaveAttribute('data-od-component', 'action-card');
    });
  }
}`,...D.parameters?.docs?.source},description:{story:'`as` renders the link through a router\'s link component so navigation\nstays on the client. Pass the component itself, or an element when the\nrouter needs props of its own — `as={<Link to="/vehicles" />}`.',...D.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    as: <RouterLink className={ROUTER_LINK_CLASS} hrefLang="en-AU" />
  },
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    await step('keeps the element’s own props and class', async () => {
      const link = canvas.getAllByRole('link', {
        name: nameOf(COPY)
      })[0];
      await expect(link).toHaveAttribute('hreflang', 'en-AU');
      await expect(link).toHaveAttribute('href', COPY.href);
      await expect(link).toHaveClass(ROUTER_LINK_CLASS);
      await expect(link).toBe(cardsIn(canvasElement)[0]);
      await expect(getComputedStyle(link).display).toBe('flex');
    });
  }
}`,...P.parameters?.docs?.source},description:{story:"The element form of `as`, for a router link that takes props of its own —\na destination in `to`, say. The element keeps them, and its class names\nare merged with the card's.",...P.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    isDisabled: true,
    media: <Icon icon={CarIcon} size="medium" />
  },
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    await step('is an unavailable link with nowhere to go', async () => {
      const link = canvas.getAllByRole('link', {
        name: nameOf(COPY)
      })[0];
      await expect(link).toHaveAttribute(ARIA_DISABLED, 'true');
      await expect(link).toHaveAttribute('data-disabled');
      await expect(link).not.toHaveAttribute('href');
      link.focus();
      await expect(link).not.toHaveFocus();
    });
    await step('does not answer to hover', async () => {
      const card = cardsIn(canvasElement)[0];
      const look = () => {
        const {
          backgroundColor,
          borderTopColor
        } = getComputedStyle(card);
        return {
          backgroundColor,
          borderTopColor
        };
      };
      const disabled = look();

      // The colours ease between states, and a read taken as a
      // transition starts still gives the old colour. With the easing
      // off, a card that did answer to hover would show it at once.
      card.style.transition = 'none';
      card.dataset.hover = '';
      await expect(look()).toEqual(disabled);
      delete card.dataset.hover;
      card.style.transition = '';
    });
  }
}`,...q.parameters?.docs?.source},description:{story:"A disabled link card drops its `href`, so it cannot be focused or\nfollowed, and is still announced as a link that is unavailable. It recedes:\nthe lightest fill, a muted border and muted copy.",...q.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    isDisabled: true,
    media: <img alt="" src={THUMBNAIL} />
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await step('the image loses its colour', async () => {
      const image = cardsIn(canvasElement)[0].querySelector('img')!;
      await expect(getComputedStyle(image).filter).toBe('grayscale(1)');
    });
  }
}`,...W.parameters?.docs?.source},description:{story:`A disabled card mutes an image as it mutes its copy: drained of colour and
faded, so a photograph is not the loudest thing on a card that is
unavailable.`,...W.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    as: <RouterLink className={ROUTER_LINK_CLASS} />,
    isDisabled: true
  },
  play: async ({
    canvas,
    step
  }) => {
    await step('renders a plain, unavailable anchor', async () => {
      const link = canvas.getAllByRole('link', {
        name: nameOf(COPY)
      })[0];
      await expect(link).not.toHaveAttribute('data-router-link');
      await expect(link).not.toHaveAttribute('href');
      await expect(link).toHaveAttribute(ARIA_DISABLED, 'true');
      await expect(link).toHaveClass(ROUTER_LINK_CLASS);
    });
  }
}`,...z.parameters?.docs?.source},description:{story:"A disabled card sets the router link aside and renders a plain anchor, so\nthe router has nothing to navigate with. It keeps the class names of an\n`as` element, so a layout class there holds the card's box.",...z.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ...AsButton.args,
    isDisabled: true
  },
  play: async ({
    args,
    canvas,
    userEvent,
    step
  }) => {
    await step('cannot be activated', async () => {
      const button = canvas.getAllByRole('button', {
        name: nameOf(EXPORT_COPY)
      })[0];
      await expect(button).toBeDisabled();
      await expect(button).toHaveAttribute('data-disabled');
      await userEvent.click(button);
      await expect(args.onClick).not.toHaveBeenCalled();
    });
  }
}`,...F.parameters?.docs?.source},description:{story:"A disabled button card is natively disabled.",...F.parameters?.docs?.description}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    media: WithMedia.args?.media
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const cards = cardsIn(canvasElement);
    const {
      backgroundColor,
      borderTopColor
    } = getComputedStyle(cards[0]);
    for (const card of cards) card.dataset.hover = '';
    await step('tints the background and darkens the border', async () => {
      // The colours ease in, so wait for them to move.
      await waitFor(() => expect(getComputedStyle(cards[0]).backgroundColor).not.toBe(backgroundColor));
      await waitFor(() => expect(getComputedStyle(cards[0]).borderTopColor).not.toBe(borderTopColor));
    });
    await step('nudges the chevron, where motion is welcome', async () => {
      const chevron = trailingOf(cards[0]);
      const allowsMotion = canvasElement.ownerDocument.defaultView!.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      await waitFor(() => expect(getComputedStyle(chevron).transform).toBe(allowsMotion ? 'matrix(1, 0, 0, 1, 4, 0)' : 'none'));
    });
  }
}`,...Y.parameters?.docs?.source},description:{story:"The hover state, held open. `:hover` cannot be set from an arg, so the\nstory sets `data-hover` — the attribute the shared `selectors.hover`\npattern already matches. The background tints and the border darkens, as\non an interactive `FilterChip`, and the chevron moves a step the way it\npoints — unless the user asks for less motion, when it stays put.",...Y.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    media: WithMedia.args?.media
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const card = cardsIn(canvasElement)[0];
    const resting = boxOf(card);
    const restingFill = getComputedStyle(card).backgroundColor;
    card.dataset.pressed = '';
    await step('darkens the card and keeps its box', async () => {
      await waitFor(() => expect(getComputedStyle(card).backgroundColor).not.toBe(restingFill));
      await expect(boxOf(card)).toEqual(resting);
    });
  }
}`,...V.parameters?.docs?.source},description:{story:"Pressed is a step darker than hover, the card and its tile both, so a\nclick or a tap is answered before the page moves on. The story holds the\nstate through `data-pressed`, which the card styles as it does `:active`.",...V.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    ...AsButton.args,
    media: WithMedia.args?.media
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const cards = cardsIn(canvasElement);
    await step('has no outline at rest', async () => {
      await expect(getComputedStyle(cards[0]).outlineStyle).toBe('none');
    });
    for (const card of cards) card.dataset.focusVisible = '';
    await step('draws a solid outline when focused', async () => {
      await expect(getComputedStyle(cards[0]).outlineStyle).toBe('solid');
    });
  }
}`,...G.parameters?.docs?.source},description:{story:"The keyboard focus ring, held open with `data-focus-visible`. It is the\nshared `focusOutlineStyle`, drawn as an outline so it takes up no room.\n\nShown on a button card on purpose: a button's reset removes its outline, so\nthe ring here can only come from the card's own styles.",...G.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  globals: NARROW_VIEWPORT,
  decorators: [inGerman],
  args: {
    heading: 'Fahrzeugwartungsverlaufsübersicht und Kraftstoffverbrauchsauswertung',
    description: 'Kraftfahrzeughaftpflichtversicherungen und Hauptuntersuchungstermine für den gesamten Fuhrpark anzeigen und verwalten',
    media: <Icon icon={CarIcon} size="medium" />
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await canvasElement.ownerDocument.fonts.ready;
    await step(WRAPS_INSIDE, async () => {
      await expectContained(canvasElement);
    });
  }
}`,...M.parameters?.docs?.source},description:{story:`German compounds are the long-word case: the copy wraps, breaking inside a
word where it has to, and the card grows taller rather than wider. The
story marks its copy as German, so a browser with a German dictionary
breaks each compound at a syllable, with a hyphen.`,...M.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  globals: NARROW_VIEWPORT,
  args: {
    heading: '車両メンテナンス履歴と燃料消費量の概要を確認する',
    description: 'フリート全体の整備記録、点検スケジュール、修理費用の内訳を表示して管理します。車両ごとの詳細なレポートもダウンロードできます。',
    media: <Icon icon={CarIcon} size="medium" />
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await canvasElement.ownerDocument.fonts.ready;
    await step(WRAPS_INSIDE, async () => {
      await expectContained(canvasElement);
    });
  }
}`,...U.parameters?.docs?.source},description:{story:"Japanese has no spaces to break on; the copy still wraps inside the card.",...U.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  globals: NARROW_VIEWPORT,
  decorators: [inGerman],
  args: {
    heading: 'Wartung',
    description: 'Buchungen, die auf Ihre Freigabe warten',
    media: <Icon icon={WrenchIcon} size="medium" />,
    trailing: 'Noch 3 Tage bis zur Frist'
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await canvasElement.ownerDocument.fonts.ready;
    await step(WRAPS_INSIDE, async () => {
      await expectContained(canvasElement);
    });
    await step('shows the trailing content in full', async () => {
      const trailing = trailingOf(cardsIn(canvasElement)[0]);
      await expect(trailing.scrollWidth).toBeLessThanOrEqual(trailing.clientWidth);
    });
    await step('is beside the copy or beneath it, never over it', async () => {
      const trailing = trailingOf(cardsIn(canvasElement)[0]);
      const copy = trailing.previousElementSibling!;
      const trailingBox = trailing.getBoundingClientRect();
      const copyBox = copy.getBoundingClientRect();
      const isBeneath = trailingBox.top >= copyBox.bottom - 1;
      await expect(trailingBox.left >= copyBox.right - 1 || isBeneath).toBe(true);

      // Beneath, it starts on the copy's leading edge.
      await expect(!isBeneath || Math.abs(trailingBox.left - copyBox.left) <= 1).toBe(true);
    });
  }
}`,...B.parameters?.docs?.source},description:{story:`\`trailing\` is meant for something short. When it is not, and the card has
no room for it beside the copy's half, it moves beneath the copy, on the
copy's leading edge, and is shown in full: no word is cut and nothing is
squeezed into a sliver. On a wider card the same status sits beside the
copy.`,...B.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  globals: NARROW_VIEWPORT,
  decorators: [inGerman],
  args: {
    ...LongTrailing.args,
    trailing: <Text size="3" wrap="nowrap">
                {TRUNCATED_TRAILING}
            </Text>
  },
  play: async ({
    canvas,
    canvasElement,
    step
  }) => {
    await canvasElement.ownerDocument.fonts.ready;
    await step('ends in an ellipsis inside the card', async () => {
      const card = cardsIn(canvasElement)[0];
      const slot = trailingOf(card);
      const cardBox = card.getBoundingClientRect();
      const slotBox = slot.getBoundingClientRect();
      await expect(slot.scrollWidth).toBeGreaterThan(slot.clientWidth);
      await expect(getComputedStyle(slot).textOverflow).toBe('ellipsis');

      // Midway across the card's padding, past the slot: the card
      // itself is there, not the text that would otherwise cross it.
      await expect(canvasElement.ownerDocument.elementFromPoint((slotBox.right + cardBox.right) / 2, (slotBox.top + slotBox.bottom) / 2)).toBe(card);
    });
    await step('keeps the whole of it in the name', async () => {
      await expect(canvas.getAllByRole('link')[0]).toHaveAccessibleName(\`Wartung Buchungen, die auf Ihre Freigabe warten \${TRUNCATED_TRAILING}\`);
    });
  }
}`,...$.parameters?.docs?.source},description:{story:`Trailing content that cannot wrap and is wider than the whole card ends in
an ellipsis at the card's edge rather than running out of it. This is the
last resort: most of it stays readable, and the card's accessible name
still holds it in full.`,...$.parameters?.docs?.description}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs'],
  args: {
    media: WithMedia.args?.media
  },
  decorators: [Story => <div dir="rtl">
                <Story />
            </div>],
  play: async ({
    canvasElement,
    step
  }) => {
    await step('mirrors the default chevron', async () => {
      const chevron = trailingOf(cardsIn(canvasElement)[0]);
      await expect(getComputedStyle(chevron).transform).toBe('matrix(-1, 0, 0, 1, 0, 0)');
    });
  }
}`,...K.parameters?.docs?.source},description:{story:`Under a right-to-left direction the layout mirrors through logical
properties and the default chevron flips to point the way the card leads.`,...K.parameters?.docs?.description}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  // Drives one set of cards; a copy per theme would only repeat the checks.
  tags: ['!autodocs', 'skip-themes'],
  render: () => <Stack space="3">
            <ActionCard heading={INTERACTION_COPY.link.heading} description={INTERACTION_COPY.link.description} media={<Icon icon={WrenchIcon} size="medium" />} trailing={INTERACTION_COPY.link.trailing} href={INTERACTION_COPY.link.href} />
            <ActionCard heading={INTERACTION_COPY.button.heading} description={INTERACTION_COPY.button.description} media={<Icon icon={CarIcon} size="medium" />} onClick={onExport} />
            <ActionCard heading={INTERACTION_COPY.disabledLink.heading} href={INTERACTION_COPY.disabledLink.href} isDisabled />
            <ActionCard heading={INTERACTION_COPY.disabledButton.heading} onClick={onArchive} isDisabled />
        </Stack>,
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    onExport.mockClear();
    onArchive.mockClear();
    const link = canvas.getAllByRole('link', {
      name: nameOf(INTERACTION_COPY.link)
    })[0];
    const button = canvas.getAllByRole('button', {
      name: nameOf(INTERACTION_COPY.button)
    })[0];
    const disabledLink = canvas.getAllByRole('link', {
      name: INTERACTION_COPY.disabledLink.heading
    })[0];
    const disabledButton = canvas.getAllByRole('button', {
      name: INTERACTION_COPY.disabledButton.heading
    })[0];
    await step('each card is exactly one link or button', async () => {
      const cards = cardsIn(canvasElement);
      await expect(cards).toHaveLength(4);
      for (const card of cards) {
        await expect(card.matches('a, button')).toBe(true);
        await expect(card.querySelectorAll('a, button, input, select, textarea, summary, [tabindex], [role="button"], [role="link"]')).toHaveLength(0);
      }
    });
    await step('its name is all the copy it shows', async () => {
      await expect(link).toHaveAccessibleName(\`\${INTERACTION_COPY.link.heading} \${INTERACTION_COPY.link.description} \${INTERACTION_COPY.link.trailing}\`);
      await expect(button).toHaveAccessibleName(\`\${INTERACTION_COPY.button.heading} \${INTERACTION_COPY.button.description}\`);
      for (const card of [link, button]) {
        await expect(card).not.toHaveAttribute('aria-labelledby');
        await expect(card).not.toHaveAttribute('aria-describedby');
        await expect(card).toHaveAccessibleDescription('');
      }
    });
    await step('media and the chevron are decorative', async () => {
      await expect(button.firstElementChild).toHaveAttribute('aria-hidden', 'true');
      await expect(button.lastElementChild!.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    });
    await step('the link card carries its destination', async () => {
      await expect(link).toHaveAttribute('href', INTERACTION_COPY.link.href);
    });
    await step('both are reached by keyboard, in order', async () => {
      link.focus();
      await expect(link).toHaveFocus();
      await userEvent.tab();
      await expect(button).toHaveFocus();
    });
    await step('the button card runs on Enter, Space and click', async () => {
      await userEvent.keyboard('{Enter}');
      await expect(onExport).toHaveBeenCalledTimes(1);
      await userEvent.keyboard(' ');
      await expect(onExport).toHaveBeenCalledTimes(2);
      await userEvent.click(button);
      await expect(onExport).toHaveBeenCalledTimes(3);
    });
    await step('disabled cards are skipped and inert', async () => {
      await expect(disabledLink).toHaveAttribute(ARIA_DISABLED, 'true');
      await expect(disabledLink).not.toHaveAttribute('href');
      await expect(disabledButton).toBeDisabled();
      button.focus();
      await userEvent.tab();
      await expect(disabledLink).not.toHaveFocus();
      await expect(disabledButton).not.toHaveFocus();
      await userEvent.click(disabledButton);
      await expect(onArchive).not.toHaveBeenCalled();

      // Leave the story at rest, so its snapshot is not a focus state.
      button.blur();
    });
  }
}`,...Z.parameters?.docs?.source},description:{story:`Covers what the card promises: one interactive element per card, named by
its copy, operable by keyboard, and inert when disabled.`,...Z.parameters?.docs?.description}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  // Finds cards by position in the canvas, so it needs one copy, not one per
  // theme.
  tags: ['!autodocs', 'skip-themes'],
  args: {
    description: ZERO_SHIFT_COPY.description,
    media: <Icon icon={CarIcon} size="medium" />
  },
  render: args => <ZeroLayoutShiftHarness {...args} />,
  play: async ({
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    await canvasElement.ownerDocument.fonts.ready;
    const card = () => cardsIn(canvasElement)[0];
    const toggle = canvas.getAllByRole('button', {
      name: ZERO_SHIFT_COPY.toggle
    })[0];
    const buttonCard = () => cardsIn(canvasElement)[3];
    const resting = boxOf(card());
    const restingButton = boxOf(buttonCard());
    await step('hover keeps the box', async () => {
      await userEvent.hover(card());
      card().dataset.hover = '';
      await expect(boxOf(card())).toEqual(resting);
      delete card().dataset.hover;
      await userEvent.unhover(card());
    });
    await step('focus keeps the box', async () => {
      card().focus();
      card().dataset.focusVisible = '';
      await expect(card()).toHaveFocus();
      await expect(boxOf(card())).toEqual(resting);
      delete card().dataset.focusVisible;
    });
    await step('disabled keeps the box, and so does re-enabling', async () => {
      await userEvent.click(toggle);
      await waitFor(() => expect(card()).toHaveAttribute(ARIA_DISABLED, 'true'));
      await expect(buttonCard()).toBeDisabled();
      await expect(boxOf(card())).toEqual(resting);
      await expect(boxOf(buttonCard())).toEqual(restingButton);
      await userEvent.click(toggle);
      await waitFor(() => expect(card()).not.toHaveAttribute(ARIA_DISABLED));
      await expect(boxOf(card())).toEqual(resting);
      await expect(boxOf(buttonCard())).toEqual(restingButton);

      // Leave the story at rest, so its snapshot is not a focus state.
      toggle.blur();
    });
    await step('every slot combination shares one size', async () => {
      for (const other of cardsIn(canvasElement).slice(1)) {
        const box = boxOf(other);
        await expect(box.width).toBe(resting.width);
        await expect(box.height).toBe(resting.height);
      }
    });
  }
}`,...X.parameters?.docs?.source},description:{story:`A regression guard for zero layout shift. The first card is driven through
rest, hover, focus and disabled and must occupy the same box in
each; the cards under it — heading only, no chevron, a button that is
disabled along with the first — must match its size, so a row of mixed cards
keeps one height.

It runs under \`bun run test:a11y\` in a real browser, because jsdom has no
layout to measure.`,...X.parameters?.docs?.description}}};const wt=["Standard","AsButton","WithMedia","WithImage","ImageUnavailable","MinimalContent","CustomTrailing","NoTrailing","InAList","WithRouterLink","WithRouterLinkElement","Disabled","DisabledWithImage","DisabledWithRouterLink","DisabledButton","Hover","Pressed","Focus","LongCopyGerman","LongCopyJapanese","LongTrailing","TrailingTruncated","RightToLeft","InteractionTest","ZeroLayoutShift"];export{f as AsButton,H as CustomTrailing,q as Disabled,F as DisabledButton,W as DisabledWithImage,z as DisabledWithRouterLink,G as Focus,Y as Hover,S as ImageUnavailable,_ as InAList,Z as InteractionTest,M as LongCopyGerman,U as LongCopyJapanese,B as LongTrailing,N as MinimalContent,L as NoTrailing,V as Pressed,K as RightToLeft,O as Standard,$ as TrailingTruncated,R as WithImage,y as WithMedia,D as WithRouterLink,P as WithRouterLinkElement,X as ZeroLayoutShift,wt as __namedExportsOrder,gt as default};
