import{e,M as b,r as u,N as w,q as g,P as O,Q as B,R as T,U as k,V as S,W as P,X as E,Y as x,S as C}from"./iframe-CUFOCTfl.js";import{F as L}from"./FlexInline-BIbhdCPS.js";import{B as c}from"./Button-Hc_wV5o3.js";import{T as _}from"./Text-BI7wbXGG.js";import{T as R}from"./TextLink-BYKKBUkJ.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                            */import"./flex-CRfLlfDS.js";import"./Icon-mZE1044T.js";import"./resolveResponsiveProps-DkWOd-cN.js";/* empty css                            */import"./ProgressSpinner-DcXh9sOB.js";import"./ProgressSpinner.css-CHY4xgUc.js";import"./Button.css-0fiVQ-zZ.js";/* empty css                              */import"./TextLink.css-tw8OpTty.js";const A={name:"baseTheme",themeRef:O,vars:g},V={},M=({breakpoints:r,children:t,colorOverrideStyles:a=V,locale:o,noBodyLevelTheming:d=!1,portalMountPoint:p,theme:n=A})=>{const y=u.useMemo(()=>w(r),[r]),h=u.useMemo(()=>({themeClass:n.themeRef,themeName:n.name,colorOverrides:void 0,overrideStyles:a,portalMountPoint:p,vars:n.vars}),[a,p,n]);B(n,d),T(p);const f=k(o);return e.createElement(S.Provider,{value:h},e.createElement(P.Provider,{value:y},e.createElement(E,{locale:f},e.createElement("div",{className:n.themeRef,style:a,"data-od-component":"provider"},t))))},l=e.memo(r=>e.createElement(M,{...r}),(r,t)=>b(r,t));l.displayName="OverdriveLiteProvider";try{l.displayName="OverdriveLiteProvider",l.__docgenInfo={description:"A lighter `<OverdriveProvider>` for apps that do not brand colours at\nruntime. It supplies the same contexts, theme class and markup, so every\ncomponent renders identically under it, but it imports neither the theme's\ntoken values nor the colour library behind `colorOverrides`: theme colours\ncome from the static CSS variables the theme already ships.\n\nUse it when the app's colours are fixed when it is built. Keep\n`<OverdriveProvider>` when brand colours arrive at runtime, for example per\ntenant from an API. Fixed brand colours can still be resolved at build time\nwith `makeColorOverrideStyles` and passed as `colorOverrideStyles`.\n\n`useTheme().colorOverrides` is always `undefined` under it, so\n`ThemeOverrideDebugger` reports the theme's own colours, not a brand passed\nas `colorOverrideStyles`.",displayName:"OverdriveLiteProvider",props:{theme:{defaultValue:{value:`{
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
});`,name:"colorOverrideStyles",required:!1,type:{name:"Styles"}},breakpoints:{defaultValue:null,description:"Custom breakpoints for responsive design",name:"breakpoints",required:!1,type:{name:"BreakPoints"}},locale:{defaultValue:{value:"Falls back to browser's navigator.language"},description:`BCP47 locale string for React Aria components (DateInput, Calendar, etc.).
Controls date segment ordering, number formatting, and text direction.
@example "en-AU" for Australian English (DD/MM/YYYY)
@example "de-DE" for German`,name:"locale",required:!1,type:{name:"string"}},noBodyLevelTheming:{defaultValue:{value:"false"},description:"When true, prevents applying theme styles at the body level",name:"noBodyLevelTheming",required:!1,type:{name:"boolean"}},portalMountPoint:{defaultValue:null,description:"Reference to an HTML element where portals should be mounted",name:"portalMountPoint",required:!1,type:{name:"PortalMountPoint"}}}}}catch{}const{expect:m,within:v}=__STORYBOOK_MODULE_TEST__,J={title:"Utility/OverdriveLiteProvider",component:l,args:{noBodyLevelTheming:!0},parameters:{chromatic:{disableSnapshot:!0}},render:r=>e.createElement(l,{...r},e.createElement(C,{space:"4"},e.createElement(L,{gap:"4"},e.createElement(c,{variant:"primary"},"Primary Button"),e.createElement(c,{variant:"primary",outlined:!0},"Outlined Button"),e.createElement(c,{variant:"secondary"},"Secondary Button")),e.createElement(_,{colour:"primary"},"Primary text"),e.createElement(R,{href:"#lite-provider"},"A link")))},s={play:async({canvasElement:r,step:t})=>{const a=v(r);await t("renders its children inside a themed wrapper",async()=>{const o=a.getAllByRole("button",{name:"Primary Button"})[0];await m(o).toBeVisible();const d=o.closest('[data-od-component="provider"]');await m(d?.parentElement?.closest('[data-od-component="provider"]')).toBeTruthy(),await m(d?.className).toBeTruthy()})}},i={args:{colorOverrideStyles:x({primaryBackground:"#6d39a8",primaryForeground:"#ffffff",linkColor:"#6d39a8"})},play:async({canvasElement:r,step:t})=>{const a=v(r);await t("sets the brand on its own wrapper",async()=>{const o=a.getAllByRole("button",{name:"Primary Button"})[0].closest('[data-od-component="provider"]');await m(o?.style.getPropertyValue("--od-colours-intent-primary-background-standard")).toBe("#6d39a8")})}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"Brand colours resolved ahead of time. An app calls\n`makeColorOverrideStyles` at build time, for example in a `.css.ts` file;\nthis story calls it inline only to show the result.",...i.parameters?.docs?.description}}};const Z=["Standard","WithColorOverrideStyles"];export{s as Standard,i as WithColorOverrideStyles,Z as __namedExportsOrder,J as default};
