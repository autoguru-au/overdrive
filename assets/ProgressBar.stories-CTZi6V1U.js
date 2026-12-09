import{e,B as x,H as P,r as H,m as f}from"./iframe-CUFOCTfl.js";import{F as c}from"./FlexStack-Czs3BUlC.js";import{T as E}from"./Text-BI7wbXGG.js";import{P as o}from"./ProgressBar-dcjSQPcV.js";import"./preload-helper-PPVm8Dsz.js";import"./flex-CRfLlfDS.js";/* empty css                              *//* empty css                                   */const{expect:l,within:S}=__STORYBOOK_MODULE_TEST__,q={title:"Primitives/Indicators/Progress Bar",component:o},k="Upload progress",u="progressbar",N=new Intl.NumberFormat("en-AU",{style:"percent"}),i=({label:a,lang:s,unknownText:r,value:n=0,...A})=>{const t=H.useId(),R=Number.isNaN(n);return e.createElement(c,{gap:"2"},e.createElement(x,{display:"flex",justifyContent:"spaceBetween",alignItems:"baseline",gap:"4"},e.createElement(E,{id:t,lang:s,size:"3",weight:"medium",color:"primary"},a),R?e.createElement(E,{size:"3",wrap:"nowrap"},r):e.createElement(E,{size:"3",wrap:"nowrap","aria-hidden":!0},N.format(f.clamp(n,0,1)))),e.createElement(o,{"aria-labelledby":t,value:n,...A}))},B=a=>e.createElement(x,{maxWidth:"small"},e.createElement(a,null)),w={args:{}},h={args:{value:.3}},y={render:a=>e.createElement(c,{gap:"2"},e.createElement(o,{value:.5,colour:"green",...a}),e.createElement(o,{value:.4,colour:"blue",...a}),e.createElement(o,{value:.1,colour:"neutral",...a}),e.createElement(o,{value:15,colour:"red",...a}),e.createElement(o,{value:.156,colour:"yellow",...a})),args:{}},d={args:{value:.6,"aria-label":k}},b={decorators:[B],args:{value:.45,label:"Invoices processed"},render:a=>e.createElement(i,{...a})},p={decorators:[B],render:a=>e.createElement(c,{gap:"4"},e.createElement(i,{...a,label:"Not started",value:0}),e.createElement(i,{...a,label:"Under way",value:.25}),e.createElement(i,{...a,label:"Halfway",value:.5}),e.createElement(i,{...a,label:"Complete",value:1})),args:{}},m={decorators:[B],args:{value:Number.NaN,label:"Preparing your export",unknownText:"Calculating…"},render:a=>e.createElement(i,{...a}),play:async({args:a,canvasElement:s})=>{const r=S(s),n=r.getAllByRole(u,{name:a.label})[0];await l(n).not.toHaveAttribute("aria-valuenow"),await l(r.getAllByText(a.unknownText)[0]).toBeVisible()}},C=[{label:"Servicing",used:.62,colour:"green"},{label:"Tyres",used:.89,colour:"yellow"},{label:"Repairs",used:1,colour:"red"}],g={render:a=>e.createElement(x,{maxWidth:"small",padding:"5",borderColor:"default",borderWidth:"1",borderRadius:"md",backgroundColor:"default"},e.createElement(c,{gap:"5"},e.createElement(P,{as:"h3",size:"5"},"Budget used this month"),e.createElement(c,{gap:"4"},C.map(({label:s,used:r,colour:n})=>e.createElement(i,{...a,key:s,label:s,colour:n,value:r}))))),args:{}},v={decorators:[B],args:{germanLabel:"Fahrzeugwartungsrechnungen werden verarbeitet und mit den Lieferantendatensätzen abgeglichen",japaneseLabel:"車両整備の請求書を処理し、仕入先の記録と照合しています。しばらくお待ちください",value:.7},render:({germanLabel:a,japaneseLabel:s,value:r})=>e.createElement(c,{gap:"5"},e.createElement(i,{value:r,label:a,lang:"de"}),e.createElement(i,{value:r,label:s,lang:"ja"}))},L={tags:["test","!autodocs","skip-themes"],args:{uploadLabel:k,invoicesLabel:"Invoices processed",queuedLabel:"Files queued",unknownLabel:"Size unknown"},render:({uploadLabel:a,invoicesLabel:s,queuedLabel:r,unknownLabel:n})=>e.createElement(c,{gap:"4"},e.createElement(o,{value:.3,testId:"decorative-bar"}),e.createElement(o,{value:.426,"aria-label":a}),e.createElement(i,{value:15,label:s}),e.createElement(o,{value:-1,"aria-label":r}),e.createElement(o,{value:Number.NaN,"aria-label":n})),play:async({args:a,canvasElement:s,step:r})=>{const n=S(s),A=n.getAllByRole(u);await r("a bar without a label has no role",async()=>{await l(A).toHaveLength(4);const t=s.querySelector('[data-testid="decorative-bar"]');await l(t).not.toHaveAttribute("role"),await l(t).not.toHaveAttribute("aria-valuenow")}),await r("aria-label names the bar and exposes its value",async()=>{const t=n.getAllByRole(u,{name:a.uploadLabel})[0];await l(t).toHaveAttribute("aria-valuemin","0"),await l(t).toHaveAttribute("aria-valuemax","100"),await l(t).toHaveAttribute("aria-valuenow","43")}),await r("aria-labelledby names the bar from visible text",async()=>{const t=n.getAllByRole(u,{name:a.invoicesLabel})[0];await l(t).toHaveAttribute("aria-valuenow","100")}),await r("values below 0 are clamped",async()=>{const t=n.getAllByRole(u,{name:a.queuedLabel})[0];await l(t).toHaveAttribute("aria-valuenow","0")}),await r("NaN has no value and shows an empty track",async()=>{const t=n.getAllByRole(u,{name:a.unknownLabel})[0];await l(t).not.toHaveAttribute("aria-valuenow"),await l(t.firstElementChild.getBoundingClientRect().width).toBe(0)})}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...w.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    value: 0.3
  }
}`,...h.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <FlexStack gap="2">
            <ProgressBar value={0.5} colour="green" {...args} />
            <ProgressBar value={0.4} colour="blue" {...args} />
            <ProgressBar value={0.1} colour="neutral" {...args} />
            <ProgressBar value={15} colour="red" {...args} />
            <ProgressBar value={0.156} colour="yellow" {...args} />
        </FlexStack>,
  args: {}
}`,...y.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    value: 0.6,
    'aria-label': UPLOAD_LABEL
  }
}`,...d.parameters?.docs?.source},description:{story:'Pass `aria-label` (or `aria-labelledby`) to expose the bar to assistive\ntechnology as `role="progressbar"` with its value as a percent. Without\na label the bar stays decorative, as it always was.',...d.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [inAMeasure],
  args: {
    value: 0.45,
    label: 'Invoices processed'
  },
  render: args => <LabelledBar {...args} />
}`,...b.parameters?.docs?.source},description:{story:"A visible label names the bar through `aria-labelledby`, and the percent\nsits opposite it. Show the number as text whenever the exact value matters:\nthe bar gives the shape, the text gives the figure.",...b.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  decorators: [inAMeasure],
  render: args => <FlexStack gap="4">
            <LabelledBar {...args} label="Not started" value={0} />
            <LabelledBar {...args} label="Under way" value={0.25} />
            <LabelledBar {...args} label="Halfway" value={0.5} />
            <LabelledBar {...args} label="Complete" value={1} />
        </FlexStack>,
  args: {}
}`,...p.parameters?.docs?.source},description:{story:"Empty, part way and complete, each with its label and percent.",...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  decorators: [inAMeasure],
  args: {
    value: Number.NaN,
    label: 'Preparing your export',
    unknownText: 'Calculating…'
  },
  render: args => <LabelledBar {...args} />,
  play: async ({
    args,
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getAllByRole(PROGRESSBAR, {
      name: args.label
    })[0];
    await expect(bar).not.toHaveAttribute('aria-valuenow');
    await expect(canvas.getAllByText(args.unknownText as string)[0]).toBeVisible();
  }
}`,...m.parameters?.docs?.source},description:{story:`A bar whose value is not known yet: pass \`NaN\`. It reports no value to
assistive technology and shows an empty track, which looks the same as a
bar that has not started. So always say what is happening in visible text
beside it.`,...m.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <Box maxWidth="small" padding="5" borderColor="default" borderWidth="1" borderRadius="md" backgroundColor="default">
            <FlexStack gap="5">
                <Heading as="h3" size="5">
                    Budget used this month
                </Heading>
                <FlexStack gap="4">
                    {BUDGETS.map(({
          label,
          used,
          colour
        }) => <LabelledBar {...args} key={label} label={label} colour={colour} value={used} />)}
                </FlexStack>
            </FlexStack>
        </Box>,
  args: {}
}`,...g.parameters?.docs?.source},description:{story:`The densest everyday use: a card of labelled bars. Colour carries a second
reading here (on track, close to the limit, at the limit), and the percent
beside each bar says the same thing as a figure, so nothing depends on
colour alone.`,...g.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [inAMeasure],
  args: {
    germanLabel: 'Fahrzeugwartungsrechnungen werden verarbeitet und mit den Lieferantendatensätzen abgeglichen',
    japaneseLabel: '車両整備の請求書を処理し、仕入先の記録と照合しています。しばらくお待ちください',
    value: 0.7
  },
  render: ({
    germanLabel,
    japaneseLabel,
    value
  }) => <FlexStack gap="5">
            <LabelledBar value={value} label={germanLabel} lang="de" />
            <LabelledBar value={value} label={japaneseLabel} lang="ja" />
        </FlexStack>
}`,...v.parameters?.docs?.source},description:{story:`Long German and Japanese labels wrap above the bar while the percent holds
its place on the first line, and the bar keeps its height. Chromatic also
takes this story at its narrowest viewport.`,...v.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  args: {
    uploadLabel: UPLOAD_LABEL,
    invoicesLabel: 'Invoices processed',
    queuedLabel: 'Files queued',
    unknownLabel: 'Size unknown'
  },
  render: ({
    uploadLabel,
    invoicesLabel,
    queuedLabel,
    unknownLabel
  }) => <FlexStack gap="4">
            <ProgressBar value={0.3} testId="decorative-bar" />
            <ProgressBar value={0.426} aria-label={uploadLabel} />
            <LabelledBar value={15} label={invoicesLabel} />
            <ProgressBar value={-1} aria-label={queuedLabel} />
            <ProgressBar value={Number.NaN} aria-label={unknownLabel} />
        </FlexStack>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const bars = canvas.getAllByRole(PROGRESSBAR);
    await step('a bar without a label has no role', async () => {
      await expect(bars).toHaveLength(4);
      const decorative = canvasElement.querySelector('[data-testid="decorative-bar"]');
      await expect(decorative).not.toHaveAttribute('role');
      await expect(decorative).not.toHaveAttribute('aria-valuenow');
    });
    await step('aria-label names the bar and exposes its value', async () => {
      const bar = canvas.getAllByRole(PROGRESSBAR, {
        name: args.uploadLabel
      })[0];
      await expect(bar).toHaveAttribute('aria-valuemin', '0');
      await expect(bar).toHaveAttribute('aria-valuemax', '100');
      await expect(bar).toHaveAttribute('aria-valuenow', '43');
    });
    await step('aria-labelledby names the bar from visible text', async () => {
      const bar = canvas.getAllByRole(PROGRESSBAR, {
        name: args.invoicesLabel
      })[0];
      await expect(bar).toHaveAttribute('aria-valuenow', '100');
    });
    await step('values below 0 are clamped', async () => {
      const bar = canvas.getAllByRole(PROGRESSBAR, {
        name: args.queuedLabel
      })[0];
      await expect(bar).toHaveAttribute('aria-valuenow', '0');
    });
    await step('NaN has no value and shows an empty track', async () => {
      const bar = canvas.getAllByRole(PROGRESSBAR, {
        name: args.unknownLabel
      })[0];
      await expect(bar).not.toHaveAttribute('aria-valuenow');
      await expect(bar.firstElementChild!.getBoundingClientRect().width).toBe(0);
    });
  }
}`,...L.parameters?.docs?.source}}};const G=["Standard","WithValue","AllColours","WithAccessibleLabel","WithVisibleLabel","AllValues","UnknownValue","InACard","LongCopy","InteractionTest"];export{y as AllColours,p as AllValues,g as InACard,L as InteractionTest,v as LongCopy,w as Standard,m as UnknownValue,d as WithAccessibleLabel,h as WithValue,b as WithVisibleLabel,G as __namedExportsOrder,q as default};
