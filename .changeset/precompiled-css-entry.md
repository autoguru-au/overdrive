---
'@autoguru/overdrive': minor
---

Add `@autoguru/overdrive/compiled`, a precompiled entry for bundlers and test
runners with no vanilla-extract plugin, such as Bun, `bun test`, Rolldown,
rspack and esbuild. Its JavaScript holds only class names; the styles are plain
CSS compiled at Overdrive's build time, imported once from
`@autoguru/overdrive/compiled/styles.css` (plus the optional
`@autoguru/overdrive/compiled/reset.css` and `fonts.css`). Themes are on
`@autoguru/overdrive/compiled/themes`, and the exports only reachable through
deep imports today are on `@autoguru/overdrive/compiled/components`, `/styles`
and `/utils`.

The entry is additive: `@autoguru/overdrive` and every existing deep import
build and behave as before.
