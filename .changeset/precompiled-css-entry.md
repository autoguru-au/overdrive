---
'@autoguru/overdrive': minor
---

Add `@autoguru/overdrive/compiled`, a precompiled entry for bundlers and test
runners with no vanilla-extract plugin, such as Bun, `bun test`, Rolldown,
rspack and esbuild. Its JavaScript holds only class names; the styles are plain
CSS compiled at Overdrive's build time, imported once from
`@autoguru/overdrive/compiled/styles.css` (plus the optional
`@autoguru/overdrive/compiled/reset.css` and `fonts.css`). Rolldown 1.x no
longer bundles CSS, so with plain Rolldown load `styles.css` outside the bundle
(a `<link>` or a copy step). Themes are on
`@autoguru/overdrive/compiled/themes`, and the public `components`, `styles` and
`utils` deep-import indexes are on `@autoguru/overdrive/compiled/components`,
`/styles` and `/utils`. Other deep imports have no compiled version.

The entry is additive: `@autoguru/overdrive` and every existing deep import
build and behave as before.
