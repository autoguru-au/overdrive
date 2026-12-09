import{r as W,u as J,e as s,B as D,S as H,H as $}from"./iframe-CUFOCTfl.js";import{A as Q}from"./Alert-C_7dIGFR.js";import{C as X,a as q}from"./CopyButton-CWQULNNr.js";import{F as N}from"./Field-CIRmZVkH.js";import{T as ee}from"./Text-BI7wbXGG.js";import{T as U}from"./TextInput-DoShHhT2.js";import{c as te,f as ae}from"./CopyField.css-RE1KYCkQ.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./IntentStripe-DuocFwCy.js";/* empty css                                    */import"./Alert.css-BY50owf3.js";import"./XIcon-Bhzi_i4-.js";import"./InformationIcon-P9W09wLM.js";import"./AlertCircleIcon-BkJxVmMx.js";import"./Button-Hc_wV5o3.js";import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./Positioner-CQgMVlCS.js";/* empty css                                  */import"./Portal-BO-NitSQ.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";import"./Tooltip.css-DEcXXaBg.js";/* empty css                               */import"./useTooltip-EmwIvKTY.js";import"./VisuallyHidden-CHZLZZkB.js";/* empty css                                      *//* empty css                                  */import"./CheckCircleIcon-BhZyobtc.js";import"./CopyIcon-CVp2LeNT.js";import"./flex-CRfLlfDS.js";/* empty css                             */import"./withEnhancedInput-D8MdJSZG.js";/* empty css                                   */import"./withEnhancedInput.css-D-1x0f2l.js";/* empty css                                         */const oe=()=>{},ne="•".repeat(12),m=({value:t,label:a,description:e,copyLabel:n,copiedLabel:r,onCopy:i,isMonospace:u=!1,isMasked:l=!1,className:b,testId:d})=>{const O=W.useId(),Z=e!=null&&typeof e!="boolean",{Component:Y,componentProps:z}=J({as:"div",className:b,odComponent:"copy-field",testId:d});return s.createElement(Y,{...z},s.createElement(N,{description:e,htmlFor:O,label:a},s.createElement("div",{className:te},s.createElement(U,{"aria-describedby":Z?`${O}-description`:void 0,className:ae({isMonospace:u&&!l}),dir:"auto",id:O,name:"",notch:!1,placeholder:"",readOnly:!0,spellCheck:!1,type:l?"password":"text",value:l?ne:t,onChange:oe}),s.createElement(X,{copiedLabel:r,label:n,minimal:!1,value:t,variant:"icon",onCopy:i}))))};m.displayName="CopyField";try{m.displayName="CopyField",m.__docgenInfo={description:`A labelled, read-only value with a copy button — an API key, a share link, a
reference number.

The label is a \`Field\` label, and the value sits in a read-only
\`TextInput\`, so it can be focused, selected and copied from the keyboard as
well as with the \`CopyButton\` beside it. The input is tinted, which sets it
apart from a field that can be typed in. The button is exactly as tall as
the input and carries its own border, so the two read as one control. A
value too long for the field ends in an ellipsis rather than wrapping. The
field is one fixed height in every state, and nothing moves when the copy is
confirmed.

All copy is the caller's: there is no built-in text. A failed copy is reported
through \`onCopy(false)\` for the caller to surface.`,displayName:"CopyField",props:{value:{defaultValue:null,description:`The text shown in the field and written to the clipboard. One line: the
field is a single-line input.`,name:"value",required:!0,type:{name:"string"}},label:{defaultValue:null,description:"The visible label above the field, which also names the input. It is\ndrawn by `Field`, as the label of any other form control is.",name:"label",required:!0,type:{name:"ReactNode"}},description:{defaultValue:null,description:"Helper text between the label and the field — where the value is used,\nor how long it lasts. It is drawn by `Field` and read with the input.",name:"description",required:!1,type:{name:"ReactNode"}},copyLabel:{defaultValue:null,description:`The name of the copy button, in the user's language: its accessible
name, and the text of its tooltip. Say what is copied — the equivalent
of "Copy API key" — so several fields on one page can be told apart.`,name:"copyLabel",required:!0,type:{name:"string"}},copiedLabel:{defaultValue:null,description:`The confirmation, in the user's language — the equivalent of "Copied".
Shown in the button's tooltip and announced politely to assistive
technology after a successful copy.`,name:"copiedLabel",required:!0,type:{name:"string"}},onCopy:{defaultValue:null,description:`Called when a press settles, with whether its write to the clipboard
succeeded. The component shows no failure message of its own: on \`false\`
raise a toast or an alert with your own translated message. A press
overtaken by a later one reports nothing; the later press does.`,name:"onCopy",required:!1,type:{name:"((ok: boolean) => void)"}},isMonospace:{defaultValue:{value:"false"},description:`Sets the value in the theme's monospace family — for keys, tokens, ids
and anything else read character by character. A masked field shows no
value, so it has no effect there.`,name:"isMonospace",required:!1,type:{name:"boolean"}},isMasked:{defaultValue:{value:"false"},description:`Shows a fixed row of dots in place of the value, for secrets that should
be copied without being shown. Neither the value nor its length is on
show. The copy button still writes the real value, and is the only way
to copy it. There is no reveal control. This masks the value on screen
only: it is still in the page's memory, so do not render a secret the
person looking at it must not have.`,name:"isMasked",required:!1,type:{name:"boolean"}},className:{defaultValue:null,description:"Additional class names merged after the component's own styles.",name:"className",required:!1,type:{name:"ClassValue"}},testId:{defaultValue:null,description:"The test ID will be rendered as a data attribute `data-testid` on the element for use with test assertions",name:"testId",required:!1,type:{name:"string"}}}}}catch{}const{expect:o,fireEvent:_,fn:j,userEvent:h,waitFor:c,within:y}=__STORYBOOK_MODULE_TEST__,se=`
\`CopyField\` is a labelled, read-only value with a copy button — an API key, a
share link, a reference number.

- **One control.** The label, and an optional \`description\`, are drawn by
  \`Field\`, so they match the form controls around them. The copy button is
  exactly as tall as the input and has a border of its own, so the two read
  as a pair.
- **Read, not typed.** The value sits in a read-only \`input\` named by the
  label, so it can be focused, selected and copied from the keyboard as well
  as with the button. The input is tinted, which sets it apart from a field
  that can be typed in.
- **Masked for secrets.** \`isMasked\` shows a fixed row of dots, so neither the
  value nor its length is on show. The button still copies the real value.
- **No built-in text.** \`label\`, \`copyLabel\` and \`copiedLabel\` arrive
  translated. Make \`copyLabel\` say what is copied: it names the button and
  shows in its tooltip.
- **One fixed height.** A value too long for the field ends in an ellipsis
  rather than wrapping, and confirming the copy moves nothing.
- **Confirmed three ways.** The button's icon becomes a green tick in a circle, its tooltip
  shows \`copiedLabel\`, and the confirmation is announced.
- **Failure is yours to surface.** A denied or unavailable clipboard calls
  \`onCopy(false)\`; raise a toast or an alert with your own message.
`,re="example-copy-value-1234",M="API key",ie="tooltip",V="The key could not be copied. Allow clipboard access and try again.",P=q*2,le=t=>{const a=Object.getOwnPropertyDescriptor(navigator,"clipboard");return Object.defineProperty(navigator,"clipboard",{configurable:!0,value:{writeText:t}}),()=>{a?Object.defineProperty(navigator,"clipboard",a):Reflect.deleteProperty(navigator,"clipboard")}},p=j(async()=>{}),G=()=>new DOMException("Write permission denied.","NotAllowedError"),ce=t=>{const a=t.closest('[data-od-component="copy-field"]');if(!(a instanceof HTMLElement))throw new Error("copy field root not found");return a},I=t=>{const{x:a,y:e,width:n,height:r}=t.getBoundingClientRect();return[a,e,n,r].map(i=>Math.round(i*100)/100)},Qe={title:"Forms & Input Fields/Copy Field",component:m,tags:["new"],parameters:{docs:{description:{component:se}}},args:{label:M,value:re,copyLabel:"Copy API key",copiedLabel:"Copied",onCopy:j()},argTypes:{label:{control:"text"},description:{control:"text"}},decorators:[(t,{parameters:a})=>s.createElement("div",{dir:a.direction},s.createElement(D,{maxWidth:"small"},s.createElement(t,null)))]},K=[t=>s.createElement(D,{paddingTop:"6"},s.createElement(t,null))],R=(t,a)=>async e=>{const n=le(t);try{await a(e)}finally{n()}},pe=t=>{const a=globalThis.setTimeout;let e=0;return globalThis.setTimeout=((...n)=>n[1]!==q||e===t?a(...n):(e+=1,0)),{held:()=>e,release:()=>{globalThis.setTimeout=a}}},f={args:{label:"Share link",value:"https://fleet.example.com/reports/2026-11/utilisation",copyLabel:"Copy share link"}},g={args:{isMonospace:!0}},v={args:{label:"Share link",description:"Anyone with this link can view the report.",value:"https://fleet.example.com/r/8f3b2c1d",copyLabel:"Copy share link"}},E={args:{isMasked:!0},play:async({args:t,canvasElement:a})=>{const e=y(a).getAllByLabelText(M)[0];await o(e).toHaveAttribute("type","password"),await o(e).toHaveAttribute("readonly"),await o(e).not.toHaveValue(t.value)}},k={args:{isMonospace:!0},decorators:K,play:R(p,async({canvasElement:t})=>{const a=y(t),e=a.getAllByRole("button"),n=pe(e.length);try{for(const r of e)_.click(r);await c(()=>{o(n.held()).toBe(e.length);for(const r of a.getAllByRole("status"))o(r).not.toBeEmptyDOMElement()})}finally{n.release()}})},x={decorators:K,play:async({args:t,canvasElement:a})=>{const e=y(a),n=e.getAllByRole("button")[0];await h.tab(),await o(e.getAllByRole("textbox")[0]).toHaveFocus(),await h.tab(),await o(n).toHaveFocus();const r=await y(a.ownerDocument.body).findAllByRole(ie);await o(r[0]).toHaveTextContent(t.copyLabel)}},A={render:function(a){const[e,n]=W.useState(!1);return s.createElement(H,{space:"3"},s.createElement(m,{...a,onCopy:r=>{n(!r),a.onCopy?.(r)}}),e?s.createElement(Q,{inline:!0,intent:"danger"},V):null)},play:R(p,async({args:t,canvasElement:a})=>{const e=y(a);p.mockRejectedValueOnce(G()),_.click(e.getAllByRole("button")[0]),await c(()=>o(t.onCopy).toHaveBeenCalledWith(!1)),await o(e.getAllByRole("status")[0]).toBeEmptyDOMElement();const n=await e.findAllByText(V);await o(n[0]).toBeVisible()})},T={render:t=>s.createElement(D,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",maxWidth:"small",padding:"5"},s.createElement(H,{space:"5"},s.createElement(H,{space:"1"},s.createElement($,{as:"h2",size:"4"},"API access"),s.createElement(ee,{as:"p",color:"secondary",size:"3"},"Use these details to connect your booking system.")),s.createElement(N,{htmlFor:"integration-name",label:"Integration name"},s.createElement(U,{id:"integration-name",name:"integrationName",notch:!1,placeholder:"",value:"Workshop bookings",onChange:()=>{}})),s.createElement(m,{...t,copyLabel:"Copy account ID",isMonospace:!0,label:"Account ID",value:"acct-204-881-0031"}),s.createElement(m,{...t,copyLabel:"Copy API key",description:"Keep it secret. Anyone who has it can make bookings.",isMasked:!0,label:"API key"}),s.createElement(m,{...t,copyLabel:"Copy webhook address",label:"Webhook address",value:"https://fleet.example.com/hooks/bookings/2026/workshop-bookings"})))},w={args:{label:"Öffentlicher Freigabelink für den monatlichen Fuhrparkauslastungsbericht",value:"https://fleet.example.com/de/berichte/2026-11/fuhrparkauslastung?freigabe=8f3b2c1d9e7a4f60",copyLabel:"Freigabelink in die Zwischenablage kopieren",copiedLabel:"In die Zwischenablage kopiert"}},C={args:{label:"月次車両稼働率レポートを社外の関係者と共有するための公開リンク",value:"https://fleet.example.com/ja/reports/2026-11/utilisation?share=8f3b2c1d9e7a4f60",copyLabel:"共有リンクをクリップボードにコピー",copiedLabel:"クリップボードにコピーしました"}},B={args:{label:"لینک اشتراک‌گذاری",value:"https://fleet.example.com/reports/2026-11/utilisation?share=8f3b2c1d9e7a4f60",copyLabel:"کپی لینک اشتراک‌گذاری",copiedLabel:"کپی شد"},parameters:{direction:"rtl"}},L={...w,tags:["!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},play:R(p,async({args:t,canvasElement:a,step:e})=>{await document.fonts.ready;const n=y(a),r=n.getAllByRole("textbox")[0],i=n.getAllByRole("button")[0],u=n.getAllByRole("status")[0],l=[ce(r),r,i],b=l.map(d=>I(d));await e("the box holds while the copy is confirmed",async()=>{await h.click(i),await c(()=>o(u).not.toBeEmptyDOMElement()),await o(l.map(d=>I(d))).toEqual(b)}),await e("the box holds once the button reverts",async()=>{await c(()=>o(u).toBeEmptyDOMElement(),{timeout:P}),await o(l.map(d=>I(d))).toEqual(b)}),await e("the box holds when the copy fails",async()=>{p.mockRejectedValueOnce(G()),await h.click(i),await c(()=>o(t.onCopy).toHaveBeenLastCalledWith(!1)),await o(l.map(d=>I(d))).toEqual(b)})})},S={args:{isMonospace:!0},tags:["!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},play:R(p,async({args:t,canvasElement:a,step:e})=>{const n=y(a),r=n.getAllByRole("textbox",{name:M})[0],i=n.getAllByRole("button",{name:t.copyLabel})[0],u=n.getAllByRole("status")[0];await e("the label names a read-only input",async()=>{await o(r).toHaveValue(t.value),await o(r).toHaveAttribute("readonly"),await o(u).toBeEmptyDOMElement()}),await e("clicking the label focuses the input",async()=>{await h.click(n.getAllByText(M)[0]),await o(r).toHaveFocus()}),await e("the value can be selected from the keyboard",async()=>{await h.keyboard("{Control>}a{/Control}");const{selectionStart:l,selectionEnd:b}=r;await o([l,b]).toEqual([0,t.value.length])}),await e("the copy button is the next tab stop",async()=>{await h.tab(),await o(i).toHaveFocus(),await o(p).not.toHaveBeenCalled()}),await e("copies and confirms from the keyboard",async()=>{await h.keyboard("{Enter}"),await c(()=>o(p).toHaveBeenLastCalledWith(t.value)),await c(()=>o(u).toHaveTextContent(t.copiedLabel)),await o(t.onCopy).toHaveBeenCalledWith(!0),await o(i).toHaveFocus()}),await e("reverts on its own",async()=>{await c(()=>o(u).toBeEmptyDOMElement(),{timeout:P})})})},F={args:{isMasked:!0},tags:["!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},play:R(p,async({args:t,canvasElement:a})=>{const e=y(a),n=e.getAllByRole("status")[0];_.click(e.getAllByRole("button")[0]),await c(()=>o(n).not.toBeEmptyDOMElement()),await o(p).toHaveBeenLastCalledWith(t.value),await c(()=>o(n).toBeEmptyDOMElement(),{timeout:P})})};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Share link',
    value: 'https://fleet.example.com/reports/2026-11/utilisation',
    copyLabel: 'Copy share link'
  }
}`,...f.parameters?.docs?.source},description:{story:`The required props only: a label, a value, and the two strings the copy
button needs.`,...f.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isMonospace: true
  }
}`,...g.parameters?.docs?.source},description:{story:"`isMonospace` sets the value in the theme's monospace family, for keys,\ntokens and ids that are read character by character.",...g.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Share link',
    description: 'Anyone with this link can view the report.',
    value: 'https://fleet.example.com/r/8f3b2c1d',
    copyLabel: 'Copy share link'
  }
}`,...v.parameters?.docs?.source},description:{story:"A short line of help between the label and the field, drawn by `Field` and\nread with the input.",...v.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    isMasked: true
  },
  play: async ({
    args,
    canvasElement
  }) => {
    // A password input has no \`textbox\` role: reach it by its label.
    const input = within(canvasElement).getAllByLabelText(API_KEY_LABEL)[0];
    await expect(input).toHaveAttribute('type', 'password');
    await expect(input).toHaveAttribute('readonly');
    // The value itself is never put in the input.
    await expect(input).not.toHaveValue(args.value);
  }
}`,...E.parameters?.docs?.source},description:{story:"`isMasked` shows a fixed row of dots in place of the value, so neither the\nvalue nor its length is on show. The copy button still writes the real\nvalue, and there is no reveal control.",...E.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    isMonospace: true
  },
  decorators: withRoomForTooltip,
  play: withClipboard(writeText, async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');
    const revertTimers = holdRevertTimers(buttons.length);
    try {
      // fireEvent, not userEvent: userEvent focuses each button it
      // presses, so the snapshot would draw a focus ring on the last one.
      for (const button of buttons) fireEvent.click(button);

      // Every revert held, and every confirmation drawn.
      await waitFor(() => {
        expect(revertTimers.held()).toBe(buttons.length);
        for (const status of canvas.getAllByRole('status')) {
          expect(status).not.toBeEmptyDOMElement();
        }
      });
    } finally {
      revertTimers.release();
    }
  })
}`,...k.parameters?.docs?.source},description:{story:`After a successful copy the button shows a green tick in a circle, its tooltip shows
\`copiedLabel\`, and the confirmation is announced. It reverts after two
seconds; this story presses the button and holds that first revert, so the
state stays on show. Press the button again to see it revert.`,...k.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: withRoomForTooltip,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getAllByRole('button')[0];
    await userEvent.tab();
    await expect(canvas.getAllByRole('textbox')[0]).toHaveFocus();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const tooltips = await within(canvasElement.ownerDocument.body).findAllByRole(TOOLTIP);
    await expect(tooltips[0]).toHaveTextContent(args.copyLabel);
  }
}`,...x.parameters?.docs?.source},description:{story:`Keyboard focus on the copy button: the focus ring, and the tooltip that
shows the button's name to someone who cannot hover. The input is the tab
stop before it.`,...x.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function FailedCopy(args) {
    const [hasFailed, setHasFailed] = useState(false);
    return <Stack space="3">
                <CopyField {...args} onCopy={ok => {
        setHasFailed(!ok);
        args.onCopy?.(ok);
      }} />
                {hasFailed ? <Alert inline intent="danger">
                        {FAILED_MESSAGE}
                    </Alert> : null}
            </Stack>;
  },
  play: withClipboard(writeText, async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    writeText.mockRejectedValueOnce(denied());
    // fireEvent, so the snapshot draws no focus ring and no tooltip.
    fireEvent.click(canvas.getAllByRole('button')[0]);
    await waitFor(() => expect(args.onCopy).toHaveBeenCalledWith(false));
    await expect(canvas.getAllByRole('status')[0]).toBeEmptyDOMElement();
    const messages = await canvas.findAllByText(FAILED_MESSAGE);
    await expect(messages[0]).toBeVisible();
  })
}`,...A.parameters?.docs?.source},description:{story:"When the clipboard refuses the write, the field stays as it was and calls\n`onCopy(false)`. The message is the caller's to show: here the story raises\nan `Alert` of its own under the field. On this page the write succeeds, so\nthere is nothing to see unless the browser blocks the clipboard.",...A.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <Box backgroundColor="default" borderColor="default" borderRadius="md" borderStyle="solid" borderWidth="1" maxWidth="small" padding="5">
            <Stack space="5">
                <Stack space="1">
                    <Heading as="h2" size="4">
                        API access
                    </Heading>
                    <Text as="p" color="secondary" size="3">
                        Use these details to connect your booking system.
                    </Text>
                </Stack>
                <Field htmlFor="integration-name" label="Integration name">
                    <TextInput id="integration-name" name="integrationName" notch={false} placeholder="" value="Workshop bookings" onChange={() => {}} />
                </Field>
                <CopyField {...args} copyLabel="Copy account ID" isMonospace label="Account ID" value="acct-204-881-0031" />
                <CopyField {...args} copyLabel="Copy API key" description="Keep it secret. Anyone who has it can make bookings." isMasked label="API key" />
                <CopyField {...args} copyLabel="Copy webhook address" label="Webhook address" value="https://fleet.example.com/hooks/bookings/2026/workshop-bookings" />
            </Stack>
        </Box>
}`,...T.parameters?.docs?.source},description:{story:`Where it is met: a settings panel, among ordinary form controls. The label,
the input and its height are those of the editable field above it, and each
copy button names what it copies.`,...T.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Öffentlicher Freigabelink für den monatlichen Fuhrparkauslastungsbericht',
    value: 'https://fleet.example.com/de/berichte/2026-11/fuhrparkauslastung?freigabe=8f3b2c1d9e7a4f60',
    copyLabel: 'Freigabelink in die Zwischenablage kopieren',
    copiedLabel: 'In die Zwischenablage kopiert'
  }
}`,...w.parameters?.docs?.source},description:{story:`German copy. In a phone-width column — the narrow Chromatic viewport — the
label wraps onto more lines and the value ends in an ellipsis inside the
field, which keeps its height.`,...w.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    label: '月次車両稼働率レポートを社外の関係者と共有するための公開リンク',
    value: 'https://fleet.example.com/ja/reports/2026-11/utilisation?share=8f3b2c1d9e7a4f60',
    copyLabel: '共有リンクをクリップボードにコピー',
    copiedLabel: 'クリップボードにコピーしました'
  }
}`,...C.parameters?.docs?.source},description:{story:`Japanese copy. In a phone-width column the label wraps without spaces to
break on, and the value ends in an ellipsis inside the field.`,...C.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'لینک اشتراک‌گذاری',
    value: 'https://fleet.example.com/reports/2026-11/utilisation?share=8f3b2c1d9e7a4f60',
    copyLabel: 'کپی لینک اشتراک‌گذاری',
    copiedLabel: 'کپی شد'
  },
  parameters: {
    direction: 'rtl'
  }
}`,...B.parameters?.docs?.source},description:{story:`Persian, set right to left. The label starts from the right and the button
sits on the left. The value sets its own direction: a web address still
reads left to right, with its start in view and the ellipsis at its end.`,...B.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...LongCopyInGerman,
  tags: ['!autodocs', 'skip-themes'],
  // Looks the same as \`LongCopyInGerman\`, and the play function copies and
  // reverts, so a snapshot would add nothing stable.
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  play: withClipboard(writeText, async ({
    args,
    canvasElement,
    step
  }) => {
    // A font that swaps in mid-test would read as a shift.
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const input = canvas.getAllByRole('textbox')[0];
    const button = canvas.getAllByRole('button')[0];
    const status = canvas.getAllByRole('status')[0];
    const measured = [rootOf(input), input, button];
    const atRest = measured.map(element => boxOf(element));
    await step('the box holds while the copy is confirmed', async () => {
      await userEvent.click(button);
      await waitFor(() => expect(status).not.toBeEmptyDOMElement());
      await expect(measured.map(element => boxOf(element))).toEqual(atRest);
    });
    await step('the box holds once the button reverts', async () => {
      await waitFor(() => expect(status).toBeEmptyDOMElement(), {
        timeout: REVERT_TIMEOUT
      });
      await expect(measured.map(element => boxOf(element))).toEqual(atRest);
    });
    await step('the box holds when the copy fails', async () => {
      writeText.mockRejectedValueOnce(denied());
      await userEvent.click(button);
      await waitFor(() => expect(args.onCopy).toHaveBeenLastCalledWith(false));
      await expect(measured.map(element => boxOf(element))).toEqual(atRest);
    });
  })
}`,...L.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. It records the box of the field,
its input and its button at rest, copies, and asserts all three are unchanged
while the confirmation is on show and again once the button has reverted.`,...L.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    isMonospace: true
  },
  tags: ['!autodocs', 'skip-themes'],
  // A test, not a look: the play function copies and reverts, so a
  // snapshot would catch it mid-run.
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  play: withClipboard(writeText, async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getAllByRole('textbox', {
      name: API_KEY_LABEL
    })[0];
    const button = canvas.getAllByRole('button', {
      name: args.copyLabel
    })[0];
    const status = canvas.getAllByRole('status')[0];
    await step('the label names a read-only input', async () => {
      await expect(input).toHaveValue(args.value);
      await expect(input).toHaveAttribute('readonly');
      await expect(status).toBeEmptyDOMElement();
    });
    await step('clicking the label focuses the input', async () => {
      await userEvent.click(canvas.getAllByText(API_KEY_LABEL)[0]);
      await expect(input).toHaveFocus();
    });
    await step('the value can be selected from the keyboard', async () => {
      await userEvent.keyboard('{Control>}a{/Control}');
      const {
        selectionStart,
        selectionEnd
      } = input as HTMLInputElement;
      await expect([selectionStart, selectionEnd]).toEqual([0, args.value.length]);
    });
    await step('the copy button is the next tab stop', async () => {
      await userEvent.tab();
      await expect(button).toHaveFocus();
      await expect(writeText).not.toHaveBeenCalled();
    });
    await step('copies and confirms from the keyboard', async () => {
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(writeText).toHaveBeenLastCalledWith(args.value));
      await waitFor(() => expect(status).toHaveTextContent(args.copiedLabel));
      await expect(args.onCopy).toHaveBeenCalledWith(true);
      await expect(button).toHaveFocus();
    });
    await step('reverts on its own', async () => {
      await waitFor(() => expect(status).toBeEmptyDOMElement(), {
        timeout: REVERT_TIMEOUT
      });
    });
  })
}`,...S.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    isMasked: true
  },
  tags: ['!autodocs', 'skip-themes'],
  // A test, not a look: it looks the same as \`Masked\`.
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  play: withClipboard(writeText, async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const status = canvas.getAllByRole('status')[0];
    fireEvent.click(canvas.getAllByRole('button')[0]);
    await waitFor(() => expect(status).not.toBeEmptyDOMElement());
    await expect(writeText).toHaveBeenLastCalledWith(args.value);
    await waitFor(() => expect(status).toBeEmptyDOMElement(), {
      timeout: REVERT_TIMEOUT
    });
  })
}`,...F.parameters?.docs?.source},description:{story:"A regression guard: a masked field copies its real value, not its dots.",...F.parameters?.docs?.description}}};const Xe=["Standard","Monospace","WithADescription","Masked","Copied","Focused","ReportingAFailedCopy","InASettingsPanel","LongCopyInGerman","LongCopyInJapanese","RightToLeft","ZeroLayoutShift","InteractionTest","MaskedCopyTest"];export{k as Copied,x as Focused,T as InASettingsPanel,S as InteractionTest,w as LongCopyInGerman,C as LongCopyInJapanese,E as Masked,F as MaskedCopyTest,g as Monospace,A as ReportingAFailedCopy,B as RightToLeft,f as Standard,v as WithADescription,L as ZeroLayoutShift,Xe as __namedExportsOrder,Qe as default};
