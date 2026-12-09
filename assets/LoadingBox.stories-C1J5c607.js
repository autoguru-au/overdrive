import{e,S as c,B as x,H as I}from"./iframe-CUFOCTfl.js";import{b as G}from"./argTypes-box-x_wRw1KT.js";import{L as l,b as F}from"./LoadingBox-DB2wPakp.js";import{T as d}from"./Text-BI7wbXGG.js";import{C as N,a as q}from"./Column-CCwE5hLv.js";import"./preload-helper-PPVm8Dsz.js";import"./VisuallyHidden-CHZLZZkB.js";/* empty css                                      *//* empty css                                  */import"./Column.css-CFZJPkX_.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                                            */const{expect:n,within:u}=__STORYBOOK_MODULE_TEST__,ae={title:"Primitives/Indicators/Loading Box",component:l,decorators:[t=>e.createElement(x,{width:"full",maxWidth:"small"},t())],parameters:{chromatic:{disable:!0}},argTypes:G},m='[data-od-component="loading-box"]',g=t=>Array.from(t),B=t=>t.getBoundingClientRect().width,M=t=>{const{fontSize:a,height:o,paddingBottom:s,paddingTop:i}=getComputedStyle(t);return(Number.parseFloat(o)-Number.parseFloat(i)-Number.parseFloat(s))/Number.parseFloat(a)},h=t=>t.getBoundingClientRect().height,y={args:{blinking:!1},parameters:{chromatic:{disable:!1}}},p=({children:t})=>e.createElement(d,{as:"span",color:"secondary",display:"block",size:"2"},t),z=[{title:"Logbook",vehicle:"Hilux · 1AB 2CD",price:"$289.00",titleBar:"10",vehicleBar:"11"},{title:"Brake pads",vehicle:"Ranger · 4EF 5GH",price:"$412.50",titleBar:"11",vehicleBar:"10"},{title:"Alignment",vehicle:"Corolla · 7IJ 8KL",price:"$95.00",titleBar:"11",vehicleBar:"10"},{title:"Battery",vehicle:"Camry · 0MN 1OP",price:"$45.00",titleBar:"10",vehicleBar:"9"}],W=({children:t})=>e.createElement(x,{borderColor:"default",borderRadius:"md",borderWidth:"1",paddingX:"4",paddingY:"3"},e.createElement(c,{dividers:!0,space:"3"},t)),X=({children:t,price:a})=>e.createElement(N,{noWrap:!0,align:"center",space:"4"},e.createElement(q,{grow:!0},e.createElement(x,{width:"full"},t)),e.createElement(q,{noShrink:!0},a)),P=t=>{const a=[],o=(s,i)=>{for(const r of g(s))r instanceof CSSStyleRule?i&&r.selectorText.includes(`.${t}`)&&a.push(r):r instanceof CSSGroupingRule&&o(r.cssRules,i||r instanceof CSSMediaRule&&r.conditionText.includes("prefers-reduced-motion"))};for(const s of g(document.styleSheets))o(s.cssRules,!1);return a},E={args:{}},L={args:{blinking:!1}},v={args:{randomWidth:!0},render:t=>e.createElement(c,{space:"2"},e.createElement(l,{...t}),e.createElement(l,{...t}),e.createElement(l,{...t}),e.createElement(l,{...t}))},S={...y,args:{...y.args,textLine:!0},render:t=>e.createElement(N,{noWrap:!0,space:"5"},e.createElement(q,{width:"1/2"},e.createElement("div",{"data-testid":"loading"},e.createElement(c,{space:"2"},e.createElement(p,null,"Loading"),e.createElement(x,{width:"11"},e.createElement(I,{as:"h3"},e.createElement(l,{...t,statusLabel:"Loading service"}))),e.createElement(x,{width:"12"},e.createElement(d,{as:"p"},e.createElement(l,{...t})))))),e.createElement(q,{width:"1/2"},e.createElement("div",{"data-testid":"loaded"},e.createElement(c,{space:"2"},e.createElement(p,null,"Loaded"),e.createElement(I,{as:"h3"},"Service"),e.createElement(d,{as:"p"},"Due Friday"))))),play:async({canvasElement:t,step:a})=>{const o=u(t),s=o.getAllByTestId("loading")[0],i=o.getAllByTestId("loaded")[0],r=u(s).getAllByRole("heading")[0];await a("Only the heading placeholder is labelled",async()=>{const w=u(s).getAllByRole("status");await n(w).toHaveLength(1),await n(r).toHaveTextContent("Loading service")}),await a("Each placeholder renders inside its text",async()=>{await n(r.querySelector(m)).toBeVisible(),await n(s.querySelector("p").querySelector(m)).toBeVisible()}),await a("Is exactly as tall as one line of the loaded text",async()=>{await n(h(r.querySelector(m))).toBe(h(u(i).getAllByRole("heading")[0])),await n(h(s.querySelector(`p ${m}`))).toBe(h(i.querySelector("p")))})}},T={args:{lines:3},play:async({canvasElement:t,step:a})=>{const o=t.querySelector(m);await a("Renders one placeholder per line",async()=>{await n(o.children).toHaveLength(3)})}},b={args:{lines:2,textLine:!0},render:t=>e.createElement(c,{space:"4"},e.createElement(d,{as:"p"},e.createElement(l,{...t})),e.createElement(d,{as:"p"},"Due in 14 days",e.createElement("br",null),"Booked with Hilltop Motors")),play:async({canvasElement:t,step:a})=>{const o=u(t),s=t.querySelector(m);await a("Renders two placeholder lines inside the text",async()=>{await n(s.children).toHaveLength(2),await n(o.queryAllByRole("status")).toHaveLength(0)}),await a("Is exactly as tall as two lines of the loaded text",async()=>{const i=t.querySelectorAll("p")[1];await n(h(s)).toBe(h(i))})}},k={...y,args:{...y.args,borderRadius:"xsmall",lines:3},render:t=>e.createElement(c,{space:"5"},e.createElement(c,{space:"2"},e.createElement(p,null,"Stacked lines"),e.createElement(l,{...t})),e.createElement(c,{space:"2"},e.createElement(p,null,"Lines of text"),e.createElement(d,{as:"p"},e.createElement(l,{...t,textLine:!0}))),e.createElement(c,{space:"2"},e.createElement(p,null,"Lines of text, pill"),e.createElement(d,{as:"p"},e.createElement(l,{...t,textLine:!0,borderRadius:"pill"})))),play:async({canvasElement:t,globals:a,step:o})=>{const[s,i,r]=g(t.querySelectorAll(m)),w=a.theme==="flatRedTheme";await o("Each line is rounded, the wrapper is not",async()=>{await n(getComputedStyle(s).borderRadius).toBe("0px");for(const f of g(s.children))await n(getComputedStyle(f).borderRadius==="0px").toBe(w)}),await o("A line of text is clipped to a rounded bar, where a border radius would paint square",async()=>{for(const f of g(i.children)){const{borderRadius:H,clipPath:_}=getComputedStyle(f);await n(H).toBe("0px"),await n(_.includes("round")).toBe(!w)}for(const f of g(r.children))await n(getComputedStyle(f).clipPath).toContain("round")})}},C={args:{statusLabel:"Loading quotes"},render:t=>e.createElement(c,{space:"2"},e.createElement("div",{"aria-hidden":!0},e.createElement(p,null,"Read by screen readers: ",t.statusLabel)),e.createElement(l,{...t})),play:async({canvasElement:t,step:a})=>{const o=u(t);await a("Announces the label as a status region",async()=>{const s=o.getAllByRole("status")[0];await n(s).toHaveTextContent("Loading quotes")})}},R={...y,args:{...y.args,borderRadius:"xsmall",textLine:!0},render:t=>e.createElement(c,{space:"6"},e.createElement(c,{space:"2"},e.createElement(p,null,"Loading"),e.createElement("div",{"data-testid":"loading"},e.createElement(W,null,z.map((a,o)=>e.createElement(X,{key:a.title,price:e.createElement(x,{width:"10"},e.createElement(d,{as:"p"},e.createElement(l,{...t})))},e.createElement(x,{width:a.titleBar},e.createElement(d,{as:"p",strong:!0},e.createElement(l,{...t,statusLabel:o===0?"Loading services":void 0}))),e.createElement(x,{width:a.vehicleBar},e.createElement(d,{as:"p",size:"2"},e.createElement(l,{...t})))))))),e.createElement(c,{space:"2"},e.createElement(p,null,"Loaded"),e.createElement("div",{"data-testid":"loaded"},e.createElement(W,null,z.map(a=>e.createElement(X,{key:a.title,price:e.createElement(d,{as:"p"},a.price)},e.createElement(d,{as:"p",strong:!0},a.title),e.createElement(d,{as:"p",color:"secondary",size:"2"},a.vehicle))))))),play:async({canvasElement:t,step:a})=>{const o=u(t),s=o.getAllByTestId("loading")[0],i=o.getAllByTestId("loaded")[0];await a("The loading list is exactly as tall as the loaded list",async()=>{await n(h(s)).toBe(h(i))}),await a("One status region names the whole list",async()=>{const r=u(s).getAllByRole("status");await n(r).toHaveLength(1),await n(r[0]).toHaveTextContent("Loading services")})}},O={...y,args:{...y.args,textLine:!0},render:t=>e.createElement(c,{space:"5"},e.createElement(c,{space:"2"},e.createElement(p,null,"Eight lines"),e.createElement(d,{as:"p"},e.createElement(l,{...t,lines:8}))),e.createElement(c,{space:"2"},e.createElement(p,null,"Two lines of the smallest text"),e.createElement(d,{as:"p",size:"1"},e.createElement(l,{...t,lines:2}))),e.createElement(c,{space:"2"},e.createElement(p,null,"Two lines of the largest text"),e.createElement(d,{as:"p",size:"9"},e.createElement(l,{...t,lines:2})))),play:async({canvasElement:t,step:a})=>{const[o,s,i]=g(t.querySelectorAll(m));await a("Renders every line asked for",async()=>{await n(o.children).toHaveLength(8),await n(s.children).toHaveLength(2)}),await a("Only the last line of a stack ends short",async()=>{for(const r of[o,s]){const w=g(r.children),f=w.pop();await n(B(r)).toBeGreaterThan(0);for(const H of w)await n(B(H)).toBe(B(r));await n(B(f)).toBeLessThan(B(r))}}),await a("Lines stack with no gap between them",async()=>{for(const r of[o,s])await n(Math.round(h(r))).toBe(Math.round(h(r.children[0])*r.children.length))}),await a("The bar in the smallest text is no hairline",async()=>{await n(M(s.children[0])).toBeGreaterThanOrEqual(.75)}),await a("The bar in the largest text is no slab",async()=>{await n(i.children).toHaveLength(2),await n(M(i.children[0])).toBeLessThanOrEqual(.9)})}},A={name:"Interaction Test: reduced motion",tags:["test","!autodocs","skip-themes"],play:async({canvasElement:t,step:a})=>{const o=t.querySelector(m);await a("The blink is switched off for people who ask for less motion",async()=>{const s=P(F.split(" ")[0]);await n(s.length).toBeGreaterThan(0);for(const i of s)await n(i.style.animationName).toBe("none")}),await a("The placeholder follows this browser",async()=>{const s=globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches,{animationName:i,opacity:r}=getComputedStyle(o);await n(i==="none").toBe(s),s&&await n(r).toBe("1")})}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...E.parameters?.docs?.source},description:{story:`A bar that fills its row and blinks while the content loads. The blink stops
for people who ask their system for less motion.`,...E.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    blinking: false
  }
}`,...L.parameters?.docs?.source},description:{story:"The same bar, held still.",...L.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    randomWidth: true
  },
  render: args => <Stack space="2">
            <LoadingBox {...args} />
            <LoadingBox {...args} />
            <LoadingBox {...args} />
            <LoadingBox {...args} />
        </Stack>
}`,...v.parameters?.docs?.source},description:{story:`Each bar takes a width between 40% and 60% of its row, picked afresh each
time it renders, so a column of single bars does not look ruled.`,...v.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...still,
  args: {
    ...still.args,
    textLine: true
  },
  render: args => <Columns noWrap space="5">
            <Column width="1/2">
                <div data-testid="loading">
                    <Stack space="2">
                        <Caption>Loading</Caption>
                        <Box width="11">
                            <Heading as="h3">
                                <LoadingBox {...args} statusLabel="Loading service" />
                            </Heading>
                        </Box>
                        <Box width="12">
                            <Text as="p">
                                <LoadingBox {...args} />
                            </Text>
                        </Box>
                    </Stack>
                </div>
            </Column>
            <Column width="1/2">
                {/* Short copy, so it keeps to one line in half of 320 px */}
                <div data-testid="loaded">
                    <Stack space="2">
                        <Caption>Loaded</Caption>
                        <Heading as="h3">Service</Heading>
                        <Text as="p">Due Friday</Text>
                    </Stack>
                </div>
            </Column>
        </Columns>,
  play: async ({
    canvasElement,
    step
  }) => {
    // The first copy: the visual run renders the story once per theme
    const canvas = within(canvasElement);
    const loading = canvas.getAllByTestId('loading')[0];
    const loaded = canvas.getAllByTestId('loaded')[0];
    const heading = within(loading).getAllByRole('heading')[0];
    await step('Only the heading placeholder is labelled', async () => {
      const regions = within(loading).getAllByRole('status');
      await expect(regions).toHaveLength(1);
      await expect(heading).toHaveTextContent('Loading service');
    });
    await step('Each placeholder renders inside its text', async () => {
      await expect(heading.querySelector(BOX)).toBeVisible();
      await expect(loading.querySelector('p')!.querySelector(BOX)).toBeVisible();
    });
    await step('Is exactly as tall as one line of the loaded text', async () => {
      await expect(heightOf(heading.querySelector(BOX)!)).toBe(heightOf(within(loaded).getAllByRole('heading')[0]));
      await expect(heightOf(loading.querySelector(\`p \${BOX}\`)!)).toBe(heightOf(loaded.querySelector('p')!));
    });
  }
}`,...S.parameters?.docs?.source},description:{story:`\`textLine\` makes the bar one line of the surrounding text tall, so the
loaded text takes its place and nothing moves. A heading that holds only a
placeholder is empty to a screen reader, so that placeholder carries the
status label.`,...S.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    lines: 3
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const box = canvasElement.querySelector(BOX)!;
    await step('Renders one placeholder per line', async () => {
      await expect(box.children).toHaveLength(3);
    });
  }
}`,...T.parameters?.docs?.source},description:{story:"`lines` stacks bars the way a paragraph stacks lines, and the last one ends\nshort.",...T.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    lines: 2,
    textLine: true
  },
  render: args => <Stack space="4">
            <Text as="p">
                <LoadingBox {...args} />
            </Text>
            <Text as="p">
                Due in 14 days
                <br />
                Booked with Hilltop Motors
            </Text>
        </Stack>,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const box = canvasElement.querySelector(BOX)!;
    await step('Renders two placeholder lines inside the text', async () => {
      await expect(box.children).toHaveLength(2);
      await expect(canvas.queryAllByRole('status')).toHaveLength(0);
    });
    await step('Is exactly as tall as two lines of the loaded text', async () => {
      const loaded = canvasElement.querySelectorAll('p')[1];
      await expect(heightOf(box)).toBe(heightOf(loaded));
    });
  }
}`,...b.parameters?.docs?.source},description:{story:"With `textLine`, the stack is exactly as tall as that many lines of the\ntext around it.",...b.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...still,
  args: {
    ...still.args,
    borderRadius: 'xsmall',
    lines: 3
  },
  render: args => <Stack space="5">
            <Stack space="2">
                <Caption>Stacked lines</Caption>
                <LoadingBox {...args} />
            </Stack>
            <Stack space="2">
                <Caption>Lines of text</Caption>
                <Text as="p">
                    <LoadingBox {...args} textLine />
                </Text>
            </Stack>
            <Stack space="2">
                <Caption>Lines of text, pill</Caption>
                <Text as="p">
                    <LoadingBox {...args} textLine borderRadius="pill" />
                </Text>
            </Stack>
        </Stack>,
  play: async ({
    canvasElement,
    globals,
    step
  }) => {
    const [stacked, inText, pill] = listOf(canvasElement.querySelectorAll<HTMLElement>(BOX));
    const squareTheme = globals.theme === 'flatRedTheme';
    await step('Each line is rounded, the wrapper is not', async () => {
      await expect(getComputedStyle(stacked).borderRadius).toBe('0px');
      for (const line of listOf(stacked.children)) await expect(getComputedStyle(line).borderRadius === '0px').toBe(squareTheme);
    });
    await step('A line of text is clipped to a rounded bar, where a border radius would paint square', async () => {
      for (const line of listOf(inText.children)) {
        const {
          borderRadius,
          clipPath
        } = getComputedStyle(line);
        await expect(borderRadius).toBe('0px');
        await expect(clipPath.includes('round')).toBe(!squareTheme);
      }
      for (const line of listOf(pill.children)) await expect(getComputedStyle(line).clipPath).toContain('round');
    });
  }
}`,...k.parameters?.docs?.source},description:{story:`The border radius reaches each line, not the wrapper around them, and a
line of text keeps its rounded ends. The flat red theme squares its small
radii, so there only the pill stays round.`,...k.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    statusLabel: 'Loading quotes'
  },
  render: args => <Stack space="2">
            {/* Hidden from screen readers, which read the label itself */}
            <div aria-hidden>
                <Caption>Read by screen readers: {args.statusLabel}</Caption>
            </div>
            <LoadingBox {...args} />
        </Stack>,
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('Announces the label as a status region', async () => {
      const status = canvas.getAllByRole('status')[0];
      await expect(status).toHaveTextContent('Loading quotes');
    });
  }
}`,...C.parameters?.docs?.source},description:{story:"`statusLabel` adds hidden text and makes the box a `status` region, so\nsomeone using a screen reader hears what is loading when they reach it. A\nregion that mounts with its text already in place is not reliably announced\non its own, so treat the label as text read in place. Label one placeholder\nper loading region.",...C.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...still,
  args: {
    ...still.args,
    borderRadius: 'xsmall',
    textLine: true
  },
  render: args => <Stack space="6">
            <Stack space="2">
                <Caption>Loading</Caption>
                <div data-testid="loading">
                    <ServiceList>
                        {services.map((service, index) => <ServiceRow key={service.title} price={<Box width="10">
                                        <Text as="p">
                                            <LoadingBox {...args} />
                                        </Text>
                                    </Box>}>
                                <Box width={service.titleBar}>
                                    <Text as="p" strong>
                                        <LoadingBox {...args} statusLabel={index === 0 ? 'Loading services' : undefined} />
                                    </Text>
                                </Box>
                                <Box width={service.vehicleBar}>
                                    <Text as="p" size="2">
                                        <LoadingBox {...args} />
                                    </Text>
                                </Box>
                            </ServiceRow>)}
                    </ServiceList>
                </div>
            </Stack>
            <Stack space="2">
                <Caption>Loaded</Caption>
                <div data-testid="loaded">
                    <ServiceList>
                        {services.map(service => <ServiceRow key={service.title} price={<Text as="p">{service.price}</Text>}>
                                <Text as="p" strong>
                                    {service.title}
                                </Text>
                                <Text as="p" color="secondary" size="2">
                                    {service.vehicle}
                                </Text>
                            </ServiceRow>)}
                    </ServiceList>
                </div>
            </Stack>
        </Stack>,
  play: async ({
    canvasElement,
    step
  }) => {
    // The first copy: the visual run renders the story once per theme
    const canvas = within(canvasElement);
    const loading = canvas.getAllByTestId('loading')[0];
    const loaded = canvas.getAllByTestId('loaded')[0];
    await step('The loading list is exactly as tall as the loaded list', async () => {
      await expect(heightOf(loading)).toBe(heightOf(loaded));
    });
    await step('One status region names the whole list', async () => {
      const regions = within(loading).getAllByRole('status');
      await expect(regions).toHaveLength(1);
      await expect(regions[0]).toHaveTextContent('Loading services');
    });
  }
}`,...R.parameters?.docs?.source},description:{story:"The densest use: a list that loads row by row. Each placeholder sits in the\n`Text` the loaded copy will use, so the loading list is exactly as tall as\nthe loaded one. A `Box` with a width token sizes each bar, and the bars take\na small radius to sit with the card. One placeholder carries the status\nlabel for the whole list.",...R.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...still,
  args: {
    ...still.args,
    textLine: true
  },
  render: args => <Stack space="5">
            <Stack space="2">
                <Caption>Eight lines</Caption>
                <Text as="p">
                    <LoadingBox {...args} lines={8} />
                </Text>
            </Stack>
            <Stack space="2">
                <Caption>Two lines of the smallest text</Caption>
                <Text as="p" size="1">
                    <LoadingBox {...args} lines={2} />
                </Text>
            </Stack>
            <Stack space="2">
                <Caption>Two lines of the largest text</Caption>
                <Text as="p" size="9">
                    <LoadingBox {...args} lines={2} />
                </Text>
            </Stack>
        </Stack>,
  play: async ({
    canvasElement,
    step
  }) => {
    const [long, small, large] = listOf(canvasElement.querySelectorAll<HTMLElement>(BOX));
    await step('Renders every line asked for', async () => {
      await expect(long.children).toHaveLength(8);
      await expect(small.children).toHaveLength(2);
    });
    await step('Only the last line of a stack ends short', async () => {
      for (const stack of [long, small]) {
        const lines = listOf(stack.children);
        const last = lines.pop()!;
        await expect(widthOf(stack)).toBeGreaterThan(0);
        for (const line of lines) await expect(widthOf(line)).toBe(widthOf(stack));
        await expect(widthOf(last)).toBeLessThan(widthOf(stack));
      }
    });
    await step('Lines stack with no gap between them', async () => {
      for (const stack of [long, small]) {
        await expect(Math.round(heightOf(stack))).toBe(Math.round(heightOf(stack.children[0]) * stack.children.length));
      }
    });
    await step('The bar in the smallest text is no hairline', async () => {
      await expect(barShare(small.children[0])).toBeGreaterThanOrEqual(0.75);
    });
    await step('The bar in the largest text is no slab', async () => {
      await expect(large.children).toHaveLength(2);
      await expect(barShare(large.children[0])).toBeLessThanOrEqual(0.9);
    });
  }
}`,...O.parameters?.docs?.source},description:{story:`The extremes. Eight lines is more than a placeholder needs: three or four
read as a paragraph. The bar keeps most of the height of the letters in
the smallest text and in the largest.`,...O.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Interaction Test: reduced motion',
  // Test fixture: checks the stylesheet, shows nothing Standard does not
  tags: ['test', '!autodocs', 'skip-themes'],
  play: async ({
    canvasElement,
    step
  }) => {
    const box = canvasElement.querySelector<HTMLElement>(BOX)!;
    await step('The blink is switched off for people who ask for less motion', async () => {
      const rules = reducedMotionRules(styles.blinking.split(' ')[0]);
      await expect(rules.length).toBeGreaterThan(0);
      for (const rule of rules) await expect(rule.style.animationName).toBe('none');
    });
    await step('The placeholder follows this browser', async () => {
      const reduced = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const {
        animationName,
        opacity
      } = getComputedStyle(box);
      await expect(animationName === 'none').toBe(reduced);
      if (reduced) await expect(opacity).toBe('1');
    });
  }
}`,...A.parameters?.docs?.source}}};const se=["Standard","BlinkingOff","RandomWidth","TextLine","Lines","LinesInText","RoundedLines","WithLabel","InAList","LineCountsAndTextSizes","ReducedMotionInteractionTest"];export{L as BlinkingOff,R as InAList,O as LineCountsAndTextSizes,T as Lines,b as LinesInText,v as RandomWidth,A as ReducedMotionInteractionTest,k as RoundedLines,E as Standard,S as TextLine,C as WithLabel,se as __namedExportsOrder,ae as default};
