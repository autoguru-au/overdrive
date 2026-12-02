import{F as ue,u as Te,m as Le,e as a,r as Q,Y as Re,l as Be,B as R,S as ze}from"./iframe-4ySu__hK.js";import{f as ve}from"./focusOutline.css-wYuiq_DW.js";import{B as Oe}from"./Button-BIWkgtyo.js";import{F as f}from"./FlexInline-WYUWrIUM.js";import{F as se}from"./FlexStack-D-EsagPo.js";import{E as Ce}from"./Positioner-f2oLPXnk.js";import{T as B}from"./Text-FkWMH2G_.js";import{T as Fe}from"./Tooltip-W5hmHzGb.js";import{I as Ne}from"./Icon-BMneHP-C.js";import{I as ye,a as ge}from"./UserIcon-BBzjHeEr.js";import{I as be}from"./CarIcon-4d1ebi26.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-BdjAlIIv.js";import"./flex-BQZzE3Kn.js";import"./Portal-JX_chZ7l.js";import"./index-B8WHU9Wr.js";import"./index-Bp5iCRkX.js";import"./Tooltip.css-iiatLBcN.js";import"./useTooltip-CzDbM_bR.js";import"./resolveResponsiveProps-CxhLSyfB.js";var Pe="_1yv8qi90",_e={small:"_1yv8qi91",medium:"_1yv8qi92",large:"_1yv8qi93"},He={small:"_1yv8qi94",medium:"_1yv8qi95",large:"_1yv8qi96"},je=ue({defaultClassName:"_1yv8qi97",variantClassNames:{size:{small:"_1yv8qi98",medium:"_1yv8qi99",large:"_1yv8qi9a"},shape:{circle:"_1yv8qi9b",square:"_1yv8qi9c"}},defaultVariants:{size:"medium",shape:"circle"},compoundVariants:[[{shape:"square",size:"small"},"_1yv8qi9d"]]}),Me="_1yv8qi9e",Ge=ue({defaultClassName:"_1yv8qi9f",variantClassNames:{size:{small:"_1yv8qi9g",medium:"_1yv8qi9h",large:"_1yv8qi9i"}},defaultVariants:{size:"medium"},compoundVariants:[]}),Ze=ue({defaultClassName:"_1yv8qi9j",variantClassNames:{loaded:{true:"_1yv8qi9k",false:"_1yv8qi9l"}},defaultVariants:{loaded:!1},compoundVariants:[]});const de=(e,t)=>n=>n&&n.src===e&&n.status===t?n:{src:e,status:t},$e=e=>{const t=Q.useRef(null),[n,s]=Q.useState();n&&n.src!==e&&s(void 0),Re(()=>{const d=t.current;if(!e||!d?.complete)return;if(d.naturalWidth>0){s(de(e,"loaded"));return}let r=!1;const o=h=>()=>{r||s(de(e,h))};return d.decode().then(o("loaded")).catch(o("error")),()=>{r=!0}},[e]);const l=n&&n.src===e?n.status:"loading",c=d=>()=>{e&&s(de(e,d))};return{imageRef:t,status:l,onLoad:c("loaded"),onError:c("error")}},De={small:"p4",medium:"5",large:"h3"},We=2,Ve=(e="")=>{const t=e.trim(),s=(typeof Intl.Segmenter=="function"?[...new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(t)]:[...t]).length<=We;return Be.warning(s,"Avatar: `initials` takes one or two characters. Given more, the avatar shows its icon instead."),s?t:""},m=({type:e="profilePic",size:t="medium",shape:n="circle",padded:s=!1,initials:l,icon:c=ye,src:d,label:r,className:o,testId:h})=>{const y=e==="profilePic"&&d?d:void 0,{imageRef:w,status:g,onLoad:u,onError:C}=$e(y),p=!!y&&g!=="error",E=!p||g!=="loaded",T=e==="icon"?"":Ve(l),A=T!=="",ee=r?.trim(),{Component:ke,componentProps:qe}=Te({as:"span",className:[Pe,s?He[t]:_e[t],o],odComponent:"avatar",testId:h,...Le({imageState:y?g:void 0}),...ee?{role:"img","aria-label":ee}:{"aria-hidden":!0}});return a.createElement(ke,{...qe},a.createElement("span",{className:je({size:t,shape:n})},E&&(A?a.createElement(B,{className:Me,color:"secondary",size:De[t],weight:"semiBold"},T):a.createElement(Ne,{className:Ge({size:t}),icon:c,size:"100%"})),p&&a.createElement("img",{key:y,ref:w,alt:"",className:Ze({loaded:g==="loaded"}),loading:"lazy",src:y,onError:C,onLoad:u})))};m.displayName="Avatar";try{m.displayName="Avatar",m.__docgenInfo={description:`An avatar stands for a person, an organisation or an item: a profile image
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
styles. The root is the whole avatar, clear space included.`,name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:i,fireEvent:K,waitFor:z}=__STORYBOOK_MODULE_TEST__,Ue=`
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
`,we="Jordan Lee",v=["small","medium","large"],X=["circle","square"],x={small:24,medium:48,large:64},te={small:8,medium:12,large:16},Je={small:16,medium:24,large:32},Ye={small:10,medium:18,large:24},pe=["profilePic","initials","icon"],Ke=[["emphasisLight","Emphasis light"],["emphasisInactive","Emphasis inactive"],["reverse","Reverse"]],I="data-image-state",Ee="rgba(0, 0, 0, 0)",fe={UserIcon:ye,BuildingIcon:ge,CarIcon:be},re=(e,t=96)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${t}' height='96' viewBox='0 0 ${t} 96'>${e}</svg>`)}`,q=re("<rect width='96' height='96' fill='lightsteelblue'/><circle cx='48' cy='38' r='18' fill='slategray'/><path d='M12 96a36 36 0 0 1 72 0z' fill='slategray'/>"),Xe=re("<rect width='96' height='96' fill='lightgray'/><circle cx='48' cy='38' r='18' fill='dimgray'/><path d='M12 96a36 36 0 0 1 72 0z' fill='dimgray'/>"),Qe=re("<rect width='192' height='96' fill='lightsteelblue'/><path d='M0 96l64-56 40 32 32-24 56 48z' fill='slategray'/>",192),oe=re("<circle cx='48' cy='48' r='26' fill='none' stroke='slategray' stroke-width='12'/>"),ne="data:image/png;base64,AA==",Ea={title:"Content/Avatar",component:m,tags:["new"],parameters:{a11y:{test:"error"},docs:{description:{component:Ue}}},args:{initials:"JL",label:we},argTypes:{type:{control:"select",options:["profilePic","initials","icon"]},size:{control:"inline-radio",options:v},shape:{control:"inline-radio",options:X},icon:{control:"select",options:Object.keys(fe),mapping:fe},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},le=e=>{const{x:t,y:n,width:s,height:l}=e.getBoundingClientRect();return{x:t,y:n,width:s,height:l}},S=e=>{const{width:t,height:n}=e.getBoundingClientRect();return{width:t,height:n}},L=e=>e.firstElementChild,ce=e=>{const{x:t,y:n}=e.getBoundingClientRect();return{x:t+e.clientLeft,y:n+e.clientTop,width:e.clientWidth,height:e.clientHeight}},k=e=>({width:e,height:e}),he=e=>Number.parseFloat(getComputedStyle(L(e)).borderStartStartRadius),me=e=>z(()=>i(e.querySelectorAll(`[${I}="loading"]`)).toHaveLength(0)),O=async e=>{await me(e),await i(e.querySelectorAll(`[${I}="error"]`)).toHaveLength(0),await i(e.querySelectorAll(`[${I}="loaded"]`).length).toBeGreaterThan(0)},ie=e=>e.charAt(0).toUpperCase()+e.slice(1),b=({align:e="center",caption:t,children:n,lang:s})=>a.createElement(se,{align:e,gap:"2",lang:s},n,a.createElement(B,{color:"secondary",size:"p3"},t)),xe=[{name:we,role:"Fleet manager",initials:"JL",src:q},{name:"Priya Natarajan",role:"Workshop coordinator",initials:"PN"},{name:"Sam Okafor",role:"Driver"},{name:"Maximilian Alexander von Hohenzollern-Sigmaringen",role:"Regional operations and compliance lead, Western Australia",initials:"MH"},{name:"Wei Chen",role:"Driver",initials:"WC",src:ne}],Se=({children:e,dense:t=!1})=>a.createElement(R,{maxWidth:"small"},a.createElement(se,{as:"ul",gap:t?"2":"4"},e)),Ae=({avatar:e,name:t,role:n})=>a.createElement(f,{as:"li",noWrap:!0,gap:n?"3":"2",justify:"flexStart"},e,a.createElement(se,{gap:"none"},a.createElement(B,{weight:n?"semiBold":void 0},t),n&&a.createElement(B,{color:"secondary",size:"p2"},n))),Ie=e=>getComputedStyle(e.querySelector("img")).backgroundColor,ae={args:{src:q},play:({canvasElement:e})=>O(e)},F={args:{src:q},render:e=>a.createElement(f,{gap:"6"},a.createElement(b,{caption:"Profile picture"},a.createElement(m,{...e,type:"profilePic"})),a.createElement(b,{caption:"Initials"},a.createElement(m,{...e,type:"initials"})),a.createElement(b,{caption:"Icon"},a.createElement(m,{...e,type:"icon"}))),play:({canvasElement:e})=>O(e)},N={args:{src:q},render:e=>a.createElement(f,{gap:"7",justify:"flexEnd"},v.map(t=>a.createElement(b,{key:t,align:"start",caption:ie(`${t} · ${x[t]}px`)},a.createElement(f,{gap:"3",justify:"center"},pe.map(n=>a.createElement(m,{key:n,...e,size:t,type:n})))))),play:async({args:e,canvas:t,canvasElement:n,step:s})=>{await O(n);const l=pe.length,c=t.getAllByRole("img",{name:e.label}).map((r,o)=>({avatar:r,size:v[Math.floor(o/l)%v.length],type:pe[o%l]})),d=r=>c.filter(o=>o.type===r);await i(c.length%(l*v.length)).toBe(0),await s("gives every avatar the frame of its size",async()=>{for(const{avatar:r,size:o}of c)await i(S(r)).toEqual(k(x[o]))}),await s("fills the frame with the image",async()=>{for(const{avatar:r}of d("profilePic"))await i(le(r.querySelector("img"))).toEqual(ce(L(r)))}),await s("steps the initials up with the frame",async()=>{for(const{avatar:r,size:o}of d("initials")){const h=L(r).firstElementChild;await i(Number.parseFloat(getComputedStyle(h).fontSize)).toBe(Ye[o])}}),await s("gives the icon the theme size for the frame",async()=>{for(const{avatar:r,size:o}of d("icon"))await i(S(r.querySelector("svg"))).toEqual(k(Je[o]))})}},P={args:{src:q},render:e=>a.createElement(f,{gap:"7",justify:"flexEnd"},X.map(t=>a.createElement(b,{key:t,align:"start",caption:ie(t)},a.createElement(se,{gap:"3"},["profilePic","initials"].map(n=>a.createElement(f,{key:n,gap:"3",justify:"center"},v.map(s=>a.createElement(m,{key:s,...e,shape:t,size:s,type:n})))))))),play:async({args:e,canvas:t,canvasElement:n,step:s})=>{await O(n);const l=v.length*2,c=t.getAllByRole("img",{name:e.label});await i(c.length%(l*X.length)).toBe(0);const d=r=>c.filter((o,h)=>X[Math.floor(h/l)%X.length]===r);await s("rounds a circle all the way",async()=>{for(const r of d("circle"))await i(he(r)).toBeGreaterThanOrEqual(S(r).width/2)}),await s("gives a square corners that suit its size",async()=>{const r=d("square");for(const o of r)await i(he(o)).toBeLessThan(S(o).width/2);for(let o=0;o<r.length;o+=l){const[h,y,w]=v.map((g,u)=>he(r[o+u]));await i(h).toBeLessThanOrEqual(y),await i(y).toBe(w),await i(h===0).toBe(w===0)}})}},_={render:e=>a.createElement(f,{gap:"7",justify:"flexEnd"},[!0,!1].map(t=>a.createElement(b,{key:String(t),align:"start",caption:t?"Padded":"Not padded"},a.createElement(f,{gap:"3",justify:"center"},v.map(n=>a.createElement(R,{key:n,backgroundColor:"infoBackgroundSubtle",display:"flex"},a.createElement(m,{...e,padded:t,size:n}))))))),play:async({args:e,canvas:t,step:n})=>{const s=v.length,l=t.getAllByRole("img",{name:e.label});await i(l.length%(s*2)).toBe(0),await n("keeps the frame its size and adds the padding",async()=>{for(const[c,d]of l.entries()){const r=v[c%s],o=Math.floor(c/s)%2===0;await i(S(L(d))).toEqual(k(x[r])),await i(S(d)).toEqual(k(x[r]+(o?2*te[r]:0)))}})}},H={render:e=>a.createElement(f,{gap:"5"},a.createElement(b,{caption:"Loaded"},a.createElement(m,{...e,src:q})),a.createElement(b,{caption:"Cropped"},a.createElement(m,{...e,src:Qe})),a.createElement(b,{caption:"Transparent"},a.createElement(m,{...e,src:oe})),a.createElement(b,{caption:"Failed, initials"},a.createElement(m,{...e,src:ne})),a.createElement(b,{caption:"Failed, icon"},a.createElement(m,{...e,initials:void 0,src:ne}))),play:async({args:e,canvas:t,canvasElement:n,step:s})=>{await me(n);const l=5,c=t.getAllByRole("img",{name:e.label}),d=r=>c.filter((o,h)=>h%l===r);await i(c.length%l).toBe(0),await s("fills the frame with a loaded image and shows no fallback",async()=>{for(const r of[0,1,2].flatMap(o=>d(o))){const o=L(r),h=r.querySelector("img");await i(r).toHaveAttribute(I,"loaded"),await i(o.children).toHaveLength(1),await i(h).toBeVisible(),await i(le(h)).toEqual(ce(o)),await i(getComputedStyle(h).objectFit).toBe("cover"),await i(Ie(r)).not.toBe(Ee)}}),await s("shows the initials in place of a failed image",async()=>{for(const r of d(3))await i(r).toHaveAttribute(I,"error"),await i(r.querySelector("img")).toBeNull(),await i(r).toHaveTextContent(e.initials)}),await s("shows the icon in place of a failed image with no initials",async()=>{for(const r of d(4))await i(r).toHaveAttribute(I,"error"),await i(r.querySelector("img")).toBeNull(),await i(r.querySelector("svg")).toBeVisible(),await i(r).toHaveTextContent("")})}},j={args:{icon:be,initials:void 0,label:"Toyota Hilux",organisationLabel:"Northside Depot",shape:"square"},render:({organisationLabel:e,...t})=>a.createElement(f,{gap:"7",justify:"flexEnd"},a.createElement(b,{align:"start",caption:"Item"},a.createElement(f,{gap:"3",justify:"center"},v.map(n=>a.createElement(m,{key:n,...t,size:n})))),a.createElement(b,{align:"start",caption:"Organisation"},a.createElement(f,{gap:"3",justify:"center"},v.map(n=>a.createElement(m,{key:n,...t,icon:ge,label:e,size:n})))),a.createElement(b,{align:"start",caption:"With an image"},a.createElement(f,{gap:"3",justify:"center"},v.map(n=>a.createElement(m,{key:n,...t,icon:ge,label:e,size:n,src:oe})))))},M={args:{label:void 0,name:we,size:"small"},render:({name:e,...t})=>a.createElement(f,{gap:"2",justify:"center"},a.createElement(m,{...t}),a.createElement(B,null,e))},G={render:({label:e="",...t})=>a.createElement(Fe,{isOpen:!0,alignment:Ce.RIGHT,label:e},a.createElement(R,{as:"span",borderRadius:"pill",className:ve,display:"inline-flex",tabIndex:0},a.createElement(m,{...t,label:e}))),play:async({args:e,canvas:t,userEvent:n})=>{await n.tab(),await i(t.getAllByRole("img",{name:e.label})[0].parentElement).toHaveFocus()}},Z={args:{buttonLabel:"Open the account menu for Jordan Lee",label:void 0,src:q},render:({buttonLabel:e,...t})=>a.createElement(f,{gap:"5",justify:"flexEnd"},[["medium",!1],["small",!0]].map(([n,s])=>a.createElement(b,{key:n,caption:s?`${ie(n)}, padded · ${x[n]+2*te[n]}px target`:`${ie(n)} · ${x[n]}px target`},a.createElement(R,{"aria-label":e,as:"button",borderRadius:"pill",className:ve,display:"flex",type:"button"},a.createElement(m,{...t,padded:s,size:n}))))),play:async({args:e,canvas:t,canvasElement:n,userEvent:s,step:l})=>{await O(n);const[c,d]=t.getAllByRole("button",{name:e.buttonLabel});await l("takes focus from the keyboard",async()=>{await s.tab(),await i(c).toHaveFocus()}),await l("gives a padded small avatar a 40 pixel target",async()=>{await i(S(d)).toEqual(k(x.small+2*te.small))})}},$={render:e=>a.createElement(f,{gap:"5"},Ke.map(([t,n])=>a.createElement(b,{key:t,caption:n},a.createElement(R,{backgroundColor:t,borderRadius:"medium",padding:"4"},a.createElement(f,{noWrap:!0,gap:"3"},a.createElement(m,{...e,src:q}),a.createElement(m,{...e,src:oe}),a.createElement(m,{...e}),a.createElement(m,{...e,type:"icon"})))))),play:({canvasElement:e})=>O(e)},D={args:{label:void 0},render:e=>a.createElement(Se,null,xe.map(({name:t,role:n,initials:s,src:l})=>a.createElement(Ae,{key:t,avatar:a.createElement(m,{...e,initials:s,src:l}),name:t,role:n}))),play:({canvasElement:e})=>me(e)},W={args:{label:void 0,size:"small"},render:e=>a.createElement(Se,{dense:!0},xe.map(({name:t,initials:n,src:s})=>a.createElement(Ae,{key:t,avatar:a.createElement(m,{...e,initials:n,src:s}),name:t}))),play:({canvasElement:e})=>me(e)},V={args:{initials:void 0,label:void 0},render:e=>a.createElement(f,{gap:"3",justify:"center"},v.map(t=>a.createElement(m,{key:t,...e,size:t,testId:"minimal"}))),play:async({canvas:e})=>{for(const t of e.getAllByTestId("minimal"))await i(t).toHaveAttribute("aria-hidden","true"),await i(t.querySelector("svg")).toBeVisible(),await i(t).toHaveTextContent("")}},U={args:{germanInitials:"ÄÖ",germanLabel:"Geschäftsführerin der Fahrzeugflottenverwaltungsgesellschaft Österreich",japaneseInitials:"山田",japaneseLabel:"株式会社オートグル車両管理サービス 代表取締役社長 山田太郎",widestInitials:"WM",widestLabel:"William Montgomery-Worthington",tooLongInitials:"ÄÖÜẞ",tooLongLabel:"Ärztekammer für Österreich, Überlingen und Straßburg"},render:({germanInitials:e,germanLabel:t,japaneseInitials:n,japaneseLabel:s,widestInitials:l,widestLabel:c,tooLongInitials:d,tooLongLabel:r,...o})=>a.createElement(f,{gap:"7",justify:"flexEnd"},[[e,t,e,"de"],[n,s,n,"ja"],[l,c,`${l}, the widest pair`,void 0],[d,r,`${d}, too long to draw`,"de"]].map(([h,y,w,g])=>a.createElement(b,{key:h,align:"start",caption:w,lang:g},a.createElement(f,{gap:"3",justify:"center"},v.map(u=>a.createElement(m,{key:u,...o,initials:h,label:y,size:u})))))),play:async({args:e,canvas:t,step:n})=>{for(const[s,l]of[[e.germanLabel,e.germanInitials],[e.japaneseLabel,e.japaneseInitials],[e.widestLabel,e.widestInitials]])await n(`draws "${l}" whole`,async()=>{const c=t.getAllByRole("img",{name:s});await i(c.length%v.length).toBe(0);for(const[d,r]of c.entries()){const o=v[d%v.length],h=L(r),y=r.ownerDocument.createRange();y.selectNodeContents(h.firstElementChild);const w=y.getBoundingClientRect(),g=ce(h);await i(h.textContent).toBe(l),await i(S(r)).toEqual(k(x[o])),await i(y.getClientRects()).toHaveLength(1),await i(w.width).toBeLessThan(g.width),await i(Math.abs(w.x+w.width/2-(g.x+g.width/2))).toBeLessThan(.5)}});await n(`shows the icon in place of "${e.tooLongInitials}"`,async()=>{for(const s of t.getAllByRole("img",{name:e.tooLongLabel}))await i(s).toHaveTextContent(""),await i(s.querySelector("svg")).toBeVisible()})}},J={tags:["!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{src:q},play:async({args:e,canvas:t,step:n})=>{const s=t.getAllByRole("img",{name:e.label})[0];await n("is announced as an image with its label",async()=>{await i(s).toHaveAccessibleName(e.label),await i(s).not.toHaveAttribute("aria-hidden")}),await n("shows the image over the whole frame once it has loaded",async()=>{await z(()=>i(s).toHaveAttribute(I,"loaded"));const l=s.querySelector("img");await i(l).toBeVisible(),await i(le(l)).toEqual(ce(L(s))),await i(s).toHaveTextContent("")}),await n("keeps the image empty to assistive technology",async()=>{await i(s.querySelector("img")).toHaveAttribute("alt",""),await i(t.getAllByRole("img")).toHaveLength(1)}),await n("falls back to the initials when the image fails",async()=>{await K.error(s.querySelector("img")),await z(()=>i(s).toHaveAttribute(I,"error")),await i(s.querySelector("img")).toBeNull(),await i(s).toHaveTextContent(e.initials)}),await n("keeps its name after falling back",async()=>{await i(t.getAllByRole("img",{name:e.label})[0]).toBe(s)})}},ea=({caption:e,initials:t,src:n,otherSrc:s,brokenSrc:l,loadLabel:c,otherLabel:d,breakLabel:r,removeLabel:o,initialsLabel:h,...y})=>{const[w]=Q.useState(()=>`${n}#${Date.now()}`),[g,u]=Q.useState(),[C,p]=Q.useState(!0),E={...y,initials:C?t:void 0,src:g},T=[[c,()=>u(w)],[d,()=>u(s)],[r,()=>u(l)],[o,()=>u(void 0)],[h,()=>p(A=>!A)]];return a.createElement(ze,{space:"4"},a.createElement(B,{as:"p"},a.createElement(m,{...E})," ",e),a.createElement(R,{alignItems:"baseline",display:"flex",gap:"2"},a.createElement(m,{...E}),a.createElement(m,{...E,padded:!0}),a.createElement(B,null,e)),a.createElement(R,{display:"flex",gap:"2"},a.createElement(m,{...E,padded:!0,size:"small"}),a.createElement(m,{...E,size:"medium"}),a.createElement(m,{...E,size:"large"})),a.createElement(f,{gap:"2"},T.map(([A,ee])=>a.createElement(Oe,{key:A,withDoubleClicks:!0,size:"small",onClick:ee},A))))},Y={tags:["!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{src:Xe,otherSrc:oe,brokenSrc:ne,caption:"Jordan Lee joined the fleet",loadLabel:"Load image",otherLabel:"Load another image",breakLabel:"Break image",removeLabel:"Remove image",initialsLabel:"Toggle initials"},render:e=>a.createElement(ea,{...e}),play:async({args:e,canvas:t,userEvent:n,step:s})=>{const l=t.getAllByRole("img",{name:e.label}),c=p=>t.getAllByRole("button",{name:p})[0],d=l[0].ownerDocument.createRange();d.selectNode(l[0].nextSibling);const r=[d,...l.flatMap(p=>[p,L(p),p.parentElement,p.nextElementSibling]).filter(p=>p!==null)],o=()=>r.map(p=>le(p)),h=()=>l.map(p=>p.querySelector("img")),y=()=>h().map(p=>p?.getAttribute("src")),w=()=>l.map(p=>p.getAttribute(I)),g=p=>l.map(()=>p),u=o();await s("starts on its fallback, with no image",async()=>{await i(w()).toEqual(g(null)),await i(l[0]).toHaveTextContent(e.initials)}),await s("is not stretched by the row it sits in",async()=>{const[p,E,T]=l.slice(-v.length);await i(S(p)).toEqual(k(x.small+2*te.small)),await i(S(E)).toEqual(k(x.medium)),await i(S(T)).toEqual(k(x.large))}),await s("holds every box while the image loads",async()=>{await K.click(c(e.loadLabel));const p=w(),E=o(),T=l.map(A=>Ie(A));await i(p).toEqual(g("loading")),await i(E).toEqual(u),await i(T).toEqual(g(Ee)),await i(l[0]).toHaveTextContent(e.initials);for(const A of y())await i(A).toContain(e.src)});const C=h();await s("holds every box once the image has loaded",async()=>{await z(()=>i(w()).toEqual(g("loaded"))),await i(o()).toEqual(u)}),await s("holds every box when another image takes its place",async()=>{await K.click(c(e.otherLabel));const p=o();await i(p).toEqual(u),await i(y()).toEqual(g(e.otherSrc)),await z(()=>i(w()).toEqual(g("loaded"))),await i(o()).toEqual(u)}),await s("holds every box when the image fails",async()=>{await K.click(c(e.breakLabel));const p=o();await i(p).toEqual(u),await z(()=>i(w()).toEqual(g("error"))),await i(o()).toEqual(u)}),await s("holds every box when the fallback changes to the icon and back",async()=>{await n.click(c(e.initialsLabel)),await i(l[0]).toHaveTextContent(""),await i(o()).toEqual(u),await n.click(c(e.initialsLabel)),await i(l[0]).toHaveTextContent(e.initials),await i(o()).toEqual(u)}),await s("shows an image the browser already holds without its fallback first",async()=>{await n.click(c(e.removeLabel)),await i(w()).toEqual(g(null));for(const E of C)await i(E?.complete).toBe(!0);await K.click(c(e.loadLabel));const p=w();await i(p).toEqual(g("loaded")),await i(o()).toEqual(u)}),await s("holds every box when the image is taken away",async()=>{await n.click(c(e.removeLabel)),await i(w()).toEqual(g(null)),await i(o()).toEqual(u)})}};ae.parameters={...ae.parameters,docs:{...ae.parameters?.docs,source:{originalSource:`{
  args: {
    src: PORTRAIT
  },
  play: ({
    canvasElement
  }) => imagesLoaded(canvasElement)
}`,...ae.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source},description:{story:"The three things an avatar can show: a profile image, initials and an icon.",...F.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source},description:{story:"`small`, `medium` and `large`, each showing an image, initials and an\nicon. The initials and the icon step up with the frame.",...N.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source},description:{story:"A circle for people and a square for organisations and items. A `small`\nsquare takes a tighter corner than the two larger sizes.",...P.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source},description:{story:"`padded` keeps clear space around the frame. The tint here shows the room each\navatar takes up, with and without it.",..._.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
        await expect(frame.children).toHaveLength(1);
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
}`,...H.parameters?.docs?.source},description:{story:`What each image state leaves showing: an image that loaded, a wide image
(cropped to fill the frame), a logo with transparent areas (it sits on the
page colour, and no fallback shows through), a failed image that fell back
to initials, and a failed image with no initials that fell back to the icon.

An image that is still loading shows the same fallback as one that failed.
No story holds the loading state itself, because an image that loads without
the network does not stay loading. The Zero Layout Shift story catches it
and measures it.`,...H.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
one. The icon is also what shows while the image loads.`,...j.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:"When the name is written next to the avatar, leave `label` out. The avatar is\nthen hidden from assistive technology and the name is read once.",...M.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source},description:{story:"When the avatar is the only thing that says who it stands for, a `Tooltip`\naround it shows sighted users the name that `label` gives to assistive\ntechnology. The element around the avatar takes focus, so the tooltip is\nreachable by keyboard, and it hugs the avatar, so the tooltip and the focus\nring line up with it.",...G.parameters?.docs?.description}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:"An avatar is not interactive. To make one a button or a link, wrap it in\nthat element, name the element and leave the avatar's own `label` out. The\nfocus ring follows the shape of the avatar, and a padded `small` avatar is\na 40 pixel target. Hover and pressed feedback belong to the control that\ndoes the wrapping, not to the avatar.",...Z.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`The avatar on the surfaces a page is built from. Where the surface matches
its fill the avatar reads as an outline, held by its border. An image with
transparent areas keeps its own light backdrop on a dark surface.`,...$.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:`An avatar leading each row of a list, with the name and a second line beside
it. The names are written out, so the avatars carry no label. The rows mix
an image, initials and the icon, and a long name wraps beside its avatar
without moving it.`,...D.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:"The densest use: `small` avatars on single-line rows, as in a table cell or\na list of assignees.",...W.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source},description:{story:`An avatar given nothing at all shows the person icon and is hidden from
assistive technology.`,...V.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`The widest pairs of characters fit every frame whole. Initials with more
than two characters do not, so the avatar shows the icon in their place and
never part of them. A long accessible name is carried whole, since it is
never drawn.`,...U.parameters?.docs?.description}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:`Runs through what an avatar promises. Open the Interactions panel to watch
the steps.`,...J.parameters?.docs?.description}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
beside it stay exactly where they were.`,...Y.parameters?.docs?.description}}};const xa=["Standard","Types","Sizes","Shapes","Padded","ImageStates","Thumbnail","Decorative","WithTooltip","AsAButton","OnSurfaces","InAList","DenseList","MinimalContent","LongContent","InteractionTest","ZeroLayoutShift"];export{Z as AsAButton,M as Decorative,W as DenseList,H as ImageStates,D as InAList,J as InteractionTest,U as LongContent,V as MinimalContent,$ as OnSurfaces,_ as Padded,P as Shapes,N as Sizes,ae as Standard,j as Thumbnail,F as Types,G as WithTooltip,Y as ZeroLayoutShift,xa as __namedExportsOrder,Ea as default};
