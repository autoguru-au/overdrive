import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{useMDXComponents as n}from"./index-B1VpxefH.js";import{M as a,f as s}from"./blocks-3AmkrNdx.js";import"./iframe-BpP0ZzEm.js";import"./preload-helper-PPVm8Dsz.js";import"./index-lSmS4mL9.js";import"./index-CmEJ6hI0.js";const i=`<p align="center">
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

To use Overdrive in your project, install it via yarn:

\`\`\`sh
yarn add @autoguru/overdrive react react-dom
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
`;function r(o){return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"Overdrive"}),`
`,e.jsx(s,{children:i})]})}function c(o={}){const{wrapper:t}={...n(),...o.components};return t?e.jsx(t,{...o,children:e.jsx(r,{...o})}):r()}export{c as default};
