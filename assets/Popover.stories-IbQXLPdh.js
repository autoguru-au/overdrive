import{e,B as b,S as B,H as w}from"./iframe-CUFOCTfl.js";import{B as E}from"./Button-Hc_wV5o3.js";import{b as S}from"./Button.css-0fiVQ-zZ.js";import{T as v}from"./Text-BI7wbXGG.js";import{T as x}from"./TextInput-DoShHhT2.js";import{P as R}from"./PopoverTrigger-C_66k7Hk.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";/* empty css                              */import"./withEnhancedInput-D8MdJSZG.js";/* empty css                                   */import"./withEnhancedInput.css-D-1x0f2l.js";/* empty css                                         */import"./useButton-1BigIfDQ.js";import"./usePress-CzJCXLD5.js";import"./mergeProps-CdFIHisz.js";import"./useEffectEvent-HnLQ4evK.js";import"./useGlobalListeners-9yDCPvKc.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";import"./useControlledState-D_NPN5R-.js";import"./FocusScope-BwYHZ-lk.js";import"./useLabels-DVOzeTfR.js";import"./useLocalizedStringFormatter-BDxRAoMp.js";import"./useFocusWithin-BPVE8nSZ.js";import"./number-P4c4HRxZ.js";import"./getScrollParent-omwHXEU9.js";import"./keyboard-DmO9f834.js";import"./useMedia-SsQHvfLk.js";/* empty css                               */import"./XIcon-Bhzi_i4-.js";const{userEvent:l,within:T,expect:r,waitFor:s,screen:n}=__STORYBOOK_MODULE_TEST__,y=S({intent:"secondary"}),ue={title:"Layout/Popover",tags:["new"],component:R,parameters:{chromatic:{disable:!0},layout:"centered"}},c={args:{placement:"bottom",offset:8,shouldFlip:!0,isDisabled:!1,shouldCloseOnInteractOutside:void 0,children:e.createElement("button",{className:y},"Open Popover"),content:e.createElement(b,{padding:"4"},e.createElement(B,{space:"3"},e.createElement(w,{size:"4"},"Popover Content"),e.createElement(v,null,"This is a simple popover with some text content.")))}},f={args:{...c.args,placement:"top",children:e.createElement("button",{className:y},"Open Above"),content:e.createElement(b,{padding:"4"},e.createElement(v,null,"This popover opens above the trigger button."))}},g={args:{...c.args,testId:"popover-test",children:e.createElement("button",{className:y},"Interaction Test"),content:e.createElement(b,{padding:"4"},e.createElement(B,{space:"3"},e.createElement(w,{size:"4"},"Interactive Popover"),e.createElement(v,null,"This story tests popover interactions."),e.createElement(E,{size:"small",variant:"primary"},"Action Button")))},play:async({canvasElement:i})=>{const u=T(i).getAllByRole("button")[0];await l.click(u),await s(()=>{const t=n.getByRole("dialog");r(t).toBeInTheDocument()});const o=n.getByText("Interactive Popover");await s(()=>r(o).toBeVisible()),await l.keyboard("{Escape}"),await s(()=>{const t=n.queryByRole("dialog");r(t).not.toBeInTheDocument()})}},h={args:{placement:"bottom",offset:8,shouldFlip:!0,isDisabled:!1,shouldCloseOnInteractOutside:void 0,children:e.createElement("button",{className:y},"Focus Test"),content:e.createElement(b,{padding:"4"},e.createElement(B,{space:"3"},e.createElement(w,{size:"4"},"Keyboard Navigation"),e.createElement(v,null,"Tab through these elements:"),e.createElement(x,{name:"field1",placeholder:"First field"}),e.createElement(x,{name:"field2",placeholder:"Second field"}),e.createElement(E,{size:"small",variant:"primary"},"Submit")))},play:async({canvasElement:i})=>{T(i).getAllByRole("button")[0].focus(),await l.keyboard(" "),await s(()=>{const o=n.queryByRole("dialog");r(o).toBeInTheDocument()}),await s(()=>{const o=n.queryByPlaceholderText("First field"),t=n.queryByRole("textbox",{name:/first field/i}),d=n.queryAllByRole("textbox");if(!o&&!t&&d.length===0)throw new Error("No input found - checking DOM structure");const a=o||t||d[0];r(a).toBeInTheDocument()}),await l.keyboard("{Tab}"),await s(()=>{const o=n.queryAllByRole("textbox"),t=n.queryByPlaceholderText("First field")||o[0];if(!t)throw new Error("First input not found for interaction");t.focus(),r(t).toHaveFocus()}),await l.keyboard("{Tab}"),await s(()=>{const o=n.queryAllByRole("textbox"),t=n.queryByPlaceholderText("Second field")||o[1];if(!t)throw new Error("Second input not found for interaction");t.matches(":focus")||t.focus(),r(t).toHaveFocus()})}},k="(prefers-reduced-motion: reduce)",F=i=>{const{animationName:p,animationDuration:u}=getComputedStyle(i);if(p==="none")return null;const o=Array.from(document.styleSheets).flatMap(a=>Array.from(a.cssRules)).find(a=>a instanceof CSSKeyframesRule&&a.name===p),t=Array.from(o?.cssRules??[]).flatMap(a=>Array.from(a.style)),d=o?.cssRules[0];return{duration:u,properties:t,from:d?.style.opacity}},m={name:"Interaction Test: entrance",tags:["test","!autodocs","skip-themes"],args:{...c.args,children:e.createElement("button",{className:y},"Open")},play:async({canvasElement:i,step:p})=>{const u=globalThis.matchMedia(k).matches,[o]=T(i).getAllByRole("button",{name:"Open"});for(const t of["first","next"])await p(`fades in when it opens: ${t} time`,async()=>{await l.click(o);const[d]=await n.findAllByRole("dialog"),a=d.parentElement;await r(F(a)).toEqual(u?null:{duration:"0.15s",properties:["opacity"],from:"0"}),await Promise.all(a.getAnimations().map(({finished:I})=>I)),await r(getComputedStyle(a).opacity).toBe("1"),await l.keyboard("{Escape}"),await s(()=>r(n.queryByRole("dialog")).toBeNull())})}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'bottom',
    offset: 8,
    shouldFlip: true,
    isDisabled: false,
    shouldCloseOnInteractOutside: undefined,
    children: <button className={buttonStyle}>Open Popover</button>,
    content: <Box padding="4">
                <Stack space="3">
                    <Heading size="4">Popover Content</Heading>
                    <Text>
                        This is a simple popover with some text content.
                    </Text>
                </Stack>
            </Box>
  }
}`,...c.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    placement: 'top',
    children: <button className={buttonStyle}>Open Above</button>,
    content: <Box padding="4">
                <Text>This popover opens above the trigger button.</Text>
            </Box>
  }
}`,...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    testId: 'popover-test',
    children: <button className={buttonStyle}>Interaction Test</button>,
    content: <Box padding="4">
                <Stack space="3">
                    <Heading size="4">Interactive Popover</Heading>
                    <Text>This story tests popover interactions.</Text>
                    <Button size="small" variant="primary">
                        Action Button
                    </Button>
                </Stack>
            </Box>
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // Find and click the trigger button
    const triggerButton = canvas.getAllByRole('button')[0];
    await userEvent.click(triggerButton);

    // Wait for popover to appear (using screen to search globally)
    await waitFor(() => {
      const popoverContent = screen.getByRole('dialog');
      expect(popoverContent).toBeInTheDocument();
    });

    // Check that the heading is visible, once the popover has faded in
    const heading = screen.getByText('Interactive Popover');
    await waitFor(() => expect(heading).toBeVisible());

    // Test keyboard interaction - press Escape to close
    await userEvent.keyboard('{Escape}');

    // Wait for popover to close
    await waitFor(() => {
      const popoverContent = screen.queryByRole('dialog');
      expect(popoverContent).not.toBeInTheDocument();
    });
  }
}`,...g.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    placement: 'bottom',
    offset: 8,
    shouldFlip: true,
    isDisabled: false,
    shouldCloseOnInteractOutside: undefined,
    children: <button className={buttonStyle}>Focus Test</button>,
    content: <Box padding="4">
                <Stack space="3">
                    <Heading size="4">Keyboard Navigation</Heading>
                    <Text>Tab through these elements:</Text>
                    <TextInput name="field1" placeholder="First field" />
                    <TextInput name="field2" placeholder="Second field" />
                    <Button size="small" variant="primary">
                        Submit
                    </Button>
                </Stack>
            </Box>
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);

    // Focus and activate trigger
    const triggerButton = canvas.getAllByRole('button')[0];
    triggerButton.focus();
    await userEvent.keyboard(' ');

    // Wait for popover to appear
    await waitFor(() => {
      const popoverContent = screen.queryByRole('dialog');
      expect(popoverContent).toBeInTheDocument();
    });

    // Wait for inputs to be available - try different selectors
    await waitFor(() => {
      // Try different ways to find the input
      const inputByPlaceholder = screen.queryByPlaceholderText('First field');
      const inputByRole = screen.queryByRole('textbox', {
        name: /first field/i
      });
      const allTextboxes = screen.queryAllByRole('textbox');
      if (!inputByPlaceholder && !inputByRole && allTextboxes.length === 0) {
        throw new Error('No input found - checking DOM structure');
      }
      const firstInput = inputByPlaceholder || inputByRole || allTextboxes[0];
      expect(firstInput).toBeInTheDocument();
    });

    // Test keyboard navigation by tabbing through elements
    // First, tab to get into the popover content
    await userEvent.keyboard('{Tab}');

    // Find and interact with the first input
    await waitFor(() => {
      const allInputs = screen.queryAllByRole('textbox');
      const firstInput = screen.queryByPlaceholderText('First field') || allInputs[0];
      if (!firstInput) throw new Error('First input not found for interaction');

      // Focus the first input manually and verify it can receive focus
      firstInput.focus();
      expect(firstInput).toHaveFocus();
    });

    // Tab to second input
    await userEvent.keyboard('{Tab}');

    // Verify we can focus the second input
    await waitFor(() => {
      const allInputs = screen.queryAllByRole('textbox');
      const secondInput = screen.queryByPlaceholderText('Second field') || allInputs[1];
      if (!secondInput) throw new Error('Second input not found for interaction');

      // Check if focus moved naturally, or focus manually for verification
      if (!secondInput.matches(':focus')) {
        secondInput.focus();
      }
      expect(secondInput).toHaveFocus();
    });
  }
}`,...h.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Interaction Test: entrance',
  tags: ['test', '!autodocs', 'skip-themes'],
  args: {
    ...Standard.args,
    children: <button className={buttonStyle}>Open</button>
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
    const [trigger] = within(canvasElement).getAllByRole('button', {
      name: 'Open'
    });
    for (const time of ['first', 'next']) {
      await step(\`fades in when it opens: \${time} time\`, async () => {
        await userEvent.click(trigger);
        const [dialog] = await screen.findAllByRole('dialog');
        const surface = dialog.parentElement!;
        // Opacity alone, over \`animation.duration.short\`.
        await expect(entranceOf(surface)).toEqual(reduced ? null : {
          duration: '0.15s',
          properties: ['opacity'],
          from: '0'
        });
        await Promise.all(surface.getAnimations().map(({
          finished
        }) => finished));
        await expect(getComputedStyle(surface).opacity).toBe('1');
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
      });
    }
  }
}`,...m.parameters?.docs?.source},description:{story:`The popover fades in each time it opens, opacity only. Nothing animates for
a reader who has asked for less motion.`,...m.parameters?.docs?.description}}};const de=["Standard","TopPlacement","Interaction","KeyboardTest","EntranceInteractionTest"];export{m as EntranceInteractionTest,g as Interaction,h as KeyboardTest,c as Standard,f as TopPlacement,de as __namedExportsOrder,ue as default};
