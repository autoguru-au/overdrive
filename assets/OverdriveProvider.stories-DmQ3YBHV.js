import{A as d,O as m,e,S as s}from"./iframe-CUFOCTfl.js";import{B as a}from"./Button-Hc_wV5o3.js";import{F as i}from"./FlexInline-BIbhdCPS.js";import{S as c}from"./Switch-k3EY4sxD.js";import{C as l}from"./CheckBox-scrs_oR5.js";import{T as p}from"./TextLink-BYKKBUkJ.js";import{T as u}from"./Text-BI7wbXGG.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              *//* empty css                            */import"./flex-CRfLlfDS.js";import"./useToggleState-BOTyPPcd.js";import"./usePress-CzJCXLD5.js";import"./mergeProps-CdFIHisz.js";import"./useEffectEvent-HnLQ4evK.js";import"./useGlobalListeners-9yDCPvKc.js";import"./index-CNYtoJSh.js";import"./index-DVY-WYy-.js";import"./useFormReset-6re-Oqmc.js";import"./useFormValidationState-DDN1bA4U.js";import"./useControlledState-D_NPN5R-.js";import"./useFocusRing-BKdk-EOE.js";import"./useFocusWithin-BPVE8nSZ.js";import"./useHover-CqYmIg9U.js";/* empty css                              */import"./VisuallyHidden-CHZLZZkB.js";/* empty css                                      */import"./CheckableBase-XJ8xQihJ.js";/* empty css                                     *//* empty css                                */import"./MinusIcon-DDwM5DgM.js";import"./CheckIcon-GUoxzv1O.js";import"./TextLink.css-tw8OpTty.js";const $={title:"Utility/OverdriveProvider",component:m,render:n=>e.createElement(m,{...n},e.createElement(i,{gap:"4"},e.createElement(a,{variant:"primary"},"Primary Button"),e.createElement(a,{variant:"secondary"},"Secondary Button")))},r={},t={args:{theme:d,colorOverrides:{primaryBackground:"#6d39a8",primaryForeground:"#ffffff"}}},o={args:{theme:d,colorOverrides:{primaryBackground:"#6d39a8",primaryForeground:"#ffffff",linkColor:"#6d39a8"}},render:n=>e.createElement(m,{...n},e.createElement(s,{space:"4"},e.createElement(i,{gap:"4"},e.createElement(a,{variant:"primary"},"Primary Button"),e.createElement(a,{variant:"primary",outlined:!0},"Outlined Button"),e.createElement(a,{variant:"secondary"},"Secondary Button")),e.createElement(i,{gap:"4"},e.createElement(c,{isSelected:!0},"Switch, on"),e.createElement(l,{checked:!0,value:"branded"},"Checked")),e.createElement(i,{gap:"4"},e.createElement(p,{href:"#branded"},"A branded link"),e.createElement(u,{colour:"primary"},'Text colour="primary"'))))};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source},description:{story:"Uses the default base theme",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    theme: flatRed,
    colorOverrides: {
      primaryBackground: '#6d39a8',
      primaryForeground: '#ffffff'
    }
  }
}`,...t.parameters?.docs?.source},description:{story:"Example configured similar to overrides for Merchant Finder use the flat red theme and custom colour overrides.",...t.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    theme: flatRed,
    colorOverrides: {
      primaryBackground: '#6d39a8',
      primaryForeground: '#ffffff',
      linkColor: '#6d39a8'
    }
  },
  render: args => <OverdriveProvider {...args}>
            <Stack space="4">
                <FlexInline gap="4">
                    <Button variant="primary">Primary Button</Button>
                    <Button variant="primary" outlined>
                        Outlined Button
                    </Button>
                    <Button variant="secondary">Secondary Button</Button>
                </FlexInline>
                <FlexInline gap="4">
                    <Switch isSelected>Switch, on</Switch>
                    <CheckBox checked value="branded">
                        Checked
                    </CheckBox>
                </FlexInline>
                <FlexInline gap="4">
                    <TextLink href="#branded">A branded link</TextLink>
                    <Text colour="primary">
                        Text colour=&quot;primary&quot;
                    </Text>
                </FlexInline>
            </Stack>
        </OverdriveProvider>
}`,...o.parameters?.docs?.source},description:{story:'Everything a brand colour reaches once `linkColor` is opted into as well.\n\n`primaryBackground` alone brands the solid and outlined buttons, the\nselection controls and `<Text colour="primary">`. It deliberately leaves\nlinks and focus rings alone — that colour was chosen as a fill behind white\ntext and is often illegible as link text — so branding those is a separate,\nexplicit `linkColor`. Compare the link here with `WithColorOverrides` above,\nwhere it stays the theme\'s own colour.',...o.parameters?.docs?.description}}};const ee=["Standard","WithColorOverrides","WithBrandedLinks"];export{r as Standard,o as WithBrandedLinks,t as WithColorOverrides,ee as __namedExportsOrder,$ as default};
