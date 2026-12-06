import{F as de,r as Z,u as re,m as ue,e as s,B as A,S as V,H as ge}from"./iframe-VLuEmVV3.js";import{B as $}from"./Button-Buk2dZAu.js";import{T as G}from"./Text-DgW6P3tK.js";import{T as he}from"./TextLink-FyX0rIf_.js";import{I as me}from"./Icon-DqRmO4ul.js";import{P as pe}from"./ProgressSpinner-CBFs4HTD.js";import{V as we}from"./VisuallyHidden-Dz5_uvZc.js";/* empty css                              */import{I as be}from"./XIcon-DVzBdy0v.js";import{I as fe}from"./CheckIcon-mngERwbF.js";import"./preload-helper-PPVm8Dsz.js";import"./TextLink.css-C8LqJEON.js";import"./resolveResponsiveProps-Dg-__JCg.js";var ye="_1b8l0vv0",ve="_1b8l0vv1",Se="_1b8l0vv2",xe=de({defaultClassName:"_1b8l0vv4",variantClassNames:{status:{complete:"_1b8l0vv5",inProgress:"_1b8l0vv6",waiting:"_1b8l0vv7",error:"_1b8l0vv8"},entering:{true:"_1b8l0vv9",false:"_1b8l0vva"}},defaultVariants:{},compoundVariants:[]}),Be="_1b8l0vvb",Ae="_1b8l0vvc",Ee="_1b8l0vvd";const Te={complete:fe,error:be},E=({status:t,label:r,detail:i,statusLabel:o,testId:n})=>{const[l]=Z.useState(t),[g,p]=Z.useState(!1);!g&&t!==l&&p(!0);const c=Te[t],{Component:w,componentProps:b}=re({as:"li","aria-atomic":!0,className:ve,odComponent:"stage-status-item",testId:n,...ue({status:t})});return s.createElement(w,{...b},s.createElement("div",{"aria-hidden":!0,className:Se},s.createElement("span",{className:xe({entering:g,status:t}),key:t},t==="inProgress"?s.createElement(pe,{colour:"light"}):null,c?s.createElement(me,{className:t==="complete"?Be:void 0,icon:c,size:"small"}):null)),s.createElement(G,{breakWord:!0,className:Ae,color:t==="waiting"?"secondary":"primary",display:"block",size:"4",weight:"medium"},r),s.createElement(we,{as:"span"},o),s.createElement(G,{breakWord:!0,className:Ee,color:t==="error"?"alertText":"secondary",display:"block",size:"3"},i))};E.displayName="StageStatusItem";try{E.displayName="StageStatusItem",E.__docgenInfo={description:`One stage in a \`StageStatusList\`: its status marker, its name and an
optional line of detail. A rail joins it to the stage after it, and fills
once the stage is complete.

The marker is decorative. The status reaches assistive technology as
\`statusLabel\`, in words, so meaning never rests on the marker's colour or
shape alone.

The stage is atomic for assistive technology, so that a change to any of
its text is read out as the whole stage — label, status, then detail — and
a listener hears which stage moved on and not a bare "Complete".`,displayName:"StageStatusItem",props:{status:{defaultValue:null,description:"Where the stage is up to. It picks the marker: a tinted tick for\n`complete`, Overdrive's `ProgressSpinner` on a solid disc for\n`inProgress`, a hollow ring for `waiting` and a solid cross for\n`error`. A stage still `waiting` is set in the secondary text colour.",name:"status",required:!0,type:{name:"enum",value:[{value:'"complete"'},{value:'"error"'},{value:'"waiting"'},{value:'"inProgress"'}]}},label:{defaultValue:null,description:`The stage's name. It wraps onto more lines when it is too long for the
row.`,name:"label",required:!0,type:{name:"ReactNode"}},detail:{defaultValue:null,description:`A secondary line under the label, such as a count or what went wrong.
One line is always reserved for it, so a short detail that arrives with
a change of status moves nothing. A detail longer than one line wraps
and makes the stage taller, so keep it short where the list must not
move. Format numbers before passing them in, for example with
\`Intl.NumberFormat\`.

A change to the detail is announced along with the rest of the stage,
so do not use it for text that ticks, such as a running count.`,name:"detail",required:!1,type:{name:"ReactNode"}},statusLabel:{defaultValue:null,description:`The status in words, for example the translated equivalent of
"Complete" or "In progress". It is not drawn: it is the text assistive
technology reads in place of the marker, and what is announced, after the
label, when the status changes.`,name:"statusLabel",required:!0,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const S=({"aria-label":t,children:r,testId:i})=>{const{Component:o,componentProps:n}=re({as:"ol","aria-label":t,"aria-live":"polite",className:ye,odComponent:"stage-status-list",role:"list",testId:i});return s.createElement(o,{...n},r)};S.displayName="StageStatusList";try{S.displayName="StageStatusList",S.__docgenInfo={description:`A vertical list of named stages, each complete, in progress, waiting or
failed — the steps of a job the user is waiting on.

The list is presentational. The caller owns the job, each stage's status
and every word, so nothing here needs translating.

It reads as a sequence. A rail joins each stage to the next and fills as
stages complete, and a stage still waiting is quieter than the rest.

It is built to stay put. Every stage has a fixed marker box, the four status
markers share that one box, and a line is reserved for the detail, so the
list does not move as its stages progress.

For assistive technology it is an ordered list named by \`aria-label\`, and a
polite live region. Each stage is atomic, so that a change to it is meant
to be read out as the whole stage — its label, its status in words, then its
detail — and the list as first drawn is not meant to be announced. How each
screen reader voices this varies.`,displayName:"StageStatusList",props:{"aria-label":{defaultValue:null,description:`The list's accessible name, for example the translated equivalent of
"Import progress". It tells a screen reader user what the stages belong
to.`,name:"aria-label",required:!0,type:{name:"string"}},children:{defaultValue:null,description:"The stages, in order, as `StageStatusItem` elements. Draw the list with\nall its stages, give each a stable `key` and change its props in place:\na stage added later, or taken out and put back, is announced as new.",name:"children",required:!0,type:{name:"ReactNode"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:a,waitFor:Pe,within:m}=__STORYBOOK_MODULE_TEST__,Oe=`
\`StageStatusList\` is a vertical list of named stages, each complete, in
progress, waiting or failed — the steps of a job the user is waiting on, such
as an import. Each stage is a \`StageStatusItem\`.

Use it for a job that runs on its own. For a person's place in a flow they step
through themselves, use \`StepProgress\`.

> ⚠️ **It is presentational.** The caller owns the job, each stage's status and
> every word on screen. Nothing in it needs translating, and nothing in it
> runs the job.

**It reads as a sequence.** A rail joins each stage to the next and fills as
stages complete. The stage under way carries the strongest marker, and a stage
still waiting is set quieter than the rest, so the eye lands on where the job
is up to.

**It stays put.** Every stage has a fixed marker box, and the four status
markers share it. One line is always reserved for \`detail\`, so a short detail that
arrives with a change of status moves nothing. A label or a detail too long for
one line wraps rather than being cut, so nothing is lost in a long translation;
a detail that wraps does make its stage taller, so keep it short where the list
must not move.

**After a failure.** The stages after a failed one stay \`waiting\`: the list
does not know whether the job goes on. Say what happens next in the copy
around it.

**Copy.** Pass \`statusLabel\` for every stage. It is not drawn: it is the
status in words for assistive technology, so meaning never rests on the
marker's colour or shape. Format numbers in \`detail\` before passing them in, for
example with \`Intl.NumberFormat\`.

**Assistive technology.** The list is an ordered list named by \`aria-label\`,
and a polite live region. Each stage is atomic, so a change to it is meant to
be read out as the whole stage — its label, its status, then its detail — so a
listener hears which stage moved on. The list is not meant to be announced when
it is first drawn. How each screen reader voices this varies.
Draw the list with all its stages, keep each stage's \`key\` stable and change
its props in place: a stage added later is announced as new. Do not put text
that ticks, such as a running count, in \`detail\`: every change to it is
announced.

**Markers.** The stage under way and a failed stage are solid, so they are read
first: the in-progress stage shows Overdrive's \`ProgressSpinner\` on a dark
disc, a failed one a cross. A finished stage is a green ring with a tick and a
waiting one a hollow grey ring. The list is drawn for light surfaces. A marker that replaces another fades and
scales in, and the rail grows down from a stage as it completes. Both are
skipped under reduced motion.
`,y=(t,r="en-AU")=>new Intl.NumberFormat(r).format(t),e={list:"Import progress",status:{complete:"Complete",inProgress:"In progress",waiting:"Waiting",error:"Failed"},upload:"Uploading your file",read:"Reading vehicles",match:"Matching service history",build:"Building your fleet",uploaded:"fleet-vehicles-2026.csv",found:`${y(1240)} vehicles found`,matching:"This can take a minute",unreadable:`${y(37)} rows could not be read`,ready:"Your fleet is ready"},f=(t,r=e.status)=>t.map((i,o)=>s.createElement(E,{...i,key:o,statusLabel:r[i.status]})),X=["test","!autodocs","skip-themes"],Ce='[data-od-component="stage-status-item"]',J='[data-od-component="icon"]',K='[data-od-component="progress-spinner"]',oe='[aria-hidden="true"]',ke="a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]",v=t=>({markerBox:t.children[0],label:t.children[1],status:t.children[2],detail:t.children[3]}),Xe={title:"Primitives/Indicators/Stage Status List",component:S,subcomponents:{StageStatusItem:E},tags:["new"],parameters:{docs:{description:{component:Oe}}},args:{"aria-label":e.list,children:f([{status:"complete",label:e.upload,detail:e.uploaded},{status:"complete",label:e.read,detail:e.found},{status:"inProgress",label:e.match,detail:e.matching},{status:"waiting",label:e.build}])},argTypes:{children:{control:!1},testId:{table:{disable:!0}}}},P={},O={args:{children:f([{status:"waiting",label:e.upload},{status:"waiting",label:e.read},{status:"waiting",label:e.match},{status:"waiting",label:e.build}])}},C={args:{children:f([{status:"inProgress",label:e.upload,detail:e.uploaded},{status:"waiting",label:e.read},{status:"waiting",label:e.match},{status:"waiting",label:e.build}])}},k={args:{children:f([{status:"complete",label:e.upload,detail:e.uploaded},{status:"complete",label:e.read,detail:e.found},{status:"complete",label:e.match},{status:"complete",label:e.build,detail:e.ready}])}},N={args:{children:f([{status:"complete",label:e.upload,detail:e.uploaded},{status:"error",label:e.read,detail:e.unreadable},{status:"waiting",label:e.match},{status:"waiting",label:e.build}])}},I={args:{children:f([{status:"complete",label:e.upload,detail:e.uploaded},{status:"error",label:e.read,detail:e.unreadable},{status:"inProgress",label:e.match,detail:e.matching},{status:"waiting",label:e.build}])}},ee=({title:t,description:r,footer:i,children:o})=>s.createElement(A,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",padding:"5"},s.createElement(V,{space:"5"},s.createElement(V,{space:"1"},s.createElement(ge,{as:"h2",size:"4"},t),s.createElement(G,{as:"p",color:"secondary",size:"3"},r)),o,s.createElement(A,{display:"flex",flexWrap:"wrap",gap:"2"},i))),L={render:t=>s.createElement(A,{maxWidth:"small"},s.createElement(V,{space:"4"},s.createElement(ee,{description:"You can leave this page. We will email you when it is done.",footer:s.createElement($,{size:"small"},"Cancel import"),title:"Importing your fleet"},s.createElement(S,{...t})),s.createElement(ee,{description:"Nothing was imported. Fix the file and try again.",footer:s.createElement(s.Fragment,null,s.createElement($,{size:"small"},"Try again"),s.createElement($,{minimal:!0,size:"small"},"Choose another file")),title:"Import stopped"},s.createElement(S,{"aria-label":t["aria-label"]},f([{status:"complete",label:e.upload,detail:e.uploaded},{status:"error",label:e.read,detail:e.unreadable},{status:"waiting",label:e.match},{status:"waiting",label:e.build}])))))},_={args:{children:f([{status:"complete",label:e.upload},{status:"error",label:e.read},{status:"inProgress",label:e.match},{status:"waiting",label:e.build}])}},Y={args:{children:s.createElement(E,{label:e.upload,status:"inProgress",statusLabel:e.status.inProgress})}},R={args:{children:f([{status:"complete",label:e.upload,detail:"fleet-vehicles-export-2026-11-30-final-reviewed-by-operations.csv"},{status:"complete",label:"Checking the file format",detail:"CSV, 14 columns"},{status:"complete",label:e.read,detail:e.found},{status:"error",label:"Matching registrations",detail:s.createElement(s.Fragment,null,y(42)," registrations were not recognised."," ",s.createElement(he,{href:"#rows",size:"3",variant:"secondary",weight:"normal"},"Download the rows"))},{status:"inProgress",label:e.match,detail:e.matching},{status:"inProgress",label:"Assigning drivers",detail:"From your driver list"},{status:"waiting",label:"Setting cost centres"},{status:"waiting",label:"Applying fleet policies"},{status:"waiting",label:e.build},{status:"waiting",label:"Sending your summary",detail:"To the fleet manager"}])}},q={decorators:[t=>s.createElement(A,{backgroundColor:"emphasisInactive",padding:"5"},s.createElement(t,null))]},Ne={complete:"Abgeschlossen",inProgress:"Wird ausgeführt",waiting:"Ausstehend",error:"Fehlgeschlagen"},Ie=[{status:"complete",label:"Die hochgeladene Fahrzeugbestandsübersicht des Geschäftsjahres 2026 wird vollständig eingelesen und auf fehlende Pflichtangaben geprüft",detail:`${y(1240,"de-DE")} Fahrzeuge wurden gefunden und der Fuhrparkleitung sowie der Buchhaltung zur abschließenden Prüfung bereitgestellt`},{status:"inProgress",label:"Kraftfahrzeughaftpflichtversicherungsbestätigungsnummernüberprüfungsverfahren",detail:"Die Versicherungsbestätigungsnummern werden mit den Angaben der Zulassungsstelle abgeglichen. Das kann einige Minuten dauern."},{status:"waiting",label:"Zuordnung der Wartungshistorie und der Kilometerstände zu den einzelnen Fahrzeugen aller Niederlassungen"},{status:"error",label:"Abgleich der Kostenstellen mit den Angaben der Buchhaltung",detail:`${y(37,"de-DE")} Zeilen konnten keiner Kostenstelle zugeordnet werden. Bitte prüfen Sie die Datei und laden Sie sie erneut hoch.`}],Le={complete:"完了",inProgress:"進行中",waiting:"待機中",error:"失敗"},_e=[{status:"complete",label:"アップロードされた2026年度の車両管理台帳を読み込み、すべての必須項目が正しく入力されていることを確認しています",detail:`${y(1240,"ja-JP")}件の車両データを確認し、経理部および車両管理責任者による最終確認のために共有しました`},{status:"inProgress",label:"自動車損害賠償責任保険の証明書番号を登録情報と照合しています",detail:"照合には数分かかることがあります。このページを開いたままお待ちください。完了すると次の手順に自動的に進みます。"},{status:"waiting",label:"全営業所の各車両に整備履歴と走行距離の記録を割り当てます"},{status:"error",label:"原価センターを経理部の登録内容と照合できませんでした",detail:`${y(37,"ja-JP")}行を原価センターに割り当てられませんでした。ファイルを確認して、もう一度アップロードしてください。`}],le=async({canvasElement:t,step:r})=>{const i=m(t).getAllByRole("list")[0],o=m(i).getAllByRole("listitem");await r("keeps every stage inside the list",async()=>{await a(i.scrollWidth).toBeLessThanOrEqual(i.clientWidth);for(const n of o){const{right:l}=n.getBoundingClientRect();await a(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth);for(const g of Object.values(v(n)))await a(g.getBoundingClientRect().right).toBeLessThanOrEqual(l)}}),await r("wraps a long label instead of cutting it",async()=>{const{label:n}=v(o[0]),l=Number.parseFloat(getComputedStyle(n).lineHeight);await a(n.getBoundingClientRect().height).toBeGreaterThan(l),await a(n.scrollWidth).toBeLessThanOrEqual(n.clientWidth)}),await r("keeps every marker box the same size and place",async()=>{const n=o.map(l=>v(l).markerBox.getBoundingClientRect());for(const l of n)await a(l.width).toBe(n[0].width),await a(l.height).toBe(n[0].height),await a(l.x).toBe(n[0].x)})},H={decorators:[t=>s.createElement(A,{maxWidth:"small"},t())],args:{"aria-label":"Importfortschritt",children:f(Ie,Ne)},play:le},D={decorators:[t=>s.createElement(A,{maxWidth:"small"},t())],args:{"aria-label":"インポートの進行状況",children:f(_e,Le)},play:le},Ye={complete:"انجام شد",inProgress:"در حال انجام",waiting:"در انتظار",error:"ناموفق"},F={decorators:[t=>s.createElement("div",{dir:"rtl"},s.createElement(t,null))],args:{"aria-label":"روند ورود اطلاعات",children:f([{status:"complete",label:"بارگذاری فایل",detail:e.uploaded},{status:"complete",label:"خواندن خودروها",detail:`${y(1240,"fa")} خودرو پیدا شد`},{status:"inProgress",label:"تطبیق سوابق سرویس",detail:"ممکن است یک دقیقه طول بکشد"},{status:"waiting",label:"ساخت ناوگان"}],Ye)}},U="Next state",te="matrix(1, 0, 0, 1, 0, 0)",ae="matrix(1, 0, 0, 0, 0, 0)",B=t=>getComputedStyle(v(t).label).color,se=t=>getComputedStyle(t,"::before"),z=t=>getComputedStyle(t,"::after"),Q=({label:t,snapshots:r})=>{const[i,o]=Z.useState(0),{name:n,stages:l}=r[i];return s.createElement(V,{space:"4"},s.createElement(S,{"aria-label":t},f(l)),s.createElement($,{onClick:()=>o(g=>(g+1)%r.length),size:"small",withDoubleClicks:!0},U),s.createElement(G,{as:"p"},n))},Re=[{name:"reading",stages:[{status:"complete",label:e.upload,detail:e.uploaded},{status:"inProgress",label:e.read},{status:"waiting",label:e.match},{status:"error",label:e.build,detail:e.unreadable}]},{name:"read",stages:[{status:"complete",label:e.upload,detail:e.uploaded},{status:"complete",label:e.read,detail:e.found},{status:"waiting",label:e.match},{status:"error",label:e.build,detail:e.unreadable}]}],W={tags:X,render:t=>s.createElement(Q,{label:t["aria-label"],snapshots:Re}),play:async({args:t,canvasElement:r,step:i,userEvent:o})=>{const n=m(r),l=n.getAllByRole("list",{name:t["aria-label"]})[0],g=m(l).getAllByRole("listitem"),[p,c,w,b]=g;await i("is an ordered list of the stages",async()=>{await a(l.tagName).toBe("OL"),await a(g).toHaveLength(4)}),await i("says each status in words",async()=>{const d=[e.status.complete,e.status.inProgress,e.status.waiting,e.status.error];for(const[u,x]of g.entries()){const[T]=m(x).getAllByText(d[u]);await a(T).toBeVisible(),await a(T.closest(oe)).toBeNull(),await a(T.getBoundingClientRect().width).toBeLessThanOrEqual(1)}}),await i("reads a stage as label, status, then detail",async()=>{await a(p.textContent).toBe(`${e.upload}${e.status.complete}${e.uploaded}`)}),await i("hides the markers from assistive technology",async()=>{for(const d of g){const{markerBox:u}=v(d);await a(u).toHaveAttribute("aria-hidden","true"),await a(u.firstElementChild).not.toBeNull(),await a(m(d).queryAllByRole("img")).toHaveLength(0)}}),await i("is a polite live region whose stages are atomic",async()=>{await a(l).toHaveAttribute("aria-live","polite");for(const d of g)await a(d).toHaveAttribute("aria-atomic","true")}),await i("shows a progress spinner for the in-progress stage only",async()=>{await a(c.querySelector(K)).not.toBeNull(),await a(c.querySelector(J)).toBeNull();for(const d of[p,b])await a(d.querySelector(K)).toBeNull(),await a(d.querySelector(J)).not.toBeNull();await a(w.querySelector(K)).toBeNull(),await a(w.querySelector(J)).toBeNull()}),await i("sets a waiting stage quieter than the rest",async()=>{await a(B(w)).not.toBe(B(p)),await a(B(c)).toBe(B(p)),await a(B(b)).toBe(B(p))}),await i("joins each stage to the next, and fills the rail below a complete one",async()=>{for(const d of[p,c,w])await a(se(d).display).not.toBe("none");await a(se(b).display).toBe("none"),await a(z(b).display).toBe("none"),await a(z(p).transform).toBe(te),await a(z(c).transform).toBe(ae),await a(z(w).transform).toBe(ae)}),await i("holds nothing that takes focus",async()=>{await a(l.querySelectorAll(ke)).toHaveLength(0)}),await i("changes a status in place",async()=>{await o.click(n.getAllByRole("button",{name:U})[0]),await a(m(c).getAllByText(e.status.complete)[0]).toBeInTheDocument(),await a(c).toHaveAttribute("data-status","complete"),await a(m(c).getAllByText(e.found)[0]).toBeVisible(),await a(m(l).getAllByRole("listitem")[1]).toBe(c),await Pe(()=>a(getComputedStyle(c,"::after").transform).toBe(te))})}},qe=[e.upload,e.read,e.match,e.build],h=(...t)=>t.map(([r,i],o)=>({status:r,label:qe[o],detail:i})),ne=[{name:"all waiting",stages:h(["waiting"],["waiting"],["waiting"],["waiting"])},{name:"first in progress",stages:h(["inProgress"],["waiting"],["waiting"],["waiting"])},{name:"a detail arrives",stages:h(["inProgress",e.uploaded],["waiting"],["waiting"],["waiting"])},{name:"first complete",stages:h(["complete",e.uploaded],["inProgress"],["waiting"],["waiting"])},{name:"second failed",stages:h(["complete",e.uploaded],["error",e.unreadable],["waiting"],["waiting"])},{name:"second retried",stages:h(["complete",e.uploaded],["inProgress"],["waiting"],["waiting"])},{name:"third in progress",stages:h(["complete",e.uploaded],["complete",e.found],["inProgress",e.matching],["waiting"])},{name:"all complete",stages:h(["complete",e.uploaded],["complete",e.found],["complete"],["complete",e.ready])},{name:"every status with a detail",stages:h(["error",e.unreadable],["waiting",e.matching],["inProgress",e.found],["complete",e.ready])},{name:"third failed",stages:h(["complete",e.uploaded],["complete",e.found],["error",e.unreadable],["inProgress"])},{name:"fourth failed",stages:h(["complete",e.uploaded],["complete",e.found],["complete"],["error",e.unreadable])},{name:"all complete, no details",stages:h(["complete"],["complete"],["complete"],["complete"])}],ie=t=>{const{x:r,y:i,width:o,height:n}=t.getBoundingClientRect();return{x:r,y:i,width:o,height:n}},M={tags:X,render:t=>s.createElement(Q,{label:t["aria-label"],snapshots:ne}),play:async({canvasElement:t,step:r,userEvent:i})=>{const o=m(t),n=o.getAllByRole("list")[0],l=o.getAllByRole("button",{name:U})[0],g=()=>{const c=m(n).getAllByRole("listitem");return[n,...c,...c.flatMap(w=>{const{markerBox:b,label:d,detail:u}=v(w);return[b,d,u]})]},p=g().map(c=>ie(c));await r("reserves the detail line while it is empty",async()=>{const{detail:c}=v(m(n).getAllByRole("listitem")[0]);await a(c).toBeEmptyDOMElement(),await a(c.getBoundingClientRect().height).toBeGreaterThan(0)});for(const{name:c}of ne.slice(1))await r(`holds its box: ${c}`,async()=>{await i.click(l);const[w]=await o.findAllByText(c);await a(w).toBeVisible(),await a(g().map(b=>ie(b))).toEqual(p)})}},He=[{name:"uploading",stages:h(["inProgress"],["waiting"],["waiting"],["waiting"])},{name:"uploaded",stages:h(["complete"],["waiting"],["waiting"],["waiting"])},{name:"reading",stages:h(["complete"],["inProgress"],["waiting"],["waiting"])},{name:"matching",stages:h(["complete"],["complete"],["inProgress"],["waiting"])},{name:"matching failed",stages:h(["complete"],["complete"],["error",e.unreadable],["waiting"])}],j={tags:X,render:t=>s.createElement(Q,{label:t["aria-label"],snapshots:He}),play:async({canvasElement:t,step:r,userEvent:i})=>{const o=m(t),n=o.getAllByRole("list")[0],l=m(n).getAllByRole("listitem"),g=o.getAllByRole("button",{name:U})[0],p=[],c=new MutationObserver(d=>{p.push(...d)});c.observe(n,{characterData:!0,childList:!0,subtree:!0});const w=()=>{p.push(...c.takeRecords());const d=p.map(({target:u})=>u instanceof Element?u:u.parentElement).filter(u=>u!==null&&u.closest(oe)===null);return p.length=0,d.map(u=>l.indexOf(u.closest(Ce))).sort((u,x)=>u-x)},b=async d=>{await i.click(g);const[u]=await o.findAllByText(d);await a(u).toBeVisible();const x=m(n).getAllByRole("listitem");await a(o.getAllByRole("list")[0]).toBe(n),await a(x).toHaveLength(l.length);for(const[T,ce]of l.entries())await a(x[T]).toBe(ce)};try{await r("changes one piece of text when a stage completes",async()=>{await b("uploaded"),await a(w()).toEqual([0]),await a(m(l[0]).getAllByText(e.status.complete)).toHaveLength(1)}),await r("changes one piece of text when a stage starts",async()=>{await b("reading"),await a(w()).toEqual([1]),await a(m(l[1]).getAllByText(e.status.inProgress)).toHaveLength(1)}),await r("changes each stage once when one completes as the next starts",async()=>{await b("matching"),await a(w()).toEqual([1,2])}),await r("keeps a failure and its detail inside the one stage",async()=>{await b("matching failed"),await a(w()).toEqual([2,2]),await a(l[2].textContent).toBe(`${e.match}${e.status.error}${e.unreadable}`)})}finally{c.disconnect()}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:"{}",...P.parameters?.docs?.source},description:{story:`A job part-way through: two stages done, one under way and one still to
come.`,...P.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    children: renderStages([{
      status: 'waiting',
      label: COPY.upload
    }, {
      status: 'waiting',
      label: COPY.read
    }, {
      status: 'waiting',
      label: COPY.match
    }, {
      status: 'waiting',
      label: COPY.build
    }])
  }
}`,...O.parameters?.docs?.source},description:{story:"Before the job starts every stage is waiting.",...O.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    children: renderStages([{
      status: 'inProgress',
      label: COPY.upload,
      detail: COPY.uploaded
    }, {
      status: 'waiting',
      label: COPY.read
    }, {
      status: 'waiting',
      label: COPY.match
    }, {
      status: 'waiting',
      label: COPY.build
    }])
  }
}`,...C.parameters?.docs?.source},description:{story:"The first stage is under way and shows a `ProgressSpinner`.",...C.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    children: renderStages([{
      status: 'complete',
      label: COPY.upload,
      detail: COPY.uploaded
    }, {
      status: 'complete',
      label: COPY.read,
      detail: COPY.found
    }, {
      status: 'complete',
      label: COPY.match
    }, {
      status: 'complete',
      label: COPY.build,
      detail: COPY.ready
    }])
  }
}`,...k.parameters?.docs?.source},description:{story:"Every stage is done.",...k.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    children: renderStages([{
      status: 'complete',
      label: COPY.upload,
      detail: COPY.uploaded
    }, {
      status: 'error',
      label: COPY.read,
      detail: COPY.unreadable
    }, {
      status: 'waiting',
      label: COPY.match
    }, {
      status: 'waiting',
      label: COPY.build
    }])
  }
}`,...N.parameters?.docs?.source},description:{story:`A stage has failed. Its detail says what went wrong and takes the alert
colour; the stages after it are still waiting.`,...N.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    children: renderStages([{
      status: 'complete',
      label: COPY.upload,
      detail: COPY.uploaded
    }, {
      status: 'error',
      label: COPY.read,
      detail: COPY.unreadable
    }, {
      status: 'inProgress',
      label: COPY.match,
      detail: COPY.matching
    }, {
      status: 'waiting',
      label: COPY.build
    }])
  }
}`,...I.parameters?.docs?.source},description:{story:`The four statuses in one list: a finished stage, a failed one the job
carried on past, the stage under way and one still to come.`,...I.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: args => <Box maxWidth="small">
            <Stack space="4">
                <Card description="You can leave this page. We will email you when it is done." footer={<Button size="small">Cancel import</Button>} title="Importing your fleet">
                    <StageStatusList {...args} />
                </Card>
                <Card description="Nothing was imported. Fix the file and try again." footer={<>
                            <Button size="small">Try again</Button>
                            <Button minimal size="small">
                                Choose another file
                            </Button>
                        </>} title="Import stopped">
                    <StageStatusList aria-label={args['aria-label']}>
                        {renderStages([{
            status: 'complete',
            label: COPY.upload,
            detail: COPY.uploaded
          }, {
            status: 'error',
            label: COPY.read,
            detail: COPY.unreadable
          }, {
            status: 'waiting',
            label: COPY.match
          }, {
            status: 'waiting',
            label: COPY.build
          }])}
                    </StageStatusList>
                </Card>
            </Stack>
        </Box>
}`,...L.parameters?.docs?.source},description:{story:`Where it is met: the card a user watches while a job runs, and the same
card once a stage has failed. The card owns the heading and the actions;
the list only reports.`,...L.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    children: renderStages([{
      status: 'complete',
      label: COPY.upload
    }, {
      status: 'error',
      label: COPY.read
    }, {
      status: 'inProgress',
      label: COPY.match
    }, {
      status: 'waiting',
      label: COPY.build
    }])
  }
}`,..._.parameters?.docs?.source},description:{story:"Without any `detail` the line under each label is still reserved, so the\nlist is the same size as one whose stages all carry a detail.",..._.parameters?.docs?.description}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    children: <StageStatusItem label={COPY.upload} status="inProgress" statusLabel={COPY.status.inProgress} />
  }
}`,...Y.parameters?.docs?.source},description:{story:`The least it needs: one stage with a status, a label and the status in
words. A single stage has no rail.`,...Y.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    children: renderStages([{
      status: 'complete',
      label: COPY.upload,
      detail: 'fleet-vehicles-export-2026-11-30-final-reviewed-by-operations.csv'
    }, {
      status: 'complete',
      label: 'Checking the file format',
      detail: 'CSV, 14 columns'
    }, {
      status: 'complete',
      label: COPY.read,
      detail: COPY.found
    }, {
      status: 'error',
      label: 'Matching registrations',
      detail: <>
                        {count(42)} registrations were not recognised.{' '}
                        <TextLink href="#rows" size="3" variant="secondary" weight="normal">
                            Download the rows
                        </TextLink>
                    </>
    }, {
      status: 'inProgress',
      label: COPY.match,
      detail: COPY.matching
    }, {
      status: 'inProgress',
      label: 'Assigning drivers',
      detail: 'From your driver list'
    }, {
      status: 'waiting',
      label: 'Setting cost centres'
    }, {
      status: 'waiting',
      label: 'Applying fleet policies'
    }, {
      status: 'waiting',
      label: COPY.build
    }, {
      status: 'waiting',
      label: 'Sending your summary',
      detail: 'To the fleet manager'
    }])
  }
}`,...R.parameters?.docs?.source},description:{story:`A long job at its densest: ten stages, a failure the job carried on past
with a link in its detail, two stages running at once, and a file name with
nowhere to break. The rail keeps the order readable, and the solid markers
are still the first thing seen.`,...R.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <Box backgroundColor="emphasisInactive" padding="5">
                <Story />
            </Box>]
}`,...q.parameters?.docs?.source},description:{story:`On a tinted surface. The waiting ring is hollow, so the surface shows
through it, and the other markers carry their own fill. The list is drawn
for light surfaces.`,...q.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  decorators: [story => <Box maxWidth="small">{story()}</Box>],
  args: {
    'aria-label': 'Importfortschritt',
    children: renderStages(GERMAN_STAGES, GERMAN_STATUS)
  },
  play: playLongCopy
}`,...H.parameters?.docs?.source},description:{story:`German copy, to show the list holds its shape with long strings. Labels and
details wrap onto more lines, a compound too long for the column breaks
inside the word, and the marker column keeps its width, so nothing is cut and
nothing spills out of the list.`,...H.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  decorators: [story => <Box maxWidth="small">{story()}</Box>],
  args: {
    'aria-label': 'インポートの進行状況',
    children: renderStages(JAPANESE_STAGES, JAPANESE_STATUS)
  },
  play: playLongCopy
}`,...D.parameters?.docs?.source},description:{story:"The same with Japanese copy, which has no spaces to break at.",...D.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div dir="rtl">
                <Story />
            </div>],
  args: {
    'aria-label': 'روند ورود اطلاعات',
    children: renderStages([{
      status: 'complete',
      label: 'بارگذاری فایل',
      detail: COPY.uploaded
    }, {
      status: 'complete',
      label: 'خواندن خودروها',
      detail: \`\${count(1240, 'fa')} خودرو پیدا شد\`
    }, {
      status: 'inProgress',
      label: 'تطبیق سوابق سرویس',
      detail: 'ممکن است یک دقیقه طول بکشد'
    }, {
      status: 'waiting',
      label: 'ساخت ناوگان'
    }], PERSIAN_STATUS)
  }
}`,...F.parameters?.docs?.source},description:{story:`Persian, set right to left. The list mirrors: the markers and the rail lead
from the right and the text follows them.`,...F.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  render: args => <ListStepper label={args['aria-label']} snapshots={INTERACTION_SNAPSHOTS} />,
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const list = canvas.getAllByRole('list', {
      name: args['aria-label']
    })[0];
    const items = within(list).getAllByRole('listitem');
    const [first, second, third, fourth] = items;
    await step('is an ordered list of the stages', async () => {
      await expect(list.tagName).toBe('OL');
      await expect(items).toHaveLength(4);
    });
    await step('says each status in words', async () => {
      const words = [COPY.status.complete, COPY.status.inProgress, COPY.status.waiting, COPY.status.error];
      for (const [index, item] of items.entries()) {
        const [word] = within(item).getAllByText(words[index]);

        // Neither removed nor hidden from assistive technology, and
        // clipped to a pixel so that it is not drawn.
        await expect(word).toBeVisible();
        await expect(word.closest(HIDDEN)).toBeNull();
        await expect(word.getBoundingClientRect().width).toBeLessThanOrEqual(1);
      }
    });
    await step('reads a stage as label, status, then detail', async () => {
      await expect(first.textContent).toBe(\`\${COPY.upload}\${COPY.status.complete}\${COPY.uploaded}\`);
    });
    await step('hides the markers from assistive technology', async () => {
      for (const item of items) {
        const {
          markerBox
        } = partsOf(item);
        await expect(markerBox).toHaveAttribute('aria-hidden', 'true');
        await expect(markerBox.firstElementChild).not.toBeNull();
        await expect(within(item).queryAllByRole('img')).toHaveLength(0);
      }
    });
    await step('is a polite live region whose stages are atomic', async () => {
      await expect(list).toHaveAttribute('aria-live', 'polite');
      for (const item of items) {
        await expect(item).toHaveAttribute('aria-atomic', 'true');
      }
    });
    await step('shows a progress spinner for the in-progress stage only', async () => {
      await expect(second.querySelector(SPINNER)).not.toBeNull();
      await expect(second.querySelector(ICON)).toBeNull();

      // A tick and a cross are icons; the waiting ring is drawn.
      for (const item of [first, fourth]) {
        await expect(item.querySelector(SPINNER)).toBeNull();
        await expect(item.querySelector(ICON)).not.toBeNull();
      }
      await expect(third.querySelector(SPINNER)).toBeNull();
      await expect(third.querySelector(ICON)).toBeNull();
    });
    await step('sets a waiting stage quieter than the rest', async () => {
      await expect(inkOf(third)).not.toBe(inkOf(first));
      await expect(inkOf(second)).toBe(inkOf(first));
      await expect(inkOf(fourth)).toBe(inkOf(first));
    });
    await step('joins each stage to the next, and fills the rail below a complete one', async () => {
      for (const item of [first, second, third]) {
        await expect(railOf(item).display).not.toBe('none');
      }
      await expect(railOf(fourth).display).toBe('none');
      await expect(fillOf(fourth).display).toBe('none');
      await expect(fillOf(first).transform).toBe(RAIL_FILLED);
      await expect(fillOf(second).transform).toBe(RAIL_EMPTY);
      await expect(fillOf(third).transform).toBe(RAIL_EMPTY);
    });
    await step('holds nothing that takes focus', async () => {
      await expect(list.querySelectorAll(FOCUSABLE)).toHaveLength(0);
    });
    await step('changes a status in place', async () => {
      await userEvent.click(canvas.getAllByRole('button', {
        name: NEXT_STATE_LABEL
      })[0]);
      await expect(within(second).getAllByText(COPY.status.complete)[0]).toBeInTheDocument();
      await expect(second).toHaveAttribute('data-status', 'complete');
      await expect(within(second).getAllByText(COPY.found)[0]).toBeVisible();
      await expect(within(list).getAllByRole('listitem')[1]).toBe(second);
      // The rail below it fills, at once or over its transition.
      await waitFor(() => expect(getComputedStyle(second, '::after').transform).toBe(RAIL_FILLED));
    });
  }
}`,...W.parameters?.docs?.source},description:{story:`The list's role and name, each status as text, the live region, the
in-progress spinner, and a change of status.`,...W.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  render: args => <ListStepper label={args['aria-label']} snapshots={LAYOUT_SNAPSHOTS} />,
  play: async ({
    canvasElement,
    step,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const list = canvas.getAllByRole('list')[0];
    const next = canvas.getAllByRole('button', {
      name: NEXT_STATE_LABEL
    })[0];
    const parts = () => {
      const items = within(list).getAllByRole('listitem');
      return [list, ...items,
      // The marker box, the label and the detail line of every stage.
      ...items.flatMap(item => {
        const {
          markerBox,
          label,
          detail
        } = partsOf(item);
        return [markerBox, label, detail];
      })];
    };
    const initial = parts().map(part => boxOf(part));
    await step('reserves the detail line while it is empty', async () => {
      const {
        detail
      } = partsOf(within(list).getAllByRole('listitem')[0]);
      await expect(detail).toBeEmptyDOMElement();
      await expect(detail.getBoundingClientRect().height).toBeGreaterThan(0);
    });
    for (const {
      name
    } of LAYOUT_SNAPSHOTS.slice(1)) {
      await step(\`holds its box: \${name}\`, async () => {
        await userEvent.click(next);
        const [shown] = await canvas.findAllByText(name);
        await expect(shown).toBeVisible();
        await expect(parts().map(part => boxOf(part))).toEqual(initial);
      });
    }
  }
}`,...M.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. The play function records the
list's box, steps it through every state in turn — each status in each
stage, a detail arriving, changing and going, a failure and its retry — and
asserts the box is the same after each. It also checks the pieces inside:
no stage moves, and neither does any marker box, label or detail line.

It runs under \`bun run test:a11y\` (\`--project=storybook\`, real Chromium).
jsdom has neither layout nor stylesheets, so no unit test can reach this.`,...M.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  render: args => <ListStepper label={args['aria-label']} snapshots={ANNOUNCEMENT_SNAPSHOTS} />,
  play: async ({
    canvasElement,
    step,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const list = canvas.getAllByRole('list')[0];
    const items = within(list).getAllByRole('listitem');
    const next = canvas.getAllByRole('button', {
      name: NEXT_STATE_LABEL
    })[0];
    const records: MutationRecord[] = [];
    const observer = new MutationObserver(batch => {
      records.push(...batch);
    });
    observer.observe(list, {
      characterData: true,
      childList: true,
      subtree: true
    });

    /**
     * The place in the list of each stage whose exposed text changed since
     * the last call, once per change, in order. A change outside any of the
     * original stages comes back as -1.
     */
    const changedStages = () => {
      records.push(...observer.takeRecords());
      const exposed = records.map(({
        target
      }) => target instanceof Element ? target : target.parentElement).filter((element): element is HTMLElement => element !== null && element.closest(HIDDEN) === null);
      records.length = 0;
      return exposed.map(element => items.indexOf(element.closest<HTMLElement>(ITEM)!)).sort((a, b) => a - b);
    };
    const advanceTo = async (name: string) => {
      await userEvent.click(next);
      const [shown] = await canvas.findAllByText(name);
      await expect(shown).toBeVisible();

      // The same elements throughout: nothing was taken out and put back.
      const current = within(list).getAllByRole('listitem');
      await expect(canvas.getAllByRole('list')[0]).toBe(list);
      await expect(current).toHaveLength(items.length);
      for (const [index, item] of items.entries()) {
        await expect(current[index]).toBe(item);
      }
    };
    try {
      await step('changes one piece of text when a stage completes', async () => {
        await advanceTo('uploaded');
        await expect(changedStages()).toEqual([0]);
        await expect(within(items[0]).getAllByText(COPY.status.complete)).toHaveLength(1);
      });
      await step('changes one piece of text when a stage starts', async () => {
        await advanceTo('reading');
        await expect(changedStages()).toEqual([1]);
        await expect(within(items[1]).getAllByText(COPY.status.inProgress)).toHaveLength(1);
      });
      await step('changes each stage once when one completes as the next starts', async () => {
        await advanceTo('matching');
        await expect(changedStages()).toEqual([1, 2]);
      });
      await step('keeps a failure and its detail inside the one stage', async () => {
        await advanceTo('matching failed');

        // Two changes, the status and the detail, and both in the
        // stage that failed.
        await expect(changedStages()).toEqual([2, 2]);
        await expect(items[2].textContent).toBe(\`\${COPY.match}\${COPY.status.error}\${COPY.unreadable}\`);
      });
    } finally {
      observer.disconnect();
    }
  }
}`,...j.parameters?.docs?.source},description:{story:`What a change of status gives assistive technology to announce. A browser
cannot be asked what a screen reader said, so this measures the cause: the
changes to text that assistive technology can see. The list and its stages
are the same elements from the start — a live region added along with its
news is not announced. A change of status alters one piece of exposed text,
the status in words, in the stage that changed and in no other; the marker
swap is hidden, so it adds nothing. A status that arrives with a detail
alters two pieces of text, both inside the one atomic stage.

How a screen reader voices those changes is outside this story: that can
only be checked by hand, with a screen reader.`,...j.parameters?.docs?.description}}};const Qe=["Standard","Waiting","InProgress","Complete","Failed","AllStatuses","InACard","WithoutDetail","RequiredPropsOnly","ManyStages","OnATintedSurface","LongCopyInGerman","LongCopyInJapanese","RightToLeft","InteractionTest","ZeroLayoutShift","StatusAnnouncement"];export{I as AllStatuses,k as Complete,N as Failed,L as InACard,C as InProgress,W as InteractionTest,H as LongCopyInGerman,D as LongCopyInJapanese,R as ManyStages,q as OnATintedSurface,Y as RequiredPropsOnly,F as RightToLeft,P as Standard,j as StatusAnnouncement,O as Waiting,_ as WithoutDetail,M as ZeroLayoutShift,Qe as __namedExportsOrder,Xe as default};
