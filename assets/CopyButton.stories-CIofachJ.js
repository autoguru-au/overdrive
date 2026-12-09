import{e as a,B as v,S as W,r as Y}from"./iframe-CUFOCTfl.js";import{A as $}from"./Alert-C_7dIGFR.js";import{T as V}from"./Text-BI7wbXGG.js";import{C as l,a as M}from"./CopyButton-CWQULNNr.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./IntentStripe-DuocFwCy.js";/* empty css                                    */import"./Alert.css-BY50owf3.js";import"./XIcon-Bhzi_i4-.js";import"./InformationIcon-P9W09wLM.js";import"./AlertCircleIcon-BkJxVmMx.js";import"./Button-Hc_wV5o3.js";import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./Positioner-CQgMVlCS.js";/* empty css                                  */import"./Portal-BO-NitSQ.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";import"./Tooltip.css-DEcXXaBg.js";/* empty css                               */import"./useTooltip-EmwIvKTY.js";import"./VisuallyHidden-CHZLZZkB.js";/* empty css                                      *//* empty css                                  */import"./CheckCircleIcon-BhZyobtc.js";import"./CopyIcon-CVp2LeNT.js";const{expect:o,fireEvent:U,fn:_,userEvent:y,waitFor:c,within:d}=__STORYBOOK_MODULE_TEST__,X='\n`CopyButton` writes a string to the clipboard and confirms it without moving\nanything around it.\n\n- **No built-in text.** `label` and `copiedLabel` are required and arrive\n  translated. Say what is copied — "Copy API key", not a bare "Copy" — so\n  several copy buttons on one page can be told apart.\n- **Two variants.** `icon` is an icon-only button for a place beside a value.\n  Its label is its accessible name and shows in a tooltip on hover and\n  keyboard focus. `text` shows the label beside the icon, for a button that\n  stands on its own.\n- **One box, two states.** The `icon` variant swaps the icon inside a fixed\n  square. The `text` variant reserves the width of the longer of its two\n  labels, so the button is the same size before and after. Keep\n  `copiedLabel` short, and no longer than `label`, so the button at rest\n  is no wider than its label needs.\n- **A label shows in full.** It never wraps. In a container too narrow for it,\n  it ends in an ellipsis and shows in full in a tooltip. Where there is no\n  room for a label at all, use the `icon` variant.\n- **Confirmed three ways.** The icon becomes a green tick in a circle, `copiedLabel` shows\n  in the tooltip or in place of the label, and the confirmation goes through a\n  polite live region that is always mounted. The button reverts after two\n  seconds and stays pressable throughout.\n- **With or without a border.** An `icon` button has no border, so it can sit\n  at the end of a row beside the value it copies. Pass `minimal={false}`\n  where it stands beside a field, as `CopyField` does.\n- **Failure is yours to surface.** A denied or unavailable clipboard calls\n  `onCopy(false)`; raise a toast or an alert with your own message. Writing\n  needs a secure context (`https:` or `localhost`).\n',z="inline-radio",m="data-copied",N="tooltip",q="The link could not be copied. Select it and copy it yourself.",Q="example-copy-value-1234",j=M*2,tt=t=>{const e=Object.getOwnPropertyDescriptor(navigator,"clipboard");return Object.defineProperty(navigator,"clipboard",{configurable:!0,value:{writeText:t}}),()=>{e?Object.defineProperty(navigator,"clipboard",e):Reflect.deleteProperty(navigator,"clipboard")}},w=_(async()=>{}),G=()=>new DOMException("Write permission denied.","NotAllowedError"),et=_(async()=>{throw G()}),f=t=>{const e=t.closest('[data-od-component="copy-button"]');if(!(e instanceof HTMLElement))throw new Error("copy button root not found");return e},u=t=>{const{x:e,y:n,width:r,height:s}=t.getBoundingClientRect();return[e,n,r,s].map(p=>Math.round(p*100)/100)},Wt={title:"Components/Copy Button",component:l,tags:["new"],parameters:{docs:{description:{component:X}}},args:{value:Q,label:"Copy API key",copiedLabel:"Copied",onCopy:_()},argTypes:{variant:{control:z,options:["icon","text"]},size:{control:z,options:["small","medium"]},minimal:{control:"boolean"}}},D=(t,e)=>async n=>{const r=tt(t);try{await e(n)}finally{r()}},ot=t=>{const e=globalThis.setTimeout;let n=0;return globalThis.setTimeout=((...r)=>r[1]!==M||n===t?e(...r):(n+=1,0)),{held:()=>n,release:()=>{globalThis.setTimeout=e}}},P=[t=>a.createElement(v,{paddingTop:"9",paddingX:"5"},a.createElement(t,null))],I=({children:t})=>a.createElement(v,{alignItems:"center",display:"flex",flexWrap:"wrap",gap:"4"},t),g={},at=[{name:"Fleet ID",value:"FLT-204-881"},{name:"Account number",value:"4410 2298 0031"},{name:"Booking reference",value:"BK-2026-11-30-000482"},{name:"Share link",value:"fleet.example.com/r/8f3b2c1d"}],x={args:{size:"small"},render:t=>a.createElement(v,{backgroundColor:"default",borderColor:"default",borderRadius:"md",borderStyle:"solid",borderWidth:"1",maxWidth:"small"},a.createElement(W,{dividers:!0,space:"none"},at.map(({name:e,value:n})=>a.createElement(v,{key:e,alignItems:"center",display:"flex",gap:"3",justifyContent:"spaceBetween",paddingLeft:"5",paddingRight:"2",paddingY:"2"},a.createElement(W,{space:"none"},a.createElement(V,{color:"secondary",size:"2"},e),a.createElement(V,{breakWord:!0,color:"primary",size:"3"},n)),a.createElement(l,{...t,label:`Copy ${e.toLowerCase()}`,value:n})))))},E={args:{variant:"text",label:"Copy link"}},T={render:t=>a.createElement(I,null,a.createElement(l,{...t}),a.createElement(l,{...t,minimal:!1}),a.createElement(l,{...t,variant:"text"}),a.createElement(l,{...t,minimal:!0,variant:"text"}))},C={render:t=>a.createElement(I,null,a.createElement(l,{...t,size:"small"}),a.createElement(l,{...t,size:"medium"}),a.createElement(l,{...t,size:"small",variant:"text"}),a.createElement(l,{...t,size:"medium",variant:"text"}))},B={decorators:P,render:t=>a.createElement(I,null,a.createElement(l,{...t}),a.createElement(l,{...t,label:"Copy link",variant:"text"})),play:D(w,async({canvasElement:t})=>{const e=d(t).getAllByRole("button"),n=ot(e.length);try{for(const r of e)U.click(r);await c(()=>{o(n.held()).toBe(e.length);for(const r of e)o(f(r)).toHaveAttribute(m)})}finally{n.release()}})},K=()=>{const t=[];return document.fonts.forEach(e=>t.push(e)),Promise.allSettled(t.map(e=>e.load()))},J=async t=>{const e=()=>JSON.stringify(t.getBoundingClientRect());await new Promise(requestAnimationFrame);let n=e(),r,s=0;do{if(s>120)throw new Error("The tooltip did not come to rest");await new Promise(requestAnimationFrame),s+=1,r=n,n=e()}while(n!==r)},A={decorators:P,play:async({args:t,canvasElement:e})=>{const n=d(e).getAllByRole("button")[0];await K(),await y.tab(),await o(n).toHaveFocus();const r=await d(e.ownerDocument.body).findAllByRole(N);await o(r[0]).toHaveTextContent(t.label),await J(r[0])}},R={args:{variant:"text",label:"Copy the public share link for this report"},decorators:[t=>a.createElement(v,{paddingTop:"9"},a.createElement("div",{style:{maxInlineSize:"15rem"}},a.createElement(t,null)))],play:async({args:t,canvasElement:e})=>{const n=d(e).getAllByRole("button")[0];await K(),await y.tab(),await o(n).toHaveFocus();const r=await d(e.ownerDocument.body).findAllByRole(N);await o(r[0]).toHaveTextContent(t.label),await J(r[0])}},L={args:{variant:"text",label:"Copy link"},render:function(e){const[n,r]=Y.useState(!1);return a.createElement(v,{maxWidth:"small"},a.createElement(W,{space:"3"},a.createElement(l,{...e,onCopy:s=>{r(!s),e.onCopy?.(s)}}),n?a.createElement($,{inline:!0,intent:"danger"},q):null))},play:D(et,async({args:t,canvasElement:e})=>{const n=d(e),r=n.getAllByRole("button")[0];U.click(r),await c(()=>o(t.onCopy).toHaveBeenCalledWith(!1)),await o(f(r)).not.toHaveAttribute(m),await o(n.getAllByRole("status")[0]).toBeEmptyDOMElement();const s=await n.findAllByText(q);await o(s[0]).toBeVisible()})},k={args:{variant:"text",label:"In die Zwischenablage kopieren",copiedLabel:"Kopiert"}},O={args:{variant:"text",label:"共有リンクをコピー",copiedLabel:"コピーしました"}},S={args:{label:"کپی لینک",copiedLabel:"کپی شد"},render:t=>a.createElement("div",{dir:"rtl"},a.createElement(I,null,a.createElement(l,{...t}),a.createElement(l,{...t,variant:"text"})))},H={args:{label:"Copy",copiedLabel:"Copied to clipboard"},render:t=>a.createElement(I,null,a.createElement(l,{...t,variant:"icon"}),a.createElement(l,{...t,variant:"text"}),a.createElement(l,{...t,size:"small",variant:"text"})),decorators:P,tags:["!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},play:D(w,async({args:t,canvasElement:e,step:n})=>{await document.fonts.ready;const s=d(e).getAllByRole("button"),p=s.map(i=>f(i)),b=p.map(i=>u(i)),h=s.map(i=>u(i));await n("the box holds while the copy is confirmed",async()=>{for(const i of s)await y.click(i);await c(()=>{for(const i of p)o(i).toHaveAttribute(m)}),await o(p.map(i=>u(i))).toEqual(b),await o(s.map(i=>u(i))).toEqual(h)}),await n("the box holds once the button reverts",async()=>{await c(()=>{for(const i of p)o(i).not.toHaveAttribute(m)},{timeout:j}),await o(p.map(i=>u(i))).toEqual(b),await o(s.map(i=>u(i))).toEqual(h)}),await n("the box holds when the copy fails",async()=>{for(const i of s)w.mockRejectedValueOnce(G()),await y.click(i);await c(()=>o(t.onCopy).toHaveBeenCalledTimes(s.length*2));for(const[i,Z]of p.entries())await o(t.onCopy).toHaveBeenNthCalledWith(s.length+i+1,!1),await o(Z).not.toHaveAttribute(m);await o(p.map(i=>u(i))).toEqual(b),await o(s.map(i=>u(i))).toEqual(h)})})},F={args:{variant:"text",label:"Copy link",copiedLabel:"Link copied"},tags:["!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},play:D(w,async({args:t,canvasElement:e,step:n})=>{const r=d(e),s=r.getAllByRole("button",{name:t.label})[0],p=r.getAllByRole("status")[0],b=d(s).getByText(t.label),h=d(s).getByText(t.copiedLabel);await n("starts idle, with the live region mounted",async()=>{await o(s).toHaveAttribute("type","button"),await o(p).toBeEmptyDOMElement(),await o(f(s)).not.toHaveAttribute(m),await o(b).toBeVisible(),await o(h).not.toBeVisible()}),await n("copies from the keyboard",async()=>{await y.tab(),await o(s).toHaveFocus(),await o(w).not.toHaveBeenCalled(),await y.keyboard("{Enter}"),await c(()=>o(w).toHaveBeenLastCalledWith(t.value)),await c(()=>o(t.onCopy).toHaveBeenCalledWith(!0))}),await n("confirms visibly and to assistive technology",async()=>{await c(()=>o(p).toHaveTextContent(t.copiedLabel)),await o(s).toHaveAccessibleName(t.copiedLabel),await o(f(s)).toHaveAttribute(m),await c(()=>o(h).toBeVisible()),await c(()=>o(b).not.toBeVisible())}),await n("stays focused and pressable while confirming",async()=>{await o(s).toHaveFocus(),await o(s).toBeEnabled(),await y.keyboard(" "),await c(()=>o(w).toHaveBeenCalledTimes(2))}),await n("reverts on its own",async()=>{await c(()=>o(s).toHaveAccessibleName(t.label),{timeout:j}),await o(p).toBeEmptyDOMElement(),await o(f(s)).not.toHaveAttribute(m),await c(()=>o(b).toBeVisible()),await c(()=>o(h).not.toBeVisible())})})};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source},description:{story:"The default `icon` variant, with the required props only: an icon-only\nbutton in a fixed square, named by `label` for assistive technology and in\nits tooltip.",...g.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'small'
  },
  render: args => <Box backgroundColor="default" borderColor="default" borderRadius="md" borderStyle="solid" borderWidth="1" maxWidth="small">
            <Stack dividers space="none">
                {DETAILS.map(({
        name,
        value
      }) => <Box key={name} alignItems="center" display="flex" gap="3" justifyContent="spaceBetween" paddingLeft="5" paddingRight="2" paddingY="2">
                        <Stack space="none">
                            <Text color="secondary" size="2">
                                {name}
                            </Text>
                            <Text breakWord color="primary" size="3">
                                {value}
                            </Text>
                        </Stack>
                        <CopyButton {...args} label={\`Copy \${name.toLowerCase()}\`} value={value} />
                    </Box>)}
            </Stack>
        </Box>
}`,...x.parameters?.docs?.source},description:{story:"Where it is met most: an `icon` button at the end of each row of a list of\nreference values. The button has no border, so a column of them does not\nweigh on the list, and each one says in its name what it copies.",...x.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'text',
    label: 'Copy link'
  }
}`,...E.parameters?.docs?.source},description:{story:"The `text` variant shows `label` beside the icon, and `copiedLabel` in its\nplace once the copy succeeds.",...E.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
            <CopyButton {...args} />
            <CopyButton {...args} minimal={false} />
            <CopyButton {...args} variant="text" />
            <CopyButton {...args} minimal variant="text" />
        </Row>
}`,...T.parameters?.docs?.source},description:{story:"With and without a border. An `icon` button has none unless `minimal` is\n`false`; a `text` button has one unless `minimal` is `true`.",...T.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <Row>
            <CopyButton {...args} size="small" />
            <CopyButton {...args} size="medium" />
            <CopyButton {...args} size="small" variant="text" />
            <CopyButton {...args} size="medium" variant="text" />
        </Row>
}`,...C.parameters?.docs?.source},description:{story:"Both variants at both sizes.",...C.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  decorators: withRoomForTooltip,
  render: args => <Row>
            <CopyButton {...args} />
            <CopyButton {...args} label="Copy link" variant="text" />
        </Row>,
  play: withClipboard(writeText, async ({
    canvasElement
  }) => {
    const buttons = within(canvasElement).getAllByRole('button');
    const revertTimers = holdRevertTimers(buttons.length);
    try {
      // fireEvent, not userEvent: userEvent focuses each button it
      // presses, so the snapshot would draw a focus ring on the last one.
      for (const button of buttons) fireEvent.click(button);

      // Every revert held, and every button drawn in its copied state.
      await waitFor(() => {
        expect(revertTimers.held()).toBe(buttons.length);
        for (const button of buttons) {
          expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);
        }
      });
    } finally {
      revertTimers.release();
    }
  })
}`,...B.parameters?.docs?.source},description:{story:"After a successful copy the icon becomes a green tick in a circle, the `icon` variant\nshows `copiedLabel` in its tooltip, the `text` variant shows it in place of\nits label, and the confirmation is announced. The button reverts after two\nseconds; this story presses both buttons and holds that first revert, so\nthe state stays on show. Press a button again to see it revert.",...B.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  decorators: withRoomForTooltip,
  play: async ({
    args,
    canvasElement
  }) => {
    const button = within(canvasElement).getAllByRole('button')[0];

    // Load every face first, so the tooltip is placed with its final font.
    await loadFonts();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const tooltips = await within(canvasElement.ownerDocument.body).findAllByRole(TOOLTIP);
    await expect(tooltips[0]).toHaveTextContent(args.label);
    await tooltipAtRest(tooltips[0]);
  }
}`,...A.parameters?.docs?.source},description:{story:"Keyboard focus on the `icon` variant: the focus ring, and the tooltip that\nshows the button's name to someone who cannot hover.",...A.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'text',
    label: 'Copy the public share link for this report'
  },
  decorators: [Story => <Box paddingTop="9">
                {/* Story-only: a column too narrow for the label. */}
                <div style={{
      maxInlineSize: '15rem'
    }}>
                    <Story />
                </div>
            </Box>],
  play: async ({
    args,
    canvasElement
  }) => {
    const button = within(canvasElement).getAllByRole('button')[0];

    // Load every face first, so the tooltip is placed with its final font.
    await loadFonts();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const tooltips = await within(canvasElement.ownerDocument.body).findAllByRole(TOOLTIP);
    await expect(tooltips[0]).toHaveTextContent(args.label);
    await tooltipAtRest(tooltips[0]);
  }
}`,...R.parameters?.docs?.source},description:{story:`A label too long for its container ends in an ellipsis, and shows in full in
a tooltip on hover and keyboard focus. Here the button is held to a narrow
column and focused.`,...R.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'text',
    label: 'Copy link'
  },
  render: function FailedCopy(args) {
    const [hasFailed, setHasFailed] = useState(false);
    return <Box maxWidth="small">
                <Stack space="3">
                    <CopyButton {...args} onCopy={ok => {
          setHasFailed(!ok);
          args.onCopy?.(ok);
        }} />
                    {hasFailed ? <Alert inline intent="danger">
                            {FAILED_MESSAGE}
                        </Alert> : null}
                </Stack>
            </Box>;
  },
  play: withClipboard(rejectedWriteText, async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getAllByRole('button')[0];

    // fireEvent, so the snapshot draws no focus ring.
    fireEvent.click(button);
    await waitFor(() => expect(args.onCopy).toHaveBeenCalledWith(false));
    await expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
    await expect(canvas.getAllByRole('status')[0]).toBeEmptyDOMElement();
    const messages = await canvas.findAllByText(FAILED_MESSAGE);
    await expect(messages[0]).toBeVisible();
  })
}`,...L.parameters?.docs?.source},description:{story:"When the clipboard refuses the write, the button stays as it was and calls\n`onCopy(false)`. The message is the caller's to show: here the story raises\nan `Alert` of its own. On this page the write succeeds, so there is nothing\nto see unless the browser blocks the clipboard.",...L.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'text',
    label: 'In die Zwischenablage kopieren',
    copiedLabel: 'Kopiert'
  }
}`,...k.parameters?.docs?.source},description:{story:`German labels, which run long. The label never wraps; in a column too
narrow for it — the narrow Chromatic viewport — the button narrows to fit
and the label ends in an ellipsis. The confirmation is short, so it shows
in full wherever the label has room for a few words.`,...k.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'text',
    label: '共有リンクをコピー',
    copiedLabel: 'コピーしました'
  }
}`,...O.parameters?.docs?.source},description:{story:"Japanese labels: the two are of a length, so the button fits both.",...O.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'کپی لینک',
    copiedLabel: 'کپی شد'
  },
  render: args => <div dir="rtl">
            <Row>
                <CopyButton {...args} />
                <CopyButton {...args} variant="text" />
            </Row>
        </div>
}`,...S.parameters?.docs?.source},description:{story:`Persian, set right to left. The icon leads from the right and the label
follows it.`,...S.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Copy',
    copiedLabel: 'Copied to clipboard'
  },
  render: args => <Row>
            <CopyButton {...args} variant="icon" />
            <CopyButton {...args} variant="text" />
            <CopyButton {...args} size="small" variant="text" />
        </Row>,
  decorators: withRoomForTooltip,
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
    // A font that swaps in mid-test would read as a shift.
    await document.fonts.ready;
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole('button');
    const roots = buttons.map(button => rootOf(button));
    const atRest = roots.map(root => boxOf(root));
    const buttonsAtRest = buttons.map(button => boxOf(button));
    await step('the box holds while the copy is confirmed', async () => {
      for (const button of buttons) {
        await userEvent.click(button);
      }
      await waitFor(() => {
        for (const root of roots) {
          expect(root).toHaveAttribute(COPIED_ATTRIBUTE);
        }
      });
      await expect(roots.map(root => boxOf(root))).toEqual(atRest);
      await expect(buttons.map(button => boxOf(button))).toEqual(buttonsAtRest);
    });
    await step('the box holds once the button reverts', async () => {
      await waitFor(() => {
        for (const root of roots) {
          expect(root).not.toHaveAttribute(COPIED_ATTRIBUTE);
        }
      }, {
        timeout: REVERT_TIMEOUT
      });
      await expect(roots.map(root => boxOf(root))).toEqual(atRest);
      await expect(buttons.map(button => boxOf(button))).toEqual(buttonsAtRest);
    });
    await step('the box holds when the copy fails', async () => {
      for (const button of buttons) {
        writeText.mockRejectedValueOnce(denied());
        await userEvent.click(button);
      }

      // One success for each button earlier, and now one failure each.
      await waitFor(() => expect(args.onCopy).toHaveBeenCalledTimes(buttons.length * 2));
      for (const [index, root] of roots.entries()) {
        await expect(args.onCopy).toHaveBeenNthCalledWith(buttons.length + index + 1, false);
        await expect(root).not.toHaveAttribute(COPIED_ATTRIBUTE);
      }
      await expect(roots.map(root => boxOf(root))).toEqual(atRest);
      await expect(buttons.map(button => boxOf(button))).toEqual(buttonsAtRest);
    });
  })
}`,...H.parameters?.docs?.source},description:{story:`A regression guard, not a usage example. It records the box of each button
at rest, copies, and asserts the box is the same while the confirmation is on
show and again once the button has reverted — for both variants, with a
copied label longer than the idle one.`,...H.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'text',
    label: 'Copy link',
    copiedLabel: 'Link copied'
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
    const button = canvas.getAllByRole('button', {
      name: args.label
    })[0];
    const status = canvas.getAllByRole('status')[0];
    const idleLabel = within(button).getByText(args.label);
    const copiedLabel = within(button).getByText(args.copiedLabel);
    await step('starts idle, with the live region mounted', async () => {
      await expect(button).toHaveAttribute('type', 'button');
      await expect(status).toBeEmptyDOMElement();
      await expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
      await expect(idleLabel).toBeVisible();
      await expect(copiedLabel).not.toBeVisible();
    });
    await step('copies from the keyboard', async () => {
      await userEvent.tab();
      await expect(button).toHaveFocus();
      await expect(writeText).not.toHaveBeenCalled();
      await userEvent.keyboard('{Enter}');
      await waitFor(() => expect(writeText).toHaveBeenLastCalledWith(args.value));
      await waitFor(() => expect(args.onCopy).toHaveBeenCalledWith(true));
    });
    await step('confirms visibly and to assistive technology', async () => {
      await waitFor(() => expect(status).toHaveTextContent(args.copiedLabel));
      await expect(button).toHaveAccessibleName(args.copiedLabel);
      await expect(rootOf(button)).toHaveAttribute(COPIED_ATTRIBUTE);
      // The two states cross-fade, so the swap takes a moment.
      await waitFor(() => expect(copiedLabel).toBeVisible());
      await waitFor(() => expect(idleLabel).not.toBeVisible());
    });
    await step('stays focused and pressable while confirming', async () => {
      await expect(button).toHaveFocus();
      await expect(button).toBeEnabled();
      await userEvent.keyboard(' ');
      await waitFor(() => expect(writeText).toHaveBeenCalledTimes(2));
    });
    await step('reverts on its own', async () => {
      await waitFor(() => expect(button).toHaveAccessibleName(args.label), {
        timeout: REVERT_TIMEOUT
      });
      await expect(status).toBeEmptyDOMElement();
      await expect(rootOf(button)).not.toHaveAttribute(COPIED_ATTRIBUTE);
      await waitFor(() => expect(idleLabel).toBeVisible());
      await waitFor(() => expect(copiedLabel).not.toBeVisible());
    });
  })
}`,...F.parameters?.docs?.source}}};const _t=["Standard","BesideAValue","TextVariant","WithAndWithoutBorder","Sizes","Copied","Focused","TruncatedLabel","ReportingAFailedCopy","LongCopyInGerman","LongCopyInJapanese","RightToLeft","ZeroLayoutShift","InteractionTest"];export{x as BesideAValue,B as Copied,A as Focused,F as InteractionTest,k as LongCopyInGerman,O as LongCopyInJapanese,L as ReportingAFailedCopy,S as RightToLeft,C as Sizes,g as Standard,E as TextVariant,R as TruncatedLabel,T as WithAndWithoutBorder,H as ZeroLayoutShift,_t as __namedExportsOrder,Wt as default};
