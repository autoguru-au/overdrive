import{z as s,O as d,e,S as c}from"./iframe-VLuEmVV3.js";import{B as a}from"./Button-Buk2dZAu.js";import{F as n}from"./FlexInline-CDVvGY8B.js";import{S as m}from"./Switch-CQ3vbqG2.js";import{C as l}from"./CheckBox-XMJTkTDw.js";import{T as p}from"./TextLink-FyX0rIf_.js";import{T as u}from"./Text-DgW6P3tK.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-DqRmO4ul.js";import"./resolveResponsiveProps-Dg-__JCg.js";import"./ProgressSpinner-CBFs4HTD.js";import"./flex-Lc4JCFEW.js";import"./useToggleState-DbTd2K6r.js";import"./usePress-CHJp-sGx.js";import"./useEffectEvent-CLwa47AB.js";import"./useControlledState-D-PCBTMD.js";import"./index-BUdZdFnn.js";import"./index-CDvSFNuL.js";import"./useFormReset-CxPlQjTv.js";import"./useFormValidationState-D6B997t_.js";import"./useFocusRing-hQKBoGbG.js";import"./useFocusWithin-DJhLpCbZ.js";import"./useHover-BoqsbKOX.js";import"./VisuallyHidden-Dz5_uvZc.js";import"./CheckableBase-soj3i3pJ.js";import"./MinusIcon-pTYYnRvl.js";import"./CheckIcon-mngERwbF.js";import"./TextLink.css-C8LqJEON.js";const D={title:"Utility/OverdriveProvider",component:d,render:i=>e.createElement(d,{...i},e.createElement(n,{gap:"4"},e.createElement(a,{variant:"primary"},"Primary Button"),e.createElement(a,{variant:"secondary"},"Secondary Button")))},r={},t={args:{theme:s,colorOverrides:{primaryBackground:"#6d39a8",primaryForeground:"#ffffff"}}},o={args:{theme:s,colorOverrides:{primaryBackground:"#6d39a8",primaryForeground:"#ffffff",linkColor:"#6d39a8"}},render:i=>e.createElement(d,{...i},e.createElement(c,{space:"4"},e.createElement(n,{gap:"4"},e.createElement(a,{variant:"primary"},"Primary Button"),e.createElement(a,{variant:"primary",outlined:!0},"Outlined Button"),e.createElement(a,{variant:"secondary"},"Secondary Button")),e.createElement(n,{gap:"4"},e.createElement(m,{isSelected:!0},"Switch, on"),e.createElement(l,{checked:!0,value:"branded"},"Checked")),e.createElement(n,{gap:"4"},e.createElement(p,{href:"#branded"},"A branded link"),e.createElement(u,{colour:"primary"},'Text colour="primary"'))))};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source},description:{story:"Uses the default base theme",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source},description:{story:'Everything a brand colour reaches once `linkColor` is opted into as well.\n\n`primaryBackground` alone brands the solid and outlined buttons, the\nselection controls and `<Text colour="primary">`. It deliberately leaves\nlinks and focus rings alone — that colour was chosen as a fill behind white\ntext and is often illegible as link text — so branding those is a separate,\nexplicit `linkColor`. Compare the link here with `WithColorOverrides` above,\nwhere it stays the theme\'s own colour.',...o.parameters?.docs?.description}}};const G=["Standard","WithColorOverrides","WithBrandedLinks"];export{r as Standard,o as WithBrandedLinks,t as WithColorOverrides,G as __namedExportsOrder,D as default};
