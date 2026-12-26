import{e as l,S as U,r as Z}from"./iframe-BSHJ0V8d.js";import{u as ae}from"./useResponsiveValue-BLZ0S_TL.js";import{B as z}from"./Button-MYhRsuBU.js";import{I as D}from"./Icon-Cre7N5O2.js";import{E as N}from"./Positioner-BZn0H2Fr.js";import{T as M}from"./Tooltip-DMGJGRUI.js";import{S as G}from"./SearchBar-DPAT39ns.js";import{I as ne}from"./MicrophoneIcon-poOSdGjT.js";import{I as se}from"./PaperPlaneRightIcon-DXfCH5vs.js";import"./preload-helper-PPVm8Dsz.js";import"./useMedia--5EehSJf.js";import"./resolveResponsiveProps-Dm4nKuEK.js";import"./ProgressSpinner-DWna5g_e.js";import"./ProgressSpinner.css-Fybo4h7V.js";import"./Button.css-DWKVdRzW.js";/* empty css                              *//* empty css                            *//* empty css                                  */import"./Portal-D2fuS1TB.js";import"./index-BlTjoR18.js";import"./index-De7AK4wk.js";import"./Tooltip.css-C7EOaivE.js";/* empty css                               */import"./useTooltip-49txIB26.js";import"./Text-BZ9Z7TR4.js";import"./useButton-D3Uoe1nc.js";import"./usePress-BaQYveUF.js";import"./mergeProps-BMWn2STg.js";import"./useEffectEvent-XFENADdX.js";import"./useGlobalListeners-DaxOXpqq.js";import"./useFocusRing-BtEK_OMq.js";import"./useFocusWithin-CEdEWNeL.js";import"./useField-lkrdFRWK.js";import"./useLabel-DhLV0PaO.js";import"./useLabels-D_SWz8UH.js";import"./useFormReset-D-7EfCsC.js";import"./useFormValidationState-DGXm_5EJ.js";import"./useControlledState-BfZqP8km.js";import"./useLocalizedStringFormatter-tfT263dV.js";import"./SearchBar.css-C2A58B41.js";import"./MagnifyingGlassIcon-Dg80Y6WW.js";import"./XIcon-B8NE5hq_.js";const{expect:t,fn:W,waitFor:oe,within:m,userEvent:h}=__STORYBOOK_MODULE_TEST__,Xe={title:"Forms & Input Fields/Search Bar",component:G,args:{placeholder:"Search for tasks",onChange:W(),lang:{label:"Search for tasks",clear:"clear search"},maxLength:25,isDisabled:!1,testId:"demo-search-bar"},tags:["beta"]},y="Test search phrase",H={play:async({args:e,canvasElement:o,step:s})=>{const n=m(o),a=n.getAllByRole("searchbox")[0];await s("Initial state",async()=>{await t(a).toHaveAccessibleName(e.placeholder??e.label)}),a.focus(),await s("Enter text into the search field",async()=>{await h.type(a,y),await t(e.onChange).toBeCalledWith(y),await t(a).toHaveValue(y),await t(a).toHaveFocus()}),await s("Clearing the search field",async()=>{await t(n.getAllByRole("button")[0]).toBeVisible(),await h.keyboard("{Esc}"),await t(a).toHaveValue("")}),a.blur()}},i={clear:"Clear your question",dictate:"Dictate your question",placeholder:"Ask anything",question:"Vehicles due for a service this month",send:"Send your question"},re=W(),_=W(),le=["small","medium"],S=({dictateLabel:e,sendLabel:o,disabled:s=!1,sendDisabled:n=s,size:a})=>{const r=ae(le),c=a??r??"medium";return l.createElement(l.Fragment,null,e&&l.createElement(M,{alignment:N.TOP,label:e},l.createElement(z,{"aria-label":e,disabled:s,minimal:!0,onClick:re,rounded:!0,size:c},l.createElement(D,{icon:ne}))),o&&l.createElement(M,{alignment:N.TOP,label:o},l.createElement(z,{"aria-label":o,disabled:n,onClick:_,rounded:!0,size:c,variant:n?"secondary":"primary"},l.createElement(D,{icon:se}))))},g=({args:e,dictateLabel:o,sendLabel:s,size:n})=>{const[a,r]=Z.useState(e.defaultValue??"");return l.createElement(G,{...e,endSlot:l.createElement(S,{dictateLabel:o,sendDisabled:a==="",sendLabel:s,size:n}),onChange:c=>{r(c),e.onChange?.(c)}})},j=480,J=320,P=["!beta"],b={lang:{label:i.placeholder,clear:i.clear},maxLength:void 0,placeholder:i.placeholder},E={tags:P,args:{...b},render:e=>l.createElement(g,{args:e,dictateLabel:i.dictate,sendLabel:i.send}),play:async({canvasElement:e,step:o})=>{const s=m(e),n=s.getAllByRole("searchbox")[0],a=s.getAllByRole("button",{name:i.send})[0],{bar:r,slot:c}=w(n),p=d(r).width>=j;await o("has nothing to send while it is empty",async()=>{await t(a).toBeDisabled()}),await o(p?"sets oversized type in a roomy bar":"sets smaller type in a narrow bar",async()=>{const u=Number.parseFloat(getComputedStyle(n).fontSize),f=Number.parseFloat(getComputedStyle(c).fontSize);await t(u).toBeGreaterThan(f),await(p?t(u).toBeGreaterThanOrEqual(30):t(u).toBeLessThan(30))})}},v={...E,tags:P,args:{...b,defaultValue:i.question},play:async({canvasElement:e,step:o})=>{const s=m(e),n=s.getAllByRole("searchbox")[0];await o("holds the whole question",async()=>{await t(n).toHaveValue(i.question)}),await o("can send it",async()=>{await t(s.getAllByRole("button",{name:i.send})[0]).toBeEnabled()}),await o("ends text longer than the input in an ellipsis",async()=>{await t(getComputedStyle(n).textOverflow).toBe("ellipsis")})}},x={...v,tags:P,play:async({canvasElement:e,step:o})=>{const s=m(e),n=s.getAllByRole("searchbox")[0];await o("shows the clear button beside both controls",async()=>{n.focus();const a=()=>m(w(n).fieldWrapper).getAllByRole("button")[0],r=s.getAllByRole("button",{name:i.dictate})[0];await oe(()=>t(a()).toBeVisible());const c=a();await t(d(c).x+d(c).width).toBeLessThanOrEqual(d(r).x)})}},B={tags:P,args:{...b},render:e=>l.createElement("div",{style:{maxWidth:J,width:"100%"}},l.createElement(U,{space:"4"},l.createElement(g,{args:e,dictateLabel:i.dictate,sendLabel:i.send,size:"small"}),l.createElement(g,{args:{...e,defaultValue:i.question},dictateLabel:i.dictate,sendLabel:i.send,size:"small"}))),play:async({canvasElement:e,step:o})=>{const s=m(e);await o("sets smaller type on any screen",async()=>{for(const n of s.getAllByRole("searchbox"))await t(d(w(n).bar).width).toBeLessThanOrEqual(J),await t(Number.parseFloat(getComputedStyle(n).fontSize)).toBeLessThan(30)}),await o("reads the short placeholder in full",async()=>{await document.fonts.ready;const n=s.getAllByRole("searchbox").find(a=>a.value==="");await t(n).toBeDefined(),await t(ie(n)).toBe(!0)})}},A={args:{...b},render:e=>l.createElement(g,{args:e,sendLabel:i.send})},O={tags:P,args:{...b,endSlot:null},play:async({canvasElement:e,step:o})=>{const n=m(e).getAllByRole("searchbox")[0],{slot:a}=w(n);await o("a press on the empty slot focuses the input",async()=>{const{x:r,y:c,width:p,height:u}=d(a),f=document.elementFromPoint(r+p/2,c+u/2);await t(f).not.toBe(a),await h.click(f),await t(n).toHaveFocus()}),n.blur()}},T={args:{...b,endSlot:l.createElement(S,{dictateLabel:i.dictate,disabled:!0,sendLabel:i.send}),isDisabled:!0}},q={clear:"Suchanfrage zurücksetzen",dictate:"Frage per Spracheingabe diktieren",placeholder:"Fahrzeuge, Rechnungen, Werkstatttermine und Fahrerinnen und Fahrer durchsuchen",send:"Frage zur Fuhrparkverwaltung absenden"},I={clear:"検索キーワードをクリアする",dictate:"音声入力で質問を入力する",placeholder:"車両、請求書、整備の予約、ドライバーの情報をまとめて検索できます",send:"車両管理についての質問を送信する"},K=async({args:e,canvasElement:o})=>{const n=m(o).getAllByRole("searchbox",{name:e.placeholder})[0],{bar:a,slot:r}=w(n),{borderBlockEndWidth:c,borderBlockStartWidth:p}=getComputedStyle(a);await t(d(a).height).toBe(d(n).height+Number.parseFloat(p)+Number.parseFloat(c)),await t(a.scrollWidth).toBeLessThanOrEqual(a.clientWidth),await t(d(r).x+d(r).width).toBeLessThan(d(a).x+d(a).width),await t(d(n).width).toBeGreaterThan(0);for(const u of m(r).getAllByRole("button"))await t(u).toBeVisible()},X=e=>({...b,lang:{label:e.placeholder,clear:e.clear},placeholder:e.placeholder}),Q=["!beta"],C={args:X(q),render:e=>l.createElement(g,{args:e,dictateLabel:q.dictate,sendLabel:q.send}),play:K,tags:Q},L={args:X(I),render:e=>l.createElement(g,{args:e,dictateLabel:I.dictate,sendLabel:I.send}),play:K,tags:Q},V=["!beta","!autodocs","skip-themes"],d=e=>{const{x:o,y:s,width:n,height:a}=e.getBoundingClientRect();return{x:o,y:s,width:n,height:a}},ie=e=>{const o=getComputedStyle(e),s=document.createElement("canvas").getContext("2d");if(!s)return!1;s.font=`${o.fontWeight} ${o.fontSize} ${o.fontFamily}`;const n=e.clientWidth-Number.parseFloat(o.paddingInlineStart)-Number.parseFloat(o.paddingInlineEnd);return s.measureText(e.placeholder).width<=n},w=e=>{const o=e.parentElement,s=o.parentElement,n=s.lastElementChild;return{bar:s,fieldWrapper:o,slot:n}},Y={args:{...b,endSlot:l.createElement(S,{sendLabel:i.send}),onSubmit:W()},tags:V,play:async({args:e,canvasElement:o,step:s})=>{const n=m(o),a=n.getAllByRole("searchbox")[0],r=n.getAllByRole("button",{name:i.send})[0],{bar:c,slot:p}=w(a);_.mockClear(),e.onChange.mockClear(),await s("The slot sits at the end of the bar",async()=>{await t(p).toContainElement(r),await t(p).not.toContainElement(a),await t(d(p).x).toBeGreaterThanOrEqual(d(a).x+d(a).width)}),await s("Tab moves from the input to the control",async()=>{a.focus(),await h.tab(),await t(r).toHaveFocus(),await t(getComputedStyle(r).outlineStyle).toBe("solid"),await h.tab({shift:!0}),await t(a).toHaveFocus()}),await s("Only the bar shows the input's focus ring",async()=>{await t(c).toHaveAttribute("data-focus-visible"),await t(getComputedStyle(r).outlineStyle).toBe("none")}),await s("A press on the control stays with the control",async()=>{await h.click(r),await t(_).toHaveBeenCalledTimes(1),await t(r).toHaveFocus(),await t(a).not.toHaveFocus()}),await s("The keyboard works the control too",async()=>{await h.keyboard("{Enter}"),await t(_).toHaveBeenCalledTimes(2),await t(r).toHaveFocus()}),await s("A press on the empty part of the slot leaves focus on the control",async()=>{await h.click(p),await t(r).toHaveFocus(),await t(a).not.toHaveFocus()}),await s("A press on the empty part of the slot leaves the input focused",async()=>{a.focus(),await h.click(p),await t(a).toHaveFocus()}),await s("The rest of the bar focuses the input",async()=>{r.focus(),await h.click(c),await t(a).toHaveFocus()}),await s("Typing and Enter still reach the search",async()=>{await h.type(a,y),await t(e.onChange).toBeCalledWith(y),await h.keyboard("{Enter}"),await t(e.onSubmit).toBeCalledWith(y),await t(_).toHaveBeenCalledTimes(2),await h.keyboard("{Esc}"),await t(a).toHaveValue("")}),a.blur()}},k={args:{...b},tags:V,render:e=>l.createElement(g,{args:e,dictateLabel:i.dictate,sendLabel:i.send}),play:async({canvasElement:e,step:o})=>{const s=m(e),n=s.getAllByRole("searchbox")[0],a=()=>s.getAllByRole("button",{name:i.send})[0],{slot:r}=w(n),c=[d(r),d(a())];await o("has nothing to send while it is empty",async()=>{await t(a()).toBeDisabled()}),await o("goes live in the same box once there is a question",async()=>{await h.type(n,y),await t(a()).toBeEnabled(),await t([d(r),d(a())]).toEqual(c)}),await h.keyboard("{Esc}"),n.blur()}},$=[{label:"slot reserved and empty",props:{endSlot:null}},{label:"one control",props:{endSlot:l.createElement(S,{sendLabel:i.send})}},{label:"two controls",props:{endSlot:l.createElement(S,{dictateLabel:i.dictate,sendLabel:i.send})}},{label:"two controls, bar disabled",props:{endSlot:l.createElement(S,{dictateLabel:i.dictate,disabled:!0,sendLabel:i.send}),isDisabled:!0}},{label:"slot empty again",props:{endSlot:!1}}],ee="Next state",ce=({args:e,states:o})=>{const[s,n]=Z.useState(0),{label:a,props:r}=o[s];return l.createElement(U,{space:"4"},l.createElement(G,{...e,...r}),l.createElement(z,{onClick:()=>n(c=>(c+1)%o.length),size:"small",withDoubleClicks:!0},ee),l.createElement("p",null,a))},R={args:{...b},tags:V,render:e=>l.createElement(ce,{args:e,states:$}),play:async({canvasElement:e,step:o})=>{const s=m(e),n=s.getAllByRole("searchbox")[0],a=s.getAllByRole("button",{name:ee})[0],{bar:r,fieldWrapper:c}=w(n),p=()=>{const{slot:F}=w(n);return[r,c,F,n].map(te=>d(te))},u=d(r).width>=j?4:1,f=p();await o("starts with the slot in place and empty",async()=>{await t(w(n).slot).toBeEmptyDOMElement(),u===4&&await t(f[2].width).toBeGreaterThan(0)});for(const{label:F}of $.slice(1))await o(`holds its box: ${F}`,async()=>{await h.click(a),await t(s.getAllByText(F)[0]).toBeVisible(),await t(p().slice(0,u)).toEqual(f.slice(0,u))});await o("holds its box while the input has a value",async()=>{await h.type(n,y),await t(n).toHaveValue(y),await t(p().slice(0,Math.min(u,3))).toEqual(f.slice(0,Math.min(u,3)))}),await h.keyboard("{Esc}"),n.blur()}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getAllByRole('searchbox')[0];
    await step('Initial state', async () => {
      await expect(field).toHaveAccessibleName(args.placeholder ?? args.label);
    });
    field.focus(); // react-aria seems to need this event to register interactions
    await step('Enter text into the search field', async () => {
      await userEvent.type(field, testPhrase);
      await expect(args.onChange).toBeCalledWith(testPhrase);
      await expect(field).toHaveValue(testPhrase);
      await expect(field).toHaveFocus();
    });
    await step('Clearing the search field', async () => {
      await expect(canvas.getAllByRole('button')[0]).toBeVisible();
      await userEvent.keyboard('{Esc}');
      await expect(field).toHaveValue('');
    });
    field.blur();
  }
}`,...H.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  tags: PLAY_TAGS,
  args: {
    ...endSlotArgs
  },
  render: args => <AskBar args={args} dictateLabel={COPY.dictate} sendLabel={COPY.send} />,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getAllByRole('searchbox')[0];
    const send = canvas.getAllByRole('button', {
      name: COPY.send
    })[0];
    const {
      bar,
      slot
    } = partsOf(field);
    const isRoomy = boxOf(bar).width >= ROOMY_BAR_WIDTH;
    await step('has nothing to send while it is empty', async () => {
      await expect(send).toBeDisabled();
    });
    await step(isRoomy ? 'sets oversized type in a roomy bar' : 'sets smaller type in a narrow bar', async () => {
      const fontSize = Number.parseFloat(getComputedStyle(field).fontSize);
      const slotFontSize = Number.parseFloat(getComputedStyle(slot).fontSize);

      // the slot carries the page's body size: the narrow bar's type
      // stays above it, the roomy bar's is the oversized type
      await expect(fontSize).toBeGreaterThan(slotFontSize);
      await (isRoomy ? expect(fontSize).toBeGreaterThanOrEqual(30) : expect(fontSize).toBeLessThan(30));
    });
  }
}`,...E.parameters?.docs?.source},description:{story:`\`endSlot\` puts the caller's controls at the end of the bar, after the input
and its clear button: here a dictation button and a send button. They come
after the input in the tab order, and a press on one stays with it rather
than moving focus to the input. The send button is the caller's, so it is
the caller that keeps it disabled until there is a question to send.

A bar narrower than 480px gives the slot only the room its controls take
and sets its text and its search icon smaller. On a phone the caller passes
small buttons, so there the whole placeholder can still be read.`,...E.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...WithEndSlot,
  tags: PLAY_TAGS,
  args: {
    ...endSlotArgs,
    defaultValue: COPY.question
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getAllByRole('searchbox')[0];
    await step('holds the whole question', async () => {
      await expect(field).toHaveValue(COPY.question);
    });
    await step('can send it', async () => {
      await expect(canvas.getAllByRole('button', {
        name: COPY.send
      })[0]).toBeEnabled();
    });
    await step('ends text longer than the input in an ellipsis', async () => {
      await expect(getComputedStyle(field).textOverflow).toBe('ellipsis');
    });
  }
}`,...v.parameters?.docs?.source},description:{story:`A question beside both controls. The send button is live now that there is
something to send. A value longer than the input ends in an ellipsis, as a
long placeholder does, and the whole question is still in the field.`,...v.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...EndSlotWithValue,
  tags: PLAY_TAGS,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getAllByRole('searchbox')[0];
    await step('shows the clear button beside both controls', async () => {
      field.focus();

      // the clear button is the one button the field itself holds
      const clearOf = () => within(partsOf(field).fieldWrapper).getAllByRole('button')[0];
      const dictate = canvas.getAllByRole('button', {
        name: COPY.dictate
      })[0];
      await waitFor(() => expect(clearOf()).toBeVisible());
      const clear = clearOf();
      await expect(boxOf(clear).x + boxOf(clear).width).toBeLessThanOrEqual(boxOf(dictate).x);
    });
  }
}`,...x.parameters?.docs?.source},description:{story:`The fullest the bar gets: a question being edited, with the clear button,
the dictation button and the send button all showing. While the input has
focus the browser drops the ellipsis, so the question can be read and
edited from end to end.`,...x.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  tags: PLAY_TAGS,
  args: {
    ...endSlotArgs
  },
  render: args => <div style={{
    maxWidth: NARROW_BAR_WIDTH,
    width: '100%'
  }}>
            <Stack space="4">
                <AskBar args={args} dictateLabel={COPY.dictate} sendLabel={COPY.send} size="small" />
                <AskBar args={{
        ...args,
        defaultValue: COPY.question
      }} dictateLabel={COPY.dictate} sendLabel={COPY.send} size="small" />
            </Stack>
        </div>,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('sets smaller type on any screen', async () => {
      for (const field of canvas.getAllByRole('searchbox')) {
        await expect(boxOf(partsOf(field).bar).width).toBeLessThanOrEqual(NARROW_BAR_WIDTH);
        await expect(Number.parseFloat(getComputedStyle(field).fontSize)).toBeLessThan(30);
      }
    });
    await step('reads the short placeholder in full', async () => {
      await document.fonts.ready;
      const empty = canvas.getAllByRole('searchbox').find(field => (field as HTMLInputElement).value === '');
      await expect(empty).toBeDefined();
      await expect(placeholderFits(empty as HTMLInputElement)).toBe(true);
    });
  }
}`,...B.parameters?.docs?.source},description:{story:`A bar answers to its own width, not to the screen's. In a side panel or a
narrow column it is the narrow bar on any screen: the slot is as wide as
its two controls, and the type and the search icon are the smaller ones.
Two controls leave such a bar room for about ten letters of a question, so
a caller short of room can pass one control at a time.`,...B.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...endSlotArgs
  },
  render: args => <AskBar args={args} sendLabel={COPY.send} />
}`,...A.parameters?.docs?.source},description:{story:"In a bar at least 480px wide the slot keeps room for two controls. With\none, the room for the other stays, so the input is exactly as wide as in\n`WithEndSlot`. A narrower bar gives that room back to the input.",...A.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  tags: PLAY_TAGS,
  args: {
    ...endSlotArgs,
    endSlot: null
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getAllByRole('searchbox')[0];
    const {
      slot
    } = partsOf(field);
    await step('a press on the empty slot focuses the input', async () => {
      const {
        x,
        y,
        width,
        height
      } = boxOf(slot);
      const pressed = document.elementFromPoint(x + width / 2, y + height / 2) as HTMLElement;
      await expect(pressed).not.toBe(slot);
      await userEvent.click(pressed);
      await expect(field).toHaveFocus();
    });
    field.blur();
  }
}`,...O.parameters?.docs?.source},description:{story:`Pass \`null\` to hold the slot's room while there is nothing to show yet, for
example until the page knows whether the browser can dictate. In a bar at
least 480px wide the controls can then arrive without the input changing
width. Until then the room is part of the bar: a press there focuses the
input. Leaving the prop out instead gives a bar with no slot at all, as in
\`TaskSearch\`.`,...O.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...endSlotArgs,
    endSlot: <EndControls dictateLabel={COPY.dictate} disabled sendLabel={COPY.send} />,
    isDisabled: true
  }
}`,...T.parameters?.docs?.source},description:{story:`\`isDisabled\` disables the input only. The caller disables the controls it
passes in, which lets a control such as "stop" stay live when it has to.
The disabled bar looks as a disabled bar without a slot does, and the
disabled buttons fade with it, so the whole bar recedes.`,...T.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: longCopyArgs(COPY_DE),
  render: args => <AskBar args={args} dictateLabel={COPY_DE.dictate} sendLabel={COPY_DE.send} />,
  play: holdsItsShape,
  tags: LONG_COPY_TAGS
}`,...C.parameters?.docs?.source},description:{story:`A stress test, not a pattern to copy: German copy far longer than the bar,
all of it passed in through args. The placeholder ends in an ellipsis
inside the input: it does not wrap, grow the bar or push the slot. The long
accessible names of the controls take no room. Keep a real placeholder
short.`,...C.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: longCopyArgs(COPY_JA),
  render: args => <AskBar args={args} dictateLabel={COPY_JA.dictate} sendLabel={COPY_JA.send} />,
  play: holdsItsShape,
  tags: LONG_COPY_TAGS
}`,...L.parameters?.docs?.source},description:{story:`The same stress test in Japanese, where no space offers a place to break.
The placeholder still ends in an ellipsis on one line, with at least five
characters showing beside two controls on a 320 px screen.`,...L.parameters?.docs?.description}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    ...endSlotArgs,
    endSlot: <EndControls sendLabel={COPY.send} />,
    onSubmit: fn()
  },
  tags: TEST_ONLY_TAGS,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getAllByRole('searchbox')[0];
    const send = canvas.getAllByRole('button', {
      name: COPY.send
    })[0];
    const {
      bar,
      slot
    } = partsOf(field);
    onSend.mockClear();
    (args.onChange as ReturnType<typeof fn>).mockClear();
    await step('The slot sits at the end of the bar', async () => {
      await expect(slot).toContainElement(send);
      await expect(slot).not.toContainElement(field);
      await expect(boxOf(slot).x).toBeGreaterThanOrEqual(boxOf(field).x + boxOf(field).width);
    });
    await step('Tab moves from the input to the control', async () => {
      field.focus();
      await userEvent.tab();
      await expect(send).toHaveFocus();
      await expect(getComputedStyle(send).outlineStyle).toBe('solid');
      await userEvent.tab({
        shift: true
      });
      await expect(field).toHaveFocus();
    });
    await step("Only the bar shows the input's focus ring", async () => {
      await expect(bar).toHaveAttribute('data-focus-visible');
      await expect(getComputedStyle(send).outlineStyle).toBe('none');
    });
    await step('A press on the control stays with the control', async () => {
      await userEvent.click(send);
      await expect(onSend).toHaveBeenCalledTimes(1);
      await expect(send).toHaveFocus();
      await expect(field).not.toHaveFocus();
    });
    await step('The keyboard works the control too', async () => {
      await userEvent.keyboard('{Enter}');
      await expect(onSend).toHaveBeenCalledTimes(2);
      await expect(send).toHaveFocus();
    });
    await step('A press on the empty part of the slot leaves focus on the control', async () => {
      // this is also where a second press on a Button lands while its
      // double-click guard has turned off its pointer events
      await userEvent.click(slot);
      await expect(send).toHaveFocus();
      await expect(field).not.toHaveFocus();
    });
    await step('A press on the empty part of the slot leaves the input focused', async () => {
      field.focus();
      await userEvent.click(slot);
      await expect(field).toHaveFocus();
    });
    await step('The rest of the bar focuses the input', async () => {
      send.focus();
      await userEvent.click(bar);
      await expect(field).toHaveFocus();
    });
    await step('Typing and Enter still reach the search', async () => {
      await userEvent.type(field, testPhrase);
      await expect(args.onChange).toBeCalledWith(testPhrase);
      await userEvent.keyboard('{Enter}');
      await expect(args.onSubmit).toBeCalledWith(testPhrase);
      await expect(onSend).toHaveBeenCalledTimes(2);
      await userEvent.keyboard('{Esc}');
      await expect(field).toHaveValue('');
    });
    field.blur();
  }
}`,...Y.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...endSlotArgs
  },
  tags: TEST_ONLY_TAGS,
  render: args => <AskBar args={args} dictateLabel={COPY.dictate} sendLabel={COPY.send} />,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getAllByRole('searchbox')[0];
    const sendOf = () => canvas.getAllByRole('button', {
      name: COPY.send
    })[0];
    const {
      slot
    } = partsOf(field);
    const before = [boxOf(slot), boxOf(sendOf())];
    await step('has nothing to send while it is empty', async () => {
      await expect(sendOf()).toBeDisabled();
    });
    await step('goes live in the same box once there is a question', async () => {
      await userEvent.type(field, testPhrase);
      await expect(sendOf()).toBeEnabled();
      await expect([boxOf(slot), boxOf(sendOf())]).toEqual(before);
    });
    await userEvent.keyboard('{Esc}');
    field.blur();
  }
}`,...k.parameters?.docs?.source},description:{story:`The send button turns from a disabled secondary button into a live primary
one as soon as there is a question, and keeps its box while it does.`,...k.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    ...endSlotArgs
  },
  tags: TEST_ONLY_TAGS,
  render: args => <StateStepper args={args} states={LAYOUT_STATES} />,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const field = canvas.getAllByRole('searchbox')[0];
    const next = canvas.getAllByRole('button', {
      name: NEXT_STATE_LABEL
    })[0];
    const {
      bar,
      fieldWrapper
    } = partsOf(field);
    const boxes = () => {
      const {
        slot
      } = partsOf(field);
      return [bar, fieldWrapper, slot, field].map(part => boxOf(part));
    };

    // a narrow bar holds no room back, so there only the bar keeps its box
    const held = boxOf(bar).width >= ROOMY_BAR_WIDTH ? 4 : 1;
    const initial = boxes();
    await step('starts with the slot in place and empty', async () => {
      await expect(partsOf(field).slot).toBeEmptyDOMElement();
      if (held === 4) await expect(initial[2].width).toBeGreaterThan(0);
    });
    for (const {
      label
    } of LAYOUT_STATES.slice(1)) {
      await step(\`holds its box: \${label}\`, async () => {
        await userEvent.click(next);
        await expect(canvas.getAllByText(label)[0]).toBeVisible();
        await expect(boxes().slice(0, held)).toEqual(initial.slice(0, held));
      });
    }
    await step('holds its box while the input has a value', async () => {
      await userEvent.type(field, testPhrase);
      await expect(field).toHaveValue(testPhrase);
      await expect(boxes().slice(0, Math.min(held, 3))).toEqual(initial.slice(0, Math.min(held, 3)));
    });
    await userEvent.keyboard('{Esc}');
    field.blur();
  }
}`,...R.parameters?.docs?.source},description:{story:`The play function records the box of the bar, of the field, of the input
and of the slot, then fills, empties and disables the slot and asserts
that none of the four has moved or resized. That is the promise of a bar
at least 480px wide; in a narrower one the slot follows its content, so
there the check is that the bar itself holds. It then types into the input
and asserts the bar, the field and the slot still hold; the input itself is
left out of that last check because it has always shared the field with the
clear button, which appears once there is a value.

It runs under \`bun run test:a11y\` (\`--project=storybook\`, real Chromium).
jsdom has neither layout nor stylesheets, so no unit test can reach this.`,...R.parameters?.docs?.description}}};const Qe=["TaskSearch","WithEndSlot","EndSlotWithValue","EndSlotWithValueFocused","EndSlotInNarrowBar","EndSlotWithOneControl","EndSlotReserved","EndSlotDisabled","EndSlotLongCopyGerman","EndSlotLongCopyJapanese","EndSlotInteractionTest","EndSlotSendGoesLiveTest","EndSlotZeroLayoutShift"];export{T as EndSlotDisabled,B as EndSlotInNarrowBar,Y as EndSlotInteractionTest,C as EndSlotLongCopyGerman,L as EndSlotLongCopyJapanese,O as EndSlotReserved,k as EndSlotSendGoesLiveTest,A as EndSlotWithOneControl,v as EndSlotWithValue,x as EndSlotWithValueFocused,R as EndSlotZeroLayoutShift,H as TaskSearch,E as WithEndSlot,Qe as __namedExportsOrder,Xe as default};
