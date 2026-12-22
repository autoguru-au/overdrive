import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{useMDXComponents as n}from"./react-v49mL9pi.js";import{M as s,f as i}from"./blocks-BD7aNVVR.js";import"./iframe-DfdXKZAF.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BALlG9va.js";import"./index-DiRfSiJO.js";const a=`<p align="center">
  <a href="http://overdrive.autoguru.io/">
    <img alt="@autoguru/overdrive"
	src="https://github.com/autoguru-au/overdrive/blob/main/assets/logo.png?raw=true" width="100%">
  </a>
</p>

<div>
	<a href="https://codecov.io/gh/autoguru-au/overdrive" target="_blank"><img
	src="https://img.shields.io/codecov/c/gh/autoguru-au/overdrive/main.svg?style=for-the-badge"/></a>
	<a href="https://www.npmjs.com/package/@autoguru/overdrive" target="_blank"><img
	src="https://img.shields.io/npm/v/@autoguru/overdrive/latest.svg?style=for-the-badge"/></a>
</div>

---

# Overdrive

Overdrive is a product component library, and design system for AutoGuru. Built
with [React](https://github.com/facebook/react),
[TypeScript](https://github.com/Microsoft/typescript),
[Vanilla Extract](https://github.com/vanilla-extract-css/vanilla-extract/), and
[Storybook](https://github.com/storybooks/storybook).

The components are housed in Storybook which provides interactive documentation,
UI playground, and interaction testing.

## Storybook

Visit the Overdrive Storybook site too access foundations, components and API
specifications:

### [overdrive.autoguru.io](http://overdrive.autoguru.io/)

## Usage

To use Overdrive in your project, install it with Bun:

\`\`\`sh
bun add @autoguru/overdrive react react-dom
\`\`\`

Then, import the reset and configure the Overdrive Provider with the theme you
want to use:

\`\`\`jsx
import { OverdriveProvider, Button } from '@autoguru/overdrive';

<OverdriveProvider>
  <Button variant="primary">Hello World</Button>
</OverdriveProvider>;
\`\`\`

The Overdrive Provider automatically applies global base styles to the body tag.
If you need more control over where the global base styles are applied, you can
also apply \`data-od-base\` to any element.

You can also customise the theme colours using the provider props:

\`\`\`jsx
<OverdriveProvider
  theme={baseTheme}
  colorOverrides={{
    primaryBackground: '#FF0000',
    primaryForeground: '#FFFFFF',
    primaryBackgroundMild: '#FFE5E5',
    primaryBackgroundStrong: '#CC0000',
    primaryBorder: '#CC0000',
  }}
>
  <Button variant="primary">Custom Red Theme</Button>
</OverdriveProvider>
\`\`\`

### Accessible focus ring

Pass \`accessibleFocusRing\` to give every focus ring a colour that reaches 3:1
(WCAG 1.4.11) on light and dark surfaces. It is off by default, so nothing
changes until you opt in. Set it on the provider at the app root. A nested
provider sets its own ring, so pass it there too.

\`\`\`jsx
<OverdriveProvider accessibleFocusRing>
  <App />
</OverdriveProvider>
\`\`\`

If you portal a container yourself, give it \`focusRingClass\` from \`useTheme()\`,
next to \`themeClass\` and \`overrideStyles\`.

## Lite provider

\`OverdriveLiteProvider\` is a lighter \`OverdriveProvider\` for apps whose colours
are fixed when they are built. It supplies the same contexts, theme class and
markup, so components render identically under it, but it does not import the
theme's token values or the colour library behind \`colorOverrides\`: theme
colours come from the CSS variables the theme already ships. In a minimal app
that saves about 8 kB of gzipped JavaScript on first load.

\`\`\`jsx
import { OverdriveLiteProvider } from '@autoguru/overdrive/components/OverdriveLiteProvider';
import { Button } from '@autoguru/overdrive/components/Button';

<OverdriveLiteProvider>
  <Button variant="primary">Hello World</Button>
</OverdriveLiteProvider>;
\`\`\`

- Use it when the app has no brand colours, or knows them when it is built. Keep
  \`OverdriveProvider\` when brand colours arrive at runtime, for example per
  tenant from an API.
- It takes the same \`theme\`, \`breakpoints\`, \`locale\`, \`portalMountPoint\`,
  \`noBodyLevelTheming\` and \`accessibleFocusRing\` props. In place of
  \`colorOverrides\` it takes \`colorOverrideStyles\`, the output of
  \`makeColorOverrideStyles\`.
- Run \`makeColorOverrideStyles\` at build time or on the server, not in the
  browser, or the colour library comes back. In a vanilla-extract \`.css.ts\`
  file, import it from \`@autoguru/overdrive/themes/colorOverrides\`: a style file
  pulls in the CSS of everything it imports, and through the main entry that is
  every component.

  \`\`\`ts
  // brand.css.ts
  import { makeColorOverrideStyles } from '@autoguru/overdrive/themes/colorOverrides';

  export const brandStyles = makeColorOverrideStyles({
    primaryBackground: '#6d39a8',
  });
  \`\`\`

  \`\`\`jsx
  <OverdriveLiteProvider colorOverrideStyles={brandStyles}>
  \`\`\`

  On a theme other than the base theme, pass that theme's tokens as the second
  argument, so contrast is worked out against its own surfaces. Outside a
  browser it can't check that a colour is valid, so pass valid CSS colours: an
  invalid one is passed through, where \`OverdriveProvider\` in the browser would
  drop it with a warning.

- The saving needs your bundler to leave the full provider out. Vite and Rollup
  do so from the main entry, though from the uncompiled main entry its theme
  exports still bring in the base colour palette (about 1 kB gzipped);
  elsewhere, or to leave that out too, import from deep paths such as
  \`components/OverdriveLiteProvider\`. Importing \`OverdriveProvider\` or
  \`ThemeOverrideDebugger\` anywhere in the app brings the colour code back.
  Importing a theme's index or \`useDocumentBodyStyles\` brings back token values.
- To use another theme without its token values, pass only what the provider
  reads: \`{ name, themeRef, vars }\`, with \`themeRef\` from the theme's
  \`theme.css\` (for example \`flatRedThemeClass\`) and \`vars\` set to
  \`overdriveTokens\` from \`themes/theme.css\`. Define that object once, outside
  any component, so it isn't a new theme on every render.
- \`useTheme().colorOverrides\` is always \`undefined\` under it, so
  \`ThemeOverrideDebugger\` reports the theme's own colours, not a brand passed as
  \`colorOverrideStyles\`.

## Precompiled CSS entry

\`@autoguru/overdrive\` ships vanilla-extract style files that compile in your
bundler, so it needs the vanilla-extract plugin for webpack, Vite or Next. If
your bundler or test runner has no such plugin (Bun, \`bun test\`, Rolldown,
rspack, esbuild), import from \`@autoguru/overdrive/compiled\` instead. Its styles
were compiled when Overdrive was built: the JavaScript only holds class names,
and the CSS is in plain stylesheets you import once at the root of your app.
Rolldown 1.x no longer bundles CSS, so with plain Rolldown load \`styles.css\`
outside the bundle, with a \`<link>\` or a copy step.

\`\`\`jsx
import '@autoguru/overdrive/compiled/reset.css'; // optional, as styles/global/reset.css
import '@autoguru/overdrive/compiled/fonts.css'; // optional, as styles/global/fonts.css
import '@autoguru/overdrive/compiled/styles.css';

import { OverdriveProvider, Button } from '@autoguru/overdrive/compiled';
import { flatRedTheme } from '@autoguru/overdrive/compiled/themes';

<OverdriveProvider theme={flatRedTheme}>
  <Button variant="primary">Hello World</Button>
</OverdriveProvider>;
\`\`\`

- \`@autoguru/overdrive/compiled\` has the same exports and types as
  \`@autoguru/overdrive\`. Themes are on \`@autoguru/overdrive/compiled/themes\`.
- A few public exports are not on the main entry, only on deep imports. Their
  compiled versions are on \`@autoguru/overdrive/compiled/components\` (adds
  \`DataTable\` and \`ModalFooter\`), \`@autoguru/overdrive/compiled/styles\` (adds
  \`darkSurface\` and \`LAYER_ORDER\`) and \`@autoguru/overdrive/compiled/utils\`
  (adds the utils index, such as \`isBrowser\`, \`mergeRefs\` and \`setRef\`).
- Other deep imports, such as \`components/*\`, \`styles/*\`, \`themes/*\`, \`hooks\` or
  \`utils/*\`, are not compiled. Most of their names are also on
  \`@autoguru/overdrive/compiled\` or one of the subpaths above, so import them
  from there. Names only on other deep paths have no compiled version, for
  example \`HintText\`, \`Popover\`, \`PopoverTrigger\`, \`EAlignment\`,
  \`useRadioContext\`, \`dataAttrs\`, the \`themes/makeTheme\` breakpoint helpers and
  the \`utils/dateFormat\` and \`utils/number\` helpers. Vanilla-extract authoring
  helpers, such as \`responsiveStyle\`, \`focusOutline\`, the layer names and the
  sprinkles internals, need a vanilla-extract plugin by nature.
- \`styles.css\` holds every component, theme and token rule, ordered by the same
  CSS cascade layers. The \`od-\` token variables and \`colorOverrides\` work as
  they do on the main entry.
- Nothing touches \`window\` or \`document\` at import, so it renders on the server.
- Pick one entry per app. Class names differ between the two, so loading both
  ships about 316 KB of CSS twice, and both define the global \`:root\` tokens.
- Each entry has its own React contexts. Every React tree needs an
  \`OverdriveProvider\` from the same entry as its components; a component under
  the other entry's provider throws "You haven't used an \`<OverdriveProvider>\`".
- If you embed compiled components beside a host that uses the main entry,
  consider \`noBodyLevelTheming\` on your provider, so the two providers don't
  both set the theme class on \`document.body\`.

## Thanks

[Chromatic](https://www.chromatic.com) for providing visual regression testing.

## License

MIT ©[AutoGuru](https://www.autoguru.com.au/)

<a href="http://www.autoguru.com.au/"><img src="https://cdn.autoguru.com.au/images/logos/autoguru.svg"
alt="AutoGuru" width="150" /></a>
`;function t(r){return e.jsxs(e.Fragment,{children:[e.jsx(s,{title:"Overdrive"}),`
`,e.jsx(i,{children:a})]})}function c(r={}){const{wrapper:o}={...n(),...r.components};return o?e.jsx(o,{...r,children:e.jsx(t,{...r})}):t()}export{c as default};
