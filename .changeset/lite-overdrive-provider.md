---
'@autoguru/overdrive': minor
---

Add `OverdriveLiteProvider`, a lighter provider for apps whose colours are fixed
at build time. It supplies the same contexts and markup as `OverdriveProvider`
but leaves out the theme's token values and the runtime colour library, saving
about 8 kB of gzipped JavaScript in a minimal app. Brand colours can be resolved
ahead of time with the new `makeColorOverrideStyles` (also on
`@autoguru/overdrive/themes/colorOverrides`) and passed as
`colorOverrideStyles`. `OverdriveProvider` is unchanged.
