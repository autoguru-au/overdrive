import{u as me,n as be,c as ye,e as t,S as g,q as we,B as M,r as ve}from"./iframe-DfdXKZAF.js";import{B as ie}from"./Button-CRaUnQOg.js";import{d as Te,T as Z,a as $,b as Q,c as ee}from"./TableRowGroup-BKAx8AQK.js";import{T as m}from"./Text-5yjjoKAW.js";import{i as fe,d as Ee,c as Ae,t as te,r as Se}from"./ActivityBadge.css-DQPTWUMx.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-1_SSfLu2.js";import"./resolveResponsiveProps-DgdjiNNH.js";/* empty css                            */import"./ProgressSpinner-zWNcpNj5.js";import"./ProgressSpinner.css-Djq2xolo.js";import"./Button.css-B_Ja1lhY.js";/* empty css                              *//* empty css                                     */import"./flex-mCJTcNCf.js";import"./ArrowsDownUpIcon-qtf_JDBD.js";import"./IntentStripe-B-HmiU4X.js";/* empty css                                    */import"./CaretDownIcon-DuIBK_TQ.js";const ae=e=>e!=null&&typeof e!="boolean"&&e!=="",l=({status:e,label:a,detail:s,className:i,testId:o})=>{const c=ae(a),d=ae(s),{Component:h,componentProps:p}=me({as:"span",className:ye(Se,i),odComponent:"activity-badge",testId:o,...be({status:e})});return c?t.createElement(h,{...p},t.createElement("span",{"aria-hidden":!0,className:fe},t.createElement("span",{className:Ee({status:e})})),t.createElement("span",{className:Ae},t.createElement(m,{className:te,color:"primary",size:"3"},a),d?t.createElement(m,{className:te,color:"secondary",size:"2"},s):null)):null};l.displayName="ActivityBadge";try{l.displayName="ActivityBadge",l.__docgenInfo={description:`ActivityBadge is a small coloured dot that reports whether something is
active, pending or inactive, with the status in words beside it.

The dot is never the only signal. The type requires a visible \`label\`, which
is the badge's only name, and the dot beside it is decorative. The type
cannot see copy that draws nothing, such as an empty string: then the badge
draws nothing at all, never a bare dot, so make sure the copy is there.

All copy comes from the caller. The dot holds a fixed box and the text one
line, so changing the status moves nothing around the badge.`,displayName:"ActivityBadge",props:{status:{defaultValue:null,description:"Activity status. It sets the dot: `active` green, `pending` amber, `inactive` red.",name:"status",required:!0,type:{name:"enum",value:[{value:'"active"'},{value:'"inactive"'},{value:'"pending"'}]}},label:{defaultValue:null,description:`The status in words, shown beside the dot. Colour alone never carries
the status, so it is required. It is the badge's only name for
assistive technology; the dot is decorative and hidden from it.`,name:"label",required:!0,type:{name:"ActivityBadgeLabel"}},detail:{defaultValue:null,description:"Secondary text after the label, such as how long ago the status\nchanged. Format it for the reader's locale before passing it in, for\nexample with `Intl.RelativeTimeFormat`.",name:"detail",required:!1,type:{name:"ReactNode"}},className:{defaultValue:null,description:"Additional class names merged after the component's own styles.",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:n,within:S}=__STORYBOOK_MODULE_TEST__,xe=`
An activity badge is a small coloured dot that says whether something is
active, pending or inactive, with the status in words beside it.

| \`status\` | Dot | Token |
| --- | --- | --- |
| \`active\` | Green | \`color.success.foreground\` |
| \`pending\` | Amber | \`color.warning.foreground\` |
| \`inactive\` | Red | \`color.alert.foreground\` |

## Activity Badge or Badge

Use an activity badge for the live state of a thing, in a status column or
beside a name: is it running, waiting or stopped. Use \`Badge\` for a
category or a count that labels content and does not change by itself.

## Saying the status in words

The dot is never the only signal. Every badge shows its status as text:
\`label\` is required, and the dot beside it is decorative. The label is the
badge's only name for assistive technology, which does not see the dot.

The type only sees that a label was passed. With an empty string, such as a
translation that has not loaded, the badge draws nothing at all: a dot is
never shown without its words.

In forced-colours mode every dot is painted like the text, so there the words
are all there is.

All copy comes from the caller, already translated. The component holds no
text of its own.

## Detail

\`detail\` is secondary text after the label, such as how long ago the status
changed. Format it for the reader's locale before passing it in, for example
with \`Intl.RelativeTimeFormat\`.

## Layout

The dot is a saturated core in a soft halo of the same hue. It holds a fixed
box, one line of text tall, and sits on the first line of the label. The detail
is set one size smaller than the label, so the status reads first. Long copy
wraps beside the dot, and the detail drops under the label when the two do not
fit on a line. Nothing is ever cut short.

The badge sits on the baseline of the text beside it. Give it clear space
from that text, more than the gap between its own dot and label, so the dot
stays with its label.

The label is body ink, so the badge is made for the page and for light
surfaces. It is not for a dark surface.

Changing the status never moves the dot or the line. The badge is as wide as
its copy, so where the label changes with the status, give the badge a place
of fixed width, such as a table column.
`,G=["active","pending","inactive"],r={active:"Active",pending:"Pending",inactive:"Inactive"},w=(e,a="en-AU",s="minute",i="long")=>new Intl.RelativeTimeFormat(a,{numeric:"auto",style:i}).format(-e,s),A=(e,a)=>w(e,"en-AU",a,"short"),T=w(2),re=[2,12,45],Be="Roadworthy inspection",se={alignItems:"baseline",columnGap:we.space[3],display:"flex",flexWrap:"wrap"},V={vehicle:"Vehicle",status:"Status"},Le={active:"On",pending:"Due",inactive:"Off"},Oe="Kraftfahrzeughaftpflichtversicherung",Ce={inlineSize:152},Re={active:"فعال",pending:"در انتظار",inactive:"غیرفعال"},ke=[{backgroundColor:"inactive",status:"active"},{backgroundColor:"successBackgroundSubtle",status:"active"},{backgroundColor:"warningBackgroundSubtle",status:"pending"},{backgroundColor:"alertBackgroundSubtle",status:"inactive"}],le=[{name:"Toyota HiLux",registration:"1ABC 234",status:"active",changed:A(2,"minute")},{name:"Ford Ranger",registration:"1DEF 567",status:"pending",changed:A(45,"minute")},{name:"Kia Sorento",registration:"1GHI 890",status:"active",changed:A(3,"hour")},{name:"Nissan Navara",registration:"1JKL 123",status:"inactive",changed:A(1,"day")},{name:"Volkswagen Amarok",registration:"1MNO 456",status:"active",changed:A(6,"day")},{name:"Hyundai Staria",registration:"1PQR 789",status:"pending",changed:A(2,"week")}],_e="Wartet auf die Freigabe der Fahrzeugüberprüfung durch die zuständige Fuhrparkverwaltung",Ie="車両点検の結果について、フリート管理部門の担当者による承認を待っています。承認されるまで、この車両を予約することはできません。",ce=["test","!autodocs","skip-themes"],Ne='[data-od-component="activity-badge"]',st={title:"Content/Activity Badge",component:l,tags:["new"],args:{status:"active",label:r.active},argTypes:{status:{control:"inline-radio",options:G},testId:{table:{disable:!0}}},parameters:{a11y:{test:"error"},docs:{description:{component:xe}}}},u=e=>{const{x:a,y:s,width:i,height:o}=e.getBoundingClientRect();return{x:a,y:s,width:i,height:o}},J=e=>e.ownerDocument.fonts.ready,X=e=>e.querySelectorAll(Ne),K=e=>e.children[0],W=e=>K(e).children[0],De=e=>{const{y:a,height:s}=u(e);return a+s/2},ne=e=>{const a=e.ownerDocument.createRange();a.selectNodeContents(e);const{top:s,bottom:i}=a.getBoundingClientRect();return[s,i]},He="aria-hidden",z="data-status",x={},B={render:e=>t.createElement(g,{space:"3"},G.map(a=>t.createElement(l,{...e,key:a,label:r[a],status:a})))},L={args:{detail:T},render:e=>t.createElement(g,{space:"3"},G.map((a,s)=>t.createElement(l,{...e,detail:w(re[s]),key:a,label:r[a],status:a})))},O={render:()=>t.createElement(g,{space:"3"},G.map(e=>t.createElement(l,{key:e,label:Le[e],status:e})))},C={render:()=>t.createElement(g,{space:"3"},t.createElement("div",{style:se},t.createElement(m,{color:"primary",size:"4",weight:"bold"},le[0].name),t.createElement(l,{label:r.active,status:"active"})),t.createElement("div",{style:se},t.createElement(m,{color:"secondary",size:"3"},Be),t.createElement(l,{detail:w(2,"en-AU","day"),label:r.pending,status:"pending"})))},R={render:()=>t.createElement(Te,{columnTemplate:"minmax(0, 1fr) auto",padding:"3"},t.createElement(Z,null,t.createElement($,null,t.createElement(Q,null,V.vehicle),t.createElement(Q,null,V.status))),t.createElement(Z,null,le.map(({name:e,registration:a,status:s,changed:i})=>t.createElement($,{key:a},t.createElement(ee,null,t.createElement(g,{space:"none"},t.createElement(m,{color:"primary",size:"3",weight:"semiBold"},e),t.createElement(m,{color:"secondary",size:"2"},a," · ",i))),t.createElement(ee,null,t.createElement(l,{label:r[s],status:s}))))))},k={render:()=>t.createElement(g,{space:"2"},ke.map(({backgroundColor:e,status:a})=>t.createElement(M,{backgroundColor:e,borderRadius:"md",key:e,padding:"3"},t.createElement(l,{detail:T,label:r[a],status:a}))))},_={render:()=>t.createElement("div",{dir:"rtl",lang:"fa"},t.createElement(g,{space:"3"},G.map((e,a)=>t.createElement(l,{detail:w(re[a],"fa"),key:e,label:Re[e],status:e}))))},de=e=>t.createElement(M,{maxWidth:"small"},t.createElement(g,{space:"3"},t.createElement(l,{detail:T,label:r.pending,status:"pending"}),t.createElement(l,{...e}))),j=async({args:e,canvasElement:a,step:s})=>{await J(a);const i=X(a),o=i[0],c=i[1],d=c.parentElement;await s("wraps the copy onto more lines",async()=>{await n(c.getBoundingClientRect().height).toBeGreaterThan(o.getBoundingClientRect().height),await n(c).toHaveTextContent(String(e.label)),await n(c).toHaveTextContent(String(e.detail))}),await s("keeps the copy inside its container",async()=>{await n(d.scrollWidth).toBeLessThanOrEqual(d.clientWidth),await n(c.getBoundingClientRect().right).toBeLessThanOrEqual(d.getBoundingClientRect().right)}),await s("keeps the dot its size, on the first line",async()=>{const h=u(W(o)),p=u(W(c));await n([p.width,p.height]).toEqual([h.width,h.height]),await n(p.x).toBeCloseTo(h.x,0),await n(p.y-u(c).y).toBeCloseTo(h.y-u(o).y,0)})},I={tags:["test"],render:de,args:{status:"pending",label:_e,detail:w(12,"de-DE")},play:j},N={tags:["test"],render:de,args:{status:"pending",label:Ie,detail:w(12,"ja-JP")},play:j},D={tags:["test"],render:e=>t.createElement("div",{style:Ce},t.createElement(g,{space:"3"},t.createElement(l,{detail:T,label:r.pending,status:"pending"}),t.createElement(l,{...e}))),args:{status:"inactive",label:Oe,detail:w(12,"de-DE")},play:j},F="Vehicle",v=e=>e,H={tags:ce,args:{status:"pending",label:r.pending,detail:T},render:e=>t.createElement(g,{space:"3"},t.createElement(l,{...e}),t.createElement(l,{detail:!1,label:"",status:"inactive"}),t.createElement(m,{as:"p",size:"3"},F," ",t.createElement(l,{label:r.active,status:"active"})),t.createElement(ie,{size:"small"},F)),play:async({args:e,canvasElement:a,step:s,userEvent:i})=>{await J(a);const o=S(a),c=X(a),[d,h]=[c[0],c[1]];await s("reads a visible label and hides the dot",async()=>{await n(S(d).getAllByText(String(e.label))[0]).toBeVisible(),await n(S(d).getAllByText(String(e.detail))[0]).toBeVisible(),await n(S(d).queryAllByRole("img")).toHaveLength(0),await n(K(d)).toHaveAttribute(He,"true")}),await s("draws nothing, not a bare dot, for an empty label",async()=>{await n(c).toHaveLength(2)}),await s("mirrors the status in a data attribute",async()=>{await n(d).toHaveAttribute(z,"pending"),await n(h).toHaveAttribute(z,"active")}),await s("sits on the baseline of the text around it",async()=>{const p=h.parentElement,b=ne(p.firstChild),f=ne(S(h).getAllByText(r.active)[0]);await n(f[0]).toBeCloseTo(b[0],0),await n(f[1]).toBeCloseTo(b[1],0);const y=(b[0]+b[1])/2;await n(Math.abs(De(W(h))-y)).toBeLessThanOrEqual(1),await n(p.getBoundingClientRect().height).toBeCloseTo(d.getBoundingClientRect().height,0)}),await s("takes no part in the tab order",async()=>{await i.tab(),await n(o.getAllByRole("button",{name:F})[0]).toHaveFocus()}),await s("refuses, as a type, a badge without a label",()=>{const p=[v({status:"active",label:r.active}),v({status:"active",label:r.active,detail:T})],b=[v({status:"active"}),v({status:"active",label:r.active,"aria-label":r.active}),v({status:"active",label:void 0}),v({status:"active",label:!1}),v({status:"error",label:r.active})];n(p).toHaveLength(2),n(b).toHaveLength(5)})}},Ue=()=>{const e=document.createElement("div");e.style.transition="opacity 1s",document.body.append(e);const a=getComputedStyle(e).transitionProperty==="none";return e.remove(),a},P={label:V.status,detail:T},oe=[{name:"active",props:{status:"active",label:r.active}},{name:"pending",props:{status:"pending",label:r.pending}},{name:"inactive",props:{status:"inactive",label:r.inactive}},{name:"pending with a detail",props:{status:"pending",...P}},{name:"active with the same words",props:{status:"active",...P}},{name:"inactive with the same words",props:{status:"inactive",...P}}],pe="Next state",he="Next row",ue=({states:e})=>{const[a,s]=ve.useState(0),{name:i,props:o}=e[a];return t.createElement(g,{space:"4"},t.createElement(M,{maxWidth:"small",overflow:"auto"},t.createElement(l,{...o}),t.createElement(m,{as:"p",size:"3"},he)),t.createElement(ie,{onClick:()=>s(c=>(c+1)%e.length),size:"small",withDoubleClicks:!0},pe),t.createElement(m,{as:"p",color:"secondary",size:"2"},i))};ue.displayName="StateStepper";const U={tags:ce,render:()=>t.createElement(ue,{states:oe}),play:async({canvasElement:e,step:a,userEvent:s})=>{await J(e);const i=S(e),o=()=>X(e)[0],c=o().parentElement,d=i.getAllByText(he)[0],h=i.getAllByRole("button",{name:pe})[0],p=()=>{const{x:y,y:E,height:q}=u(o());return{after:u(d),badge:{x:y,y:E,height:q},dot:u(W(o())),indicator:u(K(o())),place:u(c),scroll:[c.scrollWidth,c.scrollHeight]}},b=p(),f=[];for(const{name:y,props:E}of oe.slice(1))await a(`holds its box: ${y}`,async()=>{const q=W(o()),ge=o().getAttribute(z);await s.click(h),await n(i.getAllByText(y)[0]).toBeVisible(),await n(o()).toHaveAttribute(z,E.status),await n(q.getAnimations({subtree:!0}).filter(Y=>Y instanceof CSSTransition&&Y.transitionProperty==="background-color")).toHaveLength(E.status===ge||Ue()?0:2),await n(p()).toEqual(b),await Promise.all(o().getAnimations({subtree:!0}).map(({finished:Y})=>Y)),E.label===P.label&&E.detail===P.detail&&f.push(u(o()).width)});await a("keeps its whole box when only the status changes",async()=>{await n(f).toHaveLength(3),await n(new Set(f).size).toBe(1)}),await Promise.all(document.getAnimations().map(({finished:y})=>y))}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:"{}",...x.parameters?.docs?.source},description:{story:"Something is active: a green dot with the status beside it.",...x.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: args => <Stack space="3">
            {STATUSES.map(status => <ActivityBadge {...args} key={status} label={COPY[status]} status={status} />)}
        </Stack>
}`,...B.parameters?.docs?.source},description:{story:"The three statuses side by side.",...B.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    detail: DETAIL
  },
  render: args => <Stack space="3">
            {STATUSES.map((status, index) => <ActivityBadge {...args} detail={ago(DETAIL_AMOUNTS[index])} key={status} label={COPY[status]} status={status} />)}
        </Stack>
}`,...L.parameters?.docs?.source},description:{story:"The label with a `detail` after it: here, how long ago the status changed,\nformatted by the caller with `Intl.RelativeTimeFormat`. The detail is\nsmaller and quieter than the label, so the status reads first.",...L.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <Stack space="3">
            {STATUSES.map(status => <ActivityBadge key={status} label={SHORT_COPY[status]} status={status} />)}
        </Stack>
}`,...O.parameters?.docs?.source},description:{story:"The least a badge holds: a dot and a two or three letter word.",...O.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <Stack space="3">
            <div style={BASELINE_ROW}>
                <Text color="primary" size="4" weight="bold">
                    {VEHICLES[0].name}
                </Text>
                <ActivityBadge label={COPY.active} status="active" />
            </div>
            <div style={BASELINE_ROW}>
                <Text color="secondary" size="3">
                    {INLINE_LEAD}
                </Text>
                <ActivityBadge detail={ago(2, 'en-AU', 'day')} label={COPY.pending} status="pending" />
            </div>
        </Stack>
}`,...C.parameters?.docs?.source},description:{story:`Trailing a name, the way a page header or a list row carries it. The badge
sits on the baseline of the text beside it. Give it clear space from that
text, more than the gap between its own dot and label, so the dot stays
with its label.`,...C.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <Table columnTemplate="minmax(0, 1fr) auto" padding="3">
            <TableRowGroup>
                <TableRow>
                    <TableHeadCell>{TABLE_HEADINGS.vehicle}</TableHeadCell>
                    <TableHeadCell>{TABLE_HEADINGS.status}</TableHeadCell>
                </TableRow>
            </TableRowGroup>
            <TableRowGroup>
                {VEHICLES.map(({
        name,
        registration,
        status,
        changed
      }) => <TableRow key={registration}>
                        <TableCell>
                            <Stack space="none">
                                <Text color="primary" size="3" weight="semiBold">
                                    {name}
                                </Text>
                                <Text color="secondary" size="2">
                                    {registration} · {changed}
                                </Text>
                            </Stack>
                        </TableCell>
                        <TableCell>
                            <ActivityBadge label={COPY[status]} status={status} />
                        </TableCell>
                    </TableRow>)}
            </TableRowGroup>
        </Table>
}`,...R.parameters?.docs?.source},description:{story:`The densest use: a status column. Every dot holds the same box, so the
labels line up down the column. The name leads in body ink and the time
sits with the row's other small print, so each row reads name, then
status. Keep \`detail\` for a badge that stands alone.`,...R.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <Stack space="2">
            {SURFACES.map(({
      backgroundColor,
      status
    }) => <Box backgroundColor={backgroundColor} borderRadius="md" key={backgroundColor} padding="3">
                    <ActivityBadge detail={DETAIL} label={COPY[status]} status={status} />
                </Box>)}
        </Stack>
}`,...k.parameters?.docs?.source},description:{story:`On a tinted row: a hovered or striped table row, and the subtle success,
warning and alert surfaces. The halo is the dot's own colour thinned, so it
holds on each of them.`,...k.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div dir="rtl" lang="fa">
            <Stack space="3">
                {STATUSES.map((status, index) => <ActivityBadge detail={ago(DETAIL_AMOUNTS[index], 'fa')} key={status} label={PERSIAN_COPY[status]} status={status} />)}
            </Stack>
        </div>
}`,..._.parameters?.docs?.source},description:{story:`Right to left. The badge is laid out with logical properties only, so the
dot leads on the right and the detail follows on the left with no change.`,..._.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  render: renderBesideShortBadge,
  args: {
    status: 'pending',
    label: GERMAN_LABEL,
    detail: ago(12, 'de-DE')
  },
  play: playLongCopy
}`,...I.parameters?.docs?.source},description:{story:`A long label, in German, to show the badge holds its shape with long strings. The label
wraps beside the dot, the detail drops under it, and the dot stays on the
first line.`,...I.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  render: renderBesideShortBadge,
  args: {
    status: 'pending',
    label: JAPANESE_LABEL,
    detail: ago(12, 'ja-JP')
  },
  play: playLongCopy
}`,...N.parameters?.docs?.source},description:{story:"A long label in Japanese, which wraps between any two characters.",...N.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  render: args => <div style={NARROW_COLUMN}>
            <Stack space="3">
                <ActivityBadge detail={DETAIL} label={COPY.pending} status="pending" />
                <ActivityBadge {...args} />
            </Stack>
        </div>,
  args: {
    status: 'inactive',
    label: UNBREAKABLE_LABEL,
    detail: ago(12, 'de-DE')
  },
  play: playLongCopy
}`,...D.parameters?.docs?.source},description:{story:`One long word in a column narrower than it. The word breaks to stay inside
the column and shows in full; the dot stays on its first line.`,...D.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  args: {
    status: 'pending',
    label: COPY.pending,
    detail: DETAIL
  },
  render: args => <Stack space="3">
            <ActivityBadge {...args} />
            <ActivityBadge detail={false} label="" status="inactive" />
            <Text as="p" size="3">
                {SURROUNDING_TEXT}{' '}
                <ActivityBadge label={COPY.active} status="active" />
            </Text>
            <Button size="small">{SURROUNDING_TEXT}</Button>
        </Stack>,
  play: async ({
    args,
    canvasElement,
    step,
    userEvent
  }) => {
    await fontsIn(canvasElement);
    const canvas = within(canvasElement);
    const badges = badgesIn(canvasElement);
    const [labelled, inText] = [badges[0], badges[1]];
    await step('reads a visible label and hides the dot', async () => {
      await expect(within(labelled).getAllByText(String(args.label))[0]).toBeVisible();
      await expect(within(labelled).getAllByText(String(args.detail))[0]).toBeVisible();
      await expect(within(labelled).queryAllByRole('img')).toHaveLength(0);
      await expect(indicatorOf(labelled)).toHaveAttribute(ARIA_HIDDEN, 'true');
    });
    await step('draws nothing, not a bare dot, for an empty label', async () => {
      // Three badges are rendered and the one with an empty label is
      // not in the document.
      await expect(badges).toHaveLength(2);
    });
    await step('mirrors the status in a data attribute', async () => {
      await expect(labelled).toHaveAttribute(DATA_STATUS, 'pending');
      await expect(inText).toHaveAttribute(DATA_STATUS, 'active');
    });
    await step('sits on the baseline of the text around it', async () => {
      const paragraph = inText.parentElement as HTMLElement;
      const surrounding = lineOf(paragraph.firstChild as Node);
      const label = lineOf(within(inText).getAllByText(COPY.active)[0]);

      // Within half a pixel: lines in different boxes can land on
      // different sub-pixels.
      await expect(label[0]).toBeCloseTo(surrounding[0], 0);
      await expect(label[1]).toBeCloseTo(surrounding[1], 0);

      // The dot is centred on that same line.
      const lineCentre = (surrounding[0] + surrounding[1]) / 2;
      await expect(Math.abs(centreOf(dotOf(inText)) - lineCentre)).toBeLessThanOrEqual(1);
      await expect(paragraph.getBoundingClientRect().height).toBeCloseTo(labelled.getBoundingClientRect().height, 0);
    });
    await step('takes no part in the tab order', async () => {
      await userEvent.tab();
      await expect(canvas.getAllByRole('button', {
        name: SURROUNDING_TEXT
      })[0]).toHaveFocus();
    });
    await step('refuses, as a type, a badge without a label', () => {
      // Checked by \`tsc\` under \`bun run lint\`: each line marked as an
      // expected error stops compiling if the type ever lets it through.
      const accepted = [propsOf({
        status: 'active',
        label: COPY.active
      }), propsOf({
        status: 'active',
        label: COPY.active,
        detail: DETAIL
      })];
      const refused = [
      // @ts-expect-error -- no label
      propsOf({
        status: 'active'
      }), propsOf({
        status: 'active',
        label: COPY.active,
        // @ts-expect-error -- no aria-label: the label is the only name
        'aria-label': COPY.active
      }),
      // @ts-expect-error -- a label that draws nothing
      propsOf({
        status: 'active',
        label: undefined
      }),
      // @ts-expect-error -- a label that may draw nothing
      propsOf({
        status: 'active',
        label: false
      }),
      // @ts-expect-error -- not one of the three statuses
      propsOf({
        status: 'error',
        label: COPY.active
      })];
      expect(accepted).toHaveLength(2);
      expect(refused).toHaveLength(5);
    });
  }
}`,...H.parameters?.docs?.source},description:{story:"What assistive technology gets, an empty label, the\n`data-status` mirror, the type contract, and that the badge takes no part\nin the tab order.",...H.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  tags: TEST_ONLY_TAGS,
  render: () => <StateStepper states={LAYOUT_STATES} />,
  play: async ({
    canvasElement,
    step,
    userEvent
  }) => {
    await fontsIn(canvasElement);
    const canvas = within(canvasElement);
    const badge = () => badgesIn(canvasElement)[0];
    const place = badge().parentElement as HTMLElement;
    const after = canvas.getAllByText(AFTER_BADGE_TEXT)[0];
    const next = canvas.getAllByRole('button', {
      name: NEXT_STATE_LABEL
    })[0];
    const measure = () => {
      const {
        x,
        y,
        height
      } = boxOf(badge());
      return {
        after: boxOf(after),
        badge: {
          x,
          y,
          height
        },
        dot: boxOf(dotOf(badge())),
        indicator: boxOf(indicatorOf(badge())),
        place: boxOf(place),
        scroll: [place.scrollWidth, place.scrollHeight]
      };
    };
    const initial = measure();
    const sameWordsWidths: number[] = [];
    for (const {
      name,
      props
    } of LAYOUT_STATES.slice(1)) {
      await step(\`holds its box: \${name}\`, async () => {
        const dot = dotOf(badge());
        const status = badge().getAttribute(DATA_STATUS);
        await userEvent.click(next);
        await expect(canvas.getAllByText(name)[0]).toBeVisible();
        await expect(badge()).toHaveAttribute(DATA_STATUS, props.status);
        // A new status fades the dot and its halo to its colour.
        await expect(dot.getAnimations({
          subtree: true
        }).filter(animation => animation instanceof CSSTransition && animation.transitionProperty === 'background-color')).toHaveLength(props.status === status || transitionsOff() ? 0 : 2);
        await expect(measure()).toEqual(initial);
        await Promise.all(badge().getAnimations({
          subtree: true
        }).map(({
          finished
        }) => finished));
        if (props.label === SAME_WORDS.label && props.detail === SAME_WORDS.detail) {
          sameWordsWidths.push(boxOf(badge()).width);
        }
      });
    }
    await step('keeps its whole box when only the status changes', async () => {
      await expect(sameWordsWidths).toHaveLength(3);
      await expect(new Set(sameWordsWidths).size).toBe(1);
    });

    // Ends at rest, the button included, so a snapshot never lands
    // mid-fade.
    await Promise.all(document.getAnimations().map(({
      finished
    }) => finished));
  }
}`,...U.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. The play function records the
badge's box, steps it through every status, with and without a label and a
detail, and asserts after each that nothing moved: the dot and its slot keep
their box, the badge keeps its place and its height, the text after it stays
where it was and the place holding it does not grow or scroll. The badge's
width follows its copy: with the same words it is the same box in every
status.

It runs under \`bun run test:a11y\` (\`--project=storybook\`, real Chromium).
jsdom has neither layout nor stylesheets, so no unit test can reach this.`,...U.parameters?.docs?.description}}};const nt=["Standard","AllStatuses","WithDetail","ShortLabel","BesideAName","InATable","OnTintedSurfaces","RightToLeft","LongLabel","LongLabelInJapanese","UnbreakableLabel","InteractionTest","ZeroLayoutShift"];export{B as AllStatuses,C as BesideAName,R as InATable,H as InteractionTest,I as LongLabel,N as LongLabelInJapanese,k as OnTintedSurfaces,_ as RightToLeft,O as ShortLabel,x as Standard,D as UnbreakableLabel,L as WithDetail,U as ZeroLayoutShift,nt as __namedExportsOrder,st as default};
