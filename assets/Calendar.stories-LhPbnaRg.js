import{C as l,$ as d,a as o}from"./Calendar-SVK0zgrY.js";import{M as c}from"./mockdate-Swn1B6XK.js";import{e as i,i as p}from"./iframe-DuyH2foq.js";import"./usePress-DXHlyzj8.js";import"./mergeProps-7Gf1aYAX.js";import"./useEffectEvent-r-n8_Nas.js";import"./useGlobalListeners-Drd5Cl9t.js";import"./index-C7eh_tjK.js";import"./index-D5q_nOjT.js";import"./useLocalizedStringFormatter-DCJ2nTNq.js";import"./useLabels-Cs7_Z_L7.js";import"./useControlledState-CJ0Yo0dF.js";/* empty css                                */import"./useButton-DT6tj4rB.js";import"./getScrollParent-omwHXEU9.js";import"./scrollIntoView-Ct3kcTMD.js";import"./useDescription-khfYjlbJ.js";import"./Icon-DSyMKCDk.js";import"./resolveResponsiveProps-C7s117NW.js";/* empty css                            */import"./CaretLeftIcon-PmlJya3R.js";import"./CaretRightIcon-DggGO5Q6.js";import"./preload-helper-PPVm8Dsz.js";const m="2025-12-31",z={title:"Components/Calendar",tags:["new"],component:l,beforeEach:()=>{p()&&c.set(m)},parameters:{layout:"padded"},argTypes:{allowPastDate:{control:"boolean",description:"Allow selecting dates in the past"}}},t={args:{allowPastDate:!1},render:e=>i.createElement(l,{...e,onChange:a=>console.log("Selected:",a)})},n={args:{allowPastDate:!0,calendarOptions:{defaultValue:o("2025-12-25")}},render:e=>i.createElement(l,{...e,onChange:a=>console.log("Selected:",a)})},r={args:{calendarOptions:{minValue:o("2025-06-05"),maxValue:o("2025-06-25"),defaultValue:o("2025-06-15")}},render:e=>i.createElement(l,{...e,onChange:a=>console.log("Selected:",a)})},s={args:{allowPastDate:!0,calendarOptions:{isDateUnavailable:e=>d(e,"en-AU")}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    allowPastDate: false
  },
  render: args => <Calendar {...args} onChange={date => console.log('Selected:', date)} />
}`,...t.parameters?.docs?.source},description:{story:"Calendar component built with react-aria. Supports comprehensive date restrictions, localization, and custom validation rules.\nPast dates are disabled by default unless `allowPastDate` is set to true.",...t.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    allowPastDate: true,
    calendarOptions: {
      defaultValue: parseDate('2025-12-25') // Christmas 2025 as initial value
    }
  },
  render: args => <Calendar {...args} onChange={date => console.log('Selected:', date)} />
}`,...n.parameters?.docs?.source},description:{story:"Demonstrates controlled vs uncontrolled behavior using `value` and `defaultValue` props.\n\n**Controlled usage**: Pass `calendarOptions.value` to control the selected date externally.\nThe parent component manages all state changes via the `onChange` callback.\n\n**Uncontrolled usage**: Pass `calendarOptions.defaultValue` to set an initial date.\nThe calendar manages its own state internally after the initial value.\n\n**Fallback**: When neither is provided, defaults to today's date.",...n.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    calendarOptions: {
      minValue: parseDate('2025-06-05'),
      maxValue: parseDate('2025-06-25'),
      defaultValue: parseDate('2025-06-15')
    }
  },
  render: args => <Calendar {...args} onChange={date => console.log('Selected:', date)} />
}`,...r.parameters?.docs?.source},description:{story:`Calendar with min and max date restrictions.
Demonstrates simple date range limiting using string-based min/max values.`,...r.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    allowPastDate: true,
    calendarOptions: {
      isDateUnavailable: (date: DateValue) => isWeekend(date, 'en-AU')
    }
  }
}`,...s.parameters?.docs?.source},description:{story:`Demonstrates disabling weekends using the \`isDateUnavailable\` function with the
\`isWeekend\` utility from @internationalized/date.

**NOTE**: Using the \`isDateUnavailable\` handler overrides past date availability
as well as min/max values.

Or this could be calculated manually:
\`\`\`ts
isDateUnavailable: (date: DateValue) => {
 	// Block weekends (Saturday = 6, Sunday = 0)
	 const dayOfWeek = date.toDate(getLocalTimeZone()).getDay();
	 return dayOfWeek === 0 || dayOfWeek === 6;
}
\`\`\``,...s.parameters?.docs?.description}}};const I=["Standard","InitialValue","MinMax","DisabledWeekends"];export{s as DisabledWeekends,n as InitialValue,r as MinMax,t as Standard,I as __namedExportsOrder,z as default};
