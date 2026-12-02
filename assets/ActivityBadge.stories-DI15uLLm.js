import{F as ue,u as ge,m as me,c as be,e as t,S as g,p as ye,B as F,r as we}from"./iframe-4ySu__hK.js";import{B as ne}from"./Button-BIWkgtyo.js";import{d as ve,T as K,a as j,b as Z,c as $}from"./TableRowGroup--pS0UQ3g.js";import{T as m}from"./Text-FkWMH2G_.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-BMneHP-C.js";import"./resolveResponsiveProps-CxhLSyfB.js";import"./ProgressSpinner-BdjAlIIv.js";import"./IntentStripe-BeK7zB6x.js";import"./flex-BQZzE3Kn.js";import"./ArrowsDownUpIcon-C7XcpIWf.js";var Te="rp8fdw0",fe="rp8fdw1",Ee=ue({defaultClassName:"rp8fdw3",variantClassNames:{status:{active:"rp8fdw4",pending:"rp8fdw5",inactive:"rp8fdw6"}},defaultVariants:{},compoundVariants:[]}),Ae="rp8fdw7",Q="rp8fdw8";const ee=e=>e!=null&&typeof e!="boolean"&&e!=="",r=({status:e,label:a,detail:s,className:i,testId:c})=>{const l=ee(a),d=ee(s),{Component:h,componentProps:p}=ge({as:"span",className:be(Te,i),odComponent:"activity-badge",testId:c,...me({status:e})});return l?t.createElement(h,{...p},t.createElement("span",{"aria-hidden":!0,className:fe},t.createElement("span",{className:Ee({status:e})})),t.createElement("span",{className:Ae},t.createElement(m,{className:Q,color:"primary",size:"3"},a),d?t.createElement(m,{className:Q,color:"secondary",size:"2"},s):null)):null};r.displayName="ActivityBadge";try{r.displayName="ActivityBadge",r.__docgenInfo={description:`ActivityBadge is a small coloured dot that reports whether something is
active, pending or inactive, with the status in words beside it.

The dot is never the only signal. The type requires a visible \`label\`, which
is the badge's only name, and the dot beside it is decorative. The type
cannot see copy that draws nothing, such as an empty string: then the badge
draws nothing at all, never a bare dot, so make sure the copy is there.

All copy comes from the caller. The dot holds a fixed box and the text one
line, so changing the status moves nothing around the badge.`,displayName:"ActivityBadge",props:{status:{defaultValue:null,description:"Activity status. It sets the dot: `active` green, `pending` amber, `inactive` red.",name:"status",required:!0,type:{name:"enum",value:[{value:'"active"'},{value:'"inactive"'},{value:'"pending"'}]}},label:{defaultValue:null,description:`The status in words, shown beside the dot. Colour alone never carries
the status, so it is required. It is the badge's only name for
assistive technology; the dot is decorative and hidden from it.`,name:"label",required:!0,type:{name:"ActivityBadgeLabel"}},detail:{defaultValue:null,description:"Secondary text after the label, such as how long ago the status\nchanged. Format it for the reader's locale before passing it in, for\nexample with `Intl.RelativeTimeFormat`.",name:"detail",required:!1,type:{name:"ReactNode"}},className:{defaultValue:null,description:"Additional class names merged after the component's own styles.",name:"className",required:!1,type:{name:"string"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:n,within:A}=__STORYBOOK_MODULE_TEST__,Se=`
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
`,P=["active","pending","inactive"],o={active:"Active",pending:"Pending",inactive:"Inactive"},y=(e,a="en-AU",s="minute",i="long")=>new Intl.RelativeTimeFormat(a,{numeric:"auto",style:i}).format(-e,s),E=(e,a)=>y(e,"en-AU",a,"short"),v=y(2),ie=[2,12,45],xe="Roadworthy inspection",te={alignItems:"baseline",columnGap:ye.space[3],display:"flex",flexWrap:"wrap"},z={vehicle:"Vehicle",status:"Status"},Be={active:"On",pending:"Due",inactive:"Off"},Le="Kraftfahrzeughaftpflichtversicherung",Oe={inlineSize:152},Ce={active:"فعال",pending:"در انتظار",inactive:"غیرفعال"},Re=[{backgroundColor:"inactive",status:"active"},{backgroundColor:"successBackgroundSubtle",status:"active"},{backgroundColor:"warningBackgroundSubtle",status:"pending"},{backgroundColor:"alertBackgroundSubtle",status:"inactive"}],oe=[{name:"Toyota HiLux",registration:"1ABC 234",status:"active",changed:E(2,"minute")},{name:"Ford Ranger",registration:"1DEF 567",status:"pending",changed:E(45,"minute")},{name:"Kia Sorento",registration:"1GHI 890",status:"active",changed:E(3,"hour")},{name:"Nissan Navara",registration:"1JKL 123",status:"inactive",changed:E(1,"day")},{name:"Volkswagen Amarok",registration:"1MNO 456",status:"active",changed:E(6,"day")},{name:"Hyundai Staria",registration:"1PQR 789",status:"pending",changed:E(2,"week")}],ke="Wartet auf die Freigabe der Fahrzeugüberprüfung durch die zuständige Fuhrparkverwaltung",_e="車両点検の結果について、フリート管理部門の担当者による承認を待っています。承認されるまで、この車両を予約することはできません。",re=["test","!autodocs","skip-themes"],Ne='[data-od-component="activity-badge"]',Je={title:"Content/Activity Badge",component:r,tags:["new"],args:{status:"active",label:o.active},argTypes:{status:{control:"inline-radio",options:P},testId:{table:{disable:!0}}},parameters:{a11y:{test:"error"},docs:{description:{component:Se}}}},u=e=>{const{x:a,y:s,width:i,height:c}=e.getBoundingClientRect();return{x:a,y:s,width:i,height:c}},V=e=>e.ownerDocument.fonts.ready,M=e=>e.querySelectorAll(Ne),J=e=>e.children[0],G=e=>J(e).children[0],Ie=e=>{const{y:a,height:s}=u(e);return a+s/2},ae=e=>{const a=e.ownerDocument.createRange();a.selectNodeContents(e);const{top:s,bottom:i}=a.getBoundingClientRect();return[s,i]},De="aria-hidden",q="data-status",x={},B={render:e=>t.createElement(g,{space:"3"},P.map(a=>t.createElement(r,{...e,key:a,label:o[a],status:a})))},L={args:{detail:v},render:e=>t.createElement(g,{space:"3"},P.map((a,s)=>t.createElement(r,{...e,detail:y(ie[s]),key:a,label:o[a],status:a})))},O={render:()=>t.createElement(g,{space:"3"},P.map(e=>t.createElement(r,{key:e,label:Be[e],status:e})))},C={render:()=>t.createElement(g,{space:"3"},t.createElement("div",{style:te},t.createElement(m,{color:"primary",size:"4",weight:"bold"},oe[0].name),t.createElement(r,{label:o.active,status:"active"})),t.createElement("div",{style:te},t.createElement(m,{color:"secondary",size:"3"},xe),t.createElement(r,{detail:y(2,"en-AU","day"),label:o.pending,status:"pending"})))},R={render:()=>t.createElement(ve,{columnTemplate:"minmax(0, 1fr) auto",padding:"3"},t.createElement(K,null,t.createElement(j,null,t.createElement(Z,null,z.vehicle),t.createElement(Z,null,z.status))),t.createElement(K,null,oe.map(({name:e,registration:a,status:s,changed:i})=>t.createElement(j,{key:a},t.createElement($,null,t.createElement(g,{space:"none"},t.createElement(m,{color:"primary",size:"3",weight:"semiBold"},e),t.createElement(m,{color:"secondary",size:"2"},a," · ",i))),t.createElement($,null,t.createElement(r,{label:o[s],status:s}))))))},k={render:()=>t.createElement(g,{space:"2"},Re.map(({backgroundColor:e,status:a})=>t.createElement(F,{backgroundColor:e,borderRadius:"md",key:e,padding:"3"},t.createElement(r,{detail:v,label:o[a],status:a}))))},_={render:()=>t.createElement("div",{dir:"rtl",lang:"fa"},t.createElement(g,{space:"3"},P.map((e,a)=>t.createElement(r,{detail:y(ie[a],"fa"),key:e,label:Ce[e],status:e}))))},le=e=>t.createElement(F,{maxWidth:"small"},t.createElement(g,{space:"3"},t.createElement(r,{detail:v,label:o.pending,status:"pending"}),t.createElement(r,{...e}))),X=async({args:e,canvasElement:a,step:s})=>{await V(a);const i=M(a),c=i[0],l=i[1],d=l.parentElement;await s("wraps the copy onto more lines",async()=>{await n(l.getBoundingClientRect().height).toBeGreaterThan(c.getBoundingClientRect().height),await n(l).toHaveTextContent(String(e.label)),await n(l).toHaveTextContent(String(e.detail))}),await s("keeps the copy inside its container",async()=>{await n(d.scrollWidth).toBeLessThanOrEqual(d.clientWidth),await n(l.getBoundingClientRect().right).toBeLessThanOrEqual(d.getBoundingClientRect().right)}),await s("keeps the dot its size, on the first line",async()=>{const h=u(G(c)),p=u(G(l));await n([p.width,p.height]).toEqual([h.width,h.height]),await n(p.x).toBeCloseTo(h.x,0),await n(p.y-u(l).y).toBeCloseTo(h.y-u(c).y,0)})},N={tags:["test"],render:le,args:{status:"pending",label:ke,detail:y(12,"de-DE")},play:X},I={tags:["test"],render:le,args:{status:"pending",label:_e,detail:y(12,"ja-JP")},play:X},D={tags:["test"],render:e=>t.createElement("div",{style:Oe},t.createElement(g,{space:"3"},t.createElement(r,{detail:v,label:o.pending,status:"pending"}),t.createElement(r,{...e}))),args:{status:"inactive",label:Le,detail:y(12,"de-DE")},play:X},Y="Vehicle",w=e=>e,H={tags:re,args:{status:"pending",label:o.pending,detail:v},render:e=>t.createElement(g,{space:"3"},t.createElement(r,{...e}),t.createElement(r,{detail:!1,label:"",status:"inactive"}),t.createElement(m,{as:"p",size:"3"},Y," ",t.createElement(r,{label:o.active,status:"active"})),t.createElement(ne,{size:"small"},Y)),play:async({args:e,canvasElement:a,step:s,userEvent:i})=>{await V(a);const c=A(a),l=M(a),[d,h]=[l[0],l[1]];await s("reads a visible label and hides the dot",async()=>{await n(A(d).getAllByText(String(e.label))[0]).toBeVisible(),await n(A(d).getAllByText(String(e.detail))[0]).toBeVisible(),await n(A(d).queryAllByRole("img")).toHaveLength(0),await n(J(d)).toHaveAttribute(De,"true")}),await s("draws nothing, not a bare dot, for an empty label",async()=>{await n(l).toHaveLength(2)}),await s("mirrors the status in a data attribute",async()=>{await n(d).toHaveAttribute(q,"pending"),await n(h).toHaveAttribute(q,"active")}),await s("sits on the baseline of the text around it",async()=>{const p=h.parentElement,b=ae(p.firstChild),T=ae(A(h).getAllByText(o.active)[0]);await n(T[0]).toBeCloseTo(b[0],0),await n(T[1]).toBeCloseTo(b[1],0);const f=(b[0]+b[1])/2;await n(Math.abs(Ie(G(h))-f)).toBeLessThanOrEqual(1),await n(p.getBoundingClientRect().height).toBeCloseTo(d.getBoundingClientRect().height,0)}),await s("takes no part in the tab order",async()=>{await i.tab(),await n(c.getAllByRole("button",{name:Y})[0]).toHaveFocus()}),await s("refuses, as a type, a badge without a label",()=>{const p=[w({status:"active",label:o.active}),w({status:"active",label:o.active,detail:v})],b=[w({status:"active"}),w({status:"active",label:o.active,"aria-label":o.active}),w({status:"active",label:void 0}),w({status:"active",label:!1}),w({status:"error",label:o.active})];n(p).toHaveLength(2),n(b).toHaveLength(5)})}},W={label:z.status,detail:v},se=[{name:"active",props:{status:"active",label:o.active}},{name:"pending",props:{status:"pending",label:o.pending}},{name:"inactive",props:{status:"inactive",label:o.inactive}},{name:"pending with a detail",props:{status:"pending",...W}},{name:"active with the same words",props:{status:"active",...W}},{name:"inactive with the same words",props:{status:"inactive",...W}}],ce="Next state",de="Next row",pe=({states:e})=>{const[a,s]=we.useState(0),{name:i,props:c}=e[a];return t.createElement(g,{space:"4"},t.createElement(F,{maxWidth:"small",overflow:"auto"},t.createElement(r,{...c}),t.createElement(m,{as:"p",size:"3"},de)),t.createElement(ne,{onClick:()=>s(l=>(l+1)%e.length),size:"small",withDoubleClicks:!0},ce),t.createElement(m,{as:"p",color:"secondary",size:"2"},i))};pe.displayName="StateStepper";const U={tags:re,render:()=>t.createElement(pe,{states:se}),play:async({canvasElement:e,step:a,userEvent:s})=>{await V(e);const i=A(e),c=()=>M(e)[0],l=c().parentElement,d=i.getAllByText(de)[0],h=i.getAllByRole("button",{name:ce})[0],p=()=>{const{x:f,y:S,height:he}=u(c());return{after:u(d),badge:{x:f,y:S,height:he},dot:u(G(c())),indicator:u(J(c())),place:u(l),scroll:[l.scrollWidth,l.scrollHeight]}},b=p(),T=[];for(const{name:f,props:S}of se.slice(1))await a(`holds its box: ${f}`,async()=>{await s.click(h),await n(i.getAllByText(f)[0]).toBeVisible(),await n(c()).toHaveAttribute(q,S.status),await n(p()).toEqual(b),S.label===W.label&&S.detail===W.detail&&T.push(u(c()).width)});await a("keeps its whole box when only the status changes",async()=>{await n(T).toHaveLength(3),await n(new Set(T).size).toBe(1)})}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:"{}",...x.parameters?.docs?.source},description:{story:"Something is active: a green dot with the status beside it.",...x.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
dot leads on the right and the detail follows on the left with no change.`,..._.parameters?.docs?.description}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  render: renderBesideShortBadge,
  args: {
    status: 'pending',
    label: GERMAN_LABEL,
    detail: ago(12, 'de-DE')
  },
  play: playLongCopy
}`,...N.parameters?.docs?.source},description:{story:`A long label, in German, to show the badge holds its shape with long strings. The label
wraps beside the dot, the detail drops under it, and the dot stays on the
first line.`,...N.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  tags: ['test'],
  render: renderBesideShortBadge,
  args: {
    status: 'pending',
    label: JAPANESE_LABEL,
    detail: ago(12, 'ja-JP')
  },
  play: playLongCopy
}`,...I.parameters?.docs?.source},description:{story:"A long label in Japanese, which wraps between any two characters.",...I.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
        await userEvent.click(next);
        await expect(canvas.getAllByText(name)[0]).toBeVisible();
        await expect(badge()).toHaveAttribute(DATA_STATUS, props.status);
        await expect(measure()).toEqual(initial);
        if (props.label === SAME_WORDS.label && props.detail === SAME_WORDS.detail) {
          sameWordsWidths.push(boxOf(badge()).width);
        }
      });
    }
    await step('keeps its whole box when only the status changes', async () => {
      await expect(sameWordsWidths).toHaveLength(3);
      await expect(new Set(sameWordsWidths).size).toBe(1);
    });
  }
}`,...U.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. The play function records the
badge's box, steps it through every status, with and without a label and a
detail, and asserts after each that nothing moved: the dot and its slot keep
their box, the badge keeps its place and its height, the text after it stays
where it was and the place holding it does not grow or scroll. The badge's
width follows its copy: with the same words it is the same box in every
status.

It runs under \`bun run test:a11y\` (\`--project=storybook\`, real Chromium).
jsdom has neither layout nor stylesheets, so no unit test can reach this.`,...U.parameters?.docs?.description}}};const Xe=["Standard","AllStatuses","WithDetail","ShortLabel","BesideAName","InATable","OnTintedSurfaces","RightToLeft","LongLabel","LongLabelInJapanese","UnbreakableLabel","InteractionTest","ZeroLayoutShift"];export{B as AllStatuses,C as BesideAName,R as InATable,H as InteractionTest,N as LongLabel,I as LongLabelInJapanese,k as OnTintedSurfaces,_ as RightToLeft,O as ShortLabel,x as Standard,D as UnbreakableLabel,L as WithDetail,U as ZeroLayoutShift,Xe as __namedExportsOrder,Je as default};
