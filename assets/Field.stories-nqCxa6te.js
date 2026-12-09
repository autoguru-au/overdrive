import{e as t,B as z,r as D}from"./iframe-CUFOCTfl.js";import{B as j}from"./Button-Hc_wV5o3.js";import{F as W}from"./FlexStack-Czs3BUlC.js";import{N as G}from"./NumberInput-BWvDNgQY.js";import{S as K}from"./SelectInput-DK9terjT.js";import{T as U}from"./TextAreaInput-CJjSf6LE.js";import{T as h}from"./TextInput-DoShHhT2.js";import{F as m}from"./Field-CIRmZVkH.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./flex-CRfLlfDS.js";import"./withEnhancedInput-D8MdJSZG.js";import"./Text-BI7wbXGG.js";/* empty css                                   */import"./withEnhancedInput.css-D-1x0f2l.js";/* empty css                                         *//* empty css                                   */import"./CaretDownIcon-B1Cvz7ez.js";/* empty css                             */const{expect:a,userEvent:b,waitFor:C,within:H}=__STORYBOOK_MODULE_TEST__,ae="\n`Field` puts a label, and optionally a description, **above** a form control.\nOverdrive's inputs draw their label inside the border; with `notch={false}`\nthey draw none at all, and `Field` supplies it.\n\nIt owns two lines and nothing else:\n\n- **Label** — a native `<label>` tied to the control by `htmlFor`, so a\n  click on it focuses the control and it becomes the control's accessible name.\n- **Description** — persistent helper text, rendered with the id\n  `${htmlFor}-description`. Pass that id to the control's\n  `aria-describedby`. An empty string holds its line open while the copy\n  loads.\n\nValidation stays on the control. Hint and error text go through the input's own\n`hintText`, with `reserveHintSpace` holding the line open, so there is one\nsource of validation layout and nothing moves when an error appears.\n\n`Field` holds no text of its own: every string arrives through props, already\ntranslated.\n",d=e=>`${e}-description`,Q='[data-od-component="field"]',O="Email address",y="name@example.com",q="Booking updates are sent to this address.",M=t.createElement("span",{"aria-hidden":"true"},"*"),u=e=>{const{x:r,y:n,width:i,height:s}=e.getBoundingClientRect();return{x:r,y:n,width:i,height:s}},ke={title:"Forms & Input Fields/Field",component:m,tags:["new","skip-themes"],parameters:{a11y:{test:"error"},docs:{description:{component:ae}}},decorators:[e=>t.createElement(z,{maxWidth:"small"},t.createElement(e,null))],args:{label:O,htmlFor:"field-standard",children:t.createElement(h,{id:"field-standard",name:"email",type:"email",placeholder:y,notch:!1,reserveHintSpace:!0})},argTypes:{children:{control:!1},className:{table:{disable:!0}},testId:{table:{disable:!0}}}},f={},Z={label:O,htmlFor:"field-described",description:q,children:t.createElement(h,{id:"field-described",name:"email",type:"email",placeholder:y,notch:!1,"aria-describedby":d("field-described"),reserveHintSpace:!0})},g={args:Z},w={play:async({args:e,canvasElement:r,step:n})=>{await n("the indicator is a separate word in the name",async()=>{const[i]=H(r).getAllByRole("textbox");await a(i).toHaveAccessibleName(`${String(e.label)} ${String(e.requiredIndicator)}`)})},args:{htmlFor:"field-optional",requiredIndicator:"(optional)",children:t.createElement(h,{id:"field-optional",name:"email",type:"email",placeholder:y,notch:!1,reserveHintSpace:!0})}},v={play:async({args:e,canvasElement:r,step:n})=>{await n("the marker stays out of the name",async()=>{const[i]=H(r).getAllByRole("textbox");await a(i).toHaveAccessibleName(String(e.label)),await a(i).toBeRequired()}),await n("the marker is never left on a line of its own",async()=>{await r.ownerDocument.fonts.ready;const i=r.querySelector("label"),s=i.querySelector(':scope > :last-child [aria-hidden="true"]');await a(s).toHaveTextContent("*");const o=i.getBoundingClientRect().height,l=r.style.inlineSize;r.style.inlineSize=`${s.getBoundingClientRect().right-i.getBoundingClientRect().left-2}px`;try{await a(i.getBoundingClientRect().height).toBeGreaterThan(o),await a(s.getBoundingClientRect().left).toBeGreaterThan(i.getBoundingClientRect().left+1)}finally{r.style.inlineSize=l}})},args:{htmlFor:"field-required",requiredIndicator:M,children:t.createElement(h,{id:"field-required",name:"email",type:"email",placeholder:y,notch:!1,required:!0,reserveHintSpace:!0})}},J=[{value:"",label:"Choose a state or territory"},{value:"qld",label:"Queensland"},{value:"nsw",label:"New South Wales"},{value:"vic",label:"Victoria"}],Y={label:"State or territory",htmlFor:"field-select",description:"Where the vehicle is registered.",children:t.createElement(K,{id:"field-select",name:"state",placeholder:"",notch:!1,"aria-describedby":d("field-select"),reserveHintSpace:!0},J.map(({value:e,label:r})=>t.createElement("option",{key:e,value:e},r)))},E={args:Y},X={label:"Notes for the workshop",htmlFor:"field-textarea",description:"Describe any noises, warning lights or recent repairs.",children:t.createElement(U,{id:"field-textarea",name:"notes",placeholder:"",notch:!1,"aria-describedby":d("field-textarea"),reserveHintSpace:!0})},x={args:X},ee={label:"Odometer reading",htmlFor:"field-number",description:"In kilometres, as shown on the dashboard.",children:t.createElement(G,{id:"field-number",name:"odometer",placeholder:"",notch:!1,"aria-describedby":d("field-number"),reserveHintSpace:!0})},S={args:ee},$="Enter a full email address.",I={play:async({canvasElement:e,step:r})=>{await r("the control is described by both lines",async()=>{const[n]=H(e).getAllByRole("textbox");await a(n).toBeInvalid(),await a(n).toHaveAccessibleDescription(`${q} ${$}`)})},args:{htmlFor:"field-error",requiredIndicator:M,description:q,children:t.createElement(h,{id:"field-error",name:"email",type:"email",placeholder:y,notch:!1,required:!0,value:"driver@","aria-describedby":`${d("field-error")} field-error-message`,"aria-invalid":!0,isTouched:!0,isValid:!1,hintText:t.createElement("span",{id:"field-error-message"},$),reserveHintSpace:!0})}},T={args:{label:"Pick-up time",htmlFor:"field-disabled",description:"You can choose a time once a workshop accepts the booking.",children:t.createElement(h,{id:"field-disabled",name:"pickup",placeholder:"",notch:!1,disabled:!0,"aria-describedby":d("field-disabled"),reserveHintSpace:!0})}},A={parameters:{controls:{disable:!0}},render:()=>t.createElement("form",{noValidate:!0,onSubmit:e=>e.preventDefault()},t.createElement(W,{gap:"2"},t.createElement(m,{label:O,htmlFor:"form-email",description:q},t.createElement(h,{id:"form-email",name:"email",type:"email",placeholder:"",notch:!1,required:!0,"aria-describedby":d("form-email"),reserveHintSpace:!0})),t.createElement(m,{label:"Mobile number",htmlFor:"form-mobile"},t.createElement(h,{id:"form-mobile",name:"mobile",type:"tel",placeholder:"",notch:!1,required:!0,reserveHintSpace:!0})),t.createElement(m,{label:"State or territory",htmlFor:"form-state",description:"Where the vehicle is registered."},t.createElement(K,{id:"form-state",name:"state",placeholder:"",notch:!1,required:!0,"aria-describedby":d("form-state"),reserveHintSpace:!0},J.map(({value:e,label:r})=>t.createElement("option",{key:e,value:e},r)))),t.createElement(m,{label:"Odometer reading",htmlFor:"form-odometer",requiredIndicator:"(optional)",description:"In kilometres, as shown on the dashboard."},t.createElement(G,{id:"form-odometer",name:"odometer",placeholder:"",notch:!1,"aria-describedby":d("form-odometer"),reserveHintSpace:!0})),t.createElement(m,{label:"Notes for the workshop",htmlFor:"form-notes",requiredIndicator:"(optional)",description:"Describe any noises, warning lights or recent repairs."},t.createElement(U,{id:"form-notes",name:"notes",placeholder:"",notch:!1,"aria-describedby":d("form-notes"),reserveHintSpace:!0})),t.createElement(z,{paddingTop:"4"},t.createElement(j,{type:"submit",variant:"secondary"},"Request booking"))))},te=async({canvasElement:e,step:r})=>{await e.ownerDocument.fonts.ready;const n=e.style.inlineSize;e.style.inlineSize="16rem";try{const i=e.querySelector(Q),s=i.querySelector("label");await r("the label wraps onto more than one line",async()=>{const o=Number.parseFloat(getComputedStyle(s).lineHeight),{height:l}=s.getBoundingClientRect();await a(l).toBeGreaterThan(o),await a(l/o).toBeCloseTo(Math.round(l/o))}),await r("nothing overflows the field",async()=>{await a(i.scrollWidth).toBeLessThanOrEqual(i.clientWidth),await a(s.getBoundingClientRect().right).toBeLessThanOrEqual(i.getBoundingClientRect().right)})}finally{e.style.inlineSize=n}},F={decorators:[e=>t.createElement("div",{lang:"de"},t.createElement(e,null))],args:{label:"Kraftfahrzeughaftpflichtversicherungsnummer des Fahrzeughalters",htmlFor:"field-german",requiredIndicator:"(Pflichtfeld)",description:"Die Versicherungsnummer finden Sie in Ihrem Versicherungsschein oder in der elektronischen Versicherungsbestätigung.",children:t.createElement(h,{id:"field-german",name:"insurance",placeholder:"",notch:!1,"aria-describedby":d("field-german"),reserveHintSpace:!0})},parameters:{chromatic:{viewports:[320]}},play:te},R={decorators:[e=>t.createElement("div",{lang:"ja"},t.createElement(e,null))],args:{label:"車検証に記載されている車台番号を入力してください",htmlFor:"field-japanese",requiredIndicator:"必須",description:"車検証の「車台番号」欄に記載されている英数字を、ハイフンも含めてそのまま入力してください。",children:t.createElement(h,{id:"field-japanese",name:"chassis",placeholder:"",notch:!1,"aria-describedby":d("field-japanese"),reserveHintSpace:!0})},parameters:{chromatic:{viewports:[320]}},play:te},P=[{field:Z,role:"textbox"},{field:Y,role:"combobox"},{field:X,role:"textbox"},{field:ee,role:"spinbutton"}],B={tags:["test","!autodocs"],parameters:{chromatic:{disableSnapshot:!0},controls:{disable:!0}},render:()=>t.createElement(W,{gap:"2"},P.map(({field:e})=>t.createElement(m,{key:e.htmlFor,...e}))),play:async({canvasElement:e,step:r})=>{const n=H(e);for(const{field:i,role:s}of P){const{label:o,description:l,htmlFor:p}=i,[c]=n.getAllByRole(s,{name:o});await r(`"${o}" names its control`,async()=>{await a(c).toHaveAccessibleName(o),await a(c.id).toBe(p)}),await r(`"${o}" focuses its control when clicked`,async()=>{await a(c).not.toHaveFocus(),await b.click(n.getAllByText(o)[0]),await a(c).toHaveFocus()}),await r(`"${o}" has its description read out`,async()=>{await a(c).toHaveAccessibleDescription(l)})}}},re=({id:e,placeholder:r,describedBy:n,errorText:i})=>{const[s,o]=D.useState(""),[l,p]=D.useState(!0),[c,_]=D.useState(!1),N=c&&!l,V=`${e}-error`;return t.createElement(h,{id:e,name:"email",type:"email",placeholder:r,notch:!1,required:!0,"aria-describedby":N?`${n} ${V}`:n,"aria-invalid":N,isTouched:c,isValid:l,hintText:N?t.createElement("span",{id:V},i):void 0,reserveHintSpace:!0,onBlur:L=>{_(!0),p(L.currentTarget.validity.valid)},value:s,onChange:L=>{o(L.currentTarget.value),L.currentTarget.validity.valid&&p(!0)}})},ie=({errorText:e,placeholder:r,toggleCopyLabel:n,label:i,description:s,requiredIndicator:o,...l})=>{const[p,c]=D.useState(!0);return t.createElement(W,{gap:"5"},t.createElement(m,{...l,label:p?i:"",description:p?s:"",requiredIndicator:p?o:void 0},t.createElement(re,{id:l.htmlFor,placeholder:r,describedBy:d(l.htmlFor),errorText:e})),t.createElement("div",null,t.createElement(j,{withDoubleClicks:!0,onClick:()=>c(_=>!_)},n)))},k={tags:["test","!autodocs"],parameters:{chromatic:{viewports:[1024]}},args:{label:O,htmlFor:"field-zero-shift",requiredIndicator:M,description:q,placeholder:y,errorText:"Enter a full email address.",toggleCopyLabel:"Toggle copy"},argTypes:{children:{table:{disable:!0}}},render:e=>t.createElement(ie,{...e}),play:async({args:e,canvasElement:r,step:n})=>{await r.ownerDocument.fonts.ready;const i=H(r),s=r.querySelector(Q),[o]=i.getAllByRole("textbox"),[l]=i.getAllByRole("button",{name:e.toggleCopyLabel}),p=String(e.label),c=u(s);await n("emptying the copy keeps both lines reserved",async()=>{await b.click(l),await C(()=>a(i.queryAllByText(p)).toHaveLength(0)),await a(o).toHaveAccessibleDescription(""),await a(u(s)).toEqual(c)}),await n("copy that arrives late moves nothing",async()=>{await b.click(l),await C(()=>a(i.getAllByText(p)[0]).toBeVisible()),await a(u(s)).toEqual(c)}),await n("focusing the control moves nothing",async()=>{await b.click(i.getAllByText(p)[0]),await a(o).toHaveFocus(),await a(u(s)).toEqual(c)}),await n("typing moves nothing",async()=>{await b.type(o,"driver@"),await a(o).toHaveValue("driver@"),await a(u(s)).toEqual(c)}),await n("the error appears in the reserved line",async()=>{await b.tab(),await C(()=>a(i.getAllByText(e.errorText)[0]).toBeVisible()),await a(o).toHaveAttribute("aria-invalid","true"),await a(o).toHaveAccessibleDescription(a.stringContaining(e.errorText)),await a(u(s)).toEqual(c)}),await n("correcting the value clears the error in place",async()=>{await b.type(o,"fleet.example"),await C(()=>a(i.queryAllByText(e.errorText)).toHaveLength(0)),await a(o).toHaveAttribute("aria-invalid","false"),await a(u(s)).toEqual(c)})}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:"{}",...f.parameters?.docs?.source},description:{story:"A label above a `TextInput`. The input takes `notch={false}`, which removes\nits inset label, and an `id` matching the field's `htmlFor`.",...f.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: describedEmailField
}`,...g.parameters?.docs?.source},description:{story:`The description sits between the label and the control, above the input so an
autocomplete list never covers it. The control points at it with
\`aria-describedby\`, so a screen reader reads it after the label and the
control's role.`,...g.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    await step('the indicator is a separate word in the name', async () => {
      const [input] = within(canvasElement).getAllByRole('textbox');
      await expect(input).toHaveAccessibleName(\`\${String(args.label)} \${String(args.requiredIndicator)}\`);
    });
  },
  args: {
    htmlFor: 'field-optional',
    requiredIndicator: '(optional)',
    children: <TextInput id="field-optional" name="email" type="email" placeholder={EMAIL_PLACEHOLDER} notch={false} reserveHintSpace />
  }
}`,...w.parameters?.docs?.source},description:{story:`\`requiredIndicator\` is the caller's translated "required" or "optional"
text. It is part of the label, so it is read with the control's name — the
only way to say "optional", which has no attribute of its own.`,...w.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    await step('the marker stays out of the name', async () => {
      const [input] = within(canvasElement).getAllByRole('textbox');
      await expect(input).toHaveAccessibleName(String(args.label));
      await expect(input).toBeRequired();
    });
    await step('the marker is never left on a line of its own', async () => {
      await canvasElement.ownerDocument.fonts.ready;
      const label = canvasElement.querySelector('label')!;
      // the visible marker inside the indicator, the label's last child
      const marker = label.querySelector(':scope > :last-child [aria-hidden="true"]')!;
      await expect(marker).toHaveTextContent('*');
      const oneLine = label.getBoundingClientRect().height;
      const restore = canvasElement.style.inlineSize;
      // a field just too narrow for the marker to fit beside the label
      canvasElement.style.inlineSize = \`\${marker.getBoundingClientRect().right - label.getBoundingClientRect().left - 2}px\`;
      try {
        await expect(label.getBoundingClientRect().height).toBeGreaterThan(oneLine);
        // it wraps with the last word, so it does not start the line
        await expect(marker.getBoundingClientRect().left).toBeGreaterThan(label.getBoundingClientRect().left + 1);
      } finally {
        canvasElement.style.inlineSize = restore;
      }
    });
  },
  args: {
    htmlFor: 'field-required',
    requiredIndicator: DECORATIVE_REQUIRED_MARKER,
    children: <TextInput id="field-required" name="email" type="email" placeholder={EMAIL_PLACEHOLDER} notch={false} required reserveHintSpace />
  }
}`,...v.parameters?.docs?.source},description:{story:"A purely visual marker goes in `aria-hidden`, with `required` on the\ncontrol carrying the state, so it is announced once rather than twice.",...v.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: selectField
}`,...E.parameters?.docs?.source},description:{story:"The same frame over a `SelectInput`. The description sits above it, so an open list never covers it.",...E.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: textAreaField
}`,...x.parameters?.docs?.source},description:{story:"The same frame over a `TextAreaInput`: a description of two lines at 320px.",...x.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: numberField
}`,...S.parameters?.docs?.source},description:{story:"The same frame over a `NumberInput`, with the unit in the description.",...S.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    step
  }) => {
    await step('the control is described by both lines', async () => {
      const [input] = within(canvasElement).getAllByRole('textbox');
      await expect(input).toBeInvalid();
      await expect(input).toHaveAccessibleDescription(\`\${EMAIL_DESCRIPTION} \${EMAIL_ERROR}\`);
    });
  },
  args: {
    htmlFor: 'field-error',
    requiredIndicator: DECORATIVE_REQUIRED_MARKER,
    description: EMAIL_DESCRIPTION,
    children: <TextInput id="field-error" name="email" type="email" placeholder={EMAIL_PLACEHOLDER} notch={false} required value="driver@" aria-describedby={\`\${descriptionId('field-error')} field-error-message\`} aria-invalid isTouched isValid={false} hintText={<span id="field-error-message">{EMAIL_ERROR}</span>} reserveHintSpace />
  }
}`,...I.parameters?.docs?.source},description:{story:"An error belongs to the control, not to `Field`. It shows in the hint line\nunder the input, which `reserveHintSpace` already holds open, so nothing\nmoves when it appears. The description stays where it is, above the\ncontrol, and the control points at both with `aria-describedby`.",...I.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Pick-up time',
    htmlFor: 'field-disabled',
    description: 'You can choose a time once a workshop accepts the booking.',
    children: <TextInput id="field-disabled" name="pickup" placeholder="" notch={false} disabled aria-describedby={descriptionId('field-disabled')} reserveHintSpace />
  }
}`,...T.parameters?.docs?.source},description:{story:`A disabled control dims its label, which stays readable. The description
keeps its colour, so why the control cannot be used yet can still be read.`,...T.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    // the fields are fixed, so the controls would change nothing
    controls: {
      disable: true
    }
  },
  render: () => <form noValidate onSubmit={event => event.preventDefault()}>
            <FlexStack gap="2">
                <Field label={EMAIL_LABEL} htmlFor="form-email" description={EMAIL_DESCRIPTION}>
                    <TextInput id="form-email" name="email" type="email" placeholder="" notch={false} required aria-describedby={descriptionId('form-email')} reserveHintSpace />
                </Field>
                <Field label="Mobile number" htmlFor="form-mobile">
                    <TextInput id="form-mobile" name="mobile" type="tel" placeholder="" notch={false} required reserveHintSpace />
                </Field>
                <Field label="State or territory" htmlFor="form-state" description="Where the vehicle is registered.">
                    <SelectInput id="form-state" name="state" placeholder="" notch={false} required aria-describedby={descriptionId('form-state')} reserveHintSpace>
                        {STATE_OPTIONS.map(({
            value,
            label
          }) => <option key={value} value={value}>
                                {label}
                            </option>)}
                    </SelectInput>
                </Field>
                <Field label="Odometer reading" htmlFor="form-odometer" requiredIndicator="(optional)" description="In kilometres, as shown on the dashboard.">
                    <NumberInput id="form-odometer" name="odometer" placeholder="" notch={false} aria-describedby={descriptionId('form-odometer')} reserveHintSpace />
                </Field>
                <Field label="Notes for the workshop" htmlFor="form-notes" requiredIndicator="(optional)" description="Describe any noises, warning lights or recent repairs.">
                    <TextAreaInput id="form-notes" name="notes" placeholder="" notch={false} aria-describedby={descriptionId('form-notes')} reserveHintSpace />
                </Field>
                {/* the form's action stands apart from the last field */}
                <Box paddingTop="4">
                    <Button type="submit" variant="secondary">
                        Request booking
                    </Button>
                </Box>
            </FlexStack>
        </form>
}`,...A.parameters?.docs?.source},description:{story:`Fields stacked as a form: required and optional fields, with and without a
description, over each kind of input. Every input holds its hint line open
with \`reserveHintSpace\`, and that line is most of the room between one
field and the next, so the stack itself needs only a small gap. A label
then sits visibly closer to its own control than to the field above it.

Only the optional fields are marked. A form marks the required fields or
the optional ones, whichever are fewer, and not both. \`required\` on each
control tells assistive technology the rest.`,...A.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div lang="de">
                <Story />
            </div>],
  args: {
    label: 'Kraftfahrzeughaftpflichtversicherungsnummer des Fahrzeughalters',
    htmlFor: 'field-german',
    requiredIndicator: '(Pflichtfeld)',
    description: 'Die Versicherungsnummer finden Sie in Ihrem Versicherungsschein oder in der elektronischen Versicherungsbestätigung.',
    children: <TextInput id="field-german" name="insurance" placeholder="" notch={false} aria-describedby={descriptionId('field-german')} reserveHintSpace />
  },
  // the narrow viewport is the one where the copy wraps
  parameters: {
    chromatic: {
      viewports: [320]
    }
  },
  play: longCopyWraps
}`,...F.parameters?.docs?.source},description:{story:`German compounds are long and unbreakable. The label and description wrap,
and break inside a word only when the word alone is wider than the field.
Where the browser can hyphenate the language of the page, set here with
\`lang\`, that break falls between syllables and shows a hyphen.`,...F.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div lang="ja">
                <Story />
            </div>],
  args: {
    label: '車検証に記載されている車台番号を入力してください',
    htmlFor: 'field-japanese',
    // no brackets: a full-width bracket brings a space of its own, which
    // would double the one Field puts before the indicator
    requiredIndicator: '必須',
    description: '車検証の「車台番号」欄に記載されている英数字を、ハイフンも含めてそのまま入力してください。',
    children: <TextInput id="field-japanese" name="chassis" placeholder="" notch={false} aria-describedby={descriptionId('field-japanese')} reserveHintSpace />
  },
  // the narrow viewport is the one where the copy wraps
  parameters: {
    chromatic: {
      viewports: [320]
    }
  },
  play: longCopyWraps
}`,...R.parameters?.docs?.source},description:{story:"Japanese has no spaces between words, so lines break between characters.",...R.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs'],
  parameters: {
    chromatic: {
      disableSnapshot: true
    },
    // the fields are fixed, so the controls would change nothing
    controls: {
      disable: true
    }
  },
  render: () => <FlexStack gap="2">
            {LABELLED_CONTROLS.map(({
      field
    }) => <Field key={field.htmlFor} {...field} />)}
        </FlexStack>,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    for (const {
      field,
      role
    } of LABELLED_CONTROLS) {
      const {
        label,
        description,
        htmlFor
      } = field;
      const [control] = canvas.getAllByRole(role, {
        name: label
      });
      await step(\`"\${label}" names its control\`, async () => {
        await expect(control).toHaveAccessibleName(label);
        await expect(control.id).toBe(htmlFor);
      });
      await step(\`"\${label}" focuses its control when clicked\`, async () => {
        await expect(control).not.toHaveFocus();
        await userEvent.click(canvas.getAllByText(label)[0]);
        await expect(control).toHaveFocus();
      });
      await step(\`"\${label}" has its description read out\`, async () => {
        await expect(control).toHaveAccessibleDescription(description);
      });
    }
  }
}`,...B.parameters?.docs?.source},description:{story:"One field for each of `TextInput`, `SelectInput`, `TextAreaInput` and\n`NumberInput` at `notch={false}`, built from the args of the stories above.",...B.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs'],
  // a geometry test: one viewport, where every line of copy fits its line
  parameters: {
    chromatic: {
      viewports: [1024]
    }
  },
  args: {
    label: EMAIL_LABEL,
    htmlFor: 'field-zero-shift',
    requiredIndicator: DECORATIVE_REQUIRED_MARKER,
    description: EMAIL_DESCRIPTION,
    placeholder: EMAIL_PLACEHOLDER,
    errorText: 'Enter a full email address.',
    toggleCopyLabel: 'Toggle copy'
  },
  argTypes: {
    children: {
      table: {
        disable: true
      }
    }
  },
  render: args => <ZeroLayoutShiftField {...args} />,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    await canvasElement.ownerDocument.fonts.ready;
    const canvas = within(canvasElement);
    const field = canvasElement.querySelector(FIELD_SELECTOR)!;
    const [input] = canvas.getAllByRole('textbox');
    const [toggleCopy] = canvas.getAllByRole('button', {
      name: args.toggleCopyLabel
    });
    const label = String(args.label);
    const initial = boxOf(field);
    await step('emptying the copy keeps both lines reserved', async () => {
      await userEvent.click(toggleCopy);
      await waitFor(() => expect(canvas.queryAllByText(label)).toHaveLength(0));
      await expect(input).toHaveAccessibleDescription('');
      await expect(boxOf(field)).toEqual(initial);
    });
    await step('copy that arrives late moves nothing', async () => {
      await userEvent.click(toggleCopy);
      await waitFor(() => expect(canvas.getAllByText(label)[0]).toBeVisible());
      await expect(boxOf(field)).toEqual(initial);
    });
    await step('focusing the control moves nothing', async () => {
      await userEvent.click(canvas.getAllByText(label)[0]);
      await expect(input).toHaveFocus();
      await expect(boxOf(field)).toEqual(initial);
    });
    await step('typing moves nothing', async () => {
      await userEvent.type(input, 'driver@');
      await expect(input).toHaveValue('driver@');
      await expect(boxOf(field)).toEqual(initial);
    });
    await step('the error appears in the reserved line', async () => {
      await userEvent.tab();
      await waitFor(() => expect(canvas.getAllByText(args.errorText)[0]).toBeVisible());
      await expect(input).toHaveAttribute('aria-invalid', 'true');
      await expect(input).toHaveAccessibleDescription(expect.stringContaining(args.errorText));
      await expect(boxOf(field)).toEqual(initial);
    });
    await step('correcting the value clears the error in place', async () => {
      await userEvent.type(input, 'fleet.example');
      await waitFor(() => expect(canvas.queryAllByText(args.errorText)).toHaveLength(0));
      await expect(input).toHaveAttribute('aria-invalid', 'false');
      await expect(boxOf(field)).toEqual(initial);
    });
  }
}`,...k.parameters?.docs?.source},description:{story:`The field occupies the same box in every state. \`Field\` reserves the label
and description lines, so they hold their height while their copy is empty;
the error appears in the one line the input already holds open with
\`reserveHintSpace\`. The play function records the field's box, empties and
restores the copy, drives the control through focus, typing, an error and its
correction, and asserts the box never changes.

One line is reserved for each. Copy that wraps onto a second line takes the
room it needs.`,...k.parameters?.docs?.description}}};const qe=["Standard","WithDescription","WithOptionalIndicator","WithDecorativeRequiredMarker","WithSelectInput","WithTextAreaInput","WithNumberInput","WithError","WithDisabledControl","InAForm","LongCopyGerman","LongCopyJapanese","InteractionTest","ZeroLayoutShift"];export{A as InAForm,B as InteractionTest,F as LongCopyGerman,R as LongCopyJapanese,f as Standard,v as WithDecorativeRequiredMarker,g as WithDescription,T as WithDisabledControl,I as WithError,S as WithNumberInput,w as WithOptionalIndicator,E as WithSelectInput,x as WithTextAreaInput,k as ZeroLayoutShift,qe as __namedExportsOrder,ke as default};
