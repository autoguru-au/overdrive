import{m as je,r as te,u as Qe,n as Xe,e as a,c as Re,B as ve,S as se,q as Ke}from"./iframe-CsIbpVR9.js";import{B as He}from"./Button-CQzc1tnn.js";import{I as le}from"./Icon-BEhcLX5f.js";import{E as Ze}from"./Positioner-8edndhjf.js";import{T as et}from"./Tooltip-CiGkOOBt.js";import{P as tt}from"./ProgressBar-29j1OUjz.js";import{T as re}from"./Text-BXY7t-Il.js";import{V as at}from"./VisuallyHidden-BLA_Y-GA.js";import{i as st,t as nt,n as ot,a as rt,b as it,c as lt,d as ct,e as dt,s as ut,m as pt,p as ht,f as mt,g as gt,h as Le,j as wt,k as Se,l as yt,r as ft,o as bt,q as vt}from"./FileRow.css-BdwC9N8-.js";import{I as Tt,a as xt,b as f,c as Et}from"./SpinnerGapIcon-DZwKQe_p.js";import{I as At}from"./WarningCircleIcon-GNawDdPT.js";import{I as Bt}from"./CheckCircleIcon-0QwtYUS9.js";import{I as v}from"./FileCsvIcon-DxbGb_5l.js";import{I as ue}from"./FileXlsIcon-Xzs99Vrj.js";import{I as Rt}from"./XIcon-BU8ZBmL8.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-CXJIb-nJ.js";import"./ProgressSpinner.css-4v1G0w3L.js";import"./Button.css-DubgH8LO.js";/* empty css                              */import"./resolveResponsiveProps-CP_q2s1w.js";/* empty css                            *//* empty css                                  */import"./Portal-C1Pmv0Mp.js";import"./index-DX2l73Fv.js";import"./index-DFzIV39n.js";import"./Tooltip.css-Fg84ZrYz.js";/* empty css                               */import"./useTooltip-DsSLN7BU.js";/* empty css                                   *//* empty css                                      */const Lt=0,ce=100,St=e=>e<1?Math.min(Math.round(e*ce),ce-1):ce,Ct={complete:Bt,error:At},Ot=4,kt=2,Nt=10,Ce=e=>typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e),({segment:t})=>t):[...e],It=/[\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}]/u,_t=e=>new RegExp("\\p{L}","u").test(e),ye=e=>new RegExp("\\p{Nd}","u").test(e),qt=/^[-+,./:\u060C\u066B\u066C\u2212]$/u,Oe=e=>{const t=e.find(o=>_t(o));return t&&(It.test(t)?"rtl":"ltr")},Ht=e=>{const t={stem:e,shared:"",tail:""},o=e.lastIndexOf("."),n=o>0?e.slice(o+1):"",i=Ce(n);if(i.length===0||i.length>Nt||/\s/.test(n))return t;const r=Ce(e.slice(0,o)),l=r.slice(0,Math.max(0,r.length-Ot)),d=r.slice(0,Math.max(0,r.length-kt)),u=Oe([...r,...i]),g=m=>ye(r[m]??"")||qt.test(r[m]??"")&&ye(r[m-1]??"")&&ye(r[m+1]??""),b=m=>{const E=Oe([...m].reverse()),he=u!=="ltr"&&g(m.length-1)&&g(m.length);return!!E&&E!==u||he};if(b(l))return t;const N=b(d)?l:d;return{stem:l.join(""),shared:N.slice(l.length).join(""),tail:`${r.slice(N.length).join("")}.${n}`}},Ft=200,Mt="(prefers-reduced-motion: reduce)",Pt=()=>typeof globalThis.matchMedia=="function"&&globalThis.matchMedia(Mt).matches,ke=e=>e!=null&&typeof e!="boolean"&&e!=="",p=({name:e,meta:t,icon:o=Tt,status:n,progress:i,progressLabel:r,statusText:l,actions:d,as:u="div",testId:g})=>{const b=n==="uploading"||n==="processing",N=n==="complete"||n==="error",m=b&&typeof i=="number"&&!Number.isNaN(i)?je.clamp(i,0,1):void 0,[E,he]=te.useState({status:n,flightValue:m}),[I,Ee]=te.useState(!1),[me,We]=te.useState(!1);(E.status!==n||E.flightValue!==m)&&(E.status!==n&&(We(N),Ee(n==="complete"&&E.flightValue!==void 0&&!Pt())),he({status:n,flightValue:m})),te.useEffect(()=>{if(!I)return;const Je=setTimeout(()=>Ee(!1),Ft);return()=>clearTimeout(Je)},[I]);const ne=N&&!I,ge=I?1:m,A=ge!==void 0,{stem:Ge,shared:Ae,tail:De}=Ht(e),Ye=ke(t),oe=ke(l),we=ne&&oe?Ct[n]:null,Be=b&&!A&&oe,{Component:Ve,componentProps:ze}=Qe({as:u,className:ft,odComponent:"file-row",testId:g,...Xe({status:n})});return a.createElement(Ve,{...ze},a.createElement("span",{"aria-hidden":!0,className:st({tone:n==="error"?"alert":"neutral"})},a.createElement(le,{className:nt,icon:o,size:"100%"})),a.createElement(re,{className:ot,color:"primary",size:"4",title:e,weight:"semiBold"},a.createElement(at,{as:"span"},e),a.createElement("span",{"aria-hidden":!0,className:rt,dir:"auto"},a.createElement("span",{className:it},Ge,a.createElement("span",{className:lt},Ae)),a.createElement("span",{className:ct},a.createElement("span",{className:dt},Ae),De))),a.createElement("div",{className:ut({progress:A})},Ye?a.createElement(re,{className:pt({besideBar:A}),color:"secondary",size:"3"},t):null,a.createElement("div",{"aria-label":r,"aria-valuemax":ce,"aria-valuemin":Lt,"aria-valuenow":A?St(ge):void 0,className:ht({visible:A}),role:"progressbar"},a.createElement("div",{className:mt},a.createElement(tt,{colour:"neutral",value:ge??0}))),a.createElement("span",{className:gt({shown:oe,withGlyph:we!==null||Be,besideBar:A})},oe&&!A?a.createElement("span",{"aria-hidden":!0,className:Re(bt,me&&ne&&Se)},"·"):null,we?a.createElement("span",{"aria-hidden":!0,className:Re(Le[n],me&&vt),key:n},a.createElement(le,{icon:we,size:"small"})):null,Be?a.createElement("span",{"aria-hidden":!0,className:Le.working},a.createElement("span",{className:wt},a.createElement(le,{icon:xt,size:"small"}))):null,a.createElement(re,{color:"secondary",size:"3"},ne||I?null:l),a.createElement(re,{color:n==="error"?"alertText":"successText",role:"status",size:"3"},ne?a.createElement("span",{className:me?Se:void 0,key:n},l):null))),a.createElement("div",{className:yt},d))};p.displayName="FileRow";try{p.displayName="FileRow",p.__docgenInfo={description:`One file in an upload list: its type icon, name and size, where it is up to,
and the actions the user can take on it.

The row is presentational. The caller owns the upload, the status and every
word on screen, so nothing here needs translating.

The name leads, on one line beside the actions, cut in the middle when the
row is too narrow for it. A row less than 360 px wide inside its padding is
compact: a smaller tile, tighter gaps and a shorter end to a cut name leave
the name more room. The size and the status share one quieter line under the
name, which runs the width of the row. A file being worked on gets a turning
ring or a bar, and a finished or failed one gets a glyph and a colour beside
its words.

It is built to stay put. With a few words of status the row has the same
height in all five statuses, and the status line has the same room whether
the row holds two buttons, one or none — a list of these does not move as
its files progress. A long name keeps to its line, cut in the middle; a long
status is never cut, and wraps. The row fills
its container, so give that container a width of its own rather than one
that follows its content.

For assistive technology the bar is a \`progressbar\` named by
\`progressLabel\`, and the outcome — complete or failed — is announced from a
polite live region.`,displayName:"FileRow",props:{name:{defaultValue:null,description:`The file's name. It stays on one line. A name too long for the row is
cut in the middle with an ellipsis, so its end and its extension stay in
view: "fleet-vehi…2026.csv". In a compact row, less than 360 px wide
inside its padding, the end keeps two characters before the extension,
not four, so more of the start shows: "fleet-vehi…26.csv". Assistive
technology reads the whole name, and it is offered as the \`title\` on
hover. A \`title\` cannot be reached by keyboard or touch, so where names
run long, show the full name somewhere else as well.`,name:"name",required:!0,type:{name:"string"}},meta:{defaultValue:null,description:"Secondary detail under the name, ahead of the status — typically the\nsize. Format numbers before passing them in, for example with\n`Intl.NumberFormat` and `style: 'unit'`. Pass a few characters of\ntext: it stays in one piece and does not wrap.",name:"meta",required:!1,type:{name:"ReactNode"}},icon:{defaultValue:{value:"FileIcon"},description:"The file-type icon. It is decorative: the name carries the meaning.",name:"icon",required:!1,type:{name:"IconType"}},status:{defaultValue:null,description:"Where the file is in its upload. It decides what the row draws under the\nname. `uploading` and `processing` draw the progress bar when\n`progress` is known, and a turning ring beside `statusText` when it is not.\n`complete` and `error` draw a tick or a warning beside it.",name:"status",required:!0,type:{name:"enum",value:[{value:'"complete"'},{value:'"error"'},{value:'"queued"'},{value:'"uploading"'},{value:'"processing"'}]}},progress:{defaultValue:null,description:"How far along the file is, from 0 to 1. Leave it out while the amount is\nnot known and the row shows a turning ring beside `statusText` instead of\na bar.",name:"progress",required:!1,type:{name:"number"}},progressLabel:{defaultValue:null,description:`The progress bar's accessible name, for example the translated
equivalent of "Uploading report.pdf". Name the file, so that two rows on
one page can be told apart.`,name:"progressLabel",required:!0,type:{name:"string"}},statusText:{defaultValue:null,description:`The status in words — "Queued", "Uploaded", "Upload failed". Meaning must
not rest on colour or on the bar, so pass it for every status.

While the bar shows, it sits after the bar on the same line, so it is the
place for the figure, formatted by the caller: "45%". There it stays in
one piece, and where the line has no room for it beside the bar it is
not drawn. It is still read out.

Keep it to a few words of text, so the row keeps its height. Without the
bar, longer text is never cut: it wraps and the row grows, which moves
the rows under it when the status changes. A link or button belongs in
\`actions\`.

For \`complete\` and \`error\` it sits in a polite live region, so the
outcome is announced once, when the row reaches it. The announcement is
this text alone: where a page lists several files, put the file's name
in it as visually hidden text. A row first rendered as already complete
or failed is not announced, so a file turned away as it is chosen needs
announcing from the page's own live region.`,name:"statusText",required:!1,type:{name:"ReactNode"}},actions:{defaultValue:null,description:`Buttons that act on the file, such as remove and retry. The slot is as
wide as its buttons, never narrower than one \`small\` icon-only button,
and stays in the first row, beside the name; while it is empty the name
runs on into it. A second button takes its room from the name; the
status line under it is not affected. Give each button an accessible
name that includes the file's name, and a tooltip.`,name:"actions",required:!1,type:{name:"ReactNode"}},as:{defaultValue:{value:"div"},description:"The element to render. Use `li` inside a `ul` or `ol` when the page\nlists several files.",name:"as",required:!1,type:{name:"enum",value:[{value:'"div"'},{value:'"li"'}]}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:s,fn:Fe,waitFor:Me,within:w}=__STORYBOOK_MODULE_TEST__,$t=`
\`FileRow\` is one file in an upload list: its type icon, name and size, where
it is up to, and the actions the user can take on it.

> ⚠️ **It is presentational.** The caller owns the upload, the status and every
> word on screen. Nothing in it needs translating, and nothing in it uploads.

**The name leads.** It sits on one line beside the actions. Where the row is
too narrow for it, it is cut in the middle, so its end and its extension stay
in view: \`fleet-vehi…2026.csv\`. A row less than 360 px wide inside its
padding is compact: the icon tile, the gaps and the space between the buttons
tighten, and the cut keeps two characters before the extension instead of four
(\`fleet-vehi…26.csv\`), so the start of the name stays recognisable. The
row's own width decides, not the viewport's. The size and the status share one
quieter line under the name, which runs the width of the row. The icon spans
the two lines, and the action buttons are centred on the name.

**Each status looks like itself.** A file being worked on draws the progress
bar when \`progress\` is known, and a turning ring when it is not. A finished file
gets a tick and the success colour. A failed one gets a warning, the alert
colour and a tinted icon, so failures can be picked out down a list. The words
are always there: none of this rests on colour or on the bar alone.

**It stays put.** With a few words of status, the row is the same height in
all five statuses, and the status line has the same room whether the row holds
two buttons, one or none. A list of these does not move as its files progress.
A second button takes its room from the name, which is then cut sooner.

**Only the name is cut.** CSS makes the cut, so nothing is measured and
nothing moves once drawn. The whole name is still read out and offered as the
\`title\` on hover. A status too long for its line is never cut: it wraps and
the row grows.

**Copy.** Pass \`statusText\` for every status and keep it to a few words.
While the bar shows, \`statusText\` sits after it, so that is the place for
the figure: \`45%\`, formatted by the caller. Format sizes before passing them
as \`meta\`, for example with \`Intl.NumberFormat\` and \`style: 'unit'\`. Give
\`progressLabel\` and each action button a name that includes the file's
name, so that two rows on one page can be told apart.

**Actions.** The slot is as wide as its buttons and never narrower than one,
and is held while it is empty, so a row keeps its places when a button comes
or goes; the name runs on into an empty slot. A second button,
such as a retry on a failed file, takes its room from the name. Icon-only
buttons need a tooltip as well as a name: the stories wrap each in
\`Tooltip\`.

**Motion.** The bar fills with \`ProgressBar\`'s own transition. The ring
turns by transform alone and stands still under
\`prefers-reduced-motion\`. A file that completes while its bar shows keeps
the bar until it has filled to the end, then the outcome fades in where it
was and its tick grows in: 350 ms in all, opacity and transform only, so the
row keeps its height. A failure fades in without filling the bar. A row first
drawn with an outcome, and every row under \`prefers-reduced-motion\`, shows
the outcome at once.

**Colour.** The bar is neutral, not green: the default green fill does not
reach 3:1 against the row. Green is kept for the finished file. A ring around
the bar shows where it ends, from an empty bar onwards.

**Assistive technology.** The bar is a \`progressbar\` named by
\`progressLabel\`. The outcome — \`complete\` or \`error\` — is announced once
from a polite live region; the steps on the way there are not, so a list of
files does not talk over itself. The announcement is \`statusText\` alone, so
where a page lists several files put the file's name in it as visually hidden
text. A row first drawn as already complete or failed is not announced, so
announce a file turned away as it is chosen from the page's own live region.

**Width.** The row fills its container, so give that container a width of its
own rather than one that follows its content.
`,O=(e,t="en-AU")=>new Intl.NumberFormat(t,{style:"unit",unit:"megabyte",maximumFractionDigits:1}).format(e),y=(e,t="en-AU")=>new Intl.NumberFormat(t,{style:"percent"}).format(e),h="fleet-vehicles-2026.csv",c={queued:"Queued",uploading:"Uploading",checking:"Checking rows",uploaded:"Uploaded",failed:"Upload failed"},R=["test","!autodocs","skip-themes"],Pe=(e,t,o,n)=>a.createElement(et,{alignment:Ze.TOP,label:t},a.createElement(He,{"aria-label":o,minimal:!0,onClick:n,size:"small",withDoubleClicks:!0},a.createElement(le,{icon:e}))),T=(e,t,o="Remove")=>Pe(Rt,o,e,t),L=(e,t,o="Retry")=>Pe(Et,o,e,t),Ne="inline-radio",B="aria-valuenow",fe=Fe(),be=Fe(),Ut={title:"Components/File Row",component:p,tags:["new"],parameters:{docs:{description:{component:$t}}},args:{name:h,meta:O(2.4),icon:v,status:"uploading",progress:.45,progressLabel:`Uploading ${h}`,statusText:y(.45),actions:T(`Remove ${h}`)},decorators:[e=>a.createElement("div",{style:{maxInlineSize:Ke.contentWidth.small}},a.createElement(e,null))],argTypes:{status:{control:Ne,options:["queued","uploading","processing","complete","error"]},progress:{control:{type:"range",min:0,max:1,step:.05}},as:{control:Ne,options:["div","li"]},icon:{control:!1},actions:{control:!1},testId:{table:{disable:!0}}}},_={},q={args:{status:"queued",progress:void 0,statusText:c.queued}},H={args:{status:"uploading",progress:void 0,statusText:"Starting upload"}},F={args:{status:"uploading",progress:.7,statusText:y(.7)}},M={args:{status:"processing",progress:void 0,progressLabel:`Checking ${h}`,statusText:c.checking}},P={args:{status:"processing",progress:.3,progressLabel:`Checking ${h}`,statusText:y(.3)}},S={args:{status:"complete",progress:1,statusText:c.uploaded}},C={args:{status:"error",progress:void 0,statusText:c.failed,actions:a.createElement(a.Fragment,null,L(`Retry ${h}`),T(`Remove ${h}`))}},$={args:{...C.args,statusText:"Upload failed. Check your connection and try again."}},U={args:{meta:void 0,icon:void 0,status:"queued",progress:void 0,statusText:void 0,actions:void 0}},Wt=[{icon:v,name:h},{icon:ue,name:"service-history.xlsx"},{icon:f,name:"insurance-certificate.pdf"},{icon:void 0,name:"notes.txt"}],W={render:e=>a.createElement(se,{space:"2"},Wt.map(({icon:t,name:o})=>a.createElement(p,{...e,icon:t,key:o,name:o,progressLabel:`Uploading ${o}`}))),args:{status:"complete",progress:void 0,statusText:c.uploaded,actions:void 0}},Gt=[{name:h,icon:v,megabytes:2.4,status:"complete",statusText:c.uploaded,progressLabel:`Uploading ${h}`},{name:"service-history.xlsx",icon:ue,megabytes:8.1,status:"processing",statusText:c.checking,progressLabel:"Checking service-history.xlsx"},{name:"insurance-certificate.pdf",icon:f,megabytes:1.2,status:"uploading",progress:.45,statusText:y(.45),progressLabel:"Uploading insurance-certificate.pdf"},{name:"driver-licences.pdf",icon:f,megabytes:14.6,status:"error",statusText:c.failed,progressLabel:"Uploading driver-licences.pdf",canRetry:!0},{name:"fuel-cards.csv",icon:v,megabytes:.3,status:"queued",statusText:c.queued,progressLabel:"Uploading fuel-cards.csv"}],G={render:e=>a.createElement(ve,{as:"ul",display:"flex",flexDirection:"column",gap:"2",role:"list"},Gt.map(t=>a.createElement(p,{...e,actions:a.createElement(a.Fragment,null,t.canRetry?L(`Retry ${t.name}`):null,T(`Remove ${t.name}`)),as:"li",icon:t.icon,key:t.name,meta:O(t.megabytes),name:t.name,progress:t.progress,progressLabel:t.progressLabel,status:t.status,statusText:t.statusText})))},Dt=[{name:h,icon:v,megabytes:2.4,status:"complete",statusText:c.uploaded,progressLabel:`Uploading ${h}`,hasRemove:!0},{name:"service-history.xlsx",icon:ue,megabytes:8.1,status:"complete",statusText:c.uploaded,progressLabel:"Uploading service-history.xlsx",hasRemove:!0},{name:"insurance-certificate.pdf",icon:f,megabytes:1.2,status:"processing",statusText:c.checking,progressLabel:"Checking insurance-certificate.pdf"},{name:"driver-licences.pdf",icon:f,megabytes:14.6,status:"uploading",progress:.82,statusText:y(.82),progressLabel:"Uploading driver-licences.pdf",hasRemove:!0},{name:"registration-papers-queensland.pdf",icon:f,megabytes:126.4,status:"uploading",progress:.08,statusText:y(.08),progressLabel:"Uploading registration-papers-queensland.pdf",hasRemove:!0},{name:"odometer-readings.csv",icon:v,megabytes:.3,status:"uploading",progress:.45,statusText:y(.45),progressLabel:"Uploading odometer-readings.csv",hasRemove:!0},{name:"fuel-cards.csv",icon:v,megabytes:31.9,status:"error",statusText:c.failed,progressLabel:"Uploading fuel-cards.csv",canRetry:!0,hasRemove:!0},{name:"roadside-assistance.pdf",icon:f,megabytes:3.7,status:"queued",statusText:c.queued,progressLabel:"Uploading roadside-assistance.pdf",hasRemove:!0},{name:"notes.txt",megabytes:.1,status:"queued",statusText:c.queued,progressLabel:"Uploading notes.txt",hasRemove:!0}],D={render:e=>a.createElement(ve,{as:"ul",display:"flex",flexDirection:"column",gap:"2",role:"list",style:{maxInlineSize:"25rem"}},Dt.map(t=>a.createElement(p,{...e,actions:a.createElement(a.Fragment,null,t.canRetry?L(`Retry ${t.name}`):null,t.hasRemove?T(`Remove ${t.name}`):null),as:"li",icon:t.icon,key:t.name,meta:O(t.megabytes),name:t.name,progress:t.progress,progressLabel:t.progressLabel,status:t.status,statusText:t.statusText})))},ie="Fahrzeugbestandsübersicht-Kraftfahrzeughaftpflichtversicherung-Geschäftsjahr-2026-endgültige-Fassung-überarbeitet-nach-Rücksprache-mit-der-Buchhaltung-und-der-Fuhrparkleitung.csv",Yt="Hochladen fehlgeschlagen. Die Datei überschreitet die zulässige Höchstgröße von 10 MB und enthält Spalten, die nicht zugeordnet werden konnten. Bitte prüfen Sie die Datei und versuchen Sie es erneut.",ae="車両管理台帳_自動車損害賠償責任保険_2026年度_最終版_経理部および車両管理責任者との確認後に修正済み_全営業所分_整備履歴および走行距離記録を含む_社外秘.csv",Vt="アップロードが完了しました。1,240件の車両データを確認し、すべての必須項目が正しく入力されていることを検証しました。次の手順に進んでください。登録内容は車両管理画面からいつでも確認でき、整備履歴と走行距離の記録は各営業所の担当者にも共有されます。変更が必要な場合は、修正したファイルをもう一度アップロードしてください。",$e=e=>a.createElement(se,{space:"2"},a.createElement(p,{...Ut.args,...S.args}),a.createElement(p,{...e})),k='[data-od-component="file-row"]',de=e=>Number.parseFloat(getComputedStyle(e).lineHeight),Te=async e=>{await s(e.closest('[aria-hidden="true"]')).toBeNull(),await s(e.getClientRects().length).toBeGreaterThan(0),await s(getComputedStyle(e).visibility).not.toBe("hidden")},Ue=async({args:e,canvasElement:t,step:o})=>{await document.fonts.ready;const n=t.querySelectorAll(k),i=n[0],r=n[1],l=r.getBoundingClientRect();await o("lets the row grow rather than cut its copy",async()=>{await s(l.height).toBeGreaterThan(i.getBoundingClientRect().height)}),await o("keeps the name to one line, and keeps all of it",async()=>{const d=w(r).getAllByTitle(e.name)[0];await Te(w(r).getByText(e.name)),await s(d.getBoundingClientRect().height).toBeLessThanOrEqual(de(d)+1)}),await o("shows the whole status text inside the row",async()=>{const d=w(r).getAllByRole("status")[0],u=d.getBoundingClientRect();await s(d).toHaveTextContent(String(e.statusText)),await s(u.height).toBeGreaterThan(de(d)),await s(u.left).toBeGreaterThanOrEqual(l.left),await s(u.right).toBeLessThanOrEqual(l.right),await s(u.bottom).toBeLessThanOrEqual(l.bottom)}),await o("keeps every part inside the row",async()=>{await s(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth);for(const d of[0,1,2,3])await s(r.children[d].getBoundingClientRect().right).toBeLessThanOrEqual(l.right)})},Y={render:$e,args:{name:ie,meta:O(1234.5,"de-DE"),status:"error",progress:void 0,progressLabel:`${ie} wird hochgeladen`,statusText:Yt,actions:a.createElement(a.Fragment,null,L(`${ie} erneut hochladen`),T(`${ie} entfernen`))},play:Ue},V={render:$e,args:{name:ae,meta:O(1234.5,"ja-JP"),status:"complete",progress:void 0,progressLabel:`${ae}をアップロード中`,statusText:Vt,actions:T(`${ae}を削除`)},play:Ue},zt=[{name:"خودروهای-ناوگان-2026.csv",icon:v,megabytes:2.4,status:"complete",statusText:"بارگذاری شد",progressLabel:"در حال بارگذاری خودروهای-ناوگان-2026.csv",removeLabel:"حذف خودروهای-ناوگان-2026.csv"},{name:"سوابق-سرویس.xlsx",icon:ue,megabytes:8.1,status:"uploading",progress:.45,statusText:y(.45,"fa"),progressLabel:"در حال بارگذاری سوابق-سرویس.xlsx",removeLabel:"حذف سوابق-سرویس.xlsx"},{name:"driver-licences.pdf",icon:f,megabytes:14.6,status:"error",statusText:"بارگذاری ناموفق بود",progressLabel:"در حال بارگذاری driver-licences.pdf",retryLabel:"بارگذاری دوباره driver-licences.pdf",removeLabel:"حذف driver-licences.pdf"},{name:"گزارش-بازدید-Q3-2026.pdf",icon:f,megabytes:.9,status:"processing",statusText:"در حال بررسی",progressLabel:"در حال بررسی گزارش-بازدید-Q3-2026.pdf",removeLabel:"حذف گزارش-بازدید-Q3-2026.pdf"},{name:"گواهی-بیمه-شخص-ثالث-خودروهای-ناوگان-۱۴۰۵.pdf",icon:f,megabytes:3.7,status:"queued",statusText:"در صف",progressLabel:"در حال بارگذاری گواهی-بیمه-شخص-ثالث-خودروهای-ناوگان-۱۴۰۵.pdf",removeLabel:"حذف گواهی-بیمه-شخص-ثالث-خودروهای-ناوگان-۱۴۰۵.pdf"}],z={render:e=>a.createElement(ve,{as:"ul",dir:"rtl",display:"flex",flexDirection:"column",gap:"2",lang:"fa",role:"list"},zt.map(t=>a.createElement(p,{...e,actions:a.createElement(a.Fragment,null,t.retryLabel?L(t.retryLabel,void 0,"تلاش دوباره"):null,T(t.removeLabel,void 0,"حذف")),as:"li",icon:t.icon,key:t.name,meta:O(t.megabytes,"fa"),name:t.name,progress:t.progress,progressLabel:t.progressLabel,status:t.status,statusText:t.statusText})))},Ie="registration-papers-queensland-2026-final-signed.pdf",J={tags:R,render:e=>a.createElement(se,{space:"2"},[{name:Ie,icon:f},{name:ae,icon:v}].map(({name:t,icon:o})=>a.createElement("div",{key:t,style:{maxInlineSize:"20rem"}},a.createElement(p,{...e,icon:o,name:t})))),args:{status:"complete",progress:void 0,statusText:c.uploaded},play:async({canvasElement:e,step:t})=>{await document.fonts.ready;const o=e.querySelectorAll(k);for(const[n,i]of[Ie,ae].entries()){const r=o[n],l=w(r).getByTitle(i),d=r.querySelector('[dir="auto"]'),u=d.children[0],g=d.children[1],b=i.slice(i.lastIndexOf("."));await t(`keeps the name to one line: ${b} ${n}`,async()=>{await s(l.getBoundingClientRect().height).toBeLessThanOrEqual(de(l)+1)}),await t(`cuts the stem and shows the end whole: ${n}`,async()=>{await s(u.scrollWidth).toBeGreaterThan(u.clientWidth),await s(g.textContent?.endsWith(b)).toBe(!0),await s(g.scrollWidth).toBeLessThanOrEqual(g.clientWidth),await s(g.getBoundingClientRect().right).toBeLessThanOrEqual(l.getBoundingClientRect().right+1)}),await t(`keeps the whole name for assistive technology: ${n}`,async()=>{await Te(w(r).getByText(i))})}}},j={tags:R,render:e=>a.createElement("div",{style:{maxInlineSize:"12rem"}},a.createElement(p,{...e})),args:{status:"processing",progress:.3,statusText:`Checking every row, ${y(.3)}`},play:async({args:e,canvasElement:t,step:o})=>{await document.fonts.ready;const n=w(t),r=t.querySelector(k).children[2],l=n.getAllByRole("progressbar")[0],d=n.getAllByText(String(e.statusText))[0];await o("holds the status line to one line",async()=>{await s(r.getBoundingClientRect().height).toBeLessThanOrEqual(de(r)+1)}),await o("keeps the bar on that line, at a width worth drawing",async()=>{await s(l.getBoundingClientRect().top).toBeGreaterThanOrEqual(r.getBoundingClientRect().top),await s(l.getBoundingClientRect().bottom).toBeLessThanOrEqual(r.getBoundingClientRect().bottom+1),await s(l.getBoundingClientRect().width).toBeGreaterThanOrEqual(40)}),await o("drops the words whole, and still reads them out",async()=>{await s(d.getBoundingClientRect().top).toBeGreaterThanOrEqual(r.getBoundingClientRect().bottom-1),await s(d).toHaveTextContent(String(e.statusText)),await Te(d)})}},Q={tags:R,args:{status:"uploading",progress:.456,statusText:y(.456),actions:a.createElement(a.Fragment,null,L(`Retry ${h}`,fe),T(`Remove ${h}`,be))},play:async({args:e,canvasElement:t,step:o,userEvent:n})=>{const i=w(t);await o("names the progress bar and reports its value",async()=>{const r=i.getAllByRole("progressbar",{name:e.progressLabel})[0];await s(r).toHaveAttribute("aria-valuemin","0"),await s(r).toHaveAttribute("aria-valuemax","100"),await s(r).toHaveAttribute(B,"46")}),await o("shows the status text beside the bar, and announces nothing yet",async()=>{const r=i.getAllByRole("status")[0],l=i.getAllByText(String(e.statusText))[0],d=i.getAllByRole("progressbar")[0];await s(l).toBeVisible(),await s(r).toBeEmptyDOMElement(),await s(l.getBoundingClientRect().left).toBeGreaterThan(d.getBoundingClientRect().right),await s(l.getBoundingClientRect().top).toBeLessThan(d.getBoundingClientRect().bottom)}),await o("offers the whole file name as the title",async()=>{const r=i.getAllByTitle(e.name)[0];await s(r).toHaveTextContent(e.name)}),await o("reaches both actions by keyboard, in order",async()=>{const r=i.getAllByRole("button",{name:`Retry ${h}`})[0],l=i.getAllByRole("button",{name:`Remove ${h}`})[0];await n.tab(),await s(r).toHaveFocus(),await n.tab(),await s(l).toHaveFocus()}),await o("activates the focused action from the keyboard",async()=>{fe.mockClear(),be.mockClear(),await n.keyboard("{Enter}"),await s(be).toHaveBeenCalledTimes(1),await s(fe).not.toHaveBeenCalled()})}},_e=[{label:"queued",props:{status:"queued",statusText:c.queued}},{label:"uploading, amount not known",props:{status:"uploading",statusText:"Starting upload"}},{label:"uploading at 0",props:{status:"uploading",progress:0,statusText:c.uploading}},{label:"uploading at 45%",props:{status:"uploading",progress:.45,statusText:c.uploading}},{label:"uploading at 100%",props:{status:"uploading",progress:1,statusText:c.uploading}},{label:"processing",props:{status:"processing",statusText:c.checking}},{label:"processing with progress",props:{status:"processing",progress:.3,statusText:`Checking ${y(.3)}`}},{label:"complete",props:{status:"complete",progress:1,statusText:c.uploaded}},{label:"error with two actions",props:{status:"error",statusText:c.failed,actions:a.createElement(a.Fragment,null,L(`Retry ${h}`),T(`Remove ${h}`))}},{label:"no meta, status text or actions",props:{status:"queued",meta:void 0,statusText:void 0,actions:void 0}}],pe="Next state",xe=({args:e,states:t})=>{const[o,n]=te.useState(0),{label:i,props:r}=t[o];return a.createElement(se,{space:"4"},a.createElement(p,{...e,progress:void 0,...r}),a.createElement(He,{onClick:()=>n(l=>(l+1)%t.length),size:"small",withDoubleClicks:!0},pe),a.createElement("p",null,i))},x=e=>{const{x:t,y:o,width:n,height:i}=e.getBoundingClientRect();return{x:t,y:o,width:n,height:i}},Jt=e=>{const{x:t,y:o,height:n}=x(e);return{x:t,y:o,height:n}},X={tags:R,render:e=>a.createElement(xe,{args:e,states:_e}),play:async({canvasElement:e,step:t,userEvent:o})=>{const n=w(e),i=e.querySelector(k),r=n.getAllByRole("button",{name:pe})[0],l=()=>{const u=x(i.children[3]);return{row:x(i),icon:x(i.children[0]),name:Jt(i.children[1]),statusLine:x(i.children[2]),actions:{y:u.y,height:u.height,farEdge:u.x+u.width}}};await document.fonts.ready;const d=l();await t("starts with no progress bar exposed",async()=>{await s(n.queryAllByRole("progressbar")).toHaveLength(0),await s(n.getAllByText(c.queued)[0]).toBeVisible()});for(const{label:u}of _e.slice(1))await t(`holds its place: ${u}`,async()=>{await o.click(r),await s(n.getAllByText(u)[0]).toBeVisible(),await s(l()).toEqual(d)})}},jt=[{label:"uploading at 45%",props:{status:"uploading",progress:.45,statusText:c.uploading}},{label:"processing",props:{status:"processing",statusText:c.checking}},{label:"error",props:{status:"error",statusText:c.failed}},{label:"uploading again",props:{status:"uploading",progress:.1,statusText:c.uploading}},{label:"complete",props:{status:"complete",progress:1,statusText:c.uploaded}}],K={tags:R,render:e=>a.createElement(xe,{args:e,states:jt}),play:async({canvasElement:e,step:t,userEvent:o})=>{const n=w(e),i=n.getAllByRole("status")[0],r=n.getAllByRole("button",{name:pe})[0],l=async d=>{await o.click(r),await s(n.getAllByText(d)[0]).toBeVisible(),await s(n.getAllByRole("status")[0]).toBe(i)};await t("mounts the live region empty, before there is news",async()=>{await s(i).toBeEmptyDOMElement(),await s(n.getAllByRole("progressbar")).toHaveLength(1)}),await t("says nothing for a step on the way",async()=>{await l("processing"),await s(i).toBeEmptyDOMElement(),await s(n.getAllByText(c.checking)[0]).toBeVisible(),await s(n.queryAllByRole("progressbar")).toHaveLength(0)}),await t("announces a failure",async()=>{await l("error"),await s(i).toHaveTextContent(c.failed),await s(n.getAllByText(c.failed)).toHaveLength(1),await s(n.queryAllByRole("progressbar")).toHaveLength(0)}),await t("empties the region on a retry",async()=>{await l("uploading again"),await s(i).toBeEmptyDOMElement(),await s(n.getAllByRole("progressbar")).toHaveLength(1)}),await t("announces completion",async()=>{await l("complete"),await Me(()=>s(i).toHaveTextContent(c.uploaded)),await s(n.getAllByText(c.uploaded)).toHaveLength(1),await s(n.queryAllByRole("progressbar")).toHaveLength(0)})}},Z={tags:R,args:{statusText:c.uploading},render:e=>a.createElement(se,{space:"2"},a.createElement(p,{...e,progress:1.7}),a.createElement(p,{...e,progress:-.5}),a.createElement(p,{...e,progress:.999}),a.createElement(p,{...e,progress:.58}),a.createElement(p,{...e,progress:Number.NaN}),a.createElement(p,{...e,progress:1,status:"complete",statusText:c.uploaded})),play:async({args:e,canvasElement:t,step:o})=>{const n=w(t),i=n.getAllByRole("progressbar");await o("clamps a value outside the range",async()=>{await s(i[0]).toHaveAttribute(B,"100"),await s(i[1]).toHaveAttribute(B,"0")}),await o("reads 100 only for a full bar",async()=>{await s(i[2]).toHaveAttribute(B,"99")}),await o("rounds to the nearest whole percentage",async()=>{await s(i[3]).toHaveAttribute(B,"58")}),await o("draws no bar when the amount is not a number, or the file is done",async()=>{await s(i).toHaveLength(4);const r=t.querySelectorAll(k),l=w(r[4]);await s(l.queryAllByRole("progressbar")).toHaveLength(0),await s(l.getByText(String(e.statusText))).toBeVisible(),await s(n.getAllByRole("status")[5]).toHaveTextContent(c.uploaded)})}},Qt=[{label:"first drawn complete",props:{status:"complete",progress:1,statusText:c.uploaded}},{label:"uploading at 85%",props:{status:"uploading",progress:.85,statusText:y(.85)}},{label:"complete",props:{status:"complete",progress:1,statusText:c.uploaded}}],qe=e=>e.getAnimations({subtree:!0}).filter(t=>t instanceof CSSAnimation),ee={name:"Interaction Test: finish",tags:R,parameters:{chromatic:{disableSnapshot:!0}},render:e=>a.createElement(xe,{args:e,states:Qt}),play:async({canvasElement:e,step:t,userEvent:o})=>{const n=w(e),i=e.querySelector(k),r=n.getAllByRole("status")[0],l=n.getAllByRole("button",{name:pe})[0],d=globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;await document.fonts.ready;const u=x(i).height;await t("a row first drawn complete is simply there",async()=>{await s(r).toHaveTextContent(c.uploaded),await s(qe(i)).toHaveLength(0)}),await o.click(l),await s(n.getAllByRole("progressbar")[0]).toHaveAttribute(B,"85"),await t("the bar is seen to reach the end",async()=>{await o.click(l),d?(await s(n.queryAllByRole("progressbar")).toHaveLength(0),await s(r).toHaveTextContent(c.uploaded)):(await s(n.getAllByRole("progressbar")[0]).toHaveAttribute(B,"100"),await s(r).toBeEmptyDOMElement()),await s(x(i).height).toBe(u)}),await t("then the outcome arrives in its place",async()=>{await Me(()=>s(r).toHaveTextContent(c.uploaded)),await s(n.queryAllByRole("progressbar")).toHaveLength(0);const g=qe(i);await s(g.length).toBe(d?0:3),await Promise.all(g.map(({finished:b})=>b)),await s(x(i).height).toBe(u),await s(n.getAllByText(c.uploaded)).toHaveLength(1)})}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:"{}",..._.parameters?.docs?.source},description:{story:"A file part-way through its upload. While `progress` is known the row draws\nthe bar, with `statusText` after it: here the figure, formatted by the\ncaller.",..._.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'queued',
    progress: undefined,
    statusText: COPY.queued
  }
}`,...q.parameters?.docs?.source},description:{story:"Waiting its turn. There is nothing to measure yet, so the row shows the status in words.",...q.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'uploading',
    progress: undefined,
    statusText: 'Starting upload'
  }
}`,...H.parameters?.docs?.source},description:{story:"Before the first progress figure arrives there is nothing to draw a bar\nfrom. Leave `progress` out and the row shows a turning ring and `statusText`\non the same line.",...H.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'uploading',
    progress: 0.7,
    statusText: percent(0.7)
  }
}`,...F.parameters?.docs?.source},description:{story:"The bytes are on their way and the amount is known, so the bar is drawn.",...F.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'processing',
    progress: undefined,
    progressLabel: \`Checking \${FILE_NAME}\`,
    statusText: COPY.checking
  }
}`,...M.parameters?.docs?.source},description:{story:`The file has arrived and the server is working on it. Most of the time the
amount is not known, so the status is in words, with a turning ring to show
it is moving.`,...M.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'processing',
    progress: 0.3,
    progressLabel: \`Checking \${FILE_NAME}\`,
    statusText: percent(0.3)
  }
}`,...P.parameters?.docs?.source},description:{story:"When the server does report how far through it is, pass `progress` and the\nbar comes back, with the figure after it.",...P.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'complete',
    progress: 1,
    statusText: COPY.uploaded
  }
}`,...S.parameters?.docs?.source},description:{story:"Done. The status takes a tick and the success colour, and the words still say so.",...S.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error',
    progress: undefined,
    statusText: COPY.failed,
    actions: <>
                {retryButton(\`Retry \${FILE_NAME}\`)}
                {removeButton(\`Remove \${FILE_NAME}\`)}
            </>
  }
}`,...C.parameters?.docs?.source},description:{story:`Failed. The status takes a warning glyph and the alert colour, and says
what went wrong. A retry sits beside the remove.`,...C.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    ...Failed.args,
    statusText: 'Upload failed. Check your connection and try again.'
  }
}`,...$.parameters?.docs?.source},description:{story:`A failure that needs a sentence. The reason drops under the size where the
row is narrow and wraps there, hanging beside its glyph, and the row grows:
nothing is cut.`,...$.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    meta: undefined,
    icon: undefined,
    status: 'queued',
    progress: undefined,
    statusText: undefined,
    actions: undefined
  }
}`,...U.parameters?.docs?.source},description:{story:"Only `name`, `status` and `progressLabel` are required. With no `meta`,\n`statusText` or `actions` the row keeps the status line and the action\nslot, so it is the same size as a full one. Shown for layout — a real row\nshould always carry `statusText`.",...U.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: args => <Stack space="2">
            {FILE_TYPES.map(({
      icon,
      name
    }) => <FileRow {...args} icon={icon} key={name} name={name} progressLabel={\`Uploading \${name}\`} />)}
        </Stack>,
  args: {
    status: 'complete',
    progress: undefined,
    statusText: COPY.uploaded,
    actions: undefined
  }
}`,...W.parameters?.docs?.source},description:{story:"`icon` takes any icon from `@autoguru/icons`. It is decorative, so the file\nname has to carry the type on its own. With no `icon` the row draws the\nplain `FileIcon`.",...W.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: args => <Box as="ul" display="flex" flexDirection="column" gap="2" role="list">
            {LISTED_FILES.map(file => <FileRow {...args} actions={<>
                            {file.canRetry ? retryButton(\`Retry \${file.name}\`) : null}
                            {removeButton(\`Remove \${file.name}\`)}
                        </>} as="li" icon={file.icon} key={file.name} meta={megabytes(file.megabytes)} name={file.name} progress={file.progress} progressLabel={file.progressLabel} status={file.status} statusText={file.statusText} />)}
        </Box>
}`,...G.parameters?.docs?.source},description:{story:'All five statuses as a list. Render each row `as="li"` inside a `ul` so the\npage says how many files there are. Overdrive\'s reset takes the markers off\nevery list, and Safari then stops reporting it as one, so give the `ul`\n`role="list"`. Every row is the same height, and the icons, names and\nremove buttons line up down the list.',...G.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: args => <Box as="ul" display="flex" flexDirection="column" gap="2" role="list" style={{
    maxInlineSize: '25rem'
  }}>
            {MANY_FILES.map(file => <FileRow {...args} actions={<>
                            {file.canRetry ? retryButton(\`Retry \${file.name}\`) : null}
                            {file.hasRemove ? removeButton(\`Remove \${file.name}\`) : null}
                        </>} as="li" icon={file.icon} key={file.name} meta={megabytes(file.megabytes)} name={file.name} progress={file.progress} progressLabel={file.progressLabel} status={file.status} statusText={file.statusText} />)}
        </Box>
}`,...D.parameters?.docs?.source},description:{story:`The densest use: a batch of files in a narrow panel, several on their way
at once. Sizes of different lengths, rows with two buttons, one and none,
and a name cut in the middle all sit in one list. The icons and the
remove buttons keep to their columns, and every bar ends at the same edge.`,...D.parameters?.docs?.description}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: renderBesideShortRow,
  args: {
    name: GERMAN_NAME,
    meta: megabytes(1234.5, 'de-DE'),
    status: 'error',
    progress: undefined,
    progressLabel: \`\${GERMAN_NAME} wird hochgeladen\`,
    statusText: GERMAN_STATUS,
    actions: <>
                {retryButton(\`\${GERMAN_NAME} erneut hochladen\`)}
                {removeButton(\`\${GERMAN_NAME} entfernen\`)}
            </>
  },
  play: playLongCopy
}`,...Y.parameters?.docs?.source},description:{story:`German copy, far longer than a row is meant to hold. The name keeps to its
line, cut in the middle so its extension shows. The status drops under the
size and wraps in full, so the row grows downwards. The icon and the buttons
stay where they are in a short row.

A screen reader reads the whole name, and the whole name is the \`title\` on
hover. A status this long moves the rows under it when it arrives, so keep
real ones to a few words and put the explanation beside the list.`,...Y.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: renderBesideShortRow,
  args: {
    name: JAPANESE_NAME,
    meta: megabytes(1234.5, 'ja-JP'),
    status: 'complete',
    progress: undefined,
    progressLabel: \`\${JAPANESE_NAME}をアップロード中\`,
    statusText: JAPANESE_STATUS,
    actions: removeButton(\`\${JAPANESE_NAME}を削除\`)
  },
  play: playLongCopy
}`,...V.parameters?.docs?.source},description:{story:"The same with Japanese copy, which has no spaces to break at.",...V.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: args => <Box as="ul" dir="rtl" display="flex" flexDirection="column" gap="2" lang="fa" role="list">
            {PERSIAN_FILES.map(file => <FileRow {...args} actions={<>
                            {file.retryLabel ? retryButton(file.retryLabel, undefined, 'تلاش دوباره') : null}
                            {removeButton(file.removeLabel, undefined, 'حذف')}
                        </>} as="li" icon={file.icon} key={file.name} meta={megabytes(file.megabytes, 'fa')} name={file.name} progress={file.progress} progressLabel={file.progressLabel} status={file.status} statusText={file.statusText} />)}
        </Box>
}`,...z.parameters?.docs?.source},description:{story:`Persian, set right to left. The row mirrors: the icon leads from the right,
the buttons sit on the left, and the bar fills from the right. A long name
is cut in the middle in either direction, and a file with a Latin name keeps
its own direction inside the row, so it reads left to right with its
extension at its end. A Persian name with a Latin run where it would be cut
— \`Q3-2026.pdf\` here — is cut at its end instead, so the run keeps its
order.`,...z.parameters?.docs?.description}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  render: args => <Stack space="2">
            {[{
      name: LONG_LATIN_NAME,
      icon: FilePdfIcon
    }, {
      name: JAPANESE_NAME,
      icon: FileCsvIcon
    }].map(({
      name,
      icon
    }) => <div key={name} style={{
      maxInlineSize: '20rem'
    }}>
                    <FileRow {...args} icon={icon} name={name} />
                </div>)}
        </Stack>,
  args: {
    status: 'complete',
    progress: undefined,
    statusText: COPY.uploaded
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await document.fonts.ready;
    const rows = canvasElement.querySelectorAll<HTMLElement>(ROW_SELECTOR);
    for (const [index, name] of [LONG_LATIN_NAME, JAPANESE_NAME].entries()) {
      const row = rows[index];
      const shown = within(row).getByTitle(name);
      const drawn = row.querySelector('[dir="auto"]') as HTMLElement;
      const stem = drawn.children[0];
      const tail = drawn.children[1];
      const extension = name.slice(name.lastIndexOf('.'));
      await step(\`keeps the name to one line: \${extension} \${index}\`, async () => {
        await expect(shown.getBoundingClientRect().height).toBeLessThanOrEqual(lineHeightOf(shown) + 1);
      });
      await step(\`cuts the stem and shows the end whole: \${index}\`, async () => {
        await expect(stem.scrollWidth).toBeGreaterThan(stem.clientWidth);
        await expect(tail.textContent?.endsWith(extension)).toBe(true);
        await expect(tail.scrollWidth).toBeLessThanOrEqual(tail.clientWidth);
        await expect(tail.getBoundingClientRect().right).toBeLessThanOrEqual(shown.getBoundingClientRect().right + 1);
      });
      await step(\`keeps the whole name for assistive technology: \${index}\`, async () => {
        // Matched on its own text: the copy that is read out, not the drawn pieces.
        await expectReadOut(within(row).getByText(name));
      });
    }
  }
}`,...J.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. In a narrow column a name far too
long for its line keeps to one line. The stem gives way and ends in an
ellipsis, the extension and the characters before it stay in view, and the
whole name is still in the DOM and in the \`title\`.`,...J.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  render: args => <div style={{
    maxInlineSize: '12rem'
  }}>
            <FileRow {...args} />
        </div>,
  args: {
    status: 'processing',
    progress: 0.3,
    statusText: \`Checking every row, \${percent(0.3)}\`
  },
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const row = canvasElement.querySelector(ROW_SELECTOR) as HTMLElement;
    const line = row.children[2];
    const bar = canvas.getAllByRole('progressbar')[0];
    const words = canvas.getAllByText(String(args.statusText))[0];
    await step('holds the status line to one line', async () => {
      await expect(line.getBoundingClientRect().height).toBeLessThanOrEqual(lineHeightOf(line) + 1);
    });
    await step('keeps the bar on that line, at a width worth drawing', async () => {
      await expect(bar.getBoundingClientRect().top).toBeGreaterThanOrEqual(line.getBoundingClientRect().top);
      await expect(bar.getBoundingClientRect().bottom).toBeLessThanOrEqual(line.getBoundingClientRect().bottom + 1);
      await expect(bar.getBoundingClientRect().width).toBeGreaterThanOrEqual(40);
    });
    await step('drops the words whole, and still reads them out', async () => {
      // Wrapped out of the line, where the line clips them.
      await expect(words.getBoundingClientRect().top).toBeGreaterThanOrEqual(line.getBoundingClientRect().bottom - 1);
      await expect(words).toHaveTextContent(String(args.statusText));
      await expectReadOut(words);
    });
  }
}`,...j.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. In a column too narrow for the
size, the narrowest bar and the words, the words give way whole: the bar
keeps its line and its width, and the row keeps its height.`,...j.parameters?.docs?.description}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  args: {
    status: 'uploading',
    progress: 0.456,
    statusText: percent(0.456),
    actions: <>
                {retryButton(\`Retry \${FILE_NAME}\`, onRetry)}
                {removeButton(\`Remove \${FILE_NAME}\`, onRemove)}
            </>
  },
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    await step('names the progress bar and reports its value', async () => {
      const bar = canvas.getAllByRole('progressbar', {
        name: args.progressLabel
      })[0];
      await expect(bar).toHaveAttribute('aria-valuemin', '0');
      await expect(bar).toHaveAttribute('aria-valuemax', '100');
      await expect(bar).toHaveAttribute(VALUE_NOW, '46');
    });
    await step('shows the status text beside the bar, and announces nothing yet', async () => {
      const status = canvas.getAllByRole('status')[0];
      const words = canvas.getAllByText(String(args.statusText))[0];
      const bar = canvas.getAllByRole('progressbar')[0];
      await expect(words).toBeVisible();
      await expect(status).toBeEmptyDOMElement();
      // On the bar's line, after it.
      await expect(words.getBoundingClientRect().left).toBeGreaterThan(bar.getBoundingClientRect().right);
      await expect(words.getBoundingClientRect().top).toBeLessThan(bar.getBoundingClientRect().bottom);
    });
    await step('offers the whole file name as the title', async () => {
      const name = canvas.getAllByTitle(args.name)[0];
      await expect(name).toHaveTextContent(args.name);
    });
    await step('reaches both actions by keyboard, in order', async () => {
      const retry = canvas.getAllByRole('button', {
        name: \`Retry \${FILE_NAME}\`
      })[0];
      const remove = canvas.getAllByRole('button', {
        name: \`Remove \${FILE_NAME}\`
      })[0];
      await userEvent.tab();
      await expect(retry).toHaveFocus();
      await userEvent.tab();
      await expect(remove).toHaveFocus();
    });
    await step('activates the focused action from the keyboard', async () => {
      onRetry.mockClear();
      onRemove.mockClear();
      await userEvent.keyboard('{Enter}');
      await expect(onRemove).toHaveBeenCalledTimes(1);
      await expect(onRetry).not.toHaveBeenCalled();
    });
  }
}`,...Q.parameters?.docs?.source},description:{story:`The progress bar's role, name and value, the live region, and the path to
the action buttons by keyboard.`,...Q.parameters?.docs?.description}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  render: args => <StateStepper args={args} states={LAYOUT_STATES} />,
  play: async ({
    canvasElement,
    step,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const row = canvasElement.querySelector(ROW_SELECTOR) as HTMLElement;
    const next = canvas.getAllByRole('button', {
      name: NEXT_STATE_LABEL
    })[0];
    const places = () => {
      const actions = boxOf(row.children[3]);
      return {
        row: boxOf(row),
        icon: boxOf(row.children[0]),
        name: startOf(row.children[1]),
        // The status line runs under the actions, so its whole box
        // holds, width included.
        statusLine: boxOf(row.children[2]),
        actions: {
          y: actions.y,
          height: actions.height,
          farEdge: actions.x + actions.width
        }
      };
    };
    await document.fonts.ready;
    const initial = places();
    await step('starts with no progress bar exposed', async () => {
      await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
      await expect(canvas.getAllByText(COPY.queued)[0]).toBeVisible();
    });
    for (const {
      label
    } of LAYOUT_STATES.slice(1)) {
      await step(\`holds its place: \${label}\`, async () => {
        await userEvent.click(next);
        await expect(canvas.getAllByText(label)[0]).toBeVisible();
        await expect(places()).toEqual(initial);
      });
    }
  }
}`,...X.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. The play function records where
the row and its pieces sit, steps the row through every state in turn —
each status, with and without a progress figure, with two actions and with
none, with and without \`meta\` and \`statusText\` — and asserts nothing has
moved after each. The row, the icon and the status line keep their boxes.
The name keeps its start and its height, and the action slot keeps its
height and its far edge: a second button takes its room from the name, so
the name's width is the one measure allowed to change.

It runs under \`bun run test:a11y\` (\`--project=storybook\`, real Chromium).
jsdom has neither layout nor stylesheets, so no unit test can reach this.`,...X.parameters?.docs?.description}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  render: args => <StateStepper args={args} states={ANNOUNCEMENT_STATES} />,
  play: async ({
    canvasElement,
    step,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const status = canvas.getAllByRole('status')[0];
    const next = canvas.getAllByRole('button', {
      name: NEXT_STATE_LABEL
    })[0];
    const advanceTo = async (label: string) => {
      await userEvent.click(next);
      await expect(canvas.getAllByText(label)[0]).toBeVisible();
      // The same element throughout: a region added along with its
      // news is not announced.
      await expect(canvas.getAllByRole('status')[0]).toBe(status);
    };
    await step('mounts the live region empty, before there is news', async () => {
      await expect(status).toBeEmptyDOMElement();
      await expect(canvas.getAllByRole('progressbar')).toHaveLength(1);
    });
    await step('says nothing for a step on the way', async () => {
      await advanceTo('processing');
      await expect(status).toBeEmptyDOMElement();
      await expect(canvas.getAllByText(COPY.checking)[0]).toBeVisible();
      await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
    });
    await step('announces a failure', async () => {
      await advanceTo('error');
      await expect(status).toHaveTextContent(COPY.failed);
      // Once only: the plain status text has given way to the region.
      await expect(canvas.getAllByText(COPY.failed)).toHaveLength(1);
      await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
    });
    await step('empties the region on a retry', async () => {
      await advanceTo('uploading again');
      await expect(status).toBeEmptyDOMElement();
      await expect(canvas.getAllByRole('progressbar')).toHaveLength(1);
    });
    await step('announces completion', async () => {
      await advanceTo('complete');

      // Once the bar has been seen to reach the end.
      await waitFor(() => expect(status).toHaveTextContent(COPY.uploaded));
      await expect(canvas.getAllByText(COPY.uploaded)).toHaveLength(1);
      await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
    });
  }
}`,...K.parameters?.docs?.source},description:{story:`Only the outcome is announced. The live region is on the page from the
start and stays empty while the file is on its way — the bar and the words
for a step in between are not news — then takes the status text when the
row fails or completes. A retry empties it again, so the next outcome is
announced too. The progress bar leaves the accessibility tree whenever it is
not drawn.`,...K.parameters?.docs?.description}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  args: {
    statusText: COPY.uploading
  },
  render: args => <Stack space="2">
            <FileRow {...args} progress={1.7} />
            <FileRow {...args} progress={-0.5} />
            <FileRow {...args} progress={0.999} />
            <FileRow {...args} progress={0.58} />
            <FileRow {...args} progress={Number.NaN} />
            <FileRow {...args} progress={1} status="complete" statusText={COPY.uploaded} />
        </Stack>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const bars = canvas.getAllByRole('progressbar');
    await step('clamps a value outside the range', async () => {
      await expect(bars[0]).toHaveAttribute(VALUE_NOW, '100');
      await expect(bars[1]).toHaveAttribute(VALUE_NOW, '0');
    });
    await step('reads 100 only for a full bar', async () => {
      await expect(bars[2]).toHaveAttribute(VALUE_NOW, '99');
    });
    await step('rounds to the nearest whole percentage', async () => {
      // 0.58 * 100 is 57.99999999999999 in floating point.
      await expect(bars[3]).toHaveAttribute(VALUE_NOW, '58');
    });
    await step('draws no bar when the amount is not a number, or the file is done', async () => {
      await expect(bars).toHaveLength(4);

      // The row with no amount shows its status in words alone.
      const rows = canvasElement.querySelectorAll<HTMLElement>(ROW_SELECTOR);
      const noAmount = within(rows[4]);
      await expect(noAmount.queryAllByRole('progressbar')).toHaveLength(0);
      await expect(noAmount.getByText(String(args.statusText))).toBeVisible();
      await expect(canvas.getAllByRole('status')[5]).toHaveTextContent(COPY.uploaded);
    });
  }
}`,...Z.parameters?.docs?.source},description:{story:`What the bar reports at the ends of its range and beyond them, and when it
is not drawn at all. The first four rows draw a bar; the last two do not.
The play function counts across the whole canvas, so the story is drawn
once (\`skip-themes\`) rather than once per theme.`,...Z.parameters?.docs?.description}}};ee.parameters={...ee.parameters,docs:{...ee.parameters?.docs,source:{originalSource:`{
  name: 'Interaction Test: finish',
  tags: TEST_ONLY_TAGS,
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  render: args => <StateStepper args={args} states={FINISH_STATES} />,
  play: async ({
    canvasElement,
    step,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const row = canvasElement.querySelector(ROW_SELECTOR) as HTMLElement;
    const status = canvas.getAllByRole('status')[0];
    const next = canvas.getAllByRole('button', {
      name: NEXT_STATE_LABEL
    })[0];
    const reduced = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
    await document.fonts.ready;
    const height = boxOf(row).height;
    await step('a row first drawn complete is simply there', async () => {
      await expect(status).toHaveTextContent(COPY.uploaded);
      await expect(animationsIn(row)).toHaveLength(0);
    });
    await userEvent.click(next);
    await expect(canvas.getAllByRole('progressbar')[0]).toHaveAttribute(VALUE_NOW, '85');
    await step('the bar is seen to reach the end', async () => {
      await userEvent.click(next);
      if (reduced) {
        await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
        await expect(status).toHaveTextContent(COPY.uploaded);
      } else {
        await expect(canvas.getAllByRole('progressbar')[0]).toHaveAttribute(VALUE_NOW, '100');
        // Not announced until the outcome is drawn.
        await expect(status).toBeEmptyDOMElement();
      }
      await expect(boxOf(row).height).toBe(height);
    });
    await step('then the outcome arrives in its place', async () => {
      await waitFor(() => expect(status).toHaveTextContent(COPY.uploaded));
      await expect(canvas.queryAllByRole('progressbar')).toHaveLength(0);
      const arriving = animationsIn(row);
      await expect(arriving.length).toBe(reduced ? 0 : 3);
      await Promise.all(arriving.map(({
        finished
      }) => finished));
      await expect(boxOf(row).height).toBe(height);
      // Announced once: the plain status text has given way to the
      // region.
      await expect(canvas.getAllByText(COPY.uploaded)).toHaveLength(1);
    });
  }
}`,...ee.parameters?.docs?.source},description:{story:`A regression guard for the finish. A file that completes while its bar
shows keeps the bar, full, for a moment, so the bar is seen to reach the
end; then the outcome fades in where it was and its tick grows in. The row
keeps its height throughout, and the outcome is announced once. A row first
drawn as complete does not animate, and under reduced motion the outcome
replaces the bar at once.`,...ee.parameters?.docs?.description}}};const Sa=["Standard","Queued","UploadingWithoutProgress","Uploading","Processing","ProcessingWithProgress","Complete","Failed","FailedWithAReason","RequiredPropsOnly","FileTypeIcons","AsListItems","ManyFiles","LongCopyInGerman","LongCopyInJapanese","RightToLeft","NameStaysOnOneLine","BarKeepsItsLine","InteractionTest","ZeroLayoutShift","StatusAnnouncement","ProgressBounds","FinishInteractionTest"];export{G as AsListItems,j as BarKeepsItsLine,S as Complete,C as Failed,$ as FailedWithAReason,W as FileTypeIcons,ee as FinishInteractionTest,Q as InteractionTest,Y as LongCopyInGerman,V as LongCopyInJapanese,D as ManyFiles,J as NameStaysOnOneLine,M as Processing,P as ProcessingWithProgress,Z as ProgressBounds,q as Queued,U as RequiredPropsOnly,z as RightToLeft,_ as Standard,K as StatusAnnouncement,F as Uploading,H as UploadingWithoutProgress,X as ZeroLayoutShift,Sa as __namedExportsOrder,Ut as default};
