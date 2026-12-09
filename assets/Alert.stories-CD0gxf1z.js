import{e}from"./iframe-CUFOCTfl.js";import{B as Q}from"./Button-Hc_wV5o3.js";import{T as W}from"./Text-BI7wbXGG.js";import{A as a}from"./Alert-C_7dIGFR.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./IntentStripe-DuocFwCy.js";/* empty css                                    */import"./Alert.css-BY50owf3.js";import"./XIcon-Bhzi_i4-.js";import"./InformationIcon-P9W09wLM.js";import"./AlertCircleIcon-BkJxVmMx.js";const{action:z}=__STORYBOOK_MODULE_ACTIONS__,{expect:s,fn:Z,userEvent:q,within:d}=__STORYBOOK_MODULE_TEST__,l=Z(z("onRequestClose")),j=Z(z("action")),H=["information","success","warning","danger"],K="Your invoice was sent to abc@supplier.co",G="Invoice sent",V="Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a,",$="Invoice not sent",k="We could not reach abc@supplier.co. Check the address and try again.",P="Resend invoice",f="Dismiss",fe={title:"Components/Alert",component:a,args:{intent:"success"},argTypes:{children:{control:!1},intent:{options:H,control:{type:"select"}},appearance:{options:[void 0,"detail","message"],control:{type:"select"}}}},r=({children:t})=>e.createElement("div",{style:{display:"grid",gridAutoFlow:"row dense",gridGap:"24px"}},t),T={args:{onRequestClose:l,children:e.createElement(W,null,"Your invoice was sent to ",e.createElement(W,{strong:!0},"abc@supplier.co"))},render:t=>e.createElement(r,null,e.createElement("div",null,e.createElement(a,{...t})))},m={args:{onRequestClose:l},render:t=>e.createElement(r,null,e.createElement("div",null,e.createElement(a,{...t,intent:"success"},e.createElement(W,null,"Your invoice was sent to"," ",e.createElement(W,{strong:!0},"abc@supplier.co")))),e.createElement("div",null,e.createElement(a,{...t,intent:"warning"},"This will affect job changes")),e.createElement("div",null,e.createElement(a,{...t,intent:"danger"},"Something went wrong")),e.createElement("div",null,e.createElement(a,{...t,intent:"information"},"Something worth noting happened")),e.createElement("div",null,e.createElement(a,{...t,intent:"information"},V)))},x={args:{inline:!0,onRequestClose:l},render:m.render},S={args:{dismissible:!1,onRequestClose:l},render:m.render},L={args:{appearance:"detail"},render:t=>e.createElement(r,null,H.map(o=>e.createElement(a,{...t,key:o,intent:o},K)))},O={args:{appearance:"detail",title:G,action:e.createElement(Q,{variant:"primary",outlined:!0,size:"small",onClick:z("action")},"View invoice")},render:t=>e.createElement(r,null,H.map(o=>e.createElement(a,{...t,key:o,intent:o},K)))},_={args:{appearance:"detail",intent:"information",title:"Info message heading",onRequestClose:l,children:V},render:t=>e.createElement(r,null,e.createElement(a,{...t}))},R={args:{appearance:"detail",intent:"information",onRequestClose:l,children:V},render:t=>e.createElement(r,null,e.createElement(a,{...t}))},C=t=>e.createElement(Q,{variant:"primary",outlined:!0,size:"small",onClick:j},t),J={appearance:"detail",title:$,action:C(P),closeLabel:f,onRequestClose:l,children:k},ee=[440,472],te=560,ne="Invoice archived. You can find it under Archived for the next 90 days.",ae=[{intent:"information",title:"Invoice scheduled",body:"It goes to abc@supplier.co at 9 am tomorrow.",actionLabel:"Send now"},{intent:"success",title:G,body:"abc@supplier.co has received it.",actionLabel:"View invoice"},{intent:"warning",title:"Invoice overdue",body:"abc@supplier.co has not paid it within 30 days.",actionLabel:"Send reminder"},{intent:"danger",title:$,body:k,actionLabel:P}],h={args:{appearance:"detail",closeLabel:f,onRequestClose:l},render:t=>e.createElement(r,null,ae.map(({actionLabel:o,body:i,intent:c,title:n})=>e.createElement(a,{...t,action:C(o),intent:c,key:c,title:n},i)))},g={args:{appearance:"detail",intent:"success",action:C("Undo"),closeLabel:f,onRequestClose:l,children:"Invoice archived"},render:t=>e.createElement(r,null,e.createElement(a,{...t}),e.createElement("div",{style:{maxWidth:te}},e.createElement(a,{...t},ne)))},w={args:{...J,intent:"danger",children:V},render:t=>e.createElement(r,null,e.createElement(a,{...t}))},y={args:{...J,intent:"danger"},render:t=>e.createElement(r,null,ee.map(o=>e.createElement("div",{key:o,style:{maxWidth:o}},e.createElement(a,{...t}))))},A={args:{appearance:"detail",intent:"danger",title:"Rechnung konnte nicht versendet werden",action:C("Rechnung erneut senden"),closeLabel:"Schließen",onRequestClose:l,children:"Wir konnten die Rechnung nicht an abc@supplier.co zustellen. Bitte überprüfen Sie die E‑Mail-Adresse in den Kontoeinstellungen und versuchen Sie es anschließend erneut."},render:t=>e.createElement(r,null,e.createElement(a,{...t}))},E={args:{appearance:"detail",intent:"danger",title:"請求書を送信できませんでした",action:C("請求書を再送信"),closeLabel:"閉じる",onRequestClose:l,children:"abc@supplier.co に請求書を送信できませんでした。アカウント設定でメールアドレスを確認してから、もう一度お試しください。"},render:t=>e.createElement(r,null,e.createElement(a,{...t}))},D={args:{appearance:"message"},render:t=>e.createElement(r,null,H.map(o=>e.createElement(a,{...t,key:o,intent:o},"You have 1 new notification")))},N={args:{appearance:"detail",title:G,onRequestClose:l,children:K},render:t=>e.createElement(r,null,e.createElement(a,{...t}),e.createElement(a,{...t,appearance:"message",title:void 0},"You have 1 new notification")),play:async({args:t,canvasElement:o,step:i})=>{const c=d(o);await i("the detail layout is announced as an alert",async()=>{const[n]=c.getAllByRole("alert");await s(n).toBeInTheDocument(),await s(n).toHaveTextContent(G)}),await i("the message layout is a passive status",async()=>{const[n]=c.getAllByRole("status");await s(n).toHaveTextContent("You have 1 new notification")}),await i("the message layout offers no close control",async()=>{const[n]=c.getAllByRole("status");await s(d(n).queryByRole("button",{name:"close"})).toBeNull()}),await i("the close control is reachable and clickable",async()=>{const[n]=c.getAllByRole("button",{name:"close"});await n.focus(),await s(n).toHaveFocus(),await q.click(n),await s(t.onRequestClose).toHaveBeenCalledOnce()})}},U=t=>{const{height:o,width:i,x:c,y:n}=t.getBoundingClientRect();return{height:o,width:i,x:c,y:n}},v=(t,o)=>{const i=t.getBoundingClientRect(),c=o.getBoundingClientRect();return{x:i.x-c.x,y:i.y-c.y}},b={args:{...J,intent:"danger"},render:t=>e.createElement(r,null,e.createElement(a,{...t}),e.createElement(a,{...t,dismissible:!1})),play:async({args:t,canvasElement:o,step:i})=>{const c=d(o),[n,Y]=c.getAllByRole("alert"),[p]=d(n).getAllByRole("button",{name:P}),[u]=d(n).getAllByRole("button",{name:f}),[M]=d(n).getAllByText(k);await o.ownerDocument.fonts.ready;const I=()=>({close:v(u,n),copy:{...v(M,n),width:U(M).width},resend:v(p,n),root:{height:U(n).height,width:U(n).width}}),F=I();await i("both controls are exposed",async()=>{await s(p).toBeVisible(),await s(u).toBeVisible(),await s(d(Y).queryByRole("button",{name:f})).toBeNull()}),await i("the close control follows the action",async()=>{p.focus(),await s(p).toHaveFocus(),await q.tab(),await s(u).toHaveFocus()}),await i("the controls do not overlap",async()=>{const B=p.getBoundingClientRect(),X=u.getBoundingClientRect();await s(B.right<=X.left||B.top>=X.bottom).toBe(!0)}),await i("the close control does not move the copy",async()=>{const[B]=d(Y).getAllByText(k);await s(v(M,n)).toEqual(v(B,Y))}),await i("focus changes no box",async()=>{p.focus(),await s(I()).toEqual(F),u.focus(),await s(I()).toEqual(F)}),await i("each control calls only its own handler",async()=>{await q.click(p),await s(j).toHaveBeenCalledOnce(),await s(t.onRequestClose).not.toHaveBeenCalled(),u.focus(),await q.keyboard("{Enter}"),await s(t.onRequestClose).toHaveBeenCalledOnce(),await s(j).toHaveBeenCalledOnce()}),await i("pressing the controls changes no box",async()=>{await s(I()).toEqual(F)})}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    onRequestClose,
    children: <Text>
                Your invoice was sent to <Text strong>abc@supplier.co</Text>
            </Text>
  },
  render: args => <Grid>
            <div>
                <Alert {...args} />
            </div>
        </Grid>
}`,...T.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    onRequestClose
  },
  render: args => <Grid>
            <div>
                <Alert {...args} intent="success">
                    <Text>
                        Your invoice was sent to{' '}
                        <Text strong>abc@supplier.co</Text>
                    </Text>
                </Alert>
            </div>
            <div>
                <Alert {...args} intent="warning">
                    This will affect job changes
                </Alert>
            </div>
            <div>
                <Alert {...args} intent="danger">
                    Something went wrong
                </Alert>
            </div>
            <div>
                <Alert {...args} intent="information">
                    Something worth noting happened
                </Alert>
            </div>
            <div>
                <Alert {...args} intent="information">
                    {LONG_BODY}
                </Alert>
            </div>
        </Grid>
}`,...m.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    inline: true,
    onRequestClose
  },
  render: StandardAllIntents.render
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    dismissible: false,
    onRequestClose
  },
  render: StandardAllIntents.render
}`,...S.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'detail'
  },
  render: args => <Grid>
            {intents.map(intent => <Alert {...args} key={intent} intent={intent}>
                    {INVOICE_SENT}
                </Alert>)}
        </Grid>
}`,...L.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'detail',
    title: INVOICE_SENT_TITLE,
    action: <Button variant="primary" outlined size="small" onClick={action('action')}>
                View invoice
            </Button>
  },
  render: args => <Grid>
            {intents.map(intent => <Alert {...args} key={intent} intent={intent}>
                    {INVOICE_SENT}
                </Alert>)}
        </Grid>
}`,...O.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'detail',
    intent: 'information',
    title: 'Info message heading',
    onRequestClose,
    children: LONG_BODY
  },
  render: args => <Grid>
            <Alert {...args} />
        </Grid>
}`,..._.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'detail',
    intent: 'information',
    onRequestClose,
    children: LONG_BODY
  },
  render: args => <Grid>
            <Alert {...args} />
        </Grid>
}`,...R.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'detail',
    closeLabel: DISMISS_LABEL,
    onRequestClose
  },
  render: args => <Grid>
            {ACTION_AND_CLOSE_EXAMPLES.map(({
      actionLabel,
      body,
      intent,
      title
    }) => <Alert {...args} action={actionButton(actionLabel)} intent={intent} key={intent} title={title}>
                        {body}
                    </Alert>)}
        </Grid>
}`,...h.parameters?.docs?.source},description:{story:`Under \`appearance="detail"\` an alert can offer an action and be dismissed
as well. The action sits beside the copy, or below it where there is no
room beside, and the close control keeps its place at the top of the end
edge. The action comes first in the tab order.`,...h.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'detail',
    intent: 'success',
    action: actionButton('Undo'),
    closeLabel: DISMISS_LABEL,
    onRequestClose,
    children: 'Invoice archived'
  },
  render: args => <Grid>
            <Alert {...args} />
            <div style={{
      maxWidth: NO_TITLE_WRAP_WIDTH
    }}>
                <Alert {...args}>{NO_TITLE_TWO_LINES}</Alert>
            </div>
        </Grid>
}`,...g.parameters?.docs?.source},description:{story:`The least an alert with both controls can hold: one line of copy and no
title. Where the action fits beside the copy, the icon, the copy, the
action and the close control share one centre line. When the copy wraps,
as in the second alert, the icon and the close control stay on its first
line.`,...g.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...invoiceFailedArgs,
    intent: 'danger',
    children: LONG_BODY
  },
  render: args => <Grid>
            <Alert {...args} />
        </Grid>
}`,...w.parameters?.docs?.source},description:{story:`A long body beside both controls. The action stays within the first lines
of the copy, near the close control, and does not drift to the middle of
the paragraph.`,...w.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...invoiceFailedArgs,
    intent: 'danger'
  },
  render: args => <Grid>
            {COLUMN_WIDTHS.map(width => <div key={width} style={{
      maxWidth: width
    }}>
                    <Alert {...args} />
                </div>)}
        </Grid>
}`,...y.parameters?.docs?.source},description:{story:`Either side of the width at which the action moves beside the copy: a
440px column holds it below the copy, a 472px column beside it. Either way
the action's label shows in full and the close control keeps its corner.
At 320px both columns are narrower than their limit and look the same.`,...y.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'detail',
    intent: 'danger',
    title: 'Rechnung konnte nicht versendet werden',
    action: actionButton('Rechnung erneut senden'),
    closeLabel: 'Schließen',
    onRequestClose,
    children: 'Wir konnten die Rechnung nicht an abc@supplier.co zustellen. Bitte überprüfen Sie die E‑Mail-Adresse in den Kontoeinstellungen und versuchen Sie es anschließend erneut.'
  },
  render: args => <Grid>
            <Alert {...args} />
        </Grid>
}`,...A.parameters?.docs?.source},description:{story:`German copy with a long action label. Below the copy the action may run
under the close control's column, so the label stays on one line and shows
in full at 320px.`,...A.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'detail',
    intent: 'danger',
    title: '請求書を送信できませんでした',
    action: actionButton('請求書を再送信'),
    closeLabel: '閉じる',
    onRequestClose,
    children: 'abc@supplier.co に請求書を送信できませんでした。アカウント設定でメールアドレスを確認してから、もう一度お試しください。'
  },
  render: args => <Grid>
            <Alert {...args} />
        </Grid>
}`,...E.parameters?.docs?.source},description:{story:`Japanese copy, which breaks between any two characters. The copy wraps
inside its column and the action's label stays whole.`,...E.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'message'
  },
  render: args => <Grid>
            {intents.map(intent => <Alert {...args} key={intent} intent={intent}>
                    You have 1 new notification
                </Alert>)}
        </Grid>
}`,...D.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: 'detail',
    title: INVOICE_SENT_TITLE,
    onRequestClose,
    children: INVOICE_SENT
  },
  render: args => <Grid>
            <Alert {...args} />
            <Alert {...args} appearance="message" title={undefined}>
                You have 1 new notification
            </Alert>
        </Grid>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('the detail layout is announced as an alert', async () => {
      const [alert] = canvas.getAllByRole('alert');
      await expect(alert).toBeInTheDocument();
      await expect(alert).toHaveTextContent(INVOICE_SENT_TITLE);
    });
    await step('the message layout is a passive status', async () => {
      const [status] = canvas.getAllByRole('status');
      await expect(status).toHaveTextContent('You have 1 new notification');
    });
    await step('the message layout offers no close control', async () => {
      const [status] = canvas.getAllByRole('status');
      await expect(within(status).queryByRole('button', {
        name: 'close'
      })).toBeNull();
    });
    await step('the close control is reachable and clickable', async () => {
      const [close] = canvas.getAllByRole('button', {
        name: 'close'
      });
      await close.focus();
      await expect(close).toHaveFocus();
      await userEvent.click(close);
      await expect(args.onRequestClose).toHaveBeenCalledOnce();
    });
  }
}`,...N.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...invoiceFailedArgs,
    intent: 'danger'
  },
  render: args => <Grid>
            <Alert {...args} />
            <Alert {...args} dismissible={false} />
        </Grid>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const [withClose, actionOnly] = canvas.getAllByRole('alert');
    const [resend] = within(withClose).getAllByRole('button', {
      name: RESEND_LABEL
    });
    const [dismiss] = within(withClose).getAllByRole('button', {
      name: DISMISS_LABEL
    });
    const [copy] = within(withClose).getAllByText(INVOICE_FAILED);

    // Measure after the web font swaps in, or the first box is stale.
    await canvasElement.ownerDocument.fonts.ready;
    const boxes = () => ({
      close: offsetWithin(dismiss, withClose),
      copy: {
        ...offsetWithin(copy, withClose),
        width: boxOf(copy).width
      },
      resend: offsetWithin(resend, withClose),
      root: {
        height: boxOf(withClose).height,
        width: boxOf(withClose).width
      }
    });
    const before = boxes();
    await step('both controls are exposed', async () => {
      await expect(resend).toBeVisible();
      await expect(dismiss).toBeVisible();
      await expect(within(actionOnly).queryByRole('button', {
        name: DISMISS_LABEL
      })).toBeNull();
    });
    await step('the close control follows the action', async () => {
      resend.focus();
      await expect(resend).toHaveFocus();
      await userEvent.tab();
      await expect(dismiss).toHaveFocus();
    });
    await step('the controls do not overlap', async () => {
      const action = resend.getBoundingClientRect();
      const close = dismiss.getBoundingClientRect();
      await expect(action.right <= close.left || action.top >= close.bottom).toBe(true);
    });
    await step('the close control does not move the copy', async () => {
      const [actionOnlyCopy] = within(actionOnly).getAllByText(INVOICE_FAILED);
      await expect(offsetWithin(copy, withClose)).toEqual(offsetWithin(actionOnlyCopy, actionOnly));
    });
    await step('focus changes no box', async () => {
      resend.focus();
      await expect(boxes()).toEqual(before);
      dismiss.focus();
      await expect(boxes()).toEqual(before);
    });
    await step('each control calls only its own handler', async () => {
      await userEvent.click(resend);
      await expect(onAction).toHaveBeenCalledOnce();
      await expect(args.onRequestClose).not.toHaveBeenCalled();
      dismiss.focus();
      await userEvent.keyboard('{Enter}');
      await expect(args.onRequestClose).toHaveBeenCalledOnce();
      await expect(onAction).toHaveBeenCalledOnce();
    });
    await step('pressing the controls changes no box', async () => {
      await expect(boxes()).toEqual(before);
    });
  }
}`,...b.parameters?.docs?.source},description:{story:`A regression guard. The close control follows the action in the tab order,
the two never overlap, the close control does not move the copy, and
neither focus nor a press changes any box. At 320px the close control sits
above the action while the action is still first in the tab order: the
action is the answer the alert asks for, and dismissing comes after it.`,...b.parameters?.docs?.description}}};const Ce=["Standard","StandardAllIntents","InlineAllIntents","NoneDismissibleAllIntents","DetailAllIntents","DetailWithTitleAndAction","DetailWithTitleAndClose","DetailLongBody","DetailWithActionAndClose","DetailWithActionAndCloseNoTitle","DetailWithActionAndCloseLongBody","DetailWithActionAndCloseInAColumn","DetailWithActionAndCloseLongCopyGerman","DetailWithActionAndCloseLongCopyJapanese","MessageAllIntents","InteractionTest","DetailWithActionAndCloseInteractionTest"];export{L as DetailAllIntents,R as DetailLongBody,h as DetailWithActionAndClose,y as DetailWithActionAndCloseInAColumn,b as DetailWithActionAndCloseInteractionTest,w as DetailWithActionAndCloseLongBody,A as DetailWithActionAndCloseLongCopyGerman,E as DetailWithActionAndCloseLongCopyJapanese,g as DetailWithActionAndCloseNoTitle,O as DetailWithTitleAndAction,_ as DetailWithTitleAndClose,x as InlineAllIntents,N as InteractionTest,D as MessageAllIntents,S as NoneDismissibleAllIntents,T as Standard,m as StandardAllIntents,Ce as __namedExportsOrder,fe as default};
