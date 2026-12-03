import{F as we,u as ze,m as Ce,e as t,r as T,Y as Fe,l as Ne,B as z,S as Pe}from"./iframe-D5kSnteo.js";import{f as Ee}from"./focusOutline.css-PaAEJ_Xr.js";import{B as xe}from"./Button-CMjyfk43.js";import{F as v}from"./FlexInline-Bmd_7Fk7.js";import{F as se}from"./FlexStack-DcdD397B.js";import{E as He}from"./Positioner-buRqmQ7J.js";import{T as C}from"./Text-BmrJfQe0.js";import{T as _e}from"./Tooltip-C2bxTtRM.js";import{I as Me}from"./Icon-BF0MFoD2.js";/* empty css                              */import{I as Se,a as fe}from"./UserIcon-CJI9re5w.js";import{I as Ae}from"./CarIcon-C9Zqwa5i.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-DiIsEn_k.js";import"./flex-BirGIhr4.js";import"./Portal-ClrLVUmc.js";import"./index-CHbXhEnn.js";import"./index-PnvTpO5R.js";import"./Tooltip.css-BuTXkAfL.js";import"./useTooltip-lrBMlWTh.js";import"./resolveResponsiveProps-DrMIjYNp.js";var je="_1yv8qi90",Ge={small:"_1yv8qi91",medium:"_1yv8qi92",large:"_1yv8qi93"},Ze={small:"_1yv8qi94",medium:"_1yv8qi95",large:"_1yv8qi96"},$e=we({defaultClassName:"_1yv8qi97",variantClassNames:{size:{small:"_1yv8qi98",medium:"_1yv8qi99",large:"_1yv8qi9a"},shape:{circle:"_1yv8qi9b",square:"_1yv8qi9c"}},defaultVariants:{size:"medium",shape:"circle"},compoundVariants:[[{shape:"square",size:"small"},"_1yv8qi9d"]]}),De="_1yv8qi9e",We=we({defaultClassName:"_1yv8qi9f",variantClassNames:{size:{small:"_1yv8qi9g",medium:"_1yv8qi9h",large:"_1yv8qi9i"}},defaultVariants:{size:"medium"},compoundVariants:[]}),Ve=we({defaultClassName:"_1yv8qi9j",variantClassNames:{loaded:{true:"_1yv8qi9k",false:"_1yv8qi9l"}},defaultVariants:{loaded:!1},compoundVariants:[]});const pe=(e,a)=>n=>n&&n.src===e&&n.status===a?n:{src:e,status:a},Ue=e=>{const a=T.useRef(null),[n,s]=T.useState();n&&n.src!==e&&s(void 0),Fe(()=>{const d=a.current;if(!e||!d?.complete)return;if(d.naturalWidth>0){s(pe(e,"loaded"));return}let r=!1;const o=u=>()=>{r||s(pe(e,u))};return d.decode().then(o("loaded")).catch(o("error")),()=>{r=!0}},[e]);const l=n&&n.src===e?n.status:"loading",c=d=>()=>{e&&s(pe(e,d))};return{imageRef:a,status:l,onLoad:c("loaded"),onError:c("error")}},Je=(e,a,n)=>{const[s,l]=T.useState(),c=n&&s===a;return!n&&s!==void 0&&l(void 0),T.useEffect(()=>{if(!n||c)return;let d=!1;const r=()=>{d||l(a)},o=e.current,u=typeof o?.getAnimations=="function"?o.getAnimations().find(f=>f instanceof CSSTransition&&f.transitionProperty==="opacity"):void 0;return u?u.finished.then(r).catch(r):r(),()=>{d=!0}},[e,a,n,c]),c},Ke={small:"p4",medium:"5",large:"h3"},Ye=2,Xe=(e="")=>{const a=e.trim(),s=(typeof Intl.Segmenter=="function"?[...new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(a)]:[...a]).length<=Ye;return Ne.warning(s,"Avatar: `initials` takes one or two characters. Given more, the avatar shows its icon instead."),s?a:""},g=({type:e="profilePic",size:a="medium",shape:n="circle",padded:s=!1,initials:l,icon:c=Se,src:d,label:r,className:o,testId:u})=>{const f=e==="profilePic"&&d?d:void 0,{imageRef:w,status:p,onLoad:h,onError:x}=Ue(f),m=!!f&&p!=="error",y=Je(w,f,m&&p==="loaded"),O=!m||!y,S=e==="icon"?"":Xe(l),de=S!=="",ye=r?.trim(),{Component:Re,componentProps:Oe}=ze({as:"span",className:[je,s?Ze[a]:Ge[a],o],odComponent:"avatar",testId:u,...Ce({imageState:f?p:void 0}),...ye?{role:"img","aria-label":ye}:{"aria-hidden":!0}});return t.createElement(Re,{...Oe},t.createElement("span",{className:$e({size:a,shape:n})},O&&(de?t.createElement(C,{className:De,color:"secondary",size:Ke[a],weight:"semiBold"},S):t.createElement(Me,{className:We({size:a}),icon:c,size:"100%"})),m&&t.createElement("img",{key:f,ref:w,alt:"",className:Ve({loaded:p==="loaded"}),loading:"lazy",src:f,onError:x,onLoad:h})))};g.displayName="Avatar";try{g.displayName="Avatar",g.__docgenInfo={description:`An avatar stands for a person, an organisation or an item: a profile image
where there is one, with initials and then an icon as its fallbacks.

The avatar is a fixed square for its size, and the fallback and the image are
both laid over its frame. Neither takes part in layout, so an image that
loads, fails or changes repaints the frame and moves nothing.`,displayName:"Avatar",props:{type:{defaultValue:{value:"profilePic"},description:"The richest content the avatar may show. An avatar falls back from\n`profilePic` to `initials` to `icon` whenever the richer content is\nmissing or the image fails to load, so the default suits most uses. Set\n`initials` or `icon` to skip the richer content even when it is supplied.",name:"type",required:!1,type:{name:"enum",value:[{value:'"icon"'},{value:'"profilePic"'},{value:'"initials"'}]}},size:{defaultValue:{value:"medium"},description:"The size of the avatar: a square of 24, 48 or 64 pixels.",name:"size",required:!1,type:{name:"enum",value:[{value:'"small"'},{value:'"medium"'},{value:'"large"'}]}},shape:{defaultValue:{value:"circle"},description:"The outline of the avatar.",name:"shape",required:!1,type:{name:"enum",value:[{value:'"circle"'},{value:'"square"'}]}},padded:{defaultValue:{value:"false"},description:"Keeps clear space around the avatar: 8, 12 or 16 pixels, by size.",name:"padded",required:!1,type:{name:"boolean"}},initials:{defaultValue:null,description:`The initials to show, already worked out by the caller: one or two
characters. The avatar never derives them from a name, because no rule
for that is safe across languages. It never draws part of what it is
given either: more than two characters do not fit the frame, so it
shows the icon in their place.`,name:"initials",required:!1,type:{name:"string"}},icon:{defaultValue:{value:"UserIcon"},description:"The icon to show when there is neither an image nor initials.",name:"icon",required:!1,type:{name:"IconType"}},src:{defaultValue:null,description:"The URL of the image to show.",name:"src",required:!1,type:{name:"string"}},label:{defaultValue:null,description:`The accessible name, such as the name of the person. Without one, or
with a blank one, the avatar is decorative and hidden from assistive
technology, which is right when the name is already written next to it.`,name:"label",required:!1,type:{name:"string"}},className:{defaultValue:null,description:`Additional class names for the root, merged after the component's own
styles. The root is the whole avatar, clear space included.`,name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:i,fireEvent:Q,waitFor:q}=__STORYBOOK_MODULE_TEST__,Qe=`
An avatar stands for a person, an organisation or an item. It shows a profile
image where there is one, and falls back to initials and then to an icon.

## What it shows

Give the avatar what you have and it shows the richest thing it can:

| You pass | It shows |
| --- | --- |
| \`src\` | The image. The fallback shows while it loads, and stays if it fails |
| \`initials\` | The initials |
| neither | The \`icon\`, which is a person unless you pass another |

\`type\` caps that. \`type="initials"\` never shows the image and \`type="icon"\`
shows only the icon, whatever else is passed. Leave it out unless you need to
hold an avatar back.

## Initials come from you

The avatar never works initials out from a name. The first letter of each word
is wrong for many names: family name first, a single name, a particle such as
*van* or *de*, or a script with no letters to take. Work them out where the
name and its locale are known and pass the result: one or two
characters. The avatar never draws part of what it is given: more than two
characters do not fit the frame, so it shows the icon in their place.

At \`small\` the frame leaves two wide letters, or two full-width characters,
little room. Prefer one character there for a script with full-width
characters.

## Size, shape and padding

| \`size\` | Frame | Initials | Icon | \`padded\` adds |
| --- | --- | --- | --- | --- |
| \`small\` | 24 | 10 | 16 | 8 on each side |
| \`medium\` *(default)* | 48 | 18 | 24 | 12 on each side |
| \`large\` | 64 | 24 | 32 | 16 on each side |

\`shape="circle"\` is for people. \`shape="square"\` is for organisations and
items, and is meant to serve as the DS-2026 Thumbnail. An image is cropped to
fill the frame, so give a square avatar a square mark and not a wide wordmark.

\`padded\` keeps clear space around the frame, so nothing can sit tight against
it. A padded \`small\` avatar is 40 pixels square, which also makes it a
comfortable target when the avatar is wrapped in a button or a link.

## Nothing moves

The frame is a fixed square, and so is a padded avatar. The fallback and the
image are laid over the frame and take no part in the layout, so an image that
loads, fails or changes repaints the frame and leaves everything around it
where it was. Avatars showing an image, initials or an icon line up with each
other for the same reason.

## Accessibility

Pass \`label\` when the avatar is the only thing that says who or what it stands
for. It is then announced as an image with that name, and the name stays the
same whether the image, the initials or the icon is showing.

Leave \`label\` out when the name is already written next to the avatar. The
avatar is then decorative and hidden from assistive technology, so the name is
not read twice.

An avatar is not interactive. To make one a link or a button, wrap it in that
element and name the element. Where sighted users also need the name and it is
not written beside the avatar, wrap the avatar in a \`Tooltip\`, as the With
Tooltip story does.
`,ve="Jordan Lee",b=["small","medium","large"],ee=["circle","square"],A={small:24,medium:48,large:64},te={small:8,medium:12,large:16},ea={small:16,medium:24,large:32},aa={small:10,medium:18,large:24},he=["profilePic","initials","icon"],ta=[["emphasisLight","Emphasis light"],["emphasisInactive","Emphasis inactive"],["reverse","Reverse"]],I="data-image-state",Ie="rgba(0, 0, 0, 0)",be={UserIcon:Se,BuildingIcon:fe,CarIcon:Ae},re=(e,a=96)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${a}' height='96' viewBox='0 0 ${a} 96'>${e}</svg>`)}`,R=re("<rect width='96' height='96' fill='lightsteelblue'/><circle cx='48' cy='38' r='18' fill='slategray'/><path d='M12 96a36 36 0 0 1 72 0z' fill='slategray'/>"),ke=re("<rect width='96' height='96' fill='lightgray'/><circle cx='48' cy='38' r='18' fill='dimgray'/><path d='M12 96a36 36 0 0 1 72 0z' fill='dimgray'/>"),na=re("<rect width='192' height='96' fill='lightsteelblue'/><path d='M0 96l64-56 40 32 32-24 56 48z' fill='slategray'/>",192),oe=re("<circle cx='48' cy='48' r='26' fill='none' stroke='slategray' stroke-width='12'/>"),ne="data:image/png;base64,AA==",ka={title:"Content/Avatar",component:g,tags:["new"],parameters:{a11y:{test:"error"},docs:{description:{component:Qe}}},args:{initials:"JL",label:ve},argTypes:{type:{control:"select",options:["profilePic","initials","icon"]},size:{control:"inline-radio",options:b},shape:{control:"inline-radio",options:ee},icon:{control:"select",options:Object.keys(be),mapping:be},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},le=e=>{const{x:a,y:n,width:s,height:l}=e.getBoundingClientRect();return{x:a,y:n,width:s,height:l}},k=e=>{const{width:a,height:n}=e.getBoundingClientRect();return{width:a,height:n}},B=e=>e.firstElementChild,ce=e=>{const{x:a,y:n}=e.getBoundingClientRect();return{x:a+e.clientLeft,y:n+e.clientTop,width:e.clientWidth,height:e.clientHeight}},L=e=>({width:e,height:e}),ge=e=>Number.parseFloat(getComputedStyle(B(e)).borderStartStartRadius),me=async e=>{await q(()=>i(e.querySelectorAll(`[${I}="loading"]`)).toHaveLength(0)),await Promise.all(e.getAnimations({subtree:!0}).map(({finished:a})=>a))},F=async e=>{await me(e),await i(e.querySelectorAll(`[${I}="error"]`)).toHaveLength(0),await i(e.querySelectorAll(`[${I}="loaded"]`).length).toBeGreaterThan(0)},ie=e=>e.charAt(0).toUpperCase()+e.slice(1),E=({align:e="center",caption:a,children:n,lang:s})=>t.createElement(se,{align:e,gap:"2",lang:s},n,t.createElement(C,{color:"secondary",size:"p3"},a)),Te=[{name:ve,role:"Fleet manager",initials:"JL",src:R},{name:"Priya Natarajan",role:"Workshop coordinator",initials:"PN"},{name:"Sam Okafor",role:"Driver"},{name:"Maximilian Alexander von Hohenzollern-Sigmaringen",role:"Regional operations and compliance lead, Western Australia",initials:"MH"},{name:"Wei Chen",role:"Driver",initials:"WC",src:ne}],qe=({children:e,dense:a=!1})=>t.createElement(z,{maxWidth:"small"},t.createElement(se,{as:"ul",gap:a?"2":"4"},e)),Le=({avatar:e,name:a,role:n})=>t.createElement(v,{as:"li",noWrap:!0,gap:n?"3":"2",justify:"flexStart"},e,t.createElement(se,{gap:"none"},t.createElement(C,{weight:n?"semiBold":void 0},a),n&&t.createElement(C,{color:"secondary",size:"p2"},n))),Be=e=>getComputedStyle(e.querySelector("img")).backgroundColor,ae={args:{src:R},play:({canvasElement:e})=>F(e)},N={args:{src:R},render:e=>t.createElement(v,{gap:"6"},t.createElement(E,{caption:"Profile picture"},t.createElement(g,{...e,type:"profilePic"})),t.createElement(E,{caption:"Initials"},t.createElement(g,{...e,type:"initials"})),t.createElement(E,{caption:"Icon"},t.createElement(g,{...e,type:"icon"}))),play:({canvasElement:e})=>F(e)},P={args:{src:R},render:e=>t.createElement(v,{gap:"7",justify:"flexEnd"},b.map(a=>t.createElement(E,{key:a,align:"start",caption:ie(`${a} · ${A[a]}px`)},t.createElement(v,{gap:"3",justify:"center"},he.map(n=>t.createElement(g,{key:n,...e,size:a,type:n})))))),play:async({args:e,canvas:a,canvasElement:n,step:s})=>{await F(n);const l=he.length,c=a.getAllByRole("img",{name:e.label}).map((r,o)=>({avatar:r,size:b[Math.floor(o/l)%b.length],type:he[o%l]})),d=r=>c.filter(o=>o.type===r);await i(c.length%(l*b.length)).toBe(0),await s("gives every avatar the frame of its size",async()=>{for(const{avatar:r,size:o}of c)await i(k(r)).toEqual(L(A[o]))}),await s("fills the frame with the image",async()=>{for(const{avatar:r}of d("profilePic"))await i(le(r.querySelector("img"))).toEqual(ce(B(r)))}),await s("steps the initials up with the frame",async()=>{for(const{avatar:r,size:o}of d("initials")){const u=B(r).firstElementChild;await i(Number.parseFloat(getComputedStyle(u).fontSize)).toBe(aa[o])}}),await s("gives the icon the theme size for the frame",async()=>{for(const{avatar:r,size:o}of d("icon"))await i(k(r.querySelector("svg"))).toEqual(L(ea[o]))})}},H={args:{src:R},render:e=>t.createElement(v,{gap:"7",justify:"flexEnd"},ee.map(a=>t.createElement(E,{key:a,align:"start",caption:ie(a)},t.createElement(se,{gap:"3"},["profilePic","initials"].map(n=>t.createElement(v,{key:n,gap:"3",justify:"center"},b.map(s=>t.createElement(g,{key:s,...e,shape:a,size:s,type:n})))))))),play:async({args:e,canvas:a,canvasElement:n,step:s})=>{await F(n);const l=b.length*2,c=a.getAllByRole("img",{name:e.label});await i(c.length%(l*ee.length)).toBe(0);const d=r=>c.filter((o,u)=>ee[Math.floor(u/l)%ee.length]===r);await s("rounds a circle all the way",async()=>{for(const r of d("circle"))await i(ge(r)).toBeGreaterThanOrEqual(k(r).width/2)}),await s("gives a square corners that suit its size",async()=>{const r=d("square");for(const o of r)await i(ge(o)).toBeLessThan(k(o).width/2);for(let o=0;o<r.length;o+=l){const[u,f,w]=b.map((p,h)=>ge(r[o+h]));await i(u).toBeLessThanOrEqual(f),await i(f).toBe(w),await i(u===0).toBe(w===0)}})}},_={render:e=>t.createElement(v,{gap:"7",justify:"flexEnd"},[!0,!1].map(a=>t.createElement(E,{key:String(a),align:"start",caption:a?"Padded":"Not padded"},t.createElement(v,{gap:"3",justify:"center"},b.map(n=>t.createElement(z,{key:n,backgroundColor:"infoBackgroundSubtle",display:"flex"},t.createElement(g,{...e,padded:a,size:n}))))))),play:async({args:e,canvas:a,step:n})=>{const s=b.length,l=a.getAllByRole("img",{name:e.label});await i(l.length%(s*2)).toBe(0),await n("keeps the frame its size and adds the padding",async()=>{for(const[c,d]of l.entries()){const r=b[c%s],o=Math.floor(c/s)%2===0;await i(k(B(d))).toEqual(L(A[r])),await i(k(d)).toEqual(L(A[r]+(o?2*te[r]:0)))}})}},M={render:e=>t.createElement(v,{gap:"5"},t.createElement(E,{caption:"Loaded"},t.createElement(g,{...e,src:R})),t.createElement(E,{caption:"Cropped"},t.createElement(g,{...e,src:na})),t.createElement(E,{caption:"Transparent"},t.createElement(g,{...e,src:oe})),t.createElement(E,{caption:"Failed, initials"},t.createElement(g,{...e,src:ne})),t.createElement(E,{caption:"Failed, icon"},t.createElement(g,{...e,initials:void 0,src:ne}))),play:async({args:e,canvas:a,canvasElement:n,step:s})=>{await me(n);const l=5,c=a.getAllByRole("img",{name:e.label}),d=r=>c.filter((o,u)=>u%l===r);await i(c.length%l).toBe(0),await s("fills the frame with a loaded image and shows no fallback",async()=>{for(const r of[0,1,2].flatMap(o=>d(o))){const o=B(r),u=r.querySelector("img");await i(r).toHaveAttribute(I,"loaded"),await q(()=>i(o.children).toHaveLength(1)),await i(u).toBeVisible(),await i(le(u)).toEqual(ce(o)),await i(getComputedStyle(u).objectFit).toBe("cover"),await i(Be(r)).not.toBe(Ie)}}),await s("shows the initials in place of a failed image",async()=>{for(const r of d(3))await i(r).toHaveAttribute(I,"error"),await i(r.querySelector("img")).toBeNull(),await i(r).toHaveTextContent(e.initials)}),await s("shows the icon in place of a failed image with no initials",async()=>{for(const r of d(4))await i(r).toHaveAttribute(I,"error"),await i(r.querySelector("img")).toBeNull(),await i(r.querySelector("svg")).toBeVisible(),await i(r).toHaveTextContent("")})}},j={args:{icon:Ae,initials:void 0,label:"Toyota Hilux",organisationLabel:"Northside Depot",shape:"square"},render:({organisationLabel:e,...a})=>t.createElement(v,{gap:"7",justify:"flexEnd"},t.createElement(E,{align:"start",caption:"Item"},t.createElement(v,{gap:"3",justify:"center"},b.map(n=>t.createElement(g,{key:n,...a,size:n})))),t.createElement(E,{align:"start",caption:"Organisation"},t.createElement(v,{gap:"3",justify:"center"},b.map(n=>t.createElement(g,{key:n,...a,icon:fe,label:e,size:n})))),t.createElement(E,{align:"start",caption:"With an image"},t.createElement(v,{gap:"3",justify:"center"},b.map(n=>t.createElement(g,{key:n,...a,icon:fe,label:e,size:n,src:oe})))))},G={args:{label:void 0,name:ve,size:"small"},render:({name:e,...a})=>t.createElement(v,{gap:"2",justify:"center"},t.createElement(g,{...a}),t.createElement(C,null,e))},Z={render:({label:e="",...a})=>t.createElement(_e,{isOpen:!0,alignment:He.RIGHT,label:e},t.createElement(z,{as:"span",borderRadius:"pill",className:Ee,display:"inline-flex",tabIndex:0},t.createElement(g,{...a,label:e}))),play:async({args:e,canvas:a,userEvent:n})=>{await n.tab(),await i(a.getAllByRole("img",{name:e.label})[0].parentElement).toHaveFocus()}},$={args:{buttonLabel:"Open the account menu for Jordan Lee",label:void 0,src:R},render:({buttonLabel:e,...a})=>t.createElement(v,{gap:"5",justify:"flexEnd"},[["medium",!1],["small",!0]].map(([n,s])=>t.createElement(E,{key:n,caption:s?`${ie(n)}, padded · ${A[n]+2*te[n]}px target`:`${ie(n)} · ${A[n]}px target`},t.createElement(z,{"aria-label":e,as:"button",borderRadius:"pill",className:Ee,display:"flex",type:"button"},t.createElement(g,{...a,padded:s,size:n}))))),play:async({args:e,canvas:a,canvasElement:n,userEvent:s,step:l})=>{await F(n);const[c,d]=a.getAllByRole("button",{name:e.buttonLabel});await l("takes focus from the keyboard",async()=>{await s.tab(),await i(c).toHaveFocus()}),await l("gives a padded small avatar a 40 pixel target",async()=>{await i(k(d)).toEqual(L(A.small+2*te.small))})}},D={render:e=>t.createElement(v,{gap:"5"},ta.map(([a,n])=>t.createElement(E,{key:a,caption:n},t.createElement(z,{backgroundColor:a,borderRadius:"medium",padding:"4"},t.createElement(v,{noWrap:!0,gap:"3"},t.createElement(g,{...e,src:R}),t.createElement(g,{...e,src:oe}),t.createElement(g,{...e}),t.createElement(g,{...e,type:"icon"})))))),play:({canvasElement:e})=>F(e)},W={args:{label:void 0},render:e=>t.createElement(qe,null,Te.map(({name:a,role:n,initials:s,src:l})=>t.createElement(Le,{key:a,avatar:t.createElement(g,{...e,initials:s,src:l}),name:a,role:n}))),play:({canvasElement:e})=>me(e)},V={args:{label:void 0,size:"small"},render:e=>t.createElement(qe,{dense:!0},Te.map(({name:a,initials:n,src:s})=>t.createElement(Le,{key:a,avatar:t.createElement(g,{...e,initials:n,src:s}),name:a}))),play:({canvasElement:e})=>me(e)},U={args:{initials:void 0,label:void 0},render:e=>t.createElement(v,{gap:"3",justify:"center"},b.map(a=>t.createElement(g,{key:a,...e,size:a,testId:"minimal"}))),play:async({canvas:e})=>{for(const a of e.getAllByTestId("minimal"))await i(a).toHaveAttribute("aria-hidden","true"),await i(a.querySelector("svg")).toBeVisible(),await i(a).toHaveTextContent("")}},J={args:{germanInitials:"ÄÖ",germanLabel:"Geschäftsführerin der Fahrzeugflottenverwaltungsgesellschaft Österreich",japaneseInitials:"山田",japaneseLabel:"株式会社オートグル車両管理サービス 代表取締役社長 山田太郎",widestInitials:"WM",widestLabel:"William Montgomery-Worthington",tooLongInitials:"ÄÖÜẞ",tooLongLabel:"Ärztekammer für Österreich, Überlingen und Straßburg"},render:({germanInitials:e,germanLabel:a,japaneseInitials:n,japaneseLabel:s,widestInitials:l,widestLabel:c,tooLongInitials:d,tooLongLabel:r,...o})=>t.createElement(v,{gap:"7",justify:"flexEnd"},[[e,a,e,"de"],[n,s,n,"ja"],[l,c,`${l}, the widest pair`,void 0],[d,r,`${d}, too long to draw`,"de"]].map(([u,f,w,p])=>t.createElement(E,{key:u,align:"start",caption:w,lang:p},t.createElement(v,{gap:"3",justify:"center"},b.map(h=>t.createElement(g,{key:h,...o,initials:u,label:f,size:h})))))),play:async({args:e,canvas:a,step:n})=>{for(const[s,l]of[[e.germanLabel,e.germanInitials],[e.japaneseLabel,e.japaneseInitials],[e.widestLabel,e.widestInitials]])await n(`draws "${l}" whole`,async()=>{const c=a.getAllByRole("img",{name:s});await i(c.length%b.length).toBe(0);for(const[d,r]of c.entries()){const o=b[d%b.length],u=B(r),f=r.ownerDocument.createRange();f.selectNodeContents(u.firstElementChild);const w=f.getBoundingClientRect(),p=ce(u);await i(u.textContent).toBe(l),await i(k(r)).toEqual(L(A[o])),await i(f.getClientRects()).toHaveLength(1),await i(w.width).toBeLessThan(p.width),await i(Math.abs(w.x+w.width/2-(p.x+p.width/2))).toBeLessThan(.5)}});await n(`shows the icon in place of "${e.tooLongInitials}"`,async()=>{for(const s of a.getAllByRole("img",{name:e.tooLongLabel}))await i(s).toHaveTextContent(""),await i(s.querySelector("svg")).toBeVisible()})}},K={tags:["!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{src:R},play:async({args:e,canvas:a,step:n})=>{const s=a.getAllByRole("img",{name:e.label})[0];await n("is announced as an image with its label",async()=>{await i(s).toHaveAccessibleName(e.label),await i(s).not.toHaveAttribute("aria-hidden")}),await n("shows the image over the whole frame once it has loaded",async()=>{await q(()=>i(s).toHaveAttribute(I,"loaded"));const l=s.querySelector("img");await i(l).toBeVisible(),await i(le(l)).toEqual(ce(B(s))),await i(s).toHaveTextContent("")}),await n("keeps the image empty to assistive technology",async()=>{await i(s.querySelector("img")).toHaveAttribute("alt",""),await i(a.getAllByRole("img")).toHaveLength(1)}),await n("falls back to the initials when the image fails",async()=>{await Q.error(s.querySelector("img")),await q(()=>i(s).toHaveAttribute(I,"error")),await i(s.querySelector("img")).toBeNull(),await i(s).toHaveTextContent(e.initials)}),await n("keeps its name after falling back",async()=>{await i(a.getAllByRole("img",{name:e.label})[0]).toBe(s)})}},ia=({caption:e,initials:a,src:n,otherSrc:s,brokenSrc:l,loadLabel:c,otherLabel:d,breakLabel:r,removeLabel:o,initialsLabel:u,...f})=>{const[w]=T.useState(()=>`${n}#${Date.now()}`),[p,h]=T.useState(),[x,m]=T.useState(!0),y={...f,initials:x?a:void 0,src:p},O=[[c,()=>h(w)],[d,()=>h(s)],[r,()=>h(l)],[o,()=>h(void 0)],[u,()=>m(S=>!S)]];return t.createElement(Pe,{space:"4"},t.createElement(C,{as:"p"},t.createElement(g,{...y})," ",e),t.createElement(z,{alignItems:"baseline",display:"flex",gap:"2"},t.createElement(g,{...y}),t.createElement(g,{...y,padded:!0}),t.createElement(C,null,e)),t.createElement(z,{display:"flex",gap:"2"},t.createElement(g,{...y,padded:!0,size:"small"}),t.createElement(g,{...y,size:"medium"}),t.createElement(g,{...y,size:"large"})),t.createElement(v,{gap:"2"},O.map(([S,de])=>t.createElement(xe,{key:S,withDoubleClicks:!0,size:"small",onClick:de},S))))},Y={tags:["!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{src:ke,otherSrc:oe,brokenSrc:ne,caption:"Jordan Lee joined the fleet",loadLabel:"Load image",otherLabel:"Load another image",breakLabel:"Break image",removeLabel:"Remove image",initialsLabel:"Toggle initials"},render:e=>t.createElement(ia,{...e}),play:async({args:e,canvas:a,userEvent:n,step:s})=>{const l=a.getAllByRole("img",{name:e.label}),c=m=>a.getAllByRole("button",{name:m})[0],d=l[0].ownerDocument.createRange();d.selectNode(l[0].nextSibling);const r=[d,...l.flatMap(m=>[m,B(m),m.parentElement,m.nextElementSibling]).filter(m=>m!==null)],o=()=>r.map(m=>le(m)),u=()=>l.map(m=>m.querySelector("img")),f=()=>u().map(m=>m?.getAttribute("src")),w=()=>l.map(m=>m.getAttribute(I)),p=m=>l.map(()=>m),h=o();await s("starts on its fallback, with no image",async()=>{await i(w()).toEqual(p(null)),await i(l[0]).toHaveTextContent(e.initials)}),await s("is not stretched by the row it sits in",async()=>{const[m,y,O]=l.slice(-b.length);await i(k(m)).toEqual(L(A.small+2*te.small)),await i(k(y)).toEqual(L(A.medium)),await i(k(O)).toEqual(L(A.large))}),await s("holds every box while the image loads",async()=>{await Q.click(c(e.loadLabel));const m=w(),y=o(),O=l.map(S=>Be(S));await i(m).toEqual(p("loading")),await i(y).toEqual(h),await i(O).toEqual(p(Ie)),await i(l[0]).toHaveTextContent(e.initials);for(const S of f())await i(S).toContain(e.src)});const x=u();await s("holds every box once the image has loaded",async()=>{await q(()=>i(w()).toEqual(p("loaded"))),await i(o()).toEqual(h)}),await s("holds every box when another image takes its place",async()=>{await Q.click(c(e.otherLabel));const m=o();await i(m).toEqual(h),await i(f()).toEqual(p(e.otherSrc)),await q(()=>i(w()).toEqual(p("loaded"))),await i(o()).toEqual(h)}),await s("holds every box when the image fails",async()=>{await Q.click(c(e.breakLabel));const m=o();await i(m).toEqual(h),await q(()=>i(w()).toEqual(p("error"))),await i(o()).toEqual(h)}),await s("holds every box when the fallback changes to the icon and back",async()=>{await n.click(c(e.initialsLabel)),await i(l[0]).toHaveTextContent(""),await i(o()).toEqual(h),await n.click(c(e.initialsLabel)),await i(l[0]).toHaveTextContent(e.initials),await i(o()).toEqual(h)}),await s("shows an image the browser already holds without its fallback first",async()=>{await n.click(c(e.removeLabel)),await i(w()).toEqual(p(null));for(const y of x)await i(y?.complete).toBe(!0);await Q.click(c(e.loadLabel));const m=w();await i(m).toEqual(p("loaded")),await i(o()).toEqual(h)}),await s("holds every box when the image is taken away",async()=>{await n.click(c(e.removeLabel)),await i(w()).toEqual(p(null)),await i(o()).toEqual(h)})}},ue=e=>e.getAnimations().filter(a=>a instanceof CSSTransition&&a.transitionProperty==="opacity"),X={name:"Interaction Test: image fade",tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{late:"Late image"},render:function({late:a}){const[n,s]=T.useState(0),[l]=T.useState(()=>ke.replace(encodeURIComponent("</svg>"),encodeURIComponent(`<desc>${Math.random()}</desc></svg>`)));return t.createElement(v,{gap:"4"},n>0?t.createElement(g,{label:a,src:l,type:"profilePic"}):null,n>1?t.createElement(g,{label:"Cached image",src:l,type:"profilePic"}):null,t.createElement(xe,{size:"small",withDoubleClicks:!0,onClick:()=>s(n+1)},"Show image"))},play:async({args:e,canvas:a,canvasElement:n,step:s,userEvent:l})=>{const c=globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches,d=a.getAllByRole("button",{name:"Show image"})[0],r=p=>p.effect?.target,o=[],u={sampled:0,empty:0},f=(p,h)=>{h.playState==="running"&&(u.sampled+=1,p.parentElement?.querySelector("svg")==null&&(u.empty+=1),requestAnimationFrame(()=>f(p,h)))},w=p=>{if(p.propertyName!=="opacity")return;const h=p.target,x=ue(h).filter(m=>!o.includes(m));if(h instanceof HTMLImageElement)for(const m of x)f(h,m);o.push(...x)};n.addEventListener("transitionrun",w),await s("a late image fades in over the fallback",async()=>{await l.click(d);const[p]=await a.findAllByRole("img",{name:e.late}),h=B(p),x=h.getBoundingClientRect().toJSON();await q(()=>i(p).toHaveAttribute(I,"loaded"));const m=p.querySelector("img");await Promise.all(ue(m).map(({finished:y})=>y)),await i(u.sampled>0).toBe(!c),await i(u.empty).toBe(0),await q(()=>i(h.querySelector("svg")).toBeNull()),await i(o.filter(y=>r(y)===m)).toHaveLength(c?0:1);for(const y of o)await i(y.effect.getKeyframes()[0].opacity).toBe("0");await i(getComputedStyle(m).opacity).toBe("1"),await i(h.getBoundingClientRect().toJSON()).toEqual(x)}),await s("an image the browser holds is simply there",async()=>{o.length=0,await l.click(d);const[p]=await a.findAllByRole("img",{name:"Cached image"});await i(p).toHaveAttribute(I,"loaded");const h=p.querySelector("img");await i(ue(h)).toHaveLength(0),await i(o.filter(x=>r(x)===h)).toHaveLength(0),await i(getComputedStyle(h).opacity).toBe("1"),n.removeEventListener("transitionrun",w)})}};ae.parameters={...ae.parameters,docs:{...ae.parameters?.docs,source:{originalSource:`{
  args: {
    src: PORTRAIT
  },
  play: ({
    canvasElement
  }) => imagesLoaded(canvasElement)
}`,...ae.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    src: PORTRAIT
  },
  render: args => <FlexInline gap="6">
            <Specimen caption="Profile picture">
                <Avatar {...args} type="profilePic" />
            </Specimen>
            <Specimen caption="Initials">
                <Avatar {...args} type="initials" />
            </Specimen>
            <Specimen caption="Icon">
                <Avatar {...args} type="icon" />
            </Specimen>
        </FlexInline>,
  play: ({
    canvasElement
  }) => imagesLoaded(canvasElement)
}`,...N.parameters?.docs?.source},description:{story:"The three things an avatar can show: a profile image, initials and an icon.",...N.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    src: PORTRAIT
  },
  render: args => <FlexInline gap="7" justify="flexEnd">
            {SIZES.map(size => <Specimen key={size} align="start" caption={sentence(\`\${size} · \${FRAME_SIZE[size]}px\`)}>
                    <FlexInline gap="3" justify="center">
                        {TYPES.map(type => <Avatar key={type} {...args} size={size} type={type} />)}
                    </FlexInline>
                </Specimen>)}
        </FlexInline>,
  play: async ({
    args,
    canvas,
    canvasElement,
    step
  }) => {
    await imagesLoaded(canvasElement);

    // A group for each size, each holding an image, initials and an icon.
    const perGroup = TYPES.length;
    const avatars = canvas.getAllByRole('img', {
      name: args.label
    }).map((avatar, index) => ({
      avatar,
      size: SIZES[Math.floor(index / perGroup) % SIZES.length],
      type: TYPES[index % perGroup]
    }));
    const ofType = (type: AvatarType) => avatars.filter(entry => entry.type === type);
    await expect(avatars.length % (perGroup * SIZES.length)).toBe(0);
    await step('gives every avatar the frame of its size', async () => {
      for (const {
        avatar,
        size
      } of avatars) {
        await expect(sizeOf(avatar)).toEqual(square(FRAME_SIZE[size]));
      }
    });
    await step('fills the frame with the image', async () => {
      for (const {
        avatar
      } of ofType('profilePic')) {
        await expect(boxOf(avatar.querySelector('img')!)).toEqual(innerBoxOf(frameOf(avatar)));
      }
    });
    await step('steps the initials up with the frame', async () => {
      for (const {
        avatar,
        size
      } of ofType('initials')) {
        const initials = frameOf(avatar).firstElementChild!;
        await expect(Number.parseFloat(getComputedStyle(initials).fontSize)).toBe(INITIALS_SIZE[size]);
      }
    });
    await step('gives the icon the theme size for the frame', async () => {
      for (const {
        avatar,
        size
      } of ofType('icon')) {
        await expect(sizeOf(avatar.querySelector('svg')!)).toEqual(square(ICON_SIZE[size]));
      }
    });
  }
}`,...P.parameters?.docs?.source},description:{story:"`small`, `medium` and `large`, each showing an image, initials and an\nicon. The initials and the icon step up with the frame.",...P.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    src: PORTRAIT
  },
  render: args => <FlexInline gap="7" justify="flexEnd">
            {SHAPES.map(shape => <Specimen key={shape} align="start" caption={sentence(shape)}>
                    <FlexStack gap="3">
                        {(['profilePic', 'initials'] as const).map(type => <FlexInline key={type} gap="3" justify="center">
                                {SIZES.map(size => <Avatar key={size} {...args} shape={shape} size={size} type={type} />)}
                            </FlexInline>)}
                    </FlexStack>
                </Specimen>)}
        </FlexInline>,
  play: async ({
    args,
    canvas,
    canvasElement,
    step
  }) => {
    await imagesLoaded(canvasElement);

    // A group for each shape: every size as an image, then as initials.
    const perGroup = SIZES.length * 2;
    const avatars = canvas.getAllByRole('img', {
      name: args.label
    });
    await expect(avatars.length % (perGroup * SHAPES.length)).toBe(0);
    const ofShape = (shape: (typeof SHAPES)[number]) => avatars.filter((_avatar, index) => SHAPES[Math.floor(index / perGroup) % SHAPES.length] === shape);
    await step('rounds a circle all the way', async () => {
      for (const avatar of ofShape('circle')) {
        await expect(corner(avatar)).toBeGreaterThanOrEqual(sizeOf(avatar).width / 2);
      }
    });
    await step('gives a square corners that suit its size', async () => {
      const squares = ofShape('square');
      for (const avatar of squares) {
        await expect(corner(avatar)).toBeLessThan(sizeOf(avatar).width / 2);
      }

      // Chromatic draws the story once for each theme, and a
      // theme may square every corner off. Within a theme the
      // sizes agree: all rounded, or none.
      for (let first = 0; first < squares.length; first += perGroup) {
        const [small, medium, large] = SIZES.map((_size, index) => corner(squares[first + index]));
        await expect(small).toBeLessThanOrEqual(medium);
        await expect(medium).toBe(large);
        await expect(small === 0).toBe(large === 0);
      }
    });
  }
}`,...H.parameters?.docs?.source},description:{story:"A circle for people and a square for organisations and items. A `small`\nsquare takes a tighter corner than the two larger sizes.",...H.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <FlexInline gap="7" justify="flexEnd">
            {[true, false].map(padded => <Specimen key={String(padded)} align="start" caption={padded ? 'Padded' : 'Not padded'}>
                    <FlexInline gap="3" justify="center">
                        {SIZES.map(size => <Box key={size} backgroundColor="infoBackgroundSubtle" display="flex">
                                <Avatar {...args} padded={padded} size={size} />
                            </Box>)}
                    </FlexInline>
                </Specimen>)}
        </FlexInline>,
  play: async ({
    args,
    canvas,
    step
  }) => {
    // A group of padded avatars, then a group without padding.
    const perGroup = SIZES.length;
    const avatars = canvas.getAllByRole('img', {
      name: args.label
    });
    await expect(avatars.length % (perGroup * 2)).toBe(0);
    await step('keeps the frame its size and adds the padding', async () => {
      for (const [index, avatar] of avatars.entries()) {
        const size = SIZES[index % perGroup];
        const padded = Math.floor(index / perGroup) % 2 === 0;
        await expect(sizeOf(frameOf(avatar))).toEqual(square(FRAME_SIZE[size]));
        await expect(sizeOf(avatar)).toEqual(square(FRAME_SIZE[size] + (padded ? 2 * PADDING[size] : 0)));
      }
    });
  }
}`,..._.parameters?.docs?.source},description:{story:"`padded` keeps clear space around the frame. The tint here shows the room each\navatar takes up, with and without it.",..._.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => <FlexInline gap="5">
            <Specimen caption="Loaded">
                <Avatar {...args} src={PORTRAIT} />
            </Specimen>
            <Specimen caption="Cropped">
                <Avatar {...args} src={LANDSCAPE} />
            </Specimen>
            <Specimen caption="Transparent">
                <Avatar {...args} src={LOGO} />
            </Specimen>
            <Specimen caption="Failed, initials">
                <Avatar {...args} src={BROKEN} />
            </Specimen>
            <Specimen caption="Failed, icon">
                <Avatar {...args} initials={undefined} src={BROKEN} />
            </Specimen>
        </FlexInline>,
  play: async ({
    args,
    canvas,
    canvasElement,
    step
  }) => {
    await imagesSettled(canvasElement);
    const perRow = 5;
    const avatars = canvas.getAllByRole('img', {
      name: args.label
    });
    const inColumn = (column: number) => avatars.filter((_avatar, index) => index % perRow === column);
    await expect(avatars.length % perRow).toBe(0);
    await step('fills the frame with a loaded image and shows no fallback', async () => {
      for (const avatar of [0, 1, 2].flatMap(column => inColumn(column))) {
        const frame = frameOf(avatar);
        const image = avatar.querySelector('img')!;
        await expect(avatar).toHaveAttribute(IMAGE_STATE, 'loaded');
        await waitFor(() => expect(frame.children).toHaveLength(1));
        await expect(image).toBeVisible();
        await expect(boxOf(image)).toEqual(innerBoxOf(frame));
        await expect(getComputedStyle(image).objectFit).toBe('cover');
        await expect(backdropOf(avatar)).not.toBe(TRANSPARENT);
      }
    });
    await step('shows the initials in place of a failed image', async () => {
      for (const avatar of inColumn(3)) {
        await expect(avatar).toHaveAttribute(IMAGE_STATE, 'error');
        await expect(avatar.querySelector('img')).toBeNull();
        await expect(avatar).toHaveTextContent(args.initials!);
      }
    });
    await step('shows the icon in place of a failed image with no initials', async () => {
      for (const avatar of inColumn(4)) {
        await expect(avatar).toHaveAttribute(IMAGE_STATE, 'error');
        await expect(avatar.querySelector('img')).toBeNull();
        await expect(avatar.querySelector('svg')).toBeVisible();
        await expect(avatar).toHaveTextContent('');
      }
    });
  }
}`,...M.parameters?.docs?.source},description:{story:`What each image state leaves showing: an image that loaded, a wide image
(cropped to fill the frame), a logo with transparent areas (it sits on the
page colour, and no fallback shows through), a failed image that fell back
to initials, and a failed image with no initials that fell back to the icon.

An image that is still loading shows the same fallback as one that failed.
No story holds the loading state itself, because an image that loads without
the network does not stay loading. The Zero Layout Shift story catches it
and measures it.`,...M.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    icon: CarIcon,
    initials: undefined,
    label: 'Toyota Hilux',
    organisationLabel: 'Northside Depot',
    shape: 'square'
  },
  render: ({
    organisationLabel,
    ...args
  }) => <FlexInline gap="7" justify="flexEnd">
            <Specimen align="start" caption="Item">
                <FlexInline gap="3" justify="center">
                    {SIZES.map(size => <Avatar key={size} {...args} size={size} />)}
                </FlexInline>
            </Specimen>
            <Specimen align="start" caption="Organisation">
                <FlexInline gap="3" justify="center">
                    {SIZES.map(size => <Avatar key={size} {...args} icon={BuildingIcon} label={organisationLabel} size={size} />)}
                </FlexInline>
            </Specimen>
            <Specimen align="start" caption="With an image">
                <FlexInline gap="3" justify="center">
                    {SIZES.map(size => <Avatar key={size} {...args} icon={BuildingIcon} label={organisationLabel} size={size} src={LOGO} />)}
                </FlexInline>
            </Specimen>
        </FlexInline>
}`,...j.parameters?.docs?.source},description:{story:`A square avatar serves as the DS-2026 Thumbnail: an item or an organisation.
Each is shown by an icon that says what it is, and by its image once it has
one. The icon is also what shows while the image loads.`,...j.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    label: undefined,
    name: NAME,
    size: 'small'
  },
  render: ({
    name,
    ...args
  }) => <FlexInline gap="2" justify="center">
            <Avatar {...args} />
            <Text>{name}</Text>
        </FlexInline>
}`,...G.parameters?.docs?.source},description:{story:"When the name is written next to the avatar, leave `label` out. The avatar is\nthen hidden from assistive technology and the name is read once.",...G.parameters?.docs?.description}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: ({
    label = '',
    ...args
  }) => <Tooltip isOpen alignment={EAlignment.RIGHT} label={label}>
            <Box as="span" borderRadius="pill" className={focusOutlineStyle} display="inline-flex" tabIndex={0}>
                <Avatar {...args} label={label} />
            </Box>
        </Tooltip>,
  play: async ({
    args,
    canvas,
    userEvent
  }) => {
    await userEvent.tab();
    await expect(canvas.getAllByRole('img', {
      name: args.label
    })[0].parentElement).toHaveFocus();
  }
}`,...Z.parameters?.docs?.source},description:{story:"When the avatar is the only thing that says who it stands for, a `Tooltip`\naround it shows sighted users the name that `label` gives to assistive\ntechnology. The element around the avatar takes focus, so the tooltip is\nreachable by keyboard, and it hugs the avatar, so the tooltip and the focus\nring line up with it.",...Z.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    buttonLabel: 'Open the account menu for Jordan Lee',
    label: undefined,
    src: PORTRAIT
  },
  render: ({
    buttonLabel,
    ...args
  }) => <FlexInline gap="5" justify="flexEnd">
            {([['medium', false], ['small', true]] as const).map(([size, padded]) => <Specimen key={size} caption={padded ? \`\${sentence(size)}, padded · \${FRAME_SIZE[size] + 2 * PADDING[size]}px target\` : \`\${sentence(size)} · \${FRAME_SIZE[size]}px target\`}>
                    <Box aria-label={buttonLabel} as="button" borderRadius="pill" className={focusOutlineStyle} display="flex" type="button">
                        <Avatar {...args} padded={padded} size={size} />
                    </Box>
                </Specimen>)}
        </FlexInline>,
  play: async ({
    args,
    canvas,
    canvasElement,
    userEvent,
    step
  }) => {
    await imagesLoaded(canvasElement);
    const [medium, small] = canvas.getAllByRole('button', {
      name: args.buttonLabel
    });
    await step('takes focus from the keyboard', async () => {
      await userEvent.tab();
      await expect(medium).toHaveFocus();
    });
    await step('gives a padded small avatar a 40 pixel target', async () => {
      await expect(sizeOf(small)).toEqual(square(FRAME_SIZE.small + 2 * PADDING.small));
    });
  }
}`,...$.parameters?.docs?.source},description:{story:"An avatar is not interactive. To make one a button or a link, wrap it in\nthat element, name the element and leave the avatar's own `label` out. The\nfocus ring follows the shape of the avatar, and a padded `small` avatar is\na 40 pixel target. Hover and pressed feedback belong to the control that\ndoes the wrapping, not to the avatar.",...$.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <FlexInline gap="5">
            {SURFACES.map(([backgroundColor, caption]) => <Specimen key={backgroundColor} caption={caption}>
                    <Box backgroundColor={backgroundColor} borderRadius="medium" padding="4">
                        <FlexInline noWrap gap="3">
                            <Avatar {...args} src={PORTRAIT} />
                            <Avatar {...args} src={LOGO} />
                            <Avatar {...args} />
                            <Avatar {...args} type="icon" />
                        </FlexInline>
                    </Box>
                </Specimen>)}
        </FlexInline>,
  play: ({
    canvasElement
  }) => imagesLoaded(canvasElement)
}`,...D.parameters?.docs?.source},description:{story:`The avatar on the surfaces a page is built from. Where the surface matches
its fill the avatar reads as an outline, held by its border. An image with
transparent areas keeps its own light backdrop on a dark surface.`,...D.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    label: undefined
  },
  render: args => <PeopleList>
            {PEOPLE.map(({
      name,
      role,
      initials,
      src
    }) => <PersonRow key={name} avatar={<Avatar {...args} initials={initials} src={src} />} name={name} role={role} />)}
        </PeopleList>,
  play: ({
    canvasElement
  }) => imagesSettled(canvasElement)
}`,...W.parameters?.docs?.source},description:{story:`An avatar leading each row of a list, with the name and a second line beside
it. The names are written out, so the avatars carry no label. The rows mix
an image, initials and the icon, and a long name wraps beside its avatar
without moving it.`,...W.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    label: undefined,
    size: 'small'
  },
  render: args => <PeopleList dense>
            {PEOPLE.map(({
      name,
      initials,
      src
    }) => <PersonRow key={name} avatar={<Avatar {...args} initials={initials} src={src} />} name={name} />)}
        </PeopleList>,
  play: ({
    canvasElement
  }) => imagesSettled(canvasElement)
}`,...V.parameters?.docs?.source},description:{story:"The densest use: `small` avatars on single-line rows, as in a table cell or\na list of assignees.",...V.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    initials: undefined,
    label: undefined
  },
  render: args => <FlexInline gap="3" justify="center">
            {SIZES.map(size => <Avatar key={size} {...args} size={size} testId="minimal" />)}
        </FlexInline>,
  play: async ({
    canvas
  }) => {
    for (const avatar of canvas.getAllByTestId('minimal')) {
      await expect(avatar).toHaveAttribute('aria-hidden', 'true');
      await expect(avatar.querySelector('svg')).toBeVisible();
      await expect(avatar).toHaveTextContent('');
    }
  }
}`,...U.parameters?.docs?.source},description:{story:`An avatar given nothing at all shows the person icon and is hidden from
assistive technology.`,...U.parameters?.docs?.description}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    germanInitials: 'ÄÖ',
    germanLabel: 'Geschäftsführerin der Fahrzeugflottenverwaltungsgesellschaft Österreich',
    japaneseInitials: '山田',
    japaneseLabel: '株式会社オートグル車両管理サービス 代表取締役社長 山田太郎',
    widestInitials: 'WM',
    widestLabel: 'William Montgomery-Worthington',
    tooLongInitials: 'ÄÖÜẞ',
    tooLongLabel: 'Ärztekammer für Österreich, Überlingen und Straßburg'
  },
  render: ({
    germanInitials,
    germanLabel,
    japaneseInitials,
    japaneseLabel,
    widestInitials,
    widestLabel,
    tooLongInitials,
    tooLongLabel,
    ...args
  }) => <FlexInline gap="7" justify="flexEnd">
            {([[germanInitials, germanLabel, germanInitials, 'de'], [japaneseInitials, japaneseLabel, japaneseInitials, 'ja'], [widestInitials, widestLabel, \`\${widestInitials}, the widest pair\`, undefined], [tooLongInitials, tooLongLabel, \`\${tooLongInitials}, too long to draw\`, 'de']] as const).map(([initials, label, caption, lang]) => <Specimen key={initials} align="start" caption={caption} lang={lang}>
                    <FlexInline gap="3" justify="center">
                        {SIZES.map(size => <Avatar key={size} {...args} initials={initials} label={label} size={size} />)}
                    </FlexInline>
                </Specimen>)}
        </FlexInline>,
  play: async ({
    args,
    canvas,
    step
  }) => {
    for (const [label, initials] of [[args.germanLabel, args.germanInitials], [args.japaneseLabel, args.japaneseInitials], [args.widestLabel, args.widestInitials]]) {
      await step(\`draws "\${initials}" whole\`, async () => {
        // Chromatic draws the story once for each theme, so the
        // sizes repeat in order.
        const avatars = canvas.getAllByRole('img', {
          name: label
        });
        await expect(avatars.length % SIZES.length).toBe(0);
        for (const [index, avatar] of avatars.entries()) {
          const size = SIZES[index % SIZES.length];
          const frame = frameOf(avatar);
          const text = avatar.ownerDocument.createRange();
          text.selectNodeContents(frame.firstElementChild!);
          const drawn = text.getBoundingClientRect();
          const inner = innerBoxOf(frame);
          await expect(frame.textContent).toBe(initials);
          await expect(sizeOf(avatar)).toEqual(square(FRAME_SIZE[size]));
          // One box means the initials are on one line.
          await expect(text.getClientRects()).toHaveLength(1);
          // Narrower than the frame, so every letter is whole,
          // and centred in it.
          await expect(drawn.width).toBeLessThan(inner.width);
          await expect(Math.abs(drawn.x + drawn.width / 2 - (inner.x + inner.width / 2))).toBeLessThan(0.5);
        }
      });
    }
    await step(\`shows the icon in place of "\${args.tooLongInitials}"\`, async () => {
      for (const avatar of canvas.getAllByRole('img', {
        name: args.tooLongLabel
      })) {
        await expect(avatar).toHaveTextContent('');
        await expect(avatar.querySelector('svg')).toBeVisible();
      }
    });
  }
}`,...J.parameters?.docs?.source},description:{story:`The widest pairs of characters fit every frame whole. Initials with more
than two characters do not, so the avatar shows the icon in their place and
never part of them. A long accessible name is carried whole, since it is
never drawn.`,...J.parameters?.docs?.description}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', 'skip-themes'],
  // drives behaviour only, and ends on a fallback the Image States story shows
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    src: PORTRAIT
  },
  play: async ({
    args,
    canvas,
    step
  }) => {
    const avatar = canvas.getAllByRole('img', {
      name: args.label
    })[0];
    await step('is announced as an image with its label', async () => {
      await expect(avatar).toHaveAccessibleName(args.label);
      await expect(avatar).not.toHaveAttribute('aria-hidden');
    });
    await step('shows the image over the whole frame once it has loaded', async () => {
      await waitFor(() => expect(avatar).toHaveAttribute(IMAGE_STATE, 'loaded'));
      const image = avatar.querySelector('img')!;
      await expect(image).toBeVisible();
      await expect(boxOf(image)).toEqual(innerBoxOf(frameOf(avatar)));
      await expect(avatar).toHaveTextContent('');
    });
    await step('keeps the image empty to assistive technology', async () => {
      await expect(avatar.querySelector('img')).toHaveAttribute('alt', '');
      await expect(canvas.getAllByRole('img')).toHaveLength(1);
    });
    await step('falls back to the initials when the image fails', async () => {
      await fireEvent.error(avatar.querySelector('img')!);

      // A failure is not urgent, so React answers it a moment
      // later.
      await waitFor(() => expect(avatar).toHaveAttribute(IMAGE_STATE, 'error'));
      await expect(avatar.querySelector('img')).toBeNull();
      await expect(avatar).toHaveTextContent(args.initials!);
    });
    await step('keeps its name after falling back', async () => {
      await expect(canvas.getAllByRole('img', {
        name: args.label
      })[0]).toBe(avatar);
    });
  }
}`,...K.parameters?.docs?.source},description:{story:`Runs through what an avatar promises. Open the Interactions panel to watch
the steps.`,...K.parameters?.docs?.description}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  tags: ['!autodocs', 'skip-themes'],
  // a measurement: the states it passes through have their own snapshot stories
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    src: UNSEEN_PORTRAIT,
    otherSrc: LOGO,
    brokenSrc: BROKEN,
    caption: 'Jordan Lee joined the fleet',
    loadLabel: 'Load image',
    otherLabel: 'Load another image',
    breakLabel: 'Break image',
    removeLabel: 'Remove image',
    initialsLabel: 'Toggle initials'
  },
  render: args => <ImageSwitcher {...args} />,
  play: async ({
    args,
    canvas,
    userEvent,
    step
  }) => {
    const avatars = canvas.getAllByRole('img', {
      name: args.label
    });
    const button = (name: string) => canvas.getAllByRole('button', {
      name
    })[0];

    // The text set after the first avatar, on the same line.
    const caption = avatars[0].ownerDocument.createRange();
    caption.selectNode(avatars[0].nextSibling!);
    const measured = [caption, ...avatars.flatMap(avatar => [avatar, frameOf(avatar), avatar.parentElement, avatar.nextElementSibling]).filter(element => element !== null)];
    const boxes = () => measured.map(element => boxOf(element));
    const images = () => avatars.map(avatar => avatar.querySelector('img'));
    const sources = () => images().map(image => image?.getAttribute('src'));
    const states = () => avatars.map(avatar => avatar.getAttribute(IMAGE_STATE));
    const every = <Value,>(value: Value) => avatars.map(() => value);
    const atRest = boxes();
    await step('starts on its fallback, with no image', async () => {
      await expect(states()).toEqual(every(null));
      await expect(avatars[0]).toHaveTextContent(args.initials!);
    });
    await step('is not stretched by the row it sits in', async () => {
      const [small, medium, large] = avatars.slice(-SIZES.length);
      await expect(sizeOf(small)).toEqual(square(FRAME_SIZE.small + 2 * PADDING.small));
      await expect(sizeOf(medium)).toEqual(square(FRAME_SIZE.medium));
      await expect(sizeOf(large)).toEqual(square(FRAME_SIZE.large));
    });
    await step('holds every box while the image loads', async () => {
      // A load event cannot arrive before this function next waits
      // on a timer, so reading at once catches the image loading.
      await fireEvent.click(button(args.loadLabel));
      const statesAtOnce = states();
      const boxesAtOnce = boxes();
      const backdropsAtOnce = avatars.map(avatar => backdropOf(avatar));
      await expect(statesAtOnce).toEqual(every('loading'));
      await expect(boxesAtOnce).toEqual(atRest);
      // No backdrop yet, so the fallback shows beneath the image.
      await expect(backdropsAtOnce).toEqual(every(TRANSPARENT));
      await expect(avatars[0]).toHaveTextContent(args.initials!);
      for (const source of sources()) {
        await expect(source).toContain(args.src);
      }
    });

    // Held for the rest of the story, so the browser keeps the image.
    const firstImages = images();
    await step('holds every box once the image has loaded', async () => {
      await waitFor(() => expect(states()).toEqual(every('loaded')));
      await expect(boxes()).toEqual(atRest);
    });
    await step('holds every box when another image takes its place', async () => {
      await fireEvent.click(button(args.otherLabel));
      const boxesAtOnce = boxes();
      await expect(boxesAtOnce).toEqual(atRest);
      await expect(sources()).toEqual(every(args.otherSrc));
      await waitFor(() => expect(states()).toEqual(every('loaded')));
      await expect(boxes()).toEqual(atRest);
    });
    await step('holds every box when the image fails', async () => {
      await fireEvent.click(button(args.breakLabel));
      const boxesAtOnce = boxes();
      await expect(boxesAtOnce).toEqual(atRest);
      await waitFor(() => expect(states()).toEqual(every('error')));
      await expect(boxes()).toEqual(atRest);
    });
    await step('holds every box when the fallback changes to the icon and back', async () => {
      await userEvent.click(button(args.initialsLabel));
      await expect(avatars[0]).toHaveTextContent('');
      await expect(boxes()).toEqual(atRest);
      await userEvent.click(button(args.initialsLabel));
      await expect(avatars[0]).toHaveTextContent(args.initials!);
      await expect(boxes()).toEqual(atRest);
    });
    await step('shows an image the browser already holds without its fallback first', async () => {
      await userEvent.click(button(args.removeLabel));
      await expect(states()).toEqual(every(null));
      for (const image of firstImages) {
        await expect(image?.complete).toBe(true);
      }

      // The first image again. The browser holds it, so it is
      // complete as soon as it is mounted.
      await fireEvent.click(button(args.loadLabel));
      const statesAtOnce = states();
      await expect(statesAtOnce).toEqual(every('loaded'));
      await expect(boxes()).toEqual(atRest);
    });
    await step('holds every box when the image is taken away', async () => {
      await userEvent.click(button(args.removeLabel));
      await expect(states()).toEqual(every(null));
      await expect(boxes()).toEqual(atRest);
    });
  }
}`,...Y.parameters?.docs?.source},description:{story:`Guards the promise that an avatar changes paint and nothing else. Avatars sit
where a change to their box or their baseline would show as movement: in a
line of text, in a row aligned by baseline, and in a row that stretches its
items. The play function takes them through every image state
and both fallbacks, and checks that each avatar, what holds it and what sits
beside it stay exactly where they were.`,...Y.parameters?.docs?.description}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Interaction Test: image fade',
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    late: 'Late image'
  },
  render: function Render({
    late
  }) {
    const [shown, setShown] = useState(0);
    // An image no other render has drawn, so the browser has not got it.
    const [src] = useState(() => UNSEEN_PORTRAIT.replace(encodeURIComponent('</svg>'), encodeURIComponent(\`<desc>\${Math.random()}</desc></svg>\`)));
    return <FlexInline gap="4">
                {shown > 0 ? <Avatar label={late} src={src} type="profilePic" /> : null}
                {shown > 1 ? <Avatar label="Cached image" src={src} type="profilePic" /> : null}
                {/* Last, so nothing it does can move the avatars. */}
                <Button size="small" withDoubleClicks onClick={() => setShown(shown + 1)}>
                    Show image
                </Button>
            </FlexInline>;
  },
  play: async ({
    args,
    canvas,
    canvasElement,
    step,
    userEvent
  }) => {
    const reduced = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const show = canvas.getAllByRole('button', {
      name: 'Show image'
    })[0];
    const targetOf = (fade: Animation) => (fade.effect as KeyframeEffect | null)?.target;
    // Listening before the avatar mounts catches a fade however soon the
    // image arrives.
    const fades: Animation[] = [];
    // Every frame of an image's fade, from the one it begins on, and
    // those on which the fallback was not under the image.
    const frames = {
      sampled: 0,
      empty: 0
    };
    const sampleUnder = (image: HTMLImageElement, fade: Animation) => {
      if (fade.playState !== 'running') return;
      frames.sampled += 1;
      if (image.parentElement?.querySelector('svg') == null) frames.empty += 1;
      requestAnimationFrame(() => sampleUnder(image, fade));
    };
    const onRun = (event: TransitionEvent) => {
      if (event.propertyName !== 'opacity') return;
      const target = event.target as Element;
      const started = fadesOn(target).filter(fade => !fades.includes(fade));
      if (target instanceof HTMLImageElement) for (const fade of started) sampleUnder(target, fade);
      fades.push(...started);
    };
    canvasElement.addEventListener('transitionrun', onRun);
    await step('a late image fades in over the fallback', async () => {
      await userEvent.click(show);
      const [late] = await canvas.findAllByRole('img', {
        name: args.late
      });
      const frame = frameOf(late);
      const before = frame.getBoundingClientRect().toJSON();
      await waitFor(() => expect(late).toHaveAttribute(IMAGE_STATE, 'loaded'));
      const image = late.querySelector('img')!;
      // The fallback stays under the image for every frame of its
      // fade, so the frame is never empty, and goes once the image
      // covers it.
      await Promise.all(fadesOn(image).map(({
        finished
      }) => finished));
      await expect(frames.sampled > 0).toBe(!reduced);
      await expect(frames.empty).toBe(0);
      await waitFor(() => expect(frame.querySelector('svg')).toBeNull());
      await expect(fades.filter(fade => targetOf(fade) === image)).toHaveLength(reduced ? 0 : 1);
      // It starts clear, so it never covers part of the fallback.
      for (const fade of fades) await expect((fade.effect as KeyframeEffect).getKeyframes()[0].opacity).toBe('0');
      await expect(getComputedStyle(image).opacity).toBe('1');
      await expect(frame.getBoundingClientRect().toJSON()).toEqual(before);
    });
    await step('an image the browser holds is simply there', async () => {
      fades.length = 0;
      await userEvent.click(show);
      const [cached] = await canvas.findAllByRole('img', {
        name: 'Cached image'
      });
      await expect(cached).toHaveAttribute(IMAGE_STATE, 'loaded');
      const image = cached.querySelector('img')!;
      await expect(fadesOn(image)).toHaveLength(0);
      await expect(fades.filter(fade => targetOf(fade) === image)).toHaveLength(0);
      await expect(getComputedStyle(image).opacity).toBe('1');
      canvasElement.removeEventListener('transitionrun', onRun);
    });
  }
}`,...X.parameters?.docs?.source},description:{story:`An image that arrives after the avatar is drawn fades in over the fallback;
one the browser already holds is simply there. The frame does not move.
Under reduced motion neither fades.`,...X.parameters?.docs?.description}}};const Ta=["Standard","Types","Sizes","Shapes","Padded","ImageStates","Thumbnail","Decorative","WithTooltip","AsAButton","OnSurfaces","InAList","DenseList","MinimalContent","LongContent","InteractionTest","ZeroLayoutShift","ImageFadeInteractionTest"];export{$ as AsAButton,G as Decorative,V as DenseList,X as ImageFadeInteractionTest,M as ImageStates,W as InAList,K as InteractionTest,J as LongContent,U as MinimalContent,D as OnSurfaces,_ as Padded,H as Shapes,P as Sizes,ae as Standard,j as Thumbnail,N as Types,Z as WithTooltip,Y as ZeroLayoutShift,Ta as __namedExportsOrder,ka as default};
