import{F as T,r as pe,u as te,e as n,m as Ie,H as ze,B as he,S as de}from"./iframe-D5kSnteo.js";import{B as ye}from"./Button-CMjyfk43.js";import{I as Oe}from"./Inline-C6Cw0UkT.js";import{T as Ce}from"./Text-BmrJfQe0.js";import{u as ue,I as me}from"./Icon-BF0MFoD2.js";/* empty css                              */import{V as fe}from"./VisuallyHidden-C8OoQOzi.js";import{I as Re}from"./CheckIcon-D69xTMoh.js";import{I as Se}from"./CaretRightIcon-CQPV0hGx.js";import"./preload-helper-PPVm8Dsz.js";import"./ProgressSpinner-DiIsEn_k.js";import"./resolveResponsiveProps-DrMIjYNp.js";var Pe=T({defaultClassName:"x41sgn0",variantClassNames:{arrangement:{vertical:"x41sgn1",horizontal:"x41sgn2"}},defaultVariants:{arrangement:"vertical"},compoundVariants:[]}),He=T({defaultClassName:"x41sgn3",variantClassNames:{size:{large:"x41sgn4",small:"x41sgn5"},selected:{true:"x41sgn6",false:"x41sgn7"},onDark:{true:"x41sgn8",false:"x41sgn9"}},defaultVariants:{size:"large",selected:!1,onDark:!1},compoundVariants:[[{selected:!0,onDark:!1},"x41sgna"],[{selected:!0,onDark:!0},"x41sgnb"]]}),Ve=T({defaultClassName:"x41sgnc",variantClassNames:{size:{large:"x41sgnd",small:"x41sgne"},selected:{true:"x41sgnf",false:"x41sgng"},onDark:{true:"x41sgnh",false:"x41sgni"}},defaultVariants:{size:"large",selected:!1,onDark:!1},compoundVariants:[[{selected:!1,onDark:!0},"x41sgnj"],[{selected:!0,onDark:!0},"x41sgnk"]]}),_e=T({defaultClassName:"x41sgnl",variantClassNames:{layout:{horizontal:"x41sgnm",vertical:"x41sgnn"}},defaultVariants:{layout:"horizontal"},compoundVariants:[]}),De=T({defaultClassName:"x41sgno",variantClassNames:{layout:{horizontal:"x41sgnp",vertical:"x41sgnq"}},defaultVariants:{layout:"horizontal"},compoundVariants:[]}),Ge="x41sgnr",Ye=T({defaultClassName:"x41sgns",variantClassNames:{layout:{horizontal:"x41sgnt",vertical:"x41sgnu"},size:{large:"x41sgnv",small:"x41sgnw"}},defaultVariants:{layout:"horizontal",size:"large"},compoundVariants:[[{layout:"horizontal",size:"large"},"x41sgnx"],[{layout:"horizontal",size:"small"},"x41sgny"],[{layout:"vertical",size:"large"},"x41sgnz"],[{layout:"vertical",size:"small"},"x41sgn10"]]}),Ue="x41sgn11",Fe="x41sgn12",Me="x41sgn13",We=T({defaultClassName:"x41sgn14",variantClassNames:{selected:{true:"x41sgn15",false:"x41sgn16"},upcoming:{true:"x41sgn17",false:"x41sgn18"},onDark:{true:"x41sgn19",false:"x41sgn1a"}},defaultVariants:{selected:!1,upcoming:!1,onDark:!1},compoundVariants:[[{selected:!1,onDark:!0},"x41sgn1b"],[{selected:!0,onDark:!0},"x41sgn1c"]]}),je=T({defaultClassName:"x41sgn1d",variantClassNames:{upcoming:{true:"x41sgn1e",false:"x41sgn1f"}},defaultVariants:{upcoming:!1},compoundVariants:[]}),Qe="x41sgn1g",$e="x41sgn1h",Ze="x41sgn1i",Je=T({defaultClassName:"x41sgn1j",variantClassNames:{first:{true:"x41sgn1k",false:"x41sgn1l"}},defaultVariants:{first:!1},compoundVariants:[]});const Ke={large:"medium",small:"small"},ae=({number:e,label:s,hideLabel:a=!1,arrangement:o="vertical",size:l="large",selected:c=!1,completed:d=!1,completedLabel:i,onDark:r=!1,className:u,testId:f})=>{const m=d&&!c,[C]=pe.useState(m),[p,g]=pe.useState(!1);!p&&m!==C&&g(!0),ue(!m||i,'StepProgress: a ticked step needs a completedLabel (with completedIndicator="tick", or completed on StepProgressItem), or assistive technology cannot tell it from the rest.');const{Component:b,componentProps:E}=te({as:"span",className:[Pe({arrangement:o}),u],odComponent:"step-progress-item",testId:f}),{Component:ne,componentProps:re}=te({as:"span",className:[He({size:l,selected:c,onDark:r}),m&&Qe,m&&r&&$e]});return n.createElement(b,{...E,...Ie({completed:m})},n.createElement(ne,{...re},m?n.createElement(n.Fragment,null,n.createElement(me,{className:p?Ze:void 0,icon:Re,size:Ke[l]}),i?n.createElement(fe,{as:"span"},i):null):e),s&&a?n.createElement(fe,{as:"span"},s):null,s&&!a?n.createElement("span",{className:Ve({size:l,selected:c,onDark:r})},s):null)};ae.displayName="StepProgressItem";try{ae.displayName="StepProgressItem",ae.__docgenInfo={description:"A single numbered step: a circle carrying the step's position, with an\noptional label beside or beneath it. Set `completed` to swap the number for a\ntick.\n\n`StepProgressItem` is presentational — it carries no list or current-position\nsemantics of its own. Use `StepProgress` to render a sequence, which supplies\nthe surrounding `nav`/`ol` and marks the current step for assistive\ntechnology. Reach for `StepProgressItem` directly only when you are building a\nlayout `StepProgress` does not cover, and supply those semantics yourself.",displayName:"StepProgressItem",props:{number:{defaultValue:null,description:"The position shown inside the circle, 1-based.",name:"number",required:!0,type:{name:"number"}},label:{defaultValue:null,description:`The step's name. Keep it to one to three words — a long label wraps and
pushes the circles in a sequence out of alignment.`,name:"label",required:!1,type:{name:"ReactNode"}},hideLabel:{defaultValue:{value:"false"},description:`Renders the label to assistive technology only, leaving a bare numbered
circle on screen. The number alone does not say what the step is, so the
label is still required.`,name:"hideLabel",required:!1,type:{name:"boolean"}},arrangement:{defaultValue:{value:"vertical"},description:"`vertical` puts the label under the circle, `horizontal` beside it.",name:"arrangement",required:!1,type:{name:"enum",value:[{value:'"horizontal"'},{value:'"vertical"'}]}},size:{defaultValue:{value:"large"},description:"Circle diameter and the type scale that follows it — `large` is a 32px\ncircle, `small` a 24px one.",name:"size",required:!1,type:{name:"enum",value:[{value:'"small"'},{value:'"large"'}]}},selected:{defaultValue:{value:"false"},description:"Marks this step as the user's current position, filling the circle.",name:"selected",required:!1,type:{name:"boolean"}},completed:{defaultValue:{value:"false"},description:`Marks a step the user has already been through: the circle takes a
tint and a green ring, and shows a green tick in place of the number.
The circle keeps its size, so nothing around it moves. \`selected\` wins
when both are set — the current step always shows its number.`,name:"completed",required:!1,type:{name:"boolean"}},completedLabel:{defaultValue:null,description:`The completed state in words, for example a translated "Completed". It
is not drawn: assistive technology reads it in place of the tick, so
the state never rests on the tick alone. Pass it whenever \`completed\`
is set; it has no effect otherwise.`,name:"completedLabel",required:!1,type:{name:"string"}},onDark:{defaultValue:{value:"false"},description:`Restyles the step for a dark panel or hero — labels go white, the
selected circle takes the brand accent, and a completed circle goes
solid green with a white tick.`,name:"onDark",required:!1,type:{name:"boolean"}},className:{defaultValue:null,description:"Additional class names merged after the component's own styles.",name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const Xe={large:"3",small:"2"},Le=({layout:e,size:s})=>{const{Component:a,componentProps:o}=te({as:"span",className:Ye({layout:e,size:s}),odComponent:"step-progress-connector","aria-hidden":!0});return n.createElement(a,{...o},e==="horizontal"?n.createElement(me,{icon:Se,size:"medium"}):n.createElement("span",{className:Ue}))};Le.displayName="StepProgressConnector";const L=({variant:e="steps",steps:s,activeStep:a,completedIndicator:o="number",completedLabel:l,groupLabels:c,groupLabelLevel:d,layout:i="horizontal",size:r="large",onDark:u=!1,hideLabels:f=!1,className:m,testId:C,"aria-label":p="Progress"})=>{ue(s.length>=2,"StepProgress: a sequence needs at least two steps — use a progress bar for anything shorter.");const g=e==="steps"&&o==="tick";ue(!g||l,'StepProgress: completedIndicator="tick" needs a completedLabel, or assistive technology cannot tell a completed step from the rest.');const{Component:b,componentProps:E}=te({as:"nav",className:m,odComponent:"step-progress",testId:C,"aria-label":p}),{Component:ne,componentProps:re}=te({as:"ol",className:e==="stages"?Fe:_e({layout:i})});if(e==="stages")return n.createElement(b,{...E},n.createElement(ne,{...re},s.map((A,y)=>{const v=y+1===a,z=y+1>a;return n.createElement("li",{className:Me,key:y,...v?{"aria-current":"step"}:{}},y>0?n.createElement("span",{"aria-hidden":!0,className:je({upcoming:z}),"data-od-component":"step-progress-connector"},n.createElement(me,{icon:Se,size:"small"})):null,n.createElement("span",{className:We({selected:v,upcoming:z,onDark:u})},A))})));const Ne=i==="horizontal"?"vertical":"horizontal",be=A=>{const y=i==="vertical"?c?.[A]:void 0;return y===null||typeof y=="boolean"||y===""?void 0:y},qe=(A,y)=>{const v={className:Je({first:y===0}),color:u?"reverse":"secondary",size:Xe[r],weight:"bold"};return d?n.createElement(ze,{as:d,...v},A):n.createElement(Ce,{as:"span",display:"block",...v},A)};return n.createElement(b,{...E},n.createElement(ne,{...re},s.map((A,y)=>{const v=y+1,z=v===a,we=be(v),Be=y<s.length-1&&be(v+1)===void 0;return n.createElement("li",{className:De({layout:i}),key:y,...z?{"aria-current":"step"}:{}},we===void 0?null:qe(we,y),n.createElement(ae,{arrangement:Ne,className:i==="horizontal"?Ge:void 0,completed:g&&v<a,completedLabel:l,hideLabel:f,label:A,number:v,onDark:u,selected:z,size:r}),Be?n.createElement(Le,{layout:i,size:r}):null)})))};L.displayName="StepProgress";try{L.displayName="StepProgress",L.__docgenInfo={description:'Shows the user where they are in a multi-step flow — a checkout, a wizard, a\nlong form — as a sequence of numbered steps joined by connectors.\n\nProgress is linear and driven entirely by `activeStep`; the component holds no\nstate of its own. In the default `steps` variant there is no "completed"\nappearance, so steps the user has already been through look the same as the\nones ahead; `completedIndicator="tick"` opts in to one. The `stages` variant\nis a flat text-only row instead, where the stages ahead of the current one\nfade.\n\nIt renders a `nav` landmark around an ordered list, with the current step\nmarked `aria-current="step"`. The steps are not interactive — this reports\nposition, it does not navigate.',displayName:"StepProgress",props:{variant:{defaultValue:{value:"steps"},description:"`steps` draws each step as a numbered circle with its label; `stages`\ndraws a flat text-only row — the current stage goes semibold and the\nstages ahead of it fade until the user reaches them. `stages` is always\nhorizontal at one size, so `layout`, `size` and `hideLabels` have no\neffect on it, and neither do `completedIndicator` and `groupLabels`.",name:"variant",required:!1,type:{name:"enum",value:[{value:'"steps"'},{value:'"stages"'}]}},steps:{defaultValue:null,description:`The step names, in order. The array's length is the number of steps —
the design covers three to five.`,name:"steps",required:!0,type:{name:"ReactNode[]"}},activeStep:{defaultValue:null,description:'The user\'s current position in the flow, 1-based. In the `steps` variant,\nsteps behind it are drawn the same as steps ahead of it unless\n`completedIndicator` is `tick`: the design has no "completed" state by\ndefault. In the `stages` variant, stages ahead of it fade. One past the\nlast step leaves no step current, with every step behind it.',name:"activeStep",required:!0,type:{name:"number"}},completedIndicator:{defaultValue:{value:"number"},description:"What the circle of a step behind `activeStep` shows. `number` keeps the\nstep's number, so a step the user has been through looks like one\nstill to come. `tick` swaps the number for a green tick on a tinted\ncircle ringed in green, or with `onDark` a white tick on a solid green\ncircle. The circle keeps its size, so moving through the flow shifts\nnothing.\nPass `completedLabel` with it. `steps` variant only.",name:"completedIndicator",required:!1,type:{name:"enum",value:[{value:'"number"'},{value:'"tick"'}]}},completedLabel:{defaultValue:null,description:'The completed state in words, for example a translated "Completed". It\nis not drawn: assistive technology reads it on every step that shows a\ntick, so the state never rests on the tick alone. Pass it whenever\n`completedIndicator` is `tick`; it has no effect otherwise.',name:"completedLabel",required:!1,type:{name:"string"}},groupLabels:{defaultValue:null,description:"Labels that split a vertical sequence into named groups, keyed by the\n1-based number of the step each sits above: `{ 1: 'Account', 4: 'Fleet' }`\nnames steps 1 to 3 and steps 4 onward. The connector into a step that\nstarts a group is left out, so each group reads as its own run. Each\nlabel sits inside its step's list item and is read before the step, so\nthe list keeps one item per step. It is text unless `groupLabelLevel`\nis set. Drawn only by `layout=\"vertical\"` in the `steps` variant; a key\nwith no matching step, or a label of `null`, `true`, `false` or `''`,\nis ignored.",name:"groupLabels",required:!1,type:{name:"Record<number, ReactNode>"}},groupLabelLevel:{defaultValue:null,description:`Makes each group label a real heading at this level, so assistive
technology can list and jump between the groups. Pick the level that
fits the page's heading outline; the look is the same at every level.
Leave it unset when the groups should not join the outline, and each
label is text.`,name:"groupLabelLevel",required:!1,type:{name:"enum",value:[{value:'"h2"'},{value:'"h3"'},{value:'"h4"'},{value:'"h5"'},{value:'"h6"'}]}},layout:{defaultValue:{value:"horizontal"},description:`\`horizontal\` runs the steps across with their labels beneath — for wide
containers and three to five short steps. Every step takes the same
width, set by the longest label in the sequence, so the circles keep an
even pitch whatever the copy says; the row is still only as wide as it
needs to be. \`vertical\` runs them down with their labels beside — for
narrow columns and longer labels.`,name:"layout",required:!1,type:{name:"enum",value:[{value:'"horizontal"'},{value:'"vertical"'}]}},size:{defaultValue:{value:"large"},description:"Circle diameter — 32px at `large`, 24px at `small` — and the type scale\nthat follows it, applied to every step. Do not mix sizes within one\nsequence.",name:"size",required:!1,type:{name:"enum",value:[{value:'"small"'},{value:'"large"'}]}},onDark:{defaultValue:{value:"false"},description:"Restyles the sequence for a dark panel or hero.",name:"onDark",required:!1,type:{name:"boolean"}},hideLabels:{defaultValue:{value:"false"},description:"Drops the labels to assistive technology only, leaving a row of numbered\ncircles — a fallback for widths that cannot fit the labels. Prefer the\n`vertical` layout where there is room for it. Group labels stay drawn.",name:"hideLabels",required:!1,type:{name:"boolean"}},"aria-label":{defaultValue:{value:"Progress"},description:`Names the navigation landmark, distinguishing it from any other on the
page.`,name:"aria-label",required:!1,type:{name:"string"}},className:{defaultValue:null,description:"Additional class names merged after the component's own styles.",name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:t,within:w}=__STORYBOOK_MODULE_TEST__,et=`
\`StepProgress\` tells the user where they are in a multi-step flow — a
checkout, a wizard, a long form — as a numbered sequence joined by connectors.

> ⚠️ **It reports position, it does not navigate.** Nothing in it is clickable.

\`activeStep\` is the whole model. The component holds no state: move the user
forward or back by changing that number. In the default \`steps\` variant there
is deliberately **no completed state** — a step the user has already been
through looks exactly like one they have not reached yet. The \`stages\`
variant does show where the user has been: the stages ahead of the current one
fade.

**Completed tick (opt-in).** \`completedIndicator="tick"\` swaps the number of
every step behind the current one for a green tick on a tinted circle ringed in
green. The three states then read in order: the current step is solid, a
finished step is ringed in green, and a step still to come is ringed in grey.
With \`onDark\` a finished step is a solid green circle with a white tick.
The circle keeps its size, so moving through the flow shifts nothing. A tick
that replaces a number fades in as it grows to size, except for people who ask
their system for less motion. Pass
\`completedLabel\` with it: it is not drawn, it is the completed state in words
for assistive technology, so the state never rests on the tick alone.

**Group labels (opt-in).** In the \`vertical\` layout, \`groupLabels\` puts a
heading above the first step of each group — \`{ 1: 'Account', 4: 'Fleet' }\`.
The connector into a step that starts a group is left out, so each group reads
as its own run. The list still holds one item per step. Set \`groupLabelLevel\`
to make each label a real heading at the level that fits the page's outline;
unset, each label is text.

**Copy.** Every word on screen and every word read out arrives through props:
\`steps\`, \`groupLabels\`, \`completedLabel\` and \`aria-label\`. Pass translated
text for all four.

Layout and sizing options are covered in the props table below. Each variant
is documented next to its example. The single circle-and-label primitive,
\`StepProgressItem\`, is exported for layouts this component does not cover —
its props are on the **StepProgressItem** tab of the props table. It is purely
presentational: it carries no list or current-position semantics, so you have
to supply those yourself.
`,I=["Your details","Vehicle","Booking","Payment"],oe="inline-radio",wt={title:"Primitives/Indicators/Step Progress",component:L,subcomponents:{StepProgressItem:ae},tags:["new"],parameters:{docs:{description:{component:et}}},args:{steps:I,activeStep:2},argTypes:{variant:{control:oe,options:["steps","stages"]},activeStep:{control:{type:"number",min:1,max:8,step:1}},completedIndicator:{control:oe,options:["number","tick"]},groupLabels:{control:"object"},layout:{control:oe,options:["horizontal","vertical"]},size:{control:oe,options:["large","small"]},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},O={},R={args:{layout:"vertical"}},P={args:{variant:"stages"}},H={render:e=>n.createElement(de,{space:"7"},[3,4,5].map(s=>n.createElement(de,{key:s,space:"3"},n.createElement(Ce,{size:"3",color:"soft"},`${s} steps`),n.createElement(L,{...e,activeStep:2,"aria-label":`Progress with ${s} steps`,steps:["Your details","Vehicle","Booking","Payment","Confirm"].slice(0,s)}))))},V={args:{hideLabels:!0}},_={args:{onDark:!0},render:e=>n.createElement(he,{backgroundColor:"hard",borderRadius:"md",padding:"6"},n.createElement(L,{...e}))},tt=900,ve=e=>{const{left:s,width:a}=e.getBoundingClientRect();return s+a/2},D={tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{viewports:[1024]}},decorators:[e=>n.createElement("div",{style:{width:tt}},n.createElement(e,null))],args:{steps:["Fleet","Account","Payment authorisation","MIC Setup"],activeStep:3},play:async({canvasElement:e,step:s})=>{await document.fonts.ready;const a=e.querySelector('[data-od-component="step-progress"]');await t(a).not.toBeNull();const o=a.querySelector("ol"),l=Array.from(a.querySelectorAll('[data-od-component="step-progress-item"]'),r=>r.firstElementChild),c=Array.from(a.querySelectorAll('[data-od-component="step-progress-connector"]')),d=l.map(r=>ve(r)),i=d.slice(1).map((r,u)=>r-d[u]);await s("every step sits at the same pitch",async()=>{await t(i).toHaveLength(3);const r=Math.max(...i)-Math.min(...i);await t(r).toBeLessThan(1)}),await s("each caret sits between the pair it joins",async()=>{await t(c).toHaveLength(3),c.forEach((r,u)=>{const f=(d[u]+d[u+1])/2;t(Math.abs(ve(r)-f)).toBeLessThan(1)})}),await s("the row is sized by its labels, not its container",async()=>{const r=o?.parentElement;await t(o).not.toBeNull(),await t(r).not.toBeNull(),await t(o.getBoundingClientRect().width).toBeLessThan(r.getBoundingClientRect().width)})}},h={completed:"Completed",setUp:"Set-up steps",steps:["Create account","Verify email","Two-factor authentication","Your organisation","Upload files","Connect feeds","Build your Foundry"],groups:{1:"Secure your account",4:"Set up your fleet"}},S={args:{activeStep:3,completedIndicator:"tick",completedLabel:h.completed},play:async({canvasElement:e,step:s})=>{await s("keeps a label under its circle centred",async()=>{const a=e.querySelector(q).lastElementChild;await t(getComputedStyle(a).textAlign).toBe("center")})}},G={args:{...S.args,hideLabels:!0}},Y={args:{...S.args,layout:"vertical",onDark:!0},render:e=>n.createElement(he,{backgroundColor:"hard",borderRadius:"md",padding:"6"},n.createElement(L,{...e}))},U={args:{...S.args,layout:"vertical",size:"small"}},F={args:{...S.args,activeStep:I.length+1}},x={args:{"aria-label":h.setUp,activeStep:2,groupLabels:h.groups,layout:"vertical",steps:[...h.steps]}},M={args:{...x.args,groupLabels:{4:h.groups[4]}}},W={args:{...x.args,groupLabelLevel:"h3"},play:async({args:e,canvasElement:s,step:a})=>{const o=w(s).getAllByRole("navigation",{name:e["aria-label"]})[0];await a("names each group with a heading at the level given",async()=>{const l=w(o).getAllByRole("heading",{level:3});await t(l.map(c=>c.textContent)).toEqual(Object.values(h.groups))})}},N={args:{...x.args,activeStep:5,completedIndicator:"tick",completedLabel:h.completed,size:"small"}},j={args:{...N.args,onDark:!0},render:e=>n.createElement(he,{backgroundColor:"hard",borderRadius:"md",padding:"6"},n.createElement(L,{...e}))},ce=["test","!autodocs","skip-themes"],Q={tags:ce,args:{...x.args,activeStep:3,completedIndicator:"tick",completedLabel:h.completed,groupLabels:{1:"Start",2:"Set up your fleet",7:"Finish"}}},$={tags:ce,args:{...x.args,hideLabels:!0},play:async({args:e,canvasElement:s,step:a})=>{const o=w(s).getAllByRole("navigation",{name:e["aria-label"]})[0];await a("keeps each group label on screen",async()=>{for(const l of Object.values(h.groups))await t(w(o).getByText(l)).toBeVisible()})}},ee="aria-current",q='[data-od-component="step-progress-item"]',ke='[data-od-component="step-progress-connector"]',at=240,Te=e=>n.createElement("div",{style:{width:at}},e()),le=e=>e.firstElementChild,B=e=>{const{x:s,y:a,width:o,height:l}=e.getBoundingClientRect();return{x:s,y:a,width:o,height:l}},ge=e=>Array.from(e.querySelectorAll(q),s=>le(s)),ie=e=>{const s=B(e);return ge(e).map(a=>{const o=B(a);return{...o,x:o.x-s.x,y:o.y-s.y}})},Ee=async({args:e,canvasElement:s,step:a})=>{await document.fonts.ready;const o=w(s).getAllByRole("navigation",{name:e["aria-label"]})[0],l=w(o).getAllByRole("list")[0],c=w(l).getAllByRole("listitem"),d=ge(l);await a("keeps every step inside the rail",async()=>{const{right:i}=o.getBoundingClientRect();await t(l.scrollWidth).toBeLessThanOrEqual(l.clientWidth);for(const r of c)await t(r.getBoundingClientRect().right).toBeLessThanOrEqual(i)}),await a("wraps the longest label instead of cutting it",async()=>{const r=Array.from(l.querySelectorAll(q),f=>f.lastElementChild).reduce((f,m)=>(m.textContent??"").length>(f.textContent??"").length?m:f),u=Number.parseFloat(getComputedStyle(r).lineHeight);await t(r.getBoundingClientRect().height).toBeGreaterThan(u*1.5),await t(r.scrollWidth).toBeLessThanOrEqual(r.clientWidth)}),await a("starts each line of a wrapped label at the leading edge",async()=>{const i=l.querySelector(q).lastElementChild;await t(getComputedStyle(i).textAlign).toBe("start")}),await a("keeps every circle the same size and in one column",async()=>{const i=B(d[0]);for(const r of d){const u=B(r);await t(u.width).toBe(i.width),await t(u.height).toBe(i.height),await t(u.x).toBe(i.x)}})},Z={tags:["test"],decorators:[Te],args:{"aria-label":"Einrichtungsschritte",activeStep:4,completedIndicator:"tick",completedLabel:"Abgeschlossen",groupLabelLevel:"h3",groupLabels:{1:"Sichern Sie Ihr Benutzerkonto zuverlässig ab",4:"Richten Sie Ihren Fuhrpark vollständig ein"},layout:"vertical",size:"small",steps:["Benutzerkonto erstellen","E-Mail-Adresse bestätigen","Zwei-Faktor-Authentifizierung einrichten","Angaben zu Ihrer Organisation","Fahrzeugdaten und Wartungshistorie hochladen","Datenquellen verbinden","Ihre Foundry wird aufgebaut"]},play:Ee},J={tags:["test"],decorators:[Te],args:{"aria-label":"セットアップの手順",activeStep:4,completedIndicator:"tick",completedLabel:"完了",groupLabels:{1:"アカウントを安全に保護するための設定",4:"フリートの情報を登録して準備する"},layout:"vertical",size:"small",steps:["アカウントを作成","メールアドレスを確認","二要素認証を設定してアカウントを保護","組織の情報を入力","車両データと整備履歴のファイルをアップロード","データフィードを接続","Foundryを構築しています"]},play:Ee},se={back:"Back",next:"Next"},xe=e=>e.getAttribute(ee)==="step",st=()=>{const e=document.createElement("div");e.style.transition="opacity 1s",document.body.append(e);const s=getComputedStyle(e).transitionProperty==="none";return e.remove(),s},nt=(e,s)=>e.getAnimations().filter(a=>a instanceof CSSTransition&&a.transitionProperty===s),Ae=({sequences:e})=>{const[s]=e,a=s.steps.length+1,[o,l]=pe.useState(s.activeStep);return n.createElement(de,{space:"5"},e.map(c=>n.createElement(L,{...c,activeStep:o,key:c["aria-label"]})),n.createElement(Oe,{space:"2"},n.createElement(ye,{onClick:()=>l(c=>Math.max(1,c-1)),size:"small",withDoubleClicks:!0},se.back),n.createElement(ye,{onClick:()=>l(c=>Math.min(a,c+1)),size:"small",withDoubleClicks:!0},se.next)))},K={tags:ce,args:{...N.args,activeStep:1},render:e=>n.createElement(Ae,{sequences:[e]}),play:async({args:e,canvasElement:s,step:a,userEvent:o})=>{const l=w(s),c=l.getAllByRole("navigation",{name:e["aria-label"]})[0],d=w(c).getAllByRole("list")[0],i=w(d).getAllByRole("listitem"),[r,u,,f]=i,m=l.getAllByRole("button",{name:se.next})[0],C=l.getAllByRole("button",{name:se.back})[0];await a("is a named landmark around an ordered list",async()=>{await t(d.tagName).toBe("OL"),await t(i).toHaveLength(e.steps.length)}),await a("starts with the first step current and no tick",async()=>{await t(r).toHaveAttribute(ee,"step"),await t(w(d).queryAllByText(h.completed)).toHaveLength(0),await t(le(r.querySelector(q))).toHaveTextContent("1")}),await a("puts each group heading inside the step it sits above",async()=>{await t(w(r).getAllByText(h.groups[1])[0]).toBeVisible(),await t(w(f).getAllByText(h.groups[4])[0]).toBeVisible(),await t(f.textContent).toBe(`${h.groups[4]}4${h.steps[3]}`)}),await a("leaves out the connector into a group",async()=>{await t(d.querySelectorAll(ke)).toHaveLength(e.steps.length-2),await t(i[2].querySelectorAll(ke)).toHaveLength(0)}),await a("ticks a step once the user moves past it",async()=>{await o.click(m),await t(u).toHaveAttribute(ee,"step"),await t(r).not.toHaveAttribute(ee);const p=le(r.querySelector(q)),[g]=w(p).getAllByText(h.completed);await t(p).toHaveTextContent(h.completed),await t(p).not.toHaveTextContent("1"),await t(g.closest('[aria-hidden="true"]')).toBeNull(),await t(g.getBoundingClientRect().width).toBeLessThanOrEqual(1);const b=p.querySelector("svg");await t(b).not.toBeNull(),await t(b?.closest('[aria-hidden="true"]')).not.toBeNull(),await t(r.querySelector(q)).toHaveAttribute("data-completed")}),await a("ticks every step once the flow is finished",async()=>{for(let p=2;p<=e.steps.length;p+=1)await o.click(m);await t(d.querySelectorAll("[aria-current]")).toHaveLength(0),await t(w(d).getAllByText(h.completed)).toHaveLength(e.steps.length)}),await a("gives a step its number back on the way back",async()=>{for(let p=1;p<=e.steps.length;p+=1)await o.click(C);await t(r).toHaveAttribute(ee,"step"),await t(w(d).queryAllByText(h.completed)).toHaveLength(0)}),await a("holds nothing that takes focus",async()=>{await t(c.querySelectorAll("a[href], button, input, [tabindex]")).toHaveLength(0)}),await a("the step that becomes current takes its colour over a moment",async()=>{const p=i.findIndex(E=>xe(E));await o.click(m);const g=i[p+1];await t(xe(g)).toBe(!0);const b=le(g.querySelector(q));await t(nt(b,"background-color")).toHaveLength(st()?0:1),await o.click(C),await Promise.all(document.getAnimations().map(({finished:E})=>E))})}},k={grouped:"Grouped, with ticks",ticks:"Row, with ticks",numbers:"Row, with numbers",largeTicks:"Large row, with ticks",largeNumbers:"Large row, with numbers"},X={tags:ce,parameters:{chromatic:{viewports:[1024]}},args:{...N.args,activeStep:1},render:e=>n.createElement(Ae,{sequences:[{...e,"aria-label":k.grouped},{...e,"aria-label":k.ticks,groupLabels:void 0,layout:"horizontal",steps:I},{...e,"aria-label":k.numbers,completedIndicator:"number",groupLabels:void 0,layout:"horizontal",steps:I},{...e,"aria-label":k.largeTicks,groupLabels:void 0,layout:"horizontal",size:"large",steps:I},{...e,"aria-label":k.largeNumbers,completedIndicator:"number",groupLabels:void 0,layout:"horizontal",size:"large",steps:I}]}),play:async({args:e,canvasElement:s,step:a,userEvent:o})=>{await document.fonts.ready;const l=w(s),c=g=>l.getAllByRole("navigation",{name:g})[0],d=c(k.grouped),i=c(k.ticks),r=c(k.numbers),u=c(k.largeTicks),f=c(k.largeNumbers),m=l.getAllByRole("button",{name:se.next})[0],C=()=>({grouped:B(d),groupedCircles:ge(d).map(g=>B(g)),ticks:B(i),tickCircles:ie(i),numberCircles:ie(r),largeTicks:B(u),largeTickCircles:ie(u),largeNumberCircles:ie(f)}),p=C();await a("starts with every row drawn alike",async()=>{await t(p.groupedCircles).toHaveLength(e.steps.length),await t(p.tickCircles).toHaveLength(I.length),await t(p.tickCircles).toEqual(p.numberCircles),await t(p.largeTickCircles).toEqual(p.largeNumberCircles)});for(let g=2;g<=e.steps.length+1;g+=1)await a(`holds every box at position ${g}`,async()=>{await o.click(m);const b=C();await t(b.grouped).toEqual(p.grouped),await t(b.groupedCircles).toEqual(p.groupedCircles),await t(b.ticks).toEqual(p.ticks),await t(b.tickCircles).toEqual(b.numberCircles),await t(b.largeTicks).toEqual(p.largeTicks),await t(b.largeTickCircles).toEqual(b.largeNumberCircles)});await a("ended with every step ticked",async()=>{await t(w(d).getAllByText(h.completed)).toHaveLength(e.steps.length)})}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:"{}",...O.parameters?.docs?.source},description:{story:`Each step is a circle carrying its 1-based position, with an optional label.
The current step's circle fills, its number goes bold and its label goes
semibold. Connectors — a caret in horizontal layout, a short rule in
vertical — are drawn between steps, never before the first or after the
last, and are hidden from assistive technology.`,...O.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'vertical'
  }
}`,...R.parameters?.docs?.source},description:{story:`Steps run down with their labels beside the circles. Horizontal is the
tighter layout, but it needs labels of one to three words — when they no
longer fit, switch to \`vertical\` rather than letting them wrap, which
pushes the circles out of alignment.`,...R.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'stages'
  }
}`,...P.parameters?.docs?.source},description:{story:"The flat, text-only row from the design's `Stages` set — no circles, carets\nbetween the names. Unlike the default variant, it does show where the user\nhas been: past stages sit at full strength, the current one goes semibold,\nand upcoming stages fade along with the caret leading into each. Always\nhorizontal at one size — `layout`, `size` and `hideLabels` have no effect.",...P.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: args => <Stack space="7">
            {[3, 4, 5].map(count => <Stack key={count} space="3">
                    <Text size="3" color="soft">
                        {\`\${count} steps\`}
                    </Text>
                    <StepProgress {...args} activeStep={2} aria-label={\`Progress with \${count} steps\`} steps={['Your details', 'Vehicle', 'Booking', 'Payment', 'Confirm'].slice(0, count)} />
                </Stack>)}
        </Stack>
}`,...H.parameters?.docs?.source},description:{story:"The design covers three to five steps.",...H.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    hideLabels: true
  }
}`,...V.parameters?.docs?.source},description:{story:"`hideLabels` is the last resort for a width neither layout survives. The\nlabels stay in the accessibility tree, so a screen reader still hears them —\nbut bare numbers say nothing about the flow, so reach for `vertical` first.",...V.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    onDark: true
  },
  render: args => <Box backgroundColor="hard" borderRadius="md" padding="6">
            <StepProgress {...args} />
        </Box>
}`,..._.parameters?.docs?.source},description:{story:`\`onDark\` restyles the sequence for a dark panel or hero: unselected labels
turn white, the circles keep their white fill but take a white ring, and the
current step's circle and label take the brand accent. It does not paint a
background — the surface is the consumer's job.`,..._.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      viewports: [1024]
    }
  },
  decorators: [Story => <div style={{
    width: ROW_MEASURING_WIDTH
  }}>
                <Story />
            </div>],
  args: {
    steps: ['Fleet', 'Account', 'Payment authorisation', 'MIC Setup'],
    activeStep: 3
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await document.fonts.ready;

    // A decorator may render the story more than once in the one canvas,
    // so the geometry is read off a single sequence rather than the canvas.
    const row = canvasElement.querySelector('[data-od-component="step-progress"]');
    await expect(row).not.toBeNull();
    const list = row!.querySelector('ol');
    /* eslint-disable unicorn/prefer-spread -- the build target does not
       down-level NodeList iteration, so spreading one fails typecheck. */
    const circles = Array.from(row!.querySelectorAll('[data-od-component="step-progress-item"]'), item => item.firstElementChild as HTMLElement);
    const carets = Array.from(row!.querySelectorAll('[data-od-component="step-progress-connector"]'));
    /* eslint-enable unicorn/prefer-spread */

    const circleCentres = circles.map(circle => horizontalCentre(circle));
    const gaps = circleCentres.slice(1).map((position, index) => position - circleCentres[index]);
    await step('every step sits at the same pitch', async () => {
      await expect(gaps).toHaveLength(3);
      // Sub-pixel layout means these land a fraction apart rather than
      // exactly equal, so compare the spread against a 1px tolerance.
      const spread = Math.max(...gaps) - Math.min(...gaps);
      await expect(spread).toBeLessThan(1);
    });
    await step('each caret sits between the pair it joins', async () => {
      await expect(carets).toHaveLength(3);
      carets.forEach((caret, index) => {
        const midpoint = (circleCentres[index] + circleCentres[index + 1]) / 2;
        expect(Math.abs(horizontalCentre(caret) - midpoint)).toBeLessThan(1);
      });
    });
    await step('the row is sized by its labels, not its container', async () => {
      const parent = list?.parentElement;
      await expect(list).not.toBeNull();
      await expect(parent).not.toBeNull();
      await expect(list!.getBoundingClientRect().width).toBeLessThan(parent!.getBoundingClientRect().width);
    });
  }
}`,...D.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. The labels are deliberately
mismatched — \`Fleet\` against \`Payment authorisation\` — because that is the
case the component used to get wrong: the caret sat in a fixed cell at the
end of each label, so the distance between two circles followed the copy
rather than the layout. Every other story here uses labels of a similar
length, which is why the defect survived review.

It is covered twice over, because neither mechanism alone is enough. The
\`play\` function measures the geometry, which no unit test can reach — jsdom
has neither layout nor stylesheets — but it runs under \`yarn test:a11y\`
(\`--project=storybook\`, real Chromium) and CI runs only \`--project=
unit-tests\`, so it is a local and future check rather than a gate today. The
Chromatic snapshot is the half that does run on every review, and uneven
spacing is exactly the kind of regression a picture catches.

It measures one row in a container with room for it, which is the only place
the even pitch holds: squeeze the row and the columns hit their min-content
floor at different widths. So it fixes its own width rather than inheriting
the viewport's, takes the wide Chromatic viewport only, and opts out of the
per-theme Chromatic decorator — three stacked copies of the row put nine
extra circles in the canvas and the geometry is read off all of them.`,...D.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    activeStep: 3,
    completedIndicator: 'tick',
    completedLabel: COPY.completed
  },
  play: async ({
    canvasElement,
    step
  }) => {
    await step('keeps a label under its circle centred', async () => {
      const label = canvasElement.querySelector(ITEM)!.lastElementChild as HTMLElement;
      await expect(getComputedStyle(label).textAlign).toBe('center');
    });
  }
}`,...S.parameters?.docs?.source},description:{story:'`completedIndicator="tick"` shows where the user has been: every step\nbehind the current one swaps its number for a green tick on a tinted circle\nringed in green. The current step keeps its number and its fill, and the\nsteps ahead are unchanged. `completedLabel` is read out on each ticked step\nand is not drawn.',...S.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    ...CompletedTick.args,
    hideLabels: true
  }
}`,...G.parameters?.docs?.source},description:{story:"The tick with `hideLabels`: a row of circles alone still shows how far the\nuser has come. The labels and the completed state stay in the accessibility\ntree.",...G.parameters?.docs?.description}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    ...CompletedTick.args,
    layout: 'vertical',
    onDark: true
  },
  render: args => <Box backgroundColor="hard" borderRadius="md" padding="6">
            <StepProgress {...args} />
        </Box>
}`,...Y.parameters?.docs?.source},description:{story:`The tick on a dark surface, in the vertical layout so the sequence fits a
narrow panel. A completed circle
goes solid green with a white tick, so it reads apart from the white circles
of the steps still to come and from the brighter accent of the current step.`,...Y.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    ...CompletedTick.args,
    layout: 'vertical',
    size: 'small'
  }
}`,...U.parameters?.docs?.source},description:{story:"The tick in the vertical layout at the `small` size, where it is 16px inside a 24px circle.",...U.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ...CompletedTick.args,
    activeStep: STEPS.length + 1
  }
}`,...F.parameters?.docs?.source},description:{story:`One past the last step leaves no step current, with every step behind it —
the state of a flow the user has finished.`,...F.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': COPY.setUp,
    activeStep: 2,
    groupLabels: COPY.groups,
    layout: 'vertical',
    steps: [...COPY.steps]
  }
}`,...x.parameters?.docs?.source},description:{story:"`groupLabels` splits a vertical sequence into named groups. Each key is the\n1-based number of the step its heading sits above. The connector into a\nstep that starts a group is left out and the heading takes its room, so\neach group reads as its own run. The horizontal layout and the `stages`\nvariant do not draw them.",...x.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...GroupLabels.args,
    groupLabels: {
      4: COPY.groups[4]
    }
  }
}`,...M.parameters?.docs?.source},description:{story:`A sequence can open without a group. With no label on step 1, the first
steps run under no heading and the first group starts further down.`,...M.parameters?.docs?.description}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    ...GroupLabels.args,
    groupLabelLevel: 'h3'
  },
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const nav = within(canvasElement).getAllByRole('navigation', {
      name: args['aria-label']
    })[0];
    await step('names each group with a heading at the level given', async () => {
      const headings = within(nav).getAllByRole('heading', {
        level: 3
      });
      await expect(headings.map(heading => heading.textContent)).toEqual(Object.values(COPY.groups));
    });
  }
}`,...W.parameters?.docs?.source},description:{story:"`groupLabelLevel` makes each group label a real heading, here `h3`, so a\nscreen reader can list the groups and jump between them. The look is the\nsame as text labels.",...W.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...GroupLabels.args,
    activeStep: 5,
    completedIndicator: 'tick',
    completedLabel: COPY.completed,
    size: 'small'
  }
}`,...N.parameters?.docs?.source},description:{story:"Both additions together at the `small` size — the rail of a long set-up\nflow. The first group is behind the user and the second is under way.",...N.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...GroupLabelsWithTick.args,
    onDark: true
  },
  render: args => <Box backgroundColor="hard" borderRadius="md" padding="6">
            <StepProgress {...args} />
        </Box>
}`,...j.parameters?.docs?.source},description:{story:`On a dark surface the group headings go white with the step labels, and
each completed circle goes solid green with a white tick.`,...j.parameters?.docs?.description}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  args: {
    ...GroupLabels.args,
    activeStep: 3,
    completedIndicator: 'tick',
    completedLabel: COPY.completed,
    groupLabels: {
      1: 'Start',
      2: 'Set up your fleet',
      7: 'Finish'
    }
  }
}`,...Q.parameters?.docs?.source},description:{story:"Group edge cases at the `large` size with the tick: a group of one step, and\na group that starts on the last step.",...Q.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  args: {
    ...GroupLabels.args,
    hideLabels: true
  },
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const nav = within(canvasElement).getAllByRole('navigation', {
      name: args['aria-label']
    })[0];
    await step('keeps each group label on screen', async () => {
      for (const groupLabel of Object.values(COPY.groups)) {
        await expect(within(nav).getByText(groupLabel)).toBeVisible();
      }
    });
  }
}`,...$.parameters?.docs?.source},description:{story:"`hideLabels` hides the step labels only. The group labels stay drawn.",...$.parameters?.docs?.description}}};Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  decorators: [inRail],
  args: {
    'aria-label': 'Einrichtungsschritte',
    activeStep: 4,
    completedIndicator: 'tick',
    completedLabel: 'Abgeschlossen',
    // Headings here and text in the Japanese story, so both forms wrap.
    groupLabelLevel: 'h3',
    groupLabels: {
      1: 'Sichern Sie Ihr Benutzerkonto zuverlässig ab',
      4: 'Richten Sie Ihren Fuhrpark vollständig ein'
    },
    layout: 'vertical',
    size: 'small',
    steps: ['Benutzerkonto erstellen', 'E-Mail-Adresse bestätigen', 'Zwei-Faktor-Authentifizierung einrichten', 'Angaben zu Ihrer Organisation', 'Fahrzeugdaten und Wartungshistorie hochladen', 'Datenquellen verbinden', 'Ihre Foundry wird aufgebaut']
  },
  play: playLongCopy
}`,...Z.parameters?.docs?.source},description:{story:`German copy in a narrow rail, to show long strings are drawn in full. Step
labels and group headings wrap onto more lines, each line starting at the
leading edge, and the circles keep their size and their column.`,...Z.parameters?.docs?.description}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  decorators: [inRail],
  args: {
    'aria-label': 'セットアップの手順',
    activeStep: 4,
    completedIndicator: 'tick',
    completedLabel: '完了',
    groupLabels: {
      1: 'アカウントを安全に保護するための設定',
      4: 'フリートの情報を登録して準備する'
    },
    layout: 'vertical',
    size: 'small',
    steps: ['アカウントを作成', 'メールアドレスを確認', '二要素認証を設定してアカウントを保護', '組織の情報を入力', '車両データと整備履歴のファイルをアップロード', 'データフィードを接続', 'Foundryを構築しています']
  },
  play: playLongCopy
}`,...J.parameters?.docs?.source},description:{story:"The same with Japanese copy, which has no spaces to break at.",...J.parameters?.docs?.description}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  args: {
    ...GroupLabelsWithTick.args,
    activeStep: 1
  },
  render: args => <Flow sequences={[args]} />,
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getAllByRole('navigation', {
      name: args['aria-label']
    })[0];
    const list = within(nav).getAllByRole('list')[0];
    const items = within(list).getAllByRole('listitem');
    const [first, second,, fourth] = items;
    const next = canvas.getAllByRole('button', {
      name: CONTROLS.next
    })[0];
    const back = canvas.getAllByRole('button', {
      name: CONTROLS.back
    })[0];
    await step('is a named landmark around an ordered list', async () => {
      await expect(list.tagName).toBe('OL');
      await expect(items).toHaveLength(args.steps.length);
    });
    await step('starts with the first step current and no tick', async () => {
      await expect(first).toHaveAttribute(ARIA_CURRENT, 'step');
      await expect(within(list).queryAllByText(COPY.completed)).toHaveLength(0);
      await expect(circleOf(first.querySelector(ITEM)!)).toHaveTextContent('1');
    });
    await step('puts each group heading inside the step it sits above', async () => {
      await expect(within(first).getAllByText(COPY.groups[1])[0]).toBeVisible();
      await expect(within(fourth).getAllByText(COPY.groups[4])[0]).toBeVisible();
      // Read before the step, so a listener hears the group first.
      await expect(fourth.textContent).toBe(\`\${COPY.groups[4]}4\${COPY.steps[3]}\`);
    });
    await step('leaves out the connector into a group', async () => {
      // One between each pair of steps, less the one into the second
      // group. The first group has no step before it.
      await expect(list.querySelectorAll(CONNECTOR)).toHaveLength(args.steps.length - 2);
      await expect(items[2].querySelectorAll(CONNECTOR)).toHaveLength(0);
    });
    await step('ticks a step once the user moves past it', async () => {
      await userEvent.click(next);
      await expect(second).toHaveAttribute(ARIA_CURRENT, 'step');
      await expect(first).not.toHaveAttribute(ARIA_CURRENT);
      const circle = circleOf(first.querySelector(ITEM)!);
      const [words] = within(circle).getAllByText(COPY.completed);

      // The number gives way to the tick and its words.
      await expect(circle).toHaveTextContent(COPY.completed);
      await expect(circle).not.toHaveTextContent('1');
      // In the accessibility tree, and clipped so that it is not drawn.
      await expect(words.closest('[aria-hidden="true"]')).toBeNull();
      await expect(words.getBoundingClientRect().width).toBeLessThanOrEqual(1);
      // The tick is drawn, and is decoration.
      const tick = circle.querySelector('svg');
      await expect(tick).not.toBeNull();
      await expect(tick?.closest('[aria-hidden="true"]')).not.toBeNull();
      await expect(first.querySelector(ITEM)).toHaveAttribute('data-completed');
    });
    await step('ticks every step once the flow is finished', async () => {
      for (let move = 2; move <= args.steps.length; move += 1) {
        await userEvent.click(next);
      }
      await expect(list.querySelectorAll('[aria-current]')).toHaveLength(0);
      await expect(within(list).getAllByText(COPY.completed)).toHaveLength(args.steps.length);
    });
    await step('gives a step its number back on the way back', async () => {
      for (let move = 1; move <= args.steps.length; move += 1) {
        await userEvent.click(back);
      }
      await expect(first).toHaveAttribute(ARIA_CURRENT, 'step');
      await expect(within(list).queryAllByText(COPY.completed)).toHaveLength(0);
    });
    await step('holds nothing that takes focus', async () => {
      await expect(nav.querySelectorAll('a[href], button, input, [tabindex]')).toHaveLength(0);
    });
    await step('the step that becomes current takes its colour over a moment', async () => {
      const before = items.findIndex(item => isCurrent(item));
      await userEvent.click(next);
      const after = items[before + 1];
      await expect(isCurrent(after)).toBe(true);
      const circle = circleOf(after.querySelector(ITEM)!);
      await expect(colourFades(circle, 'background-color')).toHaveLength(transitionsOff() ? 0 : 1);
      await userEvent.click(back);
      // Left at rest, the buttons included, so a snapshot never
      // lands mid-fade.
      await Promise.all(document.getAnimations().map(({
        finished
      }) => finished));
    });
  }
}`,...K.parameters?.docs?.source},description:{story:`The landmark and its list, the current step, the tick and its words, the
group headings, and a move forward and back through the flow.`,...K.parameters?.docs?.description}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  parameters: {
    chromatic: {
      viewports: [1024]
    }
  },
  args: {
    ...GroupLabelsWithTick.args,
    activeStep: 1
  },
  render: args => <Flow sequences={[{
    ...args,
    'aria-label': LAYOUT_SEQUENCES.grouped
  }, {
    ...args,
    'aria-label': LAYOUT_SEQUENCES.ticks,
    groupLabels: undefined,
    layout: 'horizontal',
    steps: STEPS
  }, {
    ...args,
    'aria-label': LAYOUT_SEQUENCES.numbers,
    completedIndicator: 'number',
    groupLabels: undefined,
    layout: 'horizontal',
    steps: STEPS
  }, {
    ...args,
    'aria-label': LAYOUT_SEQUENCES.largeTicks,
    groupLabels: undefined,
    layout: 'horizontal',
    size: 'large',
    steps: STEPS
  }, {
    ...args,
    'aria-label': LAYOUT_SEQUENCES.largeNumbers,
    completedIndicator: 'number',
    groupLabels: undefined,
    layout: 'horizontal',
    size: 'large',
    steps: STEPS
  }]} />,
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const sequence = (name: string) => canvas.getAllByRole('navigation', {
      name
    })[0];
    const grouped = sequence(LAYOUT_SEQUENCES.grouped);
    const ticks = sequence(LAYOUT_SEQUENCES.ticks);
    const numbers = sequence(LAYOUT_SEQUENCES.numbers);
    const largeTicks = sequence(LAYOUT_SEQUENCES.largeTicks);
    const largeNumbers = sequence(LAYOUT_SEQUENCES.largeNumbers);
    const next = canvas.getAllByRole('button', {
      name: CONTROLS.next
    })[0];
    const measure = () => ({
      grouped: boxOf(grouped),
      groupedCircles: circlesIn(grouped).map(circle => boxOf(circle)),
      ticks: boxOf(ticks),
      tickCircles: circleOffsetsIn(ticks),
      numberCircles: circleOffsetsIn(numbers),
      largeTicks: boxOf(largeTicks),
      largeTickCircles: circleOffsetsIn(largeTicks),
      largeNumberCircles: circleOffsetsIn(largeNumbers)
    });
    const before = measure();
    await step('starts with every row drawn alike', async () => {
      await expect(before.groupedCircles).toHaveLength(args.steps.length);
      await expect(before.tickCircles).toHaveLength(STEPS.length);
      await expect(before.tickCircles).toEqual(before.numberCircles);
      await expect(before.largeTickCircles).toEqual(before.largeNumberCircles);
    });

    // From the first step to one past the last of the longer sequence,
    // which takes the shorter rows past their own end too.
    for (let position = 2; position <= args.steps.length + 1; position += 1) {
      await step(\`holds every box at position \${position}\`, async () => {
        await userEvent.click(next);
        const now = measure();
        await expect(now.grouped).toEqual(before.grouped);
        await expect(now.groupedCircles).toEqual(before.groupedCircles);
        await expect(now.ticks).toEqual(before.ticks);
        await expect(now.tickCircles).toEqual(now.numberCircles);
        await expect(now.largeTicks).toEqual(before.largeTicks);
        await expect(now.largeTickCircles).toEqual(now.largeNumberCircles);
      });
    }
    await step('ended with every step ticked', async () => {
      await expect(within(grouped).getAllByText(COPY.completed)).toHaveLength(args.steps.length);
    });
  }
}`,...X.parameters?.docs?.source},description:{story:`Nothing moves as the user goes through the flow. The play function measures
five sequences that share one position, at every position from the first
step to one past the last:

- the vertical, grouped sequence with ticks keeps its own box and every
  circle's box exactly;
- the horizontal row with ticks keeps its own box (its position and
  height; the landmark fills the width), and each of its circles
  sits exactly where the matching circle of the row with numbers sits, so
  the swap from number to tick adds no movement of its own;
- the same pair of rows again at the \`large\` size, where the tick is 20px
  inside a 32px circle.

The rows are compared with each other, not with their own first position,
because the current label goes semibold in both — that is how the component
was drawn before the tick, and it can nudge a row of labels by a fraction of
a pixel.`,...X.parameters?.docs?.description}}};const yt=["Standard","Vertical","Stages","StepCounts","LabelsHidden","OnDark","EvenSpacing","CompletedTick","CompletedTickLabelsHidden","CompletedTickOnDark","CompletedTickVertical","AllCompleted","GroupLabels","GroupLabelsFromALaterStep","GroupLabelsAsHeadings","GroupLabelsWithTick","GroupLabelsWithTickOnDark","GroupLabelsShortGroups","GroupLabelsLabelsHidden","LongCopyGerman","LongCopyJapanese","InteractionTest","ZeroLayoutShift"];export{F as AllCompleted,S as CompletedTick,G as CompletedTickLabelsHidden,Y as CompletedTickOnDark,U as CompletedTickVertical,D as EvenSpacing,x as GroupLabels,W as GroupLabelsAsHeadings,M as GroupLabelsFromALaterStep,$ as GroupLabelsLabelsHidden,Q as GroupLabelsShortGroups,N as GroupLabelsWithTick,j as GroupLabelsWithTickOnDark,K as InteractionTest,V as LabelsHidden,Z as LongCopyGerman,J as LongCopyJapanese,_ as OnDark,P as Stages,O as Standard,H as StepCounts,R as Vertical,X as ZeroLayoutShift,yt as __namedExportsOrder,wt as default};
