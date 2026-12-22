import{M as h}from"./mockdate-CgVgsQUW.js";import{r as g,e as s,i as L}from"./iframe-DfdXKZAF.js";import{a as B}from"./argTypes-ByY-EPeP.js";import{d as v,i as S}from"./useCalendarPopover-Dcukz0G9.js";import{D as c}from"./DatePicker-D5QNv_30.js";import{F as A}from"./FlexInline-B-9DWdx3.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-CYJP9MI-.js";import"./StarIcon-5LuoirO4.js";import"./PlusIcon-aOp5Qz5L.js";import"./CurrencyDollarIcon-DGpQwuAW.js";import"./AlertCircleIcon-BdnDoVzv.js";import"./NotePencilIcon-8HladLNf.js";import"./CarMultipleIcon-DNmU7hNe.js";import"./PhoneIcon-CZVJmbHp.js";import"./CarIcon-COqDySHZ.js";import"./MagnifyingGlassIcon-BxOJJtdk.js";import"./Calendar-Dey_G5JF.js";import"./usePress-BLLQMp_j.js";import"./mergeProps-DDWKyfmv.js";import"./useEffectEvent-_XTGe5N9.js";import"./useGlobalListeners-BJExaDe2.js";import"./index-BALlG9va.js";import"./index-DiRfSiJO.js";import"./useLocalizedStringFormatter-BJv-gw80.js";import"./useLabels-B3EHW383.js";import"./useControlledState-fZzkrs2A.js";/* empty css                                */import"./useButton-DYJjgCtr.js";import"./getScrollParent-omwHXEU9.js";import"./scrollIntoView-BXZiv8-b.js";import"./useDescription-BZxUVdu5.js";import"./Icon-1_SSfLu2.js";import"./resolveResponsiveProps-DgdjiNNH.js";/* empty css                            */import"./CaretLeftIcon-DKIzOgAn.js";import"./CaretRightIcon-PI4TzfI7.js";import"./ProgressSpinner-zWNcpNj5.js";import"./ProgressSpinner.css-Djq2xolo.js";import"./Text-5yjjoKAW.js";import"./VisuallyHidden-BuOwMA5i.js";/* empty css                                      *//* empty css                                  */import"./PopoverTrigger-BmjV04Tp.js";import"./Button-CRaUnQOg.js";import"./Button.css-B_Ja1lhY.js";/* empty css                              */import"./FocusScope-ClDQ6slb.js";import"./useFocusWithin-CiNXACQf.js";import"./number-P4c4HRxZ.js";import"./keyboard-gS69fZ2i.js";import"./useMedia-B1tykzIo.js";/* empty css                               */import"./XIcon-CZtcGmHB.js";/* empty css                            */import"./flex-mCJTcNCf.js";const{expect:o,fn:T,userEvent:d,within:E,waitFor:y,screen:p}=__STORYBOOK_MODULE_TEST__,D="Select date",w="2026-01-01",Ce={title:"Components/Date Picker",tags:["updated"],component:c,decorators:[t=>s.createElement(A,null,s.createElement(t,null))],args:{onChange:T(),valueLabel:D,icon:void 0,size:"medium",isLoading:!1,disabled:!1,useNativePicker:!1,name:"demo-date-picker",calendarOptions:{allowPastDate:!0},className:void 0,testId:"test-date-picker"},argTypes:{icon:{defaultValue:null,description:"Input field Icon",...B}},beforeEach:()=>{L()&&h.set(w)}},u={args:{valueLabel:""},render:t=>{const[n,a]=g.useState(t.valueLabel);return s.createElement(c,{...t,valueLabel:n,onChange:e=>{a(v(e)),t.onChange?.(e)}})}},m={args:{size:"large"},render:t=>{const[n,a]=g.useState(t.valueLabel);return s.createElement(c,{...t,valueLabel:n,onChange:e=>{a(v(e)),t.onChange?.(e)}})}},l={args:{useNativePicker:!0,valueLabel:"Today"},render:t=>{const[n,a]=g.useState(t.valueLabel);return s.createElement(c,{...t,onChange:e=>{S(e)?a("Today"):a(v(e)),t.onChange?.(e)},valueLabel:n})}},i={args:{valueLabel:D},render:t=>{const[n,a]=g.useState(t.valueLabel);return s.createElement(c,{...t,valueLabel:n||t.valueLabel,onChange:e=>{a(v(e)||""),t.onChange?.(e)}})},play:async({canvasElement:t,step:n})=>{const a=E(t);await n("Verify initial state",async()=>{const e=a.getAllByRole("button")[0];o(e).toBeInTheDocument(),o(a.getAllByText(D)[0]).toBeInTheDocument()}),await n("Open calendar popover",async()=>{const e=a.getAllByRole("button")[0];await d.click(e),await y(()=>{const r=p.getAllByRole("dialog")[0];o(r).toBeInTheDocument()})}),await n("Verify calendar components",async()=>{const e=p.getAllByRole("grid")[0];o(e).toBeInTheDocument()}),await n("Select a date",async()=>{const e=p.getAllByRole("button").filter(r=>r.textContent&&/^\d{1,2}$/.test(r.textContent.trim())&&!r.hasAttribute("aria-disabled")&&!r.hasAttribute("aria-pressed"));if(e.length>0){const r=e[0];await d.click(r);const b=a.getAllByRole("button")[0];o(b).toBeInTheDocument()}}),await n("Test keyboard interaction",async()=>{const e=a.getAllByRole("button")[0];await d.click(e),await y(()=>{const r=p.getAllByRole("dialog")[0];o(r).toBeInTheDocument()}),await d.keyboard("{Escape}")})}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    valueLabel: ''
  },
  render: args => {
    const [selectedDate, setSelectedDate] = useState(args.valueLabel);
    return <DatePicker {...args} valueLabel={selectedDate} onChange={value => {
      setSelectedDate(displayFormattedDate(value));
      args.onChange?.(value);
    }} />;
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'large'
  },
  render: args => {
    const [selectedDate, setSelectedDate] = useState(args.valueLabel);
    return <DatePicker {...args} valueLabel={selectedDate} onChange={value => {
      setSelectedDate(displayFormattedDate(value));
      args.onChange?.(value);
    }} />;
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    useNativePicker: true,
    valueLabel: 'Today'
  },
  render: args => {
    const [selectedDate, setSelectedDate] = useState(args.valueLabel);
    return <DatePicker {...args} onChange={value => {
      if (isToday(value)) {
        setSelectedDate('Today');
      } else {
        setSelectedDate(displayFormattedDate(value));
      }
      args.onChange?.(value);
    }} valueLabel={selectedDate} />;
  }
}`,...l.parameters?.docs?.source},description:{story:"Forces the use of the native date picker on all screen sizes",...l.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    // value: '2024-01-15',
    valueLabel: DEFAULT_VALUE_LABEL
  },
  render: args => {
    const [selectedDate, setSelectedDate] = useState(args.valueLabel);
    return <DatePicker {...args} valueLabel={selectedDate || args.valueLabel} onChange={value => {
      setSelectedDate(displayFormattedDate(value) || '');
      args.onChange?.(value);
    }} />;
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('Verify initial state', async () => {
      const trigger = canvas.getAllByRole('button')[0];
      expect(trigger).toBeInTheDocument();
      expect(canvas.getAllByText(DEFAULT_VALUE_LABEL)[0]).toBeInTheDocument();
    });
    await step('Open calendar popover', async () => {
      const trigger = canvas.getAllByRole('button')[0];
      await userEvent.click(trigger);

      // Wait for calendar popover to appear (rendered outside canvas)
      await waitFor(() => {
        const calendar = screen.getAllByRole('dialog')[0];
        expect(calendar).toBeInTheDocument();
      });
    });
    await step('Verify calendar components', async () => {
      const calendarGrid = screen.getAllByRole('grid')[0];
      expect(calendarGrid).toBeInTheDocument();
    });
    await step('Select a date', async () => {
      const dateButtons = screen.getAllByRole('button').filter(button => button.textContent && /^\\d{1,2}$/.test(button.textContent.trim()) && !button.hasAttribute('aria-disabled') && !button.hasAttribute('aria-pressed') // Not currently selected
      );
      if (dateButtons.length > 0) {
        const selectedDateButton = dateButtons[0];
        await userEvent.click(selectedDateButton);
        const trigger = canvas.getAllByRole('button')[0];
        expect(trigger).toBeInTheDocument();
      }
    });
    await step('Test keyboard interaction', async () => {
      const trigger = canvas.getAllByRole('button')[0];
      await userEvent.click(trigger);
      await waitFor(() => {
        const calendar = screen.getAllByRole('dialog')[0];
        expect(calendar).toBeInTheDocument();
      });

      // Close with escape key
      await userEvent.keyboard('{Escape}');
    });
  }
}`,...i.parameters?.docs?.source},description:{story:"Tests date selection and value display",...i.parameters?.docs?.description}}};const Ie=["Standard","LargeWithLabel","NativePicker","Interaction"];export{i as Interaction,m as LargeWithLabel,l as NativePicker,u as Standard,Ie as __namedExportsOrder,Ce as default};
