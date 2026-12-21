import{e as r,Q as g,r as u,R as w,w as O,U as k,V as B,W as T,X as S,Y as x,Z as E,_ as P,c as C,m as L,a0 as R,S as _}from"./iframe-DuyH2foq.js";import{F as A}from"./FlexInline-l6IO_Hzm.js";import{B as p}from"./Button-q8prmgAE.js";import{T as V}from"./Text-D1Ys8QTd.js";import{T as F}from"./TextLink-BY-By9tS.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                            */import"./flex-DnBnC7vs.js";import"./Icon-DSyMKCDk.js";import"./resolveResponsiveProps-C7s117NW.js";/* empty css                            */import"./ProgressSpinner-DNMM6Bsd.js";import"./ProgressSpinner.css-DodHd4Sg.js";import"./Button.css-Db7oCTy3.js";/* empty css                              */import"./TextLink.css-CnlzELEg.js";const M={name:"baseTheme",themeRef:k,vars:O},N={},q=({accessibleFocusRing:e=!1,breakpoints:t,children:n,colorOverrideStyles:a=N,locale:d,noBodyLevelTheming:y=!1,portalMountPoint:m,theme:o=M})=>{const h=u.useMemo(()=>w(t),[t]),f=u.useMemo(()=>({themeClass:o.themeRef,themeName:o.name,accessibleFocusRing:e,colorOverrides:void 0,overrideStyles:a,portalMountPoint:m,vars:o.vars}),[e,a,m,o]);B(o,y),T(m);const b=S(d);return r.createElement(x.Provider,{value:f},r.createElement(E.Provider,{value:h},r.createElement(P,{locale:b},r.createElement("div",{className:C(o.themeRef,e&&L),style:a,"data-od-component":"provider"},n))))},l=r.memo(e=>r.createElement(q,{...e}),(e,t)=>g(e,t));l.displayName="OverdriveLiteProvider";try{l.displayName="OverdriveLiteProvider",l.__docgenInfo={description:"A lighter `<OverdriveProvider>` for apps that do not brand colours at\nruntime. It supplies the same contexts, theme class and markup, so every\ncomponent renders identically under it, but it imports neither the theme's\ntoken values nor the colour library behind `colorOverrides`: theme colours\ncome from the static CSS variables the theme already ships.\n\nUse it when the app's colours are fixed when it is built. Keep\n`<OverdriveProvider>` when brand colours arrive at runtime, for example per\ntenant from an API. Fixed brand colours can still be resolved at build time\nwith `makeColorOverrideStyles` and passed as `colorOverrideStyles`.\n\n`useTheme().colorOverrides` is always `undefined` under it, so\n`ThemeOverrideDebugger` reports the theme's own colours, not a brand passed\nas `colorOverrideStyles`.",displayName:"OverdriveLiteProvider",props:{theme:{defaultValue:{value:`{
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
});`,name:"colorOverrideStyles",required:!1,type:{name:"Styles"}},accessibleFocusRing:{defaultValue:{value:"false"},description:"Opts into a focus ring that reaches 3:1 (WCAG 1.4.11) on every light and\ndark surface. It reads `color.focus.ringOnLight` and\n`color.focus.ringOnDark`, and a `linkColor` brand override still colours\nit. Applies to the provider's children and its portals.",name:"accessibleFocusRing",required:!1,type:{name:"boolean"}},breakpoints:{defaultValue:null,description:"Custom breakpoints for responsive design",name:"breakpoints",required:!1,type:{name:"BreakPoints"}},locale:{defaultValue:{value:"Falls back to browser's navigator.language"},description:`BCP47 locale string for React Aria components (DateInput, Calendar, etc.).
Controls date segment ordering, number formatting, and text direction.
@example "en-AU" for Australian English (DD/MM/YYYY)
@example "de-DE" for German`,name:"locale",required:!1,type:{name:"string"}},noBodyLevelTheming:{defaultValue:{value:"false"},description:"When true, prevents applying theme styles at the body level",name:"noBodyLevelTheming",required:!1,type:{name:"boolean"}},portalMountPoint:{defaultValue:null,description:"Reference to an HTML element where portals should be mounted",name:"portalMountPoint",required:!1,type:{name:"PortalMountPoint"}}}}}catch{}const{expect:c,within:v}=__STORYBOOK_MODULE_TEST__,re={title:"Utility/OverdriveLiteProvider",component:l,args:{noBodyLevelTheming:!0},parameters:{chromatic:{disableSnapshot:!0}},render:e=>r.createElement(l,{...e},r.createElement(_,{space:"4"},r.createElement(A,{gap:"4"},r.createElement(p,{variant:"primary"},"Primary Button"),r.createElement(p,{variant:"primary",outlined:!0},"Outlined Button"),r.createElement(p,{variant:"secondary"},"Secondary Button")),r.createElement(V,{colour:"primary"},"Primary text"),r.createElement(F,{href:"#lite-provider"},"A link")))},s={play:async({canvasElement:e,step:t})=>{const n=v(e);await t("renders its children inside a themed wrapper",async()=>{const a=n.getAllByRole("button",{name:"Primary Button"})[0];await c(a).toBeVisible();const d=a.closest('[data-od-component="provider"]');await c(d?.parentElement?.closest('[data-od-component="provider"]')).toBeTruthy(),await c(d?.className).toBeTruthy()})}},i={args:{colorOverrideStyles:R({primaryBackground:"#6d39a8",primaryForeground:"#ffffff",linkColor:"#6d39a8"})},play:async({canvasElement:e,step:t})=>{const n=v(e);await t("sets the brand on its own wrapper",async()=>{const a=n.getAllByRole("button",{name:"Primary Button"})[0].closest('[data-od-component="provider"]');await c(a?.style.getPropertyValue("--od-colours-intent-primary-background-standard")).toBe("#6d39a8")})}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"Brand colours resolved ahead of time. An app calls\n`makeColorOverrideStyles` at build time, for example in a `.css.ts` file;\nthis story calls it inline only to show the result.",...i.parameters?.docs?.description}}};const te=["Standard","WithColorOverrideStyles"];export{s as Standard,i as WithColorOverrideStyles,te as __namedExportsOrder,re as default};
