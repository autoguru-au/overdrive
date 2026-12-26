import{A as x,O as h,C as u,D as F,E as R,e,S as f,r as T,B as p}from"./iframe-BSHJ0V8d.js";import{f as k}from"./focusOutline.css-CTsXXExM.js";import{B as d}from"./Button-MYhRsuBU.js";import{F as g}from"./FlexInline-Db3wEEKd.js";import{S as I}from"./Switch-BEdN4b-o.js";import{C as $}from"./CheckBox-D_7xOSEe.js";import{T as L}from"./TextLink-Be4LUPVO.js";import{T as w}from"./Text-BZ9Z7TR4.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Cre7N5O2.js";import"./resolveResponsiveProps-Dm4nKuEK.js";/* empty css                            */import"./ProgressSpinner-DWna5g_e.js";import"./ProgressSpinner.css-Fybo4h7V.js";import"./Button.css-DWKVdRzW.js";/* empty css                              *//* empty css                            */import"./flex-CnlX6Y8a.js";import"./useToggleState-B1TEVSHz.js";import"./usePress-BaQYveUF.js";import"./mergeProps-BMWn2STg.js";import"./useEffectEvent-XFENADdX.js";import"./useGlobalListeners-DaxOXpqq.js";import"./index-BlTjoR18.js";import"./index-De7AK4wk.js";import"./useFormReset-D-7EfCsC.js";import"./useFormValidationState-DGXm_5EJ.js";import"./useControlledState-BfZqP8km.js";import"./useFocusRing-BtEK_OMq.js";import"./useFocusWithin-CEdEWNeL.js";import"./useHover-0WuIg51u.js";/* empty css                              */import"./VisuallyHidden-CIryP6h4.js";/* empty css                                      */import"./CheckableBase-Cxxx0sNR.js";/* empty css                                     *//* empty css                                */import"./MinusIcon-CMt429jM.js";import"./CheckIcon-CnGO7RGl.js";import"./TextLink.css-CCqvAzCT.js";const{expect:b,within:v}=__STORYBOOK_MODULE_TEST__,Be={title:"Utility/OverdriveProvider",component:h,render:r=>e.createElement(h,{...r},e.createElement(g,{gap:"4"},e.createElement(d,{variant:"primary"},"Primary Button"),e.createElement(d,{variant:"secondary"},"Secondary Button")))},s={},c={args:{theme:x,colorOverrides:{primaryBackground:"#6d39a8",primaryForeground:"#ffffff"}}},l={args:{theme:x,colorOverrides:{primaryBackground:"#6d39a8",primaryForeground:"#ffffff",linkColor:"#6d39a8"}},render:r=>e.createElement(h,{...r},e.createElement(f,{space:"4"},e.createElement(g,{gap:"4"},e.createElement(d,{variant:"primary"},"Primary Button"),e.createElement(d,{variant:"primary",outlined:!0},"Outlined Button"),e.createElement(d,{variant:"secondary"},"Secondary Button")),e.createElement(g,{gap:"4"},e.createElement(I,{isSelected:!0},"Switch, on"),e.createElement($,{checked:!0,value:"branded"},"Checked")),e.createElement(g,{gap:"4"},e.createElement(L,{href:"#branded"},"A branded link"),e.createElement(w,{colour:"primary"},'Text colour="primary"'))))},A=["white","gray300"],O=["gray700","gray900"],C=[...A,...O],E="baseTheme without accessibleFocusRing",G=r=>O.includes(r),B=({accessibleFocusRing:r,label:i,theme:n})=>{const a=T.useId();return e.createElement(h,{theme:n,accessibleFocusRing:r,noBodyLevelTheming:!0},e.createElement(f,{space:"2"},e.createElement(w,{strong:!0,id:a},i),e.createElement(p,{display:"flex",role:"group","aria-labelledby":a},C.map(t=>{const o=G(t);return e.createElement(p,{key:t,backgroundColor:t,display:"flex",gap:"4",padding:"6"},e.createElement(p,{as:"button",type:"button",className:k,color:o?"reverse":"primary","data-focus-visible":!0,padding:"2"},t),e.createElement(p,{as:"button",type:"button",className:k,backgroundColor:o?"page":"gray900",color:o?"primary":"reverse","data-focus-visible":!0,padding:"2"},`${t} filled`))}))))},S=(r,i,{filled:n=!1}={})=>{const[a]=v(r).getAllByRole("group",{name:i});return C.map(t=>{const[o]=v(a).getAllByRole("button",{name:n?`${t} filled`:t});return{ground:t,outline:getComputedStyle(o).outlineColor,surface:getComputedStyle(o.parentElement).backgroundColor}})},m={render:()=>e.createElement(f,{space:"6"},u.map(r=>e.createElement(B,{key:r.name,theme:r,label:r.name,accessibleFocusRing:!0})),e.createElement(B,{theme:u[0],label:E,accessibleFocusRing:!1})),play:async({canvasElement:r,step:i})=>{for(const n of u)await i(`${n.name} reaches 3:1 on every ground`,async()=>{for(const a of[!1,!0])for(const{ground:t,outline:o,surface:y}of S(r,n.name,{filled:a}))b(1/F(o,y),`${n.name} ring ${o} on ${t} ${y}`).toBeGreaterThanOrEqual(3)});await i("keeps the legacy ring without the opt-in",async()=>{const n=S(r,E).map(({outline:a})=>a);b(new Set(n)).toEqual(new Set([R(u[0].tokens.colours.foreground.link).toRgbString()]))})}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source},description:{story:"Uses the default base theme",...s.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    theme: flatRed,
    colorOverrides: {
      primaryBackground: '#6d39a8',
      primaryForeground: '#ffffff'
    }
  }
}`,...c.parameters?.docs?.source},description:{story:"Example configured similar to overrides for Merchant Finder use the flat red theme and custom colour overrides.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source},description:{story:'Everything a brand colour reaches once `linkColor` is opted into as well.\n\n`primaryBackground` alone brands the solid and outlined buttons, the\nselection controls and `<Text colour="primary">`. It deliberately leaves\nlinks and focus rings alone — that colour was chosen as a fill behind white\ntext and is often illegible as link text — so branding those is a separate,\nexplicit `linkColor`. Compare the link here with `WithColorOverrides` above,\nwhere it stays the theme\'s own colour.',...l.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <Stack space="6">
            {themes.map(theme => <RingsOnGrounds key={theme.name} theme={theme} label={theme.name} accessibleFocusRing />)}
            <RingsOnGrounds theme={themes[0]} label={legacyLabel} accessibleFocusRing={false} />
        </Stack>,
  play: async ({
    canvasElement,
    step
  }) => {
    for (const theme of themes) {
      await step(\`\${theme.name} reaches 3:1 on every ground\`, async () => {
        for (const filled of [false, true]) {
          for (const {
            ground,
            outline,
            surface
          } of ringsIn(canvasElement, theme.name, {
            filled
          })) {
            expect(1 / getContrastRatio(outline, surface), \`\${theme.name} ring \${outline} on \${ground} \${surface}\`).toBeGreaterThanOrEqual(3);
          }
        }
      });
    }
    await step('keeps the legacy ring without the opt-in', async () => {
      const outlines = ringsIn(canvasElement, legacyLabel).map(({
        outline
      }) => outline);
      expect(new Set(outlines)).toEqual(new Set([colord(themes[0].tokens.colours.foreground.link).toRgbString()]));
    });
  }
}`,...m.parameters?.docs?.source},description:{story:`The opt-in focus ring on light and dark grounds, in every theme.

\`accessibleFocusRing\` gives the shared focus ring a colour that reaches 3:1
(WCAG 1.4.11) on each ground: \`color.focus.ringOnLight\` on white and the pale
grays, \`color.focus.ringOnDark\` on gray700 and darker. A \`linkColor\` brand
override still colours it. Without the prop the ring keeps the theme's link
colour on every ground, as the last row shows, so nothing changes until a
consumer opts in. Each ring is drawn permanently here so all of them can be
compared at once. The second button on each ground paints its own fill: its
ring is drawn outside it, on the ground, so it takes the ground's colour.`,...m.parameters?.docs?.description}}};const Se=["Standard","WithColorOverrides","WithBrandedLinks","AccessibleFocusRing"];export{m as AccessibleFocusRing,s as Standard,l as WithBrandedLinks,c as WithColorOverrides,Se as __namedExportsOrder,Be as default};
