import{a8 as Ce,a2 as Be,r as o,e,n as F,f as ye,a3 as Le,a9 as Pe,B as I,t as fe,aa as Re,c as Ie,b as ke,i as be}from"./iframe-DuyH2foq.js";import{F as me}from"./FlexInline-l6IO_Hzm.js";import{F as ie}from"./FlexStack-CL6RT_JW.js";import{I as ee}from"./Icon-DSyMKCDk.js";import{E as ue}from"./Positioner-DnrPBp6x.js";import{S as _e}from"./StarRating-CcGzmju4.js";import{T as pe}from"./Tooltip-CE79_vV-.js";import{i as Ae}from"./flex-DnBnC7vs.js";import{T as Ne}from"./Text-D1Ys8QTd.js";import{s as We,a as qe,l as Me,b as Ve,i as Fe,c as Oe}from"./TabPanes.css.ts.vanilla-CTATtCVn.js";import{B as he}from"./Button-q8prmgAE.js";import{I as ze}from"./ArrowLeftIcon-BO9pNNPA.js";import{I as De}from"./ArrowRightIcon-B7V_E-NW.js";import{I as He}from"./OttoIcon-BKlquX3Z.js";import{I as je}from"./WarningIcon-BwMMzZx1.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                            */import"./resolveResponsiveProps-C7s117NW.js";/* empty css                            *//* empty css                              *//* empty css                                  */import"./Portal-DgHZB052.js";import"./index-C7eh_tjK.js";import"./index-D5q_nOjT.js";/* empty css                                  */import"./StarIcon-C6GUSH-1.js";import"./StarHalfIcon-D6l1P_SQ.js";import"./Tooltip.css-DiyC1dSf.js";/* empty css                               */import"./useTooltip-CfyBMHVW.js";import"./ProgressSpinner-DNMM6Bsd.js";import"./ProgressSpinner.css-DodHd4Sg.js";import"./Button.css-Db7oCTy3.js";const A=o.createContext(null),O=({id:t,active:a=0,appearance:r="underlined",onChange:l,children:d})=>{const[n,i]=Ce(a,l),m=Be(t??void 0),u=o.useRef(new Map),g=o.useCallback((S,L)=>{L?u.current.set(S,L):u.current.delete(S)},[]),w=o.useCallback(S=>u.current.get(S),[]),v=o.useCallback(()=>u.current.size,[]);return e.createElement(A.Provider,{value:o.useMemo(()=>({id:m,activeIndex:n,appearance:r,onChange:i,registerTab:g,getTab:w,getTabCount:v}),[m,n,r,i,g,w,v])},d)};O.displayName="Tabs";try{A.displayName="TabsContext",A.__docgenInfo={description:"",displayName:"TabsContext",props:{}}}catch{}try{O.displayName="Tabs",O.__docgenInfo={description:"",displayName:"Tabs",props:{id:{defaultValue:null,description:"Custom ID for the tabs container. Auto-generated if not provided.",name:"id",required:!1,type:{name:"string | null"}},active:{defaultValue:{value:"0"},description:"Index of the currently active tab (0-based)",name:"active",required:!1,type:{name:"number"}},appearance:{defaultValue:{value:"underlined"},description:"Visual appearance style for the tabs",name:"appearance",required:!1,type:{name:"enum",value:[{value:'"pill"'},{value:'"minimal"'},{value:'"underlined"'},{value:'"segmented"'}]}},children:{defaultValue:null,description:"Tab navigation and content elements (typically TabList and TabPanes)",name:"children",required:!1,type:{name:"ReactNode"}},onChange:{defaultValue:null,description:"Callback fired when the active tab changes",name:"onChange",required:!1,type:{name:"((index: number) => void)"}}}}}catch{}const ge={next:"scroll tabs right",prev:"scroll tabs left"},$e=new Set(["ArrowRight","ArrowLeft","Home","End"]),Te={ArrowRight:1,ArrowLeft:-1},te=o.createContext(null),h=({children:t,stretch:a,scrollable:r=!1,lang:l,testId:d})=>{F.invariant(!(a&&r),"Tabs: `stretch={true}` and `scrollable={true}` cannot be used at the same time.");const n=o.useRef(null),i=o.useRef(null),m=o.useContext(A);F.invariant(m!==null,"This tablist isnt nested beneath <Tabs />");const{appearance:u,activeIndex:g,onChange:w}=m,v=u==="segmented",S=a??v;F.invariant(!(r&&v),'Tabs: `scrollable={true}` cannot be used with `appearance="segmented"`.');const L=o.Children.map(ye(t),(T,p)=>o.isValidElement(T)?e.createElement(te.Provider,{value:p},T):null),[x,N]=o.useState({start:!1,end:!1}),z=Le(()=>{if(r){const{scrollWidth:T,clientWidth:p,scrollLeft:se}=n.current,P=se>1,C=se<T-p-1;(P!==x.start||C!==x.end)&&N({start:P,end:C})}}),Ee=o.useCallback(()=>{z()},[]),oe=T=>{if(n.current){const p=n.current.scrollLeft+T;Re(n.current,"scrollLeft",p,300)}},ve=()=>oe(-n.current.clientWidth),Se=()=>oe(n.current.clientWidth),xe=o.useCallback(T=>{const p=T.key;if(!i.current||!$e.has(p))return;T.preventDefault();const P=m.getTabCount();if(P===0)return;let C=g??0;p in Te?C=((g??0)+Te[p]+P)%P:p==="Home"?C=0:p==="End"&&(C=P-1),C!==g&&(w?.(C),requestAnimationFrame(()=>{const de=m.getTab(C);de?.focus(),de?.scrollIntoView({block:"nearest",inline:"nearest"})}))},[g,w,m]);o.useEffect(()=>{const T=Pe(n.current),p=()=>{z()};return T.addEventListener("resize",p,{passive:!0}),()=>{T.removeEventListener("resize",p)}},[]),o.useEffect(()=>{z()},[t,z]);const ce=r&&(x.start||x.end);return e.createElement(I,{alignItems:"center",odComponent:"tab-list",testId:d,className:[qe({appearance:u,scroll:r}),S&&v&&We]},ce?e.createElement(he,{minimal:!0,rounded:!0,withDoubleClicks:!0,size:"small",disabled:!x.start,onClick:ve,"aria-label":l?.prev??ge.prev},e.createElement(ee,{icon:ze})):null,e.createElement(I,{ref:n,className:[r&&Me],onScroll:Ee},e.createElement(I,{ref:i,display:S||v?"flex":"block",flexWrap:"nowrap",width:"full",role:"tablist","aria-orientation":"horizontal",onKeyDown:xe,className:fe({noWrap:!0})},L)),ce?e.createElement(he,{minimal:!0,rounded:!0,withDoubleClicks:!0,size:"small",disabled:!x.end,onClick:Se,"aria-label":l?.next??ge.next},e.createElement(ee,{icon:De})):null)};h.displayName="TabList";try{te.displayName="TabListContext",te.__docgenInfo={description:"",displayName:"TabListContext",props:{}}}catch{}try{h.displayName="TabList",h.__docgenInfo={description:"",displayName:"TabList",props:{stretch:{defaultValue:null,description:'Whether tabs stretch to fill the container, every tab the same width.\n\nDefaults to `false`, except on `appearance="segmented"`, where it defaults to\n`true`: segments share the bar evenly and no segment shrinks past its own label,\nso a bar too narrow for its labels scrolls rather than clipping one. Pass\n`stretch={false}` on `segmented` to size each segment to its own label instead,\nso the bar hugs its tabs.\n\nCannot be combined with `scrollable`.',name:"stretch",required:!1,type:{name:"boolean"}},scrollable:{defaultValue:{value:"false"},description:'Enable horizontal scrolling with navigation buttons. Cannot be combined with `stretch`, nor with `appearance="segmented"`.',name:"scrollable",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"The list's `Tab` elements.",name:"children",required:!1,type:{name:"ReactNode"}},lang:{defaultValue:null,description:"Language content override. `next` and `prev` are the accessible names of\nthe scroll buttons a `scrollable` list shows when its tabs overflow.",name:"lang",required:!1,type:{name:"Partial<TabListTextContent>"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const s=o.forwardRef(({children:t,id:a=null,indication:r=null,as:l="button",testId:d},n)=>{const i=o.useContext(A),m=o.useContext(te);F.invariant(i!==null&&m!==null,"This tab pane isnt nested beneath <Tabs /> or <TabPanes />>");const{appearance:u}=i,g=m,w=i.activeIndex===g,v=typeof a=="string"?a:`${i.id}-${g}-tab`,S=o.useCallback(N=>{i.registerTab(g,N??null),typeof n=="function"?n(N):n&&"current"in n&&(n.current=N)},[i,g,n]),L={className:Ie(ke({as:typeof l=="string"?l:"button",display:"inline-flex",justifyContent:"center",backgroundColor:"transparent"}),fe({color:"secondary",noWrap:!0,size:"3",weight:"bold"}),Ve({appearance:u,active:w})),role:"tab","aria-selected":w?"true":"false","data-controls":v,"data-od-component":"tab","data-testid":d,tabIndex:w?void 0:-1,onClick:()=>i.onChange?.(g),ref:S},x=e.createElement("div",{className:Ae({gap:"2",align:"center",justify:"center",noWrap:!0})},e.createElement("span",{className:Fe},t),typeof r=="number"&&e.createElement(Ne,{strong:!0,as:"span",size:"2",align:"center",display:"block",color:w?"reverse":"primary",className:Oe({appearance:u,active:w})},r));return o.isValidElement(l)?o.cloneElement(l,L,x):o.createElement(l,L,x)});s.displayName="Tab";try{s.displayName="Tab",s.__docgenInfo={description:"",displayName:"Tab",props:{children:{defaultValue:null,description:"The tab's label, and any decoration rendered alongside it.",name:"children",required:!1,type:{name:"ReactNode"}},id:{defaultValue:{value:"null"},description:"Custom ID for the tab element. Auto-generated if not provided.",name:"id",required:!1,type:{name:"string"}},as:{defaultValue:{value:"button"},description:"Custom component or element to render the tab as. Defaults to a `button`.",name:"as",required:!1,type:{name:"ReactElement<unknown, string | JSXElementConstructor<any>> | ElementType"}},indication:{defaultValue:{value:"null"},description:"Optional numeric badge displayed after the label.",name:"indication",required:!1,type:{name:"number"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}var Ue="_1e18dwc0",Ke="_15xyz920";const ae=o.createContext(null),y=({renderInactivePanes:t=!1,children:a,paddingTop:r="6",paddingBottom:l="6",testId:d})=>e.createElement(I,{paddingTop:r,paddingBottom:l,className:Ke,odComponent:"tab-panes",testId:d,width:"full"},o.Children.map(ye(a),(n,i)=>e.createElement(ae.Provider,{value:{paneIndex:i,renderInactive:t}},n)));y.displayName="TabPanes";try{ae.displayName="TabPanesContext",ae.__docgenInfo={description:"",displayName:"TabPanesContext",props:{}}}catch{}try{y.displayName="TabPanes",y.__docgenInfo={description:"",displayName:"TabPanes",props:{renderInactivePanes:{defaultValue:{value:"false"},description:"Render tab panels even when visually hidden.",name:"renderInactivePanes",required:!1,type:{name:"boolean"}},children:{defaultValue:null,description:"The `TabPane` elements, one per tab.",name:"children",required:!1,type:{name:"ReactNode"}},paddingBottom:{defaultValue:{value:"6"},description:"",name:"paddingBottom",required:!1,type:{name:"ConditionalStyleWithResponsiveArray<Values<MapLeafNodes<{ '0': string; '1': string; '2': string; '3': string; '4': string; '5': string; '6': string; '7': string; '8': string; '9': string; '10': string; '11': string; '12': string; none: string; }, `var(--${string})`>, { ...; }>, (\"mobile\" | ... 2 more ... | \"largeDes..."}},paddingTop:{defaultValue:{value:"6"},description:"",name:"paddingTop",required:!1,type:{name:"ConditionalStyleWithResponsiveArray<Values<MapLeafNodes<{ '0': string; '1': string; '2': string; '3': string; '4': string; '5': string; '6': string; '7': string; '8': string; '9': string; '10': string; '11': string; '12': string; none: string; }, `var(--${string})`>, { ...; }>, (\"mobile\" | ... 2 more ... | \"largeDes..."}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const c=({children:t,id:a=null,testId:r})=>{const l=o.useContext(ae),d=o.useContext(A);F.invariant(l!==null&&d!==null,"TabPane rendered outside Tabs or TabPanes");const{paneIndex:n,renderInactive:i}=l,m=typeof a=="string"?a:`${d.id}-${n}-tab`,u=d.activeIndex===n;return e.createElement(I,{display:u?void 0:"none","aria-hidden":u?void 0:!0,className:Ue,odComponent:"tab-pane",testId:r,tabIndex:0,role:"tabpanel",id:m,width:"full"},u||i?t:void 0)};c.displayName="TabPane";try{c.displayName="TabPane",c.__docgenInfo={description:"",displayName:"TabPane",props:{id:{defaultValue:{value:"null"},description:"Custom ID for the tab panel element. Auto-generated if not provided.",name:"id",required:!1,type:{name:"string"}},children:{defaultValue:null,description:"The panel's content.",name:"children",required:!1,type:{name:"ReactNode"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:b,fn:Je,userEvent:Z,waitFor:Xe,within:B}=__STORYBOOK_MODULE_TEST__,E=({label:t})=>{const[a,r]=o.useState(be()?.5:Math.random()*5);return o.useEffect(()=>{const l=setInterval(()=>{r(be()?.5:Math.random()*5)},1e3);return()=>{clearInterval(l)}},[]),e.createElement(_e,{rating:a,label:t})},kt={title:"Components/Tabs",component:O,tags:[],decorators:[(t,a)=>e.createElement("div",{style:{maxWidth:a.parameters.wide?"100%":"500px",width:"100%"}},t())],args:{active:0,appearance:"underlined",onChange:Je()},argTypes:{children:{control:{disable:!0}}}},f=t=>{const[a,r]=o.useState(t.active??0);return e.createElement(O,{...t,active:a,onChange:r})},we=t=>{const a=t.closest('[data-od-component="tab-list"]');if(!(a instanceof HTMLElement))throw new Error("tab list root not found");return a},Ge=t=>{const a=t.querySelector("span");if(!a)throw new Error("tab is missing its label span");return Math.round(a.getBoundingClientRect().left-t.getBoundingClientRect().left)},ne=[{label:"A deliberately long label",indication:1},{label:"Medium label",indication:41},{label:"Short",indication:0},{label:"Tiny",indication:17},{label:"Ok",indication:178}],_={args:{children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,null,"Job History"),e.createElement(s,null,"Vehicle History"),e.createElement(s,null,"Driver"),e.createElement(s,null,"Example Rating")),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,"Content B"),e.createElement(c,null,"Content C"),e.createElement(c,null,e.createElement(ie,null,e.createElement(E,{label:"5"}),e.createElement(E,{label:"4"}),e.createElement(E,{label:"3"}),e.createElement(E,{label:"2"}),e.createElement(E,{label:"1"})))))},render:t=>e.createElement(f,{...t})},D={args:{..._.args,appearance:"pill"},render:t=>e.createElement(f,{...t})},H={args:{children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,{indication:2},"Tab 1"),e.createElement(s,{indication:0},"Tab 2")),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,"Content B")))},render:t=>e.createElement(f,{...t})},j={args:{children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,{indication:2},e.createElement(me,{justify:"center"},"Tab 1",e.createElement(pe,{alignment:ue.BOTTOM,label:"This tab is a winner"},e.createElement(I,null,e.createElement(ee,{icon:He}))))),e.createElement(s,null,e.createElement(me,{justify:"center"},"Tab 2",e.createElement(pe,{alignment:ue.BOTTOM,label:"This tab is less awesome"},e.createElement(I,null,e.createElement(ee,{icon:je})))))),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,"Content B")))},render:t=>e.createElement(f,{...t})},$={args:{children:e.createElement(e.Fragment,null,e.createElement(h,{stretch:!0},e.createElement(s,null,"Tab 1"),e.createElement(s,null,"Tab 2")),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,e.createElement(ie,null,e.createElement(E,{label:"5"}),e.createElement(E,{label:"4"}),e.createElement(E,{label:"3"}),e.createElement(E,{label:"2"}),e.createElement(E,{label:"1"})))))},render:t=>e.createElement(f,{...t})},U={args:{..._.args,appearance:"minimal"},render:t=>e.createElement(f,{...t})},V={args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,null,"Registration"),e.createElement(s,null,"VIN"),e.createElement(s,null,"Serial Number")),e.createElement(y,null,e.createElement(c,null,"Search by registration"),e.createElement(c,null,"Search by VIN"),e.createElement(c,null,"Search by serial number")))},render:t=>e.createElement(f,{...t})},K={args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,{indication:3},"Open"),e.createElement(s,{indication:12},"In Progress"),e.createElement(s,null,"Closed")),e.createElement(y,null,e.createElement(c,null,"Content A"),e.createElement(c,null,"Content B"),e.createElement(c,null,"Content C")))},render:t=>e.createElement(f,{...t})},R={args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,{stretch:!1},ne.map(({label:t,indication:a})=>e.createElement(s,{key:t,indication:a},t))),e.createElement(y,null,ne.map(({label:t})=>e.createElement(c,{key:t},t))))},parameters:{wide:!0},render:t=>e.createElement(f,{...t})},k={...R,args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,null,ne.map(({label:t,indication:a})=>e.createElement(s,{key:t,indication:a},t))),e.createElement(y,null,ne.map(({label:t})=>e.createElement(c,{key:t},t))))}},J={...R,tags:["test","!autodocs","skip-themes"],parameters:{wide:!0,chromatic:{disableSnapshot:!0}},play:async({canvasElement:t,step:a})=>{const r=B(t),l=r.getAllByRole("tab"),d=r.getByRole("tablist");await a("every segment insets its label equally",async()=>{const n=l.map(i=>Ge(i));for(const i of n)await b(i).toBe(n[0])}),await a("segments size to their own label",async()=>{const n=l.map(i=>Math.round(i.getBoundingClientRect().width));await b(Math.max(...n)).toBe(n[0]),await b(Math.min(...n)).toBeLessThan(Math.max(...n))}),await a("the bar hugs its tabs",async()=>{await b(d.getBoundingClientRect().width).toBeLessThan(t.getBoundingClientRect().width)}),await a("the bar is 40px tall",async()=>{await b(Math.round(d.getBoundingClientRect().height)).toBe(40)}),await a("every tab stays reachable when too narrow",async()=>{const n=we(d),i=n.parentElement,m=i.style.width;i.style.width="320px",await b(getComputedStyle(n).overflowX).toBe("auto"),await b(n.scrollWidth).toBeGreaterThan(n.clientWidth),i.style.width=m})}},X={...k,tags:["test","!autodocs","skip-themes"],parameters:{wide:!0,chromatic:{disableSnapshot:!0}},play:async({canvasElement:t,step:a})=>{const r=B(t),l=r.getAllByRole("tab"),d=r.getByRole("tablist");await a("the bar fills its container",async()=>{await b(Math.round(d.getBoundingClientRect().width)).toBe(Math.round(t.getBoundingClientRect().width))}),await a("every segment takes the same width",async()=>{const n=l.map(i=>Math.round(i.getBoundingClientRect().width));await b(Math.max(...n)-Math.min(...n)).toBeLessThanOrEqual(1)}),await a("no segment clips its label",async()=>{for(const n of l)await b(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth+1)})}},W={args:{appearance:"segmented",children:e.createElement(e.Fragment,null,e.createElement(h,null,e.createElement(s,null,"Open"),e.createElement(s,null,"Closed")),e.createElement(y,null,e.createElement(c,null,"Open bookings"),e.createElement(c,null,"Closed bookings")))},render:t=>e.createElement(f,{...t})},G={...V,tags:["!autodocs","skip-themes"],play:async({canvasElement:t,step:a})=>{const r=B(t),l=r.getAllByRole("tab");await a("first segment is selected by default",async()=>{await b(l[0]).toHaveAttribute("aria-selected","true"),await b(l[1]).toHaveAttribute("aria-selected","false")}),await a("clicking a segment selects it",async()=>{await Z.click(l[2]),await b(r.getAllByRole("tab",{name:"Serial Number"})[0]).toHaveAttribute("aria-selected","true")}),await a("ArrowRight wraps to the first segment",async()=>{await Z.keyboard("{ArrowRight}"),await b(r.getAllByRole("tab",{name:"Registration"})[0]).toHaveAttribute("aria-selected","true")}),await a("End jumps to the last segment",async()=>{await Z.keyboard("{End}"),await b(r.getAllByRole("tab",{name:"Serial Number"})[0]).toHaveAttribute("aria-selected","true")})}},Y={args:{children:e.createElement(h,{scrollable:!0},e.createElement(s,null,"Hello"),e.createElement(s,{indication:5},"Why isnt"),e.createElement(s,null,"This a terribly"),e.createElement(s,null,"Long"),e.createElement(s,null,"Tab list"),e.createElement(s,null,"Hello"),e.createElement(s,null,"Why isnt"),e.createElement(s,null,"This a terribly"),e.createElement(s,null,"Long"),e.createElement(s,null,"Tab list"),e.createElement(s,null,"Hello"),e.createElement(s,null,"Why isnt"),e.createElement(s,null,"This a terribly"),e.createElement(s,null,"Long"),e.createElement(s,null,"Tab list"))},render:t=>e.createElement(f,{...t})},le=({lang:t,tabLabels:a,...r})=>e.createElement(f,{...r},e.createElement(h,{scrollable:!0,lang:t},a.map(l=>e.createElement(s,{key:l},l)))),Ye={next:"Registerkarten nach rechts scrollen",prev:"Registerkarten nach links scrollen"},re={next:"タブを右にスクロール",prev:"タブを左にスクロール"},Q=t=>{const{width:a,height:r}=t.getBoundingClientRect();return{width:a,height:r}},q={args:{lang:Ye,tabLabels:["Übersicht","Fahrzeughistorie","Fahrerzuordnung","Wartungsplan","Schadensmeldungen","Rechnungen","Dokumente","Einstellungen"]},render:t=>e.createElement(le,{...t})},M={args:{lang:re,tabLabels:["概要","車両履歴","ドライバーの割り当て","メンテナンス計画","損傷報告","請求書","ドキュメント","設定","サプライヤー","レポート"]},tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},render:({lang:t,...a})=>e.createElement(ie,{gap:"6"},e.createElement(le,{...a,lang:void 0}),e.createElement(le,{...a,lang:t})),play:async({canvasElement:t,step:a})=>{const r=B(t),[l,d]=r.getAllByRole("tablist").map(m=>we(m)),[n]=await B(d).findAllByRole("button",{name:re.next}),i=B(d).getAllByRole("button",{name:re.prev})[0];await a("both labels reach the accessibility tree",async()=>{await b(n).toBeEnabled(),await b(i).toBeDisabled()}),await a("the defaults hold without lang",async()=>{await b(B(l).getAllByRole("button",{name:"scroll tabs right"})[0]).toBeEnabled(),await b(B(l).getAllByRole("button",{name:"scroll tabs left"})[0]).toBeDisabled()}),await a("translated labels leave the box unchanged",async()=>{await b(Q(d)).toEqual(Q(l))}),await a("the translated button scrolls the list",async()=>{await Z.click(n),await Xe(async()=>{await b(i).toBeEnabled()}),await b(Q(d)).toEqual(Q(l))})}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source},description:{story:`\`stretch={false}\` sizes each segment to its own label, so every segment keeps the same
horizontal padding and the bar hugs its tabs rather than filling the container. Labels
of deliberately uneven length show it: no segment is squeezed to fit an equal share,
and none is clipped.`,...R.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:`The default: the bar fills its container and every segment takes the same width, so the
group reads as one control whatever the labels say. No segment shrinks past its own
label, so nothing is clipped — a bar too narrow for its labels scrolls instead.`,...k.parameters?.docs?.description}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`Two short labels, stretched as segmented bars are by default: both segments fill the
container at the same width rather than shrinking to their text.`,...W.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    lang: germanScrollLabels,
    tabLabels: ['Übersicht', 'Fahrzeughistorie', 'Fahrerzuordnung', 'Wartungsplan', 'Schadensmeldungen', 'Rechnungen', 'Dokumente', 'Einstellungen']
  },
  render: args => <ScrollableTabs {...args} />
}`,...q.parameters?.docs?.source},description:{story:"`lang` on a `scrollable` `TabList` replaces the accessible names of its two\nscroll buttons. Neither is visible text.",...q.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:"The first tab list keeps the English defaults and the second takes its\nlabels from `lang`, so the two boxes can be compared.",...M.parameters?.docs?.description}}};const _t=["Standard","Pill","WithIndication","WithComplexTab","WithStretch","Minimal","Segmented","SegmentedWithIndication","SegmentedUnevenLabels","SegmentedStretched","SegmentedLayoutTest","SegmentedStretchedLayoutTest","SegmentedTwoLabels","SegmentedInteractionTest","Scrollable","ScrollableTranslatedLabels","ScrollableTranslatedLabelsInteractionTest"];export{U as Minimal,D as Pill,Y as Scrollable,q as ScrollableTranslatedLabels,M as ScrollableTranslatedLabelsInteractionTest,V as Segmented,G as SegmentedInteractionTest,J as SegmentedLayoutTest,k as SegmentedStretched,X as SegmentedStretchedLayoutTest,W as SegmentedTwoLabels,R as SegmentedUnevenLabels,K as SegmentedWithIndication,_ as Standard,j as WithComplexTab,H as WithIndication,$ as WithStretch,_t as __namedExportsOrder,kt as default};
