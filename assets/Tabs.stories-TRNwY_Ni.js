import{F as ie,a8 as _e,W as Be,r as o,e,l as F,f as we,X as Le,a9 as Pe,B as R,t as fe,aa as Re,c as Ie,E as ke,i as ue}from"./iframe-4ySu__hK.js";import{F as be}from"./FlexInline-WYUWrIUM.js";import{F as oe}from"./FlexStack-D-EsagPo.js";import{I as ee}from"./Icon-BMneHP-C.js";import{E as pe}from"./Positioner-f2oLPXnk.js";import{S as Ae}from"./StarRating-C7CbTfDd.js";import{T as he}from"./Tooltip-W5hmHzGb.js";import{i as Ne}from"./flex-BQZzE3Kn.js";import{T as Ve}from"./Text-FkWMH2G_.js";import{B as ge}from"./Button-BIWkgtyo.js";import{I as We}from"./ArrowLeftIcon-BhvQnm-E.js";import{I as qe}from"./ArrowRightIcon-BNGI3HGJ.js";import{I as Me}from"./OttoIcon-C225T2_U.js";import{I as Fe}from"./WarningIcon-C3iCDMXi.js";import"./preload-helper-PPVm8Dsz.js";import"./resolveResponsiveProps-CxhLSyfB.js";import"./Portal-JX_chZ7l.js";import"./index-B8WHU9Wr.js";import"./index-Bp5iCRkX.js";import"./StarIcon-MVEG7x0y.js";import"./StarHalfIcon-BPoPctOF.js";import"./Tooltip.css-iiatLBcN.js";import"./useTooltip-CzDbM_bR.js";import"./ProgressSpinner-BdjAlIIv.js";var Oe=ie({defaultClassName:"_11wt3mu0",variantClassNames:{appearance:{underlined:"_11wt3mu1",pill:"_11wt3mu2",minimal:"_11wt3mu3",segmented:"_11wt3mu4"},active:{true:"_11wt3mu5"}},defaultVariants:{appearance:"underlined"},compoundVariants:[[{appearance:"underlined",active:!0},"_11wt3mu6"],[{appearance:"pill",active:!0},"_11wt3mu7"],[{appearance:"minimal",active:!0},"_11wt3mu8"],[{appearance:"segmented",active:!0},"_11wt3mu9"]]}),ze="_11wt3mua",De=ie({defaultClassName:"_11wt3mub",variantClassNames:{appearance:{underlined:"_11wt3muc",pill:"_11wt3mud",minimal:"_11wt3mue",segmented:"_11wt3muf"},active:{true:"_11wt3mug"}},defaultVariants:{appearance:"underlined"},compoundVariants:[[{appearance:"underlined",active:!0},"_11wt3muh"],[{appearance:"pill",active:!0},"_11wt3mui"],[{appearance:"segmented",active:!0},"_11wt3muj"]]}),He="_1cu98lp0",je=ie({defaultClassName:"_1cu98lp1",variantClassNames:{appearance:{underlined:"_1cu98lp2",pill:"_1cu98lp3",minimal:"_1cu98lp4",segmented:"_1cu98lp5 _1cu98lp0"},scroll:{true:"_1cu98lp6"}},defaultVariants:{},compoundVariants:[]}),$e="_1cu98lp7";const A=o.createContext(null),O=({id:t,active:a=0,appearance:r="underlined",onChange:l,children:d})=>{const[n,i]=_e(a,l),u=Be(t??void 0),b=o.useRef(new Map),g=o.useCallback((S,B)=>{B?b.current.set(S,B):b.current.delete(S)},[]),f=o.useCallback(S=>b.current.get(S),[]),v=o.useCallback(()=>b.current.size,[]);return e.createElement(A.Provider,{value:o.useMemo(()=>({id:u,activeIndex:n,appearance:r,onChange:i,registerTab:g,getTab:f,getTabCount:v}),[u,n,r,i,g,f,v])},d)};O.displayName="Tabs";try{A.displayName="TabsContext",A.__docgenInfo={description:"",displayName:"TabsContext",props:{}}}catch{}try{O.displayName="Tabs",O.__docgenInfo={description:"",displayName:"Tabs",props:{id:{defaultValue:null,description:"Custom ID for the tabs container. Auto-generated if not provided.",name:"id",required:!1,type:{name:"string | null"}},active:{defaultValue:{value:"0"},description:"Index of the currently active tab (0-based)",name:"active",required:!1,type:{name:"number"}},appearance:{defaultValue:{value:"underlined"},description:"Visual appearance style for the tabs",name:"appearance",required:!1,type:{name:"enum",value:[{value:'"pill"'},{value:'"minimal"'},{value:'"underlined"'},{value:'"segmented"'}]}},children:{defaultValue:null,description:"Tab navigation and content elements (typically TabList and TabPanes)",name:"children",required:!1,type:{name:"ReactNode"}},onChange:{defaultValue:null,description:"Callback fired when the active tab changes",name:"onChange",required:!1,type:{name:"((index: number) => void)"}}}}}catch{}const Te={next:"scroll tabs right",prev:"scroll tabs left"},Ue=new Set(["ArrowRight","ArrowLeft","Home","End"]),ye={ArrowRight:1,ArrowLeft:-1},te=o.createContext(null),h=({children:t,stretch:a,scrollable:r=!1,lang:l,testId:d})=>{F.invariant(!(a&&r),"Tabs: `stretch={true}` and `scrollable={true}` cannot be used at the same time.");const n=o.useRef(null),i=o.useRef(null),u=o.useContext(A);F.invariant(u!==null,"This tablist isnt nested beneath <Tabs />");const{appearance:b,activeIndex:g,onChange:f}=u,v=b==="segmented",S=a??v;F.invariant(!(r&&v),'Tabs: `scrollable={true}` cannot be used with `appearance="segmented"`.');const B=o.Children.map(we(t),(T,p)=>o.isValidElement(T)?e.createElement(te.Provider,{value:p},T):null),[C,N]=o.useState({start:!1,end:!1}),z=Le(()=>{if(r){const{scrollWidth:T,clientWidth:p,scrollLeft:se}=n.current,L=se>1,x=se<T-p-1;(L!==C.start||x!==C.end)&&N({start:L,end:x})}}),ve=o.useCallback(()=>{z()},[]),ce=T=>{if(n.current){const p=n.current.scrollLeft+T;Re(n.current,"scrollLeft",p,300)}},Se=()=>ce(-n.current.clientWidth),Ce=()=>ce(n.current.clientWidth),xe=o.useCallback(T=>{const p=T.key;if(!i.current||!Ue.has(p))return;T.preventDefault();const L=u.getTabCount();if(L===0)return;let x=g??0;p in ye?x=((g??0)+ye[p]+L)%L:p==="Home"?x=0:p==="End"&&(x=L-1),x!==g&&(f?.(x),requestAnimationFrame(()=>{const me=u.getTab(x);me?.focus(),me?.scrollIntoView({block:"nearest",inline:"nearest"})}))},[g,f,u]);o.useEffect(()=>{const T=Pe(n.current),p=()=>{z()};return T.addEventListener("resize",p,{passive:!0}),()=>{T.removeEventListener("resize",p)}},[]),o.useEffect(()=>{z()},[t,z]);const de=r&&(C.start||C.end);return e.createElement(R,{alignItems:"center",odComponent:"tab-list",testId:d,className:[je({appearance:b,scroll:r}),S&&v&&$e]},de?e.createElement(ge,{minimal:!0,rounded:!0,withDoubleClicks:!0,size:"small",disabled:!C.start,onClick:Se,"aria-label":l?.prev??Te.prev},e.createElement(ee,{icon:We})):null,e.createElement(R,{ref:n,className:[r&&He],onScroll:ve},e.createElement(R,{ref:i,display:S||v?"flex":"block",flexWrap:"nowrap",width:"full",role:"tablist","aria-orientation":"horizontal",onKeyDown:xe,className:fe({noWrap:!0})},B)),de?e.createElement(ge,{minimal:!0,rounded:!0,withDoubleClicks:!0,size:"small",disabled:!C.end,onClick:Ce,"aria-label":l?.next??Te.next},e.createElement(ee,{icon:qe})):null)};h.displayName="TabList";try{te.displayName="TabListContext",te.__docgenInfo={description:"",displayName:"TabListContext",props:{}}}catch{}try{h.displayName="TabList",h.__docgenInfo={description:"",displayName:"TabList",props:{stretch:{defaultValue:null,description:'Whether tabs stretch to fill the container, every tab the same width.\n\nDefaults to `false`, except on `appearance="segmented"`, where it defaults to\n`true`: segments share the bar evenly and no segment shrinks past its own label,\nso a bar too narrow for its labels scrolls rather than clipping one. Pass\n`stretch={false}` on `segmented` to size each segment to its own label instead,\nso the bar hugs its tabs.\n\nCannot be combined with `scrollable`.',name:"stretch",required:!1,type:{name:"boolean"}},scrollable:{defaultValue:{value:"false"},description:'Enable horizontal scrolling with navigation buttons. Cannot be combined with `stretch`, nor with `appearance="segmented"`.',name:"scrollable",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"The list's `Tab` elements.",name:"children",required:!1,type:{name:"ReactNode"}},lang:{defaultValue:null,description:"Language content override. `next` and `prev` are the accessible names of\nthe scroll buttons a `scrollable` list shows when its tabs overflow.",name:"lang",required:!1,type:{name:"Partial<TabListTextContent>"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const s=o.forwardRef(({children:t,id:a=null,indication:r=null,as:l="button",testId:d},n)=>{const i=o.useContext(A),u=o.useContext(te);F.invariant(i!==null&&u!==null,"This tab pane isnt nested beneath <Tabs /> or <TabPanes />>");const{appearance:b}=i,g=u,f=i.activeIndex===g,v=typeof a=="string"?a:`${i.id}-${g}-tab`,S=o.useCallback(N=>{i.registerTab(g,N??null),typeof n=="function"?n(N):n&&"current"in n&&(n.current=N)},[i,g,n]),B={className:Ie(ke({as:typeof l=="string"?l:"button",display:"inline-flex",justifyContent:"center",backgroundColor:"transparent"}),fe({color:"secondary",noWrap:!0,size:"3",weight:"bold"}),Oe({appearance:b,active:f})),role:"tab","aria-selected":f?"true":"false","data-controls":v,"data-od-component":"tab","data-testid":d,tabIndex:f?void 0:-1,onClick:()=>i.onChange?.(g),ref:S},C=e.createElement("div",{className:Ne({gap:"2",align:"center",justify:"center",noWrap:!0})},e.createElement("span",{className:ze},t),typeof r=="number"&&e.createElement(Ve,{strong:!0,as:"span",size:"2",align:"center",display:"block",color:f?"reverse":"primary",className:De({appearance:b,active:f})},r));return o.isValidElement(l)?o.cloneElement(l,B,C):o.createElement(l,B,C)});s.displayName="Tab";try{s.displayName="Tab",s.__docgenInfo={description:"",displayName:"Tab",props:{children:{defaultValue:null,description:"The tab's label, and any decoration rendered alongside it.",name:"children",required:!1,type:{name:"ReactNode"}},id:{defaultValue:{value:"null"},description:"Custom ID for the tab element. Auto-generated if not provided.",name:"id",required:!1,type:{name:"string"}},as:{defaultValue:{value:"button"},description:"Custom component or element to render the tab as. Defaults to a `button`.",name:"as",required:!1,type:{name:"ElementType | ReactElement<unknown, string | JSXElementConstructor<any>>"}},indication:{defaultValue:{value:"null"},description:"Optional numeric badge displayed after the label.",name:"indication",required:!1,type:{name:"number"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}var Ke="_1e18dwc0",Xe="_15xyz920";const ae=o.createContext(null),y=({renderInactivePanes:t=!1,children:a,paddingTop:r="6",paddingBottom:l="6",testId:d})=>e.createElement(R,{paddingTop:r,paddingBottom:l,className:Xe,odComponent:"tab-panes",testId:d,width:"full"},o.Children.map(we(a),(n,i)=>e.createElement(ae.Provider,{value:{paneIndex:i,renderInactive:t}},n)));y.displayName="TabPanes";try{ae.displayName="TabPanesContext",ae.__docgenInfo={description:"",displayName:"TabPanesContext",props:{}}}catch{}try{y.displayName="TabPanes",y.__docgenInfo={description:"",displayName:"TabPanes",props:{renderInactivePanes:{defaultValue:{value:"false"},description:"Render tab panels even when visually hidden.",name:"renderInactivePanes",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"The `TabPane` elements, one per tab.",name:"children",required:!1,type:{name:"ReactNode"}},paddingBottom:{defaultValue:{value:"6"},description:"",name:"paddingBottom",required:!1,type:{name:"ConditionalStyleWithResponsiveArray<Values<MapLeafNodes<{ '0': string; '1': string; '2': string; '3': string; '4': string; '5': string; '6': string; '7': string; '8': string; '9': string; '10': string; '11': string; '12': string; none: string; }, `var(--${string})`>, { ...; }>, (\"mobile\" | ... 2 more ... | \"largeDes..."}},paddingTop:{defaultValue:{value:"6"},description:"",name:"paddingTop",required:!1,type:{name:"ConditionalStyleWithResponsiveArray<Values<MapLeafNodes<{ '0': string; '1': string; '2': string; '3': string; '4': string; '5': string; '6': string; '7': string; '8': string; '9': string; '10': string; '11': string; '12': string; none: string; }, `var(--${string})`>, { ...; }>, (\"mobile\" | ... 2 more ... | \"largeDes..."}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const c=({children:t,id:a=null,testId:r})=>{const l=o.useContext(ae),d=o.useContext(A);F.invariant(l!==null&&d!==null,"TabPane rendered outside Tabs or TabPanes");const{paneIndex:n,renderInactive:i}=l,u=typeof a=="string"?a:`${d.id}-${n}-tab`,b=d.activeIndex===n;return e.createElement(R,{display:b?void 0:"none","aria-hidden":b?void 0:!0,className:Ke,odComponent:"tab-pane",testId:r,tabIndex:0,role:"tabpanel",id:u,width:"full"},b||i?t:void 0)};c.displayName="TabPane";try{c.displayName="TabPane",c.__docgenInfo={description:"",displayName:"TabPane",props:{id:{defaultValue:{value:"null"},description:"Custom ID for the tab panel element. Auto-generated if not provided.",name:"id",required:!1,type:{name:"string"}},children:{defaultValue:null,description:"The panel's content.",name:"children",required:!1,type:{name:"ReactNode"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:m,fn:Je,userEvent:Z,waitFor:Ge,within:_}=__STORYBOOK_MODULE_TEST__,E=({label:t})=>{const[a,r]=o.useState(ue()?.5:Math.random()*5);return o.useEffect(()=>{const l=setInterval(()=>{r(ue()?.5:Math.random()*5)},1e3);return()=>{clearInterval(l)}},[]),e.createElement(Ae,{rating:a,label:t})},St={title:"Components/Tabs",component:O,tags:[],decorators:[(t,a)=>e.createElement("div",{style:{maxWidth:a.parameters.wide?"100%":"500px",width:"100%"}},t())],args:{active:0,appearance:"underlined",onChange:Je()},argTypes:{children:{control:{disable:!0}}}},w=t=>{const[a,r]=o.useState(t.active??0);return e.createElement(O,{...t,active:a,onChange:r})},Ee=t=>{const a=t.closest('[data-od-component="tab-list"]');if(!(a instanceof HTMLElement))throw new Error("tab list root not found");return a},Ye=t=>{const a=t.querySelector("span");if(!a)throw new Error("tab is missing its label span");return Math.round(a.getBoundingClientRect().left-t.getBoundingClientRect().left)},ne=[{label:"A deliberately long label",indication:1},{label:"Medium label",indication:41},{label:"Short",indication:0},{label:"Tiny",indication:17},{label:"Ok",indication:178}],k={args:{children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,null,"Job History"),e.createElement(s,null,"Vehicle History"),e.createElement(s,null,"Driver"),e.createElement(s,null,"Example Rating")),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,"Content B"),e.createElement(c,null,"Content C"),e.createElement(c,null,e.createElement(oe,null,e.createElement(E,{label:"5"}),e.createElement(E,{label:"4"}),e.createElement(E,{label:"3"}),e.createElement(E,{label:"2"}),e.createElement(E,{label:"1"})))))},render:t=>e.createElement(w,{...t})},D={args:{...k.args,appearance:"pill"},render:t=>e.createElement(w,{...t})},H={args:{children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,{indication:2},"Tab 1"),e.createElement(s,{indication:0},"Tab 2")),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,"Content B")))},render:t=>e.createElement(w,{...t})},j={args:{children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,{indication:2},e.createElement(be,{justify:"center"},"Tab 1",e.createElement(he,{alignment:pe.BOTTOM,label:"This tab is a winner"},e.createElement(R,null,e.createElement(ee,{icon:Me}))))),e.createElement(s,null,e.createElement(be,{justify:"center"},"Tab 2",e.createElement(he,{alignment:pe.BOTTOM,label:"This tab is less awesome"},e.createElement(R,null,e.createElement(ee,{icon:Fe})))))),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,"Content B")))},render:t=>e.createElement(w,{...t})},$={args:{children:e.createElement(e.Fragment,null,e.createElement(h,{stretch:!0},e.createElement(s,null,"Tab 1"),e.createElement(s,null,"Tab 2")),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,e.createElement(oe,null,e.createElement(E,{label:"5"}),e.createElement(E,{label:"4"}),e.createElement(E,{label:"3"}),e.createElement(E,{label:"2"}),e.createElement(E,{label:"1"})))))},render:t=>e.createElement(w,{...t})},U={args:{...k.args,appearance:"minimal"},render:t=>e.createElement(w,{...t})},M={args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,null,"Registration"),e.createElement(s,null,"VIN"),e.createElement(s,null,"Serial Number")),e.createElement(y,null,e.createElement(c,null,"Search by registration"),e.createElement(c,null,"Search by VIN"),e.createElement(c,null,"Search by serial number")))},render:t=>e.createElement(w,{...t})},K={args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,{indication:3},"Open"),e.createElement(s,{indication:12},"In Progress"),e.createElement(s,null,"Closed")),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,"Content B"),e.createElement(c,null,"Content C")))},render:t=>e.createElement(w,{...t})},P={args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,{stretch:!1},ne.map(({label:t,indication:a})=>e.createElement(s,{key:t,indication:a},t))),e.createElement(y,null,ne.map(({label:t})=>e.createElement(c,{key:t},t))))},parameters:{wide:!0},render:t=>e.createElement(w,{...t})},I={...P,args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,null,ne.map(({label:t,indication:a})=>e.createElement(s,{key:t,indication:a},t))),e.createElement(y,null,ne.map(({label:t})=>e.createElement(c,{key:t},t))))}},X={...P,tags:["test","!autodocs","skip-themes"],parameters:{wide:!0,chromatic:{disableSnapshot:!0}},play:async({canvasElement:t,step:a})=>{const r=_(t),l=r.getAllByRole("tab"),d=r.getByRole("tablist");await a("every segment insets its label equally",async()=>{const n=l.map(i=>Ye(i));for(const i of n)await m(i).toBe(n[0])}),await a("segments size to their own label",async()=>{const n=l.map(i=>Math.round(i.getBoundingClientRect().width));await m(Math.max(...n)).toBe(n[0]),await m(Math.min(...n)).toBeLessThan(Math.max(...n))}),await a("the bar hugs its tabs",async()=>{await m(d.getBoundingClientRect().width).toBeLessThan(t.getBoundingClientRect().width)}),await a("the bar is 40px tall",async()=>{await m(Math.round(d.getBoundingClientRect().height)).toBe(40)}),await a("every tab stays reachable when too narrow",async()=>{const n=Ee(d),i=n.parentElement,u=i.style.width;i.style.width="320px",await m(getComputedStyle(n).overflowX).toBe("auto"),await m(n.scrollWidth).toBeGreaterThan(n.clientWidth),i.style.width=u})}},J={...I,tags:["test","!autodocs","skip-themes"],parameters:{wide:!0,chromatic:{disableSnapshot:!0}},play:async({canvasElement:t,step:a})=>{const r=_(t),l=r.getAllByRole("tab"),d=r.getByRole("tablist");await a("the bar fills its container",async()=>{await m(Math.round(d.getBoundingClientRect().width)).toBe(Math.round(t.getBoundingClientRect().width))}),await a("every segment takes the same width",async()=>{const n=l.map(i=>Math.round(i.getBoundingClientRect().width));await m(Math.max(...n)-Math.min(...n)).toBeLessThanOrEqual(1)}),await a("no segment clips its label",async()=>{for(const n of l)await m(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth+1)})}},V={args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,null,"Open"),e.createElement(s,null,"Closed")),e.createElement(y,null,e.createElement(c,null,"Open bookings"),e.createElement(c,null,"Closed bookings")))},render:t=>e.createElement(w,{...t})},G={...M,tags:["!autodocs","skip-themes"],play:async({canvasElement:t,step:a})=>{const r=_(t),l=r.getAllByRole("tab");await a("first segment is selected by default",async()=>{await m(l[0]).toHaveAttribute("aria-selected","true"),await m(l[1]).toHaveAttribute("aria-selected","false")}),await a("clicking a segment selects it",async()=>{await Z.click(l[2]),await m(r.getAllByRole("tab",{name:"Serial Number"})[0]).toHaveAttribute("aria-selected","true")}),await a("ArrowRight wraps to the first segment",async()=>{await Z.keyboard("{ArrowRight}"),await m(r.getAllByRole("tab",{name:"Registration"})[0]).toHaveAttribute("aria-selected","true")}),await a("End jumps to the last segment",async()=>{await Z.keyboard("{End}"),await m(r.getAllByRole("tab",{name:"Serial Number"})[0]).toHaveAttribute("aria-selected","true")})}},Y={args:{children:e.createElement(h,{scrollable:!0},e.createElement(s,null,"Hello"),e.createElement(s,{indication:5},"Why isnt"),e.createElement(s,null,"This a terribly"),e.createElement(s,null,"Long"),e.createElement(s,null,"Tab list"),e.createElement(s,null,"Hello"),e.createElement(s,null,"Why isnt"),e.createElement(s,null,"This a terribly"),e.createElement(s,null,"Long"),e.createElement(s,null,"Tab list"),e.createElement(s,null,"Hello"),e.createElement(s,null,"Why isnt"),e.createElement(s,null,"This a terribly"),e.createElement(s,null,"Long"),e.createElement(s,null,"Tab list"))},render:t=>e.createElement(w,{...t})},le=({lang:t,tabLabels:a,...r})=>e.createElement(w,{...r},e.createElement(h,{scrollable:!0,lang:t},a.map(l=>e.createElement(s,{key:l},l)))),Qe={next:"Registerkarten nach rechts scrollen",prev:"Registerkarten nach links scrollen"},re={next:"タブを右にスクロール",prev:"タブを左にスクロール"},Q=t=>{const{width:a,height:r}=t.getBoundingClientRect();return{width:a,height:r}},W={args:{lang:Qe,tabLabels:["Übersicht","Fahrzeughistorie","Fahrerzuordnung","Wartungsplan","Schadensmeldungen","Rechnungen","Dokumente","Einstellungen"]},render:t=>e.createElement(le,{...t})},q={args:{lang:re,tabLabels:["概要","車両履歴","ドライバーの割り当て","メンテナンス計画","損傷報告","請求書","ドキュメント","設定","サプライヤー","レポート"]},tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},render:({lang:t,...a})=>e.createElement(oe,{gap:"6"},e.createElement(le,{...a,lang:void 0}),e.createElement(le,{...a,lang:t})),play:async({canvasElement:t,step:a})=>{const r=_(t),[l,d]=r.getAllByRole("tablist").map(u=>Ee(u)),[n]=await _(d).findAllByRole("button",{name:re.next}),i=_(d).getAllByRole("button",{name:re.prev})[0];await a("both labels reach the accessibility tree",async()=>{await m(n).toBeEnabled(),await m(i).toBeDisabled()}),await a("the defaults hold without lang",async()=>{await m(_(l).getAllByRole("button",{name:"scroll tabs right"})[0]).toBeEnabled(),await m(_(l).getAllByRole("button",{name:"scroll tabs left"})[0]).toBeDisabled()}),await a("translated labels leave the box unchanged",async()=>{await m(Q(d)).toEqual(Q(l))}),await a("the translated button scrolls the list",async()=>{await Z.click(n),await Ge(async()=>{await m(i).toBeEnabled()}),await m(Q(d)).toEqual(Q(l))})}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <TabList>
                    <Tab>Job History</Tab>
                    <Tab>Vehicle History</Tab>
                    <Tab>Driver</Tab>
                    <Tab>Example Rating</Tab>
                </TabList>

                <TabPanes>
                    <TabPane>Content A</TabPane>
                    <TabPane>Content B</TabPane>
                    <TabPane>Content C</TabPane>
                    <TabPane>
                        <FlexStack>
                            <TestChild label="5" />
                            <TestChild label="4" />
                            <TestChild label="3" />
                            <TestChild label="2" />
                            <TestChild label="1" />
                        </FlexStack>
                    </TabPane>
                </TabPanes>
            </>
  },
  render: args => <StatefulTabs {...args} />
}`,...k.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    appearance: 'pill'
  },
  render: args => <StatefulTabs {...args} />
}`,...D.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <TabList>
                    <Tab indication={2}>Tab 1</Tab>
                    <Tab indication={0}>Tab 2</Tab>
                </TabList>

                <TabPanes>
                    <TabPane>Content A</TabPane>
                    <TabPane>Content B</TabPane>
                </TabPanes>
            </>
  },
  render: args => <StatefulTabs {...args} />
}`,...H.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <TabList>
                    <Tab indication={2}>
                        <FlexInline justify="center">
                            Tab 1
                            <Tooltip alignment={EAlignment.BOTTOM} label="This tab is a winner">
                                <Box>
                                    <Icon icon={OttoIcon} />
                                </Box>
                            </Tooltip>
                        </FlexInline>
                    </Tab>
                    <Tab>
                        <FlexInline justify="center">
                            Tab 2
                            <Tooltip alignment={EAlignment.BOTTOM} label="This tab is less awesome">
                                <Box>
                                    <Icon icon={WarningIcon} />
                                </Box>
                            </Tooltip>
                        </FlexInline>
                    </Tab>
                </TabList>

                <TabPanes>
                    <TabPane>Content A</TabPane>
                    <TabPane>Content B</TabPane>
                </TabPanes>
            </>
  },
  render: args => <StatefulTabs {...args} />
}`,...j.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <TabList stretch>
                    <Tab>Tab 1</Tab>
                    <Tab>Tab 2</Tab>
                </TabList>

                <TabPanes>
                    <TabPane>Content A</TabPane>
                    <TabPane>
                        <FlexStack>
                            <TestChild label="5" />
                            <TestChild label="4" />
                            <TestChild label="3" />
                            <TestChild label="2" />
                            <TestChild label="1" />
                        </FlexStack>
                    </TabPane>
                </TabPanes>
            </>
  },
  render: args => <StatefulTabs {...args} />
}`,...$.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    appearance: 'minimal'
  },
  render: args => <StatefulTabs {...args} />
}`,...U.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'segmented',
    children: <>
                <TabList>
                    <Tab>Registration</Tab>
                    <Tab>VIN</Tab>
                    <Tab>Serial Number</Tab>
                </TabList>

                <TabPanes>
                    <TabPane>Search by registration</TabPane>
                    <TabPane>Search by VIN</TabPane>
                    <TabPane>Search by serial number</TabPane>
                </TabPanes>
            </>
  },
  render: args => <StatefulTabs {...args} />
}`,...M.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'segmented',
    children: <>
                <TabList>
                    <Tab indication={3}>Open</Tab>
                    <Tab indication={12}>In Progress</Tab>
                    <Tab>Closed</Tab>
                </TabList>

                <TabPanes>
                    <TabPane>Content A</TabPane>
                    <TabPane>Content B</TabPane>
                    <TabPane>Content C</TabPane>
                </TabPanes>
            </>
  },
  render: args => <StatefulTabs {...args} />
}`,...K.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'segmented',
    children: <>
                <TabList stretch={false}>
                    {unevenTabs.map(({
          label,
          indication
        }) => <Tab key={label} indication={indication}>
                            {label}
                        </Tab>)}
                </TabList>

                <TabPanes>
                    {unevenTabs.map(({
          label
        }) => <TabPane key={label}>{label}</TabPane>)}
                </TabPanes>
            </>
  },
  parameters: {
    wide: true
  },
  render: args => <StatefulTabs {...args} />
}`,...P.parameters?.docs?.source},description:{story:`\`stretch={false}\` sizes each segment to its own label, so every segment keeps the same
horizontal padding and the bar hugs its tabs rather than filling the container. Labels
of deliberately uneven length show it: no segment is squeezed to fit an equal share,
and none is clipped.`,...P.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...SegmentedUnevenLabels,
  args: {
    appearance: 'segmented',
    children: <>
                <TabList>
                    {unevenTabs.map(({
          label,
          indication
        }) => <Tab key={label} indication={indication}>
                            {label}
                        </Tab>)}
                </TabList>

                <TabPanes>
                    {unevenTabs.map(({
          label
        }) => <TabPane key={label}>{label}</TabPane>)}
                </TabPanes>
            </>
  }
}`,...I.parameters?.docs?.source},description:{story:`The default: the bar fills its container and every segment takes the same width, so the
group reads as one control whatever the labels say. No segment shrinks past its own
label, so nothing is clipped — a bar too narrow for its labels scrolls instead.`,...I.parameters?.docs?.description}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  ...SegmentedUnevenLabels,
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    wide: true,
    chromatic: {
      disableSnapshot: true
    }
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole('tab');
    const tablist = canvas.getByRole('tablist');
    await step('every segment insets its label equally', async () => {
      const insets = tabs.map(tab => labelInset(tab));
      for (const inset of insets) {
        await expect(inset).toBe(insets[0]);
      }
    });
    await step('segments size to their own label', async () => {
      const widths = tabs.map(tab => Math.round(tab.getBoundingClientRect().width));
      await expect(Math.max(...widths)).toBe(widths[0]);
      await expect(Math.min(...widths)).toBeLessThan(Math.max(...widths));
    });
    await step('the bar hugs its tabs', async () => {
      await expect(tablist.getBoundingClientRect().width).toBeLessThan(canvasElement.getBoundingClientRect().width);
    });
    await step('the bar is 40px tall', async () => {
      await expect(Math.round(tablist.getBoundingClientRect().height)).toBe(40);
    });
    await step('every tab stays reachable when too narrow', async () => {
      const bar = tabListRoot(tablist);
      const outer = bar.parentElement!;
      const restore = outer.style.width;
      outer.style.width = '320px';

      // the bar scrolls rather than hiding its trailing tabs
      await expect(getComputedStyle(bar).overflowX).toBe('auto');
      await expect(bar.scrollWidth).toBeGreaterThan(bar.clientWidth);
      outer.style.width = restore;
    });
  }
}`,...X.parameters?.docs?.source}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...SegmentedStretched,
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    wide: true,
    chromatic: {
      disableSnapshot: true
    }
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole('tab');
    const tablist = canvas.getByRole('tablist');
    await step('the bar fills its container', async () => {
      await expect(Math.round(tablist.getBoundingClientRect().width)).toBe(Math.round(canvasElement.getBoundingClientRect().width));
    });
    await step('every segment takes the same width', async () => {
      const widths = tabs.map(tab => Math.round(tab.getBoundingClientRect().width));
      await expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);
    });
    await step('no segment clips its label', async () => {
      for (const tab of tabs) {
        await expect(tab.scrollWidth).toBeLessThanOrEqual(tab.clientWidth + 1);
      }
    });
  }
}`,...J.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'segmented',
    children: <>
                <TabList>
                    <Tab>Open</Tab>
                    <Tab>Closed</Tab>
                </TabList>

                <TabPanes>
                    <TabPane>Open bookings</TabPane>
                    <TabPane>Closed bookings</TabPane>
                </TabPanes>
            </>
  },
  render: args => <StatefulTabs {...args} />
}`,...V.parameters?.docs?.source},description:{story:`Two short labels, stretched as segmented bars are by default: both segments fill the
container at the same width rather than shrinking to their text.`,...V.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...Segmented,
  tags: ['!autodocs', 'skip-themes'],
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const tabs = canvas.getAllByRole('tab');
    await step('first segment is selected by default', async () => {
      await expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
      await expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
    });
    await step('clicking a segment selects it', async () => {
      await userEvent.click(tabs[2]);
      await expect(canvas.getAllByRole('tab', {
        name: 'Serial Number'
      })[0]).toHaveAttribute('aria-selected', 'true');
    });
    await step('ArrowRight wraps to the first segment', async () => {
      await userEvent.keyboard('{ArrowRight}');
      await expect(canvas.getAllByRole('tab', {
        name: 'Registration'
      })[0]).toHaveAttribute('aria-selected', 'true');
    });
    await step('End jumps to the last segment', async () => {
      await userEvent.keyboard('{End}');
      await expect(canvas.getAllByRole('tab', {
        name: 'Serial Number'
      })[0]).toHaveAttribute('aria-selected', 'true');
    });
  }
}`,...G.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    children: <TabList scrollable>
                <Tab>Hello</Tab>
                <Tab indication={5}>Why isnt</Tab>
                <Tab>This a terribly</Tab>
                <Tab>Long</Tab>
                <Tab>Tab list</Tab>
                <Tab>Hello</Tab>
                <Tab>Why isnt</Tab>
                <Tab>This a terribly</Tab>
                <Tab>Long</Tab>
                <Tab>Tab list</Tab>
                <Tab>Hello</Tab>
                <Tab>Why isnt</Tab>
                <Tab>This a terribly</Tab>
                <Tab>Long</Tab>
                <Tab>Tab list</Tab>
            </TabList>
  },
  render: args => <StatefulTabs {...args} />
}`,...Y.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    lang: germanScrollLabels,
    tabLabels: ['Übersicht', 'Fahrzeughistorie', 'Fahrerzuordnung', 'Wartungsplan', 'Schadensmeldungen', 'Rechnungen', 'Dokumente', 'Einstellungen']
  },
  render: args => <ScrollableTabs {...args} />
}`,...W.parameters?.docs?.source},description:{story:"`lang` on a `scrollable` `TabList` replaces the accessible names of its two\nscroll buttons. Neither is visible text.",...W.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    lang: japaneseScrollLabels,
    tabLabels: ['概要', '車両履歴', 'ドライバーの割り当て', 'メンテナンス計画', '損傷報告', '請求書', 'ドキュメント', '設定', 'サプライヤー', 'レポート']
  },
  // Out of Chromatic and theme runs: \`ScrollableTranslatedLabels\` already snapshots the
  // translated labels, and this play function checks names and box sizes,
  // which no theme changes.
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  render: ({
    lang,
    ...args
  }) => <FlexStack gap="6">
                <ScrollableTabs {...args} lang={undefined} />
                <ScrollableTabs {...args} lang={lang} />
            </FlexStack>,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const [reference, translated] = canvas.getAllByRole('tablist').map(tablist => tabListRoot(tablist));

    // the scroll buttons mount once the list has measured its overflow
    const [next] = await within(translated).findAllByRole('button', {
      name: japaneseScrollLabels.next
    });
    const prev = within(translated).getAllByRole('button', {
      name: japaneseScrollLabels.prev
    })[0];
    await step('both labels reach the accessibility tree', async () => {
      await expect(next).toBeEnabled();
      await expect(prev).toBeDisabled();
    });
    await step('the defaults hold without lang', async () => {
      await expect(within(reference).getAllByRole('button', {
        name: 'scroll tabs right'
      })[0]).toBeEnabled();
      await expect(within(reference).getAllByRole('button', {
        name: 'scroll tabs left'
      })[0]).toBeDisabled();
    });
    await step('translated labels leave the box unchanged', async () => {
      await expect(boxSize(translated)).toEqual(boxSize(reference));
    });
    await step('the translated button scrolls the list', async () => {
      await userEvent.click(next);
      await waitFor(async () => {
        await expect(prev).toBeEnabled();
      });
      await expect(boxSize(translated)).toEqual(boxSize(reference));
    });
  }
}`,...q.parameters?.docs?.source},description:{story:"The first tab list keeps the English defaults and the second takes its\nlabels from `lang`, so the two boxes can be compared.",...q.parameters?.docs?.description}}};const Ct=["Standard","Pill","WithIndication","WithComplexTab","WithStretch","Minimal","Segmented","SegmentedWithIndication","SegmentedUnevenLabels","SegmentedStretched","SegmentedLayoutTest","SegmentedStretchedLayoutTest","SegmentedTwoLabels","SegmentedInteractionTest","Scrollable","ScrollableTranslatedLabels","ScrollableTranslatedLabelsInteractionTest"];export{U as Minimal,D as Pill,Y as Scrollable,W as ScrollableTranslatedLabels,q as ScrollableTranslatedLabelsInteractionTest,M as Segmented,G as SegmentedInteractionTest,X as SegmentedLayoutTest,I as SegmentedStretched,J as SegmentedStretchedLayoutTest,V as SegmentedTwoLabels,P as SegmentedUnevenLabels,K as SegmentedWithIndication,k as Standard,j as WithComplexTab,H as WithIndication,$ as WithStretch,Ct as __namedExportsOrder,St as default};
