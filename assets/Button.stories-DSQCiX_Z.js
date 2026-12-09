import{e,O as $,H as L,B as A,r as F}from"./iframe-CUFOCTfl.js";import{F as j}from"./Field-CIRmZVkH.js";import{F as T}from"./FlexInline-BIbhdCPS.js";import{F as u}from"./FlexStack-Czs3BUlC.js";import{I as l}from"./Icon-mZE1044T.js";import{E as N}from"./Positioner-CQgMVlCS.js";import{T as g}from"./Text-BI7wbXGG.js";import{T as K}from"./TextAreaInput-CJjSf6LE.js";import{T as _}from"./Tooltip-DMUfkG33.js";import{B as n}from"./Button-Hc_wV5o3.js";import{I as U}from"./ArrowLeftIcon-BH-qRQNr.js";import{I as d}from"./UserSquareIcon-C2wGADUM.js";import{I as M}from"./MicrophoneIcon-B6ogapZT.js";import"./preload-helper-PPVm8Dsz.js";import"./flex-CRfLlfDS.js";/* empty css                             *//* empty css                            */import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            *//* empty css                              *//* empty css                                  */import"./Portal-BO-NitSQ.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";import"./withEnhancedInput-D8MdJSZG.js";import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";/* empty css                                   */import"./withEnhancedInput.css-D-1x0f2l.js";/* empty css                                         */import"./Tooltip.css-DEcXXaBg.js";/* empty css                               */import"./useTooltip-EmwIvKTY.js";import"./Button.css-0fiVQ-zZ.js";const{expect:c,fn:Y,userEvent:R,waitFor:Z,within:q}=__STORYBOOK_MODULE_TEST__,_e={title:"Primitives/Buttons",tags:["polymorphic"],component:n,args:{as:"button",appearance:void 0,variant:"secondary",size:"medium",minimal:!1,outlined:!1,rounded:!1,isFullWidth:!1,isLoading:!1,disabled:!1,withDoubleClicks:!1,children:void 0,localeText:void 0,testId:"storybook-button",onClick:Y()},argTypes:{as:{options:["button","a"]},appearance:{options:[void 0,"solid","outlined","ghost"],control:{type:"select"}}}},x={args:{children:"Login"}},h={args:{children:e.createElement(e.Fragment,null,e.createElement(l,{icon:U}),"Change car"),size:"xsmall",rounded:!0}},E=({children:r,onClick:o,outlined:s,variant:i})=>e.createElement(e.Fragment,null,["medium","small"].map(t=>{const a={children:r,onClick:o,outlined:s,size:t,variant:i};return e.createElement(e.Fragment,null,e.createElement(A,{textAlign:"right",style:{textTransform:"capitalize"}},t),e.createElement(T,{gap:"3"},e.createElement(n,{...a},"Login"),e.createElement(n,{...a},e.createElement(l,{icon:d}),"Login"),e.createElement(n,{...a,"aria-label":"login"},e.createElement(l,{icon:d})),e.createElement(n,{rounded:!0,...a,"aria-label":"login"},e.createElement(l,{icon:d})),e.createElement(n,{isLoading:!0,...a},"A very very very long button Label"),e.createElement(n,{disabled:!0,...a},"Login")),e.createElement("div",null,e.createElement(n,{isFullWidth:!0,...a},"Full Width")),e.createElement(T,{gap:"3"},e.createElement(n,{minimal:!0,...a},"Login"),e.createElement(n,{minimal:!0,...a},e.createElement(l,{icon:d}),"Login"),e.createElement(n,{minimal:!0,...a,"aria-label":"login"},e.createElement(l,{icon:d})),e.createElement(n,{minimal:!0,rounded:!0,...a},"1"),e.createElement(n,{minimal:!0,rounded:!0,...a,"aria-label":"login"},e.createElement(l,{icon:d}),"1"),e.createElement(n,{minimal:!0,rounded:!0,...a,"aria-label":"login"},e.createElement(l,{icon:d})),e.createElement(n,{minimal:!0,isLoading:!0,...a},"Login"),e.createElement(n,{minimal:!0,disabled:!0,...a},"Login")))})),m={decorators:[r=>e.createElement("div",{style:{display:"grid",gridGap:"12px",gridAutoFlow:"row dense"}},e.createElement(r,null))],args:{variant:"primary"},render:E},k={decorators:m.decorators,args:{variant:"secondary"},render:E},I={decorators:m.decorators,args:{variant:"information"},render:E},P={decorators:m.decorators,args:{variant:"warning"},render:E},C={decorators:m.decorators,args:{variant:"success"},render:E},y={decorators:m.decorators,args:{variant:"primary",outlined:!0},render:E},W=[{label:"Primary solid",variant:"primary",appearance:"solid"},{label:"Primary outlined",variant:"primary",appearance:"outlined"},{label:"Critical solid",variant:"danger",appearance:"solid"},{label:"Critical outlined",variant:"danger",appearance:"outlined"},{label:"Secondary outlined",variant:"secondary",appearance:"outlined"},{label:"Secondary ghost",variant:"secondary",appearance:"ghost"}],J=["medium","small","xsmall"],O=[{label:"Default",props:{}},{label:"Hover",props:{as:e.createElement("button",{"data-hover":""})}},{label:"Pressed",props:{as:e.createElement("button",{"data-pressed":""})}},{label:"Disabled",props:{disabled:!0}},{label:"Loading",props:{isLoading:!0}},{label:"Rounded",props:{rounded:!0}},{label:"Icon only",props:{"aria-label":"Account"},iconOnly:!0}],Q={display:"grid",gridTemplateColumns:`max-content repeat(${O.length}, max-content)`,gap:"12px 16px",alignItems:"center"},z=({rows:r})=>e.createElement(u,{gap:"6"},r.map(({label:o,variant:s,appearance:i})=>e.createElement(u,{gap:"3",key:o},e.createElement(L,{as:"h3",size:"4"},o),e.createElement("div",{style:Q},e.createElement("span",null),O.map(t=>e.createElement(g,{size:"2",colour:"light",key:t.label},t.label)),J.map(t=>e.createElement(e.Fragment,{key:t},e.createElement(g,{size:"2",colour:"light"},t),O.map(a=>e.createElement(n,{key:a.label,appearance:i,size:t,variant:s,withDoubleClicks:!0,...a.props},a.iconOnly?e.createElement(l,{icon:d}):e.createElement(e.Fragment,null,e.createElement(l,{icon:d}),"Button"))))))))),v={parameters:{controls:{disable:!0}},render:()=>e.createElement(z,{rows:W})},V=[{name:"No branding"},{name:"Dark brand, white label",overrides:{primaryBackground:"#6d39a8"}},{name:"Light brand, dark label",overrides:{primaryBackground:"#e5bc01"}}],w={parameters:{controls:{disable:!0}},render:()=>e.createElement(u,{gap:"8"},V.map(({name:r,overrides:o})=>e.createElement($,{colorOverrides:o,key:r},e.createElement(u,{gap:"3"},e.createElement(L,{as:"h2",size:"5"},r),e.createElement(z,{rows:W.slice(0,2)})))))},p="aria-pressed",b="Dictate",X=600,ee={listening:"Listening…",processing:"Transcribing…"},te="Dictate instead of typing",G=({initialState:r="idle",onClick:o,onStateChange:s})=>{const[i,t]=F.useState(r),a=i==="listening";return F.useEffect(()=>{if(s?.(i),i!=="processing")return;const D=setTimeout(()=>t("idle"),X);return()=>clearTimeout(D)},[s,i]),e.createElement(_,{label:b,alignment:N.TOP},e.createElement(n,{"aria-label":b,"aria-pressed":a,isLoading:i==="processing",variant:a?"primary":"secondary",withDoubleClicks:!0,onClick:D=>{o?.(D),t(a?"processing":"listening")}},e.createElement(l,{icon:M})))},ae=[{name:"Off",detail:"Not pressed: aria-pressed is false and the variant is secondary.",props:{[p]:!1}},{name:"On",detail:"Pressed: aria-pressed is true and the variant is primary.",props:{[p]:!0,variant:"primary"}},{name:"Working",detail:"Busy: isLoading is set, so a spinner replaces the icon and the button can’t be pressed.",props:{[p]:!1,isLoading:!0}},{name:"Unavailable",detail:"Can’t be used here: disabled is set, and the tooltip says why.",tooltip:"Dictation isn’t available in this browser",props:{[p]:!1,disabled:!0}}],S={parameters:{controls:{disable:!0}},render:()=>e.createElement(A,{maxWidth:"small"},e.createElement(u,{gap:"4"},ae.map(({name:r,detail:o,tooltip:s,props:i})=>e.createElement(T,{key:r,gap:"4",justify:"start",noWrap:!0},e.createElement(A,{flexShrink:"0"},e.createElement(_,{label:s??b,alignment:N.TOP,wrapper:!!(i.disabled||i.isLoading)},e.createElement(n,{"aria-label":b,withDoubleClicks:!0,...i},e.createElement(l,{icon:M})))),e.createElement(u,{gap:"1"},e.createElement(g,{weight:"semiBold",color:"primary"},r),e.createElement(g,{size:"3",color:"secondary"},o))))))},H="toggle-in-a-form-note",re=({onClick:r})=>{const[o,s]=F.useState("listening");return e.createElement(A,{maxWidth:"small",padding:"5",borderColor:"default",borderWidth:"1",borderRadius:"md",backgroundColor:"default"},e.createElement(u,{gap:"5"},e.createElement(L,{as:"h3",size:"5"},"Add a note"),e.createElement(u,{gap:"3"},e.createElement(j,{label:"Note for the mechanic",htmlFor:H},e.createElement(K,{id:H,name:"note",placeholder:"",notch:!1,value:"There's a grinding noise from the front left wheel when braking at low speed"})),e.createElement(T,{gap:"3",justify:"center",noWrap:!0},e.createElement(G,{initialState:"listening",onClick:r,onStateChange:s}),o==="idle"&&e.createElement(g,{size:"3",color:"secondary"},te),e.createElement("div",{role:"status"},o!=="idle"&&e.createElement(g,{size:"3",color:"secondary"},ee[o])))),e.createElement(T,{align:"end"},e.createElement(n,null,"Save note"))))},f={parameters:{controls:{disable:!0}},render:({onClick:r})=>e.createElement(re,{onClick:r})},B={tags:["test","!autodocs","skip-themes"],parameters:{controls:{disable:!0}},render:({onClick:r})=>e.createElement(A,{paddingTop:"9"},e.createElement(G,{onClick:r})),play:async({args:r,canvasElement:o,step:s})=>{const t=q(o).getAllByRole("button")[0];await s("Idle: not pressed",async()=>{await c(t).toHaveAccessibleName(b),await c(t).toHaveAttribute(p,"false")}),await s("Press to start listening",async()=>{await R.click(t),await c(r.onClick).toHaveBeenCalledTimes(1),await c(t).toHaveAttribute(p,"true")}),await s("Press again to stop listening",async()=>{await R.click(t),await c(r.onClick).toHaveBeenCalledTimes(2),await c(t).toHaveAttribute(p,"false"),await c(t).toHaveAttribute("data-loading"),await c(t).toBeDisabled()}),await s("Returns to idle after processing",async()=>{await Z(()=>c(t).not.toHaveAttribute("data-loading"),{timeout:3e3}),await c(t).toHaveAccessibleName(b),await c(t).toHaveAttribute(p,"false")})}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Login'
  }
}`,...x.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
                <Icon icon={ArrowLeftIcon} />
                Change car
            </>,
    size: 'xsmall',
    rounded: true
  }
}`,...h.parameters?.docs?.source},description:{story:"Example of a the extra small rounded button with a back arrow icon",...h.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'secondary'
  },
  render: TemplateMulti
}`,...k.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'information'
  },
  render: TemplateMulti
}`,...I.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'warning'
  },
  render: TemplateMulti
}`,...P.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'success'
  },
  render: TemplateMulti
}`,...C.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: PrimarySet.decorators,
  args: {
    variant: 'primary',
    outlined: true
  },
  render: TemplateMulti
}`,...y.parameters?.docs?.source},description:{story:"The outlined primary button — transparent fill, brand border, brand label.\n\nIts colours come from the `color.button.primary.outlined.*` tokens, which a\ntenant re-brands at runtime through `OverdriveProvider`'s `colorOverrides`.\nThe `minimal` rows below show `minimal` correctly winning over `outlined`.",...y.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <AppearanceMatrix rows={APPEARANCES} />
}`,...v.parameters?.docs?.source},description:{story:"The 2026 design, opted into with `appearance`: every combination the design\ndraws, at every size, in every state.\n\nColour comes from the `color.button.*` tokens. Medium stays 48px so it\nlines up with inputs; small is 36px and xsmall 28px. Disabled keeps the\nsame 30% fade as the established buttons. Every story above leaves\n`appearance` unset and is unaffected.",...v.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <FlexStack gap="8">
            {APPEARANCE_BRANDS.map(({
      name,
      overrides
    }) => <OverdriveProvider colorOverrides={overrides} key={name}>
                    <FlexStack gap="3">
                        <Heading as="h2" size="5">
                            {name}
                        </Heading>
                        <AppearanceMatrix rows={APPEARANCES.slice(0, 2)} />
                    </FlexStack>
                </OverdriveProvider>)}
        </FlexStack>
}`,...w.parameters?.docs?.source},description:{story:"A tenant brand reaches the primary rows through `OverdriveProvider`'s\n`colorOverrides`; critical and secondary are fixed by design. The label is\nderived for contrast against the brand, hover and pressed deepen from it\nonly as far as the label still reads at 4.5:1, and the loading spinner\ntakes the label colour.",...w.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:"A toggle button is a `Button` with `aria-pressed`: one action that stays\non, such as dictation or mute. To pick one of several options use\n`ToggleButtons`, and for a filter use `FilterChip`.\n\n`Button` draws no pressed style of its own, so change `variant` with the\nstate: `secondary` when off and `primary` when on. `isLoading` covers the\nwait after a press and `disabled` the case where the feature can't be used.\n\nKeep the name the same whether pressed or not; only the pressed state\nchanges. While `isLoading`, Button's own loading label takes over. An\nicon-only toggle needs an `aria-label`, and a `Tooltip` to show that name\nto people who can see the button. On a disabled toggle the tooltip says why\nit can't be used.",...S.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: ({
    onClick
  }) => <DictatedNote onClick={onClick} />
}`,...f.parameters?.docs?.source},description:{story:`The toggle in use: dictating a note. It starts on, so the pressed state
shows under the field, and the text next to it says what the toggle is
doing. Press it to stop; it works for a moment, then goes back
to off.

A pressed toggle borrows the \`primary\` look. Keep text beside it that says
what is on, so it can't be taken for the form's main action.`,...f.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};const Me=["Standard","ExtraSmall","PrimarySet","SecondarySet","InformationSet","WarningSet","SuccessSet","PrimaryOutlinedSet","Appearances","AppearancesBranded","ToggleStates","ToggleInAForm","ToggleInteractionTest"];export{v as Appearances,w as AppearancesBranded,h as ExtraSmall,I as InformationSet,y as PrimaryOutlinedSet,m as PrimarySet,k as SecondarySet,x as Standard,C as SuccessSet,f as ToggleInAForm,B as ToggleInteractionTest,S as ToggleStates,P as WarningSet,Me as __namedExportsOrder,_e as default};
