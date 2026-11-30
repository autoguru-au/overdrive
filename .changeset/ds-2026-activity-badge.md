---
'@autoguru/overdrive': minor
---

Add ActivityBadge component (DS-2026): active/pending/inactive status indicator.

A small coloured dot with the status in words beside it. The dot is never the
only signal: pass the status as a visible `label`, or as an `aria-label` where
the dot stands alone, and the type refuses a badge that passes neither. It
cannot catch copy that draws nothing, such as an empty string. `detail` adds
secondary text after the label, such as a relative time formatted by the caller.
The dot holds a fixed box, so a status change moves nothing, and a pending dot
pulses three times unless reduced motion is requested.

Import it from `@autoguru/overdrive/components/ActivityBadge`.
