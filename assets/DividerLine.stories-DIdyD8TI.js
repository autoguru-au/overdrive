import{v as Q,e,B as p,H as y,r as U}from"./iframe-CUFOCTfl.js";import{B as W}from"./Button-Hc_wV5o3.js";import{F as G}from"./Field-CIRmZVkH.js";import{F as X}from"./FlexInline-BIbhdCPS.js";import{F as w}from"./FlexStack-Czs3BUlC.js";import{T as F}from"./Text-BI7wbXGG.js";import{T as M}from"./TextInput-DoShHhT2.js";import{D as m}from"./DividerLine-Bpk0Jg3u.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./flex-CRfLlfDS.js";/* empty css                             *//* empty css                            */import"./withEnhancedInput-D8MdJSZG.js";/* empty css                                   */import"./withEnhancedInput.css-D-1x0f2l.js";/* empty css                                         *//* empty css                                   */const{expect:a,userEvent:P,waitFor:ee,within:D}=__STORYBOOK_MODULE_TEST__,_=[1,2,3],$=["primary","secondary","danger","information","warning","success","neutral","shine"],I=t=>e.createElement("div",{style:{display:"grid",gridAutoFlow:"row dense",gridGap:"10px"}},e.createElement("div",{style:{display:"grid",gap:"10px",gridTemplateColumns:"repeat(auto-fit, minmax(10px, max-content))"}},t())),He={title:"Primitives/Divider Line",component:m,argTypes:{space:{options:Q.spaceWithNone,defaultValue:1,control:{type:"select"}},colour:{options:[...$,"gray300"],defaultValue:1,control:{type:"select"}},size:{options:_,defaultValue:1,control:{type:"select"}},label:{control:"text"},className:{table:{disable:!0}},testId:{table:{disable:!0}}},parameters:{a11y:{test:"error"}}},b={args:{space:"5",size:3,colour:"primary"},decorators:[I],render:t=>e.createElement(p,null,e.createElement(y,{as:"h2",size:"7"},"Title 1"),e.createElement(m,{...t}),e.createElement(y,{as:"h2",size:"7"},"Title 1"))},A={args:{...b.args,isVertical:!0},decorators:[I],render:t=>e.createElement(X,{justify:"stretch"},e.createElement(y,{as:"h2",size:"7"},"Title 1"),e.createElement(m,{...t}),e.createElement(y,{as:"h2",size:"7"},"Title 1"))},H={args:{...b.args},decorators:[I],render:t=>e.createElement(p,null,$.map(n=>e.createElement(e.Fragment,{key:n},e.createElement(y,{as:"h2",size:"7"},"Title"),e.createElement(m,{...t,colour:n}))))},O=t=>t.parentElement,z=t=>{const{x:n,y:r,width:d,height:o}=t.getBoundingClientRect();return{x:n,y:r,width:d,height:o}},te=()=>e.createElement(p,{backgroundColor:"soft",size:"12"}),u=t=>e.createElement(p,{maxWidth:"small"},t()),ae=t=>e.createElement("div",{lang:"de"},t()),ne=t=>e.createElement("div",{lang:"ja"},t()),c={args:{space:"5",size:1,label:"or"},decorators:[u]},v={args:{...c.args,label:"or use a password"},render:t=>e.createElement(p,{maxWidth:"small",padding:"5",borderColor:"default",borderWidth:"1",borderRadius:"md",backgroundColor:"default"},e.createElement(w,{gap:"5"},e.createElement(y,{as:"h3",size:"5"},"Sign in"),e.createElement(W,{isFullWidth:!0},"Continue with Google")),e.createElement(m,{...t}),e.createElement(w,{gap:"4"},e.createElement(G,{label:"Email address",htmlFor:"sign-in-email"},e.createElement(M,{id:"sign-in-email",name:"email",type:"email",placeholder:"",notch:!1})),e.createElement(G,{label:"Password",htmlFor:"sign-in-password"},e.createElement(M,{id:"sign-in-password",name:"password",type:"password",placeholder:"",notch:!1})),e.createElement(W,{isFullWidth:!0},"Sign in")))},re=[{day:"Today",entries:[["Invoice INV-2041 approved","9:42 am"],["Booking confirmed with Northside Tyres","8:15 am"]]},{day:"Yesterday",entries:[["Quote requested for a logbook service","4:30 pm"],["Vehicle added to the fleet","11:05 am"],["Driver assigned to the vehicle","10:48 am"]]}],x={args:{...c.args,space:"none"},decorators:[u],render:t=>e.createElement(w,{gap:"8"},re.map(({day:n,entries:r})=>e.createElement(w,{key:n,gap:"3",role:"group","aria-labelledby":`activity-${n}`},e.createElement(m,{...t,label:e.createElement("span",{id:`activity-${n}`},n)}),e.createElement(w,{gap:"3"},r.map(([d,o])=>e.createElement(p,{key:d,display:"flex",justifyContent:"spaceBetween",alignItems:"baseline",gap:"4"},e.createElement(F,{size:"3",color:"primary"},d),e.createElement(F,{size:"3",wrap:"nowrap"},o)))))))},N=({heading:t,detail:n})=>e.createElement(p,{flexGrow:"1",width:"full",paddingY:"2"},e.createElement(w,{gap:"1"},e.createElement(F,{weight:"semiBold",color:"primary"},t),e.createElement(F,{size:"3"},n))),f={args:{...c.args,isVertical:!0,space:"3",label:"or"},decorators:[u],render:t=>e.createElement(p,{display:"flex"},e.createElement(N,{heading:"Pick-up",detail:"From the workshop"}),e.createElement(m,{...t}),e.createElement(N,{heading:"Delivery",detail:"To your door"}))},E={args:{...c.args,colour:"primary"},decorators:[u]},T={args:{...c.args},decorators:[u],render:t=>e.createElement(p,null,_.map(n=>e.createElement(m,{...t,key:n,size:n})))},R=async({args:t,canvasElement:n,step:r})=>{const o=D(n).getAllByText(t.label)[0],s=O(o),l=s.children[0],i=s.children[2];await r("The label wraps onto more than one line",async()=>{const h=Number.parseFloat(getComputedStyle(o).lineHeight);await a(o.getBoundingClientRect().height).toBeGreaterThan(h*1.5)}),await r("Nothing overflows the label or the divider",async()=>{await a(o.scrollWidth).toBeLessThanOrEqual(o.clientWidth),await a(s.scrollWidth).toBeLessThanOrEqual(s.clientWidth)}),await r("Both rules keep an equal, visible length",async()=>{const h=Number.parseFloat(getComputedStyle(l).minInlineSize),{width:g}=l.getBoundingClientRect();await a(h).toBeGreaterThan(0),await a(g).toBeGreaterThanOrEqual(h),await a(i.getBoundingClientRect().width).toBeCloseTo(g,0)})},k={args:{...c.args,label:"or sign in with the email address and password on your account"},decorators:[u],play:R},B={args:{...c.args,label:"oder melden Sie sich mit Ihrer Kraftfahrzeughaftpflichtversicherungsnummer und Ihrem Passwort an"},decorators:[ae,u],play:R},L={args:{...c.args,label:"または、ご登録済みのメールアドレスとパスワードを使用してサインインしてください。パスワードをお忘れの場合は、管理者に連絡して再設定の手続きを行ってください"},decorators:[ne,u],play:R},S={tags:["test","!autodocs","skip-themes"],args:{...c.args,testId:"divider"},render:t=>e.createElement(p,null,e.createElement(m,{...t}),e.createElement(m,{...t,label:""}),e.createElement(m,{...t,label:(function*(){yield t.label})()}),e.createElement(m,{...t,label:e.createElement("span",null,t.label)})),play:async({args:t,canvasElement:n,step:r})=>{const d=D(n),o=d.getAllByText(t.label)[0],s=O(o),l=s.nextElementSibling;await r("The label is shown between two rules",async()=>{await a(o).toBeVisible(),await a(s.children).toHaveLength(3),await a(s.children[1]).toBe(o)}),await r("An empty label draws the bare rule",async()=>{await a(l.children).toHaveLength(0)}),await r("A generator label is read once per render, for the check and the text",async()=>{const i=l.nextElementSibling;await a(i.children).toHaveLength(3),await a(i.children[1]).toHaveTextContent(t.label)}),await r("An element label sits between the rules too",async()=>{const i=l.nextElementSibling.nextElementSibling;await a(i.children).toHaveLength(3),await a(i.children[1]).toHaveTextContent(t.label)}),await r("Both dividers carry the test id",async()=>{for(const i of[s,l])await a(i).toHaveAttribute("data-testid",t.testId)}),await r("The rules are hidden from assistive technology",async()=>{await a(s.children[0]).toHaveAttribute("aria-hidden","true"),await a(s.children[2]).toHaveAttribute("aria-hidden","true")}),await r("The divider takes no role, with or without a label",async()=>{for(const i of[s,l])await a(i).not.toHaveAttribute("role");await a(d.queryAllByRole("separator")).toHaveLength(0)}),await r("Nothing in a divider takes keyboard focus",async()=>{await P.tab();const i=n.ownerDocument.activeElement;for(const h of[s,l])await a(h).not.toHaveAttribute("tabindex"),await a(h.querySelector("[tabindex]")).toBeNull(),await a(h).not.toContainElement(i),await a(h).not.toBe(i)})}},se=({alternativeLabel:t,nextStateLabel:n,...r})=>{const d=[r,{...r,size:2},{...r,size:3,colour:"primary"},{...r,label:t}],[o,s]=U.useState(0);return e.createElement(p,null,e.createElement(m,{...d[o%d.length]}),e.createElement(te,null),e.createElement(W,{onClick:()=>s(o+1),withDoubleClicks:!0},n))},C={tags:["test","!autodocs","skip-themes"],args:{...c.args,label:"or",alternativeLabel:"oder",nextStateLabel:"Next state"},render:t=>e.createElement(se,{...t}),play:async({args:t,canvasElement:n,step:r})=>{const d=D(n),o=d.getAllByRole("button",{name:t.nextStateLabel})[0],s=d.getAllByText(t.label)[0],l=O(s),i=l.children[0],h=()=>i.getBoundingClientRect().height,g=()=>getComputedStyle(i).backgroundColor,V=l.nextElementSibling,j=z(l),J=z(V),q=g();await a(h()).toBe(1);const Y=[["A thicker rule",async()=>{await a(h()).toBe(2)}],["The thickest rule in another colour",async()=>{await a(h()).toBe(3),await a(g()).not.toBe(q)}],["Other copy on one line",async()=>{await a(s).toHaveTextContent(t.alternativeLabel)}],["Back to the first state",async()=>{await a(s).toHaveTextContent(t.label),await a(h()).toBe(1),await a(g()).toBe(q)}]];for(const[Z,K]of Y)await r(`${Z} moves nothing`,async()=>{await P.click(o),await ee(K),await a(l).toBeVisible(),await a(z(l)).toEqual(j),await a(z(V)).toEqual(J)})}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    space: '5',
    size: 3,
    colour: 'primary'
  },
  decorators: [withContentSizedGrid],
  render: args => <Box>
            <Heading as="h2" size="7">
                Title 1
            </Heading>
            <DividerLine {...args} />
            <Heading as="h2" size="7">
                Title 1
            </Heading>
        </Box>
}`,...b.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args,
    isVertical: true
  },
  decorators: [withContentSizedGrid],
  render: args => <FlexInline justify="stretch">
            <Heading as="h2" size="7">
                Title 1
            </Heading>
            <DividerLine {...args} />
            <Heading as="h2" size="7">
                Title 1
            </Heading>
        </FlexInline>
}`,...A.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    ...Standard.args
  },
  decorators: [withContentSizedGrid],
  render: args => <Box>
            {colours.map(colour => <React.Fragment key={colour}>
                    <Heading as="h2" size="7">
                        Title
                    </Heading>
                    <DividerLine {...args} colour={colour} />
                </React.Fragment>)}
        </Box>
}`,...H.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    space: '5',
    size: 1,
    label: 'or'
  },
  decorators: [inAMeasure]
}`,...c.parameters?.docs?.source},description:{story:"`label` places text in the middle of the divider with a rule on either side.\nIt is set as a `Badge` sets its label: small, uppercase and lightly tracked.\nThe label is plain text to assistive technology and the rules are hidden\nfrom it; the divider itself takes no role, the same as without a label.\nThe rules share the free space equally and follow `size`. With no `colour`\nthey take the theme's border colour, so they match the borders around them.\n\nA label can be any node. Translation libraries often return an element\ninstead of a string, and it sits between the rules the same way.",...c.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLabel.args,
    label: 'or use a password'
  },
  render: args => <Box maxWidth="small" padding="5" borderColor="default" borderWidth="1" borderRadius="md" backgroundColor="default">
            <FlexStack gap="5">
                <Heading as="h3" size="5">
                    Sign in
                </Heading>
                <Button isFullWidth>Continue with Google</Button>
            </FlexStack>
            <DividerLine {...args} />
            <FlexStack gap="4">
                <Field label="Email address" htmlFor="sign-in-email">
                    <TextInput id="sign-in-email" name="email" type="email" placeholder="" notch={false} />
                </Field>
                <Field label="Password" htmlFor="sign-in-password">
                    <TextInput id="sign-in-password" name="password" type="password" placeholder="" notch={false} />
                </Field>
                <Button isFullWidth>Sign in</Button>
            </FlexStack>
        </Box>
}`,...v.parameters?.docs?.source},description:{story:`Where a labelled divider earns its place: between two ways to do the same
thing. The label says what the second way is, so the fields below it need
no heading of their own.`,...v.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLabel.args,
    space: 'none'
  },
  decorators: [inAMeasure],
  render: args => <FlexStack gap="8">
            {ACTIVITY.map(({
      day,
      entries
    }) =>
    // the label names its group for assistive technology too
    <FlexStack key={day} gap="3" role="group" aria-labelledby={\`activity-\${day}\`}>
                    <DividerLine {...args} label={<span id={\`activity-\${day}\`}>{day}</span>} />
                    <FlexStack gap="3">
                        {entries.map(([entry, time]) => <Box key={entry} display="flex" justifyContent="spaceBetween" alignItems="baseline" gap="4">
                                <Text size="3" color="primary">
                                    {entry}
                                </Text>
                                <Text size="3" wrap="nowrap">
                                    {time}
                                </Text>
                            </Box>)}
                    </FlexStack>
                </FlexStack>)}
        </FlexStack>
}`,...x.parameters?.docs?.source},description:{story:`The densest everyday use: a short label that groups the rows beneath it,
such as the days of an activity list. The label is quiet enough to sit
between rows of body text without reading as a heading.`,...x.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLabel.args,
    isVertical: true,
    space: '3',
    label: 'or'
  },
  decorators: [inAMeasure],
  render: args => <Box display="flex">
            <Choice heading="Pick-up" detail="From the workshop" />
            <DividerLine {...args} />
            <Choice heading="Delivery" detail="To your door" />
        </Box>
}`,...f.parameters?.docs?.source},description:{story:`A vertical divider stacks rule, label, rule between two things that sit
side by side. It takes the height of the row it sits in, so the row has to
stretch its items, as it does for a vertical divider with no label. Keep
the label to a word.`,...f.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLabel.args,
    colour: 'primary'
  },
  decorators: [inAMeasure]
}`,...E.parameters?.docs?.source},description:{story:"The rules take `colour` and the label keeps the secondary text colour.\nPick a rule colour that shows on the surface.",...E.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLabel.args
  },
  decorators: [inAMeasure],
  render: args => <Box>
            {sizeOptions.map(size => <DividerLine {...args} key={size} size={size} />)}
        </Box>
}`,...T.parameters?.docs?.source},description:{story:"The label's line box sets the height of a labelled divider, so every `size`\nof rule sits centred on the label and none of them changes the space the\ndivider takes.",...T.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLabel.args,
    label: 'or sign in with the email address and password on your account'
  },
  decorators: [inAMeasure],
  play: expectLabelToWrapBetweenRules
}`,...k.parameters?.docs?.source},description:{story:`A few words read best. A label too long for one line still shows in full:
it wraps between the rules, taking at most 70% of the divider so both rules
keep some length.`,...k.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLabel.args,
    label: 'oder melden Sie sich mit Ihrer Kraftfahrzeughaftpflichtversicherungsnummer und Ihrem Passwort an'
  },
  decorators: [inGerman, inAMeasure],
  play: expectLabelToWrapBetweenRules
}`,...B.parameters?.docs?.source},description:{story:`Translated copy is often much longer than the English, and wraps the same
way. German is the long-word case: on a narrow screen its
compound word is too long for a line and breaks at a syllable, with a
hyphen, instead of pushing the rules out.`,...B.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLabel.args,
    label: 'または、ご登録済みのメールアドレスとパスワードを使用してサインインしてください。パスワードをお忘れの場合は、管理者に連絡して再設定の手続きを行ってください'
  },
  decorators: [inJapanese, inAMeasure],
  play: expectLabelToWrapBetweenRules
}`,...L.parameters?.docs?.source},description:{story:"Japanese has no spaces to break at, and wraps between any two characters.",...L.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  // Test-only: the docs page shows the stories above, and nothing checked
  // here depends on the theme.
  tags: ['test', '!autodocs', 'skip-themes'],
  args: {
    ...WithLabel.args,
    testId: 'divider'
  },
  render: args => <Box>
            <DividerLine {...args} />
            <DividerLine {...args} label="" />
            <DividerLine {...args} label={function* () {
      yield args.label;
    }()} />
            <DividerLine {...args} label={<span>{args.label}</span>} />
        </Box>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const label = canvas.getAllByText(args.label as string)[0];
    const divider = dividerOf(label);
    const bareDivider = divider.nextElementSibling as HTMLElement;
    await step('The label is shown between two rules', async () => {
      await expect(label).toBeVisible();
      await expect(divider.children).toHaveLength(3);
      await expect(divider.children[1]).toBe(label);
    });
    await step('An empty label draws the bare rule', async () => {
      await expect(bareDivider.children).toHaveLength(0);
    });
    await step('A generator label is read once per render, for the check and the text', async () => {
      const iterableDivider = bareDivider.nextElementSibling as HTMLElement;
      await expect(iterableDivider.children).toHaveLength(3);
      await expect(iterableDivider.children[1]).toHaveTextContent(args.label as string);
    });
    await step('An element label sits between the rules too', async () => {
      const elementDivider = bareDivider.nextElementSibling!.nextElementSibling as HTMLElement;
      await expect(elementDivider.children).toHaveLength(3);
      await expect(elementDivider.children[1]).toHaveTextContent(args.label as string);
    });
    await step('Both dividers carry the test id', async () => {
      for (const element of [divider, bareDivider]) {
        await expect(element).toHaveAttribute('data-testid', args.testId);
      }
    });
    await step('The rules are hidden from assistive technology', async () => {
      await expect(divider.children[0]).toHaveAttribute('aria-hidden', 'true');
      await expect(divider.children[2]).toHaveAttribute('aria-hidden', 'true');
    });
    await step('The divider takes no role, with or without a label', async () => {
      for (const element of [divider, bareDivider]) {
        await expect(element).not.toHaveAttribute('role');
      }
      // Queried from the canvas so the divider roots count too: an
      // \`<hr>\` root would take the implicit separator role.
      await expect(canvas.queryAllByRole('separator')).toHaveLength(0);
    });
    await step('Nothing in a divider takes keyboard focus', async () => {
      await userEvent.tab();
      const focused = canvasElement.ownerDocument.activeElement as HTMLElement;
      for (const element of [divider, bareDivider]) {
        await expect(element).not.toHaveAttribute('tabindex');
        await expect(element.querySelector('[tabindex]')).toBeNull();
        await expect(element).not.toContainElement(focused);
        await expect(element).not.toBe(focused);
      }
    });
  }
}`,...S.parameters?.docs?.source},description:{story:`A divider is not interactive, so the test covers what it exposes: the label
as text, the rules hidden from assistive technology, no role with or without
a label, and nothing that takes keyboard focus. A divider has no role to
query by, so the labelled one is found by its text and the bare one by its
place after it.`,...S.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  // Test-only: the docs page shows the stories above, and nothing checked
  // here depends on the theme.
  tags: ['test', '!autodocs', 'skip-themes'],
  args: {
    ...WithLabel.args,
    label: 'or',
    alternativeLabel: 'oder',
    nextStateLabel: 'Next state'
  },
  render: args => <ZeroLayoutShiftStates {...args} />,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const next = canvas.getAllByRole('button', {
      name: args.nextStateLabel
    })[0];
    // React keeps these elements across the states, so they are read once
    const label = canvas.getAllByText(args.label as string)[0];
    const divider = dividerOf(label);
    const rule = divider.children[0] as HTMLElement;
    const thickness = () => rule.getBoundingClientRect().height;
    const ruleColour = () => getComputedStyle(rule).backgroundColor;

    // the block after the divider: its box does not depend on a web font
    const after = divider.nextElementSibling as HTMLElement;
    const dividerBox = boxOf(divider);
    const afterBox = boxOf(after);
    const firstColour = ruleColour();
    await expect(thickness()).toBe(1);
    const states: [name: string, hasTakenEffect: () => Promise<void>][] = [['A thicker rule', async () => {
      await expect(thickness()).toBe(2);
    }], ['The thickest rule in another colour', async () => {
      await expect(thickness()).toBe(3);
      await expect(ruleColour()).not.toBe(firstColour);
    }], ['Other copy on one line', async () => {
      await expect(label).toHaveTextContent(args.alternativeLabel);
    }], ['Back to the first state', async () => {
      await expect(label).toHaveTextContent(args.label as string);
      await expect(thickness()).toBe(1);
      await expect(ruleColour()).toBe(firstColour);
    }]];
    for (const [name, hasTakenEffect] of states) {
      await step(\`\${name} moves nothing\`, async () => {
        await userEvent.click(next);
        await waitFor(hasTakenEffect);
        await expect(divider).toBeVisible();
        await expect(boxOf(divider)).toEqual(dividerBox);
        await expect(boxOf(after)).toEqual(afterBox);
      });
    }
  }
}`,...C.parameters?.docs?.source},description:{story:`Zero layout shift. The label's line box, not the rule, sets the height of a
labelled divider, so changing \`size\`, \`colour\` or copy that stays on the
same number of lines moves nothing. The test drives the divider through
each state, checks the state took effect, then checks that the divider's
own box and the block after it are exactly where they were. The labels are
short so they stay on one line at any width.`,...C.parameters?.docs?.description}}};const ze=["Standard","Vertical","StandardAllColours","WithLabel","InAForm","InAList","VerticalWithLabel","WithLabelAndColour","WithLabelAllSizes","LongLabel","LongLabelGerman","LongLabelJapanese","InteractionTest","ZeroLayoutShift"];export{v as InAForm,x as InAList,S as InteractionTest,k as LongLabel,B as LongLabelGerman,L as LongLabelJapanese,b as Standard,H as StandardAllColours,A as Vertical,f as VerticalWithLabel,c as WithLabel,T as WithLabelAllSizes,E as WithLabelAndColour,C as ZeroLayoutShift,ze as __namedExportsOrder,He as default};
