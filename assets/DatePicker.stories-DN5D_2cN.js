import{M as h}from"./mockdate-UUVZgiCY.js";import{r as g,e as s,i as L}from"./iframe-CsIbpVR9.js";import{a as B}from"./argTypes-oTIvL511.js";import{d as v,i as S}from"./useCalendarPopover-BReOgPUo.js";import{D as c}from"./DatePicker-Oc7pHMIn.js";import{F as A}from"./FlexInline-CCmkKRLX.js";import"./preload-helper-PPVm8Dsz.js";import"./CheckIcon-DVu7YOrC.js";import"./StarIcon-CVXdOsdf.js";import"./PlusIcon-Bpd22-Ja.js";import"./CurrencyDollarIcon-CNg66Hu5.js";import"./AlertCircleIcon-CmUcRvrg.js";import"./NotePencilIcon-Cg3MMlDl.js";import"./CarMultipleIcon-D3lOOghL.js";import"./PhoneIcon-DFWYiOm5.js";import"./CarIcon-CjXsEjYD.js";import"./MagnifyingGlassIcon-CsmHV69C.js";import"./Calendar-DDF5PfKz.js";import"./usePress-DSv3eQvi.js";import"./mergeProps-C6OcTIqM.js";import"./useEffectEvent-CECGlCpT.js";import"./useGlobalListeners-ljIJA6fQ.js";import"./index-DX2l73Fv.js";import"./index-DFzIV39n.js";import"./useLocalizedStringFormatter-D40cH0YA.js";import"./useLabels-CjWfseMN.js";import"./useControlledState-QXqvBryt.js";/* empty css                                */import"./useButton-CLiaNY8k.js";import"./getScrollParent-omwHXEU9.js";import"./scrollIntoView-Daw4TrSV.js";import"./useDescription-CS7ZgAdX.js";import"./Icon-BEhcLX5f.js";import"./resolveResponsiveProps-CP_q2s1w.js";/* empty css                            */import"./CaretLeftIcon-DGwyzK3m.js";import"./CaretRightIcon-Dv82F_lG.js";import"./ProgressSpinner-CXJIb-nJ.js";import"./ProgressSpinner.css-4v1G0w3L.js";import"./Text-BXY7t-Il.js";import"./VisuallyHidden-BLA_Y-GA.js";/* empty css                                      *//* empty css                                  */import"./PopoverTrigger-Bp_OiPyF.js";import"./Button-CQzc1tnn.js";import"./Button.css-DubgH8LO.js";/* empty css                              */import"./FocusScope-DAX5Z_Iv.js";import"./useFocusWithin-DnIA6QY1.js";import"./number-P4c4HRxZ.js";import"./keyboard-Da_kEmyL.js";import"./useMedia-BTFEXs6w.js";/* empty css                               */import"./XIcon-BU8ZBmL8.js";/* empty css                            */import"./flex-DsTdfUO9.js";const{expect:o,fn:T,userEvent:d,within:E,waitFor:y,screen:p}=__STORYBOOK_MODULE_TEST__,D="Select date",w="2026-01-01",Ce={title:"Components/Date Picker",tags:["updated"],component:c,decorators:[t=>s.createElement(A,null,s.createElement(t,null))],args:{onChange:T(),valueLabel:D,icon:void 0,size:"medium",isLoading:!1,disabled:!1,useNativePicker:!1,name:"demo-date-picker",calendarOptions:{allowPastDate:!0},className:void 0,testId:"test-date-picker"},argTypes:{icon:{defaultValue:null,description:"Input field Icon",...B}},beforeEach:()=>{L()&&h.set(w)}},u={args:{valueLabel:""},render:t=>{const[n,a]=g.useState(t.valueLabel);return s.createElement(c,{...t,valueLabel:n,onChange:e=>{a(v(e)),t.onChange?.(e)}})}},m={args:{size:"large"},render:t=>{const[n,a]=g.useState(t.valueLabel);return s.createElement(c,{...t,valueLabel:n,onChange:e=>{a(v(e)),t.onChange?.(e)}})}},l={args:{useNativePicker:!0,valueLabel:"Today"},render:t=>{const[n,a]=g.useState(t.valueLabel);return s.createElement(c,{...t,onChange:e=>{S(e)?a("Today"):a(v(e)),t.onChange?.(e)},valueLabel:n})}},i={args:{valueLabel:D},render:t=>{const[n,a]=g.useState(t.valueLabel);return s.createElement(c,{...t,valueLabel:n||t.valueLabel,onChange:e=>{a(v(e)||""),t.onChange?.(e)}})},play:async({canvasElement:t,step:n})=>{const a=E(t);await n("Verify initial state",async()=>{const e=a.getAllByRole("button")[0];o(e).toBeInTheDocument(),o(a.getAllByText(D)[0]).toBeInTheDocument()}),await n("Open calendar popover",async()=>{const e=a.getAllByRole("button")[0];await d.click(e),await y(()=>{const r=p.getAllByRole("dialog")[0];o(r).toBeInTheDocument()})}),await n("Verify calendar components",async()=>{const e=p.getAllByRole("grid")[0];o(e).toBeInTheDocument()}),await n("Select a date",async()=>{const e=p.getAllByRole("button").filter(r=>r.textContent&&/^\d{1,2}$/.test(r.textContent.trim())&&!r.hasAttribute("aria-disabled")&&!r.hasAttribute("aria-pressed"));if(e.length>0){const r=e[0];await d.click(r);const b=a.getAllByRole("button")[0];o(b).toBeInTheDocument()}}),await n("Test keyboard interaction",async()=>{const e=a.getAllByRole("button")[0];await d.click(e),await y(()=>{const r=p.getAllByRole("dialog")[0];o(r).toBeInTheDocument()}),await d.keyboard("{Escape}")})}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
