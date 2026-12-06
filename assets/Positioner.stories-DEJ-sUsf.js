import{r as m,e,B as p,i as b}from"./iframe-VLuEmVV3.js";import{B as u}from"./Button-Buk2dZAu.js";import{T as h}from"./Text-DgW6P3tK.js";import{E as o,P as a}from"./Positioner-BpMEzzSl.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-DqRmO4ul.js";import"./resolveResponsiveProps-Dg-__JCg.js";import"./ProgressSpinner-CBFs4HTD.js";import"./Portal-DH3SdGg9.js";import"./index-BUdZdFnn.js";import"./index-CDvSFNuL.js";const{expect:T,waitFor:E,within:w}=__STORYBOOK_MODULE_TEST__,F={title:"Layout/Positioner",component:a,parameters:{chromatic:{}},argTypes:{alignment:{options:Object.values(o),defaultValue:o.BOTTOM_LEFT,control:{type:"select"}},triggerOffset:{control:{type:"range",min:0,max:400}}}},l={args:{alignment:o.BOTTOM_LEFT,isOpen:!1,triggerOffset:12},render:r=>{const t=m.useRef(null);return e.createElement("div",null,e.createElement(u,{ref:t,size:"small"},"Open me"),e.createElement(a,{...r,triggerRef:t},e.createElement(p,{boxShadow:"1",backgroundColour:"white",borderRadius:"1",borderWidth:"1",borderColour:"gray",padding:"2"},e.createElement(h,{as:"p"},"Hello im from the consumer:"," ",b()?"999":Math.ceil(Math.random()*100)))))}},c={args:{alignment:o.BOTTOM_LEFT,isOpen:!0,triggerOffset:12},render:r=>{const t=m.useRef(null);return e.createElement("div",null,e.createElement(u,{ref:t,size:"small"},"Open me"),e.createElement(a,{...r,triggerRef:t},e.createElement(p,{boxShadow:"1",backgroundColour:"white",borderRadius:"1",borderWidth:"1",borderColour:"gray",padding:"2"},e.createElement(h,{as:"p"},"Hello im from the consumer:"," ",b()?"999":Math.ceil(Math.random()*100)))))}},d={args:{alignment:o.BOTTOM_LEFT,isOpen:!0,triggerOffset:12},render:r=>{const t=m.useRef(null);return e.createElement("div",{style:{height:"100%",width:"100%"}},e.createElement("div",{style:{height:"calc(100vh*5)",width:"calc(100vw*5)"}},e.createElement("div",{style:{paddingTop:"calc((100vh*5) / 2)",paddingLeft:"calc((100vw*5) / 2)"}},e.createElement(u,{ref:t,size:"small"},"I'm the trigger")),e.createElement(a,{...r,triggerRef:t},e.createElement(p,{boxShadow:"1",backgroundColour:"white",borderRadius:"1",borderWidth:"1",borderColour:"gray",padding:"2"},e.createElement(h,{as:"p"},"Hello im from the consumer:"," ",Math.ceil(Math.random()*100))))))},parameters:{chromatic:{disableSnapshot:!0}}},g=r=>{const{left:t,width:i}=r.getBoundingClientRect();return t+i/2},y={padding:"6rem"},n={name:"Interaction Test: resize",tags:["test","!autodocs","skip-themes"],parameters:{chromatic:{disableSnapshot:!0}},args:{alignment:o.BOTTOM,isOpen:!0,triggerOffset:12},render:r=>{const t=m.useRef(null);return e.createElement("div",{style:y},e.createElement(u,{ref:t,size:"small"},"Trigger"),e.createElement(a,{...r,triggerRef:t},e.createElement(p,{padding:"2"},e.createElement(h,{as:"p"},"Positioned"))))},play:async({canvasElement:r,step:t})=>{const[i]=w(r).getAllByRole("button",{name:"Trigger"}),[R]=await w(document.body).findAllByText("Positioned"),s=R.closest('[data-od-component="positioner"]'),f=()=>E(()=>T(Math.abs(g(s)-g(i))).toBeLessThan(1));await f(),await t("follows a trigger that widens",async()=>{const O=g(i);i.style.minInlineSize="20rem",await T(g(i)).not.toBe(O),await f()}),await t("stays centred when it widens itself",async()=>{const O=s.firstElementChild,B=s.getBoundingClientRect().width;O.style.minInlineSize="30rem",await T(s.getBoundingClientRect().width).not.toBe(B),await f()})}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source},description:{story:`Stays on its trigger when the trigger or the positioned element changes
size without a render, as a label does once its web font has loaded. The
play function resizes each one directly and expects the positioned element
centred under the trigger again.`,...n.parameters?.docs?.description}}};const k=["Closed","Open","IllustrateAScroll","ResizeInteractionTest"];export{l as Closed,d as IllustrateAScroll,c as Open,n as ResizeInteractionTest,k as __namedExportsOrder,F as default};
