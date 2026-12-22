import{e as r,P as O,r as u,Q as B,R as y,U as S,q as T,V as C,W as x,X as P,Y as E,Z as L,_ as R,c as _,a0 as A,S as V}from"./iframe-DfdXKZAF.js";import{F as M}from"./FlexInline-B-9DWdx3.js";import{B as v}from"./Button-CRaUnQOg.js";import{T as q}from"./Text-5yjjoKAW.js";import{T as N}from"./TextLink-CX7g54y3.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                            */import"./flex-mCJTcNCf.js";import"./Icon-1_SSfLu2.js";import"./resolveResponsiveProps-DgdjiNNH.js";/* empty css                            */import"./ProgressSpinner-zWNcpNj5.js";import"./ProgressSpinner.css-Djq2xolo.js";import"./Button.css-B_Ja1lhY.js";/* empty css                              */import"./TextLink.css-CvKQ-X-d.js";const D={name:"baseTheme",themeRef:C,vars:T},F={},I=({accessibleFocusRing:e=!1,breakpoints:t,children:n,colorOverrideStyles:a=F,locale:d,noBodyLevelTheming:f=!1,portalMountPoint:p,theme:o=D})=>{const g=u.useMemo(()=>B(t),[t]),b=u.useContext(y),m=S(e,b?.focusRingClass),w=u.useMemo(()=>({themeClass:o.themeRef,themeName:o.name,accessibleFocusRing:e,focusRingClass:m,colorOverrides:void 0,overrideStyles:a,portalMountPoint:p,vars:o.vars}),[e,a,m,p,o]);x(o,f),P(p);const k=E(d);return r.createElement(y.Provider,{value:w},r.createElement(L.Provider,{value:g},r.createElement(R,{locale:k},r.createElement("div",{className:_(o.themeRef,m),style:a,"data-od-component":"provider"},n))))},l=r.memo(e=>r.createElement(I,{...e}),(e,t)=>O(e,t));l.displayName="OverdriveLiteProvider";try{l.displayName="OverdriveLiteProvider",l.__docgenInfo={description:"A lighter `<OverdriveProvider>` for apps that do not brand colours at\nruntime. It supplies the same contexts, theme class and markup, so every\ncomponent renders identically under it, but it imports neither the theme's\ntoken values nor the colour library behind `colorOverrides`: theme colours\ncome from the static CSS variables the theme already ships.\n\nUse it when the app's colours are fixed when it is built. Keep\n`<OverdriveProvider>` when brand colours arrive at runtime, for example per\ntenant from an API. Fixed brand colours can still be resolved at build time\nwith `makeColorOverrideStyles` and passed as `colorOverrideStyles`.\n\n`useTheme().colorOverrides` is always `undefined` under it, so\n`ThemeOverrideDebugger` reports the theme's own colours, not a brand passed\nas `colorOverrideStyles`.",displayName:"OverdriveLiteProvider",props:{theme:{defaultValue:{value:`{
	name: 'baseTheme',
	themeRef: baseThemeClassName,
	vars: overdriveTokens,
}`},description:"The theme to apply. Only its `name`, `themeRef` and `vars` are read, so\nany Overdrive theme fits. Defaults to the base theme without importing its\ntoken values.",name:"theme",required:!1,type:{name:"LiteTheme"}},colorOverrideStyles:{defaultValue:{value:"{}"},description:`Brand colour overrides resolved ahead of time with
\`makeColorOverrideStyles\`, at build time or on the server. Applied as
inline custom properties on the provider and on portals, as
\`<OverdriveProvider colorOverrides>\` does.
@example // brand.css.ts — evaluated by vanilla-extract at build time
export const brandStyles = makeColorOverrideStyles({
  primaryBackground: '#6d39a8',
});`,name:"colorOverrideStyles",required:!1,type:{name:"Styles"}},accessibleFocusRing:{defaultValue:{value:"false"},description:"Opts into a focus ring that reaches 3:1 (WCAG 1.4.11) on the surfaces\nOverdrive can classify: white to gray300 and gray700 to gray900, painted\nby the `backgroundColor` or `backgroundColour` sprinkle, and anything\nmarked `darkSurface`. Mid greys, tinted fills and raw CSS fills take the\nring of the nearest classified ancestor. It reads\n`color.focus.ringOnLight` and `color.focus.ringOnDark`, and a `linkColor`\nbrand override still colours it. Applies to the provider's children, its\nportals and popovers. A nested provider sets its own ring, so leaving the\nprop off there keeps the legacy ring inside it.",name:"accessibleFocusRing",required:!1,type:{name:"boolean"}},breakpoints:{defaultValue:null,description:"Custom breakpoints for responsive design",name:"breakpoints",required:!1,type:{name:"BreakPoints"}},locale:{defaultValue:{value:"Falls back to browser's navigator.language"},description:`BCP47 locale string for React Aria components (DateInput, Calendar, etc.).
Controls date segment ordering, number formatting, and text direction.
@example "en-AU" for Australian English (DD/MM/YYYY)
@example "de-DE" for German`,name:"locale",required:!1,type:{name:"string"}},noBodyLevelTheming:{defaultValue:{value:"false"},description:"When true, prevents applying theme styles at the body level",name:"noBodyLevelTheming",required:!1,type:{name:"boolean"}},portalMountPoint:{defaultValue:null,description:"Reference to an HTML element where portals should be mounted",name:"portalMountPoint",required:!1,type:{name:"PortalMountPoint"}}}}}catch{}const{expect:c,within:h}=__STORYBOOK_MODULE_TEST__,ae={title:"Utility/OverdriveLiteProvider",component:l,args:{noBodyLevelTheming:!0},parameters:{chromatic:{disableSnapshot:!0}},render:e=>r.createElement(l,{...e},r.createElement(V,{space:"4"},r.createElement(M,{gap:"4"},r.createElement(v,{variant:"primary"},"Primary Button"),r.createElement(v,{variant:"primary",outlined:!0},"Outlined Button"),r.createElement(v,{variant:"secondary"},"Secondary Button")),r.createElement(q,{colour:"primary"},"Primary text"),r.createElement(N,{href:"#lite-provider"},"A link")))},s={play:async({canvasElement:e,step:t})=>{const n=h(e);await t("renders its children inside a themed wrapper",async()=>{const a=n.getAllByRole("button",{name:"Primary Button"})[0];await c(a).toBeVisible();const d=a.closest('[data-od-component="provider"]');await c(d?.parentElement?.closest('[data-od-component="provider"]')).toBeTruthy(),await c(d?.className).toBeTruthy()})}},i={args:{colorOverrideStyles:A({primaryBackground:"#6d39a8",primaryForeground:"#ffffff",linkColor:"#6d39a8"})},play:async({canvasElement:e,step:t})=>{const n=h(e);await t("sets the brand on its own wrapper",async()=>{const a=n.getAllByRole("button",{name:"Primary Button"})[0].closest('[data-od-component="provider"]');await c(a?.style.getPropertyValue("--od-colours-intent-primary-background-standard")).toBe("#6d39a8")})}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('renders its children inside a themed wrapper', async () => {
      const button = canvas.getAllByRole('button', {
        name: 'Primary Button'
      })[0];
      await expect(button).toBeVisible();
      // Storybook's decorator wraps every story in an OverdriveProvider,
      // so the lite provider's wrapper is the nearest one that sits
      // inside another provider wrapper.
      const wrapper = button.closest('[data-od-component="provider"]');
      await expect(wrapper?.parentElement?.closest('[data-od-component="provider"]')).toBeTruthy();
      await expect(wrapper?.className).toBeTruthy();
    });
  }
}`,...s.parameters?.docs?.source},description:{story:"The base theme, read from its static CSS variables.",...s.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    colorOverrideStyles: makeColorOverrideStyles({
      primaryBackground: '#6d39a8',
      primaryForeground: '#ffffff',
      linkColor: '#6d39a8'
    })
  },
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('sets the brand on its own wrapper', async () => {
      const wrapper = canvas.getAllByRole('button', {
        name: 'Primary Button'
      })[0].closest<HTMLElement>('[data-od-component="provider"]');
      await expect(wrapper?.style.getPropertyValue('--od-colours-intent-primary-background-standard')).toBe('#6d39a8');
    });
  }
}`,...i.parameters?.docs?.source},description:{story:"Brand colours resolved ahead of time. An app calls\n`makeColorOverrideStyles` at build time, for example in a `.css.ts` file;\nthis story calls it inline only to show the result.",...i.parameters?.docs?.description}}};const oe=["Standard","WithColorOverrideStyles"];export{s as Standard,i as WithColorOverrideStyles,oe as __namedExportsOrder,ae as default};
