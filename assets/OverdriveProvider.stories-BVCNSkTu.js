import{C as B,O as u,D as d,E as w,F as O,e,S as h,B as g}from"./iframe-DuyH2foq.js";import{f as C}from"./focusOutline.css-C27nvmjq.js";import{B as m}from"./Button-q8prmgAE.js";import{F as p}from"./FlexInline-l6IO_Hzm.js";import{S as F}from"./Switch-CxzL5fpu.js";import{C as R}from"./CheckBox-DAKEpZBW.js";import{T}from"./TextLink-BY-By9tS.js";import{T as S}from"./Text-D1Ys8QTd.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-DSyMKCDk.js";import"./resolveResponsiveProps-C7s117NW.js";/* empty css                            */import"./ProgressSpinner-DNMM6Bsd.js";import"./ProgressSpinner.css-DodHd4Sg.js";import"./Button.css-Db7oCTy3.js";/* empty css                              *//* empty css                            */import"./flex-DnBnC7vs.js";import"./useToggleState-CB-1zNR7.js";import"./usePress-DXHlyzj8.js";import"./mergeProps-7Gf1aYAX.js";import"./useEffectEvent-r-n8_Nas.js";import"./useGlobalListeners-Drd5Cl9t.js";import"./index-C7eh_tjK.js";import"./index-D5q_nOjT.js";import"./useFormReset-Ck9JDgsz.js";import"./useFormValidationState-CR0v7q2z.js";import"./useControlledState-CJ0Yo0dF.js";import"./useFocusRing-DL-gzUbu.js";import"./useFocusWithin-0M8xysDw.js";import"./useHover-Mo5CAPdC.js";/* empty css                              */import"./VisuallyHidden-B81oX9NL.js";/* empty css                                      */import"./CheckableBase-ByGRp46u.js";/* empty css                                     *//* empty css                                */import"./MinusIcon-_o5LJehc.js";import"./CheckIcon-E--A7aCr.js";import"./TextLink.css-CnlzELEg.js";const{expect:y,within:k}=__STORYBOOK_MODULE_TEST__,ve={title:"Utility/OverdriveProvider",component:u,render:r=>e.createElement(u,{...r},e.createElement(p,{gap:"4"},e.createElement(m,{variant:"primary"},"Primary Button"),e.createElement(m,{variant:"secondary"},"Secondary Button")))},i={},s={args:{theme:B,colorOverrides:{primaryBackground:"#6d39a8",primaryForeground:"#ffffff"}}},c={args:{theme:B,colorOverrides:{primaryBackground:"#6d39a8",primaryForeground:"#ffffff",linkColor:"#6d39a8"}},render:r=>e.createElement(u,{...r},e.createElement(h,{space:"4"},e.createElement(p,{gap:"4"},e.createElement(m,{variant:"primary"},"Primary Button"),e.createElement(m,{variant:"primary",outlined:!0},"Outlined Button"),e.createElement(m,{variant:"secondary"},"Secondary Button")),e.createElement(p,{gap:"4"},e.createElement(F,{isSelected:!0},"Switch, on"),e.createElement(R,{checked:!0,value:"branded"},"Checked")),e.createElement(p,{gap:"4"},e.createElement(T,{href:"#branded"},"A branded link"),e.createElement(S,{colour:"primary"},'Text colour="primary"'))))},I=["white","gray300"],L=["gray700","gray900"],x=[...I,...L],v="baseTheme without accessibleFocusRing",b=({accessibleFocusRing:r,label:a,theme:t})=>{const n=a.replaceAll(" ","-");return e.createElement(u,{theme:t,accessibleFocusRing:r,noBodyLevelTheming:!0},e.createElement(h,{space:"2"},e.createElement(S,{strong:!0,id:n},a),e.createElement(g,{display:"flex",role:"group","aria-labelledby":n},x.map(o=>e.createElement(g,{key:o,backgroundColor:o,padding:"6"},e.createElement(g,{as:"button",type:"button",className:C,"data-focus-visible":!0,padding:"2"},o))))))},E=(r,a)=>{const[t]=k(r).getAllByRole("group",{name:a});return x.map(n=>{const[o]=k(t).getAllByRole("button",{name:n});return{ground:n,outline:getComputedStyle(o).outlineColor,surface:getComputedStyle(o.parentElement).backgroundColor}})},l={render:()=>e.createElement(h,{space:"6"},d.map(r=>e.createElement(b,{key:r.name,theme:r,label:r.name,accessibleFocusRing:!0})),e.createElement(b,{theme:d[0],label:v,accessibleFocusRing:!1})),play:async({canvasElement:r,step:a})=>{for(const t of d)await a(`${t.name} reaches 3:1 on every ground`,async()=>{for(const{ground:n,outline:o,surface:f}of E(r,t.name))y(1/w(o,f),`${t.name} ring ${o} on ${n} ${f}`).toBeGreaterThanOrEqual(3)});await a("keeps the legacy ring without the opt-in",async()=>{const t=E(r,v).map(({outline:n})=>n);y(new Set(t)).toEqual(new Set([O(d[0].tokens.colours.foreground.link).toRgbString()]))})}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source},description:{story:"Uses the default base theme",...i.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    theme: flatRed,
    colorOverrides: {
      primaryBackground: '#6d39a8',
      primaryForeground: '#ffffff'
    }
  }
}`,...s.parameters?.docs?.source},description:{story:"Example configured similar to overrides for Merchant Finder use the flat red theme and custom colour overrides.",...s.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source},description:{story:'Everything a brand colour reaches once `linkColor` is opted into as well.\n\n`primaryBackground` alone brands the solid and outlined buttons, the\nselection controls and `<Text colour="primary">`. It deliberately leaves\nlinks and focus rings alone — that colour was chosen as a fill behind white\ntext and is often illegible as link text — so branding those is a separate,\nexplicit `linkColor`. Compare the link here with `WithColorOverrides` above,\nwhere it stays the theme\'s own colour.',...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
        for (const {
          ground,
          outline,
          surface
        } of ringsIn(canvasElement, theme.name)) {
          expect(1 / getContrastRatio(outline, surface), \`\${theme.name} ring \${outline} on \${ground} \${surface}\`).toBeGreaterThanOrEqual(3);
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
}`,...l.parameters?.docs?.source},description:{story:"The opt-in focus ring on light and dark grounds, in every theme.\n\n`accessibleFocusRing` gives the shared focus ring a colour that reaches 3:1\n(WCAG 1.4.11) on each ground: `color.focus.ringOnLight` on white and the pale\ngrays, `color.focus.ringOnDark` on gray700 and darker. A `linkColor` brand\noverride still colours it. Without the prop the ring keeps the theme's link\ncolour on every ground, as the last row shows, so nothing changes until a\nconsumer opts in. Each ring is drawn permanently here so all of them can be\ncompared at once.",...l.parameters?.docs?.description}}};const be=["Standard","WithColorOverrides","WithBrandedLinks","AccessibleFocusRing"];export{l as AccessibleFocusRing,i as Standard,c as WithBrandedLinks,s as WithColorOverrides,be as __namedExportsOrder,ve as default};
