import{e,B as y,r as D,H as R}from"./iframe-4ySu__hK.js";import{F as W}from"./Field-DpLulfnT.js";import{F as f}from"./FlexInline-WYUWrIUM.js";import{F as I}from"./FlexStack-D-EsagPo.js";import{I as c}from"./Icon-BMneHP-C.js";import{E as P}from"./Positioner-f2oLPXnk.js";import{T as C}from"./Text-FkWMH2G_.js";import{T as N}from"./TextAreaInput-CNsXjurq.js";import{T as H}from"./Tooltip-W5hmHzGb.js";import{B as a}from"./Button-BIWkgtyo.js";import{I as M}from"./ArrowLeftIcon-BhvQnm-E.js";import{I as p}from"./UserSquareIcon-u4Y2fVKa.js";import{I as O}from"./MicrophoneIcon-py7jk0af.js";import"./preload-helper-PPVm8Dsz.js";import"./flex-BQZzE3Kn.js";import"./resolveResponsiveProps-CxhLSyfB.js";import"./Portal-JX_chZ7l.js";import"./index-B8WHU9Wr.js";import"./index-Bp5iCRkX.js";import"./withEnhancedInput-cgY_5zqB.js";import"./ProgressSpinner-BdjAlIIv.js";import"./withEnhancedInput.css-BlU7l0Xx.js";import"./Tooltip.css-iiatLBcN.js";import"./useTooltip-CzDbM_bR.js";const{expect:l,fn:z,userEvent:F,waitFor:G,within:j}=__STORYBOOK_MODULE_TEST__,ye={title:"Primitives/Buttons",tags:["polymorphic"],component:a,args:{as:"button",variant:"secondary",size:"medium",minimal:!1,outlined:!1,rounded:!1,isFullWidth:!1,isLoading:!1,disabled:!1,withDoubleClicks:!1,children:void 0,localeText:void 0,testId:"storybook-button",onClick:z()},argTypes:{as:{options:["button","a"]}}},T={args:{children:"Login"}},b={args:{children:e.createElement(e.Fragment,null,e.createElement(c,{icon:M}),"Change car"),size:"xsmall",rounded:!0}},g=({children:r,onClick:i,outlined:o,variant:s})=>e.createElement(e.Fragment,null,["medium","small"].map(n=>{const t={children:r,onClick:i,outlined:o,size:n,variant:s};return e.createElement(e.Fragment,null,e.createElement(y,{textAlign:"right",style:{textTransform:"capitalize"}},n),e.createElement(f,{gap:"3"},e.createElement(a,{...t},"Login"),e.createElement(a,{...t},e.createElement(c,{icon:p}),"Login"),e.createElement(a,{...t,"aria-label":"login"},e.createElement(c,{icon:p})),e.createElement(a,{rounded:!0,...t,"aria-label":"login"},e.createElement(c,{icon:p})),e.createElement(a,{isLoading:!0,...t},"A very very very long button Label"),e.createElement(a,{disabled:!0,...t},"Login")),e.createElement("div",null,e.createElement(a,{isFullWidth:!0,...t},"Full Width")),e.createElement(f,{gap:"3"},e.createElement(a,{minimal:!0,...t},"Login"),e.createElement(a,{minimal:!0,...t},e.createElement(c,{icon:p}),"Login"),e.createElement(a,{minimal:!0,...t,"aria-label":"login"},e.createElement(c,{icon:p})),e.createElement(a,{minimal:!0,rounded:!0,...t},"1"),e.createElement(a,{minimal:!0,rounded:!0,...t,"aria-label":"login"},e.createElement(c,{icon:p}),"1"),e.createElement(a,{minimal:!0,rounded:!0,...t,"aria-label":"login"},e.createElement(c,{icon:p})),e.createElement(a,{minimal:!0,isLoading:!0,...t},"Login"),e.createElement(a,{minimal:!0,disabled:!0,...t},"Login")))})),d={decorators:[r=>e.createElement("div",{style:{display:"grid",gridGap:"12px",gridAutoFlow:"row dense"}},e.createElement(r,null))],args:{variant:"primary"},render:g},S={decorators:d.decorators,args:{variant:"secondary"},render:g},v={decorators:d.decorators,args:{variant:"information"},render:g},x={decorators:d.decorators,args:{variant:"warning"},render:g},A={decorators:d.decorators,args:{variant:"success"},render:g},h={decorators:d.decorators,args:{variant:"primary",outlined:!0},render:g},m="aria-pressed",u="Dictate",K=600,U={listening:"Listening…",processing:"Transcribing…"},$="Dictate instead of typing",_=({initialState:r="idle",onClick:i,onStateChange:o})=>{const[s,n]=D.useState(r),t=s==="listening";return D.useEffect(()=>{if(o?.(s),s!=="processing")return;const B=setTimeout(()=>n("idle"),K);return()=>clearTimeout(B)},[o,s]),e.createElement(H,{label:u,alignment:P.TOP},e.createElement(a,{"aria-label":u,"aria-pressed":t,isLoading:s==="processing",variant:t?"primary":"secondary",withDoubleClicks:!0,onClick:B=>{i?.(B),n(t?"processing":"listening")}},e.createElement(c,{icon:O})))},Y=[{name:"Off",detail:"Not pressed: aria-pressed is false and the variant is secondary.",props:{[m]:!1}},{name:"On",detail:"Pressed: aria-pressed is true and the variant is primary.",props:{[m]:!0,variant:"primary"}},{name:"Working",detail:"Busy: isLoading is set, so a spinner replaces the icon and the button can’t be pressed.",props:{[m]:!1,isLoading:!0}},{name:"Unavailable",detail:"Can’t be used here: disabled is set, and the tooltip says why.",tooltip:"Dictation isn’t available in this browser",props:{[m]:!1,disabled:!0}}],E={parameters:{controls:{disable:!0}},render:()=>e.createElement(y,{maxWidth:"small"},e.createElement(I,{gap:"4"},Y.map(({name:r,detail:i,tooltip:o,props:s})=>e.createElement(f,{key:r,gap:"4",justify:"start",noWrap:!0},e.createElement(y,{flexShrink:"0"},e.createElement(H,{label:o??u,alignment:P.TOP,wrapper:!!(s.disabled||s.isLoading)},e.createElement(a,{"aria-label":u,withDoubleClicks:!0,...s},e.createElement(c,{icon:O})))),e.createElement(I,{gap:"1"},e.createElement(C,{weight:"semiBold",color:"primary"},r),e.createElement(C,{size:"3",color:"secondary"},i))))))},L="toggle-in-a-form-note",q=({onClick:r})=>{const[i,o]=D.useState("listening");return e.createElement(y,{maxWidth:"small",padding:"5",borderColor:"default",borderWidth:"1",borderRadius:"md",backgroundColor:"default"},e.createElement(I,{gap:"5"},e.createElement(R,{as:"h3",size:"5"},"Add a note"),e.createElement(I,{gap:"3"},e.createElement(W,{label:"Note for the mechanic",htmlFor:L},e.createElement(N,{id:L,name:"note",placeholder:"",notch:!1,value:"There's a grinding noise from the front left wheel when braking at low speed"})),e.createElement(f,{gap:"3",justify:"center",noWrap:!0},e.createElement(_,{initialState:"listening",onClick:r,onStateChange:o}),i==="idle"&&e.createElement(C,{size:"3",color:"secondary"},$),e.createElement("div",{role:"status"},i!=="idle"&&e.createElement(C,{size:"3",color:"secondary"},U[i])))),e.createElement(f,{align:"end"},e.createElement(a,null,"Save note"))))},w={parameters:{controls:{disable:!0}},render:({onClick:r})=>e.createElement(q,{onClick:r})},k={tags:["test","!autodocs","skip-themes"],parameters:{controls:{disable:!0}},render:({onClick:r})=>e.createElement(y,{paddingTop:"9"},e.createElement(_,{onClick:r})),play:async({args:r,canvasElement:i,step:o})=>{const n=j(i).getAllByRole("button")[0];await o("Idle: not pressed",async()=>{await l(n).toHaveAccessibleName(u),await l(n).toHaveAttribute(m,"false")}),await o("Press to start listening",async()=>{await F.click(n),await l(r.onClick).toHaveBeenCalledTimes(1),await l(n).toHaveAttribute(m,"true")}),await o("Press again to stop listening",async()=>{await F.click(n),await l(r.onClick).toHaveBeenCalledTimes(2),await l(n).toHaveAttribute(m,"false"),await l(n).toHaveAttribute("data-loading"),await l(n).toBeDisabled()}),await o("Returns to idle after processing",async()=>{await G(()=>l(n).not.toHaveAttribute("data-loading"),{timeout:3e3}),await l(n).toHaveAccessibleName(u),await l(n).toHaveAttribute(m,"false")})}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Login'
  }
}`,...T.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <Icon icon={ArrowLeftIcon} />
                Change car
            </>,
    size: 'xsmall',
    rounded: true
  }
}`,...b.parameters?.docs?.source},description:{story:"Example of a the extra small rounded button with a back arrow icon",...b.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    display: 'grid',
    gridGap: '12px',
    gridAutoFlow: 'row dense'
  }}>
                <Story />
            </div>],
  args: {
    variant: 'primary'
  },
  render: TemplateMulti
}`,...d.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'secondary'
  },
  render: TemplateMulti
}`,...S.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'information'
  },
  render: TemplateMulti
}`,...v.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'warning'
  },
  render: TemplateMulti
}`,...x.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'success'
  },
  render: TemplateMulti
}`,...A.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'primary',
    outlined: true
  },
  render: TemplateMulti
}`,...h.parameters?.docs?.source},description:{story:"The outlined primary button — transparent fill, brand border, brand label.\n\nIts colours come from the `color.button.primary.outlined.*` tokens, which a\ntenant re-brands at runtime through `OverdriveProvider`'s `colorOverrides`.\nThe `minimal` rows below show `minimal` correctly winning over `outlined`.",...h.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Box maxWidth="small">
            <FlexStack gap="4">
                {TOGGLE_STATES.map(({
        name,
        detail,
        tooltip,
        props
      }) => <FlexInline key={name} gap="4" justify="start" noWrap>
                        {/* the button keeps its size beside long text */}
                        <Box flexShrink="0">
                            <Tooltip label={tooltip ?? DICTATE} alignment={EAlignment.TOP}
          // a button that can't be pressed takes no hover or focus
          wrapper={Boolean(props.disabled || props.isLoading)}>
                                <Button aria-label={DICTATE} withDoubleClicks {...props}>
                                    <Icon icon={MicrophoneIcon} />
                                </Button>
                            </Tooltip>
                        </Box>
                        <FlexStack gap="1">
                            <Text weight="semiBold" color="primary">
                                {name}
                            </Text>
                            <Text size="3" color="secondary">
                                {detail}
                            </Text>
                        </FlexStack>
                    </FlexInline>)}
            </FlexStack>
        </Box>
}`,...E.parameters?.docs?.source},description:{story:"A toggle button is a `Button` with `aria-pressed`: one action that stays\non, such as dictation or mute. To pick one of several options use\n`ToggleButtons`, and for a filter use `FilterChip`.\n\n`Button` draws no pressed style of its own, so change `variant` with the\nstate: `secondary` when off and `primary` when on. `isLoading` covers the\nwait after a press and `disabled` the case where the feature can't be used.\n\nKeep the name the same whether pressed or not; only the pressed state\nchanges. While `isLoading`, Button's own loading label takes over. An\nicon-only toggle needs an `aria-label`, and a `Tooltip` to show that name\nto people who can see the button. On a disabled toggle the tooltip says why\nit can't be used.",...E.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: ({
    onClick
  }) => <DictatedNote onClick={onClick} />
}`,...w.parameters?.docs?.source},description:{story:`The toggle in use: dictating a note. It starts on, so the pressed state
shows under the field, and the text next to it says what the toggle is
doing. Press it to stop; it works for a moment, then goes back
to off.

A pressed toggle borrows the \`primary\` look. Keep text beside it that says
what is on, so it can't be taken for the form's main action.`,...w.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  tags: ['test', '!autodocs', 'skip-themes'],
  parameters: {
    controls: {
      disable: true
    }
  },
  render: ({
    onClick
  }) =>
  // room above the toggle for its tooltip
  <Box paddingTop="9">
            <DictationToggle onClick={onClick} />
        </Box>,
  play: async ({
    args,
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getAllByRole('button')[0];
    await step('Idle: not pressed', async () => {
      await expect(button).toHaveAccessibleName(DICTATE);
      await expect(button).toHaveAttribute(ARIA_PRESSED, 'false');
    });
    await step('Press to start listening', async () => {
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
      await expect(button).toHaveAttribute(ARIA_PRESSED, 'true');
    });
    await step('Press again to stop listening', async () => {
      await userEvent.click(button);
      await expect(args.onClick).toHaveBeenCalledTimes(2);
      await expect(button).toHaveAttribute(ARIA_PRESSED, 'false');
      await expect(button).toHaveAttribute('data-loading');
      await expect(button).toBeDisabled();
    });
    await step('Returns to idle after processing', async () => {
      await waitFor(() => expect(button).not.toHaveAttribute('data-loading'), {
        timeout: 3000
      });
      await expect(button).toHaveAccessibleName(DICTATE);
      await expect(button).toHaveAttribute(ARIA_PRESSED, 'false');
    });
  }
}`,...k.parameters?.docs?.source}}};const fe=["Standard","ExtraSmall","PrimarySet","SecondarySet","InformationSet","WarningSet","SuccessSet","PrimaryOutlinedSet","ToggleStates","ToggleInAForm","ToggleInteractionTest"];export{b as ExtraSmall,v as InformationSet,h as PrimaryOutlinedSet,d as PrimarySet,S as SecondarySet,T as Standard,A as SuccessSet,w as ToggleInAForm,k as ToggleInteractionTest,E as ToggleStates,x as WarningSet,fe as __namedExportsOrder,ye as default};
