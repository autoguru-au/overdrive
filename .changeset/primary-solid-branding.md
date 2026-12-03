---
'@autoguru/overdrive': patch
---

`colorOverrides` now brands the DS-2026 solid primary button tokens too.
`primaryBackground` sets `color.button.primary.solid.default`, its hover,
pressed and border are shaded from it by the same steps as base's own ramp, and
the label takes the same colour as the current primary button. Nothing reads
these tokens yet, so nothing renders differently.
