import{r as m,e,B as w,i as x}from"./iframe-CUFOCTfl.js";import{B as O}from"./Button-Hc_wV5o3.js";import{T}from"./Text-BI7wbXGG.js";import{E as d,P as p}from"./Positioner-CQgMVlCS.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              *//* empty css                                  */import"./Portal-BO-NitSQ.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";const{expect:s,waitFor:E,within:h}=__STORYBOOK_MODULE_TEST__,G={title:"Layout/Positioner",component:p,parameters:{chromatic:{}},argTypes:{alignment:{options:Object.values(d),defaultValue:d.BOTTOM_LEFT,control:{type:"select"}},triggerOffset:{control:{type:"range",min:0,max:400}}}},y={args:{alignment:d.BOTTOM_LEFT,isOpen:!1,triggerOffset:12},render:r=>{const t=m.useRef(null);return e.createElement("div",null,e.createElement(O,{ref:t,size:"small"},"Open me"),e.createElement(p,{...r,triggerRef:t},e.createElement(w,{boxShadow:"1",backgroundColour:"white",borderRadius:"1",borderWidth:"1",borderColour:"gray",padding:"2"},e.createElement(T,{as:"p"},"Hello im from the consumer:"," ",x()?"999":Math.ceil(Math.random()*100)))))}},B={args:{alignment:d.BOTTOM_LEFT,isOpen:!0,triggerOffset:12},render:r=>{const t=m.useRef(null);return e.createElement("div",null,e.createElement(O,{ref:t,size:"small"},"Open me"),e.createElement(p,{...r,triggerRef:t},e.createElement(w,{boxShadow:"1",backgroundColour:"white",borderRadius:"1",borderWidth:"1",borderColour:"gray",padding:"2"},e.createElement(T,{as:"p"},"Hello im from the consumer:"," ",x()?"999":Math.ceil(Math.random()*100)))))}},b={args:{alignment:d.BOTTOM_LEFT,isOpen:!0,triggerOffset:12},render:r=>{const t=m.useRef(null);return e.createElement("div",{style:{height:"100%",width:"100%"}},e.createElement("div",{style:{height:"calc(100vh*5)",width:"calc(100vw*5)"}},e.createElement("div",{style:{paddingTop:"calc((100vh*5) / 2)",paddingLeft:"calc((100vw*5) / 2)"}},e.createElement(O,{ref:t,size:"small"},"I'm the trigger")),e.createElement(p,{...r,triggerRef:t},e.createElement(w,{boxShadow:"1",backgroundColour:"white",borderRadius:"1",borderWidth:"1",borderColour:"gray",padding:"2"},e.createElement(T,{as:"p"},"Hello im from the consumer:"," ",Math.ceil(Math.random()*100))))))},parameters:{chromatic:{disableSnapshot:!0}}},g=r=>{const{left:t,width:o}=r.getBoundingClientRect();return t+o/2},M={padding:"6rem"},u={name:"Interaction Test: resize",tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{alignment:d.BOTTOM,isOpen:!0,triggerOffset:12},render:r=>{const t=m.useRef(null);return e.createElement("div",{style:M},e.createElement(O,{ref:t,size:"small"},"Trigger"),e.createElement(p,{...r,triggerRef:t},e.createElement(w,{padding:"2"},e.createElement(T,{as:"p"},"Positioned"))))},play:async({canvasElement:r,step:t})=>{const[o]=h(r).getAllByRole("button",{name:"Trigger"}),[l]=await h(document.body).findAllByText("Positioned"),i=l.closest('[data-od-component="positioner"]'),c=()=>E(()=>s(Math.abs(g(i)-g(o))).toBeLessThan(1));await c(),await t("follows a trigger that widens",async()=>{const n=g(o);o.style.minInlineSize="20rem",await s(g(o)).not.toBe(n),await c()}),await t("stays centred when it widens itself",async()=>{const n=i.firstElementChild,a=i.getBoundingClientRect().width;n.style.minInlineSize="30rem",await s(i.getBoundingClientRect().width).not.toBe(a),await c()})}},S="(prefers-reduced-motion: reduce)",R=r=>{const{animationName:t,animationDuration:o}=getComputedStyle(r);if(t==="none")return null;const l=Array.from(document.styleSheets).flatMap(n=>Array.from(n.cssRules)).find(n=>n instanceof CSSKeyframesRule&&n.name===t),i=Array.from(l?.cssRules??[]).flatMap(n=>Array.from(n.style)),c=l?.cssRules[0];return{duration:o,properties:i,from:c?.style.opacity}},f={name:"Interaction Test: entrance",tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{alignment:d.BOTTOM,triggerOffset:12},render:r=>{const t=m.useRef(null),[o,l]=m.useState(!1);return e.createElement("div",{style:M},e.createElement(O,{ref:t,size:"small",withDoubleClicks:!0,onClick:()=>l(!o)},"Toggle"),e.createElement(p,{...r,isOpen:o,triggerRef:t},e.createElement(w,{padding:"2"},e.createElement(T,{as:"p"},"Positioned"))))},play:async({canvasElement:r,step:t,userEvent:o})=>{const l=globalThis.matchMedia(S).matches,[i]=h(r).getAllByRole("button",{name:"Toggle"}),c=async()=>(await o.click(i),(await h(document.body).findByText("Positioned")).closest('[data-od-component="positioner"]'));for(const n of["first","next"])await t(`fades in when it opens: ${n} time`,async()=>{const a=await c();await s(R(a)).toEqual(l?null:{duration:"0.15s",properties:["opacity"],from:"0"}),await E(()=>s(Math.abs(g(a)-g(i))).toBeLessThan(1));const C=a.getBoundingClientRect().toJSON();l||await s(a.getAnimations().length).toBeGreaterThan(0),await Promise.all(a.getAnimations().map(({finished:v})=>v)),await s(a.getBoundingClientRect().toJSON()).toEqual(C),await s(getComputedStyle(a).opacity).toBe("1"),await o.click(i),await E(()=>s(h(document.body).queryByText("Positioned")).toBeNull()),await s(R(a)).toBeNull()})}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    alignment: EAlignment.BOTTOM_LEFT,
    isOpen: false,
    triggerOffset: 12
  },
  render: args => {
    const triggerRef = useRef(null);
    return <div>
                <Button ref={triggerRef} size="small">
                    Open me
                </Button>
                <Positioner {...args} triggerRef={triggerRef}>
                    <Box boxShadow="1" backgroundColour="white" borderRadius="1" borderWidth="1" borderColour="gray" padding="2">
                        <Text as="p">
                            Hello im from the consumer:{' '}
                            {isChromatic() ? '999' : Math.ceil(Math.random() * 100)}
                        </Text>
                    </Box>
                </Positioner>
            </div>;
  }
}`,...y.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    alignment: EAlignment.BOTTOM_LEFT,
    isOpen: true,
    triggerOffset: 12
  },
  render: args => {
    const triggerRef = useRef(null);
    return <div>
                <Button ref={triggerRef} size="small">
                    Open me
                </Button>
                <Positioner {...args} triggerRef={triggerRef}>
                    <Box boxShadow="1" backgroundColour="white" borderRadius="1" borderWidth="1" borderColour="gray" padding="2">
                        <Text as="p">
                            Hello im from the consumer:{' '}
                            {isChromatic() ? '999' : Math.ceil(Math.random() * 100)}
                        </Text>
                    </Box>
                </Positioner>
            </div>;
  }
}`,...B.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    alignment: EAlignment.BOTTOM_LEFT,
    isOpen: true,
    triggerOffset: 12
  },
  render: args => {
    const triggerRef = useRef(null);
    return <div style={{
      height: '100%',
      width: '100%'
    }}>
                <div style={{
        height: 'calc(100vh*5)',
        width: 'calc(100vw*5)'
      }}>
                    <div style={{
          paddingTop: 'calc((100vh*5) / 2)',
          paddingLeft: 'calc((100vw*5) / 2)'
        }}>
                        <Button ref={triggerRef} size="small">
                            I&apos;m the trigger
                        </Button>
                    </div>
                    <Positioner {...args} triggerRef={triggerRef}>
                        <Box boxShadow="1" backgroundColour="white" borderRadius="1" borderWidth="1" borderColour="gray" padding="2">
                            <Text as="p">
                                Hello im from the consumer:{' '}
                                {Math.ceil(Math.random() * 100)}
                            </Text>
                        </Box>
                    </Positioner>
                </div>
            </div>;
  },
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  }
}`,...b.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Interaction Test: resize',
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    alignment: EAlignment.BOTTOM,
    isOpen: true,
    triggerOffset: 12
  },
  render: args => {
    const triggerRef = useRef(null);
    return <div style={ROOMY}>
                <Button ref={triggerRef} size="small">
                    Trigger
                </Button>
                <Positioner {...args} triggerRef={triggerRef}>
                    <Box padding="2">
                        <Text as="p">Positioned</Text>
                    </Box>
                </Positioner>
            </div>;
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const [trigger] = within(canvasElement).getAllByRole('button', {
      name: 'Trigger'
    });
    const [label] = await within(document.body).findAllByText('Positioned');
    const positioned = label.closest<HTMLElement>('[data-od-component="positioner"]')!;
    const centredOnTrigger = () => waitFor(() => expect(Math.abs(centreOf(positioned) - centreOf(trigger))).toBeLessThan(1));
    await centredOnTrigger();
    await step('follows a trigger that widens', async () => {
      const before = centreOf(trigger);
      trigger.style.minInlineSize = '20rem';
      await expect(centreOf(trigger)).not.toBe(before);
      await centredOnTrigger();
    });
    await step('stays centred when it widens itself', async () => {
      const content = positioned.firstElementChild as HTMLElement;
      const before = positioned.getBoundingClientRect().width;
      content.style.minInlineSize = '30rem';
      await expect(positioned.getBoundingClientRect().width).not.toBe(before);
      await centredOnTrigger();
    });
  }
}`,...u.parameters?.docs?.source},description:{story:`Stays on its trigger when the trigger or the positioned element changes
size without a render, as a label does once its web font has loaded. The
play function resizes each one directly and expects the positioned element
centred under the trigger again.`,...u.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: 'Interaction Test: entrance',
  tags: ['test', '!autodocs', 'skip-themes'],
  // A motion assertion: a snapshot would catch the fade mid-way.
  parameters: {
    chromatic: {
      disableSnapshot: true
    }
  },
  args: {
    alignment: EAlignment.BOTTOM,
    triggerOffset: 12
  },
  render: args => {
    const triggerRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    return <div style={ROOMY}>
                <Button ref={triggerRef} size="small" withDoubleClicks onClick={() => setIsOpen(!isOpen)}>
                    Toggle
                </Button>
                <Positioner {...args} isOpen={isOpen} triggerRef={triggerRef}>
                    <Box padding="2">
                        <Text as="p">Positioned</Text>
                    </Box>
                </Positioner>
            </div>;
  },
  play: async ({
    canvasElement,
    step,
    userEvent
  }) => {
    const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
    const [toggle] = within(canvasElement).getAllByRole('button', {
      name: 'Toggle'
    });
    const opened = async () => {
      await userEvent.click(toggle);
      const label = await within(document.body).findByText('Positioned');
      return label.closest<HTMLElement>('[data-od-component="positioner"]')!;
    };
    for (const time of ['first', 'next']) {
      await step(\`fades in when it opens: \${time} time\`, async () => {
        const positioned = await opened();
        // Opacity alone, over \`animation.duration.short\`.
        await expect(entranceOf(positioned)).toEqual(reduced ? null : {
          duration: '0.15s',
          properties: ['opacity'],
          from: '0'
        });
        // It is in its place from the first frame of the fade.
        await waitFor(() => expect(Math.abs(centreOf(positioned) - centreOf(toggle))).toBeLessThan(1));
        const placed = positioned.getBoundingClientRect().toJSON();
        // Measured while the fade still runs, not after it settles.
        if (!reduced) await expect(positioned.getAnimations().length).toBeGreaterThan(0);
        await Promise.all(positioned.getAnimations().map(({
          finished
        }) => finished));
        await expect(positioned.getBoundingClientRect().toJSON()).toEqual(placed);
        await expect(getComputedStyle(positioned).opacity).toBe('1');
        await userEvent.click(toggle);
        await waitFor(() => expect(within(document.body).queryByText('Positioned')).toBeNull());
        // Closed, it runs no animation, so the next open starts one.
        await expect(entranceOf(positioned)).toBeNull();
      });
    }
  }
}`,...f.parameters?.docs?.source},description:{story:`Each time it opens, what it holds fades in on its trigger; opacity only,
so it doesn't move while it does. Nothing animates for a reader who has
asked for less motion.`,...f.parameters?.docs?.description}}};const K=["Closed","Open","IllustrateAScroll","ResizeInteractionTest","EntranceInteractionTest"];export{y as Closed,f as EntranceInteractionTest,b as IllustrateAScroll,B as Open,u as ResizeInteractionTest,K as __namedExportsOrder,G as default};
